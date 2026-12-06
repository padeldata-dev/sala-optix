/* El sótano: compuerta secreta, escalera, pasadizo, atrezo, esqueleto y mesa de laboratorio. */
/* texturas pintadas del sótano: se dibujan la primera vez que el sótano se ve (no al abrir la web) */
const BS_LAZY=[];let bsLazyDone=false;
function bsTex(size,draw,rep){const c=document.createElement('canvas');c.width=c.height=size;const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;
  if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1])}const f=()=>{draw(c.getContext('2d'),size);t.needsUpdate=true};if(bsLazyDone)f();else BS_LAZY.push(f);return t}
function bsLazyRun(){if(bsLazyDone)return;bsLazyDone=true;const L=BS_LAZY.splice(0);for(const f of L){try{f()}catch(e){console.error('sótano',e)}}}
/* ---- el sótano: compuerta secreta bajo el neón de Optix Studio ---- */
const BSM={open:false,below:false,anim:0,first:true,drone:null,nextDrip:0,fog0:null};try{BSM.first=!localStorage.getItem('optix-sotano')}catch(e){}
bigLogo.userData.action='logo';lobbyTargets.push(bigLogo);

/* el trozo de pared bajo el neón: idéntico a la pared; al abrirse se hunde en el suelo */
const trapDoor=new THREE.Mesh(new THREE.PlaneGeometry(TD_W,TD_H),lWallMat);
{const p=trapDoor.geometry.attributes.position,uv=trapDoor.geometry.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)+LW/2)/LW,(p.getY(i)+TD_H/2)/LH);uv.needsUpdate=true}
trapDoor.rotation.y=Math.PI;trapDoor.position.set(0,FY+TD_H/2,LZ1);scene.add(trapDoor);
const trapHole=new THREE.Mesh(new THREE.PlaneGeometry(TD_W,TD_H),new THREE.MeshBasicMaterial({visible:false}));trapHole.rotation.y=Math.PI;trapHole.position.set(0,FY+TD_H/2,LZ1-.05);scene.add(trapHole);
trapHole.userData.action='basement';
const bsRoot=new THREE.Group();bsRoot.position.set(0,0,HZ1+LZ1+CL2);bsRoot.rotation.y=Math.PI;scene.add(bsRoot);
const bsG=new THREE.Group();bsG.visible=false;bsRoot.add(bsG);
/* del mundo a las coordenadas «antiguas» del sótano */
const toB=(x,z)=>[-x,HZ1+LZ1+CL2-z];
/* materiales «horneados» del sótano: la bombilla parpadeante los oscurece a la vez */
const BMATS=[];const bm=(o)=>{const m=new THREE.MeshBasicMaterial(o);m.color.convertSRGBToLinear();m.userData.base=m.color.clone();BMATS.push(m);return m};
const stoneT=new THREE.TextureLoader().load('media/tex/room_stone.webp');stoneT.encoding=THREE.sRGBEncoding;stoneT.wrapS=stoneT.wrapT=THREE.RepeatWrapping;
const stoneF=new THREE.TextureLoader().load('media/tex/floor_stone.webp');stoneF.encoding=THREE.sRGBEncoding;stoneF.wrapS=stoneF.wrapT=THREE.RepeatWrapping;stoneF.repeat.set(4,2.5);
const damp=bsTex(512,(x,w)=>{x.fillStyle='#fff';x.fillRect(0,0,w,w);for(let i=0;i<60;i++){const g=x.createRadialGradient(Math.random()*w,Math.random()*w*.4+w*.6,0,Math.random()*w,w,60+Math.random()*120);g.addColorStop(0,'rgba(40,60,30,.55)');g.addColorStop(1,'rgba(40,60,30,0)');x.fillStyle=g;x.fillRect(0,0,w,w)}
  for(let i=0;i<40;i++){x.strokeStyle=`rgba(30,40,25,${.2+Math.random()*.3})`;x.lineWidth=1+Math.random()*3;const x0=Math.random()*w;x.beginPath();x.moveTo(x0,0);x.lineTo(x0+(Math.random()-.5)*20,Math.random()*w*.7);x.stroke()}});
/* una sola textura de piedra para todas las paredes del sótano: la repetición va en las UV de cada pared (antes cargaba una copia por pared, ~90 MB de GPU) */
let BSTONE=null;function bstone(){if(!BSTONE){BSTONE=new THREE.TextureLoader().load('media/tex/room_stone.webp');BSTONE.encoding=THREE.sRGBEncoding;BSTONE.wrapS=BSTONE.wrapT=THREE.RepeatWrapping}return BSTONE}
function bwall(w,h,x,y,z,ry,tint){if(h===BH){h=BH-.04;y=BASE_Y+h/2}const pg=new THREE.PlaneGeometry(w,h),uv=pg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/2.4,uv.getY(i)*h/2.4);
  const m=new THREE.Mesh(pg,bm({map:bstone(),color:tint||0xb4b4a2,side:THREE.DoubleSide}));
  m.position.set(x,y,z);m.rotation.y=ry;m.userData.fusion=1;bsG.add(m);const d2=new THREE.Mesh(new THREE.PlaneGeometry(w,h),bm({map:damp,transparent:true,opacity:.75,blending:THREE.MultiplyBlending,premultipliedAlpha:true,depthWrite:false}));d2.material.polygonOffset=true;d2.material.polygonOffsetFactor=-2;d2.material.polygonOffsetUnits=-2;d2.position.copy(m.position);d2.rotation.y=ry;d2.translateZ(.02);d2.userData.fusion=1;bsG.add(d2);return m}
