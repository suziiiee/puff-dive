// The deep chapters (levels 170 to 199): three more hazards. Each LV field is optional.
//  - crush (share of columns): iron plates take turns slamming into the gap, top then bottom, each
//    filling 42% of it. Red lights blink on the side about to slam; stay on the other side.
//    (You can't speed up or slow down, so a crusher never shuts the whole gap: it must be dodgeable.)
//  - spin (share of open water): a star on an arm spins round a pivot in the open water. The pivot
//    sits above or below the gap's line, so you can swing wide of it or time it.
//  - lamp (0-1): the lights go out. You only see near the fish, but the gap edges glow.
// Their bosses (crab, whale, abyss) are in legend.js with the others.
const CR_T=2.4,SPIN_A=44;

// called from legendObs once the obstacle exists
function depthsObs(o,busy){
  const L=lv();
  if(!busy&&!o.gate&&!o.volt&&spawnN>2&&L.crush&&rnd()<L.crush){o.crush={ph:rnd()*CR_T};o.mv=null;o.pearl=null}
  if(!o.cur&&!o.whirl&&!o.vent&&spawnN>1&&L.spin&&rnd()<L.spin){
    const s=rnd()<.5?-1:1,y=o.cy+s*(55+rnd()*30);
    o.spin={y:Math.max(SURF+70,Math.min(FLOOR-70,y)),ph:rnd()*6.3,d:rnd()<.5?-1:1};
  }
}

// ---- crushers ----
// cycle (2.4 s): the top plate's half, then the bottom plate's. In each 1.2 s half: rest, lights blink
// from .3, slam .6-.7, hold until 1.0, pull back by 1.2. s: which plate (-1 top, 1 bottom), k: 0 out .. 1 in.
function crushNow(o){
  const c=((t+o.crush.ph)%CR_T+CR_T)%CR_T,s=c<CR_T/2?-1:1,l=c%(CR_T/2);
  return {s,warn:l>.3&&l<.6,k:l<.6?0:l<.7?(l-.6)/.1:l<1?1:l<1.2?1-(l-1)/.2:0};
}
function crushRect(o,s,k){const h=k*o.g*.42;return s<0?[o.cy-o.g/2,h]:[o.cy+o.g/2-h,h]}

// ---- star wheels ----
function spinPos(o){const a=t*2.3*o.spin.d+o.spin.ph;return {px:owX(o),py:o.spin.y,x:owX(o)+Math.cos(a)*SPIN_A,y:o.spin.y+Math.sin(a)*SPIN_A}}

// per obstacle, each frame while playing (from legendHits)
function depthsHits(o){
  const near=o.x<VW-30;
  if(o.crush){
    if(near)tip('crush','Crusher!','Red lights: that side slams. Stay on the other side');
    const c=crushNow(o);
    if(c.k>0&&ride<=0){const [y,h]=crushRect(o,c.s,c.k);if(hitRect(FX,fish.y,hitR(),o.x+4,y,OW-8,h)){if(shield>0)popShield();else if(inv<=0)die('crush')}}
  }
  if(o.spin){
    if(owX(o)<VW)tip('spin','Star wheel!','Swing wide or time it');
    const s=spinPos(o);
    if(ride<=0&&(s.x-FX)**2+(s.y-fish.y)**2<(10+hitR())**2){if(shield>0)popShield();else if(inv<=0)die('spin')}
  }
}

// lights out: how dark it is, crossfaded with the scenery
const lampW=()=>LV.reduce((a,l,i)=>a+(l.lamp?sw[i]*l.lamp:0),0);

