/* Oficinas de Optix Studio (se entra por las puertas de SALIDA de la sala). */
/* ---------- Oficinas de Optix Studio: se entra por las puertas de SALIDA de la sala de cine ---------- */
const OX=-40,OZ=LZ0+7,OW=12,OD=14,OH=3.4;
/* lo que se prepara en Optix Studio: [título, fase, avance 0–1, color] — basta con editar esta lista */
const OF_PROYECTOS=[['Manolita en Feria','Del teaser a la película',.35,'#ff7a5c'],['Anatolli 3','Rescatada del cajón: en montaje',.4,'#d02030'],['Proyecto secreto','Escribiendo el guion',.2,'#1a3ab0']];
NEON_ZONA='of';/* todo lo pintado de las oficinas espera a que se entre */
const ofG=new THREE.Group();ofG.position.set(OX,FY,OZ);scene.add(ofG);
let ofIn=false,ofSide=-1;ofG.visible=false;
/* sus 4 luces solo existen mientras estás dentro: fuera, el resto del cine no tiene que calcularlas en cada píxel */
const OF_LUCES=[];
const OF_IN=(x,z)=>x>OX-OW/2&&x<OX+OW/2&&z>OZ-OD/2&&z<OZ+OD/2;
{const ft=ltex('wood',[5,6]);const fl=new THREE.Mesh(new THREE.PlaneGeometry(OW,OD),new THREE.MeshStandardMaterial({map:ft,color:0x8a7468,roughness:.75,metalness:.05}));fl.rotation.x=-Math.PI/2;ofG.add(fl);
  const wT=zoneTex('of',256,(x,w)=>{x.fillStyle='#26252b';x.fillRect(0,0,w,w);for(let i=0;i<2600;i++){x.fillStyle=Math.random()<.5?'rgba(255,255,255,.025)':'rgba(0,0,0,.05)';x.fillRect(Math.random()*w,Math.random()*w,2,2)}});wT.wrapS=wT.wrapT=THREE.RepeatWrapping;wT.repeat.set(3,1);
  const wM=new THREE.MeshStandardMaterial({map:wT,roughness:.92});const accM=new THREE.MeshStandardMaterial({map:velvetTex,color:0x5a0f18,roughness:.95});
  [[0,OH/2,-OD/2,0,OW,wM],[0,OH/2,OD/2,Math.PI,OW,accM],[-OW/2,OH/2,0,Math.PI/2,OD,wM],[OW/2,OH/2,0,-Math.PI/2,OD,wM]].forEach(([x,y,z,ry,w,m])=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,OH),m);p.position.set(x,y,z);p.rotation.y=ry;p.userData.fusion=1;ofG.add(p)});
  const ce=new THREE.Mesh(new THREE.PlaneGeometry(OW,OD),new THREE.MeshStandardMaterial({color:0x121114,roughness:1}));ce.rotation.x=Math.PI/2;ce.position.y=OH;ofG.add(ce);
  /* rodapié */
  const bm=new THREE.MeshStandardMaterial({color:0x0c0b0d,roughness:.6});[[0,-OD/2+.01,OW,0],[0,OD/2-.01,OW,0],[-OW/2+.01,0,OD,1],[OW/2-.01,0,OD,1]].forEach(([x,z,l,r])=>{const b=new THREE.Mesh(new THREE.BoxGeometry(r?.02:l,.12,r?l:.02),bm);b.position.set(x,.06,z);b.userData.fusion=1;ofG.add(b)});
  /* paneles de luz lineal en el techo */
  const lm=new THREE.MeshBasicMaterial({toneMapped:false}),panGlowM=new THREE.MeshBasicMaterial({map:glowTex,color:0xfff0dc,transparent:true,opacity:.16,blending:THREE.AdditiveBlending,depthWrite:false});lm.color.setRGB(2.2,2.05,1.85);
  for(const z of[-3.6,0,3.6])for(const x of[-2.6,2.6]){const p=new THREE.Mesh(new THREE.BoxGeometry(.14,.03,2.2),lm);p.position.set(x,OH-.02,z);p.userData.fusion=1;ofG.add(p);
    const g=new THREE.Mesh(new THREE.PlaneGeometry(1.4,2.8),panGlowM);g.rotation.x=Math.PI/2;g.position.set(x,OH-.04,z);g.userData.fusion=1;ofG.add(g)}
  for(const [x,z,i] of[[0,-3.4,1.15],[0,3.6,1.15],[-4.4,1.2,.9]]){const L=new THREE.PointLight(0xffe2c4,i,10,2);L.position.set(OX+x,FY+OH-.35,OZ+z);L.visible=false;scene.add(L);OF_LUCES.push(L)}
  {const L=new THREE.PointLight(0xffd6a8,.9,9,2);L.position.set(OX+OW/2-1.2,FY+2.4,OZ+0);L.visible=false;scene.add(L);OF_LUCES.push(L)}}
