// Auto-generated from OpenAPI; do not edit.

import type * as EffectBrand from "effect/Brand";
import { HttpApiEndpoint, HttpApiSchema, OpenApi } from "effect/http-api";
import * as Schema from "effect/Schema";

import {
  ApiKeySecurityMiddleware,
  ConflictError,
  FlagDisabledError,
  ForbiddenError,
  GatewayTimeoutError,
  InternalError,
  MalformedRequestError,
  NamespaceId,
  NamespaceMetadata,
  NamespacePortalLinkMetadata,
  NamespaceResourceType,
  OrganizationId,
  ResourceNotFoundError,
  SuccessResponse,
  UnauthorizedError,
  UserId,
  ValidationError,
  WhatsAppSetupLinkRedirectUrl,
  __SamvaRuntimeSensitiveString,
} from "./shared";

export type NamespacePortalLinkId = string & EffectBrand.Brand<"NamespacePortalLinkId">;
export const NamespacePortalLinkId = /* @__PURE__ */ (() =>
  Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^npl_[0-9a-hjkmnp-tv-z]{16,24}$", "u")).annotate({
      expected: "a string matching the RegExp ^npl_[0-9a-hjkmnp-tv-z]{16,24}$",
      identifier: "NamespacePortalLinkId",
    }),
  ).pipe(Schema.brand("NamespacePortalLinkId")))();
export type NamespaceSummary = {
  readonly id: NamespaceId;
  readonly name: string;
  readonly createdAt: string;
};
export const NamespaceSummary = /* @__PURE__ */ (() =>
  Schema.Struct({ id: NamespaceId, name: Schema.String, createdAt: Schema.String }).annotate({
    identifier: "NamespaceSummary",
  }))();
export type NamespaceUsage = {
  readonly namespaceId: NamespaceId;
  readonly periodStart: string;
  readonly periodEnd: string;
  readonly emailCount: number;
  readonly smsCount: number;
  readonly whatsappCount: number;
  readonly totalMessages: number;
  readonly callCount: number;
  readonly voiceMinutes: number;
};
export const NamespaceUsage = /* @__PURE__ */ (() =>
  Schema.Struct({
    namespaceId: NamespaceId,
    periodStart: Schema.String,
    periodEnd: Schema.String,
    emailCount: Schema.Finite.check(Schema.isFinite().annotate({ expected: "a finite number" })),
    smsCount: Schema.Finite.check(Schema.isFinite().annotate({ expected: "a finite number" })),
    whatsappCount: Schema.Finite.check(Schema.isFinite().annotate({ expected: "a finite number" })),
    totalMessages: Schema.Finite.check(Schema.isFinite().annotate({ expected: "a finite number" })),
    callCount: Schema.Finite.annotate({
      description: "Calls an agent answered in the window.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    voiceMinutes: Schema.Finite.annotate({
      description:
        "Connected call minutes in the window, each call rounded up to the whole minute.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  }).annotate({ identifier: "NamespaceUsage" }))();
export type Namespace = {
  readonly id: NamespaceId;
  readonly name: string;
  readonly createdAt: string;
  readonly metadata: NamespaceMetadata;
  readonly updatedAt: string;
};
export const Namespace = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: NamespaceId,
    name: Schema.String,
    createdAt: Schema.String,
    metadata: NamespaceMetadata,
    updatedAt: Schema.String,
  }).annotate({ identifier: "Namespace" }))();
export type NamespacePortalLink = {
  readonly id: NamespacePortalLinkId;
  readonly organizationId: OrganizationId;
  readonly namespaceId: NamespaceId;
  readonly createdBy: UserId;
  readonly expiresAt: string;
  readonly revokedAt: string | null;
  readonly redirectUrl: string | null;
  readonly metadata: NamespacePortalLinkMetadata;
  readonly createdAt: string;
};
export const NamespacePortalLink = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: NamespacePortalLinkId,
    organizationId: OrganizationId,
    namespaceId: NamespaceId,
    createdBy: UserId,
    expiresAt: Schema.String,
    revokedAt: Schema.Union([Schema.String, Schema.Null]),
    redirectUrl: Schema.Union([Schema.String, Schema.Null]),
    metadata: NamespacePortalLinkMetadata,
    createdAt: Schema.String,
  }).annotate({ identifier: "NamespacePortalLink" }))();
