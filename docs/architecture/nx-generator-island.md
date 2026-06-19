# Nx Generator Island

This repository uses moon as the canonical task runner and project graph owner.

Nx is allowed only for generator/plugin functionality through the wrapper:

```bash
bun run nxg <generator> [options]
```

Rules:

1. Do not use Nx as a task runner.
2. Do not add Nx Cloud.
3. Do not add Nx target defaults for build/test/lint.
4. Do not call `nx run`, `nx affected`, `nx build`, `nx test`, or `nx lint`.
5. If an Nx plugin generator is useful, expose it through `tools/repo-cli/src/nx-generate.ts` or wrap it in a first-class `bun run gen` command.

Why this exists:

- Nx has a strong generator and plugin ecosystem.
- moon is simpler and preferred for task orchestration.
- The wrapper lets the repo consume Nx generator capabilities without letting Nx become the operating model.
