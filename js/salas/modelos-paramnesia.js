/* Salas temáticas: modelos 3D de cada sala, fotos en las paredes, Triángulo Azul, sala Paramnesia y puerta «Próximamente». */
/* ---- modelos 3D (Poly Haven, CC0) en las salas temáticas ---- */
const MDL=n=>'media/models/'+n+'.glb';
function RM(theme,file,u,v,o={}){const r=ROOMS.find(q=>q.theme===theme);if(!r)return;const s=r.s;
  const m=model(MDL(file),Object.assign({},o,{x:s*(CW/2+u),y:FY+(o.y||0),z:r.z0+v,ry:s>0?(o.ry||0):-(o.ry||0)+(o.flip?Math.PI:0),near:o.near||13}));
  if(o.block)r.blocks.push([u-o.block[0]/2,u+o.block[0]/2,v-o.block[1]/2,v+o.block[1]/2]);return m}
const Rf=t=>ROOMS.find(q=>q.theme===t);
/* Salas temáticas: más atrezo (modelos CC0 de Poly Haven) para que ninguna sala se vea vacía. u = metros desde la puerta, v = a lo largo de la sala. */
/* las salas son oscuras: este atrezo lleva un poco de luz propia (k) para que se lea sin añadir luces reales */
function RMx(theme,file,u,v,o,k){return RM(theme,file,u,v,Object.assign({},o,{onload:g=>{g.traverse(n=>{if(!n.isMesh)return;const M=n.material;M.emissive=new THREE.Color(1,1,1);M.emissiveMap=M.map||null;if(!M.map)M.emissive.copy(M.color);M.emissiveIntensity=k});if(o.onload)o.onload(g)}}))}
/* puerta «Próximamente»: señal, sacos y escalera de obra */
if(SOON_DOOR){const D=SOON_DOOR,x=D.s*(CW/2-.45);
  model(MDL('wetfloorsign-01'),{x:D.s*(CW/2-.6),y:FY,z:D.dz0-.4,ry:-D.s*Math.PI/2,h:.65});
  model(MDL('cement-bag'),{x,y:FY,z:D.dz1+.5,ry:.2,h:.18});model(MDL('cement-bag'),{x,y:FY+.18,z:D.dz1+.55,ry:-.1,h:.18});
  model(MDL('ladder-sectioned-01'),{x:D.s*(CW/2-.12),y:FY,z:D.dz1+1.2,ry:-D.s*Math.PI/2,h:2.1,tilt:.12})}
/* ---- fotos en las paredes ---- */
const picFrameM=new THREE.MeshStandardMaterial({color:0x1a1210,roughness:.6,metalness:.2});
let picN=0;
function wallPhoto(o){/* o:{x,y,z,ry,name,h,maxW,style,rz,cap} */
  const [W0,H0]=FOTO_DIM[o.name]||[1,1];let h=o.h,w=h*W0/H0;if(o.maxW&&w>o.maxW){w=o.maxW;h=w*H0/W0}
  const g=new THREE.Group();g.position.set(o.x,o.y,o.z);g.rotation.set(0,o.ry||0,o.rz||0);scene.add(g);
  if(o.style==='polaroid'){const card=new THREE.Mesh(new THREE.BoxGeometry(w+.07,h+.17,.01),new THREE.MeshStandardMaterial({color:0xf2ede2,roughness:.9}));card.position.set(0,-.045,-.004);g.add(card);
    const pin=new THREE.Mesh(new THREE.SphereGeometry(.022,8,6),new THREE.MeshStandardMaterial({color:0xc8202e,roughness:.4}));pin.position.set(0,h/2+.02,.012);g.add(pin);g.userData.pin=pin}
  else{const fr=new THREE.Mesh(new THREE.BoxGeometry(w+.12,h+.12,.05),picFrameM);fr.position.z=-.026;g.add(fr)}
  const img=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:lazyTex(fotoURL(o.name)),color:0xdddddd,toneMapped:false}));img.position.z=.003;g.add(img);
  const id='pic'+(picN++);regAct(id,o.label||'ver la foto',[img],()=>showImg(fotoURL(o.name),o.cap));
  return g}
/* puerta «Próximamente» en el pasillo: tapiada con tablones */
if(SOON_DOOR){const D=SOON_DOOR,x0=D.s*CW/2;
  const back=new THREE.Mesh(new THREE.PlaneGeometry(DOOR_W,DOOR_H),new THREE.MeshBasicMaterial({color:0x020101}));back.rotation.y=-D.s*Math.PI/2;back.position.set(x0+D.s*.3,FY+DOOR_H/2,D.dzc);scene.add(back);
  const pw=[.86,.84,.86];let z=D.dz0+.02;pw.forEach((w,i)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.03,DOOR_H-.08,w),plyM);b.position.set(x0+D.s*.06,FY+(DOOR_H-.08)/2+.02,z+w/2);b.rotation.x=(i-1)*.006;scene.add(b);z+=w+.02});
  for(const [y,a] of[[.7,.28],[2.25,-.26]]){const b=new THREE.Mesh(new THREE.BoxGeometry(.04,.12,DOOR_W+.1),new THREE.MeshStandardMaterial({map:plyT,roughness:.9,color:0x8a6a4a}));b.position.set(x0-D.s*.02,FY+y,D.dzc);b.rotation.x=a;scene.add(b)}
  for(const a of[.85,-.85]){const t=new THREE.Mesh(new THREE.PlaneGeometry(3.2,.13),tapeM);t.position.set(x0-D.s*.05-(a>0?0:D.s*.006),FY+1.5,D.dzc);t.rotation.set(0,-D.s*Math.PI/2,a);scene.add(t)}
  const sg=neonSign('PRÓXIMAMENTE',2.4,.4,'#ffb43a','rgba(255,150,40,.55)');sg.rotation.y=-D.s*Math.PI/2;sg.position.set(x0-D.s*.03,FY+3.58,D.dzc);scene.add(sg);
  const hitP=new THREE.Mesh(new THREE.BoxGeometry(.1,DOOR_H,DOOR_W),new THREE.MeshBasicMaterial({visible:false}));hitP.position.set(x0,FY+DOOR_H/2,D.dzc);scene.add(hitP);
  regAct('soon-room','sala nueva: próximamente',[hitP],()=>{toast('🚧 Próximamente: una nueva sala del Universo Optix');if(AU.on)[0,180,360].forEach(d=>setTimeout(()=>noiseHit(160,'lowpass',.18,.4),d))})}
