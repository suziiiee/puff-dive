// Background scenery for levels 51 to 60 (the water gets faster from here).
// 51 Coral Highway: speed streaks, a road with a dashed line, and a FAST sign
const streaks=Array.from({length:16},()=>({y:SURF+20+rnd()*(FLOOR-SURF-60),x:rnd()*VW,l:30+rnd()*70,s:1+rnd()}));
function drawHighway(){
  ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=2;for(const s of streaks){const x=wrapX(s.x-bgx*s.s*1.2,VW+s.l)-s.l;ctx.beginPath();ctx.moveTo(x,s.y);ctx.lineTo(x+s.l,s.y);ctx.stroke()}
  ctx.fillStyle='rgba(60,60,70,.75)';ctx.fillRect(0,FLOOR-22,VW,22);ctx.fillStyle='rgba(255,210,63,.9)';const o=wrapX(bgx,60);for(let x=-o;x<VW;x+=60)ctx.fillRect(x,FLOOR-13,30,4);
  const sx=wrapX(300-bgx*.5,VW+200)-60;ctx.fillStyle='rgba(120,120,130,.9)';ctx.fillRect(sx-2,FLOOR-110,4,90);ctx.fillStyle='rgba(40,150,80,.95)';ctx.fillRect(sx-30,FLOOR-140,60,34);
  ctx.fillStyle='#fff';ctx.font='20px "Lilita One",sans-serif';ctx.textAlign='center';ctx.fillText('FAST',sx,FLOOR-116);
}
// 52 Fireworks Bay: rockets fizz up from the sea bed and burst into colour
const fw=Array.from({length:4},(_,i)=>({x:50+i*90+rnd()*30,y:100+rnd()*200,ph:i*.25+rnd()*.1,c:['255,93,200','255,210,63','90,240,255','140,255,140'][i]}));
function drawFireworks(){
  for(const s of cstars){ctx.fillStyle='rgba(255,255,255,'+(.2+.3*Math.abs(Math.sin(t+s.ph)))+')';ctx.fillRect(wrapX(s.x-bgx*s.p,VW),s.y,1.5,1.5)}
  for(const f of fw){const q=wrapX(t*.45+f.ph,1),x=wrapX(f.x-bgx*.08,VW+80)-40;
    if(q<.25){ctx.fillStyle='rgba('+f.c+',.9)';ctx.beginPath();ctx.arc(x,FLOOR-(FLOOR-f.y)*q/.25,3,0,7);ctx.fill()}
    else{const p=(q-.25)/.75,r=10+p*70;for(let i=0;i<14;i++){const an=i*.449;ctx.fillStyle='rgba('+f.c+','+(1-p)+')';ctx.beginPath();ctx.arc(x+Math.cos(an)*r,f.y+Math.sin(an)*r+p*p*30,2.6*(1-p*.5),0,7);ctx.fill()}}}
}
// 53 Lily Pond: lily pads and pink flowers on the surface, a frog, long wavy stems
const pads=Array.from({length:5},(_,i)=>({x:i*80+rnd()*30,r:18+rnd()*10,f:i%2}));
function drawLilyPond(){
  for(const p of pads){const x=wrapX(p.x-bgx*.25,VW+80)-40;
    ctx.strokeStyle='rgba(60,120,60,.6)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,SURF+4);for(let y=SURF;y<FLOOR;y+=20)ctx.lineTo(x+Math.sin(y*.03+t+p.x)*8,y);ctx.stroke();
    ctx.fillStyle='rgba(80,170,80,.95)';ctx.beginPath();ctx.moveTo(x,SURF+2);ctx.ellipse(x,SURF+2,p.r,p.r*.35,0,.3,5.98);ctx.closePath();ctx.fill();
    if(p.f){blossom(x-4,SURF-4,8,'#ff9ac8');ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(x-4,SURF-4,3,0,7);ctx.fill()}}
  const fx=wrapX(pads[2].x-bgx*.25,VW+80)-40,hop=Math.max(0,Math.sin(t*1.5))*6;
  ctx.fillStyle='#5cb85c';ctx.beginPath();ctx.ellipse(fx,SURF-6-hop,11,8,0,0,7);ctx.fill();
  for(const d of[-6,6]){ctx.fillStyle='#5cb85c';ctx.beginPath();ctx.arc(fx+d,SURF-14-hop,4.5,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(fx+d,SURF-14-hop,3,0,7);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(fx+d,SURF-14-hop,1.5,0,7);ctx.fill()}
  ctx.fillStyle='rgba(30,40,30,.7)';for(const f of happyFish){const x=wrapX(f.x-bgx*.3-t*10,VW+80)-40,y=f.y+Math.sin(t*2+f.ph)*10,w=Math.sin(t*8+f.ph)*4;
    ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(x+3,y-1.5);ctx.quadraticCurveTo(x+9,y+w,x+14,y);ctx.lineTo(x+3,y+1.5);ctx.fill()}
}
// 54 Desert Oasis: a hot sun, sand dunes and the reflection of palm trees
function drawOasis(){
  const sun=ctx.createRadialGradient(280,60,10,280,60,220);sun.addColorStop(0,'rgba(255,240,180,.7)');sun.addColorStop(1,'rgba(255,200,120,0)');ctx.fillStyle=sun;ctx.fillRect(0,0,VW,320);
  ctx.fillStyle='rgba(230,180,100,.55)';ctx.beginPath();ctx.moveTo(0,FLOOR);const o=bgx*.3;for(let x=0;x<=VW;x+=10)ctx.lineTo(x,FLOOR-40-Math.sin((x+o)*.015)*30);ctx.lineTo(VW,FLOOR);ctx.fill();
  for(let k=0;k<3;k++){const x=wrapX(k*150+60-bgx*.15,VW+150)-75,tx=x+10+Math.sin(t*2+k)*2,ty=SURF+110;
    ctx.strokeStyle='rgba(120,80,40,.5)';ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,SURF);ctx.quadraticCurveTo(x+20,SURF+55,tx,ty);ctx.stroke();
    ctx.strokeStyle='rgba(60,140,60,.5)';ctx.lineWidth=5;for(let i=0;i<5;i++){const a=i*1.256+Math.sin(t+k)*.1;ctx.beginPath();ctx.moveTo(tx,ty);ctx.quadraticCurveTo(tx+Math.cos(a)*30,ty+Math.sin(a)*30-10,tx+Math.cos(a)*50,ty+Math.sin(a)*50+10);ctx.stroke()}}
  for(const p of sparkles){const s=Math.max(0,Math.sin(t*2+p.ph));ctx.fillStyle='rgba(255,240,180,'+s*.6+')';star4(wrapX(p.x-bgx*.2,VW),p.y,p.s*s*.6)}
}
// 55 Music Reef: piano keys along the sea bed, a wavy music staff and floating notes
const notes=Array.from({length:8},(_,i)=>({x:i*50+rnd()*20,y:rnd()*VH,ph:rnd()*6,d:i%2}));
function drawMusic(){
  ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=1.5;for(let j=0;j<5;j++){ctx.beginPath();for(let x=0;x<=VW;x+=10)ctx.lineTo(x,150+j*12+Math.sin(x*.02+t)*10);ctx.stroke()}
  const o=wrapX(bgx*.5,28),k0=Math.floor(bgx*.5/28);
  for(let x=-o,k=k0;x<VW+28;x+=28,k++){ctx.fillStyle='rgba(255,255,255,.9)';ctx.fillRect(x,FLOOR-40,26,40)}
  for(let x=-o,k=k0;x<VW+28;x+=28,k++)if([0,1,3,4,5].includes(((k%7)+7)%7)){ctx.fillStyle='rgba(20,20,20,.9)';ctx.fillRect(x+18,FLOOR-40,16,24)}
  ctx.fillStyle='rgba(255,240,160,.85)';ctx.strokeStyle='rgba(255,240,160,.85)';ctx.lineWidth=2;
  for(const n of notes){const x=wrapX(n.x-bgx*.3,VW+40)-20,y=wrapX(n.y-t*30,VH-SURF)+SURF+Math.sin(t*2+n.ph)*6;
    ctx.beginPath();ctx.ellipse(x,y,6,4.5,-.4,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(x+5,y);ctx.lineTo(x+5,y-24);ctx.stroke();
    if(n.d){ctx.beginPath();ctx.ellipse(x+16,y+4,6,4.5,-.4,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(x+21,y+4);ctx.lineTo(x+21,y-20);ctx.stroke();ctx.fillRect(x+5,y-25,16,4)}}
}
// 56 Snow Globe: a cottage and pine trees under a glass dome, with snow drifting down
const flakes=Array.from({length:40},()=>({x:rnd()*VW,y:rnd()*VH,r:1+rnd()*2.5,s:.4+rnd()*.8,ph:rnd()*6}));
function drawSnowGlobe(){
  const hx=wrapX(200-bgx*.1,VW+320)-160;
  ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(hx,FLOOR-20,160,3.3,6.12);ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(hx,FLOOR-20,146,3.8,4.3);ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.95)';ctx.beginPath();ctx.ellipse(hx,FLOOR,140,22,0,3.14,6.29);ctx.fill();
  for(const d of[-90,70,105]){const x=hx+d;ctx.fillStyle='rgba(40,110,80,.95)';for(let k=0;k<3;k++){ctx.beginPath();ctx.moveTo(x-18+k*4,FLOOR-14-k*18);ctx.lineTo(x,FLOOR-44-k*18);ctx.lineTo(x+18-k*4,FLOOR-14-k*18);ctx.fill()}}
  ctx.fillStyle='rgba(170,80,60,.95)';ctx.fillRect(hx-30,FLOOR-62,60,46);ctx.fillStyle='rgba(255,255,255,.98)';ctx.beginPath();ctx.moveTo(hx-40,FLOOR-60);ctx.lineTo(hx,FLOOR-94);ctx.lineTo(hx+40,FLOOR-60);ctx.fill();
  ctx.fillStyle='rgba(255,220,120,'+(.7+.3*Math.sin(t*3))+')';ctx.fillRect(hx-20,FLOOR-50,14,12);ctx.fillStyle='rgba(80,40,30,.95)';ctx.fillRect(hx+6,FLOOR-44,12,28);
  ctx.fillStyle='rgba(255,255,255,.9)';for(const f of flakes){ctx.beginPath();ctx.arc(wrapX(f.x-bgx*.2+Math.sin(t+f.ph)*10,VW),wrapX(f.y+t*30*f.s,VH),f.r,0,7);ctx.fill()}
}
// 57 Rocket Launch: a rocket blasts off from its launch tower every few seconds
function drawRocket(){
  const cyc=wrapX(t*.18,1),rx=wrapX(250-bgx*.08,VW+200)-100,lift=Math.max(0,cyc-.3),ry=FLOOR-60-lift*lift*1400;
  ctx.strokeStyle='rgba(190,190,200,.6)';ctx.lineWidth=3;ctx.strokeRect(rx-50,FLOOR-190,16,190);ctx.beginPath();for(let y=FLOOR-190;y<FLOOR;y+=20){ctx.moveTo(rx-50,y);ctx.lineTo(rx-34,y+20)}ctx.stroke();
  if(cyc>.25){ctx.fillStyle='rgba(230,230,235,.5)';for(let i=0;i<6;i++){const r=10+((t*20+i*13)%30);ctx.beginPath();ctx.arc(rx-30+i*12,FLOOR-8-Math.sin(i)*6,r*.6,0,7);ctx.fill()}}
  ctx.save();ctx.translate(rx,ry);
  if(cyc>.25){const f=1+Math.sin(t*30)*.2;ctx.fillStyle='rgba(255,180,60,.9)';ctx.beginPath();ctx.moveTo(-10,30);ctx.lineTo(0,30+40*f);ctx.lineTo(10,30);ctx.fill();ctx.fillStyle='rgba(255,240,160,.9)';ctx.beginPath();ctx.moveTo(-5,30);ctx.lineTo(0,30+22*f);ctx.lineTo(5,30);ctx.fill()}
  ctx.fillStyle='rgba(255,90,90,.95)';ctx.beginPath();ctx.moveTo(-14,10);ctx.lineTo(-26,34);ctx.lineTo(-12,30);ctx.moveTo(14,10);ctx.lineTo(26,34);ctx.lineTo(12,30);ctx.fill();
  ctx.fillStyle='rgba(240,240,245,.97)';ctx.beginPath();ctx.moveTo(0,-60);ctx.quadraticCurveTo(18,-30,14,30);ctx.lineTo(-14,30);ctx.quadraticCurveTo(-18,-30,0,-60);ctx.fill();
  ctx.fillStyle='rgba(255,90,90,.95)';ctx.beginPath();ctx.moveTo(0,-60);ctx.quadraticCurveTo(9,-48,10,-38);ctx.lineTo(-10,-38);ctx.quadraticCurveTo(-9,-48,0,-60);ctx.fill();
  ctx.fillStyle='rgba(90,180,255,.95)';ctx.beginPath();ctx.arc(0,-16,6,0,7);ctx.fill();ctx.restore();
}
// 58 Autumn Lake: orange trees on the lake bed and maple leaves drifting down
const fall=Array.from({length:18},(_,i)=>({x:rnd()*VW,y:rnd()*VH,ph:rnd()*6,s:.6+rnd()*.6,c:['#e8702a','#d84a2a','#f0b030','#c0602a'][i%4]}));
function mapleLeaf(x,y,a,s,c){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(s,s);ctx.fillStyle=c;ctx.beginPath();
  for(let i=0;i<5;i++){const an=-1.57+(i-2)*.6;ctx.lineTo(Math.cos(an)*12,Math.sin(an)*12);ctx.lineTo(Math.cos(an+.3)*5,Math.sin(an+.3)*5)}ctx.lineTo(0,8);ctx.closePath();ctx.fill();ctx.restore()}
function drawAutumn(){
  for(let k=0;k<3;k++){const x=wrapX(k*140+40-bgx*.2,VW+140)-70;ctx.fillStyle='rgba(90,50,30,.6)';ctx.fillRect(x-6,FLOOR-110,12,110);
    ctx.fillStyle='rgba(220,110,40,.55)';ctx.beginPath();for(const[dx,dy,r]of[[0,-130,40],[-26,-104,28],[26,-104,28]]){ctx.moveTo(x+dx+r,FLOOR+dy);ctx.arc(x+dx,FLOOR+dy,r,0,7)}ctx.fill()}
  for(const l of fall)mapleLeaf(wrapX(l.x-bgx*.3+Math.sin(t+l.ph)*20,VW),wrapX(l.y+t*25*l.s,VH),t*l.s+l.ph,l.s,l.c);
  for(let k=0;k<8;k++)mapleLeaf(wrapX(k*47-bgx,VW+40)-20,FLOOR-3,k,.7,['#e8702a','#d84a2a','#f0b030'][k%3]);
}
// 59 Paper Boats: folded paper boats on the surface and origami fish swimming by
function paperBoat(x,y,s,c){ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t*2+x*.01)*.1);ctx.scale(s,s);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-24,-6);ctx.lineTo(24,-6);ctx.lineTo(16,6);ctx.lineTo(-16,6);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.95)';ctx.beginPath();ctx.moveTo(-10,-6);ctx.lineTo(0,-28);ctx.lineTo(10,-6);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.15)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,-28);ctx.lineTo(0,-6);ctx.stroke();ctx.restore()}
function drawPaperBoats(){
  for(let k=0;k<3;k++)paperBoat(wrapX(k*130+30-bgx*.15,VW+130)-65,SURF+2+Math.sin(t*2+k)*3,1,['#f8f8f8','#ffd0d0','#d0e8ff'][k]);
  for(const f of happyFish){const x=wrapX(f.x-bgx*.3-t*15,VW+80)-40,y=f.y+Math.sin(t*1.5+f.ph)*12;
    ctx.fillStyle=f.c;ctx.beginPath();ctx.moveTo(x-14,y);ctx.lineTo(x,y-9);ctx.lineTo(x+14,y);ctx.lineTo(x,y+9);ctx.fill();ctx.beginPath();ctx.moveTo(x+12,y);ctx.lineTo(x+24,y-8);ctx.lineTo(x+24,y+8);ctx.fill();
    ctx.strokeStyle='rgba(0,0,0,.18)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-14,y);ctx.lineTo(x+14,y);ctx.moveTo(x,y-9);ctx.lineTo(x,y+9);ctx.stroke()}
}
// 60 Rainbow Falls: a waterfall pouring down behind a rainbow, with mist at the bottom
function drawFalls(){
  const fx=wrapX(110-bgx*.06,VW+240)-120;
  ctx.save();ctx.globalAlpha*=.4;ctx.lineWidth=8;['#ff5d73','#ffb347','#ffd23f','#8ce678','#5ec8ff','#b48cff'].forEach((c,i)=>{ctx.strokeStyle=c;ctx.beginPath();ctx.arc(fx+130,FLOOR,230-i*8,3.14,6.29);ctx.stroke()});ctx.restore();
  ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(fx-30,0,60,FLOOR);ctx.fillStyle='rgba(255,255,255,.55)';
  for(let i=0;i<8;i++)for(let j=0;j<6;j++)ctx.fillRect(fx-26+i*7,wrapX(t*220+j*110+i*37,FLOOR),2,40);
  ctx.fillStyle='rgba(255,255,255,.3)';for(let i=0;i<6;i++){ctx.beginPath();ctx.arc(fx-40+i*16,FLOOR-10,18+Math.sin(t*3+i)*5,0,7);ctx.fill()}
}
