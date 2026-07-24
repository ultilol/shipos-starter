import { join } from "node:path";
import type { RunManifest } from "./core/contracts.ts";
import { readJson } from "./core/store.ts";

export async function renderReport(runDir: string): Promise<string> {
  const manifest = await readJson<RunManifest>(join(runDir, "manifest.json"));
  const lines = [
    `# ShipOS run ${manifest.runId}`,
    "",
    `Status: **${manifest.status.toUpperCase()}**`,
    `Repository commit: \`${manifest.repositoryCommit}\``,
    `Request hash: \`${manifest.requestHash}\``,
    `Policy hash: \`${manifest.policyHash}\``,
    "",
    "## Stages",
    "",
    "| Stage | Status | Summary |",
    "|---|---|---|",
  ];
  for (const stage of manifest.stages) {
    lines.push(`| ${stage.name} | ${stage.status} | ${stage.summary.replaceAll("|", "\\|")} |`);
  }
  lines.push("", "## Evidence", "");
  for (const stage of manifest.stages) {
    for (const evidence of stage.evidence) {
      lines.push(`- **${evidence.kind} / ${evidence.status}:** ${evidence.summary} (\`${evidence.path}\`)`);
    }
  }
  lines.push("", "## Release gates", "");
  if (manifest.blockedBy.length === 0) lines.push("All configured gates are satisfied.");
  else for (const blocker of manifest.blockedBy) lines.push(`- BLOCKED: \`${blocker}\``);
  return `${lines.join("\n")}\n`;
}
