import { Cause, Context, Effect, Layer, Predicate, Redacted, Schema } from "effect";
import {
  HttpApi,
  HttpApiClient,
  type HttpApiEndpoint,
  type HttpApiGroup,
  HttpApiMiddleware,
  OpenApi,
} from "effect/http-api";
import * as FetchHttpClient from "effect/http/FetchHttpClient";
import * as HttpClient from "effect/http/HttpClient";
import * as HttpClientError from "effect/http/HttpClientError";
import * as HttpClientRequest from "effect/http/HttpClientRequest";

import { CLIENT_ATTRIBUTION_HEADER, clientAttribution } from "../../client-attribution";
import { MediaUploadError, uploadContentType } from "../../inline-attachments";
import type { MailboxEventStreamConnection } from "../../mailbox-events";
import { samvaRequestId, withRequestIdMessage } from "../../request-id";
import {
  DEFAULT_UPLOAD_TIMEOUT_MS,
  resolveTimeout,
  type TimeoutSetting,
  validateTimeout,
} from "../../request-policy";
import type { SamvaApi } from "../generated/index";
import { ApiKeySecurityMiddleware } from "../generated/shared";
import {
  describeIssue,
  errorBodyDescription,
  type OperationLabel,
  successBodyMessage,
} from "./decode-diagnostics";
import { type SamvaTimeoutError, withTimeout } from "./timeout";

const DEFAULT_BASE_URL = "https://api.samva.dev";

export interface ConfigBase {
  readonly baseUrl?: string;
  /** Generate the key once for each idempotent logical call. */
  readonly idempotency?: ((operation: string) => string | undefined) | undefined;
  readonly headers?: Readonly<Record<string, string | undefined>>;
  /**
   * Milliseconds each request attempt may take before it fails with `SamvaTimeoutError`
   * (default 30 000). `null` disables the bound.
   */
  readonly timeoutMs?: number | null | undefined;
  /**
   * Milliseconds each put of attachment bytes to storage may take (default 300 000). `null`
   * disables the bound.
   */
  readonly uploadTimeoutMs?: number | null | undefined;
}

export type Config =
  | (ConfigBase & {
      readonly apiKey: string | Redacted.Redacted<string>;
      readonly authToken?: never;
      readonly orgSlug?: never;
    })
  | (ConfigBase & {
      readonly authToken: string;
      readonly orgSlug?: string;
      readonly apiKey?: never;
    });

type Api = HttpApiClient.ForApi<typeof SamvaApi>;

type UnionToIntersection<Union> = (Union extends unknown ? (arg: Union) => void : never) extends (
  arg: infer Intersection,
) => void
  ? Intersection
  : never;

type FlattenGroups<Client> = {
  [Group in keyof Client]: {
    [Endpoint in keyof Client[Group]]: Client[Group][Endpoint];
  };
}[keyof Client];

export type FlatRaw = UnionToIntersection<FlattenGroups<Api>>;
export type Operation = keyof FlatRaw & string;

type ApiEndpoints = HttpApiGroup.Endpoints<
  (typeof SamvaApi)["groups"][keyof (typeof SamvaApi)["groups"]]
>;

type OperationSuccess<Name extends Operation> = HttpApiClient.SuccessType<
  HttpApiEndpoint.Success<Extract<ApiEndpoints, { readonly identifier: Name }>>
>;

type MethodReturn<Method> = Method extends (...args: infer _Args) => infer Return ? Return : never;

/** What one operation wrapper returns: the endpoint's decoded success and typed failure. */
export type OperationResult<Name extends Operation> = Effect.Effect<
  OperationSuccess<Name>,
  Effect.Error<MethodReturn<FlatRaw[Name]>> | SamvaTimeoutError,
  Service
>;

type RawCall = (request?: unknown) => Effect.Effect<unknown, unknown>;

/** The generated call for one endpoint, with its decoded success and typed failure. */
type OperationCall<Name extends Operation> = (request?: unknown) => OperationResult<Name>;

