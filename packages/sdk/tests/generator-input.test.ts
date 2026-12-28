import { describe, expect, it } from "@effect/vitest";
import { readPublicOpenApi } from "@samva/openapi/document";
import { Predicate } from "effect";

import { buildSpec } from "../scripts/openapi";

/**
 * The SDK is generated from the public document with two generator-specific changes: request bodies
 * are inlined so the Promise client keeps flat parameters, and what the document says only to
 * readers (examples, response headers, per-operation credentials) is dropped.
 */

const published = readPublicOpenApi();
const spec = buildSpec(published);

const templateCreateBody = (document: unknown): unknown => {
  const paths = Predicate.isObject(document) ? document.paths : undefined;
  const pathItem = Predicate.isObject(paths) ? paths["/v1/templates"] : undefined;
  const post = Predicate.isObject(pathItem) ? pathItem.post : undefined;
  const requestBody = Predicate.isObject(post) ? post.requestBody : undefined;
  const content = Predicate.isObject(requestBody) ? requestBody.content : undefined;
  const json = Predicate.isObject(content) ? content["application/json"] : undefined;
  return Predicate.isObject(json) ? json.schema : undefined;
};

describe("SDK generator input", () => {
  it("inlines request bodies while keeping the named component", () => {
    const body = templateCreateBody(spec);
    expect(Predicate.isObject(body) && "$ref" in body).toBe(false);
    expect(Predicate.isObject(body) ? body.properties : undefined).toMatchObject({
      name: expect.anything(),
    });
    const components = Predicate.isObject(spec.components) ? spec.components : {};
    const schemas = Predicate.isObject(components.schemas) ? components.schemas : {};
    expect(schemas.CreateTemplatePayload).toBeDefined();
  });

  it("excludes the private issue-agent surface", () => {
    const paths = Object.keys(spec.paths ?? {});
    expect(paths).toContain("/v1/newsletters/{id}/issues");
    expect(paths.filter((path) => path.includes("/issues/agent"))).toEqual([]);
    expect(JSON.stringify(spec)).not.toContain("newsletterIssueAgent.");
  });

  it("reads one client credential and no reader-only metadata", () => {
    const text = JSON.stringify(spec.paths);
    // The published document carries these examples; a template variable's own `example` field stays.
    expect(JSON.stringify(published.paths)).toContain('"example":"msg_');
    expect(text).not.toContain('"example":"msg_');
    expect(text).not.toContain('"session":[]');
    expect(spec.components).toMatchObject({ securitySchemes: { apiKey: { in: "header" } } });
    expect(spec.components).not.toHaveProperty("securitySchemes.session");
  });

  it("otherwise matches the published document", () => {
    const schemas = (document: typeof spec) =>
      Predicate.isObject(document.components) && Predicate.isObject(document.components.schemas)
        ? document.components.schemas
        : {};
    const withoutExamples = Object.entries(schemas(published)).map(([name, schema]) => {
      if (!name.endsWith("Error") || !Predicate.isObject(schema)) return [name, schema];
      const { examples: _, ...rest } = schema;
      return [name, rest];
    });
    expect(schemas(spec)).toEqual(Object.fromEntries(withoutExamples));
    expect(Object.keys(spec.paths ?? {})).toEqual(Object.keys(published.paths ?? {}));
  });
});
