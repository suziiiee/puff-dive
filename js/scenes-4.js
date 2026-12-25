// Background scenery for levels 31 to 40.
// 31 Golden Temple: a stepped temple in golden light, carved stone heads, glinting gold
function drawTemple(){
  const sun=ctx.createRadialGradient(VW/2,SURF,10,VW/2,SURF,300);sun.addColorStop(0,'rgba(255,230,150,.5)');sun.addColorStop(1,'rgba(255,230,150,0)');ctx.fillStyle=sun;ctx.fillRect(0,0,VW,400);
  const px=wrapX(180-bgx*.06,VW+320)-160;
  for(let i=0;i<7;i++){const w=260-i*34;ctx.fillStyle='rgba(120,110,70,.55)';ctx.fillRect(px-w/2,FLOOR-(i+1)*30,w,30);ctx.fillStyle='rgba(200,180,110,.4)';ctx.fillRect(px-w/2,FLOOR-(i+1)*30,w,4)}
  ctx.fillStyle='rgba(60,50,30,.5)';ctx.fillRect(px-14,FLOOR-236,28,26);ctx.fillRect(px-10,FLOOR-90,20,90);
  const a=.5+.3*Math.sin(t*2),g=ctx.createRadialGradient(px,FLOOR-246,0,px,FLOOR-246,30);g.addColorStop(0,'rgba(255,215,90,'+a+')');g.addColorStop(1,'rgba(255,215,90,0)');ctx.fillStyle=g;ctx.fillRect(px-30,FLOOR-276,60,60);
  for(let k=0;k<3;k++){const x=wrapX(k*130+40-bgx*.4,VW+80)-40;ctx.fillStyle='rgba(150,140,100,.8)';ctx.fillRect(x-16,FLOOR-56,32,56);ctx.fillRect(x-20,FLOOR-62,40,8);
    ctx.fillStyle='rgba(60,55,40,.8)';ctx.fillRect(x-10,FLOOR-46,7,6);ctx.fillRect(x+3,FLOOR-46,7,6);ctx.fillRect(x-8,FLOOR-30,16,5)}
  for(const p of sparkles){const s=Math.max(0,Math.sin(t*2+p.ph));ctx.fillStyle='rgba(255,220,120,'+s*.8+')';star4(wrapX(p.x*1.05-bgx*.2,VW),p.y,p.s*s*.7)}
}
// 32 Starfish Beach: shimmering light lines, a beach ball bobbing on top, starfish and shells on the sand
const stars5=Array.from({length:6},(_,i)=>({x:i*65+rnd()*30,s:.6+rnd()*.5,a:rnd()*6,c:['#ff8a5c','#ffb347','#ff6fa0','#c77dff'][i%4]}));
function starfish(x,y,s,a,c){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle=c;ctx.beginPath();
  for(let i=0;i<10;i++){const r=(i%2?5:14)*s,an=i*.628-1.571;ctx.lineTo(Math.cos(an)*r,Math.sin(an)*r)}ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<5;i++){const an=i*1.257-1.571;ctx.beginPath();ctx.arc(Math.cos(an)*7*s,Math.sin(an)*7*s,1.2,0,7);ctx.fill()}ctx.restore()}
