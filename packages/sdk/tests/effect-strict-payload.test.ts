import { describe, expect, it } from "@effect/vitest";
import { Effect, Layer } from "effect";
import { FetchHttpClient } from "effect/http";

import * as Client from "../src/effect/client";
import * as Email from "../src/effect/email";
import { SamvaApi, InternalError } from "../src/effect/generated";
import * as Retry from "../src/effect/retry";
import * as Templates from "../src/effect/templates";
import { fakeSamvaApi } from "./support/fake-samva-api";

describe("effect client request bodies", () => {
  const transport = () =>
    fakeSamvaApi(SamvaApi)({
      Messages: { messagesSend: () => Effect.fail(new InternalError({ message: "Captured" })) },
    });
  const send = (input: Parameters<typeof Email.send>[0], fake: ReturnType<typeof transport>) =>
    Email.send(input).pipe(
      Effect.provide([Client.layer({ apiKey: "samva_sk_test" }), Retry.layerDisabled]),
      Effect.provide(
        Layer.provide(FetchHttpClient.layer, Layer.succeed(FetchHttpClient.Fetch, fake.fetch)),
      ),
      Effect.exit,
    );

  it.effect("refuses a field the send contract does not declare, before any request", () =>
    Effect.gen(function* () {
      const fake = transport();
      const input = {
        to: "ada@example.com",
        subject: "Hello",
        html: "<p>Hi</p>",
        typo: true,
      };
      const exit = yield* send(input, fake);

      expect(exit._tag).toBe("Failure");
      // Nothing reached the wire: the field was neither sent nor silently dropped.
      expect(fake.requests).toEqual([]);
      fake.assertComplete();
    }),
  );

  it.effect("sends a declared body unchanged", () =>
    Effect.gen(function* () {
      const fake = transport();
      yield* send({ to: "ada@example.com", subject: "Hello", html: "<p>Hi</p>" }, fake);

      expect(fake.requests.map(({ body }) => body)).toEqual([
        {
          channel: "email",
          to: [{ email: "ada@example.com" }],
          email: { subject: "Hello", html: "<p>Hi</p>" },
        },
      ]);
      fake.assertComplete();
    }),
  );

  // Null and omission mean different things on these writes (inherit or clear versus leave
  // unchanged), so the wire must keep an explicit null and send no key for an omitted field.
  describe("mailbox history null versus omission", () => {
    const captured = new InternalError({ message: "Captured" });
    const run = <A, E>(
      effect: Effect.Effect<A, E, Client.Service>,
      fake: { readonly fetch: typeof globalThis.fetch },
    ) =>
      effect.pipe(
        Effect.provide([Client.layer({ apiKey: "samva_sk_test" }), Retry.layerDisabled]),
        Effect.provide(
          Layer.provide(FetchHttpClient.layer, Layer.succeed(FetchHttpClient.Fetch, fake.fetch)),
        ),
        Effect.exit,
      );

    it.effect("templates.update sends null as JSON null and omits an absent field", () =>
      Effect.gen(function* () {
        const fake = fakeSamvaApi(SamvaApi)({
          Templates: { templatesUpdate: () => Effect.fail(captured) },
        });
        const id = "tmpl_1234567890123456";
        yield* run(Templates.update({ id, data: { mailboxHistory: null } }), fake);
        yield* run(
          Templates.update({ id, data: { mailboxHistory: { visibility: "excluded" } } }),
          fake,
        );
        yield* run(Templates.update({ id, data: { name: "Welcome" } }), fake);

        expect(fake.requests.map(({ body }) => body)).toEqual([
          { data: { mailboxHistory: null } },
          { data: { mailboxHistory: { visibility: "excluded" } } },
          { data: { name: "Welcome" } },
        ]);
        expect(fake.requests[2]?.body).not.toHaveProperty("data.mailboxHistory");
      }),
    );

    it.effect("email.updateSender sends null as JSON null and omits an absent field", () =>
      Effect.gen(function* () {
        const fake = fakeSamvaApi(SamvaApi)({
          Email: { emailUpdateSender: () => Effect.fail(captured) },
        });
        const id = "sender_1234567890123456";
        yield* run(Email.updateSender({ id, mailboxHistory: null }), fake);
        yield* run(Email.updateSender({ id, mailboxHistory: { visibility: "excluded" } }), fake);
        yield* run(Email.updateSender({ id, name: "Support" }), fake);

        expect(fake.requests.map(({ body }) => body)).toEqual([
          { mailboxHistory: null },
          { mailboxHistory: { visibility: "excluded" } },
          { name: "Support" },
        ]);
        expect(fake.requests[2]?.body).not.toHaveProperty("mailboxHistory");
      }),
    );

    it.effect("email.send keeps mailboxHistory beside the email content, null included", () =>
      Effect.gen(function* () {
        const fake = transport();
        const base = { to: "ada@example.com", subject: "Hello", html: "<p>Hi</p>" };
        const recording = {
          visibility: "full_history",
          mailboxId: "mbx_1234567890abcdef",
        } as const;
        yield* send({ ...base, mailboxHistory: null }, fake);
        yield* send({ ...base, mailboxHistory: recording }, fake);
        yield* send(base, fake);

        const wire = {
          channel: "email",
          to: [{ email: "ada@example.com" }],
          email: { subject: "Hello", html: "<p>Hi</p>" },
        };
        expect(fake.requests.map(({ body }) => body)).toEqual([
          { ...wire, mailboxHistory: null },
          { ...wire, mailboxHistory: recording },
          wire,
        ]);
        expect(fake.requests[2]?.body).not.toHaveProperty("mailboxHistory");
      }),
    );
  });
});
