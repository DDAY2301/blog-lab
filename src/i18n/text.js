export const languageFromSearch = search => new URLSearchParams(search).get("lang") === "en" ? "en" : "sl";

export function withLanguage(path, language) {
  // Internal links only; preserve existing order, query parameters and fragments.
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const [route, ...fragments] = path.split("#");
  const [pathname, search] = route.split("?", 2);
  const params = new URLSearchParams(search);
  if (language === "en") params.set("lang", "en");
  else params.delete("lang");
  return pathname + (params.size ? "?" + params.toString() : "") + (fragments.length ? "#" + fragments.join("#") : "");
}

const enCategories = {
  aktualno: "News", kultura: "Culture", zabava: "Entertainment", sport: "Sport",
  weekend: "Weekend", dogodki: "Calendar", igre: "Games", vodniki: "Guides",
  "gore-traili": "Mountains & Trails", dediscina: "Heritage", sezonsko: "Seasonal",
  gourmet: "Food", kolesarstvo: "Cycling"
};
export function categoryLabel(name, fallback, language) {
  const key = String(name).normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return language === "en" ? enCategories[key] || fallback : fallback;
}
