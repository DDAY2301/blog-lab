import {Tr,Trt,LANG,setLang,translateDom} from './jezik.js';
// Predjama 2.0: pikselni svet (vas, lov, gradnja) + zgodba gradu iz prve igre (zgodba.js) s podigrami prve igre.
import {createStory,STORY0} from './zgodba.js';
/* ================= pomožne funkcije ================= */
const $=s=>document.querySelector(s);
const TAU=Math.PI*2;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
const rand=(a,b)=>a+Math.random()*(b-a);
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}}
function hash(x,y){let h=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263))|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296;}
function vnoise(x,y){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,s=t=>t*t*(3-2*t);const a=hash(xi,yi),b=hash(xi+1,yi),c=hash(xi,yi+1),d=hash(xi+1,yi+1),u=s(xf),v=s(yf);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;}
function mk(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=false;return[c,x];}
function R(c,x,y,w,h,col){if(col)c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));}
function E(c,cx,cy,rx,ry,col){c.fillStyle=col;ry=Math.max(1,ry);for(let y=-ry;y<=ry;y++){const w=rx*Math.sqrt(Math.max(0,1-(y*y)/(ry*ry)));const a=Math.round(cx-w),b=Math.round(cx+w);if(b>a)c.fillRect(a,Math.round(cy+y),b-a,1);}}
function L(c,x0,y0,x1,y1,col){c.fillStyle=col;x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);let dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1,er=dx+dy;for(let i=0;i<400;i++){c.fillRect(x0,y0,1,1);if(x0===x1&&y0===y1)break;const e2=2*er;if(e2>=dy){er+=dy;x0+=sx}if(e2<=dx){er+=dx;y0+=sy}}}
const fmt=n=>{n=Math.floor(n);return n>=10000?(n/1000).toFixed(1).replace('.0','')+'K':String(n)};
function segDist(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay;const t=clamp(((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy),0,1);return Math.hypot(px-ax-t*dx,py-ay-t*dy);}
function polyDist(px,py,pl){let m=1e9;for(let i=0;i<pl.length-1;i++)m=Math.min(m,segDist(px,py,pl[i][0],pl[i][1],pl[i+1][0],pl[i+1][1]));return m;}

/* ================= zvok ================= */
// Zvok: 0 = vse, 1 = brez glasbe, 2 = tiho (gumb ♪ kroži med njimi, izbira se zapomni).
let AC=null,soundMode=0,muted=false;try{soundMode=+(localStorage.getItem('p2mute')||0)%3;muted=soundMode===2;}catch(e){}
// Imena zvokov iz podiger prve igre preslikamo na zvoke te igre.
const SFX_ALIAS={click:'ui',pickup:'coin',error:'hurt',chime:'coin',logs:'chop',success:'win',whoosh:'throw',complete:'win',drip:'splash',door:'bridge',page:'ui',quill:'ui',chest:'build',bell:'coin',chains:'hit',talk:'ui',drop:'splash'};
function sfx(type){if(muted)return;type=SFX_ALIAS[type]||type;try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();}catch(e){return}
  const S={hit:[200,80,.09,'square',.09],chop:[160,70,.08,'square',.08],coin:[880,1500,.13,'square',.05],hurt:[260,60,.28,'sawtooth',.1],swing:[520,180,.07,'triangle',.05],build:[300,700,.3,'square',.06],ui:[620,720,.05,'square',.04],splash:[700,90,.25,'triangle',.07],win:[523,1047,.45,'square',.06],throw:[300,900,.12,'triangle',.05],bridge:[90,60,.35,'sawtooth',.05],growl:[120,70,.32,'sawtooth',.07],yelp:[900,1400,.12,'triangle',.05]}[type]||[440,440,.05,'square',.04];
  // Vsak zvok je naključno malo višji ali nižji, da se ponavljanje ne sliši kot stroj.
  const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain(),pv=type==='win'?1:rand(.9,1.1);o.type=S[3];o.connect(g);g.connect(AC.destination);
  o.frequency.setValueAtTime(S[0]*pv,t);o.frequency.exponentialRampToValueAtTime(S[1]*pv,t+S[2]);g.gain.setValueAtTime(S[4],t);g.gain.exponentialRampToValueAtTime(.0008,t+S[2]);o.start(t);o.stop(t+S[2]+.03);}
// Zvoki okolja (reka, veter, ptiči, murni, prasketanje ognja) in tiha glasba v doriski lestvici.
let AMB=null;
function ambSetup(){const sr=AC.sampleRate,buf=AC.createBuffer(1,sr*2,sr),d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const loop=(type,f,q)=>{const s=AC.createBufferSource();s.buffer=buf;s.loop=true;const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=AC.createGain();g.gain.value=0;s.connect(fl);fl.connect(g);g.connect(AC.destination);s.start();return g;};
  AMB={buf,river:loop('bandpass',650,.5),wind:loop('lowpass',260,.4),bird:2,crick:1,crack:0,note:1,mi:0,wT:0,wd:999};}
function tone(f,dur,vol,type,t0,f2){const t=t0||AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0005,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}
function crackle(vol){const s=AC.createBufferSource();s.buffer=AMB.buf;const fl=AC.createBiquadFilter();fl.type='highpass';fl.frequency.value=1800;const g=AC.createGain(),t=AC.currentTime;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0005,t+.04);s.connect(fl);fl.connect(g);g.connect(AC.destination);s.start(t,Math.random()*1.5,.06);}
const MELODY=[0,3,5,7,5,3,0,null,-2,0,3,5,3,0,-2,null,0,3,5,7,10,7,5,null,3,5,3,0,-2,0,null,null,7,5,7,10,12,10,7,null,5,3,5,7,3,0,null,null];
function ambient(dt){if(!AC||AC.state!=='running')return;if(!AMB)ambSetup();const t=AC.currentTime,on=!muted,inW=scene===world,day=nightK()<.5;
  AMB.wT-=dt;if(AMB.wT<=0){AMB.wT=.4;let md=999;if(inW)for(const[wx,wy]of world.water){const dd=Math.hypot(wx*T+8-pl.x,wy*T+8-pl.y);if(dd<md)md=dd;}AMB.wd=md;}
  AMB.river.gain.setTargetAtTime(on&&inW?clamp(1-AMB.wd/140,0,1)*.06:0,t,.4);
  AMB.wind.gain.setTargetAtTime(on?(inW?.018:scene.name==='dungeon'?.03:.008):0,t,.6);
  if(!on)return;
  if(inW&&day&&(zone==='gozd'||zone==='vas')){AMB.bird-=dt;if(AMB.bird<=0){AMB.bird=rand(1.5,5);const b=rand(2600,3600),n=2+(Math.random()*3|0);for(let i=0;i<n;i++)tone(b*(1+i*.06),.09,.018,'sine',t+i*.11,b*1.25);}}
  if(inW&&!day){AMB.crick-=dt;if(AMB.crick<=0){AMB.crick=rand(.5,1.3);for(let i=0;i<3;i++)tone(4400,.03,.008,'sine',t+i*.06);}}
  const fireNear=inW?dist(pl.x,pl.y,32*T,28.6*T)<110:scene.ents.some(e=>e.kind==='hearth'&&e.on());
  if(fireNear){AMB.crack-=dt;if(AMB.crack<=0){AMB.crack=rand(.05,.35);crackle(rand(.01,.035));}}
  if(soundMode===0){AMB.note-=dt;if(AMB.note<=0){AMB.note=.42;const s=MELODY[AMB.mi++%MELODY.length];const base=scene.name==='dungeon'?146.83:293.66;
    if(s!=null){tone(base*Math.pow(2,s/12),.9,.022,'triangle');if(AMB.mi%8===1)tone(base/2*Math.pow(2,(s>5?7:0)/12),1.6,.016,'sine');}}}}

/* ================= stanje in shranjevanje ================= */
const clone=o=>JSON.parse(JSON.stringify(o));
const S0={res:{gold:20,meat:10,stone:0,wood:0},b:{zaga:0,kamnolom:0,lovska:0,kovacnica:0,trznica:0},q:0,stats:{wood:0,stone:0,deer:0,boar:0},flags:{},sword:1,armor:0,facts:[],story:clone(STORY0),room:'world',tut:0};
const SKEY='predjama-2-v1';
function load(){try{const s=JSON.parse(localStorage.getItem(SKEY));if(s&&s.res){const b=clone(S0);for(const k of['res','b','stats','flags','story'])Object.assign(b[k],s[k]||{});b.room=['world','guardroom','dungeon','hall'].includes(s.room)?s.room:'world';b.q=s.q||0;b.sword=s.sword||1;b.armor=s.armor||0;b.facts=s.facts||[];b.garden=s.garden||null;b.water=s.water;b.ch=s.ch||null;b.sup=s.sup||null;b.tut=s.tut!=null?s.tut:((s.stats&&s.stats.wood)||s.q?99:0);return b;}}catch(e){}return null;}
// Igra v dveh zavihkih: shranjuje le zadnji odprti zavihek, drugi se ustavi (sicer bi si prepisovala napredek).
const TAB_ID=Math.random().toString(36).slice(2);let otherTab=false;
try{localStorage.setItem('p2tab',TAB_ID);}catch(e){}
addEventListener('storage',e=>{if(e.key!=='p2tab'||!e.newValue||e.newValue===TAB_ID||otherTab)return;otherTab=true;paused=true;
  const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:50;background:rgba(10,8,6,.88);display:flex;align-items:center;justify-content:center;padding:20px';
  d.innerHTML=Tr('<div style="max-width:420px;text-align:center;background:#f2e4c2;color:#3a2614;border:4px solid #6b4426;border-radius:10px;padding:22px;font-family:Rubik,sans-serif"><div class="eyebrow">Predjama</div><h2>Igra je odprta v drugem zavihku</h2><p>Da se napredek ne prepiše, igraš lahko samo v enem zavihku. Tukaj je igra ustavljena.</p><div class="btns" style="justify-content:center"><button class="btn" id="tabHere">Igraj tukaj</button></div></div>');
  document.body.appendChild(d);d.querySelector('#tabHere').onclick=()=>{try{localStorage.setItem('p2tab',TAB_ID);}catch(e){}location.reload();};});
function save(){if(otherTab)return;try{localStorage.setItem(SKEY,JSON.stringify(st));}catch(e){}}
let saved=load();
let st=saved?clone(saved):clone(S0);

/* ================= ikone ================= */
function iconCanvas(kind){const[c,x]=mk(12,12);
  if(kind==='gold'){E(x,6,6,5,5,'#7a4e0c');E(x,6,6,4,4,'#f3c94b');E(x,6,6,2,2,'#d9a52a');R(x,4,3,2,1,'#fff3b0');}
  if(kind==='meat'){E(x,5,6,4,4,'#7a1e1e');E(x,5,6,3,3,'#d0564a');E(x,4,5,1,1,'#f2a49a');R(x,8,7,3,2,'#efe6d2');R(x,10,6,2,1,'#efe6d2');R(x,10,9,2,1,'#efe6d2');}
  if(kind==='stone'){E(x,6,7,5,4,'#3c3a37');E(x,6,6,4,3,'#9a958b');E(x,5,5,2,1,'#c9c4b8');}
  if(kind==='wood'){R(x,1,3,10,6,'#5b3a21');R(x,1,4,10,4,'#8a5a30');E(x,10,6,2,3,'#3b2412');E(x,10,6,1,2,'#d4a86a');R(x,2,5,6,1,'#6b4426');}
  if(kind==='heart'||kind==='heartE'){const col=kind==='heart'?'#e0342a':'#3a1a16',hi=kind==='heart'?'#ff9b8a':'#5a2a26';R(x,2,3,3,1,'#1a0805');R(x,7,3,3,1,'#1a0805');R(x,1,4,10,4,'#1a0805');R(x,2,8,8,1,'#1a0805');R(x,3,9,6,1,'#1a0805');R(x,5,10,2,1,'#1a0805');
    R(x,2,4,3,1,col);R(x,7,4,3,1,col);R(x,2,5,8,3,col);R(x,3,8,6,1,col);R(x,4,9,4,1,col);R(x,3,5,1,1,hi);R(x,3,4,1,1,hi);}
  return c;}
const ICON={},ICONURL={};
for(const k of['gold','meat','stone','wood','heart','heartE']){ICON[k]=iconCanvas(k);ICONURL[k]=ICON[k].toDataURL();}
// Naslikane ikone surovin in src (assets/izvorne/svet/nove/ikone.png); prazno srce je potemnjeno srce.
{const IK={gold:'assets/nv_ik_zlato.webp',meat:'assets/nv_ik_meso.webp',stone:'assets/nv_ik_kamen.webp',wood:'assets/nv_ik_les.webp',heart:'assets/nv_ik_srce.webp'};
  for(const k in IK){const im=new Image();im.crossOrigin='anonymous';im.onload=()=>{ICON[k]=im;if(k==='heart'){const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const g=c.getContext('2d');g.drawImage(im,0,0);
    g.globalCompositeOperation='source-atop';g.fillStyle='rgba(38,28,28,.78)';g.fillRect(0,0,c.width,c.height);ICONURL.heartE=c.toDataURL();try{lastHearts=null;updateHUD();}catch(e){}}};im.src=IK[k];ICONURL[k]=IK[k];}}
const RES_NAMES={gold:'zlatnikov',meat:'mesa',stone:'kamna',wood:'lesa'};
const ico=k=>`<img src="${ICONURL[k]}" alt="">`;

/* ================= liki ================= */
function drawPerson(c,x,y,o){
  x=Math.round(x);y=Math.round(y);const d=o.dir||0;const f=o.moving?Math.floor((o.anim||0)*9)%4:0;const s=[0,1,0,-1][f];
  const skin=o.skin||'#efc39a',hair=o.hair||'#4a2c1a',shirt=o.shirt||'#8b5a2b',pants=o.pants||'#3d3326',boots=o.boots||'#24180f';
  if(!o.noShadow)E(c,x,y,5,2,'rgba(0,0,0,.32)');
  if(o.cape&&d!==1)R(c,x-4,y-13,8,10,o.cape);
  if(d>=2){R(c,x-2+s,y-6,2,4,pants);R(c,x-2+s,y-2,3,2,boots);R(c,x-s,y-6,2,4,pants);R(c,x-s,y-2,3,2,boots);}
  else{const a=s>0?-1:0,b=s<0?-1:0;R(c,x-3,y-6+a,2,4,pants);R(c,x-3,y-2+a,2,2,boots);R(c,x+1,y-6+b,2,4,pants);R(c,x+1,y-2+b,2,2,boots);}
  R(c,x-4,y-13,8,8,shirt);
  if(o.apron)R(c,x-3,y-11,6,6,o.apron);
  if(o.tabard){R(c,x-3,y-13,6,8,o.tabard);R(c,x-3,y-10,6,1,'#151515');R(c,x-1,y-12,2,3,'#151515');}
  R(c,x-4,y-6,8,1,o.belt||'#2e1c0e');R(c,x+3,y-13,1,7,'rgba(0,0,0,.2)');
  const as=o.moving?s:0;
  if(d<2){R(c,x-6,y-13+(as>0?1:0),2,5,shirt);R(c,x-6,y-8+(as>0?1:0),2,2,skin);R(c,x+4,y-13+(as<0?1:0),2,5,shirt);R(c,x+4,y-8+(as<0?1:0),2,2,skin);}
  else{const ax=x-1+(d===2?as:-as);R(c,ax,y-13,2,5,shirt);R(c,ax,y-8,2,2,skin);}
  R(c,x-4,y-21,8,8,skin);
  if(d===1){R(c,x-4,y-22,8,8,hair);}
  else if(d===0){R(c,x-4,y-22,8,3,hair);R(c,x-4,y-19,1,3,hair);R(c,x+3,y-19,1,3,hair);R(c,x-2,y-17,1,2,'#1a1210');R(c,x+1,y-17,1,2,'#1a1210');if(o.beard)R(c,x-3,y-15,6,2,hair);}
  else{const L_=d===2;R(c,x-4,y-22,8,3,hair);R(c,L_?x+1:x-4,y-19,3,4,hair);R(c,L_?x-3:x+2,y-17,1,2,'#1a1210');if(o.beard)R(c,L_?x-4:x,y-15,4,2,hair);}
  const hc=o.hatCol;
  if(o.hat==='helm'){R(c,x-5,y-23,10,4,'#9aa0a6');R(c,x-6,y-20,12,2,'#6c7278');R(c,x-3,y-24,6,1,'#c8ced4');}
  else if(o.hat==='chef'){R(c,x-4,y-27,8,6,'#f4f0e6');R(c,x-5,y-28,10,3,'#ffffff');R(c,x-4,y-22,8,1,'#d8d2c4');}
  else if(o.hat==='straw'){R(c,x-7,y-21,14,2,'#d9b45a');R(c,x-4,y-24,8,3,'#c9a24a');R(c,x-4,y-22,8,1,'#8a6a2a');}
  else if(o.hat==='hood'){R(c,x-5,y-23,10,4,hc);R(c,x-5,y-19,1,6,hc);R(c,x+4,y-19,1,6,hc);if(d===1)R(c,x-5,y-21,10,7,hc);}
  else if(o.hat==='scarf'){R(c,x-5,y-23,10,4,hc);R(c,x-5,y-19,2,5,hc);R(c,x+3,y-19,2,5,hc);if(d===1)R(c,x-5,y-21,10,7,hc);}
  else if(o.hat==='cap'){R(c,x-5,y-23,10,3,hc);R(c,x+(d===2?-7:d===3?3:-2),y-21,4,1,hc);}
  if(o.cape&&d===1)R(c,x-5,y-14,10,11,o.cape);
  if(o.tool&&!o.swinging)drawTool(c,x,y,d,o.tool);
}
function drawTool(c,x,y,d,t){
  const hx=d===2?x-5:d===3?x+5:d===1?x-5:x+5,hy=y-8;
  if(t==='spear'){L(c,hx,hy+4,hx,hy-18,'#7a5030');R(c,hx-1,hy-21,3,3,'#c8ced4');}
  else if(t==='axe'){L(c,hx,hy+2,hx,hy-9,'#7a5030');R(c,hx,hy-9,3,3,'#a8aeb4');}
  else if(t==='bow'){L(c,hx,hy-9,hx+2,hy-4,'#6b4426');L(c,hx+2,hy-4,hx,hy+2,'#6b4426');L(c,hx,hy-9,hx,hy+2,'#e8e0c8');}
  else if(t==='torch'){L(c,hx,hy+2,hx,hy-6,'#6b4426');const f=Math.sin(performance.now()/60)>0;R(c,hx-1,hy-9,3,3,'#ff9a2e');R(c,hx,hy-(f?11:10),1,2,'#ffe066');}
  else if(t==='ladle'){L(c,hx,hy+2,hx,hy-8,'#9a7a4a');R(c,hx-1,hy+2,3,2,'#9a7a4a');}
  else if(t==='hammer'){L(c,hx,hy+2,hx,hy-7,'#7a5030');R(c,hx-2,hy-9,5,3,'#6c7278');}
  else if(t==='scroll'){R(c,hx-1,hy-4,3,7,'#efe2bf');R(c,hx-1,hy-4,3,1,'#b8935a');}
  else if(t==='halberd'){L(c,hx,hy+6,hx,hy-22,'#5b3a21');R(c,hx-3,hy-22,6,4,'#c8ced4');R(c,hx,hy-26,1,4,'#c8ced4');}
}
function drawSwing(c,x,y,d,p,col){
  const base=[Math.PI/2,-Math.PI/2,Math.PI,0][d];const a0=base-1.3,a1=base+1.3;const a=a0+(a1-a0)*p;const cx=x,cy=y-9;
  for(let k=0;k<12;k++){const aa=a0+(a-a0)*(k/12);const r=13;R(c,cx+Math.cos(aa)*r,cy+Math.sin(aa)*r*.8,1,1,'rgba(255,255,255,'+(.15+k/20)+')');}
  L(c,cx+Math.cos(a)*3,cy+Math.sin(a)*3,cx+Math.cos(a)*14,cy+Math.sin(a)*12,col||'#e6edf3');
  R(c,cx+Math.cos(a)*4-1,cy+Math.sin(a)*4-1,3,3,'#7a5030');
}
function mirror(c,x,s){return(dx,dy,w,h,col)=>{if(s>0)R(c,x+dx,dy,w,h,col);else R(c,x-dx-w,dy,w,h,col);};}
function drawDeer(c,x,y,o){
  x=Math.round(x);y=Math.round(y);const s=o.face||1;const M=mirror(c,x,s);
  if(o.dead){E(c,x,y,14,3,'rgba(0,0,0,.3)');E(c,x,y-4,12,4,'#7a4a28');E(c,x,y-3,9,2,'#c8a070');M(10,y-7,6,4,'#7a4a28');M(4,y-1,10,1,'#5a3418');L(c,x+s*12,y-8,x+s*16,y-16,'#e0cfa6');L(c,x+s*14,y-12,x+s*19,y-13,'#e0cfa6');return;}
  const f=o.moving?Math.floor((o.anim||0)*10)%2:0;
  E(c,x,y,12,3,'rgba(0,0,0,.3)');
  const lc='#6a3f22';M(-9+f,y-10,2,10,lc);M(-6-f,y-10,2,10,lc);M(6+f,y-10,2,10,lc);M(9-f,y-10,2,10,lc);
  M(-9+f,y-1,2,1,'#221510');M(-6-f,y-1,2,1,'#221510');M(6+f,y-1,2,1,'#221510');M(9-f,y-1,2,1,'#221510');
  const body=o.flash?'#fff':'#8a5530';
  E(c,x,y-14,12,5,body);E(c,x+s*1,y-11,8,2,'#c8a070');M(-10,y-18,16,1,'#6a3f22');M(-13,y-17,2,3,'#f2ead8');
  M(8,y-25,4,10,body);M(10,y-28,6,5,body);M(15,y-26,3,3,'#4a2a18');M(13,y-27,1,1,'#111');M(9,y-30,2,2,'#6a3f22');
  if(!o.doe){const ac='#e0cfa6',ax=x+s*11,ay=y-29;L(c,ax,ay,ax-s*4,ay-10,ac);L(c,ax-s*4,ay-10,ax-s*9,ay-14,ac);L(c,ax-s*2,ay-5,ax+s*3,ay-10,ac);L(c,ax-s*4,ay-10,ax-s*2,ay-16,ac);L(c,ax-s*6,ay-12,ax-s*11,ay-11,ac);}
}
function drawBoar(c,x,y,o){
  x=Math.round(x);y=Math.round(y);const s=o.face||1;const M=mirror(c,x,s);
  if(o.dead){E(c,x,y,10,3,'rgba(0,0,0,.3)');E(c,x,y-3,9,3,'#4a3a30');M(8,y-5,4,3,'#c29a86');return;}
  const f=o.moving?Math.floor((o.anim||0)*14)%2:0;
  E(c,x,y,9,2,'rgba(0,0,0,.3)');
  M(-6+f,y-4,2,4,'#2e241e');M(-3-f,y-4,2,4,'#2e241e');M(3+f,y-4,2,4,'#2e241e');M(6-f,y-4,2,4,'#2e241e');
  const bc=o.flash?'#fff':'#4d3d32';E(c,x,y-8,9,5,bc);M(-7,y-13,13,2,'#2e241e');for(let i=-6;i<6;i+=2)M(i,y-14,1,1,'#2e241e');
  M(7,y-11,5,6,bc);M(11,y-9,3,3,'#c29a86');M(11,y-7,1,2,'#f2ead8');M(9,y-10,1,1,'#ff5544');M(7,y-13,2,2,'#2e241e');
}
function drawBat(c,x,y,o){x=Math.round(x);y=Math.round(y);const f=Math.floor((o.anim||0)*12)%2;E(c,x,y+10,4,1,'rgba(0,0,0,.25)');const col=o.flash?'#fff':'#3d2a52';
  E(c,x,y,3,3,col);R(c,x-2,y-4,1,2,col);R(c,x+1,y-4,1,2,col);R(c,x-1,y-1,1,1,'#ff4040');R(c,x+1,y-1,1,1,'#ff4040');
  if(f){L(c,x-3,y,x-9,y-5,col);L(c,x-9,y-5,x-7,y+1,col);L(c,x+3,y,x+9,y-5,col);L(c,x+9,y-5,x+7,y+1,col);R(c,x-8,y-4,3,3,col);R(c,x+5,y-4,3,3,col);}
  else{L(c,x-3,y,x-9,y+3,col);L(c,x+3,y,x+9,y+3,col);R(c,x-8,y,4,2,col);R(c,x+4,y,4,2,col);}}

/* ================= sprajti ================= */
function sprPine(seed,autumn){const[c,x]=mk(26,44);const r=mulberry(seed);E(x,13,41,9,3,'rgba(0,0,0,.28)');R(x,11,33,4,9,'#5b3a22');R(x,13,33,2,9,'#3f2616');
  const col=autumn?['#8f6a2a','#5e451c','#b88c3e']:['#2f6b3a','#1d4a2a','#4b8d45'];
  for(const[top,h,w]of[[2,13,14],[9,14,20],[17,17,26]]){for(let i=0;i<h;i++){const ww=Math.max(1,Math.round((i+1)/h*w/2));R(x,13-ww,top+i,ww*2,1,col[0]);R(x,13+1,top+i,ww-1,1,col[1]);if(r()<.45)R(x,13-ww+1+Math.floor(r()*ww),top+i,1,1,col[2]);}R(x,13-w/2,top+h-1,w,1,col[1]);}
  return c;}
function sprOak(seed,autumn){const[c,x]=mk(34,40);const r=mulberry(seed);E(x,17,37,12,3,'rgba(0,0,0,.28)');R(x,15,25,5,13,'#5b3a22');R(x,18,25,2,13,'#3f2616');L(x,16,27,11,22,'#5b3a22');
  const pal=autumn?(r()<.5?['#c06a28','#8a4420','#eaa04a','#6d3518']:['#d0a030','#9a7020','#f0c860','#6a4a14']):['#3e7a3a','#2a5a2c','#62a04c','#1e4424'];
  const bl=[[17,15,12,9],[9,18,7,6],[25,18,7,6],[17,8,9,6]];
  for(const b of bl)E(x,b[0],b[1]+1,b[2],b[3],pal[3]);for(const b of bl)E(x,b[0],b[1],b[2],b[3],pal[0]);
  for(let i=0;i<200;i++){const b=bl[Math.floor(r()*bl.length)];const a=r()*TAU,rr=Math.sqrt(r());const px=Math.round(b[0]+Math.cos(a)*rr*(b[2]-1)),py=Math.round(b[1]+Math.sin(a)*rr*(b[3]-1));const sh=(py-b[1])/b[3]+(px-b[0])/b[2]*.4;R(x,px,py,2,1,sh>.35?pal[1]:sh<-.45?pal[2]:pal[0]);}
  return c;}
function sprStump(){const[c,x]=mk(16,12);E(x,8,9,7,2,'rgba(0,0,0,.25)');R(x,3,4,10,5,'#5b3a22');E(x,8,4,5,2,'#c99a5e');E(x,8,4,3,1,'#a87444');R(x,8,4,1,1,'#6b4426');return c;}
function sprRock(seed){const r=mulberry(seed);const w=22,h=18;const[c,x]=mk(w,h);E(x,11,15,10,2,'rgba(0,0,0,.3)');E(x,11,10,10,6,'#55524c');E(x,10,9,9,5,'#8a867d');E(x,8,7,5,3,'#aaa598');for(let i=0;i<7;i++)R(x,3+r()*15,5+r()*8,1+r()*3,1,'#6b675f');if(r()<.5){R(x,14,6,2,1,'#6fae4a');R(x,15,5,1,1,'#6fae4a');}return c;}
function sprCliffTree(seed){return sprPine(seed,false);}
function thatchRows(x,cx,top,rows,hw0,k,c1,c2,c3,r){for(let i=0;i<rows;i++){const hw=Math.round(hw0+i*k);R(x,cx-hw,top+i,hw*2,1,i%3===2?c2:c1);for(let j=0;j<3;j++)if(r()<.6)R(x,cx-hw+Math.floor(r()*hw*2),top+i,1,1,c3);}R(x,cx-Math.round(hw0+(rows-1)*k),top+rows-1,Math.round(hw0+(rows-1)*k)*2,1,'#5a3a14');}
function sprHutRound(seed){const r=mulberry(seed);const[c,x]=mk(50,54);E(x,25,51,23,3,'rgba(0,0,0,.3)');
  R(x,9,30,32,21,'#cdb68b');for(const px of[9,19,30,39])R(x,px,30,2,21,'#4a3020');R(x,9,49,32,2,'#3a2414');R(x,9,38,32,1,'#4a3020');
  R(x,21,37,8,14,'#3a2414');R(x,22,38,6,13,'#5a3a22');R(x,26,44,1,1,'#d9b45a');R(x,33,35,5,5,'#2a1a0d');R(x,34,36,3,3,'#f6d36b');
  thatchRows(x,25,4,30,2,.78,'#b8893f','#8f6428','#d9aa5a',r);R(x,24,1,2,4,'#5a3a14');return c;}
function sprHouse(seed){const r=mulberry(seed);const[c,x]=mk(58,52);E(x,29,49,27,3,'rgba(0,0,0,.3)');
  R(x,6,26,46,23,'#d2bf96');for(const px of[6,20,36,50])R(x,px,26,2,23,'#4a3020');R(x,6,36,46,2,'#4a3020');L(x,8,28,20,36,'#4a3020');L(x,50,28,38,36,'#4a3020');R(x,6,47,46,2,'#3a2414');
  R(x,25,35,9,14,'#3a2414');R(x,26,36,7,13,'#6b4426');R(x,11,38,6,6,'#2a1a0d');R(x,12,39,4,4,'#f6d36b');R(x,41,38,6,6,'#2a1a0d');R(x,42,39,4,4,r()<.5?'#f6d36b':'#3a2a1a');
  for(let i=0;i<22;i++){const w=Math.round(14+i*1.05);R(x,29-w,5+i,w*2,1,i%3===2?'#8f6428':'#b8893f');for(let j=0;j<4;j++)if(r()<.6)R(x,29-w+Math.floor(r()*w*2),5+i,1,1,'#d9aa5a');}
  R(x,6,26,46,1,'#5a3a14');R(x,15,4,28,2,'#7a5424');R(x,40,8,5,8,'#6c665e');R(x,40,7,5,1,'#4a4540');return c;}
