/* Arsenal Optix v2: modelos GLB de las armas en primera persona y linterna. */
/* ---- ARSENAL OPTIX v2: modelos GLB de las armas (Fran). Sustituyen a las de cajas manteniendo guante, fogonazo y recarga (cargador, corredera y bombeo son piezas del modelo); si el GLB no carga se quedan las de siempre ---- */
const ARS={state:0,map:{pistola:'pistola',subfusil:'subfusil',escopeta:'escopeta',tactica:'carabina',rayo:'energia',asalto:'rifle_asalto',palomitas:'palomitas'},
  /* un archivo por arma (media/models/armas, ver CREDITOS.txt); flip: el modelo apunta al revés */
  files:{pistola:'arma-pistola',subfusil:'arma-subfusil',escopeta:'arma-escopeta',carabina:'arma-carabina',rifle_asalto:'arma-rifle-asalto',energia:'arma-rayo',palomitas:'arma-palomitas'},flip:{energia:true},
  /* ajuste fino: escala sobre el largo del arma de cajas y desplazamiento [x,y,z] */
  fit:{pistola:[1.2,.01,.025,0],subfusil:[.58,0,-.02,-.03],escopeta:[.85,0,-.01,-.04],tactica:[.92,0,-.01,-.02],rayo:[1.05,0,-.005,-.01],asalto:[1.08,0,-.012,-.05],palomitas:[.62,0,-.01,-.02]},
  /* piezas que se animan en la recarga: inicio del nombre → pieza de la recarga */
  anim:{pistola:{slide:'slide',magazine:'pistolaMag'},subfusil:{magazine:'subfusilMag'},escopeta:{pump_foregrip:'escopetaPump'},tactica:{magazine:'tacticaMag'},asalto:{magazine:'asaltoMag'},rayo:{power_cell:'rayoCell'}},
  keep:{tactica:[8,9]}};
WEAPONS.asalto={name:'Rifle de asalto',mag:30,dmg:65,head:180,cool:.1,reload:2.0,pellets:1,spread:.007,auto:true,muzzle:-.4,kick:.55,fall:[12,30,.7],pierce:1,pierceK:.7,ap:true,
  desc:'potente y rápido; atraviesa y tumba a los brutos'};
LZR_POS.asalto=[0,-.05,-.25];zmMunW('asalto');
{const gl=gunModels.tactica[gunModels.tactica.length-1].clone();gl.visible=false;gun.add(gl);gunModels.asalto=[gl]}
const isGlove=m=>m.material&&m.material.color&&['1d1d20','22232a'].includes(m.material.color.getHexString());
const NOVIS=new THREE.MeshBasicMaterial({visible:false});
function arsMat(src){const m=src.clone();m.metalness=Math.min(.45,m.metalness);m.envMapIntensity=.2;const glass=/glass/i.test(src.name);
  m.emissive=m.color.clone().multiplyScalar(glass?.45:.25);if(src.map&&!glass)m.emissiveMap=src.map;if(glass)m.toneMapped=false;return m}
