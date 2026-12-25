// Menus and controls: the start/pause/game-over cards, level picker, pause and
// restart, and tap/keyboard/mute handling.
let pauseWhy='pause',lvPage=null,helpOpen=false; // lvPage: which 20 levels the picker shows (null = the page with the chosen level)

function lvButtons(){
  const per=20,pages=Math.ceil(LV.length/per),pg=lvPage??Math.floor((startLv-1)/per);
  const tabs=pages<2?'':'<div class="tabs" role="group" aria-label="Level pages">'+Array.from({length:pages},(_,p)=>'<button type="button" data-pg="'+p+'" aria-pressed="'+(p===pg)+'">'+(p*per+1)+'–'+Math.min(LV.length,(p+1)*per)+'</button>').join('')+'</div>';
  return '<div class="lvl">Start at level</div>'+tabs+'<div class="lv" role="group" aria-label="Start level">'+LV.slice(pg*per,(pg+1)*per).map((l,j)=>{
    const n=pg*per+j+1,locked=n>unlocked;
    return '<button type="button" data-lv="'+n+'" aria-pressed="'+(n===startLv)+'" aria-label="Level '+n+': '+l.n+(locked?' (locked)':'')+'"'+(locked?' disabled title="Clear level '+(n-1)+' to unlock"':' title="'+l.n+'"')+'>'+n+'</button>';
  }).join('')+'</div>';
}
const HELP=['<b>Tap</b> to swim up. Tap fast to climb faster.',
  '<b>Hold</b> to puff up big: you sink slowly and smash bottles (+3), but you\'re wider. The bar over the fish shows puff left.',
  'Pearls +2. Every 5 pearls changes your colour.','Heart bubble: a 10-second shield (one per level).',
  'Turtles give a free ride. Land on jellyfish to bounce. Currents push you up or down.',
  'Anchors swing, clams snap shut, red-thorn coral closes in and eels shoot out: watch their timing.',
  'Bombs on levels 21–34. A shark hunts on 35–50: swim out of the red lane! The water flows faster from 51.',
  'From 130: octopus ink hides gaps, electric gaps spark on one side, whirlpools and vents push you, and purple flip gates turn gravity over (tap to swim down). Bosses on 139, 149, 159 and 169: dodge the red lane.',
  'From 170: iron crushers slam the gap shut on a beat, star wheels spin in open water, and from 190 the lights go out (follow the glowing gap edges). More bosses on 179, 189 and 199.',
  'Pass 10 gaps to clear a level. You have 3 lives.','Keyboard: Space or ↑ to swim, P to pause, R to restart.'];
