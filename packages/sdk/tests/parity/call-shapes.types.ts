import { expectTypeOf } from "@effect/vitest";
import type { Effect } from "effect";

import * as Analytics from "../../src/effect/analytics";
import * as Campaigns from "../../src/effect/campaigns";
import * as Client from "../../src/effect/client";
import * as Contacts from "../../src/effect/contacts";
import * as Email from "../../src/effect/email";
import * as Events from "../../src/effect/events";
import * as Journeys from "../../src/effect/journeys";
import * as Media from "../../src/effect/media";
import * as Messages from "../../src/effect/messages";
import * as Organizations from "../../src/effect/organizations";
import * as Topics from "../../src/effect/topics";
import {
  createClient,
  Delivery,
  type JourneyDefinition,
  type MediaUploadInstruction,
  type OrderedMessageReceipt,
  type SamvaClient,
} from "../../src/promises";

declare const promiseClient: SamvaClient;

void promiseClient.topics.list.page().then((page) => {
  expectTypeOf(page.items[0]!.subscriptions.email.subscribed).toEqualTypeOf<number>();
  expectTypeOf(page.items[0]!.subscriptions.email.unsubscribed).toEqualTypeOf<number>();
  expectTypeOf(page.items[0]!.subscriptions.sms.subscribed).toEqualTypeOf<number>();
  expectTypeOf(page.items[0]!.subscriptions.whatsapp.unsubscribed).toEqualTypeOf<number>();
});
declare const listedTopics: Effect.Success<ReturnType<typeof Topics.list.page>>;
expectTypeOf(listedTopics.items[0]!.subscriptions.email.subscribed).toEqualTypeOf<number>();
expectTypeOf(listedTopics.items[0]!.subscriptions.email.unsubscribed).toEqualTypeOf<number>();
expectTypeOf(listedTopics.items[0]!.subscriptions.sms.subscribed).toEqualTypeOf<number>();
expectTypeOf(listedTopics.items[0]!.subscriptions.whatsapp.unsubscribed).toEqualTypeOf<number>();

const phoneRecipient = { phone: "+14155552671" };
const emailContent = { subject: "Hi", text: "Hello" };

// @ts-expect-error email recipients cannot be phone identities.
void promiseClient.email.send({ ...emailContent, to: phoneRecipient });
// @ts-expect-error email cc recipients cannot be phone identities.
void promiseClient.email.send({ ...emailContent, to: "ada@example.com", cc: phoneRecipient });
// @ts-expect-error email bcc recipients cannot be phone identities.
void promiseClient.email.send({ ...emailContent, to: "ada@example.com", bcc: phoneRecipient });
// @ts-expect-error an email delivery cannot take phone identities.
void promiseClient.messages.send({ channel: "email", email: emailContent, to: phoneRecipient });
void promiseClient.messages.send({
  channel: "email",
  email: emailContent,
  to: "ada@example.com",
  // @ts-expect-error email cc recipients cannot be phone identities.
  cc: phoneRecipient,
});
void promiseClient.messages.send({
  channel: "email",
  email: emailContent,
  to: "ada@example.com",
  // @ts-expect-error email bcc recipients cannot be phone identities.
  bcc: phoneRecipient,
});
// @ts-expect-error email recipients cannot be phone identities.
const phoneEmailTo = Email.send({ ...emailContent, to: phoneRecipient });
void phoneEmailTo;
// @ts-expect-error email cc recipients cannot be phone identities.
const phoneEmailCc = Email.send({ ...emailContent, to: "ada@example.com", cc: phoneRecipient });
void phoneEmailCc;
// @ts-expect-error email bcc recipients cannot be phone identities.
const phoneEmailBcc = Email.send({ ...emailContent, to: "ada@example.com", bcc: phoneRecipient });
void phoneEmailBcc;
// @ts-expect-error an email delivery cannot take phone identities.
const phoneMessageTo = Messages.send({ channel: "email", email: emailContent, to: phoneRecipient });
void phoneMessageTo;
const phoneMessageCc = Messages.send({
  channel: "email",
  email: emailContent,
  to: "ada@example.com",
  // @ts-expect-error email cc recipients cannot be phone identities.
  cc: phoneRecipient,
});
void phoneMessageCc;
const phoneMessageBcc = Messages.send({
  channel: "email",
  email: emailContent,
  to: "ada@example.com",
  // @ts-expect-error email bcc recipients cannot be phone identities.
  bcc: phoneRecipient,
});
void phoneMessageBcc;

