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

// Palette mapping for article templates
const PALETTE_CLASSES = {
  editorial: 'palette-editorial',
  vibrant: 'palette-vibrant',
  tourism: 'palette-tourism',
  article: 'palette-article',
  weekend: 'palette-weekend',
  default: 'palette-article',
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

  // Template class for themed articles
  const templateClass = article.template ? `article-template--${article.template}` : "";
  const cardTemplateClass = article.template ? `article-card--${article.template}` : "";

  // Palette class based on article template/category
  const paletteKey = article.template ||
    (article.category === 'kultura' ? 'vibrant' :
     article.category === 'dogodki' ? 'tourism' :
     article.category === 'weekend' ? 'weekend' :
     'article');
  const paletteClass = PALETTE_CLASSES[paletteKey] || PALETTE_CLASSES.default;

  return (
    <article
      className={`bl-story ${featured ? "bl-story-featured" : ""} ${showImage ? "" : "bl-story-text"} ${templateClass} ${cardTemplateClass} ${paletteClass}`}
    >
      {showImage && (
        <figure className="bl-story-media">
          <a href={href} tabIndex={-1} aria-hidden="true">
            <img
              src={imageUrl}
              alt={stripTags(image.alt) || "Ilustrativna fotografija"}
              loading={featured ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={featured ? "high" : "auto"}
              onError={() => setFailed(true)}
            />
          </a>
          <figcaption>
            <a href={source} target="_blank" rel="noopener noreferrer">
              {credit}
            </a>
          </figcaption>
        </figure>
      )}
      <div className="bl-story-copy">
        <div className="bl-story-meta">
          <span>{article.category}</span>
          <time dateTime={article.createdAt}>
            {formatArticleDate(article.createdAt)}
          </time>
        </div>
        <h3>
          <a href={href}>
            {article.title}
          </a>
        </h3>
        <p>
          {article.excerpt}
        </p>

        {/* CTA Buttons */}
        <div className="bl-story-cta">
          <a
            href={href}
            className="btn btn-primary"
            aria-label={`Preberi članek: ${article.title}`}
          >
            Preberi članek
          </a>
          <a
            href={`mailto:urednistvo@bloglab.eu?subject=Predlog: ${encodeURIComponent(article.title)}`}
            className="btn btn-secondary"
            aria-label={`Predlagaj spremembo: ${article.title}`}
          >
            Predlagaj
          </a>
        </div>

        <a
          className="bl-story-link"
          href={href}
        >
          Podrobneje
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  );
}