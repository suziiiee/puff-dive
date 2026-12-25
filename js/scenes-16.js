// Background scenery for levels 150 to 159: the Upside-Down Sea. Things hang from the surface and float the wrong way.
function hangCoral(x,h,c){ // coral growing down from the surface
  ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x-14,SURF);ctx.lineTo(x-6,SURF+h);ctx.lineTo(x,SURF+h*.6);ctx.lineTo(x+6,SURF+h*.9);ctx.lineTo(x+14,SURF);ctx.fill();
  ctx.beginPath();ctx.arc(x-6,SURF+h,5,0,7);ctx.arc(x+6,SURF+h*.9,5,0,7);ctx.fill();
}
function fallUp(n,c){ // bubbles and sand grains drifting up and down at once
  ctx.fillStyle=c;for(let i=0;i<n;i++){const up=i%2,x=wrapX(i*53-bgx*.25,VW),y=up?FLOOR-wrapX(t*40+i*61,FLOOR-SURF):SURF+wrapX(t*40+i*61,FLOOR-SURF);ctx.beginPath();ctx.arc(x,y,2+i%3,0,7);ctx.fill()}
}
// 150 Topsy Shoals: an upside-down reef hanging from the surface
function drawTopsy(){fallUp(10,'rgba(255,255,255,.4)');
  const o=wrapX(bgx*.3,70);for(let x=-o,i=0;x<VW+70;x+=70,i++)hangCoral(x+20,50+((i*41)%4)*20,['rgba(255,140,160,.5)','rgba(190,140,255,.5)','rgba(255,200,120,.5)'][i%3]);
}
// 151 Mirror Tide: a mirror line through the middle reflecting a sun above and below
function drawMirrorTide(){
  ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=2;ctx.beginPath();for(let x=0;x<=VW;x+=10)ctx.lineTo(x,310+Math.sin(x*.04+t*2)*3);ctx.stroke();
  const x=wrapX(260-bgx*.1,VW+120)-60;for(const s of[-1,1]){ctx.fillStyle='rgba(255,240,200,.4)';ctx.beginPath();ctx.arc(x,310+s*130,34,0,7);ctx.fill()}
  for(let k=0;k<3;k++){const xx=wrapX(k*130-bgx*.25,VW+100)-50;for(const s of[-1,1]){ctx.fillStyle='rgba(120,140,200,.35)';ctx.beginPath();ctx.moveTo(xx-30,310);ctx.lineTo(xx,310+s*(70+k*20));ctx.lineTo(xx+30,310);ctx.fill()}}
}
// 152 Bubble Vents: rocky chimneys puffing bubble columns
function drawBubbleVents(){
  for(let k=0;k<3;k++){const x=wrapX(k*130+50-bgx*.3,VW+130)-65;ctx.fillStyle='rgba(80,70,80,.5)';ctx.beginPath();ctx.moveTo(x-26,FLOOR);ctx.lineTo(x-10,FLOOR-70);ctx.lineTo(x+10,FLOOR-70);ctx.lineTo(x+26,FLOOR);ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=1.5;for(let i=0;i<6;i++){const y=FLOOR-70-wrapX(t*120+i*60+k*30,FLOOR-SURF-70);ctx.beginPath();ctx.arc(x+Math.sin(t*4+i)*6,y,2+i%3,0,7);ctx.stroke()}}
}
// 153 Upside Reef: an upside-down castle and a fish swimming belly up
function drawUpsideReef(){fallUp(8,'rgba(255,230,250,.4)');
  const x=wrapX(200-bgx*.2,VW+200)-100;ctx.fillStyle='rgba(160,110,200,.45)';ctx.fillRect(x-50,SURF,100,90);
  for(let i=0;i<5;i++)ctx.fillRect(x-50+i*22,SURF+90,12,12);ctx.fillRect(x-70,SURF,24,140);ctx.fillRect(x+46,SURF,24,140);
  ctx.beginPath();ctx.moveTo(x-74,SURF+140);ctx.lineTo(x-58,SURF+170);ctx.lineTo(x-42,SURF+140);ctx.moveTo(x+42,SURF+140);ctx.lineTo(x+58,SURF+170);ctx.lineTo(x+74,SURF+140);ctx.fill();
}
// 154 Sky Floor: clouds on the sea bed and sand overhead
function drawSkyFloor(){
  ctx.fillStyle='rgba(240,220,180,.45)';ctx.beginPath();ctx.moveTo(0,SURF);for(let x=0;x<=VW;x+=20)ctx.lineTo(x,SURF+24+Math.sin((x+bgx*.3)*.03)*8);ctx.lineTo(VW,SURF);ctx.fill();
  for(let k=0;k<4;k++){const x=wrapX(k*110-bgx*.2,VW+110)-55,y=FLOOR-30-(k%2)*40;ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.arc(x,y,22,0,7);ctx.arc(x+24,y-8,26,0,7);ctx.arc(x+50,y,20,0,7);ctx.fill()}
}
// 155 Flip Falls: a waterfall pouring upward
function drawFlipFalls(){
  const x=wrapX(230-bgx*.15,VW+160)-80;const g=ctx.createLinearGradient(x-40,0,x+40,0);g.addColorStop(0,'rgba(220,250,255,0)');g.addColorStop(.5,'rgba(220,250,255,.35)');g.addColorStop(1,'rgba(220,250,255,0)');ctx.fillStyle=g;ctx.fillRect(x-40,SURF,80,FLOOR-SURF);
  ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=2;for(let i=0;i<8;i++){const y=FLOOR-wrapX(t*260+i*70,FLOOR-SURF);ctx.beginPath();ctx.moveTo(x-28+i*8,y);ctx.lineTo(x-28+i*8,y-20);ctx.stroke()}
  ctx.fillStyle='rgba(255,255,255,.4)';for(let i=0;i<6;i++){ctx.beginPath();ctx.arc(x-30+i*12,SURF+10+Math.sin(t*5+i)*4,8,0,7);ctx.fill()}
}
// 156 Looking-Glass Lagoon: tall mirrors on the sand reflecting coloured light
function drawLookingGlass(){
  for(let k=0;k<3;k++){const x=wrapX(k*130+30-bgx*.3,VW+130)-65;ctx.fillStyle='rgba(210,190,140,.55)';ctx.beginPath();ctx.ellipse(x,FLOOR-110,34,90,0,0,7);ctx.fill();
    const g=ctx.createLinearGradient(x-28,0,x+28,0);g.addColorStop(0,'rgba(200,220,255,.6)');g.addColorStop(.5,'rgba(255,255,255,.8)');g.addColorStop(1,'rgba(200,200,255,.6)');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,FLOOR-110,27,82,0,0,7);ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,'+(.4+.4*Math.sin(t*2+k))+')';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-12,FLOOR-160);ctx.lineTo(x+4,FLOOR-180);ctx.stroke()}
}
// 157 Spin Cycle: whirling rings of bubbles turning end over end
function drawSpinCycle(){
  for(let k=0;k<2;k++){const cx=wrapX(k*190+90-bgx*.2,VW+190)-95,cy=230+k*170;ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=1.5;
    for(let i=0;i<14;i++){const a=i*.449+t*(k?2:-2);ctx.beginPath();ctx.arc(cx+Math.cos(a)*70,cy+Math.sin(a)*70*Math.cos(t+k),3+i%3,0,7);ctx.stroke()}}
}
// 158 Gravity Wells: dark round wells pulling sparkles in, glowing purple
function drawGravityWells(){abyssSnow();
  for(let k=0;k<2;k++){const cx=wrapX(k*200+100-bgx*.15,VW+200)-100,cy=200+k*200;const g=ctx.createRadialGradient(cx,cy,4,cx,cy,90);g.addColorStop(0,'rgba(0,0,0,.6)');g.addColorStop(.4,'rgba(140,80,220,.25)');g.addColorStop(1,'rgba(140,80,220,0)');ctx.fillStyle=g;ctx.fillRect(cx-90,cy-90,180,180);
    ctx.fillStyle='rgba(220,190,255,.8)';for(let i=0;i<8;i++){const q=wrapX(t*.6+i/8,1),a=i*.785+t;ctx.beginPath();ctx.arc(cx+Math.cos(a)*(1-q)*90,cy+Math.sin(a)*(1-q)*90,2,0,7);ctx.fill()}}
}
// 159 Serpent's Coil: a sea serpent's body looping in and out of the water
function drawSerpentCoil(){
  ctx.strokeStyle='rgba(40,110,80,.55)';ctx.lineWidth=36;ctx.lineCap='round';ctx.beginPath();
  for(let x=-40;x<=VW+40;x+=10)ctx.lineTo(x,330+Math.sin((x+bgx*.2)*.025+t*.8)*150);ctx.stroke();
  ctx.strokeStyle='rgba(120,210,160,.35)';ctx.lineWidth=8;ctx.stroke();
  const hx=VW-40,hy=330+Math.sin((hx+bgx*.2)*.025+t*.8)*150;ctx.fillStyle='rgba(40,110,80,.8)';ctx.beginPath();ctx.ellipse(hx,hy,34,22,0,0,7);ctx.fill();
  ctx.fillStyle='#ffe14d';ctx.beginPath();ctx.arc(hx-14,hy-8,5,0,7);ctx.fill();ctx.fillStyle='rgba(255,90,60,.8)';ctx.beginPath();ctx.moveTo(hx-30,hy+4);ctx.lineTo(hx-50,hy-4+Math.sin(t*10)*4);ctx.lineTo(hx-50,hy+10);ctx.fill();
}
