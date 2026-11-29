import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const readPublicFile = (name: string) => readFileSync(resolve(process.cwd(), "public", name), "utf8");

describe("agent discovery resources", () => {
  it("publishes llms.txt with the required Markdown structure", () => {
    const llms = readPublicFile("llms.txt");

    expect(llms).toMatch(/^# .+/m);
    expect(llms).toMatch(/^> .+/m);
    expect(llms).toContain("## Portfolio pages");
    expect(llms).toContain("youth engagement");
    expect(llms).toContain("civic engagement");
    expect(llms).toContain("15+ websites optimized");
    expect(llms).toContain("https://www.linkedin.com/in/dhirendra-singh-dhami/");
    const lineCount = llms.trimEnd().split(/\r?\n/).length;
    expect(lineCount).toBeGreaterThanOrEqual(180);
    expect(lineCount).toBeLessThanOrEqual(220);
  });

  it.each(["ai-catalog.json", ".well-known/ard.json"])(
    "publishes a valid ARD manifest at %s",
    (path) => {
      const manifest: unknown = JSON.parse(readPublicFile(path));

      expect(manifest).toMatchObject({
        entries: [
          {
            identifier: expect.stringMatching(
              /^urn:air:dhirendrasinghdhami\.com\.np:[a-zA-Z0-9._~!$&'()*+,;=@/-]+$/,
            ),
            displayName: expect.any(String),
            type: "text/markdown",
            url: "https://dhirendrasinghdhami.com.np/llms.txt",
            representativeQueries: expect.arrayContaining([expect.any(String)]),
          },
        ],
      });

      const { entries } = manifest as { entries: Array<Record<string, unknown>> };
      expect(entries[0].representativeQueries).toHaveLength(3);
      expect(entries[0]).not.toHaveProperty("data");
    },
  );
});
