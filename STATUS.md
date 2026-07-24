# Implementation status

## Ready now

- Run a deterministic end-to-end shipping simulation.
- Inspect every stage artifact.
- Enforce approval and evidence policies.
- Compare output against a sealed eval fixture.
- Use the contracts as the integration boundary for real adapters.

## Deliberately simulated

| Capability | Current adapter | Production replacement |
|---|---|---|
| Code execution | `MockExecutor` | Codex/Claude/OpenCode worker in a sandboxed worktree |
| Browser QA | `MockBrowserVerifier` | Playwright/CDP service with screenshots and trace files |
| Pull request | local manifest | GitHub/GitLab API adapter |
| Deployment | release plan only | Vercel/Fly/Render/Kubernetes adapter |
| Telemetry | measurement plan | PostHog/OpenTelemetry/warehouse adapter |

## Not safe to automate without additional controls

- Unattended production deployment
- Database destructive migrations
- Purchases or cloud-spend changes
- Customer email or public posting
- Secret rotation
- Legal, compliance, or security attestations

The policy engine blocks these by default unless a production adapter verifies an explicit approval token.
