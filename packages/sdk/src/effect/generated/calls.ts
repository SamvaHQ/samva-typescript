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
  ContactReferenceSummary,
  ForbiddenError,
  GatewayTimeoutError,
  InternalError,
  JsonObject,
  MalformedRequestError,
  NamespaceId,
  PaymentRequiredError,
  ResourceNotFoundError,
  SmsPhoneNumberId,
  UnauthorizedError,
  UserId,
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
export type CallHistoryView = "all" | "follow_up" | "missed";
export const CallHistoryView = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Literal("all"),
    Schema.Literal("follow_up"),
    Schema.Literal("missed"),
  ]).annotate({ identifier: "CallHistoryView" }))();
export type MissedCallAttemptId = string & EffectBrand.Brand<"MissedCallAttemptId">;
export const MissedCallAttemptId = /* @__PURE__ */ (() =>
  Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^cmiss_[0-9a-hjkmnp-tv-z]{16,24}$", "u")).annotate({
      expected: "a string matching the RegExp ^cmiss_[0-9a-hjkmnp-tv-z]{16,24}$",
      identifier: "MissedCallAttemptId",
    }),
  ).pipe(Schema.brand("MissedCallAttemptId")))();
export type MissedCallReason =
  | "agent_missing"
  | "agent_unavailable"
  | "agent_paused"
  | "usage_limit"
  | "lines_busy";
export const MissedCallReason = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Literal("agent_missing"),
    Schema.Literal("agent_unavailable"),
    Schema.Literal("agent_paused"),
    Schema.Literal("usage_limit"),
    Schema.Literal("lines_busy"),
  ]).annotate({ identifier: "MissedCallReason" }))();
export type CallFollowUpId = string & EffectBrand.Brand<"CallFollowUpId">;
export const CallFollowUpId = /* @__PURE__ */ (() =>
  Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^cfup_[0-9a-hjkmnp-tv-z]{16,24}$", "u")).annotate({
      expected: "a string matching the RegExp ^cfup_[0-9a-hjkmnp-tv-z]{16,24}$",
      identifier: "CallFollowUpId",
    }),
  ).pipe(Schema.brand("CallFollowUpId")))();
export type CallFollowUpReason = "callback_requested" | "message_taken" | "added";
export const CallFollowUpReason = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Literal("callback_requested"),
    Schema.Literal("message_taken"),
    Schema.Literal("added"),
  ]).annotate({ identifier: "CallFollowUpReason" }))();
export type CallFollowUpStatus = "open" | "claimed" | "handled";
export const CallFollowUpStatus = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Literal("open"),
    Schema.Literal("claimed"),
    Schema.Literal("handled"),
  ]).annotate({ identifier: "CallFollowUpStatus" }))();
export type CallHistoryCounts = {
  readonly all: number;
  readonly followUp: number;
  readonly missed: number;
};
export const CallHistoryCounts = /* @__PURE__ */ (() =>
  Schema.Struct({
    all: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    followUp: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    missed: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    description: "How many calls each view holds under the same filters, counted up to 1000.",
    identifier: "CallHistoryCounts",
  }))();
export type CallFollowUpMember = { readonly userId: UserId; readonly name: string };
export const CallFollowUpMember = /* @__PURE__ */ (() =>
  Schema.Struct({ userId: UserId, name: Schema.String }).annotate({
    identifier: "CallFollowUpMember",
  }))();
export type CallHistoryId = CallId | MissedCallAttemptId;
export const CallHistoryId = /* @__PURE__ */ (() =>
  Schema.Union([CallId, MissedCallAttemptId]).annotate({ identifier: "CallHistoryId" }))();
