// The legend chapters (levels 130 to 169): four new hazards and four bosses. Each LV field is optional.
// Levels 170 to 199 add three more hazards in js/depths.js, and three more bosses here.
//  - ink (share of gaps): an octopus has inked the gap. The cloud hides it, then clears as you get close.
//  - volt (share of columns): sparks fill one side of the gap and swap sides every VOLT_T seconds.
//    A yellow crackle shows which side lights up next. Touching live sparks is a crash.
//  - whirl (share of open water): a whirlpool between columns pulls the fish towards its middle.
//  - vent (share of open water): a vent blasts bubbles every few seconds and pushes the fish away from it.
//  - flip (1 or 2 zones a level): swim through a purple flip gate and gravity turns over. You fall up
//    and a tap pushes you down. The next gate turns it back.
//  - boss ('kraken', 'eel', 'serpent', 'all', 'crab', 'whale' or 'abyss'): attacks 3 or 4 times a level. A red lane follows the fish,
//    locks, then the boss strikes along it. Getting hit costs a life, like a crash.
const VOLT_T=1.6;
let grav=1,curG=1,flipS=1,gateMap={},boss=null,bossPlan=[],bossN=0;

// called from planItems: where this level's flip gates go (spawn number -> gravity after that gate)
function planLegend(){
  gateMap={};const L=lv(),s=planStart;
  if(curG<0)gateMap[s+1]=1;
  if(!L.flip)return;
  let a=s+2+(rnd()*2|0);
  for(let z=0;z<L.flip;z++){const len=(L.flip>1?2:3)+(rnd()*2|0);gateMap[a]=-1;gateMap[a+len]=1;a+=len+2} // 1 zone of 3-4 gaps or 2 of 2-3
}
// called from addObs once the obstacle exists
function legendObs(o,busy){
  const L=lv(),cx=SP-OW;
  o.gin=curG;let want=gateMap[spawnN]??curG;if(!L.flip)want=1;
  if(want!==curG){o.gate=1;o.mv=null;curG=want}
  o.gout=curG;
  if(spawnN>1&&L.ink&&rnd()<L.ink)o.ink={ph:rnd()*6};
  if(!busy&&!o.gate&&spawnN>2&&L.volt&&rnd()<L.volt){o.volt={ph:rnd()*VOLT_T*2};o.mv=null}
  if(!o.cur&&spawnN>1&&L.whirl&&rnd()<L.whirl)o.whirl={y:SURF+110+rnd()*(FLOOR-SURF-220),d:rnd()<.5?-1:1};
  else if(!o.cur&&spawnN>1&&L.vent&&rnd()<L.vent)o.vent={ph:rnd()*2.2,s:o.gout};
  depthsObs(o,busy);
}
function legendReset(){grav=curG=1;boss=null;bossPlan=[]}

// ---- electric gaps ----
function voltNow(o){const c=(t+o.volt.ph)/VOLT_T,k=Math.floor(c);return {s:k%2?1:-1,c:c-k,live:c-k>=.25}}
function voltRect(o,s){const h=o.g*.42;return s<0?[o.cy-o.g/2,h]:[o.cy+o.g/2-h,h]}

// ---- open-water pulls: whirlpools and vents ----
const owX=o=>o.x+OW+(SP-OW)/2; // middle of the open water after obstacle o
const ventC=o=>((t+o.vent.ph)%2.2+2.2)%2.2; // 0-.7 calm, .7-1.2 rumble, 1.2-1.9 blast
const ventOn=o=>{const c=ventC(o);return c>1.2&&c<1.9};
function legendAcc(){
  let a=0;
  for(const o of obs){
    const dx=Math.abs(FX-owX(o));
    if(o.whirl&&dx<75)a+=Math.max(-1300,Math.min(700,(o.whirl.y-fish.y)*11))*(1-dx/95);
    if(o.vent&&dx<24+R&&ventOn(o))a-=o.vent.s*1800;
  }
  return a;
}

