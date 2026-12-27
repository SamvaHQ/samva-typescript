// Auto-generated from OpenAPI; do not edit.

import type * as EffectBrand from "effect/Brand";
import { HttpApiEndpoint, HttpApiSchema, OpenApi } from "effect/http-api";
import * as Schema from "effect/Schema";

import {
  ApiKeySecurityMiddleware,
  BillingProviderError,
  BrandAddressRequiredError,
  CampaignAudienceEstimate,
  CampaignFooterRequiredError,
  CampaignId,
  ConflictError,
  ContactGroupId,
  ExternalServiceError,
  FlagDisabledError,
  ForbiddenError,
  FromAddressRequiredError,
  GatewayTimeoutError,
  InternalError,
  JsonObject,
  MalformedRequestError,
  NamespaceId,
  OrganizationId,
  PaymentRequiredError,
  PolicyDecisionId,
  PolicyEffect,
  ResourceNotFoundError,
  SenderNotReadyError,
  ServiceUnavailableError,
  TemplateId,
  TemplateSourceError,
  TopicId,
  UnauthorizedError,
  UserId,
  ValidationError,
  WhatsAppServiceWindowClosedError,
} from "./shared";

export type ApprovalRequestId = string & EffectBrand.Brand<"ApprovalRequestId">;
export const ApprovalRequestId = /* @__PURE__ */ (() =>
  Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^apr_[0-9a-hjkmnp-tv-z]{16,24}$", "u")).annotate({
      expected: "a string matching the RegExp ^apr_[0-9a-hjkmnp-tv-z]{16,24}$",
      identifier: "ApprovalRequestId",
    }),
  ).pipe(Schema.brand("ApprovalRequestId")))();
export type PolicyConnectionId = string;
export const PolicyConnectionId = /* @__PURE__ */ (() =>
  Schema.String.annotate({
    description: "Opaque OAuth connection ID. Pass it unchanged to the connection policy endpoint.",
  }).check(
    Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]+$", "u")).annotate({
      expected: "a string matching the RegExp ^[A-Za-z0-9_-]+$",
      identifier: "PolicyConnectionId",
    }),
  ))();
export type ApprovalReviewPlaceholders = globalThis.ReadonlyArray<string>;
export const ApprovalReviewPlaceholders = /* @__PURE__ */ (() =>
  Schema.Array(Schema.String).annotate({
    description:
      "Contact fields the message needs and nothing in the request supplies. Each appears in the message as its name in square brackets and is filled in for every recipient.",
    identifier: "ApprovalReviewPlaceholders",
  }))();
export type ApprovalReviewProblem = string | null;
export const ApprovalReviewProblem = /* @__PURE__ */ (() =>
  Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      "Why the body can't be shown without a recipient, when it can't. The rest of the review still holds.",
    identifier: "ApprovalReviewProblem",
  }))();
export type ApprovalReviewMailboxEmail = {
  readonly channel: "email";
  readonly from: { readonly email: string; readonly name: string | null };
  readonly to: globalThis.ReadonlyArray<string>;
  readonly cc: globalThis.ReadonlyArray<string>;
  readonly bcc: globalThis.ReadonlyArray<string>;
  readonly replyTo: globalThis.ReadonlyArray<string>;
  readonly subject: string;
  readonly html: string | null;
  readonly text: string | null;
  readonly attachments: globalThis.ReadonlyArray<{
    readonly filename: string;
    readonly contentType: string;
    readonly size: number;
  }>;
  readonly earlierEmail: { readonly kind: "quoted" | "forwarded"; readonly shown: boolean } | null;
};
export const ApprovalReviewMailboxEmail = /* @__PURE__ */ (() =>
  Schema.Struct({
    channel: Schema.Literal("email"),
    from: Schema.Struct({ email: Schema.String, name: Schema.Union([Schema.String, Schema.Null]) }),
    to: Schema.Array(Schema.String),
    cc: Schema.Array(Schema.String),
    bcc: Schema.Array(Schema.String),
    replyTo: Schema.Array(Schema.String),
    subject: Schema.String,
    html: Schema.Union([Schema.String, Schema.Null]),
    text: Schema.Union([Schema.String, Schema.Null]),
    attachments: Schema.Array(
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
      }),
    ),
    earlierEmail: Schema.Union([
      Schema.Struct({
        kind: Schema.Union([Schema.Literal("quoted"), Schema.Literal("forwarded")]),
        shown: Schema.Boolean,
      }),
      Schema.Null,
    ]).annotate({
      description:
        "The earlier email the message quotes or forwards, if any. When `shown` is false, you can't open its mailbox, so `html` and `text` leave it out. It is still sent.",
    }),
  }).annotate({ identifier: "ApprovalReviewMailboxEmail" }))();
export type ApprovalCall = { readonly toolName: string; readonly arguments: JsonObject };
export const ApprovalCall = /* @__PURE__ */ (() =>
  Schema.Struct({
    toolName: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({ expected: "a string with at most 128 code points" }),
      )
      .check(
        Schema.isMaxLength(128).annotate({ expected: "a value with a length of at most 128" }),
      ),
    arguments: JsonObject,
  }).annotate({ identifier: "ApprovalCall" }))();
