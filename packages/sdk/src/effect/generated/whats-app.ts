// Auto-generated from OpenAPI; do not edit.

import type * as EffectBrand from "effect/Brand";
import { HttpApiEndpoint, HttpApiSchema, OpenApi } from "effect/http-api";
import * as Schema from "effect/Schema";

import {
  ApiKeySecurityMiddleware,
  BillingProviderError,
  CampaignId,
  ConflictError,
  CredentialsError,
  ForbiddenError,
  GatewayTimeoutError,
  InternalError,
  JourneyId,
  MalformedRequestError,
  MessageDeliveryId,
  MoneyAmount,
  NamespaceId,
  NumberAnswering,
  OrganizationId,
  PaymentRequiredError,
  ResourceNotFoundError,
  TemplateId,
  UnauthorizedError,
  ValidationError,
  WhatsAppAccountId,
  WhatsAppChannelError,
  WhatsAppNumberId,
  __SamvaRuntimeNonEmptySensitiveString,
  __SamvaRuntimeSensitiveString,
} from "./shared";

export type WhatsAppMarketingLimitMode = "off" | "preview" | "enforce";
export const WhatsAppMarketingLimitMode = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Literal("off"),
    Schema.Literal("preview"),
    Schema.Literal("enforce"),
  ]).annotate({
    description:
      "off records nothing. preview sends everything and records what the limit would have skipped. enforce skips marketing sends the limit refuses.",
    identifier: "WhatsAppMarketingLimitMode",
  }))();
export type WhatsAppMarketingSkipCount = {
  readonly limit: "total" | "promotional";
  readonly countedClass: "promotional" | "requested";
  readonly count: number;
};
export const WhatsAppMarketingSkipCount = /* @__PURE__ */ (() =>
  Schema.Struct({
    limit: Schema.Union([Schema.Literal("total"), Schema.Literal("promotional")]),
    countedClass: Schema.Union([Schema.Literal("promotional"), Schema.Literal("requested")]),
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
  }).annotate({ identifier: "WhatsAppMarketingSkipCount" }))();
export type WhatsAppServiceWindowId = string & EffectBrand.Brand<"WhatsAppServiceWindowId">;
export const WhatsAppServiceWindowId = /* @__PURE__ */ (() =>
  Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^wasw_[0-9a-hjkmnp-tv-z]{16,24}$", "u")).annotate({
      expected: "a string matching the RegExp ^wasw_[0-9a-hjkmnp-tv-z]{16,24}$",
      identifier: "WhatsAppServiceWindowId",
    }),
  ).pipe(Schema.brand("WhatsAppServiceWindowId")))();
export type WhatsAppTemplateStatsSource =
  | { readonly type: "campaign"; readonly campaignId: CampaignId }
  | { readonly type: "journey"; readonly journeyId: JourneyId; readonly nodeId: string }
  | { readonly type: "direct" };
export const WhatsAppTemplateStatsSource = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Struct({ type: Schema.Literal("campaign"), campaignId: CampaignId }),
    Schema.Struct({ type: Schema.Literal("journey"), journeyId: JourneyId, nodeId: Schema.String }),
    Schema.Struct({ type: Schema.Literal("direct") }),
  ]).annotate({ identifier: "WhatsAppTemplateStatsSource" }))();
export type WhatsAppMarketingLimitImpact = {
  readonly from: string;
  readonly wouldSend: number;
  readonly wouldSkip: globalThis.ReadonlyArray<WhatsAppMarketingSkipCount>;
  readonly skipped: globalThis.ReadonlyArray<WhatsAppMarketingSkipCount>;
  readonly sent: number;
  readonly delivered: number;
  readonly verifiedRestrictions: number;
  readonly credits: {
    readonly confirmed: number;
    readonly estimated: number;
    readonly perDelivery: number | null;
  };
  readonly unrecordedSends: number;
};
export const WhatsAppMarketingLimitImpact = /* @__PURE__ */ (() =>
  Schema.Struct({
    from: Schema.String,
    wouldSend: Schema.Finite.annotate({
      description: "Marketing sends the preview would have let through.",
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
    wouldSkip: Schema.Array(WhatsAppMarketingSkipCount).annotate({
      description: "Sends the preview would have skipped, by refusing limit and counted class.",
    }),
    skipped: Schema.Array(WhatsAppMarketingSkipCount).annotate({
      description:
        "Sends the enforced limit skipped. Each cost no credits and reached no provider.",
    }),
    sent: Schema.Finite.annotate({ description: "Marketing sends that went to WhatsApp." })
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
    delivered: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    verifiedRestrictions: Schema.Finite.annotate({
      description:
        "Failed sends whose own WhatsApp report was a single error naming Meta's marketing limit for the person (reason `marketing-limit`). A report with other errors or a contradicting code, or a reason only a copy of the receipt supplied, does not count.",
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
    credits: Schema.Struct({
      confirmed: Schema.Finite.annotate({
        description:
          "Sending credits recorded as charged when a send's billing settled. Only sends with a recorded charge count.",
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
      estimated: Schema.Finite.annotate({
        description:
          "Credits estimated at the marketing rate for sends WhatsApp accepted that have no recorded charge. An estimate, never verified billing.",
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
      perDelivery: Schema.Union([
        Schema.Finite.check(Schema.isFinite().annotate({ expected: "a finite number" })),
        Schema.Null,
      ]).annotate({
        description:
          "Confirmed plus estimated credits per delivered marketing message; null before any delivery. Includes estimates whenever `estimated` is above zero.",
      }),
    }),
    unrecordedSends: Schema.Finite.annotate({
      description:
        "Marketing sends WhatsApp accepted that the summary is missing because Samva could not record them. A preview never holds a send back to record it, so these totals and the recorded history undercount by this many.",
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
  }).annotate({ identifier: "WhatsAppMarketingLimitImpact" }))();
export type WhatsAppTemplateStatsRow = {
  readonly templateId: TemplateId;
  readonly templateSlug: string;
  readonly name: string;
  readonly language: string;
  readonly category: "marketing" | "utility" | "authentication" | null;
  readonly source: WhatsAppTemplateStatsSource;
  readonly sent: number;
  readonly delivered: number;
  readonly read: number;
  readonly failed: number;
  readonly estimatedProviderCosts: globalThis.ReadonlyArray<MoneyAmount>;
};
export const WhatsAppTemplateStatsRow = /* @__PURE__ */ (() =>
  Schema.Struct({
    templateId: TemplateId,
    templateSlug: Schema.String,
    name: Schema.String,
    language: Schema.String,
    category: Schema.Union([
      Schema.Union([
        Schema.Literal("marketing"),
        Schema.Literal("utility"),
        Schema.Literal("authentication"),
      ]),
      Schema.Null,
    ]),
    source: WhatsAppTemplateStatsSource,
    sent: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    delivered: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    read: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    estimatedProviderCosts: Schema.Array(MoneyAmount).annotate({
      description:
        "Recorded WhatsApp charges for messages WhatsApp accepted, grouped by currency. The total includes undelivered messages and historical estimates. For sends billed through Samva, the recorded amount uses WhatsApp's USD list rate and is charged only on delivery.",
    }),
  }).annotate({ identifier: "WhatsAppTemplateStatsRow" }))();
export type WhatsAppMarketingLimit = {
  readonly namespaceId: NamespaceId | null;
  readonly mode: WhatsAppMarketingLimitMode;
  readonly totalLimit: number;
  readonly promotionalLimit: number;
  readonly windowHours: number;
  readonly enforcedAt: string | null;
  readonly updatedAt: string | null;
  readonly history: {
    readonly since: string | null;
    readonly coveredHours: number;
    readonly complete: boolean;
  };
  readonly impact: WhatsAppMarketingLimitImpact | null;
};
export const WhatsAppMarketingLimit = /* @__PURE__ */ (() =>
  Schema.Struct({
    namespaceId: Schema.Union([NamespaceId, Schema.Null]),
    mode: WhatsAppMarketingLimitMode,
    totalLimit: Schema.Finite.annotate({
      description:
        "Marketing messages one person may receive in a rolling 24 hours, promotional and requested together.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    promotionalLimit: Schema.Finite.annotate({
      description:
        "How many of those may be promotional. Must be lower than totalLimit, so requested alerts always keep room.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    windowHours: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    enforcedAt: Schema.Union([Schema.String, Schema.Null]),
    updatedAt: Schema.Union([Schema.String, Schema.Null]),
    history: Schema.Struct({
      since: Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "When Samva started recording this scope's marketing attempts; null while off.",
      }),
      coveredHours: Schema.Finite.annotate({
        description: "How many hours of the rolling window the recorded history covers.",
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
      complete: Schema.Boolean.annotate({
        description:
          "Whether history covers the whole window. An enforced limit counts only recorded attempts, so earlier sends are missed until it does.",
      }),
    }),
    impact: Schema.Union([WhatsAppMarketingLimitImpact, Schema.Null]),
  }).annotate({ identifier: "WhatsAppMarketingLimit" }))();
export type WhatsAppTemplateStats = {
  readonly items: globalThis.ReadonlyArray<WhatsAppTemplateStatsRow>;
};
export const WhatsAppTemplateStats = /* @__PURE__ */ (() =>
  Schema.Struct({ items: Schema.Array(WhatsAppTemplateStatsRow) }).annotate({
    identifier: "WhatsAppTemplateStats",
  }))();
export type WhatsappListAccountsQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
};
export const WhatsappListAccountsQuery = /* @__PURE__ */ (() =>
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
export type WhatsappListAccounts200 = {
  readonly items: globalThis.ReadonlyArray<{
    readonly id: WhatsAppAccountId;
    readonly businessCountry: string | null;
    readonly currency: string | null;
    readonly reviewStatus: string | null;
    readonly credentialStatus: "active" | "reconnect_required";
    readonly tokenExpiresAt: string | null;
    readonly sendingLock: { readonly lockedAt: string; readonly reason: string } | null;
    readonly createdAt: string;
    readonly updatedAt: string;
  }>;
  readonly nextCursor: string | null;
};
export const WhatsappListAccounts200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(
      Schema.Struct({
        id: WhatsAppAccountId,
        businessCountry: Schema.Union([Schema.String, Schema.Null]),
        currency: Schema.Union([Schema.String, Schema.Null]),
        reviewStatus: Schema.Union([Schema.String, Schema.Null]),
        credentialStatus: Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("reconnect_required"),
        ]),
        tokenExpiresAt: Schema.Union([Schema.String, Schema.Null]),
        sendingLock: Schema.Union([
          Schema.Struct({ lockedAt: Schema.String, reason: Schema.String }),
          Schema.Null,
        ]).annotate({
          description:
            "The account lock reported by WhatsApp when sending, or null. A later successful message status clears it.",
        }),
        createdAt: Schema.String,
        updatedAt: Schema.String,
      }),
    ),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }))();
export type WhatsappListAccounts400 = MalformedRequestError;
export const WhatsappListAccounts400 = MalformedRequestError;
export type WhatsappListAccounts401 = UnauthorizedError;
export const WhatsappListAccounts401 = UnauthorizedError;
export type WhatsappListAccounts403 = ForbiddenError;
export const WhatsappListAccounts403 = ForbiddenError;
export type WhatsappListAccounts422 = ValidationError;
export const WhatsappListAccounts422 = ValidationError;
export type WhatsappListAccounts500 = InternalError;
export const WhatsappListAccounts500 = InternalError;
export type WhatsappListAccounts504 = GatewayTimeoutError;
export const WhatsappListAccounts504 = GatewayTimeoutError;
export type WhatsappGetAccountPathParams = { readonly accountId: WhatsAppAccountId };
export const WhatsappGetAccountPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ accountId: WhatsAppAccountId }))();
export type WhatsappGetAccount200 = {
  readonly id: WhatsAppAccountId;
  readonly businessCountry: string | null;
  readonly currency: string | null;
  readonly reviewStatus: string | null;
  readonly credentialStatus: "active" | "reconnect_required";
  readonly tokenExpiresAt: string | null;
  readonly sendingLock: { readonly lockedAt: string; readonly reason: string } | null;
  readonly createdAt: string;
  readonly updatedAt: string;
};
export const WhatsappGetAccount200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: WhatsAppAccountId,
    businessCountry: Schema.Union([Schema.String, Schema.Null]),
    currency: Schema.Union([Schema.String, Schema.Null]),
    reviewStatus: Schema.Union([Schema.String, Schema.Null]),
    credentialStatus: Schema.Union([
      Schema.Literal("active"),
      Schema.Literal("reconnect_required"),
    ]),
    tokenExpiresAt: Schema.Union([Schema.String, Schema.Null]),
    sendingLock: Schema.Union([
      Schema.Struct({ lockedAt: Schema.String, reason: Schema.String }),
      Schema.Null,
    ]).annotate({
      description:
        "The account lock reported by WhatsApp when sending, or null. A later successful message status clears it.",
    }),
    createdAt: Schema.String,
    updatedAt: Schema.String,
  }))();
export type WhatsappGetAccount400 = MalformedRequestError;
export const WhatsappGetAccount400 = MalformedRequestError;
export type WhatsappGetAccount401 = UnauthorizedError;
export const WhatsappGetAccount401 = UnauthorizedError;
export type WhatsappGetAccount403 = ForbiddenError;
export const WhatsappGetAccount403 = ForbiddenError;
export type WhatsappGetAccount404 = ResourceNotFoundError;
export const WhatsappGetAccount404 = ResourceNotFoundError;
export type WhatsappGetAccount422 = ValidationError;
export const WhatsappGetAccount422 = ValidationError;
export type WhatsappGetAccount500 = InternalError;
export const WhatsappGetAccount500 = InternalError;
export type WhatsappGetAccount504 = GatewayTimeoutError;
export const WhatsappGetAccount504 = GatewayTimeoutError;
export type WhatsappGetMarketingLimitQuery = { readonly namespaceId?: NamespaceId };
export const WhatsappGetMarketingLimitQuery = /* @__PURE__ */ (() =>
  Schema.Struct({ namespaceId: Schema.optionalKey(NamespaceId) }))();
export type WhatsappGetMarketingLimit200 = WhatsAppMarketingLimit;
export const WhatsappGetMarketingLimit200 = WhatsAppMarketingLimit;
export type WhatsappGetMarketingLimit400 = MalformedRequestError;
export const WhatsappGetMarketingLimit400 = MalformedRequestError;
export type WhatsappGetMarketingLimit401 = UnauthorizedError;
export const WhatsappGetMarketingLimit401 = UnauthorizedError;
export type WhatsappGetMarketingLimit403 = ForbiddenError;
export const WhatsappGetMarketingLimit403 = ForbiddenError;
export type WhatsappGetMarketingLimit404 = ResourceNotFoundError;
export const WhatsappGetMarketingLimit404 = ResourceNotFoundError;
export type WhatsappGetMarketingLimit422 = ValidationError;
export const WhatsappGetMarketingLimit422 = ValidationError;
export type WhatsappGetMarketingLimit500 = InternalError;
export const WhatsappGetMarketingLimit500 = InternalError;
export type WhatsappGetMarketingLimit504 = GatewayTimeoutError;
export const WhatsappGetMarketingLimit504 = GatewayTimeoutError;
export type WhatsappUpdateMarketingLimitRequestJson = {
  readonly namespaceId?: NamespaceId | null;
  readonly mode: WhatsAppMarketingLimitMode;
  readonly totalLimit: number;
  readonly promotionalLimit: number;
};
export const WhatsappUpdateMarketingLimitRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    namespaceId: Schema.optionalKey(Schema.Union([NamespaceId, Schema.Null])),
    mode: WhatsAppMarketingLimitMode,
    totalLimit: Schema.Finite.annotate({
      description:
        "Marketing messages one person may receive in a rolling 24 hours, promotional and requested together.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    promotionalLimit: Schema.Finite.annotate({
      description:
        "How many of those may be promotional. Must be lower than totalLimit, so requested alerts always keep room.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
  }))();
