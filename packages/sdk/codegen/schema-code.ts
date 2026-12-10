import { Codegen, Predicate, type SchemaRepresentation } from "effect";

/**
 * Per-schema source for a multi-document: the root expressions in input order, each named
 * reference split into recursive and non-recursive definitions, and any extra imports the
 * expressions need beyond `effect/Schema`.
 */
export interface SchemaCodeDocument {
  readonly codes: ReadonlyArray<SchemaRepresentation.Code>;
  readonly references: {
    /** Dependencies before their dependents. */
    readonly nonRecursives: ReadonlyArray<{
      readonly $ref: string;
      readonly code: SchemaRepresentation.Code;
    }>;
    /** Definitions on a reference cycle; their recursive references render suspended. */
    readonly recursives: ReadonlyMap<string, SchemaRepresentation.Code>;
  };
  readonly imports: ReadonlyArray<string>;
}

const SCHEMA_IMPORT = 'import * as Schema from "effect/Schema"';

const representationReferences = (
  root: SchemaRepresentation.Representation,
  names: ReadonlySet<string>,
): ReadonlySet<string> => {
  const references = new Set<string>();
  const visit = (value: unknown): void => {
    if (Array.isArray(value)) {
      value.forEach(visit);
      return;
    }
    if (!Predicate.isObject(value) || typeof value === "function") return;
    if (value._tag === "Reference" && typeof value.$ref === "string") {
      if (names.has(value.$ref)) references.add(value.$ref);
      return;
    }
    for (const [key, child] of Object.entries(value)) {
      if (key !== "annotations") visit(child);
    }
  };
  visit(root);
  return references;
};

// Definitions on a cycle are recursive; the rest are ordered by Kahn's algorithm in definition
// order, so a dependency always precedes its dependents.
const topologicalSort = (
  references: SchemaRepresentation.References,
): { readonly nonRecursives: ReadonlyArray<string>; readonly recursives: ReadonlySet<string> } => {
  const identifiers = Object.keys(references);
  const names = new Set(identifiers);
  const dependencies = new Map(
    identifiers.map((name) => [name, representationReferences(references[name]!, names)]),
  );
  const recursive = new Set<string>();
  const state = new Map<string, "visiting" | "done">();
  const stack: Array<string> = [];
  const visit = (name: string): void => {
    const current = state.get(name);
    if (current === "visiting") {
      for (const member of stack.slice(stack.indexOf(name))) recursive.add(member);
      return;
    }
    if (current === "done") return;
    state.set(name, "visiting");
    stack.push(name);
    for (const dependency of dependencies.get(name) ?? []) visit(dependency);
    stack.pop();
    state.set(name, "done");
  };
  identifiers.forEach(visit);

  const inDegree = new Map<string, number>();
  const dependents = new Map<string, Set<string>>();
  for (const name of identifiers) {
    if (recursive.has(name)) continue;
    inDegree.set(name, 0);
    dependents.set(name, new Set());
  }
  for (const [name, internal] of dependencies) {
    if (recursive.has(name)) continue;
    for (const dependency of internal) {
      if (recursive.has(dependency)) continue;
      inDegree.set(name, (inDegree.get(name) ?? 0) + 1);
      dependents.get(dependency)?.add(name);
    }
  }
  const queue = [...inDegree].filter(([, degree]) => degree === 0).map(([name]) => name);
  for (let index = 0; index < queue.length; index++) {
    for (const dependent of dependents.get(queue[index]!) ?? []) {
      const degree = (inDegree.get(dependent) ?? 0) - 1;
      inDegree.set(dependent, degree);
      if (degree === 0) queue.push(dependent);
    }
  }
  return { nonRecursives: queue, recursives: recursive };
};

// Effect's printer requires explicit suspensions on recursive paths. Inside a recursive
// definition, wrap every reference to a recursive definition that no suspension already covers.
const suspendRecursiveReferences = (
  representation: SchemaRepresentation.Representation,
  recursives: ReadonlySet<string>,
): SchemaRepresentation.Representation => {
  const visit = (value: unknown): unknown => {
    if (Array.isArray(value)) return value.map(visit);
    if (!Predicate.isObject(value) || typeof value === "function") return value;
    if (value._tag === "Suspend") return value;
    if (value._tag === "Reference" && typeof value.$ref === "string") {
      return recursives.has(value.$ref) ? { _tag: "Suspend", checks: [], thunk: value } : value;
    }
    return Object.fromEntries(
      Object.entries(value).map(([key, child]) => [
        key,
        key === "annotations" ? child : visit(child),
      ]),
    );
  };
  return visit(representation) as SchemaRepresentation.Representation;
};

const declarationPattern = /^export (type|const) ([$_\p{ID_Start}][$‌‍\p{ID_Continue}]*) = /u;

