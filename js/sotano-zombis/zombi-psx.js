/* Zombis con aspecto PSX: el modelo «Mobile Ready Zombie» de Lucian Pavel (CC0, OpenGameArt) cortado en piezas
   (cabeza, torso, cadera, brazos, antebrazos, muslos y espinillas) y montado sobre el esqueleto de los zombis de la web.
   Así siguen funcionando sus andares, sus ataques y los desmembramientos. Los personajes de los vídeos mantienen su disfraz. */
const ZP={state:0,geo:null,map:null,
  F:1.03,                      /* escala del modelo (cadera a 0,95 m, igual que los zombis hechos a mano) */
  HIP:.92,WAIST:1.0,NECK:1.47, /* alturas del modelo original */
  SH:[.19,1.40],EL:[.43,1.25], /* hombro y codo (lado derecho; el izquierdo es simétrico) */
  KNEE:.5};
function zpLoad(){if(ZP.state||!gltfL)return;ZP.state=1;
  gltfL.load('media/models/zombi-psx.glb',gl=>{let src=null;gl.scene.traverse(o=>{if(o.isMesh&&!src)src=o});if(!src){ZP.state=3;return}
    ZP.map=src.material.map;if(ZP.map)ZP.map.encoding=THREE.sRGBEncoding;ZP.geo=zpSplit(src.geometry);ZP.state=2},undefined,()=>{ZP.state=3})}
/* corta la malla por el centro de cada triángulo y deja cada pieza con su articulación en el origen */
function zpSplit(g0){const g=g0.index?g0.toNonIndexed():g0,P=g.attributes.position.array,N=g.attributes.normal.array,U=g.attributes.uv.array,n=P.length/9;
  const parts={},put=(k,t)=>(parts[k]=parts[k]||[]).push(t);
  for(let t=0;t<n;t++){const i=t*9,x=(P[i]+P[i+3]+P[i+6])/3,y=(P[i+1]+P[i+4]+P[i+7])/3,s=x<0?'L':'R',ax=Math.abs(x);
    if(ax>.19&&y>1.0)put((ax>ZP.EL[0]?'fore':'arm')+s,t);
    else if(y>ZP.NECK)put('head',t);
    else if(y>ZP.WAIST)put('torso',t);
    else if(y>ZP.HIP+.02&&ax<.14)put('hips',t);
    else put((y>ZP.KNEE?'thigh':'shin')+s,t)}
  const F=ZP.F,out={},m=new THREE.Matrix4(),r=new THREE.Matrix4(),q=new THREE.Matrix4();
  /* ángulo del brazo (en el modelo baja en diagonal; en el esqueleto cuelga recto hacia abajo) */
  const armA=Math.atan2(ZP.SH[1]-ZP.EL[1],ZP.EL[0]-ZP.SH[0]),wr=[.6,1.15],foreA=Math.atan2(ZP.EL[1]-wr[1],wr[0]-ZP.EL[0]);
  for(const k in parts){const T=parts[k],side=k.endsWith('L')?-1:1;let px=0,py=0,rot=0;
    if(k==='head'){py=ZP.NECK}else if(k==='torso'){py=ZP.WAIST}else if(k==='hips'){py=ZP.HIP}
    else if(k.startsWith('arm')){px=side*ZP.SH[0];py=ZP.SH[1];rot=-side*(Math.PI/2-armA)}
    else if(k.startsWith('fore')){px=side*ZP.EL[0];py=ZP.EL[1];rot=-side*(Math.PI/2-foreA)}
    else if(k.startsWith('thigh')){px=side*.1;py=ZP.HIP}else{px=side*.1;py=ZP.KNEE}
    const pos=new Float32Array(T.length*9),nor=new Float32Array(T.length*9),uv=new Float32Array(T.length*6);
    T.forEach((t,j)=>{pos.set(P.subarray(t*9,t*9+9),j*9);nor.set(N.subarray(t*9,t*9+9),j*9);uv.set(U.subarray(t*6,t*6+6),j*6)});
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(pos,3));G.setAttribute('normal',new THREE.BufferAttribute(nor,3));G.setAttribute('uv',new THREE.BufferAttribute(uv,2));
    /* articulación al origen, brazo girado para colgar en vertical, y a escala */
    m.makeTranslation(-px,-py,0);r.makeRotationZ(rot);q.makeScale(F,F,F);G.applyMatrix4(m);G.applyMatrix4(r);G.applyMatrix4(q);G.computeBoundingSphere();out[k]=G}
  return out}
/* viste a un zombi con el modelo: las piezas van a sus articulaciones y las hechas a mano se esconden */
function zpSkin(z){if(ZP.state!==2||z.psx||z.glb)return;const F=ZP.F,L=z.L,G=ZP.geo;
  /* tonos fríos de muerto: la luz del sótano es cálida y sin esto salen anaranjados */
  const tono=[[.78,.92,.8],[.72,.86,.8],[.84,.9,.84],[.76,.82,.9]][Math.random()*4|0],v=.92+Math.random()*.14;
  const mat=new THREE.MeshLambertMaterial({map:ZP.map,color:new THREE.Color(tono[0]*v,tono[1]*v,tono[2]*v),emissive:0x5a0a0a,emissiveIntensity:.08,side:THREE.DoubleSide});mat.userData.em0=.08;
  z.body.traverse(o=>{if(o.isMesh&&!o.userData.z)o.visible=false});
  /* las articulaciones se colocan donde las tiene el modelo */
  const up=ZP.HIP*F;L.hips.position.y=.95;
  L.neck.position.set(0,ZP.NECK*F-up-L.spine.position.y,0);
  for(const [k,s] of[['aL',-1],['aR',1]]){L[k].sh.position.set(s*ZP.SH[0]*F,ZP.SH[1]*F-up-L.spine.position.y,0);L[k].el.position.y=-Math.hypot(ZP.EL[0]-ZP.SH[0],ZP.SH[1]-ZP.EL[1])*F}
  for(const [k,s] of[['lL',-1],['lR',1]]){L[k].th.position.set(s*.1*F,0,0);L[k].kn.position.y=-(ZP.HIP-ZP.KNEE)*F}
  const add=(g,parent,y)=>{if(!g)return;const m=new THREE.Mesh(g,mat);if(y)m.position.y=y;parent.add(m);return m};
  add(G.hips,L.hips,0);add(G.torso,L.spine,(ZP.WAIST-ZP.HIP)*F-L.spine.position.y);add(G.head,L.neck,0);
  add(G.armL,L.aL.sh);add(G.foreL,L.aL.el);add(G.armR,L.aR.sh);add(G.foreR,L.aR.el);
  add(G.thighL,L.lL.th);add(G.shinL,L.lL.kn);add(G.thighR,L.lR.th);add(G.shinR,L.lR.kn);
  /* la cabeza que salta con un disparo es la del modelo: se cuelga de un grupo propio dentro del cuello */
  const hd=new THREE.Group();L.neck.add(hd);L.neck.children.filter(c=>c.isMesh&&c.geometry===G.head).forEach(c=>{L.neck.remove(c);hd.add(c)});
  L.head.visible=false;L.head=hd;
  z.hitH.position.y=.15;z.hitB.position.y=.4;z.hitB.scale.y=.9;z.mats=[mat,mat,mat,mat];z.psx=true;if(z.tint)zTint(z)}
{const _zl=zgLoad;zgLoad=function(){_zl();zpLoad()}}
{const _zt=zType;zType=function(z,type,r){_zt(z,type,r);if(!PERSONAJES[type])zpSkin(z)}}
