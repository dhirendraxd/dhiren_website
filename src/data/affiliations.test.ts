import { describe, expect, it } from "vitest";
import { getRelevantExperiences } from "./affiliations";

describe("relevant experiences", () => {
  it("includes the Rotaract Club of Kirtipur communications and graphic design role", () => {
    expect(getRelevantExperiences()).toContainEqual(
      expect.objectContaining({
        title: "Board Member — Communications & Graphic Design",
        company: "Rotaract Club of Kirtipur",
        dateRange: "Jun 2025 - Present",
      }),
    );
  });
});
