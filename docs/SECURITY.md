# Security and safety model

## Default stance

Assume agents are fallible, repositories may contain hostile instructions, browser content is untrusted, and provider credentials can cause irreversible damage.

## Required controls for production

- Ephemeral sandbox per run; no host filesystem access
- Read-only repository mount until a worktree is created
- Network egress allowlist per stage
- Secret broker issuing short-lived, least-privilege credentials
- Prompt-injection isolation: repository content cannot modify control-plane policy
- Signed approval tokens scoped to artifact hashes
- Immutable audit log and evidence retention
- Dependency and secret scanning before release
- Database migration classifier and backward-compatibility check
- Browser sessions separated by tenant and environment
- Spend limits per provider, run, and day

## Threats

| Threat | Mitigation |
|---|---|
| Repository prompt injection | Treat files as data; fixed system policy outside worktree |
| Agent exfiltration | Egress allowlist, redaction, canary secrets |
| Duplicate deploy or email | Idempotency keys and provider-side dedupe |
| Approval replay | Hash-scoped, expiring, single-use approval token |
| Evidence forgery | Upload directly from runner with signed metadata |
| Cross-tenant browser leakage | Isolated profiles and encrypted cookie vault |
| Cost runaway | Hard budgets and kill switch |

## Incident minimum

Freeze the run, revoke credentials, preserve artifacts, identify affected commit and environment, roll back, notify the owner, and create a regression fixture before re-enabling automation.
