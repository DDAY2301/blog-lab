"use client";

import { useState, useEffect } from "react";

export default function FooterSection({
  brandName = "blog lab",
  copyright = "© 2026 BlogLab.eu — Vse pravice pridržane",
  links = [
    { href: "/zasebnost", label: "Zasebnost" },
    { href: "/pravila", label: "Uredniška pravila" },
    { href: "/kontakt", label: "Kontakt" },
    { href: "/impressum", label: "Impressum" },
  ],
  socialLinks = [
    { href: "https://facebook.com/bloglab", label: "Facebook", icon: "📘" },
    { href: "https://instagram.com/bloglab", label: "Instagram", icon: "📷" },
    { href: "https://twitter.com/bloglab", label: "Twitter", icon: "🐦" },
    { href: "https://linkedin.com/company/bloglab", label: "LinkedIn", icon: "💼" },
  ],
  showCookieBanner = true,
}) {
  const [cookieConsent, setCookieConsent] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('cookie-consent');
    if (saved) setCookieConsent(saved);
  }, []);

  const handleCookieAccept = (type) => {
    localStorage.setItem('cookie-consent', type);
    setCookieConsent(type);
  };

  return (
    <>
      <footer role="contentinfo" className="footer-section">
        <div className="container footer-inner">
          <div className="footer-main">
            <div className="footer-brand">
              <span className="footer-logo">{brandName}</span>
              <p className="footer-tagline">Urejeni vsebini za Ljubljana in Slovenijo.</p>
            </div>

            <nav className="footer-links" aria-label="Spletno mesto povezave">
              {links.map((link) => (
                <a key={link.href} href={link.href} className="footer-link">
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="footer-social" aria-label="Družabna omrežja">
              {socialLinks.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  className="footer-social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-copyright">{copyright}</p>
            <p className="footer-made">
              Made with <span role="img" aria-label="ljubezen">❤️</span> in Ljubljana
            </p>
          </div>
        </div>
      </footer>

      {/* Cookie Banner (GDPR) */}
      {showCookieBanner && !cookieConsent && (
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
                onClick={() => handleCookieAccept('reject')}
                aria-label="Zavrni vse piškotke"
              >
                Zavrni
              </button>
              <button
                className="cookie-banner__btn cookie-banner__btn--settings"
                onClick={() => handleCookieAccept('settings')}
                aria-label="Nastavitve piškotkov"
              >
                Nastavitve
              </button>
              <button
                className="cookie-banner__btn cookie-banner__btn--accept"
                onClick={() => handleCookieAccept('accept')}
                aria-label="Sprejmi vse piškotke"
              >
                Sprejmi vse
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}