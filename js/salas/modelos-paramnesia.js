/* Salas temáticas: modelos 3D de cada sala, fotos en las paredes, Triángulo Azul, sala Paramnesia. (El hueco libre del pasillo lo ocupa el tren de la bruja: js/tren-bruja/tren.js.) */
/* ---- modelos 3D (Poly Haven, CC0) en las salas temáticas ---- */
const MDL=n=>'media/models/'+n+'.glb';
function RM(theme,file,u,v,o={}){const r=ROOMS.find(q=>q.theme===theme);if(!r)return;const s=r.s;
  const m=model(MDL(file),Object.assign({},o,{x:s*(CW/2+u),y:FY+(o.y||0),z:r.z0+v,ry:s>0?(o.ry||0):-(o.ry||0)+(o.flip?Math.PI:0),near:o.near||13}));
  if(o.block)r.blocks.push([u-o.block[0]/2,u+o.block[0]/2,v-o.block[1]/2,v+o.block[1]/2]);return m}
const Rf=t=>ROOMS.find(q=>q.theme===t);
/* Salas temáticas: más atrezo (modelos CC0 de Poly Haven) para que ninguna sala se vea vacía. u = metros desde la puerta, v = a lo largo de la sala. */
/* las salas son oscuras: este atrezo lleva un poco de luz propia (k) para que se lea sin añadir luces reales */
function RMx(theme,file,u,v,o,k){return RM(theme,file,u,v,Object.assign({},o,{onload:g=>{g.traverse(n=>{if(!n.isMesh)return;const M=n.material;M.emissive=new THREE.Color(1,1,1);M.emissiveMap=M.map||null;if(!M.map)M.emissive.copy(M.color);M.emissiveIntensity=k});if(o.onload)o.onload(g)}}))}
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
