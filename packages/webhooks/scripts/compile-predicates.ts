import { Schema } from "effect";

/** Compile the wire-schema subset into shared predicates without a customer validation runtime. */
export const compilePredicates = () => {
  const functions: string[] = [];
  const memo = new Map<string, string>();
  const object = Schema.decodeUnknownSync(Schema.Record(Schema.String, Schema.Unknown));
  const schemas = Schema.decodeUnknownSync(
    Schema.Array(Schema.Record(Schema.String, Schema.Unknown)),
  );
  const strings = Schema.decodeUnknownSync(Schema.Array(Schema.String));
  const supported = new Set([
    "type",
    "properties",
    "required",
    "additionalProperties",
    "enum",
    "anyOf",
    "$ref",
    "items",
    "pattern",
    "description",
    "title",
    "$comment",
    "minimum",
    "maximum",
    "exclusiveMinimum",
    "exclusiveMaximum",
    "minLength",
    "maxLength",
    "minItems",
    "maxItems",
  ]);
  const compile = (input: unknown, definitions: Readonly<Record<string, unknown>>): string => {
    const schema = object(input);
    for (const key of Object.keys(schema)) {
      if (!supported.has(key)) throw new Error(`Unsupported webhook validation keyword: ${key}`);
    }
    if (schema.$ref !== undefined) {
      for (const key of Object.keys(schema)) {
        if (!["$ref", "description", "title", "$comment"].includes(key))
          throw new Error(`Unsupported webhook reference sibling: ${key}`);
      }
      const ref = Schema.decodeUnknownSync(Schema.String)(schema.$ref);
      if (!ref.startsWith("#/$defs/")) throw new Error(`Unsupported reference: ${ref}`);
      const definition = definitions[ref.slice(8)];
      if (definition === undefined) throw new Error(`Missing reference: ${ref}`);
      return compile(definition, definitions);
    }
    // A Set, because several keywords can require the same type guard.
    const tests = new Set<string>();
    const name = `validate${functions.length}`;
    // Reserve before compiling children so each predicate has a distinct name.
    functions.push("");
    if (schema.type !== undefined) {
      if (typeof schema.type !== "string") {
        throw new Error(`Unsupported webhook schema type: ${JSON.stringify(schema.type)}`);
      }
      switch (schema.type) {
        case "object":
          tests.add("isObject(value)");
          break;
        case "array":
          tests.add("Array.isArray(value)");
          break;
        case "null":
          tests.add("value === null");
          break;
        case "string":
        case "boolean":
          tests.add(`typeof value === ${JSON.stringify(schema.type)}`);
          break;
        case "integer":
          tests.add('typeof value === "number"');
          tests.add("Number.isInteger(value)");
          break;
        case "number":
          tests.add('typeof value === "number"');
          tests.add("Number.isFinite(value)");
          break;
        default:
          throw new Error(`Unsupported webhook schema type: ${schema.type}`);
      }
    }
    for (const [key, operator] of [
      ["minimum", ">="],
      ["maximum", "<="],
      ["exclusiveMinimum", ">"],
      ["exclusiveMaximum", "<"],
    ]) {
      if (schema[key!] !== undefined) {
        tests.add('typeof value === "number"');
        tests.add(`value ${operator} ${Schema.decodeUnknownSync(Schema.Finite)(schema[key!])}`);
      }
    }
    for (const [key, operator] of [
      ["minLength", ">="],
      ["maxLength", "<="],
    ]) {
      if (schema[key!] !== undefined) {
        tests.add('typeof value === "string"');
        tests.add(
          `Array.from(value).length ${operator} ${Schema.decodeUnknownSync(Schema.Finite)(schema[key!])}`,
        );
      }
    }
    for (const [key, operator] of [
      ["minItems", ">="],
      ["maxItems", "<="],
    ]) {
      if (schema[key!] !== undefined) {
        tests.add("Array.isArray(value)");
        tests.add(
          `value.length ${operator} ${Schema.decodeUnknownSync(Schema.Finite)(schema[key!])}`,
        );
      }
    }
    if (schema.enum !== undefined) {
      const values = Schema.decodeUnknownSync(
        Schema.Array(Schema.Union([Schema.String, Schema.Finite, Schema.Boolean, Schema.Null])),
      )(schema.enum);
      tests.add(
        `(${values.map((value) => `value === ${JSON.stringify(value)}`).join(" || ") || "false"})`,
      );
    }
    if (schema.pattern !== undefined) {
      const pattern = Schema.decodeUnknownSync(Schema.String)(schema.pattern);
      tests.add('typeof value === "string"');
      tests.add(`new RegExp(${JSON.stringify(pattern)}, "u").test(value)`);
    }
    if (schema.anyOf !== undefined) {
      let members = schemas(schema.anyOf);
      // A bare string member accepts whatever the other string members do, so they are not emitted.
      const anyString = members.find(
        (member) => member.type === "string" && Object.keys(member).length === 1,
      );
      if (anyString !== undefined)
        members = members.filter((member) => member === anyString || member.type !== "string");
      tests.add(
        `(${members.map((member) => `${compile(member, definitions)}(value)`).join(" || ")})`,
      );
    }
    if (schema.items !== undefined) {
      tests.add("Array.isArray(value)");
      tests.add(`value.every(${compile(schema.items, definitions)})`);
    }
    if (
      schema.properties !== undefined ||
      schema.required !== undefined ||
      schema.additionalProperties !== undefined
    ) {
      tests.add("isObject(value)");
      const properties = schema.properties === undefined ? {} : object(schema.properties);
      const required = new Set(schema.required === undefined ? [] : strings(schema.required));
      for (const key of required) {
        if (!Object.hasOwn(properties, key))
          tests.add(`Object.hasOwn(value, ${JSON.stringify(key)})`);
      }
      for (const [key, member] of Object.entries(properties)) {
        tests.add(
          `${required.has(key) ? "required" : "optional"}(value, ${JSON.stringify(key)}, ${compile(member, definitions)})`,
        );
      }
      if (schema.additionalProperties === false) {
        tests.add(
          Object.keys(properties).length === 0
            ? "Object.keys(value).length === 0"
            : `Object.keys(value).every((key) => ${JSON.stringify(Object.keys(properties))}.includes(key))`,
        );
      } else if (
        schema.additionalProperties !== undefined &&
        schema.additionalProperties !== true
      ) {
        tests.add(
          `Object.entries(value).every(([key, item]) => ${Object.keys(properties).length === 0 ? "false" : `${JSON.stringify(Object.keys(properties))}.includes(key)`} || ${compile(schema.additionalProperties, definitions)}(item))`,
        );
      }
    }
    const expression = [...tests].join(" && ") || "true";
    const existing = memo.get(expression);
    if (existing !== undefined) return existing;
    memo.set(expression, name);
    functions[Number(name.slice(8))] =
      `const ${name} = (value: unknown): boolean => ${expression};`;
    return name;
  };
  return {
    compile,
    source: () =>
      `type Predicate = (value: unknown) => boolean;
export const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const required = (value: Record<string, unknown>, key: string, valid: Predicate): boolean => Object.hasOwn(value, key) && valid(value[key]);
const optional = (value: Record<string, unknown>, key: string, valid: Predicate): boolean => !Object.hasOwn(value, key) || valid(value[key]);
` + functions.filter(Boolean).join("\n"),
  };
};
