/* Vestíbulo de entrada: taquilla, palomitas, expositores, acabado gráfico, monedero, álbum de cromos y cubo de palomitas. */
/* ---------- Vestíbulo de entrada ---------- */
const LW=18,LD=16,LH=6,LZ0=CZ,LZ1=CZ+LD,LDX=(LW-14)/2;
const tileTex=canvasTex(256,(x,s)=>{const n=8,c=s/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){x.fillStyle=(i+j)%2?'#2a0e12':'#120708';x.fillRect(i*c,j*c,c,c)}
  x.strokeStyle='rgba(176,138,74,.35)';x.lineWidth=2;for(let i=0;i<=n;i++){x.beginPath();x.moveTo(i*c,0);x.lineTo(i*c,s);x.stroke();x.beginPath();x.moveTo(0,i*c);x.lineTo(s,i*c);x.stroke()}},[LW/4,LD/4]);
tileTex.dispose();const tileMat=new THREE.MeshStandardMaterial({map:ltex('marble',[LW/4,LD/4]),roughnessMap:ltex('marble_r',null,false),normalMap:ltex('marble_n',null,false),normalScale:new THREE.Vector2(.6,.6),roughness:1,metalness:.1});
/* puerta secreta al sótano: en la pared del fondo, bajo el gran neón. El sótano se construye en coordenadas antiguas (bajo el vestíbulo) y se gira 180° detrás de la pared */
const HX=.95,HZ0=LZ1-3.6,HZ1=LZ1-1.0,BASE_Y=FY-3.4,BZ0=LZ0-6.2,/* sótano más grande: la pared norte se aleja 3 m */BZ1=LZ1-.4,STZ0=HZ1-5.2;
const tileMatW=tileMat.clone();tileMatW.map=ltex('marble',[.25,.25]);
function worldFloorUV(g){const p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i),p.getY(i));uv.needsUpdate=true}
const lfShape=new THREE.Shape([new THREE.Vector2(-LW/2,-LZ1),new THREE.Vector2(LW/2,-LZ1),new THREE.Vector2(LW/2,-LZ0),new THREE.Vector2(-LW/2,-LZ0)]);
const lfG=new THREE.ShapeGeometry(lfShape);worldFloorUV(lfG);
const lf=new THREE.Mesh(lfG,tileMatW);lf.rotation.x=-Math.PI/2;lf.position.y=FY+.002;scene.add(lf);
const lc=plane(LW,LD,blackMat);lc.rotation.x=Math.PI/2;lc.position.set(0,FY+LH,(LZ0+LZ1)/2);scene.add(lc);
const lWallMat=new THREE.MeshStandardMaterial({color:0x2e181a,map:wallTex,normalMap:wallN,normalScale:new THREE.Vector2(.8,.8),roughness:.88});
for(const sd of[-1,1]){const w=plane(LD,LH,lWallMat);w.rotation.y=-sd*Math.PI/2;w.position.set(sd*LW/2,FY+LH/2,(LZ0+LZ1)/2);scene.add(w);
  const wn=new THREE.Mesh(new THREE.BoxGeometry(.05,1.1,LD),woodMat);wn.position.set(sd*(LW/2-.025),FY+.55,(LZ0+LZ1)/2);scene.add(wn);
  const rl=new THREE.Mesh(new THREE.BoxGeometry(.07,.05,LD),brassMat);rl.position.set(sd*(LW/2-.04),FY+1.12,(LZ0+LZ1)/2);scene.add(rl)}
const TD_W=HX*2+.12,TD_H=2.3,CL2=8;
const lbShape=new THREE.Shape([new THREE.Vector2(-LW/2,0),new THREE.Vector2(LW/2,0),new THREE.Vector2(LW/2,LH),new THREE.Vector2(-LW/2,LH)]);
lbShape.holes.push(new THREE.Path([new THREE.Vector2(-TD_W/2,0),new THREE.Vector2(-TD_W/2,TD_H),new THREE.Vector2(TD_W/2,TD_H),new THREE.Vector2(TD_W/2,0)].reverse()));
/* (la pared está girada 180°: la x local es la x del mundo cambiada de signo) */
const lbG=new THREE.ShapeGeometry(lbShape);{const p=lbG.attributes.position,uv=lbG.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)+LW/2)/LW,p.getY(i)/LH);uv.needsUpdate=true}
const lb=new THREE.Mesh(lbG,lWallMat);lb.rotation.y=Math.PI;lb.position.set(0,FY,LZ1);scene.add(lb);
/* pared delantera con la entrada al pasillo */
const sideW2=(LW-CW)/2;
[[-(CW/2+sideW2/2),FY+LH/2,sideW2,LH],[CW/2+sideW2/2,FY+LH/2,sideW2,LH],[0,FY+CH+(LH-CH)/2,CW,LH-CH]].forEach(([x,y,w,h])=>{const m=plane(w,h,lWallMat);m.position.set(x,y,LZ0);m.userData.zona='lobby';/* es del vestíbulo aunque esté a la altura de las últimas salas */scene.add(m)});
for(const sd of[-1,1]){const pi=new THREE.Mesh(new THREE.BoxGeometry(.22,CH+.1,.3),woodMat);pi.position.set(sd*(CW/2+.11),FY+CH/2,LZ0+.1);scene.add(pi)}
/* lámparas del techo */
for(const lx of[-4.5,4.5])for(const lz of[LZ0+3.5,LZ0+10.5]){const d=new THREE.Mesh(new THREE.CylinderGeometry(.32,.32,.04,28),lampMat);d.position.set(lx,FY+LH-.03,lz);scene.add(d);
  const g=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffc890,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.14}));g.scale.set(2,2,1);g.position.set(lx,FY+LH-.2,lz);scene.add(g)}
const lobbyLights=[new THREE.PointLight(0xffc28a,1.2,13,2),new THREE.PointLight(0xff7a6a,1.0,12,2)];lobbyLights[0].position.set(0,FY+LH-.6,LZ0+4.5);lobbyLights[1].position.set(0,FY+LH-1.2,LZ0+11);lobbyLights.forEach(L=>scene.add(L));

/* rótulos de neón con texto */
const neonSigns=[];
const neonPlateTex=canvasTex(128,(x,w)=>{x.clearRect(0,0,w,w);const g=x.createRadialGradient(w/2,w/2,w*.18,w/2,w/2,w*.5);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,w,w)});
function neonSign(text,w,h,color,glowColor){
  /* en móvil, a 640 px: el resplandor (shadowBlur) es lo más caro de dibujar al arrancar */
  const NW=(touch||lowTier)?640:1024,c=document.createElement('canvas');c.width=NW;c.height=Math.round(NW*h/w);
  const tex=new THREE.CanvasTexture(c);tex.encoding=THREE.sRGBEncoding;
  const draw=()=>{const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);x.textAlign='center';x.textBaseline='middle';
    let fs=Math.round(c.height*.72);x.font=`800 ${fs}px "Big Shoulders Display",Impact,sans-serif`;while(x.measureText(text).width>c.width*.9&&fs>20){fs-=4;x.font=`800 ${fs}px "Big Shoulders Display",Impact,sans-serif`}
    x.font=x.font.replace('800 ','900 ');const ty=c.height/2+fs*.04;x.lineJoin='round';
    x.shadowColor=color;x.shadowBlur=c.height*.2;x.fillStyle=glowColor;x.fillText(text,c.width/2,ty);
    x.shadowBlur=c.height*.06;x.lineWidth=fs*.05;x.strokeStyle=color;x.strokeText(text,c.width/2,ty);x.fillStyle=color;x.fillText(text,c.width/2,ty);
    x.shadowBlur=0;x.lineWidth=Math.max(2,fs*.018);x.strokeStyle='rgba(255,250,240,.55)';x.strokeText(text,c.width/2,ty);
    tex.needsUpdate=true};
  if(NEON_ZONA){const z=NEON_ZONA;zoneLater(z,draw);neonSigns.push(()=>{if(ZDONE[z])draw()})}else{draw();neonSigns.push(draw)}
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));
  m.userData.setText=t=>{if(t===text)return;text=t;draw()};/* letreros que cambian (la marquesina con la próxima sesión) */
  const [cr,cg,cb]=hexRgb(color),lum=(.2126*cr+.7152*cg+.0722*cb)/255;m.material.color.setScalar(lum>.55?.8:lum>.4?1.05:1.35);
  /* placa oscura detrás para que se lea sobre cualquier pared */
  const bp=new THREE.Mesh(new THREE.PlaneGeometry(w*1.06,h*1.25),new THREE.MeshBasicMaterial({map:neonPlateTex,color:0x000000,transparent:true,opacity:.62,depthWrite:false}));bp.position.z=-.008;bp.renderOrder=-1;m.add(bp);
  return m;
}

