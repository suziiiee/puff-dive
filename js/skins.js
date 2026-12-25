// Fish colours: which colour the puffer wears for how many pearls it has collected.
// Fish colours: the puffer changes colour on every 5th pearl of a run (5, 10, 15 ...).
// Add a row to add another colour; keep them in increasing `at` order. `hue` rows cycle through the rainbow.
const SKINS=[
  {at:0, name:'Gold',    spark:'255,250,220',body:'#ffd23f',shade:'#f0ad2a',belly:'#fff1b0',fin:'#f4a63a',spike:'#e8952c',spot:'#c27a1c',mouth:'#b5651d'},
  {at:5, name:'Pink',    spark:'255,170,215',body:'#ff8fc8',shade:'#f06aac',belly:'#ffe3f1',fin:'#f77ab6',spike:'#e45c9e',spot:'#c0407e',mouth:'#a83470'},
  {at:10,name:'Purple',  spark:'200,160,255',body:'#b07cff',shade:'#9058e8',belly:'#ece0ff',fin:'#a06af5',spike:'#7f45d6',spot:'#5e2fae',mouth:'#4f2596'},
  {at:15,name:'Ocean',   spark:'150,210,255',body:'#6cc4ff',shade:'#3f9ee8',belly:'#e0f3ff',fin:'#4fb0f5',spike:'#2f86d6',spot:'#1f5f9e',mouth:'#1d4f86'},
  {at:20,name:'Mint',    spark:'150,255,210',body:'#7ef0c0',shade:'#4fd3a0',belly:'#e6fff4',fin:'#5fdcae',spike:'#38b98a',spot:'#238064',mouth:'#1d6b54'},
  {at:25,name:'Fire',    spark:'255,170,120',body:'#ff7a4d',shade:'#e8552c',belly:'#ffe2d0',fin:'#ff6a3a',spike:'#d9481f',spot:'#a8330f',mouth:'#8f2a0c'},
  {at:30,name:'Silver',  spark:'235,240,250',body:'#dfe6ee',shade:'#b7c3cf',belly:'#ffffff',fin:'#c8d2dc',spike:'#9aa8b6',spot:'#6f7d8c',mouth:'#5a6674'},
  {at:35,name:'Midnight',spark:'160,170,255',body:'#3a3f8f',shade:'#2a2e6e',belly:'#8f95e0',fin:'#4a50a8',spike:'#25285e',spot:'#ffd23f',mouth:'#ffd23f'},
  {at:40,name:'Lime',    spark:'210,255,140',body:'#b8f04a',shade:'#94d02a',belly:'#f2ffd8',fin:'#a0e03a',spike:'#7ab820',spot:'#4f8a12',mouth:'#3f700e'},
  {at:45,name:'Ruby',    spark:'255,140,160',body:'#e8324f',shade:'#c01c38',belly:'#ffd6de',fin:'#d82a46',spike:'#a8142e',spot:'#7a0c20',mouth:'#6a0a1a'},
  {at:50,name:'Ice',     spark:'220,250,255',body:'#bff0ff',shade:'#8fd8f0',belly:'#ffffff',fin:'#a8e6fa',spike:'#6cc0e0',spot:'#3f8fb8',mouth:'#2f7090'},
  {at:55,name:'Peach',   spark:'255,210,180',body:'#ffb48a',shade:'#f0946a',belly:'#fff0e6',fin:'#ffa070',spike:'#e08050',spot:'#b05a30',mouth:'#904a28'},
  {at:60,name:'Emerald', spark:'140,255,180',body:'#2ed47a',shade:'#1fae60',belly:'#d8ffe8',fin:'#26c06c',spike:'#169050',spot:'#0e6a3a',mouth:'#0a5a30'},
  {at:65,name:'Galaxy',  spark:'255,170,240',body:'#3a2a8a',shade:'#2a1e6a',belly:'#a890f0',fin:'#5a40c0',spike:'#ff9fd0',spot:'#ffffff',mouth:'#ff9fd0'},
  {at:70,name:'Rainbow', spark:'255,255,255',hue:1}
];
let pearls=0;
const skinIdx=()=>{let i=0;SKINS.forEach((k,j)=>{if(pearls>=k.at)i=j});return i};
const skin=()=>{const k=SKINS[skinIdx()];if(!k.hue)return k;const h=(t*90)%360,c=(d,l)=>'hsl('+((h+d)%360)+',90%,'+l+'%)';
  return {...k,body:c(0,65),shade:c(30,55),belly:c(60,92),fin:c(120,60),spike:c(180,50),spot:c(240,40),mouth:c(270,35)}};
