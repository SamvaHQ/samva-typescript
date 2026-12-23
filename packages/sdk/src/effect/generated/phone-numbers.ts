// Auto-generated from OpenAPI; do not edit.

import { HttpApiEndpoint, HttpApiSchema, OpenApi } from "effect/http-api";
import * as Schema from "effect/Schema";

import {
  AgentId,
  ApiKeySecurityMiddleware,
  BillingProviderError,
  ConflictError,
  CredentialsError,
  FlagDisabledError,
  ForbiddenError,
  GatewayTimeoutError,
  InternalError,
  MalformedRequestError,
  NamespaceId,
  NumberAnswering,
  PaymentRequiredError,
  PhoneNumberProvisioningError,
  ResourceNotFoundError,
  SmsPhoneNumberId,
  UnauthorizedError,
  ValidationError,
} from "./shared";

export type PhoneNumbersListPhoneNumbersQuery = { readonly namespaceId?: NamespaceId };
export const PhoneNumbersListPhoneNumbersQuery = /* @__PURE__ */ (() =>
  Schema.Struct({ namespaceId: Schema.optionalKey(NamespaceId) }))();
export type PhoneNumbersListPhoneNumbers200 = globalThis.ReadonlyArray<{
  readonly id: SmsPhoneNumberId;
  readonly namespaceId: NamespaceId | null;
  readonly phoneNumber: string;
  readonly phoneNumberDisplay: string;
  readonly friendlyName: string | null;
  readonly capabilities: { readonly voice: boolean; readonly sms: boolean; readonly mms: boolean };
  readonly uses: globalThis.ReadonlyArray<"sms" | "whatsapp" | "voice">;
  readonly numberType: "local" | "tollfree" | "mobile" | "shortcode";
  readonly country: string;
  readonly status: "pending" | "active" | "failed" | "suspended" | "released";
  readonly voiceAgentId: AgentId | null;
  readonly createdAt: string;
}>;
export const PhoneNumbersListPhoneNumbers200 = /* @__PURE__ */ (() =>
  Schema.Array(
    Schema.Struct({
      id: SmsPhoneNumberId,
      namespaceId: Schema.Union([NamespaceId, Schema.Null]),
      phoneNumber: Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\+[1-9]\\d{1,14}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\+[1-9]\\d{1,14}$",
        }),
      ),
      phoneNumberDisplay: Schema.String.annotate({
        description: "The phone number formatted for display in international form.",
      }),
      friendlyName: Schema.Union([Schema.String, Schema.Null]),
      capabilities: Schema.Struct({
        voice: Schema.Boolean,
        sms: Schema.Boolean,
        mms: Schema.Boolean,
      }),
      uses: Schema.Array(
        Schema.Union([Schema.Literal("sms"), Schema.Literal("whatsapp"), Schema.Literal("voice")]),
      ),
      numberType: Schema.Union([
        Schema.Literal("local"),
        Schema.Literal("tollfree"),
        Schema.Literal("mobile"),
        Schema.Literal("shortcode"),
      ]),
      country: Schema.String,
      status: Schema.Union([
        Schema.Literal("pending"),
        Schema.Literal("active"),
        Schema.Literal("failed"),
        Schema.Literal("suspended"),
        Schema.Literal("released"),
      ]),
      voiceAgentId: Schema.Union([AgentId, Schema.Null]).annotate({
        description:
          "The agent that answers calls to this number, or null when no agent answers them. Set with `PUT /v1/phone-numbers/{id}/voice`.",
      }),
      createdAt: Schema.String,
    }),
  ))();
export type PhoneNumbersListPhoneNumbers400 = MalformedRequestError;
export const PhoneNumbersListPhoneNumbers400 = MalformedRequestError;
export type PhoneNumbersListPhoneNumbers401 = UnauthorizedError;
export const PhoneNumbersListPhoneNumbers401 = UnauthorizedError;
export type PhoneNumbersListPhoneNumbers403 = ForbiddenError;
export const PhoneNumbersListPhoneNumbers403 = ForbiddenError;
export type PhoneNumbersListPhoneNumbers422 = ValidationError;
export const PhoneNumbersListPhoneNumbers422 = ValidationError;
export type PhoneNumbersListPhoneNumbers500 = InternalError;
export const PhoneNumbersListPhoneNumbers500 = InternalError;
export type PhoneNumbersListPhoneNumbers504 = GatewayTimeoutError;
export const PhoneNumbersListPhoneNumbers504 = GatewayTimeoutError;
export type PhoneNumbersPurchaseNumberRequestJson = {
  readonly phoneNumber: string;
  readonly friendlyName?: string | null;
  readonly uses?: globalThis.ReadonlyArray<"sms" | "whatsapp" | "voice"> | null;
  readonly namespaceId?: NamespaceId | null;
};
export const PhoneNumbersPurchaseNumberRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    phoneNumber: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\+[1-9]\\d{1,14}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\+[1-9]\\d{1,14}$",
      }),
    ),
    friendlyName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    uses: Schema.optionalKey(
      Schema.Union([
        Schema.Array(
          Schema.Union([
            Schema.Literal("sms"),
            Schema.Literal("whatsapp"),
            Schema.Literal("voice"),
          ]),
        ),
        Schema.Null,
      ]),
    ),
    namespaceId: Schema.optionalKey(Schema.Union([NamespaceId, Schema.Null])),
  }))();
