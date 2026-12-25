// Drawing each frame: water and scenery, sea floor, obstacles, pearls, bubbles,
// the fish, the score bar and the level banner.
const SCENES=[drawShallows,drawKelpForest,drawTrench,drawWreck,drawBlossom,drawRainbow,drawHurricane,drawAurora,drawIce,drawCosmic,
  drawVolcano,drawJelly,drawCity,drawCandy,drawTreasure,drawShrooms,drawWhirl,drawLanterns,drawNeon,drawDragon,
  drawCastle,drawSandstorm,drawPirate,drawToxic,drawTurtles,drawMine,drawPenguins,drawMangrove,drawEels,drawSharks,
  drawTemple,drawBeach,drawGlowBay,drawKraken,drawBubbleWorks,drawMoon,drawRobot,drawAlien,drawGalaxy,drawPalace,
  drawLibrary,drawCarnival,drawClams,drawGeysers,drawOctopus,drawWhale,drawLighthouse,drawClocks,drawRainy,drawFortress,
  drawHighway,drawFireworks,drawLilyPond,drawOasis,drawMusic,drawSnowGlobe,drawRocket,drawAutumn,drawPaperBoats,drawFalls,
  drawFireflies,drawDino,drawHive,drawClouds,drawPixel,drawDolphins,drawToys,drawBalloons,drawInk,drawSkyIslands,
  drawDiamonds,drawBamboo,drawChess,drawComets,drawDreamland,drawCircuit,drawMirror,drawThunder,drawBridge,
  drawTeaParty,drawLavaLamp,drawOrigami,drawRainforest,drawStainedGlass,drawYarn,drawMoonBase,drawKites,drawSunflowers,drawPuzzle,
  drawHarbor,drawRollers,drawRainReef,drawThunderShoals,drawFog,drawSpout,drawWisps,drawGiantWaves,drawStormEye,drawStormGate,
  drawAbyssEdge,drawLanternDive,drawBoneCanyon,drawGlowworms,drawSmokers,drawSpiders,drawEcho,drawRuins,drawMaze,drawAbyssEye,
  drawSharkWatch,drawReefPatrol,drawFinAlley,drawHammerheads,drawToothRocks,drawBaitShoals,drawFeeding,drawNursery,drawGreatGate,drawKingShark,
  drawGauntlet,drawLavaRift,drawCrystalStorm,drawSirenRocks,drawWhirlGate,drawAncientGate,drawThrone,drawStarPath,drawRainbowBridge,drawOceanDoor,
  drawInkReef,drawOctoGarden,drawSquidLights,drawCuttle,drawTentGrove,drawInkwell,drawKrShadows,drawInkWhirl,drawKrDoor,drawKrLair,
  drawSparkGrotto,drawStaticShallows,drawVoltTunnels,drawWhirlCavern,drawChargedKelp,drawThunderPools,drawCopperCaves,drawStormDrain,drawEelHighway,drawEelKing,
  drawTopsy,drawMirrorTide,drawBubbleVents,drawUpsideReef,drawSkyFloor,drawFlipFalls,drawLookingGlass,drawSpinCycle,drawGravityWells,drawSerpentCoil,
  drawLegendGate,drawInkStorm,drawShockTide,drawTopsyTrench,drawWhirlwind,drawKrReturn,drawThunderEels,drawLastLagoon,drawEdgeLegends,drawLeviathan,
  drawIronGate,drawRustPipes,drawSteamWorks,drawPistons,drawBrassLagoon,drawCogCanyon,drawBoiler,drawConveyor,drawFoundry,drawCrabForge,
  drawStarShallows,drawWishWell,drawNightLagoon,drawPinwheels,drawCometTrail,drawConstellations,drawMoonbeam,drawOrbitGarden,drawSupernova,drawStarWhaleSky,
  drawLightsOut,drawFireflyTrench,drawAnglers,drawGhostKelp,drawBlindCaves,drawGlimmerMaze,drawShadowGears,drawDarkStars,drawLastLight,drawAbyssThrone,drawHeart];
