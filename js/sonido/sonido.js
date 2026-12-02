/* Sonido sintetizado y música generativa del pasillo. */
/* ---------- Sonido: todo sintetizado en el navegador, sin archivos ---------- */
const AU={ctx:null,on:false};
function audioInit(){
  if(AU.ctx)return true;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
  /* en móvil, búfer de audio más grande: un poco más de retardo a cambio de que no se corte ni chisporrotee cuando el teléfono va justo */
  let ctx;try{ctx=new AC(touch||lowTier?{latencyHint:'playback'}:{latencyHint:'interactive'})}catch(e){ctx=new AC()}const sr=ctx.sampleRate;AU.ctx=ctx;AU.ahead=touch||lowTier?1.1:.45;
  const master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);AU.master=master;
  const white=ctx.createBuffer(1,sr*2,sr),wd=white.getChannelData(0);for(let i=0;i<wd.length;i++)wd[i]=Math.random()*2-1;AU.white=white;
  const brown=ctx.createBuffer(1,sr*4,sr),bd=brown.getChannelData(0);let last=0;for(let i=0;i<bd.length;i++){last=(last+.02*(Math.random()*2-1))/1.02;bd[i]=last*3.5}
  const loop=b=>{const n=ctx.createBufferSource();n.buffer=b;n.loop=true;n.start();return n};
  const filt=(type,f,q)=>{const b=ctx.createBiquadFilter();b.type=type;b.frequency.value=f;if(q)b.Q.value=q;return b};
  const gain=v=>{const g=ctx.createGain();g.gain.value=v;return g};
  /* tono de sala: aire y ventilación */
  AU.roomLP=filt('lowpass',300);AU.room=gain(.5);loop(brown).connect(AU.roomLP).connect(AU.room).connect(master);
  /* zumbido del neón */
  const nz=ctx.createOscillator();nz.type='sawtooth';nz.frequency.value=100;nz.start();
  AU.neon=gain(0);nz.connect(filt('bandpass',650,1.4)).connect(AU.neon).connect(master);
  /* proyector: motor + traqueteo de la cruz de Malta a 24 fps */
  AU.proj=gain(0);AU.proj.connect(master);
  AU.motor=ctx.createOscillator();AU.motor.type='triangle';AU.motor.frequency.value=58;AU.motor.start();AU.motor.connect(gain(.5)).connect(AU.proj);
  const gate=gain(.5);loop(white).connect(filt('bandpass',2300,2.5)).connect(gate);gate.connect(gain(.35)).connect(AU.proj);
  AU.lfo=ctx.createOscillator();AU.lfo.type='square';AU.lfo.frequency.value=24;AU.lfo.start();const lg=gain(.5);AU.lfo.connect(lg).connect(gate.gain);
  /* música de ambiente para la simulación */
  AU.padLP=filt('lowpass',1100);AU.pad=gain(0);AU.padLP.connect(AU.pad).connect(master);AU.padOsc=[];
  return true;
}
const aNow=()=>AU.ctx.currentTime;
function aSet(param,v,tc){if(AU.ctx)param.setTargetAtTime(v,aNow(),tc||.08)}
function noiseHit(f,type,dur,g,sweep){
  if(!AU.on)return;const c=AU.ctx,t=aNow(),n=c.createBufferSource();n.buffer=AU.white;
  const b=c.createBiquadFilter();b.type=type;b.frequency.setValueAtTime(f,t);if(sweep)b.frequency.exponentialRampToValueAtTime(sweep,t+dur);
  const e=c.createGain();e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+Math.min(.012,dur*.2));e.gain.exponentialRampToValueAtTime(.0001,t+dur);
  n.connect(b).connect(e).connect(AU.bus||AU.master);n.start(t,Math.random()*Math.max(0,1.9-dur));n.stop(t+dur+.05);
}
function beep(f,dur,g){if(!AU.on)return;const c=AU.ctx,t=aNow(),o=c.createOscillator(),e=c.createGain();o.frequency.value=f;
  e.gain.setValueAtTime(g,t);e.gain.setTargetAtTime(0,t+dur*.7,.01);o.connect(e).connect(AU.bus||AU.master);o.start(t);o.stop(t+dur+.1)}
