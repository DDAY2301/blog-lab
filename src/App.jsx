"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import LivePulse from "./LivePulse";
import ArticleList from "./components/ArticleList";
import { loadArticles } from "./article-data";
import EventCalendar from "./components/EventCalendar";
import PrivateTerminalAccess from "./PrivateTerminalAccess.jsx";
import "./tailwind.css";

const CATEGORIES = [
  { slug: "aktualno", label: "Aktualno", icon: "📰" },
  { slug: "kultura", label: "Kultura", icon: "🏛️" },
  { slug: "zabava", label: "Zabava", icon: "🎭" },
  { slug: "sport", label: "Šport", icon: "⚽" },
  { slug: "weekend", label: "Weekend", icon: "🍷" },
  { slug: "dogodki", label: "Koledar", icon: "🎪" },
];

const TERMINAL_URL = "https://blog-lab.dan-grmusa.workers.dev/";
const PUBLIC_WRITE_LOCK_NOTICE = "Javno pisanje in lokalno objavljanje sta zaklenjena. Objave se dodajajo samo prek zasebnega terminala, publisher agenta in odobrenega workflowa.";

// Theme Toggle Component (Fuwari-inspired)
function ThemeToggle() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'auto';
    }
    return 'auto';
  });

  useEffect(() => {
    const root = document.documentElement;
    const applyTheme = (t) => {
      if (t === 'dark') {
        root.classList.add('dark');
      } else if (t === 'light') {
        root.classList.remove('dark');
      } else {
        if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
          root.classList.add('dark');
        } else {
          root.classList.remove('dark');
        }
      }
    };
    applyTheme(theme);
    localStorage.setItem('theme', theme);

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      if (theme === 'auto') applyTheme('auto');
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme]);

  const themes = [
    { value: 'light', label: 'Svetlo', icon: '☀️' },
    { value: 'dark', label: 'Temno', icon: '🌙' },
    { value: 'auto', label: 'Sistem', icon: '💻' },
  ];

  return (
    <div className="theme-toggle" role="group" aria-label="Theme selection">
      {themes.map((t) => (
        <button
          key={t.value}
          className={`theme-toggle-btn ${theme === t.value ? 'active' : ''}`}
          onClick={() => setTheme(t.value)}
          aria-pressed={theme === t.value}
          aria-label={t.label}
          style={{
            border: 0,
            background: theme === t.value ? 'var(--accent-pink)' : 'transparent',
            color: theme === t.value ? 'var(--text-inverse)' : 'var(--text-secondary)',
            padding: 'var(--space-2) var(--space-3)',
            borderRadius: 'var(--radius-full)',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: 'var(--text-xs)',
            whiteSpace: 'nowrap',
            transition: 'all var(--duration-fast)',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-1)',
          }}
        >
          <span>{t.icon}</span>
          <span>{t.label}</span>
        </button>
      ))}
    </div>
  );
}

function Hero() {
  return (
    <>
      {/* Banner image - Fuwari-inspired overlap */}
      <div className="banner-wrapper" aria-hidden="true" style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '45vh',
        minHeight: '280px',
        maxHeight: '400px',
        zIndex: 0,
        pointerEvents: 'none',
      }}>
        <div className="banner-image" style={{
          width: '100%',
          height: '100%',
          backgroundImage: 'linear-gradient(135deg, rgba(180, 150, 195, 0.15) 0%, rgba(143, 160, 181, 0.12) 50%, rgba(168, 184, 160, 0.10) 100%)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }} />
      </div>

      <section className="hero-modern" aria-labelledby="hero-title" style={{ position: 'relative', zIndex: 1 }}>
        <div className="grid-pattern" aria-hidden="true" />

        <div className="hero-content">
          <div className="eyebrow-badge">
            <span className="eyebrow-dot" />
            <span className="eyebrow-text">Blog Lab — Urejeni vsebini</span>
          </div>

          <h1 id="hero-title" className="hero-title">
            Tvoj dan. <em>Tvoje zgodbe.</em>
          </h1>

          <p className="hero-subtitle">
            Od svežih novic do koncertov in izletov. Manj šuma, več zanimivih zgodb — na enem mestu.
          </p>

          <div className="hero-actions">
            <a href="/?view=aktualno" className="btn-clean btn-clean-primary">
              Preberi najnovejše
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
            <a href="/?view=dogodki" className="btn-clean btn-clean-secondary">
              Kaj se dogaja?
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 7v10M12 7v10M16 7v10"/></svg>
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator" aria-hidden="true">
          <span>Scroll to Explore</span>
          <div className="scroll-line" />
        </div>
      </section>
    </>
  );
}

