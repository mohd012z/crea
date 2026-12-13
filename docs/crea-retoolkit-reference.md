# CREA Toolkit Extension — upstream evaluation

Status: staging evaluation; no provider or runtime changes.

## Upstream provenance

- Project: [mentebinaria/retoolkit](https://github.com/mentebinaria/retoolkit)
- Reviewed source revision: [8a5d1197c07ab0635c2948d42f53bda696680125](https://github.com/mentebinaria/retoolkit/commit/8a5d1197c07ab0635c2948d42f53bda696680125)
- Installer source license: [Apache-2.0](https://github.com/mentebinaria/retoolkit/blob/8a5d1197c07ab0635c2948d42f53bda696680125/COPYING.txt). This is not a blanket license for bundled tools.
- Upstream [README](https://github.com/mentebinaria/retoolkit/blob/8a5d1197c07ab0635c2948d42f53bda696680125/README.md) describes a Windows x86/x64 Inno Setup installer and recommends an isolated VM because some bundled software is closed-source.
- No upstream installer, executable or third-party binary is vendored or launched by this change.

## Reuse existing CREA components first

| Capability | Existing reference | Proposed review |
| --- | --- | --- |
| File identity and integrity | [Model artifact evidence](model-artifacts.md) | Check local SHA-256 and file size against trusted release metadata. |
| APK provenance | [APK signatures](apk-signature.md) | Report certificate and signature evidence for owned test packages. |
| PE provenance | [PE certificates](pe-certificates.md) | Keep signer metadata separate from claims of trust. |
| ELF metadata | [ELF notes](elf-notes.md) | Retain build identity and architecture facts. |
| Existing external tools | [Tool integrations](reverse-engineering-tools.md) | Document supported platforms and observed versions; avoid redundant providers. |

## Packaging and release acceptance

Use the existing CREA tooling and inventory rather than the Windows installer. Any optional component must have a verified official source, version, platform/architecture, license and redistribution decision. Record an independently obtained expected digest and the observed digest; a matching checksum establishes byte identity, not software safety. Unknown provenance, unsupported architecture, or a digest mismatch must remain unverified. Do not install, execute, or update packages automatically. Evaluate only owned or expressly authorized artifacts, using harmless fixtures. Do not add process injection, protection bypass, remote targeting, or automated exploitation capabilities.

For Android ARM64, keep Windows executables out of the Android package. Existing Termux build scripts are a candidate for validation, not proof of compatibility. Require actual host and device evidence before marking any capability supported. Use local storage; no new paid service, external upload or deployment is required.

## Verification checklist

- [x] Source repository and pinned revision identified.
- [x] Installer source license inspected.
- [x] Existing CREA documentation and package scripts reviewed for overlap.
- [ ] Validate supported versions on a clean host using benign fixtures.
- [ ] Verify Android ARM64 runtime independently.
- [ ] Review per-component license and distribution rights before packaging.
- [ ] Run applicable existing CI gates before any release.

This document is a reference and acceptance checklist, not an implementation of external tool adapters. It does not modify the existing tool catalog, runtime or published package.
