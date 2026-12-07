# Predjama 2.0 – sobe v gradu (prompti za ChatGPT)

V gradu so tri sobe: **stražarnica**, **mučilnica** (pod loputo) in **viteška soba** (po stopnicah iz mučilnice). Zdaj so narisane s kodo v pikslih. S temi slikami dobijo slog sveta.

Vsaka soba je v igri mreža **20 × 12 polj**:
- zgornje 3 vrstice so **zadnja stena**, vidna od spredaj;
- skrajni levi in desni stolpec ter spodnja vrstica so **vrhovi sten** (temni rob);
- vmes so **tla**.

Igra na ta mesta postavi osebe, pohištvo in točke za dejanja. Zato mora biti razporeditev na sliki **čim bolj podobna shemi**.

---

## 0. Skupna navodila

- **V vsak pogovor priloži:**
  - shemo sobe: `sobe_shema_strazarnica.png`, `sobe_shema_mucilnica.png` ali `sobe_shema_viteska.png`;
  - `karta_s_predmeti.webp` za slog;
  - `kamin.png` in `bakla.png`: ti dve igra riše sama, slog sobe naj se z njima ujema.
- **Barve na shemi:**
  - **modro**: naslikano na sliki sobe (stena, okno, stopnice, preproga …);
  - **oranžno**: **NI** na sliki sobe. To je ločen predmet, ki ga narediš v točki 4;
  - **rdeče črtkano**: pusti golo steno, tam igra riše kamin ali baklo;
  - **zeleno**: tam stoji oseba, tla naj bodo prosta.
- **Pogled:** kot v svetu, od zgoraj pod kotom (3/4). Zadnja stena je vidna od spredaj, stranski steni le kot ozek vrh zidu.
- **Oblika:** široka slika, soba naj **zapolni celo sliko** brez okvirja in brez črnega roba. Razmerje 5 : 3 (20 × 12 polj). Če ChatGPT da drugo razmerje, sliko sam prilagodim.
- **Brez oseb, brez oranžnih predmetov, brez bakel in brez ognja v kaminu.** Brez senc ljudi, brez napisov.
- Svetloba je enakomerna in mehka. Temo, soj bakel in ognja doda igra sama.

Pred vsakim promptom napiši:
*»Same painted pixel-art style, palette and outlines as the attached map and objects (Predjama castle, around 1480). Follow the attached layout sketch exactly: it is a 20 × 12 tile grid. Blue boxes are painted into the room, orange boxes must be left as empty floor, red dashed boxes must be left as plain wall, green boxes are empty floor where a person stands. No people, no text, no frame.«*

---

## 1. Stražarnica — `soba_strazarnica.png`

```
Top-down 3/4 RPG room background, wide image that is completely filled by the room: the guardroom of Predjama castle, built against the rock. The top three tile rows are the back wall seen from the front: rough whitewashed stone wall with a wooden beam along the top. On the back wall, left of centre: a wooden wall rack with three iron helmets and spears (as in the sketch). Next to it a small deep window with blue sky. The right part of the back wall stays plain (a fireplace will be placed there by the game), two small plain spots for torches. Floor: big grey stone flagstones, a little straw here and there. Left wall top with a heavy wooden door leading outside at the lower left (as in the sketch). Outer edge: dark tops of thick walls. Nothing else on the floor.
```

## 2. Mučilnica — `soba_mucilnica.png`

```
Top-down 3/4 RPG room background, wide image that is completely filled by the room: the dark damp torture cellar under Predjama castle, half carved into the cave rock. The top three tile rows are the back wall seen from the front: rough grey rock and old stone blocks, damp stains, a little moss. On the back wall from left to right (as in the sketch): two iron chains hanging from rings, a patch of scratched tally marks (groups of lines like a prisoner counting days), a narrow dark vertical crack in the rock (a hidden passage), and at the far right stone stairs going UP through the wall. Three small plain spots for torches. Floor: uneven dark wet flagstones and packed earth, a small drain. In the lower left corner stone stairs going up (to the guardroom). Outer edge: dark tops of thick walls. Nothing else on the floor.
```

## 3. Viteška soba — `soba_viteska.png`

```
Top-down 3/4 RPG room background, wide image that is completely filled by the room: the knights' hall of Predjama castle. The top three tile rows are the back wall seen from the front: smooth light plastered wall with wooden wall panelling at the bottom. On the back wall (as in the sketch): two long red-white-red banners, a red-white-red coat of arms high up in the middle, a tall narrow window on the right with blue sky and a glimpse of the castle battlements. The middle of the back wall stays plain (a big fireplace will be placed there by the game). Floor: warm wooden planks. A large red carpet with a golden border in the middle of the floor (as in the sketch). In the lower left corner stone stairs going down (to the cellar). Outer edge: dark tops of thick walls. Nothing else on the floor.
```

---

## 4. Pohištvo in predmeti (oranžno na shemah)

Vsak predmet posebej, **z veliko prostora med njimi**, prozorno ozadje, brez sence. Velikost glede na igralca (`lik_igralec.png`): skrinja mu sega do pasu, omara je višja od njega.

**4a · Stražarnica in viteška soba — `sobe_pohistvo.png`**
```
Separate furniture sprites for castle rooms, spaced far apart in a grid of 4 columns x 3 rows, top-down 3/4 view like the map objects, transparent background:
(1) wooden chest with iron bands and a lock, (2) long wooden bench, (3) small stack of firewood, (4) wooden desk with an open big book, an inkwell and a candle,
(5) wooden floor hatch with iron bands, CLOSED and locked, (6) the same floor hatch OPEN with a dark hole and a ladder going down, (7) tall wooden bookshelf full of books, (8) long wooden table covered with parchment documents, a candle and a quill,
(9) armour stand with a full suit of plate armour and a helmet, (10) wooden stool, (11) small round table with a jug and two cups, (12) rolled-up red carpet.
```

**4b · Mučilnica — `sobe_mucilnica_predmeti.png`**
```
Separate sprites for a dark castle dungeon, spaced far apart in a grid of 4 columns x 2 rows, top-down 3/4 view like the map objects, transparent background:
(1) iron cage hanging on a chain from above, empty, (2) wooden stocks (pillory) for feet and hands, (3) jailer's wooden table with a ring of big keys, pincers, a lamp and a rope, (4) two barrels,
(5) a small stalactite dripping water into a puddle on the floor, (6) a pile of old straw, (7) a bucket and a wooden stool, (8) a heavy wooden door with a small barred window.
```

---

## Vrstni red

1. `soba_strazarnica.png` (najpogostejša soba), nato `sobe_pohistvo.png`
2. `soba_mucilnica.png` in `sobe_mucilnica_predmeti.png`
3. `soba_viteska.png`

Slike mi pošlji v zipu. Postavim jih v igro, točke za dejanja pa po potrebi premaknem na mesta, kjer so stvari na slikah.
