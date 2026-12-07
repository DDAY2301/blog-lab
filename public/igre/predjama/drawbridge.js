import {Tr,Trt} from './jezik.js';
// Podigra »Dvižni most« (spomin na leto 1483): kot stražar odločaš, koga spustiš čez jarek.
// Pravila: spusti tistega, ki ima grajski pečat ali prinaša hrano oziroma drva. Nikoli ne spusti
// nikogar s cesarskim orlom. Pravilno obravnavaj 8 od 10 prihodov.
// startDrawbridge(host,{sfx,onWin}) vrne funkcijo za ustavitev.
const DB_DW=600,DB_DH=340,DB_GROUND=258,DB_EDGE=420,DB_COUNT=10,DB_NEED=8;
// cargo: kaj nosi; food: ali je to hrana ali drva za grad.
const DB_PEOPLE=[
 {name:Tr('Kmet z vozom žita'),body:'#8a6a3e',cargo:'grain',food:true},
 {name:Tr('Drvar s svežnjem drv'),body:'#6e5a3a',cargo:'wood',food:true},
 {name:Tr('Kmetica s košaro sira'),body:'#9b5a4a',cargo:'basket',food:true,dress:true},
 {name:Tr('Menih z grajskim pečatom'),body:'#4a3d33',seal:true,hood:true},
 {name:Tr('Kovač z grajskim pečatom'),body:'#5a5a5a',seal:true},
 {name:Tr('Trgovec s suknom'),body:'#3f5a7a',cargo:'cloth'},
 {name:Tr('Popotnik brez tovora'),body:'#7a7a5a'},
 {name:Tr('Romar s palico'),body:'#6a6250',staff:true,hood:true},
 {name:Tr('Sel s pečatom in cesarskim orlom'),body:'#4a4a56',seal:true,eagle:true},
 {name:Tr('Vojak s cesarskim orlom in žitom'),body:'#4a4a56',cargo:'grain',food:true,eagle:true},
 {name:Tr('Vojak s cesarskim orlom'),body:'#4a4a56',eagle:true,spear:true},
 {name:Tr('Ribič z vedrom rib'),body:'#5f7a6a',cargo:'fish',food:true}];
const DB_allowed=p=>!p.eagle&&(!!p.seal||!!p.food);
function DB_why(p,let_){
 if(p.eagle)return Tr('Cesarski orel! ')+(let_?Tr('V grad si spustil cesarjevega človeka.'):Tr('Prav, cesarjevi ljudje ne smejo noter.'));
 if(p.seal)return let_?Tr('Prav, grajski pečat odpre most.'):Tr('Imel je grajski pečat – smel bi noter.');
 if(p.food)return let_?Tr('Prav, zaloge so dobrodošle.'):Tr('Prinašal je zaloge – grad jih potrebuje.');
 return let_?Tr('Brez pečata in brez zalog ne sme noter.'):Tr('Prav, brez pečata in zalog ostane zunaj.');}

