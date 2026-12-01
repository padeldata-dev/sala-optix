/* Vestíbulo: casetas de feria (globos con dardos, tumba latas, pesca el patito). */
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
const GKEYS={darts:'optix-globos-t',cans:'optix-latas-t',ducks:'optix-patos-t',shoot:'optix-tiro-t'},GWAIT=120;
const GPOSE={pos:new THREE.Vector3(),look:new THREE.Vector3()};{const a=new THREE.Vector3(0,1.8,3.75),b=new THREE.Vector3(0,1.9,0);gG.updateMatrixWorld();GPOSE.pos.copy(gG.localToWorld(a));GPOSE.look.copy(gG.localToWorld(b))}
const GPOSES={darts:GPOSE};
const GM={on:false,kind:'darts',left:3,won:0,flying:[],prev:null,endT:0};
function gWaitLeft(k){let t=0;try{t=+localStorage.getItem(GKEYS[k||GM.kind])||0}catch(e){}return Math.ceil(GWAIT-(Date.now()-t)/1000)}
function gResetBalloons(){const gold=Math.floor(Math.random()*9);const pick=FILMS.map((_,i)=>i).sort(()=>Math.random()-.5);
  balloons.forEach((B,i)=>{B.alive=true;B.g.visible=true;B.g.scale.setScalar(1);B.gold=i===gold;B.m.color.setHex(B.gold?0xffc83a:GCOL[i]);B.m.emissive.setHex(B.gold?0xffaa00:GCOL[i]);B.m.metalness=B.gold?.7:.05;B.m.emissiveIntensity=B.gold?.35:.12;
    B.dc.material.map=gFaces[pick[i%pick.length]]})}
function gHud(){const sy={darts:'➶',cans:'●',ducks:'🎣',shoot:'•'}[GM.kind];$('gDarts').textContent=sy.repeat(GM.left)+'·'.repeat((GM.max||3)-GM.left);$('gWon').textContent=GM.kind==='shoot'?GM.won+'/'+GM.max+' vasos':'+'+GM.won+' $'}
const GWAITMSG={shoot:'🔫 Están colocando los vasos otra vez',darts:'🎯 La caseta está recargando globos',cans:'🥫 Están volviendo a montar las latas',ducks:'🦆 Los patitos están volviendo al agua'};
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
  else{ducksReset();$('gTxt').textContent='🦆 Pesca 3 patitos'}
  gHud()}
function gEnd(t,msg){GM.endT=t;$('gTxt').textContent=msg;$('gAgain').hidden=false}
function gameExit(){if(!GM.on)return;GM.on=false;GM.flying.length=0;document.body.classList.remove('gaming');darts.forEach(d2=>d2.visible=false);cBalls.forEach(b=>b.m.visible=false);if(window.rifle)rifle.visible=false;
  const pv=GM.prev;if(pv&&pv.explore){Object.assign(P,pv.P);exploreOn=true;setMode('explore');setExploreUI(true);requestLock()}else{setMode('corridor')}
  yawT=pitchT=0}
const gRay=new THREE.Raycaster(),gV=new THREE.Vector2(),gTmp=new THREE.Vector3();
function gameThrow(cx,cy){
  if(!GM.on||GM.left<=0)return;if(GM.kind==='cans')return cansThrow(cx,cy);if(GM.kind==='shoot')return shootFire(cx,cy);if(GM.kind==='ducks')return ducksPick(cx,cy);gV.set(cx/innerWidth*2-1,-(cy/innerHeight)*2+1);gRay.setFromCamera(gV,camera);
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
/* ---- «Pesca el patito»: elige 3 patitos y mira qué premio llevan debajo ---- */
const dkG=new THREE.Group();dkG.position.set(LW/2-1.4,FY,LZ0+10.2);dkG.rotation.y=Math.PI;scene.add(dkG);
const dkTub=new THREE.Mesh(new THREE.CylinderGeometry(.98,1.04,.55,44,1,true),new THREE.MeshStandardMaterial({map:canvasTex(256,(x,w)=>{for(let i=0;i<16;i++){x.fillStyle=i%2?'#f4ede0':'#2f7bff';x.fillRect(i*w/16,0,w/16+1,w)}}),roughness:.5,side:THREE.DoubleSide}));
dkTub.material.map.wrapS=THREE.RepeatWrapping;dkTub.position.y=.275;dkG.add(dkTub);
const dkRim=new THREE.Mesh(new THREE.TorusGeometry(.99,.05,10,48),new THREE.MeshStandardMaterial({color:0xf4ede0,roughness:.4}));dkRim.rotation.x=Math.PI/2;dkRim.position.y=.55;dkG.add(dkRim);
const dkWaterT=canvasTex(256,(x,w)=>{x.fillStyle='#1d66c4';x.fillRect(0,0,w,w);for(let i=0;i<120;i++){x.strokeStyle=`rgba(180,225,255,${.1+Math.random()*.25})`;x.lineWidth=2;x.beginPath();const y=Math.random()*w,x0=Math.random()*w;x.moveTo(x0,y);x.quadraticCurveTo(x0+15,y-6,x0+30,y);x.stroke()}});dkWaterT.wrapS=dkWaterT.wrapT=THREE.RepeatWrapping;
const dkWater=new THREE.Mesh(new THREE.CircleGeometry(.97,44),new THREE.MeshStandardMaterial({map:dkWaterT,roughness:.15,metalness:.1,emissive:0x0a2a55}));dkWater.rotation.x=-Math.PI/2;dkWater.position.y=.46;dkG.add(dkWater);
const dkPole=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,2.6,10),brassMat);dkPole.position.set(-.95,1.3,.35);dkG.add(dkPole);
const dkSign=neonSign('PESCA EL PATITO',1.7,.34,'#ffe04a','rgba(255,220,60,.5)');dkSign.position.set(-.35,2.55,.35);dkSign.rotation.y=Math.PI/2;dkSign.position.set(-.85,2.5,0);dkG.add(dkSign);
const dkSignB=new THREE.Mesh(new THREE.PlaneGeometry(1.8,.42),new THREE.MeshBasicMaterial({color:0x140708}));dkSignB.position.set(-.35,2.55,.33);dkSignB.rotation.y=Math.PI/2;dkSignB.position.set(-.87,2.5,0);dkG.add(dkSignB);
const ducks=[];const duckM=new THREE.MeshStandardMaterial({color:0xffd21a,roughness:.35,emissive:0x553300}),beakM=new THREE.MeshStandardMaterial({color:0xff6a10,roughness:.4});
for(let i=0;i<10;i++){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(.085,16,12),duckM);b.scale.set(1.25,.8,1);b.position.y=.04;
  const h=new THREE.Mesh(new THREE.SphereGeometry(.05,14,10),duckM);h.position.set(.07,.12,0);const k=new THREE.Mesh(new THREE.ConeGeometry(.022,.055,8),beakM);k.rotation.z=-Math.PI/2;k.position.set(.125,.115,0);
  const e1=new THREE.Mesh(new THREE.SphereGeometry(.009,6,6),new THREE.MeshBasicMaterial({color:0x111111}));e1.position.set(.105,.14,.03);const e2=e1.clone();e2.position.z=-.03;
  g.add(b,h,k,e1,e2);dkG.add(g);b.userData.duck=i;h.userData.duck=i;const lab=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthTest:false,toneMapped:false}));lab.scale.set(.45,.22,1);lab.position.y=.42;lab.visible=false;g.add(lab);
  ducks.push({g,hit:[b,h],lab,a:i/10*Math.PI*2,r:.62+(i%2)*.14,picked:false,lift:0,prize:0,ph:Math.random()*6})}
