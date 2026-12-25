// Background scenery for levels 140 to 149: Eel Caverns. Cave walls, sparks and coiling eels.
function caveWalls(c){ // jagged cave roof and walls
  const o=wrapX(bgx*.25,60);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-o,0);
  for(let x=-o,i=Math.floor(bgx*.25/60);x<VW+60;x+=60,i++)ctx.lineTo(x+30,SURF+20+((i*37)%5)*14);ctx.lineTo(VW+60,0);ctx.fill();
}
function farEel(x,y,len,c,a){ // a long eel wriggling past
  ctx.strokeStyle=c;ctx.lineCap='round';ctx.lineWidth=10;ctx.globalAlpha*=a;ctx.beginPath();
  for(let i=0;i<=16;i++){const f=i/16;ctx.lineTo(x-f*len,y+Math.sin(f*8-t*5)*12)}ctx.stroke();
  ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x+4,y+Math.sin(-t*5)*12,10,7,0,0,7);ctx.fill();ctx.globalAlpha/=a;
}
function spark(x,y,a){if(a<=0)return;ctx.strokeStyle='rgba(255,245,150,'+a+')';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y);for(let i=0;i<4;i++)ctx.lineTo(x+(i%2?8:-8)+Math.sin(t*30+i)*3,y+i*10+10);ctx.stroke()}
// 140 Spark Grotto: cave walls with crackling crystals
function drawSparkGrotto(){caveWalls('rgba(30,40,50,.6)');
  for(let k=0;k<4;k++){const x=wrapX(k*100+30-bgx*.3,VW+100)-50;ctx.fillStyle='rgba(220,200,90,.45)';ctx.beginPath();ctx.moveTo(x-10,FLOOR);ctx.lineTo(x,FLOOR-40-k*8);ctx.lineTo(x+10,FLOOR);ctx.fill();spark(x,FLOOR-110,boltA(2.3,k*.6))}
}
// 141 Static Shallows: sunny water with eels poking out of the sand and tiny sparks
function drawStaticShallows(){
  for(let k=0;k<5;k++){const x=wrapX(k*80+20-bgx*.4,VW+80)-40,h=30+Math.sin(t*2+k)*14;ctx.strokeStyle='rgba(120,140,60,.7)';ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,FLOOR);ctx.quadraticCurveTo(x+8,FLOOR-h/2,x+Math.sin(t*3+k)*6,FLOOR-h);ctx.stroke();
    ctx.fillStyle='#ffe14d';ctx.beginPath();ctx.arc(x+Math.sin(t*3+k)*6+2,FLOOR-h-2,1.8,0,7);ctx.fill()}
  for(let i=0;i<6;i++)spark(wrapX(i*70-bgx*.2,VW),140+i*60,boltA(1.9,i*.3)*.6);
}
// 142 Volt Tunnels: round tunnel rings with lights racing along them
function drawVoltTunnels(){abyssSnow();
  for(let k=0;k<3;k++){const x=wrapX(k*140-bgx*.35,VW+140)-70;ctx.strokeStyle='rgba(120,180,80,.3)';ctx.lineWidth=10;ctx.beginPath();ctx.ellipse(x,310,60,270,0,0,7);ctx.stroke();
    const a=(t*3+k)%6.28;ctx.fillStyle='rgba(200,255,120,.8)';ctx.beginPath();ctx.arc(x+Math.cos(a)*60,310+Math.sin(a)*270,5,0,7);ctx.fill()}
}
// 143 Whirl Cavern: a big slow spiral in the cave water
function drawWhirlCavern(){caveWalls('rgba(20,40,60,.6)');
  const cx=wrapX(220-bgx*.1,VW+240)-120,cy=330;ctx.strokeStyle='rgba(120,210,240,.25)';ctx.lineWidth=5;
  for(let k=0;k<3;k++){ctx.beginPath();for(let a=0;a<10;a+=.15){const r=6+a*18;ctx.lineTo(cx+Math.cos(-a-t*1.5+k*2.1)*r,cy+Math.sin(-a-t*1.5+k*2.1)*r*.6)}ctx.stroke()}
}
// 144 Charged Kelp: tall kelp strands with glowing bulbs that flicker in turn
function drawChargedKelp(){
  for(let k=0;k<6;k++){const x=wrapX(k*65-bgx*.35,VW+65)-30;ctx.strokeStyle='rgba(60,130,60,.5)';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(x,FLOOR);for(let y=FLOOR;y>SURF+60;y-=20)ctx.lineTo(x+Math.sin(y*.03+t+k)*10,y);ctx.stroke();
    for(let j=0;j<3;j++){const y=FLOOR-100-j*130,on=Math.floor(t*3-j+k)%3===0;ctx.fillStyle=on?'rgba(230,255,90,.95)':'rgba(140,160,60,.6)';ctx.beginPath();ctx.arc(x+Math.sin(y*.03+t+k)*10,y,on?7:5,0,7);ctx.fill()}}
}
// 145 Thunder Pools: rock pools under a storm, lightning hitting the water
function drawThunderPools(){stormSky(.4);
  for(let k=0;k<3;k++){const x=wrapX(k*140-bgx*.3,VW+140)-70;ctx.fillStyle='rgba(60,70,80,.55)';ctx.beginPath();ctx.ellipse(x,FLOOR,70,26,0,3.14,6.29);ctx.fill();ctx.fillStyle='rgba(140,200,230,.4)';ctx.beginPath();ctx.ellipse(x,FLOOR-6,50,8,0,0,7);ctx.fill()}
  bolt(wrapX(120-bgx*.1,VW),boltA(3.7,0),5);
}
// 146 Copper Caves: copper pipes and coils along the cave walls, sparking at the joints
function drawCopperCaves(){caveWalls('rgba(60,40,25,.6)');
  ctx.strokeStyle='rgba(200,120,60,.55)';ctx.lineWidth=8;const o=wrapX(bgx*.3,120);
  for(let x=-o;x<VW+120;x+=120){ctx.beginPath();ctx.moveTo(x,FLOOR);ctx.lineTo(x,FLOOR-180);ctx.lineTo(x+60,FLOOR-180);ctx.lineTo(x+60,FLOOR-90);ctx.stroke();
    ctx.lineWidth=3;for(let i=0;i<5;i++){ctx.beginPath();ctx.ellipse(x,FLOOR-40-i*10,9,4,0,0,7);ctx.stroke()}ctx.lineWidth=8;spark(x+60,FLOOR-190,boltA(2.1,x*.01))}
}
// 147 Storm Drain: a huge grate with water pouring through
function drawStormDrain(){
  const x=wrapX(200-bgx*.2,VW+260)-130;ctx.fillStyle='rgba(50,60,70,.55)';ctx.beginPath();ctx.arc(x,300,120,0,7);ctx.fill();
  ctx.strokeStyle='rgba(120,140,150,.6)';ctx.lineWidth=6;for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(x+i*30,300-Math.sqrt(14400-(i*30)**2));ctx.lineTo(x+i*30,300+Math.sqrt(14400-(i*30)**2));ctx.stroke()}
  ctx.strokeStyle='rgba(200,230,255,.3)';ctx.lineWidth=2;for(let i=0;i<8;i++){const yy=wrapX(t*200+i*40,240);ctx.beginPath();ctx.moveTo(x-100+i*25,180+yy);ctx.lineTo(x-100+i*25,195+yy);ctx.stroke()}
}
// 148 Eel Highway: eels streaming past in lanes like traffic
function drawEelHighway(){caveWalls('rgba(20,30,50,.6)');
  for(let k=0;k<4;k++){const d=k%2?1:-1,x=wrapX(k*90+t*90*d-bgx*.1,VW+200)-40;ctx.save();if(d<0){ctx.translate(VW,0);ctx.scale(-1,1)}farEel(d<0?VW-x:x,150+k*100,120,'rgba(110,150,60,1)',.45);ctx.restore()}
}
// 149 Eel King's Den: a giant crowned eel coiled in its cave, eyes glowing, crackling
function drawEelKing(){caveWalls('rgba(20,30,20,.7)');
  const cx=VW*.65,cy=330;ctx.strokeStyle='rgba(60,110,60,.55)';ctx.lineWidth=40;ctx.lineCap='round';ctx.beginPath();
  for(let a=0;a<10;a+=.1){const r=150-a*11;ctx.lineTo(cx+Math.cos(a+t*.3)*r,cy+Math.sin(a+t*.3)*r*.7)}ctx.stroke();
  const hx=cx+Math.cos(10+t*.3)*40,hy=cy-120+Math.sin(t)*8;ctx.fillStyle='rgba(70,130,70,.8)';ctx.beginPath();ctx.ellipse(hx,hy,40,26,0,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,210,63,.9)';ctx.beginPath();ctx.moveTo(hx-24,hy-22);for(let i=0;i<5;i++){ctx.lineTo(hx-24+i*12+6,hy-44);ctx.lineTo(hx-24+i*12+12,hy-24)}ctx.fill();
  ctx.fillStyle='#ffe14d';ctx.beginPath();ctx.arc(hx+14,hy-4,6,0,7);ctx.fill();spark(hx-40,hy+20,boltA(1.3,0));spark(hx+40,hy+20,boltA(1.3,.6));
}
