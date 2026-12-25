// Puff Dive: shared setup. Screen size and physics numbers, page elements, run state,
// small helpers (colour mixing, random numbers) and fitting the tank to the window.
const VW=360,VH=640,SURF=30,FLOOR=590,FX=96,OW=64,SP=215,G=1450,FLAP=-390,MAXUP=-800,R=16;
const cv=document.getElementById('cv'),ctx=cv.getContext('2d'),stage=document.getElementById('stage'),wrap=document.getElementById('wrap');
const card=document.getElementById('card'),bsEl=document.getElementById('bs'),muteBtn=document.getElementById('mute');
let scale=1,mode='ready',score=0,best=0,speed=150,t=0,bgx=0,shake=0,deadT=0,newBest=false,muted=false,ac=null,last=0;
const mix=(a,b,f)=>a+(b-a)*f;
const rgb=(c,a)=>'rgba('+c.map(Math.round).join(',')+','+(a??1)+')';
const fish={y:300,vy:0,puff:0,rot:0,big:0};
let obs=[],parts=[];
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;

function fit(){
  const cs=getComputedStyle(wrap),px=n=>parseFloat(cs[n])||0;
  const w=wrap.clientWidth-px('paddingLeft')-px('paddingRight'),h=wrap.clientHeight-px('paddingTop')-px('paddingBottom');
  let sh=Math.max(200,h),sw=sh*9/16;
  if(sw>w){sw=Math.max(180,w);sh=sw*16/9}
  stage.style.width=sw+'px';stage.style.height=sh+'px';
  const d=window.devicePixelRatio||1;
  cv.width=Math.round(sw*d);cv.height=Math.round(sh*d);scale=cv.width/VW;
}
const ro=new ResizeObserver(fit);ro.observe(wrap);
const wrapX=(x,w)=>((x%w)+w)%w;
