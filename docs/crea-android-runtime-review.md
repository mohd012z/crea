# CREA Android runtime review

Reviewed repository metadata, default-branch README and selected installer/container source files (not full audits):

| Reference | Observed HEAD | Decision |
| --- | --- | --- |
| [Anon4You/kalilinux](https://github.com/Anon4You/kalilinux) | `f8faa3384a47832b220ea55838ed86f2cca1695e` | MIT; Termux/PRoot compatibility concepts only. |
| [jaykali/hackerpro](https://github.com/jaykali/hackerpro) | `8f7735b7e10ca2cddd1c106bc25a145cfd8b0402` | MIT; legacy Python 2 and mixed offensive utilities; no adoption. |
| [csalab-id/kalilinux-docker](https://github.com/csalab-id/kalilinux-docker) | `de621618ca53307d13deb76a24802b3193b59e79` | MIT claimed in README; reproducible QA environment concept only. |
| [Cyb3r3x3r/kaliLinuxNethunter-termux](https://github.com/Cyb3r3x3r/kaliLinuxNethunter-termux) | `2e083287858712454f549d7938170183105351f9` | GPL v3 license text; architecture distinction only. |

HEAD metadata and default-branch content were read separately. No immutable checkout or upstream code adoption is claimed. No installers, payloads, remote desktop, containers, or offensive utilities were imported or executed.

## Coverage gap

The existing `.github/workflows/real-termux.yml` uses an Android API 30 x86_64 emulator. This is not evidence of physical ARM64 compatibility. The existing `build:termux` scripts remain unchanged. PRoot is not a security sandbox.

## Standalone QA helper

`reviewRuntimeCoverage(required, observed)` in `scripts/verify/runtime-coverage/matrix.mjs` compares caller-supplied test records using exact revision, lane, platform, architecture and environment labels. Observations require a status and evidence reference. Missing exact matches remain unverified; failed and skipped outcomes do not pass. Empty required lists and duplicate keys reject. Each list is limited to 4096 records. Evidence references are not independently resolved; the caller must verify provenance and completeness of requirements. This is not automatic discovery or a release gate.

Local verification: `node --test scripts/verify/runtime-coverage/matrix.test.mjs` passed 5/5 synthetic tests on Node v22.16.0. This runtime is below the current project's declared Node 22 minimum (22.23.4). Full CI, actual ARM64 hardware, supported runtime matrix and CLI/MCP integration remain unverified. No new service or deployment is required.
