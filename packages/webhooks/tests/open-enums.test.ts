import { describe, expect, it } from "@effect/vitest";
import { Predicate } from "effect";

import { openEnums } from "../scripts/open-enums.js";
import { WebhookEventJsonSchemas } from "../src/json-schemas.gen.js";

const string = (...values: ReadonlyArray<string>) => ({ type: "string", enum: values });
const open = (...values: ReadonlyArray<string>) => ({
  anyOf: [string(...values), { type: "string" }],
});
const object = (properties: Readonly<Record<string, object>>) => ({
  type: "object",
  properties,
});

describe("open enums", () => {
  it("opens a multi-value string enum and leaves a single value strict", () => {
    expect(openEnums(object({ state: string("a", "b"), currency: string("USD") }))).toEqual(
      object({ state: open("a", "b"), currency: string("USD") }),
    );
  });

  it("keeps the enum that tells union members apart, under a property they share", () => {
    const member = (channel: ReadonlyArray<string>) =>
      object({ channel: string(...channel), category: string("x", "y") });
    const event = (channel: ReadonlyArray<string>) => object({ data: member(channel) });
    const opened = (channel: ReadonlyArray<string>) =>
      object({ channel: string(...channel), category: open("x", "y") });

    expect(openEnums(object({ data: { anyOf: [member(["a"]), member(["b", "c"])] } }))).toEqual(
      object({ data: { anyOf: [opened(["a"]), opened(["b", "c"])] } }),
    );
    expect(openEnums({ anyOf: [event(["a"]), event(["b", "c"])] })).toEqual({
      anyOf: [object({ data: opened(["a"]) }), object({ data: opened(["b", "c"]) })],
    });
  });

  it("finds a discriminator behind a nullable or nested union", () => {
    const kinds = (...values: ReadonlyArray<string>) =>
      object({ kind: { anyOf: [string(...values), { type: "null" }] } });
    const union = { anyOf: [{ anyOf: [kinds("a", "b"), { type: "null" }] }, kinds("c", "d")] };
    expect(openEnums(union)).toEqual(union);
  });

  it("leaves only the failed message channel closed in the published schemas", () => {
    const closed: Array<string> = [];
    const visit = (node: unknown, path: string): void => {
      if (Array.isArray(node)) {
        for (const member of node) visit(member, path);
        return;
      }
      if (!Predicate.isObject(node)) return;
      if ("anyOf" in node && Array.isArray(node.anyOf)) {
        const [known, rest] = node.anyOf;
        // The open form pairs the known values with any other string.
        if (node.anyOf.length === 2 && known?.enum && rest?.type === "string" && !rest.enum) return;
      }
      if ("enum" in node && Array.isArray(node.enum) && node.enum.length > 1) closed.push(path);
      for (const [key, member] of Object.entries(node)) {
        visit(member, ["properties", "anyOf"].includes(key) ? path : `${path}.${key}`);
      }
    };
    for (const [type, schema] of Object.entries(WebhookEventJsonSchemas)) visit(schema, type);
    expect(closed).toEqual(["message.failed.data.channel"]);
  });
});
