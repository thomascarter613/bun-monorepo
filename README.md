# Ultimate TypeScript Monorepo

A TypeScript-first monorepo scaffold using Bun, proto, moon, Biome, Lefthook, Vitest, Playwright, Gitleaks, Renovate, Syncpack, Knip, Changesets, Commitlint, Trivy, TypeDoc, Docker Compose, Dev Containers, GitHub Actions, and optional generator-only Nx wrapping.

## Principles

1. Bun owns package management and the JS/TS runtime.
2. proto pins toolchain versions.
3. moon owns the project graph, task graph, caching, and CI task orchestration.
4. Biome owns formatting and JS/TS linting.
5. Lefthook owns fast local Git hooks.
6. Nx is not the task runner. Nx is allowed only as a hidden generator engine through `bun run nxg`.

## First commands

```bash
bun install
bun run prepare
bun run repo:health
bun run check
bun run typecheck
bun run test
```

## Generate projects

Native generator:

```bash
bun run gen package my-lib
bun run gen app web-app
bun run gen service api-service
```

Nx generator wrapper, if enabled:

```bash
bun run nxg @nx/plugin:generator tools/generators/src/generators/my-generator
```

Do not use `nx run`, `nx affected`, or Nx task orchestration. Use moon for all tasks.
