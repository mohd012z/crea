import assert from "node:assert/strict";
import { test } from "node:test";
import { compareReleaseIdentity } from "./release-identity.mjs";

const expected = { sha256: "a".repeat(64), bytes: 123 };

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
  for (const invalid of [undefined, null, {}, { ...expected, sha256: "a" }, { ...expected, bytes: -1 }, { ...expected, bytes: Number.MAX_SAFE_INTEGER + 1 }, { ...expected, bytes: "123" }]) {
    assert.equal(compareReleaseIdentity(expected, invalid).status, "unknown");
    assert.equal(compareReleaseIdentity(invalid, expected).status, "unknown");
  }
});