export type WhatsappUpdateMarketingLimit200 = WhatsAppMarketingLimit;
export const WhatsappUpdateMarketingLimit200 = WhatsAppMarketingLimit;
export type WhatsappUpdateMarketingLimit400 = MalformedRequestError;
export const WhatsappUpdateMarketingLimit400 = MalformedRequestError;
export type WhatsappUpdateMarketingLimit401 = UnauthorizedError;
export const WhatsappUpdateMarketingLimit401 = UnauthorizedError;
export type WhatsappUpdateMarketingLimit403 = ForbiddenError;
export const WhatsappUpdateMarketingLimit403 = ForbiddenError;
export type WhatsappUpdateMarketingLimit404 = ResourceNotFoundError;
export const WhatsappUpdateMarketingLimit404 = ResourceNotFoundError;
export type WhatsappUpdateMarketingLimit422 = ValidationError;
export const WhatsappUpdateMarketingLimit422 = ValidationError;
export type WhatsappUpdateMarketingLimit500 = InternalError;
export const WhatsappUpdateMarketingLimit500 = InternalError;
export type WhatsappUpdateMarketingLimit504 = GatewayTimeoutError;
export const WhatsappUpdateMarketingLimit504 = GatewayTimeoutError;
export type WhatsappGetMediaDownloadUrlPathParams = { readonly deliveryId: MessageDeliveryId };
export const WhatsappGetMediaDownloadUrlPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ deliveryId: MessageDeliveryId }))();
export type WhatsappGetMediaDownloadUrl200 = {
  readonly url: __SamvaRuntimeSensitiveString;
  readonly expiresAt: string;
};
export const WhatsappGetMediaDownloadUrl200 = /* @__PURE__ */ (() =>
  Schema.Struct({ url: __SamvaRuntimeSensitiveString, expiresAt: Schema.String }))();
export type WhatsappGetMediaDownloadUrl400 = MalformedRequestError;
export const WhatsappGetMediaDownloadUrl400 = MalformedRequestError;
export type WhatsappGetMediaDownloadUrl401 = UnauthorizedError;
export const WhatsappGetMediaDownloadUrl401 = UnauthorizedError;
export type WhatsappGetMediaDownloadUrl403 = ForbiddenError;
export const WhatsappGetMediaDownloadUrl403 = ForbiddenError;
export type WhatsappGetMediaDownloadUrl404 = ResourceNotFoundError;
export const WhatsappGetMediaDownloadUrl404 = ResourceNotFoundError;
export type WhatsappGetMediaDownloadUrl422 = ValidationError;
export const WhatsappGetMediaDownloadUrl422 = ValidationError;
export type WhatsappGetMediaDownloadUrl500 = InternalError;
export const WhatsappGetMediaDownloadUrl500 = InternalError;
export type WhatsappGetMediaDownloadUrl504 = GatewayTimeoutError;
export const WhatsappGetMediaDownloadUrl504 = GatewayTimeoutError;
export type WhatsappListNumbersQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
  readonly isActive?: boolean | null;
  readonly verificationStatus?: "pending" | "verified" | "failed" | "suspended";
  readonly namespaceId?: NamespaceId;
};
export const WhatsappListNumbersQuery = /* @__PURE__ */ (() =>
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
    isActive: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
    verificationStatus: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("pending"),
        Schema.Literal("verified"),
        Schema.Literal("failed"),
        Schema.Literal("suspended"),
      ]),
    ),
    namespaceId: Schema.optionalKey(NamespaceId),
  }))();
export type WhatsappListNumbers200 = {
  readonly items: globalThis.ReadonlyArray<{
    readonly id: WhatsAppNumberId;
    readonly accountId: WhatsAppAccountId;
    readonly organizationId: string;
    readonly namespaceId: NamespaceId | null;
    readonly phoneNumber: string;
    readonly phoneNumberDisplay: string;
    readonly phoneNumberId: string;
    readonly displayName: string;
    readonly verificationStatus: "pending" | "verified" | "failed" | "suspended";
    readonly credentialStatus: "active" | "reconnect_required";
    readonly sendingLock: { readonly lockedAt: string; readonly reason: string } | null;
    readonly tokenExpiresAt: string | null;
    readonly isDefault: boolean;
    readonly webhookUrl: string | null;
    readonly qualityRating: "green" | "yellow" | "red" | "unknown";
    readonly messagingLimit: string | null;
    readonly currentLimit: number;
    readonly businessPortfolioId: string | null;
    readonly businessAppConnectedAt: string | null;
    readonly businessAppDisconnectedAt: string | null;
    readonly businessAppDisconnectReason:
      | "partnerRemoved"
      | "offboarded"
      | "accountDisconnected"
      | "businessDowngrade"
      | "changeNumber"
      | "companionInactivity"
      | "primaryInactivity"
      | "userReRegistered"
      | null;
    readonly contactsSyncRequestedAt: string | null;
    readonly historySyncStatus: "requested" | "importing" | "completed" | "declined" | null;
    readonly historySyncProgress: number | null;
    readonly isActive: boolean;
    readonly releasedAt?: string;
    readonly createdAt: string;
    readonly updatedAt: string;
  }>;
  readonly nextCursor: string | null;
};
export const WhatsappListNumbers200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(
      Schema.Struct({
        id: WhatsAppNumberId,
        accountId: WhatsAppAccountId,
        organizationId: Schema.String,
        namespaceId: Schema.Union([NamespaceId, Schema.Null]),
        phoneNumber: Schema.String,
        phoneNumberDisplay: Schema.String.annotate({
          description: "The phone number formatted for display in international form.",
        }),
        phoneNumberId: Schema.String,
        displayName: Schema.String,
        verificationStatus: Schema.Union([
          Schema.Literal("pending"),
          Schema.Literal("verified"),
          Schema.Literal("failed"),
          Schema.Literal("suspended"),
        ]),
        credentialStatus: Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("reconnect_required"),
        ]),
        sendingLock: Schema.Union([
          Schema.Struct({ lockedAt: Schema.String, reason: Schema.String }),
          Schema.Null,
        ]).annotate({
          description:
            "The account lock reported by WhatsApp when sending, or null. A later successful message status clears it.",
        }),
        tokenExpiresAt: Schema.Union([Schema.String, Schema.Null]),
        isDefault: Schema.Boolean,
        webhookUrl: Schema.Union([Schema.String, Schema.Null]),
        qualityRating: Schema.Union([
          Schema.Literal("green"),
          Schema.Literal("yellow"),
          Schema.Literal("red"),
          Schema.Literal("unknown"),
        ]),
        messagingLimit: Schema.Union([Schema.String, Schema.Null]),
        currentLimit: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
        businessPortfolioId: Schema.Union([Schema.String, Schema.Null]),
        businessAppConnectedAt: Schema.Union([Schema.String, Schema.Null]),
        businessAppDisconnectedAt: Schema.Union([Schema.String, Schema.Null]),
        businessAppDisconnectReason: Schema.Union([
          Schema.Union([
            Schema.Literal("partnerRemoved"),
            Schema.Literal("offboarded"),
            Schema.Literal("accountDisconnected"),
            Schema.Literal("businessDowngrade"),
            Schema.Literal("changeNumber"),
            Schema.Literal("companionInactivity"),
            Schema.Literal("primaryInactivity"),
            Schema.Literal("userReRegistered"),
          ]),
          Schema.Null,
        ]),
        contactsSyncRequestedAt: Schema.Union([Schema.String, Schema.Null]),
        historySyncStatus: Schema.Union([
          Schema.Union([
            Schema.Literal("requested"),
            Schema.Literal("importing"),
            Schema.Literal("completed"),
            Schema.Literal("declined"),
          ]),
          Schema.Null,
        ]),
        historySyncProgress: Schema.Union([
          Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
            .check(
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
            )
            .check(
              Schema.isLessThanOrEqualTo(100).annotate({
                expected: "a value less than or equal to 100",
              }),
            ),
          Schema.Null,
        ]),
        isActive: Schema.Boolean,
        releasedAt: Schema.optionalKey(Schema.String),
        createdAt: Schema.String,
        updatedAt: Schema.String,
      }),
    ),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }))();
