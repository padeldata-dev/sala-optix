/* Tour cinematográfico: planos, bandas negras y música épica. */
/* ---------- TOUR CINEMATOGRÁFICO: recorrido guiado con bandas negras y música épica ---------- */
const TOUR={on:false,t:0,i:0,zone:null,g:null,prevMode:'corridor',shots:null};
const tv3=(x,y,z)=>new THREE.Vector3(x,y,z);
function tourShots(){const R=t=>Rf(t),bz=zl=>HZ1+LZ1+CL2-zl,fl=z=>floorAt(z),mk=(x,y,z)=>tv3(MX+x,FY+y,MZ+z),lb=(x,y,z)=>tv3(-x,BASE_Y+y,bz(z));
  const feria=R('feria'),crime=R('crime'),chapel=R('chapel'),fu=u=>CW/2+u;
  return[
  {d:7.5,p:[tv3(0,FY+5.2,LZ1-.8),tv3(0,FY+2.1,LZ1-5.5)],l:[tv3(0,FY+2.6,LZ0+2),tv3(0,FY+1.7,LZ0)],k:'Optix Studio presenta',ti:''},
  {d:6.5,p:[tv3(-6.8,FY+1.45,LZ0+5.2),tv3(6.8,FY+1.45,LZ0+5.2)],l:[tv3(-4.5,FY+1.4,LZ0+.8),tv3(4.5,FY+1.4,LZ0+.8)]},
  /* taquilla de cine */
  {d:5.5,p:[tv3(-2.9,FY+1.75,LZ0+4.4),tv3(-4.3,FY+1.6,LZ0+2.9)],l:[tv3(-5.3,FY+1.55,LZ0+.6),tv3(-5.6,FY+1.5,LZ0+.6)],k:'El vestíbulo',ti:''},
  /* tragaperras y máquina de cromos */
  {d:4.5,p:[tv3(-5.7,FY+1.55,LZ0+8.0),tv3(-6.2,FY+1.45,LZ0+7.1)],l:[tv3(-8.5,FY+1.5,LZ0+5.9),tv3(-8.5,FY+1.45,LZ0+6.1)]},
  {d:4.5,p:[tv3(-1.9,FY+1.65,LZ1-3.8),tv3(-2.8,FY+1.5,LZ1-2.5)],l:[tv3(-3.2,FY+1.35,LZ1-.4),tv3(-3.2,FY+1.25,LZ1-.4)]},
  {d:5,p:[tv3(-1.5,FY+1.15,LZ0+2.6),tv3(-2.45,FY+1.6,LZ0+1.55)],l:[tv3(-3.15,FY+1.75,LZ0+.55),tv3(-3.15,FY+1.8,LZ0+.55)],k:'El Triángulo Azul',ti:'en mármol'},
  {d:6.5,p:[tv3(0,FY+1.6,LZ0+.8),tv3(0,FY+1.55,LZ0-9.5)],l:[tv3(0,FY+1.5,LZ0-8),tv3(0,FY+1.5,LZ0-18)],k:'',ti:'El universo Optix'},
  /* capilla: el altar */
  {d:6.5,p:[tv3(-fu(3),FY+2.4,chapel.z0+1.0),tv3(-fu(3),FY+1.6,chapel.z0+3.6)],l:[tv3(-fu(3),FY+1.3,chapel.z0+7.4),tv3(-fu(3),FY+1.4,chapel.z0+7.4)]},
  /* feria: travelling suave hacia la barra (antes la cámara pasaba por encima de su punto de mira y daba un giro brusco) */
  {d:6,p:[tv3(fu(.9),FY+1.75,feria.z0+1.3),tv3(fu(1.9),FY+1.45,feria.z0+3.7)],l:[tv3(fu(3.4),FY+1.7,feria.z0+7.1),tv3(fu(3.0),FY+1.4,feria.z0+6.9)],k:'Salas temáticas',ti:''},
  {d:5,p:[tv3(-(CW/2+1.0),FY+1.55,crime.z0+1.1),tv3(-(CW/2+1.0),FY+1.55,crime.z0+6.4)],l:[tv3(-(CW/2+5.6),FY+1.6,crime.z0+1.8),tv3(-(CW/2+5.6),FY+1.6,crime.z0+6.8)]},
  {d:8.5,p:[tv3(0,fl(FRONT+4)+1.9,FRONT+4.2),tv3(0,fl(BACK-1.2)+3.4,BACK-1.2)],l:[tv3(0,SY,SZ),tv3(0,SY-.2,SZ)],k:'',ti:'La sala'},
  {d:5.5,p:[tv3(-W/2+1.4,fl(0)+2.5,0),tv3(W/2-1.4,fl(0)+2.5,0)],l:[tv3(-2.5,SY-.6,SZ),tv3(2.5,SY-.6,SZ)]},
  /* detrás de las cámaras: el set de rodaje */
  {d:6.5,p:[mk(-3.7,1.75,3.5),mk(-3.0,1.5,2.5)],l:[mk(-1.3,1.0,.2),mk(-1.15,.95,0)],k:'Detrás de las cámaras',ti:''},
  {d:7,zone:'office',p:[tv3(OX-4.6,FY+2.7,OZ-5.8),tv3(OX+.6,FY+1.45,OZ-1.2)],l:[tv3(OX+1.5,FY+1.3,OZ+4.5),tv3(OX+3.6,FY+1.4,OZ+5.2)],k:'Optix Studio',ti:'donde nace lo próximo'},
  {d:7,zone:'base',p:[tv3(0,BASE_Y+1.45,bz(BZ0+7.2)),tv3(0,BASE_Y+1.6,bz(BZ0+2.6))],l:[tv3(0,BASE_Y+1.6,bz(BZ0)),tv3(0,BASE_Y+1.75,bz(BZ0))],k:'',ti:'¿Te atreves a bajar?'},
  /* el tanque del sujeto 67 */
  {d:6,zone:'base',p:[lb(LAB.x+2.6,1.9,LAB.z+2.4),lb(LAB.x+1.5,1.55,LAB.z+1.6)],l:[lb(LAB.x,1.7,LAB.z),lb(LAB.x,1.6,LAB.z)],k:'Experimento Nº 67',ti:''},
  {d:6,p:[tv3(0,FY+2.0,LZ1-4.5),tv3(0,FY+3.4,LZ1-1.2)],l:[tv3(0,FY+1.7,LZ0),tv3(0,FY+2.2,LZ0)],k:'',ti:'Universo Optix',end:true}]}
