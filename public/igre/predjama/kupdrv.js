import {Tr,Trt} from './jezik.js';
// Naloga »Kup drv« (soba II · stražarnica): igralec s kupa ob kaminu povleče v naročje les, ki bo dobro gorel.
// Vleci in spusti (miška, prst) ali tapni kos lesa (tudi Enter na tipkovnici). Mokra veja odskoči nazaj.
// Samostojen modul, preizkus brez igre: kupdrv-test.html.
//
// DOGOVOR Z IGRO (tega ne spreminjaj, sicer ga je treba prilagoditi tudi v game.js):
//   export function startWoodpile(host,{sfx,onWin}) → vrne funkcijo stop()
//     host  = prazen <div> v pogovornem oknu igre (širina do ~530 px, na telefonu ~300 px)
//     sfx(ime) = zvok iz audio.js ('click','pickup','error','chime','logs','success' …)
//     onWin()  = pokliči enkrat, ko je pravi les v naročju; igra nato zapre okno
//     stop()   = igra jo pokliče ob zaprtju okna (počisti časovnike in poslušalce)
//   export const WOOD_TYPES = vrste lesa; ID-ji 'kindling','thin','thick' morajo ostati (kamin: treske → tanka polena → debelo poleno).
//     icon = HTML slike za kartice v kaminu.
// Imena na ravni modula imajo predpono KD_ (vse datoteke se pri gradnji združijo v eno skripto).

const KD_img=(src,cls='')=>Tr('<img class="kd-wood-img')+cls+'" src="'+src+'" alt="" draggable="false">';
export const WOOD_TYPES=[
 {id:'kindling',name:Tr('Suhe treske'),sub:Tr('Tanke in lahke'),img:'assets/kd_treske.webp',tip:Tr('Treske se vžgejo prve in razgrejejo žerjavico.')},
 {id:'thick',name:Tr('Debelo poleno'),sub:Tr('Težko in suho'),img:'assets/kd_poleno.webp',tip:Tr('Debelo poleno gori dolgo, a šele ko je ogenj že močan.')},
 {id:'wet',name:Tr('Mokra veja'),sub:Tr('Prinesena z dežja'),img:'assets/kd_veja.webp',bad:true,tip:Tr('Mokra veja se le kadi in ne gori. Pusti jo, naj se posuši.')},
 {id:'thin',name:Tr('Tanka polena'),sub:Tr('Suha in razcepljena'),img:'assets/kd_polena.webp',tip:Tr('Tanka polena prevzamejo ogenj od tresk.')}];
for(const w of WOOD_TYPES)w.icon=KD_img(w.img,w.bad?' wet':'');
const KD_NEED=['kindling','thin','thick'],KD_MAGNET=40;

