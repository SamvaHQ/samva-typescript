import { type Brand, Effect, Predicate, Redacted, Stream } from "effect";
import { type HttpApiEndpoint, HttpApiGroup } from "effect/http-api";

import { DEFAULT_TIMEOUT_MS, isRetrySafe, resolveTimeout } from "../../request-policy";
import type { SDK_OPERATION_CALLS } from "../../service-map";
import { type CursorPageEnvelope, streamCursorItems, streamCursorPages } from "../pagination";
import { generateIdempotencyKey, withRetry } from "../retry";
import { type FlatRaw, type Operation, type OperationResult, Service } from "./client";
import { withTimeout } from "./timeout";

export type { OperationResult };

export type SdkOperation = keyof typeof SDK_OPERATION_CALLS & Operation;

type Wire<Value> = Value extends string
  ? Value extends Brand.Brand<string>
    ? string
    : Value
  : Value extends Redacted.Redacted<infer Raw>
    ? Raw | Value
    : Value extends number | boolean | bigint | symbol | null | undefined
      ? Value
      : Value extends Date
        ? Value
        : Value extends ReadonlyArray<infer Item>
          ? ReadonlyArray<Wire<Item>>
          : Value extends object
            ? {
                readonly [Key in keyof Value]:
                  | Wire<Value[Key]>
                  | ({} extends Pick<Value, Key> ? undefined : never);
              }
            : Value;

type FlattenRequest<Request> = (Request extends { readonly params: infer Params }
  ? Params
  : unknown) &
  (Request extends { readonly query: infer Query } ? Query : unknown) &
  (Request extends { readonly payload: infer Payload } ? Payload : unknown);

export type RequestArg<Method> = Method extends (
  request: infer Request,
  ...rest: ReadonlyArray<unknown>
) => unknown
  ? Request
  : never;

type Input<Name extends SdkOperation> = Wire<
  FlattenRequest<NonNullable<RequestArg<FlatRaw[Name]>>>
>;

/**
 * The per-call options every exported operation wrapper accepts.
 *
 * @public — the exported operation wrappers in `src/effect/*.ts` carry it in their signatures, so
 * declaration emit names it for the published `samva/effect/*` entrypoints.
 */
export interface OperationOptions {
  readonly idempotencyKey?: string | undefined;
  /**
   * Milliseconds each attempt may take before it fails with `SamvaTimeoutError`; `null` disables
   * the bound, `undefined` inherits the client's `timeoutMs` (default 30 000).
   */
  readonly timeoutMs?: number | null | undefined;
}

/** The call's bound, else the client's, else the default; throws a `RangeError` when invalid. */
export const attemptTimeout = (
  options: { readonly timeoutMs?: number | null | undefined } | undefined,
  client: { readonly timeoutMs?: number | null | undefined },
): number | null =>
  resolveTimeout("timeoutMs", options?.timeoutMs, client.timeoutMs, DEFAULT_TIMEOUT_MS);

/**
 * What one operation wrapper reads at runtime. `codegen/generate-registry.ts` emits one binding per
 * operation beside each domain, so a focused import carries only its own operations' descriptors.
 */
interface OperationDescriptor {
  readonly group: string;
  readonly method: string;
  readonly idempotent: boolean;
  readonly idempotentWhen?: { readonly field: string; readonly equals: string } | undefined;
  readonly paginated: boolean;
  readonly call: { readonly kind: string; readonly paths?: ReadonlyArray<string> | undefined };
}

type OperationFunction<Name extends SdkOperation> = (typeof SDK_OPERATION_CALLS)[Name] extends {
  readonly kind: "none";
}
  ? (input?: never, options?: OperationOptions) => OperationResult<Name>
  : {} extends Input<Name>
    ? (input?: Input<Name>, options?: OperationOptions) => OperationResult<Name>
    : (input: Input<Name>, options?: OperationOptions) => OperationResult<Name>;

