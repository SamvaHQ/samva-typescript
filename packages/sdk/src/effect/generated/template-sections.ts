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
  MalformedRequestError,
  NamespaceId,
  OrganizationId,
  ResourceNotFoundError,
  ServiceUnavailableError,
  SuccessResponse,
  TemplateId,
  TemplateProjectId,
  TemplateSourceError,
  UnauthorizedError,
  UserId,
  ValidationError,
} from "./shared";

export type TemplateSectionId = string & EffectBrand.Brand<"TemplateSectionId">;
export const TemplateSectionId = /* @__PURE__ */ (() =>
  Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^tsec_[0-9a-hjkmnp-tv-z]{16,24}$", "u")).annotate({
      expected: "a string matching the RegExp ^tsec_[0-9a-hjkmnp-tv-z]{16,24}$",
      identifier: "TemplateSectionId",
    }),
  ).pipe(Schema.brand("TemplateSectionId")))();
export type TemplateSectionInsertResult =
  | {
      readonly ok: true;
      readonly templates: globalThis.ReadonlyArray<{
        readonly id: string;
        readonly channel: "email" | "sms" | "whatsapp";
        readonly examples: globalThis.ReadonlyArray<{
          readonly name: string;
          readonly changes: globalThis.ReadonlyArray<{
            readonly part: "subject" | "preheader" | "text" | "link" | "image" | "appearance";
            readonly before?: string | null;
            readonly after?: string | null;
          }>;
        }>;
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
        readonly path: string;
        readonly fix?: string | null;
        readonly span?: { readonly start: number; readonly end: number } | null;
        readonly upgrade?: string | null;
        readonly template: string;
        readonly entryPath: string;
      }>;
      readonly message: string | null;
      readonly files: globalThis.ReadonlyArray<{
        readonly path: string;
        readonly before: string | null;
        readonly content: string;
      }>;
      readonly assets: globalThis.ReadonlyArray<{ readonly path: string; readonly digest: string }>;
      readonly missingTheme: globalThis.ReadonlyArray<string>;
      readonly revision: string;
      readonly view?: {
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
    }
  | {
      readonly ok: true;
      readonly replayed: true;
      readonly revision: string;
      readonly assets: globalThis.ReadonlyArray<{ readonly path: string; readonly digest: string }>;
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
    }
  | {
      readonly ok: false;
      readonly kind: "inputs";
      readonly missing: globalThis.ReadonlyArray<{
        readonly path: string;
        readonly uses: globalThis.ReadonlyArray<"text" | "attribute" | "condition" | "list">;
        readonly scope?: "row" | "computed" | "translation";
        readonly type?: string;
        readonly fields?: globalThis.ReadonlyArray<string>;
      }>;
    }
  | {
      readonly ok: false;
      readonly kind: "stale" | "refused";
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
    };
export const TemplateSectionInsertResult = /* @__PURE__ */ (() =>
  Schema.Union([
    Schema.Struct({
      ok: Schema.Literal(true),
      templates: Schema.Array(
        Schema.Struct({
          id: Schema.String,
          channel: Schema.Union([
            Schema.Literal("email"),
            Schema.Literal("sms"),
            Schema.Literal("whatsapp"),
          ]),
          examples: Schema.Array(
            Schema.Struct({
              name: Schema.String,
              changes: Schema.Array(
                Schema.Struct({
                  part: Schema.Union([
                    Schema.Literal("subject"),
                    Schema.Literal("preheader"),
                    Schema.Literal("text"),
                    Schema.Literal("link"),
                    Schema.Literal("image"),
                    Schema.Literal("appearance"),
                  ]),
                  before: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                  after: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                }),
              ),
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
          path: Schema.String,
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
          template: Schema.String,
          entryPath: Schema.String,
        }),
      ),
      message: Schema.Union([Schema.String, Schema.Null]),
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
          before: Schema.Union([Schema.String, Schema.Null]),
          content: Schema.String.check(
            Schema.isMaxCodePoints(1048576).annotate({
              expected: "a string with at most 1048576 code points",
            }),
          ).check(
            Schema.isMaxLength(1048576).annotate({
              expected: "a value with a length of at most 1048576",
            }),
          ),
        }),
      ),
      assets: Schema.Array(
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
          digest: Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[0-9a-f]{64}$", "u")).annotate({
              expected: "a string matching the RegExp ^[0-9a-f]{64}$",
            }),
          ),
        }),
      ),
      missingTheme: Schema.Array(Schema.String),
      revision: Schema.String.annotate({
        description: "The workspace revision after this request. A dry run leaves it unchanged.",
      }),
      view: Schema.optionalKey(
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
                Schema.isMaxLength(255).annotate({
                  expected: "a value with a length of at most 255",
                }),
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
                    Schema.isMinLength(1).annotate({
                      expected: "a value with a length of at least 1",
                    }),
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
                  fileCount: Schema.Finite.check(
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
                    Schema.isMinLength(1).annotate({
                      expected: "a value with a length of at least 1",
                    }),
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
                    Schema.isPattern(
                      new globalThis.RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$", "u"),
                    ).annotate({
                      expected: "a string matching the RegExp ^[a-z0-9]+(?:-[a-z0-9]+)*$",
                    }),
                  ),
                  name: Schema.String.check(
                    Schema.isMinLength(1).annotate({
                      expected: "a value with a length of at least 1",
                    }),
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
                  fileCount: Schema.Finite.check(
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
                    Schema.isPattern(
                      new globalThis.RegExp("^[A-Za-z0-9._-]{1,128}$", "u"),
                    ).annotate({
                      expected: "a string matching the RegExp ^[A-Za-z0-9._-]{1,128}$",
                    }),
                  ),
                  name: Schema.String.check(
                    Schema.isMinLength(1).annotate({
                      expected: "a value with a length of at least 1",
                    }),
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
                  fileCount: Schema.Finite.check(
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
                    Schema.isMinLength(1).annotate({
                      expected: "a value with a length of at least 1",
                    }),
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
                    Schema.isPattern(
                      new globalThis.RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$", "u"),
                    ).annotate({
                      expected: "a string matching the RegExp ^[a-z0-9]+(?:-[a-z0-9]+)*$",
                    }),
                  ),
                  name: Schema.String.check(
                    Schema.isMinLength(1).annotate({
                      expected: "a value with a length of at least 1",
                    }),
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
        }).annotate({ description: "The workspace after the write. Absent for a dry run." }),
      ),
    }),
    Schema.Struct({
      ok: Schema.Literal(true),
      replayed: Schema.Literal(true).annotate({
        description: "An earlier request with this idempotency key inserted the section already.",
      }),
      revision: Schema.String.annotate({ description: "The workspace revision that insert left." }),
      assets: Schema.Array(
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
          digest: Schema.String.check(
            Schema.isPattern(new globalThis.RegExp("^[0-9a-f]{64}$", "u")).annotate({
              expected: "a string matching the RegExp ^[0-9a-f]{64}$",
            }),
          ),
        }),
      ).annotate({ description: "The images it added." }),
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
              Schema.isMaxLength(255).annotate({
                expected: "a value with a length of at most 255",
              }),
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
                  Schema.isMinLength(1).annotate({
                    expected: "a value with a length of at least 1",
                  }),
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
                  Schema.isMinLength(1).annotate({
                    expected: "a value with a length of at least 1",
                  }),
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
                  Schema.isPattern(
                    new globalThis.RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$", "u"),
                  ).annotate({
                    expected: "a string matching the RegExp ^[a-z0-9]+(?:-[a-z0-9]+)*$",
                  }),
                ),
                name: Schema.String.check(
                  Schema.isMinLength(1).annotate({
                    expected: "a value with a length of at least 1",
                  }),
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
                  Schema.isMinLength(1).annotate({
                    expected: "a value with a length of at least 1",
                  }),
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
                  Schema.isMinLength(1).annotate({
                    expected: "a value with a length of at least 1",
                  }),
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
                  Schema.isPattern(
                    new globalThis.RegExp("^[a-z0-9]+(?:-[a-z0-9]+)*$", "u"),
                  ).annotate({
                    expected: "a string matching the RegExp ^[a-z0-9]+(?:-[a-z0-9]+)*$",
                  }),
                ),
                name: Schema.String.check(
                  Schema.isMinLength(1).annotate({
                    expected: "a value with a length of at least 1",
                  }),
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
      }).annotate({ description: "The workspace now, with any change made since." }),
    }),
    Schema.Struct({
      ok: Schema.Literal(false),
      kind: Schema.Literal("inputs"),
      missing: Schema.Array(
        Schema.Struct({
          path: Schema.String,
          uses: Schema.Array(
            Schema.Union([
              Schema.Literal("text"),
              Schema.Literal("attribute"),
              Schema.Literal("condition"),
              Schema.Literal("list"),
            ]),
          ),
          scope: Schema.optionalKey(
            Schema.Union([
              Schema.Literal("row"),
              Schema.Literal("computed"),
              Schema.Literal("translation"),
            ]),
          ),
          type: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    }),
    Schema.Struct({
      ok: Schema.Literal(false),
      kind: Schema.Union([Schema.Literal("stale"), Schema.Literal("refused")]),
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
    }),
  ]).annotate({ identifier: "TemplateSectionInsertResult" }))();
