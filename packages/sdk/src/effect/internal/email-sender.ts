import { Effect } from "effect";

import { replyToEmailsPayload } from "../../normalize";
import { EmailAddSenderEndpoint } from "../generated/email";
import { generateIdempotencyKey, withRetry } from "../retry";
import { type FlatRaw, Service } from "./client";
import {
  attemptTimeout,
  callEndpoint,
  endpointGroup,
  type OperationOptions,
  type RequestArg,
  stripUndefined,
} from "./operation";
import type { ErgonomicEmailList } from "./send";
import { withTimeout } from "./timeout";

type AddSenderRequest = NonNullable<RequestArg<FlatRaw["emailAddSender"]>>;

export type EmailAddSenderInput = Omit<AddSenderRequest["payload"], "replyToEmails"> & {
  readonly replyToEmails?: ErgonomicEmailList | null | undefined;
};

const EmailAddSender = /* @__PURE__ */ endpointGroup("Email", EmailAddSenderEndpoint);

export const addEmailSender = /* @__PURE__ */ Effect.fn("Email.addSender")(function* (
  input: EmailAddSenderInput,
  options?: OperationOptions,
) {
  const client = yield* Service;
  const timeoutMs = attemptTimeout(options, client);
  const idempotencyKey =
    options?.idempotencyKey ??
    client.idempotency?.("emailAddSender") ??
    (yield* generateIdempotencyKey);
  const { replyToEmails, ...sender } = input;
  return yield* withRetry(
    withTimeout(
      callEndpoint(EmailAddSender, "emailAddSender", {
        headers: { "idempotency-key": idempotencyKey },
        payload: stripUndefined({
          ...sender,
          ...replyToEmailsPayload(replyToEmails),
        }),
      }),
      timeoutMs,
    ),
  );
});
