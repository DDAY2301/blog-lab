'use strict';
// Decorative mascot beside the intro uses the unchanged playable character.
Art.poster=function(){
 const mascot=document.getElementById('introDragon'),m=mascot.getContext('2d');m.imageSmoothingEnabled=false;m.clearRect(0,0,mascot.width,mascot.height);Art.dragon(m,50,64,1.8,0,'idle');
 const canvas=document.getElementById('poster'),g=canvas.getContext('2d'),artwork=new Image();
 g.imageSmoothingEnabled=false;
 artwork.onload=()=>{
  const w=canvas.width,h=canvas.height,scale=Math.max(w/artwork.width,h/artwork.height);
  g.clearRect(0,0,w,h);g.drawImage(artwork,(w-artwork.width*scale)/2,(h-artwork.height*scale)/2,artwork.width*scale,artwork.height*scale);
  // A gameplay-sized figure on the foreground platform, beside the first ladder.
  Art.dragon(g,Math.round(w*.38),Math.round(h*.723-16*.8),.8,0,'idle');
 };
 artwork.onerror=()=>{g.drawImage(Art.background(1,canvas.width,canvas.height),0,0)};
 artwork.src='assets/menu/ljubljana-ascent.webp';
};
