import { defineConfig } from "tsdown";

export default defineConfig({
  entry: {
    promise: "src/promise.ts",
    effect: "src/effect.ts",
    protocol: "src/protocol.ts",
    "schemas.gen": "src/schemas.gen.ts",
  },
  format: ["esm"],
  outDir: "dist",
  dts: false,
  // The tarball excludes maps, so a sourceMappingURL comment would point at a missing file.
  sourcemap: false,
  clean: true,
  platform: "neutral",
  deps: {
    neverBundle: ["effect"],
  },
  outExtensions: () => ({ js: ".js" }),
});
