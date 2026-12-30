// Auto-generated from OpenAPI; do not edit.

import { HttpApiEndpoint, HttpApiSchema, OpenApi } from "effect/http-api";
import * as Schema from "effect/Schema";

import {
  ApiKeySecurityMiddleware,
  BillingProviderError,
  CampaignDraftId,
  CampaignId,
  ConflictError,
  ContactGroupId,
  ContactId,
  EmailDocument,
  FlagDisabledError,
  ForbiddenError,
  FromAddressRequiredError,
  GatewayTimeoutError,
  InternalError,
  MailboxId,
  MalformedRequestError,
  NamespaceId,
  NewsletterId,
  PaymentRequiredError,
  ResourceNotFoundError,
  SenderNotReadyError,
  SuccessResponse,
  TemplateProjectId,
  TopicId,
  UnauthorizedError,
  ValidationError,
} from "./shared";

export type CampaignDraftRevision = string;
export const CampaignDraftRevision = /* @__PURE__ */ (() =>
  Schema.String.annotate({
    description:
      "Changes with every saved edit. Send the one you read; if someone has saved since, the call fails with ConflictError code stale_revision.",
  })
    .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
        identifier: "CampaignDraftRevision",
      }),
    )
    .check(
      Schema.isMaxLength(128).annotate({ expected: "a value with a length of at most 128" }),
    ))();
export type CampaignDraftState = "editing" | "frozen";
export const CampaignDraftState = /* @__PURE__ */ (() =>
  Schema.Union([Schema.Literal("editing"), Schema.Literal("frozen")]).annotate({
    description:
      "`frozen`: a run of its campaign uses this draft, so it can't change. It doesn't mean anything was sent. Read the campaign's runs for that.",
    identifier: "CampaignDraftState",
  }))();
export type CampaignDraftMember = string | null;
export const CampaignDraftMember = /* @__PURE__ */ (() =>
  Schema.Union([Schema.String, Schema.Null]).annotate({
    description: "A member's user id. Never an email address.",
    identifier: "CampaignDraftMember",
  }))();
export type CampaignDraftArtwork = "blue-hour" | "morning-trail" | "orchard" | "river-path" | null;
export const CampaignDraftArtwork = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Union([
      Schema.Literal("blue-hour"),
      Schema.Literal("morning-trail"),
      Schema.Literal("orchard"),
      Schema.Literal("river-path"),
    ]),
    Schema.Null,
  ]).annotate({
    description: "The first Samva picture in the email, to show beside its title.",
    identifier: "CampaignDraftArtwork",
  }))();
export type CampaignDraftSourceKind = "document" | "issue";
export const CampaignDraftSourceKind = /* @__PURE__ */ (() =>
  Schema.Union([Schema.Literal("document"), Schema.Literal("issue")]).annotate({
    identifier: "CampaignDraftSourceKind",
  }))();
export type CampaignDraftFrom = { readonly email: string; readonly name?: string };
export const CampaignDraftFrom = /* @__PURE__ */ (() =>
  Schema.Struct({
    email: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(320).annotate({ expected: "a string with at most 320 code points" }),
      )
      .check(
        Schema.isMaxLength(320).annotate({ expected: "a value with a length of at most 320" }),
      ),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.isMaxCodePoints(255).annotate({ expected: "a string with at most 255 code points" }),
      ).check(
        Schema.isMaxLength(255).annotate({ expected: "a value with a length of at most 255" }),
      ),
    ),
  }).annotate({
    description: "Omit to send from the topic's sender, or the organization's.",
    identifier: "CampaignDraftFrom",
  }))();
export type CampaignDraftTags = globalThis.ReadonlyArray<string>;
export const CampaignDraftTags = /* @__PURE__ */ (() =>
  Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({ expected: "a string with at most 255 code points" }),
      )
      .check(
        Schema.isMaxLength(255).annotate({ expected: "a value with a length of at most 255" }),
      ),
  ).check(
    Schema.isMaxLength(100).annotate({
      expected: "a value with a length of at most 100",
      identifier: "CampaignDraftTags",
    }),
  ))();
