/* Modo zombis: armas, compras con puntos, almacén, caja misteriosa, recarga animada y ranking. */
/* ---- zombis 2: armas, compras con puntos, almacén con caja misteriosa y ranking compartido ---- */
/* Cada arma hace daño a su manera:
   fall:[desde,hasta,mínimo] → a partir de «desde» metros el daño baja hasta «mínimo» (x1) a «hasta» metros
   pierce → cuántos zombis más atraviesa la bala (cada uno recibe pierceK del anterior)
   push → metros que empuja hacia atrás · slow → segundos que frena al zombi · ap → hace daño completo al bruto (blindado) */
const WEAPONS={
  pistola:{name:'Pistola',mag:8,dmg:45,head:150,cool:.2,reload:1.35,pellets:1,spread:0,muzzle:-.13,kick:1,fall:[12,30,.75],
    desc:'precisa: premia los disparos a la cabeza'},
  subfusil:{name:'Subfusil',mag:30,dmg:30,head:70,cool:.085,reload:1.8,pellets:1,spread:.012,auto:true,muzzle:-.25,kick:.45,fall:[6,18,.5],
    desc:'lluvia de balas a media distancia; de lejos pierde fuerza'},
  escopeta:{name:'Escopeta',mag:6,dmg:34,head:60,cool:.75,reload:2.3,pellets:8,spread:.07,muzzle:-.5,kick:1.6,fall:[3.5,12,.15],push:1.1,ap:true,
    desc:'devastadora a bocajarro y los empuja hacia atrás; de lejos casi no hace nada'},
  palomitas:{name:'Palomitas',mag:40,dmg:16,head:42,cool:.07,reload:1.5,pellets:1,spread:.03,auto:true,muzzle:-.2,kick:.25,pop:true,fall:[5,15,.6],slow:1.6,
    desc:'poco daño, pero el caramelo los deja pegados y van más lentos'},
  tactica:{name:'Carabina táctica',mag:24,dmg:55,head:160,cool:.13,reload:1.9,pellets:1,spread:.006,auto:true,muzzle:-.36,kick:.5,laser:true,torch:true,fall:[15,35,.8],pierce:1,pierceK:.6,ap:true,
    desc:'precisa a cualquier distancia y atraviesa a un zombi'},
  rayo:{name:'Rayo Optix',mag:20,dmg:420,head:500,cool:.32,reload:2.0,pellets:1,spread:0,muzzle:-.18,kick:.8,ray:true,pierce:99,pierceK:.85,ap:true,
    desc:'el rayo atraviesa a todos los que estén en línea'}};
/* munición: cada arma trae su cargador y una reserva; cuando se acaba hay que comprar más
   (en la tiza del arma si es de pared, o en la caja de munición junto a la puerta de la Sala 0). [reserva, precio] */
const MUNICION={pistolas:[64,400],subfusiles:[240,600],pistola:[40,250],palomitas:[120,250],subfusil:[120,375],escopeta:[24,500],tactica:[96,750],asalto:[120,750],rayo:[40,1500]};
/* armas dobles (desde la ronda 10): una en cada mano, disparan alternando; usan el modelo de su arma «base» */
WEAPONS.pistolas={name:'Pistolas dobles',base:'pistola',dual:true,mag:16,dmg:45,head:150,cool:.11,reload:1.9,pellets:1,spread:.012,muzzle:-.13,kick:.7,fall:[12,30,.75],desc:'una en cada mano: el doble de balas y de cadencia'};
WEAPONS.subfusiles={name:'Subfusiles dobles',base:'subfusil',dual:true,mag:60,dmg:30,head:70,cool:.05,reload:2.4,pellets:1,spread:.022,auto:true,muzzle:-.25,kick:.4,fall:[6,18,.5],desc:'lluvia de balas: 60 por cargador'};
for(const k in WEAPONS){const m=MUNICION[k]||[60,500];WEAPONS[k].extra=m[0];WEAPONS[k].mun=m[1]}
/* armas definidas después de esta tabla (el rifle de asalto, en arsenal.js) toman aquí su munición: sin esto el rifle no gastaba balas */
function zmMunW(w){const W=WEAPONS[w];if(W&&W.extra==null){const m=MUNICION[w]||[60,500];W.extra=m[0];W.mun=m[1]}return W}
function zmAmmo(w){ZM.ammo=ZM.ammo||{};const W=zmMunW(w);return ZM.ammo[w]||(ZM.ammo[w]={mag:W.mag,res:W.extra})}
function zmSinBalas(){const t=performance.now();if(t-(ZM.sinT||0)<3500)return;ZM.sinT=t;toast(touch?'🔫 Sin balas: compra munición en la caja junto a la Sala 0 o en la tiza del arma':'🔫 Sin balas: compra munición en la caja junto a la Sala 0 o en la tiza del arma · '+K('Q')+' cambia de arma')}
/* daño de un impacto según el arma, la distancia, la cabeza y el zombi */
function zmDamage(W,z,head,dist,nth){const f=W.fall,k=f&&dist>f[0]?Math.max(f[2],1-(1-f[2])*Math.min(1,(dist-f[0])/(f[1]-f[0]))):1;
  return (head?W.head:W.dmg)*k*Math.pow(W.pierceK||.6,nth)*(z.type==='bruto'&&!W.ap?.7:1)*(ZM.up&&ZM.up[ZM.wpn]?2.2:1)}
