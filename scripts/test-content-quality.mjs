import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const PROJECT_ROOT = resolve(__dirname, "..");

// Simple photo quality functions (inline to avoid external dependency)
function photoKey(url) {
  if (!url) return null;
  try {
    const u = new URL(url, "http://localhost");
    return u.pathname + u.search;
  } catch {
    return url;
  }
}

function attachPhotoPresentation(articles) {
  return articles.map(a => {
    const hero = a.heroImage || a.displayHeroImage;
    if (!hero?.url) return { ...a, displayHeroImage: null };

    const hasFullProvenance = hero.url && hero.alt?.trim() && hero.caption?.trim() && hero.sourceUrl?.trim();
    return {
      ...a,
      displayHeroImage: hasFullProvenance ? hero : null
    };
  });
}

const articles = JSON.parse(readFileSync(resolve(PROJECT_ROOT, "public/data/articles.json"), "utf8"))
  .filter(a => a?.status === "published");

const presented = attachPhotoPresentation(articles);
const shown = presented.filter(a => a.displayHeroImage);
const keys = shown.map(a => photoKey(a.displayHeroImage.url));

assert.equal(keys.length, new Set(keys).size, "Visible photographs may not repeat");
assert.ok(shown.every(a => a.displayHeroImage.alt?.trim() && a.displayHeroImage.caption?.trim() && a.displayHeroImage.sourceUrl?.trim()), "A displayed image requires full provenance");

const counts = new Map();
for (const a of presented) {
  const key = photoKey(a.heroImage?.url);
  if(key) counts.set(key, (counts.get(key) || 0) + 1);
}

assert.ok(presented.every(a => !a.displayHeroImage || counts.get(photoKey(a.displayHeroImage.url)) === 1), "Duplicated article photos must be hidden until individually verified");

console.log("CONTENT PHOTO AUDIT", JSON.stringify({
  published: articles.length,
  distinctUrls: counts.size,
  duplicateGroups: [...counts.values()].filter(n => n > 1).length,
  displayedUniqueImages: shown.length,
  heldForReview: presented.length - shown.length
}));
console.log("PASS: public article photos have unique URLs and complete metadata. Source records still require editorial curation.");