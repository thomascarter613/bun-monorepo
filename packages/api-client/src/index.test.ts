import { describe, expect, it } from "vitest";
import { hello } from "./index";

describe("@repo/api-client", () => {
  it("has a smoke test", () => {
    expect(hello()).toContain("@repo/api-client");
  });
});
