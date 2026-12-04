"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import LivePulse from "./LivePulse";
import ProductPlatform from "./ProductPlatform";
import ArticleList from "./components/ArticleList";
import ArticleCard from "./components/ArticleCard";
import EventCalendar from "./components/EventCalendar";
import LanguageTools from "./LanguageTools.jsx";
import PrivateTerminalAccess from "./PrivateTerminalAccess.jsx";
import "./styles.css";
import "./production.css";
import "./language-tools.css";
import "./product-platform.css";
import "./editorial-theme.css";
import "./final-polish.css";
import "./painterly-theme.css";
import "./painterly-gallery-v3.css";
import "./painterly-original-v4.css";
import "./painterly-atelier-v5.css";
import "./painterly-photo-v6.css";

const CATEGORIES = [
  { slug: "aktualno", label: "Aktualno", icon: "📰" },
  { slug: "kultura", label: "Kultura", icon: "🏛️" },
  { slug: "zabava", label: "Zabava", icon: "🎭" },
  { slug: "sport", label: "Šport", icon: "⚽" },
  { slug: "weekend", label: "Weekend", icon: "🍷" },
  { slug: "dogodki", label: "Dogodki", icon: "🎪" },
];

const TERMINAL_URL = "https://blog-lab.dan-grmusa.workers.dev/";
const PUBLIC_WRITE_LOCK_NOTICE = "Javno pisanje in lokalno objavljanje sta zaklenjena. Objave se dodajajo samo prek zasebnega terminala, publisher agenta in odobrenega workflowa.";

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="eyebrow">
          <span></span>
          DIGITALNI MEDIJSKI PORTAL
        </div>
        <h1 id="hero-title">
          BlogLab.eu — <em>svet v slovenskih zgodbah</em>
        </h1>
        <p>
          Nevtralna, preverjena in priročna razčlenitev dogajanja v Sloveniji.
          Od politike in kultur do športa, nočnega življenja in prakse za vsak dan.
        </p>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "8px" }}>
          <a href="/?view=aktualno" className="primary">
            Najnovejše
            <svg className="icon" viewBox="0 0 24 24"><path d="M12 5v14M19 12H5"/></svg>
          </a>
          <a href="/?view=dogodki" className="secondary">
            Dogodki danes
            <svg className="icon" viewBox="0 0 24 24"><path d="M8 7v10M12 7v10M16 7v10"/></svg>
          </a>
        </div>
      </div>
    </section>
  );
}

