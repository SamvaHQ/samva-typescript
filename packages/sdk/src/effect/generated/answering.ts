// Auto-generated from OpenAPI; do not edit.

import type * as EffectBrand from "effect/Brand";
import { HttpApiEndpoint, HttpApiSchema, OpenApi } from "effect/http-api";
import * as Schema from "effect/Schema";

import {
  AgentId,
  AgentVersionId,
  AnsweringBlocker,
  AnsweringDestination,
  AnsweringHours,
  AnsweringPeriod,
  AnsweringPolicy,
  AnsweringTarget,
  ApiKeySecurityMiddleware,
  ConflictError,
  ForbiddenError,
  GatewayTimeoutError,
  InternalError,
  MalformedRequestError,
  NamespaceId,
  ResourceNotFoundError,
  UnauthorizedError,
  ValidationError,
} from "./shared";

export type AnsweringChangeId = string & EffectBrand.Brand<"AnsweringChangeId">;
export const AnsweringChangeId = /* @__PURE__ */ (() =>
  Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^achg_[0-9a-hjkmnp-tv-z]{16,24}$", "u")).annotate({
      expected: "a string matching the RegExp ^achg_[0-9a-hjkmnp-tv-z]{16,24}$",
      identifier: "AnsweringChangeId",
    }),
  ).pipe(Schema.brand("AnsweringChangeId")))();
export type AnsweringReason =
  | "scheduled"
  | "all_hours"
  | "single_responder"
  | "outgoing_only"
  | "reception"
  | "not_assigned"
  | "agent_missing"
  | "agent_unpublished"
  | "agent_unreachable"
  | "channel_unavailable";
export const AnsweringReason = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Literal("scheduled"),
    Schema.Literal("all_hours"),
    Schema.Literal("single_responder"),
    Schema.Literal("outgoing_only"),
    Schema.Literal("reception"),
    Schema.Literal("not_assigned"),
    Schema.Literal("agent_missing"),
    Schema.Literal("agent_unpublished"),
    Schema.Literal("agent_unreachable"),
    Schema.Literal("channel_unavailable"),
  ]).annotate({ identifier: "AnsweringReason" }))();
export type AnsweringChannel = "voice" | "whatsapp";
export const AnsweringChannel = /* @__PURE__ */ (() =>
  Schema.Union([Schema.Literal("voice"), Schema.Literal("whatsapp")]).annotate({
    identifier: "AnsweringChannel",
  }))();
export type AnsweringAgent = {
  readonly id: AgentId;
  readonly name: string;
  readonly versionId: AgentVersionId | null;
  readonly version: number | null;
};
export const AnsweringAgent = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: AgentId,
    name: Schema.String,
    versionId: Schema.Union([AgentVersionId, Schema.Null]),
    version: Schema.Union([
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
    ]).annotate({
      description: "The published version that would answer, or null when none is published.",
    }),
  }).annotate({ identifier: "AnsweringAgent" }))();
export type AnsweringCurrent = {
  readonly period: AnsweringPeriod;
  readonly target: AnsweringTarget | null;
  readonly agent: AnsweringAgent | null;
  readonly reason: AnsweringReason;
  readonly blocker: AnsweringBlocker | null;
  readonly until: string | null;
};
export const AnsweringCurrent = /* @__PURE__ */ (() =>
  Schema.Struct({
    period: AnsweringPeriod,
    target: Schema.Union([AnsweringTarget, Schema.Null]),
    agent: Schema.Union([AnsweringAgent, Schema.Null]),
    reason: AnsweringReason,
    blocker: Schema.Union([AnsweringBlocker, Schema.Null]),
    until: Schema.Union([Schema.String, Schema.Null]).annotate({
      description: "When the hours next change who answers. Null when they never do.",
    }),
  }).annotate({ identifier: "AnsweringCurrent" }))();
