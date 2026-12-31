/**
 * Samva SDK - TypeScript client for the Samva API.
 *
 * Ergonomic methods resolve with decoded success values and throw generated
 * plain-JavaScript error classes. The bound Hey API result surface remains
 * available under `client.raw` for transport-level access.
 *
 * @example
 * ```typescript
 * import { createClient, RateLimitedError } from "samva";
 *
 * const samva = createClient({ apiKey: "<samva-api-key>" });
 *
 * try {
 *   const { contact } = await samva.contacts.findOrCreate({
 *     create: { name: "Ada Lovelace" },
 *     lookup: { type: "email", value: "ada@example.com" },
 *   });
 *   await samva.email.send({
 *     to: contact,
 *     subject: "Hello",
 *     html: "<p>Hi there!</p>",
 *   });
 * } catch (error) {
 *   if (error instanceof RateLimitedError) console.log(error.retryAfterSeconds);
 * }
 * ```
 */

import { CLIENT_ATTRIBUTION_HEADER, clientAttribution } from "../client-attribution";
import {
  type Client,
  type Config,
  createClient as createGeneratedClient,
  mergeHeaders,
} from "../client/client";
import {
  Agents as agents,
  Accounts as accounts,
  Integrations as integrations,
  IntegrationCatalog as integrationCatalog,
  Whatsapp as whatsapp,
  WhatsappFlows as whatsappFlows,
  WhatsappSetupLinks as whatsappSetupLinks,
  TemplateRegistrations as templateRegistrations,
  TemplateShareLinks as templateShareLinks,
  TemplateSections as templateSections,
  Analytics as analytics,
  Answering as answering,
  ApiKeys as apiKeys,
  Attachments as attachments,
  Brands as brands,
  CampaignDrafts as campaignDrafts,
  Campaigns as campaigns,
  ContactGroups as contactGroups,
  ContactEvents as contactEvents,
  Contacts as contacts,
  Conversations as conversations,
  CustomFields as customFields,
  Email as email,
  Events as events,
  Feedback as feedback,
  Journeys as journeys,
  Logs as logs,
  Mailboxes as mailboxes,
  Media as media,
  Messages as messages,
  Namespaces as namespaces,
  PhoneNumbers as phoneNumbers,
  Calls as calls,
  Operations as operations,
  Organizations as organizations,
  Policies as policies,
  ScheduledMessages as scheduledMessages,
  Subscriptions as subscriptions,
  Templates as templates,
  Topics as topics,
  TopicForms as topicForms,
  Newsletters as newsletters,
  Webhooks as webhooks,
  Whoami as whoami,
} from "../client/sdk.gen";
import type {
  MessageReceipt,
  MessagesSendData,
  OrderedMessageReceipt,
  OrderedSendInput,
  UnifiedMessageReceipt,
} from "../client/types.gen";
import { SamvaOperations } from "../effect/generated-metadata";
import {
  type InlineUpload,
  MediaUploadError,
  mediaCreateBody,
  planInlineUploads,
  withUploadedAttachments,
} from "../inline-attachments";
import {
  MailboxEventStream,
  type MailboxEventStreamConnection,
  type MailboxEventStreamOptions,
} from "../mailbox-events";
import {
  buildEmailSendPayload,
  buildMessagesSendPayload,
  type ErgonomicMessageSendInput,
  replyToEmailsPayload,
} from "../normalize";
import { fromApiError, SamvaTransportError } from "./errors.gen";
import { configureRequests, type RequestPolicy, startAttempt, uploadTimeout } from "./request";

export * from "./errors.gen";
export type * from "./types.gen";

interface SamvaClientConfigBase
  extends Omit<Config, "baseUrl" | "responseStyle" | "throwOnError">, RequestPolicy {
  /** Base URL for the API (defaults to https://api.samva.dev). */
  baseUrl?: string;
}

export type SamvaClientConfig =
  | (SamvaClientConfigBase & {
      /** Your Samva API key. The organization is derived from the key. */
      apiKey: string;
      authToken?: never;
      orgSlug?: never;
    })
  | (SamvaClientConfigBase & {
      /** OAuth bearer token, such as one obtained by `samva login`. */
      authToken: string;
      orgSlug?: string | undefined;
      apiKey?: never;
    });

type MessageSendBody = MessagesSendData["body"];
export type SendMessagePayload = Exclude<MessageSendBody, OrderedSendInput>;
type MessageRecipient = EmailMessageSendBody["to"][number];
type PhoneMessageRecipient = Extract<
  MessageSendBody,
  { readonly channel: "whatsapp" }