export type ApprovalRequestCall = {
  readonly toolName: string;
  readonly arguments: JsonObject;
  readonly operation?: {
    readonly id: string;
    readonly summary?: string;
    readonly effect: PolicyEffect;
  };
};
export const ApprovalRequestCall = /* @__PURE__ */ (() =>
  Schema.Struct({
    toolName: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({ expected: "a string with at most 128 code points" }),
      )
      .check(
        Schema.isMaxLength(128).annotate({ expected: "a value with a length of at most 128" }),
      ),
    arguments: JsonObject,
    operation: Schema.optionalKey(
      Schema.Struct({
        id: Schema.String,
        summary: Schema.optionalKey(Schema.String),
        effect: PolicyEffect,
      }).annotate({
        description: "The public API operation behind this tool call, when available.",
      }),
    ),
  }).annotate({ identifier: "ApprovalRequestCall" }))();
export type ApprovalReviewTemplate = { readonly id: TemplateId; readonly name: string };
export const ApprovalReviewTemplate = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId, name: Schema.String }).annotate({
    identifier: "ApprovalReviewTemplate",
  }))();
export type ApprovalOutcome =
  | { readonly kind: "completed"; readonly recovery: string }
  | {
      readonly kind: "approval_required";
      readonly approvalUrl: string;
      readonly connectionId: PolicyConnectionId;
      readonly approvers: globalThis.ReadonlyArray<"owner" | "admin">;
      readonly recovery: string;
    }
  | { readonly kind: "denied"; readonly reason: string; readonly recovery: string }
  | {
      readonly kind: "unavailable";
      readonly reason: "expired" | "answered" | "ended" | "context_changed";
      readonly recovery: string;
    }
  | { readonly kind: "failed"; readonly partial: boolean; readonly recovery: string };
export const ApprovalOutcome = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Struct({ kind: Schema.Literal("completed"), recovery: Schema.String }),
    Schema.Struct({
      kind: Schema.Literal("approval_required"),
      approvalUrl: Schema.String,
      connectionId: PolicyConnectionId,
      approvers: Schema.Array(Schema.Union([Schema.Literal("owner"), Schema.Literal("admin")])),
      recovery: Schema.String,
    }),
    Schema.Struct({
      kind: Schema.Literal("denied"),
      reason: Schema.String,
      recovery: Schema.String,
    }),
    Schema.Struct({
      kind: Schema.Literal("unavailable"),
      reason: Schema.Union([
        Schema.Literal("expired"),
        Schema.Literal("answered"),
        Schema.Literal("ended"),
        Schema.Literal("context_changed"),
      ]),
      recovery: Schema.String,
    }),
    Schema.Struct({
      kind: Schema.Literal("failed"),
      partial: Schema.Boolean,
      recovery: Schema.String,
    }),
  ]).annotate({ identifier: "ApprovalOutcome" }))();
export type ApprovalReviewEmail = {
  readonly channel: "email";
  readonly from: { readonly email: string; readonly name: string | null };
  readonly replyTo: globalThis.ReadonlyArray<string>;
  readonly subject: string | null;
  readonly preheader: string | null;
  readonly html: string | null;
  readonly text: string | null;
  readonly attachments: globalThis.ReadonlyArray<string>;
  readonly template: ApprovalReviewTemplate | null;
  readonly issue: string | null;
  readonly placeholders: ApprovalReviewPlaceholders;
  readonly contactOverrides: globalThis.ReadonlyArray<string>;
  readonly problem: ApprovalReviewProblem;
};
export const ApprovalReviewEmail = /* @__PURE__ */ (() =>
  Schema.Struct({
    channel: Schema.Literal("email"),
    from: Schema.Struct({ email: Schema.String, name: Schema.Union([Schema.String, Schema.Null]) }),
    replyTo: Schema.Array(Schema.String),
    subject: Schema.Union([Schema.String, Schema.Null]),
    preheader: Schema.Union([Schema.String, Schema.Null]),
    html: Schema.Union([Schema.String, Schema.Null]),
    text: Schema.Union([Schema.String, Schema.Null]),
    attachments: Schema.Array(Schema.String).annotate({ description: "Attachment file names." }),
    template: Schema.Union([ApprovalReviewTemplate, Schema.Null]),
    issue: Schema.Union([Schema.String, Schema.Null]),
    placeholders: ApprovalReviewPlaceholders,
    contactOverrides: Schema.Array(Schema.String).annotate({
      description:
        "Contact fields that change the message for the contacts that have them. The message shows what every other contact gets.",
    }),
    problem: ApprovalReviewProblem,
  }).annotate({ identifier: "ApprovalReviewEmail" }))();
export type ApprovalReviewText = {
  readonly channel: "whatsapp" | "sms";
  readonly from: string | null;
  readonly text: string | null;
  readonly buttons: globalThis.ReadonlyArray<{
    readonly text: string;
    readonly value: string | null;
  }>;
  readonly template: ApprovalReviewTemplate | null;
  readonly placeholders: ApprovalReviewPlaceholders;
  readonly problem: ApprovalReviewProblem;
};
export const ApprovalReviewText = /* @__PURE__ */ (() =>
  Schema.Struct({
    channel: Schema.Union([Schema.Literal("whatsapp"), Schema.Literal("sms")]),
    from: Schema.Union([Schema.String, Schema.Null]),
    text: Schema.Union([Schema.String, Schema.Null]),
    buttons: Schema.Array(
      Schema.Struct({ text: Schema.String, value: Schema.Union([Schema.String, Schema.Null]) }),
    ),
    template: Schema.Union([ApprovalReviewTemplate, Schema.Null]),
    placeholders: ApprovalReviewPlaceholders,
    problem: ApprovalReviewProblem,
  }).annotate({ identifier: "ApprovalReviewText" }))();
