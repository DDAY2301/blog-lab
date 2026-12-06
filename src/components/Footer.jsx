"use client";

import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    editorial: [
      { href: "/zasebnost", label: "Zasebnost" },
      { href: "/pravila", label: "Uredniška pravila" },
      { href: "/kontakt", label: "Kontakt" },
      { href: "/impressum", label: "Impressum" },
    ],
    categories: [
      { href: "/?view=aktualno", label: "Aktualno" },
      { href: "/?view=kultura", label: "Kultura" },
      { href: "/?view=zabava", label: "Zabava" },
      { href: "/?view=sport", label: "Šport" },
      { href: "/?view=weekend", label: "Weekend" },
      { href: "/?view=dogodki", label: "Koledar" },
    ],
    social: [
      { href: "https://facebook.com", label: "Facebook", icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
      )},
      { href: "https://instagram.com", label: "Instagram", icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
      )},
      { href: "https://twitter.com", label: "Twitter", icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
      )},
      { href: "https://linkedin.com", label: "LinkedIn", icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
      )},
    ],
  };

  return (
    <footer className="footer bg-brand-paperWarm dark:bg-brand-ink border-t border-brand-border dark:border-brand-borderDark" role="contentinfo">
      <div className="container py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6" aria-label="Blog Lab - Home">
              <span className="font-display font-semibold text-xl text-brand-charcoal dark:text-brand-paper">Blog</span>
              <span className="font-display font-semibold text-xl text-brand-accent">Lab</span>
            </Link>
            <p className="text-sm text-brand-muted dark:text-brand-mutedLight leading-relaxed mb-6">
              Curated journalism from Ljubljana and Slovenia. Culture, nature, urban life — written with care.
            </p>
            <div className="flex gap-4" role="list" aria-label="Social links">
              {footerLinks.social.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-brand-muted hover:text-brand-accent dark:hover:text-brand-accentLight transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Editorial links */}
          <nav aria-label="Editorial links">
            <h4 className="font-semibold text-brand-charcoal dark:text-brand-paper mb-4">Editorial</h4>
            <ul className="space-y-2">
              {footerLinks.editorial.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-brand-muted hover:text-brand-accent dark:hover:text-brand-accentLight transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Categories */}
          <nav aria-label="Categories">
            <h4 className="font-semibold text-brand-charcoal dark:text-brand-paper mb-4">Kategorije</h4>
            <ul className="space-y-2">
              {footerLinks.categories.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-brand-muted hover:text-brand-accent dark:hover:text-brand-accentLight transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Newsletter/Contact */}
          <div>
            <h4 className="font-semibold text-brand-charcoal dark:text-brand-paper mb-4">Ostajte v stiku</h4>
            <p className="text-sm text-brand-muted dark:text-brand-mutedLight mb-4">
              Get the best stories delivered to your inbox.
            </p>
            <form className="space-y-2" action="/newsletter" method="POST">
              <label htmlFor="email" className="sr-only">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Your email"
                className="w-full px-4 py-2 rounded-lg bg-brand-paper dark:bg-brand-charcoalLight border border-brand-border dark:border-brand-borderDark text-brand-charcoal dark:text-brand-paper placeholder-brand-mutedLight focus:outline-none focus:ring-2 focus:ring-brand-accent"
              />
              <button type="submit" className="btn btn-primary w-full py-2 text-sm">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-brand-border dark:border-brand-borderDark flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-brand-mutedLight">
            © {currentYear} BlogLab.eu — Vse pravice pridržane.
          </p>
          <p className="text-xs text-brand-mutedLight">
            Made with care in Ljubljana
          </p>
        </div>
      </div>
    </footer>
  );
}