export type CreatedNamespacePortalLink = {
  readonly id: NamespacePortalLinkId;
  readonly organizationId: OrganizationId;
  readonly namespaceId: NamespaceId;
  readonly createdBy: UserId;
  readonly expiresAt: string;
  readonly revokedAt: string | null;
  readonly redirectUrl: string | null;
  readonly metadata: NamespacePortalLinkMetadata;
  readonly createdAt: string;
  readonly url: __SamvaRuntimeSensitiveString;
};
export const CreatedNamespacePortalLink = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: NamespacePortalLinkId,
    organizationId: OrganizationId,
    namespaceId: NamespaceId,
    createdBy: UserId,
    expiresAt: Schema.String,
    revokedAt: Schema.Union([Schema.String, Schema.Null]),
    redirectUrl: Schema.Union([Schema.String, Schema.Null]),
    metadata: NamespacePortalLinkMetadata,
    createdAt: Schema.String,
    url: __SamvaRuntimeSensitiveString,
  }).annotate({ identifier: "CreatedNamespacePortalLink" }))();
export type NamespaceResource = {
  readonly type: NamespaceResourceType;
  readonly id: string;
  readonly namespaceId: NamespaceId | null;
};
export const NamespaceResource = /* @__PURE__ */ (() =>
  Schema.Struct({
    type: NamespaceResourceType,
    id: Schema.String,
    namespaceId: Schema.Union([NamespaceId, Schema.Null]),
  }).annotate({ identifier: "NamespaceResource" }))();
export type NamespacePage = {
  readonly items: globalThis.ReadonlyArray<NamespaceSummary>;
  readonly nextCursor: string | null;
};
export const NamespacePage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(NamespaceSummary),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "NamespacePage" }))();
export type NamespacePortalLinkPage = {
  readonly items: globalThis.ReadonlyArray<NamespacePortalLink>;
  readonly nextCursor: string | null;
};
export const NamespacePortalLinkPage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(NamespacePortalLink),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "NamespacePortalLinkPage" }))();
export type NamespacesListQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
  readonly after?: string;
  readonly before?: string;
};
export const NamespacesListQuery = /* @__PURE__ */ (() =>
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
export type NamespacesList200 = NamespacePage;
export const NamespacesList200 = NamespacePage;
export type NamespacesList400 = MalformedRequestError;
export const NamespacesList400 = MalformedRequestError;
export type NamespacesList401 = UnauthorizedError;
export const NamespacesList401 = UnauthorizedError;
export type NamespacesList403 = ForbiddenError;
export const NamespacesList403 = ForbiddenError;
export type NamespacesList422 = ValidationError;
export const NamespacesList422 = ValidationError;
export type NamespacesList500 = InternalError;
export const NamespacesList500 = InternalError;
export type NamespacesList504 = GatewayTimeoutError;
export const NamespacesList504 = GatewayTimeoutError;
export type NamespacesCreateRequestJson = {
  readonly name: string;
  readonly metadata?: NamespaceMetadata | null;
};
export const NamespacesCreateRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({ expected: "a string with at most 128 code points" }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate({
          expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
        }),
      )
      .check(
        Schema.isMaxLength(128).annotate({ expected: "a value with a length of at most 128" }),
      ),
    metadata: Schema.optionalKey(Schema.Union([NamespaceMetadata, Schema.Null])),
  }))();
