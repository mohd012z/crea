# CREA — ReverseAPK evaluation

Reference: [1N3/ReverseAPK at 74b33e4](https://github.com/1N3/ReverseAPK/tree/74b33e444bd98aeb3ebc8d3d68333c3d087c3cbb). Version 1.2; README describes noncommercial use with attribution. No upstream code or executable is copied, installed, or distributed. Treat commercial redistribution rights as unverified.

## Design decision

Reuse existing APK signature inspection and stable file identity owners instead of adding a second APK parser or a shell-based batch runner. The new, independent release QA comparator accepts expected SHA-256 and size from a trusted release record and observed SHA-256 and size from the existing evidence workflow. It returns match, mismatch (with separate digest and size flags), or unknown for invalid or missing facts. It does not authenticate the expected record or verify a signature.

## Review flow for owned release artifacts

1. Obtain expected SHA-256 and byte count from an independently trusted release record.
2. Use the existing [APK signature workflow](apk-signature.md) on the local release artifact. Keep its complete evidence and limitations. Use artifact.sha256 and artifact.bytes as observed facts.
3. The QA helper `scripts/verify/android/release-identity.mjs` exports `compareReleaseIdentity(expected, observed)`. Use only the two identity records above. A mismatch or unknown must block identity-based release acceptance. A match establishes byte identity relative to the trusted record, not safety or signer authenticity.
4. Independently verify signing using the authorized Android release toolchain; CREA's declared signing posture is not cryptographic signature verification.

Run the standalone regression tests from the repository root:

```sh
node --test scripts/verify/android/release-identity.test.mjs
```

The helper is an opt-in staging QA library, not a registered CLI/MCP operation or an automatically enforced release gate. The test uses synthetic identities only. Full repository CI, supported Node runtime and Android device verification remain pending. No automatic installation, target execution, network access, or deployment is added.
