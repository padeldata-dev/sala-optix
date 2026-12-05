/* Ocultar por zonas, bucle de dibujo (frame), reflejos y arranque. Va siempre el último. */
/* ---- ocultar por zonas: lo que no se puede ver desde donde estás no se dibuja (sótano, oficinas, making of, fondo de la sala). Se hace con capas, sin tocar «visible», para no interferir con nada ---- */
const ZC={list:[],seen:new WeakSet(),t:-9,key:''};
function zcScan(){const skip=new Set([bsRoot,ofG,mkG,camera,holder,trG]);const c=new THREE.Vector3();
  const walk=o=>{if(skip.has(o)||o.isLight||o.userData.sinZona)return;if((o.isMesh||o.isSprite||o.isPoints||o.isLine)&&!ZC.seen.has(o)){ZC.seen.add(o);
      if(o.frustumCulled!==false){let r=0;if(o.isSprite){o.getWorldPosition(c);r=Math.max(o.scale.x,o.scale.y)}else if(o.geometry){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();const bs=o.geometry.boundingSphere;c.copy(bs.center).applyMatrix4(o.matrixWorld);r=bs.radius*o.matrixWorld.getMaxScaleOnAxis()}
        if(r<14&&!o.isInstancedMesh||r<14){const z=c.z,x=c.x;const zone=o.userData.zona||(z<BACK-.2?'sala':Math.abs(x)>CW/2+.25&&Math.abs(x)<14&&z<LZ0+.005&&zcRoom(x,z)!=='corr'?zcRoom(x,z):z<LZ0-.3&&Math.abs(x)<14?'corr':z<LZ1+1&&Math.abs(x)<LW/2+1&&c.y>FY-1.5?'lobby':null);if(zone)ZC.list.push({o,zone})}}}
    o.children.forEach(walk)};
  scene.children.forEach(walk)}
const zcRoom=(x,z)=>{const i=ROOMS.findIndex(r=>Math.sign(x)===r.s&&z>=r.z0-.3&&z<=r.z0+ROOM_LEN+.3);return i<0?'corr':'room'+i};
/* ¿se ve el interior de la sala temática i desde c? solo a través de su puerta y no de refilón */
function zcRoomSeen(r,c){const dx=Math.abs(r.s*CW/2-c.x),dz=Math.abs(r.z0+(DOOR_V0+DOOR_V1)/2-c.z);if(r.s*c.x>CW/2+.2)return false;return dz<dx*4+DOOR_W/2}
function zcUpdate(time){if(time>1.5&&time-ZC.t>4){ZC.t=time;zcScan()}
  const c=camera.position,below=BSM.below||c.y<FY-1.2,inOf=OF_IN(c.x,c.z),inMk=MK_IN(c.x,c.z);
  const hide={};let rooms='';const allRooms=v=>ROOMS.forEach((r,i)=>hide['room'+i]=v);
  if(inOf||inMk||TREN.dentro){hide.sala=hide.corr=hide.lobby=1;allRooms(1)}
  else if(below){const [,bz]=toB(c.x,c.z);hide.sala=hide.corr=1;hide.lobby=bz<STZ0-1.5?1:0;allRooms(1)}
  else{const inR=Math.abs(c.x)>CW/2+.2&&c.z>BACK&&c.z<LZ0?zcRoom(c.x,c.z):null;
    if(inR&&inR!=='corr'){allRooms(1);hide[inR]=0;hide.sala=hide.lobby=1}
    else if(c.z<BACK-.3){allRooms(1);if(c.z<BACK-5)hide.lobby=1}
    else{ROOMS.forEach((r,i)=>hide['room'+i]=(c.z>LZ0+7||!zcRoomSeen(r,c))?1:0);if(c.z>LZ0+1.5)hide.sala=1}}
  let key=ZC.list.length+'';for(const k of['sala','corr','lobby'])key+=hide[k]?1:0;ROOMS.forEach((r,i)=>key+=hide['room'+i]?1:0);if(key===ZC.key)return;ZC.key=key;
  for(const e of ZC.list)e.o.layers.set(hide[e.zone]?31:0)}
