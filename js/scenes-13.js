// Background scenery for levels 120 to 129: The Final Voyage, leading to the Heart of the Ocean.
// 120 Coral Gauntlet: thorny coral silhouettes crowding the edges
function drawGauntlet(){
  const o=wrapX(bgx*.45,60),k0=Math.floor(bgx*.45/60);ctx.fillStyle='rgba(120,20,50,.4)';
  for(let x=-o,k=k0;x<VW+60;x+=60,k++){const h=60+((k*29)%4)*30;ctx.beginPath();ctx.moveTo(x,FLOOR);for(let i=0;i<6;i++){ctx.lineTo(x+i*10+5,FLOOR-h*(i%2?.6:1));ctx.lineTo(x+i*10+10,FLOOR-h*.3)}ctx.lineTo(x+60,FLOOR);ctx.fill()}
}
// 121 Lava Rift: a glowing crack in the sea bed sending embers upward
function drawLavaRift(){
  const g=ctx.createLinearGradient(0,FLOOR-80,0,FLOOR);g.addColorStop(0,'rgba(255,90,20,0)');g.addColorStop(1,'rgba(255,90,20,.45)');ctx.fillStyle=g;ctx.fillRect(0,FLOOR-80,VW,80);
  ctx.strokeStyle='rgba(255,170,60,.9)';ctx.lineWidth=3;ctx.beginPath();const o=bgx*.6;for(let x=0;x<=VW;x+=12)ctx.lineTo(x,FLOOR-8+Math.sin((x+o)*.09)*5);ctx.stroke();
  for(const m of motes.slice(0,16)){const x=wrapX(m.x-bgx*.3,VW),y=FLOOR-wrapX(m.y+t*50,FLOOR-SURF);ctx.fillStyle='rgba(255,'+(140+m.r*40|0)+',60,'+(y/FLOOR)+')';ctx.fillRect(x,y,2.5,2.5)}
}
// 122 Crystal Storm: sharp stormCrystals tumbling in a fast current
const stormCrystals=Array.from({length:8},()=>({x:rnd()*VW,y:80+rnd()*440,s:.5+rnd()*.7,ph:rnd()*6}));
function drawCrystalStorm(){
  ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=1;for(let i=0;i<10;i++){const y=60+i*52,x=wrapX(i*80-t*300,VW+100)-50;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+60,y);ctx.stroke()}
  for(const c of stormCrystals){const x=wrapX(c.x-bgx*.3-t*60*c.s,VW+40)-20,y=c.y+Math.sin(t+c.ph)*10;ctx.save();ctx.translate(x,y);ctx.rotate(t*2*c.s+c.ph);ctx.scale(c.s,c.s);
    ctx.fillStyle='rgba(200,170,255,.7)';ctx.beginPath();ctx.moveTo(0,-20);ctx.lineTo(9,0);ctx.lineTo(0,20);ctx.lineTo(-9,0);ctx.fill();ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.moveTo(0,-20);ctx.lineTo(4,0);ctx.lineTo(0,20);ctx.fill();ctx.restore()}
}
// 123 Siren Rocks: tall rocks with music notes drifting off them
function drawSirenRocks(){
  for(let k=0;k<2;k++){const x=wrapX(k*190+60-bgx*.3,VW+190)-95;ctx.fillStyle='rgba(80,70,110,.55)';ctx.beginPath();ctx.moveTo(x-50,FLOOR);ctx.lineTo(x-20,FLOOR-170);ctx.lineTo(x+10,FLOOR-200);ctx.lineTo(x+40,FLOOR-120);ctx.lineTo(x+60,FLOOR);ctx.fill();
    ctx.textAlign='center';for(let i=0;i<3;i++){const q=wrapX(t*.3+i/3+k*.5,1);ctx.fillStyle='rgba(255,190,225,'+(1-q)+')';ctx.font='20px sans-serif';ctx.fillText(i%2?'♪':'♫',x+10+Math.sin(q*6+i)*20,FLOOR-210-q*160)}}
}
// 124 Whirlpool Gate: a slow spiral pulling at the water
function drawWhirlGate(){
  const cx=wrapX(200-bgx*.1,VW+300)-150,cy=320;ctx.strokeStyle='rgba(140,240,255,.3)';ctx.lineWidth=4;
  for(let k=0;k<4;k++){ctx.beginPath();for(let a=0;a<9;a+=.15){const r=8+a*20;ctx.lineTo(cx+Math.cos(a+t*1.2+k*1.57)*r,cy+Math.sin(a+t*1.2+k*1.57)*r*.7)}ctx.stroke()}
}
// 125 Ancient Gate: a great stone doorway carved with glowing runes
function drawAncientGate(){
  const x=wrapX(200-bgx*.15,VW+300)-150;ctx.fillStyle='rgba(90,85,60,.6)';ctx.fillRect(x-100,SURF+80,40,FLOOR-SURF-80);ctx.fillRect(x+60,SURF+80,40,FLOOR-SURF-80);ctx.fillRect(x-110,SURF+60,220,30);
  const a=.5+.4*Math.sin(t*2);ctx.fillStyle='rgba(255,210,90,'+a+')';ctx.font='18px sans-serif';ctx.textAlign='center';
  for(let i=0;i<5;i++){ctx.fillText('◆',x-80,SURF+130+i*70);ctx.fillText('◆',x+80,SURF+130+i*70)}for(let i=0;i<5;i++)ctx.fillText('✦',x-60+i*30,SURF+82);
}
// 126 Sunken Throne: a jewelled throne sitting alone on the sea bed
function drawThrone(){
  const x=wrapX(220-bgx*.25,VW+200)-100;ctx.fillStyle='rgba(200,170,80,.55)';ctx.fillRect(x-40,FLOOR-160,80,160);ctx.fillRect(x-56,FLOOR-70,112,18);ctx.fillRect(x-56,FLOOR-70,14,70);ctx.fillRect(x+42,FLOOR-70,14,70);
  ctx.beginPath();ctx.arc(x,FLOOR-160,40,3.14,0);ctx.fill();const gl=.6+.4*Math.sin(t*3);ctx.fillStyle='rgba(255,60,100,'+gl+')';ctx.beginPath();ctx.arc(x,FLOOR-170,8,0,7);ctx.fill();
  ctx.fillStyle='rgba(90,200,255,'+gl+')';ctx.beginPath();ctx.arc(x-22,FLOOR-150,5,0,7);ctx.arc(x+22,FLOOR-150,5,0,7);ctx.fill();
}
// 127 Starlight Path: a trail of stars curving up through the dark water
function drawStarPath(){
  for(const s of cstars){ctx.fillStyle='rgba(255,255,255,'+(.2+.3*Math.abs(Math.sin(t+s.ph)))+')';ctx.fillRect(wrapX(s.x-bgx*s.p,VW),s.y,1.5,1.5)}
  for(let i=0;i<14;i++){const x=wrapX(i*30-bgx*.2,VW+60)-30,y=FLOOR-40-Math.sin(i*.45)*300,s=Math.max(0,Math.sin(t*2-i*.5));ctx.fillStyle='rgba(255,230,140,'+(.4+s*.5)+')';star4(x,y,4+s*4)}
}
// 128 Rainbow Bridge: a rainbow arching across the water
function drawRainbowBridge(){
  const cx=wrapX(200-bgx*.05,VW+400)-200;ctx.lineWidth=10;['255,90,90','255,170,60','255,230,80','120,220,120','90,170,255','170,120,255'].forEach((c,i)=>{ctx.strokeStyle='rgba('+c+',.45)';ctx.beginPath();ctx.arc(cx,FLOOR,260-i*10,3.14,0);ctx.stroke()});
  for(const p of sparkles){const s=Math.max(0,Math.sin(t*2+p.ph));ctx.fillStyle='rgba(255,255,255,'+s*.7+')';star4(wrapX(p.x-bgx*.15,VW),p.y,p.s*s*.6)}
}
// 129 Ocean's Door: a glowing doorway with the Heart of the Ocean shining through
function drawOceanDoor(){
  const x=wrapX(220-bgx*.08,VW+260)-130,y=320,b=1+.05*Math.sin(t*4);const g=ctx.createRadialGradient(x,y,10,x,y,180);g.addColorStop(0,'rgba(255,170,210,.6)');g.addColorStop(1,'rgba(255,170,210,0)');ctx.fillStyle=g;ctx.fillRect(x-180,y-180,360,360);
  ctx.strokeStyle='rgba(255,230,240,.7)';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(x-70,FLOOR);ctx.lineTo(x-70,y-60);ctx.arc(x,y-60,70,3.14,0);ctx.lineTo(x+70,FLOOR);ctx.stroke();
  heartPath(x,y,36*b);ctx.fillStyle='rgba(255,90,140,.7)';ctx.fill();
}
