const text = (v) => typeof v === "string" && v.trim().length > 0;
const record = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
const number = (v) => typeof v === "number" && Number.isFinite(v) && v >= 0;
const date = (v) => text(v) && Number.isFinite(Date.parse(v));

function indexRows(rows, key, valid) {
  if (!Array.isArray(rows)) throw new TypeError("Expected an array");
  const map = new Map();
  for (const row of rows) {
    if (!record(row) || !text(row[key]) || !valid(row) || map.has(row[key])) {
      throw new TypeError(`Invalid or duplicate ${key}`);
    }
    map.set(row[key], row);
  }
  return map;
}

/** Structural citation QA only; does not decide whether a claim is true. */
export function reviewClaims(evidence, claims) {
  const sources = indexRows(evidence, "id", (row) => text(row.source) && date(row.observedAt));
  const items = indexRows(claims, "id", (row) => text(row.statement) && Array.isArray(row.evidenceIds));
  const results = Array.from(items.values(), (claim) => {
    const missing = claim.evidenceIds.filter((id) => !text(id) || !sources.has(id));
    return {
      id: claim.id,
      status: claim.evidenceIds.length === 0 ? "uncited" : missing.length ? "unresolved" : "references-resolve",
      missing,
    };
  });
  return { referencesComplete: results.length > 0 && results.every((r) => r.status === "references-resolve"), results };
}

/** Compare only like-for-like, caller-provided marketing measurements. */
export function compareSnapshots(before, after) {
  if (![before, after].every((s) => record(s) && text(s.subject) && date(s.observedAt))) {
    throw new TypeError("Invalid snapshot identity or date");
  }
  if (before.subject !== after.subject || Date.parse(before.observedAt) >= Date.parse(after.observedAt)) {
    throw new TypeError("Require the same subject and chronological snapshots");
  }
  const valid = (r) => text(r.unit) && text(r.scope) && text(r.method) && (r.value === null || number(r.value));
  const a = indexRows(before.metrics, "id", valid);
  const b = indexRows(after.metrics, "id", valid);
  return Array.from(new Set([...a.keys(), ...b.keys()]), (id) => {
    const x = a.get(id), y = b.get(id);
    const comparable = x && y && x.unit === y.unit && x.scope === y.scope && x.method === y.method;
    const known = comparable && x.value !== null && y.value !== null;
    return {
      id, before: x?.value ?? null, after: y?.value ?? null,
      status: !x || !y ? "unknown" : !comparable ? "incomparable" : !known ? "unknown" : "comparable",
      delta: known ? y.value - x.value : null,
    };
  });
}
