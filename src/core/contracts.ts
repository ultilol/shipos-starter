export const STAGES = [
  "frame",
  "plan",
  "build",
  "review",
  "qa",
  "release",
  "docs",
  "observe",
] as const;

export type StageName = (typeof STAGES)[number];
export type GateName =
  | "production_deploy"
  | "destructive_migration"
  | "external_communication"
  | "spend_change";

export type RunStatus = "running" | "blocked" | "failed" | "ready";
export type StageStatus = "pending" | "running" | "passed" | "blocked" | "failed";

export interface FeatureRequest {
  schemaVersion: 1;
  repository: {
    name: string;
    path: string;
    baseBranch: string;
    commit?: string;
  };
  feature: {
    title: string;
    outcome: string;
    user: string;
    constraints: string[];
    nonGoals: string[];
    acceptanceCriteria: string[];
    successMetric: string;
  };
  risk: {
    touchesProduction: boolean;
    destructiveMigration: boolean;
    externalCommunication: boolean;
    spendChange: boolean;
  };
  approvals: Partial<Record<GateName, string>>;
  requestedBy: string;
}

export interface Evidence {
  kind: "tests" | "browser" | "review" | "rollback" | "docs" | "telemetry";
  status: "pass" | "fail" | "planned";
  path: string;
  summary: string;
  sha256?: string;
}

export interface StageRecord {
  name: StageName;
  status: StageStatus;
  startedAt: string;
  finishedAt?: string;
  summary: string;
  artifacts: string[];
  evidence: Evidence[];
  blockedBy: string[];
}

export interface RunManifest {
  schemaVersion: 1;
  runId: string;
  createdAt: string;
  requestPath: string;
  requestHash: string;
  repositoryCommit: string;
  policyHash: string;
  status: RunStatus;
  stages: StageRecord[];
  blockedBy: string[];
  adapterVersions: Record<string, string>;
}

export interface StageContext {
  root: string;
  runDir: string;
  request: FeatureRequest;
  manifest: RunManifest;
}

export interface StageResult {
  summary: string;
  artifacts: Record<string, unknown>;
  evidence: Evidence[];
  blockedBy?: string[];
}

export interface ExecutorAdapter {
  readonly name: string;
  readonly version: string;
  frame(context: StageContext): Promise<StageResult>;
  plan(context: StageContext): Promise<StageResult>;
  build(context: StageContext): Promise<StageResult>;
  review(context: StageContext): Promise<StageResult>;
  release(context: StageContext): Promise<StageResult>;
  docs(context: StageContext): Promise<StageResult>;
  observe(context: StageContext): Promise<StageResult>;
}

export interface BrowserVerifier {
  readonly name: string;
  readonly version: string;
  verify(context: StageContext): Promise<StageResult>;
}