export type TemplateSection = {
  readonly id: TemplateSectionId;
  readonly namespaceId: NamespaceId | null;
  readonly name: string;
  readonly excerpt: string;
  readonly sourceTemplateId: TemplateId;
  readonly sourceTemplateName: string;
  readonly inputs: globalThis.ReadonlyArray<{
    readonly path: string;
    readonly uses: globalThis.ReadonlyArray<"text" | "attribute" | "condition" | "list">;
    readonly scope?: "row" | "computed" | "translation";
    readonly type?: string;
    readonly fields?: globalThis.ReadonlyArray<string>;
  }>;
  readonly createdAt: string;
  readonly updatedAt: string;
};
export const TemplateSection = /* @__PURE__ */ (() =>
  Schema.Struct({
    id: TemplateSectionId,
    namespaceId: Schema.Union([NamespaceId, Schema.Null]).annotate({
      description:
        "The namespace of the project it was saved from; null at organization level. It goes only into projects of this namespace.",
    }),
    name: Schema.String,
    excerpt: Schema.String.annotate({ description: "Its first words, with fields as written." }),
    sourceTemplateId: TemplateId,
    sourceTemplateName: Schema.String.annotate({
      description:
        "The name the source template had when the section was saved. That template may have changed or been deleted since.",
    }),
    inputs: Schema.Array(
      Schema.Struct({
        path: Schema.String,
        uses: Schema.Array(
          Schema.Union([
            Schema.Literal("text"),
            Schema.Literal("attribute"),
            Schema.Literal("condition"),
            Schema.Literal("list"),
          ]),
        ),
        scope: Schema.optionalKey(
          Schema.Union([
            Schema.Literal("row"),
            Schema.Literal("computed"),
            Schema.Literal("translation"),
          ]),
        ),
        type: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.Array(Schema.String)),
      }),
    ).annotate({
      description: "The fields it reads, which the message it goes into has to supply.",
    }),
    createdAt: Schema.String,
    updatedAt: Schema.String,
  }).annotate({ identifier: "TemplateSection" }))();
