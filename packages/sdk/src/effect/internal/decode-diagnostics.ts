import { Schema, SchemaAST, SchemaIssue } from "effect";

// Field-level descriptions of a response that did not match its schema, safe to put in an error
// message: each names a path and what the schema expected there, never the value received. The
// client decodes without `reportInput`, so Effect's issue messages carry no input; this walk also
// replaces record keys, which come from the response body, with `[*]`. Paths name declared fields
// and array indices only.

/** Fields a message lists before counting the rest. */
const MAX_FINDINGS = 5;

interface Finding {
  readonly path: string;
  readonly message: string;
}

const leafFormatter = /* @__PURE__ */ SchemaIssue.makeFormatterStandardSchemaV1();

const IDENTIFIER = /^[A-Za-z_$][\w$]*$/;

const identifierOf = (ast: SchemaAST.AST): string | undefined => {
  const identifier = ast.annotations?.["identifier"];
  return typeof identifier === "string" ? identifier : undefined;
};

const declaredKeys = (ast: SchemaAST.AST): ReadonlySet<PropertyKey> | undefined =>
  SchemaAST.isObjects(ast)
    ? new Set(ast.propertySignatures.map((signature) => signature.name))
    : undefined;

const segment = (key: PropertyKey, declared: ReadonlySet<PropertyKey> | undefined): string => {
  if (typeof key === "number") return `[${key}]`;
  if (typeof key === "string" && declared?.has(key) === true) {
    return IDENTIFIER.test(key) ? `.${key}` : `[${JSON.stringify(key)}]`;
  }
  return "[*]";
};

/** The members of a union no branch of which matched, by name when they have one. */
const unionExpectation = (issue: SchemaIssue.AnyOf): string | undefined => {
  if (!SchemaAST.isUnion(issue.ast)) return undefined;
  const names = issue.ast.types.map(identifierOf);
  return names.every((name) => name !== undefined) ? `one of ${names.join(" | ")}` : undefined;
};

/** Effect's own message for an issue with no structure left to walk. */
const pushLeaves = (issue: SchemaIssue.Issue, path: string, findings: Array<Finding>): void => {
  for (const leaf of leafFormatter(issue).issues) {
    const nested = (leaf.path ?? [])
      .map((key) => segment(typeof key === "object" ? key.key : key, undefined))
      .join("");
    findings.push({ path: path + nested, message: leaf.message });
  }
};

const collect = (
  issue: SchemaIssue.Issue,
  path: string,
  declared: ReadonlySet<PropertyKey> | undefined,
  findings: Array<Finding>,
): void => {
  switch (issue._tag) {
    case "Pointer": {
      const pointed = issue.path.map((key) => segment(key, declared)).join("");
      collect(issue.issue, path + pointed, undefined, findings);
      return;
    }
    case "Composite": {
      const keys = declaredKeys(issue.ast);
      const named = path === "" ? (identifierOf(issue.ast) ?? "") : path;
      for (const child of issue.issues) collect(child, named, keys, findings);
      return;
    }
    case "Encoding": {
      const named = path === "" ? (identifierOf(issue.ast) ?? "") : path;
      collect(issue.issue, named, declared, findings);
      return;
    }
    case "AnyOf": {
      if (issue.issues.length > 0) {
        for (const child of issue.issues) collect(child, path, declared, findings);
        return;
      }
      const expected = unionExpectation(issue);
      if (expected === undefined) pushLeaves(issue, path, findings);
      else findings.push({ path, message: `Expected ${expected}` });
      return;
    }
    case "Filter":
    case "Forbidden":
    case "InvalidType":
    case "InvalidValue":
    case "MissingKey":
    case "OneOf":
    case "UnexpectedKey":
      pushLeaves(issue, path, findings);
      return;
  }
};

/** `path: expected` for at most {@link MAX_FINDINGS} fields, then how many more failed. */
export const describeIssue = (issue: SchemaIssue.Issue): string => {
  const findings: Array<Finding> = [];
  collect(issue, "", undefined, findings);
  const shown = findings
    .slice(0, MAX_FINDINGS)
    .map(({ path, message }) => (path === "" ? message : `${path.replace(/^\./, "")}: ${message}`));
  const more = findings.length - shown.length;
  return more > 0 ? `${shown.join("; ")}; and ${more} more` : shown.join("; ");
};

/** The operation as the API names it, with its method and path template (never its values). */
export interface OperationLabel {
  readonly name: string;
  readonly method: string;
  readonly path: string;
}

const label = (operation: OperationLabel): string =>
  `${operation.name} (${operation.method} ${operation.path})`;

/** The description for an error-status body that matched none of the endpoint's error schemas. */
export const errorBodyDescription = (
  operation: OperationLabel,
  status: number,
  error: Schema.SchemaError,
): string =>
  `${label(operation)} returned a ${status} body that does not match its declared errors: ${describeIssue(error.issue)}`;

/** The message for a success body that did not match the endpoint's success schema. */
export const successBodyMessage = (
  operation: OperationLabel,
  status: number,
  error: Schema.SchemaError,
): string =>
  `${label(operation)} returned a ${status} response that does not match its schema: ${describeIssue(error.issue)}`;
