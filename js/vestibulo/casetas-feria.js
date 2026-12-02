/* Vestíbulo: casetas de feria (globos con dardos, tumba latas, grúa de cápsulas). */
/* ---- caseta «Globos Optix»: dardos a globos con personajes; cada globo da dólares ---- */
const gG=new THREE.Group();gG.position.set(LW/2-.08,FY,LZ0+6.4);gG.rotation.y=-Math.PI/2;scene.add(gG);
const gRed=new THREE.MeshStandardMaterial({color:0xa8101f,roughness:.45});
const gCounter=new THREE.Mesh(new THREE.BoxGeometry(2.5,1.0,.55),woodMat);gCounter.position.set(0,.5,1.15);gG.add(gCounter);
const gCTop=new THREE.Mesh(new THREE.BoxGeometry(2.6,.06,.65),brassMat);gCTop.position.set(0,1.03,1.15);gG.add(gCTop);
const gFront=new THREE.Mesh(new THREE.PlaneGeometry(2.44,.62),new THREE.MeshBasicMaterial({map:canvasTex(512,(x,w)=>{for(let i=0;i<10;i++){x.fillStyle=i%2?'#f4ede0':'#c4122c';x.fillRect(i*w/10,0,w/10+1,w)}
  x.fillStyle='#1a0a0c';x.fillRect(w*.2,w*.28,w*.6,w*.44);x.fillStyle='#ffd23a';x.font='900 92px "Big Shoulders Display",Impact,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('3 DARDOS',w/2,w/2+4)})}));
gFront.material.map.repeat.set(1,.25);gFront.material.map.offset.set(0,.375);gFront.material.color.setScalar(.8);gFront.position.set(0,.55,1.43);gG.add(gFront);
for(const sx of[-1,1]){const p=new THREE.Mesh(new THREE.BoxGeometry(.1,2.95,.1),gRed);p.position.set(sx*1.25,1.475,1.35);gG.add(p);const p2=new THREE.Mesh(new THREE.BoxGeometry(.1,2.95,.1),gRed);p2.position.set(sx*1.25,1.475,.05);gG.add(p2)}
const gBoard=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.75),new THREE.MeshStandardMaterial({map:canvasTex(512,(x,w)=>{x.fillStyle='#2a0e12';x.fillRect(0,0,w,w);for(let i=0;i<w;i+=32)for(let j=0;j<w;j+=32){x.fillStyle=(i+j)/32%2?'rgba(255,255,255,.03)':'rgba(0,0,0,.12)';x.fillRect(i,j,32,32)}
  for(let k=0;k<300;k++){x.fillStyle='rgba(255,220,180,.05)';x.fillRect(Math.random()*w,Math.random()*w,2,2)}}),roughness:.95}));
gBoard.position.set(0,1.95,.06);gG.add(gBoard);
const awT=canvasTex(256,(x,w)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#f4ede0':'#c4122c';x.fillRect(i*w/8,0,w/8+1,w)}});
const gAwn=new THREE.Mesh(new THREE.BoxGeometry(2.75,.05,1.55),new THREE.MeshStandardMaterial({map:awT,roughness:.6}));gAwn.position.set(0,3.0,.75);gAwn.rotation.x=.2;gG.add(gAwn);
const gVal=new THREE.Mesh(new THREE.PlaneGeometry(2.75,.22),new THREE.MeshBasicMaterial({map:canvasTex(256,(x,w)=>{x.fillStyle='#c4122c';x.fillRect(0,0,w,w);x.fillStyle='#f4ede0';for(let i=0;i<9;i++){x.beginPath();x.arc(i*w/8,0,w/16,0,Math.PI);x.fill()}})}));
gVal.material.color.setScalar(.85);gVal.position.set(0,2.75,1.52);gG.add(gVal);
const gSign=neonSign('GLOBOS OPTIX',2.2,.42,'#ff4fa0','rgba(255,60,150,.55)');gSign.position.set(0,3.35,1.0);gSign.rotation.x=-.1;gG.add(gSign);
/* globos con caras de los personajes (fotogramas de los tráileres) */
const gFaces=FILMS.map(f=>{const c=document.createElement('canvas');c.width=c.height=128;const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;
  const im=new Image();im.onload=()=>{const x=c.getContext('2d');x.save();x.beginPath();x.arc(64,64,62,0,7);x.clip();const sz=Math.min(im.width,im.height)*.62;x.drawImage(im,(im.width-sz)/2,(im.height-sz)/2-im.height*.04,sz,sz,0,0,128,128);x.restore();
    x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=5;x.beginPath();x.arc(64,64,61,0,7);x.stroke();t.needsUpdate=true};im.src=f.still;return t});
const GCOL=[0xe8213a,0x2f7bff,0xffb21a,0x22b35a,0xb44dff,0xff6a1a,0x18b8c8,0xff4fa0,0xe8213a];
const balloons=[],bGeo=new THREE.SphereGeometry(.16,22,16),bDec=new THREE.CircleGeometry(.125,28),strG=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,-.19,0),new THREE.Vector3(.02,-.42,0)]);
for(let i=0;i<9;i++){const col=i%3,row=Math.floor(i/3);const g=new THREE.Group();const bx=(col-1)*.72,by=1.48+row*.52;g.position.set(bx,by,.32);gG.add(g);
  const m=new THREE.MeshStandardMaterial({color:GCOL[i],roughness:.22,metalness:.05,emissive:GCOL[i],emissiveIntensity:.12});
  const b=new THREE.Mesh(bGeo,m);b.scale.set(1,1.18,1);g.add(b);
  const dc=new THREE.Mesh(bDec,new THREE.MeshBasicMaterial({map:gFaces[i%gFaces.length],toneMapped:false,transparent:true}));dc.material.color.setScalar(.92);dc.position.z=.166;g.add(dc);
  const kn=new THREE.Mesh(new THREE.ConeGeometry(.025,.04,8),m);kn.position.y=-.2;kn.rotation.x=Math.PI;g.add(kn);
  g.add(new THREE.Line(strG,new THREE.LineBasicMaterial({color:0xd8d0c0})));
  b.userData.balloon=i;dc.userData.balloon=i;balloons.push({g,m,b,dc,bx,by,alive:true,gold:false,ph:Math.random()*6,face:i});}
[gBoard,gCounter,gFront,gSign].forEach(o=>{o.userData.action='darts';lobbyTargets.push(o)});
/* confeti al explotar */
const CN=160,cPos=new Float32Array(CN*3),cVel=new Float32Array(CN*3),cLife=new Float32Array(CN),cCol=new Float32Array(CN*3);
const cG=new THREE.BufferGeometry();cG.setAttribute('position',new THREE.BufferAttribute(cPos,3));cG.setAttribute('color',new THREE.BufferAttribute(cCol,3));
const conf=new THREE.Points(cG,new THREE.PointsMaterial({size:.035,map:dotTex,alphaTest:.5,vertexColors:true,toneMapped:false}));conf.frustumCulled=false;scene.add(conf);
for(let i=0;i<CN;i++)cPos[i*3+1]=-99;let cNext=0;
function confetti(p,col){const c=new THREE.Color(col);for(let k=0;k<26;k++){const i=cNext=(cNext+1)%CN;cPos[i*3]=p.x;cPos[i*3+1]=p.y;cPos[i*3+2]=p.z;
  cVel[i*3]=(Math.random()-.5)*2.4;cVel[i*3+1]=Math.random()*2.2;cVel[i*3+2]=(Math.random()-.5)*2.4;cLife[i]=.9+Math.random()*.5;const cc=k%3?c:new THREE.Color(1.6,1.5,1.2);cCol[i*3]=cc.r*1.4;cCol[i*3+1]=cc.g*1.4;cCol[i*3+2]=cc.b*1.4}}
/* dardos */
const dartGeo=new THREE.CylinderGeometry(.008,.008,.16,8);dartGeo.rotateX(Math.PI/2);
const dartTip=new THREE.ConeGeometry(.01,.05,8);dartTip.rotateX(-Math.PI/2);dartTip.translate(0,0,-.105);
const finGeo=new THREE.PlaneGeometry(.06,.05);finGeo.translate(0,0,.06);
const dartM=new THREE.MeshStandardMaterial({color:0x222222,metalness:.6,roughness:.35}),finM=new THREE.MeshBasicMaterial({color:0xff3346,side:THREE.DoubleSide});
function makeDart(){const g=new THREE.Group();g.add(new THREE.Mesh(dartGeo,dartM),new THREE.Mesh(dartTip,brassMat));const f1=new THREE.Mesh(finGeo,finM);f1.rotation.z=0;const f2=new THREE.Mesh(finGeo,finM);f2.rotation.z=Math.PI/2;
  const fz=new THREE.Group();fz.add(f1,f2);f1.rotation.set(0,Math.PI/2,0);f2.rotation.set(Math.PI/2,Math.PI/2,0);g.add(fz);g.visible=false;scene.add(g);return g}
const darts=[makeDart(),makeDart(),makeDart()];
/* estado de la partida */
const GKEYS={darts:'optix-globos-t',cans:'optix-latas-t',grua:'optix-grua-t',shoot:'optix-tiro-t'},GWAIT=120;
const GPOSE={pos:new THREE.Vector3(),look:new THREE.Vector3()};{const a=new THREE.Vector3(0,1.8,3.75),b=new THREE.Vector3(0,1.9,0);gG.updateMatrixWorld();GPOSE.pos.copy(gG.localToWorld(a));GPOSE.look.copy(gG.localToWorld(b))}
const GPOSES={darts:GPOSE};
const GM={on:false,kind:'darts',left:3,won:0,flying:[],prev:null,endT:0};
function gWaitLeft(k){let t=0;try{t=+localStorage.getItem(GKEYS[k||GM.kind])||0}catch(e){}return Math.ceil(GWAIT-(Date.now()-t)/1000)}
function gResetBalloons(){const gold=Math.floor(Math.random()*9);const pick=FILMS.map((_,i)=>i).sort(()=>Math.random()-.5);
  balloons.forEach((B,i)=>{B.alive=true;B.g.visible=true;B.g.scale.setScalar(1);B.gold=i===gold;B.m.color.setHex(B.gold?0xffc83a:GCOL[i]);B.m.emissive.setHex(B.gold?0xffaa00:GCOL[i]);B.m.metalness=B.gold?.7:.05;B.m.emissiveIntensity=B.gold?.35:.12;
    B.dc.material.map=gFaces[pick[i%pick.length]]})}
function gHud(){const sy={darts:'➶',cans:'●',grua:'🕹️',shoot:'•'}[GM.kind];$('gDarts').textContent=sy.repeat(GM.left)+'·'.repeat((GM.max||3)-GM.left);$('gWon').textContent=GM.kind==='shoot'?GM.won+'/'+GM.max+' vasos':'+'+GM.won+' $'}
const GWAITMSG={shoot:'🔫 Están colocando los vasos otra vez',darts:'🎯 La caseta está recargando globos',cans:'🥫 Están volviendo a montar las latas',grua:'🕹️ Están rellenando la grúa de cápsulas'};
function gameStart(kind){kind=kind||'darts';
  if(mode==='play')return;
  if(GM.on){if(GM.kind===kind&&!GM.left)gameRound();return}
  const w=gWaitLeft(kind);if(w>0){toast(`${GWAITMSG[kind]}: vuelve en ${w} s`);return}
  closeMenu();GM.kind=kind;GM.prev={explore:exploreOn,mode,P:{...P}};
  if(exploreOn){exploreOn=false;setExploreUI(false);if(document.exitPointerLock&&document.pointerLockElement)document.exitPointerLock()}
  focus=null;focusSt=null;setMode('game');document.body.classList.add('gaming');GM.on=true;gameRound();
}
function gameRound(){const w=gWaitLeft();if(w>0){toast(`🎯 Nueva ronda en ${w} s`);return}
  try{localStorage.setItem(GKEYS[GM.kind],String(Date.now()))}catch(e){}
  GM.max=GM.kind==='shoot'?5:3;GM.left=GM.max;GM.won=0;GM.endT=0;$('gAgain').hidden=true;if(window.rifle)rifle.visible=GM.kind==='shoot';
  if(GM.kind==='darts'){gResetBalloons();darts.forEach(d2=>d2.visible=false);$('gTxt').textContent='🎯 Apunta y lanza'}
  else if(GM.kind==='cans'){cansReset();$('gTxt').textContent='🥫 ¡Tumba todas las latas!'}
  else if(GM.kind==='shoot'){shootReset();$('gTxt').textContent='🔫 Derriba 5 de 5 y ganas 1 🎟️'}
  else{gruaReset();$('gTxt').textContent='🕹️ Toca una cápsula: la grúa irá a por ella'}
  gHud()}
function gEnd(t,msg){GM.endT=t;$('gTxt').textContent=msg;$('gAgain').hidden=false}
function gameExit(){if(!GM.on)return;GM.on=false;GM.flying.length=0;document.body.classList.remove('gaming');darts.forEach(d2=>d2.visible=false);cBalls.forEach(b=>b.m.visible=false);if(window.rifle)rifle.visible=false;
  const pv=GM.prev;if(pv&&pv.explore){Object.assign(P,pv.P);exploreOn=true;setMode('explore');setExploreUI(true);requestLock()}else{setMode('corridor')}
  yawT=pitchT=0}
const gRay=new THREE.Raycaster(),gV=new THREE.Vector2(),gTmp=new THREE.Vector3();
function gameThrow(cx,cy){
  if(!GM.on||GM.left<=0)return;if(GM.kind==='cans')return cansThrow(cx,cy);if(GM.kind==='shoot')return shootFire(cx,cy);if(GM.kind==='grua')return gruaPick(cx,cy);gV.set(cx/innerWidth*2-1,-(cy/innerHeight)*2+1);gRay.setFromCamera(gV,camera);
  const targets=[];balloons.forEach(B=>{if(B.alive)targets.push(B.b,B.dc)});
  const hit=gRay.intersectObjects(targets)[0];const bh=gRay.intersectObject(gBoard)[0];
  let end;if(hit)end=hit.point.clone();else if(bh)end=bh.point.clone();else end=gRay.ray.at(4,new THREE.Vector3());
  const dart=darts[3-GM.left];GM.left--;gHud();
  const from=camera.position.clone().add(gTmp.set(.18,-.22,0).applyQuaternion(camera.quaternion));
  dart.visible=true;dart.position.copy(from);dart.lookAt(end);dart.rotateY(Math.PI);
  GM.flying.push({dart,from,end,t:0,dur:Math.max(.16,from.distanceTo(end)/14),B:hit?balloons[hit.object.userData.balloon]:null,stick:bh?bh.point.clone():end});
  if(AU.on)noiseHit(900,'bandpass',.12,.12,300);
}
function updateGame(t,dt){
  /* globos que se mueven: suben y bajan, la fila del medio se desliza */
  balloons.forEach((B,i)=>{if(!B.alive)return;const row=Math.floor(i/3);B.g.position.y=B.by+Math.sin(t*1.6+B.ph)*.05;
    B.g.position.x=B.bx+(row===1?Math.sin(t*(GM.on?1.3:.4))*.3:Math.sin(t*.7+B.ph)*.03);B.g.rotation.z=Math.sin(t*1.1+B.ph)*.08});
  for(let k=GM.flying.length-1;k>=0;k--){const F=GM.flying[k];F.t+=dt/F.dur;const q=Math.min(1,F.t);
    F.dart.position.lerpVectors(F.from,F.end,q);F.dart.position.y+=Math.sin(q*Math.PI)*.06;
    if(q>=1){GM.flying.splice(k,1);
      if(F.B&&F.B.alive){const B=F.B;B.alive=false;B.g.visible=false;const wp=B.g.getWorldPosition(new THREE.Vector3());confetti(wp,B.gold?0xffc83a:GCOL[balloons.indexOf(B)]);
        const v=B.gold?2:1;GM.won+=v;addDollars(v);gHud();if(AU.on){noiseHit(2400,'highpass',.08,.5);noiseHit(160,'lowpass',.12,.4)}
        $('gTxt').textContent=B.gold?'🌟 ¡Globo dorado! +2 $':'💥 ¡Bien! +1 $';F.dart.position.copy(F.stick)}
      else{if(AU.on)noiseHit(500,'lowpass',.06,.35);$('gTxt').textContent='Casi… ¡apunta otra vez!'}
      if(GM.left===0&&!GM.flying.length)gEnd(t,GM.won?`🏆 ¡Has ganado ${GM.won} $!`:'Esta vez no ha habido suerte')}}
  if(GM.on&&GM.endT){const w=gWaitLeft();$('gAgain').textContent=w>0?`Otra ronda en ${w} s`:'Otra ronda';$('gAgain').disabled=w>0}
  /* confeti */
  let anyC=false;for(let i=0;i<CN;i++){if(cLife[i]<=0)continue;anyC=true;cLife[i]-=dt;cVel[i*3+1]-=6*dt;cPos[i*3]+=cVel[i*3]*dt;cPos[i*3+1]+=cVel[i*3+1]*dt;cPos[i*3+2]+=cVel[i*3+2]*dt;if(cLife[i]<=0)cPos[i*3+1]=-99}
  if(anyC||GM.on)cG.attributes.position.needsUpdate=true;
}
/* ---- «Tumba latas»: pirámide de 6 latas con caras, 3 bolas ---- */
const cnG=new THREE.Group();cnG.position.set(4.4+LDX,FY,LZ1-.72);cnG.rotation.y=Math.PI;scene.add(cnG);
const cnGreen=new THREE.MeshStandardMaterial({color:0x1d7a3a,roughness:.5});
const cnBack=new THREE.Mesh(new THREE.PlaneGeometry(2.5,2.3),new THREE.MeshStandardMaterial({map:canvasTex(256,(x,w)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#0f3a1c':'#165a2a';x.fillRect(i*w/8,0,w/8+1,w)}}),roughness:.9}));cnBack.position.set(0,1.15,-.5);cnG.add(cnBack);
for(const sx of[-1,1]){const p=new THREE.Mesh(new THREE.BoxGeometry(.1,2.9,.1),cnGreen);p.position.set(sx*1.25,1.45,.75);cnG.add(p);const p2=p.clone();p2.position.z=-.48;cnG.add(p2)}
const cnAwn=new THREE.Mesh(new THREE.BoxGeometry(2.75,.05,1.5),new THREE.MeshStandardMaterial({map:canvasTex(256,(x,w)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#f4ede0':'#1d7a3a';x.fillRect(i*w/8,0,w/8+1,w)}}),roughness:.6}));cnAwn.position.set(0,2.95,.15);cnAwn.rotation.x=.2;cnG.add(cnAwn);
const cnBulbs=new THREE.InstancedMesh(new THREE.SphereGeometry(.03,8,6),new THREE.MeshBasicMaterial({toneMapped:false}),12);for(let i=0;i<12;i++){d.position.set(-1.2+i*.218,2.74,.9);d.rotation.set(0,0,0);d.scale.setScalar(1);d.updateMatrix();cnBulbs.setMatrixAt(i,d.matrix);cnBulbs.setColorAt(i,new THREE.Color(2.2,1.8,1.1))}cnG.add(cnBulbs);
const cnWash=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.6),new THREE.MeshBasicMaterial({color:0xffd9a0,map:glowTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.18}));cnWash.position.set(0,1.25,-.49);cnG.add(cnWash);
const cnSign=neonSign('TUMBA LATAS',2.0,.4,'#7dff6a','rgba(90,255,80,.5)');cnSign.position.set(0,3.3,.45);cnSign.rotation.x=-.1;cnG.add(cnSign);
const cnShelf=new THREE.Mesh(new THREE.BoxGeometry(1.3,.9,.5),woodMat);cnShelf.position.set(0,.45,0);cnG.add(cnShelf);
const cnCounter=new THREE.Mesh(new THREE.BoxGeometry(2.5,.95,.4),woodMat);cnCounter.position.set(0,.475,1.0);cnG.add(cnCounter);
const cnCTop=new THREE.Mesh(new THREE.BoxGeometry(2.6,.05,.5),brassMat);cnCTop.position.set(0,.97,1.0);cnG.add(cnCTop);
const canFaces=FILMS.map((f,i)=>{const c=document.createElement('canvas');c.width=256;c.height=128;const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;const x=c.getContext('2d');
  const cols=['#c4122c','#1d4fd8','#e8a010','#22b35a','#7a2ad8','#e05a10'];x.fillStyle=cols[i%cols.length];x.fillRect(0,0,256,128);x.fillStyle='rgba(255,255,255,.85)';x.fillRect(0,8,256,6);x.fillRect(0,114,256,6);
  const im=new Image();im.onload=()=>{x.save();x.beginPath();x.arc(64,64,46,0,7);x.clip();const sz=Math.min(im.width,im.height)*.6;x.drawImage(im,(im.width-sz)/2,(im.height-sz)/2,sz,sz,18,18,92,92);x.restore();
    x.strokeStyle='#fff';x.lineWidth=4;x.beginPath();x.arc(64,64,46,0,7);x.stroke();x.fillStyle='#fff';x.font='900 30px "Big Shoulders Display",Impact,sans-serif';x.fillText('OPTIX',140,74);t.needsUpdate=true};im.src=f.still;return t});
const CAN_H=.17,CAN_R=.065,SHELF_Y=.9;
const CAN_HOME=[[-.14,0],[0,0],[.14,0],[-.07,1],[.07,1],[0,2]],CAN_SUP=[[],[],[],[0,1],[1,2],[3,4]];
const cans=CAN_HOME.map(([x0,row],i)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(CAN_R,CAN_R,CAN_H,20),[new THREE.MeshStandardMaterial({map:canFaces[i],roughness:.35,metalness:.2,emissive:0xffffff,emissiveMap:canFaces[i],emissiveIntensity:.35}),new THREE.MeshStandardMaterial({color:0xc8ccd0,metalness:.8,roughness:.3}),new THREE.MeshStandardMaterial({color:0xc8ccd0,metalness:.8,roughness:.3})]);
  m.rotation.y=Math.PI/2;cnG.add(m);m.userData.can=i;return{m,home:new THREE.Vector3(x0,SHELF_Y+CAN_H/2+row*CAN_H,0),down:false,falling:false,vel:new THREE.Vector3(),spin:new THREE.Vector3(),delay:0}});
const cBalls=[0,1,2].map(()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.045,16,12),new THREE.MeshStandardMaterial({color:0xf4ede0,roughness:.6}));m.visible=false;scene.add(m);return{m,vel:new THREE.Vector3(),live:false,fly:null}});
[cnBack,cnSign,cnCounter,cnShelf].forEach(o=>{o.userData.action='cans';lobbyTargets.push(o)});
function cansReset(){cans.forEach((c,i)=>{c.down=c.falling=false;c.delay=0;c.m.position.copy(c.home);c.m.rotation.set(0,Math.PI/2+(i*.7),0)});cBalls.forEach(b=>{b.m.visible=false;b.live=false;b.fly=null});GM.cansLast=0}
cansReset();
const cInv=new THREE.Quaternion();
function knock(c,dirLocal,pow){if(c.falling||c.down)return;c.falling=true;c.vel.copy(dirLocal).multiplyScalar(pow).add(new THREE.Vector3((Math.random()-.5)*.8,.9+Math.random()*.6,0));c.spin.set((Math.random()-.5)*14,(Math.random()-.5)*6,(Math.random()-.5)*14);
  if(AU.on){noiseHit(2600+Math.random()*900,'bandpass',.08,.35);noiseHit(400,'lowpass',.05,.2)}}
function cansThrow(cx,cy){gV.set(cx/innerWidth*2-1,-(cy/innerHeight)*2+1);gRay.setFromCamera(gV,camera);
  const hit=gRay.intersectObjects(cans.filter(c=>!c.falling&&!c.down).map(c=>c.m))[0];const bh=gRay.intersectObject(cnBack)[0];
  const end=hit?hit.point.clone():bh?bh.point.clone():gRay.ray.at(4,new THREE.Vector3());
  const b=cBalls[3-GM.left];GM.left--;gHud();const from=camera.position.clone().add(gTmp.set(.15,-.2,0).applyQuaternion(camera.quaternion));
  b.m.visible=true;b.m.position.copy(from);b.live=true;b.fly={from,end,t:0,dur:Math.max(.18,from.distanceTo(end)/11),can:hit?cans[hit.object.userData.can]:null,dir:gRay.ray.direction.clone()};
  if(AU.on)noiseHit(700,'bandpass',.15,.12,250)}
function updateCans(t,dt){
  cInv.copy(cnG.quaternion).invert();
  cBalls.forEach(b=>{if(!b.live)return;if(b.fly){const F=b.fly;F.t+=dt/F.dur;const q=Math.min(1,F.t);b.m.position.lerpVectors(F.from,F.end,q);b.m.position.y+=Math.sin(q*Math.PI)*.08;
      if(q>=1){const dl=F.dir.clone().applyQuaternion(cInv);dl.y=0;dl.normalize();
        if(F.can){knock(F.can,dl,2.4);const i=cans.indexOf(F.can),row=CAN_HOME[i][1];cans.forEach((o,j)=>{if(o!==F.can&&CAN_HOME[j][1]===row&&Math.abs(CAN_HOME[j][0]-CAN_HOME[i][0])<.15&&Math.random()<.3)knock(o,dl,1.6)})}
        b.vel.copy(F.dir).multiplyScalar(F.can?1.2:2);b.fly=null;GM.cansLast=t}}
    else{b.vel.y-=9.8*dt;b.m.position.addScaledVector(b.vel,dt);if(b.m.position.y<FY+.045){b.m.position.y=FY+.045;b.vel.y*=-.35;b.vel.x*=.7;b.vel.z*=.7}}});
  cans.forEach((c,i)=>{
    if(!c.falling&&!c.down&&CAN_SUP[i].some(j=>cans[j].falling||cans[j].down)){c.delay+=dt;if(c.delay>.07)knock(c,new THREE.Vector3((Math.random()-.5),0,-1).normalize(),.7)}
    if(!c.falling)return;c.vel.y-=9.8*dt;c.m.position.addScaledVector(c.vel,dt);c.m.rotation.x+=c.spin.x*dt;c.m.rotation.z+=c.spin.z*dt;
    if(c.m.position.z<-.42){c.m.position.z=-.42;c.vel.z*=-.3}
    const onShelf=Math.abs(c.m.position.x)<.62&&Math.abs(c.m.position.z)<.25,floorY=onShelf?SHELF_Y+CAN_R:CAN_R;
    if(c.m.position.y<floorY&&c.vel.y<0){c.m.position.y=floorY;c.vel.multiplyScalar(.35);c.vel.y=Math.abs(c.vel.y)*.3;c.spin.multiplyScalar(.4);
      if(c.vel.length()<.25){c.falling=false;c.down=true;c.m.rotation.x=Math.PI/2*(Math.random()<.5?1:-1)}}});
  if(GM.on&&GM.kind==='cans'&&!GM.endT&&GM.left===0&&cBalls.every(b=>!b.fly)&&t-GM.cansLast>1.6&&cans.every(c=>!c.falling)){
    const k=cans.filter(c=>c.down).length,pr=k===6?3:k>=4?1:0;GM.won=pr;if(pr)addDollars(pr);gHud();
    if(pr)confetti(cnG.localToWorld(new THREE.Vector3(0,1.3,.2)),0x7dff6a);
    gEnd(t,k===6?'🏆 ¡PLENO! Todas las latas: +3 $':pr?`🥫 ${k} latas al suelo: +${pr} $`:`Solo ${k} lata${k===1?'':'s'}… ¡otra vez será!`)}}
/* ---- «Grúa Optix»: máquina de gancho con cápsulas sorpresa; 3 intentos ---- */
const grG=new THREE.Group();grG.position.set(LW/2-.72,FY,LZ0+10.2);grG.rotation.y=-Math.PI/2;scene.add(grG);/* el frente mira al centro del vestíbulo */
const GR={W:1.12,D:.96,B:.86,T:1.98,FL:.9,HOME:new THREE.Vector3(.36,0,.27),CR:.072};
const grRed=new THREE.MeshStandardMaterial({color:0xb3121f,roughness:.38,metalness:.15}),grDark=new THREE.MeshStandardMaterial({color:0x14090b,roughness:.6});
const grBody=new THREE.Mesh(new THREE.BoxGeometry(GR.W,GR.B,GR.D),grRed);grBody.position.y=GR.B/2;grG.add(grBody);
const grTop=new THREE.Mesh(new THREE.BoxGeometry(GR.W,.3,GR.D),grRed);grTop.position.y=GR.T+.15;grG.add(grTop);
for(const [x,z] of[[-1,-1],[1,-1],[-1,1],[1,1]]){const p=new THREE.Mesh(new THREE.BoxGeometry(.05,GR.T-GR.B,.05),brassMat);p.position.set(x*(GR.W/2-.025),(GR.B+GR.T)/2,z*(GR.D/2-.025));grG.add(p)}
for(const y of[GR.B,GR.T]){const r=new THREE.Mesh(new THREE.BoxGeometry(GR.W+.02,.035,GR.D+.02),brassMat);r.position.y=y;grG.add(r)}
/* cristal: frente y laterales; el fondo es un panel oscuro con estrellas */
const grGlassM=new THREE.MeshStandardMaterial({color:0xbfe6ff,transparent:true,opacity:.1,roughness:.05,metalness:.3,depthWrite:false});
const grGlass=new THREE.Mesh(new THREE.PlaneGeometry(GR.W-.05,GR.T-GR.B-.04),grGlassM);grGlass.position.set(0,(GR.B+GR.T)/2,GR.D/2-.02);grG.add(grGlass);
for(const sx of[-1,1]){const g=new THREE.Mesh(new THREE.PlaneGeometry(GR.D-.05,GR.T-GR.B-.04),grGlassM);g.rotation.y=sx*Math.PI/2;g.position.set(sx*(GR.W/2-.02),(GR.B+GR.T)/2,0);grG.add(g)}
const grBack=new THREE.Mesh(new THREE.PlaneGeometry(GR.W-.05,GR.T-GR.B),new THREE.MeshBasicMaterial({map:canvasTex(256,(x,w)=>{const gr=x.createLinearGradient(0,0,0,w);gr.addColorStop(0,'#2a0d40');gr.addColorStop(1,'#0c0418');x.fillStyle=gr;x.fillRect(0,0,w,w);
  for(let i=0;i<70;i++){x.fillStyle=`rgba(255,${200+Math.random()*55|0},255,${.3+Math.random()*.6})`;const r=Math.random()*1.8+.4;x.beginPath();x.arc(Math.random()*w,Math.random()*w,r,0,7);x.fill()}})}));
grBack.position.set(0,(GR.B+GR.T)/2,-GR.D/2+.02);grG.add(grBack);
const grFloor=new THREE.Mesh(new THREE.PlaneGeometry(GR.W-.05,GR.D-.05),grDark);grFloor.rotation.x=-Math.PI/2;grFloor.position.y=GR.B+.005;grG.add(grFloor);
/* luz interior y tira de bombillas en el frontal */
const grLamp=new THREE.Mesh(new THREE.BoxGeometry(GR.W-.12,.02,.06),lampMat);grLamp.position.set(0,GR.T-.02,GR.D/2-.1);grG.add(grLamp);
const grBulbs=[];for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.018,8,6),new THREE.MeshBasicMaterial({color:0xffe9a0,toneMapped:false}));m.position.set(-GR.W/2+.08+i*(GR.W-.16)/8,GR.T+.15,GR.D/2+.005);grG.add(m);grBulbs.push(m)}
/* panel delantero: rótulo, palanca, botón y la trampilla de premios */
const grPanel=new THREE.Mesh(new THREE.PlaneGeometry(GR.W-.06,.5),new THREE.MeshBasicMaterial({map:canvasTex(512,(x,w)=>{x.fillStyle='#1a0709';x.fillRect(0,0,w,w);x.fillStyle='#ffd23a';x.font='900 64px "Big Shoulders Display",Impact,sans-serif';x.textAlign='center';x.textBaseline='middle';
  x.fillText('CÁPSULAS',w*.36,w*.42);x.fillStyle='#f4ede0';x.font='700 34px "Big Shoulders Display",Impact,sans-serif';x.fillText('PREMIOS EN DÓLARES',w*.36,w*.6);x.fillStyle='#000';x.fillRect(w*.72,w*.3,w*.24,w*.4);x.strokeStyle='#b08a4a';x.lineWidth=8;x.strokeRect(w*.72,w*.3,w*.24,w*.4)})}));
