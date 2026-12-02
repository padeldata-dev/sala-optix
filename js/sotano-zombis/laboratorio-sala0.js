/* Sótano: laboratorio del Experimento 67, Sala 0 (cine abandonado) y mira láser. */
/* ---- laboratorio del sótano: EXPERIMENTO Nº 67 ---- */
const ZB_FOTOS=[['media/fotos/zb-1.webp','Sujeto 67-A','media/fotos/zb-1-full.webp']];   /* fotos de zombis de Fran: ['media/fotos/zb-1.webp','Sujeto 67-A'] … */
const LAB={x:-2.2,z:BMID-1.0,bub:[],zomb:null,g:new THREE.Group()};
{const g=LAB.g;g.position.set(LAB.x,BASE_Y,LAB.z);bsG.add(g);
  const metal=new THREE.MeshStandardMaterial({color:0x2a2e30,metalness:.7,roughness:.35,emissive:0x050707,envMapIntensity:.3});
  const cyl=(r,h,y,m)=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,28,1,m.transparent),m);c.position.y=y;g.add(c);return c};
  cyl(.66,.32,.16,metal);cyl(.66,.24,2.48,metal);for(let i=0;i<3;i++){const p=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,BH-2.6,8),metal);p.position.set(Math.cos(i*2.1)*.4,2.6+(BH-2.6)/2,Math.sin(i*2.1)*.4);g.add(p)}
  const liq=new THREE.MeshBasicMaterial({color:0x3aff70,transparent:true,opacity:.2,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false});cyl(.55,2.02,1.33,liq);
  const glass=new THREE.MeshStandardMaterial({color:0xaaffcc,transparent:true,opacity:.16,roughness:.05,metalness:.1,depthWrite:false,side:THREE.DoubleSide,emissive:0x0a3318});cyl(.58,2.04,1.34,glass);LAB.liq=liq;
  for(let i=0;i<4;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(.6,.025,6,28),metal);r.rotation.x=Math.PI/2;r.position.y=.35+i*.66;g.add(r)}
  /* tanque del sujeto 67 de Fran (escalado ×1,3 para que quepa el sujeto dentro); el líquido del modelo sustituye al de cajas */
  {const old=g.children.slice();model('media/models/tanque-sujeto-67-optix.glb',{parent:g,x:0,y:0,z:0,rx:-Math.PI/2,cx:0,cz:0,h:3.34,ry:LAB.ry||0,near:30,onload:mg=>{glbFixN(mg);
    mg.traverse(o=>{if(!o.isMesh)return;const n=o.material.name||'';if(/Cristal/.test(n)){o.material.depthWrite=false;o.material.opacity=.14;o.material.side=THREE.DoubleSide;o.material.emissive=new THREE.Color(0x0a3318)}
      if(/Liquido/.test(n)){const m=new THREE.MeshBasicMaterial({color:0x3aff70,transparent:true,opacity:.2,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false});o.material=m;LAB.liq=m}
      if(/Indicadores/.test(n)){o.material.emissive=o.material.color.clone();o.material.emissiveIntensity=1.5}o.userData.action='lab67'});
    glbMerge(mg,null);old.forEach(o=>o.visible=false);LAB.zomb.root.position.y=.72;LAB.zomb.root.scale.setScalar(.82);LAB.y0=.72}})}
  const bm2=new THREE.MeshBasicMaterial({color:0xb8ffd0,transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false});
  for(let i=0;i<16;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(.018+Math.random()*.02,6,5),bm2);b.userData={a:Math.random()*6.3,r:Math.random()*.42,ph:Math.random(),sp:.25+Math.random()*.35};g.add(b);LAB.bub.push(b)}
  const z=makeZombie(false);z.root.scale.setScalar(.88);z.root.position.y=.34;z.root.rotation.y=.25;z.mats.forEach(m=>{m.emissive.setHex(0x2aff60);m.emissiveIntensity=.12});g.add(z.root);LAB.zomb=z;
  z.L.aL.sh.rotation.set(-.3,0,.5);z.L.aR.sh.rotation.set(-.2,0,-.45);z.L.aL.el.rotation.x=-.3;z.L.aR.el.rotation.x=-.4;z.L.neck.rotation.set(.35,.2,.15);z.L.lL.th.rotation.x=.1;z.L.lR.th.rotation.x=-.15;z.L.lR.kn.rotation.x=.3;
  /* suelo con franjas de peligro */
  const ring=new THREE.Mesh(new THREE.RingGeometry(.75,1.05,40),bm({transparent:true,map:bsTex(256,(x,w)=>{x.clearRect(0,0,w,w);for(let i=0;i<24;i++){x.fillStyle=i%2?'#e6b800':'#111';x.beginPath();x.moveTo(w/2,w/2);x.arc(w/2,w/2,w/2,i/24*Math.PI*2,(i+1)/24*Math.PI*2);x.fill()}x.globalCompositeOperation='destination-out';x.beginPath();x.arc(w/2,w/2,w*.35,0,7);x.fill()})}));
  ring.rotation.x=-Math.PI/2;ring.position.y=.012;g.add(ring);
  /* cartel colgado: EXPERIMENTO Nº 67 */
  const sT=bsTex(512,(x,w)=>{const h=w;x.fillStyle='#e6b800';x.fillRect(0,0,w,h);x.save();x.beginPath();x.rect(0,0,w,h);x.rect(22,22,w-44,h-44);x.clip('evenodd');for(let i=-20;i<40;i++){x.fillStyle='#111';x.beginPath();x.moveTo(i*36,0);x.lineTo(i*36+18,0);x.lineTo(i*36+18-h,h);x.lineTo(i*36-h,h);x.fill()}x.restore();
    x.fillStyle='#f2ead2';x.fillRect(22,22,w-44,h-44);x.fillStyle='#b5120e';x.textAlign='center';x.font='900 64px "Big Shoulders Display",Impact,sans-serif';x.fillText('EXPERIMENTO',w/2,150);x.font='900 190px "Big Shoulders Display",Impact,sans-serif';x.fillText('Nº 67',w/2,330);
    x.fillStyle='#111';x.font='800 34px "Instrument Sans",system-ui,sans-serif';x.fillText('PELIGRO BIOLÓGICO · NO ABRIR',w/2,400);x.font='600 24px "Instrument Sans",system-ui,sans-serif';x.fillText('Optix Studio · División secreta · Sótano B',w/2,450)});
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(.9,.9),bm({map:sT,side:THREE.DoubleSide}));sign.position.set(-1.15,BH-.58,.35);sign.rotation.y=.35;g.add(sign);
  for(const sx of[-.35,.35]){const ch=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.14,4),metal);ch.position.set(-1.15+sx*Math.cos(.35),BH-.07,.35-sx*Math.sin(.35));g.add(ch)}
  const hit=new THREE.Mesh(new THREE.CylinderGeometry(.7,.7,2.6,12),new THREE.MeshBasicMaterial({visible:false}));hit.position.y=1.3;g.add(hit);
  regAct('lab67','¿qué hay en el tanque?',[hit],()=>{toast('🧪 Experimento Nº 67 · Estado: «estable»… de momento. Nadie sabe de qué rodaje salió.');if(AU.on){noiseHit(300,'lowpass',1.2,.25,90)}});
  BS_BLOCKS.push([LAB.x-.75,LAB.x+.75,LAB.z-.75,LAB.z+.75])}