export type NamespacesCreate201 = Namespace;
export const NamespacesCreate201 = Namespace;
export type NamespacesCreate400 = MalformedRequestError;
export const NamespacesCreate400 = MalformedRequestError;
export type NamespacesCreate401 = UnauthorizedError;
export const NamespacesCreate401 = UnauthorizedError;
export type NamespacesCreate403 = ForbiddenError;
export const NamespacesCreate403 = ForbiddenError;
export type NamespacesCreate409 = ConflictError;
export const NamespacesCreate409 = ConflictError;
export type NamespacesCreate422 = ValidationError;
export const NamespacesCreate422 = ValidationError;
export type NamespacesCreate500 = InternalError;
export const NamespacesCreate500 = InternalError;
export type NamespacesCreate504 = GatewayTimeoutError;
export const NamespacesCreate504 = GatewayTimeoutError;
export type NamespacesGetPathParams = { readonly id: NamespaceId };
export const NamespacesGetPathParams = /* @__PURE__ */ (() => Schema.Struct({ id: NamespaceId }))();
export type NamespacesGet200 = Namespace;
export const NamespacesGet200 = Namespace;
export type NamespacesGet400 = MalformedRequestError;
export const NamespacesGet400 = MalformedRequestError;
export type NamespacesGet401 = UnauthorizedError;
export const NamespacesGet401 = UnauthorizedError;
export type NamespacesGet403 = ForbiddenError;
export const NamespacesGet403 = ForbiddenError;
export type NamespacesGet404 = ResourceNotFoundError;
export const NamespacesGet404 = ResourceNotFoundError;
export type NamespacesGet422 = ValidationError;
export const NamespacesGet422 = ValidationError;
export type NamespacesGet500 = InternalError;
export const NamespacesGet500 = InternalError;
export type NamespacesGet504 = GatewayTimeoutError;
export const NamespacesGet504 = GatewayTimeoutError;
export type NamespacesRemovePathParams = { readonly id: NamespaceId };
export const NamespacesRemovePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: NamespaceId }))();
export type NamespacesRemove200 = SuccessResponse;
export const NamespacesRemove200 = SuccessResponse;
export type NamespacesRemove400 = MalformedRequestError;
export const NamespacesRemove400 = MalformedRequestError;
export type NamespacesRemove401 = UnauthorizedError;
export const NamespacesRemove401 = UnauthorizedError;
export type NamespacesRemove403 = ForbiddenError;
export const NamespacesRemove403 = ForbiddenError;
export type NamespacesRemove404 = ResourceNotFoundError;
export const NamespacesRemove404 = ResourceNotFoundError;
export type NamespacesRemove409 = ConflictError;
export const NamespacesRemove409 = ConflictError;
export type NamespacesRemove422 = ValidationError;
export const NamespacesRemove422 = ValidationError;
export type NamespacesRemove500 = InternalError;
export const NamespacesRemove500 = InternalError;
export type NamespacesRemove504 = GatewayTimeoutError;
export const NamespacesRemove504 = GatewayTimeoutError;
export type NamespacesUpdatePathParams = { readonly id: NamespaceId };
export const NamespacesUpdatePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: NamespaceId }))();
export type NamespacesUpdateRequestJson = {
  readonly name?: string | null;
  readonly metadata?: { readonly [x: string]: string | null } | null;
};
export const NamespacesUpdateRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    name: Schema.optionalKey(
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
            Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate({
              expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
            }),
          )
          .check(
            Schema.isMaxLength(128).annotate({ expected: "a value with a length of at most 128" }),
          ),
        Schema.Null,
      ]),
    ),
    metadata: Schema.optionalKey(
      Schema.Union([
        Schema.Record(Schema.String, Schema.Union([Schema.String, Schema.Null])),
        Schema.Null,
      ]),
    ),
  }))();
