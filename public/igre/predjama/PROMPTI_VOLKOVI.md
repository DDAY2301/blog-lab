# Predjama 2.0 – volkovi (prompt za ChatGPT)

Ponoči naj iz gozda pridejo **volkovi**. Igra jih bo risala kot divje prašiče: obračajo se le levo in desno (desno igra zrcali sama), imajo sličice teka in eno sličico mrtve živali.

## 0. Kaj priložiš

- `karta_s_predmeti.webp`: slog, barve in obrobe;
- `zival_prasic.png` ali `zival_jelen.png`: kot referenco za velikost, pogled in razporeditev pole.

Pred promptom napiši:
*»Same painted pixel-art style, palette, outlines and lighting as the attached map and animal sheet (medieval Slovenian forest under Predjama castle, around 1480). Transparent background (or flat #FF00FF if transparency is not possible). No text, no frame, no grid lines, no shadow.«*

## 1. Volk — `zival_volk.png`

```
Animal sprite sheet in the style of the attached map and animal sheet, top-down 3/4 view like the map objects. Landscape image, a grid of 4 columns x 2 rows of equal cells, no lines between cells, the animal centred with paws on the same baseline in every cell, same size in every cell.
A grey European wolf with a lighter cream belly and muzzle, darker grey back and tail tip, yellow eyes, thick fur, facing LEFT.
Row 1: column 1 standing alert with ears up, columns 2-4 a fast running cycle (legs stretched, body low).
Row 2: column 1 crouching and snarling with teeth showing (about to attack), column 2 a lunge/bite with the mouth open, column 3 howling with the head raised to the sky (sitting), column 4 the wolf lying dead on its side.
The wolf is a little smaller than the attached deer stag and a little bigger than the wild boar.
```

Če ChatGPT pomeša vrstni red sličic, ni hudo. Povej mi, kje je katera, in jo uporabim.

## 2. (neobvezno) Mrtva srna — `zival_srna_mrtva.png`

Zdaj je mrtva srna ležeč jelen z odrezanimi rogovi. Če želiš pravo sličico:

```
A single animal sprite in the style of the attached animal sheet: the doe (female red deer, no antlers) from the attached sheet lying dead on her side, facing LEFT, same size and view as the lying stag in the attached sheet. Transparent background, no shadow.
```

## Kaj naredim, ko mi pošlješ slike

**Volkovi:**
- pridejo samo ponoči, po 2 do 3 v gozdu zahodno in južno od vasi;
- ob zori se umaknejo;
- ko te opazijo, se pritajijo (»!« nad glavo) in skočijo;
- so hitrejši od prašičev, zato se jim moraš umakniti v stran;
- vsak premagan volk prinese meso in nekaj zlatnikov, ponoči se včasih sliši tulež.

Slike pošlji v zipu (ali jih daj v `assets/izvorne/liki/`). Ozadje odstranim, polo razrežem in pomanjšam sam.
