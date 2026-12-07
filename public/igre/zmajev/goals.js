'use strict';
// These monuments are separate from Art.dragon and never alter the player sprite.
const GOAL_LABELS=['KIP ZMAJA','GOZDNI KAŽIPOT','OPAZOVALNI STOLP','KAMNITA VRATA','GRAJSKA VRATA','SV. FLORIJAN','ROBBOV VODNJAK','HERKULOV VODNJAK','PREŠERNOV SPOMENIK','VHOD V TRŽNICO'];
const GOAL_HINTS=[
 'Označeni kip zmaja je cilj te stopnje.',
 'Poišči lesen kažipot GRAD ↑ na vrhu poti.',
 'Opazovalni stolp označuje cilj te stopnje.',
 'Pridi do kamnitih vrat na najvišji ploščadi.',
 'Sledi lestvam navzgor. Zlata zastava označuje cilj.',
 'Vrata sv. Florijana označujejo cilj na vrhu poti.',
 'Poišči Robbov vodnjak na najvišji ploščadi.',
 'Herkulov vodnjak označuje konec raziskovanja Starega trga.',
 'Pridi do Prešernovega spomenika na vrhu poti.',
 'Pot zaključi pri vhodu v pokrito tržnico.'
];
const GoalArt={
 canvas(index){
  const canvas=document.createElement('canvas');canvas.width=144;canvas.height=184;const c=canvas.getContext('2d');c.imageSmoothingEnabled=false;
  const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
  const poly=(points,color)=>{c.fillStyle=color;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()};
  const line=(points,color,width=2)=>{c.strokeStyle=color;c.lineWidth=width;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()};
  const stone='#86836b',light='#c6b995',shadow='#555d4d',moss='#708557';
  const masonry=(x,y,w,h)=>{rect(x,y,w,h,stone);rect(x,y,5,h,light);rect(x,y,w,4,light);rect(x+w-5,y+4,5,h-4,shadow);for(let yy=y+14;yy<y+h;yy+=15){rect(x+5,yy,w-10,2,'#666d59');rect(x+8+((yy-y)%30?2:10),yy-12,2,12,'#676b58')}rect(x+8,y+h-9,9,3,moss)};
  if(index>=5){
 if(index===5){masonry(25,61,94,117);poly([[19,62],[72,24],[125,62]],light);poly([[31,58],[72,34],[113,58]],'#a99c80');rect(68,10,7,20,shadow);rect(61,15,21,5,shadow);rect(58,120,30,58,'#243b30');poly([[58,120],[61,110],[72,104],[85,112],[88,120]],'#243b30');rect(63,125,20,53,'#805b3d');rect(71,125,3,53,'#b99a66');rect(21,177,102,7,light);for(const x of [33,103]){rect(x,72,8,101,'#d8c6a0');rect(x-2,70,12,5,light)}}
 if(index===6||index===7){rect(13,169,118,9,shadow);rect(20,158,104,13,light);rect(29,148,86,13,stone);rect(23,145,98,5,'#e1d4b0');rect(50,131,44,17,light);if(index===6){poly([[68,16],[76,16],[83,132],[61,132]],light);rect(68,16,4,112,'#e4d7b3');for(const x of [37,70,103]){rect(x-6,116,12,14,light);rect(x-8,130,16,18,stone);rect(x-4,132,4,23,'#9ebdc0');rect(x-7,120,2,2,shadow)}}else{masonry(54,111,37,24);rect(64,73,16,38,light);rect(61,47,22,28,light);rect(64,34,17,15,'#d7c7a5');rect(60,50,6,34,stone);rect(80,49,6,23,stone);rect(62,99,7,16,light);rect(77,99,7,16,light);rect(90,53,6,63,'#756b51');rect(87,48,12,13,'#756b51')}}
 if(index===8){masonry(38,128,69,47);rect(28,173,89,11,light);rect(33,122,79,8,light);rect(55,59,27,44,'#47715a');poly([[55,59],[61,50],[78,50],[84,61]],'#47715a');rect(61,36,17,16,'#62866a');rect(54,98,10,26,'#325444');rect(73,98,10,26,'#325444');rect(49,64,7,30,'#47715a');rect(82,63,7,30,'#47715a');rect(83,14,14,13,'#78946e');poly([[87,28],[98,31],[103,66],[85,66]],'#678a67');line([[88,31],[76,22],[66,18]],'#86a77c',4);line([[65,17],[58,12],[51,15]],'#a5b887',3)}
 if(index===9){rect(13,176,118,8,shadow);rect(19,168,106,10,light);for(const x of [25,62,101]){masonry(x,65,15,103);rect(x-4,61,23,7,light);rect(x-3,162,21,7,light)}rect(17,50,110,13,light);poly([[12,50],[72,18],[132,50]],'#a9603b');poly([[22,47],[72,25],[122,47]],'#cf8a52');rect(52,90,39,76,'#203d30');rect(57,90,4,76,'#d5c49d');rect(85,90,4,76,'#d5c49d')}
 }else if(index===0){
   // Stone plinth and a patinated, slender Dragon Bridge-inspired sculpture.
   rect(24,177,99,7,shadow);masonry(37,141,73,37);rect(31,136,85,8,light);rect(34,144,79,4,'#a49e7d');rect(43,151,4,23,'#99987a');
   // Long curling tail, well apart from the rounded animated player anatomy.
   line([[76,126],[62,131],[48,128],[40,121],[30,117],[22,120]],'#315c4b',9);
   line([[76,123],[62,128],[49,125],[42,118],[31,115],[23,118]],'#689a74',4);
   // Two splayed wings with angular membranes and visible ribs.
   poly([[74,105],[58,48],[17,23],[22,41],[10,55],[30,51],[28,77],[47,68],[53,94],[65,86]],'#325f4d');
   poly([[69,97],[54,52],[23,34],[29,49],[20,59],[37,55],[36,70],[50,65],[57,86]],'#729d73');
   line([[71,99],[24,32]],'#a4bd84',3);line([[65,89],[28,52]],'#507e5c',2);line([[66,89],[42,69]],'#507e5c',2);
   poly([[75,101],[77,73],[105,41],[118,39],[113,48],[121,60],[108,59],[110,74],[96,73],[95,88],[84,86]],'#294e43');
   poly([[80,92],[82,74],[109,45],[104,59],[98,58],[98,72],[90,71],[90,83]],'#5e8d68');
   line([[78,98],[111,43]],'#8eb180',3);
   // Muscular upright torso, narrow curved neck and pointed crocodilian head.
   poly([[64,134],[61,119],[66,103],[78,91],[88,93],[94,111],[91,126],[82,137]],'#3e7656');
   poly([[69,130],[68,113],[77,100],[85,101],[88,118],[81,132]],'#75a375');
   poly([[80,103],[80,87],[86,75],[91,63],[89,50],[95,40],[107,42],[112,51],[110,58],[101,58],[100,67],[97,80],[91,92],[91,107]],'#427d59');
   poly([[86,91],[89,77],[97,64],[96,52],[100,45],[105,48],[104,59],[102,72],[96,86]],'#92b383');
   poly([[95,41],[104,36],[114,39],[122,46],[116,49],[128,53],[124,59],[113,57],[108,53],[100,52]],'#79a67a');
   rect(110,44,5,3,'#173d33');rect(119,53,7,2,'#274f40');rect(121,50,2,2,'#254d3e');
   poly([[95,42],[93,30],[99,35],[101,42]],'#b0c58c');poly([[105,38],[108,29],[111,38]],'#a4bd87');
   poly([[90,60],[84,61],[88,66]],'#b2c58a');poly([[86,73],[80,76],[85,80]],'#b2c58a');
   // Separate paws resting firmly on the top of the plinth.
   poly([[76,121],[71,132],[63,134],[61,138],[77,138],[85,126]],'#315f4b');
   poly([[88,117],[97,128],[102,132],[100,138],[85,138],[86,133],[92,131],[83,124]],'#548d63');
   rect(64,135,12,2,'#9ab783');rect(87,135,13,2,'#9ab783');
   line([[91,86],[102,88],[111,84]],'#3a7151',5);line([[91,84],[102,86],[110,82]],'#9dbb86',2);
  }else if(index===1){
   // A real wooden sign rather than a miniature castle. Text is drawn by Phaser.
   rect(68,68,12,108,'#554d31');rect(68,68,4,108,'#a09156');rect(76,71,4,104,'#3e452d');
   poly([[22,55],[111,55],[128,73],[111,91],[22,91]],'#4d472e');
   poly([[21,51],[110,51],[128,69],[110,87],[21,87]],'#a08b51');
   rect(24,54,84,3,'#d3bc7a');rect(23,82,86,4,'#6c653b');line([[30,63],[46,61]],'#8a7846');line([[91,76],[108,74]],'#8a7846');
   rect(28,59,3,3,'#413c29');rect(104,59,3,3,'#413c29');
   const fern=(x,y,flip)=>{line([[x,y],[x+flip*5,y-25]],'#7c9c58',2);for(let j=0;j<5;j++){const yy=y-5-j*4;line([[x+flip*2,yy],[x-flip*(8-j),yy-5]],'#a3b775',2);line([[x+flip*2,yy],[x+flip*(12-j),yy-6]],'#527f4b',3)}};
   for(const [x,f]of [[41,-1],[53,1],[93,-1],[108,1]])fern(x,179,f);
   rect(29,180,87,4,'#697d47');rect(62,177,24,4,'#414f31');
  }else if(index===2){
   // A solid masonry lookout tower with an open stone observation gallery.
   masonry(37,66,73,111);
   rect(31,174,85,10,'#8e8c78');rect(28,180,91,4,shadow);
   rect(42,72,6,98,'#b6ac90');rect(103,72,7,102,'#535e54');
   // Staggered joints make the stone blocks readable at game resolution.
   for(let y=84,row=0;y<172;y+=16,row++){
    rect(44,y,59,2,'#646c60');
    for(let x=47+(row%2)*13;x<103;x+=26)rect(x,y-13,2,13,'#697165');
   }
   // Narrow recessed windows and a dark arched entrance.
   rect(66,85,13,24,'#263e35');rect(64,83,17,3,light);rect(66,108,15,3,'#a79f83');
   rect(63,148,20,29,'#263e35');poly([[63,148],[67,141],[78,141],[83,148]],'#263e35');
   rect(59,149,4,28,light);rect(83,149,4,28,'#a39d81');
   // Stone cornice, gallery piers, open sight lines and parapet.
   masonry(29,62,90,12);rect(25,59,98,6,'#c8bb99');
   for(const x of [35,68,102]){masonry(x,25,9,35);rect(x-2,23,13,4,light)}
   rect(36,50,76,9,'#999c84');rect(34,48,80,4,'#d1c3a1');
   for(let x=41;x<109;x+=14)rect(x,53,7,6,'#5f7161');
   // Flat crenellated stone crown, rather than a timber roof.
   masonry(25,13,98,12);rect(22,22,104,5,'#c6b995');
   for(const x of [25,50,75,100]){masonry(x,2,16,14);rect(x,1,16,3,'#d2c6a6')}
   for(const [x,y]of [[39,164],[94,169],[31,177]]){rect(x,y,9,4,moss);rect(x+3,y-3,5,3,'#8d9f65')}
  }else if(index===3){
   // Rounded stone arch with individual wedge-shaped voussoirs.
   masonry(17,90,23,84);masonry(105,90,23,84);
   rect(13,169,31,9,'#aca184');rect(101,169,31,9,'#aca184');
   rect(14,90,29,7,light);rect(102,90,29,7,light);
   const point=(radius,angle)=>[Math.round((72+Math.cos(angle)*radius)/2)*2,Math.round((91+Math.sin(angle)*radius)/2)*2];
   // A stepped two-pixel silhouette keeps the curve in the game's pixel style.
   for(let block=0;block<11;block++){
    const from=Math.PI+block*Math.PI/11+.012,to=Math.PI+(block+1)*Math.PI/11-.012;
    const wedge=[];for(let j=0;j<=5;j++)wedge.push(point(55,from+(to-from)*j/5));
    for(let j=5;j>=0;j--)wedge.push(point(33,from+(to-from)*j/5));
    poly(wedge,['#aba58b','#bdb193','#a49f87'][block%3]);
    const rim=[];for(let j=0;j<=5;j++)rim.push(point(55,from+(to-from)*j/5));
    for(let j=5;j>=0;j--)rim.push(point(51,from+(to-from)*j/5));poly(rim,'#d3c4a1');
   }
   // Slightly projecting central keystone above the open passage.
   poly([[66,34],[78,34],[77,60],[67,60]],'#d5c6a6');rect(66,34,12,4,'#e2d1ac');
   rect(12,178,120,6,shadow);rect(15,175,114,5,'#bfb08c');
   for(const [x,y]of [[18,157],[109,160],[15,175],[117,170]]){rect(x,y,8,4,moss);rect(x+3,y-3,5,4,'#8d9f65')}

  }
  return canvas;
 },
 install(scene,index){const key='stage-goal-'+index;if(!scene.textures.exists(key))scene.textures.addCanvas(key,this.canvas(index));return key}
};
