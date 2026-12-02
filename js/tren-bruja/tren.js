/* El tren de la bruja: atracción de feria en el hueco libre del pasillo (el antiguo «Próximamente»).
   Fuera: fachada con bombillas, rótulo de neón, la bruja saludando y la vagoneta esperando. Cuesta 1 ticket.
   Dentro: unos 80 s por un túnel con escenas de miedo hechas con imágenes y vídeos de Optix, personajes de los vídeos
   como autómatas, la bruja de la escoba y una foto del viaje al final. El túnel está lejos de todo (TRX, TRZ),
   se construye la primera vez que alguien se monta y solo se dibuja mientras vas montado.
   Escenas: TR_ESC (dónde están y qué pasa). Velocidad: trVel(). Sonidos: TRS y tr*(). */
const TREN={on:false,ph:'',s:0,v:0,t:0,shake:0,clack:0,built:false,prev:null,foto:null,snap:false,dentro:false,stopT:0,cam:new THREE.Vector3(),look:new THREE.Vector3(),eventos:[]};
const TRX=0,TRZ=-150;
/* ---------- piezas comunes: vagoneta y bruja ---------- */
const trRed=new THREE.MeshStandardMaterial({color:0x9a1018,roughness:.32,metalness:.2}),trBlack=new THREE.MeshStandardMaterial({color:0x0e0b0c,roughness:.6}),
  trGold=new THREE.MeshStandardMaterial({color:0xd4a640,roughness:.3,metalness:.85,emissive:0x2a1a00});
const trSkullT=canvasTex(256,(x,w)=>{x.fillStyle='#16080a';x.fillRect(0,0,w,w);x.fillStyle='#efe6d2';x.beginPath();x.ellipse(w/2,w*.42,w*.3,w*.28,0,0,7);x.fill();x.fillRect(w*.34,w*.58,w*.32,w*.16);
  x.fillStyle='#16080a';for(const sx of[-1,1]){x.beginPath();x.ellipse(w/2+sx*w*.12,w*.42,w*.08,w*.09,0,0,7);x.fill()}x.beginPath();x.moveTo(w/2,w*.5);x.lineTo(w*.46,w*.58);x.lineTo(w*.54,w*.58);x.fill();
  for(let i=0;i<4;i++)x.fillRect(w*(.36+i*.08),w*.64,w*.03,w*.1);x.strokeStyle='#d4a640';x.lineWidth=10;x.strokeRect(6,6,w-12,w-12)});
function trVagon(){const g=new THREE.Group();const M=(geo,m,x,y,z,rx)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);if(rx)o.rotation.x=rx;g.add(o);return o};
  M(new THREE.BoxGeometry(1.06,.5,1.5),trRed,0,.5,0);
  M(new THREE.BoxGeometry(1.06,.34,.42),trRed,0,.74,.6,-.35);/* morro inclinado */
  const cara=M(new THREE.PlaneGeometry(.42,.32),new THREE.MeshBasicMaterial({map:trSkullT}),0,.74,.83,-.35);
  M(new THREE.BoxGeometry(1.1,.06,1.56),trGold,0,.76,0);M(new THREE.BoxGeometry(1.1,.05,1.56),trGold,0,.27,0);
  M(new THREE.BoxGeometry(.9,.55,.12),trBlack,0,1.02,-.6);M(new THREE.BoxGeometry(.9,.12,.6),trBlack,0,.78,-.3);/* asiento */
  const bar=M(new THREE.CylinderGeometry(.025,.025,.95,10),trGold,0,1.02,.2);bar.rotation.z=Math.PI/2;
  for(const sx of[-1,1]){const p=M(new THREE.CylinderGeometry(.02,.02,.3,8),trGold,sx*.46,.88,.2)}
  const wg=new THREE.CylinderGeometry(.14,.14,.08,14);for(const sx of[-1,1])for(const z of[-.5,.5]){const w=M(wg,trBlack,sx*.5,.16,z);w.rotation.z=Math.PI/2}
  return g}
/* la bruja: cara verde, nariz larga, sombrero de pico, melena, túnica negra y escoba en la mano derecha */
function trBruja(){const g=new THREE.Group(),skin=new THREE.MeshLambertMaterial({color:0x6aa03a,emissive:0x1a3a0a}),robe=new THREE.MeshLambertMaterial({color:0x151018,emissive:0x050308,side:THREE.DoubleSide}),
    hairM=new THREE.MeshLambertMaterial({color:0x3a3a3c,emissive:0x0a0a0a});
  const M=(geo,m,p,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);p.add(o);return o};
  const cuerpo=new THREE.Group();g.add(cuerpo);
  M(new THREE.ConeGeometry(.42,1.25,14,1,true),robe,cuerpo,0,.62,0);M(new THREE.CylinderGeometry(.16,.22,.45,12),robe,cuerpo,0,1.3,0);
  const cab=new THREE.Group();cab.position.set(0,1.68,0);cuerpo.add(cab);
  M(new THREE.SphereGeometry(.16,16,12),skin,cab,0,0,0).scale.set(1,1.12,1);
  const nariz=M(new THREE.ConeGeometry(.035,.18,8),skin,cab,0,-.01,.2);nariz.rotation.x=Math.PI/2+.35;
  M(new THREE.SphereGeometry(.022,8,6),skin,cab,.02,-.02,.24);/* verruga */
  const ojo=new THREE.MeshBasicMaterial({color:0xfff24a,toneMapped:false});for(const sx of[-1,1])M(new THREE.SphereGeometry(.024,8,6),ojo,cab,sx*.06,.04,.14);
  const boca=M(new THREE.BoxGeometry(.11,.018,.02),new THREE.MeshBasicMaterial({color:0x200404}),cab,0,-.09,.145);
  M(new THREE.CylinderGeometry(.34,.34,.025,20),trBlack,cab,0,.13,0);const pico=M(new THREE.ConeGeometry(.17,.5,16),trBlack,cab,0,.4,-.04);pico.rotation.x=-.25;
  for(let i=0;i<9;i++){const a=Math.PI*.45+i/8*Math.PI*1.1,h=M(new THREE.BoxGeometry(.05,.42,.03),hairM,cab,Math.sin(a)*.15,-.17,Math.cos(a)*.15);h.rotation.y=a;h.rotation.z=(Math.random()-.5)*.3}
  const brazo=s=>{const a=new THREE.Group();a.position.set(s*.2,1.45,0);cuerpo.add(a);M(new THREE.CylinderGeometry(.05,.07,.55,8),robe,a,0,-.26,0);M(new THREE.SphereGeometry(.05,8,6),skin,a,0,-.55,0);return a};
  const bI=brazo(-1),bD=brazo(1);bI.rotation.z=-.4;
  const escoba=new THREE.Group();escoba.position.set(0,-.55,0);bD.add(escoba);
  const palo=M(new THREE.CylinderGeometry(.018,.018,1.5,8),new THREE.MeshLambertMaterial({color:0x5a3a1e}),escoba,0,0,0);palo.rotation.x=Math.PI/2;
  M(new THREE.ConeGeometry(.13,.42,10),new THREE.MeshLambertMaterial({color:0xb88a3a,emissive:0x221400}),escoba,0,0,-.85).rotation.x=-Math.PI/2;
  return {g,cuerpo,cab,bI,bD,escoba,boca}}