/* panel con las fichas de los sujetos (fotos) */
const LABP={g:new THREE.Group(),slots:[]};
{const g=LABP.g;g.position.set(-BW/2+.05,BASE_Y,BMID+1.3);g.rotation.y=Math.PI/2;bsG.add(g);
  /* pizarra de tiza con las notas del Experimento Nº 67 */
  const BWd=1.85,BHd=1.25,wood=new THREE.MeshStandardMaterial({color:0x4a2e1a,roughness:.7,metalness:0});
  const slate=new THREE.Mesh(new THREE.PlaneGeometry(BWd,BHd),bm({map:(()=>{const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*BHd/BWd);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;BS_LAZY.push(()=>{const x=c.getContext('2d'),W=c.width,H=c.height;
    x.fillStyle='#1d2a23';x.fillRect(0,0,W,H);
    for(let i=0;i<26;i++){const gx=Math.random()*W,gy=Math.random()*H,r=60+Math.random()*180,gr=x.createRadialGradient(gx,gy,0,gx,gy,r);gr.addColorStop(0,'rgba(220,225,215,'+(.03+Math.random()*.05)+')');gr.addColorStop(1,'rgba(220,225,215,0)');x.fillStyle=gr;x.fillRect(gx-r,gy-r,r*2,r*2)}
    for(let i=0;i<9;i++){x.save();x.translate(Math.random()*W,Math.random()*H);x.rotate(-.3+Math.random()*.6);x.fillStyle='rgba(220,225,215,.05)';x.fillRect(-120,-14,240,28);x.restore()}
    const CH='rgba(236,236,226,',hand=(t,px,py,sz,rot,a,bold)=>{x.save();x.translate(px,py);x.rotate(rot||0);x.font=(bold?'800 ':'italic 600 ')+sz+'px '+(bold?'"Big Shoulders Display",Impact,':'"Instrument Sans",')+'sans-serif';
      for(let k=0;k<3;k++){x.fillStyle=CH+((a||.85)*(k?.35:1))+')';x.fillText(t,(Math.random()-.5)*2,(Math.random()-.5)*2)}x.restore()};
    const line=(pts,a,lw)=>{x.strokeStyle=CH+(a||.75)+')';x.lineWidth=lw||4;x.lineCap='round';x.beginPath();pts.forEach(([u,v],i)=>i?x.lineTo(u,v):x.moveTo(u,v));x.stroke()};
    hand('EXPERIMENTO Nº 67',40,82,64,-.015,.95,true);line([[40,98],[520,92]],.8,5);
    hand('día 3 · el sujeto ya no duerme',44,150,30,-.01);
    hand('día 9 · reacciona al sonido del proyector',44,196,30,.005);
    hand('día 14 · NO responde a la luz',44,242,30,-.008);line([[230,232],[300,232]],.6,3);
    hand('día 21 · ha aprendido a abrir puertas',44,288,30,.01);
    hand('¿¿ palomitas ??',60,350,38,-.06,.9);line([[300,340],[360,330]],.7,4);line([[350,322],[362,330],[352,342]],.7,4);
    hand('dosis: 67 mg / h   →   ✗',44,410,30,0);
    hand('NO ABRIR LA SALA 0',44,470,40,-.02,.95,true);line([[44,480],[400,476]],.7,4);line([[44,488],[380,486]],.5,3);
    /* fórmula y diagrama a la derecha */
    hand('Ψ = Σ (luz · ruido) / t²',600,170,32,.02);hand('≠ humano',800,212,26,-.03,.7);
    x.strokeStyle=CH+'.7)';x.lineWidth=4;x.beginPath();x.arc(860,330,62,0,6.3);x.stroke();
    line([[835,315],[845,322]],.8,5);line([[875,315],[885,322]],.8,5);line([[832,360],[848,350],[862,362],[876,350],[890,362]],.7,4);
    line([[860,392],[860,440]],.6,4);hand('sujeto 67-A',800,470,26,0,.8);
    for(let i=0;i<4;i++)line([[640+i*16,420],[642+i*16,470]],.75,4);line([[630,460],[706,428]],.75,4);hand('fugas',640,500,24,0,.7);
    hand('↓ ver foto',560,300,26,-.08,.8);hand('si está fuera del tanque:',44,560,30,-.01);hand('CORRE',44,630,58,-.04,.95,true);line([[40,642],[210,636]],.8,5);hand('turno de noche — F.',700,630,28,.02,.7);
    t.needsUpdate=true});return t})()}));
  slate.position.set(0,1.5,.04);g.add(slate);
  const B=(w,h,d,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),wood);m.position.set(x,y,z);g.add(m);return m};
  B(BWd+.12,.06,.06,0,1.5+BHd/2+.03,.04);B(BWd+.12,.06,.06,0,1.5-BHd/2-.03,.04);B(.06,BHd,.06,-BWd/2-.03,1.5,.04);B(.06,BHd,.06,BWd/2+.03,1.5,.04);
  B(BWd*.9,.025,.09,0,1.5-BHd/2-.07,.08);                                                     /* repisa de la tiza */
  const chk=new THREE.MeshStandardMaterial({color:0xeeeee4,roughness:.9});[-.5,-.42,.3].forEach((px,i)=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,i==2?.05:.08,6),chk);p.rotation.z=Math.PI/2;p.position.set(px,1.5-BHd/2-.048,.09);g.add(p)});
  const er=new THREE.Mesh(new THREE.BoxGeometry(.13,.035,.05),new THREE.MeshStandardMaterial({color:0x3a3028,roughness:.9}));er.position.set(.62,1.5-BHd/2-.04,.085);g.add(er);
  /* foto del sujeto 67-A clavada con cinta */
  const m=new THREE.Mesh(new THREE.PlaneGeometry(.36,.48),bm({color:0x777777,map:bsTex(256,(x,w)=>{x.fillStyle='#1a1816';x.fillRect(0,0,w,w)})}));m.position.set(.25,1.42,.055);m.rotation.z=.05;g.add(m);
  const pol=new THREE.Mesh(new THREE.PlaneGeometry(.42,.6),bm({color:0xe8e2d2}));pol.position.set(.25,1.39,.05);pol.rotation.z=.05;g.add(pol);
  const tape=bm({color:0xd8cfa8,transparent:true,opacity:.8});[[.08,1.68,.5],[.43,1.69,-.4]].forEach(([px,py,r])=>{const tp=new THREE.Mesh(new THREE.PlaneGeometry(.14,.045),tape);tp.position.set(px,py,.058);tp.rotation.z=r;g.add(tp)});
  g.children.forEach(c=>c.position.x+=.1);LABP.slots.push(m)}
