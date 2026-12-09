{
const VW=360,VH=640,SURF=30,FLOOR=590,FX=96,OW=64,SP=215,G=1450,FLAP=-390,MAXUP=-800,R=16;
const cv=document.getElementById('cv'),ctx=cv.getContext('2d'),stage=document.getElementById('stage'),wrap=document.getElementById('wrap');
const card=document.getElementById('card'),bsEl=document.getElementById('bs'),muteBtn=document.getElementById('mute');
let scale=1,mode='ready',score=0,best=0,speed=150,t=0,bgx=0,shake=0,deadT=0,newBest=false,muted=false,ac=null,last=0;
// Levels: pass GOAL gaps to clear a level. Level 3 is endless.
const GOAL=10;
const LV=[
  {n:'Sunny Shallows', sp:[150,178],gap:[170,152],bob:0,  amp:0, pal:{top:'#5fd6d8',mid:'#1d9bb8',bot:'#0b5475',ray:.07, dark:0,  sand:'#f2d69a',edge:'#d9b872',rip:'#be9650'}},
  {n:'Kelp Forest',    sp:[180,205],gap:[152,140],bob:.45,amp:22,pal:{top:'#3fb3a8',mid:'#15707f',bot:'#083a4e',ray:.05, dark:.15,sand:'#c9c08a',edge:'#9e9860',rip:'#7f7a48'}},
  {n:'Midnight Trench',sp:[200,222],gap:[144,136],bob:.6, amp:30,pal:{top:'#1d4a78',mid:'#0f2a52',bot:'#060f26',ray:.025,dark:.6, sand:'#3c4862',edge:'#2a3450',rip:'#56617e'}},
  {n:'Haunted Wreck',  sp:[215,230],gap:[138,130],bob:.7, amp:32,bc:'#ff5a4e',pal:{top:'#3a2f3c',mid:'#1f1820',bot:'#0b070b',ray:.02,dark:.62,sand:'#4b4038',edge:'#352c26',rip:'#6a5c50',shade:'#160306',
    k1:'#3c3b2c',k2:'#29281d',k3:'#6e6b48',k4:'#4e4c36',k5:'#8c8866',c1:'#d6cdb8',c2:'#aea692',c3:'#efe8d6',c4:'#9c9480',c5:'#e4dcc8'}},
  {n:'Blossom Lagoon', sp:[222,235],gap:[134,128],bob:.6, amp:30,bc:'#ff8fc8',pal:{top:'#ffe1f0',mid:'#9fe3f0',bot:'#56b8dc',ray:.16,dark:0,  sand:'#ffe3cc',edge:'#f6c6a6',rip:'#e8a5a0',
    k1:'#3fae5a',k2:'#2f8a46',k3:'#a6ec95',k4:'#62c773',k5:'#ccf5b0',c1:'#ff8fb8',c2:'#e66f9c',c3:'#ffc6dc',c4:'#e2648f',c5:'#ffaccb'}}
];
// obstacle colours (k = kelp, c = coral) and darkness tint; levels without their own use these
const OBDEF={shade:'#020816',k1:'#226e42',k2:'#1a5534',k3:'#5cc06c',k4:'#3f9e58',k5:'#7fd88a',c1:'#ff6f61',c2:'#d94f45',c3:'#ffa196',c4:'#e0574b',c5:'#ff8a7d'};
for(const l of LV)l.pal={...OBDEF,...l.pal};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const PC=['top','mid','bot','sand','edge','rip','shade','k1','k2','k3','k4','k5','c1','c2','c3','c4','c5'];
const palOf=l=>{const o={ray:l.pal.ray,dark:l.pal.dark};for(const c of PC)o[c]=hex(l.pal[c]);return o};
let level=1,lvlGaps=0,unlocked=1,startLv=1,banner=null,pal=palOf(LV[0]);
const lv=()=>LV[level-1];
// Fish colours. Collecting more than `over` pearls in one run changes the puffer's colour.
// Add a row to add another colour; keep them in increasing `over` order.
const SKINS=[
  {over:0, name:'Gold',  spark:'255,250,220',body:'#ffd23f',shade:'#f0ad2a',belly:'#fff1b0',fin:'#f4a63a',spike:'#e8952c',spot:'#c27a1c',mouth:'#b5651d'},
  {over:5, name:'Pink',  spark:'255,170,215',body:'#ff8fc8',shade:'#f06aac',belly:'#ffe3f1',fin:'#f77ab6',spike:'#e45c9e',spot:'#c0407e',mouth:'#a83470'},
  {over:10,name:'Purple',spark:'200,160,255',body:'#b07cff',shade:'#9058e8',belly:'#ece0ff',fin:'#a06af5',spike:'#7f45d6',spot:'#5e2fae',mouth:'#4f2596'}
];
let pearls=0;
// Lives: the first crash lets you continue from where you fell; the last one ends the run.
const LIVES=2;let lives=LIVES,inv=0;
const skinIdx=()=>{let i=0;SKINS.forEach((k,j)=>{if(pearls>k.over)i=j});return i};
const skin=()=>SKINS[skinIdx()];
const prog=()=>Math.min(1,lvlGaps/(level<LV.length?GOAL:20));
const mix=(a,b,f)=>a+(b-a)*f;
const rgb=(c,a)=>'rgba('+c.map(Math.round).join(',')+','+(a??1)+')';
const fish={y:300,vy:0,puff:0,rot:0};
let obs=[],parts=[];
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const hills=Array.from({length:10},()=>60+rnd()*90);
const motes=Array.from({length:34},()=>({x:rnd()*VW,y:SURF+rnd()*(FLOOR-SURF),r:.8+rnd()*1.8}));
// Per-level background scenery (crossfaded by sw = scene weights)
let sw=LV.map((_,i)=>i?0:1);
const fans=Array.from({length:5},(_,i)=>({x:i*72+rnd()*40,s:.7+rnd()*.6,c:rnd()<.5?'255,140,150':'255,200,120'}));
const school=Array.from({length:9},(_,i)=>({dx:(i%3)*16+rnd()*6,dy:(i/3|0)*12+rnd()*6}));
const kelpFar=Array.from({length:8},(_,i)=>({x:i*48+rnd()*20,h:330+rnd()*180,ph:rnd()*6}));
const kelpNear=Array.from({length:5},(_,i)=>({x:i*76+rnd()*30,h:250+rnd()*160,ph:rnd()*6}));
const rocks=Array.from({length:4},(_,i)=>({x:i*95+rnd()*40,w:40+rnd()*40,h:18+rnd()*22}));
const jag=n=>Array.from({length:n},()=>rnd());
const wallTopFar=jag(13),wallBotFar=jag(13),wallTopNear=jag(10),wallBotNear=jag(10);
const glow=Array.from({length:26},()=>({x:rnd()*VW,y:SURF+40+rnd()*(FLOOR-SURF-80),r:1+rnd()*2,ph:rnd()*6,c:rnd()<.65?'120,240,255':'255,130,220'}));
const pebbles=Array.from({length:9},()=>({x:rnd()*VW,y:FLOOR+14+rnd()*30,r:3+rnd()*5,c:rnd()<.5?'#e8b878':'#f7a59a'}));

function fit(){
  const w=wrap.clientWidth-32,h=wrap.clientHeight-8;
  let sh=Math.max(200,h),sw=sh*9/16;
  if(sw>w){sw=Math.max(180,w);sh=sw*16/9}
  stage.style.width=sw+'px';stage.style.height=sh+'px';
  const d=window.devicePixelRatio||1;
  cv.width=Math.round(sw*d);cv.height=Math.round(sh*d);scale=cv.width/VW;
}
const ro=new ResizeObserver(fit);ro.observe(wrap);

function gapH(){return mix(lv().gap[0],lv().gap[1],prog())}
function levelSpeed(){return mix(lv().sp[0],lv().sp[1],prog())}
function addObs(x){
  const g=gapH(),m=50,L=lv();
  const base=SURF+m+g/2+rnd()*(FLOOR-SURF-2*m-g);
  const bob=L.bob&&rnd()<L.bob?14+rnd()*(L.amp-14)*(.5+prog()*.5):0;
  obs.push({x,g,base,cy:base,bob,ph:rnd()*6.3,passed:false,pearl:rnd()<.4?{off:(rnd()-.5)*g*.5,got:false}:null});
}
function reset(lvNum){
  level=lvNum||1;lvlGaps=0;banner=null;
  seed=(Date.now()%100000)+11;obs=[];parts=[];score=0;speed=levelSpeed();fish.y=300;fish.vy=0;fish.rot=0;fish.puff=0;newBest=false;pearls=0;lives=LIVES;inv=0;
  addObs(250);addObs(250+SP);addObs(250+SP*2);
}

function sound(type){
  if(muted)return;
  try{
    ac=ac||new (window.AudioContext||window.webkitAudioContext)();
    const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime;
    o.connect(g);g.connect(ac.destination);
    if(type==='flap'){o.type='sine';o.frequency.setValueAtTime(380,n);o.frequency.exponentialRampToValueAtTime(760,n+.09);g.gain.setValueAtTime(.07,n)}
    else if(type==='pearl'){o.type='triangle';o.frequency.setValueAtTime(880,n);o.frequency.setValueAtTime(1320,n+.07);g.gain.setValueAtTime(.08,n)}
    else if(type==='level'){o.type='triangle';[523,659,784,1047].forEach((f,i)=>o.frequency.setValueAtTime(f,n+i*.09));g.gain.setValueAtTime(.08,n);g.gain.setValueAtTime(.08,n+.3)}
    else if(type==='point'){o.type='sine';o.frequency.setValueAtTime(660,n);g.gain.setValueAtTime(.04,n)}
    else{o.type='square';o.frequency.setValueAtTime(170,n);o.frequency.exponentialRampToValueAtTime(50,n+.3);g.gain.setValueAtTime(.06,n)}
    const end=type==='hit'?.35:type==='level'?.5:.16;
    g.gain.exponentialRampToValueAtTime(.0001,n+end);o.start(n);o.stop(n+end+.05);
  }catch(e){}
}

function bubbles(x,y,n){for(let i=0;i<n;i++)parts.push({k:'b',x:x+(rnd()-.5)*10,y:y+(rnd()-.5)*10,vx:-30-rnd()*50,vy:-20-rnd()*60,r:2+rnd()*4,life:.9+rnd()*.5})}
function popText(x,y,s){parts.push({k:'t',x,y,vx:0,vy:-40,s,life:.8})}

function lvButtons(){
  return '<div class="lvl">Start at level</div><div class="lv" role="group" aria-label="Start level">'+LV.map((l,i)=>{
    const n=i+1,locked=n>unlocked;
    return '<button type="button" data-lv="'+n+'" aria-pressed="'+(n===startLv)+'" aria-label="Level '+n+': '+l.n+(locked?' (locked)':'')+'"'+(locked?' disabled title="Clear level '+(n-1)+' to unlock"':' title="'+l.n+'"')+'>'+n+'</button>';
  }).join('')+'</div>';
}
function showCard(){
  if(mode==='ready'){
    card.innerHTML='<h2>Ready to dive?</h2><p>Puff up to rise, relax to sink. Pass '+GOAL+' gaps to clear each level.</p>'+lvButtons()+'<button type="button" id="go">Start</button>';
  }else if(lives>0){
    card.innerHTML='<h2>One more try!</h2><p>You have '+lives+(lives>1?' lives':' life')+' left. Carry on from here with your score, level and pearls.</p><div class="nums"><div>Score<b>'+score+'</b></div><div>Level<b>'+level+'</b></div><div>Pearls<b>'+pearls+'</b></div></div><button type="button" id="go">Continue</button>';
  }else{
    card.innerHTML='<h2>Washed up!</h2><div class="nums"><div>Score<b>'+score+'</b></div><div>Level<b>'+level+'</b></div><div>Pearls<b>'+pearls+'</b></div><div>Best<b>'+best+'</b></div></div>'+(newBest?'<div class="new">New best</div><br>':'')+lvButtons()+'<button type="button" id="go">Swim again</button>';
  }
  card.hidden=false;
  document.getElementById('go').addEventListener('click',e=>{e.stopPropagation();flap()});
  card.querySelectorAll('[data-lv]').forEach(b=>b.addEventListener('click',e=>{
    e.stopPropagation();startLv=+b.dataset.lv;
    card.querySelectorAll('[data-lv]').forEach(x=>x.setAttribute('aria-pressed',x===b));
    if(mode==='ready')reset(startLv);
  }));
}

function newSkin(){
  const k=skin();sound('level');popText(FX,fish.y-34,k.name+' power!');
  for(let i=0;i<16;i++)parts.push({k:'s',x:FX,y:fish.y,vx:Math.cos(i*.393)*120,vy:Math.sin(i*.393)*120,life:.6,c:k.spark});
}
function levelUp(){
  level++;lvlGaps=0;
  if(level>unlocked){unlocked=level;try{localStorage.setItem('puffdive-level',unlocked)}catch(e){}}
  banner={a:'Level '+level,b:lv().n,life:2.4};sound('level');
  for(let i=0;i<14;i++)parts.push({k:'s',x:FX,y:fish.y,vx:Math.cos(i*.449)*140,vy:Math.sin(i*.449)*140,life:.6});
}

function flap(){
  if(mode==='ready'){mode='play';card.hidden=true;banner={a:'Level '+level,b:lv().n,life:2}}
  else if(mode==='dead'&&lives>0){if(deadT<.5)return;revive()}
  else if(mode==='dead'){if(deadT<.5)return;reset(startLv);mode='play';card.hidden=true;banner={a:'Level '+level,b:lv().n,life:2}}
  fish.vy=Math.max(MAXUP,Math.min(fish.vy,0)+FLAP);fish.puff=1;bubbles(FX-R,fish.y+4,5);sound('flap');
}

function revive(){
  // drop the obstacle(s) at the fish, make room before the next one, and restart from its gap
  obs=obs.filter(o=>o.x>FX+R+30);
  if(obs.length&&obs[0].x<FX+170){const d=FX+170-obs[0].x;for(const o of obs)o.x+=d}
  fish.y=obs.length?obs[0].cy:300;fish.vy=0;fish.rot=0;inv=1.6;
  mode='play';card.hidden=true;popText(FX,fish.y-36,'Keep going!');
}
function die(){
  if(mode!=='play'||inv>0)return;
  mode='dead';deadT=0;shake=.35;fish.vy=Math.min(fish.vy,-120);sound('hit');lives--;
  if(score>best){best=score;newBest=true;bsEl.textContent=best;try{localStorage.setItem('puffdive-best',best)}catch(e){}}
  setTimeout(()=>{if(mode==='dead')showCard()},550);
}

function hitRect(cx,cy,r,x,y,w,h){const nx=Math.max(x,Math.min(cx,x+w)),ny=Math.max(y,Math.min(cy,y+h));return (cx-nx)**2+(cy-ny)**2<r*r}

function update(dt){
  t+=dt;fish.puff=Math.max(0,fish.puff-dt*2.6);if(mode==='play')inv=Math.max(0,inv-dt);shake=Math.max(0,shake-dt);
  const tp=palOf(lv()),k=Math.min(1,dt*1.5);
  for(const c of PC)pal[c]=pal[c].map((v,i)=>mix(v,tp[c][i],k));
  pal.ray=mix(pal.ray,tp.ray,k);pal.dark=mix(pal.dark,tp.dark,k);
  sw=sw.map((w,i)=>mix(w,i===level-1?1:0,k));
  if(banner&&(banner.life-=dt)<=0)banner=null;
  if(mode!=='dead')bgx+=(mode==='play'?speed:40)*dt;
  for(const o of obs)o.cy=o.base+Math.sin(t*1.5+o.ph)*o.bob;
  if(mode==='ready'){fish.y=300+Math.sin(t*3)*9;fish.rot=Math.sin(t*3)*.08;if(rnd()<dt*2)bubbles(FX-R,fish.y,1)}
  else{
    fish.vy=Math.min(fish.vy+G*dt,620);fish.y+=fish.vy*dt;
    if(fish.y<SURF+R){fish.y=SURF+R;fish.vy=Math.max(fish.vy,0)}
    const tr=Math.max(-.45,Math.min(1.1,fish.vy/560));fish.rot+=(tr-fish.rot)*Math.min(1,dt*10);
    if(mode==='dead'){deadT+=dt;if(fish.y>FLOOR-R){fish.y=FLOOR-R;fish.vy=0}}
  }
  if(mode==='play'){
    for(const o of obs){
      o.x-=speed*dt;
      if(!o.passed&&o.x+OW<FX-R){o.passed=true;score++;lvlGaps++;sound('point');if(level<LV.length&&lvlGaps>=GOAL)levelUp();speed=levelSpeed()}
      if(o.pearl&&!o.pearl.got){const px=o.x+OW/2,py=o.cy+o.pearl.off;if((px-FX)**2+(py-fish.y)**2<(R+9)**2){o.pearl.got=true;score+=2;const was=skinIdx();pearls++;sound('pearl');popText(px,py-10,'+2');if(skinIdx()>was)newSkin();for(let i=0;i<8;i++)parts.push({k:'s',x:px,y:py,vx:Math.cos(i*.785)*90,vy:Math.sin(i*.785)*90,life:.45})}}
      const hr=R*.82;
      if(hitRect(FX,fish.y,hr,o.x+4,0,OW-8,o.cy-o.g/2)||hitRect(FX,fish.y,hr,o.x+4,o.cy+o.g/2,OW-8,FLOOR))die();
    }
    if(obs.length&&obs[0].x<-OW-20)obs.shift();
    const lx=obs.length?obs[obs.length-1].x:VW;if(lx<VW+20)addObs(lx+SP);
    if(fish.y+R>FLOOR){if(inv>0){fish.y=FLOOR-R;fish.vy=Math.min(fish.vy,-300)}else die()}
  }
  for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;if(p.k==='b')p.vy-=40*dt}
  parts=parts.filter(p=>p.life>0);
}

