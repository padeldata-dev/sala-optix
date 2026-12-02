/* Salas temáticas: acciones (regAct) e interiores procedurales de cada sala (búnker, capilla, piscina, calle, crimen, feria). */
/* ---------- objetos interactivos de las salas temáticas ---------- */
const RACT={};
function regAct(id,label,objs,fn){ACTION_LABEL[id]=label;RACT[id]=fn;objs.forEach(o=>{o.userData.action=id;lobbyTargets.push(o)})}
const nowT=()=>clock.elapsedTime;
function sweepTone(f0,f1,dur,g,type){if(!AU.on||!AU.ctx)return;const c=AU.ctx,t=aNow(),o=c.createOscillator(),e=c.createGain();o.type=type||'sine';
  o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);e.gain.setValueAtTime(g,t);e.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(e).connect(AU.master);o.start(t);o.stop(t+dur+.05)}
const later=(ms,fn)=>setTimeout(fn,ms);
/* ---------- Interiores de las salas temáticas ---------- */
/* La luz va pintada en las texturas (sin luces nuevas) para que siga fluido en el móvil */
function rTex(w,h,draw,rx,ry,img){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');draw(x,w,h);
  if(img){const im=new Image();im.onload=()=>{const [tx,ty]=img.tile||[1,1];for(let i=0;i<tx;i++)for(let j=0;j<ty;j++)x.drawImage(im,i*w/tx,j*h/ty,w/tx,h/ty);if(img.over)img.over(x,w,h);t.needsUpdate=true};im.src='media/tex/'+img.src+'.webp'}
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx||1,ry||1);t.anisotropy=4;return t}
/* grano de las texturas: un azulejo de ruido precalculado (antes eran miles de puntos sueltos por textura: la mitad del arranque) */
const NOISE_TILE=(()=>{const N=128,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),im=x.createImageData(N,N),d=im.data;
  for(let by=0;by<N;by+=2)for(let bx=0;bx<N;bx+=2){if(Math.random()>.22)continue;const v=Math.random()*255|0,al=Math.random()*255|0;
    for(let k=0;k<4;k++){const i=((by+(k>>1))*N+bx+(k&1))*4;d[i]=d[i+1]=d[i+2]=v;d[i+3]=al}}
  x.putImageData(im,0,0);return c})();
function noise(x,w,h,a,n){const dens=Math.min(1.6,(n||w*h/18)/(w*h/18));x.save();x.globalAlpha=Math.min(1,a*dens);
  x.translate(Math.random()*128|0,Math.random()*128|0);x.fillStyle=x.createPattern(NOISE_TILE,'repeat');x.fillRect(-128,-128,w+256,h+256);x.restore()}
