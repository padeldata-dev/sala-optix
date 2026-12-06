/* Modo zombis: zonas, puertas, zombis hechos a mano, pistola, sonidos, HUD, tipos de zombi, rondas y sangre. */
/* ---------- MODO ZOMBIS: un minuto después de bajar al sótano, salen por las puertas ---------- */
const ZM={state:'idle',t:0,round:0,pts:0,left:0,spawnT:0,pauseT:0,armed:false,mag:8,reload:0,cool:0,hp:100,hurtT:9,
  zs:[],deadT:0,draw:0,kick:0,flash:0,warned:false,best:0,red:0,groanT:0,msgT:0,banged:0};
try{ZM.best=+localStorage.getItem('optix-zm-best')||0}catch(e){}
const ZM_MAG=8,ZM_DELAY=35;
const bsLocal=(x,z)=>[-x,HZ1+LZ1+CL2-z];                    /* sótano local → mundo (es su propia inversa) */
function zWalk(x,z){if(z<LZ0+.2){/* el pasillo: solo por el centro, sin meterse en las salas */return z>BACK+.6&&Math.abs(x)<CW/2-.35}if(z>LZ1-.05)return baseWalk(x,z);const b=BSM.below;BSM.below=false;const r=walkable(x,z);BSM.below=b;return r}
function zFloor(x,z){return z>LZ1?stairY(x,z):FY}
/* zonas: sótano, escalera/túnel o vestíbulo; para cambiar de zona se pasa por la escalera */
function zZone(x,z){if(z<LZ1-.05)return'lobby';return bsLocal(x,z)[1]>STZ0-.3?'stairs':'base'}
/* si el zombi o tú estáis en una sala del sótano, la ruta pasa por su puerta */
function zTarget(z){const t=zTarget0(z);return zZone(z.x,z.z)==='base'?zRuta(z,t):t}
function zTarget0(z){const pz=BSM.below?zZone(P.x,P.z):'lobby',zz=zZone(z.x,z.z);
  /* si estás en el pasillo, primero van a la entrada del pasillo y luego a por ti */
  if(pz==='lobby'&&zz==='lobby'&&P.z<LZ0+.2&&z.z>LZ0+.2&&Math.abs(z.x)>CW/2-.6)return[Math.max(-.6,Math.min(.6,z.x*.1)),LZ0-.4];
  if(pz===zz)return[P.x,P.z];
  /* si subes al vestíbulo solo te siguen unos pocos (ZM.sube); el resto se queda rondando al pie de la escalera */
  if(pz==='lobby'&&ZM.sube&&!ZM.sube.has(z)&&zz!=='lobby')return bsLocal(z.side*1.8,STZ0-1.8);
  if(zz==='base'){const b=bsLocal(0,STZ0+.5);return b}
  if(zz==='stairs')return pz==='lobby'?[0,LZ1-1.0]:bsLocal(0,STZ0-.7);
  return[0,LZ1+.4]}
/* luces del sótano (virtuales: el reparto de luces escoge las más cercanas) */
const zmBulbL=new THREE.PointLight(0xffb070,0,10,1.4);zmBulbL.position.set(0,bulbY,LZ1*2+7-bulbZ);scene.add(zmBulbL);
const zmRedL=new THREE.PointLight(0xff1a10,0,14,1.2);zmRedL.position.set(0,FY-.4,LZ1*2+7-BMID);scene.add(zmRedL);
const zmFlashL=new THREE.PointLight(0xffc080,0,7,1.6);scene.add(zmFlashL);
/* puertas por las que salen */
const ZDOORS=[[2.6,BZ0,0],[-5.3,BZ0,0],[-BW/2,BMID+2.8,Math.PI/2],[BW/2,BMID+3.0,-Math.PI/2],[BW/2+2.4,BMID-3.8+2.2,Math.PI,'lab'],[1.8,BZ0-3.6,-Math.PI/2,'cine'],[BW/2+6,BMID+.5,-Math.PI/2,'archivo'],[-BW/2-6,BMID+.5,Math.PI/2,'calderas']].map(([x,z,ry,zone],i)=>{
  const g=new THREE.Group();g.position.set(x,BASE_Y,z);g.rotation.y=ry;bsG.add(g);
  const wood=bm({map:bsTex(256,(c,w)=>{c.fillStyle='#3b2a1c';c.fillRect(0,0,w,w);for(let k=0;k<5;k++){c.fillStyle=`rgb(${48+Math.random()*20|0},${33+Math.random()*12|0},${22+Math.random()*8|0})`;c.fillRect(k*w/5+2,0,w/5-4,w)}
    for(let k=0;k<400;k++){c.fillStyle=`rgba(0,0,0,${Math.random()*.25})`;c.fillRect(Math.random()*w,Math.random()*w,1,6+Math.random()*20)}
    c.fillStyle='rgba(90,40,20,.5)';c.fillRect(0,w*.2,w,10);c.fillRect(0,w*.75,w,10);
    if(i===0){c.save();c.translate(w/2,w*.45);c.rotate(-.12);c.fillStyle='rgba(170,20,20,.85)';c.font='900 40px "Big Shoulders Display",Impact,sans-serif';c.textAlign='center';c.fillText('NO ENTRAR',0,0);c.restore()}}),color:0x9a8a78});
  const frame=bm({color:0x1c140e}),voidM=new THREE.MeshBasicMaterial({color:0x000000});
  const fr=(w,h,px,py)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,.14),frame);m.position.set(px,py,.03);g.add(m)};
  fr(.1,2.1,-.55,1.05);fr(.1,2.1,.55,1.05);fr(1.2,.1,0,2.13);
  const hole=new THREE.Mesh(new THREE.PlaneGeometry(1.0,2.08),voidM);hole.position.set(0,1.04,.025);g.add(hole);
  const glow=new THREE.Mesh(new THREE.PlaneGeometry(1.0,2.08),new THREE.MeshBasicMaterial({color:0x8a0a06,map:glowTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0}));glow.position.set(0,.8,.03);g.add(glow);
  const hinge=new THREE.Group();hinge.position.set(-.5,0,.06);g.add(hinge);
  const leaf=new THREE.Mesh(new THREE.BoxGeometry(1.0,2.06,.05),wood);leaf.position.set(.5,1.03,0);hinge.add(leaf);
  const knob=new THREE.Mesh(new THREE.SphereGeometry(.03,8,6),bm({color:0x6a5a3a}));knob.position.set(.88,1.0,.04);hinge.add(knob);
  return{g,hinge,glow,x,z,ry,zone,open:0,want:0,shake:0,i}});
/* puntos de entrada (local del sótano): un poco hacia dentro desde cada puerta */
ZDOORS.forEach(d=>{const nx=Math.sin(d.ry),nz=Math.cos(d.ry);d.out=[d.x-nx*.55,d.z-nz*.55];d.in=[d.x+nx*1.1,d.z+nz*1.1]});
/* ---- zombis hechos a mano: articulaciones y animación por código ---- */
const zGeo={limb:new THREE.CylinderGeometry(.065,.055,1,8),limbT:new THREE.CylinderGeometry(.085,.07,1,8),joint:new THREE.SphereGeometry(1,8,6),
  torso:new THREE.CylinderGeometry(.19,.16,.62,10),hips:new THREE.CylinderGeometry(.165,.17,.2,10),head:new THREE.SphereGeometry(.125,14,10),
  eye:new THREE.SphereGeometry(.018,6,5),foot:new THREE.BoxGeometry(.11,.07,.25),hand:new THREE.BoxGeometry(.08,.11,.04),jaw:new THREE.BoxGeometry(.13,.05,.1),
  hair:new THREE.SphereGeometry(.125,12,8,0,Math.PI*2,0,Math.PI*.42),hitHead:new THREE.SphereGeometry(touch?.2:.16,8,6),hitBody:new THREE.BoxGeometry(touch?.62:.5,1.15,touch?.45:.36),hitLeg:new THREE.BoxGeometry(touch?.24:.19,.5,touch?.28:.22),shadow:new THREE.PlaneGeometry(1,1)};
