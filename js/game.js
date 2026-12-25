// Game rules and the main loop: obstacles, lives, bubble shield, levelling up,
// physics and collisions, and starting the game. Loaded last (see index.html).
// Lives: the first crash lets you continue from where you fell; the last one ends the run.
const LIVES=3;let lives=LIVES,inv=0;
// Bubble shield: each level hides 1 bubble in its gaps. Grab one and nothing can hurt the fish for SHIELD seconds.
const SHIELD=10;let shield=0,spawnN=0,planStart=0,bubPlan=[];
// Bombs: from level 21 (levels with bombs:1) each level has 2 or 3 sea mines chained in its gaps.
// Touching one costs a life and sends you back to the start of that level.
let bombPlan=[],deathBy='crash';
// Hunting shark: on levels 35 to 50 (levels with shark:1) a shark attacks 2 or 3 times per level instead of bombs.
// It lurks at the left edge following the fish, winds up, then lunges across the screen.
// Swim out of its path fast or it eats you: like a bomb, that costs a life and replays the level.
let hunt=null,huntPlan=[];
const replays=k=>k==='bomb'||k==='shark'; // deaths that send you back to the first gap of the level
function planHunts(from){ // the gap counts at which the shark attacks
  huntPlan=[];if(!lv().shark)return;
  let g=from+1+(rnd()*2|0);for(let i=rnd()<.5?2:3;i>0;i--){huntPlan.push(g);g+=2+(rnd()*2|0)}
}
function startHunt(){hunt={ph:'warn',t:0,x:-170,y:fish.y};sound('growl')}
function updHunt(dt){
  const h=hunt;if(!h)return;h.t+=dt;
  if(h.ph==='warn'){ // creep in from the left, tracking the fish; pull back for the last 0.35 s
    h.x=h.t<1?mix(-170,-40,Math.min(1,h.t/.7)):-40-(h.t-1)*60;h.y+=(fish.y-h.y)*Math.min(1,dt*(h.t<1?5:1.5));
    if(h.t>1.35){h.ph='lunge';h.t=0;sound('chomp')}
    return;
  }
  h.x+=660*dt;
  if(h.ph==='lunge'){
    h.y+=Math.max(-55*dt,Math.min(55*dt,fish.y-h.y));
    const dx=FX-(h.x+8),dy=fish.y-h.y;
    if(mode==='play'&&(dx/(60+hitR()))**2+(dy/(15+hitR()))**2<1&&ride<=0){
      if(shield>0){h.ph='gone';popShield();popText(FX,fish.y-60,'Chomp!')}
      else if(inv<=0){h.ph='gone';bubbles(FX,fish.y,10);die('shark')}
    }
  }
  if(h.x>VW+160)hunt=null;
}

