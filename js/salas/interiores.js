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
const THEME={
  para:{wall:(x,w,h)=>{x.fillStyle='#0b0a0d';x.fillRect(0,0,w,h);for(let i=0;i<w;i+=16){x.fillStyle=`rgba(255,255,255,${i%32?.012:.03})`;x.fillRect(i,0,1,h)}
      for(let i=0;i<900;i++){x.fillStyle=`rgba(${Math.random()<.33?'255,40,60':Math.random()<.5?'40,255,90':'60,90,255'},.05)`;x.fillRect(Math.random()*w,Math.random()*h,2,2)}shadeV(x,w,h,.5,.3)},
    floor:(x,w,h)=>{x.fillStyle='#0a0a0c';x.fillRect(0,0,w,h);noise(x,w,h,.08)},ceil:0x030304,wallTint:.85,floorTint:.6},
  pool:{wall:(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a0f3d');g.addColorStop(1,'#4a1b5c');x.fillStyle=g;x.fillRect(0,0,w,h);
      x.strokeStyle='rgba(120,220,255,.10)';x.lineWidth=3;for(let i=0;i<7;i++){x.beginPath();for(let X=0;X<=w;X+=8)x.lineTo(X,h*.25+i*22+Math.sin(X*.03+i)*6);x.stroke()}
      x.fillStyle='rgba(255,80,220,.55)';x.fillRect(0,h*.68,w,5);noise(x,w,h,.05);shadeV(x,w,h,.45,.35)},
    floor:(x,w,h)=>{x.fillStyle='#bfe6ee';x.fillRect(0,0,w,h);x.strokeStyle='#8fc6d2';x.lineWidth=2;for(let i=0;i<=w;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke();x.beginPath();x.moveTo(0,i);x.lineTo(w,i);x.stroke()}
      noise(x,w,h,.06);poolOfLight(x,w/2,h/2,w*.5,'rgba(255,255,255,0)');const g=x.createRadialGradient(w/2,h/2,w*.1,w/2,h/2,w*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(20,0,40,.55)');x.fillStyle=g;x.fillRect(0,0,w,h)},
    ceil:0x12051c,wallTint:.9,floorTint:.55,
    fimg:{src:'floor_pooltile',tile:[2,2],over:(x,w,h)=>{const g=x.createRadialGradient(w/2,h/2,w*.1,w/2,h/2,w*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(20,0,40,.55)');x.fillStyle=g;x.fillRect(0,0,w,h)}}},
  bunker:{wall:(x,w,h)=>{x.fillStyle='#5b5e55';x.fillRect(0,0,w,h);x.fillStyle='#3d4a35';x.fillRect(0,h*.62,w,h*.38);x.fillStyle='#2b3326';x.fillRect(0,h*.62,w,4);
      x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=2;for(let y=0;y<h;y+=32){x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke();for(let X=(y/32%2)*32;X<w;X+=64){x.beginPath();x.moveTo(X,y);x.lineTo(X,y+32);x.stroke()}}
      for(let i=0;i<14;i++){x.fillStyle=`rgba(40,30,20,${Math.random()*.25})`;x.beginPath();x.ellipse(Math.random()*w,Math.random()*h,10+Math.random()*30,20+Math.random()*50,0,0,7);x.fill()}
      noise(x,w,h,.12);shadeV(x,w,h,.55,.4)},
    floor:(x,w,h)=>{x.fillStyle='#4a4b47';x.fillRect(0,0,w,h);noise(x,w,h,.18,9000);x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1.5;for(let i=0;i<6;i++){x.beginPath();let X=Math.random()*w,Y=Math.random()*h;x.moveTo(X,Y);for(let k=0;k<6;k++){X+=(Math.random()-.5)*60;Y+=(Math.random()-.5)*60;x.lineTo(X,Y)}x.stroke()}
      poolOfLight(x,w/2,h/2,w*.45,'rgba(255,220,160,.18)')},
    ceil:0x16170f,wallTint:.62,floorTint:.6,
    wimg:{src:'room_concrete',over:(x,w,h)=>shadeV(x,w,h,.55,.4)},
    fimg:{src:'floor_concrete',tile:[2,2],over:(x,w,h)=>poolOfLight(x,w/2,h/2,w*.45,'rgba(255,220,160,.18)')}},
  chapel:{wall:(x,w,h)=>{x.fillStyle='#3b322c';x.fillRect(0,0,w,h);for(let y=0;y<h;y+=28)for(let X=((y/28)%2)*24;X<w+48;X+=48){const v=40+Math.random()*25;x.fillStyle=`rgb(${v+14},${v+6},${v})`;x.fillRect(X+2,y+2,44,24)}
      noise(x,w,h,.1);shadeV(x,w,h,.6,.45)},
    floor:(x,w,h)=>{x.fillStyle='#2a2522';x.fillRect(0,0,w,h);x.save();x.translate(w/2,h/2);x.rotate(Math.PI/4);for(let i=-w;i<w;i+=40)for(let j=-h;j<h;j+=40){x.fillStyle=((i+j)/40)%2?'#3a332e':'#25201c';x.fillRect(i,j,40,40)}x.restore();
      noise(x,w,h,.1);poolOfLight(x,w*.5,h*.92,w*.5,'rgba(255,170,80,.28)')},
    ceil:0x0e0a08,wallTint:.72,floorTint:.62,
    wimg:{src:'room_stone',over:(x,w,h)=>shadeV(x,w,h,.6,.45)},
    fimg:{src:'floor_stone',tile:[2,2],over:(x,w,h)=>poolOfLight(x,w*.5,h*.92,w*.5,'rgba(255,170,80,.28)')}},
  street:{wall:(x,w,h)=>{x.fillStyle='#2a1612';x.fillRect(0,0,w,h);for(let y=0;y<h;y+=16)for(let X=((y/16)%2)*18;X<w+36;X+=36){const v=60+Math.random()*30;x.fillStyle=`rgb(${v+30},${v*.45},${v*.35})`;x.fillRect(X+1,y+1,34,14)}
      noise(x,w,h,.12);shadeV(x,w,h,.7,.35);poolOfLight(x,w*.18,h*.15,w*.25,'rgba(255,200,120,.12)');poolOfLight(x,w*.82,h*.15,w*.25,'rgba(255,200,120,.12)')},
    floor:(x,w,h)=>{x.fillStyle='#1d1d20';x.fillRect(0,0,w,h);noise(x,w,h,.22,12000);x.fillStyle='#3a3a3e';x.fillRect(w*.83,0,w*.17,h);x.fillStyle='#55555a';x.fillRect(w*.83,0,4,h);
      poolOfLight(x,w*.88,h*.16,w*.32,'rgba(255,200,120,.32)');poolOfLight(x,w*.88,h*.84,w*.32,'rgba(255,200,120,.32)')},
    ceil:0x050508,wallTint:.72,floorTint:.75,
    wimg:{src:'room_brick',tile:[2,2],over:(x,w,h)=>{shadeV(x,w,h,.7,.35);poolOfLight(x,w*.18,h*.15,w*.25,'rgba(255,200,120,.12)');poolOfLight(x,w*.82,h*.15,w*.25,'rgba(255,200,120,.12)')}},
    fimg:{src:'floor_asphalt',tile:[2,2],over:(x,w,h)=>{x.fillStyle='#3a3a3e';x.fillRect(w*.83,0,w*.17,h);x.fillStyle='#55555a';x.fillRect(w*.83,0,4,h);poolOfLight(x,w*.88,h*.16,w*.32,'rgba(255,200,120,.32)');poolOfLight(x,w*.88,h*.84,w*.32,'rgba(255,200,120,.32)')}}},
  crime:{wall:(x,w,h)=>{x.fillStyle='#141c33';x.fillRect(0,0,w,h);for(let X=0;X<w;X+=24){x.fillStyle='rgba(120,150,220,.05)';x.fillRect(X,0,10,h)}
      noise(x,w,h,.06);shadeV(x,w,h,.55,.45);poolOfLight(x,w*.5,h*.4,w*.45,'rgba(80,140,255,.10)')},
    floor:(x,w,h)=>{x.fillStyle='#2b1d14';x.fillRect(0,0,w,h);for(let X=0;X<w;X+=42){x.fillStyle=`rgba(0,0,0,${.15+Math.random()*.2})`;x.fillRect(X,0,2,h);for(let y=Math.random()*80;y<h;y+=120+Math.random()*80)x.fillRect(X,y,42,2)}
      noise(x,w,h,.1);poolOfLight(x,w*.5,h*.5,w*.45,'rgba(140,170,255,.12)')},
    ceil:0x060810,wallTint:.8,floorTint:.6,
    fimg:{src:'floor_wood',tile:[3,3],over:(x,w,h)=>poolOfLight(x,w*.5,h*.5,w*.45,'rgba(140,170,255,.12)')}},
  feria:{wall:(x,w,h)=>{for(let X=0;X<w;X+=32){x.fillStyle=(X/32)%2?'#f3efe6':'#c8202e';x.fillRect(X,0,32,h)}
      x.fillStyle='#1f7a3a';x.fillRect(0,0,w,h*.12);x.fillStyle='#f3efe6';for(let X=0;X<w;X+=32){x.beginPath();x.arc(X+16,h*.12,16,0,Math.PI);x.fill()}
      noise(x,w,h,.05);shadeV(x,w,h,.4,.45)},
    floor:(x,w,h)=>{x.fillStyle='#c98a3f';x.fillRect(0,0,w,h);noise(x,w,h,.25,14000);poolOfLight(x,w/2,h/2,w*.55,'rgba(255,230,170,.25)')},
    ceil:0x1a0d06,wallTint:.62,floorTint:.62,
    fimg:{src:'floor_albero',tile:[2,2],over:(x,w,h)=>poolOfLight(x,w/2,h/2,w*.55,'rgba(255,230,170,.25)')}},
};
const roomFX=[];let fxRoom=null;const addFX=fn=>roomFX.push({r:fxRoom,fn});
const roomWood=woodMat.clone();roomWood.color.set(0xe6d2c4);
/* sombra de contacto suave (redonda o alargada) */
const blobTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(.5,'rgba(0,0,0,.45)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128);const t=new THREE.CanvasTexture(c);return t})();
const blobMat=new THREE.MeshBasicMaterial({map:blobTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
/* oscurecido en el encuentro suelo-pared */
const edgeTex=(()=>{const c=document.createElement('canvas');c.width=4;c.height=64;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,0,64);g.addColorStop(0,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,4,64);return new THREE.CanvasTexture(c)})();
const edgeMat=new THREE.MeshBasicMaterial({map:edgeTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
/* cáusticas de agua: patrón repetible calculado una vez */
const causticTex=(()=>{const N=192,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),im=x.createImageData(N,N),TAU=6.28318,t=11.3;
  for(let py=0;py<N;py++)for(let px=0;px<N;px++){const ux=(px/N)*TAU-250,uy=(py/N)*TAU-250;let ix=ux,iy=uy,cc=1;const inten=.005;
    for(let n=0;n<5;n++){const tt=t*(1-3.5/(n+1));const nx=ux+Math.cos(tt-ix)+Math.sin(tt+iy),ny=uy+Math.sin(tt-iy)+Math.cos(tt+ix);ix=nx;iy=ny;
      cc+=1/Math.hypot(ux/(Math.sin(ix+tt)/inten),uy/(Math.cos(iy+tt)/inten))}
    cc/=5;cc=1.17-Math.pow(cc,1.4);const v=Math.min(255,Math.pow(Math.abs(cc),8)*255)|0,o=(py*N+px)*4;im.data[o]=v;im.data[o+1]=v;im.data[o+2]=v;im.data[o+3]=255}
  x.putImageData(im,0,0);const tx=new THREE.CanvasTexture(c);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;return tx})();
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
  if(r.theme!=='bunker'){const t2=neonSign(r.saga.toUpperCase(),3.6,.6,r.neon,r.glow);t2.rotation.y=-s*Math.PI/2;t2.position.set(s*(CW/2+ROOM_D-.04),FY+3.55,r.dzc);scene.add(t2);
    if(r.theme==='feria'||r.theme==='pool'){const bk=plane(3.9,.85,new THREE.MeshBasicMaterial({color:0x0b0610}));bk.rotation.y=-s*Math.PI/2;bk.position.set(s*(CW/2+ROOM_D-.02),FY+3.55,r.dzc);scene.add(bk)}}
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

  if(r.theme==='pool'){
    /* piscina con agua animada */
    const waterTex=rTex(256,256,(x,w,h)=>{x.fillStyle='#0d8fb3';x.fillRect(0,0,w,h);x.strokeStyle='rgba(190,250,255,.55)';x.lineWidth=2;
      for(let i=0;i<40;i++){x.beginPath();let X=Math.random()*w,Y=Math.random()*h;x.moveTo(X,Y);for(let k=0;k<4;k++){X+=(Math.random()-.5)*40;Y+=(Math.random()-.5)*40;x.quadraticCurveTo(X+10,Y-10,X,Y)}x.stroke()}},2,2);
    const water=new THREE.Mesh(new THREE.PlaneGeometry(3,3.5),basic(0xffffff,.95));water.material.map=waterTex;water.rotation.x=-Math.PI/2;add(water,3.1,.03,3.75);
    const water2=new THREE.Mesh(new THREE.PlaneGeometry(3,3.5),new THREE.MeshBasicMaterial({map:waterTex,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));water2.rotation.x=-Math.PI/2;add(water2,3.1,.04,3.75);
    const cop=basic(0xf2f2ee,.85);
    [[3.1,2.0-.1,3.4,.2],[3.1,5.5+.1,3.4,.2]].forEach(([u,v,lu,lv])=>{const b=new THREE.Mesh(new THREE.BoxGeometry(s*0+lu,.08,lv),cop);add(b,u,.04,v)});
    [[1.6-.1],[4.6+.1]].forEach(([u])=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.2,.08,3.7),cop);add(b,u,.04,3.75)});
    const pGlow=new THREE.Mesh(new THREE.PlaneGeometry(4.4,4.9),new THREE.MeshBasicMaterial({map:glowTex,color:0x2fd6ff,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));pGlow.rotation.x=-Math.PI/2;add(pGlow,3.1,.05,3.75);
    block(1.35,4.85,1.75,5.75);
    const cA=causticTex.clone();cA.needsUpdate=true;cA.repeat.set(1.6,1.9);const cB=causticTex.clone();cB.needsUpdate=true;cB.repeat.set(2.3,2.6);
    const cMat=(tx,op)=>new THREE.MeshBasicMaterial({map:tx,color:0x9ff4ff,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false});
    const ca=new THREE.Mesh(new THREE.PlaneGeometry(3,3.5),cMat(cA,.55));ca.rotation.x=-Math.PI/2;add(ca,3.1,.045,3.75);
    const cb=new THREE.Mesh(new THREE.PlaneGeometry(3,3.5),cMat(cB,.35));cb.rotation.x=-Math.PI/2;add(cb,3.1,.05,3.75);
    /* reflejo de las cáusticas en la pared del fondo */
    const cw=new THREE.Mesh(new THREE.PlaneGeometry(4.6,1.6),new THREE.MeshBasicMaterial({map:causticTex.clone(),color:0x5fd8ff,transparent:true,opacity:.0,blending:THREE.AdditiveBlending,depthWrite:false}));
    cw.material.map.needsUpdate=true;cw.material.map.repeat.set(2.5,.9);add(cw,ROOM_D-.03,.95,3.75,-s*Math.PI/2);
    addFX(t=>{waterTex.offset.set(t*.02,t*.013);cA.offset.set(t*.035,t*.021);cB.offset.set(-t*.027,t*.031);cw.material.map.offset.set(t*.03,0);cw.material.opacity=.16+.04*Math.sin(t*.8)});
    /* tumbonas */
    const lounger=(v)=>{const g=new THREE.Group();const m=std(0xf4f4f0,.6);const seat=new THREE.Mesh(new THREE.BoxGeometry(.7,.08,1.6),m);seat.position.y=.32;g.add(seat);
      const back=new THREE.Mesh(new THREE.BoxGeometry(.7,.08,.7),m);back.position.set(0,.55,-.95);back.rotation.x=.9;g.add(back);
      const tow=new THREE.Mesh(new THREE.BoxGeometry(.6,.03,1.2),std(0xff5fb8,.8));tow.position.set(0,.37,.1);g.add(tow);
      for(const a of[-.3,.3])for(const b of[-.7,.7]){const l=new THREE.Mesh(new THREE.BoxGeometry(.04,.3,.04),std(0xcccccc,.4,.6));l.position.set(a,.15,b);g.add(l)}
      add(g,5.2,0,v,0);shadow(5.2,v-.1,1.0,2.1);block(4.75,5.65,v-1.05,v+.85)};
    block(4.75,5.65,.55,2.45);block(4.75,5.65,5.25,7.15);
    /* guirnaldas de bombillas de colores */
    const cols=[[2.2,.5,1.8],[.4,1.9,2.4],[2.4,2,.5],[.6,2.2,.8]];const pts=[];
    for(const v of[1.6,3.75,5.9])for(let k=0;k<=9;k++){const t=k/9;pts.push([.3+t*5.4,3.75-Math.sin(t*Math.PI)*.45,v])}
    const bl=new THREE.InstancedMesh(new THREE.SphereGeometry(.05,8,6),new THREE.MeshBasicMaterial({toneMapped:false}),pts.length);
    pts.forEach(([u,y,v],i)=>{const [X,Z]=W2(u,v);d.position.set(X,FY+y,Z);d.rotation.set(0,0,0);d.updateMatrix();bl.setMatrixAt(i,d.matrix);const c=cols[i%4];bl.setColorAt(i,new THREE.Color(c[0],c[1],c[2]))});
    scene.add(bl);
    for(const v of[1.6,3.75,5.9]){const pp=[];for(let k=0;k<=12;k++){const t=k/12,[X,Z]=W2(.3+t*5.4,v);pp.push(new THREE.Vector3(X,FY+3.75-Math.sin(t*Math.PI)*.45+.03,Z))}
      scene.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pp),16,.006,4,false),basic(0x111111)))}
    const tmpC=new THREE.Color();addFX(t=>{for(let i=0;i<pts.length;i++){const c=cols[i%4],k=.55+.45*Math.sin(t*(r.party>t?11:2)+i*1.7);bl.setColorAt(i,tmpC.setRGB(c[0]*k,c[1]*k,c[2]*k))}bl.instanceColor.needsUpdate=true});
    regAct('pool-party','modo fiesta en las guirnaldas',[hit(3.0,3.6,3.75,5.6,.6,4.8)],()=>{r.party=nowT()+8;toast('🎉 ¡Fiesta en la piscina!');
      [523,659,784,659,880,784,659,523,587,698,880,698,988,880,784,659].forEach((f,i)=>later(i*230,()=>beep(f,.16,.05)))});
  }

  if(r.theme==='bunker'){
    /* estrella roja de neón */
    const sc=document.createElement('canvas');sc.width=sc.height=512;const sx2=sc.getContext('2d');
    const star=(x)=>{x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?95:230;x.lineTo(256+Math.cos(a)*rr,262+Math.sin(a)*rr)}x.closePath()};
    for(const [b,lw,col] of[[50,22,'rgba(255,40,30,.5)'],[20,12,'#ff3a2a'],[0,5,'#ffe2dc']]){sx2.shadowColor='#ff2a1a';sx2.shadowBlur=b;sx2.lineWidth=lw;sx2.strokeStyle=col;sx2.lineJoin='round';star(sx2);sx2.stroke()}
    const stT=new THREE.CanvasTexture(sc);stT.encoding=THREE.sRGBEncoding;
    const st=new THREE.Mesh(new THREE.PlaneGeometry(1.25,1.25),new THREE.MeshBasicMaterial({map:stT,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));st.material.color.setScalar(1.8);
    add(st,ROOM_D-.04,3.45,3.75,-s*Math.PI/2);
    const stG=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.6),new THREE.MeshBasicMaterial({map:glowTex,color:0xff2a1a,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));add(stG,ROOM_D-.06,3.45,3.75,-s*Math.PI/2);
    /* sacos terreros junto a la entrada */
    const sandM=std(0x3e3b28,1);const sandG=new THREE.SphereGeometry(.5,12,8);
    const sandbags=(v0)=>{for(let row=0;row<3;row++)for(let k=0;k<3-row%2;k++){const m=new THREE.Mesh(sandG,sandM);m.scale.set(.55,.3,.9);add(m,.72+(k*.52)+(row%2)*.26,.14+row*.25,v0+(Math.random()-.5)*.06,0).rotation.y=(Math.random()-.5)*.25}};
    shadow(1.25,1.3,2.0,.9);shadow(1.25,6.2,2.0,.9);block(.4,2.1,.9,1.75);block(.4,2.1,5.8,6.65);
    /* cajas de munición */
    const crateT=rTex(128,128,(x,w,h)=>{x.fillStyle='#6b4a26';x.fillRect(0,0,w,h);x.strokeStyle='#3e2a14';x.lineWidth=6;x.strokeRect(3,3,w-6,h-6);x.beginPath();x.moveTo(0,0);x.lineTo(w,h);x.stroke();noise(x,w,h,.2);
      x.fillStyle='rgba(20,20,10,.75)';x.font='bold 18px monospace';x.textAlign='center';x.fillText('ANATOLLI',w/2,h/2+6)});
    const crM=new THREE.MeshStandardMaterial({map:crateT,roughness:.9});
    [].forEach(([u,y,v,sz])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(sz,sz,sz),crM);add(m,u,y,v,(Math.random()-.5)*.3);if(y<.5)shadow(u,v,sz*1.6,sz*1.6)});
    block(3.95,5.9,.45,1.6);block(4.75,5.9,5.95,7.05);
    /* tuberías y lámpara enjaulada */
    const pipeM=std(0x3a3d36,.5,.6);for(const u of[.9,1.25]){const pp=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,ROOM_LEN,10),pipeM);pp.rotation.x=Math.PI/2;add(pp,u,CH-.25,3.75)}
    const bulbM=basic(0xffd9a0,2.2);const bulb=new THREE.Mesh(new THREE.SphereGeometry(.1,12,10),bulbM);add(bulb,3,3.2,3.75);
    const cage=new THREE.Mesh(new THREE.SphereGeometry(.16,8,6),new THREE.MeshBasicMaterial({color:0x222222,wireframe:true}));add(cage,3,3.2,3.75);
    const cord=new THREE.Mesh(new THREE.CylinderGeometry(.01,.01,.8,4),basic(0x111111));add(cord,3,3.7,3.75);
    const bg=glowSpr(0xffc47a,2.4,.4,3,3.2,3.75);
    dustMotes(70,[1.2,4.8,.6,3.0,1.6,5.9],0xffd8a8,.035,W2y);
    const lp=new THREE.Mesh(new THREE.PlaneGeometry(3.4,3.4),new THREE.MeshBasicMaterial({map:glowTex,color:0xffc47a,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false}));lp.rotation.x=-Math.PI/2;add(lp,3,.008,3.75);
    let swingA=0,swingV=0,lastB=0;const PIV=CH-.08,LEN=PIV-3.2;
    addFX(t=>{const fl=(Math.sin(t*23)>.97||Math.sin(t*7.3)>.995)?.25:1;bulbM.color.setRGB(2.2*fl,1.7*fl,1.1*fl);bg.material.opacity=.4*fl;lp.material.opacity=.22*fl;
      const B=RA.R.bunker;if(B&&B.lastBoom&&B.lastBoom!==lastB){lastB=B.lastBoom;swingV+=.9}
      swingV+=(-swingA*9-swingV*.6)*.016+Math.sin(t*.7)*.0004;swingA+=swingV*.016;
      const ox=Math.sin(swingA)*LEN,oy=PIV-Math.cos(swingA)*LEN;
      for(const m of[bulb,cage,bg]){const [X,Y,Z]=W2y(3+ox,oy,3.75);m.position.set(X,Y,Z)}
      {const [X,Y,Z]=W2y(3+ox*.5,PIV-(PIV-oy)*.5+.1,3.75);cord.position.set(X,Y,Z);cord.rotation.z=-s*swingA}
      lp.position.x=W2(3+ox*1.6,0)[0]});
    regAct('bunker-bulb','empujar la lámpara',[hit(3,3.2,3.75,.7,.8,.7)],()=>{swingV+=(Math.random()<.5?-1:1)*1.5;noiseHit(1900,'bandpass',.18,.22);noiseHit(400,'lowpass',.2,.15)});
    const radio=new THREE.Group();{const body=new THREE.Mesh(new THREE.BoxGeometry(.42,.26,.2),std(0x2f3a26,.7,.2));radio.add(body);
      const dial=new THREE.Mesh(new THREE.PlaneGeometry(.16,.08),basic(0xffb050,1.6));dial.position.set(0,.03,.101);radio.add(dial);
      for(const k of[-.13,.13]){const kn=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.03,10),std(0x111111,.5));kn.rotation.x=Math.PI/2;kn.position.set(k,-.06,.11);radio.add(kn)}
      const ant=new THREE.Mesh(new THREE.CylinderGeometry(.005,.005,.5,4),std(0x888888,.3,.8));ant.position.set(.15,.35,0);ant.rotation.z=-.35;radio.add(ant);
      radio.userData.dial=dial}
    add(radio,5.3,1.05,1.0,-s*Math.PI/2);r.radioG=radio;
    const radioMsgs=['«…Aquí Anatolli. Repito: la operación sigue en marcha…»','«…Cambio. Los víveres se acaban. Cambio y corto…»','«…Si alguien escucha esto, no abráis la puerta del sótano…»'];let rmI=0;
    regAct('bunker-radio','encender la radio',[radio.children[0]],()=>{r.radio=nowT()+4;noiseHit(2500,'bandpass',1.6,.09);
      const m='... --- ...';let tt=300;for(const ch of m){if(ch!==' ')later(tt,()=>beep(760,ch==='.'?.08:.24,.05));tt+=ch==='.'?140:ch==='-'?300:240}
      later(400,()=>toast('📻 '+radioMsgs[rmI++%radioMsgs.length]))});
    addFX(t=>{radio.userData.dial.material.color.setRGB(r.radio>t?2.4:.5,r.radio>t?1.6:.3,r.radio>t?.6:.15)});
  }

  if(r.theme==='chapel'){
    /* altar: presbiterio de piedra, mesa de mármol con frontal de terciopelo, retablo dorado y cruz */
    const wood=roomWood;const marble=std(0xd9d0c0,.45,.05),goldA=std(0xc89a3c,.3,.9),stoneD=std(0x4a443c,.8);
    const step=new THREE.Mesh(new THREE.BoxGeometry(2.7,.07,1.25),stoneD);add(step,3.0,.035,ROOM_LEN-.62);
    const body=new THREE.Mesh(new THREE.BoxGeometry(1.7,.86,.66),marble);add(body,3.0,.5,6.98);
    const mensa=new THREE.Mesh(new THREE.BoxGeometry(1.86,.05,.78),marble);add(mensa,3.0,.955,6.95);
    for(const du of[-.8,.8]){const pil=new THREE.Mesh(new THREE.BoxGeometry(.12,.86,.12),marble);add(pil,3.0+du,.5,6.64);const cap=new THREE.Mesh(new THREE.BoxGeometry(.15,.04,.15),goldA);add(cap,3.0+du,.91,6.64);add(cap.clone(),3.0+du,.09,6.64)}
    /* frontal: terciopelo granate con galón y cruz dorados */
    const antT=rTex(256,160,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5a0c14');g.addColorStop(1,'#33060b');x.fillStyle=g;x.fillRect(0,0,w,h);
      for(let i=0;i<w;i+=8){x.fillStyle='rgba(0,0,0,'+(.06+.06*Math.sin(i*.7))+')';x.fillRect(i,0,4,h)}
      x.strokeStyle='#d6a640';x.lineWidth=7;x.strokeRect(9,9,w-18,h-18);x.lineWidth=2;x.strokeRect(20,20,w-40,h-40);
      x.fillStyle='#e0b04c';x.fillRect(w/2-6,38,12,88);x.fillRect(w/2-28,60,56,12);
      x.strokeStyle='rgba(224,176,76,.55)';x.lineWidth=2;for(let k=0;k<12;k++){const a=k/12*Math.PI*2;x.beginPath();x.moveTo(w/2+Math.cos(a)*34,66+Math.sin(a)*34);x.lineTo(w/2+Math.cos(a)*48,66+Math.sin(a)*48);x.stroke()}
      x.fillStyle='#d6a640';for(let i=24;i<w-20;i+=16){x.beginPath();x.arc(i,h-9,4,0,7);x.fill()}});
    const ant=new THREE.Mesh(new THREE.PlaneGeometry(1.42,.72),new THREE.MeshStandardMaterial({map:antT,roughness:.85}));add(ant,3.0,.5,6.98-.335,Math.PI);
    /* mantel blanco con puntilla que cae por delante */
    const cloth=new THREE.Mesh(new THREE.BoxGeometry(1.9,.02,.8),std(0xf1ece2,.9));add(cloth,3.0,.99,6.95);
    const laceT=rTex(256,32,(x,w,h)=>{x.fillStyle='#f1ece2';x.fillRect(0,0,w,h*.55);for(let i=0;i<w;i+=16){x.beginPath();x.arc(i+8,h*.55,8,0,Math.PI);x.fill();x.clearRect(i+6,h*.55,4,4)}});
    const lace=new THREE.Mesh(new THREE.PlaneGeometry(1.9,.17),new THREE.MeshStandardMaterial({map:laceT,transparent:true,alphaTest:.4,roughness:.9,side:THREE.DoubleSide}));add(lace,3.0,.905,6.95-.402,Math.PI);
    /* retablo: arco de madera oscura con marco dorado, nicho iluminado y cruz */
    const retT=rTex(256,320,(x,w,h)=>{x.clearRect(0,0,w,h);const arch=(p)=>{x.beginPath();x.moveTo(p,h);x.lineTo(p,w/2);x.arc(w/2,w/2,w/2-p,Math.PI,0);x.lineTo(w-p,h);x.closePath()};
      arch(0);x.fillStyle='#2a160c';x.fill();arch(10);x.fillStyle='#c8963a';x.fill();arch(18);x.fillStyle='#3a1f10';x.fill();
      arch(40);const g=x.createRadialGradient(w/2,h*.42,10,w/2,h*.45,w*.6);g.addColorStop(0,'#7a4a1c');g.addColorStop(1,'#24120a');x.fillStyle=g;x.fill();
      x.strokeStyle='#c8963a';x.lineWidth=3;arch(46);x.stroke();
      for(const px of[24,w-24]){x.fillStyle='#c8963a';x.fillRect(px-4,w/2,8,h-w/2)}});
    const ret=new THREE.Mesh(new THREE.PlaneGeometry(2.3,2.9),new THREE.MeshStandardMaterial({map:retT,transparent:true,alphaTest:.5,roughness:.6,metalness:.2}));add(ret,3.0,2.48,ROOM_LEN-.07,Math.PI);
    const crossM=std(0xd0a045,.35,.6);crossM.emissive.setHex(0x8a6420);const cv=new THREE.Mesh(new THREE.BoxGeometry(.1,1.2,.07),crossM);add(cv,3.0,2.55,ROOM_LEN-.14);const ch=new THREE.Mesh(new THREE.BoxGeometry(.6,.1,.07),crossM);add(ch,3.0,2.8,ROOM_LEN-.14);
    const crG=new THREE.Mesh(new THREE.PlaneGeometry(2.0,2.4),new THREE.MeshBasicMaterial({map:glowTex,color:0xffb060,transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false}));add(crG,3.0,2.55,ROOM_LEN-.17,Math.PI);
    shadow(3.0,6.95,2.3,1.2);block(1.9,4.1,6.3,7.5);
    const flames=[],cores=[];const candleM=std(0xf3ead6,.9);
    const candle=(u,y,v,hh)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,hh,8),candleM);add(m,u,y+hh/2,v);const fl=glowSpr(0xffb04a,.22,.9,u,y+hh+.05,v);const core=new THREE.Mesh(new THREE.SphereGeometry(.018,6,6),basic(0xffe0a0,2.5));add(core,u,y+hh+.03,v);flames.push(fl);cores.push(core);return[m,fl,core]};
    /* velas del altar en candeleros de latón, de menor a mayor hacia los extremos */
    [[2.2,.3],[2.4,.22],[3.6,.22],[3.8,.3]].forEach(([u,hh])=>{const b=new THREE.Mesh(new THREE.CylinderGeometry(.035,.06,.1,10),goldA);add(b,u,1.05,7.18);candle(u,1.1,7.18,hh)});
    for(const u of[1.6,4.4]){const st=new THREE.Mesh(new THREE.CylinderGeometry(.04,.08,1.3,10),std(0xb08a4a,.35,.85));add(st,u,.65,6.95);candle(u,1.3,6.95,.25)}
    for(let i=0;i<9;i++)candle(.7+Math.random()*1.0,0,5.6+Math.random()*1.4,.08+Math.random()*.2);
    for(let i=0;i<7;i++)candle(5.0+Math.random()*.7,0,5.8+Math.random()*1.2,.08+Math.random()*.2);
    addFX(t=>{flames.forEach((f,i)=>{const k=.75+.25*Math.sin(t*9+i*2.1)*Math.sin(t*5.3+i);f.material.opacity=.85*k*(r.out?0:1);f.scale.setScalar(.2+.05*k)})});
    /* bancos */
    const pew=(v)=>{const g=new THREE.Group();const seat=new THREE.Mesh(new THREE.BoxGeometry(3.2,.07,.45),wood);seat.position.y=.45;g.add(seat);
      const back=new THREE.Mesh(new THREE.BoxGeometry(3.2,.6,.06),wood);back.position.set(0,.8,-.22);g.add(back);
      for(const a of[-1.55,1.55]){const sd=new THREE.Mesh(new THREE.BoxGeometry(.08,.9,.5),wood);sd.position.set(a,.45,0);g.add(sd)}
      shadow(3.0,v-.05,3.0,.9);block(1.6,4.4,v-.35,v+.3)};
    pew(3.1);pew(4.6);
    /* vidriera en la pared opuesta al altar */
    const vt=rTex(256,384,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);x.save();x.beginPath();x.moveTo(20,h);x.lineTo(20,120);x.quadraticCurveTo(w/2,-40,w-20,120);x.lineTo(w-20,h);x.closePath();x.clip();
      const cols=['#c0202a','#1e4fbf','#e0a21e','#2a8a3a','#7a2ab0'];for(let i=0;i<60;i++){x.fillStyle=cols[i%5];x.beginPath();const X=Math.random()*w,Y=Math.random()*h;x.moveTo(X,Y);x.lineTo(X+30+Math.random()*30,Y+Math.random()*40);x.lineTo(X+Math.random()*30,Y+40+Math.random()*30);x.fill()}
      x.restore();x.strokeStyle='#111';x.lineWidth=6;x.beginPath();x.moveTo(20,h);x.lineTo(20,120);x.quadraticCurveTo(w/2,-40,w-20,120);x.lineTo(w-20,h);x.stroke();x.beginPath();x.moveTo(w/2,30);x.lineTo(w/2,h);x.moveTo(20,200);x.lineTo(w-20,200);x.stroke()});
    const vw=new THREE.Mesh(new THREE.PlaneGeometry(1.4,2.1),new THREE.MeshBasicMaterial({map:vt,transparent:true,toneMapped:false}));vw.material.color.setScalar(1.25);add(vw,3.0,2.45,.06,0);
    const vg=new THREE.Mesh(new THREE.PlaneGeometry(3,3.4),new THREE.MeshBasicMaterial({map:glowTex,color:0x8a6aff,transparent:true,opacity:.18,blending:THREE.AdditiveBlending,depthWrite:false}));add(vg,3.0,2.4,.08,0);
    regAct('chapel-candles','apagar las velas',[hit(3.0,1.15,6.9,1.9,.5,.9),hit(1.2,.15,6.3,1.4,.4,1.6),hit(5.35,.15,6.4,1.0,.4,1.4)],()=>{r.out=!r.out;cores.forEach(c=>c.visible=!r.out);
      ACTION_LABEL['chapel-candles']=r.out?'encender las velas':'apagar las velas';crG.material.opacity=r.out?.08:.3;
      if(r.out){noiseHit(700,'lowpass',.45,.22,200);toast('🕯️ Las velas se apagan… se oye algo en los bancos.')}else{noiseHit(3000,'highpass',.12,.12);toast('🕯️ Las velas vuelven a arder.')}});
    regAct('chapel-window','contemplar la vidriera',[vw],()=>{r.glory=nowT()+6;[[262,330,392],[294,370,440],[262,330,392]].forEach((ch,i)=>later(i*900,()=>ch.forEach(f=>beep(f,.85,.035))))});
    addFX(t=>{const g=r.glory>t?Math.min(1,(r.glory-t)/1.5):0;vg.material.opacity=.18+.3*g;vw.material.color.setScalar(1.25+.6*g)});
    {/* volumen de luz entre la ventana y el suelo */
      const A=[[2.35,1.45,.08],[3.65,1.45,.08],[3.65,3.45,.08],[2.35,3.45,.08]],B=[[2.1,0,2.6],[3.9,0,2.6],[3.9,0,4.9],[2.1,0,4.9]];
      const pos=[],col=[];const P3=([u,y,v])=>W2y(u,y,v);
      for(let i=0;i<4;i++){const a0=P3(A[i]),a1=P3(A[(i+1)%4]),b0=P3(B[i]),b1=P3(B[(i+1)%4]);
        pos.push(...a0,...a1,...b1,...a0,...b1,...b0);col.push(1,1,1, 1,1,1, 0,0,0, 1,1,1, 0,0,0, 0,0,0)}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
      const rayM=new THREE.MeshBasicMaterial({vertexColors:true,color:0xb9a2ff,transparent:true,opacity:.045,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
      scene.add(new THREE.Mesh(g,rayM));
      const fp=new THREE.Mesh(new THREE.PlaneGeometry(1.8,2.3),new THREE.MeshBasicMaterial({map:vt,transparent:true,opacity:.32,blending:THREE.AdditiveBlending,depthWrite:false}));
      fp.rotation.x=-Math.PI/2;fp.rotation.z=s>0?0:Math.PI;add(fp,3.0,.009,3.75);
      dustMotes(60,[2.2,3.8,.4,2.8,1.0,4.2],0xd8ccff,.03,W2y);
      addFX(t=>{rayM.opacity=.045+.015*Math.sin(t*.35);fp.material.opacity=.28+.06*Math.sin(t*.35)})}
  }

  if(r.theme==='street'){
    /* línea de carretera y alcantarilla */
    const yl=basic(0xe8c23a,.8);for(let v=.4;v<ROOM_LEN-.3;v+=1.0){const m=new THREE.Mesh(new THREE.PlaneGeometry(.12,.55),yl);m.rotation.x=-Math.PI/2;add(m,2.4,.006,v)}
    const mh=new THREE.Mesh(new THREE.CircleGeometry(.38,24),std(0x2a2a2c,.5,.7));mh.rotation.x=-Math.PI/2;add(mh,3.4,.007,3.0);
    const curb=new THREE.Mesh(new THREE.BoxGeometry(1.0,.14,ROOM_LEN),std(0x4a4a4e,.9));add(curb,ROOM_D-.5,.07,3.75);
    /* farolas con cono de luz */
    const lamps=[];const poleM=std(0x1a1a1c,.4,.7);const coneM=new THREE.MeshBasicMaterial({color:0xffd59a,transparent:true,opacity:.028,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.FrontSide});
    for(const v of[1.2,6.3]){
      const lampB=new THREE.Mesh(new THREE.CircleGeometry(.18,16),basic(0xffe2b0,2.4));lampB.rotation.x=Math.PI/2;add(lampB,4.45,3.29,v);
      const cone=new THREE.Mesh(new THREE.ConeGeometry(1.3,3.25,24,1,true),coneM);add(cone,4.45,1.65,v);
      const lg=glowSpr(0xffd090,1.4,.5,4.45,3.25,v);lamps.push({lampB,lg,v});shadow(5.3,v,.6,.6);block(5.1,5.5,v-.2,v+.2);
      dustMotes(35,[3.6,5.3,.3,3.1,v-.8,v+.8],0xffe0b0,.03,W2y)}
    /* niebla baja */
    const fog=[];for(let i=0;i<6;i++){const g=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.6),new THREE.MeshBasicMaterial({map:glowTex,color:0x9aa0b4,transparent:true,opacity:.05,blending:THREE.AdditiveBlending,depthWrite:false}));g.rotation.x=-Math.PI/2;add(g,1+Math.random()*4,.25+i*.04,1+Math.random()*5.5);fog.push([g,Math.random()*6])}
    addFX(t=>{fog.forEach(([g,ph])=>{g.material.opacity=.04+.025*Math.sin(t*.4+ph)})});
    regAct('street-lamp','dar un golpe a la farola',lamps.map(L=>hit(5.3,1.3,L.v,.5,2.6,.5)),()=>{r.lampOff=nowT()+2.6;noiseHit(1200,'bandpass',.12,.25);sweepTone(120,55,1.2,.06,'sawtooth')});
    addFX(t=>{const off=r.lampOff>t,fl=off?(Math.random()<.18?.9:.04):1;lamps.forEach(L=>{L.lampB.material.color.setRGB(2.4*fl,2.1*fl,1.6*fl);L.lg.material.opacity=.5*fl});coneM.opacity=.028*fl});
    const steamT2=rTex(64,64,(x,w,h)=>{const g=x.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,w,h)},1,1);
    const puffs=[];for(let i=0;i<8;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:steamT2,color:0xcfd6e0,transparent:true,depthWrite:false,opacity:0}));add(sp,3.4,.1,3.0);puffs.push(sp)}
    regAct('street-manhole','levantar la alcantarilla',[hit(3.4,.06,3.0,.85,.14,.85)],()=>{r.steam=nowT();noiseHit(320,'bandpass',.35,.32);later(160,()=>noiseHit(260,'bandpass',.25,.2));noiseHit(900,'highpass',1.8,.05)});
    addFX(t=>{const e=t-(r.steam||-99);mh.position.y=FY+.007+(e<.4?Math.sin(e/.4*Math.PI)*.08:0);if(r.mhM)r.mhM.position.y=mh.position.y-.012;
      puffs.forEach((p,i)=>{const k=e-i*.22;if(k<0||k>3.2){p.material.opacity=0;return}const [X,Y,Z]=W2y(3.4+Math.sin(i*2+k)*.15,.1+k*.8,3.0+Math.cos(i*3+k)*.12);p.position.set(X,Y,Z);const sc=.4+k*.5;p.scale.set(sc,sc,1);p.material.opacity=.32*Math.sin(Math.min(1,k/3.2)*Math.PI)})});
  }

  if(r.theme==='crime'){
    /* silueta de tiza */
    const ct=rTex(256,256,(x,w,h)=>{x.clearRect(0,0,w,h);x.strokeStyle='rgba(240,240,240,.92)';x.lineWidth=5;x.lineJoin='round';x.beginPath();
      const P=[[128,30],[150,38],[158,62],[150,84],[196,96],[226,74],[236,84],[204,118],[170,118],[168,160],[200,214],[186,226],[146,176],[128,180],[96,228],[80,216],[104,160],[96,120],[60,118],[24,86],[34,74],[66,98],[104,86],[96,62],[104,38]];
      P.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.stroke()});
    const chalk=new THREE.Mesh(new THREE.PlaneGeometry(1.7,1.7),new THREE.MeshBasicMaterial({map:ct,transparent:true,depthWrite:false}));chalk.rotation.x=-Math.PI/2;chalk.rotation.z=.4;add(chalk,3.0,.008,3.75);
    /* marcadores de pruebas */
    const mk=std(0xf2c21a,.6);const CLUES=['Prueba 1: una entrada de cine rota por la mitad.','Prueba 2: palomitas por el suelo… todavía calientes.','Prueba 3: un triángulo azul dibujado con tiza.','Prueba 4: una nota que dice «Sala 1, última fila».'];
    r.found=r.found||new Set();
    [[2.3,3.0],[3.7,3.2],[2.6,4.6],[3.6,4.4]].forEach(([u,v],i)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(.09,.16,3),mk);add(m,u,.08,v,i);
      regAct('crime-ev'+i,'examinar la prueba '+(i+1),[m,hit(u,.15,v,.35,.3,.35)],()=>{toast('🔎 '+CLUES[i]);noiseHit(2400,'bandpass',.08,.12);
        if(!r.found.has(i)){r.found.add(i);m.material=std(0x3ad06a,.5);if(r.found.size===4){later(1800,()=>{toast('🕵️ Caso cerrado: el culpable siempre se sienta en la última fila…');
          let first=false;try{first=!localStorage.getItem('optix-caso');localStorage.setItem('optix-caso','1')}catch(e){}if(first)later(2600,()=>{addDollars(1);toast('🕵️ +1 $ por resolver el caso')})})}}})});
    /* cinta policial */
    const tapeT=rTex(512,64,(x,w,h)=>{x.fillStyle='#f6cf1a';x.fillRect(0,0,w,h);x.fillStyle='#111';x.font='bold 30px sans-serif';x.textBaseline='middle';for(let X=6;X<w;X+=256)x.fillText('NO PASAR · ',X,h/2+2);x.fillRect(0,0,w,5);x.fillRect(0,h-5,w,5)},1,1);
    const tapeM=new THREE.MeshBasicMaterial({map:tapeT});tapeM.color.setScalar(.85);
    const corners=[[1.8,2.4],[4.2,2.4],[4.2,5.1],[1.8,5.1]];
    corners.forEach(([u,v])=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,1.0,8),basic(0x111111));add(p,u,.5,v)});
    for(let i=0;i<4;i++){const [u0,v0]=corners[i],[u1,v1]=corners[(i+1)%4];const len=Math.hypot(u1-u0,v1-v0);const t=new THREE.Mesh(new THREE.PlaneGeometry(len,.09),tapeM);
      t.material.map.repeat&&0;const [X0,Z0]=W2(u0,v0),[X1,Z1]=W2(u1,v1);t.position.set((X0+X1)/2,FY+.92,(Z0+Z1)/2);t.rotation.y=Math.atan2(-(Z1-Z0),X1-X0);scene.add(t);const tb=t.clone();tb.rotation.y+=Math.PI;scene.add(tb)}
    block(1.65,4.35,2.25,5.25);
    /* triángulo azul de neón */
    const tc=document.createElement('canvas');tc.width=tc.height=512;const tx=tc.getContext('2d');
    for(const [b,lw,col] of[[50,22,'rgba(40,120,255,.5)'],[20,12,'#3d8bff'],[0,5,'#e0ecff']]){tx.shadowColor='#2a7aff';tx.shadowBlur=b;tx.lineWidth=lw;tx.strokeStyle=col;tx.lineJoin='round';tx.beginPath();tx.moveTo(256,60);tx.lineTo(460,430);tx.lineTo(52,430);tx.closePath();tx.stroke()}
    const tT=new THREE.CanvasTexture(tc);tT.encoding=THREE.sRGBEncoding;
    const tri=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.6),new THREE.MeshBasicMaterial({map:tT,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));tri.material.color.setScalar(1.8);add(tri,3.0,2.3,.05,0);
    const tG=new THREE.Mesh(new THREE.PlaneGeometry(3.2,3.2),new THREE.MeshBasicMaterial({map:glowTex,color:0x2a7aff,transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false}));add(tG,3.0,2.3,.07,0);
    /* mesa con velas y tubos de neón azul */
    for(const k of[-.22,.22]){const tube=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.7,8),basic(0x3d8bff,2.2));tube.rotation.z=Math.PI/2;add(tube,5.1,.86,6.7+k,Math.PI/2)}
    const fl2=[];for(const k of[-.15,0,.15]){const c=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.18,8),std(0xf0e6d0,.9));add(c,5.1+k*2,.92,6.7);fl2.push(glowSpr(0xffb04a,.2,.9,5.1+k*2,1.05,6.7))}
    glowSpr(0x3d8bff,1.6,.35,5.1,.95,6.7);shadow(5.1,6.7,1.7,1.2);block(4.4,5.8,6.2,7.2);
    addFX(t=>fl2.forEach((f,i)=>{f.material.opacity=.7+.25*Math.sin(t*8+i*2)}));
  }

  if(r.theme==='feria'){
    /* farolillos */
    const cols=[[2,.25,.3],[.3,1.6,.5],[2,2,1.8],[2,1.5,.2]];const pts=[];
    for(const v of[1.2,2.7,4.2,5.7])for(let k=0;k<=8;k++){const t=k/8;pts.push([.4+t*5.2,3.55-Math.sin(t*Math.PI)*.35,v+((k%2)?.1:-.1)])}
    const fg=new THREE.SphereGeometry(.17,12,10);fg.scale(1,1.15,1);
    const far=new THREE.InstancedMesh(fg,new THREE.MeshBasicMaterial({toneMapped:false}),pts.length);
    pts.forEach(([u,y,v],i)=>{const [X,Z]=W2(u,v);d.position.set(X,FY+y,Z);d.rotation.set(0,0,0);d.updateMatrix();far.setMatrixAt(i,d.matrix);const c=cols[(i*7)%4];far.setColorAt(i,new THREE.Color(c[0]*.4,c[1]*.4,c[2]*.4))});
    scene.add(far);
    for(const v of[1.2,2.7,4.2,5.7]){const pp=[];for(let k=0;k<=12;k++){const t=k/12,[X,Z]=W2(.4+t*5.2,v);pp.push(new THREE.Vector3(X,FY+3.55-Math.sin(t*Math.PI)*.35+.18,Z))}
      scene.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pp),16,.006,4,false),basic(0x222222)))}
    glowSpr(0xffc070,5.5,.07,3,3.3,3.75);
    /* barra de la caseta */
    const bar=new THREE.Mesh(new THREE.BoxGeometry(4.0,1.05,.6),std(0x1f7a3a,.7));add(bar,3.0,.525,7.0);
    const barTop=new THREE.Mesh(new THREE.BoxGeometry(4.2,.06,.75),roomWood);add(barTop,3.0,1.08,7.0);r.oldBar=[bar,barTop];
    const bottles=[];r.bottles=bottles;const btlCols=[0x2a6a2a,0x8a5a1a,0xd8d0a0,0x5a1a1a];for(let i=0;i<9;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.04,.045,.3,8),new THREE.MeshStandardMaterial({color:btlCols[i%4],roughness:.2,metalness:.1,transparent:true,opacity:.85}));add(b,1.3+i*.42,1.26,7.05);bottles.push(b)}
    shadow(3.0,6.95,4.6,1.1);block(.9,5.1,6.6,7.5);
    regAct('feria-lights','encender los farolillos',[hit(3.0,3.5,3.45,5.4,.5,5.0)],()=>{r.bright=!r.bright;ACTION_LABEL['feria-lights']=r.bright?'bajar los farolillos':'encender los farolillos';
      if(r.bright){toast('🏮 ¡Que empiece la feria!');[392,440,494,523,494,440,392,330,392,440,494,440].forEach((f,i)=>later(i*190,()=>beep(f,.15,.05)))}else noiseHit(500,'lowpass',.2,.1)});
    regAct('feria-bottles','brindar con las botellas',[hit(3.0,1.26,7.05,3.9,.4,.35)],()=>{r.clink=nowT();[2600,3100,2800].forEach((f,i)=>later(i*90,()=>beep(f,.07,.04)))});
    addFX(t=>{const e=t-(r.clink||-99),a=e<2?Math.exp(-e*2.2)*.25:0;bottles.forEach((b,i)=>{b.rotation.z=Math.sin(e*18+i*1.7)*a;b.rotation.x=Math.cos(e*15+i)*a*.6})});
    /* mesa y taburetes */
    shadow(3.0,3.2,2.6,2.6,.7);block(1.85,4.15,2.05,4.35);
    const tmpC=new THREE.Color();addFX(t=>{for(let i=0;i<pts.length;i++){const c=cols[(i*7)%4],k=(r.bright?.95:.36)+.06*Math.sin(t*1.3+i);far.setColorAt(i,tmpC.setRGB(c[0]*k,c[1]*k,c[2]*k));
        const [u,y,v]=pts[i],sw=Math.sin(t*1.1+i*.7)*.07,sv=Math.sin(t*.8+i*1.3)*.05,[X,Z]=W2(u+sw*.4,v+sv);d.position.set(X,FY+y-Math.abs(sw)*.15,Z);d.rotation.set(sv*1.2,0,sw*1.5);d.updateMatrix();far.setMatrixAt(i,d.matrix)}
      far.instanceColor.needsUpdate=true;far.instanceMatrix.needsUpdate=true});
  }
  /* ---- vida en las escenas ---- */
  if(r.theme==='street'){
    /* lluvia: gotas largas cayendo y salpicaduras en el asfalto */
    const N=(lowTier||Q==='baja')?160:380,pos=new Float32Array(N*6),sp=new Float32Array(N);const base=[];
    for(let i=0;i<N;i++){base.push([.3+Math.random()*5.4,Math.random()*CH,.3+Math.random()*6.9]);sp[i]=7+Math.random()*3}
    const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.BufferAttribute(pos,3));
    const rain=new THREE.LineSegments(rg,new THREE.LineBasicMaterial({color:0xaab8d0,transparent:true,opacity:.38,blending:THREE.AdditiveBlending,depthWrite:false}));rain.frustumCulled=false;scene.add(rain);
    const SPL=24,ring=new THREE.RingGeometry(.04,.06,16);ring.rotateX(-Math.PI/2);
    const spl=new THREE.InstancedMesh(ring,new THREE.MeshBasicMaterial({color:0x9fb0c8,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false}),SPL);
    const sAge=new Float32Array(SPL).map(()=>Math.random()),sPos=[...Array(SPL)].map(()=>[.4+Math.random()*4.8,.4+Math.random()*6.7]);scene.add(spl);
    let last=0;addFX(t=>{const dt=Math.min(.1,t-last||0);last=t;
      for(let i=0;i<N;i++){const b=base[i];b[1]-=sp[i]*dt;if(b[1]<0){b[1]+=CH;b[0]=.3+Math.random()*5.4;b[2]=.3+Math.random()*6.9}
        const [X,Z]=W2(b[0],b[2]);pos[i*6]=X;pos[i*6+1]=FY+b[1];pos[i*6+2]=Z;pos[i*6+3]=X+.01;pos[i*6+4]=FY+b[1]+.22;pos[i*6+5]=Z+.02}
      rg.attributes.position.needsUpdate=true;
      for(let i=0;i<SPL;i++){sAge[i]+=dt*2.2;if(sAge[i]>1){sAge[i]=0;sPos[i]=[.4+Math.random()*4.8,.4+Math.random()*6.7]}const [X,Z]=W2(sPos[i][0],sPos[i][1]);
        d.position.set(X,FY+.01,Z);d.rotation.set(0,0,0);d.scale.setScalar(.3+sAge[i]*2.2);d.updateMatrix();spl.setMatrixAt(i,d.matrix)}
      d.scale.setScalar(1);spl.instanceMatrix.needsUpdate=true;spl.material.opacity=.2});
  }
  if(r.theme==='crime'){
    /* rotativo de policía en el suelo: luz azul y roja girando por las paredes */
    const bx=5.2,bv=1.0;block(4.9,5.5,.7,1.3);
    const baseM=new THREE.Mesh(new THREE.CylinderGeometry(.13,.15,.08,20),std(0x111111,.4,.5));add(baseM,bx,.04,bv);
    const domeM=new THREE.MeshBasicMaterial({color:0x2a50ff,toneMapped:false});const dome=new THREE.Mesh(new THREE.SphereGeometry(.12,16,10,0,Math.PI*2,0,Math.PI/2),domeM);add(dome,bx,.08,bv);
    shadow(bx,bv,.6,.6);
    const beamG=new THREE.PlaneGeometry(6,1.6);beamG.translate(3,0,0);
    const beamTex=rTex(256,64,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,w,h);
      const g2=x.createLinearGradient(0,0,0,h);g2.addColorStop(0,'rgba(0,0,0,1)');g2.addColorStop(.5,'rgba(0,0,0,0)');g2.addColorStop(1,'rgba(0,0,0,1)');x.globalCompositeOperation='destination-out';x.fillStyle=g2;x.fillRect(0,0,w,h)},1,1);
    const mkBeam=col=>{const m=new THREE.Mesh(beamG,new THREE.MeshBasicMaterial({map:beamTex,color:col,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));const g=new THREE.Group();g.add(m);add(g,bx,.16,bv);return g};
    const bB=mkBeam(0x2a5cff),bR=mkBeam(0xff2a3a);
    const wash=new THREE.Mesh(new THREE.PlaneGeometry(ROOM_D,CH),new THREE.MeshBasicMaterial({color:0x2a50ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));
    add(wash,3,CH/2,.03,0);const wash2=wash.clone();wash2.material=wash.material.clone();add(wash2,ROOM_D-.03,CH/2,3.75,-s*Math.PI/2);
    const bG=glowSpr(0x3060ff,1.4,.6,bx,.2,bv);
    regAct('crime-siren','apagar el rotativo',[hit(bx,.15,bv,.45,.35,.45)],()=>{r.sirenOff=!r.sirenOff;ACTION_LABEL['crime-siren']=r.sirenOff?'encender el rotativo':'apagar el rotativo';
      noiseHit(1500,'bandpass',.06,.2);if(!r.sirenOff){sweepTone(650,1300,.45,.05,'square');later(450,()=>sweepTone(1300,650,.45,.05,'square'))}});
    addFX(t=>{const a=t*3.4;bB.rotation.y=a;bR.rotation.y=a+Math.PI;bB.visible=bR.visible=!r.sirenOff;
      if(r.sirenOff){domeM.color.setRGB(.12,.12,.25);bG.material.opacity=0;wash.material.opacity=0;wash2.material.opacity=0;return}bG.material.opacity=.6;
      const ph=(Math.sin(a)+1)/2;domeM.color.setRGB(2.4*(1-ph)+.2,.25,2.4*ph+.2);bG.material.color.setRGB(1-ph,.25,ph);
      wash.material.opacity=.05*Math.max(0,Math.sin(a+1.2));wash.material.color.setRGB(.2,.35,1);
      wash2.material.opacity=.05*Math.max(0,Math.sin(a+2.6));wash2.material.color.setRGB(1,.2,.25)});
  }
  if(r.theme==='pool'){
    /* burbujas que asoman y revientan en el agua, y un flotador dando vueltas */
    const NB=40,bp=new Float32Array(NB*3),bAge=new Float32Array(NB).map(()=>Math.random()),bXY=[...Array(NB)].map(()=>[1.8+Math.random()*2.6,2.2+Math.random()*3.1]);
    const bg2=new THREE.BufferGeometry();bg2.setAttribute('position',new THREE.BufferAttribute(bp,3));
    const bubbles=new THREE.Points(bg2,new THREE.PointsMaterial({map:dotTex,color:0xe8ffff,size:.05,transparent:true,opacity:.7,depthWrite:false}));bubbles.frustumCulled=false;scene.add(bubbles);
    const ringTex=rTex(128,32,(x,w,h)=>{for(let X=0;X<w;X+=32){x.fillStyle=(X/32)%2?'#ffffff':'#ff4fae';x.fillRect(X,0,32,h)}},1,1);
    const donut=new THREE.Mesh(new THREE.TorusGeometry(.32,.13,14,28),new THREE.MeshStandardMaterial({map:ringTex,roughness:.35}));donut.rotation.x=-Math.PI/2;scene.add(donut);
    const dsh=new THREE.Mesh(new THREE.PlaneGeometry(1.1,1.1),blobMat.clone());dsh.material.opacity=.35;dsh.rotation.x=-Math.PI/2;scene.add(dsh);
    const wave=new THREE.Mesh(new THREE.RingGeometry(.12,.17,40),new THREE.MeshBasicMaterial({color:0xe8ffff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));wave.rotation.x=-Math.PI/2;scene.add(wave);
    const ND=36,dp=new Float32Array(ND*3),dv=[...Array(ND)].map(()=>[0,0,0]);const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(dp,3));
    const drops=new THREE.Points(dg,new THREE.PointsMaterial({map:dotTex,color:0xe8ffff,size:.06,transparent:true,opacity:0,depthWrite:false}));drops.frustumCulled=false;scene.add(drops);
    let splT=-99,splXZ=[0,0],kick=0;
    regAct('pool-water','salpicar en la piscina',[hit(3.1,.06,3.75,3,.14,3.5)],()=>{splT=nowT();kick=1;const [X,Z]=W2(2+Math.random()*2.2,2.6+Math.random()*2.3);splXZ=[X,Z];
      dv.forEach(v=>{const a=Math.random()*Math.PI*2,sp=.4+Math.random()*1.1;v[0]=Math.cos(a)*sp;v[1]=1.6+Math.random()*1.8;v[2]=Math.sin(a)*sp});
      noiseHit(700,'lowpass',.55,.4,180);noiseHit(3200,'bandpass',.3,.12)});
    addFX(t=>{const e=t-splT;if(e>1.4){wave.material.opacity=0;drops.material.opacity=0;return}
      wave.position.set(splXZ[0],FY+.07,splXZ[1]);wave.scale.setScalar(1+e*7);wave.material.opacity=.55*(1-e/1.4);
      for(let i=0;i<ND;i++){const v=dv[i];dp[i*3]=splXZ[0]+v[0]*e;dp[i*3+1]=Math.max(FY+.05,FY+.06+v[1]*e-4.9*e*e);dp[i*3+2]=splXZ[1]+v[2]*e}
      dg.attributes.position.needsUpdate=true;drops.material.opacity=.85*(1-e/1.4)});
    let last=0;addFX(t=>{const dt=Math.min(.1,t-last||0);last=t;
      for(let i=0;i<NB;i++){bAge[i]+=dt*(.6+i%5*.15);if(bAge[i]>1){bAge[i]=0;bXY[i]=[1.8+Math.random()*2.6,2.2+Math.random()*3.1]}
        const [X,Z]=W2(bXY[i][0]+Math.sin(t+i)*.03,bXY[i][1]);bp[i*3]=X;bp[i*3+1]=FY+.06+bAge[i]*.03;bp[i*3+2]=Z}
      bg2.attributes.position.needsUpdate=true;bubbles.material.size=.035+.02*Math.sin(t*3);
      const du=3.1+Math.cos(t*.12)*.85,dv=3.75+Math.sin(t*.12)*1.2,[X,Z]=W2(du,dv);
      donut.position.set(X,FY+.1+Math.sin(t*1.7)*.02+Math.sin(t*9)*.07*kick,Z);kick*=.985;donut.rotation.z=t*.25;donut.rotation.y=Math.sin(t*1.3)*.06;dsh.position.set(X,FY+.046,Z)});
  }
}
ROOMS.forEach(buildRoom);
{const r=ROOMS.find(q=>q.theme==='para');r.blocks.push([2.85,3.95,3.3,4.2])}
