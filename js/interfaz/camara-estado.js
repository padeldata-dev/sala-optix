/* Estado de la experiencia (pasillo, sala, tráiler) y cámara. */
/* ---------- Estado y cámara ---------- */
const V=THREE.Vector3;
const POSE={idle:{pos:new V(0,4.26,7.6),look:new V(0,4.0,SZ)},seat:{pos:new V(0,2.14,-1.0),look:new V(0,4.25,SZ)}};
const ZS=CZ+11.5,ZE=BACK+1.1;
const curPos=new V(0,4.26,ZS+1.6),curLook=new V(0,4.12,ZS-8);
let mode='corridor',film=null,t0=0,house=1,prog=0,focus=null,focusSt=null;
let neonWant=true,neonFlickUntil=0,neonLevel=1;
const corrPose={pos:new V(),look:new V()};
function setMode(m){mode=m;document.body.classList.toggle('in-corridor',m==='corridor');
  const h=$('hint');h.classList.remove('gone');
  h.textContent=m==='explore'||m==='play'?'':m==='corridor'?(touch?'':'Desplázate para avanzar'):(touch?'':'Haz clic en un cartel o usa la cartelera')}
function advance(d){if(!d)return;focus=null;focusSt=null;prog=Math.max(0,Math.min(1,prog+d));document.body.classList.toggle('moved',prog>.04);$('hint').classList.add('gone');if(prog>=1)enterSala()}
function enterSala(){if(mode!=='corridor')return;closeMenu();focus=null;focusSt=null;prog=1;yawT=pitchT=0;setMode('idle')}
function backToCorridor(){seatPick=null;POSE.idle.pos.copy(IDLE0.pos);POSE.idle.look.copy(IDLE0.look);if(exploreOn)stopExplore();closeMenu();stopVideo();if(film){padStop(1);projectorOff(false)}film=null;phase=null;document.body.classList.remove('ended');$('nextBtn').hidden=true;FILMS.forEach(o=>o.btn.setAttribute('aria-pressed','false'));document.body.classList.remove('playing');prog=.9;focus=null;focusSt=null;yawT=pitchT=0;setMode('corridor')}
function focusOn(fr){document.body.classList.add('moved');
  if(fr.room){const r=fr.room,eye=fr.pos.clone().addScaledVector(fr.nrm,camera.aspect<1?Math.min(5.4,1.25/Math.tan(Math.atan(Math.tan(camera.fov*Math.PI/360)*camera.aspect))+.4):3.1);eye.y=4.05;
    focusSt=fr.st;focus={via:{pos:new V(r.s*(CW/2+.2),4.15,r.dzc),look:new V(r.s*(CW/2+3),4.1,r.dzc)},pos:eye,look:fr.pos.clone().setY(fr.pos.y-.3)};
    prog=Math.max(0,Math.min(1,(ZS-r.dzc)/(ZS-ZE)));yawT=pitchT=0;return}const off=camera.aspect<1?CW/2-.35:.45;focusSt=fr.st;focus={pos:new V(-fr.s*off,4.2,fr.z),look:new V(fr.s*CW/2,FY+1.85,fr.z)};prog=Math.max(0,Math.min(1,(ZS-fr.z)/(ZS-ZE)));yawT=pitchT=0}
setMode('corridor');
const lightCol=new THREE.Color(0xff2b3d),tmpCol=new THREE.Color();

const CRED=15,FINL=4.5;
let phase=null,phaseT=0,lastBeep=-1;
function setPhase(ph,now){phase=ph;phaseT=now;onPhase(ph)}
function startFilm(){videoEnded=false;videoPlane.visible=true;sizeVideo();/* sesión ya empezada: por donde va */const sk=SES.seekAt?Date.now()/1000-SES.seekAt:0;SES.seekAt=0;try{vid.currentTime=sk>1?sk:0}catch(e){}
  const p=vid.play();if(p&&p.catch)p.catch(()=>{vid.muted=true;vid.play().catch(()=>{videoFailed=true})})}