const wrapX=(x,w)=>((x%w)+w)%w;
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
const SCENES=[drawShallows,drawKelpForest,drawTrench,drawWreck,drawBlossom];
function drawBg(){
  const g=ctx.createLinearGradient(0,0,0,FLOOR);g.addColorStop(0,rgb(pal.top));g.addColorStop(.45,rgb(pal.mid));g.addColorStop(1,rgb(pal.bot));
  ctx.fillStyle=g;ctx.fillRect(0,0,VW,VH);
  ctx.fillStyle='rgba(255,255,255,'+pal.ray+')';
  for(let i=0;i<5;i++){const x=i*95-20+Math.sin(t*.4+i)*18;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+46,0);ctx.lineTo(x+150,FLOOR);ctx.lineTo(x+70,FLOOR);ctx.fill()}
  const off=(bgx*.25)%VW;
  ctx.fillStyle=rgb(pal.bot.map(v=>v*.85),.55*(1-sw[2]-sw[3]));
  for(let k=0;k<2;k++){ctx.beginPath();ctx.moveTo(k*VW-off,FLOOR);hills.forEach((h,i)=>ctx.quadraticCurveTo(k*VW-off+i*40+20,FLOOR-h-20,k*VW-off+(i+1)*40,FLOOR-h*.6));ctx.lineTo(k*VW-off+VW,FLOOR);ctx.fill()}
  SCENES.forEach((f,i)=>{if(sw[i]>.01){ctx.globalAlpha=sw[i];f();ctx.globalAlpha=1}});
  ctx.fillStyle='rgba(255,255,255,'+(.45-(sw[2]+sw[3])*.25+sw[4]*.2)+')';
  for(const m of motes){const x=((m.x-bgx*.5)%VW+VW)%VW;ctx.beginPath();ctx.arc(x,m.y+Math.sin(t+m.x)*4,m.r,0,7);ctx.fill()}
  ctx.fillStyle='rgba(220,255,252,'+(.35-(sw[2]+sw[3])*.2)+')';ctx.beginPath();ctx.moveTo(0,0);
  for(let x=0;x<=VW;x+=10)ctx.lineTo(x,SURF+Math.sin(x*.05+t*2)*4);ctx.lineTo(VW,0);ctx.fill();
}