const orderedDelivery = Delivery.make(
  { channel: "whatsapp", expectedCategory: "utility" },
  { channel: "email", when: ["recipient-unreachable"] },
);
expectTypeOf(orderedDelivery[0].expectedCategory).toEqualTypeOf<"utility">();
expectTypeOf(orderedDelivery[1].when).toEqualTypeOf<readonly ["recipient-unreachable"]>();
const orderedInputs = {
  to: [{ contactId: "contact_7q2xk9mvt4znw8rh" }],
  templateFamilyId: "tfam_7q2xk9mvt4znw8rh",
  templateData: { orderNumber: "185" },
  delivery: orderedDelivery,
} as const;
const orderedSend = { ...orderedInputs, timeoutSeconds: 180 };
expectTypeOf(promiseClient.messages.send(orderedSend)).toEqualTypeOf<
  Promise<OrderedMessageReceipt>
>();
expectTypeOf<Effect.Success<ReturnType<typeof sendOrdered>>["status"]>().toEqualTypeOf<"pending">();
function sendOrdered() {
  return Messages.send(orderedSend);
}
void promiseClient.raw.messages.send(orderedSend);
void promiseClient.messages.send({
  channel: "whatsapp",
  to: phoneRecipient,
  whatsapp: { text: "Hi" },
});
void Messages.send({ channel: "sms", to: phoneRecipient, sms: { text: "Hi" } });

// @ts-expect-error An ordered send has no default deadline.
void promiseClient.messages.send(orderedInputs);
// @ts-expect-error Channel and delivery are mutually exclusive.
void Messages.send({ ...orderedSend, channel: "whatsapp" });
// @ts-expect-error Raw addresses cannot accompany an ordered policy.
void promiseClient.messages.send({ ...orderedSend, to: [{ phone: "+14155552671" }] });
void Messages.send({
  channel: "whatsapp",
  // @ts-expect-error WhatsApp sends accept only one recipient.
  to: [phoneRecipient, phoneRecipient],
  whatsapp: { text: "Hi" },
});
// @ts-expect-error Only WhatsApp followed by email is supported.
void Delivery.make({ channel: "email" }, { channel: "whatsapp", when: ["recipient-unreachable"] });
// @ts-expect-error A timeout cannot be a policy fallback reason.
void Delivery.make({ channel: "whatsapp" }, { channel: "email", when: ["timeout"] });
// @ts-expect-error The policy is immutable.
orderedDelivery[0].expectedCategory = "utility";

const orderedJourney = {
  trigger: { type: "contact.created" },
  rootNodeId: "send",
  nodes: {
    send: {
      type: "send",
      config: {
        templateFamilyId: orderedSend.templateFamilyId,
        delivery: orderedDelivery,
        timeoutSeconds: orderedSend.timeoutSeconds,
      },
      next: [
        { nodeId: "end", outcome: "delivered" },
        { nodeId: "end", outcome: "undelivered" },
        { nodeId: "end", outcome: "unconfirmed" },
      ],
    },
    end: { type: "exit", config: {}, next: [] },
  },
} satisfies JourneyDefinition;
void promiseClient.journeys.create({ name: "Order ready", definition: orderedJourney });
void Journeys.create({ name: "Order ready", definition: orderedJourney });

const payloadPromise = promiseClient.contacts.findOrCreate({
  lookup: { type: "email", value: "ada@example.com" },
});
const payloadEffect = Contacts.findOrCreate({
  lookup: { type: "email", value: "ada@example.com" },
});

void promiseClient.contacts.list.page({ cursor: "next", limit: 10 });
void promiseClient.contacts.list.page();
void promiseClient.email.listDomains.page();

void promiseClient.contacts.get({ id: "contact_123" });

void promiseClient.contacts.startImport({
  mode: "resume",
  jobId: "cimport_123",
  expectedGeneration: 1,
});
const resumedImportEffect = Contacts.startImport({
  mode: "resume",
  jobId: "cimport_123",
  expectedGeneration: 1,
});
void resumedImportEffect;
// @ts-expect-error a new import requires its input, preview hash, and retry key.
void promiseClient.contacts.startImport({ mode: "new" });
void promiseClient.contacts.startImport({
  // @ts-expect-error the transport body is not a wrapper in the public facade.
  body: { mode: "resume", jobId: "cimport_123", expectedGeneration: 1 },
});

