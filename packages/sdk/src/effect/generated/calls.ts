// Auto-generated from OpenAPI; do not edit.

import type * as EffectBrand from "effect/Brand";
import { HttpApiEndpoint, HttpApiSchema, OpenApi } from "effect/http-api";
import * as Schema from "effect/Schema";

import {
  AgentId,
  ApiKeySecurityMiddleware,
  CallOutcome,
  CallOutcomeDefinition,
  ConflictError,
  ContactId,
  FlagDisabledError,
  ForbiddenError,
  GatewayTimeoutError,
  InternalError,
  JsonObject,
  MalformedRequestError,
  NamespaceId,
  ResourceNotFoundError,
  SmsPhoneNumberId,
  UnauthorizedError,
  ValidationError,
  WorkingHours,
} from "./shared";

export type CallStatus = "queued" | "dialing" | "in_progress" | "completed" | "canceled";
export const CallStatus = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Literal("queued"),
    Schema.Literal("dialing"),
    Schema.Literal("in_progress"),
    Schema.Literal("completed"),
    Schema.Literal("canceled"),
  ]).annotate({ identifier: "CallStatus" }))();
export type CallDirection = "outbound" | "inbound";
export const CallDirection = /* @__PURE__ */ (() =>
  Schema.Union([Schema.Literal("outbound"), Schema.Literal("inbound")]).annotate({
    identifier: "CallDirection",
  }))();
export type CallId = string & EffectBrand.Brand<"CallId">;
export const CallId = /* @__PURE__ */ (() =>
  Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^call_[0-9a-hjkmnp-tv-z]{16,24}$", "u")).annotate({
      expected: "a string matching the RegExp ^call_[0-9a-hjkmnp-tv-z]{16,24}$",
      identifier: "CallId",
    }),
  ).pipe(Schema.brand("CallId")))();
export type CallTranscriptEntry = {
  readonly speaker: "agent" | "contact";
  readonly text: string;
  readonly offsetMs: number;
  readonly interrupted?: boolean;
};
export const CallTranscriptEntry = /* @__PURE__ */ (() =>
  Schema.Struct({
    speaker: Schema.Union([Schema.Literal("agent"), Schema.Literal("contact")]),
    text: Schema.String.check(
      Schema.isMaxCodePoints(4000).annotate({ expected: "a string with at most 4000 code points" }),
    ).check(
      Schema.isMaxLength(4000).annotate({ expected: "a value with a length of at most 4000" }),
    ),
    offsetMs: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    interrupted: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "CallTranscriptEntry" }))();
export type CallRecording = { readonly url: string; readonly expiresAt: string };
export const CallRecording = /* @__PURE__ */ (() =>
  Schema.Struct({
    url: Schema.String.annotate({
      description:
        "A link that downloads the call's recording as MP3, with each party on its own channel.",
    }),
    expiresAt: Schema.String,
  }).annotate({ identifier: "CallRecording" }))();
export type Call = {
  readonly id: CallId;
  readonly namespaceId: NamespaceId | null;
  readonly agentId: AgentId;
  readonly contactId: ContactId | null;
  readonly direction: CallDirection;
  readonly phoneNumberId: SmsPhoneNumberId;
  readonly from: string;
  readonly to: string;
  readonly status: CallStatus;
  readonly outcome: CallOutcome | null;
  readonly summary: string | null;
  readonly variables: JsonObject;
  readonly outcomes: globalThis.ReadonlyArray<CallOutcomeDefinition>;
  readonly window: WorkingHours | null;
  readonly maxAttempts: number;
  readonly attempts: number;
  readonly nextAttemptAt: string | null;
  readonly answeredAt: string | null;
  readonly endedAt: string | null;
  readonly durationSeconds: number;
  readonly transcript: globalThis.ReadonlyArray<CallTranscriptEntry> | null;
  readonly recorded: boolean;
  readonly createdAt: string;
  readonly updatedAt: string;
};
export const Call = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: CallId,
    namespaceId: Schema.Union([NamespaceId, Schema.Null]),
    agentId: AgentId,
    contactId: Schema.Union([ContactId, Schema.Null]),
    direction: CallDirection,
    phoneNumberId: SmsPhoneNumberId,
    from: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\+[1-9]\\d{1,14}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\+[1-9]\\d{1,14}$",
      }),
    ),
    to: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\+[1-9]\\d{1,14}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\+[1-9]\\d{1,14}$",
      }),
    ),
    status: CallStatus,
    outcome: Schema.Union([CallOutcome, Schema.Null]),
    summary: Schema.Union([Schema.String, Schema.Null]),
    variables: JsonObject,
    outcomes: Schema.Array(CallOutcomeDefinition),
    window: Schema.Union([WorkingHours, Schema.Null]),
    maxAttempts: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    attempts: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    nextAttemptAt: Schema.Union([Schema.String, Schema.Null]),
    answeredAt: Schema.Union([Schema.String, Schema.Null]),
    endedAt: Schema.Union([Schema.String, Schema.Null]),
    durationSeconds: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    transcript: Schema.Union([
      Schema.Array(CallTranscriptEntry).check(
        Schema.isMaxLength(2000).annotate({ expected: "a value with a length of at most 2000" }),
      ),
      Schema.Null,
    ]),
    recorded: Schema.Boolean,
    createdAt: Schema.String,
    updatedAt: Schema.String,
  }).annotate({ identifier: "Call" }))();