/* ---------- la entrada, en el hueco libre del pasillo ---------- */
const TRST=(()=>{if(!SOON_DOOR)return null;const D=SOON_DOOR,s=D.s;
  const g=new THREE.Group();g.position.set(s*CW/2,FY,s>0?D.z0:D.z0+ROOM_LEN);g.rotation.y=s>0?0:Math.PI;scene.add(g);
  /* local: u (x) metros hacia dentro de la caseta; v (z) a lo largo del pasillo; la puerta está en v 2,45…5,05 */
  const vc=ROOM_LEN/2,RH=3.6;
  const P=(w,h,m,x,y,z,ry)=>{const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.y=ry||0;g.add(o);return o};
  const murT=canvasTex(512,(x,w)=>{const gr=x.createLinearGradient(0,0,0,w);gr.addColorStop(0,'#1a0a2a');gr.addColorStop(1,'#07030c');x.fillStyle=gr;x.fillRect(0,0,w,w);
    x.fillStyle='#d8f07a';x.shadowColor='#c8ff60';x.shadowBlur=40;x.beginPath();x.arc(w*.62,w*.3,w*.17,0,7);x.fill();x.shadowBlur=0;
    x.fillStyle='#07030c';x.beginPath();x.ellipse(w*.58,w*.33,w*.2,w*.025,-.25,0,7);x.fill();x.beginPath();x.moveTo(w*.56,w*.31);x.lineTo(w*.6,w*.2);x.lineTo(w*.64,w*.3);x.fill();
    x.beginPath();x.arc(w*.6,w*.27,w*.03,0,7);x.fill();
    for(let i=0;i<7;i++){const bx=w*(.1+Math.random()*.8),by=w*(.08+Math.random()*.4),bs=8+Math.random()*10;x.beginPath();x.moveTo(bx-bs*2,by);x.quadraticCurveTo(bx-bs,by-bs,bx,by);x.quadraticCurveTo(bx+bs,by-bs,bx+bs*2,by);x.quadraticCurveTo(bx,by+bs*.6,bx-bs*2,by);x.fill()}
    x.fillStyle='#120818';x.beginPath();x.moveTo(0,w);for(let i=0;i<=10;i++)x.lineTo(i*w/10,w*(.78+Math.sin(i*1.7)*.05));x.lineTo(w,w);x.fill()});
  const wallM=new THREE.MeshStandardMaterial({color:0x2a1438,roughness:.9}),darkM=new THREE.MeshBasicMaterial({color:0x040205});
  P(ROOM_LEN,RH,new THREE.MeshBasicMaterial({map:murT,color:0xbbbbbb}),ROOM_D,RH/2,vc,-Math.PI/2);/* fondo: luna y bruja */
  P(ROOM_D,RH,wallM,ROOM_D/2,RH/2,ROOM_LEN,Math.PI);P(ROOM_D,RH,wallM,ROOM_D/2,RH/2,0,0);
  const fl=P(ROOM_D,ROOM_LEN,new THREE.MeshStandardMaterial({color:0x1c1614,roughness:.95}),ROOM_D/2,.004,vc);fl.rotation.x=-Math.PI/2;
  const ce=P(ROOM_D,ROOM_LEN,darkM,ROOM_D/2,RH,vc);ce.rotation.x=Math.PI/2;
  /* vías */
  const railM=new THREE.MeshStandardMaterial({color:0x9aa0a6,metalness:.85,roughness:.35});
  for(const sx of[-.32,.32]){const r=new THREE.Mesh(new THREE.BoxGeometry(.05,.06,ROOM_LEN-.1),railM);r.position.set(1.5+sx,.05,vc);g.add(r)}
  const slp=new THREE.InstancedMesh(new THREE.BoxGeometry(.9,.04,.12),new THREE.MeshStandardMaterial({color:0x3a2616,roughness:1}),12);
  for(let i=0;i<12;i++){const m=new THREE.Matrix4().makeTranslation(1.5,.02,.3+i*.62);slp.setMatrixAt(i,m)}g.add(slp);
  /* la vagoneta esperando, mirando a las puertas del túnel */
  const cart=trVagon();cart.position.set(1.5,.06,vc);cart.rotation.y=Math.PI;g.add(cart);
  /* puertas batientes del túnel */
  const doorT=canvasTex(256,(x,w)=>{x.fillStyle='#2a0a0e';x.fillRect(0,0,w,w);x.strokeStyle='#5a1a1e';x.lineWidth=6;for(let i=1;i<6;i++){x.beginPath();x.moveTo(0,i*w/6);x.lineTo(w,i*w/6);x.stroke()}
    x.fillStyle='#e8dcc0';x.font='900 34px "Big Shoulders Display",Impact,sans-serif';x.textAlign='center';x.fillText('NO MIRES',w/2,w*.4);x.fillText('ATRÁS',w/2,w*.56);
    x.fillStyle='#a8101a';for(let i=0;i<9;i++){x.fillRect(w*(.1+Math.random()*.8),w*.62,3,8+Math.random()*30)}});
  const hojas=[];for(const sx of[-1,1]){const h=new THREE.Group();h.position.set(1.5+sx*.85,0,.08);g.add(h);
    const d=new THREE.Mesh(new THREE.BoxGeometry(.85,1.9,.05),new THREE.MeshStandardMaterial({map:doorT,roughness:.8}));d.position.set(-sx*.425,1.0,0);h.add(d);hojas.push({h,sx})}
  P(2.2,1.6,new THREE.MeshBasicMaterial({color:0x000000}),1.5,1.0,.03);
  const red=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff2020,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.6}));red.scale.setScalar(1.1);red.position.set(1.5,2.35,.15);g.add(red);
  const bulbR=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),new THREE.MeshBasicMaterial({color:0xff3020,toneMapped:false}));bulbR.position.set(1.5,2.35,.1);g.add(bulbR);
  /* la bruja de la entrada, en su peana junto a la vagoneta */
  const br=trBruja();br.g.position.set(3.1,.35,5.7);br.g.rotation.y=-Math.PI/2-.5;br.g.scale.setScalar(1.05);g.add(br.g);
  const pea=new THREE.Mesh(new THREE.CylinderGeometry(.5,.55,.35,16),trBlack);pea.position.set(3.1,.175,5.7);g.add(pea);
  const brL=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x60ff60,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.35}));brL.scale.set(2.2,2.8,1);brL.position.set(3.1,1.4,5.6);g.add(brL);
  /* fachada hacia el pasillo: paneles pintados, rótulo de neón y marco de bombillas */
  const panT=(txt,sub)=>canvasTex(512,(x,w)=>{const gr=x.createLinearGradient(0,0,0,w);gr.addColorStop(0,'#3a0c4a');gr.addColorStop(1,'#12041a');x.fillStyle=gr;x.fillRect(0,0,w,w);
    x.strokeStyle='#d4a640';x.lineWidth=14;x.strokeRect(10,10,w-20,w-20);x.fillStyle='#c8ff60';x.shadowColor='#a8ff40';x.shadowBlur=30;x.beginPath();x.arc(w*.5,w*.36,w*.2,0,7);x.fill();x.shadowBlur=0;
    x.fillStyle='#12041a';x.beginPath();x.ellipse(w*.48,w*.42,w*.26,w*.03,-.3,0,7);x.fill();x.beginPath();x.moveTo(w*.42,w*.38);x.lineTo(w*.5,w*.22);x.lineTo(w*.56,w*.37);x.fill();x.beginPath();x.arc(w*.49,w*.33,w*.04,0,7);x.fill();
    x.fillStyle='#ffd23a';x.font='900 64px "Big Shoulders Display",Impact,sans-serif';x.textAlign='center';x.fillText(txt,w/2,w*.74);x.fillStyle='#f4ede0';x.font='700 34px "Big Shoulders Display",Impact,sans-serif';x.fillText(sub,w/2,w*.86)});
  const pw=DOOR_V0-.35;P(pw,2.6,new THREE.MeshBasicMaterial({map:panT('¿TE ATREVES?','EL VIAJE MÁS OSCURO'),color:0xcccccc}),-.03,1.55,.2+pw/2,-Math.PI/2);
  P(pw,2.6,new THREE.MeshBasicMaterial({map:panT('1 🎟️','POR VIAJE · TAQUILLA'),color:0xcccccc}),-.03,1.55,ROOM_LEN-.2-pw/2,-Math.PI/2);
  /* el cartel de la atracción sobre la puerta (pintado por Fran), con su marco y un foco que lo baña */
  const CH2=Math.min(1.15,CH-DOOR_H-.06),CW2=CH2*2;
  const cartel=P(CW2,CH2,new THREE.MeshBasicMaterial({map:lazyTex('media/tren-bruja-cartel.webp'),toneMapped:false}),-.05,DOOR_H+.03+CH2/2,vc,-Math.PI/2);cartel.material.color.setScalar(.95);
  const mc=new THREE.Mesh(new THREE.BoxGeometry(.04,CH2+.08,CW2+.08),trGold);mc.position.set(-.01,DOOR_H+.03+CH2/2,vc);g.add(mc);
  const halo=P(CW2*1.4,CH2*1.8,new THREE.MeshBasicMaterial({map:glowTex,color:0xff7040,transparent:true,opacity:.18,blending:THREE.AdditiveBlending,depthWrite:false}),-.06,DOOR_H+.1+CH2/2,vc,-Math.PI/2);
  const NB=34,bulbs=new THREE.InstancedMesh(new THREE.SphereGeometry(.045,8,6),new THREE.MeshBasicMaterial({toneMapped:false}),NB);const m4=new THREE.Matrix4();
  for(let i=0;i<NB;i++){const k=i%(NB/2),lado=i<NB/2?0:1,v=lado?DOOR_V1+.22:DOOR_V0-.22,y=.15+k/(NB/2-1)*(DOOR_H-.2);
    m4.makeTranslation(-.08,y+.1,v);bulbs.setMatrixAt(i,m4);bulbs.setColorAt(i,new THREE.Color(1,.8,.3))}g.add(bulbs);
  /* lo que se pulsa: el hueco de la puerta (desde el pasillo) */
  const hit=new THREE.Mesh(new THREE.BoxGeometry(.1,DOOR_H,DOOR_W),new THREE.MeshBasicMaterial({visible:false}));hit.position.set(-.08,DOOR_H/2,vc);g.add(hit);
  regAct('tren','montar en el tren de la bruja (1 🎟️)',[hit],()=>trSubir());
  g.updateMatrixWorld(true);
  return {g,cart,hojas,bulbs,br,red,bulbR,vc,w:p=>g.localToWorld(p)}})();
