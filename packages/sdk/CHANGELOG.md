## samva@0.76.0

### See where each webhook attempt was sent

Each attempt in a webhook delivery now has a `destination`, the origin and path the request went to. It stays the same if you later change the endpoint's URL. It is `null` when nothing was sent and for older attempts. `samva webhooks logs` prints it as "sent to".

### Rule-based groups keep their own members

A group with `criteria` now adds and removes people as contacts change, usually within a minute. Each person who joins gets one `contact.joined_group` event. `membershipStatus` says where a group stands. An existing group stays `paused` when updating it would remove people, start a journey or change a scheduled campaign.

Campaigns wait for their groups. If that takes too long, the request returns `409` and you can retry it.

See [Contact groups](https://samva.dev/docs/developers/contact-groups).

### Breaking: a group that a rule uses can't be deleted

`contactGroups.remove` returns `409` while another group's `criteria` reads the group, whether it is hand-picked or rule-based. The message names the groups that use it. Change or delete those rules first, then delete the group. Without this, a rule such as "not in this group" would match everyone.

### Imports from any CSV file show up in import receipts

The dashboard now imports any CSV file and can add people without subscribing them. Those imports appear in the responses you already read:

- `preset` on an import job and in a contact's `importProvenance` can be `csv`.
- `counts.contactOnly` on an import job counts people added without a subscription.

`contacts.planImport` and `contacts.startImport` work as before.

See [Import a reader list](https://samva.dev/docs/channels/email/list-migration).

### Edit designed drafts without losing the design

**Breaking change.** When `bodyKind` is `designed`, replacing `html` or `text` via `mailboxes.updateDraft` requires `replaceBody: true` and `expectedRevision`. To keep the layout, use `mailboxes.getDraftDesign` and `mailboxes.updateDraftDesign`.

`mailboxes.applyDraftTemplate` copies a published template into an empty draft. Later publications leave the draft unchanged. `mailboxes.writeDraft` and `mailboxes.suggestDraftField` suggest a branded message or field text without saving.

Pass `sourceDraft` to `scheduledMessages.create` to track copies with `mailboxes.listDraftScheduledCopies`. A pending copy prevents a second send.

### Move an email to another template project

`templates.previewTransfer` or `samva templates transfer preview` shows what moving one email would do. `templates.transfer` moves it with its id, slug, versions and sends unchanged. If a move is interrupted, read it with `templates.getTransfer` and finish it with `templates.resumeTransfer`.

Upgrade before you move one: earlier versions do not know the new `ConflictError` codes.

### Send a newsletter issue to exactly the people you reviewed

The `digest` from `campaigns.reviewRun` now covers each person an issue would reach and their address. Pass it as `reviewDigest` and scheduling is refused with `review_changed` if anyone joined, left or changed address. A run that changes before a later start pauses for a new review.

After sending starts, nobody is added. Somebody whose address changed is skipped with the new reason `changed_since_review`. Other campaigns work as before.

### Archive a template project and keep it sending

`templates.archiveProject` or `samva templates projects archive` hides a project and refuses edits, publishing and deletion. Its templates keep sending the versions they use. `templates.restoreProject` opens it again. Preview the archive first to see what blocks it.

Templates now include `projectLifecycle`. Upgrade before you archive a project: earlier versions do not know the new `ConflictError` codes.

### Read a teammate's answer before approving a held reply

Approving a held reply with `mailboxes.approveAction` now returns `409` with the code `conversation_answered` when someone on your team has answered the conversation since the reply was proposed. Read the conversation, then pass its newest message as `acknowledgedMessageId`. In the CLI, add `--acknowledge` to `samva mailboxes actions approve`. Approvals where nobody has answered work as before.

### Breaking: rules decide who is in a rule-based group

`contactGroups.addMembers` and `contactGroups.removeMembers` return `400` for a `dynamic` or `smart` group, since its rule would undo the change. Change the contact or the group's `criteria`, or use a hand-picked group. Hand-picked groups stay editable, including one that another group's rule uses.

`contactGroups.create` and `contactGroups.update` return `400` for a rule with an unknown field, an operator that doesn't fit it, or a group that depends on itself.

## samva@0.75.0

### Follow a decision across conversations

Use a `decision` condition with `mailboxes.createFollowUp` to track a case across conversations. Samva’s AI reads only messages from the parties you name that identify the case. A decision or request for information triggers one alert with a link to the email. Receipts don’t trigger alerts. Tracking ends after 30 days unless you choose another date. The decision’s `outcome` remains in `history` after you close it.

### Duplicate a template and list its versions

`templates.duplicate` or `samva templates duplicate` copies the published template and its dependencies into a new unpublished project. To copy a draft, pass `expectedRevision`. If the draft has changed, you’ll get `409`.

Use `templates.listPublications` or `samva templates list-publications` to see what was published, newest first.

### Publish and save only what you reviewed

To avoid overwriting newer changes, pass `ifBrand` alongside `ifCurrentPublicationId` to `templates.publish`, `expected` to `brands.update`, and `expectedDefaultId` and `expectedDigest` to `brands.setDefault`. A mismatch returns `409`.

### Track replies to sent email

Use `mailboxes.createFollowUp` or `samva mailboxes follow-ups create` to set a private deadline. Samva keeps checking after you disconnect. Automatic replies don't count. A question asks for your attention. Pass `personalFollowUp` when sending, replying or scheduling a draft.

Use `samva mailboxes follow-ups list`, `get` or `update` to manage follow-ups. See who owes a reply and what Samva checked with `mailboxes.listWaiting` or `samva mailboxes waiting --on me` or `--on them`.

### Use your exact Samva address

**Breaking.** Upgrade before calling Effect’s `Whoami.get()` or reading mailboxes in the CLI.

`GET /v1/whoami` replaces `hostedMailDomain` and `hostedMailDomainSendable` with
`organization.hostedAddresses`. Create a shared mailbox with an `available` address. Send when it is
`sendable`. Your current address works until we move it. Mail isn't forwarded after that.

`samva dev --json` replaces `mailDomain` with `hostedAddress`.

`mailboxAddress` in the SDK and `--mailbox-address` in `samva org invite` are optional. The
response's `mailboxAddress` is `null` when omitted.

### Save a section and use it in other templates

Use `templateSections.create` or `samva template-sections create` to save a draft element with its components, styles and images. `templateSections.insert` copies it beside an element in another draft in the same namespace. Preview changes with `dryRun` or the CLI’s `--plan-only`. Map any missing fields the preview lists or replace them with text. If you lose the response, retry with the same idempotency key. An existing insertion returns `replayed: true` without adding a second copy.

Editing or deleting the original message leaves the saved section intact. Unstyled text inherits the destination’s styling. If Samva can’t preserve a required rule, it refuses the save and explains why.

### Add images with a workspace edit

`templates.patchWorkspace` takes `assets` beside `patches`, so text and the images it shows land in one revision. It only adds a file. To replace one, use `templates.putWorkspaceAsset`.

## samva@0.74.0

### Decide approval requests in the dashboard

**Breaking change.** Approval requests are decided in the Samva dashboard and are no longer part of the public API.

The SDK removes `approvalRequests`, `samva/effect/approval-requests` and the approval request types. The CLI removes the `samva approval-requests` commands. Delete any calls to them.

### Convert TSX templates to HTML and text

**Breaking change.** [Convert TSX projects](https://samva.dev/docs/sml/authoring-tsx) before rebuilding. Write `email.html`, `whatsapp.html` or `sms.txt`, then update each registered template’s `entryPath` and keep its ID.

Remove `--tsconfig` from CLI scripts. `samva templates build` now writes `schemaVersion: 5`.

In the SDK, read `publication.manifest.compiled?.version`. Older publications can omit it.

Emails can now [validate every field in the sender’s schema](https://samva.dev/docs/sml/variables#schema), set their language per delivery and take colors and borders from the sender.

### Find mailboxes by address and read threads in batches

`mailboxes.listIdentities` finds accessible mailboxes by address or alias. `mailboxes.batchGetThreads` reads up to 10 threads without marking messages read. Inaccessible threads return `notFound` individually.

Pass `includeCoverage` to `mailboxes.listOrganizationThreads` to see which mailboxes were searched or skipped. Folder counts now exclude Spam for API keys and connected agents.

### Preview and restore a newsletter issue

Use `newsletters.issues.versions` to find earlier saves and the versions used in sends, including cancelled runs. `version` reads the Markdown, `renderVersion` previews it with its original layout, and `restore` copies it back into the draft. Scheduled sends, other issues and shared styles stay unchanged. In the CLI, use `samva newsletters issues`.

### Write, test and review an email campaign before you send it

`campaignDrafts` saves an email campaign while you write it, and `prepare` turns it into a campaign without sending.

- `campaigns.preview` and `campaigns.sendTest` accept a draft.
- `campaigns.reviewRun` returns the message, sender and count. Pass its `digest` to `campaigns.scheduleRun` as `reviewDigest`, and nothing is scheduled if something it covers has changed.
- `campaigns.list` and `campaignDrafts.list` accept `search`.
- In the CLI, use `samva campaign-drafts`.

### Test a journey before you publish it

Run `samva journeys simulate` or `journeys.simulate` with sample contacts to see which branches they take and why. The simulation saves nothing and contacts nobody. Use `contact.subscribed` to start a welcome journey when someone confirms a signup for a particular topic. Without another topic on the step or template, those emails follow the signup topic.

## samva@0.73.1

### Check the page size before listing records

The SDK’s pagination descriptions now include the default page size and the maximum for each list.
You can keep using the same calls and cursors.

## samva@0.73.0

### Send a service announcement

**Breaking change.** Upgrade first. Effect SDK 0.72 and CLI 0.62 can fail to list campaigns once a service announcement exists.

Check `audience.kind !== "service"` before reading campaign `topicId` or approval review `topic`. In `listRecipients`, `contact` and `contactId` are nullable.

[Service announcements](https://samva.dev/docs/channels/email/service-announcements) reach a fixed list without topic membership. Opt-outs and blocks apply. Email can fill missing contact details.

`policy.pilotSize` (`--pilot-size`) limits the first send. `continuePilot: true` (`--continue-pilot`) releases the remainder. Check `delivery` for each `reference`.

## samva@0.72.0

### Read why a chat reply failed

A failed WhatsApp or SMS reply in a mailbox conversation now includes a `failureReason` you can show the sender. An email recipient leaves the thread's `undelivered` notice when a later message in the conversation reaches them.

### Organization updates no longer accept `isActive`

`organizations.update` and `PATCH /v1/organizations/current` reject `isActive`, which could lock an organization out with no way back. Delete the field from your update calls. To delete an organization, use the delete operation (`organizations.delete`). Organization responses still report `isActive`.

### Review replies, forwards and drafts before sending

In `approvalRequests.review`, check each `mailbox_message` item’s sender, recipients, subject,
body and attachments. Check `answeredAt` for replies since the request.

Pass `digest` as `reviewDigest` to `approvalRequests.approve`. Missing or stale digests return
`409 review_changed` and leave the request pending. `approvalRequests.approveAll` skips these sends.

In `approvalRequests.get`, approvers and requesting OAuth connections need access to every affected
mailbox to see mailbox results and errors. Call and send outcomes remain visible without access.

### Read a conversation newest first

Listing a conversation's messages now takes `order`: `desc` returns the newest first, and each next page reaches older messages. It also takes `channel`, to list one channel. Without `order`, messages still come oldest first. Pass a `nextCursor` back with the same `order`.

### A WhatsApp marketing stop no longer blocks replies

If you match consent `source` on `whatsapp_preferences` to find marketing stops, also match `whatsapp_marketing_preference`. These new stops refuse only marketing templates. `CANCEL`, `END`, and `QUIT` no longer opt anyone out of WhatsApp; `STOP`, `STOPALL`, and `UNSUBSCRIBE` still do. SMS and opt-outs already recorded are unchanged.

### Filter mailbox threads by subject, attachment and label name

Thread lists take `subject`, `hasAttachment` and `labelName`. `senders` and `recipient` still match a whole address exactly, and now match part of a name or address too, so `senders: ["acme.com"]` finds everyone at Acme.

### Agents run on named models

Paid plans choose an agent's model by name. New agents start on GPT-6.3 Astra, or `auto` when credits
fall short. Free runs on `auto`.

- **Breaking:** `definition.model` takes `auto` or an id from `agents.listModels`. `standard` and `max` are
  refused; saved `standard` agents read as `auto`.
- **Breaking:** `agents.continueOnStandard` is `agents.continueOnAuto`.
- **Breaking:** `modelFallback` is `{ from, since }`, set while Free runs a saved named model on `auto`.
- `agents.listModels` adds `default`, `recommended`, `offered` and `available`, and drops `alias`.

### Prevent conflicting draft edits

For conflict detection, pass the draft’s last known `revision` as `expectedRevision` to
`mailboxes.updateDraft` or use `--revision` with `samva mailboxes update-draft`. Stale revisions
return `409` without saving. Updates to drafts in the Outbox always return `409`. Cancel the send first.

Your organization’s rules take precedence. With the current revision, OAuth agents can edit drafts
or change senders without approval. They can also create mailbox labels, remove thread labels and
pause campaigns without approval.

### Webhooks keep verifying when Samva adds a value

A webhook with a new string value in a known field, such as a new `errorCode`, now verifies.
Previously it failed with `MalformedWebhookPayloadError`.

TypeScript now types these fields as the known values or any string. Code that needs only the known
values, such as a `Record` keyed by them or an exhaustive `switch` ending in `never`, stops
compiling: add a `default` branch. `data.channel` on `message.failed` stays limited to its listed
values.

### Match embedded pictures to their files

Mailbox message attachments now include `contentId` when available. Match it to a `cid:` URL in the same message. Files the body never uses return `isInline: false`.

### Add mailbox addresses while catch-all is off

`mailboxes.create`, `mailboxes.createEndpoint` and `organizations.assignPersonalMailbox` now work on
a verified domain with receiving on and catch-all off. The domain starts accepting that one address
and keeps every address it had. This also needs `domains:update`,
including for an address the domain accepts already.

### Retry a send that timed out

Send again with the same idempotency key when a request times out. If the first request stored the
message, you get that message back. If it ended without storing one, the retry sends it. While the
first may still be running, the retry returns `409` with `Retry-After`. Previously such a retry
could be refused for 24 hours.

Email that hits a brief failure before it is handed over is now tried again.

### Threads say which recipients an email did not reach

Mailbox threads now carry `undelivered` when an email the mailbox sent failed or bounced. It names each recipient that was missed, whether the email was handed over at all, and a `reason` to show the sender. Email that is waiting or being retried is not listed, and the field is absent when everything arrived.

### See why a personal mailbox's email was not sent

Mailbox send receipts now include an optional `review` field that shows the status of a personal email
stopped by Samva’s automatic check. `GET /v1/mailboxes/{id}/sending-status` reports whether the mailbox
and its organization can send email and lists stopped emails. Only the signed-in mailbox owner can ask
for a review in Samva Mail, and the review process for shared mailboxes, API sends and campaigns is
unchanged.

### Identify duplicate delivery reports

The `mailbox.message.received` event includes `duplicateBounce: true` when a report matches a recorded failure for the receiving mailbox. Use this field to skip a second alert.

### Campaigns wait at a new organization's sending limits

A campaign larger than a new organization's hourly or daily limit now waits and continues by itself
until everyone has been sent to. Previously the recipients over the limit were marked failed. While
it waits, the run is `paused` with `holdReason` set to `starting_limits` and `holdUntil` set to when
it resumes. `capacityWarning` says how long the audience will take when you schedule the run.

### Retry errors from in front of the API

Both clients retry a `429`, `500`, `502`, `503` or `504` that carries no Samva error, such as a
gateway's own page, on reads and idempotent writes. Previously the Promise client retried only the
`504` and the Effect client none.

A retry waits as long as `retryAfterSeconds` or `Retry-After` asks, up to 60 seconds. `isRetryable`
accepts these errors too, so your own policy built on it retries them.

### Domain removal waits for every mailbox address

Removing a sending domain now returns `409` while any mailbox has an address on it, including a
paused mailbox and extra addresses. Previously only active mailboxes were counted. Delete the
mailbox, or give it another address and remove the one on the domain, then remove the domain.

## samva@0.71.0

### See which conversations already have a reply waiting

Ask for reply evidence when you list threads across your mailboxes, and each one now carries
`pendingReply` when a reply is already waiting for approval, being sent or unconfirmed. A
conversation needs your reply when `replyEvidence.waitingOn` is `us` and `pendingReply` is absent.
Reply evidence now covers WhatsApp conversations as well as email.

`samva mailboxes all-threads --include-reply-evidence` prints the waiting reply under each
conversation.

### Read a campaign before approving its send

`approvalRequests.review` returns what a pending request's campaign sends would do now: sender,
message, start time and audience. Pass its `digest` as `reviewDigest` to `approvalRequests.approve`.
Approving a campaign send without the current digest now returns `409` with the code
`review_changed`, and the request stays pending. `approvalRequests.approveAll` leaves campaign sends
pending until each is reviewed.

## samva@0.70.1

### See why a signed webhook was rejected

`MalformedWebhookPayloadError.detail` now tells you whether the body contains invalid JSON, lacks an
event type, or doesn't match the event's schema. For a schema mismatch, it also names the event type.

### Verify webhooks with a smaller bundle

If you import only `verifyRequest` from `@samva/webhooks`, your minified bundle drops from about
86 KB to 41 KB (12 KB to 9 KB gzipped). Validation is unchanged, and you don't need to change
your code.

### Replies to threads you started arrive in the inbox

When someone replies to a thread you started with a send, the thread now moves from `sent` to
`inbox`, so listing `folder: "inbox"` with `unread: true` finds every new reply. The thread still
lists under `folder: "sent"`. In a personal mailbox, a reply also returns a thread you archived,
unless a filter archived it. Threads filed elsewhere stay put, and a thread answered before this
change moves on its next reply.

## samva@0.70.0

### See whether your hosted mail domain can send

`whoami.get()` returns `organization.hostedMailDomainSendable`. It is true once an address on
`hostedMailDomain` finishes setup, so you can send before adding your own domain. It is always false
for an API key confined to a namespace.

### Choose who answers calls and WhatsApp messages by hour

The new `answering` operations set weekly hours and pick who answers each number in open hours and
after hours. An agent can take messages on calls after hours, and WhatsApp messages can wait for a
person. `preview` returns who would answer at a given moment without calling or sending anything.
Assigning an agent to a number that has answering rules now returns `409` with the code
`answering_rules`.

### Read call history, missed calls and what needs a follow-up

List every call newest first with its contact, agent, summary and follow-up. Keep only calls that
still need someone, or only missed calls, and search names, numbers, requests and summaries. A call
where the caller asked to be called back, or left a message, shows what they asked for. Missed calls
include the ones no agent could take, with the reason.

### Check who answers a number

`whatsapp.getNumberAnswering` and `phoneNumbers.getPhoneNumberAnswering` return who answers a number
now, anything stopping them, and whether a real conversation or call has confirmed it. The CLI adds
`samva whatsapp numbers answering` and `samva phone-numbers answering`. Reading
either sends nothing and returns no customer details.

## samva@0.69.2

### Agent procedures and Google Drive files no longer return a flag error

Agent procedure operations, publishing with enabled procedures and adding Google Drive files no
longer list `FlagDisabledError`, and readiness no longer reports `procedures_unavailable`.

Callers still need permissions and namespace scope. Readiness blockers still stop publishing, and
procedures start only on supported channels. Drive files need an active administrator, an
organization-owned Google Drive connection and knowledge-file room in the plan.

### Find email and receipts across readable mailboxes

Run `samva mailboxes all-threads --query 'receipt'` to search every mailbox you can read, including
imported history.

## samva@0.69.1

### Choose a GPT-Live voice's action model and reasoning effort

Set `voice.actionModel` to choose which model runs actions while the agent speaks.
The default is `gpt-6.3-astra` at `low`. Only GPT-Live voices accept these settings.

- `model` accepts `gpt-6.3-astra`, `gpt-6.2-sol`, `gpt-6.1-terra` or `gpt-6-luna`.
- `effort` accepts `low`, `medium`, `high`, `xhigh` or `max`. Only `gpt-6.1-terra` and `gpt-6-luna` also accept `none`.

### Set a voice agent's greeting

Set `voice.greeting` to the exact words a GPT-Live voice such as `marin` says when answering a call.
The default greeting omits the business name. Other voices reject this setting when you save the draft.

## samva@0.69.0

### Call `.page()` for one page of a cursor list

**Breaking:** Cursor-paged lists are no longer callable in the Promise or Effect client.
`samva.topics.list()` becomes `samva.topics.list.page()` and `Topics.list()` becomes
`Topics.list.page()`, with the same arguments and response. Use `.items()` for every item and
`.pages()` for every page. An old call now fails to compile, so a first page can't pass for the
whole list. Unpaged lists, raw HTTP and the CLI are unchanged.

### Effect errors name the fields a response failed to decode

When a response does not match the SDK's schema, the Effect client's error now names the
operation and up to five failing field paths, each as a missing key or with the type expected.
The added text omits received values. An undecodable typed-error body still fails as a
`StatusCodeError`, now with the parse issue as its `cause`. A success body still fails as a
`SchemaError`.

### Change a saved email draft's sender

Switch a new email draft to another authorized sender with `mailboxes.changeDraftSender` or
`samva mailboxes change-draft-sender`. The draft keeps its ID and content when it moves.
Replies and forwards keep their original sender.

## samva@0.68.2

### Phone numbers are available to every organization

Searching, listing, reading and releasing phone numbers, and turning on voice for a number, no
longer list `FlagDisabledError`. Permissions, plan entitlements, capacity and verification still
apply. Buying a number for SMS can still return `403 FlagDisabledError` (`flag: "sms"`), because
SMS is available only to selected organizations.

### Complete WhatsApp Business app signup without a phone number ID

When WhatsApp returns `FINISH_WHATSAPP_BUSINESS_APP_ONBOARDING` without a phone number ID,
pass the login `code`, `wabaId` and `event` to `completeSignupSession`. Samva continues only if
it can verify exactly one number on the account. If the account has several numbers, supply
the selected `phoneNumberId`. The regular `FINISH` event still requires it.

### Conversation flows on agents

An agent's definition and module manifest now accept a `flow` with `version: 1` for steps like
checking availability, booking or taking a message. Samva rejects missing step references,
duplicate step IDs and reused actions. Published email and WhatsApp conversations and dashboard
tests follow the flow and use only its named actions. Agents without a flow keep every granted tool.

### Calls no longer return a flag error

AI calls are available to every organization. Call operations no longer list `FlagDisabledError`.
Per-number call settings still require phone numbers to be enabled.

### Two native speech voices for agents

Set an agent's `voice` to `fola` or `marin`. Each name identifies a fixed voice and model that
both hears and answers the caller. Both voices require `languageHints` of `["en"]`. Samva rejects
drafts that specify another language.

## samva@0.68.1

### Say why a test handed off

An agent test's hand-off decision now carries `reason`, the agent's own words for why it passed
the conversation to your team. Comparisons against expected decisions still ignore it.

## samva@0.68.0

### Display contact names

Journey runs, campaign recipients, contact connections and group members now include `label`
in contact summaries. Callers who can read contacts also get `address`. Show `label`, or the
address when `label` is `null` because the name repeats the address or external ID.
`listSubscriptions` includes the same `contact` summary for topic subscriptions. The CLI
displays contacts the same way.

### Search phone numbers by state

`searchAvailableNumbers` accepts `region`, a two-letter US state code such as `TX`, alongside
`areaCode` and `locality`. Specify the state to distinguish cities with the same name.
Results include the city in `locality` and state in `region` when the carrier provides them.

## samva@0.67.0

### Quote the message a reply draft answers

Mailbox email reply drafts accept `quoteOriginal: true` on create and update. Each send reads the
answered message again and appends it below your reply, naming only its sender and date, so a saved
or retried draft never quotes twice. Drafts report the quote as `quotedMessage`, and
`quoteOriginal: false` removes it. A message held back as unsafe cannot be quoted. Drafts without
`quoteOriginal` are unchanged.

### See who owes a reply and draft a follow-up

Use `includeReplyEvidence` on `listOrganizationThreads` or run
`samva mailboxes all-threads --include-reply-evidence`. For an unanswered email you sent, pass
`followUp` with the thread version and a request key to `createDraft`. Samva addresses the draft
to the original recipient. To send it, supply the reviewed `draftRevision` and an idempotency key.
If a reply arrives first, Samva blocks the send.

### Say whether you reported a message's warning as wrong

Mailbox email messages carry `warningReportedAsMistaken: true` when your latest report on the
message said its safety warning was mistaken and the message has gained no reason or level since
that report. A phishing report never sets it. It is your own: other readers of the same mailbox do
not see it, and neither do API keys or connected agents acting for you.

### List a conversation the mailbox replied in under Sent

`listThreads` with `folder=sent` now also returns any thread outside Trash and Spam that holds a
message the mailbox sent, such as a reply to an inbound conversation. The thread stays filed where
it is, so it still lists under `folder=inbox` too. Threads the mailbox started list under Sent as
before. Thread summaries carry `hasSentMessage`, `true` when the thread holds such a message.

### Keep direct transactional sends in a mailbox's Automated history

Set `mailboxHistory` on `updateDomainConfig` or `updateSender` to `full_history` or `on_reply` with
a shared mailbox's `mailboxId`, or to `off`. A sender can be `excluded`, and `templates.update` can
exclude a template; no send overrides either. A `POST /v1/messages` email send may pass its own
choice, or `null` to inherit. Nothing is recorded until you opt in. Read entries with
`listAutomatedSends` and `getAutomatedSend`. See
[Automated history](https://samva.dev/docs/mailboxes/automated-history).

## samva@0.66.0

###Send only the WhatsApp template you reviewed

For mailbox WhatsApp sends and replies, pass the reviewed `templateChannelVariantId` from the
template’s WhatsApp registration with `templateId`. If different content is approved before Samva
accepts the send, even while it awaits approval, Samva returns `409` `ConflictError`.
Omit `templateChannelVariantId` to use the currently approved content.

## samva@0.65.0

### Correlate Journey deliveries with your own records

`events.create` and batch accept an optional opaque `correlationRef` (1 to 128 characters, no
personal data). It never deduplicates events or affects enrollment. The run it starts reports
`trigger.correlationRef`, and that run's message webhooks, including `message.outcome`, carry
`data.journey` with `journeyId`, `runId`, `nodeId`, `triggerEventId`, `enrollmentKey` and the
reference from the first event. `samva events send` prints it.

### Open a WhatsApp Flow with data from a Journey event

Set `config.flowActionDataBinding` on an ordered Journey `send` step to load the first screen of a
navigate Flow from the entry event. Only WhatsApp receives that data. If the path is missing or
does not point to a JSON object, the step takes `undelivered` without sending either message.

### Read a WhatsApp signup's status by its session

Save `sessionId` before calling `completeSignupSession`, which returns `202` with that ID.
In the `getSignupSessionStatus` path, replace `signupId` with `sessionId`. If you lose the response,
check the status. Retrying completion returns `409`. If the status is `unconfirmed`, WhatsApp
hasn’t confirmed registration. Check the number before signing up again.

### Send shared template families from namespaces with ordered Journey steps

Ordered Journey `send` steps accept `topicName`, `tracking` and `identityBindings`. A namespace can use
a shared organization family. Each template receives only the template data it declares.
`message.outcome` for a Journey send includes `data.journey` with its run, step and enrollment key.

## samva@0.64.0

### Require a WhatsApp category for a journey step

Set `expectedCategory: "utility"` in a `send_whatsapp` step's `config` to keep a reminder from
sending if WhatsApp changes its category. You can set this independently of `pinnedRegistration`.
Omit the field to keep the existing behavior.

## samva@0.63.0

### Set a shared default sender on a new namespace right away

`setDefaultSender` saves a shared default for a new namespace while setup is pending and returns
`sendable: false`. Until setup completes, sends return the retryable `SenderNotReadyError` with
the wait in `retryAfterSeconds` and the `Retry-After` header. The result type gains `sendable`, and
`SenderNotReadyError` leaves the `setDefaultSender` error union.

## samva@0.62.0

### Answer one occurrence of a recurring invite

`rsvp` (`samva mailboxes rsvp`) accepts an optional `occurrence`. Pass the invite's value as
received. `null` answers the series, a date-time answers that changed occurrence, and omitting it
answers the message's `invite`. `listInvites` (`samva mailboxes invites`) lists the series and each
changed occurrence in the message separately.

### Keep the latest notice in Mail

Add `{"keepLatest": true}` to a live Mail filter to keep the newest matching notice from an
authenticated sender in your inbox. Older notices with the same normalized subject go to Done for
you in shared mailboxes or Archive in personal mailboxes. Preview shows example groups per mailbox.

`listThreadFilterApplications` reports whether the latest notice stayed in view and how many older
conversations moved. `getThread` reports `currentFiling` and links to the newer conversation when
accessible. **Not this one** restores a conversation while the filter still owns its filing.

### Mail filters forward

Set a Mail filter's `then` to `{"forward": "oncall@example.com"}` to forward new matches from its
mailbox as the filter owner, under their approval rules. Specify `mailboxId`, use the arrival
trigger, and allow one forward and up to 32 descriptions across `when` and `unless`. An organization
can enable up to 20 forwarding filters.

Only the owner, signed in to Samva or the Samva CLI, can enable forwarding by saving the filter or
calling `turnOnFilter` (`samva mailboxes filters turn-on`). Forwards saved by API keys, agents, or
imports stay off. A key gets `403` (`forward_consent_required`) if it tries to enable or widen a
forward. Keys can narrow forwarding, including with **Not this one**.

Automatic email is never forwarded. A filter can forward at most 50 emails per rolling 24 hours,
including forwards awaiting approval, which never expire. Its `forwarding` view shows
`consented`, `limit`, `occupied`, `held`, and `freesAt`.

Turning off or deleting a filter, changing its match conditions or destination, or choosing
**Not this one** withdraws pending forwards. Approving a withdrawn forward returns `409`
(`forward_withdrawn`). Approving with edits returns `409` (`forward_not_editable`).

`listThreadFilterApplications` (`samva mailboxes filters applications`) returns `forwards` with
`to`, `status` (`queued`, `held`, `sending`, `sent`, `failed`, `uncertain`, `not_forwarded`, or
`handled_elsewhere`), and any `reason`, `actionId`, and `at`.

### Meeting invites and RSVP

A mailbox message with a meeting invitation (iMIP) from an authenticated organizer carries an
`invite` with the time, organizer, guests, state (`current`, `updated`, or `cancelled`), and
`reply` address. `listInvites` (`samva mailboxes invites`) lists actionable upcoming invites
soonest first.

`rsvp` (`samva mailboxes rsvp`) accepts `accepted`, `tentative`, or `declined`. It sends the
organizer an iTIP REPLY under the usual approval rules and screening, and returns a send receipt.
The answer is recorded when accepted for sending and appears as `inviteAnswer` in the send snapshot.

## samva@0.61.0

### Unsubscribe answers pending while another request runs

`unsubscribeThread` (`samva mailboxes thread-unsubscribe`) runs one unsubscribe at a time for each
sender in a mailbox. A one-click or email request made while another request for the same sender is
in progress now returns `state: "pending"` instead of a 409 conflict, and contacts no one: a pending
one-click carries `status: null`, and a pending email carries no `actionId`. Read the thread's
`unsubscribed` flag, or repeat the request, to learn how the other attempt ended. A page link is
returned as before.

### Mail filter previews count certain matches

`previewFilter` (`samva mailboxes filters preview`) and the preview in `draftFilter` return
`matchCount`, the conversations the filter changes for certain, beside `candidateCount`, which
also holds the ones a description or a list ID still being read from older mail leaves undecided.

### Mail filters that leave less to read

A Mail filter takes two new parts. `unless` holds exceptions that keep matching mail in the inbox,
and a filter application records why it kept one. A filter acts on whole conversations, so mail it
kept, or whose exception went unanswered, keeps that filter off the rest of its conversation; in a
personal mailbox, kept mail arriving in a conversation the filter archived brings it back to the
inbox. The `bundle` action gathers filed mail under one name: `listBundles` (`samva mailboxes
filters bundles list`) counts what arrived since you last opened each bundle and returns a
`cursor`, `openBundle` (`samva mailboxes filters bundles open --cursor`) starts the count over for
what that listing counted, and the thread list takes a `bundle` filter. "Not this one" adds the sender to the filter's `unless`. A proposed filter
(`proposeFilter`) carries `unless` too, and accepting it keeps the exceptions; a proposal with a
field the rule does not take is refused.

**Breaking.** `correctFilterApplication` (`samva mailboxes filters correct --application-id`) takes the ID of the
application the reader was shown, which `listThreadFilterApplications` now returns, and leaves out
the sender of the email that application ran on. It answers with a correction receipt, the same
one on a retry. `undoFilterCorrection` (`samva mailboxes filters undo-correction`) takes a
correction back in one step, restoring the filter's earlier `unless` and conflicting when the
filter was edited since. It replaces `withdrawFilterCorrection` (`samva mailboxes filters
withdraw-correction`), and the receipt carries `previousUnless` in place of `previousWhen`.

### Mail filter previews count what the exception keeps

`previewFilter` (`samva mailboxes filters preview`), `previewSavedFilter` (`samva mailboxes filters
preview-edit`) and the preview in `draftFilter` return `exceptedCount`: the conversations the rule
may match that its own `unless` keeps for certain. An `unless` with a description, or on a list ID
still being read, is judged only for sampled conversations, so those stay among the candidates.
With an `unless`, `protectedCount` also counts a held conversation whose newest email meets it.

## samva@0.60.0

### Read WhatsApp's flow refusals from fields

**Breaking.** When WhatsApp refuses to create or publish a flow, `POST /v1/whatsapp/flows/{id}/registrations`
answers `422` with a `WhatsAppFlowRefusedError` instead of a `ValidationError`. Read `providerCode`
for WhatsApp's error code, such as `139000`, and `validationErrors` for its validator findings. The
message no longer ends with `(error <code>)`. The CLI prints the code on its own line.

### Withdraw a Mail filter correction

Use `withdrawFilterCorrection` (`samva mailboxes filters withdraw-correction`) with the
`correctedAt` returned by `correctFilterApplication` to undo a "Not this one" correction.
Mail removes it from `listFilterHealth` and stops using it to exclude filter suggestions.
To widen the filter again, pass the correction's `previousWhen` to `updateFilter`.

### Unsubscribe from a mailbox conversation

Use `mailboxes.unsubscribeThread` or `samva mailboxes thread-unsubscribe` to unsubscribe from a
sender. Samva uses verified one-click unsubscribe when available, asks for confirmation before
sending an unsubscribe email, or returns the sender's unsubscribe page. Thread details show
the available method and whether the mailbox has already unsubscribed.

## samva@0.59.0

### Manage WhatsApp accounts and numbers separately

**Breaking.** Refresh saved WhatsApp IDs. Read numbers (`wanum_…`) with
`listNumbers` and `getNumber`, and accounts (`waacct_…`) with `listAccounts` and `getAccount`.
`samva whatsapp numbers list` replaces `samva whatsapp status`;
`set-default` and `release` move under
`samva whatsapp numbers` and take a number ID. Journey and campaign senders take `numberId`, defaulting to the organization's number; flow and template registrations take
`accountId`. Webhooks carry `accountId` and `numberId` on `whatsapp.number.*`, add
`whatsapp.account.*`, and WhatsApp `message.failed` reports Samva failure codes.

### Mail filter suggestions, trials, and Gmail import

Agents and restricted keys propose filters with `proposeFilter`; members accept
(`acceptFilterSuggestion`) or dismiss (`dismissFilterSuggestion`) them.
An accepted filter runs as a trial that records `wouldApply` without changing mail.
`turnOnFilter` (`samva mailboxes filters turn-on`) makes it live, and `listFilterCatches`
(`samva mailboxes filters caught`) lists what it caught. `listFilterHealth` and
`correctFilterApplication` report and narrow filters. `previewGmailFilterImport` and
`importGmailFilters` (`samva mailboxes filters gmail`) bring filters over from a Gmail export.

### Connect WhatsApp numbers through signup sessions

**Breaking.** `connectBusinessAccount` is gone. Start signup with `createSignupSession`, finish it
with `completeSignupSession`, which answers `202` with a `signupId`, and poll
`getSignupSessionStatus` until the number connects or the signup fails with a recovery code.
Number operations are renamed: `updateNumber`, `releaseNumber`, `setDefaultNumber`,
`syncNumberStatus`, and `disconnectNumber` replace their business-account forms. Setup links
follow the same flow.

### Read the WhatsApp delivery list price from webhooks

**Breaking for saved payloads:** the webhook decoder requires `billingMode` whenever
`estimatedProviderCost` is present; add it to older fixtures or drop the estimate.

`billedAmount` on `message.delivered` is the USD list price of a delivery. It includes Samva's
sending-credit fee at the overage rate even when included credits cover the send, and Meta's fee in
`samva_pass_through` mode. In `pass_through` mode, Meta bills separately.

## samva@0.58.0

### Enquiry agents, team notes, and booking windows

Agents accept `setupJob: "enquiry"` (`samva agents create --setup-job enquiry`) for qualifying
enquiries and booking consultations. Mailbox actions can have kind `noteForTeam`, with the
note's text in `notePreview`, and agent guards include `bookingWindow`.

### Booking counts and explicit topic status

Mailbox activity stats now count bookings created, rescheduled, and cancelled, and return
`medianFirstReplySeconds`. Checking topic subscriptions returns `explicit`, `subscribedAt`, and
`unsubscribedAt` for each topic, so you can tell a contact who opted out from one who never
subscribed.

### Integration removal runs in the background

Breaking: `DELETE /v1/integrations/{id}` (`integrations.remove`, `samva integrations remove`)
now returns `202` with `status: "removing"` instead of `200` with `deleted: true`, and no longer
returns `409`. No agent or contact can use it from that moment; its contact accounts disconnect in the
background, then it is deleted. Until then it reads with status `removing`. Code that checked
`deleted` should check `status` instead.

## samva@0.57.1

### Draft and apply Mail filters

Use the TypeScript SDK's mailbox filter methods or `samva mailboxes filters` to draft
a rule from example conversations, preview what it matches, and save it. Apply a
saved filter to existing email, check the run's progress, or undo its changes. List a
conversation's filter applications to see what a reader's filters did to it.

## samva@0.57.0

### Remove the Shopify integration and post-delivery check-in recipe

**Breaking.** Remove calls to the Shopify integration, order lookups, and check-in recipe
operations, including the Shopify recipe commands under `samva journeys`. To enroll a journey
from your own integration, record a custom contact event and configure `event_property`
enrollment. Email and WhatsApp steps can still bind values from that event.

For new agents, replace `setupJob: "store"` or `--setup-job store` with `support` or `booking`.
Agent reads can still return `store` for existing agents.

## samva@0.56.10

### Correct the bundled agent guides

The `AGENTS.md` shipped in `@samva/cli` now names the real `samva whatsapp status` paging flags,
`--limit` and `--cursor`, and its `--json` page shape, `{items, nextCursor}`. The `AGENTS.md`
shipped in `samva` no longer carries Samva-internal code generation instructions.

## samva@0.56.9

### Clarify WhatsApp status fields in webhook schemas

The exported webhook schemas explain that `conversationId` is WhatsApp's conversation ID for status
events and that `isBillable` indicates whether the provider billed the message.

## samva@0.56.8

### Address email reply drafts automatically

Pass `inReplyToMessageId` to `mailboxes.createDraft` with your reply body. Samva fills omitted To
and Subject fields. Set `replyAll: true` to include the other original recipients, excluding the
mailbox's own addresses. Explicit headers take precedence.

## samva@0.56.7

### Load a mailbox thread in one request

Use `samva.mailboxes.getThreadReader({ id, threadId })` or
`samva mailboxes get-thread-reader <mailbox-id> <thread-id> --json` to read thread details,
message bodies, notes, and actions, including pending approvals. Each collection includes a
cursor when more entries are available.

## samva@0.56.6

### Retry shared senders while namespace setup completes

Setting a namespace default or sending from a shared email sender returns `SenderNotReadyError`
while the sender is being set up for that namespace. Wait for `retryAfterSeconds` before retrying.

## samva@0.56.5

### Recover template publishes after a timeout

`samva templates publish` and the TypeScript SDK retry interrupted publish requests with the same
idempotency key. If the first request succeeded, the retry returns its original publication receipt.

## samva@0.56.4

### Choose the sending WhatsApp number

Pass an E.164 `from` in a WhatsApp send or scheduled send to use a connected business number and
place the message in that number's namespace.

## samva@0.56.3

### Identify stale template workspace saves

A Save refused because the workspace revision moved returns a 409 with `code: "stale_revision"`. Workspace snapshots include `assetDigest`, which identifies the full set of draft assets.

## samva@0.56.2

### No missing sourcemap warnings

The published `samva` and `@samva/webhooks` files no longer point at sourcemaps the package doesn't include, so bundlers such as Vite stop logging a missing-file warning for each SDK module.

## samva@0.56.1

### Smaller focused Effect imports

Importing one operation from a focused Effect entrypoint such as `samva/effect/mailboxes` now
bundles only that operation, with its endpoint and the schemas it reaches, instead of every
operation in the domain. A Cloudflare Worker that imports `Mailboxes.list` bundles about 11 KB of
SDK code instead of 176 KB, and `Email.send` about 59 KB instead of 102 KB (minified, Effect
excluded), so the Worker parses and evaluates less at startup. The first call to an operation
prepares only that operation's client. Imports and types are unchanged.

## samva@0.56.0

### International phone number display

Phone number inventory, search results, and WhatsApp and SMS mailbox endpoints include an internationally formatted number for display alongside the E.164 value. The CLI shows formatted numbers in WhatsApp status and mailbox endpoint summaries. JSON responses carry both forms.

### Contact names on runs and connections

Journey runs, campaign recipients, and contact connections include a nullable `contact` summary alongside `contactId`. For a merged contact, the summary identifies the surviving contact. The CLI shows the contact name alongside the ID in journey run, campaign recipient, and contact connection output.

### Release a WhatsApp number to another organization

Use `samva whatsapp release` or the SDK's WhatsApp release operation to let another Samva organization claim a disconnected number. The recipient completes Embedded Signup for the same WhatsApp business account and phone number. The original organization keeps its message and template registration history.

### Track WhatsApp number setup

Subscribe to `whatsapp.number.updated` to learn when Samva verifies a number or setup needs attention. Samva retries setup after signup and after Meta reinstates a suspended business account. A deleted template's historical registration now includes `targetReleasedAt` once its name and language are free to submit again.

## samva@0.55.0

### Topic lists are paged

**Breaking:** `client.topics.list`, `Topics.list` and `GET /v1/topics` return one page of topics
(20 by default, up to 100 with `limit`) with a `nextCursor`, instead of every topic. The call
signature is unchanged, so code that reads `.items` from the result still compiles and sees only
the first page. To read every topic, iterate `client.topics.list.items({ namespaceId })` in the
Promise client or collect the `Topics.list.items({ namespaceId })` stream in Effect. Both pass
`nextCursor` back as `cursor` with the same filters until it is `null`. In the CLI,
`samva topics list` shows one page; use `samva topics list --all --jsonl` to stream every topic.
This change shipped in 0.55.0, though its note first appeared under 0.56.0.

Topic limits now apply per namespace: each namespace, and the organization level, can hold up to
200 topics, within an organization-wide ceiling of 20,000.

### Search and order phone numbers

Use `client.phoneNumbers` or `samva phone-numbers` to search for US phone numbers,
order one into your organization or namespace, and check its status before using it.
Both surfaces also list and release held numbers.
Move a number between namespaces with the `phoneNumber` resource type, or use `--phone-number`
with `samva namespaces assign` and `samva namespaces unassign`.

### Monthly billing for phone numbers

Phone number search returns Samva’s monthly price. An order requires a payment method
and starts billing when the number becomes active. Releasing the number removes it
from recurring usage. Use `organizations.getUsage` or `samva org usage` to see the
current held-number count.

## samva@0.54.0

### Edit sender names and Reply-To addresses

Update an email sender without re-verifying its address with `email.updateSender` or
`samva email senders update`. The sender’s Reply-To overrides the domain and organization
defaults. Template and request values take precedence.

### Read deliverability insights for a sending domain

Organizations with the Deliverability Insights add-on can read delivery, bounce, and complaint
rates by mailbox provider, plus Samva-tracked opens and clicks and recommendations for the
domain.

### Register email and WhatsApp templates in one project

`samva templates add` registers local entries using their declared channel. SDK callers can pass
`channel` to `templates.addEntry` when the source is still local. Samva checks the channel against
the project source when available and against the saved commit at publication.

### Document the API key name limit

The SDK documents the 32-character limit for API key names. When the API rejects a longer name, the validation error states the limit.

### Read estimated WhatsApp cost per delivery

Message delivery responses report the rate category alongside the amount and currency of the
WhatsApp estimate. WhatsApp send and delivery status webhooks carry
`data.estimatedProviderCost`, including zero-cost deliveries.

WhatsApp integrations should use `data.estimatedProviderCost` in place of `data.cost`.
SMS webhooks still expose `data.cost` when Telnyx reports it.

### Set tracking and a topic on a journey email step

Set `tracking.opens` or `tracking.clicks` in a `send_email` step to override the organization's
tracking defaults. Set `topicName` to use a named topic in the run's namespace for subscription
checks and unsubscribe links.

### Return to your app after Domain Connect

Pass `returnUrl` when you build an apply URL for a sending domain or a custom tracking domain. After the registrar returns, Samva handles the result and sends the browser back to your app with the outcome and domain IDs.

## samva@0.53.0

### Run WhatsApp Flows in a namespace

Use a namespace-scoped API key to create a Flow in your namespace's template project and register
it on your WhatsApp business account. Pass `flowJson` when recording a version, or run
`samva whatsapp flows publish <flow-id> --file ./flow.json`.

Pass `flowActionData` when sending a template with a navigate Flow button to supply data for its
first screen. Set `submissionHandler: "app"` when creating the Flow to receive completions without
a hosted-agent reply. WhatsApp `message.received` webhooks include `conversationId` and provide
`replyToMetadata` when Samva can match the reply to the original send.

### Use the entry event in journey steps and branches

Journey steps can read the event that enrolled a run. An email step's `eventBindings` maps
top-level template variables to event paths, such as `{ "reviewUrl": "order.reviewUrl" }`. A
WhatsApp step's `flowActionDataBinding` copies an object from the event into a navigate Flow
button's first screen. A branch condition of type `entry_event_property` compares a property of
the entry event with the existing journey comparisons, including `exists`.

A step fails when a bound path is missing, and the error names the variable and the event path.
The SDK types include the new fields.

## samva@0.52.0

### List snoozed threads by wake time

Pass `snoozed: true` with `order: "wake"` to the thread list calls, for one mailbox or across
your mailboxes, to get the threads due to wake soonest first. Threads that wake at the same time
come back in thread ID order, and `nextCursor` continues in the same order. Search results
(`q`) keep relevance order.

In the CLI, pass `--snoozed --order wake` to `samva mailboxes threads` or
`samva mailboxes all-threads`.

### Continue WhatsApp account, integration search, and integration tool lists with a cursor

**Breaking:** Read `items` from each response and pass `nextCursor` as `cursor` on the next
request. Stop when `nextCursor` is `null`.

- WhatsApp account lists replace `page` and the `pagination` object with cursors.
- Integration search and tool lists replace `offset`, `nextOffset`, and `total`. To continue
  the tool list on an integration, pass `toolPage.nextCursor` to `integrations.listTools`.
  If the inventory changes and the request returns 409, restart the list without a cursor.
- In the CLI, pass the printed cursor to `samva whatsapp status --cursor <cursor>`. With
  `--json`, read `items` and `nextCursor` from the result.

To read one tool descriptor in chunks, keep passing `nextOffset` as `offset` with the same
`revision` to `integrations.readTool`.

### Retry a send that is still in progress

The SDK and CLI tell you how long to wait when a keyed send is still in progress. The Promise SDK
exposes the delay in the error response's `Retry-After` header. Use the original idempotency key
and request body to get the original message after the send succeeds.

### See which recipient each timeline event belongs to

Each entry in a message's `statusTimeline` from `GET /v1/logs/{id}` carries `recipientId`, the
`recipients[].id` the event happened to. It is null for events the message records once, such as
its acceptance.

### Inspect message events and rejected sends

Use `samva logs` or the SDK's `logs` operations to search message events by time, status, channel,
sender, and attribution. Use `samva logs show` to look up a message, rejection, or request ID.
API errors include the request ID when available.

### Email and WhatsApp operations no longer return `FlagDisabledError`

You can remove `FlagDisabledError` handling for email and WhatsApp messages sent directly, on a
schedule, in a campaign, or from a mailbox. The error also leaves email campaign previews and
test sends, newsletter issue sends and signup confirmations, and WhatsApp business account, setup
link, template registration, and flow operations. SMS requests that require access to the staged
channel can still return this error.

### Journeys, newsletters, agents and integrations no longer return `FlagDisabledError`

These operations no longer list `FlagDisabledError` among their errors, so you can remove any
handling you added for them.

### Developer logs omit member identity for API keys

Message log responses omit `submission.user` for API-key callers. Use
`submission.credential` for send attribution. Member sessions and member-authorized OAuth tokens
can also read `submission.user`.

### Follow message logs from the CLI

If a script parses plain `samva logs` output, switch it to tab-separated fields or use
`--jsonl`. Piped timestamps use ISO 8601 UTC. The terminal shows local time with its offset
and accepts `--utc`.

Run `samva logs -f status:failed --jsonl` to print recent failures and follow new ones.
Follow mode reconnects automatically and can replay the last 72 hours of stream events.
Use `--since` to read older entries within your plan's log window.

Effect SDK users can stream message log events with `events` from `samva/effect/logs`.

## samva@0.51.0

### `FromAddressRequiredError` lists the addresses you can send from

**Breaking for code that constructs the error.** `FromAddressRequiredError` (`422`) carries a
required `addresses` field of type `string[]`. Choose an address from the list and retry
`email.send` with `from: { email: address }`.

### Responses no longer carry member emails

**Breaking.** Scheduled messages, campaigns, and campaign runs no longer return `actorEmail` or
`memberRole`, and an API key's `owner` no longer returns `email`. Read `createdBy`, the creating
member's user id, for attribution; for a schedule or campaign created with an API key it is the
key owner's user id. An API key's `owner` keeps `id` and `name`.

`samva api-keys get` shows the owner's name without an email address.

### Enable receiving with the domain id alone

**Breaking.** `email.enableReceiving` no longer takes `domain`: the `id` names the domain. Remove
`domain` from the call, or the request is rejected as an unexpected field:

```ts
await samva.email.enableReceiving({ id: domain.id, catchAll: true });
```

`samva email receiving enable <domain-id>` no longer takes `--domain`.

### API keys work as a Bearer token

REST accepts a `samva_sk_` API key in `Authorization: Bearer <key>` as well as `X-API-Key`. The
SDK keeps sending `X-API-Key`; nothing changes for SDK callers.

### See a domain that is being removed

Domain reads (`email.listDomains`, `email.getDomainById`, and `email.addDomain`'s response) carry
`deleting`. It is `true` once `email.removeDomain` is accepted: removal finishes in the background,
the domain sends nothing meanwhile, and once teardown completes the domain reads as not found.

When Samva answers with a server error that carries no error details, such as a gateway `503`, the
CLI says the service is temporarily unavailable and that the request may already have been
applied, instead of printing a decode failure.

### Requests time out after 30 seconds

**Breaking.** Every request attempt now fails after 30 000 ms by default. On the Promise client the
error is `SamvaTimeoutError`, a `SamvaTransportError` carrying `timeoutMs`; on the Effect client it
is the tagged `SamvaTimeoutError` from `samva/effect/errors`. A retry-safe call, such as
`email.send` with its idempotency key, retries after a timeout with the same key.

Set `timeoutMs` on the client (`createClient({ apiKey, timeoutMs })`, or `Client.layer` and
`Client.layerFetch` options) or per call (`{ timeoutMs }`); `null` turns the bound off. Uploading
an oversized inline attachment to storage has its own bound, `uploadTimeoutMs`, 300 000 ms by
default.

## samva@0.50.0

### Mail imports check plan storage before uploading

`mailboxes.createImportUpload` returns a `PaymentRequiredError` (402) when the import's archives
total more than about twice the organization's remaining mailbox storage. The error's message
names the storage the import needs and what is left.

`samva mailboxes import` registers every archive before uploading any bytes, so a storage refusal
appears before the upload starts. When a later archive in a tree is refused, the command discards
the import it started.

### Import mail archives over 5 GB

**Breaking for SDK callers.** Use the `archiveId` and `partSizeBytes` from `mailboxes.createImportUpload`
to request part URLs with `mailboxes.signImportUploadParts`. Upload each part and pass its ETag
to `mailboxes.completeImportUpload` before calling `mailboxes.startImport`.

`samva mailboxes import` uploads and retries parts automatically. Each archive can be up to
64 GiB, with a 256 GiB total per import.

### One `WhatsAppBusinessAccountId` type

Template registration fields now use the shared `WhatsAppBusinessAccountId` type. The duplicate
generated types `WhatsAppBusinessAccountId1`, `WhatsAppBusinessAccountId2`,
`WhatsAppBusinessAccountId_1` and `WhatsAppBusinessAccountId_2` are removed. Use
`WhatsAppBusinessAccountId` instead; the value is the same string.

## samva@0.49.0

### Prepare and test Shopify post-delivery check-ins

Read the recipe and its sample inputs, check connected resources, and save your setup to resume
later. Preview an exact publication, then run a test to the signed-in owner's verified email or
WhatsApp. Delivery details include skipped recipients and observed replies. WhatsApp template
submission also accepts an exact publication and business account for reviewed submissions.

### Require a passing malware scan for inbound email downloads

Downloading an inbound attachment or requesting email download URLs returns
`ResourceNotFoundError` (404) when the malware scan did not pass. The same
rule applies after moving a message out of Spam. You can still read attachment
metadata and request email details without download URLs.

### See what a check-in's message needs before you activate

Recipe readiness reports `publication.inputIssues` when a journey cannot supply an input the
selected email publication requires, and `samva journeys readiness` lists each issue with how to
fix it. Publishing a journey refuses that publication with the same issues.

Activate a reviewed check-in with `samva journeys recipe-setups activate` or the SDK's
`integrationCatalog.recipeSetupActivate` operation. Retrying with the same revision and selection
reuses the setup's published journey. Readiness returns the selected publication's input
parameters, including those of the pinned approved WhatsApp registration.

### Permanently delete mail from Trash

Use the SDK's `mailboxes.deleteThread` or `samva mailboxes threads delete` to permanently delete a
thread in Trash. To delete every thread currently in a mailbox's Trash, use `mailboxes.emptyTrash`
or `samva mailboxes trash empty`. Empty Trash returns the number selected for deletion.

Subscribe to `mailbox.thread.deleted` to receive deletion events for individual deletes, Empty Trash,
and automatic expiry after 30 days in Trash.

### Read and organize Spam

**Breaking:** Use `mailboxes.listThreads({ id, folder: "spam" })` or
`samva mailboxes threads MAILBOX_ID --folder spam` to find screened email. To mark a thread
Not spam, set its folder to `inbox` with `mailboxes.updateThread` or
`samva mailboxes thread-update MAILBOX_ID THREAD_ID --data '{"folder":"inbox"}'`.
The quarantine release operation and command have been removed.

For held malware metadata, replace `mailboxes.listQuarantine` with `mailboxes.listSpamHeld`
and `samva mailboxes quarantine list` with `samva mailboxes spam list`. Use
`mailboxes.discardSpamHeld` or `samva mailboxes spam discard` to discard held malware.
The grants for these operations are `spam.read` and `spam.discard`.

Replace the `mailbox.message.quarantined` subscription with `mailbox.message.spam`
for screening metadata. Replace handlers for `mailbox.message.released` with
`mailbox.message.received` handlers. That event also covers ordinary inbox arrivals.

Use `mailboxes.emptySpam` or `samva mailboxes spam empty` to permanently delete the
threads currently in Spam. Individual Spam threads support Delete forever and expire
after 30 days in Spam.

## samva@0.48.0

### Identify API keys created by Vercel

API key responses include an optional `source` field. For keys created by a Vercel installation,
it contains `vercel:<installationId>:<setupId>`. Rotating the key preserves its source.

### Keep agent state, start Workflows, and schedule runs

Agent modules can export `State` to keep data across calls and publishes. Use
`ctx.state.agent` for data shared across conversations and `ctx.state.conversation`
for data scoped to one conversation.

Register a named Workflow in `defineAgent` and start it with `ctx.workflows.start`.
Running Workflows keep the module version that started them. Add a handler to
`schedules` with a UTC cron expression to run it from the current published version
without a model turn.

Publish a module that uses state, Workflows or schedules with `samva agents publish`.

### Author email and WhatsApp templates from a brief

Pass `channel: "email"` or `channel: "whatsapp"` to template suggestions and creation from a
brief. Suggestions include `channel`; their `slug` can be null, so handle that before using it.

The CLI accepts `--channel email|whatsapp` on `templates suggest` and `templates from-brief`.
Create brands with `brands create <slug> --name <name>` and select the default with
`brands default <slug>`. Link independently published channel templates through
`templates families list`, `get`, `create`, `attach`, and `detach`. Detaching keeps the template.

Pass `variantOf` with an existing template's id to make its other-channel version in one call: the
new template is created in the source's namespace, mounts a snapshot of the source's current draft
for the template assistant (with a `variant-source.json` naming the source, its entry and revision),
and joins the source's family. Retrying with the same idempotency key finishes the same version; the
key refuses a different source.

Template families now carry `namespaceId`. `createFamily` accepts one, a family from a template
takes that template's, and a member must share its family's namespace. Namespace-scoped keys can
use every family endpoint within their own namespace.

Template registrations include `templateChannelVariantId`, the exact content a registration last
submitted. Pin a journey step or scheduled send with it and the registration `id`.

### Resume conversations after a contact connects

Agents can subscribe to `contact.connection_completed`. A completed per-contact OAuth connection
records the event atomically with activation and wakes only the conversation and agent that
requested it. In managed local development, integration calls can reach the local Samva MCP server, with OAuth,
credential-handle validation, and tool policy checks still applied.

## samva@0.47.0

### Write agents as code and publish them as immutable versions

Define a hosted agent in TypeScript with `defineAgent` and `defineTool` from `samva/agent`. An
entry module registers its instructions, Markdown skills and tools by name. A tool declares an
Effect schema for its input, whether a repeated call is safe (`replay: "safe" | "unsafe"`), and an
optional `approval` floor that combines with your decision rules; the stricter requirement wins.
Each call receives its own `ctx` for mailbox reads and replies in the current conversation,
integration calls and memory. Test a project offline with `defineEval`, `runAgent` and `runEval` from `samva/agent/test`, which run a tool
against a fake `ctx` and keep input validation. In a fake conversation context, set
`ctx.capability.trigger.target` to `{ mailboxId, threadId, messageId }`, or `null` when there is no
mailbox target.

Publish a module with `client.agents.publishVersion` or `POST /v1/agents/{id}/versions`, passing the
draft `revision` and a bundle of one ES module plus its manifest. Samva stores the source by its
SHA-256 digest without running it, and each publish creates the next immutable version. Publishing
identical code returns `published: false`, and a stale `revision` returns 409. Reading a version now
returns its `bundle` (digest, size, manifest) and `authoring` (`builder` or `code`). The existing
`publish` endpoint remains available for dashboard-generated modules.

The CLI adds project commands and extends publication:

- `samva agents init <dir> --name "<name>"` scaffolds a project with an entry file.
- `samva agents build <dir>` bundles it into one module.
- `samva agents info <dir>` lists what the entry registers and reports problems with coded
  diagnostics, without writing a bundle.
- `samva agents publish <agentId> --dir <dir>` publishes the project as the next version.

Saving a change to an agent's settings in the dashboard rebuilds the draft's module from those
settings, so a dashboard publish replaces code in the draft. Versions you already published keep
their code.

### Merge duplicate contacts

Merge two contacts with `client.contacts.merge({ id, from })` or
`samva contacts merge <id> --from <contact-id>`. The kept contact receives their identities,
subscriptions, and activity. Absorbed IDs continue to resolve to the kept contact, and responses
include `mergedInto` when an absorbed ID was requested.

Hosted agents merge through a verified connection with
`client.contacts.mergeByConnection({ id, connection })` and their current signed admission.
The separate operation derives the other contact from the connection's verified email.

### Run Shopify journeys independently for each order

Use `enrollment: { type: "shopify_order", shop: "your-store.myshopify.com" }` in a journey
definition to give each order its own run and saved event inputs. Waits, goals and event branches
match that order. A `shopify.refund_created` goal stops the same order's check-in, including when
the refund precedes enrollment. Journeys without `enrollment` retain contact-scoped behavior.

WhatsApp steps can fill template parameters from the saved trigger event:

```json
{
  "template": "order-check-in",
  "eventBindings": { "order_number": "order.name" }
}
```

Email steps can pin a `publicationId`. WhatsApp steps can pin
`pinnedRegistration: { registrationId, templateChannelVariantId }` with an explicit
`businessAccountId`. Republishing does not replace pinned content; approval, consent and suppression
still apply when sending.

Shopify customers with only a customer phone can receive eligible WhatsApp sends. Shared-phone
conflicts do not merge contacts, and email subscription does not grant WhatsApp marketing consent.
The CLI accepts these fields in `samva journeys create` and `samva journeys draft` definitions, including
offline `--dry-run` validation.

### Handle mailbox and contact events in agent modules

**Breaking:** Replace `defineExtension` and the `samva/mailbox`, `samva/mailbox/test`, and
`samva/mailbox/webhook` authoring exports with `defineAgent` from `samva/agent` and its `events`
handlers. The `extensions` and `extensionInstallations` SDK services and their REST endpoints are
removed. Use ordinary webhooks for code you run on your own server.

Replace `samva extensions` commands with the agent project commands: scaffold with
`samva agents init`, inspect with `samva agents info`, build with `samva agents build`, and publish
with `samva agents publish <agentId> --dir <project>`. Select the mailbox endpoints the agent
should handle. Previously published extensions are retained without running and are not converted
automatically; publish their handlers as agent modules.

Register mailbox event names or custom contact event names under `events`. Each handler receives
`{ id, type, timestamp, data }` and a fresh `ctx` with its event id and attempt. Failed handlers
retry with the same event id; make external effects safe to repeat. Mailbox reads and replies stay
scoped to the event and follow your decision rules. An explicit `mailbox.message.received` handler
handles that message without also starting an automatic model reply; conversation history remains.

For offline tests, use `runAgent` and `createTestClient` from `samva/agent/test` with a supplied
fake context instead of `runExtension` and `mailboxEvent`.

## samva@0.46.1

### Resolve SDK types in Node ESM projects

`samva` declarations resolve under TypeScript's `node16` and `nodenext` module-resolution
settings, including type-only imports. Bundler resolution continues to work.

### Keep focused Effect imports small

Focused `samva/effect/<domain>` imports retain metadata for the operations they expose,
reducing the JavaScript included in consumer bundles.

## samva@0.46.0

### Manage integrations and contact connections from the SDK

The SDK adds the `accounts`, `integrations`, and `integrationCatalog` Promise namespaces and
matching Effect modules. Owners can list contacts' connections with
`accounts.listContactConnections()` and revoke one with `accounts.remove({ accountId })`.
Agent integration grants accept `subject: "contact"`, so a hosted agent can request authorization
and act through each contact's own OAuth account.

### Approve OAuth actions before they run

`approvalRequests.create` asks an owner to approve a batch of tool calls, and
`approvalRequests.get` reads the outcome. Owners approve or reject in the dashboard, signed in as
themselves. The Effect SDK exports `ApprovalRequests` from `samva/effect` and
`samva/effect/approval-requests`.

Over hosted MCP, an OAuth call that needs an owner's decision returns an approval link instead of
running. Reads and ordinary edits run directly. Approved calls keep the original connection's
permissions. Rejected and expired requests never run, and an interrupted run is never retried
automatically.

Tools that return credentials use the dashboard or direct API; approval requests refuse them before
creating resources.

### Agents follow up on contact events

Agent definitions accept `eventTriggers` for contact events that start a turn on an existing
conversation, and `followUpTemplate` for an approved WhatsApp template to send outside the service
window. Configure both through the SDK or the CLI's `agents draft` JSON definition, then publish
the agent. Inside the window, the agent replies in its own words.

### Create and manage template share links

Use `client.templateShareLinks` to create, update, get, rename, or delete a share link for a
`projectId`. Effect applications import `TemplateShareLinks` from
`samva/effect/template-share-links`.

Create accepts an optional slug, defaulting to the slugified project name. Owner responses include
the canonical URL and `canonicalPath`: `/t/<slug>`, or `/for/<slug>` for the platform organization.
Update exports the latest Save at the same link. Get includes view/open counts and update time.
Rename breaks the old link. Delete disables the link while keeping copies people already opened.

Copy every exported email into the current organization with
`client.templates.create({ shareLinkSlug })`. The response includes `projectId`, and repeated
opens reuse the organization's copy. An unavailable share link returns `ShareLinkUnavailable`
(410).

## samva@0.45.1

### Analytics reports failed email per day and sends by weekday

`analytics.getStats` adds `emailFailed` to each volume bucket: the bucket's emails that bounced or
failed, a subset of `email`. `analytics.getHourlyDistribution` adds `weekdays` to each hour: its
`count` split by organization-local weekday, seven entries starting Monday.

## samva@0.45.0

### Manage WhatsApp accounts, flows, setup links, and template registrations

Use `client.whatsapp`, `client.whatsappFlows`, `client.whatsappSetupLinks`, and
`client.templateRegistrations` to manage WhatsApp through the Promise SDK. Effect applications
can import `samva/effect/whatsapp`, `samva/effect/whatsapp-flows`,
`samva/effect/whatsapp-setup-links`, and `samva/effect/template-registrations`.

The public OpenAPI document includes these management operations. The organization's WhatsApp
access still applies to every request.

Effect schemas protect embedded-signup codes, private media URLs, setup-link URLs, and flow signing
secrets with `Redacted`. Pass `Redacted.make(code)` when connecting an account through Effect; the
Promise client and HTTP wire keep plain strings. Recovery helpers honor credential retryability
and WhatsApp channel error reasons. The public OpenAPI document includes their per-instance
recovery rules.

## samva@0.44.0

### The API checks sender names, subjects, email addresses, and template paths

The Effect SDK no longer checks these values before sending: control characters in sender names
and subjects, email address shape, and issue, entry, and workspace paths. The API still rejects
invalid values with the same messages, as a 422 response. The published OpenAPI document no longer
carries these patterns, so clients whose regex engines reject Unicode property escapes (Python,
Go) can compile every schema. Template slugs keep their kebab-case pattern; the 100-character limit
is checked by the API.

### Start a template from a brief

`client.templates.suggestStarters({ brief })` returns the three gallery designs a new email for
that brief starts from, best first, each with its `galleryTemplateId`, and says whether the gallery
recreates a company email the brief names. `client.templates.createFromBrief({ brief })` creates the
template project from the first of them (or the `galleryTemplateId` you pass) and returns the
template, the design it started from, the other suggestions, and the brief to send the template
assistant. The Effect SDK has the same calls as `Templates.suggestStarters` and
`Templates.createFromBrief`.

### Senders report whether a send from them would be accepted

`EmailSender` gains `sendable`: true only when the sender is verified and active and your
organization owns a verified sending identity for the address or its domain, the same check every
send runs. A verified sender whose domain is no longer verified in your organization reads
`sendable: false`, and `setDefaultSender` refuses it.

### Check the disposition on received webhooks

**Breaking:** `message.received` requires `disposition` and `reason`. Update webhook fixtures and payload types; `@samva/webhooks` validates both fields. Delivered messages have a null reason. Email held for a missing receipt verdict uses `verdict_missing`, which is also a mailbox quarantine reason in the Promise and Effect SDKs.

The organization event reports the disposition at commit time. Mailbox content screening can hold the message later; use mailbox events and the quarantine API to follow those holds.

## samva@0.43.3

### Read your hosted mailbox domain

`client.whoami.get()` and `Whoami.get()` return `organization.hostedMailDomain`, the domain to use
when creating a hosted mailbox. It can differ from the organization slug. A mailbox address refused
because its domain is not configured now names a corrected address on the hosted domain.

## samva@0.43.2

### Held actions say who can always allow them

A mailbox action and a Needs you held action carry `alwaysAllow`: who may approve the held action
with Always allow (`owner`, `admin`, or `approver`) and whether you may. It is `null` for an action
that is not held, a hand-off, and a reply held for integration data. Read it before offering
`always: true` on approve: an agent's integration tool call lets that tool run without approval
for every agent, which only the organization owner may do.

## samva@0.43.1

### Decisions can name an integration scope

A mailbox action's decision can list `integration` among its `scopes`, and a rule reference can
point at it. Add an `integration` case wherever you switch over a scope's `kind`. Upgrade
`@samva/webhooks` with the SDK: earlier versions reject a mailbox action event whose decision
carries the new kind.

An agent's integration tool call that changes something now waits for a person unless the
organization owner let that tool run without approval on that integration. The decision then names
the integration's scope and its rule.

### Refuse campaigns without namespace sending setup

Campaign scheduling returns `ValidationError` when the sending namespace has no sending setup.
Share the sender domain with namespaces or use a sender owned by that namespace before retrying.
Direct sends return the same refusal, and campaign recipients record it as a failure immediately.
Setup that is still in progress remains a retryable `ConflictError`.

Sending setup that has stopped after failure returns terminal `ValidationError` with a restart or
reconciliation remedy. A failed setup attempt that is still retrying stays retryable.
A reply mailbox's namespace does not select the campaign's sending setup.

## samva@0.43.0

### Hand-off actions carry the agent's reason

Non-send mailbox actions include `handoff`, which holds `reason` for a `handoff` action: why the
agent handed the conversation to people. It is `null` for every other non-send action; send and
reply actions do not have the field.

### Give Customers a Hosted Namespace Portal

Create, list, and revoke customer portal links with `namespaces.createPortalLink`,
`namespaces.listPortalLinks`, and `namespaces.revokePortalLink`, or
`samva namespaces portal-links create|list|revoke`. Organization-wide callers can give a customer
access to domain setup, senders, activity, suppressions, usage, and mailbox names and addresses
without creating a Samva account. Links expire and can be revoked; access remains bounded by the
creator's current grants. The returned URL contains a credential and is shown only when created.

### Restrict Teammates to One Namespace

Invite a teammate with `organizations.inviteMember` or `samva org invite --namespace` to confine
their dashboard, Mail, API keys, and OAuth connections to one namespace. Provide their personal
mailbox address with `mailboxAddress` or `--mailbox-address`; add a usable domain to the namespace
or share an organization domain before inviting its staff.

Restricted members cannot access organization-wide administration. Their role and mailbox grants
continue to control the operations they can perform within the namespace.

### Typed conflict and rate-limit errors when removing a domain

`email.removeDomain` declares its `409` conflict and `429` rate-limit responses, so both are typed
errors in the promise and Effect clients.

## samva@0.42.0

### Share a sending domain across namespaces

Organization-level email domains accept `shared` on create, update, and list requests. Senders
inherit domain sharing. Namespace credentials can read and send from shared domains while using
their own sending health and suppressions; changes require organization authority.

**Breaking:** `email.setDefaultSender` takes a request body; raw HTTP callers send `{}` for the sender's own
scope or `{ "namespaceId": "ns_..." }` for a namespace override.

Choose a shared sender as a namespace default with `email.setDefaultSender`. Replace namespace
defaults before unsharing a domain. The CLI domain commands accept `--shared`, and MCP domain
tools accept `shared`.

## samva@0.41.0

### Manage suppressions within a namespace

Email suppression entries include `namespaceId`. Namespace suppressions apply only within that
namespace; organization-level suppressions (`namespaceId: null`) protect every namespace.
`email.listSuppressions` and `email.countSuppressions` accept `namespaceId` to select exactly one
namespace. Organization credentials read all scopes without a filter; namespace credentials list,
count, and remove only their own entries. Imported restrictions follow the contact's namespace.

Use `samva suppressions list` with optional `--namespace`, `--type`, `--status`, and `--search`
filters. Review an entry before removing it with `samva suppressions remove <id> --yes`; use
`--dry-run` to preview removal. Removing one entry leaves other applicable suppressions intact.

### Namespace-scoped OAuth connections

**Breaking:** upload staged attachments again with the namespace credential before completing or
sending them. Namespace credentials no longer reach uploads without recorded namespace ownership.

Choose an optional namespace after the organization when connecting an OAuth or MCP client. The
connection and its refreshed tokens remain confined to that namespace. Existing organization-wide
connections keep their scope.

### Mailbox drafts report their revision

Full email and chat draft responses include `revision`, the number of the draft's stored content.
Read it before editing a draft to tell whether the content changed since you last loaded it.

## samva@0.40.0

### Topic IDs start with `tpc_`

**Breaking:** topic IDs now start with `tpc_` instead of `unsub_`. Every existing topic keeps its
suffix, so `unsub_7q2xk9mvt4znw8rh` is now `tpc_7q2xk9mvt4znw8rh`. Requests that pass an `unsub_`
ID are rejected.

Replace the prefix wherever you store a topic ID (configuration, environment variables, your own
database) and upgrade the SDK and CLI together. Validation in the SDK, the CLI, and
`@samva/webhooks` accepts only `tpc_`. Unsubscribe links in mail you already sent keep working.

Topic IDs held outside the API do not carry over. Change these by hand:

- **Newsletter issue files:** change `topic: unsub_…` in each issue's front matter to the `tpc_` ID
  before the next build or send.
- **Signup form embeds:** change `/v1/public/topics/unsub_…/subscribe` to the `tpc_` ID.

Hosted newsletter archives and their custom domains published before this release stop serving, and
issues sent before it do not return to a rebuilt archive.

## samva@0.39.0

### Subscribing a contact never overrides their unsubscribe

**Breaking:** `topics.setSubscriptions` with `channel: "email"` and `status: "subscribed"` leaves
contacts who explicitly unsubscribed from the topic unsubscribed. The response adds `kept`, the number of
contacts left that way, and the CLI prints it. Only the recipient can resubscribe, from the
preference page or by confirming a double opt-in email. The check runs in the same transaction as
the write, so a signup form or sync can subscribe readers without reading their status first.

## samva@0.38.0

### Describe Samva as email and WhatsApp for AI agents

The package READMEs now say that AI agents get their own addresses and WhatsApp numbers on the same
platform. No code changes.

### Opt-Out Campaign Audiences

**Breaking:** Opt-out campaigns and newsletter issues require an added contact, a subscription to
any topic, or explicit opt-in on the campaign's channel. For a contact that lacks that evidence,
import it, confirm its signup, subscribe it, or manually add it to a static contact group.

The SDK exposes the nullable, read-only `Contact.addedAt` field and the `not_added` campaign skip
reason. CLI campaign reports include `not_added` in skipped-recipient counts. Named sends and
journey emails keep their existing recipient rules.

### WhatsApp sends are available

The `messages.send` description and the `WhatsAppSendMessagePayload` type now describe WhatsApp as available
rather than answering 403 until launch. WhatsApp sends go through the same `POST /v1/messages`
endpoint as email, from your connected WhatsApp Business account. No types or signatures change.

### Email addresses and sender names

**Breaking:** send bare email addresses with ASCII dot-atom local parts. Quoted local parts and
non-ASCII local parts are refused with field guidance. Unicode domains such as `bücher.de` are
converted to punycode automatically.

Sender display names containing quotes, backslashes, or Unicode are encoded for delivery.
Attachment download filenames preserve Unicode and punctuation. Email subjects, sender names,
and attachment filenames must not contain control characters.

### Assume opt-in when importing platform lists

**Breaking:** remove `suppressionFree` from import requests and omit the CLI's `--suppression-free`
flag. File evidence is optional: use `--file readers.csv`, or keep `EVIDENCE=PATH` to declare an
export's scope, such as `--file unsubscribed=left.csv`.

Imports from beehiiv, Mailchimp, Substack, and Kit assume readers opted in to the destination topic
when permission evidence is missing or blank. Include any unsubscribe, suppression, or bounce
exports to preserve their restrictions. Unrecognized nonblank statuses remain conflicts, and an
import never restores an existing Samva unsubscribe, suppression, or bounce. Contact import
provenance records when permission was assumed.

### Agent setup jobs

**Breaking:** rename `preset` to `setupJob` in agent draft requests and replace `blank` with
`support`. The job values are `support`, `store`, and `booking`.

Create requests also accept `setupJob`, and agent records return the stored value or `null` when
no job was provided.

Use `samva agents create "Shop assistant" --setup-job store` to create an agent from the CLI.

## samva@0.37.0

### Use HMAC to verify Samva webhooks

**Breaking:** The `@samva/webhooks/protocol` entrypoint no longer exports `verifyWebhookAtWithPublicKeys`, `WebhookSignatureVersion`, `webhookSignedContent`, or `encodeWebhookSignature`. The RSA `v2` scheme does not match Standard Webhooks and Samva never sends it. Use `verify` or `verifyRequest` with your endpoint signing secret to verify Samva deliveries. HMAC `v1` signing and verification are unchanged.

## samva@0.36.0

### Decision rules for mailbox actions and agents

#### Decision rules and held actions

Mailbox actions carry a decision with `allow`, `hold`, or `refuse`, its decider, reason, and scopes.
Configure organization, mailbox, and API key rules with the policies API, or use an agent's
`definition.policy`. Each rule supplies either a `decide` default or an `atLeast` floor.
Policy reads return `version`; replacement and clear requests require the observed `ifVersion`.
Stale writes return `409`. Clearing rules advances the version, so an earlier write cannot restore
removed permissions.

This is a breaking change: agent `mode`, integration grant `requireApproval`, mailbox grant and API
key `sendMode`, and mailbox policy CRUD are removed. Extension installations use `policy` instead
of `sendMode`. Model decisions hold with `judgeUnavailable` when judging is unavailable.

Needs you returns `heldAction` items, including tool calls, and counts them as `heldActions`.
Pending-approval webhook events carry the same decision as the action. Approval and denial requests
require the observed `decision.reviewRound`; a stale round returns `409`. Approve with `edits.text`
or `edits.html` to review changed message content before sending. Supplying only one email body
clears the other body.

The CLI adds `policies get`, `policies set`, and `policies clear`, with `--if-version` for explicit
version checks. Extension installation accepts `--policy`, and mailbox approval supports
`mailboxes actions approve --edit-text`. Approve and deny require `--review-round` from
the held action. The `--send-mode` flag is removed.

### Permanently delete templates and projects

Use `templates.delete` to permanently delete a template and `templates.deleteProject` to remove a project and every entry in it. Both refuse referenced templates with `TemplateInUseError` (409), listing reference kinds and ids. Sent-message history retains its snapshots. Template responses and create/update payloads no longer expose `isActive`.

### Reach scheduled sends, analytics and conversations with namespace keys

**Breaking:** An agent's knowledge sources must belong to its namespace. Attach organization-level sources only to organization-level agents.

Schedule sends in a namespace and read its analytics and conversations with a namespace key. Use `namespaceId` to select a namespace with an organization credential. Scheduled messages and conversations return their namespace, and scheduled sends keep that scope when they fire. Namespace keys can also read organization brands.

### Judge agent actions and test their decisions

#### Judge actions and hand conversations to staff

Model decision rules use a cautious judge, charged to the organization's AI usage. It allows or
holds an action; failures hold for a person. Decisions include judge latency and instruction version.
New agents use Auto, and presets copy rules and guidance into their policy.

Agents can call `hand_to_team` with a reason and optional draft. The conversation moves to staff
and records a held `handoff` decision with the agent as its decider.

Approve with `always: true` (CLI `--always`) to add an actor rule while preserving safety floors.
Saved tests use expected decisions per action in place of `approvedReply`; simulations identify
wrongly allowed and wrongly held actions.

### Mailbox Relevance Search

Mailbox thread queries search by meaning and keywords, ranked across the best 100
threads. Filters narrow that result set, and pagination retains its original
order. The SDK descriptions and CLI help explain this behavior and the short
indexing delay for new messages. Filter-only lists keep their recent-activity order.

### Isolate namespace sending health

Each namespace sends through its own email tenant. A sending pause affects that namespace while other namespaces keep sending. Subscribe to `email.sending.paused` and `email.sending.resumed`; their `namespaceId` identifies the affected namespace, or is `null` for organization-level sending.

### Read and clear an agent's always-allowed rules

#### Agent policy scope

`policies.getPolicy`, `setPolicy` and `deletePolicy` accept the `agent` scope kind
(`samva policies get agent <agent-id>`). An agent scope holds the rules added by approving its
actions with `always: true`; they apply on top of the agent's published rules. Clear the scope to
make those actions wait again.

### Mailbox sending readiness

Mailbox email endpoints expose pending, ready, or failed sending readiness. Mailbox creation returns
while hosted sending setup runs in the background. Pass an idempotency key when creating a mailbox
to retry safely, including with `samva mailboxes create --idempotency-key`. If sending setup fails,
contact support to recover the address.

### Filter resource lists by namespace

Pass `namespaceId` when listing mailboxes, webhook endpoints, agents, or API keys in the Promise and Effect clients. Mailbox and agent filters preserve the caller's existing visibility. Namespace number moves report a typed channel-availability error when WhatsApp or SMS is unavailable.

## samva@0.35.0

### Hosted agents report when they pause for AI credits

`Agent` and `AgentListItem` include `creditsPausedAt`: when the agent last stopped answering because the organization is out of AI credits, or null while it answers. Existing clients can ignore the field.

### Type optional query and header parameters as absent, not null

Optional query and header parameters accept a value or no value. List filters such as `cursor`,
`channel`, and `direction`, and headers such as `idempotency-key`, no longer list `null` as a
type, because a query string or header cannot carry it. Omit the field instead of passing `null`.

### Clear a catch-all webhook without interrupting receiving

Pass `endpointId: null` to `email.updateCatchAllConfig` to remove a catch-all's webhook endpoint
while keeping catch-all enabled. Set `unknownRecipientMailboxId` in the same update to send
unknown-address mail to that mailbox; without a mailbox, unknown addresses are dropped without a
bounce. Omitted settings stay unchanged.

`samva email receiving update <domainId>` sets or clears the webhook endpoint and unknown-recipient
mailbox in one request.

### Choose an agent's model, reasoning, and monthly spend cap

Breaking: `agents.create` and `agents.replaceDraft` now take `definition.reasoning` (`auto`,
`low`, `medium`, or `high`) as part of the whole definition. Send `"auto"` to keep Samva's default.

- `definition.model` takes `standard`, `max`, or a catalog model id. Pinning a catalog model needs
  the Growth or Scale plan; other plans get a `PaymentRequiredError`.
- `agents.listModels` returns the aliases and every model an agent can pin, with prices per million
  tokens, the reasoning levels each accepts with an estimate of a typical reply, and whether your
  plan includes it.
- `agents.update` sets `monthlySpendCapDollars` (or `null` to remove it) as well as `name`. An agent
  reports `monthlySpendCapDollars` and this month's `spend`, including `capReachedAt` when the cap
  paused it.
- A published version reports `modelFallback` while its pinned model cannot run and an alias answers
  instead.
- `agents.continueOnStandard` publishes the live version again on `standard` and removes the
  monthly spend cap, leaving the draft unchanged: the way out for an agent paused at its cap on a
  pinned model.

### Hosted agents report when an owner pauses them

`Agent` and `AgentListItem` include `pausedAt`: when an owner paused the agent, or null while it answers. Existing clients can ignore the field.

### Attach knowledge sources to an agent

`AgentDefinition` has an optional `knowledgeSourceIds` list: the websites and files from the
organization's knowledge library that the agent searches while it answers. An agent without the
field attaches none. Publishing refuses an id that is not in the organization's library.

### Latest Webhook Attempt in Endpoint Stats

`getStats` for a webhook endpoint returns `latestAttempt`: the newest non-skipped delivery attempt,
with its `errorCode` and `completedAt`, across every delivery for that endpoint. A
`cloudflare_challenge` error code means the customer's Cloudflare zone challenged the request
before it reached the endpoint.

### Preserve Every Channel in API Types

Request and response types retain SMS and WhatsApp channel values and content. Template lists,
mailboxes, messages, subscriptions, and other shared resources decode the values the API returns
for enabled organizations. Unions widen, so exhaustive channel switches must handle every member.

Effect analytics queries accept `Date` values for absolute time filters and encode them as ISO-8601
query strings.

### Reject undeclared request-body fields

**Breaking:** remove properties that an operation does not declare from request bodies, including
nested objects. For webhook updates, replace `events` with `eventTypes`. Pass mutation input fields
instead of spreading an entire response object into a request.

The Effect SDK rejects undeclared body fields before sending. API responses use
`MalformedRequestError` (400) for undeclared top-level fields alone and `ValidationError` (422) for
nested fields or other validation faults. Read `fields` for the rejected paths and declared
alternatives. Both clients continue to accept listed contacts as email recipients.

For generated query inputs, omit absent optional string and enum filters instead of passing `null`.
Replace imports of the cursor aliases `Cursor`, `VersionCursor`, and `PublicationDomainCursor`
with `string`.

### Describe Samva as the email and WhatsApp API

The package README and npm description now call Samva the email and WhatsApp API.

## samva@0.34.0

### Inspect skipped webhook replays

`webhooks.getLogs` includes terminal queue replays as attempts with `kind: "replay"`,
`classification: "skipped"`, and a `queueMessageId`. These receipts record processing
without another HTTP request or an automatic attempt increment.

## samva@0.33.0

### Use template Git credentials in local development

The Effect SDK accepts loopback Git remotes in template repository and credential responses from
the local development server. Production template repositories continue to require HTTPS.

### Receive mail on your own domain

Enable catch-all receiving before creating a mailbox, webhook endpoint, or forwarding rule.
Domain reads include `unknownRecipientMailboxId`. Set it through `email.updateCatchAllConfig`
to deliver unknown addresses to an active mailbox on the same domain, or pass `null` to drop
them without a bounce. Matching forwarding rules, mailbox addresses, and catch-all webhooks
keep their routing.

### Clarify mailbox Retry availability

SDK documentation and CLI help explain that an eligible queued mailbox action can be retried while
cleanup from an ended send attempt waits. Retry preserves existing delays and the original deadline;
running send attempts and attempts with unknown status remain protected.

## samva@0.32.0

### Validate resource names

Create and update requests through the SDK and CLI reject organization, mailbox, mailbox endpoint display, sender, contact, contact group, campaign, newsletter, topic, and OAuth client names longer than 120 characters. Mailbox label display names are limited to 40 characters. Existing longer names remain readable; shorten a name when changing it.

### Find a conversation's threads across mailboxes

`mailboxes.listOrganizationThreads` accepts `conversation`, a conversation ID, and lists the threads that conversation has in the mailboxes you can read, newest activity first. A conversation holds at most one thread per mailbox, and mailboxes you cannot read never appear. The `mailboxes_threads_list` MCP tool takes the same filter.

```ts
const page = await samva.mailboxes.listOrganizationThreads({ conversation: "conv_...", limit: 1 });
```

### List your drafts across mailboxes

Use `mailboxes.listOrganizationDrafts` in the Promise or Effect SDK to list your own drafts across the mailboxes you can write to. Each summary carries its mailbox's `id`, `address`, and `kind`. Repeat `mailboxId`, or filter by `kind` and `threadId`, and page with `nextCursor`. Only the author sees a draft, and a personal mailbox's drafts stay with its owner.

```ts
const page = await samva.mailboxes.listOrganizationDrafts({ kind: "shared", limit: 20 });
```

The `mailboxes_drafts_list` MCP tool returns the same bounded page.

### Organize threads and decisions across mailboxes

Use `mailboxes.listOrganizationThreads` in the Promise or Effect SDK to read threads across the mailboxes you can access. Filter by mailbox, personal or shared kind, and active or Done state. Done includes your own Done threads and closed shared conversations, each once. `mailboxes.getNeedsYou` lists held sends you can approve and quarantined messages you can release, with counts across mailboxes.

Thread updates accept `done` for the current reader and `closed` for everyone in a shared mailbox. A new live message clears every reader's Done and reopens Close. Personal mailboxes refuse Close; archive their threads instead. Read the resulting state from the thread; Done and Close emit no webhook or event-stream event.

The CLI adds `samva mailboxes all-threads` and `samva mailboxes needs-you`. Use `samva mailboxes thread-update --data` to update Done or Close.

### Retry temporary template service failures

Template operations report temporary service failures as `ServiceUnavailableError` (503), with
`retryAfterSeconds` matching the `Retry-After` header. Wait before retrying and reuse the same
idempotency key for writes.

## samva@0.31.0

### Filter conversations by mailbox

Pass `mailboxId` to `conversations.list` to list only conversations in that mailbox. Combine it with the existing contact, channel, status, and date filters.

## samva@0.30.0

### One Idempotency Option Across the SDK

**Breaking:** Pass idempotency keys in the second options argument as `{ idempotencyKey }`.
Raw HTTP callers send `Idempotency-Key`; body and query spellings are removed. Both clients
supply a fresh key for every idempotent operation and reuse it across automatic retries.

The Promise client retries reads and idempotent mutations, accepts client-level and per-call
`maxRetries`, and adds lazy `.pages()` and `.items()` async iterators to cursor lists.
OAuth clients can select an organization with `orgSlug`.

**Breaking:** Import mailbox extension helpers from `samva/mailbox`, `samva/mailbox/test`, and
`samva/mailbox/webhook`. Handlers receive the normal client and call
`ctx.samva.mailboxes.reply({ id, messageId, text })`. Event dispatch preserves deterministic
send keys. The CLI extension scaffold uses these imports and flat calls.

For `samva events send`, pass `--idempotency-key` instead of embedding a key in `--data`.

### Agent definitions hold integration grants

`AgentDefinition.integrationIds` is replaced by `integrations`, a list of grants. Each grant names
the integration, the tools the agent may use (`all`, `readOnly`, or `selected` with `names`), and
the tools that always wait for a person (`requireApproval`). Replace each id in `integrationIds`
with `{ integrationId, tools: { kind: "all" }, requireApproval: [] }`.

Publishing an agent now fails with a validation error on `definition.integrations` when a grant
names an integration the organization has not installed or a tool its app does not have.

### Newsletters own issue publishing

Use `newsletters` for newsletter management, `newsletters.issues` for issue authoring, and
`newsletters.domains` for custom domains on the Promise client. Effect callers import
`samva/effect/newsletters`, `samva/effect/newsletter-issues`, and `samva/effect/newsletter-domains`.

The API uses `/v1/newsletters/:id/issues/*` and `/v1/newsletters/:id/domains/*`; CLI commands use
`samva newsletters`. Topic issue routes, SDK namespaces, MCP `issues_*` tools, and topic archive
fields are removed. Newsletter mutations accept one optional `Idempotency-Key` header. Consent,
subscriptions, sending defaults, and campaign audiences continue to use `topicId`.

Discover archive domains with `newsletters.domains.list` or `samva newsletters domains list`.
The hostname-ordered response includes verification snapshots and an opaque `nextCursor`.

### Accept Effect 4.0.x

`samva` and `@samva/webhooks` accept `effect@^4.0.4` as their optional peer. Install 4.0.6, or any
later 4.0.x, next to those packages when using the Effect entrypoints.

### Issue frontmatter carries an optional date

The `frontmatter` that `topicIssues.check` and `topicIssues.render` return includes an optional `date` (`YYYY-MM-DD`), the value a layout's `<IssueDate />` prints.

## samva@0.29.1

### Use Effect 4.0.5 with the SDK and webhook adapter

Install `effect@4.0.5` when using `samva/effect` or `@samva/webhooks/effect`. Both packages require
that exact peer version.

## samva@0.29.0

### Author newsletter issues and pin saved content to campaigns

The SDK adds `topicIssues` on the Promise client and `TopicIssues` at
`samva/effect/topic-issues`. The CLI adds `samva topics issues` for creating and editing Markdown
issues, checking and previewing email or web output, and saving commits. Listing issues returns
each draft's title and its latest campaign send, and needs messages read access beside contacts
read access. Issue authoring is Preview and requires access for your organization.

Campaigns accept `content.issue: { path, commit }` with `audience.topicId` to select a saved issue.
The saved title and preheader supply the email content, and each run keeps its selected path and
commit. Use the CLI's `--issue-path` and `--issue-commit` options to select that content.

### Use SML 0.21 for template projects

Update your project's `@samva/markup` and `@samva/vite` packages to 0.21.0. Compiled templates use
`sml: 2`; direct renderer calls select output with `{ target: "email" }` instead of
`{ channel: "email" }`.

### Publish sent newsletter issues on the web

Publication sites are Preview and available to selected organizations. Enable an opt-in topic's
archive with `archiveEnabled` and choose its `<publicationSlug>.samva.app` hostname. Sent issues
appear in the archive, RSS feed and sitemap; saving a draft does not publish it.

The SDK adds `topicPublicationDomains` on the Promise client and `TopicPublicationDomains` at
`samva/effect/publication-domains` to add, inspect and remove custom publication domains. The CLI
adds `--archive enabled|disabled` and `--publication-slug <label|none>` to topic settings.

Email sent with publication Preview access includes a private view-in-browser link to that
delivery's frozen content. Compiled templates must support SML's web renderer; raw API HTML and
text are also supported.

## samva@0.28.1

### Open every package README by saying what Samva is

The `samva`, `@samva/webhooks`, `@samva/cli`, native CLI, and `@samva/mailbox` READMEs now open
with a one-line description of Samva. `@samva/cli` describes itself as an email tool and drops the
`cpaas` and `messaging` keywords.

## samva@0.28.0

### Send at most 1,000 contact ids per bulk request

**Breaking:** `contacts.bulkDelete`, `contacts.bulkUpdateTags`, `contacts.bulkUpdateStatus`,
`conversations.addContacts`, `conversations.removeContacts`, and the `ids` filter of
`contacts.export` accept at most 1,000 contact ids. A longer list fails with `ValidationError`
(HTTP `422`), and the Effect client refuses it before sending. Split larger selections into
batches of 1,000.

### Subscribe contacts to topics

**Breaking:** Topics replace unsubscribe groups. Use `client.topics` (Effect: `samva/effect/topics`),
`audience.topicId` on campaigns, and `topicId` when requesting a confirmation email. Set each
contact's `subscribed` or `unsubscribed` status per topic and channel with `topics.setSubscriptions`.
Existing opt-outs carry over, and `opt_in` topics reach only subscribed contacts.

- Webhooks: subscription events carry `topicId`, `topicName`, and `channel` instead of group fields.
  Skipped-recipient receipts report `topic-unsubscribe` with a `topicId`, in the SDKs and in mailbox
  extensions.
- CLI: manage topics with `samva topics`. `samva subscriptions subscribe` requires `--topic-id`; the
  contact-group and unsubscribe-group flags are removed.
- Confirmation: a confirmation request creates the contact only once the recipient confirms.
  Outstanding confirmation links that named no unsubscribe group no longer work.

### Handle template build failures as `TemplateSourceError`

**Breaking:** When a template's source fails to build, saving, opening, publishing, or restoring a
workspace fails with `TemplateSourceError` (HTTP `422`) instead of `ConflictError` (`409`). Catch
`TemplateSourceError` wherever you caught `ConflictError` to read build findings. It is a
validation error and not retryable; the Effect client exports it from `samva/effect/errors`.

Its `diagnostics` hold the compiler's findings, each with a code, severity, and `origins` locations;
a failure with no location is a single `sml/build-failed` finding. If a save pulled in an outside
commit before the build failed, the error includes `revision`: reload the workspace, fix the
source, and retry. `ConflictError` now means only a real conflict, such as a moved branch head, a
save already in progress, or a reused idempotency key.

The CLI prints each finding's location and how to fix it. `--json` and `--jsonl` include every
finding in `details.diagnostics` and the next step in `next`.

### Pass query values as numbers and booleans

**Breaking:** Query parameters take numbers and booleans instead of strings, in both SDKs and
`@samva/mailbox`: for example `limit: 20`, `urlExpiresIn: 60`, `isActive: false`, `sendable: true`,
`shared: true`, and the mailbox `unread`, `starred`, and `snoozed` filters. Replace values such as
`limit: "20"`.

A call whose body has only optional fields no longer needs one. `campaigns.scheduleRun({ id })`
schedules a run with its defaults, and the Effect `Organizations.update()` and
`Email.updateTrackingDefaults()` send `{}`. CLI flags are unchanged.

### Personalize campaigns and see which campaign a reply answers

Campaign templates merge each contact's profile and custom fields, falling back to `templateData`.
A recipient missing a required value is skipped with `missing_merge_field` and the missing field.
Campaigns can override the sender, reply mailbox, and preheader; the defaults come from the topic.

Preview a campaign as a contact with `campaigns.preview`, and send yourself a copy with
`campaigns.sendTest` without starting a run.

An authenticated reply to a campaign message carries `campaign: { campaignId, runId }` in message
and mailbox reads and in the `message.received` and `mailbox.message.received` webhooks.

### Set a brand's return website

Set `footer.websiteUrl` when creating or updating a brand to choose the HTTPS return link on its
hosted recipient pages. Brand responses include the configured URL.

### Import subscriber lists as a background job

**Breaking:** `contacts.bulkImport` is removed. Plan an import with `contacts.planImport`, start it
with `contacts.startImport` using the plan's preview hash and an idempotency key, and follow it with
`contacts.getImportJob`. Imports run as a background job instead of returning per-contact results.
List import is in Preview and must be enabled for your organization.

Import related beehiiv, Substack, Kit, or Mailchimp exports together. When files disagree about a
contact, the most restrictive status wins, and reimports keep existing unsubscribes, suppressions,
and bounces. Contact detail shows which import a contact came from.

In the CLI, preview with `samva contacts import --preset --topic --file EVIDENCE=PATH --dry-run`,
start with an idempotency key, follow progress with `samva contacts import-status`, and resume an
eligible failed job with `samva contacts import-resume`.

### Read a campaign run's results

`campaigns.getRunReport` and `samva campaigns report <campaignId> <runId>` return a run's delivery
outcomes, replies, topic unsubscribes, and skipped recipients, counted once per recipient. Opens and
clicks are marked directional and leave out those classified as automated.

### Calendar changes always wait for approval

**Breaking:** Remove `approvalPolicy` from the agent `definition` you pass to `agents.create` and
`agents.replaceDraft`. An agent's Google Calendar bookings, changes, and cancellations always wait
for a person to approve them.

### Read the source on GitHub

The packages' source is public at
[SamvaHQ/samva-typescript](https://github.com/SamvaHQ/samva-typescript), a read-only mirror updated
with each release. The npm `repository` and `bugs` links point there; report problems as issues on
that repository.

### Every agent draws AI credits

**Breaking:** Organization usage no longer has a Standard allowance: `standardGranted`,
`standardRemaining`, and `standardResetsAt` are removed, and `samva org usage` no longer prints
them. Every agent draws the plan's monthly AI credits instead. Show the balance from
`includedAiCredits`, `usedAiCredits`, `aiPackCredits`, and `aiResetsAt`.

## samva@0.27.0

### Manage hosted agents from the SDK

The Promise client has an `agents` service and the Effect SDK has an `Agents` module
(`samva/effect/agents`) for the hosted agents API, which is in Preview: `list`, `create`, `get`,
`update`, `remove`, `replaceDraft`, `publish`, `listVersions`, and `getVersion`.

### Construct tagged union members without `_tag`

The Effect schemas for the mailbox send errors and the domain verification evidence variants are
now `Schema.TaggedStruct`, so their `make` constructors fill in `_tag`. Decoded values and the JSON
they read and write are unchanged.

## samva@0.26.0

### Set custom headers on an email send

Pass `headers` on an email send: a map of header name to value, copied onto the outgoing message.
`email.send`, `messages.send`, and a scheduled email's `email` accept it. The API rejects a reserved
name, an empty value, and more than 11 headers.

## samva@0.25.0

### Read AI packs and the Standard allowance in usage

`billing` on organization usage now reports `aiPackCredits` (AI credits left from packs, `0` with
none), `standardGranted` and `standardRemaining` (the Standard allowance, in units of $0.001 of
model cost, so show it as a share), and the reset times `creditsResetsAt`, `aiResetsAt` and
`standardResetsAt`. Each is `null` when the billing provider cannot answer. `samva org usage` labels
the figures Sending credits, Extra sending credits, AI credits, AI credits from packs, Extra AI
credits, and Standard allowance, and prints the reset times.

### Type delivery-status events on the mailbox event stream

`MailboxEventType` now includes `mailbox.message.delivered`, `mailbox.message.read`, and
`mailbox.message.failed`, which the stream already delivers for messages a mailbox sent.

## samva@0.24.0

### A send with no default sender fails with `FromAddressRequiredError`

When an email send omits `from` and no default sender applies, the SDK now throws (Promise) or fails
with (Effect) `FromAddressRequiredError` instead of `ValidationError`. Its `verifiedDomains` lists the
domains you can send from: pass `from` with any address on one of them, or set a default sender.
Email sends and send validation, scheduled message resume, campaign run scheduling, and subscription
requests can return it.

The SDK is generated from samva-openapi v0.31.0.

## samva@0.23.1

### Pass `undefined` inside template data and metadata

The Promise client's request types accept `undefined` for entries of free-form objects such as `templateData` and `metadata`, so `campaigns.create({ ... templateData: { name: user.name } })` type-checks when `user.name` may be `undefined`. Optional properties already accepted `undefined`. The entries are omitted from the request, as they are for optional properties.

Types that appear in both requests and responses keep their exact shape for reads, and a `Writable` variant describes what you send: `JsonObject` has `JsonObjectWritable`, `TemplateData` has `TemplateDataWritable`, `JourneyDefinition` has `JourneyDefinitionWritable`, and so on. Request parameters use the `Writable` types, and a value you read, such as a journey's draft, is assignable to the matching request. The `Writable` types are exported from `samva/promises`.

### Pass more than one item to list parameters

Promise client parameters that take a nonempty list, such as `to`, `tags`, `ids`, `contactIds`, `labels`, and the events in `events.batch`, are typed `[T, ...T[]]`, so a call with two or more items type-checks.

## samva@0.23.0

### Breaking: read compiled template publication responses

Read `publication.compiled` instead of `publication.ir`, and `publication.manifest.compiled`
instead of `publication.manifest.ir`. Their artifact and metadata fields keep the same shapes.

Read a publication brand's `renderedFooter.html`, `renderedFooter.text`, and
`renderedFooter.headCss` instead of its `withUnsubscribe` / `withoutUnsubscribe` footer blocks.
The HTML includes the unsubscribe row; the send path removes it when no unsubscribe group applies.
Replace imports of `BrandFooterBlock` with `BrandRenderedFooter`; `headCss` is a required string.

Workspace diff asset changes expose `digest` (SHA-256 for present assets, `null` for deleted
assets). Rendered email fixtures expose `sentBytes` and `previewBytes` for sent and preview HTML.

### Set the organization avatar from the SDK and CLI

`Organization` has `avatarUrl`, the image the organization switcher shows, or `null` when none is
set. `organizations.createAvatarUpload()` returns `uploadUrl`, `maxBytes`, and `contentTypes`: PUT a
PNG, JPEG, or WebP image there with the same credential, then save the returned `src` with
`organizations.update({ avatarUrl: src })`. Pass `avatarUrl: null` to remove it.

`samva org avatar set <file>` uploads an image and saves it in one step, and checks its type and size
before sending it. `samva org avatar clear` removes the avatar.

### Read AI credits in organization usage

Organization usage reports AI credits apart from sending credits: `billing.includedAiCredits`,
`usedAiCredits`, `overageAiCredits`, and `overageAiCost`. Each is `null` when the workspace has no
metered AI plan, and `overageAiCost` is also `null` outside USD. `samva org usage` shows them next to
the sending credits.

## samva@0.22.1

### Use Effect 4.0.4 with the SDK and webhook adapter

Install `effect@4.0.4` when using `samva/effect` or `@samva/webhooks/effect`. Both packages require
that exact peer version. Effect SDK operations preserve decoded response types and pagination
helpers with Effect 4.0.4.

## samva@0.22.0

### Start a template project from a website

`templates.createFromWebsite` (`POST /v1/templates/from-website`) checks that a website is a public
page that answers, creates a template project, and returns the request that makes the editor's
assistant match the site's look. The assistant proposes a brand, and the brand changes nothing until
you apply it in the editor. A site Samva cannot use creates no project; the `422` message names the
cause: not a web address, not public, no answer, a missing page, refused automated visits, or not a
web page.

`samva templates from-website <url>` does the same from the CLI and prints the editor link.

### Subscribe a webhook to every event Samva delivers

`webhooks.create` and `webhooks.update` in the SDK, and `samva webhooks create` and
`samva webhooks update` in the CLI, now accept `template.registration.updated`,
`flow.registration.updated`, and `whatsapp.number.connected` in `eventTypes`. Before, they
rejected those values even though `@samva/webhooks` types the events, so a webhook's `eventTypes`
can now name every event `@samva/webhooks` verifies.

### Typed WhatsApp read, registration, and number events in webhook verification

`verify` and `verifyRequest` in `@samva/webhooks` (and `samva/webhooks`) now type and validate
`message.read`, `template.registration.updated`, `flow.registration.updated`, and
`whatsapp.number.connected`. Before, they returned these events as `UnknownWebhookEvent` with an
unchecked payload. Each now has its event and payload types (`MessageReadPayload`,
`TemplateRegistrationUpdatedPayload`, `FlowRegistrationUpdatedPayload`,
`WhatsappNumberConnectedPayload`), and a payload that breaks its schema fails with
`MalformedWebhookPayloadError`.

### Webhook verification accepts every channel an event carries

`verify` and `verifyRequest` in `@samva/webhooks` (and `samva/webhooks`) now accept message,
mailbox message, conversation, and contact consent events from every channel Samva delivers them
on. Before, they rejected a `message.received` whose `channel` was not `email` with
`MalformedWebhookPayloadError`. The event types follow: `channel` is `"sms" | "whatsapp" | "email"`
on those events, and their channel-specific fields are typed. `message.opened` and
`message.clicked` stay `email`.

## samva@0.21.0

### Read a webhook signing secret

Read the current signing secret with `client.webhooks.getSecret({ id })` or Effect's
`Webhooks.getSecret({ id })` from `samva/effect/webhooks`. Both return `secret`, `createdAt`, and
`previousExpiresAt`; the Effect secret is `Redacted`. Reading requires `webhooks:update`.

### Use the current template, run, and API-key response shapes

**Breaking:** response fixtures must include `shared` on templates and template summaries, `end`
on API keys, `pendingCount` on campaign runs and latest-run summaries, `holdUntil` and
`capacityWarning` on campaign runs, and `holdReason` and `holdUntil` on journey runs and details.
Nullable fields still need an explicit `null` when absent.

Template create, update, and list operations also accept `shared` to manage or filter projects
shared with every namespace.

### Rendered brand footers carry their head rules

The `renderedFooter` blocks on a brand snapshot (`withUnsubscribe`, `withoutUnsubscribe`) gain an
optional `headCss` string: the dark-mode and logo-swap rules the footer needs in the message head.
Brands saved before this release omit it.

## samva@0.20.0

### `MailboxChannelUnsupportedError` is removed

Breaking: the mailbox API no longer answers a channel with `MailboxChannelUnsupportedError`, so
`samva/effect/errors` no longer exports it. A channel that is not enabled for the organization is
refused with `FlagDisabledError` (403), and a mailbox with no endpoint on the channel with
`ValidationError` (422). Remove any `catchTag("MailboxChannelUnsupportedError", ...)` and handle
those two instead.

## samva@0.19.0

### Unsubscribe groups key members by contact, and contacts record consent

Breaking: unsubscribe group membership belongs to a contact, so the member calls take contacts
instead of email addresses.

```ts
await samva.unsubscribeGroups.addMembers({
  id: group.id,
  members: [{ contactId: "contact_k9mvt4znw8rh7q2x" }, { email: "ada@example.com" }],
});
const { contactId, unsubscribedGroups } = await samva.unsubscribeGroups.checkSubscription({
  email: "ada@example.com",
});
```

- `addEmails` and `removeEmails` are now `addMembers` and `removeMembers`. Each takes `members`, a
  non-empty list of `{ contactId }`, `{ email }`, or `{ phone }`. An address no contact holds gets a
  new contact when you add it, and is skipped when you remove it.
- `listMembers` items carry `contactId` and no longer carry `email`.
- `checkSubscription` takes exactly one of `contactId`, `email`, or `phone`, and returns `contactId`
  (null when no contact holds the address) in place of `email`.
- `contact.subscribed`, `contact.unsubscribed`, and `contact.resubscribed` events always carry
  `contactId`; `email` is optional. The preference center payload `email` can be null.

Contacts also record consent. `contacts.setConsent` stores whether a contact opted in or out on a
channel at one of its addresses, with your `source`, when it was `capturedAt`, and optional `proof`.
Each identity's channels carry the recorded `consent` (null when none is recorded). An opt-out stops
every send to that address on that channel, and an opt-in lifts it. A confirmed double opt-in
records the email address as opted in. A change publishes the new `contact.consent_changed` webhook
event.

### Contact identities are typed `email` or `phone`

Breaking: replace `channel` with `type` wherever you send or read contact identities.

```ts
await samva.contacts.create({
  name: "Ada",
  identities: [{ type: "phone", identifier: "+14155550123" }],
});
```

- A contact identity is `{ id, type, identifier, verified, channels }`. `type` is `email` or `phone`,
  and `identifier` is stored normalized: emails lowercased, phone numbers in E.164.
- Contact lookups accept `email`, `phone`, or `externalId`.
- A phone number written without a leading `+` is read in the organization's default region. Set
  it with `organizations.update({ defaultRegion: "US" })`; without one, such a number is a
  validation error. The organization field `countryCode` is gone.
- `contact.*` webhook identities carry `type` instead of `channel`.

### See how a held send was resolved

A send held for approval now tells you how it ended, without polling.

- Every mailbox action carries `resolution`: `outcome` (`approved`, `denied`, or `cancelled`),
  the resolving `actor` (`kind`, `id`, optional `displayName`, and `source`), `resolvedAt`, and
  the denial `reason` (`null` otherwise). It is `null` while the action waits for approval and for
  an action that never needed one.
- A new `mailbox.action.resolved` event fires once when a held send is approved, denied, or
  cancelled, on webhooks, the mailbox event stream, and to extensions that list it in `events`. It
  carries the action and the same `resolution` object. An approved send still publishes
  `mailbox.message.sent` once its email is accepted.
- `samva mailboxes actions get|list|approve|deny` prints the resolution.

Types that list every mailbox event, such as an exhaustive `switch` over `MailboxEventType`, gain
`mailbox.action.resolved`.

### Mailbox event stream: `onReconnect`, and an idle timeout that says so

`samva.mailboxes.events` takes an `onReconnect` callback, called before each reconnect with the
`error` that ended the connection, the `cursor` it resumes from, the `attempt` number, and the
`delayMillis` before it connects.

A connection that goes 90 seconds without a frame is closed by the client. Its
`StreamDisconnectedError` now has `reason: "idleTimeout"` and no `closeCode`; it used to report
`closeCode: 1006`, which is what a connection dropped without a close frame still reports. Code that
treated every `1006` as a network drop can branch on `reason` to tell the two apart.
`MailboxEventStreamError` gains the `reason` field, and `MailboxEventStreamReconnect` and
`MailboxEventStreamErrorReason` are exported types.

A normal close (`1000`) from the host now ends the iteration after the events already received,
instead of reconnecting.

## samva@0.18.0

### Smaller Effect email bundles and focused error imports

Importing only `send` from `samva/effect/email` no longer bundles email administration. In a
minified bundle with Effect excluded, Samva's code drops from about 167 KB to 54 KB.

Import error classes from `samva/effect/errors` without loading every API domain:

```ts
import { InternalError, MediaUploadError } from "samva/effect/errors";
```

These are the same classes the operations use, so `instanceof` works across imports. Existing
imports and `Effect.catchTag` handlers keep working. Unbundled error imports still load shared
schemas.

## samva@0.17.0

### Journeys and contact events (preview)

The SDK and CLI now include operations for journeys and contact events. They are not available to
organizations yet: until they are enabled for yours, each call fails with `FlagDisabledError`
(HTTP 403). Guides will follow when they open.

- Journeys: `journeys.create`, `replaceDraft`, `publish`, `pause`, `resume`, `archive`, `stats`,
  `listRuns`, and `getRun`, and the `samva journeys` commands.
- Contact events: `events.create`, `events.batch`, and `contacts.listEvents`, and the
  `samva events send` and `samva contacts events` commands.

### Mailbox webhooks carry the channel and endpoint

The `@samva/webhooks` types and validators for `mailbox.*` events include two optional fields: a
message's `channel`, the channel it travelled on (`email` today), and a thread's `endpointId`, the
mailbox endpoint it arrived at. Payloads that carry them now type-check and validate.

### Faster cold starts for the Effect client in Workers and Lambda

Each `samva/effect/<domain>` entrypoint now loads only that domain, and `Client.layer` does no work
until your first call. A Cloudflare Worker that sends with `samva/effect/email` bundles about 166 KB
of Samva code instead of 547 KB, and a Worker using `samva/effect/contacts` starts several times
faster. The package also declares `sideEffects: false`, so your bundler drops modules you don't use.

To get the benefit, import focused entrypoints rather than the `samva/effect` barrel, which still
loads every domain. In a Worker, provide the client per request:

```ts
import { Effect } from "effect";
import * as Client from "samva/effect/client";
import * as Contacts from "samva/effect/contacts";

export default {
  fetch: (request: Request, env: Env) =>
    Effect.runPromise(
      Contacts.list({}).pipe(
        Effect.map((page) => Response.json(page)),
        Effect.provide(Client.layerFetch({ apiKey: env.SAMVA_API_KEY })),
      ),
      { signal: request.signal },
    ),
};
```

In Lambda or another long-lived process, build the client once in a module-scope `ManagedRuntime`.

**Breaking:** `Client.raw` and the `Raw` type are removed from `samva/effect/client`. Call the
domain operation instead, such as `Contacts.list(...)` from `samva/effect/contacts`; every endpoint
has one. The Promise client's `samva.raw` is unchanged.

## samva@0.16.0

### Identify the calling credential with `whoami`

`samva.whoami.get` (Promise) and `Whoami.get` (`samva/effect/whoami`) call `GET /v1/whoami`, which
returns the organization behind the request and the credential it presents: an API key with its
`id`, `name`, `start`, and `access`, or a signed-in user with their `role`. Any valid credential can
call it, including a key with no grants. `samva/effect/api-keys` also exports `CreatePayload` and
`UpdatePayload`.

### Mailbox endpoints

A mailbox owns endpoints: one address on one channel. Email is the channel a mailbox uses today.
Replies and forwards leave from the endpoint the thread arrived at, and new mail leaves from the
mailbox's default endpoint.

**Breaking:** addresses become endpoints across the mailbox API.

```ts
// Before
await samva.mailboxes.create({ address: "support@acme.samva.email", name: "Support" });
await samva.mailboxes.createAddress({ id, address: "billing@acme.samva.email" });
await samva.mailboxes.update({ id, defaultFrom: { address, displayName: "Acme Support" } });
await samva.mailboxes.removeAddress({ id, addressId: "mbxaddr_..." });

// After
await samva.mailboxes.create({
  endpoint: { channel: "email", address: "support@acme.samva.email" },
  name: "Support",
});
await samva.mailboxes.createEndpoint({ id, channel: "email", address: "billing@acme.samva.email" });
await samva.mailboxes.updateEndpoint({
  id,
  endpointId,
  displayName: "Acme Support",
  default: true,
});
await samva.mailboxes.removeEndpoint({ id, endpointId: "mbxep_..." });
```

- A mailbox returns `endpoints`, each with `id` (`mbxep_`), `channel`, `address`, `displayName`,
  and `default`, in place of `addresses` and `defaultFrom`. `mailboxes.update` no longer takes
  `defaultFrom`. Existing address ids are migrated to endpoint ids.
- Mail leaves with the endpoint's `displayName`, else the mailbox's `name`.
- A mailbox keeps at least one endpoint; removing the last is refused with `422`.
- Mailbox audit events from `mailboxes.listEvents` are renamed: `address.attached` and
  `address.detached` become `endpoint.attached` and `endpoint.detached`, and `email.received`,
  `email.released`, and `email.sent` become `message.received`, `message.released`, and
  `message.sent`.
- A new-conversation draft may name the `endpointId` it sends from.
- Thread summaries gain `channel` and `endpointId`, message summaries gain `channel`, and mailbox
  webhooks add `message.channel` and `thread.endpointId`. Both webhook fields are optional, so
  earlier deliveries still decode.

### Breaking: one default sender

An organization has one default sender, and domains no longer carry their own. Omitted-`from` sends
use the request `from`, then the template's `fromDefault`, then the organization default sender,
then the only verified sender.

**Breaking:** `email.setDomainDefaultSender` and `email.clearDomainDefaultSender` are removed, and
domains no longer return `defaultSenderId`. Set the default with `email.setDefaultSender`, which
marks a verified, active sender as the organization default.

```ts
// Before
await samva.email.setDomainDefaultSender({ id: domainId, senderId });

// After
await samva.email.setDefaultSender({ id: senderId });
```

Where a domain's default sender decided the From address, that sender becomes the organization
default, so omitted-`from` sends keep their From.

## samva@0.15.0

### Create a mailbox from one address and a name

**Breaking:** `mailboxes.create` takes one `address` and a `name`.

```ts
// Before
await client.mailboxes.create({
  slug: "support",
  displayName: "Support",
  addresses: [{ address: "support@acme.samva.email" }],
});

// After
await client.mailboxes.create({ address: "support@acme.samva.email", name: "Support" });
```

- `slug` is optional and defaults to the address's local part. If that slug is taken, pass your own.
- A mailbox's `displayName` is now `name` on create, update, and every read. Sender and address
  display names keep `displayName`.
- Add and remove addresses with `mailboxes.createAddress` and `mailboxes.removeAddress`. Choose the
  sending address with `mailboxes.update`.
- Mail from a mailbox with no sender name now shows the mailbox's `name` instead of a bare address.

## samva@0.14.0

### Mailbox storage counts sent mail

Mailbox storage usage includes the sent messages and attachments Samva keeps, not only received
mail.

### Request recipient confirmation before subscribing

Use `client.subscriptions.subscribe` or `samva subscriptions subscribe` to send a confirmation email
from your sender. The recipient joins the selected contact group only after confirming the link.
Choose a published template for the confirmation email, or use the default message.

### Tell outages apart from bad credentials

When Samva can't check a credential because of an outage, the SDK returns `InternalError`. An
invalid, removed, or disabled credential still returns `UnauthorizedError`.

### Breaking: fewer mailbox audit event types

`mailboxes.listEvents` no longer returns `thread.updated`, `draft.created`, or `draft.updated`;
remove those cases from your handlers. Mailbox webhook and notification events are unchanged.

### Render a template publication with real input

`templates.renderPublication` renders one immutable publication against the input you pass and
returns the subject, preheader, HTML, and plain text a send would produce. The input is validated
against the publication's schema as a send validates it, and nothing is sent.

### Breaking: mailbox sends return action receipts

Mailbox sends, replies, forwards, draft sends, and approvals now return `202` with a receipt while
the send is in progress. Replace `status: "sent" | "pending_approval"` checks with `state`:
`approvalRequired`, `queued`, `accepted`, `completed`, `notSent`, or `uncertain`. `messageId` stays
`null` until Samva accepts the message.

A send that is rate limited, waiting on its sender, or waiting on onboarding review no longer fails
with `429`, `503`, or `403`. It is queued and retried until its deadline, and the reason is on
`problem.error`. Policy refusals still return `403`, and validation errors `422`.

Follow a send with `mailboxes.getAction`. A person can stop it before acceptance with `cancelAction`
or resume an eligible ended send with `retryAction`. After a lost response, retry with the same idempotency key
and body to get the same receipt.

### Typed webhook events

Webhook verification returns typed events; use `isKnownEvent` to narrow by `type`. Event types
added after your SDK version still verify, with an untyped payload.

**Breaking:** a known event whose payload doesn't match its type now fails verification. Bounce and
complaint events arrive once per affected recipient, with `recipient` and `occurredAt`, so
deduplicate on `webhook-id` rather than `messageId`.

### Redacted API keys

The Effect client accepts a `Redacted` API key. The Promise client takes a string and doesn't depend
on Effect.

### Deleting a namespace

Delete a namespace's mailboxes, API keys, and webhook endpoints before deleting the namespace.

### Breaking: separate contact lookup from creation

`contacts.findOrCreate` takes `lookup: { type, value }` instead of competing lookup fields and
returns `{ contact, created }`. Put initial attributes in `create`, including `externalId`,
`identities`, and `profile.customFields`. Existing contacts return unchanged with `created: false`;
use `contacts.update` to change them. Conflicting external IDs or addresses return `ConflictError`
(HTTP 409) and roll back creation.

### Inspect contacts and custom fields

`contacts.list` can select defined custom fields with `fields` and filter one field by JSON scalar
equality with `customField` and `customFieldValue`.

`samva contacts list|get` supports search and custom-field inspection, bounded JSON output, and
streaming list pages with `list --all --jsonl`.

## samva@0.13.0

### Breaking: bulk import takes identities and a profile

`contacts.bulkImport` entries match `contacts.create`: send addresses as `identities` and details in
`profile`, instead of top-level `email`, `phone` and name fields. Every entry needs an identity.
`onConflict: "skip" | "update"` replaces `upsertByEmail` and matches on any identity; `"update"`
merges like `contacts.update`.

### Breaking: audiences cover people only

`contactGroups.preview` no longer takes `contactTypes` or `capabilities`, and the `type` and
`engagement.*` conditions are gone. A condition Samva can't evaluate now fails with `422` instead of
being ignored, including on stored audiences that still use these fields.

### Breaking: contact webhooks match the Contact model

`contact.*` webhook data no longer includes `type` or `organizationId`.

### Upgrade mailbox extensions in place

`extensionInstallations.upgrade` moves an installation to a published version while preserving its
identity, credentials, scope, and send mode. Use `dryRun` to review `permissionDiff`, then name each
added grant in `acceptPermissions`. The response includes the source and target versions and a
`versionChange` record for an applied change. A person credential is required.

### Handle mailbox send refusals by type

Mailbox sends, replies, forwards, draft sends, and approval execution preserve `RateLimitedError`
with `retryAfterSeconds` and `OnboardingReviewRequiredError` with its review fields and `nextAction`.
`SenderNotReadyError` identifies a sending identity that is still getting ready and carries a retry
delay when known. These errors are available through the Promise and Effect clients.

### Large attachments upload for you

A request carries at most 4 MiB of inline attachment `content`, so it stays under the API's 6 MB
request limit. `messages.send` and `email.send` upload the largest inline attachments through media
until the rest fit, then send once with their `mediaId`. A failed upload throws `MediaUploadError`.
Media attachments accept any content type, and retrying a send with the same idempotency key
replays it even when the retry uploads the same file again. In `samva/effect`, multi-megabyte
inline `content` no longer overflows the stack while the request is checked.

## samva@0.12.0

### Breaking: the mailbox event stream uses pings

The mailbox event stream no longer sends `heartbeat` frames. The SDK and `samva mailboxes events`
now send `{"kind":"ping"}` every 30 seconds, and the stream answers with `{"kind":"pong"}`. Upgrade
the SDK or CLI before you rely on a long-lived stream: an earlier version reads the silence of a
quiet mailbox as a dropped connection and reconnects about every 90 seconds.

If you read the WebSocket directly, send the ping yourself and treat three silent intervals as a
dropped connection. A live stream also receives a `progress` frame carrying the position it has
passed, at most every 5 minutes; resume from it when nothing is pending. Samva now re-checks an open stream's credential every 5 minutes instead of
every minute, so a revoked key can keep receiving events for up to that long.

## samva@0.11.0

### Mailboxes for agents

`samva.mailboxes` gives an agent or app its own email address: read and label threads, send, reply
and forward, and keep drafts and notes. Grant people and API keys access per mailbox, and hold a
key's outgoing mail for a person's approval (`listActions`, `approveAction`, `denyAction`).
Suspicious inbound mail waits in quarantine for `releaseMessage` or `discardMessage`.

`samva.mailboxes.events({ cursor, mailboxIds })` streams events as an async iterator that
reconnects on its own; save `event.cursor` to resume after a restart. In `samva/effect`,
`Mailboxes.events` is a `Stream`. `samva.extensions` and `samva.extensionInstallations` publish
and install code that runs on mailbox events. See [Mailboxes](https://samva.dev/docs/mailboxes).

### Breaking: lists page by cursor

Lists take `limit` and `cursor` and return `{ items, nextCursor }`; pass `nextCursor` back until it
is `null`. `page`, `offset`, `total` and `pagination` are gone. In `samva/effect`, `list.items()`
and `list.pages()` walk every page. Short lists (attachments, forwarding rules, custom fields,
unsubscribe groups) return `{ items }` without paging.

Three reads that returned every item now return one page: `messages.getEvents` and
`templates.listInputContracts` (previously an array) and `contacts.getGroupMemberships`
(previously `{ groups }`). Read every item with `.items()` in `samva/effect`, or follow
`nextCursor` in the Promise client, which gained `.items()` in 0.30.0.

### Breaking: smaller read models

Lists return summaries and `get` returns the full item; internal fields such as `organizationId`
and `version` are gone.

- **Messages:** read deliveries and bodies with `messages.listDeliveries` and
  `messages.getContent`. `messages.send` returns a receipt.
- **Contacts:** `humanProfile` is now `profile`; addresses live on `identities`.
- **Templates:** the body, input schema and published content come from `templates.get`.
- **Conversations:** `contacts` replaces `participants`; `metrics` is gone.

### Breaking: updates change only what you send

`contacts.update` and `conversations.update` no longer replace lists. Use the `add*` and `remove*`
methods for identities, tags, categories and channels. `metadata` merges by key, and `null`
deletes a key.

### Breaking: consistent names

- Methods take the resource identifier as `id` (was `webhookId`, `groupId` and similar).
- Date filters are `after` and `before` (was `startDate`, `endDate` and `period`).
- `campaigns.archive` replaces delete, and `apiKeys.revoke` replaces `apiKeys.remove`.
- `messages.getEmail` takes `includeDownloadUrls` and returns `downloadUrls`.

### Also new

- **Clearer errors:** every error says what to do next, and invalid requests fail with
  `422 ValidationError` listing each bad field.
- **Skipped recipients:** send receipts list each address Samva did not send to, and why.
- **Feedback:** `samva.feedback.send({ message, category })` tells our team what was confusing,
  broken or missing.

## samva@0.10.0

### Stable Effect 4 support

**Breaking for Effect users:** If you use `samva/effect` or `@samva/webhooks/effect`, upgrade your application's `effect` dependency to `4.0.0` alongside this release. `4.0.0-rc.117` is no longer supported. The Promise SDK and Promise webhook helpers still work without installing Effect.

The Effect SDK preserves the API's string limits for idempotency keys, URLs, template entry paths, and workspace asset paths. The `idempotency-key` header allows at most 255 UTF-16 code units, as counted by JavaScript's `string.length`: 127 emoji plus one ASCII character fits; 128 emoji does not. API limits are unchanged.

The CLI bundles the updated SDK and stable Effect runtime. You can keep your existing commands and configuration.

## samva@0.9.0

### Breaking: workspace open and Save pull outside commits

The SDK removes `templates.reconcileWorkspace` and the guest workspace `reconcile` operation.
The hosted MCP tool `templates_reconcile_workspace` is removed. Reopen the workspace to pull
outside commits, then resolve any reported conflicts with the existing conflict-resolution
operation. Save also pulls before validation and commit.

For CLI projects, `git push` is picked up on the next hosted workspace open. No extra synchronization
call is needed.

## samva@0.8.0

### Breaking: `actorType` says `sender`, not `sender_identity`

A conversation participant sent as one of the organization's senders now reports
`actorType: "sender"`. Existing conversations report the new value too; `"sender_identity"` is gone
from the `actorType` union, so code that matches on it no longer compiles.

### Agents get a contract, a skill and a `templates/` root

- **`@samva/markup`.** Ships `@samva/markup/contract.json` and `generated/reference.md`, generated
  from the compiler: component props, the static-profile forms and the forms it refuses, formatters,
  HTML elements and every diagnostic code with its fix. The `sml` skill ships in the package under
  `skills/sml`. Every compiler finding now comes from one registry of codes
  (`DIAGNOSTIC_CODES`). The generated `sml-*-contract.json` and `sml-*-reference.md` files are
  replaced by these two.
- **Entry root.** New hosted projects, the starter and the gallery use `templates/` as the entry
  root. `emails/` is still accepted for entry paths in the API, the SDK types and the CLI
  (`samva templates add`, `move`, `publish`).

## samva@0.7.0

### Breaking: `sending-status-stale` removed from domain `sending.reason`

A domain's `sending` health reads the sending account's status as SES last reported it. Samva keeps
that status current from SES's own events instead of re-checking it on a timer, so it no longer goes
stale: `sending.reason` drops `sending-status-stale`, and `sending.staleAt` and
`sending.nextRetryAt` are always `null`.

### Every API error is exported from `samva/effect`

`AnalyticsQueryError`, `BrandAddressRequiredError`, `CampaignFooterRequiredError` and
`OnboardingReviewRequiredError` are exported from `samva/effect`, as they already are from `samva`,
so Effect programs can match them by class as well as by `_tag`.

### Breaking: `exempt` removed from onboarding review `decision`

New organizations send on probation instead of waiting for approval. `email.getOnboardingReview`
and `OnboardingReviewRequiredError` report `decision` as `undecided`, `approved` or `rejected`;
`exempt` is gone. The review status gains `trustTier` (`screened`, `probation` or `established`):
an `undecided` organization whose tier is not `screened` can send. A probation send over its hourly,
daily or per-domain limit fails with `RateLimitedError` and `retryAfterSeconds`.

### Mail held for content review

A probation organization's mail can wait for a content review before it sends. The delivery's
`scheduling.waitReason` is then `content-review`, and `scheduling.reviewExpectedAt` says when Samva
expects to decide. `Message` carries the same summary as top-level `waitReason` and
`reviewExpectedAt`: `content-review` when any delivery waits on review, otherwise the first
waiting delivery's reason.

### Several emails in one template project

`templates.addEntry` registers another `.tsx` file in a template project as its own template. The
file does not need to exist yet; publishing fails with `ConflictError` until a commit contains it.
Repeating the call with the same entry path, name and slug returns the existing template.

```ts
const reset = await samva.templates.addEntry({
  projectId: "tproj_abc123",
  entryPath: "emails/reset.tsx",
  name: "Password reset",
  slug: "reset",
});
```

`templates.update` takes `entryPath` to point a template at another file in its project, keeping
its id, slug and publications. `templates.list` filters by `projectId`.

### Images and fonts in a template workspace

`templates.putWorkspaceAsset` writes one png, jpg, jpeg, gif, webp or woff2 file (at most 1 MiB,
sent as base64 in `contentBase64`) into the project workspace as an unsaved file; the next Save
commits it. Pass `replace: false` to add a file and `replace: true` to change one.

### Sendable domains

`email.listDomains({ sendable: "true" })` lists only domains a send can use now.

### Gateway timeouts are typed

A 504 whose body is not a Samva error, such as a proxy's timeout page, now throws
`GatewayTimeoutError` with `retryAfterSeconds` from `Retry-After` instead of `SamvaTransportError`.
Retry with the same idempotency key.

### Breaking: `brands` replaces `design`

Brands hold an organization's brand theme CSS, logos and footer; a template imports one with
`@import "samva:brand";`. The SDK gains `brands` (`Brands` in `samva/effect/brands`) with `list`,
`create`, `get`, `update`, `remove` and `setDefault`, backed by `/v1/brands`.

```ts
const brand = await samva.brands.get({ slug: "acme" });
await samva.brands.update({
  slug: "acme",
  assets: { ...brand.assets, logoUrl: "https://cdn.example.com/logo.png" },
});
```

`brands.update` names the brand by `slug` and renames it with `newSlug`; projects that import
`samva:brand/<old slug>` stop building until they import the new slug.

The `design` resource and the `samva/effect/design` export are removed along with `/v1/design`.
The organization response no longer carries `design`, and `organizations.update` no longer accepts
it. A domain's config gains `brandSlug`, set through `email.updateDomainConfig`; a domain without one
uses the default brand.

Campaigns carry the brand footer: `campaigns.scheduleRun` and campaign sends fail with
`CampaignFooterRequiredError` when the footer is off and the template renders no `BrandFooter`, and
with `BrandAddressRequiredError` when a brand that signs the campaign off has no postal address. An
organization holds at most 12 brands; `brands.create` answers `ConflictError` beyond that.

### Publications record their brand

A template's `brand` names the brand its current publication imports, the brand's `digest` at
build time, and `stale` when the brand has changed since; publishing the same commit again picks up
the change. `templates.publish` and `templates.getPublication` return the brand the publication
was built against, with `rendersFooter` (`every`, `some` or `none`). `templates.publish` takes
`ifCurrentPublicationId` and fails with a conflict, changing nothing, when that publication is no
longer current.

### Create a template with your brand

`templates.create` takes `useBrand` with `galleryTemplateId`: the new project's `theme.css` then
imports the organization's default brand over the starter's look. It defaults to false, and
`useBrand` without a starter is refused.

## samva@0.6.0

### Domain Connect works with Cloudflare

Automatic DNS setup now works on subdomains and with Cloudflare. A setup the DNS provider rejects
returns `status: "failed"` with `errorDescription`.

### Breaking: `DeliveryUnavailableError` replaces `WebhookEnqueueError`

A send Samva cannot hand to delivery returns `503` `DeliveryUnavailableError` with
`retryAfterSeconds`. Nothing was sent; retry with the same `Idempotency-Key`. `isRetryable` covers
it.

### `message.sent` always includes `subject`, `toEmails`, and `providerMessageId`

Each `to`, `cc`, and `bcc` recipient gets its own event.

### Template sends reject inline content

`POST /v1/messages` returns `422` for a template send that also sets `subject`, `html`, or `text`,
matching scheduled sends.

### Breaking: public contract cleanup

- Errors drop `operation`; branch on `_tag`.
- Renamed state values:

  | Field                                                  | Old                                                                         | New                                                                 |
  | ------------------------------------------------------ | --------------------------------------------------------------------------- | ------------------------------------------------------------------- |
  | domain verification `phase` (also in `domain.updated`) | `provider-setup`, `provider-verification`                                   | `provisioning`, `verifying`                                         |
  | domain `health.reason`                                 | `provider-pending`, `provider-failed`, `provider-ownership-action-required` | `verification-pending`, `verification-failed`, `ownership-conflict` |
  | domain `sending.reason`                                | `provider-paused`, `tenant-health-stale`, `tenant-health-unknown`           | `sending-paused`, `sending-status-stale`, `sending-status-unknown`  |
  | health `actionOwner`                                   | `provider`                                                                  | `upstream`                                                          |
  | delivery `scheduling.waitReason`                       | `tenant-health`, `provider-unavailable`                                     | `sending-paused`, `upstream-unavailable`                            |
  | operation `error.code`                                 | `provider-rejected`, `provider-unavailable`                                 | `rejected`, `unavailable`                                           |

- Webhooks no longer accept the `template.*` and `conversation.*` event types, which were never
  sent. An endpoint subscribed only to them is disabled.
- Removed fields: `deliveries[].metadata`, template `compliance`, `enableReceiving`'s `ruleName`,
  the catch-all `receiptRuleName`, and blocked-mail `ipAddress` and `spamScore`.
- `enableCatchAll` returns `{ success }`.

### Requires Effect 4.0.0-rc.117

The Effect SDK and webhook adapter now peer-depend on Effect 4.0.0-rc.117.

### Sends always carry an idempotency key

`email.send` and `messages.send` send an `Idempotency-Key` on every call, generated unless you pass
the `idempotencyKey` option. An `idempotencyKey` in the send input is ignored; move it to the
option.

### `safeVerify` rejects invalid input

`safeVerify` returns `{ verified: false }` only for a failed verification; invalid input, such as an
undefined secret, now throws.

### Contact groups, custom fields, unsubscribe groups, attachments, and analytics

Both clients add these resources (`samva.contactGroups`, `samva.customFields`,
`samva.unsubscribeGroups`, `samva.attachments`, `samva.analytics`, and matching `samva/effect`
modules). Paginated lists expose `.pages()` and `.items()`.

### Breaking: dashboard-only operations removed

`templates.listDashboard` and `organizations.bootstrap` are gone; use `templates.list`.

### `messageIdHeader` is never null

`Message.emailDeliveryDetails[].messageIdHeader` is typed `string`.

### Design updates merge

`PATCH /v1/organizations/current` updates only the `design` sections you send. Send `{}` to clear a
section or `design: null` to clear everything.

### Breaking: billing email and currency move to the billing account

Organizations drop `billingEmail` and `defaultCurrency`, and `organizations.update` no longer
accepts them. `organizations.getUsage` reports the billing account's currency; `overageCost` is
`null` outside USD.

### Breaking: `readWebhookHeaders` throws on a missing signing header

It throws `InvalidWebhookHeadersError`, whose new `header` field names the missing header, instead
of returning `""`. `verify` accepts `null` or `undefined` header values, so drop `?? ""` fallbacks.

### Template workspace resources hold 1–32 files

Out-of-range resources fail validation instead of returning a conflict.

### Deliverability covers the last 24 hours; list rows gain a 14-day series

Sender and domain `bounceRate` and `complaintRate` now cover the last 24 hours, with the send count
in `windowSends`. Domain, sender, and campaign list rows gain `series`, 14 days of daily sends.
Contact lists gain a `color`.

## samva@0.5.0

### Control domain warm-up from the SDK

Create and manage domain warm-up plans and approved campaign batches, inspect the domain's
reputation window and decision history, and see why a campaign run is waiting for more capacity.

## samva@0.4.0

### Breaking: send schema-validated input to executable email publications

Template sends now validate `email.templateData` against the selected publication's input contract
and render an immutable executable. Use `email.templateId` with `email.publicationId` to select an
exact publication, or with `email.inputContractId` to select the latest publication matching that
contract. These selectors are mutually exclusive. Successfully persisted delivery content is reused
on retries.

Update existing email source to `defineEmail`, publish it with the matching authoring toolchain,
and regenerate caller types with `samva templates types`. Old publication references must be
replaced after republishing; old HTML snapshots cannot serve as executable publications. Generated
SDK operations expose input contracts and the template catalog used for typed caller integration.

### Name the layer behind a 500, 502, or 504

A `500` used to arrive with an empty body, so the SDK surfaced it as a generic transport error and
the CLI printed a bare status. It now carries the same flat `InternalError` body every other API
error uses, so `samva` throws the typed, retryable `InternalError` and the CLI prints its message.

A `504` now carries a `GatewayTimeoutError` body and a `Retry-After` header instead of nothing, so a
client can tell a request that ran out of time from one that was refused.

Both responses also carry `x-samva-error-layer`, naming `sql`, `deadline`, or `provider` — the
database, the API's time limit, or a service Samva calls. See the
[error reference](https://samva.dev/docs/developers/error-reference) for the retry guidance.

### Preserve account-wide DNS grants when domains disconnect

Account-wide DNS connections now expose their excluded domains in the public API contract, so a
single domain can disconnect without revoking the provider authorization shared by other domains.

### Identify first-party API clients in developer logs

The TypeScript Promise and Effect SDKs now identify their surface and package version on API
requests. The Samva CLI identifies itself as the outermost caller, so developer logs and operational
telemetry can distinguish CLI traffic from direct SDK use.

### Connect DNS providers without account IDs

Cloudflare authorization now discovers the account that owns the requested domain after OAuth or
API-token consent. Vercel Integration continues to let Vercel select the personal or team context;
manual team IDs remain available only for the Vercel API-token fallback.

### Adopt DomainKit's standard provider connection routes

DNS provider authorization now runs through DomainKit's host-mounted start and callback routes.
The legacy domain-provisioning authorization endpoints are removed from the public API and SDK.

### Make sender lifecycle operations replay-safe

Sender creation now supports stable idempotency keys and reports provider provisioning separately
from mailbox verification. Sender deletion remains observable until provider cleanup finishes, and
the CLI now displays the provider lifecycle for sender records.

### Support Effect 4.0.0-rc.112

The Effect SDK and webhook adapter now target the exact Effect 4.0.0-rc.112 peer.

## samva@0.3.0

### Attach uploaded files to email sends

Email sends can now reference completed uploads by `mediaId`. Remote URL attachments are no longer
supported. Upload and complete the file first, then pass its `mediaId` when sending.

### Use the latest email API types

Generated clients now match the current email API, including nullable creator fields for historical
records.

### Support Effect 4.0.0-rc.111

The Effect SDK now requires `effect@4.0.0-rc.111`.

### Remove unavailable options from generated clients

Generated request types, autocomplete, and API documentation now expose only available email
features.

## samva@0.2.0

### Choose Domain Connect setup mode explicitly

Domain Connect eligibility and apply URLs require an explicit `mode`.
The value is `send-only` or `send-and-receive`.
Manual DNS records remain available for either mode.

### Stage sending domains before provider verification

Email domains now expose exact DNS instructions and a typed verification lifecycle before provider provisioning begins. SDK and CLI consumers can read stored verification state and explicitly advance verification without a read causing provider mutations.

### Add automatic Custom Tracking Domain setup

The SDK adds Domain Connect operations for a custom tracking domain.
`email.getCustomTrackingDomainConnect` reports eligibility.
`email.buildCustomTrackingDomainConnectApplyUrl` builds the signed apply URL.
`email.completeCustomTrackingDomainConnect` completes the registrar return.
Manual CNAME records remain available.

### Rename branded tracking to custom tracking

Email domain tracking APIs use custom-tracking operations, types, and paths.
The SDK removes branded-tracking names.

### Handle domain provisioning rate limits

`email.provisionDomain` can return `RateLimitedError` when the API responds 429.
The Promise client and the Effect client both type that error.

## samva@0.1.1

### Release the 0.1.1 package family

The SDK, webhook verifier, CLI, markup compiler, and Vite plugin publish together at 0.1.1.

`@samva/webhooks` verifies Standard Webhooks for Promise applications and Effect applications.
`samva/webhooks` re-exports that verifier.

CLI validation for templates, webhooks, and email tracking uses the same OpenAPI schemas as this
SDK.

## samva@0.1.0

### The first send

This is the first public release of the Samva SDK and CLI.

`samva` ships two clients over one contract. The Promise client at `samva/promises` is generated
from the published OpenAPI spec. The Effect client at `samva/effect` is a native Effect API. It
does not wrap the Promise client. You narrow tagged errors with `catchTag`. The Effect client ships
branded identifiers and Layer-based services. `samva/webhooks` and `samva/webhooks/effect` verify
signed, idempotent webhook deliveries.

The SDK covers the Samva email platform. Sends use the `messages.send` payload, which selects the
channel. The SDK also manages scheduled messages, versioned server-side templates, domains, senders,
contacts, webhook endpoints, and usage readback.

`@samva/cli` drives the same platform from the terminal. That selector package is published on npm.
