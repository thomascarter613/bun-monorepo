#!/usr/bin/env bash
set -euo pipefail

cat <<'MSG'
External binary tools used by this repo:

Required for full local security coverage:
  - gitleaks
  - trivy
  - syft
  - conftest
  - scorecard
  - semgrep
  - cosign

These are intentionally OS/toolchain-managed instead of npm-managed.
Install them with your preferred package manager, Docker image, or CI action.

Common macOS/Homebrew example:
  brew install gitleaks trivy syft conftest cosign semgrep
  brew install ossf/scorecard/scorecard

Linux users can use each project's official install instructions or run the CI actions.
MSG
