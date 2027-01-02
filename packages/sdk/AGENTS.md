# Samva SDK consumer guide

Use `createClient` from `samva` for Promise applications. Ergonomic methods return decoded values
and throw `SamvaApiError` subclasses; use `client.raw` only when request and response envelopes are
required.

Effect applications should import Pascal-cased domain modules from focused subpaths such as
`samva/effect/email` and provide `Client.layerFetch` from `samva/effect/client`. Install the optional
peer `effect` from the `^4.0.4` range this package's `peerDependencies` names when using those
entrypoints. Prerelease tags fall outside that range. Tagged API failures remain in the
Effect error channel and can be handled with `Effect.catchTag`. In Cloudflare Workers and Lambda,
import focused entrypoints rather than the `samva/effect` barrel, which loads every domain. In a
Worker, provide the client Layer per request with the request's abort signal; in Lambda or another
long-lived process, build it once in a module-scope `ManagedRuntime`.

Import error constructors from `samva/effect/errors` for `instanceof` or schema decoding; they are
the same constructors the operations use. This entry avoids domain modules, though native imports
still initialize shared schemas. Bundlers keep only the operations a program imports, with their
endpoints and the schemas those reach; the rest of each domain is discarded.

The Promise client parses successful JSON responses without checking the response type. Missing
fields and values of the wrong type pass through, as do non-JSON bodies such as HTML. Invalid
JSON throws `SamvaTransportError`.

The Effect client validates responses. If it cannot decode a response, the error names the
operation and up to five field paths, each with a missing key or the expected type. It omits
received values. An undecodable error body stays a `StatusCodeError` whose `cause` is the parse issue.

Type success fixtures against the response types `samva` exports, for example
`satisfies MessageReceipt`, so a bad fixture fails to compile.
The root error names are Promise error classes; type error
bodies as `Schema.Codec.Encoded<typeof FromAddressRequiredError>` from `samva/effect/errors`, or
build them with its constructors, so a newly required field fails to compile.

Treat exported request and response types as the API contract. Do not import package-internal files
or generated implementation paths; use only the subpaths declared in `package.json`.

Mailbox send operations return asynchronous action receipts. Interpret `state`, preserve `actionId`,
and read `mailboxes.getAction` (or `Mailboxes.getAction`) to follow progress. Narrow on action `type`
before reading send-specific `send` receipt and frozen `intent`. `queued` is not a sent confirmation;
`accepted` supplies `messageId` and `acceptedAt`, while `completed` records mailbox projection,
not recipient delivery. Each request attempt fails with `SamvaTimeoutError` after 30 000 ms; set
`timeoutMs` on the client (`createClient`, `Client.layerFetch`) or per call, and `null` disables
the bound. A retry after a timeout preserves the original idempotency key and body; a new key can
send another email. `uncertain` requires reconciliation. Only a permitted person can cancel before
acceptance or retry an eligible original action without extending its deadline. Approval is also
asynchronous. See https://samva.dev/docs/mailboxes/approvals for the receipt contract.

`email.send` takes `from` as `{ email, name? }`, never a string. Without `from` it falls back to the
template's `fromDefault`, then the organization default sender, then the only verified sender; a new
organization whose only sending identity is a hosted mailbox address has none, so the send fails with
`FromAddressRequiredError` (`422`, with `verifiedDomains` and `addresses`) and the example must pass `from`.
`mailboxes.sendMessage` takes plain address strings and sends from the mailbox's default email
endpoint; it has no `from` or template fields. For a shared mailbox, find the `available` entry in
`whoami.get()`'s `organization.hostedAddresses`. Pass its exact `address` as `endpoint.address`
to `mailboxes.create`. Wait for `sendingStatus` to be `ready` before sending. For more addresses
or a personal mailbox, verify your own domain and enable receiving.

A thread id is not a message id: `mailboxes.getThread` returns no messages, so read a thread's
`msg_` ids from `listThreadMessages.page({ id, threadId })` (or `getThreadContent.page`) and pass
an item's `id` as `messageId` to `reply`, `replyAll`, and `forward`. Replies appear in `inbox` and the thread remains in `sent`, so
`listThreads.page({ folder: "inbox", unread: true })` finds new replies.
To confirm a send landed, poll `getAction` until `state` is `completed`, `notSent`, or `uncertain`
within `executeUntil`, then read `action.send.messageId` and `action.send.threadId`.

