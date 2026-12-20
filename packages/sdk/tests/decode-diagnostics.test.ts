import { assert, describe, expect, it } from "@effect/vitest";
import { Cause, Effect, Exit, Schema } from "effect";
import { HttpClient, HttpClientError, HttpClientResponse } from "effect/http";

import type { TopicSubscriptionCheck } from "../src";
import * as Client from "../src/effect/client";
import * as Email from "../src/effect/email";
import { FromAddressRequiredError } from "../src/effect/errors";
import { ContactCustomFields } from "../src/effect/generated/contacts";
import { TopicsGetEndpoint } from "../src/effect/generated/topics";
import { withResponseDiagnostics } from "../src/effect/internal/client";
import { describeIssue } from "../src/effect/internal/decode-diagnostics";
import { callEndpoint, endpointGroup } from "../src/effect/internal/operation";
import * as Topics from "../src/effect/topics";

const API_KEY = "samva_sk_test_secret";
const PII = "pii-recipient@example.com";
const SECRET = "sk_live_leaked_value";

/** Serve one JSON body for every request, recording each request's URL. */
const respond = (status: number, body: unknown) => {
  const urls: Array<string> = [];
  const layer = Client.layer({ apiKey: API_KEY, baseUrl: "https://api.test" });
  const http = HttpClient.make((request) => {
    urls.push(request.url);
    return Effect.succeed(
      HttpClientResponse.fromWeb(
        request,
        Response.json(body, { status, headers: { "x-samva-request-id": "req_decode" } }),
      ),
    );
  });
  return <A, E>(effect: Effect.Effect<A, E, Client.Service>) =>
    effect.pipe(Effect.provide(layer), Effect.provideService(HttpClient.HttpClient, http));
};

const send = {
  to: "ada@example.com",
  subject: "Hello",
  text: "Hi",
} as const;

const topic = {
  topicId: "tpc_0123456789abcdef",
  topicName: "Product news",
  status: "subscribed",
  explicit: true,
  subscribedAt: "2026-12-01T00:00:00.000Z",
  unsubscribedAt: null,
} as const;

/** Received values a message must never repeat. */
const expectNoLeak = (error: unknown) => {
  const rendered = [
    String((error as { message?: unknown }).message),
    String(error),
    JSON.stringify(error),
  ].join("\n");
  for (const value of [API_KEY, PII, SECRET, "jane@example.com"]) {
    expect(rendered).not.toContain(value);
  }
};

