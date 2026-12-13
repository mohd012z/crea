import assert from "node:assert/strict";
import { test } from "node:test";
import { reviewStorageBudget } from "./storage-budget.mjs";

const sample = { freeBytes: 1000, inputCopyBytes: 100, outputBytes: 200, scratchBytes: 300, reserveBytes: 100 };

test("sufficient and exact-fit estimates include the reserve", () => {
  for (const freeBytes of [1000, 700]) assert.deepEqual(reviewStorageBudget({ ...sample, freeBytes }), { status: "sufficient", requiredBytes: "700", shortfallBytes: "0" });
});
test("insufficient estimates report the exact shortfall", () => {
  assert.deepEqual(reviewStorageBudget({ ...sample, freeBytes: 699 }), { status: "insufficient", requiredBytes: "700", shortfallBytes: "1" });
});
test("unknown values are never treated as zero", () => {
  for (const key of Object.keys(sample)) assert.deepEqual(reviewStorageBudget({ ...sample, [key]: null }), { status: "unknown", requiredBytes: null, shortfallBytes: null });
});
test("invalid and missing byte counts reject", () => {
  for (const value of [-1, 1.5, Infinity, NaN, "100", undefined, Number.MAX_SAFE_INTEGER + 1]) assert.throws(() => reviewStorageBudget({ ...sample, freeBytes: value }), TypeError);
});
test("large totals do not lose integer precision", () => {
  assert.deepEqual(reviewStorageBudget({ ...sample, freeBytes: Number.MAX_SAFE_INTEGER, inputCopyBytes: Number.MAX_SAFE_INTEGER, outputBytes: 1, scratchBytes: 0, reserveBytes: 0 }), { status: "insufficient", requiredBytes: "9007199254740992", shortfallBytes: "1" });
});
test("zero-byte estimates are valid", () => {
  assert.deepEqual(reviewStorageBudget(Object.fromEntries(Object.keys(sample).map((k) => [k, 0]))), { status: "sufficient", requiredBytes: "0", shortfallBytes: "0" });
});
