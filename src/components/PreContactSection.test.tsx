import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import PreContactSection from "./PreContactSection";

describe("PreContactSection", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("highlights digital marketing between community and strategy metrics", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-05T00:00:00Z"));
    const { getByRole } = render(<PreContactSection />);
    const section = getByRole("region", { name: "Overview stats" });
    const cards = section.querySelector(".grid")?.children;

    expect(cards).toHaveLength(3);
    expect(cards?.[0].textContent).toContain("3+ Years");
    expect(cards?.[0].textContent).toContain("Community & Youth Engagement");
    expect(cards?.[1].textContent).toContain("2+ Years");
    expect(cards?.[1].textContent).toContain("In Digital Marketing");
    expect(cards?.[1].className).toContain("bg-[#3a3a3a]");
    expect(cards?.[1]).toHaveClass("select-none");
    expect(cards?.[2].textContent).toContain("360°");
    expect(cards?.[2].textContent).toContain("From Strategy to Execution");
    expect(section.textContent).not.toContain("Lovelace Talk");

  });
});
