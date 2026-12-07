"use client";

import { useState, useCallback } from "react";
import { Link } from "react-router-dom";

const games = [
  {
    slug: "predjama",
    title: "Predjama: Erazmova trdnjava",
    description: "Pikselna pustolovščina pod Predjamskim gradom: zgodba gradu, vas, lov in podigre.",
    thumb: "/igre/predjama/assets/cs_ozadje.webp",
    entry: "/igre/predjama/index.html",
    tags: ["pustolovščina", "piksel", "enorog"],
  },
  {
    slug: "varuhi",
    title: "Varuhi podzemlja",
    description: "Zaplavaj kot človeška ribica skozi jamsko areno. Zbiraj hrano, rasti in se izogibaj kapnikom.",
    thumb: "/igre/varuhi/assets/arena-concept.png",
    entry: "/igre/varuhi/index.html",
    tags: ["akcija", "proceduralno", "ribe"],
  },
  {
    slug: "zmajev",
    title: "Zmajev vzpon — Ljubljana",
    description: "Deset stopenj vzpona na Ljubljanski grad in raziskovanje mesta z majhnim zmajem.",
    thumb: "/igre/zmajev/assets/menu/ljubljana-ascent.webp",
    entry: "/igre/zmajev/index.html",
    tags: ["platformer", "Phaser", "Ljubljana"],
  },
];