function showCard(){
  card.classList.toggle('help',helpOpen);
  if(helpOpen){
    card.innerHTML='<h2>How to play</h2><ul>'+HELP.map(s=>'<li>'+s+'</li>').join('')+'</ul><button type="button" id="go" data-act="back">Got it</button>';
  }else if(mode==='ready'){
    card.innerHTML='<h2>Ready to dive?</h2><p>Tap to swim up. Hold to puff up big and smash bottles. Pass '+GOAL+' gaps to clear a level.</p>'+lvButtons()+'<div class="row"><button type="button" class="alt" data-act="help">How to play</button><button type="button" id="go">Start</button></div>';
  }else if(mode==='paused'){
    const r=pauseWhy==='restart';
    card.innerHTML='<h2>'+(r?'Start over?':'Paused')+'</h2><p>'+(r?'This run ends here (score '+score+', level '+level+'). Pick where to start.':'Your run is on hold: score '+score+', level '+level+'.')+'</p>'+lvButtons()+
      '<div class="row">'+(r?'<button type="button" class="alt" data-act="resume">Keep swimming</button><button type="button" id="go" data-act="restart">Restart</button>':'<button type="button" class="alt" data-act="restart">Restart</button><button type="button" id="go" data-act="resume">Keep swimming</button>')+'</div>';
  }else if(lives>0&&replays(deathBy)){
    card.innerHTML='<h2>'+(deathBy==='shark'?'Chomp!':'Boom!')+'</h2><p>'+(deathBy==='shark'?'The shark caught you! Swim out of its way faster.':'You touched a bomb!')+' Level '+level+' starts again from the first gap. You have '+lives+(lives>1?' lives':' life')+' left.</p><div class="nums"><div>Score<b>'+score+'</b></div><div>Level<b>'+level+'</b></div><div>Pearls<b>'+pearls+'</b></div></div><div class="row"><button type="button" class="alt" data-act="restart">Restart</button><button type="button" id="go">Replay level</button></div>';
  }else if(lives>0){
    card.innerHTML='<h2>One more try!</h2><p>You have '+lives+(lives>1?' lives':' life')+' left. Carry on from here with your score, level and pearls.</p><div class="nums"><div>Score<b>'+score+'</b></div><div>Level<b>'+level+'</b></div><div>Pearls<b>'+pearls+'</b></div></div><div class="row"><button type="button" class="alt" data-act="restart">Restart</button><button type="button" id="go">Continue</button></div>';
  }else{
    card.innerHTML='<h2>'+(deathBy==='bomb'?'Boom!':deathBy==='shark'?'Chomp!':'Washed up!')+'</h2>'+(replays(deathBy)?'<p>'+(deathBy==='shark'?'The shark got you.':'A bomb got you.')+' Swim again starts at level '+level+'.</p>':'')+'<div class="nums"><div>Score<b>'+score+'</b></div><div>Level<b>'+level+'</b></div><div>Pearls<b>'+pearls+'</b></div><div>Best<b>'+best+'</b></div></div>'+(newBest?'<div class="new">New best</div><br>':'')+lvButtons()+'<button type="button" id="go">Swim again</button>';
  }
  card.hidden=false;
  card.querySelectorAll('.row button,#go').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const a=b.dataset.act;a==='resume'?resume():a==='restart'?restartRun():a==='help'?(helpOpen=true,showCard()):a==='back'?(helpOpen=false,showCard()):flap()}));
  card.querySelectorAll('[data-lv]').forEach(b=>b.addEventListener('click',e=>{
    e.stopPropagation();startLv=+b.dataset.lv;try{localStorage.setItem('puffdive-start',startLv)}catch(e){}
    card.querySelectorAll('[data-lv]').forEach(x=>x.setAttribute('aria-pressed',x===b));
    if(mode==='ready')reset(startLv);
  }));
  card.querySelectorAll('[data-pg]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();lvPage=+b.dataset.pg;showCard()}));
}

function pause(why){if(mode!=='play')return;mode='paused';pauseWhy=why;showCard()}
function resume(){if(mode!=='paused')return;lvPage=null;mode='play';card.hidden=true;inv=Math.max(inv,.8)}
function restartRun(){reset(startLv);mode='ready';card.hidden=true;flap()}
function askRestart(){
  if(mode==='play')pause('restart');
  else if(mode==='paused'&&pauseWhy!=='restart'){pauseWhy='restart';showCard()}
  else if(mode==='dead'&&deadT>=.5)restartRun();
}

stage.addEventListener('pointerdown',e=>{if(e.target.closest('button,.card.help'))return;e.preventDefault();press()});
window.addEventListener('pointerup',release);window.addEventListener('pointercancel',release);window.addEventListener('blur',release);
stage.addEventListener('contextmenu',e=>e.preventDefault()); // a long press on a phone shouldn't open a menu
window.addEventListener('keydown',e=>{
  if(helpOpen&&(e.code==='Space'||e.code==='Escape'||e.code==='Enter')){e.preventDefault();helpOpen=false;showCard();return}
  if(e.code==='Space'||e.code==='ArrowUp'||e.code==='KeyW'){e.preventDefault();if(!e.repeat)press()}
  else if(e.code==='Escape'||e.code==='KeyP'){mode==='paused'?resume():pause('pause')}
  else if(e.code==='KeyR'&&!e.repeat)askRestart();
});
window.addEventListener('keyup',e=>{if(e.code==='Space'||e.code==='ArrowUp'||e.code==='KeyW')release()});
document.getElementById('restart').addEventListener('click',askRestart);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause('pause')});
// phones turned sideways show a "turn upright" message (see #rotate in style.css), so pause the run
const sideways=matchMedia('(orientation:landscape) and (max-height:500px) and (pointer:coarse)');
sideways.addEventListener?.('change',()=>{if(sideways.matches)pause('pause')});
muteBtn.addEventListener('click',()=>{muted=!muted;muteBtn.textContent=muted?'Sound off':'Sound on';muteBtn.setAttribute('aria-pressed',muted);try{localStorage.setItem('puffdive-muted',muted?'1':'0')}catch(e){}});
