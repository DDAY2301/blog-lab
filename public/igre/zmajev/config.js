'use strict';
const CFG={speed:220,accel:1600,drag:1900,jump:-430,flap:-340,gravity:1000,coyote:100,buffer:100,invincible:1600};
const LEVELS=[
{name:'Stara Ljubljana',sub:'Od streh proti krošnjam',width:1900,rows:6,palette:['#152e2a','#25453b','#53705a','#d2935e','#aab57c'],theme:'town',hazards:0},
{name:'Grajski gozd',sub:'Pod kostanjevimi krošnjami',width:2200,rows:7,palette:['#101f25','#19382e','#385443','#b8a65e','#8dae69'],theme:'forest',hazards:1},
{name:'Strmo pobočje',sub:'Pogum med skalami',width:2000,rows:8,palette:['#242b36','#3e4650','#687060','#bc9766','#9dab78'],theme:'hill',hazards:2},
{name:'Plečnikove Šance',sub:'Po sledeh starih zidov',width:2300,rows:7,palette:['#242d2b','#3b4d40','#68735b','#bcaf83','#9cbb80'],theme:'arches',hazards:3},
{name:'Ljubljanski grad',sub:'Še zadnji skok do vrat',width:2450,rows:7,palette:['#262b39','#404655','#737567','#d3b184','#c3bb79'],theme:'castle',hazards:3},
{name:'Gornji trg',sub:'Po strehah do sv. Florijana',width:2050,rows:6,palette:['#293a30','#4d6250','#83916c','#c99c72','#d9cf9d'],theme:'town',hazards:0,city:true,gaps:1,gapWidth:82,shortcuts:[1,3]},
{name:'Mestni trg',sub:'Med arkadami do vodnjaka',width:2250,rows:7,palette:['#293b35','#5b6b56','#8d9a74','#bfa07a','#ded1aa'],theme:'arches',hazards:0,city:true,gaps:2,gapWidth:90,shortcuts:[0,4]},
{name:'Stari trg',sub:'Balkoni starega mesta',width:2150,rows:7,palette:['#344238','#586d51','#8d9874','#c7906e','#ddd0a0'],theme:'town',hazards:0,city:true,gaps:2,gapWidth:96,shortcuts:[2,4]},
{name:'Prešernov trg',sub:'Trije mostovi do pesnika',width:2350,rows:6,palette:['#2b4239','#5b7163','#9fa47b','#d09478','#ded4b1'],theme:'arches',hazards:0,city:true,gaps:3,gapWidth:84,shortcuts:[1,3]},
{name:'Tržnica',sub:'Med stojnicami in stebri',width:2450,rows:8,palette:['#2a4135','#5f7958','#9fa274','#bf9d70','#e4d5a6'],theme:'arches',hazards:0,city:true,gaps:2,gapWidth:102,shortcuts:[0,2,4]}
];
const CHAPTERS=[{name:'Vzpon na grad',start:0,end:5,map:'journeyMap',grid:'levels'},{name:'Raziskovanje Ljubljane',start:5,end:10,map:'cityMap',grid:'cityLevels'}];
const stageNumber=index=>String(index+1).padStart(2,'0');
function loadSave(){try{return JSON.parse(localStorage.getItem('zmajev-vzpon-v1'))||{levels:{},sound:false,effects:true}}catch{return{levels:{},sound:false,effects:true}}}
let SAVE=loadSave();SAVE.levels=SAVE.levels||{};let storageOK=true;
function save(){try{localStorage.setItem('zmajev-vzpon-v1',JSON.stringify(SAVE))}catch{storageOK=false}const el=document.getElementById('saveStatus');if(el)el.textContent=typeof tr==='function'?tr(storageOK?'Napredek se shranjuje samodejno':'Shranjevanje ni na voljo — igra ostaja igriva'):(storageOK?'Napredek se shranjuje samodejno':'Shranjevanje ni na voljo — igra ostaja igriva')}

// Approved fixed stage backdrops, in stage order.
const STAGE_BACKGROUNDS=["assets/backgrounds/01-stara-ljubljana.webp", "assets/backgrounds/02-grajski-gozd.webp", "assets/backgrounds/03-strmo-pobocje.webp", "assets/backgrounds/04-plecnikove-sance.webp", "assets/backgrounds/05-grajsko-dvorisce.webp", "assets/backgrounds/06-gornji-trg.webp", "assets/backgrounds/07-mestni-trg.webp", "assets/backgrounds/08-stari-trg.webp", "assets/backgrounds/09-presernov-trg.webp", "assets/backgrounds/10-trznica.webp"];