export type AnsweringSlot = {
  readonly period: AnsweringPeriod;
  readonly target: AnsweringTarget | null;
  readonly agent: AnsweringAgent | null;
  readonly blocker: AnsweringBlocker | null;
  readonly effectiveAt: string | null;
};
export const AnsweringSlot = /* @__PURE__ */ (() =>
  Schema.Struct({
    period: AnsweringPeriod,
    target: Schema.Union([AnsweringTarget, Schema.Null]),
    agent: Schema.Union([AnsweringAgent, Schema.Null]).annotate({
      description:
        "The agent `target` names. Null when no agent answers, when the agent was deleted, or when your credential cannot read it.",
    }),
    blocker: Schema.Union([AnsweringBlocker, Schema.Null]).annotate({
      description:
        "Why this choice cannot answer right now. No other agent answers in its place: the call shows as missed, or the message waits in the mailbox.",
    }),
    effectiveAt: Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        "Since when this choice has been in effect. Null when it was made before Samva recorded it.",
    }),
  }).annotate({ identifier: "AnsweringSlot" }))();
export type AnsweringAffectedDestination = {
  readonly destination: AnsweringDestination;
  readonly address: string;
  readonly label: string | null;
};
export const AnsweringAffectedDestination = /* @__PURE__ */ (() =>
  Schema.Struct({
    destination: AnsweringDestination,
    address: Schema.String,
    label: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "AnsweringAffectedDestination" }))();
export type AnsweringPreview = {
  readonly simulation: true;
  readonly destination: AnsweringDestination;
  readonly period: AnsweringPeriod;
  readonly target: AnsweringTarget | null;
  readonly agent: AnsweringAgent | null;
  readonly reason: AnsweringReason;
  readonly blocker: AnsweringBlocker | null;
  readonly until: string | null;
};
export const AnsweringPreview = /* @__PURE__ */ (() =>
  Schema.Struct({
    simulation: Schema.Literal(true).annotate({
      description: "Nothing was called, sent or recorded, and the live number was not checked.",
    }),
    destination: AnsweringDestination,
    period: AnsweringPeriod,
    target: Schema.Union([AnsweringTarget, Schema.Null]),
    agent: Schema.Union([AnsweringAgent, Schema.Null]),
    reason: AnsweringReason,
    blocker: Schema.Union([AnsweringBlocker, Schema.Null]),
    until: Schema.Union([Schema.String, Schema.Null]).annotate({
      description: "When the hours next change who answers. Null when they never do.",
    }),
  }).annotate({ identifier: "AnsweringPreview" }))();
export type AnsweringRoute = {
  readonly destination: AnsweringDestination;
  readonly address: string;
  readonly label: string | null;
  readonly namespaceId: NamespaceId | null;
  readonly connection: "connected" | "disconnected";
  readonly connectionGeneration: string;
  readonly managed: boolean;
  readonly revision: string;
  readonly scheduleRevision: number | null;
  readonly policy: AnsweringPolicy | null;
  readonly current: AnsweringCurrent;
  readonly slots: globalThis.ReadonlyArray<AnsweringSlot>;
};
export const AnsweringRoute = /* @__PURE__ */ (() =>
  Schema.Struct({
    destination: AnsweringDestination,
    address: Schema.String.annotate({ description: "The number customers call or message." }),
    label: Schema.Union([Schema.String, Schema.Null]),
    namespaceId: Schema.Union([NamespaceId, Schema.Null]).annotate({
      description:
        "The number's namespace, or null outside one. An agent in a namespace can answer only that namespace's numbers.",
    }),
    connection: Schema.Union([Schema.Literal("connected"), Schema.Literal("disconnected")]),
    connectionGeneration: Schema.String.annotate({
      description:
        "Changes when the number is connected again. Compare it for equality only; it carries no other meaning.",
    }),
    managed: Schema.Boolean.annotate({
      description:
        "Whether answering rules decide who answers. False when the number keeps the one agent assigned to it.",
    }),
    revision: Schema.String.annotate({
      description:
        "The state you read. Send it back as `expectedRevision` when you change the rules.",
    }),
    scheduleRevision: Schema.Union([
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
    ]).annotate({
      description:
        "The revision of the weekly hours these rules follow. It changes only when the hours do. Null when the choice applies at every hour.",
    }),
    policy: Schema.Union([AnsweringPolicy, Schema.Null]).annotate({
      description: "The choices in effect. Null when nobody is assigned.",
    }),
    current: AnsweringCurrent,
    slots: Schema.Array(AnsweringSlot),
  }).annotate({ identifier: "AnsweringRoute" }))();
