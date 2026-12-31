// Auto-generated from OpenAPI; do not edit.

import { HttpApiEndpoint, HttpApiSchema, OpenApi } from "effect/http-api";
import * as Schema from "effect/Schema";

import {
  ApiKeySecurityMiddleware,
  BrandId,
  CampaignId,
  CampaignLatestRun,
  ConflictError,
  ForbiddenError,
  GatewayTimeoutError,
  InternalError,
  JsonValue,
  MalformedRequestError,
  NewsletterId,
  OrganizationId,
  ResourceNotFoundError,
  ServiceUnavailableError,
  TemplateProjectId,
  TemplateSourceError,
  UnauthorizedError,
  UserId,
  ValidationError,
} from "./shared";

export type NewsletterIssueVersion = {
  readonly number: number;
  readonly commit: string;
  readonly message: string;
  readonly committedAt: string;
};
export const NewsletterIssueVersion = /* @__PURE__ */ (() =>
  Schema.Struct({
    number: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    commit: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
    message: Schema.String,
    committedAt: Schema.String,
  }).annotate({ identifier: "NewsletterIssueVersion" }))();
export type NewsletterIssueDocument = {
  readonly projectId: TemplateProjectId;
  readonly revision: string;
  readonly path: string;
  readonly content: string;
};
export const NewsletterIssueDocument = /* @__PURE__ */ (() =>
  Schema.Struct({
    projectId: TemplateProjectId,
    revision: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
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
    content: Schema.String,
  }).annotate({ identifier: "NewsletterIssueDocument" }))();
export type NewsletterIssueVersionDocument = {
  readonly projectId: TemplateProjectId;
  readonly path: string;
  readonly commit: string;
  readonly content: string;
};
export const NewsletterIssueVersionDocument = /* @__PURE__ */ (() =>
  Schema.Struct({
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
    commit: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
    content: Schema.String,
  }).annotate({ identifier: "NewsletterIssueVersionDocument" }))();
export type NewsletterIssueSend = {
  readonly campaignId: CampaignId;
  readonly run: CampaignLatestRun;
};
export const NewsletterIssueSend = /* @__PURE__ */ (() =>
  Schema.Struct({ campaignId: CampaignId, run: CampaignLatestRun }).annotate({
    identifier: "NewsletterIssueSend",
  }))();
export type NewsletterIssueVersionSend = {
  readonly campaignId: CampaignId;
  readonly run: CampaignLatestRun;
  readonly commit: string;
  readonly version: number | null;
};
export const NewsletterIssueVersionSend = /* @__PURE__ */ (() =>
  Schema.Struct({
    campaignId: CampaignId,
    run: CampaignLatestRun,
    commit: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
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
    ]),
  }).annotate({ identifier: "NewsletterIssueVersionSend" }))();
export type NewsletterIssueListItem = {
  readonly path: string;
  readonly title: string | null;
  readonly latestSend: NewsletterIssueSend | null;
};
export const NewsletterIssueListItem = /* @__PURE__ */ (() =>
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
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
    title: Schema.Union([Schema.String, Schema.Null]),
    latestSend: Schema.Union([NewsletterIssueSend, Schema.Null]),
  }).annotate({ identifier: "NewsletterIssueListItem" }))();
export type NewsletterIssueVersions = {
  readonly projectId: TemplateProjectId;
  readonly path: string;
  readonly head: string;
  readonly total: number;
  readonly items: globalThis.ReadonlyArray<NewsletterIssueVersion>;
  readonly sends: globalThis.ReadonlyArray<NewsletterIssueVersionSend>;
};
export const NewsletterIssueVersions = /* @__PURE__ */ (() =>
  Schema.Struct({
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
    head: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
    total: Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
    items: Schema.Array(NewsletterIssueVersion),
    sends: Schema.Array(NewsletterIssueVersionSend).annotate({
      description:
        "Every run of the issue, newest first, whichever versions this page lists. At most 100: runs that reached someone or still may are kept ahead of those that ended with nobody.",
    }),
  }).annotate({ identifier: "NewsletterIssueVersions" }))();
export type NewsletterIssueList = {
  readonly projectId: TemplateProjectId | null;
  readonly revision: string | null;
  readonly items: globalThis.ReadonlyArray<NewsletterIssueListItem>;
};
export const NewsletterIssueList = /* @__PURE__ */ (() =>
  Schema.Struct({
    projectId: Schema.Union([TemplateProjectId, Schema.Null]),
    revision: Schema.Union([
      Schema.String.check(
        Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
        ),
      Schema.Null,
    ]),
    items: Schema.Array(NewsletterIssueListItem),
  }).annotate({ identifier: "NewsletterIssueList" }))();
export type NewsletterIssuesListPathParams = { readonly id: NewsletterId };
export const NewsletterIssuesListPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: NewsletterId }))();
export type NewsletterIssuesList200 = NewsletterIssueList;
export const NewsletterIssuesList200 = NewsletterIssueList;
export type NewsletterIssuesList400 = MalformedRequestError;
export const NewsletterIssuesList400 = MalformedRequestError;
export type NewsletterIssuesList401 = UnauthorizedError;
export const NewsletterIssuesList401 = UnauthorizedError;
export type NewsletterIssuesList403 = ForbiddenError;
export const NewsletterIssuesList403 = ForbiddenError;
export type NewsletterIssuesList404 = ResourceNotFoundError;
export const NewsletterIssuesList404 = ResourceNotFoundError;
export type NewsletterIssuesList409 = ConflictError;
export const NewsletterIssuesList409 = ConflictError;
export type NewsletterIssuesList422 = TemplateSourceError | ValidationError;
export const NewsletterIssuesList422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type NewsletterIssuesList500 = InternalError;
export const NewsletterIssuesList500 = InternalError;
export type NewsletterIssuesList503 = ServiceUnavailableError;
export const NewsletterIssuesList503 = ServiceUnavailableError;
export type NewsletterIssuesList504 = GatewayTimeoutError;
export const NewsletterIssuesList504 = GatewayTimeoutError;
export type NewsletterIssuesCreatePathParams = { readonly id: NewsletterId };
export const NewsletterIssuesCreatePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: NewsletterId }))();
export type NewsletterIssuesCreateHeaders = { readonly "idempotency-key"?: string };
export const NewsletterIssuesCreateHeaders = /* @__PURE__ */ (() =>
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
export type NewsletterIssuesCreateRequestJson = {
  readonly path: string;
  readonly content: string;
  readonly expectedRevision?: string | null;
};
export const NewsletterIssuesCreateRequestJson = /* @__PURE__ */ (() =>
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
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
    content: Schema.String,
    expectedRevision: Schema.optionalKey(
      Schema.Union([
        Schema.String.check(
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
        Schema.Null,
      ]),
    ),
  }))();
