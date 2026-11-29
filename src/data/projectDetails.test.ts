import { describe, expect, it } from "vitest";
import { getProjectBySlug, projectDetails } from "./projectDetails";

describe("technology project details", () => {
  const techProjects = projectDetails.filter((project) => project.serviceSlug === "tech-projects");

  it("lists the nine projects from the supplied résumé", () => {
    expect(techProjects.map((project) => project.title)).toEqual([
      "Issue Hive",
      "SmartTrails",
      "Upyog",
      "VoiceLink",
      "Mitra Smart",
      "Edu Connect Global",
      "DevBus",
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

  it("resolves replaced project URLs to their renamed projects", () => {
    expect(getProjectBySlug("university-fit-engine")?.slug).toBe("edu-connect-global");
    expect(getProjectBySlug("ai-hiring-assessment-flow")?.slug).toBe("devbus");
    expect(getProjectBySlug("ngo-volunteer-management")?.slug).toBe("volunteer-recruitment-platform");
  });
});
