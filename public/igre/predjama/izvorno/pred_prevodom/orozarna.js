// Podigri »Predjamska orožarna« (soba II · stražarnica, spomin na 1483): pod vsak predmet na polici ali stojalu pripneš
// napis s pravim imenom; po vsakem pravilnem napisu se odpre zanimivost, na koncu so zvezdice in časovni trak.
//   startArmory  – 1. del: 12 čelad na treh policah (vsebina: predjamska-orozarna).
//   startArmory2 – 2. del: 10 orožij na dveh stojalih, pri skrinji (vsebina: predjamsko-orozje).
// Obe vrneta funkcijo za ustavitev. Skupni pogon je OZ_run, razlike so v nastavitvah (OZ_HELM_GAME, OZ_WEAPON_GAME).
// Slike čelad vzame iz zbirke (collection.js), zato so v prenosnem HTML vgrajene le enkrat.
import {COLLECTION} from './collection.js';
const OZ_img=id=>COLLECTION.find(c=>c.id===id).img;

const OZ_HELMS={
 spangenhelm:{img:OZ_img('spangenhelm'),name:'Spangenhelm',alt:'sestavljena čelada',era:'5.–10. stoletje',year:500,
  clue:'Zvon je sestavljen iz več plošč, spetih s trakovi. Ima zaščito za oči.',
  fact:'Ime pomeni »čelada iz sponk«. Skovati čelado iz enega kosa železa je bilo nekoč zelo težko, zato so kovači zvon sestavili iz več plošč in jih spojili s trakovi in zakovicami. Nosili so jo bojevniki od konca rimskih časov do Vikingov.'},
 nasal:{img:OZ_img('nasal_helmet'),name:'Normanska čelada',alt:'čelada z nosnikom',era:'10.–12. stoletje',year:1050,
  clue:'Koničasta čelada z ravnim kovinskim trakom čez nos.',
  fact:'Trak čez nos se imenuje nosnik. Varuje obraz pred udarci, oči in usta pa ostanejo prosta. Takšne čelade nosijo Normani na slavni vezenini iz Bayeuxa, ki prikazuje bitko pri Hastingsu leta 1066.'},
 great:{img:OZ_img('great_helm'),name:'Lončasta čelada',alt:'veliki šlem',era:'13.–14. stoletje',year:1220,
  clue:'Ravna na vrhu kot lonec, pokrije vso glavo. Spredaj ima križ.',
  fact:'Vitez si jo je poveznil na glavo kot lonec. Skozi ozke reže je slabo videl, skozi luknjice pa dihal. Nosili so jo v času križarskih vojn, pod njo pa so pogosto imeli še manjšo čelado in podloženo kapo.'},
 hounskull:{img:OZ_img('hounskull'),name:'Hundsgugel',alt:'»pasja kapuca«, bascinet z vizirjem',era:'konec 14. stoletja',year:1380,
  clue:'Zaobljena čelada z vizirjem, ki se dvigne. Na vizirju je veliko luknjic.',
  fact:'Ime je nemško in pomeni »pasja kapuca«, ker je bil vizir pogosto potegnjen naprej kot pasji gobec. Vizir je bil pritrjen s čepi ob straneh, zato ga je vitez lahko dvignil, ko je hotel bolje videti ali zajeti sapo.'},
 kettle:{img:OZ_img('kettle_hat'),name:'Železni klobuk',alt:'kettle hat',era:'12.–15. stoletje',year:1250,erazem:true,
  clue:'Videti je kot klobuk s širokimi krajci.',
  fact:'Široki krajci so ščitili glavo in ramena pred udarci, puščicami in kamenjem, ki je letelo z obzidja. Nosili so ga predvsem pešaki, saj so v njem dobro videli in slišali. Bil je poceni in zato zelo razširjen.'},
 bascinet:{img:OZ_img('bascinet'),name:'Bascinet',alt:'odprti bascinet',era:'14. stoletje',year:1350,
  clue:'Odprt obraz, kratek nosnik, rob okrašen z zakovicami.',
  fact:'V 14. stoletju je bila to najbolj razširjena čelada v Evropi. Na spodnji rob so pripeli verižno pletivo, ki je varovalo vrat in ramena. Po potrebi so nanj pritrdili še vizir za obraz.'},
 barbuta:{img:OZ_img('barbute'),name:'Barbuta',alt:'barbute',era:'15. stoletje',year:1440,erazem:true,
  clue:'Visoka čelada z odprtino za obraz v obliki črke T.',
  fact:'Prišla je iz Italije. Odprtina v obliki črke T ali Y spominja na čelade starih Grkov, ki so jih Italijani takrat znova odkrivali. Vojak je v njej dobro videl in dihal, glava pa je bila vseeno dobro zaščitena.'},
 armet:{img:OZ_img('armet'),name:'Armet',alt:'zaprta viteška čelada',era:'15. stoletje',year:1420,erazem:true,
  clue:'Tesno objame glavo in brado. Vizir ima režo za oči in luknjice za dihanje.',
  fact:'Izumili so jo v Italiji okrog leta 1420. Licnici sta pritrjeni na tečaje in se odpreta kot vratca, da vitez vtakne glavo, nato pa se tesno zapreta okrog brade. Bila je draga čelada bogatih vitezov.'},
 sallet:{img:OZ_img('sallet'),name:'Saleta',alt:'sallet, Schaller',era:'15. stoletje',year:1450,erazem:true,
  clue:'Zaobljena čelada z režo za oči. Zadaj se podaljša v ščitnik za vrat.',
  fact:'To je bila najbolj priljubljena čelada 15. stoletja v nemških deželah, kamor je spadala tudi Kranjska. Zadnji del ščiti vrat, spodnji del obraza pa je varoval poseben ščitnik za brado. Takšno čelado so verjetno nosili tudi Erazmovi vojaki.'},
 frog:{img:OZ_img('frog_mouth_helm'),name:'Žabja čelada',alt:'Stechhelm, turnirska čelada',era:'konec 15. stoletja',year:1480,erazem:true,
  clue:'Ozka reža za oči je visoko, kot žabja usta. Čelada je težka in masivna.',
  fact:'To je turnirska čelada za dvoboje s kopjem. Vitez se je med jahanjem nagnil naprej in gledal skozi režo. Tik pred udarcem je dvignil glavo, reža je izginila in drobci kopja ga niso mogli raniti. Privita je bila na oklep in je tehtala tudi več kot 8 kilogramov.'},
 burgonet:{img:OZ_img('burgonet'),name:'Burgonet',alt:'burgundska čelada',era:'16. stoletje',year:1530,
  clue:'Odprta čelada s senčnikom nad očmi in licnicama ob straneh.',
  fact:'Lahka in odprta čelada, ki so jo nosili predvsem konjeniki. Senčnik nad očmi je ščitil pred udarci in soncem, licnici ob straneh pa sta varovali obraz. Vojak je v njej dobro videl in slišal ukaze.'},
 morion:{img:OZ_img('morion'),name:'Morion',alt:'španska čelada',era:'16. stoletje',year:1550,
  clue:'Ima visok greben in krajce, ki so spredaj in zadaj zavihani navzgor kot ladjica.',
  fact:'Morion so v 16. stoletju nosili španski vojaki in tudi raziskovalci Amerike. Še danes je del uniforme papeževe švicarske garde v Vatikanu.'}};

