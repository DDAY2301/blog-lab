# Predjama 2.0 – grad, drevesa, hiše, vrt, ogenj in ostali predmeti (prompti za ChatGPT)

Tla sveta in liki so že v slogu tvoje karte. Predmeti v svetu so zdaj deloma **izrezani iz karte** (drevesa, hiše, vodnjak, polje …), deloma pa še **narisani s kodo** (grad, ogenj, kotel, seno, vrata tabora, stavbe na gradbiščih, štor, vitel …).
Izrezani predmeti imajo ponekod obrobe trave in se ponavljajo (vsa drevesa so le 7 primerkov). S temi prompti dobiš čiste, samostojne predmete.

---

## 0. Skupna navodila (za vse)

- **Referenca:** v vsak pogovor priloži:
  - `karta_s_predmeti.webp` (slog, barve, obrobe, osvetlitev, **velikost** predmetov),
  - `lik_igralec.png` (da ChatGPT ve, kako velik je človek v primerjavi s hišo in drevesom).
- **Pogled:** kot na karti: od zgoraj pod kotom (3/4, klasična igra RPG). Vidi se streha in sprednja stena.
- **Ozadje:** prozorno. Če ne gre, enobarvno **magenta #FF00FF** (ne belo, ne karirasto, **brez trave in tal okoli predmeta**).
- **Več predmetov na eni sliki:** vsak predmet posebej, **z veliko praznega prostora med njimi** (da se ne dotikajo), v urejeni mreži. Sam jih izrežem.
- **Animacije (ogenj, voda):** sličice **v eni vodoravni vrsti, enako velike**, predmet v vsaki sličici na istem mestu.
- Brez sence na tleh (igra jo doda sama), brez napisov, brez okvirja.
- Svetloba vedno od zgoraj levo, kot na karti.

