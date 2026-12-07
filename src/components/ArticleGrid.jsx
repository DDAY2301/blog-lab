"use client";

import { useEffect, useState, useMemo } from "react";
import ArticleCard from "./ArticleCard";
import { filterByCategory, loadArticles } from "@/utils/article-data";
import { useLocale } from "@/i18n/Locale";

export default function ArticleGrid({ limit = 9, category = null, excludeFeatured = false }) {
  const { language, locale, tr } = useLocale();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);
    loadArticles().then(data => { if (active) setArticles(data); })
      .catch(() => { if (active) setError(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const filtered = useMemo(() => {
    const valid = a => a.id !== "blog-lab-system-test-persistent" && !/^(?:contact old|test|untitled)$/i.test(String(a.title || "").trim());
    let result = articles.filter(valid);

    if (category) {
      result = filterByCategory(result, category);
    }

    if (excludeFeatured) {
      const featuredIds = new Set(articles.filter(valid).slice(0, 5).map(a => a.id));
      result = result.filter(a => !featuredIds.has(a.id));
    }

    return result.slice(0, limit);
  }, [articles, category, limit, excludeFeatured]);

  if (loading) return (
    <p role="status">{tr("Nalaganje člankov …", "Loading articles…")}</p>
  );

  if (error) return (
    <div className="text-center py-12">
      <p className="text-brand-muted mb-4">{tr("Članki trenutno niso dosegljivi.", "Articles are temporarily unavailable.")}</p>
      <button className="btn btn-secondary" onClick={() => window.location.reload()}>{tr("Poskusi znova", "Try again")}</button>
    </div>
  );

  if (!filtered.length) return (
    <p className="text-center text-brand-muted py-12">{tr("Ta rubrika še nima objav.", "No articles in this section yet.")}</p>
  );

  return (
    <div className="article-grid">
      {filtered.map(article => <ArticleCard key={article.id} article={article} />)}
    </div>
  );
}