function sprWell(){const[c,x]=mk(22,28);E(x,11,25,10,2,'rgba(0,0,0,.3)');R(x,3,15,16,10,'#7d776c');for(let i=0;i<3;i++)R(x,3,17+i*3,16,1,'#5d584f');E(x,11,15,8,2,'#1a2a34');R(x,3,4,2,12,'#5b3a21');R(x,17,4,2,12,'#5b3a21');R(x,1,2,20,3,'#8f6428');R(x,1,4,20,1,'#5a3a14');R(x,10,8,3,4,'#6b4426');L(x,11,5,11,8,'#ccc');return c;}
function sprBoard(){const[c,x]=mk(22,26);E(x,11,23,9,2,'rgba(0,0,0,.3)');R(x,3,8,2,16,'#4a2c18');R(x,17,8,2,16,'#4a2c18');R(x,1,4,20,12,'#8a5a30');R(x,1,4,20,1,'#5a3a22');R(x,4,6,6,7,'#efe2bf');R(x,12,7,6,5,'#efe2bf');R(x,5,8,4,1,'#8a7050');R(x,5,10,3,1,'#8a7050');R(x,13,9,4,1,'#8a7050');R(x,6,6,1,1,'#c43e2c');return c;}
function sprBarrels(){const[c,x]=mk(22,16);E(x,11,14,10,2,'rgba(0,0,0,.3)');for(const bx_ of[2,11]){R(x,bx_,3,9,11,'#7a4a24');R(x,bx_,5,9,1,'#3a2a1a');R(x,bx_,11,9,1,'#3a2a1a');R(x,bx_+2,3,1,11,'#9a6a3a');E(x,bx_+4.5,3,4,1,'#5a3418');}return c;}
function sprLogpile(){const[c,x]=mk(28,16);E(x,14,14,13,2,'rgba(0,0,0,.3)');for(const[lx,ly]of[[5,11],[12,11],[19,11],[8,6],[15,6],[12,2]]){R(x,lx-4,ly,18-lx+lx,0,'#000');E(x,lx,ly+1,3,3,'#5b3a21');E(x,lx,ly+1,2,2,'#c99a5e');R(x,lx,ly+1,1,1,'#8a5a30');}return c;}
function sprCart(){const[c,x]=mk(34,22);E(x,17,20,15,2,'rgba(0,0,0,.3)');R(x,4,8,24,7,'#7a4a24');R(x,4,8,24,1,'#9a6a3a');for(let i=0;i<4;i++){R(x,6+i*5,4,5,4,'#8a5a30');E(x,8+i*5,5,1,1,'#c99a5e');}L(x,28,12,33,14,'#5b3a21');for(const wx of[9,23]){E(x,wx,16,4,4,'#3a2414');E(x,wx,16,3,3,'#6b4426');R(x,wx,16,1,1,'#222');}return c;}
function sprHay(){const[c,x]=mk(22,18);E(x,11,16,10,2,'rgba(0,0,0,.3)');E(x,11,10,10,7,'#b8933a');E(x,10,8,8,5,'#d9b45a');for(let i=0;i<10;i++)R(x,3+Math.random()*16,5+Math.random()*9,2,1,'#8f6c28');return c;}
function sprCrop(kind){const[c,x]=mk(12,12);
  if(kind==='wheat'){for(let i=0;i<4;i++){L(x,2+i*3,11,2+i*3,3,'#c9a24a');R(x,1+i*3,2,3,3,'#e2c060');}}
  if(kind==='cab'){E(x,6,8,4,3,'#3c7a3a');E(x,6,7,3,2,'#7cc06a');R(x,5,6,2,1,'#a8e090');}
  if(kind==='pump'){R(x,5,3,1,2,'#3c7a3a');E(x,6,8,4,3,'#c0601a');E(x,5,7,3,2,'#e88a30');R(x,6,5,1,6,'#a04a10');}
  return c;}
function sprFenceH(){const[c,x]=mk(16,12);R(x,0,4,16,2,'#8a5a30');R(x,0,8,16,2,'#8a5a30');R(x,0,5,16,1,'#5b3a21');R(x,1,2,3,10,'#6b4426');R(x,1,2,3,1,'#9a6a3a');return c;}
function sprFenceV(){const[c,x]=mk(6,18);R(x,2,0,2,18,'#8a5a30');R(x,1,4,4,12,'#6b4426');R(x,1,4,4,1,'#9a6a3a');return c;}
function sprStake(){const[c,x]=mk(16,28);E(x,8,26,8,2,'rgba(0,0,0,.25)');for(let i=0;i<3;i++){const sx=1+i*5;R(x,sx,6,5,21,i%2?'#6b4426':'#7a5030');R(x,sx+1,3,3,3,'#7a5030');R(x,sx+2,1,1,2,'#7a5030');R(x,sx+4,6,1,21,'#3a2414');}R(x,0,12,16,2,'#4a2c18');R(x,0,21,16,2,'#4a2c18');return c;}
function sprGate(){const[c,x]=mk(16,34);R(x,0,4,16,28,'#5b3a21');for(let i=0;i<4;i++)R(x,i*4,4,1,28,'#3a2414');R(x,0,10,16,2,'#2a1a0d');R(x,0,24,16,2,'#2a1a0d');R(x,0,2,16,2,'#7a5030');return c;}
function eagle(x,ox,oy,col){const P=['..#.#..','.#####.','#######','.#####.','..###..','.#.#.#.'];P.forEach((row,j)=>{for(let i=0;i<row.length;i++)if(row[i]==='#')R(x,ox+i,oy+j,1,1,col);});}
function sprTent(seed,big){const w=big?44:36,h=big?36:30;const[c,x]=mk(w,h);const cx=w/2;E(x,cx,h-3,w/2-1,3,'rgba(0,0,0,.3)');
  const top=4,bot=h-4;for(let y=top;y<bot;y++){const hw=Math.round((y-top)/(bot-top)*(w/2-2));const stripe=Math.floor((y-top)/4)%2;R(x,cx-hw,y,hw*2,1,stripe?'#e6dcc4':'#e1b83a');R(x,cx,y,hw,1,stripe?'#c9bfa5':'#b8942a');}
  for(let y=bot-12;y<bot;y++){const hw=Math.round((y-(bot-12))/12*5);R(x,cx-hw,y,hw*2,1,'#2a1a0d');}
  R(x,cx,0,1,5,'#5b3a21');R(x,cx+1,0,6,3,'#f0c330');R(x,cx+2,1,2,1,'#111');return c;}
function sprFlag(){const[c,x]=mk(18,40);E(x,3,38,3,1,'rgba(0,0,0,.3)');R(x,2,2,2,37,'#5b3a21');R(x,4,3,13,15,'#f0c330');R(x,4,3,13,1,'#ffe27a');R(x,16,3,1,15,'#b8942a');eagle(x,7,7,'#151515');return c;}
function sprCannon(){const[c,x]=mk(36,20);E(x,18,18,16,2,'rgba(0,0,0,.3)');R(x,12,10,18,5,'#6b4426');R(x,1,6,24,6,'#7a6a4a');R(x,1,6,24,2,'#a89060');R(x,0,5,3,8,'#5a4a30');R(x,22,5,4,8,'#5a4a30');E(x,15,15,4,4,'#3a2414');E(x,15,15,2,2,'#6b4426');E(x,27,15,4,4,'#3a2414');E(x,27,15,2,2,'#6b4426');for(let i=0;i<3;i++)E(x,32-i*3,16,1.5,1.5,'#2a2a2a');return c;}
function sprWinch(){const[c,x]=mk(22,24);E(x,11,22,10,2,'rgba(0,0,0,.3)');R(x,2,8,3,14,'#5b3a21');R(x,17,8,3,14,'#5b3a21');R(x,3,11,16,5,'#7a5030');for(let i=0;i<4;i++)R(x,5+i*4,11,1,5,'#c8ced4');L(x,10,13,10,2,'#6b4426');L(x,10,2,15,2,'#6b4426');R(x,1,20,20,2,'#4a2c18');return c;}
function sprTorchPost(){const[c,x]=mk(8,24);E(x,4,22,3,1,'rgba(0,0,0,.3)');R(x,3,6,2,17,'#5b3a21');R(x,2,5,4,2,'#3a2a1a');return c;}
function sprCave(){const[c,x]=mk(36,30);E(x,18,22,16,14,'#2a221c');E(x,18,24,13,12,'#0b0806');R(x,2,28,32,2,'#2a221c');for(let i=0;i<5;i++)R(x,8+i*5,9+(i%2)*2,2,3+(i%2)*2,'#3b332c');return c;}
function sprPonor(){const[c,x]=mk(44,30);E(x,22,24,20,14,'#1f1a16');E(x,22,26,17,12,'#060404');for(let i=0;i<6;i++)R(x,8+i*5,11+(i%2)*2,2,3+(i%3),'#3b332c');R(x,4,26,36,4,'#2f5f7a');R(x,8,27,10,1,'#6aa4c0');return c;}
function sprCrate(){const[c,x]=mk(16,16);E(x,8,14,7,2,'rgba(0,0,0,.35)');R(x,1,3,14,11,'#8a5a30');R(x,1,3,14,1,'#b88050');R(x,1,8,14,1,'#5b3a21');L(x,2,4,14,13,'#5b3a21');R(x,1,3,1,11,'#5b3a21');R(x,14,3,1,11,'#5b3a21');E(x,5,2,2,1.5,'#c4202a');E(x,9,2,2,1.5,'#c4202a');R(x,6,0,1,2,'#3c7a3a');return c;}
function sprPlot(){const[c,x]=mk(52,36);for(const[px,py]of[[4,8],[46,8],[4,30],[46,30]]){R(x,px,py-6,3,8,'#6b4426');R(x,px,py-6,3,1,'#9a6a3a');}
  for(let i=6;i<46;i+=4){R(x,i,4,2,1,'#e8e0c8');R(x,i,26,2,1,'#e8e0c8');}for(let j=4;j<26;j+=4){R(x,5,j,1,2,'#e8e0c8');R(x,47,j,1,2,'#e8e0c8');}
  R(x,23,10,2,16,'#5b3a21');R(x,15,6,18,9,'#8a5a30');R(x,15,6,18,1,'#b88050');R(x,22,8,4,5,'#f3c94b');R(x,23,9,2,1,'#3a2414');R(x,23,11,2,1,'#3a2414');
  E(x,36,27,6,3,'#5b3a21');E(x,36,26,5,2,'#8a5a30');E(x,13,27,5,3,'#6b6760');E(x,12,26,4,2,'#9a958b');return c;}

/* stavbe vasi */
const BSPR={};
function sprZaga(){const[c,x]=mk(58,48);E(x,29,45,27,3,'rgba(0,0,0,.3)');
  for(const[lx,ly]of[[7,40],[15,40],[11,33],[7,26+7],[15,33]]){E(x,lx,ly,4,4,'#5b3a21');E(x,lx,ly,3,3,'#c99a5e');R(x,lx,ly,1,1,'#8a5a30');}
  R(x,21,16,3,29,'#4a2c18');R(x,52,16,3,29,'#4a2c18');for(let i=0;i<11;i++)R(x,17,6+i,40,1,i%3===0?'#5a3a22':'#7a5030');R(x,17,17,40,2,'#3a2414');
  R(x,24,34,28,4,'#8a5a30');R(x,26,38,2,7,'#4a2c18');R(x,48,38,2,7,'#4a2c18');R(x,26,29,24,5,'#a87444');R(x,26,29,24,1,'#c99a5e');E(x,50,31,2,2,'#d4a86a');
  E(x,38,30,8,8,'#7c8288');E(x,38,30,6,6,'#c4c9ce');E(x,38,30,1,1,'#333');for(let k=0;k<14;k++){const a=k/14*TAU;R(x,38+Math.cos(a)*8.5,30+Math.sin(a)*8.5,1,1,'#4a5056');}
  for(let i=0;i<8;i++)R(x,28+Math.random()*20,44+Math.random()*2,1,1,'#e0c08a');return c;}
function sprKamnolom(){const[c,x]=mk(58,48);E(x,29,45,27,3,'rgba(0,0,0,.3)');
  R(x,4,22,26,22,'#7d776c');for(let j=0;j<4;j++)for(let i=0;i<4;i++)R(x,4+i*7+(j%2)*3,22+j*5,1,5,'#5d584f');for(let j=0;j<5;j++)R(x,4,22+j*5,26,1,'#5d584f');
  for(let i=0;i<10;i++)R(x,2,12+i,30,1,i%2?'#3d3a40':'#4d4a52');R(x,13,32,8,12,'#2a1a0d');
  for(const[bx_,by]of[[36,40],[44,40],[40,34],[50,40]]){R(x,bx_,by,7,5,'#9a958b');R(x,bx_,by,7,1,'#c4bfb3');R(x,bx_+6,by,1,5,'#6b675f');}
  R(x,52,10,2,30,'#5b3a21');R(x,38,10,16,2,'#5b3a21');L(x,40,12,40,24,'#d8c8a0');R(x,37,24,7,5,'#9a958b');L(x,30,40,35,30,'#6b4426');R(x,33,29,5,2,'#a8aeb4');return c;}
function sprLovska(){const[c,x]=mk(58,50);E(x,29,47,27,3,'rgba(0,0,0,.3)');
  for(let j=0;j<10;j++){R(x,6,24+j*2.2,38,2,j%2?'#7a4a24':'#8f5a2c');E(x,6,25+j*2.2,1,1,'#c99a5e');E(x,44,25+j*2.2,1,1,'#c99a5e');}
  for(let i=0;i<20;i++){const w=Math.round(10+i*1.15);R(x,25-w,4+i,w*2,1,i%2?'#4a3020':'#5e3c26');}
  R(x,20,33,10,14,'#3a2414');R(x,21,34,8,13,'#5a3a22');const ac='#e8dcc0';L(x,25,28,20,22,ac);L(x,25,28,30,22,ac);L(x,22,25,19,25,ac);L(x,28,25,31,25,ac);L(x,20,22,18,19,ac);L(x,30,22,32,19,ac);R(x,24,28,3,3,'#8a5530');
  R(x,10,30,5,5,'#2a1a0d');R(x,11,31,3,3,'#f6d36b');
  L(x,46,22,56,44,'#5b3a21');L(x,56,22,46,44,'#5b3a21');E(x,51,33,5,7,'#b8935a');E(x,51,33,3,5,'#d0b080');return c;}
function sprKovacnica(){const[c,x]=mk(58,50);E(x,29,47,27,3,'rgba(0,0,0,.3)');
  R(x,6,22,40,25,'#6f6a64');for(let j=0;j<5;j++){R(x,6,22+j*5,40,1,'#4f4a45');for(let i=0;i<6;i++)R(x,6+i*7+(j%2)*3,22+j*5,1,5,'#4f4a45');}
  for(let i=0;i<16;i++){const w=Math.round(12+i*1.05);R(x,26-w,6+i,w*2,1,i%2?'#3d3a40':'#4d4a55');}R(x,38,0,6,14,'#5d584f');R(x,38,0,6,2,'#3a3530');
  R(x,20,32,11,15,'#1a100a');R(x,21,33,9,14,'#e06a20');R(x,22,36,7,11,'#ffb040');R(x,23,40,5,7,'#ffe080');
  R(x,48,38,8,3,'#3a3a40');R(x,50,41,4,6,'#2a2a30');R(x,47,37,10,1,'#6a6a72');E(x,10,44,3,3,'#5a3418');E(x,10,42,3,1,'#2f5f7a');return c;}
function sprTrznica(){const[c,x]=mk(60,46);E(x,30,43,28,3,'rgba(0,0,0,.3)');
  const stall=(ox,c1,c2,goods)=>{R(x,ox+1,14,2,29,'#5b3a21');R(x,ox+23,14,2,29,'#5b3a21');for(let i=0;i<6;i++)R(x,ox+i*4.3,8,4.3,7,i%2?c1:c2);for(let i=0;i<6;i++)E(x,ox+2+i*4.3,15,2,1,i%2?c1:c2);
    R(x,ox,30,26,6,'#8a5a30');R(x,ox,30,26,1,'#b88050');goods(ox);};
  stall(4,'#c43e2c','#f2ead8',ox=>{for(let i=0;i<6;i++)E(x,ox+4+i*3.5,28,1.5,1.5,i%3?'#d0302a':'#e0a020');});
  stall(31,'#3a6fb0','#f2ead8',ox=>{R(x,ox+3,25,7,5,'#c99a5e');R(x,ox+12,26,10,4,'#6a8fb0');R(x,ox+12,26,10,1,'#9ac0e0');});
  R(x,25,36,9,7,'#7a4a24');R(x,25,38,9,1,'#3a2a1a');return c;}
const BUILD_SPR={zaga:sprZaga,kamnolom:sprKamnolom,lovska:sprLovska,kovacnica:sprKovacnica,trznica:sprTrznica};

/* grad v jami */
const CASTLE_WINDOWS=[];
function sprCastle(){const W=290,H=236;const[c,x]=mk(W,H);const r=mulberry(77);
  E(x,145,112,142,112,'#2a221c');E(x,145,120,128,100,'#120e0b');
  for(let i=0;i<24;i++){const sx=16+i*11+r()*5;const top=112-Math.sqrt(Math.max(0,1-((sx-145)/142)**2))*112+4;const len=5+r()*12;for(let k=0;k<len;k++){const w=Math.max(1,Math.round((len-k)/len*5));R(x,sx-w/2,top+k,w,1,'#3b332c');}}
  const blockW=(x0,y0,w,h,col,sh,ln)=>{R(x,x0,y0,w,h,col);R(x,x0+w-6,y0,6,h,sh);for(let yy=y0+6;yy<y0+h;yy+=7){for(let xx=x0;xx<x0+w-6;xx+=2)if(r()<.7)R(x,xx,yy,2,1,ln);}};
  blockW(18,118,64,100,'#d2c8b1','#ada28a','#c3b9a1');
  blockW(222,94,52,124,'#cfc5ad','#a89d86','#bfb59d');
  blockW(60,62,172,156,'#dcd3bf','#bdb29a','#cdc3ad');
  blockW(150,30,60,188,'#e6decd','#c4b9a2','#d6cdbb');
  for(let i=0;i<20;i++){const hw=Math.round(4+i*1.6);R(x,180-hw,10+i,hw*2,1,i%2?'#7b3b2a':'#8a4432');R(x,180,10+i,hw,1,'#5e2a1e');}R(x,179,0,2,11,'#3a2a1a');R(x,181,1,12,3,'#c43e2c');R(x,181,4,12,3,'#f2ead8');
  for(let i=0;i<10;i++)R(x,216,84+i,62,1,i%2?'#6e3526':'#7b3b2a');
  for(let i=0;i<10;i++)R(x,12,108+i,74,1,i%2?'#6e3526':'#7b3b2a');
  R(x,68,44,80,4,'#5a2f22');R(x,68,48,80,16,'#6b4426');for(let i=0;i<11;i++)R(x,68+i*8,48,2,16,'#4a2c18');for(let i=0;i<10;i++)R(x,71+i*8,51,4,7,i%3?'#1e140c':'#e8b048');
  for(let i=0;i<22;i++)R(x,60+i*8,58,5,4,'#cfc5ad');
  const win=(wx,wy,lit)=>{R(x,wx,wy,6,9,'#2a221c');R(x,wx+1,wy-1,4,1,'#2a221c');if(lit){R(x,wx+1,wy+2,4,6,'#f2c260');R(x,wx+1,wy+2,4,1,'#ffe8a0');CASTLE_WINDOWS.push([wx+3,wy+5]);}R(x,wx-1,wy+9,8,1,'#b0a58d');};
  for(const wy of[88,116,144])for(let wx=74;wx<146;wx+=18)win(wx,wy,r()<.35);
  for(const wy of[46,74,102,130,158])for(const wx of[164,190])win(wx,wy,r()<.4);
  for(const wy of[118,148])for(const wx of[232,252])win(wx,wy,r()<.3);
  for(const wy of[138,166])for(const wx of[30,52])win(wx,wy,r()<.3);
  for(let yy=196;yy<H;yy++){const ed=196+Math.sin(yy)*0;for(let xx=0;xx<W;xx++){const top=198+Math.round(Math.sin(xx*.13)*4+Math.sin(xx*.05)*5);if(yy<top)continue;if(Math.abs(xx-145)<26&&yy<H-2)continue;const n=hash(xx>>2,yy>>2);R(x,xx,yy,1,1,n<.2?'#5d584f':n<.7?'#7d776c':'#948d80');}}
  R(x,119,190,52,44,'#cfc5ad');R(x,165,190,6,44,'#ada28a');R(x,127,198,36,36,'#1a1410');E(x,145,200,18,8,'#1a1410');R(x,130,204,30,30,'#5a3a22');for(let i=0;i<5;i++)R(x,131+i*6,204,1,30,'#3a2414');for(let j=0;j<3;j++)for(let i=0;i<5;i++)R(x,133+i*6,210+j*8,1,1,'#bbb');
  R(x,140,180,10,9,'#c43e2c');R(x,140,183,10,3,'#f2ead8');R(x,139,179,12,1,'#6a5a3a');
  return c;}

/* ================= svet ================= */
const MW=64,MH=48,T=16;
const GRASS=0,PATH=1,WATER=2,CLIFF=3,FOREST=4,FIELD=5,BRIDGE=6,STONE=7,SAND=8,CAMP=9;
const RIVER=[[-2,37],[5,32],[11,26],[17,20.5],[23,17.9],[40,17.9],[43,14.5],[44,12]];
const PLOTS={
  zaga:{n:Tr('Žaga'),x:21,y:22,w:3,h:2,cost:{wood:20},prod:'wood',d:Tr('Žagarji sami režejo les in ga nalagajo na kup.')},
  kamnolom:{n:Tr('Kamnolom'),x:39,y:21,w:3,h:2,cost:{wood:30},prod:'stone',d:Tr('Kamnarji lomijo apnenec pod steno.')},
  lovska:{n:Tr('Lovska koča'),x:19,y:30,w:3,h:2,cost:{wood:40,stone:20},prod:'meat',d:Tr('Lovci prinašajo divjačino iz gozda.')},
  kovacnica:{n:Tr('Kovačnica'),x:42,y:35,w:3,h:2,cost:{wood:50,stone:50},prod:null,d:Tr('Kovač ti izboljša meč in oklep.')},
  trznica:{n:Tr('Tržnica'),x:28,y:35,w:3,h:2,cost:{wood:60,stone:40,meat:30},prod:'gold',d:Tr('Trgovci prinašajo zlatnike.')},
};
const LVL_MULT=[1,2.5,5];
/* ================= vrt ================= */
// Greda: s 0 = zaraščena, 1 = prekopana, 2 = posajena; g -1 = seme, 0..3 = stopnje rasti; w = zalita; t = čas rasti.
const GARDEN_N=18,WATER_MAX=6;
// sp = končnica pridevnika za spol (zelje pobrano, buča pobrana, fižol pobran).
const CROPS=[{n:Tr('Zelje'),ic:'vp_zelje',gold:6,time:14,sp:'o'},{n:Tr('Korenje'),ic:'vp_korenje',gold:5,time:12,sp:'o'},{n:Tr('Buča'),ic:'vp_buca',gold:12,time:22,sp:'a'},{n:Tr('Žito'),ic:'vp_zito',gold:7,time:15,sp:'o'},{n:Tr('Fižol'),ic:'vp_fizol',gold:8,time:17,sp:''}];
const bedXY=i=>[(35+i%6)*T+8,(30+(i/6|0))*T+8];
function gardenInit(){if(!Array.isArray(st.garden)||st.garden.length!==GARDEN_N)st.garden=Array.from({length:GARDEN_N},(_,i)=>({s:i<6?1:0,c:0,g:-1,w:0,t:0}));if(typeof st.water!=='number')st.water=3;}
const nvIco=(k,sz)=>`<img src="${NV_SRC[k]}" alt="" style="width:${sz||28}px;height:${sz||28}px;object-fit:contain;vertical-align:middle">`;
function bedLabel(i){const b=st.garden[i],c=CROPS[b.c];if(b.s===0)return Tr('Greda: prekopaj');if(b.s===1)return Tr('Greda: posadi seme');
  if(b.g>=3)return Tr('Poberi: ')+c.n;if(!b.w)return Trt`Zalij: ${c.n} (voda ${st.water}/${WATER_MAX})`;return Trt`${c.n}: raste …`;}
function bedAct(i){const b=st.garden[i],[x,y]=bedXY(i);const dirt=()=>{for(let k=0;k<8;k++)parts.push({x:x+rand(-6,6),y:y+rand(-3,3),vx:rand(-20,20),vy:rand(-30,-8),life:.5,col:'#6b4426',g:1});};
  if(b.s===0){b.s=1;dirt();sfx('hit');toast(Tr('Greda je prekopana. Zdaj lahko posadiš seme.'));save();return;}
  if(b.s===1){openModal(Trt`<div class="eyebrow">Vrt</div><h2>${nvIco('vp_seme',34)} Kaj boš posadil?</h2><p>Seme je zastonj. Gredo zalivaj z vodo iz vodnjaka, da raste: po vsaki stopnji rasti jo zalij znova.</p><div class="btns" style="flex-wrap:wrap">${CROPS.map((c,k)=>`<button class="btn" data-c="${k}">${nvIco(c.ic,26)} ${c.n} <small>(${c.gold} zl.)</small></button>`).join('')}</div>`);
    if(st.b.trznica)$('#modal p').insertAdjacentHTML('beforeend',Tr(' Tržnica plača pridelke za polovico bolje.'));
    document.querySelectorAll('#modal [data-c]').forEach(bt=>bt.onclick=()=>{b.s=2;b.c=+bt.dataset.c;b.g=-1;b.w=0;b.t=0;closeModal();dirt();sfx('pickup');toast(CROPS[b.c].n+Tr(': posajeno. Zdaj gredo zalij.'));save();});return;}
  const c=CROPS[b.c];
  if(b.g>=3&&supTakeCrop(b.c)){pop(c.ic,x,y-2);dirt();st.stats.veg=(st.stats.veg||0)+1;if(b.c===0)st.stats.zelje=(st.stats.zelje||0)+1;b.s=1;b.g=-1;b.w=0;b.t=0;sfx('pickup');save();return;}
  if(b.g>=3){const gl=st.b.trznica?Math.round(c.gold*1.5):c.gold;pop(c.ic,x,y-2);dirt();addRes('gold',gl,x,y-14);st.stats.veg=(st.stats.veg||0)+1;if(b.c===0)st.stats.zelje=(st.stats.zelje||0)+1;b.s=1;b.g=-1;b.w=0;b.t=0;sfx('coin');
    toast(Trt`${c.n} pobran${c.sp} in prodan${c.sp}${st.b.trznica?Tr(' na tržnici'):''}: +${gl} zlatnikov`+(st.b.trznica?'':Tr(' (s tržnico bi dobil več)')));save();return;}
  if(!b.w){if(st.water<=0){toast(Tr('Zalivalka je prazna. Napolni jo pri vodnjaku.'),2400);sfx('error');return;}
    st.water--;b.w=1;b.t=0;for(let k=0;k<10;k++)parts.push({x:x+rand(-6,6),y:y-10,vx:rand(-8,8),vy:rand(10,40),life:.5,col:'#7fc4e8',g:1});sfx('splash');save();return;}
  toast(Trt`${c.n} raste. Še približno ${Math.ceil(c.time-b.t)} s.`);}
function updateGarden(dt){if(!st.garden||typeof st.water!=='number')gardenInit();for(const b of st.garden){if(b.s!==2||!b.w||b.g>=3)continue;b.t+=dt;if(b.t>=CROPS[b.c].time){b.g++;b.w=0;b.t=0;}}}
// Tla gred (pod liki) in rastline (razvrščene po globini kot drugi predmeti).
function drawGardenTiles(){if(!st.garden||!imgOk(NV.vt_greda))return;for(let i=0;i<GARDEN_N;i++){const b=st.garden[i],[x,y]=bedXY(i);const sx=x-camX,sy=y-camY;if(sx<-20||sy<-20||sx>BW+20||sy>BH+20)continue;
  const k=b.s===0?'vt_trava':b.s===1?'vt_greda':b.w?'vt_mokra':b.g<0?'vt_seme':'vt_greda';drawNV(k,sx,sy+8,{w:17,h:17,dy:-1});}}
function drawBed(e,sx,sy){const b=st.garden&&st.garden[e.bed];if(!b||b.s!==2||b.g<0)return true;drawNV('rastline',sx,sy-1,{f:b.g,r:b.c});return true;}
let world,scene,story;const ROOMS_SC={};

