// Background scenery for levels 100 to 109: Into the Abyss. Every abyss level has drifting marine snow.
const abSnow=Array.from({length:30},()=>({x:rnd()*VW,y:rnd()*FLOOR,r:.6+rnd()*1.4}));
function abyssSnow(){ctx.fillStyle='rgba(220,230,255,.35)';for(const s of abSnow)ctx.fillRect(wrapX(s.x-bgx*.2,VW),wrapX(s.y+t*12,FLOOR),s.r,s.r)}
// 100 Abyss Edge: a cliff dropping away into the dark below
function drawAbyssEdge(){abyssSnow();
  const o=wrapX(bgx*.25,180);ctx.fillStyle='rgba(40,60,80,.55)';
  for(let x=-o;x<VW+180;x+=180){ctx.beginPath();ctx.moveTo(x,FLOOR);ctx.lineTo(x,300);ctx.lineTo(x+40,290);ctx.lineTo(x+70,320);ctx.lineTo(x+90,FLOOR);ctx.fill()}
  ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(0,FLOOR-60,VW,60);
}
// 101 Lantern Dive: little lantern fish drifting by with glowing lures
const deepLanterns=Array.from({length:5},()=>({x:rnd()*VW,y:110+rnd()*380,ph:rnd()*6,sp:10+rnd()*14}));
function drawLanternDive(){abyssSnow();
  for(const l of deepLanterns){const x=wrapX(l.x-bgx*.3-t*l.sp,VW+60)-30,y=l.y+Math.sin(t+l.ph)*12,lx=x-18,ly=y-14+Math.sin(t*2+l.ph)*2,a=.6+.3*Math.sin(t*3+l.ph);
    const g=ctx.createRadialGradient(lx,ly,0,lx,ly,22);g.addColorStop(0,'rgba(255,190,90,'+a+')');g.addColorStop(1,'rgba(255,190,90,0)');ctx.fillStyle=g;ctx.fillRect(lx-22,ly-22,44,44);
    ctx.fillStyle='rgba(60,70,90,.8)';ctx.beginPath();ctx.ellipse(x,y,14,9,0,0,7);ctx.moveTo(x+12,y);ctx.lineTo(x+22,y-7);ctx.lineTo(x+22,y+7);ctx.fill();
    ctx.strokeStyle='rgba(90,100,120,.8)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x-8,y-7);ctx.quadraticCurveTo(x-14,y-20,lx,ly);ctx.stroke();ctx.fillStyle='rgba(255,230,150,.95)';ctx.beginPath();ctx.arc(lx,ly,3,0,7);ctx.fill()}
}
// 102 Bone Canyon: the ribs of something enormous lying on the sea bed
function drawBoneCanyon(){abyssSnow();
  const x0=wrapX(bgx*.4,400);ctx.strokeStyle='rgba(220,210,190,.45)';ctx.lineWidth=7;ctx.lineCap='round';
  for(let b=-x0;b<VW+400;b+=400){ctx.beginPath();ctx.moveTo(b,FLOOR-10);ctx.lineTo(b+260,FLOOR-20);ctx.stroke();for(let i=0;i<7;i++){const x=b+20+i*36;ctx.beginPath();ctx.moveTo(x,FLOOR-14);ctx.quadraticCurveTo(x-30,FLOOR-140+i*8,x+10,FLOOR-190+i*14);ctx.stroke()}}
}
// 103 Glowworm Tunnels: silk threads hanging from the ceiling, tipped with glowing drops
function drawGlowworms(){abyssSnow();
  const o=wrapX(bgx*.3,24),k0=Math.floor(bgx*.3/24);
  for(let x=-o,k=k0;x<VW+24;x+=24,k++){const L=40+((k*71)%7)*22,a=.5+.4*Math.sin(t*1.5+k);ctx.strokeStyle='rgba(180,230,255,.25)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,L);ctx.stroke();
    ctx.fillStyle='rgba(120,240,255,'+a+')';ctx.beginPath();ctx.arc(x,L,2.5,0,7);ctx.fill()}
}
// 104 Black Smokers: chimneys on the sea bed puffing dark clouds
function drawSmokers(){abyssSnow();
  for(let k=0;k<3;k++){const x=wrapX(k*140+40-bgx*.5,VW+140)-70,h=70+k*25;ctx.fillStyle='rgba(60,45,40,.8)';ctx.beginPath();ctx.moveTo(x-18,FLOOR);ctx.lineTo(x-8,FLOOR-h);ctx.lineTo(x+8,FLOOR-h);ctx.lineTo(x+18,FLOOR);ctx.fill();
    ctx.fillStyle='rgba(255,120,40,.5)';ctx.fillRect(x-6,FLOOR-h,12,3);
    for(let i=0;i<5;i++){const q=wrapX(t*.35+i/5+k*.3,1);ctx.fillStyle='rgba(20,15,15,'+(.55*(1-q))+')';ctx.beginPath();ctx.arc(x+Math.sin(q*6+k)*10,FLOOR-h-q*260,8+q*26,0,7);ctx.fill()}}
}
// 105 Sea Spider Den: long-legged sea spiders picking their way across the bed
function drawSpiders(){abyssSnow();
  for(let k=0;k<3;k++){const x=wrapX(k*130+60-bgx*.5+t*10,VW+130)-65,y=FLOOR-46;ctx.strokeStyle='rgba(200,90,130,.6)';ctx.lineWidth=2;
    for(let i=0;i<4;i++)for(const s of[-1,1]){const st=Math.sin(t*3+i+k)*6;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+s*(20+i*8),y-30+st);ctx.lineTo(x+s*(34+i*10),FLOOR-2);ctx.stroke()}
    ctx.fillStyle='rgba(220,110,150,.8)';ctx.beginPath();ctx.ellipse(x,y,8,5,0,0,7);ctx.fill()}
}
// 106 Echo Caves: sonar rings rippling out through the dark
function drawEcho(){abyssSnow();
  for(let k=0;k<2;k++){const cx=wrapX(k*200+100-bgx*.15,VW+200)-100,cy=200+k*180;
    for(let i=0;i<4;i++){const q=wrapX(t*.4+i/4,1);ctx.strokeStyle='rgba(140,220,255,'+(.4*(1-q))+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,10+q*140,0,7);ctx.stroke()}}
}
// 107 Deep Ruins: broken stone columns and a fallen arch
function drawRuins(){abyssSnow();
  const o=wrapX(bgx*.35,120);ctx.fillStyle='rgba(120,130,110,.4)';
  for(let x=-o,k=Math.floor(bgx*.35/120);x<VW+120;x+=120,k++){const h=80+((k*37)%4)*40;ctx.fillRect(x,FLOOR-h,26,h);ctx.fillRect(x-5,FLOOR-h-8,36,10);
    for(let i=1;i<4;i++){ctx.fillStyle='rgba(0,0,0,.15)';ctx.fillRect(x+i*6,FLOOR-h,2,h);ctx.fillStyle='rgba(120,130,110,.4)'}}
}
// 108 Midnight Maze: faint glowing maze walls behind the obstacles
function drawMaze(){abyssSnow();
  const sz=40,o=wrapX(bgx*.2,sz),k0=Math.floor(bgx*.2/sz);ctx.strokeStyle='rgba(150,130,255,.22)';ctx.lineWidth=3;ctx.beginPath();
  for(let x=-o,i=k0;x<VW+sz;x+=sz,i++)for(let r=0;r<14;r++){const y=SURF+r*sz,h=((i*7+r*13)%5+5)%5;if(h<2){ctx.moveTo(x,y);ctx.lineTo(x+sz,y)}else if(h<4){ctx.moveTo(x,y);ctx.lineTo(x,y+sz)}}ctx.stroke();
}
// 109 Abyss Floor: a giant sleepy eye in the deep, opening now and then
function drawAbyssEye(){abyssSnow();
  const cx=wrapX(240-bgx*.05,VW+260)-130,cy=330,op=Math.max(0,Math.sin(t*.4))**.5;
  ctx.fillStyle='rgba(255,80,100,.12)';ctx.beginPath();ctx.ellipse(cx,cy,120,70,0,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,210,120,'+(.6*op)+')';ctx.beginPath();ctx.ellipse(cx,cy,90,50*op+1,0,0,7);ctx.fill();
  ctx.fillStyle='rgba(20,0,10,'+(.9*op)+')';ctx.beginPath();ctx.ellipse(cx+Math.sin(t*.7)*20,cy,10,40*op+1,0,0,7);ctx.fill();
}
