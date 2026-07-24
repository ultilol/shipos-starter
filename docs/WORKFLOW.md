# Shipping workflow

## Input quality gate

A request must identify a user, outcome, acceptance criteria, constraints, non-goals, and a success metric. Bundled roadmaps should be split into separate runs.

## Planning gate

The plan must include state transitions, data flow, failure handling, trust boundaries, test coverage, rollout, and rollback. Open decisions remain blockers.

## Build gate

The executor works in a disposable environment pinned to a commit. It returns a patch and structured evidence. The control plane never accepts “done” as evidence.

## QA gate

Browser and headless verification map directly to acceptance criteria. A production browser adapter should save screenshots, traces, console errors, network failures, accessibility results, and environment metadata.

## Release gate

A release manifest names one artifact, one commit, one migration set, one rollout strategy, and one rollback. Production action requires an approval token scoped to that manifest hash.

## Observation gate

Telemetry is part of the feature definition. The run remains open until the first checkpoint or until a human explicitly closes it as “release-ready only.”
