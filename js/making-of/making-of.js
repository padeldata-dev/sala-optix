/* «Detrás de las cámaras»: el plató del making of con fotos de rodaje y bloopers. */
/* ---- «Detrás de las cámaras»: plató preparado tras el pasillo en obras (cerrado; se abre con ?obras para probar) ---- */
const MAKING_OPEN=true;
/* Aquí irán las fotos de rodaje y los bloopers: {src:'media/making/xx.webp', pie:'texto'} y {video:'media/making/bloopers.mp4'} */
const MAKING={photos:[],bloopers:null};
/* el plató ya está abierto: fuera tablones, cinta y conos; entrada con su propio rótulo */
if(MAKING_OPEN){soonG.children.forEach(c=>{if(c.material!==jambM&&c!==sVoid)c.visible=false});soonNeon.visible=false;
  const mn=neonSign('DETRÁS DE LAS CÁMARAS',2.7,.38,'#ff3346','rgba(255,40,60,.6)');mn.position.set(0,SH2+.62,.06);soonG.add(mn);

  const cur=new THREE.Mesh(new THREE.PlaneGeometry(SW2,SH2),new THREE.MeshStandardMaterial({map:velvetTex,normalMap:velvetN,color:0x6a0c18,roughness:.85}));cur.position.set(0,SH2/2,.02);soonG.add(cur);
  const g=new THREE.Mesh(new THREE.PlaneGeometry(SW2*1.3,SH2*.9),new THREE.MeshBasicMaterial({map:glowTex,color:0xff4050,transparent:true,opacity:.18,blending:THREE.AdditiveBlending,depthWrite:false}));g.position.set(0,SH2/2,.03);soonG.add(g);
  cur.userData.action='soon';lobbyTargets.push(cur);ACTION_LABEL.soon='entrar: detrás de las cámaras'}
NEON_ZONA='mk';/* todo lo pintado del plató espera a que se entre */
const MX=40,MZ=LZ0+7,MW=10,MD=12,MH=5;
const mkG=new THREE.Group();mkG.position.set(MX,FY,MZ);scene.add(mkG);
const mkFloorT=new THREE.TextureLoader().load('media/tex/floor_concrete.webp');mkFloorT.encoding=THREE.sRGBEncoding;mkFloorT.wrapS=mkFloorT.wrapT=THREE.RepeatWrapping;mkFloorT.repeat.set(4,5);
const mkFloor=new THREE.Mesh(new THREE.PlaneGeometry(MW,MD),new THREE.MeshBasicMaterial({map:mkFloorT}));mkFloor.material.color.setScalar(.42);mkFloor.rotation.x=-Math.PI/2;mkG.add(mkFloor);
const mkWallT=zoneTex('mk',256,(x,w)=>{const g=x.createLinearGradient(0,0,0,w);g.addColorStop(0,'#060405');g.addColorStop(.6,'#151012');g.addColorStop(1,'#241c1e');x.fillStyle=g;x.fillRect(0,0,w,w);
  for(let i=0;i<w;i+=32){x.fillStyle='rgba(255,255,255,.025)';x.fillRect(i,0,2,w)}});