export type WhatsappListNumbers400 = MalformedRequestError;
export const WhatsappListNumbers400 = MalformedRequestError;
export type WhatsappListNumbers401 = UnauthorizedError;
export const WhatsappListNumbers401 = UnauthorizedError;
export type WhatsappListNumbers403 = ForbiddenError;
export const WhatsappListNumbers403 = ForbiddenError;
export type WhatsappListNumbers422 = ValidationError;
export const WhatsappListNumbers422 = ValidationError;
export type WhatsappListNumbers500 = InternalError;
export const WhatsappListNumbers500 = InternalError;
export type WhatsappListNumbers504 = GatewayTimeoutError;
export const WhatsappListNumbers504 = GatewayTimeoutError;
export type WhatsappGetNumberPathParams = { readonly numberId: WhatsAppNumberId };
export const WhatsappGetNumberPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ numberId: WhatsAppNumberId }))();
export type WhatsappGetNumber200 = {
  readonly id: WhatsAppNumberId;
  readonly accountId: WhatsAppAccountId;
  readonly organizationId: string;
  readonly namespaceId: NamespaceId | null;
  readonly phoneNumber: string;
  readonly phoneNumberDisplay: string;
  readonly phoneNumberId: string;
  readonly displayName: string;
  readonly verificationStatus: "pending" | "verified" | "failed" | "suspended";
  readonly credentialStatus: "active" | "reconnect_required";
  readonly sendingLock: { readonly lockedAt: string; readonly reason: string } | null;
  readonly tokenExpiresAt: string | null;
  readonly isDefault: boolean;
  readonly webhookUrl: string | null;
  readonly qualityRating: "green" | "yellow" | "red" | "unknown";
  readonly messagingLimit: string | null;
  readonly currentLimit: number;
  readonly businessPortfolioId: string | null;
  readonly businessAppConnectedAt: string | null;
  readonly businessAppDisconnectedAt: string | null;
  readonly businessAppDisconnectReason:
    | "partnerRemoved"
    | "offboarded"
    | "accountDisconnected"
    | "businessDowngrade"
    | "changeNumber"
    | "companionInactivity"
    | "primaryInactivity"
    | "userReRegistered"
    | null;
  readonly contactsSyncRequestedAt: string | null;
  readonly historySyncStatus: "requested" | "importing" | "completed" | "declined" | null;
  readonly historySyncProgress: number | null;
  readonly isActive: boolean;
  readonly releasedAt?: string;
  readonly createdAt: string;
  readonly updatedAt: string;
};
export const WhatsappGetNumber200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: WhatsAppNumberId,
    accountId: WhatsAppAccountId,
    organizationId: Schema.String,
    namespaceId: Schema.Union([NamespaceId, Schema.Null]),
    phoneNumber: Schema.String,
    phoneNumberDisplay: Schema.String.annotate({
      description: "The phone number formatted for display in international form.",
    }),
    phoneNumberId: Schema.String,
    displayName: Schema.String,
    verificationStatus: Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("verified"),
      Schema.Literal("failed"),
      Schema.Literal("suspended"),
    ]),
    credentialStatus: Schema.Union([
      Schema.Literal("active"),
      Schema.Literal("reconnect_required"),
    ]),
    sendingLock: Schema.Union([
      Schema.Struct({ lockedAt: Schema.String, reason: Schema.String }),
      Schema.Null,
    ]).annotate({
      description:
        "The account lock reported by WhatsApp when sending, or null. A later successful message status clears it.",
    }),
    tokenExpiresAt: Schema.Union([Schema.String, Schema.Null]),
    isDefault: Schema.Boolean,
    webhookUrl: Schema.Union([Schema.String, Schema.Null]),
    qualityRating: Schema.Union([
      Schema.Literal("green"),
      Schema.Literal("yellow"),
      Schema.Literal("red"),
      Schema.Literal("unknown"),
    ]),
    messagingLimit: Schema.Union([Schema.String, Schema.Null]),
    currentLimit: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    businessPortfolioId: Schema.Union([Schema.String, Schema.Null]),
    businessAppConnectedAt: Schema.Union([Schema.String, Schema.Null]),
    businessAppDisconnectedAt: Schema.Union([Schema.String, Schema.Null]),
    businessAppDisconnectReason: Schema.Union([
      Schema.Union([
        Schema.Literal("partnerRemoved"),
        Schema.Literal("offboarded"),
        Schema.Literal("accountDisconnected"),
        Schema.Literal("businessDowngrade"),
        Schema.Literal("changeNumber"),
        Schema.Literal("companionInactivity"),
        Schema.Literal("primaryInactivity"),
        Schema.Literal("userReRegistered"),
      ]),
      Schema.Null,
    ]),
    contactsSyncRequestedAt: Schema.Union([Schema.String, Schema.Null]),
    historySyncStatus: Schema.Union([
      Schema.Union([
        Schema.Literal("requested"),
        Schema.Literal("importing"),
        Schema.Literal("completed"),
        Schema.Literal("declined"),
      ]),
      Schema.Null,
    ]),
    historySyncProgress: Schema.Union([
      Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      Schema.Null,
    ]),
    isActive: Schema.Boolean,
    releasedAt: Schema.optionalKey(Schema.String),
    createdAt: Schema.String,
    updatedAt: Schema.String,
  }))();
export type WhatsappGetNumber400 = MalformedRequestError;
export const WhatsappGetNumber400 = MalformedRequestError;
export type WhatsappGetNumber401 = UnauthorizedError;
export const WhatsappGetNumber401 = UnauthorizedError;
export type WhatsappGetNumber403 = ForbiddenError;
export const WhatsappGetNumber403 = ForbiddenError;
export type WhatsappGetNumber404 = ResourceNotFoundError;
export const WhatsappGetNumber404 = ResourceNotFoundError;
export type WhatsappGetNumber422 = ValidationError;
export const WhatsappGetNumber422 = ValidationError;
export type WhatsappGetNumber500 = InternalError;
export const WhatsappGetNumber500 = InternalError;
export type WhatsappGetNumber504 = GatewayTimeoutError;
export const WhatsappGetNumber504 = GatewayTimeoutError;
export type WhatsappDisconnectNumberPathParams = { readonly numberId: WhatsAppNumberId };
export const WhatsappDisconnectNumberPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ numberId: WhatsAppNumberId }))();
export type WhatsappDisconnectNumber200 = { readonly success: true };
export const WhatsappDisconnectNumber200 = /* @__PURE__ */ (() =>
  Schema.Struct({ success: Schema.Literal(true) }))();
export type WhatsappDisconnectNumber400 = MalformedRequestError;
export const WhatsappDisconnectNumber400 = MalformedRequestError;
export type WhatsappDisconnectNumber401 = UnauthorizedError;
export const WhatsappDisconnectNumber401 = UnauthorizedError;
export type WhatsappDisconnectNumber403 = ForbiddenError;
export const WhatsappDisconnectNumber403 = ForbiddenError;
export type WhatsappDisconnectNumber404 = ResourceNotFoundError;
export const WhatsappDisconnectNumber404 = ResourceNotFoundError;
export type WhatsappDisconnectNumber422 = ValidationError;
export const WhatsappDisconnectNumber422 = ValidationError;
export type WhatsappDisconnectNumber500 = InternalError;
export const WhatsappDisconnectNumber500 = InternalError;
export type WhatsappDisconnectNumber504 = GatewayTimeoutError;
export const WhatsappDisconnectNumber504 = GatewayTimeoutError;
export type WhatsappUpdateNumberPathParams = { readonly numberId: WhatsAppNumberId };
export const WhatsappUpdateNumberPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ numberId: WhatsAppNumberId }))();
export type WhatsappUpdateNumberRequestJson = {
  readonly displayName?: string | null;
  readonly webhookUrl?: string | null;
};
export const WhatsappUpdateNumberRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    displayName: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        ),
        Schema.Null,
      ]),
    ),
    webhookUrl: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  }))();
