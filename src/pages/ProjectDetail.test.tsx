import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import ProjectDetail from "./ProjectDetail";

describe("ProjectDetail calls to action", () => {
  it("keeps Live Preview on its original maroon hover effect", () => {
    render(
      <MemoryRouter initialEntries={["/projects/issue-hive-awarded-3rd-prize-at-kist-fair-2082"]}>
        <Routes>
          <Route path="/projects/:slug" element={<ProjectDetail />} />
        </Routes>
      </MemoryRouter>,
    );

    const livePreview = screen.getByRole("link", { name: /Live Preview/ });

    expect(livePreview).toHaveClass("hover:bg-[#7A3A30]");
    expect(livePreview).not.toHaveClass("pixel-dissolve-button");
    expect(livePreview.querySelectorAll(".send-button-pixel")).toHaveLength(0);
  });

  it("keeps the pixel dissolve overlay on Contact Me", () => {
    render(
      <MemoryRouter initialEntries={["/projects/issue-hive-awarded-3rd-prize-at-kist-fair-2082"]}>
        <Routes>
          <Route path="/projects/:slug" element={<ProjectDetail />} />
        </Routes>
      </MemoryRouter>,
    );

    const contactLink = screen.getByRole("link", { name: /Contact Me/ });

    expect(contactLink).toHaveClass("pixel-dissolve-button");
    expect(contactLink).toHaveClass("project-action-button");
    expect(contactLink.querySelector('[aria-hidden="true"]')?.querySelectorAll(".send-button-pixel")).toHaveLength(32);
  });
});
