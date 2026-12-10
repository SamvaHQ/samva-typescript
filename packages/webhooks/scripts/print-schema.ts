import { Codegen, type JsonSchema, SchemaRepresentation } from "effect";

const SCHEMA_IMPORT = 'import * as Schema from "effect/Schema"';

/**
 * Print one self-contained JSON Schema document as an Effect schema expression and its type.
 * Webhook documents inline every definition, so any named reference or auxiliary declaration
 * (enum, symbol, extra import) is unexpected and fails generation.
 */
export const printSchema = (
  label: string,
  document: JsonSchema.Document<"draft-2020-12">,
): SchemaRepresentation.Code => {
  const represented = SchemaRepresentation.toRepresentation(
    SchemaRepresentation.fromJsonSchemaDocument(document, { patterns: "apply" }).ast,
    { referencePolicy: () => undefined },
  );
  if (Object.keys(represented.references).length > 0)
    throw new Error(`Unexpected schema references in ${label}`);
  const module = new Codegen.Module();
  const root = module
    .addSchemas({ Root: represented.representation }, { references: represented.references })
    .get("Root");
  const output = module.finalize();
  const [declaration, ...rest] = output.declarations;
  if (
    root === undefined ||
    declaration?.binding !== root ||
    rest.length > 0 ||
    output.imports.some((line) => line !== SCHEMA_IMPORT)
  )
    throw new Error(`Unexpected auxiliary schema declarations or imports in ${label}`);
  const [Type, runtime] = declaration.fragments;
  const typePrefix = `export type ${root.name} = `;
  const runtimePrefix = `export const ${root.name} = `;
  if (!Type?.startsWith(typePrefix) || !runtime?.startsWith(runtimePrefix))
    throw new Error(`Unexpected generated schema declaration in ${label}`);
  return { runtime: runtime.slice(runtimePrefix.length), Type: Type.slice(typePrefix.length) };
};