function drawBg(){
  const g=ctx.createLinearGradient(0,0,0,FLOOR);g.addColorStop(0,rgb(pal.top));g.addColorStop(.45,rgb(pal.mid));g.addColorStop(1,rgb(pal.bot));
  ctx.fillStyle=g;ctx.fillRect(0,0,VW,VH);
  ctx.fillStyle='rgba(255,255,255,'+pal.ray+')';
  for(let i=0;i<5;i++){const x=i*95-20+Math.sin(t*.4+i)*18;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+46,0);ctx.lineTo(x+150,FLOOR);ctx.lineTo(x+70,FLOOR);ctx.fill()}
  const off=(bgx*.25)%VW;
  ctx.fillStyle=rgb(pal.bot.map(v=>v*.85),.55*Math.max(0,1-deepW()));
  for(let k=0;k<2;k++){ctx.beginPath();ctx.moveTo(k*VW-off,FLOOR);hills.forEach((h,i)=>ctx.quadraticCurveTo(k*VW-off+i*40+20,FLOOR-h-20,k*VW-off+(i+1)*40,FLOOR-h*.6));ctx.lineTo(k*VW-off+VW,FLOOR);ctx.fill()}
  SCENES.forEach((f,i)=>{if(sw[i]>.01){ctx.globalAlpha=sw[i];f();ctx.globalAlpha=1}});
  ctx.fillStyle='rgba(255,255,255,'+(.45-deepW()*.25+sw[4]*.2)+')';
  for(const m of motes){const x=((m.x-bgx*.5)%VW+VW)%VW;ctx.beginPath();ctx.arc(x,m.y+Math.sin(t+m.x)*4,m.r,0,7);ctx.fill()}
  ctx.fillStyle='rgba(220,255,252,'+(.35-deepW()*.2)+')';ctx.beginPath();ctx.moveTo(0,0);
  for(let x=0;x<=VW;x+=10)ctx.lineTo(x,SURF+Math.sin(x*.05+t*2)*4);ctx.lineTo(VW,0);ctx.fill();
}

function drawFloor(){
  ctx.fillStyle=rgb(pal.sand);ctx.fillRect(0,FLOOR,VW,VH-FLOOR);
  ctx.fillStyle=rgb(pal.edge);ctx.fillRect(0,FLOOR,VW,5);
  ctx.strokeStyle=rgb(pal.rip,.5);ctx.lineWidth=2;
  const off=bgx%40;
  for(let x=-off;x<VW+40;x+=40){ctx.beginPath();ctx.moveTo(x,FLOOR+22);ctx.quadraticCurveTo(x+10,FLOOR+16,x+20,FLOOR+22);ctx.stroke()}
  for(const p of pebbles){const x=((p.x-bgx)%VW+VW)%VW;ctx.fillStyle=p.c;ctx.globalAlpha=Math.max(.3,1-deepW()*.7);ctx.beginPath();ctx.ellipse(x,p.y,p.r,p.r*.7,0,0,7);ctx.fill();ctx.globalAlpha=1}
}