export default function GamesPage() {
  const [openGame, setOpenGame] = useState(null);
  const [loadError, setLoadError] = useState(null);

  const open = useCallback((game) => {
    setLoadError(null);
    setOpenGame(game);
  }, []);

  const close = useCallback(() => {
    setOpenGame(null);
  }, []);

  if (openGame) {
    return (
      <div className="game-iframe-overlay" role="dialog" aria-modal="true" aria-labelledby="game-title">
        <div className="game-iframe-wrapper">
          <header className="game-iframe-header">
            <h2 id="game-title">{openGame.title}</h2>
            <button
              className="game-iframe-close"
              onClick={close}
              aria-label="Zapri igro in vrni se v katalog"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </header>
          <div className="game-iframe-container">
            {loadError && (
              <div className="game-iframe-error" role="alert">
                <p>Nalaganje igre ni uspelo.</p>
                <button onClick={close}>Vrni se v katalog</button>
                <a href={openGame.entry} target="_blank" rel="noopener noreferrer">
                  Odpri igro v novem zavihku
                </a>
              </div>
            )}
            <iframe
              className="game-iframe"
              src={openGame.entry}
              title={openGame.title}
              allow="fullscreen; accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              sandbox="allow-scripts allow-forms allow-pointer-lock allow-same-origin"
              onLoad={() => setLoadError(null)}
              onError={() => setLoadError(true)}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="container py-12 games-page">
      <header className="games-header mb-12">
        <h1 className="text-h1 font-display font-semibold text-brand-charcoal dark:text-brand-paper mb-4">
          Igre
        </h1>
        <p className="text-brand-muted text-lg max-w-2xl">
          Igraj spletne izvoze neposredno v brskalniku. Vse igre so odprtokodne in brezplačne.
        </p>
      </header>

      <div className="games-grid" role="list" aria-label="Katalog iger">
        {games.map((game) => (
          <article key={game.slug} className="game-card" role="listitem">
            <div className="game-card-media">
              <img
                src={game.thumb}
                alt=""
                loading="lazy"
                className="game-card-thumb"
              />
            </div>
            <div className="game-card-content">
              <h2 className="game-card-title">{game.title}</h2>
              <p className="game-card-desc">{game.description}</p>
              <div className="game-card-tags" aria-label="Oznake">
                {game.tags.map((tag) => (
                  <span key={tag} className="game-tag">{tag}</span>
                ))}
              </div>
              <button
                className="game-card-btn"
                onClick={() => open(game)}
                aria-label={`Igraj ${game.title}`}
              >
                Igraj
              </button>
            </div>
          </article>
        ))}
      </div>

      <style jsx>{`
        .games-header {
        }
        .games-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 24px;
        }
        .game-card {
          background: var(--brand-paperWarm);
          border: 1px solid var(--brand-border);
          border-radius: 16px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        }
        .game-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 32px rgba(0,0,0,0.12);
          border-color: var(--brand-accent);
        }
        .dark .game-card {
          background: var(--brand-ink);
          border-color: var(--brand-borderDark);
        }
        .dark .game-card:hover {
          box-shadow: 0 12px 32px rgba(0,0,0,0.3);
          border-color: var(--brand-accent);
        }
        .game-card-media {
          aspect-ratio: 16 / 9;
          overflow: hidden;
          background: var(--brand-muted);
        }
        .game-card-thumb {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }
        .game-card:hover .game-card-thumb {
          transform: scale(1.05);
        }
        .game-card-content {
          padding: 20px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .game-card-title {
          font-family: var(--font-display);
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--brand-charcoal);
          margin: 0 0 8px;
        }
        .dark .game-card-title {
          color: var(--brand-paper);
        }
        .game-card-desc {
          color: var(--brand-muted);
          font-size: 0.875rem;
          line-height: 1.5;
          margin: 0 0 12px;
          flex: 1;
        }
        .game-card-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 16px;
        }
        .game-tag {
          font-size: 0.7rem;
          font-weight: 500;
          padding: 3px 8px;
          border-radius: 9999px;
          background: var(--brand-muted);
          color: var(--brand-charcoal);
        }
        .dark .game-tag {
          background: var(--brand-mutedDark);
          color: var(--brand-paper);
        }
        .game-card-btn {
          width: 100%;
          padding: 12px;
          background: var(--brand-accent);
          color: var(--brand-charcoal);
          font-weight: 600;
          font-size: 0.9375rem;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.15s ease, transform 0.1s ease;
        }
        .game-card-btn:hover {
          background: var(--brand-accentHover);
        }
        .game-card-btn:active {
          transform: scale(0.98);
        }

        /* Iframe overlay */
        .game-iframe-overlay {
          position: fixed;
          inset: 0;
          z-index: 100;
          background: rgba(0,0,0,0.85);
          backdrop-filter: blur(4px);
          display: grid;
          grid-template-rows: auto 1fr;
          height: 100vh;
          height: 100dvh;
          animation: fadeIn 0.2s ease;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .game-iframe-wrapper {
          display: grid;
          grid-template-rows: auto 1fr;
          min-height: 0;
          background: #000;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 24px 48px rgba(0,0,0,0.4);
        }
        .game-iframe-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 16px;
          background: var(--brand-ink);
          border-bottom: 1px solid var(--brand-borderDark);
          flex-shrink: 0;
        }
        .game-iframe-header h2 {
          margin: 0;
          font-size: 1rem;
          font-weight: 600;
          color: var(--brand-paper);
        }
        .game-iframe-close {
          background: transparent;
          border: none;
          color: var(--brand-mutedLight);
          cursor: pointer;
          padding: 8px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 0.15s ease, background 0.15s ease;
          flex-shrink: 0;
        }
        .game-iframe-close:hover {
          color: var(--brand-paper);
          background: var(--brand-mutedDark);
        }
        .game-iframe-container {
          min-height: 0;
          min-width: 0;
          display: grid;
          grid-template-rows: 1fr;
        }
        .game-iframe {
          width: 100%;
          height: 100%;
          border: none;
          background: #000;
          display: block;
        }
        .game-iframe-error {
          inset: 0;
          background: rgba(0,0,0,0.95);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 16px;
          padding: 24px;
          text-align: center;
          color: var(--brand-paper);
        }
        .game-iframe-error button,
        .game-iframe-error a {
          padding: 10px 20px;
          border-radius: 8px;
          font-weight: 600;
          text-decoration: none;
          transition: background 0.15s ease;
        }
        .game-iframe-error button {
          background: var(--brand-accent);
          color: var(--brand-charcoal);
          border: none;
          cursor: pointer;
        }
        .game-iframe-error button:hover {
          background: var(--brand-accentHover);
        }
        .game-iframe-error a {
          background: transparent;
          color: var(--brand-accent);
          border: 2px solid var(--brand-accent);
        }
        .game-iframe-error a:hover {
          background: var(--brand-accent);
          color: var(--brand-charcoal);
        }

        @media (max-width: 640px) {
          .game-iframe-wrapper {
            border-radius: 0;
            max-width: none;
          }
          .game-iframe-header {
            border-radius: 0;
            padding: 10px 12px;
          }
          .game-iframe-header h2 {
            font-size: 0.875rem;
          }
        }

        @media (orientation: landscape) and (max-height: 500px) {
          .game-iframe-header {
            padding: 8px 12px;
          }
          .game-iframe-header h2 {
            font-size: 0.875rem;
          }
        }
      `}</style>
    </section>
  );
}