A mailbox email endpoint's `sendingStatus` (`mailboxes.get`) reports the address's setup: `pending`,
`ready`, or `failed`. While the organization's email onboarding review is undecided, a send from a
`ready` address stays `queued`; read `email.getOnboardingReview()` for the cause.

Each SDK method is named for its API operation, so a REST `DELETE` is `remove` (`mailboxes.remove`,
`namespaces.remove`, `webhooks.remove`, `email.removeDomain`, `newsletters.domains.remove`). The
exceptions include `phoneNumbers.releasePhoneNumber`, `apiKeys.revoke`, `whatsappSetupLinks.revoke`, `campaigns.archive`,
`campaignDrafts.discard`, `templates.delete`, `templates.deleteProject`, and `templateShareLinks.delete`. The identity call is
`whoami.get()`. `apiKeys.create` and `apiKeys.rotate` return the secret in `key`; destructure it and
keep the response out of logs.

Email domain methods are flat on `client.email`: `addDomain`, `getDomainVerification`,
`advanceDomainVerification` (checks DNS now; repeat until `phase` is `ready`), `enableReceiving`
(takes `id` and optional `catchAll`, `endpointId`, `addresses`; the domain must be
verified), `getReceivingStatus`, and `removeDomain`. Only newsletter domains nest, under
`client.newsletters.domains`.

Create and publish a template from code with `templates.create({ name, slug })`, `openWorkspace`,
`patchWorkspace`, `checkWorkspace`, `saveWorkspace`, `publish`, and `renderPublication`; every
workspace call carries the workspace `revision` as `expectedRevision`, and Save also carries
`expectedHead`. See https://samva.dev/docs/sml/create-and-publish-from-code.

Use `client.policies` or `Policies` from `samva/effect/policies` to read, replace, or clear an
organization, mailbox, or API key's decision rules. A permitted person can write with an OAuth
session (`authToken` and `orgSlug`). A full-access, organization-wide API key owned by an
organization owner or admin can change another key's policy and can only tighten mailbox policy.
It can also change a hosted agent's definition policy and an integration tool's approval settings.
Each rule sets `decide` (a default) or `atLeast`
(a binding floor). Scope policy reads return a flat snapshot with `version`, initially `0` when
unset. Replacement requires the observed `ifVersion`; `deletePolicy({ kind, id, ifVersion })`
clears the configuration. Both return the next snapshot, and clear keeps the counter. On
`ConflictError` (`409`), reload and review before editing again; never automatically retry stale
full configuration with a newer version. Agent definitions carry their own `policy`.
Read an action with `mailboxes.getAction` or read its decision in `mailboxes.getNeedsYou` before
reviewing it. Both `approveAction` and `denyAction` require the observed decision's positive
`reviewRound`. A stale round returns `409`; refresh the action and review its new decision before
deciding again. Never default the round or silently substitute the latest value.
A `409` with code `conversation_answered` means someone on the team answered after the reply was
proposed. Have a person read the conversation, then pass its newest message as
`acknowledgedMessageId`. Never fill it in without that reading.
`mailboxes.approveAction({ id, actionId, reviewRound: action.decision.reviewRound, edits: { text } })`
approves replacement message text with that review identity. Needs you includes held tool calls
and reports `counts.heldActions`.

Use `client.topics` (Promise) or `Topics` from `samva/effect/topics` (Effect) for topic management
and per-channel subscription preferences. `setSubscriptions` writes explicit `subscribed` or
`unsubscribed` status; `checkSubscription` resolves effective status including topic defaults.
`subscriptions.subscribe` requires `topicId` and requests recipient confirmation; acceptance
does not create a confirmed contact or subscription. A topic campaign requires `audience.topicId`,
and email content accepts `topicId`.

Write an email campaign as a draft when a person will finish or check it. `campaignDrafts.create`
saves unfinished work and `problems` lists what is left. Replace, discard and prepare carry
`expectedRevision`. On a `stale_revision` conflict read the draft again and merge, never overwrite.
`campaignDrafts.prepare` returns the `campaignId` and sends nothing. Then call `campaigns.reviewRun`
and pass its `digest` to `campaigns.scheduleRun` as `reviewDigest`. On `review_changed`, review
again and show the new result before scheduling.

