/* Máquina de cromos y tirar las palomitas al suelo. */
/* ---------- MÁQUINA DE CROMOS: los sobres solo salen de aquí ---------- */
const VEND={g:new THREE.Group(),busy:false,coil:null,pack:null,t:0};
{const g=VEND.g;g.position.set(-3.2,FY,LZ1-.42);g.rotation.y=Math.PI;scene.add(g);
  const red=new THREE.MeshStandardMaterial({color:0xc8141e,roughness:.35,metalness:.2,emissive:0x2a0204});
  const white=new THREE.MeshStandardMaterial({color:0xf2eee6,roughness:.4});const yel=new THREE.MeshStandardMaterial({color:0xffc81e,roughness:.35,metalness:.3,emissive:0x302000});
  const dark=new THREE.MeshStandardMaterial({color:0x121216,roughness:.6});
  const B=(w,h,d,x,y,z,m)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);g.add(b);return b};
  const body=B(1.05,1.95,.72,0,.975,0,red);B(1.07,.08,.74,0,1.98,0,yel);B(1.07,.06,.74,0,.03,0,dark);
  B(.7,1.15,.02,-.12,1.25,.365,dark);                                           /* hueco del escaparate */
  const glass=new THREE.Mesh(new THREE.PlaneGeometry(.7,1.15),new THREE.MeshStandardMaterial({color:0xbfe6ff,transparent:true,opacity:.18,roughness:.05,metalness:.2,depthWrite:false}));glass.position.set(-.12,1.25,.53);for(const [w,h,x,y] of[[.78,.05,-.12,1.85],[.78,.05,-.12,.65],[.05,1.25,-.49,1.25],[.05,1.25,.25,1.25]])B(w,h,.18,x,y,.45,yel);g.add(glass);
  /* sobres de colores en tres baldas */
  const cols=['#ff3b4a','#1d6fe0','#ffc81e','#25b35a','#9b4dff','#ff7a1e'];
  const packT=c=>canvasTex(128,(x,w)=>{x.fillStyle=c;x.fillRect(0,0,w,w);const gr=x.createLinearGradient(0,0,w,w);gr.addColorStop(0,'rgba(255,255,255,.45)');gr.addColorStop(.5,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(255,255,255,.3)');x.fillStyle=gr;x.fillRect(0,0,w,w);
    x.fillStyle='#fff';x.beginPath();for(let i=0;i<10;i++){const a=i/10*Math.PI*2-Math.PI/2,r=i%2?18:40;x.lineTo(w/2+Math.cos(a)*r,w*.42+Math.sin(a)*r)}x.fill();x.fillStyle='#111';x.font='900 26px "Big Shoulders Display",Impact,sans-serif';x.textAlign='center';x.fillText('OPTIX',w/2,w*.88)});
  const packTs=cols.map(packT);VEND.packTs=packTs;
  for(let r=0;r<3;r++){B(.68,.025,.16,-.12,.78+r*.36,.44,white);for(let c=0;c<4;c++){const p=new THREE.Mesh(new THREE.PlaneGeometry(.13,.2),new THREE.MeshStandardMaterial({map:packTs[(r*4+c)%6],roughness:.4,emissive:0x111111}));p.position.set(-.39+c*.18,.905+r*.36,.47);p.rotation.x=-.08;g.add(p)}}
  /* espiral que gira al comprar */
  const coil=new THREE.Mesh(new THREE.TorusGeometry(.06,.006,6,40,Math.PI*8),new THREE.MeshStandardMaterial({color:0xbbbbbb,metalness:.9,roughness:.25}));coil.scale.z=3;coil.rotation.y=Math.PI/2;coil.position.set(-.12+.18*.5,1.62,.44);g.add(coil);VEND.coil=coil;
  /* panel lateral: precio y ranura */
  const pan=new THREE.Mesh(new THREE.PlaneGeometry(.26,.7),new THREE.MeshBasicMaterial({toneMapped:false,map:canvasTex(256,(x,w)=>{x.fillStyle='#16161c';x.fillRect(0,0,w,w);x.fillStyle='#ffc81e';x.textAlign='center';x.font='900 60px "Big Shoulders Display",Impact,sans-serif';x.fillText('1',w/2,60);x.font='70px sans-serif';x.fillText('🎟️',w/2,140);
    x.font='800 30px "Big Shoulders Display",Impact,sans-serif';x.fillStyle='#fff';x.fillText('=',w/2,175);x.fillText('1 SOBRE',w/2,212);x.fillStyle='#333';x.fillRect(w/2-30,232,60,10);x.fillStyle='#ff3b4a';x.fillRect(w/2-16,244,32,6)})}));
  pan.material.map.repeat.set(1,1);pan.position.set(.37,1.35,.365);pan.scale.set(1,1,1);g.add(pan);
  const btn=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.03,20),new THREE.MeshStandardMaterial({color:0x25b35a,emissive:0x0a4018,roughness:.3}));btn.rotation.x=Math.PI/2;btn.position.set(.37,.92,.375);g.add(btn);
  /* bandeja de salida */
  B(.6,.22,.04,-.12,.42,.37,dark);B(.62,.03,.16,-.12,.32,.42,yel);
  const pk=new THREE.Mesh(new THREE.PlaneGeometry(.13,.2),new THREE.MeshStandardMaterial({map:packTs[0],roughness:.4,emissive:0x111111,side:THREE.DoubleSide}));pk.visible=false;g.add(pk);VEND.pack=pk;
  /* rótulo de neón */
  const ns=neonSign('CROMOS',1.0,.3,'#ffc81e','rgba(255,200,30,.6)');ns.position.set(0,2.2,.0);ns.rotation.y=0;g.add(ns);
  const L=new THREE.PointLight(0xffd080,.7,4,2);L.position.set(-3.2,FY+1.6,LZ1-1.4);scene.add(L);
  regAct('vending','máquina de cromos: 1 🎟️ = 1 sobre',[body,glass,btn,pan],vendBuy);
  /* máquina expendedora de cromos de Fran: mueble del modelo, su espiral gira al comprar y el sobre cae a su boca de recogida */
  model('media/models/maquina-cromos-optix.glb',{parent:g,x:0,y:0,z:-.02,rx:-Math.PI/2,cx:0,cz:0,h:1.88,near:30,onload:mg=>{glbFixN(mg);let sp=null;
    mg.traverse(o=>{if(!o.isMesh)return;if(/^espiral_dispensadora/.test(o.name))sp=o;if(/^cristal/.test(o.name)){o.visible=false;return}if(/^cromo_expuesto/.test(o.name)){o.geometry.translate(0,-.108,0);o.material.emissive=o.material.color.clone().multiplyScalar(.5)}o.userData.action='vending';lobbyTargets.push(o)});
    const keep=new Set([ns,pk,mg]);g.children.forEach(o=>{if(!keep.has(o)&&!o.isLight){o.visible=false;const i=lobbyTargets.indexOf(o);if(i>=0)lobbyTargets.splice(i,1)}});
    if(sp){mg.updateMatrixWorld(true);const piv=new THREE.Group();sp.geometry.computeBoundingBox();const c=sp.geometry.boundingBox.getCenter(new THREE.Vector3());sp.localToWorld(c);mg.worldToLocal(c);piv.position.copy(c);mg.add(piv);piv.updateMatrixWorld(true);piv.attach(sp);VEND.coil=piv;VEND.sp=c.clone()}
    const lab=new THREE.Mesh(new THREE.PlaneGeometry(.4,.095),new THREE.MeshBasicMaterial({toneMapped:false,map:rectTex(512,122,(x,W,H)=>{x.fillStyle='#1a1410';x.fillRect(0,0,W,H);x.fillStyle='#f0c860';x.textAlign='center';x.textBaseline='middle';x.font='900 54px "Big Shoulders Display",Impact,sans-serif';x.fillText('1 🎟️ = 1 SOBRE',W/2,H/2+3)})}));
    lab.position.set(0,1.84,.425);mg.add(lab);ns.position.set(0,2.1,0);VEND.glb=true;glbMerge(mg,'vending',o=>o===lab||(VEND.coil&&VEND.coil!==VEND.coil0&&(o.parent===VEND.coil)))}});
  setTimeout(()=>LOBBY_BLOCKS.push([-3.8,-2.6,LZ1-1.0,LZ1]),0)}
