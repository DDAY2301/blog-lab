import {Tr,Trt} from './jezik.js';
// Podigra »Češnje za oblegovalce«: z obzidja mečeš češnje v košare tabora pod gradom.
// Nastaviš kot in moč, upoštevaš veter. Za zmago zadeneš 5 od 8 metov.
// startCherries(host,{sfx,onWin}) vrne funkcijo za ustavitev.
// Grafike (izvirniki v assets/izvorne/cesnje/): ozadje, metalec (3 sličice), češnja, košara (4 stopnje),
// pljusk (3 na tleh + 3 v košari), zastavica za veter (3 sličice). Dokler se slika ne naloži, se nariše preprosta oblika.
const CV_W=600,CV_H=360,GROUND=334,GRAV=300,THROWS=8,NEED=5;
// Metalec stoji na vrhu stolpa (ozadje: stolp sega do x≈130, zobčasti vrh na y≈124–138). ORIGIN = roka ob izmetu.
const CS_FEET={x:62,y:137},CS_K=.36,ORIGIN={x:CS_FEET.x+38,y:CS_FEET.y-55};
const CS_BW=54,CS_BH=CS_BW*132/160,CS_RIM=GROUND+2-CS_BH+CS_BH*.149,CS_HALF=23;
const CS_load=src=>{const i=new Image();i.src=src;return i;};
const CS_IMG={bg:CS_load('assets/cs_ozadje.webp'),thrower:CS_load('assets/cs_metalec.webp'),cherry:CS_load('assets/cs_cesnja.webp'),basket:CS_load('assets/cs_kosara.webp'),splash:CS_load('assets/cs_pljusk.webp'),flag:CS_load('assets/cs_zastava.webp')};
const CS_ok=i=>i.complete&&i.naturalWidth>0;

