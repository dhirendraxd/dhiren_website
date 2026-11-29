import { describe, expect, it } from "vitest";
import { getProjectBySlug, projectDetails } from "./projectDetails";

describe("technology project details", () => {
  const techProjects = projectDetails.filter((project) => project.serviceSlug === "tech-projects");

  it("lists the résumé projects and the added Pulse AI project", () => {
    expect(techProjects.map((project) => project.title)).toEqual([
      "Issue Hive",
      "SmartTrails",
      "Upyog",
      "VoiceLink",
      "Mitra Smart",
      "Edu Connect Global",
      "DevBus",
      "Pulse AI",
      "Volunteer Recruitment Platform",
      "Local Produce Marketplace App",
    ]);
  });

  it("records only the two stated project awards", () => {
    expect(techProjects.filter((project) => project.recognition).map((project) => project.title)).toEqual([
      "Issue Hive",
      "Edu Connect Global",
    ]);
  });

  it("links Issue Hive to its live deployment", () => {
    expect(getProjectBySlug("issue-hive-awarded-3rd-prize-at-kist-fair-2082")?.sourceHref).toBe(
      "https://issue-hive-nine.vercel.app/",
    );
  });

  it("lists the Issue Hive technologies", () => {
    expect(getProjectBySlug("issue-hive-awarded-3rd-prize-at-kist-fair-2082")?.technologies).toEqual([
      "React",
      "Firebase",
      "Tailwind CSS",
    ]);
  });

  it("resolves replaced project URLs to their renamed projects", () => {
    expect(getProjectBySlug("university-fit-engine")?.slug).toBe("edu-connect-global");
    expect(getProjectBySlug("ai-hiring-assessment-flow")?.slug).toBe("devbus");
    expect(getProjectBySlug("ngo-volunteer-management")?.slug).toBe("volunteer-recruitment-platform");
    expect(getProjectBySlug("fellowship-community-labs")?.slug).toBe("climate-literacy-all-in-fellowship");
  });

  it("uses the supplied All In climate-literacy project details", () => {
    expect(getProjectBySlug("climate-literacy-all-in-fellowship")).toMatchObject({
      title: "Climate Literacy & Environmental Awareness Project",
      event: "All In Solution Fellowship 2026",
      category: "Climate Education",
    });
  });

  it("records Pulse AI with its stated program", () => {
    expect(getProjectBySlug("pulse-ai")).toMatchObject({
      title: "Pulse AI",
      event: "FutureFront: Powering Digital Innovation through Content & AI",
      summary: expect.stringContaining("turns information found online into scripts, content ideas, and videos"),
      technologies: ["React", "Tailwind CSS", "AI/LLM APIs"],
    });
  });
});
