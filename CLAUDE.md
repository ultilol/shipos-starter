# ShipOS working agreement

Use the workflow recipes in `skills/` as role-specific operating procedures.

Default sequence:

```text
/office-hours -> /plan -> /build -> /qa -> /ship -> /retro
```

Before implementation, write the expected artifact and acceptance test. During QA, record evidence paths rather than saying “looks good.” Before release, check the rollback plan and approval gates. Keep generated run data out of source files.