const zSkinT=bsTex(128,(c,w)=>{c.fillStyle='#fff';c.fillRect(0,0,w,w);for(let i=0;i<90;i++){c.fillStyle=Math.random()<.6?`rgba(60,70,40,${.15+Math.random()*.3})`:`rgba(110,10,10,${.2+Math.random()*.4})`;c.beginPath();c.arc(Math.random()*w,Math.random()*w,2+Math.random()*9,0,7);c.fill()}});
const zClothT=bsTex(128,(c,w)=>{c.fillStyle='#fff';c.fillRect(0,0,w,w);for(let i=0;i<120;i++){c.fillStyle=Math.random()<.7?`rgba(0,0,0,${Math.random()*.35})`:`rgba(120,0,0,${.3+Math.random()*.4})`;c.fillRect(Math.random()*w,Math.random()*w,2+Math.random()*10,2+Math.random()*14)}
  c.globalCompositeOperation='destination-out';for(let i=0;i<7;i++){c.beginPath();c.arc(Math.random()*w,w*(.75+Math.random()*.3),5+Math.random()*10,0,7);c.fill()}});
const zShadowT=bsTex(64,(c,w)=>{const g=c.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);g.addColorStop(0,'rgba(0,0,0,.65)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,w,w)});
const zFaceT=(()=>{const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,128);
  for(let i=0;i<60;i++){x.fillStyle=`rgba(70,80,50,${Math.random()*.3})`;x.beginPath();x.arc(Math.random()*256,Math.random()*128,2+Math.random()*7,0,7);x.fill()}
  x.fillStyle='#1d1a16';x.fillRect(0,0,256,30);for(let i=0;i<40;i++){x.fillRect(Math.random()*256,26,3,4+Math.random()*12)}x.fillRect(96,0,160,64);
  const F=64;x.fillStyle='rgba(20,10,8,.9)';for(const dx of[-11,11]){x.beginPath();x.ellipse(F+dx,52,8,6,0,0,7);x.fill()}
  x.fillStyle='rgba(60,10,10,.9)';x.beginPath();x.ellipse(F,78,11,6,0,0,7);x.fill();x.fillStyle='rgba(210,200,160,.8)';for(let i=-2;i<=2;i++)x.fillRect(F+i*4-1,73,2.5,4);
  x.strokeStyle='rgba(120,10,10,.85)';x.lineWidth=2.5;for(let i=0;i<5;i++){const sx=F-14+Math.random()*28;x.beginPath();x.moveTo(sx,82);x.lineTo(sx+(Math.random()-.5)*4,98+Math.random()*25);x.stroke()}
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t})();
const zHairM=new THREE.MeshLambertMaterial({color:0x14110e});
const zEyeM=new THREE.MeshBasicMaterial({color:0xffd040,toneMapped:false});zEyeM.color.setRGB(3,1.6,.3);
const Z_SHIRTS=[0x4a4339,0x2c3448,0x5a2420,0x283226,0x5e584c,0x322a2a],Z_PANTS=[0x1e2128,0x332c22,0x242424,0x2c3448],Z_SKIN=[0x6e7a5c,0x7a7c66,0x65705a,0x80786a];
function zMat(col,map){return new THREE.MeshLambertMaterial({color:col,map,emissive:col,emissiveIntensity:.1,alphaTest:map===zClothT?.5:0})}
/* junta los hijos directos de un grupo que comparten material (se hornea su posición en la geometría) */
function zMergeKids(g,mat){const ks=g.children.filter(c=>c.isMesh&&c.material===mat&&!c.children.length);if(ks.length<2)return;let n=0;
  const geos=ks.map(c=>{c.updateMatrix();const q=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();q.applyMatrix4(c.matrix);n+=q.attributes.position.count;return q});
  const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2);let k=0;
  geos.forEach(q=>{P.set(q.attributes.position.array,k*3);N.set(q.attributes.normal.array,k*3);if(q.attributes.uv)U.set(q.attributes.uv.array,k*2);k+=q.attributes.position.count});
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.setAttribute('uv',new THREE.BufferAttribute(U,2));G.computeBoundingSphere();
  ks.forEach(c=>g.remove(c));g.add(new THREE.Mesh(G,mat))}
