import { describe, expect, it } from "vitest";
import { hello } from "./index";

describe("@repo/worker", () => {
  it("has a smoke test", () => {
    expect(hello()).toContain("@repo/worker");
  });
});
