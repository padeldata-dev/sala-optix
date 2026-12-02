/* Three.js: renderizador, escena, cámara, calidad gráfica automática y texturas de materiales. */
/* ---------- Three.js ---------- */
const canvas=$('c');const T0=performance.now();
THREE.DefaultLoadingManager.onProgress=(u,l,t)=>{const b=$('lbarI'),pc=Math.round(100*l/Math.max(1,t));if(b)b.style.width=pc+'%';const n=$('lpct');if(n)n.textContent=pc+' %'};
{const M=['Encendiendo el proyector…','Rebobinando las cintas…','Colocando las butacas…','Barriendo las palomitas…','Probando el neón…','Despertando al esqueleto del sótano…'];let i=0;const iv=setInterval(()=>{const m=$('lmsg');if(!m||m.textContent==='Adelante'){clearInterval(iv);return}i=(i+1)%M.length;m.style.opacity=0;setTimeout(()=>{if(m.textContent!=='Adelante'){m.textContent=M[i];m.style.opacity=1}},250)},1500)}
const lowTier=matchMedia('(pointer:coarse)').matches&&((navigator.hardwareConcurrency||4)<=6||(navigator.deviceMemory||4)<=4);
/* calidad gráfica: se elige sola según la tarjeta gráfica y baja sobre la marcha si el equipo no llega */
const QK='sala-calidad';let qPref='auto';try{qPref=localStorage.getItem(QK)||'auto'}catch(e){}
{const m=location.search.match(/[?&]calidad=(auto|alta|media|baja)\b/);if(m)qPref=m[1]}
if(!/^(auto|alta|media|baja)$/.test(qPref))qPref='auto';
let gpuName='';
function gpuTier(){try{const c=document.createElement('canvas'),g=c.getContext('webgl');if(!g)return 'baja';
  const e=g.getExtension('WEBGL_debug_renderer_info');gpuName=String((e&&g.getParameter(e.UNMASKED_RENDERER_WEBGL))||g.getParameter(g.RENDERER)||'');
  const x=g.getExtension('WEBGL_lose_context');if(x)x.loseContext();const r=gpuName;
  if(/swiftshader|llvmpipe|softpipe|software|microsoft basic/i.test(r))return 'baja';
  if(/intel/i.test(r)){                                   /* gráficas integradas de Intel */
    if(/\barc\b|iris.*xe/i.test(r))return 'alta';          /* modernas: como un equipo normal */
    if(/uhd|iris/i.test(r))return 'media';                  /* portátiles de oficina recientes */
    return 'baja'}                                          /* Intel HD antiguas (2011-2016) */
  return (navigator.hardwareConcurrency||8)<=2?'media':'alta'}catch(e){return 'media'}}
function gpuLabel(){if(/swiftshader|llvmpipe|softpipe|software|microsoft basic/i.test(gpuName))return 'ninguna (el navegador dibuja sin aceleración)';let r=gpuName.replace(/^ANGLE \(/,'').replace(/\)$/,'');const p=r.split(', ');if(p.length>1)r=p[1];return r.replace(/\s*(Direct3D|vs_|\(0x).*$/,'').replace(/\(R\)|\(TM\)/g,'').trim().slice(0,60)}
/* en móvil y tableta, como mucho calidad media (menos píxeles y efectos): los teléfonos potentes también se calientan y van a tirones con la alta */
const qAutoTier=(t=>(lowTier||matchMedia('(pointer:coarse)').matches)&&t==='alta'?'media':t)(gpuTier());
let Q=qPref==='auto'?qAutoTier:qPref;
let renderer;
try{renderer=new THREE.WebGLRenderer({canvas,antialias:Q!=='baja',powerPreference:'high-performance'})}
catch(e){$('lmsg').textContent='Este navegador no puede mostrar la sala en 3D. Prueba con Chrome, Safari o Firefox actualizados.';return}
let prBase=1,prScale=1;function calcPR(){prBase=Math.min(devicePixelRatio||1,lowTier?1.3:Q==='alta'?1.75:Q==='media'?1.25:1)}calcPR();
renderer.setPixelRatio(prBase);
renderer.outputEncoding=THREE.sRGBEncoding;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.15;

const scene=new THREE.Scene();
scene.background=new THREE.Color(0x050203);
scene.fog=new THREE.FogExp2(0x050203,0.016);
const camera=new THREE.PerspectiveCamera(55,1,0.05,100);

const W=17,FRONT=-12,BACK=9,H=8.5;
const SW=12.4,SH=5.33,SY=4.4,SZ=FRONT+0.25;
const ROWS=9,PER=8,RISE=0.32,RD=1.15;
const rowZ=r=>-5+r*RD;

function canvasTex(size,draw,rep){const c=document.createElement('canvas');c.width=c.height=size;draw(c.getContext('2d'),size);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1])}return t}
/* texturas pintadas «de zona»: no se dibujan al arrancar, sino la primera vez que se entra en su zona (oficinas, plató…).
   zoneTex(zona,…) se usa igual que canvasTex; zoneRun(zona) las pinta todas. Los rótulos de neón creados con NEON_ZONA puesta también esperan. */