function drawBeach(){
  ctx.strokeStyle='rgba(255,255,255,.22)';ctx.lineWidth=2;
  for(let j=0;j<6;j++){ctx.beginPath();for(let x=0;x<=VW;x+=10){const y=SURF+60+j*80+Math.sin(x*.05+t*1.5+j)*8+Math.sin(x*.021-t+j*2)*6;x?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}
  const bx=wrapX(240-bgx*.1,VW+80)-40,by=SURF+4+Math.sin(t*2)*3;
  ['#ff5d73','#fff','#5ec8ff','#fff','#ffd23f','#fff'].forEach((c,i)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(bx,by);ctx.arc(bx,by,18,t*.5+i*1.047,t*.5+(i+1)*1.047);ctx.fill()});
  for(const s of stars5)starfish(wrapX(s.x-bgx*.5,VW+60)-30,FLOOR-3,s.s,s.a,s.c);
  for(let k=0;k<4;k++){const x=wrapX(k*95+50-bgx*.5,VW+60)-30;ctx.fillStyle='#ffe8d6';ctx.beginPath();ctx.moveTo(x,FLOOR);for(let i=0;i<=6;i++){const an=3.14+i*.523;ctx.lineTo(x+Math.cos(an)*10,FLOOR-2+Math.sin(an)*10)}ctx.fill();
    ctx.strokeStyle='rgba(200,150,120,.7)';ctx.lineWidth=1;ctx.beginPath();for(let i=1;i<6;i++){const an=3.14+i*.523;ctx.moveTo(x,FLOOR);ctx.lineTo(x+Math.cos(an)*10,FLOOR-2+Math.sin(an)*10)}ctx.stroke()}
}
// 33 Glow Bay: glowing waves along the surface, sparkling plankton, glowing manta rays
const mantas=[{y:200,ph:rnd()*6,sp:20},{y:390,ph:rnd()*6,sp:28}];
function drawGlowBay(){
  for(let j=0;j<3;j++){ctx.strokeStyle='rgba(80,240,255,'+(.5-j*.13)+')';ctx.lineWidth=4-j;ctx.beginPath();for(let x=0;x<=VW;x+=8){const y=SURF+6+j*10+Math.sin(x*.04+t*2+j)*5;x?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}
  for(const p of plankton){ctx.fillStyle='rgba(90,240,255,'+(.3+.5*Math.abs(Math.sin(t*1.5+p.ph)))+')';ctx.beginPath();ctx.arc(wrapX(p.x-bgx*.3,VW),p.y,1.6,0,7);ctx.fill()}
  for(const m of mantas){const x=VW+120-wrapX(t*m.sp+m.ph*40,VW+240),y=m.y+Math.sin(t*.9+m.ph)*20,f=Math.sin(t*2.5+m.ph)*10;
    ctx.fillStyle='rgba(20,60,90,.85)';ctx.strokeStyle='rgba(90,240,255,.8)';ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(x-30,y);ctx.quadraticCurveTo(x,y-34-f,x+16,y-4);ctx.lineTo(x+60,y+2);ctx.lineTo(x+16,y+4);ctx.quadraticCurveTo(x,y+34+f,x-30,y);ctx.closePath();ctx.fill();ctx.stroke()}
}
// 34 Kraken's Lair: a giant glowing eye in the dark and huge tentacles swaying up from the sea bed
const tentacles=Array.from({length:4},(_,i)=>({x:i*100+rnd()*40,h:220+rnd()*160,ph:rnd()*6}));
function drawKraken(){
  const ex=wrapX(240-bgx*.05,VW+200)-100,ey=260,bl=Math.abs(Math.sin(t*.5))>.97?.15:1;
  ctx.fillStyle='rgba(255,150,40,.25)';ctx.beginPath();ctx.ellipse(ex,ey,60,40*bl,0,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,190,60,.7)';ctx.beginPath();ctx.ellipse(ex,ey,34,22*bl,0,0,7);ctx.fill();
  ctx.fillStyle='rgba(20,0,10,.95)';ctx.beginPath();ctx.ellipse(ex,ey,6,20*bl,0,0,7);ctx.fill();
  for(const k of tentacles){const bx=wrapX(k.x-bgx*.3,VW+100)-50;
    for(let i=0;i<=24;i++){const f=i/24,x=bx+Math.sin(t*1.3+k.ph+f*4)*40*f,y=FLOOR-f*k.h,r=18*(1-f)+3;
      ctx.fillStyle='rgba(90,20,50,.9)';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
      if(i%3==1&&r>6){ctx.fillStyle='rgba(230,140,170,.7)';ctx.beginPath();ctx.arc(x+r*.5,y,r*.3,0,7);ctx.fill()}}}
}
// 35 Bubble Factory: brass pipes with valves puffing out bubble streams, big bubbles floating up
const bigBub=Array.from({length:14},()=>({x:rnd()*VW,y:rnd()*VH,r:6+rnd()*16,s:.5+rnd()*.8}));
function drawBubbleWorks(){
  const o=wrapX(bgx*.4,120);
  for(let x=-o;x<VW+120;x+=120){ctx.fillStyle='rgba(200,150,70,.85)';ctx.fillRect(x+40,FLOOR-80,16,80);ctx.fillRect(x+40,FLOOR-84,40,14);
    ctx.fillStyle='rgba(150,100,40,.9)';ctx.fillRect(x+76,FLOOR-88,8,22);
    ctx.fillStyle='rgba(255,90,90,.9)';ctx.beginPath();ctx.arc(x+48,FLOOR-50,7,0,7);ctx.fill();
    ctx.lineWidth=1.5;for(let i=0;i<5;i++){const p=wrapX(t*.8+i/5,1);ctx.strokeStyle='rgba(255,255,255,'+(.8*(1-p))+')';ctx.beginPath();ctx.arc(x+92+p*30,FLOOR-78-p*120,3+p*6,0,7);ctx.stroke()}}
  for(const b of bigBub){const x=wrapX(b.x-bgx*.2+Math.sin(t+b.y)*8,VW),y=wrapX(b.y-t*30*b.s,VH);
    ctx.fillStyle='rgba(255,255,255,.12)';ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,b.r,0,7);ctx.fill();ctx.stroke();
    ctx.strokeStyle='rgba(255,180,240,.6)';ctx.beginPath();ctx.arc(x,y,b.r*.7,3.6,4.3);ctx.stroke()}
}
// 36 Moonlit Lagoon: a big moon shining through the surface, a shimmering moon path, silver fish
function drawMoon(){
  const mx=wrapX(250-bgx*.02,VW+200)-100,g=ctx.createRadialGradient(mx,70,10,mx,70,160);g.addColorStop(0,'rgba(230,240,255,.5)');g.addColorStop(1,'rgba(230,240,255,0)');ctx.fillStyle=g;ctx.fillRect(mx-160,0,320,240);
  ctx.fillStyle='rgba(245,248,255,.95)';ctx.beginPath();ctx.arc(mx,70,32,0,7);ctx.fill();
  ctx.fillStyle='rgba(200,210,230,.7)';[[-10,-8,6],[8,6,8],[12,-12,4]].forEach(([dx,dy,r])=>{ctx.beginPath();ctx.arc(mx+dx,70+dy,r,0,7);ctx.fill()});
  ctx.fillStyle='rgba(230,240,255,.3)';for(let i=0;i<14;i++){const w=(40-i*2)*(1+.3*Math.sin(t*3+i));ctx.fillRect(mx-w/2+Math.sin(t*2+i)*6,SURF+20+i*30,w,3)}
  ctx.fillStyle='rgba(40,90,60,.8)';for(let k=0;k<3;k++){const x=wrapX(k*130+30-bgx*.15,VW+80)-40;ctx.beginPath();ctx.ellipse(x,SURF,24,6,0,0,7);ctx.fill()}
  ctx.fillStyle='rgba(210,225,245,.6)';
  for(const f of happyFish){const x=wrapX(f.x-bgx*.3-t*12,VW+80)-40,y=f.y+Math.sin(t*1.4+f.ph)*12;ctx.beginPath();ctx.ellipse(x,y,9,4,0,0,7);ctx.moveTo(x+7,y);ctx.lineTo(x+14,y-4);ctx.lineTo(x+14,y+4);ctx.fill()}
}
// 37 Robot Reef: turning gears, blinking lights on metal posts, a little yellow submarine
const gearsBg=[{x:60,y:200,r:50,s:1},{x:140,y:260,r:30,s:-1.66},{x:280,y:420,r:64,s:.8},{x:330,y:150,r:26,s:-2}];
function gear(x,y,r,a,c){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle=c;ctx.beginPath();
  for(let i=0;i<24;i++){const an=i*.2618,rr=i%2?r:r*1.18;ctx.lineTo(Math.cos(an)*rr,Math.sin(an)*rr)}ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(20,30,40,.5)';ctx.beginPath();ctx.arc(0,0,r*.35,0,7);ctx.fill();ctx.restore()}
function drawRobot(){
  for(const g of gearsBg)gear(wrapX(g.x-bgx*.12,VW+140)-70,g.y,g.r,t*g.s*.6,'rgba(90,110,130,.55)');
  const o=wrapX(bgx*.4,90);ctx.fillStyle='rgba(60,70,80,.85)';ctx.fillRect(0,FLOOR-14,VW,8);
  for(let x=-o;x<VW+90;x+=90){ctx.fillStyle='rgba(60,70,80,.85)';ctx.fillRect(x,FLOOR-40,10,30);ctx.fillStyle=Math.sin(t*4+x*.1)>0?'rgba(90,255,140,.95)':'rgba(255,80,80,.95)';ctx.beginPath();ctx.arc(x+5,FLOOR-44,4,0,7);ctx.fill()}
  const sx=VW+100-wrapX(t*25,VW+200),sy=140+Math.sin(t)*10;ctx.fillStyle='rgba(255,210,63,.85)';ctx.beginPath();ctx.ellipse(sx,sy,36,14,0,0,7);ctx.fill();ctx.fillRect(sx-8,sy-24,18,12);
  ctx.fillStyle='rgba(120,200,255,.9)';[-14,0,14].forEach(d=>{ctx.beginPath();ctx.arc(sx+d,sy,4,0,7);ctx.fill()});
  ctx.fillStyle='rgba(255,210,63,.85)';ctx.save();ctx.translate(sx+38,sy);ctx.rotate(t*10);ctx.fillRect(-2,-9,4,18);ctx.restore();
}
// 38 Alien Grotto: a flying saucer with a tractor beam and glowing alien pods
const pods=Array.from({length:7},(_,i)=>({x:i*55+rnd()*25,h:30+rnd()*60,ph:rnd()*6}));
function drawAlien(){
  const ux=wrapX(200-bgx*.08+Math.sin(t*.7)*40,VW+200)-100,uy=110+Math.sin(t*1.3)*8;
  const b=ctx.createLinearGradient(0,uy,0,FLOOR);b.addColorStop(0,'rgba(150,255,150,.35)');b.addColorStop(1,'rgba(150,255,150,0)');ctx.fillStyle=b;
  ctx.beginPath();ctx.moveTo(ux-14,uy+8);ctx.lineTo(ux+14,uy+8);ctx.lineTo(ux+70,FLOOR);ctx.lineTo(ux-70,FLOOR);ctx.fill();
  ctx.fillStyle='rgba(160,240,255,.7)';ctx.beginPath();ctx.arc(ux,uy-6,16,3.14,0);ctx.fill();
  ctx.fillStyle='rgba(180,190,210,.95)';ctx.beginPath();ctx.ellipse(ux,uy,44,12,0,0,7);ctx.fill();
  for(let i=0;i<5;i++){ctx.fillStyle=Math.floor(t*6+i)%2?'rgba(255,230,90,.95)':'rgba(255,90,200,.95)';ctx.beginPath();ctx.arc(ux-30+i*15,uy+2,2.6,0,7);ctx.fill()}
  for(const p of pods){const x=wrapX(p.x-bgx*.45,VW+60)-30,y=FLOOR-p.h,sway=Math.sin(t*1.5+p.ph)*6,a=.6+.3*Math.sin(t*3+p.ph);
    ctx.strokeStyle='rgba(60,140,80,.9)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,FLOOR);ctx.quadraticCurveTo(x+sway,FLOOR-p.h/2,x+sway,y);ctx.stroke();
    const g=ctx.createRadialGradient(x+sway,y,0,x+sway,y,22);g.addColorStop(0,'rgba(180,255,90,'+a+')');g.addColorStop(1,'rgba(180,255,90,0)');ctx.fillStyle=g;ctx.fillRect(x+sway-22,y-22,44,44);
    ctx.fillStyle='rgba(200,255,120,.95)';ctx.beginPath();ctx.ellipse(x+sway,y,7,10,0,0,7);ctx.fill()}
}
// 39 Galaxy Swirl: a spinning spiral galaxy, twinkling stars and little planets
function drawGalaxy(){
  for(const s2 of cstars){ctx.fillStyle='rgba(255,255,255,'+(.3+.4*Math.abs(Math.sin(t+s2.ph)))+')';ctx.fillRect(wrapX(s2.x-bgx*s2.p,VW),s2.y,1.6,1.6)}
  ctx.save();ctx.translate(200,280);ctx.scale(1,.55);ctx.rotate(t*.15);
  for(let arm=0;arm<3;arm++)for(let i=0;i<60;i++){const a=arm*2.094+i*.09,r=8+i*3.2;ctx.fillStyle='rgba('+(i%2?'255,150,230':'150,200,255')+','+(.75-i*.011)+')';ctx.beginPath();ctx.arc(Math.cos(a)*r,Math.sin(a)*r,2.4-i*.025,0,7);ctx.fill()}
  const c=ctx.createRadialGradient(0,0,0,0,0,40);c.addColorStop(0,'rgba(255,240,220,.9)');c.addColorStop(1,'rgba(255,200,240,0)');ctx.fillStyle=c;ctx.fillRect(-40,-40,80,80);ctx.restore();
  [[60,120,14,'#7fd0ff'],[300,470,20,'#ff9fd0'],[90,430,9,'#ffd27a']].forEach(([x,y,r,c],i)=>{const px=wrapX(x-bgx*(.05+i*.03),VW+60)-30;
    ctx.fillStyle=c;ctx.beginPath();ctx.arc(px,y,r,0,7);ctx.fill();ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.arc(px+r*.3,y+r*.2,r*.85,0,7);ctx.fill()});
}
// 40 King's Palace: the ocean king's golden palace with a floating crown and seahorse guards (endless)
const seahorses=[{x:60,ph:0},{x:300,ph:2}];
function seahorse(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle='rgba(255,200,80,.9)';ctx.fillStyle='rgba(255,200,80,.9)';ctx.lineWidth=7;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(0,-18);ctx.quadraticCurveTo(10,0,0,16);ctx.arc(5,16,5,3.14,1.2,true);ctx.stroke();
  ctx.beginPath();ctx.ellipse(-2,-22,7,6,0,0,7);ctx.fill();ctx.fillRect(-15,-24,10,4);
  ctx.fillStyle='#08303f';ctx.beginPath();ctx.arc(-3,-23,1.4,0,7);ctx.fill();ctx.restore()}
function drawPalace(){
  const glowTop=ctx.createRadialGradient(VW/2,SURF,10,VW/2,SURF,300);glowTop.addColorStop(0,'rgba(255,220,140,.35)');glowTop.addColorStop(1,'rgba(255,220,140,0)');ctx.fillStyle=glowTop;ctx.fillRect(0,0,VW,400);
  const px=wrapX(180-bgx*.05,VW+360)-180;ctx.fillStyle='rgba(255,215,120,.35)';
  ctx.fillRect(px-110,FLOOR-160,220,160);ctx.beginPath();ctx.arc(px,FLOOR-160,50,3.14,0);ctx.fill();
  [[-110,240,22],[88,240,22],[-62,200,18],[44,200,18]].forEach(([d,h,w])=>{ctx.fillRect(px+d,FLOOR-h,w,h);ctx.beginPath();ctx.arc(px+d+w/2,FLOOR-h,w/2+4,3.14,0);ctx.fill();ctx.fillRect(px+d+w/2-1,FLOOR-h-w/2-18,2,14)});
  ctx.fillStyle='rgba(255,240,180,.5)';for(let i=0;i<4;i++){const x=px-80+i*48;ctx.fillRect(x,FLOOR-110,16,36);ctx.beginPath();ctx.arc(x+8,FLOOR-110,8,3.14,0);ctx.fill()}
  const cy=FLOOR-232+Math.sin(t*2)*3,g=ctx.createRadialGradient(px,cy+4,0,px,cy+4,40);g.addColorStop(0,'rgba(255,230,120,.6)');g.addColorStop(1,'rgba(255,230,120,0)');ctx.fillStyle=g;ctx.fillRect(px-40,cy-36,80,80);
  ctx.fillStyle='rgba(255,215,63,.95)';ctx.beginPath();ctx.moveTo(px-20,cy+14);ctx.lineTo(px-20,cy);ctx.lineTo(px-10,cy+8);ctx.lineTo(px,cy-6);ctx.lineTo(px+10,cy+8);ctx.lineTo(px+20,cy);ctx.lineTo(px+20,cy+14);ctx.fill();
  ctx.fillStyle='#ff5d73';ctx.beginPath();ctx.arc(px,cy+8,3,0,7);ctx.fill();
  for(const h of seahorses)seahorse(wrapX(h.x-bgx*.3,VW+60)-30,FLOOR-60+Math.sin(t*1.5+h.ph)*10,1);
  for(const p of sparkles){const s=Math.max(0,Math.sin(t*2.2+p.ph));ctx.fillStyle='rgba(255,230,140,'+s*.8+')';star4(wrapX(p.x-bgx*.15,VW),p.y,p.s*s*.7)}
}