// Orožje iz paketa »predjamsko-orožje« (izvirne slike: assets/izvorne/orozje2/).
const OZ_WEAPONS={
 viking:{img:'assets/oz2_viking.webp',name:'Vikinški meč',alt:'meč iz zgodnjega srednjega veka',era:'8.–11. stoletje',year:900,
  clue:'Širok raven meč s kratkim, debelim ščitnikom. Ščitnik in glavič sta bogato okrašena s prepletenimi vzorci.',
  fact:'Vikingi so svoje meče zelo cenili in jim dajali imena. Žleb po sredini rezila ni bil za odtekanje krvi, kot pravi zgodba, ampak je naredil meč lažji, a še vedno trden. Najboljši meči tistega časa so imeli na rezilu vkovan napis ULFBERHT.'},
 crossbow:{img:'assets/oz2_crossbow.webp',name:'Samostrel',alt:'lok na kopitu',era:'12.–15. stoletje',year:1150,erazem:true,
  clue:'Lok je pritrjen prečno na leseno kopito. Spredaj ima železno stremen za nogo, spodaj pa sprožilec.',
  fact:'Strelec je stopil v stremen spredaj in z obema rokama napel tetivo. Samostrel je streljal kratke, močne puščice, ki so jim rekli strelice. Bil je tako nevaren, da ga je cerkveni zbor leta 1139 prepovedal v bojih med kristjani. Branilci gradov so iz njega streljali skozi ozke line v zidu.'},
 arming:{img:'assets/oz2_arming.webp',name:'Viteški meč',alt:'enoročni meč',era:'11.–15. stoletje',year:1250,erazem:true,
  clue:'Raven meč z dolgim ščitnikom, ki se na koncih razširi v gumbke. Glavič je okrogel.',
  fact:'To je bil glavni meč vitezov. Ščitnik in rezilo skupaj tvorita obliko križa, zato je bil meč tudi znak viteške časti. Vitez ga je držal v eni roki, v drugi pa je imel ščit ali vajeti konja.'},
 rondel:{img:'assets/oz2_rondel.webp',name:'Rondel',alt:'bodalo z okroglim ščitnikom',era:'14.–16. stoletje',year:1350,erazem:true,
  clue:'Kratko, ozko in zelo koničasto rezilo. Ščitnik in glavič sta okrogla kot kolesca.',
  fact:'Ime pomeni »kolesce« in izhaja iz okroglih plošč na ročaju. Rondel ni bil za rezanje, ampak za zbadanje. Vitezi so ga uporabljali v boju od blizu, ko so konico porinili v reže med deli oklepa. Okrogli plošči sta preprečili, da bi roka zdrsnila na rezilo.'},
 sablja:{img:'assets/oz2_sablja.webp',name:'Turška sablja',alt:'kilič, ukrivljen meč',era:'15.–18. stoletje',year:1450,erazem:true,
  clue:'Ukrivljeno rezilo, ki se proti konici razširi. Na hrbtu, blizu konice, ima zarezo.',
  fact:'Ukrivljeno rezilo je odlično za rezanje z drsečim zamahom s konja. Razširjenemu delu blizu konice pravijo jelman, ki daje udarcu več moči. V Erazmovem času so Turki že vdirali na Kranjsko, zato so ljudje okoli cerkva gradili obzidja, imenovana tabori.'},
 cinquedea:{img:'assets/oz2_cinquedea.webp',name:'Činkveda',alt:'cinquedea, italijansko bodalo',era:'konec 15. in 16. stoletje',year:1470,erazem:true,
  clue:'Kratko, zelo široko trikotno rezilo z več žlebovi. Ščitnik je zavit v kodre.',
  fact:'Ime je italijansko in pomeni »pet prstov«, ker je bilo rezilo ob ročaju široko kot pet prstov. Nosili so jo bogati meščani v Italiji, običajno vodoravno zadaj za pasom. Široko rezilo so radi okrasili z vrezanimi slikami, zato je bila tudi znak bogastva.'},
 winged:{img:'assets/oz2_winged.webp',name:'Krilata sulica',alt:'sulica s krilci, korzeka',era:'14.–17. stoletje',year:1380,erazem:true,
  clue:'Na lesenem drogu je ostra konica z dvema ukrivljenima krilcema ob strani.',
  fact:'Krilci ob konici sta imeli dve nalogi: preprečili sta, da bi sulica zdrsnila pregloboko, s krilcema pa je pešak lahko ujel ali odrinil nasprotnikovo orožje. Takšne sulice so nosili pešaki in stražarji na gradovih.'},
 pike:{img:'assets/oz2_pike.webp',name:'Dolgo kopje',alt:'pika, kopje pešakov',era:'15.–17. stoletje',year:1440,erazem:true,
  clue:'Zelo dolg, tanek lesen drog z majhno železno konico na vrhu.',
  fact:'Bilo je dolgo tudi pet metrov in več! En sam vojak z njim ni mogel veliko, zato so se pešaki postavili v tesno skupino in kopja usmerili naprej kot jež bodice. Proti taki steni konic konjeniki niso mogli. Slavni so bili predvsem švicarski pešaki.'},
 rapier:{img:'assets/oz2_rapier.webp',name:'Rapir',alt:'meč za sabljanje',era:'16.–17. stoletje',year:1550,
  clue:'Dolgo, zelo tanko rezilo. Roko ščitijo kovinski obroči in lok čez členke.',
  fact:'Rapir ni bil meč za vojsko, ampak za plemiče in meščane, ki so ga nosili ob oblačilih. Z dolgim tankim rezilom so predvsem zbadali. Obroči in loki okoli ročaja so varovali roko, saj takrat niso več nosili oklepnih rokavic. Odpirale so se prve šole sabljanja.'},
 smallsword:{img:'assets/oz2_smallsword.webp',name:'Dvorni meč',alt:'smallsword, lahki meč',era:'17.–18. stoletje',year:1680,
  clue:'Tanko rezilo, roko ščiti zaobljena kovinska školjka in lok čez členke. Nima obročev.',
  fact:'Lahek meč je bil del oblačila gospodov na dvoru, podobno kot klobuk ali rokavice. Z njim so se tudi dvobojevali. Iz vaj s tem mečem se je razvil floret, ki ga še danes uporabljajo v športnem sabljanju.'}};