const sstep=x=>x<=0?0:x>=1?1:x*x*x*(x*(x*6-15)+10);
const TOUR_K=.76;
function tourStart(){track('tour');if(TOUR.on||mode==='play')return;closeMenu();if(exploreOn)stopExplore();
  TOUR.shots=tourShots().map(s=>(s.d=Math.max(4,s.d*TOUR_K),s));/* tour breve: unos 80 s */TOUR.on=true;TOUR.t=0;TOUR.i=-1;TOUR.prevMode=mode;setMode('tour');document.body.classList.add('touring');$('tourUI').hidden=false;
  requestAnimationFrame(()=>$('tourUI').classList.add('on'));
  MODELS.forEach(m=>{if(!m.state&&gltfL)loadModel(m)});                    /* que todo esté cargado cuando pase la cámara */
  if(!AU.on)setSound(true);tourMusic()}
function tourStop(){if(!TOUR.on)return;TOUR.on=false;TOUR.zone=null;$('tourUI').classList.remove('on');document.body.classList.remove('touring');
  setTimeout(()=>{if(!TOUR.on)$('tourUI').hidden=true},700);$('tourT').classList.remove('on');
  if(TOUR.g&&AU.ctx){aSet(TOUR.g.gain,0,.4);const g=TOUR.g;setTimeout(()=>{try{g.disconnect()}catch(e){}},2500)}TOUR.g=null;
  prog=0;focus=null;focusSt=null;yaw=yawT=pitch=pitchT=0;curPos.set(0,4.26,ZS+1.6);curLook.set(0,4.12,ZS-8);setMode('corridor');document.body.classList.remove('moved')}
function updateTour(dt){TOUR.t+=dt;let t=TOUR.t,i=0;const S=TOUR.shots;while(i<S.length&&t>S[i].d){t-=S[i].d;i++}
  if(i>=S.length){tourStop();return}
  const s=S[i];if(i!==TOUR.i){TOUR.i=i;TOUR.zone=s.zone||null;const tt=$('tourT');tt.classList.remove('on');
    if(i>0)SFX.whoosh();if(s.k||s.ti){$('tourK').textContent=s.k||'';$('tourH').textContent=s.ti||'';tt.classList.toggle('big',!!s.end);setTimeout(()=>{if(TOUR.i===i)tt.classList.add('on')},s.end?1200:700);setTimeout(()=>{if(TOUR.i===i)tt.classList.remove('on')},(s.d-1)*1000)}}
  const e=sstep(t/s.d),f=Math.max(0,1-t/.5,s.end?0:(t-(s.d-.45))/.45);$('tourFade').style.opacity=Math.min(1,f);
  camera.position.lerpVectors(s.p[0],s.p[1],e);tmpV.lerpVectors(s.l[0],s.l[1],e);
  camera.position.y+=Math.sin(TOUR.t*.9)*.015;camera.lookAt(tmpV);camera.rotateZ(Math.sin(TOUR.t*.45)*.008);
  curPos.copy(camera.position);curLook.copy(tmpV)}
