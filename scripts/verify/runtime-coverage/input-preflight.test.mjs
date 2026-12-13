import assert from "node:assert/strict";
import { test } from "node:test";
import { reviewRuntimeInput } from "./input-preflight.mjs";
const sha = "a".repeat(64);
const sample = { origin: "official", kind: "single-tool", channel: "immutable",
  expectedSha256: sha, observedSha256: sha, arch: "arm64",
  usesPresetCredentials: false, remoteDesktop: false, privilegeChanges: false };

test("complete single-tool metadata is ready for local review, not runtime certification", () => {
  assert.deepEqual(reviewRuntimeInput(sample, "arm64"), { readyForLocalReview: true, issues: [] });
});
test("rejects all four bundle decision patterns with supplied fixture metadata", () => {
  const fixtures = [
    [{ usesPresetCredentials: true }, "credential-posture-unverified"],
    [{ kind: "tool-bundle" }, "bundle-not-allowed"],
    [{ channel: "latest", remoteDesktop: true }, "mutable-artifact"],
    [{ origin: "third-party", arch: "unknown" }, "unreviewed-origin"],
  ];
  for (const [input, issue] of fixtures) {
    const r = reviewRuntimeInput({ ...sample, ...input }, "arm64");
    assert.equal(r.readyForLocalReview, false);
    assert.ok(r.issues.includes(issue));
  }
});
test("missing and mismatched checksums cannot pass", () => {
  assert.ok(reviewRuntimeInput({ ...sample, expectedSha256: undefined }, "arm64").issues.includes("digest-evidence-missing"));
  assert.ok(reviewRuntimeInput({ ...sample, observedSha256: sha + "\n" }, "arm64").issues.includes("digest-evidence-missing"));
  assert.ok(reviewRuntimeInput({ ...sample, observedSha256: "b".repeat(64) }, "arm64").issues.includes("digest-mismatch"));
});
test("desktop architecture and omitted posture fields cannot satisfy ARM64", () => {
  const r = reviewRuntimeInput({ ...sample, arch: "x86_64", remoteDesktop: undefined, privilegeChanges: true }, "arm64");
  assert.deepEqual(r.issues, ["architecture-unverified-or-mismatched", "remote-desktop-posture-unverified", "privilege-posture-unverified"]);
});
test("invalid records and targets reject", () => {
  assert.throws(() => reviewRuntimeInput([], "arm64"), TypeError);
  assert.throws(() => reviewRuntimeInput(sample, "unknown"), TypeError);
});
