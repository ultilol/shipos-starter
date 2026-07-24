# Deployment

## Local

The starter writes to `.shipos/`. No database or network services are required.

## Production reference topology

```text
web/cli -> API -> Postgres event log
                 |-> queue -> sandbox executor
                 |-> queue -> browser worker
                 |-> object storage (evidence)
                 |-> provider adapters
```

## Release order

1. Provision Postgres and object storage.
2. Deploy API with provider actions disabled.
3. Run deterministic evals in CI.
4. Enable executor in a non-production repository.
5. Enable browser QA against staging.
6. Add Git/CI integration.
7. Add production deploy adapter behind approval gates.
8. Add telemetry and alerting before broad access.

## Environment separation

Use separate credentials, databases, queues, browser profiles, and object-storage prefixes for development, staging, and production. Never let a development run hold production secrets.

## Backup

Back up the Postgres event log and artifact index. Evidence blobs should be versioned and retention-controlled. A run is recoverable when its manifest and content-addressed artifacts are recoverable.
