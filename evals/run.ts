import assert from "node:assert/strict";
import { mkdtemp, cp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { MockBrowserVerifier } from "../src/adapters/mock-browser.ts";
import { MockExecutor } from "../src/adapters/mock-executor.ts";
import { runShipOS } from "../src/core/orchestrator.ts";

const fixture = JSON.parse(await readFile("evals/fixtures/happy-path.json", "utf8"));
const root = await mkdtemp(join(tmpdir(), "shipos-eval-"));
await cp("shipos.config.json", join(root, "shipos.config.json"));
const { manifest } = await runShipOS({
  root,
  requestPath: fixture.request,
  fixedId: "eval-happy",
  executor: new MockExecutor(),
  browser: new MockBrowserVerifier(),
});

const observed = {
  status: manifest.status,
  stages: manifest.stages.map((stage) => stage.name),
  evidenceKinds: [...new Set(manifest.stages.flatMap((stage) => stage.evidence.map((item) => item.kind)))].sort(),
  blockerCount: manifest.blockedBy.length,
};

assert.deepEqual(observed, fixture.sealedExpectation);
console.log(JSON.stringify({ eval: "happy-path", result: "pass", observed }, null, 2));