function vendBuy(){if(VEND.busy)return;if(wallet.t<1){spendTicket('Un sobre de cromos');return}
  VEND.busy=true;VEND.t=0;VEND.pack.material.map=VEND.packTs[Math.random()*VEND.packTs.length|0];VEND.pack.material.needsUpdate=true;
  if(AU.on){noiseHit(2600,'bandpass',.08,.25);for(let i=0;i<6;i++)setTimeout(()=>noiseHit(900,'bandpass',.06,.12),150+i*110);setTimeout(()=>{noiseHit(220,'lowpass',.25,.5,80);noiseHit(1800,'bandpass',.05,.2)},950)}}
function updateVend(t,dt){if(!VEND.busy)return;VEND.t+=dt;const k=VEND.t,p=VEND.pack;
  const y0=VEND.glb?VEND.sp.y+.06:1.53,z0=VEND.glb?.43:.46,fall=VEND.glb?y0-.24:1.15,zf=VEND.glb?.44:.5;
  if(k<.9){VEND.coil.rotation.x+=dt*7;p.visible=true;p.position.set(-.03,y0,z0+k*.06)}
  else if(k<1.25){const f=(k-.9)/.35;p.position.set(-.03,y0-f*f*fall,zf);p.rotation.x=f*1.4}
  else if(k>1.6){p.visible=false;p.rotation.x=0;VEND.busy=false;openPack()}}
