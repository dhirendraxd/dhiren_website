import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";

beforeEach(() => {
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  window.history.pushState({}, "", "/");
});

describe("project routes", () => {
  it("redirects legacy project URLs to the root-level slug", async () => {
    window.history.pushState({}, "", "/projects/climate-literacy-all-in-fellowship");

    render(<App />);

    expect(await screen.findByText(/Climate Literacy/i)).toBeInTheDocument();
    await waitFor(() => {
      expect(window.location.pathname).toBe("/climate-literacy-all-in-fellowship");
    });
  });
});