function CategoryNav({ activeCategory, onCategoryChange }) {
  return (
    <nav className="category-nav" aria-label="Kategorije">
      <div className="container" style={{ display: "flex", gap: "8px", overflowX: "auto", padding: "12px 4vw", flexWrap: "wrap" }}>
        <button
          className={`category-btn ${activeCategory === "all" ? "active" : ""}`}
          onClick={() => onCategoryChange("all")}
          aria-pressed={activeCategory === "all"}
        >
          Vse
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.slug}
            className={`category-btn ${activeCategory === cat.slug ? "active" : ""}`}
            onClick={() => onCategoryChange(cat.slug)}
            aria-pressed={activeCategory === cat.slug}
          >
            {cat.icon} {cat.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

function Section({ title, children, action, actionLabel }) {
  return (
    <section className="feed" aria-labelledby={title.toLowerCase().replace(/\s+/g, '-')}>
      <div className="container">
        <header className="section-heading">
          <h2 id={title.toLowerCase().replace(/\s+/g, '-')}>{title}</h2>
          {action && (
            <a href={action} className="secondary small">
              {actionLabel || "Poglej vse"}
            </a>
          )}
        </header>
        {children}
      </div>
    </section>
  );
}

function App() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [view, setView] = useState(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      return params.get("view") || "home";
    }
    return "home";
  });
  const [articleId, setArticleId] = useState(null);

  // Handle article routing
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const article = params.get("article");
      if (article) {
        setArticleId(article);
        setView("article");
      } else {
        const viewParam = params.get("view");
        if (viewParam) setView(viewParam);
      }
    }
  }, []);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setView("category");
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("view", "category");
      url.searchParams.set("cat", category);
      window.history.pushState({}, "", url);
    }
  };

  const handleViewHome = () => {
    setView("home");
    setArticleId(null);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.delete("view");
      url.searchParams.delete("cat");
      url.searchParams.delete("article");
      window.history.pushState({}, "", url);
    }
  };

  if (view === "article" && articleId) {
    return <ArticleDetail articleId={articleId} onClose={handleViewHome} />;
  }

  return (
    <div className="app">
      <header className="site-header" role="banner">
        <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "100%" }}>
          <button className="brand" onClick={handleViewHome} aria-label="BlogLab.eu - domov">
            <span className="brand-mark">B</span>
            BlogLab.eu
          </button>
          <nav className="desktop-nav" style={{ display: "flex", gap: "4px" }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                className={`nav-btn ${activeCategory === cat.slug ? "active" : ""}`}
                onClick={() => handleCategoryChange(cat.slug)}
                style={{
                  border: "none",
                  background: activeCategory === cat.slug ? "rgba(23,107,69,.1)" : "transparent",
                  padding: "10px 16px",
                  borderRadius: "10px",
                  color: activeCategory === cat.slug ? "#176b45" : "#66716a",
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "14px",
                  transition: "all .15s ease",
                }}
              >
                {cat.icon} {cat.label}
              </button>
            ))}
          </nav>
          <a href={TERMINAL_URL} className="primary small" style={{ marginLeft: "auto" }}>
            Uredniški terminal
          </a>
        </div>
      </header>

      <main id="main-content" role="main">
        {view === "home" && (
          <>
            <LivePulse />
            <Hero />
            <Section title="Glavna tema" action="/?view=aktualno" actionLabel="Vsi članki">
              <ArticleList featured={true} limit={7} />
            </Section>

            <Section title="Aktualno" action="/?view=aktualno" actionLabel="Več novic">
              <ArticleList category="aktualno" limit={6} />
            </Section>

            <Section title="Kultura" action="/?view=kultura" actionLabel="Več kultur">
              <ArticleList category="kultura" limit={4} />
            </Section>

            <Section title="Zabava & Noč" action="/?view=zabava" actionLabel="Več zabave">
              <ArticleList category="zabava" limit={4} />
            </Section>

            <Section title="Šport" action="/?view=sport" actionLabel="Več športa">
              <ArticleList category="sport" limit={4} />
            </Section>

            <Section title="Weekend priporočila" action="/?view=weekend" actionLabel="Vsa priporočila">
              <ArticleList category="weekend" limit={4} />
            </Section>

            <Section title="Dogodki" action="/?view=dogodki" actionLabel="Koledar dogodkov">
              <ArticleList category="dogodki" limit={4} />
            </Section>

            <Section title="Uredniška izbira" action="/?view=aktualno" actionLabel="Več">
              <ArticleList limit={6} />
            </Section>
          </>
        )}

        {view === "dogodki" && (
          <div className="container" style={{ padding: "24px 4vw 0" }}>
            <h1 className="page-title" style={{ margin: "16px 0 8px", font: "700 42px/1.1 Georgia, serif" }}>
              Koledar dogodkov
            </h1>
            <p style={{ color: "var(--muted)", marginBottom: "24px" }}>
              Uradno potrjeni dogodki v Ljubljani in okolini. Filtrirati po kategoriji, lokaciji ali datumu.
            </p>
            <EventCalendar />
          </div>
        )}

        {view === "category" && (
          <>
            <div className="container" style={{ padding: "24px 4vw 0" }}>
              <button className="back" onClick={handleViewHome} style={{
                border: "none",
                background: "transparent",
                color: "#176b45",
                fontWeight: 700,
                padding: "8px 0",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "14px",
              }}>
                <svg className="icon" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                Nazaj na domov
              </button>
              <h1 className="page-title" style={{ margin: "16px 0 8px", font: "700 42px/1.1 Georgia, serif" }}>
                {CATEGORIES.find(c => c.slug === activeCategory)?.label || activeCategory}
              </h1>
            </div>
            <Section title="" action="" style={{ paddingTop: 0 }}>
              <ArticleList category={activeCategory} limit={20} />
            </Section>
          </>
        )}
      </main>

      <footer role="contentinfo" style={{
        minHeight: "110px",
        padding: "30px 5vw",
        borderTop: "1px solid var(--line)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "20px",
        color: "var(--muted)",
        fontSize: "13px",
      }}>
        <span style={{ color: "var(--ink)", font: "700 20px Georgia, serif" }}>BlogLab.eu</span>
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          <a href="/zasebnost" style={{ color: "inherit", textDecoration: "none" }}>Zasebnost</a>
          <a href="/pravila" style={{ color: "inherit", textDecoration: "none" }}>Uredniška pravila</a>
          <a href="/kontakt" style={{ color: "inherit", textDecoration: "none" }}>Kontakt</a>
          <a href="/impressum" style={{ color: "inherit", textDecoration: "none" }}>Impressum</a>
        </div>
        <span>© 2026 BlogLab.eu — Vse pravice pridržane</span>
      </footer>

      <LanguageTools />
      <PrivateTerminalAccess />
    </div>
  );
}