/* ---------- el recorrido ---------- */
const TR_PTS=[[0,0,0],[0,-8,0],[1.5,-14,0],[0,-21,0],[-6,-26,0],[-12,-24.5,0],[-14.5,-18,0],[-12.5,-12,0],[-14,-6,0],[-14,3,0],[-12,9,-1.4],[-6,12,-2.4],[0,10.5,-2.0],[4,6,-1.2],[8,.5,-.5],[10.5,-6,0],[10.5,-18,0],[12.5,-24.5,0],[16.5,-21,0],[17.5,-12,0],[17,-4,0]];
let TRC=null,TRL=0,trG=null;const TR_S=[],TR_N=[];/* muestras cada 0,5 m: punto y normal hacia la izquierda */
const TR_ESC={};const trLights={};
function trSample(s){const k=Math.max(0,Math.min(TR_S.length-1,s/.5)),i=Math.floor(k),f=k-i,a=TR_S[i],b=TR_S[Math.min(i+1,TR_S.length-1)];return _trP.copy(a).lerp(b,f)}
const _trP=new THREE.Vector3(),_trQ=new THREE.Vector3(),_trN=new THREE.Vector3();
function trNorm(s){const i=Math.max(0,Math.min(TR_N.length-1,Math.round(s/.5)));return _trN.copy(TR_N[i])}
function trSAt(x,z){let b=0,bd=1e9;TR_S.forEach((p,i)=>{const d=(p.x-x)**2+(p.z-z)**2;if(d<bd){bd=d;b=i}});return b*.5}
/* un punto junto a la vía: lado 1 = izquierda, -1 = derecha; off = metros desde el centro */
function trAt(s,lado,off,y){const p=trSample(s).clone(),n=trNorm(s);return p.addScaledVector(n,lado*off).setY(p.y+(y||0))}
function trFace(o,s,lado){const n=trNorm(s);o.rotation.y=Math.atan2(-lado*n.x,-lado*n.z)}/* mira hacia la vía */
/* ensanches (huecos para las escenas): [s, lado, ancho, largo] */
let TR_ANCHO=[];
function trW(s,lado){let w=1.7;for(const [c,l,W,len] of TR_ANCHO){if(l!==lado)continue;const d=Math.abs(s-c)/(len/2);if(d<1){const k=Math.cos(d*Math.PI/2)**2;w=Math.max(w,1.7+(W-1.7)*k)}}return w}
const trPicM=[];
function trPic(url,h,p,ry,brillo){const m=new THREE.MeshBasicMaterial({map:lazyTex(url),toneMapped:false});m.color.setScalar(brillo===undefined?.55:brillo);
  const nm=(url.match(/fotos\/([^.]+)\./)||[])[1],dim=nm&&FOTO_DIM[nm],a=dim?dim[0]/dim[1]:16/9;
  const o=new THREE.Mesh(new THREE.PlaneGeometry(h*a,h),m);o.position.copy(p);o.rotation.y=ry;trG.add(o);
  const fr=new THREE.Mesh(new THREE.BoxGeometry(h*a+.12,h+.12,.04),trGold);fr.position.z=-.03;o.add(fr);trPicM.push(m);
  if(brillo!==0){const lu=new THREE.Mesh(new THREE.PlaneGeometry(h*a*1.6,h*1.7),new THREE.MeshBasicMaterial({map:glowTex,color:0xffb070,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false}));lu.position.set(0,h*.15,-.02);o.add(lu)}return o}
function trBuild(){if(TREN.built)return;TREN.built=true;bsLazyRun();
  trG=new THREE.Group();trG.position.set(TRX,FY,TRZ);trG.visible=false;scene.add(trG);
  TRC=new THREE.CatmullRomCurve3(TR_PTS.map(p=>new THREE.Vector3(p[0],p[2],p[1])),false,'centripetal');TRL=TRC.getLength();
  const N=Math.ceil(TRL/.5);for(let i=0;i<=N;i++){const u=Math.min(1,i*.5/TRL),p=TRC.getPointAt(u),t=TRC.getTangentAt(u);TR_S.push(p.clone());TR_N.push(new THREE.Vector3(t.z,0,-t.x).normalize())}
  /* escenas: dónde están (por coordenadas del plano) y hacia qué lado se abre su hueco */
  const S=(x,z)=>trSAt(x,z);
  Object.assign(TR_ESC,{gal:S(1,-12),bes:S(-12,-24.5),cap:S(-13.6,-14),hel:S(-14,-2),cai:S(-13,7),cri:S(4,6),enc:S(10.5,-8),bru:S(14,-23.5),fin:S(17.6,-12),fin2:TRL-1.6});
  TR_ANCHO=[[TR_ESC.bes,1,3.6,9],[TR_ESC.cap,-1,3.2,8],[TR_ESC.cri,1,3.2,8],[TR_ESC.bru,-1,3.4,9],[TR_ESC.bru,1,2.6,7],[TR_ESC.fin,1,3,7]];
  /* túnel: paredes, suelo y techo como cintas a lo largo de la vía */
  const wallT=zoneTex('tr',512,(x,w)=>{x.fillStyle='#2a2220';x.fillRect(0,0,w,w);for(let r=0;r<16;r++)for(let c=0;c<8;c++){const o=(r%2)*w/16;const v=30+Math.random()*30;x.fillStyle=`rgb(${v+14},${v},${v-4})`;x.fillRect(c*w/8+o+2,r*w/16+2,w/8-4,w/16-4)}
    for(let i=0;i<30;i++){const gr=x.createRadialGradient(0,0,0,0,0,60);gr.addColorStop(0,'rgba(10,20,8,.5)');gr.addColorStop(1,'rgba(0,0,0,0)');x.save();x.translate(Math.random()*w,Math.random()*w);x.fillStyle=gr;x.fillRect(-60,-60,120,120);x.restore()}
    x.fillStyle='rgba(120,10,10,.5)';for(let i=0;i<6;i++){const X=Math.random()*w,Y=Math.random()*w*.5;for(let k=0;k<6;k++)x.fillRect(X+k*3,Y,2,20+Math.random()*80)}},[1,1]);
  wallT.wrapS=wallT.wrapT=THREE.RepeatWrapping;
  const floorT=zoneTex('tr',256,(x,w)=>{x.fillStyle='#141210';x.fillRect(0,0,w,w);for(let i=0;i<1400;i++){const v=20+Math.random()*40;x.fillStyle=`rgb(${v},${v-2},${v-5})`;x.fillRect(Math.random()*w,Math.random()*w,2+Math.random()*3,2+Math.random()*3)}},[1,1]);
  floorT.wrapS=floorT.wrapT=THREE.RepeatWrapping;
  const cinta=(fa,fb,mat,uK,vK)=>{const P=[],U=[],I=[];TR_S.forEach((p,i)=>{const s=i*.5,n=TR_N[i],a=fa(p,n,s),b=fb(p,n,s);P.push(a.x,a.y,a.z,b.x,b.y,b.z);U.push(s/uK,0,s/uK,vK(a,b))});
    for(let i=0;i<TR_S.length-1;i++){const k=i*2;I.push(k,k+1,k+2,k+1,k+3,k+2)}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));G.setIndex(I);G.computeVertexNormals();
    const m=new THREE.Mesh(G,mat);m.frustumCulled=false;trG.add(m);return m};
  const wM=new THREE.MeshStandardMaterial({map:wallT,roughness:.9,color:0xc8b8b0,side:THREE.DoubleSide});
  const Y0=-.4,Y1=3.1;
  cinta((p,n,s)=>p.clone().addScaledVector(n,trW(s,1)).setY(p.y+Y0),(p,n,s)=>p.clone().addScaledVector(n,trW(s,1)).setY(p.y+Y1),wM,2.6,()=>1);
  cinta((p,n,s)=>p.clone().addScaledVector(n,-trW(s,-1)).setY(p.y+Y0),(p,n,s)=>p.clone().addScaledVector(n,-trW(s,-1)).setY(p.y+Y1),wM,2.6,()=>1);
  cinta((p,n,s)=>p.clone().addScaledVector(n,trW(s,1)).setY(p.y+Y0+.02),(p,n,s)=>p.clone().addScaledVector(n,-trW(s,-1)).setY(p.y+Y0+.02),new THREE.MeshStandardMaterial({map:floorT,roughness:1,side:THREE.DoubleSide}),2,(a,b)=>a.distanceTo(b)/2);
  cinta((p,n,s)=>p.clone().addScaledVector(n,trW(s,1)).setY(p.y+Y1),(p,n,s)=>p.clone().addScaledVector(n,-trW(s,-1)).setY(p.y+Y1),new THREE.MeshBasicMaterial({color:0x030203,side:THREE.DoubleSide}),3,()=>1);
  /* vías y traviesas */
  const rM=new THREE.MeshStandardMaterial({color:0xaab0b6,metalness:.9,roughness:.3,side:THREE.DoubleSide});
  for(const o of[-.32,.32])cinta((p,n)=>p.clone().addScaledVector(n,o-.03).setY(p.y-.31),(p,n)=>p.clone().addScaledVector(n,o+.03).setY(p.y-.31),rM,1,()=>1);
  const NS=Math.floor(TRL/.6),sl=new THREE.InstancedMesh(new THREE.BoxGeometry(.95,.05,.13),new THREE.MeshStandardMaterial({color:0x2e1e12,roughness:1}),NS),m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();
  for(let i=0;i<NS;i++){const s=i*.6,p=trSample(s),n=trNorm(s);e.set(0,Math.atan2(n.x,n.z)+Math.PI/2,0);q.setFromEuler(e);m4.compose(new THREE.Vector3(p.x,p.y-.36,p.z),q,new THREE.Vector3(1,1,1));sl.setMatrixAt(i,m4)}trG.add(sl);
  /* luces del recorrido: lámpara de la vagoneta, luz de escena y destellos (solo existen mientras vas montado) */
  trLights.lamp=new THREE.PointLight(0xffc890,2.4,10,1.6);trLights.key=new THREE.PointLight(0xff3030,0,10,2);trLights.fx=new THREE.PointLight(0xffffff,0,16,2);
  for(const k in trLights){trLights[k].visible=false;trG.add(trLights[k])}
  TREN.vagon=trVagon();trG.add(TREN.vagon);
  trEscenas()}