const BW=17,BXK=(BW-13)/2,BMID=(BZ0+STZ0)/2,BH=FY-BASE_Y;/* sala principal: 17 m de ancho (antes 13); BXK = lo que se ha separado cada pared lateral */
const bfloor=new THREE.Mesh(new THREE.PlaneGeometry(BW,STZ0-BZ0),bm({map:stoneF,color:0x9a9a88}));bfloor.rotation.x=-Math.PI/2;bfloor.position.set(0,BASE_Y,BMID);bsG.add(bfloor);
const bceil=new THREE.Mesh(new THREE.PlaneGeometry(BW,STZ0-BZ0),bm({color:0x0c0c0a}));bceil.rotation.x=Math.PI/2;bceil.position.set(0,FY-.07,BMID);bsG.add(bceil);
{const a=BW/2-2.5,b=BW/2-1.4;bwall(a,BH,-BW/2+a/2,BASE_Y+BH/2,BZ0,0);bwall(b,BH,BW/2-b/2,BASE_Y+BH/2,BZ0,0);bwall(1.1,BH-2.15,-1.95,BASE_Y+2.15+(BH-2.15)/2,BZ0,0)}/* paredes laterales con sus puertas: oeste (almacén y calderas) y este (laboratorio y archivo) */
const KDZ=BMID-.6,ADZ=BMID+1.3;
function bSide(xw,ry,gaps,tint){let z=BZ0;for(const g of gaps.slice().sort((a,b)=>a-b)){const a=g-.55-z;if(a>.01)bwall(a,BH,xw,BASE_Y+BH/2,z+a/2,ry,tint);bwall(1.1,BH-2.15,xw,BASE_Y+2.15+(BH-2.15)/2,g,ry,tint);z=g+.55}const b=STZ0-z;if(b>.01)bwall(b,BH,xw,BASE_Y+BH/2,z+b/2,ry,tint)}
bSide(-BW/2,Math.PI/2,[BMID-3.0,KDZ]);bSide(BW/2,-Math.PI/2,[BMID-3.8,ADZ]);
for(const sx of[-1,1])bwall(BW/2-HX-.06,BH,sx*(HX+.06+(BW/2-HX-.06)/2),BASE_Y+BH/2,STZ0,Math.PI);
/* hueco de la escalera */
const SL=HZ1+.3-STZ0;bwall(SL,BH,-HX-.06,BASE_Y+BH/2,(STZ0+HZ1+.3)/2,Math.PI/2,0x9a9a88);bwall(SL,BH,HX+.06,BASE_Y+BH/2,(STZ0+HZ1+.3)/2,-Math.PI/2,0x9a9a88);
bwall(HX*2+.12,BH,0,BASE_Y+BH/2,HZ1+.02,Math.PI,0x8a8a78);
/* tramo alto del túnel (detrás de la puerta): paredes, techo y dintel */
{const L=HZ1+CL2-STZ0,zc=(STZ0+HZ1+CL2)/2;
  for(const sx of[-1,1])bwall(L,TD_H+.04,sx*(HX+.06),FY-.04+(TD_H+.04)/2,zc,-sx*Math.PI/2,0x5e5e52);
  const tc=new THREE.Mesh(new THREE.PlaneGeometry(HX*2+.12,L+.04),bm({color:0x070706}));tc.rotation.x=Math.PI/2;tc.position.set(0,FY+TD_H,zc);bsG.add(tc);
  const cf=new THREE.Mesh(new THREE.PlaneGeometry(HX*2+.12,CL2+.02),bm({map:stoneF,color:0x55554a}));cf.rotation.x=-Math.PI/2;cf.position.set(0,FY+.001,HZ1+CL2/2);bsG.add(cf)}
/* pasadizo: dos farolillos rojos casi apagados y telarañas */
const corrLamps=[];
for(const [sx,dz] of[[1,2.2],[-1,5.6]]){const z=HZ1+dz,y=FY+1.75;
  const cage=new THREE.Mesh(new THREE.BoxGeometry(.12,.18,.12),bm({color:0x1a1210}));cage.position.set(sx*(HX-.02),y,z);bsG.add(cage);
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff3020,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.35}));gl.scale.set(1.3,1.3,1);gl.position.set(sx*(HX-.1),y,z);bsG.add(gl);
  const pool=new THREE.Mesh(new THREE.PlaneGeometry(.9,1.6),new THREE.MeshBasicMaterial({color:0xa01810,map:glowTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.18}));pool.rotation.x=-Math.PI/2;pool.position.set(sx*.25,FY+.01,z);bsG.add(pool);
  corrLamps.push({gl,pool,ph:Math.random()*9})}