type EnvelopeItem<A> = A extends { readonly items: ReadonlyArray<infer Item> } ? Item : never;
type IsPaginated<A> = [A] extends [
  { readonly items: ReadonlyArray<unknown>; readonly nextCursor: string | null },
]
  ? true
  : false;

type PaginationTraversals<Parameters, A, E, R> = {} extends Parameters
  ? {
      readonly pages: (input?: Parameters) => Stream.Stream<A, E, R>;
      readonly items: (input?: Parameters) => Stream.Stream<EnvelopeItem<A>, E, R>;
    }
  : {
      readonly pages: (input: Parameters) => Stream.Stream<A, E, R>;
      readonly items: (input: Parameters) => Stream.Stream<EnvelopeItem<A>, E, R>;
    };

/**
 * A cursor list is not callable: `page` fetches one envelope, while `pages` and `items` follow
 * `nextCursor` to the end. Naming the single page keeps `list().items` from compiling, so a
 * caller can't mistake the first page for the whole collection.
 */
type PagedOperation<Method, Parameters, A, E, R> = {
  readonly page: Method;
} & PaginationTraversals<Parameters, A, E, R>;

type WithPagination<Method> = Method extends (
  input: infer Parameters,
) => Effect.Effect<infer A, infer E, infer R>
  ? IsPaginated<A> extends true
    ? PagedOperation<Method, Parameters, A, E, R>
    : Method
  : Method;

const traceName = (descriptor: OperationDescriptor, operationName: SdkOperation): string => {
  const moduleName = descriptor.group
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join("");
  const prefix = moduleName.charAt(0).toLowerCase() + moduleName.slice(1);
  if (!operationName.startsWith(prefix)) return `Samva.${operationName}`;
  const method = operationName.slice(prefix.length);
  return `${moduleName}.${method.charAt(0).toLowerCase()}${method.slice(1)}`;
};

export const stripUndefined = <Value>(input: Value): Value => {
  if (!Predicate.isObject(input)) return input;
  if (Array.isArray(input)) return input.map(stripUndefined) as Value;
  if (Object.getPrototypeOf(input) !== Object.prototype) return input;
  return Object.fromEntries(
    Object.entries(input as Record<string, unknown>)
      .filter(([, value]) => value !== undefined)
      .map(([key, value]) => [key, stripUndefined(value)]),
  ) as Value;
};

type PathDescriptor = { readonly kind: string; readonly paths: ReadonlyArray<string> };

const adapt = (
  descriptor: OperationDescriptor,
  operationName: SdkOperation,
  rawCall: (request?: unknown) => Effect.Effect<unknown, unknown, Service>,
  input: unknown,
  idempotencyKey: string | undefined,
  timeoutMs: number | null,
): Effect.Effect<unknown, unknown, Service> => {
  const callDescriptor = descriptor.call;
  const call = (request: Record<string, unknown> = {}) => {
    // Each retry re-runs the bounded attempt, so every attempt gets the whole bound.
    const operation = withTimeout(
      rawCall({
        ...request,
        // HttpApi validates a declared headers object even when every header is optional.
        headers: {
          ...(request["headers"] as Readonly<Record<string, string>> | undefined),
          ...(idempotencyKey === undefined ? {} : { "idempotency-key": idempotencyKey }),
        },
      }),
      timeoutMs,
    );
    return isRetrySafe(descriptor, input) ? withRetry(operation) : operation;
  };

  if (callDescriptor.kind === "none") return call();
  if (callDescriptor.kind === "params") return call({ query: stripUndefined(input ?? {}) });
  if (callDescriptor.kind === "payload") return call({ payload: stripUndefined(input ?? {}) });

  const pathDescriptor = callDescriptor as PathDescriptor;
  const inputRecord = (input ?? {}) as Readonly<Record<string, unknown>>;
  const params: Record<string, unknown> = {};
  for (const path of pathDescriptor.paths) {
    if (inputRecord[path] === undefined) {
      return Effect.die(new Error(`${operationName} requires path field ${path}`));
    }
    params[path] = inputRecord[path];
  }
  if (pathDescriptor.kind === "path") return call({ params });

  const remainingInput = stripUndefined(
    Object.fromEntries(
      Object.entries(inputRecord).filter(([key]) => !pathDescriptor.paths.includes(key)),
    ),
  );
  return call({
    params,
    [pathDescriptor.kind === "pathParams" ? "query" : "payload"]: remainingInput,
  });
};

