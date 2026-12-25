// Background scenery for levels 180 to 189: Starfall Sea. Night water full of stars.
const sfStars=Array.from({length:36},()=>({x:rnd()*VW,y:SURF+rnd()*(FLOOR-SURF-80),s:1+rnd()*2.5,ph:rnd()*6}));
function twinkle(a){for(const p of sfStars){const k=.5+.5*Math.sin(t*2+p.ph);ctx.fillStyle='rgba(255,250,220,'+a*k+')';star4(wrapX(p.x-bgx*.05,VW),p.y,p.s+k)}}
function shootStar(per,off,y){ // a shooting star crossing every per seconds
  const p=(t+off)%per;if(p>.8)return;const x=VW+40-p*600,yy=y+p*120;
  const g=ctx.createLinearGradient(x,yy,x+70,yy-14);g.addColorStop(0,'rgba(255,250,220,.9)');g.addColorStop(1,'rgba(255,250,220,0)');
  ctx.strokeStyle=g;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(x+70,yy-14);ctx.stroke();
}
// 180 Starfish Shallows: starfish on the sand and the first stars coming out
function drawStarShallows(){twinkle(.5);
  const c=['rgba(255,130,90,.75)','rgba(255,200,80,.75)','rgba(255,110,150,.75)'];
  for(let k=0;k<5;k++){const x=wrapX(k*80+20-bgx,VW+80)-40;ctx.save();ctx.translate(x,FLOOR+18);ctx.rotate(k);ctx.fillStyle=c[k%3];ctx.beginPath();
    for(let i=0;i<10;i++){const r=i%2?5:13,a=i*.6283;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}ctx.fill();ctx.restore()}
}
// 181 Wishing Well: a stone well ring with coins drifting down, glinting
function drawWishWell(){twinkle(.4);
  const x=wrapX(200-bgx*.15,VW+200)-100;ctx.fillStyle='rgba(120,120,140,.55)';ctx.fillRect(x-60,FLOOR-70,120,70);ctx.fillStyle='rgba(80,80,100,.6)';ctx.beginPath();ctx.ellipse(x,FLOOR-70,60,14,0,0,7);ctx.fill();
  for(let i=0;i<8;i++){const cx=wrapX(i*47-bgx*.2,VW),cy=wrapX(t*30+i*70,FLOOR-SURF)+SURF,w=Math.abs(Math.sin(t*3+i))*5+1;ctx.fillStyle='rgba(255,210,80,.8)';ctx.beginPath();ctx.ellipse(cx,cy,w,5,0,0,7);ctx.fill()}
}
// 182 Night Lagoon: the moon's reflection wobbling on the surface
function drawNightLagoon(){twinkle(.7);
  const x=wrapX(260-bgx*.05,VW+100)-50;ctx.fillStyle='rgba(255,245,210,.5)';
  for(let i=0;i<6;i++){const w=40-i*5+Math.sin(t*2+i)*4;ctx.fillRect(x-w/2,SURF+8+i*10,w,4)}
}
// 183 Pinwheel Reef: spinning pinwheels on sticks along the floor
function drawPinwheels(){twinkle(.3);
  const c=['rgba(255,140,200,.6)','rgba(140,200,255,.6)','rgba(255,220,100,.6)'];
  for(let k=0;k<4;k++){const x=wrapX(k*100+30-bgx*.3,VW+100)-50,y=FLOOR-90-(k%2)*40;ctx.fillStyle='rgba(200,190,170,.5)';ctx.fillRect(x-2,y,4,FLOOR-y);
    ctx.save();ctx.translate(x,y);ctx.rotate(t*(2+k*.4));for(let i=0;i<4;i++){ctx.rotate(1.5708);ctx.fillStyle=c[(i+k)%3];ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(24,0);ctx.lineTo(0,-24);ctx.fill()}ctx.restore()}
}
// 184 Comet Trail: stormy water with comets streaking past
function drawCometTrail(){stormSky(.4);twinkle(.4);shootStar(2.3,0,90);shootStar(3.1,1.2,200);shootStar(4.3,2.1,130)}
// 185 Constellation Cove: stars joined up into pictures, ink drifting by
function drawConstellations(){twinkle(.3);inkPuffs(3,.2);
  const sets=[[[0,0],[30,-20],[60,-10],[85,-40],[110,-30]],[[0,0],[20,30],[50,40],[70,20],[50,0],[20,30]]];
  sets.forEach((pts,k)=>{const ox=wrapX(k*180+40-bgx*.06,VW+200)-100,oy=160+k*170;ctx.strokeStyle='rgba(200,210,255,.35)';ctx.lineWidth=1.5;ctx.beginPath();pts.forEach(([x,y])=>ctx.lineTo(ox+x,oy+y));ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,.85)';pts.forEach(([x,y],i)=>star4(ox+x,oy+y,3+(.5+.5*Math.sin(t*3+i))*2))});
}
// 186 Moonbeam Bay: a big moon above and a slanting beam of light
function drawMoonbeam(){twinkle(.3);
  const x=wrapX(270-bgx*.04,VW+120)-60;ctx.fillStyle='rgba(240,240,255,.4)';ctx.beginPath();ctx.arc(x,100,40,0,7);ctx.fill();
  ctx.fillStyle='rgba(240,240,255,.08)';ctx.beginPath();ctx.moveTo(x-30,120);ctx.lineTo(x+30,120);ctx.lineTo(x-60,FLOOR);ctx.lineTo(x-170,FLOOR);ctx.fill();
}
// 187 Orbit Gardens: little planets circling a glowing sun
function drawOrbitGarden(){twinkle(.3);
  const cx=wrapX(200-bgx*.08,VW+240)-120,cy=300;const g=ctx.createRadialGradient(cx,cy,4,cx,cy,40);g.addColorStop(0,'rgba(255,220,120,.7)');g.addColorStop(1,'rgba(255,220,120,0)');ctx.fillStyle=g;ctx.fillRect(cx-40,cy-40,80,80);
  [[60,.8,'rgba(120,200,255,.6)',8],[100,.5,'rgba(255,140,120,.6)',11],[140,.3,'rgba(160,255,180,.55)',7]].forEach(([r,s,c,z],i)=>{
    ctx.strokeStyle='rgba(255,255,255,.12)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(cx,cy,r,r*.4,0,0,7);ctx.stroke();
    const a=t*s+i*2;ctx.fillStyle=c;ctx.beginPath();ctx.arc(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.4,z,0,7);ctx.fill()});
}
// 188 Supernova Deep: a star bursting, rings of light spreading out
function drawSupernova(){twinkle(.4);
  const cx=wrapX(240-bgx*.06,VW+200)-100,cy=220;
  for(let i=0;i<3;i++){const p=wrapX(t*.4+i/3,1);ctx.strokeStyle='rgba(255,160,90,'+(1-p)*.5+')';ctx.lineWidth=6*(1-p)+1;ctx.beginPath();ctx.arc(cx,cy,10+p*180,0,7);ctx.stroke()}
  ctx.fillStyle='rgba(255,240,200,'+(.6+.3*Math.sin(t*6))+')';star4(cx,cy,18);
}
// 189 The Star Whale: an enormous whale made of stars gliding across the night water
function drawStarWhaleSky(){twinkle(.4);
  const x=wrapX(t*20-bgx*.05,VW+400)-150,y=230+Math.sin(t*.6)*14;ctx.fillStyle='rgba(60,80,170,.35)';
  ctx.beginPath();ctx.ellipse(x,y,140,50,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(x-130,y);ctx.lineTo(x-200,y-40+Math.sin(t)*8);ctx.lineTo(x-185,y);ctx.lineTo(x-200,y+40-Math.sin(t)*8);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<14;i++)star4(x-120+i*18,y-20+Math.sin(i*1.7)*22,2+(.5+.5*Math.sin(t*3+i))*2);
}