export type EmailDocumentProblem = {
  readonly code:
    | "subject_missing"
    | "preheader_missing"
    | "body_missing"
    | "block_empty"
    | "link_invalid"
    | "button_label_missing"
    | "alt_missing"
    | "fallback_missing";
  readonly severity: "error" | "warning";
  readonly message: string;
  readonly blockId?: string;
  readonly field?: string;
};
export const EmailDocumentProblem = /* @__PURE__ */ (() =>
  Schema.Struct({
    code: Schema.Union([
      Schema.Literal("subject_missing"),
      Schema.Literal("preheader_missing"),
      Schema.Literal("body_missing"),
      Schema.Literal("block_empty"),
      Schema.Literal("link_invalid"),
      Schema.Literal("button_label_missing"),
      Schema.Literal("alt_missing"),
      Schema.Literal("fallback_missing"),
    ]),
    severity: Schema.Union([Schema.Literal("error"), Schema.Literal("warning")]),
    message: Schema.String,
    blockId: Schema.optionalKey(Schema.String),
    field: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "EmailDocumentProblem" }))();
export type CampaignDraftSettingProblem = {
  readonly code: "topic_missing" | "audience_missing" | "issue_not_saved";
  readonly severity: "error";
  readonly message: string;
};
export const CampaignDraftSettingProblem = /* @__PURE__ */ (() =>
  Schema.Struct({
    code: Schema.Union([
      Schema.Literal("topic_missing"),
      Schema.Literal("audience_missing"),
      Schema.Literal("issue_not_saved"),
    ]),
    severity: Schema.Literal("error"),
    message: Schema.String,
  }).annotate({ identifier: "CampaignDraftSettingProblem" }))();
export type CampaignTestReceipt = {
  readonly messageId: string;
  readonly sentBy: string;
  readonly sentAt: string;
};
export const CampaignTestReceipt = /* @__PURE__ */ (() =>
  Schema.Struct({
    messageId: Schema.String,
    sentBy: Schema.String.annotate({ description: "The user id of the member it was sent to." }),
    sentAt: Schema.String,
  }).annotate({ identifier: "CampaignTestReceipt" }))();
export type CampaignDraftSummary = {
  readonly id: CampaignDraftId;
  readonly namespaceId: NamespaceId | null;
  readonly revision: CampaignDraftRevision;
  readonly state: CampaignDraftState;
  readonly campaignId: CampaignId | null;
  readonly createdBy: CampaignDraftMember;
  readonly updatedBy: CampaignDraftMember;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly title: string;
  readonly artwork: CampaignDraftArtwork;
  readonly topicId: TopicId | null;
  readonly source: CampaignDraftSourceKind;
  readonly ready: boolean;
};
export const CampaignDraftSummary = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: CampaignDraftId,
    namespaceId: Schema.Union([NamespaceId, Schema.Null]),
    revision: CampaignDraftRevision,
    state: CampaignDraftState,
    campaignId: Schema.Union([CampaignId, Schema.Null]).annotate({
      description: "The campaign it was last prepared into; null before then.",
    }),
    createdBy: CampaignDraftMember,
    updatedBy: CampaignDraftMember,
    createdAt: Schema.String,
    updatedAt: Schema.String,
    title: Schema.String.annotate({
      description: "Its name, else its subject. Empty when it has neither.",
    }),
    artwork: CampaignDraftArtwork,
    topicId: Schema.Union([TopicId, Schema.Null]),
    source: CampaignDraftSourceKind,
    ready: Schema.Boolean.annotate({ description: "Whether nothing in the draft stops prepare." }),
  }).annotate({ identifier: "CampaignDraftSummary" }))();
export type CampaignDraftAudience = {
  readonly scope: "unselected" | "topic" | "selected";
  readonly includeTags: CampaignDraftTags;
  readonly groupIds: globalThis.ReadonlyArray<ContactGroupId>;
  readonly contactIds: globalThis.ReadonlyArray<ContactId>;
  readonly excludeTags: CampaignDraftTags;
};
export const CampaignDraftAudience = /* @__PURE__ */ (() =>
  Schema.Struct({
    scope: Schema.Union([
      Schema.Literal("unselected"),
      Schema.Literal("topic"),
      Schema.Literal("selected"),
    ]).annotate({
      description:
        "`unselected`: nobody chosen yet. `topic`: everyone eligible for the topic. `selected`: the groups, tags and contacts named here.",
    }),
    includeTags: CampaignDraftTags,
    groupIds: Schema.Array(ContactGroupId).check(
      Schema.isMaxLength(100).annotate({ expected: "a value with a length of at most 100" }),
    ),
    contactIds: Schema.Array(ContactId).check(
      Schema.isMaxLength(25000).annotate({ expected: "a value with a length of at most 25000" }),
    ),
    excludeTags: CampaignDraftTags,
  }).annotate({ identifier: "CampaignDraftAudience" }))();