function loadLabPhotos(){ZB_FOTOS.slice(0,LABP.slots.length).forEach(([src,cap,full],i)=>{const m=LABP.slots[i];m.material.map=loadTex(src);m.material.color.setScalar(1);m.material.needsUpdate=true;regAct('lab-f'+i,'ver la ficha del sujeto',[m],()=>showImg(full||src,'🧟 Experimento Nº 67 · '+cap))})}
loadLabPhotos();
const labL=new THREE.PointLight(0x40ff80,0,7,1.6);{const [wx,wz]=bsLocal(LAB.x,LAB.z);labL.position.set(wx,BASE_Y+1.6,wz)}scene.add(labL);
function updateLab(t,dt){const on=bsG.visible;labL.intensity=on?.9+.25*Math.sin(t*3.1)*Math.sin(t*1.3):0;if(!on)return;
  LAB.liq.opacity=.18+.04*Math.sin(t*2);if(LAB.zomb.mix)LAB.zomb.mix.update(dt);LAB.zomb.root.position.y=(LAB.y0||.34)+Math.sin(t*.8)*.03;LAB.zomb.root.rotation.y=.25+Math.sin(t*.3)*.08;
  LAB.bub.forEach(b=>{const u=b.userData;u.ph=(u.ph+dt*u.sp/2)%1;b.position.set(Math.cos(u.a)*u.r,.35+u.ph*2,Math.sin(u.a)*u.r)})}