/* modelos en primera persona de las armas nuevas (la pistola ya está en «gun») */
const gunPistol=gun.children.filter(c=>c!==gun.userData.flash);const gunModels={pistola:gunPistol};
{const dark=new THREE.MeshStandardMaterial({color:0x141518,metalness:.3,roughness:.5,emissive:0x040405,envMapIntensity:.08}),
    wood=new THREE.MeshStandardMaterial({color:0x5a3a22,roughness:.7,emissive:0x0a0604,envMapIntensity:.08}),
    glove=new THREE.MeshStandardMaterial({color:0x1d1d20,roughness:.9,emissive:0x060606,envMapIntensity:.08}),
    neon=new THREE.MeshBasicMaterial({color:0x7dff6a,toneMapped:false}),redM=new THREE.MeshStandardMaterial({color:0x8a1010,roughness:.4,metalness:.4,emissive:0x220000});
  neon.color.setRGB(.8,2.4,.7);
  const mk=(list,geo,mat,x,y,z,rx,rz)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);if(rx)m.rotation.x=rx;if(rz)m.rotation.z=rz;m.visible=false;gun.add(m);list.push(m);return m};
  const B=(w,h,d)=>new THREE.BoxGeometry(w,h,d),C=(r,l,s)=>new THREE.CylinderGeometry(r,r,l,s||10);
  const smg=[];mk(smg,B(.042,.06,.3),dark,0,0,-.03);mk(smg,B(.03,.13,.035),dark,0,-.09,-.06,.12);mk(smg,B(.028,.09,.045),dark,0,-.07,.08,-.25);mk(smg,B(.026,.035,.16),dark,0,-.005,.2);
    mk(smg,C(.009,.09),dark,0,.008,-.22,Math.PI/2);mk(smg,B(.055,.08,.075),glove,.004,-.09,.09,-.25);mk(smg,B(.006,.02,.01),dark,0,.04,-.15);gunModels.subfusil=smg;
  const sg=[];mk(sg,C(.013,.56),dark,0,.01,-.24,Math.PI/2);mk(sg,C(.011,.4),dark,0,-.018,-.17,Math.PI/2);mk(sg,B(.04,.04,.15),wood,0,-.02,-.17);mk(sg,B(.046,.065,.17),dark,0,0,.07);
    mk(sg,B(.04,.085,.24),wood,0,-.035,.27,.12);mk(sg,B(.055,.08,.075),glove,.004,-.07,.12,-.25);gunModels.escopeta=sg;
  const rg=[];mk(rg,C(.03,.15,14),redM,0,0,-.04,Math.PI/2);for(let i=0;i<3;i++)mk(rg,new THREE.TorusGeometry(.027,.006,6,16),neon,0,0,-.13+i*.03);mk(rg,C(.012,.05),neon,0,0,-.16,Math.PI/2);
    mk(rg,B(.028,.1,.045),dark,0,-.07,.05,-.22);mk(rg,new THREE.SphereGeometry(.018,10,8),neon,0,.035,.02);mk(rg,B(.055,.085,.075),glove,.004,-.085,.07,-.22);gunModels.rayo=rg;
  const pc=[];const cm=mk(pc,new THREE.CylinderGeometry(.075,.052,.15,24,1,true),new THREE.MeshStandardMaterial({map:cupTex,roughness:.55,side:THREE.DoubleSide,emissive:0x1a0806}),0,-.02,-.08,-.55);cm.rotation.y=-Math.PI;
  const kf=mk(pc,new THREE.SphereGeometry(.075,14,8,0,Math.PI*2,0,Math.PI/2.6),new THREE.MeshStandardMaterial({color:0xf3e2b0,roughness:.95,emissive:0x3a2a14,flatShading:true}),0,.03,-.115,-.55);kf.scale.y=.6;
  mk(pc,B(.055,.085,.075),glove,.004,-.085,.0,-.3);gunModels.palomitas=pc;
  /* carabina táctica: raíl con linterna y láser */
  const tc=[],olive=new THREE.MeshStandardMaterial({color:0x2c3024,roughness:.6,metalness:.25,emissive:0x050604,envMapIntensity:.08}),
    lensM=new THREE.MeshBasicMaterial({color:0xfff6dc,toneMapped:false});lensM.color.setRGB(3,2.9,2.6);
  mk(tc,B(.044,.06,.3),dark,0,0,-.02);mk(tc,C(.011,.2),dark,0,.006,-.27,Math.PI/2);mk(tc,B(.05,.03,.18),olive,0,-.035,-.13);
  mk(tc,B(.03,.12,.05),dark,0,-.1,-.04,.18);mk(tc,B(.03,.09,.045),olive,0,-.075,.09,-.25);mk(tc,B(.036,.07,.2),olive,0,-.02,.24,.08);
  mk(tc,B(.012,.03,.012),dark,0,.045,-.12);mk(tc,B(.03,.03,.08),dark,0,.045,.03);
  mk(tc,C(.016,.09,12),dark,-.034,-.02,-.17,Math.PI/2);const tl=mk(tc,new THREE.CircleGeometry(.014,14),lensM,-.034,-.02,-.216);tl.rotation.y=Math.PI;
  mk(tc,B(.055,.085,.075),glove,.004,-.085,.1,-.25);gunModels.tactica=tc}