/* ---------- escenas ---------- */
const TRX_={};/* objetos de las escenas */
function trZombi(tipo){const z=makeZombie(false);z.hp=100;zType(z,'normal',3);if(PERSONAJES[tipo])PERSONAJES[tipo].disfraz(z);z.state='show';z.moving=false;trG.add(z.root);return z}
/* hacia dónde se gira la vagoneta (como en las atracciones de verdad): [desde, hasta, punto] */
const TR_FOCO=[];
function trEscenas(){const E=TR_ESC,X=TRX_;
  /* A · galería de retratos con relámpagos; el enmascarado salta de la pared */
  X.gal=[['media/comitiva-real-1-still.webp',-1],['media/eucaristia-fatal-2-still.webp',1],['media/anatolli-trailer-still.webp',-1],['media/hermanos-hellsing-still.webp',1],['media/fotos/pa-manos.webp',-1],['media/fotos/ta-vidente.webp',1]]
    .map(([u,l],i)=>{const s=E.gal-5+i*2.2,o=trPic(u,.95,trAt(s,l,trW(s,l)-.06,1.45),0);trFace(o,s,l);return o});
  {const s=E.gal+6.5,o=trPic('media/comitiva-real-1-still.webp',1.1,trAt(s,-1,trW(s,-1)+.4,1.4),0,0);trFace(o,s,-1);o.children[0].visible=false;X.mask={o,s,base:o.position.clone(),to:trAt(s,-1,.75,1.25)}}
  /* proyectores: tráileres de Optix proyectados en las paredes del túnel, con su haz de luz */
  X.proy=[[E.gal+14,1,'media/comitiva-real-1.mp4'],[E.cai+12,-1,'media/hermanos-hellsing.mp4'],[E.bru+6.5,1,'media/anatolli-trailer.mp4']].map(([s,l,src])=>{
    const vid=loopScreen(src),W=2.7,H=W*9/16,B=trAt(s,l,trW(s,l)-.08,1.55),scr=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshBasicMaterial({color:0x000000,toneMapped:false}));scr.position.copy(B);trFace(scr,s,l);trG.add(scr);
    const A=trAt(s,-l,trW(s,-l)-.35,2.75),box=new THREE.Mesh(new THREE.BoxGeometry(.32,.22,.42),trBlack);box.position.copy(A);box.lookAt(B);trG.add(box);
    const lente=new THREE.Mesh(new THREE.CircleGeometry(.06,16),new THREE.MeshBasicMaterial({color:0xfff2d0,toneMapped:false}));lente.position.set(0,0,.215);box.add(lente);
    const d=B.clone().sub(A),len=d.length(),haz=new THREE.Mesh(new THREE.CylinderGeometry(.05,H*.62,len,20,1,true),new THREE.MeshBasicMaterial({map:glowTex,color:0xfff0d8,transparent:true,opacity:.07,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
    haz.position.copy(A).addScaledVector(d,.5);haz.quaternion.setFromUnitVectors(new THREE.Vector3(0,-1,0),d.normalize());trG.add(haz);
    return {vid,scr,haz,s,src,on:false}});
  /* B · sesión de espiritismo de la pitonisa: mesa, calavera, velas y bola de cristal */
  {const s=E.bes,l=1,c=trAt(s,l,2.4,-.4),g=new THREE.Group();g.position.copy(c);trFace(g,s,l);trG.add(g);
    const mesa=new THREE.Mesh(new THREE.CylinderGeometry(.65,.65,.06,20),new THREE.MeshStandardMaterial({color:0x3a1a10,roughness:.7}));mesa.position.y=.78;g.add(mesa);
    const pata=new THREE.Mesh(new THREE.CylinderGeometry(.08,.2,.75,10),trBlack);pata.position.y=.38;g.add(pata);
    const cal=new THREE.Mesh(new THREE.SphereGeometry(.1,12,10),new THREE.MeshLambertMaterial({color:0xe8dcc0}));cal.position.set(-.25,.9,.1);cal.scale.set(1,.95,1.15);g.add(cal);
    const bola=new THREE.Mesh(new THREE.SphereGeometry(.1,16,12),new THREE.MeshBasicMaterial({color:0xb070ff,transparent:true,opacity:.8,toneMapped:false}));bola.position.set(.15,.92,.1);g.add(bola);
    const llamas=[];for(const [x,z] of[[-.45,-.25],[.4,-.3],[.05,.4]]){const v=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.22,8),new THREE.MeshLambertMaterial({color:0xf0e6d0}));v.position.set(x,.92,z);g.add(v);
      const f=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffb040,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));f.scale.set(.16,.26,1);f.position.set(x,1.08,z);g.add(f);llamas.push(f)}
    const img=trPic('media/fotos/ta-pitonisa.webp',1.6,trAt(s,l,trW(s,l)-.06,1.7),0,.6);trFace(img,s,l);
    const z=trZombi('pitonisa');const zp=trAt(s,l,3.05,-.4);z.root.position.copy(zp);trFace(z.root,s,l);
    X.bes={g,llamas,bola,img,z,zp,s,l};TR_FOCO.push([s-5,s+2.6,()=>z.root.position])}
  /* C · la capilla del cura (Eucaristía Fatal): altar, cruz, una tele vieja con el tráiler y el cura que se levanta */
  {const s=E.cap,l=-1,c=trAt(s,l,2.3,-.4),g=new THREE.Group();g.position.copy(c);trFace(g,s,l);trG.add(g);
    const alt=new THREE.Mesh(new THREE.BoxGeometry(1.6,1,.6),new THREE.MeshStandardMaterial({color:0x3a3030,roughness:.8}));alt.position.y=.5;g.add(alt);
    const man=new THREE.Mesh(new THREE.BoxGeometry(1.66,.04,.64),new THREE.MeshStandardMaterial({color:0xe8e4da,roughness:.9}));man.position.y=1.02;g.add(man);
    const cr=new THREE.Group();cr.position.set(0,2.2,-.7);g.add(cr);const a=new THREE.Mesh(new THREE.BoxGeometry(.1,1,.06),trGold),b=new THREE.Mesh(new THREE.BoxGeometry(.55,.1,.06),trGold);b.position.y=.2;cr.add(a,b);
    const tv=new THREE.Group();tv.position.set(.45,1.3,0);g.add(tv);const caja=new THREE.Mesh(new THREE.BoxGeometry(.6,.46,.42),new THREE.MeshStandardMaterial({color:0x2a2420,roughness:.6}));tv.add(caja);
    const vid=loopScreen('media/eucaristia-fatal.mp4'),scr=new THREE.Mesh(new THREE.PlaneGeometry(.48,.34),new THREE.MeshBasicMaterial({color:0x111111,toneMapped:false}));scr.position.z=.215;tv.add(scr);
    const pos=trPic('media/fotos/mk-sacerdote.webp',1.1,trAt(s+2.4,l,trW(s+2.4,l)-.06,1.6),0,.7);trFace(pos,s+2.4,l);
    const z=trZombi('cura');const zp=trAt(s,l,2.3,-.4);zp.addScaledVector(trNorm(s),-l*.05);z.root.position.copy(zp).setY(zp.y-1.4);trFace(z.root,s,l);
    X.cap={g,vid,scr,z,zp,s,l,velas:[]};TR_FOCO.push([s-6,s+1.5,()=>g.position])}
  /* D · los hermanos Hellsing: oscuridad y dos linternas que vienen corriendo */
  {const ls=[0,1].map(i=>{const f=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xfff4d8,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0}));f.scale.setScalar(.9);trG.add(f);return f});
    X.hel={ls,s:E.hel}}
  /* F · escena del crimen (El Triángulo Azul): cinta policial, luces de sirena, el telediario y un cuerpo bajo la sábana */
  {const s=E.cri,l=1;const cinta=[];for(const a of[.35,-.35]){const t=new THREE.Mesh(new THREE.PlaneGeometry(3.4,.12),new THREE.MeshBasicMaterial({color:0xf2d21a,side:THREE.DoubleSide,toneMapped:false}));t.position.copy(trAt(s-2.2,1,0,1.1));trFace(t,s-2.2,1);t.rotation.y+=Math.PI/2;t.rotateZ(a);trG.add(t);cinta.push({t,v:new THREE.Vector3(),r:0})}
    const vid=loopScreen('media/triangulo-azul.mp4'),tvp=trAt(s+1.2,l,trW(s+1.2,l)-.1,1.6),scr=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.9),new THREE.MeshBasicMaterial({color:0x111111,toneMapped:false}));scr.position.copy(tvp);trFace(scr,s+1.2,l);trG.add(scr);
    const fr=new THREE.Mesh(new THREE.BoxGeometry(1.7,1,.06),trBlack);fr.position.z=-.04;scr.add(fr);
    const z=trZombi('normal');const zp=trAt(s,l,1.5,-.4);z.root.position.copy(zp);trFace(z.root,s,l);z.root.rotation.x=0;z.body.rotation.x=-Math.PI/2+.02;z.body.position.y=.12;
    const sab=new THREE.Mesh(new THREE.PlaneGeometry(.9,1.9),new THREE.MeshLambertMaterial({color:0xf4f4f0,side:THREE.DoubleSide}));sab.rotation.x=-Math.PI/2;sab.position.set(0,.36,.95);z.root.add(sab);
    X.cri={cinta,vid,scr,z,sab,s,l};TR_FOCO.push([s-3,s+1.8,()=>z.root.position])}
  /* G · el encapuchado: se apagan las luces y cada vez está más cerca */
  {const lamps=[];for(let s=E.enc;s<E.enc+12;s+=3){const p=trAt(s,0,0,2.9),b=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffd8a0,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.7}));b.scale.setScalar(.7);b.position.copy(p);trG.add(b);lamps.push(b)}
    const fig=trPic('media/fotos/mk-encapuchado.webp',1.7,new THREE.Vector3(),0,0);fig.children[0].visible=false;fig.visible=false;X.enc={lamps,fig,s:E.enc}}
  /* H · la guarida de la bruja: caldero verde y la bruja que baja del techo con la escoba */
  {const s=E.bru,l=-1,c=trAt(s,l,2.2,-.4);const cal=new THREE.Mesh(new THREE.CylinderGeometry(.5,.38,.6,16,1,true),trBlack);cal.position.copy(c).setY(c.y+.3);trG.add(cal);
    const sopa=new THREE.Mesh(new THREE.CircleGeometry(.48,20),new THREE.MeshBasicMaterial({color:0x50ff40,toneMapped:false}));sopa.rotation.x=-Math.PI/2;sopa.position.copy(c).setY(c.y+.55);trG.add(sopa);
    const vap=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x60ff40,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.5}));vap.scale.set(1.8,2.2,1);vap.position.copy(c).setY(c.y+1.2);trG.add(vap);
    const b=trBruja();b.g.scale.setScalar(1.1);trG.add(b.g);const nest=trAt(s+3.5,0,0,2.7);b.g.position.copy(nest);
    X.bru={b,nest,c,vap,s};TR_FOCO.push([s-7,s-1.2,()=>c])}
  /* I · final: el ataúd de Anatolli y el cartel de la película que nunca se estrenó */
  {const s=E.fin,l=1,c=trAt(s,l,2.2,-.4),g=new THREE.Group();g.position.copy(c);trFace(g,s,l);trG.add(g);
    const ata=new THREE.Mesh(new THREE.BoxGeometry(.8,2.1,.35),new THREE.MeshStandardMaterial({color:0x2a1408,roughness:.7}));ata.position.set(0,1.05,-.25);g.add(ata);
    const tapa=new THREE.Mesh(new THREE.BoxGeometry(.8,2.1,.06),new THREE.MeshStandardMaterial({color:0x3a1a0c,roughness:.7}));tapa.position.set(.7,1.05,.1);tapa.rotation.y=-1.2;g.add(tapa);
    const pos=trPic('media/fotos/anatolli-3.webp',1.1,trAt(s-2.4,l,trW(s-2.4,l)-.06,1.6),0,.8);trFace(pos,s-2.4,l);
    const z=trZombi('anatolli');const zp=trAt(s,l,2.05,-.4);z.root.position.copy(zp);trFace(z.root,s,l);
    /* puertas de salida */
    const hojas=[];const sd=TRL-1.6,p=trSample(sd).clone(),n=trNorm(sd).clone();for(const sx of[-1,1]){const h=new THREE.Group();h.position.copy(p).addScaledVector(n,sx*1.0).setY(p.y-.4);h.rotation.y=Math.atan2(n.x,n.z)+Math.PI/2;trG.add(h);
      const d=new THREE.Mesh(new THREE.BoxGeometry(1,2.2,.05),new THREE.MeshStandardMaterial({color:0x5a0a10,roughness:.8}));d.position.set(sx*-.5,1.1,0);h.add(d);hojas.push({h,sx,r0:h.rotation.y})}
    const luz=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffffff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0}));luz.scale.setScalar(5);luz.position.copy(trAt(TRL-.2,0,0,1.2));trG.add(luz);
    X.fin={z,zp,s,l,hojas,luz,tapa};TR_FOCO.push([s-5,s+1.2,()=>z.root.position])}}
