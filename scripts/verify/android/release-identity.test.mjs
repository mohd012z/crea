import assert from "node:assert/strict";
import { test } from "node:test";
import { compareReleaseIdentity, compareReleaseInventory } from "./release-identity.mjs";

const expected = { sha256: "a".repeat(64), bytes: 123 };
const item = (id, extra = {}) => ({ id, ...expected, ...extra });

test("matching independently trusted digest and size", () => {
  assert.deepEqual(compareReleaseIdentity(expected, { ...expected, sha256: expected.sha256.toUpperCase() }), {
    status: "match", digestMatches: true, sizeMatches: true,
  });
});

test("digest mismatch and size mismatch remain distinct", () => {
  assert.deepEqual(compareReleaseIdentity(expected, { ...expected, sha256: "b".repeat(64) }), {
    status: "mismatch", digestMatches: false, sizeMatches: true,
  });
  assert.deepEqual(compareReleaseIdentity(expected, { ...expected, bytes: 124 }), {
    status: "mismatch", digestMatches: true, sizeMatches: false,
  });
});

test("missing or malformed identities fail closed", () => {
  for (const invalid of [undefined, null, {}, { ...expected, sha256: "a" }, { ...expected, sha256: expected.sha256 + "\n" }, { ...expected, bytes: -1 }, { ...expected, bytes: Number.MAX_SAFE_INTEGER + 1 }, { ...expected, bytes: "123" }, Object.assign([], expected)]) {
    assert.equal(compareReleaseIdentity(expected, invalid).status, "unknown");
    assert.equal(compareReleaseIdentity(invalid, expected).status, "unknown");
  }
});

test("complete matching release inventory is independent of record order", () => {
  assert.equal(compareReleaseInventory([item("arm64"), item("universal")], [item("universal"), item("arm64")]).matchesExpectedInventory, true);
});

test("missing, unexpected and changed artifacts block inventory match", () => {
  const result = compareReleaseInventory([item("a"), item("b")], [item("b", { bytes: 124 }), item("c")]);
  assert.equal(result.matchesExpectedInventory, false);
  assert.deepEqual(result.artifacts.map(({ id, status }) => [id, status]), [["a", "missing"], ["b", "mismatch"], ["c", "unexpected"]]);
});

test("empty expected, duplicate, malformed or oversized inventories are rejected", () => {
  for (const invalid of [[], [item("a"), item("a")], [item(" ")], [item("a", { bytes: -1 })], Array.from({ length: 4097 }, (_, i) => item(String(i)))]) {
    assert.throws(() => compareReleaseInventory(invalid, []), TypeError);
  }
  assert.throws(() => compareReleaseInventory([item("a")], [item("a"), item("a")]), TypeError);
});