function arsLoad(){if(ARS.state||!gltfL)return;ARS.state=1;
  /* se cargan las siete armas y se juntan en una escena con nombres «arma_pieza», que es lo que espera arsBuild */
  const sc=new THREE.Group(),keys=Object.keys(ARS.files);let left=keys.length,ok=0;
  const done=()=>{if(--left)return;if(!ok){ARS.state=3;arsFail();return}try{arsBuild(sc);ARS.state=2}catch(e){console.error('arsenal',e);ARS.state=3;arsFail()}};
  keys.forEach(pre=>gltfL.load('media/models/armas/'+ARS.files[pre]+'.glb',gl=>{const r=gl.scene,h=new THREE.Group();if(ARS.flip[pre])h.rotation.y=Math.PI;h.add(r);
    const mm=new Map();let i=0;r.traverse(o=>{if(!o.isMesh)return;o.name=pre+'_'+(o.name||'pieza')+'_'+(i++);
      /* los modelos comprimidos guardan posiciones en enteros: se pasan a decimales para poder transformarlos */
      const G=o.geometry;for(const k of['position','normal','uv']){const a=G.attributes[k];if(!a||a.array instanceof Float32Array)continue;
        const A=a.isInterleavedBufferAttribute?null:a.array,n=a.normalized?({Int8Array:127,Uint8Array:255,Int16Array:32767,Uint16Array:65535}[a.array.constructor.name]||1):1,f=new Float32Array(a.count*a.itemSize);
        for(let j=0;j<a.count;j++)for(let c=0;c<a.itemSize;c++){const v=A?A[j*a.itemSize+c]:[a.getX(j),a.getY(j),a.getZ(j),a.getW(j)][c];f[j*a.itemSize+c]=n>1?Math.max(-1,v/n):v}
        G.setAttribute(k,new THREE.BufferAttribute(f,a.itemSize))}
      if(!mm.has(o.material)){const m=o.material.clone();m.name=pre+'_mat'+mm.size;mm.set(o.material,m)}o.material=mm.get(o.material)});
    sc.add(h);ok++;done()},undefined,done))}
function arsFail(){/* sin modelo no hay rifle de asalto: se retira de la pared */const i=STATIONS.findIndex(s=>s.id==='asalto');if(i>=0)STATIONS.splice(i,1)}
function arsBuild(sc){sc.updateMatrixWorld(true);const bake={},mats={};
  sc.traverse(o=>{if(!o.isMesh)return;const pre=Object.values(ARS.map).sort((a,b)=>b.length-a.length).find(p=>o.name.startsWith(p+'_'));if(!pre)return;
    const g=o.geometry.clone();g.applyMatrix4(o.matrixWorld);g.rotateY(Math.PI/2);if(!g.attributes.normal)g.computeVertexNormals();
    (bake[pre]=bake[pre]||[]).push({name:o.name.slice(pre.length+1),g,mat:mats[o.material.name]||(mats[o.material.name]=arsMat(o.material))})});
  const tmp=new THREE.Box3(),BBS={};
  for(const w in ARS.map){const ref=w==='asalto'?'tactica':w,b=new THREE.Box3();gunModels[ref].forEach((m,i)=>{if(!m.geometry||isGlove(m)||m===RL.parts.pistolaMag||(ARS.keep[ref]||[]).includes(i))return;m.updateMatrix();m.geometry.computeBoundingBox();tmp.copy(m.geometry.boundingBox).applyMatrix4(m.matrix);b.union(tmp)});BBS[w]=b}
  /* el rifle de asalto necesita su pieza de recarga */
  {const h=new THREE.Mesh(new THREE.BoxGeometry(.02,.02,.02),NOVIS);h.visible=false;gun.add(h);gunModels.asalto.push(h);RL.parts.asaltoMag=h}
  for(const w in ARS.map){const parts=bake[ARS.map[w]];if(!parts)continue;const list=gunModels[w],A=ARS.anim[w]||{};
    const host=k=>k==='slide'?gun.userData.slide:RL.parts[k];
    const hosts=new Set(Object.values(A).map(host));if(w==='rayo')RL.parts.rayoRings.forEach(m=>hosts.add(m));
    /* el modelo trae la mira y el raíl flotando: se asientan raíl → cajón y mira → raíl */
    {const bx=n=>{const p=parts.find(q=>q.name===n);if(!p)return null;p.g.computeBoundingBox();return p};const snap=(a,b)=>{const A=bx(a),B=bx(b);if(!A||!B)return;const dy=B.g.boundingBox.max.y-A.g.boundingBox.min.y;if(dy<0)A.g.translate(0,dy,0)};
      const rail=['top_rail','rail'].find(n=>bx(n)),body=['receiver','core_body','frame'].find(n=>bx(n));if(rail&&body)snap(rail,body);
      if(bx('optic'))snap('optic',rail||body);if(bx('sight'))snap('sight',rail||body)}
    const gb=new THREE.Box3();parts.forEach(p=>{p.g.computeBoundingBox();gb.union(p.g.boundingBox)});const gc=gb.getCenter(new THREE.Vector3()),gs=gb.getSize(new THREE.Vector3());
    const bb=BBS[w],F=ARS.fit[w],k=(bb.max.z-bb.min.z)*F[0]/gs.z,bc=bb.getCenter(new THREE.Vector3());
    const sk=new THREE.Group();sk.scale.setScalar(k);sk.position.set(bc.x+F[1],bc.y+F[2],bc.z+F[3]);gun.add(sk);
    const moving=[];
    parts.forEach(p=>{p.g.translate(-gc.x,-gc.y,-gc.z);const m=new THREE.Mesh(p.g,p.mat);sk.add(m);const key=Object.keys(A).find(a=>p.name.startsWith(a));if(key)moving.push([m,host(A[key])])});
    /* fuera las cajas (menos guante, linterna de la carabina y piezas que anima la recarga) */
    const keepIdx=ARS.keep[w]||[];/* con modelo de verdad, los guantes de cajas sobran */
    const nl=list.filter((m,i)=>{if(isGlove(m)){m.visible=false;return false}if(keepIdx.includes(i)||hosts.has(m)||m===RL.parts.pistolaMag)return true;m.visible=false;return false});
    hosts.forEach(m=>{m.material=NOVIS});
    gun.updateMatrixWorld(true);
    if(w==='asalto'){const h=RL.parts.asaltoMag,mb=new THREE.Box3();moving.forEach(([m])=>mb.expandByObject(m));const c=moving.length?gun.worldToLocal(mb.getCenter(new THREE.Vector3())):sk.position.clone();h.position.copy(c);
      h.userData.p0=h.position.clone();h.userData.r0=h.rotation.clone();h.userData.s0=h.scale.clone();h.updateMatrixWorld(true)}
    moving.forEach(([m,h])=>{if(h)h.attach(m)});
    sk.visible=(ZM.wpn===w||(WEAPONS[ZM.wpn]&&WEAPONS[ZM.wpn].base===w))&&gun.visible;nl.push(sk);gunModels[w]=nl;if(w==='pistola'){gunPistol.length=0;gunPistol.push(...nl)}
    WEAPONS[w].muzzle=sk.position.z-gs.z*k/2-.01}
  if(ZM.armed&&ZM.wpn){const W=WEAPONS[ZM.wpn],vis=W.base||ZM.wpn;for(const k in gunModels)gunModels[k].forEach(m=>m.visible=k===vis);gun.userData.flash.position.z=WEAPONS[vis].muzzle;if(W.dual)zmDual(W)}}