const mkWallM=new THREE.MeshBasicMaterial({map:mkWallT});
[[0,MH/2,-MD/2,0,MW],[0,MH/2,MD/2,Math.PI,MW],[-MW/2,MH/2,0,Math.PI/2,MD],[MW/2,MH/2,0,-Math.PI/2,MD]].forEach(([x,y,z,ry,w])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,MH),mkWallM);m.position.set(x,y,z);m.rotation.y=ry;m.userData.fusion=1;mkG.add(m)});
const mkCeil=new THREE.Mesh(new THREE.PlaneGeometry(MW,MD),new THREE.MeshBasicMaterial({color:0x050304}));mkCeil.rotation.x=Math.PI/2;mkCeil.position.y=MH;mkG.add(mkCeil);
/* cromas verde al fondo con curva */
const mkGreenM=new THREE.MeshBasicMaterial({color:0x2a9a46});mkGreenM.color.setRGB(.17,.62,.29);
const mkGreen=new THREE.Mesh(new THREE.PlaneGeometry(6.5,3.6),mkGreenM);mkGreen.position.set(0,1.8+.25,MD/2-.02);mkGreen.rotation.y=Math.PI;mkG.add(mkGreen);
const mkCyc=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,6.5,16,1,true,Math.PI,Math.PI/2),mkGreenM);mkCyc.rotation.z=Math.PI/2;mkCyc.position.set(0,.5,MD/2-.5);mkCyc.material.side=THREE.DoubleSide;mkG.add(mkCyc);mkGreen.userData.fusion=mkCyc.userData.fusion=1;
const mkGF=new THREE.Mesh(new THREE.PlaneGeometry(6.5,2.2),mkGreenM);mkGF.rotation.x=-Math.PI/2;mkGF.position.set(0,.005,MD/2-1.6);mkG.add(mkGF);mkGF.userData.fusion=1;
const mkSign=neonSign('DETRÁS DE LAS CÁMARAS',5.2,.6,'#ff3346','rgba(255,40,60,.6)');mkSign.position.set(0,4.35,MD/2-.05);mkSign.rotation.y=Math.PI;mkG.add(mkSign);
/* material negro y pie de trípode (lo usa el carrito de la tele) */
const mkBlack=new THREE.MeshStandardMaterial({color:0x111111,roughness:.5,metalness:.5});
function mkStand(x,z,ry,h,fija){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;mkG.add(g);
  for(let i=0;i<3;i++){const l=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.75,6),mkBlack);const a=i/3*Math.PI*2;l.position.set(Math.cos(a)*.2,.33,Math.sin(a)*.2);l.rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5);l.userData.fusion=fija;g.add(l)}
  const p=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,h,8),mkBlack);p.position.y=h/2;p.userData.fusion=fija;g.add(p);return g}
/* luz cenital del set */
const mkPool=new THREE.Mesh(new THREE.CircleGeometry(2.8,40),new THREE.MeshBasicMaterial({color:0xfff0d8,map:glowTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.35}));mkPool.rotation.x=-Math.PI/2;mkPool.position.set(0,.01,MD/2-2.2);mkG.add(mkPool);
/* mesa con claqueta y latas de película */
{const g=new THREE.Group();g.position.set(2.6,0,-1.5);g.rotation.y=-.3;mkG.add(g);const tb=new THREE.Mesh(new THREE.BoxGeometry(1.4,.05,.7),woodMat);tb.position.y=.78;g.add(tb);const tP=[tb];
  for(const sx of[-1,1])for(const sz of[-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(.05,.78,.05),mkBlack);l.position.set(sx*.62,.39,sz*.3);g.add(l);tP.push(l)}
  model('media/models/small-wooden-table-01.glb',{parent:g,x:0,y:0,z:0,h:.8,near:30,when:()=>mkIn,hide:tP});
  const cl=zoneTex('mk',256,(x,w)=>{x.fillStyle='#111';x.fillRect(0,0,w,w);x.fillStyle='#f3ebdc';x.font='800 30px "Big Shoulders Display",Impact,sans-serif';x.fillText('UNIVERSO OPTIX',16,70);x.font='600 22px "Instrument Sans",system-ui';x.fillText('ESCENA  1',16,130);x.fillText('TOMA  1',150,130);x.fillText('DIR. F. PERALTA',16,190)});
  const clap=new THREE.Mesh(new THREE.BoxGeometry(.34,.02,.28),[mkBlack,mkBlack,new THREE.MeshBasicMaterial({map:cl}),mkBlack,mkBlack,mkBlack]);clap.position.set(-.25,.815,0);clap.rotation.y=.2;g.add(clap);
  const st=zoneTex('mk',128,(x,w)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#111':'#f3ebdc';x.beginPath();x.moveTo(i*16,0);x.lineTo(i*16+16,0);x.lineTo(i*16+8,w);x.lineTo(i*16-8,w);x.fill()}});
  const bar=new THREE.Mesh(new THREE.BoxGeometry(.34,.03,.05),[mkBlack,mkBlack,new THREE.MeshBasicMaterial({map:st}),mkBlack,mkBlack,mkBlack]);bar.position.set(-.25,.84,-.13);bar.rotation.set(-.35,.2,0);g.add(bar);
  const canM=new THREE.MeshStandardMaterial({color:0x8a8e92,metalness:.8,roughness:.35});for(let i=0;i<3;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.17,.17,.04,24),canM);c.position.set(.3,.82+i*.042,.05);c.userData.fusion=1;g.add(c)}}