function genWorld(){gardenInit();
  const sc={name:'world',w:MW,h:MH,g:new Uint8Array(MW*MH),solid:new Uint8Array(MW*MH),ents:[],mobs:[],npcs:[],inter:[],lights:[],water:[],cb:[],trees:[],rocks:[],dark:.3};
  const g=sc.g,cb=sc.cb,res=new Uint8Array(MW*MH);
  for(let x=0;x<MW;x++){let b=10+Math.round(vnoise(x*.4,7.3)*2.5);if(x>=23&&x<=40)b=15;else if(x>=41&&x<=45)b=13;else if(x>=46)b=Math.min(b,12);cb[x]=b;}
  const I=(x,y)=>y*MW+x,inb=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH;
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){let t=y<cb[x]?CLIFF:GRASS;if(t===GRASS&&((x<=21&&y<30)||(x<=17&&y>=30)||y>=41))t=FOREST;if(t!==CLIFF&&x>=51&&y>=15)t=CAMP;g[I(x,y)]=t;}
  for(let x=23;x<=40;x++){g[I(x,15)]=STONE;g[I(x,16)]=STONE;}
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const i=I(x,y);if(g[i]===CLIFF)continue;const d=polyDist(x+.5,y+.5,RIVER);if(d<1.15)g[i]=WATER;else if(d<1.85&&g[i]!==STONE&&g[i]!==CAMP)g[i]=SAND;}
  for(let y=17;y<=18;y++)for(let x=31;x<=32;x++)if(g[I(x,y)]===WATER)g[I(x,y)]=BRIDGE;
  for(let y=0;y<MH;y++)for(const x of[10,11])if(g[I(x,y)]===WATER)g[I(x,y)]=BRIDGE;
  const stamp=(pts,r)=>{for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const i=I(x,y),t=g[i];if(t!==GRASS&&t!==FOREST&&t!==SAND)continue;if(polyDist(x+.5,y+.5,pts)<r)g[i]=PATH;}};
  stamp([[31.5,19],[32,24],[32,28]],1.1);stamp([[32,28],[32.01,28]],2.7);
  stamp([[32,28],[26,28.5],[20,28.5],[13,28.5],[11.5,27.5]],1);stamp([[10.5,24],[11.5,21],[12,19]],.9);
  stamp([[23,15.5],[19,15.2],[14,16],[12,19]],.9);stamp([[12,19],[9,15],[7.5,cb[7]+.5]],.8);
  stamp([[32,28],[40,27.6],[47,28],[49.6,28]],1);stamp([[32,28],[32,37.5],[29.5,37.5]],1);stamp([[32,34.5],[46,34.5]],.9);
  stamp([[26,28.5],[22.5,25]],.9);stamp([[40,27.6],[40,23.5]],.9);stamp([[42,27.6],[45,21],[46.5,16]],.9);stamp([[20,28.5],[20.5,32.5]],.9);
  for(let y=30;y<=32;y++)for(let x=35;x<=40;x++)g[I(x,y)]=FIELD;
  for(let i=0;i<MW*MH;i++)if(g[i]===CLIFF||g[i]===WATER)sc.solid[i]=1;
  // rezervirana mesta (brez dreves)
  const reserve=(x0,y0,w,h)=>{for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)if(inb(x,y))res[I(x,y)]=1;};
  for(const k in PLOTS){const p=PLOTS[k];reserve(p.x-1,p.y-1,p.w+2,p.h+2);}
  reserve(34,29,8,5);reserve(28,24,3,3);reserve(24,22,5,4);reserve(23,31,5,4);reserve(34,35,5,4);reserve(44,30,5,4);reserve(21,37,5,4);reserve(33,19,3,3);reserve(22,25,4,3);reserve(35,23,4,3);reserve(41,29,3,3);reserve(34,26,3,2);
  reserve(5,cb[7]-1,5,4);reserve(10,15,5,8);reserve(46,0,18,48);reserve(43,12,7,9);
  const solidFoot=(x0,y0,w,h)=>{for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)if(inb(x,y))sc.solid[I(x,y)]=1;};
  const addSpr=(spr,px,py,extra)=>{const e=Object.assign({spr,x:px,y:py,ax:spr.width/2,ay:spr.height-3},extra||{});sc.ents.push(e);return e;};
  const addB=(spr,tx,ty,w,h,extra)=>{solidFoot(tx,ty,w,h);return addSpr(spr,(tx+w/2)*T,(ty+h)*T,extra);};
  // grad
  sc.castle=addSpr(sprCastle(),32*T,15*T+2,{ay:236-3,nv:'grad',hw:150});
  // Okna naslikanega gradu (slika 1355 × 1161 na 290 × 248 pikslov sveta, spodnji rob pri y = 15T+4).
  for(const[ix,iy]of[[650,620],[750,620],[855,620],[955,620],[650,712],[855,712],[490,712],[1050,690]])sc.lights.push({x:32*T-145+ix*290/1355,y:15*T+4-248+iy*248/1161,r:12,warm:.45});
  addB(sprWinch(),29,15,1,1,{nv:'vitel'});addSpr(sprTorchPost(),30.4*T,16.9*T,{nv:'bakla'});addSpr(sprTorchPost(),33.6*T,16.9*T,{nv:'bakla'});
  sc.lights.push({x:30.4*T,y:16.9*T-22,r:46,fl:1,warm:.8},{x:33.6*T,y:16.9*T-22,r:46,fl:1,warm:.8});
  sc.torches=[[30.4*T,16.9*T-22],[33.6*T,16.9*T-22]];
  // Ponor je že naslikan na tleh karte; jama v gozdu dobi naslikan vhod.
  addSpr(sprPonor(),44*T,13*T+4,{nv:'none',hidden:()=>imgOk(WORLD_IMG)});addSpr(sprCave(),7.5*T,cb[7]*T+2,{nv:'jama'});
  // vas
  addB(sprHutRound(3),25,23,3,2,{hd:'hut',nv:'koca'});addB(sprHouse(5),24,32,3,2,{hd:'house',nv:'hisa2'});addB(sprHutRound(9),35,36,3,2,{hd:'hut',nv:'hisa1'});addB(sprHouse(11),45,31,3,2,{hd:'house',nv:'hisa3'});addB(sprHouse(13),22,38,3,2,{hd:'house',nv:'hisa2'});
  sc.lights.push({x:26.5*T+10,y:24*T,r:26,warm:.5},{x:25.5*T-16,y:33*T,r:24,warm:.4},{x:36.5*T+10,y:37*T,r:24,warm:.4},{x:46.5*T+15,y:32*T,r:22,warm:.4});
  addB(sprWell(),29,25,1,1,{hd:'well',nv:'vodnjak'});addB(sprBoard(),34,20,1,1,{hd:'board',nv:'deska'});addB(sprBarrels(),35,26,1,1,{nv:'sodi'});addB(sprLogpile(),23,26,2,1,{hd:'logs',nv:'drva_vel'});addB(sprCart(),36,24,2,1,{hd:'cart',nv:'voz'});addB(sprHay(),42,30,1,1,{nv:'seno'});
  addSpr(sprStump(),25.3*T,27.2*T,{nv:'tnalo'});addSpr(sprStump(),42.7*T,33.3*T,{nv:'strasilo'});
  // Vrt za sajenje: 6 × 3 gred (x 35–40, y 30–32), ograja z vhodom spodaj na sredini.
  const NOFENCE=x=>x===37||x===38;
  for(let x=34;x<=41;x++){addSpr(FENCEH,x*T+8,29*T+12,{ay:10,nv:'vt_ograja'});sc.solid[I(x,29)]=1;if(!NOFENCE(x)){addSpr(FENCEH,x*T+8,33*T+10,{ay:10,nv:'vt_ograja'});sc.solid[I(x,33)]=1;}}
  for(let y=30;y<=32;y++){for(const x of[34,41]){addSpr(FENCEV,x*T+8,y*T+12,{ay:17,nv:'vt_steber'});sc.solid[I(x,y)]=1;}}
  for(let i=0;i<GARDEN_N;i++){const[gx,gy]=bedXY(i);sc.ents.push({bed:i,nv:'bed',x:gx,y:gy+5});}
  // tabor
  for(let y=14;y<MH;y++){if(y===27||y===28)continue;sc.solid[I(50,y)]=1;addSpr(STAKE,50*T+8,(y+1)*T,{ay:27,hd:'fenceV'});}
  for(let x=51;x<MW;x++){sc.solid[I(x,14)]=1;addSpr(STAKE,x*T+8,15*T,{ay:27,hd:'fenceH'});}
  for(let y=27;y<=28;y++){sc.solid[I(50,y)]=1;addSpr(GATE,50*T+8,(y+1)*T,{ay:33});}
  for(const[tx,ty,big]of[[53,18,0],[58,20,1],[54,32,0],[59,35,1],[61,26,0],[55,41,1],[60,44,0],[53,45,0]])addB(sprTent(tx*7+ty,big),tx,ty,2,1,{hd:big?'tent_b':'tent_s',nv:big?'sotor_b':'sotor_s'});
  addB(sprCannon(),53,25,2,1,{hd:'cannon',nv:'top'});addSpr(sprStump(),55.7*T,26*T+2,{nv:'krogle'});addB(sprFlag(),52,16,1,1,{hd:'flag',nv:'zastava'});addB(sprFlag(),52,39,1,1,{hd:'flag',nv:'zastava'});addB(sprFlag(),62,30,1,1,{hd:'flag',nv:'zastava'});
  sc.campfires=[[32*T,28*T],[57*T,29*T]];solidFoot(31,27,2,1);solidFoot(56,28,2,1);
  sc.lights.push({x:32*T,y:28*T-6,r:78,fl:1,warm:1},{x:57*T,y:29*T-6,r:62,fl:1,warm:.9});
  // skale v kamnolomu
  const rockSpots=[[46,13],[48,14],[47,16],[45,15],[48,18],[46,19],[49,12],[44,20],[3,14],[15,13],[18,24],[5,36],[13,43]];
  rockSpots.forEach(([tx,ty],i)=>{const k=I(tx,ty);if(g[k]===WATER||g[k]===CLIFF||g[k]===PATH)return;const e=addSpr(sprRock(i*31+5),tx*T+8,ty*T+14,{kind:'rock',tx,ty,hp:4,shake:0,gone:0,hd:'rock'+(1+i%4),nv:i%3?'kamen2':'kamen1'});sc.rocks.push(e);sc.solid[k]=1;res[k]=1;});
  // drevesa
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const i=I(x,y),t=g[i];
    if(t===CLIFF){if(y>=1&&y<cb[x]-4&&(x<21||x>42)&&hash(x*3,y*7)<.16)addSpr(hash(x,y)<.6?PINES[(x*7+y)%PINES.length]:OAKS[(x+y)%OAKS.length],x*T+8+((hash(y,x)*8)|0)-4,y*T+14,{hd:hash(x,y)<.6?'pine'+(1+(x*7+y)%3):'oakG',nv:hash(x,y)<.6?['smreka1','smreka2','smreka3'][(x*7+y)%3]:['hrast2','hrast3'][(x+y)%2]});continue;}
    if(res[i]||sc.solid[i])continue;if(t!==FOREST&&t!==GRASS)continue;
    let p=t===FOREST?(y>=41?.46:.27):.03;if(x<=21&&y<30&&Math.hypot(x-12,y-19)<4.8)p=.02;if(x<=16&&y>=31&&Math.hypot(x-8,y-37)<4)p=.04;
    if(hash(x+101,y+57)<p){const autumn=hash(x,y+9)<(y>34?.5:.25);const pine=t===FOREST?hash(y,x)<.6:hash(y,x)<.3;const spr=pine?(autumn?PINES_A:PINES)[(x*5+y)%3]:(autumn?OAKS_A:OAKS)[(x+y*3)%3];
      const e=addSpr(spr,x*T+8,y*T+14,{kind:'tree',tx:x,ty:y,hp:4,shake:0,stump:0,base:spr,hd:pine?(autumn?['pineY1','pineY2','pineY1']:['pine1','pine2','pine3'])[(x*5+y)%3]:(autumn?'oakO':'oakG'),
        nv:pine?(autumn?['macesen1','macesen2','macesen1']:['smreka1','smreka2','smreka1'])[(x*5+y)%3]:(autumn?['jesen1','jesen2','javor','breza1','breza2']:['hrast1','hrast2','hrast3'])[(x+y*3)%(autumn?5:3)]});sc.trees.push(e);sc.solid[i]=1;}}
  // mesta za gradnjo
  for(const k in PLOTS){const p=PLOTS[k];const e=addSpr(PLOT_SPR,(p.x+p.w/2)*T,(p.y+p.h)*T,{plot:k,hd:'plot',nv:'gradbisce'});p.ent=e;if(st.b[k]>0)placeBuilding(sc,k);}
  // ognjišča (risana posebej)
  sc.ents.push({kind:'fire',x:32*T,y:28*T+2,big:1,nv:'ogenj_kotel'},{kind:'fire',x:57*T,y:29*T+2,nv:'ogenj_tabor'});
  // voda za lesketanje
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(g[I(x,y)]===WATER)sc.water.push([x,y]);
  sc.groundCanvas=renderWorldGround(sc);
  return sc;}
function placeBuilding(sc,k){const p=PLOTS[k];p.ent.hd=null;p.ent.nv=k;p.ent.spr=BSPR[k]||(BSPR[k]=BUILD_SPR[k]());p.ent.ax=p.ent.spr.width/2;p.ent.ay=p.ent.spr.height-3;
  for(let y=p.y;y<p.y+p.h;y++)for(let x=p.x;x<p.x+p.w;x++)sc.solid[y*MW+x]=1;
  if(k==='kovacnica'&&!sc.lights.find(l=>l.smithy))sc.lights.push({x:(p.x+1.5)*T-4,y:(p.y+2)*T-8,r:40,fl:1,warm:.9,smithy:1});}

let PINES,PINES_A,OAKS,OAKS_A,STUMP,PLOT_SPR,FENCEH,FENCEV,STAKE,GATE,CROP,CRATE;
function makeSprites(){PINES=[1,2,3].map(s=>sprPine(s*17,false));PINES_A=[1,2,3].map(s=>sprPine(s*23,true));OAKS=[1,2,3].map(s=>sprOak(s*13,false));OAKS_A=[1,2,3].map(s=>sprOak(s*29,true));
  STUMP=sprStump();PLOT_SPR=sprPlot();FENCEH=sprFenceH();FENCEV=sprFenceV();STAKE=sprStake();GATE=sprGate();CROP={wheat:sprCrop('wheat'),cab:sprCrop('cab'),pump:sprCrop('pump')};CRATE=sprCrate();}

function renderWorldGround(sc){const W=MW*T,H=MH*T;const[c,x]=mk(W,H);const img=x.createImageData(W,H),d=img.data;
  const cliffY=px=>{const f=px/16-.5;const fi=Math.floor(f);const i=clamp(fi,0,MW-1),j=clamp(fi+1,0,MW-1),t=f-fi;return(sc.cb[i]*(1-t)+sc.cb[j]*t)*16;};
  const crisp=t=>t===BRIDGE||t===STONE||t===FIELD||t===CLIFF||t===CAMP;
  for(let py=0;py<H;py++)for(let px=0;px<W;px++){const k=(py*W+px)*4;const h=hash(px,py);
    const cy=cliffY(px)+((hash(px>>1,7)*3)|0);let col;
    if(py<cy){const dd=cy-py;
      if(dd<3)col=[38,34,30];
      else if(dd<28){const s=hash(px>>1,(py/5)|0)*.22+vnoise(px/6,py/30)*.5;const f=(.62+.38*Math.min(1,dd/26))*(.75+s*.5);col=[118*f,110*f,98*f];if(hash(px,py>>1)<.04)col=[80,76,70];}
      else{const n2=vnoise(px/14,py/14),n3=vnoise(px/40+9,py/40);if(n3>.6){const f=.8+n2*.35;col=[70*f,100*f,56*f];if(h<.05)col=[96,132,70];}else{const f=.84+n2*.24;col=[156*f,150*f,138*f];if(Math.abs(vnoise(px/9,py/9)-.5)<.025)col=[108,102,94];}}
    }else{
      const ex=sc.g[(py>>4)*MW+(px>>4)];let t=ex;
      if(!crisp(ex)){const jx=((hash(px>>2,py>>2)*7)|0)-3,jy=((hash((py>>2)+50,px>>2)*7)|0)-3;const tx=clamp((px+jx)>>4,0,MW-1),ty=clamp((py+jy)>>4,0,MH-1);const tj=sc.g[ty*MW+tx];if(!crisp(tj))t=tj;}
      const n=vnoise(px/22,py/22);
      switch(t){
        case GRASS:col=n<.35?[76,120,56]:n<.68?[86,132,62]:[98,142,66];if(h<.07)col=[60,98,46];if(h>.992)col=hash(px,py+1)<.5?[232,214,120]:[222,130,150];break;
        case FOREST:col=n<.4?[48,82,44]:[56,92,48];if(h<.08)col=[38,66,36];if(h>.996)col=[200,60,50];break;
        case PATH:col=n<.5?[150,118,80]:[160,128,86];if(h<.1)col=[128,98,64];if(h>.96)col=[184,156,110];break;
        case WATER:{const dc=py<sc.cb[px>>4]*16+20?.75:1;col=[(44+n*14)*dc,(92+n*20)*dc,(118+n*22)*dc];if(h>.985)col=[110,170,200];break;}
        case SAND:col=n<.5?[170,150,104]:[160,140,96];if(h<.08)col=[140,120,84];break;
        case FIELD:col=(py%5<2)?[104,72,44]:[86,58,36];if(h<.05)col=[70,46,28];break;
        case BRIDGE:{const lx=px&15,ly=py&15;col=(ly%4===0)?[66,42,24]:[146,104,62];if(lx<2||lx>13)col=[96,64,36];if(h<.05)col=[120,84,50];break;}
        case STONE:{const row=(py/6)|0,cx=((px+(row%2)*4)/8)|0;const edge=(py%6===0)||((px+(row%2)*4)%8===0);const v=hash(cx,row);col=edge?[96,92,86]:[138+v*24,134+v*22,124+v*20];break;}
        case CAMP:col=n<.45?[122,104,72]:[134,114,78];if(h<.06)col=[90,118,60];break;
        default:col=[86,132,62];}
      const sd=py-cy;if(sd<10&&t!==WATER){const f=.55+sd*.045;col=[col[0]*f,col[1]*f,col[2]*f];}
    }
    d[k]=col[0];d[k+1]=col[1];d[k+2]=col[2];d[k+3]=255;}
  x.putImageData(img,0,0);
  const r=mulberry(9);for(let i=0;i<1400;i++){const px=Math.floor(r()*W),py=Math.floor(r()*H);const t=sc.g[(py>>4)*MW+(px>>4)];if(t===GRASS||t===FOREST){x.fillStyle=t===GRASS?'#3f6a30':'#2c4c28';x.fillRect(px,py,1,2);x.fillRect(px+2,py,1,2);x.fillRect(px+1,py+1,1,1);}}
  // obrobe vode
  for(let ty=0;ty<MH;ty++)for(let tx=0;tx<MW;tx++){if(sc.g[ty*MW+tx]!==WATER)continue;if(ty>0&&sc.g[(ty-1)*MW+tx]!==WATER&&sc.g[(ty-1)*MW+tx]!==CLIFF){x.fillStyle='#8ec0d6';for(let i=0;i<16;i+=3)x.fillRect(tx*16+i,ty*16+1,2,1);}}
  return c;}

/* ================= notranjost gradu: pikselne sobe zgodbe ================= */
// Vsaka soba je mreža 20 × 12 ploščic: zgornje tri vrste so zadnja stena (na njej so okna, verige, grb ...),
// ob robovih je debel zid. Predmeti zgodbe so interakcije z id (zgodba.js → interact). Izhodi vodijo med sobami.
const RW=20,RH=12,tp=v=>v*T;
const ROOM_THEME={
  guardroom:{floor:['#7b7266','#857b6e','#71695e'],wall:['#a39785','#968a78','#7d7262'],dark:.36},
  dungeon:{floor:['#4a4a52','#52525b','#43434a'],wall:['#6b6a72','#605f68','#4b4a52'],dark:.62},
  hall:{wood:1,floor:['#7a4e2c','#86562f','#6e4527'],wall:['#cbbfa6','#bdb197','#a3977d'],dark:.22}};
function renderRoomGround(sc,th){const W=RW*T,H=RH*T;const[c,x]=mk(W,H);
  for(let ty=0;ty<RH;ty++)for(let tx=0;tx<RW;tx++){const X=tx*T,Y=ty*T,v=sc.g[ty*RW+tx];
    if(v===0){if(th.wood){for(let j=0;j<4;j++){const s=hash(tx*3+(j%2)*7,ty*4+j);R(x,X,Y+j*4,16,4,th.floor[s<.33?0:s<.66?1:2]);R(x,X,Y+j*4+3,16,1,'rgba(0,0,0,.25)');if(hash(tx+j,ty*5)<.3)R(x,X+((hash(tx,ty+j)*14)|0),Y+j*4,1,3,'rgba(0,0,0,.3)');}}
      else{for(let j=0;j<2;j++)for(let i=0;i<2;i++){const s=hash(tx*2+i,ty*2+j);R(x,X+i*8,Y+j*8,8,8,'#2e2a26');R(x,X+i*8+1,Y+j*8+1,7,7,th.floor[s<.3?0:s<.7?1:2]);if(s>.9)R(x,X+i*8+2,Y+j*8+5,3,1,'#56704a');}}
      if(ty===3)R(x,X,Y,16,5,'rgba(0,0,0,.35)');if(tx===1)R(x,X,Y,4,16,'rgba(0,0,0,.25)');}
    else if(ty<3&&tx>0&&tx<RW-1){R(x,X,Y,16,16,th.wall[0]);for(let j=0;j<4;j++){R(x,X,Y+j*4+3,16,1,th.wall[2]);const off=((j+ty*4)%2)*6;for(let i=off;i<16;i+=12)R(x,X+i,Y+j*4,1,4,th.wall[2]);for(let i=0;i<16;i+=4)if(hash(X+i,Y+j)<.25)R(x,X+i+1,Y+j*4+1,2,2,th.wall[1]);}
      if(ty===0){R(x,X,Y,16,5,'#3a2a1c');R(x,X,Y+4,16,1,'#5a4128');}if(ty===2)R(x,X,Y+15,16,1,'rgba(0,0,0,.4)');}
    else{R(x,X,Y,16,16,'#1d1a17');if(hash(tx+3,ty*7)<.3)R(x,X+5,Y+6,3,2,'#26221e');
      const fl=(dx,dy)=>{const yy=ty+dy,xx=tx+dx;return yy>=0&&yy<RH&&xx>=0&&xx<RW&&sc.g[yy*RW+xx]===0;};if(fl(0,1))R(x,X,Y+14,16,2,'#3a332c');if(fl(1,0))R(x,X+14,Y,2,16,'#3a332c');if(fl(-1,0))R(x,X,Y,2,16,'#3a332c');}}
  return[c,x];}
function wallTorch(x,tx,sc){R(x,tx*T+7,T+4,2,9,'#4a2c18');R(x,tx*T+5,T+2,6,3,'#3a2a1a');if(sc)sc.ents.push({kind:'torch',x:tx*T+8,y:T+17,nv:'bakla',wall:1});}
function stairsDown(x,X,Y){for(let i=0;i<4;i++){R(x,X,Y+i*5,26,5,i%2?'#5d584f':'#6d675d');R(x,X,Y+i*5+4,26,1,'#2a2622');}R(x,X+4,Y+18,18,4,'#141210');}
function roomBase(id){const th=ROOM_THEME[id];const sc={name:id,w:RW,h:RH,g:new Uint8Array(RW*RH),solid:new Uint8Array(RW*RH),ents:[],mobs:[],npcs:[],inter:[],lights:[],water:[],dark:th.dark,room:1};
  for(let ty=0;ty<RH;ty++)for(let tx=0;tx<RW;tx++){const wall=ty<3||tx===0||tx===RW-1||ty===RH-1;sc.g[ty*RW+tx]=wall?1:0;sc.solid[ty*RW+tx]=wall?1:0;}
  return sc;}
const solidT=(sc,tx,ty,w=1,h=1)=>{for(let y=ty;y<ty+h;y++)for(let x=tx;x<tx+w;x++)sc.solid[y*RW+x]=1;};
const sprAt=(sc,spr,x,y,extra)=>{const e=Object.assign({spr,x,y,ax:spr.width/2,ay:spr.height-2},extra||{});sc.ents.push(e);return e;};
const roomInter=(sc,id,x,y,label,r=22)=>{sc.inter.push({id,x,y,r,label:typeof label==='function'?label:()=>label,act:()=>roomAct(id)});};
function roomNPC(sc,id,name,tx,ty,look,tool){const n={id,story:1,name,x:tp(tx)+8,y:tp(ty)+8,hx:tp(tx)+8,hy:tp(ty)+8,dir:0,anim:0,t:rand(0,3),look,tool};sc.npcs.push(n);
  const it={id,r:20,h:34,n,label:()=>Tr('Govori: ')+name.split(',')[0],act:()=>roomAct(id)};Object.defineProperty(it,'x',{get(){return n.x}});Object.defineProperty(it,'y',{get(){return n.y-6}});sc.inter.push(it);return n;}
// Pohištvo (pikselni sprajti)
function sprDesk(book){const[c,x]=mk(40,28);E(x,20,26,18,2,'rgba(0,0,0,.3)');R(x,2,9,36,6,'#7a4a24');R(x,2,9,36,1,'#a06a3a');R(x,4,15,3,12,'#4a2c18');R(x,33,15,3,12,'#4a2c18');
  if(book){R(x,8,5,14,5,'#efe2bf');R(x,15,5,1,5,'#b8935a');R(x,9,6,4,1,'#8a7050');R(x,17,7,4,1,'#8a7050');R(x,26,6,3,4,'#2a2420');L(x,28,6,31,1,'#f2ead8');R(x,32,3,2,6,'#efe6d2');R(x,32,1,2,2,'#ffd23a');}
  else{R(x,6,6,8,3,'#6c7278');R(x,8,4,4,2,'#9aa0a6');R(x,17,5,10,4,'#8a5d33');E(x,20,7,2,2,'#2a1c12');E(x,25,7,2,2,'#2a1c12');R(x,30,4,5,6,'#6b4a2e');E(x,32,9,3,2,'#a8282d');}return c;}
function sprChest(){const[c,x]=mk(26,22);E(x,13,20,12,2,'rgba(0,0,0,.35)');R(x,2,8,22,12,'#7a4a24');R(x,2,4,22,5,'#8a5a30');E(x,13,5,11,3,'#8a5a30');R(x,2,8,22,1,'#3a2414');for(const bx of[5,13,20])R(x,bx,3,2,17,'#4f4a45');R(x,11,9,4,4,'#c9a24a');R(x,12,11,2,1,'#2a1a0d');return c;}
function sprBench(){const[c,x]=mk(36,14);E(x,18,12,16,2,'rgba(0,0,0,.25)');R(x,1,5,34,4,'#8a5a30');R(x,1,5,34,1,'#b88050');R(x,4,9,3,4,'#4a2c18');R(x,29,9,3,4,'#4a2c18');return c;}
function sprCage(){const[c,x]=mk(26,40);L(x,13,0,13,8,'#3a3a40');E(x,13,38,10,2,'rgba(0,0,0,.3)');R(x,4,8,18,3,'#4f4a45');R(x,4,34,18,3,'#4f4a45');for(let i=0;i<6;i++)R(x,4+i*3.4,10,1,25,'#5a5560');R(x,4,20,18,1,'#5a5560');E(x,13,8,9,2,'#4f4a45');return c;}
function sprArmorStand(){const[c,x]=mk(22,40);E(x,11,38,9,2,'rgba(0,0,0,.35)');R(x,10,26,2,12,'#4a2c18');R(x,4,36,14,2,'#4a2c18');R(x,6,12,10,15,'#9aa0a6');R(x,6,12,10,2,'#c8ced4');R(x,10,13,1,13,'#d6dbde');R(x,3,12,3,8,'#868c92');R(x,16,12,3,8,'#868c92');E(x,11,7,5,5,'#9aa0a6');R(x,6,7,10,2,'#5a5e64');R(x,8,4,6,1,'#c8ced4');return c;}
function sprBarrel(){const[c,x]=mk(14,18);E(x,7,16,6,2,'rgba(0,0,0,.3)');R(x,1,3,12,13,'#7a4a24');R(x,1,5,12,1,'#3a2a1a');R(x,1,12,12,1,'#3a2a1a');R(x,4,3,1,13,'#9a6a3a');E(x,7,3,6,1,'#5a3418');return c;}
function sprStocks(){const[c,x]=mk(34,22);E(x,17,20,15,2,'rgba(0,0,0,.3)');R(x,2,8,30,6,'#8a5d33');R(x,2,10,30,1,'#5e4029');E(x,10,11,2,2,'#2a1c12');E(x,24,11,2,2,'#2a1c12');R(x,6,14,3,7,'#5e4029');R(x,25,14,3,7,'#5e4029');return c;}
function sprLongTable(){const[c,x]=mk(70,26);E(x,35,24,33,2,'rgba(0,0,0,.3)');R(x,2,8,66,7,'#6e4527');R(x,2,8,66,1,'#9a6a3a');R(x,5,15,3,10,'#3a2414');R(x,62,15,3,10,'#3a2414');
  for(const[px,py,w]of[[10,4,10],[24,5,8],[36,3,12],[52,5,9]]){R(x,px,py,w,5,'#efe2bf');R(x,px+1,py+1,w-3,1,'#8a7050');R(x,px+1,py+3,w-4,1,'#8a7050');}R(x,46,2,3,6,'#efe6d2');R(x,46,0,3,2,'#ffd23a');return c;}
