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
  const knownMismatch = ["iska-river-okljuk-trail-day-trip-ljubljana"].includes(article.id) || /Robba Fountain in Ljubljana/.test(article.title) || /naj gorska tekača sezone/.test(article.title);
  const showImage = imageUrl && credit && source && !failed && !knownMismatch;
  const href = `${import.meta.env.BASE_URL || "/"}?article=${encodeURIComponent(article.id)}`;
  return (
    <article className={`bl-story${featured ? " bl-story-featured" : ""}${showImage ? "" : " bl-story-text"}`}>
      {showImage && <figure className="bl-story-media">
        <a href={href} tabIndex={-1} aria-hidden="true"><img src={imageUrl} alt={stripTags(image.alt) || "Ilustrativna fotografija"} loading={featured ? "eager" : "lazy"} decoding="async" onError={() => setFailed(true)} /></a>
        <figcaption><a href={source} target="_blank" rel="noopener noreferrer">{credit}</a></figcaption>
      </figure>}
      <div className="bl-story-copy">
        <div className="bl-story-meta"><span>{article.category}</span><time dateTime={article.createdAt}>{formatArticleDate(article.createdAt)}</time></div>
        <h3><a href={href}>{article.title}</a></h3>
        <p>{article.excerpt}</p>
        <a className="bl-story-link" href={href}>Preberi članek <span aria-hidden="true">→</span></a>
      </div>
    </article>
  );
}
