import { describe, expect, it } from "@effect/vitest";

import { brandsGet, brandsList } from "../src/effect/descriptors/brands";
import { BrandsGetEndpoint, BrandsListEndpoint } from "../src/effect/generated/brands";
import { operation } from "../src/effect/internal/operation";

describe("operation binding", () => {
  it("binds an operation to its own endpoint", () => {
    expect(typeof operation("brandsGet", BrandsGetEndpoint, brandsGet)).toBe("function");
  });

  it("refuses an endpoint that belongs to another operation", () => {
    // The thunks return nothing: comparing the wrappers' result types is beyond the checker's
    // complexity limit, and only the throw matters here.
    expect(() => {
      operation("brandsList", BrandsGetEndpoint, brandsList);
    }).toThrow("brandsList is bound to the brandsGet endpoint");
    expect(() => {
      operation("brandsGet", BrandsListEndpoint, brandsGet);
    }).toThrow("brandsGet is bound to the brandsList endpoint");
  });
});