function shadeV(x,w,h,top,bot){const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,`rgba(0,0,0,${top})`);g.addColorStop(.35,'rgba(0,0,0,0)');g.addColorStop(.8,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${bot})`);x.fillStyle=g;x.fillRect(0,0,w,h)}
function poolOfLight(x,cx,cy,r,col){const g=x.createRadialGradient(cx,cy,2,cx,cy,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,x.canvas.width,x.canvas.height)}
/* aspecto de cada sala (paredes, suelo, techo): viene de su ficha */
const THEME=Object.fromEntries(FICHAS.map(f=>[f.tema,f.aspecto]));
const roomFX=[];let fxRoom=null;const addFX=fn=>roomFX.push({r:fxRoom,fn});
const roomWood=woodMat.clone();roomWood.color.set(0xe6d2c4);
/* sombra de contacto suave (redonda o alargada) */
const blobTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(.5,'rgba(0,0,0,.45)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128);const t=new THREE.CanvasTexture(c);return t})();
const blobMat=new THREE.MeshBasicMaterial({map:blobTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
/* oscurecido en el encuentro suelo-pared */
const edgeTex=(()=>{const c=document.createElement('canvas');c.width=4;c.height=64;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,0,64);g.addColorStop(0,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,4,64);return new THREE.CanvasTexture(c)})();
const edgeMat=new THREE.MeshBasicMaterial({map:edgeTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
/* cáusticas de agua: patrón repetible calculado una vez */
/* se calcula unos segundos después de arrancar (antes costaba ~130 ms en el arranque del móvil) */
const causticTex=(()=>{const N=192,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,N,N);const tx=new THREE.CanvasTexture(c);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;
  setTimeout(()=>{const im=x.createImageData(N,N),TAU=6.28318,t=11.3;
  for(let py=0;py<N;py++)for(let px=0;px<N;px++){const ux=(px/N)*TAU-250,uy=(py/N)*TAU-250;let ix=ux,iy=uy,cc=1;const inten=.005;
    for(let n=0;n<5;n++){const tt=t*(1-3.5/(n+1));const nx=ux+Math.cos(tt-ix)+Math.sin(tt+iy),ny=uy+Math.sin(tt-iy)+Math.cos(tt+ix);ix=nx;iy=ny;
      cc+=1/Math.hypot(ux/(Math.sin(ix+tt)/inten),uy/(Math.cos(iy+tt)/inten))}
    cc/=5;cc=1.17-Math.pow(cc,1.4);const v=Math.min(255,Math.pow(Math.abs(cc),8)*255)|0,o=(py*N+px)*4;im.data[o]=v;im.data[o+1]=v;im.data[o+2]=v;im.data[o+3]=255}
  x.putImageData(im,0,0);tx.needsUpdate=true},2500);return tx})();
function dustMotes(n,box,col,size,place){const pos=new Float32Array(n*3),base=new Float32Array(n*3),ph=new Float32Array(n);
  for(let i=0;i<n;i++){const [X,Y,Z]=place(box[0]+Math.random()*(box[1]-box[0]),box[2]+Math.random()*(box[3]-box[2]),box[4]+Math.random()*(box[5]-box[4]));base[i*3]=X;base[i*3+1]=Y;base[i*3+2]=Z;ph[i]=Math.random()*20}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const m=new THREE.PointsMaterial({map:glowTex,size,color:col,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false});
  const pts=new THREE.Points(g,m);pts.frustumCulled=false;scene.add(pts);
  addFX(t=>{for(let i=0;i<n;i++){const q=ph[i];pos[i*3]=base[i*3]+Math.sin(t*.11+q)*.15;pos[i*3+1]=base[i*3+1]+Math.sin(t*.07+q*1.3)*.2;pos[i*3+2]=base[i*3+2]+Math.cos(t*.09+q)*.15}g.attributes.position.needsUpdate=true;m.opacity=.45+.25*Math.sin(t*.5)});
  return pts}
function buildRoom(r){
  fxRoom=r;
  const T=THEME[r.theme],s=r.s,cx=s*(CW/2+ROOM_D/2),cz=(r.z0+r.z1)/2;
  const big=!lowTier&&Q!=='baja';
  const wallMatR=new THREE.MeshBasicMaterial({map:rTex(T.wimg&&big?1024:512,T.wimg&&big?512:256,T.wall,2,1,T.wimg)});wallMatR.color.setScalar(T.wallTint);
  const floorMatR=new THREE.MeshBasicMaterial({map:rTex(big?1024:512,big?1024:512,T.floor,1,1,T.fimg)});floorMatR.color.setScalar(T.floorTint);
  const f=plane(ROOM_D,ROOM_LEN,floorMatR);f.rotation.x=-Math.PI/2;f.position.set(cx,FY+.001,cz);scene.add(f);
  const c=plane(ROOM_D,ROOM_LEN,new THREE.MeshBasicMaterial({color:T.ceil}));c.rotation.x=Math.PI/2;c.position.set(cx,FY+CH,cz);scene.add(c);
  /* paredes con el dibujo a escala real según su anchura (y alto, en el dintel) */
  const wp=(w,h,y0)=>{const m=plane(w,h,wallMatR),uv=m.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/ROOM_LEN,(y0||0)/CH+uv.getY(i)*h/CH);return m};
  const ow=wp(ROOM_LEN,CH);ow.rotation.y=-s*Math.PI/2;ow.position.set(s*(CW/2+ROOM_D),FY+CH/2,cz);scene.add(ow);
  const e0=wp(ROOM_D-.05,CH);e0.position.set(cx+s*.025,FY+CH/2,r.z0);scene.add(e0);
  const e1=wp(ROOM_D-.05,CH);e1.rotation.y=Math.PI;e1.position.set(cx+s*.025,FY+CH/2,r.z1);scene.add(e1);
  /* pilares en las esquinas: tapan la junta entre paredes (evita rendijas que parpadean) */
  for(const zc of[r.z0+.04,r.z1-.04])for(const uc of[.04,ROOM_D-.04]){const cp=new THREE.Mesh(new THREE.BoxGeometry(.09,CH,.09),wallMatR);cp.position.set(s*(CW/2+uc),FY+CH/2,zc);scene.add(cp)}
  /* cara interior de la pared del pasillo, con la puerta */
  [[r.z0,r.dz0],[r.dz1,r.z1]].forEach(([a,b])=>{const m=wp(b-a,CH);m.rotation.y=s*Math.PI/2;m.position.set(s*CW/2,FY+CH/2,(a+b)/2);scene.add(m)});
  const lt=wp(DOOR_W,CH-DOOR_H,DOOR_H);lt.rotation.y=s*Math.PI/2;lt.position.set(s*CW/2,FY+DOOR_H+(CH-DOOR_H)/2,r.dzc);scene.add(lt);
  /* rótulo de neón sobre la puerta, en el pasillo, y título dentro */
  const sign=neonSign(r.saga.toUpperCase(),2.4,.4,r.neon,r.glow);sign.rotation.y=-s*Math.PI/2;sign.position.set(s*(CW/2-.03),FY+3.58,r.dzc);scene.add(sign);
  if((FICHA_DE[r.theme]||{}).tituloDentro!==false){const t2=neonSign(r.saga.toUpperCase(),3.6,.6,r.neon,r.glow);t2.rotation.y=-s*Math.PI/2;t2.position.set(s*(CW/2+ROOM_D-.04),FY+3.55,r.dzc);scene.add(t2);
    if((FICHA_DE[r.theme]||{}).fondoTitulo){const bk=plane(3.9,.85,new THREE.MeshBasicMaterial({color:0x0b0610}));bk.rotation.y=-s*Math.PI/2;bk.position.set(s*(CW/2+ROOM_D-.02),FY+3.55,r.dzc);scene.add(bk)}}
  r.blocks=[];
  const W2=(u,v)=>[s*(CW/2+u),r.z0+v];
  const W2y=(u,y,v)=>[s*(CW/2+u),FY+y,r.z0+v];
  const add=(mesh,u,y,v,ry)=>{const [X,Z]=W2(u,v);mesh.position.set(X,FY+y,Z);if(ry!==undefined)mesh.rotation.y=ry;scene.add(mesh);return mesh};
  const std=(col,rough,metal)=>new THREE.MeshStandardMaterial({color:col,roughness:rough??.7,metalness:metal??0});
  const basic=(col,k)=>{const m=new THREE.MeshBasicMaterial({color:col,toneMapped:false});if(k)m.color.multiplyScalar(k);return m};
  const hit=(u,y,v,w,h,dd)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,dd),new THREE.MeshBasicMaterial({visible:false}));add(m,u,y,v);return m};
  const glowSpr=(col,sc,op,u,y,v)=>{const g=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:col,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:op}));g.scale.set(sc,sc,1);add(g,u,y,v);return g};
  const block=(u0,u1,v0,v1)=>r.blocks.push([u0,u1,v0,v1]);
  const shadow=(u,v,lu,lv,op)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(lu,lv),op===undefined?blobMat:blobMat.clone());if(op!==undefined)m.material.opacity=op;m.rotation.x=-Math.PI/2;add(m,u,.006,v)};
  /* oscurecido en los cuatro rodapiés */
  {const E=(len,u,v,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(len,.55),edgeMat);m.rotation.set(-Math.PI/2,0,0);const g=new THREE.Group();g.add(m);m.position.z=.275;add(g,u,.005,v,ry)};
    E(ROOM_LEN,ROOM_D,3.75,s>0?-Math.PI/2:Math.PI/2);E(ROOM_LEN,0,3.75,s>0?Math.PI/2:-Math.PI/2);E(ROOM_D,3,0,0);E(ROOM_D,3,ROOM_LEN,Math.PI)}

  /* lo propio de cada sala (interior y «vida») está en su ficha: js/salas/fichas/<tema>.js */
  {const K={r,T,s,cx,cz,big,wallMatR,floorMatR,f,c,wp,ow,e0,e1,lt,sign,W2,W2y,add,std,basic,hit,glowSpr,block,shadow},FI=FICHA_DE[r.theme]||{};if(FI.interior)FI.interior(K);if(FI.vida)FI.vida(K)}
}
ROOMS.forEach(buildRoom);
