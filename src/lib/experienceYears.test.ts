import { describe, expect, it } from "vitest";
import { getCompletedYears } from "./experienceYears";

describe("getCompletedYears", () => {
  it("increments on the anniversary date and once per year after", () => {
    expect(getCompletedYears("2023-09-05", new Date("2027-09-04T23:59:59Z"))).toBe(3);
    expect(getCompletedYears("2023-09-05", new Date("2027-09-05T00:00:00Z"))).toBe(4);
    expect(getCompletedYears("2023-09-05", new Date("2028-09-05T00:00:00Z"))).toBe(5);
  });

  it("returns zero when the start date is in the future", () => {
    expect(getCompletedYears("2027-09-05", new Date("2026-12-05T00:00:00Z"))).toBe(0);
  });

  it("rejects malformed start dates", () => {
    expect(() => getCompletedYears("2023-13-05")).toThrow("Invalid start date");
    expect(() => getCompletedYears("2023-02-31")).toThrow("Invalid start date");
  });
});
