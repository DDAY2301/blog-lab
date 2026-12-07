import {Tr,Trt} from './jezik.js';
// Podigra »Kapljice v temi«: v jami pod gradom z vrčem loviš kapljice vode s stropa
// in se izogibaš kamenčkom. Bakla počasi dogoreva, zato vidiš vse manj.
// Napolni vrč (15 kapljic), preden bakla ugasne.
// startDrops(host,{sfx,onWin}) vrne funkcijo za ustavitev.
// Grafike (izvirniki v assets/izvorne/kapljice/): ozadje jame, vrč v 5 stopnjah, kaplja, kamenček, bakla v 3 sličicah.
// Dokler se slika ne naloži, se nariše preprosta oblika kot prej.
const DR_W=600,DR_H=360,DR_FLOOR=325,DR_NEED=15,DR_BURN=55,DR_JUG_W=46,DR_SPEED=330;
const DR_TIPS=[74,151,225,299,375,451,526],DR_TIP_Y=47; // konice kapnikov na ozadju
const DR_load=src=>{const i=new Image();i.src=src;return i;};
const DR_IMG={bg:DR_load('assets/kap_ozadje.webp'),jug:DR_load('assets/kap_vrc.webp'),drop:DR_load('assets/kap_kaplja.webp'),rock:DR_load('assets/kap_kamen.webp'),torch:DR_load('assets/kap_bakla.webp'),splash:DR_load('assets/kap_pljusk.webp')};
const DR_ok=i=>i.complete&&i.naturalWidth>0;
// Vrč: sličica 160×185, ustje je na 44 % širine (ročaj je desno). Bakla: sličica 92×150, plamen nad 46 % višine.
// Pljusk: 6 sličic po 100×53 (1–3 voda, 4–6 prah kamna), dno sličice je tla.
const DR_SPW=50,DR_SPH=DR_SPW*53/100,DR_SPT=.13;
const DR_JW=68,DR_JH=DR_JW*185/160,DR_JMX=.44,DR_MOUTH=DR_FLOOR+3-DR_JH,DR_TW=46,DR_TH=DR_TW*150/92,DR_FLAME=.46;

