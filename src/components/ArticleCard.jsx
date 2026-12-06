import { useState } from "react";
import { formatArticleDate } from "../article-data";

const stripTags = text => String(text || "").replace(/<[^>]*>/g, "").trim();
const safeUrl = value => {
  if (typeof value !== "string") return "";
  try {
    const url = new URL(value, window.location.origin);
    return ["https:", "http:"].includes(url.protocol) ? url.href : "";
  } catch { return ""; }
};

// Category color mapping (NordPass style)
const CATEGORY_COLORS = {
  aktualno: 'bg-nordpass-blue',
  kultura: 'bg-purple-500',
  zabava: 'bg-pink-500',
  sport: 'bg-green-500',
  weekend: 'bg-amber-500',
  dogodki: 'bg-indigo-500',
};

export default function ArticleCard({ article, featured = false }) {
  const [failed, setFailed] = useState(false);
  const image = article.displayHeroImage;
  const imageUrl = safeUrl(image?.url);
  const credit = stripTags(image?.caption);
  const source = safeUrl(image?.sourceUrl);
  const knownMismatch = [
    "iska-river-okljuk-trail-day-trip-ljubljana",
    "robba-fountain-ljubljana-original-replica-history"
  ].includes(article.id) || /Robba Fountain in Ljubljana/.test(article.title) || /naj gorska tekača sezone/i.test(article.title);
  const showImage = imageUrl && credit && source && !failed && !knownMismatch;
  const href = `${import.meta.env.BASE_URL || "/"}?article=${encodeURIComponent(article.id)}`;

  const categoryColor = CATEGORY_COLORS[article.category?.toLowerCase()] || 'bg-nordpass-blue';

  return (
    <article className={`bl-story nordpass-article-card ${featured ? "nordpass-article-card-featured" : ""}`}>
      {showImage && (
        <figure className="bl-story-media">
          <a href={href} className="nordpass-article-image-wrapper" aria-label={`Preberi članek: ${article.title}`}>
            <img
              src={imageUrl}
              alt={credit || article.title}
              className="nordpass-article-image"
              loading={featured ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={featured ? "high" : "auto"}
              onError={() => setFailed(true)}
            />
          </a>
          {(credit || source) && (
            <figcaption className="nordpass-article-image-credit">
              {credit && (
                <a
                  href={source || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nordpass-article-credit-link"
                >
                  {credit}
                </a>
              )}
            </figcaption>
          )}
        </figure>
      )}

      <div className="bl-story-copy nordpass-article-content">
        <div className="bl-story-meta nordpass-article-meta">
          <span className={`nordpass-article-category ${categoryColor}`}>
            {article.category}
          </span>
        </div>

        <h3 className="nordpass-article-title">
          <a href={href} className="nordpass-article-title-link">
            {article.title}
          </a>
        </h3>

        {article.excerpt && (
          <p className="nordpass-article-excerpt">
            {article.excerpt}
          </p>
        )}

        <a
          href={href}
          className="nordpass-article-readmore"
          aria-label={`Preberi članek: ${article.title}`}
        >
          Preberi več
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: "0.5rem" }}>
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </div>
    </article>
  );
}