void promiseClient.contacts.update({ id: "contact_123", name: "Ada" });

void promiseClient.contacts.getActivityTimeline.page({
  id: "contact_123",
  cursor: "next",
  limit: 10,
});

void promiseClient.organizations.get();
void promiseClient.organizations.inviteMember({ email: "ada@example.com", role: "mail_user" });
const membershipInvitationEffect = Organizations.inviteMember({
  email: "ada@example.com",
  role: "mail_user",
});
void membershipInvitationEffect;

void promiseClient.organizations.assignPersonalMailbox({
  userId: "user_7q2xk9mvt4znw8rh",
  mailboxAddress: "ada@example.com",
});
const personalAssignmentEffect = Organizations.assignPersonalMailbox({
  userId: "user_7q2xk9mvt4znw8rh",
  mailboxAddress: "ada@example.com",
});
void personalAssignmentEffect;
void promiseClient.organizations.listPersonalMailboxAssignments();
const personalAssignmentsEffect = Organizations.listPersonalMailboxAssignments();
void personalAssignmentsEffect;
void promiseClient.organizations.getPersonalMailboxAddressOptions();
const personalAddressOptionsEffect = Organizations.getPersonalMailboxAddressOptions();
void personalAddressOptionsEffect;
// @ts-expect-error assigning an address requires the target user.
const missingPersonalUser = Organizations.assignPersonalMailbox({
  mailboxAddress: "ada@example.com",
});
void missingPersonalUser;
// @ts-expect-error assigning a user requires a personal address.
void promiseClient.organizations.assignPersonalMailbox({ userId: "user_7q2xk9mvt4znw8rh" });

const promiseMedia = promiseClient.media.create({
  filename: "receipt.pdf",
  contentType: "application/pdf",
  sizeBytes: 1024,
  purpose: "attachment",
});
const effectMedia = Media.create({
  filename: "receipt.pdf",
  contentType: "application/pdf",
  sizeBytes: 1024,
  purpose: "attachment",
});

void payloadPromise.then((contact) => {
  void contact.contact.id;
  void contact.created;
  // @ts-expect-error ergonomic Promise methods return the value, not a result envelope
  void contact.data;
});

void promiseClient.contacts.list.page({ cursor: "next" }, { headers: { "x-org-slug": "acme" } });
// @ts-expect-error transport result switches are only available under `raw`
void promiseClient.contacts.list({ cursor: "next" }, { throwOnError: true });
// @ts-expect-error transport result switches are only available under `raw`
void promiseClient.contacts.list({ cursor: "next" }, { responseStyle: "fields" });
void promiseClient.raw.contacts.list({ cursor: "next" }, { throwOnError: true });

// Pagination remains a wire-string contract on the Effect modules.
const directEffects = [
  Analytics.getStats({ after: new Date("2026-10-01T00:00:00Z") }),
  Analytics.getChannelStats({ before: new Date("2026-10-01T00:00:00Z") }),
  Analytics.getTopContacts({ after: new Date("2026-10-01T00:00:00Z") }),
  Analytics.getHourlyDistribution({ before: new Date("2026-10-01T00:00:00Z") }),
  Analytics.getDeliveryMetrics({ after: new Date("2026-10-01T00:00:00Z") }),
  Contacts.list.page({ cursor: "next", limit: 10 }),
  Contacts.list.page(),
  Email.listDomains.page(),
  Contacts.get({ id: "contact_123" }),
  Contacts.update({ id: "contact_123", name: "Ada" }),
  Contacts.getActivityTimeline.page({ id: "contact_123", cursor: "next", limit: 10 }),
  Organizations.get(),
];

const emailSends = [
  promiseClient.messages.send({
    channel: "email",
    to: "ada@example.com",
    email: {
      subject: "Hello",
      text: "Hi",
      attachments: [
        {
          filename: "receipt.pdf",
          mediaId: "media_123",
          contentType: "application/pdf",
          size: 1024,
        },
      ],
    },
  }),
  Messages.send({
    channel: "email",
    to: "ada@example.com",
    email: {
      subject: "Hello",
      text: "Hi",
      attachments: [
        {
          filename: "receipt.pdf",
          mediaId: "media_123",
          contentType: "application/pdf",
          size: 1024,
        },
      ],
    },
  }),
];

