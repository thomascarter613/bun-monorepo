import { describe, expect, it } from "vitest";
import { hello } from "./index";

describe("@repo/test-utils", () => {
  it("has a smoke test", () => {
    expect(hello()).toContain("@repo/test-utils");
  });
});
