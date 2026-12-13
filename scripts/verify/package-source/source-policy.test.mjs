import assert from "node:assert/strict";
import { test } from "node:test";
import { reviewSourcePolicy } from "./source-policy.mjs";

const a = { id: "fixture", suite: "stable", signer: "a".repeat(40) };
const b = { ...a, verification: "verified" };

test("matching reviewed metadata", () => {
  assert.equal(reviewSourcePolicy([a], [{ ...b, signer: a.signer.toUpperCase() }]).allRecordsMatch, true);
});
test("missing and unapproved sources", () => {
  assert.deepEqual(reviewSourcePolicy([a], [{ ...b, id: "other" }]).results, [{ id: "fixture", status: "missing" }, { id: "other", status: "unapproved" }]);
});
test("suite, signer and verification failures", () => {
  for (const change of [{ suite: "other" }, { signer: "b".repeat(40) }, { verification: "failed" }]) assert.equal(reviewSourcePolicy([a], [{ ...b, ...change }]).results[0].status, "mismatch");
});
test("unknown signer or unverified result is not a match", () => {
  for (const change of [{ signer: null }, { verification: "unverified" }]) assert.equal(reviewSourcePolicy([a], [{ ...b, ...change }]).results[0].status, "unverified");
});
test("invalid and duplicate records reject", () => {
  for (const rows of [[], [a, a], [{ ...a, signer: a.signer + "\n" }], Array(4097).fill(a)]) assert.throws(() => reviewSourcePolicy(rows, [b]), TypeError);
  assert.throws(() => reviewSourcePolicy([a], [b, b]), TypeError);
});
