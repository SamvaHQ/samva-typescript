import { Effect } from "effect";

import {
  type InlineUpload,
  type MediaUploadError,
  mediaCreateBody,
  planInlineUploads,
  withUploadedAttachments,
} from "../../inline-attachments";
import {
  buildEmailSendPayload,
  buildMessagesSendPayload,
  type ErgonomicMessageSendInput,
} from "../../normalize";
import { MediaCompleteEndpoint, MediaCreateEndpoint } from "../generated/media";
import {
  type MessageReceipt,
  MessagesSendEndpoint,
  type OrderedMessageReceipt,
} from "../generated/messages";
import type { OrderedSendInput, UnifiedSendMessagePayload } from "../generated/shared";
import { generateIdempotencyKey, withRetry } from "../retry";
import { type Interface, Service } from "./client";
import {
  attemptTimeout,
  callEndpoint,
  endpointGroup,
  type OperationResult,
  stripUndefined,
} from "./operation";
import { withTimeout } from "./timeout";

type MessagePayload = typeof UnifiedSendMessagePayload.Encoded;
type SingleChannelPayload = Exclude<MessagePayload, typeof OrderedSendInput.Encoded>;
type MessageRecipient = EmailPayload["to"][number];
type PhoneMessageRecipient = Extract<
  SingleChannelPayload,
  { readonly channel: "whatsapp" }
>["to"][number];
type ContactObjectRecipient = { readonly id: string };
type ErgonomicMessageRecipient = MessageRecipient | ContactObjectRecipient | string;
type EmailPayload = Extract<MessagePayload, { readonly channel: "email" }>;
type ErgonomicReplyTo = string | ReadonlyArray<string>;
export type ErgonomicEmailList = string | ReadonlyArray<string>;
type ErgonomicEmailContent = Omit<EmailPayload["email"], "replyTo"> & {
  readonly replyTo?: ErgonomicReplyTo | null | undefined;
};

export interface SendOptions {
  readonly idempotencyKey?: string;
  /** Per-attempt bound on the send and its media requests; `null` disables it. */
  readonly timeoutMs?: number | null | undefined;
  /** Per-put bound on oversized attachment bytes; `null` disables it. */
  readonly uploadTimeoutMs?: number | null | undefined;
}

type SingleChannelSendInput = ErgonomicMessageSendInput<SingleChannelPayload>;
type OrderedMessageSendInput = ErgonomicMessageSendInput<typeof OrderedSendInput.Encoded>;
export type MessageSendInput = SingleChannelSendInput | OrderedMessageSendInput;

export type EmailSendInput = Omit<EmailPayload, "channel" | "email" | "to" | "cc" | "bcc"> &
  ErgonomicEmailContent & {
    readonly to: ErgonomicMessageRecipient | ReadonlyArray<ErgonomicMessageRecipient>;
    readonly cc?: ErgonomicMessageRecipient | ReadonlyArray<ErgonomicMessageRecipient> | null;
    readonly bcc?: ErgonomicMessageRecipient | ReadonlyArray<ErgonomicMessageRecipient> | null;
  };

type SendResult = OperationResult<"messagesSend">;

// A send reaches only these endpoints, so it carries their schemas and not the Messages or Media
// groups' other operations.
const MessagesSend = /* @__PURE__ */ endpointGroup("Messages", MessagesSendEndpoint);
const MediaCreate = /* @__PURE__ */ endpointGroup("Media", MediaCreateEndpoint);
const MediaComplete = /* @__PURE__ */ endpointGroup("Media", MediaCompleteEndpoint);

type CreatedUpload = {
  readonly id: string;
  readonly upload: {
    readonly url: string;
    readonly method: string;
    readonly headers: Readonly<Record<string, string>>;
  };
};

type UploadFailure = MediaUploadError | Effect.Error<SendResult>;