function makeZombie(runner){const root=new THREE.Group();root.userData.sinZona=true;/* sube al vestíbulo: no lo ocultan las zonas */const k=.93+Math.random()*.15,pick=a=>a[Math.random()*a.length|0];
  const sc=pick(Z_SKIN),skin=zMat(sc,zSkinT),face=zMat(sc,zFaceT),shirt=zMat(pick(Z_SHIRTS),zClothT),pants=zMat(pick(Z_PANTS),zClothT);shirt.side=pants.side=THREE.DoubleSide;
  const body=new THREE.Group();body.scale.setScalar(k);root.add(body);
  const M=(geo,mat,parent,x,y,z,sx,sy,sz)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);if(sx)m.scale.set(sx,sy,sz);parent.add(m);return m};
  const hips=new THREE.Group();hips.position.y=.95;body.add(hips);M(zGeo.hips,pants,hips,0,0,0);
  const spine=new THREE.Group();spine.position.y=.08;hips.add(spine);M(zGeo.torso,shirt,spine,0,.33,0);
  const neck=new THREE.Group();neck.position.set(0,.66,.02);spine.add(neck);M(zGeo.limb,skin,neck,0,.05,0,.9,.12,.9);
  const head=M(zGeo.head,face,neck,0,.19,.02,1,1.12,1.05);const hair=new THREE.Mesh(zGeo.hair,zHairM);hair.rotation.x=-.5;hair.position.set(0,.01,-.01);hair.scale.setScalar(1.06);head.add(hair);
  for(const sx of[-.042,.042])M(zGeo.eye,zEyeM,head,sx,.035,.112);
  const jaw=M(zGeo.jaw,skin,head,0,-.11,.04);
  const leg=sx=>{const th=new THREE.Group();th.position.set(sx*.1,-.02,0);hips.add(th);M(zGeo.limbT,pants,th,0,-.22,0,1,.46,1);
    const kn=new THREE.Group();kn.position.y=-.45;th.add(kn);M(zGeo.limb,pants,kn,0,-.22,0,1.05,.45,1.05);M(zGeo.foot,skin,kn,0,-.46,.06);return{th,kn}};
  const arm=sx=>{const sh=new THREE.Group();sh.position.set(sx*.22,.6,0);spine.add(sh);M(zGeo.joint,shirt,sh,0,0,0,.08,.08,.08);M(zGeo.limb,shirt,sh,0,-.16,0,1,.32,1);
    const el=new THREE.Group();el.position.y=-.32;sh.add(el);M(zGeo.limb,skin,el,0,-.14,0,.85,.3,.85);M(zGeo.hand,skin,el,0,-.33,0);return{sh,el}};
  const L={hips,spine,neck,head,jaw,lL:leg(-1),lR:leg(1),aL:arm(-1),aR:arm(1)};
  /* menos llamadas de dibujo: en cada articulación, las piezas del mismo material van en una sola malla */
  for(const a of[L.aL,L.aR]){zMergeKids(a.sh,shirt);zMergeKids(a.el,skin)}zMergeKids(head,zEyeM);
  const hitH=new THREE.Mesh(zGeo.hitHead,new THREE.MeshBasicMaterial({visible:false}));hitH.position.y=.2;neck.add(hitH);
  const hitB=new THREE.Mesh(zGeo.hitBody,new THREE.MeshBasicMaterial({visible:false}));hitB.position.y=.45;hips.add(hitB);
  /* las piernas también reciben: muslo y espinilla de cada una */
  const hitL=[];for(const k of['lL','lR'])for(const [j,y] of[['th',-.22],['kn',-.24]]){const m=new THREE.Mesh(zGeo.hitLeg,hitB.material);m.position.y=y;L[k][j].add(m);m.userData.leg=k;m.userData.low=j==='kn';hitL.push(m)}
  const sh=new THREE.Mesh(zGeo.shadow,new THREE.MeshBasicMaterial({map:zShadowT,transparent:true,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.position.y=.01;sh.scale.setScalar(.9);root.add(sh);
  const z={root,body,L,mats:[skin,shirt,pants,face],hitH,hitB,hitL,shadow:sh,k,runner,ph:Math.random()*6,limp:Math.random()<.35?.5+Math.random()*.5:0,
    armOff:Math.random()<.25?1:0,tilt:(Math.random()-.5)*.5,x:0,z:0,dir:0,hp:100,state:'enter',st:0,atk:0,atkHit:false,flinch:0,side:Math.random()<.5?1:-1,groan:2+Math.random()*5};
  hitH.userData.z=z;hitB.userData.z=z;hitL.forEach(m=>m.userData.z=z);hitH.userData.head=true;return z}
function zPose(z,dt){const L=z.L,run=z.runner,sp=z.moving?(run?2.6:1.0):0;z.ph+=dt*(run?7:4.2)*(z.moving?1:.25);const p=z.ph,s=Math.sin(p),c=Math.cos(p);
  const sw=z.moving?(run?.85:.45):.06;
  L.lL.th.rotation.x=s*sw;L.lR.th.rotation.x=-s*sw*(1-z.limp*.6);
  L.lL.kn.rotation.x=Math.max(0,-c)*sw*1.3;L.lR.kn.rotation.x=Math.max(0,c)*sw*1.3*(1-z.limp*.5)+z.limp*.25;
  L.hips.position.y=.95-Math.abs(s)*.04-z.limp*.04*Math.max(0,c);L.hips.rotation.z=s*.06+z.limp*.07;
  const lean=run?.45:.22;L.spine.rotation.x=lean+z.flinch*-.6;L.spine.rotation.z=Math.sin(p*.5)*.08;L.spine.rotation.y=s*.12;
  L.neck.rotation.set(-.25+Math.sin(p*.7)*.08,Math.sin(p*.37)*.25,z.tilt+Math.sin(p*.5)*.1);L.jaw.rotation.x=.15+Math.abs(Math.sin(p*1.7))*.25;
  let aU=-1.35,aE=-.25;if(run){aU=-.6;aE=-1.2}
  const atk=z.atk>0?Math.sin(Math.min(1,1-z.atk/.9)*Math.PI):0;
  L.aL.sh.rotation.set(aU+Math.sin(p*.5)*.12-atk*.5+(z.armOff?1.25:0),0,.12);L.aR.sh.rotation.set(aU+Math.sin(p*.5+1.3)*.12-atk*.5+(run?-s*.6:0),0,-.12);
  L.aL.el.rotation.x=aE+(z.armOff?.2:0);L.aR.el.rotation.x=aE-atk*.4;if(run)L.aL.sh.rotation.x+=s*.6}
/* ---- ZOMBI ANIMADO de Fran: malla con esqueleto y animaciones (caminar, atacar, morir). Las cajas invisibles siguen sirviendo de blanco para los disparos ---- */
const ZG={state:0,scene:null,clips:{}};
/* los zombis vuelven a ser los propios de la web (Fran los prefiere al modelo GLB); el código del GLB queda listo por si llega uno mejor */
const ZG_ON=false;
function zgLoad(){if(!ZG_ON||ZG.state||!gltfL||!THREE.SkeletonUtils)return;ZG.state=1;
  gltfL.load('media/models/zombi-optix.glb',gl=>{ZG.scene=gl.scene;gl.animations.forEach(c=>{const n=c.name.toLowerCase();ZG.clips[/camin|walk/.test(n)?'walk':/corr|run/.test(n)?'run':/ataq|attack/.test(n)?'atk':/golpe|hit/.test(n)?'hit':/muer|death/.test(n)?'die':n]=c});
    /* los colores del modelo vienen en sRGB por vértice: se pasan a lineal para que no salgan lavados */
    gl.scene.traverse(o=>{const c=o.geometry&&o.geometry.attributes.color;if(!c||c.__lin)return;const A=c.array,dv=A instanceof Uint8Array?255:A instanceof Uint16Array?65535:1,n=c.itemSize,a=new Float32Array(c.count*n),t=new THREE.Color();
      for(let i=0;i<c.count;i++){t.setRGB(A[i*n]/dv,A[i*n+1]/dv,A[i*n+2]/dv).convertSRGBToLinear();a[i*n]=t.r;a[i*n+1]=t.g;a[i*n+2]=t.b;if(n===4)a[i*n+3]=1}
      const na=new THREE.BufferAttribute(a,n);na.__lin=true;o.geometry.setAttribute('color',na)});
    const b=new THREE.Box3().setFromObject(gl.scene);ZG.h=b.max.y-b.min.y;ZG.state=2;
    /* el sujeto del tanque también pasa al modelo nuevo, flotando a cámara lenta */
    const L=LAB.zomb;if(L&&!L.mix){zgSkin(L);L.mats.forEach(m=>{m.emissive.setHex(0x2aff60);m.emissiveIntensity=.15;m.userData.em0=.15});if(L.act.walk)L.act.walk.timeScale=.12}},undefined,()=>{ZG.state=3})}
function zgSkin(z){if(ZG.state!==2)return;const m=THREE.SkeletonUtils.clone(ZG.scene);const s=1.8/ZG.h*z.k;m.scale.setScalar(s);
  const mats=[];m.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.material=o.material.clone();o.material.vertexColors=true;o.material.color.setScalar(1.7);o.material.emissive=new THREE.Color(0x6a0c0c);o.material.emissiveIntensity=.1;mats.push(o.material)}});
  z.root.add(m);z.body.traverse(o=>{if(o.isMesh&&!o.userData.z)o.visible=false});
  z.mats=mats;if(z.tint)zTint(z);z.glb=m;z.mix=new THREE.AnimationMixer(m);z.act={};for(const k in ZG.clips)z.act[k]=z.mix.clipAction(ZG.clips[k]);
  if(z.act.walk){z.act.walk.time=Math.random()*ZG.clips.walk.duration;z.act.walk.play()}
  if(z.act.run&&z.runner){z.act.walk&&z.act.walk.stop();z.act.run.play();z.cur='run'}else z.cur='walk';
  ['atk','die','hit'].forEach(k=>{const a=z.act[k];if(a){a.setLoop(THREE.LoopOnce,1);a.clampWhenFinished=true}});z.prevAtk=0;z.prevFl=0}
function zgPose(z,dt){if(!z.mix)return;
  const to=k=>{if(z.cur===k||!z.act[k])return;const a=z.act[k],b=z.act[z.cur];a.reset().play();if(b)a.crossFadeFrom(b,k==='die'?.15:.2,false);z.cur=k};
  const loco=z.runner&&z.act.run?'run':'walk';
  if(z.state==='dead'){to('die');z.glb.position.y=z.st>3?-(z.st-3)*.3:0}
  else if(z.atk>0&&z.prevAtk<=0)to('atk');
  else if(z.flinch>z.prevFl+.3&&z.cur!=='atk'&&z.act.hit)to('hit');
  else if((z.cur==='atk'&&z.atk<=0)||(z.cur==='hit'&&z.act.hit.time>=z.act.hit.getClip().duration-.02))to(loco);
  z.prevAtk=z.atk;z.prevFl=z.flinch;
  const L=z.act[loco];if(L)L.timeScale=z.moving?Math.max(.6,z.speed/(z.runner?2.3:.8)):.25;
  z.mix.update(dt)}
{const _mk=makeZombie,_po=zPose;makeZombie=function(r){const z=_mk(r);zgSkin(z);return z};zPose=function(z,dt){_po(z,dt);zgPose(z,dt)}}
/* ---- pistola en primera persona ---- */
scene.add(camera);
const gun=new THREE.Group();gun.visible=false;camera.add(gun);
{const metal=new THREE.MeshStandardMaterial({color:0x141518,metalness:.25,roughness:.5,emissive:0x040405,envMapIntensity:.08}),grip=new THREE.MeshStandardMaterial({color:0x221c18,roughness:.85,emissive:0x060404,envMapIntensity:.08}),
    skinM=new THREE.MeshStandardMaterial({color:0x1d1d20,roughness:.9,emissive:0x060606,envMapIntensity:.08});
  const B=(w,h,d,x,y,z,m,rx)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);if(rx)b.rotation.x=rx;gun.add(b);return b};
  gun.userData.slide=B(.03,.032,.19,0,0,0,metal);B(.028,.02,.15,0,-.024,.01,metal);B(.028,.1,.045,0,-.075,.06,grip,-.22);
  B(.006,.01,.012,0,.021,-.085,metal);B(.022,.008,.01,0,.02,.085,metal);
  const tg=new THREE.Mesh(new THREE.TorusGeometry(.017,.004,5,10,Math.PI),metal);tg.position.set(0,-.036,.02);tg.rotation.set(0,Math.PI/2,Math.PI);gun.add(tg);
  B(.055,.085,.075,.004,-.085,.075,skinM,-.22);B(.02,.024,.06,-.024,-.04,.04,skinM);B(.06,.06,.12,.0,-.115,.15,new THREE.MeshStandardMaterial({color:0x22232a,roughness:.9}),-.4);
  const fl=new THREE.Sprite(new THREE.SpriteMaterial({map:bsTex(64,(c,w)=>{const g=c.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);g.addColorStop(0,'rgba(255,250,220,1)');g.addColorStop(.25,'rgba(255,190,80,.9)');g.addColorStop(1,'rgba(255,90,0,0)');c.fillStyle=g;
    c.beginPath();for(let i=0;i<10;i++){const a=i/10*Math.PI*2,r=i%2?w*.18:w*.5;c.lineTo(w/2+Math.cos(a)*r,w/2+Math.sin(a)*r)}c.fill()}),color:0xffffff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));
  fl.material.color.setRGB(3,2.4,1.6);fl.scale.set(.16,.16,1);fl.position.set(0,.005,-.13);fl.visible=false;gun.add(fl);gun.userData.flash=fl}