function gapH(){return mix(lv().gap[0],lv().gap[1],prog())}
function levelSpeed(){return mix(lv().sp[0],lv().sp[1],prog())}
function planItems(){ // pick which of the next few obstacles carry a bubble, a bomb, a bottle, a turtle or a jellyfish
  const ks=[1,2,3,4,5,6,7,8,9].map(k=>[rnd(),k]).sort((a,b)=>a[0]-b[0]).map(a=>spawnN+a[1]);
  const nb=1,nm=lv().bombs?(rnd()<.5?2:3):0;
  planStart=spawnN;bubPlan=ks.filter(k=>k-spawnN<=6).slice(0,nb);bombPlan=ks.filter(k=>!bubPlan.includes(k)&&(spawnN>0||k>1)).slice(0,nm);
  const rest=ks.filter(k=>!bubPlan.includes(k)&&!bombPlan.includes(k)&&(spawnN>0||k>1)),take=n=>rest.splice(0,n);
  btlPlan=take(level>=BOTTLE_LV?(level<10||rnd()<.5?1:2):0);
  turPlan=take(level>=TURTLE_LV&&rnd()<.5?1:0);
  jelPlan=take(level>=JELLY_LV?(rnd()<.5?1:2):0);
  planLegend();
}
let btlPlan=[],turPlan=[],jelPlan=[];
// where a bomb floats: chained to the coral below (side 1) or hanging from the kelp above (side -1), at the edge of the gap
const bombPos=o=>({x:o.x+OW/2,y:o.cy+o.bomb.side*(o.g/2-21)+Math.sin(t*2+o.ph)*2});
function addObs(x){
  spawnN++;if(level===LV.length&&spawnN-planStart>=GOAL)planItems(); // endless last level: a new set every 10 gaps
  const g=gapH(),m=50,L=lv(),bub=bubPlan.includes(spawnN),bomb=bombPlan.includes(spawnN),btl=btlPlan.includes(spawnN),tur=turPlan.includes(spawnN),jel=jelPlan.includes(spawnN),busy=bub||bomb||btl||tur||jel;
  const base=spawnN===1?300+(rnd()-.5)*60:SURF+m+g/2+rnd()*(FLOOR-SURF-2*m-g); // the first gap of a level sits near the fish
  const bob=L.bob&&rnd()<L.bob?14+rnd()*(L.amp-14)*(.5+prog()*.5):0;
  obs.push({x,g,ge:g,base,cy:base,mv:!busy&&spawnN>2?pickMover():null,bob,ph:rnd()*6.3,passed:false,cur:level>=CURRENT_LV&&spawnN>2&&rnd()<(L.curs||.28)?{d:rnd()<.5?-1:1}:null,
    btl:btl?{off:(rnd()-.5)*g*.3,broke:false}:null,tur:tur?{off:(rnd()-.5)*g*.25,got:false}:null,jel:jel?{cd:0,sq:0}:null,
    pearl:!busy&&rnd()<.4?{off:(rnd()-.5)*g*.5,got:false}:null,bub:bub?{off:(rnd()-.5)*g*.3,got:false}:null,bomb:bomb?{side:rnd()<.5?1:-1,hit:false}:null});
  legendObs(obs[obs.length-1],busy);
}
function firstObs(){const x=VW+100;addObs(x);addObs(x+SP);addObs(x+SP*2)} // the first column starts off screen, giving time to line up
function reset(lvNum){
  level=lvNum||1;lvlGaps=0;banner=null;
  seed=(Date.now()%100000)+11;obs=[];parts=[];score=0;speed=levelSpeed();fish.y=300;fish.vy=0;fish.rot=0;fish.puff=0;resetSea();newBest=false;pearls=0;lives=LIVES;inv=0;shield=0;spawnN=0;deathBy='crash';legendReset();flipS=1;planItems();hunt=null;planHunts(0);planBoss(0);
  firstObs();
}

function bubbles(x,y,n){for(let i=0;i<n;i++)parts.push({k:'b',x:x+(rnd()-.5)*10,y:y+(rnd()-.5)*10,vx:-30-rnd()*50,vy:-20-rnd()*60,r:2+rnd()*4,life:.9+rnd()*.5})}
function popText(x,y,s){parts.push({k:'t',x,y,vx:0,vy:-40,s,life:.8})}

function newSkin(){
  const k=skin();sound('level');popText(FX,fish.y-34,k.name+' power!');
  for(let i=0;i<16;i++)parts.push({k:'s',x:FX,y:fish.y,vx:Math.cos(i*.393)*120,vy:Math.sin(i*.393)*120,life:.6,c:k.spark});
}
function levelUp(){
  level++;lvlGaps=0;planItems();planHunts(0);planBoss(0);
  if(level>unlocked){unlocked=startLv=level;try{localStorage.setItem('puffdive-level',unlocked);localStorage.setItem('puffdive-start',startLv)}catch(e){}}
  banner={a:'Level '+level,b:lv().n,life:2.4};sound('level');
  for(let i=0;i<14;i++)parts.push({k:'s',x:FX,y:fish.y,vx:Math.cos(i*.449)*140,vy:Math.sin(i*.449)*140,life:.6});
}
function flap(){
  if(mode==='paused'||(mode==='play'&&ride>0))return;
  lvPage=null;helpOpen=false;
  if(mode==='ready'){mode='play';card.hidden=true;banner={a:'Level '+level,b:lv().n,life:2}}
  else if(mode==='dead'&&lives>0){if(deadT<.5)return;replays(deathBy)?replayLevel():revive()}
  else if(mode==='dead'){if(deadT<.5)return;reset(startLv);mode='play';card.hidden=true;banner={a:'Level '+level,b:lv().n,life:2}}
  fish.vy=grav*Math.max(MAXUP,Math.min(fish.vy*grav,0)+FLAP);fish.puff=1;bubbles(FX-R,fish.y+4,5);sound('flap');
}