function drawKelp(o){
  const b=o.cy-gapDraw(o)/2;
  ctx.fillStyle=rgb(pal.k1);ctx.beginPath();ctx.roundRect(o.x,-20,OW,b+20,[0,0,26,26]);ctx.fill();
  ctx.fillStyle=rgb(pal.k2);ctx.fillRect(o.x+OW-14,-20,10,b);
  ctx.strokeStyle=rgb(pal.k3);ctx.lineWidth=4;ctx.lineCap='round';
  for(let s=0;s<3;s++){ctx.beginPath();const sx=o.x+14+s*17;ctx.moveTo(sx,0);for(let y=0;y<b-10;y+=12)ctx.lineTo(sx+Math.sin(y*.08+t*2+s)*4,y);ctx.stroke()}
  ctx.fillStyle=rgb(pal.k4);
  for(let y=24;y<b-16;y+=30){const l=(y/30|0)%2;ctx.beginPath();ctx.ellipse(l?o.x-4:o.x+OW+4,y,12,6,l?-.5:.5,0,7);ctx.fill()}
  ctx.fillStyle=rgb(pal.k5);ctx.beginPath();ctx.ellipse(o.x+OW/2,b-8,OW/2-6,7,0,0,7);ctx.fill();
  if(sw[4]>.01){ctx.globalAlpha=sw[4];for(let y=40,i=0;y<b-20;y+=46,i++)blossom(i%2?o.x+6:o.x+OW-6,y,7,i%2?'#ffffff':'#ffb3d6');blossom(o.x+OW/2,b-6,9,'#ff8fc8');ctx.globalAlpha=1}
  if(sw[8]>.01){ctx.globalAlpha=sw[8];ctx.fillStyle='rgba(235,250,255,.95)';for(let i=0;i<5;i++){const x=o.x+8+i*12;ctx.beginPath();ctx.moveTo(x-5,b-4);ctx.lineTo(x+5,b-4);ctx.lineTo(x,b+10+(i%2)*9);ctx.fill()}ctx.globalAlpha=1}
  obTrim(o.x,-20,b+20,[0,0,26,26]);
}
// candy-cane stripes (Candy Cove) and neon outlines (Neon Reef) on the obstacles
function obTrim(x,y,h,rad){
  if(sw[13]>.01){ctx.save();ctx.globalAlpha=sw[13]*.75;ctx.beginPath();ctx.roundRect(x,y,OW,h,rad);ctx.clip();ctx.fillStyle='#fff';
    for(let s=y-OW;s<y+h+OW;s+=30){ctx.beginPath();ctx.moveTo(x,s);ctx.lineTo(x+OW,s-26);ctx.lineTo(x+OW,s-14);ctx.lineTo(x,s+12);ctx.fill()}ctx.restore()}
  if(sw[18]>.01){ctx.globalAlpha=sw[18];ctx.strokeStyle=y<0?'#50f0ff':'#ff3fa4';ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(x+1.5,y,OW-3,h,rad);ctx.stroke();ctx.globalAlpha=1}
}

function drawCoral(o){
  const top=o.cy+gapDraw(o)/2,h=FLOOR-top+10;
  ctx.fillStyle=rgb(pal.c1);ctx.beginPath();ctx.roundRect(o.x,top,OW,h,[24,24,0,0]);ctx.fill();
  ctx.fillStyle=rgb(pal.c2);ctx.beginPath();ctx.roundRect(o.x+OW-16,top+10,12,h-10,[6,6,0,0]);ctx.fill();
  ctx.fillStyle=rgb(pal.c3);ctx.beginPath();ctx.roundRect(o.x+5,top+12,7,h-14,4);ctx.fill();
  ctx.fillStyle=rgb(pal.c4);
  for(let i=0;i<6;i++){const y=top+26+((i*37+o.ph*50)%Math.max(30,h-40));ctx.beginPath();ctx.arc(o.x+18+(i*23)%34,y,3+(i%3),0,7);ctx.fill()}
  ctx.fillStyle=rgb(pal.c5);[14,32,50].forEach((dx,i)=>{ctx.beginPath();ctx.arc(o.x+dx,top+4+(i%2)*3,8,0,7);ctx.fill()});
  if(sw[4]>.01){ctx.globalAlpha=sw[4];[12,32,52].forEach((dx,i)=>blossom(o.x+dx,top-2+(i%2)*4,9,['#ffffff','#ffd23f','#c9a7ff'][i]));ctx.globalAlpha=1}
  if(sw[8]>.01){ctx.globalAlpha=sw[8];ctx.fillStyle='#f6fcff';ctx.beginPath();ctx.ellipse(o.x+OW/2,top+2,OW/2+3,9,0,3.14,6.29);ctx.fill();ctx.globalAlpha=1}
  obTrim(o.x,top,h,[24,24,0,0]);
}