/* ---- zonas que se desbloquean con puntos: LABORATORIO 67 (pared derecha) y SALA 0, un cine abandonado (pared del fondo) ---- */
const DZL=BMID-3.8,LX0=BW/2,LX1=BW/2+4.2,CX0=-4.6,CX1=1.8,CZ0=BZ0-6,DXC=-1.95;
const zRoom=(x0,x1,z0,z1,tint)=>{const w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2;
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(w,d),bm({map:stoneF,color:tint}));fl.rotation.x=-Math.PI/2;fl.position.set(cx,BASE_Y+.002,cz);bsG.add(fl);
  const ce=new THREE.Mesh(new THREE.PlaneGeometry(w,d),bm({color:0x0a0a08}));ce.rotation.x=Math.PI/2;ce.position.set(cx,FY-.07,cz);bsG.add(ce)};
/* laboratorio */
zRoom(LX0,LX1,DZL-2.2,DZL+2.2,0x6a7a68);
bwall(4.4,BH,LX1,BASE_Y+BH/2,DZL,-Math.PI/2,0x8a9a88);bwall(4.2,BH,(LX0+LX1)/2,BASE_Y+BH/2,DZL-2.2,0,0x8a9a88);bwall(4.2,BH,(LX0+LX1)/2,BASE_Y+BH/2,DZL+2.2,Math.PI,0x8a9a88);
for(const sz of[-1,1])bwall(1.65,BH,LX0+.01,BASE_Y+BH/2,DZL+sz*1.375,Math.PI/2,0x8a9a88);bwall(1.1,BH-2.15,LX0+.01,BASE_Y+2.15+(BH-2.15)/2,DZL,Math.PI/2,0x8a9a88);
/* sala 0 */
zRoom(CX0,CX1,CZ0,BZ0,0x6a5a58);
bwall(CX1-CX0,BH,(CX0+CX1)/2,BASE_Y+BH/2,CZ0,0,0x8a7a78);bwall(6,BH,CX0,BASE_Y+BH/2,(CZ0+BZ0)/2,Math.PI/2,0x8a7a78);bwall(6,BH,CX1,BASE_Y+BH/2,(CZ0+BZ0)/2,-Math.PI/2,0x8a7a78);
bwall(DXC-.55-CX0,BH,(CX0+DXC-.55)/2,BASE_Y+BH/2,BZ0-.01,Math.PI,0x8a7a78);bwall(CX1-(DXC+.55),BH,(DXC+.55+CX1)/2,BASE_Y+BH/2,BZ0-.01,Math.PI,0x8a7a78);bwall(1.1,BH-2.15,DXC,BASE_Y+2.15+(BH-2.15)/2,BZ0-.01,Math.PI,0x8a7a78);
/* carteles de Sala 0 en el mismo expositor del vestíbulo, algo más apagados por la penumbra */
for(const [pz,ps] of[[CZ0+2.0,'eucaristia-fatal'],[BZ0-1.7,'hermanos-hellsing']]){expo({parent:bsG,x:CX1-.27,y:BASE_Y,z:pz,ry:-Math.PI/2,when:()=>BZONES.cine||BSM.below},ps,0x9a9a9a);BS_BLOCKS.push([CX1-.62,CX1,pz-.68,pz+.68])}
/* tablones en las dos puertas nuevas */
const ZPL=[];function zPlankSet(x,z,ry,key){const g=new THREE.Group();g.position.set(x,BASE_Y,z);g.rotation.y=ry;bsG.add(g);const pm=bm({color:0x5a3e26});
  [[1.1,.7,.22],[1.0,1.25,-.28],[1.15,1.75,.12],[1.05,2.05,-.18]].forEach(([w,y,r])=>{const p=new THREE.Mesh(new THREE.BoxGeometry(w,.16,.06),pm);p.position.set(0,y,.05);p.rotation.z=r;g.add(p);ZPL.push({p,key,y0:y,r0:r,v:0})})}
