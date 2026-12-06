/* Ampliación del sótano: dos zonas nuevas que se abren con puntos (el Archivo de bobinas al este y la Sala de calderas
   al oeste), cada una con su ventaja; la reja que te encierra durante la partida; rutas de los zombis por las puertas
   de las salas; y los golpes detrás del logo del vestíbulo para que la gente descubra que ahí abajo pasa algo. */
const AZ0=BMID-1.2,AZ1=BMID+2.2,AX1=BW/2+6,KZ0=BMID-1.2,KZ1=BMID+2.2,KX0=-BW/2-6;
/* ---------- ARCHIVO DE BOBINAS (este) ---------- */
zRoom(BW/2,AX1,AZ0,AZ1,0x5a5a62);
bwall(AZ1-AZ0,BH,AX1,BASE_Y+BH/2,(AZ0+AZ1)/2,-Math.PI/2,0x7a7a88);bwall(AX1-BW/2,BH,(BW/2+AX1)/2,BASE_Y+BH/2,AZ0,0,0x7a7a88);bwall(AX1-BW/2,BH,(BW/2+AX1)/2,BASE_Y+BH/2,AZ1,Math.PI,0x7a7a88);
{const a=ADZ-.55-AZ0,b=AZ1-(ADZ+.55);bwall(a,BH,BW/2+.01,BASE_Y+BH/2,AZ0+a/2,Math.PI/2,0x7a7a88);bwall(b,BH,BW/2+.01,BASE_Y+BH/2,AZ1-b/2,Math.PI/2,0x7a7a88);bwall(1.1,BH-2.15,BW/2+.01,BASE_Y+2.15+(BH-2.15)/2,ADZ,Math.PI/2,0x7a7a88)}
/* estanterías metálicas llenas de latas de película, a lo largo de las dos paredes largas (instanciadas: pocas llamadas de dibujo) */
{const shM=bm({color:0x3a3c40}),canM=new THREE.MeshBasicMaterial({color:0x6e685c}),canM2=new THREE.MeshBasicMaterial({color:0x6a3a2a});canM.color.convertSRGBToLinear();canM2.color.convertSRGBToLinear();
  const L=AX1-BW/2-1.2,cx=(BW/2+.9+AX1-.3)/2,canG=new THREE.CylinderGeometry(.14,.14,.045,14);
  const pos=[];for(const [zz,sd] of[[AZ0+.25,1],[AZ1-.25,-1]]){for(let i=0;i<4;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(L,.035,.42),shM);s.position.set(cx,BASE_Y+.35+i*.62,zz);bsG.add(s)}
    for(const ex of[-L/2,0,L/2]){const p=new THREE.Mesh(new THREE.BoxGeometry(.05,2.3,.05),shM);p.position.set(cx+ex,BASE_Y+1.15,zz+sd*.18);bsG.add(p)}
    for(let i=0;i<4;i++)for(let k=0;k<Math.floor(L/.38);k++){if(Math.random()<.18)continue;const n=1+(Math.random()*4|0);for(let h=0;h<n;h++)pos.push([cx-L/2+.2+k*.38+(Math.random()-.5)*.04,BASE_Y+.39+i*.62+h*.052,zz+(Math.random()-.5)*.06,Math.random()<.3])}}
  for(const rojo of[false,true]){const P2=pos.filter(p=>p[3]===rojo);const im=new THREE.InstancedMesh(canG,rojo?canM2:canM,P2.length);const o=new THREE.Object3D();P2.forEach((p,i)=>{o.position.set(p[0],p[1],p[2]);o.rotation.set(0,Math.random()*3,0);o.updateMatrix();im.setMatrixAt(i,o.matrix)});bsG.add(im)}
  BS_BLOCKS.push([BW/2+.6,AX1,AZ0,AZ0+.55],[BW/2+.6,AX1,AZ1-.55,AZ1]);
  /* latas tiradas por el suelo y una bobina desenrollada */
  for(let i=0;i<7;i++){const c=new THREE.Mesh(canG,canM);c.position.set(BW/2+1.4+Math.random()*3.6,BASE_Y+.03,AZ0+.9+Math.random()*1.6);c.rotation.set(Math.random()<.4?Math.PI/2:0,Math.random()*3,0);bsG.add(c)}
  const film=new THREE.Mesh(new THREE.PlaneGeometry(2.6,.06),new THREE.MeshBasicMaterial({color:0x1a1410,side:THREE.DoubleSide}));film.rotation.x=-Math.PI/2;film.rotation.z=.5;film.position.set(BW/2+3,BASE_Y+.006,(AZ0+AZ1)/2+.2);bsG.add(film)}
