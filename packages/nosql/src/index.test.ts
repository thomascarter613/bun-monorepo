import { describe, expect, it } from "vitest";
import { hello } from "./index";

describe("@repo/nosql", () => {
  it("has a smoke test", () => {
    expect(hello()).toContain("@repo/nosql");
  });
});
