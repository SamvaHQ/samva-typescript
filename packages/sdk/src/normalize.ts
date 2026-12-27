/**
 * Shared, pure send-input normalization for the Effect and Promise clients.
 *
 * No Effect, no I/O — plain functions. Both ergonomic layers import these
 * directly so recipient, replyTo, and email-content shaping cannot drift
 * between the two clients. The wire-level parity tests are the proof.
 *
 * The generated payload types differ nominally between the two clients (they come
 * from two different codegen outputs) but are structurally identical, so these
 * builders return structural shapes and each client casts the assembled payload
 * to its own generated body type at the call site.
 */

/** A recipient the caller may pass in ergonomic form. */
type ErgonomicRecipient<Recipient> = Recipient | { readonly id: string } | string;
type AddressKey = "email" | "phone";

type ErgonomicReplyTo = string | ReadonlyArray<string>;
export type ErgonomicEmailList = string | ReadonlyArray<string>;

type RecipientArray<Recipient> =
  | ErgonomicRecipient<Recipient>
  | ReadonlyArray<ErgonomicRecipient<Recipient>>;

export type ErgonomicMessageSendInput<Payload> = Payload extends {
  readonly channel: "email";
  readonly to: ReadonlyArray<infer Recipient>;
  readonly email: infer Email;
}
  ? Omit<Payload, "to" | "cc" | "bcc" | "email"> & {
      readonly delivery?: never;
      readonly to: RecipientArray<Recipient>;
      readonly cc?: RecipientArray<Recipient> | null | undefined;
      readonly bcc?: RecipientArray<Recipient> | null | undefined;
      readonly email: Omit<Email, "replyTo"> & {
        readonly replyTo?: ErgonomicReplyTo | null | undefined;
      };
    }
  : Payload extends {
        readonly channel: "sms" | "whatsapp";
        readonly to: ReadonlyArray<infer Recipient>;
      }
    ? Omit<Payload, "to"> & {
        readonly delivery?: never;
        readonly to: ErgonomicRecipient<Recipient> | readonly [ErgonomicRecipient<Recipient>];
      }
    : Payload & { readonly channel?: never };

function toRecipientArray<Recipient extends object>(
  recipient: ErgonomicRecipient<Recipient> | ReadonlyArray<ErgonomicRecipient<Recipient>>,
): ReadonlyArray<ErgonomicRecipient<Recipient>> {
  return Array.isArray(recipient) ? recipient : [recipient as ErgonomicRecipient<Recipient>];
}

/**
 * A caller's recipient, in the ergonomic forms the SDK accepts: an address string, an object with
 * the declared address, a `{ id }` reference to a contact, or a listed contact that carries an
 * address and its own id and profile fields.
 */
function normalizeMessageRecipient<Recipient extends object>(
  recipient: ErgonomicRecipient<Recipient>,
  addressKey: AddressKey,
): Recipient {
  if (typeof recipient === "string") {
    return { [addressKey]: recipient } as Recipient;
  }

  // A listed contact carries `id` beside its address and profile. Rebuild it from the fields the
  // recipient schema declares, because an undeclared key such as `id`, `type`, or `namespaceId` is
  // refused by the API rather than dropped.
  const {
    contactId,
    [addressKey]: address,
    name,
    displayName,
    id,
    externalId,
    profile,
    metadata,
  } = recipient as {
    readonly contactId?: string;
    readonly id?: string;
    readonly externalId?: string;
    readonly profile?: object;
    readonly metadata?: object;
    readonly email?: string;
    readonly phone?: string;
    readonly name?: string;
    readonly displayName?: string | null;
  };
  if (contactId !== undefined) return recipient as Recipient;
  if (address !== undefined) {
    return {
      [addressKey]: address,
      ...(name === undefined ? {} : { name }),
      ...(displayName === undefined ? {} : { displayName }),
      // Details to save on the contact, which a listed one (it has an `id`) already holds. Sending
      // its own back would ask a send-only key for contact write access.
      ...(id !== undefined || externalId === undefined ? {} : { externalId }),
      ...(id !== undefined || profile === undefined ? {} : { profile }),
      ...(id !== undefined || metadata === undefined ? {} : { metadata }),
    } as Recipient;
  }

  return { contactId: (recipient as { readonly id: string }).id } as Recipient;
}

function normalizeRecipients<Recipient extends object>(
  recipient: ErgonomicRecipient<Recipient> | ReadonlyArray<ErgonomicRecipient<Recipient>>,
  addressKey: AddressKey = "email",
): Array<Recipient> {
  return toRecipientArray<Recipient>(recipient).map((item) =>
    normalizeMessageRecipient<Recipient>(item, addressKey),
  );
}

/**
 * cc / bcc payload fragment. `undefined` → omitted (JSON drops it anyway),
 * `null` → passed through (explicit "no recipients"), otherwise normalized.
 * This is the single canonical rule for both clients.
 */
