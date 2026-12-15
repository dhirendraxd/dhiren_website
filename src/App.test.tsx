import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";

vi.mock("@lottiefiles/dotlottie-react", () => ({
  DotLottieReact: () => <div data-testid="footer-animation" />,
  setWasmUrl: vi.fn(),
}));

beforeEach(() => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  window.history.pushState({}, "", "/");
});

describe("project routes", () => {
  it("renders the homepage directly without waiting for a lazy route chunk", () => {
    render(<App />);

    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });

  it("redirects legacy project URLs to the root-level slug", async () => {
    window.history.pushState({}, "", "/projects/climate-literacy-all-in-fellowship");

    render(<App />);

    expect(await screen.findByText(/Climate Literacy/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(window.location.pathname).toBe("/climate-literacy-all-in-fellowship");
    });
  });

  it("uses the shared portfolio footer on the About page", async () => {
    window.history.pushState({}, "", "/about");

    render(<App />);

    expect(await screen.findByRole("heading", { name: "Projects" })).toBeInTheDocument();
    expect(screen.getByTestId("footer-animation")).toBeInTheDocument();
    expect(screen.getByText("Curious by default. Busy by accident.")).toBeInTheDocument();
    const footer = screen.getByRole("contentinfo");
    const footerContent = within(footer);
    expect(footerContent.queryByRole("heading", { name: "Explore" })).not.toBeInTheDocument();
    expect(footerContent.getByRole("link", { name: "Climate Change" })).toHaveAttribute(
      "href",
      "/climate-literacy-all-in-fellowship",
    );
    expect(footerContent.getByRole("link", { name: "Technology & AI" })).toHaveAttribute("href", "/tech-projects");
    expect(footerContent.getByRole("link", { name: "Design & Marketing" })).toHaveAttribute("href", "/digital-marketing");
    expect(footerContent.getByRole("link", { name: "Projects" })).toHaveAttribute("href", "/projects");
    expect(footerContent.getAllByRole("link", { name: "Digital Marketing" })).toHaveLength(1);
    expect(footerContent.getByRole("link", { name: "Digital Marketing" })).toHaveAttribute("href", "/digital-marketing");
    expect(footerContent.getByRole("link", { name: "Email" })).toHaveAttribute("href", "mailto:dhirendraxd@gmail.com");
    const socialNav = footerContent.getByRole("navigation", { name: "Social links" });
    expect(socialNav).toHaveClass("relative", "z-10");
    expect(Array.from(socialNav.querySelectorAll("a"), (link) => link.getAttribute("aria-label"))).toEqual([
      "GitHub",
      "Instagram",
      "LinkedIn",
      "Behance",
    ]);
    expect(footerContent.getByRole("link", { name: "GitHub" })).not.toHaveClass("bg-[#f5f1eb]", "rounded-full", "hover:text-white");
    expect(footerContent.getByRole("link", { name: "LinkedIn" })).not.toHaveClass("hover:text-white");
    expect(socialNav.parentElement).toHaveClass("border-t", "sm:flex-row", "sm:justify-between");
    expect(footerContent.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/dhirendra-singh-dhami/",
    );
  });

  it("redirects the projects listing URL to the footerless home page", async () => {
    window.history.pushState({}, "", "/projects");

    render(<App />);

    await screen.findByRole("navigation", { name: "Main navigation" });
    await waitFor(() => {
      expect(window.location.pathname).toBe("/");
    });

    expect(screen.queryByRole("contentinfo")).not.toBeInTheDocument();
  });

  it("uses the shared footer on the not-found page", async () => {
    window.history.pushState({}, "", "/missing-page");

    render(<App />);

    expect(await screen.findByRole("heading", { name: "We couldn't find that page." })).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toHaveTextContent("Curious by default. Busy by accident.");
  });
});
