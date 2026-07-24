# Contributing

1. Open an issue describing the user outcome and acceptance evidence.
2. Keep changes inside the smallest relevant boundary.
3. Add or update a deterministic test and eval fixture when behavior changes.
4. Run `npm run verify`.
5. Update README, architecture, API, operations, or security docs if their contract changed.
6. In the pull request, include changed artifacts, evidence paths, risks, and rollback.

Provider adapters should be isolated, typed, idempotent, permission-scoped, and replaceable. Do not weaken fail-closed policy merely to make a demo pass.
