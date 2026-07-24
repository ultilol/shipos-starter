# ShipOS run demo-team-billing

Status: **READY**
Repository commit: `example-commit-7f3a9c2`
Request hash: `fe9b03635d581d2bebda0e41cf4faf819da78b91fa06375be4b46e9ea63cafc4`
Policy hash: `cd59f856025b774e909cc38cd82b8b73d50b15c7266f7d16e45c78b33549349a`

## Stages

| Stage | Status | Summary |
|---|---|---|
| frame | passed | Feature framed around one user outcome and one measurable result. |
| plan | passed | Product, engineering, and rollout plans generated with explicit acceptance checks. |
| build | passed | A bounded implementation work order was produced for a coding agent. |
| review | passed | Review found no simulated release blocker; production adapters must review the actual diff. |
| qa | passed | 4 acceptance scenarios verified by the deterministic mock browser. |
| release | passed | Release manifest prepared; irreversible actions remain gated. |
| docs | passed | Documentation drift checklist generated from the feature contract. |
| observe | passed | Post-release measurement and decision loop specified. |

## Evidence

- **tests / pass:** Simulated unit and integration suite passed. (`build/test-results.json`)
- **review / pass:** Workflow review completed; real diff review remains adapter responsibility. (`review/review.json`)
- **browser / pass:** 4 simulated browser scenarios passed. (`qa/browser-report.json`)
- **rollback / planned:** Rollback sequence is explicit and required before production approval. (`release/release-manifest.json`)
- **docs / planned:** Required documentation surfaces identified. (`docs/docs-checklist.json`)
- **telemetry / planned:** Metric and guardrail review cadence defined. (`observe/measurement-plan.json`)

## Release gates

All configured gates are satisfied.
