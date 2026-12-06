"use client";

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const CATEGORIES = [
  { slug: "aktualno", label: "Aktualno" },
  { slug: "kultura", label: "Kultura" },
  { slug: "zabava", label: "Zabava" },
  { slug: "sport", label: "Šport" },
  { slug: "weekend", label: "Weekend" },
  { slug: "dogodki", label: "Koledar" },
];

export default function Header({ activeCategory = "all", onCategoryChange }) {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'system';
    }
    return 'system';
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const applyTheme = (t) => {
      if (t === 'dark') root.classList.add('dark');
      else if (t === 'light') root.classList.remove('dark');
      else {
        if (window.matchMedia('(prefers-color-scheme: dark)').matches) root.classList.add('dark');
        else root.classList.remove('dark');
      }
    };
    applyTheme(theme);
    localStorage.setItem('theme', theme);

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => { if (theme === 'system') applyTheme('system'); };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleThemeChange = (t) => { setTheme(t); localStorage.setItem('theme', t); };

  const themes = [
    { value: 'light', label: 'Light', icon: '☀️' },
    { value: 'dark', label: 'Dark', icon: '🌙' },
    { value: 'system', label: 'System', icon: '💻' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-normal ${
      scrolled ? 'bg-brand-paperWarm/90 dark:bg-brand-ink/90 backdrop-blur-md shadow-soft' : 'bg-transparent'
    }`}>
      <div className="container header-inner">
        {/* Logo */}
        <Link href="/" className="header-logo flex items-center gap-2" aria-label="Blog Lab - Home">
          <span className="font-display font-semibold text-xl text-brand-charcoal dark:text-brand-paper">Blog</span>
          <span className="font-display font-semibold text-xl text-brand-accent">Lab</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 header-nav" aria-label="Main navigation">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/?view=${cat.slug}`}
              className={`header-nav-link relative py-2 text-sm font-medium transition-colors ${
                activeCategory === cat.slug
                  ? 'text-brand-charcoal dark:text-brand-paper'
                  : 'text-brand-muted dark:text-brand-mutedLight hover:text-brand-charcoal dark:hover:text-brand-paper'
              }`}
              aria-current={activeCategory === cat.slug ? 'page' : undefined}
              onClick={(e) => { e.preventDefault(); onCategoryChange(cat.slug); }}
            >
              {cat.label}
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-accent origin-center scale-x-0 transition-transform duration-normal ${
                activeCategory === cat.slug ? 'scale-x-100' : 'hover:scale-x-100'
              }" />
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-3 header-actions">
          {/* Theme Toggle */}
          <div className="theme-toggle flex items-center gap-1" role="group" aria-label="Theme selection">
            {themes.map((t) => (
              <button
                key={t.value}
                className={`theme-btn px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-fast ${
                  theme === t.value
                    ? 'bg-brand-accent text-brand-charcoal shadow-soft'
                    : 'bg-transparent text-brand-muted hover:text-brand-charcoal dark:hover:text-brand-paper hover:bg-brand-muted dark:hover:bg-brand-mutedDark'
                }`}
                onClick={() => handleThemeChange(t.value)}
                aria-pressed={theme === t.value}
                aria-label={t.label}
              >
                <span className="flex items-center gap-1">{t.icon} <span className="hidden sm:inline">{t.label}</span></span>
              </button>
            ))}
          </div>

          {/* Login/Profile */}
          <a
            href="https://blog-lab.dan-grmusa.workers.dev/"
            className="btn btn-primary px-4 py-2 text-sm font-semibold"
            target="_blank"
            rel="noopener noreferrer"
          >
            Prijava
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="lg:hidden flex items-center gap-2 mobile-controls">
          <div className="theme-toggle flex items-center gap-1" role="group" aria-label="Theme selection">
            {themes.map((t) => (
              <button
                key={t.value}
                className={`theme-btn px-2 py-1.5 rounded-full transition-all duration-fast ${
                  theme === t.value
                    ? 'bg-brand-accent text-brand-charcoal'
                    : 'bg-transparent text-brand-muted hover:text-brand-charcoal dark:hover:text-brand-paper'
                }`}
                onClick={() => handleThemeChange(t.value)}
                aria-pressed={theme === t.value}
                aria-label={t.label}
              >
                <span>{t.icon}</span>
              </button>
            ))}
          </div>

          <button
            className="mobile-menu-toggle p-2 rounded-lg bg-transparent text-brand-muted hover:text-brand-charcoal dark:hover:text-brand-paper hover:bg-brand-muted dark:hover:bg-brand-mutedDark transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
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

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div id="mobile-menu" className="lg:hidden fixed inset-0 top-16 left-0 right-0 bottom-0 z-50 bg-brand-paperWarm dark:bg-brand-ink animate-slide-down overflow-y-auto">
          <nav className="container py-6 mobile-nav">
            <div className="mb-6 flex items-center gap-2 theme-toggle" role="group" aria-label="Theme selection">
              {themes.map((t) => (
                <button
                  key={t.value}
                  className={`theme-btn px-3 py-2 rounded-full text-sm font-medium w-full justify-start transition-all duration-fast ${
                    theme === t.value
                      ? 'bg-brand-accent text-brand-charcoal'
                      : 'bg-brand-muted dark:bg-brand-mutedDark text-brand-muted hover:text-brand-charcoal dark:hover:text-brand-paper'
                  }`}
                  onClick={() => { handleThemeChange(t.value); setMobileMenuOpen(false); }}
                  aria-pressed={theme === t.value}
                  aria-label={t.label}
                >
                  <span className="flex items-center gap-2">{t.icon} <span>{t.label}</span></span>
                </button>
              ))}
            </div>
            <ul className="space-y-1" role="navigation" aria-label="Mobile navigation">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <button
                    className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-all duration-fast ${
                      activeCategory === cat.slug
                        ? 'bg-brand-accent/10 text-brand-accent font-semibold'
                        : 'text-brand-muted hover:text-brand-charcoal dark:hover:text-brand-paper hover:bg-brand-muted dark:hover:bg-brand-mutedDark'
                    }`}
                    onClick={() => { onCategoryChange(cat.slug); setMobileMenuOpen(false); }}
                    aria-current={activeCategory === cat.slug ? 'page' : undefined}
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-8 pt-6 border-t border-brand-border dark:border-brand-borderDark">
              <a
                href="https://blog-lab.dan-grmusa.workers.dev/"
                className="btn btn-primary w-full py-3 text-center"
                target="_blank"
                rel="noopener noreferrer"
              >
                Prijava v terminal
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}