export function startDrawbridge(host,{sfx=()=>{},onWin=()=>{}}={}){
 host.innerHTML=Tr('<div class="minigame bridge-game"><canvas width="')+DB_DW+'" height="'+DB_DH+'"></canvas><div class="tunnel-hud" role="status"></div>'+
  '<div class="gate-card" aria-live="polite"></div>'+
  Tr('<div class="bridge-controls"><button class="primary" data-a="let">◀ Spusti most</button><button class="secondary" data-a="deny">Zavrni ▶</button></div>')+
  '<div class="tunnel-over" hidden></div></div>';
 const cv=host.querySelector('canvas'),c=cv.getContext('2d'),hud=host.querySelector('.tunnel-hud'),card=host.querySelector('.gate-card'),over=host.querySelector('.tunnel-over');
 const btnLet=host.querySelector('[data-a=let]'),btnDeny=host.querySelector('[data-a=deny]');
 let queue,idx,good,cur,bridge,running=true,ended,raf=0,last=performance.now(),msg='',msgOk=true,msgUntil=0,t=0,hudHtml='';
 // Nebo je vedno enako: preliv ustvarimo enkrat.
 const sky=c.createLinearGradient(0,0,0,DB_DH);sky.addColorStop(0,'#9cb9c8');sky.addColorStop(1,'#e2d9bd');
 function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
 function setup(){
  // Vsaj trije z orlom ali brez dovoljenja, da odločitve niso vse enake.
  const bad=shuffle(DB_PEOPLE.filter(p=>!DB_allowed(p))).slice(0,4),ok=shuffle(DB_PEOPLE.filter(DB_allowed)).slice(0,DB_COUNT-4);
  queue=shuffle([...bad,...ok]);idx=0;good=0;bridge=0;ended=false;over.hidden=true;next();}
 // Stanje obiskovalca: walk (prihaja), wait (čaka odločitev), cross (gre čez most), leave (odhaja).
 function next(){if(idx>=DB_COUNT){finish();return;}cur={p:queue[idx],x:DB_DW+30,st:'walk',wait:0,patience:Math.max(5,9-idx*.45)};setButtons(false);card.innerHTML='<span class="small-label">'+Tr('PRIHAJA …')+'</span>';}
 function setButtons(on){btnLet.disabled=btnDeny.disabled=!on;}
 function decide(let_){if(ended||!cur||cur.st!=='wait')return;const right=let_===DB_allowed(cur.p);if(right){good++;sfx('chime');}else sfx('error');
  msg=DB_why(cur.p,let_);msgOk=right;msgUntil=t+2.2;cur.st=let_?'cross':'leave';setButtons(false);if(let_)sfx('door');}
 function timeout(){sfx('error');msg=Tr('Predolgo si odlašal – obiskovalec je odšel.');msgOk=false;msgUntil=t+2.2;cur.st='leave';setButtons(false);}
 function finish(){ended=true;setButtons(false);over.hidden=false;
  if(good>=DB_NEED){sfx('complete');over.innerHTML=Tr('<strong>Most je v dobrih rokah.</strong><p>Pravilno si obravnaval ')+good+' od '+DB_COUNT+Tr(' prihodov. Erazem bi te z veseljem postavil na stražo.</p><button class="primary">Naprej →</button>');over.querySelector('button').onclick=()=>{stop();onWin();};}
  else{over.innerHTML=Tr('<strong>Vohun je prišel noter …</strong><p>Pravilno: ')+good+' od '+DB_COUNT+Tr('. Potrebuješ vsaj ')+DB_NEED+Tr('. Ponovno preberi pravila.</p><button class="primary">Nova straža</button>');over.querySelector('button').onclick=setup;}}
 btnLet.addEventListener('click',()=>decide(true));btnDeny.addEventListener('click',()=>decide(false));
 const kd=e=>{if(ended)return;const k=e.key.toLowerCase();if(k==='arrowleft'||k==='a'){e.preventDefault();decide(true);}else if(k==='arrowright'||k==='d'){e.preventDefault();decide(false);}};
 document.addEventListener('keydown',kd);
 function describe(p){const tags=[];if(p.seal)tags.push(Tr('<span class="tag seal">● grajski pečat</span>'));if(p.eagle)tags.push(Tr('<span class="tag eagle">✠ cesarski orel</span>'));
  const cargo={grain:Tr('vreča žita'),wood:Tr('drva'),basket:Tr('košara sira'),cloth:Tr('bale sukna'),fish:Tr('vedro rib')}[p.cargo];if(cargo)tags.push('<span class="tag">'+Tr('nosi: ')+cargo+'</span>');if(!tags.length)tags.push(Tr('<span class="tag">nič posebnega</span>'));
  return '<strong>'+p.name+'</strong><div class="tags">'+tags.join('')+'</div>';}
 function update(dt){t+=dt;
  // Most: 0 = dvignjen, 1 = spuščen.
  const want=cur&&cur.st==='cross'&&cur.x>150?1:0;bridge+=(want-bridge)*Math.min(1,dt*5);
  if(!cur)return;
  if(cur.st==='walk'){cur.x-=110*dt;if(cur.x<=DB_EDGE){cur.x=DB_EDGE;cur.st='wait';setButtons(true);card.innerHTML=describe(cur.p);}}
  else if(cur.st==='wait'){cur.wait+=dt;if(cur.wait>=cur.patience)timeout();}
  else if(cur.st==='cross'){if(bridge>.95||cur.x<150)cur.x-=140*dt;if(cur.x<80){idx++;next();}}
  else if(cur.st==='leave'){cur.x+=150*dt;if(cur.x>DB_DW+30){idx++;next();}}}
 function person(p,x,dir,ph){const y=DB_GROUND,b=Math.sin(ph*9)*2;c.save();c.translate(x,y);c.scale(1.35,1.35);
  c.fillStyle='#3a2e22';c.fillRect(-8,-14,5,14+(b>0?0:-2));c.fillRect(3,-14,5,14+(b>0?-2:0));
  c.fillStyle=p.body;c.beginPath();if(p.dress){c.moveTo(-13,-12);c.lineTo(13,-12);c.lineTo(9,-44);c.lineTo(-9,-44);}else{c.rect(-11,-44,22,32);}c.fill();
  c.fillStyle='#d6a87c';c.beginPath();c.arc(0,-52,8,0,7);c.fill();
  if(p.hood){c.fillStyle=p.body;c.beginPath();c.arc(0,-54,10,Math.PI,0);c.fill();}
  if(p.eagle){c.fillStyle='#e8c53a';c.fillRect(-7,-38,14,16);c.fillStyle='#1b1b1b';c.beginPath();c.moveTo(0,-36);c.lineTo(5,-30);c.lineTo(2,-30);c.lineTo(3,-24);c.lineTo(-3,-24);c.lineTo(-2,-30);c.lineTo(-5,-30);c.fill();}
  if(p.seal){c.fillStyle='#b3242b';c.beginPath();c.arc(p.eagle?-8:0,-20,5,0,7);c.fill();c.fillStyle='#f0d38a';c.font=Tr('bold 7px Arial');c.textAlign='center';c.fillText('P',p.eagle?-8:0,-17.5);}
  if(p.spear||p.staff){c.strokeStyle='#6b4a2e';c.lineWidth=3;c.beginPath();c.moveTo(14*-dir,-4);c.lineTo(14*-dir,-78);c.stroke();if(p.spear){c.fillStyle='#b8bec2';c.beginPath();c.moveTo(14*-dir-4,-78);c.lineTo(14*-dir,-90);c.lineTo(14*-dir+4,-78);c.fill();}}
  const bx=16*-dir;
  if(p.cargo==='grain'){c.fillStyle='#c4a365';c.beginPath();c.ellipse(bx,-30,9,13,0,0,7);c.fill();}
  if(p.cargo==='wood'){c.fillStyle='#8a5d33';for(let i=0;i<3;i++)c.fillRect(bx-10,-40+i*7,20,6);}
  if(p.cargo==='basket'){c.fillStyle='#9b6d3e';c.fillRect(bx-8,-28,16,11);c.fillStyle='#ecd27a';c.fillRect(bx-6,-32,12,4);}
  if(p.cargo==='cloth'){c.fillStyle='#7a2f4a';c.fillRect(bx-9,-40,18,10);c.fillStyle='#2f5a7a';c.fillRect(bx-9,-30,18,10);}
  if(p.cargo==='fish'){c.fillStyle='#7a8a90';c.fillRect(bx-7,-26,14,12);c.fillStyle='#b8c8cc';c.beginPath();c.ellipse(bx,-28,6,2.5,.4,0,7);c.fill();}
  c.restore();}
 function draw(){
  c.fillStyle=sky;c.fillRect(0,0,DB_DW,DB_DH);
  // Skala in grad.
  c.fillStyle='#8a857a';c.beginPath();c.moveTo(0,0);c.lineTo(190,0);c.quadraticCurveTo(150,90,175,DB_DH);c.lineTo(0,DB_DH);c.fill();
  c.fillStyle='#d9d2c0';c.fillRect(0,90,150,DB_GROUND-90);for(let x=0;x<150;x+=26)c.fillRect(x,78,15,14);
  c.fillStyle='#3a2e22';c.beginPath();c.moveTo(70,DB_GROUND);c.lineTo(70,180);c.arc(105,180,35,Math.PI,0);c.lineTo(140,DB_GROUND);c.fill();
  c.strokeStyle='#b8af9a';for(let y=110;y<DB_GROUND;y+=20){c.beginPath();c.moveTo(0,y);c.lineTo(68,y);c.stroke();}
  // Jarek.
  c.fillStyle='#6a8a52';c.fillRect(0,DB_GROUND,DB_DW,DB_DH-DB_GROUND);c.fillStyle='#4f5f3e';c.fillRect(150,DB_GROUND,DB_EDGE-150-10,DB_DH-DB_GROUND);
  c.fillStyle='#4b6f7e';c.fillRect(156,DB_GROUND+38,DB_EDGE-150-22,DB_DH-DB_GROUND-38);
  // Cesta na desni.
  c.fillStyle='#b9a57d';c.fillRect(DB_EDGE-12,DB_GROUND,DB_DW,10);
  // Dvižni most (vrtljiv okoli tečaja pri vratih).
  const L=DB_EDGE-150,ang=-(1-bridge)*Math.PI/2*.92;c.save();c.translate(148,DB_GROUND);c.rotate(ang);c.fillStyle='#8a5d33';c.fillRect(0,-8,L,10);c.strokeStyle='#5e4029';c.lineWidth=1;for(let x=10;x<L;x+=18){c.beginPath();c.moveTo(x,-8);c.lineTo(x,2);c.stroke();}c.restore();
  c.strokeStyle='#3a3a3a';c.lineWidth=2;c.beginPath();c.moveTo(140,120);c.lineTo(148+Math.cos(ang)*L,DB_GROUND+Math.sin(ang)*L-4);c.stroke();
  // Stražar na obzidju.
  c.fillStyle='#6e8052';c.fillRect(30,56,14,24);c.fillStyle='#d6a87c';c.beginPath();c.arc(37,50,7,0,7);c.fill();c.fillStyle='#9aa0a4';c.beginPath();c.arc(37,47,8,Math.PI,0);c.fill();
  if(cur)person(cur.p,cur.x,cur.st==='leave'?-1:1,cur.st==='wait'?0:t);
  // Potrpežljivost.
  if(cur&&cur.st==='wait'){const f=1-cur.wait/cur.patience;c.fillStyle='rgba(23,32,24,.7)';c.fillRect(cur.x-26,DB_GROUND-132,52,7);c.fillStyle=f>.35?'#e7c66a':'#d0553a';c.fillRect(cur.x-26,DB_GROUND-132,52*f,7);}
  if(t<msgUntil){c.font=Tr('14px Georgia');const w=c.measureText(msg).width+24;c.fillStyle=msgOk?'rgba(40,64,36,.88)':'rgba(110,32,26,.88)';c.fillRect((DB_DW-w)/2,14,w,30);c.fillStyle='#f6efd8';c.textAlign='center';c.fillText(msg,DB_DW/2,34);c.textAlign='left';}
  // HUD prepišemo le, ko se vsebina spremeni (ne v vsaki sličici).
  const h=Tr('<span>Pravilno <b>')+good+' / '+DB_NEED+Tr('</b></span><span>Prihod <b>')+Math.min(idx+1,DB_COUNT)+' / '+DB_COUNT+'</b></span><span class="kbd-hint">◀ / A spusti · ▶ / D zavrni</span>';
  if(h!==hudHtml)hud.innerHTML=hudHtml=h;}
 function frame(now){if(!running)return;const dt=Math.min(.05,(now-last)/1000);last=now;if(!ended)update(dt);else t+=dt;draw();raf=requestAnimationFrame(frame);}
 setup();raf=requestAnimationFrame(frame);
 host.bridgeDebug={get cur(){return cur;},get good(){return good;},get idx(){return idx;},decide,update,DB_allowed}; // za samodejne preizkuse
 function stop(){running=false;cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);}
 return stop;
}