function stopVideo(){try{vid.pause()}catch(e){}videoPlane.visible=false;videoMat.opacity=0}
function nextFilm(f){return FILMS[(FILMS.indexOf(f)+1)%FILMS.length]}
/* durante el tráiler el panel se desvanece; reaparece un momento al mover el ratón o tocar la pantalla */
let peekT=0;
function peek(){if(!document.body.classList.contains('film'))return;document.body.classList.add('peek');clearTimeout(peekT);peekT=setTimeout(()=>document.body.classList.remove('peek'),2500)}
/* solo reaparece si el ratón va hacia el panel, o con un clic o un toque */
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!document.body.classList.contains('film'))return;const r=$('info').getBoundingClientRect();
  if(e.clientX>=r.left-40&&e.clientX<=r.right+40&&e.clientY>=r.top-40&&e.clientY<=r.bottom+40)peek()});
addEventListener('pointerdown',peek);
function onPhase(ph){
  document.body.classList.toggle('film',ph==='film');document.body.classList.remove('peek');
  if(ph==='count'&&AU.on)projectorOn();
  if(ph==='film'){startFilm();if(AU.ctx)aSet(AU.proj.gain,.06,.4)}
  if(ph==='credits'||ph==='outro'){stopVideo();if(AU.ctx&&ph==='credits')aSet(AU.proj.gain,.15,.5)}
  if(ph==='outro')projectorOff(true);
  if(ph==='ended'){document.body.classList.add('ended');const n=nextFilm(film);const b=$('nextBtn');b.hidden=false;b.textContent=`Siguiente sesión: ${n.title}`;b.onclick=()=>play(n);
    $('iNote').textContent='Fin de la sesión. Las luces vuelven a encenderse.';$('iNote').hidden=false}
}
function play(f){track('trailer:'+f.id,true);
  if(document.exitPointerLock&&document.pointerLockElement)document.exitPointerLock();
  seatFromPlayer();$('exitBtn').textContent=exploreOn?'Levantarse':'Volver al vestíbulo';
  closeMenu();focus=null;focusSt=null;prog=1;lastBeep=-1;document.body.classList.remove('ended');
  $('nextBtn').hidden=true;$('iNote').hidden=true;
  padStop(0);if(AU.ctx)aSet(AU.proj.gain,0,.05);stopVideo();
  film=f;setMode('play');t0=performance.now()/1000;
  /* el vídeo se prepara dentro del clic para que el navegador permita reproducirlo con sonido */
  videoFailed=false;videoEnded=false;
  if(vid.getAttribute('src')!==f.video){vid.src=f.video;vid.load()}
  if(!AU.on&&!userMuted)setSound(true);vid.muted=!AU.on;
  const pr=vid.play();if(pr&&pr.then)pr.then(()=>{if(phase==='count'){vid.pause();try{vid.currentTime=0}catch(e){}}}).catch(()=>{});
  setPhase('count',t0);
  FILMS.forEach(o=>o.btn.setAttribute('aria-pressed',String(o===f)));
  $('iGenre').textContent=`${f.saga} · ${f.year} · ${f.label} · ${f.durTxt}`;$('iTitle').textContent=f.title;
  $('iSyn').textContent=f.sub||'';$('iSyn').hidden=!f.sub;
  document.body.classList.add('playing');yawT=pitchT=0;
}
function exitSala(){
  if(mode!=='play')return;sesSalir();stopVideo();setMode('idle');film=null;phase=null;document.body.classList.remove('ended');padStop(1);projectorOff(false);$('nextBtn').hidden=true;
  FILMS.forEach(o=>o.btn.setAttribute('aria-pressed','false'));
  document.body.classList.remove('playing');yawT=pitchT=0;
  if(exploreOn)resumeExplore();
}

