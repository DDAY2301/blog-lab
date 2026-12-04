/* Public editorial integrity check. Legacy command name retained for CI compatibility. */
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const read = path => readFileSync(path, "utf8");
const app = read("src/App.jsx");
const entry = read("src/main.jsx");
const list = read("src/components/ArticleList.jsx");
const card = read("src/components/ArticleCard.jsx");
const calendar = read("src/components/EventCalendar.jsx");
const css = read("src/media-v2.css");
const loader = read("src/article-data.js");
const articles = JSON.parse(read("public/data/articles.json"));
const events = JSON.parse(read("public/events-feed.json"));

for (const name of ["ArticleList", "ArticleDetail", "CATEGORIES", "LivePulse", "EventCalendar"]) {
  assert.ok(app.includes(name), `Missing public component: ${name}`);
}
assert.ok(list.includes("ArticleCard") && card.includes("bl-story"), "Missing editorial cards");
assert.ok(list.includes("loadArticles") && app.includes("loadArticles"), "Article list/detail must share the data loader");
assert.ok(loader.includes("data/articles.json"), "Missing public article feed");
assert.ok(!/import\s+["'][^"']*painterly-[^"']+\.css["']/.test(entry + "\n" + app), "Obsolete painted stylesheet is active");
assert.ok(!/paint-hero|tourism-site/.test(app), "Obsolete tourism layout is active");
assert.ok(css.includes(".bl-article-grid") && css.includes("@media"), "Missing responsive editorial CSS");
assert.ok(calendar.includes("events-feed.json"), "Calendar must consume the public event feed");
assert.ok(calendar.includes("renderPeriod(7)") && calendar.includes("renderPeriod(1)"), "Missing weekly/daily event views");
assert.ok(Array.isArray(articles) && articles.length > 0, "Article feed is empty or invalid");
assert.ok(articles.some(a => a && a.status === "published" && typeof a.id === "string" && typeof a.title === "string"), "No valid published article");
assert.ok(Array.isArray(events.items), "Invalid events feed");
console.log("EDITORIAL_STRUCTURE_VALID", articles.length, "article records;", events.items.length, "event records");
console.log("NOTE: Structural checks do not certify factual accuracy, photo relevance, licensing or production appearance.");