describe("response decode diagnostics", () => {
  it.effect("names the operation and missing field of a stale typed-error body", () =>
    Effect.gen(function* () {
      // Icon Maker's 0.40 fixture, from before `addresses` became required (0.51).
      const error = yield* Email.send(send).pipe(
        Effect.flip,
        respond(422, {
          _tag: "FromAddressRequiredError",
          message: "Pass from",
          verifiedDomains: ["example.com"],
        }),
      );

      // The error channel keeps the type it had: a StatusCodeError with the response status.
      assert(HttpClientError.isHttpClientError(error));
      assert(error.reason._tag === "StatusCodeError");
      expect(error.response?.status).toBe(422);
      expect(error.message).toContain(
        "messages.send (POST /v1/messages) returned a 422 body that does not match its declared errors: FromAddressRequiredError.addresses: Missing key",
      );
      expect(error.message).toContain("request: req_decode");
      expect(error).toMatchObject({ requestId: "req_decode" });

      // The parse issue rides along for programs that inspect it.
      const cause = error.reason.cause;
      assert(Schema.isSchemaError(cause));
      expect(cause.message).toMatch(/^FromAddressRequiredError\.addresses: Missing key\n/);
    }),
  );

  it.effect("keeps both failures of an undecodable error body in the client's cause", () =>
    Effect.gen(function* () {
      // Below the retry policy, which keeps the first failure, as it did before.
      const exit = yield* callEndpoint(endpointGroup("topics", TopicsGetEndpoint), "topicsGet", {
        params: { id: topic.topicId },
        headers: {},
      }).pipe(Effect.exit, respond(404, { _tag: "ResourceNotFoundError", message: PII }));
      assert(Exit.isFailure(exit));
      const failures = exit.cause.reasons
        .filter(Cause.isFailReason)
        .map(({ error }): unknown => error);
      expect(failures).toHaveLength(2);
      const [first, second] = failures;
      assert(HttpClientError.isHttpClientError(first));
      assert(Schema.isSchemaError(second));
      expect(first.reason).toMatchObject({ cause: second });
      expect(first.message).toContain(
        "topics.get (GET /v1/topics/:id) returned a 404 body that does not match its declared errors: ResourceNotFoundError.resource: Missing key",
      );
      expectNoLeak(first);
      expectNoLeak(second);
    }),
  );

  it.effect("still decodes a current typed-error body as the tagged error", () =>
    Effect.gen(function* () {
      // The exported error constructors double as wire fixtures, and require every field.
      const fixture = yield* Schema.encodeEffect(Schema.toCodecJson(FromAddressRequiredError))(
        new FromAddressRequiredError({
          message: "Pass from",
          verifiedDomains: ["example.com"],
          addresses: ["support@example.com"],
        }),
      );
      const caught = yield* Email.send(send).pipe(
        Effect.as("sent"),
        Effect.catchTag("FromAddressRequiredError", (error) =>
          Effect.succeed(error.addresses.join(",")),
        ),
        respond(422, fixture),
      );
      expect(caught).toBe("support@example.com");
    }),
  );

  it.effect("names an error body whose tag no declared error has", () =>
    Effect.gen(function* () {
      const error = yield* Email.send(send).pipe(
        Effect.flip,
        respond(422, { _tag: "RenamedError", message: PII }),
      );
      assert(HttpClientError.isHttpClientError(error));
      expect(error.message).toContain(
        "returned a 422 body that does not match its declared errors: Expected one of ValidationError | FromAddressRequiredError",
      );
      expectNoLeak(error);
    }),
  );

  it.effect("names the operation and every missing field of a stale success body", () =>
    Effect.gen(function* () {
      // Icon Maker's /v1/topics/check fixture, from before 0.58 added the three fields.
      const { explicit: _e, subscribedAt: _s, unsubscribedAt: _u, ...stale } = topic;
      const error = yield* Topics.checkSubscription({ email: PII, channel: "email" }).pipe(
        Effect.flip,
        respond(200, { contactId: null, channel: "email", topics: [stale] }),
      );

      assert(Schema.isSchemaError(error));
      expect(error.message).toContain(
        "topics.checkSubscription (GET /v1/topics/check) returned a 200 response that does not match its schema: " +
          "TopicSubscriptionCheck.topics[0].explicit: Missing key; " +
          "TopicSubscriptionCheck.topics[0].subscribedAt: Missing key; " +
          "TopicSubscriptionCheck.topics[0].unsubscribedAt: Missing key",
      );
      expect(error).toMatchObject({ requestId: "req_decode" });
      // The query carried the address; the message names only the path template.
      expectNoLeak(error);
    }),
  );

  it.effect("names expected types without repeating received values or credentials", () =>
    Effect.gen(function* () {
      const error = yield* Topics.checkSubscription({ email: PII, channel: "email" }).pipe(
        Effect.flip,
        respond(200, {
          contactId: PII,
          channel: "email",
          topics: [{ ...topic, topicName: { apiKey: SECRET }, status: PII }],
        }),
      );
      assert(Schema.isSchemaError(error));
      expect(error.message).toContain(
        "TopicSubscriptionCheck.topics[0].topicName: Expected string",
      );
      expect(error.message).toContain(
        'TopicSubscriptionCheck.topics[0].status: Expected "subscribed" | "unsubscribed"',
      );
      expect(error.message).toContain("TopicSubscriptionCheck.contactId:");
      expectNoLeak(error);
    }),
  );

  it.effect("describes a body that is not JSON without quoting it", () =>
    Effect.gen(function* () {
      const layer = Client.layer({ apiKey: API_KEY, baseUrl: "https://api.test" });
      const http = HttpClient.make((request) =>
        Effect.succeed(
          HttpClientResponse.fromWeb(
            request,
            new Response(`${PII} ${SECRET}`, {
              status: 422,
              headers: { "content-type": "application/json" },
            }),
          ),
        ),
      );
      const error = yield* Email.send(send).pipe(
        Effect.flip,
        Effect.provide(layer),
        Effect.provideService(HttpClient.HttpClient, http),
      );
      assert(HttpClientError.isHttpClientError(error));
      expect(error.message).toContain("does not match its declared errors: Expected a valid JSON");
      expectNoLeak(error);
    }),
  );

  it.effect("leaves a request encoding failure unchanged", () =>
    Effect.gen(function* () {
      // An empty name fails the payload schema before the request is sent.
      const exit = yield* Topics.create({ name: "" }).pipe(Effect.exit, respond(201, {}));
      assert(Exit.isFailure(exit));
      const error = exit.cause.reasons.find((reason) => reason._tag === "Fail");
      assert(error !== undefined && Schema.isSchemaError(error.error));
      expect(error.error.message).not.toContain("returned a");
      expect(error.error.message).toContain("a value with a length of at least 1");
    }),
  );

  it("masks record keys, which come from the body", () => {
    const exit = Schema.decodeUnknownExit(ContactCustomFields)({
      "jane@example.com": { nested: SECRET },
    });
    assert(Exit.isFailure(exit));
    const failure = exit.cause.reasons.find((reason) => reason._tag === "Fail");
    assert(failure !== undefined && Schema.isSchemaError(failure.error));
    const described = describeIssue(failure.error.issue);
    expect(described).toBe("ContactCustomFields[*]: Expected string | number | boolean | null");
    expectNoLeak(described);
  });

  it("bounds the message to the first five fields", () => {
    const exit = Schema.decodeUnknownExit(Schema.Array(Schema.String), { errors: "all" })(
      Array.from({ length: 8 }, (_, index) => index),
    );
    assert(Exit.isFailure(exit));
    const failure = exit.cause.reasons.find((reason) => reason._tag === "Fail");
    assert(failure !== undefined && Schema.isSchemaError(failure.error));
    expect(describeIssue(failure.error.issue)).toBe(
      "[0]: Expected string; [1]: Expected string; [2]: Expected string; [3]: Expected string; [4]: Expected string; and 3 more",
    );
  });
});

