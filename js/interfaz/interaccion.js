/* Butacas, zonas alcanzables, carteles y objetivo de la mirilla (qué se puede usar). */
/* butaca más cercana al jugador para sentarse a ver el tráiler */
/* elegir butaca con el ratón: cambia la distancia a la pantalla */
const SEAT_MESHES=[iCush,iBack,iHead];let seatPick=null;const IDLE0={pos:POSE.idle.pos.clone(),look:POSE.idle.look.clone()};
function chooseSeat(k){const r=Math.floor(k/(2*PER)),rem=k%(2*PER),sd=rem<PER?-1:1,i=rem%PER,x=sd*(1.06+i*.62);
  seatPick={pos:new V(x,r*RISE+1.18,rowZ(r)+.1),look:new V(x*.25,SY-.2,SZ)};
  POSE.seat.pos.copy(seatPick.pos);POSE.seat.look.copy(seatPick.look);
  if(mode!=='play'){if(exploreOn)stopExplore();POSE.idle.pos.copy(seatPick.pos);POSE.idle.look.copy(seatPick.look);if(mode!=='idle')setMode('idle')}
  yawT=pitchT=0;if(AU.on)noiseHit(260,'lowpass',.25,.25);
  toast(`💺 Fila ${r+1} · butaca ${i+1} ${sd<0?'izquierda':'derecha'}`)}
function seatFromPlayer(){
  if(seatPick){POSE.seat.pos.copy(seatPick.pos);POSE.seat.look.copy(seatPick.look);return}
  if(!exploreOn||P.z>BACK-.35){POSE.seat.pos.copy(SEAT_DEFAULT.pos);POSE.seat.look.copy(SEAT_DEFAULT.look);return}
  const r=Math.max(0,Math.min(ROWS-1,Math.round((P.z-rowZ(0))/RD)));
  const side=P.x<0?-1:1;let best=1.06,bd=1e9;
  for(let i=0;i<PER;i++){const sx=side*(1.06+i*.62),d=Math.abs(sx-P.x);if(d<bd){bd=d;best=sx}}
  POSE.seat.pos.set(best,r*RISE+1.18,rowZ(r)+.1);POSE.seat.look.set(best*.25,SY-.2,SZ);
}
/* zona en la que está un punto; desde una zona solo se alcanza lo que se ve por una puerta abierta */
function areaOf(x,z){if(z>LZ1+.02)return 'bs';if(z>=LZ0-.05)return 'lobby';if(MK_IN(x,z))return 'mk';if(z<BACK)return 'cine';if(Math.abs(x)<=CW/2+.02)return 'corr';const r=roomAt(x<0?-1:1,z);return r?'r'+ROOMS.indexOf(r):'out'}
function crossAt(ax,az,bx,bz,axis,val){const a=axis==='x'?ax:az,b=axis==='x'?bx:bz;if((a-val)*(b-val)>0||a===b)return null;const t=(val-a)/(b-a);return axis==='x'?az+(bz-az)*t:ax+(bx-ax)*t}
function seesTo(ax,az,bx,bz){const A=areaOf(ax,az),B=areaOf(bx,bz);if(A===B)return true;
  const pair=(p,q)=>(A===p&&B===q)||(A===q&&B===p);
  if(pair('corr','lobby')){const x=crossAt(ax,az,bx,bz,'z',LZ0);return x!==null&&Math.abs(x)<CW/2}
  if(pair('corr','cine')){const x=crossAt(ax,az,bx,bz,'z',BACK);return x!==null&&Math.abs(x)<CW/2}
  const R0=A[0]==='r'?A:B[0]==='r'?B:null,O=R0===A?B:A;
  if(R0&&O==='corr'){const r=ROOMS[+R0.slice(1)],z=crossAt(ax,az,bx,bz,'x',r.s*CW/2);return z!==null&&z>r.z0+DOOR_V0&&z<r.z0+DOOR_V1}
  return false}
