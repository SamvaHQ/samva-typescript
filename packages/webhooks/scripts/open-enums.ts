import { Predicate } from "effect";

type Path = ReadonlyArray<string>;
type Node = Readonly<Record<string, unknown>>;

const isNode = (value: unknown): value is Node =>
  Predicate.isObject(value) && !Array.isArray(value);

const childSchemas = (schema: Node): ReadonlyArray<readonly [string, unknown]> => {
  const children: Array<readonly [string, unknown]> = Object.entries(
    isNode(schema.properties) ? schema.properties : {},
  );
  if (schema.items !== undefined) children.push(["[]", schema.items]);
  if (isNode(schema.additionalProperties)) children.push(["*", schema.additionalProperties]);
  return children;
};

/** The enum values a union member allows at each property path below it. */
const enumsByPath = (
  schema: unknown,
  path: Path = [],
  found = new Map<string, Set<unknown>>(),
): ReadonlyMap<string, ReadonlySet<unknown>> => {
  if (!isNode(schema)) return found;
  if (Array.isArray(schema.enum)) {
    const key = JSON.stringify(path);
    found.set(key, new Set([...(found.get(key) ?? []), ...schema.enum]));
  }
  for (const member of Array.isArray(schema.anyOf) ? schema.anyOf : [])
    enumsByPath(member, path, found);
  for (const [name, child] of childSchemas(schema)) enumsByPath(child, [...path, name], found);
  return found;
};

/** Property paths whose enums differ between union members, which is how a reader tells them apart. */
const discriminators = (members: ReadonlyArray<unknown>): ReadonlyArray<Path> => {
  const seen = new Map<string, ReadonlySet<unknown>>();
  const differing = new Set<string>();
  for (const member of members) {
    for (const [key, values] of enumsByPath(member)) {
      const other = seen.get(key);
      if (other === undefined) seen.set(key, values);
      else if (other.size !== values.size || [...values].some((value) => !other.has(value)))
        differing.add(key);
    }
  }
  // The empty path is a union of bare values, not a property that tells objects apart.
  return [...differing].map((key): Path => JSON.parse(key)).filter((path) => path.length > 0);
};

const open = (schema: unknown, closed: ReadonlyArray<Path>): unknown => {
  if (!isNode(schema)) return schema;
  // References would hide a union member's enums from discriminator detection.
  if (schema.$ref !== undefined) throw new Error("Webhook schemas must inline every definition");
  const { type, enum: values, ...rest } = schema;
  if (
    type === "string" &&
    Array.isArray(values) &&
    values.length > 1 &&
    !closed.some((path) => path.length === 0)
  )
    return { ...rest, anyOf: [{ type, enum: values }, { type }] };

  const below = (name: string) =>
    closed.filter((path) => path[0] === name).map((path) => path.slice(1));
  const result: Record<string, unknown> = { ...schema };
  if (Array.isArray(schema.anyOf)) {
    const here = [...closed, ...discriminators(schema.anyOf)];
    result.anyOf = schema.anyOf.map((member) => open(member, here));
  }
  if (isNode(schema.properties))
    result.properties = Object.fromEntries(
      Object.entries(schema.properties).map(([name, child]) => [name, open(child, below(name))]),
    );
  if (schema.items !== undefined) result.items = open(schema.items, below("[]"));
  if (isNode(schema.additionalProperties))
    result.additionalProperties = open(schema.additionalProperties, below("*"));
  return result;
};

/**
 * Let a signed event carry a string value this package does not list yet: each multi-value string
 * enum becomes "one of the known values, or any string". An enum that tells union members apart
 * stays closed, so a payload cannot pass as the wrong member.
 */
export const openEnums = (schema: unknown): unknown => open(schema, []);