let yaw=0,pitch=0,yawT=0,pitchT=0,px=0,py=0,dragging=false,lx=0,ly=0;
/* los carteles solo se eligen dentro de la sala de cine; fuera no se puede ir a la sala tocándolos */
const posterOK=(o,cz)=>{const u=o.userData;if(!u.film&&!u.still)return true;return cz<BACK&&posters.some(p=>p.face===o)};
const ray=new THREE.Raycaster(),mv=new THREE.Vector2();let hovered=null,hoveredSt=null,dx0=0,dy0=0;
function pick(cx,cy){if(mode==='game'||mode==='tren')return null;mv.set(cx/innerWidth*2-1,-(cy/innerHeight)*2+1);ray.setFromCamera(mv,camera);
  if(mode==='corridor'){const cp=camera.position,h=ray.intersectObjects(lobbyTargets).find(h=>posterOK(h.object,cp.z)&&seesTo(cp.x,cp.z,h.point.x,h.point.z));if(!h)return null;const u=h.object.userData;if(u.tv&&!u.film)return null;return u.action?{action:u.action}:u.film?{film:u.film,lp:u.lobby?h.object:null}:{st:u.still}}
  const h=ray.intersectObjects(posters.map(p=>p.face).concat(SEAT_MESHES))[0];if(!h)return null;if(h.instanceId!==undefined&&SEAT_MESHES.includes(h.object))return{seat:h.instanceId};return{film:h.object.userData.film}}
const tip=$('tip');
canvas.addEventListener('pointermove',e=>{if(mode==='explore'||e.pointerType!=='mouse'||dragging)return;const r=pick(e.clientX,e.clientY);
  hovered=r&&r.film||null;hoveredSt=r&&r.st||null;canvas.style.cursor=r?'pointer':'';
  if(r){tip.textContent=r.seat!==undefined?'Sentarte aquí':r.action?ACTION_LABEL[r.action]:r.lp?(focus&&focus.lp===r.lp?'Volver':'Ver de cerca'):r.film?(film===r.film?'Proyectándose':`Ver ${r.film.title}`):(focusSt===r.st?'Volver':'Ver de cerca');tip.style.left=e.clientX+'px';tip.style.top=e.clientY+'px';tip.classList.add('on')}else tip.classList.remove('on')});
canvas.addEventListener('pointerleave',()=>{hovered=hoveredSt=null;tip.classList.remove('on')});
canvas.addEventListener('pointerdown',e=>{if(mode==='game'){if(!menuOpen)gameThrow(e.clientX,e.clientY);return}if(menuOpen||mode==='explore')return;dragging=true;lx=dx0=e.clientX;ly=dy0=e.clientY;canvas.setPointerCapture(e.pointerId);canvas.classList.add('grabbing')});
canvas.addEventListener('pointerup',e=>{if(mode==='explore'||!dragging||Math.hypot(e.clientX-dx0,e.clientY-dy0)>=7)return;const r=pick(e.clientX,e.clientY);if(!r)return;tip.classList.remove('on');
  if(r.action){doAction(r.action);return}
  if(r.lp){lobbyFocus(r.lp);return}
  if(r.seat!==undefined){chooseSeat(r.seat);return}
  if(r.film){if(r.film!==film||phase==='ended')requestPlay(r.film)}else if(r.st){if(focusSt===r.st){focus=null;focusSt=null}else focusOn(r.st.fr)}});
canvas.addEventListener('pointermove',e=>{
  if(mode==='explore')return;
  if(e.pointerType==='mouse'){px=e.clientX/innerWidth*2-1;py=e.clientY/innerHeight*2-1}
  if(!dragging)return;
  const dx=e.clientX-lx,dy=e.clientY-ly;
  const yl=mode==='tren'?1.6:.95;yawT=Math.max(-yl,Math.min(yl,yawT+dx*.004));
  if(mode==='corridor'){if(Math.abs(dy)>Math.abs(dx)*.6)advance(-dy*(e.pointerType==='mouse'?.0014:.0024))}
  else pitchT=mode==='tren'?Math.max(-.6,Math.min(.6,pitchT+dy*.003)):Math.max(-.35,Math.min(.4,pitchT+dy*.003));
  lx=e.clientX;ly=e.clientY;$('hint').classList.add('gone');
});
addEventListener('wheel',e=>{if(mode!=='corridor'||menuOpen)return;e.preventDefault();advance(e.deltaY*(e.deltaMode===1?16:1)*.00045)},{passive:false});
const endDrag=()=>{dragging=false;canvas.classList.remove('grabbing')};
canvas.addEventListener('pointerup',endDrag);canvas.addEventListener('pointercancel',endDrag);
