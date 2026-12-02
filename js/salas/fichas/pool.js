/* Sala «Comitiva Real (fiesta en la piscina)». Todo lo propio de esta sala está en este archivo.
   Coordenadas dentro de la sala: u = metros desde la pared de la puerta (0…6), v = a lo largo (0…7,5). */
FICHA('pool',{
  /* lado del pasillo (-1 izquierda, 1 derecha) y puesto (0 = junto a la sala de cine … 3 = junto al vestíbulo) */
  sala:{lado:-1,puesto:3,saga:'Comitiva Real',neon:'#ff4fd8',glow:'rgba(255,80,220,.6)'},
  fondoTitulo:true,  /* placa oscura detrás del título del fondo */
  /* la tele de tubo con el tráiler */
  tele:{u:.95,v:6.55},
  /* objeto escondido del pasaporte */
  objeto:{u:5.35,v:3.75,name:'el patito de goma',what:'Patito de goma',
    /* su aspecto (g: grupo donde se coloca, M: material); devuelve la pieza que se pulsa */
    dibujar(g,M){let hit;
    const b=new THREE.Mesh(new THREE.SphereGeometry(.11,18,14),M(0xffd21a,{emissive:0x553300}));b.scale.set(1.2,.8,1);b.position.y=.09;const h=new THREE.Mesh(new THREE.SphereGeometry(.065,16,12),b.material);h.position.set(.08,.2,0);
    const k=new THREE.Mesh(new THREE.ConeGeometry(.03,.07,10),M(0xff6a10));k.rotation.z=-Math.PI/2;k.position.set(.16,.19,0);g.add(b,h,k);hit=b
    return hit}},
  /* paredes, suelo y techo (pintados en textura: la luz va dibujada) */
  aspecto:{wall:(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a0f3d');g.addColorStop(1,'#4a1b5c');x.fillStyle=g;x.fillRect(0,0,w,h);
      x.strokeStyle='rgba(120,220,255,.10)';x.lineWidth=3;for(let i=0;i<7;i++){x.beginPath();for(let X=0;X<=w;X+=8)x.lineTo(X,h*.25+i*22+Math.sin(X*.03+i)*6);x.stroke()}
      x.fillStyle='rgba(255,80,220,.55)';x.fillRect(0,h*.68,w,5);noise(x,w,h,.05);shadeV(x,w,h,.45,.35)},
    floor:(x,w,h)=>{x.fillStyle='#bfe6ee';x.fillRect(0,0,w,h);x.strokeStyle='#8fc6d2';x.lineWidth=2;for(let i=0;i<=w;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke();x.beginPath();x.moveTo(0,i);x.lineTo(w,i);x.stroke()}
      noise(x,w,h,.06);poolOfLight(x,w/2,h/2,w*.5,'rgba(255,255,255,0)');const g=x.createRadialGradient(w/2,h/2,w*.1,w/2,h/2,w*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(20,0,40,.55)');x.fillStyle=g;x.fillRect(0,0,w,h)},
    ceil:0x12051c,wallTint:.9,floorTint:.55,
    fimg:{src:'floor_pooltile',tile:[2,2],over:(x,w,h)=>{const g=x.createRadialGradient(w/2,h/2,w*.1,w/2,h/2,w*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(20,0,40,.55)');x.fillStyle=g;x.fillRect(0,0,w,h)}}},
  /* interior: muebles y decorado hechos a mano. k trae las herramientas de la sala (add, std, block, shadow…) */
  interior(k){const {r,T,s,cx,cz,big,wallMatR,floorMatR,f,c,wp,ow,e0,e1,lt,sign,W2,W2y,add,std,basic,hit,glowSpr,block,shadow}=k;
    /* piscina con agua animada */
    const waterTex=rTex(256,256,(x,w,h)=>{x.fillStyle='#0d8fb3';x.fillRect(0,0,w,h);x.strokeStyle='rgba(190,250,255,.55)';x.lineWidth=2;
      for(let i=0;i<40;i++){x.beginPath();let X=Math.random()*w,Y=Math.random()*h;x.moveTo(X,Y);for(let k=0;k<4;k++){X+=(Math.random()-.5)*40;Y+=(Math.random()-.5)*40;x.quadraticCurveTo(X+10,Y-10,X,Y)}x.stroke()}},2,2);
    const water=new THREE.Mesh(new THREE.PlaneGeometry(3,3.5),basic(0xffffff,.95));water.material.map=waterTex;water.rotation.x=-Math.PI/2;add(water,3.1,.03,3.75);
    const water2=new THREE.Mesh(new THREE.PlaneGeometry(3,3.5),new THREE.MeshBasicMaterial({map:waterTex,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));water2.rotation.x=-Math.PI/2;add(water2,3.1,.04,3.75);
    const cop=basic(0xf2f2ee,.85);
    [[3.1,2.0-.1,3.4,.2],[3.1,5.5+.1,3.4,.2]].forEach(([u,v,lu,lv])=>{const b=new THREE.Mesh(new THREE.BoxGeometry(s*0+lu,.08,lv),cop);add(b,u,.04,v)});
    [[1.6-.1],[4.6+.1]].forEach(([u])=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.2,.08,3.7),cop);add(b,u,.04,3.75)});
    const pGlow=new THREE.Mesh(new THREE.PlaneGeometry(4.4,4.9),new THREE.MeshBasicMaterial({map:glowTex,color:0x2fd6ff,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));pGlow.rotation.x=-Math.PI/2;add(pGlow,3.1,.05,3.75);
    block(1.35,4.85,1.75,5.75);
    const cA=causticTex.clone();cA.needsUpdate=true;cA.repeat.set(1.6,1.9);const cB=causticTex.clone();cB.needsUpdate=true;cB.repeat.set(2.3,2.6);
    const cMat=(tx,op)=>new THREE.MeshBasicMaterial({map:tx,color:0x9ff4ff,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false});
    const ca=new THREE.Mesh(new THREE.PlaneGeometry(3,3.5),cMat(cA,.55));ca.rotation.x=-Math.PI/2;add(ca,3.1,.045,3.75);
    const cb=new THREE.Mesh(new THREE.PlaneGeometry(3,3.5),cMat(cB,.35));cb.rotation.x=-Math.PI/2;add(cb,3.1,.05,3.75);
    /* reflejo de las cáusticas en la pared del fondo */
    const cw=new THREE.Mesh(new THREE.PlaneGeometry(4.6,1.6),new THREE.MeshBasicMaterial({map:causticTex.clone(),color:0x5fd8ff,transparent:true,opacity:.0,blending:THREE.AdditiveBlending,depthWrite:false}));
    cw.material.map.needsUpdate=true;cw.material.map.repeat.set(2.5,.9);add(cw,ROOM_D-.03,.95,3.75,-s*Math.PI/2);
    addFX(t=>{waterTex.offset.set(t*.02,t*.013);cA.offset.set(t*.035,t*.021);cB.offset.set(-t*.027,t*.031);cw.material.map.offset.set(t*.03,0);cw.material.opacity=.16+.04*Math.sin(t*.8)});
    /* tumbonas */
    const lounger=(v)=>{const g=new THREE.Group();const m=std(0xf4f4f0,.6);const seat=new THREE.Mesh(new THREE.BoxGeometry(.7,.08,1.6),m);seat.position.y=.32;g.add(seat);
      const back=new THREE.Mesh(new THREE.BoxGeometry(.7,.08,.7),m);back.position.set(0,.55,-.95);back.rotation.x=.9;g.add(back);
      const tow=new THREE.Mesh(new THREE.BoxGeometry(.6,.03,1.2),std(0xff5fb8,.8));tow.position.set(0,.37,.1);g.add(tow);
      for(const a of[-.3,.3])for(const b of[-.7,.7]){const l=new THREE.Mesh(new THREE.BoxGeometry(.04,.3,.04),std(0xcccccc,.4,.6));l.position.set(a,.15,b);g.add(l)}
      add(g,5.2,0,v,0);shadow(5.2,v-.1,1.0,2.1);block(4.75,5.65,v-1.05,v+.85)};
    block(4.75,5.65,.55,2.45);block(4.75,5.65,5.25,7.15);
    /* guirnaldas de bombillas de colores */
    const cols=[[2.2,.5,1.8],[.4,1.9,2.4],[2.4,2,.5],[.6,2.2,.8]];const pts=[];
    for(const v of[1.6,3.75,5.9])for(let k=0;k<=9;k++){const t=k/9;pts.push([.3+t*5.4,3.75-Math.sin(t*Math.PI)*.45,v])}
    const bl=new THREE.InstancedMesh(new THREE.SphereGeometry(.05,8,6),new THREE.MeshBasicMaterial({toneMapped:false}),pts.length);
    pts.forEach(([u,y,v],i)=>{const [X,Z]=W2(u,v);d.position.set(X,FY+y,Z);d.rotation.set(0,0,0);d.updateMatrix();bl.setMatrixAt(i,d.matrix);const c=cols[i%4];bl.setColorAt(i,new THREE.Color(c[0],c[1],c[2]))});
    scene.add(bl);
    for(const v of[1.6,3.75,5.9]){const pp=[];for(let k=0;k<=12;k++){const t=k/12,[X,Z]=W2(.3+t*5.4,v);pp.push(new THREE.Vector3(X,FY+3.75-Math.sin(t*Math.PI)*.45+.03,Z))}
      scene.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pp),16,.006,4,false),basic(0x111111)))}
    const tmpC=new THREE.Color();addFX(t=>{for(let i=0;i<pts.length;i++){const c=cols[i%4],k=.55+.45*Math.sin(t*(r.party>t?11:2)+i*1.7);bl.setColorAt(i,tmpC.setRGB(c[0]*k,c[1]*k,c[2]*k))}bl.instanceColor.needsUpdate=true});
    regAct('pool-party','modo fiesta en las guirnaldas',[hit(3.0,3.6,3.75,5.6,.6,4.8)],()=>{r.party=nowT()+8;toast('🎉 ¡Fiesta en la piscina!');
      [523,659,784,659,880,784,659,523,587,698,880,698,988,880,784,659].forEach((f,i)=>later(i*230,()=>beep(f,.16,.05)))});
  },
  /* vida: lo que se mueve (cada addFX se ejecuta solo si estás cerca) */
  vida(k){const {r,T,s,cx,cz,big,wallMatR,floorMatR,f,c,wp,ow,e0,e1,lt,sign,W2,W2y,add,std,basic,hit,glowSpr,block,shadow}=k;
    /* burbujas que asoman y revientan en el agua, y un flotador dando vueltas */
    const NB=40,bp=new Float32Array(NB*3),bAge=new Float32Array(NB).map(()=>Math.random()),bXY=[...Array(NB)].map(()=>[1.8+Math.random()*2.6,2.2+Math.random()*3.1]);
    const bg2=new THREE.BufferGeometry();bg2.setAttribute('position',new THREE.BufferAttribute(bp,3));
    const bubbles=new THREE.Points(bg2,new THREE.PointsMaterial({map:dotTex,color:0xe8ffff,size:.05,transparent:true,opacity:.7,depthWrite:false}));bubbles.frustumCulled=false;scene.add(bubbles);
    const ringTex=rTex(128,32,(x,w,h)=>{for(let X=0;X<w;X+=32){x.fillStyle=(X/32)%2?'#ffffff':'#ff4fae';x.fillRect(X,0,32,h)}},1,1);
    const donut=new THREE.Mesh(new THREE.TorusGeometry(.32,.13,14,28),new THREE.MeshStandardMaterial({map:ringTex,roughness:.35}));donut.rotation.x=-Math.PI/2;scene.add(donut);
    const dsh=new THREE.Mesh(new THREE.PlaneGeometry(1.1,1.1),blobMat.clone());dsh.material.opacity=.35;dsh.rotation.x=-Math.PI/2;scene.add(dsh);
    const wave=new THREE.Mesh(new THREE.RingGeometry(.12,.17,40),new THREE.MeshBasicMaterial({color:0xe8ffff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));wave.rotation.x=-Math.PI/2;scene.add(wave);
    const ND=36,dp=new Float32Array(ND*3),dv=[...Array(ND)].map(()=>[0,0,0]);const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(dp,3));
    const drops=new THREE.Points(dg,new THREE.PointsMaterial({map:dotTex,color:0xe8ffff,size:.06,transparent:true,opacity:0,depthWrite:false}));drops.frustumCulled=false;scene.add(drops);
    /* se mueven: la zona se fija a mano (se escanean una vez en su posición inicial, que no es la sala) */
    {const zn='room'+ROOMS.indexOf(r);[donut,dsh,wave].forEach(o=>o.userData.zona=zn)}
    let splT=-99,splXZ=[0,0],kick=0;
    regAct('pool-water','salpicar en la piscina',[hit(3.1,.06,3.75,3,.14,3.5)],()=>{splT=nowT();kick=1;const [X,Z]=W2(2+Math.random()*2.2,2.6+Math.random()*2.3);splXZ=[X,Z];
      dv.forEach(v=>{const a=Math.random()*Math.PI*2,sp=.4+Math.random()*1.1;v[0]=Math.cos(a)*sp;v[1]=1.6+Math.random()*1.8;v[2]=Math.sin(a)*sp});
      noiseHit(700,'lowpass',.55,.4,180);noiseHit(3200,'bandpass',.3,.12)});
    addFX(t=>{const e=t-splT;if(e>1.4){wave.material.opacity=0;drops.material.opacity=0;return}
      wave.position.set(splXZ[0],FY+.07,splXZ[1]);wave.scale.setScalar(1+e*7);wave.material.opacity=.55*(1-e/1.4);
      for(let i=0;i<ND;i++){const v=dv[i];dp[i*3]=splXZ[0]+v[0]*e;dp[i*3+1]=Math.max(FY+.05,FY+.06+v[1]*e-4.9*e*e);dp[i*3+2]=splXZ[1]+v[2]*e}
      dg.attributes.position.needsUpdate=true;drops.material.opacity=.85*(1-e/1.4)});
    let last=0;addFX(t=>{const dt=Math.min(.1,t-last||0);last=t;
      for(let i=0;i<NB;i++){bAge[i]+=dt*(.6+i%5*.15);if(bAge[i]>1){bAge[i]=0;bXY[i]=[1.8+Math.random()*2.6,2.2+Math.random()*3.1]}
        const [X,Z]=W2(bXY[i][0]+Math.sin(t+i)*.03,bXY[i][1]);bp[i*3]=X;bp[i*3+1]=FY+.06+bAge[i]*.03;bp[i*3+2]=Z}
      bg2.attributes.position.needsUpdate=true;bubbles.material.size=.035+.02*Math.sin(t*3);
      const du=3.1+Math.cos(t*.12)*.85,dv=3.75+Math.sin(t*.12)*1.2,[X,Z]=W2(du,dv);
      donut.position.set(X,FY+.1+Math.sin(t*1.7)*.02+Math.sin(t*9)*.07*kick,Z);kick*=.985;donut.rotation.z=t*.25;donut.rotation.y=Math.sin(t*1.3)*.06;dsh.position.set(X,FY+.046,Z)});
  },
  /* montaje: modelos 3D, fotos y mecánicas propias; se ejecuta cuando ya está todo lo general. Puede devolver {update(t,dt)} */
  montaje(){
    /* piscina: salvavidas en la pared, chaleco y plantas */
    RM('pool','lifebuoy',ROOM_D-.08,1.6,{y:1.35,ry:-Math.PI/2,h:.8});
    RM('pool','life-jacket',ROOM_D-.14,2.7,{y:.95,ry:-Math.PI/2,h:.85});
    RM('pool','outdoor-table-chair-set-01',5.2,1.5,{ry:0,h:.86});
    RM('pool','outdoor-table-chair-set-01',5.2,6.2,{ry:Math.PI,h:.86});
    {const r=Rf('pool'),s=r.s,X=u=>s*(CW/2+u);statue('triangulo',{award:'pool',x:X(.6),y:FY,z:r.z0+.6,look:[X(3),r.z0+3.75],ph:.9,pw:.5,id:'poolA',near:14});r.blocks.push([.25,.95,.25,.95])}
    /* piscina: el cartel de suelo mojado */
    RM('pool','wetfloorsign-01',1.45,1.25,{ry:.6,h:.62,block:[.35,.35]});
  },
  /* sonido ambiente Comitiva Real: fiesta en la piscina — música de baile y agua */
  sonido(a){const {c,sr,G,F,loop,lfo,mkIR,noRev,revS,revL,mk,env,noise,tone}=a;
    {const r=mk('pool',5200,.15);const bpm=122,st=60/bpm/2;r.st=st;
    const w=G(.0);loop(AU.white).connect(F('bandpass',420,.8)).connect(w).connect(r.inp);w.gain.value=.05;lfo(.23,.035,w.gain);
    const BASS=[33,33,29,29,36,36,31,31];
    r.tick=(t0,ah)=>{while(r.next<ah){const t=Math.max(r.next,t0),k=r.k%16;
      if(k%4===0)tone(t,150,.22,.75,r.inp,'sine',.002,42);
      if(k%4===2)noise(t,.05,'highpass',7500,0,.09,r.inp);
      if(k%8===4)noise(t,.14,'bandpass',1600,1.2,.22,r.inp);
      if(k%2===0){const m=BASS[(r.k>>3)%8]+12,o=c.createOscillator();o.type='sawtooth';o.frequency.value=mtof(m);const lp=F('lowpass',380,6);o.connect(lp).connect(env(t,.005,.16,st*1.6,r.inp));o.start(t);o.stop(t+st*2)}
      if(k===0&&Math.random()<.5)[0,3,7].forEach(iv=>tone(t+st*2,mtof(BASS[(r.k>>3)%8]+36+iv),st*3,.035,r.inp,'square',.01));
      r.k++;r.next=t+st}}}},
});