export type CallFollowUp = {
  readonly id: CallFollowUpId;
  readonly sourceId: CallHistoryId;
  readonly reason: CallFollowUpReason;
  readonly status: CallFollowUpStatus;
  readonly revision: number;
  readonly assignee: CallFollowUpMember | null;
  readonly handledBy: CallFollowUpMember | null;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly handledAt: string | null;
};
export const CallFollowUp = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: CallFollowUpId,
    sourceId: CallHistoryId,
    reason: CallFollowUpReason,
    status: CallFollowUpStatus,
    revision: Schema.Finite.annotate({
      description: "Changes with every transition. A change names the revision it was decided on.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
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
    assignee: Schema.Union([CallFollowUpMember, Schema.Null]).annotate({
      description:
        "Who took the request. Only signed-in members see it; it is null for other callers.",
    }),
    handledBy: Schema.Union([CallFollowUpMember, Schema.Null]).annotate({
      description:
        "Who marked the request handled. Only signed-in members see it; it is null for other callers.",
    }),
    createdAt: Schema.String,
    updatedAt: Schema.String,
    handledAt: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "CallFollowUp" }))();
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
export type CallHistoryItem = {
  readonly id: CallHistoryId;
  readonly kind: "call" | "missed_attempt";
  readonly namespaceId: NamespaceId | null;
  readonly direction: CallDirection;
  readonly from: string;
  readonly to: string;
  readonly phoneNumberId: SmsPhoneNumberId;
  readonly agentId: AgentId | null;
  readonly agentName: string | null;
  readonly contactId: ContactId | null;
  readonly contact: ContactReferenceSummary | null;
  readonly status: CallStatus;
  readonly outcome: CallOutcome | null;
  readonly missed: boolean;
  readonly missedReason: MissedCallReason | null;
  readonly summary: string | null;
  readonly request: string | null;
  readonly startedAt: string;
  readonly answeredAt: string | null;
  readonly endedAt: string | null;
  readonly durationSeconds: number;
  readonly recorded: boolean;
  readonly followUp: CallFollowUp | null;
};
export const CallHistoryItem = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: CallHistoryId,
    kind: Schema.Union([Schema.Literal("call"), Schema.Literal("missed_attempt")]).annotate({
      description:
        "`missed_attempt` is an inbound call no agent could take, so it has no call to read, cancel or play.",
    }),
    namespaceId: Schema.Union([NamespaceId, Schema.Null]),
    direction: CallDirection,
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
    phoneNumberId: SmsPhoneNumberId,
    agentId: Schema.Union([AgentId, Schema.Null]),
    agentName: Schema.Union([Schema.String, Schema.Null]),
    contactId: Schema.Union([ContactId, Schema.Null]),
    contact: Schema.Union([ContactReferenceSummary, Schema.Null]),
    status: CallStatus,
    outcome: Schema.Union([CallOutcome, Schema.Null]),
    missed: Schema.Boolean.annotate({
      description: "An inbound call that ended before anyone answered.",
    }),
    missedReason: Schema.Union([MissedCallReason, Schema.Null]).annotate({
      description:
        "Why no agent answered, when Samva declined the call. Null when the caller hung up.",
    }),
    summary: Schema.Union([Schema.String, Schema.Null]),
    request: Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        "What the team is asked to act on: the caller's request, as the agent wrote it down, and anything Samva asks for after the call. Null when there is neither.",
    }),
    startedAt: Schema.String,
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
    recorded: Schema.Boolean,
    followUp: Schema.Union([CallFollowUp, Schema.Null]),
  }).annotate({ identifier: "CallHistoryItem" }))();
export type CallList = {
  readonly items: globalThis.ReadonlyArray<Call>;
  readonly nextCursor: string | null;
};
export const CallList = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(Call),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "CallList" }))();
export type CallHistoryPage = {
  readonly items: globalThis.ReadonlyArray<CallHistoryItem>;
  readonly nextCursor: string | null;
  readonly counts: CallHistoryCounts | null;
};
export const CallHistoryPage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(CallHistoryItem),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
    counts: Schema.Union([CallHistoryCounts, Schema.Null]).annotate({
      description: "How many calls each view holds. Only the first page carries it.",
    }),
  }).annotate({ identifier: "CallHistoryPage" }))();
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
export type CallsList403 = ForbiddenError;
export const CallsList403 = ForbiddenError;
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
export type CallsPlace402 = PaymentRequiredError;
export const CallsPlace402 = PaymentRequiredError;
export type CallsPlace403 = ForbiddenError;
export const CallsPlace403 = ForbiddenError;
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
export type CallsGet403 = ForbiddenError;
export const CallsGet403 = ForbiddenError;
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
export type CallsCancel403 = ForbiddenError;
export const CallsCancel403 = ForbiddenError;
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
export type CallsGetRecording403 = ForbiddenError;
export const CallsGetRecording403 = ForbiddenError;
export type CallsGetRecording404 = ResourceNotFoundError;
export const CallsGetRecording404 = ResourceNotFoundError;
export type CallsGetRecording422 = ValidationError;
export const CallsGetRecording422 = ValidationError;
export type CallsGetRecording500 = InternalError;
export const CallsGetRecording500 = InternalError;
export type CallsGetRecording504 = GatewayTimeoutError;
export const CallsGetRecording504 = GatewayTimeoutError;
export type CallsListHistoryQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
  readonly after?: string;
  readonly before?: string;
  readonly view?: CallHistoryView;
  readonly q?: string;
  readonly direction?: CallDirection;
  readonly status?: CallStatus;
  readonly agentId?: AgentId;
  readonly phoneNumberId?: SmsPhoneNumberId;
  readonly contactId?: ContactId;
  readonly namespaceId?: NamespaceId;
};
export const CallsListHistoryQuery = /* @__PURE__ */ (() =>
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
    view: Schema.optionalKey(
      Schema.Union([CallHistoryView]).annotate({
        description:
          "`follow_up` keeps calls with a follow-up nobody has marked handled. `missed` keeps inbound calls that ended before anyone answered. Defaults to `all`.",
      }),
    ),
    q: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
          }),
        ).check(
          Schema.isMaxLength(100).annotate({ expected: "a value with a length of at most 100" }),
        ),
      ]).annotate({
        description:
          "Text from the contact's name, either phone number, your number's name, what the caller asked for, or the call's summary.",
      }),
    ),
    direction: Schema.optionalKey(CallDirection),
    status: Schema.optionalKey(CallStatus),
    agentId: Schema.optionalKey(AgentId),
    phoneNumberId: Schema.optionalKey(SmsPhoneNumberId),
    contactId: Schema.optionalKey(ContactId),
    namespaceId: Schema.optionalKey(NamespaceId),
  }))();