grPanel.material.map.repeat.set(1,.5);grPanel.material.map.offset.set(0,.25);grPanel.material.color.setScalar(.9);grPanel.position.set(0,.5,GR.D/2+.004);grG.add(grPanel);
const grDesk=new THREE.Mesh(new THREE.BoxGeometry(GR.W,.06,.2),grDark);grDesk.position.set(0,GR.B-.03,GR.D/2+.1);grG.add(grDesk);
const grStick=new THREE.Group();grStick.position.set(-.22,GR.B,GR.D/2+.1);grG.add(grStick);
{const r=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.12,8),brassMat);r.position.y=.06;grStick.add(r);const k=new THREE.Mesh(new THREE.SphereGeometry(.028,12,10),new THREE.MeshStandardMaterial({color:0xe8213a,roughness:.3}));k.position.y=.13;grStick.add(k)}
const grBtn=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.02,16),new THREE.MeshBasicMaterial({color:0x3cff7a,toneMapped:false}));grBtn.position.set(.05,GR.B+.01,GR.D/2+.1);grG.add(grBtn);
/* rampa de premios (rincón delantero derecho) */
const grChuteM=new THREE.MeshStandardMaterial({color:0xcfefff,transparent:true,opacity:.22,roughness:.1,depthWrite:false,side:THREE.DoubleSide});
for(const [w,x,z,ry] of[[.24,GR.HOME.x-.12,GR.HOME.z,Math.PI/2],[.24,GR.HOME.x,GR.HOME.z-.12,0]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,.16),grChuteM);m.position.set(x,GR.B+.08,z);m.rotation.y=ry;grG.add(m)}
const grSign=neonSign('GRÚA OPTIX',1.25,.3,'#4fd8ff','rgba(60,200,255,.55)');grSign.position.set(0,GR.T+.55,0);grG.add(grSign);
/* gancho: carro en el techo, cable y tres uñas */
const grCar=new THREE.Group();grCar.position.set(GR.HOME.x,GR.T-.08,GR.HOME.z);grG.add(grCar);
for(const sx of[-1,1]){const r=new THREE.Mesh(new THREE.BoxGeometry(.025,.025,GR.D-.08),brassMat);r.position.set(sx*(GR.W/2-.08),GR.T-.05,0);grG.add(r)}
grCar.add(new THREE.Mesh(new THREE.BoxGeometry(.1,.04,.1),grDark));
const grCable=new THREE.Mesh(new THREE.CylinderGeometry(.005,.005,1,6),new THREE.MeshStandardMaterial({color:0x999999,metalness:.8,roughness:.3}));grCable.geometry.translate(0,-.5,0);grCar.add(grCable);
const grHead=new THREE.Group();grCar.add(grHead);
grHead.add(new THREE.Mesh(new THREE.CylinderGeometry(.035,.045,.06,14),brassMat));
const grProngs=[];for(let i=0;i<3;i++){const piv=new THREE.Group();piv.rotation.y=i*Math.PI*2/3;grHead.add(piv);const h=new THREE.Group();h.position.set(.035,-.025,0);piv.add(h);
  const a=new THREE.Mesh(new THREE.BoxGeometry(.012,.09,.014),brassMat);a.position.y=-.045;h.add(a);const b2=new THREE.Mesh(new THREE.BoxGeometry(.012,.05,.014),brassMat);b2.position.set(-.014,-.1,0);b2.rotation.z=.6;h.add(b2);grProngs.push(h)}