gun.position.set(.16,-.15,-.36);gun.scale.setScalar(.72);
/* ---- sonidos ---- */
function zmShot(W){W=W||WEAPONS.pistola;if(W.pop)zmPopShot();if(!AU.on)return;
  /* disparo grabado (Free Firearm Sound Library, CC0) con un golpe grave sintetizado debajo para que pegue en el pecho */
  {const s=!W.pop&&!W.ray&&SND_TIRO[ZM.wpn];if(s&&sndPlay(s,{g:W.pellets>1?.75:W.auto?.5:.62,jit:.07})){noiseHit(W.pellets>1?90:140,'lowpass',W.pellets>1?.35:.2,W.pellets>1?.55:.35,45);return}}
  if(W.pop){noiseHit(1500+Math.random()*1500,'bandpass',.05,.35);noiseHit(300,'lowpass',.06,.25);return}
  if(W.ray){const c=AU.ctx,t=aNow(),o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.setValueAtTime(1800,t);o.frequency.exponentialRampToValueAtTime(140,t+.25);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(g).connect(AU.master);o.start(t);o.stop(t+.32);return}
  if(W.pellets>1){noiseHit(1500,'lowpass',.35,1,180);noiseHit(90,'lowpass',.5,1,40);return}
  if(W.auto){noiseHit(3000,'lowpass',.12,.6,400);noiseHit(160,'lowpass',.18,.6,60);return}
  noiseHit(2400,'lowpass',.22,.9,250);noiseHit(140,'lowpass',.4,.9,50);noiseHit(5200,'highpass',.05,.35)}
function zmClick(f){if(AU.on)noiseHit(f||3200,'bandpass',.03,.25)}
function zmGroan(z,loud){if(!AU.on)return;const wx=z.x,wz=z.z,d=Math.hypot(wx-P.x,wz-P.z);if(d>16)return;
  /* voces grabadas (pack de zombis de artisticdude, CC0); si aún no han cargado, la voz sintetizada */
  if(sndZombi(z,loud?(Math.random()<.5?'grita':'gru'):(Math.random()<.6?'gime':'gru'),loud?.6:.42))return;
  const c=AU.ctx,t=aNow(),o=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain(),lfo=c.createOscillator(),lg=c.createGain(),pan=c.createStereoPanner?c.createStereoPanner():null;
  const base=((z.runner?95:70)+Math.random()*30)/Math.pow(z.S||1,1.6),dur=.8+Math.random()*.9;o.type='sawtooth';o.frequency.setValueAtTime(base*1.25,t);o.frequency.exponentialRampToValueAtTime(base*.8,t+dur);
  lfo.frequency.value=6+Math.random()*5;lg.gain.value=base*.06;lfo.connect(lg).connect(o.frequency);
  f.type='bandpass';f.frequency.setValueAtTime(420+Math.random()*300,t);f.Q.value=2.2;const v=(loud?.5:.32)/(1+d*.35);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.12);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  let node=o.connect(f).connect(g);if(pan){const rel=((wx-P.x)*Math.cos(P.yaw)-(wz-P.z)*Math.sin(P.yaw))/(d||1);pan.pan.value=Math.max(-1,Math.min(1,rel*.85));node=node.connect(pan)}node.connect(AU.master);
  o.start(t);lfo.start(t);o.stop(t+dur+.05);lfo.stop(t+dur+.05)}
function zmChord(fs,dur,g){if(!AU.on)return;const c=AU.ctx,t=aNow();fs.forEach((f,i)=>{const o=c.createOscillator(),e=c.createGain(),lp=c.createBiquadFilter();o.type='sawtooth';o.frequency.value=f;lp.type='lowpass';lp.frequency.value=700;
  e.gain.setValueAtTime(0,t+i*.02);e.gain.linearRampToValueAtTime(g,t+.08+i*.02);e.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(lp).connect(e).connect(AU.bus||AU.master);o.start(t);o.stop(t+dur+.1)})}
function zmSiren(){if(!AU.on)return;const c=AU.ctx,t=aNow(),o=c.createOscillator(),e=c.createGain();o.type='square';o.frequency.setValueAtTime(420,t);
  for(let i=0;i<6;i++){o.frequency.linearRampToValueAtTime(620,t+i*.6+.3);o.frequency.linearRampToValueAtTime(420,t+i*.6+.6)}
  const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1400;e.gain.setValueAtTime(.0001,t);e.gain.linearRampToValueAtTime(.09,t+.2);e.gain.setValueAtTime(.09,t+3.4);e.gain.exponentialRampToValueAtTime(.0001,t+3.7);
  o.connect(lp).connect(e).connect(AU.master);o.start(t);o.stop(t+3.8)}
/* ---- interfaz ---- */
function zmMsg(html,secs){const m=$('zmMsg');m.innerHTML=html;m.classList.add('on');ZM.msgT=secs||3}
function zmHud(){$('zmRound').textContent=ZM.round||'';$('zmPts').textContent=ZM.pts;$('zmMag').textContent=ZM.reload>0?'…':ZM.mag;{const a=ZM.wpn&&ZM.ammo&&ZM.ammo[ZM.wpn];$('zmRes').textContent=a?a.res:'';$('zmRes').classList.toggle('vacio',!!a&&a.res===0)}$('zmWpn').textContent=WEAPONS[ZM.wpn||'pistola'].name+(ZM.up&&ZM.up[ZM.wpn]?' ★':'');$('zmAmmo').classList.toggle('low',ZM.mag<=2&&ZM.reload<=0)}
/* tipos de zombi: normal, corredor (rojizo), bruto (grande, lento y duro) y el jefe Sujeto 67 cada 10 rondas */
const ZTYPES={normal:{s:1,hp:1,dmg:40,pts:1,tint:[1,1,1]},corredor:{s:.97,hp:.8,dmg:35,pts:1.2,tint:[1.25,.82,.78]},
  bruto:{s:1.3,hp:4.2,dmg:70,pts:3,speed:.55,tint:[.5,.55,.85],em:[0x2a1450,.14]},jefe:{s:1.5,hp:0,dmg:65,pts:0,speed:.95,tint:[.45,1.2,.55],em:[0x1aff5a,.22]}};
function zType(z,type,r){const T=ZTYPES[type];z.type=type;z.S=T.s;z.dmg=T.dmg;z.ptsK=T.pts;z.hp*=T.hp||1;if(T.speed)z.speed=T.speed*(.92+Math.random()*.16);
  z.root.scale.setScalar(T.s);z.hp0=z.hp;zPersonajeSale(z);z.tint=T.tint;zTint(z);
  if(type==='jefe'){z.hp=z.hpMax=1500+r*200;z.boss=true;
    const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x60ff90,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false,opacity:.55}));gl.scale.set(3.2,3.6,1);gl.position.y=1.1;gl.renderOrder=-1;z.root.add(gl);z.glow=gl;
    ZM.boss=z;$('zmBoss').classList.add('on');$('zmBossHp').style.width='100%';if(LAB.zomb)LAB.zomb.root.visible=false;
    zmMsg('<b style="color:#7dff9a">EL SUJETO 67 HA ESCAPADO</b><small>Mátalo antes de que llegue a ti</small>',4);zmSiren();zmChord([41.2,49,61.7],3.4,.16);ZM.shake=.8}}
function zTint(z){const t=z.tint||[1,1,1];z.mats.forEach(m=>{if(!m.userData.c0)m.userData.c0=m.color.clone();m.color.copy(m.userData.c0).multiply(new THREE.Color(t[0],t[1],t[2]));
  const T=ZTYPES[z.type]||{};if(T.em){m.emissive.setHex(T.em[0]);m.userData.em0=T.em[1]}})}