export type CallsListHistory200 = CallHistoryPage;
export const CallsListHistory200 = CallHistoryPage;
export type CallsListHistory400 = MalformedRequestError;
export const CallsListHistory400 = MalformedRequestError;
export type CallsListHistory401 = UnauthorizedError;
export const CallsListHistory401 = UnauthorizedError;
export type CallsListHistory403 = ForbiddenError;
export const CallsListHistory403 = ForbiddenError;
export type CallsListHistory422 = ValidationError;
export const CallsListHistory422 = ValidationError;
export type CallsListHistory500 = InternalError;
export const CallsListHistory500 = InternalError;
export type CallsListHistory504 = GatewayTimeoutError;
export const CallsListHistory504 = GatewayTimeoutError;
export type CallsGetHistoryPathParams = { readonly id: CallHistoryId };
export const CallsGetHistoryPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: CallHistoryId }))();
export type CallsGetHistory200 = CallHistoryItem;
export const CallsGetHistory200 = CallHistoryItem;
export type CallsGetHistory400 = MalformedRequestError;
export const CallsGetHistory400 = MalformedRequestError;
export type CallsGetHistory401 = UnauthorizedError;
export const CallsGetHistory401 = UnauthorizedError;
export type CallsGetHistory403 = ForbiddenError;
export const CallsGetHistory403 = ForbiddenError;
export type CallsGetHistory404 = ResourceNotFoundError;
export const CallsGetHistory404 = ResourceNotFoundError;
export type CallsGetHistory422 = ValidationError;
export const CallsGetHistory422 = ValidationError;
export type CallsGetHistory500 = InternalError;
export const CallsGetHistory500 = InternalError;
export type CallsGetHistory504 = GatewayTimeoutError;
export const CallsGetHistory504 = GatewayTimeoutError;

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
      CallsPlace402.pipe(HttpApiSchema.status(402)),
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
      "Queue a phone call from one of your numbers, held by a published agent. The call rings inside its window, is redialled up to maxAttempts times when nobody answers, and ends with one outcome. Subscribe to call.completed or poll the call to read it. Voice agents need a paid plan: on Free this answers 402 with resource `voice`.",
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
export const CallsListHistoryEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("callsListHistory", "/v1/calls/history", {
    query: CallsListHistoryQuery,
    success: CallsListHistory200,
    error: [
      CallsListHistory400.pipe(HttpApiSchema.status(400)),
      CallsListHistory401.pipe(HttpApiSchema.status(401)),
      CallsListHistory403.pipe(HttpApiSchema.status(403)),
      CallsListHistory422.pipe(HttpApiSchema.status(422)),
      CallsListHistory500,
      CallsListHistory504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "calls.listHistory")
    .annotate(OpenApi.Summary, "List call history")
    .annotate(
      OpenApi.Description,
      "List calls newest first without their transcripts, with who called, how each ended, and any follow-up it left. Includes inbound calls no agent could take, which have no call to read. Filters combine, and nextCursor continues with the same filters.",
    ))();
export const CallsGetHistoryEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("callsGetHistory", "/v1/calls/history/:id", {
    params: CallsGetHistoryPathParams,
    success: CallsGetHistory200,
    error: [
      CallsGetHistory400.pipe(HttpApiSchema.status(400)),
      CallsGetHistory401.pipe(HttpApiSchema.status(401)),
      CallsGetHistory403.pipe(HttpApiSchema.status(403)),
      CallsGetHistory404.pipe(HttpApiSchema.status(404)),
      CallsGetHistory422.pipe(HttpApiSchema.status(422)),
      CallsGetHistory500,
      CallsGetHistory504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "calls.getHistory")
    .annotate(OpenApi.Summary, "Get a call history entry")
    .annotate(
      OpenApi.Description,
      "Read one entry of the call history by its call or missed attempt id. Read the call itself for its transcript.",
    ))();