describe("response diagnostics cause", () => {
  const label = () => ({ name: "topics.get", method: "GET", path: "/v1/topics/:id" });

  it.effect("keeps defects beside a failure, as mapping the error did", () =>
    Effect.gen(function* () {
      const defect = new Error("boom");
      const exit = yield* withResponseDiagnostics(
        Effect.failCause(Cause.combine(Cause.fail("refused"), Cause.die(defect))),
        label,
      ).pipe(Effect.exit);
      assert(Exit.isFailure(exit));
      expect(exit.cause.reasons.filter(Cause.isFailReason).map(({ error }) => error)).toEqual([
        "refused",
      ]);
      expect(exit.cause.reasons.filter(Cause.isDieReason).map((reason) => reason.defect)).toEqual([
        defect,
      ]);
    }),
  );

  it.effect("passes an interruption through unchanged", () =>
    Effect.gen(function* () {
      const interrupted = Cause.interrupt(1);
      const exit = yield* withResponseDiagnostics(Effect.failCause(interrupted), label).pipe(
        Effect.exit,
      );
      assert(Exit.isFailure(exit));
      expect(exit.cause).toBe(interrupted);
    }),
  );
});

describe("response fixtures from published types", () => {
  it("rejects a stale success fixture at compile time", () => {
    // Wire types from `samva` describe the JSON each operation returns, so a fixture written
    // against them stops compiling when a release adds a required field.
    const current = {
      contactId: null,
      channel: "email",
      topics: [topic],
    } satisfies TopicSubscriptionCheck;
    const { explicit: _explicit, ...stale } = topic;
    // @ts-expect-error `explicit` is required since 0.58.
    const outdated: TopicSubscriptionCheck = { ...current, topics: [stale] };
    expect([current, outdated]).toHaveLength(2);
  });

  it("checks an error fixture against the Effect error's wire type", () => {
    // The root `samva` error names are the Promise client's error classes, not wire JSON; the
    // `samva/effect/errors` constructors are schemas, and their encoded type is the body.
    type Body = Schema.Codec.Encoded<typeof FromAddressRequiredError>;
    const current = {
      _tag: "FromAddressRequiredError",
      message: "Pass from",
      verifiedDomains: ["example.com"],
      addresses: ["support@example.com"],
    } satisfies Body;
    const { addresses: _addresses, ...stale } = current;
    // @ts-expect-error `addresses` is required since 0.51.
    const outdated: Body = stale;

    const decode = Schema.decodeUnknownSync(FromAddressRequiredError);
    expect(decode(current)).toBeInstanceOf(FromAddressRequiredError);
    expect(() => decode(outdated)).toThrow("Missing key");
  });
});