function zmBossDead(z){ZM.boss=null;$('zmBoss').classList.remove('on');zmAddPts(1500);zmChord([110,138.6,164.8,220],2.6,.12);zmMsg('<b style="color:#7dff9a">SUJETO 67 ABATIDO</b><small>+1500 · el laboratorio vuelve a estar en silencio… por ahora</small>',4);
  setTimeout(()=>{if(LAB.zomb)LAB.zomb.root.visible=true},6000)}
function zmPop(n){const s=document.createElement('span');s.textContent='+'+n;s.className='zmPop';s.style.top=(-8-Math.random()*16)+'px';$('zmPtsW').append(s);setTimeout(()=>s.remove(),900)}
function zmAddPts(n){ZM.pts+=n;ZM.earned=(ZM.earned||0)+n;zmPop(n);zmHud()}
/* ---- ciclo de partida ---- */
function zmCount(r){return Math.min(40,3+r*2)}
function zmStart(){track('zombis');goreClear();arsLoad();zgLoad();ZM.state='on';ZM.round=0;ZM.pts=0;ZM.earned=0;ZM.hp=100;ZM.maxHp=100;ZM.up={};ZM.perk={};ZM.ammo={};ZM.wpn=null;ZM.pausa=false;ZM.laser=false;ZM.reload=0;ZM.armed=true;ZM.trig=false;zmStoreReset();ZM.slots=hasPop?['pistola','palomitas']:['pistola'];zmSetWeapon(hasPop?'palomitas':'pistola');if(hasPop)setTimeout(()=>toast(touch?'🍿 ¡Dispara tus palomitas! Botón ⇄ para cambiar a la pistola':'🍿 ¡Dispara tus palomitas! Q para cambiar a la pistola'),4200);gun.visible=true;document.body.classList.add('zmode');$('zmHud').hidden=false;
  zmSiren();zmMsg('<b>¡ESTÁN AQUÍ!</b><small>Has cogido la pistola del esqueleto</small>',3);ctxHint(touch?'🔫 Botón rojo para disparar · acércate a las tizas de la pared para comprar':'🔫 Clic para disparar · '+K('R')+' recargar · '+K('E')+' comprar en las tizas de la pared · '+K('Q')+' cambiar de arma · '+K('Espacio')+' saltar · '+K('C')+' dash',9);
  ZDOORS.forEach(d=>{d.want=0;d.shake=1.2});zmNextRound(3.5)}
function zmNextRound(delay){ZM.round++;dualSign.visible=ZM.round>=10;if(ZM.round===10)setTimeout(()=>{if(ZM.state==='on')zmMsg('<b>🔫🔫 ARMAS DOBLES</b><small>Ya están en la tiza de la pared derecha… y en la caja misteriosa</small>',4)},2200);ZM.left=zmCount(ZM.round);ZM.spawnT=delay;ZM.pauseT=0;if(ZM.round%10===0){ZM.bossDue=true;ZM.left++}
  setTimeout(()=>{if(ZM.state!=='on')return;zmChord([55,82.4,110],2.6,.12);$('zmRound').classList.remove('flip');void $('zmRound').offsetWidth;$('zmRound').classList.add('flip');zmHud()},Math.max(0,delay-1.2)*1000)}
function zmSpawn(){const r=ZM.round,avail=ZDOORS.filter(d=>!d.zone||BZONES[d.zone]),doors=avail.filter(d=>{const [wx,wz]=bsLocal(d.x,d.z);return Math.hypot(wx-P.x,wz-P.z)>2.2});const d=(doors.length?doors:avail)[Math.random()*(doors.length||avail.length)|0];
  const boss=ZM.bossDue;ZM.bossDue=false;
  /* personajes de los vídeos (Anatolli, Manolita…): como mucho uno por ronda, ver personajes.js */
  const pj=boss?null:zmPersonaje(r);
  const type=boss?'jefe':pj?pj:r>=4&&Math.random()<Math.min(.22,.06+r*.02)?'bruto':r>=3&&Math.random()<Math.min(.45,.1+r*.05)?'corredor':'normal';
  const z=makeZombie(type==='corredor');z.hp=60+r*35;z.speed=(z.runner?2.3:.7+Math.min(.6,r*.07))*(.9+Math.random()*.2);zType(z,type,r);
  [z.x,z.z]=bsLocal(d.out[0],d.out[1]);z.door=d;z.inW=bsLocal(d.in[0],d.in[1]);z.dir=Math.atan2(-Math.sin(d.ry),-Math.cos(d.ry));z.root.position.set(z.x,BASE_Y,z.z);z.root.rotation.y=z.dir;scene.add(z.root);ZM.zs.push(z);d.want=1;d.shake=.5;
  if(AU.on){noiseHit(300,'lowpass',.5,.6,80);zmGroan(z,true)}ZM.left--}
function zmEnd(why){if(ZM.state==='idle')return;const rounds=Math.max(0,ZM.round-1),newBest=rounds>ZM.best;if(newBest){ZM.best=rounds;try{localStorage.setItem('optix-zm-best',rounds)}catch(e){}}
  ZM.seen=true;try{localStorage.setItem('optix-zm-seen','1')}catch(e){}
  track('zmr:'+(rounds<1?'0':rounds<3?'1-2':rounds<6?'3-5':rounds<10?'6-9':'10+'),true);const earned=ZM.earned||0,pay=rounds+Math.floor(earned/1500);ZM.result=rounds>=1?{rounds,pts:earned}:null;if(pay>0)addDollars(pay);
  try{/* limpieza: aunque algo falle aquí, la partida termina y sale el ranking */gun2.visible=false;dualSign.visible=false;ZM.zs.forEach(z=>scene.remove(z.root));ZM.zs.length=0;ZM.boss=null;ZM.bossDue=false;$('zmBoss').classList.remove('on');if(LAB.zomb)LAB.zomb.root.visible=true;if(ZM.slots&&ZM.slots.includes('palomitas')){hasPop=false;popUI()}ZM.armed=false;ZM.trig=false;gun.visible=false;zmStoreReset();$('zmBuy').classList.remove('on');$('zmBuyBtn').hidden=true;ZDOORS.forEach(d=>{d.want=0});ZM.t=0;ZM.warned=false;ZM.banged=0;
  document.body.classList.remove('zmode','ads');ZM.ads=0;ZM.adsWant=false;if(camera.userData.fov0){camera.fov=camera.userData.fov0;camera.updateProjectionMatrix()}{const b=$('zmAim');if(b)b.classList.remove('on')}$('zmHurt').style.opacity=0;$('zmTimer').classList.remove('on');}catch(e){console.error('[optix] zmEnd',e)}
  const sum=`Rondas superadas: <b>${rounds}</b> · Puntos: <b>${earned}</b>${newBest?' · ¡nuevo récord!':' · Récord: '+ZM.best}${pay>0?`<br>+${pay} 💵`:''}`;
  if(why==='dead'){ZM.state='dead';ZM.deadT=3.2;zmMsg('<b class="red">HAS MUERTO</b><small>'+sum+'</small>',5.5);zmChord([65.4,77.8,98],3,.14)}
  else{ZM.state='idle';$('zmHud').hidden=true;toast('🏃 Has escapado del sótano. '+sum.replace(/<[^>]+>/g,''));if(ZM.result)setTimeout(()=>zmRankOpen(ZM.result),1800)}}