/* ventana con la ciudad de noche */
{const c=zoneTex('of',512,(x,w)=>{const g=x.createLinearGradient(0,0,0,w);g.addColorStop(0,'#05060f');g.addColorStop(.7,'#1a1530');g.addColorStop(1,'#3a1a2a');x.fillStyle=g;x.fillRect(0,0,w,w);
    for(let i=0;i<26;i++){const bw=20+Math.random()*44,bh=w*.25+Math.random()*w*.55,bx=Math.random()*w;x.fillStyle='#07070c';x.fillRect(bx,w-bh,bw,bh);
      for(let yy=w-bh+8;yy<w-6;yy+=10)for(let xx=bx+4;xx<bx+bw-5;xx+=8)if(Math.random()<.32){x.fillStyle=Math.random()<.8?'rgba(255,200,120,.85)':'rgba(140,200,255,.8)';x.fillRect(xx,yy,4,5)}}
    x.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<40;i++)x.fillRect(Math.random()*w,Math.random()*w*.35,1.5,1.5)});
  const win=new THREE.Mesh(new THREE.PlaneGeometry(3.2,1.7),new THREE.MeshBasicMaterial({map:c}));win.material.color.setScalar(.9);win.position.set(-OW/2+.02,1.85,-3.6);win.rotation.y=Math.PI/2;ofG.add(win);
  const fm=new THREE.MeshStandardMaterial({color:0x111113,roughness:.4,metalness:.6});
  for(const [y,z,h,d] of[[1.0,0,.06,3.3],[2.7,0,.06,3.3],[1.85,-1.62,1.76,.06],[1.85,1.62,1.76,.06],[1.85,0,1.7,.04]]){const b=new THREE.Mesh(new THREE.BoxGeometry(.08,h,d),fm);b.position.set(-OW/2+.05,y,-3.6+z);b.userData.fusion=1;ofG.add(b)}
  const sill=new THREE.Mesh(new THREE.BoxGeometry(.25,.04,3.4),fm);sill.position.set(-OW/2+.12,.98,-3.6);sill.userData.fusion=1;ofG.add(sill)}
/* rótulo y logo en la pared del fondo */
{const s=neonSign('OPTIX STUDIO',4.4,.62,'#ff3346','rgba(255,40,60,.6)');s.position.set(0,2.85,OD/2-.05);s.rotation.y=Math.PI;ofG.add(s);
  const lg=new THREE.Mesh(new THREE.PlaneGeometry(.9,.9),new THREE.MeshBasicMaterial({map:loadTex('media/optix-logo-alpha.webp'),transparent:true,toneMapped:false}));lg.material.color.setScalar(1.4);lg.position.set(0,2.0,OD/2-.04);lg.rotation.y=Math.PI;ofG.add(lg);
  const sub=neonSign('PRÓXIMAMENTE EN EL UNIVERSO OPTIX',3.0,.22,'#ffd9e0','rgba(255,120,150,.45)');sub.position.set(0,1.45,OD/2-.05);sub.rotation.y=Math.PI;ofG.add(sub)}
