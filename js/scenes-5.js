// Background scenery for levels 41 to 50 (the hunting shark is still around).
// 41 Sunken Library: tall bookshelves and books flapping their pages like birds
const books=Array.from({length:6},(_,i)=>({x:i*70+rnd()*30,y:140+rnd()*300,ph:rnd()*6,c:['#c84a4a','#3a7ac8','#4aa06a','#d8a030','#8a5ac8','#e07a3a'][i]}));
function drawLibrary(){
  const o=wrapX(bgx*.15,130);
  for(let x=-o;x<VW+130;x+=130){ctx.fillStyle='rgba(90,60,35,.5)';ctx.fillRect(x+10,SURF+60,100,FLOOR-SURF-60);
    for(let s=0;s<6;s++){const sy=SURF+90+s*78;ctx.fillStyle='rgba(60,40,22,.6)';ctx.fillRect(x+10,sy+48,100,6);
      for(let b=0;b<9;b++){const h=30+((b*7+s*3)%5)*4;ctx.fillStyle=['rgba(170,70,60,.55)','rgba(60,110,170,.55)','rgba(80,150,100,.55)','rgba(210,160,60,.55)'][(b+s)%4];ctx.fillRect(x+16+b*10,sy+48-h,8,h)}}}
  for(const b of books){const x=wrapX(b.x-bgx*.35,VW+60)-30,y=b.y+Math.sin(t*1.2+b.ph)*14,f=Math.sin(t*5+b.ph)*.5+.6;
    ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t+b.ph)*.15);ctx.fillStyle=b.c;ctx.fillRect(-2,-10,4,20);ctx.fillStyle='#f8f0dc';
    for(const d of[-1,1]){ctx.beginPath();ctx.moveTo(0,-9);ctx.lineTo(d*16*f,-12);ctx.lineTo(d*16*f,8);ctx.lineTo(0,9);ctx.fill()}ctx.restore()}
}
// 42 Carnival Reef: a turning Ferris wheel and strings of bunting flags
function drawCarnival(){
  const wx=wrapX(250-bgx*.06,VW+260)-130,wy=330,R2=110;
  ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(wx,wy);ctx.lineTo(wx-60,FLOOR);ctx.moveTo(wx,wy);ctx.lineTo(wx+60,FLOOR);ctx.stroke();
  ctx.lineWidth=3;ctx.beginPath();ctx.arc(wx,wy,R2,0,7);ctx.stroke();
  for(let i=0;i<8;i++){const a=t*.4+i*.785,x=wx+Math.cos(a)*R2,y=wy+Math.sin(a)*R2;ctx.strokeStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.moveTo(wx,wy);ctx.lineTo(x,y);ctx.stroke();
    ctx.fillStyle=['rgba(255,93,115,.85)','rgba(255,210,63,.85)','rgba(94,200,255,.85)','rgba(140,230,120,.85)'][i%4];ctx.fillRect(x-10,y,20,14)}
  ctx.fillStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.arc(wx,wy,8,0,7);ctx.fill();
  const o=wrapX(bgx*.5,120);ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=1.5;
  for(let x=-o;x<VW+120;x+=120){ctx.beginPath();ctx.moveTo(x,SURF+16);ctx.quadraticCurveTo(x+60,SURF+64,x+120,SURF+16);ctx.stroke();
    for(let k=1;k<6;k++){const fx=x+k*20,fy=SURF+16+Math.sin(k/6*3.14)*24;ctx.fillStyle=['#ff5d73','#ffd23f','#5ec8ff','#8ce678','#c77dff'][k-1];ctx.beginPath();ctx.moveTo(fx-6,fy);ctx.lineTo(fx+6,fy);ctx.lineTo(fx,fy+12);ctx.fill()}}
}
// 43 Clam Garden: giant clams slowly opening to show glowing pearls
const clams=Array.from({length:4},(_,i)=>({x:i*100+rnd()*40,ph:rnd()*6,s:.8+rnd()*.5}));
function drawClams(){
  for(const c of clams){const x=wrapX(c.x-bgx*.5,VW+100)-50,op=Math.max(0,Math.sin(t*.8+c.ph))*.7;
    ctx.save();ctx.translate(x,FLOOR-10);ctx.scale(c.s,c.s);
    ctx.fillStyle='rgba(210,130,170,.95)';ctx.beginPath();ctx.ellipse(0,0,30,10,0,0,3.14);ctx.fill();
    if(op>.15){const g=ctx.createRadialGradient(0,-5,0,0,-5,22);g.addColorStop(0,'rgba(255,255,255,'+op+')');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(-22,-27,44,44);ctx.fillStyle='#fff8fc';ctx.beginPath();ctx.arc(0,-5,7,0,7);ctx.fill()}
    ctx.save();ctx.translate(-28,0);ctx.rotate(-op);ctx.fillStyle='rgba(240,170,200,.95)';ctx.beginPath();ctx.ellipse(28,0,30,16,0,3.14,6.29);ctx.fill();
    ctx.strokeStyle='rgba(255,220,235,.8)';ctx.lineWidth=1.5;for(let i=1;i<6;i++){ctx.beginPath();ctx.moveTo(28,0);ctx.lineTo(28+Math.cos(3.14+i*.52)*28,Math.sin(3.14+i*.52)*14);ctx.stroke()}ctx.restore();ctx.restore()}
  for(const p of sparkles){const s=Math.max(0,Math.sin(t*1.8+p.ph));ctx.fillStyle='rgba(255,220,240,'+s*.7+')';star4(wrapX(p.x-bgx*.2,VW),p.y,p.s*s*.6)}
}
// 44 Geyser Field: rocky vents that burst into tall columns of steam
const geysers=Array.from({length:3},(_,i)=>({x:i*130+rnd()*50,ph:rnd()*6}));
function drawGeysers(){
  for(const g of geysers){const x=wrapX(g.x-bgx*.5,VW+130)-65,p=wrapX(t*.35+g.ph,1);
    ctx.fillStyle='rgba(70,60,55,.9)';ctx.beginPath();ctx.moveTo(x-26,FLOOR);ctx.lineTo(x-8,FLOOR-30);ctx.lineTo(x+8,FLOOR-30);ctx.lineTo(x+26,FLOOR);ctx.fill();
    ctx.fillStyle='rgba(255,150,70,.8)';ctx.fillRect(x-7,FLOOR-32,14,4);
    if(p<.45){const h=Math.sin(p/.45*3.14)*360;for(let i=0;i<14;i++){const f=i/14;ctx.fillStyle='rgba(235,240,245,'+(.5*(1-f))+')';ctx.beginPath();ctx.arc(x+Math.sin(t*4+i)*6*f,FLOOR-30-f*h,6+f*16+Math.sin(t*6+i)*3,0,7);ctx.fill()}}
    else{ctx.fillStyle='rgba(230,235,240,.4)';for(let i=0;i<3;i++){const q=wrapX(t*1.5+i/3,1);ctx.beginPath();ctx.arc(x+Math.sin(t*3+i)*4,FLOOR-32-q*40,3+q*4,0,7);ctx.fill()}}}
}
// 45 Octopus Garden: two friendly octopuses bobbing and waving their arms
const octos=[{x:70,y:200,c:'255,140,170',ph:0},{x:270,y:380,c:'190,140,255',ph:2}];
function drawOctopus(){
  for(const o of octos){const x=wrapX(o.x-bgx*.2,VW+120)-60,y=o.y+Math.sin(t*1.2+o.ph)*18;
    ctx.strokeStyle='rgba('+o.c+',.9)';ctx.lineWidth=6;ctx.lineCap='round';
    for(let i=0;i<6;i++){const bx=x-20+i*8;ctx.beginPath();ctx.moveTo(bx,y+10);for(let k=1;k<=6;k++)ctx.lineTo(bx+Math.sin(t*3+i+k*.7+o.ph)*k*2.2+(i-2.5)*k*1.2,y+10+k*7);ctx.stroke()}
    ctx.fillStyle='rgba('+o.c+',.95)';ctx.beginPath();ctx.ellipse(x,y-6,26,24,0,0,7);ctx.fill();
    ctx.fillStyle='#fff';for(const d of[-9,9]){ctx.beginPath();ctx.arc(x+d,y-6,6,0,7);ctx.fill()}
    ctx.fillStyle='#1a1a2a';for(const d of[-9,9]){ctx.beginPath();ctx.arc(x+d+1,y-5,3,0,7);ctx.fill()}
    ctx.strokeStyle='#1a1a2a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y+4,5,.3,2.84);ctx.stroke()}
}
// 46 Whale Song: a huge whale glides past, singing rings of sound
function drawWhale(){
  const x=VW+260-wrapX(t*14,VW+520),y=230+Math.sin(t*.5)*14,f=Math.sin(t)*10;
  for(let i=0;i<3;i++){const q=wrapX(t*.4+i/3,1);ctx.strokeStyle='rgba(160,210,255,'+(.5*(1-q))+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x-150,y,20+q*160,2.2,4.1);ctx.stroke()}
  ctx.fillStyle='rgba(70,110,160,.6)';ctx.beginPath();ctx.moveTo(x-150,y);ctx.quadraticCurveTo(x-120,y-60,x+40,y-46);ctx.quadraticCurveTo(x+120,y-34,x+150,y+4);ctx.quadraticCurveTo(x+60,y+50,x-90,y+26);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(x+140,y+4);ctx.lineTo(x+200,y-30+f);ctx.lineTo(x+186,y+4);ctx.lineTo(x+200,y+38+f);ctx.fill();
  ctx.beginPath();ctx.ellipse(x-40,y+34,32,8,.5,0,7);ctx.fill();
  ctx.strokeStyle='rgba(170,200,235,.35)';ctx.lineWidth=2;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(x-130,y+8+i*5);ctx.quadraticCurveTo(x-90,y+16+i*5,x-40,y+12+i*4);ctx.stroke()}
  ctx.fillStyle='rgba(220,240,255,.8)';ctx.beginPath();ctx.arc(x-112,y+2,4,0,7);ctx.fill();
}
// 47 Lighthouse Cove: a lighthouse beam sweeping down through the water onto rocky ground
function drawLighthouse(){
  const px=wrapX(200-bgx*.05,VW+200)-100,a=Math.sin(t*.7)*.8;
  ctx.save();ctx.translate(px,SURF-10);ctx.rotate(a);const g=ctx.createLinearGradient(0,0,0,620);g.addColorStop(0,'rgba(255,245,190,.45)');g.addColorStop(1,'rgba(255,245,190,0)');
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(-6,0);ctx.lineTo(6,0);ctx.lineTo(90,620);ctx.lineTo(-90,620);ctx.fill();ctx.restore();
  ctx.fillStyle='rgba(255,250,210,.95)';ctx.beginPath();ctx.arc(px,SURF-6,9,0,7);ctx.fill();
  for(let k=0;k<4;k++){const x=wrapX(k*110-bgx*.4,VW+110)-55;ctx.fillStyle='rgba(40,50,60,.75)';ctx.beginPath();ctx.ellipse(x,FLOOR,50,26+k%2*12,0,3.14,6.29);ctx.fill();
    if(k===1){ctx.strokeStyle='rgba(120,110,90,.9)';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x+30,FLOOR-70);ctx.lineTo(x+30,FLOOR-20);ctx.moveTo(x+18,FLOOR-60);ctx.lineTo(x+42,FLOOR-60);ctx.stroke();
      ctx.beginPath();ctx.arc(x+30,FLOOR-36,16,.3,2.84);ctx.stroke();ctx.beginPath();ctx.arc(x+30,FLOOR-76,6,0,7);ctx.stroke()}}
}
// 48 Clockwork Depths: brass gears and clock faces ticking away
const clockBg=[{x:80,y:170,r:44},{x:290,y:330,r:60},{x:150,y:470,r:30}];
function drawClocks(){
  for(const g of gearsBg)gear(wrapX(g.x+40-bgx*.1,VW+140)-70,g.y+60,g.r*.8,-t*g.s*.4,'rgba(170,130,60,.35)');
  for(const c of clockBg){const x=wrapX(c.x-bgx*.18,VW+140)-70,y=c.y;
    ctx.fillStyle='rgba(240,225,180,.75)';ctx.strokeStyle='rgba(150,110,50,.9)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(x,y,c.r,0,7);ctx.fill();ctx.stroke();
    ctx.fillStyle='rgba(90,60,30,.9)';for(let i=0;i<12;i++){const a=i*.5236;ctx.fillRect(x+Math.cos(a)*c.r*.8-1.5,y+Math.sin(a)*c.r*.8-1.5,3,3)}
    ctx.strokeStyle='rgba(60,40,20,.95)';ctx.lineCap='round';const m=Math.floor(t*2)*.1047,h=t*.1;
    ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.sin(h)*c.r*.45,y-Math.cos(h)*c.r*.45);ctx.stroke();
    ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.sin(m)*c.r*.7,y-Math.cos(m)*c.r*.7);ctx.stroke()}
}
// 49 Rainy Day: raindrops ringing the surface, rain streaks, an upside-down umbrella floating like a boat
const drops=Array.from({length:12},()=>({x:rnd()*VW,ph:rnd()}));
function drawRainy(){
  for(const d of drops){const q=wrapX(t*.9+d.ph,1);ctx.strokeStyle='rgba(255,255,255,'+(.6*(1-q))+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(wrapX(d.x-bgx*.1,VW),SURF+4,4+q*26,2+q*6,0,0,7);ctx.stroke()}
  ctx.strokeStyle='rgba(220,235,255,.35)';ctx.lineWidth=1;for(const m of motes){const x=wrapX(m.x-bgx*.3,VW),y=wrapX(m.y+t*160,FLOOR-SURF)+SURF;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-2,y+10);ctx.stroke()}
  const ux=wrapX(260-bgx*.12,VW+120)-60;ctx.save();ctx.translate(ux,SURF+Math.sin(t*2)*2);ctx.rotate(Math.sin(t*1.3)*.15);
  ['#ff5d73','#ffd23f','#5ec8ff','#8ce678'].forEach((c,i)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,28,i*.785,(i+1)*.785);ctx.fill()});
  ctx.strokeStyle='#5a3a20';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-24);ctx.arc(5,-24,5,3.14,0);ctx.stroke();ctx.restore();
}
// 50 Shark Fortress: the sharks' dark castle with red flags and sharks on patrol
function drawFortress(){
  const px=wrapX(200-bgx*.06,VW+340)-170;ctx.fillStyle='rgba(30,40,50,.6)';
  ctx.fillRect(px-120,FLOOR-150,240,150);for(let i=0;i<8;i++)ctx.fillRect(px-120+i*32,FLOOR-166,18,18);
  for(const[d,h]of[[-160,260],[120,260]]){ctx.fillStyle='rgba(30,40,50,.6)';ctx.fillRect(px+d,FLOOR-h,40,h);for(let i=0;i<3;i++)ctx.fillRect(px+d+i*15,FLOOR-h-12,10,12);
    const fy=FLOOR-h-12;ctx.fillStyle='rgba(200,40,40,.85)';ctx.fillRect(px+d+19,fy-40,2,40);ctx.beginPath();ctx.moveTo(px+d+21,fy-40);ctx.lineTo(px+d+46+Math.sin(t*3)*4,fy-32);ctx.lineTo(px+d+21,fy-24);ctx.fill();
    ctx.fillStyle='rgba(255,90,60,'+(.5+.3*Math.sin(t*2+d))+')';ctx.fillRect(px+d+14,FLOOR-h+40,12,18)}
  ctx.fillStyle='rgba(10,14,20,.8)';ctx.beginPath();ctx.moveTo(px-26,FLOOR);ctx.lineTo(px-26,FLOOR-50);ctx.arc(px,FLOOR-50,26,3.14,0);ctx.lineTo(px+26,FLOOR);ctx.fill();
  for(const s of sharks)shark(VW+140-wrapX(t*s.sp*1.3+s.ph*50,VW+300),s.y-40+Math.sin(t*.7+s.ph)*20,s.s*.8,s.ph);
}
