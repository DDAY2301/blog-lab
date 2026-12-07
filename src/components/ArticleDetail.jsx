"use client";

import { useEffect, useState } from "react";
import Markdown from "react-markdown";
import { articleEdition } from "@/i18n/articles";
import { Link } from "react-router-dom";
import { loadArticles } from "@/utils/article-data";
import { formatArticleDate } from "@/utils/date";
import { useLocale } from "@/i18n/Locale";

export default function ArticleDetail({ articleId, onClose }) {
  const { language, locale, tr, href, category } = useLocale();
  const [originalArticle, setArticle] = useState(null);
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

  if (error || !originalArticle) {
    return (
      <article className="article-page prose max-w-3xl mx-auto py-12 px-4 text-center animate-fade-in">
        <h1 className="text-h1 font-display font-semibold text-brand-charcoal dark:text-brand-paper mb-4">{tr("Članek ni na voljo", "Article not found")}</h1>
        <p className="text-brand-muted mb-6">{error || `Article with ID ${articleId} does not exist.`}</p>
        <button onClick={onClose} className="btn btn-primary">{tr("Na naslovnico", "Back to home")}</button>
      </article>
    );
  }

  const article = articleEdition(originalArticle, language);
  const heroImage = article.displayHeroImage;
  const hasImage = heroImage?.url;

  return (
    <article className="article-page max-w-4xl mx-auto py-12 px-4 animate-fade-in">
      <Link
        to={href("/")}
        onClick={(e) => { e.preventDefault(); onClose(); }}
        className="btn btn-ghost mb-8 inline-flex items-center gap-2 text-sm font-medium"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        {tr("Na naslovnico", "Back to home")}
      </Link>

      <header className="article-header mb-10">
        <div className="article-meta flex items-center gap-3 mb-4 flex-wrap">
          <span className="article-category bg-brand-accent/10 text-brand-accent text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {category(article.category, article.category)}
          </span>
          {article.template && (
            <span className="article-template-badge border border-brand-border dark:border-brand-borderDark text-brand-muted text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Premium
            </span>
          )}
        </div>
        <h1 className="text-display font-display font-bold text-brand-charcoal dark:text-brand-paper mb-5 leading-tight tracking-tight">
          <span lang={article.textLanguage}>{article.title}</span>
        </h1>
        {article.excerpt && (
          <p className="text-lead text-brand-muted dark:text-brand-mutedLight max-w-2xl leading-relaxed">
            <span lang={article.textLanguage}>{article.excerpt}</span>
          </p>
        )}
        <div className="article-byline flex items-center gap-3 flex-wrap mt-8 pt-6 border-t border-brand-border dark:border-brand-borderDark">
          <span className="font-semibold text-brand-charcoal dark:text-brand-paper">{article.author}</span>
          <time dateTime={article.createdAt} className="text-brand-muted text-sm">{formatArticleDate(article.createdAt, language)}</time>
        </div>
      </header>

      {article.originalOnly && <p className="edition-original" role="note">{tr("Prikazujemo jezik izvirnika. Prevod še ni na voljo.", "This article is shown in its original language. A translation is not yet available.")}</p>}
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
                  {tr("Vir fotografije", "Image source")}
                </a>
              )}
            </figcaption>
          )}
        </figure>
      )}

      <div className="article-layout grid lg:grid-cols-[1fr_300px] gap-8 lg:gap-12">
        <div className="article-main prose prose-lg dark:prose-invert max-w-none">
          <div className="article-body" lang={article.textLanguage}><Markdown components={{ a: ({ node, href: url, ...props }) => <a {...props} href={url?.startsWith("?") ? href("/" + url) : url} /> }}>{article.content || article.excerpt}</Markdown></div>
        </div>

        <aside className="article-sidebar space-y-5 lg:sticky lg:top-24">
          <div className="bg-brand-muted/50 dark:bg-brand-mutedDark/50 rounded-xl p-5 border border-brand-border dark:border-brand-borderDark">
            <p className="text-sm text-brand-muted mb-2"><strong className="text-brand-charcoal dark:text-brand-paper">{tr("Objavljeno:", "Published:")}</strong> {formatArticleDate(article.createdAt, language)}</p>
            <p className="text-sm text-brand-muted mb-2"><strong className="text-brand-charcoal dark:text-brand-paper">{tr("Avtor:", "Author:")}</strong> {article.author}</p>
            <p className="text-sm text-brand-muted"><strong className="text-brand-charcoal dark:text-brand-paper">{tr("Rubrika:", "Category:")}</strong> {category(article.category, article.category)}</p>
          </div>
        </aside>
      </div>

      {article.sources && article.sources.length > 0 && (
        <section className="article-sources mt-16">
          <div className="bg-brand-paperWarm dark:bg-brand-charcoalLight rounded-xl p-6 lg:p-8 border border-brand-border dark:border-brand-borderDark">
            <div className="mb-6">
              <h2 className="text-h2 font-display font-semibold text-brand-charcoal dark:text-brand-paper mb-2">{tr("Viri", "Sources")}</h2>
              <p className="text-brand-muted text-sm max-w-xl">{tr("Povezave do virov za nadaljnje branje.", "Sources for further reading.")}</p>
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
        <span>{tr("Objavljeno:", "Published:")} {formatArticleDate(article.createdAt, language)}</span>
        <button onClick={onClose} className="btn btn-secondary">{tr("Na naslovnico", "Back to home")}</button>
      </footer>
    </article>
  );
}