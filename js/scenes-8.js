// Background scenery for levels 71 to 80.
// 71 Diamond Depths: glowing diamonds floating in the deep and resting on the sea bed
const dias=Array.from({length:7},(_,i)=>({x:i*60+rnd()*30,y:i%2?FLOOR-14:120+rnd()*320,s:.6+rnd()*.8,ph:rnd()*6}));
function diamond(x,y,s,a){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='rgba(180,235,255,'+a+')';ctx.beginPath();ctx.moveTo(-16,-6);ctx.lineTo(-8,-14);ctx.lineTo(8,-14);ctx.lineTo(16,-6);ctx.lineTo(0,16);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,'+a*.8+')';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(-16,-6);ctx.lineTo(16,-6);ctx.moveTo(-8,-14);ctx.lineTo(-4,-6);ctx.lineTo(0,16);ctx.lineTo(4,-6);ctx.lineTo(8,-14);ctx.stroke();ctx.restore()}
function drawDiamonds(){
  for(const d of dias){const fl=d.y>500,x=wrapX(d.x-bgx*(fl?.5:.2),VW+60)-30,y=d.y+(fl?0:Math.sin(t+d.ph)*10),g=.5+.4*Math.sin(t*2+d.ph),R2=30*d.s;
    const gl=ctx.createRadialGradient(x,y,0,x,y,R2);gl.addColorStop(0,'rgba(160,230,255,'+g*.5+')');gl.addColorStop(1,'rgba(160,230,255,0)');ctx.fillStyle=gl;ctx.fillRect(x-R2,y-R2,R2*2,R2*2);diamond(x,y,d.s,.85)}
  for(const p of sparkles){const s=Math.max(0,Math.sin(t*2.5+p.ph));ctx.fillStyle='rgba(220,250,255,'+s*.8+')';star4(wrapX(p.x-bgx*.15,VW),p.y,p.s*s*.6)}
}
// 72 Bamboo Grove: bamboo stalks swaying and spotted koi fish
function drawBamboo(){
  const o=wrapX(bgx*.2,46),k0=Math.floor(bgx*.2/46);
  for(let x=-o,k=k0;x<VW+46;x+=46,k++){const s=Math.sin(t*.8+k)*4;ctx.fillStyle='rgba(110,170,70,.5)';ctx.fillRect(x+s,SURF,10,FLOOR-SURF);
    for(let y=SURF+40+((k%3)+3)%3*20;y<FLOOR;y+=70){ctx.fillStyle='rgba(70,120,40,.6)';ctx.fillRect(x+s-1,y,12,4);ctx.fillStyle='rgba(120,190,80,.55)';ctx.beginPath();ctx.ellipse(x+s+20,y-6,14,4,-.5,0,7);ctx.fill()}}
  for(const f of happyFish){const x=wrapX(f.x-bgx*.35-t*14,VW+80)-40,y=f.y+Math.sin(t*1.2+f.ph)*14,w=Math.sin(t*6+f.ph)*4;
    ctx.fillStyle='rgba(255,140,60,.92)';ctx.beginPath();ctx.ellipse(x,y,16,7,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(x+14,y);ctx.lineTo(x+26,y-7+w);ctx.lineTo(x+26,y+7+w);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.92)';ctx.beginPath();ctx.arc(x-2,y-2,3.5,0,7);ctx.arc(x+7,y+1,2.5,0,7);ctx.fill()}
}
// 73 Chess Reef: a chessboard sea bed and giant chess pieces
function chessPiece(k,x,c){ctx.fillStyle=c;ctx.beginPath();const b=FLOOR-40;ctx.rect(x-34,b-16,68,16);
  if(k===0){ctx.moveTo(x+18,b-130);ctx.arc(x,b-130,18,0,7);ctx.moveTo(x-12,b-112);ctx.lineTo(x+12,b-112);ctx.lineTo(x+26,b-16);ctx.lineTo(x-26,b-16)}
  else if(k===1){ctx.rect(x-24,b-150,48,134);for(let i=0;i<3;i++)ctx.rect(x-28+i*21,b-166,14,18)}
  else{ctx.moveTo(x-26,b-16);ctx.lineTo(x-20,b-100);ctx.quadraticCurveTo(x-10,b-170,x+22,b-150);ctx.lineTo(x+36,b-118);ctx.lineTo(x+10,b-108);ctx.lineTo(x+26,b-16)}
  ctx.fill()}
function drawChess(){
  const o=wrapX(bgx,40),k0=Math.floor(bgx/40);
  for(let x=-o,k=k0;x<VW+40;x+=40,k++)for(let r=0;r<2;r++){ctx.fillStyle=(k+r)%2?'rgba(30,30,30,.8)':'rgba(240,240,240,.8)';ctx.fillRect(x,FLOOR-40+r*20,40,20)}
  for(let i=0;i<3;i++)chessPiece(i,wrapX(i*130+60-bgx*.15,VW+130)-65,i%2?'rgba(20,20,20,.5)':'rgba(255,255,255,.5)');
}
// 74 Comet Shower: comets streaking across a starry deep sky
const comets=Array.from({length:4},(_,i)=>({ph:i*.25+rnd()*.1,y:rnd()*200,c:['255,200,120','160,220,255','255,160,220','200,255,180'][i]}));
function drawComets(){
  for(const s of cstars){ctx.fillStyle='rgba(255,255,255,'+(.3+.4*Math.abs(Math.sin(t+s.ph)))+')';ctx.fillRect(wrapX(s.x-bgx*s.p,VW),s.y,1.6,1.6)}
  ctx.lineCap='round';for(const c of comets){const q=wrapX(t*.25+c.ph,1),x=VW+100-q*(VW+300),y=c.y+q*360;
    const g=ctx.createLinearGradient(x,y,x+120,y-66);g.addColorStop(0,'rgba('+c.c+',.9)');g.addColorStop(1,'rgba('+c.c+',0)');ctx.strokeStyle=g;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+120,y-66);ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,.95)';ctx.beginPath();ctx.arc(x,y,5,0,7);ctx.fill()}
}
// 75 Dreamland: pastel cotton clouds, a sleepy crescent moon snoring zzz, twinkling stars
function drawDreamland(){
  for(const c of puffsBg)cloud(wrapX(c.x-bgx*.08*c.s,VW+120)-60,c.y+20,c.s,.5);
  const mx=wrapX(260-bgx*.04,VW+200)-100,my=110;ctx.fillStyle='rgba(255,246,200,.95)';ctx.beginPath();ctx.arc(mx,my,30,0,7);ctx.fill();
  ctx.fillStyle=rgb(pal.top.map((v,i)=>mix(v,pal.mid[i],.15)));ctx.beginPath();ctx.arc(mx+14,my-8,26,0,7);ctx.fill();
  ctx.fillStyle='rgba(120,100,140,.8)';ctx.beginPath();ctx.arc(mx-18,my+4,2,0,7);ctx.fill();
  ctx.textAlign='center';for(let i=0;i<3;i++){const q=wrapX(t*.4+i/3,1);ctx.fillStyle='rgba(255,255,255,'+(1-q)+')';ctx.font=(12+q*10)+'px "Lilita One",sans-serif';ctx.fillText('z',mx-34-q*30,my-18-q*40)}
  for(const p of sparkles){const s=Math.max(0,Math.sin(t*1.5+p.ph));ctx.fillStyle='rgba(255,240,250,'+s*.8+')';star4(wrapX(p.x-bgx*.1,VW),p.y,p.s*s*.6)}
}
// 76 Circuit Sea: glowing circuit-board traces with pulses running along them, and chips
const traces=Array.from({length:8},(_,i)=>({y:SURF+40+i*62,x0:rnd()*VW,len:120+rnd()*160,turn:rnd()<.5?1:-1,ph:rnd()}));
function drawCircuit(){
  ctx.lineWidth=3;
  for(const tr of traces){const x=wrapX(tr.x0-bgx*.2,VW+tr.len+130)-tr.len-50,y=tr.y,d=tr.turn*24;
    ctx.strokeStyle='rgba(90,255,154,.3)';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+tr.len,y);ctx.lineTo(x+tr.len+24,y+d);ctx.lineTo(x+tr.len+80,y+d);ctx.stroke();
    ctx.fillStyle='rgba(90,255,154,.6)';for(const[a,b]of[[x,y],[x+tr.len+80,y+d]]){ctx.beginPath();ctx.arc(a,b,5,0,7);ctx.fill()}
    ctx.fillStyle='rgba(200,255,220,.95)';ctx.beginPath();ctx.arc(x+wrapX(t*.5+tr.ph,1)*tr.len,y,3.5,0,7);ctx.fill()}
  for(let k=0;k<2;k++){const x=wrapX(k*190+80-bgx*.3,VW+190)-95,y=k?420:220;ctx.fillStyle='rgba(20,30,25,.9)';ctx.fillRect(x-30,y-22,60,44);
    ctx.fillStyle='rgba(210,170,60,.85)';for(let i=0;i<5;i++){ctx.fillRect(x-26+i*12,y-30,4,8);ctx.fillRect(x-26+i*12,y+22,4,8)}
    ctx.fillStyle='rgba(90,255,154,'+(.5+.4*Math.sin(t*4+k))+')';ctx.beginPath();ctx.arc(x+18,y-10,3,0,7);ctx.fill()}
}
// 77 Mirror Lake: silver shimmer, a swan on the surface with its reflection, glinting mirror shards
const shards=Array.from({length:6},()=>({x:rnd()*VW,y:120+rnd()*380,ph:rnd()*6,s:.6+rnd()*.6}));
function swan(x,y){ctx.fillStyle='rgba(255,255,255,.97)';ctx.beginPath();ctx.ellipse(x,y-6,22,9,0,3.14,6.29);ctx.lineTo(x+26,y-14);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.97)';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-14,y-10);ctx.quadraticCurveTo(x-10,y-30,x-18,y-36);ctx.stroke();
  ctx.fillStyle='#ff8a3a';ctx.beginPath();ctx.moveTo(x-20,y-38);ctx.lineTo(x-30,y-35);ctx.lineTo(x-20,y-33);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(x-18,y-37,1.3,0,7);ctx.fill()}
