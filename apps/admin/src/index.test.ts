import { describe, expect, it } from "vitest";
import { hello } from "./index";

describe("@repo/admin", () => {
  it("has a smoke test", () => {
    expect(hello()).toContain("@repo/admin");
  });
});