export type PhoneNumbersPurchaseNumber201 = {
  readonly id: SmsPhoneNumberId;
  readonly namespaceId: NamespaceId | null;
  readonly phoneNumber: string;
  readonly phoneNumberDisplay: string;
  readonly friendlyName: string | null;
  readonly capabilities: { readonly voice: boolean; readonly sms: boolean; readonly mms: boolean };
  readonly uses: globalThis.ReadonlyArray<"sms" | "whatsapp" | "voice">;
  readonly numberType: "local" | "tollfree" | "mobile" | "shortcode";
  readonly country: string;
  readonly status: "pending" | "active" | "failed" | "suspended" | "released";
  readonly voiceAgentId: AgentId | null;
  readonly createdAt: string;
};
export const PhoneNumbersPurchaseNumber201 = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: SmsPhoneNumberId,
    namespaceId: Schema.Union([NamespaceId, Schema.Null]),
    phoneNumber: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\+[1-9]\\d{1,14}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\+[1-9]\\d{1,14}$",
      }),
    ),
    phoneNumberDisplay: Schema.String.annotate({
      description: "The phone number formatted for display in international form.",
    }),
    friendlyName: Schema.Union([Schema.String, Schema.Null]),
    capabilities: Schema.Struct({
      voice: Schema.Boolean,
      sms: Schema.Boolean,
      mms: Schema.Boolean,
    }),
    uses: Schema.Array(
      Schema.Union([Schema.Literal("sms"), Schema.Literal("whatsapp"), Schema.Literal("voice")]),
    ),
    numberType: Schema.Union([
      Schema.Literal("local"),
      Schema.Literal("tollfree"),
      Schema.Literal("mobile"),
      Schema.Literal("shortcode"),
    ]),
    country: Schema.String,
    status: Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("active"),
      Schema.Literal("failed"),
      Schema.Literal("suspended"),
      Schema.Literal("released"),
    ]),
    voiceAgentId: Schema.Union([AgentId, Schema.Null]).annotate({
      description:
        "The agent that answers calls to this number, or null when no agent answers them. Set with `PUT /v1/phone-numbers/{id}/voice`.",
    }),
    createdAt: Schema.String,
  }))();
export type PhoneNumbersPurchaseNumber400 = MalformedRequestError;
export const PhoneNumbersPurchaseNumber400 = MalformedRequestError;
export type PhoneNumbersPurchaseNumber401 = UnauthorizedError;
export const PhoneNumbersPurchaseNumber401 = UnauthorizedError;
export type PhoneNumbersPurchaseNumber402 = PaymentRequiredError;
export const PhoneNumbersPurchaseNumber402 = PaymentRequiredError;
export type PhoneNumbersPurchaseNumber403 = ForbiddenError | FlagDisabledError;
export const PhoneNumbersPurchaseNumber403 = /* @__PURE__ */ (() =>
  Schema.Union([ForbiddenError, FlagDisabledError]))();
export type PhoneNumbersPurchaseNumber404 = ResourceNotFoundError;
export const PhoneNumbersPurchaseNumber404 = ResourceNotFoundError;
export type PhoneNumbersPurchaseNumber409 = ConflictError;
export const PhoneNumbersPurchaseNumber409 = ConflictError;
export type PhoneNumbersPurchaseNumber422 = ValidationError;
export const PhoneNumbersPurchaseNumber422 = ValidationError;
export type PhoneNumbersPurchaseNumber500 = CredentialsError | InternalError;
export const PhoneNumbersPurchaseNumber500 = /* @__PURE__ */ (() =>
  Schema.Union([CredentialsError, InternalError]))();