function zmSetWeapon(w){if(ZM.wpn&&ZM.ammo&&ZM.ammo[ZM.wpn])ZM.ammo[ZM.wpn].mag=ZM.mag;ZM.wpn=w;$('zmSwap').hidden=!(ZM.slots&&ZM.slots.length>1&&touch);const W=WEAPONS[w];ZM.mag=zmAmmo(w).mag;ZM.reload=0;ZM.draw=1;const vis=W.base||w;for(const k in gunModels)if(k!==vis)gunModels[k].forEach(m=>m.visible=false);(gunModels[vis]||[]).forEach(m=>m.visible=true);zmDual(W);
  const fl=gun.userData.flash;fl.position.z=W.muzzle;fl.material.color.setRGB(...(W.ray?[1,3,1]:[3,2.4,1.6]));zmFlashL.color.set(W.ray?0x80ff70:0xffc080);zmHud()}
/* rayo verde del arma especial */
const zRayM=new THREE.LineBasicMaterial({color:0x8dff7a,transparent:true,blending:THREE.AdditiveBlending,toneMapped:false});zRayM.color.setRGB(1,3,1);
function zmBeam(to){const from=camera.localToWorld(new THREE.Vector3(.12,-.09,-.4));const g=new THREE.BufferGeometry().setFromPoints([from,to]);const l=new THREE.Line(g,zRayM.clone());scene.add(l);zBlood.push({o:l,t:.12,beam:true})}
/* almacén tras la pared izquierda: se abre con puntos y guarda la caja misteriosa */
const DZ=BMID-3.0,SX0=-BW/2-3.2,SZ0=DZ-1.5,SZ1=DZ+1.5;
{const fl=new THREE.Mesh(new THREE.PlaneGeometry(3.2,3),bm({map:stoneF,color:0x7a7a6a}));fl.rotation.x=-Math.PI/2;fl.position.set(SX0+1.6,BASE_Y+.002,DZ);bsG.add(fl);
  const ce=new THREE.Mesh(new THREE.PlaneGeometry(3.2,3),bm({color:0x0a0a08}));ce.rotation.x=Math.PI/2;ce.position.set(SX0+1.6,FY-.07,DZ);bsG.add(ce);
  bwall(3,BH,SX0,BASE_Y+BH/2,DZ,Math.PI/2,0x8a8a78);bwall(3.2,BH,SX0+1.6,BASE_Y+BH/2,SZ0,0,0x8a8a78);bwall(3.2,BH,SX0+1.6,BASE_Y+BH/2,SZ1,Math.PI,0x8a8a78);
  for(const sz of[-1,1])bwall(.95,BH,-BW/2-.01,BASE_Y+BH/2,DZ+sz*1.025,-Math.PI/2,0x8a8a78);bwall(1.1,BH-2.15,-BW/2-.01,BASE_Y+2.15+(BH-2.15)/2,DZ,-Math.PI/2,0x8a8a78)}
const zPlanks=[];{const pm=bm({color:0x5a3e26});[[1.05,-.35,.25],[.95,.55,-.3],[1.1,1.35,.15],[1.0,1.85,-.2]].forEach(([w,y,r])=>{const p=new THREE.Mesh(new THREE.BoxGeometry(.06,.16,w),pm);p.position.set(-BW/2+.05,BASE_Y+.6+y*.62+.35,DZ);p.rotation.x=r;bsG.add(p);zPlanks.push({p,y0:p.position.y,r0:r,v:0})})}
/* dibujos de tiza en la pared con el precio */
function chalk(lines,draw,w,h){return bm({transparent:true,depthWrite:false,map:(()=>{const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const x=c.getContext('2d');x.strokeStyle='rgba(235,235,225,.85)';x.fillStyle='rgba(235,235,225,.9)';x.lineWidth=5;x.lineJoin='round';draw(x,c.width,c.height);
  x.textAlign='center';x.font='800 46px "Big Shoulders Display",Impact,sans-serif';lines.forEach((l,i)=>x.fillText(l,c.width/2,c.height-20-(lines.length-1-i)*50));const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t})()})}
