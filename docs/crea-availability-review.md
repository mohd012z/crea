# CREA availability and resilience review

Reference: [FreelancePentester/ddos-script](https://github.com/FreelancePentester/ddos-script), observed HEAD `c621ae31b9f037aa85d50e2e48d0d8a973077335` (2018-02-02). The default-branch README identifies a denial-of-service tool; no license file was identified at the root. No attack implementation was inspected, copied, installed or executed.

## Existing ownership

- [Analysis resource limits](../src/domain/analysisResourceLimits.ts): shared numerical admission contracts; policy ceilings are not guarantees of host capacity.
- [APK signature admission](../src/apkSignature/ApkSignatureAdmission.ts): bounded work admission, cancellation and release ownership.
- [Artifact admission](../src/artifacts/ArtifactFileAdmission.ts): artifact input admission.
- [JADX timeout](../src/android/JadxOperationTimeout.ts): provider operation timeout.
- [Setup cancellation](../src/application/SetupCancellation.ts): setup cancellation.

The first two files were read directly; the remaining paths were confirmed in the repository tree. Reuse the existing owners. Do not change limits without measured evidence and review.

## Defensive acceptance checklist

Use existing local synthetic fixtures and ordinary regression tests, not generated network traffic or denial-of-service scripts.

| Check | Expected behavior |
| --- | --- |
| Resource budget | Requests that exceed a documented budget return a typed refusal. |
| Queue admission | Capacity refusals remain distinct from malformed input errors. |
| Cancellation | Cancelling a pending task removes its pending work; cancellation is not a successful result. |
| Cleanup | Owned resources are released, or cleanup failure remains visible. |
| Recovery | A normal subsequent fixture succeeds when capacity and dependencies are available. |
| Reporting | Record the exact revision, environment, executed check, outcome and supporting evidence. |

For an availability incident, stop admitting new work where appropriate, preserve existing local diagnostics, review CPU/memory/storage pressure and dependency health, and restore ordinary service after the cause is addressed. Do not classify a slowdown as a DDoS attack without independent evidence.

This is a defensive QA reference, not a new executable provider or an automated test suite. No network requests, traffic generators, offensive functionality, runtime configuration changes or deployment are introduced. No tests or performance measurements were run for this documentation-only change.