for(const [sx,dz] of[[-1,1.0],[1,4.0],[-1,7.2]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(.9,.9),new THREE.MeshBasicMaterial({map:webT0(),transparent:true,depthWrite:false,side:THREE.DoubleSide,opacity:.4}));m.scale.setScalar(.75);
  m.position.set(sx*(HX-.2),FY+TD_H-.25,HZ1+dz);m.rotation.set(0,sx>0?-Math.PI/2:Math.PI/2,0);m.rotateX(-.7);bsG.add(m)}
bwall(HX*2+.12,TD_H+.07,0,FY-.07+(TD_H+.07)/2,STZ0,0,0x8a8a78);
const NST=18,stepM=bm({map:new THREE.TextureLoader().load('media/tex/wood.webp'),color:0x6a5040});stepM.map.encoding=THREE.sRGBEncoding;
for(let i=0;i<NST;i++){const z=HZ1-(i+.5)*(HZ1-STZ0)/NST,y=FY-(i+1)*BH/NST;const st=new THREE.Mesh(new THREE.BoxGeometry(HX*2-.04,.06,(HZ1-STZ0)/NST+.02),stepM);st.userData.fusion=1;st.position.set(0,y+.03,z);st.rotation.z=(Math.random()-.5)*.03;bsG.add(st);
  const rs=new THREE.Mesh(new THREE.PlaneGeometry(HX*2-.04,BH/NST),bm({color:0x1a120c}));rs.position.set(0,y+BH/NST/2,z+(HZ1-STZ0)/NST/2);bsG.add(rs)}
const glowDown=new THREE.Mesh(new THREE.PlaneGeometry(HX*2,HZ1-HZ0),new THREE.MeshBasicMaterial({color:0x9a2a10,map:glowTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0}));glowDown.rotation.x=-Math.PI/2;glowDown.position.set(0,FY-1.2,(HZ0+HZ1)/2);bsG.add(glowDown);
function stairY(wx,wz){const [x,z]=toB(wx,wz);if(z>STZ0&&Math.abs(x)<HX)return BASE_Y+Math.max(0,Math.min(1,(z-STZ0)/(HZ1-STZ0)))*BH;return BASE_Y}
let bsStore=false;const BZONES={lab:false,cine:false,archivo:false,calderas:false};
const bsFree=(x,z)=>!BS_BLOCKS.some(b=>x>b[0]&&x<b[1]&&z>b[2]&&z<b[3]);
function baseWalk(wx,wz){const [x,z]=toB(wx,wz);
  /* en plena partida la reja del pie de la escalera está echada: no se sube */
  if(z>STZ0-.05)return Math.abs(x)<HX-.1&&z<HZ1+CL2+.6&&!(ZM.state==='on'&&z>STZ0+.25);
  if(BZONES.archivo&&x>BW/2-.4&&z>AZ0){return((x>BW/2+.35&&x<AX1-.35&&z>AZ0+.35&&z<AZ1-.35)||(Math.abs(z-ADZ)<.42&&x<BW/2+.6))&&bsFree(x,z)}
  if(BZONES.calderas&&x<-BW/2+.4&&z>KZ0){return((x<-BW/2-.35&&x>KX0+.35&&z>KZ0+.35&&z<KZ1-.35)||(Math.abs(z-KDZ)<.42&&x>-BW/2-.6))&&bsFree(x,z)}
  if(BZONES.lab&&x>BW/2-.4){const dz=BMID-3.8;return((x<BW/2+4.2-.35&&z>dz-2.2+.35&&z<dz+2.2-.35)||(Math.abs(z-dz)<.42&&x<BW/2+.6))&&bsFree(x,z)}
  if(BZONES.cine&&z<BZ0+.4){return((x>-4.6+.35&&x<1.8-.35&&z>BZ0-6+.35)||(Math.abs(x+1.95)<.42&&z>BZ0-.6))&&bsFree(x,z)}
  if(bsStore&&x<-BW/2+.4){const dz=BMID-3.0;return(x>-BW/2-3.2+.35&&z>dz-1.5+.35&&z<dz+1.5-.35)||(Math.abs(z-dz)<.42&&x>-BW/2-.6)}
  if(x<-BW/2+.4||x>BW/2-.4||z<BZ0+.4)return false;
  for(const b of BS_BLOCKS)if(x>b[0]&&x<b[1]&&z>b[2]&&z<b[3])return false;return true}
function basementStep(){if(!BSM.open)return;const inHole=Math.abs(P.x)<HX-.08&&P.z>LZ1+.15&&P.z<LZ1+CL2+(HZ1-HZ0);
  if(!BSM.below&&inHole){BSM.below=true;basementMood(true)}else if(BSM.below&&P.z<LZ1+.05){BSM.below=false;basementMood(false)}}