export type CallList = {
  readonly items: globalThis.ReadonlyArray<Call>;
  readonly nextCursor: string | null;
};
export const CallList = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(Call),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "CallList" }))();
export type CallsListQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
  readonly namespaceId?: NamespaceId;
  readonly agentId?: AgentId;
  readonly status?: CallStatus;
  readonly direction?: CallDirection;
};
export const CallsListQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.annotate({ description: "Items per page, at most 100." })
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
    namespaceId: Schema.optionalKey(NamespaceId),
    agentId: Schema.optionalKey(AgentId),
    status: Schema.optionalKey(CallStatus),
    direction: Schema.optionalKey(CallDirection),
  }))();
export type CallsList200 = CallList;
export const CallsList200 = CallList;
export type CallsList400 = MalformedRequestError;
export const CallsList400 = MalformedRequestError;
export type CallsList401 = UnauthorizedError;
export const CallsList401 = UnauthorizedError;
export type CallsList403 = FlagDisabledError | ForbiddenError;
export const CallsList403 = /* @__PURE__ */ (() =>
  Schema.Union([FlagDisabledError, ForbiddenError]))();
export type CallsList422 = ValidationError;
export const CallsList422 = ValidationError;
export type CallsList500 = InternalError;
export const CallsList500 = InternalError;
export type CallsList504 = GatewayTimeoutError;
export const CallsList504 = GatewayTimeoutError;
export type CallsPlaceHeaders = { readonly "idempotency-key"?: string };
export const CallsPlaceHeaders = /* @__PURE__ */ (() =>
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
export type CallsPlaceRequestJson = {
  readonly agentId: AgentId;
  readonly from: string;
  readonly to: string;
  readonly variables?: JsonObject | null;
  readonly outcomes: globalThis.ReadonlyArray<CallOutcomeDefinition>;
  readonly window?: WorkingHours | null;
  readonly maxAttempts?: number | null;
};
export const CallsPlaceRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    agentId: AgentId,
    from: Schema.String.annotate({
      description: "One of your phone numbers that has voice turned on, in E.164 format.",
    }).check(
      Schema.isPattern(new globalThis.RegExp("^\\+[1-9]\\d{1,14}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\+[1-9]\\d{1,14}$",
      }),
    ),
    to: Schema.String.annotate({ description: "The number to call, in E.164 format." }).check(
      Schema.isPattern(new globalThis.RegExp("^\\+[1-9]\\d{1,14}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\+[1-9]\\d{1,14}$",
      }),
    ),
    variables: Schema.optionalKey(
      Schema.Union([JsonObject, Schema.Null]).annotate({
        description:
          "Values the agent may use in the conversation, such as an order number or a delivery address.",
      }),
    ),
    outcomes: Schema.Array(CallOutcomeDefinition)
      .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
      .check(Schema.isMaxLength(20).annotate({ expected: "a value with a length of at most 20" })),
    window: Schema.optionalKey(
      Schema.Union([WorkingHours, Schema.Null]).annotate({
        description:
          "When the call may ring, as weekday ranges in the contact's time zone. Omit to ring at once.",
      }),
    ),
    maxAttempts: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          )
          .check(
            Schema.isLessThanOrEqualTo(5).annotate({ expected: "a value less than or equal to 5" }),
          ),
        Schema.Null,
      ]).annotate({
        description:
          "How many times to dial when nobody answers, the line is busy, or voicemail picks up. Defaults to 1.",
      }),
    ),
  }))();
