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
    expect(statsSection?.textContent).not.toContain("Focus Area");
    expect(statsSection?.textContent).not.toContain("Named Projects");
    expect(statsSection?.textContent).not.toContain("Award-Winning Builds");
  });
});
