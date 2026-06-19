import { describe, expect, it } from "vitest";
import { hello } from "./index";

describe("@repo/docs", () => {
  it("has a smoke test", () => {
    expect(hello()).toContain("@repo/docs");
  });
});
