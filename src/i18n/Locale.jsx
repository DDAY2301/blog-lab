import { createContext, useContext, useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { categoryLabel, languageFromSearch, withLanguage } from "./text";

const LocaleContext = createContext(null);
export function useLocale() { return useContext(LocaleContext); }

export function LocaleProvider({ children }) {
  const location = useLocation();
  const language = languageFromSearch(location.search);
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  const value = useMemo(() => ({
    language,
    locale: language === "en" ? "en-GB" : "sl-SI",
    tr: (sl, en) => language === "en" ? en : sl,
    href: to => withLanguage(to, language),
    category: (name, fallback) => categoryLabel(name, fallback, language)
  }), [language]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function LanguageToggle() {
  const { language, tr } = useLocale();
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const change = next => {
    if (next !== language) {
      navigate(withLanguage(pathname + search + hash, next), { preventScrollReset: true });
    }
  };
  return <div className="edition-switch" role="group" aria-label={tr("Jezik strani", "Site language")}>
    <button type="button" lang="sl" aria-label="Slovenščina" aria-pressed={language === "sl"} onClick={() => change("sl")}>SLO</button>
    <button type="button" lang="en" aria-label="English" aria-pressed={language === "en"} onClick={() => change("en")}>EN</button>
  </div>;
}
