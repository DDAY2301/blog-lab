import {Tr,Trt} from './jezik.js';
// Zbirka čelad in orožja (orožarna v viteški sobi in meni Oprema).
// Slike: assets/zbirka_<id>.webp (iz mape GRAFIČNI DESIGNI → OBJECTS HELMS in ARMS, obrezane na 200 px).
// era: obdobja, v katerih je bil predmet v rabi – 'old' pred Erazmom, 'erazem' okoli 1480, 'y1600' okoli 1600 (čas igre).
// Opisi so poenostavljeni za igro; letnice so približne.
export const COLLECTION_ERAS={
 old:{label:Tr('Pred Erazmom'),short:'pred 1450'},
 erazem:{label:Tr('Erazmov čas'),short:'okoli 1480'},
 y1600:{label:Tr('Čas igre'),short:'okoli 1600'}};
export const COLLECTION=[
 // ---------- Čelade (po času nastanka) ----------
 {id:'spangenhelm',kind:'helmet',name:Tr('Spangenhelm'),years:'okoli 500–1000',era:['old'],img:'assets/zbirka_spangenhelm.webp',
  text:Tr('Kupola iz več železnih plošč, spetih s kovicami na trakove (nemško Spange). Nosili so jo bojevniki v času preseljevanja ljudstev in v zgodnjem srednjem veku. V Erazmovem času je bila že davno zastarela.')},
 {id:'nasal_helmet',kind:'helmet',name:Tr('Normanska čelada'),years:'okoli 900–1200',era:['old'],img:'assets/zbirka_nasal_helmet.webp',
  text:Tr('Koničasta čelada z navpičnim trakom, ki varuje nos. Dobro jo poznamo s tapiserije iz Bayeuxa, ki prikazuje normansko osvojitev Anglije leta 1066.')},
 {id:'great_helm',kind:'helmet',name:Tr('Lončasta čelada'),years:'okoli 1200–1350',era:['old'],img:'assets/zbirka_great_helm.webp',
  text:Tr('Zaprta valjasta čelada z ozkima režama za oči in luknjicami za zrak. Nosili so jo vitezi v času križarskih vojn. Bila je težka in vitez je skoznjo slabo videl, zato so jo pozneje uporabljali predvsem na turnirjih.')},
 {id:'bascinet',kind:'helmet',name:Tr('Bacinet'),years:'okoli 1300–1450',era:['old'],img:'assets/zbirka_bascinet.webp',
  text:Tr('Tesno prilegajoča se koničasta čelada, pogosto s pleteno verižno ovratnico, ki je varovala vrat in ramena. Bila je najbolj razširjena viteška čelada 14. stoletja.')},
 {id:'hounskull',kind:'helmet',name:Tr('Hundsgugel'),years:'okoli 1370–1420',era:['old'],img:'assets/zbirka_hounskull.webp',
  text:Tr('Bacinet s koničastim vizirjem, ki je udarce odbijal stran od obraza. Zaradi oblike so ga po nemško imenovali Hundsgugel, »pasja kapuca«.')},
 {id:'kettle_hat',kind:'helmet',name:Tr('Železni klobuk'),years:'okoli 1200–1600',era:['erazem','y1600'],img:'assets/zbirka_kettle_hat.webp',
  text:Tr('Preprosta čelada s širokim krajcem, ki je ščitil pred udarci in puščicami od zgoraj. Bila je poceni in priljubljena med pešci in stražarji, zato je ostala v rabi več stoletij. Takšno čelado v igri dobiš od ječarja.'),worn:'helmet'},
 {id:'barbute',kind:'helmet',name:Tr('Barbuta'),years:'okoli 1400–1500',era:['erazem'],img:'assets/zbirka_barbute.webp',
  text:Tr('Italijanska čelada z odprtino za obraz v obliki črke T ali Y, ki spominja na starogrške čelade. Priljubljena je bila v 15. stoletju.')},
 {id:'sallet',kind:'helmet',name:Tr('Saleta'),years:'okoli 1430–1500',era:['erazem'],img:'assets/zbirka_sallet.webp',
  text:Tr('Čelada s podaljškom na zatilju, ki je varoval vrat (nemško Schaller). V srednji Evropi je bila najbolj značilna čelada 15. stoletja, zato so jo v Erazmovem času nosili vitezi in vojaki. Spodnji del obraza je pogosto varoval poseben ščitnik za brado.')},
 {id:'armet',kind:'helmet',name:Tr('Armet'),years:'okoli 1420–1550',era:['erazem'],img:'assets/zbirka_armet.webp',
  text:Tr('Zaprta viteška čelada z vizirjem in lici na tečajih, ki se je tesno prilegala glavi. Razvili so jo v Italiji. Bila je čelada bogatih vitezov v polnem oklepu.')},
 {id:'frog_mouth_helm',kind:'helmet',name:Tr('Žabja čelada'),years:'okoli 1450–1550',era:['erazem'],img:'assets/zbirka_frog_mouth_helm.webp',
  text:Tr('Težka turnirska čelada za dvoboje s sulico (nemško Stechhelm). Vitez je skozi režo videl le, ko se je nagnil naprej. Tik pred trkom se je vzravnal, tako da so bile oči zaščitene pred drobci sulice.')},
 {id:'burgonet',kind:'helmet',name:Tr('Burgonet'),years:'okoli 1500–1650',era:['y1600'],img:'assets/zbirka_burgonet.webp',
  text:Tr('Odprta čelada s ščitnikom nad očmi, grebenom in ščitniki za lica. Nosili so jo predvsem konjeniki v 16. in 17. stoletju.')},
 {id:'morion',kind:'helmet',name:Tr('Morion'),years:'okoli 1550–1650',era:['y1600'],img:'assets/zbirka_morion.webp',
  text:Tr('Čelada z visokim grebenom in krajcem, ki je spredaj in zadaj zavihan navzgor. Okoli leta 1600 so jo nosili pešci in straže. Podobno čelado ima tudi stražar pri vhodu v grad.')},
 // ---------- Orožje ----------
 {id:'spear',kind:'weapon',name:Tr('Sulica'),years:Tr('od prazgodovine do 1700'),era:['old','erazem','y1600'],img:'assets/zbirka_spear.webp',
  text:Tr('Najstarejše in najpogostejše orožje: lesen drog z železno konico. Bila je poceni in učinkovita, zato so jo uporabljali skozi ves srednji vek. Iz nje so se razvile dolge pike pešcev.')},
 {id:'mace',kind:'weapon',name:Tr('Bojni kij'),years:'okoli 1100–1600',era:['old','erazem'],img:'assets/zbirka_mace.webp',
  text:Tr('Kovinska glava z rebri na kratkem ročaju. Z njim je bojevnik zadal močan udarec tudi skozi oklep, ne da bi ga prebil. V srednji in vzhodni Evropi je kij (buzdovan) postal tudi znamenje poveljnika.')},
 {id:'flail',kind:'weapon',name:Tr('Bojni cep'),years:Tr('srednji vek'),era:[],img:'assets/zbirka_flail.webp',
  text:Tr('Kovinska krogla na verigi, pritrjeni na ročaj. Zgodovinarji se še danes sprašujejo, kako pogosto so tako orožje res uporabljali, saj ga viri le redko omenjajo. Zanesljivo pa vemo, da so se kmetje in husiti v 15. stoletju bojevali z velikimi cepi z dolgim ročajem.')},
 {id:'warhammer',kind:'weapon',name:Tr('Bojno kladivo'),years:'okoli 1350–1600',era:['erazem'],img:'assets/zbirka_warhammer.webp',
  text:Tr('Na eni strani kladivo, na drugi koničast »kljun«. Razvili so ga, ko so vitezi začeli nositi ploščate oklepe: kladivo je oklep zmečkalo, kljun pa ga je lahko prebil.')},
 {id:'pole_axe',kind:'weapon',name:Tr('Bojna sekira na drogu'),years:'okoli 1400–1550',era:['erazem'],img:'assets/zbirka_pole_axe.webp',
  text:Tr('Drog, dolg približno kot človek, s sekiro ali kladivom in konico. V 15. stoletju je bila najljubše orožje vitezov za boj peš, uporabljali so jo tudi v turnirskih dvobojih.')},
 {id:'halberd',kind:'weapon',name:Tr('Helebarda'),years:'okoli 1300–1700',era:['erazem','y1600'],img:'assets/zbirka_halberd.webp',
  text:Tr('Sekira, konica in kavelj na dolgem drogu. S kavljem so lahko konjenika potegnili s konja. Okoli leta 1600 je bila orožje grajskih in mestnih straž, takšno nosi tudi stražar pri vhodu. Še danes jo nosi švicarska garda v Vatikanu.')}];
