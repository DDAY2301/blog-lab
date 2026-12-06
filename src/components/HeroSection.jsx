"use client";

import { Link } from "react-router-dom";

export default function HeroSection({
  title = "Discover stories that matter",
  subtitle = "Curated journalism from Ljubljana and beyond. Culture, nature, urban life — written with care.",
  primaryCTA = { label: "Read latest", href: "/?view=aktualno" },
  secondaryCTA = { label: "Explore categories", href: "/?view=kultura" },
}) {
  return (
    <section className="hero-section relative min-h-[70vh] lg:min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-hero-gradient dark:bg-hero-gradient-dark" aria-hidden="true" />

      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5" aria-hidden="true" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23C9A86C' fillOpacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }} />

      <div className="relative z-10 container py-16 lg:py-24">
        <div className="max-w-4xl mx-auto text-center animate-slide-up stagger-1">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-accent/10 border border-brand-accent/20 text-brand-accent text-xs font-semibold tracking-widest uppercase mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-accent" />
            Blog Lab — Curated journalism
          </div>

          {/* Title */}
          <h1 className="text-display font-display font-bold text-brand-charcoal dark:text-brand-paper mb-6 leading-tight tracking-tight">
            {title}
          </h1>

          {/* Subtitle */}
          <p className="text-lead text-brand-muted dark:text-brand-mutedLight max-w-2xl mx-auto mb-10 leading-relaxed">
            {subtitle}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up stagger-2">
            <Link
              href={primaryCTA.href}
              className="btn btn-primary px-8 py-3 text-base font-semibold w-full sm:w-auto"
            >
              {primaryCTA.label}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2 inline-block">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link
              href={secondaryCTA.href}
              className="btn btn-secondary px-8 py-3 text-base font-semibold w-full sm:w-auto"
            >
              {secondaryCTA.label}
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-slide-up stagger-3" aria-hidden="true">
          <div className="flex flex-col items-center gap-2 text-brand-muted/60 text-xs tracking-widest uppercase">
            <span>Scroll to explore</span>
            <div className="w-px h-12 bg-gradient-to-b from-transparent via-brand-accent to-transparent animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}