zPlankSet(LX0,DZL,-Math.PI/2,'lab');zPlankSet(DXC,BZ0,0,'cine');
wallSign(chalk(['LABORATORIO','1500'],(x,w,h)=>{x.lineWidth=6;x.beginPath();x.moveTo(w*.42,h*.12);x.lineTo(w*.42,h*.3);x.lineTo(w*.3,h*.55);x.lineTo(w*.7,h*.55);x.lineTo(w*.58,h*.3);x.lineTo(w*.58,h*.12);x.stroke()},1,.8),BW/2,DZL-1.05,-Math.PI/2,.7,.56,1.9);
wallSign(chalk(['SALA 0','2000'],(x,w,h)=>{x.lineWidth=6;x.strokeRect(w*.25,h*.12,w*.5,h*.32);x.beginPath();x.arc(w*.38,h*.5,h*.06,0,7);x.arc(w*.62,h*.5,h*.06,0,7);x.stroke()},1,.8),DXC+1.05,BZ0,0,.7,.56,1.9);
/* contenido del laboratorio: máquina de Elixir 67, estanterías con frascos y un tanque roto */
const zGlow=c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false});
{const g=new THREE.Group();g.position.set(LX1-.38,BASE_Y,DZL+1.3);g.rotation.y=-Math.PI/2;bsG.add(g);
  const b=new THREE.Mesh(new THREE.BoxGeometry(.8,1.95,.6),bm({color:0x1d4a2a}));b.position.y=.975;g.add(b);
  const win=new THREE.Mesh(new THREE.PlaneGeometry(.58,1.0),new THREE.MeshBasicMaterial({toneMapped:false,map:bsTex(256,(x,w)=>{x.fillStyle='#03140a';x.fillRect(0,0,w,w);for(let r=0;r<3;r++)for(let c=0;c<4;c++){const X=26+c*58,Y=24+r*80;x.fillStyle='#7dff6a';x.fillRect(X+10,Y,16,14);x.fillStyle='#2fd04a';x.beginPath();x.moveTo(X+6,Y+14);x.lineTo(X+30,Y+14);x.lineTo(X+36,Y+66);x.lineTo(X,Y+66);x.fill();x.fillStyle='#fff';x.font='700 12px sans-serif';x.fillText('67',X+10,Y+46)}})}));
  win.material.color.setRGB(1.6,1.8,1.6);win.position.set(0,1.15,.305);g.add(win);
  const ns=neonSign('ELIXIR 67',.95,.26,'#7dff6a','rgba(80,255,100,.6)');ns.position.set(0,2.12,.0);g.add(ns);
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x60ff80,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.35}));gl.scale.set(1.6,2.2,1);gl.position.set(0,1.1,.4);g.add(gl);
  const sh=bm({color:0x3a3e40});for(let i=0;i<3;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(1.9,.04,.3),sh);s.position.set(LX0+2.1,BASE_Y+.7+i*.55,DZL-2.2+.18);bsG.add(s);
    for(let k=0;k<6;k++){const j=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.2+Math.random()*.1,10),zGlow([0x50ff70,0xa0ff50,0x40ffb0][k%3]));j.position.set(LX0+1.3+k*.3,BASE_Y+.83+i*.55,DZL-2.2+.18);bsG.add(j)}}
  const tk=new THREE.Group();tk.position.set(LX0+2.4,BASE_Y,DZL-.6);bsG.add(tk);const mt=bm({color:0x2a2e30});const tb=new THREE.Mesh(new THREE.CylinderGeometry(.6,.6,.3,24),mt);tb.position.y=.15;tk.add(tb);
  for(let k=0;k<5;k++){const a=k/5*Math.PI*2,sh2=new THREE.Mesh(new THREE.PlaneGeometry(.3,.5+Math.random()*.6),new THREE.MeshBasicMaterial({color:0xaaffcc,transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}));sh2.position.set(Math.cos(a)*.55,.55,Math.sin(a)*.55);sh2.rotation.y=-a;sh2.rotation.z=(Math.random()-.5)*.6;tk.add(sh2)}
  const pud=new THREE.Mesh(new THREE.CircleGeometry(1.1,24),zGlow(0x30ff60));pud.material.opacity=.22;pud.rotation.x=-Math.PI/2;pud.position.set(.4,.01,.3);pud.scale.set(1,.6,1);tk.add(pud);
  wallSign(bm({transparent:true,depthWrite:false,map:bsTex(512,(x,w)=>{x.clearRect(0,0,w,w);x.fillStyle='rgba(180,10,10,.9)';x.font='900 90px "Big Shoulders Display",Impact,sans-serif';x.textAlign='center';x.save();x.translate(w/2,w/2);x.rotate(-.08);x.fillText('EL 67',0,-40);x.fillText('SE HA ESCAPADO',0,60,w-20);x.restore()})}),LX1,DZL-1.1,-Math.PI/2,1.5,1.5,1.6)}
