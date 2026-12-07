// Jezik igre: URL ima prednost, ker v vdelanem okvirju localStorage morda ni dostopen.
// Tr('besedilo') in Trt`besedilo ${x}` vrneta prevod iz jezik_en.js, če je izbrana angleščina in prevod obstaja;
// sicer vrneta izvirno slovensko besedilo. Ključ predloge ima namesto vstavljenih vrednosti {0}, {1} …
import {EN} from './jezik_en.js';
const requestedLang = new URL(location.href).searchParams.get('lang');
let lang = 'sl';
if (requestedLang === 'sl' || requestedLang === 'en') {
  lang = requestedLang;
} else {
  try { if (localStorage.getItem('p2lang') === 'en') lang = 'en'; } catch (e) {}
}
export const LANG=lang;
export function Tr(s){if(lang==='en'){const e=EN[s];if(e!=null)return e;}return s;}
export function Trt(strs,...v){
  if(lang==='en'){let k=strs[0];for(let i=1;i<strs.length;i++)k+='{'+(i-1)+'}'+strs[i];const e=EN[k];if(e!=null)return e.replace(/\{(\d+)\}/g,(m,n)=>v[n]);}
  let s=strs[0];for(let i=1;i<strs.length;i++)s+=v[i-1]+strs[i];return s;}
export function setLang(l) {
  if (l !== 'sl' && l !== 'en') return;
  try { localStorage.setItem('p2lang', l); } catch (e) {}
  const url = new URL(location.href);
  url.searchParams.set('lang', l);
  location.replace(url.href);
}
// Statično besedilo iz index.html (besedilo elementov ter atributi title, aria-label, alt).
const HTML_EN={'Igralni svet':'Game world','Kronika (K)':'Chronicle (K)','Kronika':'Chronicle','Zemljevid (M)':'Map (M)','Zemljevid':'Map',
  'Oddalji / približaj (Z)':'Zoom out / in (Z)','Oddalji pogled':'Zoom out','Zvok':'Sound','Zvok vklopljen':'Sound on','Pomoč':'Help',
  'Zaloge gradu (klik za podrobnosti)':'Castle supplies (click for details)','Pokaži/skrij nalogo':'Show/hide task','Gregor, kronist':'Gregor, the chronicler',
  'Dejanje':'Action','Udari':'Strike','ZGRADI VAS':'BUILD THE VILLAGE','Zapri':'Close','Leto 1483 · Notranjska':'The year 1483 · Inner Carniola',
  'Erazmova trdnjava':"Erasmus's stronghold",
  'Erazem Predjamski se je zaprl v grad, vgrajen v jamo pod navpično steno. Cesarska vojska ga oblega. Kot grajski pomočnik pomagaj pri dostavi, razišči stražarnico, mučilnico in viteško sobo, prinesi zaloge skozi skrivni rov – in zgradi vas pod gradom.':
  "Erasmus of Predjama has shut himself in a castle built into a cave under a sheer cliff. The imperial army is besieging him. As a castle helper, assist with the delivery, explore the guardroom, the dungeon and the knights' hall, bring supplies through the secret tunnel – and build the village below the castle.",
  'Premikanje: puščice ali WASD · Dejanje: preslednica ali E · Na telefonu: palica levo, gumb desno':'Move: arrow keys or WASD · Action: Space or E · On a phone: stick on the left, button on the right',
  'Predjama: Erazmova trdnjava':"Predjama: Erasmus's stronghold"};
export function translateDom(root){if(lang!=='en')return;document.documentElement.lang='en';if(HTML_EN[document.title])document.title=HTML_EN[document.title];
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const ns=[];while(w.nextNode())ns.push(w.currentNode);
  for(const n of ns){const t=n.nodeValue.trim();if(t&&HTML_EN[t])n.nodeValue=n.nodeValue.replace(t,HTML_EN[t]);}
  for(const el of root.querySelectorAll('[title],[aria-label],[alt]'))for(const a of['title','aria-label','alt']){const v=el.getAttribute(a);if(v&&HTML_EN[v])el.setAttribute(a,HTML_EN[v]);}}
