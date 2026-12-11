#!/bin/bash
# Referenztests auf dem Heimserver, im selben Playwright-Image wie auf GitHub (.github/workflows/tests.yml).
#
# Aufruf: werkzeuge/test.sh               Tests laufen lassen
#         werkzeuge/test.sh --referenz-neu Referenzwerte (tests/referenz/*.json) neu schreiben, nur nach einer
#                                          absichtlichen Änderung einer Rechnung; den Unterschied vor dem Commit ansehen
set -euo pipefail
cd "$(dirname "$0")/.."
IMAGE=mcr.microsoft.com/playwright:v1.55.0-noble@sha256:b27e719ecbfef153e13fd24e8341736733bf2658b229677eb21ff57ff5d7fb29
ARG=()
[ "${1:-}" = "--referenz-neu" ] && ARG=(--update-snapshots)
docker run --rm --user "$(id -u):$(id -g)" -e HOME=/tmp -e npm_config_cache=/tmp/npm \
  -v "$PWD:/repo" -w /repo "$IMAGE" \
  sh -c "npm ci --no-audit --no-fund --loglevel=error && npx playwright test ${ARG[*]:-}"
