# Architecture

## Core idea

ShipOS is a control plane, not a monolithic coding model. The orchestrator advances a run through a fixed state machine. Provider-specific behavior lives behind small adapters.

```text
CLI / future web UI / CI
          |
          v
    Run contract + policy
          |
          v
      Orchestrator
   /        |         \\
executor  browser    artifact store
   |        |             |
agent      CDP       local JSON -> Postgres/S3
```

## Boundaries

### Contract layer

`src/core/contracts.ts` defines requests, stages, evidence, manifests, and adapters. The same contract should generate CLI validation, API schemas, database types, and UI forms.

### Orchestrator

The orchestrator owns stage order, state transitions, retries, policy evaluation, and manifest persistence. It does not know how to call an LLM, click a browser, open a pull request, or deploy.

### Adapters

- `ExecutorAdapter`: framing, plan, build, review, release, docs, observation.
- `BrowserVerifier`: user-path verification and evidence capture.
- Future adapters: Git provider, CI, deploy, telemetry, secrets, billing.

### Artifact store

The starter uses stable JSON files for inspectability and Git-friendly fixtures. Production should store metadata in Postgres and immutable blobs in object storage while preserving the same logical paths and hashes.

## State machine

```text
pending -> running -> passed
                   -> blocked
                   -> failed
```

A run becomes:

- `ready` when every required stage passes and no policy blocker remains;
- `blocked` when the work is complete but an approval or evidence gate remains;
- `failed` on an unrecoverable stage error.

## Idempotency

A production implementation should key every provider action by `runId + stage + artifact hash`. Replaying a run must return the existing action or a safe conflict, never duplicate a deployment or external message.

## Suggested production stack

- Bun + TypeScript control plane
- Postgres for run metadata, approvals, and event log
- S3-compatible storage for traces, screenshots, logs, and patches
- Redis or Postgres queue for workers
- Sandboxed worktrees or ephemeral VMs for coding agents
- Playwright/CDP browser workers
- OpenTelemetry for traces and cost attribution

## Trust boundaries

1. User intent and approvals
2. ShipOS control plane
3. Sandboxed executor
4. Repository and CI
5. Browser session and credentials
6. Deployment provider
7. Production data and telemetry

Treat every boundary crossing as typed, logged, permission-scoped, and replay-safe.
