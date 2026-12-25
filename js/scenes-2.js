// Background scenery for levels 11 to 20.
// 11 Volcano Vents: smoking volcanoes, lava glow, vents and rising embers
const embers=Array.from({length:40},()=>({x:rnd()*VW,y:rnd()*VH,s:.6+rnd()*.9,ph:rnd()*6}));
const vents=Array.from({length:4},(_,i)=>({x:i*95+rnd()*40,ph:rnd()*6}));
function drawVolcano(){
  for(let k=0;k<2;k++){const x=wrapX(120+k*230-bgx*.06,VW+260)-130,top=FLOOR-230+k*40;
    ctx.fillStyle='rgba(30,8,6,.85)';ctx.beginPath();ctx.moveTo(x-130,FLOOR);ctx.lineTo(x-22,top);ctx.lineTo(x+22,top);ctx.lineTo(x+130,FLOOR);ctx.fill();
    const g=ctx.createRadialGradient(x,top,2,x,top,60);g.addColorStop(0,'rgba(255,140,40,'+(.55+.2*Math.sin(t*3+k))+')');g.addColorStop(1,'rgba(255,80,20,0)');ctx.fillStyle=g;ctx.fillRect(x-60,top-60,120,120);
    ctx.strokeStyle='rgba(255,110,30,.6)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-6,top+2);ctx.quadraticCurveTo(x-30,top+80,x-50,FLOOR-40);ctx.moveTo(x+8,top+2);ctx.quadraticCurveTo(x+24,top+100,x+60,FLOOR-20);ctx.stroke()}
  const lg=ctx.createLinearGradient(0,FLOOR-160,0,FLOOR);lg.addColorStop(0,'rgba(255,90,20,0)');lg.addColorStop(1,'rgba(255,90,20,'+(.3+.08*Math.sin(t*2))+')');ctx.fillStyle=lg;ctx.fillRect(0,FLOOR-160,VW,160);
  for(const v of vents){const x=wrapX(v.x-bgx*.5,VW+60)-30;
    for(let i=0;i<6;i++){const p=(t*.5+v.ph+i/6)%1,r=6+p*22;ctx.fillStyle='rgba(60,40,40,'+(.35*(1-p))+')';ctx.beginPath();ctx.arc(x+Math.sin(p*6+v.ph)*10*p,FLOOR-24-p*220,r,0,7);ctx.fill()}
    ctx.fillStyle='rgba(40,14,10,.95)';ctx.beginPath();ctx.moveTo(x-16,FLOOR+2);ctx.lineTo(x-6,FLOOR-22);ctx.lineTo(x+6,FLOOR-22);ctx.lineTo(x+16,FLOOR+2);ctx.fill();
    ctx.fillStyle='rgba(255,150,50,.85)';ctx.fillRect(x-5,FLOOR-23,10,3)}
  for(const e of embers){const x=wrapX(e.x-bgx*.3+Math.sin(t+e.ph)*10,VW),y=wrapX(e.y-t*50*e.s,VH),a=.5+.5*Math.sin(t*6+e.ph);
    ctx.fillStyle='rgba(255,'+(140+(e.ph*15|0))+',60,'+a+')';ctx.beginPath();ctx.arc(x,y,1.5*e.s+.5,0,7);ctx.fill()}
}
// 12 Jellyfish Bloom: glowing jellies drifting up through sparkling plankton
const jellies=Array.from({length:7},(_,i)=>({x:i*60+rnd()*40,y:rnd()*VH,s:.6+rnd()*.7,ph:rnd()*6,c:['255,120,220','120,220,255','190,140,255','255,180,120'][i%4]}));
const plankton=Array.from({length:50},()=>({x:rnd()*VW,y:SURF+rnd()*(FLOOR-SURF),ph:rnd()*6}));
function jelly(x,y,s,c,ph){
  const pu=1+Math.sin(t*2.4+ph)*.12;
  const g=ctx.createRadialGradient(x,y,2,x,y,46*s);g.addColorStop(0,'rgba('+c+',.35)');g.addColorStop(1,'rgba('+c+',0)');ctx.fillStyle=g;ctx.fillRect(x-46*s,y-46*s,92*s,92*s);
  ctx.fillStyle='rgba('+c+',.55)';ctx.beginPath();ctx.ellipse(x,y,20*s*pu,16*s/pu,0,3.14,6.29);ctx.quadraticCurveTo(x,y+5*s,x-20*s*pu,y);ctx.fill();
  ctx.strokeStyle='rgba('+c+',.5)';ctx.lineWidth=1.5;
  for(let i=0;i<5;i++){const tx=x-14*s+i*7*s;ctx.beginPath();ctx.moveTo(tx,y+2);for(let k=1;k<=6;k++)ctx.lineTo(tx+Math.sin(t*3+ph+k*.8+i)*4*s,y+k*9*s);ctx.stroke()}
}
function drawJelly(){
  for(const p of plankton){ctx.fillStyle='rgba(160,255,240,'+(.3+.4*Math.sin(t*2+p.ph))+')';ctx.fillRect(wrapX(p.x-bgx*.2,VW),p.y+Math.sin(t+p.ph)*5,2,2)}
  for(const j of jellies)jelly(wrapX(j.x-bgx*.25,VW+80)-40,wrapX(j.y-t*22*j.s,VH+120)-60,j.s,j.c,j.ph);
}
// 13 Sunken City: domes and towers far away, a stone arch, broken columns, golden glints
const columns=Array.from({length:6},(_,i)=>({x:i*70+rnd()*20,h:120+rnd()*200,broken:rnd()<.5}));
function drawCity(){
  ctx.fillStyle='rgba(20,70,80,.45)';
  for(let k=0;k<2;k++){const o=k*(VW+80)-wrapX(bgx*.08,VW+80);
    ctx.beginPath();ctx.arc(o+80,FLOOR-120,60,3.14,0);ctx.fill();ctx.fillRect(o+20,FLOOR-120,120,120);
    ctx.fillRect(o+170,FLOOR-260,34,260);ctx.beginPath();ctx.moveTo(o+165,FLOOR-260);ctx.lineTo(o+187,FLOOR-300);ctx.lineTo(o+209,FLOOR-260);ctx.fill();
    ctx.fillRect(o+240,FLOOR-170,90,170);ctx.beginPath();ctx.arc(o+285,FLOOR-170,45,3.14,0);ctx.fill()}
  const ax=wrapX(200-bgx*.2,VW+200)-100;ctx.strokeStyle='rgba(60,120,120,.55)';ctx.lineWidth=18;ctx.lineCap='butt';
  ctx.beginPath();ctx.moveTo(ax-60,FLOOR);ctx.lineTo(ax-60,FLOOR-150);ctx.arc(ax,FLOOR-150,60,3.14,0);ctx.lineTo(ax+60,FLOOR);ctx.stroke();
  for(const c of columns){const x=wrapX(c.x-bgx*.4,VW+60)-30,h=c.h;ctx.fillStyle='rgba(120,170,160,.55)';
    ctx.fillRect(x-14,FLOOR-h,28,h);ctx.fillRect(x-20,FLOOR-12,40,12);
    if(!c.broken)ctx.fillRect(x-20,FLOOR-h-10,40,10);
    else{ctx.beginPath();ctx.moveTo(x-14,FLOOR-h);ctx.lineTo(x-6,FLOOR-h-14);ctx.lineTo(x+2,FLOOR-h-4);ctx.lineTo(x+14,FLOOR-h-18);ctx.lineTo(x+14,FLOOR-h);ctx.fill()}
    ctx.fillStyle='rgba(0,0,0,.12)';for(let i=-8;i<=8;i+=8)ctx.fillRect(x+i-1.5,FLOOR-h,3,h-12)}
  for(const p of sparkles){const a=Math.max(0,Math.sin(t*2+p.ph));ctx.fillStyle='rgba(255,230,150,'+a*.8+')';star4(wrapX(p.x*1.1-bgx*.3,VW),p.y,p.s*a*.8)}
}
// 14 Candy Cove: cotton-candy clouds, swirly lollipops, falling sprinkles
const lollies=Array.from({length:7},(_,i)=>({x:i*55+rnd()*25,h:40+rnd()*70,c:['255,90,140','120,200,255','255,210,80','150,230,140','200,140,255'][i%5]}));
const sprinkles=Array.from({length:40},()=>({x:rnd()*VW,y:rnd()*VH,a:rnd()*6,c:['#ff5d8f','#5ec8ff','#ffd23f','#7de08a','#b98cff','#ffffff'][rnd()*6|0]}));
const clouds=Array.from({length:4},(_,i)=>({x:i*110+rnd()*40,y:90+rnd()*200,s:.7+rnd()*.5}));
function drawCandy(){
  for(const c of clouds){const x=wrapX(c.x-bgx*.08-t*6,VW+160)-80;ctx.fillStyle='rgba(255,200,235,.55)';[[0,0,30],[26,-10,24],[-26,-6,22],[10,10,24]].forEach(([dx,dy,r])=>{ctx.beginPath();ctx.arc(x+dx*c.s,c.y+dy*c.s,r*c.s,0,7);ctx.fill()})}
  for(const l of lollies){const x=wrapX(l.x-bgx*.45,VW+60)-30,y=FLOOR-l.h;
    ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,FLOOR+2);ctx.lineTo(x,y);ctx.stroke();
    ctx.fillStyle='rgba('+l.c+',.95)';ctx.beginPath();ctx.arc(x,y,15,0,7);ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=3;ctx.beginPath();for(let a=0;a<12;a+=.3)ctx.lineTo(x+Math.cos(a+t)*a*1.2,y+Math.sin(a+t)*a*1.2);ctx.stroke()}
  for(const s of sprinkles){ctx.save();ctx.translate(wrapX(s.x-bgx*.3,VW),wrapX(s.y+t*30,VH));ctx.rotate(s.a+t);ctx.fillStyle=s.c;ctx.fillRect(-4,-1.5,8,3);ctx.restore()}
}
// 15 Treasure Bay: sunset water, gold heaps, chests that creak open, tumbling coins
const coins=Array.from({length:22},()=>({x:rnd()*VW,y:rnd()*VH,ph:rnd()*6,s:.7+rnd()*.5}));
const chests=[{x:40+rnd()*60},{x:230+rnd()*60}];
function drawTreasure(){
  const sun=ctx.createRadialGradient(VW/2,SURF,10,VW/2,SURF,280);sun.addColorStop(0,'rgba(255,200,120,.55)');sun.addColorStop(1,'rgba(255,140,80,0)');ctx.fillStyle=sun;ctx.fillRect(0,0,VW,360);
  for(let k=0;k<2;k++){const x=wrapX(90+k*200-bgx*.3,VW+200)-100;ctx.fillStyle='rgba(230,170,40,.85)';ctx.beginPath();ctx.ellipse(x,FLOOR,70,34,0,3.14,6.29);ctx.fill();
    ctx.fillStyle='rgba(255,220,100,.9)';for(let i=0;i<9;i++){ctx.beginPath();ctx.ellipse(x-48+i*12,FLOOR-6-Math.sin(i*.35+.2)*24,6,3,0,0,7);ctx.fill()}}
  for(const c of chests){const x=wrapX(c.x-bgx*.45,VW+80)-40,y=FLOOR-4,op=.5+.5*Math.sin(t*1.3+c.x);
    const g=ctx.createRadialGradient(x,y-26,2,x,y-26,50);g.addColorStop(0,'rgba(255,230,120,'+(.6*op)+')');g.addColorStop(1,'rgba(255,230,120,0)');ctx.fillStyle=g;ctx.fillRect(x-50,y-76,100,100);
    ctx.fillStyle='#7a4a22';ctx.fillRect(x-22,y-24,44,24);ctx.fillStyle='#e0a82e';ctx.fillRect(x-22,y-14,44,4);ctx.fillRect(x-3,y-18,6,8);
    ctx.save();ctx.translate(x-22,y-24);ctx.rotate(-op*.9);ctx.fillStyle='#8a5428';ctx.beginPath();ctx.roundRect(0,-12,44,12,[8,8,0,0]);ctx.fill();ctx.restore()}
  for(const c of coins){const w=Math.abs(Math.cos(t*4+c.ph))*6*c.s+.6;ctx.fillStyle='rgba(255,210,60,.95)';ctx.beginPath();ctx.ellipse(wrapX(c.x-bgx*.35,VW),wrapX(c.y+t*36*c.s,VH),w,6*c.s,0,0,7);ctx.fill()}
}
// 16 Glowshroom Caves: dark cave roof, glowing mushrooms and floating spores
const shrooms=Array.from({length:9},(_,i)=>({x:i*42+rnd()*20,h:14+rnd()*30,r:10+rnd()*12,c:['90,255,200','120,180,255','200,120,255'][i%3],ph:rnd()*6}));
const spores=Array.from({length:30},()=>({x:rnd()*VW,y:SURF+rnd()*(FLOOR-SURF),ph:rnd()*6,c:rnd()<.5?'90,255,200':'200,140,255'}));
function drawShrooms(){
  wall(wallTopFar,.12,true,60,60,'rgba(16,10,30,.85)');
  for(const p of spores){const x=wrapX(p.x-bgx*.2+Math.sin(t*.8+p.ph)*14,VW),y=wrapX(p.y-t*12,VH),a=.4+.4*Math.sin(t*2.5+p.ph);
    const g=ctx.createRadialGradient(x,y,0,x,y,7);g.addColorStop(0,'rgba('+p.c+','+a+')');g.addColorStop(1,'rgba('+p.c+',0)');ctx.fillStyle=g;ctx.fillRect(x-7,y-7,14,14)}
  for(const m of shrooms){const x=wrapX(m.x-bgx*.45,VW+60)-30,y=FLOOR-m.h,a=.55+.25*Math.sin(t*2+m.ph);
    const g=ctx.createRadialGradient(x,y,2,x,y,m.r*3);g.addColorStop(0,'rgba('+m.c+','+a*.6+')');g.addColorStop(1,'rgba('+m.c+',0)');ctx.fillStyle=g;ctx.fillRect(x-m.r*3,y-m.r*3,m.r*6,m.r*6);
    ctx.fillStyle='rgba(220,230,240,.7)';ctx.fillRect(x-3,y,6,m.h+2);
    ctx.fillStyle='rgba('+m.c+','+(a+.2)+')';ctx.beginPath();ctx.ellipse(x,y,m.r,m.r*.65,0,3.14,6.29);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.6)';ctx.beginPath();ctx.arc(x-m.r*.4,y-m.r*.3,2,0,7);ctx.arc(x+m.r*.3,y-m.r*.4,1.6,0,7);ctx.fill()}
}
// 17 Whirlpool Rapids: a spinning vortex and racing foam; the current pushes the fish
const foam=Array.from({length:40},()=>({x:rnd()*VW,y:SURF+rnd()*(FLOOR-SURF),l:20+rnd()*40,ph:rnd()*6}));
function drawWhirl(){
  const cx=230,cy=310;
  for(let k=0;k<6;k++){ctx.strokeStyle='rgba(220,255,255,'+(.08+k*.02)+')';ctx.lineWidth=10-k;ctx.beginPath();
    for(let a=0;a<12;a+=.15){const r=300-a*22-k*6,an=a-t*2.2+k*1.05,x=cx+Math.cos(an)*r,y=cy+Math.sin(an)*r*.75;a===0?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke()}
  const g=ctx.createRadialGradient(cx,cy,0,cx,cy,70);g.addColorStop(0,'rgba(0,20,30,.6)');g.addColorStop(1,'rgba(0,20,30,0)');ctx.fillStyle=g;ctx.fillRect(cx-70,cy-70,140,140);
  const gy=gust()*.03;ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=2;ctx.lineCap='round';ctx.beginPath();
  for(const f of foam){const x=wrapX(f.x-bgx*.9-t*120,VW+80)-40,y=f.y+Math.sin(t*2+f.ph)*10+gy;ctx.moveTo(x,y);ctx.quadraticCurveTo(x+f.l/2,y-6,x+f.l,y)}ctx.stroke();
}
// 18 Lantern Festival: paper lanterns float up while fireworks burst above
const lanterns=Array.from({length:14},()=>({x:rnd()*VW,y:rnd()*VH,s:.6+rnd()*.6,ph:rnd()*6,c:rnd()<.6?'255,170,70':'255,110,110'}));
function drawLanterns(){
  for(let k=0;k<3;k++){const per=2.6,tt=t+k*.9,p=(tt%per)/per,n=tt/per|0,cx=60+(n*97+k*120)%240,cy=90+k*40;
    if(p<.6){const r=p*110,a=1-p/.6;ctx.fillStyle='rgba('+['255,120,200','120,220,255','255,230,120'][k]+','+a+')';
      for(let i=0;i<16;i++){const an=i*.3927;ctx.beginPath();ctx.arc(cx+Math.cos(an)*r,cy+Math.sin(an)*r+p*p*30,2.2,0,7);ctx.fill()}}}
  for(const l of lanterns){const x=wrapX(l.x-bgx*.2+Math.sin(t*.7+l.ph)*12,VW+40)-20,y=wrapX(l.y-t*18*l.s,VH+60)-30,s=l.s,fl=.8+.2*Math.sin(t*7+l.ph);
    const g=ctx.createRadialGradient(x,y,2,x,y,34*s);g.addColorStop(0,'rgba('+l.c+','+.45*fl+')');g.addColorStop(1,'rgba('+l.c+',0)');ctx.fillStyle=g;ctx.fillRect(x-34*s,y-34*s,68*s,68*s);
    ctx.fillStyle='rgba('+l.c+',.95)';ctx.beginPath();ctx.roundRect(x-9*s,y-12*s,18*s,24*s,6*s);ctx.fill();
    ctx.fillStyle='rgba(255,240,180,'+fl+')';ctx.beginPath();ctx.ellipse(x,y+2*s,4*s,7*s,0,0,7);ctx.fill();
    ctx.fillStyle='rgba(90,40,30,.8)';ctx.fillRect(x-6*s,y-14*s,12*s,3*s);ctx.fillRect(x-6*s,y+11*s,12*s,3*s)}
}
// 19 Neon Reef: retro neon sun, a glowing grid racing towards you, outline fish
function drawNeon(){
  const sx=wrapX(250-bgx*.03,VW+200)-100,sy=190;
  ctx.save();ctx.beginPath();ctx.arc(sx,sy,80,0,7);ctx.clip();
  const sg=ctx.createLinearGradient(0,sy-80,0,sy+80);sg.addColorStop(0,'#ffe066');sg.addColorStop(1,'#ff3fa4');ctx.fillStyle=sg;ctx.fillRect(sx-80,sy-80,160,160);
  ctx.fillStyle=rgb(pal.mid);for(let i=0;i<6;i++)ctx.fillRect(sx-80,sy+10+i*12+(t*8)%12,160,2+i);ctx.restore();
  const hz=360;ctx.strokeStyle='rgba(255,60,200,.45)';ctx.lineWidth=1.5;ctx.beginPath();
  for(let i=-10;i<=10;i++){ctx.moveTo(VW/2+i*12,hz);ctx.lineTo(VW/2+i*90,FLOOR)}
  for(let k=0;k<8;k++){const f=(k+(bgx*.01)%1)/8,y=hz+(FLOOR-hz)*f*f;ctx.moveTo(0,y);ctx.lineTo(VW,y)}ctx.stroke();
  ctx.strokeStyle='rgba(80,240,255,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,hz);ctx.lineTo(VW,hz);ctx.stroke();
  for(const f of happyFish){const x=wrapX(f.x-bgx*.3-t*16,VW+80)-40,y=f.y*.6+40+Math.sin(t*1.4+f.ph)*10;ctx.strokeStyle='rgba(80,240,255,.8)';ctx.lineWidth=2;
    ctx.beginPath();ctx.ellipse(x,y,12,7,0,0,7);ctx.moveTo(x+10,y);ctx.lineTo(x+19,y-6);ctx.lineTo(x+19,y+6);ctx.closePath();ctx.stroke()}
}
// 20 Dragon's Abyss: a huge sea serpent winds past in the dark, embers glow (endless)
function drawDragon(){
  wall(wallBotFar,.1,false,60,100,'rgba(20,4,8,.8)');
  for(const g of glow){const a=.3+.3*Math.sin(t*2+g.ph),x=wrapX(g.x-bgx*.3,VW),c='255,'+(120+(g.ph*20|0))+',60';
    const r=ctx.createRadialGradient(x,g.y,0,x,g.y,g.r*5);r.addColorStop(0,'rgba('+c+','+a+')');r.addColorStop(1,'rgba('+c+',0)');ctx.fillStyle=r;ctx.fillRect(x-g.r*5,g.y-g.r*5,g.r*10,g.r*10)}
  const hx=VW+200-wrapX(t*30,VW+560),L=34,yAt=x=>300+Math.sin(x*.018+t*1.2)*70;
  for(let i=L;i>=0;i--){const x=hx+i*14,y=yAt(x),r=26*(1-i/L*.75);
    ctx.fillStyle='rgba(96,26,36,.95)';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.fillStyle='rgba(150,50,50,.5)';ctx.beginPath();ctx.arc(x-2,y-r*.35,r*.55,0,7);ctx.fill();
    if(i%3===0&&i>0){ctx.fillStyle='rgba(180,60,40,.9)';ctx.beginPath();ctx.moveTo(x-6,y-r+2);ctx.lineTo(x,y-r-14*(1-i/L*.6));ctx.lineTo(x+6,y-r+2);ctx.fill()}}
  const y0=yAt(hx);
  ctx.fillStyle='rgba(110,30,40,.98)';ctx.beginPath();ctx.ellipse(hx-20,y0,34,20,0,0,7);ctx.fill();
  ctx.beginPath();ctx.moveTo(hx-10,y0-16);ctx.lineTo(hx+14,y0-44);ctx.lineTo(hx+6,y0-12);ctx.fill();
  const eg=ctx.createRadialGradient(hx-32,y0-6,0,hx-32,y0-6,18);eg.addColorStop(0,'rgba(255,200,40,.9)');eg.addColorStop(1,'rgba(255,120,20,0)');ctx.fillStyle=eg;ctx.fillRect(hx-50,y0-24,36,36);
  ctx.fillStyle='#ffe066';ctx.beginPath();ctx.ellipse(hx-32,y0-6,4,2.4,-.2,0,7);ctx.fill();
  wall(wallBotNear,.3,false,20,60,'rgba(34,8,12,.95)');
}