const typedEffect: Effect.Effect<unknown, unknown, Client.Service> = payloadEffect;
const typedPromise: PromiseLike<unknown> = payloadPromise;
const typedMediaEffect: Effect.Effect<unknown, unknown, Client.Service> = effectMedia;
const typedMediaPromise: PromiseLike<unknown> = promiseMedia;
void typedEffect;
void typedPromise;
void typedMediaEffect;
void typedMediaPromise;
void directEffects;
void emailSends;

// @ts-expect-error lookup is explicit; multiple top-level lookup keys are not accepted
void promiseClient.contacts.findOrCreate({ email: "ada@example.com", externalId: "user_123" });
// @ts-expect-error only one lookup type can be selected
void promiseClient.contacts.findOrCreate({
  lookup: { type: ["email", "externalId"], value: "ada@example.com" },
});
// @ts-expect-error the lookup value is required
const invalidLookup = Contacts.findOrCreate({ lookup: { type: "email" } });
void invalidLookup;
// @ts-expect-error lookup selectors stay literal in the published Promise SDK
void promiseClient.contacts.findOrCreate({
  lookup: { type: "anything", value: "ada@example.com" },
});
const invalidSelector = Contacts.findOrCreate({
  // @ts-expect-error lookup selectors stay literal in the published Effect SDK
  lookup: { type: "anything", value: "ada@example.com" },
});
void invalidSelector;
void promiseClient.contacts.findOrCreate({
  lookup: { type: "email", value: "ada@example.com" },
  create: { externalId: "user_123", profile: { customFields: { plan: "creator" } } },
});
const externalIdContact = Contacts.findOrCreate({
  lookup: { type: "externalId", value: "user_123" },
  create: { identities: [{ type: "email", identifier: "ada@example.com" }] },
});

void externalIdContact;

void promiseClient.events.create({ contact: { email: "ada@example.com" }, name: "trial.started" });
const eventEffect = Events.create({ contact: { email: "ada@example.com" }, name: "trial.started" });
void promiseClient.events.batch({
  events: [{ contact: { externalId: "42" }, name: "trial.started" }],
});
void promiseClient.contacts.listEvents.page({
  id: "contact_7q2xk9mvt4znw8rh",
  cursor: "next",
  limit: 25,
});

// @ts-expect-error contact event selectors are mutually exclusive
void promiseClient.events.create({
  contact: { email: "ada@example.com", externalId: "42" },
  name: "trial.started",
});
// @ts-expect-error excluded selectors must be absent, not null
void promiseClient.events.create({
  contact: { email: "ada@example.com", externalId: null },
  name: "trial.started",
});
// @ts-expect-error at least one contact selector is required
const missingEventContact = Events.create({ contact: {}, name: "trial.started" });
const ambiguousEventContact = Events.create({
  // @ts-expect-error Effect contact event selectors are mutually exclusive
  contact: { email: "ada@example.com", externalId: "42" },
  name: "trial.started",
});
const nullEventContact = Events.create({
  // @ts-expect-error excluded Effect selectors must be absent, not null
  contact: { email: "ada@example.com", externalId: null },
  name: "trial.started",
});

void [eventEffect, missingEventContact, ambiguousEventContact, nullEventContact];

const journeyDefinition: JourneyDefinition = {
  trigger: { type: "contact.created" },
  rootNodeId: "done",
  nodes: { done: { type: "exit", config: {}, next: [] } },
};
void promiseClient.journeys.create({ name: "Welcome", definition: journeyDefinition });
void promiseClient.journeys.list.page({ status: "active", limit: 25 });
void promiseClient.journeys.replaceDraft({
  id: "jrny_7q2xk9mvt4znw8rh",
  revision: "rev",
  definition: journeyDefinition,
});
void promiseClient.journeys.publish({ id: "jrny_7q2xk9mvt4znw8rh", revision: "rev" });
void promiseClient.journeys.pause({ id: "jrny_7q2xk9mvt4znw8rh" });
void promiseClient.journeys.listRuns.page({ id: "jrny_7q2xk9mvt4znw8rh", status: "active" });
const journeyPublishEffect = Journeys.publish({ id: "jrny_7q2xk9mvt4znw8rh", revision: "rev" });

