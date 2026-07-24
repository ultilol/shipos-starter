# Product specification

## User

A technical founder or small product team that can describe an outcome but cannot afford separate product, engineering, QA, release, and documentation functions.

## Job to be done

“When I need to ship a meaningful feature, turn my intent into a production-ready change with enough evidence that I can approve it confidently.”

## Core object: the run

A run is an immutable attempt to move one feature request through eight stages. It stores inputs, policies, adapter versions, artifacts, evidence, decisions, blockers, and the pinned repository commit.

## MVP

1. Import a feature request and repository metadata.
2. Produce a reviewed plan.
3. Dispatch a bounded implementation work order.
4. Collect test and browser evidence.
5. Generate release, rollback, documentation, and observation artifacts.
6. Block irreversible actions without approvals.

## Non-goals

- General project management
- A universal chat interface
- Replacing Git, CI, or deployment providers
- Claiming code quality without executing repository-specific checks
- Fully autonomous production operation

## Success metrics

- Median feature lead time from approved request to release-ready manifest
- Percentage of runs released without rollback
- Escaped defect rate by severity
- Human review minutes per successful run
- Cost per successful run

## Product moat

The durable asset is the verified run corpus: request, plan, patch, evidence, release result, and observed outcome. That corpus supports better routing, evals, failure prediction, and reusable skills.
