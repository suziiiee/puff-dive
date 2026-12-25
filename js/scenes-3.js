// Background scenery for levels 21 to 30 (the first bomb levels).
// 21 Coral Castle: sunny water, coral castles with waving flags, crabs scuttling on the sand
const crabs=Array.from({length:3},(_,i)=>({x:i*130+rnd()*60,ph:rnd()*6}));
function tower(x,b,w,h,c){
  ctx.fillStyle=c;ctx.fillRect(x-w/2,b-h,w,h);ctx.beginPath();ctx.moveTo(x-w/2-4,b-h);ctx.lineTo(x,b-h-w);ctx.lineTo(x+w/2+4,b-h);ctx.fill();
  const fy=b-h-w;ctx.strokeStyle='rgba(120,60,60,.7)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,fy);ctx.lineTo(x,fy-18);ctx.stroke();
  ctx.fillStyle='rgba(255,80,110,.9)';ctx.beginPath();ctx.moveTo(x,fy-18);ctx.quadraticCurveTo(x+8,fy-18+Math.sin(t*5+x)*3,x+16,fy-14);ctx.lineTo(x,fy-10);ctx.fill();
}
function drawCastle(){
  const sun=ctx.createRadialGradient(90,SURF,10,90,SURF,240);sun.addColorStop(0,'rgba(255,255,220,.5)');sun.addColorStop(1,'rgba(255,255,220,0)');ctx.fillStyle=sun;ctx.fillRect(0,0,VW,300);
  for(let k=0;k<2;k++){const x=wrapX(110+k*210-bgx*.12,VW+240)-120,c='rgba(255,150,170,.55)';
    ctx.fillStyle=c;ctx.fillRect(x-50,FLOOR-110,100,110);for(let i=0;i<5;i++)ctx.fillRect(x-50+i*22,FLOOR-124,12,14);
    ctx.fillStyle='rgba(120,40,60,.35)';ctx.fillRect(x-16,FLOOR-30,32,30);ctx.beginPath();ctx.arc(x,FLOOR-30,16,3.14,0);ctx.fill();
    tower(x-62,FLOOR,26,150,c);tower(x+62,FLOOR,26,180,c)}
  for(const c of crabs){const x=wrapX(c.x-bgx*.5+Math.sin(t*.8+c.ph)*30,VW+40)-20,y=FLOOR-6,l=Math.sin(t*12+c.ph)*2;
    ctx.fillStyle='#ff5a4e';ctx.beginPath();ctx.ellipse(x,y,10,6,0,3.14,6.29);ctx.fill();
    ctx.strokeStyle='#ff5a4e';ctx.lineWidth=2;ctx.beginPath();for(const d of[-1,1]){ctx.moveTo(x+d*8,y-1);ctx.lineTo(x+d*13,y+4+l*d);ctx.moveTo(x+d*6,y-4);ctx.lineTo(x+d*12,y-11)}ctx.stroke();
    ctx.beginPath();ctx.arc(x-12,y-12,3,0,7);ctx.arc(x+12,y-12,3,0,7);ctx.fill();
    ctx.fillStyle='#08303f';ctx.beginPath();ctx.arc(x-3,y-7,1.4,0,7);ctx.arc(x+3,y-7,1.4,0,7);ctx.fill()}
}
// 22 Sandstorm Flats: dunes, a half-buried anchor, dust clouds and blowing sand
const grains=Array.from({length:80},()=>({x:rnd()*VW,y:SURF+rnd()*(FLOOR-SURF),l:6+rnd()*14,s:.6+rnd()*.8}));
const dust=Array.from({length:4},(_,i)=>({x:i*120+rnd()*50,y:150+rnd()*300,r:90+rnd()*60}));
function drawSandstorm(){
  for(let k=0;k<2;k++){const off=wrapX(bgx*(.1+k*.15),VW);ctx.fillStyle=k?'rgba(200,150,80,.55)':'rgba(170,120,60,.4)';
    for(let j=0;j<2;j++){const ox=j*VW-off;ctx.beginPath();ctx.moveTo(ox,FLOOR);for(let x=0;x<=VW;x+=12)ctx.lineTo(ox+x,FLOOR-(k?40:90)-Math.sin(x/VW*6.283*(k+1)+k)*(k?18:30));ctx.lineTo(ox+VW,FLOOR);ctx.fill()}}
  const ax=wrapX(260-bgx*.4,VW+120)-60;ctx.strokeStyle='rgba(80,60,40,.8)';ctx.lineWidth=5;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(ax,FLOOR-70);ctx.lineTo(ax+6,FLOOR-8);ctx.moveTo(ax-14,FLOOR-56);ctx.lineTo(ax+12,FLOOR-54);ctx.stroke();
  ctx.beginPath();ctx.arc(ax+5,FLOOR-20,18,.3,2.8);ctx.stroke();ctx.beginPath();ctx.arc(ax-1,FLOOR-76,6,0,7);ctx.stroke();
  for(const d of dust){const x=wrapX(d.x-bgx*.3-t*40,VW+d.r*2)-d.r,g=ctx.createRadialGradient(x,d.y,0,x,d.y,d.r);g.addColorStop(0,'rgba(230,190,120,.35)');g.addColorStop(1,'rgba(230,190,120,0)');ctx.fillStyle=g;ctx.fillRect(x-d.r,d.y-d.r,d.r*2,d.r*2)}
  ctx.strokeStyle='rgba(255,230,170,.45)';ctx.lineWidth=1.5;ctx.beginPath();
  for(const g of grains){const x=wrapX(g.x-t*220*g.s-bgx*.5,VW+30)-15,y=g.y+Math.sin(t*3+g.x)*6;ctx.moveTo(x,y);ctx.lineTo(x+g.l,y-g.l*.15)}ctx.stroke();
}
// 23 Pirate Battle: ship hulls on the surface firing cannons, cannonballs sinking, an old cannon on the sea bed
const cannonballs=Array.from({length:5},()=>({x:rnd()*VW,ph:rnd(),s:.7+rnd()*.5}));
function drawPirate(){
  for(let k=0;k<2;k++){const x=wrapX(80+k*200-bgx*.07,VW+260)-130,mx=x+(k?-80:80);
    ctx.fillStyle='rgba(40,25,20,.8)';ctx.beginPath();ctx.moveTo(x-90,SURF-6);ctx.lineTo(x+90,SURF-6);ctx.quadraticCurveTo(x+70,SURF+40,x,SURF+44);ctx.quadraticCurveTo(x-70,SURF+40,x-90,SURF-6);ctx.fill();
    const fl=(t*1.3+k*.7)%3;if(fl<.25){const g=ctx.createRadialGradient(mx,SURF+20,0,mx,SURF+20,40);g.addColorStop(0,'rgba(255,200,100,'+(1-fl*4)+')');g.addColorStop(1,'rgba(255,120,40,0)');ctx.fillStyle=g;ctx.fillRect(mx-40,SURF-20,80,80)}}
  for(const b of cannonballs){const p=(t*.18*b.s+b.ph)%1,x=wrapX(b.x-bgx*.3,VW),y=SURF+30+p*(FLOOR-SURF-40);
    ctx.fillStyle='rgba(255,255,255,.35)';for(let i=1;i<5;i++){ctx.beginPath();ctx.arc(x+Math.sin(i*2+t*3)*4,y-i*14,2+i*.6,0,7);ctx.fill()}
    ctx.fillStyle='rgba(30,30,36,.95)';ctx.beginPath();ctx.arc(x,y,7*b.s+3,0,7);ctx.fill()}
  const cx=wrapX(200-bgx*.45,VW+120)-60;ctx.fillStyle='rgba(50,45,45,.9)';ctx.save();ctx.translate(cx,FLOOR-10);ctx.rotate(-.35);ctx.beginPath();ctx.roundRect(-30,-8,60,16,6);ctx.fill();ctx.restore();
  ctx.fillStyle='rgba(90,60,40,.9)';ctx.beginPath();ctx.arc(cx-6,FLOOR-4,9,0,7);ctx.fill();
}
// 24 Toxic Lagoon: murky green glow, leaking barrels, glowing green bubbles
const toxBub=Array.from({length:30},()=>({x:rnd()*VW,y:rnd()*VH,r:2+rnd()*6,s:.5+rnd()}));
const barrels=Array.from({length:3},(_,i)=>({x:i*120+rnd()*60,a:(rnd()-.5)*1.2}));
function drawToxic(){
  for(let k=0;k<3;k++){const y=200+k*130,x=wrapX(k*140-bgx*.1+t*6,VW+300)-150,g=ctx.createRadialGradient(x,y,0,x,y,150);g.addColorStop(0,'rgba(120,255,80,.13)');g.addColorStop(1,'rgba(120,255,80,0)');ctx.fillStyle=g;ctx.fillRect(x-150,y-150,300,300)}
  for(const b of barrels){const x=wrapX(b.x-bgx*.45,VW+60)-30;
    const g=ctx.createRadialGradient(x+14,FLOOR-2,0,x+14,FLOOR-2,26);g.addColorStop(0,'rgba(140,255,60,.6)');g.addColorStop(1,'rgba(140,255,60,0)');ctx.fillStyle=g;ctx.fillRect(x-12,FLOOR-28,52,30);
    ctx.save();ctx.translate(x,FLOOR-10);ctx.rotate(b.a);ctx.fillStyle='rgba(200,170,40,.9)';ctx.fillRect(-12,-16,24,32);ctx.fillStyle='rgba(40,40,30,.8)';ctx.fillRect(-12,-8,24,4);ctx.fillRect(-12,6,24,4);ctx.restore()}
  ctx.lineWidth=1.5;
  for(const b of toxBub){const x=wrapX(b.x-bgx*.25+Math.sin(t*2+b.y)*6,VW),y=wrapX(b.y-t*40*b.s,VH);ctx.strokeStyle='rgba(160,255,90,.7)';ctx.fillStyle='rgba(160,255,90,.18)';ctx.beginPath();ctx.arc(x,y,b.r,0,7);ctx.fill();ctx.stroke()}
}
// 25 Turtle Highway: sea turtles cruise along current lanes
const turtles=Array.from({length:5},(_,i)=>({y:110+i*90+rnd()*30,ph:rnd()*6,s:.6+rnd()*.5,sp:14+rnd()*16,x:rnd()*VW}));
function turtle(x,y,s,ph){const f=Math.sin(t*3+ph)*.5;
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='rgba(120,190,120,.85)';
  [[-12,-12,-1],[-12,12,1],[16,-10,-1],[16,10,1]].forEach(([dx,dy,d])=>{ctx.save();ctx.translate(dx,dy);ctx.rotate(d*(.6+f*(dx<0?1:-.6)));ctx.beginPath();ctx.ellipse(-6,0,11,4,0,0,7);ctx.fill();ctx.restore()});
  ctx.beginPath();ctx.ellipse(-26,0,8,6,0,0,7);ctx.fill();
  ctx.fillStyle='rgba(110,80,40,.95)';ctx.beginPath();ctx.ellipse(0,0,22,15,0,0,7);ctx.fill();
  ctx.strokeStyle='rgba(180,140,70,.9)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-10,-12);ctx.lineTo(-6,0);ctx.lineTo(-10,12);ctx.moveTo(10,-12);ctx.lineTo(6,0);ctx.lineTo(10,12);ctx.moveTo(-6,0);ctx.lineTo(6,0);ctx.stroke();
  ctx.fillStyle='#08303f';ctx.beginPath();ctx.arc(-29,-2,1.5,0,7);ctx.fill();ctx.restore()}