/* las armas dobles disparan por la boca de su arma base */
for(const k of['pistolas','subfusiles'])Object.defineProperty(WEAPONS[k],'muzzle',{get(){return WEAPONS[this.base].muzzle},set(){},configurable:true});
STATIONS.push({id:'asalto',w:'asalto',price:2500,x:CX1-.85,z:CZ0+3.15,label:'Rifle de asalto',zone:'cine'});
wallSign(chalk(['ASALTO','2500'],(x,w,h)=>{x.lineWidth=5;x.beginPath();[[.03,.34],[.62,.34],[.62,.31],[.97,.31],[.97,.35],[.62,.37],[.5,.39],[.5,.56],[.43,.56],[.43,.39],[.36,.39],[.33,.52],[.27,.52],[.29,.39],[.2,.41],[.14,.5],[.03,.46]].forEach(([a,b],i)=>i?x.lineTo(a*w,b*h):x.moveTo(a*w,b*h));x.closePath();x.stroke();
  x.strokeRect(w*.36,h*.22,w*.18,h*.07);x.beginPath();x.moveTo(w*.3,h*.31);x.lineTo(w*.6,h*.31);x.stroke()},1,.8),CX1,CZ0+3.15,-Math.PI/2,.85,.68);
STATIONS.push({id:'laser',price:500,x:BW/2-.85,z:BMID+.1,label:'Mira láser'});
wallSign(chalk(['MIRA LÁSER','500'],(x,w,h)=>{x.lineWidth=6;x.strokeRect(w*.25,h*.25,w*.32,h*.12);x.beginPath();x.moveTo(w*.57,h*.31);x.lineTo(w*.92,h*.31);x.setLineDash([8,8]);x.stroke();x.setLineDash([]);x.beginPath();x.arc(w*.92,h*.31,10,0,7);x.fill()},1,.8),BW/2,BMID+.1,-Math.PI/2,.8,.64);
/* linterna de la carabina táctica: luz que va delante y un haz en pantalla; F la enciende y apaga */
/* foco de verdad que sale del arma (cono con borde suave), no una bombilla flotando delante: así no da saltos al girar */
const zmTorchL=new THREE.SpotLight(0xfff0d8,0,16,.42,.65,1.2);scene.add(zmTorchL,zmTorchL.target);
STATIONS.push({id:'tactica',w:'tactica',price:2000,x:LX0+.9,z:DZL+1.4,label:'Carabina táctica',zone:'lab'});
wallSign(chalk(['CARABINA','2000'],(x,w,h)=>{x.lineWidth=5;x.beginPath();[[.05,.3],[.7,.3],[.7,.27],[.95,.27],[.95,.33],[.7,.36],[.5,.38],[.45,.55],[.38,.55],[.4,.4],[.25,.4],[.2,.5],[.05,.45]].forEach(([a,b],i)=>i?x.lineTo(a*w,b*h):x.moveTo(a*w,b*h));x.closePath();x.stroke();
  x.beginPath();x.moveTo(w*.62,h*.4);x.lineTo(w*.98,h*.12);x.lineTo(w*.98,h*.58);x.closePath();x.globalAlpha=.25;x.fill();x.globalAlpha=1},1,.8),LX0,DZL+1.4,Math.PI/2,.85,.68);
