import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router-dom";
import ServiceShowcase from "./ServiceShowcase";

afterEach(cleanup);

describe("service page project sections", () => {
  it.each(["digital-marketing", "advocacy-community", "tech-projects"] as const)(
    "does not add a bottom case-study section to %s",
    (serviceSlug) => {
      const { container } = render(
        <MemoryRouter initialEntries={[`/${serviceSlug}`]}>
          <ServiceShowcase forcedSlug={serviceSlug} />
        </MemoryRouter>,
      );
      expect(container.querySelector('[aria-labelledby="service-projects-heading"]')).toBeNull();
      expect(container.textContent).not.toContain("Project case studies");
      expect(container.querySelectorAll('a[href^="/projects/"]')).toHaveLength(0);
    },
  );

  it("shows project category counters with icons on the tech-projects page", () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/tech-projects"]}>
        <ServiceShowcase forcedSlug="tech-projects" />
      </MemoryRouter>,
    );
    const statsHeading = Array.from(container.querySelectorAll("h2")).find((heading) =>
      heading.textContent?.includes("Technology Projects in Numbers"),
    );
    const statsSection = statsHeading?.closest("section");

    expect(statsSection).not.toBeNull();
    expect(statsSection?.textContent).toContain("Civic Tech");
    expect(statsSection?.textContent).toContain("Education Tech");
    expect(statsSection?.textContent).toContain("Climate Tech");
    expect(statsSection?.textContent).toContain("Hackathon Projects");
    expect(statsSection?.textContent).not.toContain("Tourism Tech");
    expect(statsSection?.textContent).not.toContain("Marketplace");
    expect(statsSection?.textContent).not.toContain("Communication Tech");
    expect(statsSection?.textContent).not.toContain("AI Project");
    const categoryGrid = statsSection?.querySelector(".mt-12.grid");
    expect(categoryGrid?.children).toHaveLength(4);
    expect(categoryGrid?.className).toContain("lg:grid-cols-4");
  });

  it("limits the tech-projects timeline to five items", () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/tech-projects"]}>
        <ServiceShowcase forcedSlug="tech-projects" />
      </MemoryRouter>,
    );

    const timelineButtons = container.querySelectorAll('button[aria-label^="Show work item"]');
    expect(timelineButtons).toHaveLength(5);
  });

  it("shows the selected advocacy focus areas", () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/advocacy-community"]}>
        <ServiceShowcase forcedSlug="advocacy-community" />
      </MemoryRouter>,
    );

    expect(container.textContent).toContain("Climate Change / Sustainability");
    expect(container.textContent).toContain("Digital Rights Advocacy");
    expect(container.textContent).toContain("Governance and Democracy");
    expect(container.textContent).toContain("Social Entrepreneurship");
    expect(container.textContent).toContain("Communication");
    expect(container.textContent).toContain("Podcasting");
    expect(container.textContent).not.toContain("Climate Justice");
  });

  it("uses an areas-of-interest summary on the advocacy page", () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/advocacy-community"]}>
        <ServiceShowcase forcedSlug="advocacy-community" />
      </MemoryRouter>,
    );

    expect(container.textContent).toContain("Areas I Work in and Care About");
    expect(container.textContent).toContain("A focus on climate and sustainability");
  });

  it("lists the four advocacy experience areas", () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/advocacy-community"]}>
        <ServiceShowcase forcedSlug="advocacy-community" />
      </MemoryRouter>,
    );

    expect(container.textContent).toContain("ALL In Foundation");
    expect(container.textContent).toContain("Paramendo Nepal");
    expect(container.textContent).toContain("Community Volunteering");
    expect(container.textContent).toContain("Rotaract Club of Kirtipur");
  });

  it("includes NetMission, BIM Club, and AWS Cloud Club in advocacy experiences", () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/advocacy-community"]}>
        <ServiceShowcase forcedSlug="advocacy-community" />
      </MemoryRouter>,
    );

    expect(container.textContent).toContain("NetMission Academy");
    expect(container.textContent).toContain("BIM Club at KIST College");
    expect(container.textContent).toContain("AWS Cloud Club Nepal");
    const timelineButtons = container.querySelectorAll('button[aria-label^="Show work item"]');
    expect(timelineButtons).toHaveLength(7);
  });
});