// per obstacle, each frame while playing: tips, flip gates and electric sparks
function legendHits(o){
  if(mode!=='play')return;
  const near=o.x<VW-30;
  if(o.ink&&near)tip('ink','Octopus ink!','It clears as you get close');
  if(o.whirl&&owX(o)<VW)tip('whirl','Whirlpool!','It pulls you to its middle');
  if(o.vent&&owX(o)<VW)tip('vent','Bubble vent!','Its blast pushes you away');
  if(o.gate&&near)tip('flip','Flip gate!','Gravity turns over: tap to swim down');
  depthsHits(o);
  if(o.volt){
    if(near)tip('volt','Electric gap!','Swim through the side without sparks');
    const v=voltNow(o);
    if(v.live&&ride<=0){const [y,h]=voltRect(o,v.s);if(hitRect(FX,fish.y,hitR(),o.x+4,y,OW-8,h)){if(shield>0)popShield();else if(inv<=0){sparks(FX,fish.y);die('zap')}}}
  }
}
// gravity comes from the first obstacle the fish hasn't reached the middle of
function updGrav(dt){
  if(mode==='play'){
    const o=obs.find(o=>o.x+OW/2>FX),g=o?o.gin:curG;
    if(g!==grav){grav=g;sound('flip');popText(FX,fish.y-40,g<0?'Upside down!':'Right way up!')}
  }
  flipS+=(grav-flipS)*Math.min(1,dt*10);
}
function sparks(x,y){sound('zap');shake=Math.max(shake,.3);for(let i=0;i<14;i++)parts.push({k:'s',x,y,vx:Math.cos(i*.449)*(100+rnd()*90),vy:Math.sin(i*.449)*(100+rnd()*90),life:.45,c:'255,240,120'})}

// ---- bosses ----
function planBoss(from){
  bossPlan=[];if(!lv().boss)return;
  let g=from+1+(rnd()*2|0);for(let i=rnd()<.5?3:4;i>0;i--){bossPlan.push(g);g+=2}
}
const BOSS_NAMES={kraken:['The Kraken!','Swim out of the red lane'],eel:['The Eel King!','Get out of the red lane before it zaps'],serpent:['The Sea Serpent!','Dodge out of the red lane'],all:['The Leviathan!','Kraken, eel and serpent: dodge them all'],
  crab:['The Iron Crab!','Its claw sweeps the red lane'],whale:['The Star Whale!','Get out of the red lane'],abyss:['The Abyss King!','Every boss at once: dodge them all']};
const BOSS_KINDS={all:['kraken','eel','serpent'],abyss:['crab','eel','whale','kraken','serpent']};
const fromLeft=k=>k==='serpent'||k==='whale';
function startBoss(){
  const L=lv(),ks=BOSS_KINDS[L.boss]||[L.boss];
  boss={k:ks[bossN++%ks.length],ph:'warn',t:0,y:fish.y};sound('growl');
  const n=BOSS_NAMES[L.boss];if(!tips['boss'+L.boss]&&!banner){tips['boss'+L.boss]=1;banner={a:n[0],b:n[1],life:2.4,tip:1}}
}
// warn: the lane follows the fish for 1 s, then stays put for .45 s. hit: the strike sweeps along it.
function updBoss(dt){
  const b=boss;if(!b)return;b.t+=dt;
  if(b.ph==='warn'){
    if(b.t<1)b.y+=(fish.y-b.y)*Math.min(1,dt*6);
    if(b.t>1.45){b.ph='hit';b.t=0;sound(b.k==='eel'?'zap':'chomp');shake=Math.max(shake,.2)}
    return;
  }
  if(b.ph==='hit'){
    if(mode==='play'&&ride<=0&&Math.abs(fish.y-b.y)<26+hitR()&&bossReach(b)){
      if(shield>0){popShield();b.ph='done';b.t=0;popText(FX,fish.y-60,'Blocked!')}
      else if(inv<=0){b.ph='done';b.t=0;if(b.k==='eel')sparks(FX,fish.y);else bubbles(FX,fish.y,10);die('boss')}
    }
    if(b.t>.5){b.ph='done';b.t=0}
    return;
  }
  if(b.t>.35)boss=null;
}
// has the strike reached the fish yet? the kraken's tentacle and the crab's claw sweep in from the right,
// the serpent and the whale from the left, the eel's bolt is instant
function bossReach(b){const f=Math.min(1,b.t/.22);return b.k==='eel'||(fromLeft(b.k)?-40+f*(VW+80)>FX-hitR():VW+40-f*(VW+80)<FX+hitR())}
function bossTick(){ // from update while playing
  if(!boss&&bossPlan.length&&lvlGaps>=bossPlan[0]){bossPlan.shift();startBoss()}
}