>["to"][number];
type MessageSendRequestOptions<ThrowOnError extends boolean = false> = Omit<
  NonNullable<Parameters<typeof messages.send<ThrowOnError>>[1]>,
  "client"
>;
type MessageSendOptions<ThrowOnError extends boolean = false> =
  MessageSendRequestOptions<ThrowOnError> & {
    /** Sent as the `idempotency-key` header; defaults to a fresh UUID per call. */
    readonly idempotencyKey?: string | undefined;
    /**
     * Overrides the client's `uploadTimeoutMs` for the storage puts of oversized inline
     * attachments; `undefined` inherits it.
     */
    readonly uploadTimeoutMs?: number | null | undefined;
  };
type MessageSendResponse<ThrowOnError extends boolean = false> = ReturnType<
  typeof messages.send<ThrowOnError>
>;
/** The send's own promise, or the promise that resolves to the same value once uploads finish. */
type MessageSendOutcome<ThrowOnError extends boolean = false> =
  | MessageSendResponse<ThrowOnError>
  | Promise<Awaited<MessageSendResponse<ThrowOnError>>>;
type ContactObjectRecipient = { readonly id: string };
type ErgonomicMessageRecipient = MessageRecipient | ContactObjectRecipient | string;
type EmailMessageSendBody = Extract<MessageSendBody, { readonly channel: "email" }>;
type ErgonomicReplyTo = string | ReadonlyArray<string>;
type ErgonomicEmailList = string | ReadonlyArray<string>;
type ErgonomicEmailContent = Omit<EmailMessageSendBody["email"], "replyTo"> & {
  readonly replyTo?: ErgonomicReplyTo | null | undefined;
};
type EmailAddSenderWireInput = NonNullable<Parameters<typeof email.addSender>[0]>;
type EmailAddSenderRequestOptions<ThrowOnError extends boolean = false> = Parameters<
  typeof email.addSender<ThrowOnError>
>[1];
type ErgonomicEmailAddSenderInput = Omit<
  EmailAddSenderWireInput,
  "idempotency-key" | "replyToEmails"
> & {
  readonly replyToEmails?: ErgonomicEmailList | null | undefined;
};
type EmailAddSenderOptions<ThrowOnError extends boolean = false> =
  EmailAddSenderRequestOptions<ThrowOnError> & {
    readonly idempotencyKey?: string | undefined;
  };
type SingleChannelSendInput = ErgonomicMessageSendInput<SendMessagePayload>;
type OrderedMessageSendInput = ErgonomicMessageSendInput<OrderedSendInput>;
export type MessageSendInput = SingleChannelSendInput | OrderedMessageSendInput;

type PromiseMessagesTransport = {
  readonly list: typeof messages.list;
  readonly remove: typeof messages.remove;
  readonly get: typeof messages.get;
  readonly getEmail: typeof messages.getEmail;
  readonly getStatus: typeof messages.getStatus;
  readonly getEvents: typeof messages.getEvents;
  readonly listDeliveries: typeof messages.listDeliveries;
  readonly getContent: typeof messages.getContent;
  readonly validateEmail: typeof messages.validateEmail;
  readonly send: <ThrowOnError extends boolean = false>(
    input: MessageSendInput,
    options?: MessageSendOptions<ThrowOnError>,
  ) => MessageSendOutcome<ThrowOnError>;
};

type ErgonomicEmailSendBody = Omit<
  EmailMessageSendBody,
  "channel" | "email" | "to" | "cc" | "bcc"
> &
  ErgonomicEmailContent & {
    readonly to: ErgonomicMessageRecipient | ReadonlyArray<ErgonomicMessageRecipient>;
    readonly cc?: ErgonomicMessageRecipient | ReadonlyArray<ErgonomicMessageRecipient>;
    readonly bcc?: ErgonomicMessageRecipient | ReadonlyArray<ErgonomicMessageRecipient>;
  };

type PromiseEmailTransport = Omit<typeof email, "send"> & {
  readonly send: <ThrowOnError extends boolean = false>(
    input: ErgonomicEmailSendBody,
    options?: MessageSendOptions<ThrowOnError>,
  ) => MessageSendOutcome<ThrowOnError>;
  readonly addSender: <ThrowOnError extends boolean = false>(
    input: ErgonomicEmailAddSenderInput,
    options?: EmailAddSenderOptions<ThrowOnError>,
  ) => ReturnType<typeof email.addSender<ThrowOnError>>;
};