/* gran neón de Optix en la pared del fondo */
const bigLogo=new THREE.Mesh(new THREE.PlaneGeometry(3.4*977/1024,3.4),new THREE.MeshBasicMaterial({map:logoTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));
bigLogo.material.color.setScalar(1.35);bigLogo.rotation.y=Math.PI;bigLogo.position.set(0,FY+4.05,LZ1-.04);scene.add(bigLogo);
const bigGlow=new THREE.Mesh(new THREE.PlaneGeometry(6,5),new THREE.MeshBasicMaterial({map:glowTex,color:0xff2b3d,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.35}));
bigGlow.rotation.y=Math.PI;bigGlow.position.set(0,FY+4.05,LZ1-.06);scene.add(bigGlow);


/* marquesina de bombillas sobre la entrada al pasillo */
const MQW=4.4,MQH=1.05,MQY=FY+CH+.78;
const mqBox=new THREE.Mesh(new THREE.BoxGeometry(MQW+.2,MQH+.2,.16),darkMat);mqBox.position.set(0,MQY,LZ0+.09);scene.add(mqBox);
const mqFace=plane(MQW-.1,MQH-.12,new THREE.MeshBasicMaterial({color:0x140708}));mqFace.position.set(0,MQY,LZ0+.18);scene.add(mqFace);
const mqText=neonSign('UNIVERSO OPTIX · '+FILMS.length+' PROYECCIONES',MQW-.4,MQH*.62,'#ff3d55','rgba(255,40,70,.65)');mqText.position.set(0,MQY,LZ0+.19);scene.add(mqText);
const bulbPts=[];const nb=22,nbV=5;
for(let i=0;i<nb;i++){const x=-MQW/2+MQW*i/(nb-1);bulbPts.push([x,MQY+MQH/2+.02]);}
for(let i=1;i<nbV;i++){bulbPts.push([MQW/2+.02,MQY+MQH/2-MQH*i/nbV])}
for(let i=nb-1;i>=0;i--){const x=-MQW/2+MQW*i/(nb-1);bulbPts.push([x,MQY-MQH/2-.02])}
for(let i=nbV-1;i>=1;i--){bulbPts.push([-MQW/2-.02,MQY+MQH/2-MQH*i/nbV])}
const bulbs=new THREE.InstancedMesh(new THREE.SphereGeometry(.04,10,8),new THREE.MeshBasicMaterial({toneMapped:false}),bulbPts.length);
bulbPts.forEach(([x,y],i)=>{d.position.set(x,y,LZ0+.2);d.rotation.set(0,0,0);d.updateMatrix();bulbs.setMatrixAt(i,d.matrix);bulbs.setColorAt(i,new THREE.Color(2,1.6,1))});
scene.add(bulbs);const bulbCol=new THREE.Color();

/* taquilla: en la pared de enfrente al entrar, a la izquierda del pasillo */
const lobbyTargets=[];
const ticketBooth=new THREE.Group();ticketBooth.position.set(-5.5,FY,LZ0+1.0);ticketBooth.rotation.y=-Math.PI/2;scene.add(ticketBooth);
const bBody=new THREE.Mesh(RBox(1.8,2.7,2.6,.06),woodMat);bBody.position.y=1.35;ticketBooth.add(bBody);
const bTop=new THREE.Mesh(RBox(2.0,.18,2.8,.06),brassMat);bTop.position.y=2.79;ticketBooth.add(bTop);
const winTex=canvasTex(256,(x,s)=>{const g=x.createRadialGradient(s/2,s*.45,10,s/2,s/2,s*.75);g.addColorStop(0,'#fff0cf');g.addColorStop(1,'#c9772f');x.fillStyle=g;x.fillRect(0,0,s,s);
  x.fillStyle='rgba(40,18,6,.92)';for(let i=1;i<9;i++)x.fillRect(i*s/9-3,0,6,s*.78);x.fillRect(0,s*.78,s,8);
  x.fillStyle='rgba(60,30,10,.85)';x.font='800 34px "Big Shoulders Display",Impact,sans-serif';x.textAlign='center';x.fillText('ENTRADAS',s/2,s*.93)});
const bWinMat=new THREE.MeshBasicMaterial({map:winTex,toneMapped:false});bWinMat.color.setRGB(.82,.74,.68);
const bWin=new THREE.Mesh(new THREE.PlaneGeometry(1.7,1.1),bWinMat);bWin.rotation.y=Math.PI/2;bWin.position.set(.93,1.75,0);ticketBooth.add(bWin);
const bWinFrame=new THREE.Mesh(new THREE.BoxGeometry(.06,1.12,1.82),brassMat);bWinFrame.position.set(.88,1.75,0);ticketBooth.add(bWinFrame);
const bShelf=new THREE.Mesh(new THREE.BoxGeometry(.35,.05,1.9),brassMat);bShelf.position.set(1.0,1.18,0);ticketBooth.add(bShelf);
const bSign=neonSign('TAQUILLA',1.9,.5,'#ff3346','rgba(255,40,60,.6)');bSign.rotation.y=Math.PI/2;bSign.position.set(1.0,3.25,0);ticketBooth.add(bSign);

bWin.userData.action='booth';lobbyTargets.push(bWin);bBody.userData.action='booth';lobbyTargets.push(bBody);
/* taquilla de cine Optix (modelo de Fran): mueble real de 1,82 × 2,25 m contra la pared; la ventanilla iluminada y el rótulo de neón siguen */
model('media/models/taquilla-cine-optix.glb',{parent:ticketBooth,x:-.53,y:0,z:0,ry:Math.PI/2,rx:-Math.PI/2,cx:0,cz:0,h:2.25,near:30,onload:g=>{glbFixN(g);
  g.traverse(o=>{if(!o.isMesh)return;if(/^(hueco_ventanilla|fondo_interior)/.test(o.name)){o.visible=false;return}if(/^cristal_ventanilla/.test(o.name)){o.material=bWinMat;/* UV planas sobre sus dos lados más largos, para que se vea el degradado de luz */
    const G=o.geometry,P=G.attributes.position;G.computeBoundingBox();const bb=G.boundingBox,sz=bb.getSize(new THREE.Vector3()),ax=['x','y','z'].sort((a,b)=>sz[b]-sz[a]),uv=new Float32Array(P.count*2);
    for(let i=0;i<P.count;i++){const v={x:P.getX(i),y:P.getY(i),z:P.getZ(i)};uv[i*2]=(v[ax[0]]-bb.min[ax[0]])/sz[ax[0]];uv[i*2+1]=(v[ax[1]]-bb.min[ax[1]])/sz[ax[1]]}G.setAttribute('uv',new THREE.BufferAttribute(uv,2))}o.userData.action='booth';lobbyTargets.push(o)});
  [bBody,bTop,bWin,bWinFrame,bShelf].forEach(o=>{o.visible=false;const i=lobbyTargets.indexOf(o);if(i>=0)lobbyTargets.splice(i,1)});
  const w=new THREE.Object3D();/* la ventanilla iluminada es el propio cristal del modelo */
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(1.06,.17),new THREE.MeshBasicMaterial({toneMapped:false,map:rectTex(512,82,(x,W,H)=>{x.fillStyle='#e8dcc0';x.fillRect(0,0,W,H);x.fillStyle='#7a0f18';x.textAlign='center';x.textBaseline='middle';x.font='900 52px "Big Shoulders Display",Impact,sans-serif';x.fillText('ENTRADAS · TICKETS',W/2,H/2+3)})}));
  pl.material.color.setScalar(.85);pl.position.set(0,2.0,.469);g.add(pl);
  glbMerge(g,'booth',o=>o===w||o===pl);
  bSign.position.set(-.4,2.62,0);
  const bi=LOBBY_BLOCKS.findIndex(b=>b[0]===-6.95&&b[1]===-4.05);if(bi>=0)LOBBY_BLOCKS[bi]=[-6.5,-4.5,LZ0,LZ0+1.2]}});