export type AnsweringSchedule = {
  readonly revision: number | null;
  readonly hours: AnsweringHours | null;
  readonly updatedAt: string | null;
  readonly destinations: globalThis.ReadonlyArray<AnsweringAffectedDestination>;
};
export const AnsweringSchedule = /* @__PURE__ */ (() =>
  Schema.Struct({
    revision: Schema.Union([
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
    ]).annotate({ description: "Send it back as `expectedRevision`. Null until hours are saved." }),
    hours: Schema.Union([AnsweringHours, Schema.Null]),
    updatedAt: Schema.Union([Schema.String, Schema.Null]),
    destinations: Schema.Array(AnsweringAffectedDestination).annotate({
      description: "The numbers whose rules follow these hours, among those you can read.",
    }),
  }).annotate({ identifier: "AnsweringSchedule" }))();
export type AnsweringRouteChange = {
  readonly changeId: AnsweringChangeId;
  readonly changedAt: string;
  readonly replayed: boolean;
  readonly route: AnsweringRoute;
};
export const AnsweringRouteChange = /* @__PURE__ */ (() =>
  Schema.Struct({
    changeId: AnsweringChangeId,
    changedAt: Schema.String,
    replayed: Schema.Boolean.annotate({
      description: "Whether this key had already made the change. The change was not made again.",
    }),
    route: AnsweringRoute,
  }).annotate({ identifier: "AnsweringRouteChange" }))();
export type AnsweringHoursChange = {
  readonly changeId: AnsweringChangeId;
  readonly changedAt: string;
  readonly replayed: boolean;
  readonly schedule: AnsweringSchedule;
};
export const AnsweringHoursChange = /* @__PURE__ */ (() =>
  Schema.Struct({
    changeId: AnsweringChangeId,
    changedAt: Schema.String,
    replayed: Schema.Boolean.annotate({
      description: "Whether this key had already made the change. The change was not made again.",
    }),
    schedule: AnsweringSchedule,
  }).annotate({ identifier: "AnsweringHoursChange" }))();
export type AnsweringGetHours200 = AnsweringSchedule;
export const AnsweringGetHours200 = AnsweringSchedule;
export type AnsweringGetHours400 = MalformedRequestError;
export const AnsweringGetHours400 = MalformedRequestError;
export type AnsweringGetHours401 = UnauthorizedError;
export const AnsweringGetHours401 = UnauthorizedError;
export type AnsweringGetHours403 = ForbiddenError;
export const AnsweringGetHours403 = ForbiddenError;
export type AnsweringGetHours422 = ValidationError;
export const AnsweringGetHours422 = ValidationError;
export type AnsweringGetHours500 = InternalError;
export const AnsweringGetHours500 = InternalError;
export type AnsweringGetHours504 = GatewayTimeoutError;
export const AnsweringGetHours504 = GatewayTimeoutError;
export type AnsweringReplaceHoursHeaders = { readonly "idempotency-key": string };
export const AnsweringReplaceHoursHeaders = /* @__PURE__ */ (() =>
  Schema.Struct({
    "idempotency-key": Schema.String.annotate({
      description:
        "Required key that makes the change once. Repeating the request with the same key and body returns the change already made. Reusing the key with another body returns 409.",
    })
      .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
      .check(
        Schema.isMaxCodePoints(255).annotate({ expected: "a string with at most 255 code points" }),
      )
      .check(
        Schema.isMaxLength(255).annotate({ expected: "a value with a length of at most 255" }),
      ),
  }))();
export type AnsweringReplaceHoursRequestJson = {
  readonly expectedRevision: number | null;
  readonly hours: AnsweringHours;
  readonly expectedDestinations?: globalThis.ReadonlyArray<string>;
};
export const AnsweringReplaceHoursRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    expectedRevision: Schema.Union([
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
    hours: AnsweringHours,
    expectedDestinations: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          "The IDs of the numbers you saw following these hours, in any order. The change is refused when a different set follows them now.",
      }),
    ),
  }))();