export function startWoodpile(host,{sfx=()=>{},onWin=()=>{}}={}){
 const order=[...WOOD_TYPES].sort(()=>Math.random()-.5);
 host.innerHTML='<div class="kd">'+
  Tr('<div class="kd-speech" aria-live="polite"><span class="kd-who">Dežurni stražar:</span><span class="kd-say">Povleci v naročje <b>tri kose lesa</b>, s katerimi bo ogenj dobro gorel. Kar je mokro, pusti na kupu.</span></div>')+
  '<div class="kd-pile" aria-label="Kup drv ob kaminu">'+order.map(w=>Tr('<button type="button" class="kd-wood')+(w.bad?' wet':'')+'" data-id="'+w.id+'" aria-label="'+w.name+': '+w.sub+Tr('. Pritisni, da ga daš v naročje.">')+
   '<span class="kd-wood-pic">'+w.icon+(w.bad?'<i class="kd-drop d1"></i><i class="kd-drop d2"></i><i class="kd-drop d3"></i>':'')+'</span><strong>'+w.name+'</strong><small>'+w.sub+'</small></button>').join('')+'</div>'+
  Tr('<div class="kd-arms" aria-label="Naročje"><div class="kd-arms-label">V naročju <b class="kd-count">0 / 3</b></div><div class="kd-slots">')+[0,1,2].map(()=>'<div class="kd-slot"><span>prazno</span></div>').join('')+'</div></div>'+
  '</div>';
 const root=host.querySelector('.kd'),pile=root.querySelector('.kd-pile'),arms=root.querySelector('.kd-arms'),slots=[...root.querySelectorAll('.kd-slot')];
 const reduce=matchMedia(Tr('(prefers-reduced-motion: reduce)')).matches,timers=[],cleanups=[];
 let held=[],done=false,alive=true;
 const byId=id=>WOOD_TYPES.find(w=>w.id===id),btn=id=>pile.querySelector('.kd-wood[data-id="'+id+'"]');
 function say(t,mood=''){root.querySelector('.kd-say').innerHTML=t;const s=root.querySelector('.kd-speech');s.classList.remove('good','bad');if(mood)s.classList.add(mood);}
 function render(){slots.forEach((s,i)=>{const id=held[i],w=id&&byId(id);s.classList.toggle('filled',!!w);
   s.innerHTML=w?Tr('<button type="button" class="kd-slot-wood" data-id="')+w.id+'" aria-label="'+w.name+Tr(' v naročju. Pritisni, da ga vrneš na kup.">')+KD_img(w.img)+'<span>'+w.name+'</span></button>':'<span>prazno</span>';
   const b=s.querySelector('.kd-slot-wood');if(b)drag(b,w.id,true);});
  pile.querySelectorAll('.kd-wood').forEach(b=>b.classList.toggle('taken',held.includes(b.dataset.id)));root.querySelector('.kd-count').textContent=held.length+' / 3';}
 // Leteči kos lesa (iz kupa v naročje ali nazaj); brez animacije, če uporabnik to želi.
 function fly(src,fromRect,toRect,ms=260){if(reduce||!fromRect||!toRect)return Promise.resolve();const g=document.createElement('img');g.src=src;g.className='kd-ghost';document.body.append(g);
  const s=Math.min(fromRect.width,fromRect.height);Object.assign(g.style,{width:s+'px',height:s+'px'});
  const a=[{transform:'translate('+(fromRect.left+fromRect.width/2-s/2)+'px,'+(fromRect.top+fromRect.height/2-s/2)+'px)'},{transform:'translate('+(toRect.left+toRect.width/2-s/2)+'px,'+(toRect.top+toRect.height/2-s/2)+'px) scale(.7)'}];
  return g.animate(a,{duration:ms,easing:'cubic-bezier(.2,.8,.3,1)'}).finished.catch(()=>{}).then(()=>g.remove());}
 function reject(id,el){const w=byId(id);sfx('error');say(w.tip,'bad');const b=btn(id);b.classList.remove('kd-shake');void b.offsetWidth;b.classList.add('kd-shake');
  arms.classList.remove('kd-shake');void arms.offsetWidth;arms.classList.add('kd-shake');}
 function take(id,fromRect){if(done||held.includes(id))return;const w=byId(id);
  if(w.bad){reject(id);return;}
  if(held.length>=3)return;
  const to=slots[held.length].getBoundingClientRect();held.push(id);sfx('logs');render();
  fly(w.img,fromRect||btn(id).querySelector('img').getBoundingClientRect(),to); // samo okras: igra ne čaka na animacijo
  if(held.length<3){say(w.tip+Tr(' Še ')+(3-held.length)+'.','good');return;}
  if(KD_NEED.every(x=>held.includes(x))){done=true;say(Tr('Odlično! S tem lesom bo ogenj dobro gorel. Odnesi ga h kaminu.'),'good');sfx('pickup');root.classList.add('won');timers.push(setTimeout(()=>{if(alive)onWin();},900));}}
 function giveBack(id){if(done)return;const i=held.indexOf(id);if(i<0)return;const from=slots[i].getBoundingClientRect();held.splice(i,1);sfx('click');render();fly(byId(id).img,from,btn(id).querySelector('img').getBoundingClientRect());say(Tr('Vrnil si ')+byId(id).name.toLowerCase()+Tr(' na kup.'));}
 // ---------- Vleci in spusti ----------
 const overArms=(x,y)=>{const r=arms.getBoundingClientRect();return x>r.left-KD_MAGNET&&x<r.right+KD_MAGNET&&y>r.top-KD_MAGNET&&y<r.bottom+KD_MAGNET;};
 function drag(el,id,fromArms){let d=null;
  el.addEventListener('pointerdown',e=>{if(done||d||(e.pointerType==='mouse'&&e.button!==0))return;d={sx:e.clientX,sy:e.clientY,x:e.clientX,y:e.clientY,ghost:null,pid:e.pointerId,touch:e.pointerType!=='mouse'};try{el.setPointerCapture(e.pointerId);}catch{}});
  el.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.pid)return;d.x=e.clientX;d.y=e.clientY;
   if(!d.ghost){if(Math.hypot(d.x-d.sx,d.y-d.sy)<8)return;const img=el.querySelector('img'),r=img.getBoundingClientRect();d.size=Math.max(56,Math.min(110,r.width));
    d.ghost=document.createElement('img');d.ghost.src=byId(id).img;d.ghost.className=Tr('kd-ghost dragging')+(byId(id).bad?' wet':'');Object.assign(d.ghost.style,{width:d.size+'px',height:d.size+'px'});document.body.append(d.ghost);
    el.classList.add('dragging-src');document.body.classList.add('kd-dragging');root.classList.add('kd-active');sfx('click');}
   d.ghost.style.transform='translate('+(d.x-d.size/2)+'px,'+(d.y-d.size/2-(d.touch?d.size*.6:0))+'px) rotate('+Math.max(-10,Math.min(10,(d.x-d.sx)/12))+'deg)';
   const over=overArms(d.x,d.y);arms.classList.toggle('drop-over',!fromArms&&over);pile.classList.toggle('drop-over',fromArms&&!over);});
  const end=e=>{if(!d||e.pointerId!==d.pid)return;const cur=d;d=null;arms.classList.remove('drop-over');pile.classList.remove('drop-over');root.classList.remove('kd-active');document.body.classList.remove('kd-dragging');el.classList.remove('dragging-src');
   if(!cur.ghost)return; // le dotik: uredi ga dogodek click (deluje tudi s tipkovnico in bralnikom zaslona)
   el.dataset.dragged='1';timers.push(setTimeout(()=>delete el.dataset.dragged,0));
   const gr=cur.ghost.getBoundingClientRect();cur.ghost.remove();if(e.type!=='pointerup')return;
   const over=overArms(cur.x,cur.y);if(!fromArms&&over)take(id,gr);else if(fromArms&&!over)giveBack(id);
   else if(!fromArms)fly(byId(id).img,gr,btn(id).querySelector('img').getBoundingClientRect(),220);};
  el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);
  // Tap, klik, Enter ali preslednica: premakne kos (po vlečenju brskalnik sproži še click, ki ga preskočimo).
  el.addEventListener('click',()=>{if(el.dataset.dragged)return;fromArms?giveBack(id):take(id);});
  cleanups.push(()=>{if(d?.ghost)d.ghost.remove();document.body.classList.remove('kd-dragging');});}
 pile.querySelectorAll('.kd-wood').forEach(b=>drag(b,b.dataset.id,false));
 render();
 host.woodpileDebug={take:id=>take(id),giveBack,get held(){return held;},get done(){return done;}}; // za samodejne preizkuse
 function stop(){alive=false;done=true;timers.forEach(clearTimeout);cleanups.forEach(f=>f());}
 return stop;
}