export type ApprovalReviewMailboxText = {
  readonly channel: "whatsapp" | "sms";
  readonly from: string;
  readonly to: string;
  readonly text: string;
  readonly buttons: globalThis.ReadonlyArray<{
    readonly text: string;
    readonly value: string | null;
  }>;
  readonly template: ApprovalReviewTemplate | null;
};
export const ApprovalReviewMailboxText = /* @__PURE__ */ (() =>
  Schema.Struct({
    channel: Schema.Union([Schema.Literal("whatsapp"), Schema.Literal("sms")]),
    from: Schema.String,
    to: Schema.String,
    text: Schema.String,
    buttons: Schema.Array(
      Schema.Struct({ text: Schema.String, value: Schema.Union([Schema.String, Schema.Null]) }),
    ),
    template: Schema.Union([ApprovalReviewTemplate, Schema.Null]),
  }).annotate({ identifier: "ApprovalReviewMailboxText" }))();
export type ApprovalRequest = {
  readonly id: ApprovalRequestId;
  readonly organizationId: OrganizationId;
  readonly namespaceId: NamespaceId | null;
  readonly clientId: string;
  readonly connectionId: PolicyConnectionId;
  readonly requestedBy: UserId;
  readonly intent: string;
  readonly calls: globalThis.ReadonlyArray<ApprovalRequestCall>;
  readonly status: "pending" | "executing" | "executed" | "rejected" | "failed" | "expired";
  readonly outcome: ApprovalOutcome;
  readonly expiresAt: string;
  readonly createdAt: string;
  readonly decidedAt: string | null;
  readonly decidedBy: UserId | null;
  readonly reason: string | null;
  readonly results: globalThis.ReadonlyArray<Schema.Json> | null;
  readonly error: string | null;
  readonly approvalUrl: string;
};
export const ApprovalRequest = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: ApprovalRequestId,
    organizationId: OrganizationId,
    namespaceId: Schema.Union([NamespaceId, Schema.Null]),
    clientId: Schema.String,
    connectionId: PolicyConnectionId,
    requestedBy: UserId,
    intent: Schema.String,
    calls: Schema.Array(ApprovalRequestCall)
      .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
      .check(Schema.isMaxLength(20).annotate({ expected: "a value with a length of at most 20" })),
    status: Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("executing"),
      Schema.Literal("executed"),
      Schema.Literal("rejected"),
      Schema.Literal("failed"),
      Schema.Literal("expired"),
    ]),
    outcome: ApprovalOutcome,
    expiresAt: Schema.String,
    createdAt: Schema.String,
    decidedAt: Schema.Union([Schema.String, Schema.Null]),
    decidedBy: Schema.Union([UserId, Schema.Null]),
    reason: Schema.Union([Schema.String, Schema.Null]),
    results: Schema.Union([
      Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
      Schema.Null,
    ]),
    error: Schema.Union([Schema.String, Schema.Null]),
    approvalUrl: Schema.String,
  }).annotate({ identifier: "ApprovalRequest" }))();
export type ApprovalConnectionResult = {
  readonly items: globalThis.ReadonlyArray<{
    readonly id: ApprovalRequestId;
    readonly outcome: ApprovalOutcome;
    readonly calls?: globalThis.ReadonlyArray<ApprovalRequestCall>;
  }>;
};
export const ApprovalConnectionResult = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(
      Schema.Struct({
        id: ApprovalRequestId,
        outcome: ApprovalOutcome,
        calls: Schema.optionalKey(
          Schema.Array(ApprovalRequestCall)
            .check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
            .check(
              Schema.isMaxLength(20).annotate({ expected: "a value with a length of at most 20" }),
            ),
        ),
      }),
    ),
  }).annotate({ identifier: "ApprovalConnectionResult" }))();
export type ApprovalReviewTopicAudience = {
  readonly kind: "topic";
  readonly topic: { readonly id: TopicId; readonly name: string };
  readonly everyone: boolean;
  readonly groups: globalThis.ReadonlyArray<{
    readonly id: ContactGroupId;
    readonly name: string | null;
  }>;
  readonly includeTags: globalThis.ReadonlyArray<string>;
  readonly excludeTags: globalThis.ReadonlyArray<string>;
  readonly contacts: number;
  readonly estimate: CampaignAudienceEstimate | null;
};
export const ApprovalReviewTopicAudience = /* @__PURE__ */ (() =>
  Schema.Struct({
    kind: Schema.Literal("topic"),
    topic: Schema.Struct({ id: TopicId, name: Schema.String }),
    everyone: Schema.Boolean,
    groups: Schema.Array(
      Schema.Struct({ id: ContactGroupId, name: Schema.Union([Schema.String, Schema.Null]) }),
    ),
    includeTags: Schema.Array(Schema.String),
    excludeTags: Schema.Array(Schema.String),
    contacts: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    estimate: Schema.Union([CampaignAudienceEstimate, Schema.Null]),
  }).annotate({ identifier: "ApprovalReviewTopicAudience" }))();