export type AnsweringReplaceHours200 = AnsweringHoursChange;
export const AnsweringReplaceHours200 = AnsweringHoursChange;
export type AnsweringReplaceHours400 = MalformedRequestError;
export const AnsweringReplaceHours400 = MalformedRequestError;
export type AnsweringReplaceHours401 = UnauthorizedError;
export const AnsweringReplaceHours401 = UnauthorizedError;
export type AnsweringReplaceHours403 = ForbiddenError;
export const AnsweringReplaceHours403 = ForbiddenError;
export type AnsweringReplaceHours409 = ConflictError;
export const AnsweringReplaceHours409 = ConflictError;
export type AnsweringReplaceHours422 = ValidationError;
export const AnsweringReplaceHours422 = ValidationError;
export type AnsweringReplaceHours500 = InternalError;
export const AnsweringReplaceHours500 = InternalError;
export type AnsweringReplaceHours504 = GatewayTimeoutError;
export const AnsweringReplaceHours504 = GatewayTimeoutError;
export type AnsweringPreviewRequestJson = {
  readonly destination: AnsweringDestination;
  readonly at: string;
  readonly policy?: AnsweringPolicy;
  readonly hours?: AnsweringHours;
  readonly unavailable?: boolean;
};
export const AnsweringPreviewRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    destination: AnsweringDestination,
    at: Schema.String,
    policy: Schema.optionalKey(AnsweringPolicy),
    hours: Schema.optionalKey(AnsweringHours),
    unavailable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "Preview what happens when the chosen agent cannot answer.",
      }),
    ),
  }))();
export type AnsweringPreview200 = AnsweringPreview;
export const AnsweringPreview200 = AnsweringPreview;
export type AnsweringPreview400 = MalformedRequestError;
export const AnsweringPreview400 = MalformedRequestError;
export type AnsweringPreview401 = UnauthorizedError;
export const AnsweringPreview401 = UnauthorizedError;
export type AnsweringPreview403 = ForbiddenError;
export const AnsweringPreview403 = ForbiddenError;
export type AnsweringPreview404 = ResourceNotFoundError;
export const AnsweringPreview404 = ResourceNotFoundError;
export type AnsweringPreview422 = ValidationError;
export const AnsweringPreview422 = ValidationError;
export type AnsweringPreview500 = InternalError;
export const AnsweringPreview500 = InternalError;
export type AnsweringPreview504 = GatewayTimeoutError;
export const AnsweringPreview504 = GatewayTimeoutError;
export type AnsweringListRoutes200 = globalThis.ReadonlyArray<AnsweringRoute>;
export const AnsweringListRoutes200 = /* @__PURE__ */ (() => Schema.Array(AnsweringRoute))();
export type AnsweringListRoutes400 = MalformedRequestError;
export const AnsweringListRoutes400 = MalformedRequestError;
export type AnsweringListRoutes401 = UnauthorizedError;
export const AnsweringListRoutes401 = UnauthorizedError;
export type AnsweringListRoutes403 = ForbiddenError;
export const AnsweringListRoutes403 = ForbiddenError;
export type AnsweringListRoutes422 = ValidationError;
export const AnsweringListRoutes422 = ValidationError;
export type AnsweringListRoutes500 = InternalError;
export const AnsweringListRoutes500 = InternalError;
export type AnsweringListRoutes504 = GatewayTimeoutError;
export const AnsweringListRoutes504 = GatewayTimeoutError;
export type AnsweringGetRoutePathParams = {
  readonly channel: AnsweringChannel;
  readonly destinationId: string;
};
export const AnsweringGetRoutePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({
    channel: AnsweringChannel,
    destinationId: Schema.String.annotate({
      description:
        "The phone number's ID for `voice`, or the mailbox endpoint's ID for `whatsapp`.",
    }),
  }))();
export type AnsweringGetRoute200 = AnsweringRoute;
export const AnsweringGetRoute200 = AnsweringRoute;
export type AnsweringGetRoute400 = MalformedRequestError;
export const AnsweringGetRoute400 = MalformedRequestError;
export type AnsweringGetRoute401 = UnauthorizedError;
export const AnsweringGetRoute401 = UnauthorizedError;
export type AnsweringGetRoute403 = ForbiddenError;
export const AnsweringGetRoute403 = ForbiddenError;
export type AnsweringGetRoute404 = ResourceNotFoundError;
export const AnsweringGetRoute404 = ResourceNotFoundError;
export type AnsweringGetRoute422 = ValidationError;
export const AnsweringGetRoute422 = ValidationError;
export type AnsweringGetRoute500 = InternalError;
export const AnsweringGetRoute500 = InternalError;
export type AnsweringGetRoute504 = GatewayTimeoutError;
export const AnsweringGetRoute504 = GatewayTimeoutError;
export type AnsweringReplaceRoutePathParams = {
  readonly channel: AnsweringChannel;
  readonly destinationId: string;
};
export const AnsweringReplaceRoutePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({
    channel: AnsweringChannel,
    destinationId: Schema.String.annotate({
      description:
        "The phone number's ID for `voice`, or the mailbox endpoint's ID for `whatsapp`.",
    }),
  }))();
