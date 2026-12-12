# How the demo checks evidence

A finding points to one or more observations by ID. The [example policy](../examples/non-production-policy.mjs) checks the observations before resolving those references.

```mermaid
flowchart LR
  A[Observation packet] --> C[Check evidence and references]
  B[Advisory packet] --> C
  C -->|Links resolve| D[Show supporting observations]
  C -->|Missing or invalid evidence| E[Flag for review]
```

The observation IDs must be unique. Each record needs a source, a valid observation time, a fresh label and simple attributes. The advisory must reference the same packet and every finding must link to existing evidence.

The offline example reads the freshness label from the fixture. It does not query a live source or calculate market freshness. A successful check establishes that the example links resolve.
