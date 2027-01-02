// Auto-generated from OpenAPI; do not edit.

import { HttpApiEndpoint, HttpApiSchema, OpenApi } from "effect/http-api";
import * as Schema from "effect/Schema";

import {
  ApiKeySecurityMiddleware,
  BrandAssets,
  BrandFooter,
  BrandId,
  ConflictError,
  ForbiddenError,
  GatewayTimeoutError,
  InternalError,
  JsonValue,
  MalformedRequestError,
  NamespaceId,
  OrganizationId,
  RenderLocale,
  RenderTimeZone,
  ResourceNotFoundError,
  ServiceUnavailableError,
  ShareLinkUnavailable,
  SuccessResponse,
  TemplateFamilyId,
  TemplateFromDefaultInput,
  TemplateId,
  TemplateInUseError,
  TemplateInputContractId,
  TemplateMailboxHistory,
  TemplateProjectId,
  TemplatePublicationId,
  TemplateSourceError,
  TemplateTrackingDefault,
  TemplateTransferId,
  UnauthorizedError,
  UserId,
  ValidationError,
} from "./shared";

export type TemplatePublicationBrand = {
  readonly slug: string;
  readonly digest: string;
  readonly stale: boolean;
};
export const TemplatePublicationBrand = /* @__PURE__ */ (() =>
  Schema.Struct({
    slug: Schema.String.annotate({ description: "The brand the publication imports." }).check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$",
      }),
    ),
    digest: Schema.String.annotate({
      description: "The brand's digest when the publication was built.",
    }),
    stale: Schema.Boolean.annotate({
      description:
        "Whether the brand has changed since this publication was built. Publishing the same commit again picks up the change.",
    }),
  }).annotate({ identifier: "TemplatePublicationBrand" }))();
export type TemplateFromDefault = { readonly email: string; readonly name?: string | null };
export const TemplateFromDefault = /* @__PURE__ */ (() =>
  Schema.Struct({
    email: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    ),
    name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  }).annotate({ identifier: "TemplateFromDefault" }))();
export type WhatsAppTemplateButton =
  | { readonly type: "QUICK_REPLY"; readonly text: string }
  | {
      readonly type: "URL";
      readonly text: string;
      readonly url: string;
      readonly example?: globalThis.ReadonlyArray<string>;
    }
  | { readonly type: "PHONE_NUMBER"; readonly text: string; readonly phone_number: string }
  | { readonly type: "COPY_CODE"; readonly example: string }
  | {
      readonly type: "FLOW";
      readonly text: string;
      readonly flow: string;
      readonly flow_action: "navigate" | "data_exchange";
      readonly navigate_screen?: string;
    };
export const WhatsAppTemplateButton = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Struct({ type: Schema.Literal("QUICK_REPLY"), text: Schema.String }),
    Schema.Struct({
      type: Schema.Literal("URL"),
      text: Schema.String,
      url: Schema.String,
      example: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
    Schema.Struct({
      type: Schema.Literal("PHONE_NUMBER"),
      text: Schema.String,
      phone_number: Schema.String,
    }),
    Schema.Struct({ type: Schema.Literal("COPY_CODE"), example: Schema.String }),
    Schema.Struct({
      type: Schema.Literal("FLOW"),
      text: Schema.String,
      flow: Schema.String,
      flow_action: Schema.Union([Schema.Literal("navigate"), Schema.Literal("data_exchange")]),
      navigate_screen: Schema.optionalKey(Schema.String),
    }),
  ]).annotate({ identifier: "WhatsAppTemplateButton" }))();
export type BrandRenderedFooter = {
  readonly html: string;
  readonly text: string;
  readonly headCss: string;
};
export const BrandRenderedFooter = /* @__PURE__ */ (() =>
  Schema.Struct({ html: Schema.String, text: Schema.String, headCss: Schema.String }).annotate({
    identifier: "BrandRenderedFooter",
  }))();
export type TemplatePublicationRender = {
  readonly subject: string;
  readonly preheader?: string;
  readonly html: string;
  readonly text: string;
};
export const TemplatePublicationRender = /* @__PURE__ */ (() =>
  Schema.Struct({
    subject: Schema.String,
    preheader: Schema.optionalKey(Schema.String),
    html: Schema.String.check(
      Schema.isMaxCodePoints(2097152).annotate({
        expected: "a string with at most 2097152 code points",
      }),
    ).check(
      Schema.isMaxLength(2097152).annotate({
        expected: "a value with a length of at most 2097152",
      }),
    ),
    text: Schema.String.check(
      Schema.isMaxCodePoints(2097152).annotate({
        expected: "a string with at most 2097152 code points",
      }),
    ).check(
      Schema.isMaxLength(2097152).annotate({
        expected: "a value with a length of at most 2097152",
      }),
    ),
  }).annotate({ identifier: "TemplatePublicationRender" }))();
export type TemplateStarterSuggestion = {
  readonly galleryTemplateId: string;
  readonly channel: "email" | "whatsapp";
  readonly slug: string | null;
  readonly name: string;
  readonly description: string;
  readonly intent: string;
  readonly tags: globalThis.ReadonlyArray<string>;
  readonly structure: string;
  readonly imagery: "none" | "markup" | "pictures";
  readonly recreates?: string;
  readonly reason: string;
};
export const TemplateStarterSuggestion = /* @__PURE__ */ (() =>
  Schema.Struct({
    galleryTemplateId: Schema.String.annotate({
      description:
        "The gallery design to start from. Pass it as `galleryTemplateId` to create a template from it.",
    }),
    channel: Schema.Union([Schema.Literal("email"), Schema.Literal("whatsapp")]).annotate({
      description: "The channel the design's template sends on.",
    }),
    slug: Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        "The design's public gallery page, under /templates/. Null for a design without one, such as a WhatsApp starter.",
    }),
    name: Schema.String,
    description: Schema.String,
    intent: Schema.String.annotate({ description: "The brief this design fits, in one sentence." }),
    tags: Schema.Array(Schema.String),
    structure: Schema.String.annotate({
      description:
        "How the design is built: letter, code, ledger, timeline, grid, poster, and so on.",
    }),
    imagery: Schema.Union([
      Schema.Literal("none"),
      Schema.Literal("markup"),
      Schema.Literal("pictures"),
    ]).annotate({
      description:
        "Whether adapting it means replacing pictures: none, graphics built in markup, or image files.",
    }),
    recreates: Schema.optionalKey(
      Schema.String.annotate({ description: "The company whose email this design recreates." }),
    ),
    reason: Schema.String.annotate({ description: "Why it was suggested for this brief." }),
  }).annotate({ identifier: "TemplateStarterSuggestion" }))();
export type TemplateRecreationMatch =
  | { readonly status: "exact"; readonly company: string; readonly galleryTemplateId: string }
  | {
      readonly status: "kind-differs";
      readonly company: string;
      readonly galleryTemplateId: string;
      readonly recreationName: string;
    }
  | { readonly status: "missing"; readonly company: string };
export const TemplateRecreationMatch = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Struct({
      status: Schema.Literal("exact"),
      company: Schema.String,
      galleryTemplateId: Schema.String,
    }),
    Schema.Struct({
      status: Schema.Literal("kind-differs"),
      company: Schema.String,
      galleryTemplateId: Schema.String,
      recreationName: Schema.String,
    }),
    Schema.Struct({ status: Schema.Literal("missing"), company: Schema.String }),
  ]).annotate({
    description:
      "The company email the brief named: `exact` when the gallery recreates that kind of email from it, `kind-differs` when it recreates another kind (start from it for the look and adapt the kind), `missing` when the gallery has no recreation of that company.",
    identifier: "TemplateRecreationMatch",
  }))();
export type TemplateProjectArchiveBlocker = {
  readonly kind:
    | "share_link"
    | "newsletter"
    | "transfer"
    | "unsaved_changes"
    | "conflicts"
    | "unfinished_save";
  readonly message: string;
  readonly resolvable: boolean;
};
export const TemplateProjectArchiveBlocker = /* @__PURE__ */ (() =>
  Schema.Struct({
    kind: Schema.Union([
      Schema.Literal("share_link"),
      Schema.Literal("newsletter"),
      Schema.Literal("transfer"),
      Schema.Literal("unsaved_changes"),
      Schema.Literal("conflicts"),
      Schema.Literal("unfinished_save"),
    ]),
    message: Schema.String,
    resolvable: Schema.Boolean,
  }).annotate({ identifier: "TemplateProjectArchiveBlocker" }))();
export type TemplateFamilyMember = {
  readonly id: TemplateId;
  readonly name: string;
  readonly slug: string;
  readonly channel: "sms" | "whatsapp" | "email";
  readonly status: "draft" | "pending" | "approved" | "published" | "rejected" | "archived";
  readonly createdAt: string;
  readonly updatedAt: string;
};
export const TemplateFamilyMember = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: TemplateId,
    name: Schema.String,
    slug: Schema.String,
    channel: Schema.Union([
      Schema.Literal("sms"),
      Schema.Literal("whatsapp"),
      Schema.Literal("email"),
    ]),
    status: Schema.Union([
      Schema.Literal("draft"),
      Schema.Literal("pending"),
      Schema.Literal("approved"),
      Schema.Literal("published"),
      Schema.Literal("rejected"),
      Schema.Literal("archived"),
    ]),
    createdAt: Schema.String,
    updatedAt: Schema.String,
  }).annotate({ identifier: "TemplateFamilyMember" }))();
export type TemplateTransferBlocker = {
  readonly kind:
    | "archived"
    | "different_access"
    | "share_link"
    | "newsletter"
    | "transfer"
    | "unsaved_changes"
    | "conflicts"
    | "unfinished_save"
    | "behind_git"
    | "entry_missing"
    | "path_taken"
    | "file_differs"
    | "id_taken"
    | "does_not_build"
    | "output_differs"
    | "sibling_changes"
    | "too_large";
  readonly message: string;
  readonly projectId: TemplateProjectId | null;
  readonly path: string | null;
};
export const TemplateTransferBlocker = /* @__PURE__ */ (() =>
  Schema.Struct({
    kind: Schema.Union([
      Schema.Literal("archived"),
      Schema.Literal("different_access"),
      Schema.Literal("share_link"),
      Schema.Literal("newsletter"),
      Schema.Literal("transfer"),
      Schema.Literal("unsaved_changes"),
      Schema.Literal("conflicts"),
      Schema.Literal("unfinished_save"),
      Schema.Literal("behind_git"),
      Schema.Literal("entry_missing"),
      Schema.Literal("path_taken"),
      Schema.Literal("file_differs"),
      Schema.Literal("id_taken"),
      Schema.Literal("does_not_build"),
      Schema.Literal("output_differs"),
      Schema.Literal("sibling_changes"),
      Schema.Literal("too_large"),
    ]),
    message: Schema.String,
    projectId: Schema.Union([TemplateProjectId, Schema.Null]),
    path: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "TemplateTransferBlocker" }))();
export type TemplateProject = {
  readonly id: TemplateProjectId;
  readonly name: string;
  readonly namespaceId: NamespaceId | null;
  readonly shared: boolean;
  readonly lifecycle: "active" | "archiving" | "archived";
  readonly lifecycleVersion: number;
  readonly lifecycleChangedAt: string | null;
  readonly templateCount: number;
  readonly createdAt: string;
  readonly updatedAt: string;
};
export const TemplateProject = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: TemplateProjectId,
    name: Schema.String,
    namespaceId: Schema.Union([NamespaceId, Schema.Null]),
    shared: Schema.Boolean,
    lifecycle: Schema.Union([
      Schema.Literal("active"),
      Schema.Literal("archiving"),
      Schema.Literal("archived"),
    ]).annotate({
      description:
        "`archived` keeps every file, version and setting but accepts no changes until it is restored. `archiving` is closed to changes too and is waiting for its last Git credentials to end.",
    }),
    lifecycleVersion: Schema.Finite.annotate({
      description:
        "Goes up each time the project is archived or restored. Pass it as `expectedVersion` to do either.",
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
    lifecycleChangedAt: Schema.Union([Schema.String, Schema.Null]),
    templateCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    createdAt: Schema.String,
    updatedAt: Schema.String,
  }).annotate({ identifier: "TemplateProject" }))();
export type TemplateInputContractPage = {
  readonly items: globalThis.ReadonlyArray<{
    readonly id: TemplateInputContractId;
    readonly organizationId: OrganizationId;
    readonly templateId: TemplateId;
    readonly version: number;
    readonly validationDigest: string;
    readonly schema: { readonly [x: string]: JsonValue };
    readonly createdAt: string;
  }>;
  readonly nextCursor: string | null;
};
export const TemplateInputContractPage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(
      Schema.Struct({
        id: TemplateInputContractId,
        organizationId: OrganizationId,
        templateId: TemplateId,
        version: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
          .check(
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          )
          .check(
            Schema.isLessThanOrEqualTo(9007199254740991).annotate({
              expected: "a value less than or equal to 9007199254740991",
            }),
          ),
        validationDigest: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{64}$",
          }),
        ),
        schema: Schema.Record(Schema.String, JsonValue),
        createdAt: Schema.String,
      }),
    ),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "TemplateInputContractPage" }))();
export type TemplatePublicationSummary = {
  readonly id: TemplatePublicationId;
  readonly version: number;
  readonly commitSha: string;
  readonly entryPath: string;
  readonly current: boolean;
  readonly publishedAt: string;
  readonly publishedBy: { readonly id: UserId; readonly name: string | null } | null;
  readonly inputContract: { readonly id: TemplateInputContractId; readonly version: number };
  readonly brand: {
    readonly slug: string;
    readonly digest: string;
    readonly binding: "default" | "named" | "embedded" | null;
  } | null;
};
export const TemplatePublicationSummary = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: TemplatePublicationId,
    version: Schema.Finite.annotate({
      description: "Which publication of the template this is, counting from 1. It never changes.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    commitSha: Schema.String,
    entryPath: Schema.String.annotate({
      description:
        "A path under templates/ or emails/ ending in email.html or whatsapp.html, optionally localized as in email.hi.html. A template or publication made before templates were HTML can carry a .tsx path, which no longer builds.",
    })
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
    current: Schema.Boolean.annotate({
      description: "Whether sends that name only the template use this publication.",
    }),
    publishedAt: Schema.String,
    publishedBy: Schema.Union([
      Schema.Struct({ id: UserId, name: Schema.Union([Schema.String, Schema.Null]) }),
      Schema.Null,
    ]).annotate({ description: "Who published it; null when it was not recorded." }),
    inputContract: Schema.Struct({
      id: TemplateInputContractId,
      version: Schema.Finite.check(Schema.isFinite().annotate({ expected: "a finite number" })),
    }),
    brand: Schema.Union([
      Schema.Struct({
        slug: Schema.String.check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$",
          }),
        ),
        digest: Schema.String,
        binding: Schema.Union([
          Schema.Union([
            Schema.Literal("default"),
            Schema.Literal("named"),
            Schema.Literal("embedded"),
          ]),
          Schema.Null,
        ]),
      }),
      Schema.Null,
    ]).annotate({
      description:
        "The brand it was built with. `default` followed the default brand, `named` imported this slug, `embedded` came from the project's own files, and null is an older publication that recorded neither.",
    }),
  }).annotate({ identifier: "TemplatePublicationSummary" }))();
export type TemplateSummary = {
  readonly id: TemplateId;
  readonly slug: string;
  readonly name: string;
  readonly channel: "sms" | "whatsapp" | "email";
  readonly projectId: TemplateProjectId;
  readonly namespaceId: NamespaceId | null;
  readonly shared: boolean;
  readonly projectLifecycle: "active" | "archiving" | "archived";
  readonly entryPath: string;
  readonly status: "draft" | "pending" | "approved" | "published" | "rejected" | "archived";
  readonly publishedAt: string | null;
  readonly brand: TemplatePublicationBrand | null;
  readonly fromDefault: TemplateFromDefault | null;
  readonly usageCount: number;
  readonly lastUsedAt: string | null;
  readonly createdAt: string;
  readonly updatedAt: string;
};
export const TemplateSummary = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: TemplateId,
    slug: Schema.String,
    name: Schema.String,
    channel: Schema.Union([
      Schema.Literal("sms"),
      Schema.Literal("whatsapp"),
      Schema.Literal("email"),
    ]),
    projectId: TemplateProjectId,
    namespaceId: Schema.Union([NamespaceId, Schema.Null]).annotate({
      description:
        "The namespace the template's project belongs to; every entry in a project shares it. Null at organization level. A namespace-scoped key reaches only its own namespace's templates and shared ones.",
    }),
    shared: Schema.Boolean.annotate({
      description:
        "Whether the template's project is shared with every namespace. Every entry in a project shares it. A namespace-scoped key reads and sends a shared template in its own namespace but cannot change it. Only an organization-level project is shared.",
    }),
    projectLifecycle: Schema.Union([
      Schema.Literal("active"),
      Schema.Literal("archiving"),
      Schema.Literal("archived"),
    ]).annotate({
      description:
        "Whether the template's project is active or archived. A template in an archived project still sends by id and slug, but cannot be changed until the project is restored.",
    }),
    entryPath: Schema.String.annotate({
      description:
        "A path under templates/ or emails/ ending in email.html or whatsapp.html, optionally localized as in email.hi.html. A template or publication made before templates were HTML can carry a .tsx path, which no longer builds.",
    })
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
    status: Schema.Union([
      Schema.Literal("draft"),
      Schema.Literal("pending"),
      Schema.Literal("approved"),
      Schema.Literal("published"),
      Schema.Literal("rejected"),
      Schema.Literal("archived"),
    ]),
    publishedAt: Schema.Union([Schema.String, Schema.Null]),
    brand: Schema.Union([TemplatePublicationBrand, Schema.Null]),
    fromDefault: Schema.Union([TemplateFromDefault, Schema.Null]),
    usageCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    lastUsedAt: Schema.Union([Schema.String, Schema.Null]),
    createdAt: Schema.String,
    updatedAt: Schema.String,
  }).annotate({ identifier: "TemplateSummary" }))();
export type WhatsAppTemplateComponent =
  | {
      readonly type: "HEADER";
      readonly format: "TEXT";
      readonly text: string;
      readonly example?: { readonly header_text: globalThis.ReadonlyArray<string> };
    }
  | {
      readonly type: "BODY";
      readonly text: string;
      readonly example?: {
        readonly body_text: globalThis.ReadonlyArray<globalThis.ReadonlyArray<string>>;
      };
    }
  | { readonly type: "FOOTER"; readonly text: string }
  | {
      readonly type: "BUTTONS";
      readonly buttons: globalThis.ReadonlyArray<WhatsAppTemplateButton>;
    };
export const WhatsAppTemplateComponent = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Struct({
      type: Schema.Literal("HEADER"),
      format: Schema.Literal("TEXT"),
      text: Schema.String,
      example: Schema.optionalKey(Schema.Struct({ header_text: Schema.Array(Schema.String) })),
    }),
    Schema.Struct({
      type: Schema.Literal("BODY"),
      text: Schema.String,
      example: Schema.optionalKey(
        Schema.Struct({ body_text: Schema.Array(Schema.Array(Schema.String)) }),
      ),
    }),
    Schema.Struct({ type: Schema.Literal("FOOTER"), text: Schema.String }),
    Schema.Struct({
      type: Schema.Literal("BUTTONS"),
      buttons: Schema.Array(WhatsAppTemplateButton),
    }),
  ]).annotate({ identifier: "WhatsAppTemplateComponent" }))();
export type TemplateTransfer = {
  readonly id: TemplateTransferId;
  readonly templateId: TemplateId;
  readonly source: {
    readonly projectId: TemplateProjectId;
    readonly projectName: string;
    readonly entryPath: string;
  };
  readonly target: {
    readonly projectId: TemplateProjectId;
    readonly projectName: string;
    readonly entryPath: string;
  };
  readonly state: "staging" | "moved" | "complete" | "reverting" | "abandoned";
  readonly problem: string | null;
  readonly targetCommitSha: string | null;
  readonly cleanupCommitSha: string | null;
  readonly removedPaths: globalThis.ReadonlyArray<string>;
  readonly keptFiles: globalThis.ReadonlyArray<{
    readonly path: string;
    readonly reason: "shared" | "changed" | "registered";
  }>;
  readonly sourceEmpty: boolean | null;
  readonly createdAt: string;
  readonly movedAt: string | null;
  readonly finishedAt: string | null;
};
export const TemplateTransfer = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: TemplateTransferId,
    templateId: TemplateId,
    source: Schema.Struct({
      projectId: TemplateProjectId,
      projectName: Schema.String,
      entryPath: Schema.String.annotate({
        description:
          "A path under templates/ or emails/ ending in email.html or whatsapp.html, optionally localized as in email.hi.html. A template or publication made before templates were HTML can carry a .tsx path, which no longer builds.",
      })
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
        ),
    }),
    target: Schema.Struct({
      projectId: TemplateProjectId,
      projectName: Schema.String,
      entryPath: Schema.String.annotate({
        description:
          "A path under templates/ or emails/ ending in email.html or whatsapp.html, optionally localized as in email.hi.html. A template or publication made before templates were HTML can carry a .tsx path, which no longer builds.",
      })
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
        ),
    }),
    state: Schema.Union([
      Schema.Literal("staging"),
      Schema.Literal("moved"),
      Schema.Literal("complete"),
      Schema.Literal("reverting"),
      Schema.Literal("abandoned"),
    ]).annotate({
      description:
        "`staging`: still in the source project. `moved`: in the destination, with the old copy still to remove. `complete`: finished. `reverting` and `abandoned`: it stayed in the source project. Resume a transfer that is `staging`, `moved` or `reverting` to finish it.",
    }),
    problem: Schema.Union([Schema.String, Schema.Null]),
    targetCommitSha: Schema.Union([Schema.String, Schema.Null]),
    cleanupCommitSha: Schema.Union([Schema.String, Schema.Null]),
    removedPaths: Schema.Array(Schema.String),
    keptFiles: Schema.Array(
      Schema.Struct({
        path: Schema.String,
        reason: Schema.Union([
          Schema.Literal("shared"),
          Schema.Literal("changed"),
          Schema.Literal("registered"),
        ]),
      }),
    ),
    sourceEmpty: Schema.Union([Schema.Boolean, Schema.Null]),
    createdAt: Schema.String,
    movedAt: Schema.Union([Schema.String, Schema.Null]),
    finishedAt: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "TemplateTransfer" }))();
export type TemplateStarterSuggestions = {
  readonly suggestions: globalThis.ReadonlyArray<TemplateStarterSuggestion>;
  readonly recreation: TemplateRecreationMatch | null;
};
export const TemplateStarterSuggestions = /* @__PURE__ */ (() =>
  Schema.Struct({
    suggestions: Schema.Array(TemplateStarterSuggestion).annotate({
      description: "Best first; a new email for this brief starts from the first.",
    }),
    recreation: Schema.Union([TemplateRecreationMatch, Schema.Null]),
  }).annotate({ identifier: "TemplateStarterSuggestions" }))();
export type TemplateFamily = {
  readonly id: TemplateFamilyId;
  readonly name: string;
  readonly namespaceId: NamespaceId | null;
  readonly members: globalThis.ReadonlyArray<TemplateFamilyMember>;
  readonly createdAt: string;
  readonly updatedAt: string;
};
export const TemplateFamily = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: TemplateFamilyId,
    name: Schema.String,
    namespaceId: Schema.Union([NamespaceId, Schema.Null]).annotate({
      description:
        "The namespace the family belongs to, which every member it gains shares. Null at organization level. A namespace-scoped key reaches only its own namespace's families.",
    }),
    members: Schema.Array(TemplateFamilyMember),
    createdAt: Schema.String,
    updatedAt: Schema.String,
  }).annotate({ identifier: "TemplateFamily" }))();
export type TemplateTransferPreview = {
  readonly templateId: TemplateId;
  readonly templateName: string;
  readonly source: {
    readonly projectId: TemplateProjectId;
    readonly projectName: string;
    readonly entryPath: string;
  };
  readonly target: {
    readonly projectId: TemplateProjectId;
    readonly projectName: string;
    readonly entryPath: string;
  };
  readonly live: {
    readonly publicationId: TemplatePublicationId;
    readonly version: number;
    readonly publishedAt: string;
    readonly matchesSaved: boolean;
  } | null;
  readonly files: globalThis.ReadonlyArray<{
    readonly path: string;
    readonly targetPath: string;
    readonly target: "added" | "same" | "differs";
    readonly source: "removed" | "kept";
  }>;
  readonly examples: globalThis.ReadonlyArray<{ readonly name: string; readonly matches: boolean }>;
  readonly otherTemplates: { readonly source: number; readonly target: number };
  readonly sourceEmpty: boolean;
  readonly blockers: globalThis.ReadonlyArray<TemplateTransferBlocker>;
  readonly diagnostics: globalThis.ReadonlyArray<{
    readonly code: string;
    readonly severity: "error" | "warning" | "info";
    readonly message: string;
    readonly origins: globalThis.ReadonlyArray<{
      readonly fileName: string;
      readonly lineNumber: number;
      readonly columnNumber: number;
    }>;
    readonly clients?: globalThis.ReadonlyArray<string> | null;
    readonly notes?: string | null;
    readonly provenance?: string | null;
    readonly fixtures?: globalThis.ReadonlyArray<string> | null;
    readonly occurrences?: globalThis.ReadonlyArray<
      globalThis.ReadonlyArray<{
        readonly fileName: string;
        readonly lineNumber: number;
        readonly columnNumber: number;
      }>
    > | null;
    readonly compatibility?: {
      readonly assessment: "risk" | "degradation" | "unverified" | "not-applicable";
      readonly title: string;
    } | null;
    readonly path?: string | null;
    readonly fix?: string | null;
    readonly span?: { readonly start: number; readonly end: number } | null;
    readonly upgrade?: string | null;
  }>;
  readonly previewToken: string | null;
  readonly expiresAt: string | null;
};
export const TemplateTransferPreview = /* @__PURE__ */ (() =>
  Schema.Struct({
    templateId: TemplateId,
    templateName: Schema.String,
    source: Schema.Struct({
      projectId: TemplateProjectId,
      projectName: Schema.String,
      entryPath: Schema.String.annotate({
        description:
          "A path under templates/ or emails/ ending in email.html or whatsapp.html, optionally localized as in email.hi.html. A template or publication made before templates were HTML can carry a .tsx path, which no longer builds.",
      })
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
        ),
    }),
    target: Schema.Struct({
      projectId: TemplateProjectId,
      projectName: Schema.String,
      entryPath: Schema.String.annotate({
        description:
          "A path under templates/ or emails/ ending in email.html or whatsapp.html, optionally localized as in email.hi.html. A template or publication made before templates were HTML can carry a .tsx path, which no longer builds.",
      })
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
        ),
    }),
    live: Schema.Union([
      Schema.Struct({
        publicationId: TemplatePublicationId,
        version: Schema.Finite.check(Schema.isFinite().annotate({ expected: "a finite number" })),
        publishedAt: Schema.String,
        matchesSaved: Schema.Boolean.annotate({
          description:
            "False when the saved files, or the brand they use, have changed since this version was published. The move takes the saved files; sends keep this version until you publish.",
        }),
      }),
      Schema.Null,
    ]),
    files: Schema.Array(
      Schema.Struct({
        path: Schema.String,
        targetPath: Schema.String,
        target: Schema.Union([
          Schema.Literal("added"),
          Schema.Literal("same"),
          Schema.Literal("differs"),
        ]),
        source: Schema.Union([Schema.Literal("removed"), Schema.Literal("kept")]),
      }),
    ),
    examples: Schema.Array(Schema.Struct({ name: Schema.String, matches: Schema.Boolean })),
    otherTemplates: Schema.Struct({
      source: Schema.Finite.check(Schema.isFinite().annotate({ expected: "a finite number" })),
      target: Schema.Finite.check(Schema.isFinite().annotate({ expected: "a finite number" })),
    }),
    sourceEmpty: Schema.Boolean.annotate({
      description: "Whether the move leaves the source project with no templates.",
    }),
    blockers: Schema.Array(TemplateTransferBlocker),
    diagnostics: Schema.Array(
      Schema.Struct({
        code: Schema.String,
        severity: Schema.Union([
          Schema.Literal("error"),
          Schema.Literal("warning"),
          Schema.Literal("info"),
        ]),
        message: Schema.String,
        origins: Schema.Array(
          Schema.Struct({
            fileName: Schema.String,
            lineNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            columnNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
          }),
        ),
        clients: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
        notes: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        provenance: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        fixtures: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
        occurrences: Schema.optionalKey(
          Schema.Union([
            Schema.Array(
              Schema.Array(
                Schema.Struct({
                  fileName: Schema.String,
                  lineNumber: Schema.Finite.check(
                    Schema.isInt().annotate({ expected: "an integer" }),
                  )
                    .check(
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    )
                    .check(
                      Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                        expected: "a value less than or equal to 9007199254740991",
                      }),
                    ),
                  columnNumber: Schema.Finite.check(
                    Schema.isInt().annotate({ expected: "an integer" }),
                  )
                    .check(
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    )
                    .check(
                      Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                        expected: "a value less than or equal to 9007199254740991",
                      }),
                    ),
                }),
              ),
            ),
            Schema.Null,
          ]),
        ),
        compatibility: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              assessment: Schema.Union([
                Schema.Literal("risk"),
                Schema.Literal("degradation"),
                Schema.Literal("unverified"),
                Schema.Literal("not-applicable"),
              ]),
              title: Schema.String,
            }),
            Schema.Null,
          ]),
        ),
        path: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        fix: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        span: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              start: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
              end: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
            Schema.Null,
          ]),
        ),
        upgrade: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
    ),
    previewToken: Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        "Pass it to transfer the template exactly as previewed. Null while `blockers` lists anything.",
    }),
    expiresAt: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "TemplateTransferPreview" }))();
export type TemplateProjectPage = {
  readonly items: globalThis.ReadonlyArray<TemplateProject>;
  readonly nextCursor: string | null;
};
export const TemplateProjectPage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(TemplateProject),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "TemplateProjectPage" }))();
export type TemplateProjectArchivePreview = {
  readonly project: TemplateProject;
  readonly blockers: globalThis.ReadonlyArray<TemplateProjectArchiveBlocker>;
  readonly templates: globalThis.ReadonlyArray<{
    readonly id: TemplateId;
    readonly name: string;
    readonly slug: string;
    readonly channel: "sms" | "whatsapp" | "email";
    readonly publicationId: TemplatePublicationId | null;
    readonly publishedAt: string | null;
    readonly uses: globalThis.ReadonlyArray<{
      readonly kind:
        | "topic"
        | "journey"
        | "campaign"
        | "campaign_run"
        | "scheduled_message"
        | "registration"
        | "issue_copy";
      readonly id: string;
      readonly name: string | null;
      readonly publicationId: TemplatePublicationId | null;
      readonly inputContractId: TemplateInputContractId | null;
    }>;
    readonly moreUses: boolean;
  }>;
  readonly moreTemplates: boolean;
};
export const TemplateProjectArchivePreview = /* @__PURE__ */ (() =>
  Schema.Struct({
    project: TemplateProject,
    blockers: Schema.Array(TemplateProjectArchiveBlocker),
    templates: Schema.Array(
      Schema.Struct({
        id: TemplateId,
        name: Schema.String,
        slug: Schema.String,
        channel: Schema.Union([
          Schema.Literal("sms"),
          Schema.Literal("whatsapp"),
          Schema.Literal("email"),
        ]),
        publicationId: Schema.Union([TemplatePublicationId, Schema.Null]),
        publishedAt: Schema.Union([Schema.String, Schema.Null]),
        uses: Schema.Array(
          Schema.Struct({
            kind: Schema.Union([
              Schema.Literal("topic"),
              Schema.Literal("journey"),
              Schema.Literal("campaign"),
              Schema.Literal("campaign_run"),
              Schema.Literal("scheduled_message"),
              Schema.Literal("registration"),
              Schema.Literal("issue_copy"),
            ]),
            id: Schema.String,
            name: Schema.Union([Schema.String, Schema.Null]),
            publicationId: Schema.Union([TemplatePublicationId, Schema.Null]),
            inputContractId: Schema.Union([TemplateInputContractId, Schema.Null]),
          }),
        ),
        moreUses: Schema.Boolean,
      }),
    ),
    moreTemplates: Schema.Boolean,
  }).annotate({ identifier: "TemplateProjectArchivePreview" }))();
export type TemplateProjectArchiveResult = {
  readonly project: TemplateProject;
  readonly retryAt: string | null;
};
export const TemplateProjectArchiveResult = /* @__PURE__ */ (() =>
  Schema.Struct({
    project: TemplateProject,
    retryAt: Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        "Null once the project is archived. Otherwise the project is closed to changes, and repeating the same request at this time finishes the archive.",
    }),
  }).annotate({ identifier: "TemplateProjectArchiveResult" }))();
export type TemplatePublicationPage = {
  readonly items: globalThis.ReadonlyArray<TemplatePublicationSummary>;
  readonly nextCursor: string | null;
};
export const TemplatePublicationPage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(TemplatePublicationSummary),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "TemplatePublicationPage" }))();
export type TemplatePage = {
  readonly items: globalThis.ReadonlyArray<TemplateSummary>;
  readonly nextCursor: string | null;
};
export const TemplatePage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(TemplateSummary),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "TemplatePage" }))();
export type Template = {
  readonly id: TemplateId;
  readonly slug: string;
  readonly name: string;
  readonly channel: "sms" | "whatsapp" | "email";
  readonly projectId: TemplateProjectId;
  readonly namespaceId: NamespaceId | null;
  readonly shared: boolean;
  readonly projectLifecycle: "active" | "archiving" | "archived";
  readonly entryPath: string;
  readonly status: "draft" | "pending" | "approved" | "published" | "rejected" | "archived";
  readonly publishedAt: string | null;
  readonly brand: TemplatePublicationBrand | null;
  readonly fromDefault: TemplateFromDefault | null;
  readonly usageCount: number;
  readonly lastUsedAt: string | null;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly familyId: TemplateFamilyId | null;
  readonly description: string | null;
  readonly category:
    | "transactional"
    | "marketing"
    | "support"
    | "notification"
    | "verification"
    | "reminder"
    | "alert"
    | null;
  readonly replyToDefault: globalThis.ReadonlyArray<string> | null;
  readonly trackingDefault: TemplateTrackingDefault | null;
  readonly mailboxHistory: TemplateMailboxHistory | null;
  readonly email: {
    readonly subject: string;
    readonly preheader: string | null;
    readonly headers: { readonly [x: string]: string } | null;
  } | null;
  readonly sms: {
    readonly body: string;
    readonly encoding: string | null;
    readonly estimatedSegments: number | null;
    readonly category: "transactional" | "promotional" | "service_implicit" | null;
  } | null;
  readonly whatsapp: {
    readonly name: string;
    readonly language: string;
    readonly category: "marketing" | "utility" | "authentication";
    readonly components: globalThis.ReadonlyArray<WhatsAppTemplateComponent>;
  } | null;
  readonly publicationId: TemplatePublicationId | null;
  readonly inputContractId: TemplateInputContractId | null;
  readonly inputSchema: { readonly [x: string]: JsonValue } | null;
};
export const Template = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: TemplateId,
    slug: Schema.String,
    name: Schema.String,
    channel: Schema.Union([
      Schema.Literal("sms"),
      Schema.Literal("whatsapp"),
      Schema.Literal("email"),
    ]),
    projectId: TemplateProjectId,
    namespaceId: Schema.Union([NamespaceId, Schema.Null]).annotate({
      description:
        "The namespace the template's project belongs to; every entry in a project shares it. Null at organization level. A namespace-scoped key reaches only its own namespace's templates and shared ones.",
    }),
    shared: Schema.Boolean.annotate({
      description:
        "Whether the template's project is shared with every namespace. Every entry in a project shares it. A namespace-scoped key reads and sends a shared template in its own namespace but cannot change it. Only an organization-level project is shared.",
    }),
    projectLifecycle: Schema.Union([
      Schema.Literal("active"),
      Schema.Literal("archiving"),
      Schema.Literal("archived"),
    ]).annotate({
      description:
        "Whether the template's project is active or archived. A template in an archived project still sends by id and slug, but cannot be changed until the project is restored.",
    }),
    entryPath: Schema.String.annotate({
      description:
        "A path under templates/ or emails/ ending in email.html or whatsapp.html, optionally localized as in email.hi.html. A template or publication made before templates were HTML can carry a .tsx path, which no longer builds.",
    })
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
    status: Schema.Union([
      Schema.Literal("draft"),
      Schema.Literal("pending"),
      Schema.Literal("approved"),
      Schema.Literal("published"),
      Schema.Literal("rejected"),
      Schema.Literal("archived"),
    ]),
    publishedAt: Schema.Union([Schema.String, Schema.Null]),
    brand: Schema.Union([TemplatePublicationBrand, Schema.Null]),
    fromDefault: Schema.Union([TemplateFromDefault, Schema.Null]),
    usageCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    lastUsedAt: Schema.Union([Schema.String, Schema.Null]),
    createdAt: Schema.String,
    updatedAt: Schema.String,
    familyId: Schema.Union([TemplateFamilyId, Schema.Null]),
    description: Schema.Union([Schema.String, Schema.Null]),
    category: Schema.Union([
      Schema.Union([
        Schema.Literal("transactional"),
        Schema.Literal("marketing"),
        Schema.Literal("support"),
        Schema.Literal("notification"),
        Schema.Literal("verification"),
        Schema.Literal("reminder"),
        Schema.Literal("alert"),
      ]),
      Schema.Null,
    ]),
    replyToDefault: Schema.Union([Schema.Array(Schema.String), Schema.Null]),
    trackingDefault: Schema.Union([TemplateTrackingDefault, Schema.Null]),
    mailboxHistory: Schema.Union([TemplateMailboxHistory, Schema.Null]).annotate({
      description:
        '`{ visibility: "excluded" }` keeps every send of this template out of mailbox history, whatever its domain, sender, or send chooses. Null inherits them. Verification templates are always excluded.',
    }),
    email: Schema.Union([
      Schema.Struct({
        subject: Schema.String,
        preheader: Schema.Union([Schema.String, Schema.Null]),
        headers: Schema.Union([Schema.Record(Schema.String, Schema.String), Schema.Null]),
      }),
      Schema.Null,
    ]),
    sms: Schema.Union([
      Schema.Struct({
        body: Schema.String,
        encoding: Schema.Union([Schema.String, Schema.Null]),
        estimatedSegments: Schema.Union([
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
        category: Schema.Union([
          Schema.Union([
            Schema.Literal("transactional"),
            Schema.Literal("promotional"),
            Schema.Literal("service_implicit"),
          ]),
          Schema.Null,
        ]),
      }),
      Schema.Null,
    ]),
    whatsapp: Schema.Union([
      Schema.Struct({
        name: Schema.String,
        language: Schema.String,
        category: Schema.Union([
          Schema.Literal("marketing"),
          Schema.Literal("utility"),
          Schema.Literal("authentication"),
        ]),
        components: Schema.Array(WhatsAppTemplateComponent),
      }),
      Schema.Null,
    ]),
    publicationId: Schema.Union([TemplatePublicationId, Schema.Null]),
    inputContractId: Schema.Union([TemplateInputContractId, Schema.Null]),
    inputSchema: Schema.Union([Schema.Record(Schema.String, JsonValue), Schema.Null]),
  }).annotate({ identifier: "Template" }))();
export type TemplateFamilyPage = {
  readonly items: globalThis.ReadonlyArray<TemplateFamily>;
  readonly nextCursor: string | null;
};
export const TemplateFamilyPage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(TemplateFamily),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "TemplateFamilyPage" }))();
export type DuplicatedTemplate = {
  readonly template: Template;
  readonly projectId: TemplateProjectId;
  readonly copied: {
    readonly files: globalThis.ReadonlyArray<string>;
    readonly sharedWith: globalThis.ReadonlyArray<{
      readonly templateId: TemplateId;
      readonly name: string;
    }>;
  };
};
export const DuplicatedTemplate = /* @__PURE__ */ (() =>
  Schema.Struct({
    template: Template,
    projectId: TemplateProjectId,
    copied: Schema.Struct({
      files: Schema.Array(Schema.String).annotate({
        description: "The project files the copy started with.",
      }),
      sharedWith: Schema.Array(
        Schema.Struct({ templateId: TemplateId, name: Schema.String }),
      ).annotate({
        description:
          "The source project's other templates that read one of those files. A later edit to that file there no longer reaches the copy.",
      }),
    }),
  }).annotate({ identifier: "DuplicatedTemplate" }))();
export type TemplateFromBrief = {
  readonly template: Template;
  readonly startedFrom: TemplateStarterSuggestion;
  readonly alternatives: globalThis.ReadonlyArray<TemplateStarterSuggestion>;
  readonly recreation: TemplateRecreationMatch | null;
  readonly ask: string;
};
export const TemplateFromBrief = /* @__PURE__ */ (() =>
  Schema.Struct({
    template: Template,
    startedFrom: TemplateStarterSuggestion,
    alternatives: Schema.Array(TemplateStarterSuggestion).annotate({
      description: "The other designs suggested for the brief, best first.",
    }),
    recreation: Schema.Union([TemplateRecreationMatch, Schema.Null]),
    ask: Schema.String.annotate({
      description:
        "The request to send the template assistant in the editor: the brief, then the design the project starts from and what the gallery has of a company email the brief names. The assistant adapts the design to it; nothing runs until it is sent.",
    }),
  }).annotate({
    description:
      "A template project created from a brief. `startedFrom` is the gallery design the project was created from.",
    identifier: "TemplateFromBrief",
  }))();
export type TemplateFromWebsite = {
  readonly template: Template;
  readonly website: { readonly url: string; readonly host: string };
  readonly ask: string;
};
export const TemplateFromWebsite = /* @__PURE__ */ (() =>
  Schema.Struct({
    template: Template,
    website: Schema.Struct({
      url: Schema.String.annotate({ description: "The address Samva checked, normalized." }),
      host: Schema.String,
    }),
    ask: Schema.String.annotate({
      description:
        "The request to send the template assistant in the editor. The assistant reads the site, rebuilds the project's theme and components to match it, and proposes a brand that changes nothing until the customer applies it.",
    }),
  }).annotate({ identifier: "TemplateFromWebsite" }))();
export type TemplatesListQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
  readonly category?:
    | "transactional"
    | "marketing"
    | "support"
    | "notification"
    | "verification"
    | "reminder"
    | "alert";
  readonly channel?: "sms" | "whatsapp" | "email";
  readonly status?: "draft" | "pending" | "approved" | "published" | "rejected" | "archived";
  readonly search?: string;
  readonly projectId?: TemplateProjectId;
  readonly projectLifecycle?: "active" | "archived";
  readonly namespaceId?: NamespaceId;
  readonly shared?: boolean | null;
};
export const TemplatesListQuery = /* @__PURE__ */ (() =>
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
    category: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("transactional"),
        Schema.Literal("marketing"),
        Schema.Literal("support"),
        Schema.Literal("notification"),
        Schema.Literal("verification"),
        Schema.Literal("reminder"),
        Schema.Literal("alert"),
      ]),
    ),
    channel: Schema.optionalKey(
      Schema.Union([Schema.Literal("sms"), Schema.Literal("whatsapp"), Schema.Literal("email")]),
    ),
    status: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("draft"),
        Schema.Literal("pending"),
        Schema.Literal("approved"),
        Schema.Literal("published"),
        Schema.Literal("rejected"),
        Schema.Literal("archived"),
      ]),
    ),
    search: Schema.optionalKey(Schema.String),
    projectId: Schema.optionalKey(TemplateProjectId),
    projectLifecycle: Schema.optionalKey(
      Schema.Union([Schema.Literal("active"), Schema.Literal("archived")]).annotate({
        description:
          "Only templates in active projects, or only those in archived ones. A project whose archive has started counts as archived. Omitted, both.",
      }),
    ),
    namespaceId: Schema.optionalKey(
      Schema.Union([NamespaceId]).annotate({
        description:
          "Only the templates this namespace uses: its own and those shared with every namespace (add `shared=false` for its own only). A namespace-scoped key lists its own namespace's and shared templates.",
      }),
    ),
    shared: Schema.optionalKey(
      Schema.Union([Schema.Boolean, Schema.Null]).annotate({
        description:
          "Only templates whose project is shared with every namespace (true), or only unshared ones (false).",
      }),
    ),
  }))();
export type TemplatesList200 = TemplatePage;
export const TemplatesList200 = TemplatePage;
export type TemplatesList400 = MalformedRequestError;
export const TemplatesList400 = MalformedRequestError;
export type TemplatesList401 = UnauthorizedError;
export const TemplatesList401 = UnauthorizedError;
export type TemplatesList403 = ForbiddenError;
export const TemplatesList403 = ForbiddenError;
export type TemplatesList422 = ValidationError;
export const TemplatesList422 = ValidationError;
export type TemplatesList500 = InternalError;
export const TemplatesList500 = InternalError;
export type TemplatesList504 = GatewayTimeoutError;
export const TemplatesList504 = GatewayTimeoutError;
export type TemplatesCreateHeaders = { readonly "idempotency-key": string };
export const TemplatesCreateHeaders = /* @__PURE__ */ (() =>
  Schema.Struct({
    "idempotency-key": Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({ expected: "a string with at most 255 code points" }),
      )
      .check(
        Schema.isMaxLength(255).annotate({ expected: "a value with a length of at most 255" }),
      ),
  }))();
export type TemplatesCreateRequestJson = {
  readonly name?: string | null;
  readonly shareLinkSlug?: string | null;
  readonly projectName?: string | null;
  readonly slug?: string | null;
  readonly galleryTemplateId?: string | null;
  readonly useBrand?: boolean | null;
  readonly description?: string | null;
  readonly category?:
    | "transactional"
    | "marketing"
    | "support"
    | "notification"
    | "verification"
    | "reminder"
    | "alert"
    | null;
  readonly namespaceId?: NamespaceId | null;
  readonly shared?: boolean | null;
};
export const TemplatesCreateRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        )
          .check(
            Schema.isMaxCodePoints(200).annotate({
              expected: "a string with at most 200 code points",
            }),
          )
          .check(
            Schema.isMaxLength(200).annotate({ expected: "a value with a length of at most 200" }),
          ),
        Schema.Null,
      ]).annotate({
        description:
          "Required for a named or gallery project. Omit when copying a share link with shareLinkSlug.",
      }),
    ),
    shareLinkSlug: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-z0-9-]{3,60}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-z0-9-]{3,60}$",
          }),
        ),
        Schema.Null,
      ]).annotate({
        description:
          "Copy every exported entry into the current organization, or open its existing copy. When supplied, this is the only payload field. The project's name and brand come from the starter snapshot.",
      }),
    ),
    projectName: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        )
          .check(
            Schema.isMaxCodePoints(200).annotate({
              expected: "a string with at most 200 code points",
            }),
          )
          .check(
            Schema.isMaxLength(200).annotate({ expected: "a value with a length of at most 200" }),
          ),
        Schema.Null,
      ]),
    ),
    slug: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-z0-9]+(?:-[a-z0-9]+)*$",
          }),
        ),
        Schema.Null,
      ]),
    ),
    galleryTemplateId: Schema.optionalKey(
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
    useBrand: Schema.optionalKey(
      Schema.Union([
        Schema.Boolean.annotate({
          description:
            "With `galleryTemplateId`: whether the new project's `theme.css` imports the organization's default brand (`@import \"samva:brand\";`) over the starter's look. Defaults to false.",
        }),
        Schema.Null,
      ]),
    ),
    description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    category: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          Schema.Literal("transactional"),
          Schema.Literal("marketing"),
          Schema.Literal("support"),
          Schema.Literal("notification"),
          Schema.Literal("verification"),
          Schema.Literal("reminder"),
          Schema.Literal("alert"),
        ]),
        Schema.Null,
      ]),
    ),
    namespaceId: Schema.optionalKey(
      Schema.Union([NamespaceId, Schema.Null]).annotate({
        description:
          "The namespace the new template project belongs to; the project and every entry added to it share it. Omit for organization level. A namespace-scoped key always creates in its own namespace.",
      }),
    ),
    shared: Schema.optionalKey(
      Schema.Union([Schema.Boolean, Schema.Null]).annotate({
        description:
          "Share the new organization-level project with every namespace: namespace-scoped keys read and send its entries but cannot change them. Defaults to false. Not with `namespaceId`, and not from a namespace-scoped key.",
      }),
    ),
  }))();
export type TemplatesCreate201 = Template;
export const TemplatesCreate201 = Template;
export type TemplatesCreate400 = MalformedRequestError;
export const TemplatesCreate400 = MalformedRequestError;
export type TemplatesCreate401 = UnauthorizedError;
export const TemplatesCreate401 = UnauthorizedError;
export type TemplatesCreate403 = ForbiddenError;
export const TemplatesCreate403 = ForbiddenError;
export type TemplatesCreate404 = ResourceNotFoundError;
export const TemplatesCreate404 = ResourceNotFoundError;
export type TemplatesCreate409 = ConflictError | TemplateInUseError;
export const TemplatesCreate409 = /* @__PURE__ */ (() =>
  Schema.Union([ConflictError, TemplateInUseError]))();
export type TemplatesCreate410 = ShareLinkUnavailable;
export const TemplatesCreate410 = ShareLinkUnavailable;
export type TemplatesCreate422 = TemplateSourceError | ValidationError;
export const TemplatesCreate422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesCreate500 = InternalError;
export const TemplatesCreate500 = InternalError;
export type TemplatesCreate503 = ServiceUnavailableError;
export const TemplatesCreate503 = ServiceUnavailableError;
export type TemplatesCreate504 = GatewayTimeoutError;
export const TemplatesCreate504 = GatewayTimeoutError;
export type TemplatesGetByIdPathParams = { readonly id: TemplateId };
export const TemplatesGetByIdPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId }))();
export type TemplatesGetById200 = Template;
export const TemplatesGetById200 = Template;
export type TemplatesGetById400 = MalformedRequestError;
export const TemplatesGetById400 = MalformedRequestError;
export type TemplatesGetById401 = UnauthorizedError;
export const TemplatesGetById401 = UnauthorizedError;
export type TemplatesGetById403 = ForbiddenError;
export const TemplatesGetById403 = ForbiddenError;
export type TemplatesGetById404 = ResourceNotFoundError;
export const TemplatesGetById404 = ResourceNotFoundError;
export type TemplatesGetById422 = ValidationError;
export const TemplatesGetById422 = ValidationError;
export type TemplatesGetById500 = InternalError;
export const TemplatesGetById500 = InternalError;
export type TemplatesGetById504 = GatewayTimeoutError;
export const TemplatesGetById504 = GatewayTimeoutError;
export type TemplatesDeletePathParams = { readonly id: TemplateId };
export const TemplatesDeletePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId }))();
export type TemplatesDelete200 = SuccessResponse;
export const TemplatesDelete200 = SuccessResponse;
export type TemplatesDelete400 = MalformedRequestError;
export const TemplatesDelete400 = MalformedRequestError;
export type TemplatesDelete401 = UnauthorizedError;
export const TemplatesDelete401 = UnauthorizedError;
export type TemplatesDelete403 = ForbiddenError;
export const TemplatesDelete403 = ForbiddenError;
export type TemplatesDelete404 = ResourceNotFoundError;
export const TemplatesDelete404 = ResourceNotFoundError;
export type TemplatesDelete409 = ConflictError | TemplateInUseError;
export const TemplatesDelete409 = /* @__PURE__ */ (() =>
  Schema.Union([ConflictError, TemplateInUseError]))();
export type TemplatesDelete422 = ValidationError;
export const TemplatesDelete422 = ValidationError;
export type TemplatesDelete500 = InternalError;
export const TemplatesDelete500 = InternalError;
export type TemplatesDelete504 = GatewayTimeoutError;
export const TemplatesDelete504 = GatewayTimeoutError;
export type TemplatesUpdatePathParams = { readonly id: TemplateId };
export const TemplatesUpdatePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId }))();
export type TemplatesUpdateRequestJson = {
  readonly data: {
    readonly name?: string | null;
    readonly slug?: string | null;
    readonly entryPath?: string | null;
    readonly description?: string | null;
    readonly category?:
      | "transactional"
      | "marketing"
      | "support"
      | "notification"
      | "verification"
      | "reminder"
      | "alert"
      | null;
    readonly fromDefault?: TemplateFromDefaultInput | null;
    readonly replyToDefault?: globalThis.ReadonlyArray<string> | null;
    readonly trackingDefault?: TemplateTrackingDefault | null;
    readonly shared?: boolean | null;
    readonly mailboxHistory?: TemplateMailboxHistory | null;
  };
};
export const TemplatesUpdateRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    data: Schema.Struct({
      name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      slug: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-z0-9]+(?:-[a-z0-9]+)*$",
            }),
          ),
          Schema.Null,
        ]),
      ),
      entryPath: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description:
              "A path under templates/ or emails/ ending in email.html or whatsapp.html, optionally localized as in email.hi.html, at most 1024 characters, with no backslash, . or .., or .git segments.",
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
          Schema.Null,
        ]),
      ),
      description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      category: Schema.optionalKey(
        Schema.Union([
          Schema.Union([
            Schema.Literal("transactional"),
            Schema.Literal("marketing"),
            Schema.Literal("support"),
            Schema.Literal("notification"),
            Schema.Literal("verification"),
            Schema.Literal("reminder"),
            Schema.Literal("alert"),
          ]),
          Schema.Null,
        ]),
      ),
      fromDefault: Schema.optionalKey(Schema.Union([TemplateFromDefaultInput, Schema.Null])),
      replyToDefault: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
      trackingDefault: Schema.optionalKey(
        Schema.Union([TemplateTrackingDefault, Schema.Null]).annotate({
          description:
            "Engagement tracking for sends of this template: `opens` and `clicks`, each inherited from the domain and organization defaults when omitted. A send request's own `tracking` still wins. Null clears the template's default.",
        }),
      ),
      shared: Schema.optionalKey(
        Schema.Union([Schema.Boolean, Schema.Null]).annotate({
          description:
            "Share the template's project with every namespace, or stop sharing it. Applies to every entry in the project. Only an organization-level project is shared.",
        }),
      ),
      mailboxHistory: Schema.optionalKey(
        Schema.Union([TemplateMailboxHistory, Schema.Null]).annotate({
          description:
            '`{ visibility: "excluded" }` keeps every send of this template out of mailbox history, whatever its domain, sender, or send chooses. Null clears it to inherit; omit to leave it unchanged. A template has no recording choice. Verification templates are always excluded.',
        }),
      ),
    }),
  }))();
export type TemplatesUpdate200 = Template;
export const TemplatesUpdate200 = Template;
export type TemplatesUpdate400 = MalformedRequestError;
export const TemplatesUpdate400 = MalformedRequestError;
export type TemplatesUpdate401 = UnauthorizedError;
export const TemplatesUpdate401 = UnauthorizedError;
export type TemplatesUpdate403 = ForbiddenError;
export const TemplatesUpdate403 = ForbiddenError;
export type TemplatesUpdate404 = ResourceNotFoundError;
export const TemplatesUpdate404 = ResourceNotFoundError;
export type TemplatesUpdate409 = ConflictError;
export const TemplatesUpdate409 = ConflictError;
export type TemplatesUpdate422 = ValidationError;
export const TemplatesUpdate422 = ValidationError;
export type TemplatesUpdate500 = InternalError;
export const TemplatesUpdate500 = InternalError;
export type TemplatesUpdate504 = GatewayTimeoutError;
export const TemplatesUpdate504 = GatewayTimeoutError;
export type TemplatesDuplicatePathParams = { readonly id: TemplateId };
export const TemplatesDuplicatePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId }))();
export type TemplatesDuplicateHeaders = { readonly "idempotency-key": string };
export const TemplatesDuplicateHeaders = /* @__PURE__ */ (() =>
  Schema.Struct({
    "idempotency-key": Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({ expected: "a string with at most 255 code points" }),
      )
      .check(
        Schema.isMaxLength(255).annotate({ expected: "a value with a length of at most 255" }),
      ),
  }))();
export type TemplatesDuplicateRequestJson = {
  readonly name: string;
  readonly expectedRevision?: string | null;
  readonly namespaceId?: NamespaceId | null;
};
export const TemplatesDuplicateRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    name: Schema.String.annotate({
      description: "The name of the copy and of its project. The copy's slug is made from it.",
    })
      .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
      .check(
        Schema.isMaxCodePoints(256).annotate({ expected: "a string with at most 256 code points" }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\S[\\s\\S]*\\S$|^\\S$|^$", "u")).annotate({
          expected: "a string matching the RegExp ^\\S[\\s\\S]*\\S$|^\\S$|^$",
        }),
      )
      .check(
        Schema.isMaxLength(256).annotate({ expected: "a value with a length of at most 256" }),
      ),
    expectedRevision: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          "The workspace revision to copy, unsaved edits included. A draft that has moved on answers 409. Omit to copy the current published version.",
      }),
    ),
    namespaceId: Schema.optionalKey(
      Schema.Union([NamespaceId, Schema.Null]).annotate({
        description:
          "The namespace the copy belongs to. Omit for the source's namespace, or pass null for organization level. A namespace-scoped key always creates in its own namespace.",
      }),
    ),
  }))();
export type TemplatesDuplicate201 = DuplicatedTemplate;
export const TemplatesDuplicate201 = DuplicatedTemplate;
export type TemplatesDuplicate400 = MalformedRequestError;
export const TemplatesDuplicate400 = MalformedRequestError;
export type TemplatesDuplicate401 = UnauthorizedError;
export const TemplatesDuplicate401 = UnauthorizedError;
export type TemplatesDuplicate403 = ForbiddenError;
export const TemplatesDuplicate403 = ForbiddenError;
export type TemplatesDuplicate404 = ResourceNotFoundError;
export const TemplatesDuplicate404 = ResourceNotFoundError;
export type TemplatesDuplicate409 = ConflictError;
export const TemplatesDuplicate409 = ConflictError;
export type TemplatesDuplicate422 = TemplateSourceError | ValidationError;
export const TemplatesDuplicate422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesDuplicate500 = InternalError;
export const TemplatesDuplicate500 = InternalError;
export type TemplatesDuplicate503 = ServiceUnavailableError;
export const TemplatesDuplicate503 = ServiceUnavailableError;
export type TemplatesDuplicate504 = GatewayTimeoutError;
export const TemplatesDuplicate504 = GatewayTimeoutError;
export type TemplatesListInputContractsPathParams = { readonly id: TemplateId };
export const TemplatesListInputContractsPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId }))();
export type TemplatesListInputContractsQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
};
export const TemplatesListInputContractsQuery = /* @__PURE__ */ (() =>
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
export type TemplatesListInputContracts200 = TemplateInputContractPage;
export const TemplatesListInputContracts200 = TemplateInputContractPage;
export type TemplatesListInputContracts400 = MalformedRequestError;
export const TemplatesListInputContracts400 = MalformedRequestError;
export type TemplatesListInputContracts401 = UnauthorizedError;
export const TemplatesListInputContracts401 = UnauthorizedError;
export type TemplatesListInputContracts403 = ForbiddenError;
export const TemplatesListInputContracts403 = ForbiddenError;
export type TemplatesListInputContracts404 = ResourceNotFoundError;
export const TemplatesListInputContracts404 = ResourceNotFoundError;
export type TemplatesListInputContracts422 = ValidationError;
export const TemplatesListInputContracts422 = ValidationError;
export type TemplatesListInputContracts500 = InternalError;
export const TemplatesListInputContracts500 = InternalError;
export type TemplatesListInputContracts504 = GatewayTimeoutError;
export const TemplatesListInputContracts504 = GatewayTimeoutError;
export type TemplatesGetInputContractPathParams = {
  readonly id: TemplateId;
  readonly inputContractId: TemplateInputContractId;
};
export const TemplatesGetInputContractPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId, inputContractId: TemplateInputContractId }))();
export type TemplatesGetInputContract200 = {
  readonly id: TemplateInputContractId;
  readonly organizationId: OrganizationId;
  readonly templateId: TemplateId;
  readonly version: number;
  readonly validationDigest: string;
  readonly schema: { readonly [x: string]: JsonValue };
  readonly createdAt: string;
};
export const TemplatesGetInputContract200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: TemplateInputContractId,
    organizationId: OrganizationId,
    templateId: TemplateId,
    version: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(9007199254740991).annotate({
          expected: "a value less than or equal to 9007199254740991",
        }),
      ),
    validationDigest: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{64}$",
      }),
    ),
    schema: Schema.Record(Schema.String, JsonValue),
    createdAt: Schema.String,
  }))();
export type TemplatesGetInputContract400 = MalformedRequestError;
export const TemplatesGetInputContract400 = MalformedRequestError;
export type TemplatesGetInputContract401 = UnauthorizedError;
export const TemplatesGetInputContract401 = UnauthorizedError;
export type TemplatesGetInputContract403 = ForbiddenError;
export const TemplatesGetInputContract403 = ForbiddenError;
export type TemplatesGetInputContract404 = ResourceNotFoundError;
export const TemplatesGetInputContract404 = ResourceNotFoundError;
export type TemplatesGetInputContract422 = ValidationError;
export const TemplatesGetInputContract422 = ValidationError;
export type TemplatesGetInputContract500 = InternalError;
export const TemplatesGetInputContract500 = InternalError;
export type TemplatesGetInputContract504 = GatewayTimeoutError;
export const TemplatesGetInputContract504 = GatewayTimeoutError;
export type TemplatesListPublicationsPathParams = { readonly id: TemplateId };
export const TemplatesListPublicationsPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId }))();
export type TemplatesListPublicationsQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
};
export const TemplatesListPublicationsQuery = /* @__PURE__ */ (() =>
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
export type TemplatesListPublications200 = TemplatePublicationPage;
export const TemplatesListPublications200 = TemplatePublicationPage;
export type TemplatesListPublications400 = MalformedRequestError;
export const TemplatesListPublications400 = MalformedRequestError;
export type TemplatesListPublications401 = UnauthorizedError;
export const TemplatesListPublications401 = UnauthorizedError;
export type TemplatesListPublications403 = ForbiddenError;
export const TemplatesListPublications403 = ForbiddenError;
export type TemplatesListPublications404 = ResourceNotFoundError;
export const TemplatesListPublications404 = ResourceNotFoundError;
export type TemplatesListPublications422 = ValidationError;
export const TemplatesListPublications422 = ValidationError;
export type TemplatesListPublications500 = InternalError;
export const TemplatesListPublications500 = InternalError;
export type TemplatesListPublications504 = GatewayTimeoutError;
export const TemplatesListPublications504 = GatewayTimeoutError;
export type TemplatesPublishPathParams = { readonly id: TemplateId };
export const TemplatesPublishPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId }))();
export type TemplatesPublishHeaders = { readonly "idempotency-key"?: string };
export const TemplatesPublishHeaders = /* @__PURE__ */ (() =>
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
export type TemplatesPublishRequestJson = {
  readonly projectId: TemplateProjectId;
  readonly commitSha: string;
  readonly entryPath: string;
  readonly expectedWorkspaceRevision: string;
  readonly ifCurrentPublicationId?: "none" | TemplatePublicationId | null;
  readonly ifBrand?: "none" | { readonly id: BrandId; readonly digest: string } | null;
};
export const TemplatesPublishRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    projectId: TemplateProjectId,
    commitSha: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
    entryPath: Schema.String.annotate({
      description:
        "A path under templates/ or emails/ ending in email.html or whatsapp.html, optionally localized as in email.hi.html, at most 1024 characters, with no backslash, . or .., or .git segments.",
    })
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
    expectedWorkspaceRevision: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    ),
    ifCurrentPublicationId: Schema.optionalKey(
      Schema.Union([Schema.Literal("none"), TemplatePublicationId, Schema.Null]),
    ),
    ifBrand: Schema.optionalKey(
      Schema.Union([
        Schema.Literal("none"),
        Schema.Struct({
          id: BrandId,
          digest: Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-f0-9]{64}$",
            }),
          ),
        }),
        Schema.Null,
      ]),
    ),
  }))();
export type TemplatesPublish201 = {
  readonly id: TemplatePublicationId;
  readonly organizationId: OrganizationId;
  readonly projectId: TemplateProjectId;
  readonly templateId: TemplateId;
  readonly inputContractId: TemplateInputContractId;
  readonly commitSha: string;
  readonly treeSha: string;
  readonly entryPath: string;
  readonly buildIdentity: string;
  readonly manifest: {
    readonly templateKey: string;
    readonly compiler: string;
    readonly input: { readonly schemaDigest: string; readonly contractDigest: string };
    readonly assets: {
      readonly base: string;
      readonly entries: globalThis.ReadonlyArray<{
        readonly path: string;
        readonly fileName: string;
        readonly digest: string;
        readonly bytes: number;
        readonly contentType: string;
        readonly url: string;
      }>;
    };
    readonly brand?: {
      readonly id?: BrandId;
      readonly binding?: "default" | "named" | "embedded";
      readonly slug: string;
      readonly css: string;
      readonly assets: BrandAssets;
      readonly footer: BrandFooter;
      readonly renderedFooter: BrandRenderedFooter;
      readonly digest: string;
      readonly rendersFooter: "every" | "some" | "none";
    };
    readonly compiled?: {
      readonly version?: number;
      readonly digest: string;
      readonly bytes: number;
    };
    readonly source: {
      readonly commitSha: string;
      readonly treeSha: string;
      readonly treeDigest: string;
      readonly entryPath: string | string;
    };
  };
  readonly compiled: { readonly key: string; readonly digest: string };
  readonly assets: globalThis.ReadonlyArray<{
    readonly path: string;
    readonly fileName: string;
    readonly digest: string;
    readonly bytes: number;
    readonly contentType: string;
    readonly url: string;
  }>;
  readonly warnings: globalThis.ReadonlyArray<{
    readonly code: string;
    readonly severity: "error" | "warning" | "info";
    readonly message: string;
    readonly origins: globalThis.ReadonlyArray<{
      readonly fileName: string;
      readonly lineNumber: number;
      readonly columnNumber: number;
    }>;
    readonly clients?: globalThis.ReadonlyArray<string> | null;
    readonly notes?: string | null;
    readonly provenance?: string | null;
    readonly fixtures?: globalThis.ReadonlyArray<string> | null;
    readonly occurrences?: globalThis.ReadonlyArray<
      globalThis.ReadonlyArray<{
        readonly fileName: string;
        readonly lineNumber: number;
        readonly columnNumber: number;
      }>
    > | null;
    readonly compatibility?: {
      readonly assessment: "risk" | "degradation" | "unverified" | "not-applicable";
      readonly title: string;
    } | null;
    readonly path?: string | null;
    readonly fix?: string | null;
    readonly span?: { readonly start: number; readonly end: number } | null;
    readonly upgrade?: string | null;
  }>;
  readonly incompatibilities: globalThis.ReadonlyArray<{
    readonly code: string;
    readonly severity: "error" | "warning" | "info";
    readonly message: string;
    readonly origins: globalThis.ReadonlyArray<{
      readonly fileName: string;
      readonly lineNumber: number;
      readonly columnNumber: number;
    }>;
    readonly clients?: globalThis.ReadonlyArray<string> | null;
    readonly notes?: string | null;
    readonly provenance?: string | null;
    readonly fixtures?: globalThis.ReadonlyArray<string> | null;
    readonly occurrences?: globalThis.ReadonlyArray<
      globalThis.ReadonlyArray<{
        readonly fileName: string;
        readonly lineNumber: number;
        readonly columnNumber: number;
      }>
    > | null;
    readonly compatibility?: {
      readonly assessment: "risk" | "degradation" | "unverified" | "not-applicable";
      readonly title: string;
    } | null;
  }>;
  readonly status: string;
  readonly publishedAt: string;
  readonly publishedBy: string | null;
  readonly createdAt: string;
};
export const TemplatesPublish201 = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: TemplatePublicationId,
    organizationId: OrganizationId,
    projectId: TemplateProjectId,
    templateId: TemplateId,
    inputContractId: TemplateInputContractId,
    commitSha: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
    treeSha: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
    entryPath: Schema.String.annotate({
      description:
        "A path under templates/ or emails/ ending in email.html or whatsapp.html, optionally localized as in email.hi.html. A template or publication made before templates were HTML can carry a .tsx path, which no longer builds.",
    })
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
    buildIdentity: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{64}$",
      }),
    ),
    manifest: Schema.Struct({
      templateKey: Schema.String.check(
        Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
      ),
      compiler: Schema.String.check(
        Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
      ),
      input: Schema.Struct({
        schemaDigest: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{64}$",
          }),
        ),
        contractDigest: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{64}$",
          }),
        ),
      }),
      assets: Schema.Struct({
        base: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^https?:\\/\\/", "u")).annotate({
            expected: "a string matching the RegExp ^https?:\\/\\/",
          }),
        ),
        entries: Schema.Array(
          Schema.Struct({
            path: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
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
            fileName: Schema.String.check(
              Schema.isPattern(
                new globalThis.RegExp("^[a-f0-9]{64}(?:\\.[A-Za-z0-9]+)?$", "u"),
              ).annotate({
                expected: "a string matching the RegExp ^[a-f0-9]{64}(?:\\.[A-Za-z0-9]+)?$",
              }),
            ),
            digest: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
                expected: "a string matching the RegExp ^[a-f0-9]{64}$",
              }),
            ),
            bytes: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
            contentType: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            ),
            url: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^https?:\\/\\/", "u")).annotate({
                expected: "a string matching the RegExp ^https?:\\/\\/",
              }),
            ),
          }),
        ).check(
          Schema.isMaxLength(32).annotate({ expected: "a value with a length of at most 32" }),
        ),
      }),
      brand: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(BrandId),
          binding: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("default"),
              Schema.Literal("named"),
              Schema.Literal("embedded"),
            ]),
          ),
          slug: Schema.String.check(
            Schema.isPattern(
              new globalThis.RegExp("^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$",
            }),
          ),
          css: Schema.String,
          assets: BrandAssets,
          footer: BrandFooter,
          renderedFooter: BrandRenderedFooter,
          digest: Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-f0-9]{64}$",
            }),
          ),
          rendersFooter: Schema.Union([
            Schema.Literal("every"),
            Schema.Literal("some"),
            Schema.Literal("none"),
          ]),
        }),
      ),
      compiled: Schema.optionalKey(
        Schema.Struct({
          version: Schema.optionalKey(
            Schema.Finite.annotate({
              description: "Absent on a publication made before compiled formats were recorded.",
            })
              .check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
          ),
          digest: Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-f0-9]{64}$",
            }),
          ),
          bytes: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
        }),
      ),
      source: Schema.Struct({
        commitSha: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{40}$",
          }),
        ),
        treeSha: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{40}$",
          }),
        ),
        treeDigest: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{64}$",
          }),
        ),
        entryPath: Schema.Union([
          Schema.String.annotate({
            description:
              "A path under templates/ or emails/ ending in email.html or whatsapp.html, optionally localized as in email.hi.html. A template or publication made before templates were HTML can carry a .tsx path, which no longer builds.",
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
        ]),
      }),
    }),
    compiled: Schema.Struct({
      key: Schema.String.check(
        Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
      ),
      digest: Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]{64}$",
        }),
      ),
    }),
    assets: Schema.Array(
      Schema.Struct({
        path: Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        )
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
        fileName: Schema.String.check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-f0-9]{64}(?:\\.[A-Za-z0-9]+)?$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{64}(?:\\.[A-Za-z0-9]+)?$",
          }),
        ),
        digest: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{64}$",
          }),
        ),
        bytes: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
        contentType: Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        ),
        url: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^https?:\\/\\/", "u")).annotate({
            expected: "a string matching the RegExp ^https?:\\/\\/",
          }),
        ),
      }),
    ),
    warnings: Schema.Array(
      Schema.Struct({
        code: Schema.String,
        severity: Schema.Union([
          Schema.Literal("error"),
          Schema.Literal("warning"),
          Schema.Literal("info"),
        ]),
        message: Schema.String,
        origins: Schema.Array(
          Schema.Struct({
            fileName: Schema.String,
            lineNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            columnNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
          }),
        ),
        clients: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
        notes: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        provenance: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        fixtures: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
        occurrences: Schema.optionalKey(
          Schema.Union([
            Schema.Array(
              Schema.Array(
                Schema.Struct({
                  fileName: Schema.String,
                  lineNumber: Schema.Finite.check(
                    Schema.isInt().annotate({ expected: "an integer" }),
                  )
                    .check(
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    )
                    .check(
                      Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                        expected: "a value less than or equal to 9007199254740991",
                      }),
                    ),
                  columnNumber: Schema.Finite.check(
                    Schema.isInt().annotate({ expected: "an integer" }),
                  )
                    .check(
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    )
                    .check(
                      Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                        expected: "a value less than or equal to 9007199254740991",
                      }),
                    ),
                }),
              ),
            ),
            Schema.Null,
          ]),
        ),
        compatibility: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              assessment: Schema.Union([
                Schema.Literal("risk"),
                Schema.Literal("degradation"),
                Schema.Literal("unverified"),
                Schema.Literal("not-applicable"),
              ]),
              title: Schema.String,
            }),
            Schema.Null,
          ]),
        ),
        path: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        fix: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        span: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              start: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
              end: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
            Schema.Null,
          ]),
        ),
        upgrade: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
    ),
    incompatibilities: Schema.Array(
      Schema.Struct({
        code: Schema.String,
        severity: Schema.Union([
          Schema.Literal("error"),
          Schema.Literal("warning"),
          Schema.Literal("info"),
        ]),
        message: Schema.String,
        origins: Schema.Array(
          Schema.Struct({
            fileName: Schema.String,
            lineNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            columnNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
          }),
        ),
        clients: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
        notes: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        provenance: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        fixtures: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
        occurrences: Schema.optionalKey(
          Schema.Union([
            Schema.Array(
              Schema.Array(
                Schema.Struct({
                  fileName: Schema.String,
                  lineNumber: Schema.Finite.check(
                    Schema.isInt().annotate({ expected: "an integer" }),
                  )
                    .check(
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    )
                    .check(
                      Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                        expected: "a value less than or equal to 9007199254740991",
                      }),
                    ),
                  columnNumber: Schema.Finite.check(
                    Schema.isInt().annotate({ expected: "an integer" }),
                  )
                    .check(
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    )
                    .check(
                      Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                        expected: "a value less than or equal to 9007199254740991",
                      }),
                    ),
                }),
              ),
            ),
            Schema.Null,
          ]),
        ),
        compatibility: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              assessment: Schema.Union([
                Schema.Literal("risk"),
                Schema.Literal("degradation"),
                Schema.Literal("unverified"),
                Schema.Literal("not-applicable"),
              ]),
              title: Schema.String,
            }),
            Schema.Null,
          ]),
        ),
      }),
    ),
    status: Schema.String,
    publishedAt: Schema.String,
    publishedBy: Schema.Union([Schema.String, Schema.Null]),
    createdAt: Schema.String,
  }))();
export type TemplatesPublish400 = MalformedRequestError;
export const TemplatesPublish400 = MalformedRequestError;
export type TemplatesPublish401 = UnauthorizedError;
export const TemplatesPublish401 = UnauthorizedError;
export type TemplatesPublish403 = ForbiddenError;
export const TemplatesPublish403 = ForbiddenError;
export type TemplatesPublish404 = ResourceNotFoundError;
export const TemplatesPublish404 = ResourceNotFoundError;
export type TemplatesPublish409 = ConflictError | TemplateInUseError;
export const TemplatesPublish409 = /* @__PURE__ */ (() =>
  Schema.Union([ConflictError, TemplateInUseError]))();
export type TemplatesPublish422 = TemplateSourceError | ValidationError;
export const TemplatesPublish422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesPublish500 = InternalError;
export const TemplatesPublish500 = InternalError;
export type TemplatesPublish503 = ServiceUnavailableError;
export const TemplatesPublish503 = ServiceUnavailableError;
export type TemplatesPublish504 = GatewayTimeoutError;
export const TemplatesPublish504 = GatewayTimeoutError;
export type TemplatesGetPublicationPathParams = {
  readonly id: TemplateId;
  readonly publicationId: TemplatePublicationId;
};
export const TemplatesGetPublicationPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId, publicationId: TemplatePublicationId }))();
export type TemplatesGetPublication200 = {
  readonly id: TemplatePublicationId;
  readonly organizationId: OrganizationId;
  readonly projectId: TemplateProjectId;
  readonly templateId: TemplateId;
  readonly inputContractId: TemplateInputContractId;
  readonly commitSha: string;
  readonly treeSha: string;
  readonly entryPath: string;
  readonly buildIdentity: string;
  readonly manifest: {
    readonly templateKey: string;
    readonly compiler: string;
    readonly input: { readonly schemaDigest: string; readonly contractDigest: string };
    readonly assets: {
      readonly base: string;
      readonly entries: globalThis.ReadonlyArray<{
        readonly path: string;
        readonly fileName: string;
        readonly digest: string;
        readonly bytes: number;
        readonly contentType: string;
        readonly url: string;
      }>;
    };
    readonly brand?: {
      readonly id?: BrandId;
      readonly binding?: "default" | "named" | "embedded";
      readonly slug: string;
      readonly css: string;
      readonly assets: BrandAssets;
      readonly footer: BrandFooter;
      readonly renderedFooter: BrandRenderedFooter;
      readonly digest: string;
      readonly rendersFooter: "every" | "some" | "none";
    };
    readonly compiled?: {
      readonly version?: number;
      readonly digest: string;
      readonly bytes: number;
    };
    readonly source: {
      readonly commitSha: string;
      readonly treeSha: string;
      readonly treeDigest: string;
      readonly entryPath: string | string;
    };
  };
  readonly compiled: { readonly key: string; readonly digest: string };
  readonly assets: globalThis.ReadonlyArray<{
    readonly path: string;
    readonly fileName: string;
    readonly digest: string;
    readonly bytes: number;
    readonly contentType: string;
    readonly url: string;
  }>;
  readonly warnings: globalThis.ReadonlyArray<{
    readonly code: string;
    readonly severity: "error" | "warning" | "info";
    readonly message: string;
    readonly origins: globalThis.ReadonlyArray<{
      readonly fileName: string;
      readonly lineNumber: number;
      readonly columnNumber: number;
    }>;
    readonly clients?: globalThis.ReadonlyArray<string> | null;
    readonly notes?: string | null;
    readonly provenance?: string | null;
    readonly fixtures?: globalThis.ReadonlyArray<string> | null;
    readonly occurrences?: globalThis.ReadonlyArray<
      globalThis.ReadonlyArray<{
        readonly fileName: string;
        readonly lineNumber: number;
        readonly columnNumber: number;
      }>
    > | null;
    readonly compatibility?: {
      readonly assessment: "risk" | "degradation" | "unverified" | "not-applicable";
      readonly title: string;
    } | null;
    readonly path?: string | null;
    readonly fix?: string | null;
    readonly span?: { readonly start: number; readonly end: number } | null;
    readonly upgrade?: string | null;
  }>;
  readonly incompatibilities: globalThis.ReadonlyArray<{
    readonly code: string;
    readonly severity: "error" | "warning" | "info";
    readonly message: string;
    readonly origins: globalThis.ReadonlyArray<{
      readonly fileName: string;
      readonly lineNumber: number;
      readonly columnNumber: number;
    }>;
    readonly clients?: globalThis.ReadonlyArray<string> | null;
    readonly notes?: string | null;
    readonly provenance?: string | null;
    readonly fixtures?: globalThis.ReadonlyArray<string> | null;
    readonly occurrences?: globalThis.ReadonlyArray<
      globalThis.ReadonlyArray<{
        readonly fileName: string;
        readonly lineNumber: number;
        readonly columnNumber: number;
      }>
    > | null;
    readonly compatibility?: {
      readonly assessment: "risk" | "degradation" | "unverified" | "not-applicable";
      readonly title: string;
    } | null;
  }>;
  readonly status: string;
  readonly publishedAt: string;
  readonly publishedBy: string | null;
  readonly createdAt: string;
};
export const TemplatesGetPublication200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: TemplatePublicationId,
    organizationId: OrganizationId,
    projectId: TemplateProjectId,
    templateId: TemplateId,
    inputContractId: TemplateInputContractId,
    commitSha: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
    treeSha: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
    entryPath: Schema.String.annotate({
      description:
        "A path under templates/ or emails/ ending in email.html or whatsapp.html, optionally localized as in email.hi.html. A template or publication made before templates were HTML can carry a .tsx path, which no longer builds.",
    })
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
    buildIdentity: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{64}$",
      }),
    ),
    manifest: Schema.Struct({
      templateKey: Schema.String.check(
        Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
      ),
      compiler: Schema.String.check(
        Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
      ),
      input: Schema.Struct({
        schemaDigest: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{64}$",
          }),
        ),
        contractDigest: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{64}$",
          }),
        ),
      }),
      assets: Schema.Struct({
        base: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^https?:\\/\\/", "u")).annotate({
            expected: "a string matching the RegExp ^https?:\\/\\/",
          }),
        ),
        entries: Schema.Array(
          Schema.Struct({
            path: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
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
            fileName: Schema.String.check(
              Schema.isPattern(
                new globalThis.RegExp("^[a-f0-9]{64}(?:\\.[A-Za-z0-9]+)?$", "u"),
              ).annotate({
                expected: "a string matching the RegExp ^[a-f0-9]{64}(?:\\.[A-Za-z0-9]+)?$",
              }),
            ),
            digest: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
                expected: "a string matching the RegExp ^[a-f0-9]{64}$",
              }),
            ),
            bytes: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
            contentType: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            ),
            url: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^https?:\\/\\/", "u")).annotate({
                expected: "a string matching the RegExp ^https?:\\/\\/",
              }),
            ),
          }),
        ).check(
          Schema.isMaxLength(32).annotate({ expected: "a value with a length of at most 32" }),
        ),
      }),
      brand: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(BrandId),
          binding: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("default"),
              Schema.Literal("named"),
              Schema.Literal("embedded"),
            ]),
          ),
          slug: Schema.String.check(
            Schema.isPattern(
              new globalThis.RegExp("^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$",
            }),
          ),
          css: Schema.String,
          assets: BrandAssets,
          footer: BrandFooter,
          renderedFooter: BrandRenderedFooter,
          digest: Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-f0-9]{64}$",
            }),
          ),
          rendersFooter: Schema.Union([
            Schema.Literal("every"),
            Schema.Literal("some"),
            Schema.Literal("none"),
          ]),
        }),
      ),
      compiled: Schema.optionalKey(
        Schema.Struct({
          version: Schema.optionalKey(
            Schema.Finite.annotate({
              description: "Absent on a publication made before compiled formats were recorded.",
            })
              .check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
          ),
          digest: Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-f0-9]{64}$",
            }),
          ),
          bytes: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
        }),
      ),
      source: Schema.Struct({
        commitSha: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{40}$",
          }),
        ),
        treeSha: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{40}$",
          }),
        ),
        treeDigest: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{64}$",
          }),
        ),
        entryPath: Schema.Union([
          Schema.String.annotate({
            description:
              "A path under templates/ or emails/ ending in email.html or whatsapp.html, optionally localized as in email.hi.html. A template or publication made before templates were HTML can carry a .tsx path, which no longer builds.",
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
        ]),
      }),
    }),
    compiled: Schema.Struct({
      key: Schema.String.check(
        Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
      ),
      digest: Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]{64}$",
        }),
      ),
    }),
    assets: Schema.Array(
      Schema.Struct({
        path: Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        )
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
        fileName: Schema.String.check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-f0-9]{64}(?:\\.[A-Za-z0-9]+)?$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{64}(?:\\.[A-Za-z0-9]+)?$",
          }),
        ),
        digest: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{64}$",
          }),
        ),
        bytes: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
        contentType: Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        ),
        url: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^https?:\\/\\/", "u")).annotate({
            expected: "a string matching the RegExp ^https?:\\/\\/",
          }),
        ),
      }),
    ),
    warnings: Schema.Array(
      Schema.Struct({
        code: Schema.String,
        severity: Schema.Union([
          Schema.Literal("error"),
          Schema.Literal("warning"),
          Schema.Literal("info"),
        ]),
        message: Schema.String,
        origins: Schema.Array(
          Schema.Struct({
            fileName: Schema.String,
            lineNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            columnNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
          }),
        ),
        clients: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
        notes: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        provenance: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        fixtures: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
        occurrences: Schema.optionalKey(
          Schema.Union([
            Schema.Array(
              Schema.Array(
                Schema.Struct({
                  fileName: Schema.String,
                  lineNumber: Schema.Finite.check(
                    Schema.isInt().annotate({ expected: "an integer" }),
                  )
                    .check(
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    )
                    .check(
                      Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                        expected: "a value less than or equal to 9007199254740991",
                      }),
                    ),
                  columnNumber: Schema.Finite.check(
                    Schema.isInt().annotate({ expected: "an integer" }),
                  )
                    .check(
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    )
                    .check(
                      Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                        expected: "a value less than or equal to 9007199254740991",
                      }),
                    ),
                }),
              ),
            ),
            Schema.Null,
          ]),
        ),
        compatibility: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              assessment: Schema.Union([
                Schema.Literal("risk"),
                Schema.Literal("degradation"),
                Schema.Literal("unverified"),
                Schema.Literal("not-applicable"),
              ]),
              title: Schema.String,
            }),
            Schema.Null,
          ]),
        ),
        path: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        fix: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        span: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              start: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
              end: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
            Schema.Null,
          ]),
        ),
        upgrade: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
    ),
    incompatibilities: Schema.Array(
      Schema.Struct({
        code: Schema.String,
        severity: Schema.Union([
          Schema.Literal("error"),
          Schema.Literal("warning"),
          Schema.Literal("info"),
        ]),
        message: Schema.String,
        origins: Schema.Array(
          Schema.Struct({
            fileName: Schema.String,
            lineNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            columnNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
          }),
        ),
        clients: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
        notes: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        provenance: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        fixtures: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
        occurrences: Schema.optionalKey(
          Schema.Union([
            Schema.Array(
              Schema.Array(
                Schema.Struct({
                  fileName: Schema.String,
                  lineNumber: Schema.Finite.check(
                    Schema.isInt().annotate({ expected: "an integer" }),
                  )
                    .check(
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    )
                    .check(
                      Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                        expected: "a value less than or equal to 9007199254740991",
                      }),
                    ),
                  columnNumber: Schema.Finite.check(
                    Schema.isInt().annotate({ expected: "an integer" }),
                  )
                    .check(
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    )
                    .check(
                      Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                        expected: "a value less than or equal to 9007199254740991",
                      }),
                    ),
                }),
              ),
            ),
            Schema.Null,
          ]),
        ),
        compatibility: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              assessment: Schema.Union([
                Schema.Literal("risk"),
                Schema.Literal("degradation"),
                Schema.Literal("unverified"),
                Schema.Literal("not-applicable"),
              ]),
              title: Schema.String,
            }),
            Schema.Null,
          ]),
        ),
      }),
    ),
    status: Schema.String,
    publishedAt: Schema.String,
    publishedBy: Schema.Union([Schema.String, Schema.Null]),
    createdAt: Schema.String,
  }))();
export type TemplatesGetPublication400 = MalformedRequestError;
export const TemplatesGetPublication400 = MalformedRequestError;
export type TemplatesGetPublication401 = UnauthorizedError;
export const TemplatesGetPublication401 = UnauthorizedError;
export type TemplatesGetPublication403 = ForbiddenError;
export const TemplatesGetPublication403 = ForbiddenError;
export type TemplatesGetPublication404 = ResourceNotFoundError;
export const TemplatesGetPublication404 = ResourceNotFoundError;
export type TemplatesGetPublication422 = ValidationError;
export const TemplatesGetPublication422 = ValidationError;
export type TemplatesGetPublication500 = InternalError;
export const TemplatesGetPublication500 = InternalError;
export type TemplatesGetPublication504 = GatewayTimeoutError;
export const TemplatesGetPublication504 = GatewayTimeoutError;
export type TemplatesRenderPublicationPathParams = {
  readonly id: TemplateId;
  readonly publicationId: TemplatePublicationId;
};
export const TemplatesRenderPublicationPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId, publicationId: TemplatePublicationId }))();
export type TemplatesRenderPublicationRequestJson = {
  readonly data: { readonly [x: string]: JsonValue };
  readonly locale?: RenderLocale;
  readonly timeZone?: RenderTimeZone;
};
export const TemplatesRenderPublicationRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    data: Schema.Record(Schema.String, JsonValue).annotate({
      description: "The input to render with, validated against the publication's input schema.",
    }),
    locale: Schema.optionalKey(RenderLocale),
    timeZone: Schema.optionalKey(RenderTimeZone),
  }))();
export type TemplatesRenderPublication200 = TemplatePublicationRender;
export const TemplatesRenderPublication200 = TemplatePublicationRender;
export type TemplatesRenderPublication400 = MalformedRequestError;
export const TemplatesRenderPublication400 = MalformedRequestError;
export type TemplatesRenderPublication401 = UnauthorizedError;
export const TemplatesRenderPublication401 = UnauthorizedError;
export type TemplatesRenderPublication403 = ForbiddenError;
export const TemplatesRenderPublication403 = ForbiddenError;
export type TemplatesRenderPublication404 = ResourceNotFoundError;
export const TemplatesRenderPublication404 = ResourceNotFoundError;
export type TemplatesRenderPublication409 = ConflictError;
export const TemplatesRenderPublication409 = ConflictError;
export type TemplatesRenderPublication422 = ValidationError;
export const TemplatesRenderPublication422 = ValidationError;
export type TemplatesRenderPublication500 = InternalError;
export const TemplatesRenderPublication500 = InternalError;
export type TemplatesRenderPublication504 = GatewayTimeoutError;
export const TemplatesRenderPublication504 = GatewayTimeoutError;
export type TemplatesGetGitRepositoryPathParams = { readonly id: TemplateId };
export const TemplatesGetGitRepositoryPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId }))();
export type TemplatesGetGitRepository200 = {
  readonly remote: string;
  readonly defaultBranch: string;
};
export const TemplatesGetGitRepository200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    remote: Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^https:\\/\\/|^http:\\/\\/127\\.0\\.0\\.1:(?:[1-9][0-9]{0,3}|[1-5][0-9]{4}|6[0-4][0-9]{3}|65[0-4][0-9]{2}|655[0-2][0-9]|6553[0-5])\\/git\\/[a-z0-9-]+\\/[a-z0-9-]+\\.git$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^https:\\/\\/|^http:\\/\\/127\\.0\\.0\\.1:(?:[1-9][0-9]{0,3}|[1-5][0-9]{4}|6[0-4][0-9]{3}|65[0-4][0-9]{2}|655[0-2][0-9]|6553[0-5])\\/git\\/[a-z0-9-]+\\/[a-z0-9-]+\\.git$",
      }),
    ),
    defaultBranch: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({ expected: "a string with at most 255 code points" }),
      )
      .check(
        Schema.isMaxLength(255).annotate({ expected: "a value with a length of at most 255" }),
      ),
  }))();
export type TemplatesGetGitRepository400 = MalformedRequestError;
export const TemplatesGetGitRepository400 = MalformedRequestError;
export type TemplatesGetGitRepository401 = UnauthorizedError;
export const TemplatesGetGitRepository401 = UnauthorizedError;
export type TemplatesGetGitRepository403 = ForbiddenError;
export const TemplatesGetGitRepository403 = ForbiddenError;
export type TemplatesGetGitRepository404 = ResourceNotFoundError;
export const TemplatesGetGitRepository404 = ResourceNotFoundError;
export type TemplatesGetGitRepository409 = ConflictError | TemplateInUseError;
export const TemplatesGetGitRepository409 = /* @__PURE__ */ (() =>
  Schema.Union([ConflictError, TemplateInUseError]))();
export type TemplatesGetGitRepository422 = TemplateSourceError | ValidationError;
export const TemplatesGetGitRepository422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesGetGitRepository500 = InternalError;
export const TemplatesGetGitRepository500 = InternalError;
export type TemplatesGetGitRepository503 = ServiceUnavailableError;
export const TemplatesGetGitRepository503 = ServiceUnavailableError;
export type TemplatesGetGitRepository504 = GatewayTimeoutError;
export const TemplatesGetGitRepository504 = GatewayTimeoutError;
export type TemplatesIssueGitCredentialPathParams = { readonly id: TemplateId };
export const TemplatesIssueGitCredentialPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId }))();
export type TemplatesIssueGitCredentialRequestJson = { readonly scope: "read" | "write" };
export const TemplatesIssueGitCredentialRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({ scope: Schema.Union([Schema.Literal("read"), Schema.Literal("write")]) }))();
export type TemplatesIssueGitCredential200 = {
  readonly remote: string;
  readonly username: "x-access-token";
  readonly password: string;
  readonly expiresAt: string;
};
export const TemplatesIssueGitCredential200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    remote: Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^https:\\/\\/|^http:\\/\\/127\\.0\\.0\\.1:(?:[1-9][0-9]{0,3}|[1-5][0-9]{4}|6[0-4][0-9]{3}|65[0-4][0-9]{2}|655[0-2][0-9]|6553[0-5])\\/git\\/[a-z0-9-]+\\/[a-z0-9-]+\\.git$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^https:\\/\\/|^http:\\/\\/127\\.0\\.0\\.1:(?:[1-9][0-9]{0,3}|[1-5][0-9]{4}|6[0-4][0-9]{3}|65[0-4][0-9]{2}|655[0-2][0-9]|6553[0-5])\\/git\\/[a-z0-9-]+\\/[a-z0-9-]+\\.git$",
      }),
    ),
    username: Schema.Literal("x-access-token"),
    password: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    ),
    expiresAt: Schema.String,
  }))();
export type TemplatesIssueGitCredential400 = MalformedRequestError;
export const TemplatesIssueGitCredential400 = MalformedRequestError;
export type TemplatesIssueGitCredential401 = UnauthorizedError;
export const TemplatesIssueGitCredential401 = UnauthorizedError;
export type TemplatesIssueGitCredential403 = ForbiddenError;
export const TemplatesIssueGitCredential403 = ForbiddenError;
export type TemplatesIssueGitCredential404 = ResourceNotFoundError;
export const TemplatesIssueGitCredential404 = ResourceNotFoundError;
export type TemplatesIssueGitCredential409 = ConflictError | TemplateInUseError;
export const TemplatesIssueGitCredential409 = /* @__PURE__ */ (() =>
  Schema.Union([ConflictError, TemplateInUseError]))();
export type TemplatesIssueGitCredential422 = TemplateSourceError | ValidationError;
export const TemplatesIssueGitCredential422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesIssueGitCredential500 = InternalError;
export const TemplatesIssueGitCredential500 = InternalError;
export type TemplatesIssueGitCredential503 = ServiceUnavailableError;
export const TemplatesIssueGitCredential503 = ServiceUnavailableError;
export type TemplatesIssueGitCredential504 = GatewayTimeoutError;
export const TemplatesIssueGitCredential504 = GatewayTimeoutError;
export type TemplatesGetTransferPathParams = { readonly id: TemplateId };
export const TemplatesGetTransferPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId }))();
export type TemplatesGetTransfer200 = TemplateTransfer;
export const TemplatesGetTransfer200 = TemplateTransfer;
export type TemplatesGetTransfer400 = MalformedRequestError;
export const TemplatesGetTransfer400 = MalformedRequestError;
export type TemplatesGetTransfer401 = UnauthorizedError;
export const TemplatesGetTransfer401 = UnauthorizedError;
export type TemplatesGetTransfer403 = ForbiddenError;
export const TemplatesGetTransfer403 = ForbiddenError;
export type TemplatesGetTransfer404 = ResourceNotFoundError;
export const TemplatesGetTransfer404 = ResourceNotFoundError;
export type TemplatesGetTransfer409 = ConflictError;
export const TemplatesGetTransfer409 = ConflictError;
export type TemplatesGetTransfer422 = TemplateSourceError | ValidationError;
export const TemplatesGetTransfer422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesGetTransfer500 = InternalError;
export const TemplatesGetTransfer500 = InternalError;
export type TemplatesGetTransfer503 = ServiceUnavailableError;
export const TemplatesGetTransfer503 = ServiceUnavailableError;
export type TemplatesGetTransfer504 = GatewayTimeoutError;
export const TemplatesGetTransfer504 = GatewayTimeoutError;
export type TemplatesTransferPathParams = { readonly id: TemplateId };
export const TemplatesTransferPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId }))();
export type TemplatesTransferHeaders = { readonly "idempotency-key": string };
export const TemplatesTransferHeaders = /* @__PURE__ */ (() =>
  Schema.Struct({
    "idempotency-key": Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({ expected: "a string with at most 255 code points" }),
      )
      .check(
        Schema.isMaxLength(255).annotate({ expected: "a value with a length of at most 255" }),
      ),
  }))();
export type TemplatesTransferRequestJson = {
  readonly targetProjectId: TemplateProjectId;
  readonly entryPath?: string;
  readonly previewToken: string;
};
export const TemplatesTransferRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    targetProjectId: TemplateProjectId,
    entryPath: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A path under templates/ or emails/ ending in email.html or whatsapp.html, optionally localized as in email.hi.html, at most 1024 characters, with no backslash, . or .., or .git segments.",
      })
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
        ),
    ),
    previewToken: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({ expected: "a string with at most 256 code points" }),
      )
      .check(
        Schema.isMaxLength(256).annotate({ expected: "a value with a length of at most 256" }),
      ),
  }))();
export type TemplatesTransfer200 = TemplateTransfer;
export const TemplatesTransfer200 = TemplateTransfer;
export type TemplatesTransfer400 = MalformedRequestError;
export const TemplatesTransfer400 = MalformedRequestError;
export type TemplatesTransfer401 = UnauthorizedError;
export const TemplatesTransfer401 = UnauthorizedError;
export type TemplatesTransfer403 = ForbiddenError;
export const TemplatesTransfer403 = ForbiddenError;
export type TemplatesTransfer404 = ResourceNotFoundError;
export const TemplatesTransfer404 = ResourceNotFoundError;
export type TemplatesTransfer409 = ConflictError;
export const TemplatesTransfer409 = ConflictError;
export type TemplatesTransfer422 = TemplateSourceError | ValidationError;
export const TemplatesTransfer422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesTransfer500 = InternalError;
export const TemplatesTransfer500 = InternalError;
export type TemplatesTransfer503 = ServiceUnavailableError;
export const TemplatesTransfer503 = ServiceUnavailableError;
export type TemplatesTransfer504 = GatewayTimeoutError;
export const TemplatesTransfer504 = GatewayTimeoutError;
export type TemplatesPreviewTransferPathParams = { readonly id: TemplateId };
export const TemplatesPreviewTransferPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId }))();
export type TemplatesPreviewTransferRequestJson = {
  readonly targetProjectId: TemplateProjectId;
  readonly entryPath?: string;
};
export const TemplatesPreviewTransferRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    targetProjectId: TemplateProjectId,
    entryPath: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A path under templates/ or emails/ ending in email.html or whatsapp.html, optionally localized as in email.hi.html, at most 1024 characters, with no backslash, . or .., or .git segments.",
      })
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
        ),
    ),
  }))();
export type TemplatesPreviewTransfer200 = TemplateTransferPreview;
export const TemplatesPreviewTransfer200 = TemplateTransferPreview;
export type TemplatesPreviewTransfer400 = MalformedRequestError;
export const TemplatesPreviewTransfer400 = MalformedRequestError;
export type TemplatesPreviewTransfer401 = UnauthorizedError;
export const TemplatesPreviewTransfer401 = UnauthorizedError;
export type TemplatesPreviewTransfer403 = ForbiddenError;
export const TemplatesPreviewTransfer403 = ForbiddenError;
export type TemplatesPreviewTransfer404 = ResourceNotFoundError;
export const TemplatesPreviewTransfer404 = ResourceNotFoundError;
export type TemplatesPreviewTransfer409 = ConflictError;
export const TemplatesPreviewTransfer409 = ConflictError;
export type TemplatesPreviewTransfer422 = TemplateSourceError | ValidationError;
export const TemplatesPreviewTransfer422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesPreviewTransfer500 = InternalError;
export const TemplatesPreviewTransfer500 = InternalError;
export type TemplatesPreviewTransfer503 = ServiceUnavailableError;
export const TemplatesPreviewTransfer503 = ServiceUnavailableError;
export type TemplatesPreviewTransfer504 = GatewayTimeoutError;
export const TemplatesPreviewTransfer504 = GatewayTimeoutError;
export type TemplatesResumeTransferPathParams = { readonly id: TemplateId };
export const TemplatesResumeTransferPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId }))();
export type TemplatesResumeTransferRequestJson = { readonly transferId: TemplateTransferId };
export const TemplatesResumeTransferRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({ transferId: TemplateTransferId }))();
export type TemplatesResumeTransfer200 = TemplateTransfer;
export const TemplatesResumeTransfer200 = TemplateTransfer;
export type TemplatesResumeTransfer400 = MalformedRequestError;
export const TemplatesResumeTransfer400 = MalformedRequestError;
export type TemplatesResumeTransfer401 = UnauthorizedError;
export const TemplatesResumeTransfer401 = UnauthorizedError;
export type TemplatesResumeTransfer403 = ForbiddenError;
export const TemplatesResumeTransfer403 = ForbiddenError;
export type TemplatesResumeTransfer404 = ResourceNotFoundError;
export const TemplatesResumeTransfer404 = ResourceNotFoundError;
export type TemplatesResumeTransfer409 = ConflictError;
export const TemplatesResumeTransfer409 = ConflictError;
export type TemplatesResumeTransfer422 = TemplateSourceError | ValidationError;
export const TemplatesResumeTransfer422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesResumeTransfer500 = InternalError;
export const TemplatesResumeTransfer500 = InternalError;
export type TemplatesResumeTransfer503 = ServiceUnavailableError;
export const TemplatesResumeTransfer503 = ServiceUnavailableError;
export type TemplatesResumeTransfer504 = GatewayTimeoutError;
export const TemplatesResumeTransfer504 = GatewayTimeoutError;
export type TemplatesOpenWorkspacePathParams = { readonly id: TemplateId };
export const TemplatesOpenWorkspacePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId }))();
export type TemplatesOpenWorkspace200 = {
  readonly workspace: {
    readonly projectId: TemplateProjectId;
    readonly organizationId: OrganizationId | null;
    readonly ownerEpoch: number;
    readonly repositoryName: string;
    readonly defaultBranch: string;
    readonly baseCommit: string;
    readonly remoteHead: string;
    readonly pendingRemoteHead: string | null;
    readonly revision: string;
    readonly overlay: { readonly [x: string]: string | null };
    readonly assetDigest?: string;
    readonly assetChanges: globalThis.ReadonlyArray<{
      readonly path: string;
      readonly status: "added" | "modified" | "deleted";
    }>;
    readonly conflicts: globalThis.ReadonlyArray<{
      readonly path: string;
      readonly base: string | null;
      readonly draft: string | null;
      readonly main: string | null;
    }>;
    readonly provenance: {
      readonly references: globalThis.ReadonlyArray<{
        readonly kind: string;
        readonly digest: string;
        readonly locator?: string;
      }>;
    };
    readonly mounts: globalThis.ReadonlyArray<
      | { readonly kind: "project"; readonly root: "/project"; readonly access: "read-write" }
      | {
          readonly root: string;
          readonly digest: string;
          readonly fileCount: number;
          readonly byteSize: number;
          readonly kind: "started-from";
          readonly access: "read-only";
          readonly templateId: string;
          readonly slug: string;
          readonly name: string;
        }
      | {
          readonly root: string;
          readonly digest: string;
          readonly fileCount: number;
          readonly byteSize: number;
          readonly kind: "resource";
          readonly access: "read-only";
          readonly resourceId: string;
          readonly name: string;
        }
      | {
          readonly root: string;
          readonly digest: string;
          readonly fileCount: number;
          readonly byteSize: number;
          readonly kind: "library-template";
          readonly access: "read-only";
          readonly templateId: string;
          readonly slug: string;
          readonly name: string;
        }
    >;
    readonly libraryManifestDigest: string;
    readonly createdAt: string;
    readonly updatedAt: string;
    readonly createdBy: { readonly userId: UserId; readonly via: "api" | "mcp" | "agent" };
    readonly updatedBy: { readonly userId: UserId; readonly via: "api" | "mcp" | "agent" };
  };
  readonly files: { readonly [x: string]: string };
};
export const TemplatesOpenWorkspace200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    workspace: Schema.Struct({
      projectId: TemplateProjectId,
      organizationId: Schema.Union([OrganizationId, Schema.Null]),
      ownerEpoch: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
      repositoryName: Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$", "u")).annotate(
          { expected: "a string matching the RegExp ^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$" },
        ),
      ),
      defaultBranch: Schema.String.check(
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
      baseCommit: Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]{40}$",
        }),
      ),
      remoteHead: Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]{40}$",
        }),
      ),
      pendingRemoteHead: Schema.Union([
        Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{40}$",
          }),
        ),
        Schema.Null,
      ]),
      revision: Schema.String,
      overlay: Schema.Record(Schema.String, Schema.Union([Schema.String, Schema.Null])),
      assetDigest: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{64}$",
          }),
        ),
      ),
      assetChanges: Schema.Array(
        Schema.Struct({
          path: Schema.String,
          status: Schema.Union([
            Schema.Literal("added"),
            Schema.Literal("modified"),
            Schema.Literal("deleted"),
          ]),
        }),
      ),
      conflicts: Schema.Array(
        Schema.Struct({
          path: Schema.String.annotate({
            description:
              "A relative path of 1–1024 characters with no backslash, . or .., or .git segments.",
          })
            .check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
            .check(
              Schema.isMaxCodePoints(1024).annotate({
                expected: "a string with at most 1024 code points",
              }),
            )
            .check(
              Schema.isBetweenLength(1, 1024).annotate({
                expected: "a value with a length between 1 and 1024",
              }),
            ),
          base: Schema.Union([Schema.String, Schema.Null]),
          draft: Schema.Union([Schema.String, Schema.Null]),
          main: Schema.Union([Schema.String, Schema.Null]),
        }),
      ),
      provenance: Schema.Struct({
        references: Schema.Array(
          Schema.Struct({
            kind: Schema.String,
            digest: Schema.String,
            locator: Schema.optionalKey(Schema.String),
          }),
        ),
      }),
      mounts: Schema.Array(
        Schema.Union([
          Schema.Struct({
            kind: Schema.Literal("project"),
            root: Schema.Literal("/project"),
            access: Schema.Literal("read-write"),
          }),
          Schema.Struct({
            root: Schema.String.annotate({
              description:
                "An absolute path under a workspace mount root, at most 2048 characters, with no . or .., or .git segments.",
            })
              .check(
                Schema.isMaxCodePoints(2048).annotate({
                  expected: "a string with at most 2048 code points",
                }),
              )
              .check(
                Schema.isMaxLength(2048).annotate({
                  expected: "a value with a length of at most 2048",
                }),
              ),
            digest: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
                expected: "a string matching the RegExp ^[a-f0-9]{64}$",
              }),
            ),
            fileCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            byteSize: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            kind: Schema.Literal("started-from"),
            access: Schema.Literal("read-only"),
            templateId: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(128).annotate({
                  expected: "a string with at most 128 code points",
                }),
              )
              .check(
                Schema.isMaxLength(128).annotate({
                  expected: "a value with a length of at most 128",
                }),
              ),
            slug: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$", "u")).annotate({
                expected: "a string matching the RegExp ^[a-z0-9]+(?:-[a-z0-9]+)*$",
              }),
            ),
            name: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(256).annotate({
                  expected: "a string with at most 256 code points",
                }),
              )
              .check(
                Schema.isMaxLength(256).annotate({
                  expected: "a value with a length of at most 256",
                }),
              ),
          }),
          Schema.Struct({
            root: Schema.String.annotate({
              description:
                "An absolute path under a workspace mount root, at most 2048 characters, with no . or .., or .git segments.",
            })
              .check(
                Schema.isMaxCodePoints(2048).annotate({
                  expected: "a string with at most 2048 code points",
                }),
              )
              .check(
                Schema.isMaxLength(2048).annotate({
                  expected: "a value with a length of at most 2048",
                }),
              ),
            digest: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
                expected: "a string matching the RegExp ^[a-f0-9]{64}$",
              }),
            ),
            fileCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            byteSize: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            kind: Schema.Literal("resource"),
            access: Schema.Literal("read-only"),
            resourceId: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9._-]{1,128}$", "u")).annotate({
                expected: "a string matching the RegExp ^[A-Za-z0-9._-]{1,128}$",
              }),
            ),
            name: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(256).annotate({
                  expected: "a string with at most 256 code points",
                }),
              )
              .check(
                Schema.isMaxLength(256).annotate({
                  expected: "a value with a length of at most 256",
                }),
              ),
          }),
          Schema.Struct({
            root: Schema.String.annotate({
              description:
                "An absolute path under a workspace mount root, at most 2048 characters, with no . or .., or .git segments.",
            })
              .check(
                Schema.isMaxCodePoints(2048).annotate({
                  expected: "a string with at most 2048 code points",
                }),
              )
              .check(
                Schema.isMaxLength(2048).annotate({
                  expected: "a value with a length of at most 2048",
                }),
              ),
            digest: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
                expected: "a string matching the RegExp ^[a-f0-9]{64}$",
              }),
            ),
            fileCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            byteSize: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            kind: Schema.Literal("library-template"),
            access: Schema.Literal("read-only"),
            templateId: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(128).annotate({
                  expected: "a string with at most 128 code points",
                }),
              )
              .check(
                Schema.isMaxLength(128).annotate({
                  expected: "a value with a length of at most 128",
                }),
              ),
            slug: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$", "u")).annotate({
                expected: "a string matching the RegExp ^[a-z0-9]+(?:-[a-z0-9]+)*$",
              }),
            ),
            name: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(256).annotate({
                  expected: "a string with at most 256 code points",
                }),
              )
              .check(
                Schema.isMaxLength(256).annotate({
                  expected: "a value with a length of at most 256",
                }),
              ),
          }),
        ]),
      ),
      libraryManifestDigest: Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]{64}$",
        }),
      ),
      createdAt: Schema.String,
      updatedAt: Schema.String,
      createdBy: Schema.Struct({
        userId: UserId,
        via: Schema.Union([Schema.Literal("api"), Schema.Literal("mcp"), Schema.Literal("agent")]),
      }),
      updatedBy: Schema.Struct({
        userId: UserId,
        via: Schema.Union([Schema.Literal("api"), Schema.Literal("mcp"), Schema.Literal("agent")]),
      }),
    }),
    files: Schema.Record(Schema.String, Schema.String),
  }))();
export type TemplatesOpenWorkspace400 = MalformedRequestError;
export const TemplatesOpenWorkspace400 = MalformedRequestError;
export type TemplatesOpenWorkspace401 = UnauthorizedError;
export const TemplatesOpenWorkspace401 = UnauthorizedError;
export type TemplatesOpenWorkspace403 = ForbiddenError;
export const TemplatesOpenWorkspace403 = ForbiddenError;
export type TemplatesOpenWorkspace404 = ResourceNotFoundError;
export const TemplatesOpenWorkspace404 = ResourceNotFoundError;
export type TemplatesOpenWorkspace409 = ConflictError | TemplateInUseError;
export const TemplatesOpenWorkspace409 = /* @__PURE__ */ (() =>
  Schema.Union([ConflictError, TemplateInUseError]))();
export type TemplatesOpenWorkspace422 = TemplateSourceError | ValidationError;
export const TemplatesOpenWorkspace422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesOpenWorkspace500 = InternalError;
export const TemplatesOpenWorkspace500 = InternalError;
export type TemplatesOpenWorkspace503 = ServiceUnavailableError;
export const TemplatesOpenWorkspace503 = ServiceUnavailableError;
export type TemplatesOpenWorkspace504 = GatewayTimeoutError;
export const TemplatesOpenWorkspace504 = GatewayTimeoutError;
export type TemplatesPatchWorkspacePathParams = { readonly id: TemplateId };
export const TemplatesPatchWorkspacePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId }))();
export type TemplatesPatchWorkspaceHeaders = { readonly "idempotency-key": string };
export const TemplatesPatchWorkspaceHeaders = /* @__PURE__ */ (() =>
  Schema.Struct({
    "idempotency-key": Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({ expected: "a string with at most 255 code points" }),
      )
      .check(
        Schema.isMaxLength(255).annotate({ expected: "a value with a length of at most 255" }),
      ),
  }))();
export type TemplatesPatchWorkspaceRequestJson = {
  readonly expectedRevision: string;
  readonly patches: globalThis.ReadonlyArray<{
    readonly path: string;
    readonly content: string | null;
  }>;
  readonly assets?: globalThis.ReadonlyArray<
    | { readonly path: string; readonly contentBase64: string }
    | { readonly path: string; readonly digest: string | null; readonly from: string | null }
  >;
};
export const TemplatesPatchWorkspaceRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    expectedRevision: Schema.String,
    patches: Schema.Array(
      Schema.Struct({
        path: Schema.String.annotate({
          description:
            "A relative path of 1–1024 characters with no backslash, . or .., or .git segments.",
        })
          .check(
            Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
          )
          .check(
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
          )
          .check(
            Schema.isBetweenLength(1, 1024).annotate({
              expected: "a value with a length between 1 and 1024",
            }),
          ),
        content: Schema.Union([
          Schema.String.check(
            Schema.isMaxCodePoints(1048576).annotate({
              expected: "a string with at most 1048576 code points",
            }),
          ).check(
            Schema.isMaxLength(1048576).annotate({
              expected: "a value with a length of at most 1048576",
            }),
          ),
          Schema.Null,
        ]),
      }),
    )
      .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
      .check(
        Schema.isMaxLength(512).annotate({ expected: "a value with a length of at most 512" }),
      ),
    assets: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Struct({
            path: Schema.String.annotate({
              description:
                "A relative path of 1–1024 characters with no backslash, . or .., or .git segments.",
            })
              .check(
                Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
              )
              .check(
                Schema.isMaxCodePoints(1024).annotate({
                  expected: "a string with at most 1024 code points",
                }),
              )
              .check(
                Schema.isBetweenLength(1, 1024).annotate({
                  expected: "a value with a length between 1 and 1024",
                }),
              ),
            contentBase64: Schema.String.check(
              Schema.isPattern(
                new globalThis.RegExp(
                  "^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$",
                  "u",
                ),
              ).annotate({
                expected:
                  "a string matching the RegExp ^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$",
              }),
            ),
          }),
          Schema.Struct({
            path: Schema.String.annotate({
              description:
                "A relative path of 1–1024 characters with no backslash, . or .., or .git segments.",
            })
              .check(
                Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
              )
              .check(
                Schema.isMaxCodePoints(1024).annotate({
                  expected: "a string with at most 1024 code points",
                }),
              )
              .check(
                Schema.isBetweenLength(1, 1024).annotate({
                  expected: "a value with a length between 1 and 1024",
                }),
              ),
            digest: Schema.Union([
              Schema.String.check(
                Schema.isPattern(new globalThis.RegExp("^[0-9a-f]{64}$", "u")).annotate({
                  expected: "a string matching the RegExp ^[0-9a-f]{64}$",
                }),
              ),
              Schema.Null,
            ]),
            from: Schema.Union([
              Schema.String.check(
                Schema.isPattern(new globalThis.RegExp("^[0-9a-f]{64}$", "u")).annotate({
                  expected: "a string matching the RegExp ^[0-9a-f]{64}$",
                }),
              ),
              Schema.Null,
            ]),
          }),
        ]),
      )
        .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
        .check(
          Schema.isMaxLength(32).annotate({ expected: "a value with a length of at most 32" }),
        ),
    ),
  }))();
export type TemplatesPatchWorkspace200 = {
  readonly workspace: {
    readonly projectId: TemplateProjectId;
    readonly organizationId: OrganizationId | null;
    readonly ownerEpoch: number;
    readonly repositoryName: string;
    readonly defaultBranch: string;
    readonly baseCommit: string;
    readonly remoteHead: string;
    readonly pendingRemoteHead: string | null;
    readonly revision: string;
    readonly overlay: { readonly [x: string]: string | null };
    readonly assetDigest?: string;
    readonly assetChanges: globalThis.ReadonlyArray<{
      readonly path: string;
      readonly status: "added" | "modified" | "deleted";
    }>;
    readonly conflicts: globalThis.ReadonlyArray<{
      readonly path: string;
      readonly base: string | null;
      readonly draft: string | null;
      readonly main: string | null;
    }>;
    readonly provenance: {
      readonly references: globalThis.ReadonlyArray<{
        readonly kind: string;
        readonly digest: string;
        readonly locator?: string;
      }>;
    };
    readonly mounts: globalThis.ReadonlyArray<
      | { readonly kind: "project"; readonly root: "/project"; readonly access: "read-write" }
      | {
          readonly root: string;
          readonly digest: string;
          readonly fileCount: number;
          readonly byteSize: number;
          readonly kind: "started-from";
          readonly access: "read-only";
          readonly templateId: string;
          readonly slug: string;
          readonly name: string;
        }
      | {
          readonly root: string;
          readonly digest: string;
          readonly fileCount: number;
          readonly byteSize: number;
          readonly kind: "resource";
          readonly access: "read-only";
          readonly resourceId: string;
          readonly name: string;
        }
      | {
          readonly root: string;
          readonly digest: string;
          readonly fileCount: number;
          readonly byteSize: number;
          readonly kind: "library-template";
          readonly access: "read-only";
          readonly templateId: string;
          readonly slug: string;
          readonly name: string;
        }
    >;
    readonly libraryManifestDigest: string;
    readonly createdAt: string;
    readonly updatedAt: string;
    readonly createdBy: { readonly userId: UserId; readonly via: "api" | "mcp" | "agent" };
    readonly updatedBy: { readonly userId: UserId; readonly via: "api" | "mcp" | "agent" };
  };
  readonly files: { readonly [x: string]: string };
};
export const TemplatesPatchWorkspace200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    workspace: Schema.Struct({
      projectId: TemplateProjectId,
      organizationId: Schema.Union([OrganizationId, Schema.Null]),
      ownerEpoch: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
      repositoryName: Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$", "u")).annotate(
          { expected: "a string matching the RegExp ^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$" },
        ),
      ),
      defaultBranch: Schema.String.check(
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
      baseCommit: Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]{40}$",
        }),
      ),
      remoteHead: Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]{40}$",
        }),
      ),
      pendingRemoteHead: Schema.Union([
        Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{40}$",
          }),
        ),
        Schema.Null,
      ]),
      revision: Schema.String,
      overlay: Schema.Record(Schema.String, Schema.Union([Schema.String, Schema.Null])),
      assetDigest: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{64}$",
          }),
        ),
      ),
      assetChanges: Schema.Array(
        Schema.Struct({
          path: Schema.String,
          status: Schema.Union([
            Schema.Literal("added"),
            Schema.Literal("modified"),
            Schema.Literal("deleted"),
          ]),
        }),
      ),
      conflicts: Schema.Array(
        Schema.Struct({
          path: Schema.String.annotate({
            description:
              "A relative path of 1–1024 characters with no backslash, . or .., or .git segments.",
          })
            .check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
            .check(
              Schema.isMaxCodePoints(1024).annotate({
                expected: "a string with at most 1024 code points",
              }),
            )
            .check(
              Schema.isBetweenLength(1, 1024).annotate({
                expected: "a value with a length between 1 and 1024",
              }),
            ),
          base: Schema.Union([Schema.String, Schema.Null]),
          draft: Schema.Union([Schema.String, Schema.Null]),
          main: Schema.Union([Schema.String, Schema.Null]),
        }),
      ),
      provenance: Schema.Struct({
        references: Schema.Array(
          Schema.Struct({
            kind: Schema.String,
            digest: Schema.String,
            locator: Schema.optionalKey(Schema.String),
          }),
        ),
      }),
      mounts: Schema.Array(
        Schema.Union([
          Schema.Struct({
            kind: Schema.Literal("project"),
            root: Schema.Literal("/project"),
            access: Schema.Literal("read-write"),
          }),
          Schema.Struct({
            root: Schema.String.annotate({
              description:
                "An absolute path under a workspace mount root, at most 2048 characters, with no . or .., or .git segments.",
            })
              .check(
                Schema.isMaxCodePoints(2048).annotate({
                  expected: "a string with at most 2048 code points",
                }),
              )
              .check(
                Schema.isMaxLength(2048).annotate({
                  expected: "a value with a length of at most 2048",
                }),
              ),
            digest: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
                expected: "a string matching the RegExp ^[a-f0-9]{64}$",
              }),
            ),
            fileCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            byteSize: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            kind: Schema.Literal("started-from"),
            access: Schema.Literal("read-only"),
            templateId: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(128).annotate({
                  expected: "a string with at most 128 code points",
                }),
              )
              .check(
                Schema.isMaxLength(128).annotate({
                  expected: "a value with a length of at most 128",
                }),
              ),
            slug: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$", "u")).annotate({
                expected: "a string matching the RegExp ^[a-z0-9]+(?:-[a-z0-9]+)*$",
              }),
            ),
            name: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(256).annotate({
                  expected: "a string with at most 256 code points",
                }),
              )
              .check(
                Schema.isMaxLength(256).annotate({
                  expected: "a value with a length of at most 256",
                }),
              ),
          }),
          Schema.Struct({
            root: Schema.String.annotate({
              description:
                "An absolute path under a workspace mount root, at most 2048 characters, with no . or .., or .git segments.",
            })
              .check(
                Schema.isMaxCodePoints(2048).annotate({
                  expected: "a string with at most 2048 code points",
                }),
              )
              .check(
                Schema.isMaxLength(2048).annotate({
                  expected: "a value with a length of at most 2048",
                }),
              ),
            digest: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
                expected: "a string matching the RegExp ^[a-f0-9]{64}$",
              }),
            ),
            fileCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            byteSize: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            kind: Schema.Literal("resource"),
            access: Schema.Literal("read-only"),
            resourceId: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9._-]{1,128}$", "u")).annotate({
                expected: "a string matching the RegExp ^[A-Za-z0-9._-]{1,128}$",
              }),
            ),
            name: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(256).annotate({
                  expected: "a string with at most 256 code points",
                }),
              )
              .check(
                Schema.isMaxLength(256).annotate({
                  expected: "a value with a length of at most 256",
                }),
              ),
          }),
          Schema.Struct({
            root: Schema.String.annotate({
              description:
                "An absolute path under a workspace mount root, at most 2048 characters, with no . or .., or .git segments.",
            })
              .check(
                Schema.isMaxCodePoints(2048).annotate({
                  expected: "a string with at most 2048 code points",
                }),
              )
              .check(
                Schema.isMaxLength(2048).annotate({
                  expected: "a value with a length of at most 2048",
                }),
              ),
            digest: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
                expected: "a string matching the RegExp ^[a-f0-9]{64}$",
              }),
            ),
            fileCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            byteSize: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            kind: Schema.Literal("library-template"),
            access: Schema.Literal("read-only"),
            templateId: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(128).annotate({
                  expected: "a string with at most 128 code points",
                }),
              )
              .check(
                Schema.isMaxLength(128).annotate({
                  expected: "a value with a length of at most 128",
                }),
              ),
            slug: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$", "u")).annotate({
                expected: "a string matching the RegExp ^[a-z0-9]+(?:-[a-z0-9]+)*$",
              }),
            ),
            name: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(256).annotate({
                  expected: "a string with at most 256 code points",
                }),
              )
              .check(
                Schema.isMaxLength(256).annotate({
                  expected: "a value with a length of at most 256",
                }),
              ),
          }),
        ]),
      ),
      libraryManifestDigest: Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]{64}$",
        }),
      ),
      createdAt: Schema.String,
      updatedAt: Schema.String,
      createdBy: Schema.Struct({
        userId: UserId,
        via: Schema.Union([Schema.Literal("api"), Schema.Literal("mcp"), Schema.Literal("agent")]),
      }),
      updatedBy: Schema.Struct({
        userId: UserId,
        via: Schema.Union([Schema.Literal("api"), Schema.Literal("mcp"), Schema.Literal("agent")]),
      }),
    }),
    files: Schema.Record(Schema.String, Schema.String),
  }))();
export type TemplatesPatchWorkspace400 = MalformedRequestError;
export const TemplatesPatchWorkspace400 = MalformedRequestError;
export type TemplatesPatchWorkspace401 = UnauthorizedError;
export const TemplatesPatchWorkspace401 = UnauthorizedError;
export type TemplatesPatchWorkspace403 = ForbiddenError;
export const TemplatesPatchWorkspace403 = ForbiddenError;
export type TemplatesPatchWorkspace404 = ResourceNotFoundError;
export const TemplatesPatchWorkspace404 = ResourceNotFoundError;
export type TemplatesPatchWorkspace409 = ConflictError | TemplateInUseError;
export const TemplatesPatchWorkspace409 = /* @__PURE__ */ (() =>
  Schema.Union([ConflictError, TemplateInUseError]))();
export type TemplatesPatchWorkspace422 = TemplateSourceError | ValidationError;
export const TemplatesPatchWorkspace422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesPatchWorkspace500 = InternalError;
export const TemplatesPatchWorkspace500 = InternalError;
export type TemplatesPatchWorkspace503 = ServiceUnavailableError;
export const TemplatesPatchWorkspace503 = ServiceUnavailableError;
export type TemplatesPatchWorkspace504 = GatewayTimeoutError;
export const TemplatesPatchWorkspace504 = GatewayTimeoutError;
export type TemplatesPutWorkspaceAssetPathParams = { readonly id: TemplateId };
export const TemplatesPutWorkspaceAssetPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId }))();
export type TemplatesPutWorkspaceAssetHeaders = { readonly "idempotency-key": string };
export const TemplatesPutWorkspaceAssetHeaders = /* @__PURE__ */ (() =>
  Schema.Struct({
    "idempotency-key": Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({ expected: "a string with at most 255 code points" }),
      )
      .check(
        Schema.isMaxLength(255).annotate({ expected: "a value with a length of at most 255" }),
      ),
  }))();
export type TemplatesPutWorkspaceAssetRequestJson = {
  readonly expectedRevision: string;
  readonly path: string;
  readonly contentBase64: string;
  readonly replace: boolean;
};
export const TemplatesPutWorkspaceAssetRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    expectedRevision: Schema.String,
    path: Schema.String.annotate({
      description:
        "A relative path of 1–1024 characters with no backslash, . or .., or .git segments.",
    })
      .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isBetweenLength(1, 1024).annotate({
          expected: "a value with a length between 1 and 1024",
        }),
      ),
    contentBase64: Schema.String,
    replace: Schema.Boolean,
  }))();
export type TemplatesPutWorkspaceAsset200 = {
  readonly workspace: {
    readonly projectId: TemplateProjectId;
    readonly organizationId: OrganizationId | null;
    readonly ownerEpoch: number;
    readonly repositoryName: string;
    readonly defaultBranch: string;
    readonly baseCommit: string;
    readonly remoteHead: string;
    readonly pendingRemoteHead: string | null;
    readonly revision: string;
    readonly overlay: { readonly [x: string]: string | null };
    readonly assetDigest?: string;
    readonly assetChanges: globalThis.ReadonlyArray<{
      readonly path: string;
      readonly status: "added" | "modified" | "deleted";
    }>;
    readonly conflicts: globalThis.ReadonlyArray<{
      readonly path: string;
      readonly base: string | null;
      readonly draft: string | null;
      readonly main: string | null;
    }>;
    readonly provenance: {
      readonly references: globalThis.ReadonlyArray<{
        readonly kind: string;
        readonly digest: string;
        readonly locator?: string;
      }>;
    };
    readonly mounts: globalThis.ReadonlyArray<
      | { readonly kind: "project"; readonly root: "/project"; readonly access: "read-write" }
      | {
          readonly root: string;
          readonly digest: string;
          readonly fileCount: number;
          readonly byteSize: number;
          readonly kind: "started-from";
          readonly access: "read-only";
          readonly templateId: string;
          readonly slug: string;
          readonly name: string;
        }
      | {
          readonly root: string;
          readonly digest: string;
          readonly fileCount: number;
          readonly byteSize: number;
          readonly kind: "resource";
          readonly access: "read-only";
          readonly resourceId: string;
          readonly name: string;
        }
      | {
          readonly root: string;
          readonly digest: string;
          readonly fileCount: number;
          readonly byteSize: number;
          readonly kind: "library-template";
          readonly access: "read-only";
          readonly templateId: string;
          readonly slug: string;
          readonly name: string;
        }
    >;
    readonly libraryManifestDigest: string;
    readonly createdAt: string;
    readonly updatedAt: string;
    readonly createdBy: { readonly userId: UserId; readonly via: "api" | "mcp" | "agent" };
    readonly updatedBy: { readonly userId: UserId; readonly via: "api" | "mcp" | "agent" };
  };
  readonly files: { readonly [x: string]: string };
};
export const TemplatesPutWorkspaceAsset200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    workspace: Schema.Struct({
      projectId: TemplateProjectId,
      organizationId: Schema.Union([OrganizationId, Schema.Null]),
      ownerEpoch: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
      repositoryName: Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$", "u")).annotate(
          { expected: "a string matching the RegExp ^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$" },
        ),
      ),
      defaultBranch: Schema.String.check(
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
      baseCommit: Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]{40}$",
        }),
      ),
      remoteHead: Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]{40}$",
        }),
      ),
      pendingRemoteHead: Schema.Union([
        Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{40}$",
          }),
        ),
        Schema.Null,
      ]),
      revision: Schema.String,
      overlay: Schema.Record(Schema.String, Schema.Union([Schema.String, Schema.Null])),
      assetDigest: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{64}$",
          }),
        ),
      ),
      assetChanges: Schema.Array(
        Schema.Struct({
          path: Schema.String,
          status: Schema.Union([
            Schema.Literal("added"),
            Schema.Literal("modified"),
            Schema.Literal("deleted"),
          ]),
        }),
      ),
      conflicts: Schema.Array(
        Schema.Struct({
          path: Schema.String.annotate({
            description:
              "A relative path of 1–1024 characters with no backslash, . or .., or .git segments.",
          })
            .check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
            .check(
              Schema.isMaxCodePoints(1024).annotate({
                expected: "a string with at most 1024 code points",
              }),
            )
            .check(
              Schema.isBetweenLength(1, 1024).annotate({
                expected: "a value with a length between 1 and 1024",
              }),
            ),
          base: Schema.Union([Schema.String, Schema.Null]),
          draft: Schema.Union([Schema.String, Schema.Null]),
          main: Schema.Union([Schema.String, Schema.Null]),
        }),
      ),
      provenance: Schema.Struct({
        references: Schema.Array(
          Schema.Struct({
            kind: Schema.String,
            digest: Schema.String,
            locator: Schema.optionalKey(Schema.String),
          }),
        ),
      }),
      mounts: Schema.Array(
        Schema.Union([
          Schema.Struct({
            kind: Schema.Literal("project"),
            root: Schema.Literal("/project"),
            access: Schema.Literal("read-write"),
          }),
          Schema.Struct({
            root: Schema.String.annotate({
              description:
                "An absolute path under a workspace mount root, at most 2048 characters, with no . or .., or .git segments.",
            })
              .check(
                Schema.isMaxCodePoints(2048).annotate({
                  expected: "a string with at most 2048 code points",
                }),
              )
              .check(
                Schema.isMaxLength(2048).annotate({
                  expected: "a value with a length of at most 2048",
                }),
              ),
            digest: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
                expected: "a string matching the RegExp ^[a-f0-9]{64}$",
              }),
            ),
            fileCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            byteSize: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            kind: Schema.Literal("started-from"),
            access: Schema.Literal("read-only"),
            templateId: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(128).annotate({
                  expected: "a string with at most 128 code points",
                }),
              )
              .check(
                Schema.isMaxLength(128).annotate({
                  expected: "a value with a length of at most 128",
                }),
              ),
            slug: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$", "u")).annotate({
                expected: "a string matching the RegExp ^[a-z0-9]+(?:-[a-z0-9]+)*$",
              }),
            ),
            name: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(256).annotate({
                  expected: "a string with at most 256 code points",
                }),
              )
              .check(
                Schema.isMaxLength(256).annotate({
                  expected: "a value with a length of at most 256",
                }),
              ),
          }),
          Schema.Struct({
            root: Schema.String.annotate({
              description:
                "An absolute path under a workspace mount root, at most 2048 characters, with no . or .., or .git segments.",
            })
              .check(
                Schema.isMaxCodePoints(2048).annotate({
                  expected: "a string with at most 2048 code points",
                }),
              )
              .check(
                Schema.isMaxLength(2048).annotate({
                  expected: "a value with a length of at most 2048",
                }),
              ),
            digest: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
                expected: "a string matching the RegExp ^[a-f0-9]{64}$",
              }),
            ),
            fileCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            byteSize: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            kind: Schema.Literal("resource"),
            access: Schema.Literal("read-only"),
            resourceId: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9._-]{1,128}$", "u")).annotate({
                expected: "a string matching the RegExp ^[A-Za-z0-9._-]{1,128}$",
              }),
            ),
            name: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(256).annotate({
                  expected: "a string with at most 256 code points",
                }),
              )
              .check(
                Schema.isMaxLength(256).annotate({
                  expected: "a value with a length of at most 256",
                }),
              ),
          }),
          Schema.Struct({
            root: Schema.String.annotate({
              description:
                "An absolute path under a workspace mount root, at most 2048 characters, with no . or .., or .git segments.",
            })
              .check(
                Schema.isMaxCodePoints(2048).annotate({
                  expected: "a string with at most 2048 code points",
                }),
              )
              .check(
                Schema.isMaxLength(2048).annotate({
                  expected: "a value with a length of at most 2048",
                }),
              ),
            digest: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
                expected: "a string matching the RegExp ^[a-f0-9]{64}$",
              }),
            ),
            fileCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            byteSize: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            kind: Schema.Literal("library-template"),
            access: Schema.Literal("read-only"),
            templateId: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(128).annotate({
                  expected: "a string with at most 128 code points",
                }),
              )
              .check(
                Schema.isMaxLength(128).annotate({
                  expected: "a value with a length of at most 128",
                }),
              ),
            slug: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$", "u")).annotate({
                expected: "a string matching the RegExp ^[a-z0-9]+(?:-[a-z0-9]+)*$",
              }),
            ),
            name: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(256).annotate({
                  expected: "a string with at most 256 code points",
                }),
              )
              .check(
                Schema.isMaxLength(256).annotate({
                  expected: "a value with a length of at most 256",
                }),
              ),
          }),
        ]),
      ),
      libraryManifestDigest: Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]{64}$",
        }),
      ),
      createdAt: Schema.String,
      updatedAt: Schema.String,
      createdBy: Schema.Struct({
        userId: UserId,
        via: Schema.Union([Schema.Literal("api"), Schema.Literal("mcp"), Schema.Literal("agent")]),
      }),
      updatedBy: Schema.Struct({
        userId: UserId,
        via: Schema.Union([Schema.Literal("api"), Schema.Literal("mcp"), Schema.Literal("agent")]),
      }),
    }),
    files: Schema.Record(Schema.String, Schema.String),
  }))();
export type TemplatesPutWorkspaceAsset400 = MalformedRequestError;
export const TemplatesPutWorkspaceAsset400 = MalformedRequestError;
export type TemplatesPutWorkspaceAsset401 = UnauthorizedError;
export const TemplatesPutWorkspaceAsset401 = UnauthorizedError;
export type TemplatesPutWorkspaceAsset403 = ForbiddenError;
export const TemplatesPutWorkspaceAsset403 = ForbiddenError;
export type TemplatesPutWorkspaceAsset404 = ResourceNotFoundError;
export const TemplatesPutWorkspaceAsset404 = ResourceNotFoundError;
export type TemplatesPutWorkspaceAsset409 = ConflictError | TemplateInUseError;
export const TemplatesPutWorkspaceAsset409 = /* @__PURE__ */ (() =>
  Schema.Union([ConflictError, TemplateInUseError]))();
export type TemplatesPutWorkspaceAsset422 = TemplateSourceError | ValidationError;
export const TemplatesPutWorkspaceAsset422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesPutWorkspaceAsset500 = InternalError;
export const TemplatesPutWorkspaceAsset500 = InternalError;
export type TemplatesPutWorkspaceAsset503 = ServiceUnavailableError;
export const TemplatesPutWorkspaceAsset503 = ServiceUnavailableError;
export type TemplatesPutWorkspaceAsset504 = GatewayTimeoutError;
export const TemplatesPutWorkspaceAsset504 = GatewayTimeoutError;
export type TemplatesCheckWorkspacePathParams = { readonly id: TemplateId };
export const TemplatesCheckWorkspacePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId }))();
export type TemplatesCheckWorkspaceRequestJson = { readonly expectedRevision: string };
export const TemplatesCheckWorkspaceRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({ expectedRevision: Schema.String }))();
export type TemplatesCheckWorkspace200 = {
  readonly projectId: TemplateProjectId;
  readonly revision: string;
  readonly entryPath: string | string;
  readonly declaration: {
    readonly codeDigest: string;
    readonly templateId: string;
    readonly input: {
      readonly schema: { readonly [x: string]: JsonValue };
      readonly schemaDigest: string;
      readonly contractDigest: string;
    };
    readonly fixtures: globalThis.ReadonlyArray<string>;
  } | null;
  readonly issue?: {
    readonly path: string;
    readonly frontmatter: {
      readonly title: string;
      readonly date?: string;
      readonly slug: string;
      readonly topic: string;
      readonly preheader?: string;
      readonly seo?: {
        readonly title?: string;
        readonly description?: string;
        readonly image?: string;
      };
      readonly gate?: { readonly leadIn: number };
    };
  };
  readonly diagnostics: globalThis.ReadonlyArray<{
    readonly code: string;
    readonly severity: "error" | "warning" | "info";
    readonly message: string;
    readonly origins: globalThis.ReadonlyArray<{
      readonly fileName: string;
      readonly lineNumber: number;
      readonly columnNumber: number;
    }>;
    readonly clients?: globalThis.ReadonlyArray<string> | null;
    readonly notes?: string | null;
    readonly provenance?: string | null;
    readonly fixtures?: globalThis.ReadonlyArray<string> | null;
    readonly occurrences?: globalThis.ReadonlyArray<
      globalThis.ReadonlyArray<{
        readonly fileName: string;
        readonly lineNumber: number;
        readonly columnNumber: number;
      }>
    > | null;
    readonly compatibility?: {
      readonly assessment: "risk" | "degradation" | "unverified" | "not-applicable";
      readonly title: string;
    } | null;
    readonly path?: string | null;
    readonly fix?: string | null;
    readonly span?: { readonly start: number; readonly end: number } | null;
    readonly upgrade?: string | null;
  }>;
  readonly incompatibilities: globalThis.ReadonlyArray<{
    readonly code: string;
    readonly severity: "error" | "warning" | "info";
    readonly message: string;
    readonly origins: globalThis.ReadonlyArray<{
      readonly fileName: string;
      readonly lineNumber: number;
      readonly columnNumber: number;
    }>;
    readonly clients?: globalThis.ReadonlyArray<string> | null;
    readonly notes?: string | null;
    readonly provenance?: string | null;
    readonly fixtures?: globalThis.ReadonlyArray<string> | null;
    readonly occurrences?: globalThis.ReadonlyArray<
      globalThis.ReadonlyArray<{
        readonly fileName: string;
        readonly lineNumber: number;
        readonly columnNumber: number;
      }>
    > | null;
    readonly compatibility?: {
      readonly assessment: "risk" | "degradation" | "unverified" | "not-applicable";
      readonly title: string;
    } | null;
  }>;
  readonly brand?: {
    readonly id?: BrandId;
    readonly binding: "default" | "named" | "embedded";
    readonly slug: string;
    readonly digest: string;
  };
};
export const TemplatesCheckWorkspace200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    projectId: TemplateProjectId,
    revision: Schema.String,
    entryPath: Schema.Union([
      Schema.String.annotate({
        description:
          "A path under templates/ or emails/ ending in email.html or whatsapp.html, optionally localized as in email.hi.html. A template or publication made before templates were HTML can carry a .tsx path, which no longer builds.",
      })
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
        ),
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
          Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
        ),
    ]),
    declaration: Schema.Union([
      Schema.Struct({
        codeDigest: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{64}$",
          }),
        ),
        templateId: Schema.String.check(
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
        input: Schema.Struct({
          schema: Schema.Record(Schema.String, JsonValue),
          schemaDigest: Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-f0-9]{64}$",
            }),
          ),
          contractDigest: Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-f0-9]{64}$",
            }),
          ),
        }),
        fixtures: Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
          )
            .check(
              Schema.isMaxCodePoints(128).annotate({
                expected: "a string with at most 128 code points",
              }),
            )
            .check(
              Schema.isMaxLength(128).annotate({
                expected: "a value with a length of at most 128",
              }),
            ),
        ),
      }),
      Schema.Null,
    ]),
    issue: Schema.optionalKey(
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
        frontmatter: Schema.Struct({
          title: Schema.String,
          date: Schema.optionalKey(Schema.String),
          slug: Schema.String,
          topic: Schema.String,
          preheader: Schema.optionalKey(Schema.String),
          seo: Schema.optionalKey(
            Schema.Struct({
              title: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
              image: Schema.optionalKey(Schema.String),
            }),
          ),
          gate: Schema.optionalKey(
            Schema.Struct({
              leadIn: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
            }),
          ),
        }),
      }),
    ),
    diagnostics: Schema.Array(
      Schema.Struct({
        code: Schema.String,
        severity: Schema.Union([
          Schema.Literal("error"),
          Schema.Literal("warning"),
          Schema.Literal("info"),
        ]),
        message: Schema.String,
        origins: Schema.Array(
          Schema.Struct({
            fileName: Schema.String,
            lineNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            columnNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
          }),
        ),
        clients: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
        notes: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        provenance: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        fixtures: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
        occurrences: Schema.optionalKey(
          Schema.Union([
            Schema.Array(
              Schema.Array(
                Schema.Struct({
                  fileName: Schema.String,
                  lineNumber: Schema.Finite.check(
                    Schema.isInt().annotate({ expected: "an integer" }),
                  )
                    .check(
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    )
                    .check(
                      Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                        expected: "a value less than or equal to 9007199254740991",
                      }),
                    ),
                  columnNumber: Schema.Finite.check(
                    Schema.isInt().annotate({ expected: "an integer" }),
                  )
                    .check(
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    )
                    .check(
                      Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                        expected: "a value less than or equal to 9007199254740991",
                      }),
                    ),
                }),
              ),
            ),
            Schema.Null,
          ]),
        ),
        compatibility: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              assessment: Schema.Union([
                Schema.Literal("risk"),
                Schema.Literal("degradation"),
                Schema.Literal("unverified"),
                Schema.Literal("not-applicable"),
              ]),
              title: Schema.String,
            }),
            Schema.Null,
          ]),
        ),
        path: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        fix: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        span: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              start: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
              end: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
            Schema.Null,
          ]),
        ),
        upgrade: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
    ),
    incompatibilities: Schema.Array(
      Schema.Struct({
        code: Schema.String,
        severity: Schema.Union([
          Schema.Literal("error"),
          Schema.Literal("warning"),
          Schema.Literal("info"),
        ]),
        message: Schema.String,
        origins: Schema.Array(
          Schema.Struct({
            fileName: Schema.String,
            lineNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            columnNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
          }),
        ),
        clients: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
        notes: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        provenance: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        fixtures: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
        occurrences: Schema.optionalKey(
          Schema.Union([
            Schema.Array(
              Schema.Array(
                Schema.Struct({
                  fileName: Schema.String,
                  lineNumber: Schema.Finite.check(
                    Schema.isInt().annotate({ expected: "an integer" }),
                  )
                    .check(
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    )
                    .check(
                      Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                        expected: "a value less than or equal to 9007199254740991",
                      }),
                    ),
                  columnNumber: Schema.Finite.check(
                    Schema.isInt().annotate({ expected: "an integer" }),
                  )
                    .check(
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    )
                    .check(
                      Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                        expected: "a value less than or equal to 9007199254740991",
                      }),
                    ),
                }),
              ),
            ),
            Schema.Null,
          ]),
        ),
        compatibility: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              assessment: Schema.Union([
                Schema.Literal("risk"),
                Schema.Literal("degradation"),
                Schema.Literal("unverified"),
                Schema.Literal("not-applicable"),
              ]),
              title: Schema.String,
            }),
            Schema.Null,
          ]),
        ),
      }),
    ),
    brand: Schema.optionalKey(
      Schema.Struct({
        id: Schema.optionalKey(BrandId),
        binding: Schema.Union([
          Schema.Literal("default"),
          Schema.Literal("named"),
          Schema.Literal("embedded"),
        ]),
        slug: Schema.String.check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$",
          }),
        ),
        digest: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{64}$",
          }),
        ),
      }),
    ),
  }))();
export type TemplatesCheckWorkspace400 = MalformedRequestError;
export const TemplatesCheckWorkspace400 = MalformedRequestError;
export type TemplatesCheckWorkspace401 = UnauthorizedError;
export const TemplatesCheckWorkspace401 = UnauthorizedError;
export type TemplatesCheckWorkspace403 = ForbiddenError;
export const TemplatesCheckWorkspace403 = ForbiddenError;
export type TemplatesCheckWorkspace404 = ResourceNotFoundError;
export const TemplatesCheckWorkspace404 = ResourceNotFoundError;
export type TemplatesCheckWorkspace409 = ConflictError | TemplateInUseError;
export const TemplatesCheckWorkspace409 = /* @__PURE__ */ (() =>
  Schema.Union([ConflictError, TemplateInUseError]))();
export type TemplatesCheckWorkspace422 = TemplateSourceError | ValidationError;
export const TemplatesCheckWorkspace422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesCheckWorkspace500 = InternalError;
export const TemplatesCheckWorkspace500 = InternalError;
export type TemplatesCheckWorkspace503 = ServiceUnavailableError;
export const TemplatesCheckWorkspace503 = ServiceUnavailableError;
export type TemplatesCheckWorkspace504 = GatewayTimeoutError;
export const TemplatesCheckWorkspace504 = GatewayTimeoutError;
export type TemplatesResolveWorkspaceConflictPathParams = { readonly id: TemplateId };
export const TemplatesResolveWorkspaceConflictPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId }))();
export type TemplatesResolveWorkspaceConflictHeaders = { readonly "idempotency-key": string };
export const TemplatesResolveWorkspaceConflictHeaders = /* @__PURE__ */ (() =>
  Schema.Struct({
    "idempotency-key": Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({ expected: "a string with at most 255 code points" }),
      )
      .check(
        Schema.isMaxLength(255).annotate({ expected: "a value with a length of at most 255" }),
      ),
  }))();
export type TemplatesResolveWorkspaceConflictRequestJson = {
  readonly expectedRevision: string;
  readonly path: string;
  readonly resolution: "draft" | "main" | { readonly content: string | null };
};
export const TemplatesResolveWorkspaceConflictRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    expectedRevision: Schema.String,
    path: Schema.String.annotate({
      description:
        "A relative path of 1–1024 characters with no backslash, . or .., or .git segments.",
    })
      .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isBetweenLength(1, 1024).annotate({
          expected: "a value with a length between 1 and 1024",
        }),
      ),
    resolution: Schema.Union([
      Schema.Literal("draft"),
      Schema.Literal("main"),
      Schema.Struct({ content: Schema.Union([Schema.String, Schema.Null]) }),
    ]),
  }))();
export type TemplatesResolveWorkspaceConflict200 = {
  readonly workspace: {
    readonly projectId: TemplateProjectId;
    readonly organizationId: OrganizationId | null;
    readonly ownerEpoch: number;
    readonly repositoryName: string;
    readonly defaultBranch: string;
    readonly baseCommit: string;
    readonly remoteHead: string;
    readonly pendingRemoteHead: string | null;
    readonly revision: string;
    readonly overlay: { readonly [x: string]: string | null };
    readonly assetDigest?: string;
    readonly assetChanges: globalThis.ReadonlyArray<{
      readonly path: string;
      readonly status: "added" | "modified" | "deleted";
    }>;
    readonly conflicts: globalThis.ReadonlyArray<{
      readonly path: string;
      readonly base: string | null;
      readonly draft: string | null;
      readonly main: string | null;
    }>;
    readonly provenance: {
      readonly references: globalThis.ReadonlyArray<{
        readonly kind: string;
        readonly digest: string;
        readonly locator?: string;
      }>;
    };
    readonly mounts: globalThis.ReadonlyArray<
      | { readonly kind: "project"; readonly root: "/project"; readonly access: "read-write" }
      | {
          readonly root: string;
          readonly digest: string;
          readonly fileCount: number;
          readonly byteSize: number;
          readonly kind: "started-from";
          readonly access: "read-only";
          readonly templateId: string;
          readonly slug: string;
          readonly name: string;
        }
      | {
          readonly root: string;
          readonly digest: string;
          readonly fileCount: number;
          readonly byteSize: number;
          readonly kind: "resource";
          readonly access: "read-only";
          readonly resourceId: string;
          readonly name: string;
        }
      | {
          readonly root: string;
          readonly digest: string;
          readonly fileCount: number;
          readonly byteSize: number;
          readonly kind: "library-template";
          readonly access: "read-only";
          readonly templateId: string;
          readonly slug: string;
          readonly name: string;
        }
    >;
    readonly libraryManifestDigest: string;
    readonly createdAt: string;
    readonly updatedAt: string;
    readonly createdBy: { readonly userId: UserId; readonly via: "api" | "mcp" | "agent" };
    readonly updatedBy: { readonly userId: UserId; readonly via: "api" | "mcp" | "agent" };
  };
  readonly files: { readonly [x: string]: string };
};
export const TemplatesResolveWorkspaceConflict200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    workspace: Schema.Struct({
      projectId: TemplateProjectId,
      organizationId: Schema.Union([OrganizationId, Schema.Null]),
      ownerEpoch: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
      repositoryName: Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$", "u")).annotate(
          { expected: "a string matching the RegExp ^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$" },
        ),
      ),
      defaultBranch: Schema.String.check(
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
      baseCommit: Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]{40}$",
        }),
      ),
      remoteHead: Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]{40}$",
        }),
      ),
      pendingRemoteHead: Schema.Union([
        Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{40}$",
          }),
        ),
        Schema.Null,
      ]),
      revision: Schema.String,
      overlay: Schema.Record(Schema.String, Schema.Union([Schema.String, Schema.Null])),
      assetDigest: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{64}$",
          }),
        ),
      ),
      assetChanges: Schema.Array(
        Schema.Struct({
          path: Schema.String,
          status: Schema.Union([
            Schema.Literal("added"),
            Schema.Literal("modified"),
            Schema.Literal("deleted"),
          ]),
        }),
      ),
      conflicts: Schema.Array(
        Schema.Struct({
          path: Schema.String.annotate({
            description:
              "A relative path of 1–1024 characters with no backslash, . or .., or .git segments.",
          })
            .check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
            .check(
              Schema.isMaxCodePoints(1024).annotate({
                expected: "a string with at most 1024 code points",
              }),
            )
            .check(
              Schema.isBetweenLength(1, 1024).annotate({
                expected: "a value with a length between 1 and 1024",
              }),
            ),
          base: Schema.Union([Schema.String, Schema.Null]),
          draft: Schema.Union([Schema.String, Schema.Null]),
          main: Schema.Union([Schema.String, Schema.Null]),
        }),
      ),
      provenance: Schema.Struct({
        references: Schema.Array(
          Schema.Struct({
            kind: Schema.String,
            digest: Schema.String,
            locator: Schema.optionalKey(Schema.String),
          }),
        ),
      }),
      mounts: Schema.Array(
        Schema.Union([
          Schema.Struct({
            kind: Schema.Literal("project"),
            root: Schema.Literal("/project"),
            access: Schema.Literal("read-write"),
          }),
          Schema.Struct({
            root: Schema.String.annotate({
              description:
                "An absolute path under a workspace mount root, at most 2048 characters, with no . or .., or .git segments.",
            })
              .check(
                Schema.isMaxCodePoints(2048).annotate({
                  expected: "a string with at most 2048 code points",
                }),
              )
              .check(
                Schema.isMaxLength(2048).annotate({
                  expected: "a value with a length of at most 2048",
                }),
              ),
            digest: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
                expected: "a string matching the RegExp ^[a-f0-9]{64}$",
              }),
            ),
            fileCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            byteSize: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            kind: Schema.Literal("started-from"),
            access: Schema.Literal("read-only"),
            templateId: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(128).annotate({
                  expected: "a string with at most 128 code points",
                }),
              )
              .check(
                Schema.isMaxLength(128).annotate({
                  expected: "a value with a length of at most 128",
                }),
              ),
            slug: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$", "u")).annotate({
                expected: "a string matching the RegExp ^[a-z0-9]+(?:-[a-z0-9]+)*$",
              }),
            ),
            name: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(256).annotate({
                  expected: "a string with at most 256 code points",
                }),
              )
              .check(
                Schema.isMaxLength(256).annotate({
                  expected: "a value with a length of at most 256",
                }),
              ),
          }),
          Schema.Struct({
            root: Schema.String.annotate({
              description:
                "An absolute path under a workspace mount root, at most 2048 characters, with no . or .., or .git segments.",
            })
              .check(
                Schema.isMaxCodePoints(2048).annotate({
                  expected: "a string with at most 2048 code points",
                }),
              )
              .check(
                Schema.isMaxLength(2048).annotate({
                  expected: "a value with a length of at most 2048",
                }),
              ),
            digest: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
                expected: "a string matching the RegExp ^[a-f0-9]{64}$",
              }),
            ),
            fileCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            byteSize: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            kind: Schema.Literal("resource"),
            access: Schema.Literal("read-only"),
            resourceId: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9._-]{1,128}$", "u")).annotate({
                expected: "a string matching the RegExp ^[A-Za-z0-9._-]{1,128}$",
              }),
            ),
            name: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(256).annotate({
                  expected: "a string with at most 256 code points",
                }),
              )
              .check(
                Schema.isMaxLength(256).annotate({
                  expected: "a value with a length of at most 256",
                }),
              ),
          }),
          Schema.Struct({
            root: Schema.String.annotate({
              description:
                "An absolute path under a workspace mount root, at most 2048 characters, with no . or .., or .git segments.",
            })
              .check(
                Schema.isMaxCodePoints(2048).annotate({
                  expected: "a string with at most 2048 code points",
                }),
              )
              .check(
                Schema.isMaxLength(2048).annotate({
                  expected: "a value with a length of at most 2048",
                }),
              ),
            digest: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
                expected: "a string matching the RegExp ^[a-f0-9]{64}$",
              }),
            ),
            fileCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            byteSize: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            kind: Schema.Literal("library-template"),
            access: Schema.Literal("read-only"),
            templateId: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(128).annotate({
                  expected: "a string with at most 128 code points",
                }),
              )
              .check(
                Schema.isMaxLength(128).annotate({
                  expected: "a value with a length of at most 128",
                }),
              ),
            slug: Schema.String.check(
              Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$", "u")).annotate({
                expected: "a string matching the RegExp ^[a-z0-9]+(?:-[a-z0-9]+)*$",
              }),
            ),
            name: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(256).annotate({
                  expected: "a string with at most 256 code points",
                }),
              )
              .check(
                Schema.isMaxLength(256).annotate({
                  expected: "a value with a length of at most 256",
                }),
              ),
          }),
        ]),
      ),
      libraryManifestDigest: Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]{64}$",
        }),
      ),
      createdAt: Schema.String,
      updatedAt: Schema.String,
      createdBy: Schema.Struct({
        userId: UserId,
        via: Schema.Union([Schema.Literal("api"), Schema.Literal("mcp"), Schema.Literal("agent")]),
      }),
      updatedBy: Schema.Struct({
        userId: UserId,
        via: Schema.Union([Schema.Literal("api"), Schema.Literal("mcp"), Schema.Literal("agent")]),
      }),
    }),
    files: Schema.Record(Schema.String, Schema.String),
  }))();
export type TemplatesResolveWorkspaceConflict400 = MalformedRequestError;
export const TemplatesResolveWorkspaceConflict400 = MalformedRequestError;
export type TemplatesResolveWorkspaceConflict401 = UnauthorizedError;
export const TemplatesResolveWorkspaceConflict401 = UnauthorizedError;
export type TemplatesResolveWorkspaceConflict403 = ForbiddenError;
export const TemplatesResolveWorkspaceConflict403 = ForbiddenError;
export type TemplatesResolveWorkspaceConflict404 = ResourceNotFoundError;
export const TemplatesResolveWorkspaceConflict404 = ResourceNotFoundError;
export type TemplatesResolveWorkspaceConflict409 = ConflictError | TemplateInUseError;
export const TemplatesResolveWorkspaceConflict409 = /* @__PURE__ */ (() =>
  Schema.Union([ConflictError, TemplateInUseError]))();
export type TemplatesResolveWorkspaceConflict422 = TemplateSourceError | ValidationError;
export const TemplatesResolveWorkspaceConflict422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesResolveWorkspaceConflict500 = InternalError;
export const TemplatesResolveWorkspaceConflict500 = InternalError;
export type TemplatesResolveWorkspaceConflict503 = ServiceUnavailableError;
export const TemplatesResolveWorkspaceConflict503 = ServiceUnavailableError;
export type TemplatesResolveWorkspaceConflict504 = GatewayTimeoutError;
export const TemplatesResolveWorkspaceConflict504 = GatewayTimeoutError;
export type TemplatesDiffWorkspacePathParams = { readonly id: TemplateId };
export const TemplatesDiffWorkspacePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId }))();
export type TemplatesDiffWorkspaceRequestJson = { readonly expectedRevision: string };
export const TemplatesDiffWorkspaceRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({ expectedRevision: Schema.String }))();
export type TemplatesDiffWorkspace200 = {
  readonly projectId: TemplateProjectId;
  readonly baseCommit: string;
  readonly revision: string;
  readonly changes: globalThis.ReadonlyArray<{
    readonly path: string;
    readonly before: string | null;
    readonly after: string | null;
    readonly status: "added" | "modified" | "deleted";
  }>;
  readonly assetChanges: globalThis.ReadonlyArray<{
    readonly path: string;
    readonly status: "added" | "modified" | "deleted";
    readonly digest: string | null;
  }>;
};
export const TemplatesDiffWorkspace200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    projectId: TemplateProjectId,
    baseCommit: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
    revision: Schema.String,
    changes: Schema.Array(
      Schema.Struct({
        path: Schema.String.annotate({
          description:
            "A relative path of 1–1024 characters with no backslash, . or .., or .git segments.",
        })
          .check(
            Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
          )
          .check(
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
          )
          .check(
            Schema.isBetweenLength(1, 1024).annotate({
              expected: "a value with a length between 1 and 1024",
            }),
          ),
        before: Schema.Union([
          Schema.String.check(
            Schema.isMaxCodePoints(1048576).annotate({
              expected: "a string with at most 1048576 code points",
            }),
          ).check(
            Schema.isMaxLength(1048576).annotate({
              expected: "a value with a length of at most 1048576",
            }),
          ),
          Schema.Null,
        ]),
        after: Schema.Union([
          Schema.String.check(
            Schema.isMaxCodePoints(1048576).annotate({
              expected: "a string with at most 1048576 code points",
            }),
          ).check(
            Schema.isMaxLength(1048576).annotate({
              expected: "a value with a length of at most 1048576",
            }),
          ),
          Schema.Null,
        ]),
        status: Schema.Union([
          Schema.Literal("added"),
          Schema.Literal("modified"),
          Schema.Literal("deleted"),
        ]),
      }),
    ),
    assetChanges: Schema.Array(
      Schema.Struct({
        path: Schema.String,
        status: Schema.Union([
          Schema.Literal("added"),
          Schema.Literal("modified"),
          Schema.Literal("deleted"),
        ]),
        digest: Schema.Union([
          Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-f0-9]{64}$",
            }),
          ),
          Schema.Null,
        ]),
      }),
    ),
  }))();
export type TemplatesDiffWorkspace400 = MalformedRequestError;
export const TemplatesDiffWorkspace400 = MalformedRequestError;
export type TemplatesDiffWorkspace401 = UnauthorizedError;
export const TemplatesDiffWorkspace401 = UnauthorizedError;
export type TemplatesDiffWorkspace403 = ForbiddenError;
export const TemplatesDiffWorkspace403 = ForbiddenError;
export type TemplatesDiffWorkspace404 = ResourceNotFoundError;
export const TemplatesDiffWorkspace404 = ResourceNotFoundError;
export type TemplatesDiffWorkspace409 = ConflictError | TemplateInUseError;
export const TemplatesDiffWorkspace409 = /* @__PURE__ */ (() =>
  Schema.Union([ConflictError, TemplateInUseError]))();
export type TemplatesDiffWorkspace422 = TemplateSourceError | ValidationError;
export const TemplatesDiffWorkspace422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesDiffWorkspace500 = InternalError;
export const TemplatesDiffWorkspace500 = InternalError;
export type TemplatesDiffWorkspace503 = ServiceUnavailableError;
export const TemplatesDiffWorkspace503 = ServiceUnavailableError;
export type TemplatesDiffWorkspace504 = GatewayTimeoutError;
export const TemplatesDiffWorkspace504 = GatewayTimeoutError;
export type TemplatesRenderWorkspaceFixturePathParams = { readonly id: TemplateId };
export const TemplatesRenderWorkspaceFixturePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId }))();
export type TemplatesRenderWorkspaceFixtureRequestJson = {
  readonly expectedRevision: string;
  readonly fixture: string;
};
export const TemplatesRenderWorkspaceFixtureRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    expectedRevision: Schema.String,
    fixture: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({ expected: "a string with at most 128 code points" }),
      )
      .check(
        Schema.isMaxLength(128).annotate({ expected: "a value with a length of at most 128" }),
      ),
  }))();
export type TemplatesRenderWorkspaceFixture200 = {
  readonly projectId: TemplateProjectId;
  readonly revision: string;
  readonly entryPath: string | string;
  readonly declaration: {
    readonly codeDigest: string;
    readonly templateId: string;
    readonly input: {
      readonly schema: { readonly [x: string]: JsonValue };
      readonly schemaDigest: string;
      readonly contractDigest: string;
    };
    readonly fixtures: globalThis.ReadonlyArray<string>;
  } | null;
  readonly issue?: {
    readonly path: string;
    readonly frontmatter: {
      readonly title: string;
      readonly date?: string;
      readonly slug: string;
      readonly topic: string;
      readonly preheader?: string;
      readonly seo?: {
        readonly title?: string;
        readonly description?: string;
        readonly image?: string;
      };
      readonly gate?: { readonly leadIn: number };
    };
  };
  readonly diagnostics: globalThis.ReadonlyArray<{
    readonly code: string;
    readonly severity: "error" | "warning" | "info";
    readonly message: string;
    readonly origins: globalThis.ReadonlyArray<{
      readonly fileName: string;
      readonly lineNumber: number;
      readonly columnNumber: number;
    }>;
    readonly clients?: globalThis.ReadonlyArray<string> | null;
    readonly notes?: string | null;
    readonly provenance?: string | null;
    readonly fixtures?: globalThis.ReadonlyArray<string> | null;
    readonly occurrences?: globalThis.ReadonlyArray<
      globalThis.ReadonlyArray<{
        readonly fileName: string;
        readonly lineNumber: number;
        readonly columnNumber: number;
      }>
    > | null;
    readonly compatibility?: {
      readonly assessment: "risk" | "degradation" | "unverified" | "not-applicable";
      readonly title: string;
    } | null;
    readonly path?: string | null;
    readonly fix?: string | null;
    readonly span?: { readonly start: number; readonly end: number } | null;
    readonly upgrade?: string | null;
  }>;
  readonly incompatibilities: globalThis.ReadonlyArray<{
    readonly code: string;
    readonly severity: "error" | "warning" | "info";
    readonly message: string;
    readonly origins: globalThis.ReadonlyArray<{
      readonly fileName: string;
      readonly lineNumber: number;
      readonly columnNumber: number;
    }>;
    readonly clients?: globalThis.ReadonlyArray<string> | null;
    readonly notes?: string | null;
    readonly provenance?: string | null;
    readonly fixtures?: globalThis.ReadonlyArray<string> | null;
    readonly occurrences?: globalThis.ReadonlyArray<
      globalThis.ReadonlyArray<{
        readonly fileName: string;
        readonly lineNumber: number;
        readonly columnNumber: number;
      }>
    > | null;
    readonly compatibility?: {
      readonly assessment: "risk" | "degradation" | "unverified" | "not-applicable";
      readonly title: string;
    } | null;
  }>;
  readonly brand?: {
    readonly id?: BrandId;
    readonly binding: "default" | "named" | "embedded";
    readonly slug: string;
    readonly digest: string;
  };
  readonly fixture: string;
  readonly rendered: {
    readonly subject: string;
    readonly preheader?: string;
    readonly html: string;
    readonly text: string;
    readonly selections: globalThis.ReadonlyArray<{
      readonly instancePath: string;
      readonly tag: string;
      readonly origins: globalThis.ReadonlyArray<{
        readonly fileName: string;
        readonly lineNumber: number;
        readonly columnNumber: number;
      }>;
      readonly authored: boolean;
      readonly occurrence: number;
      readonly occurrences: number;
      readonly parentPath?: string;
      readonly start: number;
      readonly end: number;
      readonly node?: number;
      readonly row?: { readonly key?: string | null; readonly input?: string | null };
    }>;
    readonly sentBytes: number;
    readonly previewBytes: number;
  } | null;
  readonly whatsapp: {
    readonly language: string;
    readonly category: string;
    readonly header?: {
      readonly type: "text" | "image" | "video" | "document";
      readonly text: string;
    };
    readonly body: string;
    readonly footer?: string;
    readonly buttons: globalThis.ReadonlyArray<
      | { readonly type: "quick-reply"; readonly text: string }
      | { readonly type: "url"; readonly text: string; readonly url: string }
      | { readonly type: "phone"; readonly text: string; readonly phone: string }
      | { readonly type: "copy-code"; readonly code: string }
      | {
          readonly type: "flow";
          readonly text: string;
          readonly flow: string;
          readonly action: "navigate" | "data_exchange";
          readonly screen?: string;
        }
    >;
  } | null;
  readonly page?: {
    readonly kind: "page";
    readonly html: string;
    readonly selections: globalThis.ReadonlyArray<{
      readonly instancePath: string;
      readonly tag: string;
      readonly origins: globalThis.ReadonlyArray<{
        readonly fileName: string;
        readonly lineNumber: number;
        readonly columnNumber: number;
      }>;
      readonly authored: boolean;
      readonly occurrence: number;
      readonly occurrences: number;
      readonly parentPath?: string;
      readonly start: number;
      readonly end: number;
      readonly node?: number;
      readonly row?: { readonly key?: string | null; readonly input?: string | null };
    }>;
  } | null;
};
export const TemplatesRenderWorkspaceFixture200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    projectId: TemplateProjectId,
    revision: Schema.String,
    entryPath: Schema.Union([
      Schema.String.annotate({
        description:
          "A path under templates/ or emails/ ending in email.html or whatsapp.html, optionally localized as in email.hi.html. A template or publication made before templates were HTML can carry a .tsx path, which no longer builds.",
      })
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
        ),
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
          Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
        ),
    ]),
    declaration: Schema.Union([
      Schema.Struct({
        codeDigest: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{64}$",
          }),
        ),
        templateId: Schema.String.check(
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
        input: Schema.Struct({
          schema: Schema.Record(Schema.String, JsonValue),
          schemaDigest: Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-f0-9]{64}$",
            }),
          ),
          contractDigest: Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-f0-9]{64}$",
            }),
          ),
        }),
        fixtures: Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
          )
            .check(
              Schema.isMaxCodePoints(128).annotate({
                expected: "a string with at most 128 code points",
              }),
            )
            .check(
              Schema.isMaxLength(128).annotate({
                expected: "a value with a length of at most 128",
              }),
            ),
        ),
      }),
      Schema.Null,
    ]),
    issue: Schema.optionalKey(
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
        frontmatter: Schema.Struct({
          title: Schema.String,
          date: Schema.optionalKey(Schema.String),
          slug: Schema.String,
          topic: Schema.String,
          preheader: Schema.optionalKey(Schema.String),
          seo: Schema.optionalKey(
            Schema.Struct({
              title: Schema.optionalKey(Schema.String),
              description: Schema.optionalKey(Schema.String),
              image: Schema.optionalKey(Schema.String),
            }),
          ),
          gate: Schema.optionalKey(
            Schema.Struct({
              leadIn: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
            }),
          ),
        }),
      }),
    ),
    diagnostics: Schema.Array(
      Schema.Struct({
        code: Schema.String,
        severity: Schema.Union([
          Schema.Literal("error"),
          Schema.Literal("warning"),
          Schema.Literal("info"),
        ]),
        message: Schema.String,
        origins: Schema.Array(
          Schema.Struct({
            fileName: Schema.String,
            lineNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            columnNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
          }),
        ),
        clients: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
        notes: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        provenance: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        fixtures: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
        occurrences: Schema.optionalKey(
          Schema.Union([
            Schema.Array(
              Schema.Array(
                Schema.Struct({
                  fileName: Schema.String,
                  lineNumber: Schema.Finite.check(
                    Schema.isInt().annotate({ expected: "an integer" }),
                  )
                    .check(
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    )
                    .check(
                      Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                        expected: "a value less than or equal to 9007199254740991",
                      }),
                    ),
                  columnNumber: Schema.Finite.check(
                    Schema.isInt().annotate({ expected: "an integer" }),
                  )
                    .check(
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    )
                    .check(
                      Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                        expected: "a value less than or equal to 9007199254740991",
                      }),
                    ),
                }),
              ),
            ),
            Schema.Null,
          ]),
        ),
        compatibility: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              assessment: Schema.Union([
                Schema.Literal("risk"),
                Schema.Literal("degradation"),
                Schema.Literal("unverified"),
                Schema.Literal("not-applicable"),
              ]),
              title: Schema.String,
            }),
            Schema.Null,
          ]),
        ),
        path: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        fix: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        span: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              start: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
              end: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
            Schema.Null,
          ]),
        ),
        upgrade: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
    ),
    incompatibilities: Schema.Array(
      Schema.Struct({
        code: Schema.String,
        severity: Schema.Union([
          Schema.Literal("error"),
          Schema.Literal("warning"),
          Schema.Literal("info"),
        ]),
        message: Schema.String,
        origins: Schema.Array(
          Schema.Struct({
            fileName: Schema.String,
            lineNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            columnNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
          }),
        ),
        clients: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
        notes: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        provenance: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        fixtures: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
        occurrences: Schema.optionalKey(
          Schema.Union([
            Schema.Array(
              Schema.Array(
                Schema.Struct({
                  fileName: Schema.String,
                  lineNumber: Schema.Finite.check(
                    Schema.isInt().annotate({ expected: "an integer" }),
                  )
                    .check(
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    )
                    .check(
                      Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                        expected: "a value less than or equal to 9007199254740991",
                      }),
                    ),
                  columnNumber: Schema.Finite.check(
                    Schema.isInt().annotate({ expected: "an integer" }),
                  )
                    .check(
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    )
                    .check(
                      Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                        expected: "a value less than or equal to 9007199254740991",
                      }),
                    ),
                }),
              ),
            ),
            Schema.Null,
          ]),
        ),
        compatibility: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              assessment: Schema.Union([
                Schema.Literal("risk"),
                Schema.Literal("degradation"),
                Schema.Literal("unverified"),
                Schema.Literal("not-applicable"),
              ]),
              title: Schema.String,
            }),
            Schema.Null,
          ]),
        ),
      }),
    ),
    brand: Schema.optionalKey(
      Schema.Struct({
        id: Schema.optionalKey(BrandId),
        binding: Schema.Union([
          Schema.Literal("default"),
          Schema.Literal("named"),
          Schema.Literal("embedded"),
        ]),
        slug: Schema.String.check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$",
          }),
        ),
        digest: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{64}$",
          }),
        ),
      }),
    ),
    fixture: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({ expected: "a string with at most 128 code points" }),
      )
      .check(
        Schema.isMaxLength(128).annotate({ expected: "a value with a length of at most 128" }),
      ),
    rendered: Schema.Union([
      Schema.Struct({
        subject: Schema.String,
        preheader: Schema.optionalKey(Schema.String),
        html: Schema.String.check(
          Schema.isMaxCodePoints(2097152).annotate({
            expected: "a string with at most 2097152 code points",
          }),
        ).check(
          Schema.isMaxLength(2097152).annotate({
            expected: "a value with a length of at most 2097152",
          }),
        ),
        text: Schema.String.check(
          Schema.isMaxCodePoints(2097152).annotate({
            expected: "a string with at most 2097152 code points",
          }),
        ).check(
          Schema.isMaxLength(2097152).annotate({
            expected: "a value with a length of at most 2097152",
          }),
        ),
        selections: Schema.Array(
          Schema.Struct({
            instancePath: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            ),
            tag: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            ),
            origins: Schema.Array(
              Schema.Struct({
                fileName: Schema.String,
                lineNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
                  .check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  )
                  .check(
                    Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                      expected: "a value less than or equal to 9007199254740991",
                    }),
                  ),
                columnNumber: Schema.Finite.check(
                  Schema.isInt().annotate({ expected: "an integer" }),
                )
                  .check(
                    Schema.isGreaterThanOrEqualTo(1).annotate({
                      expected: "a value greater than or equal to 1",
                    }),
                  )
                  .check(
                    Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                      expected: "a value less than or equal to 9007199254740991",
                    }),
                  ),
              }),
            ),
            authored: Schema.Boolean,
            occurrence: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            occurrences: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            parentPath: Schema.optionalKey(Schema.String),
            start: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
            end: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
            node: Schema.optionalKey(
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
            ),
            row: Schema.optionalKey(
              Schema.Struct({
                key: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                input: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              }),
            ),
          }),
        ),
        sentBytes: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
        previewBytes: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
      Schema.Null,
    ]),
    whatsapp: Schema.Union([
      Schema.Struct({
        language: Schema.String,
        category: Schema.String,
        header: Schema.optionalKey(
          Schema.Struct({
            type: Schema.Union([
              Schema.Literal("text"),
              Schema.Literal("image"),
              Schema.Literal("video"),
              Schema.Literal("document"),
            ]),
            text: Schema.String,
          }),
        ),
        body: Schema.String,
        footer: Schema.optionalKey(Schema.String),
        buttons: Schema.Array(
          Schema.Union([
            Schema.Struct({ type: Schema.Literal("quick-reply"), text: Schema.String }),
            Schema.Struct({ type: Schema.Literal("url"), text: Schema.String, url: Schema.String }),
            Schema.Struct({
              type: Schema.Literal("phone"),
              text: Schema.String,
              phone: Schema.String,
            }),
            Schema.Struct({ type: Schema.Literal("copy-code"), code: Schema.String }),
            Schema.Struct({
              type: Schema.Literal("flow"),
              text: Schema.String,
              flow: Schema.String,
              action: Schema.Union([Schema.Literal("navigate"), Schema.Literal("data_exchange")]),
              screen: Schema.optionalKey(Schema.String),
            }),
          ]),
        ),
      }),
      Schema.Null,
    ]),
    page: Schema.optionalKey(
      Schema.Union([
        Schema.Struct({
          kind: Schema.Literal("page"),
          html: Schema.String,
          selections: Schema.Array(
            Schema.Struct({
              instancePath: Schema.String.check(
                Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
              ),
              tag: Schema.String.check(
                Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
              ),
              origins: Schema.Array(
                Schema.Struct({
                  fileName: Schema.String,
                  lineNumber: Schema.Finite.check(
                    Schema.isInt().annotate({ expected: "an integer" }),
                  )
                    .check(
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    )
                    .check(
                      Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                        expected: "a value less than or equal to 9007199254740991",
                      }),
                    ),
                  columnNumber: Schema.Finite.check(
                    Schema.isInt().annotate({ expected: "an integer" }),
                  )
                    .check(
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    )
                    .check(
                      Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                        expected: "a value less than or equal to 9007199254740991",
                      }),
                    ),
                }),
              ),
              authored: Schema.Boolean,
              occurrence: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
                .check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                )
                .check(
                  Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                    expected: "a value less than or equal to 9007199254740991",
                  }),
                ),
              occurrences: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
                .check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                )
                .check(
                  Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                    expected: "a value less than or equal to 9007199254740991",
                  }),
                ),
              parentPath: Schema.optionalKey(Schema.String),
              start: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
              end: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
              node: Schema.optionalKey(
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
              ),
              row: Schema.optionalKey(
                Schema.Struct({
                  key: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                  input: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                }),
              ),
            }),
          ),
        }),
        Schema.Null,
      ]),
    ),
  }))();
export type TemplatesRenderWorkspaceFixture400 = MalformedRequestError;
export const TemplatesRenderWorkspaceFixture400 = MalformedRequestError;
export type TemplatesRenderWorkspaceFixture401 = UnauthorizedError;
export const TemplatesRenderWorkspaceFixture401 = UnauthorizedError;
export type TemplatesRenderWorkspaceFixture403 = ForbiddenError;
export const TemplatesRenderWorkspaceFixture403 = ForbiddenError;
export type TemplatesRenderWorkspaceFixture404 = ResourceNotFoundError;
export const TemplatesRenderWorkspaceFixture404 = ResourceNotFoundError;
export type TemplatesRenderWorkspaceFixture409 = ConflictError | TemplateInUseError;
export const TemplatesRenderWorkspaceFixture409 = /* @__PURE__ */ (() =>
  Schema.Union([ConflictError, TemplateInUseError]))();
export type TemplatesRenderWorkspaceFixture422 = TemplateSourceError | ValidationError;
export const TemplatesRenderWorkspaceFixture422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesRenderWorkspaceFixture500 = InternalError;
export const TemplatesRenderWorkspaceFixture500 = InternalError;
export type TemplatesRenderWorkspaceFixture503 = ServiceUnavailableError;
export const TemplatesRenderWorkspaceFixture503 = ServiceUnavailableError;
export type TemplatesRenderWorkspaceFixture504 = GatewayTimeoutError;
export const TemplatesRenderWorkspaceFixture504 = GatewayTimeoutError;
export type TemplatesWorkspaceHistoryPathParams = { readonly id: TemplateId };
export const TemplatesWorkspaceHistoryPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId }))();
export type TemplatesWorkspaceHistoryQuery = { readonly limit?: number | null };
export const TemplatesWorkspaceHistoryQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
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
export type TemplatesWorkspaceHistory200 = {
  readonly projectId: TemplateProjectId;
  readonly head: string;
  readonly commits: globalThis.ReadonlyArray<{
    readonly commit: string;
    readonly tree: string;
    readonly parentCommit: string | null;
    readonly message: string;
    readonly committedAt: string;
  }>;
  readonly publication: { readonly id: TemplatePublicationId; readonly commit: string } | null;
};
export const TemplatesWorkspaceHistory200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    projectId: TemplateProjectId,
    head: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
    commits: Schema.Array(
      Schema.Struct({
        commit: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{40}$",
          }),
        ),
        tree: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{40}$",
          }),
        ),
        parentCommit: Schema.Union([
          Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-f0-9]{40}$",
            }),
          ),
          Schema.Null,
        ]),
        message: Schema.String,
        committedAt: Schema.String,
      }),
    ),
    publication: Schema.Union([
      Schema.Struct({
        id: TemplatePublicationId,
        commit: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{40}$",
          }),
        ),
      }),
      Schema.Null,
    ]),
  }))();
export type TemplatesWorkspaceHistory400 = MalformedRequestError;
export const TemplatesWorkspaceHistory400 = MalformedRequestError;
export type TemplatesWorkspaceHistory401 = UnauthorizedError;
export const TemplatesWorkspaceHistory401 = UnauthorizedError;
export type TemplatesWorkspaceHistory403 = ForbiddenError;
export const TemplatesWorkspaceHistory403 = ForbiddenError;
export type TemplatesWorkspaceHistory404 = ResourceNotFoundError;
export const TemplatesWorkspaceHistory404 = ResourceNotFoundError;
export type TemplatesWorkspaceHistory409 = ConflictError | TemplateInUseError;
export const TemplatesWorkspaceHistory409 = /* @__PURE__ */ (() =>
  Schema.Union([ConflictError, TemplateInUseError]))();
export type TemplatesWorkspaceHistory422 = TemplateSourceError | ValidationError;
export const TemplatesWorkspaceHistory422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesWorkspaceHistory500 = InternalError;
export const TemplatesWorkspaceHistory500 = InternalError;
export type TemplatesWorkspaceHistory503 = ServiceUnavailableError;
export const TemplatesWorkspaceHistory503 = ServiceUnavailableError;
export type TemplatesWorkspaceHistory504 = GatewayTimeoutError;
export const TemplatesWorkspaceHistory504 = GatewayTimeoutError;
export type TemplatesAttachWorkspaceResourcePathParams = { readonly id: TemplateId };
export const TemplatesAttachWorkspaceResourcePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId }))();
export type TemplatesAttachWorkspaceResourceHeaders = { readonly "idempotency-key": string };
export const TemplatesAttachWorkspaceResourceHeaders = /* @__PURE__ */ (() =>
  Schema.Struct({
    "idempotency-key": Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({ expected: "a string with at most 255 code points" }),
      )
      .check(
        Schema.isMaxLength(255).annotate({ expected: "a value with a length of at most 255" }),
      ),
  }))();
export type TemplatesAttachWorkspaceResourceRequestJson = {
  readonly expectedRevision: string;
  readonly resource: {
    readonly resourceId: string;
    readonly name: string;
    readonly files: globalThis.ReadonlyArray<{
      readonly path: string;
      readonly mediaType: string;
      readonly contentBase64: string;
    }>;
  };
};
export const TemplatesAttachWorkspaceResourceRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    expectedRevision: Schema.String,
    resource: Schema.Struct({
      resourceId: Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9._-]{1,128}$", "u")).annotate({
          expected: "a string matching the RegExp ^[A-Za-z0-9._-]{1,128}$",
        }),
      ),
      name: Schema.String.check(
        Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isMaxLength(256).annotate({ expected: "a value with a length of at most 256" }),
        ),
      files: Schema.Array(
        Schema.Struct({
          path: Schema.String.annotate({
            description:
              "A relative path of 1–1024 characters with no backslash, . or .., or .git segments.",
          })
            .check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
            .check(
              Schema.isMaxCodePoints(1024).annotate({
                expected: "a string with at most 1024 code points",
              }),
            )
            .check(
              Schema.isBetweenLength(1, 1024).annotate({
                expected: "a value with a length between 1 and 1024",
              }),
            ),
          mediaType: Schema.String.check(
            Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
          )
            .check(
              Schema.isMaxCodePoints(255).annotate({
                expected: "a string with at most 255 code points",
              }),
            )
            .check(
              Schema.isMaxLength(255).annotate({
                expected: "a value with a length of at most 255",
              }),
            ),
          contentBase64: Schema.String.check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$",
            }),
          ),
        }),
      )
        .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
        .check(
          Schema.isMaxLength(32).annotate({ expected: "a value with a length of at most 32" }),
        ),
    }),
  }))();
export type TemplatesAttachWorkspaceResource200 = {
  readonly projectId: TemplateProjectId;
  readonly organizationId: OrganizationId | null;
  readonly ownerEpoch: number;
  readonly repositoryName: string;
  readonly defaultBranch: string;
  readonly baseCommit: string;
  readonly remoteHead: string;
  readonly pendingRemoteHead: string | null;
  readonly revision: string;
  readonly overlay: { readonly [x: string]: string | null };
  readonly assetDigest?: string;
  readonly assetChanges: globalThis.ReadonlyArray<{
    readonly path: string;
    readonly status: "added" | "modified" | "deleted";
  }>;
  readonly conflicts: globalThis.ReadonlyArray<{
    readonly path: string;
    readonly base: string | null;
    readonly draft: string | null;
    readonly main: string | null;
  }>;
  readonly provenance: {
    readonly references: globalThis.ReadonlyArray<{
      readonly kind: string;
      readonly digest: string;
      readonly locator?: string;
    }>;
  };
  readonly mounts: globalThis.ReadonlyArray<
    | { readonly kind: "project"; readonly root: "/project"; readonly access: "read-write" }
    | {
        readonly root: string;
        readonly digest: string;
        readonly fileCount: number;
        readonly byteSize: number;
        readonly kind: "started-from";
        readonly access: "read-only";
        readonly templateId: string;
        readonly slug: string;
        readonly name: string;
      }
    | {
        readonly root: string;
        readonly digest: string;
        readonly fileCount: number;
        readonly byteSize: number;
        readonly kind: "resource";
        readonly access: "read-only";
        readonly resourceId: string;
        readonly name: string;
      }
    | {
        readonly root: string;
        readonly digest: string;
        readonly fileCount: number;
        readonly byteSize: number;
        readonly kind: "library-template";
        readonly access: "read-only";
        readonly templateId: string;
        readonly slug: string;
        readonly name: string;
      }
  >;
  readonly libraryManifestDigest: string;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly createdBy: { readonly userId: UserId; readonly via: "api" | "mcp" | "agent" };
  readonly updatedBy: { readonly userId: UserId; readonly via: "api" | "mcp" | "agent" };
};
export const TemplatesAttachWorkspaceResource200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    projectId: TemplateProjectId,
    organizationId: Schema.Union([OrganizationId, Schema.Null]),
    ownerEpoch: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    repositoryName: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$", "u")).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$",
      }),
    ),
    defaultBranch: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({ expected: "a string with at most 255 code points" }),
      )
      .check(
        Schema.isMaxLength(255).annotate({ expected: "a value with a length of at most 255" }),
      ),
    baseCommit: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
    remoteHead: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
    pendingRemoteHead: Schema.Union([
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]{40}$",
        }),
      ),
      Schema.Null,
    ]),
    revision: Schema.String,
    overlay: Schema.Record(Schema.String, Schema.Union([Schema.String, Schema.Null])),
    assetDigest: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]{64}$",
        }),
      ),
    ),
    assetChanges: Schema.Array(
      Schema.Struct({
        path: Schema.String,
        status: Schema.Union([
          Schema.Literal("added"),
          Schema.Literal("modified"),
          Schema.Literal("deleted"),
        ]),
      }),
    ),
    conflicts: Schema.Array(
      Schema.Struct({
        path: Schema.String.annotate({
          description:
            "A relative path of 1–1024 characters with no backslash, . or .., or .git segments.",
        })
          .check(
            Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
          )
          .check(
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
          )
          .check(
            Schema.isBetweenLength(1, 1024).annotate({
              expected: "a value with a length between 1 and 1024",
            }),
          ),
        base: Schema.Union([Schema.String, Schema.Null]),
        draft: Schema.Union([Schema.String, Schema.Null]),
        main: Schema.Union([Schema.String, Schema.Null]),
      }),
    ),
    provenance: Schema.Struct({
      references: Schema.Array(
        Schema.Struct({
          kind: Schema.String,
          digest: Schema.String,
          locator: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
    mounts: Schema.Array(
      Schema.Union([
        Schema.Struct({
          kind: Schema.Literal("project"),
          root: Schema.Literal("/project"),
          access: Schema.Literal("read-write"),
        }),
        Schema.Struct({
          root: Schema.String.annotate({
            description:
              "An absolute path under a workspace mount root, at most 2048 characters, with no . or .., or .git segments.",
          })
            .check(
              Schema.isMaxCodePoints(2048).annotate({
                expected: "a string with at most 2048 code points",
              }),
            )
            .check(
              Schema.isMaxLength(2048).annotate({
                expected: "a value with a length of at most 2048",
              }),
            ),
          digest: Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-f0-9]{64}$",
            }),
          ),
          fileCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
            .check(
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            )
            .check(
              Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                expected: "a value less than or equal to 9007199254740991",
              }),
            ),
          byteSize: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
            .check(
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            )
            .check(
              Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                expected: "a value less than or equal to 9007199254740991",
              }),
            ),
          kind: Schema.Literal("started-from"),
          access: Schema.Literal("read-only"),
          templateId: Schema.String.check(
            Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
          )
            .check(
              Schema.isMaxCodePoints(128).annotate({
                expected: "a string with at most 128 code points",
              }),
            )
            .check(
              Schema.isMaxLength(128).annotate({
                expected: "a value with a length of at most 128",
              }),
            ),
          slug: Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-z0-9]+(?:-[a-z0-9]+)*$",
            }),
          ),
          name: Schema.String.check(
            Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
          )
            .check(
              Schema.isMaxCodePoints(256).annotate({
                expected: "a string with at most 256 code points",
              }),
            )
            .check(
              Schema.isMaxLength(256).annotate({
                expected: "a value with a length of at most 256",
              }),
            ),
        }),
        Schema.Struct({
          root: Schema.String.annotate({
            description:
              "An absolute path under a workspace mount root, at most 2048 characters, with no . or .., or .git segments.",
          })
            .check(
              Schema.isMaxCodePoints(2048).annotate({
                expected: "a string with at most 2048 code points",
              }),
            )
            .check(
              Schema.isMaxLength(2048).annotate({
                expected: "a value with a length of at most 2048",
              }),
            ),
          digest: Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-f0-9]{64}$",
            }),
          ),
          fileCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
            .check(
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            )
            .check(
              Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                expected: "a value less than or equal to 9007199254740991",
              }),
            ),
          byteSize: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
            .check(
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            )
            .check(
              Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                expected: "a value less than or equal to 9007199254740991",
              }),
            ),
          kind: Schema.Literal("resource"),
          access: Schema.Literal("read-only"),
          resourceId: Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9._-]{1,128}$", "u")).annotate({
              expected: "a string matching the RegExp ^[A-Za-z0-9._-]{1,128}$",
            }),
          ),
          name: Schema.String.check(
            Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
          )
            .check(
              Schema.isMaxCodePoints(256).annotate({
                expected: "a string with at most 256 code points",
              }),
            )
            .check(
              Schema.isMaxLength(256).annotate({
                expected: "a value with a length of at most 256",
              }),
            ),
        }),
        Schema.Struct({
          root: Schema.String.annotate({
            description:
              "An absolute path under a workspace mount root, at most 2048 characters, with no . or .., or .git segments.",
          })
            .check(
              Schema.isMaxCodePoints(2048).annotate({
                expected: "a string with at most 2048 code points",
              }),
            )
            .check(
              Schema.isMaxLength(2048).annotate({
                expected: "a value with a length of at most 2048",
              }),
            ),
          digest: Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-f0-9]{64}$",
            }),
          ),
          fileCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
            .check(
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            )
            .check(
              Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                expected: "a value less than or equal to 9007199254740991",
              }),
            ),
          byteSize: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
            .check(
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            )
            .check(
              Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                expected: "a value less than or equal to 9007199254740991",
              }),
            ),
          kind: Schema.Literal("library-template"),
          access: Schema.Literal("read-only"),
          templateId: Schema.String.check(
            Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
          )
            .check(
              Schema.isMaxCodePoints(128).annotate({
                expected: "a string with at most 128 code points",
              }),
            )
            .check(
              Schema.isMaxLength(128).annotate({
                expected: "a value with a length of at most 128",
              }),
            ),
          slug: Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-z0-9]+(?:-[a-z0-9]+)*$",
            }),
          ),
          name: Schema.String.check(
            Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
          )
            .check(
              Schema.isMaxCodePoints(256).annotate({
                expected: "a string with at most 256 code points",
              }),
            )
            .check(
              Schema.isMaxLength(256).annotate({
                expected: "a value with a length of at most 256",
              }),
            ),
        }),
      ]),
    ),
    libraryManifestDigest: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{64}$",
      }),
    ),
    createdAt: Schema.String,
    updatedAt: Schema.String,
    createdBy: Schema.Struct({
      userId: UserId,
      via: Schema.Union([Schema.Literal("api"), Schema.Literal("mcp"), Schema.Literal("agent")]),
    }),
    updatedBy: Schema.Struct({
      userId: UserId,
      via: Schema.Union([Schema.Literal("api"), Schema.Literal("mcp"), Schema.Literal("agent")]),
    }),
  }))();
export type TemplatesAttachWorkspaceResource400 = MalformedRequestError;
export const TemplatesAttachWorkspaceResource400 = MalformedRequestError;
export type TemplatesAttachWorkspaceResource401 = UnauthorizedError;
export const TemplatesAttachWorkspaceResource401 = UnauthorizedError;
export type TemplatesAttachWorkspaceResource403 = ForbiddenError;
export const TemplatesAttachWorkspaceResource403 = ForbiddenError;
export type TemplatesAttachWorkspaceResource404 = ResourceNotFoundError;
export const TemplatesAttachWorkspaceResource404 = ResourceNotFoundError;
export type TemplatesAttachWorkspaceResource409 = ConflictError | TemplateInUseError;
export const TemplatesAttachWorkspaceResource409 = /* @__PURE__ */ (() =>
  Schema.Union([ConflictError, TemplateInUseError]))();
export type TemplatesAttachWorkspaceResource422 = TemplateSourceError | ValidationError;
export const TemplatesAttachWorkspaceResource422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesAttachWorkspaceResource500 = InternalError;
export const TemplatesAttachWorkspaceResource500 = InternalError;
export type TemplatesAttachWorkspaceResource503 = ServiceUnavailableError;
export const TemplatesAttachWorkspaceResource503 = ServiceUnavailableError;
export type TemplatesAttachWorkspaceResource504 = GatewayTimeoutError;
export const TemplatesAttachWorkspaceResource504 = GatewayTimeoutError;
export type TemplatesRemoveWorkspaceResourcePathParams = {
  readonly id: TemplateId;
  readonly resourceId: string;
};
export const TemplatesRemoveWorkspaceResourcePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: TemplateId,
    resourceId: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9._-]{1,128}$", "u")).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9._-]{1,128}$",
      }),
    ),
  }))();
export type TemplatesRemoveWorkspaceResourceHeaders = { readonly "idempotency-key": string };
export const TemplatesRemoveWorkspaceResourceHeaders = /* @__PURE__ */ (() =>
  Schema.Struct({
    "idempotency-key": Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({ expected: "a string with at most 255 code points" }),
      )
      .check(
        Schema.isMaxLength(255).annotate({ expected: "a value with a length of at most 255" }),
      ),
  }))();
export type TemplatesRemoveWorkspaceResourceRequestJson = { readonly expectedRevision: string };
export const TemplatesRemoveWorkspaceResourceRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({ expectedRevision: Schema.String }))();
export type TemplatesRemoveWorkspaceResource200 = {
  readonly projectId: TemplateProjectId;
  readonly organizationId: OrganizationId | null;
  readonly ownerEpoch: number;
  readonly repositoryName: string;
  readonly defaultBranch: string;
  readonly baseCommit: string;
  readonly remoteHead: string;
  readonly pendingRemoteHead: string | null;
  readonly revision: string;
  readonly overlay: { readonly [x: string]: string | null };
  readonly assetDigest?: string;
  readonly assetChanges: globalThis.ReadonlyArray<{
    readonly path: string;
    readonly status: "added" | "modified" | "deleted";
  }>;
  readonly conflicts: globalThis.ReadonlyArray<{
    readonly path: string;
    readonly base: string | null;
    readonly draft: string | null;
    readonly main: string | null;
  }>;
  readonly provenance: {
    readonly references: globalThis.ReadonlyArray<{
      readonly kind: string;
      readonly digest: string;
      readonly locator?: string;
    }>;
  };
  readonly mounts: globalThis.ReadonlyArray<
    | { readonly kind: "project"; readonly root: "/project"; readonly access: "read-write" }
    | {
        readonly root: string;
        readonly digest: string;
        readonly fileCount: number;
        readonly byteSize: number;
        readonly kind: "started-from";
        readonly access: "read-only";
        readonly templateId: string;
        readonly slug: string;
        readonly name: string;
      }
    | {
        readonly root: string;
        readonly digest: string;
        readonly fileCount: number;
        readonly byteSize: number;
        readonly kind: "resource";
        readonly access: "read-only";
        readonly resourceId: string;
        readonly name: string;
      }
    | {
        readonly root: string;
        readonly digest: string;
        readonly fileCount: number;
        readonly byteSize: number;
        readonly kind: "library-template";
        readonly access: "read-only";
        readonly templateId: string;
        readonly slug: string;
        readonly name: string;
      }
  >;
  readonly libraryManifestDigest: string;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly createdBy: { readonly userId: UserId; readonly via: "api" | "mcp" | "agent" };
  readonly updatedBy: { readonly userId: UserId; readonly via: "api" | "mcp" | "agent" };
};
export const TemplatesRemoveWorkspaceResource200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    projectId: TemplateProjectId,
    organizationId: Schema.Union([OrganizationId, Schema.Null]),
    ownerEpoch: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    repositoryName: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$", "u")).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$",
      }),
    ),
    defaultBranch: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({ expected: "a string with at most 255 code points" }),
      )
      .check(
        Schema.isMaxLength(255).annotate({ expected: "a value with a length of at most 255" }),
      ),
    baseCommit: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
    remoteHead: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
    pendingRemoteHead: Schema.Union([
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]{40}$",
        }),
      ),
      Schema.Null,
    ]),
    revision: Schema.String,
    overlay: Schema.Record(Schema.String, Schema.Union([Schema.String, Schema.Null])),
    assetDigest: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]{64}$",
        }),
      ),
    ),
    assetChanges: Schema.Array(
      Schema.Struct({
        path: Schema.String,
        status: Schema.Union([
          Schema.Literal("added"),
          Schema.Literal("modified"),
          Schema.Literal("deleted"),
        ]),
      }),
    ),
    conflicts: Schema.Array(
      Schema.Struct({
        path: Schema.String.annotate({
          description:
            "A relative path of 1–1024 characters with no backslash, . or .., or .git segments.",
        })
          .check(
            Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
          )
          .check(
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
          )
          .check(
            Schema.isBetweenLength(1, 1024).annotate({
              expected: "a value with a length between 1 and 1024",
            }),
          ),
        base: Schema.Union([Schema.String, Schema.Null]),
        draft: Schema.Union([Schema.String, Schema.Null]),
        main: Schema.Union([Schema.String, Schema.Null]),
      }),
    ),
    provenance: Schema.Struct({
      references: Schema.Array(
        Schema.Struct({
          kind: Schema.String,
          digest: Schema.String,
          locator: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
    mounts: Schema.Array(
      Schema.Union([
        Schema.Struct({
          kind: Schema.Literal("project"),
          root: Schema.Literal("/project"),
          access: Schema.Literal("read-write"),
        }),
        Schema.Struct({
          root: Schema.String.annotate({
            description:
              "An absolute path under a workspace mount root, at most 2048 characters, with no . or .., or .git segments.",
          })
            .check(
              Schema.isMaxCodePoints(2048).annotate({
                expected: "a string with at most 2048 code points",
              }),
            )
            .check(
              Schema.isMaxLength(2048).annotate({
                expected: "a value with a length of at most 2048",
              }),
            ),
          digest: Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-f0-9]{64}$",
            }),
          ),
          fileCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
            .check(
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            )
            .check(
              Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                expected: "a value less than or equal to 9007199254740991",
              }),
            ),
          byteSize: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
            .check(
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            )
            .check(
              Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                expected: "a value less than or equal to 9007199254740991",
              }),
            ),
          kind: Schema.Literal("started-from"),
          access: Schema.Literal("read-only"),
          templateId: Schema.String.check(
            Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
          )
            .check(
              Schema.isMaxCodePoints(128).annotate({
                expected: "a string with at most 128 code points",
              }),
            )
            .check(
              Schema.isMaxLength(128).annotate({
                expected: "a value with a length of at most 128",
              }),
            ),
          slug: Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-z0-9]+(?:-[a-z0-9]+)*$",
            }),
          ),
          name: Schema.String.check(
            Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
          )
            .check(
              Schema.isMaxCodePoints(256).annotate({
                expected: "a string with at most 256 code points",
              }),
            )
            .check(
              Schema.isMaxLength(256).annotate({
                expected: "a value with a length of at most 256",
              }),
            ),
        }),
        Schema.Struct({
          root: Schema.String.annotate({
            description:
              "An absolute path under a workspace mount root, at most 2048 characters, with no . or .., or .git segments.",
          })
            .check(
              Schema.isMaxCodePoints(2048).annotate({
                expected: "a string with at most 2048 code points",
              }),
            )
            .check(
              Schema.isMaxLength(2048).annotate({
                expected: "a value with a length of at most 2048",
              }),
            ),
          digest: Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-f0-9]{64}$",
            }),
          ),
          fileCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
            .check(
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            )
            .check(
              Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                expected: "a value less than or equal to 9007199254740991",
              }),
            ),
          byteSize: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
            .check(
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            )
            .check(
              Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                expected: "a value less than or equal to 9007199254740991",
              }),
            ),
          kind: Schema.Literal("resource"),
          access: Schema.Literal("read-only"),
          resourceId: Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9._-]{1,128}$", "u")).annotate({
              expected: "a string matching the RegExp ^[A-Za-z0-9._-]{1,128}$",
            }),
          ),
          name: Schema.String.check(
            Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
          )
            .check(
              Schema.isMaxCodePoints(256).annotate({
                expected: "a string with at most 256 code points",
              }),
            )
            .check(
              Schema.isMaxLength(256).annotate({
                expected: "a value with a length of at most 256",
              }),
            ),
        }),
        Schema.Struct({
          root: Schema.String.annotate({
            description:
              "An absolute path under a workspace mount root, at most 2048 characters, with no . or .., or .git segments.",
          })
            .check(
              Schema.isMaxCodePoints(2048).annotate({
                expected: "a string with at most 2048 code points",
              }),
            )
            .check(
              Schema.isMaxLength(2048).annotate({
                expected: "a value with a length of at most 2048",
              }),
            ),
          digest: Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-f0-9]{64}$",
            }),
          ),
          fileCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
            .check(
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            )
            .check(
              Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                expected: "a value less than or equal to 9007199254740991",
              }),
            ),
          byteSize: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
            .check(
              Schema.isGreaterThanOrEqualTo(1).annotate({
                expected: "a value greater than or equal to 1",
              }),
            )
            .check(
              Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                expected: "a value less than or equal to 9007199254740991",
              }),
            ),
          kind: Schema.Literal("library-template"),
          access: Schema.Literal("read-only"),
          templateId: Schema.String.check(
            Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
          )
            .check(
              Schema.isMaxCodePoints(128).annotate({
                expected: "a string with at most 128 code points",
              }),
            )
            .check(
              Schema.isMaxLength(128).annotate({
                expected: "a value with a length of at most 128",
              }),
            ),
          slug: Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-z0-9]+(?:-[a-z0-9]+)*$",
            }),
          ),
          name: Schema.String.check(
            Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
          )
            .check(
              Schema.isMaxCodePoints(256).annotate({
                expected: "a string with at most 256 code points",
              }),
            )
            .check(
              Schema.isMaxLength(256).annotate({
                expected: "a value with a length of at most 256",
              }),
            ),
        }),
      ]),
    ),
    libraryManifestDigest: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{64}$",
      }),
    ),
    createdAt: Schema.String,
    updatedAt: Schema.String,
    createdBy: Schema.Struct({
      userId: UserId,
      via: Schema.Union([Schema.Literal("api"), Schema.Literal("mcp"), Schema.Literal("agent")]),
    }),
    updatedBy: Schema.Struct({
      userId: UserId,
      via: Schema.Union([Schema.Literal("api"), Schema.Literal("mcp"), Schema.Literal("agent")]),
    }),
  }))();
export type TemplatesRemoveWorkspaceResource400 = MalformedRequestError;
export const TemplatesRemoveWorkspaceResource400 = MalformedRequestError;
export type TemplatesRemoveWorkspaceResource401 = UnauthorizedError;
export const TemplatesRemoveWorkspaceResource401 = UnauthorizedError;
export type TemplatesRemoveWorkspaceResource403 = ForbiddenError;
export const TemplatesRemoveWorkspaceResource403 = ForbiddenError;
export type TemplatesRemoveWorkspaceResource404 = ResourceNotFoundError;
export const TemplatesRemoveWorkspaceResource404 = ResourceNotFoundError;
export type TemplatesRemoveWorkspaceResource409 = ConflictError | TemplateInUseError;
export const TemplatesRemoveWorkspaceResource409 = /* @__PURE__ */ (() =>
  Schema.Union([ConflictError, TemplateInUseError]))();
export type TemplatesRemoveWorkspaceResource422 = TemplateSourceError | ValidationError;
export const TemplatesRemoveWorkspaceResource422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesRemoveWorkspaceResource500 = InternalError;
export const TemplatesRemoveWorkspaceResource500 = InternalError;
export type TemplatesRemoveWorkspaceResource503 = ServiceUnavailableError;
export const TemplatesRemoveWorkspaceResource503 = ServiceUnavailableError;
export type TemplatesRemoveWorkspaceResource504 = GatewayTimeoutError;
export const TemplatesRemoveWorkspaceResource504 = GatewayTimeoutError;
export type TemplatesRestoreWorkspacePathParams = { readonly id: TemplateId };
export const TemplatesRestoreWorkspacePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId }))();
export type TemplatesRestoreWorkspaceHeaders = { readonly "idempotency-key": string };
export const TemplatesRestoreWorkspaceHeaders = /* @__PURE__ */ (() =>
  Schema.Struct({
    "idempotency-key": Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({ expected: "a string with at most 255 code points" }),
      )
      .check(
        Schema.isMaxLength(255).annotate({ expected: "a value with a length of at most 255" }),
      ),
  }))();
export type TemplatesRestoreWorkspaceRequestJson = {
  readonly expectedRevision: string;
  readonly commit: string;
};
export const TemplatesRestoreWorkspaceRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    expectedRevision: Schema.String,
    commit: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
  }))();
export type TemplatesRestoreWorkspace200 = {
  readonly view: {
    readonly workspace: {
      readonly projectId: TemplateProjectId;
      readonly organizationId: OrganizationId | null;
      readonly ownerEpoch: number;
      readonly repositoryName: string;
      readonly defaultBranch: string;
      readonly baseCommit: string;
      readonly remoteHead: string;
      readonly pendingRemoteHead: string | null;
      readonly revision: string;
      readonly overlay: { readonly [x: string]: string | null };
      readonly assetDigest?: string;
      readonly assetChanges: globalThis.ReadonlyArray<{
        readonly path: string;
        readonly status: "added" | "modified" | "deleted";
      }>;
      readonly conflicts: globalThis.ReadonlyArray<{
        readonly path: string;
        readonly base: string | null;
        readonly draft: string | null;
        readonly main: string | null;
      }>;
      readonly provenance: {
        readonly references: globalThis.ReadonlyArray<{
          readonly kind: string;
          readonly digest: string;
          readonly locator?: string;
        }>;
      };
      readonly mounts: globalThis.ReadonlyArray<
        | { readonly kind: "project"; readonly root: "/project"; readonly access: "read-write" }
        | {
            readonly root: string;
            readonly digest: string;
            readonly fileCount: number;
            readonly byteSize: number;
            readonly kind: "started-from";
            readonly access: "read-only";
            readonly templateId: string;
            readonly slug: string;
            readonly name: string;
          }
        | {
            readonly root: string;
            readonly digest: string;
            readonly fileCount: number;
            readonly byteSize: number;
            readonly kind: "resource";
            readonly access: "read-only";
            readonly resourceId: string;
            readonly name: string;
          }
        | {
            readonly root: string;
            readonly digest: string;
            readonly fileCount: number;
            readonly byteSize: number;
            readonly kind: "library-template";
            readonly access: "read-only";
            readonly templateId: string;
            readonly slug: string;
            readonly name: string;
          }
      >;
      readonly libraryManifestDigest: string;
      readonly createdAt: string;
      readonly updatedAt: string;
      readonly createdBy: { readonly userId: UserId; readonly via: "api" | "mcp" | "agent" };
      readonly updatedBy: { readonly userId: UserId; readonly via: "api" | "mcp" | "agent" };
    };
    readonly files: { readonly [x: string]: string };
  };
  readonly source: { readonly digest: string; readonly content: string };
};
export const TemplatesRestoreWorkspace200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    view: Schema.Struct({
      workspace: Schema.Struct({
        projectId: TemplateProjectId,
        organizationId: Schema.Union([OrganizationId, Schema.Null]),
        ownerEpoch: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
        repositoryName: Schema.String.check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$",
          }),
        ),
        defaultBranch: Schema.String.check(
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
        baseCommit: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{40}$",
          }),
        ),
        remoteHead: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{40}$",
          }),
        ),
        pendingRemoteHead: Schema.Union([
          Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-f0-9]{40}$",
            }),
          ),
          Schema.Null,
        ]),
        revision: Schema.String,
        overlay: Schema.Record(Schema.String, Schema.Union([Schema.String, Schema.Null])),
        assetDigest: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-f0-9]{64}$",
            }),
          ),
        ),
        assetChanges: Schema.Array(
          Schema.Struct({
            path: Schema.String,
            status: Schema.Union([
              Schema.Literal("added"),
              Schema.Literal("modified"),
              Schema.Literal("deleted"),
            ]),
          }),
        ),
        conflicts: Schema.Array(
          Schema.Struct({
            path: Schema.String.annotate({
              description:
                "A relative path of 1–1024 characters with no backslash, . or .., or .git segments.",
            })
              .check(
                Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
              )
              .check(
                Schema.isMaxCodePoints(1024).annotate({
                  expected: "a string with at most 1024 code points",
                }),
              )
              .check(
                Schema.isBetweenLength(1, 1024).annotate({
                  expected: "a value with a length between 1 and 1024",
                }),
              ),
            base: Schema.Union([Schema.String, Schema.Null]),
            draft: Schema.Union([Schema.String, Schema.Null]),
            main: Schema.Union([Schema.String, Schema.Null]),
          }),
        ),
        provenance: Schema.Struct({
          references: Schema.Array(
            Schema.Struct({
              kind: Schema.String,
              digest: Schema.String,
              locator: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
        mounts: Schema.Array(
          Schema.Union([
            Schema.Struct({
              kind: Schema.Literal("project"),
              root: Schema.Literal("/project"),
              access: Schema.Literal("read-write"),
            }),
            Schema.Struct({
              root: Schema.String.annotate({
                description:
                  "An absolute path under a workspace mount root, at most 2048 characters, with no . or .., or .git segments.",
              })
                .check(
                  Schema.isMaxCodePoints(2048).annotate({
                    expected: "a string with at most 2048 code points",
                  }),
                )
                .check(
                  Schema.isMaxLength(2048).annotate({
                    expected: "a value with a length of at most 2048",
                  }),
                ),
              digest: Schema.String.check(
                Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
                  expected: "a string matching the RegExp ^[a-f0-9]{64}$",
                }),
              ),
              fileCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
                .check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                )
                .check(
                  Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                    expected: "a value less than or equal to 9007199254740991",
                  }),
                ),
              byteSize: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
                .check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                )
                .check(
                  Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                    expected: "a value less than or equal to 9007199254740991",
                  }),
                ),
              kind: Schema.Literal("started-from"),
              access: Schema.Literal("read-only"),
              templateId: Schema.String.check(
                Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
              )
                .check(
                  Schema.isMaxCodePoints(128).annotate({
                    expected: "a string with at most 128 code points",
                  }),
                )
                .check(
                  Schema.isMaxLength(128).annotate({
                    expected: "a value with a length of at most 128",
                  }),
                ),
              slug: Schema.String.check(
                Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$", "u")).annotate(
                  { expected: "a string matching the RegExp ^[a-z0-9]+(?:-[a-z0-9]+)*$" },
                ),
              ),
              name: Schema.String.check(
                Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
              )
                .check(
                  Schema.isMaxCodePoints(256).annotate({
                    expected: "a string with at most 256 code points",
                  }),
                )
                .check(
                  Schema.isMaxLength(256).annotate({
                    expected: "a value with a length of at most 256",
                  }),
                ),
            }),
            Schema.Struct({
              root: Schema.String.annotate({
                description:
                  "An absolute path under a workspace mount root, at most 2048 characters, with no . or .., or .git segments.",
              })
                .check(
                  Schema.isMaxCodePoints(2048).annotate({
                    expected: "a string with at most 2048 code points",
                  }),
                )
                .check(
                  Schema.isMaxLength(2048).annotate({
                    expected: "a value with a length of at most 2048",
                  }),
                ),
              digest: Schema.String.check(
                Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
                  expected: "a string matching the RegExp ^[a-f0-9]{64}$",
                }),
              ),
              fileCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
                .check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                )
                .check(
                  Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                    expected: "a value less than or equal to 9007199254740991",
                  }),
                ),
              byteSize: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
                .check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                )
                .check(
                  Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                    expected: "a value less than or equal to 9007199254740991",
                  }),
                ),
              kind: Schema.Literal("resource"),
              access: Schema.Literal("read-only"),
              resourceId: Schema.String.check(
                Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9._-]{1,128}$", "u")).annotate({
                  expected: "a string matching the RegExp ^[A-Za-z0-9._-]{1,128}$",
                }),
              ),
              name: Schema.String.check(
                Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
              )
                .check(
                  Schema.isMaxCodePoints(256).annotate({
                    expected: "a string with at most 256 code points",
                  }),
                )
                .check(
                  Schema.isMaxLength(256).annotate({
                    expected: "a value with a length of at most 256",
                  }),
                ),
            }),
            Schema.Struct({
              root: Schema.String.annotate({
                description:
                  "An absolute path under a workspace mount root, at most 2048 characters, with no . or .., or .git segments.",
              })
                .check(
                  Schema.isMaxCodePoints(2048).annotate({
                    expected: "a string with at most 2048 code points",
                  }),
                )
                .check(
                  Schema.isMaxLength(2048).annotate({
                    expected: "a value with a length of at most 2048",
                  }),
                ),
              digest: Schema.String.check(
                Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
                  expected: "a string matching the RegExp ^[a-f0-9]{64}$",
                }),
              ),
              fileCount: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
                .check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                )
                .check(
                  Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                    expected: "a value less than or equal to 9007199254740991",
                  }),
                ),
              byteSize: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
                .check(
                  Schema.isGreaterThanOrEqualTo(1).annotate({
                    expected: "a value greater than or equal to 1",
                  }),
                )
                .check(
                  Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                    expected: "a value less than or equal to 9007199254740991",
                  }),
                ),
              kind: Schema.Literal("library-template"),
              access: Schema.Literal("read-only"),
              templateId: Schema.String.check(
                Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
              )
                .check(
                  Schema.isMaxCodePoints(128).annotate({
                    expected: "a string with at most 128 code points",
                  }),
                )
                .check(
                  Schema.isMaxLength(128).annotate({
                    expected: "a value with a length of at most 128",
                  }),
                ),
              slug: Schema.String.check(
                Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$", "u")).annotate(
                  { expected: "a string matching the RegExp ^[a-z0-9]+(?:-[a-z0-9]+)*$" },
                ),
              ),
              name: Schema.String.check(
                Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
              )
                .check(
                  Schema.isMaxCodePoints(256).annotate({
                    expected: "a string with at most 256 code points",
                  }),
                )
                .check(
                  Schema.isMaxLength(256).annotate({
                    expected: "a value with a length of at most 256",
                  }),
                ),
            }),
          ]),
        ),
        libraryManifestDigest: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{64}$",
          }),
        ),
        createdAt: Schema.String,
        updatedAt: Schema.String,
        createdBy: Schema.Struct({
          userId: UserId,
          via: Schema.Union([
            Schema.Literal("api"),
            Schema.Literal("mcp"),
            Schema.Literal("agent"),
          ]),
        }),
        updatedBy: Schema.Struct({
          userId: UserId,
          via: Schema.Union([
            Schema.Literal("api"),
            Schema.Literal("mcp"),
            Schema.Literal("agent"),
          ]),
        }),
      }),
      files: Schema.Record(Schema.String, Schema.String),
    }),
    source: Schema.Struct({
      digest: Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
          expected: "a string matching the RegExp ^[a-f0-9]{64}$",
        }),
      ),
      content: Schema.String.check(
        Schema.isMaxCodePoints(2097152).annotate({
          expected: "a string with at most 2097152 code points",
        }),
      ).check(
        Schema.isMaxLength(2097152).annotate({
          expected: "a value with a length of at most 2097152",
        }),
      ),
    }),
  }))();
export type TemplatesRestoreWorkspace400 = MalformedRequestError;
export const TemplatesRestoreWorkspace400 = MalformedRequestError;
export type TemplatesRestoreWorkspace401 = UnauthorizedError;
export const TemplatesRestoreWorkspace401 = UnauthorizedError;
export type TemplatesRestoreWorkspace403 = ForbiddenError;
export const TemplatesRestoreWorkspace403 = ForbiddenError;
export type TemplatesRestoreWorkspace404 = ResourceNotFoundError;
export const TemplatesRestoreWorkspace404 = ResourceNotFoundError;
export type TemplatesRestoreWorkspace409 = ConflictError | TemplateInUseError;
export const TemplatesRestoreWorkspace409 = /* @__PURE__ */ (() =>
  Schema.Union([ConflictError, TemplateInUseError]))();
export type TemplatesRestoreWorkspace422 = TemplateSourceError | ValidationError;
export const TemplatesRestoreWorkspace422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesRestoreWorkspace500 = InternalError;
export const TemplatesRestoreWorkspace500 = InternalError;
export type TemplatesRestoreWorkspace503 = ServiceUnavailableError;
export const TemplatesRestoreWorkspace503 = ServiceUnavailableError;
export type TemplatesRestoreWorkspace504 = GatewayTimeoutError;
export const TemplatesRestoreWorkspace504 = GatewayTimeoutError;
export type TemplatesSaveWorkspacePathParams = { readonly id: TemplateId };
export const TemplatesSaveWorkspacePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateId }))();
export type TemplatesSaveWorkspaceHeaders = { readonly "idempotency-key": string };
export const TemplatesSaveWorkspaceHeaders = /* @__PURE__ */ (() =>
  Schema.Struct({
    "idempotency-key": Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({ expected: "a string with at most 255 code points" }),
      )
      .check(
        Schema.isMaxLength(255).annotate({ expected: "a value with a length of at most 255" }),
      ),
  }))();
export type TemplatesSaveWorkspaceRequestJson = {
  readonly expectedRevision: string;
  readonly expectedHead: string;
  readonly message: string;
};
export const TemplatesSaveWorkspaceRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    expectedRevision: Schema.String,
    expectedHead: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
    message: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({ expected: "a string with at most 512 code points" }),
      )
      .check(
        Schema.isMaxLength(512).annotate({ expected: "a value with a length of at most 512" }),
      ),
  }))();
export type TemplatesSaveWorkspace200 = {
  readonly commit: string;
  readonly parentCommit: string;
  readonly tree: string;
  readonly revision: string;
  readonly changedPaths: globalThis.ReadonlyArray<string>;
  readonly sourceDigest: string;
  readonly buildDigest: string;
  readonly warnings: globalThis.ReadonlyArray<{
    readonly code: string;
    readonly severity: "error" | "warning" | "info";
    readonly message: string;
    readonly origins: globalThis.ReadonlyArray<{
      readonly fileName: string;
      readonly lineNumber: number;
      readonly columnNumber: number;
    }>;
    readonly clients?: globalThis.ReadonlyArray<string> | null;
    readonly notes?: string | null;
    readonly provenance?: string | null;
    readonly fixtures?: globalThis.ReadonlyArray<string> | null;
    readonly occurrences?: globalThis.ReadonlyArray<
      globalThis.ReadonlyArray<{
        readonly fileName: string;
        readonly lineNumber: number;
        readonly columnNumber: number;
      }>
    > | null;
    readonly compatibility?: {
      readonly assessment: "risk" | "degradation" | "unverified" | "not-applicable";
      readonly title: string;
    } | null;
    readonly path?: string | null;
    readonly fix?: string | null;
    readonly span?: { readonly start: number; readonly end: number } | null;
    readonly upgrade?: string | null;
  }>;
  readonly incompatibilities: globalThis.ReadonlyArray<{
    readonly code: string;
    readonly severity: "error" | "warning" | "info";
    readonly message: string;
    readonly origins: globalThis.ReadonlyArray<{
      readonly fileName: string;
      readonly lineNumber: number;
      readonly columnNumber: number;
    }>;
    readonly clients?: globalThis.ReadonlyArray<string> | null;
    readonly notes?: string | null;
    readonly provenance?: string | null;
    readonly fixtures?: globalThis.ReadonlyArray<string> | null;
    readonly occurrences?: globalThis.ReadonlyArray<
      globalThis.ReadonlyArray<{
        readonly fileName: string;
        readonly lineNumber: number;
        readonly columnNumber: number;
      }>
    > | null;
    readonly compatibility?: {
      readonly assessment: "risk" | "degradation" | "unverified" | "not-applicable";
      readonly title: string;
    } | null;
  }>;
};
export const TemplatesSaveWorkspace200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    commit: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
    parentCommit: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
    tree: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
    revision: Schema.String,
    changedPaths: Schema.Array(
      Schema.String.annotate({
        description:
          "A relative path of 1–1024 characters with no backslash, . or .., or .git segments.",
      })
        .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isBetweenLength(1, 1024).annotate({
            expected: "a value with a length between 1 and 1024",
          }),
        ),
    ),
    sourceDigest: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{64}$",
      }),
    ),
    buildDigest: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{64}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{64}$",
      }),
    ),
    warnings: Schema.Array(
      Schema.Struct({
        code: Schema.String,
        severity: Schema.Union([
          Schema.Literal("error"),
          Schema.Literal("warning"),
          Schema.Literal("info"),
        ]),
        message: Schema.String,
        origins: Schema.Array(
          Schema.Struct({
            fileName: Schema.String,
            lineNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            columnNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
          }),
        ),
        clients: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
        notes: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        provenance: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        fixtures: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
        occurrences: Schema.optionalKey(
          Schema.Union([
            Schema.Array(
              Schema.Array(
                Schema.Struct({
                  fileName: Schema.String,
                  lineNumber: Schema.Finite.check(
                    Schema.isInt().annotate({ expected: "an integer" }),
                  )
                    .check(
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    )
                    .check(
                      Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                        expected: "a value less than or equal to 9007199254740991",
                      }),
                    ),
                  columnNumber: Schema.Finite.check(
                    Schema.isInt().annotate({ expected: "an integer" }),
                  )
                    .check(
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    )
                    .check(
                      Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                        expected: "a value less than or equal to 9007199254740991",
                      }),
                    ),
                }),
              ),
            ),
            Schema.Null,
          ]),
        ),
        compatibility: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              assessment: Schema.Union([
                Schema.Literal("risk"),
                Schema.Literal("degradation"),
                Schema.Literal("unverified"),
                Schema.Literal("not-applicable"),
              ]),
              title: Schema.String,
            }),
            Schema.Null,
          ]),
        ),
        path: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        fix: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        span: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              start: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
              end: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
            Schema.Null,
          ]),
        ),
        upgrade: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
    ),
    incompatibilities: Schema.Array(
      Schema.Struct({
        code: Schema.String,
        severity: Schema.Union([
          Schema.Literal("error"),
          Schema.Literal("warning"),
          Schema.Literal("info"),
        ]),
        message: Schema.String,
        origins: Schema.Array(
          Schema.Struct({
            fileName: Schema.String,
            lineNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
            columnNumber: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
              .check(
                Schema.isGreaterThanOrEqualTo(1).annotate({
                  expected: "a value greater than or equal to 1",
                }),
              )
              .check(
                Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                  expected: "a value less than or equal to 9007199254740991",
                }),
              ),
          }),
        ),
        clients: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
        notes: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        provenance: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        fixtures: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
        occurrences: Schema.optionalKey(
          Schema.Union([
            Schema.Array(
              Schema.Array(
                Schema.Struct({
                  fileName: Schema.String,
                  lineNumber: Schema.Finite.check(
                    Schema.isInt().annotate({ expected: "an integer" }),
                  )
                    .check(
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    )
                    .check(
                      Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                        expected: "a value less than or equal to 9007199254740991",
                      }),
                    ),
                  columnNumber: Schema.Finite.check(
                    Schema.isInt().annotate({ expected: "an integer" }),
                  )
                    .check(
                      Schema.isGreaterThanOrEqualTo(1).annotate({
                        expected: "a value greater than or equal to 1",
                      }),
                    )
                    .check(
                      Schema.isLessThanOrEqualTo(9007199254740991).annotate({
                        expected: "a value less than or equal to 9007199254740991",
                      }),
                    ),
                }),
              ),
            ),
            Schema.Null,
          ]),
        ),
        compatibility: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              assessment: Schema.Union([
                Schema.Literal("risk"),
                Schema.Literal("degradation"),
                Schema.Literal("unverified"),
                Schema.Literal("not-applicable"),
              ]),
              title: Schema.String,
            }),
            Schema.Null,
          ]),
        ),
      }),
    ),
  }))();
export type TemplatesSaveWorkspace400 = MalformedRequestError;
export const TemplatesSaveWorkspace400 = MalformedRequestError;
export type TemplatesSaveWorkspace401 = UnauthorizedError;
export const TemplatesSaveWorkspace401 = UnauthorizedError;
export type TemplatesSaveWorkspace403 = ForbiddenError;
export const TemplatesSaveWorkspace403 = ForbiddenError;
export type TemplatesSaveWorkspace404 = ResourceNotFoundError;
export const TemplatesSaveWorkspace404 = ResourceNotFoundError;
export type TemplatesSaveWorkspace409 = ConflictError | TemplateInUseError;
export const TemplatesSaveWorkspace409 = /* @__PURE__ */ (() =>
  Schema.Union([ConflictError, TemplateInUseError]))();
export type TemplatesSaveWorkspace422 = TemplateSourceError | ValidationError;
export const TemplatesSaveWorkspace422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesSaveWorkspace500 = InternalError;
export const TemplatesSaveWorkspace500 = InternalError;
export type TemplatesSaveWorkspace503 = ServiceUnavailableError;
export const TemplatesSaveWorkspace503 = ServiceUnavailableError;
export type TemplatesSaveWorkspace504 = GatewayTimeoutError;
export const TemplatesSaveWorkspace504 = GatewayTimeoutError;
export type TemplatesListFamiliesQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
  readonly namespaceId?: NamespaceId;
};
export const TemplatesListFamiliesQuery = /* @__PURE__ */ (() =>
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
    namespaceId: Schema.optionalKey(
      Schema.Union([NamespaceId]).annotate({
        description:
          "Only this namespace's families. A namespace-scoped key always lists its own namespace's.",
      }),
    ),
  }))();
export type TemplatesListFamilies200 = TemplateFamilyPage;
export const TemplatesListFamilies200 = TemplateFamilyPage;
export type TemplatesListFamilies400 = MalformedRequestError;
export const TemplatesListFamilies400 = MalformedRequestError;
export type TemplatesListFamilies401 = UnauthorizedError;
export const TemplatesListFamilies401 = UnauthorizedError;
export type TemplatesListFamilies403 = ForbiddenError;
export const TemplatesListFamilies403 = ForbiddenError;
export type TemplatesListFamilies422 = ValidationError;
export const TemplatesListFamilies422 = ValidationError;
export type TemplatesListFamilies500 = InternalError;
export const TemplatesListFamilies500 = InternalError;
export type TemplatesListFamilies504 = GatewayTimeoutError;
export const TemplatesListFamilies504 = GatewayTimeoutError;
export type TemplatesCreateFamilyRequestJson = {
  readonly name: string;
  readonly namespaceId?: NamespaceId | null;
};
export const TemplatesCreateFamilyRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    ),
    namespaceId: Schema.optionalKey(
      Schema.Union([NamespaceId, Schema.Null]).annotate({
        description:
          "The namespace the family belongs to; every member it gains must be in it. Omit for organization level. A namespace-scoped key always creates in its own namespace.",
      }),
    ),
  }))();
export type TemplatesCreateFamily201 = TemplateFamily;
export const TemplatesCreateFamily201 = TemplateFamily;
export type TemplatesCreateFamily400 = MalformedRequestError;
export const TemplatesCreateFamily400 = MalformedRequestError;
export type TemplatesCreateFamily401 = UnauthorizedError;
export const TemplatesCreateFamily401 = UnauthorizedError;
export type TemplatesCreateFamily403 = ForbiddenError;
export const TemplatesCreateFamily403 = ForbiddenError;
export type TemplatesCreateFamily404 = ResourceNotFoundError;
export const TemplatesCreateFamily404 = ResourceNotFoundError;
export type TemplatesCreateFamily422 = ValidationError;
export const TemplatesCreateFamily422 = ValidationError;
export type TemplatesCreateFamily500 = InternalError;
export const TemplatesCreateFamily500 = InternalError;
export type TemplatesCreateFamily504 = GatewayTimeoutError;
export const TemplatesCreateFamily504 = GatewayTimeoutError;
export type TemplatesGetFamilyPathParams = { readonly id: TemplateFamilyId };
export const TemplatesGetFamilyPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateFamilyId }))();
export type TemplatesGetFamily200 = TemplateFamily;
export const TemplatesGetFamily200 = TemplateFamily;
export type TemplatesGetFamily400 = MalformedRequestError;
export const TemplatesGetFamily400 = MalformedRequestError;
export type TemplatesGetFamily401 = UnauthorizedError;
export const TemplatesGetFamily401 = UnauthorizedError;
export type TemplatesGetFamily403 = ForbiddenError;
export const TemplatesGetFamily403 = ForbiddenError;
export type TemplatesGetFamily404 = ResourceNotFoundError;
export const TemplatesGetFamily404 = ResourceNotFoundError;
export type TemplatesGetFamily422 = ValidationError;
export const TemplatesGetFamily422 = ValidationError;
export type TemplatesGetFamily500 = InternalError;
export const TemplatesGetFamily500 = InternalError;
export type TemplatesGetFamily504 = GatewayTimeoutError;
export const TemplatesGetFamily504 = GatewayTimeoutError;
export type TemplatesDeleteFamilyPathParams = { readonly id: TemplateFamilyId };
export const TemplatesDeleteFamilyPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateFamilyId }))();
export type TemplatesDeleteFamily200 = SuccessResponse;
export const TemplatesDeleteFamily200 = SuccessResponse;
export type TemplatesDeleteFamily400 = MalformedRequestError;
export const TemplatesDeleteFamily400 = MalformedRequestError;
export type TemplatesDeleteFamily401 = UnauthorizedError;
export const TemplatesDeleteFamily401 = UnauthorizedError;
export type TemplatesDeleteFamily403 = ForbiddenError;
export const TemplatesDeleteFamily403 = ForbiddenError;
export type TemplatesDeleteFamily404 = ResourceNotFoundError;
export const TemplatesDeleteFamily404 = ResourceNotFoundError;
export type TemplatesDeleteFamily409 = ConflictError;
export const TemplatesDeleteFamily409 = ConflictError;
export type TemplatesDeleteFamily422 = ValidationError;
export const TemplatesDeleteFamily422 = ValidationError;
export type TemplatesDeleteFamily500 = InternalError;
export const TemplatesDeleteFamily500 = InternalError;
export type TemplatesDeleteFamily504 = GatewayTimeoutError;
export const TemplatesDeleteFamily504 = GatewayTimeoutError;
export type TemplatesRenameFamilyPathParams = { readonly id: TemplateFamilyId };
export const TemplatesRenameFamilyPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateFamilyId }))();
export type TemplatesRenameFamilyRequestJson = { readonly name: string };
export const TemplatesRenameFamilyRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    ),
  }))();
export type TemplatesRenameFamily200 = TemplateFamily;
export const TemplatesRenameFamily200 = TemplateFamily;
export type TemplatesRenameFamily400 = MalformedRequestError;
export const TemplatesRenameFamily400 = MalformedRequestError;
export type TemplatesRenameFamily401 = UnauthorizedError;
export const TemplatesRenameFamily401 = UnauthorizedError;
export type TemplatesRenameFamily403 = ForbiddenError;
export const TemplatesRenameFamily403 = ForbiddenError;
export type TemplatesRenameFamily404 = ResourceNotFoundError;
export const TemplatesRenameFamily404 = ResourceNotFoundError;
export type TemplatesRenameFamily422 = ValidationError;
export const TemplatesRenameFamily422 = ValidationError;
export type TemplatesRenameFamily500 = InternalError;
export const TemplatesRenameFamily500 = InternalError;
export type TemplatesRenameFamily504 = GatewayTimeoutError;
export const TemplatesRenameFamily504 = GatewayTimeoutError;
export type TemplatesAttachFamilyMemberPathParams = {
  readonly id: TemplateFamilyId;
  readonly templateId: TemplateId;
};
export const TemplatesAttachFamilyMemberPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateFamilyId, templateId: TemplateId }))();
export type TemplatesAttachFamilyMember200 = TemplateFamily;
export const TemplatesAttachFamilyMember200 = TemplateFamily;
export type TemplatesAttachFamilyMember400 = MalformedRequestError;
export const TemplatesAttachFamilyMember400 = MalformedRequestError;
export type TemplatesAttachFamilyMember401 = UnauthorizedError;
export const TemplatesAttachFamilyMember401 = UnauthorizedError;
export type TemplatesAttachFamilyMember403 = ForbiddenError;
export const TemplatesAttachFamilyMember403 = ForbiddenError;
export type TemplatesAttachFamilyMember404 = ResourceNotFoundError;
export const TemplatesAttachFamilyMember404 = ResourceNotFoundError;
export type TemplatesAttachFamilyMember409 = ConflictError;
export const TemplatesAttachFamilyMember409 = ConflictError;
export type TemplatesAttachFamilyMember422 = ValidationError;
export const TemplatesAttachFamilyMember422 = ValidationError;
export type TemplatesAttachFamilyMember500 = InternalError;
export const TemplatesAttachFamilyMember500 = InternalError;
export type TemplatesAttachFamilyMember504 = GatewayTimeoutError;
export const TemplatesAttachFamilyMember504 = GatewayTimeoutError;
export type TemplatesDetachFamilyMemberPathParams = {
  readonly id: TemplateFamilyId;
  readonly templateId: TemplateId;
};
export const TemplatesDetachFamilyMemberPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateFamilyId, templateId: TemplateId }))();
export type TemplatesDetachFamilyMember200 = TemplateFamily;
export const TemplatesDetachFamilyMember200 = TemplateFamily;
export type TemplatesDetachFamilyMember400 = MalformedRequestError;
export const TemplatesDetachFamilyMember400 = MalformedRequestError;
export type TemplatesDetachFamilyMember401 = UnauthorizedError;
export const TemplatesDetachFamilyMember401 = UnauthorizedError;
export type TemplatesDetachFamilyMember403 = ForbiddenError;
export const TemplatesDetachFamilyMember403 = ForbiddenError;
export type TemplatesDetachFamilyMember404 = ResourceNotFoundError;
export const TemplatesDetachFamilyMember404 = ResourceNotFoundError;
export type TemplatesDetachFamilyMember409 = ConflictError;
export const TemplatesDetachFamilyMember409 = ConflictError;
export type TemplatesDetachFamilyMember422 = ValidationError;
export const TemplatesDetachFamilyMember422 = ValidationError;
export type TemplatesDetachFamilyMember500 = InternalError;
export const TemplatesDetachFamilyMember500 = InternalError;
export type TemplatesDetachFamilyMember504 = GatewayTimeoutError;
export const TemplatesDetachFamilyMember504 = GatewayTimeoutError;
export type TemplatesCreateFamilyFromTemplatePathParams = { readonly templateId: TemplateId };
export const TemplatesCreateFamilyFromTemplatePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ templateId: TemplateId }))();
export type TemplatesCreateFamilyFromTemplateRequestJson = { readonly name: string };
export const TemplatesCreateFamilyFromTemplateRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    ),
  }))();
export type TemplatesCreateFamilyFromTemplate201 = TemplateFamily;
export const TemplatesCreateFamilyFromTemplate201 = TemplateFamily;
export type TemplatesCreateFamilyFromTemplate400 = MalformedRequestError;
export const TemplatesCreateFamilyFromTemplate400 = MalformedRequestError;
export type TemplatesCreateFamilyFromTemplate401 = UnauthorizedError;
export const TemplatesCreateFamilyFromTemplate401 = UnauthorizedError;
export type TemplatesCreateFamilyFromTemplate403 = ForbiddenError;
export const TemplatesCreateFamilyFromTemplate403 = ForbiddenError;
export type TemplatesCreateFamilyFromTemplate404 = ResourceNotFoundError;
export const TemplatesCreateFamilyFromTemplate404 = ResourceNotFoundError;
export type TemplatesCreateFamilyFromTemplate409 = ConflictError;
export const TemplatesCreateFamilyFromTemplate409 = ConflictError;
export type TemplatesCreateFamilyFromTemplate422 = ValidationError;
export const TemplatesCreateFamilyFromTemplate422 = ValidationError;
export type TemplatesCreateFamilyFromTemplate500 = InternalError;
export const TemplatesCreateFamilyFromTemplate500 = InternalError;
export type TemplatesCreateFamilyFromTemplate504 = GatewayTimeoutError;
export const TemplatesCreateFamilyFromTemplate504 = GatewayTimeoutError;
export type TemplatesCreateFromBriefHeaders = { readonly "idempotency-key": string };
export const TemplatesCreateFromBriefHeaders = /* @__PURE__ */ (() =>
  Schema.Struct({
    "idempotency-key": Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({ expected: "a string with at most 255 code points" }),
      )
      .check(
        Schema.isMaxLength(255).annotate({ expected: "a value with a length of at most 255" }),
      ),
  }))();
export type TemplatesCreateFromBriefRequestJson = {
  readonly brief: string;
  readonly channel?: "email" | "whatsapp" | null;
  readonly name?: string | null;
  readonly galleryTemplateId?: string | null;
  readonly useBrand?: boolean | null;
  readonly namespaceId?: NamespaceId | null;
  readonly variantOf?: TemplateId | null;
};
export const TemplatesCreateFromBriefRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    brief: Schema.String.annotate({
      description:
        "What the message is for, as a person would ask for it: who sends it, to whom, and why. Naming a company's email (\"like the Vercel login email\") starts from Samva's recreation of it when the gallery has one.",
    })
      .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
      .check(
        Schema.isMaxCodePoints(4000).annotate({
          expected: "a string with at most 4000 code points",
        }),
      )
      .check(
        Schema.isMaxLength(4000).annotate({ expected: "a value with a length of at most 4000" }),
      ),
    channel: Schema.optionalKey(
      Schema.Union([
        Schema.Union([Schema.Literal("email"), Schema.Literal("whatsapp")]),
        Schema.Null,
      ]).annotate({
        description:
          "The channel to start a template for. Defaults to email. WhatsApp starts from Samva's WhatsApp starters.",
      }),
    ),
    name: Schema.optionalKey(
      Schema.Union([
        Schema.String.annotate({
          description: "The template's name. Defaults to the name of the design it starts from.",
        })
          .check(
            Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
          )
          .check(
            Schema.isMaxCodePoints(200).annotate({
              expected: "a string with at most 200 code points",
            }),
          )
          .check(
            Schema.isMaxLength(200).annotate({ expected: "a value with a length of at most 200" }),
          ),
        Schema.Null,
      ]),
    ),
    galleryTemplateId: Schema.optionalKey(
      Schema.Union([
        Schema.String.annotate({
          description:
            "Start from this gallery design instead of the first suggestion, for example another one the suggestions offered.",
        })
          .check(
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
    useBrand: Schema.optionalKey(
      Schema.Union([
        Schema.Boolean.annotate({
          description:
            "Whether the new project's `theme.css` imports the organization's default brand over the design's look. Defaults to false.",
        }),
        Schema.Null,
      ]),
    ),
    namespaceId: Schema.optionalKey(
      Schema.Union([NamespaceId, Schema.Null]).annotate({
        description:
          "The namespace the new template project belongs to. Omit for organization level. A namespace-scoped key always creates in its own namespace. With `variantOf`, omit it or name the source's namespace.",
      }),
    ),
    variantOf: Schema.optionalKey(
      Schema.Union([TemplateId, Schema.Null]).annotate({
        description:
          "Make this template another channel's version of an existing template the caller can change: it is created in that template's namespace, holds that template's current draft as a read-only resource the template assistant reads facts from, and joins that template's family (one is made when it has none). The returned `ask` says where the snapshot is mounted; its `variant-source.json` names the source, its entry and the revision taken. A retry with the same idempotency key finishes the same version; the key refuses a different source, or a request without `variantOf`. Refused when `channel` is the source's own or its family already has a template on `channel`. The source's files are mounted whole: a project with more than 31 files, a file over 4 MB, or more than 8 MB in all is refused before anything is created.",
      }),
    ),
  }))();
export type TemplatesCreateFromBrief201 = TemplateFromBrief;
export const TemplatesCreateFromBrief201 = TemplateFromBrief;
export type TemplatesCreateFromBrief400 = MalformedRequestError;
export const TemplatesCreateFromBrief400 = MalformedRequestError;
export type TemplatesCreateFromBrief401 = UnauthorizedError;
export const TemplatesCreateFromBrief401 = UnauthorizedError;
export type TemplatesCreateFromBrief403 = ForbiddenError;
export const TemplatesCreateFromBrief403 = ForbiddenError;
export type TemplatesCreateFromBrief404 = ResourceNotFoundError;
export const TemplatesCreateFromBrief404 = ResourceNotFoundError;
export type TemplatesCreateFromBrief409 = ConflictError | TemplateInUseError;
export const TemplatesCreateFromBrief409 = /* @__PURE__ */ (() =>
  Schema.Union([ConflictError, TemplateInUseError]))();
export type TemplatesCreateFromBrief422 = TemplateSourceError | ValidationError;
export const TemplatesCreateFromBrief422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesCreateFromBrief500 = InternalError;
export const TemplatesCreateFromBrief500 = InternalError;
export type TemplatesCreateFromBrief503 = ServiceUnavailableError;
export const TemplatesCreateFromBrief503 = ServiceUnavailableError;
export type TemplatesCreateFromBrief504 = GatewayTimeoutError;
export const TemplatesCreateFromBrief504 = GatewayTimeoutError;
export type TemplatesCreateFromWebsiteHeaders = { readonly "idempotency-key": string };
export const TemplatesCreateFromWebsiteHeaders = /* @__PURE__ */ (() =>
  Schema.Struct({
    "idempotency-key": Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({ expected: "a string with at most 255 code points" }),
      )
      .check(
        Schema.isMaxLength(255).annotate({ expected: "a value with a length of at most 255" }),
      ),
  }))();
export type TemplatesCreateFromWebsiteRequestJson = {
  readonly url: string;
  readonly name?: string | null;
  readonly namespaceId?: NamespaceId | null;
};
export const TemplatesCreateFromWebsiteRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    url: Schema.String.annotate({
      description:
        "The website whose look the template should match: a public https address, or a bare domain such as `example.com`.",
    })
      .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isMaxLength(2048).annotate({ expected: "a value with a length of at most 2048" }),
      ),
    name: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
          Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
        )
          .check(
            Schema.isMaxCodePoints(200).annotate({
              expected: "a string with at most 200 code points",
            }),
          )
          .check(
            Schema.isMaxLength(200).annotate({ expected: "a value with a length of at most 200" }),
          ),
        Schema.Null,
      ]),
    ),
    namespaceId: Schema.optionalKey(
      Schema.Union([NamespaceId, Schema.Null]).annotate({
        description:
          "The namespace the new template project belongs to. Omit for organization level. A namespace-scoped key always creates in its own namespace.",
      }),
    ),
  }))();
export type TemplatesCreateFromWebsite201 = TemplateFromWebsite;
export const TemplatesCreateFromWebsite201 = TemplateFromWebsite;
export type TemplatesCreateFromWebsite400 = MalformedRequestError;
export const TemplatesCreateFromWebsite400 = MalformedRequestError;
export type TemplatesCreateFromWebsite401 = UnauthorizedError;
export const TemplatesCreateFromWebsite401 = UnauthorizedError;
export type TemplatesCreateFromWebsite403 = ForbiddenError;
export const TemplatesCreateFromWebsite403 = ForbiddenError;
export type TemplatesCreateFromWebsite404 = ResourceNotFoundError;
export const TemplatesCreateFromWebsite404 = ResourceNotFoundError;
export type TemplatesCreateFromWebsite409 = ConflictError | TemplateInUseError;
export const TemplatesCreateFromWebsite409 = /* @__PURE__ */ (() =>
  Schema.Union([ConflictError, TemplateInUseError]))();
export type TemplatesCreateFromWebsite422 = TemplateSourceError | ValidationError;
export const TemplatesCreateFromWebsite422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesCreateFromWebsite500 = InternalError;
export const TemplatesCreateFromWebsite500 = InternalError;
export type TemplatesCreateFromWebsite503 = ServiceUnavailableError;
export const TemplatesCreateFromWebsite503 = ServiceUnavailableError;
export type TemplatesCreateFromWebsite504 = GatewayTimeoutError;
export const TemplatesCreateFromWebsite504 = GatewayTimeoutError;
export type TemplatesListProjectsQuery = {
  readonly limit?: number | null;
  readonly cursor?: string;
  readonly lifecycle?: "active" | "archived";
  readonly search?: string;
  readonly namespaceId?: NamespaceId;
};
export const TemplatesListProjectsQuery = /* @__PURE__ */ (() =>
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
    lifecycle: Schema.optionalKey(
      Schema.Union([Schema.Union([Schema.Literal("active"), Schema.Literal("archived")])]).annotate(
        {
          description:
            "Only active projects, or only archived ones. A project whose archive has started counts as archived. Omitted, both.",
        },
      ),
    ),
    search: Schema.optionalKey(Schema.String),
    namespaceId: Schema.optionalKey(NamespaceId),
  }))();
export type TemplatesListProjects200 = TemplateProjectPage;
export const TemplatesListProjects200 = TemplateProjectPage;
export type TemplatesListProjects400 = MalformedRequestError;
export const TemplatesListProjects400 = MalformedRequestError;
export type TemplatesListProjects401 = UnauthorizedError;
export const TemplatesListProjects401 = UnauthorizedError;
export type TemplatesListProjects403 = ForbiddenError;
export const TemplatesListProjects403 = ForbiddenError;
export type TemplatesListProjects422 = ValidationError;
export const TemplatesListProjects422 = ValidationError;
export type TemplatesListProjects500 = InternalError;
export const TemplatesListProjects500 = InternalError;
export type TemplatesListProjects504 = GatewayTimeoutError;
export const TemplatesListProjects504 = GatewayTimeoutError;
export type TemplatesGetProjectPathParams = { readonly id: TemplateProjectId };
export const TemplatesGetProjectPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateProjectId }))();
export type TemplatesGetProject200 = TemplateProject;
export const TemplatesGetProject200 = TemplateProject;
export type TemplatesGetProject400 = MalformedRequestError;
export const TemplatesGetProject400 = MalformedRequestError;
export type TemplatesGetProject401 = UnauthorizedError;
export const TemplatesGetProject401 = UnauthorizedError;
export type TemplatesGetProject403 = ForbiddenError;
export const TemplatesGetProject403 = ForbiddenError;
export type TemplatesGetProject404 = ResourceNotFoundError;
export const TemplatesGetProject404 = ResourceNotFoundError;
export type TemplatesGetProject422 = ValidationError;
export const TemplatesGetProject422 = ValidationError;
export type TemplatesGetProject500 = InternalError;
export const TemplatesGetProject500 = InternalError;
export type TemplatesGetProject504 = GatewayTimeoutError;
export const TemplatesGetProject504 = GatewayTimeoutError;
export type TemplatesDeleteProjectPathParams = { readonly id: TemplateProjectId };
export const TemplatesDeleteProjectPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateProjectId }))();
export type TemplatesDeleteProject200 = SuccessResponse;
export const TemplatesDeleteProject200 = SuccessResponse;
export type TemplatesDeleteProject400 = MalformedRequestError;
export const TemplatesDeleteProject400 = MalformedRequestError;
export type TemplatesDeleteProject401 = UnauthorizedError;
export const TemplatesDeleteProject401 = UnauthorizedError;
export type TemplatesDeleteProject403 = ForbiddenError;
export const TemplatesDeleteProject403 = ForbiddenError;
export type TemplatesDeleteProject404 = ResourceNotFoundError;
export const TemplatesDeleteProject404 = ResourceNotFoundError;
export type TemplatesDeleteProject409 = ConflictError | TemplateInUseError;
export const TemplatesDeleteProject409 = /* @__PURE__ */ (() =>
  Schema.Union([ConflictError, TemplateInUseError]))();
export type TemplatesDeleteProject422 = ValidationError;
export const TemplatesDeleteProject422 = ValidationError;
export type TemplatesDeleteProject500 = InternalError;
export const TemplatesDeleteProject500 = InternalError;
export type TemplatesDeleteProject504 = GatewayTimeoutError;
export const TemplatesDeleteProject504 = GatewayTimeoutError;
export type TemplatesPreviewProjectArchivePathParams = { readonly id: TemplateProjectId };
export const TemplatesPreviewProjectArchivePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateProjectId }))();
export type TemplatesPreviewProjectArchive200 = TemplateProjectArchivePreview;
export const TemplatesPreviewProjectArchive200 = TemplateProjectArchivePreview;
export type TemplatesPreviewProjectArchive400 = MalformedRequestError;
export const TemplatesPreviewProjectArchive400 = MalformedRequestError;
export type TemplatesPreviewProjectArchive401 = UnauthorizedError;
export const TemplatesPreviewProjectArchive401 = UnauthorizedError;
export type TemplatesPreviewProjectArchive403 = ForbiddenError;
export const TemplatesPreviewProjectArchive403 = ForbiddenError;
export type TemplatesPreviewProjectArchive404 = ResourceNotFoundError;
export const TemplatesPreviewProjectArchive404 = ResourceNotFoundError;
export type TemplatesPreviewProjectArchive409 = ConflictError;
export const TemplatesPreviewProjectArchive409 = ConflictError;
export type TemplatesPreviewProjectArchive422 = TemplateSourceError | ValidationError;
export const TemplatesPreviewProjectArchive422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesPreviewProjectArchive500 = InternalError;
export const TemplatesPreviewProjectArchive500 = InternalError;
export type TemplatesPreviewProjectArchive503 = ServiceUnavailableError;
export const TemplatesPreviewProjectArchive503 = ServiceUnavailableError;
export type TemplatesPreviewProjectArchive504 = GatewayTimeoutError;
export const TemplatesPreviewProjectArchive504 = GatewayTimeoutError;
export type TemplatesArchiveProjectPathParams = { readonly id: TemplateProjectId };
export const TemplatesArchiveProjectPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateProjectId }))();
export type TemplatesArchiveProjectRequestJson = { readonly expectedVersion: number };
export const TemplatesArchiveProjectRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    expectedVersion: Schema.Finite.annotate({
      description:
        "The `lifecycleVersion` you read. Any other answers 409 `lifecycle_changed`, except that repeating a request that already took effect returns its result.",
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
  }))();
export type TemplatesArchiveProject200 = TemplateProjectArchiveResult;
export const TemplatesArchiveProject200 = TemplateProjectArchiveResult;
export type TemplatesArchiveProject400 = MalformedRequestError;
export const TemplatesArchiveProject400 = MalformedRequestError;
export type TemplatesArchiveProject401 = UnauthorizedError;
export const TemplatesArchiveProject401 = UnauthorizedError;
export type TemplatesArchiveProject403 = ForbiddenError;
export const TemplatesArchiveProject403 = ForbiddenError;
export type TemplatesArchiveProject404 = ResourceNotFoundError;
export const TemplatesArchiveProject404 = ResourceNotFoundError;
export type TemplatesArchiveProject409 = ConflictError;
export const TemplatesArchiveProject409 = ConflictError;
export type TemplatesArchiveProject422 = TemplateSourceError | ValidationError;
export const TemplatesArchiveProject422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesArchiveProject500 = InternalError;
export const TemplatesArchiveProject500 = InternalError;
export type TemplatesArchiveProject503 = ServiceUnavailableError;
export const TemplatesArchiveProject503 = ServiceUnavailableError;
export type TemplatesArchiveProject504 = GatewayTimeoutError;
export const TemplatesArchiveProject504 = GatewayTimeoutError;
export type TemplatesAddEntryPathParams = { readonly id: TemplateProjectId };
export const TemplatesAddEntryPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateProjectId }))();
export type TemplatesAddEntryRequestJson = {
  readonly entryPath: string;
  readonly name: string;
  readonly slug: string;
  readonly channel?: "email" | "whatsapp";
  readonly description?: string | null;
  readonly category?:
    | "transactional"
    | "marketing"
    | "support"
    | "notification"
    | "verification"
    | "reminder"
    | "alert"
    | null;
};
export const TemplatesAddEntryRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    entryPath: Schema.String.annotate({
      description:
        "A path under templates/ or emails/ ending in email.html or whatsapp.html, optionally localized as in email.hi.html, at most 1024 characters, with no backslash, . or .., or .git segments.",
    })
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
    name: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({ expected: "a string with at most 200 code points" }),
      )
      .check(
        Schema.isMaxLength(200).annotate({ expected: "a value with a length of at most 200" }),
      ),
    slug: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-z0-9]+(?:-[a-z0-9]+)*$",
      }),
    ),
    channel: Schema.optionalKey(
      Schema.Union([Schema.Literal("email"), Schema.Literal("whatsapp")]).annotate({
        description:
          "The channel you expect. The entry's file name states it, and a request that names another is refused.",
      }),
    ),
    description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    category: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          Schema.Literal("transactional"),
          Schema.Literal("marketing"),
          Schema.Literal("support"),
          Schema.Literal("notification"),
          Schema.Literal("verification"),
          Schema.Literal("reminder"),
          Schema.Literal("alert"),
        ]),
        Schema.Null,
      ]),
    ),
  }))();
export type TemplatesAddEntry201 = Template;
export const TemplatesAddEntry201 = Template;
export type TemplatesAddEntry400 = MalformedRequestError;
export const TemplatesAddEntry400 = MalformedRequestError;
export type TemplatesAddEntry401 = UnauthorizedError;
export const TemplatesAddEntry401 = UnauthorizedError;
export type TemplatesAddEntry403 = ForbiddenError;
export const TemplatesAddEntry403 = ForbiddenError;
export type TemplatesAddEntry404 = ResourceNotFoundError;
export const TemplatesAddEntry404 = ResourceNotFoundError;
export type TemplatesAddEntry409 = ConflictError;
export const TemplatesAddEntry409 = ConflictError;
export type TemplatesAddEntry422 = ValidationError;
export const TemplatesAddEntry422 = ValidationError;
export type TemplatesAddEntry500 = InternalError;
export const TemplatesAddEntry500 = InternalError;
export type TemplatesAddEntry503 = ServiceUnavailableError;
export const TemplatesAddEntry503 = ServiceUnavailableError;
export type TemplatesAddEntry504 = GatewayTimeoutError;
export const TemplatesAddEntry504 = GatewayTimeoutError;
export type TemplatesProjectHistoryPathParams = { readonly id: TemplateProjectId };
export const TemplatesProjectHistoryPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateProjectId }))();
export type TemplatesProjectHistoryQuery = { readonly limit?: number | null };
export const TemplatesProjectHistoryQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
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
export type TemplatesProjectHistory200 = {
  readonly projectId: TemplateProjectId;
  readonly head: string;
  readonly commits: globalThis.ReadonlyArray<{
    readonly commit: string;
    readonly tree: string;
    readonly parentCommit: string | null;
    readonly message: string;
    readonly committedAt: string;
  }>;
};
export const TemplatesProjectHistory200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    projectId: TemplateProjectId,
    head: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
    commits: Schema.Array(
      Schema.Struct({
        commit: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{40}$",
          }),
        ),
        tree: Schema.String.check(
          Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
            expected: "a string matching the RegExp ^[a-f0-9]{40}$",
          }),
        ),
        parentCommit: Schema.Union([
          Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
              expected: "a string matching the RegExp ^[a-f0-9]{40}$",
            }),
          ),
          Schema.Null,
        ]),
        message: Schema.String,
        committedAt: Schema.String,
      }),
    ),
  }))();
export type TemplatesProjectHistory400 = MalformedRequestError;
export const TemplatesProjectHistory400 = MalformedRequestError;
export type TemplatesProjectHistory401 = UnauthorizedError;
export const TemplatesProjectHistory401 = UnauthorizedError;
export type TemplatesProjectHistory403 = ForbiddenError;
export const TemplatesProjectHistory403 = ForbiddenError;
export type TemplatesProjectHistory404 = ResourceNotFoundError;
export const TemplatesProjectHistory404 = ResourceNotFoundError;
export type TemplatesProjectHistory409 = ConflictError;
export const TemplatesProjectHistory409 = ConflictError;
export type TemplatesProjectHistory422 = TemplateSourceError | ValidationError;
export const TemplatesProjectHistory422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesProjectHistory500 = InternalError;
export const TemplatesProjectHistory500 = InternalError;
export type TemplatesProjectHistory503 = ServiceUnavailableError;
export const TemplatesProjectHistory503 = ServiceUnavailableError;
export type TemplatesProjectHistory504 = GatewayTimeoutError;
export const TemplatesProjectHistory504 = GatewayTimeoutError;
export type TemplatesRestoreProjectPathParams = { readonly id: TemplateProjectId };
export const TemplatesRestoreProjectPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateProjectId }))();
export type TemplatesRestoreProjectRequestJson = { readonly expectedVersion: number };
export const TemplatesRestoreProjectRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    expectedVersion: Schema.Finite.annotate({
      description:
        "The `lifecycleVersion` you read. Any other answers 409 `lifecycle_changed`, except that repeating a request that already took effect returns its result.",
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
  }))();
export type TemplatesRestoreProject200 = TemplateProject;
export const TemplatesRestoreProject200 = TemplateProject;
export type TemplatesRestoreProject400 = MalformedRequestError;
export const TemplatesRestoreProject400 = MalformedRequestError;
export type TemplatesRestoreProject401 = UnauthorizedError;
export const TemplatesRestoreProject401 = UnauthorizedError;
export type TemplatesRestoreProject403 = ForbiddenError;
export const TemplatesRestoreProject403 = ForbiddenError;
export type TemplatesRestoreProject404 = ResourceNotFoundError;
export const TemplatesRestoreProject404 = ResourceNotFoundError;
export type TemplatesRestoreProject409 = ConflictError;
export const TemplatesRestoreProject409 = ConflictError;
export type TemplatesRestoreProject422 = TemplateSourceError | ValidationError;
export const TemplatesRestoreProject422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplatesRestoreProject500 = InternalError;
export const TemplatesRestoreProject500 = InternalError;
export type TemplatesRestoreProject503 = ServiceUnavailableError;
export const TemplatesRestoreProject503 = ServiceUnavailableError;
export type TemplatesRestoreProject504 = GatewayTimeoutError;
export const TemplatesRestoreProject504 = GatewayTimeoutError;
export type TemplatesSuggestStartersRequestJson = {
  readonly brief: string;
  readonly channel?: "email" | "whatsapp" | null;
};
export const TemplatesSuggestStartersRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    brief: Schema.String.annotate({
      description:
        "What the message is for, as a person would ask for it: who sends it, to whom, and why. Naming a company's email (\"like the Vercel login email\") starts from Samva's recreation of it when the gallery has one.",
    })
      .check(Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }))
      .check(
        Schema.isMaxCodePoints(4000).annotate({
          expected: "a string with at most 4000 code points",
        }),
      )
      .check(
        Schema.isMaxLength(4000).annotate({ expected: "a value with a length of at most 4000" }),
      ),
    channel: Schema.optionalKey(
      Schema.Union([
        Schema.Union([Schema.Literal("email"), Schema.Literal("whatsapp")]),
        Schema.Null,
      ]).annotate({
        description:
          "The channel to start a template for. Defaults to email. WhatsApp starts from Samva's WhatsApp starters.",
      }),
    ),
  }))();
export type TemplatesSuggestStarters200 = TemplateStarterSuggestions;
export const TemplatesSuggestStarters200 = TemplateStarterSuggestions;
export type TemplatesSuggestStarters400 = MalformedRequestError;
export const TemplatesSuggestStarters400 = MalformedRequestError;
export type TemplatesSuggestStarters401 = UnauthorizedError;
export const TemplatesSuggestStarters401 = UnauthorizedError;
export type TemplatesSuggestStarters403 = ForbiddenError;
export const TemplatesSuggestStarters403 = ForbiddenError;
export type TemplatesSuggestStarters422 = ValidationError;
export const TemplatesSuggestStarters422 = ValidationError;
export type TemplatesSuggestStarters500 = InternalError;
export const TemplatesSuggestStarters500 = InternalError;
export type TemplatesSuggestStarters504 = GatewayTimeoutError;
export const TemplatesSuggestStarters504 = GatewayTimeoutError;

export const TemplatesListEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("templatesList", "/v1/templates", {
    query: TemplatesListQuery,
    success: TemplatesList200,
    error: [
      TemplatesList400.pipe(HttpApiSchema.status(400)),
      TemplatesList401.pipe(HttpApiSchema.status(401)),
      TemplatesList403.pipe(HttpApiSchema.status(403)),
      TemplatesList422.pipe(HttpApiSchema.status(422)),
      TemplatesList500,
      TemplatesList504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.list")
    .annotate(OpenApi.Summary, "List templates")
    .annotate(
      OpenApi.Description,
      "Returns template summaries, newest first, filterable by category, channel, status, project, project lifecycle, and search. Pass `nextCursor` back as `cursor` for the next page; it is null on the last page. Read a template's compiled content, current publication, and input schema with `GET /v1/templates/{id}`.",
    ))();
export const TemplatesCreateEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("templatesCreate", "/v1/templates", {
    headers: TemplatesCreateHeaders,
    payload: TemplatesCreateRequestJson,
    success: TemplatesCreate201.pipe(HttpApiSchema.status(201)),
    error: [
      TemplatesCreate400.pipe(HttpApiSchema.status(400)),
      TemplatesCreate401.pipe(HttpApiSchema.status(401)),
      TemplatesCreate403.pipe(HttpApiSchema.status(403)),
      TemplatesCreate404.pipe(HttpApiSchema.status(404)),
      TemplatesCreate409.pipe(HttpApiSchema.status(409)),
      TemplatesCreate410.pipe(HttpApiSchema.status(410)),
      TemplatesCreate422.pipe(HttpApiSchema.status(422)),
      TemplatesCreate500,
      TemplatesCreate503.pipe(HttpApiSchema.status(503)),
      TemplatesCreate504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.create")
    .annotate(OpenApi.Summary, "Create a template")
    .annotate(
      OpenApi.Description,
      "Creates a named or gallery template project. With only shareLinkSlug, copies every exported email into the caller's organization and returns the first template with its projectId. Repeated opens reuse that organization's existing copy; an unavailable share link returns 410.",
    ))();
export const TemplatesGetByIdEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("templatesGetById", "/v1/templates/:id", {
    params: TemplatesGetByIdPathParams,
    success: TemplatesGetById200,
    error: [
      TemplatesGetById400.pipe(HttpApiSchema.status(400)),
      TemplatesGetById401.pipe(HttpApiSchema.status(401)),
      TemplatesGetById403.pipe(HttpApiSchema.status(403)),
      TemplatesGetById404.pipe(HttpApiSchema.status(404)),
      TemplatesGetById422.pipe(HttpApiSchema.status(422)),
      TemplatesGetById500,
      TemplatesGetById504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.getById")
    .annotate(OpenApi.Summary, "Get a template")
    .annotate(
      OpenApi.Description,
      "Returns the template with its project entry path, delivery defaults, compiled channel content, current publication, and the input schema that publication validates against. Open live project files through the workspace API.",
    ))();
export const TemplatesDeleteEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.delete("templatesDelete", "/v1/templates/:id", {
    params: TemplatesDeletePathParams,
    success: TemplatesDelete200,
    error: [
      TemplatesDelete400.pipe(HttpApiSchema.status(400)),
      TemplatesDelete401.pipe(HttpApiSchema.status(401)),
      TemplatesDelete403.pipe(HttpApiSchema.status(403)),
      TemplatesDelete404.pipe(HttpApiSchema.status(404)),
      TemplatesDelete409.pipe(HttpApiSchema.status(409)),
      TemplatesDelete422.pipe(HttpApiSchema.status(422)),
      TemplatesDelete500,
      TemplatesDelete504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.delete")
    .annotate(OpenApi.Summary, "Delete a template")
    .annotate(
      OpenApi.Description,
      "Permanently deletes a template and its publications, input contracts, variants and preview rasters, freeing its slug. Refuses with 409 and reference kind/id pairs while in use. Sent-message history keeps its snapshots. The project and its Git files remain. External object cleanup retries durably.",
    ))();
export const TemplatesUpdateEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.patch("templatesUpdate", "/v1/templates/:id", {
    params: TemplatesUpdatePathParams,
    payload: TemplatesUpdateRequestJson,
    success: TemplatesUpdate200,
    error: [
      TemplatesUpdate400.pipe(HttpApiSchema.status(400)),
      TemplatesUpdate401.pipe(HttpApiSchema.status(401)),
      TemplatesUpdate403.pipe(HttpApiSchema.status(403)),
      TemplatesUpdate404.pipe(HttpApiSchema.status(404)),
      TemplatesUpdate409.pipe(HttpApiSchema.status(409)),
      TemplatesUpdate422.pipe(HttpApiSchema.status(422)),
      TemplatesUpdate500,
      TemplatesUpdate504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.update")
    .annotate(OpenApi.Summary, "Update a template")
    .annotate(
      OpenApi.Description,
      "Updates template metadata. Setting `entryPath` points the template at another file in its project and keeps its id, slug, and publications; move the file in Git separately. Source changes use the project workspace API.",
    ))();
export const TemplatesDuplicateEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("templatesDuplicate", "/v1/templates/:id/duplicate", {
    params: TemplatesDuplicatePathParams,
    headers: TemplatesDuplicateHeaders,
    payload: TemplatesDuplicateRequestJson,
    success: TemplatesDuplicate201.pipe(HttpApiSchema.status(201)),
    error: [
      TemplatesDuplicate400.pipe(HttpApiSchema.status(400)),
      TemplatesDuplicate401.pipe(HttpApiSchema.status(401)),
      TemplatesDuplicate403.pipe(HttpApiSchema.status(403)),
      TemplatesDuplicate404.pipe(HttpApiSchema.status(404)),
      TemplatesDuplicate409.pipe(HttpApiSchema.status(409)),
      TemplatesDuplicate422.pipe(HttpApiSchema.status(422)),
      TemplatesDuplicate500,
      TemplatesDuplicate503.pipe(HttpApiSchema.status(503)),
      TemplatesDuplicate504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.duplicate")
    .annotate(OpenApi.Summary, "Duplicate a template")
    .annotate(
      OpenApi.Description,
      "Creates a new project holding a copy of one template and only the files it reads, and returns it with status 201. `expectedRevision` copies the draft at that revision, which needs access to change the template. Without it the copy holds the current published version, and a template with none answers 409. A namespace-scoped key copies a shared template this way. The copy keeps the template's channel, category, description and delivery defaults; its default sender and reply-to stay behind when it goes to another namespace. It starts unpublished, with a slug of its own, outside any family. Repeating the same idempotency key and payload returns the same copy.",
    ))();
export const TemplatesListInputContractsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("templatesListInputContracts", "/v1/templates/:id/input-contracts", {
    params: TemplatesListInputContractsPathParams,
    query: TemplatesListInputContractsQuery,
    success: TemplatesListInputContracts200,
    error: [
      TemplatesListInputContracts400.pipe(HttpApiSchema.status(400)),
      TemplatesListInputContracts401.pipe(HttpApiSchema.status(401)),
      TemplatesListInputContracts403.pipe(HttpApiSchema.status(403)),
      TemplatesListInputContracts404.pipe(HttpApiSchema.status(404)),
      TemplatesListInputContracts422.pipe(HttpApiSchema.status(422)),
      TemplatesListInputContracts500,
      TemplatesListInputContracts504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.listInputContracts")
    .annotate(OpenApi.Summary, "List a template's input contracts")
    .annotate(
      OpenApi.Description,
      "Returns the immutable input contracts this template has published under, newest version first. Pass `nextCursor` back as `cursor` for the next page; it is null on the last page. Send against a contract to follow later publications that validate input identically.",
    ))();
export const TemplatesGetInputContractEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get(
    "templatesGetInputContract",
    "/v1/templates/:id/input-contracts/:inputContractId",
    {
      params: TemplatesGetInputContractPathParams,
      success: TemplatesGetInputContract200,
      error: [
        TemplatesGetInputContract400.pipe(HttpApiSchema.status(400)),
        TemplatesGetInputContract401.pipe(HttpApiSchema.status(401)),
        TemplatesGetInputContract403.pipe(HttpApiSchema.status(403)),
        TemplatesGetInputContract404.pipe(HttpApiSchema.status(404)),
        TemplatesGetInputContract422.pipe(HttpApiSchema.status(422)),
        TemplatesGetInputContract500,
        TemplatesGetInputContract504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.getInputContract")
    .annotate(OpenApi.Summary, "Get a template input contract")
    .annotate(
      OpenApi.Description,
      "Returns one immutable input contract and the published schema it validates against.",
    ))();
export const TemplatesListPublicationsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("templatesListPublications", "/v1/templates/:id/publications", {
    params: TemplatesListPublicationsPathParams,
    query: TemplatesListPublicationsQuery,
    success: TemplatesListPublications200,
    error: [
      TemplatesListPublications400.pipe(HttpApiSchema.status(400)),
      TemplatesListPublications401.pipe(HttpApiSchema.status(401)),
      TemplatesListPublications403.pipe(HttpApiSchema.status(403)),
      TemplatesListPublications404.pipe(HttpApiSchema.status(404)),
      TemplatesListPublications422.pipe(HttpApiSchema.status(422)),
      TemplatesListPublications500,
      TemplatesListPublications504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.listPublications")
    .annotate(OpenApi.Summary, "List a template's publications")
    .annotate(
      OpenApi.Description,
      "Returns what was published, newest first: the exact commit, who published it, its input contract and the brand it was built with. `current` marks the one that sends naming only the template use. Pass `nextCursor` back as `cursor` for the next page; it is null on the last page. To go back to an earlier publication, publish its `commitSha` and `entryPath` again.",
    ))();
export const TemplatesPublishEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("templatesPublish", "/v1/templates/:id/publications", {
    params: TemplatesPublishPathParams,
    headers: TemplatesPublishHeaders,
    payload: TemplatesPublishRequestJson,
    success: TemplatesPublish201.pipe(HttpApiSchema.status(201)),
    error: [
      TemplatesPublish400.pipe(HttpApiSchema.status(400)),
      TemplatesPublish401.pipe(HttpApiSchema.status(401)),
      TemplatesPublish403.pipe(HttpApiSchema.status(403)),
      TemplatesPublish404.pipe(HttpApiSchema.status(404)),
      TemplatesPublish409.pipe(HttpApiSchema.status(409)),
      TemplatesPublish422.pipe(HttpApiSchema.status(422)),
      TemplatesPublish500,
      TemplatesPublish503.pipe(HttpApiSchema.status(503)),
      TemplatesPublish504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.publish")
    .annotate(OpenApi.Summary, "Publish an exact template commit")
    .annotate(
      OpenApi.Description,
      "Builds an exact Git commit and entry path, stores the immutable compiled template and its assets, records the input contract it validates against, and makes that publication current. A commit that compiles to the same build as an existing publication makes that publication current again instead of recording another. For 24 hours after a successful publish, the same Idempotency-Key and request replay the original receipt without building or changing the current publication. Reusing the key for a different request returns 409.",
    ))();
export const TemplatesGetPublicationEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("templatesGetPublication", "/v1/templates/:id/publications/:publicationId", {
    params: TemplatesGetPublicationPathParams,
    success: TemplatesGetPublication200,
    error: [
      TemplatesGetPublication400.pipe(HttpApiSchema.status(400)),
      TemplatesGetPublication401.pipe(HttpApiSchema.status(401)),
      TemplatesGetPublication403.pipe(HttpApiSchema.status(403)),
      TemplatesGetPublication404.pipe(HttpApiSchema.status(404)),
      TemplatesGetPublication422.pipe(HttpApiSchema.status(422)),
      TemplatesGetPublication500,
      TemplatesGetPublication504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.getPublication")
    .annotate(OpenApi.Summary, "Get a template publication")
    .annotate(
      OpenApi.Description,
      "Returns one immutable publication and its exact build receipt.",
    ))();
export const TemplatesRenderPublicationEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post(
    "templatesRenderPublication",
    "/v1/templates/:id/publications/:publicationId/render",
    {
      params: TemplatesRenderPublicationPathParams,
      payload: TemplatesRenderPublicationRequestJson,
      success: TemplatesRenderPublication200,
      error: [
        TemplatesRenderPublication400.pipe(HttpApiSchema.status(400)),
        TemplatesRenderPublication401.pipe(HttpApiSchema.status(401)),
        TemplatesRenderPublication403.pipe(HttpApiSchema.status(403)),
        TemplatesRenderPublication404.pipe(HttpApiSchema.status(404)),
        TemplatesRenderPublication409.pipe(HttpApiSchema.status(409)),
        TemplatesRenderPublication422.pipe(HttpApiSchema.status(422)),
        TemplatesRenderPublication500,
        TemplatesRenderPublication504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.renderPublication")
    .annotate(OpenApi.Summary, "Render a template publication")
    .annotate(
      OpenApi.Description,
      "Renders one immutable publication against the `data` you pass, formatted in the `locale` and `timeZone` you name as a send formats them, and returns the subject, preheader, HTML and plain text a send would produce. `data` is validated against the publication's input schema exactly as a send validates it; invalid input returns a validation error that names each failing field. Nothing is sent or stored. Unpublished workspace edits are never rendered: only a publication id renders.",
    ))();
export const TemplatesGetGitRepositoryEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("templatesGetGitRepository", "/v1/templates/:id/repository", {
    params: TemplatesGetGitRepositoryPathParams,
    success: TemplatesGetGitRepository200,
    error: [
      TemplatesGetGitRepository400.pipe(HttpApiSchema.status(400)),
      TemplatesGetGitRepository401.pipe(HttpApiSchema.status(401)),
      TemplatesGetGitRepository403.pipe(HttpApiSchema.status(403)),
      TemplatesGetGitRepository404.pipe(HttpApiSchema.status(404)),
      TemplatesGetGitRepository409.pipe(HttpApiSchema.status(409)),
      TemplatesGetGitRepository422.pipe(HttpApiSchema.status(422)),
      TemplatesGetGitRepository500,
      TemplatesGetGitRepository503.pipe(HttpApiSchema.status(503)),
      TemplatesGetGitRepository504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.getGitRepository")
    .annotate(OpenApi.Summary, "Get a template project Git repository")
    .annotate(
      OpenApi.Description,
      "Returns the credential-free HTTPS remote and default branch for the template project repository.",
    ))();
export const TemplatesIssueGitCredentialEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("templatesIssueGitCredential", "/v1/templates/:id/repository/credentials", {
    params: TemplatesIssueGitCredentialPathParams,
    payload: TemplatesIssueGitCredentialRequestJson,
    success: TemplatesIssueGitCredential200,
    error: [
      TemplatesIssueGitCredential400.pipe(HttpApiSchema.status(400)),
      TemplatesIssueGitCredential401.pipe(HttpApiSchema.status(401)),
      TemplatesIssueGitCredential403.pipe(HttpApiSchema.status(403)),
      TemplatesIssueGitCredential404.pipe(HttpApiSchema.status(404)),
      TemplatesIssueGitCredential409.pipe(HttpApiSchema.status(409)),
      TemplatesIssueGitCredential422.pipe(HttpApiSchema.status(422)),
      TemplatesIssueGitCredential500,
      TemplatesIssueGitCredential503.pipe(HttpApiSchema.status(503)),
      TemplatesIssueGitCredential504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.issueGitCredential")
    .annotate(OpenApi.Summary, "Issue a template project Git credential")
    .annotate(
      OpenApi.Description,
      "Exchanges the caller's Samva authorization for a one-hour Git credential scoped to the template repository.",
    ))();
export const TemplatesGetTransferEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("templatesGetTransfer", "/v1/templates/:id/transfer", {
    params: TemplatesGetTransferPathParams,
    success: TemplatesGetTransfer200,
    error: [
      TemplatesGetTransfer400.pipe(HttpApiSchema.status(400)),
      TemplatesGetTransfer401.pipe(HttpApiSchema.status(401)),
      TemplatesGetTransfer403.pipe(HttpApiSchema.status(403)),
      TemplatesGetTransfer404.pipe(HttpApiSchema.status(404)),
      TemplatesGetTransfer409.pipe(HttpApiSchema.status(409)),
      TemplatesGetTransfer422.pipe(HttpApiSchema.status(422)),
      TemplatesGetTransfer500,
      TemplatesGetTransfer503.pipe(HttpApiSchema.status(503)),
      TemplatesGetTransfer504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.getTransfer")
    .annotate(OpenApi.Summary, "Get an email's last move between projects")
    .annotate(
      OpenApi.Description,
      "Returns the template's most recent transfer, finished or not. Read it after a move whose response was lost. A template that was never moved answers 404.",
    ))();
export const TemplatesTransferEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("templatesTransfer", "/v1/templates/:id/transfer", {
    params: TemplatesTransferPathParams,
    headers: TemplatesTransferHeaders,
    payload: TemplatesTransferRequestJson,
    success: TemplatesTransfer200,
    error: [
      TemplatesTransfer400.pipe(HttpApiSchema.status(400)),
      TemplatesTransfer401.pipe(HttpApiSchema.status(401)),
      TemplatesTransfer403.pipe(HttpApiSchema.status(403)),
      TemplatesTransfer404.pipe(HttpApiSchema.status(404)),
      TemplatesTransfer409.pipe(HttpApiSchema.status(409)),
      TemplatesTransfer422.pipe(HttpApiSchema.status(422)),
      TemplatesTransfer500,
      TemplatesTransfer503.pipe(HttpApiSchema.status(503)),
      TemplatesTransfer504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.transfer")
    .annotate(OpenApi.Summary, "Move an email to another project")
    .annotate(
      OpenApi.Description,
      "Moves one email to another template project of the same namespace, exactly as previewed. It keeps its id, slug and versions, and sends keep using its live version; nothing is published. The files are committed to the destination first and removed from the source project after the switch, unless something else there reads them. Answers 409 with `transfer_changed` when anything changed since the preview. Read `state`: a transfer that is `staging`, `moved` or `reverting` says in `problem` what it waits for, and `POST /v1/templates/{id}/transfer/resume` finishes it. Repeating the call with the same idempotency key does too. Moving it back is another transfer.",
    ))();
export const TemplatesPreviewTransferEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("templatesPreviewTransfer", "/v1/templates/:id/transfer/preview", {
    params: TemplatesPreviewTransferPathParams,
    payload: TemplatesPreviewTransferRequestJson,
    success: TemplatesPreviewTransfer200,
    error: [
      TemplatesPreviewTransfer400.pipe(HttpApiSchema.status(400)),
      TemplatesPreviewTransfer401.pipe(HttpApiSchema.status(401)),
      TemplatesPreviewTransfer403.pipe(HttpApiSchema.status(403)),
      TemplatesPreviewTransfer404.pipe(HttpApiSchema.status(404)),
      TemplatesPreviewTransfer409.pipe(HttpApiSchema.status(409)),
      TemplatesPreviewTransfer422.pipe(HttpApiSchema.status(422)),
      TemplatesPreviewTransfer500,
      TemplatesPreviewTransfer503.pipe(HttpApiSchema.status(503)),
      TemplatesPreviewTransfer504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.previewTransfer")
    .annotate(OpenApi.Summary, "Preview moving an email to another project")
    .annotate(
      OpenApi.Description,
      "Returns what moving one email to another template project would do: the files it takes, whether every example renders the same there, the version that keeps sending, and what has to be fixed first. It reads both projects as they were last saved and changes nothing. Pass its `previewToken` to `POST /v1/templates/{id}/transfer` within 30 minutes.",
    ))();
export const TemplatesResumeTransferEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("templatesResumeTransfer", "/v1/templates/:id/transfer/resume", {
    params: TemplatesResumeTransferPathParams,
    payload: TemplatesResumeTransferRequestJson,
    success: TemplatesResumeTransfer200,
    error: [
      TemplatesResumeTransfer400.pipe(HttpApiSchema.status(400)),
      TemplatesResumeTransfer401.pipe(HttpApiSchema.status(401)),
      TemplatesResumeTransfer403.pipe(HttpApiSchema.status(403)),
      TemplatesResumeTransfer404.pipe(HttpApiSchema.status(404)),
      TemplatesResumeTransfer409.pipe(HttpApiSchema.status(409)),
      TemplatesResumeTransfer422.pipe(HttpApiSchema.status(422)),
      TemplatesResumeTransfer500,
      TemplatesResumeTransfer503.pipe(HttpApiSchema.status(503)),
      TemplatesResumeTransfer504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.resumeTransfer")
    .annotate(OpenApi.Summary, "Resume an unfinished move between projects")
    .annotate(
      OpenApi.Description,
      "Carries a transfer on from where it stopped and returns it. Nothing that already happened is repeated. When a project changed before the email switched, the transfer ends `abandoned` instead and the email stays where it was. A finished transfer is returned as it is.",
    ))();
export const TemplatesOpenWorkspaceEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("templatesOpenWorkspace", "/v1/templates/:id/workspace", {
    params: TemplatesOpenWorkspacePathParams,
    success: TemplatesOpenWorkspace200,
    error: [
      TemplatesOpenWorkspace400.pipe(HttpApiSchema.status(400)),
      TemplatesOpenWorkspace401.pipe(HttpApiSchema.status(401)),
      TemplatesOpenWorkspace403.pipe(HttpApiSchema.status(403)),
      TemplatesOpenWorkspace404.pipe(HttpApiSchema.status(404)),
      TemplatesOpenWorkspace409.pipe(HttpApiSchema.status(409)),
      TemplatesOpenWorkspace422.pipe(HttpApiSchema.status(422)),
      TemplatesOpenWorkspace500,
      TemplatesOpenWorkspace503.pipe(HttpApiSchema.status(503)),
      TemplatesOpenWorkspace504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.openWorkspace")
    .annotate(OpenApi.Summary, "Open a template project workspace")
    .annotate(
      OpenApi.Description,
      "Creates or opens the shared project workspace at the latest saved version and returns its effective files.",
    ))();
export const TemplatesPatchWorkspaceEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.patch("templatesPatchWorkspace", "/v1/templates/:id/workspace", {
    params: TemplatesPatchWorkspacePathParams,
    headers: TemplatesPatchWorkspaceHeaders,
    payload: TemplatesPatchWorkspaceRequestJson,
    success: TemplatesPatchWorkspace200,
    error: [
      TemplatesPatchWorkspace400.pipe(HttpApiSchema.status(400)),
      TemplatesPatchWorkspace401.pipe(HttpApiSchema.status(401)),
      TemplatesPatchWorkspace403.pipe(HttpApiSchema.status(403)),
      TemplatesPatchWorkspace404.pipe(HttpApiSchema.status(404)),
      TemplatesPatchWorkspace409.pipe(HttpApiSchema.status(409)),
      TemplatesPatchWorkspace422.pipe(HttpApiSchema.status(422)),
      TemplatesPatchWorkspace500,
      TemplatesPatchWorkspace503.pipe(HttpApiSchema.status(503)),
      TemplatesPatchWorkspace504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.patchWorkspace")
    .annotate(OpenApi.Summary, "Patch template project files")
    .annotate(
      OpenApi.Description,
      "Applies revision-checked file patches, and any images and fonts written with them, to the shared project workspace overlay.",
    ))();
export const TemplatesPutWorkspaceAssetEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.put("templatesPutWorkspaceAsset", "/v1/templates/:id/workspace/assets", {
    params: TemplatesPutWorkspaceAssetPathParams,
    headers: TemplatesPutWorkspaceAssetHeaders,
    payload: TemplatesPutWorkspaceAssetRequestJson,
    success: TemplatesPutWorkspaceAsset200,
    error: [
      TemplatesPutWorkspaceAsset400.pipe(HttpApiSchema.status(400)),
      TemplatesPutWorkspaceAsset401.pipe(HttpApiSchema.status(401)),
      TemplatesPutWorkspaceAsset403.pipe(HttpApiSchema.status(403)),
      TemplatesPutWorkspaceAsset404.pipe(HttpApiSchema.status(404)),
      TemplatesPutWorkspaceAsset409.pipe(HttpApiSchema.status(409)),
      TemplatesPutWorkspaceAsset422.pipe(HttpApiSchema.status(422)),
      TemplatesPutWorkspaceAsset500,
      TemplatesPutWorkspaceAsset503.pipe(HttpApiSchema.status(503)),
      TemplatesPutWorkspaceAsset504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.putWorkspaceAsset")
    .annotate(OpenApi.Summary, "Put a template project asset")
    .annotate(
      OpenApi.Description,
      "Writes one image or font (png, jpg, jpeg, gif, webp, or woff2) into the shared project workspace as an unsaved file; Save commits it. The JSON body carries the file as canonical base64 in `contentBase64`, at most 1 MiB decoded, and the bytes must match the extension in `path`. `replace` must be `false` to add a new file and `true` to change an existing one.",
    ))();
export const TemplatesCheckWorkspaceEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("templatesCheckWorkspace", "/v1/templates/:id/workspace/check", {
    params: TemplatesCheckWorkspacePathParams,
    payload: TemplatesCheckWorkspaceRequestJson,
    success: TemplatesCheckWorkspace200,
    error: [
      TemplatesCheckWorkspace400.pipe(HttpApiSchema.status(400)),
      TemplatesCheckWorkspace401.pipe(HttpApiSchema.status(401)),
      TemplatesCheckWorkspace403.pipe(HttpApiSchema.status(403)),
      TemplatesCheckWorkspace404.pipe(HttpApiSchema.status(404)),
      TemplatesCheckWorkspace409.pipe(HttpApiSchema.status(409)),
      TemplatesCheckWorkspace422.pipe(HttpApiSchema.status(422)),
      TemplatesCheckWorkspace500,
      TemplatesCheckWorkspace503.pipe(HttpApiSchema.status(503)),
      TemplatesCheckWorkspace504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.checkWorkspace")
    .annotate(OpenApi.Summary, "Check a template project workspace")
    .annotate(
      OpenApi.Description,
      "Builds the template entry from the current effective workspace tree, including unsaved file patches, and returns what the template declares plus every compile and target-client finding. Nothing is written and no message is rendered.",
    ))();
export const TemplatesResolveWorkspaceConflictEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post(
    "templatesResolveWorkspaceConflict",
    "/v1/templates/:id/workspace/conflicts",
    {
      params: TemplatesResolveWorkspaceConflictPathParams,
      headers: TemplatesResolveWorkspaceConflictHeaders,
      payload: TemplatesResolveWorkspaceConflictRequestJson,
      success: TemplatesResolveWorkspaceConflict200,
      error: [
        TemplatesResolveWorkspaceConflict400.pipe(HttpApiSchema.status(400)),
        TemplatesResolveWorkspaceConflict401.pipe(HttpApiSchema.status(401)),
        TemplatesResolveWorkspaceConflict403.pipe(HttpApiSchema.status(403)),
        TemplatesResolveWorkspaceConflict404.pipe(HttpApiSchema.status(404)),
        TemplatesResolveWorkspaceConflict409.pipe(HttpApiSchema.status(409)),
        TemplatesResolveWorkspaceConflict422.pipe(HttpApiSchema.status(422)),
        TemplatesResolveWorkspaceConflict500,
        TemplatesResolveWorkspaceConflict503.pipe(HttpApiSchema.status(503)),
        TemplatesResolveWorkspaceConflict504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.resolveWorkspaceConflict")
    .annotate(OpenApi.Summary, "Resolve a template workspace conflict")
    .annotate(
      OpenApi.Description,
      "Resolves one conflicted file by keeping the draft, using main, or supplying edited source.",
    ))();
export const TemplatesDiffWorkspaceEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("templatesDiffWorkspace", "/v1/templates/:id/workspace/diff", {
    params: TemplatesDiffWorkspacePathParams,
    payload: TemplatesDiffWorkspaceRequestJson,
    success: TemplatesDiffWorkspace200,
    error: [
      TemplatesDiffWorkspace400.pipe(HttpApiSchema.status(400)),
      TemplatesDiffWorkspace401.pipe(HttpApiSchema.status(401)),
      TemplatesDiffWorkspace403.pipe(HttpApiSchema.status(403)),
      TemplatesDiffWorkspace404.pipe(HttpApiSchema.status(404)),
      TemplatesDiffWorkspace409.pipe(HttpApiSchema.status(409)),
      TemplatesDiffWorkspace422.pipe(HttpApiSchema.status(422)),
      TemplatesDiffWorkspace500,
      TemplatesDiffWorkspace503.pipe(HttpApiSchema.status(503)),
      TemplatesDiffWorkspace504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.diffWorkspace")
    .annotate(OpenApi.Summary, "Diff a template project workspace")
    .annotate(
      OpenApi.Description,
      "Returns exact added, modified, and deleted project files against the current Git base commit.",
    ))();
export const TemplatesRenderWorkspaceFixtureEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("templatesRenderWorkspaceFixture", "/v1/templates/:id/workspace/fixtures", {
    params: TemplatesRenderWorkspaceFixturePathParams,
    payload: TemplatesRenderWorkspaceFixtureRequestJson,
    success: TemplatesRenderWorkspaceFixture200,
    error: [
      TemplatesRenderWorkspaceFixture400.pipe(HttpApiSchema.status(400)),
      TemplatesRenderWorkspaceFixture401.pipe(HttpApiSchema.status(401)),
      TemplatesRenderWorkspaceFixture403.pipe(HttpApiSchema.status(403)),
      TemplatesRenderWorkspaceFixture404.pipe(HttpApiSchema.status(404)),
      TemplatesRenderWorkspaceFixture409.pipe(HttpApiSchema.status(409)),
      TemplatesRenderWorkspaceFixture422.pipe(HttpApiSchema.status(422)),
      TemplatesRenderWorkspaceFixture500,
      TemplatesRenderWorkspaceFixture503.pipe(HttpApiSchema.status(503)),
      TemplatesRenderWorkspaceFixture504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.renderWorkspaceFixture")
    .annotate(OpenApi.Summary, "Render a declared template workspace fixture")
    .annotate(
      OpenApi.Description,
      "Renders one of the named inputs the template declares against the current effective workspace tree. Only declared fixtures render here; arbitrary input renders against a publication.",
    ))();
export const TemplatesWorkspaceHistoryEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("templatesWorkspaceHistory", "/v1/templates/:id/workspace/history", {
    params: TemplatesWorkspaceHistoryPathParams,
    query: TemplatesWorkspaceHistoryQuery,
    success: TemplatesWorkspaceHistory200,
    error: [
      TemplatesWorkspaceHistory400.pipe(HttpApiSchema.status(400)),
      TemplatesWorkspaceHistory401.pipe(HttpApiSchema.status(401)),
      TemplatesWorkspaceHistory403.pipe(HttpApiSchema.status(403)),
      TemplatesWorkspaceHistory404.pipe(HttpApiSchema.status(404)),
      TemplatesWorkspaceHistory409.pipe(HttpApiSchema.status(409)),
      TemplatesWorkspaceHistory422.pipe(HttpApiSchema.status(422)),
      TemplatesWorkspaceHistory500,
      TemplatesWorkspaceHistory503.pipe(HttpApiSchema.status(503)),
      TemplatesWorkspaceHistory504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.workspaceHistory")
    .annotate(OpenApi.Summary, "List template project commit history")
    .annotate(
      OpenApi.Description,
      "Returns recent history from the template repository's default branch.",
    ))();
export const TemplatesAttachWorkspaceResourceEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post(
    "templatesAttachWorkspaceResource",
    "/v1/templates/:id/workspace/resources",
    {
      params: TemplatesAttachWorkspaceResourcePathParams,
      headers: TemplatesAttachWorkspaceResourceHeaders,
      payload: TemplatesAttachWorkspaceResourceRequestJson,
      success: TemplatesAttachWorkspaceResource200,
      error: [
        TemplatesAttachWorkspaceResource400.pipe(HttpApiSchema.status(400)),
        TemplatesAttachWorkspaceResource401.pipe(HttpApiSchema.status(401)),
        TemplatesAttachWorkspaceResource403.pipe(HttpApiSchema.status(403)),
        TemplatesAttachWorkspaceResource404.pipe(HttpApiSchema.status(404)),
        TemplatesAttachWorkspaceResource409.pipe(HttpApiSchema.status(409)),
        TemplatesAttachWorkspaceResource422.pipe(HttpApiSchema.status(422)),
        TemplatesAttachWorkspaceResource500,
        TemplatesAttachWorkspaceResource503.pipe(HttpApiSchema.status(503)),
        TemplatesAttachWorkspaceResource504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.attachWorkspaceResource")
    .annotate(OpenApi.Summary, "Attach a template workspace resource")
    .annotate(
      OpenApi.Description,
      "Adds or replaces one bounded persistent read-only resource and advances the workspace revision.",
    ))();
export const TemplatesRemoveWorkspaceResourceEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post(
    "templatesRemoveWorkspaceResource",
    "/v1/templates/:id/workspace/resources/:resourceId/remove",
    {
      params: TemplatesRemoveWorkspaceResourcePathParams,
      headers: TemplatesRemoveWorkspaceResourceHeaders,
      payload: TemplatesRemoveWorkspaceResourceRequestJson,
      success: TemplatesRemoveWorkspaceResource200,
      error: [
        TemplatesRemoveWorkspaceResource400.pipe(HttpApiSchema.status(400)),
        TemplatesRemoveWorkspaceResource401.pipe(HttpApiSchema.status(401)),
        TemplatesRemoveWorkspaceResource403.pipe(HttpApiSchema.status(403)),
        TemplatesRemoveWorkspaceResource404.pipe(HttpApiSchema.status(404)),
        TemplatesRemoveWorkspaceResource409.pipe(HttpApiSchema.status(409)),
        TemplatesRemoveWorkspaceResource422.pipe(HttpApiSchema.status(422)),
        TemplatesRemoveWorkspaceResource500,
        TemplatesRemoveWorkspaceResource503.pipe(HttpApiSchema.status(503)),
        TemplatesRemoveWorkspaceResource504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.removeWorkspaceResource")
    .annotate(OpenApi.Summary, "Remove a template workspace resource")
    .annotate(
      OpenApi.Description,
      "Removes one persistent resource from mounted context and advances the workspace revision.",
    ))();
export const TemplatesRestoreWorkspaceEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("templatesRestoreWorkspace", "/v1/templates/:id/workspace/restore", {
    params: TemplatesRestoreWorkspacePathParams,
    headers: TemplatesRestoreWorkspaceHeaders,
    payload: TemplatesRestoreWorkspaceRequestJson,
    success: TemplatesRestoreWorkspace200,
    error: [
      TemplatesRestoreWorkspace400.pipe(HttpApiSchema.status(400)),
      TemplatesRestoreWorkspace401.pipe(HttpApiSchema.status(401)),
      TemplatesRestoreWorkspace403.pipe(HttpApiSchema.status(403)),
      TemplatesRestoreWorkspace404.pipe(HttpApiSchema.status(404)),
      TemplatesRestoreWorkspace409.pipe(HttpApiSchema.status(409)),
      TemplatesRestoreWorkspace422.pipe(HttpApiSchema.status(422)),
      TemplatesRestoreWorkspace500,
      TemplatesRestoreWorkspace503.pipe(HttpApiSchema.status(503)),
      TemplatesRestoreWorkspace504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.restoreWorkspace")
    .annotate(OpenApi.Summary, "Stage a historical template project tree")
    .annotate(
      OpenApi.Description,
      "Builds the template entry before atomically staging a reachable historical commit and its emitted source; a later Save appends a new commit without rewriting branch history.",
    ))();
export const TemplatesSaveWorkspaceEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("templatesSaveWorkspace", "/v1/templates/:id/workspace/save", {
    params: TemplatesSaveWorkspacePathParams,
    headers: TemplatesSaveWorkspaceHeaders,
    payload: TemplatesSaveWorkspaceRequestJson,
    success: TemplatesSaveWorkspace200,
    error: [
      TemplatesSaveWorkspace400.pipe(HttpApiSchema.status(400)),
      TemplatesSaveWorkspace401.pipe(HttpApiSchema.status(401)),
      TemplatesSaveWorkspace403.pipe(HttpApiSchema.status(403)),
      TemplatesSaveWorkspace404.pipe(HttpApiSchema.status(404)),
      TemplatesSaveWorkspace409.pipe(HttpApiSchema.status(409)),
      TemplatesSaveWorkspace422.pipe(HttpApiSchema.status(422)),
      TemplatesSaveWorkspace500,
      TemplatesSaveWorkspace503.pipe(HttpApiSchema.status(503)),
      TemplatesSaveWorkspace504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.saveWorkspace")
    .annotate(OpenApi.Summary, "Save a template project workspace")
    .annotate(
      OpenApi.Description,
      "Validates the effective project tree and saves it as one Git commit on the template repository's default branch.",
    ))();
export const TemplatesListFamiliesEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("templatesListFamilies", "/v1/templates/families", {
    query: TemplatesListFamiliesQuery,
    success: TemplatesListFamilies200,
    error: [
      TemplatesListFamilies400.pipe(HttpApiSchema.status(400)),
      TemplatesListFamilies401.pipe(HttpApiSchema.status(401)),
      TemplatesListFamilies403.pipe(HttpApiSchema.status(403)),
      TemplatesListFamilies422.pipe(HttpApiSchema.status(422)),
      TemplatesListFamilies500,
      TemplatesListFamilies504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.listFamilies")
    .annotate(OpenApi.Summary, "List template families")
    .annotate(
      OpenApi.Description,
      "Returns the organization's template families with their members, newest first. Pass `nextCursor` back as `cursor` for the next page; it is null on the last page.",
    ))();
export const TemplatesCreateFamilyEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("templatesCreateFamily", "/v1/templates/families", {
    payload: TemplatesCreateFamilyRequestJson,
    success: TemplatesCreateFamily201.pipe(HttpApiSchema.status(201)),
    error: [
      TemplatesCreateFamily400.pipe(HttpApiSchema.status(400)),
      TemplatesCreateFamily401.pipe(HttpApiSchema.status(401)),
      TemplatesCreateFamily403.pipe(HttpApiSchema.status(403)),
      TemplatesCreateFamily404.pipe(HttpApiSchema.status(404)),
      TemplatesCreateFamily422.pipe(HttpApiSchema.status(422)),
      TemplatesCreateFamily500,
      TemplatesCreateFamily504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.createFamily")
    .annotate(OpenApi.Summary, "Create a template family")
    .annotate(
      OpenApi.Description,
      "Creates an empty template family with the supplied name, in `namespaceId` or at organization level, and returns it with status 201.",
    ))();
export const TemplatesGetFamilyEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("templatesGetFamily", "/v1/templates/families/:id", {
    params: TemplatesGetFamilyPathParams,
    success: TemplatesGetFamily200,
    error: [
      TemplatesGetFamily400.pipe(HttpApiSchema.status(400)),
      TemplatesGetFamily401.pipe(HttpApiSchema.status(401)),
      TemplatesGetFamily403.pipe(HttpApiSchema.status(403)),
      TemplatesGetFamily404.pipe(HttpApiSchema.status(404)),
      TemplatesGetFamily422.pipe(HttpApiSchema.status(422)),
      TemplatesGetFamily500,
      TemplatesGetFamily504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.getFamily")
    .annotate(OpenApi.Summary, "Get a template family")
    .annotate(
      OpenApi.Description,
      "Returns a template family and its channel-specific member templates.",
    ))();
export const TemplatesDeleteFamilyEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.delete("templatesDeleteFamily", "/v1/templates/families/:id", {
    params: TemplatesDeleteFamilyPathParams,
    success: TemplatesDeleteFamily200,
    error: [
      TemplatesDeleteFamily400.pipe(HttpApiSchema.status(400)),
      TemplatesDeleteFamily401.pipe(HttpApiSchema.status(401)),
      TemplatesDeleteFamily403.pipe(HttpApiSchema.status(403)),
      TemplatesDeleteFamily404.pipe(HttpApiSchema.status(404)),
      TemplatesDeleteFamily409.pipe(HttpApiSchema.status(409)),
      TemplatesDeleteFamily422.pipe(HttpApiSchema.status(422)),
      TemplatesDeleteFamily500,
      TemplatesDeleteFamily504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.deleteFamily")
    .annotate(OpenApi.Summary, "Delete a template family")
    .annotate(
      OpenApi.Description,
      "Deletes a template family without deleting its member templates.",
    ))();
export const TemplatesRenameFamilyEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.patch("templatesRenameFamily", "/v1/templates/families/:id", {
    params: TemplatesRenameFamilyPathParams,
    payload: TemplatesRenameFamilyRequestJson,
    success: TemplatesRenameFamily200,
    error: [
      TemplatesRenameFamily400.pipe(HttpApiSchema.status(400)),
      TemplatesRenameFamily401.pipe(HttpApiSchema.status(401)),
      TemplatesRenameFamily403.pipe(HttpApiSchema.status(403)),
      TemplatesRenameFamily404.pipe(HttpApiSchema.status(404)),
      TemplatesRenameFamily422.pipe(HttpApiSchema.status(422)),
      TemplatesRenameFamily500,
      TemplatesRenameFamily504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.renameFamily")
    .annotate(OpenApi.Summary, "Rename a template family")
    .annotate(
      OpenApi.Description,
      "Changes a template family's name and returns the updated family.",
    ))();
export const TemplatesAttachFamilyMemberEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post(
    "templatesAttachFamilyMember",
    "/v1/templates/families/:id/members/:templateId",
    {
      params: TemplatesAttachFamilyMemberPathParams,
      success: TemplatesAttachFamilyMember200,
      error: [
        TemplatesAttachFamilyMember400.pipe(HttpApiSchema.status(400)),
        TemplatesAttachFamilyMember401.pipe(HttpApiSchema.status(401)),
        TemplatesAttachFamilyMember403.pipe(HttpApiSchema.status(403)),
        TemplatesAttachFamilyMember404.pipe(HttpApiSchema.status(404)),
        TemplatesAttachFamilyMember409.pipe(HttpApiSchema.status(409)),
        TemplatesAttachFamilyMember422.pipe(HttpApiSchema.status(422)),
        TemplatesAttachFamilyMember500,
        TemplatesAttachFamilyMember504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.attachFamilyMember")
    .annotate(OpenApi.Summary, "Attach a template to a family")
    .annotate(
      OpenApi.Description,
      "Adds an existing template as a channel member of the family and returns the updated family. The template must be in the family's namespace; another namespace's template answers 409.",
    ))();
export const TemplatesDetachFamilyMemberEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.delete(
    "templatesDetachFamilyMember",
    "/v1/templates/families/:id/members/:templateId",
    {
      params: TemplatesDetachFamilyMemberPathParams,
      success: TemplatesDetachFamilyMember200,
      error: [
        TemplatesDetachFamilyMember400.pipe(HttpApiSchema.status(400)),
        TemplatesDetachFamilyMember401.pipe(HttpApiSchema.status(401)),
        TemplatesDetachFamilyMember403.pipe(HttpApiSchema.status(403)),
        TemplatesDetachFamilyMember404.pipe(HttpApiSchema.status(404)),
        TemplatesDetachFamilyMember409.pipe(HttpApiSchema.status(409)),
        TemplatesDetachFamilyMember422.pipe(HttpApiSchema.status(422)),
        TemplatesDetachFamilyMember500,
        TemplatesDetachFamilyMember504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.detachFamilyMember")
    .annotate(OpenApi.Summary, "Detach a template from a family")
    .annotate(
      OpenApi.Description,
      "Removes a member template from the family without deleting the template.",
    ))();
export const TemplatesCreateFamilyFromTemplateEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post(
    "templatesCreateFamilyFromTemplate",
    "/v1/templates/families/from-template/:templateId",
    {
      params: TemplatesCreateFamilyFromTemplatePathParams,
      payload: TemplatesCreateFamilyFromTemplateRequestJson,
      success: TemplatesCreateFamilyFromTemplate201.pipe(HttpApiSchema.status(201)),
      error: [
        TemplatesCreateFamilyFromTemplate400.pipe(HttpApiSchema.status(400)),
        TemplatesCreateFamilyFromTemplate401.pipe(HttpApiSchema.status(401)),
        TemplatesCreateFamilyFromTemplate403.pipe(HttpApiSchema.status(403)),
        TemplatesCreateFamilyFromTemplate404.pipe(HttpApiSchema.status(404)),
        TemplatesCreateFamilyFromTemplate409.pipe(HttpApiSchema.status(409)),
        TemplatesCreateFamilyFromTemplate422.pipe(HttpApiSchema.status(422)),
        TemplatesCreateFamilyFromTemplate500,
        TemplatesCreateFamilyFromTemplate504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.createFamilyFromTemplate")
    .annotate(OpenApi.Summary, "Create a family from a template")
    .annotate(
      OpenApi.Description,
      "Creates a template family containing the specified template, in that template's namespace, and returns the new family with status 201.",
    ))();
export const TemplatesCreateFromBriefEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("templatesCreateFromBrief", "/v1/templates/from-brief", {
    headers: TemplatesCreateFromBriefHeaders,
    payload: TemplatesCreateFromBriefRequestJson,
    success: TemplatesCreateFromBrief201.pipe(HttpApiSchema.status(201)),
    error: [
      TemplatesCreateFromBrief400.pipe(HttpApiSchema.status(400)),
      TemplatesCreateFromBrief401.pipe(HttpApiSchema.status(401)),
      TemplatesCreateFromBrief403.pipe(HttpApiSchema.status(403)),
      TemplatesCreateFromBrief404.pipe(HttpApiSchema.status(404)),
      TemplatesCreateFromBrief409.pipe(HttpApiSchema.status(409)),
      TemplatesCreateFromBrief422.pipe(HttpApiSchema.status(422)),
      TemplatesCreateFromBrief500,
      TemplatesCreateFromBrief503.pipe(HttpApiSchema.status(503)),
      TemplatesCreateFromBrief504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.createFromBrief")
    .annotate(OpenApi.Summary, "Create a template from a brief")
    .annotate(
      OpenApi.Description,
      'Creates an email template project (or a WhatsApp one, with `channel: "whatsapp"`) from the gallery design that best fits a brief (the first of `POST /v1/templates/suggestions`, or the `galleryTemplateId` you name) and returns it with status 201, the design it started from, the other suggestions, any company email the brief named, and the request that makes the template assistant adapt the design. The assistant runs when that request is sent in the editor; an agent of your own adapts the design through the workspace endpoints instead.',
    ))();
export const TemplatesCreateFromWebsiteEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("templatesCreateFromWebsite", "/v1/templates/from-website", {
    headers: TemplatesCreateFromWebsiteHeaders,
    payload: TemplatesCreateFromWebsiteRequestJson,
    success: TemplatesCreateFromWebsite201.pipe(HttpApiSchema.status(201)),
    error: [
      TemplatesCreateFromWebsite400.pipe(HttpApiSchema.status(400)),
      TemplatesCreateFromWebsite401.pipe(HttpApiSchema.status(401)),
      TemplatesCreateFromWebsite403.pipe(HttpApiSchema.status(403)),
      TemplatesCreateFromWebsite404.pipe(HttpApiSchema.status(404)),
      TemplatesCreateFromWebsite409.pipe(HttpApiSchema.status(409)),
      TemplatesCreateFromWebsite422.pipe(HttpApiSchema.status(422)),
      TemplatesCreateFromWebsite500,
      TemplatesCreateFromWebsite503.pipe(HttpApiSchema.status(503)),
      TemplatesCreateFromWebsite504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.createFromWebsite")
    .annotate(OpenApi.Summary, "Create a template from a website")
    .annotate(
      OpenApi.Description,
      "Checks that the website is a public page Samva can read, creates an email template project from Samva's canonical starter, and returns the template with status 201 and the request that makes the template assistant match the site. The assistant runs when the request is sent in the editor; it rebuilds the project's theme and components from the site and proposes a brand that applies only after the customer approves it. A 422 names why the site cannot be matched: not a web address, not public, no answer, a missing page, refused automated visits, or not a web page.",
    ))();
export const TemplatesListProjectsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("templatesListProjects", "/v1/templates/projects", {
    query: TemplatesListProjectsQuery,
    success: TemplatesListProjects200,
    error: [
      TemplatesListProjects400.pipe(HttpApiSchema.status(400)),
      TemplatesListProjects401.pipe(HttpApiSchema.status(401)),
      TemplatesListProjects403.pipe(HttpApiSchema.status(403)),
      TemplatesListProjects422.pipe(HttpApiSchema.status(422)),
      TemplatesListProjects500,
      TemplatesListProjects504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.listProjects")
    .annotate(OpenApi.Summary, "List template projects")
    .annotate(
      OpenApi.Description,
      "Returns template projects, newest first, including those that hold no templates. Pass `nextCursor` back as `cursor` for the next page; it is null on the last page.",
    ))();
export const TemplatesGetProjectEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("templatesGetProject", "/v1/templates/projects/:id", {
    params: TemplatesGetProjectPathParams,
    success: TemplatesGetProject200,
    error: [
      TemplatesGetProject400.pipe(HttpApiSchema.status(400)),
      TemplatesGetProject401.pipe(HttpApiSchema.status(401)),
      TemplatesGetProject403.pipe(HttpApiSchema.status(403)),
      TemplatesGetProject404.pipe(HttpApiSchema.status(404)),
      TemplatesGetProject422.pipe(HttpApiSchema.status(422)),
      TemplatesGetProject500,
      TemplatesGetProject504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.getProject")
    .annotate(OpenApi.Summary, "Get a template project")
    .annotate(
      OpenApi.Description,
      "Returns one template project and whether it is active or archived. List its templates with `GET /v1/templates?projectId={id}`.",
    ))();
export const TemplatesDeleteProjectEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.delete("templatesDeleteProject", "/v1/templates/projects/:id", {
    params: TemplatesDeleteProjectPathParams,
    success: TemplatesDeleteProject200,
    error: [
      TemplatesDeleteProject400.pipe(HttpApiSchema.status(400)),
      TemplatesDeleteProject401.pipe(HttpApiSchema.status(401)),
      TemplatesDeleteProject403.pipe(HttpApiSchema.status(403)),
      TemplatesDeleteProject404.pipe(HttpApiSchema.status(404)),
      TemplatesDeleteProject409.pipe(HttpApiSchema.status(409)),
      TemplatesDeleteProject422.pipe(HttpApiSchema.status(422)),
      TemplatesDeleteProject500,
      TemplatesDeleteProject504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.deleteProject")
    .annotate(OpenApi.Summary, "Permanently delete a template project")
    .annotate(
      OpenApi.Description,
      "Permanently deletes the project and every template in it. An archived project must be restored first. Refuses with 409 and reference kind/id pairs while any entry or the project is in use. Repository, workspace, conversations, draft assets, publications and previews are removed through durable cleanup. Sent-message history keeps its snapshots. Newsletter issue projects can only be removed through their topic.",
    ))();
export const TemplatesPreviewProjectArchiveEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("templatesPreviewProjectArchive", "/v1/templates/projects/:id/archive", {
    params: TemplatesPreviewProjectArchivePathParams,
    success: TemplatesPreviewProjectArchive200,
    error: [
      TemplatesPreviewProjectArchive400.pipe(HttpApiSchema.status(400)),
      TemplatesPreviewProjectArchive401.pipe(HttpApiSchema.status(401)),
      TemplatesPreviewProjectArchive403.pipe(HttpApiSchema.status(403)),
      TemplatesPreviewProjectArchive404.pipe(HttpApiSchema.status(404)),
      TemplatesPreviewProjectArchive409.pipe(HttpApiSchema.status(409)),
      TemplatesPreviewProjectArchive422.pipe(HttpApiSchema.status(422)),
      TemplatesPreviewProjectArchive500,
      TemplatesPreviewProjectArchive503.pipe(HttpApiSchema.status(503)),
      TemplatesPreviewProjectArchive504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.previewProjectArchive")
    .annotate(OpenApi.Summary, "Preview archiving a template project")
    .annotate(
      OpenApi.Description,
      "Returns what keeps the project from being archived, the version each of its templates keeps sending, and what uses them. Changes nothing.",
    ))();
export const TemplatesArchiveProjectEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("templatesArchiveProject", "/v1/templates/projects/:id/archive", {
    params: TemplatesArchiveProjectPathParams,
    payload: TemplatesArchiveProjectRequestJson,
    success: TemplatesArchiveProject200,
    error: [
      TemplatesArchiveProject400.pipe(HttpApiSchema.status(400)),
      TemplatesArchiveProject401.pipe(HttpApiSchema.status(401)),
      TemplatesArchiveProject403.pipe(HttpApiSchema.status(403)),
      TemplatesArchiveProject404.pipe(HttpApiSchema.status(404)),
      TemplatesArchiveProject409.pipe(HttpApiSchema.status(409)),
      TemplatesArchiveProject422.pipe(HttpApiSchema.status(422)),
      TemplatesArchiveProject500,
      TemplatesArchiveProject503.pipe(HttpApiSchema.status(503)),
      TemplatesArchiveProject504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.archiveProject")
    .annotate(OpenApi.Summary, "Archive a template project")
    .annotate(
      OpenApi.Description,
      "Closes the project to edits, saves, publishing, new templates and write access to its Git repository, and keeps everything in it. Its templates still send by id and slug, and scheduled messages, campaigns and journeys keep the versions they use. Unsaved changes, conflicts, an unfinished save, or a share link answer 409 and change nothing: finish or delete them first. When a Git credential handed out earlier may still work, the project closes now and `retryAt` says when the same request finishes the archive.",
    ))();
export const TemplatesAddEntryEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("templatesAddEntry", "/v1/templates/projects/:id/entries", {
    params: TemplatesAddEntryPathParams,
    payload: TemplatesAddEntryRequestJson,
    success: TemplatesAddEntry201.pipe(HttpApiSchema.status(201)),
    error: [
      TemplatesAddEntry400.pipe(HttpApiSchema.status(400)),
      TemplatesAddEntry401.pipe(HttpApiSchema.status(401)),
      TemplatesAddEntry403.pipe(HttpApiSchema.status(403)),
      TemplatesAddEntry404.pipe(HttpApiSchema.status(404)),
      TemplatesAddEntry409.pipe(HttpApiSchema.status(409)),
      TemplatesAddEntry422.pipe(HttpApiSchema.status(422)),
      TemplatesAddEntry500,
      TemplatesAddEntry503.pipe(HttpApiSchema.status(503)),
      TemplatesAddEntry504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.addEntry")
    .annotate(OpenApi.Summary, "Add a template entry")
    .annotate(
      OpenApi.Description,
      "Registers `templates/<name>/email.html` or `templates/<name>/whatsapp.html` in an existing project as a template and returns status 201. `emails/` works as the first folder too. The file name states the channel, and the file can still be unwritten. Publishing reads it from the saved commit. Repeating the call with the same entry path, name, and slug returns the existing template.",
    ))();
export const TemplatesProjectHistoryEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("templatesProjectHistory", "/v1/templates/projects/:id/history", {
    params: TemplatesProjectHistoryPathParams,
    query: TemplatesProjectHistoryQuery,
    success: TemplatesProjectHistory200,
    error: [
      TemplatesProjectHistory400.pipe(HttpApiSchema.status(400)),
      TemplatesProjectHistory401.pipe(HttpApiSchema.status(401)),
      TemplatesProjectHistory403.pipe(HttpApiSchema.status(403)),
      TemplatesProjectHistory404.pipe(HttpApiSchema.status(404)),
      TemplatesProjectHistory409.pipe(HttpApiSchema.status(409)),
      TemplatesProjectHistory422.pipe(HttpApiSchema.status(422)),
      TemplatesProjectHistory500,
      TemplatesProjectHistory503.pipe(HttpApiSchema.status(503)),
      TemplatesProjectHistory504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.projectHistory")
    .annotate(OpenApi.Summary, "List a template project's commits")
    .annotate(
      OpenApi.Description,
      "Returns recent commits on the project's default branch, for archived projects too. Reading them opens no workspace and changes nothing, so a project whose workspace was never opened answers 409.",
    ))();
export const TemplatesRestoreProjectEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("templatesRestoreProject", "/v1/templates/projects/:id/restore", {
    params: TemplatesRestoreProjectPathParams,
    payload: TemplatesRestoreProjectRequestJson,
    success: TemplatesRestoreProject200,
    error: [
      TemplatesRestoreProject400.pipe(HttpApiSchema.status(400)),
      TemplatesRestoreProject401.pipe(HttpApiSchema.status(401)),
      TemplatesRestoreProject403.pipe(HttpApiSchema.status(403)),
      TemplatesRestoreProject404.pipe(HttpApiSchema.status(404)),
      TemplatesRestoreProject409.pipe(HttpApiSchema.status(409)),
      TemplatesRestoreProject422.pipe(HttpApiSchema.status(422)),
      TemplatesRestoreProject500,
      TemplatesRestoreProject503.pipe(HttpApiSchema.status(503)),
      TemplatesRestoreProject504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.restoreProject")
    .annotate(OpenApi.Summary, "Restore an archived template project")
    .annotate(
      OpenApi.Description,
      "Opens an archived project to changes again, with the same id, files and versions. It publishes nothing, moves no branch, and brings back no Git credential or share link. To go back to an earlier version of its files, use `POST /v1/templates/{id}/workspace/restore` instead.",
    ))();
export const TemplatesSuggestStartersEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("templatesSuggestStarters", "/v1/templates/suggestions", {
    payload: TemplatesSuggestStartersRequestJson,
    success: TemplatesSuggestStarters200,
    error: [
      TemplatesSuggestStarters400.pipe(HttpApiSchema.status(400)),
      TemplatesSuggestStarters401.pipe(HttpApiSchema.status(401)),
      TemplatesSuggestStarters403.pipe(HttpApiSchema.status(403)),
      TemplatesSuggestStarters422.pipe(HttpApiSchema.status(422)),
      TemplatesSuggestStarters500,
      TemplatesSuggestStarters504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templates.suggestStarters")
    .annotate(OpenApi.Summary, "Suggest designs for a brief")
    .annotate(
      OpenApi.Description,
      "Ranks Samva's gallery designs for a brief and returns the three to start a new email from (or, with `channel: \"whatsapp\"`, Samva's WhatsApp starters), best first, each with the `galleryTemplateId` that creates a template from it. When the brief names a company's email, `recreation` says whether the gallery recreates that kind of email from it, recreates another kind (start from it for the look), or has none. The ranking is deterministic: the same brief returns the same designs.",
    ))();