export type CampaignDraftIssueSource = {
  readonly kind: "issue";
  readonly newsletterId: NewsletterId;
  readonly projectId: TemplateProjectId;
  readonly path: string;
  readonly pin: { readonly path: string; readonly commit: string } | null;
  readonly fallbacks: { readonly [x: string]: string };
};
export const CampaignDraftIssueSource = /* @__PURE__ */ (() =>
  Schema.Struct({
    kind: Schema.Literal("issue"),
    newsletterId: NewsletterId,
    projectId: TemplateProjectId,
    path: Schema.String.annotate({
      description:
        "A .md file under issues/, at most 1024 characters, with no backslash, . or .., .git, or control characters.",
    })
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
    pin: Schema.Union([
      Schema.Struct({
        path: Schema.String.annotate({
          description:
            "A .md file under issues/, at most 1024 characters, with no backslash, . or .., .git, or control characters.",
        })
          .check(
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
          )
          .check(
            Schema.isMaxLength(1024).annotate({
              expected: "a value with a length of at most 1024",
            }),
          ),
        commit: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{40}$",
          }),
        ),
      }),
      Schema.Null,
    ]),
    fallbacks: Schema.Record(
      Schema.String,
      Schema.String.check(
        Schema.isMaxCodePoints(200).annotate({ expected: "a string with at most 200 code points" }),
      ).check(
        Schema.isMaxLength(200).annotate({ expected: "a value with a length of at most 200" }),
      ),
    ),
  }).annotate({ identifier: "CampaignDraftIssueSource" }))();
export type CampaignDraftProblem = EmailDocumentProblem | CampaignDraftSettingProblem;
export const CampaignDraftProblem = /* @__PURE__ */ (() =>
  Schema.Union([EmailDocumentProblem, CampaignDraftSettingProblem]).annotate({
    identifier: "CampaignDraftProblem",
  }))();
export type CampaignDraftPage = {
  readonly items: globalThis.ReadonlyArray<CampaignDraftSummary>;
  readonly nextCursor: string | null;
};
export const CampaignDraftPage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(CampaignDraftSummary),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "CampaignDraftPage" }))();
export type CampaignDraftReceipt = {
  readonly id: CampaignDraftId;
  readonly namespaceId: NamespaceId | null;
  readonly revision: CampaignDraftRevision;
  readonly state: CampaignDraftState;
  readonly campaignId: CampaignId | null;
  readonly createdBy: CampaignDraftMember;
  readonly updatedBy: CampaignDraftMember;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly problems: globalThis.ReadonlyArray<CampaignDraftProblem>;
  readonly lastTest: CampaignTestReceipt | null;
};
export const CampaignDraftReceipt = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: CampaignDraftId,
    namespaceId: Schema.Union([NamespaceId, Schema.Null]),
    revision: CampaignDraftRevision,
    state: CampaignDraftState,
    campaignId: Schema.Union([CampaignId, Schema.Null]).annotate({
      description: "The campaign it was last prepared into; null before then.",
    }),
    createdBy: CampaignDraftMember,
    updatedBy: CampaignDraftMember,
    createdAt: Schema.String,
    updatedAt: Schema.String,
    problems: Schema.Array(CampaignDraftProblem).annotate({
      description:
        "What the draft still needs. An `error` stops prepare; a `warning` does not. The sender, reply address and brand are checked by prepare and reviewRun.",
    }),
    lastTest: Schema.Union([CampaignTestReceipt, Schema.Null]),
  }).annotate({ identifier: "CampaignDraftReceipt" }))();
export type PreparedCampaignDraft = {
  readonly draft: CampaignDraftReceipt;
  readonly campaignId: CampaignId;
};
export const PreparedCampaignDraft = /* @__PURE__ */ (() =>
  Schema.Struct({ draft: CampaignDraftReceipt, campaignId: CampaignId }).annotate({
    identifier: "PreparedCampaignDraft",
  }))();