function ArticleDetail({ articleId, onClose }) {
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadArticle() {
      try {
        const response = await fetch('/src/data/articles.json');
        if (!response.ok) throw new Error('Failed to load');
        const data = await response.json();
        const found = data.find(a => a.id === articleId);
        if (found) {
          setArticle(found);
        } else {
          setError('Članek ni najden');
        }
      } catch (err) {
        setError('Napaka pri nalaganju članka');
      } finally {
        setLoading(false);
      }
    }
    loadArticle();
  }, [articleId]);

  const formatDate = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleDateString('sl-SI', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
    } catch {
      return dateStr;
    }
  };

  if (loading) {
    return (
      <div className="article-page" style={{ textAlign: "center", padding: "80px 20px" }}>
        <div className="animate-pulse" style={{ maxWidth: "600px", margin: "0 auto" }}>
          <div className="h-8 bg-gray-200 rounded w-3/4 mx-auto mb-4"></div>
          <div className="h-64 bg-gray-200 rounded mb-6"></div>
          <div className="space-y-4">
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="article-page" style={{ textAlign: "center", padding: "80px 20px" }}>
        <h1 style={{ font: "700 32px Georgia, serif", marginBottom: "16px" }}>Članek ni najden</h1>
        <p style={{ color: "var(--muted)", marginBottom: "24px" }}>{error || "Članek z ID " + articleId + " ne obstaja."}</p>
        <button onClick={onClose} className="primary">Nazaj na domov</button>
      </div>
    );
  }

  const heroImage = article.heroImage;
  const hasImage = heroImage && heroImage.url;

  return (
    <article className="article-page" style={{
      width: "min(760px, calc(100% - 48px))",
      margin: "0 auto",
      padding: "70px 0 110px",
    }}>
      <button onClick={onClose} className="back" style={{
        border: "none",
        background: "transparent",
        cursor: "pointer",
        color: "#176b45",
        fontWeight: 700,
        padding: "8px 0",
        marginBottom: "24px",
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        fontSize: "14px",
      }}>
        <svg className="icon" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        Nazaj na seznam
      </button>

      <header className="article-heading" style={{ paddingBottom: "24px", borderBottom: "1px solid var(--line)", marginBottom: "32px" }}>
        <span className="article-category" style={{
          display: "inline-block",
          color: "#176b45",
          background: "#e2efdc",
          padding: "6px 12px",
          borderRadius: "999px",
          textTransform: "uppercase",
          fontSize: "11px",
          fontWeight: 800,
          letterSpacing: ".1em",
        }}>
          {article.category}
        </span>
        <h1 style={{
          margin: "18px 0",
          font: "700 clamp(42px, 7vw, 68px)/1.02 Georgia, serif",
          letterSpacing: "-.035em",
        }}>
          {article.title}
        </h1>
        <p style={{
          color: "var(--muted)",
          fontSize: "20px",
          lineHeight: "1.55",
        }}>
          {article.excerpt}
        </p>
        <div className="article-byline" style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "9px",
          marginTop: "24px",
          color: "var(--muted)",
          fontSize: "13px",
        }}>
          <span><strong>{article.author}</strong></span>
          <time dateTime={article.createdAt}>{formatDate(article.createdAt)}</time>
        </div>
      </header>

      {hasImage && (
        <figure className="article-hero" style={{
          margin: "34px 0 8px",
          borderRadius: "22px",
          overflow: "hidden",
          background: "#eceee9",
          border: "1px solid var(--line)",
        }}>
          <img
            src={heroImage.url}
            alt={heroImage.alt || article.title}
            style={{ display: "block", width: "100%", maxHeight: "560px", objectFit: "cover" }}
          />
          {(heroImage.caption || heroImage.sourceUrl) && (
            <figcaption style={{
              padding: "10px 14px",
              color: "var(--muted)",
              fontSize: "12px",
              lineHeight: "1.45",
              background: "rgba(255,255,255,.96)",
            }}>
              {heroImage.caption}
              {heroImage.sourceUrl && (
                <a href={heroImage.sourceUrl} target="_blank" rel="noopener noreferrer" style={{
                  marginLeft: "8px",
                  color: "var(--green)",
                  textDecoration: "underline",
                  fontSize: "11px",
                }}>
                  Vir slike
                </a>
              )}
            </figcaption>
          )}
        </figure>
      )}

      <div
        className="article-body"
        style={{
          padding: "38px 0",
          font: "18px/1.78 Georgia, serif",
          color: "#28342c",
        }}
        dangerouslySetInnerHTML={{ __html: markdownToHtml(article.content) }}
      />

      {article.sources && article.sources.length > 0 && (
        <section className="article-sources" style={{ margin: "50px 0", paddingTop: "32px", borderTop: "1px solid var(--line)" }}>
          <h2 style={{ font: "700 22px Georgia, serif", marginBottom: "16px", color: "#176b45" }}>Viri</h2>
          <ul style={{ margin: 0, paddingLeft: "20px" }}>
            {article.sources.map((source, i) => (
              <li key={i} style={{ margin: "9px 0" }}>
                {typeof source === 'string' ? (
                  <a href={source} target="_blank" rel="noopener noreferrer" style={{
                    color: "#176b45",
                    textDecoration: "underline",
                    textUnderlineOffset: "3px",
                  }}>
                    {source}
                  </a>
                ) : (
                  <a href={source.url} target="_blank" rel="noopener noreferrer" style={{
                    color: "#176b45",
                    textDecoration: "underline",
                    textUnderlineOffset: "3px",
                  }}>
                    {source.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      <footer className="article-end" style={{
        borderTop: "1px solid var(--line)",
        paddingTop: "24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "var(--muted)",
        fontSize: "13px",
      }}>
        <span>Objavljeno: {formatDate(article.createdAt)}</span>
        <button onClick={onClose} className="secondary small">Nazaj na seznam</button>
      </footer>
    </article>
  );
}

function markdownToHtml(markdown) {
  if (!markdown) return '';

  return markdown
    .replace(/^### (.*$)/gim, '<h3>$1</h3>')
    .replace(/^## (.*$)/gim, '<h2>$1</h2>')
    .replace(/^# (.*$)/gim, '<h1>$1</h1>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code>$1</code>')
    .replace(/!\[(.*?)\]\((.*?)\)/g, '<figure class="article-image"><img src="$2" alt="$1" /><figcaption>$1</figcaption></figure>')
    .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" style="color: var(--green); text-decoration: underline; text-underline-offset: 3px;">$1</a>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br>')
    .replace(/^/, '<p>')
    .replace(/$/, '</p>')
    .replace(/<p><\/p>/g, '')
    .replace(/<p>(<h[1-3]>)/g, '$1')
    .replace(/(<\/h[1-3]>)<\/p>/g, '$1')
    .replace(/<p>(<figure)/g, '$1')
    .replace(/(<\/figure>)<\/p>/g, '$1')
    .replace(/<p>(<ul>)/g, '$1')
    .replace(/(<\/ul>)<\/p>/g, '$1')
    .replace(/<p>(<ol>)/g, '$1')
    .replace(/(<\/ol>)<\/p>/g, '$1');
}

export default App;