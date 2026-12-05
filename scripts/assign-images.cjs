#!/usr/bin/env node
/**
 * BlogLab explicit photo curation only. No generic category-image fallback.
 *
 * The old importer silently recycled the first image when a category ran out,
 * and assigned unrelated stock photos to stories. That behaviour is disabled.
 *
 * Optional manifest: data/approved-photo-assignments.json
 * Each entry: {articleId, photo:{url,alt,caption,sourceUrl},
 *              subjectVerified:true,rightsVerified:true}
 *
 * Preview: node scripts/assign-images.cjs
 * Apply:   node scripts/assign-images.cjs --apply
 */
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
const approvalsPath = path.join(root, "data", "approved-photo-assignments.json");
const publicPath = path.join(root, "public", "data", "articles.json");
const sourcePath = path.join(root, "src", "data", "articles.json");
const apply = process.argv.includes("--apply");

if (!fs.existsSync(approvalsPath)) {
  console.log("SAFE: Automatic category photo assignments are disabled. No individually verified photo manifest found.");
  process.exit(0);
}
const approvals = JSON.parse(fs.readFileSync(approvalsPath, "utf8"));
if (!Array.isArray(approvals)) throw new Error("Approved photo manifest must be an array");
const articles = JSON.parse(fs.readFileSync(publicPath, "utf8"));
const index = new Map(articles.map((a,i) => [a.id,i]));
const overrides = new Map();
const normalize = u => String(u || "").trim().split("?")[0].toLowerCase();
for (const item of approvals) {
  if (!item || item.subjectVerified !== true || item.rightsVerified !== true) throw new Error("Photo must be individually subject/rights verified");
  const {articleId,photo} = item;
  if (!index.has(articleId)) throw new Error("Unknown article ID: " + articleId);
  if (overrides.has(articleId)) throw new Error("Duplicate approved article: " + articleId);
  if (!photo || ["url","alt","caption","sourceUrl"].some(x => !String(photo[x] || "").trim())) throw new Error("Photo metadata incomplete: " + articleId);
  if (!(photo.url.startsWith("/") && !photo.url.startsWith("//")) && !/^https:\/\//.test(photo.url)) throw new Error("Unsafe image URL: " + articleId);
  if (!/^https:\/\//.test(photo.sourceUrl)) throw new Error("HTTPS source citation required: " + articleId);
  overrides.set(articleId,photo);
}
const seenUrls = new Set();
const next = articles.map(a => ({...a,...(overrides.has(a.id) ? {heroImage:overrides.get(a.id)} : {})}));
const approvedIds = new Set(overrides.keys());
const otherUrls = new Set(articles.filter(a => !approvedIds.has(a.id)).map(a => normalize(a.heroImage?.url)).filter(Boolean));
for (const a of next) {
  if (!approvedIds.has(a.id)) continue;
  const u = normalize(a.heroImage.url);
  if (seenUrls.has(u) || otherUrls.has(u)) throw new Error("Photo URL already used by another article: " + a.id);
  seenUrls.add(u);
}
console.log((apply ? "Applying" : "Previewing") + " " + overrides.size + " approved, unique article-photo assignments.");
if (apply) {
  const serialized = JSON.stringify(next,null,2)+"\n";
  fs.writeFileSync(publicPath,serialized,"utf8");
  if (fs.existsSync(sourcePath)) fs.writeFileSync(sourcePath,serialized,"utf8");
  console.log("Updated curated article photos. Run npm run content:check.");
} else {
  console.log("No data files changed. Use --apply only after manually reviewing the manifest.");
}
