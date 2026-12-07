# Predjama 2.0 – liki in živali v slogu nove karte (prompti za ChatGPT)

Svet igre je zdaj naslikan v slogu tvoje karte (`assets/izvorne/svet/karta_s_predmeti.webp`). Liki in živali so še narisani s kodo, zato potrebujejo svoje pole sličic.
Igra sama riše senco pod likom, utripanje ob udarcu, vrstico zdravja in opremo iz zgodbe. Na slikah naj bo zato **samo lik**.

---

## 0. Skupna navodila (za vse pole)

- **Referenca:** v vsak pogovor priloži `karta_s_predmeti.webp` (slog, barve, obrobe, osvetlitev). Ko je prvi lik narejen in ti je všeč, ga priloži še kot referenco za vse naslednje, da bodo vsi enako veliki in enakega sloga.
- **Pogled:** kot na karti: od zgoraj pod kotom (3/4, klasična igra RPG), ne čisto od strani in ne čisto od zgoraj.
- **Ozadje:** prozorno. Če ga ChatGPT ne naredi, naj bo enobarvno **magenta #FF00FF** (ne belo, ne karirasto, brez tal in trave).
- **Pola:** pokončna slika, **mreža 3 stolpci × 4 vrstice** enako velikih celic, brez črt med celicami.
  - Vrstice: 1 = proti gledalcu (dol), 2 = levo, 3 = desno, 4 = stran od gledalca (gor).
  - Stolpci: 1 = stoji, 2 = korak z levo nogo, 3 = korak z desno nogo.
  - Lik je v vsaki celici na sredini, **stopala na isti višini**, enako velik v vseh celicah.
  - Če vrstica »desno« ne uspe, ni hudo: jo naredim sam z zrcaljenjem vrstice »levo«.
- **Brez sence** pod likom, brez napisov, brez okvirja.
- Velikosti ne nastavljaj; sam jih pomanjšam na velikost sveta (lik je v igri približno tako visok kot vrata koče na karti).

