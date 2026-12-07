'use strict';
// Shared by DOM controls and gameplay; keep pointer ownership per finger.
const MobilePlay={
 pointers:new Map(),mode:'swipe',swipe:null,
 direction(dx,dy,previous){
  const ax=Math.abs(dx),ay=Math.abs(dy);if(Math.max(ax,ay)<14)return null;
  const horizontal=previous==='left'||previous==='right',vertical=previous==='up'||previous==='down';
  const useX=horizontal?ax>=ay*.8:vertical?ax>ay*1.25:ax>=ay;
  return useX?(dx<0?'left':'right'):(dy<0?'up':'down');
 },
 beginSwipe(id,x,y){if(this.swipe)return false;this.swipe={id,x,y,key:null};this.setPointer(id,null);return true},
 moveSwipe(id,x,y){const s=this.swipe;if(!s||s.id!==id)return;let dx=x-s.x,dy=y-s.y;const distance=Math.hypot(dx,dy);if(distance>48){s.x=x-dx*48/distance;s.y=y-dy*48/distance;dx=x-s.x;dy=y-s.y}s.dx=dx;s.dy=dy;s.key=this.direction(dx,dy,s.key);this.setPointer(id,s.key);this.paintSwipe(dx,dy)},
 airDirection(){const s=this.swipe;if(!s)return null;return Math.abs(s.dx||0)<12?0:(s.dx<0?-1:1)},
 airVelocity(velocity,axis,dt){const target=axis*CFG.speed,rate=axis===0?1000:velocity*axis<0?3600:2400,step=rate*Math.min(dt,.04);return velocity<target?Math.min(target,velocity+step):Math.max(target,velocity-step)},
 endSwipe(id){if(this.swipe?.id!==id)return;this.swipe=null;this.releasePointer(id);this.paintSwipe()},
 paintSwipe(dx=0,dy=0){const zone=document.getElementById('swipeZone');if(!zone)return;zone.classList.toggle('active',!!this.swipe);if(!this.swipe)return;const bounds=zone.getBoundingClientRect(),length=Math.hypot(dx,dy),ratio=length>30?30/length:1;zone.style.setProperty('--anchor-x',(this.swipe.x-bounds.left)+'px');zone.style.setProperty('--anchor-y',(this.swipe.y-bounds.top)+'px');zone.style.setProperty('--thumb-x',(dx*ratio)+'px');zone.style.setProperty('--thumb-y',(dy*ratio)+'px')},
 fullscreenActive(){return !!(document.fullscreenElement||document.webkitFullscreenElement||this.expanded)},
 refreshFullscreen(){const active=this.fullscreenActive();document.body.classList.toggle('expanded-view',active);for(const b of document.querySelectorAll('[data-fullscreen]')){const label=tr(this.expanded?'Zapri povečavo':active?'Zapri cel zaslon':'Cel zaslon');b.setAttribute('aria-label',label);b.setAttribute('title',label);b.setAttribute('aria-pressed',String(active));b.textContent=(active?'✕ ':'⛶ ')+label}},
 async toggleFullscreen(){
  if(this.expanded){this.expanded=false;document.body.classList.remove('expanded-view')}
  else try{if(this.fullscreenActive()){const exit=document.exitFullscreen||document.webkitExitFullscreen;await exit.call(document)}else{const enter=document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen;if(!enter)throw new Error('unsupported');await enter.call(document.documentElement)}}catch{if(document.body.classList.contains('playing')){this.expanded=true;document.body.classList.add('expanded-view')}else document.getElementById('fullscreenStatus').textContent=tr('Cel zaslon v tem brskalniku ni na voljo.')}
  this.refreshFullscreen();this.schedule()
 },
 refreshMode(){document.body.classList.toggle('swipe-controls',this.mode==='swipe');for(const b of document.querySelectorAll('[data-control-mode]'))b.setAttribute('aria-pressed',String(b.dataset.controlMode===this.mode))},
 setMode(mode){this.mode=mode==='buttons'?'buttons':'swipe';clearInput();SAVE.controlMode=this.mode;save();this.refreshMode();this.schedule()},
 isMobile(){return window.matchMedia('(pointer: coarse)').matches||window.innerWidth<=1000},
 setPointer(id,key){if(key==='jump'&&!touch.jump)this.jumpQueued=true;this.pointers.set(id,key);this.syncPointers()},
 releasePointer(id){this.pointers.delete(id);this.syncPointers()},
 syncPointers(){for(const key of Object.keys(touch))touch[key]=[...this.pointers.values()].includes(key);for(const b of document.querySelectorAll('[data-key]'))b.classList.toggle('pressed',touch[b.dataset.key])},
 consumeJump(){const queued=this.jumpQueued;this.jumpQueued=false;return !!queued},
 clearPointers(){this.swipe=null;this.paintSwipe();this.jumpQueued=false;this.pointers.clear();this.syncPointers()},
 ladder(ladders,x,bottom,up,mobile){return ladders.filter(l=>Math.abs(x-l.x)<(mobile?42:25)&&bottom>=l.top-8&&bottom<=l.bottom+12&&(up?bottom>l.top+2:bottom<l.bottom-5)).sort((a,b)=>Math.abs(x-a.x)-Math.abs(x-b.x))[0]},
 dimensions(mobile,width,height){return mobile?{width:Math.max(480,Math.round(460*width/Math.max(1,height))),height:460}:{width:960,height:600}},
 sync(){
  const mobile=this.isMobile(),portrait=mobile&&window.innerHeight>window.innerWidth;
  document.body.classList.toggle('mobile-game',mobile);document.body.classList.toggle('portrait-game',portrait);
  if(typeof scene!=='undefined'&&scene?.player){const blocked=portrait;if(blocked!==scene.orientationBlocked){const prior=scene.orientationBlocked;scene.orientationBlocked=blocked;if(prior!==undefined||blocked)clearInput();if(blocked)scene.physics.pause();else if(!scene.paused&&!scene.stopped)scene.physics.resume()}}
  if(typeof GAME==='undefined'||!GAME||portrait)return;
  const box=document.getElementById('game').getBoundingClientRect(),size=this.dimensions(mobile,box.width,box.height);
  const parentChanged=GAME.scale.getParentBounds();
  if(GAME.scale.width!==size.width||GAME.scale.height!==size.height)GAME.scale.setGameSize(size.width,size.height);
  else if(parentChanged)GAME.scale.refresh();
 },
 schedule(){cancelAnimationFrame(this.frame);this.frame=requestAnimationFrame(()=>this.sync())},
 init(){
  this.mode=SAVE.controlMode==='buttons'?'buttons':'swipe';this.refreshMode();
  for(const b of document.querySelectorAll('[data-control-mode]'))b.onclick=()=>this.setMode(b.dataset.controlMode);
  const zone=document.getElementById('swipeZone');
  zone.addEventListener('pointerdown',e=>{if(this.mode!=='swipe'||!scene?.player||scene.paused||scene.stopped||scene.orientationBlocked)return;e.preventDefault();if(this.beginSwipe(e.pointerId,e.clientX,e.clientY)){zone.setPointerCapture(e.pointerId);this.paintSwipe()}});
  zone.addEventListener('pointermove',e=>{if(this.swipe?.id!==e.pointerId)return;e.preventDefault();this.moveSwipe(e.pointerId,e.clientX,e.clientY)});
  for(const event of ['pointerup','pointercancel','lostpointercapture'])zone.addEventListener(event,e=>{if(this.swipe?.id===e.pointerId){e.preventDefault();this.endSwipe(e.pointerId)}});
  for(const b of document.querySelectorAll('[data-key]')){
   b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);this.setPointer(e.pointerId,b.dataset.key)});
   for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,e=>{e.preventDefault();this.releasePointer(e.pointerId)});
  }
  window.addEventListener('resize',()=>this.schedule());window.addEventListener('orientationchange',()=>this.schedule());
  new ResizeObserver(()=>this.schedule()).observe(document.getElementById('game'));
  document.getElementById('fullscreenPlay').onclick=()=>{start(0);if(!this.fullscreenActive())this.toggleFullscreen();else this.schedule()};
  for(const b of document.querySelectorAll('[data-fullscreen]'))b.onclick=()=>this.toggleFullscreen();
  for(const event of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(event,()=>{this.refreshFullscreen();this.schedule()});
  this.refreshFullscreen();
  this.sync();
 }
};
