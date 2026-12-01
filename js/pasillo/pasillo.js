/* Pasillo de las salas temáticas: puertas, rótulos, lámparas, cuadros, carteles, sombreado de contacto, telón y neón del logo. */
/* ---------- Pasillo de entrada ---------- */
function rectTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
const runnerTex=carpetTex.clone();runnerTex.needsUpdate=true;runnerTex.repeat.set(2,14);
const runnerMat=new THREE.MeshStandardMaterial({map:runnerTex,normalMap:carpetN,normalScale:new THREE.Vector2(.35,.35),roughness:1});
const cWallMat=new THREE.MeshStandardMaterial({color:0x2a191b,map:wallTex,normalMap:wallN,normalScale:new THREE.Vector2(.8,.8),roughness:.88});
const woodMat=new THREE.MeshStandardMaterial({color:0x7a6a62,map:ltex('wood'),normalMap:ltex('wood_n',null,false),roughnessMap:ltex('wood_r',null,false),normalScale:new THREE.Vector2(.6,.6),roughness:1,metalness:.05});
const brassMat=new THREE.MeshStandardMaterial({color:0xb08a4a,roughness:.35,metalness:.85});
const cf=plane(CW,CL,runnerMat);cf.rotation.x=-Math.PI/2;cf.position.set(0,FY,BACK+CL/2);scene.add(cf);
const cc=plane(CW,CL,blackMat);cc.rotation.x=Math.PI/2;cc.position.set(0,FY+CH,BACK+CL/2);scene.add(cc);
/* ---------- Salas temáticas: tres a cada lado del pasillo ---------- */
const ROOM_D=6,ROOM_LEN=7.5,DOOR_W=2.6,DOOR_H=3.0,DOOR_V0=(ROOM_LEN-DOOR_W)/2,DOOR_V1=DOOR_V0+DOOR_W;
const ROOMS=[
  {s:-1,z0:BACK+.5,saga:'Paramnesia',theme:'para',neon:'#5ab4ff',glow:'rgba(90,170,255,.6)'},
  {s:-1,z0:BACK+24.5,saga:'Comitiva Real',theme:'pool',neon:'#ff4fd8',glow:'rgba(255,80,220,.6)'},
  {s:1,z0:BACK+24.5,saga:'Anatolli',theme:'bunker',neon:'#ff3a2a',glow:'rgba(255,60,40,.6)'},
  {s:-1,z0:BACK+16.5,saga:'Eucaristía Fatal',theme:'chapel',neon:'#ffb347',glow:'rgba(255,170,70,.55)'},
  {s:1,z0:BACK+16.5,saga:'Hermanos Hellsing',theme:'street',neon:'#b46bff',glow:'rgba(170,100,255,.6)'},
  {s:-1,z0:BACK+8.5,saga:'El Triángulo Azul',theme:'crime',neon:'#3d8bff',glow:'rgba(60,130,255,.6)'},
  {s:1,z0:BACK+8.5,saga:'Manolita en Feria',theme:'feria',neon:'#ffd23a',glow:'rgba(255,200,40,.55)'},
];
ROOMS.forEach(r=>{r.z1=r.z0+ROOM_LEN;r.dz0=r.z0+DOOR_V0;r.dz1=r.z0+DOOR_V1;r.dzc=r.z0+ROOM_LEN/2});
const SOON_DOOR={s:1,z0:BACK+.5};SOON_DOOR.dz0=SOON_DOOR.z0+DOOR_V0;SOON_DOOR.dz1=SOON_DOOR.z0+DOOR_V1;SOON_DOOR.dzc=SOON_DOOR.z0+ROOM_LEN/2;
const roomAt=(sd,z)=>ROOMS.find(r=>r.s===sd&&z>=r.z0-.05&&z<=r.z1+.05);
for(const s of[-1,1]){
  /* tramos de pared entre puertas */
  const gaps=ROOMS.concat([SOON_DOOR]).filter(r=>r.s===s).map(r=>[r.dz0,r.dz1]).sort((a,b)=>a[0]-b[0]);
  let z=BACK;const spans=[];gaps.forEach(([a,b])=>{spans.push([z,a]);z=b});spans.push([z,CZ]);
  spans.forEach(([a,b])=>{const L=b-a,c=(a+b)/2;
    const w=plane(L,CH,cWallMat);w.rotation.y=-s*Math.PI/2;w.position.set(s*CW/2,FY+CH/2,c);scene.add(w);
    const wain=new THREE.Mesh(new THREE.BoxGeometry(.05,1.05,L),woodMat);wain.position.set(s*(CW/2-.032),FY+.525,c);scene.add(wain);
    const rail=new THREE.Mesh(new THREE.BoxGeometry(.07,.05,L),brassMat);rail.position.set(s*(CW/2-.04),FY+1.07,c);scene.add(rail)});
  gaps.forEach(([a,b])=>{const c=(a+b)/2;
    const lt=plane(DOOR_W,CH-DOOR_H,cWallMat);lt.rotation.y=-s*Math.PI/2;lt.position.set(s*CW/2,FY+DOOR_H+(CH-DOOR_H)/2,c);scene.add(lt);
    for(const e of[a,b]){const j=new THREE.Mesh(new THREE.BoxGeometry(.34,DOOR_H+.12,.16),woodMat);j.position.set(s*CW/2,FY+DOOR_H/2,e);scene.add(j)}
    const hd=new THREE.Mesh(new THREE.BoxGeometry(.34,.14,DOOR_W+.16),woodMat);hd.position.set(s*CW/2,FY+DOOR_H+.07,c);scene.add(hd)});
  const strip=new THREE.Mesh(new THREE.BoxGeometry(.03,.02,CL),neonMat);strip.position.set(s*(CW/2-.12),FY+.012,BACK+CL/2);scene.add(strip);
}
/* el fondo del pasillo se abre al vestíbulo (ver «Vestíbulo») */
const sideW=CW/2-DWH;
[[-(DWH+sideW/2),FY+CH/2,sideW,CH],[DWH+sideW/2,FY+CH/2,sideW,CH],[0,FY+DH+(CH-DH)/2,2*DWH,CH-DH]].forEach(([x,y,w,h])=>{const m=plane(w,h,cWallMat);m.position.set(x,y,BACK+.002);scene.add(m)});
for(const s of[-1,1]){const p=new THREE.Mesh(new THREE.BoxGeometry(.14,DH+.14,.34),woodMat);p.position.set(s*(DWH+.07),FY+DH/2+.07,BACK);scene.add(p)}
const lintel=new THREE.Mesh(new THREE.BoxGeometry(2*DWH+.28,.14,.34),woodMat);lintel.position.set(0,FY+DH+.07,BACK);scene.add(lintel);

