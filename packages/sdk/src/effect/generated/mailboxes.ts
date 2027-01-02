// Auto-generated from OpenAPI; do not edit.

import type * as EffectBrand from "effect/Brand";
import { HttpApiEndpoint, HttpApiSchema, OpenApi } from "effect/http-api";
import * as Schema from "effect/Schema";

import {
  ApiKeySecurityMiddleware,
  AttachmentId,
  BillingProviderError,
  CampaignId,
  CampaignRunId,
  ConflictError,
  ConversationId,
  CreateMailboxChatDraftPayload,
  CreateMailboxEmailDraftPayload,
  CreateMailboxEndpointPayload,
  EmailAttachment,
  EmailCalendarPart,
  FlagDisabledError,
  ForbiddenError,
  GatewayTimeoutError,
  IntegrationId,
  InternalError,
  JsonObject,
  JsonValue,
  MailBundleCursor,
  MailFilterCondition,
  MailFollowUpConditionInput,
  MailFollowUpDueInput,
  MailboxActionDecision,
  MailboxActionId,
  MailboxChannel,
  MailboxDraftFieldEdit,
  MailboxDraftFieldId,
  MailboxDraftId,
  MailboxDraftImageEdit,
  MailboxEndpointId,
  MailboxGrantRole,
  MailboxHeldReplacement,
  MailboxHistoryRecording,
  MailboxId,
  MailboxLabelId,
  MailboxMetadata,
  MailboxMetadataPatch,
  MailboxRsvpResponse,
  MailboxSendConflictError,
  MailboxSendOutcome,
  MailboxSendReceipt,
  MailboxSendRefusedError,
  MailboxSendReview,
  MailboxThreadFolder,
  MailboxThreadId,
  MailboxThreadPriority,
  MalformedRequestError,
  MediaId,
  MessageId,
  NamespaceId,
  OnboardingReviewRequiredError,
  PaymentRequiredError,
  PersonalFollowUpInput,
  PolicyDecider,
  PolicyDecisionId,
  PolicyEffect,
  PolicyRequirement,
  PolicyReviewRound,
  PolicySubject,
  RateLimitedError,
  RenderLocale,
  RenderTimeZone,
  ReplyMailboxChatPayload,
  ReplyMailboxEmailPayload,
  ResourceNotFoundError,
  ScheduledMessageId,
  SendMailboxChatPayload,
  SendMailboxEmailPayload,
  SenderNotReadyError,
  ServiceUnavailableError,
  SkippedRecipient,
  SmsPhoneNumberId,
  SuccessResponse,
  SuggestedMailFilter,
  TemplateChannelVariantId,
  TemplateId,
  TemplatePublicationId,
  TimeZone,
  UnauthorizedError,
  UnsubscribeConfirmationRequiredError,
  UserId,
  ValidationError,
  WhatsAppNumberId,
  WhatsAppServiceWindowClosedError,
  __SamvaRuntimeSensitiveString,
} from "./shared";

export type MailboxKind = "personal" | "shared";
export const MailboxKind = /* @__PURE__ */ (() =>
  Schema.Union([Schema.Literal("personal"), Schema.Literal("shared")]).annotate({
    description: "Whether a mailbox belongs to one person or is shared with a team.",
    identifier: "MailboxKind",
  }))();
export type MailboxStatus = "active" | "paused";
export const MailboxStatus = /* @__PURE__ */ (() =>
  Schema.Union([Schema.Literal("active"), Schema.Literal("paused")]).annotate({
    identifier: "MailboxStatus",
  }))();
export type MailboxActionResolution = {
  readonly outcome: "approved" | "denied" | "cancelled";
  readonly actor: {
    readonly kind: "user" | "apiKey" | "extension" | "externalAgent" | "samvaAgent" | "system";
    readonly id: string;
    readonly displayName?: string | null;
    readonly source:
      | "humanUi"
      | "externalApi"
      | "externalAgent"
      | "extension"
      | "samvaManagedAgent"
      | "system";
  };
  readonly resolvedAt: string;
  readonly reason: string | null;
};
export const MailboxActionResolution = /* @__PURE__ */ (() =>
  Schema.Struct({
    outcome: Schema.Union([
      Schema.Literal("approved"),
      Schema.Literal("denied"),
      Schema.Literal("cancelled"),
    ]),
    actor: Schema.Struct({
      kind: Schema.Union([
        Schema.Literal("user"),
        Schema.Literal("apiKey"),
        Schema.Literal("extension"),
        Schema.Literal("externalAgent"),
        Schema.Literal("samvaAgent"),
        Schema.Literal("system"),
      ]),
      id: Schema.String,
      displayName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      source: Schema.Union([
        Schema.Literal("humanUi"),
        Schema.Literal("externalApi"),
        Schema.Literal("externalAgent"),
        Schema.Literal("extension"),
        Schema.Literal("samvaManagedAgent"),
        Schema.Literal("system"),
      ]),
    }).annotate({ description: "Who resolved the approval." }),
    resolvedAt: Schema.String,
    reason: Schema.Union([Schema.String, Schema.Null]).annotate({
      description: "The denial reason; null for an approval or a cancellation.",
    }),
  }).annotate({
    description: "How the action's approval ended.",
    identifier: "MailboxActionResolution",
  }))();
export type MailboxAlwaysAllow = {
  readonly by: "owner" | "admin" | "approver";
  readonly allowed: boolean;
};
export const MailboxAlwaysAllow = /* @__PURE__ */ (() =>
  Schema.Struct({
    by: Schema.Union([
      Schema.Literal("owner"),
      Schema.Literal("admin"),
      Schema.Literal("approver"),
    ]).annotate({
      description:
        "Who may approve with Always allow. `owner`: only the organization owner, because it lets an integration tool run without approval for every agent. `admin`: an organization owner or admin, because it adds a rule for one hosted agent or API key. `approver`: anyone who may approve the action.",
    }),
    allowed: Schema.Boolean.annotate({ description: "Whether the caller is someone `by` names." }),
  }).annotate({ identifier: "MailboxAlwaysAllow" }))();
export type MailboxToolCall = {
  readonly name: string;
  readonly argumentsHash: string;
  readonly arguments: { readonly [x: string]: JsonValue };
};
export const MailboxToolCall = /* @__PURE__ */ (() =>
  Schema.Struct({
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({ expected: "a string with at most 128 code points" }),
      )
      .check(
        Schema.isMaxLength(128).annotate({ expected: "a value with a length of at most 128" }),
      ),
    argumentsHash: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[0-9a-f]{64}$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9a-f]{64}$",
      }),
    ),
    arguments: Schema.Record(Schema.String, JsonValue),
  }).annotate({ identifier: "MailboxToolCall" }))();
export type MailboxHandoff = { readonly reason: string };
export const MailboxHandoff = /* @__PURE__ */ (() =>
  Schema.Struct({
    reason: Schema.String.annotate({
      description: "Why the conversation needs people, in the agent's words.",
    }),
  }).annotate({ identifier: "MailboxHandoff" }))();
export type MailboxReviewFacts = {
  readonly recipients: number;
  readonly priorContact: "all" | "some" | "none" | "unknown";
  readonly organizationAgeDays: number;
  readonly earlierFlags: number;
  readonly attachments: boolean;
  readonly linkDomains: globalThis.ReadonlyArray<string>;
};
export const MailboxReviewFacts = /* @__PURE__ */ (() =>
  Schema.Struct({
    recipients: Schema.Finite.check(Schema.isFinite().annotate({ expected: "a finite number" })),
    priorContact: Schema.Union([
      Schema.Literal("all"),
      Schema.Literal("some"),
      Schema.Literal("none"),
      Schema.Literal("unknown"),
    ]),
    organizationAgeDays: Schema.Finite.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    earlierFlags: Schema.Finite.check(Schema.isFinite().annotate({ expected: "a finite number" })),
    attachments: Schema.Boolean,
    linkDomains: Schema.Array(Schema.String),
  }).annotate({ identifier: "MailboxReviewFacts" }))();
export type MailboxDraftState = "saved" | "locked" | "sent";
export const MailboxDraftState = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Literal("saved"),
    Schema.Literal("locked"),
    Schema.Literal("sent"),
  ]).annotate({ identifier: "MailboxDraftState" }))();
export type MailboxAgentActivity = {
  readonly actions: {
    readonly byType: globalThis.ReadonlyArray<{
      readonly type:
        | "sendMessage"
        | "reply"
        | "updateDraft"
        | "createNote"
        | "assignThread"
        | "changeThreadState"
        | "call"
        | "extensionRequest"
        | "toolCall"
        | "handoff";
      readonly count: number;
    }>;
    readonly byState: globalThis.ReadonlyArray<{
      readonly state:
        | "proposed"
        | "allowed"
        | "approvalRequired"
        | "policyDenied"
        | "approved"
        | "approvalDenied"
        | "executing"
        | "executed"
        | "failed"
        | "queued"
        | "accepted"
        | "completed"
        | "notSent"
        | "uncertain";
      readonly count: number;
    }>;
  };
  readonly events: {
    readonly byType: globalThis.ReadonlyArray<{
      readonly type:
        | "mailbox.created"
        | "endpoint.attached"
        | "endpoint.detached"
        | "message.received"
        | "message.released"
        | "message.sent"
        | "thread.created"
        | "action.proposed"
        | "action.policy_decided"
        | "action.approval_requested"
        | "action.approval_resolved"
        | "action.accepted"
        | "action.executed"
        | "action.failed";
      readonly count: number;
    }>;
  };
  readonly pendingApprovals: number;
  readonly bookings: {
    readonly booked: number;
    readonly rescheduled: number;
    readonly cancelled: number;
  };
  readonly medianFirstReplySeconds: number | null;
};
export const MailboxAgentActivity = /* @__PURE__ */ (() =>
  Schema.Struct({
    actions: Schema.Struct({
      byType: Schema.Array(
        Schema.Struct({
          type: Schema.Union([
            Schema.Literal("sendMessage"),
            Schema.Literal("reply"),
            Schema.Literal("updateDraft"),
            Schema.Literal("createNote"),
            Schema.Literal("assignThread"),
            Schema.Literal("changeThreadState"),
            Schema.Literal("call"),
            Schema.Literal("extensionRequest"),
            Schema.Literal("toolCall"),
            Schema.Literal("handoff"),
          ]),
          count: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
            .check(
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
            )
            .check(
              Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                expected: "a value less than or equal to 9007199254740991",
              }),
            ),
        }),
      ),
      byState: Schema.Array(
        Schema.Struct({
          state: Schema.Union([
            Schema.Literal("proposed"),
            Schema.Literal("allowed"),
            Schema.Literal("approvalRequired"),
            Schema.Literal("policyDenied"),
            Schema.Literal("approved"),
            Schema.Literal("approvalDenied"),
            Schema.Literal("executing"),
            Schema.Literal("executed"),
            Schema.Literal("failed"),
            Schema.Literal("queued"),
            Schema.Literal("accepted"),
            Schema.Literal("completed"),
            Schema.Literal("notSent"),
            Schema.Literal("uncertain"),
          ]),
          count: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
            .check(
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
            )
            .check(
              Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                expected: "a value less than or equal to 9007199254740991",
              }),
            ),
        }),
      ),
    }),
    events: Schema.Struct({
      byType: Schema.Array(
        Schema.Struct({
          type: Schema.Union([
            Schema.Literal("mailbox.created"),
            Schema.Literal("endpoint.attached"),
            Schema.Literal("endpoint.detached"),
            Schema.Literal("message.received"),
            Schema.Literal("message.released"),
            Schema.Literal("message.sent"),
            Schema.Literal("thread.created"),
            Schema.Literal("action.proposed"),
            Schema.Literal("action.policy_decided"),
            Schema.Literal("action.approval_requested"),
            Schema.Literal("action.approval_resolved"),
            Schema.Literal("action.accepted"),
            Schema.Literal("action.executed"),
            Schema.Literal("action.failed"),
          ]),
          count: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
            .check(
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
            )
            .check(
              Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                expected: "a value less than or equal to 9007199254740991",
              }),
            ),
        }),
      ),
    }),
    pendingApprovals: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    bookings: Schema.Struct({
      booked: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(9007199254740991).annotate({
            expected: "a value less than or equal to 9007199254740991",
          }),
        ),
      rescheduled: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(9007199254740991).annotate({
            expected: "a value less than or equal to 9007199254740991",
          }),
        ),
      cancelled: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(9007199254740991).annotate({
            expected: "a value less than or equal to 9007199254740991",
          }),
        ),
    }),
    medianFirstReplySeconds: Schema.Union([
      Schema.Finite.check(Schema.isFinite().annotate({ expected: "a finite number" })).check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      Schema.Null,
    ]),
  }).annotate({ identifier: "MailboxAgentActivity" }))();
export type MailboxAutomatedSendId = string & EffectBrand.Brand<"MailboxAutomatedSendId">;
export const MailboxAutomatedSendId = /* @__PURE__ */ (() =>
  Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^mbxauto_[0-9a-hjkmnp-tv-z]{16,24}$", "u")).annotate({
      expected: "a string matching the RegExp ^mbxauto_[0-9a-hjkmnp-tv-z]{16,24}$",
      identifier: "MailboxAutomatedSendId",
    }),
  ).pipe(Schema.brand("MailboxAutomatedSendId")))();
export type MailboxAutomatedSendAttachment = {
  readonly filename: string;
  readonly contentType: string;
  readonly size: number;
};
export const MailboxAutomatedSendAttachment = /* @__PURE__ */ (() =>
  Schema.Struct({
    filename: Schema.String,
    contentType: Schema.String,
    size: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
  }).annotate({ identifier: "MailboxAutomatedSendAttachment" }))();
export type MailboxDraftWriting =
  | {
      readonly kind: "message";
      readonly subject: string;
      readonly html: string;
      readonly text: string;
      readonly branded: boolean;
    }
  | { readonly kind: "question"; readonly question: string };
export const MailboxDraftWriting = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Struct({
      kind: Schema.Literal("message"),
      subject: Schema.String.check(
        Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
      )
        .check(
          Schema.isMaxCodePoints(998).annotate({
            expected: "a string with at most 998 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate({
            expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
          }),
        )
        .check(
          Schema.isMaxLength(998).annotate({ expected: "a value with a length of at most 998" }),
        ),
      html: Schema.String,
      text: Schema.String,
      branded: Schema.Boolean,
    }),
    Schema.Struct({
      kind: Schema.Literal("question"),
      question: Schema.String.check(
        Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
      )
        .check(
          Schema.isMaxCodePoints(500).annotate({
            expected: "a string with at most 500 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate({
            expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
          }),
        )
        .check(
          Schema.isMaxLength(500).annotate({ expected: "a value with a length of at most 500" }),
        ),
    }),
  ]).annotate({ identifier: "MailboxDraftWriting" }))();
export type MailSyncPosition = { readonly epoch: string; readonly seq: number };
export const MailSyncPosition = /* @__PURE__ */ (() =>
  Schema.Struct({
    epoch: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]{1,64}$", "u")).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9_-]{1,64}$",
      }),
    ),
    seq: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
  }).annotate({ identifier: "MailSyncPosition" }))();
export type MailCommandConflict = {
  readonly code: "draftChanged" | "outboxChanged";
  readonly message: string;
  readonly currentRevision: number | null;
};
export const MailCommandConflict = /* @__PURE__ */ (() =>
  Schema.Struct({
    code: Schema.Union([Schema.Literal("draftChanged"), Schema.Literal("outboxChanged")]),
    message: Schema.String,
    currentRevision: Schema.Union([
      Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(9007199254740991).annotate({
            expected: "a value less than or equal to 9007199254740991",
          }),
        ),
      Schema.Null,
    ]),
  }).annotate({ identifier: "MailCommandConflict" }))();
export type MailOutboxItemId = string & EffectBrand.Brand<"MailOutboxItemId">;
export const MailOutboxItemId = /* @__PURE__ */ (() =>
  Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^mout_[0-9a-hjkmnp-tv-z]{16,24}$", "u")).annotate({
      expected: "a string matching the RegExp ^mout_[0-9a-hjkmnp-tv-z]{16,24}$",
      identifier: "MailOutboxItemId",
    }),
  ).pipe(Schema.brand("MailOutboxItemId")))();
export type MailOutboxProblem = { readonly code: string; readonly message: string };
export const MailOutboxProblem = /* @__PURE__ */ (() =>
  Schema.Struct({ code: Schema.String, message: Schema.String }).annotate({
    identifier: "MailOutboxProblem",
  }))();
export type MailFollowUpId = string & EffectBrand.Brand<"MailFollowUpId">;
export const MailFollowUpId = /* @__PURE__ */ (() =>
  Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^mfup_[0-9a-hjkmnp-tv-z]{16,24}$", "u")).annotate({
      expected: "a string matching the RegExp ^mfup_[0-9a-hjkmnp-tv-z]{16,24}$",
      identifier: "MailFollowUpId",
    }),
  ).pipe(Schema.brand("MailFollowUpId")))();
export type MailFollowUpExpectation = {
  readonly type: string;
  readonly from: globalThis.ReadonlyArray<string>;
  readonly match?: string;
  readonly question?: string;
  readonly references?: globalThis.ReadonlyArray<string>;
  readonly recipient?: string;
  readonly remindAt?: string;
};
export const MailFollowUpExpectation = /* @__PURE__ */ (() =>
  Schema.Struct({
    type: Schema.String.annotate({
      description: "Currently `reply`, `decision`. Expect new values over time.",
    }),
    from: Schema.Array(Schema.String).annotate({ description: "Whose mail counts." }),
    match: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "For a reply: `any` when one of them is enough, `all` when each has to answer.",
      }),
    ),
    question: Schema.optionalKey(
      Schema.String.annotate({ description: "For a decision: what is being decided." }),
    ),
    references: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: "For a decision: the exact text that names the case.",
      }),
    ),
    recipient: Schema.optionalKey(
      Schema.String.annotate({ description: "For a decision: the alias used only for the case." }),
    ),
    remindAt: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "MailFollowUpExpectation" }))();
export type MailFollowUpCoverage = {
  readonly from: string;
  readonly through: string;
  readonly gap: string | null;
};
export const MailFollowUpCoverage = /* @__PURE__ */ (() =>
  Schema.Struct({
    from: Schema.String,
    through: Schema.String,
    gap: Schema.Union([
      Schema.String.annotate({
        description:
          "Currently `mailboxInactive`, `limitReached`, `checkUnavailable`, `historyUnavailable`. Expect new values over time.",
      }),
      Schema.Null,
    ]),
  }).annotate({ identifier: "MailFollowUpCoverage" }))();
export type MailboxScheduledCopyContent = {
  readonly from: string | null;
  readonly to: globalThis.ReadonlyArray<string>;
  readonly cc: globalThis.ReadonlyArray<string>;
  readonly bcc: globalThis.ReadonlyArray<string>;
  readonly subject: string | null;
  readonly html: string | null;
  readonly text: string | null;
};
export const MailboxScheduledCopyContent = /* @__PURE__ */ (() =>
  Schema.Struct({
    from: Schema.Union([Schema.String, Schema.Null]),
    to: Schema.Array(Schema.String),
    cc: Schema.Array(Schema.String),
    bcc: Schema.Array(Schema.String),
    subject: Schema.Union([Schema.String, Schema.Null]),
    html: Schema.Union([Schema.String, Schema.Null]),
    text: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "MailboxScheduledCopyContent" }))();
export type MailboxEventId = string & EffectBrand.Brand<"MailboxEventId">;
export const MailboxEventId = /* @__PURE__ */ (() =>
  Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^mbxevt_[0-9a-hjkmnp-tv-z]{16,24}$", "u")).annotate({
      expected: "a string matching the RegExp ^mbxevt_[0-9a-hjkmnp-tv-z]{16,24}$",
      identifier: "MailboxEventId",
    }),
  ).pipe(Schema.brand("MailboxEventId")))();
export type MailboxGrantId = string & EffectBrand.Brand<"MailboxGrantId">;
export const MailboxGrantId = /* @__PURE__ */ (() =>
  Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^mbxacl_[0-9a-hjkmnp-tv-z]{16,24}$", "u")).annotate({
      expected: "a string matching the RegExp ^mbxacl_[0-9a-hjkmnp-tv-z]{16,24}$",
      identifier: "MailboxGrantId",
    }),
  ).pipe(Schema.brand("MailboxGrantId")))();
export type MailboxMessageSender = {
  readonly actor?: {
    readonly kind: "user" | "apiKey" | "extension" | "externalAgent" | "samvaAgent" | "system";
    readonly id: string;
    readonly displayName?: string | null;
  } | null;
  readonly displayName?: string | null;
  readonly address: string;
};
export const MailboxMessageSender = /* @__PURE__ */ (() =>
  Schema.Struct({
    actor: Schema.optionalKey(
      Schema.Union([
        Schema.Struct({
          kind: Schema.Union([
            Schema.Literal("user"),
            Schema.Literal("apiKey"),
            Schema.Literal("extension"),
            Schema.Literal("externalAgent"),
            Schema.Literal("samvaAgent"),
            Schema.Literal("system"),
          ]),
          id: Schema.String,
          displayName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
        Schema.Null,
      ]),
    ),
    displayName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    address: Schema.String,
  }).annotate({ identifier: "MailboxMessageSender" }))();
export type MailboxInviteState = "current" | "updated" | "cancelled";
export const MailboxInviteState = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Literal("current"),
    Schema.Literal("updated"),
    Schema.Literal("cancelled"),
  ]).annotate({ identifier: "MailboxInviteState" }))();
export type MailboxInviteParty = { readonly address: string; readonly name: string | null };
export const MailboxInviteParty = /* @__PURE__ */ (() =>
  Schema.Struct({
    address: Schema.String,
    name: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "MailboxInviteParty" }))();
export type MailboxInviteResponse =
  | "needsAction"
  | "accepted"
  | "tentative"
  | "declined"
  | "delegated";
export const MailboxInviteResponse = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Literal("needsAction"),
    Schema.Literal("accepted"),
    Schema.Literal("tentative"),
    Schema.Literal("declined"),
    Schema.Literal("delegated"),
  ]).annotate({ identifier: "MailboxInviteResponse" }))();
export type MailboxMessageRecipient = {
  readonly kind: "to" | "cc" | "bcc";
  readonly actor?: {
    readonly kind: "user" | "apiKey" | "extension" | "externalAgent" | "samvaAgent" | "system";
    readonly id: string;
    readonly displayName?: string | null;
  } | null;
  readonly displayName?: string | null;
  readonly address: string;
};
export const MailboxMessageRecipient = /* @__PURE__ */ (() =>
  Schema.Struct({
    kind: Schema.Union([Schema.Literal("to"), Schema.Literal("cc"), Schema.Literal("bcc")]),
    actor: Schema.optionalKey(
      Schema.Union([
        Schema.Struct({
          kind: Schema.Union([
            Schema.Literal("user"),
            Schema.Literal("apiKey"),
            Schema.Literal("extension"),
            Schema.Literal("externalAgent"),
            Schema.Literal("samvaAgent"),
            Schema.Literal("system"),
          ]),
          id: Schema.String,
          displayName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
        Schema.Null,
      ]),
    ),
    displayName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    address: Schema.String,
  }).annotate({ identifier: "MailboxMessageRecipient" }))();
export type MailboxMessageAuthentication = {
  readonly spf: string | null;
  readonly dkim: string | null;
  readonly dmarc: string | null;
};
export const MailboxMessageAuthentication = /* @__PURE__ */ (() =>
  Schema.Struct({
    spf: Schema.Union([Schema.String, Schema.Null]),
    dkim: Schema.Union([Schema.String, Schema.Null]),
    dmarc: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "MailboxMessageAuthentication" }))();
export type MailboxMessageSafety = {
  readonly level: "normal" | "warning" | "protected";
  readonly reasons: globalThis.ReadonlyArray<
    | "phishing"
    | "fraud"
    | "malicious"
    | "suspicious"
    | "impersonation"
    | "credential_lure"
    | "payment_pressure"
    | "agent_instruction"
    | "deceptive_link"
    | "deceptive_sender"
    | "unverified_brand"
    | "offsite_sign_in"
    | "screening_unavailable"
  >;
};
export const MailboxMessageSafety = /* @__PURE__ */ (() =>
  Schema.Struct({
    level: Schema.Union([
      Schema.Literal("normal"),
      Schema.Literal("warning"),
      Schema.Literal("protected"),
    ]),
    reasons: Schema.Array(
      Schema.Union([
        Schema.Literal("phishing"),
        Schema.Literal("fraud"),
        Schema.Literal("malicious"),
        Schema.Literal("suspicious"),
        Schema.Literal("impersonation"),
        Schema.Literal("credential_lure"),
        Schema.Literal("payment_pressure"),
        Schema.Literal("agent_instruction"),
        Schema.Literal("deceptive_link"),
        Schema.Literal("deceptive_sender"),
        Schema.Literal("unverified_brand"),
        Schema.Literal("offsite_sign_in"),
        Schema.Literal("screening_unavailable"),
      ]),
    ),
  }).annotate({ identifier: "MailboxMessageSafety" }))();
export type MailboxChatMedia = {
  readonly type: string;
  readonly contentType: string | null;
  readonly filename: string | null;
  readonly caption: string | null;
};
export const MailboxChatMedia = /* @__PURE__ */ (() =>
  Schema.Struct({
    type: Schema.String,
    contentType: Schema.Union([Schema.String, Schema.Null]),
    filename: Schema.Union([Schema.String, Schema.Null]),
    caption: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "MailboxChatMedia" }))();
export type MailboxChatMessageTemplate = { readonly name: string; readonly language: string };
export const MailboxChatMessageTemplate = /* @__PURE__ */ (() =>
  Schema.Struct({ name: Schema.String, language: Schema.String }).annotate({
    identifier: "MailboxChatMessageTemplate",
  }))();
export type MailboxDownloadUrl = { readonly url: string; readonly expiresAt: string };
export const MailboxDownloadUrl = /* @__PURE__ */ (() =>
  Schema.Struct({ url: Schema.String, expiresAt: Schema.String }).annotate({
    identifier: "MailboxDownloadUrl",
  }))();
export type MailboxEmptySpamAccepted = { readonly count: number };
export const MailboxEmptySpamAccepted = /* @__PURE__ */ (() =>
  Schema.Struct({
    count: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
  }).annotate({ identifier: "MailboxEmptySpamAccepted" }))();
export type MailboxThreadSender = {
  readonly address: string | null;
  readonly displayName: string | null;
};
export const MailboxThreadSender = /* @__PURE__ */ (() =>
  Schema.Struct({
    address: Schema.Union([Schema.String, Schema.Null]),
    displayName: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "MailboxThreadSender" }))();
export type MailboxUndeliveredRecipient = {
  readonly address: string;
  readonly status: "failed" | "bounced";
  readonly reason: string;
};
export const MailboxUndeliveredRecipient = /* @__PURE__ */ (() =>
  Schema.Struct({
    address: Schema.String,
    status: Schema.Union([Schema.Literal("failed"), Schema.Literal("bounced")]).annotate({
      description:
        "`bounced` when the receiving server refused the email for good. `failed` when it was not sent, or the receiving server never accepted it.",
    }),
    reason: Schema.String.annotate({
      description: "Why the email did not arrive, as a sentence to show the sender.",
    }),
  }).annotate({ identifier: "MailboxUndeliveredRecipient" }))();
export type MailboxThreadSpam = {
  readonly reason:
    | "spam"
    | "dmarc"
    | "virus"
    | "virus_unscanned"
    | "verdict_missing"
    | "phishing"
    | "fraud"
    | "prompt_injection"
    | null;
  readonly source: "receipt" | "classifier" | "reader";
};
export const MailboxThreadSpam = /* @__PURE__ */ (() =>
  Schema.Struct({
    reason: Schema.Union([
      Schema.Union([
        Schema.Literal("spam"),
        Schema.Literal("dmarc"),
        Schema.Literal("virus"),
        Schema.Literal("virus_unscanned"),
        Schema.Literal("verdict_missing"),
        Schema.Literal("phishing"),
        Schema.Literal("fraud"),
        Schema.Literal("prompt_injection"),
      ]),
      Schema.Null,
    ]),
    source: Schema.Union([
      Schema.Literal("receipt"),
      Schema.Literal("classifier"),
      Schema.Literal("reader"),
    ]),
  }).annotate({ identifier: "MailboxThreadSpam" }))();
export type MailboxThreadParticipant = {
  readonly actor: {
    readonly kind: "user" | "apiKey" | "extension" | "externalAgent" | "samvaAgent" | "system";
    readonly id: string;
    readonly displayName?: string | null;
  };
  readonly role: "recipient" | "sender" | "assignee" | "observer";
  readonly address?: string | null;
};
export const MailboxThreadParticipant = /* @__PURE__ */ (() =>
  Schema.Struct({
    actor: Schema.Struct({
      kind: Schema.Union([
        Schema.Literal("user"),
        Schema.Literal("apiKey"),
        Schema.Literal("extension"),
        Schema.Literal("externalAgent"),
        Schema.Literal("samvaAgent"),
        Schema.Literal("system"),
      ]),
      id: Schema.String,
      displayName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    }),
    role: Schema.Union([
      Schema.Literal("recipient"),
      Schema.Literal("sender"),
      Schema.Literal("assignee"),
      Schema.Literal("observer"),
    ]),
    address: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  }).annotate({ identifier: "MailboxThreadParticipant" }))();
export type MailboxWhatsAppServiceWindow = {
  readonly open: boolean;
  readonly expiresAt: string | null;
};
export const MailboxWhatsAppServiceWindow = /* @__PURE__ */ (() =>
  Schema.Struct({
    open: Schema.Boolean,
    expiresAt: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "MailboxWhatsAppServiceWindow" }))();
export type MailFilterKeepLatestReadback = {
  readonly status: "queued" | "done" | "partial" | "skipped";
  readonly selfFiled: boolean;
  readonly superseded: number;
  readonly reason?:
    | "noSender"
    | "noSubject"
    | "subjectTooLong"
    | "unauthenticated"
    | "filterChanged"
    | "notInInbox"
    | "scanLimit"
    | "budget"
    | "expired"
    | "sourceRemoved";
  readonly retained: boolean;
};
export const MailFilterKeepLatestReadback = /* @__PURE__ */ (() =>
  Schema.Struct({
    status: Schema.Union([
      Schema.Literal("queued"),
      Schema.Literal("done"),
      Schema.Literal("partial"),
      Schema.Literal("skipped"),
    ]),
    selfFiled: Schema.Boolean,
    superseded: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({ expected: "a value less than or equal to 50" }),
      ),
    reason: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("noSender"),
        Schema.Literal("noSubject"),
        Schema.Literal("subjectTooLong"),
        Schema.Literal("unauthenticated"),
        Schema.Literal("filterChanged"),
        Schema.Literal("notInInbox"),
        Schema.Literal("scanLimit"),
        Schema.Literal("budget"),
        Schema.Literal("expired"),
        Schema.Literal("sourceRemoved"),
      ]),
    ),
    retained: Schema.Boolean,
  }).annotate({ identifier: "MailFilterKeepLatestReadback" }))();
export type MailFilterForward = {
  readonly to: string;
  readonly status:
    | "queued"
    | "held"
    | "sending"
    | "sent"
    | "failed"
    | "uncertain"
    | "not_forwarded"
    | "handled_elsewhere";
  readonly reason?: string;
  readonly actionId?: string;
  readonly at?: string;
};
export const MailFilterForward = /* @__PURE__ */ (() =>
  Schema.Struct({
    to: Schema.String,
    status: Schema.Union([
      Schema.Literal("queued"),
      Schema.Literal("held"),
      Schema.Literal("sending"),
      Schema.Literal("sent"),
      Schema.Literal("failed"),
      Schema.Literal("uncertain"),
      Schema.Literal("not_forwarded"),
      Schema.Literal("handled_elsewhere"),
    ]),
    reason: Schema.optionalKey(Schema.String),
    actionId: Schema.optionalKey(Schema.String),
    at: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "MailFilterForward" }))();
export type MailboxNoteId = string & EffectBrand.Brand<"MailboxNoteId">;
export const MailboxNoteId = /* @__PURE__ */ (() =>
  Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^note_[0-9a-hjkmnp-tv-z]{16,24}$", "u")).annotate({
      expected: "a string matching the RegExp ^note_[0-9a-hjkmnp-tv-z]{16,24}$",
      identifier: "MailboxNoteId",
    }),
  ).pipe(Schema.brand("MailboxNoteId")))();
export type MailboxEmptyTrashAccepted = { readonly count: number };
export const MailboxEmptyTrashAccepted = /* @__PURE__ */ (() =>
  Schema.Struct({
    count: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
  }).annotate({ identifier: "MailboxEmptyTrashAccepted" }))();
export type MailFilterForwarding = {
  readonly consented: boolean;
  readonly limit: number;
  readonly occupied: number;
  readonly held: number;
  readonly freesAt: string | null;
};
export const MailFilterForwarding = /* @__PURE__ */ (() =>
  Schema.Struct({
    consented: Schema.Boolean,
    limit: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    occupied: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    held: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    freesAt: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "MailFilterForwarding" }))();
export type MailFilterHealth = {
  readonly filterId: string;
  readonly matchedThisWeek: number;
  readonly lastMatchedAt: string | null;
  readonly corrections: number;
  readonly caught: number;
};
export const MailFilterHealth = /* @__PURE__ */ (() =>
  Schema.Struct({
    filterId: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    ),
    matchedThisWeek: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    lastMatchedAt: Schema.Union([Schema.String, Schema.Null]),
    corrections: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    caught: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
  }).annotate({ identifier: "MailFilterHealth" }))();
export type MailFilterSuggestionProposer = {
  readonly kind: "person" | "apiKey" | "agent";
  readonly name: string;
};
export const MailFilterSuggestionProposer = /* @__PURE__ */ (() =>
  Schema.Struct({
    kind: Schema.Union([
      Schema.Literal("person"),
      Schema.Literal("apiKey"),
      Schema.Literal("agent"),
    ]),
    name: Schema.String,
  }).annotate({ identifier: "MailFilterSuggestionProposer" }))();
export type MailFollowUpAlerts =
  | "push"
  | "noDevice"
  | "mailboxInactive"
  | "mailboxMuted"
  | "quietHours";
export const MailFollowUpAlerts = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Literal("push"),
    Schema.Literal("noDevice"),
    Schema.Literal("mailboxInactive"),
    Schema.Literal("mailboxMuted"),
    Schema.Literal("quietHours"),
  ]).annotate({
    description:
      "Whether a push notification would arrive at the deadline. Anything but `push` means the result appears only in Mail.",
    identifier: "MailFollowUpAlerts",
  }))();
export type MailboxCallerAccess = {
  readonly read: boolean;
  readonly organize: boolean;
  readonly draft: boolean;
  readonly send: boolean;
};
export const MailboxCallerAccess = /* @__PURE__ */ (() =>
  Schema.Struct({
    read: Schema.Boolean.annotate({
      description: "Whether the caller can read and search threads.",
    }),
    organize: Schema.Boolean.annotate({
      description: "Whether the caller can file, mark, star and snooze threads.",
    }),
    draft: Schema.Boolean.annotate({ description: "Whether the caller can write drafts." }),
    send: Schema.Boolean.annotate({
      description: "Whether the caller can ask to send. Policies can still hold or refuse a send.",
    }),
  }).annotate({ identifier: "MailboxCallerAccess" }))();
export type MailboxPendingReply = { readonly state: "approvalRequired" | "queued" | "uncertain" };
export const MailboxPendingReply = /* @__PURE__ */ (() =>
  Schema.Struct({
    state: Schema.Union([
      Schema.Literal("approvalRequired"),
      Schema.Literal("queued"),
      Schema.Literal("uncertain"),
    ]).annotate({
      description:
        "approvalRequired: a person must approve it. queued: Samva is sending it. uncertain: Samva can't confirm whether it was sent.",
    }),
  }).annotate({ identifier: "MailboxPendingReply" }))();
export type MailboxEmailEndpoint = {
  readonly id: MailboxEndpointId;
  readonly address: string;
  readonly displayName: string | null;
  readonly default: boolean;
  readonly channel: "email";
  readonly source: "samvaHosted" | "verifiedDomain";
  readonly domainId: string | null;
  readonly sendingStatus: "pending" | "ready" | "failed";
};
export const MailboxEmailEndpoint = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxEndpointId,
    address: Schema.String,
    displayName: Schema.Union([Schema.String, Schema.Null]),
    default: Schema.Boolean,
    channel: Schema.Literal("email"),
    source: Schema.Union([Schema.Literal("samvaHosted"), Schema.Literal("verifiedDomain")]),
    domainId: Schema.Union([Schema.String, Schema.Null]),
    sendingStatus: Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("ready"),
      Schema.Literal("failed"),
    ]).annotate({
      description:
        "Sending readiness. Pending means sending setup is incomplete. Send only when ready. If setup fails, contact support to recover the sending address.",
    }),
  }).annotate({ identifier: "MailboxEmailEndpoint" }))();
export type MailboxSmsEndpoint = {
  readonly id: MailboxEndpointId;
  readonly address: string;
  readonly displayName: string | null;
  readonly default: boolean;
  readonly channel: "sms";
  readonly addressDisplay: string;
  readonly phoneNumberId: SmsPhoneNumberId;
};
export const MailboxSmsEndpoint = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxEndpointId,
    address: Schema.String,
    displayName: Schema.Union([Schema.String, Schema.Null]),
    default: Schema.Boolean,
    channel: Schema.Literal("sms"),
    addressDisplay: Schema.String.annotate({
      description: "The phone number formatted for display in international form.",
    }),
    phoneNumberId: SmsPhoneNumberId,
  }).annotate({ identifier: "MailboxSmsEndpoint" }))();
export type MailboxSmsEndpointBinding = {
  readonly channel: "sms";
  readonly phoneNumberId: SmsPhoneNumberId;
};
export const MailboxSmsEndpointBinding = /* @__PURE__ */ (() =>
  Schema.Struct({ channel: Schema.Literal("sms"), phoneNumberId: SmsPhoneNumberId }).annotate({
    identifier: "MailboxSmsEndpointBinding",
  }))();
export type MailHistoryImportJob = {
  readonly id: string;
  readonly mailboxId: MailboxId;
  readonly status: "queued" | "running" | "done" | "failed";
  readonly imported: number;
  readonly skippedDuplicate: number;
  readonly skippedSpamTrash: number;
  readonly failed: number;
  readonly failures: globalThis.ReadonlyArray<{
    readonly offset: number;
    readonly message: string;
  }>;
};
export const MailHistoryImportJob = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: Schema.String,
    mailboxId: MailboxId,
    status: Schema.Union([
      Schema.Literal("queued"),
      Schema.Literal("running"),
      Schema.Literal("done"),
      Schema.Literal("failed"),
    ]),
    imported: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    skippedDuplicate: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    skippedSpamTrash: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    failed: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    failures: Schema.Array(
      Schema.Struct({
        offset: Schema.Finite.check(Schema.isFinite().annotate({ expected: "a finite number" })),
        message: Schema.String,
      }),
    ),
  }).annotate({ identifier: "MailHistoryImportJob" }))();
export type MailboxThreadMailbox = {
  readonly id: MailboxId;
  readonly address: string | null;
  readonly kind: "personal" | "shared";
};
export const MailboxThreadMailbox = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxId,
    address: Schema.Union([Schema.String, Schema.Null]),
    kind: Schema.Union([Schema.Literal("personal"), Schema.Literal("shared")]),
  }).annotate({ identifier: "MailboxThreadMailbox" }))();
export type AcceptedMailFilterRun = {
  readonly id: string;
  readonly filterId: string;
  readonly filterVersion: number;
  readonly mailboxId: MailboxId | null;
  readonly status: "applying" | "applied" | "undoing" | "undone" | "failed" | "undo_failed";
  readonly scanned: number;
  readonly matched: number;
  readonly applied: number;
  readonly undone: number;
  readonly createdAt: string;
  readonly updatedAt: string;
};
export const AcceptedMailFilterRun = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: Schema.String,
    filterId: Schema.String,
    filterVersion: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    mailboxId: Schema.Union([MailboxId, Schema.Null]),
    status: Schema.Union([
      Schema.Literal("applying"),
      Schema.Literal("applied"),
      Schema.Literal("undoing"),
      Schema.Literal("undone"),
      Schema.Literal("failed"),
      Schema.Literal("undo_failed"),
    ]),
    scanned: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    matched: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    applied: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    undone: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    createdAt: Schema.String,
    updatedAt: Schema.String,
  }).annotate({ identifier: "AcceptedMailFilterRun" }))();
export type MailFilterRun = {
  readonly id: string;
  readonly filterId: string;
  readonly filterVersion: number;
  readonly mailboxId: MailboxId | null;
  readonly status: "applying" | "applied" | "undoing" | "undone" | "failed" | "undo_failed";
  readonly scanned: number;
  readonly matched: number;
  readonly applied: number;
  readonly undone: number;
  readonly createdAt: string;
  readonly updatedAt: string;
};
export const MailFilterRun = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: Schema.String,
    filterId: Schema.String,
    filterVersion: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    mailboxId: Schema.Union([MailboxId, Schema.Null]),
    status: Schema.Union([
      Schema.Literal("applying"),
      Schema.Literal("applied"),
      Schema.Literal("undoing"),
      Schema.Literal("undone"),
      Schema.Literal("failed"),
      Schema.Literal("undo_failed"),
    ]),
    scanned: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    matched: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    applied: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    undone: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    createdAt: Schema.String,
    updatedAt: Schema.String,
  }).annotate({ identifier: "MailFilterRun" }))();
export type PolicyAction =
  | {
      readonly effect: PolicyEffect;
      readonly facts: JsonObject;
      readonly resource: {
        readonly channel?: "sms" | "whatsapp" | "email" | null;
        readonly integration?: string | null;
        readonly integrationId?: IntegrationId | null;
        readonly tool?: string | null;
        readonly mailboxId: MailboxId;
        readonly operation?: never | null;
      };
      readonly kind: "send" | "reply" | "toolCall";
      readonly args: JsonValue;
    }
  | {
      readonly effect: PolicyEffect;
      readonly facts: JsonObject;
      readonly resource: {
        readonly channel?: "sms" | "whatsapp" | "email" | null;
        readonly integration?: string | null;
        readonly integrationId?: IntegrationId | null;
        readonly tool?: string | null;
        readonly mailboxId: MailboxId;
        readonly operation?: never | null;
      };
      readonly kind: "handoff";
      readonly args: { readonly reason: string; readonly draft?: JsonValue | null };
    }
  | {
      readonly effect: PolicyEffect;
      readonly facts: JsonObject;
      readonly resource: {
        readonly channel?: "sms" | "whatsapp" | "email" | null;
        readonly integration?: string | null;
        readonly integrationId?: IntegrationId | null;
        readonly tool?: string | null;
        readonly mailboxId: MailboxId;
        readonly operation?: never | null;
      };
      readonly kind: "noteForTeam";
      readonly args: { readonly body: string };
    }
  | {
      readonly effect: PolicyEffect;
      readonly facts: JsonObject;
      readonly kind: "operation";
      readonly resource: {
        readonly channel?: "sms" | "whatsapp" | "email" | null;
        readonly integration?: string | null;
        readonly integrationId?: IntegrationId | null;
        readonly tool?: string | null;
        readonly mailboxId?: MailboxId | null;
        readonly operation: string;
      };
      readonly args: JsonObject;
    };
export const PolicyAction = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Struct({
      effect: PolicyEffect,
      facts: JsonObject,
      resource: Schema.Struct({
        channel: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("sms"),
              Schema.Literal("whatsapp"),
              Schema.Literal("email"),
            ]),
            Schema.Null,
          ]),
        ),
        integration: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            ),
            Schema.Null,
          ]),
        ),
        integrationId: Schema.optionalKey(Schema.Union([IntegrationId, Schema.Null])),
        tool: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            ),
            Schema.Null,
          ]),
        ),
        mailboxId: MailboxId,
        operation: Schema.optionalKey(Schema.Union([Schema.Never, Schema.Null])),
      }),
      kind: Schema.Union([
        Schema.Literal("send"),
        Schema.Literal("reply"),
        Schema.Literal("toolCall"),
      ]),
      args: JsonValue,
    }),
    Schema.Struct({
      effect: PolicyEffect,
      facts: JsonObject,
      resource: Schema.Struct({
        channel: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("sms"),
              Schema.Literal("whatsapp"),
              Schema.Literal("email"),
            ]),
            Schema.Null,
          ]),
        ),
        integration: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            ),
            Schema.Null,
          ]),
        ),
        integrationId: Schema.optionalKey(Schema.Union([IntegrationId, Schema.Null])),
        tool: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            ),
            Schema.Null,
          ]),
        ),
        mailboxId: MailboxId,
        operation: Schema.optionalKey(Schema.Union([Schema.Never, Schema.Null])),
      }),
      kind: Schema.Literal("handoff"),
      args: Schema.Struct({
        reason: Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        ),
        draft: Schema.optionalKey(Schema.Union([JsonValue, Schema.Null])),
      }),
    }),
    Schema.Struct({
      effect: PolicyEffect,
      facts: JsonObject,
      resource: Schema.Struct({
        channel: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("sms"),
              Schema.Literal("whatsapp"),
              Schema.Literal("email"),
            ]),
            Schema.Null,
          ]),
        ),
        integration: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            ),
            Schema.Null,
          ]),
        ),
        integrationId: Schema.optionalKey(Schema.Union([IntegrationId, Schema.Null])),
        tool: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            ),
            Schema.Null,
          ]),
        ),
        mailboxId: MailboxId,
        operation: Schema.optionalKey(Schema.Union([Schema.Never, Schema.Null])),
      }),
      kind: Schema.Literal("noteForTeam"),
      args: Schema.Struct({
        body: Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        ),
      }),
    }),
    Schema.Struct({
      effect: PolicyEffect,
      facts: JsonObject,
      kind: Schema.Literal("operation"),
      resource: Schema.Struct({
        channel: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.Literal("sms"),
              Schema.Literal("whatsapp"),
              Schema.Literal("email"),
            ]),
            Schema.Null,
          ]),
        ),
        integration: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            ),
            Schema.Null,
          ]),
        ),
        integrationId: Schema.optionalKey(Schema.Union([IntegrationId, Schema.Null])),
        tool: Schema.optionalKey(
          Schema.Union([
            Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            ),
            Schema.Null,
          ]),
        ),
        mailboxId: Schema.optionalKey(Schema.Union([MailboxId, Schema.Null])),
        operation: Schema.String.check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z][A-Za-z0-9_-]*\\.[A-Za-z][A-Za-z0-9_-]*$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[A-Za-z][A-Za-z0-9_-]*\\.[A-Za-z][A-Za-z0-9_-]*$",
          }),
        ),
      }),
      args: JsonObject,
    }),
  ]).annotate({ identifier: "PolicyAction" }))();
export type MailboxDraftForward = {
  readonly messageId: MessageId;
  readonly fromName: string | null;
  readonly fromAddress: string;
  readonly subject: string;
  readonly occurredAt: string;
};
export const MailboxDraftForward = /* @__PURE__ */ (() =>
  Schema.Struct({
    messageId: MessageId,
    fromName: Schema.Union([Schema.String, Schema.Null]),
    fromAddress: Schema.String,
    subject: Schema.String,
    occurredAt: Schema.String,
  }).annotate({ identifier: "MailboxDraftForward" }))();
export type MailboxDraftQuote = {
  readonly messageId: MessageId;
  readonly fromName: string | null;
  readonly fromAddress: string;
  readonly occurredAt: string;
  readonly participants: globalThis.ReadonlyArray<string>;
};
export const MailboxDraftQuote = /* @__PURE__ */ (() =>
  Schema.Struct({
    messageId: MessageId,
    fromName: Schema.Union([Schema.String, Schema.Null]),
    fromAddress: Schema.String,
    occurredAt: Schema.String,
    participants: Schema.Array(Schema.String),
  }).annotate({ identifier: "MailboxDraftQuote" }))();
export type MailboxReplyEvidence = {
  readonly waitingOn: "them" | "us" | "review";
  readonly reason: "outbound" | "inbound" | "automatic" | "unknown";
  readonly outboundMessageId: MessageId | null;
  readonly latestMessageId: MessageId | null;
  readonly authoredByCaller: boolean | null;
  readonly version: string;
};
export const MailboxReplyEvidence = /* @__PURE__ */ (() =>
  Schema.Struct({
    waitingOn: Schema.Union([
      Schema.Literal("them"),
      Schema.Literal("us"),
      Schema.Literal("review"),
    ]),
    reason: Schema.Union([
      Schema.Literal("outbound"),
      Schema.Literal("inbound"),
      Schema.Literal("automatic"),
      Schema.Literal("unknown"),
    ]),
    outboundMessageId: Schema.Union([MessageId, Schema.Null]),
    latestMessageId: Schema.Union([MessageId, Schema.Null]),
    authoredByCaller: Schema.Union([Schema.Boolean, Schema.Null]),
    version: Schema.String,
  }).annotate({ identifier: "MailboxReplyEvidence" }))();
export type MailboxCopiedAttachment = {
  readonly filename: string;
  readonly content?: string | null;
  readonly mediaId?: MediaId | null;
  readonly contentType: string;
  readonly size: number;
};
export const MailboxCopiedAttachment = /* @__PURE__ */ (() =>
  Schema.Struct({
    filename: Schema.String,
    content: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    mediaId: Schema.optionalKey(Schema.Union([MediaId, Schema.Null])),
    contentType: Schema.String,
    size: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isLessThanOrEqualTo(26214400).annotate({
          expected: "a value less than or equal to 26214400",
        }),
      )
      .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
  }).annotate({ identifier: "MailboxCopiedAttachment" }))();
export type MailboxDraftTemplate = {
  readonly templateId: TemplateId;
  readonly publicationId: TemplatePublicationId;
  readonly name: string;
};
export const MailboxDraftTemplate = /* @__PURE__ */ (() =>
  Schema.Struct({
    templateId: TemplateId,
    publicationId: TemplatePublicationId,
    name: Schema.String,
  }).annotate({ identifier: "MailboxDraftTemplate" }))();
export type MailboxWhatsAppEndpoint = {
  readonly id: MailboxEndpointId;
  readonly address: string;
  readonly displayName: string | null;
  readonly default: boolean;
  readonly channel: "whatsapp";
  readonly addressDisplay: string;
  readonly numberId: WhatsAppNumberId;
};
export const MailboxWhatsAppEndpoint = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxEndpointId,
    address: Schema.String,
    displayName: Schema.Union([Schema.String, Schema.Null]),
    default: Schema.Boolean,
    channel: Schema.Literal("whatsapp"),
    addressDisplay: Schema.String.annotate({
      description: "The phone number formatted for display in international form.",
    }),
    numberId: WhatsAppNumberId,
  }).annotate({ identifier: "MailboxWhatsAppEndpoint" }))();
export type MailboxWhatsAppEndpointBinding = {
  readonly channel: "whatsapp";
  readonly numberId: WhatsAppNumberId;
};
export const MailboxWhatsAppEndpointBinding = /* @__PURE__ */ (() =>
  Schema.Struct({ channel: Schema.Literal("whatsapp"), numberId: WhatsAppNumberId }).annotate({
    identifier: "MailboxWhatsAppEndpointBinding",
  }))();
export type MailboxChatTemplate = {
  readonly templateId: TemplateId;
  readonly templateChannelVariantId: TemplateChannelVariantId;
  readonly templateData: JsonObject | null;
};
export const MailboxChatTemplate = /* @__PURE__ */ (() =>
  Schema.Struct({
    templateId: TemplateId,
    templateChannelVariantId: TemplateChannelVariantId,
    templateData: Schema.Union([JsonObject, Schema.Null]),
  }).annotate({ identifier: "MailboxChatTemplate" }))();
export type MailboxSummary = {
  readonly id: MailboxId;
  readonly kind: MailboxKind;
  readonly owner: UserId | null;
  readonly namespaceId: NamespaceId | null;
  readonly slug: string;
  readonly name: string;
  readonly status: MailboxStatus;
  readonly primaryAddress: string | null;
  readonly sendingStatus: "pending" | "ready" | "failed" | null;
  readonly createdAt: string;
};
export const MailboxSummary = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxId,
    kind: MailboxKind,
    owner: Schema.Union([UserId, Schema.Null]),
    namespaceId: Schema.Union([NamespaceId, Schema.Null]),
    slug: Schema.String,
    name: Schema.String,
    status: MailboxStatus,
    primaryAddress: Schema.Union([Schema.String, Schema.Null]),
    sendingStatus: Schema.Union([
      Schema.Union([Schema.Literal("pending"), Schema.Literal("ready"), Schema.Literal("failed")]),
      Schema.Null,
    ]),
    createdAt: Schema.String,
  }).annotate({ identifier: "MailboxSummary" }))();
export type MailboxFilterForwardSource = {
  readonly filterId: string;
  readonly mailboxId: MailboxId;
  readonly sourceThreadId: MailboxThreadId;
  readonly messageId: MessageId;
  readonly to: string;
};
export const MailboxFilterForwardSource = /* @__PURE__ */ (() =>
  Schema.Struct({
    filterId: Schema.String,
    mailboxId: MailboxId,
    sourceThreadId: MailboxThreadId,
    messageId: MessageId,
    to: Schema.String,
  }).annotate({ identifier: "MailboxFilterForwardSource" }))();
export type MailboxAutomatedSendReply = {
  readonly threadId: MailboxThreadId;
  readonly messageId: MessageId;
  readonly receivedAt: string;
};
export const MailboxAutomatedSendReply = /* @__PURE__ */ (() =>
  Schema.Struct({
    threadId: MailboxThreadId,
    messageId: MessageId,
    receivedAt: Schema.String,
  }).annotate({ identifier: "MailboxAutomatedSendReply" }))();
export type MailFollowUpEvidence = {
  readonly code: string;
  readonly outcome?: string;
  readonly messageId: MessageId | null;
  readonly threadId: MailboxThreadId | null;
  readonly from: string | null;
  readonly occurredAt: string;
};
export const MailFollowUpEvidence = /* @__PURE__ */ (() =>
  Schema.Struct({
    code: Schema.String.annotate({
      description:
        "Currently `delivered`, `sendFailed`, `reply`, `question`, `automaticReply`, `unverifiedReply`, `unclearReply`, `otherSender`, `otherConversation`, `decision`, `conflictingDecision`, `informationRequested`, `decisionElsewhere`, `decisionProvisional`, `decisionUnverified`, `decisionUnclear`, `decisionUnchecked`, `progress`, `reminderPassed`, `deadlinePassed`, `deadlineChanged`, `partiesChanged`, `caseChanged`, `reopened`, `done`, `stopped`, `accessLost`, `sourceRemoved`. Expect new values over time.",
    }),
    outcome: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "What the email said when `code` is `decision`. It stays after the follow-up is closed. Absent when the direction is unclear or unknown, or the email only repeats an earlier decision. Currently `approved`, `declined`. Expect new values over time.",
      }),
    ),
    messageId: Schema.Union([MessageId, Schema.Null]),
    threadId: Schema.Union([MailboxThreadId, Schema.Null]),
    from: Schema.Union([Schema.String, Schema.Null]),
    occurredAt: Schema.String,
  }).annotate({ identifier: "MailFollowUpEvidence" }))();
export type MailboxSpamHeldMessage = {
  readonly id: MessageId;
  readonly disposition: "quarantined" | "isolated";
  readonly reason:
    | "spam"
    | "dmarc"
    | "virus"
    | "virus_unscanned"
    | "verdict_missing"
    | "phishing"
    | "fraud"
    | "prompt_injection";
  readonly source: "receipt" | "classifier";
  readonly from: { readonly address: string; readonly name: string | null };
  readonly subject: string | null;
  readonly receivedAt: string;
  readonly heldAt: string;
  readonly releasedAt: string | null;
  readonly threadId: MailboxThreadId | null;
  readonly discardedAt: string | null;
};
export const MailboxSpamHeldMessage = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MessageId,
    disposition: Schema.Union([Schema.Literal("quarantined"), Schema.Literal("isolated")]),
    reason: Schema.Union([
      Schema.Literal("spam"),
      Schema.Literal("dmarc"),
      Schema.Literal("virus"),
      Schema.Literal("virus_unscanned"),
      Schema.Literal("verdict_missing"),
      Schema.Literal("phishing"),
      Schema.Literal("fraud"),
      Schema.Literal("prompt_injection"),
    ]),
    source: Schema.Union([Schema.Literal("receipt"), Schema.Literal("classifier")]),
    from: Schema.Struct({
      address: Schema.String,
      name: Schema.Union([Schema.String, Schema.Null]),
    }),
    subject: Schema.Union([Schema.String, Schema.Null]),
    receivedAt: Schema.String,
    heldAt: Schema.String,
    releasedAt: Schema.Union([Schema.String, Schema.Null]),
    threadId: Schema.Union([MailboxThreadId, Schema.Null]),
    discardedAt: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "MailboxSpamHeldMessage" }))();
export type MailFilterKeepLatestNewer = {
  readonly threadId: MailboxThreadId;
  readonly messageId: MessageId;
  readonly at: string;
};
export const MailFilterKeepLatestNewer = /* @__PURE__ */ (() =>
  Schema.Struct({ threadId: MailboxThreadId, messageId: MessageId, at: Schema.String }).annotate({
    identifier: "MailFilterKeepLatestNewer",
  }))();
export type MailFilterCatch = {
  readonly mailboxId: MailboxId;
  readonly threadId: MailboxThreadId;
  readonly caughtAt: string;
};
export const MailFilterCatch = /* @__PURE__ */ (() =>
  Schema.Struct({
    mailboxId: MailboxId,
    threadId: MailboxThreadId,
    caughtAt: Schema.String,
  }).annotate({ identifier: "MailFilterCatch" }))();
export type MailFilterCorrection = {
  readonly id: string;
  readonly filterId: string;
  readonly mailboxId: MailboxId;
  readonly threadId: MailboxThreadId;
  readonly applicationId: string;
  readonly sender: string;
  readonly narrowed: boolean;
  readonly previousUnless: MailFilterCondition | null;
  readonly filterVersion: number;
  readonly corrected: globalThis.ReadonlyArray<string>;
  readonly correctedAt: string;
  readonly restored: "done" | "archive" | "none";
  readonly undoneAt: string | null;
};
export const MailFilterCorrection = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: Schema.String,
    filterId: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    ),
    mailboxId: MailboxId,
    threadId: MailboxThreadId,
    applicationId: Schema.String,
    sender: Schema.String,
    narrowed: Schema.Boolean,
    previousUnless: Schema.Union([MailFilterCondition, Schema.Null]),
    filterVersion: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    corrected: Schema.Array(Schema.String),
    correctedAt: Schema.String,
    restored: Schema.Union([
      Schema.Literal("done"),
      Schema.Literal("archive"),
      Schema.Literal("none"),
    ]),
    undoneAt: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "MailFilterCorrection" }))();
export type FilterPreview = {
  readonly candidateCount: number;
  readonly matchCount: number;
  readonly protectedCount: number;
  readonly exceptedCount: number;
  readonly sample: globalThis.ReadonlyArray<{
    readonly threadId: MailboxThreadId;
    readonly mailboxId: MailboxId;
    readonly matches: boolean;
    readonly protected: boolean;
  }>;
  readonly keepLatest?: {
    readonly examples: globalThis.ReadonlyArray<{
      readonly mailboxId: MailboxId;
      readonly sender: string;
      readonly subject: string;
      readonly keep: MailboxThreadId;
      readonly wouldPutAway: globalThis.ReadonlyArray<MailboxThreadId>;
    }>;
  };
};
export const FilterPreview = /* @__PURE__ */ (() =>
  Schema.Struct({
    candidateCount: Schema.Finite.annotate({
      description:
        "Conversations the filter may change, including those a description or a list ID still being read leaves undecided",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    matchCount: Schema.Finite.annotate({
      description:
        "Conversations the filter changes for certain; candidateCount minus matchCount are undecided",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    protectedCount: Schema.Finite.annotate({
      description:
        "Conversations the rule may match that a saved filter is held off, by a correction or mail its exception kept; counted in neither candidateCount nor matchCount. Always 0 outside a saved filter's preview",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    exceptedCount: Schema.Finite.annotate({
      description:
        "Conversations the rule may match that its own unless keeps for certain, in the newest email or another email of the conversation, so the filter leaves them alone; counted in none of candidateCount, matchCount, and protectedCount, which takes a conversation the saved filter is held off. A described unless, or a list ID still being read, decides only sampled conversations, so it leaves the rest undecided among the candidates rather than counted here. Always 0 for a rule without unless",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    sample: Schema.Array(
      Schema.Struct({
        threadId: MailboxThreadId,
        mailboxId: MailboxId,
        matches: Schema.Boolean.annotate({
          description: "Whether the rule matches the conversation",
        }),
        protected: Schema.Boolean.annotate({
          description:
            "Whether the saved filter is held off the conversation, so it changes nothing",
        }),
      }),
    ),
    keepLatest: Schema.optionalKey(
      Schema.Struct({
        examples: Schema.Array(
          Schema.Struct({
            mailboxId: MailboxId,
            sender: Schema.String,
            subject: Schema.String,
            keep: MailboxThreadId,
            wouldPutAway: Schema.Array(MailboxThreadId),
          }),
        ),
      }),
    ),
  }).annotate({ identifier: "FilterPreview" }))();
export type MailFilterSuggestionEvidence = {
  readonly mailboxId: MailboxId;
  readonly threadId: MailboxThreadId;
  readonly subject: string;
  readonly fromEmail: string;
  readonly occurredAt: string;
};
export const MailFilterSuggestionEvidence = /* @__PURE__ */ (() =>
  Schema.Struct({
    mailboxId: MailboxId,
    threadId: MailboxThreadId,
    subject: Schema.String,
    fromEmail: Schema.String,
    occurredAt: Schema.String,
  }).annotate({ identifier: "MailFilterSuggestionEvidence" }))();
export type UnsubscribeThreadResult =
  | {
      readonly method: "oneClick";
      readonly state: "done" | "failed" | "pending";
      readonly status: number | null;
    }
  | {
      readonly method: "mailto";
      readonly state: "done" | "held" | "queued" | "failed";
      readonly actionId: MailboxActionId;
    }
  | { readonly method: "mailto"; readonly state: "pending" }
  | { readonly open: string };
export const UnsubscribeThreadResult = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Struct({
      method: Schema.Literal("oneClick"),
      state: Schema.Union([
        Schema.Literal("done"),
        Schema.Literal("failed"),
        Schema.Literal("pending"),
      ]),
      status: Schema.Union([
        Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
              expected: "a value greater than or equal to -9007199254740991",
            }),
          )
          .check(
            Schema.isLessThanOrEqualTo(9007199254740991).annotate({
              expected: "a value less than or equal to 9007199254740991",
            }),
          ),
        Schema.Null,
      ]),
    }),
    Schema.Struct({
      method: Schema.Literal("mailto"),
      state: Schema.Union([
        Schema.Literal("done"),
        Schema.Literal("held"),
        Schema.Literal("queued"),
        Schema.Literal("failed"),
      ]),
      actionId: MailboxActionId,
    }),
    Schema.Struct({ method: Schema.Literal("mailto"), state: Schema.Literal("pending") }),
    Schema.Struct({ open: Schema.String }),
  ]).annotate({ identifier: "UnsubscribeThreadResult" }))();
export type MailboxReviewPreview = {
  readonly version: string;
  readonly text: string;
  readonly facts: MailboxReviewFacts;
};
export const MailboxReviewPreview = /* @__PURE__ */ (() =>
  Schema.Struct({
    version: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{64}$",
      }),
    ),
    text: Schema.String,
    facts: MailboxReviewFacts,
  }).annotate({ identifier: "MailboxReviewPreview" }))();
export type MailboxChatDraft = {
  readonly id: MailboxDraftId;
  readonly channel: "whatsapp" | "sms";
  readonly threadId: MailboxThreadId | null;
  readonly inReplyToMessageId: MessageId | null;
  readonly state: MailboxDraftState;
  readonly lockedByActionId: MailboxActionId | null;
  readonly to: globalThis.ReadonlyArray<string>;
  readonly subject: string | null;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly revision: number;
  readonly text: string | null;
};
export const MailboxChatDraft = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxDraftId,
    channel: Schema.Union([Schema.Literal("whatsapp"), Schema.Literal("sms")]),
    threadId: Schema.Union([MailboxThreadId, Schema.Null]),
    inReplyToMessageId: Schema.Union([MessageId, Schema.Null]),
    state: MailboxDraftState,
    lockedByActionId: Schema.Union([MailboxActionId, Schema.Null]),
    to: Schema.Array(Schema.String),
    subject: Schema.Union([Schema.String, Schema.Null]),
    createdAt: Schema.String,
    updatedAt: Schema.String,
    revision: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    text: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "MailboxChatDraft" }))();
export type MailboxAutomatedOrigin = {
  readonly id: MailboxAutomatedSendId;
  readonly messageId: MessageId;
  readonly subject: string | null;
  readonly acceptedAt: string;
};
export const MailboxAutomatedOrigin = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxAutomatedSendId,
    messageId: MessageId,
    subject: Schema.Union([Schema.String, Schema.Null]),
    acceptedAt: Schema.String,
  }).annotate({ identifier: "MailboxAutomatedOrigin" }))();
export type MailboxDraftField = {
  readonly id: MailboxDraftFieldId;
  readonly kind: "text" | "url" | "image" | "preview";
  readonly role:
    | "heading"
    | "text"
    | "linkLabel"
    | "linkUrl"
    | "image"
    | "imageDescription"
    | "preview";
  readonly label: string;
  readonly value: string;
  readonly maxLength: number;
  readonly places: number;
};
export const MailboxDraftField = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxDraftFieldId,
    kind: Schema.Union([
      Schema.Literal("text"),
      Schema.Literal("url"),
      Schema.Literal("image"),
      Schema.Literal("preview"),
    ]),
    role: Schema.Union([
      Schema.Literal("heading"),
      Schema.Literal("text"),
      Schema.Literal("linkLabel"),
      Schema.Literal("linkUrl"),
      Schema.Literal("image"),
      Schema.Literal("imageDescription"),
      Schema.Literal("preview"),
    ]),
    label: Schema.String,
    value: Schema.String,
    maxLength: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    places: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
  }).annotate({ identifier: "MailboxDraftField" }))();
export type MailboxDraftFieldSuggestion =
  | {
      readonly kind: "suggestion";
      readonly fieldId: MailboxDraftFieldId;
      readonly revision: number;
      readonly value: string;
    }
  | { readonly kind: "question"; readonly question: string };
export const MailboxDraftFieldSuggestion = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Struct({
      kind: Schema.Literal("suggestion"),
      fieldId: MailboxDraftFieldId,
      revision: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
            expected: "a value greater than or equal to -9007199254740991",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(9007199254740991).annotate({
            expected: "a value less than or equal to 9007199254740991",
          }),
        ),
      value: Schema.String,
    }),
    Schema.Struct({
      kind: Schema.Literal("question"),
      question: Schema.String.check(
        Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
      )
        .check(
          Schema.isMaxCodePoints(500).annotate({
            expected: "a string with at most 500 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate({
            expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
          }),
        )
        .check(
          Schema.isMaxLength(500).annotate({ expected: "a value with a length of at most 500" }),
        ),
    }),
  ]).annotate({ identifier: "MailboxDraftFieldSuggestion" }))();
export type MailboxScheduledCopy = {
  readonly id: ScheduledMessageId;
  readonly match: "confirmed" | "possible";
  readonly state: "scheduled" | "sending" | "paused" | "sent";
  readonly scheduledFor: string;
  readonly timezone: string;
  readonly draftRevision: number | null;
  readonly sameAsDraft: boolean;
  readonly content: MailboxScheduledCopyContent | null;
};
export const MailboxScheduledCopy = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: ScheduledMessageId,
    match: Schema.Union([Schema.Literal("confirmed"), Schema.Literal("possible")]),
    state: Schema.Union([
      Schema.Literal("scheduled"),
      Schema.Literal("sending"),
      Schema.Literal("paused"),
      Schema.Literal("sent"),
    ]),
    scheduledFor: Schema.String,
    timezone: Schema.String,
    draftRevision: Schema.Union([
      Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(9007199254740991).annotate({
            expected: "a value less than or equal to 9007199254740991",
          }),
        ),
      Schema.Null,
    ]),
    sameAsDraft: Schema.Boolean,
    content: Schema.Union([MailboxScheduledCopyContent, Schema.Null]),
  }).annotate({ identifier: "MailboxScheduledCopy" }))();
export type MailboxEvent = {
  readonly id: MailboxEventId;
  readonly type:
    | "mailbox.created"
    | "endpoint.attached"
    | "endpoint.detached"
    | "message.received"
    | "message.released"
    | "message.sent"
    | "thread.created"
    | "action.proposed"
    | "action.policy_decided"
    | "action.approval_requested"
    | "action.approval_resolved"
    | "action.accepted"
    | "action.executed"
    | "action.failed";
  readonly threadId: MailboxThreadId | null;
  readonly actionId: MailboxActionId | null;
  readonly actor: {
    readonly kind: "user" | "apiKey" | "extension" | "externalAgent" | "samvaAgent" | "system";
    readonly id: string;
    readonly displayName?: string | null;
  };
  readonly payload: { readonly [x: string]: JsonValue };
  readonly occurredAt: string;
};
export const MailboxEvent = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxEventId,
    type: Schema.Union([
      Schema.Literal("mailbox.created"),
      Schema.Literal("endpoint.attached"),
      Schema.Literal("endpoint.detached"),
      Schema.Literal("message.received"),
      Schema.Literal("message.released"),
      Schema.Literal("message.sent"),
      Schema.Literal("thread.created"),
      Schema.Literal("action.proposed"),
      Schema.Literal("action.policy_decided"),
      Schema.Literal("action.approval_requested"),
      Schema.Literal("action.approval_resolved"),
      Schema.Literal("action.accepted"),
      Schema.Literal("action.executed"),
      Schema.Literal("action.failed"),
    ]),
    threadId: Schema.Union([MailboxThreadId, Schema.Null]),
    actionId: Schema.Union([MailboxActionId, Schema.Null]),
    actor: Schema.Struct({
      kind: Schema.Union([
        Schema.Literal("user"),
        Schema.Literal("apiKey"),
        Schema.Literal("extension"),
        Schema.Literal("externalAgent"),
        Schema.Literal("samvaAgent"),
        Schema.Literal("system"),
      ]),
      id: Schema.String,
      displayName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    }),
    payload: Schema.Record(Schema.String, JsonValue),
    occurredAt: Schema.String,
  }).annotate({ identifier: "MailboxEvent" }))();
export type MailboxFolderCount = {
  readonly folder: MailboxThreadFolder;
  readonly count: number;
  readonly unreadCount: number;
};
export const MailboxFolderCount = /* @__PURE__ */ (() =>
  Schema.Struct({
    folder: MailboxThreadFolder,
    count: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    unreadCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
  }).annotate({ identifier: "MailboxFolderCount" }))();
export type MailboxGrant = {
  readonly id: MailboxGrantId;
  readonly actor: {
    readonly kind: "user" | "apiKey" | "extension" | "externalAgent" | "samvaAgent" | "system";
    readonly id: string;
    readonly displayName?: string | null;
  };
  readonly permissions: globalThis.ReadonlyArray<
    | "mailbox:read"
    | "mailbox:configure"
    | "thread:read"
    | "thread:write"
    | "label:write"
    | "draft:write"
    | "note:write"
    | "action:propose"
    | "action:approve"
    | "policy:read"
    | "spam:read"
    | "spam:discard"
  >;
  readonly createdAt: string;
};
export const MailboxGrant = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxGrantId,
    actor: Schema.Struct({
      kind: Schema.Union([
        Schema.Literal("user"),
        Schema.Literal("apiKey"),
        Schema.Literal("extension"),
        Schema.Literal("externalAgent"),
        Schema.Literal("samvaAgent"),
        Schema.Literal("system"),
      ]),
      id: Schema.String,
      displayName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    }),
    permissions: Schema.Array(
      Schema.Union([
        Schema.Literal("mailbox:read"),
        Schema.Literal("mailbox:configure"),
        Schema.Literal("thread:read"),
        Schema.Literal("thread:write"),
        Schema.Literal("label:write"),
        Schema.Literal("draft:write"),
        Schema.Literal("note:write"),
        Schema.Literal("action:propose"),
        Schema.Literal("action:approve"),
        Schema.Literal("policy:read"),
        Schema.Literal("spam:read"),
        Schema.Literal("spam:discard"),
      ]),
    ),
    createdAt: Schema.String,
  }).annotate({ identifier: "MailboxGrant" }))();
export type MailboxMessageSummary = {
  readonly id: MessageId;
  readonly campaign?: { readonly campaignId: CampaignId; readonly runId: CampaignRunId } | null;
  readonly channel: MailboxChannel;
  readonly direction: "inbound" | "outbound";
  readonly from: MailboxMessageSender;
  readonly to: globalThis.ReadonlyArray<string>;
  readonly subject: string | null;
  readonly preview: string | null;
  readonly hasAttachments: boolean;
  readonly occurredAt: string;
};
export const MailboxMessageSummary = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MessageId,
    campaign: Schema.optionalKey(
      Schema.Union([Schema.Struct({ campaignId: CampaignId, runId: CampaignRunId }), Schema.Null]),
    ),
    channel: MailboxChannel,
    direction: Schema.Union([Schema.Literal("inbound"), Schema.Literal("outbound")]),
    from: MailboxMessageSender,
    to: Schema.Array(Schema.String),
    subject: Schema.Union([Schema.String, Schema.Null]),
    preview: Schema.Union([Schema.String, Schema.Null]),
    hasAttachments: Schema.Boolean,
    occurredAt: Schema.String,
  }).annotate({ identifier: "MailboxMessageSummary" }))();
export type MailboxInviteAttendee = {
  readonly address: string;
  readonly name: string | null;
  readonly response: MailboxInviteResponse;
  readonly rsvp: boolean;
  readonly required: boolean;
};
export const MailboxInviteAttendee = /* @__PURE__ */ (() =>
  Schema.Struct({
    address: Schema.String,
    name: Schema.Union([Schema.String, Schema.Null]),
    response: MailboxInviteResponse,
    rsvp: Schema.Boolean,
    required: Schema.Boolean,
  }).annotate({ identifier: "MailboxInviteAttendee" }))();
export type MailboxLabel = {
  readonly id: MailboxLabelId;
  readonly slug: string;
  readonly displayName: string;
  readonly color: "billing" | "domain" | "agent" | "routing" | "important" | "neutral" | null;
  readonly createdAt: string;
  readonly updatedAt: string;
};
export const MailboxLabel = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxLabelId,
    slug: Schema.String,
    displayName: Schema.String,
    color: Schema.Union([
      Schema.Union([
        Schema.Literal("billing"),
        Schema.Literal("domain"),
        Schema.Literal("agent"),
        Schema.Literal("routing"),
        Schema.Literal("important"),
        Schema.Literal("neutral"),
      ]),
      Schema.Null,
    ]),
    createdAt: Schema.String,
    updatedAt: Schema.String,
  }).annotate({ identifier: "MailboxLabel" }))();
export type DraftedMailFilter = {
  readonly name: string;
  readonly trigger:
    | { readonly arrival: true }
    | { readonly age: { readonly olderThanDays: number } };
  readonly when: MailFilterCondition;
  readonly unless?: MailFilterCondition;
  readonly then: readonly [
    (
      | { readonly label: MailboxLabelId }
      | { readonly skipInbox: true }
      | { readonly markRead: true }
      | { readonly star: true }
      | { readonly trash: true }
      | { readonly keepLatest: true }
      | { readonly bundle: string }
      | { readonly forward: string }
      | { readonly proposedLabel: string }
    ),
    ...globalThis.Array<
      | { readonly label: MailboxLabelId }
      | { readonly skipInbox: true }
      | { readonly markRead: true }
      | { readonly star: true }
      | { readonly trash: true }
      | { readonly keepLatest: true }
      | { readonly bundle: string }
      | { readonly forward: string }
      | { readonly proposedLabel: string }
    >,
  ];
  readonly mailboxId: MailboxId | null;
  readonly enabled: boolean;
  readonly position: number;
  readonly mode: "live";
  readonly source: "sentence";
};
export const DraftedMailFilter = /* @__PURE__ */ (() =>
  Schema.Struct({
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({ expected: "a string with at most 100 code points" }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate({
          expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({ expected: "a value with a length of at most 100" }),
      ),
    trigger: Schema.Union([
      Schema.Struct({ arrival: Schema.Literal(true) }),
      Schema.Struct({
        age: Schema.Struct({
          olderThanDays: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
            .check(
              Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                expected: "a value less than or equal to 9007199254740991",
              }),
            )
            .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        }),
      }),
    ]),
    when: MailFilterCondition,
    unless: Schema.optionalKey(MailFilterCondition),
    then: Schema.TupleWithRest(
      Schema.Tuple([
        Schema.Union([
          Schema.Struct({ label: MailboxLabelId }),
          Schema.Struct({ skipInbox: Schema.Literal(true) }),
          Schema.Struct({ markRead: Schema.Literal(true) }),
          Schema.Struct({ star: Schema.Literal(true) }),
          Schema.Struct({ trash: Schema.Literal(true) }),
          Schema.Struct({ keepLatest: Schema.Literal(true) }),
          Schema.Struct({
            bundle: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(60).annotate({
                  expected: "a string with at most 60 code points",
                }),
              )
              .check(
                Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate(
                  { expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$" },
                ),
              )
              .check(
                Schema.isMaxLength(60).annotate({
                  expected: "a value with a length of at most 60",
                }),
              ),
          }),
          Schema.Struct({ forward: Schema.String }),
          Schema.Struct({
            proposedLabel: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(40).annotate({
                  expected: "a string with at most 40 code points",
                }),
              )
              .check(
                Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate(
                  { expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$" },
                ),
              )
              .check(
                Schema.isMaxLength(40).annotate({
                  expected: "a value with a length of at most 40",
                }),
              ),
          }),
        ]),
      ]),
      [
        Schema.Union([
          Schema.Struct({ label: MailboxLabelId }),
          Schema.Struct({ skipInbox: Schema.Literal(true) }),
          Schema.Struct({ markRead: Schema.Literal(true) }),
          Schema.Struct({ star: Schema.Literal(true) }),
          Schema.Struct({ trash: Schema.Literal(true) }),
          Schema.Struct({ keepLatest: Schema.Literal(true) }),
          Schema.Struct({
            bundle: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(60).annotate({
                  expected: "a string with at most 60 code points",
                }),
              )
              .check(
                Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate(
                  { expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$" },
                ),
              )
              .check(
                Schema.isMaxLength(60).annotate({
                  expected: "a value with a length of at most 60",
                }),
              ),
          }),
          Schema.Struct({ forward: Schema.String }),
          Schema.Struct({
            proposedLabel: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(40).annotate({
                  expected: "a string with at most 40 code points",
                }),
              )
              .check(
                Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate(
                  { expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$" },
                ),
              )
              .check(
                Schema.isMaxLength(40).annotate({
                  expected: "a value with a length of at most 40",
                }),
              ),
          }),
        ]),
      ],
    ),
    mailboxId: Schema.Union([MailboxId, Schema.Null]),
    enabled: Schema.Boolean,
    position: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-2147483648).annotate({
          expected: "a value greater than or equal to -2147483648",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    mode: Schema.Literal("live"),
    source: Schema.Literal("sentence"),
  }).annotate({ identifier: "DraftedMailFilter" }))();
export type GmailFilterEntry = {
  readonly index: number;
  readonly criteria: string;
  readonly status: "ready" | "imported" | "skipped";
  readonly reason: string | null;
  readonly dropped: globalThis.ReadonlyArray<string>;
  readonly rule: {
    readonly name: string;
    readonly trigger:
      | { readonly arrival: true }
      | { readonly age: { readonly olderThanDays: number } };
    readonly when: MailFilterCondition;
    readonly unless?: MailFilterCondition;
    readonly then: readonly [
      (
        | { readonly label: MailboxLabelId }
        | { readonly skipInbox: true }
        | { readonly markRead: true }
        | { readonly star: true }
        | { readonly trash: true }
        | { readonly keepLatest: true }
        | { readonly bundle: string }
        | { readonly forward: string }
        | { readonly proposedLabel: string }
      ),
      ...globalThis.Array<
        | { readonly label: MailboxLabelId }
        | { readonly skipInbox: true }
        | { readonly markRead: true }
        | { readonly star: true }
        | { readonly trash: true }
        | { readonly keepLatest: true }
        | { readonly bundle: string }
        | { readonly forward: string }
        | { readonly proposedLabel: string }
      >,
    ];
  } | null;
  readonly sentence: string | null;
  readonly filterId: string | null;
};
export const GmailFilterEntry = /* @__PURE__ */ (() =>
  Schema.Struct({
    index: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    criteria: Schema.String,
    status: Schema.Union([
      Schema.Literal("ready"),
      Schema.Literal("imported"),
      Schema.Literal("skipped"),
    ]),
    reason: Schema.Union([Schema.String, Schema.Null]),
    dropped: Schema.Array(Schema.String),
    rule: Schema.Union([
      Schema.Struct({
        name: Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        )
          .check(
            Schema.isMaxCodePoints(100).annotate({
              expected: "a string with at most 100 code points",
            }),
          )
          .check(
            Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate({
              expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
            }),
          )
          .check(
            Schema.isMaxLength(100).annotate({ expected: "a value with a length of at most 100" }),
          ),
        trigger: Schema.Union([
          Schema.Struct({ arrival: Schema.Literal(true) }),
          Schema.Struct({
            age: Schema.Struct({
              olderThanDays: Schema.Finite.check(
                Schema.isInt().annotate({ expected: "an integer" }),
              )
                .check(
                  Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                    expected: "a value less than or equal to 9007199254740991",
                  }),
                )
                .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
            }),
          }),
        ]),
        when: MailFilterCondition,
        unless: Schema.optionalKey(MailFilterCondition),
        then: Schema.TupleWithRest(
          Schema.Tuple([
            Schema.Union([
              Schema.Struct({ label: MailboxLabelId }),
              Schema.Struct({ skipInbox: Schema.Literal(true) }),
              Schema.Struct({ markRead: Schema.Literal(true) }),
              Schema.Struct({ star: Schema.Literal(true) }),
              Schema.Struct({ trash: Schema.Literal(true) }),
              Schema.Struct({ keepLatest: Schema.Literal(true) }),
              Schema.Struct({
                bundle: Schema.String.check(
                  Schema.isMinLength(1).annotate({
                    expected: "a value with a length of at least 1",
                  }),
                )
                  .check(
                    Schema.isMaxCodePoints(60).annotate({
                      expected: "a string with at most 60 code points",
                    }),
                  )
                  .check(
                    Schema.isPattern(
                      new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u"),
                    ).annotate({
                      expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(60).annotate({
                      expected: "a value with a length of at most 60",
                    }),
                  ),
              }),
              Schema.Struct({ forward: Schema.String }),
              Schema.Struct({
                proposedLabel: Schema.String.check(
                  Schema.isMinLength(1).annotate({
                    expected: "a value with a length of at least 1",
                  }),
                )
                  .check(
                    Schema.isMaxCodePoints(40).annotate({
                      expected: "a string with at most 40 code points",
                    }),
                  )
                  .check(
                    Schema.isPattern(
                      new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u"),
                    ).annotate({
                      expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(40).annotate({
                      expected: "a value with a length of at most 40",
                    }),
                  ),
              }),
            ]),
          ]),
          [
            Schema.Union([
              Schema.Struct({ label: MailboxLabelId }),
              Schema.Struct({ skipInbox: Schema.Literal(true) }),
              Schema.Struct({ markRead: Schema.Literal(true) }),
              Schema.Struct({ star: Schema.Literal(true) }),
              Schema.Struct({ trash: Schema.Literal(true) }),
              Schema.Struct({ keepLatest: Schema.Literal(true) }),
              Schema.Struct({
                bundle: Schema.String.check(
                  Schema.isMinLength(1).annotate({
                    expected: "a value with a length of at least 1",
                  }),
                )
                  .check(
                    Schema.isMaxCodePoints(60).annotate({
                      expected: "a string with at most 60 code points",
                    }),
                  )
                  .check(
                    Schema.isPattern(
                      new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u"),
                    ).annotate({
                      expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(60).annotate({
                      expected: "a value with a length of at most 60",
                    }),
                  ),
              }),
              Schema.Struct({ forward: Schema.String }),
              Schema.Struct({
                proposedLabel: Schema.String.check(
                  Schema.isMinLength(1).annotate({
                    expected: "a value with a length of at least 1",
                  }),
                )
                  .check(
                    Schema.isMaxCodePoints(40).annotate({
                      expected: "a string with at most 40 code points",
                    }),
                  )
                  .check(
                    Schema.isPattern(
                      new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u"),
                    ).annotate({
                      expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
                    }),
                  )
                  .check(
                    Schema.isMaxLength(40).annotate({
                      expected: "a value with a length of at most 40",
                    }),
                  ),
              }),
            ]),
          ],
        ),
      }),
      Schema.Null,
    ]),
    sentence: Schema.Union([Schema.String, Schema.Null]),
    filterId: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "GmailFilterEntry" }))();
export type MailboxChatMessage = {
  readonly id: MessageId;
  readonly campaign?: { readonly campaignId: CampaignId; readonly runId: CampaignRunId } | null;
  readonly threadId: MailboxThreadId;
  readonly conversationId: ConversationId;
  readonly direction: "inbound" | "outbound";
  readonly from: MailboxMessageSender;
  readonly sentBy?: {
    readonly kind: "user" | "apiKey" | "extension" | "externalAgent" | "samvaAgent" | "system";
    readonly id: string;
    readonly displayName?: string | null;
  } | null;
  readonly occurredAt: string;
  readonly channel: "whatsapp" | "sms";
  readonly failureReason?: string;
  readonly to: globalThis.ReadonlyArray<string>;
  readonly text: string | null;
  readonly media: globalThis.ReadonlyArray<MailboxChatMedia>;
  readonly template: MailboxChatMessageTemplate | null;
  readonly summary: string | null;
  readonly contextMessageId: MessageId | null;
  readonly flowSubmissionHandledBy?: "app";
};
export const MailboxChatMessage = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MessageId,
    campaign: Schema.optionalKey(
      Schema.Union([Schema.Struct({ campaignId: CampaignId, runId: CampaignRunId }), Schema.Null]),
    ),
    threadId: MailboxThreadId,
    conversationId: ConversationId,
    direction: Schema.Union([Schema.Literal("inbound"), Schema.Literal("outbound")]),
    from: MailboxMessageSender,
    sentBy: Schema.optionalKey(
      Schema.Union([
        Schema.Struct({
          kind: Schema.Union([
            Schema.Literal("user"),
            Schema.Literal("apiKey"),
            Schema.Literal("extension"),
            Schema.Literal("externalAgent"),
            Schema.Literal("samvaAgent"),
            Schema.Literal("system"),
          ]),
          id: Schema.String,
          displayName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
        Schema.Null,
      ]),
    ),
    occurredAt: Schema.String,
    channel: Schema.Union([Schema.Literal("whatsapp"), Schema.Literal("sms")]),
    failureReason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Why an outbound reply failed, as a sentence for the sender. Absent while delivery is pending or being retried.",
      }),
    ),
    to: Schema.Array(Schema.String),
    text: Schema.Union([Schema.String, Schema.Null]),
    media: Schema.Array(MailboxChatMedia),
    template: Schema.Union([MailboxChatMessageTemplate, Schema.Null]),
    summary: Schema.Union([Schema.String, Schema.Null]),
    contextMessageId: Schema.Union([MessageId, Schema.Null]),
    flowSubmissionHandledBy: Schema.optionalKey(Schema.Literal("app")),
  }).annotate({ identifier: "MailboxChatMessage" }))();
export type MailboxThreadBatchMessage = {
  readonly id: MessageId;
  readonly channel: MailboxChannel;
  readonly direction: "inbound" | "outbound";
  readonly from: MailboxMessageSender;
  readonly recipients: globalThis.ReadonlyArray<MailboxMessageRecipient>;
  readonly subject: string | null;
  readonly text: string | null;
  readonly textTruncated: boolean;
  readonly safety?: "normal" | "warning" | "protected";
  readonly attachments: globalThis.ReadonlyArray<{
    readonly id: AttachmentId;
    readonly filename: string;
    readonly contentType: string;
    readonly size: number;
    readonly contentId?: string;
    readonly isInline: boolean;
  }>;
  readonly media?: globalThis.ReadonlyArray<MailboxChatMedia>;
  readonly template?: MailboxChatMessageTemplate;
  readonly failureReason?: string;
  readonly occurredAt: string;
};
export const MailboxThreadBatchMessage = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MessageId,
    channel: MailboxChannel,
    direction: Schema.Union([Schema.Literal("inbound"), Schema.Literal("outbound")]),
    from: MailboxMessageSender,
    recipients: Schema.Array(MailboxMessageRecipient),
    subject: Schema.Union([Schema.String, Schema.Null]),
    text: Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        "What the sender wrote, without quoted history. Null when the message carries no text.",
    }),
    textTruncated: Schema.Boolean.annotate({
      description: "Whether `text` stops at 8000 characters. Get the message to read all of it.",
    }),
    safety: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("normal"),
        Schema.Literal("warning"),
        Schema.Literal("protected"),
      ]).annotate({
        description:
          "How carefully to treat a received email: `warning` or `protected` when screening found a lure or impersonation. Absent reads as `normal`.",
      }),
    ),
    attachments: Schema.Array(
      Schema.Struct({
        id: AttachmentId,
        filename: Schema.String,
        contentType: Schema.String,
        size: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          )
          .check(
            Schema.isLessThanOrEqualTo(9007199254740991).annotate({
              expected: "a value less than or equal to 9007199254740991",
            }),
          ),
        contentId: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The MIME Content-ID without angle brackets. Match cid: URLs within this message only.",
          }),
        ),
        isInline: Schema.Boolean.annotate({
          description: "True when the body references this file as an embedded image.",
        }),
      }),
    ),
    media: Schema.optionalKey(
      Schema.Array(MailboxChatMedia).annotate({
        description: "Files on a WhatsApp message. Absent when it carries none.",
      }),
    ),
    template: Schema.optionalKey(MailboxChatMessageTemplate),
    failureReason: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Why a message to a phone number failed to send, as a sentence for the sender. Absent unless it did.",
      }),
    ),
    occurredAt: Schema.String,
  }).annotate({ identifier: "MailboxThreadBatchMessage" }))();
export type MailboxUndeliveredMessage = {
  readonly messageId: MessageId;
  readonly occurredAt: string;
  readonly left: boolean;
  readonly recipientCount: number;
  readonly undeliveredCount: number;
  readonly recipients: globalThis.ReadonlyArray<MailboxUndeliveredRecipient>;
};
export const MailboxUndeliveredMessage = /* @__PURE__ */ (() =>
  Schema.Struct({
    messageId: MessageId,
    occurredAt: Schema.String,
    left: Schema.Boolean.annotate({
      description:
        "Whether the email was handed over for delivery to at least one recipient. `false` means nobody received it.",
    }),
    recipientCount: Schema.Finite.annotate({
      description: "How many recipients the email was sent to.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      )
      .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
    undeliveredCount: Schema.Finite.annotate({ description: "How many of them it did not reach." })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      )
      .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
    recipients: Schema.Array(MailboxUndeliveredRecipient).annotate({
      description:
        "The recipients it did not reach, in the order they were addressed. At most 5; `undeliveredCount` counts them all.",
    }),
  }).annotate({ identifier: "MailboxUndeliveredMessage" }))();
export type MailboxThreadState = {
  readonly id: MailboxThreadId;
  readonly folder: MailboxThreadFolder;
  readonly priority: MailboxThreadPriority;
  readonly labels: globalThis.ReadonlyArray<MailboxLabelId>;
  readonly read: boolean;
  readonly starred: boolean;
  readonly snoozedUntil: string | null;
  readonly reminderSetAt?: string | null;
  readonly reminderInboxAt?: string | null;
  readonly doneAt: string | null;
  readonly closedAt: string | null;
  readonly closedBy: {
    readonly kind: "user" | "apiKey" | "extension" | "externalAgent" | "samvaAgent" | "system";
    readonly id: string;
    readonly displayName?: string | null;
  } | null;
};
export const MailboxThreadState = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxThreadId,
    folder: MailboxThreadFolder,
    priority: MailboxThreadPriority,
    labels: Schema.Array(MailboxLabelId),
    read: Schema.Boolean,
    starred: Schema.Boolean,
    snoozedUntil: Schema.Union([Schema.String, Schema.Null]),
    reminderSetAt: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    reminderInboxAt: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    doneAt: Schema.Union([Schema.String, Schema.Null]),
    closedAt: Schema.Union([Schema.String, Schema.Null]),
    closedBy: Schema.Union([
      Schema.Struct({
        kind: Schema.Union([
          Schema.Literal("user"),
          Schema.Literal("apiKey"),
          Schema.Literal("extension"),
          Schema.Literal("externalAgent"),
          Schema.Literal("samvaAgent"),
          Schema.Literal("system"),
        ]),
        id: Schema.String,
        displayName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      Schema.Null,
    ]),
  }).annotate({ identifier: "MailboxThreadState" }))();
export type MailboxNote = {
  readonly id: MailboxNoteId;
  readonly author: {
    readonly kind: "user" | "apiKey" | "extension" | "externalAgent" | "samvaAgent" | "system";
    readonly id: string;
    readonly displayName?: string | null;
  };
  readonly body: string;
  readonly color: string | null;
  readonly pinned: boolean;
  readonly createdAt: string;
  readonly updatedAt: string;
};
export const MailboxNote = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxNoteId,
    author: Schema.Struct({
      kind: Schema.Union([
        Schema.Literal("user"),
        Schema.Literal("apiKey"),
        Schema.Literal("extension"),
        Schema.Literal("externalAgent"),
        Schema.Literal("samvaAgent"),
        Schema.Literal("system"),
      ]),
      id: Schema.String,
      displayName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    }),
    body: Schema.String,
    color: Schema.Union([Schema.String, Schema.Null]),
    pinned: Schema.Boolean,
    createdAt: Schema.String,
    updatedAt: Schema.String,
  }).annotate({ identifier: "MailboxNote" }))();
export type MailFilter = {
  readonly id: string;
  readonly version: number;
  readonly name: string;
  readonly mailboxId: MailboxId | null;
  readonly enabled: boolean;
  readonly position: number;
  readonly mode: "live" | "trial";
  readonly trigger:
    | { readonly arrival: true }
    | { readonly age: { readonly olderThanDays: number } };
  readonly when: MailFilterCondition;
  readonly unless?: MailFilterCondition;
  readonly then: readonly [
    (
      | { readonly label: MailboxLabelId }
      | { readonly skipInbox: true }
      | { readonly markRead: true }
      | { readonly star: true }
      | { readonly trash: true }
      | { readonly keepLatest: true }
      | { readonly bundle: string }
      | { readonly forward: string }
    ),
    ...globalThis.Array<
      | { readonly label: MailboxLabelId }
      | { readonly skipInbox: true }
      | { readonly markRead: true }
      | { readonly star: true }
      | { readonly trash: true }
      | { readonly keepLatest: true }
      | { readonly bundle: string }
      | { readonly forward: string }
    >,
  ];
  readonly source: "manual" | "sentence" | "suggestion" | "agent" | "gmail";
  readonly forwarding?: MailFilterForwarding;
};
export const MailFilter = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: Schema.String,
    version: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      )
      .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({ expected: "a string with at most 100 code points" }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate({
          expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({ expected: "a value with a length of at most 100" }),
      ),
    mailboxId: Schema.Union([MailboxId, Schema.Null]),
    enabled: Schema.Boolean,
    position: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-2147483648).annotate({
          expected: "a value greater than or equal to -2147483648",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    mode: Schema.Union([Schema.Literal("live"), Schema.Literal("trial")]),
    trigger: Schema.Union([
      Schema.Struct({ arrival: Schema.Literal(true) }),
      Schema.Struct({
        age: Schema.Struct({
          olderThanDays: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
            .check(
              Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                expected: "a value less than or equal to 9007199254740991",
              }),
            )
            .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        }),
      }),
    ]),
    when: MailFilterCondition,
    unless: Schema.optionalKey(MailFilterCondition),
    then: Schema.TupleWithRest(
      Schema.Tuple([
        Schema.Union([
          Schema.Struct({ label: MailboxLabelId }),
          Schema.Struct({ skipInbox: Schema.Literal(true) }),
          Schema.Struct({ markRead: Schema.Literal(true) }),
          Schema.Struct({ star: Schema.Literal(true) }),
          Schema.Struct({ trash: Schema.Literal(true) }),
          Schema.Struct({ keepLatest: Schema.Literal(true) }),
          Schema.Struct({
            bundle: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(60).annotate({
                  expected: "a string with at most 60 code points",
                }),
              )
              .check(
                Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate(
                  { expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$" },
                ),
              )
              .check(
                Schema.isMaxLength(60).annotate({
                  expected: "a value with a length of at most 60",
                }),
              ),
          }),
          Schema.Struct({ forward: Schema.String }),
        ]),
      ]),
      [
        Schema.Union([
          Schema.Struct({ label: MailboxLabelId }),
          Schema.Struct({ skipInbox: Schema.Literal(true) }),
          Schema.Struct({ markRead: Schema.Literal(true) }),
          Schema.Struct({ star: Schema.Literal(true) }),
          Schema.Struct({ trash: Schema.Literal(true) }),
          Schema.Struct({ keepLatest: Schema.Literal(true) }),
          Schema.Struct({
            bundle: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(60).annotate({
                  expected: "a string with at most 60 code points",
                }),
              )
              .check(
                Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate(
                  { expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$" },
                ),
              )
              .check(
                Schema.isMaxLength(60).annotate({
                  expected: "a value with a length of at most 60",
                }),
              ),
          }),
          Schema.Struct({ forward: Schema.String }),
        ]),
      ],
    ),
    source: Schema.Union([
      Schema.Literal("manual"),
      Schema.Literal("sentence"),
      Schema.Literal("suggestion"),
      Schema.Literal("agent"),
      Schema.Literal("gmail"),
    ]),
    forwarding: Schema.optionalKey(MailFilterForwarding),
  }).annotate({ identifier: "MailFilter" }))();
export type MailBundle = {
  readonly id: string;
  readonly name: string;
  readonly openedAt: string | null;
  readonly newCount: number;
  readonly keptCount: number;
  readonly cursor: MailBundleCursor;
  readonly latest: {
    readonly mailboxId: MailboxId;
    readonly threadId: MailboxThreadId;
    readonly at: string;
  } | null;
};
export const MailBundle = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: Schema.String,
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(60).annotate({ expected: "a string with at most 60 code points" }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate({
          expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
        }),
      )
      .check(Schema.isMaxLength(60).annotate({ expected: "a value with a length of at most 60" })),
    openedAt: Schema.Union([Schema.String, Schema.Null]),
    newCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    keptCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    cursor: MailBundleCursor,
    latest: Schema.Union([
      Schema.Struct({ mailboxId: MailboxId, threadId: MailboxThreadId, at: Schema.String }),
      Schema.Null,
    ]),
  }).annotate({ identifier: "MailBundle" }))();
export type MailboxThreadCoverage = {
  readonly mailboxes: globalThis.ReadonlyArray<MailboxThreadMailbox>;
  readonly mailboxCount: number;
  readonly unreadable: globalThis.ReadonlyArray<MailboxId>;
  readonly rankLimitReached: boolean;
};
export const MailboxThreadCoverage = /* @__PURE__ */ (() =>
  Schema.Struct({
    mailboxes: Schema.Array(MailboxThreadMailbox).annotate({
      description: "The mailboxes the list covered, at most 100.",
    }),
    mailboxCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    unreadable: Schema.Array(MailboxId).annotate({
      description:
        "Requested mailbox IDs the list left out: they do not exist, or the caller cannot read their threads.",
    }),
    rankLimitReached: Schema.Boolean.annotate({
      description:
        "Whether a search stopped at its ranking limit, so weaker matches may be missing. Other filters apply after ranking and do not bring them in. Search fewer mailboxes, make `q` more specific or list without `q`.",
    }),
  }).annotate({ identifier: "MailboxThreadCoverage" }))();
export type MailWaitingCoverage = {
  readonly mailboxes: globalThis.ReadonlyArray<MailboxThreadMailbox>;
  readonly mailboxCount: number;
  readonly unreadable: globalThis.ReadonlyArray<MailboxId>;
  readonly threadsChecked: number;
  readonly oldestActivityAt: string | null;
  readonly newestActivityAt: string | null;
  readonly unclear: number;
  readonly assessments: {
    readonly current: number;
    readonly stale: number;
    readonly missing: number;
  };
};
export const MailWaitingCoverage = /* @__PURE__ */ (() =>
  Schema.Struct({
    mailboxes: Schema.Array(MailboxThreadMailbox).annotate({
      description: "The mailboxes the list covered, at most 100.",
    }),
    mailboxCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    unreadable: Schema.Array(MailboxId).annotate({
      description:
        "Requested mailbox IDs the list left out: they do not exist, or the caller cannot read their threads.",
    }),
    threadsChecked: Schema.Finite.annotate({ description: "Conversations this page looked at." })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    oldestActivityAt: Schema.Union([Schema.String, Schema.Null]).annotate({
      description: "The oldest activity this page reached. Null when it had nothing to check.",
    }),
    newestActivityAt: Schema.Union([Schema.String, Schema.Null]).annotate({
      description: "The newest activity on this page.",
    }),
    unclear: Schema.Finite.annotate({
      description:
        "Checked email conversations whose latest message does not show whose turn it is. They are not suggested.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    assessments: Schema.Struct({
      current: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(9007199254740991).annotate({
            expected: "a value less than or equal to 9007199254740991",
          }),
        ),
      stale: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(9007199254740991).annotate({
            expected: "a value less than or equal to 9007199254740991",
          }),
        ),
      missing: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(9007199254740991).annotate({
            expected: "a value less than or equal to 9007199254740991",
          }),
        ),
    }).annotate({
      description:
        "How many checked conversations Focus has read up to their latest message, had read before it, or never read. Focus is optional, and without it a suggestion rests on who wrote last.",
    }),
  }).annotate({ identifier: "MailWaitingCoverage" }))();
export type PolicyDecision = {
  readonly requirement: PolicyRequirement;
  readonly decider: PolicyDecider;
  readonly outcome: "allow" | "hold" | "refuse";
  readonly reason: string;
  readonly scopes: globalThis.ReadonlyArray<{
    readonly kind: "organization" | "connection" | "integration" | "mailbox" | "agent" | "apiKey";
    readonly id: string;
  }>;
  readonly rule?: {
    readonly scope: {
      readonly kind: "organization" | "connection" | "integration" | "mailbox" | "agent" | "apiKey";
      readonly id: string;
    };
    readonly index: number;
  } | null;
  readonly guard?: string | null;
  readonly guardReason?: string | null;
  readonly approvers?: globalThis.ReadonlyArray<"owner" | "admin"> | null;
  readonly id: PolicyDecisionId;
  readonly reviewRound: PolicyReviewRound;
  readonly subject: PolicySubject;
  readonly action: PolicyAction;
  readonly judge?: {
    readonly model: string;
    readonly instructionVersion?: string | null;
    readonly instructionHash?: string | null;
    readonly ms: number;
    readonly usage: JsonObject;
  } | null;
  readonly resolution?: {
    readonly by: UserId;
    readonly at: string;
    readonly as: "approved" | "edited" | "denied" | "alwaysAllowed";
    readonly diff?: {
      readonly text?: { readonly before: string | null; readonly after: string | null } | null;
      readonly html?: { readonly before: string | null; readonly after: string | null } | null;
    } | null;
  } | null;
};
export const PolicyDecision = /* @__PURE__ */ (() =>
  Schema.Struct({
    requirement: PolicyRequirement,
    decider: PolicyDecider,
    outcome: Schema.Union([
      Schema.Literal("allow"),
      Schema.Literal("hold"),
      Schema.Literal("refuse"),
    ]),
    reason: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    ),
    scopes: Schema.Array(
      Schema.Struct({
        kind: Schema.Union([
          Schema.Literal("organization"),
          Schema.Literal("connection"),
          Schema.Literal("integration"),
          Schema.Literal("mailbox"),
          Schema.Literal("agent"),
          Schema.Literal("apiKey"),
        ]),
        id: Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        ),
      }),
    ),
    rule: Schema.optionalKey(
      Schema.Union([
        Schema.Struct({
          scope: Schema.Struct({
            kind: Schema.Union([
              Schema.Literal("organization"),
              Schema.Literal("connection"),
              Schema.Literal("integration"),
              Schema.Literal("mailbox"),
              Schema.Literal("agent"),
              Schema.Literal("apiKey"),
            ]),
            id: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            ),
          }),
          index: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
            .check(
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
            )
            .check(
              Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                expected: "a value less than or equal to 9007199254740991",
              }),
            ),
        }),
        Schema.Null,
      ]),
    ),
    guard: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        ),
        Schema.Null,
      ]),
    ),
    guardReason: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        ),
        Schema.Null,
      ]),
    ),
    approvers: Schema.optionalKey(
      Schema.Union([
        Schema.Array(Schema.Union([Schema.Literal("owner"), Schema.Literal("admin")])),
        Schema.Null,
      ]),
    ),
    id: PolicyDecisionId,
    reviewRound: PolicyReviewRound,
    subject: PolicySubject,
    action: PolicyAction,
    judge: Schema.optionalKey(
      Schema.Union([
        Schema.Struct({
          model: Schema.String.check(
            Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
          ),
          instructionVersion: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
              ),
              Schema.Null,
            ]),
          ),
          instructionHash: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
              ),
              Schema.Null,
            ]),
          ),
          ms: Schema.Finite.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ).check(
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
          usage: JsonObject,
        }),
        Schema.Null,
      ]),
    ),
    resolution: Schema.optionalKey(
      Schema.Union([
        Schema.Struct({
          by: UserId,
          at: Schema.String,
          as: Schema.Union([
            Schema.Literal("approved"),
            Schema.Literal("edited"),
            Schema.Literal("denied"),
            Schema.Literal("alwaysAllowed"),
          ]),
          diff: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                text: Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      before: Schema.Union([Schema.String, Schema.Null]),
                      after: Schema.Union([Schema.String, Schema.Null]),
                    }),
                    Schema.Null,
                  ]),
                ),
                html: Schema.optionalKey(
                  Schema.Union([
                    Schema.Struct({
                      before: Schema.Union([Schema.String, Schema.Null]),
                      after: Schema.Union([Schema.String, Schema.Null]),
                    }),
                    Schema.Null,
                  ]),
                ),
              }),
              Schema.Null,
            ]),
          ),
        }),
        Schema.Null,
      ]),
    ),
  }).annotate({ identifier: "PolicyDecision" }))();
export type MailboxThreadBatchThread = {
  readonly id: MailboxThreadId;
  readonly folder: MailboxThreadFolder;
  readonly priority: MailboxThreadPriority;
  readonly labels: globalThis.ReadonlyArray<MailboxLabelId>;
  readonly read: boolean;
  readonly starred: boolean;
  readonly snoozedUntil: string | null;
  readonly reminderSetAt?: string | null;
  readonly reminderInboxAt?: string | null;
  readonly doneAt: string | null;
  readonly closedAt: string | null;
  readonly closedBy: {
    readonly kind: "user" | "apiKey" | "extension" | "externalAgent" | "samvaAgent" | "system";
    readonly id: string;
    readonly displayName?: string | null;
  } | null;
  readonly mailbox: MailboxThreadMailbox;
  readonly channel: MailboxChannel;
  readonly subject: string | null;
  readonly messageCount: number;
  readonly hasDraft: boolean;
  readonly lastActivityAt: string;
  readonly replyEvidence?: MailboxReplyEvidence;
  readonly pendingReply?: MailboxPendingReply;
};
export const MailboxThreadBatchThread = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxThreadId,
    folder: MailboxThreadFolder,
    priority: MailboxThreadPriority,
    labels: Schema.Array(MailboxLabelId),
    read: Schema.Boolean,
    starred: Schema.Boolean,
    snoozedUntil: Schema.Union([Schema.String, Schema.Null]),
    reminderSetAt: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    reminderInboxAt: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    doneAt: Schema.Union([Schema.String, Schema.Null]),
    closedAt: Schema.Union([Schema.String, Schema.Null]),
    closedBy: Schema.Union([
      Schema.Struct({
        kind: Schema.Union([
          Schema.Literal("user"),
          Schema.Literal("apiKey"),
          Schema.Literal("extension"),
          Schema.Literal("externalAgent"),
          Schema.Literal("samvaAgent"),
          Schema.Literal("system"),
        ]),
        id: Schema.String,
        displayName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      Schema.Null,
    ]),
    mailbox: MailboxThreadMailbox,
    channel: MailboxChannel,
    subject: Schema.Union([Schema.String, Schema.Null]),
    messageCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    hasDraft: Schema.Boolean,
    lastActivityAt: Schema.String,
    replyEvidence: Schema.optionalKey(MailboxReplyEvidence),
    pendingReply: Schema.optionalKey(MailboxPendingReply),
  }).annotate({ identifier: "MailboxThreadBatchThread" }))();
export type MailWaitingSuggestion = {
  readonly threadId: MailboxThreadId;
  readonly mailbox: MailboxThreadMailbox;
  readonly subject: string | null;
  readonly from: MailboxThreadSender | null;
  readonly lastActivityAt: string;
  readonly basis: string;
  readonly promisedBy: string | null;
  readonly assignedToYou: boolean;
  readonly replyEvidence?: MailboxReplyEvidence;
  readonly pendingReply?: MailboxPendingReply;
};
export const MailWaitingSuggestion = /* @__PURE__ */ (() =>
  Schema.Struct({
    threadId: MailboxThreadId,
    mailbox: MailboxThreadMailbox,
    subject: Schema.Union([Schema.String, Schema.Null]),
    from: Schema.Union([MailboxThreadSender, Schema.Null]),
    lastActivityAt: Schema.String,
    basis: Schema.String.annotate({
      description:
        "Why it is suggested. `approval`: a reply waits for approval in a mailbox where the caller can approve. `unconfirmedReply`: Samva cannot confirm that a reply was sent. `reminder`: a reminder the caller set is due. `promise`: the caller promised to follow up, by `promisedBy`. `assigned`: it is assigned to the caller. `handedOff`: an agent handed it to the team. `priority`: someone marked it high priority. `corrected`: the caller moved it there in Focus. `request`: the latest email asks for something. `risk`: something may go wrong without a reply. `expectsReply`: the caller's email expects an answer. `lastMessage`: only who wrote last is known, which does not prove that a reply is expected. Expect new values over time.",
    }),
    promisedBy: Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        "When the caller's own email said they would follow up. A colleague's promise is never shown as the caller's.",
    }),
    assignedToYou: Schema.Boolean,
    replyEvidence: Schema.optionalKey(MailboxReplyEvidence),
    pendingReply: Schema.optionalKey(MailboxPendingReply),
  }).annotate({ identifier: "MailWaitingSuggestion" }))();
export type MailboxEndpoint = MailboxEmailEndpoint | MailboxWhatsAppEndpoint | MailboxSmsEndpoint;
export const MailboxEndpoint = /* @__PURE__ */ (() =>
  Schema.Union([MailboxEmailEndpoint, MailboxWhatsAppEndpoint, MailboxSmsEndpoint]).annotate({
    identifier: "MailboxEndpoint",
  }))();
export type MailboxChatSendIntent = {
  readonly channel: "whatsapp" | "sms";
  readonly draftRevision: number;
  readonly endpointId: MailboxEndpointId;
  readonly sender: MailboxWhatsAppEndpointBinding | MailboxSmsEndpointBinding;
  readonly from: string;
  readonly to: string;
  readonly text: string | null;
  readonly template: MailboxChatTemplate | null;
  readonly threadId: MailboxThreadId | null;
  readonly conversationId: ConversationId | null;
  readonly inReplyToMessageId: MessageId | null;
};
export const MailboxChatSendIntent = /* @__PURE__ */ (() =>
  Schema.Struct({
    channel: Schema.Union([Schema.Literal("whatsapp"), Schema.Literal("sms")]),
    draftRevision: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      )
      .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
    endpointId: MailboxEndpointId,
    sender: Schema.Union([MailboxWhatsAppEndpointBinding, MailboxSmsEndpointBinding]),
    from: Schema.String,
    to: Schema.String,
    text: Schema.Union([Schema.String, Schema.Null]),
    template: Schema.Union([MailboxChatTemplate, Schema.Null]),
    threadId: Schema.Union([MailboxThreadId, Schema.Null]),
    conversationId: Schema.Union([ConversationId, Schema.Null]),
    inReplyToMessageId: Schema.Union([MessageId, Schema.Null]),
  }).annotate({ identifier: "MailboxChatSendIntent" }))();
export type MailboxPage = {
  readonly items: globalThis.ReadonlyArray<MailboxSummary>;
  readonly nextCursor: string | null;
};
export const MailboxPage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(MailboxSummary),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "MailboxPage" }))();
export type MailboxAutomatedSend = {
  readonly id: MailboxAutomatedSendId;
  readonly messageId: MessageId;
  readonly recipient: { readonly email: string; readonly kind: "to" | "cc" };
  readonly from: { readonly email: string; readonly name: string | null };
  readonly replyTo: globalThis.ReadonlyArray<string>;
  readonly subject: string | null;
  readonly visibility: MailboxHistoryRecording;
  readonly status:
    | "pending"
    | "scheduled"
    | "queued"
    | "processing"
    | "sent"
    | "delivered"
    | "read"
    | "failed"
    | "bounced"
    | "complained";
  readonly acceptedAt: string;
  readonly visibleAt: string;
  readonly reply: MailboxAutomatedSendReply | null;
};
export const MailboxAutomatedSend = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxAutomatedSendId,
    messageId: MessageId,
    recipient: Schema.Struct({
      email: Schema.String,
      kind: Schema.Union([Schema.Literal("to"), Schema.Literal("cc")]),
    }),
    from: Schema.Struct({ email: Schema.String, name: Schema.Union([Schema.String, Schema.Null]) }),
    replyTo: Schema.Array(Schema.String),
    subject: Schema.Union([Schema.String, Schema.Null]),
    visibility: MailboxHistoryRecording,
    status: Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("scheduled"),
      Schema.Literal("queued"),
      Schema.Literal("processing"),
      Schema.Literal("sent"),
      Schema.Literal("delivered"),
      Schema.Literal("read"),
      Schema.Literal("failed"),
      Schema.Literal("bounced"),
      Schema.Literal("complained"),
    ]),
    acceptedAt: Schema.String,
    visibleAt: Schema.String,
    reply: Schema.Union([MailboxAutomatedSendReply, Schema.Null]),
  }).annotate({ identifier: "MailboxAutomatedSend" }))();
export type MailboxAutomatedSendContent = {
  readonly id: MailboxAutomatedSendId;
  readonly messageId: MessageId;
  readonly recipient: { readonly email: string; readonly kind: "to" | "cc" };
  readonly from: { readonly email: string; readonly name: string | null };
  readonly replyTo: globalThis.ReadonlyArray<string>;
  readonly subject: string | null;
  readonly visibility: MailboxHistoryRecording;
  readonly status:
    | "pending"
    | "scheduled"
    | "queued"
    | "processing"
    | "sent"
    | "delivered"
    | "read"
    | "failed"
    | "bounced"
    | "complained";
  readonly acceptedAt: string;
  readonly visibleAt: string;
  readonly reply: MailboxAutomatedSendReply | null;
  readonly html: string | null;
  readonly text: string | null;
  readonly attachments: globalThis.ReadonlyArray<MailboxAutomatedSendAttachment>;
};
export const MailboxAutomatedSendContent = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxAutomatedSendId,
    messageId: MessageId,
    recipient: Schema.Struct({
      email: Schema.String,
      kind: Schema.Union([Schema.Literal("to"), Schema.Literal("cc")]),
    }),
    from: Schema.Struct({ email: Schema.String, name: Schema.Union([Schema.String, Schema.Null]) }),
    replyTo: Schema.Array(Schema.String),
    subject: Schema.Union([Schema.String, Schema.Null]),
    visibility: MailboxHistoryRecording,
    status: Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("scheduled"),
      Schema.Literal("queued"),
      Schema.Literal("processing"),
      Schema.Literal("sent"),
      Schema.Literal("delivered"),
      Schema.Literal("read"),
      Schema.Literal("failed"),
      Schema.Literal("bounced"),
      Schema.Literal("complained"),
    ]),
    acceptedAt: Schema.String,
    visibleAt: Schema.String,
    reply: Schema.Union([MailboxAutomatedSendReply, Schema.Null]),
    html: Schema.Union([Schema.String, Schema.Null]),
    text: Schema.Union([Schema.String, Schema.Null]),
    attachments: Schema.Array(MailboxAutomatedSendAttachment),
  }).annotate({ identifier: "MailboxAutomatedSendContent" }))();
export type MailFollowUp = {
  readonly id: MailFollowUpId;
  readonly mailboxId: MailboxId;
  readonly source: {
    readonly outboxId: MailOutboxItemId | null;
    readonly actionId: MailboxActionId | null;
    readonly messageId: MessageId | null;
    readonly threadId: MailboxThreadId | null;
  };
  readonly condition: MailFollowUpExpectation;
  readonly due: { readonly at: string; readonly local: string; readonly timeZone: string };
  readonly status: "awaitingSend" | "waiting" | "needsAttention" | "closed";
  readonly reason: string | null;
  readonly revision: number;
  readonly latestEvidence: MailFollowUpEvidence | null;
  readonly coverage: MailFollowUpCoverage;
  readonly createdAt: string;
  readonly updatedAt: string;
};
export const MailFollowUp = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailFollowUpId,
    mailboxId: MailboxId,
    source: Schema.Struct({
      outboxId: Schema.Union([MailOutboxItemId, Schema.Null]),
      actionId: Schema.Union([MailboxActionId, Schema.Null]),
      messageId: Schema.Union([MessageId, Schema.Null]),
      threadId: Schema.Union([MailboxThreadId, Schema.Null]),
    }),
    condition: MailFollowUpExpectation,
    due: Schema.Struct({ at: Schema.String, local: Schema.String, timeZone: Schema.String }),
    status: Schema.Union([
      Schema.Literal("awaitingSend"),
      Schema.Literal("waiting"),
      Schema.Literal("needsAttention"),
      Schema.Literal("closed"),
    ]),
    reason: Schema.Union([
      Schema.String.annotate({
        description:
          "Currently `scheduled`, `sendHeld`, `approvalPending`, `sending`, `deliveryUnconfirmed`, `overdue`, `question`, `review`, `notSent`, `sendFailed`, `sentAfterDeadline`, `decisionApproved`, `decisionDeclined`, `decision`, `informationRequested`, `expired`, `requestUnanswered`, `coverageIncomplete`, `replied`, `done`, `stopped`, `accessLost`, `sourceRemoved`. Expect new values over time.",
      }),
      Schema.Null,
    ]),
    revision: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    latestEvidence: Schema.Union([MailFollowUpEvidence, Schema.Null]),
    coverage: MailFollowUpCoverage,
    createdAt: Schema.String,
    updatedAt: Schema.String,
  }).annotate({ identifier: "MailFollowUp" }))();
export type MailFollowUpDetail = {
  readonly id: MailFollowUpId;
  readonly mailboxId: MailboxId;
  readonly source: {
    readonly outboxId: MailOutboxItemId | null;
    readonly actionId: MailboxActionId | null;
    readonly messageId: MessageId | null;
    readonly threadId: MailboxThreadId | null;
  };
  readonly condition: MailFollowUpExpectation;
  readonly due: { readonly at: string; readonly local: string; readonly timeZone: string };
  readonly status: "awaitingSend" | "waiting" | "needsAttention" | "closed";
  readonly reason: string | null;
  readonly revision: number;
  readonly latestEvidence: MailFollowUpEvidence | null;
  readonly coverage: MailFollowUpCoverage;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly history: globalThis.ReadonlyArray<MailFollowUpEvidence>;
  readonly alerts: MailFollowUpAlerts;
};
export const MailFollowUpDetail = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailFollowUpId,
    mailboxId: MailboxId,
    source: Schema.Struct({
      outboxId: Schema.Union([MailOutboxItemId, Schema.Null]),
      actionId: Schema.Union([MailboxActionId, Schema.Null]),
      messageId: Schema.Union([MessageId, Schema.Null]),
      threadId: Schema.Union([MailboxThreadId, Schema.Null]),
    }),
    condition: MailFollowUpExpectation,
    due: Schema.Struct({ at: Schema.String, local: Schema.String, timeZone: Schema.String }),
    status: Schema.Union([
      Schema.Literal("awaitingSend"),
      Schema.Literal("waiting"),
      Schema.Literal("needsAttention"),
      Schema.Literal("closed"),
    ]),
    reason: Schema.Union([
      Schema.String.annotate({
        description:
          "Currently `scheduled`, `sendHeld`, `approvalPending`, `sending`, `deliveryUnconfirmed`, `overdue`, `question`, `review`, `notSent`, `sendFailed`, `sentAfterDeadline`, `decisionApproved`, `decisionDeclined`, `decision`, `informationRequested`, `expired`, `requestUnanswered`, `coverageIncomplete`, `replied`, `done`, `stopped`, `accessLost`, `sourceRemoved`. Expect new values over time.",
      }),
      Schema.Null,
    ]),
    revision: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    latestEvidence: Schema.Union([MailFollowUpEvidence, Schema.Null]),
    coverage: MailFollowUpCoverage,
    createdAt: Schema.String,
    updatedAt: Schema.String,
    history: Schema.Array(MailFollowUpEvidence),
    alerts: MailFollowUpAlerts,
  }).annotate({ identifier: "MailFollowUpDetail" }))();
export type MailboxSpamHeldPage = {
  readonly items: globalThis.ReadonlyArray<MailboxSpamHeldMessage>;
  readonly nextCursor: string | null;
};
export const MailboxSpamHeldPage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(MailboxSpamHeldMessage),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "MailboxSpamHeldPage" }))();
export type MailboxCurrentFiling = {
  readonly kind: "keepLatest";
  readonly filterId: string;
  readonly applicationId: string;
  readonly newer: MailFilterKeepLatestNewer;
  readonly filterName: string;
  readonly newerAccessible: boolean;
};
export const MailboxCurrentFiling = /* @__PURE__ */ (() =>
  Schema.Struct({
    kind: Schema.Literal("keepLatest"),
    filterId: Schema.String,
    applicationId: Schema.String,
    newer: MailFilterKeepLatestNewer,
    filterName: Schema.String,
    newerAccessible: Schema.Boolean,
  }).annotate({ identifier: "MailboxCurrentFiling" }))();
export type MailFilterApplication = {
  readonly id: string;
  readonly filterId: string;
  readonly filterName: string;
  readonly filterVersion: number;
  readonly mode: "live" | "trial";
  readonly effects: {
    readonly applied: globalThis.ReadonlyArray<
      | { readonly label: MailboxLabelId }
      | { readonly skipInbox: true }
      | { readonly markRead: true }
      | { readonly star: true }
      | { readonly trash: true }
      | { readonly keepLatest: true }
      | { readonly bundle: string }
      | { readonly forward: string }
    >;
    readonly addedLabels?: globalThis.ReadonlyArray<MailboxLabelId>;
    readonly skippedLabels: globalThis.ReadonlyArray<MailboxLabelId>;
    readonly skippedTrash?: true;
    readonly skippedSkipInbox?: true;
    readonly newer?: MailFilterKeepLatestNewer;
    readonly wouldApply?: globalThis.ReadonlyArray<
      | { readonly label: MailboxLabelId }
      | { readonly skipInbox: true }
      | { readonly markRead: true }
      | { readonly star: true }
      | { readonly trash: true }
      | { readonly keepLatest: true }
      | { readonly bundle: string }
      | { readonly forward: string }
    >;
    readonly kept?: {
      readonly reason: string;
      readonly source: "exception" | "conversation" | "correction";
    };
    readonly keepLatest?: MailFilterKeepLatestReadback;
  };
  readonly forwards: globalThis.ReadonlyArray<MailFilterForward>;
  readonly messageId: MessageId | null;
  readonly runId: string | null;
  readonly appliedAt: string;
};
export const MailFilterApplication = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: Schema.String,
    filterId: Schema.String,
    filterName: Schema.String,
    filterVersion: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    mode: Schema.Union([Schema.Literal("live"), Schema.Literal("trial")]),
    effects: Schema.Struct({
      applied: Schema.Array(
        Schema.Union([
          Schema.Struct({ label: MailboxLabelId }),
          Schema.Struct({ skipInbox: Schema.Literal(true) }),
          Schema.Struct({ markRead: Schema.Literal(true) }),
          Schema.Struct({ star: Schema.Literal(true) }),
          Schema.Struct({ trash: Schema.Literal(true) }),
          Schema.Struct({ keepLatest: Schema.Literal(true) }),
          Schema.Struct({
            bundle: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(60).annotate({
                  expected: "a string with at most 60 code points",
                }),
              )
              .check(
                Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate(
                  { expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$" },
                ),
              )
              .check(
                Schema.isMaxLength(60).annotate({
                  expected: "a value with a length of at most 60",
                }),
              ),
          }),
          Schema.Struct({ forward: Schema.String }),
        ]),
      ),
      addedLabels: Schema.optionalKey(Schema.Array(MailboxLabelId)),
      skippedLabels: Schema.Array(MailboxLabelId),
      skippedTrash: Schema.optionalKey(Schema.Literal(true)),
      skippedSkipInbox: Schema.optionalKey(Schema.Literal(true)),
      newer: Schema.optionalKey(MailFilterKeepLatestNewer),
      wouldApply: Schema.optionalKey(
        Schema.Array(
          Schema.Union([
            Schema.Struct({ label: MailboxLabelId }),
            Schema.Struct({ skipInbox: Schema.Literal(true) }),
            Schema.Struct({ markRead: Schema.Literal(true) }),
            Schema.Struct({ star: Schema.Literal(true) }),
            Schema.Struct({ trash: Schema.Literal(true) }),
            Schema.Struct({ keepLatest: Schema.Literal(true) }),
            Schema.Struct({
              bundle: Schema.String.check(
                Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
              )
                .check(
                  Schema.isMaxCodePoints(60).annotate({
                    expected: "a string with at most 60 code points",
                  }),
                )
                .check(
                  Schema.isPattern(
                    new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u"),
                  ).annotate({
                    expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
                  }),
                )
                .check(
                  Schema.isMaxLength(60).annotate({
                    expected: "a value with a length of at most 60",
                  }),
                ),
            }),
            Schema.Struct({ forward: Schema.String }),
          ]),
        ),
      ),
      kept: Schema.optionalKey(
        Schema.Struct({
          reason: Schema.String,
          source: Schema.Union([
            Schema.Literal("exception"),
            Schema.Literal("conversation"),
            Schema.Literal("correction"),
          ]),
        }),
      ),
      keepLatest: Schema.optionalKey(MailFilterKeepLatestReadback),
    }),
    forwards: Schema.Array(MailFilterForward),
    messageId: Schema.Union([MessageId, Schema.Null]),
    runId: Schema.Union([Schema.String, Schema.Null]),
    appliedAt: Schema.String,
  }).annotate({ identifier: "MailFilterApplication" }))();
export type MailboxReviewedSend = {
  readonly actionId: MailboxActionId;
  readonly messageId: MessageId;
  readonly threadId: MailboxThreadId | null;
  readonly latestInThread: boolean;
  readonly review: MailboxSendReview;
};
export const MailboxReviewedSend = /* @__PURE__ */ (() =>
  Schema.Struct({
    actionId: MailboxActionId,
    messageId: MessageId,
    threadId: Schema.Union([MailboxThreadId, Schema.Null]),
    latestInThread: Schema.Boolean,
    review: MailboxSendReview,
  }).annotate({ identifier: "MailboxReviewedSend" }))();
export type MailboxEmailSendSnapshot = {
  readonly followUpVersion?: string;
  readonly heldReplacement?: MailboxHeldReplacement;
  readonly channel: "email";
  readonly draftRevision: number;
  readonly from: string;
  readonly fromName: string | null;
  readonly to: readonly [string, ...globalThis.Array<string>];
  readonly cc: globalThis.ReadonlyArray<string>;
  readonly bcc: globalThis.ReadonlyArray<string>;
  readonly replyTo: globalThis.ReadonlyArray<string>;
  readonly subject: string;
  readonly text: string | null;
  readonly html: string | null;
  readonly attachments: globalThis.ReadonlyArray<EmailAttachment>;
  readonly threadId: MailboxThreadId | null;
  readonly conversationId: ConversationId | null;
  readonly inReplyToMessageId: MessageId | null;
  readonly calendar?: EmailCalendarPart;
  readonly inviteAnswer?: {
    readonly messageId: MessageId;
    readonly uid: string;
    readonly recurrenceKey: string;
    readonly attendee: string;
    readonly partstat: string;
  };
  readonly filterForward?: MailboxFilterForwardSource;
  readonly automatic?: true;
};
export const MailboxEmailSendSnapshot = /* @__PURE__ */ (() =>
  Schema.Struct({
    followUpVersion: Schema.optionalKey(Schema.String),
    heldReplacement: Schema.optionalKey(MailboxHeldReplacement),
    channel: Schema.Literal("email"),
    draftRevision: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      )
      .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
    from: Schema.String,
    fromName: Schema.Union([Schema.String, Schema.Null]),
    to: Schema.TupleWithRest(Schema.Tuple([Schema.String]), [Schema.String]),
    cc: Schema.Array(Schema.String),
    bcc: Schema.Array(Schema.String),
    replyTo: Schema.Array(Schema.String),
    subject: Schema.String,
    text: Schema.Union([Schema.String, Schema.Null]),
    html: Schema.Union([Schema.String, Schema.Null]),
    attachments: Schema.Array(EmailAttachment).check(
      Schema.isMaxLength(10).annotate({ expected: "a value with a length of at most 10" }),
    ),
    threadId: Schema.Union([MailboxThreadId, Schema.Null]),
    conversationId: Schema.Union([ConversationId, Schema.Null]),
    inReplyToMessageId: Schema.Union([MessageId, Schema.Null]),
    calendar: Schema.optionalKey(EmailCalendarPart),
    inviteAnswer: Schema.optionalKey(
      Schema.Struct({
        messageId: MessageId,
        uid: Schema.String,
        recurrenceKey: Schema.String,
        attendee: Schema.String,
        partstat: Schema.String,
      }),
    ),
    filterForward: Schema.optionalKey(MailboxFilterForwardSource),
    automatic: Schema.optionalKey(Schema.Literal(true)),
  }).annotate({ identifier: "MailboxEmailSendSnapshot" }))();
export type MailboxEmailDraft = {
  readonly id: MailboxDraftId;
  readonly channel: "email";
  readonly threadId: MailboxThreadId | null;
  readonly inReplyToMessageId: MessageId | null;
  readonly state: MailboxDraftState;
  readonly lockedByActionId: MailboxActionId | null;
  readonly to: globalThis.ReadonlyArray<string>;
  readonly subject: string | null;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly heldReplacement?: MailboxHeldReplacement | null;
  readonly revision: number;
  readonly endpointId: MailboxEndpointId | null;
  readonly cc: globalThis.ReadonlyArray<string>;
  readonly bcc: globalThis.ReadonlyArray<string>;
  readonly replyTo: globalThis.ReadonlyArray<string>;
  readonly html: string | null;
  readonly text: string | null;
  readonly bodyKind: "composed" | "designed";
  readonly attachments: globalThis.ReadonlyArray<EmailAttachment>;
  readonly forwarded: MailboxDraftForward | null;
  readonly quotedMessage: MailboxDraftQuote | null;
};
export const MailboxEmailDraft = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxDraftId,
    channel: Schema.Literal("email"),
    threadId: Schema.Union([MailboxThreadId, Schema.Null]),
    inReplyToMessageId: Schema.Union([MessageId, Schema.Null]),
    state: MailboxDraftState,
    lockedByActionId: Schema.Union([MailboxActionId, Schema.Null]),
    to: Schema.Array(Schema.String),
    subject: Schema.Union([Schema.String, Schema.Null]),
    createdAt: Schema.String,
    updatedAt: Schema.String,
    heldReplacement: Schema.optionalKey(Schema.Union([MailboxHeldReplacement, Schema.Null])),
    revision: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    endpointId: Schema.Union([MailboxEndpointId, Schema.Null]),
    cc: Schema.Array(Schema.String),
    bcc: Schema.Array(Schema.String),
    replyTo: Schema.Array(Schema.String),
    html: Schema.Union([Schema.String, Schema.Null]),
    text: Schema.Union([Schema.String, Schema.Null]),
    bodyKind: Schema.Union([Schema.Literal("composed"), Schema.Literal("designed")]),
    attachments: Schema.Array(EmailAttachment).check(
      Schema.isMaxLength(10).annotate({ expected: "a value with a length of at most 10" }),
    ),
    forwarded: Schema.Union([MailboxDraftForward, Schema.Null]),
    quotedMessage: Schema.Union([MailboxDraftQuote, Schema.Null]),
  }).annotate({ identifier: "MailboxEmailDraft" }))();
export type MailboxDraftSummary = {
  readonly id: MailboxDraftId;
  readonly channel: MailboxChannel;
  readonly threadId: MailboxThreadId | null;
  readonly inReplyToMessageId: MessageId | null;
  readonly state: MailboxDraftState;
  readonly lockedByActionId: MailboxActionId | null;
  readonly to: globalThis.ReadonlyArray<string>;
  readonly subject: string | null;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly heldReplacement?: MailboxHeldReplacement | null;
};
export const MailboxDraftSummary = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxDraftId,
    channel: MailboxChannel,
    threadId: Schema.Union([MailboxThreadId, Schema.Null]),
    inReplyToMessageId: Schema.Union([MessageId, Schema.Null]),
    state: MailboxDraftState,
    lockedByActionId: Schema.Union([MailboxActionId, Schema.Null]),
    to: Schema.Array(Schema.String),
    subject: Schema.Union([Schema.String, Schema.Null]),
    createdAt: Schema.String,
    updatedAt: Schema.String,
    heldReplacement: Schema.optionalKey(Schema.Union([MailboxHeldReplacement, Schema.Null])),
  }).annotate({ identifier: "MailboxDraftSummary" }))();
export type OrganizationMailboxDraftSummary = {
  readonly id: MailboxDraftId;
  readonly channel: MailboxChannel;
  readonly threadId: MailboxThreadId | null;
  readonly inReplyToMessageId: MessageId | null;
  readonly state: MailboxDraftState;
  readonly lockedByActionId: MailboxActionId | null;
  readonly to: globalThis.ReadonlyArray<string>;
  readonly subject: string | null;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly heldReplacement?: MailboxHeldReplacement | null;
  readonly mailbox: MailboxThreadMailbox;
};
export const OrganizationMailboxDraftSummary = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxDraftId,
    channel: MailboxChannel,
    threadId: Schema.Union([MailboxThreadId, Schema.Null]),
    inReplyToMessageId: Schema.Union([MessageId, Schema.Null]),
    state: MailboxDraftState,
    lockedByActionId: Schema.Union([MailboxActionId, Schema.Null]),
    to: Schema.Array(Schema.String),
    subject: Schema.Union([Schema.String, Schema.Null]),
    createdAt: Schema.String,
    updatedAt: Schema.String,
    heldReplacement: Schema.optionalKey(Schema.Union([MailboxHeldReplacement, Schema.Null])),
    mailbox: MailboxThreadMailbox,
  }).annotate({ identifier: "OrganizationMailboxDraftSummary" }))();
export type MailboxNonSendAction = {
  readonly id: MailboxActionId;
  readonly source:
    | "humanUi"
    | "externalApi"
    | "aiSdkTool"
    | "extension"
    | "externalAgent"
    | "samvaManagedAgent"
    | "system";
  readonly proposedBy: {
    readonly kind: "user" | "apiKey" | "extension" | "externalAgent" | "samvaAgent" | "system";
    readonly id: string;
    readonly displayName?: string | null;
  };
  readonly threadId: MailboxThreadId | null;
  readonly draftId: MailboxDraftId | null;
  readonly decision: MailboxActionDecision | null;
  readonly resolution: MailboxActionResolution | null;
  readonly alwaysAllow: MailboxAlwaysAllow | null;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly type:
    | "updateDraft"
    | "createNote"
    | "assignThread"
    | "changeThreadState"
    | "call"
    | "extensionRequest"
    | "toolCall"
    | "handoff";
  readonly state:
    | "proposed"
    | "allowed"
    | "approvalRequired"
    | "policyDenied"
    | "approved"
    | "approvalDenied"
    | "executing"
    | "executed"
    | "failed";
  readonly tool: MailboxToolCall | null;
  readonly notePreview?: string;
  readonly handoff: MailboxHandoff | null;
};
export const MailboxNonSendAction = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxActionId,
    source: Schema.Union([
      Schema.Literal("humanUi"),
      Schema.Literal("externalApi"),
      Schema.Literal("aiSdkTool"),
      Schema.Literal("extension"),
      Schema.Literal("externalAgent"),
      Schema.Literal("samvaManagedAgent"),
      Schema.Literal("system"),
    ]),
    proposedBy: Schema.Struct({
      kind: Schema.Union([
        Schema.Literal("user"),
        Schema.Literal("apiKey"),
        Schema.Literal("extension"),
        Schema.Literal("externalAgent"),
        Schema.Literal("samvaAgent"),
        Schema.Literal("system"),
      ]),
      id: Schema.String,
      displayName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    }),
    threadId: Schema.Union([MailboxThreadId, Schema.Null]),
    draftId: Schema.Union([MailboxDraftId, Schema.Null]),
    decision: Schema.Union([MailboxActionDecision, Schema.Null]),
    resolution: Schema.Union([MailboxActionResolution, Schema.Null]).annotate({
      description:
        "How a held action's approval ended: who approved, denied, or cancelled it, when, and the denial reason. Null while it waits for approval and for an action that never needed one.",
    }),
    alwaysAllow: Schema.Union([MailboxAlwaysAllow, Schema.Null]).annotate({
      description:
        "Who may approve this held action with Always allow, and whether the caller may. Null for an action that is not held, a hand-off, and a reply held for integration data.",
    }),
    createdAt: Schema.String,
    updatedAt: Schema.String,
    type: Schema.Union([
      Schema.Literal("updateDraft"),
      Schema.Literal("createNote"),
      Schema.Literal("assignThread"),
      Schema.Literal("changeThreadState"),
      Schema.Literal("call"),
      Schema.Literal("extensionRequest"),
      Schema.Literal("toolCall"),
      Schema.Literal("handoff"),
    ]),
    state: Schema.Union([
      Schema.Literal("proposed"),
      Schema.Literal("allowed"),
      Schema.Literal("approvalRequired"),
      Schema.Literal("policyDenied"),
      Schema.Literal("approved"),
      Schema.Literal("approvalDenied"),
      Schema.Literal("executing"),
      Schema.Literal("executed"),
      Schema.Literal("failed"),
    ]),
    tool: Schema.Union([MailboxToolCall, Schema.Null]).annotate({
      description:
        "The tool a `toolCall` runs, with its arguments and their hash; an approval covers exactly this call. Null for every other action type.",
    }),
    notePreview: Schema.optionalKey(
      Schema.String.annotate({ description: "The text of a team note awaiting acknowledgement." }),
    ),
    handoff: Schema.Union([MailboxHandoff, Schema.Null]).annotate({
      description:
        "The hand-off a `handoff` asks for, with the agent's reason for handing the conversation to people. Null for every other action type.",
    }),
  }).annotate({ identifier: "MailboxNonSendAction" }))();
export type MailboxPendingSendReceipt = {
  readonly actionId: MailboxActionId;
  readonly draftId: MailboxDraftId | null;
  readonly messageId: MessageId | null;
  readonly threadId: MailboxThreadId | null;
  readonly state:
    | "approvalRequired"
    | "queued"
    | "accepted"
    | "completed"
    | "notSent"
    | "uncertain";
  readonly acceptedAt: string | null;
  readonly waitReason:
    | "rate"
    | "daily-quota"
    | "domain-health"
    | "sending-paused"
    | "upstream-unavailable"
    | "retry"
    | "campaign-paused"
    | "domain-warming"
    | "onboarding-review"
    | "content-review"
    | "screening-unavailable"
    | null;
  readonly reviewExpectedAt: string | null;
  readonly skippedRecipients: globalThis.ReadonlyArray<SkippedRecipient>;
  readonly executeUntil: string | null;
  readonly retryAt: string | null;
  readonly problem: MailboxSendOutcome | null;
  readonly review?: MailboxSendReview | null;
  readonly retryEligible: boolean;
  readonly decision: MailboxActionDecision | null;
  readonly createdAt: string;
  readonly updatedAt: string;
};
export const MailboxPendingSendReceipt = /* @__PURE__ */ (() =>
  Schema.Struct({
    actionId: MailboxActionId,
    draftId: Schema.Union([MailboxDraftId, Schema.Null]),
    messageId: Schema.Union([MessageId, Schema.Null]),
    threadId: Schema.Union([MailboxThreadId, Schema.Null]),
    state: Schema.Union([
      Schema.Literal("approvalRequired"),
      Schema.Literal("queued"),
      Schema.Literal("accepted"),
      Schema.Literal("completed"),
      Schema.Literal("notSent"),
      Schema.Literal("uncertain"),
    ]),
    acceptedAt: Schema.Union([Schema.String, Schema.Null]),
    waitReason: Schema.Union([
      Schema.Union([
        Schema.Literal("rate"),
        Schema.Literal("daily-quota"),
        Schema.Literal("domain-health"),
        Schema.Literal("sending-paused"),
        Schema.Literal("upstream-unavailable"),
        Schema.Literal("retry"),
        Schema.Literal("campaign-paused"),
        Schema.Literal("domain-warming"),
        Schema.Literal("onboarding-review"),
        Schema.Literal("content-review"),
        Schema.Literal("screening-unavailable"),
      ]),
      Schema.Null,
    ]),
    reviewExpectedAt: Schema.Union([Schema.String, Schema.Null]),
    skippedRecipients: Schema.Array(SkippedRecipient),
    executeUntil: Schema.Union([Schema.String, Schema.Null]),
    retryAt: Schema.Union([Schema.String, Schema.Null]),
    problem: Schema.Union([MailboxSendOutcome, Schema.Null]),
    review: Schema.optionalKey(Schema.Union([MailboxSendReview, Schema.Null])),
    retryEligible: Schema.Boolean,
    decision: Schema.Union([MailboxActionDecision, Schema.Null]),
    createdAt: Schema.String,
    updatedAt: Schema.String,
  }).annotate({ identifier: "MailboxPendingSendReceipt" }))();
export type MailboxDraftDesign = {
  readonly draftId: MailboxDraftId;
  readonly revision: number;
  readonly bodyKind: "composed" | "designed";
  readonly fields: globalThis.ReadonlyArray<MailboxDraftField>;
  readonly previewHtml: string | null;
  readonly template: MailboxDraftTemplate | null;
  readonly edited: boolean;
};
export const MailboxDraftDesign = /* @__PURE__ */ (() =>
  Schema.Struct({
    draftId: MailboxDraftId,
    revision: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    bodyKind: Schema.Union([Schema.Literal("composed"), Schema.Literal("designed")]),
    fields: Schema.Array(MailboxDraftField),
    previewHtml: Schema.Union([Schema.String, Schema.Null]),
    template: Schema.Union([MailboxDraftTemplate, Schema.Null]),
    edited: Schema.Boolean,
  }).annotate({ identifier: "MailboxDraftDesign" }))();
export type MailboxScheduledCopies = {
  readonly items: globalThis.ReadonlyArray<MailboxScheduledCopy>;
};
export const MailboxScheduledCopies = /* @__PURE__ */ (() =>
  Schema.Struct({ items: Schema.Array(MailboxScheduledCopy) }).annotate({
    identifier: "MailboxScheduledCopies",
  }))();
export type MailboxEventPage = {
  readonly items: globalThis.ReadonlyArray<MailboxEvent>;
  readonly nextCursor: string | null;
};
export const MailboxEventPage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(MailboxEvent),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "MailboxEventPage" }))();
export type MailboxFolderCountList = {
  readonly items: globalThis.ReadonlyArray<MailboxFolderCount>;
};
export const MailboxFolderCountList = /* @__PURE__ */ (() =>
  Schema.Struct({ items: Schema.Array(MailboxFolderCount) }).annotate({
    identifier: "MailboxFolderCountList",
  }))();
export type MailboxGrantPage = {
  readonly items: globalThis.ReadonlyArray<MailboxGrant>;
  readonly nextCursor: string | null;
};
export const MailboxGrantPage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(MailboxGrant),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "MailboxGrantPage" }))();
export type MailboxMessagePage = {
  readonly items: globalThis.ReadonlyArray<MailboxMessageSummary>;
  readonly nextCursor: string | null;
};
export const MailboxMessagePage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(MailboxMessageSummary),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "MailboxMessagePage" }))();
export type MailboxMessageInvite = {
  readonly uid: string;
  readonly method: "request" | "cancel";
  readonly sequence: number;
  readonly state: MailboxInviteState;
  readonly summary: string | null;
  readonly description: string | null;
  readonly location: string | null;
  readonly conferenceUrl: string | null;
  readonly start: string;
  readonly end: string | null;
  readonly allDay: boolean;
  readonly timeZone: string | null;
  readonly recurring: boolean;
  readonly occurrence: string | null;
  readonly organizer: MailboxInviteParty;
  readonly attendees: globalThis.ReadonlyArray<MailboxInviteAttendee>;
  readonly reply: {
    readonly address: string;
    readonly response: MailboxInviteResponse;
    readonly respondedAt: string | null;
  } | null;
};
export const MailboxMessageInvite = /* @__PURE__ */ (() =>
  Schema.Struct({
    uid: Schema.String,
    method: Schema.Union([Schema.Literal("request"), Schema.Literal("cancel")]),
    sequence: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    state: MailboxInviteState,
    summary: Schema.Union([Schema.String, Schema.Null]),
    description: Schema.Union([Schema.String, Schema.Null]),
    location: Schema.Union([Schema.String, Schema.Null]),
    conferenceUrl: Schema.Union([Schema.String, Schema.Null]),
    start: Schema.String,
    end: Schema.Union([Schema.String, Schema.Null]),
    allDay: Schema.Boolean,
    timeZone: Schema.Union([Schema.String, Schema.Null]),
    recurring: Schema.Boolean,
    occurrence: Schema.Union([Schema.String, Schema.Null]),
    organizer: MailboxInviteParty,
    attendees: Schema.Array(MailboxInviteAttendee),
    reply: Schema.Union([
      Schema.Struct({
        address: Schema.String,
        response: MailboxInviteResponse,
        respondedAt: Schema.Union([Schema.String, Schema.Null]),
      }),
      Schema.Null,
    ]),
  }).annotate({ identifier: "MailboxMessageInvite" }))();
export type MailboxLabelList = { readonly items: globalThis.ReadonlyArray<MailboxLabel> };
export const MailboxLabelList = /* @__PURE__ */ (() =>
  Schema.Struct({ items: Schema.Array(MailboxLabel) }).annotate({
    identifier: "MailboxLabelList",
  }))();
export type DraftFilterResponse =
  | {
      readonly kind: "draft";
      readonly rule: DraftedMailFilter;
      readonly assumptions: globalThis.ReadonlyArray<string>;
      readonly sentence: string;
      readonly preview: FilterPreview;
    }
  | {
      readonly kind: "question";
      readonly question: string;
      readonly assumptions: globalThis.ReadonlyArray<string>;
    };
export const DraftFilterResponse = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Struct({
      kind: Schema.Literal("draft"),
      rule: DraftedMailFilter,
      assumptions: Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        )
          .check(
            Schema.isMaxCodePoints(250).annotate({
              expected: "a string with at most 250 code points",
            }),
          )
          .check(
            Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate({
              expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
            }),
          )
          .check(
            Schema.isMaxLength(250).annotate({ expected: "a value with a length of at most 250" }),
          ),
      ).check(Schema.isMaxLength(27).annotate({ expected: "a value with a length of at most 27" })),
      sentence: Schema.String,
      preview: FilterPreview,
    }),
    Schema.Struct({
      kind: Schema.Literal("question"),
      question: Schema.String.check(
        Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
      )
        .check(
          Schema.isMaxCodePoints(500).annotate({
            expected: "a string with at most 500 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate({
            expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
          }),
        )
        .check(
          Schema.isMaxLength(500).annotate({ expected: "a value with a length of at most 500" }),
        ),
      assumptions: Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        )
          .check(
            Schema.isMaxCodePoints(250).annotate({
              expected: "a string with at most 250 code points",
            }),
          )
          .check(
            Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate({
              expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
            }),
          )
          .check(
            Schema.isMaxLength(250).annotate({ expected: "a value with a length of at most 250" }),
          ),
      ).check(Schema.isMaxLength(27).annotate({ expected: "a value with a length of at most 27" })),
    }),
  ]).annotate({ identifier: "DraftFilterResponse" }))();
export type GmailFilterImport = { readonly entries: globalThis.ReadonlyArray<GmailFilterEntry> };
export const GmailFilterImport = /* @__PURE__ */ (() =>
  Schema.Struct({ entries: Schema.Array(GmailFilterEntry) }).annotate({
    identifier: "GmailFilterImport",
  }))();
export type GmailFilterImportPreview = {
  readonly digest: string;
  readonly newLabels: globalThis.ReadonlyArray<string>;
  readonly entries: globalThis.ReadonlyArray<GmailFilterEntry>;
};
export const GmailFilterImportPreview = /* @__PURE__ */ (() =>
  Schema.Struct({
    digest: Schema.String,
    newLabels: Schema.Array(Schema.String),
    entries: Schema.Array(GmailFilterEntry),
  }).annotate({ identifier: "GmailFilterImportPreview" }))();
export type MailFilterSuggestion = {
  readonly id: string;
  readonly status: "pending" | "accepted" | "dismissed";
  readonly source: "habit" | "proposal";
  readonly proposedBy: MailFilterSuggestionProposer | null;
  readonly rule: SuggestedMailFilter;
  readonly sentence: string;
  readonly reason: string | null;
  readonly evidence: globalThis.ReadonlyArray<MailFilterSuggestionEvidence>;
  readonly filterId: string | null;
  readonly trialEndsAt: string | null;
  readonly createdAt: string;
  readonly updatedAt: string;
};
export const MailFilterSuggestion = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: Schema.String,
    status: Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("accepted"),
      Schema.Literal("dismissed"),
    ]),
    source: Schema.Union([Schema.Literal("habit"), Schema.Literal("proposal")]),
    proposedBy: Schema.Union([MailFilterSuggestionProposer, Schema.Null]),
    rule: SuggestedMailFilter,
    sentence: Schema.String,
    reason: Schema.Union([Schema.String, Schema.Null]),
    evidence: Schema.Array(MailFilterSuggestionEvidence),
    filterId: Schema.Union([Schema.String, Schema.Null]),
    trialEndsAt: Schema.Union([Schema.String, Schema.Null]),
    createdAt: Schema.String,
    updatedAt: Schema.String,
  }).annotate({ identifier: "MailFilterSuggestion" }))();
export type MailboxThreadSummary = {
  readonly id: MailboxThreadId;
  readonly channel: MailboxChannel;
  readonly endpointId: MailboxEndpointId | null;
  readonly deliveredTo: string | null;
  readonly subject: string | null;
  readonly preview: string | null;
  readonly from: MailboxThreadSender | null;
  readonly messageCount: number;
  readonly hasAttachments: boolean;
  readonly hasDraft: boolean;
  readonly folder: MailboxThreadFolder;
  readonly hasSentMessage?: boolean;
  readonly undelivered?: globalThis.ReadonlyArray<MailboxUndeliveredMessage>;
  readonly spam?: MailboxThreadSpam;
  readonly safety?: "normal" | "warning" | "protected";
  readonly priority: MailboxThreadPriority;
  readonly labels: globalThis.ReadonlyArray<MailboxLabelId>;
  readonly read: boolean;
  readonly starred: boolean;
  readonly snoozedUntil: string | null;
  readonly reminderSetAt?: string | null;
  readonly reminderInboxAt?: string | null;
  readonly doneAt: string | null;
  readonly closedAt: string | null;
  readonly closedBy: {
    readonly kind: "user" | "apiKey" | "extension" | "externalAgent" | "samvaAgent" | "system";
    readonly id: string;
    readonly displayName?: string | null;
  } | null;
  readonly lastActivityAt: string;
};
export const MailboxThreadSummary = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxThreadId,
    channel: MailboxChannel,
    endpointId: Schema.Union([MailboxEndpointId, Schema.Null]),
    deliveredTo: Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        "The mailbox address that received the thread's first inbound email, including any plus tag. Null when no receiving address is known.",
    }),
    subject: Schema.Union([Schema.String, Schema.Null]),
    preview: Schema.Union([Schema.String, Schema.Null]),
    from: Schema.Union([MailboxThreadSender, Schema.Null]),
    messageCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    hasAttachments: Schema.Boolean,
    hasDraft: Schema.Boolean,
    folder: MailboxThreadFolder,
    hasSentMessage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the thread holds a message the mailbox sent. Such a thread lists under `folder=sent` wherever it is filed, unless it is in Trash or Spam. Absent reads as `false`.",
      }),
    ),
    undelivered: Schema.optionalKey(
      Schema.Array(MailboxUndeliveredMessage).annotate({
        description:
          "Emails this mailbox sent in the thread that did not reach every recipient, newest first, at most 5. Email that is waiting or being retried is not listed. Absent when there are none.",
      }),
    ),
    spam: Schema.optionalKey(MailboxThreadSpam),
    safety: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("normal"),
        Schema.Literal("warning"),
        Schema.Literal("protected"),
      ]).annotate({
        description:
          "How carefully to treat the thread's latest inbound message: `warning` or `protected` when inbound screening found a lure or impersonation in it. Absent reads as `normal`.",
      }),
    ),
    priority: MailboxThreadPriority,
    labels: Schema.Array(MailboxLabelId),
    read: Schema.Boolean,
    starred: Schema.Boolean,
    snoozedUntil: Schema.Union([Schema.String, Schema.Null]),
    reminderSetAt: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    reminderInboxAt: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    doneAt: Schema.Union([Schema.String, Schema.Null]),
    closedAt: Schema.Union([Schema.String, Schema.Null]),
    closedBy: Schema.Union([
      Schema.Struct({
        kind: Schema.Union([
          Schema.Literal("user"),
          Schema.Literal("apiKey"),
          Schema.Literal("extension"),
          Schema.Literal("externalAgent"),
          Schema.Literal("samvaAgent"),
          Schema.Literal("system"),
        ]),
        id: Schema.String,
        displayName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      Schema.Null,
    ]),
    lastActivityAt: Schema.String,
  }).annotate({ identifier: "MailboxThreadSummary" }))();
export type OrganizationMailboxThreadSummary = {
  readonly replyEvidence?: MailboxReplyEvidence;
  readonly pendingReply?: MailboxPendingReply;
  readonly id: MailboxThreadId;
  readonly channel: MailboxChannel;
  readonly endpointId: MailboxEndpointId | null;
  readonly deliveredTo: string | null;
  readonly subject: string | null;
  readonly preview: string | null;
  readonly from: MailboxThreadSender | null;
  readonly messageCount: number;
  readonly hasAttachments: boolean;
  readonly hasDraft: boolean;
  readonly folder: MailboxThreadFolder;
  readonly hasSentMessage?: boolean;
  readonly undelivered?: globalThis.ReadonlyArray<MailboxUndeliveredMessage>;
  readonly spam?: MailboxThreadSpam;
  readonly safety?: "normal" | "warning" | "protected";
  readonly priority: MailboxThreadPriority;
  readonly labels: globalThis.ReadonlyArray<MailboxLabelId>;
  readonly read: boolean;
  readonly starred: boolean;
  readonly snoozedUntil: string | null;
  readonly reminderSetAt?: string | null;
  readonly reminderInboxAt?: string | null;
  readonly doneAt: string | null;
  readonly closedAt: string | null;
  readonly closedBy: {
    readonly kind: "user" | "apiKey" | "extension" | "externalAgent" | "samvaAgent" | "system";
    readonly id: string;
    readonly displayName?: string | null;
  } | null;
  readonly lastActivityAt: string;
  readonly mailbox: MailboxThreadMailbox;
};
export const OrganizationMailboxThreadSummary = /* @__PURE__ */ (() =>
  Schema.Struct({
    replyEvidence: Schema.optionalKey(MailboxReplyEvidence),
    pendingReply: Schema.optionalKey(MailboxPendingReply),
    id: MailboxThreadId,
    channel: MailboxChannel,
    endpointId: Schema.Union([MailboxEndpointId, Schema.Null]),
    deliveredTo: Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        "The mailbox address that received the thread's first inbound email, including any plus tag. Null when no receiving address is known.",
    }),
    subject: Schema.Union([Schema.String, Schema.Null]),
    preview: Schema.Union([Schema.String, Schema.Null]),
    from: Schema.Union([MailboxThreadSender, Schema.Null]),
    messageCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    hasAttachments: Schema.Boolean,
    hasDraft: Schema.Boolean,
    folder: MailboxThreadFolder,
    hasSentMessage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the thread holds a message the mailbox sent. Such a thread lists under `folder=sent` wherever it is filed, unless it is in Trash or Spam. Absent reads as `false`.",
      }),
    ),
    undelivered: Schema.optionalKey(
      Schema.Array(MailboxUndeliveredMessage).annotate({
        description:
          "Emails this mailbox sent in the thread that did not reach every recipient, newest first, at most 5. Email that is waiting or being retried is not listed. Absent when there are none.",
      }),
    ),
    spam: Schema.optionalKey(MailboxThreadSpam),
    safety: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("normal"),
        Schema.Literal("warning"),
        Schema.Literal("protected"),
      ]).annotate({
        description:
          "How carefully to treat the thread's latest inbound message: `warning` or `protected` when inbound screening found a lure or impersonation in it. Absent reads as `normal`.",
      }),
    ),
    priority: MailboxThreadPriority,
    labels: Schema.Array(MailboxLabelId),
    read: Schema.Boolean,
    starred: Schema.Boolean,
    snoozedUntil: Schema.Union([Schema.String, Schema.Null]),
    reminderSetAt: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    reminderInboxAt: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    doneAt: Schema.Union([Schema.String, Schema.Null]),
    closedAt: Schema.Union([Schema.String, Schema.Null]),
    closedBy: Schema.Union([
      Schema.Struct({
        kind: Schema.Union([
          Schema.Literal("user"),
          Schema.Literal("apiKey"),
          Schema.Literal("extension"),
          Schema.Literal("externalAgent"),
          Schema.Literal("samvaAgent"),
          Schema.Literal("system"),
        ]),
        id: Schema.String,
        displayName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      Schema.Null,
    ]),
    lastActivityAt: Schema.String,
    mailbox: MailboxThreadMailbox,
  }).annotate({ identifier: "OrganizationMailboxThreadSummary" }))();
export type MailboxNotePage = {
  readonly items: globalThis.ReadonlyArray<MailboxNote>;
  readonly nextCursor: string | null;
};
export const MailboxNotePage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(MailboxNote),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "MailboxNotePage" }))();
export type TurnedOnMailFilter = {
  readonly filter: MailFilter;
  readonly run: MailFilterRun | null;
};
export const TurnedOnMailFilter = /* @__PURE__ */ (() =>
  Schema.Struct({ filter: MailFilter, run: Schema.Union([MailFilterRun, Schema.Null]) }).annotate({
    identifier: "TurnedOnMailFilter",
  }))();
export type MailboxThreadBatchItem =
  | {
      readonly status: "found";
      readonly threadId: MailboxThreadId;
      readonly thread: MailboxThreadBatchThread;
      readonly messages: globalThis.ReadonlyArray<MailboxThreadBatchMessage>;
      readonly earlierMessages: boolean;
    }
  | { readonly status: "notFound"; readonly threadId: MailboxThreadId };
export const MailboxThreadBatchItem = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Struct({
      status: Schema.Literal("found"),
      threadId: MailboxThreadId,
      thread: MailboxThreadBatchThread,
      messages: Schema.Array(MailboxThreadBatchMessage),
      earlierMessages: Schema.Boolean.annotate({
        description: "Whether the thread holds messages older than the ones returned.",
      }),
    }),
    Schema.Struct({ status: Schema.Literal("notFound"), threadId: MailboxThreadId }),
  ]).annotate({ identifier: "MailboxThreadBatchItem" }))();
export type Mailbox = {
  readonly id: MailboxId;
  readonly kind: MailboxKind;
  readonly owner: UserId | null;
  readonly namespaceId: NamespaceId | null;
  readonly slug: string;
  readonly name: string;
  readonly status: MailboxStatus;
  readonly primaryAddress: string | null;
  readonly sendingStatus: "pending" | "ready" | "failed" | null;
  readonly createdAt: string;
  readonly description: string | null;
  readonly metadata: MailboxMetadata;
  readonly endpoints: globalThis.ReadonlyArray<MailboxEndpoint>;
  readonly updatedAt: string;
};
export const Mailbox = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxId,
    kind: MailboxKind,
    owner: Schema.Union([UserId, Schema.Null]),
    namespaceId: Schema.Union([NamespaceId, Schema.Null]),
    slug: Schema.String,
    name: Schema.String,
    status: MailboxStatus,
    primaryAddress: Schema.Union([Schema.String, Schema.Null]),
    sendingStatus: Schema.Union([
      Schema.Union([Schema.Literal("pending"), Schema.Literal("ready"), Schema.Literal("failed")]),
      Schema.Null,
    ]),
    createdAt: Schema.String,
    description: Schema.Union([Schema.String, Schema.Null]),
    metadata: MailboxMetadata,
    endpoints: Schema.Array(MailboxEndpoint),
    updatedAt: Schema.String,
  }).annotate({ identifier: "Mailbox" }))();
export type MailboxIdentity = {
  readonly id: MailboxId;
  readonly kind: MailboxKind;
  readonly owner: UserId | null;
  readonly namespaceId: NamespaceId | null;
  readonly slug: string;
  readonly name: string;
  readonly status: MailboxStatus;
  readonly primaryAddress: string | null;
  readonly sendingStatus: "pending" | "ready" | "failed" | null;
  readonly createdAt: string;
  readonly endpoints: globalThis.ReadonlyArray<MailboxEndpoint>;
  readonly access: MailboxCallerAccess;
};
export const MailboxIdentity = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxId,
    kind: MailboxKind,
    owner: Schema.Union([UserId, Schema.Null]),
    namespaceId: Schema.Union([NamespaceId, Schema.Null]),
    slug: Schema.String,
    name: Schema.String,
    status: MailboxStatus,
    primaryAddress: Schema.Union([Schema.String, Schema.Null]),
    sendingStatus: Schema.Union([
      Schema.Union([Schema.Literal("pending"), Schema.Literal("ready"), Schema.Literal("failed")]),
      Schema.Null,
    ]),
    createdAt: Schema.String,
    endpoints: Schema.Array(MailboxEndpoint),
    access: MailboxCallerAccess,
  }).annotate({ identifier: "MailboxIdentity" }))();
export type MailboxAutomatedSendPage = {
  readonly items: globalThis.ReadonlyArray<MailboxAutomatedSend>;
  readonly nextCursor: string | null;
};
export const MailboxAutomatedSendPage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(MailboxAutomatedSend),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "MailboxAutomatedSendPage" }))();
export type MailOutboxItem = {
  readonly id: MailOutboxItemId;
  readonly mailboxId: MailboxId;
  readonly threadId: MailboxThreadId | null;
  readonly draftId: MailboxDraftId;
  readonly draftRevision: number;
  readonly draftSummary?: {
    readonly to: globalThis.ReadonlyArray<string>;
    readonly subject: string;
  };
  readonly status: "queued" | "held" | "dispatched" | "cancelled" | "failed";
  readonly scheduledFor?: string | null;
  readonly holdReason: "threadChanged" | null;
  readonly revision: number;
  readonly baseSeq: number;
  readonly heldAtSeq: number | null;
  readonly actionId: MailboxActionId | null;
  readonly problem: MailOutboxProblem | null;
  readonly followUp?: MailFollowUp | null;
  readonly createdAt: string;
  readonly updatedAt: string;
};
export const MailOutboxItem = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailOutboxItemId,
    mailboxId: MailboxId,
    threadId: Schema.Union([MailboxThreadId, Schema.Null]),
    draftId: MailboxDraftId,
    draftRevision: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    draftSummary: Schema.optionalKey(
      Schema.Struct({ to: Schema.Array(Schema.String), subject: Schema.String }),
    ),
    status: Schema.Union([
      Schema.Literal("queued"),
      Schema.Literal("held"),
      Schema.Literal("dispatched"),
      Schema.Literal("cancelled"),
      Schema.Literal("failed"),
    ]),
    scheduledFor: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    holdReason: Schema.Union([Schema.Literal("threadChanged"), Schema.Null]),
    revision: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    baseSeq: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    heldAtSeq: Schema.Union([
      Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(9007199254740991).annotate({
            expected: "a value less than or equal to 9007199254740991",
          }),
        ),
      Schema.Null,
    ]),
    actionId: Schema.Union([MailboxActionId, Schema.Null]),
    problem: Schema.Union([MailOutboxProblem, Schema.Null]),
    followUp: Schema.optionalKey(Schema.Union([MailFollowUp, Schema.Null])),
    createdAt: Schema.String,
    updatedAt: Schema.String,
  }).annotate({ identifier: "MailOutboxItem" }))();
export type MailFollowUpPage = {
  readonly items: globalThis.ReadonlyArray<MailFollowUp>;
  readonly nextCursor: string | null;
};
export const MailFollowUpPage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(MailFollowUp),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "MailFollowUpPage" }))();
export type MailWaitingFollowUps = {
  readonly items: globalThis.ReadonlyArray<MailFollowUp>;
  readonly hasMore: boolean;
  readonly awaitingSend: number;
};
export const MailWaitingFollowUps = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(MailFollowUp).annotate({
      description: "The earliest deadline first, at most 50.",
    }),
    hasMore: Schema.Boolean.annotate({ description: "Read the rest with `listFollowUps`." }),
    awaitingSend: Schema.Finite.annotate({
      description:
        "Follow-ups on email not confirmed as sent. Nobody is being waited on, so they are only counted here.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
  }).annotate({ identifier: "MailWaitingFollowUps" }))();
export type MailboxThread = {
  readonly id: MailboxThreadId;
  readonly channel: MailboxChannel;
  readonly endpointId: MailboxEndpointId | null;
  readonly deliveredTo: string | null;
  readonly subject: string | null;
  readonly preview: string | null;
  readonly from: MailboxThreadSender | null;
  readonly messageCount: number;
  readonly hasAttachments: boolean;
  readonly hasDraft: boolean;
  readonly folder: MailboxThreadFolder;
  readonly hasSentMessage?: boolean;
  readonly undelivered?: globalThis.ReadonlyArray<MailboxUndeliveredMessage>;
  readonly spam?: MailboxThreadSpam;
  readonly safety?: "normal" | "warning" | "protected";
  readonly priority: MailboxThreadPriority;
  readonly labels: globalThis.ReadonlyArray<MailboxLabelId>;
  readonly read: boolean;
  readonly starred: boolean;
  readonly snoozedUntil: string | null;
  readonly reminderSetAt?: string | null;
  readonly reminderInboxAt?: string | null;
  readonly doneAt: string | null;
  readonly closedAt: string | null;
  readonly closedBy: {
    readonly kind: "user" | "apiKey" | "extension" | "externalAgent" | "samvaAgent" | "system";
    readonly id: string;
    readonly displayName?: string | null;
  } | null;
  readonly lastActivityAt: string;
  readonly conversationId: ConversationId;
  readonly participants: globalThis.ReadonlyArray<MailboxThreadParticipant>;
  readonly whatsappServiceWindow: MailboxWhatsAppServiceWindow | null;
  readonly unsubscribe?: { readonly method: "oneClick" | "mailto" | "link" } | null;
  readonly unsubscribed?: boolean;
  readonly currentFiling?: MailboxCurrentFiling | null;
  readonly automatedOrigins?: globalThis.ReadonlyArray<MailboxAutomatedOrigin>;
  readonly createdAt: string;
};
export const MailboxThread = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxThreadId,
    channel: MailboxChannel,
    endpointId: Schema.Union([MailboxEndpointId, Schema.Null]),
    deliveredTo: Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        "The mailbox address that received the thread's first inbound email, including any plus tag. Null when no receiving address is known.",
    }),
    subject: Schema.Union([Schema.String, Schema.Null]),
    preview: Schema.Union([Schema.String, Schema.Null]),
    from: Schema.Union([MailboxThreadSender, Schema.Null]),
    messageCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    hasAttachments: Schema.Boolean,
    hasDraft: Schema.Boolean,
    folder: MailboxThreadFolder,
    hasSentMessage: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the thread holds a message the mailbox sent. Such a thread lists under `folder=sent` wherever it is filed, unless it is in Trash or Spam. Absent reads as `false`.",
      }),
    ),
    undelivered: Schema.optionalKey(
      Schema.Array(MailboxUndeliveredMessage).annotate({
        description:
          "Emails this mailbox sent in the thread that did not reach every recipient, newest first, at most 5. Email that is waiting or being retried is not listed. Absent when there are none.",
      }),
    ),
    spam: Schema.optionalKey(MailboxThreadSpam),
    safety: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("normal"),
        Schema.Literal("warning"),
        Schema.Literal("protected"),
      ]).annotate({
        description:
          "How carefully to treat the thread's latest inbound message: `warning` or `protected` when inbound screening found a lure or impersonation in it. Absent reads as `normal`.",
      }),
    ),
    priority: MailboxThreadPriority,
    labels: Schema.Array(MailboxLabelId),
    read: Schema.Boolean,
    starred: Schema.Boolean,
    snoozedUntil: Schema.Union([Schema.String, Schema.Null]),
    reminderSetAt: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    reminderInboxAt: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    doneAt: Schema.Union([Schema.String, Schema.Null]),
    closedAt: Schema.Union([Schema.String, Schema.Null]),
    closedBy: Schema.Union([
      Schema.Struct({
        kind: Schema.Union([
          Schema.Literal("user"),
          Schema.Literal("apiKey"),
          Schema.Literal("extension"),
          Schema.Literal("externalAgent"),
          Schema.Literal("samvaAgent"),
          Schema.Literal("system"),
        ]),
        id: Schema.String,
        displayName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      Schema.Null,
    ]),
    lastActivityAt: Schema.String,
    conversationId: ConversationId,
    participants: Schema.Array(MailboxThreadParticipant),
    whatsappServiceWindow: Schema.Union([MailboxWhatsAppServiceWindow, Schema.Null]),
    unsubscribe: Schema.optionalKey(
      Schema.Union([
        Schema.Struct({
          method: Schema.Union([
            Schema.Literal("oneClick"),
            Schema.Literal("mailto"),
            Schema.Literal("link"),
          ]),
        }),
        Schema.Null,
      ]),
    ),
    unsubscribed: Schema.optionalKey(Schema.Boolean),
    currentFiling: Schema.optionalKey(Schema.Union([MailboxCurrentFiling, Schema.Null])),
    automatedOrigins: Schema.optionalKey(Schema.Array(MailboxAutomatedOrigin)),
    createdAt: Schema.String,
  }).annotate({ identifier: "MailboxThread" }))();
export type MailboxSendingStatus = {
  readonly mailboxStopped: boolean;
  readonly organizationPaused: boolean;
  readonly reviews: globalThis.ReadonlyArray<MailboxReviewedSend>;
};
export const MailboxSendingStatus = /* @__PURE__ */ (() =>
  Schema.Struct({
    mailboxStopped: Schema.Boolean,
    organizationPaused: Schema.Boolean,
    reviews: Schema.Array(MailboxReviewedSend),
  }).annotate({ identifier: "MailboxSendingStatus" }))();
export type MailboxSendSnapshot = MailboxEmailSendSnapshot | MailboxChatSendIntent;
export const MailboxSendSnapshot = /* @__PURE__ */ (() =>
  Schema.Union([MailboxEmailSendSnapshot, MailboxChatSendIntent]).annotate({
    identifier: "MailboxSendSnapshot",
  }))();
export type MailboxDraft = MailboxEmailDraft | MailboxChatDraft;
export const MailboxDraft = /* @__PURE__ */ (() =>
  Schema.Union([MailboxEmailDraft, MailboxChatDraft]).annotate({ identifier: "MailboxDraft" }))();
export type MailboxDraftPage = {
  readonly items: globalThis.ReadonlyArray<MailboxDraftSummary>;
  readonly nextCursor: string | null;
};
export const MailboxDraftPage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(MailboxDraftSummary),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "MailboxDraftPage" }))();
export type OrganizationMailboxDraftPage = {
  readonly items: globalThis.ReadonlyArray<OrganizationMailboxDraftSummary>;
  readonly nextCursor: string | null;
};
export const OrganizationMailboxDraftPage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(OrganizationMailboxDraftSummary),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "OrganizationMailboxDraftPage" }))();
export type MailboxInviteListItem = {
  readonly threadId: MailboxThreadId;
  readonly message: MailboxMessageSummary;
  readonly invite: MailboxMessageInvite;
};
export const MailboxInviteListItem = /* @__PURE__ */ (() =>
  Schema.Struct({
    threadId: MailboxThreadId,
    message: MailboxMessageSummary,
    invite: MailboxMessageInvite,
  }).annotate({ identifier: "MailboxInviteListItem" }))();
export type MailboxEmailMessage = {
  readonly id: MessageId;
  readonly campaign?: { readonly campaignId: CampaignId; readonly runId: CampaignRunId } | null;
  readonly threadId: MailboxThreadId;
  readonly conversationId: ConversationId;
  readonly direction: "inbound" | "outbound";
  readonly from: MailboxMessageSender;
  readonly sentBy?: {
    readonly kind: "user" | "apiKey" | "extension" | "externalAgent" | "samvaAgent" | "system";
    readonly id: string;
    readonly displayName?: string | null;
  } | null;
  readonly occurredAt: string;
  readonly channel: "email";
  readonly recipients: globalThis.ReadonlyArray<MailboxMessageRecipient>;
  readonly replyTo: globalThis.ReadonlyArray<string>;
  readonly subject?: string | null;
  readonly text?: string | null;
  readonly html?: string | null;
  readonly replyText?: string | null;
  readonly headers: {
    readonly messageId: string | null;
    readonly inReplyTo: string | null;
    readonly references: globalThis.ReadonlyArray<string>;
  };
  readonly authentication: MailboxMessageAuthentication | null;
  readonly safety?: MailboxMessageSafety;
  readonly warningReportedAsMistaken?: true;
  readonly attachments: globalThis.ReadonlyArray<{
    readonly id: AttachmentId;
    readonly filename: string;
    readonly contentType: string;
    readonly size: number;
    readonly contentId?: string;
    readonly isInline: boolean;
  }>;
  readonly invite?: MailboxMessageInvite | null;
};
export const MailboxEmailMessage = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MessageId,
    campaign: Schema.optionalKey(
      Schema.Union([Schema.Struct({ campaignId: CampaignId, runId: CampaignRunId }), Schema.Null]),
    ),
    threadId: MailboxThreadId,
    conversationId: ConversationId,
    direction: Schema.Union([Schema.Literal("inbound"), Schema.Literal("outbound")]),
    from: MailboxMessageSender,
    sentBy: Schema.optionalKey(
      Schema.Union([
        Schema.Struct({
          kind: Schema.Union([
            Schema.Literal("user"),
            Schema.Literal("apiKey"),
            Schema.Literal("extension"),
            Schema.Literal("externalAgent"),
            Schema.Literal("samvaAgent"),
            Schema.Literal("system"),
          ]),
          id: Schema.String,
          displayName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
        Schema.Null,
      ]),
    ),
    occurredAt: Schema.String,
    channel: Schema.Literal("email"),
    recipients: Schema.Array(MailboxMessageRecipient),
    replyTo: Schema.Array(Schema.String),
    subject: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    text: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    html: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    replyText: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    headers: Schema.Struct({
      messageId: Schema.Union([Schema.String, Schema.Null]),
      inReplyTo: Schema.Union([Schema.String, Schema.Null]),
      references: Schema.Array(Schema.String),
    }),
    authentication: Schema.Union([MailboxMessageAuthentication, Schema.Null]),
    safety: Schema.optionalKey(MailboxMessageSafety),
    warningReportedAsMistaken: Schema.optionalKey(Schema.Literal(true)),
    attachments: Schema.Array(
      Schema.Struct({
        id: AttachmentId,
        filename: Schema.String,
        contentType: Schema.String,
        size: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          )
          .check(
            Schema.isLessThanOrEqualTo(9007199254740991).annotate({
              expected: "a value less than or equal to 9007199254740991",
            }),
          ),
        contentId: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The MIME Content-ID without angle brackets. Match cid: URLs within this message only.",
          }),
        ),
        isInline: Schema.Boolean.annotate({
          description: "True when the body references this file as an embedded image.",
        }),
      }),
    ),
    invite: Schema.optionalKey(Schema.Union([MailboxMessageInvite, Schema.Null])),
  }).annotate({ identifier: "MailboxEmailMessage" }))();
export type AcceptedMailFilterSuggestion = {
  readonly suggestion: MailFilterSuggestion;
  readonly filter: MailFilter;
};
export const AcceptedMailFilterSuggestion = /* @__PURE__ */ (() =>
  Schema.Struct({ suggestion: MailFilterSuggestion, filter: MailFilter }).annotate({
    identifier: "AcceptedMailFilterSuggestion",
  }))();
export type MailboxThreadPage = {
  readonly items: globalThis.ReadonlyArray<MailboxThreadSummary>;
  readonly nextCursor: string | null;
};
export const MailboxThreadPage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(MailboxThreadSummary),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "MailboxThreadPage" }))();
export type OrganizationMailboxThreadPage = {
  readonly items: globalThis.ReadonlyArray<OrganizationMailboxThreadSummary>;
  readonly nextCursor: string | null;
  readonly coverage?: MailboxThreadCoverage;
};
export const OrganizationMailboxThreadPage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(OrganizationMailboxThreadSummary),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
    coverage: Schema.optionalKey(MailboxThreadCoverage),
  }).annotate({ identifier: "OrganizationMailboxThreadPage" }))();
export type MailboxThreadBatch = {
  readonly items: globalThis.ReadonlyArray<MailboxThreadBatchItem>;
};
export const MailboxThreadBatch = /* @__PURE__ */ (() =>
  Schema.Struct({ items: Schema.Array(MailboxThreadBatchItem) }).annotate({
    identifier: "MailboxThreadBatch",
  }))();
export type MailboxIdentityPage = {
  readonly items: globalThis.ReadonlyArray<MailboxIdentity>;
  readonly nextCursor: string | null;
};
export const MailboxIdentityPage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(MailboxIdentity),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "MailboxIdentityPage" }))();
export type MailCommandReceipt = {
  readonly idempotencyKey: string;
  readonly type:
    | "thread.patch"
    | "thread.labels"
    | "draft.create"
    | "draft.update"
    | "draft.delete"
    | "send"
    | "outbox.reschedule"
    | "outbox.sendNow"
    | "outbox.review"
    | "outbox.cancel";
  readonly outcome: "applied" | "conflict" | "held" | "queued" | "cancelled" | "failed";
  readonly position: MailSyncPosition | null;
  readonly conflict: MailCommandConflict | null;
  readonly draft: { readonly id: MailboxDraftId; readonly revision: number } | null;
  readonly outbox: MailOutboxItem | null;
  readonly send: MailboxSendReceipt | null;
};
export const MailCommandReceipt = /* @__PURE__ */ (() =>
  Schema.Struct({
    idempotencyKey: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]{8,128}$", "u")).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9_-]{8,128}$",
      }),
    ),
    type: Schema.Union([
      Schema.Literal("thread.patch"),
      Schema.Literal("thread.labels"),
      Schema.Literal("draft.create"),
      Schema.Literal("draft.update"),
      Schema.Literal("draft.delete"),
      Schema.Literal("send"),
      Schema.Literal("outbox.reschedule"),
      Schema.Literal("outbox.sendNow"),
      Schema.Literal("outbox.review"),
      Schema.Literal("outbox.cancel"),
    ]),
    outcome: Schema.Union([
      Schema.Literal("applied"),
      Schema.Literal("conflict"),
      Schema.Literal("held"),
      Schema.Literal("queued"),
      Schema.Literal("cancelled"),
      Schema.Literal("failed"),
    ]),
    position: Schema.Union([MailSyncPosition, Schema.Null]),
    conflict: Schema.Union([MailCommandConflict, Schema.Null]),
    draft: Schema.Union([
      Schema.Struct({
        id: MailboxDraftId,
        revision: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          )
          .check(
            Schema.isLessThanOrEqualTo(9007199254740991).annotate({
              expected: "a value less than or equal to 9007199254740991",
            }),
          ),
      }),
      Schema.Null,
    ]),
    outbox: Schema.Union([MailOutboxItem, Schema.Null]),
    send: Schema.Union([MailboxSendReceipt, Schema.Null]),
  }).annotate({ identifier: "MailCommandReceipt" }))();
export type MailboxScheduledSendPage = {
  readonly items: globalThis.ReadonlyArray<MailOutboxItem>;
  readonly nextCursor: string | null;
};
export const MailboxScheduledSendPage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(MailOutboxItem),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "MailboxScheduledSendPage" }))();
export type MailWaitingPage = {
  readonly followUps: MailWaitingFollowUps | null;
  readonly items: globalThis.ReadonlyArray<MailWaitingSuggestion>;
  readonly nextCursor: string | null;
  readonly coverage: MailWaitingCoverage;
};
export const MailWaitingPage = /* @__PURE__ */ (() =>
  Schema.Struct({
    followUps: Schema.Union([MailWaitingFollowUps, Schema.Null]).annotate({
      description:
        "What the caller asked Samva to follow, complete whichever conversations were checked. On the first page only, then null.",
    }),
    items: Schema.Array(MailWaitingSuggestion),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
    coverage: MailWaitingCoverage,
  }).annotate({ identifier: "MailWaitingPage" }))();
export type MailboxSendAction = {
  readonly id: MailboxActionId;
  readonly source:
    | "humanUi"
    | "externalApi"
    | "aiSdkTool"
    | "extension"
    | "externalAgent"
    | "samvaManagedAgent"
    | "system";
  readonly proposedBy: {
    readonly kind: "user" | "apiKey" | "extension" | "externalAgent" | "samvaAgent" | "system";
    readonly id: string;
    readonly displayName?: string | null;
  };
  readonly threadId: MailboxThreadId | null;
  readonly draftId: MailboxDraftId | null;
  readonly decision: MailboxActionDecision | null;
  readonly resolution: MailboxActionResolution | null;
  readonly alwaysAllow: MailboxAlwaysAllow | null;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly type: "sendMessage" | "reply";
  readonly state:
    | "approvalRequired"
    | "queued"
    | "accepted"
    | "completed"
    | "notSent"
    | "uncertain";
  readonly send: MailboxSendReceipt;
  readonly intent: MailboxSendSnapshot | null;
};
export const MailboxSendAction = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxActionId,
    source: Schema.Union([
      Schema.Literal("humanUi"),
      Schema.Literal("externalApi"),
      Schema.Literal("aiSdkTool"),
      Schema.Literal("extension"),
      Schema.Literal("externalAgent"),
      Schema.Literal("samvaManagedAgent"),
      Schema.Literal("system"),
    ]),
    proposedBy: Schema.Struct({
      kind: Schema.Union([
        Schema.Literal("user"),
        Schema.Literal("apiKey"),
        Schema.Literal("extension"),
        Schema.Literal("externalAgent"),
        Schema.Literal("samvaAgent"),
        Schema.Literal("system"),
      ]),
      id: Schema.String,
      displayName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    }),
    threadId: Schema.Union([MailboxThreadId, Schema.Null]),
    draftId: Schema.Union([MailboxDraftId, Schema.Null]),
    decision: Schema.Union([MailboxActionDecision, Schema.Null]),
    resolution: Schema.Union([MailboxActionResolution, Schema.Null]).annotate({
      description:
        "How a held action's approval ended: who approved, denied, or cancelled it, when, and the denial reason. Null while it waits for approval and for an action that never needed one.",
    }),
    alwaysAllow: Schema.Union([MailboxAlwaysAllow, Schema.Null]).annotate({
      description:
        "Who may approve this held action with Always allow, and whether the caller may. Null for an action that is not held, a hand-off, and a reply held for integration data.",
    }),
    createdAt: Schema.String,
    updatedAt: Schema.String,
    type: Schema.Union([Schema.Literal("sendMessage"), Schema.Literal("reply")]),
    state: Schema.Union([
      Schema.Literal("approvalRequired"),
      Schema.Literal("queued"),
      Schema.Literal("accepted"),
      Schema.Literal("completed"),
      Schema.Literal("notSent"),
      Schema.Literal("uncertain"),
    ]),
    send: MailboxSendReceipt,
    intent: Schema.Union([MailboxSendSnapshot, Schema.Null]),
  }).annotate({ identifier: "MailboxSendAction" }))();
export type MailboxNeedsYouItem =
  | {
      readonly type: "heldAction";
      readonly actionType:
        | "sendMessage"
        | "reply"
        | "updateDraft"
        | "createNote"
        | "assignThread"
        | "changeThreadState"
        | "call"
        | "extensionRequest"
        | "toolCall"
        | "handoff";
      readonly decision: PolicyDecision;
      readonly tool: MailboxToolCall | null;
      readonly intent: MailboxSendSnapshot | null;
      readonly id: MailboxActionId;
      readonly mailbox: MailboxThreadMailbox;
      readonly threadId: MailboxThreadId | null;
      readonly draftId: MailboxDraftId | null;
      readonly proposedBy: {
        readonly kind: "user" | "apiKey" | "extension" | "externalAgent" | "samvaAgent" | "system";
        readonly id: string;
        readonly displayName?: string | null;
      };
      readonly source:
        | "humanUi"
        | "externalApi"
        | "aiSdkTool"
        | "extension"
        | "externalAgent"
        | "samvaManagedAgent"
        | "system";
      readonly alwaysAllow: MailboxAlwaysAllow | null;
      readonly createdAt: string;
    }
  | {
      readonly type: "quarantinedMessage";
      readonly id: MessageId;
      readonly mailbox: MailboxThreadMailbox;
      readonly reason:
        | "spam"
        | "dmarc"
        | "virus"
        | "virus_unscanned"
        | "verdict_missing"
        | "phishing"
        | "fraud"
        | "prompt_injection";
      readonly source: "receipt" | "classifier";
      readonly heldAt: string;
    };
export const MailboxNeedsYouItem = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Struct({
      type: Schema.Literal("heldAction"),
      actionType: Schema.Union([
        Schema.Literal("sendMessage"),
        Schema.Literal("reply"),
        Schema.Literal("updateDraft"),
        Schema.Literal("createNote"),
        Schema.Literal("assignThread"),
        Schema.Literal("changeThreadState"),
        Schema.Literal("call"),
        Schema.Literal("extensionRequest"),
        Schema.Literal("toolCall"),
        Schema.Literal("handoff"),
      ]),
      decision: PolicyDecision,
      tool: Schema.Union([MailboxToolCall, Schema.Null]),
      intent: Schema.Union([MailboxSendSnapshot, Schema.Null]),
      id: MailboxActionId,
      mailbox: MailboxThreadMailbox,
      threadId: Schema.Union([MailboxThreadId, Schema.Null]),
      draftId: Schema.Union([MailboxDraftId, Schema.Null]),
      proposedBy: Schema.Struct({
        kind: Schema.Union([
          Schema.Literal("user"),
          Schema.Literal("apiKey"),
          Schema.Literal("extension"),
          Schema.Literal("externalAgent"),
          Schema.Literal("samvaAgent"),
          Schema.Literal("system"),
        ]),
        id: Schema.String,
        displayName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      source: Schema.Union([
        Schema.Literal("humanUi"),
        Schema.Literal("externalApi"),
        Schema.Literal("aiSdkTool"),
        Schema.Literal("extension"),
        Schema.Literal("externalAgent"),
        Schema.Literal("samvaManagedAgent"),
        Schema.Literal("system"),
      ]),
      alwaysAllow: Schema.Union([MailboxAlwaysAllow, Schema.Null]),
      createdAt: Schema.String,
    }),
    Schema.Struct({
      type: Schema.Literal("quarantinedMessage"),
      id: MessageId,
      mailbox: MailboxThreadMailbox,
      reason: Schema.Union([
        Schema.Literal("spam"),
        Schema.Literal("dmarc"),
        Schema.Literal("virus"),
        Schema.Literal("virus_unscanned"),
        Schema.Literal("verdict_missing"),
        Schema.Literal("phishing"),
        Schema.Literal("fraud"),
        Schema.Literal("prompt_injection"),
      ]),
      source: Schema.Union([Schema.Literal("receipt"), Schema.Literal("classifier")]),
      heldAt: Schema.String,
    }),
  ]).annotate({ identifier: "MailboxNeedsYouItem" }))();
export type EditedMailboxSend = { readonly draft: MailboxDraft; readonly send: MailboxSendReceipt };
export const EditedMailboxSend = /* @__PURE__ */ (() =>
  Schema.Struct({ draft: MailboxDraft, send: MailboxSendReceipt }).annotate({
    identifier: "EditedMailboxSend",
  }))();
export type MailboxInviteList = { readonly items: globalThis.ReadonlyArray<MailboxInviteListItem> };
export const MailboxInviteList = /* @__PURE__ */ (() =>
  Schema.Struct({ items: Schema.Array(MailboxInviteListItem) }).annotate({
    identifier: "MailboxInviteList",
  }))();
export type MailboxMessage = MailboxEmailMessage | MailboxChatMessage;
export const MailboxMessage = /* @__PURE__ */ (() =>
  Schema.Union([MailboxEmailMessage, MailboxChatMessage]).annotate({
    identifier: "MailboxMessage",
  }))();
export type MailboxAction = MailboxSendAction | MailboxNonSendAction;
export const MailboxAction = /* @__PURE__ */ (() =>
  Schema.Union([MailboxSendAction, MailboxNonSendAction]).annotate({
    identifier: "MailboxAction",
  }))();
export type MailboxPendingAction = MailboxSendAction | MailboxNonSendAction;
export const MailboxPendingAction = /* @__PURE__ */ (() =>
  Schema.Union([MailboxSendAction, MailboxNonSendAction]).annotate({
    identifier: "MailboxPendingAction",
  }))();
export type MailboxNeedsYou = {
  readonly items: globalThis.ReadonlyArray<MailboxNeedsYouItem>;
  readonly nextCursor: string | null;
  readonly counts: {
    readonly heldActions: number;
    readonly quarantinedMessages: number;
    readonly total: number;
  };
};
export const MailboxNeedsYou = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(MailboxNeedsYouItem),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
    counts: Schema.Struct({
      heldActions: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
            expected: "a value greater than or equal to -9007199254740991",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(9007199254740991).annotate({
            expected: "a value less than or equal to 9007199254740991",
          }),
        ),
      quarantinedMessages: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
            expected: "a value greater than or equal to -9007199254740991",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(9007199254740991).annotate({
            expected: "a value less than or equal to 9007199254740991",
          }),
        ),
      total: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
            expected: "a value greater than or equal to -9007199254740991",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(9007199254740991).annotate({
            expected: "a value less than or equal to 9007199254740991",
          }),
        ),
    }).annotate({
      description: "All items this caller may decide, independent of the current page.",
    }),
  }).annotate({ identifier: "MailboxNeedsYou" }))();
export type MailboxThreadContentPage = {
  readonly items: globalThis.ReadonlyArray<MailboxMessage>;
  readonly nextCursor: string | null;
};
export const MailboxThreadContentPage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(MailboxMessage),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "MailboxThreadContentPage" }))();
export type MailboxActionPage = {
  readonly items: globalThis.ReadonlyArray<MailboxAction>;
  readonly nextCursor: string | null;
};
export const MailboxActionPage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(MailboxAction),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "MailboxActionPage" }))();
export type MailboxThreadReader = {
  readonly detail: MailboxThread;
  readonly messages: MailboxThreadContentPage;
  readonly notes: MailboxNotePage;
  readonly actions: MailboxActionPage;
};
export const MailboxThreadReader = /* @__PURE__ */ (() =>
  Schema.Struct({
    detail: MailboxThread,
    messages: MailboxThreadContentPage,
    notes: MailboxNotePage,
    actions: MailboxActionPage,
  }).annotate({ identifier: "MailboxThreadReader" }))();
export type MailboxesListQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
  readonly after?: string;
  readonly before?: string;
  readonly namespaceId?: NamespaceId;
};
export const MailboxesListQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.annotate({ description: "Items per page: 20 by default, at most 100." })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          )
          .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        Schema.Null,
      ]),
    ),
    cursor: Schema.optionalKey(Schema.String),
    after: Schema.optionalKey(Schema.String),
    before: Schema.optionalKey(Schema.String),
    namespaceId: Schema.optionalKey(NamespaceId),
  }))();
export type MailboxesList200 = MailboxPage;
export const MailboxesList200 = MailboxPage;
export type MailboxesList400 = MalformedRequestError;
export const MailboxesList400 = MalformedRequestError;
export type MailboxesList401 = UnauthorizedError;
export const MailboxesList401 = UnauthorizedError;
export type MailboxesList403 = ForbiddenError;
export const MailboxesList403 = ForbiddenError;
export type MailboxesList422 = ValidationError;
export const MailboxesList422 = ValidationError;
export type MailboxesList500 = InternalError;
export const MailboxesList500 = InternalError;
export type MailboxesList504 = GatewayTimeoutError;
export const MailboxesList504 = GatewayTimeoutError;
export type MailboxesCreateHeaders = { readonly "idempotency-key"?: string };
export const MailboxesCreateHeaders = /* @__PURE__ */ (() =>
  Schema.Struct({
    "idempotency-key": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Optional key that makes mailbox creation idempotent for the calling key or member. The same key and body return the original mailbox in its current state. A different body with the same key returns 409. Keep the key after a lost response; it remains bound for the mailbox's lifetime.",
      }).check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]{1,255}$")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]{1,255}$",
        }),
      ),
    ),
  }))();
export type MailboxesCreateRequestJson = {
  readonly namespaceId?: NamespaceId | null;
  readonly endpoint: CreateMailboxEndpointPayload;
  readonly name: string;
  readonly slug?: string | null;
  readonly metadata?: MailboxMetadata | null;
};
export const MailboxesCreateRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    namespaceId: Schema.optionalKey(Schema.Union([NamespaceId, Schema.Null])),
    endpoint: CreateMailboxEndpointPayload,
    name: Schema.String.check(
      Schema.isMaxCodePoints(120).annotate({ expected: "a string with at most 120 code points" }),
    ).check(Schema.isMaxLength(120).annotate({ expected: "a value with a length of at most 120" })),
    slug: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    metadata: Schema.optionalKey(Schema.Union([MailboxMetadata, Schema.Null])),
  }))();
export type MailboxesCreate201 = Mailbox;
export const MailboxesCreate201 = Mailbox;
export type MailboxesCreate400 = MalformedRequestError;
export const MailboxesCreate400 = MalformedRequestError;
export type MailboxesCreate401 = UnauthorizedError;
export const MailboxesCreate401 = UnauthorizedError;
export type MailboxesCreate402 = PaymentRequiredError;
export const MailboxesCreate402 = PaymentRequiredError;
export type MailboxesCreate403 = FlagDisabledError | ForbiddenError;
export const MailboxesCreate403 = /* @__PURE__ */ (() =>
  Schema.Union([FlagDisabledError, ForbiddenError]))();
export type MailboxesCreate404 = ResourceNotFoundError;
export const MailboxesCreate404 = ResourceNotFoundError;
export type MailboxesCreate409 = ConflictError;
export const MailboxesCreate409 = ConflictError;
export type MailboxesCreate422 = ValidationError;
export const MailboxesCreate422 = ValidationError;
export type MailboxesCreate500 = InternalError;
export const MailboxesCreate500 = InternalError;
export type MailboxesCreate502 = BillingProviderError;
export const MailboxesCreate502 = BillingProviderError;
export type MailboxesCreate504 = GatewayTimeoutError;
export const MailboxesCreate504 = GatewayTimeoutError;
export type MailboxesGetPathParams = { readonly id: MailboxId };
export const MailboxesGetPathParams = /* @__PURE__ */ (() => Schema.Struct({ id: MailboxId }))();
export type MailboxesGet200 = Mailbox;
export const MailboxesGet200 = Mailbox;
export type MailboxesGet400 = MalformedRequestError;
export const MailboxesGet400 = MalformedRequestError;
export type MailboxesGet401 = UnauthorizedError;
export const MailboxesGet401 = UnauthorizedError;
export type MailboxesGet403 = ForbiddenError;
export const MailboxesGet403 = ForbiddenError;
export type MailboxesGet404 = ResourceNotFoundError;
export const MailboxesGet404 = ResourceNotFoundError;
export type MailboxesGet422 = ValidationError;
export const MailboxesGet422 = ValidationError;
export type MailboxesGet500 = InternalError;
export const MailboxesGet500 = InternalError;
export type MailboxesGet504 = GatewayTimeoutError;
export const MailboxesGet504 = GatewayTimeoutError;
export type MailboxesRemovePathParams = { readonly id: MailboxId };
export const MailboxesRemovePathParams = /* @__PURE__ */ (() => Schema.Struct({ id: MailboxId }))();
export type MailboxesRemove200 = SuccessResponse;
export const MailboxesRemove200 = SuccessResponse;
export type MailboxesRemove400 = MalformedRequestError;
export const MailboxesRemove400 = MalformedRequestError;
export type MailboxesRemove401 = UnauthorizedError;
export const MailboxesRemove401 = UnauthorizedError;
export type MailboxesRemove403 = ForbiddenError;
export const MailboxesRemove403 = ForbiddenError;
export type MailboxesRemove404 = ResourceNotFoundError;
export const MailboxesRemove404 = ResourceNotFoundError;
export type MailboxesRemove422 = ValidationError;
export const MailboxesRemove422 = ValidationError;
export type MailboxesRemove500 = InternalError;
export const MailboxesRemove500 = InternalError;
export type MailboxesRemove502 = BillingProviderError;
export const MailboxesRemove502 = BillingProviderError;
export type MailboxesRemove504 = GatewayTimeoutError;
export const MailboxesRemove504 = GatewayTimeoutError;
export type MailboxesUpdatePathParams = { readonly id: MailboxId };
export const MailboxesUpdatePathParams = /* @__PURE__ */ (() => Schema.Struct({ id: MailboxId }))();
export type MailboxesUpdateRequestJson = {
  readonly name?: string | null;
  readonly metadata?: MailboxMetadataPatch | null;
};
export const MailboxesUpdateRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        )
          .check(
            Schema.isMaxCodePoints(120).annotate({
              expected: "a string with at most 120 code points",
            }),
          )
          .check(
            Schema.isMaxLength(120).annotate({ expected: "a value with a length of at most 120" }),
          ),
        Schema.Null,
      ]),
    ),
    metadata: Schema.optionalKey(Schema.Union([MailboxMetadataPatch, Schema.Null])),
  }))();
export type MailboxesUpdate200 = Mailbox;
export const MailboxesUpdate200 = Mailbox;
export type MailboxesUpdate400 = MalformedRequestError;
export const MailboxesUpdate400 = MalformedRequestError;
export type MailboxesUpdate401 = UnauthorizedError;
export const MailboxesUpdate401 = UnauthorizedError;
export type MailboxesUpdate403 = ForbiddenError;
export const MailboxesUpdate403 = ForbiddenError;
export type MailboxesUpdate404 = ResourceNotFoundError;
export const MailboxesUpdate404 = ResourceNotFoundError;
export type MailboxesUpdate422 = ValidationError;
export const MailboxesUpdate422 = ValidationError;
export type MailboxesUpdate500 = InternalError;
export const MailboxesUpdate500 = InternalError;
export type MailboxesUpdate504 = GatewayTimeoutError;
export const MailboxesUpdate504 = GatewayTimeoutError;
export type MailboxesListActionsPathParams = { readonly id: MailboxId };
export const MailboxesListActionsPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId }))();
export type MailboxesListActionsQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
  readonly threadId?: MailboxThreadId;
  readonly state?:
    | "proposed"
    | "allowed"
    | "approvalRequired"
    | "policyDenied"
    | "approved"
    | "approvalDenied"
    | "executing"
    | "executed"
    | "failed"
    | "queued"
    | "accepted"
    | "completed"
    | "notSent"
    | "uncertain";
  readonly after?: string;
  readonly before?: string;
};
export const MailboxesListActionsQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.annotate({ description: "Items per page: 20 by default, at most 100." })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          )
          .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        Schema.Null,
      ]),
    ),
    cursor: Schema.optionalKey(Schema.String),
    threadId: Schema.optionalKey(MailboxThreadId),
    state: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("proposed"),
        Schema.Literal("allowed"),
        Schema.Literal("approvalRequired"),
        Schema.Literal("policyDenied"),
        Schema.Literal("approved"),
        Schema.Literal("approvalDenied"),
        Schema.Literal("executing"),
        Schema.Literal("executed"),
        Schema.Literal("failed"),
        Schema.Literal("queued"),
        Schema.Literal("accepted"),
        Schema.Literal("completed"),
        Schema.Literal("notSent"),
        Schema.Literal("uncertain"),
      ]),
    ),
    after: Schema.optionalKey(Schema.String),
    before: Schema.optionalKey(Schema.String),
  }))();
export type MailboxesListActions200 = MailboxActionPage;
export const MailboxesListActions200 = MailboxActionPage;
export type MailboxesListActions400 = MalformedRequestError;
export const MailboxesListActions400 = MalformedRequestError;
export type MailboxesListActions401 = UnauthorizedError;
export const MailboxesListActions401 = UnauthorizedError;
export type MailboxesListActions403 = ForbiddenError;
export const MailboxesListActions403 = ForbiddenError;
export type MailboxesListActions404 = ResourceNotFoundError;
export const MailboxesListActions404 = ResourceNotFoundError;
export type MailboxesListActions422 = ValidationError;
export const MailboxesListActions422 = ValidationError;
export type MailboxesListActions500 = InternalError;
export const MailboxesListActions500 = InternalError;
export type MailboxesListActions504 = GatewayTimeoutError;
export const MailboxesListActions504 = GatewayTimeoutError;
export type MailboxesGetActionPathParams = {
  readonly id: MailboxId;
  readonly actionId: MailboxActionId;
};
export const MailboxesGetActionPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, actionId: MailboxActionId }))();
export type MailboxesGetAction200 = MailboxAction;
export const MailboxesGetAction200 = MailboxAction;
export type MailboxesGetAction400 = MalformedRequestError;
export const MailboxesGetAction400 = MalformedRequestError;
export type MailboxesGetAction401 = UnauthorizedError;
export const MailboxesGetAction401 = UnauthorizedError;
export type MailboxesGetAction403 = ForbiddenError;
export const MailboxesGetAction403 = ForbiddenError;
export type MailboxesGetAction404 = ResourceNotFoundError;
export const MailboxesGetAction404 = ResourceNotFoundError;
export type MailboxesGetAction422 = ValidationError;
export const MailboxesGetAction422 = ValidationError;
export type MailboxesGetAction500 = InternalError;
export const MailboxesGetAction500 = InternalError;
export type MailboxesGetAction504 = GatewayTimeoutError;
export const MailboxesGetAction504 = GatewayTimeoutError;
export type MailboxesApproveActionPathParams = {
  readonly id: MailboxId;
  readonly actionId: MailboxActionId;
};
export const MailboxesApproveActionPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, actionId: MailboxActionId }))();
export type MailboxesApproveActionRequestJson = {
  readonly reviewRound: PolicyReviewRound;
  readonly always?: boolean | null;
  readonly acknowledgedMessageId?: MessageId | null;
  readonly edits?: {
    readonly text?: string | null;
    readonly html?: string | null;
    readonly replaceBody?: boolean | null;
  } | null;
};
export const MailboxesApproveActionRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    reviewRound: PolicyReviewRound,
    always: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    acknowledgedMessageId: Schema.optionalKey(
      Schema.Union([MessageId, Schema.Null]).annotate({
        description:
          "The newest message in the conversation you read. Required to approve a reply when someone on your team has answered the conversation since it was proposed.",
      }),
    ),
    edits: Schema.optionalKey(
      Schema.Union([
        Schema.Struct({
          text: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          html: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          replaceBody: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                "Replace a designed email's whole body. Without it, editing an email whose HTML holds a layout is refused, because the edit would lose the layout.",
            }),
          ),
        }),
        Schema.Null,
      ]),
    ),
  }))();
export type MailboxesApproveAction200 = MailboxAction;
export const MailboxesApproveAction200 = MailboxAction;
export type MailboxesApproveAction202 = MailboxPendingAction;
export const MailboxesApproveAction202 = MailboxPendingAction;
export type MailboxesApproveAction400 = MalformedRequestError;
export const MailboxesApproveAction400 = MalformedRequestError;
export type MailboxesApproveAction401 = UnauthorizedError;
export const MailboxesApproveAction401 = UnauthorizedError;
export type MailboxesApproveAction402 = PaymentRequiredError;
export const MailboxesApproveAction402 = PaymentRequiredError;
export type MailboxesApproveAction403 =
  | MailboxSendRefusedError
  | OnboardingReviewRequiredError
  | ForbiddenError
  | FlagDisabledError;
export const MailboxesApproveAction403 = /* @__PURE__ */ (() =>
  Schema.Union([
    MailboxSendRefusedError,
    OnboardingReviewRequiredError,
    ForbiddenError,
    FlagDisabledError,
  ]))();
export type MailboxesApproveAction404 = ResourceNotFoundError;
export const MailboxesApproveAction404 = ResourceNotFoundError;
export type MailboxesApproveAction409 = MailboxSendConflictError | ConflictError;
export const MailboxesApproveAction409 = /* @__PURE__ */ (() =>
  Schema.Union([MailboxSendConflictError, ConflictError]))();
export type MailboxesApproveAction422 = WhatsAppServiceWindowClosedError | ValidationError;
export const MailboxesApproveAction422 = /* @__PURE__ */ (() =>
  Schema.Union([WhatsAppServiceWindowClosedError, ValidationError]))();
export type MailboxesApproveAction429 = RateLimitedError;
export const MailboxesApproveAction429 = RateLimitedError;
export type MailboxesApproveAction500 = InternalError;
export const MailboxesApproveAction500 = InternalError;
export type MailboxesApproveAction502 = BillingProviderError;
export const MailboxesApproveAction502 = BillingProviderError;
export type MailboxesApproveAction503 = SenderNotReadyError;
export const MailboxesApproveAction503 = SenderNotReadyError;
export type MailboxesApproveAction504 = GatewayTimeoutError;
export const MailboxesApproveAction504 = GatewayTimeoutError;
export type MailboxesCancelActionPathParams = {
  readonly id: MailboxId;
  readonly actionId: MailboxActionId;
};
export const MailboxesCancelActionPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, actionId: MailboxActionId }))();
export type MailboxesCancelAction200 = MailboxSendReceipt;
export const MailboxesCancelAction200 = MailboxSendReceipt;
export type MailboxesCancelAction202 = MailboxPendingSendReceipt;
export const MailboxesCancelAction202 = MailboxPendingSendReceipt;
export type MailboxesCancelAction400 = MalformedRequestError;
export const MailboxesCancelAction400 = MalformedRequestError;
export type MailboxesCancelAction401 = UnauthorizedError;
export const MailboxesCancelAction401 = UnauthorizedError;
export type MailboxesCancelAction402 = PaymentRequiredError;
export const MailboxesCancelAction402 = PaymentRequiredError;
export type MailboxesCancelAction403 =
  | MailboxSendRefusedError
  | OnboardingReviewRequiredError
  | ForbiddenError;
export const MailboxesCancelAction403 = /* @__PURE__ */ (() =>
  Schema.Union([MailboxSendRefusedError, OnboardingReviewRequiredError, ForbiddenError]))();
export type MailboxesCancelAction404 = ResourceNotFoundError;
export const MailboxesCancelAction404 = ResourceNotFoundError;
export type MailboxesCancelAction409 = MailboxSendConflictError | ConflictError;
export const MailboxesCancelAction409 = /* @__PURE__ */ (() =>
  Schema.Union([MailboxSendConflictError, ConflictError]))();
export type MailboxesCancelAction422 = WhatsAppServiceWindowClosedError | ValidationError;
export const MailboxesCancelAction422 = /* @__PURE__ */ (() =>
  Schema.Union([WhatsAppServiceWindowClosedError, ValidationError]))();
export type MailboxesCancelAction429 = RateLimitedError;
export const MailboxesCancelAction429 = RateLimitedError;
export type MailboxesCancelAction500 = InternalError;
export const MailboxesCancelAction500 = InternalError;
export type MailboxesCancelAction502 = BillingProviderError;
export const MailboxesCancelAction502 = BillingProviderError;
export type MailboxesCancelAction503 = SenderNotReadyError;
export const MailboxesCancelAction503 = SenderNotReadyError;
export type MailboxesCancelAction504 = GatewayTimeoutError;
export const MailboxesCancelAction504 = GatewayTimeoutError;
export type MailboxesDenyActionPathParams = {
  readonly id: MailboxId;
  readonly actionId: MailboxActionId;
};
export const MailboxesDenyActionPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, actionId: MailboxActionId }))();
export type MailboxesDenyActionRequestJson = {
  readonly reviewRound: PolicyReviewRound;
  readonly reason: string;
};
export const MailboxesDenyActionRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({ reviewRound: PolicyReviewRound, reason: Schema.String }))();
export type MailboxesDenyAction200 = MailboxAction;
export const MailboxesDenyAction200 = MailboxAction;
export type MailboxesDenyAction400 = MalformedRequestError;
export const MailboxesDenyAction400 = MalformedRequestError;
export type MailboxesDenyAction401 = UnauthorizedError;
export const MailboxesDenyAction401 = UnauthorizedError;
export type MailboxesDenyAction403 = ForbiddenError;
export const MailboxesDenyAction403 = ForbiddenError;
export type MailboxesDenyAction404 = ResourceNotFoundError;
export const MailboxesDenyAction404 = ResourceNotFoundError;
export type MailboxesDenyAction409 = ConflictError | MailboxSendConflictError;
export const MailboxesDenyAction409 = /* @__PURE__ */ (() =>
  Schema.Union([ConflictError, MailboxSendConflictError]))();
export type MailboxesDenyAction422 = ValidationError;
export const MailboxesDenyAction422 = ValidationError;
export type MailboxesDenyAction500 = InternalError;
export const MailboxesDenyAction500 = InternalError;
export type MailboxesDenyAction504 = GatewayTimeoutError;
export const MailboxesDenyAction504 = GatewayTimeoutError;
export type MailboxesRetryActionPathParams = {
  readonly id: MailboxId;
  readonly actionId: MailboxActionId;
};
export const MailboxesRetryActionPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, actionId: MailboxActionId }))();
export type MailboxesRetryAction200 = MailboxSendReceipt;
export const MailboxesRetryAction200 = MailboxSendReceipt;
export type MailboxesRetryAction202 = MailboxPendingSendReceipt;
export const MailboxesRetryAction202 = MailboxPendingSendReceipt;
export type MailboxesRetryAction400 = MalformedRequestError;
export const MailboxesRetryAction400 = MalformedRequestError;
export type MailboxesRetryAction401 = UnauthorizedError;
export const MailboxesRetryAction401 = UnauthorizedError;
export type MailboxesRetryAction402 = PaymentRequiredError;
export const MailboxesRetryAction402 = PaymentRequiredError;
export type MailboxesRetryAction403 =
  | MailboxSendRefusedError
  | OnboardingReviewRequiredError
  | ForbiddenError
  | FlagDisabledError;
export const MailboxesRetryAction403 = /* @__PURE__ */ (() =>
  Schema.Union([
    MailboxSendRefusedError,
    OnboardingReviewRequiredError,
    ForbiddenError,
    FlagDisabledError,
  ]))();
export type MailboxesRetryAction404 = ResourceNotFoundError;
export const MailboxesRetryAction404 = ResourceNotFoundError;
export type MailboxesRetryAction409 = MailboxSendConflictError | ConflictError;
export const MailboxesRetryAction409 = /* @__PURE__ */ (() =>
  Schema.Union([MailboxSendConflictError, ConflictError]))();
export type MailboxesRetryAction422 = WhatsAppServiceWindowClosedError | ValidationError;
export const MailboxesRetryAction422 = /* @__PURE__ */ (() =>
  Schema.Union([WhatsAppServiceWindowClosedError, ValidationError]))();
export type MailboxesRetryAction429 = RateLimitedError;
export const MailboxesRetryAction429 = RateLimitedError;
export type MailboxesRetryAction500 = InternalError;
export const MailboxesRetryAction500 = InternalError;
export type MailboxesRetryAction502 = BillingProviderError;
export const MailboxesRetryAction502 = BillingProviderError;
export type MailboxesRetryAction503 = SenderNotReadyError;
export const MailboxesRetryAction503 = SenderNotReadyError;
export type MailboxesRetryAction504 = GatewayTimeoutError;
export const MailboxesRetryAction504 = GatewayTimeoutError;
export type MailboxesPreviewSendReviewPathParams = {
  readonly id: MailboxId;
  readonly actionId: MailboxActionId;
};
export const MailboxesPreviewSendReviewPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, actionId: MailboxActionId }))();
export type MailboxesPreviewSendReview200 = MailboxReviewPreview;
export const MailboxesPreviewSendReview200 = MailboxReviewPreview;
export type MailboxesPreviewSendReview400 = MalformedRequestError;
export const MailboxesPreviewSendReview400 = MalformedRequestError;
export type MailboxesPreviewSendReview401 = UnauthorizedError;
export const MailboxesPreviewSendReview401 = UnauthorizedError;
export type MailboxesPreviewSendReview403 = ForbiddenError;
export const MailboxesPreviewSendReview403 = ForbiddenError;
export type MailboxesPreviewSendReview404 = ResourceNotFoundError;
export const MailboxesPreviewSendReview404 = ResourceNotFoundError;
export type MailboxesPreviewSendReview409 = ConflictError;
export const MailboxesPreviewSendReview409 = ConflictError;
export type MailboxesPreviewSendReview422 = ValidationError;
export const MailboxesPreviewSendReview422 = ValidationError;
export type MailboxesPreviewSendReview500 = InternalError;
export const MailboxesPreviewSendReview500 = InternalError;
export type MailboxesPreviewSendReview504 = GatewayTimeoutError;
export const MailboxesPreviewSendReview504 = GatewayTimeoutError;
export type MailboxesRequestSendReviewPathParams = {
  readonly id: MailboxId;
  readonly actionId: MailboxActionId;
};
export const MailboxesRequestSendReviewPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, actionId: MailboxActionId }))();
export type MailboxesRequestSendReviewRequestJson = { readonly version: string };
export const MailboxesRequestSendReviewRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    version: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{64}$",
      }),
    ),
  }))();
export type MailboxesRequestSendReview200 = MailboxSendReceipt;
export const MailboxesRequestSendReview200 = MailboxSendReceipt;
export type MailboxesRequestSendReview400 = MalformedRequestError;
export const MailboxesRequestSendReview400 = MalformedRequestError;
export type MailboxesRequestSendReview401 = UnauthorizedError;
export const MailboxesRequestSendReview401 = UnauthorizedError;
export type MailboxesRequestSendReview403 = ForbiddenError;
export const MailboxesRequestSendReview403 = ForbiddenError;
export type MailboxesRequestSendReview404 = ResourceNotFoundError;
export const MailboxesRequestSendReview404 = ResourceNotFoundError;
export type MailboxesRequestSendReview409 = ConflictError;
export const MailboxesRequestSendReview409 = ConflictError;
export type MailboxesRequestSendReview422 = ValidationError;
export const MailboxesRequestSendReview422 = ValidationError;
export type MailboxesRequestSendReview500 = InternalError;
export const MailboxesRequestSendReview500 = InternalError;
export type MailboxesRequestSendReview504 = GatewayTimeoutError;
export const MailboxesRequestSendReview504 = GatewayTimeoutError;
export type MailboxesDismissStoppedSendPathParams = {
  readonly id: MailboxId;
  readonly actionId: MailboxActionId;
};
export const MailboxesDismissStoppedSendPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, actionId: MailboxActionId }))();
export type MailboxesDismissStoppedSend200 = MailboxSendReceipt;
export const MailboxesDismissStoppedSend200 = MailboxSendReceipt;
export type MailboxesDismissStoppedSend400 = MalformedRequestError;
export const MailboxesDismissStoppedSend400 = MalformedRequestError;
export type MailboxesDismissStoppedSend401 = UnauthorizedError;
export const MailboxesDismissStoppedSend401 = UnauthorizedError;
export type MailboxesDismissStoppedSend403 = ForbiddenError;
export const MailboxesDismissStoppedSend403 = ForbiddenError;
export type MailboxesDismissStoppedSend404 = ResourceNotFoundError;
export const MailboxesDismissStoppedSend404 = ResourceNotFoundError;
export type MailboxesDismissStoppedSend409 = ConflictError;
export const MailboxesDismissStoppedSend409 = ConflictError;
export type MailboxesDismissStoppedSend422 = ValidationError;
export const MailboxesDismissStoppedSend422 = ValidationError;
export type MailboxesDismissStoppedSend500 = InternalError;
export const MailboxesDismissStoppedSend500 = InternalError;
export type MailboxesDismissStoppedSend504 = GatewayTimeoutError;
export const MailboxesDismissStoppedSend504 = GatewayTimeoutError;
export type MailboxesEditStoppedSendPathParams = {
  readonly id: MailboxId;
  readonly actionId: MailboxActionId;
};
export const MailboxesEditStoppedSendPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, actionId: MailboxActionId }))();
export type MailboxesEditStoppedSend200 = EditedMailboxSend;
export const MailboxesEditStoppedSend200 = EditedMailboxSend;
export type MailboxesEditStoppedSend400 = MalformedRequestError;
export const MailboxesEditStoppedSend400 = MalformedRequestError;
export type MailboxesEditStoppedSend401 = UnauthorizedError;
export const MailboxesEditStoppedSend401 = UnauthorizedError;
export type MailboxesEditStoppedSend403 = ForbiddenError;
export const MailboxesEditStoppedSend403 = ForbiddenError;
export type MailboxesEditStoppedSend404 = ResourceNotFoundError;
export const MailboxesEditStoppedSend404 = ResourceNotFoundError;
export type MailboxesEditStoppedSend409 = ConflictError;
export const MailboxesEditStoppedSend409 = ConflictError;
export type MailboxesEditStoppedSend422 = ValidationError;
export const MailboxesEditStoppedSend422 = ValidationError;
export type MailboxesEditStoppedSend500 = InternalError;
export const MailboxesEditStoppedSend500 = InternalError;
export type MailboxesEditStoppedSend504 = GatewayTimeoutError;
export const MailboxesEditStoppedSend504 = GatewayTimeoutError;
export type MailboxesWithdrawSendReviewPathParams = {
  readonly id: MailboxId;
  readonly actionId: MailboxActionId;
};
export const MailboxesWithdrawSendReviewPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, actionId: MailboxActionId }))();
export type MailboxesWithdrawSendReview200 = MailboxSendReceipt;
export const MailboxesWithdrawSendReview200 = MailboxSendReceipt;
export type MailboxesWithdrawSendReview400 = MalformedRequestError;
export const MailboxesWithdrawSendReview400 = MalformedRequestError;
export type MailboxesWithdrawSendReview401 = UnauthorizedError;
export const MailboxesWithdrawSendReview401 = UnauthorizedError;
export type MailboxesWithdrawSendReview403 = ForbiddenError;
export const MailboxesWithdrawSendReview403 = ForbiddenError;
export type MailboxesWithdrawSendReview404 = ResourceNotFoundError;
export const MailboxesWithdrawSendReview404 = ResourceNotFoundError;
export type MailboxesWithdrawSendReview409 = ConflictError;
export const MailboxesWithdrawSendReview409 = ConflictError;
export type MailboxesWithdrawSendReview422 = ValidationError;
export const MailboxesWithdrawSendReview422 = ValidationError;
export type MailboxesWithdrawSendReview500 = InternalError;
export const MailboxesWithdrawSendReview500 = InternalError;
export type MailboxesWithdrawSendReview504 = GatewayTimeoutError;
export const MailboxesWithdrawSendReview504 = GatewayTimeoutError;
export type MailboxesListAddressesPathParams = { readonly id: MailboxId };
export const MailboxesListAddressesPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId }))();
export type MailboxesListAddressesQuery = {
  readonly recipient?: string | globalThis.ReadonlyArray<string>;
};
export const MailboxesListAddressesQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    recipient: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
  }))();
export type MailboxesListAddresses200 = globalThis.ReadonlyArray<string>;
export const MailboxesListAddresses200 = /* @__PURE__ */ (() => Schema.Array(Schema.String))();
export type MailboxesListAddresses400 = MalformedRequestError;
export const MailboxesListAddresses400 = MalformedRequestError;
export type MailboxesListAddresses401 = UnauthorizedError;
export const MailboxesListAddresses401 = UnauthorizedError;
export type MailboxesListAddresses403 = ForbiddenError;
export const MailboxesListAddresses403 = ForbiddenError;
export type MailboxesListAddresses404 = ResourceNotFoundError;
export const MailboxesListAddresses404 = ResourceNotFoundError;
export type MailboxesListAddresses422 = ValidationError;
export const MailboxesListAddresses422 = ValidationError;
export type MailboxesListAddresses500 = InternalError;
export const MailboxesListAddresses500 = InternalError;
export type MailboxesListAddresses504 = GatewayTimeoutError;
export const MailboxesListAddresses504 = GatewayTimeoutError;
export type MailboxesGetAgentActivityPathParams = { readonly id: MailboxId };
export const MailboxesGetAgentActivityPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId }))();
export type MailboxesGetAgentActivityQuery = { readonly after?: string; readonly before?: string };
export const MailboxesGetAgentActivityQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    after: Schema.optionalKey(Schema.String),
    before: Schema.optionalKey(Schema.String),
  }))();
export type MailboxesGetAgentActivity200 = MailboxAgentActivity;
export const MailboxesGetAgentActivity200 = MailboxAgentActivity;
export type MailboxesGetAgentActivity400 = MalformedRequestError;
export const MailboxesGetAgentActivity400 = MalformedRequestError;
export type MailboxesGetAgentActivity401 = UnauthorizedError;
export const MailboxesGetAgentActivity401 = UnauthorizedError;
export type MailboxesGetAgentActivity403 = ForbiddenError;
export const MailboxesGetAgentActivity403 = ForbiddenError;
export type MailboxesGetAgentActivity404 = ResourceNotFoundError;
export const MailboxesGetAgentActivity404 = ResourceNotFoundError;
export type MailboxesGetAgentActivity422 = ValidationError;
export const MailboxesGetAgentActivity422 = ValidationError;
export type MailboxesGetAgentActivity500 = InternalError;
export const MailboxesGetAgentActivity500 = InternalError;
export type MailboxesGetAgentActivity504 = GatewayTimeoutError;
export const MailboxesGetAgentActivity504 = GatewayTimeoutError;
export type MailboxesListAutomatedSendsPathParams = { readonly id: MailboxId };
export const MailboxesListAutomatedSendsPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId }))();
export type MailboxesListAutomatedSendsQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
  readonly q?: string;
  readonly threadId?: MailboxThreadId;
  readonly from?: string;
  readonly to?: string;
  readonly status?:
    | "pending"
    | "scheduled"
    | "queued"
    | "processing"
    | "sent"
    | "delivered"
    | "read"
    | "failed"
    | "bounced"
    | "complained";
  readonly after?: string;
  readonly before?: string;
};
export const MailboxesListAutomatedSendsQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.annotate({ description: "Items per page: 20 by default, at most 100." })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          )
          .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        Schema.Null,
      ]),
    ),
    cursor: Schema.optionalKey(Schema.String),
    q: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Match words or word prefixes in the subject, the recipient address, and the sender address. Every word must match.",
      })
        .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
        .check(
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
          }),
        )
        .check(
          Schema.isMaxLength(200).annotate({ expected: "a value with a length of at most 200" }),
        ),
    ),
    threadId: Schema.optionalKey(MailboxThreadId),
    from: Schema.optionalKey(
      Schema.String.annotate({
        description: "Only entries sent from this exact address, compared case-insensitively.",
      })
        .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isMaxLength(320).annotate({ expected: "a value with a length of at most 320" }),
        ),
    ),
    to: Schema.optionalKey(
      Schema.String.annotate({
        description: "Only entries delivered to this exact recipient, compared case-insensitively.",
      })
        .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
        .check(
          Schema.isMaxCodePoints(320).annotate({
            expected: "a string with at most 320 code points",
          }),
        )
        .check(
          Schema.isMaxLength(320).annotate({ expected: "a value with a length of at most 320" }),
        ),
    ),
    status: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("pending"),
        Schema.Literal("scheduled"),
        Schema.Literal("queued"),
        Schema.Literal("processing"),
        Schema.Literal("sent"),
        Schema.Literal("delivered"),
        Schema.Literal("read"),
        Schema.Literal("failed"),
        Schema.Literal("bounced"),
        Schema.Literal("complained"),
      ]).annotate({ description: "Only entries whose delivery has this status." }),
    ),
    after: Schema.optionalKey(Schema.String),
    before: Schema.optionalKey(Schema.String),
  }))();
export type MailboxesListAutomatedSends200 = MailboxAutomatedSendPage;
export const MailboxesListAutomatedSends200 = MailboxAutomatedSendPage;
export type MailboxesListAutomatedSends400 = MalformedRequestError;
export const MailboxesListAutomatedSends400 = MalformedRequestError;
export type MailboxesListAutomatedSends401 = UnauthorizedError;
export const MailboxesListAutomatedSends401 = UnauthorizedError;
export type MailboxesListAutomatedSends403 = ForbiddenError;
export const MailboxesListAutomatedSends403 = ForbiddenError;
export type MailboxesListAutomatedSends404 = ResourceNotFoundError;
export const MailboxesListAutomatedSends404 = ResourceNotFoundError;
export type MailboxesListAutomatedSends422 = ValidationError;
export const MailboxesListAutomatedSends422 = ValidationError;
export type MailboxesListAutomatedSends500 = InternalError;
export const MailboxesListAutomatedSends500 = InternalError;
export type MailboxesListAutomatedSends504 = GatewayTimeoutError;
export const MailboxesListAutomatedSends504 = GatewayTimeoutError;
export type MailboxesGetAutomatedSendPathParams = {
  readonly id: MailboxId;
  readonly automatedSendId: MailboxAutomatedSendId;
};
export const MailboxesGetAutomatedSendPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, automatedSendId: MailboxAutomatedSendId }))();
export type MailboxesGetAutomatedSend200 = MailboxAutomatedSendContent;
export const MailboxesGetAutomatedSend200 = MailboxAutomatedSendContent;
export type MailboxesGetAutomatedSend400 = MalformedRequestError;
export const MailboxesGetAutomatedSend400 = MalformedRequestError;
export type MailboxesGetAutomatedSend401 = UnauthorizedError;
export const MailboxesGetAutomatedSend401 = UnauthorizedError;
export type MailboxesGetAutomatedSend403 = ForbiddenError;
export const MailboxesGetAutomatedSend403 = ForbiddenError;
export type MailboxesGetAutomatedSend404 = ResourceNotFoundError;
export const MailboxesGetAutomatedSend404 = ResourceNotFoundError;
export type MailboxesGetAutomatedSend422 = ValidationError;
export const MailboxesGetAutomatedSend422 = ValidationError;
export type MailboxesGetAutomatedSend500 = InternalError;
export const MailboxesGetAutomatedSend500 = InternalError;
export type MailboxesGetAutomatedSend504 = GatewayTimeoutError;
export const MailboxesGetAutomatedSend504 = GatewayTimeoutError;
export type MailboxesWriteDraftPathParams = { readonly id: MailboxId };
export const MailboxesWriteDraftPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId }))();
export type MailboxesWriteDraftRequestJson = {
  readonly instruction: string;
  readonly subject?: string | null;
};
export const MailboxesWriteDraftRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    instruction: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(4000).annotate({
          expected: "a string with at most 4000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate({
          expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
        }),
      )
      .check(
        Schema.isMaxLength(4000).annotate({ expected: "a value with a length of at most 4000" }),
      ),
    subject: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMaxCodePoints(998).annotate({
            expected: "a string with at most 998 code points",
          }),
        ).check(
          Schema.isMaxLength(998).annotate({ expected: "a value with a length of at most 998" }),
        ),
        Schema.Null,
      ]),
    ),
  }))();
export type MailboxesWriteDraft200 = MailboxDraftWriting;
export const MailboxesWriteDraft200 = MailboxDraftWriting;
export type MailboxesWriteDraft400 = MalformedRequestError;
export const MailboxesWriteDraft400 = MalformedRequestError;
export type MailboxesWriteDraft401 = UnauthorizedError;
export const MailboxesWriteDraft401 = UnauthorizedError;
export type MailboxesWriteDraft403 = ForbiddenError;
export const MailboxesWriteDraft403 = ForbiddenError;
export type MailboxesWriteDraft404 = ResourceNotFoundError;
export const MailboxesWriteDraft404 = ResourceNotFoundError;
export type MailboxesWriteDraft409 = ConflictError;
export const MailboxesWriteDraft409 = ConflictError;
export type MailboxesWriteDraft422 = ValidationError;
export const MailboxesWriteDraft422 = ValidationError;
export type MailboxesWriteDraft500 = InternalError;
export const MailboxesWriteDraft500 = InternalError;
export type MailboxesWriteDraft504 = GatewayTimeoutError;
export const MailboxesWriteDraft504 = GatewayTimeoutError;
export type MailboxesListDraftsPathParams = { readonly id: MailboxId };
export const MailboxesListDraftsPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId }))();
export type MailboxesListDraftsQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
  readonly threadId?: MailboxThreadId;
};
export const MailboxesListDraftsQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.annotate({ description: "Items per page: 20 by default, at most 100." })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          )
          .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        Schema.Null,
      ]),
    ),
    cursor: Schema.optionalKey(Schema.String),
    threadId: Schema.optionalKey(MailboxThreadId),
  }))();
export type MailboxesListDrafts200 = MailboxDraftPage;
export const MailboxesListDrafts200 = MailboxDraftPage;
export type MailboxesListDrafts400 = MalformedRequestError;
export const MailboxesListDrafts400 = MalformedRequestError;
export type MailboxesListDrafts401 = UnauthorizedError;
export const MailboxesListDrafts401 = UnauthorizedError;
export type MailboxesListDrafts403 = ForbiddenError;
export const MailboxesListDrafts403 = ForbiddenError;
export type MailboxesListDrafts404 = ResourceNotFoundError;
export const MailboxesListDrafts404 = ResourceNotFoundError;
export type MailboxesListDrafts422 = ValidationError;
export const MailboxesListDrafts422 = ValidationError;
export type MailboxesListDrafts500 = InternalError;
export const MailboxesListDrafts500 = InternalError;
export type MailboxesListDrafts504 = GatewayTimeoutError;
export const MailboxesListDrafts504 = GatewayTimeoutError;
export type MailboxesCreateDraftPathParams = { readonly id: MailboxId };
export const MailboxesCreateDraftPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId }))();
export type MailboxesCreateDraftRequestJson =
  | CreateMailboxEmailDraftPayload
  | CreateMailboxChatDraftPayload;
export const MailboxesCreateDraftRequestJson = /* @__PURE__ */ (() =>
  Schema.Union([CreateMailboxEmailDraftPayload, CreateMailboxChatDraftPayload]))();
export type MailboxesCreateDraft201 = MailboxDraft;
export const MailboxesCreateDraft201 = MailboxDraft;
export type MailboxesCreateDraft400 = MalformedRequestError;
export const MailboxesCreateDraft400 = MalformedRequestError;
export type MailboxesCreateDraft401 = UnauthorizedError;
export const MailboxesCreateDraft401 = UnauthorizedError;
export type MailboxesCreateDraft403 = ForbiddenError;
export const MailboxesCreateDraft403 = ForbiddenError;
export type MailboxesCreateDraft404 = ResourceNotFoundError;
export const MailboxesCreateDraft404 = ResourceNotFoundError;
export type MailboxesCreateDraft409 = ConflictError;
export const MailboxesCreateDraft409 = ConflictError;
export type MailboxesCreateDraft422 = ValidationError;
export const MailboxesCreateDraft422 = ValidationError;
export type MailboxesCreateDraft500 = InternalError;
export const MailboxesCreateDraft500 = InternalError;
export type MailboxesCreateDraft504 = GatewayTimeoutError;
export const MailboxesCreateDraft504 = GatewayTimeoutError;
export type MailboxesGetDraftPathParams = {
  readonly id: MailboxId;
  readonly draftId: MailboxDraftId;
};
export const MailboxesGetDraftPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, draftId: MailboxDraftId }))();
export type MailboxesGetDraft200 = MailboxDraft;
export const MailboxesGetDraft200 = MailboxDraft;
export type MailboxesGetDraft400 = MalformedRequestError;
export const MailboxesGetDraft400 = MalformedRequestError;
export type MailboxesGetDraft401 = UnauthorizedError;
export const MailboxesGetDraft401 = UnauthorizedError;
export type MailboxesGetDraft403 = ForbiddenError;
export const MailboxesGetDraft403 = ForbiddenError;
export type MailboxesGetDraft404 = ResourceNotFoundError;
export const MailboxesGetDraft404 = ResourceNotFoundError;
export type MailboxesGetDraft422 = ValidationError;
export const MailboxesGetDraft422 = ValidationError;
export type MailboxesGetDraft500 = InternalError;
export const MailboxesGetDraft500 = InternalError;
export type MailboxesGetDraft504 = GatewayTimeoutError;
export const MailboxesGetDraft504 = GatewayTimeoutError;
export type MailboxesDeleteDraftPathParams = {
  readonly id: MailboxId;
  readonly draftId: MailboxDraftId;
};
export const MailboxesDeleteDraftPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, draftId: MailboxDraftId }))();
export type MailboxesDeleteDraft200 = SuccessResponse;
export const MailboxesDeleteDraft200 = SuccessResponse;
export type MailboxesDeleteDraft400 = MalformedRequestError;
export const MailboxesDeleteDraft400 = MalformedRequestError;
export type MailboxesDeleteDraft401 = UnauthorizedError;
export const MailboxesDeleteDraft401 = UnauthorizedError;
export type MailboxesDeleteDraft403 = ForbiddenError;
export const MailboxesDeleteDraft403 = ForbiddenError;
export type MailboxesDeleteDraft404 = ResourceNotFoundError;
export const MailboxesDeleteDraft404 = ResourceNotFoundError;
export type MailboxesDeleteDraft422 = ValidationError;
export const MailboxesDeleteDraft422 = ValidationError;
export type MailboxesDeleteDraft500 = InternalError;
export const MailboxesDeleteDraft500 = InternalError;
export type MailboxesDeleteDraft504 = GatewayTimeoutError;
export const MailboxesDeleteDraft504 = GatewayTimeoutError;
export type MailboxesUpdateDraftPathParams = {
  readonly id: MailboxId;
  readonly draftId: MailboxDraftId;
};
export const MailboxesUpdateDraftPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, draftId: MailboxDraftId }))();
export type MailboxesUpdateDraftRequestJson = {
  readonly to?: globalThis.ReadonlyArray<string> | null;
  readonly cc?: globalThis.ReadonlyArray<string> | null;
  readonly bcc?: globalThis.ReadonlyArray<string> | null;
  readonly replyTo?: globalThis.ReadonlyArray<string> | null;
  readonly subject?: string | null;
  readonly text?: string | null;
  readonly html?: string | null;
  readonly attachments?: globalThis.ReadonlyArray<EmailAttachment> | null;
  readonly quoteOriginal?: boolean | null;
  readonly expectedRevision?: number | null;
  readonly replaceBody?: boolean | null;
};
export const MailboxesUpdateDraftRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    to: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
    cc: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
    bcc: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
    replyTo: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
    subject: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    text: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    html: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    attachments: Schema.optionalKey(
      Schema.Union([
        Schema.Array(EmailAttachment).check(
          Schema.isMaxLength(10).annotate({ expected: "a value with a length of at most 10" }),
        ),
        Schema.Null,
      ]),
    ),
    quoteOriginal: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    expectedRevision: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.annotate({
          description:
            "The draft `revision` you read. If the draft has changed since, nothing is saved and the request conflicts.",
        })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          )
          .check(
            Schema.isLessThanOrEqualTo(9007199254740991).annotate({
              expected: "a value less than or equal to 9007199254740991",
            }),
          ),
        Schema.Null,
      ]),
    ),
    replaceBody: Schema.optionalKey(
      Schema.Union([Schema.Boolean, Schema.Null]).annotate({
        description:
          "Replace a `designed` draft's whole body with the `html` and `text` you send, which is refused without this. Requires `expectedRevision`.",
      }),
    ),
  }))();
export type MailboxesUpdateDraft200 = MailboxDraft;
export const MailboxesUpdateDraft200 = MailboxDraft;
export type MailboxesUpdateDraft400 = MalformedRequestError;
export const MailboxesUpdateDraft400 = MalformedRequestError;
export type MailboxesUpdateDraft401 = UnauthorizedError;
export const MailboxesUpdateDraft401 = UnauthorizedError;
export type MailboxesUpdateDraft403 = ForbiddenError;
export const MailboxesUpdateDraft403 = ForbiddenError;
export type MailboxesUpdateDraft404 = ResourceNotFoundError;
export const MailboxesUpdateDraft404 = ResourceNotFoundError;
export type MailboxesUpdateDraft409 = ConflictError;
export const MailboxesUpdateDraft409 = ConflictError;
export type MailboxesUpdateDraft422 = ValidationError;
export const MailboxesUpdateDraft422 = ValidationError;
export type MailboxesUpdateDraft500 = InternalError;
export const MailboxesUpdateDraft500 = InternalError;
export type MailboxesUpdateDraft504 = GatewayTimeoutError;
export const MailboxesUpdateDraft504 = GatewayTimeoutError;
export type MailboxesGetDraftDesignPathParams = {
  readonly id: MailboxId;
  readonly draftId: MailboxDraftId;
};
export const MailboxesGetDraftDesignPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, draftId: MailboxDraftId }))();
export type MailboxesGetDraftDesign200 = MailboxDraftDesign;
export const MailboxesGetDraftDesign200 = MailboxDraftDesign;
export type MailboxesGetDraftDesign400 = MalformedRequestError;
export const MailboxesGetDraftDesign400 = MalformedRequestError;
export type MailboxesGetDraftDesign401 = UnauthorizedError;
export const MailboxesGetDraftDesign401 = UnauthorizedError;
export type MailboxesGetDraftDesign403 = ForbiddenError;
export const MailboxesGetDraftDesign403 = ForbiddenError;
export type MailboxesGetDraftDesign404 = ResourceNotFoundError;
export const MailboxesGetDraftDesign404 = ResourceNotFoundError;
export type MailboxesGetDraftDesign422 = ValidationError;
export const MailboxesGetDraftDesign422 = ValidationError;
export type MailboxesGetDraftDesign500 = InternalError;
export const MailboxesGetDraftDesign500 = InternalError;
export type MailboxesGetDraftDesign504 = GatewayTimeoutError;
export const MailboxesGetDraftDesign504 = GatewayTimeoutError;
export type MailboxesUpdateDraftDesignPathParams = {
  readonly id: MailboxId;
  readonly draftId: MailboxDraftId;
};
export const MailboxesUpdateDraftDesignPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, draftId: MailboxDraftId }))();
export type MailboxesUpdateDraftDesignRequestJson = {
  readonly expectedRevision: number;
  readonly edits?:
    | readonly [
        MailboxDraftFieldEdit | MailboxDraftImageEdit,
        ...globalThis.Array<MailboxDraftFieldEdit | MailboxDraftImageEdit>,
      ]
    | null;
  readonly restoreOriginal?: true | null;
};
export const MailboxesUpdateDraftDesignRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    expectedRevision: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    edits: Schema.optionalKey(
      Schema.Union([
        Schema.TupleWithRest(
          Schema.Tuple([Schema.Union([MailboxDraftFieldEdit, MailboxDraftImageEdit])]),
          [Schema.Union([MailboxDraftFieldEdit, MailboxDraftImageEdit])],
        ).check(
          Schema.isMaxLength(50).annotate({ expected: "a value with a length of at most 50" }),
        ),
        Schema.Null,
      ]),
    ),
    restoreOriginal: Schema.optionalKey(Schema.Union([Schema.Literal(true), Schema.Null])),
  }))();
export type MailboxesUpdateDraftDesign200 = MailboxDraftDesign;
export const MailboxesUpdateDraftDesign200 = MailboxDraftDesign;
export type MailboxesUpdateDraftDesign400 = MalformedRequestError;
export const MailboxesUpdateDraftDesign400 = MalformedRequestError;
export type MailboxesUpdateDraftDesign401 = UnauthorizedError;
export const MailboxesUpdateDraftDesign401 = UnauthorizedError;
export type MailboxesUpdateDraftDesign403 = ForbiddenError;
export const MailboxesUpdateDraftDesign403 = ForbiddenError;
export type MailboxesUpdateDraftDesign404 = ResourceNotFoundError;
export const MailboxesUpdateDraftDesign404 = ResourceNotFoundError;
export type MailboxesUpdateDraftDesign409 = ConflictError;
export const MailboxesUpdateDraftDesign409 = ConflictError;
export type MailboxesUpdateDraftDesign422 = ValidationError;
export const MailboxesUpdateDraftDesign422 = ValidationError;
export type MailboxesUpdateDraftDesign500 = InternalError;
export const MailboxesUpdateDraftDesign500 = InternalError;
export type MailboxesUpdateDraftDesign504 = GatewayTimeoutError;
export const MailboxesUpdateDraftDesign504 = GatewayTimeoutError;
export type MailboxesSuggestDraftFieldPathParams = {
  readonly id: MailboxId;
  readonly draftId: MailboxDraftId;
};
export const MailboxesSuggestDraftFieldPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, draftId: MailboxDraftId }))();
export type MailboxesSuggestDraftFieldRequestJson = {
  readonly fieldId: MailboxDraftFieldId;
  readonly instruction: string;
};
export const MailboxesSuggestDraftFieldRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    fieldId: MailboxDraftFieldId,
    instruction: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate({
          expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({ expected: "a value with a length of at most 1000" }),
      ),
  }))();
export type MailboxesSuggestDraftField200 = MailboxDraftFieldSuggestion;
export const MailboxesSuggestDraftField200 = MailboxDraftFieldSuggestion;
export type MailboxesSuggestDraftField400 = MalformedRequestError;
export const MailboxesSuggestDraftField400 = MalformedRequestError;
export type MailboxesSuggestDraftField401 = UnauthorizedError;
export const MailboxesSuggestDraftField401 = UnauthorizedError;
export type MailboxesSuggestDraftField403 = ForbiddenError;
export const MailboxesSuggestDraftField403 = ForbiddenError;
export type MailboxesSuggestDraftField404 = ResourceNotFoundError;
export const MailboxesSuggestDraftField404 = ResourceNotFoundError;
export type MailboxesSuggestDraftField409 = ConflictError;
export const MailboxesSuggestDraftField409 = ConflictError;
export type MailboxesSuggestDraftField422 = ValidationError;
export const MailboxesSuggestDraftField422 = ValidationError;
export type MailboxesSuggestDraftField500 = InternalError;
export const MailboxesSuggestDraftField500 = InternalError;
export type MailboxesSuggestDraftField504 = GatewayTimeoutError;
export const MailboxesSuggestDraftField504 = GatewayTimeoutError;
export type MailboxesApplyDraftTemplatePathParams = {
  readonly id: MailboxId;
  readonly draftId: MailboxDraftId;
};
export const MailboxesApplyDraftTemplatePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, draftId: MailboxDraftId }))();
export type MailboxesApplyDraftTemplateRequestJson = {
  readonly expectedRevision: number;
  readonly templateId: TemplateId;
  readonly publicationId: TemplatePublicationId;
  readonly data: JsonObject;
  readonly locale?: RenderLocale | null;
  readonly timeZone?: RenderTimeZone | null;
};
export const MailboxesApplyDraftTemplateRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    expectedRevision: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    templateId: TemplateId,
    publicationId: TemplatePublicationId,
    data: JsonObject,
    locale: Schema.optionalKey(Schema.Union([RenderLocale, Schema.Null])),
    timeZone: Schema.optionalKey(Schema.Union([RenderTimeZone, Schema.Null])),
  }))();
export type MailboxesApplyDraftTemplate200 = MailboxDraftDesign;
export const MailboxesApplyDraftTemplate200 = MailboxDraftDesign;
export type MailboxesApplyDraftTemplate400 = MalformedRequestError;
export const MailboxesApplyDraftTemplate400 = MalformedRequestError;
export type MailboxesApplyDraftTemplate401 = UnauthorizedError;
export const MailboxesApplyDraftTemplate401 = UnauthorizedError;
export type MailboxesApplyDraftTemplate403 = ForbiddenError;
export const MailboxesApplyDraftTemplate403 = ForbiddenError;
export type MailboxesApplyDraftTemplate404 = ResourceNotFoundError;
export const MailboxesApplyDraftTemplate404 = ResourceNotFoundError;
export type MailboxesApplyDraftTemplate409 = ConflictError;
export const MailboxesApplyDraftTemplate409 = ConflictError;
export type MailboxesApplyDraftTemplate422 = ValidationError;
export const MailboxesApplyDraftTemplate422 = ValidationError;
export type MailboxesApplyDraftTemplate500 = InternalError;
export const MailboxesApplyDraftTemplate500 = InternalError;
export type MailboxesApplyDraftTemplate504 = GatewayTimeoutError;
export const MailboxesApplyDraftTemplate504 = GatewayTimeoutError;
export type MailboxesScheduleDraftPathParams = {
  readonly id: MailboxId;
  readonly draftId: MailboxDraftId;
};
export const MailboxesScheduleDraftPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, draftId: MailboxDraftId }))();
export type MailboxesScheduleDraftRequestJson = {
  readonly idempotencyKey: string;
  readonly base: string;
  readonly draftRevision: number;
  readonly sendAt: string;
  readonly personalFollowUp?: PersonalFollowUpInput;
};
export const MailboxesScheduleDraftRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    idempotencyKey: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]{8,128}$", "u")).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9_-]{8,128}$",
      }),
    ),
    base: Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[A-Za-z0-9_-]{1,64}\\.(0|[1-9]\\d{0,15})\\.[A-Za-z0-9_-]{1,64}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[A-Za-z0-9_-]{1,64}\\.(0|[1-9]\\d{0,15})\\.[A-Za-z0-9_-]{1,64}$",
      }),
    ),
    draftRevision: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    sendAt: Schema.String,
    personalFollowUp: Schema.optionalKey(PersonalFollowUpInput),
  }))();
export type MailboxesScheduleDraft200 = MailCommandReceipt;
export const MailboxesScheduleDraft200 = MailCommandReceipt;
export type MailboxesScheduleDraft400 = MalformedRequestError;
export const MailboxesScheduleDraft400 = MalformedRequestError;
export type MailboxesScheduleDraft401 = UnauthorizedError;
export const MailboxesScheduleDraft401 = UnauthorizedError;
export type MailboxesScheduleDraft403 = ForbiddenError;
export const MailboxesScheduleDraft403 = ForbiddenError;
export type MailboxesScheduleDraft404 = ResourceNotFoundError;
export const MailboxesScheduleDraft404 = ResourceNotFoundError;
export type MailboxesScheduleDraft409 = ConflictError;
export const MailboxesScheduleDraft409 = ConflictError;
export type MailboxesScheduleDraft422 = ValidationError;
export const MailboxesScheduleDraft422 = ValidationError;
export type MailboxesScheduleDraft429 = RateLimitedError;
export const MailboxesScheduleDraft429 = RateLimitedError;
export type MailboxesScheduleDraft500 = InternalError;
export const MailboxesScheduleDraft500 = InternalError;
export type MailboxesScheduleDraft504 = GatewayTimeoutError;
export const MailboxesScheduleDraft504 = GatewayTimeoutError;
export type MailboxesListDraftScheduledCopiesPathParams = {
  readonly id: MailboxId;
  readonly draftId: MailboxDraftId;
};
export const MailboxesListDraftScheduledCopiesPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, draftId: MailboxDraftId }))();
export type MailboxesListDraftScheduledCopies200 = MailboxScheduledCopies;
export const MailboxesListDraftScheduledCopies200 = MailboxScheduledCopies;
export type MailboxesListDraftScheduledCopies400 = MalformedRequestError;
export const MailboxesListDraftScheduledCopies400 = MalformedRequestError;
export type MailboxesListDraftScheduledCopies401 = UnauthorizedError;
export const MailboxesListDraftScheduledCopies401 = UnauthorizedError;
export type MailboxesListDraftScheduledCopies403 = ForbiddenError;
export const MailboxesListDraftScheduledCopies403 = ForbiddenError;
export type MailboxesListDraftScheduledCopies404 = ResourceNotFoundError;
export const MailboxesListDraftScheduledCopies404 = ResourceNotFoundError;
export type MailboxesListDraftScheduledCopies422 = ValidationError;
export const MailboxesListDraftScheduledCopies422 = ValidationError;
export type MailboxesListDraftScheduledCopies500 = InternalError;
export const MailboxesListDraftScheduledCopies500 = InternalError;
export type MailboxesListDraftScheduledCopies504 = GatewayTimeoutError;
export const MailboxesListDraftScheduledCopies504 = GatewayTimeoutError;
export type MailboxesSendDraftPathParams = {
  readonly id: MailboxId;
  readonly draftId: MailboxDraftId;
};
export const MailboxesSendDraftPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, draftId: MailboxDraftId }))();
export type MailboxesSendDraftQuery = { readonly draftRevision?: number | null };
export const MailboxesSendDraftQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    draftRevision: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.annotate({
          description:
            "Reviewed draft revision. Required with Idempotency-Key for guarded follow-ups.",
        })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isLessThanOrEqualTo(9007199254740991).annotate({
              expected: "a value less than or equal to 9007199254740991",
            }),
          )
          .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        Schema.Null,
      ]),
    ),
  }))();
export type MailboxesSendDraftHeaders = { readonly "idempotency-key"?: string };
export const MailboxesSendDraftHeaders = /* @__PURE__ */ (() =>
  Schema.Struct({
    "idempotency-key": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Optional key that makes a mailbox send idempotent for the calling key or member. Repeating the request with the same key and body returns the original action in its current state. Keep the key after a lost response. Reusing it with different content returns 409. Active actions retain their key. Ordinary terminal receipts remain replayable for 24 hours. Guarded follow-up keys stay bound to the original action.",
      }).check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]{1,255}$")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]{1,255}$",
        }),
      ),
    ),
  }))();
export type MailboxesSendDraft200 = MailboxSendReceipt;
export const MailboxesSendDraft200 = MailboxSendReceipt;
export type MailboxesSendDraft202 = MailboxPendingSendReceipt;
export const MailboxesSendDraft202 = MailboxPendingSendReceipt;
export type MailboxesSendDraft400 = MalformedRequestError;
export const MailboxesSendDraft400 = MalformedRequestError;
export type MailboxesSendDraft401 = UnauthorizedError;
export const MailboxesSendDraft401 = UnauthorizedError;
export type MailboxesSendDraft402 = PaymentRequiredError;
export const MailboxesSendDraft402 = PaymentRequiredError;
export type MailboxesSendDraft403 =
  | MailboxSendRefusedError
  | OnboardingReviewRequiredError
  | ForbiddenError
  | FlagDisabledError;
export const MailboxesSendDraft403 = /* @__PURE__ */ (() =>
  Schema.Union([
    MailboxSendRefusedError,
    OnboardingReviewRequiredError,
    ForbiddenError,
    FlagDisabledError,
  ]))();
export type MailboxesSendDraft404 = ResourceNotFoundError;
export const MailboxesSendDraft404 = ResourceNotFoundError;
export type MailboxesSendDraft409 = MailboxSendConflictError | ConflictError;
export const MailboxesSendDraft409 = /* @__PURE__ */ (() =>
  Schema.Union([MailboxSendConflictError, ConflictError]))();
export type MailboxesSendDraft422 = WhatsAppServiceWindowClosedError | ValidationError;
export const MailboxesSendDraft422 = /* @__PURE__ */ (() =>
  Schema.Union([WhatsAppServiceWindowClosedError, ValidationError]))();
export type MailboxesSendDraft429 = RateLimitedError;
export const MailboxesSendDraft429 = RateLimitedError;
export type MailboxesSendDraft500 = InternalError;
export const MailboxesSendDraft500 = InternalError;
export type MailboxesSendDraft502 = BillingProviderError;
export const MailboxesSendDraft502 = BillingProviderError;
export type MailboxesSendDraft503 = SenderNotReadyError;
export const MailboxesSendDraft503 = SenderNotReadyError;
export type MailboxesSendDraft504 = GatewayTimeoutError;
export const MailboxesSendDraft504 = GatewayTimeoutError;
export type MailboxesChangeDraftSenderPathParams = {
  readonly id: MailboxId;
  readonly draftId: MailboxDraftId;
};
export const MailboxesChangeDraftSenderPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, draftId: MailboxDraftId }))();
export type MailboxesChangeDraftSenderRequestJson = {
  readonly targetMailboxId: MailboxId;
  readonly endpointId: MailboxEndpointId;
  readonly expectedRevision: number;
};
export const MailboxesChangeDraftSenderRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    targetMailboxId: MailboxId,
    endpointId: MailboxEndpointId,
    expectedRevision: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
  }))();
export type MailboxesChangeDraftSender200 = MailboxEmailDraft;
export const MailboxesChangeDraftSender200 = MailboxEmailDraft;
export type MailboxesChangeDraftSender400 = MalformedRequestError;
export const MailboxesChangeDraftSender400 = MalformedRequestError;
export type MailboxesChangeDraftSender401 = UnauthorizedError;
export const MailboxesChangeDraftSender401 = UnauthorizedError;
export type MailboxesChangeDraftSender403 = ForbiddenError;
export const MailboxesChangeDraftSender403 = ForbiddenError;
export type MailboxesChangeDraftSender404 = ResourceNotFoundError;
export const MailboxesChangeDraftSender404 = ResourceNotFoundError;
export type MailboxesChangeDraftSender409 = ConflictError;
export const MailboxesChangeDraftSender409 = ConflictError;
export type MailboxesChangeDraftSender422 = ValidationError;
export const MailboxesChangeDraftSender422 = ValidationError;
export type MailboxesChangeDraftSender500 = InternalError;
export const MailboxesChangeDraftSender500 = InternalError;
export type MailboxesChangeDraftSender504 = GatewayTimeoutError;
export const MailboxesChangeDraftSender504 = GatewayTimeoutError;
export type MailboxesCreateEndpointPathParams = { readonly id: MailboxId };
export const MailboxesCreateEndpointPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId }))();
export type MailboxesCreateEndpointRequestJson = {
  readonly channel: MailboxChannel;
  readonly address: string;
  readonly displayName?: string | null;
};
export const MailboxesCreateEndpointRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    channel: MailboxChannel,
    address: Schema.String,
    displayName: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMaxCodePoints(120).annotate({
            expected: "a string with at most 120 code points",
          }),
        ).check(
          Schema.isMaxLength(120).annotate({ expected: "a value with a length of at most 120" }),
        ),
        Schema.Null,
      ]),
    ),
  }))();
export type MailboxesCreateEndpoint201 = Mailbox;
export const MailboxesCreateEndpoint201 = Mailbox;
export type MailboxesCreateEndpoint400 = MalformedRequestError;
export const MailboxesCreateEndpoint400 = MalformedRequestError;
export type MailboxesCreateEndpoint401 = UnauthorizedError;
export const MailboxesCreateEndpoint401 = UnauthorizedError;
export type MailboxesCreateEndpoint403 = FlagDisabledError | ForbiddenError;
export const MailboxesCreateEndpoint403 = /* @__PURE__ */ (() =>
  Schema.Union([FlagDisabledError, ForbiddenError]))();
export type MailboxesCreateEndpoint404 = ResourceNotFoundError;
export const MailboxesCreateEndpoint404 = ResourceNotFoundError;
export type MailboxesCreateEndpoint409 = ConflictError;
export const MailboxesCreateEndpoint409 = ConflictError;
export type MailboxesCreateEndpoint422 = ValidationError;
export const MailboxesCreateEndpoint422 = ValidationError;
export type MailboxesCreateEndpoint500 = InternalError;
export const MailboxesCreateEndpoint500 = InternalError;
export type MailboxesCreateEndpoint504 = GatewayTimeoutError;
export const MailboxesCreateEndpoint504 = GatewayTimeoutError;
export type MailboxesRemoveEndpointPathParams = {
  readonly id: MailboxId;
  readonly endpointId: MailboxEndpointId;
};
export const MailboxesRemoveEndpointPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, endpointId: MailboxEndpointId }))();
export type MailboxesRemoveEndpoint200 = Mailbox;
export const MailboxesRemoveEndpoint200 = Mailbox;
export type MailboxesRemoveEndpoint400 = MalformedRequestError;
export const MailboxesRemoveEndpoint400 = MalformedRequestError;
export type MailboxesRemoveEndpoint401 = UnauthorizedError;
export const MailboxesRemoveEndpoint401 = UnauthorizedError;
export type MailboxesRemoveEndpoint403 = ForbiddenError;
export const MailboxesRemoveEndpoint403 = ForbiddenError;
export type MailboxesRemoveEndpoint404 = ResourceNotFoundError;
export const MailboxesRemoveEndpoint404 = ResourceNotFoundError;
export type MailboxesRemoveEndpoint422 = ValidationError;
export const MailboxesRemoveEndpoint422 = ValidationError;
export type MailboxesRemoveEndpoint500 = InternalError;
export const MailboxesRemoveEndpoint500 = InternalError;
export type MailboxesRemoveEndpoint504 = GatewayTimeoutError;
export const MailboxesRemoveEndpoint504 = GatewayTimeoutError;
export type MailboxesUpdateEndpointPathParams = {
  readonly id: MailboxId;
  readonly endpointId: MailboxEndpointId;
};
export const MailboxesUpdateEndpointPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, endpointId: MailboxEndpointId }))();
export type MailboxesUpdateEndpointRequestJson = {
  readonly displayName?: string | null;
  readonly default?: true | null;
};
export const MailboxesUpdateEndpointRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    displayName: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMaxCodePoints(120).annotate({
            expected: "a string with at most 120 code points",
          }),
        ).check(
          Schema.isMaxLength(120).annotate({ expected: "a value with a length of at most 120" }),
        ),
        Schema.Null,
      ]),
    ),
    default: Schema.optionalKey(Schema.Union([Schema.Literal(true), Schema.Null])),
  }))();
export type MailboxesUpdateEndpoint200 = Mailbox;
export const MailboxesUpdateEndpoint200 = Mailbox;
export type MailboxesUpdateEndpoint400 = MalformedRequestError;
export const MailboxesUpdateEndpoint400 = MalformedRequestError;
export type MailboxesUpdateEndpoint401 = UnauthorizedError;
export const MailboxesUpdateEndpoint401 = UnauthorizedError;
export type MailboxesUpdateEndpoint403 = ForbiddenError;
export const MailboxesUpdateEndpoint403 = ForbiddenError;
export type MailboxesUpdateEndpoint404 = ResourceNotFoundError;
export const MailboxesUpdateEndpoint404 = ResourceNotFoundError;
export type MailboxesUpdateEndpoint422 = ValidationError;
export const MailboxesUpdateEndpoint422 = ValidationError;
export type MailboxesUpdateEndpoint500 = InternalError;
export const MailboxesUpdateEndpoint500 = InternalError;
export type MailboxesUpdateEndpoint504 = GatewayTimeoutError;
export const MailboxesUpdateEndpoint504 = GatewayTimeoutError;
export type MailboxesListEventsPathParams = { readonly id: MailboxId };
export const MailboxesListEventsPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId }))();
export type MailboxesListEventsQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
  readonly after?: string;
  readonly before?: string;
};
export const MailboxesListEventsQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.annotate({ description: "Items per page: 20 by default, at most 100." })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          )
          .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        Schema.Null,
      ]),
    ),
    cursor: Schema.optionalKey(Schema.String),
    after: Schema.optionalKey(Schema.String),
    before: Schema.optionalKey(Schema.String),
  }))();
export type MailboxesListEvents200 = MailboxEventPage;
export const MailboxesListEvents200 = MailboxEventPage;
export type MailboxesListEvents400 = MalformedRequestError;
export const MailboxesListEvents400 = MalformedRequestError;
export type MailboxesListEvents401 = UnauthorizedError;
export const MailboxesListEvents401 = UnauthorizedError;
export type MailboxesListEvents403 = ForbiddenError;
export const MailboxesListEvents403 = ForbiddenError;
export type MailboxesListEvents404 = ResourceNotFoundError;
export const MailboxesListEvents404 = ResourceNotFoundError;
export type MailboxesListEvents422 = ValidationError;
export const MailboxesListEvents422 = ValidationError;
export type MailboxesListEvents500 = InternalError;
export const MailboxesListEvents500 = InternalError;
export type MailboxesListEvents504 = GatewayTimeoutError;
export const MailboxesListEvents504 = GatewayTimeoutError;
export type MailboxesListFoldersPathParams = { readonly id: MailboxId };
export const MailboxesListFoldersPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId }))();
export type MailboxesListFolders200 = MailboxFolderCountList;
export const MailboxesListFolders200 = MailboxFolderCountList;
export type MailboxesListFolders400 = MalformedRequestError;
export const MailboxesListFolders400 = MalformedRequestError;
export type MailboxesListFolders401 = UnauthorizedError;
export const MailboxesListFolders401 = UnauthorizedError;
export type MailboxesListFolders403 = ForbiddenError;
export const MailboxesListFolders403 = ForbiddenError;
export type MailboxesListFolders404 = ResourceNotFoundError;
export const MailboxesListFolders404 = ResourceNotFoundError;
export type MailboxesListFolders422 = ValidationError;
export const MailboxesListFolders422 = ValidationError;
export type MailboxesListFolders500 = InternalError;
export const MailboxesListFolders500 = InternalError;
export type MailboxesListFolders504 = GatewayTimeoutError;
export const MailboxesListFolders504 = GatewayTimeoutError;
export type MailboxesListGrantsPathParams = { readonly id: MailboxId };
export const MailboxesListGrantsPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId }))();
export type MailboxesListGrantsQuery = { readonly limit?: number | null; readonly cursor?: string };
export const MailboxesListGrantsQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.annotate({ description: "Items per page: 20 by default, at most 100." })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          )
          .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        Schema.Null,
      ]),
    ),
    cursor: Schema.optionalKey(Schema.String),
  }))();
export type MailboxesListGrants200 = MailboxGrantPage;
export const MailboxesListGrants200 = MailboxGrantPage;
export type MailboxesListGrants400 = MalformedRequestError;
export const MailboxesListGrants400 = MalformedRequestError;
export type MailboxesListGrants401 = UnauthorizedError;
export const MailboxesListGrants401 = UnauthorizedError;
export type MailboxesListGrants403 = ForbiddenError;
export const MailboxesListGrants403 = ForbiddenError;
export type MailboxesListGrants404 = ResourceNotFoundError;
export const MailboxesListGrants404 = ResourceNotFoundError;
export type MailboxesListGrants422 = ValidationError;
export const MailboxesListGrants422 = ValidationError;
export type MailboxesListGrants500 = InternalError;
export const MailboxesListGrants500 = InternalError;
export type MailboxesListGrants504 = GatewayTimeoutError;
export const MailboxesListGrants504 = GatewayTimeoutError;
export type MailboxesCreateGrantPathParams = { readonly id: MailboxId };
export const MailboxesCreateGrantPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId }))();
export type MailboxesCreateGrantRequestJson = {
  readonly userId: UserId;
  readonly role: MailboxGrantRole;
};
export const MailboxesCreateGrantRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({ userId: UserId, role: MailboxGrantRole }))();
export type MailboxesCreateGrant201 = MailboxGrant;
export const MailboxesCreateGrant201 = MailboxGrant;
export type MailboxesCreateGrant400 = MalformedRequestError;
export const MailboxesCreateGrant400 = MalformedRequestError;
export type MailboxesCreateGrant401 = UnauthorizedError;
export const MailboxesCreateGrant401 = UnauthorizedError;
export type MailboxesCreateGrant403 = ForbiddenError;
export const MailboxesCreateGrant403 = ForbiddenError;
export type MailboxesCreateGrant404 = ResourceNotFoundError;
export const MailboxesCreateGrant404 = ResourceNotFoundError;
export type MailboxesCreateGrant409 = ConflictError;
export const MailboxesCreateGrant409 = ConflictError;
export type MailboxesCreateGrant422 = ValidationError;
export const MailboxesCreateGrant422 = ValidationError;
export type MailboxesCreateGrant500 = InternalError;
export const MailboxesCreateGrant500 = InternalError;
export type MailboxesCreateGrant504 = GatewayTimeoutError;
export const MailboxesCreateGrant504 = GatewayTimeoutError;
export type MailboxesRevokeGrantPathParams = {
  readonly id: MailboxId;
  readonly grantId: MailboxGrantId;
};
export const MailboxesRevokeGrantPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, grantId: MailboxGrantId }))();
export type MailboxesRevokeGrant200 = SuccessResponse;
export const MailboxesRevokeGrant200 = SuccessResponse;
export type MailboxesRevokeGrant400 = MalformedRequestError;
export const MailboxesRevokeGrant400 = MalformedRequestError;
export type MailboxesRevokeGrant401 = UnauthorizedError;
export const MailboxesRevokeGrant401 = UnauthorizedError;
export type MailboxesRevokeGrant403 = ForbiddenError;
export const MailboxesRevokeGrant403 = ForbiddenError;
export type MailboxesRevokeGrant404 = ResourceNotFoundError;
export const MailboxesRevokeGrant404 = ResourceNotFoundError;
export type MailboxesRevokeGrant409 = ConflictError;
export const MailboxesRevokeGrant409 = ConflictError;
export type MailboxesRevokeGrant422 = ValidationError;
export const MailboxesRevokeGrant422 = ValidationError;
export type MailboxesRevokeGrant500 = InternalError;
export const MailboxesRevokeGrant500 = InternalError;
export type MailboxesRevokeGrant504 = GatewayTimeoutError;
export const MailboxesRevokeGrant504 = GatewayTimeoutError;
export type MailboxesUpdateGrantPathParams = {
  readonly id: MailboxId;
  readonly grantId: MailboxGrantId;
};
export const MailboxesUpdateGrantPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, grantId: MailboxGrantId }))();
export type MailboxesUpdateGrantRequestJson = { readonly role?: MailboxGrantRole | null };
export const MailboxesUpdateGrantRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({ role: Schema.optionalKey(Schema.Union([MailboxGrantRole, Schema.Null])) }))();
export type MailboxesUpdateGrant200 = MailboxGrant;
export const MailboxesUpdateGrant200 = MailboxGrant;
export type MailboxesUpdateGrant400 = MalformedRequestError;
export const MailboxesUpdateGrant400 = MalformedRequestError;
export type MailboxesUpdateGrant401 = UnauthorizedError;
export const MailboxesUpdateGrant401 = UnauthorizedError;
export type MailboxesUpdateGrant403 = ForbiddenError;
export const MailboxesUpdateGrant403 = ForbiddenError;
export type MailboxesUpdateGrant404 = ResourceNotFoundError;
export const MailboxesUpdateGrant404 = ResourceNotFoundError;
export type MailboxesUpdateGrant409 = ConflictError;
export const MailboxesUpdateGrant409 = ConflictError;
export type MailboxesUpdateGrant422 = ValidationError;
export const MailboxesUpdateGrant422 = ValidationError;
export type MailboxesUpdateGrant500 = InternalError;
export const MailboxesUpdateGrant500 = InternalError;
export type MailboxesUpdateGrant504 = GatewayTimeoutError;
export const MailboxesUpdateGrant504 = GatewayTimeoutError;
export type MailboxesListImportsPathParams = { readonly id: MailboxId };
export const MailboxesListImportsPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId }))();
export type MailboxesListImports200 = {
  readonly items: globalThis.ReadonlyArray<MailHistoryImportJob>;
};
export const MailboxesListImports200 = /* @__PURE__ */ (() =>
  Schema.Struct({ items: Schema.Array(MailHistoryImportJob) }))();
export type MailboxesListImports400 = MalformedRequestError;
export const MailboxesListImports400 = MalformedRequestError;
export type MailboxesListImports401 = UnauthorizedError;
export const MailboxesListImports401 = UnauthorizedError;
export type MailboxesListImports403 = ForbiddenError;
export const MailboxesListImports403 = ForbiddenError;
export type MailboxesListImports404 = ResourceNotFoundError;
export const MailboxesListImports404 = ResourceNotFoundError;
export type MailboxesListImports422 = ValidationError;
export const MailboxesListImports422 = ValidationError;
export type MailboxesListImports500 = InternalError;
export const MailboxesListImports500 = InternalError;
export type MailboxesListImports504 = GatewayTimeoutError;
export const MailboxesListImports504 = GatewayTimeoutError;
export type MailboxesGetImportPathParams = { readonly id: MailboxId; readonly importId: string };
export const MailboxesGetImportPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, importId: Schema.String }))();
export type MailboxesGetImport200 = MailHistoryImportJob;
export const MailboxesGetImport200 = MailHistoryImportJob;
export type MailboxesGetImport400 = MalformedRequestError;
export const MailboxesGetImport400 = MalformedRequestError;
export type MailboxesGetImport401 = UnauthorizedError;
export const MailboxesGetImport401 = UnauthorizedError;
export type MailboxesGetImport403 = ForbiddenError;
export const MailboxesGetImport403 = ForbiddenError;
export type MailboxesGetImport404 = ResourceNotFoundError;
export const MailboxesGetImport404 = ResourceNotFoundError;
export type MailboxesGetImport422 = ValidationError;
export const MailboxesGetImport422 = ValidationError;
export type MailboxesGetImport500 = InternalError;
export const MailboxesGetImport500 = InternalError;
export type MailboxesGetImport504 = GatewayTimeoutError;
export const MailboxesGetImport504 = GatewayTimeoutError;
export type MailboxesDiscardImportPathParams = {
  readonly id: MailboxId;
  readonly importId: string;
};
export const MailboxesDiscardImportPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, importId: Schema.String }))();
export type MailboxesDiscardImport200 = SuccessResponse;
export const MailboxesDiscardImport200 = SuccessResponse;
export type MailboxesDiscardImport400 = MalformedRequestError;
export const MailboxesDiscardImport400 = MalformedRequestError;
export type MailboxesDiscardImport401 = UnauthorizedError;
export const MailboxesDiscardImport401 = UnauthorizedError;
export type MailboxesDiscardImport403 = ForbiddenError;
export const MailboxesDiscardImport403 = ForbiddenError;
export type MailboxesDiscardImport404 = ResourceNotFoundError;
export const MailboxesDiscardImport404 = ResourceNotFoundError;
export type MailboxesDiscardImport409 = ConflictError;
export const MailboxesDiscardImport409 = ConflictError;
export type MailboxesDiscardImport422 = ValidationError;
export const MailboxesDiscardImport422 = ValidationError;
export type MailboxesDiscardImport500 = InternalError;
export const MailboxesDiscardImport500 = InternalError;
export type MailboxesDiscardImport504 = GatewayTimeoutError;
export const MailboxesDiscardImport504 = GatewayTimeoutError;
export type MailboxesStartImportPathParams = { readonly id: MailboxId; readonly importId: string };
export const MailboxesStartImportPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, importId: Schema.String }))();
export type MailboxesStartImport200 = MailHistoryImportJob;
export const MailboxesStartImport200 = MailHistoryImportJob;
export type MailboxesStartImport400 = MalformedRequestError;
export const MailboxesStartImport400 = MalformedRequestError;
export type MailboxesStartImport401 = UnauthorizedError;
export const MailboxesStartImport401 = UnauthorizedError;
export type MailboxesStartImport403 = ForbiddenError;
export const MailboxesStartImport403 = ForbiddenError;
export type MailboxesStartImport404 = ResourceNotFoundError;
export const MailboxesStartImport404 = ResourceNotFoundError;
export type MailboxesStartImport409 = ConflictError;
export const MailboxesStartImport409 = ConflictError;
export type MailboxesStartImport422 = ValidationError;
export const MailboxesStartImport422 = ValidationError;
export type MailboxesStartImport500 = InternalError;
export const MailboxesStartImport500 = InternalError;
export type MailboxesStartImport504 = GatewayTimeoutError;
export const MailboxesStartImport504 = GatewayTimeoutError;
export type MailboxesDiscardImportUploadPathParams = {
  readonly id: MailboxId;
  readonly importId: string;
  readonly archiveId: string;
};
export const MailboxesDiscardImportUploadPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxId,
    importId: Schema.String,
    archiveId: Schema.String.annotate({ format: "uuid" }).check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|[fF]{8}-[fF]{4}-[fF]{4}-[fF]{4}-[fF]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|[fF]{8}-[fF]{4}-[fF]{4}-[fF]{4}-[fF]{12})$",
      }),
    ),
  }))();
export type MailboxesDiscardImportUpload200 = SuccessResponse;
export const MailboxesDiscardImportUpload200 = SuccessResponse;
export type MailboxesDiscardImportUpload400 = MalformedRequestError;
export const MailboxesDiscardImportUpload400 = MalformedRequestError;
export type MailboxesDiscardImportUpload401 = UnauthorizedError;
export const MailboxesDiscardImportUpload401 = UnauthorizedError;
export type MailboxesDiscardImportUpload403 = ForbiddenError;
export const MailboxesDiscardImportUpload403 = ForbiddenError;
export type MailboxesDiscardImportUpload404 = ResourceNotFoundError;
export const MailboxesDiscardImportUpload404 = ResourceNotFoundError;
export type MailboxesDiscardImportUpload409 = ConflictError;
export const MailboxesDiscardImportUpload409 = ConflictError;
export type MailboxesDiscardImportUpload422 = ValidationError;
export const MailboxesDiscardImportUpload422 = ValidationError;
export type MailboxesDiscardImportUpload500 = InternalError;
export const MailboxesDiscardImportUpload500 = InternalError;
export type MailboxesDiscardImportUpload504 = GatewayTimeoutError;
export const MailboxesDiscardImportUpload504 = GatewayTimeoutError;
export type MailboxesCompleteImportUploadPathParams = {
  readonly id: MailboxId;
  readonly importId: string;
  readonly archiveId: string;
};
export const MailboxesCompleteImportUploadPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxId,
    importId: Schema.String,
    archiveId: Schema.String.annotate({ format: "uuid" }).check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|[fF]{8}-[fF]{4}-[fF]{4}-[fF]{4}-[fF]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|[fF]{8}-[fF]{4}-[fF]{4}-[fF]{4}-[fF]{12})$",
      }),
    ),
  }))();
export type MailboxesCompleteImportUploadRequestJson = {
  readonly parts: globalThis.ReadonlyArray<{ readonly partNumber: number; readonly etag: string }>;
};
export const MailboxesCompleteImportUploadRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    parts: Schema.Array(
      Schema.Struct({
        partNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          )
          .check(
            Schema.isLessThanOrEqualTo(1024).annotate({
              expected: "a value less than or equal to 1024",
            }),
          ),
        etag: Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        )
          .check(
            Schema.isMaxCodePoints(256).annotate({
              expected: "a string with at most 256 code points",
            }),
          )
          .check(
            Schema.isMaxLength(256).annotate({ expected: "a value with a length of at most 256" }),
          ),
      }),
    )
      .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
      .check(
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
  }))();
export type MailboxesCompleteImportUpload200 = SuccessResponse;
export const MailboxesCompleteImportUpload200 = SuccessResponse;
export type MailboxesCompleteImportUpload400 = MalformedRequestError;
export const MailboxesCompleteImportUpload400 = MalformedRequestError;
export type MailboxesCompleteImportUpload401 = UnauthorizedError;
export const MailboxesCompleteImportUpload401 = UnauthorizedError;
export type MailboxesCompleteImportUpload403 = ForbiddenError;
export const MailboxesCompleteImportUpload403 = ForbiddenError;
export type MailboxesCompleteImportUpload404 = ResourceNotFoundError;
export const MailboxesCompleteImportUpload404 = ResourceNotFoundError;
export type MailboxesCompleteImportUpload409 = ConflictError;
export const MailboxesCompleteImportUpload409 = ConflictError;
export type MailboxesCompleteImportUpload422 = ValidationError;
export const MailboxesCompleteImportUpload422 = ValidationError;
export type MailboxesCompleteImportUpload500 = InternalError;
export const MailboxesCompleteImportUpload500 = InternalError;
export type MailboxesCompleteImportUpload504 = GatewayTimeoutError;
export const MailboxesCompleteImportUpload504 = GatewayTimeoutError;
export type MailboxesSignImportUploadPartsPathParams = {
  readonly id: MailboxId;
  readonly importId: string;
  readonly archiveId: string;
};
export const MailboxesSignImportUploadPartsPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: MailboxId,
    importId: Schema.String,
    archiveId: Schema.String.annotate({ format: "uuid" }).check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|[fF]{8}-[fF]{4}-[fF]{4}-[fF]{4}-[fF]{12})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|[fF]{8}-[fF]{4}-[fF]{4}-[fF]{4}-[fF]{12})$",
      }),
    ),
  }))();
export type MailboxesSignImportUploadPartsRequestJson = {
  readonly partNumbers: globalThis.ReadonlyArray<number>;
};
export const MailboxesSignImportUploadPartsRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    partNumbers: Schema.Array(
      Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(1024).annotate({
            expected: "a value less than or equal to 1024",
          }),
        ),
    )
      .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
      .check(Schema.isMaxLength(16).annotate({ expected: "a value with a length of at most 16" })),
  }))();
export type MailboxesSignImportUploadParts200 = {
  readonly parts: globalThis.ReadonlyArray<{
    readonly partNumber: number;
    readonly sizeBytes: number;
    readonly uploadUrl: __SamvaRuntimeSensitiveString;
  }>;
};
export const MailboxesSignImportUploadParts200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    parts: Schema.Array(
      Schema.Struct({
        partNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          )
          .check(
            Schema.isLessThanOrEqualTo(1024).annotate({
              expected: "a value less than or equal to 1024",
            }),
          ),
        sizeBytes: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isLessThanOrEqualTo(9007199254740991).annotate({
              expected: "a value less than or equal to 9007199254740991",
            }),
          )
          .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        uploadUrl: __SamvaRuntimeSensitiveString,
      }),
    ),
  }))();
export type MailboxesSignImportUploadParts400 = MalformedRequestError;
export const MailboxesSignImportUploadParts400 = MalformedRequestError;
export type MailboxesSignImportUploadParts401 = UnauthorizedError;
export const MailboxesSignImportUploadParts401 = UnauthorizedError;
export type MailboxesSignImportUploadParts403 = ForbiddenError;
export const MailboxesSignImportUploadParts403 = ForbiddenError;
export type MailboxesSignImportUploadParts404 = ResourceNotFoundError;
export const MailboxesSignImportUploadParts404 = ResourceNotFoundError;
export type MailboxesSignImportUploadParts409 = ConflictError;
export const MailboxesSignImportUploadParts409 = ConflictError;
export type MailboxesSignImportUploadParts422 = ValidationError;
export const MailboxesSignImportUploadParts422 = ValidationError;
export type MailboxesSignImportUploadParts500 = InternalError;
export const MailboxesSignImportUploadParts500 = InternalError;
export type MailboxesSignImportUploadParts504 = GatewayTimeoutError;
export const MailboxesSignImportUploadParts504 = GatewayTimeoutError;
export type MailboxesCreateImportUploadPathParams = { readonly id: MailboxId };
export const MailboxesCreateImportUploadPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId }))();
export type MailboxesCreateImportUploadRequestJson = {
  readonly importId?: string | null;
  readonly filename: string;
  readonly sizeBytes: number;
  readonly format: "gmail" | "apple" | "mbox";
  readonly mailboxPath?: string | null;
};
export const MailboxesCreateImportUploadRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    importId: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        ),
        Schema.Null,
      ]),
    ),
    filename: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({ expected: "a string with at most 255 code points" }),
      )
      .check(
        Schema.isMaxLength(255).annotate({ expected: "a value with a length of at most 255" }),
      ),
    sizeBytes: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isLessThanOrEqualTo(68719476736).annotate({
          expected: "a value less than or equal to 68719476736",
        }),
      )
      .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
    format: Schema.Union([
      Schema.Literal("gmail"),
      Schema.Literal("apple"),
      Schema.Literal("mbox"),
    ]),
    mailboxPath: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ).check(
          Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
        ),
        Schema.Null,
      ]),
    ),
  }))();
export type MailboxesCreateImportUpload200 = {
  readonly id: string;
  readonly archiveId: string;
  readonly partSizeBytes: number;
};
export const MailboxesCreateImportUpload200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: Schema.String,
    archiveId: Schema.String,
    partSizeBytes: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      )
      .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
  }))();
export type MailboxesCreateImportUpload400 = MalformedRequestError;
export const MailboxesCreateImportUpload400 = MalformedRequestError;
export type MailboxesCreateImportUpload401 = UnauthorizedError;
export const MailboxesCreateImportUpload401 = UnauthorizedError;
export type MailboxesCreateImportUpload402 = PaymentRequiredError;
export const MailboxesCreateImportUpload402 = PaymentRequiredError;
export type MailboxesCreateImportUpload403 = ForbiddenError;
export const MailboxesCreateImportUpload403 = ForbiddenError;
export type MailboxesCreateImportUpload404 = ResourceNotFoundError;
export const MailboxesCreateImportUpload404 = ResourceNotFoundError;
export type MailboxesCreateImportUpload409 = ConflictError;
export const MailboxesCreateImportUpload409 = ConflictError;
export type MailboxesCreateImportUpload422 = ValidationError;
export const MailboxesCreateImportUpload422 = ValidationError;
export type MailboxesCreateImportUpload500 = InternalError;
export const MailboxesCreateImportUpload500 = InternalError;
export type MailboxesCreateImportUpload502 = BillingProviderError;
export const MailboxesCreateImportUpload502 = BillingProviderError;
export type MailboxesCreateImportUpload504 = GatewayTimeoutError;
export const MailboxesCreateImportUpload504 = GatewayTimeoutError;
export type MailboxesListInvitesPathParams = { readonly id: MailboxId };
export const MailboxesListInvitesPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId }))();
export type MailboxesListInvitesQuery = { readonly limit?: number | null; readonly from?: string };
export const MailboxesListInvitesQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.annotate({ description: "Items per page: 20 by default, at most 100." })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          )
          .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        Schema.Null,
      ]),
    ),
    from: Schema.optionalKey(Schema.String),
  }))();
export type MailboxesListInvites200 = MailboxInviteList;
export const MailboxesListInvites200 = MailboxInviteList;
export type MailboxesListInvites400 = MalformedRequestError;
export const MailboxesListInvites400 = MalformedRequestError;
export type MailboxesListInvites401 = UnauthorizedError;
export const MailboxesListInvites401 = UnauthorizedError;
export type MailboxesListInvites403 = ForbiddenError;
export const MailboxesListInvites403 = ForbiddenError;
export type MailboxesListInvites404 = ResourceNotFoundError;
export const MailboxesListInvites404 = ResourceNotFoundError;
export type MailboxesListInvites422 = ValidationError;
export const MailboxesListInvites422 = ValidationError;
export type MailboxesListInvites500 = InternalError;
export const MailboxesListInvites500 = InternalError;
export type MailboxesListInvites504 = GatewayTimeoutError;
export const MailboxesListInvites504 = GatewayTimeoutError;
export type MailboxesListLabelsPathParams = { readonly id: MailboxId };
export const MailboxesListLabelsPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId }))();
export type MailboxesListLabels200 = MailboxLabelList;
export const MailboxesListLabels200 = MailboxLabelList;
export type MailboxesListLabels400 = MalformedRequestError;
export const MailboxesListLabels400 = MalformedRequestError;
export type MailboxesListLabels401 = UnauthorizedError;
export const MailboxesListLabels401 = UnauthorizedError;
export type MailboxesListLabels403 = ForbiddenError;
export const MailboxesListLabels403 = ForbiddenError;
export type MailboxesListLabels404 = ResourceNotFoundError;
export const MailboxesListLabels404 = ResourceNotFoundError;
export type MailboxesListLabels422 = ValidationError;
export const MailboxesListLabels422 = ValidationError;
export type MailboxesListLabels500 = InternalError;
export const MailboxesListLabels500 = InternalError;
export type MailboxesListLabels504 = GatewayTimeoutError;
export const MailboxesListLabels504 = GatewayTimeoutError;
export type MailboxesCreateLabelPathParams = { readonly id: MailboxId };
export const MailboxesCreateLabelPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId }))();
export type MailboxesCreateLabelRequestJson = {
  readonly slug: string;
  readonly displayName: string;
  readonly color?: "billing" | "domain" | "agent" | "routing" | "important" | "neutral" | null;
};
export const MailboxesCreateLabelRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    slug: Schema.String,
    displayName: Schema.String.check(
      Schema.isMaxCodePoints(40).annotate({ expected: "a string with at most 40 code points" }),
    ).check(Schema.isMaxLength(40).annotate({ expected: "a value with a length of at most 40" })),
    color: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          Schema.Literal("billing"),
          Schema.Literal("domain"),
          Schema.Literal("agent"),
          Schema.Literal("routing"),
          Schema.Literal("important"),
          Schema.Literal("neutral"),
        ]),
        Schema.Null,
      ]),
    ),
  }))();
export type MailboxesCreateLabel201 = MailboxLabel;
export const MailboxesCreateLabel201 = MailboxLabel;
export type MailboxesCreateLabel400 = MalformedRequestError;
export const MailboxesCreateLabel400 = MalformedRequestError;
export type MailboxesCreateLabel401 = UnauthorizedError;
export const MailboxesCreateLabel401 = UnauthorizedError;
export type MailboxesCreateLabel403 = ForbiddenError;
export const MailboxesCreateLabel403 = ForbiddenError;
export type MailboxesCreateLabel404 = ResourceNotFoundError;
export const MailboxesCreateLabel404 = ResourceNotFoundError;
export type MailboxesCreateLabel409 = ConflictError;
export const MailboxesCreateLabel409 = ConflictError;
export type MailboxesCreateLabel422 = ValidationError;
export const MailboxesCreateLabel422 = ValidationError;
export type MailboxesCreateLabel500 = InternalError;
export const MailboxesCreateLabel500 = InternalError;
export type MailboxesCreateLabel504 = GatewayTimeoutError;
export const MailboxesCreateLabel504 = GatewayTimeoutError;
export type MailboxesDeleteLabelPathParams = {
  readonly id: MailboxId;
  readonly labelId: MailboxLabelId;
};
export const MailboxesDeleteLabelPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, labelId: MailboxLabelId }))();
export type MailboxesDeleteLabel200 = SuccessResponse;
export const MailboxesDeleteLabel200 = SuccessResponse;
export type MailboxesDeleteLabel400 = MalformedRequestError;
export const MailboxesDeleteLabel400 = MalformedRequestError;
export type MailboxesDeleteLabel401 = UnauthorizedError;
export const MailboxesDeleteLabel401 = UnauthorizedError;
export type MailboxesDeleteLabel403 = ForbiddenError;
export const MailboxesDeleteLabel403 = ForbiddenError;
export type MailboxesDeleteLabel404 = ResourceNotFoundError;
export const MailboxesDeleteLabel404 = ResourceNotFoundError;
export type MailboxesDeleteLabel422 = ValidationError;
export const MailboxesDeleteLabel422 = ValidationError;
export type MailboxesDeleteLabel500 = InternalError;
export const MailboxesDeleteLabel500 = InternalError;
export type MailboxesDeleteLabel504 = GatewayTimeoutError;
export const MailboxesDeleteLabel504 = GatewayTimeoutError;
export type MailboxesUpdateLabelPathParams = {
  readonly id: MailboxId;
  readonly labelId: MailboxLabelId;
};
export const MailboxesUpdateLabelPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, labelId: MailboxLabelId }))();
export type MailboxesUpdateLabelRequestJson = {
  readonly displayName?: string | null;
  readonly color?: "billing" | "domain" | "agent" | "routing" | "important" | "neutral" | null;
};
export const MailboxesUpdateLabelRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    displayName: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMaxCodePoints(40).annotate({ expected: "a string with at most 40 code points" }),
        ).check(
          Schema.isMaxLength(40).annotate({ expected: "a value with a length of at most 40" }),
        ),
        Schema.Null,
      ]),
    ),
    color: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          Schema.Literal("billing"),
          Schema.Literal("domain"),
          Schema.Literal("agent"),
          Schema.Literal("routing"),
          Schema.Literal("important"),
          Schema.Literal("neutral"),
        ]),
        Schema.Null,
      ]),
    ),
  }))();
export type MailboxesUpdateLabel200 = MailboxLabel;
export const MailboxesUpdateLabel200 = MailboxLabel;
export type MailboxesUpdateLabel400 = MalformedRequestError;
export const MailboxesUpdateLabel400 = MalformedRequestError;
export type MailboxesUpdateLabel401 = UnauthorizedError;
export const MailboxesUpdateLabel401 = UnauthorizedError;
export type MailboxesUpdateLabel403 = ForbiddenError;
export const MailboxesUpdateLabel403 = ForbiddenError;
export type MailboxesUpdateLabel404 = ResourceNotFoundError;
export const MailboxesUpdateLabel404 = ResourceNotFoundError;
export type MailboxesUpdateLabel422 = ValidationError;
export const MailboxesUpdateLabel422 = ValidationError;
export type MailboxesUpdateLabel500 = InternalError;
export const MailboxesUpdateLabel500 = InternalError;
export type MailboxesUpdateLabel504 = GatewayTimeoutError;
export const MailboxesUpdateLabel504 = GatewayTimeoutError;
export type MailboxesSendMessagePathParams = { readonly id: MailboxId };
export const MailboxesSendMessagePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId }))();
export type MailboxesSendMessageHeaders = { readonly "idempotency-key"?: string };
export const MailboxesSendMessageHeaders = /* @__PURE__ */ (() =>
  Schema.Struct({
    "idempotency-key": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Optional key that makes a mailbox send idempotent for the calling key or member. Repeating the request with the same key and body returns the original action in its current state. Keep the key after a lost response. Reusing it with different content returns 409. Active actions retain their key. Ordinary terminal receipts remain replayable for 24 hours. Guarded follow-up keys stay bound to the original action.",
      }).check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]{1,255}$")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]{1,255}$",
        }),
      ),
    ),
  }))();
export type MailboxesSendMessageRequestJson = SendMailboxEmailPayload | SendMailboxChatPayload;
export const MailboxesSendMessageRequestJson = /* @__PURE__ */ (() =>
  Schema.Union([SendMailboxEmailPayload, SendMailboxChatPayload]))();
export type MailboxesSendMessage200 = MailboxSendReceipt;
export const MailboxesSendMessage200 = MailboxSendReceipt;
export type MailboxesSendMessage202 = MailboxPendingSendReceipt;
export const MailboxesSendMessage202 = MailboxPendingSendReceipt;
export type MailboxesSendMessage400 = MalformedRequestError;
export const MailboxesSendMessage400 = MalformedRequestError;
export type MailboxesSendMessage401 = UnauthorizedError;
export const MailboxesSendMessage401 = UnauthorizedError;
export type MailboxesSendMessage402 = PaymentRequiredError;
export const MailboxesSendMessage402 = PaymentRequiredError;
export type MailboxesSendMessage403 =
  | MailboxSendRefusedError
  | OnboardingReviewRequiredError
  | ForbiddenError
  | FlagDisabledError;
export const MailboxesSendMessage403 = /* @__PURE__ */ (() =>
  Schema.Union([
    MailboxSendRefusedError,
    OnboardingReviewRequiredError,
    ForbiddenError,
    FlagDisabledError,
  ]))();
export type MailboxesSendMessage404 = ResourceNotFoundError;
export const MailboxesSendMessage404 = ResourceNotFoundError;
export type MailboxesSendMessage409 = MailboxSendConflictError | ConflictError;
export const MailboxesSendMessage409 = /* @__PURE__ */ (() =>
  Schema.Union([MailboxSendConflictError, ConflictError]))();
export type MailboxesSendMessage422 = WhatsAppServiceWindowClosedError | ValidationError;
export const MailboxesSendMessage422 = /* @__PURE__ */ (() =>
  Schema.Union([WhatsAppServiceWindowClosedError, ValidationError]))();
export type MailboxesSendMessage429 = RateLimitedError;
export const MailboxesSendMessage429 = RateLimitedError;
export type MailboxesSendMessage500 = InternalError;
export const MailboxesSendMessage500 = InternalError;
export type MailboxesSendMessage502 = BillingProviderError;
export const MailboxesSendMessage502 = BillingProviderError;
export type MailboxesSendMessage503 = SenderNotReadyError;
export const MailboxesSendMessage503 = SenderNotReadyError;
export type MailboxesSendMessage504 = GatewayTimeoutError;
export const MailboxesSendMessage504 = GatewayTimeoutError;
export type MailboxesGetMessagePathParams = {
  readonly id: MailboxId;
  readonly messageId: MessageId;
};
export const MailboxesGetMessagePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, messageId: MessageId }))();
export type MailboxesGetMessage200 = MailboxMessage;
export const MailboxesGetMessage200 = MailboxMessage;
export type MailboxesGetMessage400 = MalformedRequestError;
export const MailboxesGetMessage400 = MalformedRequestError;
export type MailboxesGetMessage401 = UnauthorizedError;
export const MailboxesGetMessage401 = UnauthorizedError;
export type MailboxesGetMessage403 = ForbiddenError;
export const MailboxesGetMessage403 = ForbiddenError;
export type MailboxesGetMessage404 = ResourceNotFoundError;
export const MailboxesGetMessage404 = ResourceNotFoundError;
export type MailboxesGetMessage422 = ValidationError;
export const MailboxesGetMessage422 = ValidationError;
export type MailboxesGetMessage500 = InternalError;
export const MailboxesGetMessage500 = InternalError;
export type MailboxesGetMessage504 = GatewayTimeoutError;
export const MailboxesGetMessage504 = GatewayTimeoutError;
export type MailboxesGetMessageAttachmentPathParams = {
  readonly id: MailboxId;
  readonly messageId: MessageId;
  readonly attachmentId: AttachmentId;
};
export const MailboxesGetMessageAttachmentPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, messageId: MessageId, attachmentId: AttachmentId }))();
export type MailboxesGetMessageAttachment200 = MailboxDownloadUrl;
export const MailboxesGetMessageAttachment200 = MailboxDownloadUrl;
export type MailboxesGetMessageAttachment400 = MalformedRequestError;
export const MailboxesGetMessageAttachment400 = MalformedRequestError;
export type MailboxesGetMessageAttachment401 = UnauthorizedError;
export const MailboxesGetMessageAttachment401 = UnauthorizedError;
export type MailboxesGetMessageAttachment403 = ForbiddenError;
export const MailboxesGetMessageAttachment403 = ForbiddenError;
export type MailboxesGetMessageAttachment404 = ResourceNotFoundError;
export const MailboxesGetMessageAttachment404 = ResourceNotFoundError;
export type MailboxesGetMessageAttachment422 = ValidationError;
export const MailboxesGetMessageAttachment422 = ValidationError;
export type MailboxesGetMessageAttachment500 = InternalError;
export const MailboxesGetMessageAttachment500 = InternalError;
export type MailboxesGetMessageAttachment504 = GatewayTimeoutError;
export const MailboxesGetMessageAttachment504 = GatewayTimeoutError;
export type MailboxesCopyMessageAttachmentPathParams = {
  readonly id: MailboxId;
  readonly messageId: MessageId;
  readonly attachmentId: AttachmentId;
};
export const MailboxesCopyMessageAttachmentPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, messageId: MessageId, attachmentId: AttachmentId }))();
export type MailboxesCopyMessageAttachment201 = MailboxCopiedAttachment;
export const MailboxesCopyMessageAttachment201 = MailboxCopiedAttachment;
export type MailboxesCopyMessageAttachment400 = MalformedRequestError;
export const MailboxesCopyMessageAttachment400 = MalformedRequestError;
export type MailboxesCopyMessageAttachment401 = UnauthorizedError;
export const MailboxesCopyMessageAttachment401 = UnauthorizedError;
export type MailboxesCopyMessageAttachment403 = ForbiddenError;
export const MailboxesCopyMessageAttachment403 = ForbiddenError;
export type MailboxesCopyMessageAttachment404 = ResourceNotFoundError;
export const MailboxesCopyMessageAttachment404 = ResourceNotFoundError;
export type MailboxesCopyMessageAttachment409 = ConflictError;
export const MailboxesCopyMessageAttachment409 = ConflictError;
export type MailboxesCopyMessageAttachment422 = ValidationError;
export const MailboxesCopyMessageAttachment422 = ValidationError;
export type MailboxesCopyMessageAttachment500 = InternalError;
export const MailboxesCopyMessageAttachment500 = InternalError;
export type MailboxesCopyMessageAttachment504 = GatewayTimeoutError;
export const MailboxesCopyMessageAttachment504 = GatewayTimeoutError;
export type MailboxesForwardPathParams = { readonly id: MailboxId; readonly messageId: MessageId };
export const MailboxesForwardPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, messageId: MessageId }))();
export type MailboxesForwardHeaders = { readonly "idempotency-key"?: string };
export const MailboxesForwardHeaders = /* @__PURE__ */ (() =>
  Schema.Struct({
    "idempotency-key": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Optional key that makes a mailbox send idempotent for the calling key or member. Repeating the request with the same key and body returns the original action in its current state. Keep the key after a lost response. Reusing it with different content returns 409. Active actions retain their key. Ordinary terminal receipts remain replayable for 24 hours. Guarded follow-up keys stay bound to the original action.",
      }).check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]{1,255}$")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]{1,255}$",
        }),
      ),
    ),
  }))();
export type MailboxesForwardRequestJson = {
  readonly to: readonly [string, ...globalThis.Array<string>];
  readonly cc?: globalThis.ReadonlyArray<string> | null;
  readonly bcc?: globalThis.ReadonlyArray<string> | null;
  readonly text?: string | null;
  readonly html?: string | null;
  readonly attachments?: globalThis.ReadonlyArray<EmailAttachment> | null;
};
export const MailboxesForwardRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    to: Schema.TupleWithRest(Schema.Tuple([Schema.String]), [Schema.String]),
    cc: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
    bcc: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
    text: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    html: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    attachments: Schema.optionalKey(
      Schema.Union([
        Schema.Array(EmailAttachment).check(
          Schema.isMaxLength(10).annotate({ expected: "a value with a length of at most 10" }),
        ),
        Schema.Null,
      ]),
    ),
  }))();
export type MailboxesForward200 = MailboxSendReceipt;
export const MailboxesForward200 = MailboxSendReceipt;
export type MailboxesForward202 = MailboxPendingSendReceipt;
export const MailboxesForward202 = MailboxPendingSendReceipt;
export type MailboxesForward400 = MalformedRequestError;
export const MailboxesForward400 = MalformedRequestError;
export type MailboxesForward401 = UnauthorizedError;
export const MailboxesForward401 = UnauthorizedError;
export type MailboxesForward402 = PaymentRequiredError;
export const MailboxesForward402 = PaymentRequiredError;
export type MailboxesForward403 =
  | MailboxSendRefusedError
  | OnboardingReviewRequiredError
  | ForbiddenError;
export const MailboxesForward403 = /* @__PURE__ */ (() =>
  Schema.Union([MailboxSendRefusedError, OnboardingReviewRequiredError, ForbiddenError]))();
export type MailboxesForward404 = ResourceNotFoundError;
export const MailboxesForward404 = ResourceNotFoundError;
export type MailboxesForward409 = MailboxSendConflictError | ConflictError;
export const MailboxesForward409 = /* @__PURE__ */ (() =>
  Schema.Union([MailboxSendConflictError, ConflictError]))();
export type MailboxesForward422 = WhatsAppServiceWindowClosedError | ValidationError;
export const MailboxesForward422 = /* @__PURE__ */ (() =>
  Schema.Union([WhatsAppServiceWindowClosedError, ValidationError]))();
export type MailboxesForward429 = RateLimitedError;
export const MailboxesForward429 = RateLimitedError;
export type MailboxesForward500 = InternalError;
export const MailboxesForward500 = InternalError;
export type MailboxesForward502 = BillingProviderError;
export const MailboxesForward502 = BillingProviderError;
export type MailboxesForward503 = SenderNotReadyError;
export const MailboxesForward503 = SenderNotReadyError;
export type MailboxesForward504 = GatewayTimeoutError;
export const MailboxesForward504 = GatewayTimeoutError;
export type MailboxesGetMessageRawPathParams = {
  readonly id: MailboxId;
  readonly messageId: MessageId;
};
export const MailboxesGetMessageRawPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, messageId: MessageId }))();
export type MailboxesGetMessageRaw200 = MailboxDownloadUrl;
export const MailboxesGetMessageRaw200 = MailboxDownloadUrl;
export type MailboxesGetMessageRaw400 = MalformedRequestError;
export const MailboxesGetMessageRaw400 = MalformedRequestError;
export type MailboxesGetMessageRaw401 = UnauthorizedError;
export const MailboxesGetMessageRaw401 = UnauthorizedError;
export type MailboxesGetMessageRaw403 = ForbiddenError;
export const MailboxesGetMessageRaw403 = ForbiddenError;
export type MailboxesGetMessageRaw404 = ResourceNotFoundError;
export const MailboxesGetMessageRaw404 = ResourceNotFoundError;
export type MailboxesGetMessageRaw422 = ValidationError;
export const MailboxesGetMessageRaw422 = ValidationError;
export type MailboxesGetMessageRaw500 = InternalError;
export const MailboxesGetMessageRaw500 = InternalError;
export type MailboxesGetMessageRaw504 = GatewayTimeoutError;
export const MailboxesGetMessageRaw504 = GatewayTimeoutError;
export type MailboxesReplyPathParams = { readonly id: MailboxId; readonly messageId: MessageId };
export const MailboxesReplyPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, messageId: MessageId }))();
export type MailboxesReplyHeaders = { readonly "idempotency-key"?: string };
export const MailboxesReplyHeaders = /* @__PURE__ */ (() =>
  Schema.Struct({
    "idempotency-key": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Optional key that makes a mailbox send idempotent for the calling key or member. Repeating the request with the same key and body returns the original action in its current state. Keep the key after a lost response. Reusing it with different content returns 409. Active actions retain their key. Ordinary terminal receipts remain replayable for 24 hours. Guarded follow-up keys stay bound to the original action.",
      }).check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]{1,255}$")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]{1,255}$",
        }),
      ),
    ),
  }))();
export type MailboxesReplyRequestJson = ReplyMailboxEmailPayload | ReplyMailboxChatPayload;
export const MailboxesReplyRequestJson = /* @__PURE__ */ (() =>
  Schema.Union([ReplyMailboxEmailPayload, ReplyMailboxChatPayload]))();
export type MailboxesReply200 = MailboxSendReceipt;
export const MailboxesReply200 = MailboxSendReceipt;
export type MailboxesReply202 = MailboxPendingSendReceipt;
export const MailboxesReply202 = MailboxPendingSendReceipt;
export type MailboxesReply400 = MalformedRequestError;
export const MailboxesReply400 = MalformedRequestError;
export type MailboxesReply401 = UnauthorizedError;
export const MailboxesReply401 = UnauthorizedError;
export type MailboxesReply402 = PaymentRequiredError;
export const MailboxesReply402 = PaymentRequiredError;
export type MailboxesReply403 =
  | MailboxSendRefusedError
  | OnboardingReviewRequiredError
  | ForbiddenError
  | FlagDisabledError;
export const MailboxesReply403 = /* @__PURE__ */ (() =>
  Schema.Union([
    MailboxSendRefusedError,
    OnboardingReviewRequiredError,
    ForbiddenError,
    FlagDisabledError,
  ]))();
export type MailboxesReply404 = ResourceNotFoundError;
export const MailboxesReply404 = ResourceNotFoundError;
export type MailboxesReply409 = MailboxSendConflictError | ConflictError;
export const MailboxesReply409 = /* @__PURE__ */ (() =>
  Schema.Union([MailboxSendConflictError, ConflictError]))();
export type MailboxesReply422 = WhatsAppServiceWindowClosedError | ValidationError;
export const MailboxesReply422 = /* @__PURE__ */ (() =>
  Schema.Union([WhatsAppServiceWindowClosedError, ValidationError]))();
export type MailboxesReply429 = RateLimitedError;
export const MailboxesReply429 = RateLimitedError;
export type MailboxesReply500 = InternalError;
export const MailboxesReply500 = InternalError;
export type MailboxesReply502 = BillingProviderError;
export const MailboxesReply502 = BillingProviderError;
export type MailboxesReply503 = SenderNotReadyError;
export const MailboxesReply503 = SenderNotReadyError;
export type MailboxesReply504 = GatewayTimeoutError;
export const MailboxesReply504 = GatewayTimeoutError;
export type MailboxesReplyAllPathParams = { readonly id: MailboxId; readonly messageId: MessageId };
export const MailboxesReplyAllPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, messageId: MessageId }))();
export type MailboxesReplyAllHeaders = { readonly "idempotency-key"?: string };
export const MailboxesReplyAllHeaders = /* @__PURE__ */ (() =>
  Schema.Struct({
    "idempotency-key": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Optional key that makes a mailbox send idempotent for the calling key or member. Repeating the request with the same key and body returns the original action in its current state. Keep the key after a lost response. Reusing it with different content returns 409. Active actions retain their key. Ordinary terminal receipts remain replayable for 24 hours. Guarded follow-up keys stay bound to the original action.",
      }).check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]{1,255}$")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]{1,255}$",
        }),
      ),
    ),
  }))();
export type MailboxesReplyAllRequestJson = ReplyMailboxEmailPayload | ReplyMailboxChatPayload;
export const MailboxesReplyAllRequestJson = /* @__PURE__ */ (() =>
  Schema.Union([ReplyMailboxEmailPayload, ReplyMailboxChatPayload]))();
export type MailboxesReplyAll200 = MailboxSendReceipt;
export const MailboxesReplyAll200 = MailboxSendReceipt;
export type MailboxesReplyAll202 = MailboxPendingSendReceipt;
export const MailboxesReplyAll202 = MailboxPendingSendReceipt;
export type MailboxesReplyAll400 = MalformedRequestError;
export const MailboxesReplyAll400 = MalformedRequestError;
export type MailboxesReplyAll401 = UnauthorizedError;
export const MailboxesReplyAll401 = UnauthorizedError;
export type MailboxesReplyAll402 = PaymentRequiredError;
export const MailboxesReplyAll402 = PaymentRequiredError;
export type MailboxesReplyAll403 =
  | MailboxSendRefusedError
  | OnboardingReviewRequiredError
  | ForbiddenError
  | FlagDisabledError;
export const MailboxesReplyAll403 = /* @__PURE__ */ (() =>
  Schema.Union([
    MailboxSendRefusedError,
    OnboardingReviewRequiredError,
    ForbiddenError,
    FlagDisabledError,
  ]))();
export type MailboxesReplyAll404 = ResourceNotFoundError;
export const MailboxesReplyAll404 = ResourceNotFoundError;
export type MailboxesReplyAll409 = MailboxSendConflictError | ConflictError;
export const MailboxesReplyAll409 = /* @__PURE__ */ (() =>
  Schema.Union([MailboxSendConflictError, ConflictError]))();
export type MailboxesReplyAll422 = WhatsAppServiceWindowClosedError | ValidationError;
export const MailboxesReplyAll422 = /* @__PURE__ */ (() =>
  Schema.Union([WhatsAppServiceWindowClosedError, ValidationError]))();
export type MailboxesReplyAll429 = RateLimitedError;
export const MailboxesReplyAll429 = RateLimitedError;
export type MailboxesReplyAll500 = InternalError;
export const MailboxesReplyAll500 = InternalError;
export type MailboxesReplyAll502 = BillingProviderError;
export const MailboxesReplyAll502 = BillingProviderError;
export type MailboxesReplyAll503 = SenderNotReadyError;
export const MailboxesReplyAll503 = SenderNotReadyError;
export type MailboxesReplyAll504 = GatewayTimeoutError;
export const MailboxesReplyAll504 = GatewayTimeoutError;
export type MailboxesRsvpPathParams = { readonly id: MailboxId; readonly messageId: MessageId };
export const MailboxesRsvpPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, messageId: MessageId }))();
export type MailboxesRsvpHeaders = { readonly "idempotency-key"?: string };
export const MailboxesRsvpHeaders = /* @__PURE__ */ (() =>
  Schema.Struct({
    "idempotency-key": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Optional key that makes a mailbox send idempotent for the calling key or member. Repeating the request with the same key and body returns the original action in its current state. Keep the key after a lost response. Reusing it with different content returns 409. Active actions retain their key. Ordinary terminal receipts remain replayable for 24 hours. Guarded follow-up keys stay bound to the original action.",
      }).check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]{1,255}$")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]{1,255}$",
        }),
      ),
    ),
  }))();
export type MailboxesRsvpRequestJson = {
  readonly response: MailboxRsvpResponse;
  readonly occurrence?: string | null;
};
export const MailboxesRsvpRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    response: MailboxRsvpResponse,
    occurrence: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "Which of the message's invites to answer, as an invite's `occurrence`: null answers the whole series (or a single event), a date-time answers the one occurrence whose RECURRENCE-ID is that instant. Omitted, the message's `invite` is answered. An occurrence the message carries no invite for is refused (422, `ValidationError`).",
      }),
    ),
  }))();
export type MailboxesRsvp200 = MailboxSendReceipt;
export const MailboxesRsvp200 = MailboxSendReceipt;
export type MailboxesRsvp202 = MailboxPendingSendReceipt;
export const MailboxesRsvp202 = MailboxPendingSendReceipt;
export type MailboxesRsvp400 = MalformedRequestError;
export const MailboxesRsvp400 = MalformedRequestError;
export type MailboxesRsvp401 = UnauthorizedError;
export const MailboxesRsvp401 = UnauthorizedError;
export type MailboxesRsvp402 = PaymentRequiredError;
export const MailboxesRsvp402 = PaymentRequiredError;
export type MailboxesRsvp403 =
  | MailboxSendRefusedError
  | OnboardingReviewRequiredError
  | ForbiddenError;
export const MailboxesRsvp403 = /* @__PURE__ */ (() =>
  Schema.Union([MailboxSendRefusedError, OnboardingReviewRequiredError, ForbiddenError]))();
export type MailboxesRsvp404 = ResourceNotFoundError;
export const MailboxesRsvp404 = ResourceNotFoundError;
export type MailboxesRsvp409 = MailboxSendConflictError | ConflictError;
export const MailboxesRsvp409 = /* @__PURE__ */ (() =>
  Schema.Union([MailboxSendConflictError, ConflictError]))();
export type MailboxesRsvp422 = WhatsAppServiceWindowClosedError | ValidationError;
export const MailboxesRsvp422 = /* @__PURE__ */ (() =>
  Schema.Union([WhatsAppServiceWindowClosedError, ValidationError]))();
export type MailboxesRsvp429 = RateLimitedError;
export const MailboxesRsvp429 = RateLimitedError;
export type MailboxesRsvp500 = InternalError;
export const MailboxesRsvp500 = InternalError;
export type MailboxesRsvp502 = BillingProviderError;
export const MailboxesRsvp502 = BillingProviderError;
export type MailboxesRsvp503 = SenderNotReadyError;
export const MailboxesRsvp503 = SenderNotReadyError;
export type MailboxesRsvp504 = GatewayTimeoutError;
export const MailboxesRsvp504 = GatewayTimeoutError;
export type MailboxesPausePathParams = { readonly id: MailboxId };
export const MailboxesPausePathParams = /* @__PURE__ */ (() => Schema.Struct({ id: MailboxId }))();
export type MailboxesPause200 = Mailbox;
export const MailboxesPause200 = Mailbox;
export type MailboxesPause400 = MalformedRequestError;
export const MailboxesPause400 = MalformedRequestError;
export type MailboxesPause401 = UnauthorizedError;
export const MailboxesPause401 = UnauthorizedError;
export type MailboxesPause403 = ForbiddenError;
export const MailboxesPause403 = ForbiddenError;
export type MailboxesPause404 = ResourceNotFoundError;
export const MailboxesPause404 = ResourceNotFoundError;
export type MailboxesPause422 = ValidationError;
export const MailboxesPause422 = ValidationError;
export type MailboxesPause500 = InternalError;
export const MailboxesPause500 = InternalError;
export type MailboxesPause504 = GatewayTimeoutError;
export const MailboxesPause504 = GatewayTimeoutError;
export type MailboxesResumePathParams = { readonly id: MailboxId };
export const MailboxesResumePathParams = /* @__PURE__ */ (() => Schema.Struct({ id: MailboxId }))();
export type MailboxesResume200 = Mailbox;
export const MailboxesResume200 = Mailbox;
export type MailboxesResume400 = MalformedRequestError;
export const MailboxesResume400 = MalformedRequestError;
export type MailboxesResume401 = UnauthorizedError;
export const MailboxesResume401 = UnauthorizedError;
export type MailboxesResume403 = ForbiddenError;
export const MailboxesResume403 = ForbiddenError;
export type MailboxesResume404 = ResourceNotFoundError;
export const MailboxesResume404 = ResourceNotFoundError;
export type MailboxesResume422 = ValidationError;
export const MailboxesResume422 = ValidationError;
export type MailboxesResume500 = InternalError;
export const MailboxesResume500 = InternalError;
export type MailboxesResume504 = GatewayTimeoutError;
export const MailboxesResume504 = GatewayTimeoutError;
export type MailboxesListScheduledSendsPathParams = { readonly id: MailboxId };
export const MailboxesListScheduledSendsPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId }))();
export type MailboxesListScheduledSendsQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
};
export const MailboxesListScheduledSendsQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.annotate({ description: "Items per page: 20 by default, at most 100." })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          )
          .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        Schema.Null,
      ]),
    ),
    cursor: Schema.optionalKey(Schema.String),
  }))();
export type MailboxesListScheduledSends200 = MailboxScheduledSendPage;
export const MailboxesListScheduledSends200 = MailboxScheduledSendPage;
export type MailboxesListScheduledSends400 = MalformedRequestError;
export const MailboxesListScheduledSends400 = MalformedRequestError;
export type MailboxesListScheduledSends401 = UnauthorizedError;
export const MailboxesListScheduledSends401 = UnauthorizedError;
export type MailboxesListScheduledSends403 = ForbiddenError;
export const MailboxesListScheduledSends403 = ForbiddenError;
export type MailboxesListScheduledSends404 = ResourceNotFoundError;
export const MailboxesListScheduledSends404 = ResourceNotFoundError;
export type MailboxesListScheduledSends422 = ValidationError;
export const MailboxesListScheduledSends422 = ValidationError;
export type MailboxesListScheduledSends500 = InternalError;
export const MailboxesListScheduledSends500 = InternalError;
export type MailboxesListScheduledSends504 = GatewayTimeoutError;
export const MailboxesListScheduledSends504 = GatewayTimeoutError;
export type MailboxesUnscheduleSendPathParams = {
  readonly id: MailboxId;
  readonly outboxId: MailOutboxItemId;
};
export const MailboxesUnscheduleSendPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, outboxId: MailOutboxItemId }))();
export type MailboxesUnscheduleSendRequestJson = {
  readonly idempotencyKey: string;
  readonly base: string;
  readonly expectedRevision: number;
};
export const MailboxesUnscheduleSendRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    idempotencyKey: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]{8,128}$", "u")).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9_-]{8,128}$",
      }),
    ),
    base: Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[A-Za-z0-9_-]{1,64}\\.(0|[1-9]\\d{0,15})\\.[A-Za-z0-9_-]{1,64}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[A-Za-z0-9_-]{1,64}\\.(0|[1-9]\\d{0,15})\\.[A-Za-z0-9_-]{1,64}$",
      }),
    ),
    expectedRevision: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
  }))();
export type MailboxesUnscheduleSend200 = MailCommandReceipt;
export const MailboxesUnscheduleSend200 = MailCommandReceipt;
export type MailboxesUnscheduleSend400 = MalformedRequestError;
export const MailboxesUnscheduleSend400 = MalformedRequestError;
export type MailboxesUnscheduleSend401 = UnauthorizedError;
export const MailboxesUnscheduleSend401 = UnauthorizedError;
export type MailboxesUnscheduleSend403 = ForbiddenError;
export const MailboxesUnscheduleSend403 = ForbiddenError;
export type MailboxesUnscheduleSend404 = ResourceNotFoundError;
export const MailboxesUnscheduleSend404 = ResourceNotFoundError;
export type MailboxesUnscheduleSend409 = ConflictError;
export const MailboxesUnscheduleSend409 = ConflictError;
export type MailboxesUnscheduleSend422 = ValidationError;
export const MailboxesUnscheduleSend422 = ValidationError;
export type MailboxesUnscheduleSend429 = RateLimitedError;
export const MailboxesUnscheduleSend429 = RateLimitedError;
export type MailboxesUnscheduleSend500 = InternalError;
export const MailboxesUnscheduleSend500 = InternalError;
export type MailboxesUnscheduleSend504 = GatewayTimeoutError;
export const MailboxesUnscheduleSend504 = GatewayTimeoutError;
export type MailboxesRescheduleSendPathParams = {
  readonly id: MailboxId;
  readonly outboxId: MailOutboxItemId;
};
export const MailboxesRescheduleSendPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, outboxId: MailOutboxItemId }))();
export type MailboxesRescheduleSendRequestJson = {
  readonly idempotencyKey: string;
  readonly base: string;
  readonly expectedRevision: number;
  readonly sendAt: string;
};
export const MailboxesRescheduleSendRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    idempotencyKey: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]{8,128}$", "u")).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9_-]{8,128}$",
      }),
    ),
    base: Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[A-Za-z0-9_-]{1,64}\\.(0|[1-9]\\d{0,15})\\.[A-Za-z0-9_-]{1,64}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[A-Za-z0-9_-]{1,64}\\.(0|[1-9]\\d{0,15})\\.[A-Za-z0-9_-]{1,64}$",
      }),
    ),
    expectedRevision: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    sendAt: Schema.String,
  }))();
export type MailboxesRescheduleSend200 = MailCommandReceipt;
export const MailboxesRescheduleSend200 = MailCommandReceipt;
export type MailboxesRescheduleSend400 = MalformedRequestError;
export const MailboxesRescheduleSend400 = MalformedRequestError;
export type MailboxesRescheduleSend401 = UnauthorizedError;
export const MailboxesRescheduleSend401 = UnauthorizedError;
export type MailboxesRescheduleSend403 = ForbiddenError;
export const MailboxesRescheduleSend403 = ForbiddenError;
export type MailboxesRescheduleSend404 = ResourceNotFoundError;
export const MailboxesRescheduleSend404 = ResourceNotFoundError;
export type MailboxesRescheduleSend409 = ConflictError;
export const MailboxesRescheduleSend409 = ConflictError;
export type MailboxesRescheduleSend422 = ValidationError;
export const MailboxesRescheduleSend422 = ValidationError;
export type MailboxesRescheduleSend429 = RateLimitedError;
export const MailboxesRescheduleSend429 = RateLimitedError;
export type MailboxesRescheduleSend500 = InternalError;
export const MailboxesRescheduleSend500 = InternalError;
export type MailboxesRescheduleSend504 = GatewayTimeoutError;
export const MailboxesRescheduleSend504 = GatewayTimeoutError;
export type MailboxesSendScheduledNowPathParams = {
  readonly id: MailboxId;
  readonly outboxId: MailOutboxItemId;
};
export const MailboxesSendScheduledNowPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, outboxId: MailOutboxItemId }))();
export type MailboxesSendScheduledNowRequestJson = {
  readonly idempotencyKey: string;
  readonly base: string;
  readonly expectedRevision: number;
};
export const MailboxesSendScheduledNowRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    idempotencyKey: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]{8,128}$", "u")).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9_-]{8,128}$",
      }),
    ),
    base: Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[A-Za-z0-9_-]{1,64}\\.(0|[1-9]\\d{0,15})\\.[A-Za-z0-9_-]{1,64}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[A-Za-z0-9_-]{1,64}\\.(0|[1-9]\\d{0,15})\\.[A-Za-z0-9_-]{1,64}$",
      }),
    ),
    expectedRevision: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
  }))();
export type MailboxesSendScheduledNow200 = MailCommandReceipt;
export const MailboxesSendScheduledNow200 = MailCommandReceipt;
export type MailboxesSendScheduledNow400 = MalformedRequestError;
export const MailboxesSendScheduledNow400 = MalformedRequestError;
export type MailboxesSendScheduledNow401 = UnauthorizedError;
export const MailboxesSendScheduledNow401 = UnauthorizedError;
export type MailboxesSendScheduledNow403 = ForbiddenError;
export const MailboxesSendScheduledNow403 = ForbiddenError;
export type MailboxesSendScheduledNow404 = ResourceNotFoundError;
export const MailboxesSendScheduledNow404 = ResourceNotFoundError;
export type MailboxesSendScheduledNow409 = ConflictError;
export const MailboxesSendScheduledNow409 = ConflictError;
export type MailboxesSendScheduledNow422 = ValidationError;
export const MailboxesSendScheduledNow422 = ValidationError;
export type MailboxesSendScheduledNow429 = RateLimitedError;
export const MailboxesSendScheduledNow429 = RateLimitedError;
export type MailboxesSendScheduledNow500 = InternalError;
export const MailboxesSendScheduledNow500 = InternalError;
export type MailboxesSendScheduledNow504 = GatewayTimeoutError;
export const MailboxesSendScheduledNow504 = GatewayTimeoutError;
export type MailboxesGetSendingStatusPathParams = { readonly id: MailboxId };
export const MailboxesGetSendingStatusPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId }))();
export type MailboxesGetSendingStatus200 = MailboxSendingStatus;
export const MailboxesGetSendingStatus200 = MailboxSendingStatus;
export type MailboxesGetSendingStatus400 = MalformedRequestError;
export const MailboxesGetSendingStatus400 = MalformedRequestError;
export type MailboxesGetSendingStatus401 = UnauthorizedError;
export const MailboxesGetSendingStatus401 = UnauthorizedError;
export type MailboxesGetSendingStatus403 = ForbiddenError;
export const MailboxesGetSendingStatus403 = ForbiddenError;
export type MailboxesGetSendingStatus404 = ResourceNotFoundError;
export const MailboxesGetSendingStatus404 = ResourceNotFoundError;
export type MailboxesGetSendingStatus422 = ValidationError;
export const MailboxesGetSendingStatus422 = ValidationError;
export type MailboxesGetSendingStatus500 = InternalError;
export const MailboxesGetSendingStatus500 = InternalError;
export type MailboxesGetSendingStatus504 = GatewayTimeoutError;
export const MailboxesGetSendingStatus504 = GatewayTimeoutError;
export type MailboxesEmptySpamPathParams = { readonly id: MailboxId };
export const MailboxesEmptySpamPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId }))();
export type MailboxesEmptySpam202 = MailboxEmptySpamAccepted;
export const MailboxesEmptySpam202 = MailboxEmptySpamAccepted;
export type MailboxesEmptySpam400 = MalformedRequestError;
export const MailboxesEmptySpam400 = MalformedRequestError;
export type MailboxesEmptySpam401 = UnauthorizedError;
export const MailboxesEmptySpam401 = UnauthorizedError;
export type MailboxesEmptySpam403 = ForbiddenError;
export const MailboxesEmptySpam403 = ForbiddenError;
export type MailboxesEmptySpam404 = ResourceNotFoundError;
export const MailboxesEmptySpam404 = ResourceNotFoundError;
export type MailboxesEmptySpam422 = ValidationError;
export const MailboxesEmptySpam422 = ValidationError;
export type MailboxesEmptySpam500 = InternalError;
export const MailboxesEmptySpam500 = InternalError;
export type MailboxesEmptySpam504 = GatewayTimeoutError;
export const MailboxesEmptySpam504 = GatewayTimeoutError;
export type MailboxesListSpamHeldPathParams = { readonly id: MailboxId };
export const MailboxesListSpamHeldPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId }))();
export type MailboxesListSpamHeldQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
  readonly after?: string;
  readonly before?: string;
};
export const MailboxesListSpamHeldQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.annotate({ description: "Items per page: 20 by default, at most 100." })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          )
          .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        Schema.Null,
      ]),
    ),
    cursor: Schema.optionalKey(Schema.String),
    after: Schema.optionalKey(Schema.String),
    before: Schema.optionalKey(Schema.String),
  }))();
export type MailboxesListSpamHeld200 = MailboxSpamHeldPage;
export const MailboxesListSpamHeld200 = MailboxSpamHeldPage;
export type MailboxesListSpamHeld400 = MalformedRequestError;
export const MailboxesListSpamHeld400 = MalformedRequestError;
export type MailboxesListSpamHeld401 = UnauthorizedError;
export const MailboxesListSpamHeld401 = UnauthorizedError;
export type MailboxesListSpamHeld403 = ForbiddenError;
export const MailboxesListSpamHeld403 = ForbiddenError;
export type MailboxesListSpamHeld404 = ResourceNotFoundError;
export const MailboxesListSpamHeld404 = ResourceNotFoundError;
export type MailboxesListSpamHeld422 = ValidationError;
export const MailboxesListSpamHeld422 = ValidationError;
export type MailboxesListSpamHeld500 = InternalError;
export const MailboxesListSpamHeld500 = InternalError;
export type MailboxesListSpamHeld504 = GatewayTimeoutError;
export const MailboxesListSpamHeld504 = GatewayTimeoutError;
export type MailboxesDiscardSpamHeldPathParams = {
  readonly id: MailboxId;
  readonly messageId: MessageId;
};
export const MailboxesDiscardSpamHeldPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, messageId: MessageId }))();
export type MailboxesDiscardSpamHeld200 = MailboxSpamHeldMessage;
export const MailboxesDiscardSpamHeld200 = MailboxSpamHeldMessage;
export type MailboxesDiscardSpamHeld400 = MalformedRequestError;
export const MailboxesDiscardSpamHeld400 = MalformedRequestError;
export type MailboxesDiscardSpamHeld401 = UnauthorizedError;
export const MailboxesDiscardSpamHeld401 = UnauthorizedError;
export type MailboxesDiscardSpamHeld403 = ForbiddenError;
export const MailboxesDiscardSpamHeld403 = ForbiddenError;
export type MailboxesDiscardSpamHeld404 = ResourceNotFoundError;
export const MailboxesDiscardSpamHeld404 = ResourceNotFoundError;
export type MailboxesDiscardSpamHeld422 = ValidationError;
export const MailboxesDiscardSpamHeld422 = ValidationError;
export type MailboxesDiscardSpamHeld500 = InternalError;
export const MailboxesDiscardSpamHeld500 = InternalError;
export type MailboxesDiscardSpamHeld502 = BillingProviderError;
export const MailboxesDiscardSpamHeld502 = BillingProviderError;
export type MailboxesDiscardSpamHeld504 = GatewayTimeoutError;
export const MailboxesDiscardSpamHeld504 = GatewayTimeoutError;
export type MailboxesListThreadsPathParams = { readonly id: MailboxId };
export const MailboxesListThreadsPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId }))();
export type MailboxesListThreadsQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
  readonly after?: string;
  readonly before?: string;
  readonly recipient?: string;
  readonly senders?: string | globalThis.ReadonlyArray<string>;
  readonly subject?: string;
  readonly hasAttachment?: boolean | null;
  readonly labelName?: string;
  readonly excludeTrash?: boolean | null;
  readonly q?: string;
  readonly state?: "active" | "done";
  readonly folder?: MailboxThreadFolder;
  readonly label?: MailboxLabelId;
  readonly bundle?: string;
  readonly unread?: boolean | null;
  readonly starred?: boolean | null;
  readonly snoozed?: boolean | null;
  readonly order?: "wake";
};
export const MailboxesListThreadsQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.annotate({ description: "Items per page: 20 by default, at most 100." })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          )
          .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        Schema.Null,
      ]),
    ),
    cursor: Schema.optionalKey(Schema.String),
    after: Schema.optionalKey(Schema.String),
    before: Schema.optionalKey(Schema.String),
    recipient: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Threads with a message to this address, or delivered to it. A whole address matches exactly. Other text matches part of the address.",
      }),
    ),
    senders: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
    subject: Schema.optionalKey(
      Schema.String.annotate({
        description: "Threads with an email whose subject contains this text, ignoring case.",
      }),
    ),
    hasAttachment: Schema.optionalKey(
      Schema.Union([
        Schema.Boolean.annotate({
          description:
            "true: threads with a received or sent message that has an attached file. false: threads without one. Images shown in the body do not count.",
        }),
        Schema.Null,
      ]),
    ),
    labelName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Threads carrying a label with this name or slug, ignoring case, whichever mailbox it belongs to.",
      }),
    ),
    excludeTrash: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    q: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Search subjects, participants, message text, and attachment filenames by semantic and keyword relevance. Filters narrow the search. Returns up to 100 best-matching threads across cursor pages. With no search, the list uses its requested sort order. New mail can take a few seconds to become searchable. Attachment contents are not searched.",
      }),
    ),
    state: Schema.optionalKey(Schema.Union([Schema.Literal("active"), Schema.Literal("done")])),
    folder: Schema.optionalKey(MailboxThreadFolder),
    label: Schema.optionalKey(MailboxLabelId),
    bundle: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A bundle ID from listBundles: the conversations your filters put in that bundle. Another reader's bundle lists nothing.",
      }),
    ),
    unread: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    starred: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    snoozed: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    order: Schema.optionalKey(
      Schema.Literal("wake").annotate({
        description:
          "With snoozed=true and no q, list earliest wake first, then thread ID ascending. Keep the same order when passing back a cursor. Search results use relevance order.",
      }),
    ),
  }))();
export type MailboxesListThreads200 = MailboxThreadPage;
export const MailboxesListThreads200 = MailboxThreadPage;
export type MailboxesListThreads400 = MalformedRequestError;
export const MailboxesListThreads400 = MalformedRequestError;
export type MailboxesListThreads401 = UnauthorizedError;
export const MailboxesListThreads401 = UnauthorizedError;
export type MailboxesListThreads403 = ForbiddenError;
export const MailboxesListThreads403 = ForbiddenError;
export type MailboxesListThreads404 = ResourceNotFoundError;
export const MailboxesListThreads404 = ResourceNotFoundError;
export type MailboxesListThreads422 = ValidationError;
export const MailboxesListThreads422 = ValidationError;
export type MailboxesListThreads500 = InternalError;
export const MailboxesListThreads500 = InternalError;
export type MailboxesListThreads504 = GatewayTimeoutError;
export const MailboxesListThreads504 = GatewayTimeoutError;
export type MailboxesGetThreadPathParams = {
  readonly id: MailboxId;
  readonly threadId: MailboxThreadId;
};
export const MailboxesGetThreadPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, threadId: MailboxThreadId }))();
export type MailboxesGetThread200 = MailboxThread;
export const MailboxesGetThread200 = MailboxThread;
export type MailboxesGetThread400 = MalformedRequestError;
export const MailboxesGetThread400 = MalformedRequestError;
export type MailboxesGetThread401 = UnauthorizedError;
export const MailboxesGetThread401 = UnauthorizedError;
export type MailboxesGetThread403 = ForbiddenError;
export const MailboxesGetThread403 = ForbiddenError;
export type MailboxesGetThread404 = ResourceNotFoundError;
export const MailboxesGetThread404 = ResourceNotFoundError;
export type MailboxesGetThread422 = ValidationError;
export const MailboxesGetThread422 = ValidationError;
export type MailboxesGetThread500 = InternalError;
export const MailboxesGetThread500 = InternalError;
export type MailboxesGetThread504 = GatewayTimeoutError;
export const MailboxesGetThread504 = GatewayTimeoutError;
export type MailboxesDeleteThreadPathParams = {
  readonly id: MailboxId;
  readonly threadId: MailboxThreadId;
};
export const MailboxesDeleteThreadPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, threadId: MailboxThreadId }))();
export type MailboxesDeleteThread200 = SuccessResponse;
export const MailboxesDeleteThread200 = SuccessResponse;
export type MailboxesDeleteThread400 = MalformedRequestError;
export const MailboxesDeleteThread400 = MalformedRequestError;
export type MailboxesDeleteThread401 = UnauthorizedError;
export const MailboxesDeleteThread401 = UnauthorizedError;
export type MailboxesDeleteThread403 = ForbiddenError;
export const MailboxesDeleteThread403 = ForbiddenError;
export type MailboxesDeleteThread404 = ResourceNotFoundError;
export const MailboxesDeleteThread404 = ResourceNotFoundError;
export type MailboxesDeleteThread409 = ConflictError;
export const MailboxesDeleteThread409 = ConflictError;
export type MailboxesDeleteThread422 = ValidationError;
export const MailboxesDeleteThread422 = ValidationError;
export type MailboxesDeleteThread500 = InternalError;
export const MailboxesDeleteThread500 = InternalError;
export type MailboxesDeleteThread504 = GatewayTimeoutError;
export const MailboxesDeleteThread504 = GatewayTimeoutError;
export type MailboxesUpdateThreadPathParams = {
  readonly id: MailboxId;
  readonly threadId: MailboxThreadId;
};
export const MailboxesUpdateThreadPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, threadId: MailboxThreadId }))();
export type MailboxesUpdateThreadRequestJson = {
  readonly folder?: MailboxThreadFolder | null;
  readonly priority?: MailboxThreadPriority | null;
  readonly done?: boolean | null;
  readonly closed?: boolean | null;
  readonly read?: boolean | null;
  readonly starred?: boolean | null;
  readonly snoozedUntil?: string | null;
  readonly ifNoReply?: boolean;
  readonly reminderInboxAt?: string | null;
};
export const MailboxesUpdateThreadRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    folder: Schema.optionalKey(Schema.Union([MailboxThreadFolder, Schema.Null])),
    priority: Schema.optionalKey(Schema.Union([MailboxThreadPriority, Schema.Null])),
    done: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    closed: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    read: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    starred: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    snoozedUntil: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    ifNoReply: Schema.optionalKey(Schema.Boolean),
    reminderInboxAt: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  }))();
export type MailboxesUpdateThread200 = MailboxThreadState;
export const MailboxesUpdateThread200 = MailboxThreadState;
export type MailboxesUpdateThread400 = MalformedRequestError;
export const MailboxesUpdateThread400 = MalformedRequestError;
export type MailboxesUpdateThread401 = UnauthorizedError;
export const MailboxesUpdateThread401 = UnauthorizedError;
export type MailboxesUpdateThread403 = ForbiddenError;
export const MailboxesUpdateThread403 = ForbiddenError;
export type MailboxesUpdateThread404 = ResourceNotFoundError;
export const MailboxesUpdateThread404 = ResourceNotFoundError;
export type MailboxesUpdateThread422 = ValidationError;
export const MailboxesUpdateThread422 = ValidationError;
export type MailboxesUpdateThread500 = InternalError;
export const MailboxesUpdateThread500 = InternalError;
export type MailboxesUpdateThread504 = GatewayTimeoutError;
export const MailboxesUpdateThread504 = GatewayTimeoutError;
export type MailboxesGetThreadContentPathParams = {
  readonly id: MailboxId;
  readonly threadId: MailboxThreadId;
};
export const MailboxesGetThreadContentPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, threadId: MailboxThreadId }))();
export type MailboxesGetThreadContentQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
};
export const MailboxesGetThreadContentQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.annotate({ description: "Items per page: 20 by default, at most 100." })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          )
          .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        Schema.Null,
      ]),
    ),
    cursor: Schema.optionalKey(Schema.String),
  }))();
export type MailboxesGetThreadContent200 = MailboxThreadContentPage;
export const MailboxesGetThreadContent200 = MailboxThreadContentPage;
export type MailboxesGetThreadContent400 = MalformedRequestError;
export const MailboxesGetThreadContent400 = MalformedRequestError;
export type MailboxesGetThreadContent401 = UnauthorizedError;
export const MailboxesGetThreadContent401 = UnauthorizedError;
export type MailboxesGetThreadContent403 = ForbiddenError;
export const MailboxesGetThreadContent403 = ForbiddenError;
export type MailboxesGetThreadContent404 = ResourceNotFoundError;
export const MailboxesGetThreadContent404 = ResourceNotFoundError;
export type MailboxesGetThreadContent422 = ValidationError;
export const MailboxesGetThreadContent422 = ValidationError;
export type MailboxesGetThreadContent500 = InternalError;
export const MailboxesGetThreadContent500 = InternalError;
export type MailboxesGetThreadContent504 = GatewayTimeoutError;
export const MailboxesGetThreadContent504 = GatewayTimeoutError;
export type MailboxesListThreadFilterApplicationsPathParams = {
  readonly id: MailboxId;
  readonly threadId: MailboxThreadId;
};
export const MailboxesListThreadFilterApplicationsPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, threadId: MailboxThreadId }))();
export type MailboxesListThreadFilterApplications200 =
  globalThis.ReadonlyArray<MailFilterApplication>;
export const MailboxesListThreadFilterApplications200 = /* @__PURE__ */ (() =>
  Schema.Array(MailFilterApplication))();
export type MailboxesListThreadFilterApplications400 = MalformedRequestError;
export const MailboxesListThreadFilterApplications400 = MalformedRequestError;
export type MailboxesListThreadFilterApplications401 = UnauthorizedError;
export const MailboxesListThreadFilterApplications401 = UnauthorizedError;
export type MailboxesListThreadFilterApplications403 = ForbiddenError;
export const MailboxesListThreadFilterApplications403 = ForbiddenError;
export type MailboxesListThreadFilterApplications404 = ResourceNotFoundError;
export const MailboxesListThreadFilterApplications404 = ResourceNotFoundError;
export type MailboxesListThreadFilterApplications422 = ValidationError;
export const MailboxesListThreadFilterApplications422 = ValidationError;
export type MailboxesListThreadFilterApplications500 = InternalError;
export const MailboxesListThreadFilterApplications500 = InternalError;
export type MailboxesListThreadFilterApplications504 = GatewayTimeoutError;
export const MailboxesListThreadFilterApplications504 = GatewayTimeoutError;
export type MailboxesAddThreadLabelsPathParams = {
  readonly id: MailboxId;
  readonly threadId: MailboxThreadId;
};
export const MailboxesAddThreadLabelsPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, threadId: MailboxThreadId }))();
export type MailboxesAddThreadLabelsRequestJson = {
  readonly labels: readonly [MailboxLabelId, ...globalThis.Array<MailboxLabelId>];
};
export const MailboxesAddThreadLabelsRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    labels: Schema.TupleWithRest(Schema.Tuple([MailboxLabelId]), [MailboxLabelId]),
  }))();
export type MailboxesAddThreadLabels200 = MailboxThreadState;
export const MailboxesAddThreadLabels200 = MailboxThreadState;
export type MailboxesAddThreadLabels400 = MalformedRequestError;
export const MailboxesAddThreadLabels400 = MalformedRequestError;
export type MailboxesAddThreadLabels401 = UnauthorizedError;
export const MailboxesAddThreadLabels401 = UnauthorizedError;
export type MailboxesAddThreadLabels403 = ForbiddenError;
export const MailboxesAddThreadLabels403 = ForbiddenError;
export type MailboxesAddThreadLabels404 = ResourceNotFoundError;
export const MailboxesAddThreadLabels404 = ResourceNotFoundError;
export type MailboxesAddThreadLabels422 = ValidationError;
export const MailboxesAddThreadLabels422 = ValidationError;
export type MailboxesAddThreadLabels500 = InternalError;
export const MailboxesAddThreadLabels500 = InternalError;
export type MailboxesAddThreadLabels504 = GatewayTimeoutError;
export const MailboxesAddThreadLabels504 = GatewayTimeoutError;
export type MailboxesRemoveThreadLabelsPathParams = {
  readonly id: MailboxId;
  readonly threadId: MailboxThreadId;
};
export const MailboxesRemoveThreadLabelsPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, threadId: MailboxThreadId }))();
export type MailboxesRemoveThreadLabelsRequestJson = {
  readonly labels: readonly [MailboxLabelId, ...globalThis.Array<MailboxLabelId>];
};
export const MailboxesRemoveThreadLabelsRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    labels: Schema.TupleWithRest(Schema.Tuple([MailboxLabelId]), [MailboxLabelId]),
  }))();
export type MailboxesRemoveThreadLabels200 = MailboxThreadState;
export const MailboxesRemoveThreadLabels200 = MailboxThreadState;
export type MailboxesRemoveThreadLabels400 = MalformedRequestError;
export const MailboxesRemoveThreadLabels400 = MalformedRequestError;
export type MailboxesRemoveThreadLabels401 = UnauthorizedError;
export const MailboxesRemoveThreadLabels401 = UnauthorizedError;
export type MailboxesRemoveThreadLabels403 = ForbiddenError;
export const MailboxesRemoveThreadLabels403 = ForbiddenError;
export type MailboxesRemoveThreadLabels404 = ResourceNotFoundError;
export const MailboxesRemoveThreadLabels404 = ResourceNotFoundError;
export type MailboxesRemoveThreadLabels422 = ValidationError;
export const MailboxesRemoveThreadLabels422 = ValidationError;
export type MailboxesRemoveThreadLabels500 = InternalError;
export const MailboxesRemoveThreadLabels500 = InternalError;
export type MailboxesRemoveThreadLabels504 = GatewayTimeoutError;
export const MailboxesRemoveThreadLabels504 = GatewayTimeoutError;
export type MailboxesListThreadMessagesPathParams = {
  readonly id: MailboxId;
  readonly threadId: MailboxThreadId;
};
export const MailboxesListThreadMessagesPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, threadId: MailboxThreadId }))();
export type MailboxesListThreadMessagesQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
};
export const MailboxesListThreadMessagesQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.annotate({ description: "Items per page: 20 by default, at most 100." })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          )
          .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        Schema.Null,
      ]),
    ),
    cursor: Schema.optionalKey(Schema.String),
  }))();
export type MailboxesListThreadMessages200 = MailboxMessagePage;
export const MailboxesListThreadMessages200 = MailboxMessagePage;
export type MailboxesListThreadMessages400 = MalformedRequestError;
export const MailboxesListThreadMessages400 = MalformedRequestError;
export type MailboxesListThreadMessages401 = UnauthorizedError;
export const MailboxesListThreadMessages401 = UnauthorizedError;
export type MailboxesListThreadMessages403 = ForbiddenError;
export const MailboxesListThreadMessages403 = ForbiddenError;
export type MailboxesListThreadMessages404 = ResourceNotFoundError;
export const MailboxesListThreadMessages404 = ResourceNotFoundError;
export type MailboxesListThreadMessages422 = ValidationError;
export const MailboxesListThreadMessages422 = ValidationError;
export type MailboxesListThreadMessages500 = InternalError;
export const MailboxesListThreadMessages500 = InternalError;
export type MailboxesListThreadMessages504 = GatewayTimeoutError;
export const MailboxesListThreadMessages504 = GatewayTimeoutError;
export type MailboxesListThreadNotesPathParams = {
  readonly id: MailboxId;
  readonly threadId: MailboxThreadId;
};
export const MailboxesListThreadNotesPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, threadId: MailboxThreadId }))();
export type MailboxesListThreadNotesQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
};
export const MailboxesListThreadNotesQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.annotate({ description: "Items per page: 20 by default, at most 100." })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          )
          .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        Schema.Null,
      ]),
    ),
    cursor: Schema.optionalKey(Schema.String),
  }))();
export type MailboxesListThreadNotes200 = MailboxNotePage;
export const MailboxesListThreadNotes200 = MailboxNotePage;
export type MailboxesListThreadNotes400 = MalformedRequestError;
export const MailboxesListThreadNotes400 = MalformedRequestError;
export type MailboxesListThreadNotes401 = UnauthorizedError;
export const MailboxesListThreadNotes401 = UnauthorizedError;
export type MailboxesListThreadNotes403 = ForbiddenError;
export const MailboxesListThreadNotes403 = ForbiddenError;
export type MailboxesListThreadNotes404 = ResourceNotFoundError;
export const MailboxesListThreadNotes404 = ResourceNotFoundError;
export type MailboxesListThreadNotes422 = ValidationError;
export const MailboxesListThreadNotes422 = ValidationError;
export type MailboxesListThreadNotes500 = InternalError;
export const MailboxesListThreadNotes500 = InternalError;
export type MailboxesListThreadNotes504 = GatewayTimeoutError;
export const MailboxesListThreadNotes504 = GatewayTimeoutError;
export type MailboxesCreateNotePathParams = {
  readonly id: MailboxId;
  readonly threadId: MailboxThreadId;
};
export const MailboxesCreateNotePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, threadId: MailboxThreadId }))();
export type MailboxesCreateNoteRequestJson = {
  readonly body: string;
  readonly color?: string | null;
  readonly pinned?: boolean | null;
};
export const MailboxesCreateNoteRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    body: Schema.String,
    color: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    pinned: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
  }))();
export type MailboxesCreateNote201 = MailboxNote;
export const MailboxesCreateNote201 = MailboxNote;
export type MailboxesCreateNote400 = MalformedRequestError;
export const MailboxesCreateNote400 = MalformedRequestError;
export type MailboxesCreateNote401 = UnauthorizedError;
export const MailboxesCreateNote401 = UnauthorizedError;
export type MailboxesCreateNote403 = ForbiddenError;
export const MailboxesCreateNote403 = ForbiddenError;
export type MailboxesCreateNote404 = ResourceNotFoundError;
export const MailboxesCreateNote404 = ResourceNotFoundError;
export type MailboxesCreateNote422 = ValidationError;
export const MailboxesCreateNote422 = ValidationError;
export type MailboxesCreateNote500 = InternalError;
export const MailboxesCreateNote500 = InternalError;
export type MailboxesCreateNote504 = GatewayTimeoutError;
export const MailboxesCreateNote504 = GatewayTimeoutError;
export type MailboxesDeleteNotePathParams = {
  readonly id: MailboxId;
  readonly threadId: MailboxThreadId;
  readonly noteId: MailboxNoteId;
};
export const MailboxesDeleteNotePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, threadId: MailboxThreadId, noteId: MailboxNoteId }))();
export type MailboxesDeleteNote200 = SuccessResponse;
export const MailboxesDeleteNote200 = SuccessResponse;
export type MailboxesDeleteNote400 = MalformedRequestError;
export const MailboxesDeleteNote400 = MalformedRequestError;
export type MailboxesDeleteNote401 = UnauthorizedError;
export const MailboxesDeleteNote401 = UnauthorizedError;
export type MailboxesDeleteNote403 = ForbiddenError;
export const MailboxesDeleteNote403 = ForbiddenError;
export type MailboxesDeleteNote404 = ResourceNotFoundError;
export const MailboxesDeleteNote404 = ResourceNotFoundError;
export type MailboxesDeleteNote422 = ValidationError;
export const MailboxesDeleteNote422 = ValidationError;
export type MailboxesDeleteNote500 = InternalError;
export const MailboxesDeleteNote500 = InternalError;
export type MailboxesDeleteNote504 = GatewayTimeoutError;
export const MailboxesDeleteNote504 = GatewayTimeoutError;
export type MailboxesUpdateNotePathParams = {
  readonly id: MailboxId;
  readonly threadId: MailboxThreadId;
  readonly noteId: MailboxNoteId;
};
export const MailboxesUpdateNotePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, threadId: MailboxThreadId, noteId: MailboxNoteId }))();
export type MailboxesUpdateNoteRequestJson = {
  readonly body?: string | null;
  readonly color?: string | null;
  readonly pinned?: boolean | null;
};
export const MailboxesUpdateNoteRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    body: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    color: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    pinned: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
  }))();
export type MailboxesUpdateNote200 = MailboxNote;
export const MailboxesUpdateNote200 = MailboxNote;
export type MailboxesUpdateNote400 = MalformedRequestError;
export const MailboxesUpdateNote400 = MalformedRequestError;
export type MailboxesUpdateNote401 = UnauthorizedError;
export const MailboxesUpdateNote401 = UnauthorizedError;
export type MailboxesUpdateNote403 = ForbiddenError;
export const MailboxesUpdateNote403 = ForbiddenError;
export type MailboxesUpdateNote404 = ResourceNotFoundError;
export const MailboxesUpdateNote404 = ResourceNotFoundError;
export type MailboxesUpdateNote422 = ValidationError;
export const MailboxesUpdateNote422 = ValidationError;
export type MailboxesUpdateNote500 = InternalError;
export const MailboxesUpdateNote500 = InternalError;
export type MailboxesUpdateNote504 = GatewayTimeoutError;
export const MailboxesUpdateNote504 = GatewayTimeoutError;
export type MailboxesGetThreadReaderPathParams = {
  readonly id: MailboxId;
  readonly threadId: MailboxThreadId;
};
export const MailboxesGetThreadReaderPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, threadId: MailboxThreadId }))();
export type MailboxesGetThreadReader200 = MailboxThreadReader;
export const MailboxesGetThreadReader200 = MailboxThreadReader;
export type MailboxesGetThreadReader400 = MalformedRequestError;
export const MailboxesGetThreadReader400 = MalformedRequestError;
export type MailboxesGetThreadReader401 = UnauthorizedError;
export const MailboxesGetThreadReader401 = UnauthorizedError;
export type MailboxesGetThreadReader403 = ForbiddenError;
export const MailboxesGetThreadReader403 = ForbiddenError;
export type MailboxesGetThreadReader404 = ResourceNotFoundError;
export const MailboxesGetThreadReader404 = ResourceNotFoundError;
export type MailboxesGetThreadReader422 = ValidationError;
export const MailboxesGetThreadReader422 = ValidationError;
export type MailboxesGetThreadReader500 = InternalError;
export const MailboxesGetThreadReader500 = InternalError;
export type MailboxesGetThreadReader504 = GatewayTimeoutError;
export const MailboxesGetThreadReader504 = GatewayTimeoutError;
export type MailboxesUnsubscribeThreadPathParams = {
  readonly id: MailboxId;
  readonly threadId: MailboxThreadId;
};
export const MailboxesUnsubscribeThreadPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId, threadId: MailboxThreadId }))();
export type MailboxesUnsubscribeThreadRequestJson = { readonly confirm?: boolean };
export const MailboxesUnsubscribeThreadRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({ confirm: Schema.optionalKey(Schema.Boolean) }))();
export type MailboxesUnsubscribeThread200 = UnsubscribeThreadResult;
export const MailboxesUnsubscribeThread200 = UnsubscribeThreadResult;
export type MailboxesUnsubscribeThread400 = MalformedRequestError;
export const MailboxesUnsubscribeThread400 = MalformedRequestError;
export type MailboxesUnsubscribeThread401 = UnauthorizedError;
export const MailboxesUnsubscribeThread401 = UnauthorizedError;
export type MailboxesUnsubscribeThread402 = PaymentRequiredError;
export const MailboxesUnsubscribeThread402 = PaymentRequiredError;
export type MailboxesUnsubscribeThread403 =
  | MailboxSendRefusedError
  | OnboardingReviewRequiredError
  | ForbiddenError
  | FlagDisabledError;
export const MailboxesUnsubscribeThread403 = /* @__PURE__ */ (() =>
  Schema.Union([
    MailboxSendRefusedError,
    OnboardingReviewRequiredError,
    ForbiddenError,
    FlagDisabledError,
  ]))();
export type MailboxesUnsubscribeThread404 = ResourceNotFoundError;
export const MailboxesUnsubscribeThread404 = ResourceNotFoundError;
export type MailboxesUnsubscribeThread409 =
  | MailboxSendConflictError
  | ConflictError
  | UnsubscribeConfirmationRequiredError;
export const MailboxesUnsubscribeThread409 = /* @__PURE__ */ (() =>
  Schema.Union([MailboxSendConflictError, ConflictError, UnsubscribeConfirmationRequiredError]))();
export type MailboxesUnsubscribeThread422 = WhatsAppServiceWindowClosedError | ValidationError;
export const MailboxesUnsubscribeThread422 = /* @__PURE__ */ (() =>
  Schema.Union([WhatsAppServiceWindowClosedError, ValidationError]))();
export type MailboxesUnsubscribeThread429 = RateLimitedError;
export const MailboxesUnsubscribeThread429 = RateLimitedError;
export type MailboxesUnsubscribeThread500 = InternalError;
export const MailboxesUnsubscribeThread500 = InternalError;
export type MailboxesUnsubscribeThread502 = BillingProviderError;
export const MailboxesUnsubscribeThread502 = BillingProviderError;
export type MailboxesUnsubscribeThread503 = SenderNotReadyError;
export const MailboxesUnsubscribeThread503 = SenderNotReadyError;
export type MailboxesUnsubscribeThread504 = GatewayTimeoutError;
export const MailboxesUnsubscribeThread504 = GatewayTimeoutError;
export type MailboxesEmptyTrashPathParams = { readonly id: MailboxId };
export const MailboxesEmptyTrashPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: MailboxId }))();
export type MailboxesEmptyTrash202 = MailboxEmptyTrashAccepted;
export const MailboxesEmptyTrash202 = MailboxEmptyTrashAccepted;
export type MailboxesEmptyTrash400 = MalformedRequestError;
export const MailboxesEmptyTrash400 = MalformedRequestError;
export type MailboxesEmptyTrash401 = UnauthorizedError;
export const MailboxesEmptyTrash401 = UnauthorizedError;
export type MailboxesEmptyTrash403 = ForbiddenError;
export const MailboxesEmptyTrash403 = ForbiddenError;
export type MailboxesEmptyTrash404 = ResourceNotFoundError;
export const MailboxesEmptyTrash404 = ResourceNotFoundError;
export type MailboxesEmptyTrash422 = ValidationError;
export const MailboxesEmptyTrash422 = ValidationError;
export type MailboxesEmptyTrash500 = InternalError;
export const MailboxesEmptyTrash500 = InternalError;
export type MailboxesEmptyTrash504 = GatewayTimeoutError;
export const MailboxesEmptyTrash504 = GatewayTimeoutError;
export type MailboxesListOrganizationDraftsQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
  readonly mailboxId?: MailboxId | globalThis.ReadonlyArray<MailboxId>;
  readonly kind?: "personal" | "shared";
  readonly threadId?: MailboxThreadId;
};
export const MailboxesListOrganizationDraftsQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.annotate({ description: "Items per page: 20 by default, at most 100." })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          )
          .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        Schema.Null,
      ]),
    ),
    cursor: Schema.optionalKey(Schema.String),
    mailboxId: Schema.optionalKey(Schema.Union([MailboxId, Schema.Array(MailboxId)])),
    kind: Schema.optionalKey(Schema.Union([Schema.Literal("personal"), Schema.Literal("shared")])),
    threadId: Schema.optionalKey(MailboxThreadId),
  }))();
export type MailboxesListOrganizationDrafts200 = OrganizationMailboxDraftPage;
export const MailboxesListOrganizationDrafts200 = OrganizationMailboxDraftPage;
export type MailboxesListOrganizationDrafts400 = MalformedRequestError;
export const MailboxesListOrganizationDrafts400 = MalformedRequestError;
export type MailboxesListOrganizationDrafts401 = UnauthorizedError;
export const MailboxesListOrganizationDrafts401 = UnauthorizedError;
export type MailboxesListOrganizationDrafts403 = ForbiddenError;
export const MailboxesListOrganizationDrafts403 = ForbiddenError;
export type MailboxesListOrganizationDrafts404 = ResourceNotFoundError;
export const MailboxesListOrganizationDrafts404 = ResourceNotFoundError;
export type MailboxesListOrganizationDrafts422 = ValidationError;
export const MailboxesListOrganizationDrafts422 = ValidationError;
export type MailboxesListOrganizationDrafts500 = InternalError;
export const MailboxesListOrganizationDrafts500 = InternalError;
export type MailboxesListOrganizationDrafts504 = GatewayTimeoutError;
export const MailboxesListOrganizationDrafts504 = GatewayTimeoutError;
export type MailboxesListFilters200 = globalThis.ReadonlyArray<MailFilter>;
export const MailboxesListFilters200 = /* @__PURE__ */ (() => Schema.Array(MailFilter))();
export type MailboxesListFilters400 = MalformedRequestError;
export const MailboxesListFilters400 = MalformedRequestError;
export type MailboxesListFilters401 = UnauthorizedError;
export const MailboxesListFilters401 = UnauthorizedError;
export type MailboxesListFilters403 = ForbiddenError;
export const MailboxesListFilters403 = ForbiddenError;
export type MailboxesListFilters404 = ResourceNotFoundError;
export const MailboxesListFilters404 = ResourceNotFoundError;
export type MailboxesListFilters422 = ValidationError;
export const MailboxesListFilters422 = ValidationError;
export type MailboxesListFilters500 = InternalError;
export const MailboxesListFilters500 = InternalError;
export type MailboxesListFilters504 = GatewayTimeoutError;
export const MailboxesListFilters504 = GatewayTimeoutError;
export type MailboxesCreateFilterRequestJson = {
  readonly name: string;
  readonly mailboxId: MailboxId | null;
  readonly enabled: boolean;
  readonly position: number;
  readonly mode: "live" | "trial";
  readonly trigger:
    | { readonly arrival: true }
    | { readonly age: { readonly olderThanDays: number } };
  readonly when: MailFilterCondition;
  readonly unless?: MailFilterCondition;
  readonly then: readonly [
    (
      | { readonly label: MailboxLabelId }
      | { readonly skipInbox: true }
      | { readonly markRead: true }
      | { readonly star: true }
      | { readonly trash: true }
      | { readonly keepLatest: true }
      | { readonly bundle: string }
      | { readonly forward: string }
    ),
    ...globalThis.Array<
      | { readonly label: MailboxLabelId }
      | { readonly skipInbox: true }
      | { readonly markRead: true }
      | { readonly star: true }
      | { readonly trash: true }
      | { readonly keepLatest: true }
      | { readonly bundle: string }
      | { readonly forward: string }
    >,
  ];
  readonly source: "manual" | "sentence" | "suggestion" | "agent" | "gmail";
};
export const MailboxesCreateFilterRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({ expected: "a string with at most 100 code points" }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate({
          expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({ expected: "a value with a length of at most 100" }),
      ),
    mailboxId: Schema.Union([MailboxId, Schema.Null]),
    enabled: Schema.Boolean,
    position: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-2147483648).annotate({
          expected: "a value greater than or equal to -2147483648",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    mode: Schema.Union([Schema.Literal("live"), Schema.Literal("trial")]),
    trigger: Schema.Union([
      Schema.Struct({ arrival: Schema.Literal(true) }),
      Schema.Struct({
        age: Schema.Struct({
          olderThanDays: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
            .check(
              Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                expected: "a value less than or equal to 9007199254740991",
              }),
            )
            .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        }),
      }),
    ]),
    when: MailFilterCondition,
    unless: Schema.optionalKey(MailFilterCondition),
    then: Schema.TupleWithRest(
      Schema.Tuple([
        Schema.Union([
          Schema.Struct({ label: MailboxLabelId }),
          Schema.Struct({ skipInbox: Schema.Literal(true) }),
          Schema.Struct({ markRead: Schema.Literal(true) }),
          Schema.Struct({ star: Schema.Literal(true) }),
          Schema.Struct({ trash: Schema.Literal(true) }),
          Schema.Struct({ keepLatest: Schema.Literal(true) }),
          Schema.Struct({
            bundle: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(60).annotate({
                  expected: "a string with at most 60 code points",
                }),
              )
              .check(
                Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate(
                  { expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$" },
                ),
              )
              .check(
                Schema.isMaxLength(60).annotate({
                  expected: "a value with a length of at most 60",
                }),
              ),
          }),
          Schema.Struct({ forward: Schema.String }),
        ]),
      ]),
      [
        Schema.Union([
          Schema.Struct({ label: MailboxLabelId }),
          Schema.Struct({ skipInbox: Schema.Literal(true) }),
          Schema.Struct({ markRead: Schema.Literal(true) }),
          Schema.Struct({ star: Schema.Literal(true) }),
          Schema.Struct({ trash: Schema.Literal(true) }),
          Schema.Struct({ keepLatest: Schema.Literal(true) }),
          Schema.Struct({
            bundle: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(60).annotate({
                  expected: "a string with at most 60 code points",
                }),
              )
              .check(
                Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate(
                  { expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$" },
                ),
              )
              .check(
                Schema.isMaxLength(60).annotate({
                  expected: "a value with a length of at most 60",
                }),
              ),
          }),
          Schema.Struct({ forward: Schema.String }),
        ]),
      ],
    ),
    source: Schema.Union([
      Schema.Literal("manual"),
      Schema.Literal("sentence"),
      Schema.Literal("suggestion"),
      Schema.Literal("agent"),
      Schema.Literal("gmail"),
    ]),
  }))();
export type MailboxesCreateFilter200 = MailFilter;
export const MailboxesCreateFilter200 = MailFilter;
export type MailboxesCreateFilter400 = MalformedRequestError;
export const MailboxesCreateFilter400 = MalformedRequestError;
export type MailboxesCreateFilter401 = UnauthorizedError;
export const MailboxesCreateFilter401 = UnauthorizedError;
export type MailboxesCreateFilter403 = ForbiddenError;
export const MailboxesCreateFilter403 = ForbiddenError;
export type MailboxesCreateFilter404 = ResourceNotFoundError;
export const MailboxesCreateFilter404 = ResourceNotFoundError;
export type MailboxesCreateFilter409 = ConflictError;
export const MailboxesCreateFilter409 = ConflictError;
export type MailboxesCreateFilter422 = ValidationError;
export const MailboxesCreateFilter422 = ValidationError;
export type MailboxesCreateFilter500 = InternalError;
export const MailboxesCreateFilter500 = InternalError;
export type MailboxesCreateFilter504 = GatewayTimeoutError;
export const MailboxesCreateFilter504 = GatewayTimeoutError;
export type MailboxesUpdateFilterPathParams = { readonly filterId: string };
export const MailboxesUpdateFilterPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({
    filterId: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    ),
  }))();
export type MailboxesUpdateFilterRequestJson = {
  readonly ifVersion: number;
  readonly rule: {
    readonly name: string;
    readonly mailboxId: MailboxId | null;
    readonly enabled: boolean;
    readonly position: number;
    readonly mode: "live" | "trial";
    readonly trigger:
      | { readonly arrival: true }
      | { readonly age: { readonly olderThanDays: number } };
    readonly when: MailFilterCondition;
    readonly unless?: MailFilterCondition;
    readonly then: readonly [
      (
        | { readonly label: MailboxLabelId }
        | { readonly skipInbox: true }
        | { readonly markRead: true }
        | { readonly star: true }
        | { readonly trash: true }
        | { readonly keepLatest: true }
        | { readonly bundle: string }
        | { readonly forward: string }
      ),
      ...globalThis.Array<
        | { readonly label: MailboxLabelId }
        | { readonly skipInbox: true }
        | { readonly markRead: true }
        | { readonly star: true }
        | { readonly trash: true }
        | { readonly keepLatest: true }
        | { readonly bundle: string }
        | { readonly forward: string }
      >,
    ];
    readonly source: "manual" | "sentence" | "suggestion" | "agent" | "gmail";
  };
};
export const MailboxesUpdateFilterRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    ifVersion: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      )
      .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
    rule: Schema.Struct({
      name: Schema.String.check(
        Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
      )
        .check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate({
            expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
          }),
        )
        .check(
          Schema.isMaxLength(100).annotate({ expected: "a value with a length of at most 100" }),
        ),
      mailboxId: Schema.Union([MailboxId, Schema.Null]),
      enabled: Schema.Boolean,
      position: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(-2147483648).annotate({
            expected: "a value greater than or equal to -2147483648",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      mode: Schema.Union([Schema.Literal("live"), Schema.Literal("trial")]),
      trigger: Schema.Union([
        Schema.Struct({ arrival: Schema.Literal(true) }),
        Schema.Struct({
          age: Schema.Struct({
            olderThanDays: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              )
              .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
          }),
        }),
      ]),
      when: MailFilterCondition,
      unless: Schema.optionalKey(MailFilterCondition),
      then: Schema.TupleWithRest(
        Schema.Tuple([
          Schema.Union([
            Schema.Struct({ label: MailboxLabelId }),
            Schema.Struct({ skipInbox: Schema.Literal(true) }),
            Schema.Struct({ markRead: Schema.Literal(true) }),
            Schema.Struct({ star: Schema.Literal(true) }),
            Schema.Struct({ trash: Schema.Literal(true) }),
            Schema.Struct({ keepLatest: Schema.Literal(true) }),
            Schema.Struct({
              bundle: Schema.String.check(
                Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
              )
                .check(
                  Schema.isMaxCodePoints(60).annotate({
                    expected: "a string with at most 60 code points",
                  }),
                )
                .check(
                  Schema.isPattern(
                    new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u"),
                  ).annotate({
                    expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
                  }),
                )
                .check(
                  Schema.isMaxLength(60).annotate({
                    expected: "a value with a length of at most 60",
                  }),
                ),
            }),
            Schema.Struct({ forward: Schema.String }),
          ]),
        ]),
        [
          Schema.Union([
            Schema.Struct({ label: MailboxLabelId }),
            Schema.Struct({ skipInbox: Schema.Literal(true) }),
            Schema.Struct({ markRead: Schema.Literal(true) }),
            Schema.Struct({ star: Schema.Literal(true) }),
            Schema.Struct({ trash: Schema.Literal(true) }),
            Schema.Struct({ keepLatest: Schema.Literal(true) }),
            Schema.Struct({
              bundle: Schema.String.check(
                Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
              )
                .check(
                  Schema.isMaxCodePoints(60).annotate({
                    expected: "a string with at most 60 code points",
                  }),
                )
                .check(
                  Schema.isPattern(
                    new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u"),
                  ).annotate({
                    expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
                  }),
                )
                .check(
                  Schema.isMaxLength(60).annotate({
                    expected: "a value with a length of at most 60",
                  }),
                ),
            }),
            Schema.Struct({ forward: Schema.String }),
          ]),
        ],
      ),
      source: Schema.Union([
        Schema.Literal("manual"),
        Schema.Literal("sentence"),
        Schema.Literal("suggestion"),
        Schema.Literal("agent"),
        Schema.Literal("gmail"),
      ]),
    }),
  }))();
export type MailboxesUpdateFilter200 = MailFilter;
export const MailboxesUpdateFilter200 = MailFilter;
export type MailboxesUpdateFilter400 = MalformedRequestError;
export const MailboxesUpdateFilter400 = MalformedRequestError;
export type MailboxesUpdateFilter401 = UnauthorizedError;
export const MailboxesUpdateFilter401 = UnauthorizedError;
export type MailboxesUpdateFilter403 = ForbiddenError;
export const MailboxesUpdateFilter403 = ForbiddenError;
export type MailboxesUpdateFilter404 = ResourceNotFoundError;
export const MailboxesUpdateFilter404 = ResourceNotFoundError;
export type MailboxesUpdateFilter409 = ConflictError;
export const MailboxesUpdateFilter409 = ConflictError;
export type MailboxesUpdateFilter422 = ValidationError;
export const MailboxesUpdateFilter422 = ValidationError;
export type MailboxesUpdateFilter500 = InternalError;
export const MailboxesUpdateFilter500 = InternalError;
export type MailboxesUpdateFilter504 = GatewayTimeoutError;
export const MailboxesUpdateFilter504 = GatewayTimeoutError;
export type MailboxesDeleteFilterPathParams = { readonly filterId: string };
export const MailboxesDeleteFilterPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({
    filterId: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    ),
  }))();
export type MailboxesDeleteFilter200 = SuccessResponse;
export const MailboxesDeleteFilter200 = SuccessResponse;
export type MailboxesDeleteFilter400 = MalformedRequestError;
export const MailboxesDeleteFilter400 = MalformedRequestError;
export type MailboxesDeleteFilter401 = UnauthorizedError;
export const MailboxesDeleteFilter401 = UnauthorizedError;
export type MailboxesDeleteFilter403 = ForbiddenError;
export const MailboxesDeleteFilter403 = ForbiddenError;
export type MailboxesDeleteFilter404 = ResourceNotFoundError;
export const MailboxesDeleteFilter404 = ResourceNotFoundError;
export type MailboxesDeleteFilter409 = ConflictError;
export const MailboxesDeleteFilter409 = ConflictError;
export type MailboxesDeleteFilter422 = ValidationError;
export const MailboxesDeleteFilter422 = ValidationError;
export type MailboxesDeleteFilter500 = InternalError;
export const MailboxesDeleteFilter500 = InternalError;
export type MailboxesDeleteFilter504 = GatewayTimeoutError;
export const MailboxesDeleteFilter504 = GatewayTimeoutError;
export type MailboxesApplyFilterPathParams = { readonly filterId: string };
export const MailboxesApplyFilterPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({
    filterId: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    ),
  }))();
export type MailboxesApplyFilter202 = AcceptedMailFilterRun;
export const MailboxesApplyFilter202 = AcceptedMailFilterRun;
export type MailboxesApplyFilter400 = MalformedRequestError;
export const MailboxesApplyFilter400 = MalformedRequestError;
export type MailboxesApplyFilter401 = UnauthorizedError;
export const MailboxesApplyFilter401 = UnauthorizedError;
export type MailboxesApplyFilter403 = ForbiddenError;
export const MailboxesApplyFilter403 = ForbiddenError;
export type MailboxesApplyFilter404 = ResourceNotFoundError;
export const MailboxesApplyFilter404 = ResourceNotFoundError;
export type MailboxesApplyFilter409 = ConflictError;
export const MailboxesApplyFilter409 = ConflictError;
export type MailboxesApplyFilter422 = ValidationError;
export const MailboxesApplyFilter422 = ValidationError;
export type MailboxesApplyFilter500 = InternalError;
export const MailboxesApplyFilter500 = InternalError;
export type MailboxesApplyFilter504 = GatewayTimeoutError;
export const MailboxesApplyFilter504 = GatewayTimeoutError;
export type MailboxesListFilterCatchesPathParams = { readonly filterId: string };
export const MailboxesListFilterCatchesPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({
    filterId: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    ),
  }))();
export type MailboxesListFilterCatches200 = globalThis.ReadonlyArray<MailFilterCatch>;
export const MailboxesListFilterCatches200 = /* @__PURE__ */ (() =>
  Schema.Array(MailFilterCatch).check(
    Schema.isMaxLength(50).annotate({ expected: "a value with a length of at most 50" }),
  ))();
export type MailboxesListFilterCatches400 = MalformedRequestError;
export const MailboxesListFilterCatches400 = MalformedRequestError;
export type MailboxesListFilterCatches401 = UnauthorizedError;
export const MailboxesListFilterCatches401 = UnauthorizedError;
export type MailboxesListFilterCatches403 = ForbiddenError;
export const MailboxesListFilterCatches403 = ForbiddenError;
export type MailboxesListFilterCatches404 = ResourceNotFoundError;
export const MailboxesListFilterCatches404 = ResourceNotFoundError;
export type MailboxesListFilterCatches422 = ValidationError;
export const MailboxesListFilterCatches422 = ValidationError;
export type MailboxesListFilterCatches500 = InternalError;
export const MailboxesListFilterCatches500 = InternalError;
export type MailboxesListFilterCatches504 = GatewayTimeoutError;
export const MailboxesListFilterCatches504 = GatewayTimeoutError;
export type MailboxesCorrectFilterApplicationPathParams = { readonly filterId: string };
export const MailboxesCorrectFilterApplicationPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({
    filterId: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    ),
  }))();
export type MailboxesCorrectFilterApplicationRequestJson = {
  readonly mailboxId: MailboxId;
  readonly threadId: MailboxThreadId;
  readonly applicationId: string;
};
export const MailboxesCorrectFilterApplicationRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    mailboxId: MailboxId,
    threadId: MailboxThreadId,
    applicationId: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    ),
  }))();
export type MailboxesCorrectFilterApplication200 = MailFilterCorrection;
export const MailboxesCorrectFilterApplication200 = MailFilterCorrection;
export type MailboxesCorrectFilterApplication400 = MalformedRequestError;
export const MailboxesCorrectFilterApplication400 = MalformedRequestError;
export type MailboxesCorrectFilterApplication401 = UnauthorizedError;
export const MailboxesCorrectFilterApplication401 = UnauthorizedError;
export type MailboxesCorrectFilterApplication403 = ForbiddenError;
export const MailboxesCorrectFilterApplication403 = ForbiddenError;
export type MailboxesCorrectFilterApplication404 = ResourceNotFoundError;
export const MailboxesCorrectFilterApplication404 = ResourceNotFoundError;
export type MailboxesCorrectFilterApplication409 = ConflictError;
export const MailboxesCorrectFilterApplication409 = ConflictError;
export type MailboxesCorrectFilterApplication422 = ValidationError;
export const MailboxesCorrectFilterApplication422 = ValidationError;
export type MailboxesCorrectFilterApplication500 = InternalError;
export const MailboxesCorrectFilterApplication500 = InternalError;
export type MailboxesCorrectFilterApplication503 = ServiceUnavailableError;
export const MailboxesCorrectFilterApplication503 = ServiceUnavailableError;
export type MailboxesCorrectFilterApplication504 = GatewayTimeoutError;
export const MailboxesCorrectFilterApplication504 = GatewayTimeoutError;
export type MailboxesUndoFilterCorrectionPathParams = {
  readonly filterId: string;
  readonly correctionId: string;
};
export const MailboxesUndoFilterCorrectionPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({
    filterId: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    ),
    correctionId: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    ),
  }))();
export type MailboxesUndoFilterCorrection200 = MailFilterCorrection;
export const MailboxesUndoFilterCorrection200 = MailFilterCorrection;
export type MailboxesUndoFilterCorrection400 = MalformedRequestError;
export const MailboxesUndoFilterCorrection400 = MalformedRequestError;
export type MailboxesUndoFilterCorrection401 = UnauthorizedError;
export const MailboxesUndoFilterCorrection401 = UnauthorizedError;
export type MailboxesUndoFilterCorrection403 = ForbiddenError;
export const MailboxesUndoFilterCorrection403 = ForbiddenError;
export type MailboxesUndoFilterCorrection404 = ResourceNotFoundError;
export const MailboxesUndoFilterCorrection404 = ResourceNotFoundError;
export type MailboxesUndoFilterCorrection409 = ConflictError;
export const MailboxesUndoFilterCorrection409 = ConflictError;
export type MailboxesUndoFilterCorrection422 = ValidationError;
export const MailboxesUndoFilterCorrection422 = ValidationError;
export type MailboxesUndoFilterCorrection500 = InternalError;
export const MailboxesUndoFilterCorrection500 = InternalError;
export type MailboxesUndoFilterCorrection504 = GatewayTimeoutError;
export const MailboxesUndoFilterCorrection504 = GatewayTimeoutError;
export type MailboxesPreviewSavedFilterPathParams = { readonly filterId: string };
export const MailboxesPreviewSavedFilterPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({
    filterId: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    ),
  }))();
export type MailboxesPreviewSavedFilterRequestJson = {
  readonly name: string;
  readonly mailboxId: MailboxId | null;
  readonly enabled: boolean;
  readonly position: number;
  readonly mode: "live" | "trial";
  readonly trigger:
    | { readonly arrival: true }
    | { readonly age: { readonly olderThanDays: number } };
  readonly when: MailFilterCondition;
  readonly unless?: MailFilterCondition;
  readonly then: readonly [
    (
      | { readonly label: MailboxLabelId }
      | { readonly skipInbox: true }
      | { readonly markRead: true }
      | { readonly star: true }
      | { readonly trash: true }
      | { readonly keepLatest: true }
      | { readonly bundle: string }
      | { readonly forward: string }
    ),
    ...globalThis.Array<
      | { readonly label: MailboxLabelId }
      | { readonly skipInbox: true }
      | { readonly markRead: true }
      | { readonly star: true }
      | { readonly trash: true }
      | { readonly keepLatest: true }
      | { readonly bundle: string }
      | { readonly forward: string }
    >,
  ];
  readonly source: "manual" | "sentence" | "suggestion" | "agent" | "gmail";
};
export const MailboxesPreviewSavedFilterRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({ expected: "a string with at most 100 code points" }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate({
          expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({ expected: "a value with a length of at most 100" }),
      ),
    mailboxId: Schema.Union([MailboxId, Schema.Null]),
    enabled: Schema.Boolean,
    position: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-2147483648).annotate({
          expected: "a value greater than or equal to -2147483648",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    mode: Schema.Union([Schema.Literal("live"), Schema.Literal("trial")]),
    trigger: Schema.Union([
      Schema.Struct({ arrival: Schema.Literal(true) }),
      Schema.Struct({
        age: Schema.Struct({
          olderThanDays: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
            .check(
              Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                expected: "a value less than or equal to 9007199254740991",
              }),
            )
            .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        }),
      }),
    ]),
    when: MailFilterCondition,
    unless: Schema.optionalKey(MailFilterCondition),
    then: Schema.TupleWithRest(
      Schema.Tuple([
        Schema.Union([
          Schema.Struct({ label: MailboxLabelId }),
          Schema.Struct({ skipInbox: Schema.Literal(true) }),
          Schema.Struct({ markRead: Schema.Literal(true) }),
          Schema.Struct({ star: Schema.Literal(true) }),
          Schema.Struct({ trash: Schema.Literal(true) }),
          Schema.Struct({ keepLatest: Schema.Literal(true) }),
          Schema.Struct({
            bundle: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(60).annotate({
                  expected: "a string with at most 60 code points",
                }),
              )
              .check(
                Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate(
                  { expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$" },
                ),
              )
              .check(
                Schema.isMaxLength(60).annotate({
                  expected: "a value with a length of at most 60",
                }),
              ),
          }),
          Schema.Struct({ forward: Schema.String }),
        ]),
      ]),
      [
        Schema.Union([
          Schema.Struct({ label: MailboxLabelId }),
          Schema.Struct({ skipInbox: Schema.Literal(true) }),
          Schema.Struct({ markRead: Schema.Literal(true) }),
          Schema.Struct({ star: Schema.Literal(true) }),
          Schema.Struct({ trash: Schema.Literal(true) }),
          Schema.Struct({ keepLatest: Schema.Literal(true) }),
          Schema.Struct({
            bundle: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(60).annotate({
                  expected: "a string with at most 60 code points",
                }),
              )
              .check(
                Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate(
                  { expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$" },
                ),
              )
              .check(
                Schema.isMaxLength(60).annotate({
                  expected: "a value with a length of at most 60",
                }),
              ),
          }),
          Schema.Struct({ forward: Schema.String }),
        ]),
      ],
    ),
    source: Schema.Union([
      Schema.Literal("manual"),
      Schema.Literal("sentence"),
      Schema.Literal("suggestion"),
      Schema.Literal("agent"),
      Schema.Literal("gmail"),
    ]),
  }))();
export type MailboxesPreviewSavedFilter200 = FilterPreview;
export const MailboxesPreviewSavedFilter200 = FilterPreview;
export type MailboxesPreviewSavedFilter400 = MalformedRequestError;
export const MailboxesPreviewSavedFilter400 = MalformedRequestError;
export type MailboxesPreviewSavedFilter401 = UnauthorizedError;
export const MailboxesPreviewSavedFilter401 = UnauthorizedError;
export type MailboxesPreviewSavedFilter403 = ForbiddenError;
export const MailboxesPreviewSavedFilter403 = ForbiddenError;
export type MailboxesPreviewSavedFilter404 = ResourceNotFoundError;
export const MailboxesPreviewSavedFilter404 = ResourceNotFoundError;
export type MailboxesPreviewSavedFilter409 = ConflictError;
export const MailboxesPreviewSavedFilter409 = ConflictError;
export type MailboxesPreviewSavedFilter422 = ValidationError;
export const MailboxesPreviewSavedFilter422 = ValidationError;
export type MailboxesPreviewSavedFilter500 = InternalError;
export const MailboxesPreviewSavedFilter500 = InternalError;
export type MailboxesPreviewSavedFilter504 = GatewayTimeoutError;
export const MailboxesPreviewSavedFilter504 = GatewayTimeoutError;
export type MailboxesTurnOnFilterPathParams = { readonly filterId: string };
export const MailboxesTurnOnFilterPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({
    filterId: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    ),
  }))();
export type MailboxesTurnOnFilterRequestJson = { readonly fileCaught?: boolean | null };
export const MailboxesTurnOnFilterRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    fileCaught: Schema.optionalKey(
      Schema.Union([Schema.Boolean, Schema.Null]).annotate({
        description: "Also file the conversations the filter caught during its trial",
      }),
    ),
  }))();
export type MailboxesTurnOnFilter200 = TurnedOnMailFilter;
export const MailboxesTurnOnFilter200 = TurnedOnMailFilter;
export type MailboxesTurnOnFilter400 = MalformedRequestError;
export const MailboxesTurnOnFilter400 = MalformedRequestError;
export type MailboxesTurnOnFilter401 = UnauthorizedError;
export const MailboxesTurnOnFilter401 = UnauthorizedError;
export type MailboxesTurnOnFilter403 = ForbiddenError;
export const MailboxesTurnOnFilter403 = ForbiddenError;
export type MailboxesTurnOnFilter404 = ResourceNotFoundError;
export const MailboxesTurnOnFilter404 = ResourceNotFoundError;
export type MailboxesTurnOnFilter409 = ConflictError;
export const MailboxesTurnOnFilter409 = ConflictError;
export type MailboxesTurnOnFilter422 = ValidationError;
export const MailboxesTurnOnFilter422 = ValidationError;
export type MailboxesTurnOnFilter500 = InternalError;
export const MailboxesTurnOnFilter500 = InternalError;
export type MailboxesTurnOnFilter504 = GatewayTimeoutError;
export const MailboxesTurnOnFilter504 = GatewayTimeoutError;
export type MailboxesListBundles200 = globalThis.ReadonlyArray<MailBundle>;
export const MailboxesListBundles200 = /* @__PURE__ */ (() => Schema.Array(MailBundle))();
export type MailboxesListBundles400 = MalformedRequestError;
export const MailboxesListBundles400 = MalformedRequestError;
export type MailboxesListBundles401 = UnauthorizedError;
export const MailboxesListBundles401 = UnauthorizedError;
export type MailboxesListBundles403 = ForbiddenError;
export const MailboxesListBundles403 = ForbiddenError;
export type MailboxesListBundles404 = ResourceNotFoundError;
export const MailboxesListBundles404 = ResourceNotFoundError;
export type MailboxesListBundles422 = ValidationError;
export const MailboxesListBundles422 = ValidationError;
export type MailboxesListBundles500 = InternalError;
export const MailboxesListBundles500 = InternalError;
export type MailboxesListBundles504 = GatewayTimeoutError;
export const MailboxesListBundles504 = GatewayTimeoutError;
export type MailboxesOpenBundlePathParams = { readonly bundleId: string };
export const MailboxesOpenBundlePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({
    bundleId: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    ),
  }))();
export type MailboxesOpenBundleRequestJson = { readonly cursor: MailBundleCursor };
export const MailboxesOpenBundleRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({ cursor: MailBundleCursor }))();
export type MailboxesOpenBundle200 = MailBundle;
export const MailboxesOpenBundle200 = MailBundle;
export type MailboxesOpenBundle400 = MalformedRequestError;
export const MailboxesOpenBundle400 = MalformedRequestError;
export type MailboxesOpenBundle401 = UnauthorizedError;
export const MailboxesOpenBundle401 = UnauthorizedError;
export type MailboxesOpenBundle403 = ForbiddenError;
export const MailboxesOpenBundle403 = ForbiddenError;
export type MailboxesOpenBundle404 = ResourceNotFoundError;
export const MailboxesOpenBundle404 = ResourceNotFoundError;
export type MailboxesOpenBundle422 = ValidationError;
export const MailboxesOpenBundle422 = ValidationError;
export type MailboxesOpenBundle500 = InternalError;
export const MailboxesOpenBundle500 = InternalError;
export type MailboxesOpenBundle504 = GatewayTimeoutError;
export const MailboxesOpenBundle504 = GatewayTimeoutError;
export type MailboxesDraftFilterRequestJson = {
  readonly threadIds: readonly [MailboxThreadId, ...globalThis.Array<MailboxThreadId>];
  readonly instruction: string;
};
export const MailboxesDraftFilterRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    threadIds: Schema.TupleWithRest(Schema.Tuple([MailboxThreadId]), [MailboxThreadId]).check(
      Schema.isMaxLength(20).annotate({ expected: "a value with a length of at most 20" }),
    ),
    instruction: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(2000).annotate({
          expected: "a string with at most 2000 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate({
          expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
        }),
      )
      .check(
        Schema.isMaxLength(2000).annotate({ expected: "a value with a length of at most 2000" }),
      ),
  }))();
export type MailboxesDraftFilter200 = DraftFilterResponse;
export const MailboxesDraftFilter200 = DraftFilterResponse;
export type MailboxesDraftFilter400 = MalformedRequestError;
export const MailboxesDraftFilter400 = MalformedRequestError;
export type MailboxesDraftFilter401 = UnauthorizedError;
export const MailboxesDraftFilter401 = UnauthorizedError;
export type MailboxesDraftFilter403 = ForbiddenError;
export const MailboxesDraftFilter403 = ForbiddenError;
export type MailboxesDraftFilter404 = ResourceNotFoundError;
export const MailboxesDraftFilter404 = ResourceNotFoundError;
export type MailboxesDraftFilter409 = ConflictError;
export const MailboxesDraftFilter409 = ConflictError;
export type MailboxesDraftFilter422 = ValidationError;
export const MailboxesDraftFilter422 = ValidationError;
export type MailboxesDraftFilter500 = InternalError;
export const MailboxesDraftFilter500 = InternalError;
export type MailboxesDraftFilter504 = GatewayTimeoutError;
export const MailboxesDraftFilter504 = GatewayTimeoutError;
export type MailboxesImportGmailFiltersRequestJson = {
  readonly mailboxId: MailboxId;
  readonly xml: string;
  readonly digest: string;
};
export const MailboxesImportGmailFiltersRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    mailboxId: MailboxId,
    xml: Schema.String.annotate({
      description:
        "The contents of mailFilters.xml from Gmail's Filters and Blocked Addresses settings",
    })
      .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
      .check(
        Schema.isMaxCodePoints(2000000).annotate({
          expected: "a string with at most 2000000 code points",
        }),
      )
      .check(
        Schema.isMaxLength(2000000).annotate({
          expected: "a value with a length of at most 2000000",
        }),
      ),
    digest: Schema.String.annotate({
      description: "The digest the preview of this export returned",
    }),
  }))();
export type MailboxesImportGmailFilters200 = GmailFilterImport;
export const MailboxesImportGmailFilters200 = GmailFilterImport;
export type MailboxesImportGmailFilters400 = MalformedRequestError;
export const MailboxesImportGmailFilters400 = MalformedRequestError;
export type MailboxesImportGmailFilters401 = UnauthorizedError;
export const MailboxesImportGmailFilters401 = UnauthorizedError;
export type MailboxesImportGmailFilters403 = ForbiddenError;
export const MailboxesImportGmailFilters403 = ForbiddenError;
export type MailboxesImportGmailFilters404 = ResourceNotFoundError;
export const MailboxesImportGmailFilters404 = ResourceNotFoundError;
export type MailboxesImportGmailFilters409 = ConflictError;
export const MailboxesImportGmailFilters409 = ConflictError;
export type MailboxesImportGmailFilters422 = ValidationError;
export const MailboxesImportGmailFilters422 = ValidationError;
export type MailboxesImportGmailFilters500 = InternalError;
export const MailboxesImportGmailFilters500 = InternalError;
export type MailboxesImportGmailFilters504 = GatewayTimeoutError;
export const MailboxesImportGmailFilters504 = GatewayTimeoutError;
export type MailboxesPreviewGmailFilterImportRequestJson = {
  readonly mailboxId: MailboxId;
  readonly xml: string;
};
export const MailboxesPreviewGmailFilterImportRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    mailboxId: MailboxId,
    xml: Schema.String.annotate({
      description:
        "The contents of mailFilters.xml from Gmail's Filters and Blocked Addresses settings",
    })
      .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
      .check(
        Schema.isMaxCodePoints(2000000).annotate({
          expected: "a string with at most 2000000 code points",
        }),
      )
      .check(
        Schema.isMaxLength(2000000).annotate({
          expected: "a value with a length of at most 2000000",
        }),
      ),
  }))();
export type MailboxesPreviewGmailFilterImport200 = GmailFilterImportPreview;
export const MailboxesPreviewGmailFilterImport200 = GmailFilterImportPreview;
export type MailboxesPreviewGmailFilterImport400 = MalformedRequestError;
export const MailboxesPreviewGmailFilterImport400 = MalformedRequestError;
export type MailboxesPreviewGmailFilterImport401 = UnauthorizedError;
export const MailboxesPreviewGmailFilterImport401 = UnauthorizedError;
export type MailboxesPreviewGmailFilterImport403 = ForbiddenError;
export const MailboxesPreviewGmailFilterImport403 = ForbiddenError;
export type MailboxesPreviewGmailFilterImport404 = ResourceNotFoundError;
export const MailboxesPreviewGmailFilterImport404 = ResourceNotFoundError;
export type MailboxesPreviewGmailFilterImport409 = ConflictError;
export const MailboxesPreviewGmailFilterImport409 = ConflictError;
export type MailboxesPreviewGmailFilterImport422 = ValidationError;
export const MailboxesPreviewGmailFilterImport422 = ValidationError;
export type MailboxesPreviewGmailFilterImport500 = InternalError;
export const MailboxesPreviewGmailFilterImport500 = InternalError;
export type MailboxesPreviewGmailFilterImport504 = GatewayTimeoutError;
export const MailboxesPreviewGmailFilterImport504 = GatewayTimeoutError;
export type MailboxesListFilterHealth200 = globalThis.ReadonlyArray<MailFilterHealth>;
export const MailboxesListFilterHealth200 = /* @__PURE__ */ (() =>
  Schema.Array(MailFilterHealth))();
export type MailboxesListFilterHealth400 = MalformedRequestError;
export const MailboxesListFilterHealth400 = MalformedRequestError;
export type MailboxesListFilterHealth401 = UnauthorizedError;
export const MailboxesListFilterHealth401 = UnauthorizedError;
export type MailboxesListFilterHealth403 = ForbiddenError;
export const MailboxesListFilterHealth403 = ForbiddenError;
export type MailboxesListFilterHealth404 = ResourceNotFoundError;
export const MailboxesListFilterHealth404 = ResourceNotFoundError;
export type MailboxesListFilterHealth422 = ValidationError;
export const MailboxesListFilterHealth422 = ValidationError;
export type MailboxesListFilterHealth500 = InternalError;
export const MailboxesListFilterHealth500 = InternalError;
export type MailboxesListFilterHealth504 = GatewayTimeoutError;
export const MailboxesListFilterHealth504 = GatewayTimeoutError;
export type MailboxesReorderFiltersRequestJson = {
  readonly filterIds: readonly [string, ...globalThis.Array<string>];
};
export const MailboxesReorderFiltersRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    filterIds: Schema.TupleWithRest(
      Schema.Tuple([
        Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        ),
      ]),
      [
        Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        ),
      ],
    ),
  }))();
export type MailboxesReorderFilters200 = globalThis.ReadonlyArray<MailFilter>;
export const MailboxesReorderFilters200 = /* @__PURE__ */ (() => Schema.Array(MailFilter))();
export type MailboxesReorderFilters400 = MalformedRequestError;
export const MailboxesReorderFilters400 = MalformedRequestError;
export type MailboxesReorderFilters401 = UnauthorizedError;
export const MailboxesReorderFilters401 = UnauthorizedError;
export type MailboxesReorderFilters403 = ForbiddenError;
export const MailboxesReorderFilters403 = ForbiddenError;
export type MailboxesReorderFilters404 = ResourceNotFoundError;
export const MailboxesReorderFilters404 = ResourceNotFoundError;
export type MailboxesReorderFilters409 = ConflictError;
export const MailboxesReorderFilters409 = ConflictError;
export type MailboxesReorderFilters422 = ValidationError;
export const MailboxesReorderFilters422 = ValidationError;
export type MailboxesReorderFilters500 = InternalError;
export const MailboxesReorderFilters500 = InternalError;
export type MailboxesReorderFilters504 = GatewayTimeoutError;
export const MailboxesReorderFilters504 = GatewayTimeoutError;
export type MailboxesPreviewFilterRequestJson = {
  readonly name: string;
  readonly mailboxId: MailboxId | null;
  readonly enabled: boolean;
  readonly position: number;
  readonly mode: "live" | "trial";
  readonly trigger:
    | { readonly arrival: true }
    | { readonly age: { readonly olderThanDays: number } };
  readonly when: MailFilterCondition;
  readonly unless?: MailFilterCondition;
  readonly then: readonly [
    (
      | { readonly label: MailboxLabelId }
      | { readonly skipInbox: true }
      | { readonly markRead: true }
      | { readonly star: true }
      | { readonly trash: true }
      | { readonly keepLatest: true }
      | { readonly bundle: string }
      | { readonly forward: string }
    ),
    ...globalThis.Array<
      | { readonly label: MailboxLabelId }
      | { readonly skipInbox: true }
      | { readonly markRead: true }
      | { readonly star: true }
      | { readonly trash: true }
      | { readonly keepLatest: true }
      | { readonly bundle: string }
      | { readonly forward: string }
    >,
  ];
  readonly source: "manual" | "sentence" | "suggestion" | "agent" | "gmail";
};
export const MailboxesPreviewFilterRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({ expected: "a string with at most 100 code points" }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate({
          expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({ expected: "a value with a length of at most 100" }),
      ),
    mailboxId: Schema.Union([MailboxId, Schema.Null]),
    enabled: Schema.Boolean,
    position: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-2147483648).annotate({
          expected: "a value greater than or equal to -2147483648",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    mode: Schema.Union([Schema.Literal("live"), Schema.Literal("trial")]),
    trigger: Schema.Union([
      Schema.Struct({ arrival: Schema.Literal(true) }),
      Schema.Struct({
        age: Schema.Struct({
          olderThanDays: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
            .check(
              Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                expected: "a value less than or equal to 9007199254740991",
              }),
            )
            .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        }),
      }),
    ]),
    when: MailFilterCondition,
    unless: Schema.optionalKey(MailFilterCondition),
    then: Schema.TupleWithRest(
      Schema.Tuple([
        Schema.Union([
          Schema.Struct({ label: MailboxLabelId }),
          Schema.Struct({ skipInbox: Schema.Literal(true) }),
          Schema.Struct({ markRead: Schema.Literal(true) }),
          Schema.Struct({ star: Schema.Literal(true) }),
          Schema.Struct({ trash: Schema.Literal(true) }),
          Schema.Struct({ keepLatest: Schema.Literal(true) }),
          Schema.Struct({
            bundle: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(60).annotate({
                  expected: "a string with at most 60 code points",
                }),
              )
              .check(
                Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate(
                  { expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$" },
                ),
              )
              .check(
                Schema.isMaxLength(60).annotate({
                  expected: "a value with a length of at most 60",
                }),
              ),
          }),
          Schema.Struct({ forward: Schema.String }),
        ]),
      ]),
      [
        Schema.Union([
          Schema.Struct({ label: MailboxLabelId }),
          Schema.Struct({ skipInbox: Schema.Literal(true) }),
          Schema.Struct({ markRead: Schema.Literal(true) }),
          Schema.Struct({ star: Schema.Literal(true) }),
          Schema.Struct({ trash: Schema.Literal(true) }),
          Schema.Struct({ keepLatest: Schema.Literal(true) }),
          Schema.Struct({
            bundle: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(60).annotate({
                  expected: "a string with at most 60 code points",
                }),
              )
              .check(
                Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate(
                  { expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$" },
                ),
              )
              .check(
                Schema.isMaxLength(60).annotate({
                  expected: "a value with a length of at most 60",
                }),
              ),
          }),
          Schema.Struct({ forward: Schema.String }),
        ]),
      ],
    ),
    source: Schema.Union([
      Schema.Literal("manual"),
      Schema.Literal("sentence"),
      Schema.Literal("suggestion"),
      Schema.Literal("agent"),
      Schema.Literal("gmail"),
    ]),
  }))();
export type MailboxesPreviewFilter200 = FilterPreview;
export const MailboxesPreviewFilter200 = FilterPreview;
export type MailboxesPreviewFilter400 = MalformedRequestError;
export const MailboxesPreviewFilter400 = MalformedRequestError;
export type MailboxesPreviewFilter401 = UnauthorizedError;
export const MailboxesPreviewFilter401 = UnauthorizedError;
export type MailboxesPreviewFilter403 = ForbiddenError;
export const MailboxesPreviewFilter403 = ForbiddenError;
export type MailboxesPreviewFilter404 = ResourceNotFoundError;
export const MailboxesPreviewFilter404 = ResourceNotFoundError;
export type MailboxesPreviewFilter409 = ConflictError;
export const MailboxesPreviewFilter409 = ConflictError;
export type MailboxesPreviewFilter422 = ValidationError;
export const MailboxesPreviewFilter422 = ValidationError;
export type MailboxesPreviewFilter500 = InternalError;
export const MailboxesPreviewFilter500 = InternalError;
export type MailboxesPreviewFilter504 = GatewayTimeoutError;
export const MailboxesPreviewFilter504 = GatewayTimeoutError;
export type MailboxesGetFilterRunPathParams = { readonly runId: string };
export const MailboxesGetFilterRunPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({
    runId: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    ),
  }))();
export type MailboxesGetFilterRun200 = MailFilterRun;
export const MailboxesGetFilterRun200 = MailFilterRun;
export type MailboxesGetFilterRun400 = MalformedRequestError;
export const MailboxesGetFilterRun400 = MalformedRequestError;
export type MailboxesGetFilterRun401 = UnauthorizedError;
export const MailboxesGetFilterRun401 = UnauthorizedError;
export type MailboxesGetFilterRun403 = ForbiddenError;
export const MailboxesGetFilterRun403 = ForbiddenError;
export type MailboxesGetFilterRun404 = ResourceNotFoundError;
export const MailboxesGetFilterRun404 = ResourceNotFoundError;
export type MailboxesGetFilterRun422 = ValidationError;
export const MailboxesGetFilterRun422 = ValidationError;
export type MailboxesGetFilterRun500 = InternalError;
export const MailboxesGetFilterRun500 = InternalError;
export type MailboxesGetFilterRun504 = GatewayTimeoutError;
export const MailboxesGetFilterRun504 = GatewayTimeoutError;
export type MailboxesUndoFilterRunPathParams = { readonly runId: string };
export const MailboxesUndoFilterRunPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({
    runId: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    ),
  }))();
export type MailboxesUndoFilterRun202 = AcceptedMailFilterRun;
export const MailboxesUndoFilterRun202 = AcceptedMailFilterRun;
export type MailboxesUndoFilterRun400 = MalformedRequestError;
export const MailboxesUndoFilterRun400 = MalformedRequestError;
export type MailboxesUndoFilterRun401 = UnauthorizedError;
export const MailboxesUndoFilterRun401 = UnauthorizedError;
export type MailboxesUndoFilterRun403 = ForbiddenError;
export const MailboxesUndoFilterRun403 = ForbiddenError;
export type MailboxesUndoFilterRun404 = ResourceNotFoundError;
export const MailboxesUndoFilterRun404 = ResourceNotFoundError;
export type MailboxesUndoFilterRun409 = ConflictError;
export const MailboxesUndoFilterRun409 = ConflictError;
export type MailboxesUndoFilterRun422 = ValidationError;
export const MailboxesUndoFilterRun422 = ValidationError;
export type MailboxesUndoFilterRun500 = InternalError;
export const MailboxesUndoFilterRun500 = InternalError;
export type MailboxesUndoFilterRun504 = GatewayTimeoutError;
export const MailboxesUndoFilterRun504 = GatewayTimeoutError;
export type MailboxesListFilterSuggestionsQuery = {
  readonly status?: "pending" | "accepted" | "dismissed";
};
export const MailboxesListFilterSuggestionsQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    status: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("pending"),
        Schema.Literal("accepted"),
        Schema.Literal("dismissed"),
      ]),
    ),
  }))();
export type MailboxesListFilterSuggestions200 = globalThis.ReadonlyArray<MailFilterSuggestion>;
export const MailboxesListFilterSuggestions200 = /* @__PURE__ */ (() =>
  Schema.Array(MailFilterSuggestion))();
export type MailboxesListFilterSuggestions400 = MalformedRequestError;
export const MailboxesListFilterSuggestions400 = MalformedRequestError;
export type MailboxesListFilterSuggestions401 = UnauthorizedError;
export const MailboxesListFilterSuggestions401 = UnauthorizedError;
export type MailboxesListFilterSuggestions403 = ForbiddenError;
export const MailboxesListFilterSuggestions403 = ForbiddenError;
export type MailboxesListFilterSuggestions404 = ResourceNotFoundError;
export const MailboxesListFilterSuggestions404 = ResourceNotFoundError;
export type MailboxesListFilterSuggestions422 = ValidationError;
export const MailboxesListFilterSuggestions422 = ValidationError;
export type MailboxesListFilterSuggestions500 = InternalError;
export const MailboxesListFilterSuggestions500 = InternalError;
export type MailboxesListFilterSuggestions504 = GatewayTimeoutError;
export const MailboxesListFilterSuggestions504 = GatewayTimeoutError;
export type MailboxesProposeFilterRequestJson = {
  readonly rule: SuggestedMailFilter;
  readonly reason?: string | null;
};
export const MailboxesProposeFilterRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    rule: SuggestedMailFilter,
    reason: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        )
          .check(
            Schema.isMaxCodePoints(500).annotate({
              expected: "a string with at most 500 code points",
            }),
          )
          .check(
            Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate({
              expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
            }),
          )
          .check(
            Schema.isMaxLength(500).annotate({ expected: "a value with a length of at most 500" }),
          ),
        Schema.Null,
      ]).annotate({
        description: "Why the member would want this filter, shown with the suggestion",
      }),
    ),
  }))();
export type MailboxesProposeFilter200 = MailFilterSuggestion;
export const MailboxesProposeFilter200 = MailFilterSuggestion;
export type MailboxesProposeFilter400 = MalformedRequestError;
export const MailboxesProposeFilter400 = MalformedRequestError;
export type MailboxesProposeFilter401 = UnauthorizedError;
export const MailboxesProposeFilter401 = UnauthorizedError;
export type MailboxesProposeFilter403 = ForbiddenError;
export const MailboxesProposeFilter403 = ForbiddenError;
export type MailboxesProposeFilter404 = ResourceNotFoundError;
export const MailboxesProposeFilter404 = ResourceNotFoundError;
export type MailboxesProposeFilter409 = ConflictError;
export const MailboxesProposeFilter409 = ConflictError;
export type MailboxesProposeFilter422 = ValidationError;
export const MailboxesProposeFilter422 = ValidationError;
export type MailboxesProposeFilter500 = InternalError;
export const MailboxesProposeFilter500 = InternalError;
export type MailboxesProposeFilter504 = GatewayTimeoutError;
export const MailboxesProposeFilter504 = GatewayTimeoutError;
export type MailboxesAcceptFilterSuggestionPathParams = { readonly suggestionId: string };
export const MailboxesAcceptFilterSuggestionPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({
    suggestionId: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    ),
  }))();
export type MailboxesAcceptFilterSuggestion200 = AcceptedMailFilterSuggestion;
export const MailboxesAcceptFilterSuggestion200 = AcceptedMailFilterSuggestion;
export type MailboxesAcceptFilterSuggestion400 = MalformedRequestError;
export const MailboxesAcceptFilterSuggestion400 = MalformedRequestError;
export type MailboxesAcceptFilterSuggestion401 = UnauthorizedError;
export const MailboxesAcceptFilterSuggestion401 = UnauthorizedError;
export type MailboxesAcceptFilterSuggestion403 = ForbiddenError;
export const MailboxesAcceptFilterSuggestion403 = ForbiddenError;
export type MailboxesAcceptFilterSuggestion404 = ResourceNotFoundError;
export const MailboxesAcceptFilterSuggestion404 = ResourceNotFoundError;
export type MailboxesAcceptFilterSuggestion409 = ConflictError;
export const MailboxesAcceptFilterSuggestion409 = ConflictError;
export type MailboxesAcceptFilterSuggestion422 = ValidationError;
export const MailboxesAcceptFilterSuggestion422 = ValidationError;
export type MailboxesAcceptFilterSuggestion500 = InternalError;
export const MailboxesAcceptFilterSuggestion500 = InternalError;
export type MailboxesAcceptFilterSuggestion504 = GatewayTimeoutError;
export const MailboxesAcceptFilterSuggestion504 = GatewayTimeoutError;
export type MailboxesDismissFilterSuggestionPathParams = { readonly suggestionId: string };
export const MailboxesDismissFilterSuggestionPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({
    suggestionId: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    ),
  }))();
export type MailboxesDismissFilterSuggestion200 = MailFilterSuggestion;
export const MailboxesDismissFilterSuggestion200 = MailFilterSuggestion;
export type MailboxesDismissFilterSuggestion400 = MalformedRequestError;
export const MailboxesDismissFilterSuggestion400 = MalformedRequestError;
export type MailboxesDismissFilterSuggestion401 = UnauthorizedError;
export const MailboxesDismissFilterSuggestion401 = UnauthorizedError;
export type MailboxesDismissFilterSuggestion403 = ForbiddenError;
export const MailboxesDismissFilterSuggestion403 = ForbiddenError;
export type MailboxesDismissFilterSuggestion404 = ResourceNotFoundError;
export const MailboxesDismissFilterSuggestion404 = ResourceNotFoundError;
export type MailboxesDismissFilterSuggestion409 = ConflictError;
export const MailboxesDismissFilterSuggestion409 = ConflictError;
export type MailboxesDismissFilterSuggestion422 = ValidationError;
export const MailboxesDismissFilterSuggestion422 = ValidationError;
export type MailboxesDismissFilterSuggestion500 = InternalError;
export const MailboxesDismissFilterSuggestion500 = InternalError;
export type MailboxesDismissFilterSuggestion504 = GatewayTimeoutError;
export const MailboxesDismissFilterSuggestion504 = GatewayTimeoutError;
export type MailboxesListFollowUpsQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
  readonly mailboxId?: MailboxId | globalThis.ReadonlyArray<MailboxId>;
  readonly threadId?: MailboxThreadId;
  readonly status?:
    | "awaitingSend"
    | "waiting"
    | "needsAttention"
    | "closed"
    | globalThis.ReadonlyArray<"awaitingSend" | "waiting" | "needsAttention" | "closed">;
  readonly dueBefore?: string;
};
export const MailboxesListFollowUpsQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.annotate({ description: "Items per page: 20 by default, at most 100." })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          )
          .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        Schema.Null,
      ]),
    ),
    cursor: Schema.optionalKey(Schema.String),
    mailboxId: Schema.optionalKey(Schema.Union([MailboxId, Schema.Array(MailboxId)])),
    threadId: Schema.optionalKey(MailboxThreadId),
    status: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          Schema.Literal("awaitingSend"),
          Schema.Literal("waiting"),
          Schema.Literal("needsAttention"),
          Schema.Literal("closed"),
        ]),
        Schema.Array(
          Schema.Union([
            Schema.Literal("awaitingSend"),
            Schema.Literal("waiting"),
            Schema.Literal("needsAttention"),
            Schema.Literal("closed"),
          ]),
        ),
      ]),
    ),
    dueBefore: Schema.optionalKey(Schema.String),
  }))();
export type MailboxesListFollowUps200 = MailFollowUpPage;
export const MailboxesListFollowUps200 = MailFollowUpPage;
export type MailboxesListFollowUps400 = MalformedRequestError;
export const MailboxesListFollowUps400 = MalformedRequestError;
export type MailboxesListFollowUps401 = UnauthorizedError;
export const MailboxesListFollowUps401 = UnauthorizedError;
export type MailboxesListFollowUps403 = ForbiddenError;
export const MailboxesListFollowUps403 = ForbiddenError;
export type MailboxesListFollowUps422 = ValidationError;
export const MailboxesListFollowUps422 = ValidationError;
export type MailboxesListFollowUps500 = InternalError;
export const MailboxesListFollowUps500 = InternalError;
export type MailboxesListFollowUps504 = GatewayTimeoutError;
export const MailboxesListFollowUps504 = GatewayTimeoutError;
export type MailboxesCreateFollowUpHeaders = { readonly "idempotency-key"?: string };
export const MailboxesCreateFollowUpHeaders = /* @__PURE__ */ (() =>
  Schema.Struct({
    "idempotency-key": Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Optional key that makes creating a follow-up idempotent for the person. The same key and body return the original follow-up in its current state. A different body returns 409.",
      }).check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]{1,255}$")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]{1,255}$",
        }),
      ),
    ),
  }))();
export type MailboxesCreateFollowUpRequestJson = {
  readonly mailboxId: MailboxId;
  readonly messageId?: MessageId;
  readonly after?: MessageId;
  readonly condition?: MailFollowUpConditionInput;
  readonly due?: MailFollowUpDueInput;
};
export const MailboxesCreateFollowUpRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    mailboxId: MailboxId,
    messageId: Schema.optionalKey(MessageId),
    after: Schema.optionalKey(MessageId),
    condition: Schema.optionalKey(MailFollowUpConditionInput),
    due: Schema.optionalKey(MailFollowUpDueInput),
  }))();
export type MailboxesCreateFollowUp200 = MailFollowUpDetail;
export const MailboxesCreateFollowUp200 = MailFollowUpDetail;
export type MailboxesCreateFollowUp400 = MalformedRequestError;
export const MailboxesCreateFollowUp400 = MalformedRequestError;
export type MailboxesCreateFollowUp401 = UnauthorizedError;
export const MailboxesCreateFollowUp401 = UnauthorizedError;
export type MailboxesCreateFollowUp403 = ForbiddenError;
export const MailboxesCreateFollowUp403 = ForbiddenError;
export type MailboxesCreateFollowUp404 = ResourceNotFoundError;
export const MailboxesCreateFollowUp404 = ResourceNotFoundError;
export type MailboxesCreateFollowUp409 = ConflictError;
export const MailboxesCreateFollowUp409 = ConflictError;
export type MailboxesCreateFollowUp422 = ValidationError;
export const MailboxesCreateFollowUp422 = ValidationError;
export type MailboxesCreateFollowUp500 = InternalError;
export const MailboxesCreateFollowUp500 = InternalError;
export type MailboxesCreateFollowUp504 = GatewayTimeoutError;
export const MailboxesCreateFollowUp504 = GatewayTimeoutError;
export type MailboxesGetFollowUpPathParams = { readonly followUpId: MailFollowUpId };
export const MailboxesGetFollowUpPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ followUpId: MailFollowUpId }))();
export type MailboxesGetFollowUp200 = MailFollowUpDetail;
export const MailboxesGetFollowUp200 = MailFollowUpDetail;
export type MailboxesGetFollowUp400 = MalformedRequestError;
export const MailboxesGetFollowUp400 = MalformedRequestError;
export type MailboxesGetFollowUp401 = UnauthorizedError;
export const MailboxesGetFollowUp401 = UnauthorizedError;
export type MailboxesGetFollowUp403 = ForbiddenError;
export const MailboxesGetFollowUp403 = ForbiddenError;
export type MailboxesGetFollowUp404 = ResourceNotFoundError;
export const MailboxesGetFollowUp404 = ResourceNotFoundError;
export type MailboxesGetFollowUp422 = ValidationError;
export const MailboxesGetFollowUp422 = ValidationError;
export type MailboxesGetFollowUp500 = InternalError;
export const MailboxesGetFollowUp500 = InternalError;
export type MailboxesGetFollowUp504 = GatewayTimeoutError;
export const MailboxesGetFollowUp504 = GatewayTimeoutError;
export type MailboxesUpdateFollowUpPathParams = { readonly followUpId: MailFollowUpId };
export const MailboxesUpdateFollowUpPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ followUpId: MailFollowUpId }))();
export type MailboxesUpdateFollowUpRequestJson = {
  readonly expectedRevision: number;
  readonly due?: MailFollowUpDueInput;
  readonly condition?: MailFollowUpConditionInput;
  readonly state?: "open" | "done" | "stopped";
};
export const MailboxesUpdateFollowUpRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    expectedRevision: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    due: Schema.optionalKey(MailFollowUpDueInput),
    condition: Schema.optionalKey(MailFollowUpConditionInput),
    state: Schema.optionalKey(
      Schema.Union([Schema.Literal("open"), Schema.Literal("done"), Schema.Literal("stopped")]),
    ),
  }))();
export type MailboxesUpdateFollowUp200 = MailFollowUpDetail;
export const MailboxesUpdateFollowUp200 = MailFollowUpDetail;
export type MailboxesUpdateFollowUp400 = MalformedRequestError;
export const MailboxesUpdateFollowUp400 = MalformedRequestError;
export type MailboxesUpdateFollowUp401 = UnauthorizedError;
export const MailboxesUpdateFollowUp401 = UnauthorizedError;
export type MailboxesUpdateFollowUp403 = ForbiddenError;
export const MailboxesUpdateFollowUp403 = ForbiddenError;
export type MailboxesUpdateFollowUp404 = ResourceNotFoundError;
export const MailboxesUpdateFollowUp404 = ResourceNotFoundError;
export type MailboxesUpdateFollowUp409 = ConflictError;
export const MailboxesUpdateFollowUp409 = ConflictError;
export type MailboxesUpdateFollowUp422 = ValidationError;
export const MailboxesUpdateFollowUp422 = ValidationError;
export type MailboxesUpdateFollowUp500 = InternalError;
export const MailboxesUpdateFollowUp500 = InternalError;
export type MailboxesUpdateFollowUp504 = GatewayTimeoutError;
export const MailboxesUpdateFollowUp504 = GatewayTimeoutError;
export type MailboxesListIdentitiesQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
  readonly address?: string | globalThis.ReadonlyArray<string>;
};
export const MailboxesListIdentitiesQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.annotate({ description: "Items per page: 20 by default, at most 100." })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          )
          .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        Schema.Null,
      ]),
    ),
    cursor: Schema.optionalKey(Schema.String),
    address: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        )
          .check(
            Schema.isMaxCodePoints(320).annotate({
              expected: "a string with at most 320 code points",
            }),
          )
          .check(
            Schema.isMaxLength(320).annotate({ expected: "a value with a length of at most 320" }),
          ),
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
          )
            .check(
              Schema.isMaxCodePoints(320).annotate({
                expected: "a string with at most 320 code points",
              }),
            )
            .check(
              Schema.isMaxLength(320).annotate({
                expected: "a value with a length of at most 320",
              }),
            ),
        ),
      ]),
    ),
  }))();
export type MailboxesListIdentities200 = MailboxIdentityPage;
export const MailboxesListIdentities200 = MailboxIdentityPage;
export type MailboxesListIdentities400 = MalformedRequestError;
export const MailboxesListIdentities400 = MalformedRequestError;
export type MailboxesListIdentities401 = UnauthorizedError;
export const MailboxesListIdentities401 = UnauthorizedError;
export type MailboxesListIdentities403 = ForbiddenError;
export const MailboxesListIdentities403 = ForbiddenError;
export type MailboxesListIdentities422 = ValidationError;
export const MailboxesListIdentities422 = ValidationError;
export type MailboxesListIdentities500 = InternalError;
export const MailboxesListIdentities500 = InternalError;
export type MailboxesListIdentities504 = GatewayTimeoutError;
export const MailboxesListIdentities504 = GatewayTimeoutError;
export type MailboxesGetNeedsYouQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
};
export const MailboxesGetNeedsYouQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.annotate({ description: "Items per page: 20 by default, at most 100." })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          )
          .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        Schema.Null,
      ]),
    ),
    cursor: Schema.optionalKey(Schema.String),
  }))();
export type MailboxesGetNeedsYou200 = MailboxNeedsYou;
export const MailboxesGetNeedsYou200 = MailboxNeedsYou;
export type MailboxesGetNeedsYou400 = MalformedRequestError;
export const MailboxesGetNeedsYou400 = MalformedRequestError;
export type MailboxesGetNeedsYou401 = UnauthorizedError;
export const MailboxesGetNeedsYou401 = UnauthorizedError;
export type MailboxesGetNeedsYou403 = ForbiddenError;
export const MailboxesGetNeedsYou403 = ForbiddenError;
export type MailboxesGetNeedsYou422 = ValidationError;
export const MailboxesGetNeedsYou422 = ValidationError;
export type MailboxesGetNeedsYou500 = InternalError;
export const MailboxesGetNeedsYou500 = InternalError;
export type MailboxesGetNeedsYou504 = GatewayTimeoutError;
export const MailboxesGetNeedsYou504 = GatewayTimeoutError;
export type MailboxesListSplits200 = globalThis.ReadonlyArray<{
  readonly id: string;
  readonly name: string;
  readonly filter:
    | { readonly kind: "query"; readonly query: string }
    | { readonly kind: "address"; readonly address: string }
    | { readonly kind: "vip"; readonly senders: readonly [string, ...globalThis.Array<string>] };
  readonly mailboxId: MailboxId | null;
  readonly position: number;
}>;
export const MailboxesListSplits200 = /* @__PURE__ */ (() =>
  Schema.Array(
    Schema.Struct({
      id: Schema.String,
      name: Schema.String.check(
        Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
      )
        .check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
          }),
        )
        .check(
          Schema.isMaxLength(100).annotate({ expected: "a value with a length of at most 100" }),
        ),
      filter: Schema.Union([
        Schema.Struct({
          kind: Schema.Literal("query"),
          query: Schema.String.check(
            Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
          ),
        }),
        Schema.Struct({ kind: Schema.Literal("address"), address: Schema.String }),
        Schema.Struct({
          kind: Schema.Literal("vip"),
          senders: Schema.TupleWithRest(Schema.Tuple([Schema.String]), [Schema.String]),
        }),
      ]),
      mailboxId: Schema.Union([MailboxId, Schema.Null]),
      position: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
            expected: "a value greater than or equal to -9007199254740991",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(9007199254740991).annotate({
            expected: "a value less than or equal to 9007199254740991",
          }),
        ),
    }),
  ))();
export type MailboxesListSplits400 = MalformedRequestError;
export const MailboxesListSplits400 = MalformedRequestError;
export type MailboxesListSplits401 = UnauthorizedError;
export const MailboxesListSplits401 = UnauthorizedError;
export type MailboxesListSplits403 = ForbiddenError;
export const MailboxesListSplits403 = ForbiddenError;
export type MailboxesListSplits422 = ValidationError;
export const MailboxesListSplits422 = ValidationError;
export type MailboxesListSplits500 = InternalError;
export const MailboxesListSplits500 = InternalError;
export type MailboxesListSplits504 = GatewayTimeoutError;
export const MailboxesListSplits504 = GatewayTimeoutError;
export type MailboxesCreateSplitRequestJson = {
  readonly name: string;
  readonly filter:
    | { readonly kind: "query"; readonly query: string }
    | { readonly kind: "address"; readonly address: string }
    | { readonly kind: "vip"; readonly senders: readonly [string, ...globalThis.Array<string>] };
  readonly mailboxId: MailboxId | null;
  readonly position: number;
};
export const MailboxesCreateSplitRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({ expected: "a string with at most 100 code points" }),
      )
      .check(
        Schema.isMaxLength(100).annotate({ expected: "a value with a length of at most 100" }),
      ),
    filter: Schema.Union([
      Schema.Struct({
        kind: Schema.Literal("query"),
        query: Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        ),
      }),
      Schema.Struct({ kind: Schema.Literal("address"), address: Schema.String }),
      Schema.Struct({
        kind: Schema.Literal("vip"),
        senders: Schema.TupleWithRest(Schema.Tuple([Schema.String]), [Schema.String]),
      }),
    ]),
    mailboxId: Schema.Union([MailboxId, Schema.Null]),
    position: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
  }))();
export type MailboxesCreateSplit200 = {
  readonly id: string;
  readonly name: string;
  readonly filter:
    | { readonly kind: "query"; readonly query: string }
    | { readonly kind: "address"; readonly address: string }
    | { readonly kind: "vip"; readonly senders: readonly [string, ...globalThis.Array<string>] };
  readonly mailboxId: MailboxId | null;
  readonly position: number;
};
export const MailboxesCreateSplit200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: Schema.String,
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({ expected: "a string with at most 100 code points" }),
      )
      .check(
        Schema.isMaxLength(100).annotate({ expected: "a value with a length of at most 100" }),
      ),
    filter: Schema.Union([
      Schema.Struct({
        kind: Schema.Literal("query"),
        query: Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        ),
      }),
      Schema.Struct({ kind: Schema.Literal("address"), address: Schema.String }),
      Schema.Struct({
        kind: Schema.Literal("vip"),
        senders: Schema.TupleWithRest(Schema.Tuple([Schema.String]), [Schema.String]),
      }),
    ]),
    mailboxId: Schema.Union([MailboxId, Schema.Null]),
    position: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
  }))();
export type MailboxesCreateSplit400 = MalformedRequestError;
export const MailboxesCreateSplit400 = MalformedRequestError;
export type MailboxesCreateSplit401 = UnauthorizedError;
export const MailboxesCreateSplit401 = UnauthorizedError;
export type MailboxesCreateSplit403 = ForbiddenError;
export const MailboxesCreateSplit403 = ForbiddenError;
export type MailboxesCreateSplit404 = ResourceNotFoundError;
export const MailboxesCreateSplit404 = ResourceNotFoundError;
export type MailboxesCreateSplit422 = ValidationError;
export const MailboxesCreateSplit422 = ValidationError;
export type MailboxesCreateSplit500 = InternalError;
export const MailboxesCreateSplit500 = InternalError;
export type MailboxesCreateSplit504 = GatewayTimeoutError;
export const MailboxesCreateSplit504 = GatewayTimeoutError;
export type MailboxesUpdateSplitPathParams = { readonly splitId: string };
export const MailboxesUpdateSplitPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ splitId: Schema.String }))();
export type MailboxesUpdateSplitRequestJson = {
  readonly name: string;
  readonly filter:
    | { readonly kind: "query"; readonly query: string }
    | { readonly kind: "address"; readonly address: string }
    | { readonly kind: "vip"; readonly senders: readonly [string, ...globalThis.Array<string>] };
  readonly mailboxId: MailboxId | null;
  readonly position: number;
};
export const MailboxesUpdateSplitRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({ expected: "a string with at most 100 code points" }),
      )
      .check(
        Schema.isMaxLength(100).annotate({ expected: "a value with a length of at most 100" }),
      ),
    filter: Schema.Union([
      Schema.Struct({
        kind: Schema.Literal("query"),
        query: Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        ),
      }),
      Schema.Struct({ kind: Schema.Literal("address"), address: Schema.String }),
      Schema.Struct({
        kind: Schema.Literal("vip"),
        senders: Schema.TupleWithRest(Schema.Tuple([Schema.String]), [Schema.String]),
      }),
    ]),
    mailboxId: Schema.Union([MailboxId, Schema.Null]),
    position: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
  }))();
export type MailboxesUpdateSplit200 = {
  readonly id: string;
  readonly name: string;
  readonly filter:
    | { readonly kind: "query"; readonly query: string }
    | { readonly kind: "address"; readonly address: string }
    | { readonly kind: "vip"; readonly senders: readonly [string, ...globalThis.Array<string>] };
  readonly mailboxId: MailboxId | null;
  readonly position: number;
};
export const MailboxesUpdateSplit200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: Schema.String,
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({ expected: "a string with at most 100 code points" }),
      )
      .check(
        Schema.isMaxLength(100).annotate({ expected: "a value with a length of at most 100" }),
      ),
    filter: Schema.Union([
      Schema.Struct({
        kind: Schema.Literal("query"),
        query: Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        ),
      }),
      Schema.Struct({ kind: Schema.Literal("address"), address: Schema.String }),
      Schema.Struct({
        kind: Schema.Literal("vip"),
        senders: Schema.TupleWithRest(Schema.Tuple([Schema.String]), [Schema.String]),
      }),
    ]),
    mailboxId: Schema.Union([MailboxId, Schema.Null]),
    position: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
  }))();
export type MailboxesUpdateSplit400 = MalformedRequestError;
export const MailboxesUpdateSplit400 = MalformedRequestError;
export type MailboxesUpdateSplit401 = UnauthorizedError;
export const MailboxesUpdateSplit401 = UnauthorizedError;
export type MailboxesUpdateSplit403 = ForbiddenError;
export const MailboxesUpdateSplit403 = ForbiddenError;
export type MailboxesUpdateSplit404 = ResourceNotFoundError;
export const MailboxesUpdateSplit404 = ResourceNotFoundError;
export type MailboxesUpdateSplit422 = ValidationError;
export const MailboxesUpdateSplit422 = ValidationError;
export type MailboxesUpdateSplit500 = InternalError;
export const MailboxesUpdateSplit500 = InternalError;
export type MailboxesUpdateSplit504 = GatewayTimeoutError;
export const MailboxesUpdateSplit504 = GatewayTimeoutError;
export type MailboxesDeleteSplitPathParams = { readonly splitId: string };
export const MailboxesDeleteSplitPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ splitId: Schema.String }))();
export type MailboxesDeleteSplit200 = {
  readonly id: string;
  readonly name: string;
  readonly filter:
    | { readonly kind: "query"; readonly query: string }
    | { readonly kind: "address"; readonly address: string }
    | { readonly kind: "vip"; readonly senders: readonly [string, ...globalThis.Array<string>] };
  readonly mailboxId: MailboxId | null;
  readonly position: number;
};
export const MailboxesDeleteSplit200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: Schema.String,
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(100).annotate({ expected: "a string with at most 100 code points" }),
      )
      .check(
        Schema.isMaxLength(100).annotate({ expected: "a value with a length of at most 100" }),
      ),
    filter: Schema.Union([
      Schema.Struct({
        kind: Schema.Literal("query"),
        query: Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        ),
      }),
      Schema.Struct({ kind: Schema.Literal("address"), address: Schema.String }),
      Schema.Struct({
        kind: Schema.Literal("vip"),
        senders: Schema.TupleWithRest(Schema.Tuple([Schema.String]), [Schema.String]),
      }),
    ]),
    mailboxId: Schema.Union([MailboxId, Schema.Null]),
    position: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(-9007199254740991).annotate({
          expected: "a value greater than or equal to -9007199254740991",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
  }))();
export type MailboxesDeleteSplit400 = MalformedRequestError;
export const MailboxesDeleteSplit400 = MalformedRequestError;
export type MailboxesDeleteSplit401 = UnauthorizedError;
export const MailboxesDeleteSplit401 = UnauthorizedError;
export type MailboxesDeleteSplit403 = ForbiddenError;
export const MailboxesDeleteSplit403 = ForbiddenError;
export type MailboxesDeleteSplit404 = ResourceNotFoundError;
export const MailboxesDeleteSplit404 = ResourceNotFoundError;
export type MailboxesDeleteSplit422 = ValidationError;
export const MailboxesDeleteSplit422 = ValidationError;
export type MailboxesDeleteSplit500 = InternalError;
export const MailboxesDeleteSplit500 = InternalError;
export type MailboxesDeleteSplit504 = GatewayTimeoutError;
export const MailboxesDeleteSplit504 = GatewayTimeoutError;
export type MailboxesCountSplitsQuery = { readonly timeZone?: TimeZone };
export const MailboxesCountSplitsQuery = /* @__PURE__ */ (() =>
  Schema.Struct({ timeZone: Schema.optionalKey(TimeZone) }))();
export type MailboxesCountSplits200 = globalThis.ReadonlyArray<{
  readonly splitId: string;
  readonly unread: number;
  readonly capped: boolean;
}>;
export const MailboxesCountSplits200 = /* @__PURE__ */ (() =>
  Schema.Array(
    Schema.Struct({
      splitId: Schema.String,
      unread: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(9007199254740991).annotate({
            expected: "a value less than or equal to 9007199254740991",
          }),
        ),
      capped: Schema.Boolean,
    }),
  ))();
export type MailboxesCountSplits400 = MalformedRequestError;
export const MailboxesCountSplits400 = MalformedRequestError;
export type MailboxesCountSplits401 = UnauthorizedError;
export const MailboxesCountSplits401 = UnauthorizedError;
export type MailboxesCountSplits403 = ForbiddenError;
export const MailboxesCountSplits403 = ForbiddenError;
export type MailboxesCountSplits422 = ValidationError;
export const MailboxesCountSplits422 = ValidationError;
export type MailboxesCountSplits500 = InternalError;
export const MailboxesCountSplits500 = InternalError;
export type MailboxesCountSplits504 = GatewayTimeoutError;
export const MailboxesCountSplits504 = GatewayTimeoutError;
export type MailboxesListOrganizationThreadsQuery = {
  readonly includeReplyEvidence?: boolean | null;
  readonly includeCoverage?: boolean | null;
  readonly limit?: number | null;
  readonly cursor?: string;
  readonly after?: string;
  readonly before?: string;
  readonly recipient?: string;
  readonly senders?: string | globalThis.ReadonlyArray<string>;
  readonly subject?: string;
  readonly hasAttachment?: boolean | null;
  readonly labelName?: string;
  readonly excludeTrash?: boolean | null;
  readonly q?: string;
  readonly state?: "active" | "done";
  readonly folder?: MailboxThreadFolder;
  readonly label?: MailboxLabelId;
  readonly bundle?: string;
  readonly unread?: boolean | null;
  readonly starred?: boolean | null;
  readonly snoozed?: boolean | null;
  readonly order?: "wake";
  readonly mailboxId?: MailboxId | globalThis.ReadonlyArray<MailboxId>;
  readonly kind?: "personal" | "shared";
  readonly conversation?: ConversationId;
};
export const MailboxesListOrganizationThreadsQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    includeReplyEvidence: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    includeCoverage: Schema.optionalKey(
      Schema.Union([
        Schema.Boolean.annotate({
          description:
            "Also return `coverage`: the mailboxes the list looked at, the requested ones it could not read, and whether a search reached its ranking limit.",
        }),
        Schema.Null,
      ]),
    ),
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.annotate({ description: "Items per page: 20 by default, at most 100." })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          )
          .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        Schema.Null,
      ]),
    ),
    cursor: Schema.optionalKey(Schema.String),
    after: Schema.optionalKey(Schema.String),
    before: Schema.optionalKey(Schema.String),
    recipient: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Threads with a message to this address, or delivered to it. A whole address matches exactly. Other text matches part of the address.",
      }),
    ),
    senders: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
    subject: Schema.optionalKey(
      Schema.String.annotate({
        description: "Threads with an email whose subject contains this text, ignoring case.",
      }),
    ),
    hasAttachment: Schema.optionalKey(
      Schema.Union([
        Schema.Boolean.annotate({
          description:
            "true: threads with a received or sent message that has an attached file. false: threads without one. Images shown in the body do not count.",
        }),
        Schema.Null,
      ]),
    ),
    labelName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Threads carrying a label with this name or slug, ignoring case, whichever mailbox it belongs to.",
      }),
    ),
    excludeTrash: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    q: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Search subjects, participants, message text, and attachment filenames by semantic and keyword relevance. Filters narrow the search. Returns up to 100 best-matching threads across cursor pages. With no search, the list uses its requested sort order. New mail can take a few seconds to become searchable. Attachment contents are not searched.",
      }),
    ),
    state: Schema.optionalKey(Schema.Union([Schema.Literal("active"), Schema.Literal("done")])),
    folder: Schema.optionalKey(MailboxThreadFolder),
    label: Schema.optionalKey(MailboxLabelId),
    bundle: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A bundle ID from listBundles: the conversations your filters put in that bundle. Another reader's bundle lists nothing.",
      }),
    ),
    unread: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    starred: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    snoozed: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    order: Schema.optionalKey(
      Schema.Literal("wake").annotate({
        description:
          "With snoozed=true and no q, list earliest wake first, then thread ID ascending. Keep the same order when passing back a cursor. Search results use relevance order.",
      }),
    ),
    mailboxId: Schema.optionalKey(Schema.Union([MailboxId, Schema.Array(MailboxId)])),
    kind: Schema.optionalKey(Schema.Union([Schema.Literal("personal"), Schema.Literal("shared")])),
    conversation: Schema.optionalKey(ConversationId),
  }))();
export type MailboxesListOrganizationThreads200 = OrganizationMailboxThreadPage;
export const MailboxesListOrganizationThreads200 = OrganizationMailboxThreadPage;
export type MailboxesListOrganizationThreads400 = MalformedRequestError;
export const MailboxesListOrganizationThreads400 = MalformedRequestError;
export type MailboxesListOrganizationThreads401 = UnauthorizedError;
export const MailboxesListOrganizationThreads401 = UnauthorizedError;
export type MailboxesListOrganizationThreads403 = ForbiddenError;
export const MailboxesListOrganizationThreads403 = ForbiddenError;
export type MailboxesListOrganizationThreads404 = ResourceNotFoundError;
export const MailboxesListOrganizationThreads404 = ResourceNotFoundError;
export type MailboxesListOrganizationThreads422 = ValidationError;
export const MailboxesListOrganizationThreads422 = ValidationError;
export type MailboxesListOrganizationThreads500 = InternalError;
export const MailboxesListOrganizationThreads500 = InternalError;
export type MailboxesListOrganizationThreads504 = GatewayTimeoutError;
export const MailboxesListOrganizationThreads504 = GatewayTimeoutError;
export type MailboxesBatchGetThreadsQuery = {
  readonly threadId: MailboxThreadId | globalThis.ReadonlyArray<MailboxThreadId>;
  readonly messages?: number | null;
};
export const MailboxesBatchGetThreadsQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    threadId: Schema.Union([MailboxThreadId, Schema.Array(MailboxThreadId)]),
    messages: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.annotate({
          description: "Newest messages to return per thread: 5 by default, at most 10.",
        })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          )
          .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        Schema.Null,
      ]),
    ),
  }))();
export type MailboxesBatchGetThreads200 = MailboxThreadBatch;
export const MailboxesBatchGetThreads200 = MailboxThreadBatch;
export type MailboxesBatchGetThreads400 = MalformedRequestError;
export const MailboxesBatchGetThreads400 = MalformedRequestError;
export type MailboxesBatchGetThreads401 = UnauthorizedError;
export const MailboxesBatchGetThreads401 = UnauthorizedError;
export type MailboxesBatchGetThreads403 = ForbiddenError;
export const MailboxesBatchGetThreads403 = ForbiddenError;
export type MailboxesBatchGetThreads422 = ValidationError;
export const MailboxesBatchGetThreads422 = ValidationError;
export type MailboxesBatchGetThreads500 = InternalError;
export const MailboxesBatchGetThreads500 = InternalError;
export type MailboxesBatchGetThreads504 = GatewayTimeoutError;
export const MailboxesBatchGetThreads504 = GatewayTimeoutError;
export type MailboxesListWaitingQuery = {
  readonly on: "me" | "them";
  readonly limit?: number | null;
  readonly cursor?: string;
  readonly after?: string;
  readonly before?: string;
  readonly mailboxId?: MailboxId | globalThis.ReadonlyArray<MailboxId>;
};
export const MailboxesListWaitingQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    on: Schema.Union([Schema.Literal("me"), Schema.Literal("them")]).annotate({
      description: "`me`: what the caller owes others. `them`: what others owe the caller.",
    }),
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.annotate({ description: "Items per page: 20 by default, at most 100." })
          .check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          )
          .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        Schema.Null,
      ]),
    ),
    cursor: Schema.optionalKey(Schema.String),
    after: Schema.optionalKey(Schema.String),
    before: Schema.optionalKey(Schema.String),
    mailboxId: Schema.optionalKey(Schema.Union([MailboxId, Schema.Array(MailboxId)])),
  }))();
export type MailboxesListWaiting200 = MailWaitingPage;
export const MailboxesListWaiting200 = MailWaitingPage;
export type MailboxesListWaiting400 = MalformedRequestError;
export const MailboxesListWaiting400 = MalformedRequestError;
export type MailboxesListWaiting401 = UnauthorizedError;
export const MailboxesListWaiting401 = UnauthorizedError;
export type MailboxesListWaiting403 = ForbiddenError;
export const MailboxesListWaiting403 = ForbiddenError;
export type MailboxesListWaiting422 = ValidationError;
export const MailboxesListWaiting422 = ValidationError;
export type MailboxesListWaiting500 = InternalError;
export const MailboxesListWaiting500 = InternalError;
export type MailboxesListWaiting504 = GatewayTimeoutError;
export const MailboxesListWaiting504 = GatewayTimeoutError;

export const MailboxesListEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesList", "/v1/mailboxes", {
    query: MailboxesListQuery,
    success: MailboxesList200,
    error: [
      MailboxesList400.pipe(HttpApiSchema.status(400)),
      MailboxesList401.pipe(HttpApiSchema.status(401)),
      MailboxesList403.pipe(HttpApiSchema.status(403)),
      MailboxesList422.pipe(HttpApiSchema.status(422)),
      MailboxesList500,
      MailboxesList504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.list")
    .annotate(OpenApi.Summary, "List mailboxes")
    .annotate(
      OpenApi.Description,
      "Returns summaries of the mailboxes the caller can read, newest first, filterable by namespace (`namespaceId`) and creation time (`after`, `before`). Pass `nextCursor` back as `cursor` for the next page; it is null on the last page. Read a mailbox's endpoints and metadata with `GET /v1/mailboxes/{id}`.",
    ))();
export const MailboxesCreateEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesCreate", "/v1/mailboxes", {
    headers: MailboxesCreateHeaders,
    payload: MailboxesCreateRequestJson,
    success: MailboxesCreate201.pipe(HttpApiSchema.status(201)),
    error: [
      MailboxesCreate400.pipe(HttpApiSchema.status(400)),
      MailboxesCreate401.pipe(HttpApiSchema.status(401)),
      MailboxesCreate402.pipe(HttpApiSchema.status(402)),
      MailboxesCreate403.pipe(HttpApiSchema.status(403)),
      MailboxesCreate404.pipe(HttpApiSchema.status(404)),
      MailboxesCreate409.pipe(HttpApiSchema.status(409)),
      MailboxesCreate422.pipe(HttpApiSchema.status(422)),
      MailboxesCreate500,
      MailboxesCreate502.pipe(HttpApiSchema.status(502)),
      MailboxesCreate504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.create")
    .annotate(OpenApi.Summary, "Create a mailbox")
    .annotate(
      OpenApi.Description,
      "Creates a mailbox with one endpoint and returns it with status 201; the caller gets an admin grant on it. An email endpoint's address must be the organization's available Samva address, which `GET /v1/whoami` lists in `organization.hostedAddresses`, or one on a verified domain with receiving enabled, and the mailbox sends from it once its sendingStatus is ready. On a domain with catch-all off, the domain starts accepting the address, which also needs `domains:update`. A Samva address returns pending while sending setup completes. A phone endpoint's address is a number the organization connected on that channel, in E.164 form. The slug defaults to the address's local part, or a phone number's digits. Pass `slug` when that is taken or not a valid slug. The mailbox receives mail from now on; mail that arrived earlier is not added to it. Pass Idempotency-Key to retry safely: the same key and body return the original mailbox in its current state; a changed body returns 409. Conflicts if the address or slug is already in use. Returns 402 when the organization is at its plan's mailbox allowance or at its mailbox storage allowance; incoming mail is still received past the storage allowance.",
    ))();
export const MailboxesGetEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesGet", "/v1/mailboxes/:id", {
    params: MailboxesGetPathParams,
    success: MailboxesGet200,
    error: [
      MailboxesGet400.pipe(HttpApiSchema.status(400)),
      MailboxesGet401.pipe(HttpApiSchema.status(401)),
      MailboxesGet403.pipe(HttpApiSchema.status(403)),
      MailboxesGet404.pipe(HttpApiSchema.status(404)),
      MailboxesGet422.pipe(HttpApiSchema.status(422)),
      MailboxesGet500,
      MailboxesGet504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.get")
    .annotate(OpenApi.Summary, "Get a mailbox")
    .annotate(
      OpenApi.Description,
      "Returns a mailbox with its endpoints and metadata; each endpoint says whether it is the mailbox's default on its channel. Its grants are `GET /v1/mailboxes/{id}/grants` and its send policies `GET /v1/mailboxes/{id}/policies`.",
    ))();
export const MailboxesRemoveEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.delete("mailboxesRemove", "/v1/mailboxes/:id", {
    params: MailboxesRemovePathParams,
    success: MailboxesRemove200,
    error: [
      MailboxesRemove400.pipe(HttpApiSchema.status(400)),
      MailboxesRemove401.pipe(HttpApiSchema.status(401)),
      MailboxesRemove403.pipe(HttpApiSchema.status(403)),
      MailboxesRemove404.pipe(HttpApiSchema.status(404)),
      MailboxesRemove422.pipe(HttpApiSchema.status(422)),
      MailboxesRemove500,
      MailboxesRemove502.pipe(HttpApiSchema.status(502)),
      MailboxesRemove504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.remove")
    .annotate(OpenApi.Summary, "Delete a mailbox")
    .annotate(
      OpenApi.Description,
      "Deletes a mailbox with its endpoints, threads, drafts, and history. The messages it received retain their privacy. The mailbox leaves every API key scope and webhook endpoint filter that named it; a key or endpoint left with no mailbox is disabled. A signed-in organization owner may delete a former member's personal mailbox without reading it.",
    ))();
export const MailboxesUpdateEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.patch("mailboxesUpdate", "/v1/mailboxes/:id", {
    params: MailboxesUpdatePathParams,
    payload: MailboxesUpdateRequestJson,
    success: MailboxesUpdate200,
    error: [
      MailboxesUpdate400.pipe(HttpApiSchema.status(400)),
      MailboxesUpdate401.pipe(HttpApiSchema.status(401)),
      MailboxesUpdate403.pipe(HttpApiSchema.status(403)),
      MailboxesUpdate404.pipe(HttpApiSchema.status(404)),
      MailboxesUpdate422.pipe(HttpApiSchema.status(422)),
      MailboxesUpdate500,
      MailboxesUpdate504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.update")
    .annotate(OpenApi.Summary, "Update a mailbox")
    .annotate(
      OpenApi.Description,
      "Updates the fields you name and keeps the rest. `metadata` merges into the stored metadata by key, and a `null` value deletes that key. Change an endpoint's sender name or default with `PATCH /v1/mailboxes/{id}/endpoints/{endpointId}`.",
    ))();
export const MailboxesListActionsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListActions", "/v1/mailboxes/:id/actions", {
    params: MailboxesListActionsPathParams,
    query: MailboxesListActionsQuery,
    success: MailboxesListActions200,
    error: [
      MailboxesListActions400.pipe(HttpApiSchema.status(400)),
      MailboxesListActions401.pipe(HttpApiSchema.status(401)),
      MailboxesListActions403.pipe(HttpApiSchema.status(403)),
      MailboxesListActions404.pipe(HttpApiSchema.status(404)),
      MailboxesListActions422.pipe(HttpApiSchema.status(422)),
      MailboxesListActions500,
      MailboxesListActions504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listActions")
    .annotate(OpenApi.Summary, "List mailbox actions")
    .annotate(
      OpenApi.Description,
      "Returns the actions proposed on a mailbox, newest first, filterable by `threadId`, `state` (`approvalRequired` lists the actions waiting for a person), and creation time (`after`, `before`). Filters apply together within the mailbox. Pass `nextCursor` back as `cursor` for the next page; it is null on the last page.",
    ))();
export const MailboxesGetActionEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesGetAction", "/v1/mailboxes/:id/actions/:actionId", {
    params: MailboxesGetActionPathParams,
    success: MailboxesGetAction200,
    error: [
      MailboxesGetAction400.pipe(HttpApiSchema.status(400)),
      MailboxesGetAction401.pipe(HttpApiSchema.status(401)),
      MailboxesGetAction403.pipe(HttpApiSchema.status(403)),
      MailboxesGetAction404.pipe(HttpApiSchema.status(404)),
      MailboxesGetAction422.pipe(HttpApiSchema.status(422)),
      MailboxesGetAction500,
      MailboxesGetAction504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.getAction")
    .annotate(OpenApi.Summary, "Get a mailbox action")
    .annotate(
      OpenApi.Description,
      "Returns one action with its current progress. Send actions expose their immutable approved content, deadline, problem, and accepted receipt. A caller with mailbox read access may inspect actions; send-only callers may inspect only their own proposals. Acceptance and mailbox completion do not mean recipient delivery.",
    ))();
export const MailboxesApproveActionEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesApproveAction", "/v1/mailboxes/:id/actions/:actionId/approve", {
    params: MailboxesApproveActionPathParams,
    payload: MailboxesApproveActionRequestJson,
    success: [MailboxesApproveAction200, MailboxesApproveAction202.pipe(HttpApiSchema.status(202))],
    error: [
      MailboxesApproveAction400.pipe(HttpApiSchema.status(400)),
      MailboxesApproveAction401.pipe(HttpApiSchema.status(401)),
      MailboxesApproveAction402.pipe(HttpApiSchema.status(402)),
      MailboxesApproveAction403.pipe(HttpApiSchema.status(403)),
      MailboxesApproveAction404.pipe(HttpApiSchema.status(404)),
      MailboxesApproveAction409.pipe(HttpApiSchema.status(409)),
      MailboxesApproveAction422.pipe(HttpApiSchema.status(422)),
      MailboxesApproveAction429.pipe(HttpApiSchema.status(429)),
      MailboxesApproveAction500,
      MailboxesApproveAction502.pipe(HttpApiSchema.status(502)),
      MailboxesApproveAction503.pipe(HttpApiSchema.status(503)),
      MailboxesApproveAction504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.approveAction")
    .annotate(OpenApi.Summary, "Approve a mailbox action")
    .annotate(
      OpenApi.Description,
      "Records approval of a send and returns 202 while it is pending. A send is queued for automatic retry within 15 minutes of approval; repeating approval does not extend this deadline. Accepted, completed, and notSent replays return 200. No expiry applies before approval. Only a person signed in or through OAuth may approve, and never the proposer; an API key is rejected with `403`. Approving a held tool call records the decision and returns 200 without running it. Its agent runs the call later only if Samva authorizes that run against the current policy and conversation. Other non-send approvals complete synchronously and return 200 with their own execution states. For a send, reply or tool call, set `always: true` to add an actor-specific rule allowing matching future actions, subject to policy floors and guards. Other actions refuse it. Remembering an allowance for a hosted agent or API key requires an organization owner or admin; for a hosted agent's integration tool call it lets that tool run without approval for every agent, which only the organization owner may do. A held action's `alwaysAllow` says who may and whether the caller can. A hand-off cannot be always allowed. The action's `resolution` names the approver; approving a held send publishes one `mailbox.action.resolved` event.",
    ))();
export const MailboxesCancelActionEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesCancelAction", "/v1/mailboxes/:id/actions/:actionId/cancel", {
    params: MailboxesCancelActionPathParams,
    success: [MailboxesCancelAction200, MailboxesCancelAction202.pipe(HttpApiSchema.status(202))],
    error: [
      MailboxesCancelAction400.pipe(HttpApiSchema.status(400)),
      MailboxesCancelAction401.pipe(HttpApiSchema.status(401)),
      MailboxesCancelAction402.pipe(HttpApiSchema.status(402)),
      MailboxesCancelAction403.pipe(HttpApiSchema.status(403)),
      MailboxesCancelAction404.pipe(HttpApiSchema.status(404)),
      MailboxesCancelAction409.pipe(HttpApiSchema.status(409)),
      MailboxesCancelAction422.pipe(HttpApiSchema.status(422)),
      MailboxesCancelAction429.pipe(HttpApiSchema.status(429)),
      MailboxesCancelAction500,
      MailboxesCancelAction502.pipe(HttpApiSchema.status(502)),
      MailboxesCancelAction503.pipe(HttpApiSchema.status(503)),
      MailboxesCancelAction504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.cancelAction")
    .annotate(OpenApi.Summary, "Cancel a mailbox send")
    .annotate(
      OpenApi.Description,
      "Cancels a definitely unsent action and reopens its draft atomically. Only an authorized person who proposed the send or can approve actions may cancel; an API key is rejected with `403`, even one with full access. Accepted sends return 409 with their winning receipt and cannot be withdrawn. An uncertain send requires reconciliation and cannot be cancelled as unsent. Cancelling a send held for approval records `resolution.outcome: cancelled` and publishes one `mailbox.action.resolved` event.",
    ))();
export const MailboxesDenyActionEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesDenyAction", "/v1/mailboxes/:id/actions/:actionId/deny", {
    params: MailboxesDenyActionPathParams,
    payload: MailboxesDenyActionRequestJson,
    success: MailboxesDenyAction200,
    error: [
      MailboxesDenyAction400.pipe(HttpApiSchema.status(400)),
      MailboxesDenyAction401.pipe(HttpApiSchema.status(401)),
      MailboxesDenyAction403.pipe(HttpApiSchema.status(403)),
      MailboxesDenyAction404.pipe(HttpApiSchema.status(404)),
      MailboxesDenyAction409.pipe(HttpApiSchema.status(409)),
      MailboxesDenyAction422.pipe(HttpApiSchema.status(422)),
      MailboxesDenyAction500,
      MailboxesDenyAction504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.denyAction")
    .annotate(OpenApi.Summary, "Deny a mailbox action")
    .annotate(
      OpenApi.Description,
      "Denies an action waiting for approval with a reason and returns it without executing it. Only a person signed in or through OAuth may deny, and never the one who proposed it; an API key is rejected with `403`. The action's `resolution` records the denier and reason; denying a held send publishes one `mailbox.action.resolved` event.",
    ))();
export const MailboxesRetryActionEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesRetryAction", "/v1/mailboxes/:id/actions/:actionId/retry", {
    params: MailboxesRetryActionPathParams,
    success: [MailboxesRetryAction200, MailboxesRetryAction202.pipe(HttpApiSchema.status(202))],
    error: [
      MailboxesRetryAction400.pipe(HttpApiSchema.status(400)),
      MailboxesRetryAction401.pipe(HttpApiSchema.status(401)),
      MailboxesRetryAction402.pipe(HttpApiSchema.status(402)),
      MailboxesRetryAction403.pipe(HttpApiSchema.status(403)),
      MailboxesRetryAction404.pipe(HttpApiSchema.status(404)),
      MailboxesRetryAction409.pipe(HttpApiSchema.status(409)),
      MailboxesRetryAction422.pipe(HttpApiSchema.status(422)),
      MailboxesRetryAction429.pipe(HttpApiSchema.status(429)),
      MailboxesRetryAction500,
      MailboxesRetryAction502.pipe(HttpApiSchema.status(502)),
      MailboxesRetryAction503.pipe(HttpApiSchema.status(503)),
      MailboxesRetryAction504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.retryAction")
    .annotate(OpenApi.Summary, "Resume a mailbox send")
    .annotate(
      OpenApi.Description,
      "Resumes the same eligible action while preserving its content, message identity, existing retry delays and original deadline. A queued action can resume while cleanup from an ended send attempt waits. A send attempt that is still running or whose status is unknown cannot be retried. Only an authorized person who proposed the send or can approve actions may retry; an API key is rejected with `403`, even one with full access. Automatic waits need no manual Retry. This does not grant new approval or resubmit an accepted or uncertain send.",
    ))();
export const MailboxesPreviewSendReviewEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesPreviewSendReview", "/v1/mailboxes/:id/actions/:actionId/review", {
    params: MailboxesPreviewSendReviewPathParams,
    success: MailboxesPreviewSendReview200,
    error: [
      MailboxesPreviewSendReview400.pipe(HttpApiSchema.status(400)),
      MailboxesPreviewSendReview401.pipe(HttpApiSchema.status(401)),
      MailboxesPreviewSendReview403.pipe(HttpApiSchema.status(403)),
      MailboxesPreviewSendReview404.pipe(HttpApiSchema.status(404)),
      MailboxesPreviewSendReview409.pipe(HttpApiSchema.status(409)),
      MailboxesPreviewSendReview422.pipe(HttpApiSchema.status(422)),
      MailboxesPreviewSendReview500,
      MailboxesPreviewSendReview504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.previewSendReview")
    .annotate(OpenApi.Summary, "Preview a review request")
    .annotate(
      OpenApi.Description,
      "Returns the masked text and facts you can share with a Samva reviewer about a stopped email. The preview includes a recipient count but no separate address or subject fields. Check the text before sharing it. Links and quoted replies can still contain email addresses or parts of the subject. Only the signed-in owner of the personal mailbox can open this preview. Opening it shares nothing with a reviewer. To request a review, send back the preview's `version`.",
    ))();
export const MailboxesRequestSendReviewEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesRequestSendReview", "/v1/mailboxes/:id/actions/:actionId/review", {
    params: MailboxesRequestSendReviewPathParams,
    payload: MailboxesRequestSendReviewRequestJson,
    success: MailboxesRequestSendReview200,
    error: [
      MailboxesRequestSendReview400.pipe(HttpApiSchema.status(400)),
      MailboxesRequestSendReview401.pipe(HttpApiSchema.status(401)),
      MailboxesRequestSendReview403.pipe(HttpApiSchema.status(403)),
      MailboxesRequestSendReview404.pipe(HttpApiSchema.status(404)),
      MailboxesRequestSendReview409.pipe(HttpApiSchema.status(409)),
      MailboxesRequestSendReview422.pipe(HttpApiSchema.status(422)),
      MailboxesRequestSendReview500,
      MailboxesRequestSendReview504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.requestSendReview")
    .annotate(OpenApi.Summary, "Request a review of a stopped email")
    .annotate(
      OpenApi.Description,
      "Shares the previewed text and facts with Samva's reviewers and asks for a decision. `version` must be the preview's. When the preview has changed since, the request is refused with `409` and `resource: MailboxReviewPreview`, and nothing is shared. A mailbox has one open request at a time, and an email can be reviewed once. Only the signed-in owner of the personal mailbox may do this; every API key, agent and other member is rejected with `403`.",
    ))();
export const MailboxesDismissStoppedSendEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post(
    "mailboxesDismissStoppedSend",
    "/v1/mailboxes/:id/actions/:actionId/review/dismiss",
    {
      params: MailboxesDismissStoppedSendPathParams,
      success: MailboxesDismissStoppedSend200,
      error: [
        MailboxesDismissStoppedSend400.pipe(HttpApiSchema.status(400)),
        MailboxesDismissStoppedSend401.pipe(HttpApiSchema.status(401)),
        MailboxesDismissStoppedSend403.pipe(HttpApiSchema.status(403)),
        MailboxesDismissStoppedSend404.pipe(HttpApiSchema.status(404)),
        MailboxesDismissStoppedSend409.pipe(HttpApiSchema.status(409)),
        MailboxesDismissStoppedSend422.pipe(HttpApiSchema.status(422)),
        MailboxesDismissStoppedSend500,
        MailboxesDismissStoppedSend504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.dismissStoppedSend")
    .annotate(OpenApi.Summary, "Dismiss a stopped email")
    .annotate(
      OpenApi.Description,
      "Closes a stopped email that has nothing to edit, such as an automatic forward. It stays unsent and its text is erased. Only the signed-in owner of the personal mailbox may do this; every API key, agent and other member is rejected with `403`.",
    ))();
export const MailboxesEditStoppedSendEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post(
    "mailboxesEditStoppedSend",
    "/v1/mailboxes/:id/actions/:actionId/review/edit",
    {
      params: MailboxesEditStoppedSendPathParams,
      success: MailboxesEditStoppedSend200,
      error: [
        MailboxesEditStoppedSend400.pipe(HttpApiSchema.status(400)),
        MailboxesEditStoppedSend401.pipe(HttpApiSchema.status(401)),
        MailboxesEditStoppedSend403.pipe(HttpApiSchema.status(403)),
        MailboxesEditStoppedSend404.pipe(HttpApiSchema.status(404)),
        MailboxesEditStoppedSend409.pipe(HttpApiSchema.status(409)),
        MailboxesEditStoppedSend422.pipe(HttpApiSchema.status(422)),
        MailboxesEditStoppedSend500,
        MailboxesEditStoppedSend504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.editStoppedSend")
    .annotate(OpenApi.Summary, "Edit a stopped email")
    .annotate(
      OpenApi.Description,
      "Reopens a stopped email as a new draft with its recipients, attachments, quote and thread, and closes the stopped email. Repeating the call answers the same draft. An automatic forward has nothing to edit. Only the signed-in owner of the personal mailbox may do this; every API key, agent and other member is rejected with `403`.",
    ))();
export const MailboxesWithdrawSendReviewEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post(
    "mailboxesWithdrawSendReview",
    "/v1/mailboxes/:id/actions/:actionId/review/withdraw",
    {
      params: MailboxesWithdrawSendReviewPathParams,
      success: MailboxesWithdrawSendReview200,
      error: [
        MailboxesWithdrawSendReview400.pipe(HttpApiSchema.status(400)),
        MailboxesWithdrawSendReview401.pipe(HttpApiSchema.status(401)),
        MailboxesWithdrawSendReview403.pipe(HttpApiSchema.status(403)),
        MailboxesWithdrawSendReview404.pipe(HttpApiSchema.status(404)),
        MailboxesWithdrawSendReview409.pipe(HttpApiSchema.status(409)),
        MailboxesWithdrawSendReview422.pipe(HttpApiSchema.status(422)),
        MailboxesWithdrawSendReview500,
        MailboxesWithdrawSendReview504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.withdrawSendReview")
    .annotate(OpenApi.Summary, "Withdraw a review request")
    .annotate(
      OpenApi.Description,
      "Ends an open review request and erases the shared text. The email stays unsent and cannot be sent for review again. Only the signed-in owner of the personal mailbox may do this; every API key, agent and other member is rejected with `403`.",
    ))();
export const MailboxesListAddressesEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListAddresses", "/v1/mailboxes/:id/addresses", {
    params: MailboxesListAddressesPathParams,
    query: MailboxesListAddressesQuery,
    success: MailboxesListAddresses200,
    error: [
      MailboxesListAddresses400.pipe(HttpApiSchema.status(400)),
      MailboxesListAddresses401.pipe(HttpApiSchema.status(401)),
      MailboxesListAddresses403.pipe(HttpApiSchema.status(403)),
      MailboxesListAddresses404.pipe(HttpApiSchema.status(404)),
      MailboxesListAddresses422.pipe(HttpApiSchema.status(422)),
      MailboxesListAddresses500,
      MailboxesListAddresses504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listAddresses")
    .annotate(OpenApi.Summary, "List mailbox addresses")
    .annotate(
      OpenApi.Description,
      "Lists up to 1000 distinct registered and observed email addresses in sorted order, retaining registered endpoints first when the bound applies. With recipient query parameters, resolves only those candidates as this mailbox’s own addresses, including plus fallback but excluding literal tagged endpoints owned by another mailbox. Use this candidate read for reply addressing.",
    ))();
export const MailboxesGetAgentActivityEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesGetAgentActivity", "/v1/mailboxes/:id/agent-activity", {
    params: MailboxesGetAgentActivityPathParams,
    query: MailboxesGetAgentActivityQuery,
    success: MailboxesGetAgentActivity200,
    error: [
      MailboxesGetAgentActivity400.pipe(HttpApiSchema.status(400)),
      MailboxesGetAgentActivity401.pipe(HttpApiSchema.status(401)),
      MailboxesGetAgentActivity403.pipe(HttpApiSchema.status(403)),
      MailboxesGetAgentActivity404.pipe(HttpApiSchema.status(404)),
      MailboxesGetAgentActivity422.pipe(HttpApiSchema.status(422)),
      MailboxesGetAgentActivity500,
      MailboxesGetAgentActivity504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.getAgentActivity")
    .annotate(OpenApi.Summary, "Get mailbox activity")
    .annotate(
      OpenApi.Description,
      "Counts the actions proposed, events recorded, and bookings created, rescheduled, or cancelled in the mailbox window. Returns the median time from an inbound message to its first accepted agent reply in the window, or null when there are no pairs. Omit `after` and `before` for all time. Pending approvals count what is waiting now. List the underlying actions and events with `GET /v1/mailboxes/{id}/actions` and `GET /v1/mailboxes/{id}/events`.",
    ))();
export const MailboxesListAutomatedSendsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListAutomatedSends", "/v1/mailboxes/:id/automated", {
    params: MailboxesListAutomatedSendsPathParams,
    query: MailboxesListAutomatedSendsQuery,
    success: MailboxesListAutomatedSends200,
    error: [
      MailboxesListAutomatedSends400.pipe(HttpApiSchema.status(400)),
      MailboxesListAutomatedSends401.pipe(HttpApiSchema.status(401)),
      MailboxesListAutomatedSends403.pipe(HttpApiSchema.status(403)),
      MailboxesListAutomatedSends404.pipe(HttpApiSchema.status(404)),
      MailboxesListAutomatedSends422.pipe(HttpApiSchema.status(422)),
      MailboxesListAutomatedSends500,
      MailboxesListAutomatedSends504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listAutomatedSends")
    .annotate(OpenApi.Summary, "List a mailbox's automated sends")
    .annotate(
      OpenApi.Description,
      "Lists the direct transactional sends this mailbox keeps in its Automated history, one entry per recipient, newest first. A domain, sender, or send chooses the mailbox: `full_history` entries appear when the send is accepted, and `on_reply` entries appear only once that recipient's reply reaches this mailbox. Entries are not threads: they carry no unread state, raise no notification, and wake no agent. `q` matches every word as a prefix of the subject, recipient, or sender. `threadId` lists the entries a reply in that thread answers. Requires thread read access on the mailbox. Pass `nextCursor` back as `cursor` for the next page.",
    ))();
export const MailboxesGetAutomatedSendEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesGetAutomatedSend", "/v1/mailboxes/:id/automated/:automatedSendId", {
    params: MailboxesGetAutomatedSendPathParams,
    success: MailboxesGetAutomatedSend200,
    error: [
      MailboxesGetAutomatedSend400.pipe(HttpApiSchema.status(400)),
      MailboxesGetAutomatedSend401.pipe(HttpApiSchema.status(401)),
      MailboxesGetAutomatedSend403.pipe(HttpApiSchema.status(403)),
      MailboxesGetAutomatedSend404.pipe(HttpApiSchema.status(404)),
      MailboxesGetAutomatedSend422.pipe(HttpApiSchema.status(422)),
      MailboxesGetAutomatedSend500,
      MailboxesGetAutomatedSend504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.getAutomatedSend")
    .annotate(OpenApi.Summary, "Get an automated send")
    .annotate(
      OpenApi.Description,
      "Returns one Automated history entry with the content its recipient was sent: the send's shared HTML and text, before per-recipient tracking and unsubscribe links, and its attachments' names, types, and sizes. Attachment contents are not served here. A hidden `on_reply` entry, and one in another mailbox, is not found. Requires thread read access on the mailbox.",
    ))();
export const MailboxesWriteDraftEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesWriteDraft", "/v1/mailboxes/:id/draft-writing", {
    params: MailboxesWriteDraftPathParams,
    payload: MailboxesWriteDraftRequestJson,
    success: MailboxesWriteDraft200,
    error: [
      MailboxesWriteDraft400.pipe(HttpApiSchema.status(400)),
      MailboxesWriteDraft401.pipe(HttpApiSchema.status(401)),
      MailboxesWriteDraft403.pipe(HttpApiSchema.status(403)),
      MailboxesWriteDraft404.pipe(HttpApiSchema.status(404)),
      MailboxesWriteDraft409.pipe(HttpApiSchema.status(409)),
      MailboxesWriteDraft422.pipe(HttpApiSchema.status(422)),
      MailboxesWriteDraft500,
      MailboxesWriteDraft504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.writeDraft")
    .annotate(OpenApi.Summary, "Write a designed message")
    .annotate(
      OpenApi.Description,
      "Writes a subject and a designed email from your instruction, in your default brand when you have one, or asks a question when a fact, link or image is missing. Links and images are only ones your instruction gives in full. Nothing is saved or sent: to use the message, save its `html` and `text` to a draft.",
    ))();
export const MailboxesListDraftsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListDrafts", "/v1/mailboxes/:id/drafts", {
    params: MailboxesListDraftsPathParams,
    query: MailboxesListDraftsQuery,
    success: MailboxesListDrafts200,
    error: [
      MailboxesListDrafts400.pipe(HttpApiSchema.status(400)),
      MailboxesListDrafts401.pipe(HttpApiSchema.status(401)),
      MailboxesListDrafts403.pipe(HttpApiSchema.status(403)),
      MailboxesListDrafts404.pipe(HttpApiSchema.status(404)),
      MailboxesListDrafts422.pipe(HttpApiSchema.status(422)),
      MailboxesListDrafts500,
      MailboxesListDrafts504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listDrafts")
    .annotate(OpenApi.Summary, "List drafts")
    .annotate(
      OpenApi.Description,
      "Returns summaries of the caller's unsent drafts in the mailbox, newest first, optionally for one thread. Pass `nextCursor` back as `cursor` for the next page; it is null on the last page. Read a draft's body with `GET /v1/mailboxes/{id}/drafts/{draftId}`.",
    ))();
export const MailboxesCreateDraftEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesCreateDraft", "/v1/mailboxes/:id/drafts", {
    params: MailboxesCreateDraftPathParams,
    payload: MailboxesCreateDraftRequestJson,
    success: MailboxesCreateDraft201.pipe(HttpApiSchema.status(201)),
    error: [
      MailboxesCreateDraft400.pipe(HttpApiSchema.status(400)),
      MailboxesCreateDraft401.pipe(HttpApiSchema.status(401)),
      MailboxesCreateDraft403.pipe(HttpApiSchema.status(403)),
      MailboxesCreateDraft404.pipe(HttpApiSchema.status(404)),
      MailboxesCreateDraft409.pipe(HttpApiSchema.status(409)),
      MailboxesCreateDraft422.pipe(HttpApiSchema.status(422)),
      MailboxesCreateDraft500,
      MailboxesCreateDraft504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.createDraft")
    .annotate(OpenApi.Summary, "Create a draft")
    .annotate(
      OpenApi.Description,
      "Saves a draft of a new message, or of a reply when `inReplyToMessageId` names a message in the mailbox, and returns it with status 201. For an unanswered outbound email, pass `followUp` with the reply evidence version and a stable request key, the original message ID and plain text only. Samva verifies authorship and resolves one external recipient. An email reply draft defaults missing To and Subject to the reply headers. With `replyAll: true`, missing To and Cc include the other original recipients, excluding the mailbox’s own addresses. Explicit headers take precedence. With `forwardedMessageId`, the draft forwards that message: its `html` and `text` are your note, and the send appends the original's HTML and text, unchanged, below a forwarded-message header. A phone channel's draft holds a recipient number and text. Send it with `POST /v1/mailboxes/{id}/drafts/{draftId}/send`.",
    ))();
export const MailboxesGetDraftEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesGetDraft", "/v1/mailboxes/:id/drafts/:draftId", {
    params: MailboxesGetDraftPathParams,
    success: MailboxesGetDraft200,
    error: [
      MailboxesGetDraft400.pipe(HttpApiSchema.status(400)),
      MailboxesGetDraft401.pipe(HttpApiSchema.status(401)),
      MailboxesGetDraft403.pipe(HttpApiSchema.status(403)),
      MailboxesGetDraft404.pipe(HttpApiSchema.status(404)),
      MailboxesGetDraft422.pipe(HttpApiSchema.status(422)),
      MailboxesGetDraft500,
      MailboxesGetDraft504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.getDraft")
    .annotate(OpenApi.Summary, "Get a draft")
    .annotate(
      OpenApi.Description,
      "Returns one of the caller's drafts, or the draft of a send waiting for approval when the caller may approve it.",
    ))();
export const MailboxesDeleteDraftEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.delete("mailboxesDeleteDraft", "/v1/mailboxes/:id/drafts/:draftId", {
    params: MailboxesDeleteDraftPathParams,
    success: MailboxesDeleteDraft200,
    error: [
      MailboxesDeleteDraft400.pipe(HttpApiSchema.status(400)),
      MailboxesDeleteDraft401.pipe(HttpApiSchema.status(401)),
      MailboxesDeleteDraft403.pipe(HttpApiSchema.status(403)),
      MailboxesDeleteDraft404.pipe(HttpApiSchema.status(404)),
      MailboxesDeleteDraft422.pipe(HttpApiSchema.status(422)),
      MailboxesDeleteDraft500,
      MailboxesDeleteDraft504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.deleteDraft")
    .annotate(OpenApi.Summary, "Delete a draft")
    .annotate(OpenApi.Description, "Discards an unsent draft."))();
export const MailboxesUpdateDraftEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.patch("mailboxesUpdateDraft", "/v1/mailboxes/:id/drafts/:draftId", {
    params: MailboxesUpdateDraftPathParams,
    payload: MailboxesUpdateDraftRequestJson,
    success: MailboxesUpdateDraft200,
    error: [
      MailboxesUpdateDraft400.pipe(HttpApiSchema.status(400)),
      MailboxesUpdateDraft401.pipe(HttpApiSchema.status(401)),
      MailboxesUpdateDraft403.pipe(HttpApiSchema.status(403)),
      MailboxesUpdateDraft404.pipe(HttpApiSchema.status(404)),
      MailboxesUpdateDraft409.pipe(HttpApiSchema.status(409)),
      MailboxesUpdateDraft422.pipe(HttpApiSchema.status(422)),
      MailboxesUpdateDraft500,
      MailboxesUpdateDraft504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.updateDraft")
    .annotate(OpenApi.Summary, "Update a draft")
    .annotate(
      OpenApi.Description,
      "Updates the fields you name and keeps the rest; `null` clears an optional field. `quoteOriginal` adds or removes the quote of the message a reply draft answers. Pass the `revision` you read as `expectedRevision`: if the draft has changed since, nothing is saved and the request conflicts. A draft conflicts while it waits in the Outbox or belongs to an active send action. A connected app's send request that waits for approval has no action yet, so the draft can still change.",
    ))();
export const MailboxesGetDraftDesignEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesGetDraftDesign", "/v1/mailboxes/:id/drafts/:draftId/design", {
    params: MailboxesGetDraftDesignPathParams,
    success: MailboxesGetDraftDesign200,
    error: [
      MailboxesGetDraftDesign400.pipe(HttpApiSchema.status(400)),
      MailboxesGetDraftDesign401.pipe(HttpApiSchema.status(401)),
      MailboxesGetDraftDesign403.pipe(HttpApiSchema.status(403)),
      MailboxesGetDraftDesign404.pipe(HttpApiSchema.status(404)),
      MailboxesGetDraftDesign422.pipe(HttpApiSchema.status(422)),
      MailboxesGetDraftDesign500,
      MailboxesGetDraftDesign504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.getDraftDesign")
    .annotate(OpenApi.Summary, "Get a draft's design")
    .annotate(
      OpenApi.Description,
      "Returns the words, links, images and inbox preview line of a `designed` draft that can change while its layout stays exactly as saved. Field IDs belong to this version of the draft. A part with no exact match in the plain text is left out. `previewHtml` is for showing only; never save or send it. A `composed` draft has no fields: update the draft instead.",
    ))();
export const MailboxesUpdateDraftDesignEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.patch("mailboxesUpdateDraftDesign", "/v1/mailboxes/:id/drafts/:draftId/design", {
    params: MailboxesUpdateDraftDesignPathParams,
    payload: MailboxesUpdateDraftDesignRequestJson,
    success: MailboxesUpdateDraftDesign200,
    error: [
      MailboxesUpdateDraftDesign400.pipe(HttpApiSchema.status(400)),
      MailboxesUpdateDraftDesign401.pipe(HttpApiSchema.status(401)),
      MailboxesUpdateDraftDesign403.pipe(HttpApiSchema.status(403)),
      MailboxesUpdateDraftDesign404.pipe(HttpApiSchema.status(404)),
      MailboxesUpdateDraftDesign409.pipe(HttpApiSchema.status(409)),
      MailboxesUpdateDraftDesign422.pipe(HttpApiSchema.status(422)),
      MailboxesUpdateDraftDesign500,
      MailboxesUpdateDraftDesign504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.updateDraftDesign")
    .annotate(OpenApi.Summary, "Edit a draft's design")
    .annotate(
      OpenApi.Description,
      "Changes fields of a `designed` draft in its HTML and plain text together and leaves every other byte as it was. Pass the `revision` and field IDs from the draft's design; the response has the next ones. Values are plain text, never HTML. An image takes the `mediaId` of your own upload. `restoreOriginal` undoes every field change. If the draft has changed since, or anything else would change, nothing is saved.",
    ))();
export const MailboxesSuggestDraftFieldEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post(
    "mailboxesSuggestDraftField",
    "/v1/mailboxes/:id/drafts/:draftId/design/suggestions",
    {
      params: MailboxesSuggestDraftFieldPathParams,
      payload: MailboxesSuggestDraftFieldRequestJson,
      success: MailboxesSuggestDraftField200,
      error: [
        MailboxesSuggestDraftField400.pipe(HttpApiSchema.status(400)),
        MailboxesSuggestDraftField401.pipe(HttpApiSchema.status(401)),
        MailboxesSuggestDraftField403.pipe(HttpApiSchema.status(403)),
        MailboxesSuggestDraftField404.pipe(HttpApiSchema.status(404)),
        MailboxesSuggestDraftField409.pipe(HttpApiSchema.status(409)),
        MailboxesSuggestDraftField422.pipe(HttpApiSchema.status(422)),
        MailboxesSuggestDraftField500,
        MailboxesSuggestDraftField504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.suggestDraftField")
    .annotate(OpenApi.Summary, "Suggest new words for a draft field")
    .annotate(
      OpenApi.Description,
      "Writes new words for one text field of a `designed` draft from your instruction, or asks a question when the instruction is unclear or needs more than new words. Nothing is saved: to use a suggestion, send its `value` to `PATCH /v1/mailboxes/{id}/drafts/{draftId}/design`. The model reads the draft's subject and text, and never its recipients. If the field belongs to an earlier version of the draft, the request conflicts.",
    ))();
export const MailboxesApplyDraftTemplateEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post(
    "mailboxesApplyDraftTemplate",
    "/v1/mailboxes/:id/drafts/:draftId/design/template",
    {
      params: MailboxesApplyDraftTemplatePathParams,
      payload: MailboxesApplyDraftTemplateRequestJson,
      success: MailboxesApplyDraftTemplate200,
      error: [
        MailboxesApplyDraftTemplate400.pipe(HttpApiSchema.status(400)),
        MailboxesApplyDraftTemplate401.pipe(HttpApiSchema.status(401)),
        MailboxesApplyDraftTemplate403.pipe(HttpApiSchema.status(403)),
        MailboxesApplyDraftTemplate404.pipe(HttpApiSchema.status(404)),
        MailboxesApplyDraftTemplate409.pipe(HttpApiSchema.status(409)),
        MailboxesApplyDraftTemplate422.pipe(HttpApiSchema.status(422)),
        MailboxesApplyDraftTemplate500,
        MailboxesApplyDraftTemplate504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.applyDraftTemplate")
    .annotate(OpenApi.Summary, "Start a draft from a template")
    .annotate(
      OpenApi.Description,
      "Lays out an empty email draft with one publication of an email template and returns its design. The draft keeps the HTML, plain text and `data` of that publication, so later changes to the template never reach it, and changes to the draft never reach the template. Each text, link or image input that appears on its own becomes a field. The template's subject is used only when the draft has none. A draft that already has a body is refused and left as it was.",
    ))();
export const MailboxesScheduleDraftEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesScheduleDraft", "/v1/mailboxes/:id/drafts/:draftId/schedule", {
    params: MailboxesScheduleDraftPathParams,
    payload: MailboxesScheduleDraftRequestJson,
    success: MailboxesScheduleDraft200,
    error: [
      MailboxesScheduleDraft400.pipe(HttpApiSchema.status(400)),
      MailboxesScheduleDraft401.pipe(HttpApiSchema.status(401)),
      MailboxesScheduleDraft403.pipe(HttpApiSchema.status(403)),
      MailboxesScheduleDraft404.pipe(HttpApiSchema.status(404)),
      MailboxesScheduleDraft409.pipe(HttpApiSchema.status(409)),
      MailboxesScheduleDraft422.pipe(HttpApiSchema.status(422)),
      MailboxesScheduleDraft429.pipe(HttpApiSchema.status(429)),
      MailboxesScheduleDraft500,
      MailboxesScheduleDraft504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.scheduleDraft")
    .annotate(OpenApi.Summary, "Schedule a mailbox draft")
    .annotate(
      OpenApi.Description,
      "Changes the caller's private scheduled sends. The revision and idempotency key protect retries and concurrent changes. Sending uses the mailbox's current permissions and policies.",
    ))();
export const MailboxesListDraftScheduledCopiesEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get(
    "mailboxesListDraftScheduledCopies",
    "/v1/mailboxes/:id/drafts/:draftId/scheduled-copies",
    {
      params: MailboxesListDraftScheduledCopiesPathParams,
      success: MailboxesListDraftScheduledCopies200,
      error: [
        MailboxesListDraftScheduledCopies400.pipe(HttpApiSchema.status(400)),
        MailboxesListDraftScheduledCopies401.pipe(HttpApiSchema.status(401)),
        MailboxesListDraftScheduledCopies403.pipe(HttpApiSchema.status(403)),
        MailboxesListDraftScheduledCopies404.pipe(HttpApiSchema.status(404)),
        MailboxesListDraftScheduledCopies422.pipe(HttpApiSchema.status(422)),
        MailboxesListDraftScheduledCopies500,
        MailboxesListDraftScheduledCopies504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listDraftScheduledCopies")
    .annotate(OpenApi.Summary, "List a draft's scheduled copies")
    .annotate(
      OpenApi.Description,
      "Returns scheduled messages made from this draft, soonest first. Changing the draft never changes a copy. A `confirmed` copy names this draft as its source, and the draft cannot be sent while one waits. A `possible` copy only has the same content, and appears when you can read that scheduled message. Manage a copy with the scheduled message operations.",
    ))();
export const MailboxesSendDraftEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesSendDraft", "/v1/mailboxes/:id/drafts/:draftId/send", {
    params: MailboxesSendDraftPathParams,
    query: MailboxesSendDraftQuery,
    headers: MailboxesSendDraftHeaders,
    success: [MailboxesSendDraft200, MailboxesSendDraft202.pipe(HttpApiSchema.status(202))],
    error: [
      MailboxesSendDraft400.pipe(HttpApiSchema.status(400)),
      MailboxesSendDraft401.pipe(HttpApiSchema.status(401)),
      MailboxesSendDraft402.pipe(HttpApiSchema.status(402)),
      MailboxesSendDraft403.pipe(HttpApiSchema.status(403)),
      MailboxesSendDraft404.pipe(HttpApiSchema.status(404)),
      MailboxesSendDraft409.pipe(HttpApiSchema.status(409)),
      MailboxesSendDraft422.pipe(HttpApiSchema.status(422)),
      MailboxesSendDraft429.pipe(HttpApiSchema.status(429)),
      MailboxesSendDraft500,
      MailboxesSendDraft502.pipe(HttpApiSchema.status(502)),
      MailboxesSendDraft503.pipe(HttpApiSchema.status(503)),
      MailboxesSendDraft504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.sendDraft")
    .annotate(OpenApi.Summary, "Send a draft")
    .annotate(
      OpenApi.Description,
      "Sends one of the caller's drafts: a reply draft in its thread, any other draft as a new conversation. A draft needs recipients, a subject, and a body. A guarded follow-up requires separate send authorization, the reviewed `draftRevision` and an `Idempotency-Key`. Reuse that key and revision after a lost response.",
    ))();
export const MailboxesChangeDraftSenderEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesChangeDraftSender", "/v1/mailboxes/:id/drafts/:draftId/sender", {
    params: MailboxesChangeDraftSenderPathParams,
    payload: MailboxesChangeDraftSenderRequestJson,
    success: MailboxesChangeDraftSender200,
    error: [
      MailboxesChangeDraftSender400.pipe(HttpApiSchema.status(400)),
      MailboxesChangeDraftSender401.pipe(HttpApiSchema.status(401)),
      MailboxesChangeDraftSender403.pipe(HttpApiSchema.status(403)),
      MailboxesChangeDraftSender404.pipe(HttpApiSchema.status(404)),
      MailboxesChangeDraftSender409.pipe(HttpApiSchema.status(409)),
      MailboxesChangeDraftSender422.pipe(HttpApiSchema.status(422)),
      MailboxesChangeDraftSender500,
      MailboxesChangeDraftSender504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.changeDraftSender")
    .annotate(OpenApi.Summary, "Change a draft's sender")
    .annotate(
      OpenApi.Description,
      "Changes the sender of a saved new email. The same draft ID moves to the target mailbox and its revision advances. Requires draft write access in both mailboxes and permission to send from the target. Replies, forwards, and drafts locked by a send keep their sender. Cancel a queued or held Outbox item before changing its sender. The draft stays unsent.",
    ))();
export const MailboxesCreateEndpointEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesCreateEndpoint", "/v1/mailboxes/:id/endpoints", {
    params: MailboxesCreateEndpointPathParams,
    payload: MailboxesCreateEndpointRequestJson,
    success: MailboxesCreateEndpoint201.pipe(HttpApiSchema.status(201)),
    error: [
      MailboxesCreateEndpoint400.pipe(HttpApiSchema.status(400)),
      MailboxesCreateEndpoint401.pipe(HttpApiSchema.status(401)),
      MailboxesCreateEndpoint403.pipe(HttpApiSchema.status(403)),
      MailboxesCreateEndpoint404.pipe(HttpApiSchema.status(404)),
      MailboxesCreateEndpoint409.pipe(HttpApiSchema.status(409)),
      MailboxesCreateEndpoint422.pipe(HttpApiSchema.status(422)),
      MailboxesCreateEndpoint500,
      MailboxesCreateEndpoint504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.createEndpoint")
    .annotate(OpenApi.Summary, "Add an endpoint to a mailbox")
    .annotate(
      OpenApi.Description,
      "Adds an endpoint to a mailbox and returns the mailbox with status 201. It follows the same rules as the endpoint of a new mailbox: an email address must be the organization's available Samva address or one on a verified domain with receiving enabled, a phone number must be one the organization connected on that channel, and no mailbox may already hold it (409). On a domain with catch-all off, the domain starts accepting the address, which also needs `domains:update`. Messages sent to it reach the mailbox from now on. It becomes the default on its channel only when the mailbox has no endpoint there yet.",
    ))();
export const MailboxesRemoveEndpointEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.delete("mailboxesRemoveEndpoint", "/v1/mailboxes/:id/endpoints/:endpointId", {
    params: MailboxesRemoveEndpointPathParams,
    success: MailboxesRemoveEndpoint200,
    error: [
      MailboxesRemoveEndpoint400.pipe(HttpApiSchema.status(400)),
      MailboxesRemoveEndpoint401.pipe(HttpApiSchema.status(401)),
      MailboxesRemoveEndpoint403.pipe(HttpApiSchema.status(403)),
      MailboxesRemoveEndpoint404.pipe(HttpApiSchema.status(404)),
      MailboxesRemoveEndpoint422.pipe(HttpApiSchema.status(422)),
      MailboxesRemoveEndpoint500,
      MailboxesRemoveEndpoint504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.removeEndpoint")
    .annotate(OpenApi.Summary, "Remove an endpoint from a mailbox")
    .annotate(
      OpenApi.Description,
      "Removes an endpoint from a mailbox and returns the mailbox. Messages sent to it stop reaching the mailbox; its existing threads and messages stay, and replies in them leave from the mailbox's default endpoint on their channel. A mailbox keeps at least one endpoint, so removing the last one is refused (422). When the removed endpoint was the default on its channel, the oldest remaining endpoint there becomes the default.",
    ))();
export const MailboxesUpdateEndpointEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.patch("mailboxesUpdateEndpoint", "/v1/mailboxes/:id/endpoints/:endpointId", {
    params: MailboxesUpdateEndpointPathParams,
    payload: MailboxesUpdateEndpointRequestJson,
    success: MailboxesUpdateEndpoint200,
    error: [
      MailboxesUpdateEndpoint400.pipe(HttpApiSchema.status(400)),
      MailboxesUpdateEndpoint401.pipe(HttpApiSchema.status(401)),
      MailboxesUpdateEndpoint403.pipe(HttpApiSchema.status(403)),
      MailboxesUpdateEndpoint404.pipe(HttpApiSchema.status(404)),
      MailboxesUpdateEndpoint422.pipe(HttpApiSchema.status(422)),
      MailboxesUpdateEndpoint500,
      MailboxesUpdateEndpoint504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.updateEndpoint")
    .annotate(OpenApi.Summary, "Update a mailbox endpoint")
    .annotate(
      OpenApi.Description,
      "Updates the fields you name and keeps the rest, and returns the mailbox. `displayName` is the name messages sent from the endpoint carry; null falls back to the mailbox's name. `default: true` makes the endpoint the one the mailbox starts new conversations from on its channel; replies always leave from the endpoint of their thread.",
    ))();
export const MailboxesListEventsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListEvents", "/v1/mailboxes/:id/events", {
    params: MailboxesListEventsPathParams,
    query: MailboxesListEventsQuery,
    success: MailboxesListEvents200,
    error: [
      MailboxesListEvents400.pipe(HttpApiSchema.status(400)),
      MailboxesListEvents401.pipe(HttpApiSchema.status(401)),
      MailboxesListEvents403.pipe(HttpApiSchema.status(403)),
      MailboxesListEvents404.pipe(HttpApiSchema.status(404)),
      MailboxesListEvents422.pipe(HttpApiSchema.status(422)),
      MailboxesListEvents500,
      MailboxesListEvents504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listEvents")
    .annotate(OpenApi.Summary, "List mailbox events")
    .annotate(
      OpenApi.Description,
      "Returns mailbox audit records, newest first, filterable by when they happened (`after`, `before`). Audit event types: `mailbox.created`, `endpoint.attached`, `endpoint.detached`, `message.received`, `message.released`, `message.sent`, `thread.created`, `action.proposed`, `action.policy_decided`, `action.approval_requested`, `action.approval_resolved`, `action.accepted`, `action.executed`, `action.failed`. Thread and draft changes have no dedicated audit event types. Pass `nextCursor` back as `cursor` for the next page; it is null on the last page.",
    ))();
export const MailboxesListFoldersEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListFolders", "/v1/mailboxes/:id/folders", {
    params: MailboxesListFoldersPathParams,
    success: MailboxesListFolders200,
    error: [
      MailboxesListFolders400.pipe(HttpApiSchema.status(400)),
      MailboxesListFolders401.pipe(HttpApiSchema.status(401)),
      MailboxesListFolders403.pipe(HttpApiSchema.status(403)),
      MailboxesListFolders404.pipe(HttpApiSchema.status(404)),
      MailboxesListFolders422.pipe(HttpApiSchema.status(422)),
      MailboxesListFolders500,
      MailboxesListFolders504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listFolders")
    .annotate(OpenApi.Summary, "List mailbox folders")
    .annotate(
      OpenApi.Description,
      "Returns each folder that holds a thread with its thread count and the caller's unread count. The folder set is fixed, so the list is never paged.",
    ))();
export const MailboxesListGrantsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListGrants", "/v1/mailboxes/:id/grants", {
    params: MailboxesListGrantsPathParams,
    query: MailboxesListGrantsQuery,
    success: MailboxesListGrants200,
    error: [
      MailboxesListGrants400.pipe(HttpApiSchema.status(400)),
      MailboxesListGrants401.pipe(HttpApiSchema.status(401)),
      MailboxesListGrants403.pipe(HttpApiSchema.status(403)),
      MailboxesListGrants404.pipe(HttpApiSchema.status(404)),
      MailboxesListGrants422.pipe(HttpApiSchema.status(422)),
      MailboxesListGrants500,
      MailboxesListGrants504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listGrants")
    .annotate(OpenApi.Summary, "List mailbox grants")
    .annotate(
      OpenApi.Description,
      "Returns who can use the mailbox, what each grant allows, newest first. Pass `nextCursor` back as `cursor` for the next page; it is null on the last page.",
    ))();
export const MailboxesCreateGrantEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesCreateGrant", "/v1/mailboxes/:id/grants", {
    params: MailboxesCreateGrantPathParams,
    payload: MailboxesCreateGrantRequestJson,
    success: MailboxesCreateGrant201.pipe(HttpApiSchema.status(201)),
    error: [
      MailboxesCreateGrant400.pipe(HttpApiSchema.status(400)),
      MailboxesCreateGrant401.pipe(HttpApiSchema.status(401)),
      MailboxesCreateGrant403.pipe(HttpApiSchema.status(403)),
      MailboxesCreateGrant404.pipe(HttpApiSchema.status(404)),
      MailboxesCreateGrant409.pipe(HttpApiSchema.status(409)),
      MailboxesCreateGrant422.pipe(HttpApiSchema.status(422)),
      MailboxesCreateGrant500,
      MailboxesCreateGrant504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.createGrant")
    .annotate(OpenApi.Summary, "Grant a member access to a mailbox")
    .annotate(
      OpenApi.Description,
      "Shares a mailbox with an organization member and returns the grant with status 201. The member must already belong to the organization. A member who already holds a grant conflicts rather than being rewritten: change an existing grant with `PATCH /v1/mailboxes/{id}/grants/{grantId}`, so a grant is never widened as a side effect of granting. List the current grants with `GET /v1/mailboxes/{id}/grants`.",
    ))();
export const MailboxesRevokeGrantEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.delete("mailboxesRevokeGrant", "/v1/mailboxes/:id/grants/:grantId", {
    params: MailboxesRevokeGrantPathParams,
    success: MailboxesRevokeGrant200,
    error: [
      MailboxesRevokeGrant400.pipe(HttpApiSchema.status(400)),
      MailboxesRevokeGrant401.pipe(HttpApiSchema.status(401)),
      MailboxesRevokeGrant403.pipe(HttpApiSchema.status(403)),
      MailboxesRevokeGrant404.pipe(HttpApiSchema.status(404)),
      MailboxesRevokeGrant409.pipe(HttpApiSchema.status(409)),
      MailboxesRevokeGrant422.pipe(HttpApiSchema.status(422)),
      MailboxesRevokeGrant500,
      MailboxesRevokeGrant504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.revokeGrant")
    .annotate(OpenApi.Summary, "Revoke a mailbox grant")
    .annotate(
      OpenApi.Description,
      "Removes a member's access to a mailbox. The last grant that can configure the mailbox cannot be revoked, so a mailbox is never left with nobody able to administer it: grant a teammate the admin role before removing your own.",
    ))();
export const MailboxesUpdateGrantEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.patch("mailboxesUpdateGrant", "/v1/mailboxes/:id/grants/:grantId", {
    params: MailboxesUpdateGrantPathParams,
    payload: MailboxesUpdateGrantRequestJson,
    success: MailboxesUpdateGrant200,
    error: [
      MailboxesUpdateGrant400.pipe(HttpApiSchema.status(400)),
      MailboxesUpdateGrant401.pipe(HttpApiSchema.status(401)),
      MailboxesUpdateGrant403.pipe(HttpApiSchema.status(403)),
      MailboxesUpdateGrant404.pipe(HttpApiSchema.status(404)),
      MailboxesUpdateGrant409.pipe(HttpApiSchema.status(409)),
      MailboxesUpdateGrant422.pipe(HttpApiSchema.status(422)),
      MailboxesUpdateGrant500,
      MailboxesUpdateGrant504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.updateGrant")
    .annotate(OpenApi.Summary, "Update a mailbox grant")
    .annotate(
      OpenApi.Description,
      "Changes a member's role on a mailbox and returns the updated grant. A field left out keeps its value; naming neither is a validation error. Taking admin from the last grant that can configure the mailbox conflicts, as revoking it does. The change applies to the member's next request on every surface.",
    ))();
export const MailboxesListImportsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListImports", "/v1/mailboxes/:id/imports", {
    params: MailboxesListImportsPathParams,
    success: MailboxesListImports200,
    error: [
      MailboxesListImports400.pipe(HttpApiSchema.status(400)),
      MailboxesListImports401.pipe(HttpApiSchema.status(401)),
      MailboxesListImports403.pipe(HttpApiSchema.status(403)),
      MailboxesListImports404.pipe(HttpApiSchema.status(404)),
      MailboxesListImports422.pipe(HttpApiSchema.status(422)),
      MailboxesListImports500,
      MailboxesListImports504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listImports")
    .annotate(OpenApi.Summary, "List mail history imports")
    .annotate(OpenApi.Description, "Lists the most recent history imports for a mailbox."))();
export const MailboxesGetImportEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesGetImport", "/v1/mailboxes/:id/imports/:importId", {
    params: MailboxesGetImportPathParams,
    success: MailboxesGetImport200,
    error: [
      MailboxesGetImport400.pipe(HttpApiSchema.status(400)),
      MailboxesGetImport401.pipe(HttpApiSchema.status(401)),
      MailboxesGetImport403.pipe(HttpApiSchema.status(403)),
      MailboxesGetImport404.pipe(HttpApiSchema.status(404)),
      MailboxesGetImport422.pipe(HttpApiSchema.status(422)),
      MailboxesGetImport500,
      MailboxesGetImport504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.getImport")
    .annotate(OpenApi.Summary, "Read mail history import progress")
    .annotate(
      OpenApi.Description,
      "Returns import status, counts, and bounded failure reasons.",
    ))();
export const MailboxesDiscardImportEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.delete("mailboxesDiscardImport", "/v1/mailboxes/:id/imports/:importId", {
    params: MailboxesDiscardImportPathParams,
    success: MailboxesDiscardImport200,
    error: [
      MailboxesDiscardImport400.pipe(HttpApiSchema.status(400)),
      MailboxesDiscardImport401.pipe(HttpApiSchema.status(401)),
      MailboxesDiscardImport403.pipe(HttpApiSchema.status(403)),
      MailboxesDiscardImport404.pipe(HttpApiSchema.status(404)),
      MailboxesDiscardImport409.pipe(HttpApiSchema.status(409)),
      MailboxesDiscardImport422.pipe(HttpApiSchema.status(422)),
      MailboxesDiscardImport500,
      MailboxesDiscardImport504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.discardImport")
    .annotate(OpenApi.Summary, "Discard a queued mail history import")
    .annotate(
      OpenApi.Description,
      "Discards a queued import and releases all its archive uploads.",
    ))();
export const MailboxesStartImportEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesStartImport", "/v1/mailboxes/:id/imports/:importId/start", {
    params: MailboxesStartImportPathParams,
    success: MailboxesStartImport200,
    error: [
      MailboxesStartImport400.pipe(HttpApiSchema.status(400)),
      MailboxesStartImport401.pipe(HttpApiSchema.status(401)),
      MailboxesStartImport403.pipe(HttpApiSchema.status(403)),
      MailboxesStartImport404.pipe(HttpApiSchema.status(404)),
      MailboxesStartImport409.pipe(HttpApiSchema.status(409)),
      MailboxesStartImport422.pipe(HttpApiSchema.status(422)),
      MailboxesStartImport500,
      MailboxesStartImport504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.startImport")
    .annotate(OpenApi.Summary, "Start or resume a mail history import")
    .annotate(
      OpenApi.Description,
      "Starts all archives uploaded to the job, or resumes a failed job at its committed byte cursor across those archives. History emits no inbound events or agent triggers.",
    ))();
export const MailboxesDiscardImportUploadEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.delete(
    "mailboxesDiscardImportUpload",
    "/v1/mailboxes/:id/imports/:importId/uploads/:archiveId",
    {
      params: MailboxesDiscardImportUploadPathParams,
      success: MailboxesDiscardImportUpload200,
      error: [
        MailboxesDiscardImportUpload400.pipe(HttpApiSchema.status(400)),
        MailboxesDiscardImportUpload401.pipe(HttpApiSchema.status(401)),
        MailboxesDiscardImportUpload403.pipe(HttpApiSchema.status(403)),
        MailboxesDiscardImportUpload404.pipe(HttpApiSchema.status(404)),
        MailboxesDiscardImportUpload409.pipe(HttpApiSchema.status(409)),
        MailboxesDiscardImportUpload422.pipe(HttpApiSchema.status(422)),
        MailboxesDiscardImportUpload500,
        MailboxesDiscardImportUpload504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.discardImportUpload")
    .annotate(OpenApi.Summary, "Discard a mail history upload")
    .annotate(
      OpenApi.Description,
      "Removes an archive from a queued import and releases its upload.",
    ))();
export const MailboxesCompleteImportUploadEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post(
    "mailboxesCompleteImportUpload",
    "/v1/mailboxes/:id/imports/:importId/uploads/:archiveId/complete",
    {
      params: MailboxesCompleteImportUploadPathParams,
      payload: MailboxesCompleteImportUploadRequestJson,
      success: MailboxesCompleteImportUpload200,
      error: [
        MailboxesCompleteImportUpload400.pipe(HttpApiSchema.status(400)),
        MailboxesCompleteImportUpload401.pipe(HttpApiSchema.status(401)),
        MailboxesCompleteImportUpload403.pipe(HttpApiSchema.status(403)),
        MailboxesCompleteImportUpload404.pipe(HttpApiSchema.status(404)),
        MailboxesCompleteImportUpload409.pipe(HttpApiSchema.status(409)),
        MailboxesCompleteImportUpload422.pipe(HttpApiSchema.status(422)),
        MailboxesCompleteImportUpload500,
        MailboxesCompleteImportUpload504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.completeImportUpload")
    .annotate(OpenApi.Summary, "Complete a mail history upload")
    .annotate(
      OpenApi.Description,
      "Assembles the archive using every part number and its ETag as returned by storage. A successful completion can be retried. Complete every archive before starting the import.",
    ))();
export const MailboxesSignImportUploadPartsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post(
    "mailboxesSignImportUploadParts",
    "/v1/mailboxes/:id/imports/:importId/uploads/:archiveId/parts",
    {
      params: MailboxesSignImportUploadPartsPathParams,
      payload: MailboxesSignImportUploadPartsRequestJson,
      success: MailboxesSignImportUploadParts200,
      error: [
        MailboxesSignImportUploadParts400.pipe(HttpApiSchema.status(400)),
        MailboxesSignImportUploadParts401.pipe(HttpApiSchema.status(401)),
        MailboxesSignImportUploadParts403.pipe(HttpApiSchema.status(403)),
        MailboxesSignImportUploadParts404.pipe(HttpApiSchema.status(404)),
        MailboxesSignImportUploadParts409.pipe(HttpApiSchema.status(409)),
        MailboxesSignImportUploadParts422.pipe(HttpApiSchema.status(422)),
        MailboxesSignImportUploadParts500,
        MailboxesSignImportUploadParts504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.signImportUploadParts")
    .annotate(OpenApi.Summary, "Sign mail history upload parts")
    .annotate(
      OpenApi.Description,
      "Returns ten-minute presigned PUT URLs for up to 16 distinct, one-based part numbers. Send each contiguous part with the returned sizeBytes as Content-Length and keep its ETag response header. Request fresh URLs as needed.",
    ))();
export const MailboxesCreateImportUploadEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesCreateImportUpload", "/v1/mailboxes/:id/imports/uploads", {
    params: MailboxesCreateImportUploadPathParams,
    payload: MailboxesCreateImportUploadRequestJson,
    success: MailboxesCreateImportUpload200,
    error: [
      MailboxesCreateImportUpload400.pipe(HttpApiSchema.status(400)),
      MailboxesCreateImportUpload401.pipe(HttpApiSchema.status(401)),
      MailboxesCreateImportUpload402.pipe(HttpApiSchema.status(402)),
      MailboxesCreateImportUpload403.pipe(HttpApiSchema.status(403)),
      MailboxesCreateImportUpload404.pipe(HttpApiSchema.status(404)),
      MailboxesCreateImportUpload409.pipe(HttpApiSchema.status(409)),
      MailboxesCreateImportUpload422.pipe(HttpApiSchema.status(422)),
      MailboxesCreateImportUpload500,
      MailboxesCreateImportUpload502.pipe(HttpApiSchema.status(502)),
      MailboxesCreateImportUpload504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.createImportUpload")
    .annotate(OpenApi.Summary, "Create a mail history upload")
    .annotate(
      OpenApi.Description,
      "Registers an mbox archive and returns the import ID, archive ID, and part size. Pass importId to append to a queued import. Request presigned URLs for the parts, upload them, then complete every archive before starting the import. Returns 402 when the import's archives total more than twice the organization's remaining mailbox storage.",
    ))();
export const MailboxesListInvitesEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListInvites", "/v1/mailboxes/:id/invites", {
    params: MailboxesListInvitesPathParams,
    query: MailboxesListInvitesQuery,
    success: MailboxesListInvites200,
    error: [
      MailboxesListInvites400.pipe(HttpApiSchema.status(400)),
      MailboxesListInvites401.pipe(HttpApiSchema.status(401)),
      MailboxesListInvites403.pipe(HttpApiSchema.status(403)),
      MailboxesListInvites404.pipe(HttpApiSchema.status(404)),
      MailboxesListInvites422.pipe(HttpApiSchema.status(422)),
      MailboxesListInvites500,
      MailboxesListInvites504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listInvites")
    .annotate(OpenApi.Summary, "List meeting invites")
    .annotate(
      OpenApi.Description,
      "Lists the current meeting invites in the mailbox's threads outside Spam and Trash for events that end after `from` (default now), soonest first. Each item has the message and one of its invites: a message carrying a recurring series and changed occurrences of it lists the series and each occurrence as its own item, which `rsvp` answers by its `occurrence`. An invite updated or cancelled by a later message is listed once, by its latest message.",
    ))();
export const MailboxesListLabelsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListLabels", "/v1/mailboxes/:id/labels", {
    params: MailboxesListLabelsPathParams,
    success: MailboxesListLabels200,
    error: [
      MailboxesListLabels400.pipe(HttpApiSchema.status(400)),
      MailboxesListLabels401.pipe(HttpApiSchema.status(401)),
      MailboxesListLabels403.pipe(HttpApiSchema.status(403)),
      MailboxesListLabels404.pipe(HttpApiSchema.status(404)),
      MailboxesListLabels422.pipe(HttpApiSchema.status(422)),
      MailboxesListLabels500,
      MailboxesListLabels504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listLabels")
    .annotate(OpenApi.Summary, "List mailbox labels")
    .annotate(
      OpenApi.Description,
      "Returns every label defined on a mailbox, ordered by name. A mailbox holds at most 100 labels, so the list is never paged.",
    ))();
export const MailboxesCreateLabelEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesCreateLabel", "/v1/mailboxes/:id/labels", {
    params: MailboxesCreateLabelPathParams,
    payload: MailboxesCreateLabelRequestJson,
    success: MailboxesCreateLabel201.pipe(HttpApiSchema.status(201)),
    error: [
      MailboxesCreateLabel400.pipe(HttpApiSchema.status(400)),
      MailboxesCreateLabel401.pipe(HttpApiSchema.status(401)),
      MailboxesCreateLabel403.pipe(HttpApiSchema.status(403)),
      MailboxesCreateLabel404.pipe(HttpApiSchema.status(404)),
      MailboxesCreateLabel409.pipe(HttpApiSchema.status(409)),
      MailboxesCreateLabel422.pipe(HttpApiSchema.status(422)),
      MailboxesCreateLabel500,
      MailboxesCreateLabel504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.createLabel")
    .annotate(OpenApi.Summary, "Create a mailbox label")
    .annotate(
      OpenApi.Description,
      "Creates a label on a mailbox and returns it with status 201. Slugs are unique within the mailbox, and a mailbox holds at most 100 labels; either limit conflicts.",
    ))();
export const MailboxesDeleteLabelEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.delete("mailboxesDeleteLabel", "/v1/mailboxes/:id/labels/:labelId", {
    params: MailboxesDeleteLabelPathParams,
    success: MailboxesDeleteLabel200,
    error: [
      MailboxesDeleteLabel400.pipe(HttpApiSchema.status(400)),
      MailboxesDeleteLabel401.pipe(HttpApiSchema.status(401)),
      MailboxesDeleteLabel403.pipe(HttpApiSchema.status(403)),
      MailboxesDeleteLabel404.pipe(HttpApiSchema.status(404)),
      MailboxesDeleteLabel422.pipe(HttpApiSchema.status(422)),
      MailboxesDeleteLabel500,
      MailboxesDeleteLabel504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.deleteLabel")
    .annotate(OpenApi.Summary, "Delete a mailbox label")
    .annotate(
      OpenApi.Description,
      "Deletes a label and removes it from every thread that carries it.",
    ))();
export const MailboxesUpdateLabelEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.patch("mailboxesUpdateLabel", "/v1/mailboxes/:id/labels/:labelId", {
    params: MailboxesUpdateLabelPathParams,
    payload: MailboxesUpdateLabelRequestJson,
    success: MailboxesUpdateLabel200,
    error: [
      MailboxesUpdateLabel400.pipe(HttpApiSchema.status(400)),
      MailboxesUpdateLabel401.pipe(HttpApiSchema.status(401)),
      MailboxesUpdateLabel403.pipe(HttpApiSchema.status(403)),
      MailboxesUpdateLabel404.pipe(HttpApiSchema.status(404)),
      MailboxesUpdateLabel422.pipe(HttpApiSchema.status(422)),
      MailboxesUpdateLabel500,
      MailboxesUpdateLabel504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.updateLabel")
    .annotate(OpenApi.Summary, "Update a mailbox label")
    .annotate(OpenApi.Description, "Updates the fields you name and keeps the rest."))();
export const MailboxesSendMessageEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesSendMessage", "/v1/mailboxes/:id/messages", {
    params: MailboxesSendMessagePathParams,
    headers: MailboxesSendMessageHeaders,
    payload: MailboxesSendMessageRequestJson,
    success: [MailboxesSendMessage200, MailboxesSendMessage202.pipe(HttpApiSchema.status(202))],
    error: [
      MailboxesSendMessage400.pipe(HttpApiSchema.status(400)),
      MailboxesSendMessage401.pipe(HttpApiSchema.status(401)),
      MailboxesSendMessage402.pipe(HttpApiSchema.status(402)),
      MailboxesSendMessage403.pipe(HttpApiSchema.status(403)),
      MailboxesSendMessage404.pipe(HttpApiSchema.status(404)),
      MailboxesSendMessage409.pipe(HttpApiSchema.status(409)),
      MailboxesSendMessage422.pipe(HttpApiSchema.status(422)),
      MailboxesSendMessage429.pipe(HttpApiSchema.status(429)),
      MailboxesSendMessage500,
      MailboxesSendMessage502.pipe(HttpApiSchema.status(502)),
      MailboxesSendMessage503.pipe(HttpApiSchema.status(503)),
      MailboxesSendMessage504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.sendMessage")
    .annotate(OpenApi.Summary, "Send a new message")
    .annotate(
      OpenApi.Description,
      "Starts a new conversation from the mailbox's default endpoint on the channel the body names (email when omitted); a mailbox with no endpoint on that channel is refused (422). A message to a number joins the mailbox's thread with that number when it has one. Records a send action and returns 202 with its current receipt and a Location for action status. An installation, grant, or policy may require approval; otherwise the send is queued. Observe the same action through acceptance and mailbox completion. A policy refusal returns 403 with the recorded receipt.",
    ))();
export const MailboxesGetMessageEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesGetMessage", "/v1/mailboxes/:id/messages/:messageId", {
    params: MailboxesGetMessagePathParams,
    success: MailboxesGetMessage200,
    error: [
      MailboxesGetMessage400.pipe(HttpApiSchema.status(400)),
      MailboxesGetMessage401.pipe(HttpApiSchema.status(401)),
      MailboxesGetMessage403.pipe(HttpApiSchema.status(403)),
      MailboxesGetMessage404.pipe(HttpApiSchema.status(404)),
      MailboxesGetMessage422.pipe(HttpApiSchema.status(422)),
      MailboxesGetMessage500,
      MailboxesGetMessage504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.getMessage")
    .annotate(OpenApi.Summary, "Get a mailbox message")
    .annotate(
      OpenApi.Description,
      "Returns a message in the mailbox, discriminated by `channel`. An email has its text, sanitized HTML, `replyText` (what the sender wrote, without quoted history), authentication verdicts, and attachments.",
    ))();
export const MailboxesGetMessageAttachmentEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get(
    "mailboxesGetMessageAttachment",
    "/v1/mailboxes/:id/messages/:messageId/attachments/:attachmentId",
    {
      params: MailboxesGetMessageAttachmentPathParams,
      success: MailboxesGetMessageAttachment200,
      error: [
        MailboxesGetMessageAttachment400.pipe(HttpApiSchema.status(400)),
        MailboxesGetMessageAttachment401.pipe(HttpApiSchema.status(401)),
        MailboxesGetMessageAttachment403.pipe(HttpApiSchema.status(403)),
        MailboxesGetMessageAttachment404.pipe(HttpApiSchema.status(404)),
        MailboxesGetMessageAttachment422.pipe(HttpApiSchema.status(422)),
        MailboxesGetMessageAttachment500,
        MailboxesGetMessageAttachment504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.getMessageAttachment")
    .annotate(OpenApi.Summary, "Get a message attachment")
    .annotate(
      OpenApi.Description,
      "Returns a short-lived download URL for one of the message's attachments. Inbound email without a passing malware scan returns 404 (`ResourceNotFoundError`).",
    ))();
export const MailboxesCopyMessageAttachmentEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post(
    "mailboxesCopyMessageAttachment",
    "/v1/mailboxes/:id/messages/:messageId/attachments/:attachmentId/copy",
    {
      params: MailboxesCopyMessageAttachmentPathParams,
      success: MailboxesCopyMessageAttachment201.pipe(HttpApiSchema.status(201)),
      error: [
        MailboxesCopyMessageAttachment400.pipe(HttpApiSchema.status(400)),
        MailboxesCopyMessageAttachment401.pipe(HttpApiSchema.status(401)),
        MailboxesCopyMessageAttachment403.pipe(HttpApiSchema.status(403)),
        MailboxesCopyMessageAttachment404.pipe(HttpApiSchema.status(404)),
        MailboxesCopyMessageAttachment409.pipe(HttpApiSchema.status(409)),
        MailboxesCopyMessageAttachment422.pipe(HttpApiSchema.status(422)),
        MailboxesCopyMessageAttachment500,
        MailboxesCopyMessageAttachment504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.copyMessageAttachment")
    .annotate(OpenApi.Summary, "Copy a message attachment")
    .annotate(
      OpenApi.Description,
      "Copies one of a received message's attachments into the organization's media and returns it as a draft attachment (`mediaId`), so a draft can carry it. A draft that forwards a message saves each original attachment this way. Inbound email without a passing malware scan returns 404 (`ResourceNotFoundError`).",
    ))();
export const MailboxesForwardEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesForward", "/v1/mailboxes/:id/messages/:messageId/forward", {
    params: MailboxesForwardPathParams,
    headers: MailboxesForwardHeaders,
    payload: MailboxesForwardRequestJson,
    success: [MailboxesForward200, MailboxesForward202.pipe(HttpApiSchema.status(202))],
    error: [
      MailboxesForward400.pipe(HttpApiSchema.status(400)),
      MailboxesForward401.pipe(HttpApiSchema.status(401)),
      MailboxesForward402.pipe(HttpApiSchema.status(402)),
      MailboxesForward403.pipe(HttpApiSchema.status(403)),
      MailboxesForward404.pipe(HttpApiSchema.status(404)),
      MailboxesForward409.pipe(HttpApiSchema.status(409)),
      MailboxesForward422.pipe(HttpApiSchema.status(422)),
      MailboxesForward429.pipe(HttpApiSchema.status(429)),
      MailboxesForward500,
      MailboxesForward502.pipe(HttpApiSchema.status(502)),
      MailboxesForward503.pipe(HttpApiSchema.status(503)),
      MailboxesForward504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.forward")
    .annotate(OpenApi.Summary, "Forward a message")
    .annotate(
      OpenApi.Description,
      "Forwards an email to new recipients as a new conversation from the thread's endpoint, with the original quoted below the caller's text and its attachments attached ahead of any the caller adds. The combined attachments must fit the email attachment limits. Forwarding an inbound email with attachments and without a passing malware scan returns 404 (`ResourceNotFoundError`).",
    ))();
export const MailboxesGetMessageRawEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesGetMessageRaw", "/v1/mailboxes/:id/messages/:messageId/raw", {
    params: MailboxesGetMessageRawPathParams,
    success: MailboxesGetMessageRaw200,
    error: [
      MailboxesGetMessageRaw400.pipe(HttpApiSchema.status(400)),
      MailboxesGetMessageRaw401.pipe(HttpApiSchema.status(401)),
      MailboxesGetMessageRaw403.pipe(HttpApiSchema.status(403)),
      MailboxesGetMessageRaw404.pipe(HttpApiSchema.status(404)),
      MailboxesGetMessageRaw422.pipe(HttpApiSchema.status(422)),
      MailboxesGetMessageRaw500,
      MailboxesGetMessageRaw504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.getMessageRaw")
    .annotate(OpenApi.Summary, "Get a message's raw MIME")
    .annotate(
      OpenApi.Description,
      "Returns a short-lived URL for the message exactly as it was received (`message/rfc822`). Sent messages have no stored MIME. Inbound email without a passing malware scan returns 404 (`ResourceNotFoundError`).",
    ))();
export const MailboxesReplyEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesReply", "/v1/mailboxes/:id/messages/:messageId/reply", {
    params: MailboxesReplyPathParams,
    headers: MailboxesReplyHeaders,
    payload: MailboxesReplyRequestJson,
    success: [MailboxesReply200, MailboxesReply202.pipe(HttpApiSchema.status(202))],
    error: [
      MailboxesReply400.pipe(HttpApiSchema.status(400)),
      MailboxesReply401.pipe(HttpApiSchema.status(401)),
      MailboxesReply402.pipe(HttpApiSchema.status(402)),
      MailboxesReply403.pipe(HttpApiSchema.status(403)),
      MailboxesReply404.pipe(HttpApiSchema.status(404)),
      MailboxesReply409.pipe(HttpApiSchema.status(409)),
      MailboxesReply422.pipe(HttpApiSchema.status(422)),
      MailboxesReply429.pipe(HttpApiSchema.status(429)),
      MailboxesReply500,
      MailboxesReply502.pipe(HttpApiSchema.status(502)),
      MailboxesReply503.pipe(HttpApiSchema.status(503)),
      MailboxesReply504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.reply")
    .annotate(OpenApi.Summary, "Reply to a message")
    .annotate(
      OpenApi.Description,
      "Replies to the message's Reply-To address, or its sender, in the same thread and from the thread's endpoint. The server sets the recipients, subject, and threading headers. The body's `channel` must match the thread's. On a phone channel the reply goes to the number on the other side of the thread. On WhatsApp, free-form `text` needs the customer's 24-hour service window to be open, and a closed window is refused (422, `WhatsAppServiceWindowClosedError`) rather than converted; send an approved template with `templateId` instead.",
    ))();
export const MailboxesReplyAllEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesReplyAll", "/v1/mailboxes/:id/messages/:messageId/reply-all", {
    params: MailboxesReplyAllPathParams,
    headers: MailboxesReplyAllHeaders,
    payload: MailboxesReplyAllRequestJson,
    success: [MailboxesReplyAll200, MailboxesReplyAll202.pipe(HttpApiSchema.status(202))],
    error: [
      MailboxesReplyAll400.pipe(HttpApiSchema.status(400)),
      MailboxesReplyAll401.pipe(HttpApiSchema.status(401)),
      MailboxesReplyAll402.pipe(HttpApiSchema.status(402)),
      MailboxesReplyAll403.pipe(HttpApiSchema.status(403)),
      MailboxesReplyAll404.pipe(HttpApiSchema.status(404)),
      MailboxesReplyAll409.pipe(HttpApiSchema.status(409)),
      MailboxesReplyAll422.pipe(HttpApiSchema.status(422)),
      MailboxesReplyAll429.pipe(HttpApiSchema.status(429)),
      MailboxesReplyAll500,
      MailboxesReplyAll502.pipe(HttpApiSchema.status(502)),
      MailboxesReplyAll503.pipe(HttpApiSchema.status(503)),
      MailboxesReplyAll504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.replyAll")
    .annotate(OpenApi.Summary, "Reply to all recipients of a message")
    .annotate(
      OpenApi.Description,
      "Replies to the sender and every other recipient of the message except the mailbox itself, in the same thread and from the thread's endpoint. A phone thread has one other side, so it answers like a reply.",
    ))();
export const MailboxesRsvpEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesRsvp", "/v1/mailboxes/:id/messages/:messageId/rsvp", {
    params: MailboxesRsvpPathParams,
    headers: MailboxesRsvpHeaders,
    payload: MailboxesRsvpRequestJson,
    success: [MailboxesRsvp200, MailboxesRsvp202.pipe(HttpApiSchema.status(202))],
    error: [
      MailboxesRsvp400.pipe(HttpApiSchema.status(400)),
      MailboxesRsvp401.pipe(HttpApiSchema.status(401)),
      MailboxesRsvp402.pipe(HttpApiSchema.status(402)),
      MailboxesRsvp403.pipe(HttpApiSchema.status(403)),
      MailboxesRsvp404.pipe(HttpApiSchema.status(404)),
      MailboxesRsvp409.pipe(HttpApiSchema.status(409)),
      MailboxesRsvp422.pipe(HttpApiSchema.status(422)),
      MailboxesRsvp429.pipe(HttpApiSchema.status(429)),
      MailboxesRsvp500,
      MailboxesRsvp502.pipe(HttpApiSchema.status(502)),
      MailboxesRsvp503.pipe(HttpApiSchema.status(503)),
      MailboxesRsvp504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.rsvp")
    .annotate(OpenApi.Summary, "Answer a meeting invite")
    .annotate(
      OpenApi.Description,
      "Answers the meeting invite an email carries (its `invite`) by sending the organizer an iTIP REPLY (RFC 5546) from the mailbox address the invite names as an attendee, in the same thread. It is an ordinary send, so approval rules and outbound screening apply, and the answer is recorded on the invite once the reply is accepted. It answers the message's `invite` unless `occurrence` names another of the message's invites, such as the series or one changed occurrence `listInvites` lists. A message whose invite is cancelled or superseded, that carries no invite for the named occurrence, or that names none of the mailbox's addresses, is refused (422, `ValidationError`). Fetch the current invitation before responding again.",
    ))();
export const MailboxesPauseEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesPause", "/v1/mailboxes/:id/pause", {
    params: MailboxesPausePathParams,
    success: MailboxesPause200,
    error: [
      MailboxesPause400.pipe(HttpApiSchema.status(400)),
      MailboxesPause401.pipe(HttpApiSchema.status(401)),
      MailboxesPause403.pipe(HttpApiSchema.status(403)),
      MailboxesPause404.pipe(HttpApiSchema.status(404)),
      MailboxesPause422.pipe(HttpApiSchema.status(422)),
      MailboxesPause500,
      MailboxesPause504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.pause")
    .annotate(OpenApi.Summary, "Pause a mailbox")
    .annotate(
      OpenApi.Description,
      "Stops the mailbox sending and stops new inbound mail reaching it. Mail that arrives while it is paused is not added when it resumes. Resume it with `POST /v1/mailboxes/{id}/resume`.",
    ))();
export const MailboxesResumeEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesResume", "/v1/mailboxes/:id/resume", {
    params: MailboxesResumePathParams,
    success: MailboxesResume200,
    error: [
      MailboxesResume400.pipe(HttpApiSchema.status(400)),
      MailboxesResume401.pipe(HttpApiSchema.status(401)),
      MailboxesResume403.pipe(HttpApiSchema.status(403)),
      MailboxesResume404.pipe(HttpApiSchema.status(404)),
      MailboxesResume422.pipe(HttpApiSchema.status(422)),
      MailboxesResume500,
      MailboxesResume504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.resume")
    .annotate(OpenApi.Summary, "Resume a mailbox")
    .annotate(OpenApi.Description, "Lets a paused mailbox send and receive again."))();
export const MailboxesListScheduledSendsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListScheduledSends", "/v1/mailboxes/:id/scheduled", {
    params: MailboxesListScheduledSendsPathParams,
    query: MailboxesListScheduledSendsQuery,
    success: MailboxesListScheduledSends200,
    error: [
      MailboxesListScheduledSends400.pipe(HttpApiSchema.status(400)),
      MailboxesListScheduledSends401.pipe(HttpApiSchema.status(401)),
      MailboxesListScheduledSends403.pipe(HttpApiSchema.status(403)),
      MailboxesListScheduledSends404.pipe(HttpApiSchema.status(404)),
      MailboxesListScheduledSends422.pipe(HttpApiSchema.status(422)),
      MailboxesListScheduledSends500,
      MailboxesListScheduledSends504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listScheduledSends")
    .annotate(OpenApi.Summary, "List scheduled mailbox sends")
    .annotate(
      OpenApi.Description,
      "Lists the caller's private scheduled sends in this mailbox, in the order they were scheduled. Items leave this list when sent, held, failed, or returned to Drafts.",
    ))();
export const MailboxesUnscheduleSendEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.delete("mailboxesUnscheduleSend", "/v1/mailboxes/:id/scheduled/:outboxId", {
    params: MailboxesUnscheduleSendPathParams,
    payload: MailboxesUnscheduleSendRequestJson,
    success: MailboxesUnscheduleSend200,
    error: [
      MailboxesUnscheduleSend400.pipe(HttpApiSchema.status(400)),
      MailboxesUnscheduleSend401.pipe(HttpApiSchema.status(401)),
      MailboxesUnscheduleSend403.pipe(HttpApiSchema.status(403)),
      MailboxesUnscheduleSend404.pipe(HttpApiSchema.status(404)),
      MailboxesUnscheduleSend409.pipe(HttpApiSchema.status(409)),
      MailboxesUnscheduleSend422.pipe(HttpApiSchema.status(422)),
      MailboxesUnscheduleSend429.pipe(HttpApiSchema.status(429)),
      MailboxesUnscheduleSend500,
      MailboxesUnscheduleSend504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.unscheduleSend")
    .annotate(OpenApi.Summary, "Return a scheduled send to Drafts")
    .annotate(
      OpenApi.Description,
      "Changes the caller's private scheduled sends. The revision and idempotency key protect retries and concurrent changes. Sending uses the mailbox's current permissions and policies.",
    ))();
export const MailboxesRescheduleSendEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.patch("mailboxesRescheduleSend", "/v1/mailboxes/:id/scheduled/:outboxId", {
    params: MailboxesRescheduleSendPathParams,
    payload: MailboxesRescheduleSendRequestJson,
    success: MailboxesRescheduleSend200,
    error: [
      MailboxesRescheduleSend400.pipe(HttpApiSchema.status(400)),
      MailboxesRescheduleSend401.pipe(HttpApiSchema.status(401)),
      MailboxesRescheduleSend403.pipe(HttpApiSchema.status(403)),
      MailboxesRescheduleSend404.pipe(HttpApiSchema.status(404)),
      MailboxesRescheduleSend409.pipe(HttpApiSchema.status(409)),
      MailboxesRescheduleSend422.pipe(HttpApiSchema.status(422)),
      MailboxesRescheduleSend429.pipe(HttpApiSchema.status(429)),
      MailboxesRescheduleSend500,
      MailboxesRescheduleSend504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.rescheduleSend")
    .annotate(OpenApi.Summary, "Reschedule a mailbox send")
    .annotate(
      OpenApi.Description,
      "Changes the caller's private scheduled sends. The revision and idempotency key protect retries and concurrent changes. Sending uses the mailbox's current permissions and policies.",
    ))();
export const MailboxesSendScheduledNowEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesSendScheduledNow", "/v1/mailboxes/:id/scheduled/:outboxId/send", {
    params: MailboxesSendScheduledNowPathParams,
    payload: MailboxesSendScheduledNowRequestJson,
    success: MailboxesSendScheduledNow200,
    error: [
      MailboxesSendScheduledNow400.pipe(HttpApiSchema.status(400)),
      MailboxesSendScheduledNow401.pipe(HttpApiSchema.status(401)),
      MailboxesSendScheduledNow403.pipe(HttpApiSchema.status(403)),
      MailboxesSendScheduledNow404.pipe(HttpApiSchema.status(404)),
      MailboxesSendScheduledNow409.pipe(HttpApiSchema.status(409)),
      MailboxesSendScheduledNow422.pipe(HttpApiSchema.status(422)),
      MailboxesSendScheduledNow429.pipe(HttpApiSchema.status(429)),
      MailboxesSendScheduledNow500,
      MailboxesSendScheduledNow504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.sendScheduledNow")
    .annotate(OpenApi.Summary, "Send a scheduled message now")
    .annotate(
      OpenApi.Description,
      "Changes the caller's private scheduled sends. The revision and idempotency key protect retries and concurrent changes. Sending uses the mailbox's current permissions and policies.",
    ))();
export const MailboxesGetSendingStatusEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesGetSendingStatus", "/v1/mailboxes/:id/sending-status", {
    params: MailboxesGetSendingStatusPathParams,
    success: MailboxesGetSendingStatus200,
    error: [
      MailboxesGetSendingStatus400.pipe(HttpApiSchema.status(400)),
      MailboxesGetSendingStatus401.pipe(HttpApiSchema.status(401)),
      MailboxesGetSendingStatus403.pipe(HttpApiSchema.status(403)),
      MailboxesGetSendingStatus404.pipe(HttpApiSchema.status(404)),
      MailboxesGetSendingStatus422.pipe(HttpApiSchema.status(422)),
      MailboxesGetSendingStatus500,
      MailboxesGetSendingStatus504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.getSendingStatus")
    .annotate(OpenApi.Summary, "Get a mailbox's sending status")
    .annotate(
      OpenApi.Description,
      "Returns whether Samva stopped new email from the mailbox, whether sending is paused for the organization, and the emails Samva's automatic check stopped: every open one, then the latest others. Each names its action, message and thread, its `state` and the `actions` its owner can take.",
    ))();
export const MailboxesEmptySpamEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesEmptySpam", "/v1/mailboxes/:id/spam/empty", {
    params: MailboxesEmptySpamPathParams,
    success: MailboxesEmptySpam202.pipe(HttpApiSchema.status(202)),
    error: [
      MailboxesEmptySpam400.pipe(HttpApiSchema.status(400)),
      MailboxesEmptySpam401.pipe(HttpApiSchema.status(401)),
      MailboxesEmptySpam403.pipe(HttpApiSchema.status(403)),
      MailboxesEmptySpam404.pipe(HttpApiSchema.status(404)),
      MailboxesEmptySpam422.pipe(HttpApiSchema.status(422)),
      MailboxesEmptySpam500,
      MailboxesEmptySpam504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.emptySpam")
    .annotate(OpenApi.Summary, "Empty a mailbox's Spam")
    .annotate(
      OpenApi.Description,
      "Queues permanent deletion of the threads currently in Spam and returns their count. Requires thread:write. A thread restored before processing is skipped.",
    ))();
export const MailboxesListSpamHeldEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListSpamHeld", "/v1/mailboxes/:id/spam/held", {
    params: MailboxesListSpamHeldPathParams,
    query: MailboxesListSpamHeldQuery,
    success: MailboxesListSpamHeld200,
    error: [
      MailboxesListSpamHeld400.pipe(HttpApiSchema.status(400)),
      MailboxesListSpamHeld401.pipe(HttpApiSchema.status(401)),
      MailboxesListSpamHeld403.pipe(HttpApiSchema.status(403)),
      MailboxesListSpamHeld404.pipe(HttpApiSchema.status(404)),
      MailboxesListSpamHeld422.pipe(HttpApiSchema.status(422)),
      MailboxesListSpamHeld500,
      MailboxesListSpamHeld504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listSpamHeld")
    .annotate(OpenApi.Summary, "List malware held outside Spam threads")
    .annotate(
      OpenApi.Description,
      "Lists isolated messages, newest first. Only metadata is stored. Use the thread list with folder=spam to read Spam. The after and before filters apply to when the message was held.",
    ))();
export const MailboxesDiscardSpamHeldEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post(
    "mailboxesDiscardSpamHeld",
    "/v1/mailboxes/:id/spam/held/:messageId/discard",
    {
      params: MailboxesDiscardSpamHeldPathParams,
      success: MailboxesDiscardSpamHeld200,
      error: [
        MailboxesDiscardSpamHeld400.pipe(HttpApiSchema.status(400)),
        MailboxesDiscardSpamHeld401.pipe(HttpApiSchema.status(401)),
        MailboxesDiscardSpamHeld403.pipe(HttpApiSchema.status(403)),
        MailboxesDiscardSpamHeld404.pipe(HttpApiSchema.status(404)),
        MailboxesDiscardSpamHeld422.pipe(HttpApiSchema.status(422)),
        MailboxesDiscardSpamHeld500,
        MailboxesDiscardSpamHeld502.pipe(HttpApiSchema.status(502)),
        MailboxesDiscardSpamHeld504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.discardSpamHeld")
    .annotate(OpenApi.Summary, "Discard held malware")
    .annotate(
      OpenApi.Description,
      "Permanently removes isolated malware from the mailbox's held list. Publishes one `mailbox.message.discarded` event. Retrying returns the same result and publishes nothing. Delete readable Spam through the thread delete endpoint. Only a person signed in to Samva with `spam.discard` can discard held mail; an API key is rejected with `403`.",
    ))();
export const MailboxesListThreadsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListThreads", "/v1/mailboxes/:id/threads", {
    params: MailboxesListThreadsPathParams,
    query: MailboxesListThreadsQuery,
    success: MailboxesListThreads200,
    error: [
      MailboxesListThreads400.pipe(HttpApiSchema.status(400)),
      MailboxesListThreads401.pipe(HttpApiSchema.status(401)),
      MailboxesListThreads403.pipe(HttpApiSchema.status(403)),
      MailboxesListThreads404.pipe(HttpApiSchema.status(404)),
      MailboxesListThreads422.pipe(HttpApiSchema.status(422)),
      MailboxesListThreads500,
      MailboxesListThreads504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listThreads")
    .annotate(OpenApi.Summary, "List threads in a mailbox")
    .annotate(
      OpenApi.Description,
      "Returns thread summaries. With `q`, semantic and keyword search returns up to 100 best-matching threads in relevance order across cursor pages. It searches subjects, participants, message text including quoted history, and attachment filenames, not attachment contents. New mail can take a few seconds to become searchable. Other filters narrow the searchable set. Without `q`, threads use most recent activity first. Use `snoozed=true&order=wake` for earliest wake first, with ascending thread ID for ties. The `after` and `before` filters always use last activity. Pass `nextCursor` back as `cursor` for the next page; it is null on the last page. In an activity-ordered list, a thread that gains activity while you page moves ahead of the cursor, so a walk lists each thread at most once. Omit `folder` to list every folder except Spam; Spam is listed only when `folder` is `spam` and the caller can read it. Inbound mail starts a thread in `inbox`. A thread a send started is in `sent` until someone replies, which moves it to `inbox`. `folder=sent` also lists any thread outside Trash and Spam where the mailbox sent a message (`hasSentMessage`), such as a reply in an inbox thread, without moving it.",
    ))();
export const MailboxesGetThreadEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesGetThread", "/v1/mailboxes/:id/threads/:threadId", {
    params: MailboxesGetThreadPathParams,
    success: MailboxesGetThread200,
    error: [
      MailboxesGetThread400.pipe(HttpApiSchema.status(400)),
      MailboxesGetThread401.pipe(HttpApiSchema.status(401)),
      MailboxesGetThread403.pipe(HttpApiSchema.status(403)),
      MailboxesGetThread404.pipe(HttpApiSchema.status(404)),
      MailboxesGetThread422.pipe(HttpApiSchema.status(422)),
      MailboxesGetThread500,
      MailboxesGetThread504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.getThread")
    .annotate(OpenApi.Summary, "Get a mailbox thread")
    .annotate(
      OpenApi.Description,
      "Returns a thread with its participants and where it stands. Read its messages with `GET .../threads/{threadId}/messages` and their bodies with `GET .../threads/{threadId}/content`.",
    ))();
export const MailboxesDeleteThreadEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.delete("mailboxesDeleteThread", "/v1/mailboxes/:id/threads/:threadId", {
    params: MailboxesDeleteThreadPathParams,
    success: MailboxesDeleteThread200,
    error: [
      MailboxesDeleteThread400.pipe(HttpApiSchema.status(400)),
      MailboxesDeleteThread401.pipe(HttpApiSchema.status(401)),
      MailboxesDeleteThread403.pipe(HttpApiSchema.status(403)),
      MailboxesDeleteThread404.pipe(HttpApiSchema.status(404)),
      MailboxesDeleteThread409.pipe(HttpApiSchema.status(409)),
      MailboxesDeleteThread422.pipe(HttpApiSchema.status(422)),
      MailboxesDeleteThread500,
      MailboxesDeleteThread504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.deleteThread")
    .annotate(OpenApi.Summary, "Permanently delete a mailbox thread")
    .annotate(
      OpenApi.Description,
      "Deletes a thread from Trash or Spam. Requires thread:write. Returns 409 if the thread is outside those folders. Publishes mailbox.thread.deleted. Cleanup of stored files runs after the deletion commits.",
    ))();
export const MailboxesUpdateThreadEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.patch("mailboxesUpdateThread", "/v1/mailboxes/:id/threads/:threadId", {
    params: MailboxesUpdateThreadPathParams,
    payload: MailboxesUpdateThreadRequestJson,
    success: MailboxesUpdateThread200,
    error: [
      MailboxesUpdateThread400.pipe(HttpApiSchema.status(400)),
      MailboxesUpdateThread401.pipe(HttpApiSchema.status(401)),
      MailboxesUpdateThread403.pipe(HttpApiSchema.status(403)),
      MailboxesUpdateThread404.pipe(HttpApiSchema.status(404)),
      MailboxesUpdateThread422.pipe(HttpApiSchema.status(422)),
      MailboxesUpdateThread500,
      MailboxesUpdateThread504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.updateThread")
    .annotate(OpenApi.Summary, "Update a mailbox thread")
    .annotate(
      OpenApi.Description,
      "Updates the fields you name and keeps the rest. `folder`, `priority`, and `closed` are shared with everyone on the mailbox; `done`, `read`, `starred`, and `snoozedUntil` are the caller's own. The Done list includes the caller's Done and shared closed conversations; changing `done` does not reopen Close. Personal mailboxes refuse `closed`; archive them with `folder: archived`. Neither Done nor Close publishes webhook or event-stream events. A new live message clears Done for all readers and reopens Close. In a personal mailbox, a reply returns a thread you archived to `inbox`, unless a filter archived it. Labels are not updated here: use `POST` and `DELETE` on `/v1/mailboxes/{id}/threads/{threadId}/labels`. Returns where the thread stands, not its messages: read those with `GET .../threads/{threadId}`.",
    ))();
export const MailboxesGetThreadContentEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesGetThreadContent", "/v1/mailboxes/:id/threads/:threadId/content", {
    params: MailboxesGetThreadContentPathParams,
    query: MailboxesGetThreadContentQuery,
    success: MailboxesGetThreadContent200,
    error: [
      MailboxesGetThreadContent400.pipe(HttpApiSchema.status(400)),
      MailboxesGetThreadContent401.pipe(HttpApiSchema.status(401)),
      MailboxesGetThreadContent403.pipe(HttpApiSchema.status(403)),
      MailboxesGetThreadContent404.pipe(HttpApiSchema.status(404)),
      MailboxesGetThreadContent422.pipe(HttpApiSchema.status(422)),
      MailboxesGetThreadContent500,
      MailboxesGetThreadContent504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.getThreadContent")
    .annotate(OpenApi.Summary, "Read a mailbox thread")
    .annotate(
      OpenApi.Description,
      "Returns the thread's messages with their text, sanitized HTML, `replyText` (what each sender wrote, without quoted history), authentication verdicts, and attachments, oldest first. Pass `nextCursor` back as `cursor` for the next page; it is null on the last page.",
    ))();
export const MailboxesListThreadFilterApplicationsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get(
    "mailboxesListThreadFilterApplications",
    "/v1/mailboxes/:id/threads/:threadId/filter-applications",
    {
      params: MailboxesListThreadFilterApplicationsPathParams,
      success: MailboxesListThreadFilterApplications200,
      error: [
        MailboxesListThreadFilterApplications400.pipe(HttpApiSchema.status(400)),
        MailboxesListThreadFilterApplications401.pipe(HttpApiSchema.status(401)),
        MailboxesListThreadFilterApplications403.pipe(HttpApiSchema.status(403)),
        MailboxesListThreadFilterApplications404.pipe(HttpApiSchema.status(404)),
        MailboxesListThreadFilterApplications422.pipe(HttpApiSchema.status(422)),
        MailboxesListThreadFilterApplications500,
        MailboxesListThreadFilterApplications504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listThreadFilterApplications")
    .annotate(OpenApi.Summary, "List a conversation's Mail filter applications")
    .annotate(
      OpenApi.Description,
      "Returns what the reader's filters did to the conversation, newest first. Arrival and age applications name the message they ran on; apply runs name their run. Undone runs are left out.",
    ))();
export const MailboxesAddThreadLabelsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesAddThreadLabels", "/v1/mailboxes/:id/threads/:threadId/labels", {
    params: MailboxesAddThreadLabelsPathParams,
    payload: MailboxesAddThreadLabelsRequestJson,
    success: MailboxesAddThreadLabels200,
    error: [
      MailboxesAddThreadLabels400.pipe(HttpApiSchema.status(400)),
      MailboxesAddThreadLabels401.pipe(HttpApiSchema.status(401)),
      MailboxesAddThreadLabels403.pipe(HttpApiSchema.status(403)),
      MailboxesAddThreadLabels404.pipe(HttpApiSchema.status(404)),
      MailboxesAddThreadLabels422.pipe(HttpApiSchema.status(422)),
      MailboxesAddThreadLabels500,
      MailboxesAddThreadLabels504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.addThreadLabels")
    .annotate(OpenApi.Summary, "Add thread labels")
    .annotate(
      OpenApi.Description,
      "Adds the given mailbox labels to the thread, keeping the labels it already has, and returns where the thread stands. Every id must be one of the mailbox's labels.",
    ))();
export const MailboxesRemoveThreadLabelsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.delete(
    "mailboxesRemoveThreadLabels",
    "/v1/mailboxes/:id/threads/:threadId/labels",
    {
      params: MailboxesRemoveThreadLabelsPathParams,
      payload: MailboxesRemoveThreadLabelsRequestJson,
      success: MailboxesRemoveThreadLabels200,
      error: [
        MailboxesRemoveThreadLabels400.pipe(HttpApiSchema.status(400)),
        MailboxesRemoveThreadLabels401.pipe(HttpApiSchema.status(401)),
        MailboxesRemoveThreadLabels403.pipe(HttpApiSchema.status(403)),
        MailboxesRemoveThreadLabels404.pipe(HttpApiSchema.status(404)),
        MailboxesRemoveThreadLabels422.pipe(HttpApiSchema.status(422)),
        MailboxesRemoveThreadLabels500,
        MailboxesRemoveThreadLabels504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.removeThreadLabels")
    .annotate(OpenApi.Summary, "Remove thread labels")
    .annotate(
      OpenApi.Description,
      "Removes the given labels from the thread and returns where the thread stands. A label the thread does not carry is ignored.",
    ))();
export const MailboxesListThreadMessagesEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get(
    "mailboxesListThreadMessages",
    "/v1/mailboxes/:id/threads/:threadId/messages",
    {
      params: MailboxesListThreadMessagesPathParams,
      query: MailboxesListThreadMessagesQuery,
      success: MailboxesListThreadMessages200,
      error: [
        MailboxesListThreadMessages400.pipe(HttpApiSchema.status(400)),
        MailboxesListThreadMessages401.pipe(HttpApiSchema.status(401)),
        MailboxesListThreadMessages403.pipe(HttpApiSchema.status(403)),
        MailboxesListThreadMessages404.pipe(HttpApiSchema.status(404)),
        MailboxesListThreadMessages422.pipe(HttpApiSchema.status(422)),
        MailboxesListThreadMessages500,
        MailboxesListThreadMessages504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listThreadMessages")
    .annotate(OpenApi.Summary, "List messages in a mailbox thread")
    .annotate(
      OpenApi.Description,
      "Returns the thread's message summaries, oldest first. Pass `nextCursor` back as `cursor` for the next page; it is null on the last page. Read the bodies with `GET .../threads/{threadId}/content` or one message with `GET /v1/mailboxes/{id}/messages/{messageId}`.",
    ))();
export const MailboxesListThreadNotesEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListThreadNotes", "/v1/mailboxes/:id/threads/:threadId/notes", {
    params: MailboxesListThreadNotesPathParams,
    query: MailboxesListThreadNotesQuery,
    success: MailboxesListThreadNotes200,
    error: [
      MailboxesListThreadNotes400.pipe(HttpApiSchema.status(400)),
      MailboxesListThreadNotes401.pipe(HttpApiSchema.status(401)),
      MailboxesListThreadNotes403.pipe(HttpApiSchema.status(403)),
      MailboxesListThreadNotes404.pipe(HttpApiSchema.status(404)),
      MailboxesListThreadNotes422.pipe(HttpApiSchema.status(422)),
      MailboxesListThreadNotes500,
      MailboxesListThreadNotes504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listThreadNotes")
    .annotate(OpenApi.Summary, "List notes in a mailbox thread")
    .annotate(
      OpenApi.Description,
      "Returns the internal notes on a thread with their bodies, oldest first. Pass `nextCursor` back as `cursor` for the next page; it is null on the last page.",
    ))();
export const MailboxesCreateNoteEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesCreateNote", "/v1/mailboxes/:id/threads/:threadId/notes", {
    params: MailboxesCreateNotePathParams,
    payload: MailboxesCreateNoteRequestJson,
    success: MailboxesCreateNote201.pipe(HttpApiSchema.status(201)),
    error: [
      MailboxesCreateNote400.pipe(HttpApiSchema.status(400)),
      MailboxesCreateNote401.pipe(HttpApiSchema.status(401)),
      MailboxesCreateNote403.pipe(HttpApiSchema.status(403)),
      MailboxesCreateNote404.pipe(HttpApiSchema.status(404)),
      MailboxesCreateNote422.pipe(HttpApiSchema.status(422)),
      MailboxesCreateNote500,
      MailboxesCreateNote504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.createNote")
    .annotate(OpenApi.Summary, "Create a mailbox note")
    .annotate(
      OpenApi.Description,
      "Adds an internal note to a thread and returns it with status 201. Notes are visible to everyone on the mailbox and never sent.",
    ))();
export const MailboxesDeleteNoteEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.delete(
    "mailboxesDeleteNote",
    "/v1/mailboxes/:id/threads/:threadId/notes/:noteId",
    {
      params: MailboxesDeleteNotePathParams,
      success: MailboxesDeleteNote200,
      error: [
        MailboxesDeleteNote400.pipe(HttpApiSchema.status(400)),
        MailboxesDeleteNote401.pipe(HttpApiSchema.status(401)),
        MailboxesDeleteNote403.pipe(HttpApiSchema.status(403)),
        MailboxesDeleteNote404.pipe(HttpApiSchema.status(404)),
        MailboxesDeleteNote422.pipe(HttpApiSchema.status(422)),
        MailboxesDeleteNote500,
        MailboxesDeleteNote504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.deleteNote")
    .annotate(OpenApi.Summary, "Delete a mailbox note")
    .annotate(OpenApi.Description, "Deletes a note. Only the note's author may."))();
export const MailboxesUpdateNoteEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.patch(
    "mailboxesUpdateNote",
    "/v1/mailboxes/:id/threads/:threadId/notes/:noteId",
    {
      params: MailboxesUpdateNotePathParams,
      payload: MailboxesUpdateNoteRequestJson,
      success: MailboxesUpdateNote200,
      error: [
        MailboxesUpdateNote400.pipe(HttpApiSchema.status(400)),
        MailboxesUpdateNote401.pipe(HttpApiSchema.status(401)),
        MailboxesUpdateNote403.pipe(HttpApiSchema.status(403)),
        MailboxesUpdateNote404.pipe(HttpApiSchema.status(404)),
        MailboxesUpdateNote422.pipe(HttpApiSchema.status(422)),
        MailboxesUpdateNote500,
        MailboxesUpdateNote504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.updateNote")
    .annotate(OpenApi.Summary, "Update a mailbox note")
    .annotate(
      OpenApi.Description,
      "Updates the fields you name and keeps the rest. Only the note's author may.",
    ))();
export const MailboxesGetThreadReaderEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesGetThreadReader", "/v1/mailboxes/:id/threads/:threadId/reader", {
    params: MailboxesGetThreadReaderPathParams,
    success: MailboxesGetThreadReader200,
    error: [
      MailboxesGetThreadReader400.pipe(HttpApiSchema.status(400)),
      MailboxesGetThreadReader401.pipe(HttpApiSchema.status(401)),
      MailboxesGetThreadReader403.pipe(HttpApiSchema.status(403)),
      MailboxesGetThreadReader404.pipe(HttpApiSchema.status(404)),
      MailboxesGetThreadReader422.pipe(HttpApiSchema.status(422)),
      MailboxesGetThreadReader500,
      MailboxesGetThreadReader504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.getThreadReader")
    .annotate(OpenApi.Summary, "Get the mailbox thread reader")
    .annotate(
      OpenApi.Description,
      "Returns thread detail and up to 20 entries each for messages with bodies, notes, and actions, including pending approvals, from one snapshot. Each collection has its own nextCursor. Continue messages on the thread's content endpoint, notes on its notes endpoint, and actions on the mailbox's actions endpoint with the same threadId. Callers without permission to list actions receive an empty action page. Action receipts reflect stored send state. Read an individual action to check live retry eligibility.",
    ))();
export const MailboxesUnsubscribeThreadEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post(
    "mailboxesUnsubscribeThread",
    "/v1/mailboxes/:id/threads/:threadId/unsubscribe",
    {
      params: MailboxesUnsubscribeThreadPathParams,
      payload: MailboxesUnsubscribeThreadRequestJson,
      success: MailboxesUnsubscribeThread200,
      error: [
        MailboxesUnsubscribeThread400.pipe(HttpApiSchema.status(400)),
        MailboxesUnsubscribeThread401.pipe(HttpApiSchema.status(401)),
        MailboxesUnsubscribeThread402.pipe(HttpApiSchema.status(402)),
        MailboxesUnsubscribeThread403.pipe(HttpApiSchema.status(403)),
        MailboxesUnsubscribeThread404.pipe(HttpApiSchema.status(404)),
        MailboxesUnsubscribeThread409.pipe(HttpApiSchema.status(409)),
        MailboxesUnsubscribeThread422.pipe(HttpApiSchema.status(422)),
        MailboxesUnsubscribeThread429.pipe(HttpApiSchema.status(429)),
        MailboxesUnsubscribeThread500,
        MailboxesUnsubscribeThread502.pipe(HttpApiSchema.status(502)),
        MailboxesUnsubscribeThread503.pipe(HttpApiSchema.status(503)),
        MailboxesUnsubscribeThread504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.unsubscribeThread")
    .annotate(OpenApi.Summary, "Unsubscribe from a conversation")
    .annotate(
      OpenApi.Description,
      "Uses the latest inbound email with unsubscribe instructions. Verified one-click requests return the sender's response status. An email request requires confirm: true after Samva names the mailbox address and follows its send approval rules. A page link is returned for you to open. When another request for the same sender is in progress, a one-click or email request returns state pending without contacting the sender; read the thread's unsubscribed flag or call again for the outcome. Requires thread read access and action:propose in a shared mailbox.",
    ))();
export const MailboxesEmptyTrashEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesEmptyTrash", "/v1/mailboxes/:id/trash/empty", {
    params: MailboxesEmptyTrashPathParams,
    success: MailboxesEmptyTrash202.pipe(HttpApiSchema.status(202)),
    error: [
      MailboxesEmptyTrash400.pipe(HttpApiSchema.status(400)),
      MailboxesEmptyTrash401.pipe(HttpApiSchema.status(401)),
      MailboxesEmptyTrash403.pipe(HttpApiSchema.status(403)),
      MailboxesEmptyTrash404.pipe(HttpApiSchema.status(404)),
      MailboxesEmptyTrash422.pipe(HttpApiSchema.status(422)),
      MailboxesEmptyTrash500,
      MailboxesEmptyTrash504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.emptyTrash")
    .annotate(OpenApi.Summary, "Empty a mailbox's Trash")
    .annotate(
      OpenApi.Description,
      "Queues permanent deletion of the threads currently in Trash and returns their count. Requires thread:write. A thread restored before processing is skipped.",
    ))();
export const MailboxesListOrganizationDraftsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListOrganizationDrafts", "/v1/mailboxes/drafts", {
    query: MailboxesListOrganizationDraftsQuery,
    success: MailboxesListOrganizationDrafts200,
    error: [
      MailboxesListOrganizationDrafts400.pipe(HttpApiSchema.status(400)),
      MailboxesListOrganizationDrafts401.pipe(HttpApiSchema.status(401)),
      MailboxesListOrganizationDrafts403.pipe(HttpApiSchema.status(403)),
      MailboxesListOrganizationDrafts404.pipe(HttpApiSchema.status(404)),
      MailboxesListOrganizationDrafts422.pipe(HttpApiSchema.status(422)),
      MailboxesListOrganizationDrafts500,
      MailboxesListOrganizationDrafts504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listOrganizationDrafts")
    .annotate(OpenApi.Summary, "List your drafts across mailboxes")
    .annotate(
      OpenApi.Description,
      "Lists only the caller's own unsent drafts in mailboxes where they may write drafts, newest first. Repeat mailboxId to narrow the scope; kind selects personal or shared mailboxes and threadId narrows to one thread. Each row carries its mailbox identity. Teammates' and agents' drafts are excluded. Pass nextCursor as cursor for the next page.",
    ))();
export const MailboxesListFiltersEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListFilters", "/v1/mailboxes/filters", {
    success: MailboxesListFilters200,
    error: [
      MailboxesListFilters400.pipe(HttpApiSchema.status(400)),
      MailboxesListFilters401.pipe(HttpApiSchema.status(401)),
      MailboxesListFilters403.pipe(HttpApiSchema.status(403)),
      MailboxesListFilters404.pipe(HttpApiSchema.status(404)),
      MailboxesListFilters422.pipe(HttpApiSchema.status(422)),
      MailboxesListFilters500,
      MailboxesListFilters504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listFilters")
    .annotate(OpenApi.Summary, "List Mail filters")
    .annotate(
      OpenApi.Description,
      "Returns the reader's filters in the order they apply to email.",
    ))();
export const MailboxesCreateFilterEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesCreateFilter", "/v1/mailboxes/filters", {
    payload: MailboxesCreateFilterRequestJson,
    success: MailboxesCreateFilter200,
    error: [
      MailboxesCreateFilter400.pipe(HttpApiSchema.status(400)),
      MailboxesCreateFilter401.pipe(HttpApiSchema.status(401)),
      MailboxesCreateFilter403.pipe(HttpApiSchema.status(403)),
      MailboxesCreateFilter404.pipe(HttpApiSchema.status(404)),
      MailboxesCreateFilter409.pipe(HttpApiSchema.status(409)),
      MailboxesCreateFilter422.pipe(HttpApiSchema.status(422)),
      MailboxesCreateFilter500,
      MailboxesCreateFilter504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.createFilter")
    .annotate(OpenApi.Summary, "Create a Mail filter")
    .annotate(
      OpenApi.Description,
      "Saves an email rule for the authenticated reader. A null mailboxId targets every mailbox the reader can read. A filter with a forward action is saved turned off unless the member, signed in to Samva or to the Samva CLI, saves it; it then forwards with their consent. A forward action is sent from the filter's mailbox, which it must name, and may not go to an address of that mailbox; an organization has at most 20 forwarding filters turned on.",
    ))();
export const MailboxesUpdateFilterEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.put("mailboxesUpdateFilter", "/v1/mailboxes/filters/:filterId", {
    params: MailboxesUpdateFilterPathParams,
    payload: MailboxesUpdateFilterRequestJson,
    success: MailboxesUpdateFilter200,
    error: [
      MailboxesUpdateFilter400.pipe(HttpApiSchema.status(400)),
      MailboxesUpdateFilter401.pipe(HttpApiSchema.status(401)),
      MailboxesUpdateFilter403.pipe(HttpApiSchema.status(403)),
      MailboxesUpdateFilter404.pipe(HttpApiSchema.status(404)),
      MailboxesUpdateFilter409.pipe(HttpApiSchema.status(409)),
      MailboxesUpdateFilter422.pipe(HttpApiSchema.status(422)),
      MailboxesUpdateFilter500,
      MailboxesUpdateFilter504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.updateFilter")
    .annotate(OpenApi.Summary, "Update a Mail filter")
    .annotate(
      OpenApi.Description,
      "Replaces the reader's filter using the last observed version. Turning on a filter's forward, or widening what it forwards, takes the member signed in to Samva or to the Samva CLI; any other credential gets 403 forward_consent_required, though it may narrow a forward or change what the forward does not depend on. Forwards still waiting for approval are withdrawn when the filter is turned off, made a trial, or its forward changes. A forward action is sent from the filter's mailbox, which it must name, and may not go to an address of that mailbox; an organization has at most 20 forwarding filters turned on.",
    ))();
export const MailboxesDeleteFilterEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.delete("mailboxesDeleteFilter", "/v1/mailboxes/filters/:filterId", {
    params: MailboxesDeleteFilterPathParams,
    success: MailboxesDeleteFilter200,
    error: [
      MailboxesDeleteFilter400.pipe(HttpApiSchema.status(400)),
      MailboxesDeleteFilter401.pipe(HttpApiSchema.status(401)),
      MailboxesDeleteFilter403.pipe(HttpApiSchema.status(403)),
      MailboxesDeleteFilter404.pipe(HttpApiSchema.status(404)),
      MailboxesDeleteFilter409.pipe(HttpApiSchema.status(409)),
      MailboxesDeleteFilter422.pipe(HttpApiSchema.status(422)),
      MailboxesDeleteFilter500,
      MailboxesDeleteFilter504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.deleteFilter")
    .annotate(OpenApi.Summary, "Delete a Mail filter")
    .annotate(
      OpenApi.Description,
      "Removes a saved filter. Use its apply run to undo effects on existing mail.",
    ))();
export const MailboxesApplyFilterEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesApplyFilter", "/v1/mailboxes/filters/:filterId/apply", {
    params: MailboxesApplyFilterPathParams,
    success: MailboxesApplyFilter202.pipe(HttpApiSchema.status(202)),
    error: [
      MailboxesApplyFilter400.pipe(HttpApiSchema.status(400)),
      MailboxesApplyFilter401.pipe(HttpApiSchema.status(401)),
      MailboxesApplyFilter403.pipe(HttpApiSchema.status(403)),
      MailboxesApplyFilter404.pipe(HttpApiSchema.status(404)),
      MailboxesApplyFilter409.pipe(HttpApiSchema.status(409)),
      MailboxesApplyFilter422.pipe(HttpApiSchema.status(422)),
      MailboxesApplyFilter500,
      MailboxesApplyFilter504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.applyFilter")
    .annotate(OpenApi.Summary, "Apply a Mail filter to existing email")
    .annotate(
      OpenApi.Description,
      "Starts a durable run using the current filter version. Exact filters can match email of any age. Filters with description conditions consider the last 90 days. Keep latest acts only on future mail. A rule with only keep latest cannot be applied to existing email.",
    ))();
export const MailboxesListFilterCatchesEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListFilterCatches", "/v1/mailboxes/filters/:filterId/caught", {
    params: MailboxesListFilterCatchesPathParams,
    success: MailboxesListFilterCatches200,
    error: [
      MailboxesListFilterCatches400.pipe(HttpApiSchema.status(400)),
      MailboxesListFilterCatches401.pipe(HttpApiSchema.status(401)),
      MailboxesListFilterCatches403.pipe(HttpApiSchema.status(403)),
      MailboxesListFilterCatches404.pipe(HttpApiSchema.status(404)),
      MailboxesListFilterCatches422.pipe(HttpApiSchema.status(422)),
      MailboxesListFilterCatches500,
      MailboxesListFilterCatches504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listFilterCatches")
    .annotate(OpenApi.Summary, "List what a trial Mail filter caught")
    .annotate(
      OpenApi.Description,
      "Returns the conversations the filter matched while it was a trial, newest first, up to 50. A trial changes nothing, so these are the conversations turning it on with fileCaught would file. listFilterHealth counts all of them.",
    ))();
export const MailboxesCorrectFilterApplicationEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post(
    "mailboxesCorrectFilterApplication",
    "/v1/mailboxes/filters/:filterId/corrections",
    {
      params: MailboxesCorrectFilterApplicationPathParams,
      payload: MailboxesCorrectFilterApplicationRequestJson,
      success: MailboxesCorrectFilterApplication200,
      error: [
        MailboxesCorrectFilterApplication400.pipe(HttpApiSchema.status(400)),
        MailboxesCorrectFilterApplication401.pipe(HttpApiSchema.status(401)),
        MailboxesCorrectFilterApplication403.pipe(HttpApiSchema.status(403)),
        MailboxesCorrectFilterApplication404.pipe(HttpApiSchema.status(404)),
        MailboxesCorrectFilterApplication409.pipe(HttpApiSchema.status(409)),
        MailboxesCorrectFilterApplication422.pipe(HttpApiSchema.status(422)),
        MailboxesCorrectFilterApplication500,
        MailboxesCorrectFilterApplication503.pipe(HttpApiSchema.status(503)),
        MailboxesCorrectFilterApplication504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.correctFilterApplication")
    .annotate(OpenApi.Summary, "Correct a Mail filter")
    .annotate(
      OpenApi.Description,
      "Says \"Not this one\" about one of the filter's applications on a conversation: the sender of the email it ran on (else of the conversation's newest received email) joins the filter's exceptions (unless), so it stops acting on their email, the filter's applications there are marked corrected, and the filter stays off that conversation until the correction is undone. A filter that already leaves the sender out is left as is. Forwards of that conversation's email still waiting for approval are withdrawn. If this filter's keep latest filing is still in force and the reader can restore it, the correction puts the conversation back in their Inbox and records the restoration in the receipt. Repeating the call while the correction stands returns the same receipt.",
    ))();
export const MailboxesUndoFilterCorrectionEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post(
    "mailboxesUndoFilterCorrection",
    "/v1/mailboxes/filters/:filterId/corrections/:correctionId/undo",
    {
      params: MailboxesUndoFilterCorrectionPathParams,
      success: MailboxesUndoFilterCorrection200,
      error: [
        MailboxesUndoFilterCorrection400.pipe(HttpApiSchema.status(400)),
        MailboxesUndoFilterCorrection401.pipe(HttpApiSchema.status(401)),
        MailboxesUndoFilterCorrection403.pipe(HttpApiSchema.status(403)),
        MailboxesUndoFilterCorrection404.pipe(HttpApiSchema.status(404)),
        MailboxesUndoFilterCorrection409.pipe(HttpApiSchema.status(409)),
        MailboxesUndoFilterCorrection422.pipe(HttpApiSchema.status(422)),
        MailboxesUndoFilterCorrection500,
        MailboxesUndoFilterCorrection504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.undoFilterCorrection")
    .annotate(OpenApi.Summary, "Undo a Mail filter correction")
    .annotate(
      OpenApi.Description,
      'Takes back one "Not this one" in a single step: the filter gets back the exceptions it had just before (previousUnless), and the applications the correction marked stop counting as corrected, in listFilterHealth and in what Mail leaves out of filter suggestions, and the filter may act on the conversation again. Fails with a conflict, changing nothing, when the filter was edited after the correction. Undoing it again returns the same receipt. On a filter whose forward is on, only the member signed in to Samva or to the Samva CLI can undo it; email received before then is never forwarded.',
    ))();
export const MailboxesPreviewSavedFilterEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesPreviewSavedFilter", "/v1/mailboxes/filters/:filterId/preview", {
    params: MailboxesPreviewSavedFilterPathParams,
    payload: MailboxesPreviewSavedFilterRequestJson,
    success: MailboxesPreviewSavedFilter200,
    error: [
      MailboxesPreviewSavedFilter400.pipe(HttpApiSchema.status(400)),
      MailboxesPreviewSavedFilter401.pipe(HttpApiSchema.status(401)),
      MailboxesPreviewSavedFilter403.pipe(HttpApiSchema.status(403)),
      MailboxesPreviewSavedFilter404.pipe(HttpApiSchema.status(404)),
      MailboxesPreviewSavedFilter409.pipe(HttpApiSchema.status(409)),
      MailboxesPreviewSavedFilter422.pipe(HttpApiSchema.status(422)),
      MailboxesPreviewSavedFilter500,
      MailboxesPreviewSavedFilter504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.previewSavedFilter")
    .annotate(OpenApi.Summary, "Preview an edit to a Mail filter")
    .annotate(
      OpenApi.Description,
      "Previews the rule as an edit to the saved filter: counts and samples as Preview a Mail filter does, except that conversations the saved filter is held off, by a correction or mail its exception kept, count in protectedCount instead, since applying it changes none of them.",
    ))();
export const MailboxesTurnOnFilterEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesTurnOnFilter", "/v1/mailboxes/filters/:filterId/turn-on", {
    params: MailboxesTurnOnFilterPathParams,
    payload: MailboxesTurnOnFilterRequestJson,
    success: MailboxesTurnOnFilter200,
    error: [
      MailboxesTurnOnFilter400.pipe(HttpApiSchema.status(400)),
      MailboxesTurnOnFilter401.pipe(HttpApiSchema.status(401)),
      MailboxesTurnOnFilter403.pipe(HttpApiSchema.status(403)),
      MailboxesTurnOnFilter404.pipe(HttpApiSchema.status(404)),
      MailboxesTurnOnFilter409.pipe(HttpApiSchema.status(409)),
      MailboxesTurnOnFilter422.pipe(HttpApiSchema.status(422)),
      MailboxesTurnOnFilter500,
      MailboxesTurnOnFilter504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.turnOnFilter")
    .annotate(OpenApi.Summary, "Turn on a trial Mail filter")
    .annotate(
      OpenApi.Description,
      "Makes a trial filter live. With fileCaught, also starts an undoable run that files only the conversations the filter caught during its trial. Calling it again for a live filter changes nothing; with fileCaught it returns the run that filed what the filter caught, starting it if it never started. Only the member can turn a filter on. A filter that forwards is also enabled, and only the member signed in to Samva or to the Samva CLI can turn it on, which records their consent to its forward, again if it was already on; any other credential gets 403 forward_consent_required.",
    ))();
export const MailboxesListBundlesEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListBundles", "/v1/mailboxes/filters/bundles", {
    success: MailboxesListBundles200,
    error: [
      MailboxesListBundles400.pipe(HttpApiSchema.status(400)),
      MailboxesListBundles401.pipe(HttpApiSchema.status(401)),
      MailboxesListBundles403.pipe(HttpApiSchema.status(403)),
      MailboxesListBundles404.pipe(HttpApiSchema.status(404)),
      MailboxesListBundles422.pipe(HttpApiSchema.status(422)),
      MailboxesListBundles500,
      MailboxesListBundles504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listBundles")
    .annotate(OpenApi.Summary, "List Mail bundles")
    .annotate(
      OpenApi.Description,
      "Returns the reader's bundles by name: the conversations their filters put in each since they last opened it, the conversations a bundle filter left in the inbox because its unless matched, the newest member, and a cursor to open it with. A filter's bundle action makes the bundle on its first match. List a bundle's conversations with listThreads or listOrganizationThreads and its id as bundle.",
    ))();
export const MailboxesOpenBundleEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesOpenBundle", "/v1/mailboxes/filters/bundles/:bundleId/open", {
    params: MailboxesOpenBundlePathParams,
    payload: MailboxesOpenBundleRequestJson,
    success: MailboxesOpenBundle200,
    error: [
      MailboxesOpenBundle400.pipe(HttpApiSchema.status(400)),
      MailboxesOpenBundle401.pipe(HttpApiSchema.status(401)),
      MailboxesOpenBundle403.pipe(HttpApiSchema.status(403)),
      MailboxesOpenBundle404.pipe(HttpApiSchema.status(404)),
      MailboxesOpenBundle422.pipe(HttpApiSchema.status(422)),
      MailboxesOpenBundle500,
      MailboxesOpenBundle504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.openBundle")
    .annotate(OpenApi.Summary, "Open a Mail bundle")
    .annotate(
      OpenApi.Description,
      "Marks read what the bundle's listing counted, up to its cursor from listBundles, so its counts start over. The cursor records, per mailbox, the newest member that listing counted; mail that joined the bundle after it stays new. A credential scoped to some mailboxes opens the bundle there only. A cursor from another bundle, or one the listing did not return, is refused. Its conversations stay in it and keep their own state.",
    ))();
export const MailboxesDraftFilterEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesDraftFilter", "/v1/mailboxes/filters/draft", {
    payload: MailboxesDraftFilterRequestJson,
    success: MailboxesDraftFilter200,
    error: [
      MailboxesDraftFilter400.pipe(HttpApiSchema.status(400)),
      MailboxesDraftFilter401.pipe(HttpApiSchema.status(401)),
      MailboxesDraftFilter403.pipe(HttpApiSchema.status(403)),
      MailboxesDraftFilter404.pipe(HttpApiSchema.status(404)),
      MailboxesDraftFilter409.pipe(HttpApiSchema.status(409)),
      MailboxesDraftFilter422.pipe(HttpApiSchema.status(422)),
      MailboxesDraftFilter500,
      MailboxesDraftFilter504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.draftFilter")
    .annotate(OpenApi.Summary, "Draft a Mail filter from a sentence")
    .annotate(
      OpenApi.Description,
      "Uses inbound email from the selected threads to return a draft rule and preview, or asks a clarifying question. Assumptions identify readable threads skipped for lack of usable inbound email. If none can be used, the request returns a validation error. Proposed labels must be resolved to label IDs before saving.",
    ))();
export const MailboxesImportGmailFiltersEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesImportGmailFilters", "/v1/mailboxes/filters/gmail/import", {
    payload: MailboxesImportGmailFiltersRequestJson,
    success: MailboxesImportGmailFilters200,
    error: [
      MailboxesImportGmailFilters400.pipe(HttpApiSchema.status(400)),
      MailboxesImportGmailFilters401.pipe(HttpApiSchema.status(401)),
      MailboxesImportGmailFilters403.pipe(HttpApiSchema.status(403)),
      MailboxesImportGmailFilters404.pipe(HttpApiSchema.status(404)),
      MailboxesImportGmailFilters409.pipe(HttpApiSchema.status(409)),
      MailboxesImportGmailFilters422.pipe(HttpApiSchema.status(422)),
      MailboxesImportGmailFilters500,
      MailboxesImportGmailFilters504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.importGmailFilters")
    .annotate(OpenApi.Summary, "Import Gmail filters")
    .annotate(
      OpenApi.Description,
      "Saves the ready filters of a previewed Gmail export as live arrival filters after the reader's others, creating any Gmail labels the mailbox does not have. A filter that forwards is saved turned off, for the member to turn on. The digest must match the preview of the same export and mailbox. Every Gmail filter is returned as imported or skipped with the reason.",
    ))();
export const MailboxesPreviewGmailFilterImportEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesPreviewGmailFilterImport", "/v1/mailboxes/filters/gmail/preview", {
    payload: MailboxesPreviewGmailFilterImportRequestJson,
    success: MailboxesPreviewGmailFilterImport200,
    error: [
      MailboxesPreviewGmailFilterImport400.pipe(HttpApiSchema.status(400)),
      MailboxesPreviewGmailFilterImport401.pipe(HttpApiSchema.status(401)),
      MailboxesPreviewGmailFilterImport403.pipe(HttpApiSchema.status(403)),
      MailboxesPreviewGmailFilterImport404.pipe(HttpApiSchema.status(404)),
      MailboxesPreviewGmailFilterImport409.pipe(HttpApiSchema.status(409)),
      MailboxesPreviewGmailFilterImport422.pipe(HttpApiSchema.status(422)),
      MailboxesPreviewGmailFilterImport500,
      MailboxesPreviewGmailFilterImport504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.previewGmailFilterImport")
    .annotate(OpenApi.Summary, "Preview a Gmail filter import")
    .annotate(
      OpenApi.Description,
      "Reads a Gmail filter export for one mailbox without saving anything. Every Gmail filter is listed as ready or skipped with the reason, and any of its actions Mail has no equivalent for (importance, categories, never spam) are named. A Gmail forward becomes the filter's forward action. Pass the returned digest to importGmailFilters.",
    ))();
export const MailboxesListFilterHealthEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListFilterHealth", "/v1/mailboxes/filters/health", {
    success: MailboxesListFilterHealth200,
    error: [
      MailboxesListFilterHealth400.pipe(HttpApiSchema.status(400)),
      MailboxesListFilterHealth401.pipe(HttpApiSchema.status(401)),
      MailboxesListFilterHealth403.pipe(HttpApiSchema.status(403)),
      MailboxesListFilterHealth404.pipe(HttpApiSchema.status(404)),
      MailboxesListFilterHealth422.pipe(HttpApiSchema.status(422)),
      MailboxesListFilterHealth500,
      MailboxesListFilterHealth504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listFilterHealth")
    .annotate(OpenApi.Summary, "List Mail filter health")
    .annotate(
      OpenApi.Description,
      "Returns, for each of the reader's filters in order, the conversations it filed on arrival in the last 7 days, when it last matched, the conversations the reader corrected, and the conversations it caught as a trial.",
    ))();
export const MailboxesReorderFiltersEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.put("mailboxesReorderFilters", "/v1/mailboxes/filters/order", {
    payload: MailboxesReorderFiltersRequestJson,
    success: MailboxesReorderFilters200,
    error: [
      MailboxesReorderFilters400.pipe(HttpApiSchema.status(400)),
      MailboxesReorderFilters401.pipe(HttpApiSchema.status(401)),
      MailboxesReorderFilters403.pipe(HttpApiSchema.status(403)),
      MailboxesReorderFilters404.pipe(HttpApiSchema.status(404)),
      MailboxesReorderFilters409.pipe(HttpApiSchema.status(409)),
      MailboxesReorderFilters422.pipe(HttpApiSchema.status(422)),
      MailboxesReorderFilters500,
      MailboxesReorderFilters504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.reorderFilters")
    .annotate(OpenApi.Summary, "Reorder Mail filters")
    .annotate(
      OpenApi.Description,
      "Saves the submitted filters in order and returns their current versions.",
    ))();
export const MailboxesPreviewFilterEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesPreviewFilter", "/v1/mailboxes/filters/preview", {
    payload: MailboxesPreviewFilterRequestJson,
    success: MailboxesPreviewFilter200,
    error: [
      MailboxesPreviewFilter400.pipe(HttpApiSchema.status(400)),
      MailboxesPreviewFilter401.pipe(HttpApiSchema.status(401)),
      MailboxesPreviewFilter403.pipe(HttpApiSchema.status(403)),
      MailboxesPreviewFilter404.pipe(HttpApiSchema.status(404)),
      MailboxesPreviewFilter409.pipe(HttpApiSchema.status(409)),
      MailboxesPreviewFilter422.pipe(HttpApiSchema.status(422)),
      MailboxesPreviewFilter500,
      MailboxesPreviewFilter504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.previewFilter")
    .annotate(OpenApi.Summary, "Preview a Mail filter")
    .annotate(
      OpenApi.Description,
      "Counts the conversations the filter changes for certain, the candidates it may change, and those its unless keeps for certain, and checks the newest 20 candidates at most. A description condition, or a list ID still being read from older mail, leaves a candidate undecided; only sampled conversations are judged. Keep latest examples show how future matches would be grouped within each mailbox.",
    ))();
export const MailboxesGetFilterRunEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesGetFilterRun", "/v1/mailboxes/filters/runs/:runId", {
    params: MailboxesGetFilterRunPathParams,
    success: MailboxesGetFilterRun200,
    error: [
      MailboxesGetFilterRun400.pipe(HttpApiSchema.status(400)),
      MailboxesGetFilterRun401.pipe(HttpApiSchema.status(401)),
      MailboxesGetFilterRun403.pipe(HttpApiSchema.status(403)),
      MailboxesGetFilterRun404.pipe(HttpApiSchema.status(404)),
      MailboxesGetFilterRun422.pipe(HttpApiSchema.status(422)),
      MailboxesGetFilterRun500,
      MailboxesGetFilterRun504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.getFilterRun")
    .annotate(OpenApi.Summary, "Get a Mail filter run")
    .annotate(
      OpenApi.Description,
      "Returns progress and the number of conversations affected by a reader's run.",
    ))();
export const MailboxesUndoFilterRunEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesUndoFilterRun", "/v1/mailboxes/filters/runs/:runId/undo", {
    params: MailboxesUndoFilterRunPathParams,
    success: MailboxesUndoFilterRun202.pipe(HttpApiSchema.status(202)),
    error: [
      MailboxesUndoFilterRun400.pipe(HttpApiSchema.status(400)),
      MailboxesUndoFilterRun401.pipe(HttpApiSchema.status(401)),
      MailboxesUndoFilterRun403.pipe(HttpApiSchema.status(403)),
      MailboxesUndoFilterRun404.pipe(HttpApiSchema.status(404)),
      MailboxesUndoFilterRun409.pipe(HttpApiSchema.status(409)),
      MailboxesUndoFilterRun422.pipe(HttpApiSchema.status(422)),
      MailboxesUndoFilterRun500,
      MailboxesUndoFilterRun504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.undoFilterRun")
    .annotate(OpenApi.Summary, "Undo a Mail filter run")
    .annotate(
      OpenApi.Description,
      "Reverses changes recorded for a completed run and preserves later changes to those conversations. When the run's exception kept conversations from a filter whose forward is on, only the member signed in to Samva or to the Samva CLI can undo it (403 forward_consent_required otherwise); email received before then is never forwarded.",
    ))();
export const MailboxesListFilterSuggestionsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListFilterSuggestions", "/v1/mailboxes/filters/suggestions", {
    query: MailboxesListFilterSuggestionsQuery,
    success: MailboxesListFilterSuggestions200,
    error: [
      MailboxesListFilterSuggestions400.pipe(HttpApiSchema.status(400)),
      MailboxesListFilterSuggestions401.pipe(HttpApiSchema.status(401)),
      MailboxesListFilterSuggestions403.pipe(HttpApiSchema.status(403)),
      MailboxesListFilterSuggestions404.pipe(HttpApiSchema.status(404)),
      MailboxesListFilterSuggestions422.pipe(HttpApiSchema.status(422)),
      MailboxesListFilterSuggestions500,
      MailboxesListFilterSuggestions504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listFilterSuggestions")
    .annotate(OpenApi.Summary, "List Mail filter suggestions")
    .annotate(
      OpenApi.Description,
      "Returns filters Mail suggests to the reader, newest first: pending by default, or accepted or dismissed. Mail learns from what the reader does by hand over the last 30 days and from what agents propose. Listing pending suggestions also starts a fresh read of the reader's habits the first time and after an import finishes; new suggestions appear on a later list.",
    ))();
export const MailboxesProposeFilterEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesProposeFilter", "/v1/mailboxes/filters/suggestions", {
    payload: MailboxesProposeFilterRequestJson,
    success: MailboxesProposeFilter200,
    error: [
      MailboxesProposeFilter400.pipe(HttpApiSchema.status(400)),
      MailboxesProposeFilter401.pipe(HttpApiSchema.status(401)),
      MailboxesProposeFilter403.pipe(HttpApiSchema.status(403)),
      MailboxesProposeFilter404.pipe(HttpApiSchema.status(404)),
      MailboxesProposeFilter409.pipe(HttpApiSchema.status(409)),
      MailboxesProposeFilter422.pipe(HttpApiSchema.status(422)),
      MailboxesProposeFilter500,
      MailboxesProposeFilter504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.proposeFilter")
    .annotate(OpenApi.Summary, "Propose a Mail filter")
    .annotate(
      OpenApi.Description,
      "Suggests a filter to the member instead of saving it. The rule may carry exceptions in unless, and accepting saves them with it; a field the rule does not take is refused. The suggestion waits with the reason until the member accepts it as a trial or dismisses it; agents and restricted keys can propose but not accept. Proposing the same rule again returns the existing suggestion, and a dismissed rule is refused.",
    ))();
export const MailboxesAcceptFilterSuggestionEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post(
    "mailboxesAcceptFilterSuggestion",
    "/v1/mailboxes/filters/suggestions/:suggestionId/accept",
    {
      params: MailboxesAcceptFilterSuggestionPathParams,
      success: MailboxesAcceptFilterSuggestion200,
      error: [
        MailboxesAcceptFilterSuggestion400.pipe(HttpApiSchema.status(400)),
        MailboxesAcceptFilterSuggestion401.pipe(HttpApiSchema.status(401)),
        MailboxesAcceptFilterSuggestion403.pipe(HttpApiSchema.status(403)),
        MailboxesAcceptFilterSuggestion404.pipe(HttpApiSchema.status(404)),
        MailboxesAcceptFilterSuggestion409.pipe(HttpApiSchema.status(409)),
        MailboxesAcceptFilterSuggestion422.pipe(HttpApiSchema.status(422)),
        MailboxesAcceptFilterSuggestion500,
        MailboxesAcceptFilterSuggestion504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.acceptFilterSuggestion")
    .annotate(OpenApi.Summary, "Accept a Mail filter suggestion")
    .annotate(
      OpenApi.Description,
      "Saves the suggestion as a trial filter after the reader's other filters. For three days the trial records what it would do to arriving email and changes nothing; the suggestion's trialEndsAt says when. Turn the filter on to make it live. A suggested forward is saved turned off unless the member signed in to Samva or to the Samva CLI accepts it. Only the member can accept; connected agents and restricted keys cannot.",
    ))();
export const MailboxesDismissFilterSuggestionEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post(
    "mailboxesDismissFilterSuggestion",
    "/v1/mailboxes/filters/suggestions/:suggestionId/dismiss",
    {
      params: MailboxesDismissFilterSuggestionPathParams,
      success: MailboxesDismissFilterSuggestion200,
      error: [
        MailboxesDismissFilterSuggestion400.pipe(HttpApiSchema.status(400)),
        MailboxesDismissFilterSuggestion401.pipe(HttpApiSchema.status(401)),
        MailboxesDismissFilterSuggestion403.pipe(HttpApiSchema.status(403)),
        MailboxesDismissFilterSuggestion404.pipe(HttpApiSchema.status(404)),
        MailboxesDismissFilterSuggestion409.pipe(HttpApiSchema.status(409)),
        MailboxesDismissFilterSuggestion422.pipe(HttpApiSchema.status(422)),
        MailboxesDismissFilterSuggestion500,
        MailboxesDismissFilterSuggestion504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.dismissFilterSuggestion")
    .annotate(OpenApi.Summary, "Dismiss a Mail filter suggestion")
    .annotate(
      OpenApi.Description,
      "Declines a pending suggestion. Mail does not suggest the same pattern again. Only the member can dismiss; connected agents and restricted keys cannot.",
    ))();
export const MailboxesListFollowUpsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListFollowUps", "/v1/mailboxes/follow-ups", {
    query: MailboxesListFollowUpsQuery,
    success: MailboxesListFollowUps200,
    error: [
      MailboxesListFollowUps400.pipe(HttpApiSchema.status(400)),
      MailboxesListFollowUps401.pipe(HttpApiSchema.status(401)),
      MailboxesListFollowUps403.pipe(HttpApiSchema.status(403)),
      MailboxesListFollowUps422.pipe(HttpApiSchema.status(422)),
      MailboxesListFollowUps500,
      MailboxesListFollowUps504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listFollowUps")
    .annotate(OpenApi.Summary, "List your email follow-ups")
    .annotate(
      OpenApi.Description,
      "Lists the caller's own follow-ups in mailboxes they can read, the earliest deadline first. Follow-ups are private to the person who set them, including in a shared mailbox. `awaitingSend` means the email has not been confirmed as sent, so nobody is being waited on. `needsAttention` means the person has something to do, and `reason` says what. Pass `nextCursor` as `cursor` for the next page.",
    ))();
export const MailboxesCreateFollowUpEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesCreateFollowUp", "/v1/mailboxes/follow-ups", {
    headers: MailboxesCreateFollowUpHeaders,
    payload: MailboxesCreateFollowUpRequestJson,
    success: MailboxesCreateFollowUp200,
    error: [
      MailboxesCreateFollowUp400.pipe(HttpApiSchema.status(400)),
      MailboxesCreateFollowUp401.pipe(HttpApiSchema.status(401)),
      MailboxesCreateFollowUp403.pipe(HttpApiSchema.status(403)),
      MailboxesCreateFollowUp404.pipe(HttpApiSchema.status(404)),
      MailboxesCreateFollowUp409.pipe(HttpApiSchema.status(409)),
      MailboxesCreateFollowUp422.pipe(HttpApiSchema.status(422)),
      MailboxesCreateFollowUp500,
      MailboxesCreateFollowUp504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.createFollowUp")
    .annotate(OpenApi.Summary, "Follow up on an email or a decision")
    .annotate(
      OpenApi.Description,
      "Watches the sent email in `messageId` for a reply until `due`. A reply follow-up requires both. Samva keeps checking after the app that asked for it closes or disconnects, for as long as the person can read the mailbox. A reply from someone expected closes it. Automatic replies, bounces and other people never do. A question, or a reply Samva cannot rely on, asks the person to look. With no reply by the deadline it needs attention once. It never sends, moves or answers mail or marks it read, and nobody else in the workspace sees it. `from` defaults to the outside people the email was addressed to. A conversation that already has a reply returns 409 unless `after` names the last message the person had seen. With a `decision` condition it follows a named case instead, across every conversation the mailbox receives, until `due`: 30 days by default, at most 180, never renewed. `messageId` is then any email in the conversation the case started from, and optional when `references` or `recipient` names the case. `remind` is an earlier nudge if nothing was decided by then, and following continues. Creating one lets Samva's AI read matching mail: only email from the parties named in `from` that also names the case, arrives at its address or belongs to the conversation in `messageId`, and only its text, never its attachments. There is no extra charge. Samva checks up to 30 emails for a case and 300 for an organization in 24 hours, and `coverage.gap` says when a limit or an outage holds a check back. A receipt never alerts. A request for information, a decision, or an email only a person can judge does, once. Samva points at the email and does not act on it. A case that would match everything a sender writes returns 422 and says what would tell it apart.",
    ))();
export const MailboxesGetFollowUpEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesGetFollowUp", "/v1/mailboxes/follow-ups/:followUpId", {
    params: MailboxesGetFollowUpPathParams,
    success: MailboxesGetFollowUp200,
    error: [
      MailboxesGetFollowUp400.pipe(HttpApiSchema.status(400)),
      MailboxesGetFollowUp401.pipe(HttpApiSchema.status(401)),
      MailboxesGetFollowUp403.pipe(HttpApiSchema.status(403)),
      MailboxesGetFollowUp404.pipe(HttpApiSchema.status(404)),
      MailboxesGetFollowUp422.pipe(HttpApiSchema.status(422)),
      MailboxesGetFollowUp500,
      MailboxesGetFollowUp504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.getFollowUp")
    .annotate(OpenApi.Summary, "Get an email follow-up")
    .annotate(
      OpenApi.Description,
      "Returns one of the caller's own follow-ups with the history that explains where it stands, and whether a push notification would reach them at the deadline.",
    ))();
export const MailboxesUpdateFollowUpEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.patch("mailboxesUpdateFollowUp", "/v1/mailboxes/follow-ups/:followUpId", {
    params: MailboxesUpdateFollowUpPathParams,
    payload: MailboxesUpdateFollowUpRequestJson,
    success: MailboxesUpdateFollowUp200,
    error: [
      MailboxesUpdateFollowUp400.pipe(HttpApiSchema.status(400)),
      MailboxesUpdateFollowUp401.pipe(HttpApiSchema.status(401)),
      MailboxesUpdateFollowUp403.pipe(HttpApiSchema.status(403)),
      MailboxesUpdateFollowUp404.pipe(HttpApiSchema.status(404)),
      MailboxesUpdateFollowUp409.pipe(HttpApiSchema.status(409)),
      MailboxesUpdateFollowUp422.pipe(HttpApiSchema.status(422)),
      MailboxesUpdateFollowUp500,
      MailboxesUpdateFollowUp504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.updateFollowUp")
    .annotate(OpenApi.Summary, "Change, finish or stop an email follow-up")
    .annotate(
      OpenApi.Description,
      "Changes the deadline, whose reply counts or the case being followed, marks it `done`, stops it, or opens it again. Opening a decision Samva found sets that email aside and goes on following. `expectedRevision` is the revision the change was made against. A follow-up that moved on since returns 409 with code `stale_revision`. Finishing or stopping one that is already closed returns it unchanged.",
    ))();
export const MailboxesListIdentitiesEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListIdentities", "/v1/mailboxes/identities", {
    query: MailboxesListIdentitiesQuery,
    success: MailboxesListIdentities200,
    error: [
      MailboxesListIdentities400.pipe(HttpApiSchema.status(400)),
      MailboxesListIdentities401.pipe(HttpApiSchema.status(401)),
      MailboxesListIdentities403.pipe(HttpApiSchema.status(403)),
      MailboxesListIdentities422.pipe(HttpApiSchema.status(422)),
      MailboxesListIdentities500,
      MailboxesListIdentities504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listIdentities")
    .annotate(OpenApi.Summary, "Find mailboxes by address")
    .annotate(
      OpenApi.Description,
      "Returns the mailboxes the caller can see with every address each one receives at and what the caller may do there, newest first. Pass `address` to find the mailbox behind an exact address, including an alias. Repeat it to look up several. An address with no match is not in the caller's reach: it may not exist in this organization, or its mailbox is not shared with them. A phone number can match more than one mailbox. Pass `nextCursor` back as `cursor` for the next page.",
    ))();
export const MailboxesGetNeedsYouEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesGetNeedsYou", "/v1/mailboxes/needs-you", {
    query: MailboxesGetNeedsYouQuery,
    success: MailboxesGetNeedsYou200,
    error: [
      MailboxesGetNeedsYou400.pipe(HttpApiSchema.status(400)),
      MailboxesGetNeedsYou401.pipe(HttpApiSchema.status(401)),
      MailboxesGetNeedsYou403.pipe(HttpApiSchema.status(403)),
      MailboxesGetNeedsYou422.pipe(HttpApiSchema.status(422)),
      MailboxesGetNeedsYou500,
      MailboxesGetNeedsYou504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.getNeedsYou")
    .annotate(OpenApi.Summary, "List mailbox decisions awaiting you")
    .annotate(
      OpenApi.Description,
      "Returns held actions this caller can approve across their visible mailboxes, newest first. Counts cover all actionable items across pages. The queue excludes the caller’s own proposals. Read Spam through the thread list and use the held-mail endpoint for malware metadata.",
    ))();
export const MailboxesListSplitsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListSplits", "/v1/mailboxes/splits", {
    success: MailboxesListSplits200,
    error: [
      MailboxesListSplits400.pipe(HttpApiSchema.status(400)),
      MailboxesListSplits401.pipe(HttpApiSchema.status(401)),
      MailboxesListSplits403.pipe(HttpApiSchema.status(403)),
      MailboxesListSplits422.pipe(HttpApiSchema.status(422)),
      MailboxesListSplits500,
      MailboxesListSplits504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listSplits")
    .annotate(OpenApi.Summary, "List Mail splits")
    .annotate(
      OpenApi.Description,
      "Returns the signed-in reader’s saved filters in sidebar order. Splits are private to this user and organization. Requires a person signed in through Mail or the CLI.",
    ))();
export const MailboxesCreateSplitEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("mailboxesCreateSplit", "/v1/mailboxes/splits", {
    payload: MailboxesCreateSplitRequestJson,
    success: MailboxesCreateSplit200,
    error: [
      MailboxesCreateSplit400.pipe(HttpApiSchema.status(400)),
      MailboxesCreateSplit401.pipe(HttpApiSchema.status(401)),
      MailboxesCreateSplit403.pipe(HttpApiSchema.status(403)),
      MailboxesCreateSplit404.pipe(HttpApiSchema.status(404)),
      MailboxesCreateSplit422.pipe(HttpApiSchema.status(422)),
      MailboxesCreateSplit500,
      MailboxesCreateSplit504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.createSplit")
    .annotate(OpenApi.Summary, "Create a Mail split")
    .annotate(
      OpenApi.Description,
      "Saves a named query, recipient address, or VIP sender list for the signed-in reader. Requires a person signed in through Mail or the CLI.",
    ))();
export const MailboxesUpdateSplitEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.put("mailboxesUpdateSplit", "/v1/mailboxes/splits/:splitId", {
    params: MailboxesUpdateSplitPathParams,
    payload: MailboxesUpdateSplitRequestJson,
    success: MailboxesUpdateSplit200,
    error: [
      MailboxesUpdateSplit400.pipe(HttpApiSchema.status(400)),
      MailboxesUpdateSplit401.pipe(HttpApiSchema.status(401)),
      MailboxesUpdateSplit403.pipe(HttpApiSchema.status(403)),
      MailboxesUpdateSplit404.pipe(HttpApiSchema.status(404)),
      MailboxesUpdateSplit422.pipe(HttpApiSchema.status(422)),
      MailboxesUpdateSplit500,
      MailboxesUpdateSplit504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.updateSplit")
    .annotate(OpenApi.Summary, "Update a Mail split")
    .annotate(
      OpenApi.Description,
      "Replaces the name, filter, mailbox scope and sidebar position of a split owned by the signed-in reader. Requires a person signed in through Mail or the CLI.",
    ))();
export const MailboxesDeleteSplitEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.delete("mailboxesDeleteSplit", "/v1/mailboxes/splits/:splitId", {
    params: MailboxesDeleteSplitPathParams,
    success: MailboxesDeleteSplit200,
    error: [
      MailboxesDeleteSplit400.pipe(HttpApiSchema.status(400)),
      MailboxesDeleteSplit401.pipe(HttpApiSchema.status(401)),
      MailboxesDeleteSplit403.pipe(HttpApiSchema.status(403)),
      MailboxesDeleteSplit404.pipe(HttpApiSchema.status(404)),
      MailboxesDeleteSplit422.pipe(HttpApiSchema.status(422)),
      MailboxesDeleteSplit500,
      MailboxesDeleteSplit504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.deleteSplit")
    .annotate(OpenApi.Summary, "Delete a Mail split")
    .annotate(
      OpenApi.Description,
      "Deletes the signed-in reader’s saved split and returns it. Requires a person signed in through Mail or the CLI.",
    ))();
export const MailboxesCountSplitsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesCountSplits", "/v1/mailboxes/splits/counts", {
    query: MailboxesCountSplitsQuery,
    success: MailboxesCountSplits200,
    error: [
      MailboxesCountSplits400.pipe(HttpApiSchema.status(400)),
      MailboxesCountSplits401.pipe(HttpApiSchema.status(401)),
      MailboxesCountSplits403.pipe(HttpApiSchema.status(403)),
      MailboxesCountSplits422.pipe(HttpApiSchema.status(422)),
      MailboxesCountSplits500,
      MailboxesCountSplits504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.countSplits")
    .annotate(OpenApi.Summary, "Count unread Mail split threads")
    .annotate(
      OpenApi.Description,
      "Returns each saved split’s unread actionable Inbox threads: not Done, not snoozed, and not Closed in shared mailboxes. Query splits use bounded search results; capped is true when search reaches its candidate limit, so unread is a lower bound. Requires a person signed in through Mail or the CLI.",
    ))();
export const MailboxesListOrganizationThreadsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListOrganizationThreads", "/v1/mailboxes/threads", {
    query: MailboxesListOrganizationThreadsQuery,
    success: MailboxesListOrganizationThreads200,
    error: [
      MailboxesListOrganizationThreads400.pipe(HttpApiSchema.status(400)),
      MailboxesListOrganizationThreads401.pipe(HttpApiSchema.status(401)),
      MailboxesListOrganizationThreads403.pipe(HttpApiSchema.status(403)),
      MailboxesListOrganizationThreads404.pipe(HttpApiSchema.status(404)),
      MailboxesListOrganizationThreads422.pipe(HttpApiSchema.status(422)),
      MailboxesListOrganizationThreads500,
      MailboxesListOrganizationThreads504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listOrganizationThreads")
    .annotate(OpenApi.Summary, "List threads across your mailboxes")
    .annotate(
      OpenApi.Description,
      "Find email and receipts across readable mailboxes with `q`, including imported history. Lists only threads in mailboxes the caller can read. Search ranks up to 100 threads and skips attachment contents. Spam requires an explicit folder filter. Set `includeReplyEvidence=true` to see whose turn each email and WhatsApp thread is, who wrote the last outbound message and, in `pendingReply`, whether a reply is already waiting for approval, being sent or unconfirmed. A thread needs your reply when `replyEvidence.waitingOn` is `us` and `pendingReply` is absent. Review ambiguous and automatic mail before acting. For email, the evidence includes the version a guarded follow-up needs. With `q`, semantic and keyword search returns the best-matching threads in relevance order across cursor pages. Without `q`, threads use newest activity first. Use `snoozed=true&order=wake` for earliest wake first, with ascending thread ID for ties. Repeat mailboxId to narrow the scope; kind selects personal or shared mailboxes. conversation selects the threads of one conversation (the conversationId a thread reports), one per readable mailbox it reached. state=active excludes what the caller finished; state=done selects the caller's Done, closed shared threads, and personal-mailbox threads in the archived folder, without duplicates. Set `includeCoverage=true` to see which mailboxes the list covered: requested mailboxes the caller cannot read are otherwise left out silently. Other filters and cursor pagination match the per-mailbox list.",
    ))();
export const MailboxesBatchGetThreadsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesBatchGetThreads", "/v1/mailboxes/threads/batch", {
    query: MailboxesBatchGetThreadsQuery,
    success: MailboxesBatchGetThreads200,
    error: [
      MailboxesBatchGetThreads400.pipe(HttpApiSchema.status(400)),
      MailboxesBatchGetThreads401.pipe(HttpApiSchema.status(401)),
      MailboxesBatchGetThreads403.pipe(HttpApiSchema.status(403)),
      MailboxesBatchGetThreads422.pipe(HttpApiSchema.status(422)),
      MailboxesBatchGetThreads500,
      MailboxesBatchGetThreads504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.batchGetThreads")
    .annotate(OpenApi.Summary, "Read several threads")
    .annotate(
      OpenApi.Description,
      "Reads up to 10 threads from any mailboxes in one call, each with its newest messages as bounded plain text, whose turn it is and any reply already waiting. Items come back in the order you asked for them. A thread that does not exist or that the caller cannot read comes back as `notFound` without failing the others. Reading changes nothing: threads stay unread. Use `GET .../threads/{threadId}/content` for HTML bodies and older messages.",
    ))();
export const MailboxesListWaitingEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("mailboxesListWaiting", "/v1/mailboxes/waiting", {
    query: MailboxesListWaitingQuery,
    success: MailboxesListWaiting200,
    error: [
      MailboxesListWaiting400.pipe(HttpApiSchema.status(400)),
      MailboxesListWaiting401.pipe(HttpApiSchema.status(401)),
      MailboxesListWaiting403.pipe(HttpApiSchema.status(403)),
      MailboxesListWaiting422.pipe(HttpApiSchema.status(422)),
      MailboxesListWaiting500,
      MailboxesListWaiting504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "mailboxes.listWaiting")
    .annotate(OpenApi.Summary, "See who you owe a reply and who owes you one")
    .annotate(
      OpenApi.Description,
      'Answers "what do I owe?" with `on=me` and "who owes me?" with `on=them`, for the caller alone. `followUps` holds what they asked Samva to follow. One whose date passed with no reply or decision is still owed to them, so it is under `on=them`. `items` holds suggestions from email in mailboxes they can read, the newest activity first, each with the `basis` it rests on. A suggestion sets no deadline and notifies nobody. Each page checks up to `limit` active conversations and returns those that match, so a page can be empty while `nextCursor` still leads to more. Conversations the caller finished or snoozed are left out. Use `coverage` to say which mailboxes, dates and conversations were checked, and what could not be.',
    ))();
