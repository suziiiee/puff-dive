// Moving obstacles: some columns move or react, so you read a pattern instead of just a gap.
//  - Anchors (level 12+): hang from the kelp on a chain and swing through the gap like a pendulum.
//  - Clams (level 15+): shells at both edges of the gap tremble, then snap shut for a moment, squeezing the gap.
//  - Grabby coral (level 18+): the gap closes in as you get near. Red thorns show which ones.
//  - Eels (level 22+): glowing eyes in a hole at the gap edge, then the eel shoots out and pulls back.
// About 3 in 10 columns (from the 3rd of a level) get one, never together with an item.
const ANCHOR_LV=12,CLAM_LV=15,GRAB_LV=18,EEL_LV=22;

function pickMover(){
  const ks=[ANCHOR_LV,CLAM_LV,GRAB_LV,EEL_LV].map((l,i)=>level>=l?['anchor','clam','grab','eel'][i]:null).filter(Boolean);
  if(!ks.length||rnd()>=(lv().mv||.3))return null; // mv in LV: share of columns that move
  const k=ks[rnd()*ks.length|0];
  return {k,ph:rnd()*6.3,side:rnd()<.5?-1:1};
}
// clam cycle (2.4 s): open, tremble (warning), snap shut, stay shut, open again. Returns 0 open .. 1 shut.
const clamC=o=>((t+o.mv.ph)%2.4+2.4)%2.4;
function clamShut(o){const c=clamC(o);return c<1.5?0:c<1.6?(c-1.5)/.1:c<2.1?1:1-(c-2.1)/.3}
// how far each edge of the gap has moved in
function lipOf(o){
  const m=o.mv;if(!m)return 0;
  if(m.k==='clam')return clamShut(o)*o.g*.28;
  if(m.k==='grab'){const k=Math.max(0,Math.min(1,(FX+300-o.x)/200));return k*k*(3-2*k)*o.g*.14}
  return 0;
}
const gapDraw=o=>o.mv&&o.mv.k==='grab'?o.ge:o.g; // grabby coral draws the columns growing; clams draw shells instead
function anchorPos(o){
  const px=o.x+OW/2,py=o.cy-o.g/2,L=Math.min(o.g*.55,85),th=.95*Math.sin(t*2.4+o.mv.ph);
  return {px,py,th,x:px+Math.sin(th)*L,y:py+Math.cos(th)*L};
}
// eel cycle (2.6 s): hidden, eyes glow (warning), shoot out, stay, pull back
function eelPos(o){
  const c=((t+o.mv.ph)%2.6+2.6)%2.6,s=o.mv.side;
  const ext=c<1.3?0:c<1.42?(c-1.3)/.12:c<2?1:c<2.3?1-(c-2)/.3:0;
  const bx=o.x+4,by=o.cy+s*(o.g/2+14);
  return {bx,by,ext,warn:c>.85&&c<1.3,hx:bx-ext*95,hy:by-s*ext*40};
}
function segD2(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy,u=l?Math.max(0,Math.min(1,((px-ax)*dx+(py-ay)*dy)/l)):0;return (px-ax-u*dx)**2+(py-ay-u*dy)**2}

function moverHits(o){
  const m=o.mv;if(!m||mode!=='play'||ride>0)return;
  const hr=hitR(),near=o.x<VW-30;
  if(m.k==='anchor'){
    if(near)tip('anchor','Swinging anchor!','Wait for it to swing away');
    const a=anchorPos(o);if((a.x-FX)**2+(a.y-fish.y+4)**2<(15+hr)**2)die();
  }else if(m.k==='eel'){
    if(near)tip('eel','Watch for eels!','Glowing eyes mean it\'s coming out');
    const e=eelPos(o);if(e.ext>.05&&segD2(FX,fish.y,e.bx,e.by,e.hx,e.hy)<(8+hr)**2)die();
  }else if(near)tip(m.k,m.k==='clam'?'Snapping clam!':'Grabby coral!',m.k==='clam'?'Swim through while it\'s open':'The gap closes as you get near');
}

