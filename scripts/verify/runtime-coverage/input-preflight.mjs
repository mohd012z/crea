const sha256 = /^[a-f0-9]{64}$/i;
const validDigest = (value) => typeof value === "string" && value.length === 64 && sha256.test(value);
const knownArch = new Set(["arm64", "x86_64"]);

/** Review supplied records only. Does not fetch, install, or execute anything. */
export function reviewRuntimeInput(record, targetArch) {
  if (!record || typeof record !== "object" || Array.isArray(record) || !knownArch.has(targetArch)) {
    throw new TypeError("Expected one runtime input record and a supported target architecture");
  }
  const issues = [];
  if (record.origin !== "official" && record.origin !== "first-party") issues.push("unreviewed-origin");
  if (record.kind !== "single-tool" && record.kind !== "qa-fixture") issues.push("bundle-not-allowed");
  if (record.channel !== "immutable") issues.push("mutable-artifact");
  if (!validDigest(record.expectedSha256) || !validDigest(record.observedSha256)) {
    issues.push("digest-evidence-missing");
  } else if (record.expectedSha256.toLowerCase() !== record.observedSha256.toLowerCase()) {
    issues.push("digest-mismatch");
  }
  if (record.arch !== targetArch) issues.push("architecture-unverified-or-mismatched");
  if (record.usesPresetCredentials !== false) issues.push("credential-posture-unverified");
  if (record.remoteDesktop !== false) issues.push("remote-desktop-posture-unverified");
  if (record.privilegeChanges !== false) issues.push("privilege-posture-unverified");
  return { readyForLocalReview: issues.length === 0, issues };
}