function updateTorch(){const W=WEAPONS[ZM.wpn||'pistola'],on=ZM.armed&&ZM.state==='on'&&mode==='explore'&&W.torch&&ZM.torch!==false;document.body.classList.toggle('torch',on);
  if(!on){zmTorchL.intensity=0;return}camera.getWorldDirection(LZR.d);zmTorchL.position.copy(camera.position).addScaledVector(LZR.d,.2);zmTorchL.position.y-=.12;
  zmTorchL.target.position.copy(camera.position).addScaledVector(LZR.d,8);zmTorchL.target.updateMatrixWorld();zmTorchL.intensity=3.2}
function updateLaser(){updateTorch();const W=WEAPONS[ZM.wpn||'pistola'],on=ZM.armed&&(ZM.laser||W.laser)&&ZM.state==='on'&&mode==='explore';LZR.dev.visible=on&&!W.laser;LZR.beam.visible=on&&ZM.reload<=0&&ZM.draw<=0;LZR.dot.visible=false;if(!on)return;
  const p=LZR_POS[ZM.wpn]||LZR_POS[WEAPONS[ZM.wpn].base]||LZR_POS.pistola;LZR.dev.position.set(p[0],p[1],p[2]);if(!LZR.beam.visible)return;
  gun.updateMatrixWorld();LZR.dev.localToWorld(LZR.o.set(0,0,-.032));camera.getWorldDirection(LZR.d);
  LZR.ray.set(camera.position,LZR.d);LZR.ray.far=30;const hs=[];ZM.zs.forEach(z=>{if(z.state!=='dead'){hs.push(z.hitH,z.hitB);if(z.hitL)hs.push(...z.hitL)}});const h=LZR.ray.intersectObjects(hs,false)[0];
  const end=h?h.point:LZR.e.copy(camera.position).addScaledVector(LZR.d,30);LZR.beam.position.copy(LZR.o);LZR.beam.lookAt(end);LZR.beam.scale.set(1,1,LZR.o.distanceTo(end));
  if(h){LZR.dot.position.copy(h.point);LZR.dot.visible=true}}
