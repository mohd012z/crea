const id = (value) => typeof value === "string" && value.length <= 256 && value.trim() === value && value.length > 0;
const fingerprint = (value) => typeof value === "string" && /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/i.test(value) && [40, 64].includes(value.length);

function index(rows, validate) {
  if (!Array.isArray(rows) || rows.length > 4096) throw new TypeError("Invalid source records");
  const result = new Map();
  for (const row of rows) {
    if (!row || !id(row.id) || !validate(row) || result.has(row.id)) throw new TypeError("Invalid or duplicate source record");
    result.set(row.id, row);
  }
  return result;
}

/** Review supplied source metadata against an independently approved baseline. */
export function reviewSourcePolicy(approved, observed) {
  const baseline = index(approved, (r) => id(r.suite) && fingerprint(r.signer));
  if (!baseline.size) throw new TypeError("Empty approved baseline");
  const actual = index(observed, (r) => id(r.suite) && (r.signer === null || fingerprint(r.signer)) && ["verified", "unverified", "failed"].includes(r.verification));
  const results = Array.from(new Set([...baseline.keys(), ...actual.keys()]), (key) => {
    const a = baseline.get(key), b = actual.get(key);
    let status;
    if (!a) status = "unapproved";
    else if (!b) status = "missing";
    else if (b.verification === "failed" || a.suite !== b.suite || (b.signer !== null && a.signer.toLowerCase() !== b.signer.toLowerCase())) status = "mismatch";
    else if (b.verification !== "verified" || b.signer === null) status = "unverified";
    else status = "record-match";
    return { id: key, status };
  });
  return { allRecordsMatch: results.every((r) => r.status === "record-match"), results };
}