/* Puertas de la sala */
const doorMat=new THREE.MeshStandardMaterial({color:0x5a0c14,map:velvetTex,normalMap:velvetN,normalScale:new THREE.Vector2(.6,.6),roughness:.85});
const portMat=new THREE.MeshBasicMaterial({color:0xffb36b,toneMapped:false});portMat.color.setRGB(1.6,1.05,.6);
const doors=[];
for(const s of[-1,1]){
  const hg=new THREE.Group();hg.position.set(s*DWH,FY,BACK);
  const lw=DWH-.02,cx=-s*lw/2;
  const leaf=new THREE.Mesh(new THREE.BoxGeometry(lw,DH-.02,.07),doorMat);leaf.position.set(cx,DH/2,0);hg.add(leaf);
  for(const zz of[.04,-.04]){
    const win=new THREE.Mesh(new THREE.CircleGeometry(.17,24),portMat);win.position.set(cx,DH*.68,zz);if(zz<0)win.rotation.y=Math.PI;hg.add(win);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.18,.025,8,28),brassMat);ring.position.set(cx,DH*.68,zz);hg.add(ring);
    const handle=new THREE.Mesh(new THREE.BoxGeometry(.04,.42,.05),brassMat);handle.position.set(-s*(lw-.16),DH*.45,zz*1.8);hg.add(handle);
  }
  scene.add(hg);doors.push({hg,s});
}

