import assert from "node:assert/strict";
import test from "node:test";
import { categoryLabel, languageFromSearch, withLanguage } from "../src/i18n/text.js";
import { articleEdition } from "../src/i18n/articles.js";

test("language switches keep existing article, category, event date and fragment", () => {
  const path = "/?article=read&view=dogodki&date=2026-12-07#section";
  assert.equal(withLanguage(path, "en"), "/?article=read&view=dogodki&date=2026-12-07&lang=en#section");
  assert.equal(withLanguage(withLanguage(path, "en"), "sl"), path);
  assert.equal(withLanguage("https://example.test/","en"),"https://example.test/");
  assert.equal(languageFromSearch("?lang=bad"), "sl");
  assert.equal(languageFromSearch("?lang=en"), "en");
  assert.equal(categoryLabel("Gore & traili", "Gore & traili", "en"), "Mountains & Trails");
});

test("curated editions retain identity and sources; untranslated originals are not relabelled", () => {
  const original = { id: "iska-river-okljuk-trail-day-trip-ljubljana", sources: ["official"], displayHeroImage: { url: "unrelated" } };
  const sl = articleEdition(original, "sl");
  const en = articleEdition(original, "en");
  assert.equal(sl.id, en.id);
  assert.equal(en.textLanguage, "en");
  assert.notEqual(en.content, sl.content);
  assert.deepEqual(en.sources, original.sources);
  assert.equal(en.displayHeroImage, null);
  const legacy = { title: "Besedilo", language: "sl" };
  assert.deepEqual(articleEdition(legacy,"en"), { ...legacy, textLanguage:"sl",originalOnly:true });
});