export interface Interface {
  readonly idempotency?: ((operation: string) => string | undefined) | undefined;
  /** The client's per-attempt request bound; `undefined` means the default, `null` none. */
  readonly timeoutMs?: number | null | undefined;
  /**
   * The generated call for one endpoint. A group's client is built on the first call to any of its
   * endpoints and reused for that group value, so a group the program never calls costs nothing.
   * Operations pass one-endpoint groups, several of which share an identifier.
   */
  readonly endpoint: <Name extends Operation>(
    group: HttpApiGroup.Constraint,
    name: Name,
  ) => Effect.Effect<OperationCall<Name>>;
  /** The origin and headers a connection outside HTTP requests, such as the event stream, uses. */
  readonly connection: MailboxEventStreamConnection;
  /**
   * Put bytes at a presigned storage URL through the configured transport, replaying the
   * instruction's headers exactly and sending no API credentials. Fails with the response status
   * (or the transport error, or a `SamvaTimeoutError` past the upload bound) as
   * `MediaUploadError`. `timeoutMs` overrides the client's `uploadTimeoutMs`.
   */
  readonly putUpload: (input: {
    readonly filename: string;
    readonly mediaId: string;
    readonly url: string;
    readonly method: string;
    readonly headers: Readonly<Record<string, string>>;
    readonly bytes: Uint8Array;
    readonly timeoutMs?: TimeoutSetting;
  }) => Effect.Effect<void, MediaUploadError>;
}

export class Service extends Context.Service<Service, Interface>()("samva/Client") {}

type GroupClient = Readonly<Record<string, RawCall>>;

const authHeaders = (config: Config): Readonly<Record<string, string>> =>
  config.authToken !== undefined
    ? {
        Authorization: `Bearer ${config.authToken}`,
        ...(config.orgSlug === undefined ? {} : { "x-org-slug": config.orgSlug }),
      }
    : {
        "x-api-key": Redacted.isRedacted(config.apiKey)
          ? Redacted.value(config.apiKey)
          : config.apiKey,
      };

const AuthorizationClient = HttpApiMiddleware.layerClient(
  ApiKeySecurityMiddleware,
  ({ next, request }) => next(request),
);

/** What the current attempt's response told us: its request id, and its status once it arrived. */
interface AttemptResponse {
  requestId: string | undefined;
  status: number | undefined;
}

const CurrentAttempt = Context.Reference<AttemptResponse | undefined>("samva/CurrentAttempt", {
  defaultValue: () => undefined,
});

const isStatusCodeError = (
  error: unknown,
): error is HttpClientError.HttpClientError & {
  readonly reason: HttpClientError.StatusCodeError;
} => HttpClientError.isHttpClientError(error) && error.reason._tag === "StatusCodeError";

/**
 * Rewrite one failure of a cause so a response body that did not decode names the operation and
 * the failing fields.
 *
 * An error-status body that matches none of the endpoint's error schemas fails as the same
 * `StatusCodeError` the client raises, now described by the decode failure and carrying it as
 * `cause`. A success body that does not decode keeps failing as `Schema.SchemaError`, with a
 * message that names the operation. A `SchemaError` before any response is a request encoding
 * failure and passes unchanged. The text added here carries paths and expectations, never
 * received values; the `StatusCodeError`'s own method and URL are unchanged.
 */
const describeDecodeFailure = (
  failure: unknown,
  bodyIssue: Schema.SchemaError | undefined,
  operation: () => OperationLabel,
  status: number,
): unknown => {
  if (bodyIssue !== undefined) {
    // The client fails an undecodable error body with both a StatusCodeError and the SchemaError.
    if (failure === bodyIssue) {
      // Its default message prints record keys from the body.
      setMessage(bodyIssue, describeIssue(bodyIssue.issue));
      return failure;
    }
    if (!isStatusCodeError(failure)) return failure;
    const { request, response } = failure.reason;
    return new HttpClientError.HttpClientError({
      reason: new HttpClientError.StatusCodeError({
        request,
        response,
        cause: bodyIssue,
        description: errorBodyDescription(operation(), response.status, bodyIssue),
      }),
    });
  }
  if (Schema.isSchemaError(failure)) {
    setMessage(failure, successBodyMessage(operation(), status, failure));
  }
  return failure;
};

