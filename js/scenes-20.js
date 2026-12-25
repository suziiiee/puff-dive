// Background scenery for levels 190 to 199: The Lightless Deep. Almost nothing to see but small lights in the dark.
// 190 Lights Out: a row of distant lamps blinking out one by one
function drawLightsOut(){abyssSnow();
  for(let i=0;i<6;i++){const x=wrapX(i*70-bgx*.08,VW+70)-35,on=Math.sin(t*.8-i*.9)>-.2;ctx.fillStyle='rgba(255,230,150,'+(on?.6:.08)+')';ctx.beginPath();ctx.arc(x,200,5,0,7);ctx.fill()}
}
// 191 Firefly Trench: little lights drifting in the dark
function drawFireflyTrench(){
  for(let i=0;i<16;i++){const x=wrapX(i*37-bgx*.2+Math.sin(t*.7+i)*14,VW),y=100+(i*83)%440+Math.cos(t*.9+i)*12,a=.3+.5*Math.max(0,Math.sin(t*2+i*1.3));
    ctx.fillStyle='rgba(255,240,120,'+a+')';ctx.beginPath();ctx.arc(x,y,2.5,0,7);ctx.fill()}
}
// 192 Anglerfish Alley: lures bobbing in the dark, a faint toothy shape behind each one
function drawAnglers(){farSharks(1);
  for(let k=0;k<3;k++){const x=wrapX(k*140+60-bgx*.15,VW+140)-70,y=180+k*120+Math.sin(t+k)*10;
    ctx.fillStyle='rgba(40,40,60,.5)';ctx.beginPath();ctx.ellipse(x+30,y+30,34,24,0,0,7);ctx.fill();ctx.strokeStyle='rgba(60,60,80,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+20,y+8);ctx.quadraticCurveTo(x+10,y-10,x,y);ctx.stroke();
    const g=ctx.createRadialGradient(x,y,1,x,y,18);g.addColorStop(0,'rgba(255,230,120,.9)');g.addColorStop(1,'rgba(255,230,120,0)');ctx.fillStyle=g;ctx.fillRect(x-18,y-18,36,36)}
}
// 193 Ghost Kelp: pale see-through kelp swaying
function drawGhostKelp(){
  ctx.strokeStyle='rgba(180,255,220,.22)';ctx.lineWidth=8;ctx.lineCap='round';
  for(let k=0;k<6;k++){const x=wrapX(k*65-bgx*.25,VW+65)-30;ctx.beginPath();ctx.moveTo(x,FLOOR);for(let y=FLOOR;y>FLOOR-300+k*20;y-=20)ctx.lineTo(x+Math.sin(y*.03+t*1.5+k)*14,y);ctx.stroke()}
}
// 194 Blind Caverns: a jagged roof and drops of water glinting as they fall
function drawBlindCaves(){caveWalls('rgba(20,24,30,.8)');
  for(let i=0;i<6;i++){const x=wrapX(i*61-bgx*.25,VW),y=SURF+50+wrapX(t*120+i*90,FLOOR-SURF-50);ctx.fillStyle='rgba(160,220,255,.6)';ctx.fillRect(x,y,2,6)}
}
// 195 Glimmer Maze: faint glowing maze walls in the distance
function drawGlimmerMaze(){
  const o=wrapX(bgx*.12,60);ctx.strokeStyle='rgba(180,120,255,'+(.18+.08*Math.sin(t*2))+')';ctx.lineWidth=3;ctx.beginPath();
  for(let x=-o,i=Math.floor(bgx*.12/60);x<VW+60;x+=60,i++)for(let j=0;j<8;j++){const y=90+j*60;if((i*7+j*3)%3===0){ctx.moveTo(x,y);ctx.lineTo(x+60,y)}else if((i*5+j)%4===0){ctx.moveTo(x,y);ctx.lineTo(x,y+60)}}
  ctx.stroke();
}
// 196 Shadow Gears: dark gears with a thin glowing rim
function drawShadowGears(){
  for(let k=0;k<3;k++){const x=wrapX(k*140+50-bgx*.15,VW+160)-80,y=200+k*120,r=36+k*10;gear(x,y,r,t*(k%2?-.4:.4),'rgba(30,28,24,.8)');
    ctx.strokeStyle='rgba(255,170,70,.35)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r*.55,0,7);ctx.stroke()}
}
// 197 Dark Stars: a few faint stars blinking in the black
function drawDarkStars(){twinkle(.25);shootStar(5.3,0,120)}
// 198 The Last Light: one far light pulsing on the horizon
function drawLastLight(){abyssSnow();
  const x=wrapX(280-bgx*.03,VW+100)-50,y=FLOOR-140,a=.5+.3*Math.sin(t*1.5);
  const g=ctx.createRadialGradient(x,y,2,x,y,90);g.addColorStop(0,'rgba(255,250,230,'+a+')');g.addColorStop(1,'rgba(255,250,230,0)');ctx.fillStyle=g;ctx.fillRect(x-90,y-90,180,180);
}
// 199 The Abyss King: a vast throne in the dark, two red eyes watching
function drawAbyssThrone(){
  const x=VW*.6,y=FLOOR;ctx.fillStyle='rgba(40,10,24,.6)';
  ctx.beginPath();ctx.moveTo(x-120,y);ctx.lineTo(x-110,y-260);ctx.lineTo(x-80,y-320);ctx.lineTo(x-40,y-270);ctx.lineTo(x,y-340);ctx.lineTo(x+40,y-270);ctx.lineTo(x+80,y-320);ctx.lineTo(x+110,y-260);ctx.lineTo(x+120,y);ctx.fill();
  const b=Math.sin(t*.9)>.95?.1:1;ctx.fillStyle='rgba(255,60,90,'+(.55+.3*Math.sin(t*2))*b+')';
  ctx.beginPath();ctx.ellipse(x-26,y-200,12,5,.2,0,7);ctx.ellipse(x+26,y-200,12,5,-.2,0,7);ctx.fill();
}