void journeyPublishEffect;

// Callers pass `undefined` for record entries (template data, metadata) and optional properties;
// the wire body omits them.
void promiseClient.campaigns.create({
  name: "Launch",
  channel: "email",
  content: {
    channel: "email",
    email: { subject: "Hello", templateData: { name: undefined, plan: "pro" } },
    metadata: { source: undefined },
  },
  audience: {
    topicId: "tpc_1234567890abcdef",
    contactIds: ["contact_123"],
    includeTags: undefined,
  },
  policy: undefined,
});

export const campaignCreateEffect = Campaigns.create({
  name: "Launch",
  channel: "email",
  content: {
    channel: "email",
    email: { subject: "Hello", templateData: { name: undefined, plan: "pro" } },
    metadata: { source: undefined },
  },
  audience: {
    topicId: "tpc_1234567890abcdef",
    contactIds: ["contact_123"],
    includeTags: undefined,
  },
  policy: undefined,
});

// A record a caller reads keeps its entries exact: upload headers feed `Request` and `Headers`.
declare const uploadInstruction: MediaUploadInstruction;
export const uploadHeaders: HeadersInit = uploadInstruction.headers;
export const exactHeaders: Record<string, string> = uploadInstruction.headers;

// A nonempty-array request field keeps its tuple rest: three items compile.
void promiseClient.events.batch({
  events: [
    { contact: { email: "a@example.com" }, name: "a" },
    { contact: { email: "b@example.com" }, name: "b" },
    { contact: { email: "c@example.com" }, name: "c", properties: { plan: undefined } },
  ],
});

// A value read from a split schema goes back into the matching request: the write variant accepts
// everything the read type holds.
declare const journey: Awaited<ReturnType<SamvaClient["journeys"]["get"]>>;
void promiseClient.journeys.create({ name: journey.name, definition: journey.draft });
void promiseClient.journeys.replaceDraft({
  id: journey.id,
  revision: "rev",
  definition: journey.draft,
});

declare const contact: Awaited<ReturnType<SamvaClient["contacts"]["get"]>>;
void promiseClient.contacts.update({
  id: contact.id,
  metadata: contact.metadata,
  profile: contact.profile,
});

// @ts-expect-error Numeric query values are numbers at the SDK boundary.
void promiseClient.contacts.list({ limit: "10" });
// @ts-expect-error Boolean query values are booleans at the SDK boundary.
void promiseClient.email.listSenders({ isActive: "true" });
// @ts-expect-error Numeric query values are numbers at the SDK boundary.
void Contacts.list({ limit: "10" });
// @ts-expect-error Boolean query values are booleans at the SDK boundary.
void Email.listSenders({ isActive: "true" });

void Email.rotateDomainDkim({ id: "dom_123" });
void Email.rotateDomainDkim({ id: "dom_123" }, { idempotencyKey: "rotation-1" });
// @ts-expect-error the only idempotency override is in the second options argument.
void Email.rotateDomainDkim({ id: "dom_123", idempotencyKey: "rotation-1" });
// @ts-expect-error wire header fields are not public operation inputs.
void Email.rotateDomainDkim({ id: "dom_123", "idempotency-key": "rotation-1" });
const oauthConfig: Client.Config = { authToken: "token", orgSlug: "acme" };
// @ts-expect-error API keys already select their organization.
const apiKeyOrgConfig: Client.Config = { apiKey: "samva_sk_test", orgSlug: "acme" };
void [oauthConfig, apiKeyOrgConfig];

void promiseClient.email.rotateDomainDkim(
  { id: "dom_123" },
  { idempotencyKey: "rotation-1", maxRetries: 0 },
);
// @ts-expect-error keys are only accepted in the options argument.
void promiseClient.email.rotateDomainDkim({ id: "dom_123", "idempotency-key": "rotation-1" });
// @ts-expect-error keys are only accepted in the options argument.
void promiseClient.templates.create({ name: "Hello", idempotencyKey: "template-1" });
// @ts-expect-error orgSlug pairs with authToken.
createClient({ apiKey: "key", orgSlug: "acme" });
