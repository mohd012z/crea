# CREA — Read-only evidence review and unified QA

## Scope

For owned or explicitly authorized software maintenance, use existing reports or a small selected excerpt. MSA Ghidra Reader, MSA Radare2 Intelligence and MSA Agents Orchestrator are conversational skills, not installed engines, autonomous agents or an SDK runtime. No engine, network capture, binary execution, patching, or deployment is added here.

## Select the evidence

| Maintenance question | Existing evidence | Limitation |
| --- | --- | --- |
| Package contents | APK Analyzer report or release inventory | Declarations are not runtime activity |
| Ordinary Java/Kotlin behavior | Selected JADX excerpt | Decompiled text is not original source |
| ELF format or ABI | Existing readelf header report | Header facts are not runtime behavior |
| Benign native logic | Selected Ghidra or radare2/iaito excerpt | Reconstructed interpretation, not source truth |
| Release identity | Independently trusted digest and observed release evidence | Matching hashes do not establish authenticity |

Do not install another provider merely to read a report. Use the existing CREA provider documentation at [reverse-engineering-tools.md](reverse-engineering-tools.md). No upstream software is copied.

## Review record (human-authored)

Record the maintenance question, authorization scope, source report identifier, tool and version if supplied, artifact identity if supplied, selected excerpt, and report limitations. For each finding record FACT, EVIDENCE, INFERENCE or UNKNOWN; quote only relevant text and keep suggestions separate from observed facts. Do not guess absent metadata, offsets or runtime behavior. Disagreement between tools remains unresolved until corroborated. Do not share reports containing secrets.

For an arithmetic example, a selected educational pseudocode excerpt `return a > b ? a : b;` supports a conditional maximum operation, but its original symbol, caller semantics and runtime tests are unknown.

## Unified QA command

From the repository root, with the project's declared supported Node version:

```sh
npm run verify:crea-unified-qa
```

Runs only the four existing standalone synthetic test suites. This command does not execute an analysis provider or inspect an artifact. It is not full CI, a registered CREA MCP operation, an automated release gate, or proof of Android support. See [prior staging verification](crea-unified-qa-verification.md) for earlier reported results. Current integration is a package script and review documentation; live provider integration remains out of scope.

## Acceptance

Check the package script references exactly the four existing test files, preserve all prior scripts, verify source hashes, and run the test command in an appropriate Node environment. Report actual results separately from prior runs.