function pickExplore(cx,cy){
  mv.set(cx/innerWidth*2-1,-(cy/innerHeight)*2+1);ray.setFromCamera(mv,camera);ray.far=9;
  const cp=camera.position,h=ray.intersectObjects((cp.z<BACK?posters.map(p=>p.face):[]).concat(lobbyTargets,cp.z<BACK?SEAT_MESHES:[])).find(h=>posterOK(h.object,cp.z)&&seesTo(cp.x,cp.z,h.point.x,h.point.z));ray.far=Infinity;
  if(!h)return null;if(h.instanceId!==undefined&&SEAT_MESHES.includes(h.object))return{seat:h.instanceId};const u=h.object.userData;if(u.tv&&!u.film)return null;return u.action?{action:u.action}:u.film?{film:u.film,lp:u.lobby?h.object:null}:{st:u.still};
}
function interactWith(r){if(!r)return;if(r.seat!==undefined){chooseSeat(r.seat);return}if(r.action){doAction(r.action);return}if(r.lp){zoomPoster(r.lp);return}requestPlay(r.film||r.st.f)}
/* carteles «Hoy en cartel»: solo se miran de cerca (no llevan a la sala) */
const lpV=new THREE.Vector3(),lpN=new THREE.Vector3();
function lobbyFocus(face){if(focus&&focus.lp===face){focus=null;focusSt=null;return}
  face.getWorldPosition(lpV);face.getWorldDirection(lpN);lpN.y=0;lpN.normalize();
  focusSt=null;focus={lp:face,pos:lpV.clone().addScaledVector(lpN,camera.aspect<1?3.4:2.3).setY(lpV.y-.1),look:lpV.clone()};document.body.classList.add('moved');yawT=pitchT=0}
function zoomPoster(face){$('cbig').className='cbig';const im=face.material.map&&face.material.map.image;if(!im)return;
  try{const c=document.createElement('canvas');c.width=im.width||im.naturalWidth;c.height=im.height||im.naturalHeight;c.getContext('2d').drawImage(im,0,0,c.width,c.height);$('cbigImg').src=c.toDataURL('image/jpeg',.9)}catch(e){return}
  if(document.exitPointerLock&&document.pointerLockElement)document.exitPointerLock();
  $('cbig').hidden=false;const f=face.userData.film;if(f)toast('🎞️ '+(f.full||f.title)+' · su tráiler está en la Cartelera')}
/* en las salas temáticas, ir a la sala grande exige mantener pulsado (evita saltos por error) */
const HOLD_MS=1800,HOLD={f:null,p:0,on:false,t0:0,mouse:false,key:false,btn:false};
function inThemedRoom(){const x=mode==='explore'?P.x:curPos.x,z=mode==='explore'?P.z:curPos.z;return Math.abs(x)>CW/2+.05&&z>BACK&&z<LZ0}
function requestPlay(f){if(!inThemedRoom()){play(f);return}
  if(HOLD.f!==f){HOLD.f=f;HOLD.p=0}HOLD.t0=performance.now();$('holdT').textContent='Ver «'+f.full+'»';
  $('holdS').textContent=mode==='explore'&&locked?'Mantén pulsado el clic para ir a la sala':'Mantén pulsado este botón para ir a la sala';$('hold').hidden=false}
function hideHold(){HOLD.f=null;HOLD.p=0;HOLD.on=false;$('hold').hidden=true;$('hold').style.setProperty('--p',0)}
function updateHold(dt){if(!HOLD.f)return;
  if(!inThemedRoom()||mode==='play'||menuOpen){hideHold();return}
  HOLD.on=HOLD.btn||HOLD.key||(locked&&HOLD.mouse);
  if(HOLD.on){HOLD.p=Math.min(1,HOLD.p+dt*1000/HOLD_MS);HOLD.t0=performance.now()}else HOLD.p=Math.max(0,HOLD.p-dt*1.5);
  $('hold').querySelector('.ring').style.setProperty('--p',HOLD.p.toFixed(3));
  if(HOLD.p>=1){const f=HOLD.f;hideHold();play(f);return}
  if(!HOLD.on&&performance.now()-HOLD.t0>6000)hideHold()}
{const b=$('holdBtn');const on=e=>{e.preventDefault();HOLD.btn=true;HOLD.t0=performance.now()},off=()=>{HOLD.btn=false};
  b.addEventListener('pointerdown',on);['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,off));
  b.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();HOLD.btn=true}});b.addEventListener('keyup',off);b.addEventListener('contextmenu',e=>e.preventDefault())}