[dkTub,dkRim,dkWater,dkSign,dkSignB].forEach(o=>{o.userData.action='ducks';lobbyTargets.push(o)});
{const C=dkG.position;GPOSES.ducks={pos:new THREE.Vector3(C.x-2.05,C.y+2.15,C.z+.4),look:new THREE.Vector3(C.x,C.y+.45,C.z)}}
{const a=new THREE.Vector3(0,1.42,2.25),b=new THREE.Vector3(0,1.08,0);cnG.updateMatrixWorld();GPOSES.cans={pos:cnG.localToWorld(a),look:cnG.localToWorld(b)}}
function ducksReset(){const pz=[0,0,0,0,0,0,1,1,1,2].sort(()=>Math.random()-.5);ducks.forEach((D,i)=>{D.picked=false;D.lift=0;D.prize=pz[i];D.lab.visible=false;D.g.visible=true})}
ducksReset();
function prizeTex(p){const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');x.fillStyle=p?'#ffd23a':'#f4ede0';x.beginPath();x.roundRect?x.roundRect(8,8,240,112,30):x.rect(8,8,240,112);x.fill();
  x.fillStyle=p?'#c4122c':'#6a5a50';x.font='900 72px "Big Shoulders Display",Impact,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(p?`+${p} $`:'NADA',128,68);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
function ducksPick(cx,cy){gV.set(cx/innerWidth*2-1,-(cy/innerHeight)*2+1);gRay.setFromCamera(gV,camera);
  const h=gRay.intersectObjects(ducks.filter(D=>!D.picked).flatMap(D=>D.hit))[0];if(!h){if(AU.on)noiseHit(600,'lowpass',.15,.25);$('gTxt').textContent='¡Al agua! Apunta a un patito';return}
  const D=ducks[h.object.userData.duck];D.picked=true;D.pickT=clock.elapsedTime;GM.left--;gHud();if(AU.on)noiseHit(1400,'bandpass',.12,.3,500)}
function updateDucks(t,dt){
  dkWaterT.offset.set(t*.02,t*.013);
  ducks.forEach((D,i)=>{if(!D.picked){D.a+=dt*(.32+(i%2)*.1)*(i%2?-1:1)}
    const x=Math.cos(D.a)*D.r,z=Math.sin(D.a)*D.r;D.g.position.set(x,.46+Math.sin(t*2+D.ph)*.012,z);D.g.rotation.y=-D.a+(i%2?Math.PI:0);
    if(D.picked){const e=t-D.pickT;D.lift=Math.min(1,e/.5);D.g.position.y+=D.lift*.5;D.g.rotation.x=Math.min(Math.PI,e*6)*(e<.5?1:1);
      if(e>.5&&!D.lab.visible){D.lab.material.map=prizeTex(D.prize);D.lab.material.needsUpdate=true;D.lab.visible=true;D.lab.position.y=-.25;
        if(D.prize){GM.won+=D.prize;addDollars(D.prize);gHud();confetti(D.g.getWorldPosition(new THREE.Vector3()),0xffd21a);$('gTxt').textContent=`🦆 ¡Premio! +${D.prize} $`}else $('gTxt').textContent='🦆 Este no llevaba nada…'}}});
  if(GM.on&&GM.kind==='ducks'&&!GM.endT&&GM.left===0&&ducks.every(D=>!D.picked||t-D.pickT>1.4))gEnd(t,GM.won?`🏆 ¡Has pescado ${GM.won} $!`:'Hoy los patitos no traían premio');}
