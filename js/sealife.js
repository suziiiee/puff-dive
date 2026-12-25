// Big puff, currents and sea creatures: the things that make Puff Dive more than tap-and-fly.
//  - Big puff: hold the button to blow up into a spiky ball. Big, the fish sinks slowly and smashes
//    glass bottles, but it is wider, so tight gaps get harder. The puff meter lasts PUFFMAX seconds
//    and refills when you let go.
//  - Bottles (level 3+): glass bottles float in some gaps. Puff up to smash them (+3); bump one small
//    and it just gets knocked away (no points, no harm).
//  - Turtles (level 4+): touch one and it carries you safely for RIDE seconds.
//  - Currents (level 6+): streams between the columns push the fish up or down.
//  - Jellyfish (level 9+): bob in the gap; land on top for a big bounce, bump from below and you're pushed down.
const PUFFMAX=1.5,PUFFIN=.16,RIDE=3,BOTTLE_LV=3,TURTLE_LV=4,CURRENT_LV=6,JELLY_LV=9;
let held=false,heldT=0,puffE=1,puffLock=false,ride=0;
const tips={}; // first-time hints, once per visit

function press(){held=true;heldT=0;flap()}
function release(){if(held&&fish.big>.3&&mode==='play')sound('deflate');held=false;puffLock=false}
const bigR=()=>R*(1+fish.big*.55); // body radius
const hitR=()=>bigR()*.82;          // collision radius (a little forgiving)
function tip(k,a,b){if(tips[k]||banner)return;tips[k]=1;banner={a,b,life:2.4,tip:1}}
function resetSea(){fish.big=0;puffE=1;puffLock=false;ride=0}

function updPuff(dt){
  if(held)heldT+=dt;
  const want=mode==='play'&&held&&!puffLock&&ride<=0&&puffE>0&&heldT>PUFFIN;
  if(want){
    if(fish.big<.05)sound('inflate');
    puffE=Math.max(0,puffE-dt/PUFFMAX);
    if(puffE===0){puffLock=true;sound('deflate');popText(FX,fish.y-40,'Out of puff!')}
  }else if(!held||puffLock)puffE=Math.min(1,puffE+dt*.4);
  fish.big+=((want?1:0)-fish.big)*Math.min(1,dt*(want?10:6));
}

// vertical push from a current band (the open water after an obstacle that has one)
function curAcc(){
  for(const o of obs)if(o.cur&&FX>o.x+OW+18&&FX<o.x+SP-18)return o.cur.d<0?-1650:650;
  return 0;
}
// fish physics for one frame while swimming (play or dead)
function swim(dt){
  if(ride>0&&mode==='play'){ // on a turtle: glide towards the middle of the next gap
    const o=obs.find(o=>o.x+OW>FX-R-4),ty=o?o.cy:300;
    fish.vy=0;fish.y+=(ty-fish.y)*Math.min(1,dt*6);
    if((ride-=dt)<=0){ride=0;inv=Math.max(inv,.8);popText(FX,fish.y-40,'Bye, turtle!')}
    return;
  }
  const b=fish.big,push=mode==='play'?gust()+curAcc()+legendAcc():0;
  const acc=G*grav+(fish.vy*grav<0&&push*grav>0?push*.4:push); // a push the way you fall barely fights a fresh tap
  fish.vy+=acc*(1-.85*b)*dt;fish.vy=grav>0?Math.min(fish.vy,620):Math.max(fish.vy,-620); // grav: -1 past a flip gate
  if(b>.02)fish.vy-=fish.vy*4*b*dt; // puffed up: drag slows the fall
  fish.y+=fish.vy*dt;
}

const bottlePos=o=>({x:o.x+OW/2+(o.btl.kx||0),y:o.cy+o.btl.off+Math.sin(t*2+o.ph)*3+(o.btl.ky||0)});
// the jelly (bell 14 px above its centre, tentacles 26 px below) always bobs fully inside the gap
const jellyPos=o=>({x:o.x+OW/2,y:o.cy-6+Math.sin(t*1.8+o.ph)*Math.max(0,Math.min(o.g*.22,o.g/2-30))});
const turtlePos=o=>({x:o.x+OW/2,y:o.cy+o.tur.off+Math.sin(t*2.2+o.ph)*5});

