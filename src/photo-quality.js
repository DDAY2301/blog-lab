import { curatedPhotos } from "./curated-photos.js";

/* This public presentation gate does not rewrite editorial source metadata.
 * Duplicated and unverified article photos remain in the JSON for later review. */
const KNOWN_WRONG_IMAGE_STORIES = new Set([
  "iska-river-okljuk-trail-day-trip-ljubljana",
  "robba-fountain-ljubljana-original-replica-history",
]);
export function photoKey(value) {
  if (typeof value !== "string" || !value.trim()) return "";
  const raw = value.trim();
  if ((!raw.startsWith("/") && !/^https:\/\//i.test(raw)) || raw.startsWith("//")) return "";
  try {
    const url = new URL(raw, "https://bloglab.eu");
    if (url.protocol !== "https:") return "";
    return (url.host + decodeURIComponent(url.pathname)).toLowerCase();
  } catch { return ""; }
}
function metadataComplete(photo) {
  return photo && typeof photo === "object" &&
    ["url", "alt", "caption", "sourceUrl"].every(field =>
      typeof photo[field] === "string" && photo[field].trim().length > 0) &&
    photoKey(photo.url) && /^https:\/\/[^/\s]+\//i.test(photo.sourceUrl.trim());
}
export function attachPhotoPresentation(articles) {
  // Overrides are checked against the photographer's published subject and licence.
  // Source article JSON remains untouched.
  const prepared = articles.map(a => curatedPhotos[a.id]
    ? {...a, heroImage: curatedPhotos[a.id]} : a);
  const counts = new Map();
  for (const article of prepared) {
    const key = photoKey(article?.heroImage?.url);
    if (key) counts.set(key, (counts.get(key) || 0) + 1);
  }
  return prepared.map(article => {
    const image = article?.heroImage;
    const key = photoKey(image?.url);
    const reason = !image?.url ? "missing-photo" :
      !metadataComplete(image) ? "incomplete-metadata" :
      (KNOWN_WRONG_IMAGE_STORIES.has(article.id) && !curatedPhotos[article.id]) ? "known-mismatch" :
      counts.get(key) > 1 ? "reused-photo-needs-editorial-review" : "";
    return {...article, displayHeroImage: reason ? null : image, photoReviewReason: reason || null};
  });
}