/* Rótulo SALA 1 sobre la puerta */
const salaTex=rectTex(512,128,(x,w,h)=>{x.textAlign='center';x.textBaseline='middle';x.font='800 92px "Big Shoulders Display",Impact,sans-serif';
  for(const [b,lw,c] of[[28,7,'rgba(255,40,60,.55)'],[12,4,'rgba(255,70,85,.9)'],[0,2,'#ffe1e4']]){x.shadowColor='#ff2b3d';x.shadowBlur=b;x.lineWidth=lw;x.strokeStyle=c;x.strokeText('SALA 1',w/2,h/2+4)}});
const salaSign=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.375),new THREE.MeshBasicMaterial({map:salaTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));
salaSign.material.color.setScalar(2);salaSign.position.set(0,FY+DH+.55,BACK+.02);scene.add(salaSign);
const salaGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff2b3d,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.4}));
salaGlow.scale.set(2.6,1.1,1);salaGlow.position.set(0,FY+DH+.55,BACK+.06);scene.add(salaGlow);

/* Lámparas del pasillo */
const lampGlows=[];const lampMat=new THREE.MeshBasicMaterial({color:0xffd9a8,toneMapped:false});lampMat.color.setRGB(2.6,2.05,1.5);
for(let z=BACK+2.5;z<CZ;z+=4){
  const l=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.03,24),lampMat);l.position.set(0,FY+CH-.02,z);scene.add(l);
  const g=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffc890,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.35}));
  g.scale.set(1.5,1.5,1);g.position.set(0,FY+CH-.15,z);scene.add(g);lampGlows.push(g.material);
}
const corrLights=[];
for(const z of[BACK+5,BACK+12,BACK+19,BACK+27]){const L=new THREE.PointLight(0xffc28a,1,10,2);L.position.set(0,FY+CH-.45,z);scene.add(L);corrLights.push(L)}

