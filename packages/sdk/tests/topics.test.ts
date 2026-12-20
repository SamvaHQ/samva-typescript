import { describe, expect, it } from "@effect/vitest";
import { Effect, Layer, Schema, Stream } from "effect";
import { FetchHttpClient } from "effect/http";

import * as Client from "../src/effect/client";
import { NamespaceId, SamvaApi, TopicId } from "../src/effect/generated";
import * as Topics from "../src/effect/topics";
import { createClient } from "../src/promises";
import { fakeSamvaApi } from "./support/fake-samva-api";

const id = "tpc_1234567890abcdef";
const topic = {
  id: Schema.decodeSync(TopicId)(id),
  namespaceId: null,
  name: "Newsletter",
  description: null,
  default: "opt_out" as const,
  isDefault: false,
  defaultSenderId: null,
  replyMailboxId: null,
  templateId: null,
  createdAt: "2026-10-25T00:00:00.000Z",
  updatedAt: "2026-10-25T00:00:00.000Z",
};

describe("topic subscription counts", () => {
  it.each([
    { subscribed: 0, unsubscribed: 0 },
    { subscribed: 7, unsubscribed: 2 },
  ])("preserves explicit email counts %j through both clients", async (counts) => {
    const response = {
      ...topic,
      subscriptions: {
        email: counts,
        sms: { subscribed: 0, unsubscribed: 0 },
        whatsapp: { subscribed: 0, unsubscribed: 0 },
      },
    };
    const fake = fakeSamvaApi(SamvaApi)({
      Topics: {
        topicsList: () => Effect.succeed({ items: [response], nextCursor: null }),
        topicsGet: () => Effect.succeed(response),
      },
    });
    const { fetch } = fake;
    const promise = createClient({ apiKey: "samva_sk_test", fetch });
    expect(await promise.topics.list.page()).toMatchObject({
      items: [{ subscriptions: { email: counts } }],
      nextCursor: null,
    });
    expect((await promise.topics.get({ id })).subscriptions.email).toEqual(counts);

    const effect = await Effect.runPromise(
      Effect.gen(function* () {
        return { listed: yield* Topics.list.page(), read: yield* Topics.get({ id }) };
      }).pipe(
        Effect.provide(
          Layer.provide(
            Client.layer({ apiKey: "samva_sk_test" }),
            Layer.provide(FetchHttpClient.layer, Layer.succeed(FetchHttpClient.Fetch, fetch)),
          ),
        ),
      ),
    );
    expect(effect.listed).toMatchObject({
      items: [{ subscriptions: { email: counts } }],
      nextCursor: null,
    });
    expect(effect.read.subscriptions.email).toEqual(counts);
    fake.assertComplete();
    expect(fake.requests.map((request) => request.path)).toEqual([
      "/v1/topics",
      `/v1/topics/${id}`,
      "/v1/topics",
      `/v1/topics/${id}`,
    ]);
  });
});

describe("topic list paging (#3593)", () => {
  // Icon Maker's 0.40 → 0.60 upgrade: `topics.list()` became one page of 20 in 0.55.0, so
  // `.items.find(byName)` still compiled and silently missed every topic after the 20th. The call
  // is now `.page()`, which names the single page, while `.items()` walks every page; the old
  // call no longer compiles (`tests/parity/list-paging.types.ts`).
  const pageSize = 20;
  const namespaceId = "ns_1c0nmakerspace00";
  const topics = Array.from({ length: 25 }, (_, index) => ({
    ...topic,
    id: Schema.decodeSync(TopicId)(`tpc_${String(index + 1).padStart(16, "0")}`),
    namespaceId: Schema.decodeSync(NamespaceId)(namespaceId),
    name: `Topic ${index + 1}`,
    subscriptions: {
      email: { subscribed: 0, unsubscribed: 0 },
      sms: { subscribed: 0, unsubscribed: 0 },
      whatsapp: { subscribed: 0, unsubscribed: 0 },
    },
  }));
  const lastTopic = "Topic 25";
  const fakeTopics = () =>
    fakeSamvaApi(SamvaApi)({
      Topics: {
        topicsList: ({ query }) => {
          const start = query.cursor === undefined ? 0 : Number(query.cursor);
          const end = start + (query.limit ?? pageSize);
          return Effect.succeed({
            items: topics.slice(start, end),
            nextCursor: end < topics.length ? String(end) : null,
          });
        },
      },
    });
  const filter = { namespaceId };

  it("Promise: list.page() returns 20 of 25 topics and list.items() returns all 25", async () => {
    const fake = fakeTopics();
    const client = createClient({ apiKey: "samva_sk_test", fetch: fake.fetch });

    const page = await client.topics.list.page(filter);
    expect(page.items).toHaveLength(pageSize);
    expect(page.nextCursor).not.toBeNull();
    expect(page.items.find((item) => item.name === lastTopic)).toBeUndefined();

    const all = [];
    for await (const item of client.topics.list.items(filter)) all.push(item);
    expect(all).toHaveLength(topics.length);
    expect(all.find((item) => item.name === lastTopic)?.id).toBe(topics[24]!.id);

    expect(fake.requests.map(({ query }) => [query.namespaceId, query.cursor])).toEqual([
      [namespaceId, undefined],
      [namespaceId, undefined],
      [namespaceId, "20"],
    ]);
    fake.assertComplete();
  });

  it.effect(
    "Effect: Topics.list.page() returns 20 of 25 topics and Topics.list.items() returns all 25",
    () =>
      Effect.gen(function* () {
        const fake = fakeTopics();
        const client = Layer.provide(
          Client.layer({ apiKey: "samva_sk_test" }),
          Layer.provide(FetchHttpClient.layer, Layer.succeed(FetchHttpClient.Fetch, fake.fetch)),
        );

        const page = yield* Topics.list.page(filter).pipe(Effect.provide(client));
        expect(page.items).toHaveLength(pageSize);
        expect(page.nextCursor).not.toBeNull();
        expect(page.items.find((item) => item.name === lastTopic)).toBeUndefined();

        const all = yield* Stream.runCollect(Topics.list.items(filter)).pipe(
          Effect.provide(client),
        );
        expect(all).toHaveLength(topics.length);
        expect(all.find((item) => item.name === lastTopic)?.id).toBe(topics[24]!.id);

        expect(fake.requests.map(({ query }) => [query.namespaceId, query.cursor])).toEqual([
          [namespaceId, undefined],
          [namespaceId, undefined],
          [namespaceId, "20"],
        ]);
        fake.assertComplete();
      }),
  );
});
