# Contributing

## Local checks

Run before opening a PR:

```bash
bun run repo:health
bun run check
bun run typecheck
bun run test
bun run deps:check
```

## Commit format

Use Conventional Commits:

```txt
feat(scope): add thing
fix(scope): correct thing
docs(scope): explain thing
chore(scope): maintain thing
```

## Tool ownership

- Bun: install/runtime/scripts.
- moon: task graph and project graph.
- Biome: format/lint.
- Lefthook: Git hooks.
- Changesets: package versions/changelogs.
- Nx: generator island only through `bun run nxg`.
