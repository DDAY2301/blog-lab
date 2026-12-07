// An edition is keyed to the permanent article ID; source URLs, dates and credits stay on the original.
const edits = {
  "iska-river-okljuk-trail-day-trip-ljubljana": {
    hideUnrelatedPhoto: true,
    sl: {
      title: "Od Iškega vintgarja do Lip: peš po poti Okljuk",
      excerpt: "Dobrih 13 kilometrov ob Iški poveže sotesko in Ljubljansko barje. Pred odhodom si uredi povratek: izhodišče in cilj nista na istem mestu.",
      content: `Pot Okljuk se začne pri gostišču v Iškem vintgarju in konča pri okrepčevalnici Kolišče v Lipah. Po dobrih 13 kilometrih asfalta in makadama se pokrajina zamenja trikrat: sotesko zamenja prodnati vršaj, tega pa ravnina Ljubljanskega barja.

## Najprej uredi povratek

Krajinski park za dostop do Iške vasi navaja mestni avtobus 19I, za Lipe pa 19B. Postaja v Iški vasi ni začetek poti v vintgarju, zato na zemljevidu preveri še pot od postaje. Pred odhodom poglej vozni red za točen dan in si shrani zadnjo uporabno povezavo. Če povratek ni izvedljiv, izberi krajši sprehod v eno smer in se vrni po isti poti.

## Kaj je vredno opaziti

Enajst postaj razloži, kako reka oblikuje pokrajino in zakaj je pomembna za pitno vodo in življenje ob njej. Pot je večinoma brez sence, zato vzemi vodo. Po močnem dežju preveri opozorila in morebitne zapore; obisk globljega dela soteske ni nujen del sprehoda.`
    },
    en: {
      title: "Walk the Okljuk Trail from Iški Vintgar to Lipe",
      excerpt: "Just over 13 km along the Iška takes you from a gorge to the Ljubljana Marshes. It is a point-to-point walk, so plan your return first.",
      content: `The Okljuk Trail connects the inn at Iški Vintgar with the Kolišče refreshment stop in Lipe. Over just more than 13 km of asphalt and gravel, it follows the Iška through three landscapes: a gorge, a gravel fan and the flat Ljubljana Marshes.

## Plan the return first

The nature park lists city bus 19I for Iška Vas and 19B for Lipe. Iška Vas is not the gorge trailhead, so check the walk between the stop and the start. Look up both bus times for the day you travel and save a workable return. If the connections do not fit, walk a shorter stretch and turn back.

## What to look for

Eleven interpretation stops explain how the river shapes the landscape and why it matters for drinking water and life along its banks. There is little shade, so carry water. After heavy rain, check official warnings and closures; the walk does not require going deeper into the gorge.`
    }
  }
};

export function articleEdition(article, language) {
  const edit = edits[article.id];
  const translation = edit?.[language] || article.translations?.[language];
  if (translation && [translation.title, translation.excerpt, translation.content].every(value => typeof value === "string" && value.trim())) {
    const { title, excerpt, content } = translation;
    return { ...article, title, excerpt, content, textLanguage: language, originalOnly: false,
      displayHeroImage: edit?.hideUnrelatedPhoto ? null : article.displayHeroImage };
  }
  const original = ["sl", "en"].includes(article.language) ? article.language
    : ["sl", "en"].includes(article.lang) ? article.lang : undefined;
  return { ...article, textLanguage: original, originalOnly: original ? original !== language : language === "en" };
}
