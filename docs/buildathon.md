# Ered Luin Buildathon walkthrough

A reader should be able to check the source of a claim without guessing which observation it describes. This demo makes that connection visible in a small, synthetic example.

1. Open the [observation packet](../examples/mock-data/intelligence-packet.synthetic.json). Find the observation ID, source and timestamp.
2. Open the [advisory](../examples/mock-data/advisory.synthetic.json). Match its `sourcePacketId` to the packet and its finding's `evidenceIds` to the observation.
3. Run `npm run demo` from the repository root. Compare the returned `sources` with the finding.
4. Run `npm test` to see how the example handles missing links, duplicate IDs and stale observations.

All inputs are synthetic. The [offline demo](../README.md) makes no external requests and executes no transactions.