function grOpen(k){grProngs.forEach(h=>h.rotation.z=.15+k*.55)}grOpen(.3);
/* cápsulas: dos medias esferas (tapa de color translúcida y base blanca) */
const grTopGeo=new THREE.SphereGeometry(GR.CR,16,8,0,Math.PI*2,0,Math.PI/2),grBotGeo=new THREE.SphereGeometry(GR.CR,16,8,0,Math.PI*2,Math.PI/2,Math.PI/2);
const grWhite=new THREE.MeshStandardMaterial({color:0xf4ede0,roughness:.35});
const GRCOL=[0xe8213a,0x2f7bff,0x22b35a,0xb44dff,0xff6a1a,0x18b8c8,0xff4fa0];
const grCapM=GRCOL.map(c=>new THREE.MeshStandardMaterial({color:c,roughness:.15,metalness:.1,emissive:c,emissiveIntensity:.15}));
const grGold=new THREE.MeshStandardMaterial({color:0xffc23a,roughness:.2,metalness:.7,emissive:0x664400});
const caps=[];{let k=0;for(let ly=0;ly<2;ly++)for(let ix=0;ix<4;ix++)for(let iz=0;iz<3;iz++){if(ly&&(ix+iz)%2)continue;
  const x=-.4+ix*.17+(ly?.08:0)+(Math.random()-.5)*.03,z=-.3+iz*.18+(ly?.09:0)+(Math.random()-.5)*.03;if(x>GR.HOME.x-.2&&z>GR.HOME.z-.2)continue;
  const g=new THREE.Group();const top=new THREE.Mesh(grTopGeo,grCapM[k%GRCOL.length]),bot=new THREE.Mesh(grBotGeo,grWhite);g.add(top,bot);
  const home=new THREE.Vector3(x,GR.B+GR.CR+ly*GR.CR*1.5,z),rot=new THREE.Euler((Math.random()-.5)*1.2,Math.random()*6,(Math.random()-.5)*1.2);
  g.position.copy(home);g.rotation.copy(rot);grG.add(g);top.userData.cap=bot.userData.cap=caps.length;
  const lab=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthTest:false,toneMapped:false}));lab.scale.set(.36,.18,1);lab.visible=false;grG.add(lab);
  caps.push({g,top,hit:[top,bot],home,rot,lab,taken:false,prize:0,vy:0,fall:0});k++}}
