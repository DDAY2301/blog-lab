import {Tr,Trt} from './jezik.js';
// Podigra »Skrivni rov«: temen labirint pod gradom. Z baklo, ki počasi dogoreva, pobereš 3 zaloge
// (kruh, češnje, vrč) in jih odneseš do izhoda s ključem. Polena podaljšajo baklo.
// startTunnel(host,{sfx,onWin}) nariše igro v element host in vrne funkcijo za ustavitev.
const CW=9,CH=6,COLS=CW*2+1,ROWS=CH*2+1,TILE=28,MAX_FUEL=50,LOG_FUEL=14;
// Grafike (izvirniki v assets/izvorne/rov/): tla in stena (po 4 ploščice), izhod (zaklenjen, odklenjen),
// zaloge (kruh, češnje, vrč, poleno) in igralec z baklo (3 koraki × 4 smeri: dol, levo, desno, gor).
const TN_load=src=>{const i=new Image();i.src=src;return i;};
const TN_IMG={floor:TN_load('assets/rov_tla.webp'),wall:TN_load('assets/rov_stena.webp'),exit:TN_load('assets/rov_izhod.webp'),items:TN_load('assets/rov_predmeti.webp'),hero:TN_load('assets/rov_igralec.webp')};
const TN_ok=i=>i.complete&&i.naturalWidth>0,TN_ITEM={bread:0,cherries:1,jug:2,log:3};

function makeMaze(){
 const g=Array.from({length:ROWS},()=>Array(COLS).fill(1)),stack=[[0,0]],seen=new Set(['0,0']);g[1][1]=0;
 while(stack.length){const [cx,cy]=stack[stack.length-1],n=[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>[cx+dx,cy+dy,dx,dy]).filter(([x,y])=>x>=0&&y>=0&&x<CW&&y<CH&&!seen.has(x+','+y));
  if(!n.length){stack.pop();continue;}const [nx,ny,dx,dy]=n[Math.floor(Math.random()*n.length)];g[cy*2+1+dy][cx*2+1+dx]=0;g[ny*2+1][nx*2+1]=0;seen.add(nx+','+ny);stack.push([nx,ny]);}
 // Nekaj dodatnih prehodov, da labirint ni preveč ozek.
 for(let i=0;i<6;i++){const x=1+Math.floor(Math.random()*(COLS-2)),y=1+Math.floor(Math.random()*(ROWS-2));if(g[y][x]===1&&((g[y][x-1]===0&&g[y][x+1]===0)||(g[y-1][x]===0&&g[y+1][x]===0)))g[y][x]=0;}
 return g;}
function distances(g,sx,sy){const d=g.map(r=>r.map(()=>-1)),q=[[sx,sy]];d[sy][sx]=0;while(q.length){const [x,y]=q.shift();for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(g[ny]?.[nx]===0&&d[ny][nx]<0){d[ny][nx]=d[y][x]+1;q.push([nx,ny]);}}}return d;}

