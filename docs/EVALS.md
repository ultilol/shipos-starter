# Evaluation strategy

## Why eval the workflow

Unit tests prove code paths. Evals prove the system still produces the expected operational artifact under a fixed request and policy.

## Current sealed eval

`evals/fixtures/happy-path.json` seals:

- final status
- exact stage sequence
- evidence kinds
- blocker count

Run with:

```bash
npm run eval
```

## Production eval families

1. **Planning:** required risks and failure modes are surfaced.
2. **Patch quality:** repository tests, static analysis, and independent review.
3. **Browser:** deterministic user journeys and visual baselines.
4. **Release safety:** approvals, migration compatibility, idempotency, rollback.
5. **Operations:** alerts fire and evidence remains retrievable.
6. **Economics:** cost, latency, and human-review minutes.

Publish model, prompt, tool, policy, fixture, and commit versions with every score. Never compare scores from different hidden harnesses as if they were equivalent.