function ccBccPayload<Recipient extends object, Key extends "cc" | "bcc">(
  key: Key,
  value:
    | ErgonomicRecipient<Recipient>
    | ReadonlyArray<ErgonomicRecipient<Recipient>>
    | null
    | undefined,
): { readonly [K in Key]?: Array<Recipient> | null } {
  if (value === undefined) return {};
  if (value === null) return { [key]: null } as { readonly [K in Key]?: Array<Recipient> | null };
  return { [key]: normalizeRecipients<Recipient>(value) } as {
    readonly [K in Key]?: Array<Recipient> | null;
  };
}

function normalizeReplyTo(
  replyTo: ErgonomicReplyTo | null | undefined,
): Array<string> | null | undefined {
  if (replyTo === undefined || replyTo === null) return replyTo;
  return typeof replyTo === "string" ? [replyTo] : [...replyTo];
}

function normalizeEmailList(
  value: ErgonomicEmailList | null | undefined,
): Array<string> | null | undefined {
  if (value === undefined || value === null) return value;
  return typeof value === "string" ? [value] : [...value];
}

/** replyToEmails fragment for the addSender input. `undefined` → omitted. */
export function replyToEmailsPayload(replyToEmails: ErgonomicEmailList | null | undefined): {
  readonly replyToEmails?: Array<string> | null;
} {
  const normalized = normalizeEmailList(replyToEmails);
  return normalized === undefined ? {} : { replyToEmails: normalized };
}

function replyToPayload(replyTo: ErgonomicReplyTo | null | undefined): {
  readonly replyTo?: Array<string> | null;
} {
  const normalized = normalizeReplyTo(replyTo);
  return normalized === undefined ? {} : { replyTo: normalized };
}

/** Email content sub-object: fold ergonomic `replyTo` (string | string[]) to a list. */
type EmailContentInput = {
  readonly replyTo?: ErgonomicReplyTo | null | undefined;
  readonly [key: string]: unknown;
};

function normalizeEmailContent(input: EmailContentInput): Record<string, unknown> {
  const { replyTo, ...emailContent } = input;
  return {
    ...emailContent,
    ...replyToPayload(replyTo),
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Send-payload builders. Each returns a fully assembled email message payload;
// callers cast the result to their generated body type.
// ─────────────────────────────────────────────────────────────────────────────

type Metadata = Record<string, unknown> | null | undefined;

export interface EmailSendFields<Recipient> {
  readonly to: ErgonomicRecipient<Recipient> | ReadonlyArray<ErgonomicRecipient<Recipient>>;
  readonly cc?:
    | ErgonomicRecipient<Recipient>
    | ReadonlyArray<ErgonomicRecipient<Recipient>>
    | null
    | undefined;
  readonly bcc?:
    | ErgonomicRecipient<Recipient>
    | ReadonlyArray<ErgonomicRecipient<Recipient>>
    | null
    | undefined;
  readonly conversationId?: string | null | undefined;
  readonly metadata?: Metadata;
  readonly from?: unknown;
  readonly mailboxHistory?: unknown;
  readonly replyTo?: ErgonomicReplyTo | null | undefined;
  readonly [key: string]: unknown;
}

export function buildEmailSendPayload<Recipient extends object>(
  input: EmailSendFields<Recipient>,
): Record<string, unknown> {
  // Message-level fields stay beside `email`; everything else is the flat email content.
  const { to, cc, bcc, conversationId, metadata, from, mailboxHistory, ...emailContent } = input;
  return {
    channel: "email",
    conversationId,
    metadata,
    from,
    mailboxHistory,
    to: normalizeRecipients<Recipient>(to),
    ...ccBccPayload<Recipient, "cc">("cc", cc),
    ...ccBccPayload<Recipient, "bcc">("bcc", bcc),
    email: normalizeEmailContent(emailContent),
  };
}

interface EmailMessageSendFields<Recipient> {
  readonly channel: "email";
  readonly to: ErgonomicRecipient<Recipient> | ReadonlyArray<ErgonomicRecipient<Recipient>>;
  readonly cc?:
    | ErgonomicRecipient<Recipient>
    | ReadonlyArray<ErgonomicRecipient<Recipient>>
    | null
    | undefined;
  readonly bcc?:
    | ErgonomicRecipient<Recipient>
    | ReadonlyArray<ErgonomicRecipient<Recipient>>
    | null
    | undefined;
  readonly email?: EmailContentInput;
  readonly [key: string]: unknown;
}

export function buildMessagesSendPayload<
  EmailRecipient extends object,
  PhoneRecipient extends object,
>(
  input:
    | EmailMessageSendFields<EmailRecipient>
    | {
        readonly channel: "sms" | "whatsapp";
        readonly to: RecipientArray<PhoneRecipient>;
        readonly [key: string]: unknown;
      }
    | { readonly channel?: never; readonly [key: string]: unknown },
): Record<string, unknown> {
  if (input.channel === "email")
    return {
      ...input,
      to: normalizeRecipients<EmailRecipient>(input.to),
      ...ccBccPayload<EmailRecipient, "cc">("cc", input.cc),
      ...ccBccPayload<EmailRecipient, "bcc">("bcc", input.bcc),
      email: normalizeEmailContent(input.email ?? {}),
    };
  if (input.channel === "sms" || input.channel === "whatsapp")
    return { ...input, to: normalizeRecipients<PhoneRecipient>(input.to, "phone") };
  return input;
}