const OZ_GOOD=['Odlično, točno to!','Prav imaš!','Tako je, dobro opazuješ.','Natanko tako. Gremo naprej!'];
const OZ_HELM_GAME={
 items:OZ_HELMS,cls:'',title:'Predjamska<br>orožarna',introIds:['great','sallet','armet','barbuta','morion'],
 story:'<p><b>Leta 1483</b> cesarska vojska oblega Predjamski grad. Vitez Erazem Predjamski in njegovi branilci se pripravljajo na obrambo, v orožarni pa je zmeda: z vseh polic so odpadli napisi!</p><p>Orožar mojster Lenart potrebuje tvojo pomoč. Vsaki čeladi pripni napis s pravim imenom.</p>',
 howto:['Preberi namig na pergamentnem napisu.','Napis povleci pod pravo čelado. Lahko pa se ga dotakneš in nato tapneš čelado.','Uredi vse tri police in postani mojster orožar.'],
 rounds:[
  {title:'Najstarejše čelade',ids:['spangenhelm','nasal','great','hounskull'],intro:'Na prvi polici so najstarejše čelade. Preberi namige na napisih in vsakega pripni pod pravo čelado.'},
  {title:'Pešaki in vitezi',ids:['kettle','bascinet','barbuta','armet'],intro:'Druga polica! Te čelade so nosili pešaki in vitezi, nekatere tudi v Erazmovem času.'},
  {title:'Turnirji in novi časi',ids:['sallet','frog','burgonet','morion'],intro:'Zadnja polica. Tu so turnirske čelade in čelade, ki so prišle po Erazmovem času.'}],
 lines:{good:OZ_GOOD,
  bad:['Hmm, ta napis ne spada sem. Še enkrat si oglej čelado.','Ne bo držalo. Preberi namig na napisu.','Skoraj! Primerjaj obliko čelade z opisom.','Ta ne. Poglej, kakšen obraz ima čelada.'],
  hint:'Pomagam ti: napis, ki se sveti, spada pod čelado, ki se sveti.',pick:'Dobro. Zdaj tapni čelado, pod katero spada ta napis.',pickStall:'Dobro. Zdaj izberi napis za to čelado.'},
 stallAria:'Čelada brez napisa',round:'Polica',roundDone:'Polica',next:'Na naslednjo polico',trayLabel:'Napisi, ki so padli s polic',
 lastSay:'Vse police so urejene! Orožarna je pripravljena na obleganje.',nextSay:'Polica je urejena! Pojdiva k naslednji.',
 stars:[1,4],timelineH:'Čelade skozi stoletja',legend:'Čelade, ki so jih poznali v Erazmovem času',
 msg:{3:'Brezhibno! Mojster Lenart ti bo predal ključe orožarne. Erazmovi branilci so pripravljeni.',2:'Dobro opravljeno! Še malo vaje, pa boš pravi mojster orožar.',1:'Orožarna je urejena! Igraj še enkrat in poskusi z manj napakami.'}};
