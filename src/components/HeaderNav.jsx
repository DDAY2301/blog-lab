"use client";

import { useState, useEffect } from "react";

const CATEGORIES = [
  { slug: "aktualno", label: "Aktualno" },
  { slug: "kultura", label: "Kultura" },
  { slug: "zabava", label: "Zabava" },
  { slug: "sport", label: "Šport" },
  { slug: "weekend", label: "Weekend" },
  { slug: "dogodki", label: "Koledar" },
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

function LoginButton({ onClick }) {
  return (
    <button
      className="header-login-btn"
      onClick={onClick}
      aria-label="Prijava v terminal"
    >
      Prijava
    </button>
  );
}

function ProfileIcon() {
  return (
    <button
      className="header-profile-btn"
      aria-label="Uporabniški profil"
      aria-expanded="false"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
      </svg>
    </button>
  );
}

export default function HeaderNav({
  activeCategory = "all",
  onCategoryChange,
  onHomeClick,
  onLoginClick,
  showThemeToggle = true,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="nordpass-header" role="banner">
      <div className="container header-inner">
        {/* Logo - Left */}
        <button
          className="header-logo"
          onClick={onHomeClick}
          aria-label="Blog Lab — domov"
        >
          blog <span>lab</span>
        </button>

        {/* Navigation - Center */}
        <nav className="header-nav" aria-label="Glavna navigacija">
          {CATEGORIES.map((cat) => (
            <a
              key={cat.slug}
              href={`/?view=${cat.slug}`}
              className={`header-nav-link ${activeCategory === cat.slug ? "active" : ""}`}
              aria-current={activeCategory === cat.slug ? "page" : undefined}
              onClick={(e) => {
                e.preventDefault();
                onCategoryChange(cat.slug);
              }}
            >
              {cat.label}
            </a>
          ))}
        </nav>

        {/* Actions - Right */}
        <div className="header-actions">
          {showThemeToggle && <ThemeToggle />}
          <LoginButton onClick={onLoginClick} />
          <ProfileIcon />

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
      </div>

      {mobileMenuOpen && (
        <div id="mobile-menu" className="mobile-menu-panel">
          <nav className="mobile-nav">
            {CATEGORIES.map((cat) => (
              <a
                key={cat.slug}
                href={`/?view=${cat.slug}`}
                className={`mobile-nav-link ${activeCategory === cat.slug ? "active" : ""}`}
                onClick={(e) => {
                  e.preventDefault();
                  onCategoryChange(cat.slug);
                  setMobileMenuOpen(false);
                }}
                aria-current={activeCategory === cat.slug ? "page" : undefined}
              >
                {cat.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}