/* máquina de café de rodaje (ventaja: recargas el doble de rápido) al fondo */
{const g=new THREE.Group();g.position.set(AX1-.42,BASE_Y,AZ1-1.05);g.rotation.y=-Math.PI/2;bsG.add(g);
  const b=new THREE.Mesh(new THREE.BoxGeometry(.85,1.9,.6),bm({color:0x4a2a16}));b.position.y=.95;g.add(b);
  const win=new THREE.Mesh(new THREE.PlaneGeometry(.6,.7),new THREE.MeshBasicMaterial({toneMapped:false,map:bsTex(256,(x,w)=>{x.fillStyle='#140a04';x.fillRect(0,0,w,w);x.fillStyle='#ffb347';x.font='900 46px "Big Shoulders Display",Impact,sans-serif';x.textAlign='center';x.fillText('CAFÉ',w/2,70);x.font='800 30px "Big Shoulders Display",Impact,sans-serif';x.fillText('DE RODAJE',w/2,108);
    for(let k=0;k<3;k++){x.fillStyle='#e8e0d0';x.fillRect(48+k*60,140,40,52);x.fillStyle='#5a2e10';x.fillRect(52+k*60,150,32,10)}x.fillStyle='#ffb347';x.font='700 22px "Instrument Sans",sans-serif';x.fillText('recarga ×2',w/2,232)})}));
  win.material.color.setRGB(1.5,1.4,1.3);win.position.set(0,1.2,.305);g.add(win);
  const ns=neonSign('CAFÉ',.8,.24,'#ffb347','rgba(255,170,60,.6)');ns.position.set(0,2.1,0);g.add(ns);
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffa040,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.35}));gl.scale.set(1.6,2,1);gl.position.set(0,1.1,.45);g.add(gl);
  BS_BLOCKS.push([AX1-.75,AX1,AZ1-1.55,AZ1-.55])}