function sprHatch(open){const[c,x]=mk(30,20);R(x,0,0,30,20,'#2a1a0d');if(open){R(x,2,2,26,16,'#0a0806');for(let i=0;i<3;i++)R(x,5,4+i*4,20,2,'#3a332c');}else{R(x,2,2,26,16,'#7a4a24');for(let i=1;i<4;i++)R(x,2+i*6.5,2,1,16,'#4a2c18');R(x,2,5,26,2,'#55524c');R(x,2,13,26,2,'#55524c');E(x,15,10,3,3,'#8a8e90');R(x,13,11,4,4,'#c9a24a');}return c;}
function sprDrip(){const[c,x]=mk(30,46);for(let i=0;i<10;i++){const w=Math.max(1,6-i*.6);R(x,15-w/2,i,w,1,'#6b6a72');}E(x,15,42,12,3,'#1f3a4a');E(x,15,42,9,2,'#2f5f7a');R(x,10,41,4,1,'#6aa4c0');return c;}
function sprBookshelf(){const[c,x]=mk(30,34);R(x,1,2,28,30,'#5a3a22');for(let j=0;j<3;j++){R(x,3,4+j*9,24,7,'#2a1a0d');for(let i=0;i<7;i++)R(x,4+i*3.2,5+j*9+((i*3)%3),2,6-((i*3)%3),['#8a2a24','#3a5a8a','#6a7a3a','#c9a24a','#5a3a7a'][(i+j)%5]);}R(x,1,31,28,2,'#3a2414');return c;}
// Sobe
function genRoom(id){const sc=roomBase(id),th=ROOM_THEME[id];const[gc,gx]=renderRoomGround(sc,th);const S=st.story;
  if(id==='guardroom'){
    // kamin v zadnji steni, ogenj gori, ko je zakurjen
    R(gx,tp(14)-2,T*.6,52,T*2.4,'#8d8478');R(gx,tp(14)-4,T*.6,56,4,'#6d665c');R(gx,tp(14)+8,T*1.4,32,T*1.6,'#1a1410');R(gx,tp(14)+6,T*1.3,36,3,'#5d584f');
    wallTorch(gx,2.375,sc);wallTorch(gx,10.3125,sc);
    R(gx,tp(8)+4,T*.7,8,18,'#2a221c');R(gx,tp(8)+5,T*.8,6,16,'#8ab8d8');R(gx,tp(8)+5,T*1.5,6,1,'#2a221c');
    // stojalo z orožjem (orožarna I)
    R(gx,tp(5),T*1.2,44,4,'#6b4426');R(gx,tp(5),T*2.6,44,4,'#6b4426');for(let i=0;i<3;i++){L(gx,tp(5)+6+i*6,T*.4,tp(5)+6+i*6,T*2.9,'#7a5030');R(gx,tp(5)+5+i*6,T*.3,3,4,'#c8ced4');}E(gx,tp(6)+12,T*1.2-2,5,4,'#9aa0a6');E(gx,tp(7)+6,T*1.2-2,5,4,'#868c92');R(gx,tp(6)+8,T*1.8,10,10,'#9aa0a6');
    R(gx,0,tp(8),5,32,'#3a2414');R(gx,1,tp(8)+2,4,28,'#6b4426');
    sc.ents.push({kind:'hearth',x:tp(15)+8,y:58,on:()=>S.gq>=3,nv:'kamin',ky:3});
    sc.lights.push({x:tp(15)+8,y:tp(3)+2,r:90,fl:1,warm:1,on:()=>S.gq>=3},{x:tp(15)+8,y:tp(3)+4,r:30,warm:.6},{x:46,y:T+4,r:48,fl:1,warm:.8},{x:173,y:T+4,r:48,fl:1,warm:.8},{x:tp(16)+16,y:tp(7)+4,r:34,fl:1,warm:.7});
    sprAt(sc,sprLogpile(),tp(12)+8,tp(4)+8,{nv:'drva_s'});solidT(sc,12,4);
    sprAt(sc,sprBench(),tp(9)+8,tp(4)+4,{nv:'klop'});
    sprAt(sc,sprChest(),tp(2)+10,tp(5)+4,{nv:'skrinja'});solidT(sc,2,4);
    sprAt(sc,sprDesk(true),tp(17),tp(8)+4,{nv:'miza_knjiga'});solidT(sc,16,7,2,2);
    sc.hatch=sprAt(sc,sprHatch(false),tp(10),tp(9)+6,{ay:0,flat:1,nv:'loputa',nvdy:18});sc.hatchOpen=sprHatch(true);sc.hatchShut=sc.hatch.spr;
    roomInter(sc,'fireplace',tp(15)+8,tp(3)+10,()=>S.gq>=3?Tr('Kamin'):Tr('Kamin: zakuri ogenj'));
    roomInter(sc,'woodpile',tp(12)+8,tp(4)+8,Tr('Kup drv'));
    roomInter(sc,'equipment',tp(6)+8,tp(3)+10,Tr('★ Orožarna: čelade'));
    roomInter(sc,'armory2',tp(2)+12,tp(5)+10,Tr('★ Skrinja: orožje'));
    roomInter(sc,'duty',tp(15)+4,tp(8)+10,Tr('Knjiga dežurstva'));
    roomInter(sc,'hatch',tp(10),tp(10)+2,()=>S.gq>=4?Tr('Loputa v mučilnico'):Tr('Loputa (zaklenjena)'),20);
    roomInter(sc,'exitWorld',tp(1)+10,tp(9),Tr('Ven pred grajska vrata'),20);
    roomNPC(sc,'watchman',Tr('Dežurni stražar'),9,6,{shirt:'#7a2a24',tabard:'#e8e0c8',hat:'helm',pants:'#3a3326',beard:1,hair:'#4a2c1a'},'halberd');
    sc.spawn={world:[2.8,9.3],dungeon:[10,8.6]};}
  if(id==='dungeon'){
    wallTorch(gx,4.375,sc);wallTorch(gx,10.9375,sc);wallTorch(gx,14.9375,sc);
    for(const cx of[tp(3)+6,tp(5)+2]){L(gx,cx,T*.4,cx,T*2.4,'#55555e');E(gx,cx,T*2.5,3,2,'#55555e');}
    for(let g=0;g<8;g++){const gx0=tp(3)+12+g*5,gy=T*.7+(g%2);for(let i=0;i<(g<7?4:3);i++)R(gx,gx0+i,gy,1,7,'#3a3940');if(g<7)L(gx,gx0-1,gy+6,gx0+4,gy+1,'#3a3940');}
    for(let i=0;i<20;i++)R(gx,tp(13)+6+Math.sin(i*.8)*3,T*.6+i*1.6,4,2,'#0a0806');R(gx,tp(13)+5,T*2.4,8,8,'#0a0806');
    R(gx,tp(17),T*.4,28,T*2.6,'#2a2622');for(let i=0;i<5;i++)R(gx,tp(17)+2,T*.6+i*7,24,4,i%2?'#5d584f':'#6d675d');R(gx,tp(17)-2,T*.3,32,3,'#3a332c');
    stairsDown(gx,tp(1)+2,tp(9)+2);
    sc.lights.push({x:78,y:T+4,r:50,fl:1,warm:.9},{x:183,y:T+4,r:50,fl:1,warm:.9},{x:247,y:T+4,r:50,fl:1,warm:.9},{x:tp(16)+16,y:tp(7)+4,r:30,fl:1,warm:.6});
    sprAt(sc,sprCage(),156,tp(5)+4,{nv:'kletka'});solidT(sc,9,4);
    sprAt(sc,sprDesk(false),tp(17),tp(8)+4,{nv:'jecar_miza'});solidT(sc,16,7,2,2);
    sprAt(sc,sprStocks(),tp(6)+8,tp(8)+8,{nv:'klada'});solidT(sc,6,7);
    sprAt(sc,sprDrip(),64,tp(6)+8,{ay:44,nv:'kapnik'});
    sprAt(sc,sprBarrel(),tp(18),tp(10)+10,{nv:'sodi2'});solidT(sc,17,10,2,1);
    sprAt(sc,sprBarrel(),tp(8),tp(10)+8,{nv:'slama'});sprAt(sc,sprBarrel(),tp(14),tp(10)+8,{nv:'vedro_stol'});
    sprAt(sc,sprBarrel(),215,54,{nv:'vrata_jece',flat:1});
    sc.inter.push({x:215,y:tp(3)+10,r:20,label:()=>Tr('Vrata ječe'),act:()=>openModal(Trt`<div class="eyebrow">Mučilnica</div><h2>Vrata ječe</h2><p>Za težkimi vrati z zamreženim okencem je prazna celica. Na tleh je le malo slame in vrč za vodo.</p><div class="fact">Ječar pravi, da so med obleganjem tu zapirali ujete cesarske vohune. Nobeden ni izvedel za skrivni rov.</div>`)});
    roomInter(sc,'tally',104,tp(3)+10,Tr('Črtice na steni'));
    roomInter(sc,'tunnel',156,tp(3)+10,()=>S.dq>=3?Tr('Razpoka: skrivni rov'):Tr('Razpoka za kletko'));
    roomInter(sc,'tools',tp(15)+4,tp(8)+10,Tr('Ječarjeva miza'));
    roomInter(sc,'drops',64,tp(6)+4,Tr('★ Kapljice v temi'));
    roomInter(sc,'stairsGuard',tp(2),tp(10),Tr('Gor v stražarnico'),20);
    roomInter(sc,'stairsHall',tp(17)+12,tp(3)+8,()=>S.dq>=4?Tr('V viteško sobo'):Tr('Stopnice (zaklenjeno)'),20);
    roomNPC(sc,'jailer',Tr('Ječar'),11,7,{shirt:'#3a3530',hat:'hood',hatCol:'#2a2420',beard:1,hair:'#5a4a3a',pants:'#2a2420'},null);
    sc.spawn={guardroom:[3.4,9.2],hall:[16.6,4.6]};}
  if(id==='hall'){
    R(gx,tp(8),T*.5,64,T*2.5,'#d8cfbb');R(gx,tp(8)-3,T*.5,70,4,'#a89f8a');R(gx,tp(8)+12,T*1.6,40,T*1.4,'#1a1410');
    R(gx,tp(9)+6,4,20,16,'#f2ead8');R(gx,tp(9)+6,4,20,8,'#c43e2c');R(gx,tp(9)+6,4,20,1,'#6a5a3a');R(gx,tp(9)+15,6,2,13,'#2a1a0d');
    for(const bx of[tp(3)+2,tp(13)+2]){R(gx,bx,2,12,26,'#c43e2c');R(gx,bx,14,12,6,'#f2ead8');R(gx,bx-1,1,14,2,'#6a5a3a');R(gx,bx+3,28,6,3,'#c43e2c');}
    R(gx,tp(16)+3,T*.5,10,26,'#2a221c');R(gx,tp(16)+4,T*.6,8,24,'#8ec6e8');R(gx,tp(16)+4,T*1.6,8,4,'#7aa35a');R(gx,tp(16)+4,T*1.5,8,1,'#2a221c');
    R(gx,tp(5),tp(5),tp(10),tp(4),'#7a2a24');R(gx,tp(5)+3,tp(5)+3,tp(10)-6,tp(4)-6,'#9a3a2a');R(gx,tp(5)+6,tp(5)+6,tp(10)-12,1,'#d9b45a');R(gx,tp(5)+6,tp(9)-7,tp(10)-12,1,'#d9b45a');
    stairsDown(gx,tp(1)+2,tp(9)+2);
    sprAt(sc,sprBookshelf(),tp(5)+8,62,{ay:30,nv:'polica'});
    sc.ents.push({kind:'hearth',x:198,y:59,on:()=>true,big:1,nv:'kamin',ky:3});
    sc.lights.push({x:198,y:tp(3)+4,r:110,fl:1,warm:1},{x:282,y:tp(2),r:60,warm:.1},{x:tp(9)+14,y:tp(7),r:40,fl:1,warm:.6});
    sprAt(sc,sprLongTable(),tp(10),tp(8)+2,{nv:'miza_dolga'});solidT(sc,8,7,4,1);
    sprAt(sc,sprBarrel(),tp(7),tp(9)+4,{nv:'stolcek'});sprAt(sc,sprBarrel(),tp(13),tp(9)+4,{nv:'stolcek'});
    sprAt(sc,sprArmorStand(),tp(2)+10,tp(5)+4,{nv:'oklep'});solidT(sc,2,4);
    sprAt(sc,sprBarrel(),tp(17)+4,tp(9)+8,{nv:'mizica'});sprAt(sc,sprBarrel(),tp(15)+12,tp(9)+10,{nv:'stolcek'});
    sprAt(sc,sprBarrel(),tp(3)+6,tp(7)+6,{nv:'preproga_z'});
    roomInter(sc,'plaques',tp(10),tp(3)+10,Tr('Grb in tablice pri kaminu'));
    roomInter(sc,'battlements',282,tp(3)+10,Tr('Okno na obzidje'));
    roomInter(sc,'documents',tp(10),tp(8)+10,Tr('Kronistovi zapisi'));
    roomInter(sc,'armory',tp(2)+12,tp(5)+10,Tr('Zbirka čelad in orožja'));
    roomInter(sc,'quiz',tp(5)+8,tp(3)+10,Tr('Knjižna polica: kronistov kviz'));
    roomInter(sc,'stairsDungeon',tp(2),tp(10),Tr('Dol v mučilnico'),20);
    roomNPC(sc,'chronicler',Tr('Kronist'),13,7,{shirt:'#5a4a3a',hat:'hood',hatCol:'#4a3a2a',beard:1,hair:'#9a9a9a'},'scroll');
    sc.spawn={dungeon:[3.4,9.2]};}
  sc.groundCanvas=gc;return sc;}
function getRoom(id){return ROOMS_SC[id]||(ROOMS_SC[id]=genRoom(id));}
// Prehodi med sobami (zgodba preveri zaklepe).
const DOORS={exitWorld:'world',hatch:'dungeon',stairsGuard:'guardroom',stairsHall:'hall',stairsDungeon:'dungeon',castleDoor:'guardroom'};
function curRoom(){return scene===world?'world':scene.name;}
function enterRoom(next){if(next===curRoom())return;const why=story.lockReason(next);if(why){toast(why);sfx('hurt');return;}
  const from=curRoom();if(next==='world'){scene=world;pl.x=32*T;pl.y=17.1*T;}else{scene=getRoom(next);const s=scene.spawn[from]||Object.values(scene.spawn)[0];pl.x=tp(s[0]);pl.y=tp(s[1]);}resize();
  pl.dir=0;pl.kx=pl.ky=0;st.room=next;save();zone='';fadeFlash();sfx('bridge');setTimeout(()=>toast(story.ARRIVE[next]()),250);}
function roomAct(id){if(DOORS[id])return enterRoom(DOORS[id]);if(id==='quiz')return openQuiz();story.interact(id);}

/* ================= premične figure ================= */
function mkMob(kind,x,y){const base={kind,x,y,vx:0,vy:0,t:Math.random()*2,anim:0,face:1,flash:0,dead:0,hp:1,max:1,state:'idle',cd:0,dir:0};
  if(kind==='deer'){base.hp=base.max=4;base.doe=Math.random()<.35;}
  if(kind==='boar'){base.hp=base.max=3;}
  if(kind==='wolf'){base.hp=base.max=4;base.cd=rand(1,3);}
  if(kind==='bat'){base.hp=base.max=1;}
  if(kind==='soldier'){base.hp=base.max=3;}
  if(kind==='csoldier'){base.hp=base.max=99;}
  if(kind==='boss'){base.hp=base.max=26;}
  return base;}

const NPCS=[
  {id:'mojca',name:Tr('Mojca, kuharica'),x:34,y:28,look:{shirt:'#7a5a8a',apron:'#efe6d2',hat:'chef',skin:'#efc39a',hair:'#6a3a1a'},tool:'ladle',lines:[Tr('Sedi k ognju. Za 5 mesa ti povrnem vse moči.'),Tr('Odvečno meso nasolim in ga pošljem po rovu v grad. Oskrbnik ga dobro plača, s tržnico še bolje.'),Tr('Pravijo, da je Erazem oblegovalcem poslal celo pečenega vola. Naj vidijo, da v gradu ni lakote.'),Tr('Lonec nad ognjem je vedno poln, dokler lovci prinašajo meso.')]},
  {id:'tone',name:Tr('Tone, drvar'),x:24,y:27,look:{shirt:'#6a7a3a',hair:'#3a2414',beard:1},tool:'axe',lines:[Tr('Drevo udari nekajkrat in padlo bo. Štor čez čas spet zraste.'),Tr('Ko zgradiš žago, moji fantje sami režejo les.'),Tr('Les rabimo za vse: od žage do mostnih desk.')]},
  {id:'spela',name:Tr('Špela, lovka'),x:21,y:27,look:{shirt:'#3c6a3a',hat:'hood',hatCol:'#2f5a2a',hair:'#d9a040'},tool:'bow',lines:[Tr('Jeleni so v gozdu zahodno, za brvjo čez Lokvo. Zbežijo, ko te zagledajo, zato jih stisni ob steno.'),Tr('Divji prašiči napadejo. Udari in se umakni.'),Tr('Lovska koča bo sama prinašala meso.')]},
  {id:'janez',name:Tr('Janez, kmet'),x:37,y:27,look:{shirt:'#a8885a',hat:'straw',hair:'#5a3a1a'},tool:null,lines:[Tr('Na vrtu za ograjo lahko sadiš tudi ti. Prekopaj gredo, posadi seme in ga zalivaj z vodo iz vodnjaka. Ko dozori, ga poberi in prodaj.'),Tr('Lokva teče mimo vasi in ponikne v jamo pod gradom. Voda gre naprej pod hribom.'),Tr('Polja dajo zelje, žito in buče. Dokler je rov odprt, grad ne bo lačen.')]},
  {id:'marjeta',name:Tr('Marjeta'),x:30,y:33,look:{shirt:'#8a3a3a',hat:'scarf',hatCol:'#efe6d2'},tool:null,lines:[Tr('Na tržnici bo nekoč zvenel denar. Najprej rabimo les in kamen.'),Tr('Kamen lomijo pod steno, severovzhodno od polj.')]},
  {id:'gregor',name:Tr('Gregor, kronist'),x:33,y:21,look:{shirt:'#3a4f8a',hat:'cap',hatCol:'#2a3460',beard:1,hair:'#8a8a8a'},tool:'scroll',lines:[Tr('Leta 1483 je Erazem na cesarskem dvoru v dvoboju ubil maršala Pappenheima in pobegnil v Predjamo.'),Tr('Cesar Friderik III. je ukazal Gašperju Ravbarju, naj grad zavzame. Obleganje je trajalo več kot leto dni.'),Tr('Grad je vgrajen v vhod jame pod 123 metrov visoko steno. Do njega vodi le most.')]},
  {id:'luka',name:Tr('Luka, oproda'),x:27,y:16,look:{shirt:'#9c2a2a',hair:'#2a1a0d',cape:'#2f4a2a'},tool:'spear',lines:[Tr('Pri vitlu ob vratih stražimo dvižni most. Spustimo vsakogar z grajskim pečatom ali s hrano, nikoli pa nikogar s cesarskim orlom.'),Tr('Za grajskimi vrati je stražarnica, pod njo mučilnica, za njo pa skrivni rov na drugo stran hriba.'),Tr('Iz viteške sobe lahko oblegovalce zasuješ s češnjami. Naj vidijo, da imamo sveže sadje!')]},
];
const FACTS={
  mojca:Tr('Legenda pravi, da je Erazem oblegovalcem poslal pečenega vola in jim metal sveže češnje.'),
  janez:Tr('Reka Lokva ponikne v jamski sistem pod Predjamskim gradom.'),
  gregor:Tr('Erazem Predjamski je leta 1483 ubil maršala Pappenheima in se zatekel v Predjamo.'),
  gregor2:Tr('Obleganje Predjame je vodil Gašper Ravbar po ukazu cesarja Friderika III. in je trajalo več kot leto dni.'),
  luka:Tr('Skozi jamo za gradom je vodil skrivni prehod, po katerem so v grad nosili hrano.'),
  rov:Tr('Erazmov rov: skozi kraško jamo so oskrbovalci prišli na drugo stran hriba, ne da bi jih oblegovalci opazili.'),
  konec:Tr('Po legendi je Erazma izdal podkupljen služabnik. Ko je bil na stranišču, je dal znak in topovska krogla je zadela tisti del zidu.'),
  lipa:Tr('Erazma so pokopali pri cerkvi Žalostne Matere božje pod gradom. Lipa ob grobu naj bi zrasla iz drevesa, ki ga je posadila njegova izvoljenka.'),
};

/* ================= igralec ================= */
const pl={x:32*T,y:30*T,dir:1,anim:0,moving:false,swing:0,hp:6,en:5,enT:0,inv:0,kx:0,ky:0};
const maxHp=()=>6+st.armor;
const DIRV=[[0,1],[0,-1],[-1,0],[1,0]];
let camX=0,camY=0,time=0,paused=true,floats=[],parts=[];

/* ================= izris ================= */
const cv=$('#game'),ctx=cv.getContext('2d');
const[buf,B]=mk(320,200);
const[lc,lx]=mk(320,200);
let P=3,BW=320,BH=200,DPR=1;
// Oddaljitev pogleda: 1 = običajno, 1.5 in 2 = vidiš več sveta (gumb − / + ali tipka Z).
const ZOOMS=[1,1.5,2];let zoomI=0;try{zoomI=Math.min(2,+localStorage.getItem('p2zoom')||0);}catch(e){}
// Če se stran naloži v skritem ali še neodprtem oknu (velikost 0), uporabimo najmanjšo velikost; ob prvem resize se popravi.
function resize(){DPR=Math.min(window.devicePixelRatio||1,2);const W=Math.max(320,Math.round(innerWidth*DPR)),H=Math.max(200,Math.round(innerHeight*DPR));cv.width=W;cv.height=H;
  const target=Math.min(innerWidth,innerHeight)<520?220:270;P=Math.max(2,Math.round(Math.min(W,H)/target));const zi=scene&&scene.room?0:zoomI;if(zi)P=Math.max(1,Math.round(P/ZOOMS[zi]*4)/4);BW=Math.ceil(W/P);BH=Math.ceil(H/P);
  // Risalna površina ima polno ločljivost zaslona (vsak piksel sveta = P × P pik), zato so slike tal in predmetov ostre;
  // svetlobna plast ostane v ločljivosti sveta (mehki prehodi).
  buf.width=BW*P;buf.height=BH*P;lc.width=BW;lc.height=BH;B.imageSmoothingEnabled=false;ctx.imageSmoothingEnabled=false;}
// Tla sveta iz naslikane karte (assets/izvorne/svet/karta_tla.webp); razmerje karte je enako mreži 64 × 48.
const WORLD_IMG=new Image();WORLD_IMG.src='assets/svet_tla.webp';
const imgOk=i=>i&&i.complete&&i.naturalWidth>0;
// Slika (karta ali izrezan predmet) v svetovnih enotah, mehko povečana.
function drawHD(img,sx,sy,sw,sh,dx,dy,dw,dh){B.imageSmoothingEnabled=true;B.imageSmoothingQuality='high';B.drawImage(img,sx,sy,sw,sh,dx,dy,dw,dh);B.imageSmoothingEnabled=false;}
addEventListener('resize',resize);

function drawFire(c,x,y,big){const t=performance.now()/1000;E(c,x,y+1,big?10:8,3,'rgba(0,0,0,.3)');for(let i=0;i<8;i++){const a=i/8*TAU;R(c,x+Math.cos(a)*(big?8:6)-1,y+Math.sin(a)*3-1,3,2,'#6b675f');}
  L(c,x-5,y+1,x+5,y-2,'#5b3a21');L(c,x-5,y-2,x+5,y+1,'#4a2c18');
  for(let i=0;i<10;i++){const fx=x-4+((i*37)%9),h=4+((Math.sin(t*12+i*1.7)+1)*3)|0;R(c,fx,y-h,2,h,i%3===0?'#ffdd55':i%3===1?'#ff9a2e':'#e04a1a');}
  if(Math.random()<.3)parts.push({x:x+rand(-3,3),y:y-8,vx:rand(-6,6),vy:rand(-26,-14),life:.8,col:'#ffcc44'});
  if(big){L(c,x-11,y+2,x,y-20,'#4a2c18');L(c,x+11,y+2,x,y-20,'#4a2c18');L(c,x,y-20,x+2,y+4,'#3a2414');L(c,x,y-20,x,y-12,'#888');E(c,x,y-9,6,4,'#1e1e22');E(c,x,y-11,5,1,'#b8c0a0');R(c,x-6,y-12,12,1,'#3a3a40');
    if(Math.random()<.25)parts.push({x:x+rand(-3,3),y:y-14,vx:rand(-4,4),vy:-14,life:1.6,col:'rgba(230,230,230,.5)',sz:2});}}
// Naslikani predmeti sveta, izrezani iz karte (assets/izvorne/svet/karta_s_predmeti.webp). KX = pik karte na piksel sveta.
const KX=1448/1024;
const HD_SRC={tent_s:'assets/sv_tent_s.webp',tent_b:'assets/sv_tent_b.webp',cannon:'assets/sv_cannon.webp',flag:'assets/sv_flag.webp',house:'assets/sv_house.webp',hut:'assets/sv_hut.webp',well:'assets/sv_well.webp',cart:'assets/sv_cart.webp',logs:'assets/sv_logs.webp',board:'assets/sv_board.webp',plot:'assets/sv_plot.webp',field:'assets/sv_field.webp',
  rock1:'assets/sv_rock1.webp',rock2:'assets/sv_rock2.webp',rock3:'assets/sv_rock3.webp',rock4:'assets/sv_rock4.webp',pine1:'assets/sv_pine1.webp',pine2:'assets/sv_pine2.webp',pine3:'assets/sv_pine3.webp',pineY1:'assets/sv_piney1.webp',pineY2:'assets/sv_piney2.webp',oakO:'assets/sv_oako.webp',oakG:'assets/sv_oakg.webp',fenceV:'assets/sv_fencev.webp',fenceH:'assets/sv_fenceh.webp'};
const HD={};for(const k in HD_SRC){HD[k]=new Image();HD[k].src=HD_SRC[k];}
function drawHDSprite(img,sx,sy){const w=img.naturalWidth/KX,h=img.naturalHeight/KX;drawHD(img,0,0,img.naturalWidth,img.naturalHeight,sx-w/2,sy-h+2,w,h);}
// Novi naslikani predmeti (assets/izvorne/svet/nove): 4 pike slike na piksel sveta (grad 900 pik na 290 pikslov).
// Animacije so mreže sličic (NV_FR = stolpci, vrstice).
const NV_SRC={bakla:'assets/nv_bakla.webp',breza1:'assets/nv_breza1.webp',breza2:'assets/nv_breza2.webp',deblo:'assets/nv_deblo.webp',deska:'assets/nv_deska.webp',drobir:'assets/nv_drobir.webp',drva_mal:'assets/nv_drva_mal.webp',drva_vel:'assets/nv_drva_vel.webp',drvarnica:'assets/nv_drvarnica.webp',grad:'assets/nv_grad.webp',grad_noc:'assets/nv_grad_noc.webp',gradbisce:'assets/nv_gradbisce.webp',gradnja1:'assets/nv_gradnja1.webp',gradnja2:'assets/nv_gradnja2.webp',gradnja3:'assets/nv_gradnja3.webp',grm:'assets/nv_grm.webp',grm_j:'assets/nv_grm_j.webp',hisa1:'assets/nv_hisa1.webp',hisa2:'assets/nv_hisa2.webp',hisa3:'assets/nv_hisa3.webp',hlodi:'assets/nv_hlodi.webp',hrast1:'assets/nv_hrast1.webp',hrast2:'assets/nv_hrast2.webp',hrast3:'assets/nv_hrast3.webp',
  ik_kamen:'assets/nv_ik_kamen.webp',ik_les:'assets/nv_ik_les.webp',ik_meso:'assets/nv_ik_meso.webp',ik_srce:'assets/nv_ik_srce.webp',ik_zlato:'assets/nv_ik_zlato.webp',jama:'assets/nv_jama.webp',javor:'assets/nv_javor.webp',jesen1:'assets/nv_jesen1.webp',jesen2:'assets/nv_jesen2.webp',kamen_poc:'assets/nv_kamen_poc.webp',kamen1:'assets/nv_kamen1.webp',kamen2:'assets/nv_kamen2.webp',kamin:'assets/nv_kamin.webp',kamnolom:'assets/nv_kamnolom.webp',kazipot:'assets/nv_kazipot.webp',klop:'assets/nv_klop.webp',koca:'assets/nv_koca.webp',korito:'assets/nv_korito.webp',kovacnica:'assets/nv_kovacnica.webp',krogle:'assets/nv_krogle.webp',lovska:'assets/nv_lovska.webp',macesen1:'assets/nv_macesen1.webp',macesen2:'assets/nv_macesen2.webp',miza:'assets/nv_miza.webp',mladika:'assets/nv_mladika.webp',ogenj_kotel:'assets/nv_ogenj_kotel.webp',ogenj_tabor:'assets/nv_ogenj_tabor.webp',panj:'assets/nv_panj.webp',
  rastline:'assets/nv_rastline.webp',seno:'assets/nv_seno.webp',smreka1:'assets/nv_smreka1.webp',smreka2:'assets/nv_smreka2.webp',smreka3:'assets/nv_smreka3.webp',sodi:'assets/nv_sodi.webp',sotor_b:'assets/nv_sotor_b.webp',sotor_s:'assets/nv_sotor_s.webp',strasilo:'assets/nv_strasilo.webp',tnalo:'assets/nv_tnalo.webp',top:'assets/nv_top.webp',trznica:'assets/nv_trznica.webp',vitel:'assets/nv_vitel.webp',vodnjak:'assets/nv_vodnjak.webp',vodnjak_vedro:'assets/nv_vodnjak_vedro.webp',voz:'assets/nv_voz.webp',
  vp_buca:'assets/nv_vp_buca.webp',vp_fizol:'assets/nv_vp_fizol.webp',vp_korenje:'assets/nv_vp_korenje.webp',vp_seme:'assets/nv_vp_seme.webp',vp_zalivalka:'assets/nv_vp_zalivalka.webp',vp_zelje:'assets/nv_vp_zelje.webp',vp_zito:'assets/nv_vp_zito.webp',vt_greda:'assets/nv_vt_greda.webp',vt_mokra:'assets/nv_vt_mokra.webp',vt_ograja:'assets/nv_vt_ograja.webp',vt_seme:'assets/nv_vt_seme.webp',vt_trava:'assets/nv_vt_trava.webp',zaboji:'assets/nv_zaboji.webp',zaga:'assets/nv_zaga.webp',zastava:'assets/nv_zastava.webp',
  soba_strazarnica:'assets/nv_soba_strazarnica.webp',soba_mucilnica:'assets/nv_soba_mucilnica.webp',soba_viteska:'assets/nv_soba_viteska.webp',
  skrinja:'assets/nv_skrinja.webp',drva_s:'assets/nv_drva_s.webp',miza_knjiga:'assets/nv_miza_knjiga.webp',loputa:'assets/nv_loputa.webp',loputa_odp:'assets/nv_loputa_odp.webp',polica:'assets/nv_polica.webp',miza_dolga:'assets/nv_miza_dolga.webp',oklep:'assets/nv_oklep.webp',stolcek:'assets/nv_stolcek.webp',mizica:'assets/nv_mizica.webp',
  kletka:'assets/nv_kletka.webp',klada:'assets/nv_klada.webp',jecar_miza:'assets/nv_jecar_miza.webp',sodi2:'assets/nv_sodi2.webp',kapnik:'assets/nv_kapnik.webp',slama:'assets/nv_slama.webp',vedro_stol:'assets/nv_vedro_stol.webp',preproga_z:'assets/nv_preproga_z.webp',vrata_jece:'assets/nv_vrata_jece.webp'};
// Naslikane sobe (1280×768 = 4 px na px sveta); minY = spodnji rob naslikane zadnje stene.
const ROOM_IMG={guardroom:'soba_strazarnica',dungeon:'soba_mucilnica',hall:'soba_viteska'},ROOM_MINY={guardroom:61,dungeon:52,hall:62};
const NV={};for(const k in NV_SRC){NV[k]=new Image();NV[k].src=NV_SRC[k];}
const NV_PX={grad:900/290,grad_noc:900/290},NV_FR={ogenj_kotel:[5,1],ogenj_tabor:[5,1],bakla:[4,2],kamin:[5,1],rastline:[4,5]};
function drawNV(k,sx,sy,o){const img=NV[k];if(!imgOk(img))return false;o=o||{};const px=NV_PX[k]||4,[c,r]=NV_FR[k]||[1,1];
  const fw=img.naturalWidth/c,fh=img.naturalHeight/r,w=(o.w||fw/px),h=(o.h||fh/px);if(o.a!=null){B.save();B.globalAlpha=o.a;}
  drawHD(img,(o.f||0)*fw,(o.r||0)*fh,fw,fh,sx-w/2+(o.dx||0),sy-h+2+(o.dy||0),w,h);if(o.a!=null)B.restore();return true;}
const nightK=()=>.5-.5*Math.cos(TAU*(time+70)/260);
const fireF=(sp,n)=>Math.floor(time*sp)%n;
function drawNVEnt(e,sx,sy){const k=e.nv;
  if(e.kind==='tree'){if(e.stump){const ok=drawNV('panj',sx,sy);
      // Podrto drevo se prevrne stran od igralca, na koncu malo odskoči in zbledi.
      if(e.fall>0){const f=1-e.fall/.75,ang=(f<.6?Math.pow(f/.6,2)*1.5:1.5-Math.sin((f-.6)/.4*Math.PI)*.12)*e.fallDir;
        B.save();B.translate(sx,sy-2);B.rotate(ang);drawNV(k,0,2,{a:f>.75?(1-f)/.25:1});B.restore();}return ok;}return drawNV(k,sx+(e.shake>0?Math.round(Math.sin(e.shake*60)*1.5):0),sy);}
  if(e.kind==='rock'){if(e.gone)return drawNV('drobir',sx,sy);return drawNV(e.hp<=2&&imgOk(NV.kamen_poc)?'kamen_poc':k,sx+(e.shake>0?Math.round(Math.sin(e.shake*60)):0),sy);}
  if(e.kind==='fire'){if(!drawNV(k,sx,sy+3,{f:fireF(8,4)}))return false;if(Math.random()<.2)parts.push({x:sx+camX+rand(-3,3),y:sy+camY-10,vx:rand(-6,6),vy:rand(-26,-14),life:.7,col:'#ffcc44'});return true;}
  if(k==='grad'){if(!drawNV('grad',sx,sy))return false;const n=(nightK()-.35)/.5;if(n>0)drawNV('grad_noc',sx,sy,{a:Math.min(1,n)});return true;}
  if(k==='bakla')return drawNV('bakla',sx,sy,{f:(fireF(9,4)+(e.x|0))%4,r:e.wall?1:0,dy:e.wall?-4:0});
  if(e.kind==='hearth')return drawNV('kamin',sx,sy+(e.ky||0),{f:e.on()?fireF(8,4):4});
  if(e.plot){const bt=e.bt!=null?time-e.bt:9;if(bt<3){drawNV('gradnja'+(1+Math.floor(bt)),sx,sy);return true;}if(!drawNV(k,sx,sy))return false;
    if(st.b[e.plot]>1)for(let i=0;i<st.b[e.plot];i++)R(B,sx-10+i*5,sy-4,3,3,'#f3c94b');return true;}
  if(e.bed!=null)return drawBed(e,sx,sy);
  if(k==='vt_steber'){const img=NV.vt_ograja;if(!imgOk(img))return false;drawHD(img,0,0,15,img.naturalHeight,sx-2,sy-img.naturalHeight/4+2,3.75,img.naturalHeight/4);return true;}
  return drawNV(k,sx,sy,{dy:e.nvdy||0});}
