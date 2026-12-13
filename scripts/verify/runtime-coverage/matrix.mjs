const valid = (r) => r && typeof r === "object" &&
  ["revision", "lane", "platform", "arch", "environment"].every(
    (k) => typeof r[k] === "string" && r[k].trim().length > 0 && r[k].length <= 256,
  );
const key = (r) => JSON.stringify([r.revision, r.lane, r.platform, r.arch, r.environment]);

/** Match recorded QA outcomes to exact requested test lanes; no runtime discovery. */
export function reviewRuntimeCoverage(required, observed) {
  if (![required, observed].every((rows) => Array.isArray(rows) && rows.length <= 4096) || !required.length) {
    throw new TypeError("Invalid coverage matrix");
  }
  const expected = new Set();
  const index = new Map();
  for (const row of required) {
    if (!valid(row) || expected.has(key(row))) throw new TypeError("Invalid or duplicate requirement");
    expected.add(key(row));
  }
  for (const row of observed) {
    if (!valid(row) || index.has(key(row)) || !["passed", "failed", "skipped"].includes(row.status) ||
        typeof row.evidence !== "string" || !row.evidence.trim() || row.evidence.length > 2048) {
      throw new TypeError("Invalid or duplicate result");
    }
    index.set(key(row), row);
  }
  const results = required.map((row) => {
    const found = index.get(key(row));
    return { ...row, status: found?.status ?? "unverified", evidence: found?.evidence ?? null };
  });
  return { allRequiredPassed: results.every((r) => r.status === "passed"), results };
}