export type PhoneNumbersPurchaseNumber502 = PhoneNumberProvisioningError | BillingProviderError;
export const PhoneNumbersPurchaseNumber502 = /* @__PURE__ */ (() =>
  Schema.Union([PhoneNumberProvisioningError, BillingProviderError]))();
export type PhoneNumbersPurchaseNumber504 = GatewayTimeoutError;
export const PhoneNumbersPurchaseNumber504 = GatewayTimeoutError;
export type PhoneNumbersGetPhoneNumberPathParams = { readonly id: SmsPhoneNumberId };
export const PhoneNumbersGetPhoneNumberPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: SmsPhoneNumberId }))();
export type PhoneNumbersGetPhoneNumber200 = {
  readonly id: SmsPhoneNumberId;
  readonly namespaceId: NamespaceId | null;
  readonly phoneNumber: string;
  readonly phoneNumberDisplay: string;
  readonly friendlyName: string | null;
  readonly capabilities: { readonly voice: boolean; readonly sms: boolean; readonly mms: boolean };
  readonly uses: globalThis.ReadonlyArray<"sms" | "whatsapp" | "voice">;
  readonly numberType: "local" | "tollfree" | "mobile" | "shortcode";
  readonly country: string;
  readonly status: "pending" | "active" | "failed" | "suspended" | "released";
  readonly voiceAgentId: AgentId | null;
  readonly createdAt: string;
};
export const PhoneNumbersGetPhoneNumber200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: SmsPhoneNumberId,
    namespaceId: Schema.Union([NamespaceId, Schema.Null]),
    phoneNumber: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\+[1-9]\\d{1,14}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\+[1-9]\\d{1,14}$",
      }),
    ),
    phoneNumberDisplay: Schema.String.annotate({
      description: "The phone number formatted for display in international form.",
    }),
    friendlyName: Schema.Union([Schema.String, Schema.Null]),
    capabilities: Schema.Struct({
      voice: Schema.Boolean,
      sms: Schema.Boolean,
      mms: Schema.Boolean,
    }),
    uses: Schema.Array(
      Schema.Union([Schema.Literal("sms"), Schema.Literal("whatsapp"), Schema.Literal("voice")]),
    ),
    numberType: Schema.Union([
      Schema.Literal("local"),
      Schema.Literal("tollfree"),
      Schema.Literal("mobile"),
      Schema.Literal("shortcode"),
    ]),
    country: Schema.String,
    status: Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("active"),
      Schema.Literal("failed"),
      Schema.Literal("suspended"),
      Schema.Literal("released"),
    ]),
    voiceAgentId: Schema.Union([AgentId, Schema.Null]).annotate({
      description:
        "The agent that answers calls to this number, or null when no agent answers them. Set with `PUT /v1/phone-numbers/{id}/voice`.",
    }),
    createdAt: Schema.String,
  }))();
export type PhoneNumbersGetPhoneNumber400 = MalformedRequestError;
export const PhoneNumbersGetPhoneNumber400 = MalformedRequestError;
export type PhoneNumbersGetPhoneNumber401 = UnauthorizedError;
export const PhoneNumbersGetPhoneNumber401 = UnauthorizedError;
export type PhoneNumbersGetPhoneNumber403 = ForbiddenError;
export const PhoneNumbersGetPhoneNumber403 = ForbiddenError;
export type PhoneNumbersGetPhoneNumber404 = ResourceNotFoundError;
export const PhoneNumbersGetPhoneNumber404 = ResourceNotFoundError;
export type PhoneNumbersGetPhoneNumber422 = ValidationError;
export const PhoneNumbersGetPhoneNumber422 = ValidationError;
export type PhoneNumbersGetPhoneNumber500 = InternalError;
export const PhoneNumbersGetPhoneNumber500 = InternalError;
export type PhoneNumbersGetPhoneNumber504 = GatewayTimeoutError;
export const PhoneNumbersGetPhoneNumber504 = GatewayTimeoutError;
export type PhoneNumbersReleasePhoneNumberPathParams = { readonly id: SmsPhoneNumberId };
export const PhoneNumbersReleasePhoneNumberPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: SmsPhoneNumberId }))();
export type PhoneNumbersReleasePhoneNumber200 = { readonly success: boolean };
export const PhoneNumbersReleasePhoneNumber200 = /* @__PURE__ */ (() =>
  Schema.Struct({ success: Schema.Boolean }))();