function drawFloor(){
  ctx.fillStyle=rgb(pal.sand);ctx.fillRect(0,FLOOR,VW,VH-FLOOR);
  ctx.fillStyle=rgb(pal.edge);ctx.fillRect(0,FLOOR,VW,5);
  ctx.strokeStyle=rgb(pal.rip,.5);ctx.lineWidth=2;
  const off=bgx%40;
  for(let x=-off;x<VW+40;x+=40){ctx.beginPath();ctx.moveTo(x,FLOOR+22);ctx.quadraticCurveTo(x+10,FLOOR+16,x+20,FLOOR+22);ctx.stroke()}
  for(const p of pebbles){const x=((p.x-bgx)%VW+VW)%VW;ctx.fillStyle=p.c;ctx.globalAlpha=1-(sw[2]+sw[3])*.7;ctx.beginPath();ctx.ellipse(x,p.y,p.r,p.r*.7,0,0,7);ctx.fill();ctx.globalAlpha=1}
}

function drawKelp(o){
  const b=o.cy-o.g/2;
  ctx.fillStyle=rgb(pal.k1);ctx.beginPath();ctx.roundRect(o.x,-20,OW,b+20,[0,0,26,26]);ctx.fill();
  ctx.fillStyle=rgb(pal.k2);ctx.fillRect(o.x+OW-14,-20,10,b);
  ctx.strokeStyle=rgb(pal.k3);ctx.lineWidth=4;ctx.lineCap='round';
  for(let s=0;s<3;s++){ctx.beginPath();const sx=o.x+14+s*17;ctx.moveTo(sx,0);for(let y=0;y<b-10;y+=12)ctx.lineTo(sx+Math.sin(y*.08+t*2+s)*4,y);ctx.stroke()}
  ctx.fillStyle=rgb(pal.k4);
  for(let y=24;y<b-16;y+=30){const l=(y/30|0)%2;ctx.beginPath();ctx.ellipse(l?o.x-4:o.x+OW+4,y,12,6,l?-.5:.5,0,7);ctx.fill()}
  ctx.fillStyle=rgb(pal.k5);ctx.beginPath();ctx.ellipse(o.x+OW/2,b-8,OW/2-6,7,0,0,7);ctx.fill();
  if(sw[4]>.01){ctx.globalAlpha=sw[4];for(let y=40,i=0;y<b-20;y+=46,i++)blossom(i%2?o.x+6:o.x+OW-6,y,7,i%2?'#ffffff':'#ffb3d6');blossom(o.x+OW/2,b-6,9,'#ff8fc8');ctx.globalAlpha=1}
}

