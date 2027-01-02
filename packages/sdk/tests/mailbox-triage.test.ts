import { describe, expect, it } from "@effect/vitest";
import { Effect, Layer, Schema } from "effect";
import { FetchHttpClient } from "effect/http";

import * as Client from "../src/effect/client";
import { SamvaApi, MailboxDraftId } from "../src/effect/generated";
import type { MailboxEmailDraft } from "../src/effect/generated/mailboxes";
import { MailboxEndpointId, MailboxSendReceipt } from "../src/effect/generated/shared";
import * as Mailboxes from "../src/effect/mailboxes";
import { createClient } from "../src/promises";
import { fakeSamvaApi, type ApiRequest } from "./support/fake-samva-api";

const mailboxIds = ["mbx_7q2xk9mvt4znw8rh", "mbx_8q2xk9mvt4znw8rh"];
const counts = { heldActions: 2, quarantinedMessages: 1, total: 3 };

const transport = () =>
  fakeSamvaApi(SamvaApi)({
    Mailboxes: {
      mailboxesListOrganizationThreads: ({ query }) => {
        expect(query.mailboxId).toEqual(mailboxIds);
        return Effect.succeed({ items: [], nextCursor: null });
      },
      mailboxesGetNeedsYou: () => Effect.succeed({ items: [], nextCursor: null, counts }),
    },
  });

const assertRequests = (requests: ReadonlyArray<ApiRequest>) => {
  expect(requests.map((request) => request.path)).toEqual([
    "/v1/mailboxes/threads",
    "/v1/mailboxes/needs-you",
  ]);
  expect(requests[0]?.query.state).toBe("active");
  expect(requests[0]?.query.kind).toBe("shared");
  expect(requests[0]?.query.includeReplyEvidence).toBe("true");
  expect(requests[1]?.query.cursor).toBe("past-end");
};

describe("mailbox triage facade transport", () => {
  it("preserves repeated mailbox filters and needs-you counts in the Promise facade", async () => {
    const { fetch, requests, assertComplete } = transport();
    const client = createClient({ apiKey: "samva_sk_test", fetch });
    expect(
      await client.mailboxes.listOrganizationThreads.page({
        mailboxId: mailboxIds,
        includeReplyEvidence: true,
        state: "active",
        kind: "shared",
      }),
    ).toEqual({ items: [], nextCursor: null });
    expect(
      (await client.mailboxes.getNeedsYou.page({ cursor: "past-end", limit: 2 })).counts,
    ).toEqual(counts);
    assertRequests(requests);
    assertComplete();
  });

  it.effect("preserves the same filters and counts through the Effect facade", () => {
    const { fetch, requests, assertComplete } = transport();
    return Effect.gen(function* () {
      expect(
        yield* Mailboxes.listOrganizationThreads.page({
          mailboxId: mailboxIds,
          includeReplyEvidence: true,
          state: "active",
          kind: "shared",
        }),
      ).toEqual({ items: [], nextCursor: null });
      expect((yield* Mailboxes.getNeedsYou.page({ cursor: "past-end", limit: 2 })).counts).toEqual(
        counts,
      );
      assertRequests(requests);
      assertComplete();
    }).pipe(
      Effect.provide(
        Layer.provide(
          Client.layer({ apiKey: "samva_sk_test" }),
          Layer.provide(FetchHttpClient.layer, Layer.succeed(FetchHttpClient.Fetch, fetch)),
        ),
      ),
    );
  });
});

const draft: MailboxEmailDraft = {
  id: Schema.decodeSync(MailboxDraftId)("mdraft_7q2xk9mvt4znw8rh"),
  channel: "email",
  threadId: null,
  inReplyToMessageId: null,
  state: "saved",
  lockedByActionId: null,
  to: ["reader@example.com"],
  subject: "Draft",
  createdAt: "2026-11-10T00:00:00.000Z",
  updatedAt: "2026-11-10T00:01:00.000Z",
  revision: 7,
  endpointId: null,
  cc: [],
  bcc: [],
  replyTo: [],
  html: null,
  text: "Saved content",
  attachments: [],
  forwarded: null,
  quotedMessage: null,
  bodyKind: "composed",
};
const draftTransport = () =>
  fakeSamvaApi(SamvaApi)({
    Mailboxes: { mailboxesGetDraft: () => Effect.succeed(draft) },
  });

