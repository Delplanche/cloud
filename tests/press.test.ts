import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { MONOGRAM_PATH, SLASHES_PATH, WORDMARK_PATH } from "@/components/site/logo-paths";
import { locales, pageFromSlug } from "@/i18n/config";
import { PRESS_ASSETS, PRESS_COLOURS, PRESS_KIT_PATH, pressDictionaries } from "@/i18n/press";

const file = (p: string) => resolve(process.cwd(), p);

/** Key structure of a value, ignoring the texts themselves. */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => [k, shape(v)]),
    );
  }
  return typeof value;
}

describe("press page", () => {
  it("has its own address in every language", () => {
    expect(pageFromSlug("en", "press")).toBe("press");
    expect(pageFromSlug("nl", "pers")).toBe("press");
    expect(pageFromSlug("fr", "presse")).toBe("press");
  });

  it("offers the same content in every language", () => {
    const reference = shape(pressDictionaries.en);
    for (const locale of locales) {
      expect(shape(pressDictionaries[locale]), locale).toEqual(reference);
    }
  });

  it("keeps titles and descriptions within search-result length", () => {
    for (const locale of locales) {
      const p = pressDictionaries[locale];
      expect(p.metaTitle.length, `${locale} title`).toBeLessThanOrEqual(60);
      expect(p.metaDescription.length, `${locale} description`).toBeLessThanOrEqual(170);
    }
  });

  it("only links to downloads that exist", () => {
    expect(existsSync(file(`public${PRESS_KIT_PATH}`))).toBe(true);
    for (const asset of PRESS_ASSETS) {
      for (const ext of ["svg", "png"]) {
        expect(existsSync(file(`public/brand/${asset.file}.${ext}`)), `${asset.file}.${ext}`).toBe(
          true,
        );
      }
    }
  });

  it("serves the same shapes in the downloads as the site draws in its header", () => {
    for (const asset of PRESS_ASSETS) {
      const svg = readFileSync(file(`public/brand/${asset.file}.svg`), "utf8");
      expect(svg, asset.file).toContain(MONOGRAM_PATH);
      if (asset.mark === "logo") {
        expect(svg, asset.file).toContain(WORDMARK_PATH);
        expect(svg, asset.file).toContain(SLASHES_PATH);
      }
    }
    expect(readFileSync(file("public/favicon.svg"), "utf8")).toContain(MONOGRAM_PATH);
  });

  it("lists the colours the site itself uses", () => {
    const css = readFileSync(file("src/styles.css"), "utf8").toLowerCase();
    for (const colour of PRESS_COLOURS) {
      expect(css, colour.key).toContain(`${colour.token}: ${colour.hex.toLowerCase()};`);
    }
  });
});