function drawCoral(o){
  const top=o.cy+o.g/2,h=FLOOR-top+10;
  ctx.fillStyle=rgb(pal.c1);ctx.beginPath();ctx.roundRect(o.x,top,OW,h,[24,24,0,0]);ctx.fill();
  ctx.fillStyle=rgb(pal.c2);ctx.beginPath();ctx.roundRect(o.x+OW-16,top+10,12,h-10,[6,6,0,0]);ctx.fill();
  ctx.fillStyle=rgb(pal.c3);ctx.beginPath();ctx.roundRect(o.x+5,top+12,7,h-14,4);ctx.fill();
  ctx.fillStyle=rgb(pal.c4);
  for(let i=0;i<6;i++){const y=top+26+((i*37+o.ph*50)%Math.max(30,h-40));ctx.beginPath();ctx.arc(o.x+18+(i*23)%34,y,3+(i%3),0,7);ctx.fill()}
  ctx.fillStyle=rgb(pal.c5);[14,32,50].forEach((dx,i)=>{ctx.beginPath();ctx.arc(o.x+dx,top+4+(i%2)*3,8,0,7);ctx.fill()});
  if(sw[4]>.01){ctx.globalAlpha=sw[4];[12,32,52].forEach((dx,i)=>blossom(o.x+dx,top-2+(i%2)*4,9,['#ffffff','#ffd23f','#c9a7ff'][i]));ctx.globalAlpha=1}
}

