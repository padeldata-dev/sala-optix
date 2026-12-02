/* Carga de imágenes y modelos 3D (model(), RM(), glbMerge, glbParts…): todo se descarga al acercarse. */
/* ---------- Carga de imágenes ---------- */
const texLoader=new THREE.TextureLoader();let texPending=0;
/* fotos decorativas: se cargan después de la pantalla de carga, una tras otra, para no frenar la entrada */
const LAZY=[];let lazyOn=false;
function lazyTex(url,onload){const t=new THREE.Texture();t.encoding=THREE.sRGBEncoding;const job=[t,url,onload];if(lazyOn)loadLazy(job);else LAZY.push(job);return t}
function loadLazy([t,u,cb]){return new Promise(res=>texLoader.load(u,tx=>{t.image=tx.image;capTex(t);t.needsUpdate=true;if(cb)cb(t);res()},undefined,()=>res()))}
async function runLazy(){lazyOn=true;while(LAZY.length){await loadLazy(LAZY.shift());await new Promise(r=>setTimeout(r,40))}}
const FOTO_DIM={'ta-agente':[666,1000],'ta-apuntando':[1000,666],'ta-camara':[1000,563],'ta-mesa':[1000,563],'ta-neon':[1000,563],'ta-nucleo':[1000,563],'ta-pelirroja':[1000,563],'ta-pitonisa':[1000,666],'ta-pixel':[667,1000],'ta-policia-bn':[1000,1000],'ta-policia':[750,1000],'ta-reportero':[1000,563],'ta-triangulo':[1000,563],'ta-vidente':[1000,563],
  'ma-flamenca':[1000,563],'ma-mesa':[1000,666],'pa-principal':[1200,675],'pa-maletin':[1000,667],'pa-manos':[1000,667],'pa-abriendo':[1000,667],
  'mk-barra':[750,1000],'mk-boina':[562,1000],'mk-encapuchado':[750,1000],'mk-entrada':[795,795],'mk-equipo':[1000,667],'mk-guion':[1000,667],'mk-ladera':[720,603],'mk-monitor':[750,1000],'mk-noche':[750,1000],'mk-objetivo':[750,1000],'mk-rastas':[750,1000],'mk-rifle':[667,1000],'mk-sacerdote':[750,1000],'mk-soldados':[751,1000],'mk-tecnico':[750,1000]};
const fotoURL=n=>'media/fotos/'+n+'.webp';
function loopScreen(src){const v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.preload='none';v.setAttribute('playsinline','');
  const tex=new THREE.VideoTexture(v);tex.encoding=THREE.sRGBEncoding;tex.minFilter=THREE.LinearFilter;let on=false;
  return{v,tex,set(want){if(want===on)return;on=want;if(want){if(!v.src)v.src=src;v.play().catch(()=>{})}else v.pause()}}}
/* modelos 3D (glTF, CC0): se descargan solo al acercarse a su zona */
let mdlTick=0;const MODELS=[];const gltfL=THREE.GLTFLoader?new THREE.GLTFLoader():null;if(gltfL&&window.MeshoptDecoder)gltfL.setMeshoptDecoder(MeshoptDecoder);const mdlCache={};
function model(url,o){const m={url,o,state:0};MODELS.push(m);return m}
/* los modelos exportados sin normales se ven planos o negros: se calculan al cargar (caras planas) */
function glbFixN(root){root.traverse(o=>{if(o.isMesh&&o.geometry&&!o.geometry.attributes.normal){const n=o.geometry.index?o.geometry.toNonIndexed():o.geometry;n.computeVertexNormals();o.geometry=n}})}
/* junta las piezas fijas de un modelo por material (de 40 llamadas de dibujo a 5 o 6); «keep» deja sueltas las que se animan */
/* atributo a decimales (los GLB comprimidos guardan enteros «normalizados»: three r128 no los convierte al transformarlos) */
function f32Attr(a){if(!a)return null;if(a.array instanceof Float32Array&&!a.isInterleavedBufferAttribute)return a;
  const n=a.normalized?({Int8Array:127,Uint8Array:255,Int16Array:32767,Uint16Array:65535}[a.array.constructor.name]||1):1,it=a.itemSize,f=new Float32Array(a.count*it),get=[a.getX,a.getY,a.getZ,a.getW];
  for(let j=0;j<a.count;j++)for(let c=0;c<it;c++){const v=get[c].call(a,j);f[j*it+c]=n>1?Math.max(-1,v/n):v}return new THREE.BufferAttribute(f,it)}
