import { pathToFileURL } from "node:url";

export const workspaces = Object.freeze(["apk", "github", "server", "cloudflare", "office"]);
const profiles = {
  apk: [["archive entries", "manifest and split identity", "ABI and file hash"],
    ["install an APK", "run an untrusted binary", "change protections"]],
  github: [["repository, branch and commit", "CI failures", "local patch and regression plan"],
    ["push or open a PR without authority", "merge", "trigger production deployment"]],
  server: [["authorized host identity", "service status and redacted logs", "configuration evidence"],
    ["restart or redeploy a service", "change firewall or access controls", "scan unrelated hosts"]],
  cloudflare: [["account and zone", "Worker version and redacted logs", "DNS and deployment records"],
    ["deploy a Worker", "change DNS or secrets", "open a public tunnel"]],
  office: [["approved file and revision", "local PDF/OCR, checklist or comparison", "evidence gaps"],
    ["send email or publish", "alter controlled source records", "upload office files externally"]],
};

export function planWorkspace(workspace) {
  if (!workspaces.includes(workspace)) throw new TypeError("Choose a listed workspace");
  const [readOnlyChecks, outsideThisPlan] = profiles[workspace];
  return { workspace, mode: "plan-only", readOnlyChecks: [...readOnlyChecks],
    outsideThisPlan: [...outsideThisPlan], connectionsMade: false, changesMade: false };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  if (args.length === 1 && args[0] === "--list") {
    console.log(JSON.stringify(workspaces));
  } else if (args.length === 1 && workspaces.includes(args[0])) {
    console.log(JSON.stringify(planWorkspace(args[0]), null, 2));
  } else {
    console.error("Usage: node scripts/verify/workspace/plan.mjs --list | apk | github | server | cloudflare | office");
    process.exitCode = 2;
  }
}