function drawPearl(o){
  if(!o.pearl||o.pearl.got)return;
  const x=o.x+OW/2,y=o.cy+o.pearl.off,p=1+Math.sin(t*5)*.15;
  ctx.fillStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.arc(x,y,13*p,0,7);ctx.fill();
  const g=ctx.createRadialGradient(x-3,y-3,1,x,y,8);g.addColorStop(0,'#fff');g.addColorStop(1,'#d7d0f0');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,8,0,7);ctx.fill();
}

function drawFish(){
  const r=R*(1+fish.puff*.28),C=skin();
  if(inv>0&&mode==='play'&&Math.floor(t*12)%2)return;
  ctx.save();ctx.translate(FX,fish.y);ctx.rotate(fish.rot);
  const wag=Math.sin(t*(mode==='dead'?0:14))*.35;
  ctx.fillStyle=C.fin;ctx.save();ctx.translate(-r+2,0);ctx.rotate(wag);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-14,-10);ctx.lineTo(-11,0);ctx.lineTo(-14,10);ctx.closePath();ctx.fill();ctx.restore();
  if(fish.puff>.05){ctx.fillStyle=C.spike;const n=12,L=3+fish.puff*6;for(let i=0;i<n;i++){const a=i/n*6.283;ctx.beginPath();ctx.moveTo(Math.cos(a-.12)*r,Math.sin(a-.12)*r);ctx.lineTo(Math.cos(a)*(r+L),Math.sin(a)*(r+L));ctx.lineTo(Math.cos(a+.12)*r,Math.sin(a+.12)*r);ctx.fill()}}
  ctx.fillStyle=C.body;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();
  ctx.save();ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.clip();
  ctx.fillStyle=C.shade;ctx.beginPath();ctx.arc(-4,-6,r,0,7);ctx.arc(0,0,r+2,0,7,true);ctx.fill();
  ctx.fillStyle=C.belly;ctx.beginPath();ctx.ellipse(1,r*.55,r*.85,r*.55,0,0,7);ctx.fill();
  ctx.restore();
  ctx.fillStyle=C.spot;[[-5,-9],[-10,-2],[1,-12]].forEach(([x,y])=>{ctx.beginPath();ctx.arc(x*r/R,y*r/R,1.8,0,7);ctx.fill()});
  ctx.fillStyle=C.fin;ctx.beginPath();ctx.ellipse(-2,4,6,3.5,.6+Math.sin(t*10)*.3,0,7);ctx.fill();
  const ex=r*.42,ey=-r*.25;
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ex,ey,5.5,0,7);ctx.fill();
  if(mode==='dead'){ctx.strokeStyle='#08303f';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(ex-3,ey-3);ctx.lineTo(ex+3,ey+3);ctx.moveTo(ex+3,ey-3);ctx.lineTo(ex-3,ey+3);ctx.stroke()}
  else{ctx.fillStyle='#08303f';ctx.beginPath();ctx.arc(ex+1.5,ey+.5,2.8,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ex+2.4,ey-.6,1,0,7);ctx.fill()}
  ctx.strokeStyle=C.mouth;ctx.lineWidth=2;ctx.beginPath();ctx.arc(r-2,r*.28,2.6,0,7);ctx.stroke();
  ctx.restore();
}

