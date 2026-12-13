# CREA toolkit review

Upstream references (reviewed README, repository metadata and selected license/package files; not full source audits):

| Project | Observed revision | Decision |
| --- | --- | --- |
| [Reverse-Engineering](https://github.com/hax0rtahm1d/Reverse-Engineering) | `4245ae8ed2ce1ee85036a2a053cfabcd90fda390` | Mixed scripts; do not import or execute. README declares Apache-2.0; individual provenance not established. |
| [Blueprint](https://github.com/devstructure/blueprint) | `574a9fc0dd3031c66970387f1105d8c89e61218f` | BSD-2-Clause; inventory and snapshot design only. Legacy Python and privileged configuration changes not adopted. |
| [mitmproxy2swagger](https://github.com/alufers/mitmproxy2swagger) | `f432acafa5907258f0f529ff582c75fefdca00d7` | MIT, package v0.15.0 requires Python >=3.12. Consider review of existing, sanitized documentation for owned APIs only; no interception or automatic API discovery added. |
| [REHex](https://github.com/solemnwarning/rehex) | `1c2f0a9d821e00cef712b18bc88efc8b01b2b276` | GPL v2 license file. Large-file UI and evidence annotation concepts; no vendoring or new runtime. |
| [GitHub-VPS](https://github.com/l0n3m4n/github-vps) | `c5928b00eaafc6119cd8ee3c918a80a38c7b7cec` | MIT. Reproducible test environment concept only; no persistent runner, privileged container, tunnel or remote access. |

CREA already has artifact inventories, snapshot management, HAR parsing, package inventory and evidence annotations. Reuse their ownership boundaries rather than duplicating providers. The recorded revisions identify observed upstream HEADs; README and license reads used default-branch references, not verified immutable checkouts.

## Implemented staging QA helper

`scripts/verify/toolkit-review/review.mjs` exports `summarizeToolReview(records)`. Input is a caller-supplied array of at most 4096 records with unique nonblank `id` (max 256 characters), `status` (`verified`, `unverified`, `unsupported`), and a nonblank `evidence` reference for a verified record. It counts each category and returns `allRecordedVerified` only for a nonempty list whose records are all marked verified. It does not resolve evidence references, measure coverage against a required tool catalog, discover installed tools, or establish actual tool compatibility. Those checks remain independent review requirements.

Run `node --test scripts/verify/toolkit-review/review.test.mjs` from the repository root. Four synthetic tests passed locally on Node v22.16.0. Full CI, supported Node matrix, CLI/MCP registration and Android device testing remain unverified. No upstream code, downloads, network requests, execution providers, or deployment are added by this change.