type PromiseTemplatesTransport = typeof templates;

type RawMethod = (...arguments_: Array<never>) => PromiseLike<unknown>;
type SuccessValue<Method extends RawMethod> = Exclude<
  Awaited<ReturnType<Method>> extends infer Result
    ? Result extends { readonly data: infer Data }
      ? Data
      : never
    : never,
  undefined
>;
type ErgonomicOptions<Options> = Options extends object
  ? Omit<Options, "client" | "responseStyle" | "throwOnError">
  : Options;
type DirectArguments<Method extends RawMethod> = {
  [Key in keyof Parameters<Method>]: Key extends 1 | "1"
    ? ErgonomicOptions<Parameters<Method>[Key]>
    : Parameters<Method>[Key];
};
type DirectCall<Method extends RawMethod> = (
  ...arguments_: DirectArguments<Method>
) => Promise<SuccessValue<Method>>;
/**
 * A cursor list is not callable: `page` fetches one envelope, while `pages` and `items` follow
 * `nextCursor` to the end. Naming the single page keeps `list().items` from compiling, so a
 * caller can't mistake the first page for the whole collection.
 */
type DirectMethod<Method extends RawMethod> =
  SuccessValue<Method> extends {
    readonly items: ReadonlyArray<infer Item>;
    readonly nextCursor: string | null;
  }
    ? {
        readonly page: DirectCall<Method>;
        readonly pages: (
          ...args: DirectArguments<Method>
        ) => AsyncIterableIterator<SuccessValue<Method>>;
        readonly items: (...args: DirectArguments<Method>) => AsyncIterableIterator<Item>;
      }
    : DirectCall<Method>;
type DirectService<Service extends object> = {
  readonly [Key in keyof Service]: Service[Key] extends RawMethod
    ? DirectMethod<Service[Key]>
    : Service[Key] extends object
      ? DirectService<Service[Key]>
      : Service[Key];
};

// oxlint-disable samva/no-hand-rolled-object-guard -- Generated client services and result envelopes are intentionally inspected shallowly without an Effect runtime dependency.
const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;
// oxlint-enable samva/no-hand-rolled-object-guard

type CreatedUpload = Awaited<ReturnType<DirectService<typeof media>["create"]>>;

/**
 * Inline attachment content over the API's request cap travels as media instead: the largest
 * attachments are uploaded (create, put to the presigned URL, complete) and replaced by their
 * `mediaId`. The returned payload is the one request every send attempt reuses, so nothing is
 * uploaded twice.
 */
async function uploadOversizedAttachments(
  clientInstance: Client,
  payload: Record<string, unknown>,
  requestOptions: MessageSendOptions<boolean>,
): Promise<Record<string, unknown>> {
  const plan = planInlineUploads(payload);
  if (plan.length === 0) return payload;
  const uploaded = new Map<number, { mediaId: string; upload: InlineUpload }>();
  const directMedia = createDirectService(createBoundService(media, clientInstance));
  // oxlint-disable no-await-in-loop -- Uploads run one at a time: the first failure stops the send before more bytes leave, and only one decoded attachment is held at once.
  for (const upload of plan) {
    const created = await directMedia.create(mediaCreateBody(upload), requestOptions);
    await putUpload(clientInstance, upload, created, requestOptions);
    await directMedia.complete({ id: created.id }, requestOptions);
    uploaded.set(upload.index, { mediaId: created.id, upload });
  }
  // oxlint-enable no-await-in-loop
  return withUploadedAttachments(payload, uploaded);
}

/**
 * Send with oversized inline attachments uploaded first. Within the cap this is the send call
 * itself, one request and no extra await. Over the cap, the uploads finish first and the returned
 * promise resolves to the send result.
 */
function sendWithUploads<Result extends PromiseLike<unknown>>(
  clientInstance: Client,
  payload: Record<string, unknown>,
  requestOptions: MessageSendOptions<boolean>,
  send: (payload: Record<string, unknown>) => Result,
): Result | Promise<Awaited<Result>> {
  if (planInlineUploads(payload).length === 0) return send(payload);
  return sendAfterUploads(clientInstance, payload, requestOptions, send);
}

async function sendAfterUploads<Result extends PromiseLike<unknown>>(
  clientInstance: Client,
  payload: Record<string, unknown>,
  requestOptions: MessageSendOptions<boolean>,
  send: (payload: Record<string, unknown>) => Result,
): Promise<Awaited<Result>> {
  const uploaded = await uploadOversizedAttachments(clientInstance, payload, requestOptions);
  return await send(uploaded);
}

