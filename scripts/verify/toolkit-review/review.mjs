const statuses = new Set(["verified", "unverified", "unsupported"]);

/** Compare explicitly supplied tool QA records, without inspecting or starting tools. */
export function summarizeToolReview(records) {
  if (!Array.isArray(records) || records.length > 4096) throw new TypeError("Invalid review size");
  const ids = new Set();
  const totals = { verified: 0, unverified: 0, unsupported: 0 };
  for (const row of records) {
    if (!row || typeof row.id !== "string" || !row.id.trim() || row.id.length > 256 || ids.has(row.id) || !statuses.has(row.status)) throw new TypeError("Invalid or duplicate review record");
    if (row.status === "verified" && (typeof row.evidence !== "string" || !row.evidence.trim())) throw new TypeError("Verified status requires an evidence reference");
    ids.add(row.id);
    totals[row.status] += 1;
  }
  return { total: records.length, ...totals, allRecordedVerified: records.length > 0 && totals.verified === records.length };
}
