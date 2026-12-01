/* Ambiente sonoro de cada sala temática. */
/* ---------- Ambiente sonoro de cada sala temática (sintetizado, sin archivos) ---------- */
const RA={ready:false,R:{}};
function roomAudioInit(){
  if(RA.ready||!AU.ctx)return;RA.ready=true;const c=AU.ctx,sr=c.sampleRate;
  const G=v=>{const g=c.createGain();g.gain.value=v;return g};
  const F=(type,f,q)=>{const b=c.createBiquadFilter();b.type=type;b.frequency.value=f;if(q)b.Q.value=q;return b};
  const loop=buf=>{const n=c.createBufferSource();n.buffer=buf;n.loop=true;n.start(c.currentTime,Math.random()*1.5);return n};
  const lfo=(f,amt,target,type)=>{const o=c.createOscillator();o.type=type||'sine';o.frequency.value=f;const g=G(amt);o.connect(g).connect(target);o.start();return o};
  const mkIR=(sec,dec)=>{const len=Math.floor(sr*sec),ir=c.createBuffer(2,len,sr);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,dec)}return ir};
  /* una sola reverb para todas las salas (en móviles modestos, sin reverb) */
  const noRev=lowTier||Q==='baja';const revS=noRev?G(0):c.createConvolver();if(!noRev)revS.buffer=mkIR(2.6,2.6);revS.connect(G(.6)).connect(AU.master);const revL=revS;
  /* cada sala: entrada -> filtro (apagado desde fuera) -> volumen -> salida, con envío a reverb */
  const mk=(theme,inF,send,rev)=>{const r={theme,inF,level:0,inp:G(1),lp:F('lowpass',600,.5),out:G(0),next:0,k:0,ev:{}};
    r.lp.connect(r.out).connect(AU.master);r.on=false;r.offT=0;r.out.connect(G(send)).connect(rev||revS);RA.R[theme]=r;return r};
  /* utilidades de síntesis, programadas en el tiempo t */
  const env=(t,a,peak,dec,dest)=>{const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+dec);g.connect(dest);return g};
  const noise=(t,dur,type,f,q,peak,dest,a)=>{const n=c.createBufferSource();n.buffer=AU.white;const b=F(type,f,q);n.connect(b).connect(env(t,a||.004,peak,dur,dest));n.start(t,Math.random()*1.5);n.stop(t+dur+(a||.004)+.05);return b};
  const tone=(t,f,dur,peak,dest,type,a,f2)=>{const o=c.createOscillator();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur*.8);o.connect(env(t,a||.005,peak,dur,dest));o.start(t);o.stop(t+dur+(a||.005)+.05);return o};

  /* Comitiva Real: fiesta en la piscina — música de baile y agua */
  {const r=mk('pool',5200,.15);const bpm=122,st=60/bpm/2;r.st=st;
    const w=G(.0);loop(AU.white).connect(F('bandpass',420,.8)).connect(w).connect(r.inp);w.gain.value=.05;lfo(.23,.035,w.gain);
    const BASS=[33,33,29,29,36,36,31,31];
    r.tick=(t0,ah)=>{while(r.next<ah){const t=Math.max(r.next,t0),k=r.k%16;
      if(k%4===0)tone(t,150,.22,.75,r.inp,'sine',.002,42);
      if(k%4===2)noise(t,.05,'highpass',7500,0,.09,r.inp);
      if(k%8===4)noise(t,.14,'bandpass',1600,1.2,.22,r.inp);
      if(k%2===0){const m=BASS[(r.k>>3)%8]+12,o=c.createOscillator();o.type='sawtooth';o.frequency.value=mtof(m);const lp=F('lowpass',380,6);o.connect(lp).connect(env(t,.005,.16,st*1.6,r.inp));o.start(t);o.stop(t+st*2)}
      if(k===0&&Math.random()<.5)[0,3,7].forEach(iv=>tone(t+st*2,mtof(BASS[(r.k>>3)%8]+36+iv),st*3,.035,r.inp,'square',.01));
      r.k++;r.next=t+st}}}
  /* Anatolli: búnker — zumbido eléctrico, ventilación, radio con morse y explosiones lejanas */
  {const r=mk('bunker',9000,.3);
    const hum=c.createOscillator();hum.type='sawtooth';hum.frequency.value=50;hum.start();hum.connect(F('lowpass',220,1)).connect(G(.05)).connect(r.inp);
    loop(AU.white).connect(F('lowpass',520,.7)).connect(G(.09)).connect(r.inp);
    r.ev={radio:0,boom:6};
    r.tick=(t0,ah)=>{if(t0<r.ev.radio)return void 0;
      if(t0>=r.ev.radio){const t=t0+.05;noise(t,1.2+Math.random(),'bandpass',1900,1.5,.05,r.inp,.08);
        let tt=t+1.6;const n=4+Math.floor(Math.random()*8);for(let i=0;i<n;i++){const d=Math.random()<.4?.24:.08;tone(tt,720,d,.05,r.inp,'sine',.004);tt+=d+.09}
        r.ev.radio=t0+7+Math.random()*7}}
    r.boomTick=t0=>{if(t0>=r.ev.boom){r.lastBoom=t0;noise(t0+.05,2.6,'lowpass',110,.7,.7,r.inp,.04);tone(t0+.05,48,1.4,.35,r.inp,'sine',.01,30);r.ev.boom=t0+16+Math.random()*16}}}
  /* Eucaristía Fatal: capilla — coro lejano y campana */
  {const r=mk('chapel',7000,.9,revL);const CH=[[50,57,62,65],[48,55,60,64],[46,53,58,62],[45,52,57,60]];r.ci=0;r.ev={chord:0,bell:8};
    const formant=dest=>{const a=F('bandpass',780,7),b=F('bandpass',1150,9),o=G(1);o.connect(a).connect(dest);o.connect(b).connect(dest);return o};
    r.tick=(t0,ah)=>{
      if(t0>=r.ev.chord){const t=t0+.05,dur=8.5,f=formant(r.inp);
        CH[r.ci].forEach(m=>{for(const det of[-9,6]){const o=c.createOscillator();o.type='sawtooth';o.frequency.value=mtof(m);o.detune.value=det;
          const vib=c.createOscillator();vib.frequency.value=4.6+Math.random();const vg=G(6);vib.connect(vg).connect(o.detune);vib.start(t);vib.stop(t+dur+4);
          const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+2.6);g.gain.setValueAtTime(.05,t+dur);g.gain.linearRampToValueAtTime(0,t+dur+3.5);
          o.connect(g).connect(f);o.start(t);o.stop(t+dur+3.8)}});
        r.ci=(r.ci+1)%CH.length;r.ev.chord=t0+dur}
      if(t0>=r.ev.bell){const t=t0+.05,f0=98;[[1,.5],[2.0,.25],[2.76,.18],[5.4,.08]].forEach(([k,a])=>tone(t,f0*k,6/k+1.5,a*.35,r.inp,'sine',.004));r.ev.bell=t0+22+Math.random()*14}}}
  /* Hermanos Hellsing: calle de noche — lluvia, viento, perros y algún coche */
  {const r=mk('street',9000,.25);
    loop(AU.white).connect(F('highpass',1400,.5)).connect(F('lowpass',8000,.5)).connect(G(.09)).connect(r.inp);
    const wind=G(.04);loop(AU.white).connect(F('bandpass',320,1.4)).connect(wind).connect(r.inp);lfo(.07,.035,wind.gain);
    r.ev={dog:3,car:12};
    r.tick=(t0,ah)=>{
      for(let i=0;i<2;i++)if(Math.random()<.7)noise(t0+Math.random()*.1,.012,'bandpass',2500+Math.random()*4000,3,.03+Math.random()*.04,r.inp);
      if(t0>=r.ev.dog){const dist=F('lowpass',1300,.7);dist.connect(r.inp);let t=t0+.05;const n=2+Math.floor(Math.random()*3),p=.8+Math.random()*.5;
        for(let i=0;i<n;i++){const o=c.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(480*p,t);o.frequency.exponentialRampToValueAtTime(240*p,t+.14);
          o.connect(F('bandpass',950*p,2.2)).connect(env(t,.01,.32,.16,dist));o.start(t);o.stop(t+.25);noise(t,.1,'bandpass',1400,1,.08,dist);t+=.28+Math.random()*.2}
        r.ev.dog=t0+9+Math.random()*14}
      if(t0>=r.ev.car){const t=t0+.05,n=c.createBufferSource();n.buffer=AU.white;n.loop=true;const b=F('lowpass',260,.8);const g=c.createGain();
        g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+2.2);g.gain.linearRampToValueAtTime(0,t+4.6);b.frequency.setValueAtTime(260,t);b.frequency.linearRampToValueAtTime(900,t+2.2);b.frequency.linearRampToValueAtTime(240,t+4.6);
        n.connect(b).connect(g).connect(r.inp);n.start(t);n.stop(t+4.8);r.ev.car=t0+24+Math.random()*20}}}
  /* El Triángulo Azul: escena del crimen — sirenas lejanas, reloj y tensión */
  {const r=mk('crime',8000,.3);
    for(const f of[55,58.3]){const o=c.createOscillator();o.frequency.value=f;o.start();o.connect(G(.035)).connect(r.inp)}
    loop(AU.white).connect(F('lowpass',160,.7)).connect(G(.12)).connect(r.inp);
    r.ev={tick:0,siren:4,radio:10};r.alt=false;
    r.tick=(t0,ah)=>{
      if(t0>=r.ev.tick){r.alt=!r.alt;noise(t0+.02,.012,'bandpass',r.alt?3800:3100,6,.1,r.inp);r.ev.tick=Math.max(r.ev.tick+1,t0)}
      if(t0>=r.ev.siren){const t=t0+.05,dur=9,o=c.createOscillator();o.type='triangle';o.frequency.setValueAtTime(560,t);for(let k=0;k<5;k++){o.frequency.linearRampToValueAtTime(1150,t+k*1.8+.9);o.frequency.linearRampToValueAtTime(560,t+k*1.8+1.8)}
        const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.06,t+3);g.gain.linearRampToValueAtTime(0,t+dur);
        o.connect(F('lowpass',1100,.7)).connect(g).connect(r.inp);o.start(t);o.stop(t+dur+.1);r.ev.siren=t0+16+Math.random()*14}
      if(t0>=r.ev.radio){const t=t0+.05;noise(t,.08,'bandpass',2000,1,.08,r.inp);noise(t+.12,.6,'bandpass',1500,2,.03,r.inp,.02);tone(t+.8,1250,.07,.04,r.inp,'square');tone(t+.9,1250,.07,.04,r.inp,'square');r.ev.radio=t0+11+Math.random()*12}}}
  /* Manolita en Feria: caseta — sevillanas con guitarra, palmas y castañuelas, y bullicio */
  {const r=mk('feria',4200,.2);const beat=.36;
    const crowd=G(.07);loop(AU.white).connect(F('bandpass',520,.6)).connect(crowd).connect(r.inp);lfo(.31,.03,crowd.gain);lfo(.13,.025,crowd.gain);
    const PROG=[[57,64,69,72,76],[55,62,67,71,74],[53,60,65,69,72],[52,59,64,68,71]];   /* La m · Sol · Fa · Mi */
    const pluck=(t,m,a)=>{const o=c.createOscillator();o.type='triangle';o.frequency.value=mtof(m);const o2=c.createOscillator();o2.type='sawtooth';o2.frequency.value=mtof(m)*1.003;
      const lp=F('lowpass',2400,1);lp.frequency.setValueAtTime(3200,t);lp.frequency.exponentialRampToValueAtTime(700,t+.4);const e=env(t,.002,a,.7,r.inp);
      o.connect(lp);o2.connect(G(.3)).connect(lp);lp.connect(e);o.start(t);o2.start(t);o.stop(t+.8);o2.stop(t+.8)};
    r.tick=(t0,ah)=>{while(r.next<ah){const t=Math.max(r.next,t0),k=r.k%12,ch=PROG[Math.floor(r.k/3)%4];
      const accent=k%3===0;ch.forEach((m,i)=>pluck(t+i*(accent?.012:.02),m-12,accent?.09:.055));
      noise(t,.06,'bandpass',1300,1.5,accent?.2:.12,r.inp);
      if(Math.random()<.6){noise(t+beat*.5,.025,'bandpass',2600,4,.08,r.inp);noise(t+beat*.66,.025,'bandpass',2900,4,.07,r.inp)}
      r.k++;r.next=t+beat}}}

  setInterval(()=>{if(!AU.on)return;const t0=c.currentTime,ah=t0+.35;
    for(const k in RA.R){const r=RA.R[k];if(r.level<.004){r.next=0;continue}r.tick(t0,ah);if(r.boomTick)r.boomTick(t0)}},100);
}
/* cuánto se oye cada sala según dónde estés: dentro, del todo; en el pasillo, lo que se escapa por su puerta */
function updateRoomAudio(){
  if(!RA.ready)return;const x=curPos.x,z=curPos.z,ax=Math.abs(x),sd=x<0?-1:1;let inside=0;
  ROOMS.forEach(r=>{const R=RA.R[r.theme];if(!R)return;let w=0,clear=0;
    if(mode!=='play'&&z>BACK&&z<LZ0+1){
      if(ax>CW/2&&r.s===sd&&z>=r.z0&&z<=r.z1){w=1;clear=1;inside=1}
      else if(ax<=CW/2+.2){const d=Math.hypot(r.s*CW/2-x,r.dzc-z);w=.45*Math.exp(-d/3.2);if(w<.06)w=0}}
    const now=performance.now();
    if(w>.002){if(!R.on){R.inp.connect(R.lp);R.on=true}R.offT=0}
    else if(R.on){if(!R.offT)R.offT=now+2500;else if(now>R.offT){try{R.inp.disconnect(R.lp)}catch(e){}R.on=false;R.offT=0}}
    R.level=w;aSet(R.out.gain,w,.35);aSet(R.lp.frequency,clear?R.inF:450+1100*w,.35)});
  return inside;
}