Pred vsakim promptom napiši:
*»Same painted pixel-art style, palette, outlines and lighting as the attached map (medieval Slovenian village under Predjama castle, around 1480). Transparent background (or flat #FF00FF if transparency is not possible). No text, no frame, no grid lines, no shadow.«*

Vsak prompt za osebo se nadaljuje s tem skupnim delom (kopiraj ga za opisom osebe):
```
Character sprite sheet for a top-down 3/4 view RPG, matching the attached map. Portrait image, a grid of 3 columns x 4 rows of equal cells, no lines between cells.
Row 1: walking towards the viewer (down). Row 2: walking left. Row 3: walking right. Row 4: walking away from the viewer (up, back visible).
Column 1: standing still. Column 2: step with the left foot forward. Column 3: step with the right foot forward.
The same character, same size and same proportions in every cell, centred, feet on the same baseline in every cell. Small chibi-like proportions (head about one third of the height), readable at small size, dark outline like the objects on the map.
```

---

## 1. Igralec — `lik_igralec.png` (najprej ta)

```
The player: a young squire of knight Erazem of Predjama. Red tunic, dark green short cape, golden-brown belt, brown trousers, dark leather boots, short dark brown hair, no hat, empty hands.
```

**1b · Igralec z opremo — `lik_igralec_oprema.png`** (nagrade zgodbe; priloži še pole 1)
```
The same squire as in the attached sheet, now with knight's gear: a simple steel kettle helmet, grey steel breastplate worn over the red tunic, and a golden sword at the belt. Everything else identical.
```

**1c · Udarec — `lik_igralec_udarec.png`** (priporočeno; igralec seka drevesa, koplje in se bori)
```
The same squire as in the attached sheet. Grid of 3 columns x 4 rows, rows in the same direction order (down, left, right, up). Each row is a short swing of a wooden-handled axe in that direction: column 1 wind-up, column 2 mid-swing, column 3 follow-through. Feet stay on the same baseline.
```

---

## 2. Osebe zgodbe (pred gradom in v gradu)

**2a · Stražar ob mostu — `lik_strazar.png`**
```
A castle guard of Predjama: steel kettle helmet, dark red tunic with a cream-white tabard over it, dark brown trousers, holding a spear upright, short dark hair, clean-shaven.
```
Isto polo uporabim tudi za **dežurnega stražarja** v stražarnici (doda se mu le brada v kodi). Če želiš, da je drugačen, ponovi prompt z »short brown beard«.

**2b · Nosač — `lik_nosac.png`**
```
A sturdy porter: brown work tunic, light beige apron, brown cloth cap, brown hair and short beard, carrying a wooden crate with both hands in front of him.
```

**2c · Oskrbnik — `lik_oskrbnik.png`**
```
The castle steward: neat dark blue tunic, dark navy cap, greying brown hair and short beard, holding a small ledger book.
```

**2d · Ječar — `lik_jecar.png`**
```
The jailer of the castle dungeon: dark grey-brown tunic and trousers, dark brown hood, scruffy beard, a large iron key ring at the belt, holding a small oil lamp.
```

**2e · Kronist — `lik_kronist.png`**
```
An old chronicler: long brown robe, brown hood pushed back, grey hair and grey beard, holding a rolled parchment scroll.
```
Isto polo lahko uporabim za **Gregorja, kronista** v vasi.

---

## 3. Vaščani

**3a · Mojca, kuharica — `lik_mojca.png`**
```
A village cook, woman: plum-purple dress, white apron, white cook's cap, brown hair, holding a big wooden ladle.
```

**3b · Tone, drvar — `lik_tone.png`**
```
A woodcutter, man: olive-green tunic, brown trousers, dark brown hair and beard, an axe over his shoulder.
```

**3c · Špela, lovka — `lik_spela.png`**
```
A huntress, woman: forest-green tunic and green hood, blonde-golden hair, a wooden longbow in hand and a quiver on her back.
```

**3d · Janez, kmet — `lik_janez.png`**
```
A farmer, man: light tan linen tunic, wide straw hat, brown hair, clean-shaven, empty hands.
```

**3e · Marjeta — `lik_marjeta.png`**
```
A village woman: dark red dress, cream headscarf, empty hands, carrying a small wicker basket.
```

**3f · Luka, oproda — `lik_luka.png`**
```
A young castle squire-at-arms: red tunic, dark green cape, very dark hair, no helmet, holding a spear upright.
```

---

## 4. Cesarski vojak — `lik_vojak.png`

Vojaki iz tabora Gašperja Ravbarja (rumene zastave s črnim orlom na karti).
```
An imperial soldier besieging the castle: steel kettle helmet, grey padded tunic with a yellow tabard showing a small black eagle, dark grey trousers, holding a spear upright, stern face.
```

---

## 5. Živali (pogled od strani pod kotom, le v levo — desno zrcalim sam)

Živali se v igri obračajo samo levo in desno, zato je pola drugačna kot pri osebah.

**5a · Jelen — `zival_jelen.png`**
```
Animal sprite sheet in the style of the attached map, top-down 3/4 view like the map objects. Landscape image, a grid of 4 columns x 2 rows of equal cells, no lines between cells, the animal centred with hooves on the same baseline in every cell.
Row 1: a red deer stag with antlers walking/trotting to the LEFT: column 1 standing, columns 2-4 a running cycle.
Row 2: column 1-3 the same three frames for a doe (female, no antlers, a bit smaller), column 4 the stag lying dead on its side.
```

**5b · Divji prašič — `zival_prasic.png`**
```
Animal sprite sheet in the style of the attached map, top-down 3/4 view like the map objects. Landscape image, a grid of 4 columns x 1 row of equal cells, no lines between cells, hooves on the same baseline.
A dark brown-grey wild boar with small tusks, bristly back, facing LEFT: column 1 standing, column 2-3 a charging run cycle, column 4 lying dead on its side.
```

---

## Vrstni red in imena datotek

1. `lik_igralec.png` — najprej, nato ga prilagaj kot referenco za vse ostale.
2. `lik_strazar.png`, `lik_nosac.png`, `lik_oskrbnik.png` (prvo poglavje).
3. `lik_vojak.png`, `zival_jelen.png`, `zival_prasic.png` (pogosti v svetu).
4. Vaščani, `lik_jecar.png`, `lik_kronist.png`.
5. `lik_igralec_oprema.png`, `lik_igralec_udarec.png`.

Slike daj v `predjamski 2.0.0/assets/izvorne/liki/` (ali mi jih pošlji v pogovor). Ozadje odstranim, pole razrežem in pomanjšam sam. Ko dobim igralca, ga najprej vstavim in preverim velikost v svetu, šele nato naredi vse ostale.
