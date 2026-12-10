// Auto-generated from OpenAPI; do not edit.

import type * as EffectBrand from "effect/Brand";
import { HttpApiEndpoint, HttpApiSchema, OpenApi } from "effect/http-api";
import * as Schema from "effect/Schema";

import {
  ApiKeySecurityMiddleware,
  ConflictError,
  ForbiddenError,
  GatewayTimeoutError,
  InternalError,
  JsonObject,
  MalformedRequestError,
  NamespaceId,
  OrganizationId,
  PolicyDecisionId,
  PolicyEffect,
  ResourceNotFoundError,
  UnauthorizedError,
  UserId,
  ValidationError,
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
      "Returns the exact calls, requester, decision and typed outcome. Use connectionId unchanged as the id of this OAuth connection’s policy. The original OAuth caller may read its own requests. An eligible approver may also read the request from a signed-in session. Once a pending request expires, its outcome is unavailable with reason expired.",
    ))();
export const ApprovalRequestsApproveEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("approvalRequestsApprove", "/v1/approval-requests/:id/approve", {
    params: ApprovalRequestsApprovePathParams,
    success: ApprovalRequestsApprove200,
    error: [
      ApprovalRequestsApprove400.pipe(HttpApiSchema.status(400)),
      ApprovalRequestsApprove401.pipe(HttpApiSchema.status(401)),
      ApprovalRequestsApprove403.pipe(HttpApiSchema.status(403)),
      ApprovalRequestsApprove404.pipe(HttpApiSchema.status(404)),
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
      "Only an eligible approver in a signed-in session may approve. Claims a pending request once and rechecks the original OAuth grant and membership before executing the exact calls. If the context changed, the outcome is unavailable and nothing ran. Repeating a decision returns the existing receipt. Check any partial failure with a safe read before retrying.",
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
      "Pass the connectionId from an approval request. Reviews the connection's pending requests in this organization one at a time. Each item carries its own outcome and can include the calls the approver was eligible to review. Requests requiring another approver remain pending. An intent answered in another session during the operation returns unavailable with reason answered.",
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