function draw(){
  ctx.setTransform(scale,0,0,scale,0,0);
  if(shake>0)ctx.translate((rnd()-.5)*shake*24,(rnd()-.5)*shake*24);
  drawBg();
  for(const o of obs){drawKelp(o);drawCoral(o)}
  drawFloor();
  if(pal.dark>.01){ // deep water: darkness with a glow around the fish
    const d=ctx.createRadialGradient(FX,fish.y,70,FX,fish.y,300);
    const sh=pal.shade.map(Math.round).join(','),fl=sw[3]*(Math.sin(t*13)*Math.sin(t*3.1)>.75?.25:0);
    d.addColorStop(0,'rgba('+sh+',0)');d.addColorStop(1,'rgba('+sh+','+Math.min(.9,pal.dark+fl)+')');
    ctx.fillStyle=d;ctx.fillRect(0,0,VW,VH);
  }
  for(const o of obs)drawPearl(o);
  for(const p of parts){
    const a=Math.min(1,p.life*2);
    if(p.k==='b'){ctx.strokeStyle='rgba(255,255,255,'+a*.8+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.stroke()}
    else if(p.k==='s'){ctx.fillStyle='rgba('+(p.c||'255,250,220')+','+a+')';ctx.beginPath();ctx.arc(p.x,p.y,2.5,0,7);ctx.fill()}
    else{ctx.font='24px "Lilita One",sans-serif';ctx.textAlign='center';ctx.lineWidth=5;ctx.strokeStyle='rgba(6,54,74,'+a+')';ctx.strokeText(p.s,p.x,p.y);ctx.fillStyle='rgba(255,210,63,'+a+')';ctx.fillText(p.s,p.x,p.y)}
  }
  drawFish();
  if(mode!=='ready'){
    ctx.font='54px "Lilita One",sans-serif';ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=8;ctx.strokeStyle='#06364a';
    ctx.strokeText(score,VW/2,98);ctx.fillStyle='#fff';ctx.fillText(score,VW/2,98);
    for(let i=0;i<LIVES;i++){const hx=22+i*26,hy=SURF+22;ctx.save();ctx.translate(hx,hy);ctx.beginPath();ctx.moveTo(0,6);ctx.bezierCurveTo(-12,-2,-7,-12,0,-5);ctx.bezierCurveTo(7,-12,12,-2,0,6);ctx.closePath();
      ctx.lineWidth=3;ctx.strokeStyle='#06364a';ctx.stroke();ctx.fillStyle=i<lives?'#ff5d73':'rgba(255,255,255,.25)';ctx.fill();ctx.restore()}
    const lt='Level '+level+(level<LV.length?'  ·  '+lvlGaps+'/'+GOAL:'')+'  ·  Pearls '+pearls+(SKINS[skinIdx()+1]?'/'+(SKINS[skinIdx()+1].over+1):'');
    ctx.font='18px "Lilita One",sans-serif';ctx.lineWidth=5;ctx.strokeText(lt,VW/2,126);ctx.fillStyle='#ffd23f';ctx.fillText(lt,VW/2,126);
  }
  if(banner){
    const a=Math.min(1,banner.life*2,(2.4-banner.life)*4);
    ctx.globalAlpha=Math.max(0,a);ctx.textAlign='center';ctx.lineJoin='round';ctx.strokeStyle='#06364a';
    ctx.font='48px "Lilita One",sans-serif';ctx.lineWidth=9;ctx.strokeText(banner.a,VW/2,250);ctx.fillStyle=lv().bc||'#ffd23f';ctx.fillText(banner.a,VW/2,250);
    ctx.font='24px "Lilita One",sans-serif';ctx.lineWidth=6;ctx.strokeText(banner.b,VW/2,284);ctx.fillStyle='#fff';ctx.fillText(banner.b,VW/2,284);
    ctx.globalAlpha=1;
  }
}