export type NewsletterIssuesCreate200 = {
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
export const NewsletterIssuesCreate200 = /* @__PURE__ */ (() =>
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
export type NewsletterIssuesCreate400 = MalformedRequestError;
export const NewsletterIssuesCreate400 = MalformedRequestError;
export type NewsletterIssuesCreate401 = UnauthorizedError;
export const NewsletterIssuesCreate401 = UnauthorizedError;
export type NewsletterIssuesCreate403 = ForbiddenError;
export const NewsletterIssuesCreate403 = ForbiddenError;
export type NewsletterIssuesCreate404 = ResourceNotFoundError;
export const NewsletterIssuesCreate404 = ResourceNotFoundError;
export type NewsletterIssuesCreate409 = ConflictError;
export const NewsletterIssuesCreate409 = ConflictError;
export type NewsletterIssuesCreate422 = TemplateSourceError | ValidationError;
export const NewsletterIssuesCreate422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type NewsletterIssuesCreate500 = InternalError;
export const NewsletterIssuesCreate500 = InternalError;
export type NewsletterIssuesCreate503 = ServiceUnavailableError;
export const NewsletterIssuesCreate503 = ServiceUnavailableError;
export type NewsletterIssuesCreate504 = GatewayTimeoutError;
export const NewsletterIssuesCreate504 = GatewayTimeoutError;
export type NewsletterIssuesUpdatePathParams = { readonly id: NewsletterId };
export const NewsletterIssuesUpdatePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: NewsletterId }))();
export type NewsletterIssuesUpdateHeaders = { readonly "idempotency-key"?: string };
export const NewsletterIssuesUpdateHeaders = /* @__PURE__ */ (() =>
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
export type NewsletterIssuesUpdateRequestJson = {
  readonly path: string;
  readonly content: string;
  readonly expectedRevision: string;
};
export const NewsletterIssuesUpdateRequestJson = /* @__PURE__ */ (() =>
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
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
    content: Schema.String,
    expectedRevision: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
  }))();
export type NewsletterIssuesUpdate200 = {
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
export const NewsletterIssuesUpdate200 = /* @__PURE__ */ (() =>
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
export type NewsletterIssuesUpdate400 = MalformedRequestError;
export const NewsletterIssuesUpdate400 = MalformedRequestError;
export type NewsletterIssuesUpdate401 = UnauthorizedError;
export const NewsletterIssuesUpdate401 = UnauthorizedError;
export type NewsletterIssuesUpdate403 = ForbiddenError;
export const NewsletterIssuesUpdate403 = ForbiddenError;
export type NewsletterIssuesUpdate404 = ResourceNotFoundError;
export const NewsletterIssuesUpdate404 = ResourceNotFoundError;
export type NewsletterIssuesUpdate409 = ConflictError;
export const NewsletterIssuesUpdate409 = ConflictError;
export type NewsletterIssuesUpdate422 = TemplateSourceError | ValidationError;
export const NewsletterIssuesUpdate422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type NewsletterIssuesUpdate500 = InternalError;
export const NewsletterIssuesUpdate500 = InternalError;
export type NewsletterIssuesUpdate503 = ServiceUnavailableError;
export const NewsletterIssuesUpdate503 = ServiceUnavailableError;
export type NewsletterIssuesUpdate504 = GatewayTimeoutError;
export const NewsletterIssuesUpdate504 = GatewayTimeoutError;
export type NewsletterIssuesCheckPathParams = { readonly id: NewsletterId };
export const NewsletterIssuesCheckPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: NewsletterId }))();
export type NewsletterIssuesCheckHeaders = { readonly "idempotency-key"?: string };
export const NewsletterIssuesCheckHeaders = /* @__PURE__ */ (() =>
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
export type NewsletterIssuesCheckRequestJson = {
  readonly path: string;
  readonly expectedRevision: string;
};
export const NewsletterIssuesCheckRequestJson = /* @__PURE__ */ (() =>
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
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
    expectedRevision: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
  }))();
export type NewsletterIssuesCheck200 = {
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
export const NewsletterIssuesCheck200 = /* @__PURE__ */ (() =>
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
export type NewsletterIssuesCheck400 = MalformedRequestError;
export const NewsletterIssuesCheck400 = MalformedRequestError;
export type NewsletterIssuesCheck401 = UnauthorizedError;
export const NewsletterIssuesCheck401 = UnauthorizedError;
export type NewsletterIssuesCheck403 = ForbiddenError;
export const NewsletterIssuesCheck403 = ForbiddenError;
export type NewsletterIssuesCheck404 = ResourceNotFoundError;
export const NewsletterIssuesCheck404 = ResourceNotFoundError;
export type NewsletterIssuesCheck409 = ConflictError;
export const NewsletterIssuesCheck409 = ConflictError;
export type NewsletterIssuesCheck422 = TemplateSourceError | ValidationError;
export const NewsletterIssuesCheck422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type NewsletterIssuesCheck500 = InternalError;
export const NewsletterIssuesCheck500 = InternalError;
export type NewsletterIssuesCheck503 = ServiceUnavailableError;
export const NewsletterIssuesCheck503 = ServiceUnavailableError;
export type NewsletterIssuesCheck504 = GatewayTimeoutError;
export const NewsletterIssuesCheck504 = GatewayTimeoutError;
export type NewsletterIssuesGetPathParams = { readonly id: NewsletterId };
export const NewsletterIssuesGetPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: NewsletterId }))();
export type NewsletterIssuesGetQuery = { readonly path: string; readonly expectedRevision: string };
export const NewsletterIssuesGetQuery = /* @__PURE__ */ (() =>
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
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
    expectedRevision: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
  }))();