function drawEnt(e){const sx=Math.round(e.x-camX),sy=Math.round(e.y-camY);
  if(e.hidden&&e.hidden())return;if(e.supFlag){drawFlag(e,sx,sy);return;}if(e.nv&&drawNVEnt(e,sx,sy))return;
  const hi=e.hd&&HD[e.hd];
  if(e.kind==='tree'&&!e.stump&&imgOk(hi)){drawHDSprite(hi,sx+(e.shake>0?Math.round(Math.sin(e.shake*60)*1.5):0),sy);return;}
  if(e.kind==='rock'&&!e.gone&&imgOk(hi)){drawHDSprite(hi,sx+(e.shake>0?Math.round(Math.sin(e.shake*60)):0),sy);return;}
  if(!e.kind&&imgOk(hi)){drawHDSprite(hi,sx,sy);return;}
  if(e.kind==='fire'){drawFire(B,sx,sy,e.big);return;}
  if(e.kind==='torch'){R(B,sx-1,sy-12,3,8,'#4a2c18');const f=Math.sin(performance.now()/70+e.x)>0;R(B,sx-2,sy-16,5,4,'#ff9a2e');R(B,sx-1,sy-(f?19:18),3,3,'#ffdd55');return;}
  // Kamin v sobi: ogenj gori, ko je zakurjen, sicer tli le žerjavica.
  if(e.kind==='hearth'){if(e.on())drawHearthFire(B,sx,sy,e.big);else{for(let i=0;i<5;i++)R(B,sx-8+i*4,sy-2-((Math.sin(performance.now()/300+i)+1)|0),3,2,i%2?'#c04a1a':'#7a2a10');}return;}
  if(e.kind==='tree'){if(e.stump){B.drawImage(STUMP,sx-8,sy-10);return;}const sh=e.shake>0?Math.round(Math.sin(e.shake*60)*1.5):0;B.drawImage(e.spr,sx-e.ax+sh,sy-e.ay);return;}
  if(e.kind==='rock'){if(e.gone)return;const sh=e.shake>0?Math.round(Math.sin(e.shake*60)):0;B.drawImage(e.spr,sx-e.ax+sh,sy-e.ay);return;}
  if(e.spr){B.drawImage(e.spr,sx-e.ax,sy-e.ay);if(e.plot&&st.b[e.plot]>1){for(let i=0;i<st.b[e.plot];i++)R(B,sx-e.ax+3+i*5,sy-e.ay-2,3,3,'#f3c94b');}}}
// Liki in živali iz pol sličic v slogu karte (assets/izvorne/liki). Osebe: 3 stolpci
// (stoji, korak z levo, korak z desno) × 4 vrstice (dol, levo, desno, gor).
const LK_SRC={igralec:'assets/lk_igralec.webp',igralec_oprema:'assets/lk_igralec_oprema.webp',igralec_udarec:'assets/lk_igralec_udarec.webp',
  janez:'assets/lk_janez.webp',jecar:'assets/lk_jecar.webp',kronist:'assets/lk_kronist.webp',luka:'assets/lk_luka.webp',marjeta:'assets/lk_marjeta.webp',
  mojca:'assets/lk_mojca.webp',nosac:'assets/lk_nosac.webp',oskrbnik:'assets/lk_oskrbnik.webp',spela:'assets/lk_spela.webp',strazar:'assets/lk_strazar.webp',
  tone:'assets/lk_tone.webp',vojak:'assets/lk_vojak.webp',jelen:'assets/lk_jelen.webp',prasic:'assets/lk_prasic.webp',volk:'assets/lk_volk.webp',srna_mrtva:'assets/lk_srna_mrtva.webp'};
const LK={};for(const k in LK_SRC){const i=new Image();i.crossOrigin='anonymous';i.src=LK_SRC[k];LK[k]=i;}
const LK_GRID={jelen:[4,2],prasic:[4,1],volk:[4,2],srna_mrtva:[1,1]},LK_K=.25,DIR_ROW=[0,3,1,2];
const NPC_SHEET={mojca:'mojca',tone:'tone',spela:'spela',janez:'janez',marjeta:'marjeta',gregor:'kronist',luka:'luka',
  guard:'strazar',porter:'nosac',steward:'oskrbnik',watchman:'strazar',jailer:'jecar',chronicler:'kronist'};
function drawSheet(key,col,row,x,y,k,flip,alpha){const img=LK[key];if(!imgOk(img))return false;const[cols,rows]=LK_GRID[key]||[3,4];
  const fw=img.naturalWidth/cols,fh=img.naturalHeight/rows,w=fw*k,h=fh*k;B.save();if(alpha!=null)B.globalAlpha=alpha;
  B.imageSmoothingEnabled=true;B.imageSmoothingQuality='high';
  if(flip){B.translate(x,0);B.scale(-1,1);B.drawImage(img,col*fw,row*fh,fw,fh,-w/2,y-h+1,w,h);}else B.drawImage(img,col*fw,row*fh,fw,fh,x-w/2,y-h+1,w,h);
  B.restore();return true;}
const walkCol=o=>o.moving?[0,1,0,2][Math.floor((o.anim||0)*9)%4]:0;
function drawLik(key,x,y,o,k){if(!key||!imgOk(LK[key]))return false;if(!o.noShadow)E(B,Math.round(x),Math.round(y),6,2,'rgba(0,0,0,.32)');
  return drawSheet(key,o.col!=null?o.col:walkCol(o),DIR_ROW[o.dir||0],x,y,k||LK_K,false,o.flash?.45:null);}
function drawMob(m){const sx=m.x-camX,sy=m.y-camY;const fl=m.flash>0;
  if(m.kind==='deer'&&imgOk(LK.jelen)){
    // Pola jelena: vrstica 0 jelen (stoji, 3 sličice teka), vrstica 1 srna (stoji, 2 sličici teka) in na koncu ležeč jelen.
    // Srna zato teče le po stolpcih 1 in 2; mrtva srna je ležeči jelen brez rogov (odrežemo zgornji del sličice nad glavo).
    const ft=Math.floor((m.anim||0)*10);const f=m.dead?[3,1]:m.moving?(m.doe?[1+ft%2,1]:[1+ft%3,0]):[0,m.doe?1:0];
    E(B,Math.round(sx),Math.round(sy),12,3,'rgba(0,0,0,.3)');
    if(m.dead&&m.doe&&imgOk(LK.srna_mrtva))drawSheet('srna_mrtva',0,0,sx,sy+3,.25,(m.face||1)>0,fl?.45:null);
    else if(m.dead&&m.doe){const face=(m.face||1)>0,img=LK.jelen,k=.21,w=img.naturalWidth/4*k,h=img.naturalHeight/2*k,L0=sx-w/2,T0=sy+3-h,cw=w*.29,ch=h*.535;
      B.save();B.beginPath();B.rect(face?L0:L0+cw,T0,w-cw,h);B.rect(L0,T0+ch,w,h-ch);B.clip();drawSheet('jelen',3,1,sx,sy+2,k,face,fl?.45:null);B.restore();}
    else drawSheet('jelen',f[0],f[1],sx,sy+2,m.doe&&!m.dead?.22:.25,(m.face||1)>0,fl?.45:null);}
  else if(m.kind==='wolf'){if(!imgOk(LK.volk))return;
    // Pola volka: vrstica 0 stoji + 3 sličice teka; vrstica 1 preži, skok z ugrizom, tuli, mrtev.
    const ft=Math.floor((m.anim||0)*12),S_={crouch:[0,1],lunge:[1,1],howl:[2,1]}[m.state];const f=m.dead?[3,1]:S_||(m.moving?[1+ft%3,0]:[0,0]);
    B.save();if(m.fade!=null)B.globalAlpha=clamp(m.fade,0,1);E(B,Math.round(sx),Math.round(sy),11,3,'rgba(0,0,0,.3)');drawSheet('volk',f[0],f[1],sx,sy+2,.25,(m.face||1)>0,fl?.45:null);B.restore();
    if(m.state==='crouch'&&!m.dead)txt(sx,sy-30,'!');}
  else if(m.kind==='boar'&&imgOk(LK.prasic)){const c=m.dead?3:m.moving?1+Math.floor((m.anim||0)*14)%2:0;E(B,Math.round(sx),Math.round(sy),10,3,'rgba(0,0,0,.3)');drawSheet('prasic',c,0,sx,sy+2,.16,(m.face||1)>0,fl?.45:null);}
  else if(m.kind==='deer')drawDeer(B,sx,sy,{face:m.face,anim:m.anim,moving:m.moving,dead:m.dead,flash:fl,doe:m.doe});
  else if(m.kind==='boar')drawBoar(B,sx,sy,{face:m.face,anim:m.anim,moving:m.moving,dead:m.dead,flash:fl});
  else if(m.kind==='bat'){if(!m.dead)drawBat(B,sx,sy-14,{anim:m.anim,flash:fl});}
  else if((m.kind==='soldier'||m.kind==='csoldier'||m.kind==='scout')&&imgOk(LK.vojak)){if(m.dead)return;drawLik('vojak',sx,sy,{dir:m.dir,moving:m.moving,anim:m.anim,flash:fl});if(m.state==='wind')txt(sx,sy-34,'!');}
  else if(m.kind==='boss'&&imgOk(LK.vojak)){if(m.dead)return;E(B,Math.round(sx),Math.round(sy),14,4,'rgba(0,0,0,.4)');drawLik('vojak',sx,sy,{dir:m.dir,moving:m.moving,anim:m.anim,flash:fl,noShadow:1},.5);if(m.state==='wind'||m.state==='cwind')txt(sx,sy-70,'!');}
  else if(m.kind==='soldier'||m.kind==='csoldier'){if(m.dead)return;drawPerson(B,sx,sy,{dir:m.dir,moving:m.moving,anim:m.anim,shirt:fl?'#fff':'#5a5a62',tabard:'#e8c030',hat:'helm',pants:'#3a3a40',tool:'spear'});if(m.state==='wind')txt(sx,sy-30,'!');}
  else if(m.kind==='boss'){if(m.dead)return;const[c2,x2]=bossCanvas();x2.clearRect(0,0,c2.width,c2.height);drawPerson(x2,14,30,{dir:m.dir,moving:m.moving,anim:m.anim,shirt:fl?'#fff':'#4a4a54',tabard:'#e8c030',hat:'helm',pants:'#2a2a30',tool:'halberd',beard:1,hair:'#5a3a1a',noShadow:1});E(B,sx,sy,14,4,'rgba(0,0,0,.4)');B.drawImage(c2,0,0,28,32,Math.round(sx-28),Math.round(sy-62),56,64);if(m.state==='wind'||m.state==='cwind')txt(sx,sy-70,'!');}
  if(!m.dead&&m.kind!=='csoldier'&&(m.hp<m.max||m.kind==='boss')){const w=m.kind==='boss'?40:16,y0=Math.round(sy-(m.kind==='boss'?74:m.kind==='deer'?44:m.kind==='bat'?26:30));R(B,sx-w/2-1,y0-1,w+2,4,'#111');R(B,sx-w/2,y0,w,2,'#3a1a2a');R(B,sx-w/2,y0,Math.round(w*m.hp/m.max),2,m.kind==='boss'?'#a050e0':'#e04030');}}
let _bc=null;function bossCanvas(){return _bc||(_bc=mk(28,32));}
const txtQ=[];function txt(x,y,s){txtQ.push([x,y,s]);}
function drawNPC(n){const sx=n.x-camX,sy=n.y-camY;if(drawLik(n.camp?'vojak':NPC_SHEET[n.id],sx,sy,{dir:n.dir,moving:n.moving,anim:n.anim}))return;drawPerson(B,n.x-camX,n.y-camY,Object.assign({dir:n.dir,moving:n.moving,anim:n.anim,tool:n.tool,swinging:false},n.look));}
function drawPlayer(){const sx=pl.x-camX,sy=pl.y-camY;if(pl.inv>0&&Math.floor(pl.inv*12)%2)return;
  const o={dir:pl.dir,moving:pl.moving,anim:pl.anim,shirt:'#a02a28',hair:'#3a2212',cape:'#2f4a2a',pants:'#4a3a2a',belt:'#d9a040',tool:curRoom()==='dungeon'?'torch':null,swinging:pl.swing>0};
  // Viteška oprema iz zgodbe: čelada, oklep, zlati Erazmov meč.
  const G=st.story.gear;if(st.story.wearGear){if(G.includes('helmet'))o.hat='helm';if(G.includes('armor')){o.shirt='#9aa0a6';o.tabard='#a02a28';}}
  const geared=st.story.wearGear&&(G.includes('helmet')||G.includes('armor')),sp=1-pl.swing/.28;
  if(pl.swing>0&&!geared&&imgOk(LK.igralec_udarec)){drawLik('igralec_udarec',sx,sy,{dir:pl.dir,col:Math.min(2,Math.floor(sp*3))});if(o.tool)drawTool(B,sx,sy,pl.dir,o.tool);return;}
  if(imgOk(LK[geared?'igralec_oprema':'igralec'])){
    if(pl.swing>0&&pl.dir===1)drawSwing(B,sx,sy,pl.dir,sp,swordCol());
    drawLik(geared?'igralec_oprema':'igralec',sx,sy,o);if(o.tool)drawTool(B,sx,sy,pl.dir,o.tool);
    if(pl.swing>0&&pl.dir!==1)drawSwing(B,sx,sy,pl.dir,sp,swordCol());return;}
  if(pl.swing>0&&pl.dir===1)drawSwing(B,sx,sy,pl.dir,sp,swordCol());
  drawPerson(B,sx,sy,o);
  if(pl.swing>0&&pl.dir!==1)drawSwing(B,sx,sy,pl.dir,1-pl.swing/.28,swordCol());}
const swordCol=()=>st.story.gear.includes('sword')&&st.story.wearGear?'#ffe27a':(['#e6edf3','#e6edf3','#9fe0ff','#ffd8a0'][st.sword]||'#e6edf3');

function render(){
  const sc=scene;const mw=sc.w*T,mh=sc.h*T;
  camX=Math.round(clamp(pl.x-BW/2,0,Math.max(0,mw-BW)));camY=Math.round(clamp(pl.y-12-BH/2,0,Math.max(0,mh-BH)));
  if(mw<BW)camX=Math.round((mw-BW)/2);if(mh<BH)camY=Math.round((mh-BH)/2);
  if(shakeA>0){const k=shakeA*Math.min(1,shakeT*8);camX+=Math.round(rand(-k,k));camY+=Math.round(rand(-k,k));}
  B.setTransform(P,0,0,P,0,0);B.imageSmoothingEnabled=false;
  B.fillStyle=sc.room?'#0d0b0a':'#2a3a24';B.fillRect(0,0,BW,BH);
  const hdGround=sc===world&&imgOk(WORLD_IMG);
  if(hdGround){const kx=WORLD_IMG.naturalWidth/mw,ky=WORLD_IMG.naturalHeight/mh;drawHD(WORLD_IMG,camX*kx,camY*ky,BW*kx,BH*ky,0,0,BW,BH);}
  else{const ri=sc.room&&NV[ROOM_IMG[sc.name]];if(ri&&imgOk(ri))drawHD(ri,0,0,ri.naturalWidth,ri.naturalHeight,-camX,-camY,mw,mh);else B.drawImage(sc.groundCanvas,camX,camY,BW,BH,0,0,BW,BH);}
  if(sc===world)drawGardenTiles();
  if(sc===world&&!hdGround){const t=time;for(const[wx,wy]of sc.water){const X=wx*T-camX,Y=wy*T-camY;if(X<-16||Y<-16||X>BW||Y>BH)continue;const ph=(t*1.2+hash(wx,wy)*6)%3;const a=hash(wx+3,wy)*12|0;B.fillStyle='rgba(170,215,235,.55)';B.fillRect(X+a,Y+((ph*5)|0)+2,3,1);B.fillRect(X+((a+7)%14),Y+(((ph*5)+8)%15|0),2,1);}}
  const list=[];const x0=camX-90,x1=camX+BW+90,y0=camY-16,y1=camY+BH+250;
  for(const e of sc.ents){const hw=e.hw||0;if(e.x+hw>x0&&e.x-hw<x1&&e.y>y0&&e.y<y1)list.push([e.y,0,e]);}
  for(const m of sc.mobs)if(m.x>x0&&m.x<x1&&m.y>y0&&m.y<y1)list.push([m.y,1,m]);
  for(const n of sc.npcs)if(n.x>x0&&n.x<x1&&n.y>y0&&n.y<y1)list.push([n.y,2,n]);
  list.push([pl.y,3,pl]);
  list.sort((a,b)=>a[0]-b[0]);
  txtQ.length=0;
  for(const[,k,o]of list){if(k===0)drawEnt(o);else if(k===1)drawMob(o);else if(k===2)drawNPC(o);else drawPlayer();}
  for(const p of parts){if(p.a!=null)B.globalAlpha=clamp(p.life/p.a,0,1);B.fillStyle=p.col;B.fillRect(Math.round(p.x-camX),Math.round(p.y-camY),p.sz||1,p.sz||1);B.globalAlpha=1;}
  // Pridelki in plen poskočijo v zrak, preden izginejo »v nahrbtnik«.
  for(const q of pops){const f=q.t/q.d,s=1-f*.45;drawNV(q.k,q.x-camX,q.y-camY-Math.sin(Math.min(1,f*1.3)*Math.PI)*22-f*10,{w:13*s,h:13*s,a:f>.75?(1-f)/.25:1});}
  // svetloba
  let dark=sc.dark;if(sc===world){dark=.1+.36*(.5-.5*Math.cos(TAU*(time+70)/260));}
  if(dark>.02){lx.globalCompositeOperation='source-over';lx.clearRect(0,0,BW,BH);lx.fillStyle=`rgba(10,12,38,${dark})`;lx.fillRect(0,0,BW,BH);lx.globalCompositeOperation='destination-out';
    const lights=sc.lights.filter(l=>!l.on||l.on());if(sc.name==='dungeon')lights.push({x:pl.x,y:pl.y-10,r:64,fl:1,warm:.6});
    for(const Lg of lights){const sx=Lg.x-camX,sy=Lg.y-camY;if(sx<-Lg.r||sy<-Lg.r||sx>BW+Lg.r||sy>BH+Lg.r)continue;const rr=Lg.r*(1+(Lg.fl?Math.sin(time*9+Lg.x)*.05:0));const gr=lx.createRadialGradient(sx,sy,0,sx,sy,rr);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.55,'rgba(0,0,0,.65)');gr.addColorStop(1,'rgba(0,0,0,0)');lx.fillStyle=gr;lx.fillRect(sx-rr,sy-rr,rr*2,rr*2);}
    B.imageSmoothingEnabled=true;B.drawImage(lc,0,0,BW,BH);B.imageSmoothingEnabled=false;
    B.globalCompositeOperation='lighter';for(const Lg of lights){if(!Lg.warm)continue;const sx=Lg.x-camX,sy=Lg.y-camY;const rr=Lg.r*.8;if(sx<-rr||sy<-rr||sx>BW+rr||sy>BH+rr)continue;const gr=B.createRadialGradient(sx,sy,0,sx,sy,rr);gr.addColorStop(0,`rgba(255,140,50,${.22*Lg.warm*Math.min(1,dark*2.2)})`);gr.addColorStop(1,'rgba(255,140,50,0)');B.fillStyle=gr;B.fillRect(sx-rr,sy-rr,rr*2,rr*2);}B.globalCompositeOperation='source-over';}
  B.setTransform(1,0,0,1,0,0);
  ctx.drawImage(buf,0,0);
  drawOverlay();}

let near=null;
// Rumena puščica nad ciljem zgodbe; če je cilj izven zaslona, puščica ob robu kaže smer.
function drawGoal(){if(paused||!story)return;let it=tutTarget();if(!it){const id=story.goalId();if(!id)return;it=scene.inter.find(q=>q.id===id);}if(!it)return;
  const t=performance.now()/1000,b=Math.sin(t*5)*3;let sx=(it.x-camX)*P,sy=(it.y-camY-(it.n?30:20)+b)*P;const W=cv.width,H=cv.height,m=34*DPR;
  const off=sx<m||sy<m||sx>W-m||sy>H-m;let ang=Math.PI/2;
  if(off){const cx=W/2,cy=H/2;ang=Math.atan2(sy-cy,sx-cx);sx=clamp(sx,m,W-m);sy=clamp(sy,m+50*DPR,H-m);}
  else if(near===it)return;
  const s=9*DPR;ctx.save();ctx.translate(sx,sy);ctx.rotate(ang-Math.PI/2);ctx.fillStyle='#f3c94b';ctx.strokeStyle='#2a1405';ctx.lineWidth=3*DPR;
  ctx.beginPath();ctx.moveTo(0,s*1.4);ctx.lineTo(-s,0);ctx.lineTo(-s*.4,0);ctx.lineTo(-s*.4,-s*1.2);ctx.lineTo(s*.4,-s*1.2);ctx.lineTo(s*.4,0);ctx.lineTo(s,0);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore();}
function drawOverlay(){const fs=Math.round(13*DPR);ctx.textAlign='center';ctx.textBaseline='middle';
  for(const[x,y,s]of txtQ){ctx.font=Trt`700 ${fs*1.4}px Rubik,"Trebuchet MS",sans-serif`;ctx.lineWidth=4*DPR;ctx.strokeStyle='#000';ctx.strokeText(s,x*P,y*P);ctx.fillStyle='#ffd23a';ctx.fillText(s,x*P,y*P);}
  for(const f of floats){const sx=(f.x-camX)*P,sy=(f.y-camY-f.t*22)*P;ctx.globalAlpha=clamp(1.6-f.t,0,1);ctx.font=Trt`700 ${fs*1.1}px Rubik,"Trebuchet MS",sans-serif`;const w=ctx.measureText(f.s).width;const isz=f.icon?fs*1.3:0;
    if(f.icon)ctx.drawImage(ICON[f.icon],sx-w/2-isz-2,sy-isz/2,isz,isz);ctx.lineWidth=3.5*DPR;ctx.strokeStyle='#1a0f06';ctx.strokeText(f.s,sx,sy);ctx.fillStyle=f.col||'#fff';ctx.fillText(f.s,sx,sy);ctx.globalAlpha=1;}
  drawGoal();
  {ctx.font=Trt`600 ${fs}px Rubik,"Trebuchet MS",sans-serif`;for(const n of scene.npcs){if(!n.camp&&dist(n.x,n.y,pl.x,pl.y)<60){const sx=(n.x-camX)*P,sy=(n.y-camY-30)*P;ctx.lineWidth=3*DPR;ctx.strokeStyle='#000';ctx.strokeText(n.name,sx,sy);ctx.fillStyle='#f6ecd2';ctx.fillText(n.name,sx,sy);}}}
  if(near&&!paused){const lab=near.label();const sx=(near.x-camX)*P,sy=(near.y-camY-(near.h||34))*P;ctx.font=Trt`700 ${fs*1.05}px Rubik,"Trebuchet MS",sans-serif`;const key=isTouch?'':'E  ';const w=ctx.measureText(key+lab).width+16*DPR,h=fs*2;
    ctx.fillStyle='#22160cee';ctx.fillRect(sx-w/2,sy-h/2,w,h);ctx.strokeStyle='#f3c94b';ctx.lineWidth=2*DPR;ctx.strokeRect(sx-w/2,sy-h/2,w,h);ctx.fillStyle='#f6ecd2';ctx.fillText(key+lab,sx,sy+1);
    ctx.fillStyle='#22160cee';ctx.beginPath();ctx.moveTo(sx-5*DPR,sy+h/2);ctx.lineTo(sx+5*DPR,sy+h/2);ctx.lineTo(sx,sy+h/2+6*DPR);ctx.fill();}}

/* ================= vnos ================= */
const keys={};let isTouch=matchMedia('(pointer:coarse)').matches;
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;const k=e.key.toLowerCase();
  if(!$('#modalLayer').hidden){if(k==='escape')closeModal();return;}
  if(!$('#intro').hidden)return;
  keys[k]=true;if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k))e.preventDefault();
  if(k===' '||k==='e'||k==='j'||k==='enter'){if(!e.repeat)action();}
  if(k==='k')openJournal();if(k==='m'&&!e.repeat)openMap();if(k==='z'&&!e.repeat)setZoom(zoomI+1);});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false;});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;});
const stick={id:null,ox:0,oy:0,dx:0,dy:0};
cv.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){cv.focus();return;}isTouch=true;if(e.clientX<innerWidth*.6&&stick.id===null){stick.id=e.pointerId;stick.ox=e.clientX;stick.oy=e.clientY;stick.dx=stick.dy=0;const s=$('#stick');s.style.left=(e.clientX-60)+'px';s.style.top=(e.clientY-60)+'px';s.style.bottom='auto';cv.setPointerCapture(e.pointerId);}});
cv.addEventListener('pointermove',e=>{if(e.pointerId!==stick.id)return;let dx=e.clientX-stick.ox,dy=e.clientY-stick.oy;const l=Math.hypot(dx,dy);if(l>44){dx*=44/l;dy*=44/l;}stick.dx=dx/44;stick.dy=dy/44;$('#knob').style.transform=Trt`translate(${dx}px,${dy}px)`;});
const endStick=e=>{if(e.pointerId!==stick.id)return;stick.id=null;stick.dx=stick.dy=0;$('#knob').style.transform='';const s=$('#stick');s.style.left='';s.style.top='';s.style.bottom='';};
cv.addEventListener('pointerup',endStick);cv.addEventListener('pointercancel',endStick);
$('#actBtn').addEventListener('pointerdown',e=>{e.preventDefault();action();});

/* ================= posodobitev sveta ================= */
function solidAt(sc,px,py){const tx=Math.floor(px/T),ty=Math.floor(py/T);if(tx<0||ty<0||tx>=sc.w||ty>=sc.h)return true;return sc.solid[ty*sc.w+tx]===1;}
// Trki s predmeti: vsak naslikan predmet ima pravokotnik ob dnu slike (kjer stoji na tleh).
const NOBOX=new Set(['vrata_jece','grad','grad_noc','jama','slama','kapnik','grm','grm_j','mladika','drobir','bakla','vt_trava','kazipot']);
function entFoot(e){if(e.flat||e.bed!=null||e.kind==='torch'||e.kind==='hearth'||(e.hidden&&e.hidden()))return null;
  if(e.kind==='tree')return[e.x-5,e.y-5,e.x+5,e.y+2];
  if(e.kind==='rock')return e.gone?null:[e.x-7,e.y-6,e.x+7,e.y+2];
  const k=e.nv;if(!k||NOBOX.has(k))return null;const img=NV[k];if(!imgOk(img))return null;const[c,r]=NV_FR[k]||[1,1],px=NV_PX[k]||4;
  const w=img.naturalWidth/c/px,h=img.naturalHeight/r/px;if(w>70)return null;const hw=w*.38,d=Math.min(Math.max(h*.28,5),w*.4,18);return[e.x-hw,e.y+2-d,e.x+hw,e.y+2];}
function entGrid(sc){if(sc._egA===sc.ents&&sc._egN===sc.ents.length)return sc._eg;sc._egA=sc.ents;const g=new Map();
  for(const e of sc.ents){if(!e.nv&&e.kind!=='tree'&&e.kind!=='rock')continue;
    for(let ty=Math.floor((e.y-22)/T);ty<=Math.floor((e.y+5)/T);ty++)for(let tx=Math.floor((e.x-36)/T);tx<=Math.floor((e.x+36)/T);tx++){const k=ty*4096+tx;let a=g.get(k);if(!a)g.set(k,a=[]);a.push(e);}}
  sc._eg=g;sc._egN=sc.ents.length;return g;}
function entBlocked(sc,x,y,r){const a=entGrid(sc).get(Math.floor(y/T)*4096+Math.floor(x/T));if(!a)return false;
  for(const e of a){const f=entFoot(e);if(f&&x+r>f[0]&&x-r<f[2]&&y>f[1]&&y-3<f[3])return true;}return false;}
function blocked(sc,x,y,r=4){if(sc.room&&y-3<(ROOM_MINY[sc.name]||0))return true;return solidAt(sc,x-r,y-3)||solidAt(sc,x+r,y-3)||solidAt(sc,x-r,y)||solidAt(sc,x+r,y)||entBlocked(sc,x,y,r);}
function moveE(e,dx,dy,r){const sc=scene;const was=blocked(sc,e.x,e.y,r);let hit=false;if(!blocked(sc,e.x+dx,e.y,r)||was)e.x+=dx;else hit=true;if(!blocked(sc,e.x,e.y+dy,r)||was)e.y+=dy;else hit=true;return hit;}

function action(){if(paused)return;if(AC&&AC.state==='suspended')AC.resume();
  // Ob sovražniku tik ob sebi igralec udari, tudi če stoji pri točki za dejanje.
  const foe=scene.mobs.some(m=>!m.dead&&(m.kind==='scout'||m.kind==='boar'||m.kind==='wolf')&&dist(m.x,m.y,pl.x,pl.y)<28);
  if(near&&!foe){near.act();sfx('ui');return;}swing();}
function swing(){if(pl.swing>0)return;if(pl.en<1){toast(Tr('Preutrujen si. Počakaj, da se moči vrnejo.'),1200);return;}pl.en--;pl.enT=0;pl.swing=.28;sfx('swing');updateEnergy();
  const[dx,dy]=DIRV[pl.dir];const hx=pl.x+dx*12,hy=pl.y-6+dy*10;let hitAny=false;
  for(const m of scene.mobs){if(m.dead||m.kind==='csoldier')continue;const my=m.y-(m.kind==='bat'?14:m.kind==='boss'?20:8);const rr=m.kind==='boss'?26:m.kind==='deer'?18:14;if(dist(m.x,my,hx,hy)<rr){hurtMob(m,st.sword,dx,dy);hitAny=true;}}
  if(scene===world&&!hitAny){
    let best=null,bd=16;for(const t of scene.trees){if(t.stump)continue;const d=dist(t.x,t.y-4,hx,hy);if(d<bd){bd=d;best=t;}}
    if(best){best.hp--;best.shake=.25;sfx('chop');jolt(.8,.08);for(let i=0;i<5;i++)parts.push({x:best.x,y:best.y-8,vx:rand(-30,30),vy:rand(-40,-10),life:.5,col:'#c99a5e',g:1});
      let n=2;if(best.hp<=0){best.stump=1;best.regrow=55;n+=4;best.fall=.75;best.fallHit=0;best.fallDir=best.x>=pl.x?1:-1;freeze(.05);sfx('hit');}
      addRes('wood',n,best.x,best.y-20);st.stats.wood+=n;return;}
    let rb=null;bd=16;for(const r of scene.rocks){if(r.gone)continue;const d=dist(r.x,r.y-6,hx,hy);if(d<bd){bd=d;rb=r;}}
    if(rb){rb.hp--;rb.shake=.2;sfx('hit');jolt(rb.hp<=0?2:1,rb.hp<=0?.16:.08);if(rb.hp<=0){freeze(.05);for(let i=0;i<10;i++)parts.push({x:rb.x+rand(-6,6),y:rb.y-rand(2,10),vx:rand(-50,50),vy:rand(-70,-20),life:.7,col:i%2?'#9a948a':'#c4bfb3',g:1,sz:2});}for(let i=0;i<5;i++)parts.push({x:rb.x,y:rb.y-8,vx:rand(-30,30),vy:rand(-40,-10),life:.5,col:'#c4bfb3',g:1});let n=2;if(rb.hp<=0){rb.gone=1;rb.respawn=60;scene.solid[rb.ty*MW+rb.tx]=0;n+=4;}addRes('stone',n,rb.x,rb.y-18);st.stats.stone+=n;}}}