/* música épica sintetizada: re menor, cuerdas, ostinato, taikos, metales y coro */
function tourMusic(){if(!AU.on||!AU.ctx)return;const c=AU.ctx,T=aNow()+.1,out=c.createGain();out.gain.value=.9;out.connect(AU.master);TOUR.g=out;
  const rv=c.createConvolver(),L=Math.floor(c.sampleRate*(touch?1.6:2.8)),ir=c.createBuffer(2,L,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,3.2)}
  rv.buffer=ir;const wet=c.createGain();wet.gain.value=.45;rv.connect(wet).connect(out);const dry=c.createGain();dry.gain.value=.8;dry.connect(out);
  const bus=n=>{n.connect(dry);n.connect(rv)};
  const env=(g,t,a,v,r)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setTargetAtTime(0,t+a+r*.2,r/3)};
  const saw=(f,t,dur,v,cut,a,det)=>{const g=c.createGain(),lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=cut;lp.Q.value=.7;lp.connect(g);bus(g);
    for(const d of det||[-7,7]){const o=c.createOscillator();o.type='sawtooth';o.frequency.value=f;o.detune.value=d;o.connect(lp);o.start(t);o.stop(t+dur+1.5)}
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,t+Math.max(a,dur-.3));g.gain.linearRampToValueAtTime(0,t+dur+.9);return lp};
  const taiko=(t,v)=>{const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(95,t);o.frequency.exponentialRampToValueAtTime(42,t+.35);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.9);o.connect(g);bus(g);o.start(t);o.stop(t+1);
    const n=c.createBufferSource();n.buffer=AU.white;const nf=c.createBiquadFilter();nf.type='lowpass';nf.frequency.value=900;const ng=c.createGain();ng.gain.setValueAtTime(v*.5,t);ng.gain.exponentialRampToValueAtTime(.001,t+.25);n.connect(nf).connect(ng);bus(ng);n.start(t);n.stop(t+.3)};
  const boom=(t,v)=>{const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(60,t);o.frequency.exponentialRampToValueAtTime(30,t+2.5);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+3.5);o.connect(g);bus(g);o.start(t);o.stop(t+3.6);taiko(t,v*.8)};
  const swell=(t,dur,v)=>{const n=c.createBufferSource();n.buffer=AU.white;n.loop=true;const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.setValueAtTime(3000,t);hp.frequency.linearRampToValueAtTime(8000,t+dur);
    const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+dur);g.gain.linearRampToValueAtTime(0,t+dur+.05);n.connect(hp).connect(g);bus(g);n.start(t);n.stop(t+dur+.1)};
  const N=m=>440*Math.pow(2,(m-69)/12);
  /* acordes: Rem · Sib · Fa · Do (3 s por compás, 80 ppm) */
  const tot=TOUR.shots.reduce((a,s)=>a+s.d,0),CH=[[38,50,53,57,62],[34,46,50,53,58],[41,48,53,57,60],[36,48,52,55,60]],BAR=3,B=BAR/4,nb=Math.floor((tot-6+1.2)/BAR);
  for(let b=0;b<nb;b++){const t=T+b*BAR,ch=CH[b%4],sec=b<4?0:b<9?1:2;
    /* cuerdas graves */
    saw(N(ch[0]),t,BAR,.05+.02*Math.min(sec,2),500,.9);ch.slice(1).forEach(m=>saw(N(m),t,BAR,.018+.008*sec,sec>1?1600:900,1.1));
    /* coro «ah» en la parte final */
    if(sec>=2)ch.slice(2).forEach(m=>{const f=saw(N(m+12),t,BAR,.012,1100,.8,[-12,0,12]);f.type='bandpass';f.frequency.value=800;f.Q.value=1.6});
    /* ostinato de violines a corcheas */
    if(sec>=1){const pat=[0,12,7,12,0,12,7,15];for(let k=0;k<8;k++){const tt=t+k*B/2,m=ch[0]+24+pat[k],g=c.createGain(),lp=c.createBiquadFilter(),o=c.createOscillator();o.type='sawtooth';o.frequency.value=N(m);
      lp.type='lowpass';lp.frequency.setValueAtTime(2600,tt);lp.frequency.exponentialRampToValueAtTime(500,tt+.2);o.connect(lp).connect(g);bus(g);env(g,tt,.01,.035+.01*(sec-1),.22);o.start(tt);o.stop(tt+.4)}}
    /* taikos */
    taiko(t,.5+.1*sec);if(sec>=1)taiko(t+2*B,.38+.1*sec);if(sec>=2){taiko(t+3*B,.3);taiko(t+3.5*B,.35)}
    /* metales en el primer tiempo */
    if(sec>=2&&b%2===0)[ch[0]+12,ch[0]+19,ch[0]+24].forEach(m=>{const f=saw(N(m),t,B*1.6,.03,700,.06);f.frequency.setValueAtTime(700,t);f.frequency.linearRampToValueAtTime(2400,t+.12);f.frequency.linearRampToValueAtTime(1300,t+.6)});
    if(b===8||b===nb-1)swell(t+BAR-2,2,.12)}
  /* golpe final con el título */
  const fin=T+nb*BAR;boom(fin,.9);[38,45,50,57,62,65].forEach(m=>saw(N(m),fin,4.2,.03,1400,.05));boom(T,.6)}