function zmFire(){if(!ZM.armed||ZM.state!=='on'||ZM.pausa||ZM.draw>0)return;
  if(ZM.reload>0||ZM.cool>0)return;const W=WEAPONS[ZM.wpn];
  if(ZM.mag<=0){sndPlay('seco',{g:.5,jit:.05})||zmClick(1800);if(zmAmmo(ZM.wpn).res>0)zmReload();else zmSinBalas();return}
  ZM.mag--;if(W.dual)ZM.izq=!ZM.izq;ZM.cool=W.cool;ZM.kick=W.kick;ZM.flash=.05;zmShot(W);P.pitch=Math.min(1.3,P.pitch+.012*W.kick);
  gun.userData.flash.material.rotation=Math.random()*6;
  const hs=[];ZM.zs.forEach(z=>{if(z.state!=='dead'){hs.push(z.hitH,z.hitB);if(z.hitL)hs.push(...z.hitL)}});
  const ray=new THREE.Raycaster();ray.far=40;const hitBy=new Map();let endPt=null;
  for(let i=0;i<W.pellets;i++){const SP=W.spread*(ZM.laser?.35:1)*(W.pellets>1?1-.35*(ZM.ads||0):1-.8*(ZM.ads||0));/* apuntando, mucha más precisión (la escopeta abre algo menos) */ray.setFromCamera({x:(Math.random()-.5)*2*SP,y:(Math.random()-.5)*2*SP*camera.aspect},camera);
    if(W.ray)endPt=ray.ray.at(18,new THREE.Vector3());
    /* la bala puede atravesar zombis (pierce); cada impacto cuenta su distancia */
    const hits=ray.intersectObjects(hs,false),seen=new Set();let lastPt=null;
    for(const h of hits){const z=h.object.userData.z;if(seen.has(z))continue;if(seen.size>(W.pierce||0))break;const nth=seen.size;seen.add(z);lastPt=h.point;
      const head=!!h.object.userData.head,leg=h.object.userData.leg,e=hitBy.get(z)||{d:0,head:false,pt:h.point,n:0};e.d+=zmDamage(W,z,head,h.distance,nth)*(leg?.75:1);e.head=e.head||head;if(leg&&!e.leg){e.leg=leg;e.pt=h.point}e.n++;hitBy.set(z,e)}
    if(W.ray&&lastPt)endPt=lastPt}
  if(endPt)zmBeam(endPt);
  if(hitBy.size){SFX.hit([...hitBy.values()].some(e=>e.head));const cr=$('cross');cr.classList.add('hm');clearTimeout(cr._hm);cr._hm=setTimeout(()=>cr.classList.remove('hm'),120)}
  hitBy.forEach((e,z)=>{const PJ=PERSONAJES[z.type];if(PJ&&PJ.esquiva&&z.hp-e.d>0&&Math.random()<PJ.esquiva){e.d=0;toast('🔮 ¡Lo vio venir!',1200)}z.hp-=e.d;goreHit(z,e,W,z.hp<=0);z.flinch=Math.min(1.5,.6+W.kick*.4);if(W.slow)z.slowT=W.slow;if(W.push)z.pushV=Math.min(W.push*1.4,(z.pushV||0)+W.push*e.n/W.pellets*(z.type==='bruto'?.35:z.boss?.15:1));if(AU.on)noiseHit(700,'bandpass',.09,.4,250);
    if(z.boss)$('zmBossHp').style.width=Math.max(0,100*z.hp/z.hpMax)+'%';
    if(z.hp<=0){z.state='dead';z.st=0;if(W.ray){z.humo=true;zHumoMuerte(z)}z.moving=false;SFX.kill();sndZombi(z,'muere',.6);zmAddPts(Math.round((e.head?100:60)*(z.ptsK||1)));if(z.boss)zmBossDead(z);if(PERSONAJES[z.type])toast(PERSONAJES[z.type].cae);if(AU.on)setTimeout(()=>noiseHit(z.S>1.2?90:160,'lowpass',.35,.6),350)}else{zmAddPts(10);if(Math.random()<.4)sndZombi(z,'duele',.45)}});
  if(ZM.mag===0)setTimeout(()=>{if(zmAmmo(ZM.wpn).res>0)zmReload();else zmSinBalas()},250);zmHud()}
function zmReload(){if(ZM.reload>0||!ZM.armed||ZM.mag===WEAPONS[ZM.wpn].mag)return;if(zmAmmo(ZM.wpn).res<=0){sndPlay('seco',{g:.5})||zmClick(1800);zmSinBalas();return}ZM.reload=ZM.reloadDur=WEAPONS[ZM.wpn].reload*(ZM.perk&&ZM.perk.cafe?.5:1);RL.ev={};zmClick(2200);zmHud()}
/* sangre: chispazo rojo en el impacto y mancha en el suelo */
const zBloodT=bsTex(64,(c,w)=>{for(let i=0;i<14;i++){c.fillStyle=`rgba(${90+Math.random()*60|0},0,0,${.5+Math.random()*.5})`;c.beginPath();c.arc(w/2+(Math.random()-.5)*w*.6,w/2+(Math.random()-.5)*w*.6,3+Math.random()*12,0,7);c.fill()}});
const zBlood=[];
function zmBlood(p,head){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:zBloodT,color:0xb01010,transparent:true,depthWrite:false}));s.position.copy(p);s.scale.setScalar(head?.35:.25);scene.add(s);zBlood.push({o:s,t:.35,spr:true});
  const ds=new THREE.Mesh(new THREE.PlaneGeometry(.5,.5),new THREE.MeshBasicMaterial({map:zBloodT,color:0x6a0808,transparent:true,depthWrite:false,opacity:.85}));ds.rotation.set(-Math.PI/2,0,Math.random()*6);
  ds.position.set(p.x+(Math.random()-.5)*.3,BASE_Y+.012+Math.random()*.003,p.z+(Math.random()-.5)*.3);ds.scale.setScalar(.6+Math.random()*.7);scene.add(ds);zBlood.push({o:ds,t:25});if(zBlood.length>60){const b=zBlood.shift();scene.remove(b.o)}}
function zmHurt(n){if((P.dash&&P.dash.t>0)||(P.jy||0)>.45)return;/* en pleno dash o en lo alto del salto, el golpe no llega */if(ZM.perk&&ZM.perk.chaleco)n*=.66;ZM.hp-=n;ZM.hurtT=0;P.yaw+=(Math.random()-.5)*.08;P.pitch+=.03;if(AU.on){noiseHit(180,'lowpass',.3,.9,60);noiseHit(900,'bandpass',.12,.3)}if(navigator.vibrate)try{navigator.vibrate(80)}catch(e){}
  if(ZM.hp<=0)zmEnd('dead')}