export type CampaignDraftDocumentSource = {
  readonly kind: "document";
  readonly document: EmailDocument;
};
export const CampaignDraftDocumentSource = /* @__PURE__ */ (() =>
  Schema.Struct({ kind: Schema.Literal("document"), document: EmailDocument }).annotate({
    identifier: "CampaignDraftDocumentSource",
  }))();
export type CampaignDraftSource = CampaignDraftDocumentSource | CampaignDraftIssueSource;
export const CampaignDraftSource = /* @__PURE__ */ (() =>
  Schema.Union([CampaignDraftDocumentSource, CampaignDraftIssueSource]).annotate({
    identifier: "CampaignDraftSource",
  }))();
export type CampaignDraftDocument = {
  readonly version: 1;
  readonly name: string;
  readonly topicId: TopicId | null;
  readonly from?: CampaignDraftFrom;
  readonly replyMailboxId?: MailboxId | null;
  readonly audience: CampaignDraftAudience;
  readonly source: CampaignDraftSource;
};
export const CampaignDraftDocument = /* @__PURE__ */ (() =>
  Schema.Struct({
    version: Schema.Literal(1),
    name: Schema.String.check(
      Schema.isMaxCodePoints(120).annotate({ expected: "a string with at most 120 code points" }),
    ).check(Schema.isMaxLength(120).annotate({ expected: "a value with a length of at most 120" })),
    topicId: Schema.Union([TopicId, Schema.Null]),
    from: Schema.optionalKey(CampaignDraftFrom),
    replyMailboxId: Schema.optionalKey(
      Schema.Union([MailboxId, Schema.Null]).annotate({
        description:
          "Omit to answer replies in the topic's mailbox. Null sends replies to the sender instead.",
      }),
    ),
    audience: CampaignDraftAudience,
    source: CampaignDraftSource,
  }).annotate({ identifier: "CampaignDraftDocument" }))();
export type CampaignDraft = {
  readonly id: CampaignDraftId;
  readonly namespaceId: NamespaceId | null;
  readonly revision: CampaignDraftRevision;
  readonly state: CampaignDraftState;
  readonly campaignId: CampaignId | null;
  readonly createdBy: CampaignDraftMember;
  readonly updatedBy: CampaignDraftMember;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly problems: globalThis.ReadonlyArray<CampaignDraftProblem>;
  readonly lastTest: CampaignTestReceipt | null;
  readonly document: CampaignDraftDocument;
};
export const CampaignDraft = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: CampaignDraftId,
    namespaceId: Schema.Union([NamespaceId, Schema.Null]),
    revision: CampaignDraftRevision,
    state: CampaignDraftState,
    campaignId: Schema.Union([CampaignId, Schema.Null]).annotate({
      description: "The campaign it was last prepared into; null before then.",
    }),
    createdBy: CampaignDraftMember,
    updatedBy: CampaignDraftMember,
    createdAt: Schema.String,
    updatedAt: Schema.String,
    problems: Schema.Array(CampaignDraftProblem).annotate({
      description:
        "What the draft still needs. An `error` stops prepare; a `warning` does not. The sender, reply address and brand are checked by prepare and reviewRun.",
    }),
    lastTest: Schema.Union([CampaignTestReceipt, Schema.Null]),
    document: CampaignDraftDocument,
  }).annotate({ identifier: "CampaignDraft" }))();
export type CampaignDraftsListQuery = {
  readonly newsletterId?: NewsletterId;
  readonly path?: string;
  readonly search?: string;
  readonly limit?: number | null;
  readonly cursor?: string;
};
export const CampaignDraftsListQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    newsletterId: Schema.optionalKey(
      Schema.Union([NewsletterId]).annotate({
        description: "Only drafts that send this newsletter's issues.",
      }),
    ),
    path: Schema.optionalKey(
      Schema.Union([
        Schema.String.annotate({
          description:
            "A .md file under issues/, at most 1024 characters, with no backslash, . or .., .git, or control characters.",
        })
          .check(
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
          )
          .check(
            Schema.isMaxLength(1024).annotate({
              expected: "a value with a length of at most 1024",
            }),
          ),
      ]).annotate({ description: "With newsletterId, only drafts that send this issue." }),
    ),
    search: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
          }),
        ).check(
          Schema.isMaxLength(200).annotate({ expected: "a value with a length of at most 200" }),
        ),
      ]).annotate({
        description:
          "Only drafts with these words in their name or subject. A newsletter issue's own subject isn't searched.",
      }),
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
  }))();