/** A put that outlasts its `uploadTimeoutMs` fails as `MediaUploadError` caused by `SamvaTimeoutError`. */
async function putUpload(
  clientInstance: Client,
  upload: InlineUpload,
  created: CreatedUpload,
  options: MessageSendOptions<boolean>,
): Promise<void> {
  const fail = (status: number | undefined, cause?: unknown) =>
    new MediaUploadError({ filename: upload.filename, mediaId: created.id, status, cause });
  const attempt = startAttempt(
    options.signal ?? clientInstance.getConfig().signal,
    uploadTimeout(clientInstance, options.uploadTimeoutMs),
  );
  let response: Response;
  try {
    // The presigned URL authenticates itself, so the API key never travels to storage.
    const send = clientInstance.getConfig().fetch ?? globalThis.fetch;
    response = await send(
      new Request(created.upload.url, {
        method: created.upload.method,
        headers: created.upload.headers,
        body: upload.bytes as BodyInit,
        signal: attempt.signal ?? null,
      }),
    );
  } catch (error) {
    throw fail(undefined, attempt.timedOut() ?? error);
  } finally {
    attempt.end();
  }
  if (!response.ok) throw fail(response.status);
}

function createPromiseMessagesTransport(clientInstance: Client): PromiseMessagesTransport {
  const boundMessages = createBoundService(messages, clientInstance);
  return {
    list: boundMessages.list,
    remove: boundMessages.remove,
    get: boundMessages.get,
    getEmail: boundMessages.getEmail,
    getStatus: boundMessages.getStatus,
    getEvents: boundMessages.getEvents,
    listDeliveries: boundMessages.listDeliveries,
    getContent: boundMessages.getContent,
    validateEmail: boundMessages.validateEmail,
    send: <ThrowOnError extends boolean = false>(
      input: MessageSendInput,
      options?: MessageSendOptions<ThrowOnError>,
    ) => {
      const requestOptions = options ?? {};
      return sendWithUploads(
        clientInstance,
        buildMessagesSendPayload<MessageRecipient, PhoneMessageRecipient>(input),
        requestOptions,
        (payload) =>
          messages.send<ThrowOnError>(
            {
              ...(payload as MessageSendBody),
            },
            { ...requestOptions, client: clientInstance },
          ),
      );
    },
  };
}

function createPromiseEmailTransport(clientInstance: Client): PromiseEmailTransport {
  const boundEmail = createBoundService(email, clientInstance);
  return Object.assign(boundEmail, {
    addSender: <ThrowOnError extends boolean = false>(
      input: ErgonomicEmailAddSenderInput,
      options?: EmailAddSenderOptions<ThrowOnError>,
    ) => {
      const { replyToEmails, ...sender } = input;
      const requestOptions = options ?? {};
      return email.addSender<ThrowOnError>(
        {
          ...sender,
          ...replyToEmailsPayload(replyToEmails),
        },
        { ...requestOptions, client: clientInstance },
      );
    },
    send: <ThrowOnError extends boolean = false>(
      input: ErgonomicEmailSendBody,
      options?: MessageSendOptions<ThrowOnError>,
    ) => {
      const requestOptions = options ?? {};
      return sendWithUploads(
        clientInstance,
        buildEmailSendPayload<MessageRecipient>(input),
        requestOptions,
        (payload) =>
          messages.send<ThrowOnError>(
            {
              ...(payload as MessageSendBody),
            },
            { ...requestOptions, client: clientInstance },
          ),
      );
    },
  });
}

function createPromiseTemplatesTransport(clientInstance: Client): PromiseTemplatesTransport {
  return createBoundService(templates, clientInstance);
}

type DirectSendOptions = ErgonomicOptions<MessageSendOptions>;

function createPromiseMessagesService(clientInstance: Client) {
  const { send: submit, ...methods } = createDirectService(
    createPromiseMessagesTransport(clientInstance),
  );
  function send(
    input: OrderedMessageSendInput,
    options?: DirectSendOptions,
  ): Promise<OrderedMessageReceipt>;
  function send(
    input: SingleChannelSendInput,
    options?: DirectSendOptions,
  ): Promise<MessageReceipt>;
  function send(
    input: MessageSendInput,
    options?: DirectSendOptions,
  ): Promise<UnifiedMessageReceipt>;
  async function send(input: MessageSendInput, options?: DirectSendOptions) {
    const receipt = await submit(input, options);
    if ((input.delivery !== undefined) !== "kind" in receipt)
      throw new SamvaTransportError(receipt);
    return receipt;
  }
  return { ...methods, send };
}

