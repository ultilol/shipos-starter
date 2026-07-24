#!/usr/bin/env sh
set -eu
npm run verify
npm run demo
echo "Demo complete. Inspect .shipos/runs/demo-team-billing"
