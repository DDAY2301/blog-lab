import {Tr,Trt} from './jezik.js';
// Zgodba prve igre (»Skrivnosti v skali«) v pikselnem svetu: štiri poglavja z liki, ugankami in podigrami.
//   I   Prva dostava (pred grajskimi vrati): stražar, prevzemna miza, nosač, oskrbnik, tri odkritja, dvižni most.
//   II  Stražarnica: dežurni stražar, kup drv, kamin, knjiga dežurstva, orožarni I in II.
//   III Mučilnica: ječar, črtice na steni, ječarjevi predmeti, skrivni rov, kapljice.
//   IV  Viteška soba: kronist, Erazmova pot, zgodovina ali legenda, češnje, zbirka čelad in orožja.
// createStory(api) vrne funkcije, ki jih igra (igra.js) kliče ob dejanjih; api so storitve igre (okno, zvok, prehodi ...).
import {startTunnel} from './tunnel.js';
import {startCherries} from './cherries.js';
import {startDrawbridge} from './drawbridge.js';
import {startArmory,startArmory2} from './orozarna.js';
import {startDrops} from './drops.js';
import {startWoodpile,WOOD_TYPES} from './kupdrv.js';
import {COLLECTION,COLLECTION_ERAS} from './collection.js';

export const STORY0={step:0,gq:0,dq:0,hq:0,selected:[],discoveries:[],games:[],seen:[],gear:[],wearGear:true};
export const STORY_GAMES=['drawbridge','equipment','armory2','drops'];