/* corchos con fotos de rodaje (huecos preparados) */
const mkHoles=[];
const holeTex=zoneTex('mk',256,(x,w)=>{x.fillStyle='#f4efe6';x.fillRect(0,0,w,w);x.fillStyle='#2a2224';x.fillRect(16,16,w-32,w*.7);x.fillStyle='rgba(255,255,255,.45)';x.textAlign='center';x.textBaseline='middle';
  x.font='800 30px "Big Shoulders Display",Impact,sans-serif';x.fillText('FOTO DE RODAJE',w/2,w*.36);x.font='600 22px "Instrument Sans",system-ui';x.fillText('próximamente',w/2,w*.48);x.fillStyle='#6a5a50';x.font='600 20px "Instrument Sans",system-ui';x.fillText('Universo Optix',w/2,w*.88)});
for(const sx of[-1,1]){const cork=new THREE.Mesh(new THREE.PlaneGeometry(4.2,2.1));
  const ck=zoneTex('mk',256,(x,w)=>{x.fillStyle='#a87848';x.fillRect(0,0,w,w);for(let i=0;i<1500;i++){x.fillStyle=Math.random()<.5?'rgba(80,50,20,.25)':'rgba(230,190,140,.2)';x.fillRect(Math.random()*w,Math.random()*w,2,2)}});
  cork.material=new THREE.MeshBasicMaterial({map:ck});cork.material.color.setScalar(.8);cork.position.set(sx*(MW/2-.03),2.0,-1.0);cork.rotation.y=-sx*Math.PI/2;mkG.add(cork);
  for(let i=0;i<8;i++){const col=i%4,row=Math.floor(i/4);const p=new THREE.Mesh(new THREE.PlaneGeometry(.78,.78),new THREE.MeshBasicMaterial({map:holeTex}));p.material.color.setScalar(.85);
    p.position.set(sx*(MW/2-.05),2.45-row*.95,-1.0+(col-1.5)*1.0*(-sx));p.rotation.set(0,-sx*Math.PI/2,(Math.random()-.5)*.12);mkG.add(p);mkHoles.push(p)}}
/* monitor para los bloopers */
const mkScrC=document.createElement('canvas');mkScrC.width=256;mkScrC.height=144;const mkScrT=new THREE.CanvasTexture(mkScrC);mkScrT.encoding=THREE.sRGBEncoding;
{const g=mkStand(-3.4,-3.6,.75,1.1,0);const mon=new THREE.Mesh(new THREE.BoxGeometry(1.1,.66,.08),mkBlack);mon.position.y=1.45;g.add(mon);
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(1.0,.56),new THREE.MeshBasicMaterial({map:mkScrT,toneMapped:false}));mkG.userData.scr=scr;scr.position.set(0,1.45,.045);g.add(scr);
  /* tele de tubo sobre un carrito con ruedas (Poly Haven, CC0) en vez del monitor de cajas: la imagen se pone en su pantalla */
  const old=g.children.filter(c=>c!==scr);
  model('media/models/carrito-herramientas.glb',{parent:g,x:0,y:0,z:0,h:.96,near:30,when:()=>mkIn,hide:old,merge:true});
  model('media/models/television-02.glb',{parent:g,x:0,y:.96,z:-.05,h:.55,near:30,when:()=>mkIn,merge:true,onload:()=>{const k=.55/.411;scr.scale.set(.31*k,.235*k/.56,1);scr.position.set(0,.96+.25*k,-.05+.177*k)}})}