export type CampaignDraftsList200 = CampaignDraftPage;
export const CampaignDraftsList200 = CampaignDraftPage;
export type CampaignDraftsList400 = MalformedRequestError;
export const CampaignDraftsList400 = MalformedRequestError;
export type CampaignDraftsList401 = UnauthorizedError;
export const CampaignDraftsList401 = UnauthorizedError;
export type CampaignDraftsList403 = ForbiddenError;
export const CampaignDraftsList403 = ForbiddenError;
export type CampaignDraftsList422 = ValidationError;
export const CampaignDraftsList422 = ValidationError;
export type CampaignDraftsList500 = InternalError;
export const CampaignDraftsList500 = InternalError;
export type CampaignDraftsList504 = GatewayTimeoutError;
export const CampaignDraftsList504 = GatewayTimeoutError;
export type CampaignDraftsCreateHeaders = { readonly "idempotency-key"?: string };
export const CampaignDraftsCreateHeaders = /* @__PURE__ */ (() =>
  Schema.Struct({
    "idempotency-key": Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isMaxLength(255).annotate({ expected: "a value with a length of at most 255" }),
        ),
    ),
  }))();
export type CampaignDraftsCreateRequestJson = {
  readonly document: CampaignDraftDocument;
  readonly namespaceId?: NamespaceId | null;
};
export const CampaignDraftsCreateRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    document: CampaignDraftDocument,
    namespaceId: Schema.optionalKey(Schema.Union([NamespaceId, Schema.Null])),
  }))();
