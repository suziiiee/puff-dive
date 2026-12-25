// Background scenery for levels 61 to 70.
// 61 Firefly Swamp: swaying cattail reeds and fireflies blinking in the dark
const flies=Array.from({length:22},()=>({x:rnd()*VW,y:SURF+20+rnd()*(FLOOR-SURF-80),ph:rnd()*6}));
function drawFireflies(){
  const o=wrapX(bgx*.4,40),k0=Math.floor(bgx*.4/40);ctx.lineWidth=3;
  for(let x=-o,k=k0;x<VW+40;x+=40,k++){const h=80+((k*37)%5+5)%5*20,s=Math.sin(t+k)*14;
    ctx.strokeStyle='rgba(40,64,40,.9)';ctx.beginPath();ctx.moveTo(x,FLOOR);ctx.quadraticCurveTo(x+s*.5,FLOOR-h/2,x+s,FLOOR-h);ctx.stroke();
    ctx.fillStyle='rgba(100,70,35,.9)';ctx.beginPath();ctx.ellipse(x+s,FLOOR-h,3.5,10,0,0,7);ctx.fill()}
  for(const f of flies){const x=wrapX(f.x-bgx*.2+Math.sin(t*.7+f.ph)*20,VW),y=f.y+Math.sin(t*.9+f.ph*2)*16,a=Math.max(0,Math.sin(t*2+f.ph));if(a<.05)continue;
    const g=ctx.createRadialGradient(x,y,0,x,y,14);g.addColorStop(0,'rgba(230,255,120,'+a*.6+')');g.addColorStop(1,'rgba(230,255,120,0)');ctx.fillStyle=g;ctx.fillRect(x-14,y-14,28,28);
    ctx.fillStyle='rgba(250,255,190,'+a+')';ctx.beginPath();ctx.arc(x,y,2,0,7);ctx.fill()}
}
// 62 Dino Bones: a giant fossil skeleton lying on the sea bed, with spiral ammonite shells
function drawDino(){
  const x=wrapX(220-bgx*.3,VW+420)-210,y=FLOOR-20,q=(f,a,b,c)=>(1-f)*(1-f)*a+2*(1-f)*f*b+f*f*c;
  ctx.strokeStyle='rgba(245,235,210,.8)';ctx.fillStyle='rgba(245,235,210,.8)';ctx.lineCap='round';
  ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(x-150,y);ctx.quadraticCurveTo(x-20,y-90,x+110,y-40);ctx.lineTo(x+150,y-80);ctx.stroke();
  ctx.lineWidth=4;for(let i=0;i<9;i++){const f=.25+i*.07,px=q(f,x-150,x-20,x+110),py=q(f,y,y-90,y-40);ctx.beginPath();ctx.moveTo(px,py);ctx.quadraticCurveTo(px+12,py+22,px+4,Math.min(FLOOR-2,py+48));ctx.stroke()}
  for(const f of[.3,.75]){const px=q(f,x-150,x-20,x+110),py=q(f,y,y-90,y-40);ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px-10,FLOOR-2);ctx.moveTo(px,py);ctx.lineTo(px+12,FLOOR-2);ctx.stroke()}
  ctx.beginPath();ctx.ellipse(x+168,y-88,24,13,-.3,0,7);ctx.fill();ctx.fillStyle='rgba(40,30,20,.7)';ctx.beginPath();ctx.arc(x+170,y-92,4,0,7);ctx.fill();
  ctx.fillStyle='rgba(245,235,210,.8)';for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(x+170+i*6,y-80+i*2);ctx.lineTo(x+173+i*6,y-72+i*2);ctx.lineTo(x+176+i*6,y-80+i*2);ctx.fill()}
  ctx.strokeStyle='rgba(210,170,120,.8)';ctx.lineWidth=2.5;
  for(let k=0;k<3;k++){const cx=wrapX(k*130+90-bgx*.5,VW+130)-65,cy=FLOOR-12;ctx.beginPath();for(let a=0;a<12;a+=.2){const r=1+a*1.1;ctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}ctx.stroke()}
}
// 63 Honey Hive: honeycomb walls, honey dripping from the surface and buzzing bees
const bees=Array.from({length:5},()=>({x:rnd()*VW,y:100+rnd()*380,ph:rnd()*6}));
function drawHive(){
  const o=wrapX(bgx*.15,52);ctx.strokeStyle='rgba(255,230,140,.3)';ctx.lineWidth=2;
  for(let r=0;r<12;r++)for(let c=-1;c<9;c++){const hx=c*52-o+(r%2)*26,hy=SURF+20+r*45;ctx.beginPath();for(let i=0;i<6;i++){const a=i*1.047+.5236;ctx.lineTo(hx+Math.cos(a)*28,hy+Math.sin(a)*28)}ctx.closePath();ctx.stroke()}
  ctx.fillStyle='rgba(240,170,40,.85)';for(let k=0;k<6;k++){const x=wrapX(k*67+20-bgx*.15,VW),l=40+Math.sin(t*.8+k*2)*20;ctx.fillRect(x-4,SURF-4,8,l);ctx.beginPath();ctx.arc(x,SURF-4+l,6,0,7);ctx.fill()}
  for(const b of bees){const x=wrapX(b.x-bgx*.2+Math.sin(t*2+b.ph)*30,VW+40)-20,y=b.y+Math.sin(t*3+b.ph)*12,w=Math.abs(Math.sin(t*30+b.ph))*6+2;
    ctx.fillStyle='rgba(255,255,255,.75)';ctx.beginPath();ctx.ellipse(x-2,y-7,4,w,-.4,0,7);ctx.ellipse(x+4,y-7,4,w,.4,0,7);ctx.fill();
    ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.ellipse(x,y,9,6,0,0,7);ctx.fill();ctx.fillStyle='#2a1e10';ctx.fillRect(x-3,y-6,3,12);ctx.fillRect(x+3,y-5,2.5,10);ctx.beginPath();ctx.arc(x-8,y-1,1.4,0,7);ctx.fill()}
}
// 64 Cloud Mirror: the sky reflected in calm water, with fluffy clouds and birds flying in a V
const puffsBg=Array.from({length:5},(_,i)=>({x:i*90+rnd()*40,y:80+rnd()*380,s:.6+rnd()*.7}));
function cloud(x,y,s,a){ctx.fillStyle='rgba(255,255,255,'+a+')';ctx.beginPath();for(const[dx,dy,r]of[[0,0,26],[-24,6,18],[24,6,18],[-10,-14,18],[12,-12,16]]){ctx.moveTo(x+dx*s+r*s,y+dy*s);ctx.arc(x+dx*s,y+dy*s,r*s,0,7)}ctx.fill()}
function drawClouds(){
  for(const c of puffsBg)cloud(wrapX(c.x-bgx*.1*c.s,VW+120)-60,c.y,c.s,.6);
  ctx.strokeStyle='rgba(60,80,100,.7)';ctx.lineWidth=2;
  for(let k=0;k<5;k++){const x=VW+60-wrapX(t*40,VW+160)+Math.abs(k-2)*16,y=80+(k-2)*14+Math.sin(t*2+k)*3,f=Math.sin(t*8+k)*5;ctx.beginPath();ctx.moveTo(x-8,y-f);ctx.quadraticCurveTo(x-3,y-2,x,y);ctx.quadraticCurveTo(x+3,y-2,x+8,y-f);ctx.stroke()}
}
// 65 Pixel Sea: an old video game sea with blocky clouds, pixel fish and a brick floor
const PFISH=['.###.#','######','.###.#'];
function drawPixel(){
  const P=4;ctx.fillStyle='rgba(255,255,255,.6)';
  for(let k=0;k<3;k++){const x=Math.round((wrapX(k*140+40-bgx*.1,VW+140)-70)/8)*8,y=90+k*130;for(const[dx,dy,w]of[[1,0,4],[0,1,6],[0,2,6]])ctx.fillRect(x+dx*16,y+dy*16,w*16,16)}
  for(const f of happyFish){const x=Math.round((wrapX(f.x-bgx*.3-t*20,VW+80)-40)/P)*P,y=Math.round((f.y+Math.sin(t*2+f.ph)*10)/P)*P;
    ctx.fillStyle=f.c;PFISH.forEach((row,r)=>[...row].forEach((ch,c)=>{if(ch==='#')ctx.fillRect(x+c*P*1.5,y+r*P*1.5,P*1.5,P*1.5)}));ctx.fillStyle='#111';ctx.fillRect(x+P*1.5,y+P*1.5,P*1.5,P*1.5)}
  for(let k=0;k<3;k++){const x=wrapX(k*130+70-bgx*.5,VW+130)-65,y=FLOOR-70+Math.round(Math.sin(t*3+k)*2)*4,w=Math.max(2,Math.abs(Math.cos(t*3+k))*14);ctx.fillStyle='#ffd23f';ctx.fillRect(x-w/2,y-10,w,20)}
  const o=wrapX(bgx,32);for(let x=-o;x<VW;x+=32){ctx.fillStyle='rgba(200,110,50,.85)';ctx.fillRect(x,FLOOR-16,30,14);ctx.fillStyle='rgba(120,60,30,.85)';ctx.fillRect(x,FLOOR-3,30,2)}
}
// 66 Dolphin Bay: playful dolphins swimming and blowing bubble rings
const dolphins=[{y:180,ph:0,sp:50},{y:350,ph:2.5,sp:38}];
const rings=Array.from({length:5},()=>({x:rnd()*VW,y:rnd()*VH,ph:rnd()}));
function dolphin(x,y,a){ctx.save();ctx.translate(x,y);ctx.scale(-1,1);ctx.rotate(a);ctx.fillStyle='rgba(120,160,205,.92)';
  ctx.beginPath();ctx.moveTo(-40,0);ctx.quadraticCurveTo(-10,-20,26,-6);ctx.lineTo(44,-2);ctx.lineTo(28,2);ctx.quadraticCurveTo(0,14,-34,4);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.moveTo(0,-12);ctx.lineTo(-10,-26);ctx.lineTo(-14,-10);ctx.fill();
  ctx.beginPath();ctx.moveTo(-36,2);ctx.lineTo(-54,-10);ctx.lineTo(-46,2);ctx.lineTo(-54,12);ctx.fill();
  ctx.fillStyle='rgba(230,240,250,.85)';ctx.beginPath();ctx.ellipse(6,5,20,4,0,0,7);ctx.fill();ctx.fillStyle='#14283a';ctx.beginPath();ctx.arc(22,-4,2,0,7);ctx.fill();ctx.restore()}
