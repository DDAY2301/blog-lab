"use client";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { loadArticles } from "@/utils/article-data";
import { formatArticleDate } from "@/utils/date";

export default function ArticleDetail({ articleId, onClose }) {
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadArticle() {
      try {
        const data = await loadArticles();
        const found = data.find(a => a.id === articleId);
        if (found) {
          setArticle(found);
        } else {
          setError('Article not found');
        }
      } catch (err) {
        setError('Failed to load article');
      } finally {
        setLoading(false);
      }
    }
    loadArticle();
  }, [articleId]);

  if (loading) {
    return (
      <article className="article-page prose max-w-3xl mx-auto py-12 px-4 animate-fade-in">
        <div className="space-y-6 max-w-2xl mx-auto">
          <div className="h-8 bg-brand-muted dark:bg-brand-charcoalLight rounded animate-pulse w-3/4" />
          <div className="aspect-video bg-brand-muted dark:bg-brand-charcoalLight rounded-xl animate-pulse" />
          <div className="space-y-4">
            <div className="h-6 bg-brand-muted dark:bg-brand-charcoalLight rounded animate-pulse" />
            <div className="h-6 bg-brand-muted dark:bg-brand-charcoalLight rounded animate-pulse w-5/6" />
            <div className="h-6 bg-brand-muted dark:bg-brand-charcoalLight rounded animate-pulse w-3/4" />
          </div>
        </div>
      </article>
    );
  }

  if (error || !article) {
    return (
      <article className="article-page prose max-w-3xl mx-auto py-12 px-4 text-center animate-fade-in">
        <h1 className="text-h1 font-display font-semibold text-brand-charcoal dark:text-brand-paper mb-4">Article not found</h1>
        <p className="text-brand-muted mb-6">{error || `Article with ID ${articleId} does not exist.`}</p>
        <button onClick={onClose} className="btn btn-primary">Back to Home</button>
      </article>
    );
  }

  const heroImage = article.heroImage || article.displayHeroImage;
  const hasImage = heroImage?.url;

  return (
    <article className="article-page max-w-4xl mx-auto py-12 px-4 animate-fade-in">
      <Link
        href="/"
        onClick={(e) => { e.preventDefault(); onClose(); }}
        className="btn btn-ghost mb-8 inline-flex items-center gap-2 text-sm font-medium"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        Back to articles
      </Link>

      <header className="article-header mb-10">
        <div className="article-meta flex items-center gap-3 mb-4 flex-wrap">
          <span className="article-category bg-brand-accent/10 text-brand-accent text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {article.category}
          </span>
          {article.template && (
            <span className="article-template-badge border border-brand-border dark:border-brand-borderDark text-brand-muted text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Premium
            </span>
          )}
        </div>
        <h1 className="text-display font-display font-bold text-brand-charcoal dark:text-brand-paper mb-5 leading-tight tracking-tight">
          {article.title}
        </h1>
        {article.excerpt && (
          <p className="text-lead text-brand-muted dark:text-brand-mutedLight max-w-2xl leading-relaxed">
            {article.excerpt}
          </p>
        )}
        <div className="article-byline flex items-center gap-3 flex-wrap mt-8 pt-6 border-t border-brand-border dark:border-brand-borderDark">
          <span className="font-semibold text-brand-charcoal dark:text-brand-paper">{article.author}</span>
          <time dateTime={article.createdAt} className="text-brand-muted text-sm">{formatArticleDate(article.createdAt)}</time>
        </div>
      </header>

      {hasImage && (
        <figure className="article-hero mb-12 relative rounded-xl overflow-hidden">
          <img
            src={heroImage.url}
            alt={heroImage.alt || article.title}
            className="w-full max-h-[600px] object-cover"
          />
          {(heroImage.caption || heroImage.sourceUrl) && (
            <figcaption className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white text-sm leading-normal">
              {heroImage.caption}
              {heroImage.sourceUrl && (
                <a href={heroImage.sourceUrl} target="_blank" rel="noopener noreferrer" className="ml-2 underline hover:opacity-80 text-xs">
                  Image source
                </a>
              )}
            </figcaption>
          )}
        </figure>
      )}

      <div className="article-layout grid lg:grid-cols-[1fr_300px] gap-8 lg:gap-12">
        <div className="article-main prose prose-lg dark:prose-invert max-w-none">
          <div
            className="article-body"
            dangerouslySetInnerHTML={{ __html: article.content || article.excerpt }}
          />
        </div>

        <aside className="article-sidebar space-y-5 lg:sticky lg:top-24">
          <div className="bg-brand-paperWarm dark:bg-brand-charcoalLight rounded-xl p-5 border border-brand-border dark:border-brand-borderDark">
            <h4 className="font-semibold text-brand-charcoal dark:text-brand-paper mb-4">In this article</h4>
            <ol className="space-y-3 text-sm text-brand-charcoal dark:text-brand-paper">
              <li>Introduction &amp; context</li>
              <li>Main description &amp; data</li>
              <li>Practical information</li>
              <li>Sources &amp; further reading</li>
            </ol>
          </div>
          <div className="bg-brand-muted/50 dark:bg-brand-mutedDark/50 rounded-xl p-5 border border-brand-border dark:border-brand-borderDark">
            <p className="text-sm text-brand-muted mb-2"><strong className="text-brand-charcoal dark:text-brand-paper">Published:</strong> {formatArticleDate(article.createdAt)}</p>
            <p className="text-sm text-brand-muted mb-2"><strong className="text-brand-charcoal dark:text-brand-paper">Author:</strong> {article.author}</p>
            <p className="text-sm text-brand-muted"><strong className="text-brand-charcoal dark:text-brand-paper">Category:</strong> {article.category}</p>
          </div>
        </aside>
      </div>

      {article.sources && article.sources.length > 0 && (
        <section className="article-sources mt-16">
          <div className="bg-brand-paperWarm dark:bg-brand-charcoalLight rounded-xl p-6 lg:p-8 border border-brand-border dark:border-brand-borderDark">
            <div className="mb-6">
              <h2 className="text-h2 font-display font-semibold text-brand-charcoal dark:text-brand-paper mb-2">Sources</h2>
              <p className="text-brand-muted text-sm max-w-xl">All sources used for this article. Check them for deeper reading.</p>
            </div>
            <div className="space-y-3">
              {article.sources.map((source, i) => (
                <a key={i} href={typeof source === 'string' ? source : source.url} target="_blank" rel="noopener noreferrer" className="source-row flex items-center gap-3 p-3 rounded-lg bg-brand-paper dark:bg-brand-charcoalLight border border-brand-border dark:border-brand-borderDark hover:border-brand-accent/50 hover:bg-brand-muted/50 dark:hover:bg-brand-mutedDark/50 transition-all duration-fast group">
                  <span className="flex items-center justify-center w-8 h-8 rounded-md bg-brand-accent/10 text-brand-accent text-xs font-bold tracking-wide">{i + 1}</span>
                  <div className="flex-1 min-w-0 grid gap-0.5">
                    <strong className="text-brand-charcoal dark:text-brand-paper text-sm truncate">{typeof source === 'string' ? source : source.label}</strong>
                    <small className="text-brand-muted text-xs">{typeof source === 'string' ? new URL(source).hostname : (source.url ? new URL(source.url).hostname : 'Source')}</small>
                  </div>
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-brand-accent/10 text-brand-accent group-hover:bg-brand-accent group-hover:text-brand-charcoal dark:group-hover:text-brand-paper transition-all duration-fast">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <footer className="article-footer mt-12 pt-6 border-t border-brand-border dark:border-brand-borderDark flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-brand-muted">
        <span>Published: {formatArticleDate(article.createdAt)}</span>
        <button onClick={onClose} className="btn btn-secondary">Back to articles</button>
      </footer>
    </article>
  );
}