export type WhatsappUpdateNumber200 = {
  readonly id: WhatsAppNumberId;
  readonly accountId: WhatsAppAccountId;
  readonly organizationId: string;
  readonly namespaceId: NamespaceId | null;
  readonly phoneNumber: string;
  readonly phoneNumberDisplay: string;
  readonly phoneNumberId: string;
  readonly displayName: string;
  readonly verificationStatus: "pending" | "verified" | "failed" | "suspended";
  readonly credentialStatus: "active" | "reconnect_required";
  readonly sendingLock: { readonly lockedAt: string; readonly reason: string } | null;
  readonly tokenExpiresAt: string | null;
  readonly isDefault: boolean;
  readonly webhookUrl: string | null;
  readonly qualityRating: "green" | "yellow" | "red" | "unknown";
  readonly messagingLimit: string | null;
  readonly currentLimit: number;
  readonly businessPortfolioId: string | null;
  readonly businessAppConnectedAt: string | null;
  readonly businessAppDisconnectedAt: string | null;
  readonly businessAppDisconnectReason:
    | "partnerRemoved"
    | "offboarded"
    | "accountDisconnected"
    | "businessDowngrade"
    | "changeNumber"
    | "companionInactivity"
    | "primaryInactivity"
    | "userReRegistered"
    | null;
  readonly contactsSyncRequestedAt: string | null;
  readonly historySyncStatus: "requested" | "importing" | "completed" | "declined" | null;
  readonly historySyncProgress: number | null;
  readonly isActive: boolean;
  readonly releasedAt?: string;
  readonly createdAt: string;
  readonly updatedAt: string;
};
export const WhatsappUpdateNumber200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: WhatsAppNumberId,
    accountId: WhatsAppAccountId,
    organizationId: Schema.String,
    namespaceId: Schema.Union([NamespaceId, Schema.Null]),
    phoneNumber: Schema.String,
    phoneNumberDisplay: Schema.String.annotate({
      description: "The phone number formatted for display in international form.",
    }),
    phoneNumberId: Schema.String,
    displayName: Schema.String,
    verificationStatus: Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("verified"),
      Schema.Literal("failed"),
      Schema.Literal("suspended"),
    ]),
    credentialStatus: Schema.Union([
      Schema.Literal("active"),
      Schema.Literal("reconnect_required"),
    ]),
    sendingLock: Schema.Union([
      Schema.Struct({ lockedAt: Schema.String, reason: Schema.String }),
      Schema.Null,
    ]).annotate({
      description:
        "The account lock reported by WhatsApp when sending, or null. A later successful message status clears it.",
    }),
    tokenExpiresAt: Schema.Union([Schema.String, Schema.Null]),
    isDefault: Schema.Boolean,
    webhookUrl: Schema.Union([Schema.String, Schema.Null]),
    qualityRating: Schema.Union([
      Schema.Literal("green"),
      Schema.Literal("yellow"),
      Schema.Literal("red"),
      Schema.Literal("unknown"),
    ]),
    messagingLimit: Schema.Union([Schema.String, Schema.Null]),
    currentLimit: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    businessPortfolioId: Schema.Union([Schema.String, Schema.Null]),
    businessAppConnectedAt: Schema.Union([Schema.String, Schema.Null]),
    businessAppDisconnectedAt: Schema.Union([Schema.String, Schema.Null]),
    businessAppDisconnectReason: Schema.Union([
      Schema.Union([
        Schema.Literal("partnerRemoved"),
        Schema.Literal("offboarded"),
        Schema.Literal("accountDisconnected"),
        Schema.Literal("businessDowngrade"),
        Schema.Literal("changeNumber"),
        Schema.Literal("companionInactivity"),
        Schema.Literal("primaryInactivity"),
        Schema.Literal("userReRegistered"),
      ]),
      Schema.Null,
    ]),
    contactsSyncRequestedAt: Schema.Union([Schema.String, Schema.Null]),
    historySyncStatus: Schema.Union([
      Schema.Union([
        Schema.Literal("requested"),
        Schema.Literal("importing"),
        Schema.Literal("completed"),
        Schema.Literal("declined"),
      ]),
      Schema.Null,
    ]),
    historySyncProgress: Schema.Union([
      Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      Schema.Null,
    ]),
    isActive: Schema.Boolean,
    releasedAt: Schema.optionalKey(Schema.String),
    createdAt: Schema.String,
    updatedAt: Schema.String,
  }))();
export type WhatsappUpdateNumber400 = MalformedRequestError;
export const WhatsappUpdateNumber400 = MalformedRequestError;
export type WhatsappUpdateNumber401 = UnauthorizedError;
export const WhatsappUpdateNumber401 = UnauthorizedError;
export type WhatsappUpdateNumber403 = ForbiddenError;
export const WhatsappUpdateNumber403 = ForbiddenError;
export type WhatsappUpdateNumber404 = ResourceNotFoundError;
export const WhatsappUpdateNumber404 = ResourceNotFoundError;
export type WhatsappUpdateNumber422 = ValidationError;
export const WhatsappUpdateNumber422 = ValidationError;
export type WhatsappUpdateNumber500 = InternalError;
export const WhatsappUpdateNumber500 = InternalError;
export type WhatsappUpdateNumber504 = GatewayTimeoutError;
export const WhatsappUpdateNumber504 = GatewayTimeoutError;
export type WhatsappGetNumberAnsweringPathParams = { readonly numberId: WhatsAppNumberId };
export const WhatsappGetNumberAnsweringPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ numberId: WhatsAppNumberId }))();
export type WhatsappGetNumberAnswering200 = NumberAnswering;
export const WhatsappGetNumberAnswering200 = NumberAnswering;
export type WhatsappGetNumberAnswering400 = MalformedRequestError;
export const WhatsappGetNumberAnswering400 = MalformedRequestError;
export type WhatsappGetNumberAnswering401 = UnauthorizedError;
export const WhatsappGetNumberAnswering401 = UnauthorizedError;
export type WhatsappGetNumberAnswering403 = ForbiddenError;
export const WhatsappGetNumberAnswering403 = ForbiddenError;
export type WhatsappGetNumberAnswering404 = ResourceNotFoundError;
export const WhatsappGetNumberAnswering404 = ResourceNotFoundError;
export type WhatsappGetNumberAnswering422 = ValidationError;
export const WhatsappGetNumberAnswering422 = ValidationError;
export type WhatsappGetNumberAnswering500 = InternalError;
export const WhatsappGetNumberAnswering500 = InternalError;
export type WhatsappGetNumberAnswering504 = GatewayTimeoutError;
export const WhatsappGetNumberAnswering504 = GatewayTimeoutError;
export type WhatsappReleaseNumberPathParams = { readonly numberId: WhatsAppNumberId };
export const WhatsappReleaseNumberPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ numberId: WhatsAppNumberId }))();
export type WhatsappReleaseNumberRequestJson = { readonly targetOrganizationId: OrganizationId };
export const WhatsappReleaseNumberRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({ targetOrganizationId: OrganizationId }))();
export type WhatsappReleaseNumber200 = { readonly success: true };
export const WhatsappReleaseNumber200 = /* @__PURE__ */ (() =>
  Schema.Struct({ success: Schema.Literal(true) }))();
export type WhatsappReleaseNumber400 = MalformedRequestError;
export const WhatsappReleaseNumber400 = MalformedRequestError;
export type WhatsappReleaseNumber401 = UnauthorizedError;
export const WhatsappReleaseNumber401 = UnauthorizedError;
export type WhatsappReleaseNumber403 = ForbiddenError;
export const WhatsappReleaseNumber403 = ForbiddenError;
export type WhatsappReleaseNumber404 = ResourceNotFoundError;
export const WhatsappReleaseNumber404 = ResourceNotFoundError;
export type WhatsappReleaseNumber409 = ConflictError;
export const WhatsappReleaseNumber409 = ConflictError;
export type WhatsappReleaseNumber422 = ValidationError;
export const WhatsappReleaseNumber422 = ValidationError;
export type WhatsappReleaseNumber500 = InternalError;
export const WhatsappReleaseNumber500 = InternalError;
export type WhatsappReleaseNumber504 = GatewayTimeoutError;
export const WhatsappReleaseNumber504 = GatewayTimeoutError;
export type WhatsappSetDefaultNumberPathParams = { readonly numberId: WhatsAppNumberId };
export const WhatsappSetDefaultNumberPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ numberId: WhatsAppNumberId }))();
export type WhatsappSetDefaultNumber200 = {
  readonly id: WhatsAppNumberId;
  readonly accountId: WhatsAppAccountId;
  readonly organizationId: string;
  readonly namespaceId: NamespaceId | null;
  readonly phoneNumber: string;
  readonly phoneNumberDisplay: string;
  readonly phoneNumberId: string;
  readonly displayName: string;
  readonly verificationStatus: "pending" | "verified" | "failed" | "suspended";
  readonly credentialStatus: "active" | "reconnect_required";
  readonly sendingLock: { readonly lockedAt: string; readonly reason: string } | null;
  readonly tokenExpiresAt: string | null;
  readonly isDefault: boolean;
  readonly webhookUrl: string | null;
  readonly qualityRating: "green" | "yellow" | "red" | "unknown";
  readonly messagingLimit: string | null;
  readonly currentLimit: number;
  readonly businessPortfolioId: string | null;
  readonly businessAppConnectedAt: string | null;
  readonly businessAppDisconnectedAt: string | null;
  readonly businessAppDisconnectReason:
    | "partnerRemoved"
    | "offboarded"
    | "accountDisconnected"
    | "businessDowngrade"
    | "changeNumber"
    | "companionInactivity"
    | "primaryInactivity"
    | "userReRegistered"
    | null;
  readonly contactsSyncRequestedAt: string | null;
  readonly historySyncStatus: "requested" | "importing" | "completed" | "declined" | null;
  readonly historySyncProgress: number | null;
  readonly isActive: boolean;
  readonly releasedAt?: string;
  readonly createdAt: string;
  readonly updatedAt: string;
};
export const WhatsappSetDefaultNumber200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: WhatsAppNumberId,
    accountId: WhatsAppAccountId,
    organizationId: Schema.String,
    namespaceId: Schema.Union([NamespaceId, Schema.Null]),
    phoneNumber: Schema.String,
    phoneNumberDisplay: Schema.String.annotate({
      description: "The phone number formatted for display in international form.",
    }),
    phoneNumberId: Schema.String,
    displayName: Schema.String,
    verificationStatus: Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("verified"),
      Schema.Literal("failed"),
      Schema.Literal("suspended"),
    ]),
    credentialStatus: Schema.Union([
      Schema.Literal("active"),
      Schema.Literal("reconnect_required"),
    ]),
    sendingLock: Schema.Union([
      Schema.Struct({ lockedAt: Schema.String, reason: Schema.String }),
      Schema.Null,
    ]).annotate({
      description:
        "The account lock reported by WhatsApp when sending, or null. A later successful message status clears it.",
    }),
    tokenExpiresAt: Schema.Union([Schema.String, Schema.Null]),
    isDefault: Schema.Boolean,
    webhookUrl: Schema.Union([Schema.String, Schema.Null]),
    qualityRating: Schema.Union([
      Schema.Literal("green"),
      Schema.Literal("yellow"),
      Schema.Literal("red"),
      Schema.Literal("unknown"),
    ]),
    messagingLimit: Schema.Union([Schema.String, Schema.Null]),
    currentLimit: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    businessPortfolioId: Schema.Union([Schema.String, Schema.Null]),
    businessAppConnectedAt: Schema.Union([Schema.String, Schema.Null]),
    businessAppDisconnectedAt: Schema.Union([Schema.String, Schema.Null]),
    businessAppDisconnectReason: Schema.Union([
      Schema.Union([
        Schema.Literal("partnerRemoved"),
        Schema.Literal("offboarded"),
        Schema.Literal("accountDisconnected"),
        Schema.Literal("businessDowngrade"),
        Schema.Literal("changeNumber"),
        Schema.Literal("companionInactivity"),
        Schema.Literal("primaryInactivity"),
        Schema.Literal("userReRegistered"),
      ]),
      Schema.Null,
    ]),
    contactsSyncRequestedAt: Schema.Union([Schema.String, Schema.Null]),
    historySyncStatus: Schema.Union([
      Schema.Union([
        Schema.Literal("requested"),
        Schema.Literal("importing"),
        Schema.Literal("completed"),
        Schema.Literal("declined"),
      ]),
      Schema.Null,
    ]),
    historySyncProgress: Schema.Union([
      Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      Schema.Null,
    ]),
    isActive: Schema.Boolean,
    releasedAt: Schema.optionalKey(Schema.String),
    createdAt: Schema.String,
    updatedAt: Schema.String,
  }))();