export type NamespacesUpdate200 = Namespace;
export const NamespacesUpdate200 = Namespace;
export type NamespacesUpdate400 = MalformedRequestError;
export const NamespacesUpdate400 = MalformedRequestError;
export type NamespacesUpdate401 = UnauthorizedError;
export const NamespacesUpdate401 = UnauthorizedError;
export type NamespacesUpdate403 = ForbiddenError;
export const NamespacesUpdate403 = ForbiddenError;
export type NamespacesUpdate404 = ResourceNotFoundError;
export const NamespacesUpdate404 = ResourceNotFoundError;
export type NamespacesUpdate409 = ConflictError;
export const NamespacesUpdate409 = ConflictError;
export type NamespacesUpdate422 = ValidationError;
export const NamespacesUpdate422 = ValidationError;
export type NamespacesUpdate500 = InternalError;
export const NamespacesUpdate500 = InternalError;
export type NamespacesUpdate504 = GatewayTimeoutError;
export const NamespacesUpdate504 = GatewayTimeoutError;
export type NamespacesListPortalLinksPathParams = { readonly id: NamespaceId };
export const NamespacesListPortalLinksPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: NamespaceId }))();
export type NamespacesListPortalLinksQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
};
export const NamespacesListPortalLinksQuery = /* @__PURE__ */ (() =>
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
export type NamespacesListPortalLinks200 = NamespacePortalLinkPage;
export const NamespacesListPortalLinks200 = NamespacePortalLinkPage;
export type NamespacesListPortalLinks400 = MalformedRequestError;
export const NamespacesListPortalLinks400 = MalformedRequestError;
export type NamespacesListPortalLinks401 = UnauthorizedError;
export const NamespacesListPortalLinks401 = UnauthorizedError;
export type NamespacesListPortalLinks403 = ForbiddenError;
export const NamespacesListPortalLinks403 = ForbiddenError;
export type NamespacesListPortalLinks404 = ResourceNotFoundError;
export const NamespacesListPortalLinks404 = ResourceNotFoundError;
export type NamespacesListPortalLinks422 = ValidationError;
export const NamespacesListPortalLinks422 = ValidationError;
export type NamespacesListPortalLinks500 = InternalError;
export const NamespacesListPortalLinks500 = InternalError;
export type NamespacesListPortalLinks504 = GatewayTimeoutError;
export const NamespacesListPortalLinks504 = GatewayTimeoutError;
export type NamespacesCreatePortalLinkPathParams = { readonly id: NamespaceId };
export const NamespacesCreatePortalLinkPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: NamespaceId }))();
export type NamespacesCreatePortalLinkRequestJson = {
  readonly redirectUrl?: WhatsAppSetupLinkRedirectUrl | null;
  readonly metadata?: NamespacePortalLinkMetadata | null;
  readonly expiresIn?: number | null;
};
export const NamespacesCreatePortalLinkRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    redirectUrl: Schema.optionalKey(Schema.Union([WhatsAppSetupLinkRedirectUrl, Schema.Null])),
    metadata: Schema.optionalKey(Schema.Union([NamespacePortalLinkMetadata, Schema.Null])),
    expiresIn: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isLessThanOrEqualTo(2592000).annotate({
              expected: "a value less than or equal to 2592000",
            }),
          )
          .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
        Schema.Null,
      ]),
    ),
  }))();
export type NamespacesCreatePortalLink201 = CreatedNamespacePortalLink;
export const NamespacesCreatePortalLink201 = CreatedNamespacePortalLink;
export type NamespacesCreatePortalLink400 = MalformedRequestError;
export const NamespacesCreatePortalLink400 = MalformedRequestError;
export type NamespacesCreatePortalLink401 = UnauthorizedError;
export const NamespacesCreatePortalLink401 = UnauthorizedError;
export type NamespacesCreatePortalLink403 = ForbiddenError;
export const NamespacesCreatePortalLink403 = ForbiddenError;
export type NamespacesCreatePortalLink404 = ResourceNotFoundError;
export const NamespacesCreatePortalLink404 = ResourceNotFoundError;
export type NamespacesCreatePortalLink422 = ValidationError;
export const NamespacesCreatePortalLink422 = ValidationError;
export type NamespacesCreatePortalLink500 = InternalError;
export const NamespacesCreatePortalLink500 = InternalError;
export type NamespacesCreatePortalLink504 = GatewayTimeoutError;
export const NamespacesCreatePortalLink504 = GatewayTimeoutError;
export type NamespacesRevokePortalLinkPathParams = {
  readonly id: NamespaceId;
  readonly linkId: NamespacePortalLinkId;
};
export const NamespacesRevokePortalLinkPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: NamespaceId, linkId: NamespacePortalLinkId }))();
export type NamespacesRevokePortalLink200 = NamespacePortalLink;
export const NamespacesRevokePortalLink200 = NamespacePortalLink;
export type NamespacesRevokePortalLink400 = MalformedRequestError;
export const NamespacesRevokePortalLink400 = MalformedRequestError;
export type NamespacesRevokePortalLink401 = UnauthorizedError;
export const NamespacesRevokePortalLink401 = UnauthorizedError;
export type NamespacesRevokePortalLink403 = ForbiddenError;
export const NamespacesRevokePortalLink403 = ForbiddenError;
export type NamespacesRevokePortalLink404 = ResourceNotFoundError;
export const NamespacesRevokePortalLink404 = ResourceNotFoundError;
export type NamespacesRevokePortalLink422 = ValidationError;
export const NamespacesRevokePortalLink422 = ValidationError;
export type NamespacesRevokePortalLink500 = InternalError;
export const NamespacesRevokePortalLink500 = InternalError;
export type NamespacesRevokePortalLink504 = GatewayTimeoutError;
export const NamespacesRevokePortalLink504 = GatewayTimeoutError;
export type NamespacesAssignResourcePathParams = { readonly id: NamespaceId };
export const NamespacesAssignResourcePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: NamespaceId }))();
export type NamespacesAssignResourceRequestJson = {
  readonly type: NamespaceResourceType;
  readonly resourceId: string;
};
export const NamespacesAssignResourceRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    type: NamespaceResourceType,
    resourceId: Schema.String.annotate({
      description: "The resource's id, such as `dom_...` for a domain.",
    }),
  }))();
