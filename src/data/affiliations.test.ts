import { describe, expect, it, vi } from "vitest";
import { getRelevantExperiences } from "./affiliations";

describe("relevant experiences", () => {
  it("shows Ctrl Bits as 1 year and 7 months in December 2026", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-05T12:00:00"));

    try {
      expect(getRelevantExperiences()).toContainEqual(
        expect.objectContaining({
          title: "Digital Marketer",
          company: "Ctrl Bits",
          dateRange: "Jun 2025 - Present",
          duration: "1 yr 7 mos",
        }),
      );
    } finally {
      vi.useRealTimers();
    }
  });

  it("places the new Paramendo Nepal role above Business Operations Intern", () => {
    expect(getRelevantExperiences().map((experience) => experience.title)).toEqual([
      "Digital Marketer",
      "Board Member",
      "Marketing, Communication & Outreach Associate",
      "Business Operations Intern",
      "Fellow",
      "Sustainability Mentee",
    ]);
  });

  it("shows the Paramendo Nepal associate role as starting this month", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-05T12:00:00"));

    try {
      expect(getRelevantExperiences()).toContainEqual(
        expect.objectContaining({
          title: "Marketing, Communication & Outreach Associate",
          company: "Paramendo Nepal",
          dateRange: "Dec 2026 - Present",
          duration: "1 mo",
        }),
      );
    } finally {
      vi.useRealTimers();
    }
  });

  it("links both Paramendo Nepal roles to the company website", () => {
    const paramendoExperiences = getRelevantExperiences().filter(
      (experience) => experience.company === "Paramendo Nepal",
    );

    expect(paramendoExperiences.map((experience) => experience.link)).toEqual([
      "https://paramendonepal.com/",
      "https://paramendonepal.com/",
    ]);
  });

  it("links ALL In Foundation to its website", () => {
    expect(getRelevantExperiences()).toContainEqual(
      expect.objectContaining({
        company: "ALL In Foundation (AIF)",
        link: "https://allinfoundation.org.np/#top",
      }),
    );
  });

  it("includes the Rotaract Club of Kirtipur communications and graphic design role", () => {
    expect(getRelevantExperiences()).toContainEqual(
      expect.objectContaining({
        title: "Board Member",
        company: "Rotaract Club of Kirtipur",
        dateRange: "Jun 2025 - Present",
        link: "https://www.instagram.com/rotaract_kirtipur/",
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