function updateZombies(t,dt){
  zmMusica(dt);updateReja(dt);zmLlamada(t);updateAmpli(t);updateLab(t,dt);updateZones(t,dt);
  const below=BSM.below&&exploreOn,act=mode==='explore'&&!menuOpen&&!document.hidden&&$('cbig').hidden;
  zmBulbL.intensity=below?.7*(BSM.below?Math.max(.15,bulbMat.color.r/2.2):0):0;
  zmRedL.intensity=(ZM.state==='on'&&BSM.below)?(.9+.9*Math.max(0,Math.sin(t*3.2))):0;
  ZDOORS.forEach(d=>{if(d.want&&!d.wPrev&&BSM.below)sndPlay('creak',{g:.32,rate:.8+Math.random()*.2});d.wPrev=d.want;d.open+=(d.want-d.open)*(1-Math.exp(-dt*(d.want?5:2)));d.shake=Math.max(0,d.shake-dt);d.hinge.rotation.y=-d.open*1.55+(d.shake>0?Math.sin(t*55)*.035*Math.min(1,d.shake*2):0);d.glow.material.opacity=d.open*.5});
  if(ZM.flash>0){ZM.flash-=dt;const v=ZM.flash>0,dl=WEAPONS[ZM.wpn]&&WEAPONS[ZM.wpn].dual;gun.userData.flash.visible=v&&!(dl&&ZM.izq);gun2.userData.flash.visible=v&&!!(dl&&ZM.izq);zmFlashL.intensity=v?2.2:0;if(v)camera.localToWorld(zmFlashL.position.set(.16,-.1,-.6))}else{gun.userData.flash.visible=false;gun2.userData.flash.visible=false;zmFlashL.intensity=0}
  updateGore(dt);updateHumo(dt);
  for(let i=zBlood.length-1;i>=0;i--){const b=zBlood[i];b.t-=dt;if(b.spr){b.o.scale.multiplyScalar(1+dt*2);b.o.material.opacity=Math.max(0,b.t/.35)}else if(b.t<3)b.o.material.opacity=.85*Math.max(0,b.t/3);if(b.t<=0){scene.remove(b.o);zBlood.splice(i,1)}}
  if(ZM.msgT>0){ZM.msgT-=dt;if(ZM.msgT<=0)$('zmMsg').classList.remove('on')}
  if(ZM.state==='dead'){ZM.deadT-=dt;$('zmHurt').style.opacity=Math.min(1,.6+(3.2-ZM.deadT)*.3);if(ZM.deadT<=0){ZM.state='idle';$('zmHud').hidden=true;$('zmHurt').style.opacity=0;
      P.x=0;P.z=LZ1-1.4;P.y=FY;P.yaw=0;P.pitch=0;P.vx=P.vz=0;BSM.below=false;basementMood(false);toast('😵 Despiertas en el vestíbulo… ¿Ha sido una pesadilla?');setTimeout(()=>zmRankOpen(ZM.result),1600)}return}
  /* la partida solo acaba si te matan: sigue en el sótano, el vestíbulo y el pasillo; si entras en una sala, el cine, las oficinas… se queda en pausa
     y sigue donde la dejaste al volver; mientras tanto no salen zombis ni se ve el arma */
  if(ZM.state==='on'){const fuera=mode!=='explore'||!exploreOn||ofIn||mkIn||(!BSM.below&&(P.z<BACK+.3||Math.abs(P.x)>(P.z<LZ0?CW/2:LW/2)));
    if(fuera!==!!ZM.pausa){ZM.pausa=fuera;gun.visible=!fuera;gun2.visible=!fuera&&!!(WEAPONS[ZM.wpn]&&WEAPONS[ZM.wpn].dual);document.body.classList.toggle('zmode',!fuera);$('zmHud').hidden=fuera;ZM.trig=false;ZM.adsWant=false;
      toast(fuera?'⏸ Partida de zombis en pausa: vuelve al pasillo, al vestíbulo o al sótano para seguir':'▶ ¡Sigue la partida! Ronda '+ZM.round)}
    if(fuera)return}
  if(!act)return;
  /* la cuenta atrás: un minuto en el sótano */
  if(ZM.state==='idle'){if(below){ZM.state='count';ZM.t=Math.min(ZM.t,ZM_DELAY-5)}else return}
  if(ZM.state==='count'){if(!below){ZM.state='idle';$('zmTimer').classList.remove('on');return}
    ZM.t+=dt;if(ZM.seen===undefined)try{ZM.seen=!!localStorage.getItem('optix-zm-seen')}catch(e){ZM.seen=false}const seen=ZM.seen;
    const left=Math.ceil(ZM_DELAY-ZM.t);{$('zmTimer').textContent='⚠ '+(left>=60?'1:00':'0:'+String(left).padStart(2,'0'));$('zmTimer').classList.add('on')}
    if(!seen&&!ZM.told&&ZM.t>3){ZM.told=true;toast('⚠ Algo se ha despertado en el sótano. Busca un arma… y prepárate')}
    if(ZM.t>ZM_DELAY-12&&!ZM.warned){ZM.warned=true;toast('🚪 Se oyen golpes detrás de las puertas…')}
    if(ZM.t>ZM_DELAY-12&&t>ZM.banged){ZM.banged=t+.8+Math.random()*1.6;const d=ZDOORS[Math.random()*ZDOORS.length|0];d.shake=.4;if(AU.on){noiseHit(220,'lowpass',.25,.7,70);if(Math.random()<.5)setTimeout(()=>noiseHit(240,'lowpass',.2,.5,70),180)}}
    if(ZM.t>=ZM_DELAY){$('zmTimer').classList.remove('on');zmStart()}return}
  if(ZM.state!=='on')return;
  updateZm2(t,dt);updatePops(dt);updateDrops(dt);
  /* arma */
  ZM.cool=Math.max(0,ZM.cool-dt);ZM.draw=Math.max(0,ZM.draw-dt*1.6);ZM.kick*=Math.exp(-dt*14);
  if(ZM.reload>0){ZM.reload-=dt;if(ZM.reload<=0){ZM.reload=0;const a=zmAmmo(ZM.wpn),take=Math.min(WEAPONS[ZM.wpn].mag-ZM.mag,a.res);a.res-=take;ZM.mag+=take;a.mag=ZM.mag;zmHud()}}
  const rl=ZM.reload>0?Math.sin(Math.min(1,(ZM.reloadDur-ZM.reload)/ZM.reloadDur)*Math.PI):0,mv=Math.min(1,Math.hypot(P.vx,P.vz)/2.5),bob=Math.sin(P.bob*2);
  const A=rlAnim(ZM.reload>0?1-ZM.reload/ZM.reloadDur:-1);
  /* apuntar: el arma sube al centro, se cierra el plano y el retroceso y el balanceo se reducen */
  {const want=ZM.adsWant&&!(WEAPONS[ZM.wpn]&&WEAPONS[ZM.wpn].dual)&&ZM.state==='on'&&ZM.reload<=0&&ZM.draw<=0&&exploreOn&&!menuOpen?1:0;ZM.ads=(ZM.ads||0)+(want-(ZM.ads||0))*(1-Math.exp(-dt*12));if(ZM.ads<.002)ZM.ads=0;
    ZM.dashFx=Math.max(0,(ZM.dashFx||0)-dt*3.5);const f0=camera.userData.fov0||55,fov=f0*(1-.36*ZM.ads)*(1+.1*ZM.dashFx);if(Math.abs(camera.fov-fov)>.01){camera.fov=fov;camera.updateProjectionMatrix()}document.body.classList.toggle('ads',ZM.ads>.6)}
  const ad=ZM.ads,hx=.15+bob*.006*mv-A.roll*.03,hy=-.135-ZM.draw*.25-rl*.03+A.lift+Math.abs(bob)*.005*mv,hz=-.34+ZM.kick*.035+rl*.03;
  gun.position.set(hx*(1-ad)+(bob*.0015*mv)*ad,hy*(1-ad)+(-.038+ZM.kick*.006)*ad,hz*(1-ad)+(-.27+ZM.kick*.02)*ad);gun.rotation.set((ZM.kick*.22+A.tilt-ZM.draw*.8)*(1-ad*.6),A.roll*.25*(1-ad),A.roll*(1-ad));
  if(gun2.visible){const iz=ZM.izq,kr=ZM.kick;/* la que acaba de disparar retrocede; la otra se queda */gun.position.z-=iz?kr*.03:0;gun2.position.set(-gun.position.x,gun.position.y,gun.position.z+(iz?kr*.03:-kr*.03)*(iz?1:0));gun2.rotation.set(gun.rotation.x*(iz?1:.4),-gun.rotation.y,-gun.rotation.z);gun2.scale.copy(gun.scale)}
  if(ZM.shake>0){ZM.shake=Math.max(0,ZM.shake-dt);P.yaw+=(Math.random()-.5)*ZM.shake*.02;P.pitch+=(Math.random()-.5)*ZM.shake*.015}
  /* salud */
  ZM.hurtT+=dt;const MX=ZM.maxHp||100;if(ZM.hurtT>3.5)ZM.hp=Math.min(MX,ZM.hp+dt*40*MX/100);$('zmHurt').style.opacity=Math.max(0,Math.min(.85,(MX-ZM.hp)/MX*1.1+(ZM.hurtT<.25?.35:0)));
  /* oleadas */
  const alive=ZM.zs.filter(z=>z.state!=='dead').length,maxA=touch?6:9;
  if(ZM.left>0){ZM.spawnT-=dt;if(ZM.spawnT<=0&&alive<maxA){zmSpawn();ZM.spawnT=Math.max(.7,2.4-ZM.round*.15)*(.7+Math.random()*.6)}}
  else if(alive===0&&ZM.pauseT===0){ZM.pauseT=7;zmChord([110,138.6,164.8],2.2,.1);zmMsg('<b>RONDA '+ZM.round+' SUPERADA</b><small>Respira… vuelven en unos segundos</small>',3);ZDOORS.forEach(d=>d.want=0)}
  if(ZM.pauseT>0){ZM.pauseT-=dt;if(ZM.pauseT<=0){ZM.pauseT=0;zmNextRound(1.5)}}
  /* zombis */
  const px=P.x,pz=P.z;
  /* persecución escaleras arriba: como mucho 3 zombis suben por la trampilla tras el jugador */
  if(!BSM.below){if(!ZM.sube){ZM.sube=new Set();ZM.subeAviso=false}for(const z of ZM.sube)if(z.state==='dead'||!ZM.zs.includes(z))ZM.sube.delete(z);
    if(ZM.sube.size<3){const st=bsLocal(0,STZ0+.5),c=ZM.zs.filter(z=>z.state==='chase'&&!ZM.sube.has(z)&&!z.boss).sort((a,b)=>Math.hypot(a.x-st[0],a.z-st[1])-Math.hypot(b.x-st[0],b.z-st[1]));while(ZM.sube.size<3&&c.length)ZM.sube.add(c.shift())}
    if(!ZM.subeAviso)for(const z of ZM.sube)if(zZone(z.x,z.z)==='lobby'){ZM.subeAviso=true;toast('🧟 ¡Te han seguido hasta el vestíbulo!');zmGroan(z,true);break}}
  else ZM.sube=null;
  for(let i=ZM.zs.length-1;i>=0;i--){const z=ZM.zs[i];z.flinch=Math.max(0,z.flinch-dt*6);
    for(const m of z.mats)m.emissiveIntensity=(m.userData.em0||.1)+z.flinch*.9;if(z.glow)z.glow.material.opacity=.16+.08*Math.sin(t*4);
    if(z.state==='dead'&&z.humo){z.st+=dt;zHumoPaso(z,dt);if(z.st>1.7){scene.remove(z.root);ZM.zs.splice(i,1)}continue}
    if(z.state==='dead'){z.st+=dt;if(z.mix)zgPose(z,dt);const e=Math.min(1,z.st/.55);if(z.crawl){z.body.rotation.x=1.3+e*.25;z.body.position.y=-.06*e-(z.st>3?(z.st-3)*.3:0)}else{z.body.rotation.x=-e*e*1.5;z.body.position.y=e*.05-(z.st>3?(z.st-3)*.3:0);z.body.position.z=-e*.35}
      z.shadow.material.opacity=Math.max(0,1-z.st/3);if(z.st>4.5){scene.remove(z.root);ZM.zs.splice(i,1)}continue}
    const dx=px-z.x,dz=pz-z.z,dist=Math.hypot(dx,dz);
    let tx,tz;if(z.state==='enter'){tx=z.inW[0]-z.x;tz=z.inW[1]-z.z;z.enterT=(z.enterT||0)+dt;if(Math.hypot(tx,tz)<.2||(z.enterT>8&&zWalk(z.x,z.z)))z.state='chase';else if(z.enterT>10){z.x=z.inW[0];z.z=z.inW[1];z.state='chase'}}else{const g=zTarget(z);tx=g[0]-z.x;tz=g[1]-z.z}
    const tl=Math.hypot(tx,tz)||1;tx/=tl;tz/=tl;
    if(z.slowT>0)z.slowT-=dt;
    const S=z.S||1;if(z.pushV>0)z.atk=0;if(z.atk>0){z.atk-=dt;z.moving=false;if(!z.atkHit&&z.atk<.45){z.atkHit=true;sndZombi(z,'golpe',.55);if(dist<1.3+(S-1)*.6){zmHurt(z.dmg||40);if(S>1.2)ZM.shake=.35}}}
    else if(z.state==='chase'&&dist<.95+(S-1)*.5){z.atk=.9;z.atkHit=false;zmGroan(z,true)}
    /* empujón (escopeta): retrocede alejándose del jugador */
    else if(z.pushV>0&&dist>.01){const st=Math.min(z.pushV,dt*6),nx=z.x-dx/dist*st,nz=z.z-dz/dist*st;if(zWalk(nx,nz)){z.x=nx;z.z=nz}z.pushV=Math.max(0,z.pushV-st);z.moving=false}
    else{const base=Math.atan2(tx,tz),step=z.speed*(1-z.flinch*.7)*(z.slowT>0?.45:1)*(z.crawl?.35:z.cojo?.6:1)*dt;let moved=false;
      for(const a of[0,.45,-.45,.9,-.9,1.4,-1.4,2.1,-2.1]){const ang=base+a*z.side,nx=z.x+Math.sin(ang)*step,nz=z.z+Math.cos(ang)*step;
        if((z.state==='enter'&&zPuerta(z,nx,nz))||(zWalk(nx+Math.sin(ang)*.25,nz+Math.cos(ang)*.25)&&zWalk(nx,nz))){let ok=true;
          for(const o of ZM.zs)if(o!==z&&o.state!=='dead'&&Math.hypot(o.x-nx,o.z-nz)<.5&&Math.hypot(o.x-nx,o.z-nz)<Math.hypot(o.x-z.x,o.z-z.z)){ok=false;break}
          if(ok){z.x=nx;z.z=nz;moved=true;if(a!==0&&Math.random()<.02)z.side=-z.side;break}}}
      z.moving=moved;if(!moved&&Math.random()<.05)z.side=-z.side}
    const want=(z.state==='enter'||dist>2.5)?Math.atan2(tx,tz):Math.atan2(dx,dz);let da=want-z.dir;da=Math.atan2(Math.sin(da),Math.cos(da));z.dir+=da*(1-Math.exp(-dt*6));
    z.root.position.set(z.x,zFloor(z.x,z.z),z.z);z.root.rotation.y=z.dir;zPose(z,dt);{const PJ=PERSONAJES[z.type];if(PJ&&PJ.update)PJ.update(z,dt)}
    z.groan-=dt;if(z.groan<=0){z.groan=3+Math.random()*5;zmGroan(z)}
    /* no se atraviesan: empujan al jugador */
    if(dist<.6*S&&dist>.001){const wx=z.x,wz=z.z,ax=P.x-wx,az=P.z-wz,al=Math.hypot(ax,az)||1,nx=wx+ax/al*.6*S,nz=wz+az/al*.6*S;if(canStand(nx,nz)){P.x=nx;P.z=nz}}}
}

