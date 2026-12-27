const READ_METHODS = new Set<string>(["GET", "HEAD"]);

/** The retry-relevant part of an operation's generated metadata. */
export interface RetryPolicyMetadata {
  readonly method: string;
  readonly idempotent: boolean;
  readonly idempotentWhen?: { readonly field: string; readonly equals: string } | undefined;
}

/** Some endpoints admit both replayable requests and generation-fenced mutations. */
export const isRetrySafe = (metadata: RetryPolicyMetadata, input: unknown): boolean => {
  if (READ_METHODS.has(metadata.method)) return true;
  if (!metadata.idempotent) return false;
  const condition = metadata.idempotentWhen;
  if (condition === undefined) return true;
  // oxlint-disable-next-line samva/no-hand-rolled-object-guard -- Shared Promise policy cannot import Effect.
  if (typeof input !== "object" || input === null) return false;
  return (input as Readonly<Record<string, unknown>>)[condition.field] === condition.equals;
};

// The error reference calls a `429` or `5xx` from infrastructure ahead of the API safe to repeat.
// Those bodies are not Samva errors, so the status is all there is to go on.
const GATEWAY_STATUSES: ReadonlySet<number> = new Set([429, 500, 502, 503, 504]);
const MAX_RETRY_AFTER_SECONDS = 60;

/** What a client knows about a failed attempt. */
export interface FailedAttempt {
  /**
   * The verdict for a failure the client recognizes (a decoded error's published `retryable`, or a
   * lost or timed-out attempt); `undefined` when only the status is known.
   */
  readonly published: boolean | undefined;
  readonly error: unknown;
  readonly status: number | undefined;
  /** The `Retry-After` header, read as seconds. */
  readonly retryAfter: string | null | undefined;
}

/**
 * Whether a failed attempt is worth repeating, and how long the server asked the caller to wait.
 * A published verdict wins over the status. {@link isRetrySafe} decides separately whether the
 * operation may be repeated at all.
 */
export const retryAdvice = ({ published, error, status, retryAfter }: FailedAttempt) => {
  const field =
    // oxlint-disable-next-line samva/no-hand-rolled-object-guard -- Shared Promise policy cannot import Effect.
    typeof error === "object" && error !== null
      ? (error as { readonly retryAfterSeconds?: unknown }).retryAfterSeconds
      : undefined;
  const seconds = typeof field === "number" ? field : Number(retryAfter || Number.NaN);
  return {
    retry: published ?? (status !== undefined && GATEWAY_STATUSES.has(status)),
    delayMillis:
      Number.isFinite(seconds) && seconds >= 0
        ? Math.min(seconds, MAX_RETRY_AFTER_SECONDS) * 1000
        : undefined,
  };
};

/** The per-attempt bound on an API request when neither the client nor the call sets one. */
export const DEFAULT_TIMEOUT_MS = 30_000;
/** The per-attempt bound on putting attachment bytes to storage, which carries the large bodies. */
export const DEFAULT_UPLOAD_TIMEOUT_MS = 300_000;
// Timers clamp anything longer to 1 ms, so a larger bound would fire at once.
const MAX_TIMER_MS = 2_147_483_647;

/** A timeout setting: milliseconds, `null` for no bound, `undefined` to inherit. */
export type TimeoutSetting = number | null | undefined;

export const validateTimeout = (name: string, value: TimeoutSetting): TimeoutSetting => {
  if (value === null || value === undefined) return value;
  if (!Number.isFinite(value) || value <= 0 || value > MAX_TIMER_MS)
    throw new RangeError(
      `${name} must be a positive number of milliseconds up to ${MAX_TIMER_MS}, or null`,
    );
  return value;
};

/** The call's setting wins over the client's; `null` at either level disables the bound. */
export const resolveTimeout = (
  name: string,
  call: TimeoutSetting,
  client: TimeoutSetting,
  fallback: number,
): number | null => {
  const value = validateTimeout(name, call !== undefined ? call : client);
  return value === undefined ? fallback : value;
};