function wallSign(mat,x,z,ry,w,h,y){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.position.set(x,BASE_Y+(y||1.45),z);m.rotation.y=ry;m.translateZ(.03);bsG.add(m);return m}
const gunOutline=(pts)=>(x,w,h)=>{x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a*w,b*h):x.moveTo(a*w,b*h));x.closePath();x.stroke()};
wallSign(chalk(['SUBFUSIL','750'],gunOutline([[.1,.25],[.75,.25],[.78,.3],[.9,.3],[.9,.36],[.75,.36],[.62,.38],[.6,.62],[.52,.62],[.5,.4],[.38,.4],[.36,.55],[.3,.55],[.28,.4],[.1,.4]]),1,.8),1.35,BZ0,0,.95,.76);
wallSign(chalk(['ESCOPETA','1000'],gunOutline([[.04,.3],[.62,.3],[.62,.26],[.96,.26],[.96,.33],[.62,.36],[.5,.38],[.3,.52],[.18,.54],[.2,.4],[.04,.38]]),1,.8),BW/2,BMID-2.3,-Math.PI/2,1.0,.8);
wallSign(chalk(['ALMACÉN','1000'],(x,w,h)=>{x.beginPath();x.moveTo(w*.3,h*.55);x.lineTo(w*.5,h*.15);x.lineTo(w*.7,h*.55);x.closePath();x.stroke();x.font='900 70px sans-serif';x.textAlign='center';x.fillText('?',w*.5,h*.5)},1,.8),-BW/2,DZ+1.05,Math.PI/2,.7,.56,1.9);
/* caja misteriosa */
const zBox={g:new THREE.Group(),lid:new THREE.Group(),spin:0,ready:null,glow:null};
{const g=zBox.g;g.position.set(SX0+.55,BASE_Y,DZ);g.rotation.y=Math.PI/2;bsG.add(g);const wood=bm({map:bsTex(128,(x,w)=>{x.fillStyle='#4a3020';x.fillRect(0,0,w,w);for(let i=0;i<6;i++){x.fillStyle='rgba(0,0,0,.35)';x.fillRect(0,i*w/6,w,2)}x.fillStyle='rgba(120,200,255,.9)';x.font='900 80px sans-serif';x.textAlign='center';x.fillText('?',w/2,w*.78)}),color:0xb0a090});
  const base=new THREE.Mesh(new THREE.BoxGeometry(1.0,.45,.5),wood);base.position.y=.4;g.add(base);const st=new THREE.Mesh(new THREE.BoxGeometry(1.1,.18,.6),bm({color:0x2a1c12}));st.position.y=.09;g.add(st);
  zBox.lid.position.set(0,.625,-.25);g.add(zBox.lid);const lid=new THREE.Mesh(new THREE.BoxGeometry(1.0,.08,.5),wood);lid.position.set(0,.04,.25);zBox.lid.add(lid);
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x60b8ff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.35}));gl.scale.set(1.8,2.6,1);gl.position.y=1.2;g.add(gl);zBox.glow=gl}
const STATIONS=[{id:'pistolas',w:'pistolas',price:2500,x:BW/2-.85,z:BMID+2.6,label:'Pistolas dobles',ronda:10},{id:'mun',price:0,x:-4.3,z:BZ0+.85,label:'Munición'},{id:'subfusil',w:'subfusil',price:750,x:1.35,z:BZ0+.85,label:'Subfusil'},{id:'escopeta',w:'escopeta',price:1000,x:BW/2-.85,z:BMID-2.3,label:'Escopeta'},
  {id:'door',price:1000,x:-BW/2+.85,z:DZ,label:'Abrir el almacén'},{id:'box',price:950,x:SX0+1.4,z:DZ,label:'Caja misteriosa'}];
function zmStation(){const [px,pz]=bsLocal(P.x,P.z);let best=null,bd=1.35;for(const s of STATIONS){if(s.ronda&&(ZM.round||0)<s.ronda)continue;if(s.id==='door'&&bsStore)continue;if(s.id==='box'&&!bsStore)continue;if(s.opens&&BZONES[s.opens])continue;if(s.zone&&!BZONES[s.zone])continue;if(s.id==='elixir'&&ZM.maxHp>100)continue;if(s.id==='laser'&&ZM.laser)continue;if(s.perk&&ZM.perk&&ZM.perk[s.perk])continue;if(s.id==='mejora'&&ZM.up&&ZM.up[ZM.wpn])continue;const d=Math.hypot(px-s.x,pz-s.z);if(d<bd){bd=d;best=s}}return best}
function zmBuy(){const s=ZM.buy;if(!s||ZM.state!=='on')return;
  if(s.id==='box'&&(zBox.spin>0||zBox.ready)){if(zBox.ready){zmGive(zBox.ready);toast('🎁 ¡'+WEAPONS[zBox.ready].name+'! '+(WEAPONS[zBox.ready].desc||''),4.5);zBox.ready=null;zBox.lidT=0}return}
  const [,precio,mun]=zmStLabel(s);
  if(mun){const W=WEAPONS[mun],a=zmAmmo(mun);if(a.res>=W.extra&&(mun!==ZM.wpn||ZM.mag>=W.mag)){toast('🎒 Ya vas cargado de munición para '+W.name.toLowerCase());return}
    if(ZM.pts<precio){toast('💀 Te faltan '+(precio-ZM.pts)+' puntos');zmClick(900);return}
    ZM.pts-=precio;a.res=W.extra;if(mun===ZM.wpn&&ZM.reload<=0&&ZM.mag<W.mag){const take=W.mag-ZM.mag;ZM.mag=W.mag}zmHud();toast('🎒 Munición de '+W.name.toLowerCase()+' llena');
    if(AU.on){noiseHit(2200,'bandpass',.08,.3);setTimeout(()=>{zmClick(1600);zmClick(3000)},120)}return}
  if(ZM.pts<s.price){toast('💀 Te faltan '+(s.price-ZM.pts)+' puntos');zmClick(900);return}
  ZM.pts-=s.price;zmHud();{const hk=s.w==='tactica'?'tactica':s.w?'arma':s.opens?'zone':s.id;if(ZM_HINTS[hk])setTimeout(()=>ctxHint(ZM_HINTS[hk](),6),600)}if(AU.on){noiseHit(3000,'bandpass',.06,.3);setTimeout(()=>noiseHit(4200,'bandpass',.06,.25),90)}
  if(s.w){zmGive(s.w);toast('🔫 '+s.label+': '+WEAPONS[s.w].desc,4.5)}
  else if(s.id==='door'){bsStore=true;zPlanks.forEach((p,i)=>p.v=.01+i*.12);toast('🚪 El almacén está abierto… ¿qué guardaba el esqueleto?');if(AU.on){noiseHit(300,'lowpass',.6,.8,80);setTimeout(()=>noiseHit(250,'lowpass',.5,.7,70),300)}}
  else if(s.opens)zOpenZone(s.opens);
  else if(s.perk){ZM.perk=ZM.perk||{};ZM.perk[s.perk]=true;toast(s.msg,4.5);if(AU.on){zmChord([294,370,440,587],1.6,.06);noiseHit(3500,'bandpass',.1,.25)}}
  else if(s.id==='laser'){ZM.laser=true;toast('🔴 Mira láser montada: más precisión con todas las armas');if(AU.on){SFX.tone(1200,.15,.05,'square',2400);noiseHit(3000,'bandpass',.05,.3)}}
  else if(s.id==='elixir'){ZM.maxHp=200;ZM.hp=200;toast('🧪 Elixir 67: aguantas el doble de golpes');if(AU.on){noiseHit(600,'bandpass',.4,.4,2400);setTimeout(()=>zmChord([196,247,294],1.4,.06),300)}}
  else if(s.id==='mejora'){ZM.up=ZM.up||{};ZM.up[ZM.wpn]=true;ZM.mag=WEAPONS[ZM.wpn].mag;zmAmmo(ZM.wpn).res=WEAPONS[ZM.wpn].extra;zmHud();toast('✨ '+WEAPONS[ZM.wpn].name+' mejorada: el doble de daño');if(AU.on){zmChord([262,330,392,523],1.8,.06);noiseHit(4000,'highpass',.6,.15)}}
  else if(s.id==='box'){zBox.spin=3.2;const pool=['subfusil','escopeta','tactica',...(ARS.state===2?['asalto']:[]),...(ZM.round>=10?['pistolas','subfusiles']:[])].filter(k=>k!==ZM.slots[0]);zBox.pick=(ZM.slots[0]!=='rayo'&&(Math.random()<.3||!pool.length))?'rayo':pool[Math.random()*pool.length|0];
    if(AU.on)zmChord([220,277,330,440],3,.05)}}