function drawMkScreen(t){const x=mkScrC.getContext('2d');const im=x.createImageData(256,144);for(let i=0;i<im.data.length;i+=4){const v=Math.random()*70|0;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255}x.putImageData(im,0,0);
  x.fillStyle='rgba(0,0,0,.55)';x.fillRect(0,48,256,48);x.fillStyle='#ff5c68';x.font='900 30px "Big Shoulders Display",Impact,sans-serif';x.textAlign='center';x.fillText('BLOOPERS',128,78);x.fillStyle='#f3ebdc';x.font='600 13px "Instrument Sans",system-ui';x.fillText('próximamente',128,92);mkScrT.needsUpdate=true}
/* salida de vuelta al vestíbulo */
const mkDoor=new THREE.Mesh(new THREE.PlaneGeometry(1.6,2.6),new THREE.MeshBasicMaterial({map:zoneTex('mk',256,(x,w)=>{x.fillStyle='#3a1a1c';x.fillRect(0,0,w,w);x.strokeStyle='#6a3a3c';x.lineWidth=10;x.strokeRect(20,20,w-40,w-40);x.fillStyle='#c8a050';x.beginPath();x.arc(w*.8,w*.55,10,0,7);x.fill()})}));
mkDoor.position.set(0,1.3,-MD/2+.02);mkG.add(mkDoor);const mkExitS=neonSign('SALIDA',1.0,.26,'#5dff8a','rgba(60,255,120,.5)');mkExitS.position.set(0,2.85,-MD/2+.04);mkG.add(mkExitS);
mkDoor.userData.action='mkexit';lobbyTargets.push(mkDoor);mkExitS.userData.action='mkexit';
const MK_IN=(x,z)=>x>MX-MW/2&&x<MX+MW/2&&z>MZ-MD/2&&z<MZ+MD/2;
function mkWalk(x,z){if(x<MX-MW/2+.4||x>MX+MW/2-.4||z<MZ-MD/2+.4||z>MZ+MD/2-.4)return false;const lx=x-MX,lz=z-MZ;
  /* la mesa de la claqueta y el carrito de la tele */
  if(Math.abs(lx-2.6)<.9&&Math.abs(lz+1.5)<.6)return false;if(Math.hypot(lx+3.4,lz+3.6)<.75)return false;return true}
let mkIn=false;
MAKING.bloopers='media/making/making-of-triangulo.mp4';const mkScr=loopScreen(MAKING.bloopers);let mkSound=false;
MAKING.photos=[['mk-entrada','Rodando en la entrada'],['mk-soldados','Los soldados'],['mk-ladera','Emboscada en la ladera'],['mk-rifle','Tras la hiedra'],['mk-barra','Brindis en la barra'],['mk-rastas','Escopeta en mano'],
  ['mk-boina','El general'],['mk-guion','Lectura en el bosque'],['mk-sacerdote','El sacerdote'],['mk-monitor','El monitor del director'],['mk-objetivo','Objetivo de 50 mm'],['mk-noche','Rodaje nocturno'],
  ['mk-encapuchado','El encapuchado'],['mk-tecnico','Sonido y cámara'],['mk-equipo','El equipo']];
