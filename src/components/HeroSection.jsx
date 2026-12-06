"use client";

import { useState, useEffect } from "react";

export default function HeroSection({
  title = "Tvoj dan. <em>Tvoje zgodbe.</em>",
  subtitle = "Od svežih novic do koncertov in izletov. Manj šuma, več zanimivih zgodb — na enem mestu.",
  primaryCTA = { label: "Preberi najnovejše", href: "/?view=aktualno" },
  secondaryCTA = { label: "Kaj se dogaja?", href: "/?view=dogodki" },
  showScrollIndicator = true,
}) {
  const [theme, setTheme] = useState('auto');

  useEffect(() => {
    const saved = localStorage.getItem('theme') || 'auto';
    setTheme(saved);
    applyTheme(saved);
  }, []);

  const applyTheme = (t) => {
    const root = document.documentElement;
    if (t === 'dark') root.classList.add('dark');
    else if (t === 'light') root.classList.remove('dark');
    else {
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  };

  const handleThemeChange = (t) => {
    setTheme(t);
    localStorage.setItem('theme', t);
    applyTheme(t);
  };

  return (
    <>
      {/* Banner wrapper - Fuwari-inspired overlap */}
      <div className="banner-wrapper" aria-hidden="true" />

      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-gradient" aria-hidden="true" />
        <div className="grid-pattern" aria-hidden="true" />

        <div className="hero-content">
          <div className="eyebrow-badge">
            <span className="eyebrow-dot" />
            <span className="eyebrow-text">Blog Lab — Urejeni vsebini</span>
          </div>

          <h1 id="hero-title" className="hero-title" dangerouslySetInnerHTML={{ __html: title }} />

          <p className="hero-subtitle">{subtitle}</p>

          <div className="hero-actions">
            <a href={primaryCTA.href} className="btn btn-primary">
              {primaryCTA.label}
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
            <a href={secondaryCTA.href} className="btn btn-secondary">
              {secondaryCTA.label}
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 7v10M12 7v10M16 7v10"/></svg>
            </a>
          </div>
        </div>

        {showScrollIndicator && (
          <div className="scroll-indicator" aria-hidden="true">
            <span>Scroll to Explore</span>
            <div className="scroll-line" />
          </div>
        )}
      </section>
    </>
  );
}