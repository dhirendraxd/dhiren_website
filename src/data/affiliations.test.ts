import { describe, expect, it } from "vitest";
import { getRelevantExperiences } from "./affiliations";

describe("relevant experiences", () => {
  it("places the Rotaract role before Paramendo Nepal", () => {
    expect(getRelevantExperiences().map((experience) => experience.company)).toEqual([
      "Ctrl Bits",
      "Rotaract Club of Kirtipur",
      "Paramendo Nepal",
      "ALL In Foundation (AIF)",
      "Sustainability Solutions",
    ]);
  });

  it("includes the Rotaract Club of Kirtipur communications and graphic design role", () => {
    expect(getRelevantExperiences()).toContainEqual(
      expect.objectContaining({
        title: "Board Member",
        company: "Rotaract Club of Kirtipur",
        dateRange: "Jun 2025 - Present",
      }),
    );
  });

  it("shows Paramendo Nepal as a three-month role", () => {
    expect(getRelevantExperiences()).toContainEqual(
      expect.objectContaining({
        company: "Paramendo Nepal",
        dateRange: "Aug 2026 - Oct 2026",
        duration: "3 mos",
      }),
    );
  });
});
