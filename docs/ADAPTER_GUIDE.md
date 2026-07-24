# Adapter implementation guide

## Executor adapter

Implement `ExecutorAdapter` without changing the orchestrator. A production executor should:

1. Create an ephemeral environment pinned to the requested commit.
2. copy or clone the repository into an isolated worktree;
3. inspect repository instructions under a fixed control-plane policy;
4. return structured artifacts, logs, exit codes, patch hash, and cost;
5. upload evidence directly to trusted storage;
6. destroy the environment after retention checks.

## Browser adapter

Implement `BrowserVerifier` with Playwright or CDP. Record browser version, viewport, locale, base URL, authenticated profile ID, screenshots, traces, console errors, failed requests, and accessibility results.

## Provider-action adapters

Git, CI, deploy, analytics, and messaging adapters should share four properties: idempotency key, least-privilege credential, dry-run mode, and a typed result containing provider identifiers and hashes.

## Registration

Prefer an explicit adapter registry over dynamic discovery. Configuration chooses one registered adapter per capability. Tests should run against deterministic mocks and contract tests should run against every real adapter.
