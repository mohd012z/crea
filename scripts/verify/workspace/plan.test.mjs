import assert from "node:assert/strict";
import { test } from "node:test";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { planWorkspace, workspaces } from "./plan.mjs";
const entry = fileURLToPath(new URL("./plan.mjs", import.meta.url));
for (const workspace of ["apk", "github", "server", "cloudflare", "office"]) {
  test("CLI makes a read-only plan for " + workspace, () => {
    const plan = JSON.parse(execFileSync(process.execPath, [entry, workspace], { encoding: "utf8" }));
    assert.deepEqual(plan, planWorkspace(workspace));
    assert.equal(plan.workspace, workspace);
    assert.equal(plan.mode, "plan-only");
    assert.equal(plan.connectionsMade, false);
    assert.equal(plan.changesMade, false);
    assert.equal(plan.readOnlyChecks.length, 3);
    assert.equal(plan.outsideThisPlan.length, 3);
  });
}
test("CLI lists only five workspaces and rejects mutating or unknown input", () => {
  const run = (args) => spawnSync(process.execPath, [entry, ...args], { encoding: "utf8" });
  assert.deepEqual(JSON.parse(run(["--list"]).stdout), workspaces);
  for (const args of [[], ["deploy"], ["github", "--push"], ["--list", "apk"]]) {
    const r = run(args);
    assert.equal(r.status, 2);
    assert.equal(r.stdout, "");
    assert.match(r.stderr, /Usage:/);
  }
});
test("Returned arrays cannot change later plans", () => {
  planWorkspace("office").readOnlyChecks.push("test");
  assert.equal(planWorkspace("office").readOnlyChecks.length, 3);
});