const OZ_WEAPON_GAME={
 items:OZ_WEAPONS,cls:' oz-weapons',title:'Predjamska<br>orožarna II',introIds:['viking','rondel','crossbow','sablja','arming'],
 story:'<p><b>Leta 1483</b> cesarska vojska oblega Predjamski grad. Mojster Lenart je v skrinji našel še orožje, ki ga je treba obesiti na stojala, a z vseh stojal so odpadli napisi!</p><p>Vsakemu orožju pripni napis s pravim imenom.</p>',
 howto:['Preberi namig na pergamentnem napisu.','Napis povleci pod pravo orožje. Lahko pa se ga dotakneš in nato tapneš orožje.','Uredi obe stojali in postani mojster orožar.'],
 rounds:[
  {title:'Meči in bodala',ids:['viking','arming','crossbow','rondel','cinquedea'],intro:'Na prvem stojalu so meči, bodala in samostrel. Preberi namige na napisih in vsakega pripni pod pravo orožje.'},
  {title:'Kopja in novi meči',ids:['sablja','winged','pike','rapier','smallsword'],intro:'Drugo stojalo! Tu so kopja pešakov in meči, ki so jih nosili tudi po Erazmovem času. Pazljivo primerjaj ročaje.'}],
 lines:{good:OZ_GOOD,
  bad:['Hmm, ta napis ne spada sem. Še enkrat si oglej orožje.','Ne bo držalo. Preberi namig na napisu.','Skoraj! Primerjaj obliko rezila z opisom.','Ta ne. Poglej ščitnik in ročaj.'],
  hint:'Pomagam ti: napis, ki se sveti, spada pod orožje, ki se sveti.',pick:'Dobro. Zdaj tapni orožje, kamor spada ta napis.',pickStall:'Dobro. Zdaj izberi napis za to orožje.'},
 stallAria:'Orožje brez napisa',round:'Stojalo',roundDone:'Stojalo',next:'Na naslednje stojalo',trayLabel:'Napisi, ki so padli s stojal',
 lastSay:'Vse orožje ima svoj napis! Orožarna je pripravljena na obleganje.',nextSay:'Stojalo je urejeno! Pojdiva k naslednjemu.',
 stars:[2,6],timelineH:'Orožje skozi stoletja',legend:'Orožje, ki so ga poznali v Erazmovem času',
 msg:{3:'Brezhibno! Mojster Lenart ti bo predal ključe orožarne. Erazmovi branilci so oboroženi.',2:'Dobro opravljeno! Še malo vaje, pa boš pravi mojster orožar.',1:'Orožarna je urejena! Igraj še enkrat in poskusi z manj napakami.'}};