export type WhatsappSetDefaultNumber400 = MalformedRequestError;
export const WhatsappSetDefaultNumber400 = MalformedRequestError;
export type WhatsappSetDefaultNumber401 = UnauthorizedError;
export const WhatsappSetDefaultNumber401 = UnauthorizedError;
export type WhatsappSetDefaultNumber403 = ForbiddenError;
export const WhatsappSetDefaultNumber403 = ForbiddenError;
export type WhatsappSetDefaultNumber404 = ResourceNotFoundError;
export const WhatsappSetDefaultNumber404 = ResourceNotFoundError;
export type WhatsappSetDefaultNumber422 = ValidationError;
export const WhatsappSetDefaultNumber422 = ValidationError;
export type WhatsappSetDefaultNumber500 = InternalError;
export const WhatsappSetDefaultNumber500 = InternalError;
export type WhatsappSetDefaultNumber504 = GatewayTimeoutError;
export const WhatsappSetDefaultNumber504 = GatewayTimeoutError;
export type WhatsappSyncNumberStatusPathParams = { readonly numberId: WhatsAppNumberId };
export const WhatsappSyncNumberStatusPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ numberId: WhatsAppNumberId }))();
export type WhatsappSyncNumberStatus200 = {
  readonly id: WhatsAppNumberId;
  readonly qualityRating: "green" | "yellow" | "red" | "unknown";
  readonly messagingLimit: string | null;
  readonly currentLimit: number;
  readonly businessPortfolioId: string | null;
  readonly verificationStatus: "pending" | "verified" | "failed" | "suspended";
  readonly syncedAt: string;
};
export const WhatsappSyncNumberStatus200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: WhatsAppNumberId,
    qualityRating: Schema.Union([
      Schema.Literal("green"),
      Schema.Literal("yellow"),
      Schema.Literal("red"),
      Schema.Literal("unknown"),
    ]),
    messagingLimit: Schema.Union([Schema.String, Schema.Null]),
    currentLimit: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    businessPortfolioId: Schema.Union([Schema.String, Schema.Null]),
    verificationStatus: Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("verified"),
      Schema.Literal("failed"),
      Schema.Literal("suspended"),
    ]),
    syncedAt: Schema.String,
  }))();
export type WhatsappSyncNumberStatus400 = MalformedRequestError;
export const WhatsappSyncNumberStatus400 = MalformedRequestError;
export type WhatsappSyncNumberStatus401 = UnauthorizedError;
export const WhatsappSyncNumberStatus401 = UnauthorizedError;
export type WhatsappSyncNumberStatus403 = ForbiddenError;
export const WhatsappSyncNumberStatus403 = ForbiddenError;
export type WhatsappSyncNumberStatus404 = ResourceNotFoundError;
export const WhatsappSyncNumberStatus404 = ResourceNotFoundError;
export type WhatsappSyncNumberStatus422 = ValidationError;
export const WhatsappSyncNumberStatus422 = ValidationError;
export type WhatsappSyncNumberStatus500 = InternalError | CredentialsError;
export const WhatsappSyncNumberStatus500 = /* @__PURE__ */ (() =>
  Schema.Union([InternalError, CredentialsError]))();
export type WhatsappSyncNumberStatus502 = WhatsAppChannelError;
export const WhatsappSyncNumberStatus502 = WhatsAppChannelError;
export type WhatsappSyncNumberStatus504 = GatewayTimeoutError;
export const WhatsappSyncNumberStatus504 = GatewayTimeoutError;
export type WhatsappGetServiceWindowBillingQuery = {
  readonly serviceWindowId: WhatsAppServiceWindowId;
};
export const WhatsappGetServiceWindowBillingQuery = /* @__PURE__ */ (() =>
  Schema.Struct({ serviceWindowId: WhatsAppServiceWindowId }))();
export type WhatsappGetServiceWindowBilling200 = {
  readonly totalMessages: number;
  readonly totalFreeMessages: number;
  readonly totalPaidMessages: number;
  readonly estimatedProviderCosts: globalThis.ReadonlyArray<MoneyAmount>;
};
export const WhatsappGetServiceWindowBilling200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    totalMessages: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    totalFreeMessages: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    totalPaidMessages: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    estimatedProviderCosts: Schema.Array(MoneyAmount).annotate({
      description:
        "Recorded WhatsApp charges for the window's nonfailed messages, grouped by currency. The total includes pending deliveries and historical estimates. For sends billed through Samva, the recorded amount uses WhatsApp's USD list rate and is charged only on delivery.",
    }),
  }))();
export type WhatsappGetServiceWindowBilling400 = MalformedRequestError;
export const WhatsappGetServiceWindowBilling400 = MalformedRequestError;
export type WhatsappGetServiceWindowBilling401 = UnauthorizedError;
export const WhatsappGetServiceWindowBilling401 = UnauthorizedError;
export type WhatsappGetServiceWindowBilling403 = ForbiddenError;
export const WhatsappGetServiceWindowBilling403 = ForbiddenError;
export type WhatsappGetServiceWindowBilling404 = ResourceNotFoundError;
export const WhatsappGetServiceWindowBilling404 = ResourceNotFoundError;
export type WhatsappGetServiceWindowBilling422 = ValidationError;
export const WhatsappGetServiceWindowBilling422 = ValidationError;
export type WhatsappGetServiceWindowBilling500 = InternalError;
export const WhatsappGetServiceWindowBilling500 = InternalError;
export type WhatsappGetServiceWindowBilling504 = GatewayTimeoutError;
export const WhatsappGetServiceWindowBilling504 = GatewayTimeoutError;
export type WhatsappGetServiceWindowStatusQuery = {
  readonly customerPhone: string;
  readonly businessPhone: string;
};
export const WhatsappGetServiceWindowStatusQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    customerPhone: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\+[1-9]\\d{1,14}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\+[1-9]\\d{1,14}$",
      }),
    ),
    businessPhone: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\+[1-9]\\d{1,14}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\+[1-9]\\d{1,14}$",
      }),
    ),
  }))();
export type WhatsappGetServiceWindowStatus200 = {
  readonly serviceWindowId: WhatsAppServiceWindowId;
  readonly isServiceWindowActive: boolean;
  readonly isFreeEntryPointActive: boolean;
  readonly serviceWindowExpiresAt: string | null;
  readonly freeEntryPointExpiresAt: string | null;
};
export const WhatsappGetServiceWindowStatus200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    serviceWindowId: WhatsAppServiceWindowId,
    isServiceWindowActive: Schema.Boolean,
    isFreeEntryPointActive: Schema.Boolean,
    serviceWindowExpiresAt: Schema.Union([Schema.String, Schema.Null]),
    freeEntryPointExpiresAt: Schema.Union([Schema.String, Schema.Null]),
  }))();
export type WhatsappGetServiceWindowStatus400 = MalformedRequestError;
export const WhatsappGetServiceWindowStatus400 = MalformedRequestError;
export type WhatsappGetServiceWindowStatus401 = UnauthorizedError;
export const WhatsappGetServiceWindowStatus401 = UnauthorizedError;
export type WhatsappGetServiceWindowStatus403 = ForbiddenError;
export const WhatsappGetServiceWindowStatus403 = ForbiddenError;
export type WhatsappGetServiceWindowStatus404 = ResourceNotFoundError;
export const WhatsappGetServiceWindowStatus404 = ResourceNotFoundError;
export type WhatsappGetServiceWindowStatus422 = ValidationError;
export const WhatsappGetServiceWindowStatus422 = ValidationError;
export type WhatsappGetServiceWindowStatus500 = InternalError;
export const WhatsappGetServiceWindowStatus500 = InternalError;
export type WhatsappGetServiceWindowStatus504 = GatewayTimeoutError;
export const WhatsappGetServiceWindowStatus504 = GatewayTimeoutError;
export type WhatsappCreateSignupSessionRequestJson = {
  readonly namespaceId?: NamespaceId | null;
  readonly accountId?: WhatsAppAccountId | null;
};
export const WhatsappCreateSignupSessionRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    namespaceId: Schema.optionalKey(Schema.Union([NamespaceId, Schema.Null])),
    accountId: Schema.optionalKey(Schema.Union([WhatsAppAccountId, Schema.Null])),
  }))();
