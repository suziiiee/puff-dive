// Background scenery for levels 130 to 139: Kraken's Reef. Octopuses, squid and ink everywhere.
function octo(x,y,s,c){ // a little octopus with wavy arms
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle=c;ctx.strokeStyle=c;ctx.lineCap='round';ctx.lineWidth=4;
  for(let i=0;i<6;i++){const bx=-12+i*5;ctx.beginPath();ctx.moveTo(bx,6);ctx.quadraticCurveTo(bx+Math.sin(t*3+i)*8,22,bx+Math.sin(t*2+i)*6,34);ctx.stroke()}
  ctx.beginPath();ctx.ellipse(0,-4,16,18,0,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.9)';ctx.beginPath();ctx.arc(-6,-2,4,0,7);ctx.arc(6,-2,4,0,7);ctx.fill();
  ctx.fillStyle='#111';ctx.beginPath();ctx.arc(-5,-1,2,0,7);ctx.arc(7,-1,2,0,7);ctx.fill();ctx.restore();
}
function inkPuffs(n,a){ // drifting ink blots
  ctx.fillStyle='rgba(30,16,44,'+a+')';
  for(let i=0;i<n;i++){const x=wrapX(i*97-bgx*.2,VW+120)-60,y=120+((i*131)%380)+Math.sin(t*.7+i)*10;for(let k=0;k<3;k++){ctx.beginPath();ctx.arc(x+k*14,y+Math.sin(k*2+i)*8,16-k*3,0,7);ctx.fill()}}
}
// 130 Ink Reef: rocks with octopuses peeking out, a few ink blots
function drawInkReef(){
  inkPuffs(3,.18);
  for(let k=0;k<3;k++){const x=wrapX(k*140+40-bgx*.3,VW+140)-70;ctx.fillStyle='rgba(60,70,90,.5)';ctx.beginPath();ctx.ellipse(x,FLOOR,60,40,0,3.14,6.29);ctx.fill();octo(x,FLOOR-48+Math.sin(t+k)*4,.8,'rgba(170,90,190,.8)')}
}
// 131 Octopus Garden: shells and an octopus gardener among sea flowers
function drawOctoGarden(){
  const o=wrapX(bgx*.35,50);for(let x=-o,i=0;x<VW+50;x+=50,i++){ctx.strokeStyle='rgba(60,150,90,.6)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,FLOOR);ctx.quadraticCurveTo(x+6,FLOOR-30,x,FLOOR-50);ctx.stroke();
    ctx.fillStyle=['rgba(255,140,100,.8)','rgba(255,220,120,.8)','rgba(255,150,200,.8)'][i%3];ctx.beginPath();ctx.arc(x,FLOOR-52,7,0,7);ctx.fill()}
  octo(wrapX(220-bgx*.15,VW+80)-40,FLOOR-110+Math.sin(t)*10,1.3,'rgba(255,120,90,.75)');
}
// 132 Squid Lights: glowing squid jetting about in the dark
function drawSquidLights(){
  for(let k=0;k<4;k++){const x=wrapX(k*110+t*(30+k*8)-bgx*.1,VW+80)-40,y=140+k*100+Math.sin(t*1.5+k)*14;ctx.save();ctx.translate(x,y);ctx.rotate(1.57);
    const g=ctx.createRadialGradient(0,0,2,0,0,40);g.addColorStop(0,'rgba(90,220,255,.4)');g.addColorStop(1,'rgba(90,220,255,0)');ctx.fillStyle=g;ctx.fillRect(-40,-40,80,80);
    ctx.fillStyle='rgba(140,240,255,.7)';ctx.beginPath();ctx.moveTo(0,-26);ctx.lineTo(9,0);ctx.lineTo(-9,0);ctx.fill();ctx.beginPath();ctx.ellipse(0,4,7,10,0,0,7);ctx.fill();
    ctx.strokeStyle='rgba(140,240,255,.6)';ctx.lineWidth=2;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-5+i*3.3,12);ctx.lineTo(-6+i*4+Math.sin(t*6+i)*3,28);ctx.stroke()}ctx.restore()}
}
// 133 Cuttlefish Cove: cuttlefish rippling colours over sandy ledges
function drawCuttle(){
  ctx.fillStyle='rgba(200,180,130,.4)';ctx.beginPath();ctx.moveTo(0,FLOOR);for(let x=0;x<=VW;x+=30)ctx.lineTo(x,FLOOR-40-Math.sin((x+bgx*.3)*.02)*20);ctx.lineTo(VW,FLOOR);ctx.fill();
  for(let k=0;k<3;k++){const x=wrapX(k*130+60-bgx*.2,VW+100)-50,y=170+k*120+Math.sin(t+k)*8,h=(t*60+k*100)%360;ctx.fillStyle='hsla('+h+',70%,65%,.6)';ctx.beginPath();ctx.ellipse(x,y,26,12,0,0,7);ctx.fill();
    ctx.strokeStyle='hsla('+((h+120)%360)+',70%,75%,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,26+Math.sin(t*5)*2,12,0,0,7);ctx.stroke();ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.arc(x+16,y-3,2.5,0,7);ctx.fill()}
}
// 134 Tentacle Grove: huge tentacles rising from the sea bed like trees
function drawTentGrove(){
  for(let k=0;k<4;k++){const x=wrapX(k*100+20-bgx*.3,VW+100)-50;ctx.strokeStyle='rgba(130,60,120,.45)';ctx.lineCap='round';
    for(let i=0;i<10;i++){const f=i/10,f2=(i+1)/10;ctx.lineWidth=26*(1-f*.8);ctx.beginPath();ctx.moveTo(x+Math.sin(f*5+t+k)*20*f,FLOOR-f*(260+k*30));ctx.lineTo(x+Math.sin(f2*5+t+k)*20*f2,FLOOR-f2*(260+k*30));ctx.stroke()}}
}
// 135 Inkwell Deep: a giant inkwell and quill on the sea bed, ink spilling up
function drawInkwell(){abyssSnow();
  const x=wrapX(200-bgx*.15,VW+200)-100;ctx.fillStyle='rgba(40,30,70,.7)';ctx.beginPath();ctx.roundRect(x-50,FLOOR-80,100,80,12);ctx.fill();ctx.fillRect(x-24,FLOOR-104,48,26);
  ctx.strokeStyle='rgba(230,220,255,.5)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x+10,FLOOR-100);ctx.lineTo(x+70,FLOOR-260);ctx.stroke();
  ctx.fillStyle='rgba(240,230,255,.35)';ctx.beginPath();ctx.moveTo(x+70,FLOOR-260);ctx.quadraticCurveTo(x+100,FLOOR-210,x+40,FLOOR-170);ctx.fill();
  inkPuffs(4,.3);
}
// 136 Kraken Shadows: the shadow of something huge drifting by, and sharks
function drawKrShadows(){farSharks(1);
  const x=wrapX(260-bgx*.08,VW+400)-200;ctx.fillStyle='rgba(20,10,30,.28)';ctx.beginPath();ctx.ellipse(x,230,110,80,0,0,7);ctx.fill();
  ctx.strokeStyle='rgba(20,10,30,.28)';ctx.lineCap='round';for(let i=0;i<6;i++){ctx.lineWidth=18;ctx.beginPath();ctx.moveTo(x-60+i*24,280);ctx.quadraticCurveTo(x-80+i*30+Math.sin(t+i)*30,420,x-60+i*28,560);ctx.stroke()}
  ctx.fillStyle='rgba(255,220,90,'+(.3+.3*Math.sin(t*.8))+')';ctx.beginPath();ctx.arc(x-34,220,6,0,7);ctx.arc(x+34,220,6,0,7);ctx.fill();
}
// 137 Whirling Ink: ink swirled into spirals by the currents
function drawInkWhirl(){
  for(let k=0;k<2;k++){const cx=wrapX(k*200+100-bgx*.2,VW+200)-100,cy=200+k*200;ctx.strokeStyle='rgba(60,30,90,.3)';ctx.lineWidth=6;ctx.beginPath();for(let a=0;a<12;a+=.2){const r=4+a*6;ctx.lineTo(cx+Math.cos(a+t*(k?1:-1))*r,cy+Math.sin(a+t*(k?1:-1))*r*.8)}ctx.stroke()}
}
// 138 Kraken's Doorstep: a stormy rock arch with claw marks and broken ship masts
function drawKrDoor(){stormSky(.3);
  const x=wrapX(180-bgx*.2,VW+260)-130;ctx.fillStyle='rgba(40,40,70,.55)';ctx.beginPath();ctx.moveTo(x-110,FLOOR);ctx.lineTo(x-90,FLOOR-280);ctx.quadraticCurveTo(x,FLOOR-380,x+90,FLOOR-280);ctx.lineTo(x+110,FLOOR);ctx.lineTo(x+60,FLOOR);ctx.lineTo(x+55,FLOOR-250);ctx.quadraticCurveTo(x,FLOOR-310,x-55,FLOOR-250);ctx.lineTo(x-60,FLOOR);ctx.fill();
  ctx.strokeStyle='rgba(200,90,160,.5)';ctx.lineWidth=3;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(x-85+i*8,FLOOR-200);ctx.lineTo(x-78+i*8,FLOOR-150);ctx.stroke()}
  ctx.strokeStyle='rgba(90,60,40,.6)';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x+150,FLOOR);ctx.lineTo(x+180,FLOOR-150);ctx.stroke();
}
// 139 Kraken's Lair: the Kraken itself fills the background, eyes glowing, arms curling
function drawKrLair(){
  const cx=VW*.62,cy=250+Math.sin(t*.6)*10;
  ctx.strokeStyle='rgba(120,40,110,.5)';ctx.lineCap='round';
  for(let i=0;i<8;i++){const a=.3+i*.35;ctx.lineWidth=26;ctx.beginPath();ctx.moveTo(cx,cy+40);ctx.quadraticCurveTo(cx+Math.cos(a+1)*160+Math.sin(t+i)*30,cy+150,cx+Math.cos(a)*220+Math.sin(t*.7+i)*40,FLOOR+10);ctx.stroke()}
  ctx.fillStyle='rgba(120,40,110,.6)';ctx.beginPath();ctx.ellipse(cx,cy,110,95,0,0,7);ctx.fill();
  const g=Math.max(0,Math.sin(t*1.3));ctx.fillStyle='rgba(255,220,80,'+(.5+.4*g)+')';ctx.beginPath();ctx.ellipse(cx-40,cy+10,16,12*(.3+.7*g),0,0,7);ctx.ellipse(cx+40,cy+10,16,12*(.3+.7*g),0,0,7);ctx.fill();
  ctx.fillStyle='#1a0010';ctx.fillRect(cx-42,cy+2,4,16);ctx.fillRect(cx+38,cy+2,4,16);
}