function floorKind(){const c=camera.position,x=c.x,z=c.z;
  if(BSM.below)return'stone';if(MK_IN(x,z))return'concrete';if(OF_IN(x,z))return'wood';if(z<BACK)return'carpet';
  if(z>=LZ0-.05)return(Math.abs(x)<1.42&&z<LZ0+9.3)?'carpet':'marble';
  if(Math.abs(x)<=CW/2)return'carpet';const r=roomAt(x<0?-1:1,z);if(!r)return'carpet';
  return{pool:'tile',bunker:'concrete',chapel:'stone',street:'asphalt',crime:'wood',feria:'wood',para:'concrete'}[r.theme]||'carpet'}
function footstep(alt){const k=floorKind(),v=alt?1:.9;
  /* pasos grabados (Kenney, CC0); el mármol y las baldosas suenan como el hormigón pero más agudo y con su chasquido */
  {const S={carpet:'paso-carpet',wood:'paso-wood',concrete:'paso-concrete',stone:'paso-concrete',asphalt:'paso-concrete',marble:'paso-concrete',tile:'paso-concrete'}[k];
   if(S&&sndPlay(S,{g:(k==='carpet'?.5:.42)*v,rate:k==='marble'||k==='tile'?1.18:k==='stone'?.92:1,jit:.08})){if(k==='marble'||k==='tile')noiseHit(5200,'highpass',.03,.035);return}}
  if(k==='carpet'){noiseHit(alt?170:210,'lowpass',.14,.55*v);noiseHit(700,'bandpass',.04,.03)}
  else if(k==='marble'||k==='tile'){noiseHit(alt?2600:3000,'bandpass',.05,.16*v);noiseHit(alt?260:300,'lowpass',.09,.4*v);if(k==='tile')noiseHit(5200,'highpass',.03,.04)}
  else if(k==='wood'){noiseHit(alt?420:500,'bandpass',.09,.38*v,260);noiseHit(1500,'bandpass',.04,.08)}
  else if(k==='stone'||k==='concrete'||k==='asphalt'){noiseHit(alt?230:270,'lowpass',.1,.45*v);noiseHit(3600,'bandpass',.07,k==='stone'?.12:.07);if(k==='asphalt')noiseHit(6000,'highpass',.05,.03)}}
function projectorOn(){if(!AU.ctx)return;const t=aNow();AU.lfo.frequency.cancelScheduledValues(t);AU.motor.frequency.cancelScheduledValues(t);
  AU.lfo.frequency.setValueAtTime(8,t);AU.lfo.frequency.exponentialRampToValueAtTime(24,t+1.2);AU.motor.frequency.setValueAtTime(30,t);AU.motor.frequency.exponentialRampToValueAtTime(58,t+1.2);
  aSet(AU.proj.gain,.22,.3);noiseHit(3200,'bandpass',.05,.35);setTimeout(()=>noiseHit(2600,'bandpass',.06,.3),90)}
function projectorOff(slow){if(!AU.ctx)return;const t=aNow(),d=slow?3:.4;AU.lfo.frequency.cancelScheduledValues(t);AU.motor.frequency.cancelScheduledValues(t);
  AU.lfo.frequency.setValueAtTime(AU.lfo.frequency.value,t);AU.lfo.frequency.exponentialRampToValueAtTime(3,t+d);
  AU.motor.frequency.setValueAtTime(AU.motor.frequency.value,t);AU.motor.frequency.exponentialRampToValueAtTime(18,t+d);aSet(AU.proj.gain,0,d/3)}