export type WhatsappCreateSignupSession201 = {
  readonly sessionId: string;
  readonly solutionId: string;
  readonly configurationId: string;
};
export const WhatsappCreateSignupSession201 = /* @__PURE__ */ (() =>
  Schema.Struct({
    sessionId: Schema.String.annotate({ format: "uuid" }).check(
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
    solutionId: Schema.String,
    configurationId: Schema.String,
  }))();
export type WhatsappCreateSignupSession400 = MalformedRequestError;
export const WhatsappCreateSignupSession400 = MalformedRequestError;
export type WhatsappCreateSignupSession401 = UnauthorizedError;
export const WhatsappCreateSignupSession401 = UnauthorizedError;
export type WhatsappCreateSignupSession403 = ForbiddenError;
export const WhatsappCreateSignupSession403 = ForbiddenError;
export type WhatsappCreateSignupSession404 = ResourceNotFoundError;
export const WhatsappCreateSignupSession404 = ResourceNotFoundError;
export type WhatsappCreateSignupSession422 = ValidationError;
export const WhatsappCreateSignupSession422 = ValidationError;
export type WhatsappCreateSignupSession500 = InternalError;
export const WhatsappCreateSignupSession500 = InternalError;
export type WhatsappCreateSignupSession504 = GatewayTimeoutError;
export const WhatsappCreateSignupSession504 = GatewayTimeoutError;
export type WhatsappGetSignupSessionStatusPathParams = { readonly sessionId: string };
export const WhatsappGetSignupSessionStatusPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({
    sessionId: Schema.String.annotate({ format: "uuid" }).check(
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
export type WhatsappGetSignupSessionStatus200 =
  | { readonly status: "pending" }
  | {
      readonly status: "failed";
      readonly error: {
        readonly code:
          | "already_has_payment_method"
          | "billing_close"
          | "outstanding_balance"
          | "credit_line_share"
          | "credit_line_verification"
          | "webhook_subscription"
          | "user_assignment"
          | "phone_registration"
          | "use_business_app_signup"
          | "account_record"
          | "phone_record"
          | "sync_timeout"
          | "provider_unavailable"
          | "connection_refused";
        readonly message: string;
      };
    }
  | { readonly status: "unconfirmed"; readonly message: string }
  | {
      readonly status: "connected";
      readonly number: {
        readonly id: WhatsAppNumberId;
        readonly accountId: WhatsAppAccountId;
        readonly organizationId: string;
        readonly namespaceId: NamespaceId | null;
        readonly phoneNumber: string;
        readonly phoneNumberDisplay: string;
        readonly phoneNumberId: string;
        readonly displayName: string;
        readonly verificationStatus: "pending" | "verified" | "failed" | "suspended";
        readonly credentialStatus: "active" | "reconnect_required";
        readonly sendingLock: { readonly lockedAt: string; readonly reason: string } | null;
        readonly tokenExpiresAt: string | null;
        readonly isDefault: boolean;
        readonly webhookUrl: string | null;
        readonly qualityRating: "green" | "yellow" | "red" | "unknown";
        readonly messagingLimit: string | null;
        readonly currentLimit: number;
        readonly businessPortfolioId: string | null;
        readonly businessAppConnectedAt: string | null;
        readonly businessAppDisconnectedAt: string | null;
        readonly businessAppDisconnectReason:
          | "partnerRemoved"
          | "offboarded"
          | "accountDisconnected"
          | "businessDowngrade"
          | "changeNumber"
          | "companionInactivity"
          | "primaryInactivity"
          | "userReRegistered"
          | null;
        readonly contactsSyncRequestedAt: string | null;
        readonly historySyncStatus: "requested" | "importing" | "completed" | "declined" | null;
        readonly historySyncProgress: number | null;
        readonly isActive: boolean;
        readonly releasedAt?: string;
        readonly createdAt: string;
        readonly updatedAt: string;
      };
    };
export const WhatsappGetSignupSessionStatus200 = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Struct({ status: Schema.Literal("pending") }),
    Schema.Struct({
      status: Schema.Literal("failed"),
      error: Schema.Struct({
        code: Schema.Union([
          Schema.Literal("already_has_payment_method"),
          Schema.Literal("billing_close"),
          Schema.Literal("outstanding_balance"),
          Schema.Literal("credit_line_share"),
          Schema.Literal("credit_line_verification"),
          Schema.Literal("webhook_subscription"),
          Schema.Literal("user_assignment"),
          Schema.Literal("phone_registration"),
          Schema.Literal("use_business_app_signup"),
          Schema.Literal("account_record"),
          Schema.Literal("phone_record"),
          Schema.Literal("sync_timeout"),
          Schema.Literal("provider_unavailable"),
          Schema.Literal("connection_refused"),
        ]),
        message: Schema.String,
      }),
    }),
    Schema.Struct({ status: Schema.Literal("unconfirmed"), message: Schema.String }),
    Schema.Struct({
      status: Schema.Literal("connected"),
      number: Schema.Struct({
        id: WhatsAppNumberId,
        accountId: WhatsAppAccountId,
        organizationId: Schema.String,
        namespaceId: Schema.Union([NamespaceId, Schema.Null]),
        phoneNumber: Schema.String,
        phoneNumberDisplay: Schema.String.annotate({
          description: "The phone number formatted for display in international form.",
        }),
        phoneNumberId: Schema.String,
        displayName: Schema.String,
        verificationStatus: Schema.Union([
          Schema.Literal("pending"),
          Schema.Literal("verified"),
          Schema.Literal("failed"),
          Schema.Literal("suspended"),
        ]),
        credentialStatus: Schema.Union([
          Schema.Literal("active"),
          Schema.Literal("reconnect_required"),
        ]),
        sendingLock: Schema.Union([
          Schema.Struct({ lockedAt: Schema.String, reason: Schema.String }),
          Schema.Null,
        ]).annotate({
          description:
            "The account lock reported by WhatsApp when sending, or null. A later successful message status clears it.",
        }),
        tokenExpiresAt: Schema.Union([Schema.String, Schema.Null]),
        isDefault: Schema.Boolean,
        webhookUrl: Schema.Union([Schema.String, Schema.Null]),
        qualityRating: Schema.Union([
          Schema.Literal("green"),
          Schema.Literal("yellow"),
          Schema.Literal("red"),
          Schema.Literal("unknown"),
        ]),
        messagingLimit: Schema.Union([Schema.String, Schema.Null]),
        currentLimit: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
        businessPortfolioId: Schema.Union([Schema.String, Schema.Null]),
        businessAppConnectedAt: Schema.Union([Schema.String, Schema.Null]),
        businessAppDisconnectedAt: Schema.Union([Schema.String, Schema.Null]),
        businessAppDisconnectReason: Schema.Union([
          Schema.Union([
            Schema.Literal("partnerRemoved"),
            Schema.Literal("offboarded"),
            Schema.Literal("accountDisconnected"),
            Schema.Literal("businessDowngrade"),
            Schema.Literal("changeNumber"),
            Schema.Literal("companionInactivity"),
            Schema.Literal("primaryInactivity"),
            Schema.Literal("userReRegistered"),
          ]),
          Schema.Null,
        ]),
        contactsSyncRequestedAt: Schema.Union([Schema.String, Schema.Null]),
        historySyncStatus: Schema.Union([
          Schema.Union([
            Schema.Literal("requested"),
            Schema.Literal("importing"),
            Schema.Literal("completed"),
            Schema.Literal("declined"),
          ]),
          Schema.Null,
        ]),
        historySyncProgress: Schema.Union([
          Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
            .check(
              Schema.isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
            )
            .check(
              Schema.isLessThanOrEqualTo(100).annotate({
                expected: "a value less than or equal to 100",
              }),
            ),
          Schema.Null,
        ]),
        isActive: Schema.Boolean,
        releasedAt: Schema.optionalKey(Schema.String),
        createdAt: Schema.String,
        updatedAt: Schema.String,
      }),
    }),
  ]))();
export type WhatsappGetSignupSessionStatus400 = MalformedRequestError;
export const WhatsappGetSignupSessionStatus400 = MalformedRequestError;
export type WhatsappGetSignupSessionStatus401 = UnauthorizedError;
export const WhatsappGetSignupSessionStatus401 = UnauthorizedError;
export type WhatsappGetSignupSessionStatus403 = ForbiddenError;
export const WhatsappGetSignupSessionStatus403 = ForbiddenError;
export type WhatsappGetSignupSessionStatus404 = ResourceNotFoundError;
export const WhatsappGetSignupSessionStatus404 = ResourceNotFoundError;
export type WhatsappGetSignupSessionStatus422 = ValidationError;
export const WhatsappGetSignupSessionStatus422 = ValidationError;
export type WhatsappGetSignupSessionStatus500 = InternalError;
export const WhatsappGetSignupSessionStatus500 = InternalError;
export type WhatsappGetSignupSessionStatus504 = GatewayTimeoutError;
export const WhatsappGetSignupSessionStatus504 = GatewayTimeoutError;
export type WhatsappCompleteSignupSessionPathParams = { readonly sessionId: string };
export const WhatsappCompleteSignupSessionPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({
    sessionId: Schema.String.annotate({ format: "uuid" }).check(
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
export type WhatsappCompleteSignupSessionRequestJson =
  | {
      readonly prepareInbox?: true;
      readonly code: __SamvaRuntimeNonEmptySensitiveString;
      readonly wabaId: string;
      readonly event: "FINISH";
      readonly phoneNumberId: string;
    }
  | {
      readonly prepareInbox?: true;
      readonly code: __SamvaRuntimeNonEmptySensitiveString;
      readonly wabaId: string;
      readonly event: "FINISH_WHATSAPP_BUSINESS_APP_ONBOARDING";
      readonly phoneNumberId?: string;
    };
export const WhatsappCompleteSignupSessionRequestJson = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Struct({
      prepareInbox: Schema.optionalKey(
        Schema.Literal(true).annotate({
          description:
            "Prepare a shared mailbox when connecting from Today. Requires an organization-wide dashboard session with permission to manage mailboxes. Omit for API keys.",
        }),
      ),
      code: __SamvaRuntimeNonEmptySensitiveString,
      wabaId: Schema.String.check(
        Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
      ),
      event: Schema.Literal("FINISH"),
      phoneNumberId: Schema.String.check(
        Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
      ),
    }),
    Schema.Struct({
      prepareInbox: Schema.optionalKey(
        Schema.Literal(true).annotate({
          description:
            "Prepare a shared mailbox when connecting from Today. Requires an organization-wide dashboard session with permission to manage mailboxes. Omit for API keys.",
        }),
      ),
      code: __SamvaRuntimeNonEmptySensitiveString,
      wabaId: Schema.String.check(
        Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
      ),
      event: Schema.Literal("FINISH_WHATSAPP_BUSINESS_APP_ONBOARDING"),
      phoneNumberId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        ),
      ),
    }),
  ]))();
export type WhatsappCompleteSignupSession202 = { readonly sessionId: string };
export const WhatsappCompleteSignupSession202 = /* @__PURE__ */ (() =>
  Schema.Struct({
    sessionId: Schema.String.annotate({ format: "uuid" }).check(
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
export type WhatsappCompleteSignupSession400 = MalformedRequestError;
export const WhatsappCompleteSignupSession400 = MalformedRequestError;
export type WhatsappCompleteSignupSession401 = UnauthorizedError;
export const WhatsappCompleteSignupSession401 = UnauthorizedError;
export type WhatsappCompleteSignupSession402 = PaymentRequiredError;
export const WhatsappCompleteSignupSession402 = PaymentRequiredError;
export type WhatsappCompleteSignupSession403 = ForbiddenError;
export const WhatsappCompleteSignupSession403 = ForbiddenError;
export type WhatsappCompleteSignupSession404 = ResourceNotFoundError;
export const WhatsappCompleteSignupSession404 = ResourceNotFoundError;
export type WhatsappCompleteSignupSession409 = ConflictError;
export const WhatsappCompleteSignupSession409 = ConflictError;
export type WhatsappCompleteSignupSession422 = ValidationError;
export const WhatsappCompleteSignupSession422 = ValidationError;
export type WhatsappCompleteSignupSession500 = InternalError | CredentialsError;
export const WhatsappCompleteSignupSession500 = /* @__PURE__ */ (() =>
  Schema.Union([InternalError, CredentialsError]))();
export type WhatsappCompleteSignupSession502 = WhatsAppChannelError | BillingProviderError;
export const WhatsappCompleteSignupSession502 = /* @__PURE__ */ (() =>
  Schema.Union([WhatsAppChannelError, BillingProviderError]))();
export type WhatsappCompleteSignupSession504 = GatewayTimeoutError;
export const WhatsappCompleteSignupSession504 = GatewayTimeoutError;
export type WhatsappGetStatsQuery = { readonly startDate?: string; readonly endDate?: string };
export const WhatsappGetStatsQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    startDate: Schema.optionalKey(Schema.String),
    endDate: Schema.optionalKey(Schema.String),
  }))();
export type WhatsappGetStats200 = {
  readonly totalSent: number;
  readonly totalDelivered: number;
  readonly totalRead: number;
  readonly totalFailed: number;
  readonly deliveryRate: number;
  readonly readRate: number;
  readonly failureRate: number;
};
export const WhatsappGetStats200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    totalSent: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    totalDelivered: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    totalRead: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    totalFailed: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    deliveryRate: Schema.Finite.check(Schema.isFinite().annotate({ expected: "a finite number" })),
    readRate: Schema.Finite.check(Schema.isFinite().annotate({ expected: "a finite number" })),
    failureRate: Schema.Finite.check(Schema.isFinite().annotate({ expected: "a finite number" })),
  }))();
export type WhatsappGetStats400 = MalformedRequestError;
export const WhatsappGetStats400 = MalformedRequestError;
export type WhatsappGetStats401 = UnauthorizedError;
export const WhatsappGetStats401 = UnauthorizedError;
export type WhatsappGetStats403 = ForbiddenError;
export const WhatsappGetStats403 = ForbiddenError;
export type WhatsappGetStats422 = ValidationError;
export const WhatsappGetStats422 = ValidationError;
export type WhatsappGetStats500 = InternalError;
export const WhatsappGetStats500 = InternalError;
export type WhatsappGetStats504 = GatewayTimeoutError;
export const WhatsappGetStats504 = GatewayTimeoutError;
export type WhatsappGetTemplateStatsQuery = {
  readonly startDate?: string;
  readonly endDate?: string;
  readonly templateId?: TemplateId;
  readonly campaignId?: CampaignId;
  readonly journeyId?: JourneyId;
};
export const WhatsappGetTemplateStatsQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    startDate: Schema.optionalKey(Schema.String),
    endDate: Schema.optionalKey(Schema.String),
    templateId: Schema.optionalKey(TemplateId),
    campaignId: Schema.optionalKey(CampaignId),
    journeyId: Schema.optionalKey(JourneyId),
  }))();
