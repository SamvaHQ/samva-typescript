# Samva TypeScript packages

The source of Samva's TypeScript packages on npm:

| Package                                                            | Directory           | What it is                                                                                                    |
| ------------------------------------------------------------------ | ------------------- | ------------------------------------------------------------------------------------------------------------- |
| [`samva`](https://www.npmjs.com/package/samva)                     | `packages/sdk`      | TypeScript SDK for the Samva email and WhatsApp API, with Promise and Effect clients and hosted agent modules |
| [`@samva/webhooks`](https://www.npmjs.com/package/@samva/webhooks) | `packages/webhooks` | Runtime-neutral verification for Samva webhook deliveries                                                     |

## Quick start

```sh
npm install samva
```

```ts
import { createClient } from "samva";

const samva = createClient({ apiKey: process.env.SAMVA_API_KEY! });

const { id } = await samva.email.send({
  from: { email: "hello@yourdomain.com" },
  to: "ada@example.com",
  subject: "Hello",
  text: "Hello from Samva.",
});

console.log("Accepted:", id);
```

Use an authorized hosted address or one on a verified domain. Run the file with
`node send.ts` on Node.js 24 or newer. [Send your first email](https://samva.dev/docs/developers)
continues with delivery status, webhooks, and replies, and each package's README covers the rest of
its API.

## Migrate from `@samva/mailbox`

Replace a hosted mailbox extension with an [agent module](https://samva.dev/docs/agents/code).
Install `samva` and `effect`, import `defineAgent` from `samva/agent` and move the handler
into `events["mailbox.message.received"]`. Select the intended mailbox endpoint in the manifest.
For local tests import `runAgent` and `runEval` from `samva/agent/test` and supply a fake context.

For a handler on your own server, install `@samva/webhooks` and import `verifyRequest`
and `isKnownEvent` there. [Verify the raw request](https://samva.dev/docs/platform/webhooks)
before dispatch. Current SDK releases do not export the old `samva/mailbox` subpaths.

## This repository

Samva's release process publishes each release's source here, exactly as it is built and published
to npm, and tags every version as `<package>@<version>`, such as `samva@0.68.0` or `@samva/webhooks@0.68.0`. The packages are
generated from Samva's API description and built in Samva's own repository, where `workspace:` and
`catalog:` dependency versions resolve, so they do not build here. The manifests published to npm
carry the resolved versions.

The SDK and the webhook types are generated from the public OpenAPI description in
[SamvaHQ/samva-openapi](https://github.com/SamvaHQ/samva-openapi).

Issues and pull requests are welcome; [CONTRIBUTING.md](./CONTRIBUTING.md) explains how a pull
request reaches a release. See [SECURITY.md](./SECURITY.md) for vulnerabilities.

## License

MIT