export type ApprovalReviewServiceAudience = {
  readonly kind: "service";
  readonly revision: string;
  readonly inputs: number;
  readonly destinations: number;
  readonly duplicates: number;
  readonly invalid: number;
  readonly pilotSize: number | null;
  readonly writesContacts: boolean;
  readonly estimate: CampaignAudienceEstimate | null;
};
export const ApprovalReviewServiceAudience = /* @__PURE__ */ (() =>
  Schema.Struct({
    kind: Schema.Literal("service"),
    revision: Schema.String,
    inputs: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    destinations: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    duplicates: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    invalid: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    pilotSize: Schema.Union([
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
    writesContacts: Schema.Boolean,
    estimate: Schema.Union([CampaignAudienceEstimate, Schema.Null]),
  }).annotate({ identifier: "ApprovalReviewServiceAudience" }))();
export type ApprovalReviewMailboxMessage = {
  readonly kind: "mailbox_message";
  readonly callIndex: number;
  readonly action: "draft" | "reply" | "forward";
  readonly message: ApprovalReviewMailboxEmail | ApprovalReviewMailboxText;
  readonly mailboxReadable: boolean;
  readonly answeredAt: string | null;
};
export const ApprovalReviewMailboxMessage = /* @__PURE__ */ (() =>
  Schema.Struct({
    kind: Schema.Literal("mailbox_message"),
    callIndex: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    action: Schema.Union([
      Schema.Literal("draft"),
      Schema.Literal("reply"),
      Schema.Literal("forward"),
    ]),
    message: Schema.Union([ApprovalReviewMailboxEmail, ApprovalReviewMailboxText]),
    mailboxReadable: Schema.Boolean.annotate({
      description:
        "Whether you can open the mailbox this sends from. When false, the review shows only the message.",
    }),
    answeredAt: Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        "When someone last answered the conversation after this request was made. Null when nobody has, and always null when `mailboxReadable` is false.",
    }),
  }).annotate({ identifier: "ApprovalReviewMailboxMessage" }))();
export type ApprovalProposal =
  | { readonly kind: "allow"; readonly decisionIds: globalThis.ReadonlyArray<PolicyDecisionId> }
  | { readonly kind: "hold"; readonly request: ApprovalRequest }
  | {
      readonly kind: "refuse";
      readonly outcome: {
        readonly kind: "denied";
        readonly reason: string;
        readonly recovery: string;
      };
    };
export const ApprovalProposal = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Struct({ kind: Schema.Literal("allow"), decisionIds: Schema.Array(PolicyDecisionId) }),
    Schema.Struct({ kind: Schema.Literal("hold"), request: ApprovalRequest }),
    Schema.Struct({
      kind: Schema.Literal("refuse"),
      outcome: Schema.Struct({
        kind: Schema.Literal("denied"),
        reason: Schema.String,
        recovery: Schema.String,
      }),
    }),
  ]).annotate({ identifier: "ApprovalProposal" }))();
export type ApprovalReviewAudience = ApprovalReviewTopicAudience | ApprovalReviewServiceAudience;
export const ApprovalReviewAudience = /* @__PURE__ */ (() =>
  Schema.Union([ApprovalReviewTopicAudience, ApprovalReviewServiceAudience]).annotate({
    identifier: "ApprovalReviewAudience",
  }))();
export type ApprovalReviewCampaign = {
  readonly kind: "campaign";
  readonly callIndex: number;
  readonly campaign: { readonly id: CampaignId; readonly name: string };
  readonly startsAt: string | null;
  readonly message: ApprovalReviewEmail | ApprovalReviewText;
  readonly audience: ApprovalReviewAudience;
};
export const ApprovalReviewCampaign = /* @__PURE__ */ (() =>
  Schema.Struct({
    kind: Schema.Literal("campaign"),
    callIndex: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    campaign: Schema.Struct({ id: CampaignId, name: Schema.String }),
    startsAt: Schema.Union([Schema.String, Schema.Null]),
    message: Schema.Union([ApprovalReviewEmail, ApprovalReviewText]),
    audience: ApprovalReviewAudience,
  }).annotate({ identifier: "ApprovalReviewCampaign" }))();
export type ApprovalReviewItem = ApprovalReviewCampaign | ApprovalReviewMailboxMessage;
export const ApprovalReviewItem = /* @__PURE__ */ (() =>
  Schema.Union([ApprovalReviewCampaign, ApprovalReviewMailboxMessage]).annotate({
    identifier: "ApprovalReviewItem",
  }))();
export type ApprovalReview = {
  readonly digest: string;
  readonly items: globalThis.ReadonlyArray<ApprovalReviewItem>;
};
export const ApprovalReview = /* @__PURE__ */ (() =>
  Schema.Struct({
    digest: Schema.String.annotate({
      description:
        "Identifies this version of what would be sent. Pass it as reviewDigest to approve exactly this version.",
    }),
    items: Schema.Array(ApprovalReviewItem),
  }).annotate({ identifier: "ApprovalReview" }))();