/* contenido de la sala 0: pantalla rota con estática, butacas viejas y el proyector de mejora */
{const scr=new THREE.Mesh(new THREE.PlaneGeometry(4.2,2.1),new THREE.MeshBasicMaterial({map:lostT,toneMapped:false,color:0x99aa99}));scr.position.set((CX0+CX1)/2,BASE_Y+1.75,CZ0+.03);bsG.add(scr);
  const cur=bm({color:0x4a0a0e});for(const sx of[-1,1]){const c=new THREE.Mesh(new THREE.BoxGeometry(.5,BH-.1,.12),cur);c.position.set((CX0+CX1)/2+sx*2.35,BASE_Y+(BH-.1)/2,CZ0+.08);bsG.add(c)}
  const seat=bm({color:0x5a1418}),leg=bm({color:0x1a1a1a});
  for(let r=0;r<3;r++)for(let c=0;c<5;c++){if((r*5+c)%7===3)continue;const x=CX0+.9+c*.8,z=BZ0-2.0-r*1.05,g=new THREE.Group();g.position.set(x,BASE_Y,z);g.rotation.y=Math.PI+(Math.random()-.5)*.25;if((r+c)%4===1)g.rotation.z=.25;bsG.add(g);
    const s=new THREE.Mesh(new THREE.BoxGeometry(.6,.1,.5),seat);s.position.y=.45;g.add(s);const bk=new THREE.Mesh(new THREE.BoxGeometry(.6,.6,.1),seat);bk.position.set(0,.75,.22);bk.rotation.x=(r===1&&c===2)?.7:.08;g.add(bk);const l=new THREE.Mesh(new THREE.BoxGeometry(.5,.4,.4),leg);l.position.y=.2;g.add(l)}
  for(let r=0;r<3;r++)BS_BLOCKS.push([CX0+.55,CX0+.9+4*.8+.35,BZ0-2.0-r*1.05-.35,BZ0-2.0-r*1.05+.35]);
  const pj=new THREE.Group();pj.position.set(CX0+.6,BASE_Y,CZ0+.9);pj.rotation.y=Math.PI*.75;bsG.add(pj);const pb=new THREE.Mesh(new THREE.BoxGeometry(.8,1.0,.8),bm({color:0x24202a}));pb.position.y=.5;pj.add(pb);
  const hd=new THREE.Mesh(new THREE.BoxGeometry(.55,.45,.7),bm({color:0x34303a}));hd.position.set(0,1.25,0);pj.add(hd);
  const lens=new THREE.Mesh(new THREE.CylinderGeometry(.12,.14,.25,20),zGlow(0xb060ff));lens.rotation.x=Math.PI/2;lens.position.set(0,1.25,.45);pj.add(lens);
  for(const sx of[-.18,.18]){const rl=new THREE.Mesh(new THREE.TorusGeometry(.2,.03,6,20),bm({color:0x444048}));rl.position.set(sx*1.6,1.72,0);rl.rotation.y=Math.PI/2;pj.add(rl)}
  const ns=neonSign('MEJORA',.9,.24,'#c080ff','rgba(170,90,255,.6)');ns.position.set(0,2.05,.1);pj.add(ns);
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xb070ff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.4}));gl.scale.set(1.4,1.4,1);gl.position.set(0,1.25,.6);pj.add(gl);LAB.upGlow=gl;
  /* máquina de mejora de armas de Fran en lugar del proyector de cajas */
  {const old=pj.children.filter(o=>o!==ns&&o!==gl);model('media/models/maquina-mejora-optix.glb',{parent:pj,x:.1,y:0,z:0,ry:-Math.PI/2,cx:0,cz:0,h:2.46,near:30,when:()=>BSM.below||BZONES.cine,onload:g=>{glbFixN(g);old.forEach(o=>o.visible=false);
    g.traverse(o=>{if(!o.isMesh)return;if(/^tubo_lateral/.test(o.name)){o.visible=false;return}if(/Energia|Luz/.test(o.material.name)){o.material.emissive=o.material.color.clone();o.material.emissiveIntensity=1.8;o.material.toneMapped=false}});
    glbMerge(g,null);g.add(ns,gl);ns.rotation.set(0,0,0);ns.position.set(0,2.72,.1);gl.material.color.setHex(0x50ff90);gl.position.set(0,1.0,.75)}})}
  BS_BLOCKS.push([CX0+.1,CX0+1.15,CZ0+.35,CZ0+1.45])}
