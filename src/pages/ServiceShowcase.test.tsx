import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { MemoryRouter } from "react-router-dom";
import ServiceShowcase from "./ServiceShowcase";
import { projectDetails } from "@/data/projectDetails";

afterEach(cleanup);

describe("service page project links", () => {
  it.each(["digital-marketing", "advocacy-community", "tech-projects"] as const)(
    "links to every %s case study",
    (serviceSlug) => {
      const { container } = render(
        <MemoryRouter initialEntries={[`/${serviceSlug}`]}>
          <ServiceShowcase forcedSlug={serviceSlug} />
        </MemoryRouter>,
      );
      const links = Array.from(container.querySelectorAll<HTMLAnchorElement>('a[href^="/projects/"]'));
      const hrefs = links.map((link) => link.getAttribute("href"));
      const relatedProjects = projectDetails.filter((project) => project.serviceSlug === serviceSlug);

      expect(hrefs).toEqual(
        expect.arrayContaining(relatedProjects.map((project) => `/projects/${project.slug}`)),
      );
    },
  );
});
