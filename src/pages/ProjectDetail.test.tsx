import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import ProjectDetail from "./ProjectDetail";

vi.mock("@lottiefiles/dotlottie-react", () => ({
  DotLottieReact: ({
    src,
    className,
    layout,
    renderConfig,
    useFrameInterpolation,
    "aria-describedby": ariaDescribedBy,
    "aria-label": ariaLabel,
    role,
    tabIndex,
    draggable,
  }: {
    src: string;
    className?: string;
    layout?: { align?: [number, number] };
    renderConfig?: { devicePixelRatio?: number };
    useFrameInterpolation?: boolean;
    "aria-describedby"?: string;
    "aria-label"?: string;
    role?: string;
    tabIndex?: number;
    draggable?: boolean;
  }) => (
    <div
      data-testid="dotlottie-player"
      data-src={src}
      data-align={layout?.align?.join(",")}
      data-render-dpr={renderConfig?.devicePixelRatio}
      data-frame-interpolation={useFrameInterpolation}
      className={className}
      aria-describedby={ariaDescribedBy}
      aria-label={ariaLabel}
      role={role}
      tabIndex={tabIndex}
      draggable={draggable}
    />
  ),
}));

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

    const teaser = screen.getByRole("region", { name: "More details are coming. Eventually." });
    expect(teaser).toHaveClass("pixel-dissolve-button", "project-action-button");
    expect(teaser.querySelectorAll(".send-button-pixel")).toHaveLength(128);
    expect(Array.from(teaser.querySelectorAll<HTMLElement>(".send-button-pixel"), (pixel) =>
      pixel.style.getPropertyValue("--pixel-column"),
    )).toEqual(Array.from({ length: 128 }, (_, index) => String(index % 16)));
    expect(screen.getByText("Coming Soon")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "More details are coming. Eventually." })).toBeInTheDocument();
    expect(screen.getByText(/I'll add more about this project later/)).toBeInTheDocument();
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
    expect(contactLink.querySelector('[aria-hidden="true"]')?.querySelectorAll(".send-button-pixel")).toHaveLength(128);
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
    expect(footer).toHaveClass("select-none");
    expect(footer).not.toHaveClass("pb-8", "sm:pb-10");
    expect(footer.firstElementChild).toHaveClass("mx-auto", "max-w-[84rem]", "px-6", "sm:px-0", "lg:px-12");
    expect(footer.firstElementChild?.firstElementChild).toHaveClass("bg-[#2f2f2f]", "project-footer-grain");
    expect(footer.parentElement).toHaveClass("min-h-screen", "flex", "flex-col");
    expect(footer.previousElementSibling).toHaveClass("flex-1");
    const footerAnimation = screen.getByTestId("project-footer-animation");
    expect(footerAnimation).toHaveClass(
      "group",
      "relative",
      "hidden",
      "h-28",
      "max-w-[15rem]",
      "select-none",
      "overflow-hidden",
      "sm:h-40",
      "sm:max-w-[18rem]",
      "lg:-translate-x-2",
      "lg:-translate-y-8",
      "lg:block",
      "lg:h-48",
      "lg:max-w-[20rem]",
      "xl:h-60",
      "xl:max-w-[26rem]",
    );
    expect(screen.getByTestId("dotlottie-player")).toHaveAttribute(
      "data-src",
      "/cat-animation.lottie",
    );
    expect(screen.getByTestId("dotlottie-player")).toHaveAttribute("data-align", "0.5,0.25");
    expect(screen.getByTestId("dotlottie-player")).toHaveAttribute("data-render-dpr", String(Math.min(window.devicePixelRatio || 1, 2)));
    expect(screen.getByTestId("dotlottie-player")).toHaveAttribute("data-frame-interpolation", "false");
    expect(screen.getByTestId("dotlottie-player")).toHaveClass("block", "h-auto", "w-full");
    expect(screen.getByTestId("dotlottie-player")).toHaveAttribute("draggable", "false");
    expect(screen.getByTestId("dotlottie-player")).toHaveAttribute("aria-describedby", "project-cat-tooltip");
    expect(screen.getByRole("tooltip")).toHaveTextContent("Shhh... she's sleeping.");
    expect(screen.getByRole("tooltip")).toHaveClass("text-white", "font-semibold");
    expect(screen.getByRole("tooltip")).not.toHaveClass("bg-[#f5f1eb]");
    expect(screen.getByRole("heading", { name: "Links" })).toHaveClass("text-[0.9rem]");
    expect(screen.getByRole("heading", { name: "Work" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Connect" })).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Footer navigation" })).toHaveClass("sm:grid-cols-3", "lg:grid-cols-3");
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute("href", "/about");
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute("href", "/projects");
    expect(screen.getByRole("link", { name: "Digital Marketing" })).toHaveAttribute("href", "/digital-marketing");
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/#contact");
    const socialNav = screen.getByRole("navigation", { name: "Social links" });
    expect(Array.from(socialNav.querySelectorAll("a"), (link) => link.getAttribute("aria-label"))).toEqual([
      "GitHub",
      "Instagram",
      "LinkedIn",
      "Behance",
    ]);
    expect(socialNav.querySelector('a[aria-label="GitHub"]')).not.toHaveClass("hover:text-white");
    expect(socialNav.querySelector('a[aria-label="LinkedIn"]')).not.toHaveClass("hover:text-white");
    expect(socialNav.querySelectorAll("a > span.absolute")).toHaveLength(0);
    expect(socialNav.parentElement).toHaveClass("border-t", "sm:flex-row", "sm:justify-between");
    expect(screen.getByRole("link", { name: "Email" })).toHaveAttribute("href", "mailto:dhirendraxd@gmail.com");
  });

  it("shows all social links on community project pages", () => {
    render(
      <MemoryRouter initialEntries={["/climate-literacy-all-in-fellowship"]}>
        <Routes>
          <Route path="/:slug" element={<ProjectDetail />} />
        </Routes>
      </MemoryRouter>,
    );

    const socialNav = screen.getByRole("navigation", { name: "Social links" });
    expect(Array.from(socialNav.querySelectorAll("a"), (link) => link.getAttribute("aria-label"))).toEqual([
      "GitHub",
      "Instagram",
      "LinkedIn",
      "Behance",
    ]);
    expect(screen.getByRole("link", { name: "Email" })).toHaveAttribute("href", "mailto:dhirendraxd@gmail.com");
    expect(socialNav.parentElement).toHaveClass("border-t", "sm:flex-row", "sm:justify-between");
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

    const footerTagline = screen.getByText(tagline).parentElement;
    expect(footerTagline).toHaveClass("text-[0.95rem]", "sm:text-base", slug === "pulse-ai" ? "mt-6" : "mt-8");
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