/* Cuadros con fotos */
function drawPlaque(st){
  const c=st.pv||(st.pv=document.createElement('canvas'));c.width=1024;c.height=320;const x=c.getContext('2d');
  x.fillStyle='#f2ebdf';x.fillRect(0,0,1024,320);x.fillStyle='rgba(0,0,0,.1)';x.fillRect(0,308,1024,12);
  let fs=124;const D='"Big Shoulders Display",Impact,"Arial Narrow",sans-serif';x.font=`900 ${fs}px ${D}`;while(x.measureText(st.title).width>950&&fs>60){fs-=4;x.font=`900 ${fs}px ${D}`}
  x.fillStyle='#1a0a09';x.textBaseline='alphabetic';x.fillText(st.title,40,150);
  x.font='600 62px "Instrument Sans",system-ui,sans-serif';x.fillStyle='#3e2a26';x.fillText(st.cap,42,256);
  return c;
}
const grainC=document.createElement('canvas');grainC.width=grainC.height=256;
(()=>{const x=grainC.getContext('2d'),img=x.createImageData(256,256);for(let i=0;i<256*256;i++){const v=Math.random()*255;img.data[i*4]=img.data[i*4+1]=img.data[i*4+2]=v;img.data[i*4+3]=Math.random()*70}x.putImageData(img,0,0)})();
const frames=[];
function framePlacement(room,k,n){
  const s=room.s;
  const outer=off=>({x:s*(CW/2+ROOM_D-.07),z:room.dzc+off,ry:-s*Math.PI/2});
  if(n===1)return outer(0);
  if(n===2)return outer(k?1.7:-1.7);
  if(k===0)return outer(0);
  return k===1?{x:s*(CW/2+3.1),z:room.z0+.07,ry:0}:{x:s*(CW/2+3.1),z:room.z1-.07,ry:Math.PI};
}
STILLS.forEach((st,i)=>{
  if(!ROOMS.find(r=>r.saga===st.f.saga)||st.f.saga==='Paramnesia')return;
  const room=ROOMS.find(r=>r.saga===st.f.saga)||ROOMS[0];
  const sib=STILLS.filter(o=>o.f.saga===st.f.saga),k=sib.indexOf(st);
  const pl=framePlacement(room,k,sib.length),s=room.s,z=pl.z;
  const g=new THREE.Group();g.position.set(pl.x,FY+1.9,pl.z);g.rotation.y=pl.ry;
  const glow=new THREE.Mesh(new THREE.PlaneGeometry(2.66,1.78),new THREE.MeshBasicMaterial({color:0xff2b3d,toneMapped:false,transparent:true,opacity:0}));glow.position.z=-.06;g.add(glow);
  const fr=new THREE.Mesh(new THREE.BoxGeometry(2.5,1.62,.08),woodMat);fr.position.z=-.03;g.add(fr);
  const mat=new THREE.Mesh(new THREE.PlaneGeometry(2.3,1.42),new THREE.MeshStandardMaterial({color:0xece4d6,roughness:.9}));mat.position.z=.014;g.add(mat);
  const tex=loadTex(st.f.still);
  const img=new THREE.Mesh(new THREE.PlaneGeometry(1.96,1.1),new THREE.MeshBasicMaterial({map:tex,color:0xeeeeee,toneMapped:false}));img.position.z=.02;img.userData.still=st;g.add(img);
  if(st.f.id==='triangulo-azul'&&k===0){/* el cartel oficial, en vertical */
    fr.geometry=new THREE.BoxGeometry(1.5,2.2,.08);mat.geometry=new THREE.PlaneGeometry(1.36,2.06);glow.geometry=new THREE.PlaneGeometry(1.66,2.36);
    img.geometry=new THREE.PlaneGeometry(1.24,1.86);img.material.map=loadTex(st.f.poster);g.position.y=FY+2.05}
  const ptex=new THREE.CanvasTexture(drawPlaque(st));const tallP=st.f.id==='triangulo-azul'&&k===0;ptex.encoding=THREE.sRGBEncoding;
  ptex.anisotropy=renderer.capabilities.getMaxAnisotropy();const plq=new THREE.Mesh(new THREE.PlaneGeometry(1.15,.36),new THREE.MeshBasicMaterial({map:ptex,color:0xe2dace,toneMapped:false}));plq.position.set(0,tallP?-1.33:-1.15,.004);g.add(plq);
  const lamp=new THREE.Mesh(new THREE.BoxGeometry(.8,.04,.1),brassMat);lamp.position.set(0,tallP?1.2:.9,.12);g.add(lamp);
  const bulb=new THREE.Mesh(new THREE.BoxGeometry(.72,.012,.02),lampMat);bulb.position.set(0,tallP?1.178:.878,.15);g.add(bulb);
  scene.add(g);const nrm=new THREE.Vector3(0,0,1).applyAxisAngle(new THREE.Vector3(0,1,0),pl.ry);
  st.fr={st,g,img,glow,s,z,tex,ptex,h:0,room,nrm,pos:new THREE.Vector3(pl.x,FY+1.9,pl.z)};frames.push(st.fr);
});

/* Carteles en la pared: los pósters de cada tráiler */
const posters=[];
/* luz cálida que cae desde la lámpara sobre la pared */
const washTex=(()=>{const w=96,h=160,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),img=x.createImageData(w,h);
  const sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const u=(i+.5)/w,v=(j+.5)/h,hx=sm((1-Math.abs(u-.5)*2)/.7),a=Math.pow(hx,1.4)*Math.pow(1-v,2)*sm(v/.05);
    const k=(j*w+i)*4;img.data[k]=img.data[k+1]=img.data[k+2]=255;img.data[k+3]=Math.round(255*a)}
  x.putImageData(img,0,0);return new THREE.CanvasTexture(c)})();