/* ---------- SALA DE CALDERAS (oeste) ---------- */
zRoom(KX0,-BW/2,KZ0,KZ1,0x5a4a3e);
bwall(KZ1-KZ0,BH,KX0,BASE_Y+BH/2,(KZ0+KZ1)/2,Math.PI/2,0x8a7466);bwall(-BW/2-KX0,BH,(KX0-BW/2)/2,BASE_Y+BH/2,KZ0,0,0x8a7466);bwall(-BW/2-KX0,BH,(KX0-BW/2)/2,BASE_Y+BH/2,KZ1,Math.PI,0x8a7466);
{const a=KDZ-.55-KZ0,b=KZ1-(KDZ+.55);bwall(a,BH,-BW/2-.01,BASE_Y+BH/2,KZ0+a/2,-Math.PI/2,0x8a7466);bwall(b,BH,-BW/2-.01,BASE_Y+BH/2,KZ1-b/2,-Math.PI/2,0x8a7466);bwall(1.1,BH-2.15,-BW/2-.01,BASE_Y+2.15+(BH-2.15)/2,KDZ,-Math.PI/2,0x8a7466)}
const KALD={fire:null,glow:null};
{const iron=bm({color:0x2a2320}),rustM=bm({color:0x6a3a22}),cx=KX0+1.6,cz=(KZ0+KZ1)/2+.3;
  /* caldera grande con su boca de fuego */
  const bo=new THREE.Mesh(new THREE.CylinderGeometry(.95,.95,2.3,24),rustM);bo.rotation.z=Math.PI/2;bo.position.set(cx,BASE_Y+1.15,cz);bsG.add(bo);
  for(const ex of[-1.1,1.1]){const r=new THREE.Mesh(new THREE.CylinderGeometry(.99,.99,.08,24),iron);r.rotation.z=Math.PI/2;r.position.set(cx+ex,BASE_Y+1.15,cz);bsG.add(r)}
  const legs=new THREE.Mesh(new THREE.BoxGeometry(2.2,.3,1.3),iron);legs.position.set(cx,BASE_Y+.15,cz);bsG.add(legs);
  const mouth=new THREE.Mesh(new THREE.CircleGeometry(.36,20),new THREE.MeshBasicMaterial({color:0xff6a1a,toneMapped:false}));mouth.material.color.setRGB(2.4,.9,.2);mouth.position.set(cx+1.16,BASE_Y+1.0,cz);mouth.rotation.y=Math.PI/2;bsG.add(mouth);KALD.fire=mouth;
  const fg=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff7a20,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.55}));fg.scale.set(2.4,2.4,1);fg.position.set(cx+1.3,BASE_Y+1.0,cz);bsG.add(fg);KALD.glow=fg;
  const chim=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,BH-2.0,12),iron);chim.position.set(cx-.6,BASE_Y+2.0+(BH-2.0)/2,cz);bsG.add(chim);
  /* tuberías por el techo y montón de carbón */
  for(const dz of[-.9,-.55,.9]){const p=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,-BW/2-KX0,10),dz<0?rustM:iron);p.rotation.z=Math.PI/2;p.position.set((KX0-BW/2)/2,FY-.45+dz*.1,cz+dz);bsG.add(p)}
  const coal=new THREE.Mesh(new THREE.SphereGeometry(.7,10,6,0,Math.PI*2,0,Math.PI/2),bm({color:0x121010}));coal.scale.set(1.1,.45,.8);coal.position.set(KX0+.85,BASE_Y,KZ0+.75);bsG.add(coal);
  BS_BLOCKS.push([KX0,cx+1.3,cz-1.05,cz+1.05],[KX0,KX0+1.7,KZ0,KZ0+1.35])}
/* el chaleco antibalas en su percha (ventaja: los golpes quitan menos vida) */
{const g=new THREE.Group();g.position.set(-BW/2-1.05,BASE_Y,KZ1-.5);g.rotation.y=Math.PI;bsG.add(g);
  const st=bm({color:0x222222});const pole=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,1.7,8),st);pole.position.y=.85;g.add(pole);const base=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.04,16),st);base.position.y=.02;g.add(base);
  const vest=new THREE.Mesh(new THREE.BoxGeometry(.52,.62,.24),bm({color:0x2e3a2a}));vest.position.y=1.32;g.add(vest);
  for(const sx of[-.16,.16]){const pk=new THREE.Mesh(new THREE.BoxGeometry(.13,.15,.05),bm({color:0x24301f}));pk.position.set(sx,1.2,.13);g.add(pk)}
  const ns=neonSign('CHALECO',.9,.24,'#7dc8ff','rgba(90,170,255,.6)');ns.position.set(0,1.95,0);g.add(ns);
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x60b0ff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.3}));gl.scale.set(1.3,1.6,1);gl.position.set(0,1.3,.2);g.add(gl);
  BS_BLOCKS.push([-BW/2-1.45,-BW/2-.65,KZ1-.9,KZ1])}
