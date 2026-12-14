import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import ProjectDetail from "./ProjectDetail";

describe("ProjectDetail calls to action", () => {
  it.each([
    "climate-literacy-all-in-fellowship",
    "issue-hive-awarded-3rd-prize-at-kist-fair-2082",
    "pulse-ai",
  ])("shows the coming-soon teaser on %s", (slug) => {
    render(
      <MemoryRouter initialEntries={[`/${slug}`]}>
        <Routes>
          <Route path="/:slug" element={<ProjectDetail />} />
        </Routes>
      </MemoryRouter>,
    );

    const teaser = screen.getByRole("region", { name: "More from this project is on the way" });
    expect(teaser).toHaveClass("pixel-dissolve-button", "project-action-button");
    expect(teaser.querySelectorAll(".send-button-pixel")).toHaveLength(32);
    expect(screen.getByText("Coming Soon")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "More from this project is on the way" })).toBeInTheDocument();
    expect(screen.getByText(/More project highlights and updates will be shared here soon/)).toBeInTheDocument();
  });

  it("keeps Live Preview on its original maroon hover effect", () => {
    render(
      <MemoryRouter initialEntries={["/issue-hive-awarded-3rd-prize-at-kist-fair-2082"]}>
        <Routes>
          <Route path="/:slug" element={<ProjectDetail />} />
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
      <MemoryRouter initialEntries={["/issue-hive-awarded-3rd-prize-at-kist-fair-2082"]}>
        <Routes>
          <Route path="/:slug" element={<ProjectDetail />} />
        </Routes>
      </MemoryRouter>,
    );

    const contactLink = screen.getByRole("link", { name: /Contact Me/ });

    expect(contactLink).toHaveClass("pixel-dissolve-button");
    expect(contactLink).toHaveClass("project-action-button");
    expect(contactLink.querySelector('[aria-hidden="true"]')?.querySelectorAll(".send-button-pixel")).toHaveLength(32);
  });

  it("renders a charcoal footer with site navigation and social links", () => {
    render(
      <MemoryRouter initialEntries={["/pulse-ai"]}>
        <Routes>
          <Route path="/:slug" element={<ProjectDetail />} />
        </Routes>
      </MemoryRouter>,
    );

    const footer = screen.getByRole("contentinfo");
    expect(footer).toHaveClass("w-full");
    expect(footer).not.toHaveClass("pb-8", "sm:pb-10");
    expect(footer.firstElementChild).toHaveClass("mx-auto", "max-w-[84rem]", "px-6", "sm:px-8", "lg:px-12");
    expect(footer.firstElementChild?.firstElementChild).toHaveClass("bg-[#3a3a3a]");
    expect(footer.parentElement).toHaveClass("min-h-screen", "flex", "flex-col");
    expect(footer.previousElementSibling).toHaveClass("flex-1");
    expect(screen.getByText("Dhirendra Singh Dhami")).toHaveClass("text-[1.2rem]");
    expect(screen.getByRole("heading", { name: "Explore" })).toHaveClass("text-[0.9rem]");
    expect(screen.getByRole("heading", { name: "Work" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Connect" })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Footer navigation" })).toHaveClass("lg:grid-cols-3");
    expect(screen.getByRole("link", { name: "About" })).toHaveClass("text-[0.9rem]");
    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute("href", "/about");
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/#contact");
    const socialNav = screen.getByRole("navigation", { name: "Social links" });
    expect(Array.from(socialNav.querySelectorAll("a"), (link) => link.getAttribute("aria-label"))).toEqual([
      "GitHub",
      "LinkedIn",
      "Email",
    ]);
    expect(screen.getByRole("link", { name: "Email" })).toHaveAttribute("href", "mailto:dhirendraxd@gmail.com");
  });

  it("shows Instagram and Behance with LinkedIn on community project pages", () => {
    render(
      <MemoryRouter initialEntries={["/climate-literacy-all-in-fellowship"]}>
        <Routes>
          <Route path="/:slug" element={<ProjectDetail />} />
        </Routes>
      </MemoryRouter>,
    );

    const socialNav = screen.getByRole("navigation", { name: "Social links" });
    expect(Array.from(socialNav.querySelectorAll("a"), (link) => link.getAttribute("aria-label"))).toEqual([
      "Instagram",
      "LinkedIn",
      "Behance",
    ]);
    expect(screen.queryByRole("link", { name: "Email" })).not.toBeInTheDocument();
  });

  it.each([
    ["climate-literacy-all-in-fellowship", "Climate change is global. The first conversations? Right here at home."],
    ["issue-hive-awarded-3rd-prize-at-kist-fair-2082", "Because “someone should fix this” works better with a submit button."],
    ["pulse-ai", "The internet has plenty to say. Pulse AI helps make it worth watching."],
  ])("shows the project-specific footer tagline for %s", (slug, tagline) => {
    render(
      <MemoryRouter initialEntries={[`/${slug}`]}>
        <Routes>
          <Route path="/:slug" element={<ProjectDetail />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText(tagline)).toHaveClass("text-[0.95rem]", "sm:text-base");
  });

  it("uses the root-level project slug as the canonical URL", () => {
    render(
      <MemoryRouter initialEntries={["/climate-literacy-all-in-fellowship"]}>
        <Routes>
          <Route path="/:slug" element={<ProjectDetail />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://dhirendrasinghdhami.com.np/climate-literacy-all-in-fellowship",
    );
  });
});
