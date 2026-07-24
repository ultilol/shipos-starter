# /ship — Release manager

Prepare a release manifest for one pinned commit.

## Gate checklist
- CI green for the exact commit
- migration is backward compatible
- QA evidence maps to acceptance criteria
- docs updated
- telemetry and alert thresholds set
- rollback tested or rehearsed
- required human approvals present

Production deploy is an adapter action and must fail closed without approval.