function createPromiseEmailService(clientInstance: Client) {
  const { send: submit, ...methods } = createDirectService(
    createPromiseEmailTransport(clientInstance),
  );
  return {
    ...methods,
    async send(input: ErgonomicEmailSendBody, options?: DirectSendOptions) {
      const receipt = await submit(input, options);
      if ("kind" in receipt) throw new SamvaTransportError(receipt);
      return receipt;
    },
  };
}

function createBoundService<Service extends object>(
  service: Service,
  clientInstance: Client,
): Service {
  const bound: Record<string, unknown> = {};
  for (const key of Object.getOwnPropertyNames(service)) {
    if (key === "length" || key === "name" || key === "prototype") continue;
    const value = (service as Record<string, unknown>)[key];
    if (
      typeof value === "function" &&
      Object.getOwnPropertyNames(value).some(
        (name) => typeof Object.getOwnPropertyDescriptor(value, name)?.value === "function",
      )
    ) {
      bound[key] = createBoundService(value, clientInstance);
    } else if (typeof value === "function") {
      bound[key] =
        value.length >= 2
          ? (parameters?: Record<string, unknown>, options?: Record<string, unknown>) =>
              value(parameters ?? {}, { ...options, client: clientInstance })
          : (options?: Record<string, unknown>) => value({ ...options, client: clientInstance });
      Object.assign(bound[key] as object, value);
    } else if (isObject(value)) {
      bound[key] = createBoundService(value as object, clientInstance);
    } else {
      bound[key] = value;
    }
  }
  return bound as Service;
}

type RawResult = {
  readonly data?: unknown;
  readonly error?: unknown;
  readonly request?: Request;
  readonly response?: Response;
};

const directOptions = (options: unknown): Record<string, unknown> => ({
  ...(isObject(options) ? options : {}),
  responseStyle: "fields",
  throwOnError: false,
});

async function unwrap(
  method: (...arguments_: Array<unknown>) => PromiseLike<unknown>,
  arguments_: Array<unknown>,
) {
  let result: unknown;
  try {
    result = await method(...arguments_);
  } catch (error) {
    // An invalid `maxRetries` or timeout is the caller's mistake, not a transport failure.
    if (error instanceof MediaUploadError || error instanceof RangeError) throw error;
    throw fromApiError(error);
  }
  if (!isObject(result)) throw new SamvaTransportError(result);
  const raw = result as RawResult;
  const context = { request: raw.request, response: raw.response };
  if (raw.error !== undefined) throw fromApiError(raw.error, context);
  if ("data" in raw) return raw.data;
  throw new SamvaTransportError(result, context);
}

function createDirectService<Service extends object>(service: Service): DirectService<Service> {
  const direct: Record<string, unknown> = {};
  for (const key of Object.getOwnPropertyNames(service)) {
    if (key === "length" || key === "name" || key === "prototype") continue;
    const value = (service as Record<string, unknown>)[key];
    if (
      typeof value === "function" &&
      Object.getOwnPropertyNames(value).some(
        (name) => typeof Object.getOwnPropertyDescriptor(value, name)?.value === "function",
      )
    ) {
      direct[key] = createDirectService(value);
    } else if (typeof value === "function") {
      const method = (...args: unknown[]) => value(...args);
      const call =
        value.length >= 2
          ? (parameters: unknown = {}, options: unknown = {}) =>
              unwrap(method, [parameters, directOptions(options)])
          : (options: unknown = {}) => unwrap(method, [directOptions(options)]);
      direct[key] = call;
      const operation = (value as { operation?: keyof typeof SamvaOperations }).operation;
      if (operation !== undefined && SamvaOperations[operation].paginated) {
        const pages = async function* (
          params: Record<string, unknown> = {},
          options: unknown = {},
        ) {
          let cursor = params.cursor;
          // oxlint-disable no-await-in-loop -- Cursor requests depend on the preceding response.
          do {
            const page = await call({ ...params, cursor }, options);
            if (
              !isObject(page) ||
              !Array.isArray(page.items) ||
              !(page.nextCursor === null || typeof page.nextCursor === "string")
            )
              throw new SamvaTransportError(page);
            yield page;
            cursor = page.nextCursor;
          } while (cursor !== null);
          // oxlint-enable no-await-in-loop
        };
        direct[key] = {
          page: call,
          pages,
          items: async function* (params?: Record<string, unknown>, options?: unknown) {
            for await (const page of pages(params, options)) yield* page.items as Array<unknown>;
          },
        };
      }
    } else if (isObject(value)) {
      direct[key] = createDirectService(value as object);
    } else {
      direct[key] = value;
    }
  }
  return direct as DirectService<Service>;
}