/* ---- recarga animada: cargador que cae, otro que entra, corredera, cartuchos uno a uno, pila del rayo, palomitas que rellenan ---- */
const RL={parts:{},drops:[],ev:{},shell:null};
{const metal=new THREE.MeshStandardMaterial({color:0x141518,metalness:.3,roughness:.5,emissive:0x040405,envMapIntensity:.08});
  const pm=new THREE.Mesh(new THREE.BoxGeometry(.022,.085,.032),metal);pm.position.set(0,-.12,.072);pm.rotation.x=-.22;pm.visible=false;gun.add(pm);gunModels.pistola.push(pm);RL.parts.pistolaMag=pm;
  RL.parts.subfusilMag=gunModels.subfusil[1];RL.parts.tacticaMag=gunModels.tactica[3];RL.parts.escopetaPump=gunModels.escopeta[2];RL.parts.rayoCell=gunModels.rayo[6];RL.parts.rayoRings=gunModels.rayo.slice(1,4);RL.parts.popFill=gunModels.palomitas[1];
  const sh=new THREE.Mesh(new THREE.CylinderGeometry(.009,.009,.045,10),new THREE.MeshStandardMaterial({color:0xb01818,roughness:.4,emissive:0x200000}));sh.rotation.x=Math.PI/2;sh.visible=false;gun.add(sh);RL.shell=sh;
  for(const k in RL.parts){const p=RL.parts[k];if(Array.isArray(p))p.forEach(m=>m.userData.p0=m.position.clone());else{p.userData.p0=p.position.clone();p.userData.r0=p.rotation.clone();p.userData.s0=p.scale.clone()}}
  gun.userData.slide.userData.p0=gun.userData.slide.position.clone()}
/* un cargador vacío sale despedido y cae al suelo */
function rlDrop(m){m.updateMatrixWorld();const c=m.clone();c.visible=true;m.getWorldPosition(c.position);m.getWorldQuaternion(c.quaternion);c.scale.multiplyScalar(.72);scene.add(c);
  const d=new THREE.Vector3();camera.getWorldDirection(d);RL.drops.push({m:c,v:new THREE.Vector3(d.x*.6+(Math.random()-.5)*.4,-.5,d.z*.6),t:1.3,fy:P.y+.02})}
function updateDrops(dt){for(let i=RL.drops.length-1;i>=0;i--){const q=RL.drops[i];q.t-=dt;q.v.y-=9.8*dt;q.m.position.addScaledVector(q.v,dt);q.m.rotation.x+=dt*9;q.m.rotation.z+=dt*5;
  if(q.m.position.y<q.fy){q.m.position.y=q.fy;q.v.set(q.v.x*.3,Math.abs(q.v.y)*.25,q.v.z*.3);if(!q.hit){q.hit=true;if(AU.on)noiseHit(2400,'bandpass',.05,.18)}}
  if(q.t<=0){scene.remove(q.m);RL.drops.splice(i,1)}}}