function revive(){
  // drop the obstacle(s) at the fish, make room before the next one, and restart from its gap
  obs=obs.filter(o=>o.x>FX+R+30);
  if(obs.length&&obs[0].x<FX+170){const d=FX+170-obs[0].x;for(const o of obs)o.x+=d}
  fish.y=obs.length?obs[0].cy:300;fish.vy=0;fish.rot=0;inv=1.6;hunt=null;boss=null;resetSea();
  mode='play';card.hidden=true;popText(FX,fish.y-36,'Keep going!');
}
function replayLevel(){ // after a bomb or the shark: back to the first gap of the same level, keeping score and pearls
  obs=[];lvlGaps=0;spawnN=0;legendReset();planItems();hunt=null;planHunts(0);planBoss(0);speed=levelSpeed();
  firstObs();
  fish.y=300;fish.vy=0;fish.rot=0;inv=1;resetSea();
  mode='play';card.hidden=true;banner={a:'Level '+level,b:'Try again!',life:2};
}
function explode(x,y){
  sound('boom');shake=.5;parts.push({k:'x',x,y,vx:0,vy:0,life:.5});
  for(let i=0;i<18;i++)parts.push({k:'s',x,y,vx:Math.cos(i*.349)*(120+rnd()*80),vy:Math.sin(i*.349)*(120+rnd()*80),life:.5,c:i%2?'255,160,60':'255,230,120'});
  bubbles(x,y,8);
}
function die(kind){
  if(mode!=='play'||(!replays(kind)&&(inv>0||shield>0)))return;
  deathBy=kind||'crash';
  mode='dead';deadT=0;grav=1;shake=Math.max(shake,.35);fish.vy=Math.min(fish.vy,-120);sound('hit');lives--;
  if(replays(deathBy)&&lives===0){startLv=level;try{localStorage.setItem('puffdive-start',startLv)}catch(e){}} // Swim again starts on this level
  if(score>best){best=score;newBest=true;bsEl.textContent=best;try{localStorage.setItem('puffdive-best',best)}catch(e){}}
  setTimeout(()=>{if(mode==='dead')showCard()},550);
}

function hitRect(cx,cy,r,x,y,w,h){const nx=Math.max(x,Math.min(cx,x+w)),ny=Math.max(y,Math.min(cy,y+h));return (cx-nx)**2+(cy-ny)**2<r*r}