function hurtMob(m,dmg,dx,dy){m.hp-=dmg;m.flash=.12;sfx('hit');jolt(m.hp<=0?2.2:1.4,m.hp<=0?.18:.1);freeze(m.hp<=0?.08:.045);m.kx=dx*120;m.ky=dy*120;for(let i=0;i<4;i++)parts.push({x:m.x,y:m.y-10,vx:rand(-30,30),vy:rand(-40,0),life:.35,col:'#fff',g:1});
  if(m.kind==='deer'){m.state='flee';m.t=2.5;}
  if(m.kind==='wolf'&&m.hp>0){m.state='back';m.t=.7;m.cd=rand(1.2,2);const a=Math.atan2(m.y-pl.y,m.x-pl.x);m.vx=Math.cos(a);m.vy=Math.sin(a);sfx('yelp');}
  if(m.hp<=0){m.dead=.001;m.moving=false;if(m.kind==='boss'){addRes('gold',60,m.x,m.y-50);toast(Tr('Stotnik je premagan! Izhod iz rova je odprt.'),2600);sfx('win');}
    if(m.kind==='bat'||m.kind==='soldier'){addRes('gold',m.kind==='bat'?2:5,m.x,m.y-20);}
    if(m.kind==='scout'){addRes('gold',8,m.x,m.y-30);st.stats.scouts=(st.stats.scouts||0)+1;if(!scene.mobs.some(o=>o.kind==='scout'&&!o.dead))toast(Tr('Izvidniki so odgnani!'),2000);}}}
function hurtPlayer(n,fx,fy){if(pl.inv>0)return;pl.hp-=n;pl.inv=1;sfx('hurt');jolt(3,.22);freeze(.07);const a=Math.atan2(pl.y-fy,pl.x-fx);pl.kx=Math.cos(a)*160;pl.ky=Math.sin(a)*160;updateHUD();
  if(pl.hp<=0){const lg=Math.floor(st.res.gold*.1),lm=st.res.meat-Math.floor(st.res.meat*.9);pl.hp=maxHp();pl.x=32*T;pl.y=30*T;pl.kx=pl.ky=0;st.res.meat-=lm;st.res.gold-=lg;
    toast(Trt`Omedlel si. Vaščani so te odnesli k ognju. Izgubil si ${lg} zlatnikov in ${lm} mesa.`,3200);updateHUD();save();}}

function addRes(k,n,x,y){st.res[k]+=n;if(x!=null)floats.push({x,y,s:'+'+n,icon:k,t:0});const el=document.querySelector('.pill[data-k="'+k+'"]');if(el){el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump');}updateHUD();if(k==='gold')sfx('coin');}
function canPay(cost){for(const k in cost)if(st.res[k]<cost[k])return false;return true;}
function pay(cost){for(const k in cost)st.res[k]-=cost[k];updateHUD();}

let prodT=0,qT=0,saveT=0,spawnT=0,zone='',scoutT=120,wasNight=false,wolfT=5;
// Odziv na dejanja: tresljaj kamere, kratek premor ob zadetku, poskočni predmeti, koraki.
let shakeT=0,shakeA=0,hitStop=0,stepT=0,pops=[];
function jolt(a,t){shakeA=Math.max(shakeA,a);shakeT=Math.max(shakeT,t);}
function freeze(s){hitStop=Math.max(hitStop,s);}
function pop(k,x,y){pops.push({k,x,y,t:0,d:.75});}
function stepSound(f,v,echo){if(muted||!AC||AC.state!=='running')return;tone(f*rand(.9,1.1),.06,v,'triangle');if(echo)tone(f*.9,.08,v*.4,'triangle',AC.currentTime+.13);}
function footsteps(dt){if(!pl.moving){stepT=.2;return;}stepT+=dt;if(stepT<.27)return;stepT=0;const fx=pl.x+rand(-2,2),fy=pl.y;
  if(scene!==world){stepSound(scene.name==='dungeon'?80:110,.018,scene.name==='dungeon');return;}
  const t=world.g[Math.floor(fy/T)*MW+Math.floor(fx/T)];
  if(t===BRIDGE){stepSound(140,.03);return;}
  const col=t===PATH||t===SAND||t===CAMP?'#c9a878':t===STONE?'#bdb6a6':t===FIELD?'#7a5434':null;
  if(col){for(let i=0;i<2;i++)parts.push({x:fx+rand(-3,3),y:fy-1,vx:rand(-8,8),vy:rand(-10,-3),life:.45,a:.45,col,sz:2});}
  else if(Math.random()<.35)parts.push({x:fx+rand(-3,3),y:fy-2,vx:rand(-6,6),vy:rand(-14,-6),life:.35,col:'#5d8a3a',g:1});}
function updateScout(m,dt){if(m.flash>0)m.flash-=dt;if(m.dead){m.dead+=dt;return;}
  if(m.kx||m.ky){moveE(m,m.kx*dt,m.ky*dt,4);m.kx*=Math.pow(.01,dt);m.ky*=Math.pow(.01,dt);if(Math.abs(m.kx)<3)m.kx=0;if(Math.abs(m.ky)<3)m.ky=0;}
  const d=dist(m.x,m.y,pl.x,pl.y);let tx,ty,sp;
  if(m.state==='home'){tx=48.6*T;ty=28*T;sp=40;if(dist(m.x,m.y,tx,ty)<8){m.dead=2;return;}}
  else if(d<64){tx=pl.x;ty=pl.y;sp=38;if(d<13)hurtPlayer(1,m.x,m.y);}
  else{tx=36*T;ty=27.6*T;sp=26;if(dist(m.x,m.y,tx,ty)<14){const n=Math.min(15,st.res.wood);st.res.wood-=n;updateHUD();toast(n?Trt`Izvidniki so ukradli ${n} lesa in zbežali!`:Tr('Izvidniki niso našli lesa in so zbežali.'),2600);sfx('hurt');for(const o of world.mobs)if(o.kind==='scout'&&!o.dead)o.state='home';return;}}
  const dx=tx-m.x,dy=ty-m.y,l=Math.hypot(dx,dy)||1;m.moving=true;m.anim+=dt;m.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0);
  if(moveE(m,dx/l*sp*dt,dy/l*sp*dt,4)){m.y+=(Math.sin(time*3+m.x)>0?1:-1)*sp*dt;}}
function update(dt){
  time+=dt;updateGarden(dt);ambient(dt);updateSupply(dt);tutUpdate();
  for(const q of pops)q.t+=dt;if(pops.length)pops=pops.filter(q=>q.t<q.d);
  // premik
  let mx=0,my=0;if(keys['arrowleft']||keys['a'])mx-=1;if(keys['arrowright']||keys['d'])mx+=1;if(keys['arrowup']||keys['w'])my-=1;if(keys['arrowdown']||keys['s'])my+=1;
  if(stick.id!==null&&Math.hypot(stick.dx,stick.dy)>.18){mx=stick.dx;my=stick.dy;}
  const ml=Math.hypot(mx,my);pl.moving=ml>.1;
  if(pl.moving){mx/=Math.max(1,ml);my/=Math.max(1,ml);const sp=78*(pl.swing>0?.55:1);moveE(pl,mx*sp*dt,my*sp*dt,4);pl.anim+=dt;if(pl.swing<=0){if(Math.abs(mx)>Math.abs(my))pl.dir=mx<0?2:3;else pl.dir=my<0?1:0;}}
  if(pl.kx||pl.ky){moveE(pl,pl.kx*dt,pl.ky*dt,4);pl.kx*=Math.pow(.002,dt);pl.ky*=Math.pow(.002,dt);if(Math.abs(pl.kx)<2)pl.kx=0;if(Math.abs(pl.ky)<2)pl.ky=0;}
  footsteps(dt);if(pl.swing>0)pl.swing-=dt;if(pl.inv>0)pl.inv-=dt;
  pl.enT+=dt;if(pl.en<5&&pl.enT>.55){pl.en++;pl.enT=0;updateEnergy();}
  // delci
  for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.g)p.vy+=140*dt;p.life-=dt;}parts=parts.filter(p=>p.life>0);if(parts.length>300)parts.splice(0,parts.length-300);
  for(const f of floats)f.t+=dt;floats=floats.filter(f=>f.t<1.6);
  if(scene===world)updateWorld(dt);else updateRoom(dt);
  // bližnji predmet
  near=null;let bd=1e9;for(const it of scene.inter){if(it.hidden&&it.hidden())continue;const d=dist(it.x,it.y,pl.x,pl.y-6);if(d<it.r&&d<bd){bd=d;near=it;}}
  const ab=$('#actBtn');const lab=near?shortLabel(near.label()):Tr('Udari');if(ab.textContent!==lab)ab.textContent=lab;
  qT+=dt;if(qT>.5){qT=0;checkQuest();const z=zoneAt();if(z!==zone){zone=z;showBanner(ZONES[z]);}}
  saveT+=dt;if(saveT>6){saveT=0;save();}}
const shortLabel=s=>s.length>16?s.split(':')[0].split(' (')[0].slice(0,16):s;
function updateWorld(dt){const sc=world;
  for(const t of sc.trees){if(t.shake>0)t.shake-=dt;
    if(t.fall>0){t.fall-=dt;if(!t.fallHit&&t.fall<.3){t.fallHit=1;jolt(2,.16);sfx('chop');const lx=t.x+t.fallDir*26;
      for(let i=0;i<16;i++)parts.push({x:lx+rand(-14,14),y:t.y-rand(0,8),vx:rand(-25,25),vy:rand(-45,-10),life:.9,col:i%3?'#3e7a3a':'#6a9a3a',g:1,sz:i%2?2:1});
      for(let i=0;i<6;i++)parts.push({x:lx+rand(-12,12),y:t.y,vx:rand(-20,20),vy:rand(-12,-4),life:.6,a:.6,col:'#b49a70',sz:2});}}if(t.stump){t.regrow-=dt;if(t.regrow<=0&&dist(t.x,t.y,pl.x,pl.y)>30){t.stump=0;t.hp=4;}}}
  for(const r of sc.rocks){if(r.shake>0)r.shake-=dt;if(r.gone){r.respawn-=dt;if(r.respawn<=0&&dist(r.x,r.y,pl.x,pl.y)>30){r.gone=0;r.hp=4;sc.solid[r.ty*MW+r.tx]=1;}}}
  // živali
  const night=nightK()>.62;if(night!==wasNight){wasNight=night;if(night){toast(Tr('Pada noč. Iz gozda prihajajo volkovi, divji prašiči so napadalnejši.'),2800);wolfT=rand(4,10);}
    else if(sc.mobs.some(m=>m.kind==='wolf'&&!m.dead))toast(Tr('Svita se. Volkovi se umikajo v goščavo.'),2400);}
  spawnT-=dt;if(spawnT<=0){spawnT=6;const deer=sc.mobs.filter(m=>m.kind==='deer'&&!m.dead).length,boar=sc.mobs.filter(m=>m.kind==='boar'&&!m.dead).length;
    if(deer<4)spawnAnimal('deer');if(boar<(night?5:3))spawnAnimal('boar');}
  // Volkovi: samo ponoči, v tropu po 2 do 3 v gozdu zahodno in južno od vasi.
  if(night){wolfT-=dt;if(wolfT<=0){wolfT=rand(25,40);const w=sc.mobs.filter(m=>m.kind==='wolf'&&!m.dead&&m.state!=='leave').length;if(w<2)spawnPack(3-w);}}
  if(night&&Math.random()<dt*.025){const w=sc.mobs.find(m=>m.kind==='wolf'&&!m.dead&&(m.state==='idle'||m.state==='walk'));if(w){w.state='howl';w.t=2.4;w.moving=false;howl(w);}}
  // Cesarski izvidniki: občasno pridejo skozi vrata tabora krast les.
  scoutT-=dt*(st.sup&&st.sup.low?1.6:1);if(scoutT<=0){scoutT=rand(150,210);if(st.q>=2&&!sc.mobs.some(m=>m.kind==='scout'&&!m.dead)){for(let i=0;i<2;i++){const m=mkMob('scout',48.4*T,(27.6+i*.9)*T);m.hp=m.max=3;m.state='raid';m.dir=2;sc.mobs.push(m);}
    toast(Tr('Cesarski izvidniki so se prikradli iz tabora! Odženi jih, preden ukradejo les.'),3200);sfx('bridge');}}
  for(const m of sc.mobs)updateAnimal(m,dt);
  sc.mobs=sc.mobs.filter(m=>!(m.dead&&m.dead>1.4)&&!m.gone);
  for(const n of sc.npcs)updateNPC(n,dt);
  // proizvodnja
  prodT+=dt;if(prodT>=9){prodT=0;for(const k in PLOTS){const p=PLOTS[k],lv=st.b[k];if(!lv||!p.prod)continue;const n=(p.prod==='gold'?5:4)*lv;addRes(p.prod,n,(p.x+p.w/2)*T,p.y*T-10);}}}
function regionOf(x,y){const tx=x/T,ty=y/T;if(tx<22&&ty<30)return 'w';if(tx<17&&ty>=30)return 'sw';if(ty>=41&&tx<49)return 's';return null;}
function spawnAnimal(kind){for(let k=0;k<20;k++){const reg=Math.random()<.65?[1,12,21,27]:[1,31,16,46];const tx=rand(reg[0],reg[2]),ty=rand(reg[1],reg[3]);const x=tx*T,y=ty*T;
    if(blocked(world,x,y,6)||dist(x,y,pl.x,pl.y)<140)continue;const m=mkMob(kind,x,y);m.home=reg;world.mobs.push(m);return;}}
// Trop volkov se pojavi skupaj na enem kraju v gozdu, daleč od igralca.
function spawnPack(n){for(let k=0;k<30;k++){const reg=[[1,12,21,27],[1,31,16,46],[18,41,46,47]][k%3];const x=rand(reg[0],reg[2])*T,y=rand(reg[1],reg[3])*T;
    if(blocked(world,x,y,6)||!regionOf(x,y)||dist(x,y,pl.x,pl.y)<200)continue;
    let put=0;for(let a=0;a<40&&put<n;a++){const wx=x+(put?rand(-28,28):0),wy=y+(put?rand(-20,20):0);if(blocked(world,wx,wy,6)||!regionOf(wx,wy))continue;const m=mkMob('wolf',wx,wy);m.home=reg;world.mobs.push(m);put++;}return;}}
// Tulež: dva drseča sinusna tona z rahlim tresljajem; tišji, če je volk daleč.
function howl(w){if(muted||!AC)return;const d=dist(w.x,w.y,pl.x,pl.y);if(d>520)return;const v=.05*(1-d/560),t=AC.currentTime;
  for(const[f,dl]of[[1,0],[1.5,.35]]){const o=AC.createOscillator(),g=AC.createGain(),lf=AC.createOscillator(),lg=AC.createGain();o.type='sine';lf.frequency.value=5.5;lg.gain.value=6;lf.connect(lg);lg.connect(o.frequency);
    const t0=t+dl;o.frequency.setValueAtTime(330*f,t0);o.frequency.linearRampToValueAtTime(560*f,t0+.5);o.frequency.linearRampToValueAtTime(520*f,t0+1.3);o.frequency.exponentialRampToValueAtTime(300*f,t0+2);
    g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(v/f,t0+.35);g.gain.setValueAtTime(v/f,t0+1.4);g.gain.exponentialRampToValueAtTime(.0001,t0+2);o.connect(g);g.connect(AC.destination);o.start(t0);lf.start(t0);o.stop(t0+2.05);lf.stop(t0+2.05);}}
// Volk: opazi te od daleč, se prikrade bliže, se pritaji (»!«), skoči in ugrizne, nato se umakne in poskusi znova.
// Ob zori zbeži v goščavo in izgine. Hitrejši je od prašiča, zato se mu je treba umakniti v stran.
function updateWolf(m,dt,d,nt){let sp=0;const toPl=()=>{const a=Math.atan2(pl.y-m.y,pl.x-m.x);m.vx=Math.cos(a);m.vy=Math.sin(a);};m.cd-=dt;
  if(m.state==='leave'){m.fade=(m.fade==null?1:m.fade)-dt*.35;sp=70;if(m.fade<=0)m.gone=1;}
  else if(!nt){m.state='leave';const a=Math.atan2(m.y-pl.y,m.x-pl.x);m.vx=Math.cos(a);m.vy=Math.sin(a);}
  else if(m.state==='howl'){if(m.t<=0){m.state='idle';m.t=rand(1,2);}if(d<120){m.state='stalk';}}
  else if(m.state==='crouch'){if(Math.abs(pl.x-m.x)>2)m.face=pl.x>m.x?1:-1;if(m.t<=0){m.state='lunge';m.t=.42;m.bit=0;toPl();sfx('growl');}}
  else if(m.state==='lunge'){sp=165;if(!m.bit&&d<14){m.bit=1;hurtPlayer(1,m.x,m.y);}if(m.t<=0){m.state='back';m.t=.8;m.cd=rand(1.4,2.4);const a=Math.atan2(m.y-pl.y,m.x-pl.x)+rand(-.6,.6);m.vx=Math.cos(a);m.vy=Math.sin(a);}}
  else if(m.state==='back'){sp=62;if(m.t<=0)m.state='stalk';}
  else if(m.state==='stalk'){if(d>230){m.state='idle';m.t=1;}else{toPl();const s=(m.x*7+m.y)%2<1?1:-1;if(d<70){const vx=m.vx;m.vx=m.vx*.35-m.vy*s;m.vy=m.vy*.35+vx*s;}sp=d<70?40:68;
      if(d<62&&m.cd<=0&&!scene.mobs.some(o=>o!==m&&o.kind==='wolf'&&(o.state==='crouch'||o.state==='lunge'))){m.state='crouch';m.t=.6;sp=0;}}}
  else if(d<140){m.state='stalk';floats.push({x:m.x,y:m.y-28,s:'!',t:0,col:'#ff6a4a'});}
  else if(m.state==='walk'){sp=24;if(m.t<=0){m.state='idle';m.t=rand(1,3);}}
  else if(m.t<=0){m.state='walk';m.t=rand(1.5,3);const a=Math.random()*TAU;m.vx=Math.cos(a);m.vy=Math.sin(a);}
  return sp;}
function updateAnimal(m,dt){if(m.kind==='scout')return updateScout(m,dt);if(m.flash>0)m.flash-=dt;const nt=nightK()>.62;
  if(m.dead){m.dead+=dt;if(m.dead>1.2&&!m.looted){m.looted=1;pop('ik_meso',m.x,m.y-6);if(m.kind==='deer'){addRes('meat',25,m.x,m.y-20);st.stats.deer++;toast(m.doe?Tr('Uplenil si srno! +25 mesa'):Tr('Uplenil si jelena! +25 mesa'),1800);}
    else if(m.kind==='wolf'){addRes('meat',15,m.x,m.y-16);setTimeout(()=>addRes('gold',6,m.x,m.y-30),250);st.stats.wolf=(st.stats.wolf||0)+1;toast(Tr('Premagal si volka! +15 mesa, +6 zlatnikov'),2000);}else{addRes('meat',12,m.x,m.y-16);st.stats.boar++;}}return;}
  if(m.kx||m.ky){moveE(m,m.kx*dt,m.ky*dt,6);m.kx*=Math.pow(.01,dt);m.ky*=Math.pow(.01,dt);if(Math.abs(m.kx)<3)m.kx=0;if(Math.abs(m.ky)<3)m.ky=0;}
  const d=dist(m.x,m.y,pl.x,pl.y);m.t-=dt;let sp=0;
  if(m.kind==='wolf')sp=updateWolf(m,dt,d,nt);
  else if(m.kind==='deer'){if(d<(nt?84:62)&&m.state!=='flee'){m.state='flee';m.t=2.2;}
    if(m.state==='flee'){const a=Math.atan2(m.y-pl.y,m.x-pl.x)+Math.sin(time*2+m.x)*.4;m.vx=Math.cos(a);m.vy=Math.sin(a);sp=82;if(m.t<=0)m.state='idle';}
    else if(m.state==='walk'){sp=20;if(m.t<=0){m.state='idle';m.t=rand(1.5,4);}}
    else{if(m.t<=0){m.state='walk';m.t=rand(1.5,3);const a=Math.random()*TAU;m.vx=Math.cos(a);m.vy=Math.sin(a);}}}
  else if(m.kind==='boar'){
    if(m.state==='charge'){sp=72;if(m.t<=0){m.state='rest';m.t=1.3;}if(d<12)hurtPlayer(1,m.x,m.y);}
    else if(m.state==='rest'){if(m.t<=0)m.state='idle';}
    else if(d<(nt?100:70)){m.state='charge';m.t=1.4;const a=Math.atan2(pl.y-m.y,pl.x-m.x);m.vx=Math.cos(a);m.vy=Math.sin(a);}
    else if(m.state==='walk'){sp=18;if(m.t<=0){m.state='idle';m.t=rand(1,3);}}
    else if(m.t<=0){m.state='walk';m.t=rand(1,2.5);const a=Math.random()*TAU;m.vx=Math.cos(a);m.vy=Math.sin(a);}}
  m.moving=sp>0;if(sp){m.anim+=dt;if(Math.abs(m.vx)>.15)m.face=m.vx>0?1:-1;const hit=moveE(m,m.vx*sp*dt,m.vy*sp*dt,6);
    const rg=regionOf(m.x,m.y);if(hit||!rg){if(!rg){m.x-=m.vx*sp*dt*2;m.y-=m.vy*sp*dt*2;}const a=Math.random()*TAU;m.vx=Math.cos(a);m.vy=Math.sin(a);if(m.state==='charge'){m.state='rest';m.t=1;}}}}
function updateNPC(n,dt){n.t-=dt;
  // Pot po točkah (nosač nese tovor čez most); ko pride na cilj, ostane tam.
  if(n.route&&n.route.length){if(n.tx==null){const[p0,p1]=n.route[0];n.tx=p0*T;n.ty=p1*T;}const dx=n.tx-n.x,dy=n.ty-n.y,l=Math.hypot(dx,dy);
    if(l<2){n.route.shift();n.tx=null;if(!n.route.length){n.hx=n.x;n.hy=n.y;n.moving=false;n.onArrive?.();}}else{n.x+=dx/l*34*dt;n.y+=dy/l*34*dt;n.moving=true;n.anim+=dt;n.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0);}return;}
  if(n.camp){if(n.t<=0){n.t=rand(1.5,4);if(Math.random()<.6){n.tx=rand(52,62.5)*T;n.ty=rand(16,46)*T;}else{n.tx=null;}}}
  else if(n.t<=0){n.t=rand(2,5);if(!n.still&&Math.random()<.55){n.tx=n.hx+rand(-30,30);n.ty=n.hy+rand(-20,20);}else n.tx=null;}
  if(dist(n.x,n.y,pl.x,pl.y)<26&&!n.camp){n.moving=false;const dx=pl.x-n.x,dy=pl.y-n.y;n.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0);return;}
  if(n.tx!=null){const dx=n.tx-n.x,dy=n.ty-n.y,l=Math.hypot(dx,dy);if(l<2){n.tx=null;n.moving=false;}else{const sp=24;const hit=moveE(n,dx/l*sp*dt,dy/l*sp*dt,4);n.moving=true;n.anim+=dt;n.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?2:3):(dy<0?1:0);if(hit)n.tx=null;}}else n.moving=false;}

/* ================= interakcije v svetu ================= */
function setupWorldInteractions(){const sc=world;sc.inter.length=0;
  sc.inter.push({id:'castleDoor',x:32*T,y:16*T+4,r:26,h:30,label:()=>Tr('Vstopi v grad (stražarnica)'),act:()=>roomAct('castleDoor')});
  sc.inter.push({id:'drawbridge',x:29.5*T,y:16*T+4,r:20,label:()=>Tr('★ Vitel: straži dvižni most'),act:()=>story.interact('drawbridge')});
  // Zgodba, poglavje I: prevzemna miza in tri odkritja pred vrati (oseb je v spawnNPCs).
  sc.inter.push({id:'supplies',x:27.9*T,y:21*T,r:24,label:()=>SUP_ON()?Tr('Prevzemna miza: zaloge za grad'):Tr('Prevzemna miza: zaloge'),act:()=>SUP_ON()?openSupply(true):story.interact('supplies')});
  sc.inter.push({id:'bridge',x:32.6*T,y:18.2*T,r:22,label:()=>Tr('? Most in jarek'),act:()=>story.interact('bridge')});
  sc.inter.push({id:'portal',x:33.4*T,y:15.7*T,r:20,label:()=>Tr('? Letnica nad portalom'),act:()=>story.interact('portal')});
  sc.inter.push({id:'rock',x:24.2*T,y:15.6*T,r:24,label:()=>Tr('? Skala in zid'),act:()=>story.interact('rock')});
  sc.inter.push({x:34.5*T,y:21*T,r:22,label:()=>Tr('Oglasna deska: kronika'),act:openJournal});
  // Vrt in vodnjak (zalivalka).
  sc.inter.push({x:29.5*T,y:26.6*T,r:20,label:()=>Trt`Vodnjak: napolni zalivalko (${st.water}/${WATER_MAX})`,act:()=>{if(st.water>=WATER_MAX){toast(Tr('Zalivalka je že polna.'));return;}st.water=WATER_MAX;sfx('splash');toast(Trt`Zalivalka je polna (${WATER_MAX}). Pojdi zalivat na vrt.`);save();}});
  for(let i=0;i<GARDEN_N;i++){const[x,y]=bedXY(i);sc.inter.push({x,y,r:9,label:()=>bedLabel(i),act:()=>bedAct(i)});}
  sc.inter.push({x:32*T,y:29*T,r:26,label:()=>Tr('Ogenj: okrepi se (5 mesa)'),act:()=>{if(pl.hp>=maxHp()){toast(Tr('Si pri polnih močeh.'));return;}if(st.res.meat<5){toast(Tr('Rabiš 5 mesa. Pojdi na lov.'));return;}pay({meat:5});pl.hp=maxHp();updateHUD();toast(Tr('Mojčina enolončnica ti je povrnila vse moči.'));}});
  sc.inter.push({x:7.5*T,y:(world.cb[7]+.6)*T,r:24,label:()=>Tr('Jama: drugi konec rova'),act:()=>story.caveDialog()});
  sc.inter.push({x:44*T,y:14.5*T,r:30,label:()=>Tr('Ponor Lokve'),act:()=>{addFact('janez');openModal(Trt`<div class="eyebrow">Ponor</div><h2>Lokva ponikne</h2><p>Reka Lokva teče skozi dolino in izgine v jamo pod Predjamskim gradom. Voda teče naprej skozi podzemlje in pride na dan drugje.</p><div class="fact">Jamski sistem pod gradom ima več nadstropij. Skozi enega od rovov so med obleganjem nosili hrano v grad.</div>`);}});
  sc.inter.push({x:49.3*T,y:28.2*T,r:26,label:()=>Tr('Vrata cesarskega tabora'),act:()=>{openModal(Trt`<div class="eyebrow">Cesarski tabor</div><h2>»Stoj!«</h2><p>Za plotom taborijo vojaki Gašperja Ravbarja. Čakajo, da v gradu zmanjka hrane.</p><p>Ne vedo, da Erazem dobiva zaloge po skrivnem rovu. Pokaži jim to: skozi okno viteške sobe v gradu jim pošlji košaro svežih češenj.</p><div class="btns"><button class="btn" id="goC">Razumem</button></div>`);$('#goC').onclick=closeModal;}});
  for(const k in PLOTS){const p=PLOTS[k];sc.inter.push({x:(p.x+p.w/2)*T,y:(p.y+p.h/2)*T,r:34,h:44,label:()=>st.b[k]?`${p.n} (${st.b[k]}. stopnja)`:Trt`Zgradi: ${p.n}`,act:()=>plotMenu(k)});}
  // Po prvem poglavju je oskrbnik pri vratih tisti, ki sprejema zaloge za grad.
  for(const n of sc.npcs)if(!n.camp)sc.inter.push({id:n.story?n.id:null,x:0,y:0,r:20,h:34,n,label:()=>n.id==='steward'&&SUP_ON()?Tr('Oskrbnik: zaloge za grad'):Tr('Govori: ')+n.name.split(',')[0],act:()=>n.id==='steward'&&SUP_ON()?openSupply(true):n.story?story.interact(n.id):talk(n)});
  for(const it of sc.inter)if(it.n){Object.defineProperty(it,'x',{get(){return it.n.x}});Object.defineProperty(it,'y',{get(){return it.n.y-6}});}}
// Osebe zgodbe pred grajskimi vrati (poglavje I) in njihov videz za portrete.
const STORY_LOOKS={
  guard:{shirt:'#7a2a24',tabard:'#e8e0c8',hat:'helm',pants:'#3a3326',hair:'#3a2414'},
  porter:{shirt:'#8a6a3a',hat:'cap',hatCol:'#6a4a2a',beard:1,hair:'#5a3a1a',apron:'#c9b48a'},
  steward:{shirt:'#3a4f6a',hat:'cap',hatCol:'#22304a',hair:'#6a5a4a',beard:1},
  watchman:{shirt:'#7a2a24',tabard:'#e8e0c8',hat:'helm',pants:'#3a3326',beard:1,hair:'#4a2c1a'},
  jailer:{shirt:'#3a3530',hat:'hood',hatCol:'#2a2420',beard:1,hair:'#5a4a3a',pants:'#2a2420'},
  chronicler:{shirt:'#5a4a3a',hat:'hood',hatCol:'#4a3a2a',beard:1,hair:'#9a9a9a'}};
const PORTER_HOME=[26,21.6],PORTER_ROUTE=[[30.6,20.4],[31.5,19.4],[31.5,17.6],[32,16.6],[34.2,16.8]];
let delivering=false;
function spawnNPCs(){world.npcs=NPCS.map(d=>Object.assign({},d,{x:d.x*T+8,y:d.y*T+8,hx:d.x*T+8,hy:d.y*T+8,dir:0,anim:0,t:rand(0,3),li:0}));
  for(let i=0;i<6;i++)world.npcs.push({name:Tr('Cesarski vojak'),camp:1,x:rand(52,62)*T,y:rand(16,45)*T,dir:0,anim:0,t:rand(0,2),look:{shirt:'#5a5a62',tabard:'#e8c030',hat:'helm',pants:'#3a3a40'},tool:'spear'});
  const S=st.story,pp=S.step>=3?PORTER_ROUTE[PORTER_ROUTE.length-1]:PORTER_HOME;
  const add=(id,name,tx,ty,tool)=>{const n={id,story:1,still:1,name,x:tx*T,y:ty*T,hx:tx*T,hy:ty*T,dir:0,anim:0,t:rand(0,2),look:STORY_LOOKS[id],tool};world.npcs.push(n);return n;};
  add('guard',Tr('Stražar'),30,19.7,'spear');world.porter=add('porter',Tr('Nosač'),pp[0],pp[1],null);add('steward',Tr('Oskrbnik'),35.4,16.9,'scroll');
  // prevzemna miza z zalogami; prostor okoli nje je brez dreves
  const here=t=>t.kind==='tree'&&t.tx>=25&&t.tx<=29&&t.ty>=19&&t.ty<=22;for(const t of world.trees)if(here(t))world.solid[t.ty*MW+t.tx]=0;
  world.trees=world.trees.filter(t=>!here(t));world.ents=world.ents.filter(e=>!here(e));
  world.ents.push({spr:sprSupplyTable(),x:27.9*T,y:20.6*T,ax:22,ay:24,nv:'miza'});world.solid[20*MW+27]=1;world.solid[20*MW+28]=1;}
