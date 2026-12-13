import assert from "node:assert/strict";
import { test } from "node:test";
import { summarizeToolReview } from "./review.mjs";

const verified = { id: "fixture", status: "verified", evidence: "test-report-1" };
test("summarizes recorded statuses separately", () => {
  assert.deepEqual(summarizeToolReview([verified, { id: "b", status: "unverified" }, { id: "c", status: "unsupported" }]), { total: 3, verified: 1, unverified: 1, unsupported: 1, allRecordedVerified: false });
});
test("empty and fully verified lists remain distinct", () => {
  assert.equal(summarizeToolReview([]).allRecordedVerified, false);
  assert.equal(summarizeToolReview([verified]).allRecordedVerified, true);
});
test("invalid status, duplicate identity and missing evidence reject", () => {
  for (const rows of [[verified, verified], [{ ...verified, evidence: " " }], [{ ...verified, status: "pass" }], [{ ...verified, id: "" }]]) assert.throws(() => summarizeToolReview(rows), TypeError);
});
test("inventory size is bounded", () => {
  assert.throws(() => summarizeToolReview(Array(4097).fill(verified)), TypeError);
});
