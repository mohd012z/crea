# CREA unified QA staging verification

Integrated content from `staging/retoolkit-reference`, `staging/reverseapk-review`, `staging/rem-evidence-qa`, `staging/toolkit-qa-review` and `staging/android-runtime-evidence`. The integration branch inherited reverseapk-review history and copied the other added files byte-for-byte; this is content integration, not a five-way Git merge. All 13 source files are present and the original branches are unchanged.

## Local regression run

Tested source commit: `607bb7c764f4737d7fe35ee7c83bc06a950cc245`. Git access from the local runner failed DNS resolution. The eight source and test files were reconstructed from retrieved content and their Git blob hashes matched the remote records before accepting the results. Node v22.16.0; 22 tests, 22 passed, zero failed/skipped/cancelled, total reported duration 180.067791 ms.

| Suite | Passed |
| --- | ---: |
| Android release identity | 6 |
| Marketing evidence QA | 7 |
| Toolkit review | 4 |
| Runtime coverage | 5 |

Reproduce from repository root:

```sh
node --test scripts/verify/android/release-identity.test.mjs scripts/verify/marketing/evidence-qa.test.mjs scripts/verify/toolkit-review/review.test.mjs scripts/verify/runtime-coverage/matrix.test.mjs
```

## Release blockers

The local Node version is below the repository's declared Node 22 minimum (22.23.4). No push workflow runs were returned for the tested commit when queried. Full repository build, lint, CI, physical Android ARM64 and CLI/MCP registration remain unverified. These helpers validate supplied records, not their authenticity or completeness. Marketing QA still needs stricter timestamps and resource bounds before runtime admission. No upstream installer, execution provider, deployment or main-branch modification is included.