export interface SamvaRawClient {
  /** The underlying generated HTTP client. */
  readonly client: Client;
  readonly messages: typeof messages;
  readonly scheduledMessages: typeof scheduledMessages;
  readonly brands: typeof brands;
  readonly phoneNumbers: typeof phoneNumbers;
  readonly calls: typeof calls;
  readonly whatsapp: typeof whatsapp;
  readonly whatsappFlows: typeof whatsappFlows;
  readonly whatsappSetupLinks: typeof whatsappSetupLinks;
  readonly templateRegistrations: typeof templateRegistrations;
  readonly templateShareLinks: typeof templateShareLinks;
  readonly templateSections: typeof templateSections;

  readonly campaignDrafts: typeof campaignDrafts;
  readonly campaigns: typeof campaigns;
  readonly email: typeof email;
  readonly media: typeof media;
  readonly templates: PromiseTemplatesTransport;
  readonly contacts: typeof contacts & typeof contactEvents;
  readonly events: typeof events;
  readonly conversations: typeof conversations;
  readonly webhooks: typeof webhooks;
  readonly operations: typeof operations;
  readonly apiKeys: typeof apiKeys;
  readonly organizations: typeof organizations;
  readonly policies: typeof policies;
  readonly attachments: typeof attachments;
  readonly contactGroups: typeof contactGroups;
  readonly customFields: typeof customFields;
  readonly subscriptions: typeof subscriptions;
  readonly topics: typeof topics;
  readonly topicForms: typeof topicForms;
  readonly newsletters: typeof newsletters;
  readonly agents: typeof agents;
  readonly accounts: typeof accounts;
  readonly integrations: typeof integrations;
  readonly integrationCatalog: typeof integrationCatalog;
  readonly analytics: typeof analytics;
  readonly answering: typeof answering;
  readonly feedback: typeof feedback;
  readonly whoami: typeof whoami;
  readonly journeys: typeof journeys;
  readonly logs: typeof logs;
  readonly mailboxes: typeof mailboxes;
  readonly namespaces: typeof namespaces;
}

/** The mailbox operations, plus the mailbox event stream. */
export type PromiseMailboxesService = DirectService<typeof mailboxes> & {
  /**
   * The organization's mailbox events over a WebSocket, as an async iterable that resumes from
   * the last handled event. See {@link MailboxEventStream}.
   */
  readonly events: (options?: MailboxEventStreamOptions) => MailboxEventStream;
};

export interface SamvaClient {
  /** Bound, unmodified Hey API methods and their original result envelopes. */
  readonly raw: SamvaRawClient;
  readonly logs: DirectService<typeof logs>;
  readonly messages: ReturnType<typeof createPromiseMessagesService>;
  readonly scheduledMessages: DirectService<typeof scheduledMessages>;
  readonly brands: DirectService<typeof brands>;
  readonly phoneNumbers: DirectService<typeof phoneNumbers>;
  readonly calls: DirectService<typeof calls>;
  readonly whatsapp: DirectService<typeof whatsapp>;
  readonly whatsappFlows: DirectService<typeof whatsappFlows>;
  readonly whatsappSetupLinks: DirectService<typeof whatsappSetupLinks>;
  readonly templateRegistrations: DirectService<typeof templateRegistrations>;
  readonly templateShareLinks: DirectService<typeof templateShareLinks>;
  readonly templateSections: DirectService<typeof templateSections>;

