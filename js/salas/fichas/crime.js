/* Sala «El Triángulo Azul (escena del crimen)». Todo lo propio de esta sala está en este archivo.
   Coordenadas dentro de la sala: u = metros desde la pared de la puerta (0…6), v = a lo largo (0…7,5). */
FICHA('crime',{
  /* lado del pasillo (-1 izquierda, 1 derecha) y puesto (0 = junto a la sala de cine … 3 = junto al vestíbulo) */
  sala:{lado:-1,puesto:1,saga:'El Triángulo Azul',neon:'#3d8bff',glow:'rgba(60,130,255,.6)'},
  /* la tele de tubo con el tráiler */
  tele:{u:1.0,v:6.6},
  /* objeto escondido del pasaporte */
  objeto:{u:5.4,v:6.85,name:'la placa de policía',what:'Placa',
    /* su aspecto (g: grupo donde se coloca, M: material); devuelve la pieza que se pulsa */
    dibujar(g,M){let hit;
    const bd=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.014,6),M(0xd8b048,{metalness:.85,roughness:.25}));bd.position.y=.008;const ct=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.016,20),M(0x1d4fd8,{metalness:.4}));ct.position.y=.012;g.add(bd,ct);hit=bd
    return hit}},
  /* paredes, suelo y techo (pintados en textura: la luz va dibujada) */
  aspecto:{wall:(x,w,h)=>{x.fillStyle='#141c33';x.fillRect(0,0,w,h);for(let X=0;X<w;X+=24){x.fillStyle='rgba(120,150,220,.05)';x.fillRect(X,0,10,h)}
      noise(x,w,h,.06);shadeV(x,w,h,.55,.45);poolOfLight(x,w*.5,h*.4,w*.45,'rgba(80,140,255,.10)')},
    floor:(x,w,h)=>{x.fillStyle='#2b1d14';x.fillRect(0,0,w,h);for(let X=0;X<w;X+=42){x.fillStyle=`rgba(0,0,0,${.15+Math.random()*.2})`;x.fillRect(X,0,2,h);for(let y=Math.random()*80;y<h;y+=120+Math.random()*80)x.fillRect(X,y,42,2)}
      noise(x,w,h,.1);poolOfLight(x,w*.5,h*.5,w*.45,'rgba(140,170,255,.12)')},
    ceil:0x060810,wallTint:.8,floorTint:.6,
    fimg:{src:'floor_wood',tile:[3,3],over:(x,w,h)=>poolOfLight(x,w*.5,h*.5,w*.45,'rgba(140,170,255,.12)')}},
  /* interior: muebles y decorado hechos a mano. k trae las herramientas de la sala (add, std, block, shadow…) */
  interior(k){const {r,T,s,cx,cz,big,wallMatR,floorMatR,f,c,wp,ow,e0,e1,lt,sign,W2,W2y,add,std,basic,hit,glowSpr,block,shadow}=k;
    /* silueta de tiza */
    const ct=rTex(256,256,(x,w,h)=>{x.clearRect(0,0,w,h);x.strokeStyle='rgba(240,240,240,.92)';x.lineWidth=5;x.lineJoin='round';x.beginPath();
      const P=[[128,30],[150,38],[158,62],[150,84],[196,96],[226,74],[236,84],[204,118],[170,118],[168,160],[200,214],[186,226],[146,176],[128,180],[96,228],[80,216],[104,160],[96,120],[60,118],[24,86],[34,74],[66,98],[104,86],[96,62],[104,38]];
      P.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.stroke()});
    const chalk=new THREE.Mesh(new THREE.PlaneGeometry(1.7,1.7),new THREE.MeshBasicMaterial({map:ct,transparent:true,depthWrite:false}));chalk.rotation.x=-Math.PI/2;chalk.rotation.z=.4;add(chalk,3.0,.008,3.75);
    /* marcadores de pruebas */
    const mk=std(0xf2c21a,.6);const CLUES=['Prueba 1: una entrada de cine rota por la mitad.','Prueba 2: palomitas por el suelo… todavía calientes.','Prueba 3: un triángulo azul dibujado con tiza.','Prueba 4: una nota que dice «Sala 1, última fila».'];
    r.found=r.found||new Set();
    [[2.3,3.0],[3.7,3.2],[2.6,4.6],[3.6,4.4]].forEach(([u,v],i)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(.09,.16,3),mk);add(m,u,.08,v,i);
      regAct('crime-ev'+i,'examinar la prueba '+(i+1),[m,hit(u,.15,v,.35,.3,.35)],()=>{toast('🔎 '+CLUES[i]);noiseHit(2400,'bandpass',.08,.12);
        if(!r.found.has(i)){r.found.add(i);m.material=std(0x3ad06a,.5);if(r.found.size===4){later(1800,()=>{toast('🕵️ Caso cerrado: el culpable siempre se sienta en la última fila…');
          let first=false;try{first=!localStorage.getItem('optix-caso');localStorage.setItem('optix-caso','1')}catch(e){}if(first)later(2600,()=>{addDollars(1);toast('🕵️ +1 $ por resolver el caso')})})}}})});
    /* cinta policial */
    const tapeT=rTex(512,64,(x,w,h)=>{x.fillStyle='#f6cf1a';x.fillRect(0,0,w,h);x.fillStyle='#111';x.font='bold 30px sans-serif';x.textBaseline='middle';for(let X=6;X<w;X+=256)x.fillText('NO PASAR · ',X,h/2+2);x.fillRect(0,0,w,5);x.fillRect(0,h-5,w,5)},1,1);
    const tapeM=new THREE.MeshBasicMaterial({map:tapeT});tapeM.color.setScalar(.85);
    const corners=[[1.8,2.4],[4.2,2.4],[4.2,5.1],[1.8,5.1]];
    corners.forEach(([u,v])=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,1.0,8),basic(0x111111));add(p,u,.5,v)});
    for(let i=0;i<4;i++){const [u0,v0]=corners[i],[u1,v1]=corners[(i+1)%4];const len=Math.hypot(u1-u0,v1-v0);const t=new THREE.Mesh(new THREE.PlaneGeometry(len,.09),tapeM);
      t.material.map.repeat&&0;const [X0,Z0]=W2(u0,v0),[X1,Z1]=W2(u1,v1);t.position.set((X0+X1)/2,FY+.92,(Z0+Z1)/2);t.rotation.y=Math.atan2(-(Z1-Z0),X1-X0);scene.add(t);const tb=t.clone();tb.rotation.y+=Math.PI;scene.add(tb)}
    block(1.65,4.35,2.25,5.25);
    /* triángulo azul de neón */
    const tc=document.createElement('canvas');tc.width=tc.height=512;const tx=tc.getContext('2d');
    for(const [b,lw,col] of[[50,22,'rgba(40,120,255,.5)'],[20,12,'#3d8bff'],[0,5,'#e0ecff']]){tx.shadowColor='#2a7aff';tx.shadowBlur=b;tx.lineWidth=lw;tx.strokeStyle=col;tx.lineJoin='round';tx.beginPath();tx.moveTo(256,60);tx.lineTo(460,430);tx.lineTo(52,430);tx.closePath();tx.stroke()}
    const tT=new THREE.CanvasTexture(tc);tT.encoding=THREE.sRGBEncoding;
    const tri=new THREE.Mesh(new THREE.PlaneGeometry(1.6,1.6),new THREE.MeshBasicMaterial({map:tT,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));tri.material.color.setScalar(1.8);add(tri,3.0,2.3,.05,0);
    const tG=new THREE.Mesh(new THREE.PlaneGeometry(3.2,3.2),new THREE.MeshBasicMaterial({map:glowTex,color:0x2a7aff,transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false}));add(tG,3.0,2.3,.07,0);
    /* mesa con velas y tubos de neón azul */
    for(const k of[-.22,.22]){const tube=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.7,8),basic(0x3d8bff,2.2));tube.rotation.z=Math.PI/2;add(tube,5.1,.86,6.7+k,Math.PI/2)}
    const fl2=[];for(const k of[-.15,0,.15]){const c=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.18,8),std(0xf0e6d0,.9));add(c,5.1+k*2,.92,6.7);fl2.push(glowSpr(0xffb04a,.2,.9,5.1+k*2,1.05,6.7))}
    glowSpr(0x3d8bff,1.6,.35,5.1,.95,6.7);shadow(5.1,6.7,1.7,1.2);block(4.4,5.8,6.2,7.2);
    addFX(t=>fl2.forEach((f,i)=>{f.material.opacity=.7+.25*Math.sin(t*8+i*2)}));
  },
  /* vida: lo que se mueve (cada addFX se ejecuta solo si estás cerca) */
  vida(k){const {r,T,s,cx,cz,big,wallMatR,floorMatR,f,c,wp,ow,e0,e1,lt,sign,W2,W2y,add,std,basic,hit,glowSpr,block,shadow}=k;
    /* rotativo de policía en el suelo: luz azul y roja girando por las paredes */
    const bx=5.2,bv=1.0;block(4.9,5.5,.7,1.3);
    const baseM=new THREE.Mesh(new THREE.CylinderGeometry(.13,.15,.08,20),std(0x111111,.4,.5));add(baseM,bx,.04,bv);
    const domeM=new THREE.MeshBasicMaterial({color:0x2a50ff,toneMapped:false});const dome=new THREE.Mesh(new THREE.SphereGeometry(.12,16,10,0,Math.PI*2,0,Math.PI/2),domeM);add(dome,bx,.08,bv);
    shadow(bx,bv,.6,.6);
    const beamG=new THREE.PlaneGeometry(6,1.6);beamG.translate(3,0,0);
    const beamTex=rTex(256,64,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,w,h);
      const g2=x.createLinearGradient(0,0,0,h);g2.addColorStop(0,'rgba(0,0,0,1)');g2.addColorStop(.5,'rgba(0,0,0,0)');g2.addColorStop(1,'rgba(0,0,0,1)');x.globalCompositeOperation='destination-out';x.fillStyle=g2;x.fillRect(0,0,w,h)},1,1);
    const mkBeam=col=>{const m=new THREE.Mesh(beamG,new THREE.MeshBasicMaterial({map:beamTex,color:col,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));const g=new THREE.Group();g.add(m);add(g,bx,.16,bv);return g};
    const bB=mkBeam(0x2a5cff),bR=mkBeam(0xff2a3a);
    const wash=new THREE.Mesh(new THREE.PlaneGeometry(ROOM_D,CH),new THREE.MeshBasicMaterial({color:0x2a50ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));
    add(wash,3,CH/2,.03,0);const wash2=wash.clone();wash2.material=wash.material.clone();add(wash2,ROOM_D-.03,CH/2,3.75,-s*Math.PI/2);
    const bG=glowSpr(0x3060ff,1.4,.6,bx,.2,bv);
    regAct('crime-siren','apagar el rotativo',[hit(bx,.15,bv,.45,.35,.45)],()=>{r.sirenOff=!r.sirenOff;ACTION_LABEL['crime-siren']=r.sirenOff?'encender el rotativo':'apagar el rotativo';
      noiseHit(1500,'bandpass',.06,.2);if(!r.sirenOff){sweepTone(650,1300,.45,.05,'square');later(450,()=>sweepTone(1300,650,.45,.05,'square'))}});
    addFX(t=>{const a=t*3.4;bB.rotation.y=a;bR.rotation.y=a+Math.PI;bB.visible=bR.visible=!r.sirenOff;
      if(r.sirenOff){domeM.color.setRGB(.12,.12,.25);bG.material.opacity=0;wash.material.opacity=0;wash2.material.opacity=0;return}bG.material.opacity=.6;
      const ph=(Math.sin(a)+1)/2;domeM.color.setRGB(2.4*(1-ph)+.2,.25,2.4*ph+.2);bG.material.color.setRGB(1-ph,.25,ph);
      wash.material.opacity=.05*Math.max(0,Math.sin(a+1.2));wash.material.color.setRGB(.2,.35,1);
      wash2.material.opacity=.05*Math.max(0,Math.sin(a+2.6));wash2.material.color.setRGB(1,.2,.25)});
  },
  /* montaje: modelos 3D, fotos y mecánicas propias; se ejecuta cuando ya está todo lo general. Puede devolver {update(t,dt)} */
  montaje(){
    /* Triángulo Azul: lupa, linterna y gafas sobre la mesa de la investigación */
    RM('crime','vintage-flashlight',5.35,6.85,{y:.83,ry:-.6,h:.1});
    RM('crime','round-spectacles',4.9,6.95,{y:.84,ry:.4,h:.03});
    RM('crime','cigarette-pack',5.3,6.5,{y:.8,ry:.6,h:.09});
    RM('crime','round-wooden-table-01',5.1,6.7,{h:.8,tint:.7});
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
    /* escena del crimen: silla del detective, archivador y lupa sobre la mesa */
    RMx('crime','school-chair-01',5.05,5.8,{ry:.15,h:.85,block:[.5,.5],tint:.8},0.3);
    RMx('crime','drawer-cabinet',1.0,.38,{ry:0,h:1.05,block:[.8,.5],tint:.8},0.3);
    RMx('crime','magnifying-glass-01',4.75,6.6,{y:.8,ry:1.2,h:.04},0.3);
  },
  /* sonido ambiente El Triángulo Azul: escena del crimen — sirenas lejanas, reloj y tensión */
  sonido(a){const {c,sr,G,F,loop,lfo,mkIR,noRev,revS,revL,mk,env,noise,tone}=a;
    {const r=mk('crime',8000,.3);
    for(const f of[55,58.3]){const o=c.createOscillator();o.frequency.value=f;o.start();o.connect(G(.035)).connect(r.inp)}
    loop(AU.white).connect(F('lowpass',160,.7)).connect(G(.12)).connect(r.inp);
    r.ev={tick:0,siren:4,radio:10};r.alt=false;
    r.tick=(t0,ah)=>{
      if(t0>=r.ev.tick){r.alt=!r.alt;noise(t0+.02,.012,'bandpass',r.alt?3800:3100,6,.1,r.inp);r.ev.tick=Math.max(r.ev.tick+1,t0)}
      if(t0>=r.ev.siren){const t=t0+.05,dur=9,o=c.createOscillator();o.type='triangle';o.frequency.setValueAtTime(560,t);for(let k=0;k<5;k++){o.frequency.linearRampToValueAtTime(1150,t+k*1.8+.9);o.frequency.linearRampToValueAtTime(560,t+k*1.8+1.8)}
        const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.06,t+3);g.gain.linearRampToValueAtTime(0,t+dur);
        o.connect(F('lowpass',1100,.7)).connect(g).connect(r.inp);o.start(t);o.stop(t+dur+.1);r.ev.siren=t0+16+Math.random()*14}
      if(t0>=r.ev.radio){const t=t0+.05;noise(t,.08,'bandpass',2000,1,.08,r.inp);noise(t+.12,.6,'bandpass',1500,2,.03,r.inp,.02);tone(t+.8,1250,.07,.04,r.inp,'square');tone(t+.9,1250,.07,.04,r.inp,'square');r.ev.radio=t0+11+Math.random()*12}}}},
});