function drawTurtles(){
  ctx.strokeStyle='rgba(255,255,255,.18)';ctx.lineWidth=2;ctx.beginPath();
  for(let i=0;i<9;i++){const y=80+i*58,o=wrapX(bgx*.6+i*37,80);for(let x=-o;x<VW;x+=80){ctx.moveTo(x,y);ctx.lineTo(x+40,y)}}ctx.stroke();
  for(const u of turtles)turtle(wrapX(u.x-bgx*.2-t*u.sp,VW+100)-50,u.y+Math.sin(t*.8+u.ph)*8,u.s,u.ph);
}
// 26 Crystal Mine: wooden mine supports, lanterns, a rail track and glowing gem clusters
const gems=Array.from({length:8},(_,i)=>({x:i*48+rnd()*20,top:rnd()<.5,s:.6+rnd()*.7,c:['200,120,255','90,230,255','255,120,180'][i%3]}));
function gemCluster(x,y,s,c,up){const d=up?-1:1;
  const g=ctx.createRadialGradient(x,y+d*20*s,0,x,y+d*20*s,40*s);g.addColorStop(0,'rgba('+c+',.35)');g.addColorStop(1,'rgba('+c+',0)');ctx.fillStyle=g;ctx.fillRect(x-40*s,y-60*s,80*s,120*s);
  ctx.fillStyle='rgba('+c+',.85)';ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=1;
  for(let i=-1;i<=1;i++){const h=(i?22:34)*s,w=7*s;ctx.save();ctx.translate(x+i*9*s,y);ctx.rotate(i*.35*-d);ctx.beginPath();ctx.moveTo(-w,0);ctx.lineTo(-w,d*h);ctx.lineTo(0,d*(h+8*s));ctx.lineTo(w,d*h);ctx.lineTo(w,0);ctx.fill();ctx.stroke();ctx.restore()}}