function drawMirror(){
  ctx.fillStyle='rgba(255,255,255,.16)';for(let i=0;i<12;i++){const w=120+Math.sin(t+i)*50;ctx.fillRect(wrapX(i*70-bgx*.1,VW+w)-w/2,SURF+30+i*45,w,3)}
  const sx=wrapX(220-bgx*.1,VW+120)-60,sy=SURF+2;swan(sx,sy);ctx.save();ctx.globalAlpha*=.3;ctx.translate(0,sy*2);ctx.scale(1,-1);swan(sx,sy);ctx.restore();
  for(const s of shards){const x=wrapX(s.x-bgx*.25,VW+40)-20,y=s.y+Math.sin(t+s.ph)*10,g=.4+.5*Math.max(0,Math.sin(t*2+s.ph));
    ctx.save();ctx.translate(x,y);ctx.rotate(t*.4+s.ph);ctx.scale(s.s,s.s);ctx.fillStyle='rgba(235,245,255,'+g+')';ctx.beginPath();ctx.moveTo(0,-14);ctx.lineTo(10,8);ctx.lineTo(-8,10);ctx.fill();ctx.restore()}
}
// 78 Thunder Dome: dark storm clouds, rain, and lightning bolts striking in the distance
function drawThunder(){
  ctx.fillStyle='rgba(30,30,50,.6)';ctx.beginPath();for(let k=0;k<7;k++){const x=wrapX(k*70-bgx*.1,VW+70)-35;ctx.moveTo(x+38,SURF+8);ctx.arc(x,SURF+8,38,0,7)}ctx.fill();
  ctx.strokeStyle='rgba(200,210,255,.3)';ctx.lineWidth=1;for(const m of motes){const x=wrapX(m.x-bgx*.3,VW),y=wrapX(m.y+t*200,FLOOR-SURF)+SURF;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-3,y+12);ctx.stroke()}
  const p=t%3.7;if(p<.2){const a=1-p/.2;let x=wrapX(130+Math.floor(t/3.7)*97,VW),y=SURF+20;
    ctx.fillStyle='rgba(255,255,230,'+a*.12+')';ctx.fillRect(0,0,VW,VH);ctx.strokeStyle='rgba(255,240,140,'+a+')';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x,y);for(let i=0;i<7;i++){x+=(i%2?-1:1)*(12+i*3);y+=55;ctx.lineTo(x,y)}ctx.stroke()}
}
// 79 Golden Bridge: a red suspension bridge high above, with little cars driving across
function drawBridge(){
  const sp=300,o=wrapX(bgx*.12,sp);ctx.fillStyle='rgba(200,70,40,.7)';ctx.strokeStyle='rgba(200,70,40,.7)';
  for(let x=-o-sp;x<VW+sp;x+=sp){ctx.fillRect(x-10,0,20,FLOOR);ctx.fillRect(x-14,FLOOR-30,28,30);
    ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,10);ctx.quadraticCurveTo(x+sp/2,130,x+sp,10);ctx.stroke();
    ctx.lineWidth=1.5;ctx.beginPath();for(let i=1;i<10;i++){const f=i/10;ctx.moveTo(x+f*sp,10+2*f*(1-f)*120);ctx.lineTo(x+f*sp,150)}ctx.stroke()}
  ctx.fillStyle='rgba(160,60,40,.85)';ctx.fillRect(0,150,VW,10);
  for(let k=0;k<4;k++){const x=wrapX(k*100+t*60,VW+40)-20;ctx.fillStyle=['#ffd23f','#5ec8ff','#fff','#8ce678'][k];ctx.fillRect(x,140,18,10);ctx.fillStyle='#222';ctx.beginPath();ctx.arc(x+4,150,2.5,0,7);ctx.arc(x+14,150,2.5,0,7);ctx.fill()}
}
// 80 Heart of the Ocean (endless): a giant glowing heart beating, with little hearts rising
function heartPath(x,y,s){ctx.beginPath();ctx.moveTo(x,y+s*.9);ctx.bezierCurveTo(x-s*1.6,y-s*.1,x-s*.8,y-s*1.3,x,y-s*.5);ctx.bezierCurveTo(x+s*.8,y-s*1.3,x+s*1.6,y-s*.1,x,y+s*.9);ctx.closePath()}
const riseH=Array.from({length:10},()=>({x:rnd()*VW,y:rnd()*VH,s:5+rnd()*7,sp:.4+rnd()*.6,ph:rnd()*6}));
function drawHeart(){
  const hx=VW/2+Math.sin(t*.25)*60,hy=280,b=1+.06*Math.sin(t*4)+.04*Math.sin(t*8);
  const g=ctx.createRadialGradient(hx,hy,10,hx,hy,200);g.addColorStop(0,'rgba(255,140,190,.55)');g.addColorStop(1,'rgba(255,140,190,0)');ctx.fillStyle=g;ctx.fillRect(hx-200,hy-200,400,400);
  heartPath(hx,hy,70*b);ctx.fillStyle='rgba(255,90,140,.6)';ctx.fill();heartPath(hx-22,hy-34,14*b);ctx.fillStyle='rgba(255,220,235,.5)';ctx.fill();
  ctx.fillStyle='rgba(255,180,210,.7)';for(const h of riseH){heartPath(wrapX(h.x-bgx*.2+Math.sin(t+h.ph)*12,VW),wrapX(h.y-t*30*h.sp,VH),h.s);ctx.fill()}
  for(const p of sparkles){const s=Math.max(0,Math.sin(t*2+p.ph));ctx.fillStyle='rgba(255,255,255,'+s*.8+')';star4(wrapX(p.x-bgx*.15,VW),p.y,p.s*s*.6)}
}
