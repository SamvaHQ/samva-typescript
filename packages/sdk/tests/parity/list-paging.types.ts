/**
 * Compile-time contract for cursor lists on the Promise and Effect facades (#3593).
 *
 * `SamvaOperations` in `src/effect/generated-metadata.ts` marks the cursor-paged operations
 * (`paginated: true`). On both clients each of them is an object, not a function: `.page()` fetches
 * one envelope, and `.pages()` and `.items()` follow `nextCursor` to the end. Every other operation
 * stays a plain call. A list that moves to cursor paging therefore stops being callable, and every
 * existing `list()` call site fails to compile instead of silently reading only its first page.
 */
import {
  Accounts,
  Agents,
  Analytics,
  Answering,
  ApiKeys,
  Attachments,
  Brands,
  Calls,
  CampaignDrafts,
  Campaigns,
  ContactGroups,
  Contacts,
  Conversations,
  CustomFields,
  Email,
  Events,
  Feedback,
  IntegrationCatalog,
  Integrations,
  Journeys,
  Logs,
  Mailboxes,
  Media,
  Messages,
  Namespaces,
  NewsletterDomains,
  NewsletterIssues,
  Newsletters,
  Operations,
  Organizations,
  PhoneNumbers,
  Policies,
  ScheduledMessages,
  Subscriptions,
  TemplateRegistrations,
  TemplateShareLinks,
  TemplateSections,
  Templates,
  TopicForms,
  Topics,
  Webhooks,
  WhatsApp,
  WhatsAppFlows,
  WhatsAppSetupLinks,
  Whoami,
} from "../../src/effect";
import type { SamvaOperations } from "../../src/effect/generated-metadata";
import type { SamvaClient } from "../../src/promises";
import type { SDK_SERVICE_OPERATIONS } from "../../src/service-map";

// ─────────────────────────────────────────────────────────────────────────────
// Facade lookup: operation name → public Effect operation and Promise method
// ─────────────────────────────────────────────────────────────────────────────

type EffectModules = {
  readonly accounts: typeof Accounts;
  readonly agents: typeof Agents;
  readonly analytics: typeof Analytics;
  readonly answering: typeof Answering;
  readonly apiKeys: typeof ApiKeys;
  readonly attachments: typeof Attachments;
  readonly brands: typeof Brands;
  readonly calls: typeof Calls;
  readonly campaignDrafts: typeof CampaignDrafts;
  readonly campaigns: typeof Campaigns;
  readonly contactGroups: typeof ContactGroups;
  readonly contacts: typeof Contacts;
  readonly conversations: typeof Conversations;
  readonly customFields: typeof CustomFields;
  readonly email: typeof Email;
  readonly events: typeof Events;
  readonly feedback: typeof Feedback;
  readonly integrationCatalog: typeof IntegrationCatalog;
  readonly integrations: typeof Integrations;
  readonly journeys: typeof Journeys;
  readonly logs: typeof Logs;
  readonly mailboxes: typeof Mailboxes;
  readonly media: typeof Media;
  readonly messages: typeof Messages;
  readonly namespaces: typeof Namespaces;
  readonly newsletterDomains: typeof NewsletterDomains;
  readonly newsletterIssues: typeof NewsletterIssues;
  readonly newsletters: typeof Newsletters;
  readonly operations: typeof Operations;
  readonly organizations: typeof Organizations;
  readonly phoneNumbers: typeof PhoneNumbers;
  readonly policies: typeof Policies;
  readonly scheduledMessages: typeof ScheduledMessages;
  readonly subscriptions: typeof Subscriptions;
  readonly templateRegistrations: typeof TemplateRegistrations;
  readonly templateShareLinks: typeof TemplateShareLinks;
  readonly templateSections: typeof TemplateSections;
  readonly templates: typeof Templates;
  readonly topicForms: typeof TopicForms;
  readonly topics: typeof Topics;
  readonly webhooks: typeof Webhooks;
  readonly whatsapp: typeof WhatsApp;
  readonly whatsappFlows: typeof WhatsAppFlows;
  readonly whatsappSetupLinks: typeof WhatsAppSetupLinks;
  readonly whoami: typeof Whoami;
};

type Services = typeof SDK_SERVICE_OPERATIONS;
type Registry = typeof SamvaOperations;
type Operation = keyof Registry;

type PromiseServices = Omit<SamvaClient, "raw"> & {
  readonly newsletterIssues: SamvaClient["newsletters"]["issues"];
  readonly newsletterDomains: SamvaClient["newsletters"]["domains"];
};

/** Every facade method bound to `Name`, from one client's services. */
type FacadeMethods<Name extends Operation, Facade extends Record<keyof Services, object>> = {
  [Service in keyof Services]: {
    [Method in keyof Services[Service]]: Services[Service][Method] extends Name
      ? Method extends keyof Facade[Service]
        ? Facade[Service][Method]
        : `${Service & string}.${Method & string} is missing from the facade`
      : never;
  }[keyof Services[Service]];
}[keyof Services];

type Call = (...arguments_: ReadonlyArray<never>) => unknown;

/** Whether any member of `Value` exposes `Key`, checked per union member. */
type Exposes<Value, Key extends PropertyKey> = true extends (
  Value extends unknown ? (Key extends keyof Value ? true : false) : never
)
  ? true
  : false;

type IsPagedShape<Method> = [Method] extends [Call]
  ? false
  : [Method] extends [{ readonly page: Call; readonly pages: Call; readonly items: Call }]
    ? true
    : false;

type ShapeFailure<Name extends Operation, Client extends string, Method> = [Method] extends [never]
  ? `${Name} does not resolve to a ${Client} method`
  : Registry[Name]["paginated"] extends true
    ? IsPagedShape<Method> extends true
      ? never
      : `${Name} is cursor-paged, so its ${Client} method must be { page, pages, items }, not callable`
    : [Method] extends [Call]
      ? Exposes<Method, "page" | "pages" | "items"> extends true
        ? `${Name} is not paged but its ${Client} method carries paging helpers`
        : never
      : `${Name} is not paged, so its ${Client} method must stay callable`;

type ShapeFailures = {
  [Name in Operation]:
    | ShapeFailure<Name, "Effect", FacadeMethods<Name, EffectModules>>
    | ShapeFailure<Name, "Promise", FacadeMethods<Name, PromiseServices>>;
}[Operation];

type MustBeNever<Failures extends never> = Failures;
export type ListPagingGuard = MustBeNever<ShapeFailures>;

// The 0.55.0 topics change, written against the new contract: the old call no longer compiles.
declare const client: SamvaClient;

// @ts-expect-error a cursor list is not callable; use `.page()` for one page.
void client.topics.list();
// @ts-expect-error a cursor list is not callable; use `.page()` for one page.
void Topics.list();
// @ts-expect-error a cursor list is not callable; use `.page()` for one page.
void Topics.list({ namespaceId: "ns_7q2xk9mvt4znw8rh" });

void client.topics.list.page({ limit: 20 }, { maxRetries: 1 }).then((page) => page.nextCursor);
void client.topics.list.items({ namespaceId: "ns_7q2xk9mvt4znw8rh" });
void Topics.list.page({ limit: 20 }, { timeoutMs: 5_000 });
void Topics.list.items({ namespaceId: "ns_7q2xk9mvt4znw8rh" });

// Unpaged lists answer in one response and stay plain calls.
void client.brands.list();
void Brands.list();