export type CallsPlace201 = Call;
export const CallsPlace201 = Call;
export type CallsPlace400 = MalformedRequestError;
export const CallsPlace400 = MalformedRequestError;
export type CallsPlace401 = UnauthorizedError;
export const CallsPlace401 = UnauthorizedError;
export type CallsPlace403 = FlagDisabledError | ForbiddenError;
export const CallsPlace403 = /* @__PURE__ */ (() =>
  Schema.Union([FlagDisabledError, ForbiddenError]))();
export type CallsPlace404 = ResourceNotFoundError;
export const CallsPlace404 = ResourceNotFoundError;
export type CallsPlace409 = ConflictError;
export const CallsPlace409 = ConflictError;
export type CallsPlace422 = ValidationError;
export const CallsPlace422 = ValidationError;
export type CallsPlace500 = InternalError;
export const CallsPlace500 = InternalError;
export type CallsPlace504 = GatewayTimeoutError;
export const CallsPlace504 = GatewayTimeoutError;
export type CallsGetPathParams = { readonly id: CallId };
export const CallsGetPathParams = /* @__PURE__ */ (() => Schema.Struct({ id: CallId }))();
export type CallsGet200 = Call;
export const CallsGet200 = Call;
export type CallsGet400 = MalformedRequestError;
export const CallsGet400 = MalformedRequestError;
export type CallsGet401 = UnauthorizedError;
export const CallsGet401 = UnauthorizedError;
export type CallsGet403 = FlagDisabledError | ForbiddenError;
export const CallsGet403 = /* @__PURE__ */ (() =>
  Schema.Union([FlagDisabledError, ForbiddenError]))();
export type CallsGet404 = ResourceNotFoundError;
export const CallsGet404 = ResourceNotFoundError;
export type CallsGet422 = ValidationError;
export const CallsGet422 = ValidationError;
export type CallsGet500 = InternalError;
export const CallsGet500 = InternalError;
export type CallsGet504 = GatewayTimeoutError;
export const CallsGet504 = GatewayTimeoutError;
export type CallsCancelPathParams = { readonly id: CallId };
export const CallsCancelPathParams = /* @__PURE__ */ (() => Schema.Struct({ id: CallId }))();
export type CallsCancel200 = Call;
export const CallsCancel200 = Call;
export type CallsCancel400 = MalformedRequestError;
export const CallsCancel400 = MalformedRequestError;
export type CallsCancel401 = UnauthorizedError;
export const CallsCancel401 = UnauthorizedError;
export type CallsCancel403 = FlagDisabledError | ForbiddenError;
export const CallsCancel403 = /* @__PURE__ */ (() =>
  Schema.Union([FlagDisabledError, ForbiddenError]))();
export type CallsCancel404 = ResourceNotFoundError;
export const CallsCancel404 = ResourceNotFoundError;
export type CallsCancel409 = ConflictError;
export const CallsCancel409 = ConflictError;
export type CallsCancel422 = ValidationError;
export const CallsCancel422 = ValidationError;
export type CallsCancel500 = InternalError;
export const CallsCancel500 = InternalError;
export type CallsCancel504 = GatewayTimeoutError;
export const CallsCancel504 = GatewayTimeoutError;
export type CallsGetRecordingPathParams = { readonly id: CallId };
export const CallsGetRecordingPathParams = /* @__PURE__ */ (() => Schema.Struct({ id: CallId }))();
export type CallsGetRecording200 = CallRecording;
export const CallsGetRecording200 = CallRecording;
export type CallsGetRecording400 = MalformedRequestError;
export const CallsGetRecording400 = MalformedRequestError;
export type CallsGetRecording401 = UnauthorizedError;
export const CallsGetRecording401 = UnauthorizedError;
export type CallsGetRecording403 = FlagDisabledError | ForbiddenError;
export const CallsGetRecording403 = /* @__PURE__ */ (() =>
  Schema.Union([FlagDisabledError, ForbiddenError]))();
export type CallsGetRecording404 = ResourceNotFoundError;
export const CallsGetRecording404 = ResourceNotFoundError;
export type CallsGetRecording422 = ValidationError;
export const CallsGetRecording422 = ValidationError;
export type CallsGetRecording500 = InternalError;
export const CallsGetRecording500 = InternalError;
export type CallsGetRecording504 = GatewayTimeoutError;
export const CallsGetRecording504 = GatewayTimeoutError;

