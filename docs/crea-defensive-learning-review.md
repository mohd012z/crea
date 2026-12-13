# CREA — Defensive learning and Android runtime references

The following upstream HEAD metadata and default-branch documentation were
reviewed separately; this is not an immutable checkout or complete security audit.

| Source | Observed HEAD | Adoption |
| --- | --- | --- |
| [reverse-skill](https://github.com/zhaoxuya520/reverse-skill) | `b972ad0e90f26d8f044828f004da22a4a585da12` | MIT; skill documentation structure only, no attack routing or orchestration. |
| [TCM resources](https://github.com/TCM-Course-Resources/Practical-Ethical-Hacking-Resources) | `977bdf42ecc525b8722fc93dcd0e8d784859f9f4` | Note-taking, networking fundamentals and documentation references; no root license identified. |
| [AnLinux-App](https://github.com/EXALAB/AnLinux-App) | `0bb813c61c85450c4156ed695c8c13a27cebaf69` | Apache-2.0; rootless Android runtime concepts. App Gradle configuration reviewed; no device test. |
| [Social-Engineer Toolkit](https://github.com/trustedsec/social-engineer-toolkit) | `5e0fbb50ca8b156ac93532a0a4d138900c6e0827` | BSD-style license in readme/LICENSE; awareness education only. No attack features. |

## Added repository skill

`.agents/skills/crea-defensive-learning/SKILL.md` contains an independently
written checklist for local artifact QA, runtime evidence and defensive
awareness training. It distinguishes test evidence from unsupported claims.

Existing CREA providers and runtime remain unchanged. No upstream scripts,
dependencies, installers or executable tools are imported. Discovery by an
actual agent client, full CI and physical Android compatibility are unverified.
