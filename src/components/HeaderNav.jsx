"use client";

import { useState, useEffect } from "react";

const CATEGORIES = [
  { slug: "aktualno", label: "Aktualno", icon: "📰" },
  { slug: "kultura", label: "Kultura", icon: "🏛️" },
  { slug: "zabava", label: "Zabava", icon: "🎭" },
  { slug: "sport", label: "Šport", icon: "⚽" },
  { slug: "weekend", label: "Weekend", icon: "🍷" },
  { slug: "dogodki", label: "Koledar", icon: "🎪" },
];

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
        >
          <span>{t.icon}</span>
          <span>{t.label}</span>
        </button>
      ))}
    </div>
  );
}

export default function HeaderNav({
  activeCategory = "all",
  onCategoryChange,
  onHomeClick,
  showThemeToggle = true,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="navbar-clean" role="banner">
      <div className="container navbar-inner">
        <button
          className="navbar-brand"
          onClick={onHomeClick}
          aria-label="Blog Lab — domov"
        >
          blog <span>lab</span>
        </button>

        <nav className="navbar-nav desktop-nav" aria-label="Glavna navigacija">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              className={`nav-link ${activeCategory === cat.slug ? "active" : ""}`}
              onClick={() => onCategoryChange(cat.slug)}
              aria-pressed={activeCategory === cat.slug}
            >
              {cat.label}
            </button>
          ))}
          {showThemeToggle && <ThemeToggle />}
        </nav>

        <div className="mobile-nav-controls">
          <select
            value={activeCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="mobile-category-select"
            aria-label="Izberi kategorijo"
          >
            <option value="all">Vse kategorije</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.slug} value={cat.slug}>{cat.label}</option>
            ))}
          </select>

          {showThemeToggle && <ThemeToggle />}

          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? "Zapri meni" : "Odpri meni"}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {mobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </>
              ) : (
                <path d="M3 12h18M3 6h18M3 18h18"></path>
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <div id="mobile-menu" className="mobile-menu-panel">
            <nav className="mobile-nav">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.slug}
                  className={`mobile-nav-link ${activeCategory === cat.slug ? "active" : ""}`}
                  onClick={() => {
                    onCategoryChange(cat.slug);
                    setMobileMenuOpen(false);
                  }}
                  aria-pressed={activeCategory === cat.slug}
                >
                  {cat.icon} {cat.label}
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}