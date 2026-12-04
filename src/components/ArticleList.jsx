import { useEffect, useState, useMemo } from "react";
import ArticleCard from "./ArticleCard";

const CATEGORIES = [
  "Aktualno",
  "Kultura",
  "Zabava",
  "Šport",
  "Weekend",
  "Dogodki",
];

const SECONDARY_CATEGORIES = [
  "Kolesarstvo",
  "Dediščina",
  "Sezonsko",
  "Gore & traili",
  "Gourmet",
  "Vodniki",
];

function mapCategory(original) {
  const mapping = {
    "Kolesarstvo": "Šport",
    "Dediščina": "Kultura",
    "Sezonsko": "Weekend",
    "Gore & traili": "Šport",
    "Gourmet": "Zabava",
    "Vodniki": "Weekend",
    "Politika": "Aktualno",
    "Aktualno": "Aktualno",
    "aktualno": "Aktualno",
    "Novice": "Aktualno",
  };
  return mapping[original] || original;
}

export default function ArticleList({
  limit = 20,
  category = null,
  featured = false,
  excludeIds = []
}) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadArticles() {
      try {
        const response = await fetch('/src/data/articles.json');
        if (!response.ok) throw new Error('Failed to load articles');
        const data = await response.json();
        setArticles(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadArticles();
  }, []);

  const filteredArticles = useMemo(() => {
    let result = articles;

    // Exclude specific IDs
    if (excludeIds.length > 0) {
      const excludeSet = new Set(excludeIds);
      result = result.filter(a => !excludeSet.has(a.id));
    }

    // Filter by category (support both old and new categories)
    if (category) {
      result = result.filter(a => mapCategory(a.category) === category || a.category === category);
    }

    // Sort by date descending
    result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    // Apply limit
    return result.slice(0, limit);
  }, [articles, category, limit, excludeIds]);

  const featuredArticle = featured && filteredArticles.length > 0 ? filteredArticles[0] : null;
  const regularArticles = featured ? filteredArticles.slice(1) : filteredArticles;

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="h-48 bg-gray-200 rounded-xl"></div>
            <div className="p-4 space-y-3">
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-6 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-full"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p>Napaka pri nalaganju člankov: {error}</p>
      </div>
    );
  }

  if (filteredArticles.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p>Ni najdenih člankov za to kategorijo.</p>
      </div>
    );
  }

  return (
    <div>
      {featuredArticle && (
        <ArticleCard article={featuredArticle} featured={true} />
      )}
      {regularArticles.length > 0 && (
        <div className={`grid gap-6 ${featuredArticle ? 'mt-8' : ''} grid-cols-1 md:grid-cols-2 lg:grid-cols-3`}>
          {regularArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}

export { mapCategory, CATEGORIES, SECONDARY_CATEGORIES };