const setMessage = (error: Schema.SchemaError, message: string): void => {
  Object.defineProperty(error, "message", { value: message, configurable: true });
};

const withRequestId = (error: unknown, requestId: string | undefined): unknown => {
  if (requestId === undefined || !Predicate.isObject(error) || typeof error.message !== "string") {
    return error;
  }
  Object.defineProperties(error, {
    requestId: { value: requestId, enumerable: true, configurable: true },
    message: { value: withRequestIdMessage(error.message, requestId), configurable: true },
  });
  return error;
};

/**
 * Describe each failure of one request attempt, keeping the cause's shape: every failure is
 * rewritten in place, and defects and interruptions pass through as they arrived.
 *
 * @internal exported for tests.
 */
export const withResponseDiagnostics = <A, E, R>(
  effect: Effect.Effect<A, E, R>,
  operation: () => OperationLabel,
): Effect.Effect<A, E, R> =>
  Effect.suspend(() => {
    const attempt: AttemptResponse = { requestId: undefined, status: undefined };
    return effect.pipe(
      Effect.catchCause((cause) => {
        const failures = cause.reasons
          .filter(Cause.isFailReason)
          .map((reason): unknown => reason.error);
        const status = attempt.status;
        const bodyIssue = failures.some(isStatusCodeError)
          ? failures.find(Schema.isSchemaError)
          : undefined;
        // The failures keep the types the endpoint declares; only their descriptions change.
        return Effect.failCause(
          Cause.map(cause, (failure) => {
            const described =
              status === undefined
                ? failure
                : describeDecodeFailure(failure, bodyIssue, operation, status);
            return withRequestId(described, attempt.requestId) as E;
          }),
        );
      }),
      Effect.provideService(CurrentAttempt, attempt),
    );
  });

const operationLabel = (group: HttpApiGroup.Constraint, name: string): OperationLabel => {
  const endpoint = (group.endpoints as Readonly<Record<string, HttpApiEndpoint.Top | undefined>>)[
    name
  ];
  return {
    name: (endpoint && Context.getOrUndefined(endpoint.annotations, OpenApi.Identifier)) ?? name,
    method: endpoint?.method ?? "",
    path: endpoint?.path ?? "",
  };
};