function drawDolphins(){
  for(const r of rings){const q=wrapX(t*.15+r.ph,1),x=wrapX(r.x-bgx*.2,VW),y=FLOOR-q*(FLOOR-SURF);ctx.strokeStyle='rgba(255,255,255,'+(.7*(1-q))+')';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(x,y,10+q*16,4+q*6,0,0,7);ctx.stroke()}
  for(const d of dolphins)dolphin(VW+80-wrapX(t*d.sp+d.ph*60,VW+160),d.y+Math.sin(t*2+d.ph)*20,-Math.cos(t*2+d.ph)*.3);
}
// 67 Toy Box: stacked ABC blocks, spinning tops and a rubber duck on the surface
function drawToys(){
  const o=wrapX(bgx*.4,180),k0=Math.floor(bgx*.4/180);ctx.font='22px "Lilita One",sans-serif';ctx.textAlign='center';
  for(let x=-o,k=k0;x<VW+180;x+=180,k++){
    for(const[dx,dy,c,l]of[[0,0,'#ff5d73','A'],[36,0,'#5ec8ff','B'],[18,-36,'#ffd23f','C']]){ctx.fillStyle=c;ctx.fillRect(x+dx,FLOOR-34+dy,34,34);ctx.strokeStyle='rgba(0,0,0,.2)';ctx.lineWidth=2;ctx.strokeRect(x+dx+3,FLOOR-31+dy,28,28);ctx.fillStyle='#fff';ctx.fillText(l,x+dx+17,FLOOR-9+dy)}
    ctx.save();ctx.translate(x+130,FLOOR-26);ctx.rotate(Math.sin(t*3+k)*.15);for(let i=0;i<4;i++){ctx.fillStyle=(i+Math.floor(t*12))%2?'#8ce678':'#c77dff';ctx.beginPath();ctx.moveTo(0,24);ctx.lineTo(-22+i*11,-4);ctx.lineTo(-11+i*11,-4);ctx.fill()}
    ctx.fillStyle='#c77dff';ctx.fillRect(-22,-8,44,6);ctx.fillStyle='#5a3a20';ctx.fillRect(-2,-18,4,10);ctx.restore()}
  const dx=wrapX(240-bgx*.12,VW+100)-50,dy=SURF+Math.sin(t*2)*2;
  ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.ellipse(dx,dy,16,9,0,0,7);ctx.fill();ctx.beginPath();ctx.arc(dx-10,dy-12,8,0,7);ctx.fill();
  ctx.fillStyle='#ff8a3a';ctx.beginPath();ctx.moveTo(dx-17,dy-13);ctx.lineTo(dx-25,dy-10);ctx.lineTo(dx-17,dy-8);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(dx-12,dy-14,1.6,0,7);ctx.fill();
}
// 68 Balloon Bay: party balloons floating up on curly strings
const balloons=Array.from({length:7},(_,i)=>({x:i*55+rnd()*25,y:rnd()*VH,s:.6+rnd()*.6,ph:rnd()*6,c:['#ff5d73','#ffd23f','#5ec8ff','#8ce678','#c77dff','#ff9a3c','#ff8ac8'][i]}));
function drawBalloons(){
  for(const b of balloons){const x=wrapX(b.x-bgx*.2+Math.sin(t+b.ph)*10,VW+40)-20,y=wrapX(b.y-t*28*b.s,VH+120)-40;
    ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(x,y+22);for(let i=1;i<=6;i++)ctx.lineTo(x+Math.sin(t*3+i+b.ph)*4,y+22+i*9);ctx.stroke();
    ctx.fillStyle=b.c;ctx.beginPath();ctx.ellipse(x,y,15,19,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(x,y+18);ctx.lineTo(x-4,y+24);ctx.lineTo(x+4,y+24);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.45)';ctx.beginPath();ctx.ellipse(x-5,y-7,4,7,-.4,0,7);ctx.fill()}
}
// 69 Ink Sea: clouds of squid ink puffing out and a giant squid glowing faintly in the dark
const inks=Array.from({length:4},(_,i)=>({x:i*100+rnd()*40,y:120+rnd()*360,ph:i*.25}));
function drawInk(){
  for(const k of inks){const q=wrapX(t*.2+k.ph,1),x=wrapX(k.x-bgx*.2,VW+100)-50;ctx.fillStyle='rgba(6,6,14,'+(.6*(1-q))+')';ctx.beginPath();
    for(let i=0;i<7;i++){const a=i*.898,r=(14+q*60)*(.8+.2*Math.sin(i*3+k.ph*9)),cx=x+Math.cos(a)*r*.6,cy=k.y+Math.sin(a)*r*.6;ctx.moveTo(cx+r,cy);ctx.arc(cx,cy,r,0,7)}ctx.fill()}
  const sx=wrapX(260-bgx*.1+Math.sin(t*.4)*30,VW+200)-100,sy=280+Math.sin(t*.6)*40;
  ctx.strokeStyle='rgba(170,150,255,.35)';ctx.lineWidth=4;ctx.lineCap='round';for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo(sx-14+i*4,sy+40);for(let k=1;k<=8;k++)ctx.lineTo(sx-14+i*4+Math.sin(t*2+i+k*.6)*k*1.6+(i-3.5)*k*1.4,sy+40+k*14);ctx.stroke()}
  ctx.fillStyle='rgba(170,150,255,.38)';ctx.beginPath();ctx.moveTo(sx,sy-80);ctx.quadraticCurveTo(sx+26,sy-20,sx+18,sy+44);ctx.lineTo(sx-18,sy+44);ctx.quadraticCurveTo(sx-26,sy-20,sx,sy-80);ctx.fill();
  ctx.beginPath();ctx.moveTo(sx,sy-80);ctx.lineTo(sx-30,sy-50);ctx.lineTo(sx-10,sy-40);ctx.moveTo(sx,sy-80);ctx.lineTo(sx+30,sy-50);ctx.lineTo(sx+10,sy-40);ctx.fill();
  ctx.fillStyle='rgba(220,200,255,'+(.6+.3*Math.sin(t*2))+')';for(const d of[-8,8]){ctx.beginPath();ctx.arc(sx+d,sy+28,4,0,7);ctx.fill()}
}
// 70 Sky Islands: little grassy islands floating among clouds, each with a tree and a waterfall
const isles=[{x:70,y:170,w:70},{x:250,y:300,w:90},{x:150,y:450,w:55}];
function drawSkyIslands(){
  for(const c of puffsBg)cloud(wrapX(c.x+40-bgx*.05,VW+120)-60,c.y+30,c.s*.8,.4);
  for(const i of isles){const x=wrapX(i.x-bgx*.12,VW+200)-100,y=i.y+Math.sin(t*.8+i.x)*8,w=i.w;
    ctx.fillStyle='rgba(200,240,255,.5)';ctx.fillRect(x+w*.55,y,5,70+Math.sin(t*3)*4);
    ctx.fillStyle='rgba(140,110,80,.85)';ctx.beginPath();ctx.moveTo(x-w,y);ctx.lineTo(x+w,y);ctx.lineTo(x+w*.3,y+w*.8);ctx.lineTo(x-w*.2,y+w*.6);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(110,200,90,.95)';ctx.beginPath();ctx.ellipse(x,y,w+4,8,0,0,7);ctx.fill();
    ctx.fillStyle='rgba(100,70,40,.95)';ctx.fillRect(x-w*.4-2,y-22,4,22);ctx.fillStyle='rgba(80,170,70,.95)';ctx.beginPath();ctx.arc(x-w*.4,y-26,10,0,7);ctx.fill()}
}
