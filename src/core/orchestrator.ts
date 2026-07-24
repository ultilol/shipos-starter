import { randomUUID } from "node:crypto";
import { mkdir, readFile } from "node:fs/promises";
import { basename, join, relative, resolve } from "node:path";
import type {
  BrowserVerifier,
  ExecutorAdapter,
  FeatureRequest,
  RunManifest,
  StageContext,
  StageName,
  StageRecord,
  StageResult,
} from "./contracts.ts";
import { STAGES } from "./contracts.ts";
import { unresolvedGates, type PolicyConfig } from "./policy.ts";
import { artifactPath, readJson, sha256, stableJson, writeJson } from "./store.ts";
import { parseFeatureRequest } from "./validation.ts";

export interface RunOptions {
  root: string;
  requestPath: string;
  fixedId?: string;
  executor: ExecutorAdapter;
  browser: BrowserVerifier;
}

export async function loadPolicy(root: string): Promise<PolicyConfig> {
  return readJson<PolicyConfig>(join(root, "shipos.config.json"));
}

async function writeStageArtifacts(runDir: string, stage: StageName, result: StageResult): Promise<string[]> {
  const paths: string[] = [];
  for (const [filename, body] of Object.entries(result.artifacts)) {
    const path = artifactPath(runDir, stage, filename);
    await writeJson(path, body);
    paths.push(relative(runDir, path).replaceAll("\\", "/"));
  }
  return paths;
}

async function executeStage(
  stage: StageName,
  context: StageContext,
  executor: ExecutorAdapter,
  browser: BrowserVerifier,
): Promise<StageResult> {
  if (stage === "qa") return browser.verify(context);
  return executor[stage](context);
}

export async function runShipOS(options: RunOptions): Promise<{ manifest: RunManifest; runDir: string }> {
  const root = resolve(options.root);
  const requestPath = resolve(options.requestPath);
  const requestRaw = await readFile(requestPath, "utf8");
  const request = parseFeatureRequest(JSON.parse(requestRaw));
  const policy = await loadPolicy(root);
  const runId = options.fixedId ?? `${new Date().toISOString().slice(0, 10)}-${randomUUID().slice(0, 8)}`;
  const runDir = join(root, ".shipos", "runs", runId);
  await mkdir(runDir, { recursive: true });

  const manifest: RunManifest = {
    schemaVersion: 1,
    runId,
    createdAt: new Date().toISOString(),
    requestPath: basename(requestPath),
    requestHash: sha256(requestRaw),
    repositoryCommit: request.repository.commit ?? "unpinned",
    policyHash: sha256(stableJson(policy)),
    status: "running",
    stages: [],
    blockedBy: [],
    adapterVersions: {
      executor: `${options.executor.name}@${options.executor.version}`,
      browser: `${options.browser.name}@${options.browser.version}`,
    },
  };

  await writeJson(join(runDir, "input.json"), request);
  await writeJson(join(runDir, "policy.json"), policy);
  await writeJson(join(runDir, "manifest.json"), manifest);

  for (const stage of STAGES) {
    const record: StageRecord = {
      name: stage,
      status: "running",
      startedAt: new Date().toISOString(),
      summary: "",
      artifacts: [],
      evidence: [],
      blockedBy: [],
    };
    manifest.stages.push(record);
    await writeJson(join(runDir, "manifest.json"), manifest);

    try {
      const context: StageContext = { root, runDir, request, manifest };
      const result = await executeStage(stage, context, options.executor, options.browser);
      record.artifacts = await writeStageArtifacts(runDir, stage, result);
      record.evidence = result.evidence;
      record.summary = result.summary;
      record.blockedBy = result.blockedBy ?? [];
      record.status = record.blockedBy.length ? "blocked" : "passed";
    } catch (error) {
      record.status = "failed";
      record.summary = error instanceof Error ? error.message : String(error);
      record.blockedBy = ["stage-error"];
    }
    record.finishedAt = new Date().toISOString();

    if (record.status === "failed") {
      manifest.status = "failed";
      manifest.blockedBy.push(`${stage}:failed`);
      break;
    }
  }

  const gates = unresolvedGates(request, policy);
  manifest.blockedBy.push(...gates);
  if (manifest.status !== "failed") {
    manifest.status = manifest.blockedBy.length ? "blocked" : "ready";
  }
  await writeJson(join(runDir, "manifest.json"), manifest);
  return { manifest, runDir };
}
