import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { requestNansenExample } from "./nansen-adapter.mjs";
import { resolveAdvisory, reviewExamplePacket } from "./non-production-policy.mjs";

const fixture = JSON.parse(await readFile(new URL("./mock-data/intelligence-packet.synthetic.json", import.meta.url)));

test("the synthetic demo resolves an advisory finding to its source", () => {
  const output = JSON.parse(execFileSync(process.execPath, ["examples/offline-demo.mjs"]));
  assert.equal(output.exampleReview, "DEMO_ONLY");
  assert.equal(output.advisory.sourcePacketId, fixture.id);
  assert.equal(output.advisory.advisoryOnly, true);
  assert.deepEqual(output.advisory.findings[0].evidenceIds, [fixture.evidence[0].id]);
  assert.deepEqual(output.sources, [fixture.evidence[0]]);
});

test("unlinked findings cannot support an advisory", async () => {
  const advisory = JSON.parse(await readFile(new URL("./mock-data/advisory.synthetic.json", import.meta.url)));
  assert.deepEqual(resolveAdvisory(fixture, { ...advisory, sourcePacketId: "unrelated" }), []);
  advisory.findings[0].evidenceIds.push("missing");
  assert.deepEqual(resolveAdvisory(fixture, advisory), []);
});

test("incomplete, ambiguous or stale observations require review", () => {
  const [valid] = fixture.evidence;
  for (const bad of [null, { freshness: "fresh" }, { ...valid, source: " " }, { ...valid, id: "" },
    { ...valid, freshness: "stale" }, { ...valid, observedAt: "yesterday" }, { ...valid, attributes: [] },
    { ...valid, attributes: { nested: {} } }]) {
    assert.equal(reviewExamplePacket({ ...fixture, evidence: [bad] }), "REVIEW_EXAMPLE");
  }
  assert.equal(reviewExamplePacket({ ...fixture, evidence: [valid, valid] }), "REVIEW_EXAMPLE");
  assert.equal(reviewExamplePacket({ ...fixture, evidence: [] }), "REVIEW_EXAMPLE");
});

test("the example refuses redirects and off-origin URLs", async () => {
  let calls = 0;
  const options = { apiKey: "synthetic", fetchImpl: async (url, init) => {
    calls++;
    assert.equal(url.origin, "https://api.nansen.ai");
    assert.equal(init.redirect, "error");
    return Response.json({ synthetic: true });
  } };
  await assert.rejects(requestNansenExample("//example.invalid", {}, options));
  await requestNansenExample("/example", {}, options);
  assert.equal(calls, 1);
});
