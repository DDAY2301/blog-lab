import { Link } from "react-router-dom";

export default function HeroSection() {
  return <section className="cover">
    <img src="/media/articles/aktualno-file-ljubljana-ljubljanica1-jpg.jpg" alt="Ljubljanica v središču Ljubljane" />
    <div className="cover-title"><h1>blog lab</h1><Link to="/?view=aktualno">Aktualno →</Link></div>
    <a className="cover-credit" href="https://commons.wikimedia.org/wiki/File:Ljubljana_Ljubljanica1.jpg">Andrejj · Wikimedia Commons · CC BY-SA 3.0</a>
  </section>;
}