export type CampaignDraftsCreate201 = CampaignDraftReceipt;
export const CampaignDraftsCreate201 = CampaignDraftReceipt;
export type CampaignDraftsCreate400 = MalformedRequestError;
export const CampaignDraftsCreate400 = MalformedRequestError;
export type CampaignDraftsCreate401 = UnauthorizedError;
export const CampaignDraftsCreate401 = UnauthorizedError;
export type CampaignDraftsCreate403 = ForbiddenError;
export const CampaignDraftsCreate403 = ForbiddenError;
export type CampaignDraftsCreate404 = ResourceNotFoundError;
export const CampaignDraftsCreate404 = ResourceNotFoundError;
export type CampaignDraftsCreate409 = ConflictError;
export const CampaignDraftsCreate409 = ConflictError;
export type CampaignDraftsCreate422 = ValidationError;
export const CampaignDraftsCreate422 = ValidationError;
export type CampaignDraftsCreate500 = InternalError;
export const CampaignDraftsCreate500 = InternalError;
export type CampaignDraftsCreate504 = GatewayTimeoutError;
export const CampaignDraftsCreate504 = GatewayTimeoutError;
export type CampaignDraftsGetPathParams = { readonly id: CampaignDraftId };
export const CampaignDraftsGetPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: CampaignDraftId }))();
export type CampaignDraftsGet200 = CampaignDraft;
export const CampaignDraftsGet200 = CampaignDraft;
export type CampaignDraftsGet400 = MalformedRequestError;
export const CampaignDraftsGet400 = MalformedRequestError;
export type CampaignDraftsGet401 = UnauthorizedError;
export const CampaignDraftsGet401 = UnauthorizedError;
export type CampaignDraftsGet403 = ForbiddenError;
export const CampaignDraftsGet403 = ForbiddenError;
export type CampaignDraftsGet404 = ResourceNotFoundError;
export const CampaignDraftsGet404 = ResourceNotFoundError;
export type CampaignDraftsGet422 = ValidationError;
export const CampaignDraftsGet422 = ValidationError;
export type CampaignDraftsGet500 = InternalError;
export const CampaignDraftsGet500 = InternalError;
export type CampaignDraftsGet504 = GatewayTimeoutError;
export const CampaignDraftsGet504 = GatewayTimeoutError;
export type CampaignDraftsReplacePathParams = { readonly id: CampaignDraftId };
export const CampaignDraftsReplacePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: CampaignDraftId }))();
export type CampaignDraftsReplaceRequestJson = {
  readonly expectedRevision: CampaignDraftRevision;
  readonly document: CampaignDraftDocument;
};
export const CampaignDraftsReplaceRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({ expectedRevision: CampaignDraftRevision, document: CampaignDraftDocument }))();
export type CampaignDraftsReplace200 = CampaignDraftReceipt;
export const CampaignDraftsReplace200 = CampaignDraftReceipt;
export type CampaignDraftsReplace400 = MalformedRequestError;
export const CampaignDraftsReplace400 = MalformedRequestError;
export type CampaignDraftsReplace401 = UnauthorizedError;
export const CampaignDraftsReplace401 = UnauthorizedError;
export type CampaignDraftsReplace403 = ForbiddenError;
export const CampaignDraftsReplace403 = ForbiddenError;
export type CampaignDraftsReplace404 = ResourceNotFoundError;
export const CampaignDraftsReplace404 = ResourceNotFoundError;
export type CampaignDraftsReplace409 = ConflictError;
export const CampaignDraftsReplace409 = ConflictError;
export type CampaignDraftsReplace422 = ValidationError;
export const CampaignDraftsReplace422 = ValidationError;
export type CampaignDraftsReplace500 = InternalError;
export const CampaignDraftsReplace500 = InternalError;
export type CampaignDraftsReplace504 = GatewayTimeoutError;
export const CampaignDraftsReplace504 = GatewayTimeoutError;
export type CampaignDraftsDiscardPathParams = { readonly id: CampaignDraftId };
export const CampaignDraftsDiscardPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: CampaignDraftId }))();
export type CampaignDraftsDiscardRequestJson = { readonly expectedRevision: CampaignDraftRevision };
export const CampaignDraftsDiscardRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({ expectedRevision: CampaignDraftRevision }))();
export type CampaignDraftsDiscard200 = SuccessResponse;
export const CampaignDraftsDiscard200 = SuccessResponse;
export type CampaignDraftsDiscard400 = MalformedRequestError;
export const CampaignDraftsDiscard400 = MalformedRequestError;
export type CampaignDraftsDiscard401 = UnauthorizedError;
export const CampaignDraftsDiscard401 = UnauthorizedError;
export type CampaignDraftsDiscard403 = ForbiddenError;
export const CampaignDraftsDiscard403 = ForbiddenError;
export type CampaignDraftsDiscard404 = ResourceNotFoundError;
export const CampaignDraftsDiscard404 = ResourceNotFoundError;
export type CampaignDraftsDiscard409 = ConflictError;
export const CampaignDraftsDiscard409 = ConflictError;
export type CampaignDraftsDiscard422 = ValidationError;
export const CampaignDraftsDiscard422 = ValidationError;
export type CampaignDraftsDiscard500 = InternalError;
export const CampaignDraftsDiscard500 = InternalError;
export type CampaignDraftsDiscard504 = GatewayTimeoutError;
export const CampaignDraftsDiscard504 = GatewayTimeoutError;
export type CampaignDraftsPreparePathParams = { readonly id: CampaignDraftId };
export const CampaignDraftsPreparePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: CampaignDraftId }))();
export type CampaignDraftsPrepareRequestJson = {
  readonly expectedRevision: CampaignDraftRevision;
  readonly separate?: boolean | null;
};
export const CampaignDraftsPrepareRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    expectedRevision: CampaignDraftRevision,
    separate: Schema.optionalKey(
      Schema.Union([Schema.Boolean, Schema.Null]).annotate({
        description:
          "If someone has edited the campaign itself since it was last prepared, prepare a separate campaign and leave theirs as it is. Without it, that fails with ConflictError code campaign_changed. It does nothing when the campaign is unchanged.",
      }),
    ),
  }))();