const followUpBody = {
  inReplyToMessageId: "msg_7q2xk9mvt4znw8rh",
  text: "Have you had a chance to look at the quote?",
  followUp: { version: "a".repeat(64), requestKey: "draft-1" },
};
const followUpInput = { id: mailboxIds[0]!, ...followUpBody };
const reviewed = { id: followUpInput.id, draftId: draft.id, draftRevision: draft.revision };
const authorization = { idempotencyKey: "send-1" };
const followUpTransport = () =>
  fakeSamvaApi(SamvaApi)({
    Mailboxes: {
      mailboxesCreateDraft: ({ payload }) => {
        expect(payload).toEqual(followUpBody);
        return Effect.succeed(draft);
      },
      mailboxesSendDraft: ({ query, headers }) => {
        expect(query.draftRevision).toBe(draft.revision);
        expect(headers["idempotency-key"]).toBe(authorization.idempotencyKey);
        return Effect.succeed(
          Schema.decodeSync(MailboxSendReceipt)({
            actionId: "mbxact_7q2xk9mvt4znw8rh",
            draftId: draft.id,
            state: "approvalRequired",
            messageId: null,
            threadId: null,
            acceptedAt: null,
            waitReason: null,
            reviewExpectedAt: null,
            skippedRecipients: [],
            executeUntil: null,
            retryAt: null,
            problem: null,
            retryEligible: false,
            decision: null,
            createdAt: draft.createdAt,
            updatedAt: draft.updatedAt,
          }),
        );
      },
    },
  });

describe("reviewed follow-up transport", () => {
  it("preserves the parent, request key, revision and send key through Promise", async () => {
    const fake = followUpTransport();
    const client = createClient({ apiKey: "samva_sk_test", fetch: fake.fetch });
    expect((await client.mailboxes.createDraft(followUpInput)).revision).toBe(
      reviewed.draftRevision,
    );
    expect((await client.mailboxes.sendDraft(reviewed, authorization)).state).toBe(
      "approvalRequired",
    );
    fake.assertComplete();
  });
  it.effect("preserves the same inputs through Effect", () => {
    const fake = followUpTransport();
    return Effect.gen(function* () {
      expect((yield* Mailboxes.createDraft(followUpInput)).revision).toBe(reviewed.draftRevision);
      expect((yield* Mailboxes.sendDraft(reviewed, authorization)).state).toBe("approvalRequired");
      fake.assertComplete();
    }).pipe(
      Effect.provide(
        Layer.provide(
          Client.layer({ apiKey: "samva_sk_test" }),
          Layer.provide(FetchHttpClient.layer, Layer.succeed(FetchHttpClient.Fetch, fake.fetch)),
        ),
      ),
    );
  });
});

describe("mailbox draft sender", () => {
  it.effect("keeps the draft identity and revision in both SDK facades", () => {
    const payload = {
      targetMailboxId: mailboxIds[1]!,
      endpointId: Schema.decodeSync(MailboxEndpointId)("mbxep_7q2xk9mvt4znw8rh"),
      expectedRevision: draft.revision,
    };
    const input = { id: mailboxIds[0]!, draftId: draft.id, ...payload };
    const moved = { ...draft, endpointId: payload.endpointId, revision: draft.revision + 1 };
    const fake = fakeSamvaApi(SamvaApi)({
      Mailboxes: { mailboxesChangeDraftSender: () => Effect.succeed(moved) },
    });
    const client = createClient({ apiKey: "samva_sk_test", fetch: fake.fetch });
    return Effect.gen(function* () {
      expect(yield* Effect.promise(() => client.mailboxes.changeDraftSender(input))).toEqual(moved);
      expect(yield* Mailboxes.changeDraftSender(input)).toEqual(moved);
      expect(fake.requests).toHaveLength(2);
      for (const request of fake.requests)
        expect(request).toMatchObject({
          method: "POST",
          path: `/v1/mailboxes/${input.id}/drafts/${input.draftId}/sender`,
          body: payload,
        });
      fake.assertComplete();
    }).pipe(
      Effect.provide(
        Layer.provide(
          Client.layer({ apiKey: "samva_sk_test" }),
          Layer.provide(FetchHttpClient.layer, Layer.succeed(FetchHttpClient.Fetch, fake.fetch)),
        ),
      ),
    );
  });
});

describe("mailbox draft content revision", () => {
  it("preserves the revision through the Promise draft read", async () => {
    const fake = draftTransport();
    const client = createClient({ apiKey: "samva_sk_test", fetch: fake.fetch });
    expect(
      await client.mailboxes.getDraft({ id: mailboxIds[0]!, draftId: draft.id }),
    ).toMatchObject({ revision: 7, text: "Saved content" });
    fake.assertComplete();
  });

  it.effect("preserves the revision through the Effect draft read", () => {
    const fake = draftTransport();
    return Effect.gen(function* () {
      expect(yield* Mailboxes.getDraft({ id: mailboxIds[0]!, draftId: draft.id })).toMatchObject({
        revision: 7,
        text: "Saved content",
      });
      fake.assertComplete();
    }).pipe(
      Effect.provide(
        Layer.provide(
          Client.layer({ apiKey: "samva_sk_test" }),
          Layer.provide(FetchHttpClient.layer, Layer.succeed(FetchHttpClient.Fetch, fake.fetch)),
        ),
      ),
    );
  });
});