  readonly campaignDrafts: DirectService<typeof campaignDrafts>;
  readonly campaigns: DirectService<typeof campaigns>;
  readonly email: ReturnType<typeof createPromiseEmailService>;
  readonly media: DirectService<typeof media>;
  readonly templates: DirectService<PromiseTemplatesTransport>;
  readonly contacts: DirectService<typeof contacts & typeof contactEvents>;
  readonly events: DirectService<typeof events>;
  readonly conversations: DirectService<typeof conversations>;
  readonly webhooks: DirectService<typeof webhooks>;
  readonly operations: DirectService<typeof operations>;
  readonly apiKeys: DirectService<typeof apiKeys>;
  readonly organizations: DirectService<typeof organizations>;
  readonly policies: DirectService<typeof policies>;
  readonly attachments: DirectService<typeof attachments>;
  readonly contactGroups: DirectService<typeof contactGroups>;
  readonly customFields: DirectService<typeof customFields>;
  readonly subscriptions: DirectService<typeof subscriptions>;
  readonly topics: DirectService<typeof topics>;
  readonly topicForms: DirectService<typeof topicForms>;
  readonly newsletters: DirectService<typeof newsletters>;
  readonly agents: DirectService<typeof agents>;
  readonly accounts: DirectService<typeof accounts>;
  readonly integrations: DirectService<typeof integrations>;
  readonly integrationCatalog: DirectService<typeof integrationCatalog>;
  readonly analytics: DirectService<typeof analytics>;
  readonly answering: DirectService<typeof answering>;
  readonly feedback: DirectService<typeof feedback>;
  readonly whoami: DirectService<typeof whoami>;
  readonly journeys: DirectService<typeof journeys>;
  readonly mailboxes: PromiseMailboxesService;
  readonly namespaces: DirectService<typeof namespaces>;
}

/** Create a configured Promise client. */
type BoundClientConfig = SamvaClientConfigBase & {
  fetch: typeof globalThis.fetch;
  apiKey?: never;
  authToken?: never;
  orgSlug?: never;
};
const clientFactories = new WeakMap<
  SamvaClient,
  (idempotency: (operation: string) => string) => SamvaClient
>();

