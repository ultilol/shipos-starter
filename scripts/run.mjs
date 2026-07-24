import { spawnSync } from "node:child_process";

const args = process.argv.slice(2);
const bun = spawnSync(process.platform === "win32" ? "where" : "which", ["bun"], { stdio: "ignore" });

let command;
let commandArgs;
if (bun.status === 0) {
  command = "bun";
  commandArgs = args;
} else {
  command = process.execPath;
  commandArgs = ["--experimental-strip-types", ...args];
}

const result = spawnSync(command, commandArgs, { stdio: "inherit", shell: false });
process.exit(result.status ?? 1);
