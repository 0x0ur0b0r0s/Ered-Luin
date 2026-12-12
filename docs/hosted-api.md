# Using the packet types locally

The [TypeScript declarations](../packages/sdk/index.d.ts) describe the offline examples. They include no client, authentication flow or hosted endpoint.

| Type | Purpose |
| --- | --- |
| `EvidenceRecord` | A single observation with its source, time, freshness label and attributes |
| `EvidencePacket` | A group of observations with a packet ID |
| `IntelligenceFinding` | A statement and the IDs of supporting observations |
| `IntelligencePacket` | An advisory summary and findings linked to one evidence packet |

The declarations describe the expected shape. The [example policy](../examples/non-production-policy.mjs) checks the references at runtime. Follow the [walkthrough](buildathon.md) to try both valid and incomplete inputs.