export function startDrops(host,{sfx=()=>{},onWin=()=>{}}={}){
 host.innerHTML=Tr('<div class="minigame drops-game"><canvas width="')+DR_W+'" height="'+DR_H+'"></canvas><div class="tunnel-hud" role="status"></div>'+
  Tr('<div class="drops-pad" aria-hidden="true"><span>◀ vleci prst levo in desno ▶</span></div><div class="drops-controls"><button class="secondary" data-d="-1" aria-label="Levo">◀</button><button class="secondary" data-d="1" aria-label="Desno">▶</button></div>')+
  '<div class="tunnel-over" hidden></div></div>';
 const cv=host.querySelector('canvas'),c=cv.getContext('2d'),hud=host.querySelector('.tunnel-hud'),over=host.querySelector('.tunnel-over');
 let jug,items,warn,water,time,spawn,running=true,ended,raf=0,last=performance.now(),msg='',msgUntil=0,flash=0,dir=0,pointerX=null,hudHtml='',jv=0,bump=0,hit=0,fx=[];
 const held=new Set(),reduce=matchMedia(Tr('(prefers-reduced-motion: reduce)')).matches;
 function setup(){jug=DR_W/2;jv=0;bump=0;hit=0;items=[];warn=[];fx=[];water=0;time=0;spawn=.6;ended=false;over.hidden=true;}
 setup();
 // Upravljanje: tipke, gumbi na zaslonu ali vlečenje po platnu.
 const kd=e=>{const k=e.key.toLowerCase();if(['arrowleft','a','arrowright','d'].includes(k)){e.preventDefault();held.add(k);}};
 const ku=e=>held.delete(e.key.toLowerCase());
 document.addEventListener('keydown',kd);document.addEventListener('keyup',ku);
 host.querySelectorAll(Tr('.drops-controls button')).forEach(b=>{const d=+b.dataset.d;
  b.addEventListener('pointerdown',e=>{e.preventDefault();dir=d;});for(const ev of ['pointerup','pointerleave','pointercancel'])b.addEventListener(ev,()=>{if(dir===d)dir=0;});});
 const toX=e=>{const r=cv.getBoundingClientRect();return (e.clientX-r.left)/r.width*DR_W;};
 // Na telefonu je pod sliko še širok pas za vlečenje, da prst ne zakriva vrča (ista vodoravna lega kot na sliki).
 for(const el of [cv,host.querySelector('.drops-pad')]){
  el.addEventListener('pointerdown',e=>{pointerX=toX(e);el.setPointerCapture?.(e.pointerId);});
  el.addEventListener('pointermove',e=>{if(pointerX!==null||e.pointerType==='mouse')pointerX=toX(e);});
  el.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')pointerX=null;});
  el.addEventListener('pointercancel',()=>{pointerX=null;});
  el.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')pointerX=null;});}
 const light=()=>Math.max(0,1-time/DR_BURN); // 1 = polna bakla, 0 = ugasnila
 function drop(){const tip=DR_TIPS[Math.floor(Math.random()*DR_TIPS.length)],rock=Math.random()<Math.min(.32,.12+time/200);
  warn.push({x:tip,t:.7,rock});}
 function update(dt){time+=dt;
  let mv=dir;if(held.has('arrowleft')||held.has('a'))mv=-1;if(held.has('arrowright')||held.has('d'))mv=1;
  // Gibanje z vztrajnostjo: hitrost se mehko približa želeni (pospešek in zaviranje), prst ali miško vrč dohiti brez prenihaja.
  const want=mv?mv*DR_SPEED:pointerX!==null?Math.max(-DR_SPEED,Math.min(DR_SPEED,(pointerX-jug)*8)):0; // kazalec: kritično dušeno (32 = 4 × 8), zato brez prenihaja
  jv+=(want-jv)*(1-Math.exp(-dt*(mv?16:pointerX!==null?32:20)));if(Math.abs(jv)<2&&!want)jv=0;
  jug+=jv*dt;const lo=DR_JW*DR_JMX+DR_TW*.8,hi=DR_W-DR_JW*(1-DR_JMX)-4;if(jug<lo||jug>hi){jug=Math.max(lo,Math.min(hi,jug));jv=0;}
  bump=Math.max(0,bump-dt*5);hit=Math.max(0,hit-dt*3);
  // Kapljice padajo vedno pogosteje.
  spawn-=dt;if(spawn<=0){drop();spawn=Math.max(.38,1-time/80)*(.7+Math.random()*.6);}
  for(const w of warn){w.t-=dt;if(w.t<=0)items.push({x:w.x,y:DR_TIP_Y+4,vy:60,rock:w.rock});}
  warn=warn.filter(w=>w.t>0);
  for(const it of items){it.vy+=420*dt;it.y+=it.vy*dt;
   if(!it.gone&&it.y>=DR_MOUTH-6&&it.y<=DR_MOUTH+16&&Math.abs(it.x-jug)<DR_JUG_W/2+(it.rock?6:2)){it.gone=true;
    fx.push({x:it.x,y:DR_MOUTH+6,rock:it.rock,s:.6,t:0});
    if(it.rock){water=Math.max(0,water-2);flash=.35;hit=1;sfx('error');msg=Tr('Kamenček! Polil si vodo.');msgUntil=time+1.4;}
    else{water++;bump=1;sfx('drip');if(water>=DR_NEED){win();return;}}}
   if(!it.gone&&it.y>DR_FLOOR){it.gone=true;fx.push({x:it.x,y:DR_FLOOR+7,rock:it.rock,s:1,t:0});}}
  for(const f of fx)f.t+=dt;fx=fx.filter(f=>f.t<DR_SPT*3);
  items=items.filter(it=>!it.gone);
  flash=Math.max(0,flash-dt);
  if(light()<=0)lose();}
 function win(){ended=true;sfx('complete');over.hidden=false;over.innerHTML=Tr('<strong>Vrč je poln.</strong><p>Ujel si ')+DR_NEED+Tr(' kapljic, preden je ugasnila bakla. V oblegani skali je bila vsaka kaplja dragocena.</p><button class="primary">Naprej →</button>');over.querySelector('button').onclick=()=>{stop();onWin();};}
 function lose(){ended=true;sfx('error');over.hidden=false;over.innerHTML=Tr('<strong>Bakla je ugasnila.</strong><p>V vrču je ')+water+' od '+DR_NEED+Tr(' kapljic. Poskusi znova!</p><button class="primary">Prižgi novo baklo</button>');over.querySelector('button').onclick=setup;}
 function draw(){
  // Jama: ozadje s sedmimi kapniki in mokrimi tlemi (ali preprosta zasilna risba).
  if(DR_ok(DR_IMG.bg))c.drawImage(DR_IMG.bg,0,0,DR_W,DR_H);
  else{c.fillStyle='#2b2620';c.fillRect(0,0,DR_W,DR_H);c.fillStyle='#4a4238';c.fillRect(0,0,DR_W,30);
   for(const x of DR_TIPS){c.fillStyle='#5a5046';c.beginPath();c.moveTo(x-14,28);c.lineTo(x,DR_TIP_Y);c.lineTo(x+14,28);c.fill();}
   c.fillStyle='#3d362d';c.fillRect(0,DR_FLOOR,DR_W,DR_H-DR_FLOOR);}
  // Vrč: stopnja polnosti 0–4 (prazen, 1/4, 1/2, 3/4, poln).
  const stage=water<=0?0:water>=DR_NEED?4:Math.min(3,1+Math.floor((water-1)*3/(DR_NEED-1))),jx=jug-DR_JW*DR_JMX;
  // Vrč se pri hoji rahlo nagne v smer gibanja, ob ujeti kapljici se poskoči (stisne), ob kamenčku strese.
  const tilt=reduce?0:jv/DR_SPEED*.1+(hit?Math.sin(hit*28)*hit*.12:0),sq=reduce?0:Math.sin(bump*Math.PI)*.07;
  if(DR_ok(DR_IMG.jug)){const fw=DR_IMG.jug.naturalWidth/5;c.save();c.translate(jug,DR_FLOOR+3);c.rotate(tilt);c.scale(1+sq,1-sq);
   c.drawImage(DR_IMG.jug,stage*fw,0,fw,DR_IMG.jug.naturalHeight,-DR_JW*DR_JMX,-DR_JH,DR_JW,DR_JH);c.restore();}
  else{c.fillStyle='#9b6d3e';c.fillRect(jug-DR_JUG_W/2,DR_MOUTH,DR_JUG_W,DR_JH);c.fillStyle='#5f9ab8';const f=water/DR_NEED*(DR_JH-8);c.fillRect(jug-DR_JUG_W/2+5,DR_FLOOR-f,DR_JUG_W-10,f);}
  // Bakla levo ob vrču – njena svetloba sledi vrču.
  const L=light(),r=70+L*230,ly=DR_FLOOR-70;
  const g=c.createRadialGradient(jug,ly,r*.25,jug,ly,r);g.addColorStop(0,'rgba(8,6,4,0)');g.addColorStop(1,'rgba(8,6,4,.97)');
  c.fillStyle=g;c.fillRect(0,0,DR_W,DR_H);
  // Bakla: palica ostane, plamen se manjša, ko dogoreva.
  const tx=jx-DR_TW*.28,ty=DR_FLOOR+4-DR_TH;
  if(DR_ok(DR_IMG.torch)){const T=DR_IMG.torch,fw=T.naturalWidth/3,fh=T.naturalHeight,fr=reduce?1:Math.floor(time*8)%3,cut=fh*DR_FLAME,sy=DR_TH*DR_FLAME;
   c.drawImage(T,fr*fw,cut,fw,fh-cut,tx-DR_TW/2,ty+sy,DR_TW,DR_TH-sy);
   // Plamen zaostaja za gibanjem (nagne se nazaj).
   if(L>0){const s=.3+.7*L,w=DR_TW*(.55+.45*s),h=sy*s,lean=reduce?0:Math.max(-.6,Math.min(.6,jv/DR_SPEED*.55));c.save();c.translate(tx,ty+sy+2);c.transform(1,0,lean,1,0,0);c.drawImage(T,fr*fw,0,fw,cut,-w/2,-h,w,h);c.restore();}}
  else if(L>0){const fy=ty+DR_TH*.5,fh=8+L*14;c.fillStyle='#6b4a2e';c.fillRect(tx-2,fy,4,DR_TH*.5);c.fillStyle='#e8a33a';c.beginPath();c.moveTo(tx,fy-fh);c.quadraticCurveTo(tx+7,fy-3,tx,fy+2);c.quadraticCurveTo(tx-7,fy-3,tx,fy-fh);c.fill();}
  c.fillStyle='rgba(255,170,60,'+(.05+L*.06)+')';c.fillRect(0,0,DR_W,DR_H);
  // Opozorilo: na konici kapnika se zablešči, preden kaplja pade (vidno tudi v temi).
  for(const w of warn){c.fillStyle=w.rock?'rgba(190,180,160,'+(1-w.t/.7)+')':'rgba(150,210,240,'+(1-w.t/.7)+')';c.beginPath();c.arc(w.x,DR_TIP_Y+2,3+(1-w.t/.7)*2,0,7);c.fill();}
  // Kapljice odsevajo baklo, kamenčki so v temi slabše vidni.
  for(const it of items){const d=Math.hypot(it.x-jug,it.y-ly),vis=d<r?1:it.rock?.45:.75;c.globalAlpha=vis;
   if(it.rock){if(DR_ok(DR_IMG.rock))c.drawImage(DR_IMG.rock,it.x-8,it.y-7,16,14.4);else{c.fillStyle='#968c7d';c.beginPath();c.ellipse(it.x,it.y,6,5,.4,0,7);c.fill();}}
   else{if(DR_ok(DR_IMG.drop))c.drawImage(DR_IMG.drop,it.x-5.5,it.y-11,11,18);else{c.fillStyle='#8cc8eb';c.beginPath();c.moveTo(it.x,it.y-8);c.quadraticCurveTo(it.x+5,it.y,it.x,it.y+4);c.quadraticCurveTo(it.x-5,it.y,it.x,it.y-8);c.fill();}}
   c.globalAlpha=1;}
  // Pljusk vode ali prah kamna ob tleh in v ustju vrča (3 sličice); v temi slabše viden.
  if(DR_ok(DR_IMG.splash))for(const f of fx){const S=DR_IMG.splash,fw=S.naturalWidth/6,k=Math.min(2,Math.floor(f.t/DR_SPT))+(f.rock?3:0),w=DR_SPW*f.s,h=DR_SPH*f.s,d=Math.hypot(f.x-jug,f.y-ly);
   c.globalAlpha=d<r?1:.55;c.drawImage(S,k*fw,0,fw,S.naturalHeight,f.x-w/2,f.y-h,w,h);c.globalAlpha=1;}
  if(flash){c.fillStyle='rgba(160,40,30,'+flash+')';c.fillRect(0,0,DR_W,DR_H);}
  if(time<msgUntil){c.font=Tr('14px Georgia');const w=c.measureText(msg).width+24;c.fillStyle='rgba(110,32,26,.88)';c.fillRect((DR_W-w)/2,60,w,28);c.fillStyle='#f6efd8';c.textAlign='center';c.fillText(msg,DR_W/2,79);c.textAlign='left';}
  // HUD prepišemo le, ko se vsebina spremeni (ne v vsaki sličici).
  const h=Tr('<span>Voda <b>')+water+' / '+DR_NEED+Tr('</b></span><span>Bakla <b>')+Math.ceil(L*100)+Tr(' %</b></span><span class="kbd-hint">◀ ▶ / A D ali vleci po sliki</span>');
  if(h!==hudHtml)hud.innerHTML=hudHtml=h;}
 function frame(now){if(!running)return;const dt=Math.min(.05,(now-last)/1000);last=now;if(!ended)update(dt);draw();raf=requestAnimationFrame(frame);}
 raf=requestAnimationFrame(frame);
 host.dropsDebug={get water(){return water;},get time(){return time;},set time(v){time=v;},update,get jug(){return jug;},set jug(v){jug=v;},items:()=>items,fx:()=>fx,draw}; // za samodejne preizkuse
 function stop(){running=false;cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);document.removeEventListener('keyup',ku);}
 return stop;
}
