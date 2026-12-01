/* Salas temáticas: modelos 3D de cada sala, fotos en las paredes, Triángulo Azul, sala Paramnesia y puerta «Próximamente». */
/* ---- modelos 3D (Poly Haven, CC0) en las salas temáticas ---- */
const MDL=n=>'media/models/'+n+'.glb';
function RM(theme,file,u,v,o={}){const r=ROOMS.find(q=>q.theme===theme);if(!r)return;const s=r.s;
  const m=model(MDL(file),Object.assign({},o,{x:s*(CW/2+u),y:FY+(o.y||0),z:r.z0+v,ry:s>0?(o.ry||0):-(o.ry||0)+(o.flip?Math.PI:0),near:o.near||13}));
  if(o.block)r.blocks.push([u-o.block[0]/2,u+o.block[0]/2,v-o.block[1]/2,v+o.block[1]/2]);return m}
const Rf=t=>ROOMS.find(q=>q.theme===t);
/* búnker: cajas militares, munición, bidón, prismáticos y latas */
RM('bunker','wooden-military-crate',5.3,1.0,{ry:Math.PI/2,h:.46,block:[.7,1.4]});
RM('bunker','wooden-crate-02',5.3,1.0,{y:.46,ry:Math.PI/2+.1,h:.45});
RM('bunker','old-military-crate',5.4,6.4,{ry:Math.PI/2,h:.3,block:[.9,1.9]});
RM('bunker','ammo-box',4.4,.75,{ry:.3,h:.18});RM('bunker','ammo-box',4.62,.7,{ry:-.2,h:.18});
RM('bunker','metal-jerrycan-green',4.5,6.75,{ry:.4,h:.5,block:[.4,.4]});
RM('bunker','binoculars',5.45,6.2,{y:.3,ry:1.1,h:.06});
RM('bunker','russian-food-cans-01',5.2,6.7,{y:.3,ry:.5,h:.08});
/* calle: farolas, alcantarilla, boca de riego, cubos y bolsas de basura */
for(const v of[1.2,6.3])RM('street','street-lamp-01',5.3,v,{ry:-Math.PI/2,h:3.55,block:[.4,.4]});
RM('street','water-manhole-cover',3.4,3.0,{h:.07,onload:g=>{Rf('street').mhM=g}});
RM('street','fire-hydrant',5.35,3.0,{ry:-Math.PI/2,h:.75,block:[.5,.6]});
RM('street','metal-trash-can',5.45,4.7,{ry:Math.PI/2,h:.85,block:[.6,1.9]});
RM('street','trashbag',4.85,5.0,{ry:.7,h:.5});RM('street','trashbag',5.0,4.35,{ry:2.1,h:.42});
RM('street','street-rat',4.7,5.5,{ry:2.4,h:.05});
/* Triángulo Azul: lupa, linterna y gafas sobre la mesa de la investigación */
RM('crime','vintage-flashlight',5.35,6.85,{y:.83,ry:-.6,h:.1});
RM('crime','round-spectacles',4.9,6.95,{y:.84,ry:.4,h:.03});
/* capilla: cálices y jarrón sobre el altar, candelabro colgante */
const ALT_PROPS=[RM('chapel','brass-goblets',2.55,6.95,{y:.99,ry:Math.PI,h:.2}),RM('chapel','brass-vase-03',3.45,6.9,{y:.99,h:.22})];
RM('chapel','lantern-chandelier-01',3.0,3.75,{y:CH-1.0,h:1.0});
/* piscina: salvavidas en la pared, chaleco y plantas */
RM('pool','lifebuoy',ROOM_D-.08,1.6,{y:1.35,ry:-Math.PI/2,h:.8});
RM('pool','life-jacket',ROOM_D-.14,2.7,{y:.95,ry:-Math.PI/2,h:.85});