function update(dt){
  if(mode==='paused')return;
  t+=dt;fish.puff=Math.max(0,fish.puff-dt*2.6);if(mode==='play'){inv=Math.max(0,inv-dt);if(shield>0&&(shield-=dt)<=0)popShield()}shake=Math.max(0,shake-dt);
  const tp=palOf(lv()),k=Math.min(1,dt*1.5);
  for(const c of PC)pal[c]=pal[c].map((v,i)=>mix(v,tp[c][i],k));
  pal.ray=mix(pal.ray,tp.ray,k);pal.dark=mix(pal.dark,tp.dark,k);
  sw=sw.map((w,i)=>mix(w,i===level-1?1:0,k));
  if(banner&&(banner.life-=dt)<=0)banner=null;
  if(mode!=='dead')bgx+=(mode==='play'?speed:40)*dt;
  for(const o of obs){o.cy=o.base+Math.sin(t*1.5+o.ph)*o.bob;o.ge=o.g-2*lipOf(o)}
  if(mode==='ready'){fish.y=300+Math.sin(t*3)*9;fish.rot=Math.sin(t*3)*.08;if(rnd()<dt*2)bubbles(FX-R,fish.y,1)}
  else{
    updPuff(dt);swim(dt);
    if(fish.y<SURF+bigR()){fish.y=SURF+bigR();fish.vy=Math.max(fish.vy,0)}
    const tr=grav*Math.max(-.45,Math.min(1.1,grav*fish.vy/560));fish.rot+=(tr-fish.rot)*Math.min(1,dt*10);
    if(mode==='dead'){deadT+=dt;fish.big=Math.max(0,fish.big-dt*4);if(fish.y>FLOOR-R){fish.y=FLOOR-R;fish.vy=0}}
  }
  if(mode==='play'||mode==='dead'){updHunt(dt);updBoss(dt)}
  updGrav(dt);
  if(mode==='play'){
    if(!hunt&&huntPlan.length&&lvlGaps>=huntPlan[0]){huntPlan.shift();startHunt()}
    bossTick();
    if(level===LV.length&&lv().shark&&!huntPlan.length&&!hunt)planHunts(lvlGaps+1); // endless last level: keep the shark coming
    for(const o of obs){
      o.x-=speed*dt;
      if(!o.passed&&o.x+OW<FX-R){o.passed=true;score++;lvlGaps++;sound('point');if(level<LV.length&&lvlGaps>=GOAL)levelUp();speed=levelSpeed()}
      if(o.pearl&&!o.pearl.got){const px=o.x+OW/2,py=o.cy+o.pearl.off;if((px-FX)**2+(py-fish.y)**2<(bigR()+9)**2){o.pearl.got=true;score+=2;const was=skinIdx();pearls++;sound('pearl');popText(px,py-10,'+2');if(skinIdx()>was)newSkin();for(let i=0;i<8;i++)parts.push({k:'s',x:px,y:py,vx:Math.cos(i*.785)*90,vy:Math.sin(i*.785)*90,life:.45})}}
      if(o.bub&&!o.bub.got){const px=o.x+OW/2,py=o.cy+o.bub.off;if((px-FX)**2+(py-fish.y)**2<(bigR()+15)**2){o.bub.got=true;shield=SHIELD;sound('shield');popText(px,py-18,'Bubble shield!');for(let i=0;i<12;i++)parts.push({k:'s',x:px,y:py,vx:Math.cos(i*.524)*110,vy:Math.sin(i*.524)*110,life:.5,c:'190,240,255'})}}
      if(o.bomb&&!o.bomb.hit){const b=bombPos(o);if((b.x-FX)**2+(b.y-fish.y)**2<(hitR()+11)**2){o.bomb.hit=true;explode(b.x,b.y);if(shield>0)popShield();else if(inv<=0&&ride<=0)die('bomb')}}
      seaHits(o,dt);moverHits(o);legendHits(o);
      const hr=hitR();
      if(ride<=0&&hitRect(FX,fish.y,hr,o.x+4,0,OW-8,o.cy-o.ge/2)||hitRect(FX,fish.y,hr,o.x+4,o.cy+o.ge/2,OW-8,FLOOR))die();
    }
    if(obs.length&&obs[0].x<-OW-20)obs.shift();
    const lx=obs.length?obs[obs.length-1].x:VW;if(lx<VW+20)addObs(lx+SP);
    if(fish.y+bigR()>FLOOR){if(inv>0||shield>0||ride>0){fish.y=FLOOR-bigR();fish.vy=Math.min(fish.vy,-300)}else die()}
  }
  for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;if(p.k==='b')p.vy-=40*dt}
  parts=parts.filter(p=>p.life>0);
}

function popShield(){
  shield=0;inv=Math.max(inv,1.2);sound('pop');popText(FX,fish.y-36,'Pop!');
  for(let i=0;i<10;i++)parts.push({k:'b',x:FX+Math.cos(i*.628)*(R+12),y:fish.y+Math.sin(i*.628)*(R+12),vx:Math.cos(i*.628)*60,vy:Math.sin(i*.628)*60,r:2+rnd()*3,life:.6});
}

function loop(now){
  const dt=Math.min(.033,(now-(last||now))/1000);last=now;
  update(dt);draw();requestAnimationFrame(loop);
}

function start(data){
  try{best=+localStorage.getItem('puffdive-best')||0;muted=localStorage.getItem('puffdive-muted')==='1';unlocked=+localStorage.getItem('puffdive-level')||1}catch(e){}
  best=Math.max(best,+(data&&data.best)||0);if(data&&typeof data.muted==='boolean')muted=data.muted;
  unlocked=Math.min(LV.length,Math.max(1,unlocked,+(data&&data.unlocked)||1));
  let s=+(data&&data.startLv)||0;try{s=s||+localStorage.getItem('puffdive-start')||0}catch(e){}
  startLv=Math.min(unlocked,Math.max(1,s||unlocked));
  bsEl.textContent=best;muteBtn.textContent=muted?'Sound off':'Sound on';muteBtn.setAttribute('aria-pressed',muted);
  fit();reset(startLv);showCard();requestAnimationFrame(loop);
}
window.claude?.hot?.snapshot?.(()=>({best,muted,unlocked,startLv}));
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