/* junta las mallas de un modelo por material (una llamada de dibujo por material). Conserva las UV si todas las tienen */
function glbMerge(root,action,keep){root.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(root.matrixWorld).invert(),by=new Map(),dead=[];
  root.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh||!o.visible||(keep&&keep(o)))return;/* primero a decimales (también si vienen entrelazados), luego sin índices */
    const g0=new THREE.BufferGeometry();for(const k of['position','normal','uv']){const a=o.geometry.attributes[k],at=f32Attr(a);if(at)g0.setAttribute(k,at===a?at.clone():at)}if(o.geometry.index)g0.setIndex(o.geometry.index);
    const g=g0.index?g0.toNonIndexed():g0;if(!g.attributes.normal)g.computeVertexNormals();
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld));const k=o.material.name?o.material.name+'|'+o.material.type:o.material.uuid;if(!by.has(k))by.set(k,{mat:o.material,gs:[]});by.get(k).gs.push(g);dead.push(o)});
  dead.forEach(o=>{o.parent.remove(o);const i=lobbyTargets.indexOf(o);if(i>=0)lobbyTargets.splice(i,1)});
  by.forEach(({mat,gs})=>{let n=0;gs.forEach(g=>n+=g.attributes.position.count);const uv=gs.every(g=>g.attributes.uv),P=new Float32Array(n*3),N=new Float32Array(n*3),U=uv?new Float32Array(n*2):null;let q=0;
    gs.forEach(g=>{P.set(g.attributes.position.array,q*3);N.set(g.attributes.normal.array,q*3);if(U)U.set(g.attributes.uv.array,q*2);q+=g.attributes.position.count});
    const m=new THREE.BufferGeometry();m.setAttribute('position',new THREE.BufferAttribute(P,3));m.setAttribute('normal',new THREE.BufferAttribute(N,3));if(U)m.setAttribute('uv',new THREE.BufferAttribute(U,2));
    const me=new THREE.Mesh(m,mat);root.add(me);if(action){me.userData.action=action;lobbyTargets.push(me)}})}
/* piezas de un GLB con su transformación aplicada (Z-arriba → Y-arriba si hace falta), para construir cosas a medida (butacas instanciadas, telón) */
function glbParts(url,zup,cb){setTimeout(()=>{if(!gltfL)return;gltfL.load(url,gl=>{const sc=gl.scene;sc.updateMatrixWorld(true);const out=[];
  sc.traverse(o=>{if(!o.isMesh)return;let g=o.geometry.clone();g.applyMatrix4(o.matrixWorld);if(zup)g.rotateX(-Math.PI/2);if(g.index)g=g.toNonIndexed();if(!g.attributes.normal)g.computeVertexNormals();out.push({name:o.name,g,mat:o.material})});cb(out)},undefined,e=>console.warn('modelo',url,e))},0)}