const rlOnce=(k,fn)=>{if(!RL.ev[k]){RL.ev[k]=true;fn()}};
const ease=x=>x<0?0:x>1?1:x*x*(3-2*x),seg=(p,a,b)=>ease((p-a)/(b-a));
/* p va de 0 a 1 durante la recarga; devuelve el giro extra del arma */
function rlAnim(p){const w=WEAPONS[ZM.wpn].base||ZM.wpn,P0=o=>o.userData.p0;let tilt=0,roll=0,lift=0;
  const reset=()=>{const s=gun.userData.slide;s.position.copy(P0(s));for(const k in RL.parts){const o=RL.parts[k];if(Array.isArray(o))o.forEach(m=>{m.position.copy(m.userData.p0);m.rotation.z=0});else{o.position.copy(o.userData.p0);o.scale.copy(o.userData.s0);o.visible=(gunModels[WEAPONS[ZM.wpn].base||ZM.wpn]||[]).includes(o)}}RL.shell.visible=false};
  if(p<0){reset();RL.ev={};return{tilt,roll,lift}}
  if((w==='pistola'||w==='subfusil'||w==='tactica'||w==='asalto')&&RL.parts[w+'Mag']){const m=RL.parts[w+'Mag'],o=P0(m),down=w==='pistola'?-.13:-.15;
    roll=seg(p,0,.15)*.55-seg(p,.85,1)*.55;tilt=-seg(p,0,.15)*.25+seg(p,.85,1)*.25;
    if(p<.18){m.visible=true;m.position.set(o.x,o.y+down*seg(p,.05,.18),o.z)}
    else if(p<.3){m.visible=false;rlOnce('out',()=>{m.visible=true;m.position.set(o.x,o.y+down,o.z);rlDrop(m);m.visible=false;sndArma('saca')||zmClick(2600)})}
    else if(p<.62){m.visible=true;const k=seg(p,.3,.6);m.position.set(o.x+(1-k)*.05,o.y+down*(1-k)-.1*(1-k),o.z)}
    else{m.position.copy(o);m.visible=true;rlOnce('in',()=>{sndArma('mete')||(zmClick(1600),zmClick(3400))})}
    const s=gun.userData.slide;if(w==='pistola'){const r=p>.7&&p<.86?Math.sin(seg(p,.7,.86)*Math.PI):0;s.position.z=P0(s).z+r*.045;if(p>.78)rlOnce('rack',()=>{sndPlay('pist-corredera',{g:.55,jit:.05})||(zmClick(3800),setTimeout(()=>zmClick(1300),70))})}
    else{lift=p>.68&&p<.84?Math.sin(seg(p,.68,.84)*Math.PI)*.02:0;if(p>.74)rlOnce('rack',()=>{(/subfusil/.test(w)?sndPlay('smg-cerrojo',{g:.55}):sndPlay('rifle-cerrojo-atras',{g:.55})&&sndPlay('rifle-cerrojo-suelta',{g:.55,dl:.16}))||(zmClick(3200),setTimeout(()=>zmClick(1100),80))})}}
  else if(w==='escopeta'){roll=-seg(p,0,.12)*.7+seg(p,.82,.95)*.7;tilt=seg(p,0,.12)*.15-seg(p,.82,.95)*.15;
    const n=4,sh=RL.shell;for(let i=0;i<n;i++){const a=.12+i*.17,b=a+.15;if(p>a&&p<b){const k=seg(p,a,b);sh.visible=true;sh.position.set(.0,-.07+k*.04,.05-k*.09);rlOnce('s'+i,()=>{})}
      if(p>=b)rlOnce('si'+i,()=>{if(AU.on&&!sndPlay('esc-cartucho',{g:.5,jit:.08})){noiseHit(1800,'bandpass',.05,.3);noiseHit(400,'lowpass',.06,.25)}})}
    if(p>.8)sh.visible=false;const pump=RL.parts.escopetaPump,o=P0(pump);const r=p>.84&&p<.97?Math.sin(seg(p,.84,.97)*Math.PI):0;pump.position.z=o.z+r*.08;
    if(p>.88)rlOnce('pump',()=>{if(AU.on&&!sndPlay('esc-bomba',{g:.65})){noiseHit(900,'bandpass',.12,.45,400);setTimeout(()=>noiseHit(1400,'bandpass',.1,.4,600),140)}})}
  else if(w==='rayo'){roll=Math.sin(seg(p,0,1)*Math.PI)*.4;tilt=-Math.sin(seg(p,0,1)*Math.PI)*.3;
    RL.parts.rayoRings.forEach((m,i)=>{m.rotation.z=p*40*(i%2?-1:1);m.position.z=m.userData.p0.z-Math.sin(p*Math.PI)*.01*(i+1)});
    const c=RL.parts.rayoCell,o=P0(c);if(p<.3){c.position.set(o.x,o.y+seg(p,.05,.3)*.09,o.z)}else if(p<.4){c.visible=false;rlOnce('cell',()=>{c.visible=true;rlDrop(c);c.visible=false})}
    else{c.visible=true;const k=seg(p,.4,.7);c.position.set(o.x,o.y+(1-k)*.09,o.z);c.scale.setScalar(.6+.4*k+.25*Math.sin(p*40)*(1-k))}
    rlOnce('zap',()=>{if(AU.on){const ac=AU.ctx,t=aNow(),os=ac.createOscillator(),g=ac.createGain();os.type='sine';os.frequency.setValueAtTime(220,t);os.frequency.exponentialRampToValueAtTime(1600,t+ZM.reloadDur*.9);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.07,t+.2);g.gain.setValueAtTime(.07,t+ZM.reloadDur*.85);g.gain.exponentialRampToValueAtTime(.0001,t+ZM.reloadDur);os.connect(g).connect(AU.master);os.start(t);os.stop(t+ZM.reloadDur+.05)}})}
  else if(w==='palomitas'){roll=seg(p,0,.2)*.5-seg(p,.8,1)*.5;tilt=-seg(p,0,.2)*.5+seg(p,.8,1)*.5;const f=RL.parts.popFill,s0=f.userData.s0;const k=p<.2?1-seg(p,0,.2)*.9:.1+seg(p,.25,.8)*.9;f.scale.set(s0.x*(.5+.5*k),s0.y*k,s0.z*(.5+.5*k));
if(p>.25&&p<.8&&!RL.ev['c'+Math.floor(p*14)]){RL.ev['c'+Math.floor(p*14)]=true;if(AU.on)noiseHit(1200+Math.random()*2400,'bandpass',.04,.22)}}
  return{tilt,roll,lift}}