/* puerta de vuelta a la sala */
const ofDoor=new THREE.Mesh(new THREE.PlaneGeometry(1.4,2.35),new THREE.MeshStandardMaterial({map:zoneTex('of',256,(x,w)=>{x.fillStyle='#16090b';x.fillRect(0,0,w,w);x.strokeStyle='#3a2226';x.lineWidth=8;x.strokeRect(14,14,w-28,w-28);x.fillStyle='#8a8e92';x.fillRect(w*.12,w*.5,w*.76,10)}),roughness:.6}));
ofDoor.position.set(0,1.175,-OD/2+.02);ofG.add(ofDoor);
const ofExitS=neonSign('SALIDA · SALA DE CINE',1.7,.24,'#5dff8a','rgba(60,255,120,.5)');ofExitS.position.set(0,2.62,-OD/2+.04);ofG.add(ofExitS);
ofDoor.userData.action='ofexit';ofExitS.userData.action='ofexit';lobbyTargets.push(ofDoor,ofExitS);ACTION_LABEL.ofexit='volver a la sala de cine';
/* ---- puesto de montaje: escritorio, dos monitores con el montaje en curso ---- */
const ofEdit=loopScreen('media/anatolli-2.mp4');/* brutos de Anatolli en la pantalla: se está montando Anatolli 3 */let ofEditSnd=false;
const ofTlC=document.createElement('canvas');ofTlC.width=512;ofTlC.height=160;const ofTlT=new THREE.CanvasTexture(ofTlC);ofTlT.encoding=THREE.sRGBEncoding;
{const mon=(w,h)=>{const g=new THREE.Group();const fr=new THREE.Mesh(RBox(w+.04,h+.04,.035,.012),new THREE.MeshStandardMaterial({color:0x0b0b0d,roughness:.4,metalness:.4}));g.add(fr);
    const st=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.3,8),fr.material);st.position.set(0,-h/2-.15,-.03);g.add(st);const ft=new THREE.Mesh(new THREE.BoxGeometry(.24,.015,.18),fr.material);ft.position.set(0,-h/2-.3,-.03);g.add(ft);return g};
  const m1=mon(.86,.49);m1.position.set(-OW/2+.62,.75+.3+.245+.015,1.55);m1.rotation.y=Math.PI/2+.12;ofG.add(m1);
  const s1=new THREE.Mesh(new THREE.PlaneGeometry(.84,.47),new THREE.MeshBasicMaterial({color:0x000000,toneMapped:false}));s1.position.z=.019;m1.add(s1);ofG.userData.scr=s1;
  const m2=mon(.86,.49);m2.position.set(-OW/2+.62,.75+.3+.245+.015,.65);m2.rotation.y=Math.PI/2-.12;ofG.add(m2);
  const s2=new THREE.Mesh(new THREE.PlaneGeometry(.84,.47),new THREE.MeshBasicMaterial({map:ofTlT,toneMapped:false}));s2.position.z=.019;m2.add(s2);
  const kb=new THREE.Mesh(RBox(.42,.02,.14,.006),new THREE.MeshStandardMaterial({color:0x1a1a1d,roughness:.6}));kb.position.set(-OW/2+.98,.765,1.1);kb.rotation.y=Math.PI/2;ofG.add(kb);
  regAct('of-edit','ver el montaje de Anatolli 3',[s1,s2,m1.children[0],m2.children[0]],()=>{ofEditSnd=!ofEditSnd;ofEdit.v.muted=!ofEditSnd;if(ofEditSnd)ofEdit.v.play().catch(()=>{});
    ACTION_LABEL['of-edit']=ofEditSnd?'silenciar el montaje':'ver el montaje de Anatolli 3';toast(ofEditSnd?'🎞️ Sala de montaje · Anatolli 3 (montaje en curso, no se lo cuentes a nadie)':'🔇 Montaje en silencio')});
  const glw=new THREE.Mesh(new THREE.PlaneGeometry(2.2,1.2),new THREE.MeshBasicMaterial({map:glowTex,color:0x6aa0ff,transparent:true,opacity:.18,blending:THREE.AdditiveBlending,depthWrite:false}));glw.position.set(-OW/2+.03,1.4,1.1);glw.rotation.y=Math.PI/2;ofG.add(glw)}