/* ---------- TIRAR LAS PALOMITAS AL SUELO ---------- */
const SPILLS=[];
function popUI(){document.body.classList.toggle('haspop',hasPop)}
function dropPop(){if(!hasPop||ZM.armed)return;hasPop=false;holder.visible=false;popUI();
  const o=new THREE.Vector3();held.getWorldPosition(o);const fy=(mode==='explore'?P.y:floorAt(curPos.z))+.002;
  camera.getWorldDirection(hDir);hDir.y=0;hDir.normalize();
  const c=new THREE.Group();const cm=cup.clone();const fm=cupFill.clone();c.add(cm,fm);c.position.copy(o);scene.add(c);
  const N=70,km=new THREE.InstancedMesh(kern.geometry,kern.material,N),ks=[];const kc=new THREE.Color();
  for(let i=0;i<N;i++){const a=Math.random()*6.283,sp=.4+Math.random()*1.4;ks.push({p:o.clone().add(new THREE.Vector3(0,.1,0)),v:new THREE.Vector3(hDir.x*1.2+Math.cos(a)*sp,1.2+Math.random()*1.6,hDir.z*1.2+Math.sin(a)*sp),r:new THREE.Euler(Math.random()*3,Math.random()*3,0),rest:false});km.setColorAt(i,kc.setRGB(1,.93-Math.random()*.12,.72-Math.random()*.25))}
  scene.add(km);SPILLS.push({c,cv:new THREE.Vector3(hDir.x*1.4,.8,hDir.z*1.4),km,ks,fy,t:0});if(SPILLS.length>6){const s=SPILLS.shift();scene.remove(s.c,s.km)}
  if(AU.on){for(let i=0;i<16;i++)setTimeout(()=>noiseHit(1200+Math.random()*2400,'bandpass',.04,.25+Math.random()*.25),300+i*45+Math.random()*80);setTimeout(()=>noiseHit(500,'bandpass',.18,.35,200),380)}
  toast('🍿 ¡Palomitas al suelo! Puedes comprar otro cubo en el puesto')}
const spD=new THREE.Object3D();
function updateSpills(dt){for(const s of SPILLS){if(s.t>4)continue;s.t+=dt;
  if(s.c.position.y>s.fy+.07){s.cv.y-=9.8*dt;s.c.position.addScaledVector(s.cv,dt);s.c.rotation.x+=dt*5;s.c.rotation.z+=dt*2}else{s.c.position.y=s.fy+.07;s.c.rotation.x=Math.PI/2;s.cv.set(0,0,0)}
  s.ks.forEach((k,i)=>{if(!k.rest){k.v.y-=9.8*dt;k.p.addScaledVector(k.v,dt);if(k.p.y<=s.fy+.01){k.p.y=s.fy+.01;if(Math.abs(k.v.y)>1.2){k.v.y*=-.3;k.v.x*=.5;k.v.z*=.5}else k.rest=true}k.r.x+=dt*8}
    spD.position.copy(k.p);spD.rotation.copy(k.r);spD.scale.setScalar(.9);spD.updateMatrix();s.km.setMatrixAt(i,spD.matrix)});s.km.instanceMatrix.needsUpdate=true}}