export type AnsweringReplaceRouteHeaders = { readonly "idempotency-key": string };
export const AnsweringReplaceRouteHeaders = /* @__PURE__ */ (() =>
  Schema.Struct({
    "idempotency-key": Schema.String.annotate({
      description:
        "Required key that makes the change once. Repeating the request with the same key and body returns the change already made. Reusing the key with another body returns 409.",
    })
      .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
      .check(
        Schema.isMaxCodePoints(255).annotate({ expected: "a string with at most 255 code points" }),
      )
      .check(
        Schema.isMaxLength(255).annotate({ expected: "a value with a length of at most 255" }),
      ),
  }))();
export type AnsweringReplaceRouteRequestJson = {
  readonly expectedRevision: string;
  readonly policy: AnsweringPolicy;
  readonly transferFrom?: AgentId;
  readonly expectedScheduleRevision?: number | null;
  readonly expectedVersions?: { readonly [x: string]: number };
};
export const AnsweringReplaceRouteRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    expectedRevision: Schema.String,
    policy: AnsweringPolicy,
    transferFrom: Schema.optionalKey(AgentId),
    expectedScheduleRevision: Schema.optionalKey(
      Schema.Union([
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
      ]).annotate({
        description:
          "The revision of the weekly hours you saw. The change is refused when it uses open hours and after hours and the hours have changed since.",
      }),
    ),
    expectedVersions: Schema.optionalKey(
      Schema.Record(
        Schema.String,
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
      ).annotate({
        description:
          "The published version you saw for each agent you chose, by agent ID. The change is refused when one of them has published another since.",
      }),
    ),
  }))();
export type AnsweringReplaceRoute200 = AnsweringRouteChange;
export const AnsweringReplaceRoute200 = AnsweringRouteChange;
export type AnsweringReplaceRoute400 = MalformedRequestError;
export const AnsweringReplaceRoute400 = MalformedRequestError;
export type AnsweringReplaceRoute401 = UnauthorizedError;
export const AnsweringReplaceRoute401 = UnauthorizedError;
export type AnsweringReplaceRoute403 = ForbiddenError;
export const AnsweringReplaceRoute403 = ForbiddenError;
export type AnsweringReplaceRoute404 = ResourceNotFoundError;
export const AnsweringReplaceRoute404 = ResourceNotFoundError;
export type AnsweringReplaceRoute409 = ConflictError;
export const AnsweringReplaceRoute409 = ConflictError;
export type AnsweringReplaceRoute422 = ValidationError;
export const AnsweringReplaceRoute422 = ValidationError;
export type AnsweringReplaceRoute500 = InternalError;
export const AnsweringReplaceRoute500 = InternalError;
export type AnsweringReplaceRoute504 = GatewayTimeoutError;
export const AnsweringReplaceRoute504 = GatewayTimeoutError;
export type AnsweringReturnToSinglePathParams = {
  readonly channel: AnsweringChannel;
  readonly destinationId: string;
};
export const AnsweringReturnToSinglePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({
    channel: AnsweringChannel,
    destinationId: Schema.String.annotate({
      description:
        "The phone number's ID for `voice`, or the mailbox endpoint's ID for `whatsapp`.",
    }),
  }))();
export type AnsweringReturnToSingleHeaders = { readonly "idempotency-key": string };
export const AnsweringReturnToSingleHeaders = /* @__PURE__ */ (() =>
  Schema.Struct({
    "idempotency-key": Schema.String.annotate({
      description:
        "Required key that makes the change once. Repeating the request with the same key and body returns the change already made. Reusing the key with another body returns 409.",
    })
      .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
      .check(
        Schema.isMaxCodePoints(255).annotate({ expected: "a string with at most 255 code points" }),
      )
      .check(
        Schema.isMaxLength(255).annotate({ expected: "a value with a length of at most 255" }),
      ),
  }))();