document.addEventListener('mousedown',e=>{if(e.button===0)HOLD.mouse=true});document.addEventListener('mouseup',e=>{if(e.button===0)HOLD.mouse=false});
addEventListener('blur',()=>{HOLD.mouse=HOLD.key=HOLD.btn=false});document.addEventListener('pointerlockchange',()=>{HOLD.mouse=false});
/* objetivo: lo que hay en la mirilla, o el cartel/cuadro más cercano hacia el que miras */
const aimW=new THREE.Vector3(),aimD=new THREE.Vector3();
function nearTarget(){
  camera.getWorldDirection(aimD);aimD.y=0;aimD.normalize();let best=null,bs=1e9;
  const test=(obj,res,maxD)=>{obj.getWorldPosition(aimW);const dx=aimW.x-P.x,dz=aimW.z-P.z,d=Math.hypot(dx,dz);if(d>maxD||d<.2)return;if(!seesTo(P.x,P.z,aimW.x,aimW.z))return;
    const cos=(dx*aimD.x+dz*aimD.z)/d;if(cos<.82)return;const sc=d*(2-cos);if(sc<bs){bs=sc;best=res}};
  if(P.z<BACK)posters.forEach(p=>test(p.face,{film:p.f},4.5));
  test(bWin,{action:'booth'},3.6);test(pmGlass,{action:'popcorn'},3.4);test(sWin,{action:'slot'},3.4);test(boardM,{action:'board'},4.2);test(soonBoard,{action:'soon'},4.2);test(phBooth,{action:'photo'},3.4);test(shBack,{action:'shoot'},4.2);if(BSM.open&&!BSM.below)test(trapHole,{action:'basement'},3);if(BSM.below)lostPosters.forEach(p=>test(p.m,{action:p.act},3.6));test(mkDoor,{action:'mkexit'},3.2);test(cnBack,{action:'cans'},4.2);test(grBody,{action:'grua'},3.6);finds.forEach(it=>{if(it.g.visible)test(it.g,{action:'find:'+it.r.theme},2.4)});test(gBoard,{action:'darts'},4.5);lobbyPosters.forEach(p=>test(p.face,{film:p.f},4));
  return best;
}
function aim(){
  const r=ZM.armed?null:(pickExplore(innerWidth/2,innerHeight/2)||nearTarget());if(r&&!aimTarget&&mode==='explore')SFX.tick();aimTarget=r;
  hovered=r&&r.film||null;hoveredSt=r&&r.st||null;
  const t=$('crossTip');$('cross').classList.toggle('hot',!!r);
  if(r){t.textContent=(touch?'Toca: ':'Clic: ')+(r.seat!==undefined?'sentarte en esta butaca':r.action?ACTION_LABEL[r.action]:r.film&&P.z<BACK&&!r.lp?`reproducir «${r.film.full}»`:`ver ${(r.film||r.st.f).full}`);t.classList.add('on')}else t.classList.remove('on');
}
function updateExplore(dtIn){
  /* pasos de simulación cortos: misma velocidad aunque el dispositivo vaya a pocos fotogramas */
  const steps=Math.max(1,Math.ceil(dtIn/.04)),dt=dtIn/steps;
  for(let i=0;i<steps;i++)stepExplore(dt);
  const lk=1-Math.exp(-dtIn*32),ax=pend.x*lk,ay=pend.y*lk;pend.x-=ax;pend.y-=ay;
  const sk=sens*(1-.45*(ZM.ads||0));P.yaw-=ax*sk;P.pitch=Math.max(-1.3,Math.min(1.3,P.pitch-ay*sk));
  const spd=Math.hypot(P.vx,P.vz);
  const bob=reduceMotion?0:Math.sin(P.bob*2)*.03*Math.min(1,spd/2.5);
  camera.position.set(P.x,P.y+(P.jy||0)+1.62+bob,P.z);camera.rotation.order='YXZ';camera.rotation.set(P.pitch,P.yaw,0);
  curPos.copy(camera.position);camera.getWorldDirection(tmpV);curLook.copy(curPos).addScaledVector(tmpV,8);
  if(++aimTick%3===0)aim();
}
function stepExplore(dt){
  let fx=((keys.KeyW||keys.ArrowUp)?1:0)-((keys.KeyS||keys.ArrowDown)?1:0);
  let sx_=((keys.KeyD||keys.ArrowRight)?1:0)-((keys.KeyA||keys.ArrowLeft)?1:0);
  fx-=joy.y;sx_+=joy.x;const len=Math.hypot(fx,sx_);if(len>1){fx/=len;sx_/=len}
  if(len>.1&&performance.now()>hintHold)$('xhelp').classList.add('gone');
  const sp=((keys.ShiftLeft||keys.ShiftRight)&&!ZM.ads?4.6:2.5)*(1-.45*(ZM.ads||0));/* apuntando se anda más despacio */
  const fX=-Math.sin(P.yaw),fZ=-Math.cos(P.yaw),rX=Math.cos(P.yaw),rZ=-Math.sin(P.yaw);
  const tvx=(fX*fx+rX*sx_)*sp,tvz=(fZ*fx+rZ*sx_)*sp,a=1-Math.exp(-dt*9);
  if(P.dash&&P.dash.t>0){P.dash.t-=dt;P.vx=P.dash.vx;P.vz=P.dash.vz}else{P.vx+=(tvx-P.vx)*a;P.vz+=(tvz-P.vz)*a}
  P.dashDir=[fX*fx+rX*sx_,fZ*fx+rZ*sx_,fX,fZ];
  const nx=P.x+P.vx*dt;if(canStand(nx,P.z))P.x=nx;else P.vx*=.3;
  const nz=P.z+P.vz*dt;if(canStand(P.x,nz))P.z=nz;else P.vz*=.3;
  basementStep();
  P.y+=((BSM.below?stairY(P.x,P.z):floorAt(P.z))-P.y)*(1-Math.exp(-dt*10));
  P.bob+=dt*Math.hypot(P.vx,P.vz)*2.4;
  /* salto (solo en la partida de zombis) */
  if(P.jv||P.jy>0){P.jv-=13*dt;P.jy=(P.jy||0)+P.jv*dt;if(P.jy<=0){P.jy=0;if(P.jv<-2&&AU.on){noiseHit(150,'lowpass',.14,.4);noiseHit(900,'bandpass',.05,.12)}P.jv=0}}
}
if(/[?&]debug\b/.test(location.search))window.__sala={K:{MX,MZ,MD,BW,BMID,CX1,CZ0,BZ0,LX0,LX1,DZL},get ZC(){return ZC},tourShots,TOUR,tourStart,zmSpawn,zType,LAB,ROOMS,zmHurt,zmGive,ARS,gun,gunModels,RL,BZONES,ZDOORS,window_zmSpawn:()=>zmSpawn(),get hasPop(){return hasPop},dropPop,vendBuy,wallet,zmSwap,get POPS(){return POPS},WEAPONS,STATIONS,zmBuy,zmSetWeapon,zBox,get bsStore(){return bsStore},bsLocal,TOUR,tourStart,tourStop,ZM,zmStart,zmFire,zmReload,ZDOORS,get zmCount(){return ZM.zs.length},ofG,enterOffice,exitOffice,get ofIn(){return ofIn},OX,OZ,cups,BSM,P,walkable,canStand,floorAt,ROOMS,frames,renderer,focusOn,camera,doAction,held,LZ0,finds,cans,caps,GRU,HOLD,balloons,gameThrow,get wallet(){return wallet},get grade(){return grade},scene,AU,RA,get mode(){return mode},get PRES(){return PRES},get MODELS(){return MODELS},updateModels:()=>updateModels(),get mdlTick(){return mdlTick},get mkIn(){return mkIn}};
const MOVE_KEYS=['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];
addEventListener('keydown',e=>{
  if(menuOpen||e.target.closest&&e.target.closest('input,textarea'))return;
  keys[e.code]=true;
  if(exploreOn&&mode==='play'&&MOVE_KEYS.includes(e.code)){exitSala();return}   /* levantarse de la butaca */
  if(mode!=='explore')return;
  if(MOVE_KEYS.includes(e.code)||e.code==='Space')e.preventDefault();
  if(e.code==='Space'&&!e.repeat)zmSalto();
  if(e.code==='KeyC'&&!e.repeat)zmDash();
  if(e.code==='KeyR'&&ZM.armed)zmReload();
  if(e.code==='KeyE'&&ZM.armed)zmBuy();
  if(e.code==='KeyG')dropPop();
  if(e.code==='KeyQ'&&ZM.armed)zmSwap();
  if(e.code==='KeyF'&&ZM.armed&&WEAPONS[ZM.wpn].torch){ZM.torch=ZM.torch===false;zmClick(ZM.torch?3000:2000)}
  if(e.code==='KeyM'){if(!MAP.open&&document.exitPointerLock&&document.pointerLockElement)document.exitPointerLock();mapToggle()}
});
addEventListener('keyup',e=>{keys[e.code]=false});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
document.addEventListener('pointerlockchange',()=>{locked=document.pointerLockElement===canvas;document.body.classList.toggle('locked',locked);pend.x=pend.y=0});
document.addEventListener('mousemove',e=>{if(!locked||mode!=='explore')return;
  const mx=e.movementX||0,my=e.movementY||0;
  if(Math.abs(mx)>300||Math.abs(my)>300)return;   /* salto espurio de algunos navegadores */
  pend.x+=mx;pend.y+=my});
addEventListener('keydown',e=>{if(mode!=='explore'||touch||menuOpen||(e.target.closest&&e.target.closest('input,textarea')))return;
  const k=e.key;if(k!=='+'&&k!=='-'&&k!=='='&&k!=='_')return;
  sens=Math.max(.0006,Math.min(.006,sens*(k==='+'||k==='='?1.2:1/1.2)));
  try{localStorage.setItem('sala-sens',String(sens))}catch(err){}
  toast('Sensibilidad del ratón: '+Math.round(sens/.0022*100)+' %')});
document.addEventListener('mousedown',e=>{if(ZM.armed&&mode==='explore'&&e.button===0&&(locked||lockFail)&&!menuOpen&&$('cbig').hidden){ZM.trig=true;zmFire();return}if(locked&&mode==='explore'&&e.button===0&&aimTarget&&$('cbig').hidden)interactWith(aimTarget)});
{const f=$('zmFire'),r=$('zmRel');f.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();ZM.trig=true;zmFire()});['pointerup','pointercancel','pointerleave'].forEach(ev=>f.addEventListener(ev,()=>ZM.trig=false));document.addEventListener('mouseup',()=>ZM.trig=false);$('zmBuyBtn').addEventListener('click',zmBuy);$('zmSwap').addEventListener('click',zmSwap);r.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();zmReload()});[f,r].forEach(b=>b.addEventListener('contextmenu',e=>e.preventDefault()))}