function drawOfTimeline(t){const x=ofTlC.getContext('2d'),W2=512,H2=160;x.fillStyle='#16161a';x.fillRect(0,0,W2,H2);x.fillStyle='#22222a';x.fillRect(0,0,W2,22);
  x.fillStyle='#d8d8e0';x.font='600 13px "Instrument Sans",system-ui';x.fillText('ANATOLLI_3_montaje_v12.prproj',8,15);x.fillStyle='#ff5c68';x.fillText('● REC',W2-58,15);
  const cols=['#4a6fd8','#3fa86a','#c8803a','#9a4ad8'];let k=7;for(let tr=0;tr<4;tr++){let X=6;while(X<W2){const w=26+((k=(k*1103515245+12345)&0x7fffffff)%90);x.fillStyle=cols[tr];x.globalAlpha=tr>1?.75:.9;x.fillRect(X,30+tr*30,w-3,24);X+=w}}
  x.globalAlpha=1;const ph=6+((t*28)%(W2-12));x.fillStyle='#ff3346';x.fillRect(ph,24,2,H2-24);x.beginPath();x.moveTo(ph-6,24);x.lineTo(ph+8,24);x.lineTo(ph+1,32);x.fill();ofTlT.needsUpdate=true}
/* ---- tablero de preproducción y pizarra de rodaje ---- */
const ofBoard=[['anatolli-2-still','Anatolli 2 · rodaje'],['ma-mesa','Manolita en Feria · la mesa'],['ta-neon','El Triángulo Azul · rótulo'],['ta-mesa','El Triángulo Azul · la mesa'],['ma-flamenca','Manolita en Feria'],['anatolli-3','Anatolli 3 · ¡vuelve!']];
const ofPins=[];
{const ck=zoneTex('of',256,(x,w)=>{x.fillStyle='#a87848';x.fillRect(0,0,w,w);for(let i=0;i<1600;i++){x.fillStyle=Math.random()<.5?'rgba(80,50,20,.25)':'rgba(230,190,140,.2)';x.fillRect(Math.random()*w,Math.random()*w,2,2)}});
  const cork=new THREE.Mesh(new THREE.PlaneGeometry(3.6,1.6),new THREE.MeshStandardMaterial({map:ck,roughness:1}));cork.position.set(OW/2-.03,1.75,-2.6);cork.rotation.y=-Math.PI/2;ofG.add(cork);
  const fr=new THREE.MeshStandardMaterial({color:0x2a1a10,roughness:.7});for(const [y,z,h,d] of[[2.57,0,.05,3.7],[.93,0,.05,3.7],[1.75,-1.82,1.68,.05],[1.75,1.82,1.68,.05]]){const b=new THREE.Mesh(new THREE.BoxGeometry(.04,h,d),fr);b.position.set(OW/2-.04,y,-2.6+z);b.userData.fusion=1;ofG.add(b)}
  const pinGeo=new THREE.SphereGeometry(.02,8,6),pinM=[0xd02030,0x2050d0,0xe0b020].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:.3}));
  ofBoard.forEach(([n,cap],i)=>{const col=i%3,row=Math.floor(i/3);const p=new THREE.Mesh(new THREE.PlaneGeometry(.92,.62),new THREE.MeshStandardMaterial({color:0xdddddd,roughness:.8}));
    p.position.set(OW/2-.05,2.15-row*.78,-2.6+(col-1)*1.12);p.rotation.set(0,-Math.PI/2,(Math.random()-.5)*.08);ofG.add(p);ofPins.push([p,n,cap]);
    const pin=new THREE.Mesh(pinGeo,pinM[i%3]);pin.userData.fusion=1;pin.position.set(OW/2-.07,2.15-row*.78+.27,-2.6+(col-1)*1.12);ofG.add(pin)});
  /* pizarra «EN PRODUCCIÓN»: se actualiza editando OF_PROYECTOS (título, fase, avance de 0 a 1, color) */
  const wb=zoneTex('of',512,(x,w)=>{x.fillStyle='#f2f2ee';x.fillRect(0,0,w,w);x.fillStyle='#1a3ab0';x.font='800 36px "Big Shoulders Display",Impact,sans-serif';x.fillText('EN PRODUCCIÓN',18,50);
    x.strokeStyle='#1a3ab0';x.lineWidth=2;x.beginPath();x.moveTo(14,64);x.lineTo(w-14,64);x.stroke();
    OF_PROYECTOS.forEach(([t,fase,p,col],i)=>{const Y=86+i*Math.min(104,(w-100)/OF_PROYECTOS.length);x.fillStyle='#1d1d22';x.font='800 30px "Big Shoulders Display",Impact,sans-serif';x.fillText(t.toUpperCase(),20,Y+26);
      x.font='600 17px "Instrument Sans",system-ui';x.fillStyle='#555';x.fillText(fase,20,Y+50);x.fillStyle='#ddd';x.fillRect(20,Y+60,w-40,14);x.fillStyle=col;x.fillRect(20,Y+60,(w-40)*Math.max(.03,Math.min(1,p)),14);
      x.fillStyle='#222';x.font='700 15px "Instrument Sans",system-ui';x.textAlign='right';x.fillText(Math.round(p*100)+' %',w-20,Y+50);x.textAlign='left'});
    x.strokeStyle='#d02030';x.lineWidth=4;x.beginPath();x.ellipse(w-90,40,70,26,-.05,0,7);x.stroke();x.fillStyle='#d02030';x.font='700 18px "Instrument Sans",system-ui';x.fillText('¡no contar!',w-142,46)});
  const board=new THREE.Mesh(new THREE.PlaneGeometry(2.2,1.3),new THREE.MeshStandardMaterial({map:wb,roughness:.35}));board.position.set(OW/2-.03,1.65,1.9);board.rotation.y=-Math.PI/2;ofG.add(board);
  const bf=new THREE.Mesh(new THREE.BoxGeometry(.04,1.36,2.26),new THREE.MeshStandardMaterial({color:0x9a9ea2,roughness:.3,metalness:.8}));bf.position.set(OW/2-.05,1.65,1.9);ofG.add(bf);board.position.x=OW/2-.075;
  regAct('of-plan','mirar lo que está en producción',[board],()=>{toast('🗓️ En producción: '+OF_PROYECTOS.map(p=>p[0]+' ('+p[1].toLowerCase()+')').join(' · '));beep(660,.08,.04);later(110,()=>beep(880,.1,.04))})}