/* puesto de palomitas: zona de taquilla y bar, pared izquierda */
const stand=new THREE.Group();stand.position.set(-(LW/2-.45),FY,LZ0+3.9);stand.rotation.y=Math.PI;scene.add(stand);
const cBody=new THREE.Mesh(RBox(.8,1.0,2.6,.05),woodMat);cBody.position.y=.5;stand.add(cBody);
const cTop=new THREE.Mesh(RBox(.9,.06,2.72,.025),brassMat);cTop.position.y=1.03;stand.add(cTop);
const cStripe=new THREE.Mesh(new THREE.BoxGeometry(.02,.08,2.5),neonMat);cStripe.position.set(-.41,.82,0);stand.add(cStripe);
/* máquina de palomitas */
const pm=new THREE.Group();pm.position.set(0,1.06,-.45);pm.scale.setScalar(.85);stand.add(pm);
const pmBase=new THREE.Mesh(RBox(.8,.32,.66,.05),new THREE.MeshStandardMaterial({color:0x9a1220,roughness:.5}));pmBase.position.y=.16;pm.add(pmBase);
const pmGlass=new THREE.Mesh(new THREE.BoxGeometry(.78,.8,.64),new THREE.MeshBasicMaterial({color:0xfff0d0,transparent:true,opacity:.12,depthWrite:false}));pmGlass.position.y=.72;pm.add(pmGlass);
const pmTop=new THREE.Mesh(RBox(.84,.16,.7,.05),new THREE.MeshStandardMaterial({color:0x9a1220,roughness:.5}));pmTop.position.y=1.2;pm.add(pmTop);
const pmLamp=new THREE.Mesh(new THREE.PlaneGeometry(.7,.1),lampMat);pmLamp.rotation.x=Math.PI/2;pmLamp.position.y=1.11;pm.add(pmLamp);
const PC=320,pcBase=new Float32Array(PC*3),pcPos=new Float32Array(PC*3),pcPh=new Float32Array(PC);
for(let i=0;i<PC;i++){const h=Math.pow(Math.random(),1.8)*.42;pcBase[i*3]=(Math.random()-.5)*.7;pcBase[i*3+1]=.34+h;pcBase[i*3+2]=(Math.random()-.5)*.56;pcPh[i]=Math.random()*10}
const pcG=new THREE.BufferGeometry();pcG.setAttribute('position',new THREE.BufferAttribute(pcPos,3));
const dotTex=canvasTex(32,(x,s)=>{x.fillStyle='#fff';x.beginPath();x.arc(s/2,s/2,s/2-2,0,7);x.fill()});
const pcMat=new THREE.PointsMaterial({color:0xfff2c8,size:.04,map:dotTex,alphaTest:.5,transparent:true,toneMapped:false});pcMat.color.setRGB(1.3,1.15,.8);
const popcorn=new THREE.Points(pcG,pcMat);pm.add(popcorn);
/* modelo de la máquina (Optix Studio): sustituye a las cajas; la vitrina queda invisible como zona de clic y las palomitas que saltan se ajustan a su cámara */
model('media/models/maquina-palomitas-optix.glb',{parent:pm,x:0,y:0,z:0,ry:-Math.PI/2,h:1.29,near:30,hide:[pmBase,pmTop,pmLamp],onload:()=>{pmGlass.material.opacity=0;
  for(let i=0;i<PC;i++){const h=Math.pow(Math.random(),1.8)*.26;pcBase[i*3]=(Math.random()-.5)*.26;pcBase[i*3+1]=.44+h;pcBase[i*3+2]=(Math.random()-.5)*.38}}});

const pSign=neonSign('PALOMITAS',2.6,.62,'#ffd23a','rgba(255,200,40,.55)');pSign.rotation.y=-Math.PI/2;pSign.position.set(LW/2-.03-Math.abs(stand.position.x),3.35,0);stand.add(pSign);
pmGlass.userData.action='popcorn';lobbyTargets.push(pmGlass);cBody.userData.action='popcorn';lobbyTargets.push(cBody);

/* expositores de carteles (modelo de Optix Studio) repartidos por el cine: carteles decorativos, sin acción */
function expo(o,poster,dim){return model('media/models/expositor-cartelera-optix.glb',Object.assign({h:1.9425,near:30,onload:g=>{
  const pst=new THREE.Mesh(new THREE.PlaneGeometry(.74,1.08),new THREE.MeshBasicMaterial({map:loadTex('media/'+poster+'-poster.webp'),color:dim||0xe8e8e8,toneMapped:false}));pst.position.set(0,1.08,.106);g.children[0].add(pst)}},o))}
/* catenarias de terciopelo que guían hacia el pasillo */
const ropeMat=new THREE.MeshStandardMaterial({color:0x8a0f1c,map:velvetTex,normalMap:velvetN,normalScale:new THREE.Vector2(.3,.3),roughness:.8});
const POSTS=[];
/* (sin catenarias: el vestíbulo queda despejado) */

/* «Hoy en cartel»: cuatro pósters en las paredes del fondo del vestíbulo */
const lobbyPosters=[];
[['anatolli-2',-1,LZ0+7.9],['eucaristia-fatal',-1,LZ0+9.9],['hermanos-hellsing',-1,LZ0+11.9],['triangulo-azul',-1,LZ0+13.9]].forEach(([id,sd,z])=>{
  const f=FILMS.find(x=>x.id===id);if(!f)return;const src=posters.find(p=>p.f===f);
  const g=new THREE.Group();g.position.set(sd*(LW/2-.12),FY+2.35,z);g.rotation.y=-sd*Math.PI/2;
  const fr=new THREE.Mesh(new THREE.BoxGeometry(1.5,2.16,.08),brassMat);fr.position.z=-.04;g.add(fr);
  const face=new THREE.Mesh(new THREE.PlaneGeometry(1.36,2.04),new THREE.MeshBasicMaterial({map:src.face.material.map,color:0xf2f2f2,toneMapped:false}));face.position.z=.006;face.userData.film=f;face.userData.lobby=true;g.add(face);
  const glow=new THREE.Mesh(new THREE.PlaneGeometry(1.62,2.28),new THREE.MeshBasicMaterial({color:0xff2b3d,toneMapped:false,transparent:true,opacity:0}));glow.position.z=-.085;g.add(glow);
  const sh=new THREE.Mesh(new THREE.PlaneGeometry(1.9,2.6),new THREE.MeshBasicMaterial({color:0,map:softRect,transparent:true,opacity:.7,depthWrite:false}));sh.position.set(.04,-.1,-.1);g.add(sh);
  scene.add(g);lobbyTargets.push(face);lobbyPosters.push({f,face,glow,g,h:0});
});
const hoyTxt=neonSign('HOY EN CARTEL',3.4,.5,'#ff3346','rgba(255,40,60,.6)');
{const sd=-1,m=hoyTxt;m.rotation.y=-sd*Math.PI/2;m.position.set(sd*(LW/2-.04),FY+4.1,LZ0+10.9);scene.add(m)}