/* ---------- velocidad: rápida en los tramos vacíos, despacio en las escenas, parada en los sustos; la bajada acelera sola ---------- */
function trVel(s){const E=TR_ESC;let v=2.8;
  const cerca=(c,a,b,vv)=>{if(s>c-a&&s<c+b)v=Math.min(v,vv)};
  cerca(E.gal,6,8,1.7);cerca(E.bes,5,3,1.2);cerca(E.cap,4,4,1.5);cerca(E.cri,4,4,1.6);cerca(E.bru,5,3,1.3);cerca(E.fin,4,4,1.5);
  if(s>E.hel-3&&s<E.cai-6)v=3;
  if(s>E.cai-6&&s<E.cai+8)v=4.6;/* bajada */
  if(s>E.enc&&s<E.enc+13)v=1.9;
  if(s>TRL-4)v=1.8;
  return v}
/* paradas: [s, segundos] */
function trParadas(){const E=TR_ESC;return [[E.bes,2.4],[E.enc+11.2,1.1],[E.bru,2.6]].map(([s,d])=>({s,d,done:false}))}
/* ---------- sonido ---------- */
const TRS={};
/* todo el sonido del viaje pasa por un «túnel»: eco largo (reverberación) y un compresor para que los sustos suenen fuerte sin romperse */
function trIR(c,seg){const sr=c.sampleRate,n=Math.floor(sr*seg),b=c.createBuffer(2,n,sr);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6)}return b}
function trSonidoOn(){if(!AU.on||TRS.on)return;TRS.on=true;const c=AU.ctx;
  TRS.bus=c.createGain();TRS.comp=c.createDynamicsCompressor();TRS.comp.threshold.value=-18;TRS.comp.ratio.value=6;TRS.out=c.createGain();TRS.out.gain.value=1.6;
  TRS.rev=c.createConvolver();TRS.rev.buffer=TRS.ir||(TRS.ir=trIR(c,2.6));const wet=c.createGain();wet.gain.value=.55;
  TRS.bus.connect(TRS.comp);TRS.bus.connect(TRS.rev).connect(wet).connect(TRS.comp);TRS.comp.connect(TRS.out).connect(AU.master);AU.bus=TRS.bus;
  const loop=(type,f,q,g)=>{const n=c.createBufferSource();n.buffer=AU.white;n.loop=true;const b=c.createBiquadFilter();b.type=type;b.frequency.value=f;if(q)b.Q.value=q;const e=c.createGain();e.gain.value=g;n.connect(b).connect(e).connect(TRS.bus);n.start();return {n,b,e}};
  TRS.rum=loop('lowpass',120,0,0);TRS.squ=loop('bandpass',3400,18,0);TRS.wind=loop('bandpass',650,.8,0);
  /* fondo: un zumbido grave y un coro oscuro que respira */
  TRS.dr=[[41.2,'sine',.07],[55,'sine',.05],[82.4,'sawtooth',.012],[98,'sawtooth',.008],[110.4,'sawtooth',.008]].map(([f,type,g],i)=>{const o=c.createOscillator(),lp=c.createBiquadFilter(),e=c.createGain();o.type=type;o.frequency.value=f;o.detune.value=(i-2)*7;lp.type='lowpass';lp.frequency.value=380;
    o.connect(lp).connect(e).connect(TRS.bus);e.gain.value=0;o.start();aSet(e.gain,g,1.5);return {o,e}});
  /* caja de música desafinada que suena a lo lejos */
  TRS.mel=[659.3,784,880,987.8,1046.5,987.8,880,830.6,659.3,0,523.3,587.3,659.3,0,830.6,880];TRS.mi=0;TRS.mt=aNow()+.8;
  TRS.iv=setInterval(()=>{if(!TRS.on)return;const t0=aNow();while(TRS.mt<t0+.5){const f=TRS.mel[TRS.mi++%TRS.mel.length];if(f)trCampanita(f*(.995+Math.random()*.01),TRS.mt);TRS.mt+=.42}},200)}
function trCampanita(f,t){const c=AU.ctx;for(const [k,g] of[[1,.03],[2.01,.012],[3.98,.006]]){const o=c.createOscillator(),e=c.createGain();o.frequency.value=f*k;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g*(TRS.melK||1),t+.005);e.gain.exponentialRampToValueAtTime(.0001,t+1.4/k);o.connect(e).connect(TRS.bus);o.start(t);o.stop(t+1.5)}}
function trSonidoOff(){if(!TRS.on)return;TRS.on=false;clearInterval(TRS.iv);const t=AU.ctx?aNow()+1.2:0;
  [TRS.rum,TRS.squ,TRS.wind].forEach(x=>{try{aSet(x.e.gain,0,.15);x.n.stop(t)}catch(e){}});TRS.dr.forEach(x=>{try{aSet(x.e.gain,0,.3);x.o.stop(t)}catch(e){}});
  AU.bus=null;const o=TRS.out;setTimeout(()=>{try{o.disconnect()}catch(e){}},3500)}