/* en modo explorar, moverse (WASD o flechas) cierra la imagen que estés mirando y te devuelve el control del ratón */
addEventListener('keydown',e=>{if(mode!=='explore'||touch||menuOpen||e.repeat||(e.target.closest&&e.target.closest('input,textarea')))return;
  const mov=['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code);if(!mov)return;
  const cb=$('cbig');if(!cb.hidden){cb.hidden=true;cb.className='cbig';$('cbigW').style.transform=''}
  if(!locked&&cb.hidden)requestLock()});

/* apuntar con la mira (como en un shooter): botón derecho mantenido; en móvil, el botón 🎯 (toca para apuntar / dejar de apuntar) */
addEventListener('contextmenu',e=>{if(mode==='explore'&&ZM.armed&&ZM.state==='on')e.preventDefault()});
document.addEventListener('mousedown',e=>{if(e.button===2&&mode==='explore'&&ZM.armed&&ZM.state==='on'){ZM.adsWant=true;e.preventDefault()}});
document.addEventListener('mouseup',e=>{if(e.button===2)ZM.adsWant=false});
addEventListener('blur',()=>{ZM.adsWant=false});
{const b=$('zmAim');if(b)b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();ZM.adsWant=!ZM.adsWant;b.classList.toggle('on',ZM.adsWant)})}

/* salto y dash: solo cuando ha empezado la partida de zombis. El dash es un acelerón corto (te hace intocable un instante) */
function zmAgil(){return ZM.state==='on'&&!ZM.pausa&&mode==='explore'&&exploreOn}
function zmSalto(){if(!zmAgil()||(P.jy||0)>0)return;P.jv=4.4;P.jy=.001;if(AU.on){noiseHit(420,'lowpass',.12,.22);noiseHit(1600,'bandpass',.06,.08)}}
function zmDash(){if(!zmAgil())return;const t=performance.now();if(t-(ZM.dashT||0)<1100)return;ZM.dashT=t;
  const d=P.dashDir||[0,0,-Math.sin(P.yaw),-Math.cos(P.yaw)];let dx=d[0],dz=d[1],l=Math.hypot(dx,dz);if(l<.1){dx=d[2];dz=d[3];l=1}
  P.dash={t:.2,vx:dx/l*10,vz:dz/l*10};ZM.dashFx=1;if(AU.on){noiseHit(380,'bandpass',.3,.32,2200);noiseHit(120,'lowpass',.15,.2)}}
{const j=$('zmJump'),d=$('zmDashB');if(j)j.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();zmSalto()});if(d)d.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();zmDash()})}
