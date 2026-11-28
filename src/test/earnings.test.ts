import { describe, it, expect } from "vitest";
import { artisanEarnings } from "@/lib/data";
describe("artisanEarnings", () => {
  it("artisans keep 90% of each sale", () => { expect(artisanEarnings(1000, 3)).toBe(2700); });
});