/* el Rayo Optix no deja cadáver: el zombi se carboniza con un brillo verde y se deshace en humo */
const HUMO=(()=>{const t=bsTex(64,(c,w)=>{const g=c.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.5,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,w,w)});
  const L=[];for(let i=0;i<(lowTier||touch?28:48);i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,color:0x5a5a58,transparent:true,depthWrite:false,opacity:0}));s.visible=false;scene.add(s);L.push({s,t:0,v:new THREE.Vector3(),g:0})}return {L,n:0}})();
function zHumo(p,n,col,tam){for(let i=0;i<n;i++){const e=HUMO.L[HUMO.n];HUMO.n=(HUMO.n+1)%HUMO.L.length;e.s.position.copy(p).add(new THREE.Vector3((Math.random()-.5)*.5,Math.random()*.6,(Math.random()-.5)*.5));
  e.v.set((Math.random()-.5)*.4,.5+Math.random()*.7,(Math.random()-.5)*.4);e.t=1.6+Math.random()*.8;e.t0=e.t;e.g=(tam||.5)*(.7+Math.random()*.6);e.s.scale.setScalar(e.g);e.s.material.color.setHex(col||0x5a5a58);e.s.visible=true}}
function updateHumo(dt){for(const e of HUMO.L){if(!e.s.visible)continue;e.t-=dt;if(e.t<=0){e.s.visible=false;continue}const k=e.t/e.t0;e.s.position.addScaledVector(e.v,dt);e.v.multiplyScalar(1-dt*.6);e.s.scale.setScalar(e.g*(1+(1-k)*2.2));e.s.material.opacity=.7*Math.min(1,k*1.5)*Math.min(1,(1-k)*8)}}
function zHumoMuerte(z){z.mats.forEach(m=>{m.userData.humo0=m.color.clone()});const p=z.root.position.clone();p.y+=1;zHumo(p,6,0x8dff7a,.35);if(AU.on){noiseHit(700,'bandpass',.9,.35,180);noiseHit(3000,'highpass',.4,.15)}}
function zHumoPaso(z,dt){const k=Math.min(1,z.st/1.2);
  /* primero brilla en verde, luego se queda negro y se hunde mientras echa humo */
  z.mats.forEach(m=>{if(m.userData.humo0)m.color.copy(m.userData.humo0).multiplyScalar(Math.max(0,1-k*1.6));m.emissive.setHex(0x40ff30);m.emissiveIntensity=Math.max(0,.9-k*2)});
  z.body.scale.set(1+k*.15,Math.max(.02,1-k*.95),1+k*.15);z.body.position.y=0;z.shadow.material.opacity=Math.max(0,1-k);
  z.hAcc=(z.hAcc||0)+dt;if(z.hAcc>.08&&z.st<1.3){z.hAcc=0;const p=z.root.position.clone();p.y+=.2+(1-k)*1.2;zHumo(p,2,k<.3?0x8aa880:0x8a8a86,.45*z.root.scale.x)}}

/* al entrar por su puerta, el zombi solo puede ir por el hueco de la puerta (una franja estrecha de la salida a la entrada), nunca a través de la pared */
function zPuerta(z,x,zz){const d=z.door;if(!d)return false;const a=bsLocal(d.out[0],d.out[1]),b=bsLocal(d.in[0],d.in[1]),vx=b[0]-a[0],vz=b[1]-a[1],L2=vx*vx+vz*vz||1;
  const t=Math.max(0,Math.min(1,((x-a[0])*vx+(zz-a[1])*vz)/L2)),px=a[0]+vx*t,pz=a[1]+vz*t;return Math.hypot(x-px,zz-pz)<.28}
