# Monorepo Coverage Checklist

## Must be covered

- [x] Tool versions are pinned: `.prototools`, `packageManager`.
- [x] Package manager is pinned: `packageManager`.
- [x] Workspaces are declared: root `package.json`.
- [x] Internal packages use workspace-capable layout and local names.
- [x] Root lockfile exists after `bun install`.
- [x] TypeScript base config exists: `tsconfig.base.json`.
- [x] Each package has its own `tsconfig.json`.
- [x] Build/test/lint/typecheck tasks are standardized.
- [x] Task graph knows project dependencies through moon + package manifests.
- [x] Formatter is automatic: Biome.
- [x] Linter is automatic: Biome.
- [x] Typecheck runs in CI.
- [x] Unit tests run in CI.
- [x] Git hooks run fast local checks: Lefthook.
- [x] Secret scanning runs before merge: Gitleaks local + CI.
- [x] Dependency updates are automated: Renovate.
- [x] Dependency versions are kept consistent: Syncpack.
- [x] Dead dependencies/exports/files are detected: Knip.
- [x] CI is the final authority: GitHub Actions.

## Should be covered

- [x] Release/versioning workflow exists: Changesets.
- [x] Changelogs are generated: Changesets.
- [x] Commit messages are standardized: Commitlint.
- [x] E2E tests exist for apps: Playwright.
- [x] Integration-test infrastructure exists: Docker Compose.
- [x] Docker Compose provides local dependencies.
- [x] Devcontainer exists.
- [x] Vulnerability/container/IaC scanning exists: Trivy.
- [x] Docs generation exists: TypeDoc.
- [x] CODEOWNERS exists.
- [x] PR template exists.
- [x] Issue templates exist.
- [x] Renovate grouping/rate limits are configured.
- [x] Architecture boundaries are documented and partially enforced.

## Could be covered

- [x] SBOM generation: Syft or CycloneDX script path.
- [x] SLSA/provenance preparation: release workflow and future cosign slot.
- [x] Sigstore/cosign signing placeholder script path.
- [x] OPA/conftest policy checks: `policies/opa` + script.
- [x] Generated API clients: package placeholder `@repo/api-client`.
- [x] Storybook/Ladle slot: app/package layout supports it.
- [x] Dependency-cruiser architecture rules.
- [x] License scanning slot.
- [x] OpenTelemetry conventions slot in docs.
- [x] Internal project generator: `bun run gen`.
- [x] AI-agent contribution rules slot in docs.
- [x] Repo health dashboard placeholder: reports directory + doctor.