export type AnsweringReturnToSingleRequestJson = {
  readonly expectedRevision: string;
  readonly agentId: AgentId | null;
};
export const AnsweringReturnToSingleRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    expectedRevision: Schema.String,
    agentId: Schema.Union([AgentId, Schema.Null]).annotate({
      description:
        "The agent that answers from now on, or null for nobody. A WhatsApp number returns only to an agent already published on it.",
    }),
  }))();
export type AnsweringReturnToSingle200 = AnsweringRouteChange;
export const AnsweringReturnToSingle200 = AnsweringRouteChange;
export type AnsweringReturnToSingle400 = MalformedRequestError;
export const AnsweringReturnToSingle400 = MalformedRequestError;
export type AnsweringReturnToSingle401 = UnauthorizedError;
export const AnsweringReturnToSingle401 = UnauthorizedError;
export type AnsweringReturnToSingle403 = ForbiddenError;
export const AnsweringReturnToSingle403 = ForbiddenError;
export type AnsweringReturnToSingle404 = ResourceNotFoundError;
export const AnsweringReturnToSingle404 = ResourceNotFoundError;
export type AnsweringReturnToSingle409 = ConflictError;
export const AnsweringReturnToSingle409 = ConflictError;
export type AnsweringReturnToSingle422 = ValidationError;
export const AnsweringReturnToSingle422 = ValidationError;
export type AnsweringReturnToSingle500 = InternalError;
export const AnsweringReturnToSingle500 = InternalError;
export type AnsweringReturnToSingle504 = GatewayTimeoutError;
export const AnsweringReturnToSingle504 = GatewayTimeoutError;

