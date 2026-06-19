import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    include: ["**/*.{test,spec}.ts", "**/*.{test,spec}.tsx"],
    exclude: ["node_modules", "dist", "build", "coverage", "test-results"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
    },
  },
});