function sprSupplyTable(){const[c,x]=mk(44,26);E(x,22,24,20,2,'rgba(0,0,0,.3)');R(x,2,12,40,5,'#7a4a24');R(x,2,12,40,1,'#a06a3a');R(x,5,17,3,8,'#4a2c18');R(x,36,17,3,8,'#4a2c18');
  for(const sx of[6,15]){E(x,sx+3,8,4,5,'#c4a365');R(x,sx+1,4,5,2,'#8f753f');}R(x,24,7,10,5,'#8a5a30');R(x,24,9,10,1,'#5b3a21');E(x,33,9,2,2,'#c99a5e');R(x,36,5,5,7,'#9a7a4a');R(x,36,7,5,1,'#5e6658');return c;}
function beginDelivery(){const n=world.porter;if(!n)return;delivering=true;n.still=1;n.tx=null;n.route=PORTER_ROUTE.map(p=>p.slice());n.onArrive=()=>{delivering=false;toast(Tr('Nosač je odložil tovor pri vratih. Govori z oskrbnikom.'),2600);};}
// Kamin: ogenj v ognjišču (brez trinožnika in kotla).
function drawHearthFire(c,x,y){drawFire(c,x,y,false);}
function updateRoom(dt){const sc=scene;for(const n of sc.npcs)updateNPC(n,dt);if(sc.hatch){const o=st.story.gq>=4;sc.hatch.spr=o?sc.hatchOpen:sc.hatchShut;sc.hatch.nv=o?'loputa_odp':'loputa';}}
// Storitve igre za zgodbo (zgodba.js).
function storyApi(){return{story:st.story,openModal,closeModal,toast:s=>toast(s,2800),sfx,save,refresh:()=>{checkQuest();updateHUD();},portrait:k=>personPortrait(STORY_LOOKS[k]||{},NPC_SHEET[k]),
  focus:()=>{},room:curRoom,enterRoom,addRes:(k,n)=>addRes(k,n,pl.x,pl.y-30),beginDelivery,delivering:()=>delivering};}
const meatPrice=()=>st.b.trznica?16:12;
function talk(n){let line=n.lines[n.li%n.lines.length];n.li++;
  // Janez: naročilo za tri glave zelja z vrta (zelje se šteje ob vsakem pobiranju).
  if(n.id==='janez'&&!st.flags.janez3&&n.li%2===1){const z=st.stats.zelje||0;if(z>=3){st.flags.janez3=1;addRes('gold',40,pl.x,pl.y-30);sfx('win');save();line=Tr('Tri glave zelja! Odnesel jih bom v grajsko shrambo. Tu je 40 zlatnikov, zaslužil si jih.');}
    else line=Trt`Grad rabi zelje za zimo. Pridelaj 3 glave zelja na vrtu (${z}/3), pa ti dobro plačam.`;}
  if(n.id==='gregor'&&n.li===1)line=Tr('Pozdravljen! Kadar ne veš, kaj naprej, me vprašaj za nasvet.');
  const meatBtn=n.id==='mojca'?Trt`<button class="btn" id="tMeat" ${st.res.meat>=10?'':'disabled'}>Prodaj 10 mesa za grad (+${meatPrice()} zl.)</button>`:n.id==='gregor'?Trt`<button class="btn" id="tAdv">Kaj naj zdaj?</button>`:'';if(FACTS[n.id])addFact(n.id);if(n.id==='gregor'&&n.li>=2)addFact('gregor2');if(n.id==='luka')addFact('luka');
  const pc=personPortrait(n.look,n.camp?'vojak':NPC_SHEET[n.id]);openModal(Trt`<div style="display:flex;gap:14px;align-items:flex-start"><img src="${pc}" alt="" style="width:72px;height:72px;image-rendering:pixelated;background:#c9ad74;border:3px solid var(--wood-d);flex:none"><div style="min-width:0"><div class="eyebrow">${n.name}</div><p style="font-size:17px">${line}</p></div></div><div class="btns" style="flex-wrap:wrap">${meatBtn}<button class="btn" id="tNext">Še kaj?</button><button class="btn alt" id="tClose">Hvala</button></div>`);
  $('#tNext').onclick=()=>{closeModal();talk(n);};$('#tClose').onclick=closeModal;
  if($('#tAdv'))$('#tAdv').onclick=()=>{$('#modalBody p').innerHTML=gregorAdvice();$('#tAdv').remove();sfx('page');};
  if($('#tMeat'))$('#tMeat').onclick=()=>{if(st.res.meat<10)return;pay({meat:10});addRes('gold',meatPrice(),pl.x,pl.y-30);save();closeModal();toast(Trt`Mojca je nasolila meso in ga poslala po rovu v grad. +${meatPrice()} zlatnikov`,2600);};}
function personPortrait(look,key){const img=key&&LK[key];
  if(imgOk(img)){const fw=img.naturalWidth/3,s=fw*.92;const[c,x]=mk(144,144);x.fillStyle='#c9ad74';x.fillRect(0,0,144,144);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
    x.drawImage(img,(fw-s)/2,2,s,s,0,0,144,144);return c.toDataURL();}
  const[c,x]=mk(24,24);R(x,0,0,24,24,'#c9ad74');drawPerson(x,12,30,Object.assign({dir:0,noShadow:1},look));return c.toDataURL();}
function addFact(id){if(!st.facts.includes(id)){st.facts.push(id);save();}}

function costHTML(cost){return '<div class="cost">'+Object.keys(cost).map(k=>`<span class="${st.res[k]<cost[k]?'no':''}">${ico(k)}${cost[k]}</span>`).join('')+'</div>';}
function scaleCost(c,m){const o={};for(const k in c)o[k]=Math.round(c[k]*m);return o;}
function plotMenu(k){const p=PLOTS[k],lv=st.b[k];const nvb=imgOk(NV[k]),spr=nvb?NV_SRC[k]:(BSPR[k]||(BSPR[k]=BUILD_SPR[k]())).toDataURL();
  let h=`<img class="bimg" src="${spr}" alt=""${nvb?' style="image-rendering:auto;object-fit:contain"':''}><div class="eyebrow">${lv?lv+Tr('. stopnja od 3'):Tr('Gradbišče')}</div><h2>${p.n}</h2><p>${p.d}</p>`;
  if(p.prod)h+=`<p>${lv?Tr('Daje'):Tr('Bo dajala')} ${ico(p.prod)} <b>${(p.prod==='gold'?5:4)*Math.max(1,lv)}</b> ${RES_NAMES[p.prod]} vsakih 9 sekund${lv&&lv<3?Trt`, na naslednji stopnji ${(p.prod==='gold'?5:4)*(lv+1)}`:''}.</p>`;
  let cost=null;if(lv<3){cost=scaleCost(p.cost,LVL_MULT[lv]);h+=`<h3>${lv?Tr('Nadgradnja'):Tr('Gradnja')}</h3>`+costHTML(cost);}else h+=Tr('<p><b>Najvišja stopnja.</b></p>');
  if(k==='kovacnica'&&lv){const sc_=swordCost(),ac=armorCost();h+=Trt`<h3>Meč (${st.sword}/3)</h3>`+(sc_?costHTML(sc_)+Trt`<button class="btn" id="bSword" ${canPay(sc_)?'':'disabled'}>Skuj boljši meč</button>`:Tr('<p>Meč je najboljši v deželi.</p>'));
    h+=Trt`<h3>Oklep (+${st.armor} srca)</h3>`+(ac?costHTML(ac)+Trt`<button class="btn" id="bArmor" ${canPay(ac)?'':'disabled'}>Ojačaj oklep (+1 srce)</button>`:Tr('<p>Oklep je dokončan.</p>'));}
  h+=Trt`<div class="btns" style="clear:both">${cost?`<button class="btn" id="bBuild" ${canPay(cost)?'':'disabled'}>${lv?Tr('Nadgradi'):Tr('Zgradi')}</button>`:''}<button class="btn alt" id="bClose">Zapri</button></div>`;
  openModal(h);$('#bClose').onclick=closeModal;
  if($('#bBuild'))$('#bBuild').onclick=()=>{if(!canPay(cost))return;pay(cost);st.b[k]++;if(st.b[k]===1){placeBuilding(world,k);p.ent.bt=time;}sfx('build');for(let i=0;i<24;i++)parts.push({x:(p.x+p.w/2)*T+rand(-24,24),y:(p.y+p.h)*T-rand(0,30),vx:rand(-20,20),vy:rand(-40,-5),life:.9,col:'#e8dcc0',g:1});closeModal();toast(Trt`${p.n}: ${st.b[k]}. stopnja zgrajena!`);save();
    // Ko je stavba gotova (po prizoru gradnje), poči slavje: barvni trakovi, fanfara in vaščani pritečejo pogledat.
    const bx=(p.x+p.w/2)*T,by=(p.y+p.h)*T;setTimeout(()=>{jolt(2,.3);sfx('win');setTimeout(()=>sfx('coin'),180);setTimeout(()=>sfx('coin'),320);
      const C=['#e84a3a','#f3c94b','#4a9ad8','#6ac46a','#f2ead8'];for(let i=0;i<46;i++)parts.push({x:bx+rand(-20,20),y:by-rand(20,50),vx:rand(-70,70),vy:rand(-110,-40),life:1.6,a:.5,col:C[i%5],g:1,sz:2});
      let n=0;for(const v of world.npcs){if(v.camp||v.story||n>=4||dist(v.x,v.y,bx,by)>260)continue;v.tx=bx+rand(-26,26);v.ty=by+rand(10,22);v.t=7;n++;floats.push({x:v.x,y:v.y-30,s:[Tr('Bravo!'),Tr('Lepo!'),Tr('Hura!'),Tr('Krasno!')][n%4],t:0});}},st.b[k]===1?3000:200);};
  if($('#bSword'))$('#bSword').onclick=()=>{const c=swordCost();if(!canPay(c))return;pay(c);st.sword++;sfx('build');save();plotMenu(k);toast(Tr('Novi meč seka močneje.'));};
  if($('#bArmor'))$('#bArmor').onclick=()=>{const c=armorCost();if(!canPay(c))return;pay(c);st.armor++;pl.hp=maxHp();updateHUD();sfx('build');save();plotMenu(k);toast(Tr('Oklep je trdnejši: +1 srce.'));};}
const swordCost=()=>st.sword>=3?null:{gold:50*st.sword,stone:30*st.sword};
const armorCost=()=>st.armor>=3?null:{gold:60*(st.armor+1),stone:40*(st.armor+1),wood:20*(st.armor+1)};

function fadeFlash(){const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;background:#000;z-index:15;pointer-events:none;transition:opacity .5s';document.body.appendChild(d);requestAnimationFrame(()=>requestAnimationFrame(()=>{d.style.opacity='0';setTimeout(()=>d.remove(),600);}));}

/* ================= cone in pasica ================= */
const ZONES={gozd:'LOV V GOZDU',vas:Tr('ZGRADI VAS'),grad:Tr('PREDJAMSKI GRAD'),kamnolom:'KAMNOLOM',tabor:Tr('CESARSKO OBLEGANJE'),guardroom:Tr('STRAŽARNICA'),dungeon:Tr('MUČILNICA'),hall:Tr('VITEŠKA SOBA')};
function zoneAt(){if(scene!==world)return scene.name;const tx=pl.x/T,ty=pl.y/T;if(ty<17.2&&tx>=22&&tx<=42)return 'grad';if((tx<22&&ty<30)||tx<18)return 'gozd';if(tx>=43&&ty<21)return 'kamnolom';if(tx>=46&&ty>=21)return 'tabor';return 'vas';}
let bannerT=null;function showBanner(s){const b=$('#banner');$('#bannerText').textContent=s;b.classList.add('show');clearTimeout(bannerT);bannerT=setTimeout(()=>b.classList.remove('show'),2300);}

/* ================= HUD ================= */
function buildHUD(){$('#res').innerHTML=['gold','meat','stone','wood'].map(k=>`<div class="pill" data-k="${k}" title="${RES_NAMES[k]}">${ico(k)}<span id="r-${k}">0</span></div>`).join('');
  hudPortrait();if(!imgOk(LK.igralec))LK.igralec.addEventListener('load',hudPortrait);}
function hudPortrait(){const cv=$('#portrait');
  if(imgOk(LK.igralec)){const p=new Image();p.onload=()=>{cv.width=cv.height=96;const g=cv.getContext('2d');g.drawImage(p,0,0,96,96);};p.src=personPortrait({},'igralec');return;}
  const pc=cv.getContext('2d');pc.imageSmoothingEnabled=false;const[c,x]=mk(16,24);drawPerson(x,8,28,{dir:0,shirt:'#a02a28',hair:'#3a2212',cape:'#2f4a2a',noShadow:1});pc.fillStyle='#7a4a2a';pc.fillRect(0,0,16,16);pc.drawImage(c,0,0,16,16,0,0,16,16);}
let lastHearts='';function updateHUD(){for(const k of['gold','meat','stone','wood']){const el=$('#r-'+k);if(el)el.textContent=fmt(st.res[k]);}
  const hs=pl.hp+'/'+maxHp();if(hs!==lastHearts){lastHearts=hs;let h='';for(let i=0;i<maxHp();i++)h+=`<img src="${i<pl.hp?ICONURL.heart:ICONURL.heartE}" alt="">`;$('#hearts').innerHTML=h;$('#hearts').setAttribute('aria-label',Trt`Srca ${pl.hp} od ${maxHp()}`);}
  updateEnergy();}
let lastEn=-1;function updateEnergy(){if(pl.en===lastEn)return;lastEn=pl.en;let h='';for(let i=0;i<5;i++)h+=`<i class="${i<pl.en?'':'off'}"></i>`;$('#energy').innerHTML=h;}
let toastT=null;function toast(s,ms=2000){const t=$('#toast');t.textContent=s;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),ms);}

/* ================= naloge ================= */
const QUESTS=[
  {t:Tr('Nasekaj les'),d:Tr('Stopi k drevesu in ga udari (preslednica, E ali gumb). Les rabiš za gradnjo.'),goal:20,p:()=>st.stats.wood},
  {t:Tr('Zgradi žago'),d:Tr('Gradbišče za žago je severozahodno od ognja. Žaga potem sama reže les.'),goal:1,p:()=>st.b.zaga},
  {t:Tr('Ulovi jelena'),d:Tr('Jeleni živijo v gozdu zahodno, čez brv na Lokvi. Ko te opazijo, zbežijo.'),goal:1,p:()=>st.stats.deer},
  {t:Tr('Nakoplji kamen'),d:Tr('Skale so v kamnolomu pod steno, severovzhodno od vasi.'),goal:20,p:()=>st.stats.stone},
  {t:Tr('Zgradi kamnolom'),d:Tr('Gradbišče je severno od polj.'),goal:1,p:()=>st.b.kamnolom},
  {t:Tr('Vrtnar'),d:Tr('Na vrtu za ograjo sredi vasi poberi 5 pridelkov: prekopaj gredo, posadi seme in ga zalivaj z vodo iz vodnjaka.'),goal:5,p:()=>st.stats.veg||0},
  {t:Tr('Trdna vas'),d:Tr('Zgradi lovsko kočo, kovačnico in tržnico.'),goal:3,p:()=>(st.b.lovska?1:0)+(st.b.kovacnica?1:0)+(st.b.trznica?1:0)},
];
// Izzivi po koncu nalog vasi: vrstijo se v nedogled, vsak krog so malo težji.
const CHALL=[{t:Tr('Nasekaj les'),k:'wood',g:40},{t:Tr('Ulovi jelena'),k:'deer',g:2},{t:Tr('Poberi pridelke z vrta'),k:'veg',g:4},{t:Tr('Nakoplji kamen'),k:'stone',g:40},{t:Tr('Odženi cesarske izvidnike'),k:'scouts',g:2},{t:Tr('Ulovi divjega prašiča'),k:'boar',g:2},{t:Tr('Premagaj volka (ponoči)'),k:'wolf',g:1}];
const chOf=()=>{const c=CHALL[st.ch.i%CHALL.length],r=Math.floor(st.ch.i/CHALL.length);return{t:c.t,goal:Math.round(c.g*(1+r*.5)),p:()=>(st.stats[c.k]||0)-st.ch.b,k:c.k,rw:40+r*20};};
function checkChallenge(){if(st.q<QUESTS.length)return;if(!st.ch){const c=CHALL[0];st.ch={i:0,b:st.stats[c.k]||0};}
  const c=chOf();if(c.p()>=c.goal){addRes('gold',c.rw,pl.x,pl.y-30);sfx('win');toast(Trt`Izziv opravljen: ${c.t}! +${c.rw} zlatnikov`,2600);st.ch.i++;const n=CHALL[st.ch.i%CHALL.length];st.ch.b=st.stats[n.k]||0;save();}}
/* ================= oskrba gradu ================= */
// Grad zdrži, dokler ga vas oskrbuje po skrivnem rovu. Trije merilci zalog (hrana, drva, obzidje) počasi padajo.
// Oskrbnik pri vratih daje naročila: meso, les, kamen in pridelek z vrta. Za vsako izpolnjeno naročilo pride
// Erazmovo pismo, nagrada in nova grajska zastava ob poti. Odpre se po prvem poglavju zgodbe (prva dostava).
const SUP_ON=()=>st.story.step>=4;
const SUP_M=[{k:'food',n:Tr('Hrana'),ic:'ik_meso',col:'#e07a3a'},{k:'wood',n:Tr('Drva'),ic:'ik_les',col:'#c08a4a'},{k:'wall',n:Tr('Obzidje'),ic:'ik_kamen',col:'#b4b4a8'}];
const SUP_RES={meat:{n:Tr('Meso'),m:'food',w:30,ic:'ik_meso'},wood:{n:Tr('Les'),m:'wood',w:40,ic:'ik_les'},stone:{n:Tr('Kamen'),m:'wall',w:40,ic:'ik_kamen'}};
const LETTERS=[
  [Tr('Meso je prišlo še toplo'),Tr('Prijatelj, tvoje meso je prišlo po rovu še toplo. Stražarji so se prvič po tednih nasmejali. Ravbar misli, da stradamo. Naj kar misli.')],
  [Tr('Mrzle noči v skali'),Tr('Noči v skali so mrzle, iz jame vleče vlaga. Drva iz vasi grejejo stražarnico in kamin v viteški sobi. Brez vas bi zmrznili, preden bi nas premagal cesar.')],
  [Tr('Kamen iz kamnoloma'),Tr('Kamen iz tvojega kamnoloma smo vzidali v razpoko nad vrati. Zjutraj so cesarski topovi streljali zaman, krogle so le odskočile od skale.')],
  [Tr('Košara češenj'),Tr('Danes sem oblegovalcem čez obzidje vrgel košaro svežih češenj. Pravijo, da je Gašper Ravbar besnel. Kako more imeti sveže sadje, če je zaprt že pol leta?')],
  [Tr('Dokler živi vas'),Tr('Moji ljudje sprašujejo, kako dolgo še. Odgovarjam jim: dokler pod gradom živi vas, bo živ tudi grad.')],
  [Tr('Pečeni vol'),Tr('Ukazal sem, naj Ravbarju pošljemo pečenega vola. Naj vidi, da nam ničesar ne manjka. Ti in tvoji vaščani pa veste, kdo ga je v resnici redil.')],
  [Tr('Kronist piše'),Tr('Kronist zapisuje vse, kar se zgodi. Pravi, da bodo čez petsto let ljudje brali o tvoji vasi in o rovu v skali.')],
  [Tr('Nezvest služabnik'),Tr('Nekdo med služabniki se mi ne zdi zvest. Pazi, komu zaupaš skrivnost rova. Če kdo sprašuje o poteh pod hribom, ne odgovarjaj.')]];
const FLAG_POS=[[29.3,16.55],[34.7,16.55],[27.6,16.4],[36.4,16.4],[25.9,16.25],[38.1,16.25]];
function newOrder(L){const l=Math.min(L,10);return{meat:15+5*l,wood:20+8*l,stone:10+6*l,crop:(L*3+(L>>1))%CROPS.length,cropN:2+Math.floor(l/2),got:{meat:0,wood:0,stone:0,crop:0}};}
function supInit(){if(!st.sup||typeof st.sup!=='object')st.sup={food:70,wood:70,wall:70,lvl:0,order:null,low:0,letters:0};if(!st.sup.order)st.sup.order=newOrder(st.sup.lvl);}
const supMin=()=>st.sup?Math.min(st.sup.food,st.sup.wood,st.sup.wall):100;
const supDone=o=>o.got.meat>=o.meat&&o.got.wood>=o.wood&&o.got.stone>=o.stone&&o.got.crop>=o.cropN;
function updateSupply(dt){if(!SUP_ON())return;supInit();const s=st.sup,n=nightK()>.62;
  s.food=Math.max(0,s.food-dt*.05);s.wood=Math.max(0,s.wood-dt*(n?.06:.03));s.wall=Math.max(0,s.wall-dt*.02);
  const m=supMin();if(m<30&&!s.low){s.low=1;toast(Tr('Pismo iz gradu: zaloge pojemajo. Oskrbnik te čaka pri grajskih vratih.'),3200);sfx('bell');}else if(m>40)s.low=0;
  supHUD();}
function supAdd(meter,v){const s=st.sup;s[meter]=Math.min(100,s[meter]+v);}
function supGive(k){const s=st.sup,o=s.order,d=Math.min(st.res[k],o[k]-o.got[k]);if(d<=0)return;st.res[k]-=d;o.got[k]+=d;supAdd(SUP_RES[k].m,d/o[k]*SUP_RES[k].w);
  updateHUD();sfx('build');toast(Trt`${SUP_RES[k].n} (${d}) je na poti v grad.`);supCheck();save();}
// Pobran pridelek, ki ga naročilo potrebuje, gre naravnost v grajsko shrambo (namesto da bi ga prodal).
function supTakeCrop(c,x,y){if(!SUP_ON())return false;supInit();const o=st.sup.order;if(c!==o.crop||o.got.crop>=o.cropN)return false;
  o.got.crop++;supAdd('food',15);toast(Trt`${CROPS[c].n} gre v grajsko shrambo (${o.got.crop}/${o.cropN}).`);supCheck();return true;}
function supCheck(){const s=st.sup,o=s.order;if(!supDone(o))return;const rw=40+15*s.lvl;s.lvl++;for(const m of SUP_M)supAdd(m.k,10);addRes('gold',rw,pl.x,pl.y-30);
  const li=s.letters++;s.order=newOrder(s.lvl);placeFlags();save();jolt(2,.3);sfx('win');
  const L=LETTERS[li]||[Tr('Zaloge so prispele'),Tr('Hvala, prijatelj. Zaloge so prispele in grad zdrži še en teden. Ravbar se jezi, mi pa jemo.')];
  setTimeout(()=>openModal(Trt`<div class="eyebrow">Naročilo izpolnjeno · +${rw} zlatnikov</div><h2>Pismo iz gradu: ${L[0]}</h2><div class="fact" style="font-style:italic">»${L[1]}«<br><span style="display:block;text-align:right;font-style:normal;margin-top:6px">— Erazem Predjamski</span></div><p>Ob poti h gradu je zaplapolala nova zastava. Oskrbnik ima že novo naročilo.</p><p style="font-size:12px;opacity:.75">Pisma so izmišljena, navdihnila jih je legenda o obleganju Predjame.</p><div class="btns"><button class="btn" id="letOk">Nadaljuj</button></div>`),400);
  setTimeout(()=>{const b=$('#letOk');if(b)b.onclick=closeModal;},450);}
function placeFlags(){if(!world)return;world.ents=world.ents.filter(e=>!e.supFlag);const n=Math.min(FLAG_POS.length,(st.sup&&st.sup.lvl)||0);
  for(let i=0;i<n;i++)world.ents.push({supFlag:1,x:FLAG_POS[i][0]*T,y:FLAG_POS[i][1]*T,i});}
// Grajska zastava (rdeča-bela-rdeča) na drogu, ki plapola v vetru.
function drawFlag(e,sx,sy){E(B,sx+1,sy,5,2,'rgba(0,0,0,.3)');R(B,sx-1,sy-2,4,3,'#5e5446');R(B,sx,sy-44,2,43,'#4a2c18');R(B,sx+1,sy-44,1,43,'#6b4426');E(B,sx+1,sy-46,2,2,'#e0b84a');
  const C=['#c43e2c','#f2ead8','#c43e2c'];for(let i=0;i<20;i++){const w=Math.round(Math.sin(time*4.5-i*.45+e.i)*2.2*(i/19));for(let j=0;j<3;j++)R(B,sx+2+i,sy-43+j*5+w,1,5,C[j]);R(B,sx+2+i,sy-28+w,1,1,'#7a1e14');}}
function supBar(m,v){return`<div style="display:flex;align-items:center;gap:8px;margin:4px 0">${nvIco(m.ic,22)}<b style="width:72px">${m.n}</b><div style="flex:1;height:12px;background:#b99a62;border:2px solid var(--wood-d)"><i style="display:block;height:100%;width:${v}%;background:${v<30?'#c43e2c':m.col}"></i></div><span style="width:34px;text-align:right">${Math.round(v)}</span></div>`;}
function openSupply(atDesk){if(!SUP_ON()){toast(Tr('Grajska shramba se odpre po prvi dostavi (I. poglavje zgodbe).'));return;}supInit();const s=st.sup,o=s.order,c=CROPS[o.crop];
  const row=(k)=>{const need=o[k],got=o.got[k],ok=got>=need,d=Math.min(st.res[k],need-got);return`<div style="display:flex;align-items:center;gap:8px;margin:5px 0">${nvIco(SUP_RES[k].ic,22)}<span style="flex:1">${SUP_RES[k].n}: <b>${got}/${need}</b>${ok?' ✓':''}</span>${ok?'':atDesk?Trt`<button class="btn" data-give="${k}" ${d>0?'':'disabled'}>Oddaj ${d}</button>`:''}</div>`;};
  openModal(Trt`<div class="eyebrow">Grajska shramba · ${s.lvl} izpolnjenih naročil</div><h2>Oskrba gradu</h2><p>Grad zdrži, dokler ga vas oskrbuje po skrivnem rovu. Zaloge počasi pojemajo, ponoči hitreje gorijo drva. Če so prenizke, so cesarski izvidniki drznejši.</p>
    ${SUP_M.map(m=>supBar(m,s[m.k])).join('')}<h3>Naročilo oskrbnika</h3>${row('meat')}${row('wood')}${row('stone')}
    <div style="display:flex;align-items:center;gap:8px;margin:5px 0">${nvIco(c.ic,22)}<span style="flex:1">${c.n} z vrta: <b>${o.got.crop}/${o.cropN}</b>${o.got.crop>=o.cropN?' ✓':Tr(' <small>(ko ga pobereš, gre sam v shrambo)</small>')}</span></div>
    <p><b>Nagrada:</b> ${40+15*s.lvl} zlatnikov, Erazmovo pismo in nova zastava ob poti h gradu.</p>${atDesk?'':Tr('<p><small>Zaloge oddaš pri oskrbniku ob grajskih vratih ali pri prevzemni mizi.</small></p>')}
    <div class="btns">${s.letters?Tr('<button class="btn alt" id="supLet">Erazmova pisma</button>'):''}<button class="btn alt" id="supX">Zapri</button></div>`);
  document.querySelectorAll('#modal [data-give]').forEach(b=>b.onclick=()=>{supGive(b.dataset.give);if(!$('#letOk'))openSupply(true);});
  $('#supX').onclick=closeModal;if($('#supLet'))$('#supLet').onclick=openLetters;}
function lettersHTML(){const n=st.sup?st.sup.letters:0;if(!n)return'';let h=Trt`<h3>Erazmova pisma (${n})</h3>`;for(let i=0;i<Math.min(n,LETTERS.length);i++)h+=`<div class="fact"><b>${LETTERS[i][0]}</b><br><i>»${LETTERS[i][1]}«</i></div>`;return h;}
function openLetters(){openModal(Trt`<div class="eyebrow">Pisma iz gradu</div><h2>Erazmova pisma</h2>${lettersHTML()}<p style="font-size:12px;opacity:.75">Pisma so izmišljena, navdihnila jih je legenda o obleganju Predjame.</p>`);}
let lastSupHTML='';function supHUD(){const el=$('#sup');if(!el)return;if(!SUP_ON()||!st.sup){if(!el.hidden)el.hidden=true;return;}el.hidden=false;
  const h=SUP_M.map(m=>{const v=st.sup[m.k];return`<span title="${m.n}: ${Math.round(v)}">${nvIco(m.ic,16)}<i><b style="width:${Math.round(v)}%;background:${v<30?'#e04a30':m.col}"></b></i></span>`;}).join('');if(h!==lastSupHTML){lastSupHTML=h;el.innerHTML=h;}}
let lastQuestHTML='',qMinT=null;
function checkQuest(){checkChallenge();while(st.q<QUESTS.length&&QUESTS[st.q].p()>=QUESTS[st.q].goal){const q=QUESTS[st.q];const rw=25+st.q*10;st.q++;addRes('gold',rw,pl.x,pl.y-30);sfx('win');toast(Trt`Naloga opravljena: ${q.t}! +${rw} zlatnikov`,2600);save();if(st.q===QUESTS.length&&!st.flags.end){st.flags.end=1;setTimeout(epilogue,1200);}}
  // Kartica: zgodba gradu je glavna naloga, naloga vasi je v spodnji vrstici.
  const el=$('#quest');const sq=story&&story.quest(),vq=st.q<QUESTS.length?QUESTS[st.q]:null;
  const cq=!vq&&st.ch?chOf():null;
  let gline='';if(SUP_ON()&&st.sup){const o=st.sup.order,n=(o.got.meat>=o.meat)+(o.got.wood>=o.wood)+(o.got.stone>=o.stone)+(o.got.crop>=o.cropN);gline=Trt`<em class="qv">Grad: naročilo ${n}/4${supMin()<30?Tr(' · zaloge pojemajo!'):''}</em>`;}
  const vline=vq?Trt`<em class="qv">Vas: ${vq.t}${vq.goal>1?` ${Math.min(vq.goal,vq.p())}/${vq.goal}`:''}</em>`:cq?Trt`<em class="qv">Izziv: ${cq.t} ${Math.min(cq.goal,cq.p())}/${cq.goal}</em>`:'';
  let h;if(sq)h=Trt`<small>Zgodba · ${sq.chapter}</small><b>${sq.t}</b><span>${sq.d}</span><div class="qbar"><i style="width:${sq.done/sq.total*100}%"></i></div>`+vline;
  else if(cq){const v=Math.min(cq.goal,cq.p());h=Trt`<small>Izziv ${st.ch.i+1} · nagrada ${cq.rw} zl.</small><b>${cq.t} ${v}/${cq.goal}</b><span>Vse naloge vasi so opravljene. Izzivi se vrstijo naprej in so vsak krog malo težji.</span><div class="qbar"><i style="width:${v/cq.goal*100}%"></i></div>`;}
  else if(st.q>=QUESTS.length)h=Trt`<small>Vse naloge</small><b>Predjama stoji!</b><span>Gradi naprej, lovi in izboljšuj opremo.</span>`;
  else{const q=QUESTS[st.q];const v=Math.min(q.goal,q.p());h=Trt`<small>Naloga ${st.q+1}/${QUESTS.length}</small><b>${q.t}${q.goal>1?` ${v}/${q.goal}`:''}</b><span>${q.d}</span><div class="qbar"><i style="width:${v/q.goal*100}%"></i></div>`;}
  h+=gline;if(h!==lastQuestHTML){const first=!lastQuestHTML;lastQuestHTML=h;el.innerHTML=h;
    // Na telefonu se kartica po nekaj sekundah sama skrči (dotik jo spet odpre).
    if(Math.min(innerWidth,innerHeight)<560){const big=first||h.replace(/\d+/g,'')!==el.dataset.k;el.dataset.k=h.replace(/\d+/g,'');if(big){el.classList.remove('min');clearTimeout(qMinT);qMinT=setTimeout(()=>el.classList.add('min'),5000);}}}}
