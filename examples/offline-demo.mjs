import { readFile } from "node:fs/promises";
import { resolveAdvisory } from "./non-production-policy.mjs";

const fixtureUrl = new URL("./mock-data/intelligence-packet.synthetic.json", import.meta.url);
const packet = JSON.parse(await readFile(fixtureUrl, "utf8"));
const advisoryUrl = new URL("./mock-data/advisory.synthetic.json", import.meta.url);
const advisory = JSON.parse(await readFile(advisoryUrl, "utf8"));
const sources = resolveAdvisory(packet, advisory);

console.log(JSON.stringify({
  packetId: packet.id,
  classification: packet.synthetic ? "synthetic" : "unspecified",
  evidenceCount: Array.isArray(packet.evidence) ? packet.evidence.length : 0,
  advisory,
  sources,
  exampleReview: sources.length ? "DEMO_ONLY" : "REVIEW_EXAMPLE",
}, null, 2));
