// Auto-generated from OpenAPI; do not edit.

import { HttpApiEndpoint, HttpApiSchema, OpenApi } from "effect/http-api";
import * as Schema from "effect/Schema";

import {
  ApiKeyAccess,
  ApiKeySecurityMiddleware,
  ForbiddenError,
  GatewayTimeoutError,
  InternalError,
  MalformedRequestError,
  OrganizationId,
  UnauthorizedError,
  ValidationError,
} from "./shared";

export type HostedAddress = {
  readonly address: string;
  readonly available: boolean;
  readonly sendable: boolean;
};
export const HostedAddress = /* @__PURE__ */ (() =>
  Schema.Struct({
    address: Schema.String,
    available: Schema.Boolean.annotate({
      description:
        "Whether no mailbox has the address yet. Create a mailbox with it, or add it to an existing one, to receive and send with it.",
    }),
    sendable: Schema.Boolean.annotate({
      description:
        "Whether you can send from the address now. It becomes true once the mailbox that has it reports `sendingStatus` `ready`, and is false while that mailbox is paused.",
    }),
  }).annotate({ identifier: "HostedAddress" }))();
export type WhoamiUser = { readonly id: string; readonly name: string; readonly email: string };
export const WhoamiUser = /* @__PURE__ */ (() =>
  Schema.Struct({ id: Schema.String, name: Schema.String, email: Schema.String }).annotate({
    identifier: "WhoamiUser",
  }))();
export type WhoamiOrganization = {
  readonly id: OrganizationId;
  readonly slug: string;
  readonly name: string;
  readonly hostedAddresses: globalThis.ReadonlyArray<HostedAddress>;
};
export const WhoamiOrganization = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: OrganizationId,
    slug: Schema.String,
    name: Schema.String,
    hostedAddresses: Schema.Array(HostedAddress).annotate({
      description:
        "The organization’s Samva email addresses that this caller can use, with no domain setup. The one that can still be added to a mailbox comes first. The rest are on shared mailboxes this caller can read, or all shared mailboxes when an API key can send email from the whole organization. Each is exact: no other address on its domain works. Empty for an API key confined to a namespace, whose mailboxes use the namespace’s own domains.",
    }),
  }).annotate({ identifier: "WhoamiOrganization" }))();
export type WhoamiUserCredential = {
  readonly type: "user";
  readonly user: WhoamiUser;
  readonly role: "mail_user" | "member" | "admin" | "owner";
};
export const WhoamiUserCredential = /* @__PURE__ */ (() =>
  Schema.Struct({
    type: Schema.Literal("user"),
    user: WhoamiUser,
    role: Schema.Union([
      Schema.Literal("mail_user"),
      Schema.Literal("member"),
      Schema.Literal("admin"),
      Schema.Literal("owner"),
    ]),
  }).annotate({ identifier: "WhoamiUserCredential" }))();
export type WhoamiApiKeyCredential = {
  readonly type: "apiKey";
  readonly id: string;
  readonly name: string;
  readonly start: string | null;
  readonly access: ApiKeyAccess;
};
export const WhoamiApiKeyCredential = /* @__PURE__ */ (() =>
  Schema.Struct({
    type: Schema.Literal("apiKey"),
    id: Schema.String,
    name: Schema.String,
    start: Schema.Union([Schema.String, Schema.Null]),
    access: ApiKeyAccess,
  }).annotate({ identifier: "WhoamiApiKeyCredential" }))();
export type Whoami = {
  readonly organization: WhoamiOrganization;
  readonly credential: WhoamiApiKeyCredential | WhoamiUserCredential;
};
export const Whoami = /* @__PURE__ */ (() =>
  Schema.Struct({
    organization: WhoamiOrganization,
    credential: Schema.Union([WhoamiApiKeyCredential, WhoamiUserCredential]),
  }).annotate({ identifier: "Whoami" }))();
export type WhoamiGet200 = Whoami;
export const WhoamiGet200 = Whoami;
export type WhoamiGet400 = MalformedRequestError;
export const WhoamiGet400 = MalformedRequestError;
export type WhoamiGet401 = UnauthorizedError;
export const WhoamiGet401 = UnauthorizedError;
export type WhoamiGet403 = ForbiddenError;
export const WhoamiGet403 = ForbiddenError;
export type WhoamiGet422 = ValidationError;
export const WhoamiGet422 = ValidationError;
export type WhoamiGet500 = InternalError;
export const WhoamiGet500 = InternalError;
export type WhoamiGet504 = GatewayTimeoutError;
export const WhoamiGet504 = GatewayTimeoutError;

export const WhoamiGetEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("whoamiGet", "/v1/whoami", {
    success: WhoamiGet200,
    error: [
      WhoamiGet400.pipe(HttpApiSchema.status(400)),
      WhoamiGet401.pipe(HttpApiSchema.status(401)),
      WhoamiGet403.pipe(HttpApiSchema.status(403)),
      WhoamiGet422.pipe(HttpApiSchema.status(422)),
      WhoamiGet500,
      WhoamiGet504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "whoami.get")
    .annotate(OpenApi.Summary, "Get the calling credential")
    .annotate(
      OpenApi.Description,
      "Returns the organization the request acts in and the credential it presents: an API key with its name, prefix, and access, or a signed-in user with their role. Any valid credential may call it, whatever its grants.",
    ))();