/* tablones en las puertas, carteles de tiza con el precio y las luces de cada zona */
zPlankSet(BW/2,ADZ,-Math.PI/2,'archivo');zPlankSet(-BW/2,KDZ,Math.PI/2,'calderas');
wallSign(chalk(['ARCHIVO','1250'],(x,w,h)=>{x.lineWidth=6;x.beginPath();x.arc(w*.5,h*.33,h*.17,0,7);x.stroke();for(let k=0;k<6;k++){const a=k/6*Math.PI*2;x.beginPath();x.arc(w*.5+Math.cos(a)*h*.1,h*.33+Math.sin(a)*h*.1,h*.03,0,7);x.stroke()}},1,.8),BW/2,ADZ+1.0,-Math.PI/2,.62,.5,1.9);
wallSign(chalk(['CALDERAS','1750'],(x,w,h)=>{x.lineWidth=6;x.beginPath();x.moveTo(w*.5,h*.12);x.quadraticCurveTo(w*.66,h*.3,w*.56,h*.46);x.quadraticCurveTo(w*.5,h*.55,w*.44,h*.46);x.quadraticCurveTo(w*.34,h*.3,w*.5,h*.12);x.stroke()},1,.8),-BW/2,KDZ-1.0,Math.PI/2,.62,.5,1.9);
const zArcL=new THREE.PointLight(0xff4030,0,7,1.5),zKalL=new THREE.PointLight(0xff7a20,0,8,1.4);
{let [x,z]=bsLocal((BW/2+AX1)/2,(AZ0+AZ1)/2);zArcL.position.set(x,BASE_Y+2.3,z);[x,z]=bsLocal(KX0+2.6,(KZ0+KZ1)/2);zKalL.position.set(x,BASE_Y+1.4,z);scene.add(zArcL,zKalL)}
Object.assign(BZ_INFO,{archivo:{price:1250,msg:'🎞️ Archivo de bobinas abierto: kilómetros de película… y un café que te pone a mil',light:zArcL,li:.75},
  calderas:{price:1750,msg:'🔥 Sala de calderas abierta: hace un calor de infierno… y hay un chaleco colgado',light:zKalL,li:1.0}});
STATIONS.push({id:'archivo',price:1250,x:BW/2-.85,z:ADZ,label:'Abrir el archivo de bobinas',opens:'archivo'},{id:'calderas',price:1750,x:-BW/2+.85,z:KDZ,label:'Abrir la sala de calderas',opens:'calderas'},
  {id:'cafe',price:2000,x:AX1-1.3,z:AZ1-1.05,label:'Café de rodaje (recargas el doble de rápido)',zone:'archivo',perk:'cafe',msg:'☕ Café de rodaje: recargas el doble de rápido'},
  {id:'chaleco',price:2500,x:-BW/2-1.05,z:KZ1-1.3,label:'Chaleco antibalas (los golpes quitan un tercio menos)',zone:'calderas',perk:'chaleco',msg:'🦺 Chaleco puesto: los golpes te quitan un tercio menos'});
function updateAmpli(t){if(!bsG.visible||!KALD.fire)return;const f=.75+.25*Math.sin(t*9.7)*Math.sin(t*5.3+1);KALD.glow.material.opacity=.4+.2*f;KALD.fire.material.color.setRGB(2.2*f+.3,.8*f,.18)}
/* ---------- RUTAS: para entrar o salir de una sala, primero a su puerta ---------- */
const BROOMS={store:{z:BMID-3.0,s:-1},calderas:{z:KDZ,s:-1},lab:{z:BMID-3.8,s:1},archivo:{z:ADZ,s:1},cine:{cine:true}};
for(const k in BROOMS){const R=BROOMS[k];if(R.cine){R.out=[DXC,BZ0+.8];R.in=[DXC,BZ0-.8]}else{R.out=[R.s*(BW/2-.8),R.z];R.in=[R.s*(BW/2+.8),R.z]}}
function bsRoom(x,z){if(z<BZ0)return'cine';if(x<-BW/2)return z<BMID-1.35?'store':'calderas';if(x>BW/2)return z<BMID-1.4?'lab':'archivo';return null}
function zRuta(z,t){const [zx,zz]=bsLocal(z.x,z.z),[tx,tz]=bsLocal(t[0],t[1]),rz=bsRoom(zx,zz),rt=bsRoom(tx,tz);if(rz===rt)return t;
  /* cerca del hueco de la puerta ya se cruza al otro lado; si no, primero a ponerse delante de la puerta */
  const cerca=R=>Math.hypot(zx-(R.in[0]+R.out[0])/2,zz-(R.in[1]+R.out[1])/2)<.95;
  if(rz){const R=BROOMS[rz];return bsLocal(...(cerca(R)?R.out:R.in))}
  const R=BROOMS[rt];return bsLocal(...(cerca(R)?R.in:R.out))}