/* feria: botellas en la barra, cesta y farol */
RM('feria','wine-bottles-01',1.9,7.05,{y:1.11,h:.32,onload:g=>{const r=Rf('feria');r.bottles.forEach(b=>b.visible=false);r.bottles.push(g)}});
RM('feria','wine-bottles-01',3.4,7.05,{y:1.11,h:.32,onload:g=>Rf('feria').bottles.push(g)});
RM('feria','wicker-basket-01',3.0,3.2,{y:.9,ry:.5,h:.14});
const FERIA_LANT=RM('feria','lantern-01',4.6,7.0,{y:1.11,h:.32});
/* muebles reales (Poly Haven, CC0) en lugar de las piezas básicas */
for(const v of[3.1,4.6])for(const u of[2.35,3.65])RM('chapel','painted-wooden-bench',u,v,{ry:0,h:.89,tint:.8});
ALT_PROPS.push(RM('chapel','brass-candleholders',3.0,7.12,{y:.99,ry:Math.PI,h:.3}));
RM('pool','outdoor-table-chair-set-01',5.2,1.5,{ry:0,h:.86});RM('pool','outdoor-table-chair-set-01',5.2,6.2,{ry:Math.PI,h:.86});
for(const v of[1.3,6.2]){[[.62,0,.05],[1.27,0,-.08],[1.92,0,.1],[.95,.17,-.12],[1.6,.17,.06]].forEach(([u,y,j],i)=>RM('bunker','cement-bag',u,v+j*.3,{y,ry:Math.PI/2+j,h:.19,tint:.75}))}
{const r=Rf('bunker');if(r&&r.radioG)model(MDL('vintage-radio-transceiver'),{parent:r.radioG,x:0,y:-.13,z:0,h:.32,near:13,onload:()=>{const g=r.radioG;g.children.forEach((c,i)=>{if(c.isMesh){if(i===0)c.material=new THREE.MeshBasicMaterial({visible:false});else c.visible=false}})}})}
RM('bunker','bolt-action-rifle-7-62',5.68,6.4,{y:.3,ry:Math.PI/2,rx:Math.PI/2,h:.07,tint:.85});
RM('bunker','old-gas-mask',1.1,ROOM_LEN-.12,{y:.95,ry:Math.PI,h:.95,tint:.8});
RM('crime','cigarette-pack',5.3,6.5,{y:.8,ry:.6,h:.09});
RM('crime','round-wooden-table-01',5.1,6.7,{h:.8,tint:.7});
RM('feria','round-wooden-table-01',3.0,3.2,{h:.9});
for(const a of[.3,2.4,4.5])RM('feria','bar-chair-round-01',3.0+Math.cos(a)*.98,3.2+Math.sin(a)*.98,{ry:-a-Math.PI/2,h:.75});
/* puerta «Próximamente»: señal, sacos y escalera de obra */
{const D=SOON_DOOR,x=D.s*(CW/2-.45);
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
/* sala del Triángulo Azul: el cartel nuevo preside y un tablero de investigación con hilos rojos */
{const r=ROOMS.find(q=>q.theme==='crime'),s=r.s,X=u=>s*(CW/2+u),Z=v=>r.z0+v;
  const cork=new THREE.Mesh(new THREE.PlaneGeometry(3.9,2.05),new THREE.MeshStandardMaterial({map:canvasTex(256,(x,w)=>{x.fillStyle='#9a6a3e';x.fillRect(0,0,w,w);for(let i=0;i<2600;i++){x.fillStyle=Math.random()<.5?'rgba(70,40,15,.28)':'rgba(220,170,110,.22)';x.fillRect(Math.random()*w,Math.random()*w,2,2)}}),roughness:1}));
  cork.position.set(X(3.0),FY+2.0,Z(ROOM_LEN-.03));cork.rotation.y=Math.PI;scene.add(cork);
  const crFr=new THREE.Mesh(new THREE.BoxGeometry(4.02,2.17,.04),picFrameM);crFr.position.set(X(3.0),FY+2.0,Z(ROOM_LEN-.01));scene.add(crFr);
  const TA=[['ta-agente','El agente'],['ta-vidente','La vidente'],['ta-nucleo','«El Núcleo»'],['ta-pitonisa','La pitonisa'],['ta-triangulo','El gesto del triángulo'],['ta-policia','El inspector'],['ta-neon','El Triángulo Azul'],
    ['ta-apuntando','A punto de disparar'],['ta-reportero','Canal 12 en directo'],['ta-camara','El cámara'],['ta-pelirroja','La testigo'],['ta-mesa','La reunión'],['ta-policia-bn','Sin comentarios']];
  const pins=[];
  TA.forEach(([n,cap],i)=>{const row=i<7?0:1,col=row?i-7:i,cols=row?6:7,u=3.0+(col-(cols-1)/2)*.52*(s<0?1:-1)*-1;
    const g=wallPhoto({x:X(u),y:FY+2.47-row*.92+(Math.random()-.5)*.06,z:Z(ROOM_LEN-.05),ry:Math.PI,name:n,h:.4,maxW:.44,style:'polaroid',rz:(Math.random()-.5)*.16,cap:'🔎 El Triángulo Azul · '+cap,label:'examinar la foto'});
    g.updateMatrixWorld();pins.push(g.userData.pin.getWorldPosition(new THREE.Vector3()))});
  const segs=[];[[0,8],[1,4],[4,9],[2,10],[3,11],[5,12],[6,4],[7,1],[9,12],[10,5]].forEach(([a,b])=>{if(pins[a]&&pins[b])segs.push(pins[a],pins[b])});
  const sg=new THREE.BufferGeometry().setFromPoints(segs);scene.add(new THREE.LineSegments(sg,new THREE.LineBasicMaterial({color:0xd0202e})));
  wallPhoto({x:X(5.15),y:FY+2.05,z:Z(.05),ry:0,name:'ta-pixel',h:1.15,cap:'👾 El Triángulo Azul, versión píxel',label:'ver el cartel píxel'})}

/* ===== Sala PARAMNESIA: luz roja, verde y azul, y un maletín negro en el centro ===== */
const PR=ROOMS.find(r=>r.theme==='para'),PZ0=PR.z0,PZ1=PR.z1,PX0=-(CW/2+ROOM_D),PX1=-CW/2,PRH=CH,PCX=-(CW/2+3.4),PCZ=PZ0+3.75;
const paraG=new THREE.Group();scene.add(paraG);
{/* tubos de neón rojo, verde y azul */
  const tube=(col,x,z,ry)=>{const m=new THREE.MeshBasicMaterial({toneMapped:false});m.color.setRGB(...col);const t=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,2.6,8),m);t.position.set(x,FY+1.55,z);paraG.add(t);
    const g=new THREE.Mesh(new THREE.PlaneGeometry(1.3,3.2),new THREE.MeshBasicMaterial({map:glowTex,color:new THREE.Color(col[0]/3,col[1]/3,col[2]/3),transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false}));g.position.set(x,FY+1.55,z);g.rotation.y=ry;paraG.add(g)};
  tube([3,.2,.3],PX0+.06,PZ0+.8,Math.PI/2);tube([.3,.5,3],PX0+.06,PZ1-.8,Math.PI/2);tube([.3,3,.5],-(CW/2+2.6),PZ0+.06,0);tube([3,.2,.3],-(CW/2+5.2),PZ1-.06,Math.PI);
  paraG.userData.pools=[[2.2,.25,.35],[.25,2.2,.5],[.3,.5,2.4]].map(c=>{const m=new THREE.Mesh(new THREE.CircleGeometry(1.5,36),new THREE.MeshBasicMaterial({map:glowTex,color:new THREE.Color(c[0]*.35,c[1]*.35,c[2]*.35),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));
    m.rotation.x=-Math.PI/2;m.position.y=FY+.007;paraG.add(m);return m});
  /* fotos */
  wallPhoto({x:PX0+.06,y:FY+1.85,z:PCZ,ry:Math.PI/2,name:'pa-principal',h:1.65,cap:'🌀 Paramnesia',label:'ver la foto de Paramnesia'});
  wallPhoto({x:-(CW/2+4.3),y:FY+1.9,z:PZ0+.06,ry:0,name:'pa-maletin',h:.95,cap:'💼 Paramnesia · el maletín',label:'ver la foto'});
  wallPhoto({x:-(CW/2+1.5),y:FY+1.9,z:PZ0+.06,ry:0,name:'pa-manos',h:.95,cap:'🖐️ Paramnesia · las manos',label:'ver la foto'});
  wallPhoto({x:-(CW/2+3.6),y:FY+1.9,z:PZ1-.06,ry:Math.PI,name:'pa-abriendo',h:.95,cap:'💼 Paramnesia · ¿qué hay dentro?',label:'ver la foto'})}
