/* Public editorial integrity check. Legacy command name retained for CI compatibility. */
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const app = readFileSync("src/App.jsx", "utf8");
const entry = readFileSync("src/main.jsx", "utf8");
const list = readFileSync("src/components/ArticleGrid.jsx", "utf8");
const detail = readFileSync("src/components/ArticleDetail.jsx", "utf8");
const header = readFileSync("src/components/Header.jsx", "utf8");
const footer = readFileSync("src/components/Footer.jsx", "utf8");
const hero = readFileSync("src/components/HeroSection.jsx", "utf8");
const card = readFileSync("src/components/ArticleCard.jsx", "utf8");
const calendar = readFileSync("src/components/EventCalendar.jsx", "utf8");
const css = readFileSync("src/styles/globals.css", "utf8");
const loader = readFileSync("src/utils/article-data.js", "utf8");
const articles = JSON.parse(readFileSync("public/data/articles.json", "utf8"));
const events = JSON.parse(readFileSync("public/events-feed.json", "utf8"));

const allComponents = app + "\n" + list + "\n" + detail + "\n" + header + "\n" + footer + "\n" + hero;

for (const name of ["ArticleGrid", "ArticleDetail", "ArticleCard", "EventCalendar", "HeroSection", "Header", "Footer", "MainLayout"]) {
  assert.ok(allComponents.includes(name), `Missing public component: ${name}`);
}

// Check that loadArticles is used in at least two places (list + detail) from the same module
assert.ok(list.includes("loadArticles") && list.includes("article-data"), "ArticleGrid must import loadArticles from article-data");
assert.ok(detail.includes("loadArticles") && detail.includes("article-data"), "ArticleDetail must import loadArticles from article-data");
assert.ok(loader.includes("articles.json"), "Missing public article feed");
assert.ok(!/import\s+["'][^"']*painterly-[^"']+\.css["']/.test(entry + "\n" + app), "Obsolete painted stylesheet is active");
assert.ok(!/paint-hero|tourism-site/.test(app), "Obsolete tourism layout is active");
assert.ok(css.includes(".article-grid") && css.includes("@media"), "Missing responsive editorial CSS");
assert.ok(calendar.includes("events-feed.json"), "Calendar must consume the public event feed");
assert.ok(calendar.includes("view"), "Missing event views");
assert.ok(Array.isArray(articles) && articles.length > 0, "Article feed is empty or invalid");
assert.ok(articles.some(a => a && a.status === "published" && typeof a.id === "string" && typeof a.title === "string"), "No valid published article");
assert.ok(Array.isArray(events.items), "Invalid events feed");

console.log("EDITORIAL_STRUCTURE_VALID", articles.length, "article records;", events.items.length, "event records");
console.log("NOTE: Structural checks do not certify factual accuracy, photo relevance, licensing or production appearance.");