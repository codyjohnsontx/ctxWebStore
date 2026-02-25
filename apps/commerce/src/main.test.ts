import { describe, expect, it } from "vitest";
import { riskFromStripeOutcome } from "./lib/fraud.js";

describe("riskFromStripeOutcome", () => {
  it("maps highest to 90", () => {
    expect(riskFromStripeOutcome("highest")).toBe(90);
  });

  it("uses fallback for unknown values", () => {
    expect(riskFromStripeOutcome("unknown")).toBe(50);
  });
});