/* pedestal, foco cenital y maletín */
const caseG=new THREE.Group();caseG.position.set(PCX,FY,PCZ);paraG.add(caseG);
const leather=new THREE.MeshStandardMaterial({color:0x2e1a10,roughness:.35,metalness:.15}),goldM=new THREE.MeshStandardMaterial({color:0xd4a840,roughness:.25,metalness:.95});
{const ped=new THREE.Mesh(new THREE.BoxGeometry(.95,.92,.75),new THREE.MeshStandardMaterial({color:0x101012,roughness:.6}));ped.position.y=.46;caseG.add(ped);
  const edge=new THREE.MeshBasicMaterial({toneMapped:false});edge.color.setRGB(1.6,1.6,1.8);for(const [w,d,x,z] of[[.97,.012,0,.38],[.97,.012,0,-.38],[.012,.77,.48,0],[.012,.77,-.48,0]]){const e1=new THREE.Mesh(new THREE.BoxGeometry(w,.012,d),edge);e1.position.set(x,.916,z);caseG.add(e1)}
  const cone=new THREE.Mesh(new THREE.ConeGeometry(.9,PRH-.95,32,1,true),new THREE.MeshBasicMaterial({color:0xfff6e8,transparent:true,opacity:.028,blending:THREE.AdditiveBlending,depthWrite:false}));cone.position.y=.95+(PRH-.95)/2;caseG.add(cone);
  const pool=new THREE.Mesh(new THREE.CircleGeometry(1.1,32),new THREE.MeshBasicMaterial({map:glowTex,color:0xfff2dc,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));pool.rotation.x=-Math.PI/2;pool.position.y=.006;caseG.add(pool);
  const lampH=new THREE.Mesh(new THREE.CylinderGeometry(.12,.18,.2,16),new THREE.MeshStandardMaterial({color:0x111111}));lampH.position.y=PRH-.1;caseG.add(lampH);
  const blob=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.3),aoMat(softRect,.6));blob.rotation.x=-Math.PI/2;blob.position.y=.004;caseG.add(blob)}