Pred vsakim promptom napiši:
*»Same painted pixel-art style, palette, outlines, lighting and scale as the attached map (medieval Slovenian village under Predjama castle, around 1480). The attached character shows the size of a person. Transparent background (or flat #FF00FF if transparency is not possible), nothing around the objects – no grass, no ground, no shadow. No text, no frame.«*

---

## 1. Grad — `grad.png` (najpomembnejše)

Predjamski grad je vgrajen v vhod jame sredi navpične skalne stene. V igri stoji na vrhu karte, nad reko, vrata gledajo proti mostu (dol). Most čez reko je že na tleh, zato ga ne rišemo.

**1a · Grad podnevi — `grad.png`**
```
Predjama castle, top-down 3/4 RPG view matching the map: a white-grey limestone castle built INTO the mouth of a huge cave in a vertical rock cliff. Four to five storeys of pale plastered walls with small dark windows, a wooden roofed gallery near the top, a narrow tower on one side, the dark cave opening arching above and around the building. At the bottom centre a big arched wooden castle gate with iron studs and a small red-white-red coat of arms above it, a short stone wall with battlements on both sides of the gate. The rock around the cave is the same grey karst rock as the cliffs on the map. Wide image, the castle about 7 times as wide as a person and 6 times as tall. Only the castle and the rock directly around it, transparent around the outer rock edge.
```

**1b · Grad ponoči — `grad_noc.png`** (priloži še sliko 1a)
```
Exactly the same castle as in the attached image, same size and position, but at night: dark blue-tinted walls, every window glowing warm yellow-orange, two small burning torches beside the gate.
```

**1c · Vrata in vitel — `grad_vrata.png`**
```
Separate objects, spaced apart in one row: (1) the castle gate closed (big arched wooden door with iron studs), (2) the same gate open (dark passage behind, door swung inward), (3) a wooden winch for the drawbridge: a wooden frame with a big wheel with handles and a coiled rope, about the height of a person.
```

---

## 2. Drevesa — `drevesa.png` in `drevesa_jesen.png`

V igri se drevesa sekajo: drevo se strese, pade in ostane štor, ki čez čas spet zraste v drevo.

**2a · Zelena drevesa — `drevesa.png`**
```
Separate tree sprites, spaced far apart in a grid of 4 columns x 2 rows, each a different tree, trunk base at the bottom of each cell:
row 1: three different dark green spruce/fir trees (tall, medium, small) and one young small fir;
row 2: three different round green deciduous trees (oak, beech, linden) and one green bush.
Same size as the trees on the map: a tall spruce about 3 times the height of a person.
```

**2b · Jesenska drevesa — `drevesa_jesen.png`**
```
Separate tree sprites, spaced far apart in a grid of 4 columns x 2 rows, trunk base at the bottom of each cell:
row 1: two golden-yellow larch trees and two yellow-green birch trees;
row 2: two orange autumn deciduous trees, one red-orange maple, one orange bush.
Same size and style as the trees on the map.
```

**2c · Sekanje — `drevo_sekanje.png`**
```
Separate objects, spaced far apart in one row: (1) a fresh tree stump with a few wood chips, (2) an old mossy stump, (3) a fallen spruce trunk lying on the ground, (4) a small sapling growing from a stump, (5) a neat pile of 3 cut logs, (6) a single log.
```

---

## 3. Hiše in stavbe — `hise.png`, `stavbe.png`

**3a · Vaške hiše — `hise.png`**
```
Separate building sprites, spaced far apart in a grid of 3 columns x 2 rows, each standing on its own, front door facing the viewer:
(1) small round-ish hut with a thick straw thatched roof, (2) small thatched cottage with white plastered walls and dark timber beams, (3) bigger half-timbered house with a thatched roof and a chimney, (4) house with a wooden shingle roof and a small porch, (5) wooden barn with a big door, (6) small wooden shed / woodshed with stacked firewood on the side.
Same size as the houses on the map: a door is a bit taller than a person.
```

**3b · Stavbe za gradnjo — `stavbe.png`**
V igri na gradbišču zgradiš stavbo, ki potem sama prinaša surovine. Vsaka stavba stoji na prostoru 3 × 2 polji (širša kot globlja).
```
Separate building sprites, spaced far apart in a grid of 3 columns x 2 rows, each a wide building on a 3:2 footprint, front facing the viewer:
(1) Sawmill: wooden open shed with a water wheel or saw frame, stacked planks and logs beside it.
(2) Quarry: grey limestone blocks, a wooden crane/lifting frame, cut stone blocks stacked, a small hut.
(3) Hunting lodge: log cabin with antlers above the door and furs drying on a rack.
(4) Smithy: stone building with a big chimney, an open front with an anvil and a glowing forge.
(5) Market: three small wooden stalls with striped cloth awnings and goods (bread, vegetables, cloth).
(6) Construction site: a cleared dirt square with a few planks, stones, a wooden sign post and stakes with rope around it.
```

**3c · Gradnja v teku — `stavba_gradnja.png`** (neobvezno)
```
Separate objects in one row, spaced apart: the same construction site as a building in progress in 3 steps – (1) foundation stones and first beams, (2) wooden frame with scaffolding, (3) almost finished building covered with scaffolding.
```

---

## 4. Vrt (za sajenje zelenjave) — `vrt.png`, `vrt_rastline.png`

Na vrtu bi igralec: prekopal gredo → posadil seme → zalival → počakal, da zraste → pobral pridelek. Zato potrebujemo grede in rastline v **stopnjah rasti**.
(Sajenja v igri še ni; ko dobim slike, ga dodam.)

**4a · Grede — `vrt.png`**
```
Garden tiles in one row, spaced apart, each exactly the same square size, seen from above like the map:
(1) grass tile, (2) freshly dug dark soil bed with furrows, (3) the same soil bed wet and darker after watering, (4) soil bed with small seed holes, (5) a short straight wooden garden fence piece, (6) a wooden fence gate.
The soil tiles must tile seamlessly next to each other horizontally and vertically.
```

**4b · Rastline po stopnjah — `vrt_rastline.png`**
```
Vegetable sprite sheet, a grid of 4 columns x 5 rows, spaced apart, each plant centred at the bottom of its cell, all on transparent background (no soil):
Columns = growth stages: (1) tiny sprout, (2) young plant, (3) growing plant, (4) ripe, ready to harvest.
Rows: (1) cabbage, (2) carrots, (3) pumpkin, (4) wheat, (5) beans on a short stick.
Size: a ripe cabbage fits in one soil tile; a person is about two tiles tall.
```

**4c · Pridelki in orodje — `vrt_predmeti.png`**
```
Small item icons in one row, spaced apart, each in a square cell: harvested cabbage, bunch of carrots, pumpkin, sheaf of wheat, handful of beans, a cloth seed bag, a wooden hoe, a wooden watering can, a wicker basket full of vegetables, a scarecrow (person-sized).
```

---

## 5. Vodnjak in voda — `vodnjak.png`

```
Separate objects in one row, spaced apart: (1) village stone well with a small wooden roof, a crank and a bucket on a rope, (2) the same well with the bucket pulled up full of water, (3) a wooden water trough, (4) a wooden bucket of water.
Same size as the well on the map.
```

---

## 6. Ogenj — `ogenj.png` (animacije)

Vsak ogenj kot **4 sličice v eni vrsti** (plameni plapolajo), nato še neprižgana različica. Igra sama doda svetlobo okoli ognja.

**6a · Vaški ogenj s kotlom — `ogenj_kotel.png`**
```
Animated sprite: one horizontal row of 5 equal cells. Cells 1-4: a village cooking fire – a ring of stones with burning logs, a black iron cauldron hanging from a wooden tripod above it, steam rising – 4 animation frames of flickering flames. Cell 5: the same with the fire out, only grey ash and a few glowing embers.
```

**6b · Taborni ogenj — `ogenj_tabor.png`**
```
Animated sprite: one horizontal row of 5 equal cells. Cells 1-4: a small campfire in a ring of stones, 4 frames of flickering flames. Cell 5: the same fire burnt out (ash and embers).
```

**6c · Bakle — `bakla.png`**
```
Animated sprite: two rows of 4 equal cells. Row 1: a torch on a wooden post standing on the ground, 4 frames of flickering flame. Row 2: a torch in an iron holder on a wall, 4 frames of flickering flame.
```

**6d · Kamin — `kamin.png`** (za sobe v gradu)
```
Animated sprite: one horizontal row of 5 equal cells. Cells 1-4: a stone fireplace with a big log fire, 4 frames of flickering flames. Cell 5: the same fireplace cold with grey ash and two unburnt logs.
```

---

## 7. Kar si pozabil (vse se že uporablja v igri)

**7a · Vas — `vas_predmeti.png`**
```
Separate objects, spaced far apart in a grid of 4 columns x 3 rows:
haystack, wooden cart, 2 stacked wooden crates, 3 barrels, firewood pile (big), firewood pile (small), wooden notice board with papers, wooden signpost, wooden bench, wooden table with 2 sacks of grain and a bundle of firewood (delivery table), chopping block with an axe in it, woven fence piece.
```

**7b · Kamni — `kamni.png`** (kopanje kamna)
```
Separate objects spaced far apart in one row: 4 different grey limestone boulders (large, medium, two small), a cracked boulder, a small pile of rubble left after the rock is mined away.
```

**7c · Cesarski tabor — `tabor.png`**
```
Separate objects, spaced far apart in a grid of 4 columns x 2 rows: yellow-white striped tent (small), the same tent (big), yellow banner with a black eagle on a pole, cannon on a wooden carriage, stack of cannonballs, wooden palisade wall piece (horizontal), wooden palisade gate (closed), the same gate open.
```

**7d · Jame in skala — `jama.png`**
```
Separate objects spaced far apart in one row: a dark cave entrance in a grey limestone cliff (arched, about 2 persons tall), a smaller cave entrance, a sinkhole where the river disappears into the ground (dark hole with rocks around), a secret tunnel exit hidden in the rock with a wooden frame.
```

**7e · Ikone surovin — `ikone.png`** (za zgornjo vrstico v igri)
```
Game UI icons, one row of 6 equal square cells, each icon centred: a gold coin, a piece of meat on a bone, a grey stone block, a wooden log, a red heart, a blue stamina/energy shield. Bold, readable at small size, same painted pixel-art style.
```

---

## Vrstni red (predlog)

1. `grad.png` (in `grad_noc.png`)
2. `drevesa.png`, `drevesa_jesen.png`, `drevo_sekanje.png`
3. `ogenj_kotel.png`, `ogenj_tabor.png`, `bakla.png`
4. `hise.png`, `stavbe.png`, `vodnjak.png`
5. `vrt.png`, `vrt_rastline.png`, `vrt_predmeti.png` – nato dodam sajenje
6. ostalo iz točke 7, `kamin.png`

Slike daj v `predjamski 2.0.0/assets/izvorne/svet/` (ali jih zapakiraj v zip in mi pošlji). Ozadje odstranim, predmete izrežem, pomanjšam in postavim v svet sam.
