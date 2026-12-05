import { attachPhotoPresentation } from "./photo-quality.js";
let pending;

export function loadArticles() {
  if (!pending) {
    pending = fetch(`${import.meta.env.BASE_URL || "/"}data/articles.json`, { cache: "no-cache" })
      .then(async response => {
        if (!response.ok) throw new Error(`Article data HTTP ${response.status}`);
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error("Invalid article data");
        const seen = new Set();
        const articles = data.filter(article => {
          if (!article || typeof article.id !== "string" || !article.id || typeof article.title !== "string" || !article.title.trim() || article.status !== "published" || seen.has(article.id)) return false;
          seen.add(article.id);
          return true;
        }).sort((a,b) => (Date.parse(b.createdAt) || 0) - (Date.parse(a.createdAt) || 0));
        return attachPhotoPresentation(articles);
      })
      .catch(error => { pending = undefined; throw error; });
  }
  return pending;
}

export function categorySlug(category) {
  const key = String(category || "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const aliases = { politika: "aktualno", novice: "aktualno", news: "aktualno", dediscina: "kultura", kolesarstvo: "sport", "gore & traili": "sport", sezonsko: "weekend", vodniki: "weekend" };
  return aliases[key] || key;
}

export function formatArticleDate(date) {
  const parsed = new Date(date);
  return Number.isFinite(parsed.getTime()) ? parsed.toLocaleDateString("sl-SI", { day: "numeric", month: "short", year: "numeric" }) : "";
}
