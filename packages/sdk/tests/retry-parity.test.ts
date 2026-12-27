import { afterEach, beforeEach, describe, expect, it, vi } from "@effect/vitest";
import { Effect, Layer } from "effect";
import { FetchHttpClient } from "effect/http";

import * as Client from "../src/effect/client";
import * as Email from "../src/effect/email";
import * as Messages from "../src/effect/messages";
import * as Topics from "../src/effect/topics";
import { createClient } from "../src/promises";

/**
 * Both clients must answer the same response with the same number of attempts. Retry delays run on
 * fake timers, which drive the Promise client's `setTimeout` and Effect's live clock alike.
 */
beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
});

const settle = async (run: () => Promise<unknown>): Promise<unknown> => {
  const state = { pending: true };
  const result = run()
    .catch((error: unknown) => error)
    .finally(() => {
      state.pending = false;
    });
  while (state.pending) await vi.advanceTimersByTimeAsync(100);
  return result;
};

interface Answer {
  readonly status: number;
  readonly body: unknown;
  readonly headers?: Record<string, string>;
}
const respond = ({ status, body, headers = {} }: Answer): Response =>
  typeof body === "string"
    ? new Response(body, { status, headers: { "content-type": "text/html", ...headers } })
    : Response.json(body, { status, headers });

interface Sent {
  readonly at: number;
  readonly key: string | null;
}
const transport = (answer: Answer) => {
  const sent: Array<Sent> = [];
  const fetch: typeof globalThis.fetch = async (input, init) => {
    sent.push({
      at: Date.now(),
      key: new Request(input, init).headers.get("idempotency-key"),
    });
    return respond(answer);
  };
  return { sent, fetch };
};

const domain = { id: "dom_7q2xk9mvt4znw8rh" } as const;
const message = { id: "msg_7q2xk9mvt4znw8rh" } as const;

type Operation = "read" | "keyedWrite" | "unsafeWrite";

const clients = {
  promise: async (operation: Operation, answer: Answer) => {
    const { sent, fetch } = transport(answer);
    const client = createClient({ apiKey: "samva_sk_test", fetch });
    const error = await settle(() =>
      operation === "read"
        ? client.topics.list.page()
        : operation === "keyedWrite"
          ? client.email.rotateDomainDkim(domain)
          : client.messages.remove(message),
    );
    return { sent, error };
  },
  effect: async (operation: Operation, answer: Answer) => {
    const { sent, fetch } = transport(answer);
    const layer = Client.layer({ apiKey: "samva_sk_test" }).pipe(
      Layer.provide(
        Layer.provide(FetchHttpClient.layer, Layer.succeed(FetchHttpClient.Fetch, fetch)),
      ),
    );
    const program: Effect.Effect<unknown, unknown, Client.Service> =
      operation === "read"
        ? Topics.list.page({})
        : operation === "keyedWrite"
          ? Email.rotateDomainDkim(domain)
          : Messages.remove(message);
    const error = await settle(() =>
      Effect.runPromise(Effect.flip(program).pipe(Effect.provide(layer))),
    );
    return { sent, error };
  },
};

const attempts = async (client: keyof typeof clients, answer: Answer) => ({
  read: (await clients[client]("read", answer)).sent.length,
  keyedWrite: (await clients[client]("keyedWrite", answer)).sent.length,
  unsafeWrite: (await clients[client]("unsafeWrite", answer)).sent.length,
});

const retried = { read: 4, keyedWrite: 4, unsafeWrite: 1 };
const once = { read: 1, keyedWrite: 1, unsafeWrite: 1 };

const gateway = [429, 500, 502, 503, 504];
const untagged = gateway.flatMap((status) => [
  { name: `${status} JSON`, answer: { status, body: { message: "Internal server error" } } },
  { name: `${status} HTML`, answer: { status, body: "<!DOCTYPE html><title>error</title>" } },
]);

describe.each(["promise", "effect"] as const)("%s client retries", (client) => {
  it("retries untagged gateway answers only where a repeat is safe", async () => {
    const counts: Record<string, unknown> = {};
    for (const { name, answer } of untagged) {
      counts[name] = await attempts(client, answer);
    }
    expect(counts).toEqual(Object.fromEntries(untagged.map(({ name }) => [name, retried])));
  });

  it("retries a tagged transient answer and no other untagged status", async () => {
    expect(
      await attempts(client, { status: 500, body: { _tag: "InternalError", message: "boom" } }),
    ).toEqual(retried);
    expect(await attempts(client, { status: 400, body: { message: "Bad Request" } })).toEqual(once);
    expect(await attempts(client, { status: 501, body: "<title>501</title>" })).toEqual(once);
  });

  it("lets a tagged error's published rule win over its status", async () => {
    const refusal = (reason: string) => ({
      status: 502,
      body: { _tag: "EmailChannelError", message: "refused", reason },
    });
    expect((await clients[client]("keyedWrite", refusal("rejected"))).sent).toHaveLength(1);
    expect((await clients[client]("keyedWrite", refusal("transport"))).sent).toHaveLength(4);
  });

  it("keeps one idempotency key across the attempts of a keyed write", async () => {
    const { sent } = await clients[client]("keyedWrite", { status: 503, body: {} });
    expect(sent).toHaveLength(4);
    expect(sent[0]?.key).toBeTruthy();
    expect(new Set(sent.map(({ key }) => key)).size).toBe(1);
  });

  it.each([
    ["an untagged answer's Retry-After", { status: 503, body: {} }, "7", 7_000],
    ["no longer than 60 seconds", { status: 429, body: "<title>429</title>" }, "600", 60_000],
    [
      "a tagged error's retryAfterSeconds",
      {
        status: 503,
        body: { _tag: "ServiceUnavailableError", message: "later", retryAfterSeconds: 5 },
      },
      "5",
      5_000,
    ],
  ])("waits for %s", async (_name, answer, retryAfter, milliseconds) => {
    const { sent } = await clients[client]("read", {
      ...answer,
      headers: { "retry-after": retryAfter },
    });
    const waits = sent.slice(1).map(({ at }, index) => at - (sent[index]?.at ?? 0));
    expect(waits).toHaveLength(3);
    for (const wait of waits) {
      expect(wait).toBeGreaterThanOrEqual(milliseconds);
      expect(wait).toBeLessThan(milliseconds + 200);
    }
  });

  it.each([502, 503])("surfaces an untagged %i as the same error as before", async (status) => {
    const { error } = await clients[client]("read", { status, body: {} });
    expect(error).toMatchObject(
      client === "promise"
        ? { _tag: "SamvaTransportError", status }
        : { _tag: "HttpClientError", response: { status } },
    );
  });
});

describe("maxRetries", () => {
  it("makes one attempt at zero", async () => {
    const { sent, fetch } = transport({ status: 503, body: {} });
    const client = createClient({ apiKey: "samva_sk_test", fetch, maxRetries: 0 });
    await settle(() => client.topics.list.page());
    expect(sent).toHaveLength(1);
  });
});