export function clientWithIdempotency(
  client: SamvaClient,
  idempotency: (operation: string) => string,
): SamvaClient {
  const factory = clientFactories.get(client);
  if (factory === undefined) throw new TypeError("Expected a client created by samva");
  return factory(idempotency);
}
export const createBoundClient = (config: BoundClientConfig): SamvaClient => makeClient(config);
export const createClient = (config: SamvaClientConfig): SamvaClient => makeClient(config);
function makeClient(config: SamvaClientConfig | BoundClientConfig): SamvaClient {
  const authHeaders: Readonly<Record<string, string>> =
    config.authToken !== undefined
      ? {
          Authorization: `Bearer ${config.authToken}`,
          ...(config.orgSlug === undefined ? {} : { "x-org-slug": config.orgSlug }),
        }
      : config.apiKey === undefined
        ? {}
        : { "X-API-Key": config.apiKey };
  const clientInstance = createGeneratedClient({
    ...config,
    baseUrl: config.baseUrl ?? "https://api.samva.dev",
    headers: mergeHeaders(
      { [CLIENT_ATTRIBUTION_HEADER]: clientAttribution("typescript-promise") },
      config.headers,
      authHeaders,
    ),
    responseStyle: "fields",
    throwOnError: false,
  });
  configureRequests(clientInstance, config);
  clientInstance.interceptors.request.use((request) => {
    const headers = new Headers(request.headers);
    for (const [name, value] of Object.entries(authHeaders)) headers.set(name, value);
    return new Request(request, { headers });
  });
  const raw: SamvaRawClient = {
    client: clientInstance,
    messages: createBoundService(messages, clientInstance),
    scheduledMessages: createBoundService(scheduledMessages, clientInstance),
    brands: createBoundService(brands, clientInstance),
    phoneNumbers: createBoundService(phoneNumbers, clientInstance),
    calls: createBoundService(calls, clientInstance),
    whatsapp: createBoundService(whatsapp, clientInstance),
    whatsappFlows: createBoundService(whatsappFlows, clientInstance),
    whatsappSetupLinks: createBoundService(whatsappSetupLinks, clientInstance),
    templateRegistrations: createBoundService(templateRegistrations, clientInstance),
    templateShareLinks: createBoundService(templateShareLinks, clientInstance),
    templateSections: createBoundService(templateSections, clientInstance),

    campaignDrafts: createBoundService(campaignDrafts, clientInstance),
    campaigns: createBoundService(campaigns, clientInstance),
    email: createBoundService(email, clientInstance),
    media: createBoundService(media, clientInstance),
    templates: createPromiseTemplatesTransport(clientInstance),
    contacts: Object.assign(
      createBoundService(contacts, clientInstance),
      createBoundService(contactEvents, clientInstance),
    ),
    events: createBoundService(events, clientInstance),
    conversations: createBoundService(conversations, clientInstance),
    webhooks: createBoundService(webhooks, clientInstance),
    operations: createBoundService(operations, clientInstance),
    apiKeys: createBoundService(apiKeys, clientInstance),
    organizations: createBoundService(organizations, clientInstance),
    policies: createBoundService(policies, clientInstance),
    attachments: createBoundService(attachments, clientInstance),
    contactGroups: createBoundService(contactGroups, clientInstance),
    customFields: createBoundService(customFields, clientInstance),
    subscriptions: createBoundService(subscriptions, clientInstance),
    topics: createBoundService(topics, clientInstance),
    topicForms: createBoundService(topicForms, clientInstance),
    newsletters: createBoundService(newsletters, clientInstance),
    agents: createBoundService(agents, clientInstance),
    accounts: createBoundService(accounts, clientInstance),
    integrations: createBoundService(integrations, clientInstance),
    integrationCatalog: createBoundService(integrationCatalog, clientInstance),
    analytics: createBoundService(analytics, clientInstance),
    answering: createBoundService(answering, clientInstance),
    feedback: createBoundService(feedback, clientInstance),
    whoami: createBoundService(whoami, clientInstance),
    journeys: createBoundService(journeys, clientInstance),
    logs: createBoundService(logs, clientInstance),
    mailboxes: createBoundService(mailboxes, clientInstance),
    namespaces: createBoundService(namespaces, clientInstance),
  };
  const streamConnection: MailboxEventStreamConnection = {
    baseUrl: config.baseUrl ?? "https://api.samva.dev",
    headers: async () =>
      Object.fromEntries(
        mergeHeaders(
          { [CLIENT_ATTRIBUTION_HEADER]: clientAttribution("typescript-promise") },
          config.headers,
          authHeaders,
        ).entries(),
      ),
    fetch: config.fetch,
  };
  const result: SamvaClient = {
    raw,
    logs: createDirectService(raw.logs),
    messages: createPromiseMessagesService(clientInstance),
    scheduledMessages: createDirectService(raw.scheduledMessages),
    brands: createDirectService(raw.brands),
    phoneNumbers: createDirectService(raw.phoneNumbers),
    calls: createDirectService(raw.calls),
    whatsapp: createDirectService(raw.whatsapp),
    whatsappFlows: createDirectService(raw.whatsappFlows),
    whatsappSetupLinks: createDirectService(raw.whatsappSetupLinks),
    templateRegistrations: createDirectService(raw.templateRegistrations),
    templateShareLinks: createDirectService(raw.templateShareLinks),
    templateSections: createDirectService(raw.templateSections),

    campaignDrafts: createDirectService(raw.campaignDrafts),
    campaigns: createDirectService(raw.campaigns),
    email: createPromiseEmailService(clientInstance),
    media: createDirectService(raw.media),
    templates: createDirectService(raw.templates),
    contacts: createDirectService(raw.contacts),
    events: createDirectService(raw.events),
    conversations: createDirectService(raw.conversations),
    webhooks: createDirectService(raw.webhooks),
    operations: createDirectService(raw.operations),
    apiKeys: createDirectService(raw.apiKeys),
    organizations: createDirectService(raw.organizations),
    policies: createDirectService(raw.policies),
    attachments: createDirectService(raw.attachments),
    contactGroups: createDirectService(raw.contactGroups),
    customFields: createDirectService(raw.customFields),
    subscriptions: createDirectService(raw.subscriptions),
    topics: createDirectService(raw.topics),
    topicForms: createDirectService(raw.topicForms),
    newsletters: createDirectService(raw.newsletters),
    agents: createDirectService(raw.agents),
    accounts: createDirectService(raw.accounts),
    integrations: createDirectService(raw.integrations),
    integrationCatalog: createDirectService(raw.integrationCatalog),
    analytics: createDirectService(raw.analytics),
    answering: createDirectService(raw.answering),
    feedback: createDirectService(raw.feedback),
    whoami: createDirectService(raw.whoami),
    journeys: createDirectService(raw.journeys),
    mailboxes: Object.assign(createDirectService(raw.mailboxes), {
      events: (options?: MailboxEventStreamOptions) =>
        new MailboxEventStream(streamConnection, options),
    }),
    namespaces: createDirectService(raw.namespaces),
  };
  clientFactories.set(result, (idempotency) => makeClient({ ...config, idempotency }));
  return result;
}

export type { Client, Config } from "../client/client";