export type NewsletterIssuesGet200 = NewsletterIssueDocument;
export const NewsletterIssuesGet200 = NewsletterIssueDocument;
export type NewsletterIssuesGet400 = MalformedRequestError;
export const NewsletterIssuesGet400 = MalformedRequestError;
export type NewsletterIssuesGet401 = UnauthorizedError;
export const NewsletterIssuesGet401 = UnauthorizedError;
export type NewsletterIssuesGet403 = ForbiddenError;
export const NewsletterIssuesGet403 = ForbiddenError;
export type NewsletterIssuesGet404 = ResourceNotFoundError;
export const NewsletterIssuesGet404 = ResourceNotFoundError;
export type NewsletterIssuesGet409 = ConflictError;
export const NewsletterIssuesGet409 = ConflictError;
export type NewsletterIssuesGet422 = TemplateSourceError | ValidationError;
export const NewsletterIssuesGet422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type NewsletterIssuesGet500 = InternalError;
export const NewsletterIssuesGet500 = InternalError;
export type NewsletterIssuesGet503 = ServiceUnavailableError;
export const NewsletterIssuesGet503 = ServiceUnavailableError;
export type NewsletterIssuesGet504 = GatewayTimeoutError;
export const NewsletterIssuesGet504 = GatewayTimeoutError;
export type NewsletterIssuesHeadPathParams = { readonly id: NewsletterId };
export const NewsletterIssuesHeadPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: NewsletterId }))();
export type NewsletterIssuesHead200 = {
  readonly projectId: TemplateProjectId;
  readonly revision: string;
  readonly remoteHead: string;
};
export const NewsletterIssuesHead200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    projectId: TemplateProjectId,
    revision: Schema.String,
    remoteHead: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
  }))();
export type NewsletterIssuesHead400 = MalformedRequestError;
export const NewsletterIssuesHead400 = MalformedRequestError;
export type NewsletterIssuesHead401 = UnauthorizedError;
export const NewsletterIssuesHead401 = UnauthorizedError;
export type NewsletterIssuesHead403 = ForbiddenError;
export const NewsletterIssuesHead403 = ForbiddenError;
export type NewsletterIssuesHead404 = ResourceNotFoundError;
export const NewsletterIssuesHead404 = ResourceNotFoundError;
export type NewsletterIssuesHead409 = ConflictError;
export const NewsletterIssuesHead409 = ConflictError;
export type NewsletterIssuesHead422 = TemplateSourceError | ValidationError;
export const NewsletterIssuesHead422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type NewsletterIssuesHead500 = InternalError;
export const NewsletterIssuesHead500 = InternalError;
export type NewsletterIssuesHead503 = ServiceUnavailableError;
export const NewsletterIssuesHead503 = ServiceUnavailableError;
export type NewsletterIssuesHead504 = GatewayTimeoutError;
export const NewsletterIssuesHead504 = GatewayTimeoutError;
export type NewsletterIssuesHistoryPathParams = { readonly id: NewsletterId };
export const NewsletterIssuesHistoryPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: NewsletterId }))();
export type NewsletterIssuesHistoryQuery = { readonly limit?: number | null };
export const NewsletterIssuesHistoryQuery = /* @__PURE__ */ (() =>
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
export type NewsletterIssuesHistory200 = {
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
export const NewsletterIssuesHistory200 = /* @__PURE__ */ (() =>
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
export type NewsletterIssuesHistory400 = MalformedRequestError;
export const NewsletterIssuesHistory400 = MalformedRequestError;
export type NewsletterIssuesHistory401 = UnauthorizedError;
export const NewsletterIssuesHistory401 = UnauthorizedError;
export type NewsletterIssuesHistory403 = ForbiddenError;
export const NewsletterIssuesHistory403 = ForbiddenError;
export type NewsletterIssuesHistory404 = ResourceNotFoundError;
export const NewsletterIssuesHistory404 = ResourceNotFoundError;
export type NewsletterIssuesHistory409 = ConflictError;
export const NewsletterIssuesHistory409 = ConflictError;
export type NewsletterIssuesHistory422 = TemplateSourceError | ValidationError;
export const NewsletterIssuesHistory422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type NewsletterIssuesHistory500 = InternalError;
export const NewsletterIssuesHistory500 = InternalError;
export type NewsletterIssuesHistory503 = ServiceUnavailableError;
export const NewsletterIssuesHistory503 = ServiceUnavailableError;
export type NewsletterIssuesHistory504 = GatewayTimeoutError;
export const NewsletterIssuesHistory504 = GatewayTimeoutError;
export type NewsletterIssuesRemovePathParams = { readonly id: NewsletterId };
export const NewsletterIssuesRemovePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: NewsletterId }))();
export type NewsletterIssuesRemoveHeaders = { readonly "idempotency-key"?: string };
export const NewsletterIssuesRemoveHeaders = /* @__PURE__ */ (() =>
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
export type NewsletterIssuesRemoveRequestJson = {
  readonly path: string;
  readonly expectedRevision: string;
};
export const NewsletterIssuesRemoveRequestJson = /* @__PURE__ */ (() =>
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
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
    expectedRevision: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
  }))();
export type NewsletterIssuesRemove200 = {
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
export const NewsletterIssuesRemove200 = /* @__PURE__ */ (() =>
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
export type NewsletterIssuesRemove400 = MalformedRequestError;
export const NewsletterIssuesRemove400 = MalformedRequestError;
export type NewsletterIssuesRemove401 = UnauthorizedError;
export const NewsletterIssuesRemove401 = UnauthorizedError;
export type NewsletterIssuesRemove403 = ForbiddenError;
export const NewsletterIssuesRemove403 = ForbiddenError;
export type NewsletterIssuesRemove404 = ResourceNotFoundError;
export const NewsletterIssuesRemove404 = ResourceNotFoundError;
export type NewsletterIssuesRemove409 = ConflictError;
export const NewsletterIssuesRemove409 = ConflictError;
export type NewsletterIssuesRemove422 = TemplateSourceError | ValidationError;
export const NewsletterIssuesRemove422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type NewsletterIssuesRemove500 = InternalError;
export const NewsletterIssuesRemove500 = InternalError;
export type NewsletterIssuesRemove503 = ServiceUnavailableError;
export const NewsletterIssuesRemove503 = ServiceUnavailableError;
export type NewsletterIssuesRemove504 = GatewayTimeoutError;
export const NewsletterIssuesRemove504 = GatewayTimeoutError;
export type NewsletterIssuesRenderPathParams = { readonly id: NewsletterId };
export const NewsletterIssuesRenderPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: NewsletterId }))();
export type NewsletterIssuesRenderHeaders = { readonly "idempotency-key"?: string };
export const NewsletterIssuesRenderHeaders = /* @__PURE__ */ (() =>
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
export type NewsletterIssuesRenderRequestJson = {
  readonly path: string;
  readonly expectedRevision: string;
  readonly fixture: string;
  readonly target: "email" | "web";
};
export const NewsletterIssuesRenderRequestJson = /* @__PURE__ */ (() =>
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
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
    expectedRevision: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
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
    target: Schema.Union([Schema.Literal("email"), Schema.Literal("web")]),
  }))();