const TEL_LEAD=1.1;/* segundos de telón antes de la cuenta atrás */
function frameBody(){
  const rawDt=clock.getDelta(),dt=Math.min(rawDt,.05),now=performance.now()/1000,time=clock.elapsedTime;

  let lum,target;
  let screenDirty=true;
  if(mode==='play'&&film){
    const pt=now-phaseT;
    if(phase==='count'&&pt>=3+TEL_LEAD)setPhase('film',now);
    else if(phase==='film'&&(videoEnded||(videoFailed&&pt>4)))setPhase(creditsFor(film).length?'credits':'outro',now);
    else if(phase==='credits'&&pt>=CRED)setPhase('outro',now);
    else if(phase==='outro'&&pt>=FINL)setPhase('ended',now);
    const t=now-phaseT;
    if(phase==='count'){/* primero se cierra y se abre el telón; la cuenta atrás empieza mientras se abre */
      if(t<TEL_LEAD){lum=drawBlack()||.03;target=tmpCol.setRGB(.8,.78,.72)}
      else{const tc=t-TEL_LEAD,n=Math.floor(tc);if(n!==lastBeep){lastBeep=n;beep(1000,.09,.12)}lum=drawCountdown(tc);target=tmpCol.setRGB(.8,.78,.72)}}
    else if(phase==='film'){
      if(videoFailed){lum=drawMsg('No se pudo cargar el tráiler','Prueba de nuevo en unos segundos');target=tmpCol.setRGB(1,1,1)}
      else{
        if(t<.1)drawBlack();else screenDirty=false;
        videoMat.opacity=Math.min(1,videoMat.opacity+dt*2.5);
        if(++smpTick%4===0)sampleVideo();
        lum=vid.readyState>=2?Math.min(1,.08+vidLum*1.5)*videoMat.opacity:.03;
        target=tmpCol.setRGB(vidCol[0],vidCol[1],vidCol[2]).lerp(new THREE.Color(1,1,1),.25);
      }
    }
    else if(phase==='credits'){lum=drawCredits(film,t);target=tmpCol.setRGB(1,1,1)}
    else if(phase==='outro'){lum=drawOutro(film,t);target=tmpCol.setRGB(1,1,1)}
    else{lum=drawEnded(film,t);target=tmpCol.setRGB(1,.72,.5)}
  }else{if(curPos.z<BACK+1.5||time<1){lum=drawIdle(time)}else{lum=.35;screenDirty=false}target=tmpCol.setRGB(1,.17,.24)}
  const dark=mode==='play'&&phase!=='ended';
  updateTelon(dt,mode==='play'&&film?(phase==='count'?(now-phaseT<.85?0:1):phase==='ended'?0:1):1);
  if(screenDirty)screenTex.needsUpdate=true;
  lightCol.lerp(target,1-Math.exp(-dt*(phase==='film'?3:6)));

  house+=((dark?.1:1)-house)*(1-Math.exp(-dt*(mode==='play'&&!dark?.45:1.4)));
  hemi.intensity=.12+.5*house;
  sconceLights.forEach(L=>L.intensity=1.1*house);
  sconceMats.forEach(m=>{if(m.userData.glow)m.opacity=(composer?.3:.5)*house;else m.color.setRGB(2.4*(.12+.88*house),1.6*(.12+.88*house),.9*(.12+.88*house))});
  starMat.opacity=.25+.6*house;
  curtainSpots.forEach(L=>L.intensity=.35+1.1*house);
  spot.color.copy(lightCol);spot.intensity=lum*3.2;wash.color.copy(lightCol);wash.intensity=lum*1.3;

  const beamTarget=dark?lum*.075:0;
  beamMat.opacity+=(beamTarget-beamMat.opacity)*(1-Math.exp(-dt*3));beamMat.color.copy(lightCol).lerp(new THREE.Color(1,1,1),.5);
  dustMat.opacity=Math.min(1,beamMat.opacity*7);
  if(dustMat.opacity>.01){for(let i=0;i<DN;i++){const p=dPh[i];dPos[i*3]=dBase[i*3]+Math.sin(time*.13+p)*.18;dPos[i*3+1]=dBase[i*3+1]+Math.sin(time*.09+p*1.7)*.22;dPos[i*3+2]=dBase[i*3+2]+Math.cos(time*.11+p)*.18}dustG.attributes.position.needsUpdate=true}

  /* neón: parpadea y se apaga al empezar la proyección */
  const want=!dark;
  if(want!==neonWant){neonWant=want;neonFlickUntil=now+(want?.6:.9)}
  let nl=now<neonFlickUntil&&!reduceMotion?(Math.random()<.45?1:.05):(neonWant?1:0);
  neonLevel+=(nl-neonLevel)*(1-Math.exp(-dt*30));
  const nlPrev=logo.material.opacity;
  logo.material.opacity=neonLevel;logoGlow.material.opacity=(composer?.28:.5)*neonLevel;logoLight.intensity=1.4*neonLevel;
  corrLights.forEach(L=>L.intensity=.4+.6*house);
  if(AU.on){
    if(Math.abs(neonLevel-nlPrev)>.45)noiseHit(3800,'highpass',.03,.08);
    const dl=camera.position.distanceTo(logo.position);
    aSet(AU.neon.gain,neonLevel*.03/(1+dl*.12),.02);
    const inCorr=curPos.z>BACK;aSet(AU.roomLP.frequency,inCorr?240:dark?220:380,.4);aSet(AU.room.gain,inCorr?.45:dark?.3:.6,.6);
    const inRoom=updateRoomAudio();
    if(mode==='tren'){aSet(AU.room.gain,0,.3);aSet(AU.neon.gain,0,.3)}
    musicLevel(mode==='tour'||mode==='tren'||BSM.below?0:dark?0:inCorr?(inRoom?.12:1):(mode==='play'?.3:.4));
    if(MU.ready)aSet(MU.padLP.frequency,inCorr?950:650,1);
  }

  let pose,rate;
  const before=curPos.clone();let speed=0;
  if(mode==='explore'){updateExplore(Math.min(rawDt,.25))}else if(mode==='tour'){updateTour(Math.min(rawDt,.1))}else if(mode==='tren'){updateTrenCam(dt,time)}else{
  if(mode==='corridor'){
    if(focus){if(focus.via){pose=focus.via;rate=2.4;if(curPos.distanceTo(focus.via.pos)<.7)focus.via=null}else{pose=focus;rate=2}}
    else{const z=ZS+(ZE-ZS)*prog;corrPose.pos.set(0,4.26,z);corrPose.look.set(0,4.12,z-8);pose=corrPose;rate=3}
  }else if(mode==='game'){pose=GPOSES[GM.kind]||GPOSE;rate=2.6}else{pose=mode==='play'?POSE.seat:POSE.idle;rate=1.25}
  const kf=1-Math.exp(-dt*rate);
  curPos.lerp(pose.pos,kf);curLook.lerp(pose.look,kf);
  speed=Math.min(1,before.distanceTo(curPos)/dt/2.2);
  yaw+=(yawT-yaw)*(1-Math.exp(-dt*6));pitch+=(pitchT-pitch)*(1-Math.exp(-dt*6));
  if(!dragging&&mode!=='play'){yawT*=1-dt*.15;pitchT*=1-dt*.15}
  camera.position.copy(curPos);
  if(!reduceMotion){camera.position.y+=Math.sin(time*7)*.03*speed+Math.sin(time*.5)*.02;camera.position.x+=Math.sin(time*3.5)*.015*speed}
  camera.lookAt(curLook);
  camera.rotateY(yaw-px*.04);camera.rotateX(pitch-py*.03);
  }

  const op=Math.max(0,Math.min(1,(BACK+5.5-curPos.z)/3.8)),oe=op*op*(3-2*op);
  doors.forEach(d=>d.hg.rotation.y=-d.s*oe*1.75);
  if(oe>.06&&oePrev<=.06){sndPlay('dooropen',{g:.5,rate:.85})||(noiseHit(500,'bandpass',.9,.25,1600),noiseHit(120,'lowpass',.25,.4))}
  if(oe<.03&&oePrev>=.03)sndPlay('doorclose',{g:.42,rate:.85});
  oePrev=oe;
  /* pasos: uno cada ~0,7 m recorridos */
  if(AU.on&&(mode==='explore'||mode==='corridor')){const dd=Math.hypot(curPos.x-before.x,curPos.z-before.z);if(dd<1){stepAcc+=dd;if(stepAcc>.68){stepAcc=0;stepAlt=!stepAlt;footstep(stepAlt)}}}
  if(curPos.z>BACK-2&&curPos.z<LZ0+1)updateRooms(time);
  updateLightPool();if(time-mdlTick>.5){mdlTick=time;updateModels()}updateFichas(time,dt);updateTren(time,dt);updatePres(time,dt);updateTV(time,dt);updateHeld(time,dt);updateHold(dt);updateShoot(time,dt);updateFinds(time);updateZombies(time,dt);sesUpdate();updateMap(time);trackRoom(time);updateOfficeAmb(time);updateLaser();updateLabAmb(time);updateZmAmb(time);updateVend(time,dt);updateTrophies(time);updateSpills(dt);
  if(curPos.z>LZ0-14){updateLobby(time,dt);lobbyPosters.forEach(p=>{const on=p.f===hovered;p.h+=((on?1:0)-p.h)*(1-Math.exp(-dt*8));p.glow.material.opacity=.85*p.h})}
  frames.forEach(fr=>{const on=fr.st===hoveredSt||fr.st===focusSt;fr.h+=((on?1:0)-fr.h)*(1-Math.exp(-dt*8));fr.glow.material.opacity=.85*fr.h;fr.g.scale.setScalar(1+.02*fr.h)});
  $('prog').style.transform=`scaleX(${prog})`;
  posters.forEach(p=>{const on=(p.f===hovered)||(p.f===film);p.h+=((on?1:0)-p.h)*(1-Math.exp(-dt*8));
    p.glow.material.opacity=.9*p.h;p.g.scale.setScalar(1+.035*p.h);p.halo.material.opacity=.1+.2*p.h+.08*(1-house);p.wash.material.opacity=.1+.22*house});
  if(bokeh){const want=(mode==='corridor'&&focus&&!focus.via&&focusSt&&focusSt.fr.room)?1:0;dofK+=(want-dofK)*(1-Math.exp(-dt*(want?1.4:4)));
    bokeh.enabled=dofK>.02;if(bokeh.enabled){bokeh.uniforms.focus.value=camera.position.distanceTo(focusSt?focusSt.fr.pos:curLook);bokeh.uniforms.aperture.value=.0045*dofK}}
  zcUpdate(time);
  if(composer){grade.uniforms.uTime.value=time;composer.render(dt)}else renderer.render(scene,camera);
  if(TREN.snap){const cc=document.createElement('canvas');cc.width=renderer.domElement.width;cc.height=renderer.domElement.height;cc.getContext('2d').drawImage(renderer.domElement,0,0);trFoto(cc)}
  if(PH.pending){PH.pending=false;const cc=document.createElement('canvas');cc.width=renderer.domElement.width;cc.height=renderer.domElement.height;cc.getContext('2d').drawImage(renderer.domElement,0,0);photoTaken(cc)}
  /* resolución adaptativa: si el dispositivo va justo, baja la resolución interna */
  /* los tirones sueltos (cargar un modelo, preparar un material) no cuentan: solo baja si va lento de forma continuada (dos tandas seguidas),
     y si tras subir vuelve a ir lento, deja de subir: así la imagen no cambia de nitidez una y otra vez */
  if(time>4&&!fixedRes){if(dt<.1){fpsAcc+=dt;fpsN++}fpsWall=(fpsWall||0)+dt;if(fpsWall>2){const avg=fpsN?fpsAcc/fpsN:1/60;fpsWall=0;
    const lento=avg>1/34;badRuns=lento?(badRuns||0)+1:0;
    if(lento&&badRuns>=2&&qPref==='auto'&&Q!=='baja'&&prScale<=.71&&time-lastTier>8){lastTier=lastDrop=time;goodRuns=0;badRuns=0;prScale=.85;setQuality(Q==='alta'?'media':'baja',true)}
    else if(lento&&badRuns>=2&&prScale>(Q==='baja'?.4:.55)){if(time-(lastRaise||-99)<40)noRaise=true;prScale=Math.max(Q==='baja'?.4:.55,prScale-.15);applyPR();goodRuns=0;badRuns=0;lastDrop=time}
    else if(avg<1/57){if(++goodRuns>=4&&prScale<1&&time-lastDrop>20&&!noRaise){prScale=Math.min(1,prScale+.15);applyPR();goodRuns=0;lastRaise=time}}else goodRuns=0;
    fpsAcc=fpsN=0}}
  if(first&&(texPending<=0||time>6)&&(reduceMotion||performance.now()-T0>2900)){first=false;const L=$('loader');$('lbarI').style.width='100%';$('lmsg').textContent='Adelante';
    setTimeout(()=>{L.classList.add('open');noiseHit(600,'bandpass',1.4,.05,180);optixJingle(.8)},350);setTimeout(()=>{L.classList.add('done');showRot();deepLink()},reduceMotion?400:1900)}
}
/* el siguiente fotograma se pide antes de dibujar: si algo falla en un fotograma, la web sigue viva en vez de congelarse */
let frameErrN=0;
function frame(){requestAnimationFrame(frame);try{frameBody()}catch(e){if(frameErrN++<3){console.error('[optix] fallo en un fotograma',e);try{track('err:'+String(e&&e.message||e).slice(0,60),true)}catch(_){}}}}
function worldUVs(){
  if(/[?&]sinrelieve\b/.test(location.search))scene.traverse(o=>{const m=o.material;if(m&&m.normalMap){m.normalMap=null;m.needsUpdate=true}});
  const done=new WeakSet();
  const tileFor=m=>(m===woodMat||m===roomWood)?1.0:(m===wallMat||m===cWallMat||m===lWallMat)?2.4:0;
  scene.traverse(o=>{if(!o.isMesh||!o.geometry||done.has(o.geometry))return;const T=tileFor(o.material);if(!T)return;
    const g=o.geometry,P=g.parameters||{},uv=g.attributes.uv;if(!uv)return;done.add(g);
    if(g.type==='PlaneGeometry'){for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*P.width/T,uv.getY(i)*P.height/T)}
    else if(g.type==='BoxGeometry'){const dims=[[P.depth,P.height],[P.depth,P.height],[P.width,P.depth],[P.width,P.depth],[P.width,P.height],[P.width,P.height]];
      const per=uv.count/6;for(let f=0;f<6;f++)for(let k=0;k<per;k++){const i=f*per+k;uv.setXY(i,uv.getX(i)*dims[f][0]/T,uv.getY(i)*dims[f][1]/T)}}
    uv.needsUpdate=true});
}
let envTex=null;
function setupEnv(){
  if(Q!=='alta'||lowTier||!THREE.PMREMGenerator||/[?&]sinreflejos\b/.test(location.search))return;
  if(envTex){scene.environment=envTex;return}
  try{
    const es=new THREE.Scene();
    const box=new THREE.Mesh(new THREE.BoxGeometry(14,6,34),new THREE.MeshBasicMaterial({color:0x120a08,side:THREE.BackSide}));box.position.y=2.5;es.add(box);
    const L=(c,k,w,h,x,y,z,rx,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide}));m.material.color.multiplyScalar(k);m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,0);es.add(m)};
    for(const z of[-12,-6,0,6,12])L(0xffcf9a,5,1.1,1.1,0,5.4,z,Math.PI/2);          /* lámparas del techo */
    for(const x of[-6.9,6.9])L(0xff2238,3,30,.12,x,.15,0,0,Math.PI/2);               /* neón del suelo */
    L(0x9fb4d8,.9,9,3.6,0,2.6,-16.9);L(0xffb070,.6,9,3.6,0,2.6,16.9);              /* pantalla y fondo cálido */
    L(0xff5c68,2.2,3,.6,-6.9,4.2,-4,0,Math.PI/2);L(0x5c9cff,1.6,3,.6,6.9,4.2,5,0,Math.PI/2); /* rótulos */
    const pm=new THREE.PMREMGenerator(renderer);const env=pm.fromScene(es,.035).texture;pm.dispose();
    envTex=env;scene.environment=env;
    scene.traverse(o=>{const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];
      ms.forEach(m=>{if(!m||!m.isMeshStandardMaterial||m.userData.envSet)return;m.userData.envSet=1;
        m.envMapIntensity=m.metalness>.5?1.25:m.roughness<.4?.55:.16;m.needsUpdate=true})});
  }catch(e){}
}
let started=false;const start=()=>{if(started)return;started=true;loadTB();worldUVs();setupEnv();if(Q==='baja'){liteMaps(true);prScale=.8;applyPR()}setupLightPool();warmShaders();requestAnimationFrame(frame);tvPrep();setTimeout(runLazy,2500);setTimeout(presConnect,1500)};
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>{
  STILLS.forEach(st=>{if(!st.fr)return;drawPlaque(st);st.fr.ptex.needsUpdate=true});neonSigns.forEach(fn=>fn());
  start()});
setTimeout(start,2500);
/* solo con ?debug: evaluar código dentro del programa (para pruebas y depurar desde la consola) */
if(window.__sala)window.__sala.ev=src=>eval(src);
