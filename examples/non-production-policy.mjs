function hasText(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function validObservation(item) {
  return hasText(item?.id) && hasText(item.source) && item.freshness === "fresh" &&
    hasText(item.observedAt) && Number.isFinite(Date.parse(item.observedAt)) &&
    item.attributes !== null && typeof item.attributes === "object" && !Array.isArray(item.attributes) &&
    Object.values(item.attributes).every(value =>
      value === null || typeof value === "string" || typeof value === "boolean" || Number.isFinite(value));
}

/**
 * A tiny documentation example. This has no transaction or execution hooks
 * and is not the production policy implementation.
 */
export function reviewExamplePacket(packet) {
  if (!packet || !Array.isArray(packet.evidence) || packet.evidence.length === 0) {
    return "REVIEW_EXAMPLE";
  }

  const ids = new Set();
  for (const item of packet.evidence) {
    if (!validObservation(item) || ids.has(item.id)) return "REVIEW_EXAMPLE";
    ids.add(item.id);
  }

  return "DEMO_ONLY";
}

export function resolveAdvisory(packet, advisory) {
  if (reviewExamplePacket(packet) !== "DEMO_ONLY" || !hasText(packet.id) ||
      advisory?.sourcePacketId !== packet.id || advisory.advisoryOnly !== true ||
      !hasText(advisory.summary) || !Array.isArray(advisory.findings) || !advisory.findings.length) {
    return [];
  }
  const evidence = new Map(packet.evidence.map(item => [item.id, item]));
  const ids = new Set();
  for (const finding of advisory.findings) {
    if (!hasText(finding?.id) || !hasText(finding.statement) ||
        !Array.isArray(finding.evidenceIds) || !finding.evidenceIds.length) return [];
    for (const id of finding.evidenceIds) {
      if (!evidence.has(id)) return [];
      ids.add(id);
    }
  }
  return Array.from(ids, id => evidence.get(id));
}
