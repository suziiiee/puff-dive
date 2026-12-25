// Sound effects, made on the fly with the Web Audio API (no sound files).
function sound(type){
  if(muted)return;
  try{
    ac=ac||new (window.AudioContext||window.webkitAudioContext)();
    const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime;
    o.connect(g);g.connect(ac.destination);
    if(type==='flap'){o.type='sine';o.frequency.setValueAtTime(380,n);o.frequency.exponentialRampToValueAtTime(760,n+.09);g.gain.setValueAtTime(.07,n)}
    else if(type==='pearl'){o.type='triangle';o.frequency.setValueAtTime(880,n);o.frequency.setValueAtTime(1320,n+.07);g.gain.setValueAtTime(.08,n)}
    else if(type==='level'){o.type='triangle';[523,659,784,1047].forEach((f,i)=>o.frequency.setValueAtTime(f,n+i*.09));g.gain.setValueAtTime(.08,n);g.gain.setValueAtTime(.08,n+.3)}
    else if(type==='shield'){o.type='sine';o.frequency.setValueAtTime(300,n);o.frequency.exponentialRampToValueAtTime(1200,n+.35);g.gain.setValueAtTime(.09,n)}
    else if(type==='pop'){o.type='triangle';o.frequency.setValueAtTime(900,n);o.frequency.exponentialRampToValueAtTime(200,n+.12);g.gain.setValueAtTime(.08,n)}
    else if(type==='boom'){o.type='sawtooth';o.frequency.setValueAtTime(140,n);o.frequency.exponentialRampToValueAtTime(30,n+.5);g.gain.setValueAtTime(.14,n)}
    else if(type==='growl'){o.type='sawtooth';o.frequency.setValueAtTime(70,n);o.frequency.linearRampToValueAtTime(95,n+.5);o.frequency.linearRampToValueAtTime(60,n+.9);g.gain.setValueAtTime(.001,n);g.gain.linearRampToValueAtTime(.08,n+.3)}
    else if(type==='chomp'){o.type='square';o.frequency.setValueAtTime(220,n);o.frequency.exponentialRampToValueAtTime(70,n+.18);g.gain.setValueAtTime(.09,n)}
    else if(type==='inflate'){o.type='sine';o.frequency.setValueAtTime(180,n);o.frequency.exponentialRampToValueAtTime(520,n+.28);g.gain.setValueAtTime(.07,n)}
    else if(type==='deflate'){o.type='triangle';o.frequency.setValueAtTime(520,n);o.frequency.exponentialRampToValueAtTime(140,n+.25);g.gain.setValueAtTime(.06,n)}
    else if(type==='smash'){o.type='square';o.frequency.setValueAtTime(1600,n);o.frequency.exponentialRampToValueAtTime(500,n+.18);g.gain.setValueAtTime(.06,n)}
    else if(type==='boing'){o.type='sine';o.frequency.setValueAtTime(260,n);o.frequency.exponentialRampToValueAtTime(820,n+.12);o.frequency.exponentialRampToValueAtTime(420,n+.24);g.gain.setValueAtTime(.09,n)}
    else if(type==='ride'){o.type='triangle';[392,523,659,784].forEach((f,i)=>o.frequency.setValueAtTime(f,n+i*.07));g.gain.setValueAtTime(.08,n)}
    else if(type==='zap'){o.type='sawtooth';o.frequency.setValueAtTime(900,n);o.frequency.setValueAtTime(300,n+.05);o.frequency.setValueAtTime(1100,n+.1);o.frequency.exponentialRampToValueAtTime(200,n+.25);g.gain.setValueAtTime(.07,n)}
    else if(type==='flip'){o.type='sine';o.frequency.setValueAtTime(700,n);o.frequency.exponentialRampToValueAtTime(250,n+.15);o.frequency.exponentialRampToValueAtTime(700,n+.3);g.gain.setValueAtTime(.08,n)}
    else if(type==='point'){o.type='sine';o.frequency.setValueAtTime(660,n);g.gain.setValueAtTime(.04,n)}
    else{o.type='square';o.frequency.setValueAtTime(170,n);o.frequency.exponentialRampToValueAtTime(50,n+.3);g.gain.setValueAtTime(.06,n)}
    const end=type==='hit'?.35:type==='level'?.5:type==='shield'?.4:type==='boom'?.55:type==='growl'?.95:type==='chomp'?.22:type==='inflate'?.3:type==='deflate'?.27:type==='smash'?.2:type==='boing'?.26:type==='ride'?.34:type==='zap'?.27:type==='flip'?.32:.16;
    g.gain.exponentialRampToValueAtTime(.0001,n+end);o.start(n);o.stop(n+end+.05);
  }catch(e){}
}