function zmGive(w){if(ZM.ammo)delete ZM.ammo[w];ZM.slots[0]=w;zmSetWeapon(w)}
function zmSwap(){if(!ZM.slots||ZM.slots.length<2||ZM.reload>0)return;const i=ZM.slots.indexOf(ZM.wpn);zmSetWeapon(ZM.slots[(i+1)%ZM.slots.length]);zmClick(2200)}
/* palomitas que salen volando al disparar */
const POPS=[];
function zmPopShot(){const o=camera.localToWorld(new THREE.Vector3(.11,-.07,-.42)),d=new THREE.Vector3();camera.getWorldDirection(d);
  const m=new THREE.Mesh(kern.geometry,kern.material);m.position.copy(o);m.scale.setScalar(1.4);scene.add(m);POPS.push({m,v:d.multiplyScalar(16).add(new THREE.Vector3((Math.random()-.5)*1.2,1+Math.random(),(Math.random()-.5)*1.2)),t:.7});if(POPS.length>40){const q=POPS.shift();scene.remove(q.m)}}
function updatePops(dt){for(let i=POPS.length-1;i>=0;i--){const q=POPS[i];q.t-=dt;q.v.y-=9.8*dt;q.m.position.addScaledVector(q.v,dt);q.m.rotation.x+=dt*12;if(q.t<=0){scene.remove(q.m);POPS.splice(i,1)}}}
function zmStoreReset(){zZonesReset();bsStore=false;zPlanks.forEach(p=>{p.v=0;p.p.visible=true;p.p.position.y=p.y0;p.p.rotation.set(p.r0,0,0)});zBox.spin=0;zBox.ready=null;zBox.lid.rotation.x=0}
function updateZm2(t,dt){
  /* tablones que caen */
  zPlanks.forEach(p=>{if(!p.v||!p.p.visible)return;p.v+=dt;if(p.v>.15){const k=p.v-.15;p.p.position.y=Math.max(BASE_Y+.04,p.y0-k*k*5);p.p.rotation.x=p.r0+k*2.2;p.p.position.x=-BW/2+.05+k*.6;if(p.v>2.6)p.p.visible=false}});
  /* caja: gira armas durante 3 s y luego ofrece una */
  const open=zBox.spin>0||zBox.ready;zBox.lid.rotation.x+=((open?-1.1:0)-zBox.lid.rotation.x)*(1-Math.exp(-dt*6));zBox.glow.material.opacity=open?.8+.2*Math.sin(t*20):.3+.08*Math.sin(t*2);
  if(zBox.spin>0){zBox.spin-=dt;$('zmBuy').textContent='🎁 '+WEAPONS[Object.keys(WEAPONS)[Math.floor(t*9)%4]].name+'…';if(zBox.spin<=0){zBox.spin=0;zBox.ready=zBox.pick;zBox.readyT=8;if(AU.on)zmChord([440,554,659],1.2,.06)}}
  if(zBox.ready){zBox.readyT-=dt;if(zBox.readyT<=0){zBox.ready=null;toast('La caja se ha tragado el arma…')}}
  /* disparo automático */
  const W=WEAPONS[ZM.wpn||'pistola'];if(W.auto&&ZM.trig)zmFire();
  /* compras */
  const s=ZM.state==='on'?zmStation():null;ZM.buy=s;const b=$('zmBuy');
  if(s&&!(s.id==='box'&&zBox.spin>0)){b.textContent=(touch?'':'E · ')+(s.id==='box'&&zBox.ready?'Coger '+WEAPONS[zBox.ready].name:(([l,p])=>l+' — '+p+' pts')(zmStLabel(s)));b.classList.add('on');$('zmBuyBtn').hidden=!touch}
  else if(!(s&&s.id==='box'&&zBox.spin>0)){b.classList.remove('on');$('zmBuyBtn').hidden=true}}
/* ranking compartido */
const ZR={last:null,top:[]};
function zmRankRender(){const ol=$('zrList');ol.textContent='';if(!ZR.top.length){const li=document.createElement('li');li.className='tbempty';li.textContent='Aún no hay nadie. ¡Sé el primero!';ol.append(li);return}
  ZR.top.forEach((r,i)=>{const li=document.createElement('li');const a=document.createElement('b');a.textContent=(i+1)+'. '+r.name;const c=document.createElement('span');c.textContent=r.rounds+' rondas · '+r.pts+' pts';li.append(a,c);ol.append(li)})}