export type TemplateSectionPage = {
  readonly items: globalThis.ReadonlyArray<TemplateSection>;
  readonly nextCursor: string | null;
};
export const TemplateSectionPage = /* @__PURE__ */ (() =>
  Schema.Struct({
    items: Schema.Array(TemplateSection),
    nextCursor: Schema.Union([Schema.String, Schema.Null]),
  }).annotate({ identifier: "TemplateSectionPage" }))();
export type TemplateSectionsListQuery = {
  readonly projectId?: TemplateProjectId;
  readonly limit?: number | null;
  readonly cursor?: string;
};
export const TemplateSectionsListQuery = /* @__PURE__ */ (() =>
  Schema.Struct({
    projectId: Schema.optionalKey(TemplateProjectId),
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
export type TemplateSectionsList200 = TemplateSectionPage;
export const TemplateSectionsList200 = TemplateSectionPage;
export type TemplateSectionsList400 = MalformedRequestError;
export const TemplateSectionsList400 = MalformedRequestError;
export type TemplateSectionsList401 = UnauthorizedError;
export const TemplateSectionsList401 = UnauthorizedError;
export type TemplateSectionsList403 = ForbiddenError;
export const TemplateSectionsList403 = ForbiddenError;
export type TemplateSectionsList404 = ResourceNotFoundError;
export const TemplateSectionsList404 = ResourceNotFoundError;
export type TemplateSectionsList422 = ValidationError;
export const TemplateSectionsList422 = ValidationError;
export type TemplateSectionsList500 = InternalError;
export const TemplateSectionsList500 = InternalError;
export type TemplateSectionsList504 = GatewayTimeoutError;
export const TemplateSectionsList504 = GatewayTimeoutError;
export type TemplateSectionsCreateRequestJson = {
  readonly projectId: TemplateProjectId;
  readonly templateId: TemplateId;
  readonly expectedRevision: string;
  readonly file: string;
  readonly start: number;
  readonly end: number;
  readonly name: string;
};
export const TemplateSectionsCreateRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    projectId: TemplateProjectId,
    templateId: TemplateId,
    expectedRevision: Schema.String.annotate({
      description:
        "The workspace revision `file`, `start` and `end` were read at. Any other revision answers 409.",
    }),
    file: Schema.String.annotate({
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
    start: Schema.Finite.annotate({
      description: "Where the element's source starts, in UTF-16 code units.",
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
    end: Schema.Finite.annotate({
      description: "Where the element's source ends, in UTF-16 code units. It is after `start`.",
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
    name: Schema.String.check(
      Schema.isMaxCodePoints(120).annotate({ expected: "a string with at most 120 code points" }),
    )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\S(?:.*\\S)?$", "u")).annotate({
          expected: "a string matching the RegExp ^\\S(?:.*\\S)?$",
        }),
      )
      .check(
        Schema.isMaxLength(120).annotate({ expected: "a value with a length of at most 120" }),
      ),
  }))();
export type TemplateSectionsCreate201 = TemplateSection;
export const TemplateSectionsCreate201 = TemplateSection;
export type TemplateSectionsCreate400 = MalformedRequestError;
export const TemplateSectionsCreate400 = MalformedRequestError;
export type TemplateSectionsCreate401 = UnauthorizedError;
export const TemplateSectionsCreate401 = UnauthorizedError;
export type TemplateSectionsCreate403 = ForbiddenError;
export const TemplateSectionsCreate403 = ForbiddenError;
export type TemplateSectionsCreate404 = ResourceNotFoundError;
export const TemplateSectionsCreate404 = ResourceNotFoundError;
export type TemplateSectionsCreate409 = ConflictError;
export const TemplateSectionsCreate409 = ConflictError;
export type TemplateSectionsCreate422 = ValidationError | TemplateSourceError;
export const TemplateSectionsCreate422 = /* @__PURE__ */ (() =>
  Schema.Union([ValidationError, TemplateSourceError]))();
export type TemplateSectionsCreate500 = InternalError;
export const TemplateSectionsCreate500 = InternalError;
export type TemplateSectionsCreate503 = ServiceUnavailableError;
export const TemplateSectionsCreate503 = ServiceUnavailableError;
export type TemplateSectionsCreate504 = GatewayTimeoutError;
export const TemplateSectionsCreate504 = GatewayTimeoutError;
export type TemplateSectionsDeletePathParams = { readonly id: TemplateSectionId };
export const TemplateSectionsDeletePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateSectionId }))();
export type TemplateSectionsDelete200 = SuccessResponse;
export const TemplateSectionsDelete200 = SuccessResponse;
export type TemplateSectionsDelete400 = MalformedRequestError;
export const TemplateSectionsDelete400 = MalformedRequestError;
export type TemplateSectionsDelete401 = UnauthorizedError;
export const TemplateSectionsDelete401 = UnauthorizedError;
export type TemplateSectionsDelete403 = ForbiddenError;
export const TemplateSectionsDelete403 = ForbiddenError;
export type TemplateSectionsDelete404 = ResourceNotFoundError;
export const TemplateSectionsDelete404 = ResourceNotFoundError;
export type TemplateSectionsDelete422 = ValidationError;
export const TemplateSectionsDelete422 = ValidationError;
export type TemplateSectionsDelete500 = InternalError;
export const TemplateSectionsDelete500 = InternalError;
export type TemplateSectionsDelete504 = GatewayTimeoutError;
export const TemplateSectionsDelete504 = GatewayTimeoutError;
export type TemplateSectionsRenamePathParams = { readonly id: TemplateSectionId };
export const TemplateSectionsRenamePathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateSectionId }))();
export type TemplateSectionsRenameRequestJson = { readonly name: string };
export const TemplateSectionsRenameRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    name: Schema.String.check(
      Schema.isMaxCodePoints(120).annotate({ expected: "a string with at most 120 code points" }),
    )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\S(?:.*\\S)?$", "u")).annotate({
          expected: "a string matching the RegExp ^\\S(?:.*\\S)?$",
        }),
      )
      .check(
        Schema.isMaxLength(120).annotate({ expected: "a value with a length of at most 120" }),
      ),
  }))();
