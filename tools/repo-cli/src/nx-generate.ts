const args = Bun.argv.slice(2);

const denied = new Set([
  "run",
  "affected",
  "graph",
  "serve",
  "build",
  "test",
  "lint",
  "format",
  "daemon",
  "cloud",
  "connect",
]);

if (args.length === 0 || ["-h", "--help", "help"].includes(args[0] ?? "")) {
  console.log(`
Nx generator island wrapper

Allowed:
  bun run nxg <generator> [options]
  bun run nxg @nx/plugin:generator tools/generators/src/generators/my-generator

Blocked:
  nx run / affected / build / test / lint / graph / cloud / daemon

Use moon for all repo task orchestration.
`);
  process.exit(0);
}

if (denied.has(args[0] ?? "")) {
  console.error(`Blocked Nx command: ${args[0]}`);
  console.error("This repo uses moon for task orchestration. Nx is generator-only.");
  process.exit(1);
}

const nxArgs = ["nx", "generate", ...args, "--no-interactive"];
const proc = Bun.spawnSync(["bunx", ...nxArgs], {
  stdout: "inherit",
  stderr: "inherit",
  stdin: "inherit",
});

process.exit(proc.exitCode ?? 1);