const PZ={'-1':[-9.6,-6.3,-3.0,.3,3.6,6.9],'1':[-8.0,-4.7,-1.4,1.9,5.2,8.15]};
FILMS.forEach((f,i)=>{
  const s=i%2?1:-1,z=PZ[s][i>>1];
  const tex=loadTex(f.poster);
  const g=new THREE.Group();g.position.set(s*(W/2-.26),4.25,z);g.rotation.y=-s*Math.PI/2;
  const halo=new THREE.Mesh(new THREE.PlaneGeometry(3.0,3.9),new THREE.MeshBasicMaterial({map:glowTex,color:new THREE.Color(f.accent),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.2}));
  halo.position.z=-.125;g.add(halo);
  const glow=new THREE.Mesh(new THREE.PlaneGeometry(2.02,2.86),new THREE.MeshBasicMaterial({color:0xff2b3d,toneMapped:false,transparent:true,opacity:0}));glow.position.z=-.09;g.add(glow);
  const fr=new THREE.Mesh(new THREE.BoxGeometry(1.9,2.74,.08),darkMat);fr.position.z=-.04;g.add(fr);
  const face=new THREE.Mesh(new THREE.PlaneGeometry(1.7,2.55),new THREE.MeshBasicMaterial({map:tex,color:0xf2f2f2,toneMapped:false}));face.position.z=.006;face.userData.film=f;g.add(face);
  const pl=new THREE.Mesh(new THREE.BoxGeometry(1.0,.05,.12),brassMat);pl.position.set(0,1.56,.2);g.add(pl);
  const arm=new THREE.Mesh(new THREE.BoxGeometry(.04,.04,.26),brassMat);arm.position.set(0,1.62,.07);g.add(arm);
  const bl=new THREE.Mesh(new THREE.BoxGeometry(.9,.012,.03),lampMat);bl.position.set(0,1.53,.23);g.add(bl);
  const wash=new THREE.Mesh(new THREE.PlaneGeometry(2.5,3.5),new THREE.MeshBasicMaterial({map:washTex,color:0xffd2a0,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.35}));
  wash.position.set(0,.25,-.11);g.add(wash);
  scene.add(g);posters.push({f,g,face,glow,halo,wash,h:0});
});

/* ---------- Sombreado de contacto ---------- */
function alphaTex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),img=x.createImageData(w,h);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const a=fn((i+.5)/w,1-(j+.5)/h);img.data[(j*w+i)*4+3]=Math.round(255*Math.max(0,Math.min(1,a)))}
  x.putImageData(img,0,0);return new THREE.CanvasTexture(c)}
const sm=t=>t*t*(3-2*t);
const softRect=alphaTex(64,64,(u,v)=>sm(Math.min(1,Math.min(u,1-u)/.32))*sm(Math.min(1,Math.min(v,1-v)/.32)));
const edgeU=alphaTex(64,8,u=>Math.pow(1-u,2.2));
const edgeV0=alphaTex(8,64,(u,v)=>Math.pow(1-v,2.2));
const edgeV1=alphaTex(8,64,(u,v)=>Math.pow(v,2.2));
const aoMat=(tex,o)=>new THREE.MeshBasicMaterial({color:0x000000,map:tex,transparent:true,opacity:o,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
function decal(w,h,mat,pos,rot){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.position.set(...pos);m.rotation.set(...rot);m.renderOrder=1;scene.add(m);return m}
const D90=Math.PI/2;
/* bajo las butacas y en el pie de cada escalón */
const seatAO=aoMat(softRect,.75),stepAO=aoMat(edgeV0,.55);
for(let r=0;r<ROWS;r++){const y=r*RISE+.004;
  for(const s of[-1,1])decal(PER*.62+.5,1.05,seatAO,[s*(1.06+(PER-1)*.31),y,rowZ(r)+.06],[-D90,0,0]);
  if(r>0){const z0=rowZ(r)-RD/2;decal(W,.42,stepAO,[0,(r-1)*RISE+.004,z0-.21],[-D90,0,0])}}
/* esquinas del pasillo: suelo y techo junto a las paredes, y franja alta de las paredes */
const cornerAO=aoMat(edgeU,.6),ceilAO=aoMat(edgeU,.7),wallTopAO=aoMat(edgeV1,.55);
for(const s of[-1,1]){
  decal(.75,CL,cornerAO,[s*(CW/2-.375),FY+.004,BACK+CL/2],[-D90,0,s>0?Math.PI:0]);
  decal(.9,CL,ceilAO,[s*(CW/2-.45),FY+CH-.004,BACK+CL/2],[D90,0,s>0?Math.PI:0]);
  decal(CL,.8,wallTopAO,[s*(CW/2-.004),FY+CH-.4,BACK+CL/2],[0,-s*D90,0]);
}
/* pie de las paredes laterales de la sala */
const sideAO=aoMat(edgeU,.5);
for(const s of[-1,1])decal(.9,BACK-FRONT,sideAO,[s*(W/2-.45),.004,(BACK+FRONT)/2],[-D90,0,s>0?Math.PI:0]);
/* sombra de los cuadros y carteles sobre la pared */
const hangAO=aoMat(softRect,.8);
frames.forEach(fr=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(2.95,2.05),hangAO);m.position.set(.06,-.12,-.066);fr.g.add(m)});
posters.forEach(p=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(2.3,3.15),hangAO);m.position.set(.05,-.12,-.115);p.g.add(m)});

