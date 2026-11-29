import { render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import Seo from "./Seo";

describe("Seo metadata", () => {
  beforeEach(() => {
    document.head.querySelector('link[data-seo="preload-image"]')?.remove();
    document.head.querySelector('link[rel="canonical"]')?.remove();
  });

  afterEach(() => {
    document.head.querySelector('link[data-seo="preload-image"]')?.remove();
    document.head.querySelector('link[rel="canonical"]')?.remove();
  });

  const renderSeo = (preloadImage?: boolean) => (
    <Seo
      title="Test page"
      description="Test description"
      canonicalPath="/test"
      image="/optimized_images/test.webp"
      preloadImage={preloadImage}
    />
  );

  it("preloads the image by default", () => {
    render(renderSeo());

    expect(document.head.querySelector('link[data-seo="preload-image"]')).toHaveAttribute(
      "href",
      "/optimized_images/test.webp",
    );
  });

  it("allows page-level responsive hints to handle image preloading", () => {
    render(renderSeo(false));

    expect(document.head.querySelector('link[data-seo="preload-image"]')).toBeNull();
  });

  it("sets a route-specific canonical without a shared homepage canonical", () => {
    const indexHtml = readFileSync(resolve(process.cwd(), "index.html"), "utf8");

    expect(indexHtml).not.toMatch(/<link[^>]*rel="canonical"/);

    render(
      <Seo
        title="About"
        description="About Dhiren"
        canonicalPath="/about"
        preloadImage={false}
      />,
    );

    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://dhirendrasinghdhami.com.np/about",
    );
  });
});