export type NamespacesAssignResource200 = NamespaceResource;
export const NamespacesAssignResource200 = NamespaceResource;
export type NamespacesAssignResource400 = MalformedRequestError;
export const NamespacesAssignResource400 = MalformedRequestError;
export type NamespacesAssignResource401 = UnauthorizedError;
export const NamespacesAssignResource401 = UnauthorizedError;
export type NamespacesAssignResource403 = FlagDisabledError | ForbiddenError;
export const NamespacesAssignResource403 = /* @__PURE__ */ (() =>
  Schema.Union([FlagDisabledError, ForbiddenError]))();
export type NamespacesAssignResource404 = ResourceNotFoundError;
export const NamespacesAssignResource404 = ResourceNotFoundError;
export type NamespacesAssignResource409 = ConflictError;
export const NamespacesAssignResource409 = ConflictError;
export type NamespacesAssignResource422 = ValidationError;
export const NamespacesAssignResource422 = ValidationError;
export type NamespacesAssignResource500 = InternalError;
export const NamespacesAssignResource500 = InternalError;
export type NamespacesAssignResource504 = GatewayTimeoutError;
export const NamespacesAssignResource504 = GatewayTimeoutError;
export type NamespacesRemoveResourcePathParams = {
  readonly id: NamespaceId;
  readonly type: NamespaceResourceType;
  readonly resourceId: string;
};
export const NamespacesRemoveResourcePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: NamespaceId, type: NamespaceResourceType, resourceId: Schema.String }))();
export type NamespacesRemoveResource200 = NamespaceResource;
export const NamespacesRemoveResource200 = NamespaceResource;
export type NamespacesRemoveResource400 = MalformedRequestError;
export const NamespacesRemoveResource400 = MalformedRequestError;
export type NamespacesRemoveResource401 = UnauthorizedError;
export const NamespacesRemoveResource401 = UnauthorizedError;
export type NamespacesRemoveResource403 = FlagDisabledError | ForbiddenError;
export const NamespacesRemoveResource403 = /* @__PURE__ */ (() =>
  Schema.Union([FlagDisabledError, ForbiddenError]))();
export type NamespacesRemoveResource404 = ResourceNotFoundError;
export const NamespacesRemoveResource404 = ResourceNotFoundError;
export type NamespacesRemoveResource409 = ConflictError;
export const NamespacesRemoveResource409 = ConflictError;
export type NamespacesRemoveResource422 = ValidationError;
export const NamespacesRemoveResource422 = ValidationError;
export type NamespacesRemoveResource500 = InternalError;
export const NamespacesRemoveResource500 = InternalError;
export type NamespacesRemoveResource504 = GatewayTimeoutError;
export const NamespacesRemoveResource504 = GatewayTimeoutError;
export type NamespacesGetUsagePathParams = { readonly id: NamespaceId };
export const NamespacesGetUsagePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: NamespaceId }))();
export type NamespacesGetUsageQuery = { readonly after?: string; readonly before?: string };
export const NamespacesGetUsageQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    after: Schema.optionalKey(Schema.String),
    before: Schema.optionalKey(Schema.String),
  }))();