/* traqueteo: golpe metálico de la rueda en la junta de la vía + el «tum» del chasis, dos veces (ruedas delanteras y traseras) */
function trClack(v){if(!AU.on)return;const g=Math.min(.45,.18+v*.06),una=k=>{noiseHit(2900,'bandpass',.035,g*k);SFX.tone(1850+Math.random()*80,.06,.03*k,'triangle');noiseHit(85,'lowpass',.12,g*1.6*k)};una(1);setTimeout(()=>una(.8),Math.max(60,170-v*25))}
function trCarcajada(k){if(!AU.on)return;k=k||1;for(let i=0;i<8;i++){const f=(980-i*45)*(.9+Math.random()*.2);SFX.tone(f,.11,.05*k,'sawtooth',f*.82,i*.13);SFX.tone(f*1.5,.09,.02*k,'square',f*1.2,i*.13)}}
function trGrito(){if(!AU.on)return;noiseHit(2400,'bandpass',1.1,.45,800);SFX.tone(940,.9,.09,'sawtooth',380);SFX.tone(1410,.8,.05,'square',560);SFX.tone(470,1,.06,'sawtooth',210)}
function trGolpe(){if(!AU.on)return;zmChord([92.5,98,138.6,146.8],1.6,.11);noiseHit(260,'lowpass',.7,.7,50);SFX.tone(2600,.5,.04,'sawtooth',1300)}
function trTrueno(){if(!AU.on)return;noiseHit(900,'bandpass',.25,.35,200);setTimeout(()=>noiseHit(140,'lowpass',2.4,.75,35),120)}
function trSusurro(){if(!AU.on)return;for(let i=0;i<7;i++)setTimeout(()=>noiseHit(2400+Math.random()*2400,'bandpass',.5+Math.random()*.4,.06,1200+Math.random()*2000),i*260)}
function trLatido(){SFX.beat()}
function trPuerta(){if(!AU.on)return;noiseHit(380,'bandpass',.35,.35,160);noiseHit(110,'lowpass',.4,.6,45)}
function trSirena(){if(!AU.on)return;for(let i=0;i<4;i++){SFX.tone(720,.32,.035,'square',980,i*.7);SFX.tone(980,.32,.035,'square',720,i*.7+.35)}}
function trOrgano(){if(!AU.on)return;zmChord([65.4,77.8,92.5,103.8,130.8],3.2,.07)}
function trPasos(n){if(!AU.on)return;for(let i=0;i<n;i++)setTimeout(()=>{noiseHit(380,'lowpass',.08,.32);noiseHit(1800,'bandpass',.03,.08)},i*240)}
function trZas(){if(!AU.on)return;noiseHit(2800,'bandpass',.2,.55,500);noiseHit(160,'lowpass',.35,.85,40)}
function trCadenas(){if(!AU.on)return;for(let i=0;i<9;i++)setTimeout(()=>noiseHit(4200+Math.random()*3000,'bandpass',.05,.09),i*70+Math.random()*40)}
/* ---------- subir, recorrido y bajar ---------- */
function trFlash(txt,col){const f=$('trFlash');f.textContent=txt||'';f.style.background=col||'#fff';f.classList.remove('on');void f.offsetWidth;f.classList.add('on')}
function trSubir(){if(TREN.on||!TRST)return;if(mode==='play'||mode==='game'||mode==='tour')return;
  if(!spendTicket('El tren de la bruja'))return;track('tren');
  if(!AU.on&&!userMuted)setSound(true);
  TREN.prev={explore:exploreOn,P:{...P},prog};
  if(exploreOn){exploreOn=false;setExploreUI(false);if(document.exitPointerLock&&document.pointerLockElement)document.exitPointerLock()}
  closeMenu();focus=null;focusSt=null;yaw=yawT=pitch=pitchT=0;
  TREN.on=true;TREN.ph='subir';TREN.t=0;TREN.foto=null;mode='tren';document.body.classList.add('tren');document.body.classList.remove('in-corridor');
  TREN.from=camera.position.clone();TREN.fromQ=camera.quaternion.clone();
  later(300,()=>{if(AU.on){SFX.tone(1568,.5,.05,'triangle');SFX.tone(1568,.5,.05,'triangle',0,.35);noiseHit(900,'bandpass',.12,.2)}});
}
/* cámara durante todo el viaje (modo 'tren') */
function updateTrenCam(dt,time){const T=TREN,S=TRST;T.t+=dt;yaw+=(yawT-yaw)*(1-Math.exp(-dt*6));pitch+=(pitchT-pitch)*(1-Math.exp(-dt*6));if(!dragging){yawT*=1-dt*.4;pitchT*=1-dt*.4}
  if(T.ph==='subir'||T.ph==='salida'){/* en la estación: de donde estabas al asiento, y la vagoneta arranca hacia las puertas */
    const seat=S.cart.localToWorld(new THREE.Vector3(0,1.55,-.35)),ahead=S.cart.localToWorld(new THREE.Vector3(0,1.0,3));
    if(T.ph==='subir'){const k=Math.min(1,T.t/1.6),e=k*k*(3-2*k);camera.position.lerpVectors(T.from,seat,e);const q=new THREE.Quaternion();const m=new THREE.Matrix4().lookAt(seat,ahead,camera.up);q.setFromRotationMatrix(m);camera.quaternion.copy(T.fromQ).slerp(q,e);
      if(T.t>2){T.ph='salida';T.t=0;T.v=0;if(AU.on){noiseHit(300,'lowpass',.3,.4);trSonidoOn()}}}
    else{T.v=Math.min(1.4,T.v+dt*.8);S.cart.position.z-=T.v*dt;/* la vagoneta mira a -z local */
      const dz=S.cart.position.z;S.hojas.forEach(o=>{const k=Math.max(0,Math.min(1,(1.2-dz)/.9));o.h.rotation.y=o.sx*k*1.4});
      if(dz<1.1&&!T.puerta){T.puerta=1;trPuerta()}
      camera.position.copy(seat);camera.lookAt(ahead);if(T.clackA===undefined)T.clackA=0;T.clackA+=T.v*dt;if(T.clackA>1.2){T.clackA=0;trClack(T.v)}
      if(dz<.6&&!T.fade){T.fade=1;$('mkFade').classList.add('on');later(480,()=>{trEntrar()})}}
    camera.rotateY(yaw);camera.rotateX(pitch);return}
  if(T.ph==='viaje'){trViaje(dt,time);return}}
function trEntrar(){const T=TREN;trBuild();zoneRun('tr');T.ph='viaje';T.s=0;T.v=1.4;T.t=0;T.dentro=true;T.par=trParadas();T.clackA=0;T.ev={};T.puerta=0;T.fade=0;trG.visible=true;
  for(const k in trLights)trLights[k].visible=true;trReset();
  TRST.cart.position.z=TRST.vc;TRST.hojas.forEach(o=>o.h.rotation.y=0);/* la de la estación vuelve a su sitio para el siguiente */
  if(!BSM.fog0)BSM.fog0={c:scene.fog.color.clone(),d:scene.fog.density};scene.fog.color.setHex(0x020102);scene.fog.density=.09;
  later(150,()=>$('mkFade').classList.remove('on'));later(400,()=>trCarcajada(.6))}
function trReset(){const X=TRX_;X.mask.o.position.copy(X.mask.base);X.mask.o.material.color.setScalar(0);
  X.bes.llamas.forEach(f=>f.visible=true);X.bes.z.root.position.copy(X.bes.zp);trFace(X.bes.z.root,X.bes.s,X.bes.l);X.bes.img.material.color.setScalar(.12);
  X.cap.z.root.position.copy(X.cap.zp).setY(X.cap.zp.y-1.4);
  X.cri.cinta.forEach((c,i)=>{c.t.visible=true;c.t.position.copy(trAt(TR_ESC.cri-2.2,1,0,1.1));c.v.set(0,0,0);c.t.rotation.set(0,0,0);trFace(c.t,TR_ESC.cri-2.2,1);c.t.rotation.y+=Math.PI/2;c.t.rotateZ(i?-.35:.35)});
  X.cri.z.body.rotation.x=-Math.PI/2+.02;X.cri.sab.visible=true;X.cri.sab.position.set(0,.36,.95);X.cri.sab.rotation.set(-Math.PI/2,0,0);
  X.enc.fig.visible=false;X.bru.b.g.position.copy(X.bru.nest);X.bru.b.g.rotation.set(0,0,0);
  X.fin.z.root.position.copy(X.fin.zp);X.fin.hojas.forEach(o=>o.h.rotation.y=o.r0);X.fin.luz.material.opacity=0;
  X.hel.ls.forEach(f=>f.material.opacity=0);trPicM.forEach(m=>{if(m!==X.mask.o.material)m.color.setScalar(.55)})}
