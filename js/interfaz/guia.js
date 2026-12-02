/* Guía de inicio de cuatro pasos. */
/* ---- GUÍA DE INICIO: cuatro pasos que se superan haciéndolos (andar, mirar, usar, mapa). Sale la primera vez que exploras; se puede repetir desde el mapa ---- */
const GUIA={on:false,step:0,p:0,last:null,yaw:0,used:false,map:false,iv:0,okT:0};
const GSTEPS=[
  {t:'Muévete',p:()=>touch?'Pon el pulgar en la <b>mitad izquierda</b> de la pantalla y arrástralo hacia arriba para andar.':'Usa <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> o las flechas para andar. <kbd>Mayús</kbd> para correr.',z:'L'},
  {t:'Mira alrededor',p:()=>touch?'Desliza el otro dedo por la <b>mitad derecha</b> para girar la cámara.':'Mueve el ratón para mirar. Si no responde, haz <b>clic</b> en la escena.',z:'R'},
  {t:'Usa lo que tengas delante',p:()=>(touch?'Toca':'Apunta con el punto blanco y haz <b>clic</b> en')+' algo que se ilumine: la taquilla, la tragaperras, las palomitas, un cartel…'},
  {t:'Viaja con el mapa',p:()=>touch?'Pulsa <b>🗺️ Mapa</b> arriba a la derecha para saltar a cualquier zona.':'Pulsa <b>🗺️ Mapa</b> o la tecla <kbd>M</kbd> para saltar a cualquier zona.',map:true}];
function guiaShow(){const st=GSTEPS[GUIA.step];$('guiaN').textContent='PASO '+(GUIA.step+1)+' DE '+GSTEPS.length;$('guiaT').textContent=st.t;$('guiaP').innerHTML=st.p();
  [...$('guiaD').children].forEach((d,i)=>d.classList.toggle('on',i<=GUIA.step));$('guiaB').style.width='0%';$('guia').classList.remove('ok');$('guiaNext').hidden=true;
  $('gzL').classList.toggle('on',touch&&st.z==='L');$('gzR').classList.toggle('on',touch&&st.z==='R');$('mapBtn').classList.toggle('pulse',!!st.map);
  GUIA.p=0;GUIA.last={x:P.x,z:P.z};GUIA.yaw=P.yaw;GUIA.used=false;GUIA.map=false;GUIA.t0=performance.now()}
function guiaStart(force){if(TOUR.on||GUIA.on)return;if(!force){try{if(localStorage.getItem('optix-guia'))return}catch(e){}}
  GUIA.on=true;GUIA.step=0;document.body.classList.add('guiding');track('guia:inicio');guiaShow();clearInterval(GUIA.iv);GUIA.iv=setInterval(guiaTick,120)}
function guiaEnd(done){if(!GUIA.on)return;GUIA.on=false;document.body.classList.remove('gwait');clearInterval(GUIA.iv);document.body.classList.remove('guiding');$('mapBtn').classList.remove('pulse');$('gzL').classList.remove('on');$('gzR').classList.remove('on');
  try{localStorage.setItem('optix-guia','1')}catch(e){}track(done?'guia:fin':'guia:salta');
  if(done)ctxHint('🎬 <b>¡Listo!</b> Hay salas temáticas, minijuegos en el vestíbulo, cromos que coleccionar… y algo esperando en el <b>sótano</b>.',8)}
function guiaTick(){if(!GUIA.on)return;const wait=!$('rotCard').hidden||BSM.below||ofIn||mkIn||ZM.state!=='idle';document.body.classList.toggle('gwait',wait);if(wait){GUIA.last={x:P.x,z:P.z};GUIA.yaw=P.yaw;return}if(!exploreOn||mode!=='explore'){if(!exploreOn)guiaEnd(false);return}
  if(GUIA.okT){if(performance.now()>GUIA.okT){GUIA.okT=0;if(++GUIA.step>=GSTEPS.length)guiaEnd(true);else guiaShow()}return}
  const st=GUIA.step;let p=0;
  if(st===0){const d=Math.hypot(P.x-GUIA.last.x,P.z-GUIA.last.z);GUIA.p+=d;GUIA.last={x:P.x,z:P.z};p=GUIA.p/2.5}
  else if(st===1){let d=P.yaw-GUIA.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));GUIA.p=Math.max(GUIA.p,Math.abs(d));p=GUIA.p/1.2}
  else if(st===2){p=GUIA.used?1:0;if(!GUIA.used&&performance.now()-GUIA.t0>25000)$('guiaNext').hidden=false}
  else if(st===3){p=GUIA.map?1:0}
  $('guiaB').style.width=Math.min(100,p*100)+'%';
  if(p>=1){$('guia').classList.add('ok');if(AU.on)SFX.tone(880,.12,.04,'triangle',1320);GUIA.okT=performance.now()+(st===3?900:700)}}
$('guiaSkip').addEventListener('click',()=>guiaEnd(false));$('guiaNext').addEventListener('click',()=>{GUIA.used=true;GUIA.map=true});
$('guiaAgain').addEventListener('click',e=>{e.preventDefault();mapToggle(false);if(!exploreOn)startExplore();setTimeout(()=>guiaStart(true),300)});
function startExplore(){track('explorar');try{const ae=document.activeElement;if(ae&&ae!==document.body&&!ae.closest('input,textarea'))ae.blur()}catch(e){}/* que Espacio no vuelva a pulsar el botón */
  closeMenu();if(mode==='play')return;
  exploreOn=true;focus=null;focusSt=null;
  let x=curPos.x,z=curPos.z;
  if(z>LZ0){x=Math.max(-(LW/2-.6),Math.min(LW/2-.6,x));z=Math.min(LZ1-.7,z);if(!canStand(x,z))x=0}
  else if(z>BACK){x=Math.max(-(CW/2-.45),Math.min(CW/2-.45,x));z=Math.max(BACK+.5,z)}
  else if(!canStand(x,z)){x=0;z=Math.max(FRONT+2,Math.min(BACK-.7,z))}
  P.x=x;P.z=z;P.y=floorAt(z);P.vx=P.vz=0;
  tmpV.copy(curLook).sub(curPos);P.yaw=Math.atan2(-tmpV.x,-tmpV.z);P.pitch=0;
  setMode('explore');setExploreUI(true);showHelp();
  pend.x=pend.y=0;requestLock();
  setTimeout(()=>{if(exploreOn&&!TOUR.on&&!BSM.below&&(!ofIn)&&!mkIn)guiaStart(/[?&]guia\b/.test(location.search))},700);
}
function stopExplore(){
  if(!exploreOn)return;exploreOn=false;setExploreUI(false);
  if(document.exitPointerLock&&document.pointerLockElement)document.exitPointerLock();
  hovered=hoveredSt=null;$('crossTip').classList.remove('on');
  if(mode==='explore'){
    if(P.z>BACK){prog=Math.max(0,Math.min(.97,(ZS-P.z)/(ZS-ZE)));setMode('corridor')}else setMode('idle');
    yaw=yawT=pitch=pitchT=0;
  }
}
function resumeExplore(){P.x=0;P.z=Math.min(BACK-.7,POSE.seat.pos.z);P.y=floorAt(P.z);P.yaw=0;P.pitch=-.04;P.vx=P.vz=0;setMode('explore');setExploreUI(true)}
