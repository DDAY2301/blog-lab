import { Link } from "react-router-dom";
import { categories } from "./Header";

export default function Footer() {
  return <footer className="edition-footer"><div className="container">
    <Link to="/" className="wordmark">blog lab</Link>
    <nav aria-label="Rubrike v nogi">{categories.map(c =>
      <Link key={c.slug} to={"/?view=" + c.slug}>{c.label}</Link>
    )}</nav>
  </div></footer>;
}