const brief=new THREE.Group();brief.position.y=.92;brief.rotation.y=.35;caseG.add(brief);
const cBase=new THREE.Mesh(new THREE.BoxGeometry(.66,.1,.46),leather);cBase.position.y=.05;brief.add(cBase);
const cInside=new THREE.Mesh(new THREE.PlaneGeometry(.6,.4),new THREE.MeshBasicMaterial({color:0x3a0a12}));cInside.rotation.x=-Math.PI/2;cInside.position.y=.101;brief.add(cInside);
const lidPiv=new THREE.Group();lidPiv.position.set(0,.1,-.23);brief.add(lidPiv);
const cLid=new THREE.Mesh(new THREE.BoxGeometry(.66,.07,.46),leather);cLid.position.set(0,.035,.23);lidPiv.add(cLid);
for(const sx of[-.2,.2]){const l=new THREE.Mesh(new THREE.BoxGeometry(.06,.035,.02),goldM);l.position.set(sx,-.01,.465);lidPiv.add(l);const l2=l.clone();l2.position.set(sx,.06,.235);brief.add(l2)}
{const hnd=new THREE.Mesh(new THREE.TorusGeometry(.07,.014,8,16,Math.PI),leather);hnd.position.set(0,.05,.26);hnd.rotation.x=Math.PI/2;hnd.rotation.y=Math.PI;brief.add(hnd)}
/* dentro: luz dorada y un reloj de bolsillo que va hacia atrás */
const caseGlow=new THREE.Mesh(new THREE.PlaneGeometry(.62,.42),new THREE.MeshBasicMaterial({map:glowTex,color:0xffc860,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));caseGlow.rotation.x=-Math.PI/2;caseGlow.position.y=.105;brief.add(caseGlow);
const caseRay=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffd280,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));caseRay.scale.set(1.4,1.4,1);caseRay.position.y=.35;brief.add(caseRay);
const watch=new THREE.Group();watch.position.y=.14;brief.add(watch);
{const body=new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,.022,28),goldM);body.rotation.x=Math.PI/2;watch.add(body);
  const face=new THREE.Mesh(new THREE.CircleGeometry(.066,28),new THREE.MeshBasicMaterial({map:canvasTex(128,(x,w)=>{x.fillStyle='#f4ecd8';x.beginPath();x.arc(64,64,62,0,7);x.fill();x.fillStyle='#2a1a10';x.font='700 15px Georgia,serif';x.textAlign='center';x.textBaseline='middle';
    for(let i=1;i<=12;i++){const a=i/12*Math.PI*2-Math.PI/2;x.fillText(String(13-i),64+Math.cos(a)*48,64+Math.sin(a)*48)}}),toneMapped:false}));face.position.z=.012;watch.add(face);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.02,.006,6,12),goldM);ring.position.y=.09;watch.add(ring);
  const handM=new THREE.MeshBasicMaterial({color:0x1a0a08});const hM=new THREE.Mesh(new THREE.BoxGeometry(.006,.05,.002),handM);hM.geometry.translate(0,.025,0);hM.position.z=.014;watch.add(hM);
  const hH=new THREE.Mesh(new THREE.BoxGeometry(.008,.034,.002),handM);hH.geometry.translate(0,.017,0);hH.position.z=.015;watch.add(hH);watch.userData={hM,hH}}
