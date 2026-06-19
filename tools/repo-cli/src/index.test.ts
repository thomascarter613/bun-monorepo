import { describe, expect, it } from "vitest";
import { hello } from "./index";

describe("@repo/repo-cli", () => {
  it("has a smoke test", () => {
    expect(hello()).toContain("@repo/repo-cli");
  });
});