// ---- drawing ----
function drawMover(o){
  const m=o.mv;if(!m)return;
  if(m.k==='clam'){
    const lip=lipOf(o),c=clamC(o),j=c>1.1&&c<1.5?Math.sin(t*60)*1.5:0,cx=o.x+OW/2+j;
    for(const s of[-1,1]){ // s=-1 top shell (on the kelp), 1 bottom shell (on the coral)
      const ey=o.cy+s*o.g/2,ry=lip+8;
      ctx.fillStyle='#f3c9d6';ctx.beginPath();ctx.ellipse(cx,ey,OW/2+6,ry,0,s<0?0:3.1416,s<0?3.1416:6.2832);ctx.fill();
      ctx.strokeStyle='#c98aa0';ctx.lineWidth=2;
      for(let i=1;i<6;i++){const a=(s<0?0:3.1416)+i*.5236;ctx.beginPath();ctx.moveTo(cx,ey);ctx.lineTo(cx+Math.cos(a)*(OW/2+6),ey+Math.sin(a)*ry);ctx.stroke()}
      ctx.strokeStyle='#fff0f5';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(cx,ey,OW/2+6,ry,0,s<0?0:3.1416,s<0?3.1416:6.2832);ctx.stroke();
    }
    if(c>1.1&&c<1.5){ctx.fillStyle='rgba(255,90,90,.9)';ctx.font='22px "Lilita One",sans-serif';ctx.textAlign='center';ctx.fillText('!',cx,o.cy+8)}
  }else if(m.k==='grab'){
    const k=lipOf(o)/(o.g*.14||1),gd=o.ge,a=.6+.4*Math.sin(t*8);
    ctx.fillStyle='rgba(255,70,90,'+a+')';
    for(const s of[-1,1]){const ey=o.cy+s*gd/2;
      for(let i=0;i<5;i++){const x=o.x+8+i*12;ctx.beginPath();ctx.moveTo(x-5,ey);ctx.lineTo(x+5,ey);ctx.lineTo(x,ey-s*(6+k*6));ctx.fill()}}
  }else if(m.k==='anchor'){
    const a=anchorPos(o);
    ctx.strokeStyle='#6d7480';ctx.lineWidth=2.5;
    const n=Math.max(3,Math.round(Math.hypot(a.x-a.px,a.y-a.py)/7));
    for(let i=0;i<n;i++){const f=(i+.5)/n;ctx.beginPath();ctx.ellipse(mix(a.px,a.x,f),mix(a.py,a.y,f),2.2,3.6,-a.th,0,7);ctx.stroke()}
    ctx.save();ctx.translate(a.x,a.y);ctx.rotate(-a.th);ctx.scale(1.3,1.3);
    ctx.strokeStyle='#3d4450';ctx.lineWidth=4;ctx.lineCap='round';
    ctx.beginPath();ctx.arc(0,-6,4,0,7);ctx.moveTo(0,-2);ctx.lineTo(0,16);ctx.moveTo(-8,3);ctx.lineTo(8,3);ctx.stroke();
    ctx.beginPath();ctx.arc(0,6,12,.35,2.79);ctx.stroke();
    ctx.fillStyle='#3d4450';for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(s*11,9);ctx.lineTo(s*16,4);ctx.lineTo(s*13,13);ctx.fill()}
    ctx.restore();
  }else{
    const e=eelPos(o),s=o.mv.side;
    ctx.fillStyle='#10141c';ctx.beginPath();ctx.ellipse(e.bx,e.by,7,11,0,0,7);ctx.fill();
    if(e.warn&&Math.floor(t*10)%2){ctx.fillStyle='#ffe14d';ctx.beginPath();ctx.arc(e.bx-2,e.by-3,2,0,7);ctx.arc(e.bx-2,e.by+3,2,0,7);ctx.fill()}
    if(e.ext>.05){
      const mx=(e.bx+e.hx)/2,my=(e.by+e.hy)/2+s*8*Math.sin(t*14);
      ctx.strokeStyle='#5f7d2c';ctx.lineWidth=14;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(e.bx+6,e.by);ctx.quadraticCurveTo(mx,my,e.hx,e.hy);ctx.stroke();
      ctx.strokeStyle='#a8c45a';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(e.bx+6,e.by+s*3);ctx.quadraticCurveTo(mx,my+s*3,e.hx,e.hy+s*3);ctx.stroke();
      const an=Math.atan2(e.hy-my,e.hx-mx);
      ctx.save();ctx.translate(e.hx,e.hy);ctx.rotate(an);
      ctx.fillStyle='#5f7d2c';ctx.beginPath();ctx.ellipse(2,0,11,8,0,0,7);ctx.fill();
      ctx.fillStyle='#5a1020';ctx.beginPath();ctx.moveTo(13,0);ctx.lineTo(3,-3);ctx.lineTo(3,4);ctx.fill();
      ctx.fillStyle='#ffe14d';ctx.beginPath();ctx.arc(4,-4,2.4,0,7);ctx.fill();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(4.6,-4,1.1,0,7);ctx.fill();
      ctx.restore();
    }
  }
}