export type ApprovalRequestsCreateRequestJson = {
  readonly intent: string;
  readonly calls: globalThis.ReadonlyArray<ApprovalCall>;
  readonly idempotencyKey: string;
};
export const ApprovalRequestsCreateRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    intent: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({ expected: "a string with at most 500 code points" }),
      )
      .check(
        Schema.isMaxLength(500).annotate({ expected: "a value with a length of at most 500" }),
      ),
    calls: Schema.Array(ApprovalCall)
      .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
      .check(Schema.isMaxLength(20).annotate({ expected: "a value with a length of at most 20" })),
    idempotencyKey: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({ expected: "a string with at most 128 code points" }),
      )
      .check(
        Schema.isMaxLength(128).annotate({ expected: "a value with a length of at most 128" }),
      ),
  }))();
export type ApprovalRequestsCreate201 = ApprovalRequest;
export const ApprovalRequestsCreate201 = ApprovalRequest;
export type ApprovalRequestsCreate400 = MalformedRequestError;
export const ApprovalRequestsCreate400 = MalformedRequestError;
export type ApprovalRequestsCreate401 = UnauthorizedError;
export const ApprovalRequestsCreate401 = UnauthorizedError;
export type ApprovalRequestsCreate403 = ForbiddenError;
export const ApprovalRequestsCreate403 = ForbiddenError;
export type ApprovalRequestsCreate409 = ConflictError;
export const ApprovalRequestsCreate409 = ConflictError;
export type ApprovalRequestsCreate422 = ValidationError;
export const ApprovalRequestsCreate422 = ValidationError;
export type ApprovalRequestsCreate500 = InternalError;
export const ApprovalRequestsCreate500 = InternalError;
export type ApprovalRequestsCreate504 = GatewayTimeoutError;
export const ApprovalRequestsCreate504 = GatewayTimeoutError;
export type ApprovalRequestsGetPathParams = { readonly id: ApprovalRequestId };
export const ApprovalRequestsGetPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: ApprovalRequestId }))();
export type ApprovalRequestsGet200 = ApprovalRequest;
export const ApprovalRequestsGet200 = ApprovalRequest;
export type ApprovalRequestsGet400 = MalformedRequestError;
export const ApprovalRequestsGet400 = MalformedRequestError;
export type ApprovalRequestsGet401 = UnauthorizedError;
export const ApprovalRequestsGet401 = UnauthorizedError;
export type ApprovalRequestsGet403 = ForbiddenError;
export const ApprovalRequestsGet403 = ForbiddenError;
export type ApprovalRequestsGet404 = ResourceNotFoundError;
export const ApprovalRequestsGet404 = ResourceNotFoundError;
export type ApprovalRequestsGet422 = ValidationError;
export const ApprovalRequestsGet422 = ValidationError;
export type ApprovalRequestsGet500 = InternalError;
export const ApprovalRequestsGet500 = InternalError;
export type ApprovalRequestsGet504 = GatewayTimeoutError;
export const ApprovalRequestsGet504 = GatewayTimeoutError;
export type ApprovalRequestsApprovePathParams = { readonly id: ApprovalRequestId };
export const ApprovalRequestsApprovePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: ApprovalRequestId }))();
export type ApprovalRequestsApproveRequestJson = { readonly reviewDigest?: string | null };
export const ApprovalRequestsApproveRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    reviewDigest: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        ).check(
          Schema.isMaxLength(128).annotate({ expected: "a value with a length of at most 128" }),
        ),
        Schema.Null,
      ]).annotate({
        description:
          "The digest of the review the approver read. Required when the review has items.",
      }),
    ),
  }))();
export type ApprovalRequestsApprove200 = ApprovalRequest;
export const ApprovalRequestsApprove200 = ApprovalRequest;
export type ApprovalRequestsApprove400 = MalformedRequestError;
export const ApprovalRequestsApprove400 = MalformedRequestError;
export type ApprovalRequestsApprove401 = UnauthorizedError;
export const ApprovalRequestsApprove401 = UnauthorizedError;
export type ApprovalRequestsApprove403 = ForbiddenError;
export const ApprovalRequestsApprove403 = ForbiddenError;
export type ApprovalRequestsApprove404 = ResourceNotFoundError;
export const ApprovalRequestsApprove404 = ResourceNotFoundError;
export type ApprovalRequestsApprove409 = ConflictError;
export const ApprovalRequestsApprove409 = ConflictError;
export type ApprovalRequestsApprove422 = ValidationError;
export const ApprovalRequestsApprove422 = ValidationError;
export type ApprovalRequestsApprove500 = InternalError;
export const ApprovalRequestsApprove500 = InternalError;
export type ApprovalRequestsApprove504 = GatewayTimeoutError;
export const ApprovalRequestsApprove504 = GatewayTimeoutError;
export type ApprovalRequestsRejectPathParams = { readonly id: ApprovalRequestId };
export const ApprovalRequestsRejectPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: ApprovalRequestId }))();
export type ApprovalRequestsRejectRequestJson = { readonly reason?: string | null };
export const ApprovalRequestsRejectRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    reason: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMaxCodePoints(1000).annotate({
            expected: "a string with at most 1000 code points",
          }),
        ).check(
          Schema.isMaxLength(1000).annotate({ expected: "a value with a length of at most 1000" }),
        ),
        Schema.Null,
      ]),
    ),
  }))();
