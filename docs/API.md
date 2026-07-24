# API contract

The starter is CLI-first. A service implementation should expose the same resources.

## Resources

### `POST /v1/runs`

Creates a run from a `FeatureRequest`. Returns `202 Accepted` with `runId`, input hash, and current state.

### `GET /v1/runs/:runId`

Returns the `RunManifest` and signed URLs for artifacts the caller may access.

### `POST /v1/runs/:runId/approvals`

Body:

```json
{
  "gate": "production_deploy",
  "manifestHash": "sha256:...",
  "approvedBy": "user-id",
  "expiresAt": "2026-07-26T00:00:00Z"
}
```

An approval must be scoped to a manifest hash. Any material artifact change invalidates it.

### `POST /v1/runs/:runId/retry`

Retries one failed or blocked stage with an idempotency key.

### `GET /v1/runs/:runId/events`

Returns an append-only event stream for UI updates and audit.

## Error shape

```json
{
  "error": {
    "code": "GATE_BLOCKED",
    "message": "Production deployment approval is missing",
    "details": { "gate": "production_deploy" },
    "requestId": "req_..."
  }
}
```