/* atrezo: bombilla, telarañas, proyector viejo, latas de película, cajas, charco */
const bulbY=FY-.9,bulbZ=BMID+.6;
const bulbCord=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.8,4),bm({color:0x111111}));bulbCord.position.set(0,FY-.47,bulbZ);bsG.add(bulbCord);
const bulbMat=new THREE.MeshBasicMaterial({color:0xffc070,toneMapped:false});const bulbB=new THREE.Mesh(new THREE.SphereGeometry(.06,12,10),bulbMat);bulbB.position.set(0,bulbY,bulbZ);bsG.add(bulbB);
const bulbGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffb060,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.6}));bulbGlow.scale.set(2.6,2.6,1);bulbGlow.position.copy(bulbB.position);bsG.add(bulbGlow);
const bulbPool=new THREE.Mesh(new THREE.CircleGeometry(3.2,40),new THREE.MeshBasicMaterial({color:0xffa050,map:glowTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.22}));bulbPool.rotation.x=-Math.PI/2;bulbPool.position.set(0,BASE_Y+.025,bulbZ);bsG.add(bulbPool);
var webTx;function webT0(){return webTx||(webTx=webTex())}
function webTex(){return bsTex(256,(x,w)=>{x.strokeStyle='rgba(235,235,225,.55)';x.lineWidth=1.2;for(let i=0;i<9;i++){const a=i/8*Math.PI/2;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a)*w,Math.sin(a)*w);x.stroke()}
  for(let r=20;r<w;r+=22){x.beginPath();for(let i=0;i<=8;i++){const a=i/8*Math.PI/2,rr=r+(i%2?6:-4);const px=Math.cos(a)*rr,py=Math.sin(a)*rr;i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}})}
const webT=webT0();
[[-BW/2+.02,BZ0+.02,0],[BW/2-.02,BZ0+.02,Math.PI/2],[-BW/2+.02,STZ0-.02,-Math.PI/2],[BW/2-.02,STZ0-.02,Math.PI]].forEach(([x,z,r])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1.4),new THREE.MeshBasicMaterial({map:webT,transparent:true,depthWrite:false,side:THREE.DoubleSide}));
  m.position.set(x+(x<0?.5:-.5),FY-.6,z+(z<BMID?.5:-.5));m.rotation.set(0,r+Math.PI/4,0);m.rotateX(-.6);bsG.add(m)});
const rust=bm({color:0x5a3a28}),dark=bm({color:0x1a1814});
/* proyector antiguo sobre una mesa */
{const g=new THREE.Group();g.position.set(3.6,BASE_Y,BMID+1.2);g.rotation.y=-2.4;bsG.add(g);bsG.userData.projG=g;const tb=new THREE.Mesh(new THREE.BoxGeometry(1.3,.06,.8),bm({color:0x3a2a1c}));tb.position.y=.82;g.add(tb);
  for(const sx of[-1,1])for(const sz of[-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(.06,.82,.06),bm({color:0x2a1c12}));l.position.set(sx*.58,.41,sz*.34);g.add(l)}
  const body=new THREE.Mesh(new THREE.BoxGeometry(.5,.36,.32),rust);body.position.set(0,1.03,0);g.add(body);const lens=new THREE.Mesh(new THREE.CylinderGeometry(.06,.08,.24,14),dark);lens.rotation.z=Math.PI/2;lens.position.set(.36,1.05,0);g.add(lens);
  for(const [x,y] of[[-.12,1.42],[.18,1.36]]){const r=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.04,24),rust);r.rotation.x=Math.PI/2;r.position.set(x,y,0);g.add(r)}
  const strip=new THREE.Mesh(new THREE.PlaneGeometry(.9,.03),dark);strip.position.set(.3,.86,.2);strip.rotation.set(-Math.PI/2,0,.4);g.add(strip)}
const pipe=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,BW,10),rust);pipe.rotation.z=Math.PI/2;pipe.position.set(0,FY-.35,BMID-.4);bsG.add(pipe);
const drop=new THREE.Mesh(new THREE.SphereGeometry(.018,6,6),new THREE.MeshBasicMaterial({color:0x9ab0a8}));drop.position.set(-2.2,FY-.42,BMID-.4);bsG.add(drop);
/* tele vieja con «SEÑAL PERDIDA» */
const lostC=document.createElement('canvas');lostC.width=160;lostC.height=120;const lostT=new THREE.CanvasTexture(lostC);
{const g=new THREE.Group();g.position.set(-3.6,BASE_Y,BZ0+.75);g.rotation.y=.35;bsG.add(g);bsG.userData.tvG=g;const box=new THREE.Mesh(new THREE.BoxGeometry(.7,.55,.5),bm({color:0x2a2420}));box.position.y=.28+.5;g.add(box);
  const st=new THREE.Mesh(new THREE.BoxGeometry(.8,.5,.55),bm({color:0x3a2a1c}));st.position.y=.25;g.add(st);
  const sc=new THREE.Mesh(new THREE.PlaneGeometry(.52,.4),new THREE.MeshBasicMaterial({map:lostT,toneMapped:false}));sc.position.set(-.04,.79,.255);g.add(sc);g.userData.prim=[box,st];g.userData.sc=sc}