export type ApprovalRequestsReject200 = ApprovalRequest;
export const ApprovalRequestsReject200 = ApprovalRequest;
export type ApprovalRequestsReject400 = MalformedRequestError;
export const ApprovalRequestsReject400 = MalformedRequestError;
export type ApprovalRequestsReject401 = UnauthorizedError;
export const ApprovalRequestsReject401 = UnauthorizedError;
export type ApprovalRequestsReject403 = ForbiddenError;
export const ApprovalRequestsReject403 = ForbiddenError;
export type ApprovalRequestsReject404 = ResourceNotFoundError;
export const ApprovalRequestsReject404 = ResourceNotFoundError;
export type ApprovalRequestsReject422 = ValidationError;
export const ApprovalRequestsReject422 = ValidationError;
export type ApprovalRequestsReject500 = InternalError;
export const ApprovalRequestsReject500 = InternalError;
export type ApprovalRequestsReject504 = GatewayTimeoutError;
export const ApprovalRequestsReject504 = GatewayTimeoutError;
export type ApprovalRequestsReviewPathParams = { readonly id: ApprovalRequestId };
export const ApprovalRequestsReviewPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: ApprovalRequestId }))();
export type ApprovalRequestsReview200 = ApprovalReview;
export const ApprovalRequestsReview200 = ApprovalReview;
export type ApprovalRequestsReview400 = MalformedRequestError;
export const ApprovalRequestsReview400 = MalformedRequestError;
export type ApprovalRequestsReview401 = UnauthorizedError;
export const ApprovalRequestsReview401 = UnauthorizedError;
export type ApprovalRequestsReview402 = PaymentRequiredError;
export const ApprovalRequestsReview402 = PaymentRequiredError;
export type ApprovalRequestsReview403 = ForbiddenError | FlagDisabledError;
export const ApprovalRequestsReview403 = /* @__PURE__ */ (() =>
  Schema.Union([ForbiddenError, FlagDisabledError]))();
export type ApprovalRequestsReview404 = ResourceNotFoundError;
export const ApprovalRequestsReview404 = ResourceNotFoundError;
export type ApprovalRequestsReview409 = ConflictError;
export const ApprovalRequestsReview409 = ConflictError;
export type ApprovalRequestsReview422 =
  | ValidationError
  | TemplateSourceError
  | FromAddressRequiredError
  | BrandAddressRequiredError
  | CampaignFooterRequiredError
  | WhatsAppServiceWindowClosedError;
export const ApprovalRequestsReview422 = /* @__PURE__ */ (() =>
  Schema.Union([
    ValidationError,
    TemplateSourceError,
    FromAddressRequiredError,
    BrandAddressRequiredError,
    CampaignFooterRequiredError,
    WhatsAppServiceWindowClosedError,
  ]))();
export type ApprovalRequestsReview500 = InternalError;
export const ApprovalRequestsReview500 = InternalError;
export type ApprovalRequestsReview502 = ExternalServiceError | BillingProviderError;
export const ApprovalRequestsReview502 = /* @__PURE__ */ (() =>
  Schema.Union([ExternalServiceError, BillingProviderError]))();
export type ApprovalRequestsReview503 = SenderNotReadyError | ServiceUnavailableError;
export const ApprovalRequestsReview503 = /* @__PURE__ */ (() =>
  Schema.Union([SenderNotReadyError, ServiceUnavailableError]))();
export type ApprovalRequestsReview504 = GatewayTimeoutError;
export const ApprovalRequestsReview504 = GatewayTimeoutError;
export type ApprovalRequestsApproveAllPathParams = { readonly connectionId: PolicyConnectionId };
export const ApprovalRequestsApproveAllPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ connectionId: PolicyConnectionId }))();
export type ApprovalRequestsApproveAll200 = ApprovalConnectionResult;
export const ApprovalRequestsApproveAll200 = ApprovalConnectionResult;
export type ApprovalRequestsApproveAll400 = MalformedRequestError;
export const ApprovalRequestsApproveAll400 = MalformedRequestError;
export type ApprovalRequestsApproveAll401 = UnauthorizedError;
export const ApprovalRequestsApproveAll401 = UnauthorizedError;
export type ApprovalRequestsApproveAll403 = ForbiddenError;
export const ApprovalRequestsApproveAll403 = ForbiddenError;
export type ApprovalRequestsApproveAll422 = ValidationError;
export const ApprovalRequestsApproveAll422 = ValidationError;
export type ApprovalRequestsApproveAll500 = InternalError;
export const ApprovalRequestsApproveAll500 = InternalError;
export type ApprovalRequestsApproveAll504 = GatewayTimeoutError;
export const ApprovalRequestsApproveAll504 = GatewayTimeoutError;
export type ApprovalRequestsProposeRequestJson = {
  readonly calls: globalThis.ReadonlyArray<ApprovalCall>;
  readonly intent?: string | null;
  readonly idempotencyKey?: string | null;
  readonly review?: "always" | null;
};
export const ApprovalRequestsProposeRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    calls: Schema.Array(ApprovalCall)
      .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
      .check(Schema.isMaxLength(20).annotate({ expected: "a value with a length of at most 20" })),
    intent: Schema.optionalKey(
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
            Schema.isMaxLength(500).annotate({ expected: "a value with a length of at most 500" }),
          ),
        Schema.Null,
      ]),
    ),
    idempotencyKey: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        )
          .check(
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
          )
          .check(
            Schema.isMaxLength(128).annotate({ expected: "a value with a length of at most 128" }),
          ),
        Schema.Null,
      ]),
    ),
    review: Schema.optionalKey(Schema.Union([Schema.Literal("always"), Schema.Null])),
  }))();