function drawMine(){
  const o=wrapX(bgx*.35,140);ctx.strokeStyle='rgba(90,60,35,.5)';ctx.lineWidth=10;ctx.lineCap='butt';
  for(let x=-o;x<VW+140;x+=140){ctx.beginPath();ctx.moveTo(x,FLOOR);ctx.lineTo(x,SURF+40);ctx.lineTo(x+70,SURF+30);ctx.lineTo(x+140,SURF+40);ctx.stroke();
    const a=.5+.1*Math.sin(t*8+x),lg=ctx.createRadialGradient(x+70,SURF+50,0,x+70,SURF+50,40);lg.addColorStop(0,'rgba(255,200,100,'+a+')');lg.addColorStop(1,'rgba(255,200,100,0)');ctx.fillStyle=lg;ctx.fillRect(x+30,SURF+10,80,80);
    ctx.fillStyle='rgba(255,220,140,.9)';ctx.fillRect(x+66,SURF+40,8,12)}
  ctx.strokeStyle='rgba(120,110,100,.7)';ctx.lineWidth=2;const ro=wrapX(bgx*.5,20);ctx.beginPath();ctx.moveTo(0,FLOOR-3);ctx.lineTo(VW,FLOOR-3);for(let x=-ro;x<VW;x+=20){ctx.moveTo(x,FLOOR-6);ctx.lineTo(x,FLOOR)}ctx.stroke();
  for(const g of gems)gemCluster(wrapX(g.x-bgx*.45,VW+60)-30,g.top?SURF+4:FLOOR,g.s,g.c,!g.top);
}
// 27 Penguin Plunge: ice floes on the surface, penguins diving down and shooting back up
const penguins=Array.from({length:4},(_,i)=>({x:i*95+rnd()*40,ph:rnd(),s:.7+rnd()*.4}));
function drawPenguins(){
  ctx.fillStyle='rgba(240,250,255,.9)';const fo=wrapX(bgx*.2,180);
  for(let x=-fo;x<VW+180;x+=180){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+130,0);ctx.lineTo(x+120,SURF+16);ctx.lineTo(x+10,SURF+12);ctx.fill()}
  for(const p of penguins){const q=(t*.22+p.ph)%1,down=q<.5,x=wrapX(p.x-bgx*.25+Math.sin(q*6)*30,VW+60)-30,y=SURF+20+Math.sin(q*3.14)*360,s=p.s;
    ctx.save();ctx.translate(x,y);ctx.rotate(down?2.84:.3);ctx.scale(s,s);
    ctx.fillStyle='#1d2433';ctx.beginPath();ctx.ellipse(0,0,10,22,0,0,7);ctx.fill();ctx.fillStyle='#f4f8fb';ctx.beginPath();ctx.ellipse(2,2,6,17,0,0,7);ctx.fill();
    ctx.fillStyle='#ffb020';ctx.beginPath();ctx.moveTo(-2,-21);ctx.lineTo(2,-30);ctx.lineTo(5,-20);ctx.fill();
    ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-3,-14,2.4,0,7);ctx.fill();ctx.fillStyle='#000';ctx.beginPath();ctx.arc(-3,-14,1.2,0,7);ctx.fill();
    ctx.fillStyle='#1d2433';ctx.beginPath();ctx.ellipse(-9,2,3,12,.3+Math.sin(t*10+p.ph*9)*.3,0,7);ctx.fill();ctx.restore();
    ctx.fillStyle='rgba(255,255,255,.5)';for(let i=1;i<4;i++){ctx.beginPath();ctx.arc(x+Math.sin(i+t*4)*4,y+(down?-1:1)*i*14,2+i*.5,0,7);ctx.fill()}}
  ctx.fillStyle='rgba(255,255,255,.6)';for(const f of snow){ctx.beginPath();ctx.arc(wrapX(f.x-bgx*.3,VW),wrapX(f.y+t*15,VH),f.r*.7,0,7);ctx.fill()}
}
// 28 Mangrove Roots: tangled roots hanging from the surface, dappled light, little minnows
const roots=Array.from({length:7},(_,i)=>({x:i*60+rnd()*30,l:160+rnd()*260,c:(rnd()-.5)*80}));
const minnows=Array.from({length:12},()=>({x:rnd()*VW,y:SURF+60+rnd()*400,ph:rnd()*6}));
function drawMangrove(){
  for(let i=0;i<6;i++){const x=wrapX(i*70-bgx*.05,VW+60)-30;ctx.fillStyle='rgba(255,250,200,'+(.08+.05*Math.sin(t+i))+')';ctx.beginPath();ctx.moveTo(x,SURF);ctx.lineTo(x+20,SURF);ctx.lineTo(x+70,FLOOR);ctx.lineTo(x+40,FLOOR);ctx.fill()}
  ctx.fillStyle='rgba(60,90,40,.55)';ctx.fillRect(0,0,VW,SURF+6);
  ctx.strokeStyle='rgba(70,50,30,.75)';ctx.lineCap='round';
  for(const r of roots){const x=wrapX(r.x-bgx*.25,VW+80)-40;
    for(let j=0;j<3;j++){ctx.lineWidth=7-j*2;ctx.beginPath();ctx.moveTo(x+j*6,SURF);ctx.bezierCurveTo(x+r.c+j*10,SURF+r.l*.3,x-r.c-j*14,SURF+r.l*.7,x+j*18-10,SURF+r.l*(1-j*.15));ctx.stroke()}}
  ctx.fillStyle='rgba(220,230,180,.6)';
  for(const m of minnows){const x=wrapX(m.x-bgx*.35+Math.sin(t*.7+m.ph)*30,VW),y=m.y+Math.sin(t*1.3+m.ph)*10;ctx.beginPath();ctx.ellipse(x,y,5,2,0,0,7);ctx.moveTo(x+4,y);ctx.lineTo(x+8,y-2.5);ctx.lineTo(x+8,y+2.5);ctx.fill()}
}
// 29 Electric Eels: glowing eels slither past and zap the water now and then (zap() in levels.js)
const eels=Array.from({length:3},(_,i)=>({y:150+i*150+rnd()*40,ph:rnd()*6,sp:20+rnd()*20,x:rnd()*VW}));
function drawEels(){
  ctx.lineCap='round';
  for(const e of eels){const hx=wrapX(e.x-bgx*.2-t*e.sp,VW+260)-80,yy=i=>e.y+Math.sin(t*4+e.ph-i*.45)*14;
    for(let pass=0;pass<2;pass++){ctx.strokeStyle=pass?'rgba(255,240,120,.9)':'rgba(255,240,120,.18)';ctx.lineWidth=pass?7:18;ctx.beginPath();
      for(let i=0;i<=20;i++)i?ctx.lineTo(hx+i*8,yy(i)):ctx.moveTo(hx,yy(0));ctx.stroke()}
    ctx.fillStyle='#08303f';ctx.beginPath();ctx.arc(hx+1,yy(0)-1.5,1.6,0,7);ctx.fill()}
  if(zap()>0){ctx.strokeStyle='rgba(200,240,255,.95)';ctx.lineWidth=2.5;ctx.beginPath();let x=0,y=180+((t/3.1|0)%3)*120;ctx.moveTo(x,y);while(x<VW){x+=18;y+=Math.sin(x*7.3+t*40)*16;ctx.lineTo(x,y)}ctx.stroke()}
}
// 30 Shark Reef: shark silhouettes cruise past a dark reef (a little scary)
const sharks=[{y:180,ph:rnd()*6,sp:26,s:.9},{y:380,ph:rnd()*6,sp:36,s:1.2}];
function shark(x,y,s,ph){const w=Math.sin(t*3+ph)*.25;
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='rgba(40,60,80,.8)';
  ctx.beginPath();ctx.moveTo(-60,0);ctx.quadraticCurveTo(-30,-20,20,-12);ctx.quadraticCurveTo(50,-6,60,0);ctx.quadraticCurveTo(50,8,20,10);ctx.quadraticCurveTo(-30,16,-60,0);ctx.fill();
  ctx.beginPath();ctx.moveTo(-10,-15);ctx.lineTo(4,-40);ctx.lineTo(14,-12);ctx.fill();
  ctx.beginPath();ctx.moveTo(-10,6);ctx.lineTo(4,26);ctx.lineTo(10,8);ctx.fill();
  ctx.save();ctx.translate(56,0);ctx.rotate(w);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(24,-24);ctx.lineTo(16,0);ctx.lineTo(24,20);ctx.fill();ctx.restore();
  ctx.fillStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.arc(-44,-4,2.2,0,7);ctx.fill();
  ctx.strokeStyle='rgba(20,30,40,.6)';ctx.lineWidth=1.2;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(-32+i*5,-4);ctx.lineTo(-34+i*5,6);ctx.stroke()}
  ctx.restore()}
function drawSharks(){
  wall(wallBotFar,.15,false,30,80,'rgba(10,40,60,.6)');
  for(const s of sharks)shark(VW+140-wrapX(t*s.sp+s.ph*50,VW+300),s.y+Math.sin(t*.7+s.ph)*20,s.s,s.ph);
  wall(wallBotNear,.3,false,10,50,'rgba(15,55,75,.8)');
}
