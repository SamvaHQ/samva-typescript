import * as HttpClientError from "effect/http/HttpClientError";

import { retryAdvice } from "../../request-policy";

/** The shared retry rule applied to an Effect failure, whose status sits on its HTTP response. */
export const adviseRetry = (error: unknown, published: boolean | undefined) => {
  const response = HttpClientError.isHttpClientError(error) ? error.response : undefined;
  return retryAdvice({
    published,
    error,
    status: response?.status,
    retryAfter: response?.headers["retry-after"],
  });
};
