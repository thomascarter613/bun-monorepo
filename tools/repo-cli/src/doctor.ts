import { existsSync, readFileSync } from "node:fs";

const requiredFiles = [
  "package.json",
  "bun.lock",
  ".prototools",
  ".moon/workspace.yml",
  ".moon/toolchains.yml",
  ".moon/tasks/typescript.yml",
  "tsconfig.base.json",
  "biome.json",
  "lefthook.yml",
  "commitlint.config.cjs",
  "vitest.config.ts",
  "playwright.config.ts",
  "gitleaks.toml",
  "renovate.json",
  "syncpack.config.cjs",
  "knip.json",
  "typedoc.json",
  "dependency-cruiser.config.cjs",
  "docker-compose.yml",
  ".devcontainer/devcontainer.json",
  ".github/workflows/ci.yml",
  ".github/workflows/security.yml",
  ".github/workflows/release.yml",
  "CODEOWNERS",
  "CONTRIBUTING.md",
  "SECURITY.md",
  "docs/checklists/monorepo-coverage.md",
];

const packageJson = JSON.parse(readFileSync("package.json", "utf8"));
const requiredDevDeps = [
  "@moonrepo/cli",
  "typescript",
  "@biomejs/biome",
  "lefthook",
  "vitest",
  "@vitest/coverage-v8",
  "@playwright/test",
  "syncpack",
  "knip",
  "@changesets/cli",
  "@commitlint/cli",
  "@commitlint/config-conventional",
  "typedoc",
  "tsup",
  "tsx",
  "dependency-cruiser",
  "madge",
  "markdownlint-cli2",
  "prettier",
  "cspell",
  "@stoplight/spectral-cli",
  "@cyclonedx/cyclonedx-npm",
  "publint",
  "@arethetypeswrong/cli",
  "plop",
  "hygen",
];

const errors: string[] = [];

for (const file of requiredFiles) {
  if (!existsSync(file)) errors.push(`Missing required file: ${file}`);
}

if (!packageJson.private) errors.push("Root package.json must be private.");
if (!packageJson.packageManager?.startsWith("bun@"))
  errors.push("Root packageManager must pin Bun.");
if (!Array.isArray(packageJson.workspaces))
  errors.push("Root package.json must declare workspaces.");

const devDeps = packageJson.devDependencies ?? {};
for (const dep of requiredDevDeps) {
  if (!devDeps[dep]) errors.push(`Missing devDependency: ${dep}`);
}

const workspaces = packageJson.workspaces ?? [];
for (const expected of ["apps/*", "packages/*", "services/*", "tools/*"]) {
  if (!workspaces.includes(expected)) errors.push(`Missing workspace glob: ${expected}`);
}

if (errors.length > 0) {
  console.error("Repository health check failed:\n");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log("Repository health check passed.");
