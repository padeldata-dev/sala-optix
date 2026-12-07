/* Sangre y desmembramientos de los zombis: chorros de sangre en cada impacto, manchas en el suelo y en la ropa,
   brazos que saltan y cabezas que vuelan. Todo con piezas reutilizadas (sin crear materiales en cada disparo). */
const GORE={
  /* cuánto daño acumulado en un brazo hace falta para arrancarlo (los brutos aguantan el doble y el jefe no pierde la cabeza hasta morir) */
  brazo:70,cabeza:120,pierna:90,/* la pierna se arranca por la rodilla: cojea; sin las dos, se arrastra */
  
  N:(lowTier||touch)?260:520,      /* gotas de sangre a la vez */
  manchas:(lowTier||touch)?40:70,  /* manchas en el suelo a la vez */
  trozos:12                        /* brazos y cabezas por el suelo a la vez */
};
const _gv=new THREE.Vector3(),_gv2=new THREE.Vector3(),_gq=new THREE.Quaternion(),_gs=new THREE.Vector3();
/* gotas: un único sistema de partículas (una sola llamada de dibujo) */
const goreDrops=(()=>{const N=GORE.N,pos=new Float32Array(N*3).fill(-999),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const dot=bsTex(32,(c,w)=>{const gr=c.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.55,'rgba(255,255,255,.9)');gr.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gr;c.fillRect(0,0,w,w)});
  const m=new THREE.Points(g,new THREE.PointsMaterial({map:dot,color:0x8a0606,size:.06,transparent:true,depthWrite:false,alphaTest:.05}));m.frustumCulled=false;scene.add(m);
  return {m,pos,vel:new Float32Array(N*3),life:new Float32Array(N),next:0}})();
function goreSpray(p,dir,n,fuerza){const D=goreDrops,N=GORE.N;
  for(let i=0;i<n;i++){const k=D.next;D.next=(D.next+1)%N;const s=fuerza*(.5+Math.random()*.8),back=Math.random()<.3?-.6:1;
    D.pos[k*3]=p.x;D.pos[k*3+1]=p.y;D.pos[k*3+2]=p.z;
    D.vel[k*3]=dir.x*s*back+(Math.random()-.5)*1.6;D.vel[k*3+1]=dir.y*s*back+.6+Math.random()*1.8;D.vel[k*3+2]=dir.z*s*back+(Math.random()-.5)*1.6;D.life[k]=1.6+Math.random()*.6}}
/* manchas en el suelo: un conjunto fijo de planos que se van reutilizando */
const goreSplats=(()=>{const geo=new THREE.PlaneGeometry(1,1);geo.rotateX(-Math.PI/2);const L=[];
  for(let i=0;i<GORE.manchas;i++){const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:zBloodT,color:0x5a0606,transparent:true,depthWrite:false,opacity:0,polygonOffset:true,polygonOffsetFactor:-2}));
    m.visible=false;m.renderOrder=1;scene.add(m);L.push({m,t:0,grow:0,s:1})}return {L,next:0}})();
function goreSplat(x,y,z,s,grow){const S=goreSplats,e=S.L[S.next];S.next=(S.next+1)%S.L.length;
  e.m.position.set(x,y+.011+Math.random()*.004,z);e.m.rotation.y=Math.random()*6.3;e.s=s;e.grow=grow||0;e.t=28;e.m.scale.setScalar(grow?s*.2:s);e.m.material.opacity=.88;e.m.visible=true}
/* trozos: brazos y cabezas que caen y ruedan, con un chorro de sangre en el muñón */
const goreGibs=[],goreStumps=[];
function goreDetach(z,obj,impulso){if(!obj||!obj.parent)return null;obj.updateMatrixWorld(true);obj.matrixWorld.decompose(_gv,_gq,_gs);obj.parent.remove(obj);
  obj.position.copy(_gv);obj.quaternion.copy(_gq);obj.scale.copy(_gs);scene.add(obj);
  const g={o:obj,v:impulso.clone().add(new THREE.Vector3((Math.random()-.5)*1.2,1.4+Math.random()*1.4,(Math.random()-.5)*1.2)),
    w:new THREE.Vector3((Math.random()-.5)*12,(Math.random()-.5)*12,(Math.random()-.5)*12),t:0,quieto:false,suelo:false};
  goreGibs.push(g);if(goreGibs.length>GORE.trozos){const v=goreGibs.shift();scene.remove(v.o)}return g}
