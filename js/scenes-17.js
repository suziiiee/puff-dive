// Background scenery for levels 160 to 169: Legend's End, the last stretch before the Heart of the Ocean.
// 160 Legend's Gate: two giant statues holding up an arch, gold glinting
function drawLegendGate(){
  const x=wrapX(200-bgx*.15,VW+300)-150;ctx.fillStyle='rgba(60,80,130,.55)';
  for(const s of[-1,1]){ctx.fillRect(x+s*90-18,FLOOR-300,36,300);ctx.beginPath();ctx.arc(x+s*90,FLOOR-320,22,0,7);ctx.fill()}
  ctx.fillRect(x-120,FLOOR-345,240,26);ctx.fillStyle='rgba(255,210,63,'+(.4+.3*Math.sin(t*2))+')';ctx.beginPath();ctx.arc(x,FLOOR-332,9,0,7);ctx.fill();
}
// 161 Ink Storm: ink clouds rolling under a storm
function drawInkStorm(){stormSky(.6);inkPuffs(5,.25);bolt(wrapX(90-bgx*.1,VW),boltA(4.1,1),5)}
// 162 Shock Tide: waves of light rolling along the water
function drawShockTide(){
  for(let k=0;k<3;k++){const y=150+k*150,o=wrapX(t*120+k*100,VW+200)-100;ctx.strokeStyle='rgba(255,240,120,.35)';ctx.lineWidth=3;ctx.beginPath();for(let x=o-100;x<o+100;x+=8)ctx.lineTo(x,y+(rnd()-.5)*10);ctx.stroke()}
  for(let i=0;i<4;i++)spark(wrapX(i*90-bgx*.3,VW),FLOOR-60,boltA(2.5,i*.7)*.8);
}
// 163 Topsy Trench: an upside-down trench, rocks hanging from above in the dark
function drawTopsyTrench(){abyssSnow();
  const o=wrapX(bgx*.25,80);for(let x=-o,i=0;x<VW+80;x+=80,i++)hangCoral(x+30,90+((i*53)%4)*40,'rgba(60,50,100,.55)');
}
// 164 Whirlwind Reef: storms above, spirals of sand and leaves below
function drawWhirlwind(){stormSky(.5);
  for(let k=0;k<2;k++){const cx=wrapX(k*200+80-bgx*.25,VW+200)-100;ctx.fillStyle='rgba(220,200,150,.5)';for(let i=0;i<20;i++){const h=i*12,a=t*4+i*.6;ctx.beginPath();ctx.arc(cx+Math.cos(a)*(10+h*.25),FLOOR-h,2.5,0,7);ctx.fill()}}
}
// 165 Kraken's Return: the Kraken's arms reaching in from the edges, sharks circling
function drawKrReturn(){farSharks(1);
  ctx.strokeStyle='rgba(140,50,120,.45)';ctx.lineCap='round';
  for(let i=0;i<3;i++){const y=150+i*160;ctx.lineWidth=24;ctx.beginPath();ctx.moveTo(VW+30,y);ctx.quadraticCurveTo(VW-80+Math.sin(t+i)*30,y-40,VW-100+Math.sin(t*1.3+i)*40,y+30);ctx.stroke()}
}
// 166 Thunder Eels: eels in the dark lit up by lightning
function drawThunderEels(){
  const a=boltA(2.7,0);for(let k=0;k<3;k++)farEel(wrapX(k*130+t*60-bgx*.1,VW+160)-40,160+k*120,140,'rgba(150,190,80,1)',.25+a*.6);
  bolt(wrapX(250-bgx*.1,VW),a,5);
}
// 167 Last Lagoon: a calm, glowing lagoon with lily pads on the surface and fireflies
function drawLastLagoon(){
  for(let k=0;k<5;k++){const x=wrapX(k*80-bgx*.3,VW+80)-40;ctx.fillStyle='rgba(80,180,110,.6)';ctx.beginPath();ctx.ellipse(x,SURF+6,26,8,0,.3,6.0);ctx.lineTo(x,SURF+6);ctx.fill()}
  for(let i=0;i<10;i++){const x=wrapX(i*41-bgx*.2+Math.sin(t+i)*10,VW),y=140+(i*67)%380+Math.cos(t*.8+i)*10;ctx.fillStyle='rgba(255,240,140,'+(.4+.4*Math.sin(t*3+i))+')';ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill()}
}
// 168 Edge of Legends: the end of the map, a glowing horizon and an old compass
function drawEdgeLegends(){
  const g=ctx.createLinearGradient(VW-120,0,VW,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(220,220,255,.3)');ctx.fillStyle=g;ctx.fillRect(VW-120,0,120,VH);
  const x=wrapX(150-bgx*.1,VW+200)-100,y=FLOOR-110;ctx.strokeStyle='rgba(230,220,180,.5)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(x,y,60,0,7);ctx.stroke();
  ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t*.7)*.6);ctx.fillStyle='rgba(255,90,90,.7)';ctx.beginPath();ctx.moveTo(0,-50);ctx.lineTo(8,0);ctx.lineTo(-8,0);ctx.fill();ctx.fillStyle='rgba(230,220,180,.6)';ctx.beginPath();ctx.moveTo(0,50);ctx.lineTo(8,0);ctx.lineTo(-8,0);ctx.fill();ctx.restore();
}
// 169 The Leviathan: an enormous beast with kraken arms, eel crackle and serpent coils, all in one
function drawLeviathan(){
  const cx=VW*.7,cy=260+Math.sin(t*.5)*12;
  ctx.strokeStyle='rgba(60,30,50,.55)';ctx.lineWidth=40;ctx.lineCap='round';ctx.beginPath();for(let x=-40;x<=cx;x+=10)ctx.lineTo(x,FLOOR-60+Math.sin(x*.03+t)*30);ctx.stroke();
  ctx.strokeStyle='rgba(110,40,80,.5)';for(let i=0;i<5;i++){ctx.lineWidth=22;ctx.beginPath();ctx.moveTo(cx,cy+40);ctx.quadraticCurveTo(cx-60+i*40+Math.sin(t+i)*30,cy+140,cx-120+i*70,FLOOR+10);ctx.stroke()}
  ctx.fillStyle='rgba(70,30,60,.75)';ctx.beginPath();ctx.ellipse(cx,cy,100,80,0,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,70,70,'+(.6+.3*Math.sin(t*2))+')';ctx.beginPath();ctx.ellipse(cx-34,cy,14,9,-.3,0,7);ctx.ellipse(cx+34,cy,14,9,.3,0,7);ctx.fill();
  spark(cx-90,cy-30,boltA(1.7,0));spark(cx+90,cy-30,boltA(1.7,.8));
}
