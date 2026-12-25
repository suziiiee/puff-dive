// Background scenery for levels 110 to 119: Shark Territory. Distant sharks cruise behind every level.
function sharkShape(x,y,s,dir){ctx.save();ctx.translate(x,y);ctx.scale(s*dir,s);ctx.beginPath();ctx.moveTo(-40,0);ctx.quadraticCurveTo(-10,-14,30,-4);ctx.lineTo(44,-14);ctx.lineTo(40,0);ctx.lineTo(44,12);ctx.lineTo(30,4);ctx.quadraticCurveTo(-10,12,-40,0);
  ctx.moveTo(-6,-9);ctx.lineTo(4,-24);ctx.lineTo(12,-8);ctx.fill();ctx.restore()}
function farSharks(n){ctx.fillStyle='rgba(20,40,60,.3)';for(let k=0;k<n;k++){const d=k%2?1:-1,x=wrapX(k*170+t*25*d-bgx*.1,VW+160)-80;sharkShape(x,160+k*110+Math.sin(t*.6+k)*12,.8,d)}}
// 110 Shark Watch: a diving cage hanging on a rope
function drawSharkWatch(){farSharks(2);
  const x=wrapX(240-bgx*.2,VW+200)-100,y=200+Math.sin(t*.8)*10;ctx.strokeStyle='rgba(200,210,220,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,y-50);ctx.stroke();
  ctx.strokeStyle='rgba(180,190,200,.7)';ctx.lineWidth=3;ctx.strokeRect(x-40,y-50,80,100);for(let i=1;i<5;i++){ctx.beginPath();ctx.moveTo(x-40+i*16,y-50);ctx.lineTo(x-40+i*16,y+50);ctx.stroke()}
}
// 111 Reef Patrol: little schools of fish swimming in tight groups
function drawReefPatrol(){farSharks(2);
  for(let g=0;g<3;g++){const cx=wrapX(g*140-bgx*.3-t*20,VW+140)-70,cy=140+g*140;ctx.fillStyle=['rgba(255,220,90,.8)','rgba(120,200,255,.8)','rgba(255,140,160,.8)'][g];
    for(let i=0;i<9;i++){const x=cx+(i%3)*16+Math.sin(t*3+i)*2,y=cy+(i/3|0)*12;ctx.beginPath();ctx.ellipse(x,y,6,3,0,0,7);ctx.moveTo(x+5,y);ctx.lineTo(x+10,y-3);ctx.lineTo(x+10,y+3);ctx.fill()}}
}
// 112 Fin Alley: dorsal fins slicing along the surface
function drawFinAlley(){farSharks(1);
  for(let k=0;k<3;k++){const x=wrapX(k*130-bgx*.4-t*50,VW+130)-65;ctx.fillStyle='rgba(60,80,100,.7)';ctx.beginPath();ctx.moveTo(x,SURF+6);ctx.lineTo(x+10,SURF-18);ctx.lineTo(x+26,SURF+6);ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+26,SURF+6);ctx.lineTo(x+60,SURF+8);ctx.stroke()}
}
// 113 Hammerhead Hall: hammerhead sharks gliding past
function drawHammerheads(){
  ctx.fillStyle='rgba(30,50,70,.35)';for(let k=0;k<3;k++){const d=k%2?1:-1,x=wrapX(k*150+t*30*d-bgx*.12,VW+160)-80,y=150+k*130+Math.sin(t*.7+k)*10;
    sharkShape(x,y,.9,d);ctx.save();ctx.translate(x,y);ctx.scale(d,1);ctx.fillRect(-44,-14,8,28);ctx.restore()}
}
// 114 Tooth Rocks: jagged white rocks like teeth along the bed
function drawToothRocks(){farSharks(2);
  const o=wrapX(bgx*.5,40),k0=Math.floor(bgx*.5/40);ctx.fillStyle='rgba(235,230,220,.55)';ctx.beginPath();
  for(let x=-o,k=k0;x<VW+40;x+=40,k++){const h=30+((k*31)%5)*14;ctx.moveTo(x,FLOOR);ctx.lineTo(x+20,FLOOR-h);ctx.lineTo(x+40,FLOOR)}ctx.fill();
}
// 115 Sharkbait Shoals: fishing lines dangling hooks with bait
function drawBaitShoals(){farSharks(2);
  for(let k=0;k<3;k++){const x=wrapX(k*120+50-bgx*.25,VW+120)-60,L=160+k*70+Math.sin(t+k)*10;ctx.strokeStyle='rgba(230,230,230,.5)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,L);ctx.stroke();
    ctx.strokeStyle='rgba(200,200,210,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x+5,L+6,6,3.14,.4,true);ctx.stroke();ctx.fillStyle='rgba(255,140,70,.8)';ctx.beginPath();ctx.ellipse(x+10,L+10,6,3,.5,0,7);ctx.fill()}
}
// 116 Feeding Grounds: clouds of krill swirling
function drawFeeding(){farSharks(3);
  ctx.fillStyle='rgba(255,150,170,.6)';for(let c=0;c<3;c++){const cx=wrapX(c*130+60-bgx*.2,VW+130)-65,cy=180+c*120;
    for(let i=0;i<24;i++){const a=i*.9+t*(c%2?.8:-.8),r=10+(i*13%30);ctx.fillRect(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.6,2,2)}}
}
// 117 Shark Nursery: egg cases tucked in the weed and baby sharks wiggling about
function drawNursery(){
  for(let k=0;k<4;k++){const x=wrapX(k*95+30-bgx*.5,VW+95)-47;ctx.strokeStyle='rgba(80,150,80,.6)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,FLOOR);ctx.quadraticCurveTo(x+Math.sin(t+k)*10,FLOOR-60,x+4,FLOOR-110);ctx.stroke();
    ctx.fillStyle='rgba(120,80,40,.7)';ctx.beginPath();ctx.ellipse(x+8,FLOOR-70,6,12,.3,0,7);ctx.fill()}
  ctx.fillStyle='rgba(120,150,180,.6)';for(let k=0;k<3;k++){const x=wrapX(k*120-bgx*.25+t*30,VW+60)-30;sharkShape(x,220+k*90+Math.sin(t*3+k)*6,.35,1)}
}
// 118 Great White Gate: an enormous jaw outline you swim through
function drawGreatGate(){farSharks(1);
  const x=wrapX(200-bgx*.15,VW+320)-160,cy=310;ctx.strokeStyle='rgba(230,235,240,.35)';ctx.lineWidth=10;ctx.beginPath();ctx.ellipse(x,cy,130,200,0,0,7);ctx.stroke();
  ctx.fillStyle='rgba(240,240,245,.45)';for(let i=0;i<10;i++){const a=3.6+i*.25,px=x+Math.cos(a)*130,py=cy+Math.sin(a)*200;ctx.beginPath();ctx.moveTo(px-8,py);ctx.lineTo(px+8,py);ctx.lineTo(px,py+24);ctx.fill();
    const b=.5+i*.21,qx=x+Math.cos(b)*130,qy=cy+Math.sin(b)*200;ctx.beginPath();ctx.moveTo(qx-8,qy);ctx.lineTo(qx+8,qy);ctx.lineTo(qx,qy-24);ctx.fill()}
}
// 119 King Shark Lair: a huge crowned shark circling over a heap of treasure
function drawKingShark(){
  const x=wrapX(VW/2-bgx*.05+Math.sin(t*.3)*80,VW+300)-150,y=230;ctx.fillStyle='rgba(20,30,60,.45)';sharkShape(x,y,2.4,Math.cos(t*.3)>0?-1:1);
  ctx.fillStyle='rgba(255,210,63,.7)';ctx.beginPath();ctx.moveTo(x-20,y-60);ctx.lineTo(x-20,y-82);ctx.lineTo(x-8,y-70);ctx.lineTo(x,y-88);ctx.lineTo(x+8,y-70);ctx.lineTo(x+20,y-82);ctx.lineTo(x+20,y-60);ctx.fill();
  const tx=wrapX(120-bgx*.4,VW+120)-60;ctx.fillStyle='rgba(255,210,63,.6)';for(let i=0;i<10;i++){ctx.beginPath();ctx.arc(tx+(i%5)*12-24,FLOOR-6-(i/5|0)*8,6,0,7);ctx.fill()}
}
