---
name: crea-workspaces
description: Use when choosing how CREA should handle an APK, GitHub repository, server, Cloudflare resource or office document.
---

# CREA: five workspaces

Start read-only. Pin the item, trusted workspace, authority, version or timestamp, pass criteria and expected deliverable. Keep office records separate from code and public services. Prefer a single user action and its evidence rather than a broad audit.

| Workspace | First slice | Boundary |
| --- | --- | --- |
| APK | For owned or authorized APKs, list archive metadata, package, split and library ABIs. Label encrypted, malformed or unsupported entries. | No execution, hooking or protection bypass. Use the [static evidence skill](../crea-static-runtime-review/SKILL.md). |
| GitHub | Pin repo, branch, CI run and first failing step; compare the last passing commit. | Only stage a requested patch; no merge, release or deploy without permission. |
| Server | Verify the authorized host and service; inspect health and only necessary redacted logs. | No unrestricted remote shell, unrelated hosts or changes without approval. |
| Cloudflare | Match approved account, zone, Worker and active version; compare version and behavior. | Keep secrets out of logs; no DNS, production changes or public tunnel without permission. |
| Office | Start from the existing private file and revision; summarize, compare or draft a separate copy with page references. | No uploads to public tools, approved-record changes, or outbound messages without permission. |

The prototype at `scripts/verify/workspace/plan.mjs` returns a local JSON checklist. Run it with one of `apk`, `github`, `server`, `cloudflare` or `office`; `--list` prints the supported choices. It takes no credentials or paths and makes no network calls. A plan is not a connector or an executed check.

MVP sequence: wire a small read-only APK metadata adapter and a GitHub CI reader first; then approved server status, Cloudflare deployment readback, and local-only office evidence. Before enabling any adapter, test the user entry point with fixtures and record the actual result on the same version. Default RM0 and staging; distinguish **Hasil | Punca/perubahan | Bukti | Belum disahkan**.
