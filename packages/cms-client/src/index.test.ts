import { describe, expect, it } from "vitest";
import { hello } from "./index";

describe("@repo/cms-client", () => {
  it("has a smoke test", () => {
    expect(hello()).toContain("@repo/cms-client");
  });
});
