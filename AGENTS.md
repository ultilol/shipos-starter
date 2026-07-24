# Agent instructions

Read `README.md`, `STATUS.md`, `docs/ARCHITECTURE.md`, and `shipos.config.json` before editing.

Rules:

1. Preserve the contract-first boundary in `src/core/contracts.ts`.
2. Add capabilities through adapters; do not hide provider calls inside the orchestrator.
3. Every new stage artifact needs a schema version, source inputs, and a stable filename.
4. Any release-affecting behavior requires a regression fixture.
5. Missing evidence is a blocked gate, not a soft warning.
6. Keep the default local and dependency-light.
7. Update docs in the same change as behavior.