/* carteles de proyectos que nunca vieron la luz */
const LOST=[{id:'a3',title:'ANATOLLI 3',sub:'NUNCA ESTRENADA',stamp:'CANCELADA',img:'media/fotos/anatolli-3.webp',full:true,info:'ANATOLLI 3 · El final que nunca llegó a rodarse. Dicen que el guion sigue en algún cajón de este sótano…',big:true},
  {id:'lost:1',title:'EXPEDIENTE 01',sub:'TÍTULO CENSURADO',stamp:'CLASIFICADO',info:'Expediente 01 · Proyecto clasificado. Nadie habla de él.'},
  {id:'lost:2',title:'EXPEDIENTE 02',sub:'RODAJE SUSPENDIDO',stamp:'CLASIFICADO',info:'Expediente 02 · Rodaje suspendido. Las cintas nunca aparecieron.'},
  {id:'lost:3',title:'EXPEDIENTE 03',sub:'¿20??',stamp:'PERDIDA',info:'Expediente 03 · Solo queda este cartel. ¿Quién lo dejó aquí?'}];
function lostPoster(L){const c=document.createElement('canvas');c.width=512;c.height=740;const x=c.getContext('2d');const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;
  const draw=im=>{x.fillStyle='#1a1610';x.fillRect(0,0,512,740);
    if(L.full){if(!im)return;x.filter='grayscale(.8) contrast(1.08) brightness(.82)';x.drawImage(im,0,0,512,740);x.filter='none';t.needsUpdate=true;L.cv=c;return}
    if(im){x.save();x.filter='grayscale(1) sepia(.55) contrast(1.25) brightness(.7)';const ar=im.width/im.height,tr=512/740;let sw=im.width,sh=im.height,ox=0,oy=0;if(ar>tr){sw=im.height*tr;ox=(im.width-sw)/2}else{sh=im.width/tr;oy=(im.height-sh)/2}x.drawImage(im,ox,oy,sw,sh,0,0,512,740);x.restore()}
    else{x.fillStyle='#0c0a08';x.fillRect(30,30,452,520);x.fillStyle='rgba(200,190,160,.1)';x.beginPath();x.arc(256,250,110,0,7);x.fill();x.fillRect(176,330,160,220);
      x.fillStyle='#000';for(let i=0;i<4;i++)x.fillRect(60,600+i*28,300+Math.random()*90,18)}
    const g=x.createLinearGradient(0,400,0,740);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.85)');x.fillStyle=g;x.fillRect(0,400,512,340);
    x.textAlign='center';x.fillStyle='#e8dcc0';x.font='900 84px "Big Shoulders Display",Impact,sans-serif';x.fillText(L.title,256,im?610:200);x.font='700 26px "Instrument Sans",system-ui';x.fillStyle='rgba(232,220,192,.75)';x.fillText(L.sub,256,im?652:244);
    x.save();x.translate(256,im?420:420);x.rotate(-.32);x.strokeStyle='rgba(200,20,30,.85)';x.lineWidth=8;x.strokeRect(-190,-52,380,104);x.fillStyle='rgba(200,20,30,.85)';x.font='900 72px "Big Shoulders Display",Impact,sans-serif';x.fillText(L.stamp,0,26);x.restore();
    for(let i=0;i<900;i++){x.fillStyle=`rgba(${Math.random()<.5?'0,0,0':'230,220,190'},${Math.random()*.25})`;x.fillRect(Math.random()*512,Math.random()*740,1+Math.random()*2,1+Math.random()*2)}
    for(let i=0;i<14;i++){x.strokeStyle=`rgba(230,220,190,${.1+Math.random()*.2})`;x.lineWidth=1;x.beginPath();const sx=Math.random()*512;x.moveTo(sx,0);x.lineTo(sx+(Math.random()-.5)*40,740);x.stroke()}
    x.globalCompositeOperation='destination-out';x.beginPath();x.moveTo(512,0);x.lineTo(430,0);x.lineTo(470,40);x.lineTo(440,70);x.lineTo(512,120);x.fill();x.beginPath();x.moveTo(0,740);x.lineTo(0,650);x.lineTo(40,690);x.lineTo(20,720);x.lineTo(90,740);x.fill();x.globalCompositeOperation='source-over';
    t.needsUpdate=true;L.cv=c};
  const go=()=>{if(L.img){const im=new Image();im.onload=()=>draw(im);im.src=L.img}draw(null)};if(bsLazyDone)go();else BS_LAZY.push(go);return t}
const lostPosters=[];LOST.forEach(L=>ACTION_LABEL[L.id]='¿Qué es esto?');
LOST.forEach((L,i)=>{const w=L.big?1.5:1.0,h=w*740/512;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:lostPoster(L),transparent:true}));m.material.userData.base=new THREE.Color(1,1,1);BMATS.push(m.material);
  if(i===0)m.position.set(0,BASE_Y+1.75,BZ0+.03);else{const sx=i===2?1:-1;m.position.set(sx*(BW/2-.03),BASE_Y+1.6,BMID+(i===3?1.2:-1.2));m.rotation.y=-sx*Math.PI/2;if(i===3){m.position.x=BW/2-.03;m.rotation.y=-Math.PI/2;m.position.z=BMID+1.4}}
  m.rotation.z+=(Math.random()-.5)*.08;bsG.add(m);m.userData.action=L.id;lobbyTargets.push(m);lostPosters.push({m,act:L.id,L});
  if(L.big){for(const sx of[-1,1]){const ch=new THREE.Mesh(new THREE.TorusGeometry(.035,.01,6,10),rust);for(let k=0;k<7;k++){const l2=ch.clone();l2.position.set(sx*(.55-k*.02),BASE_Y+2.65-k*.07,BZ0+.06);l2.rotation.set(0,k%2?Math.PI/2:0,0);bsG.add(l2)}}
    const sp=new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.6),new THREE.MeshBasicMaterial({color:0xb8b0a0,map:glowTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.05}));sp.position.set(0,BASE_Y+1.7,BZ0+.02);bsG.add(sp)}});