export type CampaignDraftsPrepare200 = PreparedCampaignDraft;
export const CampaignDraftsPrepare200 = PreparedCampaignDraft;
export type CampaignDraftsPrepare400 = MalformedRequestError;
export const CampaignDraftsPrepare400 = MalformedRequestError;
export type CampaignDraftsPrepare401 = UnauthorizedError;
export const CampaignDraftsPrepare401 = UnauthorizedError;
export type CampaignDraftsPrepare402 = PaymentRequiredError;
export const CampaignDraftsPrepare402 = PaymentRequiredError;
export type CampaignDraftsPrepare403 = ForbiddenError | FlagDisabledError;
export const CampaignDraftsPrepare403 = /* @__PURE__ */ (() =>
  Schema.Union([ForbiddenError, FlagDisabledError]))();
export type CampaignDraftsPrepare404 = ResourceNotFoundError;
export const CampaignDraftsPrepare404 = ResourceNotFoundError;
export type CampaignDraftsPrepare409 = ConflictError;
export const CampaignDraftsPrepare409 = ConflictError;
export type CampaignDraftsPrepare422 = ValidationError | FromAddressRequiredError;
export const CampaignDraftsPrepare422 = /* @__PURE__ */ (() =>
  Schema.Union([ValidationError, FromAddressRequiredError]))();
export type CampaignDraftsPrepare500 = InternalError;
export const CampaignDraftsPrepare500 = InternalError;
export type CampaignDraftsPrepare502 = BillingProviderError;
export const CampaignDraftsPrepare502 = BillingProviderError;
export type CampaignDraftsPrepare503 = SenderNotReadyError;
export const CampaignDraftsPrepare503 = SenderNotReadyError;
export type CampaignDraftsPrepare504 = GatewayTimeoutError;
export const CampaignDraftsPrepare504 = GatewayTimeoutError;

