# Troubleshooting

## Node warns about experimental type stripping

Install Bun and rerun. The launcher prefers Bun. The Node fallback is included so the starter remains dependency-free.

## Run is blocked

Open `manifest.json` and inspect `blockedBy`. Add a valid scoped approval only after reviewing the exact manifest and action. Do not remove the gate from policy as a shortcut.

## Eval changed unexpectedly

Compare the observed JSON with the sealed fixture. Decide whether behavior regressed or the fixture intentionally needs a versioned update. Include the reason in the changelog.

## Artifacts are missing

A stage may have failed before persistence. Inspect its stage summary and process output. Production adapters should upload logs even when execution fails.