function goreStump(z,anchor,t){goreStumps.push({z,a:anchor,t:t||1.2,acc:0})}
/* cada impacto: e = {d: daño, head, pt: punto, n: perdigones}; W = arma; muere = si este disparo lo ha matado */
function goreHit(z,e,W,muere){if(!z||!z.L||e.d<=0)return;camera.getWorldDirection(_gv2);const p=e.pt,d=e.d;
  if(W.ray){zHumo(p,3,0x9dff8a,.22);return}/* el rayo quema: humo en vez de sangre */
  /* chorro: más gotas cuanto más daño; la escopeta a bocajarro lo llena todo */
  goreSpray(p,_gv2,Math.min(60,Math.round(6+d/6)),e.head?3.2:2.4);
  if(Math.random()<.7)goreSplat(p.x+_gv2.x*.4+(Math.random()-.5)*.3,zFloorAt(p.x,p.z),p.z+_gv2.z*.4+(Math.random()-.5)*.3,.35+Math.random()*.4);
  /* la ropa se va manchando */
  const shirt=z.mats&&z.mats[1];if(shirt&&!z.boss&&!z.psx){shirt.color.lerp(_goreRed,Math.min(.35,d/400));shirt.emissive.copy(shirt.color)}
  if(W.ray)return;/* el rayo calcina: sin trozos */
  const L=z.L,blind=z.type==='bruto'?2:1;z.gd=z.gd||{aL:0,aR:0,lL:0,lR:0};
  /* qué parte ha recibido: la cabeza o el brazo más cercano al impacto */
  let parte=null;if(!e.head&&!e.leg){let best=.38;for(const k of['aL','aR']){if(z.gd[k]<0)continue;L[k].el.getWorldPosition(_gv);const dd=_gv.distanceTo(p);L[k].sh.getWorldPosition(_gv);const dd2=_gv.distanceTo(p);const m=Math.min(dd,dd2);if(m<best){best=m;parte=k}}}
  const imp=_gv2.clone().multiplyScalar(1.2+d/90);
  if(parte){z.gd[parte]+=d;if(z.gd[parte]>=GORE.brazo*blind&&(muere||Math.random()<.75)){const a=L[parte];
      if(goreDetach(z,a.sh,imp)){z.gd[parte]=-1;z[parte==='aL'?'sinBrazoL':'sinBrazoR']=true;L[parte]={sh:new THREE.Object3D(),el:new THREE.Object3D()};/* la animación sigue moviendo un brazo «fantasma» */
        const munon=new THREE.Object3D();munon.position.copy(a.sh.position);L.spine.add(munon);goreStump(z,munon,1.4);goreSpray(p,_gv2,30,2.8);if(AU.on)noiseHit(420,'lowpass',.18,.5,120)}}}
  /* piernas: se arranca la espinilla por la rodilla */
  if(e.leg&&z.gd[e.leg]!==-1){const k=e.leg;z.gd[k]=(z.gd[k]||0)+d;if(z.gd[k]>=GORE.pierna*blind&&(muere||Math.random()<.7)&&!z.boss){const lg=L[k],kn=lg.kn;
      for(let i=z.hitL.length-1;i>=0;i--){const m=z.hitL[i];if(m.parent===kn){kn.remove(m);z.hitL.splice(i,1)}}
      if(goreDetach(z,kn,imp)){z.gd[k]=-1;lg.kn=new THREE.Object3D();const munon=new THREE.Object3D();munon.position.copy(kn.position);lg.th.add(munon);goreStump(z,munon,1.2);goreSpray(p,_gv2,30,2.4);
        if(z.cojo){z.crawl=true;z.body.rotation.x=1.3;z.body.position.z=-.85;z.body.position.y=0}else{z.cojo=true;z.limp=1}if(AU.on)noiseHit(380,'lowpass',.2,.5,110)}}}
  /* cabezas: disparo muy fuerte a la cabeza que mata (escopeta de cerca, carabina, rifle…); al jefe solo al morir */
  /* con armas ligeras (pistola, subfusil, palomitas) solo a veces */
  if(e.head&&muere&&d>=GORE.cabeza*(z.boss?3:1)&&!z.sinCabeza&&(W.ap||W.pellets>1||Math.random()<.35)){const hd=L.head;
    if(goreDetach(z,hd,imp.multiplyScalar(1.4))){z.sinCabeza=true;L.jaw=new THREE.Object3D();goreStump(z,L.neck,2.0);goreSpray(p,_gv2,60,3.6);
      for(let i=0;i<5;i++)goreSplat(p.x+(Math.random()-.5)*1.4,zFloorAt(p.x,p.z),p.z+(Math.random()-.5)*1.4,.3+Math.random()*.5);
      if(AU.on){noiseHit(300,'lowpass',.3,.8,90);noiseHit(1800,'bandpass',.12,.35)}}}
  /* al morir deja un charco que se extiende bajo el cuerpo */
  if(muere){z.charco=true;setTimeout(()=>{if(z.root.parent)goreSplat(z.x,zFloorAt(z.x,z.z),z.z,1.4+Math.random()*.6,1)},500)}}