function padStop(fade){if(!AU.ctx)return;aSet(AU.pad.gain,0,fade?fade/3:.02);const old=AU.padOsc;AU.padOsc=[];setTimeout(()=>old.forEach(o=>{try{o.stop()}catch(e){}}),(fade||.1)*1000+300)}
/* ---------- Música del pasillo: fantasía generativa, sintetizada en el navegador ---------- */
const MU={on:false};
function musicInit(){
  if(MU.ready||!AU.ctx)return;const c=AU.ctx,sr=c.sampleRate;MU.ready=true;
  MU.bus=c.createGain();MU.bus.gain.value=0;MU.bus.connect(AU.master);
  /* reverberación de sala grande: impulso de ruido con caída exponencial */
  const len=Math.floor(sr*(touch||lowTier?2.2:4.2)),ir=c.createBuffer(2,len,sr);
  for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3.2)}
  MU.rev=c.createConvolver();MU.rev.buffer=ir;const wet=c.createGain();wet.gain.value=.9;MU.rev.connect(wet).connect(MU.bus);
  /* eco suave para la cajita de música */
  MU.dly=c.createDelay(2);MU.dly.delayTime.value=.48;const fb=c.createGain();fb.gain.value=.38;const dl=c.createBiquadFilter();dl.type='lowpass';dl.frequency.value=2600;
  MU.dly.connect(dl).connect(fb).connect(MU.dly);dl.connect(MU.rev);
  MU.padLP=c.createBiquadFilter();MU.padLP.type='lowpass';MU.padLP.frequency.value=950;MU.padLP.Q.value=.4;
  const padDry=c.createGain();padDry.gain.value=.55;MU.padLP.connect(padDry).connect(MU.bus);MU.padLP.connect(MU.rev);
  MU.bell=c.createGain();MU.bell.gain.value=1;const bellDry=c.createGain();bellDry.gain.value=.35;MU.bell.connect(bellDry).connect(MU.bus);MU.bell.connect(MU.rev);MU.bell.connect(MU.dly);
  MU.next=c.currentTime+.2;MU.nextChord=c.currentTime+.1;MU.ci=0;
  setInterval(musicTick,120);
}
const mtof=m=>440*Math.pow(2,(m-69)/12);
/* Re menor con color lidio: Dm9 · Sib maj7(#11) · Fa maj7 · Do(add9)/Mi */
const CHORDS=[[38,50,57,64,65],[34,46,53,57,64],[41,53,60,64,69],[40,48,55,62,67]];
const CH_DUR=9;
function padChord(t,notes){
  const c=AU.ctx,g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+3);g.gain.setValueAtTime(.05,t+CH_DUR);g.gain.linearRampToValueAtTime(0,t+CH_DUR+3.5);g.connect(MU.padLP);
  notes.forEach((m,k)=>{for(const det of[-8,7]){const o=c.createOscillator();o.type=k===0?'triangle':'sawtooth';o.frequency.value=mtof(m);o.detune.value=det;
    const og=c.createGain();og.gain.value=k===0?1.4:.55;o.connect(og).connect(g);o.start(t);o.stop(t+CH_DUR+3.8)}});
}
function bell(t,m,v){
  const c=AU.ctx,f=mtof(m),g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+2.6);g.connect(MU.bell);
  [[1,1],[2,.32],[4.01,.08]].forEach(([r,a])=>{const o=c.createOscillator();o.type='sine';o.frequency.value=f*r;const og=c.createGain();og.gain.value=a;o.connect(og).connect(g);o.start(t);o.stop(t+2.7)});
}
function musicTick(){
  if(!AU.ctx||!MU.ready)return;const c=AU.ctx,ahead=c.currentTime+AU.ahead;
  if(!MU.on){MU.next=Math.max(MU.next,c.currentTime+.1);MU.nextChord=Math.max(MU.nextChord,c.currentTime+.1);return}
  while(MU.nextChord<ahead){padChord(MU.nextChord,CHORDS[MU.ci]);MU.cur=CHORDS[MU.ci];MU.ci=(MU.ci+1)%CHORDS.length;MU.nextChord+=CH_DUR}
  while(MU.next<ahead){
    const ch=MU.cur||CHORDS[0],tones=ch.slice(1).map(m=>m+24).concat(ch.slice(1,3).map(m=>m+36));
    if(Math.random()<.42){const m=tones[Math.floor(Math.random()*tones.length)];bell(MU.next+Math.random()*.03,m,.05+Math.random()*.05);
      if(Math.random()<.18)bell(MU.next+.25,m+(Math.random()<.5?7:12),.035)}
    MU.next+=.5;
  }
}
/* sintonía de Universo Optix: cuatro notas de campana en el mismo Re menor que la música del pasillo.
   Suena en cada cartela de cambio de sitio y al abrirse las puertas del principio: es el «sello» sonoro de la web. */
function optixJingle(v){if(!AU.on||!AU.ctx)return;musicInit();const t=aNow()+.05,k=v||1;[[74,0,.1],[81,.17,.085],[77,.34,.08],[86,.62,.11]].forEach(([m,d,g])=>bell(t+d,m,g*k))}
function musicLevel(lv){if(!MU.ready)return;MU.on=lv>.01;aSet(MU.bus.gain,lv*.85,1.4)}
