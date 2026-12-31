import { describe, expect, it } from "@effect/vitest";
import { Effect, Layer } from "effect";
import { FetchHttpClient } from "effect/http";

import * as Client from "../src/effect/client";
import * as Mailboxes from "../src/effect/mailboxes";
import { createClient } from "../src/promises";

const followUpId = "mfup_7q2xk9mvt4znw8rh";
/** A follow-up of a kind, with an outcome, evidence and gap that this release never heard of. */
const later = {
  id: followUpId,
  mailboxId: "mbx_7q2xk9mvt4znw8rh",
  source: {
    outboxId: null,
    actionId: null,
    messageId: "msg_7q2xk9mvt4znw8rh",
    threadId: "thread_7q2xk9mvt4znw8rh",
  },
  condition: { type: "decision", from: ["claims@insurer.test"], question: "Approved?" },
  due: { at: "2027-01-08T09:00:00.000Z", local: "2027-01-08T09:00", timeZone: "Europe/London" },
  status: "needsAttention",
  reason: "informationRequested",
  revision: 3,
  latestEvidence: {
    code: "decisionStated",
    messageId: "msg_8q2xk9mvt4znw8rh",
    threadId: null,
    from: "claims@insurer.test",
    occurredAt: "2027-01-05T09:00:00.000Z",
  },
  coverage: {
    from: "2027-01-01T09:00:00.000Z",
    through: "2027-01-05T09:00:00.000Z",
    gap: "limitReached",
  },
  createdAt: "2027-01-01T09:00:00.000Z",
  updatedAt: "2027-01-05T09:00:00.000Z",
  history: [],
  alerts: "push",
};
const known = {
  id: followUpId,
  condition: { type: "decision", from: ["claims@insurer.test"] },
  reason: "informationRequested",
  latestEvidence: { code: "decisionStated" },
  coverage: { gap: "limitReached" },
};
const fetch = async () => Response.json(later);

describe("a follow-up from a newer API", () => {
  it("still reads through the Promise client", async () => {
    const client = createClient({ apiKey: "samva_sk_test", fetch });
    expect(await client.mailboxes.getFollowUp({ followUpId })).toMatchObject(known);
  });

  it.effect("still reads through the Effect client", () =>
    Effect.gen(function* () {
      expect(yield* Mailboxes.getFollowUp({ followUpId })).toMatchObject(known);
    }).pipe(
      Effect.provide(
        Layer.provide(
          Client.layer({ apiKey: "samva_sk_test" }),
          Layer.provide(FetchHttpClient.layer, Layer.succeed(FetchHttpClient.Fetch, fetch)),
        ),
      ),
    ),
  );
});
