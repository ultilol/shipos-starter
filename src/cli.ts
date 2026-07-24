import { cp, mkdir, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { MockBrowserVerifier } from "./adapters/mock-browser.ts";
import { MockExecutor } from "./adapters/mock-executor.ts";
import { runShipOS } from "./core/orchestrator.ts";
import { renderReport } from "./report.ts";

function usage(): never {
  console.error(`ShipOS

Commands:
  init <repository-path>
  run <feature-request.json> [--root <shipos-root>] [--fixed-id <id>]
  report <run-directory>
`);
  process.exit(1);
}

function flag(args: string[], name: string): string | undefined {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : undefined;
}

async function main() {
  const [command, target, ...rest] = process.argv.slice(2);
  if (!command) usage();

  if (command === "init") {
    if (!target) usage();
    const repository = resolve(target);
    const metadata = join(repository, ".shipos");
    await mkdir(join(metadata, "runs"), { recursive: true });
    await writeFile(join(metadata, "README.md"), "# ShipOS metadata\n\nRun artifacts live in `runs/`.\n", "utf8");
    const configSource = resolve("shipos.config.json");
    await cp(configSource, join(repository, "shipos.config.json"), { force: false }).catch(() => undefined);
    console.log(`Initialized ShipOS metadata at ${metadata}`);
    return;
  }

  if (command === "run") {
    if (!target) usage();
    const root = resolve(flag(rest, "--root") ?? ".");
    const fixedId = flag(rest, "--fixed-id");
    const result = await runShipOS({
      root,
      requestPath: resolve(target),
      fixedId,
      executor: new MockExecutor(),
      browser: new MockBrowserVerifier(),
    });
    const report = await renderReport(result.runDir);
    await writeFile(join(result.runDir, "REPORT.md"), report, "utf8");
    console.log(report);
    console.log(`Artifacts: ${result.runDir}`);
    process.exitCode = result.manifest.status === "failed" ? 1 : 0;
    return;
  }

  if (command === "report") {
    if (!target) usage();
    console.log(await renderReport(resolve(target)));
    return;
  }

  usage();
}

main().catch((error) => {
  console.error(error instanceof Error ? error.stack : error);
  process.exit(1);
});
