// Background scenery for levels 80 to 89 (Heart of the Ocean, the endless finale, is level 90).
// 80 Tea Party: floating teacups with steam, a big teapot on the sea bed, drifting sugar cubes
const teaCups=Array.from({length:4},(_,i)=>({x:i*100+rnd()*40,y:120+rnd()*320,c:['#ff9ab8','#9ad8ff','#ffe27a','#b8f0a0'][i],ph:rnd()*6}));
function teacup(x,y,c){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x-16,y-8);ctx.lineTo(x+16,y-8);ctx.quadraticCurveTo(x+14,y+12,x,y+12);ctx.quadraticCurveTo(x-14,y+12,x-16,y-8);ctx.fill();
  ctx.strokeStyle=c;ctx.lineWidth=3;ctx.beginPath();ctx.arc(x+17,y,5,-1.4,1.4);ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.ellipse(x,y+14,20,3,0,0,7);ctx.fill();ctx.fillStyle='rgba(150,90,40,.8)';ctx.beginPath();ctx.ellipse(x,y-8,15,3,0,0,7);ctx.fill()}
function drawTeaParty(){
  const px=wrapX(240-bgx*.3,VW+200)-100,py=FLOOR-40;ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.ellipse(px,py,46,36,0,0,7);ctx.fill();
  ctx.beginPath();ctx.moveTo(px+40,py-6);ctx.quadraticCurveTo(px+70,py-10,px+78,py-38);ctx.lineTo(px+70,py-36);ctx.quadraticCurveTo(px+62,py-14,px+38,py+8);ctx.fill();
  ctx.fillStyle='rgba(255,140,180,.8)';ctx.fillRect(px-44,py-6,88,8);ctx.beginPath();ctx.arc(px,py-40,7,0,7);ctx.fill();
  for(const c of teaCups){const x=wrapX(c.x-bgx*.25,VW+60)-30,y=c.y+Math.sin(t*1.2+c.ph)*12;ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t+c.ph)*.15);teacup(0,0,c.c);ctx.restore();
    ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=2;for(let k=0;k<2;k++){const q=wrapX(t*.6+k*.5+c.ph,1);ctx.beginPath();ctx.moveTo(x-4+k*8,y-12-q*30);ctx.quadraticCurveTo(x+4+k*8,y-18-q*30,x-4+k*8,y-26-q*30);ctx.stroke()}}
  ctx.fillStyle='rgba(255,255,255,.75)';for(const m of motes.slice(0,10)){const x=wrapX(m.x-bgx*.4,VW),y=wrapX(m.y+t*20,FLOOR-SURF)+SURF;ctx.save();ctx.translate(x,y);ctx.rotate(t+m.x);ctx.fillRect(-4,-4,8,8);ctx.restore()}
}
// 81 Lava Lamp: big wax blobs slowly rising and sinking in a glowing column of colour
const lavaBlobs=Array.from({length:7},(_,i)=>({x:rnd()*VW,r:22+rnd()*30,sp:.05+rnd()*.06,ph:rnd(),c:i%2?'255,120,60':'255,80,160'}));
function drawLavaLamp(){
  for(const b of lavaBlobs){const q=wrapX(t*b.sp+b.ph,1),y=FLOOR-40-(q<.5?q*2:2-q*2)*(FLOOR-SURF-100),x=wrapX(b.x-bgx*.12+Math.sin(t*.5+b.ph*6)*20,VW+120)-60,s=1+.15*Math.sin(t*2+b.ph*9);
    const g=ctx.createRadialGradient(x,y,4,x,y,b.r*1.8);g.addColorStop(0,'rgba('+b.c+',.55)');g.addColorStop(1,'rgba('+b.c+',0)');ctx.fillStyle=g;ctx.fillRect(x-b.r*2,y-b.r*2,b.r*4,b.r*4);
    ctx.fillStyle='rgba('+b.c+',.8)';ctx.beginPath();ctx.ellipse(x,y,b.r*s,b.r/s,0,0,7);ctx.fill()}
  ctx.fillStyle='rgba(255,120,60,.6)';ctx.beginPath();for(let x=0;x<=VW;x+=20)ctx.ellipse(x,FLOOR-6,22,10+4*Math.sin(t*2+x),0,0,7);ctx.fill();
}
// 82 Origami Reef: paper cranes gliding across and folded paper fish
const cranes=Array.from({length:4},(_,i)=>({y:70+i*110+rnd()*40,sp:20+rnd()*20,ph:rnd()*6,c:['#ffffff','#ffd0e0','#d0f0ff','#fff0b0'][i]}));
function crane(x,y,c,f){ctx.fillStyle=c;ctx.strokeStyle='rgba(120,120,140,.5)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-24,y);ctx.lineTo(x,y+6);ctx.lineTo(x+22,y-8);ctx.lineTo(x+28,y-14);ctx.lineTo(x+20,y);ctx.lineTo(x,y+10);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='rgba(0,0,0,.08)';ctx.beginPath();ctx.moveTo(x-6,y+4);ctx.lineTo(x+4,y-22*f);ctx.lineTo(x+10,y+4);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x-6,y+4);ctx.lineTo(x-2,y-26*f);ctx.lineTo(x+10,y+4);ctx.fill();ctx.stroke()}
function drawOrigami(){
  for(const c of cranes){const x=wrapX(VW+40-t*c.sp-bgx*.15+c.ph*60,VW+80)-40,y=c.y+Math.sin(t+c.ph)*10;crane(x,y,c.c,Math.sin(t*3+c.ph))}
  for(const f of happyFish){const x=wrapX(f.x-bgx*.3,VW+60)-30,y=f.y+Math.sin(t+f.ph)*8;ctx.fillStyle=f.c;ctx.beginPath();ctx.moveTo(x-16,y);ctx.lineTo(x,y-10);ctx.lineTo(x+12,y);ctx.lineTo(x,y+10);ctx.closePath();ctx.moveTo(x+10,y);ctx.lineTo(x+22,y-8);ctx.lineTo(x+22,y+8);ctx.fill();
    ctx.strokeStyle='rgba(0,0,0,.15)';ctx.beginPath();ctx.moveTo(x,y-10);ctx.lineTo(x,y+10);ctx.stroke()}
}
// 83 Rainforest River: hanging vines, giant leaves and little frogs that hop
function drawRainforest(){
  const o=wrapX(bgx*.25,70),k0=Math.floor(bgx*.25/70);ctx.strokeStyle='rgba(60,130,50,.6)';ctx.lineWidth=4;
  for(let x=-o,k=k0;x<VW+70;x+=70,k++){const L=120+((k*53)%5)*40,s=Math.sin(t*.8+k)*8;ctx.beginPath();ctx.moveTo(x,0);ctx.quadraticCurveTo(x+s,L/2,x+s*1.5,L);ctx.stroke();
    ctx.fillStyle='rgba(90,170,70,.7)';for(let y=30;y<L;y+=34){ctx.beginPath();ctx.ellipse(x+s*y/L+7,y,8,4,.6,0,7);ctx.fill()}}
  for(let k=0;k<3;k++){const x=wrapX(k*140+50-bgx*.45,VW+140)-70,y=FLOOR-30,hop=Math.max(0,Math.sin(t*2.2+k*2)),fy=y-24-hop*30;
    ctx.fillStyle='rgba(40,140,60,.8)';ctx.beginPath();ctx.ellipse(x,y,40,12,0,0,7);ctx.fill();
    ctx.fillStyle='#5ed65e';ctx.beginPath();ctx.ellipse(x,fy,12,9,0,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x-5,fy-8,4,0,7);ctx.arc(x+5,fy-8,4,0,7);ctx.fill();
    ctx.fillStyle='#111';ctx.beginPath();ctx.arc(x-5,fy-8,2,0,7);ctx.arc(x+5,fy-8,2,0,7);ctx.fill()}
}
// 84 Stained Glass: tall coloured windows with beams of light falling through them
function drawStainedGlass(){
  const sp=150,o=wrapX(bgx*.15,sp);const cols=['255,80,80','255,210,60','80,160,255','120,220,120','200,100,255'];
  for(let x=-o,k=Math.floor(bgx*.15/sp);x<VW+sp;x+=sp,k++){const wx=x+20,wy=60;
    ctx.fillStyle='rgba(40,30,50,.6)';ctx.beginPath();ctx.moveTo(wx-4,wy+184);ctx.lineTo(wx-4,wy+40);ctx.arc(wx+36,wy+40,40,3.14,0);ctx.lineTo(wx+76,wy+184);ctx.fill();
    for(let r=0;r<4;r++)for(let c=0;c<2;c++){const ci=((k*3+r*2+c)%5+5)%5;ctx.fillStyle='rgba('+cols[ci]+',.75)';ctx.fillRect(wx+c*36+2,wy+r*44+2,32,40)}
    const a=.08+.04*Math.sin(t+k);ctx.fillStyle='rgba(255,240,200,'+a+')';ctx.beginPath();ctx.moveTo(wx,wy+180);ctx.lineTo(wx+72,wy+180);ctx.lineTo(wx+150,FLOOR);ctx.lineTo(wx+40,FLOOR);ctx.fill()}
}
// 85 Yarn Bay: balls of yarn rolling along the sea bed, loose threads drifting, knitted stripes
const yarns=[['#ff7aa8',0],['#7ac8ff',1.3],['#ffd23f',2.6],['#9be37a',3.9]];
function drawYarn(){
  for(let i=0;i<6;i++){ctx.fillStyle=i%2?'rgba(255,255,255,.08)':'rgba(255,120,160,.08)';ctx.fillRect(0,SURF+i*95,VW,40)}
  for(const[c,ph]of yarns){const r=26,x=wrapX(ph*90-bgx*.6,VW+r*4)-r*2,y=FLOOR-r,a=-(bgx*.6)/r;
    ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+r,y+r);ctx.quadraticCurveTo(x+r+30,y+r-6,x+r+60,y+r);ctx.stroke();
    ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=2;
    for(let k=-2;k<=2;k++){ctx.beginPath();ctx.ellipse(0,0,r*.95,Math.abs(k)*6+2,k*.5,0,7);ctx.stroke()}ctx.restore()}
  ctx.lineWidth=2;for(const s of sparkles.slice(0,6)){ctx.strokeStyle='rgba(255,180,210,.5)';const x=wrapX(s.x-bgx*.2,VW),y=s.y+Math.sin(t+s.ph)*10;ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x+14,y-14,x+20,y+14,x+36,y);ctx.stroke()}
}
// 86 Moon Base: the Earth hanging in a black sky, a domed base and a floating astronaut
function drawMoonBase(){
  for(const s of cstars){ctx.fillStyle='rgba(255,255,255,'+(.3+.4*Math.abs(Math.sin(t+s.ph)))+')';ctx.fillRect(wrapX(s.x-bgx*s.p,VW),s.y,1.6,1.6)}
  const ex=wrapX(280-bgx*.03,VW+200)-100,ey=110;ctx.fillStyle='rgba(70,140,255,.9)';ctx.beginPath();ctx.arc(ex,ey,34,0,7);ctx.fill();
  ctx.fillStyle='rgba(90,200,110,.9)';ctx.beginPath();ctx.ellipse(ex-8,ey-6,12,16,.4,0,7);ctx.ellipse(ex+14,ey+12,8,6,0,0,7);ctx.fill();
  ctx.fillStyle='rgba(180,180,195,.7)';ctx.fillRect(0,FLOOR-26,VW,26);ctx.fillStyle='rgba(120,120,140,.7)';
  for(let k=0;k<5;k++){const x=wrapX(k*90-bgx*.5,VW+90)-45;ctx.beginPath();ctx.ellipse(x,FLOOR-14,18,5,0,0,7);ctx.fill()}
  const bx=wrapX(120-bgx*.4,VW+260)-130;ctx.fillStyle='rgba(220,230,255,.6)';ctx.beginPath();ctx.arc(bx,FLOOR-26,44,3.14,0);ctx.fill();ctx.fillStyle='rgba(255,220,120,.8)';ctx.fillRect(bx-6,FLOOR-44,12,18);
  const ax=wrapX(200-bgx*.1+t*8,VW+80)-40,ay=260+Math.sin(t*.7)*30;ctx.save();ctx.translate(ax,ay);ctx.rotate(Math.sin(t*.5)*.4);
  ctx.fillStyle='rgba(250,250,255,.95)';ctx.fillRect(-10,-4,20,26);ctx.fillRect(-14,0,6,16);ctx.fillRect(8,0,6,16);ctx.fillRect(-9,22,7,12);ctx.fillRect(2,22,7,12);
  ctx.beginPath();ctx.arc(0,-14,13,0,7);ctx.fill();ctx.fillStyle='rgba(255,190,80,.9)';ctx.beginPath();ctx.ellipse(2,-14,8,6,0,0,7);ctx.fill();ctx.restore();
}
// 87 Kite Festival: colourful kites with long tails dancing near the surface
const kites=Array.from({length:4},(_,i)=>({x:i*95+rnd()*30,y:70+rnd()*80,c:['#ff5d73','#ffd23f','#5ec8ff','#9b7bff'][i],ph:rnd()*6}));
function drawKites(){
  for(const k of kites){const x=wrapX(k.x-bgx*.12,VW+80)-40+Math.sin(t*.9+k.ph)*12,y=k.y+Math.sin(t*1.3+k.ph)*14;
    ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y+26);ctx.lineTo(x-60,FLOOR);ctx.stroke();
    ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t*1.1+k.ph)*.2);ctx.fillStyle=k.c;ctx.beginPath();ctx.moveTo(0,-26);ctx.lineTo(18,0);ctx.lineTo(0,26);ctx.lineTo(-18,0);ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.6)';ctx.beginPath();ctx.moveTo(0,-26);ctx.lineTo(0,26);ctx.moveTo(-18,0);ctx.lineTo(18,0);ctx.stroke();
    ctx.strokeStyle=k.c;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,26);for(let i=1;i<=6;i++)ctx.lineTo(Math.sin(t*4+i+k.ph)*8,26+i*12);ctx.stroke();
    for(let i=2;i<=6;i+=2){ctx.fillStyle=i%4?'#fff':k.c;ctx.beginPath();ctx.ellipse(Math.sin(t*4+i+k.ph)*8,26+i*12,5,3,0,0,7);ctx.fill()}ctx.restore()}
}
// 88 Sunflower Shoals: tall sunflowers swaying and bumblebees buzzing about
function drawSunflowers(){
  const o=wrapX(bgx*.35,80),k0=Math.floor(bgx*.35/80);
  for(let x=-o,k=k0;x<VW+80;x+=80,k++){const h=180+((k*37)%4)*45,s=Math.sin(t*.9+k)*10,fx=x+s,fy=FLOOR-h;
    ctx.strokeStyle='rgba(70,140,50,.8)';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x,FLOOR);ctx.quadraticCurveTo(x,FLOOR-h/2,fx,fy);ctx.stroke();
    ctx.fillStyle='rgba(90,170,60,.8)';ctx.beginPath();ctx.ellipse(x+12,FLOOR-h*.4,14,6,-.5,0,7);ctx.fill();
    ctx.fillStyle='rgba(255,205,40,.9)';for(let i=0;i<12;i++){const a=i*.524+t*.2;ctx.beginPath();ctx.ellipse(fx+Math.cos(a)*18,fy+Math.sin(a)*18,10,5,a,0,7);ctx.fill()}
    ctx.fillStyle='rgba(110,70,30,.95)';ctx.beginPath();ctx.arc(fx,fy,13,0,7);ctx.fill()}
  for(let b=0;b<3;b++){const x=wrapX(b*130+t*40-bgx*.2,VW+60)-30,y=180+b*90+Math.sin(t*5+b)*12;ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.ellipse(x,y,9,6,0,0,7);ctx.fill();
    ctx.fillStyle='#222';ctx.fillRect(x-2,y-6,3,12);ctx.fillRect(x+4,y-5,2,10);ctx.fillStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.ellipse(x-1,y-8,5,4+Math.sin(t*40)*2,0,0,7);ctx.fill()}
}
// 89 Puzzle Sea: big jigsaw pieces drifting and slowly turning
const puzzles=Array.from({length:6},(_,i)=>({x:rnd()*VW,y:90+i*80,s:.7+rnd()*.6,ph:rnd()*6,c:['#ff7a7a','#7ad0ff','#ffd23f','#9be37a','#c79bff','#ffa860'][i]}));
function jigsaw(s){const h=20*s;ctx.beginPath();ctx.moveTo(-h,-h);ctx.lineTo(-h*.3,-h);ctx.arc(0,-h,h*.3,3.14,0);ctx.lineTo(h,-h);ctx.lineTo(h,-h*.3);ctx.arc(h,0,h*.3,-1.57,1.57);ctx.lineTo(h,h);
  ctx.lineTo(h*.3,h);ctx.arc(0,h,h*.3,0,3.14,true);ctx.lineTo(-h,h);ctx.lineTo(-h,h*.3);ctx.arc(-h,0,h*.3,1.57,-1.57,true);ctx.closePath()}
function drawPuzzle(){
  for(const p of puzzles){const x=wrapX(p.x-bgx*.2*p.s,VW+80)-40,y=p.y+Math.sin(t*.8+p.ph)*14;ctx.save();ctx.translate(x,y);ctx.rotate(t*.2+p.ph);
    jigsaw(p.s);ctx.fillStyle=p.c;ctx.fill();ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=2;ctx.stroke();ctx.restore()}
  ctx.fillStyle='rgba(255,255,255,.12)';for(let x=-wrapX(bgx*.5,40);x<VW;x+=40)ctx.fillRect(x,FLOOR-30,2,30);
}