const BS_BLOCKS=[[2.8,4.4,BMID+.5,BMID+1.9],[-4.1,-3.1,BZ0,BZ0+1.3]];
function lostInfo(a){const L=LOST.find(l=>l.id===a);if(!L)return;$('cbig').className='cbig';/* la imagen grande se genera solo cuando alguien la mira */if(!L.url&&L.cv)L.url=L.cv.toDataURL('image/jpeg',.86);$('cbigImg').src=L.url||'';$('cbig').hidden=false;toast('🕯️ '+L.info);if(AU.on)noiseHit(220,'lowpass',.8,.35,90)}
/* abrir la compuerta */
function openTrap(){if(BSM.open){toast('🕳️ La compuerta ya está abierta…');return}BSM.open=true;BSM.anim=0;
  if(AU.on){noiseHit(90,'lowpass',1.8,.7);noiseHit(400,'bandpass',1.4,.25,120);setTimeout(()=>noiseHit(60,'lowpass',1.2,.6),900)}
  toast('🕳️ Algo se ha abierto en la pared, bajo el neón…');lobbyTargets.push(trapHole)}
function enterBasement(){bsLazyRun();track('sotano');arsLoad();zgLoad();mkFade(()=>{if(!exploreOn)startExplore();P.x=0;P.z=LZ1+.6;P.y=FY;P.yaw=Math.PI;P.pitch=-.05;P.vx=P.vz=0;BSM.below=true;basementMood(true)},'El sótano','Prohibido el paso')}
function basementMood(on){
  if(!BSM.fog0)BSM.fog0={c:scene.fog.color.clone(),d:scene.fog.density};
  if(on){scene.fog.color.setHex(0x060806);scene.fog.density=.06;
    if(BSM.first){BSM.first=false;try{localStorage.setItem('optix-sotano','1')}catch(e){}addDollars(3);album['maldito-a3']=(album['maldito-a3']||0)+1;saveAlbum();
      setTimeout(()=>toast('💀 Has encontrado el sótano. +3 $ y un cromo maldito para tu álbum'),600)}
    if(AU.on&&AU.ctx&&!BSM.drone){const c=AU.ctx,g=c.createGain();g.gain.value=0;g.connect(AU.master);const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=160;lp.connect(g);
      [[43.6,'sawtooth'],[44.1,'sawtooth'],[65.4,'sine']].forEach(([f,t])=>{const o=c.createOscillator();o.type=t;o.frequency.value=f;const og=c.createGain();og.gain.value=t==='sine'?.6:.25;o.connect(og).connect(lp);o.start()});
      const n=c.createBufferSource();n.buffer=AU.white;n.loop=true;const nf=c.createBiquadFilter();nf.type='bandpass';nf.frequency.value=320;nf.Q.value=.7;const ng=c.createGain();ng.gain.value=.05;n.connect(nf).connect(ng).connect(g);n.start();BSM.drone=g}
    if(BSM.drone)aSet(BSM.drone.gain,.22,.8)}
  else{scene.fog.color.copy(BSM.fog0.c);scene.fog.density=BSM.fog0.d;if(BSM.drone)aSet(BSM.drone.gain,0,.4)}}
