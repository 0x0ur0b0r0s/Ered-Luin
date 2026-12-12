# Ered Luin

Trace an advisory finding back to the observation that supports it. The examples use synthetic data and leave the decision to the reader.

## Run the offline demo

Use Node.js 20 or newer. No installation, credentials or network access are required.

```sh
npm run demo
npm test
```

Look for `synthetic-observation-001` in both the finding's `evidenceIds` and the returned `sources`. The sample returns `DEMO_ONLY` when all links resolve. Missing, stale, malformed or ambiguous evidence produces `REVIEW_EXAMPLE`. Neither result authorizes a transaction.

## Explore the example

- [Project walkthrough](docs/buildathon.md)
- [How the links are checked](docs/architecture-overview.md)
- [Packet types and local use](docs/hosted-api.md)
- [Synthetic observation packet](examples/mock-data/intelligence-packet.synthetic.json) and [advisory](examples/mock-data/advisory.synthetic.json)

## Optional Nansen example

The [request adapter](examples/nansen-adapter.mjs) is separate from the offline demo. An explicit request uses the caller's Nansen account and may consume credits. The tests use a simulated response.

Keep `NANSEN_API_KEY` in the process environment. Never include a key, provider response, personal information or wallet details in examples, issues or screenshots. Consult [Nansen authentication](https://docs.nansen.ai/getting-started/authentication) before making a request.

The fixtures are educational examples. They provide no market evidence or investment advice.
