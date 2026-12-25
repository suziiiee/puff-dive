// Background scenery for levels 90 to 99: the Storm Voyage. Every storm level has rain and a rough surface.
const stDrops=Array.from({length:40},()=>({x:rnd()*VW,y:rnd()*FLOOR,l:8+rnd()*10}));
function stormSky(k){ // k = how wild the weather is, 0 to 1
  ctx.strokeStyle='rgba(210,225,240,.28)';ctx.lineWidth=1;ctx.beginPath();
  for(const d of stDrops){const x=wrapX(d.x-bgx*.3-t*60*k,VW),y=wrapX(d.y+t*(260+200*k),FLOOR);ctx.moveTo(x,y);ctx.lineTo(x-4*k-2,y+d.l)}ctx.stroke();
  ctx.fillStyle='rgba(20,30,40,.35)';ctx.beginPath();ctx.moveTo(0,0);for(let x=0;x<=VW;x+=10)ctx.lineTo(x,SURF+8+Math.sin(x*.03+t*2*k+bgx*.01)*8*k);ctx.lineTo(VW,0);ctx.fill();
}
const boltA=(per,off)=>{const p=(t+off)%per;return p<.18?1-p/.18:0};
function bolt(x,a,len){if(a<=0)return;ctx.fillStyle='rgba(255,255,230,'+a*.12+')';ctx.fillRect(0,0,VW,VH);
  ctx.strokeStyle='rgba(255,240,150,'+a+')';ctx.lineWidth=3;ctx.beginPath();let y=0;ctx.moveTo(x,y);for(let i=0;i<len;i++){x+=(i%2?-1:1)*(10+i*4);y+=50;ctx.lineTo(x,y)}ctx.stroke()}