let flick=1;
function updateBasement(t,dt){
  bsG.visible=BSM.below||TOUR.zone==='base'||(BSM.open&&Math.hypot(camera.position.x,camera.position.z-LZ1)<16);
  if(bsG.visible&&!bsLazyDone)bsLazyRun();
  if(bsG.visible)corrLamps.forEach(c=>{const f=.55+.45*Math.sin(t*1.7+c.ph)*Math.sin(t*5.3+c.ph*2)+(Math.random()<.03?-.5:0);c.gl.material.opacity=.32*Math.max(.1,f);c.pool.material.opacity=.16*Math.max(.1,f)});
  if(BSM.open&&BSM.anim<1){BSM.anim=Math.min(1,BSM.anim+dt*.55);const e=BSM.anim<.15?0:Math.min(1,(BSM.anim-.15)/.85),k=e*e*(3-2*e);
    trapDoor.position.y=FY+TD_H/2-k*(TD_H+.05);trapDoor.position.z=LZ1+(BSM.anim<.15?Math.abs(Math.sin(t*60))*.008:0);glowDown.material.opacity=.5*k;
    if(BSM.anim>=1)trapDoor.visible=false}
  if(!BSM.below&&TOUR.zone!=='base'&&!(BSM.open&&camera.position.z>LZ1-6))return;
  /* bombilla que parpadea */
  const r=Math.random();flick+=(((r<.04)?.15:(r<.08)?.55:1)-flick)*.5;const k=.75+.25*Math.sin(t*9)*Math.sin(t*2.3);const L=flick*k;
  bulbMat.color.setRGB(2.2*L,1.6*L,.9*L);bulbGlow.material.opacity=.6*L;bulbPool.material.opacity=.22*L;
  /* con la linterna encendida las paredes no siguen el parpadeo de la bombilla (la linterna las ilumina de forma constante) */
  const tc=document.body.classList.contains('torch');BSM.tk=(BSM.tk||0)+((tc?1:0)-(BSM.tk||0))*Math.min(1,dt*4);const Lw=L+(1-L)*.8*BSM.tk;
  BMATS.forEach(m=>m.color.copy(m.userData.base).multiplyScalar(.45+.55*Lw));
  bulbB.position.x=Math.sin(t*.7)*.04;bulbGlow.position.x=bulbB.position.x;
  /* gota que cae del tubo */
  const dp=(t*.55)%1;drop.position.y=FY-.42-dp*dp*(FY-.42-BASE_Y);drop.visible=dp<.97;
  if(BSM.below&&AU.on&&t>BSM.nextDrip){BSM.nextDrip=t+1.818;noiseHit(4200+Math.random()*1500,'bandpass',.03,.18);if(Math.random()<.18)setTimeout(()=>noiseHit(260,'bandpass',1.1,.18,110),400)}
  /* tele: «SEÑAL PERDIDA» */
  if(Math.floor(t*15)%2){const x=lostC.getContext('2d'),im=x.createImageData(160,120);for(let i=0;i<im.data.length;i+=4){const v=Math.random()*110|0;im.data[i]=v*.8;im.data[i+1]=v;im.data[i+2]=v*.8;im.data[i+3]=255}x.putImageData(im,0,0);
    if((t%4)<2.6){x.fillStyle='rgba(0,0,0,.6)';x.fillRect(0,48,160,26);x.fillStyle='#c8e0c0';x.font='700 15px monospace';x.textAlign='center';x.fillText('SEÑAL PERDIDA',80,66)}lostT.needsUpdate=true}}

/* sótano: un esqueleto sentado mirando el cartel de Anatolli 3 */
{const bone=bm({color:0xb8ae94}),wood=bm({color:0x3a2616}),sk=new THREE.Group();sk.position.set(-1.9,BASE_Y,BZ0+2.3);sk.rotation.y=Math.atan2(1.9,-2.3);bsG.add(sk);
  const B=(g,x,y,z,rx,rz)=>{const m=new THREE.Mesh(g,bone);m.position.set(x,y,z);m.rotation.set(rx||0,0,rz||0);sk.add(m);return m};
  /* silla */
  const seat=new THREE.Mesh(new THREE.BoxGeometry(.5,.05,.46),wood);seat.position.y=.46;sk.add(seat);
  for(const sx of[-.21,.21])for(const sz of[-.19,.19]){const l=new THREE.Mesh(new THREE.BoxGeometry(.04,.46,.04),wood);l.position.set(sx,.23,sz);sk.add(l)}
  for(const sx of[-.21,.21]){const p=new THREE.Mesh(new THREE.BoxGeometry(.04,.55,.04),wood);p.position.set(sx,.75,-.2);sk.add(p)}
  const bk=new THREE.Mesh(new THREE.BoxGeometry(.46,.12,.03),wood);bk.position.set(0,.92,-.2);sk.add(bk);
  /* cuerpo */
  B(new THREE.TorusGeometry(.1,.03,6,14),0,.53,-.04,Math.PI/2);              /* pelvis */
  for(let i=0;i<7;i++)B(new THREE.CylinderGeometry(.022,.022,.055,8),0,.6+i*.06,-.1+Math.sin(i*.4)*.02);   /* columna */
  for(let i=0;i<5;i++){const r=B(new THREE.TorusGeometry(.12-i*.008,.011,5,18,Math.PI*1.4),0,.78+i*.06,-.07,Math.PI/2);r.rotation.z=Math.PI*.8}   /* costillas */
  B(new THREE.CylinderGeometry(.012,.012,.32,6),0,1.08,-.08,0,Math.PI/2);   /* clavículas */
  const skull=B(new THREE.SphereGeometry(.105,14,12),0,1.27,-.06);skull.scale.set(.9,1.05,1.05);skull.rotation.x=.35;
  const jaw=B(new THREE.BoxGeometry(.11,.04,.08),0,1.17,.0,.2);
  for(const sx of[-.04,.04]){const e=new THREE.Mesh(new THREE.SphereGeometry(.026,8,6),bm({color:0x050403}));e.position.set(sx,1.29,.04);sk.add(e)}
  for(const sx of[-1,1]){
    B(new THREE.CylinderGeometry(.025,.02,.42,6),sx*.1,.53,.19,Math.PI/2);          /* fémur */
    B(new THREE.CylinderGeometry(.02,.017,.42,6),sx*.11,.26,.4);                     /* tibia */
    B(new THREE.BoxGeometry(.06,.03,.15),sx*.11,.03,.45);                           /* pie */
    B(new THREE.CylinderGeometry(.02,.018,.3,6),sx*.17,.95,-.04,0,sx*.15);          /* húmero */
    B(new THREE.CylinderGeometry(.016,.014,.28,6),sx*.2,.7,.08,-1.1,sx*.1);         /* antebrazo en el regazo */
    B(new THREE.BoxGeometry(.06,.02,.08),sx*.15,.6,.2)}                              /* mano */
  const hit=new THREE.Mesh(new THREE.BoxGeometry(.7,1.4,.8),new THREE.MeshBasicMaterial({visible:false}));hit.position.y=.7;sk.add(hit);
  regAct('bs-skeleton','¿quién es?',[hit],()=>{toast('💀 Lleva aquí desde el último día de rodaje de Anatolli 3. Sigue esperando el estreno.');if(AU.on){noiseHit(900,'bandpass',.08,.25);setTimeout(()=>noiseHit(700,'bandpass',.08,.2),140)}})}