/**
 * Inline attachment content over the API's request cap travels as media instead: the largest
 * attachments are uploaded (create, put to the presigned URL, complete) and replaced by their
 * `mediaId`. The returned payload is the one request every send attempt reuses, so nothing is
 * uploaded twice.
 */
const uploadOversizedAttachments = (
  client: Interface,
  payload: Record<string, unknown>,
  timeoutMs: number | null,
  uploadTimeoutMs: SendOptions["uploadTimeoutMs"],
): Effect.Effect<Record<string, unknown>, UploadFailure, Service> =>
  Effect.gen(function* () {
    const plan = planInlineUploads(payload);
    if (plan.length === 0) return payload;
    const uploaded = new Map<number, { mediaId: string; upload: InlineUpload }>();
    for (const upload of plan) {
      const created = (yield* withTimeout(
        callEndpoint(MediaCreate, "mediaCreate", { payload: mediaCreateBody(upload) }),
        timeoutMs,
      )) as CreatedUpload;
      yield* client.putUpload({
        filename: upload.filename,
        mediaId: created.id,
        url: created.upload.url,
        method: created.upload.method,
        headers: created.upload.headers,
        bytes: upload.bytes,
        timeoutMs: uploadTimeoutMs,
      });
      yield* withTimeout(
        callEndpoint(MediaComplete, "mediaComplete", { params: { id: created.id } }),
        timeoutMs,
      );
      uploaded.set(upload.index, { mediaId: created.id, upload });
    }
    return withUploadedAttachments(payload, uploaded);
  });

const sendPayload = (
  payload: Record<string, unknown>,
  options?: SendOptions,
): Effect.Effect<Effect.Success<SendResult>, UploadFailure, Service> =>
  Effect.gen(function* () {
    const client = yield* Service;
    const timeoutMs = attemptTimeout(options, client);
    const idempotencyKey =
      options?.idempotencyKey ??
      client.idempotency?.("messagesSend") ??
      (yield* generateIdempotencyKey);
    // Uploads run once, outside the retry, so a retried send reuses the same media ids.
    const prepared = yield* uploadOversizedAttachments(
      client,
      payload,
      timeoutMs,
      options?.uploadTimeoutMs,
    );
    return yield* withRetry(
      withTimeout(
        callEndpoint(MessagesSend, "messagesSend", {
          payload: stripUndefined(prepared as MessagePayload),
          headers: { "idempotency-key": idempotencyKey },
        }),
        timeoutMs,
      ),
    );
  });

const sendMessageEffect = /* @__PURE__ */ Effect.fn("Messages.send")(function* (
  input: MessageSendInput,
  options?: SendOptions,
) {
  const receipt = yield* sendPayload(
    buildMessagesSendPayload<MessageRecipient, PhoneMessageRecipient>(input),
    options,
  );
  if ((input.delivery !== undefined) !== "kind" in receipt)
    return yield* Effect.die(new Error("Unexpected receipt for message send"));
  return receipt;
});

export function sendMessage(
  input: OrderedMessageSendInput,
  options?: SendOptions,
): Effect.Effect<OrderedMessageReceipt, UploadFailure, Service>;
export function sendMessage(
  input: SingleChannelSendInput,
  options?: SendOptions,
): Effect.Effect<MessageReceipt, UploadFailure, Service>;
export function sendMessage(
  input: MessageSendInput,
  options?: SendOptions,
): ReturnType<typeof sendMessageEffect>;
export function sendMessage(input: MessageSendInput, options?: SendOptions) {
  return sendMessageEffect(input, options);
}

export const sendEmail = /* @__PURE__ */ Effect.fn("Email.send")(function* (
  input: EmailSendInput,
  options?: SendOptions,
) {
  const receipt = yield* sendPayload(buildEmailSendPayload<MessageRecipient>(input), options);
  if ("kind" in receipt) return yield* Effect.die(new Error("Unexpected receipt for email send"));
  return receipt;
});