watch.visible=false;
/* reloj de bolsillo de verdad (Poly Haven) dentro del maletín */
model('media/models/vintage-pocket-watch.glb',{parent:watch,x:0,y:-.075,z:0,h:.16,near:14,onload:()=>watch.children.forEach(c=>{if(!c.isGroup)c.visible=false})});
const PARA={open:false,k:0,first:true,t:0};try{PARA.first=!localStorage.getItem('optix-maletin')}catch(e){}
const PARA_MSGS=['⌚ Un reloj que va hacia atrás… ¿no habías estado ya aquí?','⌚ Las agujas retroceden. Esto ya lo has vivido.','⌚ Tic, tac… al revés. Tienes la sensación de haber abierto este maletín antes.','⌚ Paramnesia: recordar lo que todavía no ha pasado.'];let paraMi=0;
regAct('para-case','abrir el maletín',[cBase,cLid],()=>{PARA.open=!PARA.open;ACTION_LABEL['para-case']=PARA.open?'cerrar el maletín':'abrir el maletín';
  noiseHit(2600,'bandpass',.05,.3);later(90,()=>noiseHit(2400,'bandpass',.05,.3));
  if(PARA.open){watch.visible=true;sweepTone(110,220,1.6,.05,'sine');later(500,()=>toast(PARA_MSGS[paraMi++%PARA_MSGS.length]));
    if(PARA.first){PARA.first=false;try{localStorage.setItem('optix-maletin','1')}catch(e){}later(2600,()=>{album['pa-maletin']=(album['pa-maletin']||0)+1;saveAlbum();toast('💼 Dentro había algo más: un cromo de Paramnesia para tu álbum')})}}
  else{noiseHit(300,'lowpass',.25,.3);toast('🔒 Mejor cerrarlo. Por si acaso.')}});