BS_BLOCKS.push([-2.35,-1.45,BZ0+1.85,BZ0+2.75]);
/* mesa de laboratorio (antes, la farola) */
{const lg=new THREE.Group();lg.position.set(-3.3,BASE_Y,BZ0+2.9);lg.rotation.y=.6;bsG.add(lg);const lw=()=>BSM.below||BSM.open||TOUR.on,lm=(f,x,y,z,o)=>model('media/models/'+f+'.glb',Object.assign({parent:lg,x,y,z,near:40,when:lw,tint:.7,merge:true},o));
  lm('metal-office-desk',0,0,0,{h:.76});lm('chemistry-set',-.1,.76,0,{h:.36,ry:Math.PI});lm('industrial-microscope',.5,.76,.05,{h:.46,ry:-.4});lm('bunsen-burner',-.55,.76,.12,{h:.16});lm('retro-multimeter',.25,.76,-.1,{h:.2,ry:.5});
  lm('portable-generator',1.15,0,.15,{h:.55,ry:-.3});
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x50ff90,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.3}));gl.scale.set(1.4,.9,1);gl.position.set(-.1,1.0,0);lg.add(gl)}
BS_BLOCKS.push([-4.3,-2.3,BZ0+2.1,BZ0+3.7]);
{const bw=()=>BSM.below||BSM.open||TOUR.on,bmod=(f,x,z,o)=>model('media/models/'+f+'.glb',Object.assign({parent:bsG,x,y:BASE_Y,z,near:40,when:bw,tint:.6,merge:true},o));
  bmod('wooden-crate-02',5.3+BXK,BZ0+1.0,{ry:.2,h:.45});bmod('wooden-crate-01',5.25+BXK,BZ0+1.05,{y:BASE_Y+.45,ry:-.15,h:.34});bmod('cardboard-box-01',4.4+BXK,BZ0+.75,{ry:.6,h:.34});
  /* proyector de 8 mm sobre mesa redonda y tele de tubo real */
  {const pg=bsG.userData.projG;model('media/models/round-wooden-table-01.glb',{parent:pg,x:0,y:0,z:0,h:.82,near:40,when:bw,tint:.55,onload:()=>pg.children.forEach(c=>{if(c.isMesh)c.visible=false})});
    model('media/models/filmstrip-projector-8mm.glb',{parent:pg,x:0,y:.82,z:0,ry:Math.PI/2,h:.36,near:40,when:bw,tint:.7})}
  {const tg=bsG.userData.tvG;model('media/models/wooden-crate-02.glb',{parent:tg,x:0,y:0,z:0,h:.5,near:40,when:bw,tint:.55,hide:[tg.userData.prim[1]]});
    model('media/models/television-01.glb',{parent:tg,x:0,y:.5,z:0,h:.52,near:40,when:bw,tint:.75,hide:[tg.userData.prim[0]],onload:()=>{const sc=tg.userData.sc;sc.position.set(-.06,.5+.27,.275);sc.scale.set(.85,.85,1)}})}
  bmod('wheelchair-01',-5.3-BXK,BMID+.2,{ry:1.9,h:1.05});bmod('old-tyre',5.9+BXK,BMID-.6,{ry:-1.4,h:.6});
  bmod('mousetrap',-1.3,BZ0+1.6,{ry:.4,h:.025});bmod('street-rat',-1.0,BZ0+1.4,{ry:2.6,h:.05});
  BS_BLOCKS.push([4.6+BXK,6.1+BXK,BZ0,BZ0+1.6],[-5.9-BXK,-4.7-BXK,BMID-.5,BMID+.9])}
/* columnas de piedra en la sala grande: dan estructura y cobertura en las partidas */
{const colM=bm({map:bstone(),color:0xa8a898}),capM=bm({color:0x3a3630});
  for(const [x,z] of[[-4.4,BMID-3.4],[4.4,BMID-3.4],[-4.4,BMID+3.4],[4.4,BMID+3.4]]){const g=new THREE.BoxGeometry(.62,BH-.08,.62),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*.26,uv.getY(i)*BH/2.4);
    const c=new THREE.Mesh(g,colM);c.position.set(x,BASE_Y+(BH-.08)/2,z);c.userData.fusion=1;bsG.add(c);
    for(const y of[.06,BH-.14]){const k=new THREE.Mesh(new THREE.BoxGeometry(.78,.12,.78),capM);k.position.set(x,BASE_Y+y,z);k.userData.fusion=1;bsG.add(k)}
    BS_BLOCKS.push([x-.42,x+.42,z-.42,z+.42])}}
