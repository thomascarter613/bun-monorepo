import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const [kind, rawName] = Bun.argv.slice(2);

const help = `
Usage:
  bun run gen package <name>
  bun run gen app <name>
  bun run gen service <name>
  bun run gen tool <name>

Examples:
  bun run gen package payments
  bun run gen app dashboard
  bun run gen service api
`;

if (!kind || !rawName || ["-h", "--help", "help"].includes(kind)) {
  console.log(help);
  process.exit(kind ? 0 : 1);
}

const allowedKinds = new Set(["package", "app", "service", "tool"]);
if (!allowedKinds.has(kind)) {
  console.error(`Unknown generator kind: ${kind}`);
  console.log(help);
  process.exit(1);
}

const name = rawName
  .replace(/^@repo\//, "")
  .replace(/[^a-zA-Z0-9-_]/g, "-")
  .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
  .toLowerCase();

const base =
  kind === "package"
    ? "packages"
    : kind === "app"
      ? "apps"
      : kind === "service"
        ? "services"
        : "tools";
const dir = join(base, name);
const packageName = `@repo/${name}`;
const layer = kind === "package" ? "library" : kind === "tool" ? "tool" : "application";
const stack =
  kind === "app"
    ? "frontend"
    : kind === "service"
      ? "backend"
      : kind === "tool"
        ? "infrastructure"
        : "unknown";

if (existsSync(dir)) {
  console.error(`${dir} already exists.`);
  process.exit(1);
}

function write(path: string, content: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
}

write(
  join(dir, "package.json"),
  `${JSON.stringify(
    {
      name: packageName,
      version: "0.1.0",
      private: true,
      type: "module",
      exports: { ".": "./src/index.ts" },
      scripts: {
        dev: "bun --watch src/index.ts",
        build: "tsup",
        typecheck: "tsc -p tsconfig.json --noEmit",
        test: "vitest run --passWithNoTests",
        lint: "biome lint .",
        format: "biome format --write .",
      },
      dependencies: {},
      devDependencies: {},
    },
    null,
    2,
  )}\n`,
);

write(
  join(dir, "tsconfig.json"),
  `{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "rootDir": "src",
    "outDir": "dist"
  },
  "include": ["src/**/*.ts", "src/**/*.tsx"],
  "exclude": ["dist", "build", "coverage", "node_modules"]
}\n`,
);

write(
  join(dir, "moon.yml"),
  `language: "typescript"
layer: "${layer}"
stack: "${stack}"
`,
);

write(
  join(dir, "src/index.ts"),
  `export const name = "${packageName}";

export function hello(): string {
  return \`Hello from ${packageName}\`;
}
`,
);

write(
  join(dir, "src/index.test.ts"),
  `import { describe, expect, it } from "vitest";
import { hello } from "./index";

describe("${packageName}", () => {
  it("has a smoke test", () => {
    expect(hello()).toContain("${packageName}");
  });
});
`,
);

console.log(`Created ${kind}: ${dir}`);
console.log("Next: bun install && bun run repo:health");