For a [service announcement](https://samva.dev/docs/channels/email/service-announcements),
check `campaigns.list.page({ revision, namespaceId })` before creating a draft. Use
`audience: { kind: "service", revision, recipients: [{ reference, email }] }` for required account
notices only. Check `audience.kind` before reading `audience.topicId`. Restricted keys need
`messages: "write"` and `announcements: "write"`. Creation fixes the list, content, sender, template
version and policy. It sends nothing.

Preview by `{ campaignId }` and estimate before scheduling. `campaigns.sendTest({ campaignId })`
emails the signed-in person. Only schedule a reviewed ID. Retry creation or scheduling unchanged
to recover the same campaign or run. Never retry a conflict with a new revision automatically.
It could send twice. `campaigns.excludeRecipients` permanently excludes an address before acceptance.

With `policy.pilotSize`, check `holdReason` for `pilot_review`. Review `campaigns.listRecipients.items`
by `reference`, including `status`, `duplicateOf` and `delivery`. Bounces and complaints can arrive
late. After approval, `campaigns.resumeRun({ id, runId, continuePilot: true })` sends the rest.
Cancelling ends that revision.

Each accepted email links to a contact without adding it to marketing. Read `contact` and
`contactId` as nullable. Recipient `name` names a new contact. Optional `externalId`, `profile` and
`metadata` need `contacts: "write"` and fill blanks only. Check `contactDetails` for a conflict or
lost write access. The notice still goes out in either case.

Use `client.newsletters`, `client.newsletters.issues`, and `client.newsletters.domains` (Effect:
`samva/effect/newsletters`, `samva/effect/newsletter-issues`, `samva/effect/newsletter-domains`)
for newsletters, custom archive domains, and Markdown issues. A newsletter's `topicId` names its
consent and campaign audience. After the first issue create, mutations carry `expectedRevision`;
Save also carries `expectedHead`. Keep mutation idempotency keys stable on retries. Campaigns
select saved content with `content.issue: { path, commit }` and `audience.topicId`. Web rendering
produces a preview, not a published page. `client.newsletters.domains.list.page({ id, cursor, limit })`
returns a hostname-ordered page with `items` and `nextCursor` (pass the cursor back unchanged);
use `domains.get` to recheck one domain's DNS and certificate status. See
https://samva.dev/docs/channels/email/newsletters.

Every idempotent operation generates one key per logical call and reuses it across built-in
retries. Override only through the second options argument, `{ idempotencyKey }`. Both clients
retry reads and contract-marked idempotent mutations, after a timeout too, and after a `429`,
`500`, `502`, `503` or `504` that carries no Samva error. A server's `Retry-After` sets the wait,
up to 60 seconds. Promise clients accept
`maxRetries` at client and call level. Storage puts of oversized inline attachments use
`uploadTimeoutMs` (default 300 000 ms) instead of `timeoutMs`. `contacts.startImport` retries only `mode: "new"`; a resume uses
a generation fence and must be followed by `getImportJob` after an ambiguous response.
A cursor list is not callable: `.page(params, options)` returns one envelope with `items` and
`nextCursor` (`topics.list.page()` holds 20 topics by default), `.items(params)` reads every item,
and `.pages(params)` yields every envelope; both are lazy async iterators in Promise clients and
`Stream`s in Effect. Lists without `nextCursor` stay plain calls that answer in one response, up
to any `limit` they take. `orgSlug` selects an organization when
paired with `authToken`.

Use `client.templateShareLinks` (Promise) or `TemplateShareLinks` from
`samva/effect/template-share-links` to create, update, get, rename, or delete a share link
for a `projectId`. Create accepts an optional `slug`; update exports the project's latest Save
at the same link. Rename changes the slug and breaks the old link. Delete removes the link;
existing guest copies remain independent. Get returns the link, canonicalPath, view/open counts and update time,
or `null` when the project has no share link.

Hosted agent modules import `defineAgent`, `defineTool`, and `AgentContext` from `samva/agent`;
offline evals import `defineEval`, `runAgent`, and `runEval` from `samva/agent/test`. These
entrypoints use the optional `effect` peer for tool input schemas. Register tools, Markdown skills,
events, and schedules explicitly in the entry module. `defineAgent` derives their manifest
descriptors; do not maintain a second tool list. `defineTool` decodes unknown input before calling
`execute`. Every tool declares `replay: "safe" | "unsafe"`; optional tool approval combines with
policy floors, and stricter requirements win. Keep each call's authority in its supplied `ctx`,
never in globals shared by a warm module. Event calls expose `eventId`, `eventType`, and
`attempt` in `ctx.capability.trigger`. SDK idempotent writes derive stable keys from the agent,
event, operation, and call ordinal; preserve write order across retries, or supply an explicit
`idempotencyKey`. Eval assertions reject `runEval` on failure.