export type PhoneNumbersReleasePhoneNumber400 = MalformedRequestError;
export const PhoneNumbersReleasePhoneNumber400 = MalformedRequestError;
export type PhoneNumbersReleasePhoneNumber401 = UnauthorizedError;
export const PhoneNumbersReleasePhoneNumber401 = UnauthorizedError;
export type PhoneNumbersReleasePhoneNumber403 = ForbiddenError;
export const PhoneNumbersReleasePhoneNumber403 = ForbiddenError;
export type PhoneNumbersReleasePhoneNumber404 = ResourceNotFoundError;
export const PhoneNumbersReleasePhoneNumber404 = ResourceNotFoundError;
export type PhoneNumbersReleasePhoneNumber422 = ValidationError;
export const PhoneNumbersReleasePhoneNumber422 = ValidationError;
export type PhoneNumbersReleasePhoneNumber500 = CredentialsError | InternalError;
export const PhoneNumbersReleasePhoneNumber500 = /* @__PURE__ */ (() =>
  Schema.Union([CredentialsError, InternalError]))();
export type PhoneNumbersReleasePhoneNumber502 = PhoneNumberProvisioningError | BillingProviderError;
export const PhoneNumbersReleasePhoneNumber502 = /* @__PURE__ */ (() =>
  Schema.Union([PhoneNumberProvisioningError, BillingProviderError]))();
export type PhoneNumbersReleasePhoneNumber504 = GatewayTimeoutError;
export const PhoneNumbersReleasePhoneNumber504 = GatewayTimeoutError;
export type PhoneNumbersGetPhoneNumberAnsweringPathParams = { readonly id: SmsPhoneNumberId };
export const PhoneNumbersGetPhoneNumberAnsweringPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: SmsPhoneNumberId }))();
export type PhoneNumbersGetPhoneNumberAnswering200 = NumberAnswering;
export const PhoneNumbersGetPhoneNumberAnswering200 = NumberAnswering;
export type PhoneNumbersGetPhoneNumberAnswering400 = MalformedRequestError;
export const PhoneNumbersGetPhoneNumberAnswering400 = MalformedRequestError;
export type PhoneNumbersGetPhoneNumberAnswering401 = UnauthorizedError;
export const PhoneNumbersGetPhoneNumberAnswering401 = UnauthorizedError;
export type PhoneNumbersGetPhoneNumberAnswering403 = ForbiddenError;
export const PhoneNumbersGetPhoneNumberAnswering403 = ForbiddenError;
export type PhoneNumbersGetPhoneNumberAnswering404 = ResourceNotFoundError;
export const PhoneNumbersGetPhoneNumberAnswering404 = ResourceNotFoundError;
export type PhoneNumbersGetPhoneNumberAnswering422 = ValidationError;
export const PhoneNumbersGetPhoneNumberAnswering422 = ValidationError;
export type PhoneNumbersGetPhoneNumberAnswering500 = InternalError;
export const PhoneNumbersGetPhoneNumberAnswering500 = InternalError;
export type PhoneNumbersGetPhoneNumberAnswering504 = GatewayTimeoutError;
export const PhoneNumbersGetPhoneNumberAnswering504 = GatewayTimeoutError;
export type PhoneNumbersSetPhoneNumberVoicePathParams = { readonly id: SmsPhoneNumberId };
export const PhoneNumbersSetPhoneNumberVoicePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: SmsPhoneNumberId }))();
export type PhoneNumbersSetPhoneNumberVoiceRequestJson = {
  readonly inboundAgentId: AgentId | null;
};
export const PhoneNumbersSetPhoneNumberVoiceRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    inboundAgentId: Schema.Union([AgentId, Schema.Null]).annotate({
      description:
        "The published agent that answers calls to this number, or null to place calls from it without answering any.",
    }),
  }))();