function loop(now){
  const dt=Math.min(.033,(now-(last||now))/1000);last=now;
  update(dt);draw();requestAnimationFrame(loop);
}

stage.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;e.preventDefault();flap()});
window.addEventListener('keydown',e=>{if(e.code==='Space'||e.code==='ArrowUp'||e.code==='KeyW'){e.preventDefault();if(!e.repeat)flap()}});
muteBtn.addEventListener('click',()=>{muted=!muted;muteBtn.textContent=muted?'Sound off':'Sound on';muteBtn.setAttribute('aria-pressed',muted);try{localStorage.setItem('puffdive-muted',muted?'1':'0')}catch(e){}});

function start(data){
  try{best=+localStorage.getItem('puffdive-best')||0;muted=localStorage.getItem('puffdive-muted')==='1';unlocked=+localStorage.getItem('puffdive-level')||1}catch(e){}
  best=Math.max(best,+(data&&data.best)||0);if(data&&typeof data.muted==='boolean')muted=data.muted;
  unlocked=Math.min(LV.length,Math.max(1,unlocked,+(data&&data.unlocked)||1));
  bsEl.textContent=best;muteBtn.textContent=muted?'Sound off':'Sound on';muteBtn.setAttribute('aria-pressed',muted);
  fit();reset();showCard();requestAnimationFrame(loop);
}
window.claude?.hot?.snapshot?.(()=>({best,muted,unlocked}));
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