const OZ_MAGNET=70,OZ_EDGE=60; // px: kako daleč od predmeta napis še »prime«; rob za samodejno drsenje

export function startArmory(host,opts){return OZ_run(host,opts,OZ_HELM_GAME);}
export function startArmory2(host,opts){return OZ_run(host,opts,OZ_WEAPON_GAME);}

function OZ_run(host,{sfx=()=>{},onWin=()=>{}}={},G){
 const ITEMS=G.items,ROUNDS=G.rounds,LINES=G.lines;
 const intro=G.introIds.map(id=>'<img src="'+ITEMS[id].img+'" alt="">').join('');
 const done1=G.roundDone==='Stojalo'?'urejeno':'urejena';
 host.innerHTML='<div class="oz'+G.cls+'">'+
  '<section class="oz-intro" data-s="intro"><div class="oz-kicker">Predjamski grad · leto 1483</div><h3 class="oz-title">'+G.title+'</h3><div class="oz-intro-helms" aria-hidden="true">'+intro+'</div>'+
   '<div class="oz-scroll">'+G.story+'<ol class="oz-howto">'+G.howto.map(t=>'<li>'+t+'</li>').join('')+'</ol></div>'+
   '<button class="oz-btn" data-a="start" type="button">Vstopi v orožarno</button></section>'+
  '<section class="oz-game" data-s="game" hidden><header class="oz-hud"><div class="oz-hud-left"><div class="oz-hud-round"></div><h3 class="oz-hud-title"></h3></div><div class="oz-hud-right"><div class="oz-pips" aria-hidden="true"></div><div class="oz-stat">Napake: <b class="oz-mistakes">0</b></div></div></header>'+
   '<div class="oz-speech" aria-live="polite"><span class="oz-speech-who">Mojster Lenart:</span><span class="oz-speech-text"></span></div>'+
   '<div class="oz-shelf"></div><div class="oz-tray-label">'+G.trayLabel+'</div><div class="oz-tray"></div></section>'+
  '<section class="oz-end" data-s="end" hidden><div class="oz-kicker">Orožarna je urejena</div><div class="oz-stars"></div><h3 class="oz-rank"></h3><p class="oz-end-msg"></p>'+
   '<div class="oz-end-actions"><button class="oz-btn" data-a="win" type="button">Naprej →</button><button class="oz-btn ghost" data-a="again" type="button">Igraj znova</button></div>'+
   '<h4 class="oz-timeline-h">'+G.timelineH+'</h4><div class="oz-legend"><i></i> '+G.legend+'</div><ol class="oz-timeline"></ol></section>'+
  '<div class="oz-fact" hidden role="dialog" aria-modal="true" aria-labelledby="ozFactName"><div class="oz-fact-body"><div class="oz-fact-top"><img alt=""><div><div class="oz-fact-ok">Pravilno!</div><h3 id="ozFactName"></h3><div class="oz-fact-alt"></div><div class="oz-chips"></div></div></div><p class="oz-fact-text"></p><button class="oz-btn" data-a="fact" type="button">Naprej</button></div></div>'+
  '</div>';
 const root=host.querySelector('.oz'),q=s=>root.querySelector(s),shelf=q('.oz-shelf'),tray=q('.oz-tray'),fact=q('.oz-fact');
 const scroller=host.closest('#modal')||document.scrollingElement;
 const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const st={round:0,mistakes:0,placed:new Set(),tries:{},selPlaque:null,selStall:null};
 const cleanups=[];let alive=true;
 const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
 const pickLine=a=>a[Math.random()*a.length|0];
 const toTop=()=>{const r=root.getBoundingClientRect(),s=scroller.getBoundingClientRect?.()||{top:0};scroller.scrollBy({top:r.top-s.top-8,behavior:reduceMotion?'auto':'smooth'});};
 function say(t,mood=''){q('.oz-speech-text').textContent=t;const s=q('.oz-speech');s.classList.remove('good','bad');if(mood)s.classList.add(mood);}
 function show(id){root.querySelectorAll('[data-s]').forEach(s=>s.hidden=s.dataset.s!==id);toTop();}
 function startGame(){st.round=0;st.mistakes=0;q('.oz-mistakes').textContent='0';show('game');startRound();}
 function startRound(){const r=ROUNDS[st.round];st.placed=new Set();st.tries={};clearSel();
  q('.oz-hud-round').textContent=G.round+' '+(st.round+1)+' od '+ROUNDS.length;q('.oz-hud-title').textContent=r.title;
  q('.oz-pips').innerHTML=ROUNDS.map((_,i)=>'<span class="oz-pip'+(i<st.round?' done':'')+'"></span>').join('');q('.oz-tray-label').hidden=false;say(r.intro);
  shelf.innerHTML='';for(const id of shuffle(r.ids)){const b=document.createElement('button');b.type='button';b.className='oz-stall';b.dataset.id=id;b.setAttribute('aria-label',G.stallAria);
   b.innerHTML='<div class="oz-stall-img"><img src="'+ITEMS[id].img+'" alt="" draggable="false"></div><div class="oz-slot">pripni napis</div>';b.addEventListener('click',()=>onStall(id));shelf.append(b);}
  tray.innerHTML='';for(const id of shuffle(r.ids)){const h=ITEMS[id],p=document.createElement('button');p.type='button';p.className='oz-plaque';p.dataset.id=id;
   p.innerHTML='<span class="oz-plaque-name">'+h.name+'</span><span class="oz-plaque-clue">'+h.clue+'</span>';attachDrag(p);
   p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onPlaque(id);}});tray.append(p);}}
 const stallEl=id=>shelf.querySelector('.oz-stall[data-id="'+id+'"]'),plaqueEl=id=>tray.querySelector('.oz-plaque[data-id="'+id+'"]');
 function clearSel(){st.selPlaque=st.selStall=null;root.querySelectorAll('.oz-plaque.selected,.oz-stall.selected').forEach(e=>e.classList.remove('selected'));shelf.classList.remove('picking');}
 function onPlaque(id){if(st.placed.has(id))return;if(st.selStall){const s=st.selStall;clearSel();attempt(id,s);return;}if(st.selPlaque===id){clearSel();return;}
  clearSel();st.selPlaque=id;plaqueEl(id).classList.add('selected');shelf.classList.add('picking');sfx('click');say(LINES.pick);}
 function onStall(id){if(st.placed.has(id))return;if(st.selPlaque){const p=st.selPlaque;clearSel();attempt(p,id);return;}if(st.selStall===id){clearSel();return;}
  clearSel();st.selStall=id;stallEl(id).classList.add('selected');sfx('click');say(LINES.pickStall);}
 function attempt(pid,sid){const s=stallEl(sid),p=plaqueEl(pid);
  if(pid===sid){st.placed.add(sid);root.querySelectorAll('.hint').forEach(e=>e.classList.remove('hint'));s.classList.add('filled');s.setAttribute('aria-label',ITEMS[sid].name);
   s.querySelector('.oz-slot').textContent=ITEMS[sid].name;p.remove();sfx('chime');say(pickLine(LINES.good),'good');openFact(sid);return;}
  st.mistakes++;q('.oz-mistakes').textContent=st.mistakes;st.tries[sid]=(st.tries[sid]||0)+1;
  for(const el of [s,p]){el.classList.remove('oz-shake');void el.offsetWidth;el.classList.add('oz-shake');}sfx('error');try{navigator.vibrate?.(120);}catch{}
  if(st.tries[sid]>=2){s.classList.add('hint');plaqueEl(sid)?.classList.add('hint');say(LINES.hint,'bad');}else say(pickLine(LINES.bad),'bad');}
 // ---------- Vlečenje napisov (miška in prst) ----------
 // Letak z imenom lebdi nad prstom; magnet prime najbližji predmet; ob robu okna se vsebina sama premika.
 function nearestStall(x,y){let best=null,bd=Infinity;shelf.querySelectorAll('.oz-stall:not(.filled)').forEach(s=>{const r=s.getBoundingClientRect(),dx=Math.max(r.left-x,0,x-r.right),dy=Math.max(r.top-y,0,y-r.bottom),d=Math.hypot(dx,dy);if(d<bd){bd=d;best=s;}});return bd<=OZ_MAGNET?best:null;}
 function flyGhost(g,x,y,ms){const from=g.style.transform,to='translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%) rotate(0deg)';g.style.transform=to;if(reduceMotion)return Promise.resolve();return g.animate([{transform:from},{transform:to}],{duration:ms,easing:'cubic-bezier(.2,.8,.3,1)'}).finished.catch(()=>{});}
 function attachDrag(p){let d=null;
  const place=()=>{d.ghost.style.transform='translate3d('+d.x+'px,'+d.y+'px,0) translate(-50%,'+(d.touch?'calc(-100% - 18px)':'-50%')+') rotate('+d.rot.toFixed(1)+'deg)';};
  const overTray=()=>{const r=tray.getBoundingClientRect();return getComputedStyle(tray).position==='sticky'&&d.y>=r.top&&d.y<=r.bottom;};
  const retarget=()=>{const s=overTray()?null:nearestStall(d.x,d.y);if(s!==d.target){d.target?.classList.remove('drop-over');d.target=s;s?.classList.add('drop-over');}};
  const view=()=>{const r=scroller.getBoundingClientRect?.();return r&&scroller!==document.scrollingElement?{top:r.top,bottom:r.bottom}:{top:0,bottom:innerHeight};};
  const autoScroll=()=>{if(!d||!d.ghost)return;const v=view();if(!d.armed&&d.y>v.top+OZ_EDGE*1.5&&d.y<v.bottom-OZ_EDGE*1.5)d.armed=true;
   if(d.armed){let s=0;if(d.y<v.top+OZ_EDGE)s=-Math.ceil((v.top+OZ_EDGE-d.y)/5);else if(d.y>v.bottom-OZ_EDGE)s=Math.ceil((d.y-(v.bottom-OZ_EDGE))/5);if(s){scroller.scrollBy(0,s);retarget();}}
   d.raf=requestAnimationFrame(autoScroll);};
  p.addEventListener('pointerdown',e=>{if(d||(e.pointerType==='mouse'&&e.button!==0))return;d={sx:e.clientX,sy:e.clientY,x:e.clientX,y:e.clientY,rot:0,ghost:null,target:null,touch:e.pointerType!=='mouse',pid:e.pointerId};try{p.setPointerCapture(e.pointerId);}catch{}});
  p.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.pid)return;
   if(!d.ghost){if(Math.hypot(e.clientX-d.sx,e.clientY-d.sy)<8)return;clearSel();d.ghost=document.createElement('div');d.ghost.className='oz-drag-ghost';d.ghost.textContent=ITEMS[p.dataset.id].name;document.body.append(d.ghost);
    document.body.classList.add('oz-dragging');p.classList.add('dragging-src');shelf.classList.add('picking');sfx('click');d.raf=requestAnimationFrame(autoScroll);}
   const vx=e.clientX-d.x;d.x=e.clientX;d.y=e.clientY;d.rot=Math.max(-7,Math.min(7,d.rot*.7+vx*.5));place();retarget();});
  const finish=async e=>{if(!d||e.pointerId!==d.pid)return;const cur=d;d=null;cancelAnimationFrame(cur.raf);
   if(!cur.ghost){if(e.type==='pointerup')onPlaque(p.dataset.id);return;}
   document.body.classList.remove('oz-dragging');shelf.classList.remove('picking');const target=e.type==='pointerup'?cur.target:null;cur.target?.classList.remove('drop-over');const id=p.dataset.id;
   if(target&&target.dataset.id===id){const r=target.querySelector('.oz-slot').getBoundingClientRect();await flyGhost(cur.ghost,r.left+r.width/2,r.top+r.height/2,220);cur.ghost.remove();if(alive)attempt(id,id);return;}
   if(target)attempt(id,target.dataset.id);const r=p.getBoundingClientRect();await flyGhost(cur.ghost,r.left+r.width/2,r.top+r.height/2,320);cur.ghost.remove();p.classList.remove('dragging-src');};
  p.addEventListener('pointerup',finish);p.addEventListener('pointercancel',finish);
  p.addEventListener('lostpointercapture',e=>{if(d&&d.ghost)finish({type:'pointercancel',pointerId:e.pointerId});});
  cleanups.push(()=>{if(d?.ghost){cancelAnimationFrame(d.raf);d.ghost.remove();document.body.classList.remove('oz-dragging');}});}
 // ---------- Zanimivost (okno v podigri, ne zapre igre) ----------
 function openFact(id){const h=ITEMS[id];fact.querySelector('img').src=h.img;q('#ozFactName').textContent=h.name;q('.oz-fact-alt').textContent=h.alt;
  q('.oz-chips').innerHTML='<span class="oz-chip">'+h.era+'</span>'+(h.erazem?'<span class="oz-chip erazem">Erazmov čas</span>':'');q('.oz-fact-text').textContent=h.fact;fact.hidden=false;q('[data-a=fact]').focus({preventScroll:true});}
 function closeFact(){if(fact.hidden)return;fact.hidden=true;if(st.placed.size===ROUNDS[st.round].ids.length)roundDone();}
 // Esc zapre le zanimivost, ne cele igre.
 const esc=e=>{if(e.key==='Escape'&&!fact.hidden){e.preventDefault();e.stopImmediatePropagation();closeFact();}};
 document.addEventListener('keydown',esc,true);cleanups.push(()=>document.removeEventListener('keydown',esc,true));
 function roundDone(){sfx('success');const last=st.round===ROUNDS.length-1;q('.oz-pips').children[st.round].classList.add('done');q('.oz-tray-label').hidden=true;
  say(last?G.lastSay:G.nextSay,'good');
  tray.innerHTML='<div class="oz-round-done"><h4>'+G.roundDone+' '+(st.round+1)+' je '+done1+'!</h4><button class="oz-btn" data-a="next" type="button">'+(last?'Poglej rezultat':G.next)+'</button></div>';
  const nb=tray.querySelector('[data-a=next]');nb.focus({preventScroll:true});nb.addEventListener('click',()=>{if(last)showEnd();else{st.round++;startRound();toTop();}});}
 function showEnd(){sfx('complete');const m=st.mistakes,stars=m<=G.stars[0]?3:m<=G.stars[1]?2:1,rank=['','Vajenec v orožarni','Orožarjev pomočnik','Mojster orožar'][stars];
  q('.oz-stars').innerHTML=[1,2,3].map(i=>'<span class="'+(i<=stars?'':'off')+'">★</span>').join('');q('.oz-stars').setAttribute('aria-label',stars+' od 3 zvezdic');
  q('.oz-rank').textContent=rank;q('.oz-end-msg').textContent=G.msg[stars]+' Število napak: '+m+'.';
  let html='',ev=false;for(const h of Object.values(ITEMS).sort((a,b)=>a.year-b.year)){if(!ev&&h.year>1484){html+='<li class="oz-tl event"><span class="oz-tl-era">1483–1484</span><span class="oz-tl-name">Obleganje Predjamskega gradu in Erazmova smrt</span></li>';ev=true;}
   html+='<li class="oz-tl'+(h.erazem?' erazem':'')+'"><img src="'+h.img+'" alt=""><span class="oz-tl-era">'+h.era+'</span><span class="oz-tl-name">'+h.name+'</span></li>';}
  q('.oz-timeline').innerHTML=html;show('end');}
 root.addEventListener('click',e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;
  if(a==='start'){sfx('click');startGame();}else if(a==='fact')closeFact();else if(a==='again')startGame();else if(a==='win'){stop();onWin();}});
 host.armoryDebug={get st(){return st;},attempt:(p,s)=>attempt(p,s),closeFact,get round(){return ROUNDS[st.round];},startGame}; // za samodejne preizkuse
 function stop(){alive=false;for(const f of cleanups)f();cleanups.length=0;}
 return stop;
}