function drawBubbleItem(o){
  if(!o.bub||o.bub.got)return;
  const x=o.x+OW/2,y=o.cy+o.bub.off+Math.sin(t*3+o.ph)*4,r=14*(1+Math.sin(t*4)*.06);
  const g=ctx.createRadialGradient(x,y,2,x,y,r*2.2);g.addColorStop(0,'rgba(170,240,255,.45)');g.addColorStop(1,'rgba(170,240,255,0)');ctx.fillStyle=g;ctx.fillRect(x-r*2.2,y-r*2.2,r*4.4,r*4.4);
  bubbleRing(x,y,r,1);
  ctx.fillStyle='#ff5d73';ctx.beginPath();ctx.moveTo(x,y+5);ctx.bezierCurveTo(x-9,y-1,x-5,y-9,x,y-4);ctx.bezierCurveTo(x+5,y-9,x+9,y-1,x,y+5);ctx.fill();
}
function bubbleRing(x,y,r,a){
  ctx.fillStyle='rgba(190,240,255,'+.22*a+')';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
  ctx.strokeStyle='rgba(235,252,255,'+.9*a+')';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,'+.85*a+')';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.arc(x,y,r*.72,3.6,4.4);ctx.stroke();
  ctx.fillStyle='rgba(255,180,240,'+.35*a+')';ctx.beginPath();ctx.arc(x+r*.45,y+r*.45,r*.14,0,7);ctx.fill();
}
function drawShield(){ // the bubble around the fish, with a ring showing time left; flashes in the last 3 seconds
  if(shield<=0)return;
  const a=shield<3&&Math.floor(t*8)%2?.4:1,r=bigR()+14+Math.sin(t*5)*1.5;
  ctx.save();ctx.translate(FX,fish.y);ctx.scale(1+Math.sin(t*6)*.04,1-Math.sin(t*6)*.04);bubbleRing(0,0,r,a);ctx.restore();
  ctx.strokeStyle='rgba(255,210,63,'+a+')';ctx.lineWidth=3;ctx.beginPath();ctx.arc(FX,fish.y,r+5,-1.571,-1.571+6.283*shield/SHIELD);ctx.stroke();
}
function drawHunter(){ // the hunting shark (levels 35-50), facing right, with a red warning while it lines up
  const h=hunt;if(!h)return;const {x,y}=h;
  if(h.ph==='warn'){
    const a=.55+.45*Math.sin(t*16);
    if(h.t>1){ctx.strokeStyle='rgba(255,70,70,'+(.18+.12*a)+')';ctx.lineWidth=30;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(VW,y);ctx.stroke()}
    ctx.fillStyle='rgba(255,60,60,'+a+')';ctx.beginPath();ctx.arc(26,y-44,15,0,7);ctx.fill();
    ctx.font='24px "Lilita One",sans-serif';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText('!',26,y-35);
  }
  const open=h.ph==='lunge'?.35+.3*Math.sin(t*22):h.ph==='gone'?0:.12,wig=Math.sin(t*(h.ph==='warn'?7:16))*.2;
  ctx.save();ctx.translate(x,y);ctx.scale(1.1,1.1);
  ctx.fillStyle='#4e6476';
  ctx.save();ctx.translate(-54,2);ctx.rotate(wig);ctx.beginPath();ctx.moveTo(6,0);ctx.lineTo(-24,-26);ctx.lineTo(-16,0);ctx.lineTo(-24,22);ctx.closePath();ctx.fill();ctx.restore();
  ctx.beginPath();ctx.moveTo(-16,-14);ctx.lineTo(0,-40);ctx.lineTo(18,-15);ctx.fill();
  ctx.fillStyle='#5a1020';ctx.beginPath();ctx.moveTo(32,4);ctx.lineTo(72,0);ctx.lineTo(58,8+open*30);ctx.closePath();ctx.fill();
  ctx.save();ctx.translate(32,4);ctx.rotate(open*.55);
  ctx.fillStyle='#dfe8ee';ctx.beginPath();ctx.moveTo(-90,-2);ctx.quadraticCurveTo(-40,24,26,9);ctx.lineTo(38,-1);ctx.closePath();ctx.fill();
  ctx.fillStyle='#fff';for(let i=0;i<4;i++){const tx=8+i*7;ctx.beginPath();ctx.moveTo(tx,5-i*1.4);ctx.lineTo(tx+3,-2-i*1.2);ctx.lineTo(tx+6,4-i*1.6);ctx.fill()}
  ctx.restore();
  ctx.fillStyle='#6c8496';ctx.beginPath();ctx.moveTo(-58,3);ctx.quadraticCurveTo(-14,-30,48,-13);ctx.quadraticCurveTo(68,-7,72,0);ctx.lineTo(32,4);ctx.closePath();ctx.fill();
  ctx.fillStyle='#fff';for(let i=0;i<5;i++){const tx=38+i*6.5;ctx.beginPath();ctx.moveTo(tx,3.4-i*.7);ctx.lineTo(tx+3,10-i*.9);ctx.lineTo(tx+6,2.8-i*.7);ctx.fill()}
  ctx.strokeStyle='#3c5060';ctx.lineWidth=2;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(12+i*6,-8);ctx.quadraticCurveTo(15+i*6,-2,12+i*6,4);ctx.stroke()}
  ctx.fillStyle='#4e6476';ctx.beginPath();ctx.moveTo(-2,4);ctx.lineTo(-20,26);ctx.lineTo(16,6);ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(48,-6,4.2,0,7);ctx.fill();ctx.fillStyle=h.ph==='warn'?'#111':'#d01818';ctx.beginPath();ctx.arc(49,-6,2.4,0,7);ctx.fill();
  ctx.restore();
}
function drawBomb(o){ // a spiky sea mine on a chain, with a blinking red light
  if(!o.bomb||o.bomb.hit)return;
  const {x,y}=bombPos(o),s=o.bomb.side,ay=o.cy+s*o.g/2;
  ctx.strokeStyle='rgba(70,70,80,.95)';ctx.lineWidth=2;for(let cy=y+s*11;s>0?cy<ay:cy>ay;cy+=s*5){ctx.beginPath();ctx.ellipse(x,cy+s*2,2,3,0,0,7);ctx.stroke()}
  ctx.fillStyle='#2b2f3a';ctx.strokeStyle='#ff8a5c';ctx.lineWidth=3;ctx.lineCap='round';
  for(let i=0;i<8;i++){const a=i*.785+.39;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*9,y+Math.sin(a)*9);ctx.lineTo(x+Math.cos(a)*15,y+Math.sin(a)*15);ctx.stroke()}
  ctx.beginPath();ctx.arc(x,y,11,0,7);ctx.fill();ctx.strokeStyle='rgba(255,110,70,.95)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,11,0,7);ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.arc(x-4,y-4,4,0,7);ctx.fill();
  const on=Math.floor(t*4+o.ph)%2===0,g=ctx.createRadialGradient(x,y,0,x,y,22);g.addColorStop(0,'rgba(255,60,40,'+(on?.55:.3)+')');g.addColorStop(1,'rgba(255,60,40,0)');ctx.fillStyle=g;ctx.fillRect(x-22,y-22,44,44);
  ctx.fillStyle=on?'#ff3b2f':'#7a1a14';ctx.beginPath();ctx.arc(x,y,3.2,0,7);ctx.fill();
}
function drawPearl(o){
  if(!o.pearl||o.pearl.got)return;
  const x=o.x+OW/2,y=o.cy+o.pearl.off,p=1+Math.sin(t*5)*.15;
  ctx.fillStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.arc(x,y,13*p,0,7);ctx.fill();
  const g=ctx.createRadialGradient(x-3,y-3,1,x,y,8);g.addColorStop(0,'#fff');g.addColorStop(1,'#d7d0f0');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,8,0,7);ctx.fill();
}