async function zmRankLoad(){try{const r=await fetch('/api/zombis',{cache:'no-store'});const j=await r.json();ZR.top=j.top||[]}catch(e){}zmRankRender()}
function zmRankOpen(res){ZR.last=res||null;$('zrForm').hidden=!ZR.last;$('zrMine').textContent=ZR.last?`Tu partida: ${ZR.last.rounds} rondas · ${ZR.last.pts} puntos`:'Supera al menos una ronda para entrar en el ranking.';$('zrErr').textContent='';
  try{$('zrName').value=localStorage.getItem('optix-zm-name')||$('tbName').value||''}catch(e){}openMenu('zmrank');zmRankLoad()}
async function zmRankSend(e){e.preventDefault();if(!ZR.last)return;const name=$('zrName').value.trim();$('zrErr').textContent='';
  try{localStorage.setItem('optix-zm-name',name)}catch(err){}
  try{const r=await fetch('/api/zombis',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name,rounds:ZR.last.rounds,pts:ZR.last.pts})});const j=await r.json();
    if(!r.ok){$('zrErr').textContent=j.error||'No se ha podido guardar.';return}ZR.top=j.top||ZR.top;ZR.last=null;$('zrForm').hidden=true;$('zrMine').textContent='✅ ¡Guardado en el ranking!';zmRankRender()}
  catch(err){$('zrErr').textContent='Sin conexión: prueba de nuevo en un rato.'}}

/* qué se compra en cada sitio: la caja de munición rellena el arma que llevas; la tiza de un arma que ya tienes vende su munición */
function zmStLabel(s){if(s.id==='mun'){const W=WEAPONS[ZM.wpn||'pistola'];return ['Munición de '+W.name.toLowerCase(),W.mun,ZM.wpn]}
  if(s.w&&ZM.slots&&ZM.slots.includes(s.w)){const W=WEAPONS[s.w];return ['Munición de '+W.name.toLowerCase(),Math.round(W.mun),s.w]}
  return [s.label,s.price,null]}
/* la caja de munición: caja militar junto a la puerta de la Sala 0, con su tiza */
{const g=new THREE.Group();g.position.set(-4.3,BASE_Y,BZ0+.38);bsG.add(g);const verde=bm({color:0x3a4a2a}),metal=bm({color:0x2a2a26});
  const c=new THREE.Mesh(new THREE.BoxGeometry(.9,.42,.5),verde);c.position.y=.21;g.add(c);const t=new THREE.Mesh(new THREE.BoxGeometry(.94,.06,.54),metal);t.position.y=.45;g.add(t);
  for(const sx of[-1,1]){const a=new THREE.Mesh(new THREE.BoxGeometry(.04,.08,.2),metal);a.position.set(sx*.47,.3,0);g.add(a)}
  const lb=new THREE.Mesh(new THREE.PlaneGeometry(.5,.16),bm({map:bsTex(128,(x,w)=>{x.fillStyle='#e8d040';x.fillRect(0,0,w,w);x.fillStyle='#1a1a10';x.font='900 44px "Big Shoulders Display",Impact,sans-serif';x.textAlign='center';x.fillText('AMMO',w/2,w*.62)})}));lb.position.set(0,.22,.252);g.add(lb);
  for(let i=0;i<5;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.014,.014,.07,8),bm({color:0xc8a040}));b.position.set(-.25+i*.07,.52,.05*(i%2));g.add(b)}}
wallSign(chalk(['MUNICIÓN'],(x,w,h)=>{for(let i=0;i<4;i++){const X=w*(.3+i*.13);x.beginPath();x.moveTo(X,h*.62);x.lineTo(X,h*.3);x.quadraticCurveTo(X+w*.04,h*.16,X+w*.08,h*.3);x.lineTo(X+w*.08,h*.62);x.closePath();x.stroke()}},1,.6),-4.3,BZ0,0,.9,.54,1.45);

/* la segunda arma, en la mano izquierda: copia del modelo de la base, en espejo; dispara cuando le toca (ZM.izq) */
const gun2=new THREE.Group();camera.add(gun2);gun2.visible=false;
{const f=gun.userData.flash.clone();f.material=gun.userData.flash.material.clone();f.visible=false;gun2.add(f);gun2.userData.flash=f}
function zmDual(W){for(let i=gun2.children.length-1;i>=0;i--){const c=gun2.children[i];if(c!==gun2.userData.flash)gun2.remove(c)}gun2.visible=!!W.dual;if(!W.dual)return;
  (gunModels[W.base]||[]).forEach(m=>{if(!m.visible)return;const c=m.clone();c.visible=true;gun2.add(c)});gun2.userData.flash.position.copy(gun.userData.flash.position)}
/* tiza de las armas dobles: aparece en la ronda 10 */
const dualSign=wallSign(chalk(['DOBLES','2500'],(x,w,h)=>{const g=(ox,fl)=>{x.beginPath();[[.1,.3],[.42,.3],[.42,.38],[.3,.4],[.28,.6],[.2,.6],[.2,.4],[.1,.4]].forEach(([a,b],i)=>{const X=w*(fl?ox+(.5-a):ox+a),Y=h*b;i?x.lineTo(X,Y):x.moveTo(X,Y)});x.closePath();x.stroke()};g(.0,false);g(.5,true)},1,.8),BW/2,BMID+2.6,-Math.PI/2,1.0,.8);
dualSign.visible=false;
