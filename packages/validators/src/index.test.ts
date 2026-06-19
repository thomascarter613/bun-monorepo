import { describe, expect, it } from "vitest";
import { hello } from "./index";

describe("@repo/validators", () => {
  it("has a smoke test", () => {
    expect(hello()).toContain("@repo/validators");
  });
});