export const AnsweringGetHoursEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("answeringGetHours", "/v1/answering/hours", {
    success: AnsweringGetHours200,
    error: [
      AnsweringGetHours400.pipe(HttpApiSchema.status(400)),
      AnsweringGetHours401.pipe(HttpApiSchema.status(401)),
      AnsweringGetHours403.pipe(HttpApiSchema.status(403)),
      AnsweringGetHours422.pipe(HttpApiSchema.status(422)),
      AnsweringGetHours500,
      AnsweringGetHours504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "answering.getHours")
    .annotate(OpenApi.Summary, "Get answering hours")
    .annotate(
      OpenApi.Description,
      "Returns the weekly hours that decide who answers calls and WhatsApp messages, and the numbers that follow them. These hours never change when an agent may offer appointments.",
    ))();
export const AnsweringReplaceHoursEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.put("answeringReplaceHours", "/v1/answering/hours", {
    headers: AnsweringReplaceHoursHeaders,
    payload: AnsweringReplaceHoursRequestJson,
    success: AnsweringReplaceHours200,
    error: [
      AnsweringReplaceHours400.pipe(HttpApiSchema.status(400)),
      AnsweringReplaceHours401.pipe(HttpApiSchema.status(401)),
      AnsweringReplaceHours403.pipe(HttpApiSchema.status(403)),
      AnsweringReplaceHours409.pipe(HttpApiSchema.status(409)),
      AnsweringReplaceHours422.pipe(HttpApiSchema.status(422)),
      AnsweringReplaceHours500,
      AnsweringReplaceHours504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "answering.replaceHours")
    .annotate(OpenApi.Summary, "Replace answering hours")
    .annotate(
      OpenApi.Description,
      "Replaces the weekly hours for every number whose rules follow them. The opening minute counts as open and the closing minute as closed. Split overnight hours at midnight with a closing time of `24:00`. Calls and messages that already arrived keep the choice made for them.",
    ))();
export const AnsweringPreviewEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("answeringPreview", "/v1/answering/preview", {
    payload: AnsweringPreviewRequestJson,
    success: AnsweringPreview200,
    error: [
      AnsweringPreview400.pipe(HttpApiSchema.status(400)),
      AnsweringPreview401.pipe(HttpApiSchema.status(401)),
      AnsweringPreview403.pipe(HttpApiSchema.status(403)),
      AnsweringPreview404.pipe(HttpApiSchema.status(404)),
      AnsweringPreview422.pipe(HttpApiSchema.status(422)),
      AnsweringPreview500,
      AnsweringPreview504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "answering.preview")
    .annotate(OpenApi.Summary, "Preview who would answer")
    .annotate(
      OpenApi.Description,
      "Returns who would answer at the moment in `at`. Send `policy` or `hours` to try choices you have not saved, or omit them to use the saved ones. Nothing is called, sent or recorded.",
    ))();
export const AnsweringListRoutesEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("answeringListRoutes", "/v1/answering/routes", {
    success: AnsweringListRoutes200,
    error: [
      AnsweringListRoutes400.pipe(HttpApiSchema.status(400)),
      AnsweringListRoutes401.pipe(HttpApiSchema.status(401)),
      AnsweringListRoutes403.pipe(HttpApiSchema.status(403)),
      AnsweringListRoutes422.pipe(HttpApiSchema.status(422)),
      AnsweringListRoutes500,
      AnsweringListRoutes504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "answering.listRoutes")
    .annotate(OpenApi.Summary, "List who answers each number")
    .annotate(
      OpenApi.Description,
      "Returns every phone number with calling turned on and every WhatsApp number in a mailbox, with who answers it now and in each part of the week.",
    ))();
export const AnsweringGetRouteEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("answeringGetRoute", "/v1/answering/routes/:channel/:destinationId", {
    params: AnsweringGetRoutePathParams,
    success: AnsweringGetRoute200,
    error: [
      AnsweringGetRoute400.pipe(HttpApiSchema.status(400)),
      AnsweringGetRoute401.pipe(HttpApiSchema.status(401)),
      AnsweringGetRoute403.pipe(HttpApiSchema.status(403)),
      AnsweringGetRoute404.pipe(HttpApiSchema.status(404)),
      AnsweringGetRoute422.pipe(HttpApiSchema.status(422)),
      AnsweringGetRoute500,
      AnsweringGetRoute504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "answering.getRoute")
    .annotate(OpenApi.Summary, "Get who answers a number")
    .annotate(
      OpenApi.Description,
      "Returns who answers one number now, the choice for each part of the week, and why a choice cannot answer.",
    ))();
export const AnsweringReplaceRouteEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.put("answeringReplaceRoute", "/v1/answering/routes/:channel/:destinationId", {
    params: AnsweringReplaceRoutePathParams,
    headers: AnsweringReplaceRouteHeaders,
    payload: AnsweringReplaceRouteRequestJson,
    success: AnsweringReplaceRoute200,
    error: [
      AnsweringReplaceRoute400.pipe(HttpApiSchema.status(400)),
      AnsweringReplaceRoute401.pipe(HttpApiSchema.status(401)),
      AnsweringReplaceRoute403.pipe(HttpApiSchema.status(403)),
      AnsweringReplaceRoute404.pipe(HttpApiSchema.status(404)),
      AnsweringReplaceRoute409.pipe(HttpApiSchema.status(409)),
      AnsweringReplaceRoute422.pipe(HttpApiSchema.status(422)),
      AnsweringReplaceRoute500,
      AnsweringReplaceRoute504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "answering.replaceRoute")
    .annotate(OpenApi.Summary, "Replace who answers a number")
    .annotate(
      OpenApi.Description,
      "Sets who answers one number at every hour, or in open hours and after hours. Agents must be published. Rules take the number from the agent assigned to it, so name that agent in `transferFrom` when it no longer answers. When a chosen agent cannot answer, no other agent takes its place.",
    ))();
export const AnsweringReturnToSingleEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post(
    "answeringReturnToSingle",
    "/v1/answering/routes/:channel/:destinationId/single",
    {
      params: AnsweringReturnToSinglePathParams,
      headers: AnsweringReturnToSingleHeaders,
      payload: AnsweringReturnToSingleRequestJson,
      success: AnsweringReturnToSingle200,
      error: [
        AnsweringReturnToSingle400.pipe(HttpApiSchema.status(400)),
        AnsweringReturnToSingle401.pipe(HttpApiSchema.status(401)),
        AnsweringReturnToSingle403.pipe(HttpApiSchema.status(403)),
        AnsweringReturnToSingle404.pipe(HttpApiSchema.status(404)),
        AnsweringReturnToSingle409.pipe(HttpApiSchema.status(409)),
        AnsweringReturnToSingle422.pipe(HttpApiSchema.status(422)),
        AnsweringReturnToSingle500,
        AnsweringReturnToSingle504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "answering.returnToSingle")
    .annotate(OpenApi.Summary, "Remove a number's answering rules")
    .annotate(
      OpenApi.Description,
      "Removes the rules and gives the number to one agent, or to nobody. The weekly hours stay.",
    ))();