/**
 * A declaration `toCode` callback may wrap its supplied expressions in a call or generic named
 * by a marker; `rewriteMarkers` then edits each marked span in the printed source, after
 * Effect's printer has resolved the supplied expressions into text.
 */
export interface SourceMarker {
  readonly name: string;
  readonly runtime: (args: readonly [string, string]) => string;
  readonly Type: (args: readonly [string, string]) => string;
}

const QUOTES = new Set(['"', "'", "`"]);

// Finds the top-level comma and the closing bracket of a two-argument marker whose argument list
// starts at `start`; string literals are skipped.
const scanArguments = (
  source: string,
  start: number,
  brackets: { readonly open: string; readonly close: string },
): { readonly comma: number; readonly close: number } => {
  let depth = 1;
  let comma = -1;
  for (let index = start; index < source.length; index++) {
    const char = source[index]!;
    if (QUOTES.has(char)) {
      for (index++; index < source.length && source[index] !== char; index++) {
        if (source[index] === "\\") index++;
      }
      continue;
    }
    if (brackets.open.includes(char)) depth++;
    else if (brackets.close.includes(char)) {
      depth--;
      if (depth === 0) {
        if (comma === -1) throw new Error(`Marker without two arguments: ${source}`);
        return { comma, close: index };
      }
    } else if (char === "," && depth === 1 && comma === -1) comma = index;
  }
  throw new Error(`Unterminated marker in ${source}`);
};

const rewriteMarkers = (
  source: string,
  kind: "runtime" | "Type",
  markers: ReadonlyArray<SourceMarker>,
): string => {
  const brackets =
    kind === "runtime"
      ? { open: "([{", close: ")]}", start: "(" }
      : { open: "([{<", close: ")]}>", start: "<" };
  let result = source;
  for (const marker of markers) {
    const token = `${marker.name}${brackets.start}`;
    // The last marker holds no other, so rewriting from the end handles nesting.
    for (let at = result.lastIndexOf(token); at !== -1; at = result.lastIndexOf(token)) {
      const start = at + token.length;
      const { comma, close } = scanArguments(result, start, brackets);
      const args = [
        result.slice(start, comma).trim(),
        result.slice(comma + 1, close).trim(),
      ] as const;
      result = `${result.slice(0, at)}${marker[kind](args)}${result.slice(close + 1)}`;
    }
  }
  return result;
};

/** Print each root and reference of a multi-document through Effect's schema code generator. */
export const toSchemaCodeDocument = (
  document: SchemaRepresentation.MultiDocument,
  markers: ReadonlyArray<SourceMarker> = [],
): SchemaCodeDocument => {
  const sorted = topologicalSort(document.references);
  const references: Record<string, SchemaRepresentation.Representation> = {};
  for (const [name, representation] of Object.entries(document.references)) {
    references[name] = sorted.recursives.has(name)
      ? suspendRecursiveReferences(representation, sorted.recursives)
      : representation;
  }
  const module = new Codegen.Module();
  const roots = module.addSchemas(
    Object.fromEntries(
      document.representations.map((representation, index) => [`__root${index}`, representation]),
    ),
    { references },
  );
  const output = module.finalize();
  const printed = new Map<string, { runtime?: string; Type?: string }>();
  for (const { fragments } of output.declarations) {
    for (const fragment of fragments) {
      const match = declarationPattern.exec(fragment);
      if (match === null) throw new Error(`Unexpected generated declaration: ${fragment}`);
      const [prefix, kind, name] = match;
      const entry = printed.get(name!) ?? {};
      const source = rewriteMarkers(
        fragment.slice(prefix.length),
        kind === "type" ? "Type" : "runtime",
        markers,
      );
      if (kind === "type") entry.Type = source;
      else entry.runtime = source;
      printed.set(name!, entry);
    }
  }
  const codeOf = (name: string): SchemaRepresentation.Code => {
    const entry = printed.get(name);
    if (entry?.runtime === undefined || entry.Type === undefined)
      throw new Error(`Missing generated schema code for ${name}`);
    return { runtime: entry.runtime, Type: entry.Type };
  };
  const rootNames = [...roots.values()].map((binding) => binding.name);
  const expected = new Set([...rootNames, ...Object.keys(references)]);
  const unexpected = [...printed.keys()].filter((name) => !expected.has(name));
  if (unexpected.length > 0)
    throw new Error(`Unsupported auxiliary schema declarations: ${unexpected.join(", ")}`);
  if (!output.imports.includes(SCHEMA_IMPORT))
    throw new Error(
      `Generated schemas do not import Schema as Schema: ${output.imports.join("; ")}`,
    );
  return {
    codes: rootNames.map(codeOf),
    references: {
      nonRecursives: sorted.nonRecursives.map(($ref) => ({ $ref, code: codeOf($ref) })),
      recursives: new Map([...sorted.recursives].map(($ref) => [$ref, codeOf($ref)])),
    },
    imports: output.imports.filter((line) => line !== SCHEMA_IMPORT),
  };
};
