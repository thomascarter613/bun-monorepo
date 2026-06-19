# Monorepo Operating Model

## Ownership boundaries

- `apps/*`: deployable applications.
- `services/*`: deployable backend services and workers.
- `packages/*`: reusable libraries, configuration, clients, validators, and shared utilities.
- `tools/*`: internal developer tooling, generators, scripts, and repo automation.
- `policies/*`: policy-as-code and governance checks.
- `docs/*`: architecture, decisions, playbooks, and generated API docs.

## Tool ownership

- Bun owns package installation, workspace linking, runtime scripts, and `bun.lock`.
- proto owns language/tool version pinning.
- moon owns project discovery, project graph, task graph, caching, and CI task execution.
- Biome owns formatting and JS/TS linting.
- Lefthook owns local Git hooks.
- Vitest owns unit/component tests.
- Playwright owns E2E/browser tests.
- Changesets owns package versioning and changelogs.
- Renovate owns automated dependency PRs.
- Gitleaks/Trivy/Scorecard/CodeQL own security checks.
- Nx is generator-only through a wrapper.
