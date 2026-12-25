// Background scenery for levels 170 to 179: The Iron Deep. Sunken machines, pipes and gears.
// 170 Iron Gate: a rusted portcullis standing in the distance, gears turning beside it
function drawIronGate(){
  const x=wrapX(220-bgx*.12,VW+260)-130;ctx.fillStyle='rgba(60,70,80,.5)';
  for(let i=0;i<6;i++)ctx.fillRect(x-75+i*28,FLOOR-280,8,280);for(let k=0;k<4;k++)ctx.fillRect(x-80,FLOOR-270+k*65,160,7);
  gear(x+110,FLOOR-90,40,t*.5,'rgba(120,90,60,.5)');gear(x+160,FLOOR-150,24,-t*.83,'rgba(120,90,60,.45)');
}
// 171 Rust Pipes: long pipes crossing the water, leaking bubbles from the joints
function drawRustPipes(){
  for(let k=0;k<3;k++){const y=150+k*150;ctx.fillStyle='rgba(130,80,50,.45)';ctx.fillRect(0,y,VW,16);
    for(let j=0;j<4;j++){const x=wrapX(j*110+k*40-bgx*(.1+k*.05),VW+40)-20;ctx.fillStyle='rgba(90,55,35,.55)';ctx.fillRect(x-5,y-4,10,24);
      ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=1;for(let b=0;b<3;b++){const by=y-wrapX(t*50+b*20+j*7,70);ctx.beginPath();ctx.arc(x+Math.sin(t*4+b)*3,by,2,0,7);ctx.stroke()}}}
}
// 172 Steam Works: chimneys on the sea floor puffing clouds of steam
function drawSteamWorks(){
  for(let k=0;k<3;k++){const x=wrapX(k*130+40-bgx*.18,VW+120)-60,h=120+k*30;ctx.fillStyle='rgba(80,90,95,.55)';ctx.fillRect(x-14,FLOOR-h,28,h);ctx.fillRect(x-18,FLOOR-h,36,10);
    ctx.fillStyle='rgba(230,240,245,.22)';for(let i=0;i<4;i++){const p=wrapX(t*.5+i*.25+k*.3,1);ctx.beginPath();ctx.arc(x+Math.sin(p*6+k)*10,FLOOR-h-p*160,10+p*26,0,7);ctx.fill()}}
}
// 173 Piston Alley: giant pistons pumping up and down behind the columns
function drawPistons(){
  for(let k=0;k<4;k++){const x=wrapX(k*95-bgx*.2,VW+80)-40,u=Math.abs(Math.sin(t*2+k*1.3))*90;
    ctx.fillStyle='rgba(70,80,95,.55)';ctx.fillRect(x-22,FLOOR-80,44,80);ctx.fillStyle='rgba(150,160,175,.5)';ctx.fillRect(x-8,FLOOR-170-u,16,100+u);ctx.fillStyle='rgba(90,100,115,.6)';ctx.fillRect(x-26,FLOOR-190-u,52,22)}
}
// 174 Brass Lagoon: old brass diving helmets and portholes resting in the sand
function drawBrassLagoon(){
  for(let k=0;k<3;k++){const x=wrapX(k*140+50-bgx*.3,VW+140)-70,y=FLOOR-30;ctx.fillStyle='rgba(200,150,60,.6)';ctx.beginPath();ctx.arc(x,y,30,3.14,6.29);ctx.fill();
    ctx.fillStyle='rgba(120,190,200,.5)';ctx.beginPath();ctx.arc(x,y-12,13,0,7);ctx.fill();ctx.strokeStyle='rgba(240,200,110,.7)';ctx.lineWidth=3;ctx.stroke()}
  for(let i=0;i<4;i++){const x=wrapX(i*90+20-bgx*.1,VW),y=120+i*70;ctx.strokeStyle='rgba(220,180,90,.35)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(x,y,16,0,7);ctx.stroke()}
}
// 175 Cog Canyon: canyon walls with huge cogs set into the rock
function drawCogCanyon(){
  wall([.6,.2,.9,.4,.7,.1,.5],.2,true,50,70,'rgba(90,70,55,.5)');wall([.3,.8,.2,.6,.9,.4,.1],.2,false,40,80,'rgba(90,70,55,.5)');
  for(let k=0;k<3;k++)gear(wrapX(k*150+60-bgx*.2,VW+160)-80,FLOOR-140-k*60,30+k*12,t*(k%2?-.6:.5),'rgba(160,110,60,.45)');
}
// 176 Boiler Room: furnace doors glowing on the floor, embers rising
function drawBoiler(){
  for(let k=0;k<3;k++){const x=wrapX(k*130-bgx*.2,VW+120)-60;ctx.fillStyle='rgba(50,35,30,.7)';ctx.fillRect(x-36,FLOOR-90,72,90);
    ctx.fillStyle='rgba(255,'+(110+40*Math.sin(t*6+k)|0)+',40,.7)';ctx.beginPath();ctx.arc(x,FLOOR-40,20,3.14,6.29);ctx.lineTo(x+20,FLOOR-10);ctx.lineTo(x-20,FLOOR-10);ctx.fill()}
  ctx.fillStyle='rgba(255,150,60,.7)';for(let i=0;i<12;i++){const x=wrapX(i*31-bgx*.25+Math.sin(t+i)*8,VW),y=FLOOR-wrapX(t*50+i*47,FLOOR-SURF);ctx.fillRect(x,y,2,2)}
}
// 177 Conveyor Current: a conveyor belt along the floor carrying crates
function drawConveyor(){
  ctx.fillStyle='rgba(50,55,65,.6)';ctx.fillRect(0,FLOOR-34,VW,18);
  ctx.fillStyle='rgba(120,125,135,.6)';for(let x=-wrapX(t*80,24);x<VW;x+=24)ctx.fillRect(x,FLOOR-34,12,4);
  for(let k=0;k<4;k++){const x=wrapX(k*100-t*80-bgx*.1,VW+60)-30;ctx.fillStyle='rgba(160,110,60,.6)';ctx.fillRect(x-16,FLOOR-66,32,32);ctx.strokeStyle='rgba(90,60,30,.6)';ctx.lineWidth=2;ctx.strokeRect(x-16,FLOOR-66,32,32)}
}
// 178 Iron Foundry: a bucket pouring glowing metal, sparks flying
function drawFoundry(){
  const x=wrapX(200-bgx*.12,VW+200)-100,y=170;
  ctx.fillStyle='rgba(60,50,45,.7)';ctx.beginPath();ctx.moveTo(x-40,y-30);ctx.lineTo(x+40,y-30);ctx.lineTo(x+30,y+20);ctx.lineTo(x-30,y+20);ctx.fill();
  const g=ctx.createLinearGradient(0,y,0,FLOOR);g.addColorStop(0,'rgba(255,200,80,.7)');g.addColorStop(1,'rgba(255,90,30,.4)');ctx.fillStyle=g;ctx.fillRect(x+24+Math.sin(t*5)*2,y,10,FLOOR-y);
  ctx.fillStyle='rgba(255,220,120,.8)';for(let i=0;i<10;i++){const a=i*.63+t*3,r=wrapX(t*90+i*17,90);ctx.fillRect(x+29+Math.cos(a)*r,FLOOR-10-Math.abs(Math.sin(a))*r,2,2)}
}
// 179 The Iron Crab: a giant mechanical crab looming at the back, claw raised, eyes glowing
function drawCrabForge(){
  const x=VW*.62,y=FLOOR-120+Math.sin(t)*6;ctx.fillStyle='rgba(110,50,40,.55)';
  ctx.beginPath();ctx.ellipse(x,y,110,60,0,0,7);ctx.fill();
  ctx.strokeStyle='rgba(110,50,40,.55)';ctx.lineWidth=12;ctx.lineCap='round';for(let i=0;i<4;i++){for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(x+s*(40+i*18),y+30);ctx.lineTo(x+s*(90+i*20),y+70+Math.sin(t*2+i)*6);ctx.lineTo(x+s*(100+i*20),FLOOR);ctx.stroke()}}
  ctx.lineWidth=18;ctx.beginPath();ctx.moveTo(x-80,y-20);ctx.lineTo(x-130,y-110+Math.sin(t*1.5)*12);ctx.stroke();
  ctx.fillStyle='rgba(130,60,45,.6)';ctx.beginPath();ctx.ellipse(x-140,y-130+Math.sin(t*1.5)*12,30,18,-.6,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,210,63,'+(.5+.3*Math.sin(t*3))+')';ctx.beginPath();ctx.arc(x-24,y-50,7,0,7);ctx.arc(x+24,y-50,7,0,7);ctx.fill();
}