export type NewsletterIssuesRender200 = {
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
export const NewsletterIssuesRender200 = /* @__PURE__ */ (() =>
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
export type NewsletterIssuesRender400 = MalformedRequestError;
export const NewsletterIssuesRender400 = MalformedRequestError;
export type NewsletterIssuesRender401 = UnauthorizedError;
export const NewsletterIssuesRender401 = UnauthorizedError;
export type NewsletterIssuesRender403 = ForbiddenError;
export const NewsletterIssuesRender403 = ForbiddenError;
export type NewsletterIssuesRender404 = ResourceNotFoundError;
export const NewsletterIssuesRender404 = ResourceNotFoundError;
export type NewsletterIssuesRender409 = ConflictError;
export const NewsletterIssuesRender409 = ConflictError;
export type NewsletterIssuesRender422 = TemplateSourceError | ValidationError;
export const NewsletterIssuesRender422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type NewsletterIssuesRender500 = InternalError;
export const NewsletterIssuesRender500 = InternalError;
export type NewsletterIssuesRender503 = ServiceUnavailableError;
export const NewsletterIssuesRender503 = ServiceUnavailableError;
export type NewsletterIssuesRender504 = GatewayTimeoutError;
export const NewsletterIssuesRender504 = GatewayTimeoutError;
export type NewsletterIssuesRestorePathParams = { readonly id: NewsletterId };
export const NewsletterIssuesRestorePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: NewsletterId }))();
export type NewsletterIssuesRestoreHeaders = { readonly "idempotency-key"?: string };
export const NewsletterIssuesRestoreHeaders = /* @__PURE__ */ (() =>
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
export type NewsletterIssuesRestoreRequestJson = {
  readonly path: string;
  readonly commit: string;
  readonly expectedRevision: string;
  readonly expectedHead: string;
};
export const NewsletterIssuesRestoreRequestJson = /* @__PURE__ */ (() =>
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
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
    commit: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
    expectedRevision: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
    expectedHead: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
  }))();
export type NewsletterIssuesRestore200 = {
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
export const NewsletterIssuesRestore200 = /* @__PURE__ */ (() =>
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
export type NewsletterIssuesRestore400 = MalformedRequestError;
export const NewsletterIssuesRestore400 = MalformedRequestError;
export type NewsletterIssuesRestore401 = UnauthorizedError;
export const NewsletterIssuesRestore401 = UnauthorizedError;
export type NewsletterIssuesRestore403 = ForbiddenError;
export const NewsletterIssuesRestore403 = ForbiddenError;
export type NewsletterIssuesRestore404 = ResourceNotFoundError;
export const NewsletterIssuesRestore404 = ResourceNotFoundError;
export type NewsletterIssuesRestore409 = ConflictError;
export const NewsletterIssuesRestore409 = ConflictError;
export type NewsletterIssuesRestore422 = TemplateSourceError | ValidationError;
export const NewsletterIssuesRestore422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type NewsletterIssuesRestore500 = InternalError;
export const NewsletterIssuesRestore500 = InternalError;
export type NewsletterIssuesRestore503 = ServiceUnavailableError;
export const NewsletterIssuesRestore503 = ServiceUnavailableError;
export type NewsletterIssuesRestore504 = GatewayTimeoutError;
export const NewsletterIssuesRestore504 = GatewayTimeoutError;
export type NewsletterIssuesSavePathParams = { readonly id: NewsletterId };
export const NewsletterIssuesSavePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: NewsletterId }))();
export type NewsletterIssuesSaveHeaders = { readonly "idempotency-key"?: string };
export const NewsletterIssuesSaveHeaders = /* @__PURE__ */ (() =>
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
export type NewsletterIssuesSaveRequestJson = {
  readonly expectedRevision: string;
  readonly expectedHead: string;
  readonly message: string;
};
export const NewsletterIssuesSaveRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    expectedRevision: Schema.String.check(
      Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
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
export type NewsletterIssuesSave200 = {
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
export const NewsletterIssuesSave200 = /* @__PURE__ */ (() =>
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
export type NewsletterIssuesSave400 = MalformedRequestError;
export const NewsletterIssuesSave400 = MalformedRequestError;
export type NewsletterIssuesSave401 = UnauthorizedError;
export const NewsletterIssuesSave401 = UnauthorizedError;
export type NewsletterIssuesSave403 = ForbiddenError;
export const NewsletterIssuesSave403 = ForbiddenError;
export type NewsletterIssuesSave404 = ResourceNotFoundError;
export const NewsletterIssuesSave404 = ResourceNotFoundError;
export type NewsletterIssuesSave409 = ConflictError;
export const NewsletterIssuesSave409 = ConflictError;
export type NewsletterIssuesSave422 = TemplateSourceError | ValidationError;
export const NewsletterIssuesSave422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type NewsletterIssuesSave500 = InternalError;
export const NewsletterIssuesSave500 = InternalError;
export type NewsletterIssuesSave503 = ServiceUnavailableError;
export const NewsletterIssuesSave503 = ServiceUnavailableError;
export type NewsletterIssuesSave504 = GatewayTimeoutError;
export const NewsletterIssuesSave504 = GatewayTimeoutError;
export type NewsletterIssuesVersionPathParams = { readonly id: NewsletterId };
export const NewsletterIssuesVersionPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: NewsletterId }))();
export type NewsletterIssuesVersionQuery = { readonly path: string; readonly commit: string };
export const NewsletterIssuesVersionQuery = /* @__PURE__ */ (() =>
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
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
    commit: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
  }))();
