# Quickstart

## 1. Verify the starter

```bash
npm run verify
```

The test checks stage ordering and approval blocking. The eval compares a deterministic run to a sealed expectation.

## 2. Run the example

```bash
npm run demo
```

Inspect:

```text
.shipos/runs/demo-team-billing/
  input.json
  policy.json
  manifest.json
  REPORT.md
  frame/problem-frame.json
  plan/plan.json
  build/work-order.json
  review/review.json
  qa/browser-report.json
  release/release-manifest.json
  docs/docs-checklist.json
  observe/measurement-plan.json
```

## 3. Create a real request

Copy `examples/feature-request.json`. Pin the repository commit. Keep one user outcome per request. Put irreversible risks in the `risk` object; do not bury them in prose.

## 4. Replace one adapter at a time

Start with the executor. Implement the `ExecutorAdapter` contract and keep the mock browser. Then add Playwright, Git provider, CI, deployment, and telemetry adapters. Keep the deterministic mocks for regression tests.
