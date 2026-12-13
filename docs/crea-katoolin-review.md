# CREA — Katoolin source review

Reference: [LionSec/katoolin](https://github.com/LionSec/katoolin), observed HEAD [97d8585](https://github.com/LionSec/katoolin/commit/97d85851f30a6cc98dadb84af0f3b7f8fc462a14), 2022-10-23. README and main script reviewed on default branch; main script blob `71ef3c6a732e046270a4340f5e4dc685718fd6d5`. License file contains GPL v2. Review is not a full security audit or immutable checkout. Python 2, legacy apt-key usage and system repository changes are not adopted. No Kali installers, offensive tools, upstream code, shell execution or package changes are added.

CREA already contains AptRepositoryInventory, DebianPackageInventory, CapabilityInventory and GpgvKeyCheck. Keep collection and cryptographic validation with their existing owners.

## Standalone staging QA

`scripts/verify/package-source/source-policy.mjs` exports `reviewSourcePolicy(approved, observed)`. Compare caller-supplied, sanitized source records using an independently approved baseline. Each record has a unique `id` and `suite`; the baseline requires a 40- or 64-character hexadecimal `signer` fingerprint. Observed records permit a null signer and require an independently recorded `verification` status of verified, unverified or failed. Results distinguish missing, unapproved, mismatch, unverified and record-match. Inputs are bounded to 4096 rows each. No automatic trust decisions, source discovery, package installation, cryptographic verification or network calls occur. A record-match is conditional on correct input, stable source identities and trusted baseline provenance; it is not a proof of repository safety. No binding to existing runtime evidence is implemented.

Test: `node --test scripts/verify/package-source/source-policy.test.mjs`. Five synthetic unit tests passed locally on Node v22.16.0. Full CI, official runtime matrix, integration with existing source inventory schemas and actual device verification remain pending. No deployment.
