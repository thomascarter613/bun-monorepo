const tool = Bun.argv[2] ?? "external-tool";
console.warn(`\n${tool} is not installed on PATH.`);
console.warn("This repo has config/scripts for it, but the binary is OS/toolchain managed.");
console.warn(
  "Install it with your preferred system manager, proto plugin, Homebrew, Docker image, or CI action.\n",
);
process.exit(0);