const _goreRed=new THREE.Color(0x4a0606);
function zFloorAt(x,z){return typeof zFloor==='function'?zFloor(x,z):BASE_Y}
function updateGore(dt){const D=goreDrops,N=GORE.N;let any=false;
  for(let i=0;i<N;i++){if(D.life[i]<=0)continue;any=true;D.life[i]-=dt;const j=i*3;
    D.vel[j+1]-=9.8*dt;D.pos[j]+=D.vel[j]*dt;D.pos[j+1]+=D.vel[j+1]*dt;D.pos[j+2]+=D.vel[j+2]*dt;
    const fl=zFloorAt(D.pos[j],D.pos[j+2])+.01;
    if(D.pos[j+1]<fl){D.pos[j+1]=-999;D.life[i]=0;if(Math.random()<.08)goreSplat(D.pos[j],fl-.01,D.pos[j+2],.12+Math.random()*.18)}
    if(D.life[i]<=0)D.pos[j+1]=-999}
  if(any||D.m.userData.dirty){D.m.geometry.attributes.position.needsUpdate=true;D.m.userData.dirty=any}
  /* chorro de los munones */
  for(let i=goreStumps.length-1;i>=0;i--){const s=goreStumps[i];s.t-=dt;s.acc+=dt;if(s.t<=0||!s.a.parent){goreStumps.splice(i,1);continue}
    if(s.acc>.05){s.acc=0;s.a.getWorldPosition(_gv);_gv2.set(0,1,0);goreSpray(_gv,_gv2,2,1.2*Math.min(1,s.t))}}
  /* trozos con gravedad: rebotan, se quedan en el suelo y desaparecen */
  for(let i=goreGibs.length-1;i>=0;i--){const g=goreGibs[i];g.t+=dt;
    if(!g.quieto){g.v.y-=9.8*dt;g.o.position.addScaledVector(g.v,dt);g.o.rotation.x+=g.w.x*dt;g.o.rotation.y+=g.w.y*dt;g.o.rotation.z+=g.w.z*dt;
      const fl=zFloorAt(g.o.position.x,g.o.position.z)+.06;
      if(g.o.position.y<fl){g.o.position.y=fl;if(!g.suelo){g.suelo=true;goreSplat(g.o.position.x,fl-.06,g.o.position.z,.35+Math.random()*.25)}
        if(Math.abs(g.v.y)>1.2){g.v.y*=-.3;g.v.x*=.5;g.v.z*=.5;g.w.multiplyScalar(.5)}else{g.quieto=true}}}
    if(g.t>9){const k=Math.max(0,1-(g.t-9)/1.2);g.o.scale.setScalar(Math.max(.001,k)*(g.s0||(g.s0=g.o.scale.x)));if(k<=0){scene.remove(g.o);goreGibs.splice(i,1)}}}
  /* manchas: el charco crece y todas se desvanecen al final */
  for(const e of goreSplats.L){if(!e.m.visible)continue;e.t-=dt;if(e.grow&&e.grow<1){e.grow=Math.min(1,e.grow+dt*.5);e.m.scale.setScalar(e.s*(.2+.8*e.grow))}
    if(e.t<4)e.m.material.opacity=.88*Math.max(0,e.t/4);if(e.t<=0)e.m.visible=false}}
/* al acabar una partida se limpia todo */
function goreClear(){goreGibs.forEach(g=>scene.remove(g.o));goreGibs.length=0;goreStumps.length=0;goreSplats.L.forEach(e=>{e.m.visible=false;e.t=0});goreDrops.life.fill(0);goreDrops.pos.fill(-999);goreDrops.m.userData.dirty=true}