// ---- drawing ----
function drawOpenWater(o){ // whirlpools and vents, behind the obstacles
  if(o.whirl){
    const cx=owX(o),cy=o.whirl.y,d=o.whirl.d;
    const g=ctx.createRadialGradient(cx,cy,4,cx,cy,80);g.addColorStop(0,'rgba(10,30,60,.45)');g.addColorStop(1,'rgba(10,30,60,0)');ctx.fillStyle=g;ctx.fillRect(cx-80,cy-80,160,160);
    ctx.strokeStyle='rgba(190,245,255,.75)';ctx.lineWidth=3;ctx.lineCap='round';
    for(let k=0;k<3;k++){ctx.beginPath();for(let a=0;a<5.5;a+=.2){const r=8+a*12,q=d*(a+t*4)+k*2.094;ctx.lineTo(cx+Math.cos(q)*r,cy+Math.sin(q)*r*.75)}ctx.stroke()}
    ctx.fillStyle='rgba(220,250,255,.8)';for(let i=0;i<6;i++){const q=d*t*3+i*1.05,r=20+((t*30+i*13)%50);ctx.beginPath();ctx.arc(cx+Math.cos(q)*r,cy+Math.sin(q)*r*.75,2,0,7);ctx.fill()}
  }
  if(o.vent){
    const cx=owX(o),s=o.vent.s,base=s>0?FLOOR:SURF,c=ventC(o),on=ventOn(o),rum=c>.7&&c<1.2;
    ctx.fillStyle='#3a3440';ctx.beginPath();ctx.moveTo(cx-24,base);ctx.lineTo(cx-12,base-s*18);ctx.lineTo(cx+12,base-s*18);ctx.lineTo(cx+24,base);ctx.fill();
    ctx.fillStyle=rum&&Math.floor(t*12)%2?'#ffb04a':'#6a5a60';ctx.fillRect(cx-10,base-s*20-2,20,4);
    if(on){const g=ctx.createLinearGradient(0,base,0,base-s*(FLOOR-SURF));g.addColorStop(0,'rgba(220,250,255,.55)');g.addColorStop(1,'rgba(220,250,255,.08)');ctx.fillStyle=g;ctx.fillRect(cx-22,Math.min(base,base-s*(FLOOR-SURF)),44,FLOOR-SURF)}
    ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=1.5;
    for(let i=0;i<(on?12:rum?4:1);i++){const y=base-s*(((t*(on?420:90))+i*47)%(on?FLOOR-SURF:120));ctx.beginPath();ctx.arc(cx+Math.sin(t*6+i*2)*(on?14:6),y,2+i%3,0,7);ctx.stroke()}
  }
}
function drawGate(o){ // purple flip gate: swirling trim on both columns and arrows in the gap
  if(!o.gate)return;
  const x=o.x+OW/2,a=.6+.4*Math.sin(t*6),dn=o.gout<0;
  ctx.strokeStyle='rgba(200,120,255,'+a+')';ctx.lineWidth=4;
  for(const s of[-1,1]){const ey=o.cy+s*o.g/2;ctx.beginPath();ctx.roundRect(o.x-2,s<0?-20:ey,OW+4,s<0?ey+20:FLOOR-ey+10,s<0?[0,0,26,26]:[24,24,0,0]);ctx.stroke()}
  const g=ctx.createRadialGradient(x,o.cy,4,x,o.cy,o.g*.6);g.addColorStop(0,'rgba(200,120,255,.35)');g.addColorStop(1,'rgba(200,120,255,0)');ctx.fillStyle=g;ctx.fillRect(x-o.g*.6,o.cy-o.g*.6,o.g*1.2,o.g*1.2);
  ctx.fillStyle='rgba(255,230,255,.9)';
  for(const s of[-1,1]){const y=o.cy+s*o.g*.28,d=dn?-1:1;ctx.beginPath();ctx.moveTo(x-8,y+d*5);ctx.lineTo(x,y-d*5);ctx.lineTo(x+8,y+d*5);ctx.fill()}
  ctx.save();ctx.translate(x,o.cy);ctx.rotate(t*3);ctx.strokeStyle='rgba(255,230,255,.8)';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(0,0,11,0,4.5);ctx.stroke();ctx.restore();
}
function drawVolt(o){
  if(!o.volt)return;
  const v=voltNow(o);
  for(const s of[-1,1]){ // emitters on the kelp tip and the coral top
    const ey=o.cy+s*o.g/2,hot=v.s===s;
    ctx.fillStyle='#4a4a58';ctx.fillRect(o.x+6,ey-(s<0?6:0),OW-12,6);
    ctx.fillStyle=hot?(v.live?'#fff27a':Math.floor(t*14)%2?'#ffd23f':'#7a6a20'):'#5a5a40';
    for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(o.x+12+i*13,ey,3.2,0,7);ctx.fill()}
  }
  const [y,h]=voltRect(o,v.s);
  if(v.live){
    const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(v.s<0?0:1,'rgba(255,240,120,.5)');g.addColorStop(v.s<0?1:0,'rgba(255,240,120,.08)');ctx.fillStyle=g;ctx.fillRect(o.x+2,y,OW-4,h);
    ctx.strokeStyle='rgba(255,255,210,.95)';ctx.lineWidth=2;
    for(let i=0;i<4;i++){const x0=o.x+12+i*13;ctx.beginPath();ctx.moveTo(x0,v.s<0?y:y+h);for(let k=1;k<=5;k++)ctx.lineTo(x0+(rnd()-.5)*12,v.s<0?y+h*k/5:y+h-h*k/5);ctx.stroke()}
  }else{ // warning crackle near the emitters
    ctx.strokeStyle='rgba(255,230,90,'+(.4+.5*Math.sin(t*40))+')';ctx.lineWidth=1.5;
    for(let i=0;i<3;i++){const x0=o.x+14+i*18,yy=v.s<0?y:y+h;ctx.beginPath();ctx.moveTo(x0,yy);ctx.lineTo(x0+(rnd()-.5)*10,yy-v.s*10);ctx.stroke()}
  }
}
function drawInkCloud(o){ // over the gap, fading as the fish gets close
  if(!o.ink)return;
  const a=Math.max(0,Math.min(1,(o.x-FX-60)/200))*.92;if(a<.02)return;
  const x=o.x+OW/2,y=o.cy;ctx.fillStyle='rgba(22,12,34,'+a+')';
  for(let i=0;i<7;i++){const q=i*.9+o.ink.ph;ctx.beginPath();ctx.arc(x+Math.cos(q)*30+Math.sin(t+i)*3,y+Math.sin(q*1.3)*55,34+(i%3)*8,0,7);ctx.fill()}
  ctx.fillStyle='rgba(120,70,160,'+a*.5+')';for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(x-20+i*14,y-30+Math.sin(t*2+i)*30,4,0,7);ctx.fill()}
}
function drawFlipTint(){ // purple edges while gravity is upside down
  const k=(1-flipS)/2;if(k<.02)return;
  const g=ctx.createLinearGradient(0,0,0,VH);g.addColorStop(0,'rgba(190,110,255,'+.3*k+')');g.addColorStop(.25,'rgba(190,110,255,0)');g.addColorStop(.75,'rgba(190,110,255,0)');g.addColorStop(1,'rgba(190,110,255,'+.3*k+')');
  ctx.fillStyle=g;ctx.fillRect(0,0,VW,VH);
}
function tentacle(x0,x1,y,w,c){ // a kraken arm from x0 (base) to x1 (tip) along y
  ctx.strokeStyle=c;ctx.lineCap='round';
  for(let i=0;i<12;i++){const f=i/12,f2=(i+1)/12;ctx.lineWidth=w*(1-f*.8);ctx.beginPath();ctx.moveTo(mix(x0,x1,f),y+Math.sin(f*9+t*8)*8*f);ctx.lineTo(mix(x0,x1,f2),y+Math.sin(f2*9+t*8)*8*f2);ctx.stroke()}
  ctx.fillStyle='rgba(255,210,230,.85)';for(let i=1;i<9;i++){const f=i/10;ctx.beginPath();ctx.arc(mix(x0,x1,f),y+Math.sin(f*9+t*8)*8*f+w*(1-f*.8)*.3,w*(1-f*.8)*.18,0,7);ctx.fill()}
}
function drawBoss(){
  const b=boss;if(!b)return;const y=b.y;
  if(b.ph==='warn'){
    const a=.55+.45*Math.sin(t*16),lock=b.t>1;
    ctx.fillStyle='rgba(255,60,60,'+(lock?.22+.12*a:.1)+')';ctx.fillRect(0,y-26,VW,52);
    ctx.strokeStyle='rgba(255,90,90,'+(lock?.8:.35)+')';ctx.lineWidth=2;ctx.setLineDash([10,8]);ctx.beginPath();ctx.moveTo(0,y-26);ctx.lineTo(VW,y-26);ctx.moveTo(0,y+26);ctx.lineTo(VW,y+26);ctx.stroke();ctx.setLineDash([]);
    const mx=fromLeft(b.k)?26:VW-26;ctx.fillStyle='rgba(255,60,60,'+a+')';ctx.beginPath();ctx.arc(mx,y-44,15,0,7);ctx.fill();
    ctx.font='24px "Lilita One",sans-serif';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText('!',mx,y-35);
    return;
  }
  const f=b.ph==='hit'?Math.min(1,b.t/.22):1-Math.min(1,b.t/.35);
  if(b.k==='crab')bossCrab(y,f);
  else if(b.k==='whale')bossWhale(y,f);
  else if(b.k==='kraken'){tentacle(VW+60,VW+40-f*(VW+80),y,30,'#8a3a8a');tentacle(VW+60,VW+40-f*(VW+80),y,18,'#b05ab0')}
  else if(b.k==='eel'){
    const a=b.ph==='hit'?1:f;ctx.fillStyle='rgba(255,250,180,'+.35*a+')';ctx.fillRect(0,y-26,VW,52);
    ctx.strokeStyle='rgba(255,255,220,'+a+')';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(VW,y);for(let x=VW;x>0;x-=24)ctx.lineTo(x,y+(rnd()-.5)*36);ctx.stroke();
    ctx.strokeStyle='rgba(255,230,90,'+a+')';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(VW,y);for(let x=VW;x>0;x-=18)ctx.lineTo(x,y+(rnd()-.5)*44);ctx.stroke();
    ctx.fillStyle='#2f5a3a';ctx.beginPath();ctx.ellipse(VW+6,y,34,20,0,0,7);ctx.fill();ctx.fillStyle='#ffe14d';ctx.beginPath();ctx.arc(VW-14,y-7,4,0,7);ctx.fill();
  }else{
    const hx=-40+f*(VW+80);ctx.lineCap='round';
    ctx.strokeStyle='#2f7a5a';ctx.lineWidth=34;ctx.beginPath();for(let x=-80;x<=hx;x+=12)ctx.lineTo(x,y+Math.sin(x*.05-t*10)*12*(hx-x)/(hx+80));ctx.stroke();
    ctx.strokeStyle='#7ad0a0';ctx.lineWidth=8;ctx.stroke();
    ctx.fillStyle='#2f7a5a';ctx.beginPath();ctx.ellipse(hx,y,30,20,0,0,7);ctx.fill();
    ctx.fillStyle='#ff5a3a';ctx.beginPath();ctx.moveTo(hx+20,y-6);ctx.lineTo(hx+44,y-16);ctx.lineTo(hx+44,y+16);ctx.lineTo(hx+20,y+6);ctx.fill();
    ctx.fillStyle='#ffe14d';ctx.beginPath();ctx.arc(hx+10,y-9,4,0,7);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(hx+11,y-9,2,0,7);ctx.fill();
  }
}
