import { describe, expect, it } from "vitest";
import { getProjectBySlug, projectDetails } from "./projectDetails";

describe("technology project details", () => {
  const techProjects = projectDetails.filter((project) => project.serviceSlug === "tech-projects");

  it("publishes only the three currently featured projects", () => {
    expect(projectDetails.map((project) => project.title)).toEqual([
      "Climate Literacy & Environmental Awareness Project",
      "Issue Hive",
      "Pulse AI",
    ]);
  });

  it("lists only the two current technology projects", () => {
    expect(techProjects.map((project) => project.title)).toEqual([
      "Issue Hive",
      "Pulse AI",
    ]);
  });

  it("records the Issue Hive award", () => {
    expect(techProjects.filter((project) => project.recognition).map((project) => project.title)).toEqual([
      "Issue Hive",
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

  it("resolves the previous climate project URL to the current project", () => {
    expect(getProjectBySlug("fellowship-community-labs")?.slug).toBe("climate-literacy-all-in-fellowship");
  });

  it("does not expose project details that are not in the current portfolio", () => {
    expect(getProjectBySlug("smarttrails")).toBeUndefined();
    expect(getProjectBySlug("edu-connect-global")).toBeUndefined();
    expect(getProjectBySlug("digital-rights-awareness-series")).toBeUndefined();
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
