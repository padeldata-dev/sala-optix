/* Salas temáticas: barra de la feria, fotos de Manolita, animación de salas y estatuas/premios de mármol. */
/* ---- últimos modelos de Fran: altar de la capilla, barra de la feria, set del making of y máquina de mejora ---- */
const dropRec=rec=>{if(!rec)return;rec.o.when=()=>false;if(rec.g)rec.g.visible=false};
function updateRooms(t){const x=curPos.x,z=curPos.z,inR=Math.abs(x)>CW/2,sd=x<0?-1:1;
  /* sólo se animan la sala en la que estás o las que tienes cerca desde el pasillo */
  roomFX.forEach(e=>{const r=e.r;if(r&&!(inR?(sd===r.s&&z>=r.z0-.5&&z<=r.z1+.5):(z>r.z0-9&&z<r.z1+9)))return;e.fn(t)})}
/* ---------- Estatuas de mármol de El Triángulo Azul (sustituyen a las plantas) ---------- */
/* Premios Optix: trofeos dorados con la cabeza de alambre del logo sobre un pedestal de mármol */
const TROPHIES={triangulo:['Mejor tráiler','El Triángulo Azul','2025'],agente:['Mejor saga','Anatolli','2020 · 2023'],pool:['Premio del público','Comitiva Real','2018'],
  ofL:['Mejor cortometraje','Paramnesia','2025'],ofR:['Mejor teaser','Manolita en Feria','2025']};
let stMats=null;
const TROPHY_HEADS=[];
function statue(kind,o){const A=TROPHIES[o.award||kind],par=o.parent||scene,H=o.ph||1.0;
  if(!stMats){const vein=canvasTex(256,(x,w)=>{x.fillStyle='#17171b';x.fillRect(0,0,w,w);for(let i=0;i<14;i++){x.strokeStyle=`rgba(${150+Math.random()*60|0},${150+Math.random()*60|0},${170+Math.random()*60|0},${.08+Math.random()*.16})`;x.lineWidth=.6+Math.random()*1.6;x.beginPath();let px=Math.random()*w,py=0;x.moveTo(px,py);while(py<w){px+=(Math.random()-.5)*30;py+=10+Math.random()*16;x.lineTo(px,py)}x.stroke()}});
    stMats={stone:new THREE.MeshStandardMaterial({map:vein,roughness:.28,metalness:.05}),gold:new THREE.MeshStandardMaterial({color:0xe0b54a,roughness:.22,metalness:1,emissive:0x2a1a00,envMapIntensity:1.4}),
      wire:new THREE.MeshStandardMaterial({color:0xf2c75a,roughness:.2,metalness:1,emissive:0x3a2400,wireframe:true}),core:new THREE.MeshBasicMaterial({color:0xff2b3d,toneMapped:false}),black:new THREE.MeshStandardMaterial({color:0x0e0e10,roughness:.35,metalness:.4})};
    stMats.core.color.setRGB(2.2,.25,.35)}
  const M=stMats,g=new THREE.Group();g.position.set(o.x,o.y,o.z);g.rotation.y=o.look?Math.atan2(o.look[0]-o.x,o.look[1]-o.z):(o.ry||0);par.add(g);
  const W=o.pw||.5,box=(w,h,d,y,m)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.y=y;g.add(b);return b};
  box(W+.1,.08,W+.1,.04,M.stone);const shaft=box(W,H-.16,W,H/2,M.stone);box(W+.08,.08,W+.08,H-.04,M.stone);box(W+.1,.012,W+.1,.086,M.gold);box(W+.08,.012,W+.08,H-.086,M.gold);
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(W*.82,W*.34),new THREE.MeshStandardMaterial({roughness:.35,metalness:.7,map:canvasTex(256,(x,w)=>{x.fillStyle='#c9a04a';x.fillRect(0,0,w,w);x.strokeStyle='#6a5020';x.lineWidth=6;x.strokeRect(6,6,w-12,w-12);
    x.fillStyle='#2a1c08';x.textAlign='center';x.font='800 26px "Big Shoulders Display",sans-serif';x.fillText('PREMIOS OPTIX',w/2,104,w-30);x.font='900 38px "Big Shoulders Display",sans-serif';x.fillText(A[0].toUpperCase(),w/2,146,w-24);
    x.font='600 26px "Big Shoulders Display",sans-serif';x.fillText(A[1]+' · '+A[2],w/2,180,w-24)})}));
  pl.material.map.repeat.set(1,.42);pl.material.map.offset.set(0,.29);pl.position.set(0,H*.62,W/2+.002);g.add(pl);
  /* el trofeo */
  const t=new THREE.Group();t.position.y=H;t.scale.setScalar(o.k||1);g.add(t);const add=(geo,m,y,rx)=>{const e=new THREE.Mesh(geo,m);e.position.y=y;if(rx)e.rotation.x=rx;t.add(e);return e};
  add(new THREE.BoxGeometry(.24,.09,.24),M.black,.045);add(new THREE.BoxGeometry(.25,.015,.25),M.gold,.095);add(new THREE.CylinderGeometry(.03,.055,.07,20),M.gold,.135);
  add(new THREE.CylinderGeometry(.018,.03,.26,16),M.gold,.3);
  const reel=add(new THREE.CylinderGeometry(.11,.11,.032,32),M.gold,.5,Math.PI/2);for(let k=0;k<6;k++){const a=k/6*Math.PI*2,hl=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,.036,12),M.black);hl.position.set(Math.cos(a)*.06,Math.sin(a)*.06,0);hl.rotation.x=Math.PI/2;reel.add(hl)}
  add(new THREE.CylinderGeometry(.014,.014,.08,10),M.gold,.62);
  const head=new THREE.Group();head.position.y=.76;t.add(head);const hw=new THREE.Mesh(new THREE.IcosahedronGeometry(.11,1),M.wire);hw.scale.set(.9,1.12,.95);head.add(hw);
  const core=new THREE.Mesh(new THREE.SphereGeometry(.06,16,12),M.core);core.scale.set(.9,1.1,.95);head.add(core);TROPHY_HEADS.push(head);
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffc860,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.28}));gl.scale.set(.9,1.1,1);gl.position.y=.5;t.add(gl);
  const hit=new THREE.Mesh(new THREE.BoxGeometry(W+.2,H+.9,W+.2),new THREE.MeshBasicMaterial({visible:false}));hit.position.y=(H+.9)/2;g.add(hit);
  regAct('statue-'+kind+'-'+(o.id||''),'Premio Optix: '+A[0].toLowerCase(),[shaft,hit],()=>{toast('🏆 Premios Optix · '+A[0]+': «'+A[1]+'» ('+A[2]+')');if(AU.on)[1568,1976,2349,3136].forEach((f,i)=>setTimeout(()=>beep(f,.12,.05),i*90))});return g}
function updateTrophies(t){for(const h of TROPHY_HEADS)h.rotation.y=t*.6}
statue('triangulo',{x:-3.15,y:FY,z:LZ0+.55,look:[0,LZ0+7],ph:1.1,id:'lobby',near:30});
statue('agente',{x:3.15,y:FY,z:LZ0+.55,look:[0,LZ0+7],ph:1.1,id:'lobby',near:30});