const make = (config: Config): Effect.Effect<Interface, never, HttpClient.HttpClient> =>
  Effect.gen(function* () {
    const baseUrl = config.baseUrl ?? DEFAULT_BASE_URL;
    const removesAttribution = Object.entries(config.headers ?? {}).some(
      ([name, value]) => name.toLowerCase() === CLIENT_ATTRIBUTION_HEADER && value === undefined,
    );
    const requestHeaders = Object.fromEntries(
      Object.entries(config.headers ?? {}).filter(
        ([name]) => name.toLowerCase() !== "idempotency-key",
      ),
    );
    const storage = yield* HttpClient.HttpClient;
    const httpClient = storage.pipe(
      HttpClient.tap((response) =>
        Effect.map(CurrentAttempt, (attempt) => {
          if (attempt === undefined) return;
          attempt.requestId = samvaRequestId(response.headers["x-samva-request-id"]);
          attempt.status = response.status;
        }),
      ),
      HttpClient.mapRequest((request) => {
        let attributed = HttpClientRequest.setHeader(
          request,
          CLIENT_ATTRIBUTION_HEADER,
          clientAttribution("typescript-effect"),
        );
        attributed = HttpClientRequest.setHeaders(attributed, requestHeaders);
        if (removesAttribution) {
          attributed = HttpClientRequest.removeHeader(attributed, CLIENT_ATTRIBUTION_HEADER);
        }
        return HttpClientRequest.setHeaders(attributed, authHeaders(config));
      }),
    );

    // Keyed by the group value: each operation binds its own one-endpoint group under its API
    // group's identifier. Two fibers racing a first call may each build it; both are equivalent.
    const groups = new WeakMap<HttpApiGroup.Constraint, GroupClient>();
    const groupClient = (group: HttpApiGroup.Constraint): Effect.Effect<GroupClient> => {
      const built = groups.get(group);
      if (built !== undefined) return Effect.succeed(built);
      return HttpApiClient.group(
        HttpApi.make("SamvaApi")
          .add(group)
          // The deployed API refuses a body field its endpoint does not declare. Encoding with the
          // same option fails here, naming the field, instead of dropping it and reading the
          // server's success as an update that applied.
          .annotate(HttpApi.PayloadParseOptions, { onExcessProperty: "error" })
          // A response that does not decode collects every failing field, not only the first.
          .annotate(HttpApi.SuccessParseOptions, { errors: "all" })
          .annotate(HttpApi.ErrorParseOptions, { errors: "all" }),
        {
          group: group.identifier,
          httpClient,
          baseUrl,
        },
      ).pipe(
        Effect.provide(AuthorizationClient),
        Effect.map((client) => {
          const calls: GroupClient = client;
          groups.set(group, calls);
          return calls;
        }),
      );
    };

    const headers: Record<string, string> = removesAttribution
      ? {}
      : { [CLIENT_ATTRIBUTION_HEADER]: clientAttribution("typescript-effect") };
    for (const [name, value] of Object.entries(requestHeaders)) {
      if (value !== undefined) headers[name] = value;
    }

    const putUpload: Interface["putUpload"] = (input) =>
      withTimeout(
        storage.execute(
          HttpClientRequest.make(input.method as "PUT")(input.url).pipe(
            HttpClientRequest.bodyUint8Array(input.bytes, uploadContentType(input.headers)),
            HttpClientRequest.setHeaders(input.headers),
          ),
        ),
        resolveTimeout(
          "uploadTimeoutMs",
          input.timeoutMs,
          config.uploadTimeoutMs,
          DEFAULT_UPLOAD_TIMEOUT_MS,
        ),
      ).pipe(
        Effect.mapError(
          (cause) =>
            new MediaUploadError({ filename: input.filename, mediaId: input.mediaId, cause }),
        ),
        Effect.flatMap((response) =>
          response.status >= 200 && response.status < 300
            ? Effect.void
            : Effect.fail(
                new MediaUploadError({
                  filename: input.filename,
                  mediaId: input.mediaId,
                  status: response.status,
                }),
              ),
        ),
      );

    return Service.of({
      idempotency: config.idempotency,
      timeoutMs: config.timeoutMs,
      putUpload,
      endpoint: (group, name) =>
        Effect.flatMap(groupClient(group), (client) => {
          const call = client[name];
          return call === undefined
            ? Effect.die(new Error(`${name} is not an endpoint of ${group.identifier}`))
            : // The group client is a heterogeneous record keyed by endpoint name, so the
              // lookup erases the endpoint's own success and failure types.
              Effect.succeed(((request) =>
                withResponseDiagnostics(call(request), () =>
                  operationLabel(group, name),
                )) as OperationCall<typeof name>);
        }),
      connection: {
        baseUrl,
        headers: { ...headers, ...authHeaders(config) },
      },
    });
  });

/** Throws a `RangeError` for an invalid `timeoutMs` or `uploadTimeoutMs`, as the Promise client does. */
export const layer = (config: Config): Layer.Layer<Service, never, HttpClient.HttpClient> => {
  validateTimeout("timeoutMs", config.timeoutMs);
  validateTimeout("uploadTimeoutMs", config.uploadTimeoutMs);
  return Layer.effect(Service, make(config));
};

export const layerFetch = (config: Config): Layer.Layer<Service> =>
  layer(config).pipe(Layer.provide(FetchHttpClient.layer));
