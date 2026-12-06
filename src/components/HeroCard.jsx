"use client";

import { formatArticleDate } from "../article-data";

export default function HeroCard({
  article,
  onClick,
}) {
  const image = article.displayHeroImage;
  const imageUrl = image?.url;
  const credit = image?.caption;
  const source = image?.sourceUrl;
  const href = onClick || `${import.meta.env.BASE_URL || "/"}?article=${encodeURIComponent(article.id)}`;

  // Category color mapping
  const categoryColors = {
    aktualno: 'bg-blue-500',
    kultura: 'bg-purple-500',
    zabava: 'bg-pink-500',
    sport: 'bg-green-500',
    weekend: 'bg-amber-500',
    dogodki: 'bg-indigo-500',
  };

  const categoryColor = categoryColors[article.category?.toLowerCase()] || 'bg-slate-500';

  return (
    <article className="hero-card" style={{ gridColumn: "1 / -1" }}>
      {imageUrl && (
        <a href={href} className="hero-card-image-wrapper" aria-label={`Preberi članek: ${article.title}`}>
          <img
            src={imageUrl}
            alt={credit || article.title}
            className="hero-card-image"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          {(credit || source) && (
            <figcaption className="hero-card-image-credit">
              {credit && (
                <a
                  href={source || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-card-credit-link"
                >
                  {credit}
                </a>
              )}
            </figcaption>
          )}
        </a>
      )}

      <div className="hero-card-content">
        <div className="hero-card-meta">
          <h2 className="hero-card-title">
            <a href={href} className="hero-card-title-link">
              {article.title}
            </a>
          </h2>
          <span className={`hero-card-category ${categoryColor}`}>
            {article.category}
          </span>
        </div>

        <p className="hero-card-byline">
          {article.author && `Avtor: ${article.author}`}
          {article.createdAt && ` • ${formatArticleDate(article.createdAt)}`}
        </p>

        {article.excerpt && (
          <p className="hero-card-excerpt">
            {article.excerpt}
          </p>
        )}
      </div>
    </article>
  );
}