export type TemplateSectionsRename200 = TemplateSection;
export const TemplateSectionsRename200 = TemplateSection;
export type TemplateSectionsRename400 = MalformedRequestError;
export const TemplateSectionsRename400 = MalformedRequestError;
export type TemplateSectionsRename401 = UnauthorizedError;
export const TemplateSectionsRename401 = UnauthorizedError;
export type TemplateSectionsRename403 = ForbiddenError;
export const TemplateSectionsRename403 = ForbiddenError;
export type TemplateSectionsRename404 = ResourceNotFoundError;
export const TemplateSectionsRename404 = ResourceNotFoundError;
export type TemplateSectionsRename409 = ConflictError;
export const TemplateSectionsRename409 = ConflictError;
export type TemplateSectionsRename422 = ValidationError;
export const TemplateSectionsRename422 = ValidationError;
export type TemplateSectionsRename500 = InternalError;
export const TemplateSectionsRename500 = InternalError;
export type TemplateSectionsRename504 = GatewayTimeoutError;
export const TemplateSectionsRename504 = GatewayTimeoutError;
export type TemplateSectionsInsertPathParams = { readonly id: TemplateSectionId };
export const TemplateSectionsInsertPathParams = /* @__PURE__ */ (() =>
  Schema.Struct({ id: TemplateSectionId }))();
