#!/usr/bin/env bash
set -euo pipefail

missing=0
for tool in gitleaks trivy syft conftest scorecard semgrep cosign; do
  if ! command -v "$tool" >/dev/null 2>&1; then
    echo "missing: $tool"
    missing=1
  else
    echo "ok: $tool -> $(command -v "$tool")"
  fi
done

exit "$missing"
