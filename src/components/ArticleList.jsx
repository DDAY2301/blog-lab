import { useEffect, useState, useMemo } from "react";
import ArticleCard from "./ArticleCard";
import { loadArticles, categorySlug } from "../article-data";

const CATEGORIES = ["Aktualno", "Kultura", "Zabava", "Šport", "Weekend", "Dogodki"];
const SECONDARY_CATEGORIES = ["Kolesarstvo", "Dediščina", "Sezonsko", "Gore & traili", "Gourmet", "Vodniki"];

function mapCategory(original) {
  return CATEGORIES.find(name => categorySlug(name) === categorySlug(original)) || original;
}

export default function ArticleList({ limit = 20, category = null, featured = false, excludeFeatured = false, excludeIds = [] }) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);
    loadArticles().then(data => { if (active) setArticles(data); })
      .catch(() => { if (active) setError(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [attempt]);

  const filtered = useMemo(() => {
    const excluded = new Set(excludeIds);
    const valid = a => a.id !== "blog-lab-system-test-persistent" && !/^(?:contact old|test|untitled)$/i.test(String(a.title || "").trim());
    // Category sections on the homepage must not repeat featured stories/photos.
    if (excludeFeatured) articles.filter(valid).slice(0, 5).forEach(a => excluded.add(a.id));
    return articles.filter(a => !excluded.has(a.id) && valid(a) && (!category || categorySlug(a.category) === categorySlug(category))).slice(0, limit);
  }, [articles, category, limit, excludeIds, excludeFeatured]);

  // Featured stories must have traceable photography and avoid documented mismatches.
  const unsuitableFeature = new Set(["iska-river-okljuk-trail-day-trip-ljubljana", "robba-fountain-ljubljana-original-replica-history"]);
  const lead = featured
    ? filtered.find(a => a.displayHeroImage?.url && a.displayHeroImage?.caption && a.displayHeroImage?.sourceUrl && !unsuitableFeature.has(a.id) && !/naj gorska tekača sezone/i.test(a.title)) || filtered[0]
    : null;
  const rest = lead ? filtered.filter(a => a.id !== lead.id) : filtered;

  if (loading) return <p className="bl-feed-status" role="status">Pripravljamo pregled člankov …</p>;
  if (error) return <div className="bl-feed-status" role="status"><p>Članki trenutno niso dosegljivi.</p><button className="secondary small" onClick={() => setAttempt(n => n + 1)}>Poskusi znova</button></div>;
  if (!filtered.length) return <p className="bl-feed-status">V tej rubriki trenutno ni objavljenih člankov.</p>;

  return (
    <div className="bl-article-list">
      {featured && lead && <ArticleCard article={lead} featured />}
      <div className="bl-article-grid" style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
        gap: "var(--space-6)"
      }}>
        {rest.map(article => <ArticleCard key={article.id} article={article} />)}
      </div>
    </div>
  );
}

export { mapCategory, CATEGORIES, SECONDARY_CATEGORIES };