export type WhatsappGetTemplateStats200 = WhatsAppTemplateStats;
export const WhatsappGetTemplateStats200 = WhatsAppTemplateStats;
export type WhatsappGetTemplateStats400 = MalformedRequestError;
export const WhatsappGetTemplateStats400 = MalformedRequestError;
export type WhatsappGetTemplateStats401 = UnauthorizedError;
export const WhatsappGetTemplateStats401 = UnauthorizedError;
export type WhatsappGetTemplateStats403 = ForbiddenError;
export const WhatsappGetTemplateStats403 = ForbiddenError;
export type WhatsappGetTemplateStats422 = ValidationError;
export const WhatsappGetTemplateStats422 = ValidationError;
export type WhatsappGetTemplateStats500 = InternalError;
export const WhatsappGetTemplateStats500 = InternalError;
export type WhatsappGetTemplateStats504 = GatewayTimeoutError;
export const WhatsappGetTemplateStats504 = GatewayTimeoutError;

export const WhatsappListAccountsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("whatsappListAccounts", "/v1/whatsapp/accounts", {
    query: WhatsappListAccountsQuery,
    success: WhatsappListAccounts200,
    error: [
      WhatsappListAccounts400.pipe(HttpApiSchema.status(400)),
      WhatsappListAccounts401.pipe(HttpApiSchema.status(401)),
      WhatsappListAccounts403.pipe(HttpApiSchema.status(403)),
      WhatsappListAccounts422.pipe(HttpApiSchema.status(422)),
      WhatsappListAccounts500,
      WhatsappListAccounts504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "whatsapp.listAccounts")
    .annotate(OpenApi.Summary, "List WhatsApp accounts")
    .annotate(
      OpenApi.Description,
      "Lists connected WhatsApp accounts in the organization, newest first. Pass nextCursor back as cursor to continue.",
    ))();
export const WhatsappGetAccountEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("whatsappGetAccount", "/v1/whatsapp/accounts/:accountId", {
    params: WhatsappGetAccountPathParams,
    success: WhatsappGetAccount200,
    error: [
      WhatsappGetAccount400.pipe(HttpApiSchema.status(400)),
      WhatsappGetAccount401.pipe(HttpApiSchema.status(401)),
      WhatsappGetAccount403.pipe(HttpApiSchema.status(403)),
      WhatsappGetAccount404.pipe(HttpApiSchema.status(404)),
      WhatsappGetAccount422.pipe(HttpApiSchema.status(422)),
      WhatsappGetAccount500,
      WhatsappGetAccount504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "whatsapp.getAccount")
    .annotate(OpenApi.Summary, "Get a WhatsApp account")
    .annotate(
      OpenApi.Description,
      "Returns an account by its Samva account ID, including its credential and sending status.",
    ))();
export const WhatsappGetMarketingLimitEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("whatsappGetMarketingLimit", "/v1/whatsapp/marketing-limit", {
    query: WhatsappGetMarketingLimitQuery,
    success: WhatsappGetMarketingLimit200,
    error: [
      WhatsappGetMarketingLimit400.pipe(HttpApiSchema.status(400)),
      WhatsappGetMarketingLimit401.pipe(HttpApiSchema.status(401)),
      WhatsappGetMarketingLimit403.pipe(HttpApiSchema.status(403)),
      WhatsappGetMarketingLimit404.pipe(HttpApiSchema.status(404)),
      WhatsappGetMarketingLimit422.pipe(HttpApiSchema.status(422)),
      WhatsappGetMarketingLimit500,
      WhatsappGetMarketingLimit504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "whatsapp.getMarketingLimit")
    .annotate(OpenApi.Summary, "Get the WhatsApp marketing limit")
    .annotate(
      OpenApi.Description,
      "Returns the marketing frequency limit of the organization or one namespace, how much of its rolling window the recorded history covers, and what it did or would have done since the current settings took effect. Omit namespaceId for the organization's own scope.",
    ))();
export const WhatsappUpdateMarketingLimitEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.put("whatsappUpdateMarketingLimit", "/v1/whatsapp/marketing-limit", {
    payload: WhatsappUpdateMarketingLimitRequestJson,
    success: WhatsappUpdateMarketingLimit200,
    error: [
      WhatsappUpdateMarketingLimit400.pipe(HttpApiSchema.status(400)),
      WhatsappUpdateMarketingLimit401.pipe(HttpApiSchema.status(401)),
      WhatsappUpdateMarketingLimit403.pipe(HttpApiSchema.status(403)),
      WhatsappUpdateMarketingLimit404.pipe(HttpApiSchema.status(404)),
      WhatsappUpdateMarketingLimit422.pipe(HttpApiSchema.status(422)),
      WhatsappUpdateMarketingLimit500,
      WhatsappUpdateMarketingLimit504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "whatsapp.updateMarketingLimit")
    .annotate(OpenApi.Summary, "Set the WhatsApp marketing limit")
    .annotate(
      OpenApi.Description,
      "Sets how many marketing messages one person may receive in a rolling 24 hours, and how many of those may be promotional. Requested alerts may use any remaining total. Preview first: enforce is accepted only from preview. Any change restarts the preview summary; recorded history is kept. These are local limits, never an estimate of what Meta will deliver.",
    ))();
export const WhatsappGetMediaDownloadUrlEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get(
    "whatsappGetMediaDownloadUrl",
    "/v1/whatsapp/media/:deliveryId/download-url",
    {
      params: WhatsappGetMediaDownloadUrlPathParams,
      success: WhatsappGetMediaDownloadUrl200,
      error: [
        WhatsappGetMediaDownloadUrl400.pipe(HttpApiSchema.status(400)),
        WhatsappGetMediaDownloadUrl401.pipe(HttpApiSchema.status(401)),
        WhatsappGetMediaDownloadUrl403.pipe(HttpApiSchema.status(403)),
        WhatsappGetMediaDownloadUrl404.pipe(HttpApiSchema.status(404)),
        WhatsappGetMediaDownloadUrl422.pipe(HttpApiSchema.status(422)),
        WhatsappGetMediaDownloadUrl500,
        WhatsappGetMediaDownloadUrl504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "whatsapp.getMediaDownloadUrl")
    .annotate(OpenApi.Summary, "Get a WhatsApp media download URL")
    .annotate(
      OpenApi.Description,
      "Returns a short-lived URL for the media an inbound WhatsApp delivery carried, when Samva stored it.",
    ))();
export const WhatsappListNumbersEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("whatsappListNumbers", "/v1/whatsapp/numbers", {
    query: WhatsappListNumbersQuery,
    success: WhatsappListNumbers200,
    error: [
      WhatsappListNumbers400.pipe(HttpApiSchema.status(400)),
      WhatsappListNumbers401.pipe(HttpApiSchema.status(401)),
      WhatsappListNumbers403.pipe(HttpApiSchema.status(403)),
      WhatsappListNumbers422.pipe(HttpApiSchema.status(422)),
      WhatsappListNumbers500,
      WhatsappListNumbers504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "whatsapp.listNumbers")
    .annotate(OpenApi.Summary, "List WhatsApp numbers")
    .annotate(
      OpenApi.Description,
      "Lists connected WhatsApp numbers, newest first. Pass nextCursor back as cursor to continue.",
    ))();
export const WhatsappGetNumberEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("whatsappGetNumber", "/v1/whatsapp/numbers/:numberId", {
    params: WhatsappGetNumberPathParams,
    success: WhatsappGetNumber200,
    error: [
      WhatsappGetNumber400.pipe(HttpApiSchema.status(400)),
      WhatsappGetNumber401.pipe(HttpApiSchema.status(401)),
      WhatsappGetNumber403.pipe(HttpApiSchema.status(403)),
      WhatsappGetNumber404.pipe(HttpApiSchema.status(404)),
      WhatsappGetNumber422.pipe(HttpApiSchema.status(422)),
      WhatsappGetNumber500,
      WhatsappGetNumber504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "whatsapp.getNumber")
    .annotate(OpenApi.Summary, "Get a WhatsApp number")
    .annotate(
      OpenApi.Description,
      "Returns a single connected WhatsApp number by its identifier.",
    ))();
export const WhatsappDisconnectNumberEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.delete("whatsappDisconnectNumber", "/v1/whatsapp/numbers/:numberId", {
    params: WhatsappDisconnectNumberPathParams,
    success: WhatsappDisconnectNumber200,
    error: [
      WhatsappDisconnectNumber400.pipe(HttpApiSchema.status(400)),
      WhatsappDisconnectNumber401.pipe(HttpApiSchema.status(401)),
      WhatsappDisconnectNumber403.pipe(HttpApiSchema.status(403)),
      WhatsappDisconnectNumber404.pipe(HttpApiSchema.status(404)),
      WhatsappDisconnectNumber422.pipe(HttpApiSchema.status(422)),
      WhatsappDisconnectNumber500,
      WhatsappDisconnectNumber504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "whatsapp.disconnectNumber")
    .annotate(OpenApi.Summary, "Disconnect a WhatsApp number")
    .annotate(OpenApi.Description, "Disconnects a WhatsApp number from the organization."))();
export const WhatsappUpdateNumberEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.patch("whatsappUpdateNumber", "/v1/whatsapp/numbers/:numberId", {
    params: WhatsappUpdateNumberPathParams,
    payload: WhatsappUpdateNumberRequestJson,
    success: WhatsappUpdateNumber200,
    error: [
      WhatsappUpdateNumber400.pipe(HttpApiSchema.status(400)),
      WhatsappUpdateNumber401.pipe(HttpApiSchema.status(401)),
      WhatsappUpdateNumber403.pipe(HttpApiSchema.status(403)),
      WhatsappUpdateNumber404.pipe(HttpApiSchema.status(404)),
      WhatsappUpdateNumber422.pipe(HttpApiSchema.status(422)),
      WhatsappUpdateNumber500,
      WhatsappUpdateNumber504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "whatsapp.updateNumber")
    .annotate(OpenApi.Summary, "Update a WhatsApp number")
    .annotate(
      OpenApi.Description,
      "Updates the display name or webhook settings of a connected WhatsApp number.",
    ))();
export const WhatsappGetNumberAnsweringEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("whatsappGetNumberAnswering", "/v1/whatsapp/numbers/:numberId/answering", {
    params: WhatsappGetNumberAnsweringPathParams,
    success: WhatsappGetNumberAnswering200,
    error: [
      WhatsappGetNumberAnswering400.pipe(HttpApiSchema.status(400)),
      WhatsappGetNumberAnswering401.pipe(HttpApiSchema.status(401)),
      WhatsappGetNumberAnswering403.pipe(HttpApiSchema.status(403)),
      WhatsappGetNumberAnswering404.pipe(HttpApiSchema.status(404)),
      WhatsappGetNumberAnswering422.pipe(HttpApiSchema.status(422)),
      WhatsappGetNumberAnswering500,
      WhatsappGetNumberAnswering504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "whatsapp.getNumberAnswering")
    .annotate(OpenApi.Summary, "Check who answers a WhatsApp number")
    .annotate(
      OpenApi.Description,
      "Returns who replies to customers on this number, anything stopping them, and whether a real conversation has confirmed it. It sends nothing and includes no message or customer details.",
    ))();
export const WhatsappReleaseNumberEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("whatsappReleaseNumber", "/v1/whatsapp/numbers/:numberId/release", {
    params: WhatsappReleaseNumberPathParams,
    payload: WhatsappReleaseNumberRequestJson,
    success: WhatsappReleaseNumber200,
    error: [
      WhatsappReleaseNumber400.pipe(HttpApiSchema.status(400)),
      WhatsappReleaseNumber401.pipe(HttpApiSchema.status(401)),
      WhatsappReleaseNumber403.pipe(HttpApiSchema.status(403)),
      WhatsappReleaseNumber404.pipe(HttpApiSchema.status(404)),
      WhatsappReleaseNumber409.pipe(HttpApiSchema.status(409)),
      WhatsappReleaseNumber422.pipe(HttpApiSchema.status(422)),
      WhatsappReleaseNumber500,
      WhatsappReleaseNumber504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "whatsapp.releaseNumber")
    .annotate(OpenApi.Summary, "Release a WhatsApp number to another organization")
    .annotate(
      OpenApi.Description,
      "Reserves a disconnected WhatsApp number for the named Samva organization. The recipient claims it through a new signup for the same WhatsApp account and number. The previous organization keeps its number history and loses access to reconnect it.",
    ))();
export const WhatsappSetDefaultNumberEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("whatsappSetDefaultNumber", "/v1/whatsapp/numbers/:numberId/set-default", {
    params: WhatsappSetDefaultNumberPathParams,
    success: WhatsappSetDefaultNumber200,
    error: [
      WhatsappSetDefaultNumber400.pipe(HttpApiSchema.status(400)),
      WhatsappSetDefaultNumber401.pipe(HttpApiSchema.status(401)),
      WhatsappSetDefaultNumber403.pipe(HttpApiSchema.status(403)),
      WhatsappSetDefaultNumber404.pipe(HttpApiSchema.status(404)),
      WhatsappSetDefaultNumber422.pipe(HttpApiSchema.status(422)),
      WhatsappSetDefaultNumber500,
      WhatsappSetDefaultNumber504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "whatsapp.setDefaultNumber")
    .annotate(OpenApi.Summary, "Set the default WhatsApp number")
    .annotate(
      OpenApi.Description,
      "Sets the default number for the number's organization or namespace and returns the updated number.",
    ))();
export const WhatsappSyncNumberStatusEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("whatsappSyncNumberStatus", "/v1/whatsapp/numbers/:numberId/sync", {
    params: WhatsappSyncNumberStatusPathParams,
    success: WhatsappSyncNumberStatus200,
    error: [
      WhatsappSyncNumberStatus400.pipe(HttpApiSchema.status(400)),
      WhatsappSyncNumberStatus401.pipe(HttpApiSchema.status(401)),
      WhatsappSyncNumberStatus403.pipe(HttpApiSchema.status(403)),
      WhatsappSyncNumberStatus404.pipe(HttpApiSchema.status(404)),
      WhatsappSyncNumberStatus422.pipe(HttpApiSchema.status(422)),
      WhatsappSyncNumberStatus500,
      WhatsappSyncNumberStatus502.pipe(HttpApiSchema.status(502)),
      WhatsappSyncNumberStatus504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "whatsapp.syncNumberStatus")
    .annotate(OpenApi.Summary, "Sync a WhatsApp number status")
    .annotate(
      OpenApi.Description,
      "Reads the number's quality rating, messaging limit, and registration from WhatsApp, and advances setup for a number that is ready.",
    ))();
export const WhatsappGetServiceWindowBillingEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("whatsappGetServiceWindowBilling", "/v1/whatsapp/service-window/billing", {
    query: WhatsappGetServiceWindowBillingQuery,
    success: WhatsappGetServiceWindowBilling200,
    error: [
      WhatsappGetServiceWindowBilling400.pipe(HttpApiSchema.status(400)),
      WhatsappGetServiceWindowBilling401.pipe(HttpApiSchema.status(401)),
      WhatsappGetServiceWindowBilling403.pipe(HttpApiSchema.status(403)),
      WhatsappGetServiceWindowBilling404.pipe(HttpApiSchema.status(404)),
      WhatsappGetServiceWindowBilling422.pipe(HttpApiSchema.status(422)),
      WhatsappGetServiceWindowBilling500,
      WhatsappGetServiceWindowBilling504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "whatsapp.getServiceWindowBilling")
    .annotate(OpenApi.Summary, "Get WhatsApp service window billing")
    .annotate(
      OpenApi.Description,
      "Returns message counts and recorded WhatsApp charges for a WhatsApp service window. The totals include pending deliveries. Samva charges the recorded amount only on delivery.",
    ))();
export const WhatsappGetServiceWindowStatusEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("whatsappGetServiceWindowStatus", "/v1/whatsapp/service-window/status", {
    query: WhatsappGetServiceWindowStatusQuery,
    success: WhatsappGetServiceWindowStatus200,
    error: [
      WhatsappGetServiceWindowStatus400.pipe(HttpApiSchema.status(400)),
      WhatsappGetServiceWindowStatus401.pipe(HttpApiSchema.status(401)),
      WhatsappGetServiceWindowStatus403.pipe(HttpApiSchema.status(403)),
      WhatsappGetServiceWindowStatus404.pipe(HttpApiSchema.status(404)),
      WhatsappGetServiceWindowStatus422.pipe(HttpApiSchema.status(422)),
      WhatsappGetServiceWindowStatus500,
      WhatsappGetServiceWindowStatus504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "whatsapp.getServiceWindowStatus")
    .annotate(OpenApi.Summary, "Get WhatsApp service window status")
    .annotate(
      OpenApi.Description,
      "Returns whether the service window and free entry point are active for a customer and business phone pair.",
    ))();
export const WhatsappCreateSignupSessionEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("whatsappCreateSignupSession", "/v1/whatsapp/signup-sessions", {
    payload: WhatsappCreateSignupSessionRequestJson,
    success: WhatsappCreateSignupSession201.pipe(HttpApiSchema.status(201)),
    error: [
      WhatsappCreateSignupSession400.pipe(HttpApiSchema.status(400)),
      WhatsappCreateSignupSession401.pipe(HttpApiSchema.status(401)),
      WhatsappCreateSignupSession403.pipe(HttpApiSchema.status(403)),
      WhatsappCreateSignupSession404.pipe(HttpApiSchema.status(404)),
      WhatsappCreateSignupSession422.pipe(HttpApiSchema.status(422)),
      WhatsappCreateSignupSession500,
      WhatsappCreateSignupSession504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "whatsapp.createSignupSession")
    .annotate(OpenApi.Summary, "Start a WhatsApp signup session")
    .annotate(
      OpenApi.Description,
      "Starts a session to connect a WhatsApp number in the selected scope. Use the returned session details to open signup.",
    ))();
export const WhatsappGetSignupSessionStatusEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("whatsappGetSignupSessionStatus", "/v1/whatsapp/signup-sessions/:sessionId", {
    params: WhatsappGetSignupSessionStatusPathParams,
    success: WhatsappGetSignupSessionStatus200,
    error: [
      WhatsappGetSignupSessionStatus400.pipe(HttpApiSchema.status(400)),
      WhatsappGetSignupSessionStatus401.pipe(HttpApiSchema.status(401)),
      WhatsappGetSignupSessionStatus403.pipe(HttpApiSchema.status(403)),
      WhatsappGetSignupSessionStatus404.pipe(HttpApiSchema.status(404)),
      WhatsappGetSignupSessionStatus422.pipe(HttpApiSchema.status(422)),
      WhatsappGetSignupSessionStatus500,
      WhatsappGetSignupSessionStatus504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "whatsapp.getSignupSessionStatus")
    .annotate(OpenApi.Summary, "Check WhatsApp signup status")
    .annotate(
      OpenApi.Description,
      "Returns a pending status, the connected number, a failure with recovery guidance, or `unconfirmed` when WhatsApp never confirmed the registration, for a signup session. A session whose completion has not arrived yet reads pending until the session expires, so a page can read the session ID it kept before completing. Read it again after a lost completion response instead of completing the session twice. Check the number before signing up again after `unconfirmed`, because a second signup could register it twice.",
    ))();
export const WhatsappCompleteSignupSessionEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post(
    "whatsappCompleteSignupSession",
    "/v1/whatsapp/signup-sessions/:sessionId/complete",
    {
      params: WhatsappCompleteSignupSessionPathParams,
      payload: WhatsappCompleteSignupSessionRequestJson,
      success: WhatsappCompleteSignupSession202.pipe(HttpApiSchema.status(202)),
      error: [
        WhatsappCompleteSignupSession400.pipe(HttpApiSchema.status(400)),
        WhatsappCompleteSignupSession401.pipe(HttpApiSchema.status(401)),
        WhatsappCompleteSignupSession402.pipe(HttpApiSchema.status(402)),
        WhatsappCompleteSignupSession403.pipe(HttpApiSchema.status(403)),
        WhatsappCompleteSignupSession404.pipe(HttpApiSchema.status(404)),
        WhatsappCompleteSignupSession409.pipe(HttpApiSchema.status(409)),
        WhatsappCompleteSignupSession422.pipe(HttpApiSchema.status(422)),
        WhatsappCompleteSignupSession500,
        WhatsappCompleteSignupSession502.pipe(HttpApiSchema.status(502)),
        WhatsappCompleteSignupSession504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "whatsapp.completeSignupSession")
    .annotate(OpenApi.Summary, "Complete a WhatsApp signup session")
    .annotate(
      OpenApi.Description,
      "Starts provisioning the selected WhatsApp number. Only Business app signup can omit phoneNumberId, and only when the account has exactly one number. Check the session status before using the number. A second completion returns 409.",
    ))();
export const WhatsappGetStatsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("whatsappGetStats", "/v1/whatsapp/stats", {
    query: WhatsappGetStatsQuery,
    success: WhatsappGetStats200,
    error: [
      WhatsappGetStats400.pipe(HttpApiSchema.status(400)),
      WhatsappGetStats401.pipe(HttpApiSchema.status(401)),
      WhatsappGetStats403.pipe(HttpApiSchema.status(403)),
      WhatsappGetStats422.pipe(HttpApiSchema.status(422)),
      WhatsappGetStats500,
      WhatsappGetStats504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "whatsapp.getStats")
    .annotate(OpenApi.Summary, "Get WhatsApp messaging stats")
    .annotate(
      OpenApi.Description,
      "Returns aggregate WhatsApp delivery, read, and failure statistics for the organization.",
    ))();
export const WhatsappGetTemplateStatsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("whatsappGetTemplateStats", "/v1/whatsapp/templates/stats", {
    query: WhatsappGetTemplateStatsQuery,
    success: WhatsappGetTemplateStats200,
    error: [
      WhatsappGetTemplateStats400.pipe(HttpApiSchema.status(400)),
      WhatsappGetTemplateStats401.pipe(HttpApiSchema.status(401)),
      WhatsappGetTemplateStats403.pipe(HttpApiSchema.status(403)),
      WhatsappGetTemplateStats422.pipe(HttpApiSchema.status(422)),
      WhatsappGetTemplateStats500,
      WhatsappGetTemplateStats504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "whatsapp.getTemplateStats")
    .annotate(OpenApi.Summary, "Get WhatsApp template stats")
    .annotate(
      OpenApi.Description,
      "Returns sent, delivered, read, and failed counts and recorded WhatsApp charges for each WhatsApp template, grouped by campaign, journey step, or direct send. Amounts include undelivered messages. Samva charges the recorded amount only on delivery. Filter by template, campaign, journey, or the time the message was created.",
    ))();