export function startCherries(host,{sfx=()=>{},onWin=()=>{}}={}){
 host.innerHTML=Tr('<div class="cherries"><canvas width="')+CV_W+'" height="'+CV_H+'"></canvas><div class="tunnel-hud" role="status"></div>'+
  Tr('<div class="cherry-controls"><label>Kot <input type="range" min="25" max="75" value="45" data-k="angle"><b></b></label><label>Moč <input type="range" min="160" max="520" value="340" data-k="power"><b></b></label><button class="primary">Vrzi češnjo</button></div>')+
  '<div class="tunnel-over" hidden></div></div>';
 const cv=host.querySelector('canvas'),c=cv.getContext('2d'),hud=host.querySelector('.tunnel-hud'),over=host.querySelector('.tunnel-over'),btn=host.querySelector(Tr('.cherry-controls button'));
 const inputs={};host.querySelectorAll('input').forEach(i=>{inputs[i.dataset.k]=i;i.addEventListener('input',label);});
 function label(){inputs.angle.nextElementSibling.textContent=inputs.angle.value+'°';inputs.power.nextElementSibling.textContent=Math.round((inputs.power.value-160)/3.6)+' %';}
 label();
 const reduce=matchMedia(Tr('(prefers-reduced-motion: reduce)')).matches;
 let baskets,wind,throws,hits,cherry,trail,lastTrail=[],fx,throwT,aim=null,running=true,ended=false,raf=0,last=performance.now(),msg='',msgUntil=0,hudHtml='';
 // Zasilno nebo (če ozadje še ni naloženo).
 const sky=c.createLinearGradient(0,0,0,CV_H);sky.addColorStop(0,'#9cc3d6');sky.addColorStop(1,'#e3dcc0');
 // Težavnost: veter do ±60, kot najmanj 25°, košare ob vsakem začetku malo drugje.
 function newWind(){wind=Math.round((Math.random()*2-1)*60);}
 const rx=(a,b)=>Math.round(a+Math.random()*(b-a));
 function setup(){baskets=[{x:rx(320,370),n:0},{x:rx(425,465),n:0},{x:rx(515,548),n:0}];throws=0;hits=0;cherry=null;trail=[];lastTrail=[];fx=[];aim=null;throwT=9;ended=false;over.hidden=true;btn.disabled=false;newWind();}
 setup();
 function shoot(){if(ended||cherry)return;const a=inputs.angle.value*Math.PI/180,v=+inputs.power.value;cherry={x:ORIGIN.x,y:ORIGIN.y,vx:Math.cos(a)*v,vy:-Math.sin(a)*v,rot:0};if(trail.length)lastTrail=trail;trail=[];throws++;throwT=0;btn.disabled=true;sfx('whoosh');}
 btn.addEventListener('click',shoot);
 // Tipkovnica: ←/→ kot, ↑/↓ moč, preslednica ali Enter vrže.
 const nudge=(k,d)=>{const i=inputs[k];i.value=Math.max(+i.min,Math.min(+i.max,+i.value+d));label();};
 const kd=e=>{if(ended||over.hidden===false)return;const tag=document.activeElement?.tagName;if(tag==='INPUT'&&document.activeElement.type!=='range')return;
  if(e.key===' '||e.key===Tr('Enter')){if(document.activeElement===btn||document.activeElement?.type==='range'||document.activeElement===document.body||document.activeElement===cv){e.preventDefault();shoot();}return;}
  if(document.activeElement?.type==='range')return; // drsnik sam obdela puščice
  const step={ArrowLeft:['angle',2],ArrowRight:['angle',-2],ArrowUp:['power',8],ArrowDown:['power',-8]}[e.key];if(step){e.preventDefault();nudge(...step);}};
 document.addEventListener('keydown',kd);
 // Vlečenje po sliki kot frača: povleci nazaj (stran od cilja) in spusti. Smer določi kot, dolžina moč.
 const toCanvas=e=>{const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*CV_W,y:(e.clientY-r.top)/r.height*CV_H};};
 function aimFrom(p){const vx=aim.sx-p.x,vy=p.y-aim.sy,len=Math.hypot(vx,vy);aim.len=len;if(len<12)return;
  const a=Math.round(Math.max(25,Math.min(75,Math.atan2(vy,vx)*180/Math.PI)));inputs.angle.value=a;inputs.power.value=Math.round(Math.max(160,Math.min(520,160+(len-12)*2.6)));label();}
 cv.addEventListener('pointerdown',e=>{if(ended||cherry)return;const p=toCanvas(e);aim={sx:p.x,sy:p.y,x:p.x,y:p.y,len:0,id:e.pointerId};try{cv.setPointerCapture(e.pointerId);}catch{}});
 cv.addEventListener('pointermove',e=>{if(!aim||e.pointerId!==aim.id)return;const p=toCanvas(e);aim.x=p.x;aim.y=p.y;aimFrom(p);});
 const aimEnd=e=>{if(!aim||e.pointerId!==aim.id)return;const ok=e.type==='pointerup'&&aim.len>=12;aim=null;if(ok)shoot();};
 cv.addEventListener('pointerup',aimEnd);cv.addEventListener('pointercancel',aimEnd);
 // Po zgrešenem metu pove, ali je bila češnja prekratka ali predolga (glede na najbližjo košaro).
 function missText(x){if(x>=CV_W)return Tr('Mimo – predaleč.');const b=baskets.reduce((m,b)=>Math.abs(b.x-x)<Math.abs(m.x-x)?b:m);return x<b.x?Tr('Mimo – malo prekratko.'):Tr('Mimo – malo predaleč.');}
 function land(hit,x,b){cherry=null;btn.disabled=false;if(x<CV_W)fx.push({x,b,t:0});
  if(hit){hits++;sfx('chime');msg=Tr('Zadetek!');}else{sfx('error');msg=missText(x);}msgUntil=performance.now()+1600;
  if(hits>=NEED){ended=true;btn.disabled=true;sfx('complete');over.hidden=false;over.innerHTML=Tr('<strong>Oblegovalci se čudijo!</strong><p>Polne košare svežih češenj – v gradu imajo očitno dovolj hrane.</p><button class="primary">Naprej →</button>');over.querySelector('button').onclick=()=>{stop();onWin();};return;}
  if(throws>=THROWS){ended=true;btn.disabled=true;over.hidden=false;over.innerHTML=Tr('<strong>Zmanjkalo je češenj.</strong><p>Zadel si ')+hits+' od '+NEED+Tr(' potrebnih. Poskusi znova!</p><button class="primary">Nova košara češenj</button>');over.querySelector('button').onclick=setup;return;}
  newWind();}
 function physics(dt){throwT+=dt;for(const f of fx)f.t+=dt;fx=fx.filter(f=>f.t<.6);
  if(cherry){cherry.rot+=dt*(cherry.vx>0?6:-6);for(let s=0;s<3;s++){const h=dt/3;cherry.vx+=wind*h;cherry.vy+=GRAV*h;const py=cherry.y;cherry.x+=cherry.vx*h;cherry.y+=cherry.vy*h;trail.push({x:cherry.x,y:cherry.y});
    const b=baskets.find(b=>Math.abs(cherry.x-b.x)<CS_HALF&&py<CS_RIM&&cherry.y>=CS_RIM);if(b){b.n++;land(true,b.x,b);break;}
    if(cherry.y>=GROUND||cherry.x>CV_W+20){land(false,cherry.x,null);break;}}}}
 // Sličica iz vodoravne pole: k = indeks, n = število sličic.
 function sheet(img,k,n,x,y,w,h,flip){const fw=img.naturalWidth/n;if(flip){c.save();c.translate(x+w,y);c.scale(-1,1);c.drawImage(img,k*fw,0,fw,img.naturalHeight,0,0,w,h);c.restore();}else c.drawImage(img,k*fw,0,fw,img.naturalHeight,x,y,w,h);}
 function basketStage(n){return n<=0?0:n===1?1:n===2?2:3;}
 function frame(now){if(!running)return;const dt=Math.min(.05,(now-last)/1000);last=now;physics(dt);
  // Ozadje: stolp na skali levo, dolina, tabor in zastava desno.
  if(CS_ok(CS_IMG.bg))c.drawImage(CS_IMG.bg,0,0,CV_W,CV_H);
  else{c.fillStyle=sky;c.fillRect(0,0,CV_W,CV_H);c.fillStyle='#6a8a52';c.fillRect(0,GROUND-14,CV_W,CV_H);c.fillStyle='#d9d2c0';c.fillRect(0,CS_FEET.y,130,CV_H);for(let x=30;x<130;x+=24)c.fillRect(x,CS_FEET.y-14,14,16);}
  // Zastavica na stolpu kaže veter (smer in moč).
  if(CS_ok(CS_IMG.flag)){const fk=Math.abs(wind)<12?0:Math.abs(wind)<38?1:2,fh=40,fw=fh*108/120,px=118;sheet(CS_IMG.flag,fk,3,wind<0?px-fw+fw*11/108:px-fw*11/108,124-fh,fw,fh,wind<0);}
  // Košare (stopnja polnosti) in pljusk ob pristanku.
  // Ob zadetku košara poskoči (raztegne se in vrne).
  for(const b of baskets){const hf=reduce?null:fx.find(f=>f.b===b&&f.t<.3),s=hf?Math.sin(hf.t/.3*Math.PI)*.14:0;
   if(CS_ok(CS_IMG.basket)){c.save();c.translate(b.x,GROUND+2);c.scale(1-s*.4,1+s);sheet(CS_IMG.basket,basketStage(b.n),4,-CS_BW/2,-CS_BH,CS_BW,CS_BH);c.restore();}
   else{c.fillStyle='#9b6d3e';c.beginPath();c.moveTo(b.x-22,CS_RIM);c.lineTo(b.x+22,CS_RIM);c.lineTo(b.x+16,GROUND);c.lineTo(b.x-16,GROUND);c.fill();}}
  if(CS_ok(CS_IMG.splash))for(const f of fx){const k=Math.min(2,Math.floor(f.t/.13));c.globalAlpha=f.t>.45?Math.max(0,1-(f.t-.45)/.15):1;
   if(f.b){const W=70,H=W*117/120,x0=f.x-W*.45,y0=GROUND+2-H;c.save();c.beginPath();c.rect(x0-10,y0-20,W+20,CS_RIM+3-(y0-20));c.clip();sheet(CS_IMG.splash,3+k,6,x0,y0,W,H);c.restore();}
   else{const W=62,H=W*117/120;sheet(CS_IMG.splash,k,6,f.x-W*.58,GROUND+3-H,W,H);}c.globalAlpha=1;}
  // »+1« nad zadeto košaro.
  for(const f of fx)if(f.b){c.globalAlpha=Math.max(0,1-f.t/.6);c.font=Tr('bold 18px Georgia');c.textAlign='center';c.lineWidth=4;c.strokeStyle='#3a220f';const y=CS_RIM-14-f.t*40;c.strokeText('+1',f.x,y);c.fillStyle='#f5d77a';c.fillText('+1',f.x,y);c.textAlign='left';c.globalAlpha=1;}
  // Erazmov metalec na stolpu: 0 = pripravljen, 1 = met, 2 = zamah.
  const tk=reduce||throwT>.65?0:throwT<.25?1:2;
  if(CS_ok(CS_IMG.thrower)){const w=173*CS_K,h=200*CS_K;sheet(CS_IMG.thrower,tk,3,CS_FEET.x-61.9*CS_K,CS_FEET.y-h,w,h);}
  else{c.fillStyle='#6e8052';c.fillRect(CS_FEET.x-7,CS_FEET.y-30,14,22);c.fillStyle='#c79b6d';c.beginPath();c.arc(CS_FEET.x,CS_FEET.y-36,7,0,7);c.fill();}
  // Merilo meta (pikice), sled češnje.
  if(!cherry&&!ended){const a=inputs.angle.value*Math.PI/180,v=+inputs.power.value;c.fillStyle='rgba(150,24,30,.6)';for(let t=.05;t<.35;t+=.05){c.beginPath();c.arc(ORIGIN.x+Math.cos(a)*v*t,ORIGIN.y-Math.sin(a)*v*t+GRAV*t*t/2,2.5,0,7);c.fill();}}
  // Vlečenje kot frača: elastika od mesta dotika.
  if(aim&&aim.len>=12){c.strokeStyle='rgba(60,30,15,.75)';c.lineWidth=3;c.setLineDash([6,5]);c.beginPath();c.moveTo(aim.sx,aim.sy);c.lineTo(aim.x,aim.y);c.stroke();c.setLineDash([]);
   c.fillStyle='rgba(245,215,122,.9)';c.beginPath();c.arc(aim.sx,aim.sy,5,0,7);c.fill();c.fillStyle='#c0262d';c.beginPath();c.arc(aim.x,aim.y,7,0,7);c.fill();}
  // Sled prejšnjega meta (bledo) pomaga popraviti naslednjega.
  if(!cherry&&lastTrail.length){c.fillStyle='rgba(255,250,235,.55)';for(let i=0;i<lastTrail.length;i+=6)c.fillRect(lastTrail[i].x-1.5,lastTrail[i].y-1.5,3,3);}
  c.fillStyle='rgba(192,38,45,.35)';for(const p of trail.slice(-40))c.fillRect(p.x-1,p.y-1,2,2);
  if(cherry){if(CS_ok(CS_IMG.cherry)){c.save();c.translate(cherry.x,cherry.y);c.rotate(reduce?0:cherry.rot*.3);c.drawImage(CS_IMG.cherry,-10,-10,20,20);c.restore();}
   else{c.fillStyle='#c0262d';c.beginPath();c.arc(cherry.x,cherry.y,6,0,7);c.fill();}}
  // Veter (okvirček zgoraj desno).
  c.fillStyle='rgba(23,32,24,.75)';c.fillRect(CV_W-170,10,160,30);c.fillStyle='#f1ecd8';c.font=Tr('13px Arial');c.fillText(Tr('Veter'),CV_W-160,30);
  const wl=Math.abs(wind)*1.4;c.strokeStyle='#e7c66a';c.lineWidth=3;c.beginPath();const wx=CV_W-70;c.moveTo(wx-wl/2*Math.sign(wind||1),25);c.lineTo(wx+wl/2*Math.sign(wind||1),25);c.stroke();
  if(wind){c.beginPath();const tip=wx+wl/2*Math.sign(wind);c.moveTo(tip,25);c.lineTo(tip-6*Math.sign(wind),19);c.lineTo(tip-6*Math.sign(wind),31);c.fillStyle='#e7c66a';c.fill();}else c.fillText('mirno',wx-18,30);
  // HUD prepišemo le, ko se vsebina spremeni (ne v vsaki sličici).
  const h=Tr('<span>Zadetki <b>')+hits+' / '+NEED+Tr('</b></span><span>Češnje <b>')+(THROWS-throws)+'</b></span>'+(now<msgUntil?'<em>'+msg+'</em>':Tr('<span class="kbd-hint">←→ kot · ↑↓ moč · preslednica vrže</span><span class="touch-hint">Povleci po sliki nazaj in spusti</span>'));if(h!==hudHtml)hud.innerHTML=hudHtml=h;
  raf=requestAnimationFrame(frame);}
 raf=requestAnimationFrame(frame);
 host.cherriesDebug=()=>({baskets,wind,throws,hits,setAim:(a,p)=>{inputs.angle.value=a;inputs.power.value=p;label();},shoot,cherry:()=>cherry,tick:physics,get hits(){return hits;},get throws(){return throws;},get wind(){return wind;},setWind:w=>{wind=w;},fx:()=>fx,setThrowT:t=>{throwT=t;}}); // za samodejne preizkuse
 function stop(){running=false;cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);}
 return stop;
}