// collisions with the creatures and bottles in one obstacle's gap
function seaHits(o,dt){
  const hr=hitR(),d2=(p,r)=>(p.x-FX)**2+(p.y-fish.y)**2<(r+hr)**2;
  if(o.btl&&o.btl.kt){const b=o.btl;b.kt+=dt;b.kx+=b.vx*dt;b.ky+=b.vy*dt;b.vy+=500*dt;if(b.kt>1.2)b.broke=true}
  else if(o.btl&&!o.btl.broke){
    const p=bottlePos(o);
    if(p.x<VW-30)tip('puff','Hold to puff up!','Big and spiky, you smash bottles');
    if(d2(p,11)){
      if(fish.big>.3||shield>0||ride>0){
        o.btl.broke=true;score+=3;sound('smash');popText(p.x,p.y-16,'Smash! +3');shake=Math.max(shake,.15);
        for(let i=0;i<12;i++)parts.push({k:'g',x:p.x,y:p.y,vx:Math.cos(i*.524)*(80+rnd()*80),vy:Math.sin(i*.524)*(80+rnd()*80)-40,life:.6,a:rnd()*6});
      }else if(mode==='play'){ // small fish: knock the bottle away, no harm done
        const b=o.btl;b.kt=.001;b.kx=b.ky=0;b.vx=120;b.vy=p.y<fish.y?-260:120;sound('boing');popText(p.x,p.y-16,'Clunk!');
      }
    }
  }
  if(o.jel){
    const j=o.jel,p=jellyPos(o);j.cd-=dt;j.sq=Math.max(0,j.sq-dt*4);
    if(p.x<VW-30)tip('jelly','Bouncy jellies!','Land on top to spring up');
    if(j.cd<=0&&mode==='play'&&d2(p,13)){
      j.cd=.35;j.sq=1;sound('boing');
      if((fish.y-p.y)*grav<-3){fish.vy=-540*grav;score++;popText(p.x,p.y-24,'Boing! +1')}
      else fish.vy=grav*Math.max(fish.vy*grav,260);
    }
  }
  if(o.tur&&!o.tur.got){
    const p=turtlePos(o);
    if(p.x<VW-30)tip('turtle','A turtle!','Touch it for a free ride');
    if(d2(p,17)){o.tur.got=true;ride=RIDE;held=false;fish.big=0;fish.vy=0;sound('ride');popText(FX,fish.y-40,'Turtle ride!')}
  }
}

