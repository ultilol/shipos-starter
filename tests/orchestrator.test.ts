import assert from "node:assert/strict";
import { mkdtemp, cp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { MockBrowserVerifier } from "../src/adapters/mock-browser.ts";
import { MockExecutor } from "../src/adapters/mock-executor.ts";
import { runShipOS } from "../src/core/orchestrator.ts";

async function tempRoot(): Promise<string> {
  const root = await mkdtemp(join(tmpdir(), "shipos-test-"));
  await cp("shipos.config.json", join(root, "shipos.config.json"));
  return root;
}

test("happy path creates all eight stage records", async () => {
  const root = await tempRoot();
  const { manifest } = await runShipOS({
    root,
    requestPath: "examples/feature-request.json",
    fixedId: "test-happy",
    executor: new MockExecutor(),
    browser: new MockBrowserVerifier(),
  });
  assert.equal(manifest.stages.length, 8);
  assert.deepEqual(manifest.stages.map((stage) => stage.name), [
    "frame", "plan", "build", "review", "qa", "release", "docs", "observe",
  ]);
  assert.equal(manifest.status, "ready");
  const persisted = JSON.parse(await readFile(join(root, ".shipos/runs/test-happy/manifest.json"), "utf8"));
  assert.equal(persisted.runId, "test-happy");
});

test("production risk blocks without an approval token", async () => {
  const root = await tempRoot();
  const source = JSON.parse(await readFile("examples/feature-request.json", "utf8"));
  source.risk.touchesProduction = true;
  source.approvals = {};
  const requestPath = join(root, "request.json");
  await BunOrNodeWrite(requestPath, source);

  const { manifest } = await runShipOS({
    root,
    requestPath,
    fixedId: "test-blocked",
    executor: new MockExecutor(),
    browser: new MockBrowserVerifier(),
  });
  assert.equal(manifest.status, "blocked");
  assert.ok(manifest.blockedBy.includes("approval:production_deploy"));
});

async function BunOrNodeWrite(path: string, value: unknown): Promise<void> {
  const { writeFile } = await import("node:fs/promises");
  await writeFile(path, `${JSON.stringify(value, null, 2)}\n`, "utf8");
}
