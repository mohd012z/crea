# CREA — Linux runtime and storage review

Upstream default-branch documentation and selected files were reviewed; observed HEADs are recorded separately, not as verified immutable checkouts.

| Reference | Observed HEAD | Decision |
| --- | --- | --- |
| [Linux Deploy](https://github.com/meefik/linuxdeploy) | `d2f1af07a2f4880eae7da0d33b79691716ff9883` | GPLv3; v2.6.0, target SDK 28. Adopt storage planning and visible lifecycle concepts only. |
| [Termux-Kali](https://github.com/MasterDevX/Termux-Kali) | `29e4a7c3588cb5145698d9a36882c4f148edf6d3` | No root license identified; shared-storage defaults and download integrity require review. |
| [Kalimux](https://github.com/noob-hackers/kalimux) | `ea63f97a65b3b0d9c27078a3c4cbba9b07e5f877` | MIT; runtime concepts only. No installer imported. |
| [Kali Linux Cookbook ZH](https://github.com/kali-docs-cn/kali-linux-cookbook-zh) | `837e10b3f4ac259770adf0e4f2f0472f3d4b64c1` | CC BY-NC-SA 4.0 declared in README; reference only. |

The reviewed Termux-Kali and Kalimux scripts contain no explicit sha256, sha512 or gpg reference; this limited source observation is not a complete supply-chain audit. No upstream installer, offensive tooling, privileged mount, remote access service or distribution image is adopted.

## Standalone storage QA

`scripts/verify/runtime-storage/storage-budget.mjs` exports `reviewStorageBudget` for caller-provided estimates: `freeBytes`, `inputCopyBytes`, `outputBytes`, `scratchBytes`, `reserveBytes`. Each is a nonnegative safe integer or null. Required space is the sum of the four estimates; unknown data remains unknown. Exact arithmetic uses BigInt and JSON-safe decimal strings. Results are sufficient, insufficient or unknown. The function does not read disk space, reserve space, account for concurrent tasks or enforce quotas. Estimates must refer to the same filesystem and include peak overlapping allocations. A sufficient result is not a guarantee of successful execution.

Six synthetic tests passed locally using Node v22.16.0 (`node --test scripts/verify/runtime-storage/storage-budget.test.mjs`). That runtime is below the currently declared Node 22 minimum. No Android device test, supported-runtime CI, CLI/MCP registration or UI integration is claimed. Keep existing resource-limit and cleanup owners unchanged until integration is reviewed.
