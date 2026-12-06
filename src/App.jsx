"use client";

import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useSearchParams, useNavigate } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import HeroSection from "@/components/HeroSection";
import ArticleGrid from "@/components/ArticleGrid";
import Footer from "@/components/Footer";
import ArticleDetail from "@/components/ArticleDetail";
import EventCalendar from "@/components/EventCalendar";
import "@/styles/globals.css";

const CATEGORIES = [
  { slug: "aktualno", label: "Aktualno" },
  { slug: "kultura", label: "Kultura" },
  { slug: "zabava", label: "Zabava" },
  { slug: "sport", label: "Šport" },
  { slug: "weekend", label: "Weekend" },
  { slug: "dogodki", label: "Koledar" },
];

function App() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("all");
  const [view, setView] = useState("home");
  const [articleId, setArticleId] = useState(null);

  useEffect(() => {
    const article = searchParams.get("article");
    const viewParam = searchParams.get("view") || "home";
    const catParam = searchParams.get("cat");

    if (article) {
      setArticleId(article);
      setView("article");
      setActiveCategory("all");
    } else if (viewParam === "dogodki") {
      setView("dogodki");
      setActiveCategory("dogodki");
      setArticleId(null);
    } else if (CATEGORIES.some(c => c.slug === viewParam)) {
      setView("category");
      setActiveCategory(viewParam);
      setArticleId(null);
    } else if (catParam && CATEGORIES.some(c => c.slug === catParam)) {
      setView("category");
      setActiveCategory(catParam);
      setArticleId(null);
    } else {
      setView("home");
      setActiveCategory("all");
      setArticleId(null);
    }
  }, [searchParams]);

  const handleCategoryChange = (category) => {
    const params = new URLSearchParams(searchParams);
    params.delete("article");
    params.delete("cat");
    params.set("view", category);
    setSearchParams(params, { replace: true });
    setActiveCategory(category);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const handleViewHome = () => {
    const params = new URLSearchParams(searchParams);
    ["view", "cat", "article", "date"].forEach(key => params.delete(key));
    setSearchParams(params, { replace: true });
    setActiveCategory("all");
    setArticleId(null);
    setView("home");
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={
            <>
              {view === "home" && (
                <>
                  <HeroSection />
                  <ArticleGrid limit={9} excludeFeatured />
                </>
              )}
              {view === "dogodki" && (
                <div className="container py-12">
                  <h1 className="text-h1 font-display font-semibold text-brand-charcoal dark:text-brand-paper mb-4">Koledar dogodkov</h1>
                  <p className="text-brand-muted mb-8">Dogodki v Ljubljani in okolici. Za aktualne informacije preverite povezavo organizatorja.</p>
                  <EventCalendar />
                </div>
              )}
              {view === "category" && (
                <>
                  <div className="container py-8">
                    <button onClick={handleViewHome} className="btn btn-ghost mb-6 flex items-center gap-2 text-sm font-medium">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                      Back to Home
                    </button>
                    <h1 className="text-h1 font-display font-semibold text-brand-charcoal dark:text-brand-paper mb-8">
                      {CATEGORIES.find(c => c.slug === activeCategory)?.label || activeCategory}
                    </h1>
                  </div>
                  <ArticleGrid category={activeCategory} limit={20} />
                </>
              )}
              {view === "article" && articleId && (
                <ArticleDetail articleId={articleId} onClose={handleViewHome} />
              )}
            </>
          } />
        </Routes>

        <Footer />
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;