function drawFish(){
  const r=bigR()*(1+fish.puff*.28),C=skin();
  if(inv>0&&mode==='play'&&Math.floor(t*12)%2)return;
  ctx.save();ctx.translate(FX,fish.y);ctx.rotate(fish.rot);ctx.scale(1,flipS); // upside down past a flip gate
  const wag=Math.sin(t*(mode==='dead'?0:14))*.35;
  ctx.fillStyle=C.fin;ctx.save();ctx.translate(-r+2,0);ctx.rotate(wag);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-14,-10);ctx.lineTo(-11,0);ctx.lineTo(-14,10);ctx.closePath();ctx.fill();ctx.restore();
  if(fish.puff>.05||fish.big>.05){ctx.fillStyle=C.spike;const n=12+Math.round(fish.big*6),L=3+fish.puff*6+fish.big*8;for(let i=0;i<n;i++){const a=i/n*6.283;ctx.beginPath();ctx.moveTo(Math.cos(a-.12)*r,Math.sin(a-.12)*r);ctx.lineTo(Math.cos(a)*(r+L),Math.sin(a)*(r+L));ctx.lineTo(Math.cos(a+.12)*r,Math.sin(a+.12)*r);ctx.fill()}}
  ctx.fillStyle=C.body;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();
  ctx.save();ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.clip();
  ctx.fillStyle=C.shade;ctx.beginPath();ctx.arc(-4,-6,r,0,7);ctx.arc(0,0,r+2,0,7,true);ctx.fill();
  ctx.fillStyle=C.belly;ctx.beginPath();ctx.ellipse(1,r*.55,r*.85,r*.55,0,0,7);ctx.fill();
  ctx.restore();
  ctx.fillStyle=C.spot;[[-5,-9],[-10,-2],[1,-12]].forEach(([x,y])=>{ctx.beginPath();ctx.arc(x*r/R,y*r/R,1.8,0,7);ctx.fill()});
  ctx.fillStyle=C.fin;ctx.beginPath();ctx.ellipse(-2,4,6,3.5,.6+Math.sin(t*10)*.3,0,7);ctx.fill();
  const ex=r*.42,ey=-r*.25;
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ex,ey,5.5,0,7);ctx.fill();
  if(mode==='dead'){ctx.strokeStyle='#08303f';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ex-3,ey-3);ctx.lineTo(ex+3,ey+3);ctx.moveTo(ex+3,ey-3);ctx.lineTo(ex-3,ey+3);ctx.stroke()}
  else{ctx.fillStyle='#08303f';ctx.beginPath();ctx.arc(ex+1.5,ey+.5,2.8,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ex+2.4,ey-.6,1,0,7);ctx.fill()}
  ctx.strokeStyle=C.mouth;ctx.lineWidth=2;ctx.beginPath();ctx.arc(r-2,r*.28,2.6,0,7);ctx.stroke();
  ctx.restore();
}