export function createStory(A){
 const S=A.story; // stanje zgodbe (shranjeno z igro)
 const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
 let stopGame=null;
 const stopAll=()=>{if(stopGame){const f=stopGame;stopGame=null;f();}};
 const modal=(html,o={})=>A.openModal(html,{wide:!!o.wide,onClose:stopAll});
 const closeModal=()=>A.closeModal();
 const title=(k,t,b)=>'<div class="modal-eyebrow">'+k+'</div><h2 id="modalTitle">'+t+'</h2>'+b;
 const body=()=>$('#modalBody');
 function buttons(items){const d=document.createElement('div');d.className='dialog-buttons';for(const it of items){const b=document.createElement('button');b.type='button';b.className=it.secondary?'secondary':'primary';b.textContent=it.label;b.addEventListener('click',it.action);d.append(b);}body().append(d);}
 function showPortrait(kind){const img=document.createElement('img');img.className='portrait-px';img.alt='';img.src=A.portrait(kind);body().insertBefore(img,body().querySelector('p'));}
 const beep=(t='click')=>A.sfx(t);
 const toast=t=>A.toast(t);
 const updateUI=()=>{A.save();A.refresh();};
 const approach=id=>A.focus(id);
 // Telefon: igre s časom se začnejo z gumbom »Začni« in zavzamejo ves zaslon.
 const PHONE=matchMedia('(max-width: 700px), (max-height: 500px)');
 function phoneStart(host,start){if(!PHONE.matches)return start();let stop=null;
  host.innerHTML=Tr('<button type="button" class="primary phone-start">Začni igro <span aria-hidden="true">▶</span></button>');
  host.querySelector('button').addEventListener('click',()=>{host.innerHTML='';$('#modal').classList.add('playing');$('#modal').scrollTop=0;stop=start();host.insertAdjacentHTML('beforeend',Tr('<div class="rotate-hint">Namig: obrni telefon za večjo sliko.</div>'));});
  return ()=>stop?.();}

 // ================= Poglavje I: prva dostava =================
 const quests=[[Tr('Poišči stražarja'),Tr('Stražar stoji ob mostu pred grajskimi vrati. Pogovori se z njim.')],[Tr('Pripravi zaloge'),Tr('Na seznamu sta dve vreči žita in sveženj drv. Preglej zaloge na prevzemni mizi.')],[Tr('Pokliči nosača'),Tr('Tovor je pripravljen. Pogovori se z nosačem in pospremi dostavo.')],[Tr('Poišči oskrbnika'),Tr('Sledi nosaču do grajskih vrat in se pogovori z oskrbnikom.')]];
 const entries={bridge:{symbol:'⌁',title:Tr('Most in jarek'),text:Tr('Pred glavnim vhodom sta obrambni jarek in lesen dvižni most. Tak dostop je omogočal nadzor nad prihodom v grad.')},portal:{symbol:'1583',title:Tr('Grad ima več časovnih plasti'),text:Tr('Na glavnem portalu sta letnica 1583 in iniciali I. K., povezani z Janezom Cobenzlom. Renesančni vhod je poznejši od Erazmovega obdobja. Grad se je skozi čas spreminjal.')},rock:{symbol:'◈',title:Tr('Skala in zid'),text:Tr('Predjamski grad združuje naravno skalno steno in zgrajene prostore. Opazuj razliko med nepravilno skalo ter obdelanimi kamnitimi bloki in ometom.')}};
 function guardDialog(){if(S.step===0){modal(title(Tr('STRAŽAR · GRAJSKI VHOD'),Tr('Dobrodošel, pomočnik.'),Tr('<p>»Prišel si ravno ob dostavi. Potrebujemo <strong>dve vreči žita</strong> in <strong>en sveženj drv</strong>. Preglej tovor na prevzemni mizi, potem pokliči nosača.«</p><div class="note-box">Namig: prevzemna miza je desno od mostu. Rumena puščica kaže, kam greš.</div>')));showPortrait('guard');buttons([{label:Tr('Prevzemi nalogo →'),action:()=>{S.step=1;updateUI();closeModal();toast(Tr('Nov cilj: pripravi zaloge na prevzemni mizi.'));beep('success');approach('supplies');}}]);}
  else{modal(title(Tr('STRAŽAR'),Tr('Vhod je pod nadzorom.'),Tr('<p>»Ozka pot, jarek in most nam pomagajo nadzorovati dostop. ')+(S.step===1?Tr('Tvoj tovor pa čaka na mizi.'):S.step<4?Tr('Pohiti za tovorom proti grajskim vratom.'):Tr('Hvala za pomoč pri dostavi. V stražarnici te morda še kdo potrebuje.'))+Tr('« </p><div class="note-box">Pri vitlu ob vratih lahko poskusiš, kako je bilo stražiti dvižni most.</div>')));showPortrait('guard');buttons([{label:Tr('Nadaljuj'),action:closeModal},{label:Tr('Straži most'),secondary:true,action:()=>gameDialog('drawbridge')}]);}}
 const grainIcon='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M16 10h16l-3 8c15 12 16 26-5 26S4 30 19 18z" fill="#c4a365" stroke="#8f753f" stroke-width="2"/><path d="M16 17h16M24 23v14m-5-10 5 4 5-4m-9 6 4 3 4-3" fill="none" stroke="#806a37" stroke-width="2"/></svg>';
 const woodIcon='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="m7 22 27-9 7 10-28 10zM8 33l28-9 5 10-28 10zM8 10l25-8 7 10-27 9z" fill="#9b6d3e" stroke="#684c2e" stroke-width="2"/><path d="m23 7 6 29M18 10l7 29" fill="none" stroke="#dbbe73" stroke-width="3"/></svg>';
 const saltIcon='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M12 7h24l4 33H8z" fill="#b99163" stroke="#82623e" stroke-width="2"/><path d="M11 15h27M9 33h30" stroke="#5e6658" stroke-width="4"/><path d="m18 27 6-8 7 8z" fill="#e7e1ce"/></svg>';
 const supplies=[{id:'grain1',name:Tr('Vreča žita'),sub:Tr('Prva vreča'),icon:grainIcon},{id:'grain2',name:Tr('Vreča žita'),sub:Tr('Druga vreča'),icon:grainIcon},{id:'wood',name:Tr('Sveženj drv'),sub:Tr('Za kurjavo'),icon:woodIcon},{id:'salt',name:Tr('Sod soli'),sub:Tr('Ni na seznamu'),icon:saltIcon}];
 function supplyDialog(){if(S.step===0){modal(title(Tr('PREVZEMNA MIZA'),Tr('Najprej do stražarja.'),Tr('<p>Tovor je pripravljen, vendar še nimaš prevzemnega lista. Stražar ob mostu ti bo povedal, kaj potrebujejo.</p>')));buttons([{label:Tr('Poišči stražarja'),action:()=>{closeModal();approach('guard');}}]);return;}
  if(S.step>=2){modal(title(Tr('PREVZEMNA MIZA'),Tr('Tovor je pripravljen.'),Tr('<p>Izbral si dve vreči žita in en sveženj drv. ')+(S.step===2?Tr('Nosač čaka, da ga pokličeš.'):Tr('Dostava je na poti oziroma že oddana.'))+'</p>'));buttons([{label:S.step===2?Tr('Pokliči nosača'):Tr('Nadaljuj'),action:()=>{closeModal();if(S.step===2)approach('porter');}}]);return;}
  modal(title(Tr('PRVA DOSTAVA · PREVZEMNI LIST'),Tr('Kaj gre v grad?'),Tr('<p>Označi <strong>dve vreči žita</strong> in <strong>en sveženj drv</strong>. Izbiro lahko spremeniš.</p><div class="supply-list"></div><div class="supply-status" role="status"></div>')));
  for(const item of supplies){const b=document.createElement('button');b.className='supply-card';b.dataset.supply=item.id;b.innerHTML=item.icon+'<span><strong>'+item.name+'</strong><small>'+item.sub+'</small></span>';b.addEventListener('click',()=>{if(S.selected.includes(item.id))S.selected=S.selected.filter(x=>x!==item.id);else S.selected.push(item.id);renderSelection();A.save();beep();});$('.supply-list').append(b);}
  buttons([{label:Tr('Potrdi tovor →'),action:()=>{const valid=S.selected.length===3&&['grain1','grain2','wood'].every(x=>S.selected.includes(x));if(!valid){$('.supply-status').textContent=S.selected.includes('salt')?Tr('Sol ni na listu. Odstrani sod in preveri žito ter drva.'):Tr('Potrebuješ obe vreči žita in en sveženj drv.');beep('error');return;}S.step=2;updateUI();closeModal();toast(Tr('Tovor pripravljen. Pokliči nosača!'));beep('success');approach('porter');}},{label:Tr('Še malo raziščem'),secondary:true,action:closeModal}]);renderSelection();}
 function renderSelection(){$$('.supply-card').forEach(el=>{el.classList.toggle('selected',S.selected.includes(el.dataset.supply));});$('.supply-status').textContent=Tr('Označeno: ')+S.selected.length+' / 3 predmetov';}
 function porterDialog(){if(A.delivering()){toast(Tr('Nosač je na poti. Sledi mu do grajskih vrat.'));return;}
  if(S.step<2){modal(title(Tr('NOSAČ'),Tr('Kaj neseva?'),Tr('<p>»Najprej preveri seznam in pripravi tovor na mizi. Jaz bom poskrbel za prenos.«</p>')));showPortrait('porter');buttons([{label:Tr('Preglej zaloge'),action:()=>{closeModal();approach('supplies');}}]);}
  else if(S.step===2){modal(title(Tr('NOSAČ'),Tr('Vse je pripravljeno.'),Tr('<p>»Dve vreči žita in drva. Prav! Odnesel jih bom do oskrbnika pri grajskih vratih. Pridi za menoj.«</p>')));showPortrait('porter');buttons([{label:Tr('Začni dostavo →'),action:()=>{closeModal();S.step=3;updateUI();A.beginDelivery();toast(Tr('Dostava se je začela. Sledi nosaču čez most.'));beep('success');approach('steward');}}]);}
  else{modal(title(Tr('NOSAČ'),Tr('Dobra ekipa sva.'),Tr('<p>»Tovor je pri vratih. Oskrbnik naju pričakuje.«</p>')));showPortrait('porter');buttons([{label:'K oskrbniku',action:()=>{closeModal();approach('steward');}}]);}}
 function stewardDialog(){if(S.step<3){modal(title(Tr('GRAJSKA VRATA · OSKRBNIK'),Tr('Prvo opravilo te še čaka.'),Tr('<p>»Čakam dostavo. Oglasi se pri stražarju, pripravi zaloge in pokliči nosača.«</p>')));showPortrait('steward');buttons([{label:Tr('Nazaj k opravilu'),action:closeModal}]);return;}
  if(A.delivering()){toast(Tr('Počakaj trenutek, da nosač odloži tovor.'));return;}
  if(S.step===3){S.step=4;A.addRes('gold',20);updateUI();beep('complete');}
  modal(title('POGLAVJE I · OPRAVLJENO',Tr('Prva dostava je prispela.'),Tr('<div class="completion-seal">✓</div><p>Oskrbnik je prevzel zaloge. Spoznal si grajski vhod, pripravil tovor in pomagal pri dostavi.</p><div class="note-box"><strong>Tvoja odkritja: ')+S.discoveries.length+Tr(' / 3</strong><br>Pred vrati te čakajo most, letnica nad portalom in stik skale z zidom (oznake z vprašajem).</div><p class="credits">Zdaj lahko vstopiš v grad. Za vrati je stražarnica.</p>')));showPortrait('steward');
  buttons([{label:Tr('Vstopi v stražarnico →'),action:()=>{closeModal();A.enterRoom('guardroom');}},{label:Tr('Razišči še vhod'),secondary:true,action:closeModal}]);}
 function discover(id){const e=entries[id],fresh=!S.discoveries.includes(id);if(fresh){S.discoveries.push(id);A.addRes('gold',5);updateUI();beep('chime');}
  modal(title(fresh?Tr('NOVO ODKRITJE · KRONIKA'):'KRONIKA',e.title,'<p>'+e.text+'</p><div class="note-box">'+(id==='rock'?Tr('Primerjaj nepravilno skalo nad gradom z obdelanimi kamni zidu.'):id==='portal'?Tr('Je ta vhod iz istega časa kot Erazmova zgodba?'):Tr('Opazuj, kako se pot pred vhodom zoži. Zakaj je bilo to pomembno za obrambo?'))+'</div>'));buttons([{label:Tr('Shranjeno v kroniko ✓'),action:()=>{closeModal();if(fresh)toast(Tr('Odkritje: ')+S.discoveries.length+' / 3');}}]);}

 // ================= Poglavje II: stražarnica =================
 const woods=WOOD_TYPES.filter(w=>['kindling','thin','thick'].includes(w.id)),fireOrder=['kindling','thin','thick'];
 const logOptions=[{ok:false,text:Tr('Dostava: ena vreča žita in sod soli.')},{ok:true,text:Tr('Dostava: dve vreči žita in en sveženj drv.')},{ok:false,text:Tr('Dostava: dve vreči žita, sod soli in en sveženj drv.')}];
 function choiceCards(container,items,onPick){for(const item of items){const b=document.createElement('button');b.className='supply-card';b.dataset.supply=item.id;b.innerHTML=item.icon+'<span><strong>'+item.name+'</strong><small>'+item.sub+'</small></span>';b.addEventListener('click',()=>onPick(item,b));$(container).append(b);}}
 function watchmanDialog(){
  const lines=[[Tr('Dober večer, pomočnik.'),Tr('»Kamin skoraj ugaša, ponoči pa je v skalnih sobah hitro mraz. Naberi les s kupa ob kaminu in zakuri. Potem mi pomagaj še s knjigo dežurstva.«')],[Tr('Les je ob kaminu.'),Tr('»Vzemi samo les, ki bo zares gorel. Kar je mokro, se le kadi.«')],[Tr('Imaš les? Dobro.'),Tr('»Zdaj ga zloži v kamin. Žerjavica je šibka, zato pazi, kaj položiš nanjo najprej.«')],[Tr('Kako prijetna toplota!'),Tr('»Hvala. Zdaj pa še knjiga dežurstva: vanjo moramo vpisati današnjo dostavo.«')],[Tr('Mirna noč nas čaka.'),Tr('»Ogenj gori, zapisi so urejeni. Dober pomočnik si. Loputa v tleh vodi v mučilnico – ječar ti bo povedal več.«')]];
  const [t,b]=lines[S.gq];modal(title(Tr('DEŽURNI STRAŽAR · STRAŽARNICA'),t,'<p>'+b+'</p>'+(S.gq===3&&S.step<4?Tr('<div class="note-box">Dostava še ni oddana. Pred grajskimi vrati pomagaj stražarju, nosaču in oskrbniku, nato se vrni.</div>'):'')));showPortrait('watchman');
  if(S.gq===0)buttons([{label:Tr('Prevzemi nalogo →'),action:()=>{S.gq=1;updateUI();closeModal();toast(Tr('Nov cilj: naberi drva ob kaminu.'));beep('success');approach('woodpile');}}]);
  else buttons([{label:Tr('Nadaljuj'),action:()=>{closeModal();const g=goalId();if(g&&g!=='watchman')approach(g);}}]);}
 function woodpileDialog(){
  if(S.gq===0){modal(title(Tr('STRAŽARNICA · DRVA'),Tr('Kup suhih drv.'),Tr('<p>Ob kaminu je zložen les za vso noč. Dežurni stražar ti bo povedal, ali ga potrebuje.</p>')));buttons([{label:Tr('K dežurnemu stražarju'),action:()=>{closeModal();approach('watchman');}}]);return;}
  if(S.gq>=2){modal(title(Tr('STRAŽARNICA · DRVA'),Tr('Dovolj drv za vso noč.'),'<p>'+(S.gq===2?Tr('Les že nosiš v naročju. Odnesi ga do kamina.'):Tr('Kup je še vedno visok. Stražarji bodo lahko kurili do jutra.'))+'</p>'));buttons([{label:S.gq===2?'K kaminu':Tr('Nadaljuj'),action:()=>{closeModal();if(S.gq===2)approach('fireplace');}}]);return;}
  modal(title(Tr('STRAŽARNICA · KUP DRV'),Tr('Kaj bo dobro gorelo?'),'<div id="gameHost"></div>'));
  stopGame=startWoodpile($('#gameHost'),{sfx:beep,onWin:()=>{stopGame=null;S.gq=2;updateUI();closeModal();toast(Tr('Les je v naročju. Odnesi ga do kamina.'));approach('fireplace');}});
  buttons([{label:Tr('Še malo raziščem'),secondary:true,action:closeModal}]);}
 function fireplaceDialog(){
  if(S.gq<2){modal(title(Tr('STRAŽARNICA · KAMIN'),Tr('Ogenj ugaša.'),Tr('<p>V kaminu tli le še nekaj žerjavice. Brez suhega lesa bo kmalu ugasnila in stražarnica se bo ohladila.</p>')));buttons([{label:S.gq===1?'K drvom':Tr('Nadaljuj'),action:()=>{closeModal();if(S.gq===1)approach('woodpile');}}]);return;}
  if(S.gq>=3){modal(title(Tr('STRAŽARNICA · KAMIN'),Tr('Ogenj veselo prasketa.'),Tr('<p>Plameni ogrevajo prostor in osvetljujejo steno. Kamin je vzidan tik ob naravni skali.</p><div class="note-box">Postavitev kamina je idejna rekonstrukcija za igro.</div>')));buttons([{label:Tr('Nadaljuj'),action:closeModal}]);return;}
  let stack=[];const names={kindling:'treske',thin:Tr('tanka polena'),thick:Tr('debelo poleno')};
  modal(title(Tr('STRAŽARNICA · KAMIN'),Tr('Zloži ogenj.'),Tr('<p>Na šibko žerjavico zloži les <strong>v pravem vrstnem redu</strong>. Dotakni se lesa enega za drugim.</p><div class="supply-list fire-list"></div><div class="supply-status" role="status">Na žerjavici: nič</div>')));
  choiceCards('.fire-list',woods,(item,b)=>{if(stack.includes(item.id))return;stack.push(item.id);b.classList.add('selected');beep('logs');
   if(stack[stack.length-1]!==fireOrder[stack.length-1]){$('.supply-status').textContent=item.id==='thick'?Tr('Debelo poleno je zadušilo žerjavico. Velik les potrebuje vročino manjših koščkov. Poskusi znova.'):Tr('Ogenj se ne prime dobro. Začni z najdrobnejšim lesom.');beep('error');stack=[];$$('.fire-list .supply-card').forEach(el=>el.classList.remove('selected'));b.classList.add('wrong');setTimeout(()=>b.classList.remove('wrong'),700);return;}
   $('.supply-status').textContent=Tr('Na žerjavici: ')+stack.map(x=>names[x]).join(' → ');
   if(stack.length===3){S.gq=3;updateUI();beep('whoosh');setTimeout(()=>{closeModal();toast(S.step<4?Tr('Ogenj gori! Ko oddaš dostavo, jo vpiši v knjigo.'):Tr('Ogenj gori! Zdaj vpiši dostavo v knjigo dežurstva.'));approach('duty');},700);}});
  buttons([{label:Tr('Še ne'),secondary:true,action:closeModal}]);}
 function dutyDialog(){
  if(S.gq<3){modal(title(Tr('STRAŽARNICA · DEŽURSTVO'),Tr('Sledi na pergamentu.'),Tr('<p>Na mizi so pergament, pero in posoda za črnilo. Tukaj stražar vodi zapiske o dežurstvu.</p>')));buttons([{label:Tr('Nadaljuj'),action:closeModal}]);return;}
  if(S.gq===4){modal(title(Tr('KNJIGA DEŽURSTVA'),Tr('Tvoj vpis je tukaj.'),Tr('<p>Na pergamentu je s svežim črnilom zapisano: <em>»Dostava: dve vreči žita in en sveženj drv.«</em></p>')));buttons([{label:Tr('Nadaljuj'),action:closeModal}]);return;}
  if(S.step<4){modal(title(Tr('KNJIGA DEŽURSTVA'),Tr('Dostava še ni prispela.'),Tr('<p>Knjiga je odprta pri današnjem dnevu. Dostava še ni oddana oskrbniku, zato je še ne moreš vpisati.</p>')));buttons([{label:Tr('Ven pred vrata'),action:()=>{closeModal();A.enterRoom('world');}},{label:Tr('Ostani še malo'),secondary:true,action:closeModal}]);return;}
  modal(title(Tr('KNJIGA DEŽURSTVA'),Tr('Kaj je danes prispelo v grad?'),Tr('<p>Izberi pravi vpis. Spomni se, kaj si naložil nosaču.</p><div class="log-options"></div><div class="supply-status" role="status"></div>')));
  for(const opt of logOptions){const b=document.createElement('button');b.className=Tr('supply-card log-option');b.textContent=opt.text;b.addEventListener('click',()=>{if(!opt.ok){b.classList.add('wrong');$('.supply-status').textContent=Tr('Tega ni bilo na prevzemnem listu. Poskusi znova.');beep('error');return;}b.classList.add('selected');beep('success');S.gq=4;A.addRes('gold',25);updateUI();setTimeout(guardroomDone,800);});$('.log-options').append(b);}
  buttons([{label:Tr('Še ne'),secondary:true,action:closeModal}]);}
 function guardroomDone(){beep('complete');modal(title(Tr('POGLAVJE II · OPRAVLJENO'),Tr('Stražarnica je topla.'),Tr('<div class="completion-seal">✓</div><p>Zakuril si ogenj in zapisal dostavo v knjigo dežurstva. Dežurni stražar lahko mirno začne nočno stražo.</p><div class="note-box">Loputa v tleh je zdaj odklenjena – pod njo te čaka mučilnica.<br>Pri stojalu in skrinji te čakata še orožarni mojstra Lenarta (★).</div>')));buttons([{label:Tr('Odpri loputo →'),action:()=>{closeModal();approach('hatch');}},{label:Tr('Ostani v stražarnici'),secondary:true,action:closeModal}]);}

 // ================= Poglavje III: mučilnica =================
 function jailerDialog(){
  const lines=[[Tr('Kdo prihaja po stopnicah?'),Tr('»Si prišel skozi loputo iz stražarnice? Tu doli je hladno in tiho. Ključ vrat na vrhu stopnic sem skril v skrivnem rovu pod gradom – v rovu, po katerem so nekoč Erazmu nosili hrano, ko je bil grad oblegan. Rov pokažem le tistemu, ki zna brati kamen in razume to sobo. Začni pri črticah na steni.«')],[Tr('Kamen si zapomni vse.'),Tr('»Črtice so ob verigah na steni. Preštej jih natančno.«')],[Tr('Na moji mizi …'),Tr('»… so trije predmeti iz starih časov. Povej mi, čemu je služil kateri.«')],[Tr('Zdaj si pripravljen.'),Tr('»Za kletko je razpoka v skali. Vzemi baklo in tri zaloge odnesi do izhoda. Pazi, da ti bakla ne ugasne – po poti najdeš polena.«')],[Tr('Čelada ti pristoji.'),Tr('»Rov si prehodil kot pravi grajski sel. Stopnice desno zgoraj vodijo v Erazmovo viteško sobo.«')]];
  const [t,b]=lines[S.dq];modal(title(Tr('JEČAR · MUČILNICA'),t,'<p>'+b+'</p>'));showPortrait('jailer');
  if(S.dq===0)buttons([{label:Tr('Preštel bom črtice →'),action:()=>{S.dq=1;updateUI();closeModal();toast(Tr('Nov cilj: preštej črtice na steni.'));beep('success');approach('tally');}}]);
  else{const g=goalId();buttons([{label:Tr('Nadaljuj'),action:()=>{closeModal();if(g&&g!=='jailer')approach(g);}}]);}}
 function tallySvg(){let s='<svg class="tally" viewBox="0 0 470 96" aria-label="Vrezane črtice na kamniti steni">',x=14;
  for(let g=0;g<8;g++){const n=g<7?5:3,y=g%2?14:20;for(let i=0;i<Math.min(4,n);i++)s+='<line x1="'+(x+i*10)+'" y1="'+y+'" x2="'+(x+i*10+2)+'" y2="'+(y+62)+'"/>';if(n===5)s+='<line x1="'+(x-6)+'" y1="'+(y+50)+'" x2="'+(x+38)+'" y2="'+(y+14)+'"/>';x+=n===5?58:0;}
  return s+'</svg>';}
 function tallyDialog(){beep('chains');
  if(S.dq<1){modal(title(Tr('MUČILNICA · STENA'),Tr('Vrezane črtice.'),Tr('<p>V kamnu ob verigah so vrezane črtice. Ječar ti bo povedal, kaj pomenijo.</p>')));buttons([{label:Tr('K ječarju'),action:()=>{closeModal();approach('jailer');}}]);return;}
  if(S.dq>1){modal(title(Tr('MUČILNICA · STENA'),'38 dni.',Tr('<p>Zapornik je v kamen vrezal 38 dni. Erazma so v gradu oblegali več kot leto dni – če bi štel tako, bi potreboval več kot 73 skupin po pet črtic.</p>')));buttons([{label:Tr('Nadaljuj'),action:closeModal}]);return;}
  modal(title(Tr('MUČILNICA · STENA'),Tr('Koliko dni je preštel?'),Tr('<p>Zapornik je vsak dan v kamen vrezal eno črtico. Peti dan je štiri črtice prečrtal. Koliko dni je bil zaprt?</p>')+tallySvg()+'<div class="log-options tally-options"></div><div class="supply-status" role="status"></div>'));
  for(const n of [33,38,40,43]){const b=document.createElement('button');b.className=Tr('supply-card log-option');b.textContent=n+' dni';b.addEventListener('click',()=>{
   if(n!==38){b.classList.add('wrong');$('.supply-status').textContent=Tr('Ni še prav. Vsaka prečrtana skupina pomeni pet dni – preštej skupine in dodaj posamezne črtice.');beep('error');return;}
   S.dq=2;updateUI();beep('chime');
   body().innerHTML=title(Tr('MUČILNICA · STENA'),Tr('Pravilno: 38 dni.'),Tr('<p>Sedem skupin po pet in še tri črtice. Tako so ljudje šteli dneve brez koledarja.</p><div class="note-box"><strong>Erazem Predjamski</strong> je bil v tem gradu oblegan več kot leto dni. Če bi štel tako kot ta zapornik, bi na steno vrezal več kot 73 skupin po pet črtic.</div>'));
   buttons([{label:Tr('K ječarjevi mizi →'),action:()=>{closeModal();approach('tools');}}]);});$('.tally-options').append(b);}
  buttons([{label:Tr('Še ne'),secondary:true,action:closeModal}]);}
 const chainIcon='<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="#5c5f62" stroke-width="4"><ellipse cx="12" cy="12" rx="6" ry="9"/><ellipse cx="24" cy="24" rx="6" ry="9" transform="rotate(90 24 24)"/><ellipse cx="36" cy="36" rx="6" ry="9"/></g></svg>';
 const stocksIcon='<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="16" width="40" height="16" rx="2" fill="#8a5d33" stroke="#5e4029" stroke-width="2"/><line x1="4" y1="24" x2="44" y2="24" stroke="#5e4029" stroke-width="2"/><circle cx="15" cy="24" r="4" fill="#2a1c12"/><circle cx="33" cy="24" r="4" fill="#2a1c12"/><rect x="10" y="32" width="4" height="12" fill="#5e4029"/><rect x="34" y="32" width="4" height="12" fill="#5e4029"/></svg>';
 const sealIcon='<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="20" y="4" width="8" height="18" rx="3" fill="#6b4a2e"/><circle cx="24" cy="32" r="12" fill="#a8282d" stroke="#7a1a1f" stroke-width="2"/><path d="M18 32h12M24 26v12" stroke="#e8c27a" stroke-width="2.5"/></svg>';
 const TOOLS=[{name:Tr('Verige'),icon:chainIcon,ans:0},{name:Tr('Klada'),icon:stocksIcon,ans:1},{name:Tr('Sodnikov pečat'),icon:sealIcon,ans:2}],TOOL_SHORT=[Tr('Prikleni zapornika'),Tr('Javno sramotenje'),Tr('Potrdi sodbo')];
 // Uganka »poveži vse, nato preveri«: igra pove le, koliko odgovorov je pravilnih; po dveh poskusih označi eno napačno vrstico.
 function matchPuzzle(rows,opts,onSolved){
  const pick=rows.map(()=>null),host=$('.match-list'),els=[];let tries=0;const status=t=>{$('.supply-status').textContent=t;};
  rows.forEach((r,ri)=>{const row=document.createElement('div');row.className='match-row';row.innerHTML='<div class="match-q">'+r.html+'</div><div class="match-opts" role="group"></div>';
   opts.forEach((o,oi)=>{const b=document.createElement('button');b.className='match-opt';b.textContent=o;b.setAttribute('aria-pressed','false');
    b.addEventListener('click',()=>{pick[ri]=oi;row.querySelectorAll('.match-opt').forEach((x,xi)=>{x.classList.toggle('selected',xi===oi);x.setAttribute('aria-pressed',String(xi===oi));});row.classList.remove('wrong');status(Tr('Izbrano: ')+pick.filter(x=>x!==null).length+' / '+rows.length);beep();});
    row.querySelector('.match-opts').append(b);});host.append(row);els.push(row);});
  status(Tr('Izbrano: 0 / ')+rows.length);
  buttons([{label:Tr('Preveri odgovore'),action:()=>{
   if(pick.includes(null)){status(Tr('Najprej izberi odgovor v vsaki vrstici.'));beep('error');return;}
   const ok=pick.filter((p,i)=>p===rows[i].ans).length;if(ok===rows.length){beep('success');onSolved();return;}
   tries++;beep('error');host.classList.remove('shake');void host.offsetWidth;host.classList.add('shake');
   if(tries>=2){const w=rows.findIndex((r,i)=>pick[i]!==r.ans);els[w].classList.add('wrong');status(Tr('Pravilnih: ')+ok+' od '+rows.length+Tr('. Namig: označena vrstica še ni prava.'));}
   else status(Tr('Pravilnih: ')+ok+' od '+rows.length+Tr('. Ne povem, katerih – premisli in popravi.'));}},{label:Tr('Še ne'),secondary:true,action:closeModal}]);}
 function toolsDialog(){
  if(S.dq<2){modal(title(Tr('MUČILNICA · JEČARJEVA MIZA'),Tr('Trije stari predmeti.'),Tr('<p>Na mizi ležijo verige, lesena klada in pečat. Ječar te bo vprašal o njih, ko bo čas.</p>')));buttons([{label:Tr('Nadaljuj'),action:closeModal}]);return;}
  if(S.dq>2){modal(title(Tr('MUČILNICA · JEČARJEVA MIZA'),Tr('Pravo nekoč in danes.'),Tr('<p>Verige so zadrževale zapornika, v kladi so obsojenca javno sramotili, pečat pa je potrdil sodbo sodišča. Danes je mučenje prepovedano, vsak pa ima pravico do poštenega sojenja.</p>')));buttons([{label:Tr('Nadaljuj'),action:closeModal}]);return;}
  modal(title(Tr('MUČILNICA · JEČARJEVA MIZA'),Tr('Čemu je služil kateri predmet?'),Tr('<p>Vsakemu predmetu izberi namen, nato <strong>preveri vse hkrati</strong>.</p><div class="match-list"></div><div class="supply-status" role="status"></div>')));
  matchPuzzle(TOOLS.map(t=>({html:t.icon+'<strong>'+t.name+'</strong>',ans:t.ans})),TOOL_SHORT,()=>{S.dq=3;updateUI();beep('chime');
   body().innerHTML=title(Tr('MUČILNICA · JEČARJEVA MIZA'),Tr('Vse si prepoznal.'),Tr('<p>Verige, klada in sodnikov pečat pripovedujejo, kako so nekoč kaznovali. V 16. stoletju so sodišča mučenje pri zasliševanju ponekod še dovoljevala.</p><div class="note-box"><strong>Danes je drugače:</strong> mučenje je prepovedano, vsak pa ima pravico do poštenega sojenja.</div><p>Ječar prikima: »Zdaj si pripravljen za rov.«</p>'));
   buttons([{label:'K razpoki v skali →',action:()=>{closeModal();approach('tunnel');}}]);});}
 function tunnelDialog(){
  if(S.dq<3){modal(title(Tr('MUČILNICA · RAZPOKA'),Tr('Temna razpoka v skali.'),Tr('<p>Za kletko se v skali odpira ozka razpoka. Iz nje veje hladen zrak. Brez bakle in ječarjevega dovoljenja ne greš noter.</p>')));buttons([{label:Tr('Nadaljuj'),action:closeModal}]);return;}
  if(S.dq>3){modal(title(Tr('MUČILNICA · RAZPOKA'),Tr('Skrivni rov.'),Tr('<p>Po tem rovu so po pripovedovanju Erazmovi ljudje skrivaj nosili hrano v oblegani grad. Ti si ga že prehodil.</p>')));buttons([{label:Tr('Še enkrat skozi rov'),action:()=>playTunnel(true)},{label:Tr('Nadaljuj'),secondary:true,action:closeModal}]);return;}
  playTunnel(false);}
 function playTunnel(replay){
  modal(title(Tr('PODIGRA · SKRIVNI ROV'),replay?Tr('Še enkrat skozi temo.'):Tr('Prinesi zaloge skozi temo.'),Tr('<p>Poberi <strong>kruh, češnje in vrč vode</strong> ter jih odnesi do <strong>ključa</strong>. Bakla počasi dogoreva – polena jo podaljšajo. Premikaš se s puščicami ali WASD, na telefonu z gumbi ali potegom.</p>')+(replay?Tr('<p class="credits">Rov je vsakič drugačen. Ponovna igra ne spremeni napredka.</p>'):'')+'<div id="tunnelHost"></div>'));
  stopGame=phoneStart($('#tunnelHost'),()=>startTunnel($('#tunnelHost'),{sfx:beep,onWin:()=>{stopGame=null;if(!replay){finishDungeon();return;}
   beep('chime');modal(title(Tr('PODIGRA · SKRIVNI ROV'),Tr('Spet si prišel skozi!'),Tr('<div class="completion-seal">★</div><p>Zaloge so znova na varnem. Erazmovi ljudje so po pripovedovanju to pot prehodili velikokrat.</p>')));buttons([{label:Tr('Še enkrat'),action:()=>playTunnel(true)},{label:Tr('Nadaljuj'),secondary:true,action:closeModal}]);}}));}
 function finishDungeon(){beep('chest');S.dq=4;if(!S.gear.includes('helmet'))S.gear.push('helmet');A.addRes('gold',40);A.addRes('meat',20);updateUI();beep('complete');
  modal(title(Tr('POGLAVJE III · OPRAVLJENO'),Tr('Ključ in čelada sta tvoja.'),'<div class="reward">'+gearIcon('helmet')+Tr('<span><strong>Nova oprema: čelada</strong><small>1 od 3 kosov viteške opreme · tvoj lik jo zdaj nosi</small></span></div><p>Prebral si kamen, prepoznal ječarjeve predmete in skozi temni rov prinesel zaloge. Ječar ti v zahvalo izroči ključ stopnic in staro čelado.</p><div class="note-box">Pod Predjamskim gradom so res jame in rovi. Pripoved pravi, da so Erazmu po njih skrivaj nosili hrano, ko so grad oblegali.</div>')));
  buttons([{label:Tr('V viteško sobo →'),action:()=>{closeModal();approach('stairsHall');}},{label:Tr('Poglej opremo'),secondary:true,action:showGear}]);}

 // ================= Poglavje IV: viteška soba =================
 function chroniclerDialog(){
  const lines=[[Tr('Dobrodošel v Erazmovi dvorani.'),Tr('»Pripravljam razstavo o Erazmu Predjamskem, vitezu, ki je pred več kot sto leti tu kljuboval cesarski vojski. A zapisi so premešani, tablice pa mešajo zgodovino z legendami. Pomagaj mi – in na koncu ti pokažem Erazmov meč in oklep.«')],[Tr('Najprej zapisi.'),Tr('»Na moji mizi ležijo zapisi o Erazmovem življenju. Razvrsti jih od najstarejšega do zadnjega.«')],[Tr('Zdaj tablice.'),Tr('»Pri kaminu so tablice. Nekatere povedo, kar piše v starih listinah, druge pa, kar ljudje pripovedujejo. Loči jih.«')],[Tr('Še zadnja preizkušnja.'),Tr('»Pravijo, da je Erazem oblegovalcem metal sveže češnje, da bi jim pokazal, kako dobro je preskrbljen. Pojdi k oknu na obzidje in poskusi še ti.«')],[Tr('Razstava je pripravljena.'),Tr('»Hvala, pomočnik. Erazmov meč in oklep sta zdaj tvoja. Če želiš, te pri knjižni polici še izprašam o zgodovini gradu.«')]];
  const [t,b]=lines[S.hq];modal(title(Tr('KRONIST · VITEŠKA SOBA'),t,'<p>'+b+'</p>'));showPortrait('chronicler');
  if(S.hq===0)buttons([{label:Tr('Pomagal bom →'),action:()=>{S.hq=1;updateUI();closeModal();toast(Tr('Nov cilj: razvrsti zapise na kronistovi mizi.'));beep('success');approach('documents');}}]);
  else{const g=goalId();buttons([{label:Tr('Nadaljuj'),action:()=>{closeModal();if(g&&g!=='chronicler')approach(g);}}]);}}
 const TIMELINE=[Tr('1471 · Erazmov prijatelj Andrej Baumkircher je usmrčen v Gradcu.'),Tr('Na cesarskem dvoru Erazem v dvoboju ubije maršala Pappenheima, ki je žalil Baumkircherjev spomin.'),Tr('Erazem pobegne pred cesarjevo jezo in se zateče v Predjamski grad.'),Tr('Tržaški glavar Gašper Ravbar s cesarsko vojsko več kot leto dni oblega grad.'),Tr('1484 · Izdani Erazem pade, ko ga zadene topovska krogla.')];
 function documentsDialog(){
  if(S.hq<1){modal(title(Tr('VITEŠKA SOBA · ZAPISI'),Tr('Kup premešanih zapisov.'),Tr('<p>Na mizi ležijo listi z zapisi o Erazmu. Kronist ti bo povedal, kaj z njimi.</p>')));buttons([{label:'K kronistu',action:()=>{closeModal();approach('chronicler');}}]);return;}
  if(S.hq>1){modal(title(Tr('VITEŠKA SOBA · ERAZMOVA POT'),Tr('Zapisi so urejeni.'),'<ol class="timeline">'+TIMELINE.map(e=>'<li>'+e+'</li>').join('')+'</ol>'));buttons([{label:Tr('Nadaljuj'),action:closeModal}]);return;}
  const shuffled=[2,4,0,3,1];let order=[],tries=0;
  modal(title(Tr('VITEŠKA SOBA · ERAZMOVA POT'),Tr('Razvrsti Erazmovo življenje.'),Tr('<p>Dotikaj se zapisov <strong>od najstarejšega do zadnjega</strong>. Zapis v seznamu se dotakneš, da ga vrneš. Ko so vsi zloženi, preveri vrstni red.</p><ol class="timeline building"></ol><div class="log-options timeline-cards"></div><div class="supply-status" role="status"></div>')));
  const status=t=>{$('.supply-status').textContent=t;};
  const render=()=>{const ol=$('.timeline');ol.innerHTML='';for(const k of order){const li=document.createElement('li');const b=document.createElement('button');b.className='timeline-item';b.textContent=TIMELINE[k];b.addEventListener('click',()=>{order=order.filter(x=>x!==k);beep('page');render();});li.append(b);ol.append(li);}
   $$('.timeline-cards .log-option').forEach(b=>{b.hidden=order.includes(+b.dataset.k);});status(order.length<TIMELINE.length?Tr('Zloženih: ')+order.length+' / '+TIMELINE.length:Tr('Vsi zapisi so zloženi. Preveri vrstni red.'));};
  for(const k of shuffled){const b=document.createElement('button');b.className=Tr('supply-card log-option');b.dataset.k=k;b.textContent=TIMELINE[k];b.addEventListener('click',()=>{order.push(k);beep('page');render();});$('.timeline-cards').append(b);}
  buttons([{label:Tr('Preveri vrstni red'),action:()=>{
   if(order.length<TIMELINE.length){status(Tr('Najprej zloži vse zapise.'));beep('error');return;}
   const ok=order.filter((k,i)=>k===i).length;
   if(ok===TIMELINE.length){S.hq=2;updateUI();beep('chime');$('.timeline').classList.remove('building');$$('.timeline-item').forEach(b=>b.disabled=true);status('');$('.timeline-cards').insertAdjacentHTML('afterend',Tr('<div class="note-box"><strong>Erazmova pot je urejena.</strong> Od prijateljeve smrti do obleganja in padca v Predjami je minilo okoli trinajst let.</div>'));$('.dialog-buttons')?.remove();buttons([{label:Tr('K razstavnim tablicam →'),action:()=>{closeModal();approach('plaques');}}]);return;}
   tries++;beep('error');
   if(tries>=2){const w=order.findIndex((k,i)=>k!==i);$$(Tr('.timeline li'))[w].classList.add('wrong');status(Tr('Na pravem mestu: ')+ok+' od '+TIMELINE.length+Tr('. Namig: označeni zapis še ni na pravem mestu.'));}
   else status(Tr('Na pravem mestu: ')+ok+' od '+TIMELINE.length+Tr('. Ne povem, kateri – premisli, kaj je sprožilo vse ostalo.'));}},{label:Tr('Še ne'),secondary:true,action:closeModal}]);
  render();}
 const CLAIMS=[{t:Tr('Grad stoji v veliki jami pod visoko skalno steno.'),legend:false,why:Tr('To lahko vidiš še danes.')},{t:Tr('Erazem je oblegovalce obmetaval s svežimi češnjami.'),legend:true,why:Tr('Tako pripoveduje ljudska zgodba.')},{t:Tr('Grad je oblegal tržaški glavar Gašper Ravbar.'),legend:false,why:Tr('Obleganje omenjajo stari zapisi.')},{t:Tr('Služabnik je z lučjo izdal, kje se Erazem mudi.'),legend:true,why:Tr('Podrobnosti izdaje so se ohranile v pripovedih.')},{t:Tr('Na Erazmovem grobu raste lipa, ki naj bi jo zasadilo njegovo dekle.'),legend:true,why:Tr('Lipa in njena zgodba sta del legende.')}];
 function plaquesDialog(){
  if(S.hq<2){modal(title(Tr('VITEŠKA SOBA · TABLICE'),Tr('Razstavne tablice.'),Tr('<p>Pri kaminu so tablice z zgodbami o Erazmu. Najprej uredi zapise na kronistovi mizi.</p>')));buttons([{label:Tr('Nadaljuj'),action:closeModal}]);return;}
  if(S.hq>2){modal(title(Tr('VITEŠKA SOBA · TABLICE'),Tr('Zgodovina in legenda.'),Tr('<p>Zgodovinarji ločijo stare zapise – listine in kronike – od zgodb, ki so jih ljudje stoletja pripovedovali naprej. Obe sta dragoceni, le brati ju je treba drugače.</p>')));buttons([{label:Tr('Nadaljuj'),action:closeModal}]);return;}
  modal(title(Tr('VITEŠKA SOBA · ZGODOVINA ALI LEGENDA'),Tr('Kam spada katera tablica?'),Tr('<p>Pri vsaki tablici izberi: <strong>vir</strong> (listine, kronike, kar vidimo) ali <strong>legenda</strong> (zgodbe, ki so jih ljudje pripovedovali). Nato preveri vse hkrati.</p><div class="match-list claims"></div><div class="supply-status" role="status"></div>')));
  matchPuzzle(CLAIMS.map(c=>({html:'<span class="claim-text">»'+c.t+'«</span>',ans:c.legend?1:0})),[Tr('Vir'),Tr('Legenda')],()=>{S.hq=3;updateUI();beep('chime');
   body().innerHTML=title(Tr('VITEŠKA SOBA · ZGODOVINA ALI LEGENDA'),Tr('Vse tablice so na pravem mestu.'),'<ul class="claim-why">'+CLAIMS.map(c=>'<li><strong>'+(c.legend?Tr('Legenda'):Tr('Vir'))+':</strong> '+c.t+' <small>'+c.why+'</small></li>').join('')+Tr('</ul><p>Zgodovina temelji na zapisih, legende pa na pripovedih. Pri Erazmu se oboje prepleta – zato je njegova zgodba še danes tako zanimiva.</p>'));
   buttons([{label:Tr('K oknu na obzidje →'),action:()=>{closeModal();approach('battlements');}}]);});}
 function battlementsDialog(){
  if(S.hq<3){modal(title(Tr('VITEŠKA SOBA · OKNO'),Tr('Pogled na dolino.'),Tr('<p>Skozi ozko okno vidiš vas, polja in cesarski tabor pod gradom.</p>')));buttons([{label:Tr('Nadaljuj'),action:closeModal}]);return;}
  const replay=S.hq>3;
  modal(title(Tr('PODIGRA · ČEŠNJE ZA OBLEGOVALCE'),replay?Tr('Še ena košara češenj.'):Tr('Pokaži, da grad ne strada.'),Tr('<p>Povleci po sliki nazaj kot pri frači in spusti, ali nastavi <strong>kot</strong> in <strong>moč</strong>. Pazi na <strong>veter</strong>! Zadeni <strong>5 od 8</strong> metov.</p>')+(replay?Tr('<p class="credits">Ponovna igra ne spremeni napredka.</p>'):'')+'<div id="cherryHost"></div>'));
  stopGame=phoneStart($('#cherryHost'),()=>startCherries($('#cherryHost'),{sfx:beep,onWin:()=>{stopGame=null;if(!replay){finishHall();return;}beep('chime');modal(title(Tr('PODIGRA · ČEŠNJE'),Tr('Košare so spet polne!'),Tr('<div class="completion-seal">★</div><p>Oblegovalci se še vedno čudijo, od kod Erazmu sveže češnje.</p>')));buttons([{label:Tr('Nadaljuj'),action:closeModal}]);}}));}
 function finishHall(){beep('chest');S.hq=4;for(const g of ['sword','armor'])if(!S.gear.includes(g))S.gear.push(g);A.addRes('gold',60);updateUI();beep('complete');
  modal(title(Tr('POGLAVJE IV · OPRAVLJENO'),Tr('Erazmov meč in oklep.'),'<div class="reward">'+gearIcon('sword')+gearIcon('armor')+Tr('<span><strong>Nova oprema: meč in oklep</strong><small>')+S.gear.length+Tr(' od 3 kosov viteške opreme</small></span></div><p>Uredil si Erazmovo pot, ločil zgodovino od legend in napolnil košare oblegovalcev. Kronist ti v zahvalo izroči meč in oklep z razstave.</p>')+(S.gear.length>=3?Tr('<div class="note-box"><strong>Zbral si vso viteško opremo!</strong> Čelada, meč in oklep – pravi vitez iz skale. Zgodba gradu je končana, tvoja vas pa še raste.</div>'):'')));
  buttons([{label:Tr('Poglej opremo'),action:showGear},{label:Tr('Nadaljuj'),secondary:true,action:closeModal}]);A.storyDone?.();}

 // ================= Neobvezne podigre (★) =================
 const MINIGAMES={
  drawbridge:{name:Tr('Dvižni most'),kicker:Tr('PODIGRA · DVIŽNI MOST · SPOMIN NA 1483'),title:Tr('Koga spustiš čez jarek?'),start:startDrawbridge,
   intro:Tr('<p>Stražar pripoveduje: »Ko se je Erazem zaprl v grad, je moral stražar na mostu paziti na vsakega popotnika.« Poskusi še ti.</p><div class="note-box rules"><strong>Pravila straže</strong><br>● Spusti vsakogar z <strong>grajskim pečatom</strong>.<br>● Brez pečata spusti le tistega, ki prinaša <strong>hrano ali drva</strong>.<br>✠ <strong>Nikoli</strong> ne spusti nikogar s <strong>cesarskim orlom</strong> – tudi če ima pečat ali hrano.</div><p>Pravilno obravnavaj <strong>8 od 10</strong> prihodov. Ne odlašaj predolgo!</p>'),
   done:Tr('<p>Dvižni most nad jarkom je bil ena glavnih obramb grajskega vhoda. Ko je bil dvignjen, do vrat ni bilo mogoče priti.</p><div class="note-box">Leta 1483 je cesar Friderik III. poslal vojsko nad Erazma, ki se je povezal z ogrskim kraljem Matijem Korvinom. Pravila straže v tej igri so izmišljena, nevarnost vohunov pa je bila resnična.</div>')},
  equipment:{name:Tr('Predjamska orožarna'),kicker:Tr('PODIGRA · OROŽARNA · SPOMIN NA 1483'),title:Tr('Pomagaj orožarju Lenartu'),start:startArmory,wide:true,intro:'',
   done:Tr('<p>Čelade so se skozi stoletja spreminjale skupaj z orožjem: od sestavljenih zvonov zgodnjega srednjega veka do zaprtih viteških čelad Erazmovega časa in lahkih čelad pešakov okoli leta 1600.</p><div class="note-box">Mojster Lenart in zmeda v orožarni sta izmišljena za igro. Vse čelade si lahko znova ogledaš v zbirki v viteški sobi.</div>')},
  armory2:{name:Tr('Orožarna II'),kicker:Tr('PODIGRA · OROŽARNA II · SPOMIN NA 1483'),title:Tr('Orožje iz skrinje'),start:startArmory2,wide:true,intro:'',
   done:Tr('<p>Orožje se je spreminjalo skupaj z oklepi: širokim mečem Vikingov so sledili viteški meči in bodala za boj v oklepu, pešaki so dobili dolga kopja, po Erazmovem času pa so plemiči nosili tanke rapirje in dvorne meče.</p><div class="note-box">Orožje v skrinji in Lenartova stojala so izmišljeni za igro. Zgodovinski podatki o orožju so resnični.</div>')},
  drops:{name:Tr('Kapljice v temi'),kicker:Tr('PODIGRA · MUČILNICA · VODA IZ SKALE'),title:Tr('Napolni vrč, preden ugasne bakla.'),start:startDrops,
   intro:Tr('<p>S stropa jame kaplja voda. Premikaj vrč in ujemi <strong>15 kapljic</strong>. Pazi na <strong>kamenčke</strong> – polijejo vodo. Ko se na konici kapnika zablešči, bo kmalu nekaj padlo.</p>'),
   done:Tr('<p>Predjamski grad stoji v ustju jame, pod njim pa ponikne potok Lokva. Voda v skali je bila vedno blizu.</p><div class="note-box">Kako točno so se oblegani v Erazmovem času oskrbovali z vodo, viri ne povedo. Ta igra je domišljijski prizor.</div>')}};
 function gameDialog(id){const g=MINIGAMES[id],again=S.games.includes(id);
  modal(title(g.kicker,g.title,g.intro+(again?Tr('<p class="credits">To podigro si že opravil. Lahko jo igraš znova.</p>'):'')+'<div id="gameHost"></div>'),{wide:g.wide});
  const run=()=>g.start($('#gameHost'),{sfx:beep,onWin:()=>{stopGame=null;const fresh=!S.games.includes(id);if(fresh){S.games.push(id);A.addRes('gold',30);}updateUI();beep('chime');
   modal(title(g.kicker,fresh?Tr('Podigra opravljena!'):Tr('Še enkrat odlično.'),'<div class="completion-seal">★</div>'+g.done+Tr('<p class="credits">Podigre: ')+S.games.length+' / '+STORY_GAMES.length+(fresh?' · nagrada: 30 zlatnikov':'')+'</p>'));buttons([{label:Tr('Nadaljuj'),action:closeModal}]);}});
  if(g.wide&&PHONE.matches)$('#modal').classList.add('playing');
  stopGame=g.intro?phoneStart($('#gameHost'),run):run();}

 // ================= Viteška oprema in zbirka =================
 const helmetIcon='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 38c0-14 9-26 20-26s20 12 20 26v8H12z" fill="#9aa0a4" stroke="#5c5f62" stroke-width="3"/><path d="M18 34h28v6H18z" fill="#2a2d30"/><path d="M32 12v26" stroke="#c9ced1" stroke-width="3"/><path d="M8 46h48" stroke="#5c5f62" stroke-width="4" stroke-linecap="round"/></svg>';
 const swordIcon='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M44 6l14 0 0 14-26 26-14-14z" fill="#c9ced1" stroke="#5c5f62" stroke-width="2.5"/><path d="M14 36l14 14" stroke="#8a6a2e" stroke-width="7" stroke-linecap="round"/><path d="M12 50l6 6M8 56l4-4" stroke="#6b4a2e" stroke-width="6" stroke-linecap="round"/></svg>';
 const armorIcon='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M16 10l10 6h12l10-6 8 10-6 8v26H14V28l-6-8z" fill="#9aa0a4" stroke="#5c5f62" stroke-width="2.5"/><path d="M32 16v38M20 32h24M20 42h24" stroke="#c9ced1" stroke-width="2.5"/></svg>';
 const gearIcon=id=>({helmet:helmetIcon,armor:armorIcon,sword:swordIcon})[id];
 const GEAR_INFO=[{id:'helmet',name:Tr('Čelada'),where:Tr('Mučilnica · skrivni rov'),hint:Tr('Pomagaj ječarju v mučilnici pod stražarnico.')},{id:'armor',name:Tr('Oklep'),where:Tr('Viteška soba · kronistova razstava'),hint:Tr('Pomagaj kronistu v Erazmovi viteški sobi.')},{id:'sword',name:Tr('Erazmov meč'),where:Tr('Viteška soba · češnje za oblegovalce'),hint:Tr('Prestani preizkušnjo s češnjami na obzidju.')}];
 function showGear(){beep('page');const n=S.gear.length;
  modal(title(Tr('VITEŠKA OPREMA'),n===3?Tr('Pravi vitez iz skale.'):n+' od 3 kosov','<p>'+(n===3?Tr('Zbral si celotno opremo.'):Tr('Opremo dobiš kot nagrado v sobah gradu.'))+Tr(' Kar imaš, nosi tudi tvoj lik.</p><div class="gear-slots">')+
   GEAR_INFO.map(g=>{const has=S.gear.includes(g.id);return Tr('<div class="gear-slot ')+(has?'owned':'missing')+'">'+gearIcon(g.id)+'<span><strong>'+g.name+(has?' ✓':'')+'</strong><small>'+(has?g.where:g.hint)+'</small></span></div>';}).join('')+'</div>'+
   (n?Tr('<label class="gear-toggle"><input type="checkbox" id="wearGear"')+(S.wearGear?' checked':'')+Tr('> Nosi opremo na svojem liku</label>'):'')));
  $('#wearGear')?.addEventListener('change',e=>{S.wearGear=e.target.checked;A.save();});
  buttons([{label:Tr('Zapri'),action:closeModal},{label:Tr('Zbirka čelad in orožja'),secondary:true,action:()=>showCollection()}]);}
 let collectionTab='helmet';
 const eraBadges=c=>c.era.map(e=>Tr('<span class="era-badge era-')+e+'">'+COLLECTION_ERAS[e].label+'</span>').join('');
 function showCollection(id=null){beep('page');
  if(id){const c=COLLECTION.find(x=>x.id===id);if(!c)return showCollection();collectionTab=c.kind;if(!S.seen.includes(id)){S.seen.push(id);A.save();}
   const list=COLLECTION.filter(x=>x.kind===c.kind),next=list[(list.indexOf(c)+1)%list.length];
   modal(title('ZBIRKA · '+(c.kind==='helmet'?Tr('ČELADE'):Tr('OROŽJE')),c.name,Tr('<div class="col-detail"><img src="')+c.img+'" alt=""><div><p class="col-years">'+c.years+'</p><div class="col-eras">'+eraBadges(c)+'</div><p>'+c.text+'</p></div></div>'));
   buttons([{label:Tr('← Nazaj na zbirko'),action:()=>showCollection()},{label:Tr('Naslednji: ')+next.name+' →',secondary:true,action:()=>showCollection(next.id)}]);return;}
  const list=COLLECTION.filter(x=>x.kind===collectionTab),seen=COLLECTION.filter(x=>S.seen.includes(x.id)).length;
  modal(title(Tr('ZBIRKA · OROŽARNA'),Tr('Čelade in orožje skozi čas'),Tr('<p>Kaj so nosili bojevniki pred Erazmom, v njegovem času (okoli 1480) in okoli leta 1600? Izberi predmet in preberi njegovo zgodbo.</p>')+
   '<div class="col-tabs" role="tablist">'+[['helmet',Tr('Čelade')],['weapon',Tr('Orožje')]].map(([k,l])=>Tr('<button role="tab" class="col-tab')+(k===collectionTab?' active':'')+'" aria-selected="'+(k===collectionTab)+'" data-tab="'+k+'">'+l+' ('+COLLECTION.filter(x=>x.kind===k).length+')</button>').join('')+'</div>'+
   '<div class="col-grid">'+list.map(c=>Tr('<button class="col-card')+(S.seen.includes(c.id)?' seen':'')+'" data-id="'+c.id+Tr('"><img src="')+c.img+'" alt=""><strong>'+c.name+'</strong><small>'+c.years+'</small><span class="col-dots">'+c.era.map(e=>'<i class="era-'+e+'"></i>').join('')+'</span>'+(S.seen.includes(c.id)?'<span class="col-seen" aria-label="ogledano">✓</span>':'')+'</button>').join('')+'</div>'+
   '<div class="col-legend">'+Object.entries(COLLECTION_ERAS).map(([k,e])=>'<span><i class="era-'+k+'"></i>'+e.label+' ('+e.short+')</span>').join('')+Tr('</div><p class="credits">Ogledano: ')+seen+' / '+COLLECTION.length+'</p>'),{wide:true});
  $$('.col-tab').forEach(b=>b.addEventListener('click',()=>{collectionTab=b.dataset.tab;showCollection();}));
  $$('.col-card').forEach(b=>b.addEventListener('click',()=>showCollection(b.dataset.id)));
  buttons([{label:Tr('Zapri'),action:closeModal}]);}

 // ================= Napredek, cilji in prehodi =================
 const ROOMS={world:Tr('Pred gradom'),guardroom:Tr('Stražarnica'),dungeon:Tr('Mučilnica'),hall:Tr('Viteška soba')};
 const CHAPTERS=[
  {room:'world',name:Tr('I · Prva dostava'),n:()=>S.step,q:quests},
  {room:'guardroom',name:Tr('II · Stražarnica'),n:()=>S.gq,q:[[Tr('Spoznaj dežurnega stražarja'),Tr('Dežurni stražar stoji sredi stražarnice. Pogovori se z njim.')],[Tr('Naberi drva'),Tr('Ogenj v kaminu ugaša. Na kupu ob kaminu izberi les, ki bo dobro gorel.')],[Tr('Zakuri ogenj'),Tr('Odnesi les do kamina in ga zloži v pravem vrstnem redu.')],[Tr('Vpiši dostavo'),Tr('Na mizi dežurstva v knjigo zapiši, kaj je danes prispelo v grad.')]]},
  {room:'dungeon',name:Tr('III · Mučilnica'),n:()=>S.dq,q:[[Tr('Spoznaj ječarja'),Tr('Skozi loputo v stražarnici se spusti v mučilnico in se pogovori z ječarjem.')],[Tr('Črtice na steni'),Tr('Ob verigah je zapornik v kamen vrezoval dneve. Preštej jih.')],[Tr('Ječarjevi predmeti'),Tr('Na ječarjevi mizi so trije predmeti. Ugotovi, čemu so služili.')],[Tr('Skrivni rov'),Tr('Za kletko je razpoka v skali. Prinesi tri zaloge skozi rov, preden ugasne bakla.')]]},
  {room:'hall',name:Tr('IV · Viteška soba'),n:()=>S.hq,q:[[Tr('Spoznaj kronista'),Tr('Po stopnicah iz mučilnice pojdi v viteško sobo in se pogovori s kronistom.')],[Tr('Erazmova pot'),Tr('Na kronistovi mizi so premešani zapisi. Razvrsti Erazmovo življenje.')],[Tr('Zgodovina ali legenda'),Tr('Pri kaminu so razstavne tablice. Loči vire od legend.')],[Tr('Češnje za oblegovalce'),Tr('Skozi okno na obzidje zadeni pet košar s češnjami.')]]}];
 function chapter(){return CHAPTERS.find(c=>c.n()<4)||null;}
 // Trenutna naloga zgodbe za kartico (null, ko je zgodba končana).
 function quest(){const c=chapter();if(!c)return null;const i=c.n();let [t,d]=c.q[i];
  if(c.room==='guardroom'&&i===3&&S.step<4)d=Tr('Najprej pred vrati dokončaj prvo dostavo, nato jo vpiši v knjigo dežurstva.');
  return {chapter:c.name,t,d,i,done:S.step+S.gq+S.dq+S.hq,total:16};}
 // Kam naj pokaže puščica: predmet v trenutni sobi ali vrata do prave sobe.
 function goalId(){const room=A.room(),c=chapter();if(!c)return null;
  const want=c.room==='guardroom'&&S.gq===3&&S.step<4?'world':c.room;
  if(room!==want)return {world:{guardroom:'castleDoor',dungeon:'castleDoor',hall:'castleDoor'},guardroom:{world:'exitWorld',dungeon:'hatch',hall:'hatch'},dungeon:{world:'stairsGuard',guardroom:'stairsGuard',hall:'stairsHall'},hall:{world:'stairsDungeon',guardroom:'stairsDungeon',dungeon:'stairsDungeon'}}[room][want];
  if(room==='world')return ['guard','supplies','porter','steward'][S.step];
  if(room==='guardroom')return ['watchman','woodpile','fireplace','duty'][S.gq];
  if(room==='dungeon')return ['jailer','tally','tools','tunnel'][S.dq];
  return ['chronicler','documents','plaques','battlements'][S.hq];}
 function lockReason(next){
  if(next==='dungeon'&&A.room()==='guardroom'&&S.gq<4)return Tr('Loputa je zaklenjena. Najprej pomagaj dežurnemu stražarju.');
  if(next==='hall'&&S.dq<4)return Tr('Vrata na vrhu stopnic so zaklenjena. Ječar ve, kje je ključ.');
  return null;}
 const ARRIVE={guardroom:()=>S.gq===0?Tr('Stražarnica · dežurni stražar te potrebuje.'):S.gq>=4?Tr('Stražarnica · ogenj še vedno prasketa.'):Tr('Stražarnica'),dungeon:()=>S.dq===0?Tr('Mučilnica · hladno in tiho je. Poišči ječarja.'):Tr('Mučilnica'),hall:()=>S.hq===0?Tr('Erazmova viteška soba · kronist te pričakuje.'):Tr('Viteška soba'),world:()=>Tr('Pred grajskimi vrati')};
 // Dejanje ob predmetu ali osebi zgodbe (id iz interakcij v igra.js).
 function interact(id){beep('ui');
  const f={guard:guardDialog,supplies:supplyDialog,porter:porterDialog,steward:stewardDialog,watchman:watchmanDialog,woodpile:woodpileDialog,fireplace:fireplaceDialog,duty:dutyDialog,
   jailer:jailerDialog,tally:tallyDialog,tools:toolsDialog,tunnel:tunnelDialog,chronicler:chroniclerDialog,documents:documentsDialog,plaques:plaquesDialog,battlements:battlementsDialog,armory:()=>showCollection()}[id];
  if(f)return f();if(MINIGAMES[id])return gameDialog(id);if(entries[id])return discover(id);}
 // Jama v gozdu je drugi konec skrivnega rova.
 function caveDialog(){if(S.dq<4){modal(title('JAMA V GOZDU',Tr('Drugi konec skrivnega rova.'),Tr('<p>Iz jame veje hladen zrak. Pravijo, da se rov vije pod hribom vse do gradu. Ječar v mučilnici pod stražarnico ve več.</p>')));buttons([{label:Tr('Nadaljuj'),action:closeModal}]);return;}playTunnel(true);}
 function journalHTML(){return Tr('<h3>Zgodba gradu</h3><ol class="journal">')+CHAPTERS.map(c=>Tr('<li class="')+(c.n()>=4?'ok':c===chapter()?'cur':'')+'">'+(c.n()>=4?'✓ ':'')+c.name+' ('+Math.min(4,c.n())+'/4)</li>').join('')+'</ol>'+
  Tr('<h3>Odkritja pred vrati (')+S.discoveries.length+'/3)</h3>'+(S.discoveries.length?S.discoveries.map(id=>'<div class="fact"><b>'+entries[id].title+'.</b> '+entries[id].text+'</div>').join(''):Tr('<p>Pred grajskimi vrati poišči oznake z vprašajem.</p>'))+
  Tr('<h3>Podigre (')+S.games.length+'/'+STORY_GAMES.length+')</h3><p>'+STORY_GAMES.map(g=>(S.games.includes(g)?'✓ ':'★ ')+MINIGAMES[g].name).join(' · ')+'</p>'+
  Tr('<h3>Viteška oprema (')+S.gear.length+'/3) · '+Tr('zbirka')+' ('+S.seen.length+'/'+COLLECTION.length+Tr(')</h3><div class="btns"><button class="btn alt" id="jGear">Oprema</button><button class="btn alt" id="jCol">Zbirka čelad in orožja</button></div>');}
 function wireJournal(){$('#jGear')?.addEventListener('click',showGear);$('#jCol')?.addEventListener('click',()=>showCollection());}
 return {interact,goalId,quest,lockReason,ROOMS,ARRIVE,caveDialog,journalHTML,wireJournal,showGear,showCollection,gameDialog,stopAll};
}