function updatePara(t,dt){if(camera.position.z<PZ0-9||camera.position.z>PZ1+9||camera.position.y<FY-1)return;
  PARA.k+=((PARA.open?1:0)-PARA.k)*(1-Math.exp(-dt*3));const k=PARA.k;
  lidPiv.rotation.x=-k*1.85;caseGlow.material.opacity=.9*k;caseRay.material.opacity=.45*k*(0.8+.2*Math.sin(t*6));
  watch.position.y=.14+k*.2+Math.sin(t*1.6)*.015*k;watch.rotation.y=t*.6;watch.rotation.x=-.3*k;if(k<.02&&!PARA.open)watch.visible=false;
  watch.userData.hM.rotation.z=t*2.2;watch.userData.hH.rotation.z=t*.18;
  paraG.userData.pools.forEach((m,i)=>{const a=t*.23+i*2.1,rr=1.0+.3*Math.sin(t*.4+i);m.position.x=PCX+Math.cos(a)*rr*1.2;m.position.z=PCZ+Math.sin(a)*rr;m.material.opacity=.55+.25*k*Math.sin(t*5+i*2)})}

/* puerta «Próximamente» en el pasillo: tapiada con tablones */
{const D=SOON_DOOR,x0=D.s*CW/2;
  const back=new THREE.Mesh(new THREE.PlaneGeometry(DOOR_W,DOOR_H),new THREE.MeshBasicMaterial({color:0x020101}));back.rotation.y=-D.s*Math.PI/2;back.position.set(x0+D.s*.3,FY+DOOR_H/2,D.dzc);scene.add(back);
  const pw=[.86,.84,.86];let z=D.dz0+.02;pw.forEach((w,i)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.03,DOOR_H-.08,w),plyM);b.position.set(x0+D.s*.06,FY+(DOOR_H-.08)/2+.02,z+w/2);b.rotation.x=(i-1)*.006;scene.add(b);z+=w+.02});
  for(const [y,a] of[[.7,.28],[2.25,-.26]]){const b=new THREE.Mesh(new THREE.BoxGeometry(.04,.12,DOOR_W+.1),new THREE.MeshStandardMaterial({map:plyT,roughness:.9,color:0x8a6a4a}));b.position.set(x0-D.s*.02,FY+y,D.dzc);b.rotation.x=a;scene.add(b)}
  for(const a of[.85,-.85]){const t=new THREE.Mesh(new THREE.PlaneGeometry(3.2,.13),tapeM);t.position.set(x0-D.s*.05-(a>0?0:D.s*.006),FY+1.5,D.dzc);t.rotation.set(0,-D.s*Math.PI/2,a);scene.add(t)}
  const sg=neonSign('PRÓXIMAMENTE',2.4,.4,'#ffb43a','rgba(255,150,40,.55)');sg.rotation.y=-D.s*Math.PI/2;sg.position.set(x0-D.s*.03,FY+3.58,D.dzc);scene.add(sg);
  const hitP=new THREE.Mesh(new THREE.BoxGeometry(.1,DOOR_H,DOOR_W),new THREE.MeshBasicMaterial({visible:false}));hitP.position.set(x0,FY+DOOR_H/2,D.dzc);scene.add(hitP);
  regAct('soon-room','sala nueva: próximamente',[hitP],()=>{toast('🚧 Próximamente: una nueva sala del Universo Optix');if(AU.on)[0,180,360].forEach(d=>setTimeout(()=>noiseHit(160,'lowpass',.18,.4),d))})}