const _trA=new THREE.Vector3(),_trB=new THREE.Vector3();
function trViaje(dt,time){const T=TREN,E=TR_ESC,X=TRX_,s0=T.s;
  /* velocidad */
  let want=trVel(T.s);const par=T.par.find(p=>!p.done&&T.s>=p.s);if(par){if(T.stopT===0)T.stopT=par.d;want=0;T.stopT-=dt;if(T.stopT<=0){par.done=true;T.stopT=0}}
  else{const pr=T.par.find(p=>!p.done&&p.s>T.s&&p.s-T.s<2.2);if(pr)want=Math.min(want,.4+(pr.s-T.s)*.6)}
  T.v+=(want-T.v)*Math.min(1,dt*(want>T.v?1.4:2.6));T.s=Math.min(TRL-.05,T.s+T.v*dt);
  /* vagoneta y cámara */
  const p=trSample(T.s).clone(),pa=trSample(Math.min(TRL,T.s+.8)).clone();T.vagon.position.copy(p).setY(p.y-.38);T.vagon.lookAt(pa.x,p.y-.38+(pa.y-p.y),pa.z);
  const eye=_trA.copy(p).setY(p.y+1.2);const la=trSample(Math.min(TRL,T.s+3)).clone();la.y+=.95;
  let fw=0,fp=null;for(const [a,b,f] of TR_FOCO){if(T.s>a&&T.s<b){fw=Math.min(1,(T.s-a)/2,(b-T.s)/1.5);fp=f();break}}
  T.fw=(T.fw||0)+(fw-(T.fw||0))*Math.min(1,dt*3);if(fp){T.fp=fp}if(T.fp&&T.fw>.01){_trB.copy(T.fp);_trB.y=p.y+1.1;la.lerp(_trB,T.fw*.8)}
  T.shake=Math.max(0,T.shake-dt*1.6);const sh=T.shake*.06+T.v*.004;
  eye.x+=(Math.random()-.5)*sh;eye.y+=(Math.random()-.5)*sh+Math.sin(time*9)*.004*T.v;
  camera.position.copy(trG.localToWorld(eye));camera.lookAt(trG.localToWorld(la));camera.rotateY(yaw);camera.rotateX(pitch);
  hemi.intensity=.06;
  /* lámpara de la vagoneta */
  trLights.lamp.position.copy(trAt(T.s+.9,0,0,.7));
  /* sonido de la vía */
  T.clackA+=T.v*dt;if(T.clackA>1.25){T.clackA=0;if(T.v>.3)trClack(T.v)}
  if(TRS.on){const n=trNorm(T.s),n2=trNorm(Math.min(TRL,T.s+1)),curva=Math.min(1,n.distanceTo(n2)*3);aSet(TRS.rum.e.gain,Math.min(.5,T.v*.12),.1);aSet(TRS.squ.e.gain,curva*T.v>1.2?.05*curva:0,.08);aSet(TRS.wind.e.gain,T.v>3?.1:0,.3)}
  const pasa=(k,s)=>{if(!T.ev[k]&&T.s>=s){T.ev[k]=1;return true}return false},en=(a,b)=>T.s>a&&T.s<b;
  /* proyectores: se encienden al acercarte y el tráiler empieza en un momento al azar */
  for(const Pr of X.proy){const near=T.s>Pr.s-16&&T.s<Pr.s+6;if(near!==Pr.on){Pr.on=near;Pr.vid.set(near);if(near){const v=Pr.vid.v;const go=()=>{try{v.currentTime=10+Math.random()*Math.max(1,(v.duration||60)-25)}catch(e){}};if(v.readyState>=1)go();else v.addEventListener('loadedmetadata',go,{once:true})}}
    if(near&&Pr.scr.material.map!==Pr.vid.tex&&Pr.vid.v.readyState>=2){Pr.scr.material.map=Pr.vid.tex;Pr.scr.material.needsUpdate=true}
    if(near){const fl=.88+Math.random()*.12;Pr.scr.material.color.setScalar(Pr.scr.material.map?fl:0);Pr.haz.material.opacity=.06*fl}}
  /* A · galería */
  if(en(E.gal-8,E.gal+9)){trLights.fx.color.setHex(0xdfe8ff);if(!T.rayo||time>T.rayo){T.rayo=time+1.6+Math.random()*2.2;T.rayoT=time;later(260,trTrueno)}
    const fl=time-T.rayoT,on=fl<.07||(fl>.14&&fl<.22);trLights.fx.position.copy(trAt(T.s+1,0,0,2.6));trLights.fx.intensity=on?7:0;X.gal.forEach(o=>o.material.color.setScalar(on?1.2:.45))}
  else if(T.s<E.gal+12)trLights.fx.intensity=0;
  if(pasa('mask',X.mask.s-1.6)){X.mask.t=time;trGrito();T.shake=.6}
  if(X.mask.t){const k=Math.min(1,(time-X.mask.t)/.16),back=time-X.mask.t>1.2?Math.min(1,(time-X.mask.t-1.2)/.4):0;X.mask.o.position.lerpVectors(X.mask.base,X.mask.to,k*(1-back));X.mask.o.material.color.setRGB(1.3,.5,.5);if(back>=1){X.mask.t=0;X.mask.o.material.color.setScalar(0)}}
  /* B · espiritismo */
  const B=X.bes;if(en(E.bes-9,E.bes+6)){const ap=time-(T.bApag||1e9);B.llamas.forEach((f,i)=>{f.material.opacity=.7+Math.random()*.3;f.scale.y=.24+Math.random()*.05});
    trLights.key.color.setHex(T.bRoja?0xff1010:0xff9a40);trLights.key.position.copy(T.bRoja?trAt(T.s+.6,B.l,.8,.1):trAt(B.s,B.l,2.4,1.2));trLights.key.intensity=T.bApag&&!T.bRoja?0:(T.bRoja?3.5:1.4+Math.random()*.3);
    B.bola.material.color.setHSL(.78+Math.sin(time*3)*.05,.9,.55);B.img.material.color.setScalar(T.bApag&&!T.bRoja?.02:.75+Math.random()*.08);
    zPose(B.z,dt);B.z.L.aL.sh.rotation.x=B.z.L.aR.sh.rotation.x=-1.2+Math.sin(time*2)*.1}
  if(pasa('bes0',E.bes-6))trSusurro();
  if(pasa('bes1',E.bes+.01)){later(1300,()=>{T.bApag=time+1.3;B.llamas.forEach(f=>f.visible=false);if(AU.on)noiseHit(600,'bandpass',.5,.25,200)});
    later(2050,()=>{T.bRoja=1;B.z.root.position.copy(trAt(T.s+.7,B.l,.85,-.4));trFace(B.z.root,T.s+.7,B.l);trGolpe();trGrito();T.shake=.9;trFlash('',  'rgba(160,0,40,.6)')})}
  if(T.s>E.bes+7&&T.bRoja){T.bRoja=0;T.bApag=0;trLights.key.intensity=0}
  /* C · capilla */
  const C=X.cap;if(en(E.cap-10,E.cap+8)){C.vid.set(true);if(C.scr.material.map!==C.vid.tex&&C.vid.v.readyState>=2){C.scr.material.map=C.vid.tex;C.scr.material.color.setScalar(1);C.scr.material.needsUpdate=true}
    trLights.key.color.setHex(0x6080ff);trLights.key.position.copy(trAt(C.s,C.l,1.6,2.4));trLights.key.intensity=1.6+Math.sin(time*13)*.4*(Math.random()<.1?3:1);zPose(C.z,dt)}
  else C.vid.set(false);
  if(pasa('cap0',E.cap-6))trOrgano();
  if(pasa('cap1',E.cap-3)){C.subeT=time;later(500,()=>{trGolpe();T.shake=.5})}
  if(C.subeT){const k=Math.min(1,(time-C.subeT)/1.1);C.z.root.position.copy(C.zp).setY(C.zp.y-1.4+1.4*(k*k*(3-2*k)));C.z.L.aL.sh.rotation.x=C.z.L.aR.sh.rotation.x=-1.4-k*.3;
    _trB.copy(camera.position);trG.worldToLocal(_trB);C.z.root.rotation.y=Math.atan2(_trB.x-C.z.root.position.x,_trB.z-C.z.root.position.z);if(T.s>E.cap+8)C.subeT=0}
  /* D · linternas */
  const H=X.hel;if(en(E.hel-4,E.hel+9)){trLights.lamp.intensity=.25;if(!T.lat||time>T.lat){T.lat=time+.75;trLatido()}
    if(T.s>E.hel){if(!H.t){H.t=time;trPasos(10)}const k=Math.min(1,(time-H.t)/2.2),d=Math.max(.6,9-k*8.4);H.ls.forEach((f,i)=>{f.position.copy(trAt(T.s+d,i?-.45:.45,1,1.3+Math.sin(time*14+i)*.06));f.material.opacity=.9;f.scale.setScalar(.6+k*1.2)});
      trLights.fx.position.copy(trAt(T.s+d-.3,0,0,1.3));trLights.fx.color.setHex(0xfff0d0);trLights.fx.intensity=1+k*5;
      if(k>=1&&!H.flash){H.flash=1;trFlash('','#fff');trGrito();T.shake=.8;H.ls.forEach(f=>f.material.opacity=0);trLights.fx.intensity=0}}}
  else{trLights.lamp.intensity=2.4;if(H.t&&T.s>E.hel+9){H.t=0;H.flash=0}}
  /* E · bajada */
  if(pasa('cai0',E.cai-6)){trCarcajada(.8);if(AU.on)noiseHit(500,'bandpass',2.4,.25,2400)}
  /* F · escena del crimen */
  const F=X.cri;if(en(F.s-10,F.s+7)){F.vid.set(true);if(F.scr.material.map!==F.vid.tex&&F.vid.v.readyState>=2){F.scr.material.map=F.vid.tex;F.scr.material.color.setScalar(1);F.scr.material.needsUpdate=true}
    const az=Math.floor(time*4)%2;trLights.key.color.setHex(az?0x2040ff:0xff1020);trLights.key.position.copy(trAt(F.s,F.l,1.2,2.2));trLights.key.intensity=2.4}
  else F.vid.set(false);
  if(pasa('cri0',F.s-8))trSirena();
  if(pasa('cri1',F.s-2.4)){F.cinta.forEach((c,i)=>{c.v.copy(trAt(F.s,i?-1:1,1,.5)).sub(c.t.position).multiplyScalar(1.4);c.r=(i?-1:1)*4});if(AU.on)noiseHit(1800,'bandpass',.2,.3)}
  F.cinta.forEach(c=>{if(c.r){c.t.position.addScaledVector(c.v,dt);c.v.y-=4*dt;c.t.rotation.z+=c.r*dt;if(c.t.position.y<-.4)c.r=0}});
  if(pasa('cri2',F.s-.8)){F.sube=time;trGolpe();T.shake=.5}
  if(F.sube){const k=Math.min(1,(time-F.sube)/.5);F.z.body.rotation.x=-Math.PI/2+.02+k*1.25;F.sab.position.y=.36+k*1.2;F.sab.position.z=.95+k*.6;F.sab.rotation.x=-Math.PI/2+k*1.2;
    F.z.L.aL.sh.rotation.x=F.z.L.aR.sh.rotation.x=-1.4;if(T.s>F.s+7)F.sube=0}
  /* G · encapuchado */
  const G=X.enc;if(en(G.s-2,G.s+14)){const pasos=[[G.s+1.5,6],[G.s+5,4.5],[G.s+8.4,3],[G.s+11.2,1.1]];
    pasos.forEach(([s,d],i)=>{if(pasa('enc'+i,s)){G.apag=time;G.d=d;G.i=i;if(AU.on){noiseHit(220,'lowpass',.2,.5);SFX.tone(55,.6,.2,'sine',40)}}});
    const ap=time-(G.apag||-9),off=ap<.45;G.lamps.forEach(l=>l.material.opacity=off?0:.7);trLights.lamp.intensity=off?0:1.8;
    if(G.apag&&!off){G.fig.visible=true;G.fig.position.copy(trAt(T.s+G.d,0,0,1.25));_trB.copy(trSample(T.s));G.fig.rotation.y=Math.atan2(_trB.x-G.fig.position.x,_trB.z-G.fig.position.z);G.fig.material.color.setScalar(.25+(3-G.d/2)*.15);
      if(G.i===3&&!G.grito){G.grito=1;trGrito();trGolpe();T.shake=.9;G.fig.material.color.setRGB(1.2,.6,.6)}}}
  else if(G.fig.visible&&T.s>G.s+14){G.fig.visible=false;G.grito=0;G.apag=0}
  /* H · la bruja */
  const R=X.bru;if(en(R.s-9,R.s+6)){R.vap.material.opacity=.4+Math.sin(time*3)*.1;trLights.key.color.setHex(0x50ff40);trLights.key.position.copy(R.c.clone().setY(R.c.y+1.4));trLights.key.intensity=1.6+Math.random()*.3}
  if(pasa('bru0',R.s-7))trCarcajada(1);
  if(pasa('bru1',R.s-.3)){R.t=time;trCadenas()}
  if(R.t){const k=(time-R.t);const b=R.b;
    if(k<1.1){const e=Math.min(1,k/1.1),from=R.nest,to=trAt(T.s+1.7,0,.1,-.45);b.g.position.lerpVectors(from,to,e*e);b.g.position.y+=Math.sin(e*Math.PI)*.5;
      _trB.copy(trSample(T.s));b.g.rotation.y=Math.atan2(_trB.x-b.g.position.x,_trB.z-b.g.position.z);b.bD.rotation.x=-2.4*e}
    else if(k<1.35){b.bD.rotation.x=-2.4+(k-1.1)/.25*3.6;if(!R.zas){R.zas=1;trZas();trCarcajada(1.2);T.shake=1.2;trFlash('¡ZAS!','rgba(80,255,60,.35)');TREN.snap=true}}
    else if(k<3){const e=(k-1.35)/1.65;b.g.position.lerpVectors(trAt(T.s+1.7,0,.1,-.45),trAt(R.s-6,0,0,3.6),e);b.bD.rotation.x=1.2-e}
    else{R.t=0;R.zas=0}}
  /* I · final */
  const I=X.fin;if(en(I.s-8,I.s+6)){trLights.key.color.setHex(0xff6020);trLights.key.position.copy(trAt(I.s,I.l,1.4,2));trLights.key.intensity=Math.random()<.15?.2:1.5;zPose(I.z,dt);
    I.z.L.aL.sh.rotation.x=-1.3;I.z.L.aR.sh.rotation.x=-1.1+Math.sin(time*5)*.3;
    if(T.s>I.s-3){const k=Math.min(1,(T.s-(I.s-3))/3);I.z.root.position.copy(I.zp).addScaledVector(trNorm(I.s),-I.l*k*1.1);_trB.copy(trSample(T.s));I.z.root.rotation.y=Math.atan2(_trB.x-I.z.root.position.x,_trB.z-I.z.root.position.z)}}
  if(pasa('fin0',I.s-3)){zmGroan&&zmGroan(I.z,true)}
  /* puertas de salida y luz */
  if(T.s>TRL-4){const k=Math.max(0,Math.min(1,(T.s-(TRL-2.4))/.8));I.hojas.forEach(o=>o.h.rotation.y=o.r0+o.sx*k*1.5);I.luz.material.opacity=k;if(pasa('pue',TRL-2.4))trPuerta()}
  if(T.s>=TRL-.3&&!T.fade){T.fade=1;$('mkFade').classList.add('on');later(480,trBajar)}}