/* ---------- LA REJA: te encierra en el sótano mientras dure la partida ---------- */
const REJA={g:new THREE.Group(),y:0,want:0};
{const g=REJA.g;g.position.set(0,BASE_Y,STZ0+.3);bsG.add(g);const m=new THREE.MeshStandardMaterial({color:0x2a2622,metalness:.75,roughness:.45,emissive:0x060404});
  const n=9;for(let i=0;i<n;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,2.5,6),m);b.position.set(-HX+.08+i*(HX*2-.16)/(n-1),1.25,0);g.add(b)}
  for(const y of[.4,1.3,2.2]){const h=new THREE.Mesh(new THREE.BoxGeometry(HX*2,.05,.05),m);h.position.y=y;g.add(h)}
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(.9,.32),bm({map:bsTex(256,(x,w)=>{x.fillStyle='#e6b800';x.fillRect(0,0,w,w);x.fillStyle='#111';x.font='900 64px "Big Shoulders Display",Impact,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('SIN SALIDA',w/2,w/2)})}));sg.scale.y=.36/.32*.9;sg.position.set(0,1.55,-.04);sg.rotation.y=Math.PI;g.add(sg);
  g.visible=false}
function updateReja(dt){const want=ZM.state==='on'?1:0;if(want!==REJA.want){REJA.want=want;
    if(want){toast('🔒 La reja de la escalera se ha cerrado: de aquí solo se sale muerto',4.5);if(AU.on){noiseHit(140,'lowpass',.5,.9,50);setTimeout(()=>{noiseHit(2400,'bandpass',.12,.35);noiseHit(90,'lowpass',.4,.8)},380)}}}
  REJA.y+=(want-REJA.y)*Math.min(1,dt*(want?5:2.5));if(Math.abs(REJA.y-want)<.005)REJA.y=want;REJA.g.visible=REJA.y>.01;REJA.g.position.y=BASE_Y+(1-REJA.y)*2.6}
/* ---------- PISTAS: golpes y gruñidos detrás del logo del vestíbulo hasta que alguien abre la compuerta ---------- */
const LLAMADA={next:40,n:0};
function zmLlamada(t){if(BSM.open||mode!=='explore'||!exploreOn||P.z<LZ0+1||P.z>LZ1||ofIn||mkIn||t<LLAMADA.next)return;
  const w=new THREE.Vector3();trapHole.getWorldPosition(w);const d=Math.hypot(w.x-P.x,w.z-P.z);if(d>15){LLAMADA.next=t+5;return}
  LLAMADA.next=t+30+Math.random()*25;LLAMADA.n++;
  if(AU.on){const rel=((w.x-P.x)*Math.cos(P.yaw)-(w.z-P.z)*Math.sin(P.yaw))/(d||1);for(let i=0;i<3;i++)setTimeout(()=>noiseHit(85,'lowpass',.3,.85,40),i*330);
    setTimeout(()=>sndPlay('zombi',{list:SND.voz.gru.map(i=>'zombi-'+i),g:.55/(1+d*.15),pan:rel*.7,rate:.85}),1100)}
  if(LLAMADA.n===1)toast('🧟 Se oyen golpes detrás del gran logo de Optix…',4.5);
  else if(LLAMADA.n===2)toast('🧟 Algo golpea la pared bajo el logo. ¿Y si lo tocas?',5)}