// ---- drawing ----
function drawCrusher(o){
  if(!o.crush)return;
  const c=crushNow(o),x=o.x+2,w=OW-4;
  for(const s of[-1,1]){ // s=-1 plate under the kelp, 1 plate on the coral
    const lip=c.s===s?c.k*o.g*.42:0,warn=c.s===s&&c.warn,ey=o.cy+s*o.g/2,h=lip+8,y=s<0?ey-8:ey-lip;
    ctx.fillStyle='#5a6270';ctx.fillRect(x,y,w,h);
    ctx.fillStyle='#3a404a';ctx.fillRect(x,s<0?y+h-6:y,w,6);
    ctx.save();ctx.beginPath();ctx.rect(x,s<0?y+h-6:y,w,6);ctx.clip();ctx.fillStyle='#ffd23f';
    for(let i=-1;i<6;i++){const sx=x+i*14;ctx.beginPath();ctx.moveTo(sx,s<0?y+h:y+6);ctx.lineTo(sx+7,s<0?y+h:y+6);ctx.lineTo(sx+13,s<0?y+h-6:y);ctx.lineTo(sx+6,s<0?y+h-6:y);ctx.fill()}
    ctx.restore();
    ctx.fillStyle=warn&&Math.floor(t*10)%2?'#ff3a3a':'#6a2020';
    for(const lx of[x+10,x+w-10]){ctx.beginPath();ctx.arc(lx,s<0?ey-14:ey+14,4,0,7);ctx.fill()}
    if(warn){ctx.fillStyle='rgba(255,90,90,.9)';ctx.font='20px "Lilita One",sans-serif';ctx.textAlign='center';ctx.fillText('!',o.x+OW/2,ey-s*14+7)}
  }
}
function drawSpinner(o){
  if(!o.spin)return;
  const s=spinPos(o);
  ctx.strokeStyle='rgba(255,230,140,.25)';ctx.lineWidth=2;ctx.setLineDash([4,6]);ctx.beginPath();ctx.arc(s.px,s.py,SPIN_A,0,7);ctx.stroke();ctx.setLineDash([]);
  ctx.strokeStyle='#8a7a5a';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(s.px,s.py);ctx.lineTo(s.x,s.y);ctx.stroke();
  ctx.fillStyle='#5a4a3a';ctx.beginPath();ctx.arc(s.px,s.py,6,0,7);ctx.fill();
  const g=ctx.createRadialGradient(s.x,s.y,2,s.x,s.y,24);g.addColorStop(0,'rgba(255,240,150,.6)');g.addColorStop(1,'rgba(255,240,150,0)');ctx.fillStyle=g;ctx.fillRect(s.x-24,s.y-24,48,48);
  ctx.save();ctx.translate(s.x,s.y);ctx.rotate(t*5*o.spin.d);ctx.fillStyle='#ffd23f';ctx.strokeStyle='#c08a20';ctx.lineWidth=2;ctx.beginPath();
  for(let i=0;i<10;i++){const r=i%2?5:12,a=i*.6283-1.5708;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
}
function drawLamp(){ // darkness around the fish, then glowing edges on every gap so you can still find it
  const k=lampW();if(k<.01)return;
  const d=ctx.createRadialGradient(FX+30,fish.y,55,FX+30,fish.y,200);
  d.addColorStop(0,'rgba(2,3,10,0)');d.addColorStop(1,'rgba(2,3,10,'+.94*k+')');ctx.fillStyle=d;ctx.fillRect(0,0,VW,VH);
  const a=k*(.65+.25*Math.sin(t*3)),c=lv().bc||'#8af0ff';ctx.lineCap='round';
  for(const o of obs){
    const h=o.ge/2;ctx.strokeStyle=c;ctx.globalAlpha=a;ctx.lineWidth=4;
    for(const s of[-1,1]){const y=o.cy+s*h;ctx.beginPath();ctx.moveTo(o.x+6,y);ctx.lineTo(o.x+OW-6,y);ctx.stroke()}
    ctx.globalAlpha=a*.3;ctx.lineWidth=10;for(const s of[-1,1]){const y=o.cy+s*h;ctx.beginPath();ctx.moveTo(o.x+6,y);ctx.lineTo(o.x+OW-6,y);ctx.stroke()}
    ctx.globalAlpha=1;
  }
}

// ---- the new bosses (drawn by drawBoss in legend.js; f goes 0 to 1 as the strike crosses) ----
function bossCrab(y,f){ // a huge iron claw sweeping in from the right
  const x=VW+40-f*(VW+80)+54; // claw tips at the strike front, like the kraken's tentacle
  ctx.strokeStyle='#7a3a2a';ctx.lineWidth=26;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(VW+120,y+10);ctx.lineTo(x+40,y+6);ctx.stroke();
  ctx.fillStyle='#c0503a';ctx.beginPath();ctx.ellipse(x+30,y,34,24,0,0,7);ctx.fill();
  const o=.35+.25*Math.sin(t*20);
  ctx.save();ctx.translate(x,y);
  for(const s of[-1,1]){ctx.save();ctx.rotate(s*o);ctx.fillStyle=s<0?'#e0684a':'#a8402c';ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(-30,s*-26,-54,s*-4);ctx.quadraticCurveTo(-30,s*-6,0,s*10);ctx.fill();ctx.restore()}
  ctx.restore();
  ctx.fillStyle='#ffd23f';for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(x+22+i*12,y-14,3,0,7);ctx.fill()}
}
function bossWhale(y,f){ // a glowing whale made of stars, swimming in from the left
  const hx=-60+f*(VW+120);
  ctx.fillStyle='rgba(120,150,255,.25)';ctx.fillRect(Math.min(hx,0)-200,y-26,Math.max(0,hx+200),52);
  ctx.fillStyle='#2a3a8a';ctx.beginPath();ctx.ellipse(hx-40,y,80,30,0,0,7);ctx.fill();
  ctx.beginPath();ctx.moveTo(hx-110,y);ctx.lineTo(hx-150,y-26+Math.sin(t*8)*6);ctx.lineTo(hx-140,y);ctx.lineTo(hx-150,y+26-Math.sin(t*8)*6);ctx.fill();
  ctx.fillStyle='#c8d8ff';ctx.beginPath();ctx.ellipse(hx-30,y+14,56,12,0,0,3.14);ctx.fill();
  ctx.fillStyle='#fff';for(let i=0;i<8;i++){star4(hx-100+i*18,y-12+Math.sin(i*2.3)*10,3+(i%3))}
  ctx.fillStyle='#ffe14d';ctx.beginPath();ctx.arc(hx+16,y-8,4,0,7);ctx.fill();
}