const ofPosters=[];let ofLoaded=false;
function loadOfficePhotos(){if(ofLoaded)return;ofLoaded=true;ofPosters.forEach(([pm,f])=>{pm.material.map=loadTex(f.poster);pm.material.color.setScalar(.9);pm.material.needsUpdate=true});
  ofPins.forEach(([p,n,cap])=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=256;c.height=172;const x=c.getContext('2d');x.fillStyle='#f4efe6';x.fillRect(0,0,256,172);
      const tw=240,th=136,k=Math.max(tw/im.width,th/im.height),dw=im.width*k,dh=im.height*k;x.save();x.beginPath();x.rect(8,8,tw,th);x.clip();x.drawImage(im,8+(tw-dw)/2,8+(th-dh)/2,dw,dh);x.restore();
      x.fillStyle='#3a2e2a';x.font='italic 600 15px "Instrument Sans",system-ui';x.textAlign='center';x.fillText(cap,128,163);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;p.material.map=t;p.material.color.setScalar(1);p.material.needsUpdate=true};im.src=fotoURL(n);
    regAct('of-'+n,'ver la foto del tablero',[p],()=>showImg(fotoURL(n),'📌 '+cap))})}
/* ---- rincón del proyector: sofá, mesa baja con proyector de 8 mm y pantalla ---- */
const OF_FILMS=FILMS.filter(f=>f.video);let ofFilm=0;
const ofProj=loopScreen(OF_FILMS[0].video);
const ofScr=new THREE.Mesh(new THREE.PlaneGeometry(1.28,.72),new THREE.MeshBasicMaterial({color:0x111111,toneMapped:false}));ofScr.position.set(3.6,1.7,OD/2-1.02);ofScr.rotation.y=Math.PI;ofG.add(ofScr);
const ofBeamM=new THREE.MeshBasicMaterial({color:0xfff2dc,transparent:true,opacity:.05,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
{const A=[3.6,.62,OD/2-3.75],B=[3.6,1.7,OD/2-1.04],aw=.03,bw=.64,bh=.36;const a=[[A[0]-aw,A[1]-aw],[A[0]+aw,A[1]-aw],[A[0]+aw,A[1]+aw],[A[0]-aw,A[1]+aw]],b=[[B[0]+bw,B[1]-bh],[B[0]-bw,B[1]-bh],[B[0]-bw,B[1]+bh],[B[0]+bw,B[1]+bh]];
  const pos=[],col=[];for(let i=0;i<4;i++){const j=(i+1)%4,p=(q,z)=>[q[0],q[1],z];const a0=p(a[i],A[2]),a1=p(a[j],A[2]),b0=p(b[i],B[2]),b1=p(b[j],B[2]);pos.push(...a0,...a1,...b1,...a0,...b1,...b0);col.push(1,1,1,1,1,1,.1,.1,.1,1,1,1,.1,.1,.1,.1,.1,.1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));ofBeamM.vertexColors=true;ofG.add(new THREE.Mesh(g,ofBeamM))}
regAct('of-proj','cambiar la película del proyector',[ofScr],()=>ofNext());
function ofNext(){ofFilm=(ofFilm+1)%OF_FILMS.length;const f=OF_FILMS[ofFilm];ofProj.v.src=f.video;ofProj.v.play().catch(()=>{});noiseHit(1600,'bandpass',.25,.18);
  toast('📽️ '+f.title+(f.sub?' · '+f.sub:'')+' ('+f.year+')')}
/* alfombra del rincón del proyector y libros en la estantería */
{const rt=zoneTex('of',256,(x,w)=>{x.fillStyle='#3a1418';x.fillRect(0,0,w,w);x.strokeStyle='#c8a050';x.lineWidth=6;x.strokeRect(14,14,w-28,w-28);x.lineWidth=2;x.strokeRect(28,28,w-56,w-56);
    for(let i=0;i<3000;i++){x.fillStyle=Math.random()<.5?'rgba(0,0,0,.12)':'rgba(255,200,160,.05)';x.fillRect(Math.random()*w,Math.random()*w,2,2)}});
  const rug=new THREE.Mesh(new THREE.PlaneGeometry(2.8,3.4),new THREE.MeshStandardMaterial({map:rt,roughness:1}));rug.rotation.x=-Math.PI/2;rug.position.set(3.6,.006,2.4);ofG.add(rug);
  const bk=[];for(const y of[.13,.58,1.03,1.48])for(let z=2.86;z<3.96;){const w=.035+Math.random()*.045,h=.2+Math.random()*.1;if(Math.random()<.12){z+=.08;continue}bk.push([y,z+w/2,w,h]);z+=w+.004}
  const im=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({roughness:.8}),bk.length);const dd=new THREE.Object3D(),cc=new THREE.Color();
  const pal=[0x6a1a1a,0x1a3a5a,0x2a4a2a,0x8a6a3a,0x222222,0x5a3a6a,0xb8a888,0x7a2a1a];
  bk.forEach(([y,z,w,h],i)=>{dd.position.set(-OW/2+.36,y+h/2,z);dd.scale.set(.22,h,w);dd.rotation.set(Math.random()<.08?.25:0,0,0);dd.updateMatrix();im.setMatrixAt(i,dd.matrix);im.setColorAt(i,cc.setHex(pal[(i*5)%pal.length]))});
  ofG.add(im)}
/* ---- máquina de café ---- */
let ofCoffee=0;
/* ---- modelos 3D (Poly Haven, CC0) ---- */
{const om=(f,x,z,o)=>model('media/models/'+f+'.glb',Object.assign({parent:ofG,x,y:0,z,near:26,when:()=>ofIn||TOUR.on,merge:!(o&&o.onload)},o));
  /* montaje */
  om('metal-office-desk',-OW/2+.62,1.1,{ry:Math.PI/2,h:.76});om('school-chair-01',-OW/2+1.5,1.1,{ry:-Math.PI/2,h:.86});
  om('classic-laptop',-OW/2+.75,1.75,{y:.76,ry:Math.PI/2+.5,h:.2});om('desk-lamp-arm-01',-OW/2+.4,.3,{y:.76,ry:Math.PI/2,h:.5});
  om('drawer-cabinet',-OW/2+.4,-1.0,{ry:Math.PI/2,h:.9});om('vintage-video-camera',-OW/2+.4,-1.0,{y:.9,ry:Math.PI/2+.4,h:.3});
  statue('agente',{award:'ofL',parent:ofG,x:-OW/2+.5,y:0,z:-5.9,look:[0,0],ph:.85,pw:.5,k:.95,id:'ofL',near:26,when:()=>ofIn});om('wall-clock',0,-OD/2+.05,{y:2.85,h:.36});
  /* proyector */
  om('sofa-01',3.6,OD/2-5.5,{ry:0,h:.85});om('coffee-table-01',3.6,OD/2-4.0,{h:.45});
  om('filmstrip-projector-8mm',3.6,OD/2-4.0,{y:.45,ry:0,h:.32});om('projector-screen',3.6,OD/2-.95,{ry:Math.PI,h:2.4});
  om('ceiling-fan',3.6,OD/2-3.4,{y:OH-.55,h:.55,onload:g=>{ofG.userData.fan=g}});
  /* equipo */
  om('steel-frame-shelves-01',OW/2-.4,4.6,{ry:-Math.PI/2,h:1.85});om('camera-01',OW/2-.42,4.45,{y:1.3,ry:0,h:.18});om('boombox',OW/2-.42,4.95,{y:.68,ry:-Math.PI/2,h:.3});
  om('cardboard-box-01',OW/2-.45,4.5,{y:.04,h:.3});
  /* café y lectura */
  om('coffee-cart-01',-OW/2+.55,5.7,{ry:Math.PI/2,h:1.0});om('wooden-bookshelf-worn',-OW/2+.3,3.4,{ry:Math.PI/2,h:2.0});
  om('modern-arm-chair-01',-OW/2+1.5,4.6,{ry:-2.2,h:.85});statue('triangulo',{award:'ofR',parent:ofG,x:OW/2-.55,y:0,z:-6.2,look:[0,0],ph:.95,pw:.5,id:'ofR',near:26,when:()=>ofIn});om('round-wooden-table-01',-2.4,-3.2,{h:.75});
  om('green-chair-01',-2.4,-2.35,{ry:Math.PI,h:.9});om('green-chair-01',-2.4,-4.05,{ry:0,h:.9});om('standing-picture-frame-01',-2.5,-3.3,{y:.75,ry:-.6,h:.22})}
regAct('of-coffee','preparar un café',[(()=>{const h=new THREE.Mesh(new THREE.BoxGeometry(.7,1.1,1.0),new THREE.MeshBasicMaterial({visible:false}));h.position.set(-OW/2+.55,.55,5.7);ofG.add(h);return h})()],()=>{ofCoffee++;
  noiseHit(900,'lowpass',1.6,.12,300);later(1500,()=>beep(1320,.12,.04));toast(ofCoffee%3?'☕ Café recién hecho. ¡A seguir montando!':'☕ Tercer café… el montaje va para largo')});
regAct('of-boombox','encender la radio del equipo',[(()=>{const h=new THREE.Mesh(new THREE.BoxGeometry(.4,.4,.6),new THREE.MeshBasicMaterial({visible:false}));h.position.set(OW/2-.42,.85,4.95);ofG.add(h);return h})()],()=>{
  [392,523,659,523,587,698,880,698,659,523,587,494,523].forEach((f,i)=>later(i*180,()=>beep(f,.14,.045)));toast('📻 Música para el montaje')});
/* portátil con el guion de lo próximo (primera lectura: +1 $) y cámara para hacer fotos */
{const hb=(w,h,d,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({visible:false}));m.position.set(x,y,z);ofG.add(m);return m};
  const LINES=['📝 «ESCENA 1. INT. SÓTANO DEL CINE – NOCHE. Una bombilla se balancea…»','📝 «ESCENA 7. EXT. CARRETERA – AMANECER. El maletín vuelve a aparecer.»','📝 «ESCENA 12. INT. SALA DE CINE – NOCHE. Alguien se sienta en la última fila.»','📝 Nota del director: «Esto aún es secreto. No se lo cuentes a nadie.»'];let li=0;
  regAct('of-script','leer el guion de lo próximo',[hb(.4,.3,.4,-OW/2+.75,.9,1.75)],()=>{toast(LINES[li++%LINES.length]);noiseHit(3200,'highpass',.06,.08);
    let first=false;try{first=!localStorage.getItem('optix-guion');localStorage.setItem('optix-guion','1')}catch(e){}if(first)later(2600,()=>{addDollars(1);toast('🤫 +1 $ por descubrir el guion secreto')})});
  regAct('of-camera','coger la cámara y hacer una foto',[hb(.35,.3,.5,OW/2-.42,1.42,4.45)],()=>photoStart())}