export type TemplateSectionsInsertHeaders = { readonly "idempotency-key": string };
export const TemplateSectionsInsertHeaders = /* @__PURE__ */ (() =>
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
export type TemplateSectionsInsertRequestJson = {
  readonly projectId: TemplateProjectId;
  readonly templateId: TemplateId;
  readonly expectedRevision: string;
  readonly file: string;
  readonly start: number;
  readonly end: number;
  readonly side: "before" | "after";
  readonly inputs?: { readonly [x: string]: { readonly path: string } | { readonly text: string } };
  readonly dryRun?: boolean | null;
};
export const TemplateSectionsInsertRequestJson = /* @__PURE__ */ (() =>
  Schema.Struct({
    projectId: TemplateProjectId,
    templateId: TemplateId,
    expectedRevision: Schema.String.annotate({
      description:
        "The workspace revision `file`, `start` and `end` were read at. Any other revision answers 409.",
    }),
    file: Schema.String.annotate({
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
    start: Schema.Finite.annotate({
      description: "Where the element's source starts, in UTF-16 code units.",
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
    end: Schema.Finite.annotate({
      description: "Where the element's source ends, in UTF-16 code units. It is after `start`.",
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
    side: Schema.Union([Schema.Literal("before"), Schema.Literal("after")]).annotate({
      description: "Which side of the selected element the section goes on.",
    }),
    inputs: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Union([
          Schema.Struct({
            path: Schema.String.check(
              Schema.isMinLength(1).annotate({ expected: "a value with a length of at least 1" }),
            )
              .check(
                Schema.isMaxCodePoints(200).annotate({
                  expected: "a string with at most 200 code points",
                }),
              )
              .check(
                Schema.isMaxLength(200).annotate({
                  expected: "a value with a length of at most 200",
                }),
              ),
          }),
          Schema.Struct({
            text: Schema.String.check(
              Schema.isMaxCodePoints(2000).annotate({
                expected: "a string with at most 2000 code points",
              }),
            ).check(
              Schema.isMaxLength(2000).annotate({
                expected: "a value with a length of at most 2000",
              }),
            ),
          }),
        ]),
      )
        .annotate({
          description:
            "For each field the message does not supply under the same name: the message field to read, or words to put in its place.",
        })
        .check(
          Schema.isMaxProperties(100).annotate({ expected: "a value with at most 100 entries" }),
        ),
    ),
    dryRun: Schema.optionalKey(
      Schema.Union([
        Schema.Boolean.annotate({
          description: "Plan the insert and answer what it would change, writing nothing.",
        }),
        Schema.Null,
      ]),
    ),
  }))();
export type TemplateSectionsInsert200 = TemplateSectionInsertResult;
export const TemplateSectionsInsert200 = TemplateSectionInsertResult;
export type TemplateSectionsInsert400 = MalformedRequestError;
export const TemplateSectionsInsert400 = MalformedRequestError;
export type TemplateSectionsInsert401 = UnauthorizedError;
export const TemplateSectionsInsert401 = UnauthorizedError;
export type TemplateSectionsInsert403 = ForbiddenError;
export const TemplateSectionsInsert403 = ForbiddenError;
export type TemplateSectionsInsert404 = ResourceNotFoundError;
export const TemplateSectionsInsert404 = ResourceNotFoundError;
export type TemplateSectionsInsert409 = ConflictError;
export const TemplateSectionsInsert409 = ConflictError;
export type TemplateSectionsInsert422 = TemplateSourceError | ValidationError;
export const TemplateSectionsInsert422 = /* @__PURE__ */ (() =>
  Schema.Union([TemplateSourceError, ValidationError]))();
export type TemplateSectionsInsert500 = InternalError;
export const TemplateSectionsInsert500 = InternalError;
export type TemplateSectionsInsert503 = ServiceUnavailableError;
export const TemplateSectionsInsert503 = ServiceUnavailableError;
export type TemplateSectionsInsert504 = GatewayTimeoutError;
export const TemplateSectionsInsert504 = GatewayTimeoutError;

export const TemplateSectionsListEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.get("templateSectionsList", "/v1/template-sections", {
    query: TemplateSectionsListQuery,
    success: TemplateSectionsList200,
    error: [
      TemplateSectionsList400.pipe(HttpApiSchema.status(400)),
      TemplateSectionsList401.pipe(HttpApiSchema.status(401)),
      TemplateSectionsList403.pipe(HttpApiSchema.status(403)),
      TemplateSectionsList404.pipe(HttpApiSchema.status(404)),
      TemplateSectionsList422.pipe(HttpApiSchema.status(422)),
      TemplateSectionsList500,
      TemplateSectionsList504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templateSections.list")
    .annotate(OpenApi.Summary, "List saved sections")
    .annotate(
      OpenApi.Description,
      "Returns saved sections, newest first. With `projectId`, returns only the sections that can be inserted into that project: those of the same namespace.",
    ))();
export const TemplateSectionsCreateEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("templateSectionsCreate", "/v1/template-sections", {
    payload: TemplateSectionsCreateRequestJson,
    success: TemplateSectionsCreate201.pipe(HttpApiSchema.status(201)),
    error: [
      TemplateSectionsCreate400.pipe(HttpApiSchema.status(400)),
      TemplateSectionsCreate401.pipe(HttpApiSchema.status(401)),
      TemplateSectionsCreate403.pipe(HttpApiSchema.status(403)),
      TemplateSectionsCreate404.pipe(HttpApiSchema.status(404)),
      TemplateSectionsCreate409.pipe(HttpApiSchema.status(409)),
      TemplateSectionsCreate422.pipe(HttpApiSchema.status(422)),
      TemplateSectionsCreate500,
      TemplateSectionsCreate503.pipe(HttpApiSchema.status(503)),
      TemplateSectionsCreate504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templateSections.create")
    .annotate(OpenApi.Summary, "Save a section")
    .annotate(
      OpenApi.Description,
      "Saves one element of a template draft, with the components, styles and images it uses, to insert into other templates. Saving the same content under the same name again returns the section already saved. Text with no styling of its own, such as a plain `p`, takes the styling of the message it goes into. Answers 422 with the reason when a rule the section relies on cannot be kept.",
    ))();
export const TemplateSectionsDeleteEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.delete("templateSectionsDelete", "/v1/template-sections/:id", {
    params: TemplateSectionsDeletePathParams,
    success: TemplateSectionsDelete200,
    error: [
      TemplateSectionsDelete400.pipe(HttpApiSchema.status(400)),
      TemplateSectionsDelete401.pipe(HttpApiSchema.status(401)),
      TemplateSectionsDelete403.pipe(HttpApiSchema.status(403)),
      TemplateSectionsDelete404.pipe(HttpApiSchema.status(404)),
      TemplateSectionsDelete422.pipe(HttpApiSchema.status(422)),
      TemplateSectionsDelete500,
      TemplateSectionsDelete504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templateSections.delete")
    .annotate(OpenApi.Summary, "Delete a saved section")
    .annotate(
      OpenApi.Description,
      "Deletes a saved section and its images. Templates it was inserted into keep their own copies.",
    ))();
export const TemplateSectionsRenameEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.patch("templateSectionsRename", "/v1/template-sections/:id", {
    params: TemplateSectionsRenamePathParams,
    payload: TemplateSectionsRenameRequestJson,
    success: TemplateSectionsRename200,
    error: [
      TemplateSectionsRename400.pipe(HttpApiSchema.status(400)),
      TemplateSectionsRename401.pipe(HttpApiSchema.status(401)),
      TemplateSectionsRename403.pipe(HttpApiSchema.status(403)),
      TemplateSectionsRename404.pipe(HttpApiSchema.status(404)),
      TemplateSectionsRename409.pipe(HttpApiSchema.status(409)),
      TemplateSectionsRename422.pipe(HttpApiSchema.status(422)),
      TemplateSectionsRename500,
      TemplateSectionsRename504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templateSections.rename")
    .annotate(OpenApi.Summary, "Rename a saved section")
    .annotate(
      OpenApi.Description,
      "Changes a saved section's name. Answers 409 when the same content is already saved under that name.",
    ))();
export const TemplateSectionsInsertEndpoint = /* @__PURE__ */ (() =>
  HttpApiEndpoint.post("templateSectionsInsert", "/v1/template-sections/:id/insert", {
    params: TemplateSectionsInsertPathParams,
    headers: TemplateSectionsInsertHeaders,
    payload: TemplateSectionsInsertRequestJson,
    success: TemplateSectionsInsert200,
    error: [
      TemplateSectionsInsert400.pipe(HttpApiSchema.status(400)),
      TemplateSectionsInsert401.pipe(HttpApiSchema.status(401)),
      TemplateSectionsInsert403.pipe(HttpApiSchema.status(403)),
      TemplateSectionsInsert404.pipe(HttpApiSchema.status(404)),
      TemplateSectionsInsert409.pipe(HttpApiSchema.status(409)),
      TemplateSectionsInsert422.pipe(HttpApiSchema.status(422)),
      TemplateSectionsInsert500,
      TemplateSectionsInsert503.pipe(HttpApiSchema.status(503)),
      TemplateSectionsInsert504.pipe(HttpApiSchema.status(504)),
    ],
  })
    .middleware(ApiKeySecurityMiddleware)
    .annotate(OpenApi.Identifier, "templateSections.insert")
    .annotate(OpenApi.Summary, "Insert a saved section")
    .annotate(
      OpenApi.Description,
      "Puts a copy of a saved section beside an element of a template draft, writing its text and images together at `expectedRevision`. Answers `ok: false` with the fields it still needs, or why it cannot go there. If the answer is lost, send the same request again with the same `Idempotency-Key`: for up to 24 hours, an insert that already wrote answers `replayed: true` and writes nothing. The key with any other request, or any other request at a revision that has moved, answers 409.",
    ))();
