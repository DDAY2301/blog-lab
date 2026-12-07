"use client";

import { useState, useCallback } from "react";
import "./GamesPage.css";
import { useLocale } from "@/i18n/Locale";

const games = [
  {
    slug: "predjama",
    title: "Predjama: Erazmova trdnjava",
    titleEn: "Predjama: Erasmus’s Fortress",
    descriptionEn: "A pixel adventure beneath Predjama Castle, with village life, hunting and minigames.",
    description: "Pikselna pustolovščina pod Predjamskim gradom: zgodba gradu, vas, lov in podigre.",
    thumb: "/igre/predjama/assets/cs_ozadje.webp",
    entry: "/igre/predjama/index.html",
    tags: ["pustolovščina", "piksel", "enorog"],
  },
  {
    slug: "varuhi",
    title: "Varuhi podzemlja",
    titleEn: "Guardians of the Underground",
    descriptionEn: "Swim through a cave as an olm. Collect food, grow and dodge stalactites.",
    description: "Zaplavaj kot človeška ribica skozi jamsko areno. Zbiraj hrano, rasti in se izogibaj kapnikom.",
    thumb: "/igre/varuhi/assets/arena-concept.png",
    entry: "/igre/varuhi/index.html",
    tags: ["akcija", "proceduralno", "ribe"],
  },
  {
    slug: "zmajev",
    title: "Zmajev vzpon — Ljubljana",
    titleEn: "Dragon’s Ascent — Ljubljana",
    descriptionEn: "Guide a small dragon through ten levels on the way to Ljubljana Castle.",
    description: "Deset stopenj vzpona na Ljubljanski grad in raziskovanje mesta z majhnim zmajem.",
    thumb: "/igre/zmajev/assets/menu/ljubljana-ascent.webp",
    entry: "/igre/zmajev/index.html",
    tags: ["platformer", "Phaser", "Ljubljana"],
  },
];

const tagLabels = { "pustolovščina": "adventure", piksel: "pixel art", enorog: "unicorn", akcija: "action", proceduralno: "procedural", ribe: "fish" };

export default function GamesPage() {
  const { tr } = useLocale();
  const titleOf = game => tr(game.title, game.titleEn || game.title);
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
            <h2 id="game-title">{titleOf(openGame)}</h2>
            <button
              className="game-iframe-close"
              onClick={close}
              aria-label={tr("Zapri igro in vrni se v katalog", "Close the game and return to the catalogue")}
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
                <p>{tr("Nalaganje igre ni uspelo.", "The game could not load.")}</p>
                <button onClick={close}>{tr("Vrni se v katalog", "Back to the catalogue")}</button>
                <a href={openGame.entry} target="_blank" rel="noopener noreferrer">
                  {tr("Odpri igro v novem zavihku", "Open the game in a new tab")}
                </a>
              </div>
            )}
            <iframe
              className="game-iframe"
              src={openGame.entry}
              title={titleOf(openGame)}
              allow="fullscreen; accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              sandbox="allow-scripts allow-forms allow-pointer-lock"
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
          {tr("Igre", "Games")}
        </h1>
        <p className="text-brand-muted text-lg max-w-2xl">
          {tr("Igraj spletne izvoze neposredno v brskalniku. Vse igre so odprtokodne in brezplačne.", "Play these free, open-source games in your browser. The in-game language depends on the game.")}
        </p>
      </header>

      <div className="games-grid" role="list" aria-label={tr("Katalog iger", "Games catalogue")}>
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
              <h2 className="game-card-title">{titleOf(game)}</h2>
              <p className="game-card-desc">{tr(game.description, game.descriptionEn || game.description)}</p>
              <div className="game-card-tags" aria-label={tr("Oznake", "Tags")}>
                {game.tags.map((tag) => (
                  <span key={tag} className="game-tag">{tr(tag, tagLabels[tag] || tag)}</span>
                ))}
              </div>
              <button
                className="game-card-btn"
                onClick={() => open(game)}
                aria-label={`${tr("Igraj", "Play")} ${titleOf(game)}`}
              >
                {tr("Igraj", "Play")}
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
      `}</style>
    </section>
  );
}