function epilogue(){addFact('konec');addFact('lipa');openModal(Trt`<div class="eyebrow">Konec legende</div><h2>Erazem in Predjama</h2><p>Grad je zdržal več kot leto dni. Oblegovalci niso vedeli, od kod Erazmu sveže češnje in meso.</p><div class="fact">${FACTS.konec}</div><div class="fact">${FACTS.lipa}</div><p>Tvoja vas še stoji. Igraj naprej: nadgradi stavbe, izboljšaj meč in popravi rekorde.</p><div class="btns"><button class="btn" id="epOk">Igraj naprej</button></div>`);$('#epOk').onclick=closeModal;}

/* ================= modal ================= */
let onCloseModal=null;
function openModal(html,o={}){const L_=$('#modalLayer');if(onCloseModal){const f=onCloseModal;onCloseModal=null;f();}$('#modalBody').innerHTML=html;$('#modal').classList.toggle('wide',!!o.wide);L_.hidden=false;paused=true;for(const k in keys)keys[k]=false;onCloseModal=o.onClose||null;$('#modal').scrollTop=0;setTimeout(()=>{const b=$(Tr('#modalBody button'));(b||$('#mx')).focus({preventScroll:true});},30);}
function closeModal(){if(onCloseModal){const f=onCloseModal;onCloseModal=null;f();}$('#modalLayer').hidden=true;$('#modalBody').innerHTML='';paused=false;cv.focus({preventScroll:true});updateHUD();}
$('#mx').onclick=closeModal;$('#modalLayer').addEventListener('pointerdown',e=>{if(e.target.id==='modalLayer')closeModal();});

function openJournal(){st.flags.tutK=1;const facts=st.facts.map(f=>FACTS[f]).filter(Boolean);
  openModal(Trt`<div class="eyebrow">Kronika</div><h2>Erazmova kronika</h2>${story.journalHTML()}${lettersHTML()}<h3>Naloge vasi</h3><ol class="journal">${QUESTS.map((q,i)=>`<li class="${i<st.q?'ok':i===st.q?'cur':''}">${i<st.q?'✓ ':''}${q.t}</li>`).join('')}</ol>
  <h3>Zapisi (${facts.length}/${Object.keys(FACTS).length})</h3>${facts.length?facts.map(f=>`<div class="fact">${f}</div>`).join(''):Tr('<p>Govori z vaščani in razišči svet, da odkriješ zgodbe.</p>')}
  <h3>Vas</h3><p>${Object.keys(PLOTS).map(k=>`${PLOTS[k].n}: ${st.b[k]?st.b[k]+'. stopnja':Tr('ni zgrajena')}`).join(' · ')}</p><p>Meč: ${st.sword}/3 · Oklep: +${st.armor} · Uplenjeni jeleni: ${st.stats.deer} · Divji prašiči: ${st.stats.boar} · Volkovi: ${st.stats.wolf||0}</p>
  <div class="btns"><button class="btn alt" id="jReset">Začni znova</button></div>`,{wide:1});
  story.wireJournal();
  $('#jReset').onclick=()=>{$('#jReset').outerHTML=Tr('<span>Res izbrišem napredek? </span><button class="btn" id="jYes">Da, začni znova</button>');$('#jYes').onclick=()=>{try{localStorage.removeItem(SKEY);}catch(e){}st=clone(S0);location.reload();};};}
// Izbira jezika: besedila se preberejo ob nalaganju, zato po menjavi stran znova naložimo (napredek ostane).
function langRow(){return '<div class="langRow" role="group" aria-label="Jezik / Language">'+[['sl','Slovenščina'],['en','English']].map(([l,n])=>`<button class="langBtn${LANG===l?' on':''}" data-lang="${l}" aria-pressed="${LANG===l}">${n}</button>`).join('')+'</div>';}
function bindLang(root){for(const b of root.querySelectorAll('.langBtn'))b.onclick=()=>{if(b.dataset.lang===LANG)return;save();setLang(b.dataset.lang);};}
function openHelp(){openModal(Trt`<div class="eyebrow">Kako se igra</div><h2>Pomoč</h2>
  <p><span class="kbd">WASD</span> ali puščice: hoja. <span class="kbd">Preslednica</span> ali <span class="kbd">E</span>: udarec ali dejanje ob osebi, stavbi, vratih. <span class="kbd">K</span>: kronika. <span class="kbd">M</span>: zemljevid. <span class="kbd">Z</span> ali gumb −: oddalji pogled. <span class="kbd">Esc</span>: zapri okno.</p>
  <p>Na telefonu: povleci prst po levi strani zaslona za hojo, okrogli gumb desno za dejanje.</p>
  <p><b>Vrt</b> (za ograjo sredi vasi): prekopaj gredo, posadi seme, zalivaj ga z vodo iz vodnjaka po vsaki stopnji rasti, nato pridelek poberi in prodaj za zlatnike.</p>
  <p><b>Viri:</b> les dobiš od dreves, kamen od skal, meso od lova, zlatnike od nalog, tržnice in vrta. Stavbe proizvajajo same. Odvečno meso prodaj Mojci, ki ga pošlje v grad.</p>
  <p><b>Oskrba gradu</b> (po prvi dostavi): grad zdrži, dokler ga vas oskrbuje. Trije merilci zgoraj desno (hrana, drva, obzidje) počasi pojemajo. Oskrbnik ob grajskih vratih ima naročilo: meso, les, kamen in pridelek z vrta (ta gre ob pobiranju sam v shrambo). Za vsako izpolnjeno naročilo dobiš zlatnike, Erazmovo pismo in novo zastavo ob poti h gradu.</p>
  <p><b>Nevarnosti:</b> ponoči je v gozdu več divjih prašičev, iz goščave pa pridejo volkovi v tropu. Volk se pritaji (»!«) in skoči: takrat stopi v stran in ga udari, ko se umika. Volkovi ne gredo v vas, ob zori izginejo. Vsak prinese meso in zlatnike. Občasno pridejo iz tabora cesarski izvidniki krast les: odženi jih z mečem.</p>
  <p><b>Zgodba gradu</b> ima štiri poglavja: prva dostava pred vrati, stražarnica, mučilnica in viteška soba. Rumena puščica kaže, kam greš. Vrata, loputa in stopnice vodijo med sobami.</p>
  <p><b>Podigre (★)</b>: dvižni most (vitel pred vrati), orožarni (stražarnica), kapljice in skrivni rov (mučilnica), češnje (okno v viteški sobi).</p>
  <p>Napredek se shrani v tem brskalniku.</p>
  <div class="btns"><button class="btn" id="hTut">Gregor naj me še enkrat uči</button><button class="btn alt" id="hClose">Zapri</button></div>`+langRow());
  bindLang($('#modal')||document);$('#hClose').onclick=closeModal;$('#hTut').onclick=()=>{st.tut=0;st.flags.tutK=0;st.flags.tutM=0;closeModal();tutShow();save();};}
$('#bJournal').onclick=openJournal;$('#bHelp').onclick=openHelp;$('#bMap').onclick=openMap;
// Zemljevid: pomanjšana karta s predmeti, oznakami krajev, stavbami vasi in igralcem.
function openMap(){st.flags.tutM=1;const S_=10,W=MW*S_,H=MH*S_,k=S_/T;
  openModal(Trt`<div class="eyebrow">Zemljevid</div><h2>Dolina pod Predjamo</h2><canvas id="mapCv" width="${W}" height="${H}" style="width:100%;height:auto;border:3px solid var(--wood-d);border-radius:6px;background:#2a3a24"></canvas><p id="mapLeg" style="font-size:14px"></p>`,{wide:1});
  const g=$('#mapCv').getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';if(imgOk(WORLD_IMG))g.drawImage(WORLD_IMG,0,0,W,H);
  if(st.garden)for(let i=0;i<GARDEN_N;i++){const[x,y]=bedXY(i),b=st.garden[i];g.fillStyle=b.s===0?'#5d7a3a':b.s===2&&b.g>=3?'#e8c040':'#6b4426';g.fillRect(x*k-4,y*k-4,8,8);}
  for(const e of[...world.ents].sort((a,b)=>a.y-b.y)){if(e.hidden&&e.hidden()||(e.kind==='rock'&&e.gone)||e.bed!=null)continue;const key=e.kind==='tree'&&e.stump?'panj':e.nv;const img=key&&NV[key];if(!imgOk(img)||key.startsWith('vt_')&&key!=='vt_ograja')continue;
    const[c,r]=NV_FR[key]||[1,1],px=NV_PX[key]||4,fw=img.naturalWidth/c,fh=img.naturalHeight/r,w=fw/px*k,h=fh/px*k;g.drawImage(img,0,0,fw,fh,e.x*k-w/2,(e.y+2)*k-h,w,h);}
  g.font=Tr('700 13px Rubik,sans-serif');g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.85)';
  const lab=(s,x,y,col)=>{g.strokeText(s,x*S_,y*S_);g.fillStyle=col||'#f6ecd2';g.fillText(s,x*S_,y*S_);};
  lab(Tr('PREDJAMSKI GRAD'),32,4.2,'#ffd23a');lab(Tr('Gozd'),9,20);lab(Tr('Lovišče'),8,38);lab(Tr('Kamnolom'),46,19);lab(Tr('Cesarski tabor'),57,12,'#ffb0a0');lab(Tr('Vas'),31,25.5);lab(Tr('Vrt'),37.5,35);lab(Tr('Jama'),7.5,world.cb[7]-1.2);lab(Tr('Ponor Lokve'),44,12.8);
  for(const kk in PLOTS){const p=PLOTS[kk];lab(st.b[kk]?`${p.n} ${st.b[kk]}`:Trt`${p.n} (gradbišče)`,p.x+p.w/2,p.y+p.h+1.3,st.b[kk]?'#bff0a0':'#c8c0b0');}
  for(const m of world.mobs)if(m.kind==='scout'&&!m.dead){g.fillStyle='#e03020';g.beginPath();g.arc(m.x*k,m.y*k,5,0,TAU);g.fill();}
  for(const m of world.mobs)if(m.kind==='wolf'&&!m.dead&&m.state!=='leave'){g.fillStyle='#d8d8e0';g.strokeStyle='#000';g.lineWidth=1.5;g.beginPath();g.arc(m.x*k,m.y*k,4,0,TAU);g.fill();g.stroke();}
  const inW=scene===world,px_=inW?pl.x*k:32*S_,py_=inW?pl.y*k:15*S_;g.fillStyle='#fff';g.beginPath();g.arc(px_,py_,8,0,TAU);g.fill();g.fillStyle='#d02a28';g.beginPath();g.arc(px_,py_,5.5,0,TAU);g.fill();
  lab(inW?'Ti':'Ti (v gradu)',px_/S_,py_/S_-1.1,'#fff');
  $('#mapLeg').innerHTML=Trt`Rdeča pika si ti${world.mobs.some(m=>m.kind==='scout'&&!m.dead)?Tr(', rdeče pike brez obrobe so cesarski izvidniki'):''}${world.mobs.some(m=>m.kind==='wolf'&&!m.dead)?Tr(', sive pike so volkovi'):''}. Zelena imena so zgrajene stavbe (s stopnjo), sive so prazna gradbišča. Rumene grede na vrtu so zrele.`;}
function setZoom(i){zoomI=(i+ZOOMS.length)%ZOOMS.length;try{localStorage.setItem('p2zoom',zoomI);}catch(e){}resize();const b=$('#bZoom');b.textContent=zoomI===ZOOMS.length-1?'+':'−';b.setAttribute('aria-label',zoomI===ZOOMS.length-1?Tr('Približaj pogled'):Tr('Oddalji pogled'));toast([Tr('Običajen pogled'),Tr('Oddaljen pogled'),Tr('Najbolj oddaljen pogled')][zoomI]+(scene&&scene.room&&zoomI?Tr(' (velja zunaj gradu; sobe so vedno cele na zaslonu)'):''),2200);}
$('#bZoom').onclick=()=>setZoom(zoomI+1);$('#bZoom').textContent=zoomI===ZOOMS.length-1?'+':'−';
const soundBtn=()=>{const L=[Tr('Zvok in glasba'),Tr('Zvok brez glasbe'),Tr('Zvok izklopljen')];$('#bSound').textContent=['♪','♩','×'][soundMode];$('#bSound').setAttribute('aria-label',L[soundMode]);$('#bSound').title=L[soundMode];};
$('#bSound').onclick=()=>{soundMode=(soundMode+1)%3;muted=soundMode===2;try{localStorage.setItem('p2mute',soundMode);}catch(e){}soundBtn();toast([Tr('Zvok in glasba'),Tr('Zvok brez glasbe'),Tr('Zvok izklopljen')][soundMode],1400);if(!muted)sfx('ui');};soundBtn();
$('#quest').onclick=()=>$('#quest').classList.toggle('min');

/* ================= Gregorjeva navodila ================= */
// Gregor, kronist, je mentor: v oblačku spodaj pove en korak naenkrat, rumena puščica kaže kam,
// korak se sam zaključi, ko ga igralec opravi. st.tut je trenutni korak (99 = navodila končana).
const kb=s=>`<span class="kbd">${s}</span>`;
let tutS=null,tutWait=0,tutPic='',tutShown=-1;
const nearTree=()=>{let b=null,bd=1e9;for(const e of world.trees)if(e.kind==='tree'&&!e.stump&&!e.fall){const d=dist(e.x,e.y,pl.x,pl.y);if(d<bd){bd=d;b=e;}}return b&&{x:b.x,y:b.y-6,h:40};};
const nearBed=f=>{if(!st.garden)return null;let b=null,bd=1e9;for(let i=0;i<GARDEN_N;i++)if(f(st.garden[i])){const[x,y]=bedXY(i),d=dist(x,y,pl.x,pl.y);if(d<bd){bd=d;b={x,y:y+6};}}return b;};
const TUT=[
  {t:()=>Trt`Pozdravljen, popotnik! Jaz sem Gregor, grajski kronist. Dokler se ne znajdeš, ti bom svetoval. Najprej se malo sprehodi: ${isTouch?Tr('povleci prst po levi strani zaslona'):Trt`hodi s tipkami ${kb('W')}${kb('A')}${kb('S')}${kb('D')} ali s puščicami`}.`,
   start:()=>{tutS={x:pl.x,y:pl.y};},ok:()=>tutS&&dist(pl.x,pl.y,tutS.x,tutS.y)>56},
  {t:()=>Trt`Vas potrebuje les. Stopi k drevesu in ga udari ${isTouch?Tr('z okroglim gumbom desno spodaj'):`s ${kb('preslednico')} ali ${kb('E')}`}. Rumena puščica kaže najbližje drevo.`,
   start:()=>{st.tutB=st.stats.wood;},ok:()=>st.stats.wood>(st.tutB||0),tgt:nearTree},
  {t:()=>Trt`Levo zgoraj je kartica z nalogo vasi. Kadar ne veš, kaj naprej, poglej vanjo. Za vsako opravljeno nalogo dobiš zlatnike. S klikom jo skrčiš.`,btn:Tr('Razumem')},
  {t:()=>Trt`Za ograjo sredi vasi je vrt. Stopi k prekopani gredi in posadi seme ${isTouch?Tr('(okrogli gumb)'):`(${kb('E')})`}. Seme je zastonj, pridelek pa prodaš za zlatnike.`,
   ok:()=>st.garden&&st.garden.some(b=>b.s===2),tgt:()=>nearBed(b=>b.s===1)},
  {t:()=>Trt`Seme potrebuje vodo. Zalij gredo, kjer si ga posadil. Prazno zalivalko napolniš pri vodnjaku (zdaj ${st.water}/${WATER_MAX}). Po vsaki stopnji rasti gredo zalij znova.`,
   ok:()=>st.garden&&st.garden.some(b=>b.s===2&&(b.w||b.g>=0)),tgt:()=>st.water>0?nearBed(b=>b.s===2&&!b.w):{x:29.5*T,y:26.6*T,h:40}},
  {t:()=>Trt`Vse, kar izveš o gradu in Erazmu, zapišem v kroniko. Odpri jo ${isTouch?'z gumbom K':Trt`s tipko ${kb('K')} ali z gumbom K`} zgoraj desno.`,ok:()=>st.flags.tutK,pulse:'#bJournal'},
  {t:()=>Trt`Na zemljevidu vidiš vso dolino: gozd, kamnolom, gradbišča in zrele grede. Odpri ga ${isTouch?'z gumbom M':Trt`s tipko ${kb('M')} ali z gumbom M`}.`,ok:()=>st.flags.tutM,pulse:'#bMap'},
  {t:()=>Trt`Zdaj pa h gradu! Erazem čaka na zaloge. Rumena puščica te vodi do stražarja ob mostu. Tam se začne zgodba gradu.`,ok:()=>st.story.step>=1},
  {t:()=>Trt`Odlično, znajdeš se! Ponoči se varuj divjih prašičev, podnevi pazi na cesarske izvidnike. Če se izgubiš, me poišči pri ognju sredi vasi ali pritisni ?. Za pogum ti dam 15 zlatnikov.`,btn:Tr('Hvala, Gregor'),end:1}];
const tutOn=()=>st.tut!=null&&st.tut<TUT.length;
function tutTarget(){if(!tutOn()||scene!==world||tutWait)return null;const s=TUT[st.tut];return s.tgt?s.tgt():null;}
function tutPortrait(){if(!tutPic&&imgOk(LK.kronist))tutPic=personPortrait({},'kronist');return tutPic;}
function tutShow(){const box=$('#tut');document.querySelectorAll('.tbtn.pulse').forEach(b=>b.classList.remove('pulse'));
  if(!tutOn()){box.hidden=true;document.body.classList.remove('tutOn');return;}
  const s=TUT[st.tut];if(tutShown!==st.tut){tutShown=st.tut;if(s.start)s.start();}
  const pic=tutPortrait();$('#tutPic').hidden=!pic;if(pic)$('#tutPic').src=pic;
  $('#tutHead').textContent=Trt`Gregor, kronist · nasvet ${Math.min(st.tut+1,TUT.length)}/${TUT.length}`;$('#tutText').innerHTML=s.t();
  $('#tutBtns').innerHTML=(s.btn?`<button class="go" id="tutGo">${s.btn}</button>`:'')+(s.end?'':Trt`<button id="tutSkip">Preskoči navodila</button>`);
  if($('#tutGo'))$('#tutGo').onclick=()=>{if(s.end){addRes('gold',15,pl.x,pl.y-30);sfx('win');st.tut=99;save();tutShow();toast(Tr('Gregor ti svetuje tudi pozneje: govori z njim pri ognju.'),2800);}else tutNext();};
  if($('#tutSkip'))$('#tutSkip').onclick=()=>{st.tut=99;save();tutShow();toast(Tr('Navodila lahko znova vklopiš pod ? (Pomoč).'),2600);};
  if(s.pulse)$(s.pulse).classList.add('pulse');box.hidden=false;document.body.classList.add('tutOn');}
function tutNext(){st.tut++;tutWait=0;save();const b=$('#tut');b.classList.remove('done');tutShow();}
// Preverjanje koraka: ko je opravljen, Gregor pohvali, nato po kratkem premoru pove naslednjega.
function tutUpdate(){if(!tutOn()||tutWait)return;const box=$('#tut');if(box.hidden&&$('#intro').hidden)tutShow();
  const s=TUT[st.tut];if(!s.ok||!s.ok())return;tutWait=1;sfx('success');floats.push({x:pl.x,y:pl.y-34,s:[Tr('Bravo!'),Tr('Tako je!'),Tr('Odlično!')][st.tut%3],t:0,col:'#ffd23a'});
  $('#tutText').innerHTML='<b>'+[Tr('Lepo hodiš!'),Tr('Prvi les je tu!'),'',Tr('Seme je v zemlji!'),Tr('Zdaj bo raslo!'),Tr('Tako se odpre kronika.'),Tr('Dolina je tvoja.'),Tr('Stražar te že čaka.')][st.tut]+'</b>';box.classList.remove('done');void box.offsetWidth;box.classList.add('done');
  document.querySelectorAll('.tbtn.pulse').forEach(b=>b.classList.remove('pulse'));setTimeout(tutNext,1400);}
// Gregorjev nasvet pri pogovoru: kaj je ta trenutek najbolj smiselno narediti.
function gregorAdvice(){if(tutOn())return TUT[st.tut].t();const a=[];
  if(SUP_ON()&&st.sup&&supMin()<30)a.push(Tr('Grajske zaloge so nizke! Odnesi oskrbniku pri vratih, kar je naročil, sicer bodo izvidniki drznejši.'));
  if(world.mobs.some(m=>m.kind==='scout'&&!m.dead))a.push(Tr('Cesarski izvidniki kradejo les v vasi. Odženi jih z mečem, preden odnesejo preveč. Na zemljevidu so rdeče pike.'));
  if(st.garden&&st.garden.some(b=>b.s===2&&b.g>=3))a.push(Tr('Na vrtu je zrel pridelek. Poberi ga, zlatniki ne rastejo sami.'));
  if(st.story.step<4)a.push(Tr('Erazem še čaka na prvo dostavo. Sledi rumeni puščici do grajskih vrat.'));
  else if(st.story.step>=4&&story&&story.goalId())a.push(Tr('Zgodba gradu teče naprej. Rumena puščica kaže, kje te v gradu potrebujejo.'));
  if(st.q<QUESTS.length)a.push(Trt`Vas bi rada, da opraviš nalogo »${QUESTS[st.q].t}«. ${QUESTS[st.q].d}`);
  if(nightK()>.62)a.push(Tr('Noč je. Po gozdu hodijo volkovi. Ko se volk pritaji, stopi v stran, da te skok zgreši, in ga udari. V vas si ne upajo.'));
  if(st.sword<3&&st.b.kovacnica)a.push(Tr('V kovačnici ti skujejo boljši meč. Z njim izvidnike odženeš hitreje.'));
  if(!a.length)a.push(Tr('Vas cveti in grad je varen. Nadgradi stavbe do 3. stopnje in zbiraj zapise za kroniko.'));
  return a.slice(0,2).join(' ');}

/* ================= podigra: kviz ================= */
const QUIZ=[
  [Tr('V kaj je vgrajen Predjamski grad?'),[Tr('V vhod jame pod 123 metrov visoko steno'),Tr('Na otok sredi jezera'),Tr('Na vrh griča nad Postojno')],0,Tr('Grad stoji v jamski odprtini sredi navpične stene in je eden največjih jamskih gradov na svetu.')],
  [Tr('Kdo je bil Erazem Predjamski?'),[Tr('Vitez, ki se je v 15. stoletju uprl cesarju'),Tr('Rimski poveljnik'),Tr('Beneški trgovec')],0,Tr('Erazem je živel v 15. stoletju in se je sprl s cesarjem Friderikom III.')],
  [Tr('Zakaj je Erazem moral bežati s cesarskega dvora?'),[Tr('V dvoboju je ubil maršala Pappenheima'),Tr('Ukradel je cesarsko krono'),Tr('Izgubil je viteški turnir')],0,Tr('Po izročilu je s tem maščeval smrt prijatelja Andreja Baumkircherja.')],
  [Tr('Kdo je vodil obleganje Predjame?'),[Tr('Gašper Ravbar'),Tr('Andrej Baumkircher'),Tr('Herman Celjski')],0,Tr('Gašper Ravbar je bil tržaški glavar, ki ga je cesar poslal nad Erazma.')],
  [Tr('Koliko časa je trajalo obleganje?'),[Tr('Več kot leto dni'),Tr('Tri dni'),Tr('Deset let')],0,Tr('Grad so oblegali od leta 1483 do 1484.')],
  [Tr('Kako je Erazem dobival hrano med obleganjem?'),[Tr('Po skrivnem rovu skozi jamo'),Tr('S splavom po reki'),Tr('Hrano so mu metali s hriba')],0,Tr('Za gradom se odpira jamski sistem z izhodom na drugi strani hriba.')],
  [Tr('Kaj je Erazem po legendi metal oblegovalcem?'),[Tr('Sveže češnje'),Tr('Zlatnike'),Tr('Kamne z napisi')],0,Tr('S češnjami je pokazal, da ima grad sveže zaloge.')],
  [Tr('Katera reka ponikne pod gradom?'),[Tr('Lokva'),Tr('Pivka'),Tr('Krka')],0,Tr('Lokva izgine v jamo pod gradom in teče naprej pod zemljo.')],
  [Tr('Kako je Erazem po legendi umrl?'),[Tr('Izdal ga je služabnik, ko je bil na stranišču'),Tr('Utonil je v Lokvi'),Tr('Padel je s konja')],0,Tr('Podkupljen služabnik je dal znak, topovska krogla pa je zadela stranišče.')],
  [Tr('Kaj raste ob Erazmovem grobu pod gradom?'),[Tr('Lipa'),Tr('Hrast'),Tr('Smreka')],0,Tr('Lipa naj bi zrasla iz drevesa, ki ga je posadila Erazmova izvoljenka.')],
];
function openQuiz(){const qs=QUIZ.map(q=>q).sort(()=>Math.random()-.5).slice(0,6).map(q=>{const opts=q[1].map((t,i)=>({t,ok:i===q[2]})).sort(()=>Math.random()-.5);return{q:q[0],opts,fact:q[3]};});let i=0,good=0;
  const show=()=>{const q=qs[i];openModal(Trt`<div class="eyebrow">Viteška dvorana · vprašanje ${i+1}/6 · pravilnih ${good}</div><h2>${q.q}</h2>${q.opts.map((o,k)=>`<button class="quiz-opt" data-k="${k}">${o.t}</button>`).join('')}<div id="qf"></div>`,{wide:0});
    document.querySelectorAll('.quiz-opt').forEach(b=>b.onclick=()=>{if($('#qf').innerHTML)return;const o=q.opts[+b.dataset.k];if(o.ok){good++;b.classList.add('ok');sfx('coin');}else{b.classList.add('bad');sfx('hurt');document.querySelectorAll('.quiz-opt').forEach((bb,k)=>{if(q.opts[k].ok)bb.classList.add('ok');});}
      $('#qf').innerHTML=`<div class="fact">${q.fact}</div><div class="btns"><button class="btn" id="qn">${i<5?Tr('Naprej'):Tr('Rezultat')}</button></div>`;$('#qn').focus();$('#qn').onclick=()=>{i++;if(i<6)show();else fin();};});};
  const fin=()=>{const ok=good>=4;if(ok&&!st.flags.kviz){st.flags.kviz=1;addRes('gold',40);}save();checkQuest();openModal(Trt`<div class="eyebrow">Viteška dvorana</div><h2>${ok?Tr('Kronist je zadovoljen'):Tr('Še malo poslušaj vaščane')}</h2><p>Pravilnih odgovorov: <b>${good}/6</b>. ${ok?Tr('Tvoje ime bo zapisano v grajsko kroniko.'):Tr('Potrebuješ 4. Gregor in Luka vedo veliko o gradu.')}</p><div class="btns"><button class="btn" id="qa">Poskusi znova</button><button class="btn alt" id="qb">Zapri</button></div>`);$('#qa').onclick=openQuiz;$('#qb').onclick=closeModal;};
  show();}

/* ================= zagon ================= */
let last=performance.now();
function frame(t){const dt=Math.min(.05,(t-last)/1000);last=t;
  // Ob močnem udarcu se igra za trenutek ustavi (hitstop), kamera pa se strese.
  if(shakeT>0){shakeT-=dt;if(shakeT<=0)shakeA=0;}
  if(hitStop>0)hitStop-=dt;else if(!paused&&!document.hidden)update(dt);render();requestAnimationFrame(frame);}
function boot(){translateDom(document.body);resize();makeSprites();world=genWorld();scene=world;spawnNPCs();setupWorldInteractions();story=createStory(storyApi());
  for(let i=0;i<3;i++)spawnAnimal('deer');for(let i=0;i<2;i++)spawnAnimal('boar');
  buildHUD();pl.hp=maxHp();updateHUD();checkQuest();
  pl.x=32*T;pl.y=21*T;pl.dir=1;if(st.room!=='world'){scene=getRoom(st.room);const s=Object.values(scene.spawn)[0];pl.x=tp(s[0]);pl.y=tp(s[1]);resize();}
  if(SUP_ON())supInit();placeFlags();supHUD();$('#sup').onclick=()=>openSupply(false);
  render();requestAnimationFrame(frame);
  window.__p2debug={get st(){return st;},get pl(){return pl;},get scene(){return scene;},enterRoom,story:()=>story,update,render,roomAct,world:()=>world,audio:()=>[AC&&AC.state,!!AMB,soundMode,paused]}; // za samodejne preizkuse
  const ib=$('#introBtns');ib.innerHTML=(saved?Trt`<button class="btn" id="iCont">Nadaljuj</button><button class="btn alt" id="iNew">Nova igra</button>`:Trt`<button class="btn" id="iNew">Začni igro</button>`);
  ib.insertAdjacentHTML('afterend',langRow());bindLang(ib.parentNode);
  const go=()=>{$('#intro').hidden=true;$('#hud').hidden=false;paused=false;cv.focus({preventScroll:true});sfx('ui');zone='';};
  if($('#iCont'))$('#iCont').onclick=go;
  $('#iNew').onclick=()=>{if(saved){try{localStorage.removeItem(SKEY);}catch(e){}st=clone(S0);for(const k in ROOMS_SC)delete ROOMS_SC[k];scene=world;pl.x=32*T;pl.y=21*T;spawnNPCs();setupWorldInteractions();story=createStory(storyApi());for(const k in PLOTS){PLOTS[k].ent.spr=PLOT_SPR;PLOTS[k].ent.ax=PLOT_SPR.width/2;PLOTS[k].ent.ay=PLOT_SPR.height-3;for(let y=PLOTS[k].y;y<PLOTS[k].y+PLOTS[k].h;y++)for(let x=PLOTS[k].x;x<PLOTS[k].x+PLOTS[k].w;x++)world.solid[y*MW+x]=0;}world.lights=world.lights.filter(l=>!l.smithy);pl.hp=maxHp();updateHUD();checkQuest();tutShown=-1;tutWait=0;}go();};
  ($('#iCont')||$('#iNew')).focus();
  document.addEventListener('visibilitychange',()=>{if(document.hidden)save();});}
if(document.fonts&&document.fonts.load){Promise.race([Promise.all([document.fonts.load(Tr('700 16px "Pixelify Sans"')),document.fonts.load(Tr('700 16px Rubik')),document.fonts.load(Tr('500 16px Rubik'))]),new Promise(r=>setTimeout(r,1500))]).finally(boot);}else boot();
