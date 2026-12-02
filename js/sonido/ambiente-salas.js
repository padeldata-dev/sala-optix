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
  const noRev=lowTier||Q==='baja';const revS=noRev?G(0):c.createConvolver();if(!noRev)revS.buffer=mkIR(touch?1.6:2.6,2.6);revS.connect(G(.6)).connect(AU.master);const revL=revS;
  /* cada sala: entrada -> filtro (apagado desde fuera) -> volumen -> salida, con envío a reverb */
  const mk=(theme,inF,send,rev)=>{const r={theme,inF,level:0,inp:G(1),lp:F('lowpass',600,.5),out:G(0),next:0,k:0,ev:{}};
    r.lp.connect(r.out).connect(AU.master);r.on=false;r.offT=0;r.out.connect(G(send)).connect(rev||revS);RA.R[theme]=r;return r};
  /* utilidades de síntesis, programadas en el tiempo t */
  const env=(t,a,peak,dec,dest)=>{const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+dec);g.connect(dest);return g};
  const noise=(t,dur,type,f,q,peak,dest,a)=>{const n=c.createBufferSource();n.buffer=AU.white;const b=F(type,f,q);n.connect(b).connect(env(t,a||.004,peak,dur,dest));n.start(t,Math.random()*1.5);n.stop(t+dur+(a||.004)+.05);return b};
  const tone=(t,f,dur,peak,dest,type,a,f2)=>{const o=c.createOscillator();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur*.8);o.connect(env(t,a||.005,peak,dur,dest));o.start(t);o.stop(t+dur+(a||.005)+.05);return o};

  /* el sonido de cada sala está en su ficha (js/salas/fichas/<tema>.js) */
  const A={c,sr,G,F,loop,lfo,mkIR,noRev,revS,revL,mk,env,noise,tone};FICHAS.forEach(f=>{if(f.sonido)f.sonido(A)});

  setInterval(()=>{if(!AU.on)return;const t0=c.currentTime,ah=t0+(touch||lowTier?.9:.35);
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