export type NewsletterIssuesVersion200 = NewsletterIssueVersionDocument;
export const NewsletterIssuesVersion200 = NewsletterIssueVersionDocument;
export type NewsletterIssuesVersion400 = MalformedRequestError;
export const NewsletterIssuesVersion400 = MalformedRequestError;
export type NewsletterIssuesVersion401 = UnauthorizedError;
export const NewsletterIssuesVersion401 = UnauthorizedError;
export type NewsletterIssuesVersion403 = ForbiddenError;
export const NewsletterIssuesVersion403 = ForbiddenError;
export type NewsletterIssuesVersion404 = ResourceNotFoundError;
export const NewsletterIssuesVersion404 = ResourceNotFoundError;
export type NewsletterIssuesVersion409 = ConflictError;
export const NewsletterIssuesVersion409 = ConflictError;
export type NewsletterIssuesVersion422 = TemplateSourceError | ValidationError;
export const NewsletterIssuesVersion422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type NewsletterIssuesVersion500 = InternalError;
export const NewsletterIssuesVersion500 = InternalError;
export type NewsletterIssuesVersion503 = ServiceUnavailableError;
export const NewsletterIssuesVersion503 = ServiceUnavailableError;
export type NewsletterIssuesVersion504 = GatewayTimeoutError;
export const NewsletterIssuesVersion504 = GatewayTimeoutError;
export type NewsletterIssuesVersionsPathParams = { readonly id: NewsletterId };
export const NewsletterIssuesVersionsPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: NewsletterId }))();
export type NewsletterIssuesVersionsQuery = {
  readonly path: string;
  readonly limit?: number | null;
  readonly before?: number | null;
};
export const NewsletterIssuesVersionsQuery = /* @__PURE__ */ (() =>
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
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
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
    before: Schema.optionalKey(
      Schema.Union([
        Schema.Finite.check(Schema.isInt().annotate({ expected: "an integer" }))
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
        Schema.Null,
      ]),
    ),
  }))();
export type NewsletterIssuesVersions200 = NewsletterIssueVersions;
export const NewsletterIssuesVersions200 = NewsletterIssueVersions;
export type NewsletterIssuesVersions400 = MalformedRequestError;
export const NewsletterIssuesVersions400 = MalformedRequestError;
export type NewsletterIssuesVersions401 = UnauthorizedError;
export const NewsletterIssuesVersions401 = UnauthorizedError;
export type NewsletterIssuesVersions403 = ForbiddenError;
export const NewsletterIssuesVersions403 = ForbiddenError;
export type NewsletterIssuesVersions404 = ResourceNotFoundError;
export const NewsletterIssuesVersions404 = ResourceNotFoundError;
export type NewsletterIssuesVersions409 = ConflictError;
export const NewsletterIssuesVersions409 = ConflictError;
export type NewsletterIssuesVersions422 = TemplateSourceError | ValidationError;
export const NewsletterIssuesVersions422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type NewsletterIssuesVersions500 = InternalError;
export const NewsletterIssuesVersions500 = InternalError;
export type NewsletterIssuesVersions503 = ServiceUnavailableError;
export const NewsletterIssuesVersions503 = ServiceUnavailableError;
export type NewsletterIssuesVersions504 = GatewayTimeoutError;
export const NewsletterIssuesVersions504 = GatewayTimeoutError;
export type NewsletterIssuesRenderVersionPathParams = { readonly id: NewsletterId };
export const NewsletterIssuesRenderVersionPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: NewsletterId }))();
export type NewsletterIssuesRenderVersionHeaders = { readonly "idempotency-key"?: string };
export const NewsletterIssuesRenderVersionHeaders = /* @__PURE__ */ (() =>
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
export type NewsletterIssuesRenderVersionRequestJson = {
  readonly path: string;
  readonly commit: string;
  readonly fixture?: string | null;
  readonly target: "email" | "web";
};
export const NewsletterIssuesRenderVersionRequestJson = /* @__PURE__ */ (() =>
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
        Schema.isMaxLength(1024).annotate({ expected: "a value with a length of at most 1024" }),
      ),
    commit: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
    fixture: Schema.optionalKey(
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
    target: Schema.Union([Schema.Literal("email"), Schema.Literal("web")]),
  }))();
export type NewsletterIssuesRenderVersion200 = {
  readonly projectId: TemplateProjectId;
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
  readonly commitSha: string;
  readonly fixture: string | null;
  readonly sharedChanges: globalThis.ReadonlyArray<string>;
};
export const NewsletterIssuesRenderVersion200 = /* @__PURE__ */ (() =>
  Schema.Struct({
    projectId: TemplateProjectId,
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
    commitSha: Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^[a-f0-9]{40}$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-f0-9]{40}$",
      }),
    ),
    fixture: Schema.Union([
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
    sharedChanges: Schema.Array(Schema.String),
  }))();