/* carteles enmarcados junto a la puerta */
{const fm=new THREE.MeshStandardMaterial({color:0x0c0b0d,roughness:.35,metalness:.6});
  [['anatolli-2',-2.6],['triangulo-azul',2.6]].forEach(([id,x])=>{const f=FILMS.find(q=>q.id===id);if(!f)return;
    const fr=new THREE.Mesh(new THREE.BoxGeometry(1.04,1.52,.04),fm);fr.position.set(x,1.65,-OD/2+.03);fr.userData.fusion=1;ofG.add(fr);
    const pm=new THREE.Mesh(new THREE.PlaneGeometry(.96,1.44),new THREE.MeshBasicMaterial({color:0x111111}));pm.position.set(x,1.65,-OD/2+.055);ofG.add(pm);ofPosters.push([pm,f]);
    regAct('of-p-'+id,'ver el cartel de '+f.title,[pm],()=>showImg(f.poster,'🎬 '+f.title+' ('+f.year+')'))})}
/* zonas no transitables (coordenadas locales) */
const OF_BLOCKS=[[-OW/2,-OW/2+1.95,.1,2.1],[-OW/2,-OW/2+.85,-1.55,-.45],[-OW/2,-OW/2+.85,2.6,6.4],[-OW/2+.9,-OW/2+2.1,3.9,5.3],
  [2.2,5.0,OD/2-6.2,OD/2-4.9],[2.85,4.35,OD/2-4.5,OD/2-3.5],[2.4,4.8,OD/2-1.4,OD/2],[OW/2-.9,OW/2,3.9,5.3],
  [-3.2,-1.6,-4.6,-1.9],[-OW/2,-OW/2+.9,-6.4,-5.4],[OW/2-1.0,OW/2,-6.7,-5.7]];