function CategoryNav({ activeCategory, onCategoryChange }) {
  return (
    <nav className="category-nav" aria-label="Kategorije">
      <div className="container" style={{ display: "flex", gap: "var(--space-2)", overflowX: "auto", padding: "var(--space-3) var(--space-6)", flexWrap: "wrap" }}>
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
            {cat.label}
          </button>
        ))}
        <ThemeToggle />
      </div>
    </nav>
  );
}

function Section({ title, children, action, actionLabel }) {
  return (
    <section className="section-modern" aria-labelledby={title.toLowerCase().replace(/\s+/g, '-')}>
      <div className="container-prose">
        <header className="section-header-modern">
          <h2 id={title.toLowerCase().replace(/\s+/g, '-')} className="section-title-modern">
            {title}
          </h2>
          {action && (
            <a href={action} className="section-link-modern">
              {actionLabel || "Poglej vse"}
            </a>
          )}
        </header>
        <div className="card-clean">
          {children}
        </div>
      </div>
    </section>
  );
}

function App() {
  const readRoute = () => {
    const params = new URLSearchParams(window.location.search);
    const articleId = params.get("article");
    const route = params.get("view") || "home";
    const category = route === "category" ? params.get("cat") : route;
    if (articleId) return { view: "article", category: "all", articleId };
    if (category === "dogodki") return { view: "dogodki", category, articleId: null };
    if (CATEGORIES.some(cat => cat.slug === category)) return { view: "category", category, articleId: null };
    return { view: "home", category: "all", articleId: null };
  };
  const [route, setRoute] = useState(readRoute);
  const { view, category: activeCategory, articleId } = route;
  useEffect(() => {
    const sync = () => setRoute(readRoute());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  const handleCategoryChange = (category) => {
    const url = new URL(window.location.href);
    url.searchParams.delete("article");
    url.searchParams.delete("cat");
    url.searchParams.delete("date");
    url.searchParams.set("view", category);
    window.history.pushState({}, "", url);
    setRoute({ view: category === "dogodki" ? "dogodki" : "category", category, articleId: null });
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const handleViewHome = () => {
    const url = new URL(window.location.href);
    ["view", "cat", "article", "date"].forEach(key => url.searchParams.delete(key));
    window.history.pushState({}, "", url);
    setRoute({ view: "home", category: "all", articleId: null });
    window.scrollTo({ top: 0, behavior: "instant" });
  };


  if (view === "article" && articleId) {
    return <ArticleDetail articleId={articleId} onClose={handleViewHome} />;
  }

  return (
    <div className="app bl-media" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "var(--bg-base)", position: "relative" }}>
      <header className="navbar-clean" role="banner">
        <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "72px" }}>
          <button className="navbar-brand" onClick={handleViewHome} aria-label="Blog Lab — domov" style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: "var(--text-xl)", letterSpacing: "-0.03em", color: "var(--text-primary)", textDecoration: "none", display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
            blog <span style={{ color: "var(--accent-pink)" }}>lab</span>
          </button>

          <nav className="navbar-nav desktop-nav" style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                className={`nav-link ${activeCategory === cat.slug ? "active" : ""}`}
                onClick={() => handleCategoryChange(cat.slug)}
                style={{
                  padding: "var(--space-2) var(--space-4)",
                  borderRadius: "var(--radius-full)",
                  fontWeight: 600,
                  fontSize: "var(--text-sm)",
                  color: "var(--text-secondary)",
                  textDecoration: "none",
                  transition: "all var(--duration-fast)",
                  border: "1px solid transparent",
                  background: activeCategory === cat.slug ? "var(--accent-pink-light)" : "transparent",
                  color: activeCategory === cat.slug ? "var(--accent-pink)" : "var(--text-secondary)",
                  borderColor: activeCategory === cat.slug ? "rgba(180, 150, 195, 0.2)" : "transparent",
                  cursor: "pointer",
                }}
              >
                {cat.label}
              </button>
            ))}
            <ThemeToggle />
          </nav>

          {/* Mobile category dropdown */}
          <div style={{ display: "none" }} className="mobile-nav">
            <select
              value={activeCategory}
              onChange={(e) => handleCategoryChange(e.target.value)}
              style={{
                padding: "var(--space-2) var(--space-4)",
                borderRadius: "var(--radius-full)",
                border: "1px solid var(--border-default)",
                background: "var(--bg-card)",
                color: "var(--text-primary)",
                fontSize: "var(--text-sm)",
                fontWeight: 600,
                cursor: "pointer",
                appearance: "none",
                backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23B496C3' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right var(--space-3) center",
                paddingRight: "var(--space-10)"
              }}
            >
              <option value="all">Vse kategorije</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.slug} value={cat.slug}>{cat.label}</option>
              ))}
            </select>
          </div>

        </div>
      </header>

      <main id="main-content" role="main" style={{ flex: 1 }}>
        <div className="main-content-wrapper">
          {view === "home" && (
            <>
              <Hero />
              <CategoryNav activeCategory={activeCategory} onCategoryChange={handleCategoryChange} />
            <Section title="V ospredju" action="/?view=aktualno" actionLabel="Vse zgodbe">
              <ArticleList featured={true} limit={5} />
            </Section>

            <LivePulse />

            <Section title="Aktualno" action="/?view=aktualno" actionLabel="Več novic" style={{ marginTop: "var(--space-16)" }}>
              <ArticleList category="aktualno" limit={3} excludeFeatured />
            </Section>

            <Section title="Kultura" action="/?view=kultura" actionLabel="Več kulture" style={{ marginTop: "var(--space-16)" }}>
              <ArticleList category="kultura" limit={3} excludeFeatured />
            </Section>

            <Section title="Zabava" action="/?view=zabava" actionLabel="Več zabave" style={{ marginTop: "var(--space-16)" }}>
              <ArticleList category="zabava" limit={3} excludeFeatured />
            </Section>

            <Section title="Šport" action="/?view=sport" actionLabel="Več športa" style={{ marginTop: "var(--space-16)" }}>
              <ArticleList category="sport" limit={3} excludeFeatured />
            </Section>

            <Section title="Weekend priporočila" action="/?view=weekend" actionLabel="Vsa priporočila" style={{ marginTop: "var(--space-16)" }}>
              <ArticleList category="weekend" limit={3} excludeFeatured />
            </Section>

          </>
        )}

        {view === "dogodki" && (
          <div className="container-prose" style={{ padding: "var(--space-6) var(--space-10) var(--space-20)" }}>
            <h1 className="section-title-modern" style={{ margin: "var(--space-4) 0 var(--space-2)", font: "700 var(--text-4xl)/var(--leading-tight) var(--font-heading)", letterSpacing: "var(--tracking-tight)", color: "var(--text-primary)" }}>
              Koledar dogodkov
            </h1>
            <p style={{ color: "var(--text-secondary)", marginBottom: "var(--space-6)" }}>
              Dogodki v Ljubljani in okolici. Za aktualne informacije preverite povezavo organizatorja.
            </p>
            <EventCalendar />
          </div>
        )}

        {view === "category" && (
          <>
            <div className="container-prose" style={{ padding: "var(--space-6) var(--space-10) 0" }}>
              <button className="back" onClick={handleViewHome} style={{
                border: "none",
                background: "transparent",
                color: "var(--accent-pink)",
                fontWeight: 700,
                padding: "var(--space-2) 0",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "var(--space-2)",
                fontSize: "var(--text-sm)"
              }}>
                <svg className="icon" viewBox="0 0 24 24" style={{ width: "18px", height: "18px", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" }}><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                Nazaj na domov
              </button>
              <h1 className="section-title-modern" style={{ margin: "var(--space-4) 0 var(--space-2)", font: "700 var(--text-4xl)/var(--leading-tight) var(--font-heading)", letterSpacing: "var(--tracking-tight)", color: "var(--text-primary)" }}>
                {CATEGORIES.find(c => c.slug === activeCategory)?.label || activeCategory}
              </h1>
            </div>
            <Section title="Objavljeni članki">
              <ArticleList category={activeCategory} limit={20} />
            </Section>
          </>
        )}
      </div>
      </main>

      <footer role="contentinfo" style={{
        minHeight: "110px",
        padding: "var(--space-8) var(--space-10)",
        borderTop: "1px solid var(--border-default)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "var(--space-5)",
        color: "var(--text-muted)",
        fontSize: "var(--text-sm)",
        background: "var(--bg-muted)",
        backdropFilter: "blur(12px)",
        marginTop: "auto"
      }}>
        <span className="bl-footer-brand" style={{ color: "var(--text-primary)", font: "700 var(--text-lg) var(--font-heading)" }}>blog lab</span>
        <div style={{ display: "flex", gap: "var(--space-4)", flexWrap: "wrap" }}>
          <a href="/zasebnost" style={{ color: "inherit", textDecoration: "none", textUnderlineOffset: "3px", transition: "color var(--duration-fast)" }}>Zasebnost</a>
          <a href="/pravila" style={{ color: "inherit", textDecoration: "none", textUnderlineOffset: "3px", transition: "color var(--duration-fast)" }}>Uredniška pravila</a>
          <a href="/kontakt" style={{ color: "inherit", textDecoration: "none", textUnderlineOffset: "3px", transition: "color var(--duration-fast)" }}>Kontakt</a>
          <a href="/impressum" style={{ color: "inherit", textDecoration: "none", textUnderlineOffset: "3px", transition: "color var(--duration-fast)" }}>Impressum</a>
        </div>
        <span>© 2026 BlogLab.eu — Vse pravice pridržane</span>
      </footer>

      {/* Cookie Banner (GDPR) */}
      <CookieBanner />

      {/* Sticky CTA Bar on Article Pages */}
      {view === "article" && articleId && (
        <div className="cta-bar" role="complementary" aria-label="Article actions">
          <a href="/?view=dogodki" className="btn-clean btn-clean-secondary btn-clean" style={{ minHeight: "52px", padding: "0 var(--space-8)", fontSize: "var(--text-sm)" }}>
            📅 Prijavi se na dogodek
          </a>
          <a href="mailto:urednistvo@bloglab.eu?subject=Predlog članka - {encodeURIComponent(article?.title || '')}" className="btn-clean btn-clean-primary btn-clean" style={{ minHeight: "52px", padding: "0 var(--space-8)", fontSize: "var(--text-sm)" }}>
            ✍️ Prijavi delo
          </a>
        </div>
      )}

      {/* Contact Editor Widget */}
      <ContactEditorWidget />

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
        const data = await loadArticles();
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
      <div className="article-page" style={{
        textAlign: "center",
        padding: "var(--space-20) var(--space-5)",
        background: "var(--bg-base)"
      }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <div style={{ height: "32px", background: "var(--border-default)", borderRadius: "var(--radius-md)", width: "75%", margin: "0 auto var(--space-4)" }} />
          <div style={{ aspectRatio: "16/9", background: "var(--border-default)", borderRadius: "var(--radius-xl)", marginBottom: "var(--space-6)" }} />
          <div style={{ textAlign: "left", display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
            <div style={{ height: "24px", background: "var(--border-default)", borderRadius: "var(--radius-md)" }} />
            <div style={{ height: "24px", background: "var(--border-default)", borderRadius: "var(--radius-md)", width: "80%" }} />
            <div style={{ height: "24px", background: "var(--border-default)", borderRadius: "var(--radius-md)", width: "60%" }} />
          </div>
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="article-page" style={{
        textAlign: "center",
        padding: "var(--space-20) var(--space-5)",
        background: "var(--bg-base)"
      }}>
        <h1 style={{ font: "700 var(--text-3xl)/var(--leading-tight) var(--font-heading)", marginBottom: "var(--space-4)", color: "var(--text-primary)" }}>Članek ni najden</h1>
        <p style={{ color: "var(--text-secondary)", marginBottom: "var(--space-6)" }}>{error || "Članek z ID " + articleId + " ne obstaja."}</p>
        <button onClick={onClose} className="btn-clean btn-clean-primary" style={{ padding: "var(--space-3) var(--space-6)", borderRadius: "var(--radius-md)", fontWeight: 700, cursor: "pointer" }}>Nazaj na domov</button>
      </div>
    );
  }

  const heroImage = article.displayHeroImage;
  const hasImage = heroImage && heroImage.url;

  // Get template class for themed articles
  const templateClass = article.template ? `article-template article-template--${article.template}` : "";

  return (
    <article className={`article-page ${templateClass}`} style={{
      width: "min(var(--container-article), calc(100% - var(--space-8)))",
      margin: "0 auto",
      padding: "clamp(var(--space-12), 5vw, var(--space-20)) clamp(var(--space-6), 5vw, var(--space-14)) var(--space-20)",
      background: "var(--bg-base)",
      fontFamily: "var(--font-body)"
    }}>
      <button onClick={onClose} className="back article-back" style={{
        border: "none",
        background: "transparent",
        cursor: "pointer",
        color: "var(--accent-pink)",
        fontWeight: 700,
        padding: "var(--space-2) 0",
        marginBottom: "clamp(var(--space-10), 5vw, var(--space-16))",
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--space-2)",
        fontSize: "var(--text-sm)"
      }}>
        <svg className="icon" viewBox="0 0 24 24" style={{ width: "18px", height: "18px", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" }}><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        Nazaj na seznam
      </button>

      <header className="article-heading article-heading--premium" style={{
        maxWidth: "900px",
        margin: "0 auto var(--space-10)",
        textAlign: "left",
        position: "relative",
        overflow: "hidden",
        padding: "clamp(var(--space-10), 6vw, var(--space-16))",
        border: "1px solid var(--border-default)",
        borderRadius: "var(--radius-xl)",
        background: "var(--bg-card)",
        boxShadow: "var(--shadow-soft)"
      }}>
        <div className="article-kicker-row" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "var(--space-3)" }}>
          <span className="article-category" style={{
            display: "inline-flex",
            alignItems: "center",
            minHeight: "30px",
            padding: "0 var(--space-3)",
            borderRadius: "var(--radius-full)",
            letterSpacing: "var(--tracking-wider)",
            textTransform: "uppercase",
            fontSize: "var(--text-xs)",
            fontWeight: 850,
            color: "var(--accent-pink)",
            background: "rgba(180, 150, 195, 0.12)"
          }}>
            {article.category}
          </span>
          <span className="article-template-badge" style={{
            display: "inline-flex",
            alignItems: "center",
            minHeight: "28px",
            padding: "0 var(--space-3)",
            border: "1px solid rgba(180, 150, 195, 0.24)",
            borderRadius: "var(--radius-full)",
            color: "var(--accent-pink)",
            background: "rgba(180, 150, 195, 0.08)",
            fontSize: "var(--text-xs)",
            fontWeight: 800,
            letterSpacing: "var(--tracking-wider)",
            textTransform: "uppercase"
          }}>
            Premium
          </span>
        </div>
        <h1 style={{
          maxWidth: "18ch",
          margin: "var(--space-5) 0 var(--space-5)",
          font: "700 var(--text-5xl)/var(--leading-tight) var(--font-heading)",
          letterSpacing: "var(--tracking-tighter)",
          textWrap: "balance",
          color: "var(--text-primary)"
        }}>
          {article.title}
        </h1>
        <p style={{
          maxWidth: "66ch",
          margin: 0,
          color: "var(--text-secondary)",
          font: "400 var(--text-xl)/1.65 var(--font-heading)"
        }}>
          {article.excerpt}
        </p>
        <div className="article-byline article-byline--premium" style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "var(--space-2) var(--space-3)",
          alignItems: "center",
          marginTop: "var(--space-6)",
          paddingTop: "var(--space-5)",
          borderTop: "1px solid var(--border-subtle)",
          color: "var(--text-muted)",
          fontSize: "var(--text-sm)"
        }}>
          <span><strong style={{ color: "var(--text-primary)", fontWeight: 760 }}>{article.author}</strong></span>
          <time dateTime={article.createdAt}>{formatDate(article.createdAt)}</time>
        </div>
        <div className="article-metrics" style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          gap: "var(--space-3)",
          marginTop: "var(--space-8)",
          maxWidth: "560px"
        }}>
          <div style={{
            padding: "var(--space-4) var(--space-5)",
            border: "1px solid var(--border-default)",
            borderRadius: "var(--radius-lg)",
            background: "var(--bg-card)"
          }}>
            <strong style={{ display: "block", font: "800 var(--text-3xl)/1 var(--font-heading)", color: "var(--accent-pink)" }}>5 min</strong>
            <span style={{ display: "block", marginTop: "var(--space-2)", color: "var(--text-muted)", fontSize: "var(--text-xs)", fontWeight: 750, textTransform: "uppercase", letterSpacing: "var(--tracking-wider)" }}>Čas branja</span>
          </div>
          <div style={{
            padding: "var(--space-4) var(--space-5)",
            border: "1px solid var(--border-default)",
            borderRadius: "var(--radius-lg)",
            background: "var(--bg-card)"
          }}>
            <strong style={{ display: "block", font: "800 var(--text-3xl)/1 var(--font-heading)", color: "var(--accent-pink)" }}>1.2k</strong>
            <span style={{ display: "block", marginTop: "var(--space-2)", color: "var(--text-muted)", fontSize: "var(--text-xs)", fontWeight: 750, textTransform: "uppercase", letterSpacing: "var(--tracking-wider)" }}>Ogledi</span>
          </div>
          <div style={{
            padding: "var(--space-4) var(--space-5)",
            border: "1px solid var(--border-default)",
            borderRadius: "var(--radius-lg)",
            background: "var(--bg-card)"
          }}>
            <strong style={{ display: "block", font: "800 var(--text-3xl)/1 var(--font-heading)", color: "var(--accent-pink)" }}>12</strong>
            <span style={{ display: "block", marginTop: "var(--space-2)", color: "var(--text-muted)", fontSize: "var(--text-xs)", fontWeight: 750, textTransform: "uppercase", letterSpacing: "var(--tracking-wider)" }}>Komentarji</span>
          </div>
        </div>
      </header>

      {hasImage && (
        <figure className="article-hero" style={{
          maxWidth: "960px",
          margin: "var(--space-9) auto var(--space-12)",
          borderRadius: "var(--radius-xl)",
          overflow: "hidden",
          background: "var(--bg-muted)",
          border: "1px solid var(--border-default)",
          boxShadow: "var(--shadow-soft)"
        }}>
          <img
            src={heroImage.url}
            alt={heroImage.alt || article.title}
            style={{ display: "block", width: "100%", maxHeight: "680px", objectFit: "cover" }}
          />
          {(heroImage.caption || heroImage.sourceUrl) && (
            <figcaption style={{
              padding: "var(--space-3) var(--space-4)",
              color: "var(--text-muted)",
              fontSize: "var(--text-xs)",
              lineHeight: "var(--leading-normal)",
              background: "rgba(253, 251, 247, 0.96)"
            }}>
              {heroImage.caption}
              {heroImage.sourceUrl && (
                <a href={heroImage.sourceUrl} target="_blank" rel="noopener noreferrer" style={{
                  marginLeft: "var(--space-2)",
                  color: "var(--accent-blue)",
                  textDecoration: "underline",
                  fontSize: "var(--text-xs)"
                }}>
                  Vir slike
                </a>
              )}
            </figcaption>
          )}
        </figure>
      )}

      <div className="article-layout--premium" style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr) 300px",
        gap: "clamp(var(--space-6), 4vw, var(--space-11))",
        alignItems: "start",
        marginTop: "var(--space-16)"
      }}>
        <div className="article-main-copy" style={{
          minWidth: 0,
          padding: "clamp(var(--space-7), 4vw, var(--space-11))",
          border: "1px solid var(--border-default)",
          borderRadius: "var(--radius-xl)",
          background: "var(--bg-card)",
          boxShadow: "var(--shadow-soft)"
        }}>
          <div className="article-summary-card" style={{
            marginBottom: "var(--space-9)",
            padding: "clamp(var(--space-5), 3vw, var(--space-7))",
            borderLeft: "5px solid var(--accent-pink)",
            borderRadius: "var(--radius-xl)",
            background: "rgba(180, 150, 195, 0.08)"
          }}>
            <p style={{ margin: "var(--space-3) 0 0", color: "var(--text-primary)", fontSize: "clamp(var(--text-lg), 2vw, var(--text-xl))", lineHeight: "1.65", maxWidth: "72ch" }}>
              {article.excerpt}
            </p>
          </div>
          <div
            className="article-body prose-modern"
            style={{
              color: "var(--text-primary)",
              font: "400 var(--text-base)/1.65 var(--font-heading)",
              textRendering: "optimizeLegibility"
            }}
            dangerouslySetInnerHTML={{ __html: markdownToHtml(article.content) }}
          />
        </div>

        <aside className="article-side-panel" style={{
          position: "sticky",
          top: "96px",
          display: "grid",
          gap: "var(--space-4)",
          order: 2
        }}>
          <div className="card-clean">
            <h3 style={{ margin: "0 0 var(--space-4)", font: "700 var(--text-lg) var(--font-heading)", color: "var(--text-primary)" }}>V članku</h3>
            <ol style={{ margin: "var(--space-4) 0 0", paddingLeft: "var(--space-5)", color: "var(--text-primary)" }}>
              <li style={{ margin: "0 0 var(--space-3)", lineHeight: "var(--leading-normal)", fontSize: "var(--text-sm)" }}>Uvod in kontekst</li>
              <li style={{ margin: "0 0 var(--space-3)", lineHeight: "var(--leading-normal)", fontSize: "var(--text-sm)" }}>Glavni opis in podatki</li>
              <li style={{ margin: "0 0 var(--space-3)", lineHeight: "var(--leading-normal)", fontSize: "var(--text-sm)" }}>Praktične informacije</li>
              <li style={{ margin: "0", lineHeight: "var(--leading-normal)", fontSize: "var(--text-sm)" }}>Viri in nadaljnje branje</li>
            </ol>
          </div>
          <div className="card-clean" style={{ background: "var(--bg-muted)" }}>
            <p style={{ margin: "0 0 var(--space-3)", color: "var(--text-muted)", lineHeight: "var(--leading-relaxed)", fontSize: "var(--text-sm)" }}>
              <strong style={{ color: "var(--text-primary)" }}>Objavljeno:</strong> {formatDate(article.createdAt)}
            </p>
            <p style={{ margin: "0", color: "var(--text-muted)", lineHeight: "var(--leading-relaxed)", fontSize: "var(--text-sm)" }}>
              <strong style={{ color: "var(--text-primary)" }}>Avtor:</strong> {article.author}
            </p>
            <p style={{ margin: "var(--space-3) 0 0", color: "var(--text-muted)", lineHeight: "var(--leading-relaxed)", fontSize: "var(--text-sm)" }}>
              <strong style={{ color: "var(--text-primary)" }}>Kategorija:</strong> {article.category}
            </p>
          </div>
        </aside>
      </div>

      {article.sources && article.sources.length > 0 && (
        <section className="article-sources" style={{ maxWidth: "900px", margin: "var(--space-14) auto 0" }}>
          <div className="card-clean" style={{ maxWidth: "900px", margin: "var(--space-14) auto 0" }}>
            <div className="sources-heading" style={{ marginBottom: "var(--space-5)" }}>
              <h2 style={{
                margin: "var(--space-2) 0 var(--space-2)",
                fontSize: "clamp(var(--text-2xl), 4vw, var(--text-4xl))",
                letterSpacing: "var(--tracking-tight)",
                fontWeight: 700,
                fontFamily: "var(--font-heading)",
                color: "var(--text-primary)"
              }}>Viri</h2>
              <p style={{ margin: 0, maxWidth: "55ch", color: "var(--text-secondary)", fontSize: "var(--text-sm)", lineHeight: "var(--leading-normal)" }}>
                Vsi viri, ki so služili za pripravo tega prispevka. Preverite jih za globlje poglabljanje.
              </p>
            </div>
            <div className="sources-grid" style={{ display: "grid", gap: "var(--space-3)" }}>
              {article.sources.map((source, i) => (
                <a key={i} href={typeof source === 'string' ? source : source.url} target="_blank" rel="noopener noreferrer" className="source-row" style={{
                  display: "grid",
                  gridTemplateColumns: "38px minmax(0, 1fr) 28px",
                  alignItems: "center",
                  gap: "var(--space-3)",
                  minHeight: "70px",
                  padding: "var(--space-3) var(--space-4)",
                  border: "1px solid var(--border-default)",
                  borderRadius: "var(--radius-lg)",
                  background: "var(--bg-card)",
                  color: "var(--text-primary)",
                  textDecoration: "none",
                  boxShadow: "var(--shadow-soft)",
                  transition: "all var(--duration-fast)"
                }}>
                  <span className="source-index" style={{
                    display: "grid",
                    placeItems: "center",
                    width: "34px",
                    height: "34px",
                    borderRadius: "11px",
                    background: "rgba(180, 150, 195, 0.16)",
                    color: "var(--accent-pink)",
                    fontSize: "var(--text-xs)",
                    fontWeight: 850,
                    letterSpacing: "var(--tracking-wide)"
                  }}>{i + 1}</span>
                  <div className="source-copy" style={{ minWidth: 0, display: "grid", gap: "var(--space-1)" }}>
                    <strong style={{ color: "var(--text-primary)", fontSize: "var(--text-sm)", lineHeight: "var(--leading-snug)", fontWeight: 680, overflowWrap: "anywhere" }}>
                      {typeof source === 'string' ? source : source.label}
                    </strong>
                    <small style={{ color: "var(--text-muted)", fontSize: "var(--text-xs)", letterSpacing: "var(--tracking-normal)" }}>
                      {typeof source === 'string' ? new URL(source).hostname : (source.url ? new URL(source.url).hostname : "Vir")}
                    </small>
                  </div>
                  <span className="source-arrow" style={{
                    display: "grid",
                    placeItems: "center",
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    color: "var(--accent-pink)",
                    background: "rgba(180, 150, 195, 0.12)",
                    transition: "transform var(--duration-fast), background var(--duration-fast)"
                  }}>
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <footer className="article-end" style={{
        maxWidth: "900px",
        margin: "var(--space-14) auto 0",
        paddingTop: "var(--space-6)",
        borderTop: "1px solid var(--border-default)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "var(--text-muted)",
        fontSize: "var(--text-sm)"
      }}>
        <span>Objavljeno: {formatDate(article.createdAt)}</span>
        <button onClick={onClose} className="btn-clean btn-clean-secondary" style={{ padding: "var(--space-2) var(--space-4)", borderRadius: "var(--radius-md)", fontWeight: 700, cursor: "pointer" }}>Nazaj na seznam</button>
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
    .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" style="color: var(--accent-blue); text-decoration: underline; text-underline-offset: 3px;">$1</a>')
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

// Cookie Banner Component (GDPR)
function CookieBanner() {
  const [show, setShow] = useState(false);
  const [consent, setConsent] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('cookie-consent');
    if (!saved) {
      setShow(true);
    } else {
      setConsent(saved);
    }
  }, []);

  const handleAccept = (type) => {
    localStorage.setItem('cookie-consent', type);
    setConsent(type);
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="cookie-banner" role="dialog" aria-label="Cookie consent" aria-describedby="cookie-desc">
      <div className="cookie-banner__content">
        <p id="cookie-desc" className="cookie-banner__text">
          Uporabljamo piškotke za izboljšanje vašega doživljanja, analitiko in personalizacijo vsebin.
          Z klikom na "Sprejmi vse" se strinjate z uporabo vseh piškotkov.
          <a href="/zasebnost" className="cookie-banner__link">Preberite več</a>
        </p>
        <div className="cookie-banner__actions">
          <button
            className="cookie-banner__btn cookie-banner__btn--reject"
            onClick={() => handleAccept('reject')}
            aria-label="Zavrni vse piškotke"
          >
            Zavrni
          </button>
          <button
            className="cookie-banner__btn cookie-banner__btn--settings"
            onClick={() => handleAccept('settings')}
            aria-label="Nastavitve piškotkov"
          >
            Nastavitve
          </button>
          <button
            className="cookie-banner__btn cookie-banner__btn--accept"
            onClick={() => handleAccept('accept')}
            aria-label="Sprejmi vse piškotke"
          >
            Sprejmi vse
          </button>
        </div>
      </div>
    </div>
  );
}

// Contact Editor Widget
function ContactEditorWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="contact-editor-widget" role="region" aria-label="Contact editor">
      <button
        className="contact-editor-widget__trigger"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="contact-editor-panel"
        aria-label={open ? "Zapri kontakt urejavo" : "Odpri kontakt urejavo"}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
        {open ? "Zapri" : "Kontaktiraj urejavo"}
      </button>
      <div id="contact-editor-panel" className={`contact-editor-widget__panel ${open ? 'open' : ''}`} role="dialog" aria-label="Kontaktiraj urejavo">
        <button className="contact-editor-widget__close" onClick={() => setOpen(false)} aria-label="Zapri">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
        <h3 className="contact-editor-widget__title">Kontaktiraj urejavo</h3>
        <p className="contact-editor-widget__description">
          Imate vprašanje, predlog ali želite objaviti prispevek? Urejništvo vam odgovori v 24 urah.
        </p>
        <div className="contact-editor-widget__actions">
          <a
            href="mailto:urednistvo@bloglab.eu"
            className="contact-editor-widget__action"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg className="contact-editor-widget__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            <span>E-pošta: urednistvo@bloglab.eu</span>
          </a>
          <a
            href="tel:+38612345678"
            className="contact-editor-widget__action"
          >
            <svg className="contact-editor-widget__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            <span>Telefon: +386 1 234 56 78</span>
          </a>
          <a
            href="/kontakt"
            className="contact-editor-widget__action"
          >
            <svg className="contact-editor-widget__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <span>Obrazec za kontakt</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default App;