export type NamespacesGetUsage200 = NamespaceUsage;
export const NamespacesGetUsage200 = NamespaceUsage;
export type NamespacesGetUsage400 = MalformedRequestError;
export const NamespacesGetUsage400 = MalformedRequestError;
export type NamespacesGetUsage401 = UnauthorizedError;
export const NamespacesGetUsage401 = UnauthorizedError;
export type NamespacesGetUsage403 = ForbiddenError;
export const NamespacesGetUsage403 = ForbiddenError;
export type NamespacesGetUsage404 = ResourceNotFoundError;
export const NamespacesGetUsage404 = ResourceNotFoundError;
export type NamespacesGetUsage422 = ValidationError;
export const NamespacesGetUsage422 = ValidationError;
export type NamespacesGetUsage500 = InternalError;
export const NamespacesGetUsage500 = InternalError;
export type NamespacesGetUsage504 = GatewayTimeoutError;
export const NamespacesGetUsage504 = GatewayTimeoutError;

export const NamespacesListEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("namespacesList", "/v1/namespaces", {
    query: NamespacesListQuery,
    success: NamespacesList200,
    error: [
      NamespacesList400.pipe(HttpApiSchema.status(400)),
      NamespacesList401.pipe(HttpApiSchema.status(401)),
      NamespacesList403.pipe(HttpApiSchema.status(403)),
      NamespacesList422.pipe(HttpApiSchema.status(422)),
      NamespacesList500,
      NamespacesList504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "namespaces.list")
    .annotate(OpenApi.Summary, "List namespaces")
    .annotate(
      OpenApi.Description,
      "Returns namespace summaries, newest first, filterable by creation time (`after`, `before`). Pass `nextCursor` back as `cursor` for the next page; it is null on the last page. Read a namespace's metadata with `GET /v1/namespaces/{id}`.",
    ))();
export const NamespacesCreateEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("namespacesCreate", "/v1/namespaces", {
    payload: NamespacesCreateRequestJson,
    success: NamespacesCreate201.pipe(HttpApiSchema.status(201)),
    error: [
      NamespacesCreate400.pipe(HttpApiSchema.status(400)),
      NamespacesCreate401.pipe(HttpApiSchema.status(401)),
      NamespacesCreate403.pipe(HttpApiSchema.status(403)),
      NamespacesCreate409.pipe(HttpApiSchema.status(409)),
      NamespacesCreate422.pipe(HttpApiSchema.status(422)),
      NamespacesCreate500,
      NamespacesCreate504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "namespaces.create")
    .annotate(OpenApi.Summary, "Create a namespace")
    .annotate(
      OpenApi.Description,
      "Creates a namespace with status 201. Names are unique within the organization; a duplicate conflicts.",
    ))();
export const NamespacesGetEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("namespacesGet", "/v1/namespaces/:id", {
    params: NamespacesGetPathParams,
    success: NamespacesGet200,
    error: [
      NamespacesGet400.pipe(HttpApiSchema.status(400)),
      NamespacesGet401.pipe(HttpApiSchema.status(401)),
      NamespacesGet403.pipe(HttpApiSchema.status(403)),
      NamespacesGet404.pipe(HttpApiSchema.status(404)),
      NamespacesGet422.pipe(HttpApiSchema.status(422)),
      NamespacesGet500,
      NamespacesGet504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "namespaces.get")
    .annotate(OpenApi.Summary, "Get a namespace")
    .annotate(OpenApi.Description, "Returns one namespace."))();
export const NamespacesRemoveEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.delete("namespacesRemove", "/v1/namespaces/:id", {
    params: NamespacesRemovePathParams,
    success: NamespacesRemove200,
    error: [
      NamespacesRemove400.pipe(HttpApiSchema.status(400)),
      NamespacesRemove401.pipe(HttpApiSchema.status(401)),
      NamespacesRemove403.pipe(HttpApiSchema.status(403)),
      NamespacesRemove404.pipe(HttpApiSchema.status(404)),
      NamespacesRemove409.pipe(HttpApiSchema.status(409)),
      NamespacesRemove422.pipe(HttpApiSchema.status(422)),
      NamespacesRemove500,
      NamespacesRemove504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "namespaces.remove")
    .annotate(OpenApi.Summary, "Delete a namespace")
    .annotate(
      OpenApi.Description,
      "Deletes an empty namespace. A namespace that still holds anything conflicts, and the error names and counts each resource kind that remains. Delete each, or return it to organization level with `DELETE /v1/namespaces/{id}/resources/{type}/{resourceId}`; mailboxes and webhook endpoints cannot move and are deleted. Only an enabled API key holds the namespace: revoke the namespace's keys, and deletion retires and detaches each one, keeping its record. Deletion also deletes the namespace's portal links and WhatsApp setup links, so their URLs stop working. Messages keep the namespace they ran in.",
    ))();
export const NamespacesUpdateEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.patch("namespacesUpdate", "/v1/namespaces/:id", {
    params: NamespacesUpdatePathParams,
    payload: NamespacesUpdateRequestJson,
    success: NamespacesUpdate200,
    error: [
      NamespacesUpdate400.pipe(HttpApiSchema.status(400)),
      NamespacesUpdate401.pipe(HttpApiSchema.status(401)),
      NamespacesUpdate403.pipe(HttpApiSchema.status(403)),
      NamespacesUpdate404.pipe(HttpApiSchema.status(404)),
      NamespacesUpdate409.pipe(HttpApiSchema.status(409)),
      NamespacesUpdate422.pipe(HttpApiSchema.status(422)),
      NamespacesUpdate500,
      NamespacesUpdate504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "namespaces.update")
    .annotate(OpenApi.Summary, "Update a namespace")
    .annotate(
      OpenApi.Description,
      "Updates the fields you name and keeps the rest. `metadata` merges into the stored metadata by key, and a `null` value deletes that key.",
    ))();
export const NamespacesListPortalLinksEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("namespacesListPortalLinks", "/v1/namespaces/:id/portal-links", {
    params: NamespacesListPortalLinksPathParams,
    query: NamespacesListPortalLinksQuery,
    success: NamespacesListPortalLinks200,
    error: [
      NamespacesListPortalLinks400.pipe(HttpApiSchema.status(400)),
      NamespacesListPortalLinks401.pipe(HttpApiSchema.status(401)),
      NamespacesListPortalLinks403.pipe(HttpApiSchema.status(403)),
      NamespacesListPortalLinks404.pipe(HttpApiSchema.status(404)),
      NamespacesListPortalLinks422.pipe(HttpApiSchema.status(422)),
      NamespacesListPortalLinks500,
      NamespacesListPortalLinks504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "namespaces.listPortalLinks")
    .annotate(OpenApi.Summary, "List namespace portal links")
    .annotate(
      OpenApi.Description,
      "Lists links newest first without their tokens. Only organization-wide callers may list links.",
    ))();
export const NamespacesCreatePortalLinkEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("namespacesCreatePortalLink", "/v1/namespaces/:id/portal-links", {
    params: NamespacesCreatePortalLinkPathParams,
    payload: NamespacesCreatePortalLinkRequestJson,
    success: NamespacesCreatePortalLink201.pipe(HttpApiSchema.status(201)),
    error: [
      NamespacesCreatePortalLink400.pipe(HttpApiSchema.status(400)),
      NamespacesCreatePortalLink401.pipe(HttpApiSchema.status(401)),
      NamespacesCreatePortalLink403.pipe(HttpApiSchema.status(403)),
      NamespacesCreatePortalLink404.pipe(HttpApiSchema.status(404)),
      NamespacesCreatePortalLink422.pipe(HttpApiSchema.status(422)),
      NamespacesCreatePortalLink500,
      NamespacesCreatePortalLink504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "namespaces.createPortalLink")
    .annotate(OpenApi.Summary, "Create a namespace portal link")
    .annotate(
      OpenApi.Description,
      "Creates a reusable hosted portal link without a Samva account. Only organization-wide callers may mint links. The token appears once in the returned URL fragment; Samva stores only its hash. expiresIn is seconds, defaults to 7 days, and cannot exceed 30 days.",
    ))();
export const NamespacesRevokePortalLinkEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.delete("namespacesRevokePortalLink", "/v1/namespaces/:id/portal-links/:linkId", {
    params: NamespacesRevokePortalLinkPathParams,
    success: NamespacesRevokePortalLink200,
    error: [
      NamespacesRevokePortalLink400.pipe(HttpApiSchema.status(400)),
      NamespacesRevokePortalLink401.pipe(HttpApiSchema.status(401)),
      NamespacesRevokePortalLink403.pipe(HttpApiSchema.status(403)),
      NamespacesRevokePortalLink404.pipe(HttpApiSchema.status(404)),
      NamespacesRevokePortalLink422.pipe(HttpApiSchema.status(422)),
      NamespacesRevokePortalLink500,
      NamespacesRevokePortalLink504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "namespaces.revokePortalLink")
    .annotate(OpenApi.Summary, "Revoke a namespace portal link")
    .annotate(
      OpenApi.Description,
      "Revokes the link and ends sessions using it. Only organization-wide callers may revoke links.",
    ))();
export const NamespacesAssignResourceEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("namespacesAssignResource", "/v1/namespaces/:id/resources", {
    params: NamespacesAssignResourcePathParams,
    payload: NamespacesAssignResourceRequestJson,
    success: NamespacesAssignResource200,
    error: [
      NamespacesAssignResource400.pipe(HttpApiSchema.status(400)),
      NamespacesAssignResource401.pipe(HttpApiSchema.status(401)),
      NamespacesAssignResource403.pipe(HttpApiSchema.status(403)),
      NamespacesAssignResource404.pipe(HttpApiSchema.status(404)),
      NamespacesAssignResource409.pipe(HttpApiSchema.status(409)),
      NamespacesAssignResource422.pipe(HttpApiSchema.status(422)),
      NamespacesAssignResource500,
      NamespacesAssignResource504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "namespaces.assignResource")
    .annotate(OpenApi.Summary, "Move a resource into a namespace")
    .annotate(
      OpenApi.Description,
      "Moves a resource from organization level or another namespace into this one. A domain brings its senders; a sender on a domain cannot move alone (assign the domain); a contact brings its identities; a template brings every template in its project. A moved resource stops being a default. An address or external id the namespace already holds conflicts. Keys scoped to the old namespace stop reaching the resource at once. Mailboxes, API keys, and webhook endpoints keep the namespace they were created in.",
    ))();
export const NamespacesRemoveResourceEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.delete(
    "namespacesRemoveResource",
    "/v1/namespaces/:id/resources/:type/:resourceId",
    {
      params: NamespacesRemoveResourcePathParams,
      success: NamespacesRemoveResource200,
      error: [
        NamespacesRemoveResource400.pipe(HttpApiSchema.status(400)),
        NamespacesRemoveResource401.pipe(HttpApiSchema.status(401)),
        NamespacesRemoveResource403.pipe(HttpApiSchema.status(403)),
        NamespacesRemoveResource404.pipe(HttpApiSchema.status(404)),
        NamespacesRemoveResource409.pipe(HttpApiSchema.status(409)),
        NamespacesRemoveResource422.pipe(HttpApiSchema.status(422)),
        NamespacesRemoveResource500,
        NamespacesRemoveResource504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "namespaces.removeResource")
    .annotate(OpenApi.Summary, "Return a resource to organization level")
    .annotate(
      OpenApi.Description,
      "Moves a resource out of this namespace to organization level, with what follows it as in `POST /v1/namespaces/{id}/resources`. A resource in a different namespace is not found.",
    ))();
export const NamespacesGetUsageEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("namespacesGetUsage", "/v1/namespaces/:id/usage", {
    params: NamespacesGetUsagePathParams,
    query: NamespacesGetUsageQuery,
    success: NamespacesGetUsage200,
    error: [
      NamespacesGetUsage400.pipe(HttpApiSchema.status(400)),
      NamespacesGetUsage401.pipe(HttpApiSchema.status(401)),
      NamespacesGetUsage403.pipe(HttpApiSchema.status(403)),
      NamespacesGetUsage404.pipe(HttpApiSchema.status(404)),
      NamespacesGetUsage422.pipe(HttpApiSchema.status(422)),
      NamespacesGetUsage500,
      NamespacesGetUsage504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "namespaces.getUsage")
    .annotate(OpenApi.Summary, "Get namespace usage")
    .annotate(
      OpenApi.Description,
      "Counts the messages the namespace sent and received in the window that count toward usage, by channel, with the same statuses as `GET /v1/organizations/usage`. A message counts toward the namespace it was sent or received in: that of the sender, mailbox, or key it used. The organization is billed for every namespace; read this to charge your own customer.",
    ))();