function ofWalk(x,z){const lx=x-OX,lz=z-OZ;if(Math.abs(lx)>OW/2-.35||Math.abs(lz)>OD/2-.35)return false;for(const b of OF_BLOCKS)if(lx>b[0]&&lx<b[1]&&lz>b[2]&&lz<b[3])return false;return true}
function enterOffice(side){track('oficinas');ofSide=side||-1;zoneRun('of');loadOfficePhotos();mkFade(()=>{if(!exploreOn)startExplore();P.x=OX;P.z=OZ-OD/2+1.0;P.y=FY;P.yaw=Math.PI;P.pitch=-.03;P.vx=P.vz=0;ofIn=true;ofG.visible=true},'Oficinas de Optix Studio','Aquí se prepara lo próximo')}
function exitOffice(){mkFade(()=>{ofG.visible=false;P.x=ofSide*(W/2-1.1);P.z=-9.4;P.y=floorAt(-9.4);P.yaw=ofSide<0?-Math.PI/2:Math.PI/2;P.pitch=0;P.vx=P.vz=0;ofIn=false},'Sala de cine')}
RACT.ofexit=exitOffice;
function updateOffice(t){const inOf=OF_IN(camera.position.x,camera.position.z);ofG.visible=inOf;if(inOf&&!ZDONE.of)zoneRun('of');if(OF_LUCES[0].visible!==inOf)OF_LUCES.forEach(L=>L.visible=inOf);ofEdit.set(inOf);ofProj.set(inOf);
  if(!inOf){if(ofEditSnd){ofEditSnd=false;ofEdit.v.muted=true}return}
  const s1=ofG.userData.scr;if(s1.material.map!==ofEdit.tex&&ofEdit.v.readyState>=2){s1.material.map=ofEdit.tex;s1.material.color.setScalar(1);s1.material.needsUpdate=true}
  if(ofScr.material.map!==ofProj.tex&&ofProj.v.readyState>=2){ofScr.material.map=ofProj.tex;ofScr.material.color.setScalar(.9);ofScr.material.needsUpdate=true}
  if(Math.floor(t*10)!==ofG.userData.f){ofG.userData.f=Math.floor(t*10);drawOfTimeline(t)}
  ofBeamM.opacity=.022+.006*Math.sin(t*23)*Math.sin(t*7);if(ofG.userData.fan)ofG.userData.fan.rotation.y=t*2.4}
/* las dos puertas de SALIDA de la sala de cine llevan a las oficinas */
CINE_DOORS.forEach(([d,s])=>regAct('office'+(s<0?'L':'R'),'salida: oficinas de Optix Studio',[d],()=>enterOffice(s)));
NEON_ZONA=null;fuseTagged(ofG,'oficinas');
