# CREA — Marketing evidence QA

Reference: [REM v0.2.0](https://github.com/dansugc/reverse-engineer-marketing/tree/d7b2d97f6d5eeef0730709d3237969e94f0692c5), MIT, Daniel Hangan (DansUGC). Independently written prototype inspired by its evidence, report-validation and snapshot-comparison design. No upstream code, dependencies, collectors or paid APIs are imported.

## Scope

Use caller-supplied marketing measurements and source records from authorized reports. No crawling, external requests, target discovery, personal profiling, account access or automated campaign actions. Keep this opt-in QA module separate from CREA's runtime, CLI and MCP registry until integration is reviewed.

## Library

`scripts/verify/marketing/evidence-qa.mjs` exports:

- `reviewClaims(evidence, claims)`: evidence records require `id`, `source`, `observedAt`; claim records require `id`, `statement`, `evidenceIds`. Duplicate identifiers reject. Uncited and unresolved references are reported separately. A resolved reference is not a verified claim; source reliability, semantic support and freshness still require review.
- `compareSnapshots(before, after)`: each snapshot requires `subject`, `observedAt`, and `metrics`. Each metric requires `id`, `unit`, `scope`, `method`, `value` (nonnegative finite number or null). Subject must match exactly and timestamps must be chronological. Compare only equal units, scopes and methods. Missing or null measurements remain unknown; mismatched definitions are incomparable. The function computes absolute deltas, not causal effects or ROI. The caller is responsible for stable subject identity and consistent measurement definitions.

## QA

Run `node --test scripts/verify/marketing/evidence-qa.test.mjs` from the repository root. Tests use synthetic records only. Seven local tests passed on Node v22.16.0; full repository CI, lint, supported Node matrix and CLI/MCP registration are not verified. The prototype accepts Date.parse-compatible timestamps, not a strict ISO schema, and has no explicit input-size limit; both are review items before runtime integration.

## Further evaluation

Consider deterministic channel summaries, dated source provenance and report exports after validating the existing CREA interfaces. Do not interpret ad longevity as proof of profitability or missing observations as zero. No deployment or automatic installation is included.