// ---- drawing ----
function itemGlow(x,y,r,c){const g=ctx.createRadialGradient(x,y,2,x,y,r);g.addColorStop(0,'rgba('+c+',.5)');g.addColorStop(1,'rgba('+c+',0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)}
function drawCurrent(o){
  if(!o.cur)return;
  const x0=o.x+OW+14,w=SP-OW-28,up=o.cur.d<0;
  const g=ctx.createLinearGradient(x0,0,x0+w,0);
  const c=up?'150,240,255':'30,50,110';
  g.addColorStop(0,'rgba('+c+',0)');g.addColorStop(.5,'rgba('+c+','+(up?.26:.4)+')');g.addColorStop(1,'rgba('+c+',0)');
  ctx.fillStyle=g;ctx.fillRect(x0,SURF,w,FLOOR-SURF);
  ctx.strokeStyle=up?'rgba(235,255,255,.7)':'rgba(205,220,255,.7)';ctx.lineWidth=3.5;ctx.lineCap='round';ctx.lineJoin='round';
  const off=((t*(up?-130:130))%60+60)%60,s=up?-1:1;
  for(let col=0;col<2;col++){const cx=x0+w*(.32+col*.36);
    for(let y=SURF+off+col*30-60;y<FLOOR+20;y+=60){ctx.beginPath();ctx.moveTo(cx-8,y-s*5);ctx.lineTo(cx,y+s*5);ctx.lineTo(cx+8,y-s*5);ctx.stroke()}}
  if(up){ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=1.5;
    for(let i=0;i<5;i++){const y=FLOOR-((t*110+i*113+o.ph*40)%(FLOOR-SURF));ctx.beginPath();ctx.arc(x0+w*(.2+i*.15)+Math.sin(t*3+i)*4,y,2+i%3,0,7);ctx.stroke()}}
}
function drawBottle(o){
  if(!o.btl||o.btl.broke)return;
  const {x,y}=bottlePos(o),k=o.btl.kt||0;if(k)ctx.globalAlpha=Math.max(0,1-k/1.2);else itemGlow(x,y,30,'200,255,230');
  ctx.save();ctx.translate(x,y);ctx.scale(1.3,1.3);ctx.rotate(.5+Math.sin(t*1.5+o.ph)*.15+k*9);
  ctx.fillStyle='rgba(120,220,170,.55)';ctx.strokeStyle='rgba(220,255,240,.9)';ctx.lineWidth=2;
  ctx.beginPath();ctx.roundRect(-8,-6,16,22,5);ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.roundRect(-4,-15,8,10,2);ctx.fill();ctx.stroke();
  ctx.fillStyle='#b07a4a';ctx.fillRect(-4,-19,8,5);
  ctx.fillStyle='#fff3d0';ctx.beginPath();ctx.roundRect(-4,0,8,11,2);ctx.fill(); // message inside
  ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-5,-2);ctx.lineTo(-5,10);ctx.stroke();
  ctx.restore();ctx.globalAlpha=1;
}
function drawJellyItem(o){
  if(!o.jel)return;
  const {x,y}=jellyPos(o),q=o.jel.sq,sx=1+q*.35,sy=1-q*.3;
  itemGlow(x,y,34,'255,150,230');ctx.save();ctx.translate(x,y);
  ctx.strokeStyle='rgba(255,170,230,.8)';ctx.lineWidth=2;ctx.lineCap='round';
  for(let i=0;i<4;i++){const tx=-9+i*6;ctx.beginPath();ctx.moveTo(tx,4);for(let k=1;k<=4;k++)ctx.lineTo(tx+Math.sin(t*5+i+k)*3,4+k*5*sy);ctx.stroke()}
  ctx.scale(sx,sy);
  ctx.fillStyle='rgba(255,110,200,.95)';ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,15,13,0,3.14,6.29);ctx.quadraticCurveTo(0,8,-15,0);ctx.fill();ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse(-5,-6,4,2.5,-.5,0,7);ctx.fill();
  ctx.fillStyle='#4a1040';ctx.beginPath();ctx.arc(-4,-2,1.6,0,7);ctx.arc(4,-2,1.6,0,7);ctx.fill();
  ctx.restore();
}
function rideTurtle(x,y,flip){ // facing right
  const f=Math.sin(t*(flip?9:5))*.5;
  ctx.save();ctx.translate(x,y);
  ctx.fillStyle='#5fae6a';
  ctx.save();ctx.translate(8,5);ctx.rotate(.6+f);ctx.beginPath();ctx.ellipse(0,6,4,9,0,0,7);ctx.fill();ctx.restore();
  ctx.save();ctx.translate(-10,5);ctx.rotate(-.6-f);ctx.beginPath();ctx.ellipse(0,5,3.5,7,0,0,7);ctx.fill();ctx.restore();
  ctx.beginPath();ctx.ellipse(21,-1,7,5.5,0,0,7);ctx.fill();
  ctx.fillStyle='#1d2b20';ctx.beginPath();ctx.arc(24,-3,1.4,0,7);ctx.fill();
  ctx.fillStyle='#3d7f4a';ctx.beginPath();ctx.ellipse(0,0,17,10,0,3.14,6.29);ctx.quadraticCurveTo(0,6,-17,0);ctx.fill();
  ctx.strokeStyle='#8fd27a';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-6,-1);ctx.lineTo(-3,-8);ctx.lineTo(4,-8);ctx.lineTo(7,-1);ctx.moveTo(-12,-2);ctx.lineTo(-6,-1);ctx.moveTo(7,-1);ctx.lineTo(13,-2);ctx.stroke();
  ctx.restore();
}
function drawTurtle(o){
  if(!o.tur||o.tur.got)return;const p=turtlePos(o);itemGlow(p.x,p.y,36,'255,230,120');
  ctx.strokeStyle='rgba(255,215,90,'+(.55+.35*Math.sin(t*6))+')';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(p.x+3,p.y,27,0,7);ctx.stroke();
  ctx.save();ctx.translate(p.x,p.y);ctx.scale(1.15,1.15);rideTurtle(0,0,false);ctx.restore();
}
function drawRide(){ // the turtle under the fish, with a ring showing ride time left
  if(ride<=0||mode!=='play')return;
  rideTurtle(FX-2,fish.y+R+5,true);
  ctx.strokeStyle='rgba(143,210,122,.9)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(FX,fish.y,R+11,-1.571,-1.571+6.283*ride/RIDE);ctx.stroke();
}
function drawPuffMeter(){ // a small bar over the fish while puffing or refilling
  if(mode!=='play'||(puffE>=1&&fish.big<.05))return;
  const w=36,x=FX-w/2,y=fish.y-bigR()-(fish.big>.05?18:14);
  ctx.fillStyle='rgba(6,54,74,.7)';ctx.beginPath();ctx.roundRect(x-2,y-2,w+4,9,4);ctx.fill();
  ctx.fillStyle=puffLock?'#ff7a7a':'#9ff0ff';ctx.beginPath();ctx.roundRect(x,y,w*puffE,5,3);ctx.fill();
}
