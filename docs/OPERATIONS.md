# Operations runbook

## Daily

- failed and blocked runs
- queue age and worker saturation
- cost per successful run
- missing evidence uploads
- expiring provider credentials

## Release SLOs

- 99.9% control-plane availability
- no duplicate irreversible provider action
- every production action linked to a valid approval and manifest hash
- evidence available within five minutes of stage completion

## Kill switches

Maintain global, tenant, repository, provider, and action-level kill switches. A kill switch must stop new irreversible actions without preventing evidence retrieval or rollback.

## Common failure handling

- **Executor timeout:** terminate sandbox, retain logs, retry from pinned commit.
- **Browser flake:** retry once in a clean profile; repeated failure becomes a blocker.
- **CI mismatch:** trust CI for the exact commit; invalidate local pass evidence.
- **Deploy partial failure:** stop rollout, invoke rollback adapter, open incident.
- **Telemetry unavailable:** block broad rollout unless a human accepts the risk explicitly.
