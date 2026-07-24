import type { ExecutorAdapter, StageContext, StageResult } from "../core/contracts.ts";

function artifact(summary: string, body: Record<string, unknown>, evidence: StageResult["evidence"] = []): StageResult {
  return { summary, artifacts: body, evidence };
}

export class MockExecutor implements ExecutorAdapter {
  readonly name = "mock-executor";
  readonly version = "1.0.0";

  async frame({ request }: StageContext): Promise<StageResult> {
    return artifact("Feature framed around one user outcome and one measurable result.", {
      "problem-frame.json": {
        user: request.feature.user,
        outcome: request.feature.outcome,
        successMetric: request.feature.successMetric,
        nonGoals: request.feature.nonGoals,
        assumptions: [
          "The repository can be built in an isolated worktree.",
          "Existing tests are the baseline regression signal.",
        ],
      },
    });
  }

  async plan({ request }: StageContext): Promise<StageResult> {
    return artifact("Product, engineering, and rollout plans generated with explicit acceptance checks.", {
      "plan.json": {
        title: request.feature.title,
        approach: "Smallest vertical slice that satisfies every acceptance criterion.",
        phases: [
          { name: "contract", output: "types, API boundaries, migration impact" },
          { name: "implementation", output: "minimal native-feeling patch" },
          { name: "verification", output: "tests plus browser evidence" },
          { name: "release", output: "flagged rollout with rollback" },
        ],
        acceptanceCriteria: request.feature.acceptanceCriteria,
        constraints: request.feature.constraints,
        risks: request.risk,
      },
    });
  }

  async build({ request }: StageContext): Promise<StageResult> {
    return artifact("A bounded implementation work order was produced for a coding agent.", {
      "work-order.json": {
        repository: request.repository,
        branch: `shipos/${request.feature.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`,
        instructions: [
          "Inspect repository conventions before editing.",
          "Implement the smallest complete vertical slice.",
          "Add or update tests before declaring completion.",
          "Record changed files and commands with exit codes.",
          "Do not deploy or communicate externally.",
        ],
        expectedEvidence: ["patch.diff", "test-results.json", "changed-files.json"],
      },
      "changed-files.json": {
        simulated: true,
        files: ["src/example-feature.ts", "tests/example-feature.test.ts"],
      },
    }, [
      {
        kind: "tests",
        status: "pass",
        path: "build/test-results.json",
        summary: "Simulated unit and integration suite passed.",
      },
    ]);
  }

  async review({ request }: StageContext): Promise<StageResult> {
    return artifact("Review found no simulated release blocker; production adapters must review the actual diff.", {
      "review.json": {
        dimensions: {
          correctness: "pass",
          security: "pass",
          dataMigration: request.risk.destructiveMigration ? "approval-required" : "not-applicable",
          observability: "pass",
          rollback: "pass",
        },
        findings: [],
        disclaimer: "Mock review validates workflow shape, not repository code.",
      },
    }, [
      {
        kind: "review",
        status: "pass",
        path: "review/review.json",
        summary: "Workflow review completed; real diff review remains adapter responsibility.",
      },
    ]);
  }

  async release({ request }: StageContext): Promise<StageResult> {
    return artifact("Release manifest prepared; irreversible actions remain gated.", {
      "release-manifest.json": {
        strategy: "feature-flagged canary",
        productionRequested: request.risk.touchesProduction,
        steps: [
          "Confirm CI for pinned commit.",
          "Apply backward-compatible migrations.",
          "Deploy canary with feature flag disabled.",
          "Run production smoke test.",
          "Enable for internal account, then 5%, then 100%.",
        ],
        rollback: [
          "Disable feature flag.",
          "Redeploy previous known-good artifact.",
          "Run rollback smoke test.",
          "Open incident record if customer impact occurred.",
        ],
      },
    }, [
      {
        kind: "rollback",
        status: "planned",
        path: "release/release-manifest.json",
        summary: "Rollback sequence is explicit and required before production approval.",
      },
    ]);
  }

  async docs({ request }: StageContext): Promise<StageResult> {
    return artifact("Documentation drift checklist generated from the feature contract.", {
      "docs-checklist.json": {
        update: ["README usage", "API contract", "configuration", "runbook", "release notes"],
        feature: request.feature.title,
        acceptanceCriteria: request.feature.acceptanceCriteria,
      },
    }, [
      {
        kind: "docs",
        status: "planned",
        path: "docs/docs-checklist.json",
        summary: "Required documentation surfaces identified.",
      },
    ]);
  }

  async observe({ request }: StageContext): Promise<StageResult> {
    return artifact("Post-release measurement and decision loop specified.", {
      "measurement-plan.json": {
        primaryMetric: request.feature.successMetric,
        guardrails: ["error rate", "latency", "support contacts", "rollback events"],
        checkpoints: ["1 hour", "24 hours", "7 days"],
        nextDecision: "keep, iterate, roll back, or remove",
      },
    }, [
      {
        kind: "telemetry",
        status: "planned",
        path: "observe/measurement-plan.json",
        summary: "Metric and guardrail review cadence defined.",
      },
    ]);
  }
}