/* ===== vestíbulo: acabado gráfico (reflejos, sombras de contacto, alfombra, lámpara de araña, vapor y polvo) ===== */
const LCX=0,LCZ=(LZ0+LZ1)/2;
/* --- reflejo difuminado en el mármol (solo con postprocesado: calidad alta y media) --- */
const CARPET={x:1.42,z0:LZ0+.25,z1:LZ0+9.3};
let floorRefl=null;
if(THREE.Reflector){
  const rs=Math.min(devicePixelRatio,2)*(qAutoTier==='alta'?.5:.38);
  floorRefl=new THREE.Reflector(new THREE.PlaneGeometry(LW,LD),{clipBias:.003,textureWidth:Math.round(innerWidth*rs),textureHeight:Math.round(innerHeight*rs),
    shader:{uniforms:{color:{value:new THREE.Color(1,1,1)},tDiffuse:{value:null},textureMatrix:{value:null},tRough:{value:ltex('marble_r',null,false)},uStr:{value:.42},uTex:{value:new THREE.Vector2(1/512,1/512)},uCar:{value:new THREE.Vector3(CARPET.x,CARPET.z0,CARPET.z1)}},
      vertexShader:'uniform mat4 textureMatrix;varying vec4 vUv;varying vec3 vW;void main(){vUv=textureMatrix*vec4(position,1.);vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:`uniform vec3 color;uniform sampler2D tDiffuse;uniform sampler2D tRough;uniform float uStr;uniform vec2 uTex;uniform vec3 uCar;varying vec4 vUv;varying vec3 vW;
        void main(){
          if(abs(vW.x)<uCar.x&&vW.z>uCar.y&&vW.z<uCar.z)discard;
          float r=texture2D(tRough,vW.xz*.25).r;
          vec2 uv=vUv.xy/vUv.w;vec2 d=uTex*mix(1.5,5.,r);
          vec3 c=texture2D(tDiffuse,uv).rgb*.2;
          c+=(texture2D(tDiffuse,uv+vec2(d.x,0.)).rgb+texture2D(tDiffuse,uv-vec2(d.x,0.)).rgb+texture2D(tDiffuse,uv+vec2(0.,d.y)).rgb+texture2D(tDiffuse,uv-vec2(0.,d.y)).rgb)*.12;
          c+=(texture2D(tDiffuse,uv+d).rgb+texture2D(tDiffuse,uv-d).rgb+texture2D(tDiffuse,uv+vec2(d.x,-d.y)).rgb+texture2D(tDiffuse,uv+vec2(-d.x,d.y)).rgb)*.08;
          gl_FragColor=vec4(c*color*uStr*(1.-r*.55),1.);
        }`}});
  floorRefl.material.transparent=true;floorRefl.material.blending=THREE.AdditiveBlending;floorRefl.material.depthWrite=false;
  floorRefl.rotation.x=-Math.PI/2;floorRefl.position.set(0,FY+.003,LCZ);floorRefl.renderOrder=2;floorRefl.visible=false;scene.add(floorRefl);
  {const ob=floorRefl.onBeforeRender;let fc=0;floorRefl.onBeforeRender=function(){if((fc++)%(touch?3:2))return;ob.apply(this,arguments)}}
  /* mismo espacio de color que la imagen principal: así cada material se prepara una sola vez y no dos (antes, un tirón por cada modelo nuevo) */
  try{floorRefl.getRenderTarget().texture.encoding=THREE.LinearEncoding}catch(e){}floorRefl.material.uniforms.uStr.value=.6;
  floorRefl.material.uniforms.uTex.value.set(1/Math.max(64,innerWidth*rs),1/Math.max(64,innerHeight*rs));
}
/* --- alfombra roja con ribete dorado hacia el pasillo (y en el pasillo de las salas) --- */
const goldCarpet=(()=>{const c=document.createElement('canvas');c.width=128;c.height=1024;const x=c.getContext('2d');
  x.fillStyle='#5a0a12';x.fillRect(0,0,128,1024);
  for(let i=0;i<5000;i++){x.fillStyle=`rgba(${Math.random()<.5?'0,0,0':'140,30,40'},${Math.random()*.18})`;x.fillRect(Math.random()*128,Math.random()*1024,1,2)}
  x.fillStyle='#b08a4a';x.fillRect(6,0,5,1024);x.fillRect(117,0,5,1024);x.fillStyle='#7a5a2a';x.fillRect(14,0,2,1024);x.fillRect(112,0,2,1024);
  x.fillStyle='rgba(176,138,74,.35)';for(let y=40;y<1024;y+=96){x.save();x.translate(64,y);x.rotate(Math.PI/4);x.fillRect(-9,-9,18,18);x.restore()}
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=renderer.capabilities.getMaxAnisotropy();t.wrapT=THREE.RepeatWrapping;return t})();
{const t=goldCarpet;const L=CARPET.z1-CARPET.z0;
  const cm=new THREE.Mesh(new THREE.PlaneGeometry(CARPET.x*2,L),new THREE.MeshStandardMaterial({map:t,roughness:.95,color:0xd0c8c8}));
  cm.rotation.x=-Math.PI/2;cm.position.set(0,FY+.006,(CARPET.z0+CARPET.z1)/2);cm.renderOrder=1;scene.add(cm);
  const edge=aoMat(softRect,.5);decal(CARPET.x*2+.5,L+.4,edge,[0,FY+.0045,(CARPET.z0+CARPET.z1)/2],[-D90,0,0])}

/* --- pasillo de las salas: alfombra con ribete y apliques entre puertas --- */
{const t2=goldCarpet.clone();t2.needsUpdate=true;t2.repeat.set(1,2.4);
  const rw=2.3,L=CL-.6;const m=new THREE.Mesh(new THREE.PlaneGeometry(rw,L),new THREE.MeshStandardMaterial({map:t2,roughness:.95,color:0xd0c8c8}));
  m.rotation.x=-Math.PI/2;m.position.set(0,FY+.004,BACK+CL/2);m.renderOrder=1;scene.add(m);
  decal(rw+.5,L+.3,aoMat(softRect,.45),[0,FY+.003,BACK+CL/2],[-D90,0,0]);
  const shadeM=new THREE.MeshBasicMaterial({color:0xffd9a8,toneMapped:false});shadeM.color.setRGB(2.2,1.6,1.0);
  const plateG=new THREE.BoxGeometry(.04,.32,.16),shadeG=new THREE.CylinderGeometry(.07,.1,.2,14,1,true);
  for(const r of ROOMS)for(const dz of[-2.65,2.65]){const z=r.dzc+dz,sx=r.s;if(z<BACK+.6||z>CZ-.6)continue;
    const pl=new THREE.Mesh(plateG,brassMat);pl.position.set(sx*(CW/2-.02),FY+2.25,z);scene.add(pl);
    const arm=new THREE.Mesh(new THREE.BoxGeometry(.16,.025,.025),brassMat);arm.position.set(sx*(CW/2-.1),FY+2.3,z);scene.add(arm);
    const sh=new THREE.Mesh(shadeG,shadeM);sh.position.set(sx*(CW/2-.18),FY+2.38,z);scene.add(sh);
    const gl=new THREE.Mesh(new THREE.PlaneGeometry(.9,1.5),new THREE.MeshBasicMaterial({map:glowTex,color:0xffb070,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.4}));
    gl.rotation.y=-sx*Math.PI/2;gl.position.set(sx*(CW/2-.01),FY+2.45,z);scene.add(gl)}}
/* --- sombras de contacto bajo los muebles y en los rincones --- */
{const blob=aoMat(softRect,.62),wallAO=aoMat(edgeV0,.5);
  const softC=alphaTex(64,64,(u,v)=>{const d=Math.hypot(u-.5,v-.5)*2;return Math.pow(Math.max(0,1-d),1.6)});const ring=aoMat(softC,.7);
  [[-5.5,LZ0+1.05,3.3,2.5],[-(LW/2-.45),LZ0+3.9,1.3,3.1],[-(LW/2-.5),LZ0+6.0,1.1,1.2],[LW/2-.85,LZ0+6.4,2.1,3.1],[-6.35,LZ1-.75,1.9,1.9],[8.4,LZ1-.7,3.0,1.8],[6.55,LZ0+.75,3.4,1.6]].forEach(([x,z,w,d])=>decal(w,d,blob,[x,FY+.0042,z],[-D90,0,0]));
  decal(1.5,1.3,blob,[LW/2-.72,FY+.0042,LZ0+10.2],[-D90,0,0]);
  POSTS.forEach(([x,z])=>decal(.6,.6,ring,[x,FY+.0043,z],[-D90,0,0]));
  /* encuentro suelo-pared alrededor del vestíbulo */
  decal(LW,.7,wallAO,[0,FY+.004,LZ1-.35],[-D90,0,0]);
  decal(LW,.7,wallAO,[0,FY+.004,LZ0+.35],[-D90,0,Math.PI]);
  for(const sd of[-1,1])decal(LD,.7,wallAO,[sd*(LW/2-.35),FY+.004,LCZ],[-D90,0,sd*D90])}
/* --- moldura alta y zócalo en la pared del fondo (sin tapar el pasadizo) --- */
{const crown=new THREE.Mesh(new THREE.BoxGeometry(.14,.22,LD),woodMat);
  for(const sd of[-1,1]){const m=crown.clone();m.position.set(sd*(LW/2-.07),FY+LH-.11,LCZ);scene.add(m)}
  for(const z of[LZ0+.07,LZ1-.07]){const m=new THREE.Mesh(new THREE.BoxGeometry(LW,.22,.14),woodMat);m.position.set(0,FY+LH-.11,z);scene.add(m)}
  for(const [a,b] of[[-LW/2,-TD_W/2-.2],[TD_W/2+.2,LW/2]]){const w=b-a,cx=(a+b)/2;
    const wn=new THREE.Mesh(new THREE.BoxGeometry(w,1.1,.05),woodMat);wn.position.set(cx,FY+.55,LZ1-.025);scene.add(wn);
    const rl=new THREE.Mesh(new THREE.BoxGeometry(w,.05,.07),brassMat);rl.position.set(cx,FY+1.12,LZ1-.04);scene.add(rl)}}
/* --- lámpara de araña en el centro del vestíbulo --- */
const chand=new THREE.Group();chand.position.set(0,FY+LH-1.55,LZ0+8.3);scene.add(chand);
{const chain=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,1.1,6),brassMat);chain.position.y=1.0;chand.add(chain);
  const cup=new THREE.Mesh(new THREE.SphereGeometry(.16,16,10,0,Math.PI*2,0,Math.PI/2),brassMat);cup.position.y=1.52;chand.add(cup);
  const stem=new THREE.Mesh(new THREE.CylinderGeometry(.05,.08,.6,12),brassMat);stem.position.y=.2;chand.add(stem);
  const tiers=[[.95,0,14],[.6,.32,10],[.3,.58,7]];const crys=[];
  tiers.forEach(([r,y,n])=>{const ring=new THREE.Mesh(new THREE.TorusGeometry(r,.022,8,48),brassMat);ring.rotation.x=Math.PI/2;ring.position.y=y;chand.add(ring);
    for(let i=0;i<n;i++){const a=i/n*Math.PI*2;crys.push([Math.cos(a)*r,y-.16,Math.sin(a)*r,.2]);crys.push([Math.cos(a+Math.PI/n)*r,y-.08,Math.sin(a+Math.PI/n)*r,.12])}
    const arms=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,r*2,4),brassMat);arms.rotation.z=Math.PI/2;arms.position.y=y;chand.add(arms);const a2=arms.clone();a2.rotation.set(Math.PI/2,0,0);a2.rotation.z=0;a2.rotation.x=Math.PI/2;chand.add(a2)});
  for(let i=0;i<40;i++){const a=Math.random()*Math.PI*2,r=Math.random()*.25;crys.push([Math.cos(a)*r,-.25-Math.random()*.35,Math.sin(a)*r,.16])}
  const cg=new THREE.OctahedronGeometry(.045,0);cg.scale(1,2.2,1);
  const cmat=new THREE.MeshStandardMaterial({color:0xfff4e6,roughness:.05,metalness:.9,emissive:0x3a2a18,transparent:true,opacity:.92});
  const im=new THREE.InstancedMesh(cg,cmat,crys.length);crys.forEach(([x,y,z,sc],i)=>{d.position.set(x,y,z);d.rotation.set(0,Math.random()*3,0);d.scale.setScalar(sc/.16);d.updateMatrix();im.setMatrixAt(i,d.matrix)});chand.add(im);
  const bulbG=new THREE.SphereGeometry(.05,10,8),bm2=new THREE.MeshBasicMaterial({color:0xffe0b0,toneMapped:false});bm2.color.setRGB(3,2.2,1.4);
  tiers.forEach(([r,y,n])=>{for(let i=0;i<n;i+=2){const a=i/n*Math.PI*2;const b=new THREE.Mesh(bulbG,bm2);b.position.set(Math.cos(a)*r,y+.07,Math.sin(a)*r);chand.add(b)}});
  const g=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffd2a0,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.5}));g.scale.set(3.6,3.6,1);g.position.y=.2;chand.add(g)}
model('media/models/chandelier-02.glb',{x:0,y:FY+LH-1.5,z:LZ0+8.3,h:1.45,near:30,onload:()=>chand.children.forEach(c=>{if(!c.isSprite)c.visible=false})});
const chandLight=new THREE.PointLight(0xffd2a0,1.1,11,2);chandLight.position.set(0,FY+LH-1.7,LZ0+8.3);scene.add(chandLight);
/* --- vapor de la máquina de palomitas y polvo flotando en el aire --- */
const steamT=canvasTex(64,(x,s)=>{const g=x.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);g.addColorStop(0,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,s,s)});
const steam=[];for(let i=0;i<7;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:steamT,color:0xfff4e8,transparent:true,depthWrite:false,opacity:0}));pm.add(sp);steam.push({sp,ph:i/7})}
const DUSTN=Q==='baja'?0:260,dustP=new Float32Array(DUSTN*3),dustB=new Float32Array(DUSTN*3);
for(let i=0;i<DUSTN;i++){dustB[i*3]=(Math.random()-.5)*(LW-1);dustB[i*3+1]=FY+.3+Math.random()*(LH-.6);dustB[i*3+2]=LZ0+.5+Math.random()*(LD-1)}
const dustLG=new THREE.BufferGeometry();dustLG.setAttribute('position',new THREE.BufferAttribute(dustP,3));
const dustL=new THREE.Points(dustLG,new THREE.PointsMaterial({color:0xffe6c8,size:.018,map:steamT,transparent:true,opacity:.55,depthWrite:false,blending:THREE.AdditiveBlending}));dustL.frustumCulled=false;if(DUSTN)scene.add(dustL);
function updateLobbyFX(t,dt){
  const inLobby=camera.position.z>LZ0-6&&!BSM.below&&mode!=='play';
  /* el reflejo del suelo vuelve a dibujar todo el vestíbulo: solo en calidad alta (en gráficas integradas era la mitad del coste del vestíbulo) */
  if(floorRefl)floorRefl.visible=!!composer&&Q==='alta'&&inLobby&&camera.position.y>FY+.3;
  chand.rotation.y=Math.sin(t*.25)*.04;
  steam.forEach(o=>{const k=(t*.22+o.ph)%1;o.sp.position.set(Math.sin(k*6+o.ph*9)*.08,1.3+k*1.1,Math.cos(k*5+o.ph*7)*.06);const sc=.25+k*.6;o.sp.scale.set(sc,sc,1);o.sp.material.opacity=.22*Math.sin(k*Math.PI)});
  if(DUSTN&&inLobby){for(let i=0;i<DUSTN;i++){const ph=i*1.37;dustP[i*3]=dustB[i*3]+Math.sin(t*.07+ph)*.6;dustP[i*3+1]=dustB[i*3+1]+Math.sin(t*.05+ph*2)*.35;dustP[i*3+2]=dustB[i*3+2]+Math.cos(t*.06+ph)*.6}dustLG.attributes.position.needsUpdate=true}
  dustL.visible=inLobby}

/* zona de espera: dos butacas de diseño delante de los carteles «Hoy en cartel» */
for(const z of[LZ0+9.0,LZ0+12.8]){model('media/models/butaca-vestibulo.glb',{x:-(LW/2-1.15),y:FY,z,ry:Math.PI/2,h:.82,near:20});decal(1.3,1.1,aoMat(softRect,.55),[-(LW/2-1.15),FY+.0043,z],[-D90,0,0])}
/* aviso flotante para las acciones del vestíbulo */
let toastT=0;
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),3200)}
/* ---- monedero: dólares Optix y tickets, guardados en este navegador ---- */
const WAL_K='optix-monedero';let wallet={d:3,t:0};
try{const w=JSON.parse(localStorage.getItem(WAL_K)||'null');if(w&&Number.isFinite(w.d)&&Number.isFinite(w.t))wallet={d:Math.max(0,w.d|0),t:Math.max(0,w.t|0)}}catch(e){}
function renderWallet(which){$('wD').textContent=wallet.d;$('wT').textContent=wallet.t;$('taqD').textContent=wallet.d;$('taqT').textContent=wallet.t;
  document.querySelectorAll('.taqbuy button').forEach(b=>b.disabled=wallet.d<+b.dataset.c);
  if(which){const el=$(which==='d'?'wDs':'wTs');el.classList.add('bump');setTimeout(()=>el.classList.remove('bump'),220)}}
function saveWallet(which){try{localStorage.setItem(WAL_K,JSON.stringify(wallet))}catch(e){}renderWallet(which)}
function addDollars(n){wallet.d+=n;saveWallet('d');if(AU.on&&n>0)for(let i=0;i<Math.min(6,n);i++)setTimeout(()=>noiseHit(4200+Math.random()*800,'bandpass',.04,.16),i*70)}
function spendTicket(what){if(wallet.t<1){toast(`🎟️ ${what} cuesta 1 ticket. Consíguelo en la taquilla.`);const w=$('wTs');if(w){w.classList.add('bump');setTimeout(()=>w.classList.remove('bump'),250)}return false}wallet.t--;saveWallet('t');return true}
/* ---- álbum de cromos ---- */
const SAGAS=[...new Set(FILMS.map(f=>f.saga))];
const CROMOS=[];
FILMS.forEach(f=>{CROMOS.push({id:'c-'+f.id,f,saga:f.saga,kind:'Cartel',rar:'comun',img:f.poster,title:f.full||f.title});CROMOS.push({id:'e-'+f.id,f,saga:f.saga,kind:'Escena',rar:'rara',img:f.still,title:f.full||f.title})});
SAGAS.forEach(sg=>{const f=FILMS.find(x=>x.saga===sg);CROMOS.push({id:'h-'+sg,f,saga:sg,kind:'Dorado',rar:'dorado',img:f.poster,title:sg})});
[['El Triángulo Azul',[['ta-agente','Personaje','holo','El agente'],['ta-policia','Personaje','holo','El inspector'],['ta-vidente','Personaje','holo','La vidente'],['ta-pitonisa','Personaje','holo','La pitonisa'],
    ['ta-nucleo','Escena','rara','«El Núcleo»'],['ta-reportero','Escena','rara','Canal 12 en directo'],['ta-triangulo','Escena','rara','El gesto del triángulo'],['ta-pelirroja','Escena','rara','La testigo'],['ta-pixel','Cartel alternativo','holo','Edición píxel']]],
  ['Anatolli',[['anatolli-2-still','Cartel especial','holo','Escuadrón Anatolli']]],
  ['Manolita en Feria',[['ma-flamenca','Personaje','holo','Manolita de Cádiz'],['ma-mesa','Escena','rara','Manolita, en tertulia']]],
  ['Paramnesia',[['pa-principal','Cartel','holo','Paramnesia'],['pa-maletin','Escena','rara','El maletín'],['pa-manos','Escena','rara','Las manos'],['pa-abriendo','Escena','comun','¿Qué hay dentro?']]],
  ['Detrás de las cámaras',[['mk-monitor','Rodaje','comun','El director'],['mk-equipo','Rodaje','comun','El equipo'],['mk-objetivo','Rodaje','comun','Objetivo de 50 mm'],['mk-boina','Rodaje','rara','El general'],['mk-noche','Rodaje','rara','Rodaje nocturno'],['mk-encapuchado','Rodaje','holo','El encapuchado']]]
].forEach(([sg,list])=>list.forEach(([n,kind,rar,title])=>CROMOS.push({id:n,saga:sg,kind,rar,img:fotoURL(n),title,f:null})));
CROMOS.push({id:'secreto',saga:'Especiales',kind:'Secreto',rar:'secreto',img:'media/optix-logo-alpha.webp',title:'Universo Optix'});
CROMOS.push({id:'maldito-a3',saga:'Especiales',kind:'Maldito · nunca estrenada',rar:'maldito',img:'media/fotos/anatolli-3.webp',title:'Anatolli 3'});
CROMOS.forEach((c,i)=>c.n=i+1);
const ALB_K='optix-album';let album={};try{album=JSON.parse(localStorage.getItem(ALB_K)||'{}')||{}}catch(e){album={}}
const saveAlbum=()=>{try{localStorage.setItem(ALB_K,JSON.stringify(album))}catch(e){}};
const cImgs={},cURL={};
function cImg(src){if(!cImgs[src]){const im=new Image();im.src=src;cImgs[src]=new Promise(r=>{im.onload=()=>r(im);im.onerror=()=>r(null)})}return cImgs[src]}
async function cardURL(c,owned){const k=c.id+(owned?'1':'0');if(cURL[k])return cURL[k];
  const W=300,H=420,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
  const R={comun:['#f3ebdc','#c4122c','#1a0a0c'],rara:['#dfe8f5','#2f6fd8','#0c1a2e'],holo:['#f2f0fa','#8a4ae8','#160c2a'],dorado:['#ffe7a0','#c99a1a','#3a2600'],secreto:['#1a0406','#ff2b3d','#ffe0e4'],maldito:['#14160f','#4a5a3a','#d8dcc8']}[c.rar];
  const rr=(x0,y0,w,h,r)=>{x.beginPath();x.moveTo(x0+r,y0);x.arcTo(x0+w,y0,x0+w,y0+h,r);x.arcTo(x0+w,y0+h,x0,y0+h,r);x.arcTo(x0,y0+h,x0,y0,r);x.arcTo(x0,y0,x0+w,y0,r);x.closePath()};
  if(!owned){x.fillStyle='#2a1a1c';rr(0,0,W,H,16);x.fill();x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=4;x.setLineDash([10,8]);rr(8,8,W-16,H-16,12);x.stroke();x.setLineDash([]);
    x.fillStyle='rgba(255,255,255,.28)';x.textAlign='center';x.textBaseline='middle';x.font='900 120px "Big Shoulders Display",Impact,sans-serif';x.fillText('?',W/2,H/2-20);x.font='800 36px "Big Shoulders Display",Impact,sans-serif';x.fillText('#'+String(c.n).padStart(2,'0'),W/2,H-60)}
  else{
    if(c.rar==='dorado'){const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#fff3c0');g.addColorStop(.35,'#d8a520');g.addColorStop(.6,'#fff0a8');g.addColorStop(1,'#a87808');x.fillStyle=g}else if(c.rar==='holo'){const g=x.createLinearGradient(0,0,W,H);['#ff5ac8','#ffd84a','#5affc8','#5ab4ff','#b45aff','#ff5ac8'].forEach((cc,i)=>g.addColorStop(i/5,cc));x.fillStyle=g}else x.fillStyle=R[1];
    rr(0,0,W,H,16);x.fill();x.fillStyle=R[0];rr(12,12,W-24,H-24,10);x.fill();
    x.fillStyle=c.rar==='holo'?'#6a3ad0':R[1];x.font='700 13px "Instrument Sans",system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(String(c.saga).toUpperCase().split('').join(String.fromCharCode(8202)),W/2,29);
    const im=await cImg(c.img);const ix=22,iy=42,iw=W-44,ih=252;x.save();rr(ix,iy,iw,ih,6);x.clip();x.fillStyle=c.rar==='secreto'?'#000':'#222';x.fillRect(ix,iy,iw,ih);
    if(im){if(c.rar==='maldito')x.filter='grayscale(1) sepia(.5) contrast(1.3) brightness(.75)';if(c.rar==='secreto'){const s2=Math.min(iw,ih)*.86;x.drawImage(im,ix+(iw-s2)/2,iy+(ih-s2)/2,s2,s2)}else{const ar=im.width/im.height,tr=iw/ih;let sw=im.width,sh=im.height,ox=0,oy=0;if(ar>tr){sw=im.height*tr;ox=(im.width-sw)/2}else{sh=im.width/tr;oy=(im.height-sh)/2}x.drawImage(im,ox,oy,sw,sh,ix,iy,iw,ih)}x.filter='none'}
    if(c.rar==='holo'){x.globalCompositeOperation='overlay';const g3=x.createLinearGradient(ix,iy,ix+iw,iy+ih);['rgba(255,60,200,.0)','rgba(255,60,200,.35)','rgba(255,230,80,.3)','rgba(60,255,200,.3)','rgba(80,160,255,.35)','rgba(180,80,255,.0)'].forEach((cc,i)=>g3.addColorStop(i/5,cc));x.fillStyle=g3;x.fillRect(ix,iy,iw,ih);x.globalCompositeOperation='source-over';
      for(let i=0;i<40;i++){x.fillStyle=`rgba(255,255,255,${Math.random()*.5})`;const px=ix+Math.random()*iw,py=iy+Math.random()*ih,r2=Math.random()*1.8;x.beginPath();x.arc(px,py,r2,0,7);x.fill()}}
    if(c.rar==='dorado'||c.rar==='secreto'){const g2=x.createLinearGradient(ix,iy,ix+iw,iy+ih);g2.addColorStop(0,'rgba(255,255,255,0)');g2.addColorStop(.45,'rgba(255,255,255,.28)');g2.addColorStop(.55,'rgba(255,240,180,.05)');g2.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g2;x.fillRect(ix,iy,iw,ih)}
    x.restore();x.fillStyle=R[2];x.textAlign='left';x.textBaseline='alphabetic';
    x.font='800 30px "Big Shoulders Display",Impact,sans-serif';let t=c.title;while(x.measureText(t).width>W-90&&t.length>3)t=t.slice(0,-2)+'…';x.fillText(t,24,iy+ih+40);
    x.font='600 17px "Instrument Sans",system-ui,sans-serif';x.globalAlpha=.8;x.fillText(c.rar==='secreto'?'Cromo secreto':c.rar==='maldito'?'Maldito · nunca estrenada':(c.kind+(c.f&&c.f.year?' · '+c.f.year:'')),24,iy+ih+66);x.globalAlpha=1;
    x.textAlign='right';x.font='900 30px "Big Shoulders Display",Impact,sans-serif';x.fillStyle=R[1];x.fillText('#'+String(c.n).padStart(2,'0'),W-24,iy+ih+40);
    x.font='16px system-ui';x.fillText({comun:'★',rara:'★★',holo:'✦ ★★★',dorado:'★★★★',secreto:'♦',maldito:'☠'}[c.rar],W-24,iy+ih+66)}
  return cURL[k]=cv.toDataURL('image/webp',.86)}
function albumStats(){const have=CROMOS.filter(c=>album[c.id]>0).length,dups=CROMOS.reduce((a,c)=>a+Math.max(0,(album[c.id]||0)-1),0);return{have,dups,total:CROMOS.length}}
async function renderAlbum(){const st=albumStats();$('albCount').textContent=`${st.have} / ${st.total}`;$('albBar').style.width=(100*st.have/st.total)+'%';
  $('albMenuSub').textContent=st.have?`Llevas ${st.have} de ${st.total} cromos`:'Abre sobres y completa la colección';
  $('albSell').disabled=st.dups<3;$('albSell').textContent=st.dups>=3?`Cambiar ${st.dups-st.dups%3} repetidos · +${Math.floor(st.dups/3)} $`:'Cambiar repetidos (3 = 1 $)';
  if(!$('album').classList.contains('open'))return;
  const body=$('albBody');body.textContent='';
  for(const sg of [...new Set(SAGAS.concat(['Paramnesia','Detrás de las cámaras','Especiales']))]){const list=CROMOS.filter(c=>c.saga===sg);if(!list.length)continue;
    const h=document.createElement('p');h.className='albsec';h.textContent=sg;const gr=document.createElement('div');gr.className='albgrid';body.append(h,gr);
    for(const c of list){const b=document.createElement('button');b.type='button';b.className='slot';const own=(album[c.id]||0)>0;if(own)b.classList.add('r-'+c.rar);b.setAttribute('aria-label',own?`${c.title}, ${c.kind}`:`Cromo ${c.n} sin conseguir`);
      const im=document.createElement('img');im.alt='';b.append(im);if((album[c.id]||0)>1){const n=document.createElement('span');n.className='cnt';n.textContent='×'+album[c.id];b.append(n)}
      gr.append(b);cardURL(c,own).then(u=>im.src=u);if(own)b.addEventListener('click',async()=>{$('cbigImg').src=await cardURL(c,true);const cb=$('cbig');cb.className='cbig iscard r-'+c.rar;cb.hidden=false})}}}
function rollCromo(){const q=Math.random(),rar=q<.05?'dorado':q<.15?'holo':q<.42?'rara':'comun';const pool=CROMOS.filter(c=>c.rar===rar);return pool[Math.floor(Math.random()*pool.length)]}
let packCards=null;
async function openPack(){if(!spendTicket('Un sobre de cromos'))return renderAlbum();
  packCards=[rollCromo(),rollCromo(),rollCromo()];const res=packCards.map(c=>({c,isNew:!(album[c.id]>0)}));packCards.forEach(c=>album[c.id]=(album[c.id]||0)+1);saveAlbum();
  /* se suelta el ratón para que se vea el cursor; todo el fondo abre el sobre */
  if(document.pointerLockElement)try{document.exitPointerLock()}catch(e){}
  const pk=$('pk'),pkW=$('pack');pk.classList.remove('tear');pk.hidden=false;$('pkCards').textContent='';$('pkRow').hidden=true;$('pkKeys').hidden=true;$('pkHint').textContent=(touch?'Toca':'Haz clic en')+' el sobre para abrirlo';pkW.classList.add('cerrado');pkW.hidden=false;pk.focus();
  const back=document.createElement('img');back.src='media/optix-logo-alpha.webp';
  const els=await Promise.all(res.map(async r=>{const d2=document.createElement('div');d2.className='fc'+(r.c.rar==='dorado'?' gold':r.c.rar==='holo'?' holo':'');d2.innerHTML='<div class="fci"><div class="fcb back"></div><div class="fcb front"><img alt=""></div></div>';
    d2.querySelector('.back').append(back.cloneNode());d2.querySelector('.front img').src=await cardURL(r.c,true);d2.querySelector('.front img').alt=r.c.title;
    const tg=document.createElement('span');tg.className='tag '+(r.isNew?'new':'dup');tg.textContent=r.isNew?(r.c.rar==='dorado'?'★ ¡DORADO NUEVO!':r.c.rar==='holo'?'✦ ¡HOLOGRÁFICO!':'¡NUEVO!'):'Repetido';d2.append(tg);return d2}));
  const go=()=>{if(pk.classList.contains('tear'))return;pk.classList.add('tear');pkW.classList.remove('cerrado');$('pkHint').textContent='';if(AU.on){noiseHit(1800,'bandpass',.35,.35,600)}
    setTimeout(()=>{pk.hidden=true;els.forEach(e=>$('pkCards').append(e));els.forEach((e,i)=>setTimeout(()=>{e.classList.add('flip');if(AU.on)noiseHit(res[i].c.rar==='dorado'?5200:2600,'bandpass',.12,.25)},350+i*650));
      setTimeout(()=>{const nn=res.filter(r=>r.isNew).length;$('pkHint').textContent=nn?`${nn} cromo${nn>1?'s':''} nuevo${nn>1?'s':''} para tu álbum`:'Todos repetidos… ¡cámbialos por dólares!';$('pkRow').hidden=false;$('pkKeys').hidden=touch;$('pkKeys').textContent='Enter o Esc para seguir explorando';$('pkOk').focus();PACK_DONE=true},350+3*650)},520)};
  PACK_DONE=false;PACK_GO=go;pk.onclick=go;pk.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}}}
let PACK_DONE=false,PACK_GO=null;
/* clic en el fondo: si el sobre está cerrado lo abre; con los cromos ya vistos, vuelve a explorar */
$('pack').addEventListener('click',e=>{if(e.target.closest('button,.fc'))return;if(!PACK_DONE){PACK_GO&&PACK_GO()}else closePack()});
/* cerrar: de vuelta a moverse libremente (o al álbum, si lo pide) */
function closePack(alb){if($('pack').hidden)return;$('pack').hidden=true;PACK_DONE=false;renderAlbum();if(alb)openAlbum();else if(exploreOn)relock()}
function sellDups(){let n=albumStats().dups;n-=n%3;if(n<3)return;let left=n;for(const c of CROMOS){while(left>0&&(album[c.id]||0)>1){album[c.id]--;left--}}saveAlbum();addDollars(n/3);
  $('albMsg').className='tbmsg';$('albMsg').textContent=`Has cambiado ${n} repetidos por ${n/3} $`;renderAlbum()}
function openAlbum(){track('cromos');openMenu('album');$('albMsg').textContent='';renderAlbum()}
let popBurst=0;
function doAction(a){
  try{GUIA.used=true}catch(e){}
  if(SHOP_HINTS[a])setTimeout(()=>ctxHint(SHOP_HINTS[a]()),a==='booth'?0:400);
  if(RACT[a]){RACT[a]();return}
  if(a==='booth'){openMenu('taq');renderWallet();$('taqMsg').textContent=''}
  if(a==='slot')slotPull();
  if(a==='board')openTablon();
  if(a==='darts'||a==='cans'||a==='grua'||a==='shoot')gameStart(a);
  if(a==='photo')photoStart();
  if(a.startsWith('find:'))findItem(a.slice(5));
  if(a==='mkexit'){exitMaking();return}
  if(a==='logo'){openTrap();return}
  if(a==='basement'){enterBasement();return}
  if(a==='a3'||a.startsWith('lost:')){lostInfo(a);return}
  if(a==='soon'&&MAKING_OPEN){enterMaking();return}
  if(a==='soon'){toast('🚧 Próxima apertura: algo nuevo se está construyendo en el Universo Optix');soonKnock(true)}
  if(a==='popcorn'){if(hasPop){toast('Ya llevas tus palomitas 🍿 Mira hacia abajo');return}if(!spendTicket('Un cubo de palomitas'))return;popBurst=1.6;const first=!hasPop;hasPop=true;popUI();popGotT=clock.elapsedTime;
    toast(first?'¡Palomitas para ti! Mira hacia abajo para verlas 🍿':'Ya llevas tus palomitas 🍿 Mira hacia abajo');
    if(AU.on)for(let i=0;i<14;i++)setTimeout(()=>noiseHit(1400+Math.random()*1800,'bandpass',.05,.35+Math.random()*.3),i*70+Math.random()*60)}
}
const ACTION_LABEL={booth:'taquilla (tickets y cartelera)',popcorn:'palomitas',slot:'tragaperras: ¿qué película toca?',board:'tablón de los fans (leer y escribir)',soon:'pasillo en obras: próxima apertura',photo:'fotomatón: foto de lo que ves (3, 2, 1…)',shoot:'Tiro al vaso: gana tickets',logo:'Optix Studio · ¿qué hay detrás?',basement:'bajar al sótano…',a3:'¿Qué es esto?',mkexit:'salida al vestíbulo',cans:'Tumba latas: 3 bolas, gana dólares',grua:'Grúa Optix: atrapa cápsulas y gana dólares',darts:'Globos Optix: lanza dardos y gana dólares'};
/* ---- cubo de palomitas en la mano: va con el cuerpo (no con la mirada), así aparece al mirar hacia abajo ---- */
const holder=new THREE.Group();holder.visible=false;scene.add(holder);
const held=new THREE.Group();holder.add(held);
const drawCup=(x,s)=>{for(let i=0;i<12;i++){x.fillStyle=i%2?'#f3ebdc':'#c4122c';x.fillRect(i*s/12,0,s/12+1,s)}
  x.fillStyle='#f3ebdc';x.fillRect(s*.36,s*.30,s*.28,s*.40);x.strokeStyle='#c4122c';x.lineWidth=6;x.strokeRect(s*.37,s*.31,s*.26,s*.38);
  x.fillStyle='#c4122c';x.textAlign='center';x.textBaseline='middle';x.font='900 58px "Big Shoulders Display",Impact,sans-serif';x.fillText('OPTIX',s/2,s*.44);
  x.font='800 30px "Big Shoulders Display",Impact,sans-serif';x.fillText('POP',s/2,s*.58)};
const cupTex=canvasTex(512,drawCup);cupTex.wrapS=THREE.RepeatWrapping;
neonSigns.push(()=>{const c=cupTex.image;drawCup(c.getContext('2d'),c.width);cupTex.needsUpdate=true});
const cup=new THREE.Mesh(new THREE.CylinderGeometry(.1,.07,.2,32,1,true),new THREE.MeshStandardMaterial({map:cupTex,roughness:.55,side:THREE.DoubleSide,emissive:0x1a0806}));
cup.rotation.y=-Math.PI;held.add(cup);
const cupFill=new THREE.Mesh(new THREE.CircleGeometry(.098,24),new THREE.MeshStandardMaterial({color:0xe8d2a0,roughness:.95}));cupFill.rotation.x=-Math.PI/2;cupFill.position.y=.085;held.add(cupFill);
const KN=95,kern=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.015,1),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.9,emissive:0x3a2a14,flatShading:true}),KN);
{const kc=new THREE.Color();for(let i=0;i<KN;i++){const a=Math.random()*6.283,r=Math.sqrt(Math.random())*.095;
  d.position.set(Math.cos(a)*r,.095+(1-r*r/.009)*.045+Math.random()*.02,Math.sin(a)*r);d.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);d.scale.set(.75+Math.random()*.6,.7+Math.random()*.5,.75+Math.random()*.6);d.updateMatrix();
  kern.setMatrixAt(i,d.matrix);kern.setColorAt(i,kc.setRGB(1,.93-Math.random()*.12,.72-Math.random()*.25))}}
held.add(kern);held.rotation.set(.16,0,.05);
let hasPop=false,popGotT=-9,holdYaw=0;const hDir=new THREE.Vector3();
function updateHeld(t,dt){
  if(!hasPop||ZM.armed){holder.visible=false;return}holder.visible=true;
  camera.getWorldDirection(hDir);const yawNow=Math.atan2(-hDir.x,-hDir.z);
  let dy=yawNow-holdYaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));holdYaw+=dy*(1-Math.exp(-dt*14));
  holder.position.copy(camera.position);holder.rotation.set(0,holdYaw,0);
  const th=Math.tan(camera.fov*Math.PI/360),D=.42;
  /* justo por debajo del borde inferior de la pantalla mirando al frente */
  let y=-th*D-.21;const e=t-popGotT;
  if(e<3.2){const up=e<.5?1-Math.pow(1-e/.5,3):e<2.3?1:1-Math.pow((e-2.3)/.9,2);y+=up*.22}
  held.position.set(Math.min(.17,th*camera.aspect*D*.62),y,-D);
}


function updateLobby(t,dt){
  updateLobbyFX(t,dt);updateMaking(t);updateOffice(t);updateBasement(t,dt);updateSlot(t,dt);updateSoon(t);updateGame(t,dt);updateCans(t,dt);updateGrua(t,dt);
  /* bombillas de la marquesina en cadena */
  for(let i=0;i<bulbPts.length;i++){const on=((i+Math.floor(t*7))%4)!==0;bulbs.setColorAt(i,on?bulbCol.setRGB(2.2,1.7,1.05):bulbCol.setRGB(.25,.18,.12))}
  bulbs.instanceColor.needsUpdate=true;
  /* palomitas que saltan */
  popBurst=Math.max(0,popBurst-dt);const amp=.006+popBurst*.05;
  for(let i=0;i<PC;i++){const ph=pcPh[i]+t*(3+popBurst*6);pcPos[i*3]=pcBase[i*3];pcPos[i*3+1]=pcBase[i*3+1]+Math.max(0,Math.sin(ph))*amp*(i%7===0?3:1);pcPos[i*3+2]=pcBase[i*3+2]}
  pcG.attributes.position.needsUpdate=true;
}
