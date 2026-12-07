import { useSearchParams, useNavigate } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import HeroSection from "@/components/HeroSection";
import ArticleGrid from "@/components/ArticleGrid";
import ArticleDetail from "@/components/ArticleDetail";
import EventCalendar from "@/components/EventCalendar";
import LivePulse from "@/components/LivePulse";
import GamesPage from "@/components/GamesPage";
import { categories } from "@/components/Header";

export default function App() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const id = params.get("article");
  const category = categories.find(c => c.slug === (params.get("cat") || params.get("view")));
  const home = () => navigate("/");
  return (
    <MainLayout activeCategory={category?.slug} onCategoryChange={slug => navigate("/?view=" + slug)}>
      {id ? <ArticleDetail key={id} articleId={id} onClose={home} /> :
        category?.slug === "dogodki" ? <section className="container py-8"><h1>Koledar dogodkov</h1><EventCalendar key={params.get("date")} /></section> :
        category?.slug === "igre" ? <GamesPage /> :
        <div className="container edition">
          {category ? <h1>{category.label}</h1> :
            <div className="edition-opening"><HeroSection /><LivePulse /></div>}
          {!category && <h2>Najnovejši članki</h2>}
          <ArticleGrid category={category?.slug} limit={category ? 20 : 9} />
        </div>}
    </MainLayout>
  );
}
