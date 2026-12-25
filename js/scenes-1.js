// Background scenery for levels 1 to 10 (plus the hills, specks and pebbles every level uses).
const hills=Array.from({length:10},()=>60+rnd()*90);
const motes=Array.from({length:34},()=>({x:rnd()*VW,y:SURF+rnd()*(FLOOR-SURF),r:.8+rnd()*1.8}));
const fans=Array.from({length:5},(_,i)=>({x:i*72+rnd()*40,s:.7+rnd()*.6,c:rnd()<.5?'255,140,150':'255,200,120'}));
const school=Array.from({length:9},(_,i)=>({dx:(i%3)*16+rnd()*6,dy:(i/3|0)*12+rnd()*6}));
const kelpFar=Array.from({length:8},(_,i)=>({x:i*48+rnd()*20,h:330+rnd()*180,ph:rnd()*6}));
const kelpNear=Array.from({length:5},(_,i)=>({x:i*76+rnd()*30,h:250+rnd()*160,ph:rnd()*6}));
const rocks=Array.from({length:4},(_,i)=>({x:i*95+rnd()*40,w:40+rnd()*40,h:18+rnd()*22}));
const jag=n=>Array.from({length:n},()=>rnd());
const wallTopFar=jag(13),wallBotFar=jag(13),wallTopNear=jag(10),wallBotNear=jag(10);
const glow=Array.from({length:26},()=>({x:rnd()*VW,y:SURF+40+rnd()*(FLOOR-SURF-80),r:1+rnd()*2,ph:rnd()*6,c:rnd()<.65?'120,240,255':'255,130,220'}));
const pebbles=Array.from({length:9},()=>({x:rnd()*VW,y:FLOOR+14+rnd()*30,r:3+rnd()*5,c:rnd()<.5?'#e8b878':'#f7a59a'}));
function drawShallows(){
  const sun=ctx.createRadialGradient(270,SURF,10,270,SURF,220);sun.addColorStop(0,'rgba(255,255,230,.45)');sun.addColorStop(1,'rgba(255,255,230,0)');
  ctx.fillStyle=sun;ctx.fillRect(0,0,VW,300);
  const sx=VW+60-wrapX(bgx*.3+t*18,VW+220),sy=200+Math.sin(t*.7)*18;
  ctx.fillStyle='rgba(255,255,255,.28)';
  for(const f of school){const x=sx+f.dx,y=sy+f.dy+Math.sin(t*3+f.dx)*2;ctx.beginPath();ctx.ellipse(x,y,6,2.6,0,0,7);ctx.moveTo(x+5,y);ctx.lineTo(x+10,y-3);ctx.lineTo(x+10,y+3);ctx.fill()}
  for(const f of fans){const x=wrapX(f.x-bgx*.25,VW+60)-30,y=FLOOR-6;
    ctx.strokeStyle='rgba('+f.c+',.35)';ctx.lineWidth=2.5;ctx.lineCap='round';
    for(let b=-3;b<=3;b++){const a=-1.57+b*.22+Math.sin(t*1.2+f.x)*.05;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+Math.cos(a)*20*f.s,y+Math.sin(a)*30*f.s,x+Math.cos(a)*36*f.s,y+Math.sin(a)*60*f.s);ctx.stroke()}}
}
function kelpStalk(k,par,col,leaf,w){
  const x0=wrapX(k.x-bgx*par,VW+60)-30;
  ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,FLOOR);
  const top=FLOOR-k.h;let px=x0;
  for(let y=FLOOR;y>top;y-=14){px=x0+Math.sin(y*.02+t*1.1+k.ph)*(FLOOR-y)*.035;ctx.lineTo(px,y)}
  ctx.stroke();ctx.fillStyle=leaf;
  for(let y=FLOOR-30,i=0;y>top+10;y-=34,i++){const lx=x0+Math.sin(y*.02+t*1.1+k.ph)*(FLOOR-y)*.035,s=i%2?1:-1;ctx.beginPath();ctx.ellipse(lx+s*9,y,11,4,s*.6+Math.sin(t*1.5+i)*.15,0,7);ctx.fill()}
}
function drawKelpForest(){
  for(const k of kelpFar)kelpStalk(k,.18,'rgba(10,60,50,.5)','rgba(10,60,50,.45)',7);
  for(const k of kelpNear)kelpStalk(k,.32,'rgba(30,110,70,.55)','rgba(50,140,80,.5)',10);
  for(const r of rocks){const x=wrapX(r.x-bgx*.4,VW+80)-40;ctx.fillStyle='rgba(40,70,60,.7)';ctx.beginPath();ctx.ellipse(x,FLOOR,r.w/2,r.h,0,3.14,6.29);ctx.fill();
    ctx.fillStyle='rgba(110,170,90,.55)';ctx.beginPath();ctx.ellipse(x-4,FLOOR-r.h*.8,r.w*.3,r.h*.3,0,0,7);ctx.fill()}
}
function wall(pts,par,top,base,amp,col){
  const n=pts.length,step=(VW+60)/n,off=wrapX(bgx*par,VW+60);
  ctx.fillStyle=col;
  for(let k=0;k<2;k++){const ox=k*(VW+60)-off;ctx.beginPath();ctx.moveTo(ox,top?0:VH);
    pts.forEach((h,i)=>{const x=ox+i*step,d=base+h*amp;ctx.lineTo(x,top?d:FLOOR-d);ctx.lineTo(x+step*.5,top?d*.55:FLOOR-d*.55)});
    ctx.lineTo(ox+VW+60,top?base*.6:FLOOR-base*.6);ctx.lineTo(ox+VW+60,top?0:VH);ctx.fill()}
}
function drawTrench(){
  wall(wallTopFar,.12,true,70,70,'rgba(8,16,40,.75)');wall(wallBotFar,.12,false,70,90,'rgba(8,16,40,.75)');
  for(const g of glow){const a=.35+.35*Math.sin(t*2+g.ph),x=wrapX(g.x-bgx*.3,VW);
    const r=ctx.createRadialGradient(x,g.y,0,x,g.y,g.r*5);r.addColorStop(0,'rgba('+g.c+','+a+')');r.addColorStop(1,'rgba('+g.c+',0)');
    ctx.fillStyle=r;ctx.beginPath();ctx.arc(x,g.y,g.r*5,0,7);ctx.fill()}
  const ax=VW+120-wrapX(t*14+260,VW+260),ay=330+Math.sin(t*.6)*30;
  ctx.fillStyle='rgba(4,10,26,.9)';ctx.beginPath();ctx.ellipse(ax,ay,34,24,0,0,7);ctx.fill();
  ctx.beginPath();ctx.moveTo(ax+28,ay);ctx.lineTo(ax+54,ay-16);ctx.lineTo(ax+54,ay+16);ctx.fill();
  ctx.fillStyle='rgba(200,220,255,.5)';for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(ax-30+i*5,ay+6);ctx.lineTo(ax-27+i*5,ay+14);ctx.lineTo(ax-24+i*5,ay+6);ctx.fill()}
  ctx.strokeStyle='rgba(4,10,26,.9)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ax-10,ay-22);ctx.quadraticCurveTo(ax-30,ay-60,ax-46,ay-40);ctx.stroke();
  const la=.6+.4*Math.sin(t*4),lg=ctx.createRadialGradient(ax-46,ay-40,0,ax-46,ay-40,22);lg.addColorStop(0,'rgba(255,250,180,'+la+')');lg.addColorStop(1,'rgba(255,250,180,0)');
  ctx.fillStyle=lg;ctx.beginPath();ctx.arc(ax-46,ay-40,22,0,7);ctx.fill();
  wall(wallTopNear,.3,true,40,60,'rgba(14,24,52,.95)');wall(wallBotNear,.3,false,20,60,'rgba(14,24,52,.95)');
}
const wreckEyes=Array.from({length:7},()=>({x:rnd()*VW,y:SURF+60+rnd()*360,ph:rnd()*20,s:.7+rnd()*.5}));
const ghosts=Array.from({length:3},(_,i)=>({x:i*140+rnd()*60,y:140+rnd()*260,ph:rnd()*6}));
const chains=Array.from({length:4},(_,i)=>({x:i*100+30+rnd()*40,len:120+rnd()*170,ph:rnd()*6}));
const bones=Array.from({length:4},(_,i)=>({x:i*100+rnd()*60,skull:i%2===0}));
function drawWreck(){
  // sunken ship far behind
  const wx=VW+140-wrapX(bgx*.08,VW+340),wy=FLOOR-20;
  ctx.fillStyle='rgba(10,6,10,.85)';
  ctx.save();ctx.translate(wx,wy);ctx.rotate(-.12);
  ctx.beginPath();ctx.moveTo(-120,-50);ctx.lineTo(110,-62);ctx.lineTo(80,10);ctx.lineTo(-95,14);ctx.closePath();ctx.fill();
  ctx.fillRect(-20,-200,7,150);ctx.fillRect(50,-150,6,95);
  ctx.beginPath();ctx.moveTo(-13,-190);ctx.lineTo(40,-170);ctx.lineTo(28,-130);ctx.lineTo(45,-115);ctx.lineTo(-13,-105);ctx.fill();
  ctx.fillStyle='rgba(255,170,60,'+(.25+.2*Math.sin(t*2.3))+')';for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(-70+i*40,-30,5,0,7);ctx.fill()}
  ctx.restore();
  // drifting fog
  for(let i=0;i<2;i++){const fy=200+i*190,fx=wrapX(bgx*.2+i*120+t*8,VW*2)-VW/2;
    const fg=ctx.createRadialGradient(fx,fy,10,fx,fy,190);fg.addColorStop(0,'rgba(190,200,190,.16)');fg.addColorStop(1,'rgba(190,200,190,0)');ctx.fillStyle=fg;ctx.fillRect(fx-200,fy-80,400,160)}
  // hanging chains
  ctx.strokeStyle='rgba(70,64,60,.9)';ctx.lineWidth=2.5;
  for(const c of chains){const x=wrapX(c.x-bgx*.35,VW+60)-30,sw2=Math.sin(t*.9+c.ph)*6;
    for(let y=0;y<c.len;y+=11){ctx.beginPath();ctx.ellipse(x+sw2*y/c.len,y,3,6,0,0,7);ctx.stroke()}
    ctx.beginPath();ctx.arc(x+sw2,c.len+10,9,0,3.1);ctx.stroke()}
  // ghosts
  for(const g of ghosts){const x=wrapX(g.x-bgx*.15-t*12,VW+120)-60,y=g.y+Math.sin(t*1.1+g.ph)*16,a=.16+.1*Math.sin(t*1.7+g.ph);
    ctx.fillStyle='rgba(210,255,230,'+a+')';ctx.beginPath();ctx.arc(x,y,18,3.14,0);
    for(let i=0;i<=6;i++)ctx.lineTo(x+18-i*6,y+26+Math.sin(t*5+i+g.ph)*4*(i%2?1:-1));ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(10,0,10,'+(a*2.5)+')';ctx.beginPath();ctx.ellipse(x-6,y-2,3,4.5,0,0,7);ctx.ellipse(x+6,y-2,3,4.5,0,0,7);ctx.fill()}
  // eyes blinking in the dark
  for(const e of wreckEyes){const x=wrapX(e.x-bgx*.22,VW),cyc=(t+e.ph)%6,open=cyc<4.6&&!(cyc>2&&cyc<2.15);
    if(!open)continue;const s=e.s;
    const eg=ctx.createRadialGradient(x,e.y,0,x,e.y,16*s);eg.addColorStop(0,'rgba(255,40,30,.35)');eg.addColorStop(1,'rgba(255,40,30,0)');ctx.fillStyle=eg;ctx.fillRect(x-16*s,e.y-16*s,32*s,32*s);
    ctx.fillStyle='rgba(255,70,50,.9)';ctx.beginPath();ctx.ellipse(x-5*s,e.y,2.4*s,1.6*s,.2,0,7);ctx.ellipse(x+5*s,e.y,2.4*s,1.6*s,-.2,0,7);ctx.fill()}
  // bones on the sea bed
  for(const b of bones){const x=wrapX(b.x-bgx*.5,VW+60)-30,y=FLOOR-4;ctx.fillStyle='rgba(225,215,190,.75)';
    if(b.skull){ctx.beginPath();ctx.arc(x,y-9,9,3.14,0);ctx.lineTo(x+6,y);ctx.lineTo(x-6,y);ctx.fill();ctx.fillStyle='rgba(20,10,12,.9)';ctx.beginPath();ctx.arc(x-3.5,y-9,2.4,0,7);ctx.arc(x+3.5,y-9,2.4,0,7);ctx.fill()}
    else{ctx.save();ctx.translate(x,y-3);ctx.rotate(.3);ctx.fillRect(-11,-1.5,22,3);[-11,11].forEach(d=>{ctx.beginPath();ctx.arc(d,-2,2.6,0,7);ctx.arc(d,2,2.6,0,7);ctx.fill()});ctx.restore()}}
}
const petals=Array.from({length:34},()=>({x:rnd()*VW,y:rnd()*VH,s:.6+rnd()*.7,ph:rnd()*6,c:rnd()<.6?'255,182,214':'255,226,238'}));
const flowers=Array.from({length:11},(_,i)=>({x:i*36+rnd()*18,h:18+rnd()*34,ph:rnd()*6,c:['#ff8fc8','#ffd23f','#ffffff','#c9a7ff','#ff9f80'][i%5]}));
const happyFish=Array.from({length:4},(_,i)=>({x:i*110+rnd()*50,y:120+rnd()*330,c:['#ffb3d1','#ffe27a','#c9b2ff','#9ff0c8'][i],ph:rnd()*6}));
function blossom(x,y,r,c){ctx.fillStyle=c;for(let i=0;i<5;i++){const a=i*1.2566+t*.3;ctx.beginPath();ctx.ellipse(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,r*.5,r*.36,a,0,7);ctx.fill()}
  ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(x,y,r*.28,0,7);ctx.fill()}