function fitFont(s,size,max){ // set the font, shrinking it so s fits in max px; returns the size used
  ctx.font=size+'px "Lilita One",sans-serif';const w=ctx.measureText(s).width;
  if(w>max){size=Math.floor(size*max/w);ctx.font=size+'px "Lilita One",sans-serif'}
  return size;
}
function draw(){
  ctx.setTransform(scale,0,0,scale,0,0);
  if(shake>0)ctx.translate((rnd()-.5)*shake*24,(rnd()-.5)*shake*24);
  drawBg();
  for(const o of obs){drawCurrent(o);drawOpenWater(o)}
  for(const o of obs){drawKelp(o);drawCoral(o)}
  drawFloor();
  if(pal.dark>.01){ // deep water: darkness with a glow around the fish
    const d=ctx.createRadialGradient(FX,fish.y,70,FX,fish.y,300);
    const sh=pal.shade.map(Math.round).join(','),fl=sw[3]*(Math.sin(t*13)*Math.sin(t*3.1)>.75?.25:0);
    d.addColorStop(0,'rgba('+sh+',0)');d.addColorStop(1,'rgba('+sh+','+Math.min(.9,pal.dark+fl)+')');
    ctx.fillStyle=d;ctx.fillRect(0,0,VW,VH);
  }
  if(Math.max(flash(),zap())>0){ctx.fillStyle='rgba(230,240,255,.35)';ctx.fillRect(0,0,VW,VH)}
  drawLamp();
  for(const o of obs){drawGate(o);drawVolt(o);drawCrusher(o);drawSpinner(o);drawPearl(o);drawBubbleItem(o);drawBomb(o);drawBottle(o);drawJellyItem(o);drawTurtle(o);drawMover(o)}
  for(const o of obs)drawInkCloud(o);
  drawHunter();drawBoss();drawFlipTint();
  for(const p of parts){
    const a=Math.min(1,p.life*2);
    if(p.k==='b'){ctx.strokeStyle='rgba(255,255,255,'+a*.8+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.stroke()}
    else if(p.k==='x'){const q=1-p.life/.5;ctx.strokeStyle='rgba(255,200,90,'+(1-q)+')';ctx.lineWidth=6*(1-q)+1;ctx.beginPath();ctx.arc(p.x,p.y,10+q*60,0,7);ctx.stroke();ctx.fillStyle='rgba(255,240,200,'+(1-q)*.6+')';ctx.beginPath();ctx.arc(p.x,p.y,24*(1-q),0,7);ctx.fill()}
    else if(p.k==='g'){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a+p.life*8);ctx.fillStyle='rgba(170,240,200,'+a+')';ctx.beginPath();ctx.moveTo(-4,-3);ctx.lineTo(5,-1);ctx.lineTo(-1,4);ctx.fill();ctx.restore()}
    else if(p.k==='s'){ctx.fillStyle='rgba('+(p.c||'255,250,220')+','+a+')';ctx.beginPath();ctx.arc(p.x,p.y,2.5,0,7);ctx.fill()}
    else{fitFont(p.s,15,VW-16);const hw=ctx.measureText(p.s).width/2,x=Math.max(hw+8,Math.min(VW-hw-8,p.x));ctx.textAlign='center';ctx.lineWidth=3.5;ctx.strokeStyle='rgba(6,54,74,'+a+')';ctx.strokeText(p.s,x,p.y);ctx.fillStyle='rgba(255,210,63,'+a+')';ctx.fillText(p.s,x,p.y)}
  }
  drawRide();drawFish();drawShield();drawPuffMeter();
  if(mode!=='ready'){
    ctx.font='54px "Lilita One",sans-serif';ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=8;ctx.strokeStyle='#06364a';
    ctx.strokeText(score,VW/2,98);ctx.fillStyle='#fff';ctx.fillText(score,VW/2,98);
    for(let i=0;i<LIVES;i++){const hx=22+i*26,hy=SURF+22;ctx.save();ctx.translate(hx,hy);ctx.beginPath();ctx.moveTo(0,6);ctx.bezierCurveTo(-12,-2,-7,-12,0,-5);ctx.bezierCurveTo(7,-12,12,-2,0,6);ctx.closePath();
      ctx.lineWidth=3;ctx.strokeStyle='#06364a';ctx.stroke();ctx.fillStyle=i<lives?'#ff5d73':'rgba(255,255,255,.25)';ctx.fill();ctx.restore()}
    if(shield>0){const bx=22+LIVES*26+8,by=SURF+21;bubbleRing(bx,by,11,1);ctx.font='20px "Lilita One",sans-serif';ctx.textAlign='left';ctx.lineWidth=5;ctx.strokeStyle='#06364a';const st=Math.ceil(shield)+'s';ctx.strokeText(st,bx+17,by+7);ctx.fillStyle='#bff0ff';ctx.fillText(st,bx+17,by+7);ctx.textAlign='center'}
    const lt='Level '+level+(level<LV.length?'  ·  '+lvlGaps+'/'+GOAL:'')+'  ·  Pearls '+pearls+(SKINS[skinIdx()+1]?'/'+SKINS[skinIdx()+1].at:'');
    fitFont(lt,18,VW-20);ctx.lineWidth=5;ctx.strokeText(lt,VW/2,126);ctx.fillStyle='#ffd23f';ctx.fillText(lt,VW/2,126);
  }
  if(banner){
    const a=Math.min(1,banner.life*2,(2.4-banner.life)*4);
    ctx.globalAlpha=Math.max(0,a);ctx.textAlign='center';ctx.lineJoin='round';ctx.strokeStyle='#06364a';
    if(banner.tip){ // hints: a small strip under the score bar, so the fish stays visible
      ctx.fillStyle='rgba(6,54,74,.55)';ctx.beginPath();ctx.roundRect(24,138,VW-48,44,12);ctx.fill();
      ctx.lineWidth=fitFont(banner.a,18,VW-60)*.22;ctx.strokeText(banner.a,VW/2,157);ctx.fillStyle=lv().bc||'#ffd23f';ctx.fillText(banner.a,VW/2,157);
      ctx.lineWidth=fitFont(banner.b,13,VW-60)/4;ctx.strokeText(banner.b,VW/2,175);ctx.fillStyle='#fff';ctx.fillText(banner.b,VW/2,175);
    }else{
    ctx.lineWidth=fitFont(banner.a,48,VW-24)*.19;ctx.strokeText(banner.a,VW/2,250);ctx.fillStyle=lv().bc||'#ffd23f';ctx.fillText(banner.a,VW/2,250);
    ctx.lineWidth=fitFont(banner.b,24,VW-24)/4;ctx.strokeText(banner.b,VW/2,284);ctx.fillStyle='#fff';ctx.fillText(banner.b,VW/2,284);}
    ctx.globalAlpha=1;
  }
}