export type ApprovalRequestsPropose200 = ApprovalProposal;
export const ApprovalRequestsPropose200 = ApprovalProposal;
export type ApprovalRequestsPropose400 = MalformedRequestError;
export const ApprovalRequestsPropose400 = MalformedRequestError;
export type ApprovalRequestsPropose401 = UnauthorizedError;
export const ApprovalRequestsPropose401 = UnauthorizedError;
export type ApprovalRequestsPropose403 = ForbiddenError;
export const ApprovalRequestsPropose403 = ForbiddenError;
export type ApprovalRequestsPropose409 = ConflictError;
export const ApprovalRequestsPropose409 = ConflictError;
export type ApprovalRequestsPropose422 = ValidationError;
export const ApprovalRequestsPropose422 = ValidationError;
export type ApprovalRequestsPropose500 = InternalError;
export const ApprovalRequestsPropose500 = InternalError;
export type ApprovalRequestsPropose504 = GatewayTimeoutError;
export const ApprovalRequestsPropose504 = GatewayTimeoutError;

export const ApprovalRequestsCreateEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("approvalRequestsCreate", "/v1/approval-requests", {
    payload: ApprovalRequestsCreateRequestJson,
    success: ApprovalRequestsCreate201.pipe(HttpApiSchema.status(201)),
    error: [
      ApprovalRequestsCreate400.pipe(HttpApiSchema.status(400)),
      ApprovalRequestsCreate401.pipe(HttpApiSchema.status(401)),
      ApprovalRequestsCreate403.pipe(HttpApiSchema.status(403)),
      ApprovalRequestsCreate409.pipe(HttpApiSchema.status(409)),
      ApprovalRequestsCreate422.pipe(HttpApiSchema.status(422)),
      ApprovalRequestsCreate500,
      ApprovalRequestsCreate504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "approvalRequests.create")
    .annotate(OpenApi.Summary, "Request approval for an OAuth tool intent")
    .annotate(
      OpenApi.Description,
      "Creates one immutable batch of up to 20 tool calls for one intent. An eligible approver listed in outcome.approvers opens outcome.approvalUrl and decides from a signed-in session within 30 minutes. Policy refusals return 403. Execution requires a live OAuth grant. Reuse idempotencyKey for the same caller and intent to get the existing receipt. Different content conflicts. Approval arguments must be free of credentials.",
    ))();
export const ApprovalRequestsGetEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("approvalRequestsGet", "/v1/approval-requests/:id", {
    params: ApprovalRequestsGetPathParams,
    success: ApprovalRequestsGet200,
    error: [
      ApprovalRequestsGet400.pipe(HttpApiSchema.status(400)),
      ApprovalRequestsGet401.pipe(HttpApiSchema.status(401)),
      ApprovalRequestsGet403.pipe(HttpApiSchema.status(403)),
      ApprovalRequestsGet404.pipe(HttpApiSchema.status(404)),
      ApprovalRequestsGet422.pipe(HttpApiSchema.status(422)),
      ApprovalRequestsGet500,
      ApprovalRequestsGet504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "approvalRequests.get")
    .annotate(OpenApi.Summary, "Read an approval request")
    .annotate(
      OpenApi.Description,
      "Returns the exact calls, requester, decision and typed outcome. Use connectionId unchanged as the id of this OAuth connection’s policy. The original OAuth caller may read its own requests. An eligible approver may also read the request from a signed-in session. Results follow the reader's current mailbox access. When the reader can't open every mailbox a call covers, its result leaves out what the mailboxes hold and why the call failed, and says only that it ran or failed, or how a send ended. A member's own answers, such as their filters, stay hidden from everyone else. A hidden result is not a reason to repeat a call: one that failed may still have taken effect. Once a pending request expires, its outcome is unavailable with reason expired.",
    ))();
export const ApprovalRequestsApproveEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("approvalRequestsApprove", "/v1/approval-requests/:id/approve", {
    params: ApprovalRequestsApprovePathParams,
    payload: [HttpApiSchema.NoContent, ApprovalRequestsApproveRequestJson],
    success: ApprovalRequestsApprove200,
    error: [
      ApprovalRequestsApprove400.pipe(HttpApiSchema.status(400)),
      ApprovalRequestsApprove401.pipe(HttpApiSchema.status(401)),
      ApprovalRequestsApprove403.pipe(HttpApiSchema.status(403)),
      ApprovalRequestsApprove404.pipe(HttpApiSchema.status(404)),
      ApprovalRequestsApprove409.pipe(HttpApiSchema.status(409)),
      ApprovalRequestsApprove422.pipe(HttpApiSchema.status(422)),
      ApprovalRequestsApprove500,
      ApprovalRequestsApprove504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "approvalRequests.approve")
    .annotate(OpenApi.Summary, "Approve and execute an OAuth tool intent")
    .annotate(
      OpenApi.Description,
      "Only an eligible approver in a signed-in session may approve. Claims a pending request once and rechecks the original OAuth grant and membership before executing the exact calls. If the context changed, the outcome is unavailable and nothing ran. A request whose review has items needs reviewDigest. When what it would send is no longer what that digest covers, or the digest is missing, this returns 409 with code review_changed, nothing runs and the request stays pending: read the review again. Repeating a decision returns the existing receipt. Check any partial failure with a safe read before retrying.",
    ))();
export const ApprovalRequestsRejectEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("approvalRequestsReject", "/v1/approval-requests/:id/reject", {
    params: ApprovalRequestsRejectPathParams,
    payload: ApprovalRequestsRejectRequestJson,
    success: ApprovalRequestsReject200,
    error: [
      ApprovalRequestsReject400.pipe(HttpApiSchema.status(400)),
      ApprovalRequestsReject401.pipe(HttpApiSchema.status(401)),
      ApprovalRequestsReject403.pipe(HttpApiSchema.status(403)),
      ApprovalRequestsReject404.pipe(HttpApiSchema.status(404)),
      ApprovalRequestsReject422.pipe(HttpApiSchema.status(422)),
      ApprovalRequestsReject500,
      ApprovalRequestsReject504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "approvalRequests.reject")
    .annotate(OpenApi.Summary, "Reject an OAuth tool intent")
    .annotate(
      OpenApi.Description,
      "Only an eligible approver in a signed-in session may reject a pending request. Records the optional reason and returns an unavailable outcome with reason answered. Repeated decisions return the existing receipt.",
    ))();
export const ApprovalRequestsReviewEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("approvalRequestsReview", "/v1/approval-requests/:id/review", {
    params: ApprovalRequestsReviewPathParams,
    success: ApprovalRequestsReview200,
    error: [
      ApprovalRequestsReview400.pipe(HttpApiSchema.status(400)),
      ApprovalRequestsReview401.pipe(HttpApiSchema.status(401)),
      ApprovalRequestsReview402.pipe(HttpApiSchema.status(402)),
      ApprovalRequestsReview403.pipe(HttpApiSchema.status(403)),
      ApprovalRequestsReview404.pipe(HttpApiSchema.status(404)),
      ApprovalRequestsReview409.pipe(HttpApiSchema.status(409)),
      ApprovalRequestsReview422.pipe(HttpApiSchema.status(422)),
      ApprovalRequestsReview500,
      ApprovalRequestsReview502.pipe(HttpApiSchema.status(502)),
      ApprovalRequestsReview503.pipe(HttpApiSchema.status(503)),
      ApprovalRequestsReview504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "approvalRequests.review")
    .annotate(OpenApi.Summary, "Read what an approval request would send")
    .annotate(
      OpenApi.Description,
      "Shows what a pending request would send as it stands now: a campaign's sender, message, start time and audience, or a mailbox reply, forward or saved draft with its recipients, body and attachments. Items cover only the calls that have a review. Resolved for the original OAuth caller, so it fails for the same reasons the send would. An approver who can't open the mailbox sees only the outgoing message: any earlier email it includes is left out, and a refusal that could reveal the mailbox's content gives no reason. Audience estimates are counted now and can differ when the campaign runs. Pass digest as reviewDigest when approving. Returns 409 once the request is no longer pending.",
    ))();
export const ApprovalRequestsApproveAllEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post(
    "approvalRequestsApproveAll",
    "/v1/approval-requests/connections/:connectionId/approve-all",
    {
      params: ApprovalRequestsApproveAllPathParams,
      success: ApprovalRequestsApproveAll200,
      error: [
        ApprovalRequestsApproveAll400.pipe(HttpApiSchema.status(400)),
        ApprovalRequestsApproveAll401.pipe(HttpApiSchema.status(401)),
        ApprovalRequestsApproveAll403.pipe(HttpApiSchema.status(403)),
        ApprovalRequestsApproveAll422.pipe(HttpApiSchema.status(422)),
        ApprovalRequestsApproveAll500,
        ApprovalRequestsApproveAll504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "approvalRequests.approveAll")
    .annotate(OpenApi.Summary, "Approve pending requests from one OAuth connection")
    .annotate(
      OpenApi.Description,
      "Pass the connectionId from an approval request. Reviews the connection's pending requests in this organization one at a time. Each item carries its own outcome and can include the calls the approver was eligible to review. Requests requiring another approver remain pending, as do requests with a review to read, such as a campaign or a mailbox reply: open each to approve it. An intent answered in another session during the operation returns unavailable with reason answered.",
    ))();
export const ApprovalRequestsProposeEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("approvalRequestsPropose", "/v1/approval-requests/propose", {
    payload: ApprovalRequestsProposeRequestJson,
    success: ApprovalRequestsPropose200,
    error: [
      ApprovalRequestsPropose400.pipe(HttpApiSchema.status(400)),
      ApprovalRequestsPropose401.pipe(HttpApiSchema.status(401)),
      ApprovalRequestsPropose403.pipe(HttpApiSchema.status(403)),
      ApprovalRequestsPropose409.pipe(HttpApiSchema.status(409)),
      ApprovalRequestsPropose422.pipe(HttpApiSchema.status(422)),
      ApprovalRequestsPropose500,
      ApprovalRequestsPropose504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "approvalRequests.propose")
    .annotate(OpenApi.Summary, "Decide whether OAuth tool calls need approval")
    .annotate(
      OpenApi.Description,
      "Evaluates the exact tool calls as a single intent. Allow authorizes the caller to proceed under its existing credential. Hold returns a pending approval request. Refuse returns a denied outcome and no calls run. Use review: always to ask a person even when all calls could run inline.",
    ))();
