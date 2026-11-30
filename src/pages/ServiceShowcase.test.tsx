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
});