export const CampaignDraftsListEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("campaignDraftsList", "/v1/campaign-drafts", {
    query: CampaignDraftsListQuery,
    success: CampaignDraftsList200,
    error: [
      CampaignDraftsList400.pipe(HttpApiSchema.status(400)),
      CampaignDraftsList401.pipe(HttpApiSchema.status(401)),
      CampaignDraftsList403.pipe(HttpApiSchema.status(403)),
      CampaignDraftsList422.pipe(HttpApiSchema.status(422)),
      CampaignDraftsList500,
      CampaignDraftsList504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "campaignDrafts.list")
    .annotate(OpenApi.Summary, "List campaign drafts")
    .annotate(
      OpenApi.Description,
      "Returns drafts still being written, last edited first. A draft leaves this list once a run uses it. If someone edited the campaign itself before that run, the draft stays here with no campaign. Pass `nextCursor` back as `cursor` for the next page; it is null on the last page.",
    ))();
export const CampaignDraftsCreateEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("campaignDraftsCreate", "/v1/campaign-drafts", {
    headers: CampaignDraftsCreateHeaders,
    payload: CampaignDraftsCreateRequestJson,
    success: CampaignDraftsCreate201.pipe(HttpApiSchema.status(201)),
    error: [
      CampaignDraftsCreate400.pipe(HttpApiSchema.status(400)),
      CampaignDraftsCreate401.pipe(HttpApiSchema.status(401)),
      CampaignDraftsCreate403.pipe(HttpApiSchema.status(403)),
      CampaignDraftsCreate404.pipe(HttpApiSchema.status(404)),
      CampaignDraftsCreate409.pipe(HttpApiSchema.status(409)),
      CampaignDraftsCreate422.pipe(HttpApiSchema.status(422)),
      CampaignDraftsCreate500,
      CampaignDraftsCreate504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "campaignDrafts.create")
    .annotate(OpenApi.Summary, "Create a campaign draft")
    .annotate(
      OpenApi.Description,
      "Saves an email campaign someone is still writing. It can miss a topic, an audience or any of its words, and `problems` says what is left. Nothing is sent and no campaign exists until you call prepare. Repeat a call with the same Idempotency-Key to get the same draft back.",
    ))();
export const CampaignDraftsGetEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("campaignDraftsGet", "/v1/campaign-drafts/:id", {
    params: CampaignDraftsGetPathParams,
    success: CampaignDraftsGet200,
    error: [
      CampaignDraftsGet400.pipe(HttpApiSchema.status(400)),
      CampaignDraftsGet401.pipe(HttpApiSchema.status(401)),
      CampaignDraftsGet403.pipe(HttpApiSchema.status(403)),
      CampaignDraftsGet404.pipe(HttpApiSchema.status(404)),
      CampaignDraftsGet422.pipe(HttpApiSchema.status(422)),
      CampaignDraftsGet500,
      CampaignDraftsGet504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "campaignDrafts.get")
    .annotate(OpenApi.Summary, "Get a campaign draft")
    .annotate(
      OpenApi.Description,
      "Returns a draft with its content, audience, revision and problems.",
    ))();
export const CampaignDraftsReplaceEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.put("campaignDraftsReplace", "/v1/campaign-drafts/:id", {
    params: CampaignDraftsReplacePathParams,
    payload: CampaignDraftsReplaceRequestJson,
    success: CampaignDraftsReplace200,
    error: [
      CampaignDraftsReplace400.pipe(HttpApiSchema.status(400)),
      CampaignDraftsReplace401.pipe(HttpApiSchema.status(401)),
      CampaignDraftsReplace403.pipe(HttpApiSchema.status(403)),
      CampaignDraftsReplace404.pipe(HttpApiSchema.status(404)),
      CampaignDraftsReplace409.pipe(HttpApiSchema.status(409)),
      CampaignDraftsReplace422.pipe(HttpApiSchema.status(422)),
      CampaignDraftsReplace500,
      CampaignDraftsReplace504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "campaignDrafts.replace")
    .annotate(OpenApi.Summary, "Save a campaign draft")
    .annotate(
      OpenApi.Description,
      "Replaces the whole draft document. Name the revision you edited: if someone has saved since, this fails with ConflictError code stale_revision and changes nothing. Saving makes an earlier review out of date.",
    ))();
export const CampaignDraftsDiscardEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("campaignDraftsDiscard", "/v1/campaign-drafts/:id/discard", {
    params: CampaignDraftsDiscardPathParams,
    payload: CampaignDraftsDiscardRequestJson,
    success: CampaignDraftsDiscard200,
    error: [
      CampaignDraftsDiscard400.pipe(HttpApiSchema.status(400)),
      CampaignDraftsDiscard401.pipe(HttpApiSchema.status(401)),
      CampaignDraftsDiscard403.pipe(HttpApiSchema.status(403)),
      CampaignDraftsDiscard404.pipe(HttpApiSchema.status(404)),
      CampaignDraftsDiscard409.pipe(HttpApiSchema.status(409)),
      CampaignDraftsDiscard422.pipe(HttpApiSchema.status(422)),
      CampaignDraftsDiscard500,
      CampaignDraftsDiscard504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "campaignDrafts.discard")
    .annotate(OpenApi.Summary, "Discard a campaign draft")
    .annotate(
      OpenApi.Description,
      "Deletes a draft and archives the campaign it was prepared into. It can't be undone. A campaign someone has edited since stays as it is. A draft whose campaign has a run can't be discarded.",
    ))();
export const CampaignDraftsPrepareEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("campaignDraftsPrepare", "/v1/campaign-drafts/:id/prepare", {
    params: CampaignDraftsPreparePathParams,
    payload: CampaignDraftsPrepareRequestJson,
    success: CampaignDraftsPrepare200,
    error: [
      CampaignDraftsPrepare400.pipe(HttpApiSchema.status(400)),
      CampaignDraftsPrepare401.pipe(HttpApiSchema.status(401)),
      CampaignDraftsPrepare402.pipe(HttpApiSchema.status(402)),
      CampaignDraftsPrepare403.pipe(HttpApiSchema.status(403)),
      CampaignDraftsPrepare404.pipe(HttpApiSchema.status(404)),
      CampaignDraftsPrepare409.pipe(HttpApiSchema.status(409)),
      CampaignDraftsPrepare422.pipe(HttpApiSchema.status(422)),
      CampaignDraftsPrepare500,
      CampaignDraftsPrepare502.pipe(HttpApiSchema.status(502)),
      CampaignDraftsPrepare503.pipe(HttpApiSchema.status(503)),
      CampaignDraftsPrepare504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "campaignDrafts.prepare")
    .annotate(OpenApi.Summary, "Prepare a campaign draft")
    .annotate(
      OpenApi.Description,
      "Writes a finished draft into its one campaign, creating it the first time, so you can review and schedule it with campaigns.reviewRun and campaigns.scheduleRun. It never sends or schedules. Preparing the same revision again changes nothing and returns the same campaign.",
    ))();