const zLabL=new THREE.PointLight(0x40ff70,0,7,1.5),zCineL=new THREE.PointLight(0xff3040,0,8,1.5);
{let [x,z]=bsLocal((LX0+LX1)/2,DZL);zLabL.position.set(x,BASE_Y+2.4,z);[x,z]=bsLocal((CX0+CX1)/2,(CZ0+BZ0)/2);zCineL.position.set(x,BASE_Y+2.4,z);scene.add(zLabL,zCineL)}
const BZ_INFO={lab:{price:1500,msg:'🧪 Laboratorio 67 abierto… el sujeto no está en su tanque',light:zLabL,li:.9},cine:{price:2000,msg:'🎞️ Sala 0 abierta: aquí se proyectó Anatolli 3… una sola vez',light:zCineL,li:.8}};
function zOpenZone(k){BZONES[k]=true;ZPL.forEach(p=>{if(p.key===k)p.v=.01+Math.random()*.2});const I=BZ_INFO[k];toast(I.msg);if(AU.on){noiseHit(300,'lowpass',.6,.8,80);setTimeout(()=>noiseHit(250,'lowpass',.5,.7,70),300);setTimeout(()=>noiseHit(180,'lowpass',.7,.6,60),650)}}
function zZonesReset(){for(const k in BZONES)BZONES[k]=false;ZPL.forEach(p=>{p.v=0;p.p.visible=true;p.p.position.set(0,p.y0,.05);p.p.rotation.set(0,0,p.r0)})}
function updateZones(t,dt){ZPL.forEach(p=>{if(!p.v||!p.p.visible)return;p.v+=dt;if(p.v>.15){const k=p.v-.15;p.p.position.y=Math.max(.06,p.y0-k*k*5);p.p.rotation.z=p.r0+k*1.8;p.p.position.z=.05+k*.7;if(p.v>2.6)p.p.visible=false}});
  const on=bsG.visible;for(const k in BZ_INFO){const I=BZ_INFO[k];I.light.intensity=on&&BZONES[k]?I.li*(.8+.2*Math.sin(t*(k==='lab'?2.3:7.1))):0}
  if(LAB.upGlow)LAB.upGlow.material.opacity=.3+.15*Math.sin(t*3)}