export function startTunnel(host,{sfx=()=>{},onWin=()=>{}}={}){
 host.innerHTML=Tr('<div class="tunnel"><canvas width="')+COLS*TILE+'" height="'+ROWS*TILE+'"></canvas><div class="tunnel-hud" role="status"></div>'+
  '<div class="tunnel-pad"><button data-d="0,-1" aria-label="Gor">▲</button><button data-d="-1,0" aria-label="Levo">◀</button><button data-d="1,0" aria-label="Desno">▶</button><button data-d="0,1" aria-label="Dol">▼</button></div>'+
  '<div class="tunnel-over" hidden></div></div>';
 const cv=host.querySelector('canvas'),c=cv.getContext('2d'),hud=host.querySelector('.tunnel-hud'),over=host.querySelector('.tunnel-over');
 let maze,items,exit,p,fuel,carried,held=null,repeatAt=0,running=true,ended=false,raf=0,last=performance.now();
 function setup(keepMaze){
  if(!keepMaze){maze=makeMaze();const d=distances(maze,1,1),cells=[];maze.forEach((r,y)=>r.forEach((v,x)=>{if(!v&&(x!==1||y!==1))cells.push({x,y,d:d[y][x]});}));
   cells.sort((a,b)=>b.d-a.d);exit=cells[0];
   // Zaloge v slepih rokavih in daleč od začetka, polena po poti.
   const dead=cells.filter(q=>q!==exit&&q.d>4&&[[1,0],[-1,0],[0,1],[0,-1]].filter(([dx,dy])=>!maze[q.y+dy][q.x+dx]).length===1);
   const pick=(arr,n)=>{const out=[];const a=[...arr];while(out.length<n&&a.length)out.push(a.splice(Math.floor(Math.random()*a.length),1)[0]);return out;};
   const food=pick(dead.length>=3?dead:cells.slice(1,20),3),rest=cells.filter(q=>q!==exit&&!food.includes(q)&&q.d>3);
   items=[...food.map((q,i)=>({x:q.x,y:q.y,kind:['bread','cherries','jug'][i]})),...pick(rest,4).map(q=>({x:q.x,y:q.y,kind:'log'}))];
   setup.items=items.map(i=>({...i}));}
  else items=setup.items.map(i=>({...i}));
  p={x:1,y:1,dx:1,dy:1,face:0};fuel=MAX_FUEL;carried=0;ended=false;over.hidden=true;}
 setup(false);
 host.tunnelDebug=()=>({maze,items,exit,p,fuel,carried,move:tryMove}); // za samodejne preizkuse
 function tryMove(dx,dy){if(ended)return;p.face=dy>0?0:dx<0?1:dx>0?2:3;const nx=p.x+dx,ny=p.y+dy;if(maze[ny]?.[nx]!==0)return;p.x=nx;p.y=ny;
  const it=items.find(i=>i.x===nx&&i.y===ny);if(it){items.splice(items.indexOf(it),1);if(it.kind==='log'){fuel=Math.min(MAX_FUEL,fuel+LOG_FUEL);sfx('whoosh');}else{carried++;sfx('pickup');}}
  if(nx===exit.x&&ny===exit.y){if(carried>=3)win();else{hudMsg=Tr('Najprej poberi vse tri zaloge.');hudMsgUntil=performance.now()+1800;sfx('error');}}}
 let hudMsg='',hudMsgUntil=0;
 function win(){ended=true;sfx('complete');over.hidden=false;over.innerHTML=Tr('<strong>Uspelo ti je!</strong><p>Zaloge so na varnem, ključ je tvoj.</p><button class="primary">Vzemi ključ →</button>');over.querySelector('button').onclick=()=>{stop();onWin();};}
 function lose(){ended=true;sfx('error');over.hidden=false;over.innerHTML=Tr('<strong>Bakla je ugasnila.</strong><p>V temi ne najdeš poti. Poskusi znova – pot ostane enaka.</p><button class="primary">Prižgi novo baklo</button> <button class="secondary">Nov labirint</button>');
  const [a,b]=over.querySelectorAll('button');a.onclick=()=>setup(true);b.onclick=()=>setup(false);a.focus();}
 const dirs={arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1],arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0]};
 const kd=e=>{const d=dirs[e.key.toLowerCase()];if(!d)return;e.preventDefault();if(!e.repeat){tryMove(...d);held=d;repeatAt=performance.now()+220;}};
 const ku=e=>{const d=dirs[e.key.toLowerCase()];if(d&&held===d)held=null;};
 document.addEventListener('keydown',kd);document.addEventListener('keyup',ku);
 host.querySelectorAll(Tr('.tunnel-pad button')).forEach(b=>{const d=b.dataset.d.split(',').map(Number);
  b.addEventListener('pointerdown',e=>{e.preventDefault();tryMove(...d);held=d;repeatAt=performance.now()+260;});
  for(const ev of ['pointerup','pointerleave','pointercancel'])b.addEventListener(ev,()=>{if(held===d)held=null;});});
 // Poteg prsta po labirintu.
 let sw=null;cv.addEventListener('pointerdown',e=>{sw={x:e.clientX,y:e.clientY};});cv.addEventListener('pointerup',e=>{if(!sw)return;const dx=e.clientX-sw.x,dy=e.clientY-sw.y;sw=null;if(Math.max(Math.abs(dx),Math.abs(dy))<20)return;Math.abs(dx)>Math.abs(dy)?tryMove(Math.sign(dx),0):tryMove(0,Math.sign(dy));});
 function drawItem(it,x,y){if(TN_ok(TN_IMG.items)){const s=it.kind==='log'?22:24,fw=TN_IMG.items.naturalWidth/4;c.drawImage(TN_IMG.items,TN_ITEM[it.kind]*fw,0,fw,TN_IMG.items.naturalHeight,x-s/2,y-s/2,s,s);return;}c.save();c.translate(x,y);
  if(it.kind==='log'){c.fillStyle='#8a5d33';c.fillRect(-10,-4,20,8);c.fillStyle='#d8b77a';c.beginPath();c.arc(10,0,4,0,7);c.fill();}
  else if(it.kind==='bread'){c.fillStyle='#c48a45';c.beginPath();c.ellipse(0,0,10,7,0,0,7);c.fill();c.strokeStyle='#8a5a2a';c.beginPath();c.moveTo(-4,-4);c.lineTo(-2,2);c.moveTo(2,-4);c.lineTo(4,2);c.stroke();}
  else if(it.kind==='cherries'){c.strokeStyle='#5c7a2e';c.lineWidth=2;c.beginPath();c.moveTo(-4,2);c.quadraticCurveTo(0,-10,6,-9);c.moveTo(5,3);c.lineTo(6,-9);c.stroke();c.fillStyle='#c0262d';c.beginPath();c.arc(-4,4,5,0,7);c.arc(5,5,5,0,7);c.fill();}
  else if(it.kind==='jug'){c.fillStyle='#a8683a';c.beginPath();c.ellipse(0,3,8,8,0,0,7);c.fill();c.fillRect(-4,-9,8,8);c.strokeStyle='#a8683a';c.lineWidth=2;c.beginPath();c.arc(8,1,4,-1.4,1.4);c.stroke();}
  c.restore();}
 function frame(now){if(!running)return;const dt=Math.min(.1,(now-last)/1000);last=now;
  if(!ended){fuel-=dt;if(fuel<=0){fuel=0;lose();}if(held&&now>repeatAt){tryMove(...held);repeatAt=now+130;}}
  p.dx+=(p.x-p.dx)*Math.min(1,dt*18);p.dy+=(p.y-p.dy)*Math.min(1,dt*18);
  c.fillStyle='#0b0907';c.fillRect(0,0,cv.width,cv.height);
  // Ploščice: različica je odvisna od lege, zato se vzorec med igro ne spreminja.
  const tiles=TN_ok(TN_IMG.floor)&&TN_ok(TN_IMG.wall),tw=tiles?TN_IMG.floor.naturalWidth/4:0;
  for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const v=(x*7+y*13)%9,k=v<6?0:v-5;
   if(maze[y][x]){if(tiles)c.drawImage(TN_IMG.wall,k*tw,0,tw,tw,x*TILE,y*TILE,TILE,TILE);else{const g=(v%5)*4;c.fillStyle=`rgb(${74+g},${68+g},${60+g})`;c.fillRect(x*TILE,y*TILE,TILE,TILE);}}
   else{if(tiles)c.drawImage(TN_IMG.floor,k*tw,0,tw,tw,x*TILE,y*TILE,TILE,TILE);else{c.fillStyle=(x+y)%2?'#3a2e24':'#362a21';c.fillRect(x*TILE,y*TILE,TILE,TILE);}
    // Senca ob steni (globina): zgornji in levi rob tal ob steni je temnejši.
    if(maze[y-1]?.[x]){const g=c.createLinearGradient(0,y*TILE,0,y*TILE+9);g.addColorStop(0,'rgba(10,6,3,.55)');g.addColorStop(1,'rgba(10,6,3,0)');c.fillStyle=g;c.fillRect(x*TILE,y*TILE,TILE,9);}
    if(maze[y][x-1]){const g=c.createLinearGradient(x*TILE,0,x*TILE+6,0);g.addColorStop(0,'rgba(10,6,3,.4)');g.addColorStop(1,'rgba(10,6,3,0)');c.fillStyle=g;c.fillRect(x*TILE,y*TILE,6,TILE);}}}
  // Izhod: zaklenjena loputa s ključem; ko imaš vse zaloge, ključ zasveti.
  const ex=exit.x*TILE+TILE/2,ey=exit.y*TILE+TILE/2,open=carried>=3;
  if(TN_ok(TN_IMG.exit)){const fw=TN_IMG.exit.naturalWidth/2,s=TILE+2;if(open){c.fillStyle='rgba(255,200,90,'+(.25+.12*Math.sin(now/200))+')';c.beginPath();c.arc(ex,ey,TILE*.85,0,7);c.fill();}c.drawImage(TN_IMG.exit,open?fw:0,0,fw,TN_IMG.exit.naturalHeight,ex-s/2,ey-s/2,s,s);}
  else{c.fillStyle=open?'#e7c66a':'#7a6a40';c.beginPath();c.arc(ex-5,ey,6,0,7);c.fill();c.fillRect(ex,ey-2,11,4);c.fillRect(ex+7,ey,3,6);}
  for(const it of items)drawItem(it,it.x*TILE+TILE/2,it.y*TILE+TILE/2);
  // Igralec z baklo: smer zadnjega koraka, med hojo se menjata koraka.
  const px=p.dx*TILE+TILE/2,py=p.dy*TILE+TILE/2,moving=Math.abs(p.x-p.dx)+Math.abs(p.y-p.dy)>.04||(!!held&&!ended);
  if(TN_ok(TN_IMG.hero)){const H=TN_IMG.hero,fw=H.naturalWidth/3,fh=H.naturalHeight/4,h=38,w=h*fw/fh,col=moving?(Math.floor(now/140)%2?0:2):1;
   c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(px,py+10,8,3,0,0,7);c.fill();
   c.drawImage(H,col*fw,p.face*fh,fw,fh,px-w*26.2/50,py+11-h,w,h);}
  else{c.fillStyle='#6e8052';c.fillRect(px-6,py-4,12,12);c.fillStyle='#c79b6d';c.beginPath();c.arc(px,py-8,5,0,7);c.fill();c.fillStyle='#ffb347';c.beginPath();c.ellipse(px+8,py-10,3,5+Math.sin(now/80),0,0,7);c.fill();}
  // Tema: svetloba bakle se z gorivom manjša.
  const r=36+fuel/MAX_FUEL*120+Math.sin(now/90)*3,gr=c.createRadialGradient(px,py,r*.35,px,py,r);gr.addColorStop(0,'rgba(5,4,3,0)');gr.addColorStop(1,'rgba(5,4,3,.97)');c.fillStyle=gr;c.fillRect(0,0,cv.width,cv.height);
  const pct=Math.ceil(fuel/MAX_FUEL*10);
  // HUD prepišemo le, ko se vsebina spremeni (ne v vsaki sličici).
  const h=Tr('<span>Zaloge <b>')+carried+Tr(' / 3</b></span><span class="torch-bar" aria-label="Bakla ')+Math.round(fuel)+' sekund">'+'<i></i>'.repeat(pct)+'</span>'+(performance.now()<hudMsgUntil?'<em>'+hudMsg+'</em>':'');
  if(h!==frame.hud)hud.innerHTML=frame.hud=h;
  raf=requestAnimationFrame(frame);}
 raf=requestAnimationFrame(frame);
 function stop(){running=false;cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);document.removeEventListener('keyup',ku);}
 return stop;
}
