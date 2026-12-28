# `@samva/webhooks`

Verify signed Samva webhook deliveries in Node.js, Bun, Cloudflare Workers, and other Web
Crypto-compatible runtimes.

```ts sdk-typecheck-skip="Handler fragment uses the incoming request and application persistence and suppression functions"
import { isKnownEvent, verifyRequest } from "@samva/webhooks";

const verified = await verifyRequest(request, process.env.SAMVA_WEBHOOK_SECRET!);
if (isKnownEvent(verified.event) && verified.event.type === "message.bounced") {
  const { channel, organizationId, messageId, recipient, occurredAt } = verified.event.data;
  if (channel === "email") {
    await transaction(async (tx) => {
      if (await tx.insertIfAbsent(organizationId, verified.id)) {
        await tx.suppressRecipient({ organizationId, messageId, recipient, occurredAt });
      }
    });
  }
}
```

Use your own transaction and a unique event ID. Roll back the insert and the local effect
together on failure. For an external effect, commit a pending job and resume with that ID.
Never suppress other addresses listed in `toEmails`.

Verification reads the exact request body, validates the Standard Webhooks signature and replay
window and the event-specific payload, and returns `{ id, event }`. `verified.id` matches the `webhook-id` header. Preserve the raw
request body and keep the signing secret on the server.

Effect applications can use the optional Effect entrypoint:

```ts
import * as Webhooks from "@samva/webhooks/effect";
import { Effect } from "effect";

export async function verifyEvent(request: Request, secret: string) {
  const program = Webhooks.verifyRequest(request, secret).pipe(
    Effect.map((verified) => verified.event),
  );
  return Effect.runPromise(program);
}
```

Install the `effect` version this package lists in `peerDependencies` when using that entrypoint.

`VerifiedWebhook.event` is a `WebhookEvent`: a known `SamvaWebhookEvent` or an
`UnknownWebhookEvent` with `type: string` and `data: unknown`. Call `isKnownEvent(event)` before
branching on `event.type` to narrow known payloads. Per-event types such as `MessageBouncedPayload`
and `ContactUnsubscribedPayload` are exported from both entrypoints.

Signature verification is the authenticity gate. Signed new event types pass through as untyped
events; extra envelope and payload fields are accepted and preserved. Only malformed envelopes or
invalid payloads for known event types fail with `MalformedWebhookPayloadError`. Update the package
to gain types for new events. Bounce and complaint events publish once per affected address, each
with its own `webhook-id`; deduplicate using that ID rather than `messageId`.

A known event type can also carry a string value your package version does not list, such as a new
`errorCode`. It verifies, and the types accept any string beside the known values, so give each
`switch` on such a value a `default` branch. The Effect schemas type these fields as `string`. A
value that tells payload shapes apart, such as `data.channel` on `message.failed`, accepts only the
listed values.

For separate decoding, import `MessageBouncedEventSchema` or `SamvaWebhookEventSchema` from
`@samva/webhooks/schemas` (or the Effect entrypoint) and use `Schema.decodeUnknownSync`.
`WebhookEventJsonSchemas` exports the same wire contracts for JSON Schema validators.

Signing secrets are `whsec_` followed by Base64-encoded secret bytes. Copy the entire secret from
Samva; the suffix is Base64, not hex or Base64url.

## Test your handler

`generateWebhookSecret` and `signWebhook` produce the same signed bytes Samva sends, so a test can
exercise the success path and the failing-signature path without a live delivery. The fixture below
uses an event type the package does not know, which passes through as an untyped event; a known type
needs a payload that matches its schema.

```ts
import {
  generateWebhookSecret,
  InvalidWebhookHeadersError,
  safeVerify,
  signWebhook,
  verify,
  WebhookSignatureError,
} from "@samva/webhooks";

const secret = generateWebhookSecret();
const body = JSON.stringify({
  type: "example.test",
  timestamp: new Date().toISOString(),
  data: { note: "fixture" },
});
const id = "evt_test_1";
const timestamp = Math.floor(Date.now() / 1000);
const signature = await signWebhook({ body, id, timestamp, secret });
const delivery = { body, id, timestamp: String(timestamp), signature, secret };

await verify(delivery); // resolves { id, event }

// A body changed by one byte fails the signature check.
await verify({ ...delivery, body: `${body} ` }).catch((error) => {
  console.log(error instanceof WebhookSignatureError); // true
});

// An absent header fails before the signature is read.
await verify({ ...delivery, signature: undefined }).catch((error) => {
  console.log(error instanceof InvalidWebhookHeadersError); // true
});

// safeVerify returns the failure instead of rejecting.
console.log((await safeVerify({ ...delivery, body: `${body} ` })).verified); // false
```

In an HTTP test, send the same `webhook-id`, `webhook-timestamp`, and `webhook-signature` header
values (the `WEBHOOK_*_HEADER` constants) with the signed body, then repeat the request with a
changed body and expect your handler to answer `4xx`.