function trBajar(){const T=TREN;T.ph='';T.on=false;T.dentro=false;trG.visible=false;for(const k in trLights)trLights[k].visible=false;trSonidoOff();
  TRX_.cap.vid.set(false);TRX_.cri.vid.set(false);TRX_.proy.forEach(p=>{p.vid.set(false);p.on=false});
  if(BSM.fog0){scene.fog.color.copy(BSM.fog0.c);scene.fog.density=BSM.fog0.d}
  document.body.classList.remove('tren');yaw=yawT=pitch=pitchT=0;
  const D=SOON_DOOR,pv=T.prev||{};const fx=D.s*(CW/2-1.1),fz=D.dzc;
  if(pv.explore){P.x=fx;P.z=fz;P.y=FY;P.yaw=D.s>0?-Math.PI/2:Math.PI/2;P.pitch=0;P.vx=P.vz=0;exploreOn=true;setMode('explore');setExploreUI(true);requestLock()}
  else{document.body.classList.add('moved');prog=Math.max(0,Math.min(.97,(ZS-fz)/(ZS-ZE)));curPos.set(0,4.26,ZS+(ZE-ZS)*prog);curLook.set(0,4.12,curPos.z-8);setMode('corridor')}
  later(200,()=>$('mkFade').classList.remove('on'));
  if(T.foto)later(700,()=>photoTaken(T.foto).catch(()=>{}));else later(400,()=>toast('🧙‍♀️ ¡Has sobrevivido al tren de la bruja!'))}
/* la foto del viaje se saca justo al recibir el escobazo (ver bucle.js: TREN.snap) */
function trFoto(cv){TREN.foto=cv;TREN.snap=false}
/* fuera: bombillas que corren, la bruja que saluda y una carcajada de vez en cuando */
let trNext=6;
function updateTren(t,dt){const S=TRST;if(!S||TREN.dentro)return;const c=camera.position;if(Math.abs(c.x)>CW/2+7||Math.abs(c.z-(SOON_DOOR.dzc))>14)return;
  if(Math.floor(t*8)!==S.tick){S.tick=Math.floor(t*8);const col=new THREE.Color();for(let i=0;i<34;i++){const on=(i+S.tick)%3===0;col.setRGB(on?2.2:.35,on?1.5:.22,on?.4:.06);S.bulbs.setColorAt(i,col)}S.bulbs.instanceColor.needsUpdate=true}
  const B=S.br;B.cuerpo.rotation.z=Math.sin(t*1.3)*.05;B.bD.rotation.x=-.6+Math.sin(t*2.2)*.5;B.bD.rotation.z=.3;B.cab.rotation.y=Math.sin(t*.7)*.4;
  S.red.material.opacity=(t%1.4)<.7?.6:.15;S.bulbR.material.color.setRGB((t%1.4)<.7?2:.3,.2,.1);
  if(t>trNext&&!TREN.on){trNext=t+10+Math.random()*12;if(c.distanceTo(S.w(new THREE.Vector3(0,1.5,S.vc)))<9){trCarcajada(.5)}}}
