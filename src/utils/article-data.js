let articlesCache = null;
let articlesPromise = null;

export async function loadArticles() {
  if (articlesCache) return articlesCache;
  if (articlesPromise) return articlesPromise;

  articlesPromise = (async () => {
    try {
      const response = await fetch('/data/articles.json', {
        headers: { 'Accept': 'application/json' },
        cache: 'no-store',
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error("Neveljaven seznam člankov");
      const published = data.filter(a => a?.status === "published" && a.id && a.title);
      const uses = new Map();
      for (const { heroImage } of published) {
        if (heroImage?.url) uses.set(heroImage.url, (uses.get(heroImage.url) || 0) + 1);
      }
      articlesCache = published.map(article => {
        const image = article.heroImage;
        const show = image?.alt && image.caption && image.sourceUrl && uses.get(image.url) === 1;
        return { ...article, displayHeroImage: show ? image : null };
      }).sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
      return articlesCache;
    } catch (err) {
      console.error('Failed to load articles:', err);
      articlesPromise = null;
      throw err;
    }
  })();

  return articlesPromise;
}

export function clearArticlesCache() {
  articlesCache = null;
  articlesPromise = null;
}

export function categorySlug(name) {
  return String(name || '')
    .toLowerCase()
    .trim()
    .replace(/[čć]/g, 'c')
    .replace(/[šś]/g, 's')
    .replace(/[žź]/g, 'z')
    .replace(/[đ]/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function filterByCategory(articles, category) {
  if (!category || category === 'all') return articles;
  const target = categorySlug(category);
  const primary = { dediscina: "kultura", kolesarstvo: "sport", "gore-traili": "sport", sezonsko: "weekend", gourmet: "weekend", vodniki: "weekend" };
  return articles.filter(a => (primary[categorySlug(a.category)] || categorySlug(a.category)) === target);
}