// 90 Stormy Harbor: wooden pier posts and the hulls of moored boats rocking above
function drawHarbor(){stormSky(.4);
  const o=wrapX(bgx*.3,70);ctx.fillStyle='rgba(60,45,35,.6)';for(let x=-o;x<VW+70;x+=70)ctx.fillRect(x,SURF,9,200);ctx.fillRect(0,SURF+24,VW,5);
  for(let k=0;k<2;k++){const x=wrapX(k*200+80-bgx*.15,VW+200)-100;ctx.save();ctx.translate(x,SURF+2);ctx.rotate(Math.sin(t*1.5+k)*.1);
    ctx.fillStyle=k?'rgba(190,80,60,.8)':'rgba(230,230,220,.8)';ctx.beginPath();ctx.moveTo(-50,-4);ctx.lineTo(50,-4);ctx.quadraticCurveTo(40,22,0,24);ctx.quadraticCurveTo(-40,22,-50,-4);ctx.fill();ctx.restore();
    ctx.strokeStyle='rgba(90,90,90,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x+20,SURF+20);ctx.quadraticCurveTo(x+40,300,x+30,FLOOR);ctx.stroke()}
}
// 91 Rolling Waves: big waves curling along the surface
function drawRollers(){stormSky(.5);
  for(let k=0;k<3;k++){const x=wrapX(k*150-bgx*.4-t*30,VW+150)-75,y=SURF+20;ctx.fillStyle='rgba(200,235,250,.35)';ctx.beginPath();ctx.moveTo(x-80,y+30);
    ctx.quadraticCurveTo(x-20,y-30,x+30,y-10);ctx.quadraticCurveTo(x+50,y,x+36,y+14);ctx.quadraticCurveTo(x+20,y+4,x+10,y+30);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(x+10+i*7,y-8+Math.sin(t*4+i)*3,3,0,7);ctx.fill()}}
}
// 92 Rain Reef: raindrop rings on the surface and sea fans waving on the bed
function drawRainReef(){stormSky(.55);
  ctx.strokeStyle='rgba(230,240,255,.5)';ctx.lineWidth=1.5;for(let k=0;k<6;k++){const q=wrapX(t*.9+k/6,1),x=wrapX(k*67-bgx*.3,VW);ctx.beginPath();ctx.ellipse(x,SURF+6,4+q*26,1+q*5,0,0,7);ctx.stroke()}
  for(let k=0;k<4;k++){const x=wrapX(k*100+30-bgx*.6,VW+100)-50,s=Math.sin(t+k)*.15;ctx.save();ctx.translate(x,FLOOR);ctx.rotate(s);ctx.strokeStyle='rgba(200,110,150,.6)';ctx.lineWidth=2;
    for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(i*8,-40,i*14,-80+Math.abs(i)*8);ctx.stroke()}ctx.restore()}
}
// 93 Thunder Shoals: sandbars on the bed and lightning striking often
function drawThunderShoals(){stormSky(.6);
  ctx.fillStyle='rgba(140,130,110,.45)';for(let k=0;k<3;k++){const x=wrapX(k*160-bgx*.5,VW+160)-80;ctx.beginPath();ctx.ellipse(x,FLOOR,90,26,0,3.14,6.29);ctx.fill()}
  bolt(wrapX(90+Math.floor(t/2.3)*131,VW),boltA(2.3,0),7);
}
// 94 Foggy Straits: fog banks drifting by and a buoy ringing on the surface
function drawFog(){stormSky(.6);
  for(let k=0;k<5;k++){const y=90+k*100,x=wrapX(k*90-bgx*.1-t*12,VW+260)-130;const g=ctx.createRadialGradient(x,y,10,x,y,150);g.addColorStop(0,'rgba(230,235,240,.35)');g.addColorStop(1,'rgba(230,235,240,0)');ctx.fillStyle=g;ctx.fillRect(x-150,y-60,300,120)}
  const bx=wrapX(250-bgx*.2,VW+100)-50,by=SURF+6+Math.sin(t*2)*3;ctx.fillStyle='rgba(220,70,60,.85)';ctx.beginPath();ctx.moveTo(bx-14,by);ctx.lineTo(bx+14,by);ctx.lineTo(bx+6,by-24);ctx.lineTo(bx-6,by-24);ctx.fill();
  ctx.fillStyle='rgba(255,240,150,'+(.5+.5*Math.sin(t*3))+')';ctx.beginPath();ctx.arc(bx,by-26,4,0,7);ctx.fill();ctx.strokeStyle='rgba(80,80,80,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(bx,by+4);ctx.lineTo(bx+6,FLOOR);ctx.stroke();
}
// 95 Waterspout Bay: a twisting waterspout reaching down from the surface
function drawSpout(){stormSky(.7);
  const cx=wrapX(220-bgx*.15,VW+200)-100;ctx.strokeStyle='rgba(210,235,250,.35)';ctx.lineWidth=3;
  for(let y=SURF;y<FLOOR-40;y+=14){const w=60-(y-SURF)*.08,x=cx+Math.sin(y*.02+t*2)*14;ctx.beginPath();ctx.ellipse(x,y,w,6,0,t*4+y,t*4+y+4);ctx.stroke()}
  ctx.fillStyle='rgba(255,255,255,.4)';for(const m of motes.slice(0,12)){const a=t*3+m.x,r=20+m.r*20;ctx.beginPath();ctx.arc(cx+Math.cos(a)*r,wrapX(m.y-t*80,FLOOR-SURF)+SURF,1.8,0,7);ctx.fill()}
}
// 96 Ghost Lights: glowing wisps drifting through the dark water
const wisps=Array.from({length:6},(_,i)=>({x:rnd()*VW,y:100+rnd()*400,ph:rnd()*6}));
function drawWisps(){stormSky(.7);
  for(const w of wisps){const x=wrapX(w.x-bgx*.2+Math.sin(t*.7+w.ph)*30,VW+40)-20,y=w.y+Math.sin(t*1.1+w.ph)*20,a=.5+.4*Math.sin(t*2+w.ph);
    const g=ctx.createRadialGradient(x,y,0,x,y,26);g.addColorStop(0,'rgba(170,255,210,'+a+')');g.addColorStop(1,'rgba(170,255,210,0)');ctx.fillStyle=g;ctx.fillRect(x-26,y-26,52,52);
    ctx.fillStyle='rgba(230,255,240,'+a+')';ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fill()}
}
// 97 Giant Waves: a big ship tossing on huge swells above
function drawGiantWaves(){stormSky(.8);
  const x=wrapX(180-bgx*.08,VW+260)-130,y=SURF+10+Math.sin(t*1.2)*10;ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t*1.2)*.12);
  ctx.fillStyle='rgba(40,30,30,.7)';ctx.beginPath();ctx.moveTo(-110,-10);ctx.lineTo(110,-10);ctx.quadraticCurveTo(90,30,0,34);ctx.quadraticCurveTo(-90,30,-110,-10);ctx.fill();
  ctx.fillStyle='rgba(170,40,40,.6)';ctx.fillRect(-100,4,200,6);ctx.restore();
  ctx.fillStyle='rgba(180,210,230,.25)';ctx.beginPath();ctx.moveTo(0,SURF);for(let x2=0;x2<=VW;x2+=10)ctx.lineTo(x2,SURF+30+Math.sin(x2*.02+t*1.6)*22);ctx.lineTo(VW,SURF);ctx.fill();
}
// 98 Eye of the Storm: a calm circle of sky with storm clouds spiralling round it
function drawStormEye(){stormSky(.3);
  const cx=VW/2+Math.sin(t*.2)*30,cy=150;const g=ctx.createRadialGradient(cx,cy,10,cx,cy,110);g.addColorStop(0,'rgba(255,245,200,.45)');g.addColorStop(1,'rgba(255,245,200,0)');ctx.fillStyle=g;ctx.fillRect(cx-110,cy-110,220,220);
  ctx.strokeStyle='rgba(60,70,90,.4)';ctx.lineWidth=10;for(let k=0;k<3;k++){ctx.beginPath();for(let a=0;a<6;a+=.1){const r=70+a*22+k*14;ctx.lineTo(cx+Math.cos(a+t*.3+k*2)*r,cy+Math.sin(a+t*.3+k*2)*r*.6)}ctx.stroke()}
}
// 99 Storm Gate: two rock pillars joined by an arch, with lightning crashing behind
function drawStormGate(){stormSky(1);
  bolt(wrapX(60+Math.floor(t/1.7)*97,VW),boltA(1.7,.4),8);
  const x=wrapX(200-bgx*.2,VW+300)-150;ctx.fillStyle='rgba(30,28,40,.75)';ctx.fillRect(x-90,SURF+60,40,FLOOR-SURF-60);ctx.fillRect(x+50,SURF+60,40,FLOOR-SURF-60);
  ctx.beginPath();ctx.arc(x,SURF+80,90,3.14,0);ctx.arc(x,SURF+80,50,0,3.14,true);ctx.fill();
}
