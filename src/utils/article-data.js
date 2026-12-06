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
      articlesCache = Array.isArray(data) ? data : [];
      return articlesCache;
    } catch (err) {
      console.error('Failed to load articles:', err);
      articlesCache = [];
      return [];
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
  return articles.filter(a => categorySlug(a.category) === target);
}