export const CallsListEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("callsList", "/v1/calls", {
    query: CallsListQuery,
    success: CallsList200,
    error: [
      CallsList400.pipe(HttpApiSchema.status(400)),
      CallsList401.pipe(HttpApiSchema.status(401)),
      CallsList403.pipe(HttpApiSchema.status(403)),
      CallsList422.pipe(HttpApiSchema.status(422)),
      CallsList500,
      CallsList504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "calls.list")
    .annotate(OpenApi.Summary, "List calls")
    .annotate(
      OpenApi.Description,
      "List calls newest first, optionally filtered by namespace, agent, status, or direction. Pass nextCursor as cursor with the same filters to continue.",
    ))();
export const CallsPlaceEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("callsPlace", "/v1/calls", {
    headers: CallsPlaceHeaders,
    payload: CallsPlaceRequestJson,
    success: CallsPlace201.pipe(HttpApiSchema.status(201)),
    error: [
      CallsPlace400.pipe(HttpApiSchema.status(400)),
      CallsPlace401.pipe(HttpApiSchema.status(401)),
      CallsPlace403.pipe(HttpApiSchema.status(403)),
      CallsPlace404.pipe(HttpApiSchema.status(404)),
      CallsPlace409.pipe(HttpApiSchema.status(409)),
      CallsPlace422.pipe(HttpApiSchema.status(422)),
      CallsPlace500,
      CallsPlace504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "calls.place")
    .annotate(OpenApi.Summary, "Place a call")
    .annotate(
      OpenApi.Description,
      "Queue a phone call from one of your numbers, held by a published agent. The call rings inside its window, is redialled up to maxAttempts times when nobody answers, and ends with one outcome. Subscribe to call.completed or poll the call to read it.",
    ))();
export const CallsGetEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("callsGet", "/v1/calls/:id", {
    params: CallsGetPathParams,
    success: CallsGet200,
    error: [
      CallsGet400.pipe(HttpApiSchema.status(400)),
      CallsGet401.pipe(HttpApiSchema.status(401)),
      CallsGet403.pipe(HttpApiSchema.status(403)),
      CallsGet404.pipe(HttpApiSchema.status(404)),
      CallsGet422.pipe(HttpApiSchema.status(422)),
      CallsGet500,
      CallsGet504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "calls.get")
    .annotate(OpenApi.Summary, "Get a call")
    .annotate(OpenApi.Description, "Read a call's status, attempts, outcome, and transcript."))();
export const CallsCancelEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("callsCancel", "/v1/calls/:id/cancel", {
    params: CallsCancelPathParams,
    success: CallsCancel200,
    error: [
      CallsCancel400.pipe(HttpApiSchema.status(400)),
      CallsCancel401.pipe(HttpApiSchema.status(401)),
      CallsCancel403.pipe(HttpApiSchema.status(403)),
      CallsCancel404.pipe(HttpApiSchema.status(404)),
      CallsCancel409.pipe(HttpApiSchema.status(409)),
      CallsCancel422.pipe(HttpApiSchema.status(422)),
      CallsCancel500,
      CallsCancel504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "calls.cancel")
    .annotate(OpenApi.Summary, "Cancel a call")
    .annotate(
      OpenApi.Description,
      "Stop a call that has not ended. A queued call never rings; a ringing or connected call is hung up. A call that already ended cannot be canceled.",
    ))();
export const CallsGetRecordingEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("callsGetRecording", "/v1/calls/:id/recording", {
    params: CallsGetRecordingPathParams,
    success: CallsGetRecording200,
    error: [
      CallsGetRecording400.pipe(HttpApiSchema.status(400)),
      CallsGetRecording401.pipe(HttpApiSchema.status(401)),
      CallsGetRecording403.pipe(HttpApiSchema.status(403)),
      CallsGetRecording404.pipe(HttpApiSchema.status(404)),
      CallsGetRecording422.pipe(HttpApiSchema.status(422)),
      CallsGetRecording500,
      CallsGetRecording504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "calls.getRecording")
    .annotate(OpenApi.Summary, "Get a call recording")
    .annotate(
      OpenApi.Description,
      "Get a short-lived link to a call's recording. A call that was never answered has no recording, and one that just ended may not have it yet.",
    ))();
