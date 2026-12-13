const sha256 = /^[0-9a-f]{64}$/i;

const validIdentity = (value) =>
  value !== null &&
  typeof value === "object" &&
  !Array.isArray(value) &&
  typeof value.sha256 === "string" &&
  value.sha256.length === 64 &&
  sha256.test(value.sha256) &&
  Number.isSafeInteger(value.bytes) &&
  value.bytes >= 0;

/** Compare independently trusted release metadata with observed artifact facts. */
export const compareReleaseIdentity = (expected, observed) => {
  if (!validIdentity(expected) || !validIdentity(observed)) {
    return { status: "unknown", reason: "invalid_or_missing_identity" };
  }
  const digestMatches = expected.sha256.toLowerCase() === observed.sha256.toLowerCase();
  const sizeMatches = expected.bytes === observed.bytes;
  return {
    status: digestMatches && sizeMatches ? "match" : "mismatch",
    digestMatches,
    sizeMatches,
  };
};

function indexInventory(rows) {
  if (!Array.isArray(rows) || rows.length > 4096) throw new TypeError("Invalid inventory size");
  const index = new Map();
  for (const row of rows) {
    if (!validIdentity(row) || typeof row.id !== "string" || !row.id.trim() || row.id.length > 256 || index.has(row.id)) {
      throw new TypeError("Invalid or duplicate artifact identity");
    }
    index.set(row.id, row);
  }
  return index;
}

/** Compare named release records only; never opens, executes or modifies files. */
export function compareReleaseInventory(expected, observed) {
  const a = indexInventory(expected);
  const b = indexInventory(observed);
  if (a.size === 0) throw new TypeError("Expected inventory must not be empty");
  const artifacts = Array.from(new Set([...a.keys(), ...b.keys()]), (id) => {
    if (!a.has(id)) return { id, status: "unexpected" };
    if (!b.has(id)) return { id, status: "missing" };
    return { id, ...compareReleaseIdentity(a.get(id), b.get(id)) };
  });
  return { matchesExpectedInventory: artifacts.every((row) => row.status === "match"), artifacts };
}