export type PhoneNumbersSetPhoneNumberVoice200 = {
  readonly id: SmsPhoneNumberId;
  readonly namespaceId: NamespaceId | null;
  readonly phoneNumber: string;
  readonly phoneNumberDisplay: string;
  readonly friendlyName: string | null;
  readonly capabilities: { readonly voice: boolean; readonly sms: boolean; readonly mms: boolean };
  readonly uses: globalThis.ReadonlyArray<"sms" | "whatsapp" | "voice">;
  readonly numberType: "local" | "tollfree" | "mobile" | "shortcode";
  readonly country: string;
  readonly status: "pending" | "active" | "failed" | "suspended" | "released";
  readonly voiceAgentId: AgentId | null;
  readonly createdAt: string;
};
export const PhoneNumbersSetPhoneNumberVoice200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: SmsPhoneNumberId,
    namespaceId: Schema.Union([NamespaceId, Schema.Null]),
    phoneNumber: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\+[1-9]\\d{1,14}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\+[1-9]\\d{1,14}$",
      }),
    ),
    phoneNumberDisplay: Schema.String.annotate({
      description: "The phone number formatted for display in international form.",
    }),
    friendlyName: Schema.Union([Schema.String, Schema.Null]),
    capabilities: Schema.Struct({
      voice: Schema.Boolean,
      sms: Schema.Boolean,
      mms: Schema.Boolean,
    }),
    uses: Schema.Array(
      Schema.Union([Schema.Literal("sms"), Schema.Literal("whatsapp"), Schema.Literal("voice")]),
    ),
    numberType: Schema.Union([
      Schema.Literal("local"),
      Schema.Literal("tollfree"),
      Schema.Literal("mobile"),
      Schema.Literal("shortcode"),
    ]),
    country: Schema.String,
    status: Schema.Union([
      Schema.Literal("pending"),
      Schema.Literal("active"),
      Schema.Literal("failed"),
      Schema.Literal("suspended"),
      Schema.Literal("released"),
    ]),
    voiceAgentId: Schema.Union([AgentId, Schema.Null]).annotate({
      description:
        "The agent that answers calls to this number, or null when no agent answers them. Set with `PUT /v1/phone-numbers/{id}/voice`.",
    }),
    createdAt: Schema.String,
  }))();
export type PhoneNumbersSetPhoneNumberVoice400 = MalformedRequestError;
export const PhoneNumbersSetPhoneNumberVoice400 = MalformedRequestError;
export type PhoneNumbersSetPhoneNumberVoice401 = UnauthorizedError;
export const PhoneNumbersSetPhoneNumberVoice401 = UnauthorizedError;
export type PhoneNumbersSetPhoneNumberVoice403 = ForbiddenError;
export const PhoneNumbersSetPhoneNumberVoice403 = ForbiddenError;
export type PhoneNumbersSetPhoneNumberVoice404 = ResourceNotFoundError;
export const PhoneNumbersSetPhoneNumberVoice404 = ResourceNotFoundError;
export type PhoneNumbersSetPhoneNumberVoice409 = ConflictError;
export const PhoneNumbersSetPhoneNumberVoice409 = ConflictError;
export type PhoneNumbersSetPhoneNumberVoice422 = ValidationError;
export const PhoneNumbersSetPhoneNumberVoice422 = ValidationError;
export type PhoneNumbersSetPhoneNumberVoice500 = InternalError;
export const PhoneNumbersSetPhoneNumberVoice500 = InternalError;
export type PhoneNumbersSetPhoneNumberVoice502 = PhoneNumberProvisioningError;
export const PhoneNumbersSetPhoneNumberVoice502 = PhoneNumberProvisioningError;
export type PhoneNumbersSetPhoneNumberVoice504 = GatewayTimeoutError;
export const PhoneNumbersSetPhoneNumberVoice504 = GatewayTimeoutError;
export type PhoneNumbersSearchAvailableNumbersQuery = {
  readonly country: "US";
  readonly type?: "local" | "tollfree" | "mobile";
  readonly areaCode?: string;
  readonly locality?: string;
  readonly region?:
    | "AL"
    | "AK"
    | "AZ"
    | "AR"
    | "CA"
    | "CO"
    | "CT"
    | "DE"
    | "DC"
    | "FL"
    | "GA"
    | "HI"
    | "ID"
    | "IL"
    | "IN"
    | "IA"
    | "KS"
    | "KY"
    | "LA"
    | "ME"
    | "MD"
    | "MA"
    | "MI"
    | "MN"
    | "MS"
    | "MO"
    | "MT"
    | "NE"
    | "NV"
    | "NH"
    | "NJ"
    | "NM"
    | "NY"
    | "NC"
    | "ND"
    | "OH"
    | "OK"
    | "OR"
    | "PA"
    | "RI"
    | "SC"
    | "SD"
    | "TN"
    | "TX"
    | "UT"
    | "VT"
    | "VA"
    | "WA"
    | "WV"
    | "WI"
    | "WY";
  readonly limit?: number | null;
};
export const PhoneNumbersSearchAvailableNumbersQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    country: Schema.Literal("US"),
    type: Schema.optionalKey(
      Schema.Union([Schema.Literal("local"), Schema.Literal("tollfree"), Schema.Literal("mobile")]),
    ),
    areaCode: Schema.optionalKey(Schema.String),
    locality: Schema.optionalKey(Schema.String),
    region: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("AL"),
        Schema.Literal("AK"),
        Schema.Literal("AZ"),
        Schema.Literal("AR"),
        Schema.Literal("CA"),
        Schema.Literal("CO"),
        Schema.Literal("CT"),
        Schema.Literal("DE"),
        Schema.Literal("DC"),
        Schema.Literal("FL"),
        Schema.Literal("GA"),
        Schema.Literal("HI"),
        Schema.Literal("ID"),
        Schema.Literal("IL"),
        Schema.Literal("IN"),
        Schema.Literal("IA"),
        Schema.Literal("KS"),
        Schema.Literal("KY"),
        Schema.Literal("LA"),
        Schema.Literal("ME"),
        Schema.Literal("MD"),
        Schema.Literal("MA"),
        Schema.Literal("MI"),
        Schema.Literal("MN"),
        Schema.Literal("MS"),
        Schema.Literal("MO"),
        Schema.Literal("MT"),
        Schema.Literal("NE"),
        Schema.Literal("NV"),
        Schema.Literal("NH"),
        Schema.Literal("NJ"),
        Schema.Literal("NM"),
        Schema.Literal("NY"),
        Schema.Literal("NC"),
        Schema.Literal("ND"),
        Schema.Literal("OH"),
        Schema.Literal("OK"),
        Schema.Literal("OR"),
        Schema.Literal("PA"),
        Schema.Literal("RI"),
        Schema.Literal("SC"),
        Schema.Literal("SD"),
        Schema.Literal("TN"),
        Schema.Literal("TX"),
        Schema.Literal("UT"),
        Schema.Literal("VT"),
        Schema.Literal("VA"),
        Schema.Literal("WA"),
        Schema.Literal("WV"),
        Schema.Literal("WI"),
        Schema.Literal("WY"),
      ]).annotate({
        description: "Two-letter US state code, such as `CA`. `DC` names the District of Columbia.",
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          )
          .check(
            Schema.isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        Schema.Null,
      ]),
    ),
  }))();
