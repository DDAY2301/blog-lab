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

  return (
    <article
      className={`bl-story ${featured ? "bl-story-featured" : ""} ${showImage ? "" : "bl-story-text"} ${templateClass} ${cardTemplateClass}`}
      style={featured ? { gridColumn: "1 / -1" } : {}}
    >
      {showImage && (
        <figure className="bl-story-media" style={{ borderRadius: "var(--radius-xl) var(--radius-xl) 0 0", overflow: "hidden" }}>
          <a href={href} tabIndex={-1} aria-hidden="true" style={{ display: "block", position: "relative" }}>
            <img
              src={imageUrl}
              alt={stripTags(image.alt) || "Ilustrativna fotografija"}
              loading={featured ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={featured ? "high" : "auto"}
              onError={() => setFailed(true)}
              style={{
                width: "100%",
                height: featured ? "100%" : "240px",
                objectFit: "cover",
                minHeight: featured ? "340px" : "240px",
                transition: "transform 0.5s cubic-bezier(0.2, 0.7, 0.2, 1)"
              }}
            />
          </a>
          <figcaption style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "12px 16px",
            background: "linear-gradient(transparent, rgba(0,0,0,0.7))",
            color: "white",
            fontSize: "var(--text-xs)",
            lineHeight: "1.4"
          }}>
            <a href={source} target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: "2px" }}>
              {credit}
            </a>
          </figcaption>
        </figure>
      )}
      <div className="bl-story-copy" style={{
        padding: featured ? "var(--space-8) var(--space-10)" : "var(--space-6)",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        background: "var(--color-card)"
      }}>
        <div className="bl-story-meta" style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "var(--space-2) var(--space-3)",
          marginBottom: "var(--space-3)",
          fontSize: "var(--text-xs)",
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "var(--tracking-wider)"
        }}>
          <span style={{ color: "var(--color-accent)" }}>{article.category}</span>
          <time dateTime={article.createdAt} style={{ color: "var(--color-muted-foreground)" }}>
            {formatArticleDate(article.createdAt)}
          </time>
        </div>
        <h3 style={{
          margin: "var(--space-2) 0",
          font: `700 var(--text-${featured ? "3xl" : "xl"})/var(--leading-tight) var(--font-heading)`,
          letterSpacing: "var(--tracking-tight)",
          lineHeight: "var(--leading-tight)"
        }}>
          <a href={href} style={{ color: "var(--color-foreground)", textDecoration: "none", transition: "color var(--duration-fast)" }}>
            {article.title}
          </a>
        </h3>
        <p style={{
          margin: 0,
          color: "var(--color-muted-foreground)",
          fontSize: "var(--text-base)",
          lineHeight: "var(--leading-relaxed)",
          display: "-webkit-box",
          WebkitLineClamp: featured ? 4 : 3,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
          flex: 1
        }}>
          {article.excerpt}
        </p>

        {/* CTA Buttons */}
        <div style={{
          marginTop: "auto",
          paddingTop: "var(--space-4)",
          borderTop: "1px solid var(--color-border)",
          display: "flex",
          flexWrap: "wrap",
          gap: "var(--space-3)"
        }}>
          <a
            href={href}
            className="btn btn-primary"
            style={{ flex: 1, minWidth: "140px", textAlign: "center" }}
            aria-label={`Preberi članek: ${article.title}`}
          >
            Preberi članek
          </a>
          <a
            href={`mailto:urednistvo@bloglab.eu?subject=Predlog: ${encodeURIComponent(article.title)}`}
            className="btn btn-secondary"
            style={{ flex: 1, minWidth: "140px", textAlign: "center" }}
            aria-label={`Predlagaj spremembo: ${article.title}`}
          >
            Predlagaj
          </a>
        </div>

        <a
          className="bl-story-link"
          href={href}
          style={{
            marginTop: "var(--space-4)",
            paddingTop: "var(--space-4)",
            borderTop: "1px solid var(--color-border)",
            display: "inline-flex",
            alignItems: "center",
            gap: "var(--space-2)",
            color: "var(--color-accent)",
            fontWeight: 600,
            fontSize: "var(--text-sm)",
            textDecoration: "none",
            transition: "gap var(--duration-fast), color var(--duration-fast)"
          }}
          onMouseEnter={e => e.currentTarget.style.gap = "var(--space-3)"}
          onMouseLeave={e => e.currentTarget.style.gap = "var(--space-2)"}
        >
          Podrobneje
          <span aria-hidden="true" style={{ transition: "transform var(--duration-fast)" }}>→</span>
        </a>
      </div>
    </article>
  );
}