const ZLAZY={},ZDONE={};let NEON_ZONA=null;
function zoneLater(z,f){if(ZDONE[z])f();else(ZLAZY[z]||(ZLAZY[z]=[])).push(f)}
function zoneRun(z){if(ZDONE[z])return;ZDONE[z]=true;for(const f of(ZLAZY[z]||[]).splice(0)){try{f()}catch(e){console.error(z,e)}}}
function zoneTex(z,size,draw,rep){const c=document.createElement('canvas');c.width=c.height=size;const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;
  if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1])}zoneLater(z,()=>{draw(c.getContext('2d'),size);t.needsUpdate=true});return t}
function noiseFill(x,s,base,amp){const img=x.createImageData(s,s);for(let i=0;i<s*s;i++){const n=(Math.random()-.5)*amp;img.data[i*4]=base[0]+n;img.data[i*4+1]=base[1]+n;img.data[i*4+2]=base[2]+n;img.data[i*4+3]=255}x.putImageData(img,0,0)}

/* texturas de materiales (generadas aparte, en media/tex) */
const TL=new THREE.TextureLoader(),MAXANI=renderer.capabilities.getMaxAnisotropy();
/* en móvil las texturas de más de 512 px se reducen al cargarlas: un cuarto de memoria de gráfica y en pantalla de teléfono no se nota */
const TEX_CAP=touch?512:0;
function capTex(t){const i=t.image;if(!TEX_CAP||!i||!i.width)return;const m=Math.max(i.width,i.height);if(m<=TEX_CAP)return;const k=TEX_CAP/m,c=document.createElement('canvas');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);
  c.getContext('2d').drawImage(i,0,0,c.width,c.height);t.image=c;t.needsUpdate=true}
function ltex(name,rep,color){const t=TL.load('media/tex/'+name+'.webp',capTex);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rep)t.repeat.set(rep[0],rep[1]);if(color!==false)t.encoding=THREE.sRGBEncoding;t.anisotropy=Math.min(8,MAXANI);return t}
const velvetTex=ltex('velvet',[2,2]),velvetN=ltex('velvet_n',[2,2],false);
const wallTex=ltex('wall'),wallN=ltex('wall_n',null,false);
const carpetN=ltex('carpet_n',null,false);
const carpetTex=canvasTex(256,(x,s)=>{
  noiseFill(x,s,[44,12,18],18);
  x.strokeStyle='rgba(120,30,40,.35)';x.lineWidth=2;
  for(let i=-s;i<s*2;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i+s,s);x.stroke();x.beginPath();x.moveTo(i+s,0);x.lineTo(i,s);x.stroke()}
  x.fillStyle='rgba(190,120,60,.25)';
  for(let i=0;i<s;i+=32)for(let j=0;j<s;j+=32){x.beginPath();x.arc(i+16,j,2,0,7);x.fill()}
},[6,10]);
const glowTex=canvasTex(64,(x,s)=>{const g=x.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.3,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,s,s)});

const carpetMat=new THREE.MeshStandardMaterial({map:carpetTex,normalMap:carpetN,normalScale:new THREE.Vector2(.35,.35),roughness:1});
const wallMat=new THREE.MeshStandardMaterial({color:0x2a1215,map:wallTex,normalMap:wallN,normalScale:new THREE.Vector2(.7,.7),roughness:.9});
const panelMat=new THREE.MeshStandardMaterial({color:0x3a1218,map:velvetTex,normalMap:velvetN,normalScale:new THREE.Vector2(.6,.6),roughness:.92});
const velvetMat=new THREE.MeshStandardMaterial({color:0x8a121d,map:velvetTex,normalMap:velvetN,normalScale:new THREE.Vector2(.25,.25),roughness:.88});
const darkMat=new THREE.MeshStandardMaterial({color:0x160b0c,roughness:.5,metalness:.35});
const blackMat=new THREE.MeshStandardMaterial({color:0x050304,roughness:.9});