function drawBlossom(){
  // warm sun glow and a soft rainbow
  const sun=ctx.createRadialGradient(80,SURF,10,80,SURF,260);sun.addColorStop(0,'rgba(255,245,200,.7)');sun.addColorStop(1,'rgba(255,245,200,0)');ctx.fillStyle=sun;ctx.fillRect(0,0,VW,320);
  const rx=VW*.62-wrapX(bgx*.04,VW*2)+VW*.6;ctx.lineWidth=9;
  ['255,120,150','255,190,110','255,240,140','150,230,160','140,190,255','200,160,255'].forEach((c,i)=>{ctx.strokeStyle='rgba('+c+',.22)';ctx.beginPath();ctx.arc(rx,FLOOR+40,250-i*9,3.3,6.1);ctx.stroke()});
  // happy little fish
  for(const f of happyFish){const x=wrapX(f.x-bgx*.3-t*10,VW+80)-40,y=f.y+Math.sin(t*1.4+f.ph)*12;
    ctx.fillStyle=f.c;ctx.beginPath();ctx.ellipse(x,y,11,7,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(x+9,y);ctx.lineTo(x+18,y-6);ctx.lineTo(x+18,y+6);ctx.fill();
    ctx.fillStyle='#2b2140';ctx.beginPath();ctx.arc(x-5,y-2,1.6,0,7);ctx.fill();ctx.strokeStyle='#2b2140';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(x-5,y+1.5,2.4,.3,2.6);ctx.stroke()}
  // flower meadow on the sea bed
  for(const f of flowers){const x=wrapX(f.x-bgx*.45,VW+40)-20,sway=Math.sin(t*1.6+f.ph)*4;
    ctx.strokeStyle='#4cae63';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(x,FLOOR+2);ctx.quadraticCurveTo(x+sway,FLOOR-f.h/2,x+sway,FLOOR-f.h);ctx.stroke();
    blossom(x+sway,FLOOR-f.h,8,f.c)}
  // drifting petals
  for(const p of petals){const x=wrapX(p.x-bgx*.4+Math.sin(t+p.ph)*20,VW),y=wrapX(p.y+t*28*p.s,VH);
    ctx.fillStyle='rgba('+p.c+',.85)';ctx.beginPath();ctx.ellipse(x,y,5*p.s,3*p.s,t*1.5+p.ph,0,7);ctx.fill()}
}
function star4(x,y,s){ctx.beginPath();ctx.moveTo(x,y-s);ctx.quadraticCurveTo(x,y,x+s,y);ctx.quadraticCurveTo(x,y,x,y+s);ctx.quadraticCurveTo(x,y,x-s,y);ctx.quadraticCurveTo(x,y,x,y-s);ctx.fill()}
// 6 Rainbow Reef: the water itself is striped with flowing rainbow bands
const RB=['255,80,100','255,150,60','255,220,70','100,215,110','70,180,255','110,110,255','185,100,255'];
const sparkles=Array.from({length:24},()=>({x:rnd()*VW,y:SURF+rnd()*(FLOOR-SURF-40),ph:rnd()*6,s:3+rnd()*4}));
const rbub=Array.from({length:12},(_,i)=>({x:rnd()*VW,y:rnd()*VH,r:4+rnd()*7,c:RB[i%7]}));
function drawRainbow(){
  const n=RB.length,H=(FLOOR-SURF+40)/n,wave=(x,i)=>SURF-20+i*H+Math.sin((x+bgx*.35)*.013+t*1.3+i*.5)*16;
  RB.forEach((c,i)=>{ctx.fillStyle='rgba('+c+',.34)';ctx.beginPath();
    for(let x=0;x<=VW;x+=12)ctx.lineTo(x,wave(x,i));for(let x=VW;x>=0;x-=12)ctx.lineTo(x,wave(x,i+1)+1);ctx.closePath();ctx.fill()});
  for(const b of rbub){const x=wrapX(b.x-bgx*.3,VW),y=wrapX(b.y-t*35,VH);ctx.strokeStyle='rgba('+b.c+',.7)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,b.r,0,7);ctx.stroke()}
  for(const p of sparkles){const a=.5+.5*Math.sin(t*3+p.ph);ctx.fillStyle='rgba(255,255,255,'+a+')';star4(wrapX(p.x-bgx*.2,VW),p.y,p.s*(.6+a*.5))}
}
// 7 Hurricane Alley: spinning storm, sideways rain, flying debris, lightning, and gusts that push the fish
const rain=Array.from({length:70},()=>({x:rnd()*VW,y:rnd()*VH,l:10+rnd()*14}));
const debris=Array.from({length:12},()=>({x:rnd()*VW,y:SURF+40+rnd()*420,ph:rnd()*6,k:rnd()<.5,s:.7+rnd()*.6}));
function drawHurricane(){
  ctx.lineCap='round';
  for(let k=0;k<4;k++){ctx.strokeStyle='rgba(200,215,225,.1)';ctx.lineWidth=16;ctx.beginPath();
    for(let r=12;r<320;r+=8){const a=k*1.571+r*.028-t*1.6,x=250+Math.cos(a)*r,y=260+Math.sin(a)*r*.8;r===12?ctx.moveTo(x,y):ctx.lineTo(x,y)}ctx.stroke()}
  const gy=gust();
  for(const d of debris){const x=wrapX(d.x-bgx*1.1-t*90,VW+60)-30,y=d.y+Math.sin(t*1.7+d.ph)*30+gy*.06*d.s;
    ctx.save();ctx.translate(x,y);ctx.rotate(t*4*d.s+d.ph);
    if(d.k){ctx.fillStyle='rgba(120,95,70,.75)';ctx.fillRect(-12*d.s,-3*d.s,24*d.s,6*d.s)}else{ctx.fillStyle='rgba(90,140,80,.75)';ctx.beginPath();ctx.ellipse(0,0,8*d.s,4*d.s,0,0,7);ctx.fill()}
    ctx.restore()}
  ctx.strokeStyle='rgba(210,225,240,.28)';ctx.lineWidth=1.5;ctx.beginPath();
  for(const r of rain){const x=wrapX(r.x-t*260,VW+40)-20,y=wrapX(r.y+t*620,VH);ctx.moveTo(x,y);ctx.lineTo(x-r.l*.45,y+r.l)}ctx.stroke();
  ctx.fillStyle='rgba(30,40,48,.6)';ctx.beginPath();ctx.moveTo(0,0);for(let x=0;x<=VW;x+=8)ctx.lineTo(x,SURF+8+Math.sin(x*.06+t*5)*8+Math.sin(x*.023-t*3)*6);ctx.lineTo(VW,0);ctx.fill();
  if(flash()>0){ctx.strokeStyle='rgba(240,245,255,.9)';ctx.lineWidth=3;ctx.beginPath();let x=60+((t/4.7|0)%5)*55,y=0;ctx.moveTo(x,y);while(y<280){x+=((y/24|0)%2?1:-1)*(10+(y%7));y+=24;ctx.lineTo(x,y)}ctx.stroke()}
}
// 8 Autumn Aurora: night water, glowing aurora curtains, falling autumn leaves
const leaves=Array.from({length:26},()=>({x:rnd()*VW,y:rnd()*VH,s:.6+rnd()*.6,ph:rnd()*6,c:['#ff8c2e','#e8461e','#ffc23d','#c9581c'][rnd()*4|0]}));
const pile=Array.from({length:14},()=>({x:rnd()*VW,s:.6+rnd()*.5,a:rnd()*6,c:['#ff8c2e','#e8461e','#ffc23d'][rnd()*3|0]}));
const nightStars=Array.from({length:40},()=>({x:rnd()*VW,y:SURF+rnd()*220,r:.6+rnd()*1.2,ph:rnd()*6}));
function leaf(x,y,s,a,c){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(0,-9*s);ctx.quadraticCurveTo(9*s,-5*s,6*s,4*s);ctx.lineTo(0,9*s);ctx.lineTo(-6*s,4*s);ctx.quadraticCurveTo(-9*s,-5*s,0,-9*s);ctx.fill();
  ctx.strokeStyle='rgba(90,30,10,.5)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,-7*s);ctx.lineTo(0,9*s);ctx.stroke();ctx.restore()}
function drawAurora(){
  for(const s2 of nightStars){ctx.fillStyle='rgba(255,255,255,'+(.4+.4*Math.sin(t*2+s2.ph))+')';ctx.beginPath();ctx.arc(wrapX(s2.x-bgx*.05,VW),s2.y,s2.r,0,7);ctx.fill()}
  [['120,255,170',50],['255,120,200',95],['255,190,90',140]].forEach(([c,base],i)=>{
    const g=ctx.createLinearGradient(0,base-40,0,base+170);g.addColorStop(0,'rgba('+c+',0)');g.addColorStop(.3,'rgba('+c+',.35)');g.addColorStop(1,'rgba('+c+',0)');
    ctx.fillStyle=g;ctx.beginPath();const top=x=>base+Math.sin(x*.016+t*.7+i*1.7)*26+Math.sin(x*.041-t*.4)*10;
    ctx.moveTo(0,top(0));for(let x=0;x<=VW;x+=8)ctx.lineTo(x,top(x));ctx.lineTo(VW,base+170);ctx.lineTo(0,base+170);ctx.fill();
    ctx.strokeStyle='rgba('+c+',.18)';ctx.lineWidth=2;for(let x=6;x<VW;x+=14){const y=top(x);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+70+Math.sin(x+t)*20);ctx.stroke()}});
  for(const l of leaves)leaf(wrapX(l.x-bgx*.35+Math.sin(t*1.2+l.ph)*25,VW),wrapX(l.y+t*40*l.s,VH),l.s,t*1.5+l.ph,l.c);
  for(const l of pile)leaf(wrapX(l.x-bgx*.5,VW),FLOOR-4,l.s,l.a,l.c);
}
// 9 Frozen Grotto: icicles, ice crystals, drifting snow
const icicles=Array.from({length:16},(_,i)=>({x:i*25+rnd()*12,h:30+rnd()*70}));
const snow=Array.from({length:45},()=>({x:rnd()*VW,y:rnd()*VH,r:1+rnd()*2.2,ph:rnd()*6}));
const crystals=Array.from({length:6},(_,i)=>({x:i*65+rnd()*30,h:24+rnd()*40,n:2+(rnd()*3|0)}));
function drawIce(){
  ctx.fillStyle='rgba(235,250,255,.85)';ctx.fillRect(0,0,VW,SURF+4);
  for(const c of icicles){const x=wrapX(c.x-bgx*.2,VW+40)-20;ctx.fillStyle='rgba(225,245,255,.8)';ctx.beginPath();ctx.moveTo(x-9,SURF);ctx.lineTo(x+9,SURF);ctx.lineTo(x,SURF+c.h);ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x-4,SURF+2);ctx.lineTo(x-1,SURF+c.h*.7);ctx.stroke()}
  for(const c of crystals){const x=wrapX(c.x-bgx*.45,VW+60)-30;
    for(let i=0;i<c.n;i++){const cx=x+(i-1)*11,h=c.h*(1-i*.2),w=7;ctx.fillStyle='rgba(200,235,255,.75)';ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=1.2;
      ctx.save();ctx.translate(cx,FLOOR);ctx.rotate((i-1)*.25);ctx.beginPath();ctx.moveTo(-w,0);ctx.lineTo(-w,-h);ctx.lineTo(0,-h-9);ctx.lineTo(w,-h);ctx.lineTo(w,0);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}}
  for(const f of snow){ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.arc(wrapX(f.x-bgx*.3+Math.sin(t+f.ph)*12,VW),wrapX(f.y+t*30,VH),f.r,0,7);ctx.fill()}
  for(const p of sparkles){const a=Math.max(0,Math.sin(t*2.5+p.ph));ctx.fillStyle='rgba(255,255,255,'+a+')';star4(wrapX(p.x*.9-bgx*.25,VW),p.y,p.s*a)}
}
// 10 Cosmic Deep: stars, nebulae, a ringed planet and shooting stars
const cstars=Array.from({length:80},()=>({x:rnd()*VW,y:rnd()*FLOOR,r:.5+rnd()*1.4,ph:rnd()*6,p:.05+rnd()*.15}));
const nebulae=[{x:80,y:170,r:170,c:'180,80,255'},{x:290,y:340,r:200,c:'255,80,180'},{x:160,y:480,r:150,c:'80,160,255'}];
function drawCosmic(){
  for(const n of nebulae){const x=wrapX(n.x-bgx*.04,VW+200)-100,g=ctx.createRadialGradient(x,n.y,0,x,n.y,n.r);g.addColorStop(0,'rgba('+n.c+',.3)');g.addColorStop(1,'rgba('+n.c+',0)');ctx.fillStyle=g;ctx.fillRect(x-n.r,n.y-n.r,n.r*2,n.r*2)}
  for(const s2 of cstars){ctx.fillStyle='rgba(255,255,255,'+(.35+.5*Math.abs(Math.sin(t*1.5+s2.ph)))+')';ctx.beginPath();ctx.arc(wrapX(s2.x-bgx*s2.p,VW),s2.y,s2.r,0,7);ctx.fill()}
  const px=wrapX(300-bgx*.06,VW+200)-100,py=200;
  ctx.strokeStyle='rgba(255,220,180,.45)';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(px,py,58,14,-.3,3.14,6.28);ctx.stroke();
  const pg=ctx.createRadialGradient(px-10,py-12,4,px,py,36);pg.addColorStop(0,'#ffc08a');pg.addColorStop(1,'#a8406b');ctx.fillStyle=pg;ctx.beginPath();ctx.arc(px,py,34,0,7);ctx.fill();
  ctx.beginPath();ctx.ellipse(px,py,58,14,-.3,0,3.14);ctx.stroke();
  const mx=wrapX(110-bgx*.09,VW+60)-30;ctx.fillStyle='rgba(210,210,230,.8)';ctx.beginPath();ctx.arc(mx,95,11,0,7);ctx.fill();ctx.fillStyle='rgba(150,150,180,.6)';ctx.beginPath();ctx.arc(mx+3,92,3,0,7);ctx.fill();
  const sp=(t%3.2)/.7;if(sp<1){const x=350-sp*280,y=50+sp*130,g=ctx.createLinearGradient(x,y,x+60,y-28);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.strokeStyle=g;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+60,y-28);ctx.stroke()}
}
