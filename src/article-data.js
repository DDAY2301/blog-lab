let pending;

// Keep the verified editorial correction when the publisher refreshes the feed.
function correctTourismLead(article) {
  if (article.id !== "fedja-pobegajlo-direktor-turisticno-gostinske-zbornice-slovenije-letosnja-turisticna-sezon-6603a284" ||
      !article.heroImage?.url?.includes("Black_and_white_Paris_landscape")) return article;
  return {
    ...article,
    title: "Fedja Pobegajlo: Letošnja turistična sezona utegne biti še celo slabša od lanske",
    heroImage: {
      url: import.meta.env.BASE_URL + "media/articles/weekend-file-koper--45--jpg.jpg",
      alt: "Koper na slovenski obali",
      caption: "Koper · John (Picasa) · Wikimedia Commons · CC BY-SA 3.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Koper_(45).jpg",
    },
  };
}

export function loadArticles() {
  if (!pending) {
    pending = fetch(`${import.meta.env.BASE_URL || "/"}data/articles.json`, { cache: "no-cache" })
      .then(async response => {
        if (!response.ok) throw new Error(`Article data HTTP ${response.status}`);
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error("Invalid article data");
        const seen = new Set();
        return data.filter(article => {
          if (!article || typeof article.id !== "string" || !article.id || typeof article.title !== "string" || !article.title.trim() || article.status !== "published" || seen.has(article.id)) return false;
          seen.add(article.id);
          return true;
        }).map(correctTourismLead).sort((a,b) => (Date.parse(b.createdAt) || 0) - (Date.parse(a.createdAt) || 0));
      })
      .catch(error => { pending = undefined; throw error; });
  }
  return pending;
}

export function categorySlug(category) {
  const key = String(category || "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const aliases = { politika: "aktualno", novice: "aktualno", news: "aktualno", dediscina: "kultura", kolesarstvo: "sport", "gore & traili": "sport", sezonsko: "weekend", vodniki: "weekend" };
  return aliases[key] || key;
}

export function formatArticleDate(date) {
  const parsed = new Date(date);
  return Number.isFinite(parsed.getTime()) ? parsed.toLocaleDateString("sl-SI", { day: "numeric", month: "short", year: "numeric" }) : "";
}
