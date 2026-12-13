import assert from "node:assert/strict";
import { test } from "node:test";
import { compareSnapshots, reviewClaims } from "./evidence-qa.mjs";

const evidence = [{ id: "E1", source: "local report", observedAt: "2026-01-01T00:00:00Z" }];
const claim = (evidenceIds) => ({ id: "C1", statement: "Example finding", evidenceIds });
const metric = (value, extra = {}) => ({ id: "visits", unit: "count", scope: "monthly", method: "same analytics report", value, ...extra });
const before = (metrics) => ({ subject: "example", observedAt: "2026-01-01T00:00:00Z", metrics });
const after = (metrics) => ({ subject: "example", observedAt: "2026-02-01T00:00:00Z", metrics });

test("valid references resolve without declaring truth", () => {
  assert.deepEqual(reviewClaims(evidence, [claim(["E1"])]), { referencesComplete: true, results: [{ id: "C1", status: "references-resolve", missing: [] }] });
});
test("uncited, unresolved and empty reports fail reference completeness", () => {
  assert.equal(reviewClaims(evidence, [claim([])]).results[0].status, "uncited");
  assert.equal(reviewClaims(evidence, [claim(["E9"])]).referencesComplete, false);
  assert.equal(reviewClaims(evidence, []).referencesComplete, false);
});
test("duplicate evidence and claims are rejected", () => {
  assert.throws(() => reviewClaims([...evidence, ...evidence], [claim(["E1"])]), TypeError);
  assert.throws(() => reviewClaims(evidence, [claim([]), claim([])]), TypeError);
});
test("known values including zero can be compared", () => {
  assert.deepEqual(compareSnapshots(before([metric(0)]), after([metric(10)])), [{ id: "visits", before: 0, after: 10, status: "comparable", delta: 10 }]);
});
test("missing and null measurements never become zero", () => {
  assert.equal(compareSnapshots(before([metric(null)]), after([metric(10)]))[0].delta, null);
  assert.equal(compareSnapshots(before([]), after([metric(10)]))[0].status, "unknown");
});
test("changed measurement scope, method or unit is incomparable", () => {
  for (const extra of [{ scope: "weekly" }, { method: "estimate" }, { unit: "percent" }]) {
    assert.equal(compareSnapshots(before([metric(5)]), after([metric(10, extra)]))[0].status, "incomparable");
  }
});
test("cross-subject, invalid order, malformed and duplicate metrics reject", () => {
  const a = before([metric(5)]), b = after([metric(10)]);
  assert.throws(() => compareSnapshots(a, { ...b, subject: "other" }), TypeError);
  assert.throws(() => compareSnapshots(b, a), TypeError);
  assert.throws(() => compareSnapshots(a, after([metric("10")])), TypeError);
  assert.throws(() => compareSnapshots(a, after([metric(10), metric(20)])), TypeError);
  assert.throws(() => compareSnapshots(a, after([metric(NaN)])), TypeError);
});