export type PhoneNumbersSearchAvailableNumbers200 = globalThis.ReadonlyArray<{
  readonly phoneNumber: string;
  readonly phoneNumberDisplay: string;
  readonly friendlyName: string;
  readonly capabilities: { readonly voice: boolean; readonly sms: boolean; readonly mms: boolean };
  readonly region?: string | null;
  readonly locality?: string | null;
  readonly monthlyPrice?: { readonly amount: number; readonly currency: string } | null;
}>;
export const PhoneNumbersSearchAvailableNumbers200 = /* @__PURE__ */ (() =>
  Schema.Array(
    Schema.Struct({
      phoneNumber: Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\+[1-9]\\d{1,14}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\+[1-9]\\d{1,14}$",
        }),
      ),
      phoneNumberDisplay: Schema.String.annotate({
        description: "The phone number formatted for display in international form.",
      }),
      friendlyName: Schema.String,
      capabilities: Schema.Struct({
        voice: Schema.Boolean,
        sms: Schema.Boolean,
        mms: Schema.Boolean,
      }),
      region: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Null]).annotate({
          description: "The number's US state code, such as `CA`, when the provider reports one",
        }),
      ),
      locality: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Null]).annotate({
          description: "The number's city or rate center, when the provider reports one",
        }),
      ),
      monthlyPrice: Schema.optionalKey(
        Schema.Union([
          Schema.Struct({
            amount: Schema.Finite.annotate({
              description: "Samva’s monthly charge for this number",
            })
              .check(Schema.isFinite().annotate({ expected: "a finite number" }))
              .check(Schema.isGreaterThan(0).annotate({ expected: "a value greater than 0" })),
            currency: Schema.String,
          }),
          Schema.Null,
        ]),
      ),
    }),
  ))();
export type PhoneNumbersSearchAvailableNumbers400 = MalformedRequestError;
export const PhoneNumbersSearchAvailableNumbers400 = MalformedRequestError;
export type PhoneNumbersSearchAvailableNumbers401 = UnauthorizedError;
export const PhoneNumbersSearchAvailableNumbers401 = UnauthorizedError;
export type PhoneNumbersSearchAvailableNumbers403 = ForbiddenError;
export const PhoneNumbersSearchAvailableNumbers403 = ForbiddenError;
export type PhoneNumbersSearchAvailableNumbers422 = ValidationError;
export const PhoneNumbersSearchAvailableNumbers422 = ValidationError;
export type PhoneNumbersSearchAvailableNumbers500 = InternalError;
export const PhoneNumbersSearchAvailableNumbers500 = InternalError;
export type PhoneNumbersSearchAvailableNumbers502 = PhoneNumberProvisioningError;
export const PhoneNumbersSearchAvailableNumbers502 = PhoneNumberProvisioningError;
export type PhoneNumbersSearchAvailableNumbers504 = GatewayTimeoutError;
export const PhoneNumbersSearchAvailableNumbers504 = GatewayTimeoutError;

export const PhoneNumbersListPhoneNumbersEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("phoneNumbersListPhoneNumbers", "/v1/phone-numbers", {
    query: PhoneNumbersListPhoneNumbersQuery,
    success: PhoneNumbersListPhoneNumbers200,
    error: [
      PhoneNumbersListPhoneNumbers400.pipe(HttpApiSchema.status(400)),
      PhoneNumbersListPhoneNumbers401.pipe(HttpApiSchema.status(401)),
      PhoneNumbersListPhoneNumbers403.pipe(HttpApiSchema.status(403)),
      PhoneNumbersListPhoneNumbers422.pipe(HttpApiSchema.status(422)),
      PhoneNumbersListPhoneNumbers500,
      PhoneNumbersListPhoneNumbers504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "phoneNumbers.listPhoneNumbers")
    .annotate(OpenApi.Summary, "List phone numbers")
    .annotate(
      OpenApi.Description,
      "List provisioned phone numbers in the namespaces your credential can reach.",
    ))();
export const PhoneNumbersPurchaseNumberEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("phoneNumbersPurchaseNumber", "/v1/phone-numbers", {
    payload: PhoneNumbersPurchaseNumberRequestJson,
    success: PhoneNumbersPurchaseNumber201.pipe(HttpApiSchema.status(201)),
    error: [
      PhoneNumbersPurchaseNumber400.pipe(HttpApiSchema.status(400)),
      PhoneNumbersPurchaseNumber401.pipe(HttpApiSchema.status(401)),
      PhoneNumbersPurchaseNumber402.pipe(HttpApiSchema.status(402)),
      PhoneNumbersPurchaseNumber403.pipe(HttpApiSchema.status(403)),
      PhoneNumbersPurchaseNumber404.pipe(HttpApiSchema.status(404)),
      PhoneNumbersPurchaseNumber409.pipe(HttpApiSchema.status(409)),
      PhoneNumbersPurchaseNumber422.pipe(HttpApiSchema.status(422)),
      PhoneNumbersPurchaseNumber500,
      PhoneNumbersPurchaseNumber502.pipe(HttpApiSchema.status(502)),
      PhoneNumbersPurchaseNumber504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "phoneNumbers.purchaseNumber")
    .annotate(OpenApi.Summary, "Purchase a phone number")
    .annotate(
      OpenApi.Description,
      "Order an available US phone number. A payment method is required. Poll until the number becomes active or failed. Monthly billing begins once the number is active.",
    ))();
export const PhoneNumbersGetPhoneNumberEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("phoneNumbersGetPhoneNumber", "/v1/phone-numbers/:id", {
    params: PhoneNumbersGetPhoneNumberPathParams,
    success: PhoneNumbersGetPhoneNumber200,
    error: [
      PhoneNumbersGetPhoneNumber400.pipe(HttpApiSchema.status(400)),
      PhoneNumbersGetPhoneNumber401.pipe(HttpApiSchema.status(401)),
      PhoneNumbersGetPhoneNumber403.pipe(HttpApiSchema.status(403)),
      PhoneNumbersGetPhoneNumber404.pipe(HttpApiSchema.status(404)),
      PhoneNumbersGetPhoneNumber422.pipe(HttpApiSchema.status(422)),
      PhoneNumbersGetPhoneNumber500,
      PhoneNumbersGetPhoneNumber504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "phoneNumbers.getPhoneNumber")
    .annotate(OpenApi.Summary, "Get a phone number")
    .annotate(
      OpenApi.Description,
      "Read a provisioned phone number and its current order status.",
    ))();
export const PhoneNumbersReleasePhoneNumberEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.delete("phoneNumbersReleasePhoneNumber", "/v1/phone-numbers/:id", {
    params: PhoneNumbersReleasePhoneNumberPathParams,
    success: PhoneNumbersReleasePhoneNumber200,
    error: [
      PhoneNumbersReleasePhoneNumber400.pipe(HttpApiSchema.status(400)),
      PhoneNumbersReleasePhoneNumber401.pipe(HttpApiSchema.status(401)),
      PhoneNumbersReleasePhoneNumber403.pipe(HttpApiSchema.status(403)),
      PhoneNumbersReleasePhoneNumber404.pipe(HttpApiSchema.status(404)),
      PhoneNumbersReleasePhoneNumber422.pipe(HttpApiSchema.status(422)),
      PhoneNumbersReleasePhoneNumber500,
      PhoneNumbersReleasePhoneNumber502.pipe(HttpApiSchema.status(502)),
      PhoneNumbersReleasePhoneNumber504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "phoneNumbers.releasePhoneNumber")
    .annotate(OpenApi.Summary, "Release a phone number")
    .annotate(
      OpenApi.Description,
      "Return a number to the provider. Pending orders must settle before the number can be released.",
    ))();
export const PhoneNumbersGetPhoneNumberAnsweringEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("phoneNumbersGetPhoneNumberAnswering", "/v1/phone-numbers/:id/answering", {
    params: PhoneNumbersGetPhoneNumberAnsweringPathParams,
    success: PhoneNumbersGetPhoneNumberAnswering200,
    error: [
      PhoneNumbersGetPhoneNumberAnswering400.pipe(HttpApiSchema.status(400)),
      PhoneNumbersGetPhoneNumberAnswering401.pipe(HttpApiSchema.status(401)),
      PhoneNumbersGetPhoneNumberAnswering403.pipe(HttpApiSchema.status(403)),
      PhoneNumbersGetPhoneNumberAnswering404.pipe(HttpApiSchema.status(404)),
      PhoneNumbersGetPhoneNumberAnswering422.pipe(HttpApiSchema.status(422)),
      PhoneNumbersGetPhoneNumberAnswering500,
      PhoneNumbersGetPhoneNumberAnswering504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "phoneNumbers.getPhoneNumberAnswering")
    .annotate(OpenApi.Summary, "Check who answers a phone number")
    .annotate(
      OpenApi.Description,
      "Returns who answers calls to this number, anything stopping them, and whether a real call has confirmed it. It places no call and includes no caller details.",
    ))();
export const PhoneNumbersSetPhoneNumberVoiceEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.put("phoneNumbersSetPhoneNumberVoice", "/v1/phone-numbers/:id/voice", {
    params: PhoneNumbersSetPhoneNumberVoicePathParams,
    payload: PhoneNumbersSetPhoneNumberVoiceRequestJson,
    success: PhoneNumbersSetPhoneNumberVoice200,
    error: [
      PhoneNumbersSetPhoneNumberVoice400.pipe(HttpApiSchema.status(400)),
      PhoneNumbersSetPhoneNumberVoice401.pipe(HttpApiSchema.status(401)),
      PhoneNumbersSetPhoneNumberVoice403.pipe(HttpApiSchema.status(403)),
      PhoneNumbersSetPhoneNumberVoice404.pipe(HttpApiSchema.status(404)),
      PhoneNumbersSetPhoneNumberVoice409.pipe(HttpApiSchema.status(409)),
      PhoneNumbersSetPhoneNumberVoice422.pipe(HttpApiSchema.status(422)),
      PhoneNumbersSetPhoneNumberVoice500,
      PhoneNumbersSetPhoneNumberVoice502.pipe(HttpApiSchema.status(502)),
      PhoneNumbersSetPhoneNumberVoice504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "phoneNumbers.setPhoneNumberVoice")
    .annotate(OpenApi.Summary, "Turn on voice for a phone number")
    .annotate(
      OpenApi.Description,
      "Let agents place calls from this number, and choose the agent that answers calls to it. Calling again changes the answering agent.",
    ))();
export const PhoneNumbersSearchAvailableNumbersEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("phoneNumbersSearchAvailableNumbers", "/v1/phone-numbers/available", {
    query: PhoneNumbersSearchAvailableNumbersQuery,
    success: PhoneNumbersSearchAvailableNumbers200,
    error: [
      PhoneNumbersSearchAvailableNumbers400.pipe(HttpApiSchema.status(400)),
      PhoneNumbersSearchAvailableNumbers401.pipe(HttpApiSchema.status(401)),
      PhoneNumbersSearchAvailableNumbers403.pipe(HttpApiSchema.status(403)),
      PhoneNumbersSearchAvailableNumbers422.pipe(HttpApiSchema.status(422)),
      PhoneNumbersSearchAvailableNumbers500,
      PhoneNumbersSearchAvailableNumbers502.pipe(HttpApiSchema.status(502)),
      PhoneNumbersSearchAvailableNumbers504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "phoneNumbers.searchAvailableNumbers")
    .annotate(OpenApi.Summary, "Search available phone numbers")
    .annotate(
      OpenApi.Description,
      "Find US phone numbers by type and location: an area code, a city (`locality`) or a state (`region`). Each result identifies the channels the number supports.",
    ))();
