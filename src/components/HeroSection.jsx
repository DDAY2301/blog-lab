import { Link } from "react-router-dom";
import { useLocale } from "@/i18n/Locale";

export default function HeroSection() {
  const { language, locale, tr, href, category } = useLocale();
  return <section className="cover">
    <img src="/media/articles/aktualno-file-ljubljana-ljubljanica1-jpg.jpg" alt={tr("Ljubljanica v središču Ljubljane", "The Ljubljanica River in central Ljubljana")} />
    <div className="cover-title"><h1>blog lab</h1><Link to={href("/?view=aktualno")}>{tr("Aktualno →", "News →")}</Link></div>
    <a className="cover-credit" href="https://commons.wikimedia.org/wiki/File:Ljubljana_Ljubljanica1.jpg">Andrejj · Wikimedia Commons · CC BY-SA 3.0</a>
  </section>;
}