STATIONS.push({id:'lab',price:1500,x:BW/2-.85,z:DZL,label:'Abrir el laboratorio',opens:'lab'},{id:'cine',price:2000,x:DXC,z:BZ0+.85,label:'Abrir la Sala 0',opens:'cine'},
  {id:'elixir',price:2500,x:LX1-1.3,z:DZL+1.3,label:'Elixir 67 (doble de vida)',zone:'lab'},{id:'mejora',price:3000,x:CX0+1.5,z:CZ0+1.0,label:'Mejorar el arma',zone:'cine'});
/* ---- MIRA LÁSER: se compra en la pared y se monta en todas las armas; más precisión y un rayo rojo hasta el blanco ---- */
const LZR={beam:null,dot:null,dev:null,ray:new THREE.Raycaster(),o:new THREE.Vector3(),e:new THREE.Vector3(),d:new THREE.Vector3()};
{const m=new THREE.MeshBasicMaterial({color:0xff2020,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false});m.color.setRGB(3,.25,.2);
  const g=new THREE.CylinderGeometry(.0025,.0025,1,6,1,true);g.translate(0,.5,0);g.rotateX(Math.PI/2);LZR.beam=new THREE.Mesh(g,m);LZR.beam.visible=false;LZR.beam.frustumCulled=false;scene.add(LZR.beam);
  const dm=new THREE.SpriteMaterial({map:glowTex,color:0xff2a20,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false});dm.color.setRGB(3,.3,.2);LZR.dot=new THREE.Sprite(dm);LZR.dot.scale.setScalar(.09);LZR.dot.visible=false;scene.add(LZR.dot);
  /* el aparato bajo el cañón */
  const dev=new THREE.Group();const body=new THREE.Mesh(new THREE.BoxGeometry(.022,.022,.06),new THREE.MeshStandardMaterial({color:0x1a1a1e,roughness:.5,metalness:.4}));dev.add(body);
  const lens=new THREE.Mesh(new THREE.CircleGeometry(.007,12),new THREE.MeshBasicMaterial({color:0xff3020,toneMapped:false}));lens.material.color.setRGB(3,.3,.2);lens.position.z=-.031;lens.rotation.y=Math.PI;dev.add(lens);
  dev.visible=false;gun.add(dev);LZR.dev=dev}
const LZR_POS={tactica:[.03,-.025,-.2],pistola:[0,-.042,-.06],subfusil:[0,-.05,-.17],escopeta:[0,-.045,-.32],rayo:[0,-.045,-.1],palomitas:[.06,-.02,-.1]};
