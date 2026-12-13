import assert from "node:assert/strict";
import { test } from "node:test";
import { reviewRuntimeCoverage } from "./matrix.mjs";

const lane = { revision: "fixture-a", lane: "build", platform: "android", arch: "arm64", environment: "physical" };
const pass = { ...lane, status: "passed", evidence: "fixture-report" };

test("exact required lane passes", () => {
  assert.equal(reviewRuntimeCoverage([lane], [pass]).allRequiredPassed, true);
});
test("different architectures, environments, revisions and lanes do not establish coverage", () => {
  for (const diff of [{ arch: "x64" }, { environment: "emulator" }, { revision: "fixture-b" }, { lane: "unit" }]) {
    const result = reviewRuntimeCoverage([lane], [{ ...pass, ...diff }]);
    assert.equal(result.allRequiredPassed, false);
    assert.equal(result.results[0].status, "unverified");
  }
});
test("failed, skipped and missing results are not passes", () => {
  for (const status of ["failed", "skipped"]) {
    assert.equal(reviewRuntimeCoverage([lane], [{ ...pass, status }]).results[0].status, status);
    assert.equal(reviewRuntimeCoverage([lane], [{ ...pass, status }]).allRequiredPassed, false);
  }
  assert.equal(reviewRuntimeCoverage([lane], []).allRequiredPassed, false);
});
test("rejects empty requirements, duplicate identities and malformed evidence", () => {
  assert.throws(() => reviewRuntimeCoverage([], []), TypeError);
  assert.throws(() => reviewRuntimeCoverage([lane, lane], [pass]), TypeError);
  assert.throws(() => reviewRuntimeCoverage([lane], [pass, pass]), TypeError);
  assert.throws(() => reviewRuntimeCoverage([lane], [{ ...pass, evidence: " " }]), TypeError);
  assert.throws(() => reviewRuntimeCoverage([lane], [{ ...pass, status: "unknown" }]), TypeError);
});
test("every required lane must pass", () => {
  const second = { ...lane, lane: "smoke" };
  assert.equal(reviewRuntimeCoverage([lane, second], [pass]).allRequiredPassed, false);
  assert.equal(reviewRuntimeCoverage([lane, second], [pass, { ...pass, lane: "smoke" }]).allRequiredPassed, true);
});
