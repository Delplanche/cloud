import { describe, expect, it } from "vitest";
import { locales } from "../src/i18n/config";
import {
  ROUT_TOPIC_KEYS,
  ROUT_TOPIC_SOURCES,
  loadRoutTopics,
  routTopicFromAnySlug,
  routTopicFromSlug,
  routTopicIndex,
  routTopicPath,
  routTopicSlugs,
} from "../src/i18n/rout-topics";

const all = await Promise.all(locales.map(async (l) => [l, await loadRoutTopics(l)] as const));

describe("ROUT topic pages", () => {
  it("has every topic in every language", () => {
    for (const [, topics] of all) {
      expect(Object.keys(topics).sort()).toEqual([...ROUT_TOPIC_KEYS].sort());
    }
    for (const l of locales) {
      expect(Object.keys(routTopicIndex[l]).sort()).toEqual([...ROUT_TOPIC_KEYS].sort());
    }
  });

  it("keeps the three languages in step: same amount of content per topic", () => {
    const shape = (topics: (typeof all)[number][1]) =>
      ROUT_TOPIC_KEYS.map((key) => {
        const t = topics[key];
        return {
          key,
          facts: t.facts.length,
          limits: t.limits.length,
          faq: t.faq.length,
          sections: t.sections.map((s) => ({
            paragraphs: s.paragraphs.length,
            bullets: s.bullets?.length ?? 0,
            steps: s.steps?.length ?? 0,
            cols: s.table?.cols.length ?? 0,
            rows: s.table?.rows.length ?? 0,
          })),
        };
      });
    const [first, ...rest] = all.map(([, topics]) => shape(topics));
    for (const other of rest) expect(other).toEqual(first);
  });

  it("gives every table row as many cells as the table has columns", () => {
    for (const [, topics] of all) {
      for (const key of ROUT_TOPIC_KEYS) {
        for (const section of topics[key].sections) {
          for (const row of section.table?.rows ?? []) {
            expect(row).toHaveLength(section.table!.cols.length);
          }
        }
      }
    }
  });

  it("uses unique, link-safe section anchors that do not clash with the fixed ones", () => {
    for (const [, topics] of all) {
      for (const key of ROUT_TOPIC_KEYS) {
        const ids = topics[key].sections.map((s) => s.id);
        expect(new Set(ids).size).toBe(ids.length);
        for (const id of ids) {
          expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
          expect(["limits", "faq", "sources", "short-answer"]).not.toContain(id);
        }
      }
    }
  });

  it("has a unique address per topic and language, and finds the topic back from it", () => {
    for (const l of locales) {
      const paths = ROUT_TOPIC_KEYS.map((key) => routTopicPath(l, key));
      expect(new Set(paths).size).toBe(paths.length);
      for (const key of ROUT_TOPIC_KEYS) {
        expect(routTopicSlugs[key][l]).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
        expect(routTopicFromSlug(l, routTopicSlugs[key][l])).toBe(key);
        expect(routTopicFromAnySlug(routTopicSlugs[key][l])).toBe(key);
      }
    }
    expect(routTopicFromSlug("nl", "does-not-exist")).toBeNull();
  });

  it("bases every topic on ROUT's own publications", () => {
    for (const key of ROUT_TOPIC_KEYS) {
      const sources = ROUT_TOPIC_SOURCES[key];
      expect(sources.length).toBeGreaterThan(0);
      expect(new Set(sources).size).toBe(sources.length);
      for (const href of sources) {
        expect(href).toMatch(/^https:\/\/(rout\.be|github\.com\/Routbe)\//);
      }
    }
  });

  it("keeps titles and descriptions within the length search results show", () => {
    for (const [, topics] of all) {
      for (const key of ROUT_TOPIC_KEYS) {
        expect(topics[key].metaTitle.length).toBeLessThanOrEqual(60);
        expect(topics[key].metaDescription.length).toBeLessThanOrEqual(170);
      }
    }
  });
});
