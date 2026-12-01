import { afterEach, describe, expect, it, vi } from "vitest";
import { responsiveAssetSrcSet } from "./assetPath";

describe("responsiveAssetSrcSet", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("uses the optimized original instead of duplicating a 1024px variant", () => {
    vi.stubEnv("PROD", true);

    expect(responsiveAssetSrcSet("untitled-design.webp", 1024)).toBe(
      "/optimized_images/untitled-design-480.webp 480w, /optimized_images/untitled-design-768.webp 768w, /optimized_images/untitled-design.webp 1024w",
    );
  });

  it("keeps smaller responsive variants for larger source images", () => {
    vi.stubEnv("PROD", true);

    expect(responsiveAssetSrcSet("civic-tech.webp", 3062)).toBe(
      "/optimized_images/civic-tech-480.webp 480w, /optimized_images/civic-tech-768.webp 768w, /optimized_images/civic-tech-1024.webp 1024w",
    );
  });
});
