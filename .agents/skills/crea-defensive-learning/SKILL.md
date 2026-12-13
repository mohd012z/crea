---
name: crea-defensive-learning
description: Review local artifact provenance, Android runtime evidence, defensive security training records, and technical documentation. Use for owned software release QA and security-awareness education; not for target exploitation or social-engineering campaigns.
---

# CREA defensive learning and evidence review

Follow the repository's AGENTS.md and contribution rules. This skill does not
grant authority to access a target, install tools, modify a device, or publish data.

## Review workflow

1. Define the owned artifact, authorized documentation, or synthetic training
   record under review, and the exact revision or observation date.
2. Reuse existing CREA evidence and QA functions. Do not duplicate artifact
   parsers or treat unverified tool output as an established fact.
3. Record observations separately from interpretations and unknowns. Preserve
   source references, limitations, and the executed test environment.
4. For Android compatibility, distinguish physical ARM64 hardware from an
   emulator. Record Android version, architecture, runtime version, and test
   outcome; do not infer native support from a PRoot demonstration.
5. For security awareness, use fictional examples and anonymized aggregate
   training records. Explain warning signs, reporting procedures, and
   prevention. Do not generate deceptive campaigns, collect credentials, or
   interact with accounts or people.
6. Report PASS only for checks actually executed with supporting evidence.
   Report missing tests as NOT VERIFIED. Keep local notes free of credentials
   and unnecessary personal information.

## Acceptance checklist

- Source and artifact identity recorded.
- Evidence references and limitations stated.
- Actual executed tests distinguished from proposed tests.
- Platform compatibility supported by matching runtime evidence.
- No automatic download, installation, offensive execution, or publication.
