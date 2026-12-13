const sha256 = /^[0-9a-f]{64}$/i;

const validIdentity = (value) =>
  value !== null &&
  typeof value === "object" &&
  typeof value.sha256 === "string" &&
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