function loadModel(m){m.state=1;const src=mdlCache[m.url]||(mdlCache[m.url]=new Promise(res=>gltfL.load(m.url,g=>res(g.scene),undefined,()=>res(null))));
  src.then(sc=>{if(!sc)return;const o=m.o,obj=sc.clone(true);if(o.rx)obj.rotation.x=o.rx;
    const b=new THREE.Box3().setFromObject(obj),sz=b.getSize(new THREE.Vector3()),k=o.h/sz.y;obj.scale.setScalar(k);
    const b2=new THREE.Box3().setFromObject(obj),c=b2.getCenter(new THREE.Vector3());obj.position.set(-(o.cx??c.x),-b2.min.y,-(o.cz??c.z));
    obj.traverse(n=>{if(n.isMesh){n.material=n.material.clone();if(n.material.map)n.material.map.anisotropy=4;if(o.tint)n.material.color.multiplyScalar(o.tint);if(o.bake)BMATS.push(Object.assign(n.material,{userData:{base:n.material.color.clone()}}))}});
    const g=new THREE.Group();g.add(obj);g.position.set(o.x,o.y,o.z);g.rotation.y=o.ry||0;if(o.tilt)obj.rotation.x=-o.tilt;(o.parent||scene).add(g);m.g=g;if(o.hide)o.hide.forEach(h=>h.visible=false);if(o.onload)o.onload(g);if(o.merge)glbMerge(g,null)/* decorado fijo: una malla por material */}).catch(e=>console.error('modelo',m.url,e))}
function updateModels(){if(!gltfL)return;const c=camera.position;for(const m of MODELS){if(m.state)continue;const o=m.o;const p=o.parent?o.parent.localToWorld(new THREE.Vector3(o.x,o.y,o.z)):new THREE.Vector3(o.x,o.y,o.z);if(c.distanceTo(p)<(o.near||16)&&(!o.when||o.when()))loadModel(m)}}
function showImg(url,cap){SFX.photo();$('cbig').className='cbig';if(document.exitPointerLock&&document.pointerLockElement)document.exitPointerLock();$('cbigImg').src=url;$('cbig').hidden=false;if(cap)toast(cap)}
function loadTex(url){texPending++;const t=texLoader.load(url,tx=>{capTex(tx);texPending--},undefined,()=>{texPending--});t.encoding=THREE.sRGBEncoding;t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());return t}

/* junta en una sola malla, por material, las piezas fijas marcadas con userData.fusion=1 dentro de «root» (aunque estén en subgrupos girados).
   Menos llamadas de dibujo. Lo que se anima, se oculta o se puede pulsar no se marca. */
function fuseTagged(root,nombre){root.updateMatrixWorld(true);
  /* lo que cuelga de una pieza marcada (un brillo, una pantalla) se queda donde estaba */
  const tag=[];root.traverse(o=>{if(o.isMesh&&o.userData.fusion)tag.push(o)});tag.forEach(o=>o.children.slice().forEach(c=>o.parent.attach(c)));root.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(root.matrixWorld).invert(),m4=new THREE.Matrix4(),groups=new Map();
  root.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&o.userData.fusion&&!Array.isArray(o.material)){const k=o.material.uuid;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(o)}});
  let antes=0,despues=0;
  groups.forEach(list=>{antes+=list.length;despues++;if(list.length<2)return;let n=0;
    const geos=list.map(o=>{const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(m4.multiplyMatrices(inv,o.matrixWorld));n+=g.attributes.position.count;return g});
    const hasN=geos.every(g=>g.attributes.normal),hasU=geos.every(g=>g.attributes.uv);
    const P=new Float32Array(n*3),N=hasN?new Float32Array(n*3):null,U=hasU?new Float32Array(n*2):null;let k=0;
    geos.forEach(g=>{P.set(g.attributes.position.array,k*3);if(N)N.set(g.attributes.normal.array,k*3);if(U)U.set(g.attributes.uv.array,k*2);k+=g.attributes.position.count});
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));if(N)G.setAttribute('normal',new THREE.BufferAttribute(N,3));if(U)G.setAttribute('uv',new THREE.BufferAttribute(U,2));G.computeBoundingSphere();
    const m=new THREE.Mesh(G,list[0].material);m.renderOrder=list[0].renderOrder;root.add(m);list.forEach(o=>o.parent.remove(o))});
  if(/[?&]debug\b/.test(location.search))console.log((nombre||'fusión')+': '+antes+' piezas fijas → '+despues)}
