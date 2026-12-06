"use client";

import { Link } from "react-router-dom";
import { formatArticleDate } from "@/utils/date";

const CATEGORY_COLORS = {
  aktualno: 'bg-blue-500',
  kultura: 'bg-purple-500',
  zabava: 'bg-pink-500',
  sport: 'bg-green-500',
  weekend: 'bg-amber-500',
  dogodki: 'bg-indigo-500',
  "gore & traili": 'bg-emerald-500',
  dediščina: 'bg-orange-500',
  sezonsko: 'bg-teal-500',
  gourmet: 'bg-rose-500',
  vodniki: 'bg-cyan-500',
  kolesarstvo: 'bg-lime-500',
};

export default function ArticleCard({ article, featured = false }) {
  const image = article.heroImage || article.displayHeroImage;
  const imageUrl = image?.url;
  const credit = image?.caption;
  const source = image?.sourceUrl;
  const href = article.id ? `/?article=${encodeURIComponent(article.id)}` : '#';

  const categoryColor = CATEGORY_COLORS[article.category?.toLowerCase()] || 'bg-brand-accent';

  if (!article.id) return null;

  return (
    <article className={`article-card group relative bg-brand-paper dark:bg-brand-charcoalLight rounded-xl overflow-hidden transition-all duration-normal ${featured ? 'article-card-featured' : ''}`}>
      {imageUrl && (
        <Link href={href} className="article-image-wrapper block relative overflow-hidden" aria-label={`Read: ${article.title}`}>
          <img
            src={imageUrl}
            alt={credit || article.title}
            className="article-image w-full h-[200px] lg:h-[220px] object-cover transition-transform duration-500 group-hover:scale-105"
            loading={featured ? "eager" : "lazy"}
            decoding="async"
          />
          {(credit || source) && (
            <figcaption className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent text-white text-xs leading-normal">
              {credit && (
                <a href={source || "#"} target="_blank" rel="noopener noreferrer" className="underline hover:opacity-80 transition-opacity">
                  {credit}
                </a>
              )}
            </figcaption>
          )}
        </Link>
      )}

      <div className="article-content p-5 lg:p-6 flex flex-col h-full">
        <div className="article-meta flex items-center gap-2 mb-3">
          <span className={`article-category ${categoryColor} text-white text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider`}>
            {article.category}
          </span>
        </div>

        <h3 className="article-title mb-3">
          <Link href={href} className="text-h3 font-display font-semibold text-brand-charcoal dark:text-brand-paper group-hover:text-brand-accent dark:group-hover:text-brand-accentLight transition-colors line-clamp-2">
            {article.title}
          </Link>
        </h3>

        {article.excerpt && (
          <p className="article-excerpt text-sm text-brand-muted dark:text-brand-mutedLight line-clamp-3 mb-4 leading-relaxed flex-1">
            {article.excerpt}
          </p>
        )}

        <div className="article-byline flex items-center gap-2 text-xs text-brand-mutedLight mt-auto">
          {article.author && <span>{article.author}</span>}
          {article.author && article.createdAt && <span>•</span>}
          {article.createdAt && <time dateTime={article.createdAt}>{formatArticleDate(article.createdAt)}</time>}
        </div>

        <Link
          href={href}
          className="article-readmore inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent dark:text-brand-accentLight hover:text-brand-accentDark dark:hover:text-brand-accent transition-colors mt-4 pt-4 border-t border-brand-border dark:border-brand-borderDark group"
        >
          Read more
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </Link>
      </div>
    </article>
  );
}