let mkLoaded=false;
function loadMakingPhotos(){if(mkLoaded)return;mkLoaded=true;
  regAct('mk-bloopers','activar el sonido del making of',[mkG.userData.scr],()=>{mkSound=!mkSound;mkScr.v.muted=!mkSound;if(mkSound){mkScr.v.currentTime=0;mkScr.v.play().catch(()=>{})}ACTION_LABEL['mk-bloopers']=mkSound?'silenciar el making of':'activar el sonido del making of';toast(mkSound?'🔊 Making of de El Triángulo Azul':'🔇 Sonido apagado')});
  MAKING.photos.forEach(([n,cap],i)=>{const h=mkHoles[i];if(!h)return;
    const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#f4efe6';x.fillRect(0,0,256,256);
      const tw=228,th=188,k=Math.min(tw/im.width,th/im.height),dw=im.width*k,dh=im.height*k;x.fillStyle='#16100e';x.fillRect(14,14,tw,th);
      x.drawImage(im,14+(tw-dw)/2,14+(th-dh)/2,dw,dh);x.fillStyle='#3a2e2a';x.font='italic 600 19px "Instrument Sans",system-ui';x.textAlign='center';x.fillText(cap,128,234);
      const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;h.material.map=t;h.material.needsUpdate=true};im.src=fotoURL(n);
    regAct('mk'+i,'ver la foto de rodaje',[h],()=>showImg(fotoURL(n),'🎬 '+cap))});
  const last=mkHoles[MAKING.photos.length];if(last){const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#120708';x.fillRect(0,0,256,256);x.drawImage(im,48,30,160,160);
    x.fillStyle='#f3ebdc';x.font='800 22px "Big Shoulders Display",Impact,sans-serif';x.textAlign='center';x.fillText('GRACIAS AL EQUIPO',128,226);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;last.material.map=t;last.material.needsUpdate=true};im.src='media/optix-logo-alpha.webp'}}
/* cambio de sitio: fundido a negro con la cartela del sitio (logo, «Universo Optix» y su nombre). Sin título, fundido corto. */
function fadeCard(title,kick){const f=$('mkFade');f.querySelector('.mft').textContent=title||'';f.querySelector('.mfk').textContent=kick||'Universo Optix';f.classList.toggle('card',!!title)}
function mkFade(cb,title,kick){fadeCard(title,kick);sndPlay('dooropen',{g:.4,rate:.9})||SFX.door();const f=$('mkFade');f.classList.add('on');
  /* el sonido baja durante el fundido y vuelve con el sitio nuevo; con cartela, golpe de claqueta y la sintonía */
  if(AU.on&&AU.ctx){aSet(AU.master.gain,.3,.12);if(title)later(520,()=>{noiseHit(2600,'bandpass',.05,.35);noiseHit(180,'lowpass',.12,.4);optixJingle(.9)})}
  setTimeout(()=>{try{cb()}catch(e){console.error(e)}setTimeout(()=>{if(AU.ctx)aSet(AU.master.gain,AU.on?.9:0,.3);f.classList.remove('on');setTimeout(()=>f.classList.remove('card'),450)},title?1150:120)},460)}
function enterMaking(){track('rodaje');zoneRun('mk');loadMakingPhotos();mkFade(()=>{if(!exploreOn)startExplore();P.x=MX;P.z=MZ-MD/2+1.2;P.y=FY;P.yaw=Math.PI;P.pitch=-.03;P.vx=P.vz=0;mkIn=true},'Detrás de las cámaras','Rodaje · Universo Optix')}
function exitMaking(){mkFade(()=>{P.x=4.55+LDX;P.z=LZ0+1.6;P.y=FY;P.yaw=Math.PI;P.pitch=0;P.vx=P.vz=0;mkIn=false},'Vestíbulo')}
function updateMaking(t){const inMk=MK_IN(camera.position.x,camera.position.z);if(inMk&&!ZDONE.mk)zoneRun('mk');mkScr.set(inMk);if(!inMk){if(mkSound){mkSound=false;mkScr.v.muted=true}return}if(mkG.userData.scr.material.map!==mkScr.tex&&mkScr.v.readyState>=2){mkG.userData.scr.material.map=mkScr.tex;mkG.userData.scr.material.needsUpdate=true}if(Math.floor(t*12)!==mkG.userData.f){mkG.userData.f=Math.floor(t*12);drawMkScreen(t)}}
NEON_ZONA=null;fuseTagged(mkG,'plató');
