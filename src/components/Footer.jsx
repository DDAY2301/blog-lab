import { Link } from "react-router-dom";
import { categories } from "./Header";
import { useLocale } from "@/i18n/Locale";

export default function Footer() {
  const { language, locale, tr, href, category } = useLocale();
  return <footer className="edition-footer"><div className="container">
    <Link to={href("/")} className="wordmark">blog lab</Link>
    <nav aria-label={tr("Rubrike v nogi", "Footer sections")}>{categories.map(c =>
      <Link key={c.slug} to={href("/?view=" + c.slug)}>{category(c.slug, c.label)}</Link>
    )}</nav>
  </div></footer>;
}