[grBody,grGlass,grPanel,grSign,grTop].forEach(o=>{o.userData.action='grua';lobbyTargets.push(o)});
{grG.updateMatrixWorld();GPOSES.grua={pos:grG.localToWorld(new THREE.Vector3(0,1.85,2.25)),look:grG.localToWorld(new THREE.Vector3(0,1.3,0))}}
{const a=new THREE.Vector3(0,1.42,2.25),b=new THREE.Vector3(0,1.08,0);cnG.updateMatrixWorld();GPOSES.cans={pos:cnG.localToWorld(a),look:cnG.localToWorld(b)}}
function prizeTex(p){const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');x.fillStyle=p?'#ffd23a':'#f4ede0';x.beginPath();x.roundRect?x.roundRect(8,8,240,112,30):x.rect(8,8,240,112);x.fill();
  x.fillStyle=p?'#c4122c':'#6a5a50';x.font='900 72px "Big Shoulders Display",Impact,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(p?`+${p} $`:'NADA',128,68);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
/* premios: la mayoría da 1 $, algunas 2 $ y las doradas 3 $; unas pocas vienen vacías */
function gruaReset(){const pz=caps.map((_,i)=>i<2?3:i<5?2:i<11?1:0).sort(()=>Math.random()-.5);
  caps.forEach((C,i)=>{C.taken=false;C.fall=0;C.prize=pz[i];C.g.visible=true;C.g.position.copy(C.home);C.g.rotation.copy(C.rot);C.top.material=C.prize===3?grGold:grCapM[i%GRCOL.length];C.lab.visible=false});
  GRU.st='idle';GRU.cap=null;grCar.position.set(GR.HOME.x,grCar.position.y,GR.HOME.z);GRU.len=.12;grOpen(.3)}
const GRU={st:'idle',t:0,cap:null,ok:false,slip:-1,len:.12,from:new THREE.Vector3(),to:new THREE.Vector3(),endT:0};
const _grV=new THREE.Vector3();
function gruaPick(cx,cy){if(GRU.st!=='idle'){$('gTxt').textContent='⏳ La grúa está trabajando…';return}
  gV.set(cx/innerWidth*2-1,-(cy/innerHeight)*2+1);gRay.setFromCamera(gV,camera);
  const h=gRay.intersectObjects(caps.filter(C=>!C.taken&&!C.fall).flatMap(C=>C.hit))[0];
  if(!h){if(AU.on)noiseHit(600,'lowpass',.15,.25);$('gTxt').textContent='Toca una cápsula de dentro de la máquina';return}
  const C=caps[h.object.userData.cap];GM.left--;gHud();GRU.cap=C;GRU.st='move';GRU.t=0;GRU.from.copy(grCar.position);
  GRU.to.set(C.g.position.x+(Math.random()-.5)*.05,grCar.position.y,C.g.position.z+(Math.random()-.5)*.05);
  /* agarra 2 de cada 3 veces y, aun así, a veces se le escapa por el camino */
  GRU.ok=Math.random()<.66;GRU.slip=GRU.ok&&Math.random()<.3?.3+Math.random()*.6:-1;
  $('gTxt').textContent='🕹️ Allá va…';if(AU.on)noiseHit(220,'lowpass',.5,.18,90)}
function grSay(C){C.lab.material.map=prizeTex(C.prize);C.lab.material.needsUpdate=true;C.lab.visible=true;C.lab.position.set(GR.HOME.x-.1,GR.B+.45,GR.D/2-.05);
  if(C.prize){GM.won+=C.prize;addDollars(C.prize);gHud();confetti(grG.localToWorld(_grV.set(GR.HOME.x,GR.B+.3,GR.HOME.z)),C.prize===3?0xffc23a:0x4fd8ff);$('gTxt').textContent=`🎁 ¡Premio! +${C.prize} $`}
  else $('gTxt').textContent='🎁 Esta venía vacía…';if(AU.on)noiseHit(1400,'bandpass',.12,.3,500)}
function updateGrua(t,dt){
  if(GM.on&&GM.kind==='grua'||GRU.st!=='idle')grBulbs.forEach((b,i)=>b.material.color.setHex(((t*6+i)|0)%2?0xffe9a0:0xff4a6a));
  const C=GRU.cap;GRU.t+=dt;const S=GRU.st,carY=grCar.position.y;
  if(S==='move'||S==='carry'){const d=Math.max(.2,GRU.from.distanceTo(GRU.to)/.45),k=Math.min(1,GRU.t/d),e=k*k*(3-2*k);grCar.position.lerpVectors(GRU.from,GRU.to,e);grOpen(S==='move'?.3+.4*k:0);
    if(S==='carry'&&C&&GRU.ok&&GRU.slip>=0&&k>GRU.slip){GRU.ok=false;C.fall=1;C.vy=0;$('gTxt').textContent='😬 ¡Se le ha escapado!';if(AU.on)noiseHit(500,'lowpass',.12,.3)}
    if(k>=1){GRU.t=0;GRU.st=S==='move'?'down':'drop'}}
  else if(S==='down'){const goal=carY-(C.g.position.y+GR.CR+.06);GRU.len=Math.min(goal,GRU.len+dt*.7);grOpen(.7);if(GRU.len>=goal){GRU.st='grab';GRU.t=0}}
  else if(S==='grab'){const k=Math.min(1,GRU.t/.4);grOpen(.7-k*(GRU.ok?.62:.4));if(k>=1){GRU.st='up';GRU.t=0;if(GRU.ok){C.taken=true}}}
  else if(S==='up'){GRU.len=Math.max(.12,GRU.len-dt*.6);if(!GRU.ok&&C&&GRU.t<.25)C.g.position.y+=dt*.15;if(GRU.len<=.12){GRU.st='carry';GRU.t=0;GRU.from.copy(grCar.position);GRU.to.set(GR.HOME.x,carY,GR.HOME.z)}}
  else if(S==='drop'){grOpen(Math.min(1,GRU.t/.3)*.8);if(GRU.t>.3&&C&&GRU.ok){GRU.ok=false;C.fall=2;C.vy=0}
    if(GRU.t>.8){GRU.st='idle';GRU.endT=t;if(C&&!C.taken)$('gTxt').textContent=GM.left?'Casi… prueba otra':'Casi…'}}
  grCable.scale.y=GRU.len;grHead.position.y=-GRU.len;
  /* la cápsula agarrada sigue al gancho; las que caen, con gravedad */
  if(C&&GRU.ok&&C.taken&&!C.fall){C.g.position.set(grCar.position.x,carY-GRU.len-.06-GR.CR,grCar.position.z)}
  for(const D of caps){if(!D.fall)continue;D.vy-=9.8*dt;D.g.position.y+=D.vy*dt;D.g.rotation.x+=dt*4;
    if(D.fall===1){const fl=GR.B+GR.CR;if(D.g.position.y<fl){D.g.position.y=fl;D.fall=0;D.taken=false;D.vy=0;if(AU.on)noiseHit(900,'bandpass',.08,.2)}}
    else if(D.g.position.y<GR.B-.3){D.fall=0;D.g.visible=false;grSay(D)}}
  if(!GM.on||GM.kind!=='grua')return;
  if(GRU.st==='idle'&&C&&!C.taken&&!C.fall&&C.g.position.y>C.home.y+.001){C.g.position.y=Math.max(C.home.y,C.g.position.y-dt*.4)}
  if(!GM.endT&&GM.left===0&&GRU.st==='idle'&&caps.every(D=>!D.fall)&&t-GRU.endT>1.3)gEnd(t,GM.won?`🏆 ¡Has sacado ${GM.won} $!`:'Hoy la grúa no ha querido soltar nada');}