export type NewsletterIssuesRenderVersion400 = MalformedRequestError;
export const NewsletterIssuesRenderVersion400 = MalformedRequestError;
export type NewsletterIssuesRenderVersion401 = UnauthorizedError;
export const NewsletterIssuesRenderVersion401 = UnauthorizedError;
export type NewsletterIssuesRenderVersion403 = ForbiddenError;
export const NewsletterIssuesRenderVersion403 = ForbiddenError;
export type NewsletterIssuesRenderVersion404 = ResourceNotFoundError;
export const NewsletterIssuesRenderVersion404 = ResourceNotFoundError;
export type NewsletterIssuesRenderVersion409 = ConflictError;
export const NewsletterIssuesRenderVersion409 = ConflictError;
export type NewsletterIssuesRenderVersion422 = TemplateSourceError | ValidationError;
export const NewsletterIssuesRenderVersion422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type NewsletterIssuesRenderVersion500 = InternalError;
export const NewsletterIssuesRenderVersion500 = InternalError;
export type NewsletterIssuesRenderVersion503 = ServiceUnavailableError;
export const NewsletterIssuesRenderVersion503 = ServiceUnavailableError;
export type NewsletterIssuesRenderVersion504 = GatewayTimeoutError;
export const NewsletterIssuesRenderVersion504 = GatewayTimeoutError;
export type NewsletterIssuesOpenPathParams = { readonly id: NewsletterId };
export const NewsletterIssuesOpenPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: NewsletterId }))();
export type NewsletterIssuesOpen200 = {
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
export const NewsletterIssuesOpen200 = /* @__PURE__ */ (() =>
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
export type NewsletterIssuesOpen400 = MalformedRequestError;
export const NewsletterIssuesOpen400 = MalformedRequestError;
export type NewsletterIssuesOpen401 = UnauthorizedError;
export const NewsletterIssuesOpen401 = UnauthorizedError;
export type NewsletterIssuesOpen403 = ForbiddenError;
export const NewsletterIssuesOpen403 = ForbiddenError;
export type NewsletterIssuesOpen404 = ResourceNotFoundError;
export const NewsletterIssuesOpen404 = ResourceNotFoundError;
export type NewsletterIssuesOpen409 = ConflictError;
export const NewsletterIssuesOpen409 = ConflictError;
export type NewsletterIssuesOpen422 = TemplateSourceError | ValidationError;
export const NewsletterIssuesOpen422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type NewsletterIssuesOpen500 = InternalError;
export const NewsletterIssuesOpen500 = InternalError;
export type NewsletterIssuesOpen503 = ServiceUnavailableError;
export const NewsletterIssuesOpen503 = ServiceUnavailableError;
export type NewsletterIssuesOpen504 = GatewayTimeoutError;
export const NewsletterIssuesOpen504 = GatewayTimeoutError;

export const NewsletterIssuesListEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("newsletterIssuesList", "/v1/newsletters/:id/issues", {
    params: NewsletterIssuesListPathParams,
    success: NewsletterIssuesList200,
    error: [
      NewsletterIssuesList400.pipe(HttpApiSchema.status(400)),
      NewsletterIssuesList401.pipe(HttpApiSchema.status(401)),
      NewsletterIssuesList403.pipe(HttpApiSchema.status(403)),
      NewsletterIssuesList404.pipe(HttpApiSchema.status(404)),
      NewsletterIssuesList409.pipe(HttpApiSchema.status(409)),
      NewsletterIssuesList422.pipe(HttpApiSchema.status(422)),
      NewsletterIssuesList500,
      NewsletterIssuesList503.pipe(HttpApiSchema.status(503)),
      NewsletterIssuesList504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "newsletterIssues.list")
    .annotate(OpenApi.Summary, "List newsletter issues")
    .annotate(
      OpenApi.Description,
      "Lists the Markdown issues in the newsletter's shared Git workspace with each draft's title and its latest campaign send. An uninitialized topic returns null projectId and revision. Requires newsletters and email.",
    ))();
export const NewsletterIssuesCreateEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("newsletterIssuesCreate", "/v1/newsletters/:id/issues", {
    params: NewsletterIssuesCreatePathParams,
    headers: NewsletterIssuesCreateHeaders,
    payload: NewsletterIssuesCreateRequestJson,
    success: NewsletterIssuesCreate200,
    error: [
      NewsletterIssuesCreate400.pipe(HttpApiSchema.status(400)),
      NewsletterIssuesCreate401.pipe(HttpApiSchema.status(401)),
      NewsletterIssuesCreate403.pipe(HttpApiSchema.status(403)),
      NewsletterIssuesCreate404.pipe(HttpApiSchema.status(404)),
      NewsletterIssuesCreate409.pipe(HttpApiSchema.status(409)),
      NewsletterIssuesCreate422.pipe(HttpApiSchema.status(422)),
      NewsletterIssuesCreate500,
      NewsletterIssuesCreate503.pipe(HttpApiSchema.status(503)),
      NewsletterIssuesCreate504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "newsletterIssues.create")
    .annotate(OpenApi.Summary, "Create a newsletter issue")
    .annotate(
      OpenApi.Description,
      "Creates an unsaved Markdown file. The first request provisions the newsletter's project and layout; omit expectedRevision only for that first request or its retry. Further creates require the current revision. No template entry is registered. Requires newsletters and email.",
    ))();
export const NewsletterIssuesUpdateEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.patch("newsletterIssuesUpdate", "/v1/newsletters/:id/issues", {
    params: NewsletterIssuesUpdatePathParams,
    headers: NewsletterIssuesUpdateHeaders,
    payload: NewsletterIssuesUpdateRequestJson,
    success: NewsletterIssuesUpdate200,
    error: [
      NewsletterIssuesUpdate400.pipe(HttpApiSchema.status(400)),
      NewsletterIssuesUpdate401.pipe(HttpApiSchema.status(401)),
      NewsletterIssuesUpdate403.pipe(HttpApiSchema.status(403)),
      NewsletterIssuesUpdate404.pipe(HttpApiSchema.status(404)),
      NewsletterIssuesUpdate409.pipe(HttpApiSchema.status(409)),
      NewsletterIssuesUpdate422.pipe(HttpApiSchema.status(422)),
      NewsletterIssuesUpdate500,
      NewsletterIssuesUpdate503.pipe(HttpApiSchema.status(503)),
      NewsletterIssuesUpdate504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "newsletterIssues.update")
    .annotate(OpenApi.Summary, "Update a newsletter issue")
    .annotate(
      OpenApi.Description,
      "Replaces the complete Markdown file under a revision fence. Save separately to create a Git commit. Requires newsletters and email.",
    ))();
export const NewsletterIssuesCheckEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("newsletterIssuesCheck", "/v1/newsletters/:id/issues/check", {
    params: NewsletterIssuesCheckPathParams,
    headers: NewsletterIssuesCheckHeaders,
    payload: NewsletterIssuesCheckRequestJson,
    success: NewsletterIssuesCheck200,
    error: [
      NewsletterIssuesCheck400.pipe(HttpApiSchema.status(400)),
      NewsletterIssuesCheck401.pipe(HttpApiSchema.status(401)),
      NewsletterIssuesCheck403.pipe(HttpApiSchema.status(403)),
      NewsletterIssuesCheck404.pipe(HttpApiSchema.status(404)),
      NewsletterIssuesCheck409.pipe(HttpApiSchema.status(409)),
      NewsletterIssuesCheck422.pipe(HttpApiSchema.status(422)),
      NewsletterIssuesCheck500,
      NewsletterIssuesCheck503.pipe(HttpApiSchema.status(503)),
      NewsletterIssuesCheck504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "newsletterIssues.check")
    .annotate(OpenApi.Summary, "Check a newsletter issue")
    .annotate(
      OpenApi.Description,
      "Compiles the issue in its layout at the requested revision and returns diagnostics and declared fixtures. Requires newsletters and email.",
    ))();
export const NewsletterIssuesGetEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("newsletterIssuesGet", "/v1/newsletters/:id/issues/document", {
    params: NewsletterIssuesGetPathParams,
    query: NewsletterIssuesGetQuery,
    success: NewsletterIssuesGet200,
    error: [
      NewsletterIssuesGet400.pipe(HttpApiSchema.status(400)),
      NewsletterIssuesGet401.pipe(HttpApiSchema.status(401)),
      NewsletterIssuesGet403.pipe(HttpApiSchema.status(403)),
      NewsletterIssuesGet404.pipe(HttpApiSchema.status(404)),
      NewsletterIssuesGet409.pipe(HttpApiSchema.status(409)),
      NewsletterIssuesGet422.pipe(HttpApiSchema.status(422)),
      NewsletterIssuesGet500,
      NewsletterIssuesGet503.pipe(HttpApiSchema.status(503)),
      NewsletterIssuesGet504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "newsletterIssues.get")
    .annotate(OpenApi.Summary, "Read a newsletter issue")
    .annotate(
      OpenApi.Description,
      "Reads one issues/*.md file at the requested workspace revision. Requires newsletters and email.",
    ))();
export const NewsletterIssuesHeadEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("newsletterIssuesHead", "/v1/newsletters/:id/issues/head", {
    params: NewsletterIssuesHeadPathParams,
    success: NewsletterIssuesHead200,
    error: [
      NewsletterIssuesHead400.pipe(HttpApiSchema.status(400)),
      NewsletterIssuesHead401.pipe(HttpApiSchema.status(401)),
      NewsletterIssuesHead403.pipe(HttpApiSchema.status(403)),
      NewsletterIssuesHead404.pipe(HttpApiSchema.status(404)),
      NewsletterIssuesHead409.pipe(HttpApiSchema.status(409)),
      NewsletterIssuesHead422.pipe(HttpApiSchema.status(422)),
      NewsletterIssuesHead500,
      NewsletterIssuesHead503.pipe(HttpApiSchema.status(503)),
      NewsletterIssuesHead504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "newsletterIssues.head")
    .annotate(OpenApi.Summary, "Read the newsletter issue head")
    .annotate(
      OpenApi.Description,
      "Reads the current workspace revision and repository branch head. Requires newsletters and email.",
    ))();
export const NewsletterIssuesHistoryEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("newsletterIssuesHistory", "/v1/newsletters/:id/issues/history", {
    params: NewsletterIssuesHistoryPathParams,
    query: NewsletterIssuesHistoryQuery,
    success: NewsletterIssuesHistory200,
    error: [
      NewsletterIssuesHistory400.pipe(HttpApiSchema.status(400)),
      NewsletterIssuesHistory401.pipe(HttpApiSchema.status(401)),
      NewsletterIssuesHistory403.pipe(HttpApiSchema.status(403)),
      NewsletterIssuesHistory404.pipe(HttpApiSchema.status(404)),
      NewsletterIssuesHistory409.pipe(HttpApiSchema.status(409)),
      NewsletterIssuesHistory422.pipe(HttpApiSchema.status(422)),
      NewsletterIssuesHistory500,
      NewsletterIssuesHistory503.pipe(HttpApiSchema.status(503)),
      NewsletterIssuesHistory504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "newsletterIssues.history")
    .annotate(OpenApi.Summary, "Read newsletter issue history")
    .annotate(
      OpenApi.Description,
      "Lists saved commits in the topic repository, newest first. Requires newsletters and email.",
    ))();
export const NewsletterIssuesRemoveEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("newsletterIssuesRemove", "/v1/newsletters/:id/issues/remove", {
    params: NewsletterIssuesRemovePathParams,
    headers: NewsletterIssuesRemoveHeaders,
    payload: NewsletterIssuesRemoveRequestJson,
    success: NewsletterIssuesRemove200,
    error: [
      NewsletterIssuesRemove400.pipe(HttpApiSchema.status(400)),
      NewsletterIssuesRemove401.pipe(HttpApiSchema.status(401)),
      NewsletterIssuesRemove403.pipe(HttpApiSchema.status(403)),
      NewsletterIssuesRemove404.pipe(HttpApiSchema.status(404)),
      NewsletterIssuesRemove409.pipe(HttpApiSchema.status(409)),
      NewsletterIssuesRemove422.pipe(HttpApiSchema.status(422)),
      NewsletterIssuesRemove500,
      NewsletterIssuesRemove503.pipe(HttpApiSchema.status(503)),
      NewsletterIssuesRemove504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "newsletterIssues.remove")
    .annotate(OpenApi.Summary, "Remove a newsletter issue")
    .annotate(
      OpenApi.Description,
      "Removes one Markdown file from the draft under a revision fence. The project default issue must remain. Saved commits remain readable. Requires newsletters and email.",
    ))();
export const NewsletterIssuesRenderEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("newsletterIssuesRender", "/v1/newsletters/:id/issues/render", {
    params: NewsletterIssuesRenderPathParams,
    headers: NewsletterIssuesRenderHeaders,
    payload: NewsletterIssuesRenderRequestJson,
    success: NewsletterIssuesRender200,
    error: [
      NewsletterIssuesRender400.pipe(HttpApiSchema.status(400)),
      NewsletterIssuesRender401.pipe(HttpApiSchema.status(401)),
      NewsletterIssuesRender403.pipe(HttpApiSchema.status(403)),
      NewsletterIssuesRender404.pipe(HttpApiSchema.status(404)),
      NewsletterIssuesRender409.pipe(HttpApiSchema.status(409)),
      NewsletterIssuesRender422.pipe(HttpApiSchema.status(422)),
      NewsletterIssuesRender500,
      NewsletterIssuesRender503.pipe(HttpApiSchema.status(503)),
      NewsletterIssuesRender504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "newsletterIssues.render")
    .annotate(OpenApi.Summary, "Render a newsletter issue fixture")
    .annotate(
      OpenApi.Description,
      "Renders a fixture declared by the layout to email or web at the requested revision. The web render is the publication page readers get, with the subscribe wall position marked. Requires newsletters and email.",
    ))();
export const NewsletterIssuesRestoreEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("newsletterIssuesRestore", "/v1/newsletters/:id/issues/restore", {
    params: NewsletterIssuesRestorePathParams,
    headers: NewsletterIssuesRestoreHeaders,
    payload: NewsletterIssuesRestoreRequestJson,
    success: NewsletterIssuesRestore200,
    error: [
      NewsletterIssuesRestore400.pipe(HttpApiSchema.status(400)),
      NewsletterIssuesRestore401.pipe(HttpApiSchema.status(401)),
      NewsletterIssuesRestore403.pipe(HttpApiSchema.status(403)),
      NewsletterIssuesRestore404.pipe(HttpApiSchema.status(404)),
      NewsletterIssuesRestore409.pipe(HttpApiSchema.status(409)),
      NewsletterIssuesRestore422.pipe(HttpApiSchema.status(422)),
      NewsletterIssuesRestore500,
      NewsletterIssuesRestore503.pipe(HttpApiSchema.status(503)),
      NewsletterIssuesRestore504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "newsletterIssues.restore")
    .annotate(OpenApi.Summary, "Restore a saved version of an issue")
    .annotate(
      OpenApi.Description,
      "Replaces one issue's draft with its Markdown at a saved commit, under revision and branch-head fences. Other issues, the shared layout, saved commits and scheduled sends do not change. Save separately to create a Git commit. Requires newsletters and email.",
    ))();
export const NewsletterIssuesSaveEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("newsletterIssuesSave", "/v1/newsletters/:id/issues/save", {
    params: NewsletterIssuesSavePathParams,
    headers: NewsletterIssuesSaveHeaders,
    payload: NewsletterIssuesSaveRequestJson,
    success: NewsletterIssuesSave200,
    error: [
      NewsletterIssuesSave400.pipe(HttpApiSchema.status(400)),
      NewsletterIssuesSave401.pipe(HttpApiSchema.status(401)),
      NewsletterIssuesSave403.pipe(HttpApiSchema.status(403)),
      NewsletterIssuesSave404.pipe(HttpApiSchema.status(404)),
      NewsletterIssuesSave409.pipe(HttpApiSchema.status(409)),
      NewsletterIssuesSave422.pipe(HttpApiSchema.status(422)),
      NewsletterIssuesSave500,
      NewsletterIssuesSave503.pipe(HttpApiSchema.status(503)),
      NewsletterIssuesSave504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "newsletterIssues.save")
    .annotate(OpenApi.Summary, "Save newsletter issues")
    .annotate(
      OpenApi.Description,
      "Validates the project and saves its draft as a Git commit with revision and branch-head fences. Issue sends pin the resulting commit and issue path. Requires newsletters and email.",
    ))();
export const NewsletterIssuesVersionEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("newsletterIssuesVersion", "/v1/newsletters/:id/issues/version", {
    params: NewsletterIssuesVersionPathParams,
    query: NewsletterIssuesVersionQuery,
    success: NewsletterIssuesVersion200,
    error: [
      NewsletterIssuesVersion400.pipe(HttpApiSchema.status(400)),
      NewsletterIssuesVersion401.pipe(HttpApiSchema.status(401)),
      NewsletterIssuesVersion403.pipe(HttpApiSchema.status(403)),
      NewsletterIssuesVersion404.pipe(HttpApiSchema.status(404)),
      NewsletterIssuesVersion409.pipe(HttpApiSchema.status(409)),
      NewsletterIssuesVersion422.pipe(HttpApiSchema.status(422)),
      NewsletterIssuesVersion500,
      NewsletterIssuesVersion503.pipe(HttpApiSchema.status(503)),
      NewsletterIssuesVersion504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "newsletterIssues.version")
    .annotate(OpenApi.Summary, "Read a saved version of an issue")
    .annotate(
      OpenApi.Description,
      "Reads one issue's Markdown at a saved commit. Unsaved draft changes do not affect it. Requires newsletters and email.",
    ))();
export const NewsletterIssuesVersionsEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("newsletterIssuesVersions", "/v1/newsletters/:id/issues/versions", {
    params: NewsletterIssuesVersionsPathParams,
    query: NewsletterIssuesVersionsQuery,
    success: NewsletterIssuesVersions200,
    error: [
      NewsletterIssuesVersions400.pipe(HttpApiSchema.status(400)),
      NewsletterIssuesVersions401.pipe(HttpApiSchema.status(401)),
      NewsletterIssuesVersions403.pipe(HttpApiSchema.status(403)),
      NewsletterIssuesVersions404.pipe(HttpApiSchema.status(404)),
      NewsletterIssuesVersions409.pipe(HttpApiSchema.status(409)),
      NewsletterIssuesVersions422.pipe(HttpApiSchema.status(422)),
      NewsletterIssuesVersions500,
      NewsletterIssuesVersions503.pipe(HttpApiSchema.status(503)),
      NewsletterIssuesVersions504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "newsletterIssues.versions")
    .annotate(OpenApi.Summary, "List an issue's saved versions")
    .annotate(
      OpenApi.Description,
      "Lists the saved commits that changed one issue, newest first, numbered from the first. Pass the lowest number received as before to read older ones. Every page also lists the campaign runs that sent the issue, cancelled runs included, each with the version it sent. Requires newsletters and email.",
    ))();
export const NewsletterIssuesRenderVersionEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post(
    "newsletterIssuesRenderVersion",
    "/v1/newsletters/:id/issues/versions/render",
    {
      params: NewsletterIssuesRenderVersionPathParams,
      headers: NewsletterIssuesRenderVersionHeaders,
      payload: NewsletterIssuesRenderVersionRequestJson,
      success: NewsletterIssuesRenderVersion200,
      error: [
        NewsletterIssuesRenderVersion400.pipe(HttpApiSchema.status(400)),
        NewsletterIssuesRenderVersion401.pipe(HttpApiSchema.status(401)),
        NewsletterIssuesRenderVersion403.pipe(HttpApiSchema.status(403)),
        NewsletterIssuesRenderVersion404.pipe(HttpApiSchema.status(404)),
        NewsletterIssuesRenderVersion409.pipe(HttpApiSchema.status(409)),
        NewsletterIssuesRenderVersion422.pipe(HttpApiSchema.status(422)),
        NewsletterIssuesRenderVersion500,
        NewsletterIssuesRenderVersion503.pipe(HttpApiSchema.status(503)),
        NewsletterIssuesRenderVersion504.pipe(HttpApiSchema.status(504)),
      ],
    },
  )
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "newsletterIssues.renderVersion")
    .annotate(OpenApi.Summary, "Render a saved version of an issue")
    .annotate(
      OpenApi.Description,
      "Renders an issue to email or web with the layout and styles saved in the same commit, and lists the shared files the draft now holds differently. Requires newsletters and email.",
    ))();
export const NewsletterIssuesOpenEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("newsletterIssuesOpen", "/v1/newsletters/:id/issues/workspace", {
    params: NewsletterIssuesOpenPathParams,
    success: NewsletterIssuesOpen200,
    error: [
      NewsletterIssuesOpen400.pipe(HttpApiSchema.status(400)),
      NewsletterIssuesOpen401.pipe(HttpApiSchema.status(401)),
      NewsletterIssuesOpen403.pipe(HttpApiSchema.status(403)),
      NewsletterIssuesOpen404.pipe(HttpApiSchema.status(404)),
      NewsletterIssuesOpen409.pipe(HttpApiSchema.status(409)),
      NewsletterIssuesOpen422.pipe(HttpApiSchema.status(422)),
      NewsletterIssuesOpen500,
      NewsletterIssuesOpen503.pipe(HttpApiSchema.status(503)),
      NewsletterIssuesOpen504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "newsletterIssues.open")
    .annotate(OpenApi.Summary, "Open the newsletter issue workspace")
    .annotate(
      OpenApi.Description,
      "Returns the existing project workspace and pulls saved Git changes. Does not create a repository. Requires newsletters and email.",
    ))();
