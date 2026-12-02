/* Efectos de sonido extra: interfaz, puertas, oficinas, laboratorio y zombis. */
/* ---------- EFECTOS DE SONIDO EXTRA: interfaz, puertas, taquilla, mapa, apuntar, oficinas, laboratorio y zombis ---------- */
const SFX={
  tone(f,dur,g,type,f2,dl){if(!AU.on)return;const c=AU.ctx,t=aNow()+(dl||0),o=c.createOscillator(),e=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
    e.gain.setValueAtTime(.0001,t);e.gain.linearRampToValueAtTime(g,t+.008);e.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(e).connect(AU.bus||AU.master);o.start(t);o.stop(t+dur+.05)},
  ui(open){if(!AU.on)return;noiseHit(open?2600:1900,'bandpass',.035,.12);SFX.tone(open?880:660,.07,.025,'triangle')},
  tick(){if(!AU.on)return;noiseHit(5200,'highpass',.012,.05)},
  door(){if(!AU.on)return;noiseHit(420,'bandpass',.5,.28,180);noiseHit(150,'lowpass',.35,.45,60);setTimeout(()=>{noiseHit(900,'bandpass',.07,.25);noiseHit(120,'lowpass',.25,.5,50)},420)},
  whoosh(){if(!AU.on)return;noiseHit(300,'bandpass',.55,.22,2400)},
  paper(){if(!AU.on)return;for(let i=0;i<4;i++)setTimeout(()=>noiseHit(2500+Math.random()*2500,'bandpass',.05+Math.random()*.05,.1),i*55)},
  ticket(n){if(!AU.on)return;for(let i=0;i<8+n*3;i++)setTimeout(()=>noiseHit(3200+Math.random()*600,'bandpass',.02,.12),i*32);setTimeout(()=>{noiseHit(4500,'highpass',.12,.18,1800);SFX.tone(1318,.12,.04,'triangle');SFX.tone(1760,.18,.04,'triangle',0,.09)},(8+n*3)*32+60)},
  photo(){if(!AU.on)return;noiseHit(1800,'bandpass',.12,.12,900)},
  hit(head){if(!AU.on)return;noiseHit(6000,'highpass',.03,.18);if(head)SFX.tone(1760,.09,.05,'square',2200)},
  kill(){if(!AU.on)return;SFX.tone(220,.18,.08,'triangle',90);noiseHit(240,'lowpass',.3,.4,70)},
  beat(){if(!AU.on)return;SFX.tone(62,.14,.25,'sine',45);SFX.tone(58,.12,.18,'sine',42,.17)},
  shuffle(v){if(!AU.on)return;noiseHit(600+Math.random()*300,'lowpass',.22+Math.random()*.1,.12*v,200)},
  bubble(v){if(!AU.on)return;SFX.tone(300+Math.random()*500,.08,.03*v,'sine',900+Math.random()*600)}};
/* ambiente de las oficinas: zumbido del ventilador y alguien tecleando a ratos */
const OFA={g:null,t:0,typ:0};
function updateOfficeAmb(t){if(!AU.on||!AU.ctx)return;const c=AU.ctx;
  if(!OFA.g){OFA.g=c.createGain();OFA.g.gain.value=0;OFA.g.connect(AU.master);const n=c.createBufferSource();n.buffer=AU.white;n.loop=true;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=380;
    const am=c.createGain();am.gain.value=.6;const lfo=c.createOscillator();lfo.frequency.value=6.5;const lg=c.createGain();lg.gain.value=.25;lfo.connect(lg).connect(am.gain);lfo.start();n.connect(lp).connect(am).connect(OFA.g);n.start()}
  aSet(OFA.g.gain,ofIn&&mode==='explore'?.05:0,.5);
  if(ofIn&&t>OFA.t){if(OFA.typ>0){OFA.typ--;OFA.t=t+.07+Math.random()*.12;noiseHit(2600+Math.random()*1800,'bandpass',.025,.05+Math.random()*.04)}else{OFA.typ=Math.random()<.5?8+Math.random()*20|0:0;OFA.t=t+2+Math.random()*5}}}
/* laboratorio del sótano: burbujas cerca del tanque */
let labBubT=0;
function updateLabAmb(t){if(!AU.on||!BSM.below||t<labBubT)return;labBubT=t+.15+Math.random()*.5;const [wx,wz]=bsLocal(LAB.x,LAB.z),d=Math.hypot(P.x-wx,P.z-wz);if(d<7)SFX.bubble(Math.max(0,1-d/7))}
/* zombis: pasos arrastrados cerca y latido con poca vida */
let zShufT=0,zBeatT=0;
function updateZmAmb(t){if(ZM.state!=='on'||!AU.on)return;
  if(t>zShufT){zShufT=t+.35+Math.random()*.3;let best=99;for(const z of ZM.zs)if(z.state!=='dead'&&z.moving){const d=Math.hypot(z.x-P.x,z.z-P.z);if(d<best)best=d}if(best<6)SFX.shuffle(1-best/6)}
  const MX=ZM.maxHp||100;if(ZM.hp<MX*.45&&t>zBeatT){zBeatT=t+(ZM.hp<MX*.25?.55:.85);SFX.beat()}}
