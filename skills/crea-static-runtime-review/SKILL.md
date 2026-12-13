---
name: crea-static-runtime-review
description: Use when reviewing which dependencies or environment evidence are suitable for read-only APK, DEX or ELF maintenance in CREA.
---

# CREA static runtime review

Keep this workflow offline and limited to evidence for owned or authorized software. Do not import installers, all-in-one offensive bundles, exploit modules, or desktop servers. Do not run unknown binaries or install the artifact under review.

| Original reference | What to keep for CREA |
| --- | --- |
| [Anon4You/kalilinux](https://github.com/Anon4You/kalilinux) | Keep host versus userspace labels in reports, not the installer or preset credentials. PRoot is not a security boundary. |
| [jaykali/hackerpro](https://github.com/jaykali/hackerpro) | Keep only the idea of a tool inventory. Use one upstream static analysis tool for the job; do not port the Python 2 bundle. |
| [csalab-id/kalilinux-docker](https://github.com/csalab-id/kalilinux-docker/blob/main/Dockerfile) | Keep the repeatability goal, not noVNC or a mutable latest image. Pin and record the exact environment for repeatable local QA. |
| [Cyb3r3x3r/kaliLinuxNethunter-termux](https://github.com/Cyb3r3x3r/kaliLinuxNethunter-termux) | Keep architecture as an explicit evidence field; do not import the third-party bootstrap. A rootless claim doesn't demonstrate Poco support. |

1. Ask for the smallest report: APK Analyzer manifest and split entries for packaging, JADX excerpt for a benign DEX feature, or GNU readelf headers for ELF ABI and segments. Record exact revision, source, hash, split/entry, ABI and what was inspected. Screenshots or exports are fine for phones without a terminal; redact sensitive fields.
2. For a proposed single-tool dependency or fixture, use `reviewRuntimeInput` in `../../scripts/verify/runtime-coverage/input-preflight.mjs`. It reviews provided metadata; get the expected digest from a trusted release record and compare the digest measured from the actual file. Do not infer official origin from a filename, or mark an unknown check as false. A metadata pass does not authorize installation or execution.
3. For actual Android QA, use `reviewRuntimeCoverage` from the same directory. Keep x86_64 emulator and physical Android ARM64 results separate. Check the exact revision, evidence link and required lane. Report unit tests, installation and actual runtime behavior as separate results.
4. Report Hasil | Punca/perubahan | Bukti | Belum disahkan. No network calls, dependency installation, CI/CLI/MCP wiring or deployment is part of this skill.

Staging verification: `node --test scripts/verify/runtime-coverage/*.test.mjs`. Tests use synthetic records only; they don't audit the four upstream projects or certify compatibility with real devices.