/* Telón */
function curtain(w,h,folds){const g=new THREE.PlaneGeometry(w,h,90,1);const p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,Math.sin((x/w)*folds*Math.PI*2)*.14)}
  g.computeVertexNormals();return new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0x6a0b15,map:velvetTex,roughness:.85,side:THREE.DoubleSide}))}
const CURT=[];for(const s of[-1,1]){const c=curtain(3,H,7);c.position.set(s*(SW/2+1.65),H/2,FRONT+.5);scene.add(c);CURT.push(c)}
const val=curtain(W,1.3,22);val.position.set(0,H-.65,FRONT+.55);scene.add(val);CURT.push(val);
/* une piezas por material: muchas piezas pequeñas → pocas llamadas de dibujo */
function mergeByMat(parts,xf){const by=new Map();parts.forEach(p=>{const k=p.mat.name||p.mat.uuid;if(!by.has(k))by.set(k,{mat:p.mat,gs:[]});const g=p.g.clone();if(xf)xf(p,g);by.get(k).gs.push(g)});
  return [...by.values()].map(({mat,gs})=>{let n=0;gs.forEach(g=>n+=g.attributes.position.count);const P=new Float32Array(n*3),N=new Float32Array(n*3);let o=0;
    gs.forEach(g=>{P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);o+=g.attributes.position.count});
    const m=new THREE.BufferGeometry();m.setAttribute('position',new THREE.BufferAttribute(P,3));m.setAttribute('normal',new THREE.BufferAttribute(N,3));m.computeBoundingSphere();m.computeBoundingBox();return{g:m,mat}})}
/* telón y marco de pantalla de Fran: el marco abraza la pantalla (12,4 × 5,33 m) y las cortinas bajan hasta el suelo */
glbParts('media/models/telon-marco-pantalla-optix.glb',true,parts=>{const kx=SW/7.92,ky=SH/4.12,kz=1.3,base=SY-SH/2-.31*ky,cy=(base+4.73*ky)/4.72;
  const keep=parts.filter(p=>!/^pantalla_proyeccion/.test(p.name));
  const grp=new THREE.Group();grp.position.set(0,0,SZ-.17);
  mergeByMat(keep,(p,g)=>{const cur=/^(pliegue_cortina|abrazadera|borla)/.test(p.name),A=g.attributes.position;
    for(let i=0;i<A.count;i++){const y=A.getY(i);A.setXYZ(i,A.getX(i)*kx,cur?(y-.12)*cy:base+y*ky,A.getZ(i)*kz)}g.computeVertexNormals()}).forEach(({g,mat})=>{const m=mat.clone();m.side=THREE.FrontSide;grp.add(new THREE.Mesh(g,m))});
  scene.add(grp);CURT.forEach(c=>c.visible=false)});

/* Neón del logo de Optix Studio (el fondo negro desaparece con mezcla aditiva) */
const LOGO_URL='media/optix-logo.webp',LOGO_H=2.4,LOGO_W=LOGO_H*977/1024;
const logoTex=loadTex(LOGO_URL);
const logo=new THREE.Mesh(new THREE.PlaneGeometry(LOGO_W,LOGO_H),new THREE.MeshBasicMaterial({map:logoTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));
logo.material.color.setScalar(1.35);logo.position.set(0,H-1.22,FRONT+.85);scene.add(logo);
const logoGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff2b3d,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.5}));
logoGlow.scale.set(5.2,3.8,1);logoGlow.position.set(0,H-1.22,FRONT+.8);scene.add(logoGlow);
const logoLight=new THREE.PointLight(0xff2b3d,1.4,11,2);logoLight.position.set(0,H-1.2,FRONT+2.2);scene.add(logoLight);
