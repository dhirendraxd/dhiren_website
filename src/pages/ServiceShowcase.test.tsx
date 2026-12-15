import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router-dom";
import ServiceShowcase from "./ServiceShowcase";

afterEach(cleanup);

describe("service page project sections", () => {
  it("optimizes the digital marketing page for social ventures and startups", () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/digital-marketing"]}>
        <ServiceShowcase forcedSlug="digital-marketing" />
      </MemoryRouter>,
    );

    expect(document.title).toBe("Digital Marketing for Social Ventures & Startups | Dhiren");
    expect(document.head.querySelector('meta[name="description"]')?.getAttribute("content")).toContain(
      "hands-on community experience",
    );
    expect(document.head.querySelector('meta[name="keywords"]')?.getAttribute("content")).toContain(
      "digital marketing for social ventures",
    );
    expect(container.textContent).toContain("firsthand experience in community and youth initiatives");
    expect(container.textContent).toContain("shape marketing around real people and needs");
    expect(container.textContent).toContain("15+ websites optimized");
  });

  it.each(["digital-marketing", "advocacy-community", "tech-projects"] as const)(
    "uses gray text-selection styling for partner subtitles on %s",
    (serviceSlug) => {
      const { container } = render(
        <MemoryRouter initialEntries={[`/${serviceSlug}`]}>
          <ServiceShowcase forcedSlug={serviceSlug} />
        </MemoryRouter>,
      );

      expect(container.querySelectorAll(".service-partner-subtitle").length).toBeGreaterThan(0);
    },
  );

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
      expect(container.querySelectorAll('footer[role="contentinfo"]')).toHaveLength(0);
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

  it("shows only the currently published technology projects", () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/tech-projects"]}>
        <ServiceShowcase forcedSlug="tech-projects" />
      </MemoryRouter>,
    );

    const timelineButtons = container.querySelectorAll('button[aria-label^="Show work item"]');
    expect(timelineButtons).toHaveLength(2);
    expect(container.textContent).toContain("Issue Hive");
    expect(container.textContent).toContain("Pulse AI");
    expect(container.textContent).not.toContain("SmartTrails");
  });

  it("shows the Paramendo Nepal marketing role in the digital marketing timeline", () => {
    const { container, getByLabelText } = render(
      <MemoryRouter initialEntries={["/digital-marketing"]}>
        <ServiceShowcase forcedSlug="digital-marketing" />
      </MemoryRouter>,
    );

    fireEvent.click(getByLabelText("Show work item 2"));
    expect(container.textContent).toContain("Marketing, Communication & Outreach Associate");
    expect(container.textContent).not.toContain("Business Operations Intern");
    expect(container.textContent).not.toContain("business operations and coordination");
    expect(container.textContent).toContain("Dec 2026 - Present");
    expect(container.textContent).toContain("Handles marketing, communications, and outreach for Paramendo Nepal");
    expect(container.textContent).toContain("growing the brand's LinkedIn reach and engagement");

    fireEvent.click(getByLabelText("Show work item 3"));
    expect(container.textContent).toContain("Graphic Designer & Communications");
    expect(container.textContent).toContain("Designs engaging social media creatives, plans and publishes content");
    expect(container.textContent).not.toContain("Professional Development Chair");
    expect(container.textContent).not.toContain("Board Member");
    expect(container.textContent).toContain("Rotaract Club of Kirtipur");
    expect(container.textContent).toContain("BIM Club at KIST College");
    expect(container.textContent).toContain("creative design and communication");
    expect(container.textContent).not.toContain("AWS Cloud Club");
    expect(container.textContent).not.toContain("ALL In Foundation");

    fireEvent.click(getByLabelText("Show work item 1"));
    expect(container.textContent).toContain("SEO, SMM, and SEM");
    expect(container.textContent).toContain("campaign management, and graphic design");
    expect(container.textContent).toContain("marketing strategies");
  });

  it("shows the selected advocacy focus areas", () => {
    const { container, getByLabelText } = render(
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
    expect(container.textContent).toContain("Community Volunteering");
    expect(container.textContent).toContain("Rotaract Club of Kirtipur");
  });

  it("orders the advocacy timeline with ALL In first and NetMission sixth", () => {
    const { container, getByLabelText } = render(
      <MemoryRouter initialEntries={["/advocacy-community"]}>
        <ServiceShowcase forcedSlug="advocacy-community" />
      </MemoryRouter>,
    );

    const labels = Array.from(container.querySelectorAll('button[aria-label^="Show work item"]'));
    expect(labels).toHaveLength(7);

    const firstRow = labels[0]?.closest(".relative.grid");
    const thirdRow = labels[2]?.closest(".relative.grid");
    const sixthRow = labels[5]?.closest(".relative.grid");
    expect(firstRow?.textContent).toContain("ALL In Foundation");
    expect(thirdRow?.textContent).toContain("Technical Community Leadership");
    expect(sixthRow?.textContent).toContain("NetMission Academy");
    fireEvent.click(getByLabelText("Show work item 1"));
    expect(container.textContent).toContain("Feb 2026 - Aug 2026");
  });

  it("includes the combined technical community role and NetMission in advocacy experiences", () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/advocacy-community"]}>
        <ServiceShowcase forcedSlug="advocacy-community" />
      </MemoryRouter>,
    );

    expect(container.textContent).toContain("NetMission Academy");
    expect(container.textContent).toContain("Technical Community Leadership");
    const timelineButtons = container.querySelectorAll('button[aria-label^="Show work item"]');
    expect(timelineButtons).toHaveLength(7);
  });

  it("includes Sustainability Solutions in advocacy experiences", () => {
    const { container, getByLabelText } = render(
      <MemoryRouter initialEntries={["/advocacy-community"]}>
        <ServiceShowcase forcedSlug="advocacy-community" />
      </MemoryRouter>,
    );

    expect(container.textContent).toContain("Sustainability Solutions");
    const timelineButtons = container.querySelectorAll('button[aria-label^="Show work item"]');
    expect(timelineButtons).toHaveLength(7);
    fireEvent.click(getByLabelText("Show work item 7"));
    expect(container.textContent).toContain("Sustainability Mentee");
    expect(container.textContent).toContain("Aug 2025 - Dec 2025");
  });

  it("includes Lovelace Talk roles in advocacy experiences", () => {
    const { container, getByLabelText } = render(
      <MemoryRouter initialEntries={["/advocacy-community"]}>
        <ServiceShowcase forcedSlug="advocacy-community" />
      </MemoryRouter>,
    );

    expect(container.textContent).toContain("Lovelace Talk");
    const timelineButtons = container.querySelectorAll('button[aria-label^="Show work item"]');
    expect(timelineButtons).toHaveLength(7);
    fireEvent.click(getByLabelText("Show work item 5"));
    expect(container.textContent).toContain("Co Host");
    expect(container.textContent).toContain("Feb 2026 - Aug 2026");
  });
});