const isCursorPageEnvelope = (value: unknown): value is CursorPageEnvelope<unknown> =>
  Predicate.isObject(value) &&
  Array.isArray(value.items) &&
  (value.nextCursor === null || typeof value.nextCursor === "string");

/**
 * A group holding only `endpoint`, so the client built for it decodes that endpoint's schemas and
 * nothing else. The client caches by group identity: bind each one once, at module scope.
 */
export const endpointGroup = (
  identifier: string,
  endpoint: HttpApiEndpoint.Top,
): HttpApiGroup.Constraint => HttpApiGroup.make(identifier).add(endpoint);

/**
 * One operation wrapper from its own endpoint and descriptor. Generated domain modules call this
 * once per operation, so a bundler keeps only the operations a program imports.
 */
export const operation = <Name extends SdkOperation>(
  operationName: Name,
  endpoint: HttpApiEndpoint.Top,
  descriptor: OperationDescriptor,
): WithPagination<OperationFunction<Name>> => {
  if (endpoint.identifier !== operationName) {
    throw new Error(`${operationName} is bound to the ${endpoint.identifier} endpoint`);
  }
  // Built on the first call, so importing an operation the program never calls builds nothing.
  let group: HttpApiGroup.Constraint | undefined;
  // Named, so the checker does not infer Name back through the return type.
  return make<Name>(
    () => (group ??= endpointGroup(descriptor.group, endpoint)),
    operationName,
    descriptor,
  );
};

/** Call one endpoint with an already-shaped request, outside the direct-operation adapter. */
export const callEndpoint = <Name extends SdkOperation>(
  group: HttpApiGroup.Constraint,
  name: Name,
  request: unknown,
): OperationResult<Name> =>
  Effect.flatMap(Service, (client) =>
    Effect.flatMap(client.endpoint(group, name), (call) => call(request)),
  );

const make = <Name extends SdkOperation>(
  group: () => HttpApiGroup.Constraint,
  operationName: Name,
  descriptor: OperationDescriptor,
): WithPagination<OperationFunction<Name>> => {
  const call = Effect.fn(traceName(descriptor, operationName))(function* (
    input?: unknown,
    options?: OperationOptions,
  ) {
    const client = yield* Service;
    const timeoutMs = attemptTimeout(options, client);
    const rawCall = yield* client.endpoint(group(), operationName);
    const idempotencyKey = descriptor.idempotent
      ? (options?.idempotencyKey ??
        client.idempotency?.(operationName) ??
        (yield* generateIdempotencyKey))
      : undefined;
    return yield* adapt(descriptor, operationName, rawCall, input, idempotencyKey, timeoutMs);
  });
  const wrapper = call as OperationFunction<Name>;

  if (!descriptor.paginated) return wrapper as WithPagination<OperationFunction<Name>>;

  const list = (input: unknown): Effect.Effect<CursorPageEnvelope<unknown>, unknown, Service> =>
    Effect.filterOrElse(call(input), isCursorPageEnvelope, () =>
      Effect.die(new Error(`${operationName} did not return a cursor page envelope`)),
    );
  return {
    page: wrapper,
    pages: (input?: unknown) => streamCursorPages(list, input ?? {}),
    items: (input?: unknown) => streamCursorItems(list, input ?? {}),
  } as WithPagination<OperationFunction<Name>>;
};
