import { describe, expect, it } from "vitest";

import { cutterDiscoverySchema, cutterSessionSchema } from "./cutterDiscovery.js";

const session = {
  session_id: "27d3e3f1-f1e5-49ae-91ec-95af1f343a5a",
  pid: 123,
  document_generation: 0,
  current_file: null,
  cutter_version: null,
  identity_status: "partial",
};

describe("Cutter discovery evidence contract", () => {
  it("preserves unknown document and version facts as null", () => {
    expect(cutterSessionSchema.parse(session)).toEqual(session);
  });

  it.each([
    { identity_status: "verified" },
    { document_generation: -1 },
    { document_generation: 1.5 },
    { pid: 0 },
    { session_id: "invalid" },
    { current_file: undefined },
    { cutter_version: undefined },
  ])("rejects unsupported session facts: %j", (changes) => {
    expect(cutterSessionSchema.safeParse({ ...session, ...changes }).success).toBe(false);
  });

  it.each(["token", "authorization", "secret"])(
    "rejects accidental transport credential fields: %s",
    (field) => {
      expect(
        cutterSessionSchema.safeParse({ ...session, [field]: "synthetic" }).success,
      ).toBe(false);
    },
  );

  it.each([
    "no_live_bridge_found",
    "bridge_directory_unavailable",
    "bridge_directory_insecure",
    "bridge_directory_capacity_exceeded",
  ])("retains distinct empty discovery outcomes: %s", (status) => {
    const discovery = {
      sessions: [],
      bridge_directory: "/fixture/bridge",
      discovery_status: status,
      bridge_directory_security: "not_checked",
    };
    expect(cutterDiscoverySchema.parse(discovery)).toEqual(discovery);
  });

  it("does not promote unverified platform ACLs to verified security", () => {
    const discovery = {
      sessions: [session],
      bridge_directory: "/fixture/bridge",
      discovery_status: "sessions_found",
      bridge_directory_security: "unverified_platform_acl",
    };
    expect(cutterDiscoverySchema.parse(discovery)).toEqual(discovery);
    expect(
      cutterDiscoverySchema.safeParse({
        ...discovery,
        bridge_directory_security: "assumed_private",
      }).success,
    ).toBe(false);
  });
});
