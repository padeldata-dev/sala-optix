/* Sala «Manolita en Feria (caseta)». Todo lo propio de esta sala está en este archivo.
   Coordenadas dentro de la sala: u = metros desde la pared de la puerta (0…6), v = a lo largo (0…7,5). */
FICHA('feria',{
  /* lado del pasillo (-1 izquierda, 1 derecha) y puesto (0 = junto a la sala de cine … 3 = junto al vestíbulo) */
  sala:{lado:1,puesto:1,saga:'Manolita en Feria',neon:'#ffd23a',glow:'rgba(255,200,40,.55)'},
  fondoTitulo:true,  /* placa oscura detrás del título del fondo */
  /* la tele de tubo con el tráiler */
  tele:{u:2.75,v:6.85,y:1.13,noStand:true},
  /* objeto escondido del pasaporte */
  objeto:{u:.6,v:.6,name:'el abanico',what:'Abanico',
    /* su aspecto (g: grupo donde se coloca, M: material); devuelve la pieza que se pulsa */
    dibujar(g,M){let hit;
    const ft=canvasTex(128,(x,w)=>{for(let i=0;i<10;i++){x.fillStyle=i%2?'#1a0406':'#d8122a';x.beginPath();x.moveTo(w/2,w);x.arc(w/2,w,w,Math.PI+i*Math.PI/10,Math.PI+(i+1)*Math.PI/10);x.fill()}});
    const fan=new THREE.Mesh(new THREE.CircleGeometry(.17,20,0,Math.PI),new THREE.MeshStandardMaterial({map:ft,side:THREE.DoubleSide,roughness:.6}));fan.rotation.x=-Math.PI/2+.25;fan.position.y=.04;g.add(fan);hit=fan
    return hit}},
  /* paredes, suelo y techo (pintados en textura: la luz va dibujada) */
  aspecto:{wall:(x,w,h)=>{for(let X=0;X<w;X+=32){x.fillStyle=(X/32)%2?'#f3efe6':'#c8202e';x.fillRect(X,0,32,h)}
      x.fillStyle='#1f7a3a';x.fillRect(0,0,w,h*.12);x.fillStyle='#f3efe6';for(let X=0;X<w;X+=32){x.beginPath();x.arc(X+16,h*.12,16,0,Math.PI);x.fill()}
      noise(x,w,h,.05);shadeV(x,w,h,.4,.45)},
    floor:(x,w,h)=>{x.fillStyle='#c98a3f';x.fillRect(0,0,w,h);noise(x,w,h,.25,14000);poolOfLight(x,w/2,h/2,w*.55,'rgba(255,230,170,.25)')},
    ceil:0x1a0d06,wallTint:.62,floorTint:.62,
    fimg:{src:'floor_albero',tile:[2,2],over:(x,w,h)=>poolOfLight(x,w/2,h/2,w*.55,'rgba(255,230,170,.25)')}},
  /* interior: muebles y decorado hechos a mano. k trae las herramientas de la sala (add, std, block, shadow…) */
  interior(k){const {r,T,s,cx,cz,big,wallMatR,floorMatR,f,c,wp,ow,e0,e1,lt,sign,W2,W2y,add,std,basic,hit,glowSpr,block,shadow}=k;
    /* farolillos */
    const cols=[[2,.25,.3],[.3,1.6,.5],[2,2,1.8],[2,1.5,.2]];const pts=[];
    for(const v of[1.2,2.7,4.2,5.7])for(let k=0;k<=8;k++){const t=k/8;pts.push([.4+t*5.2,3.55-Math.sin(t*Math.PI)*.35,v+((k%2)?.1:-.1)])}
    const fg=new THREE.SphereGeometry(.17,12,10);fg.scale(1,1.15,1);
    const far=new THREE.InstancedMesh(fg,new THREE.MeshBasicMaterial({toneMapped:false}),pts.length);
    pts.forEach(([u,y,v],i)=>{const [X,Z]=W2(u,v);d.position.set(X,FY+y,Z);d.rotation.set(0,0,0);d.updateMatrix();far.setMatrixAt(i,d.matrix);const c=cols[(i*7)%4];far.setColorAt(i,new THREE.Color(c[0]*.4,c[1]*.4,c[2]*.4))});
    scene.add(far);
    for(const v of[1.2,2.7,4.2,5.7]){const pp=[];for(let k=0;k<=12;k++){const t=k/12,[X,Z]=W2(.4+t*5.2,v);pp.push(new THREE.Vector3(X,FY+3.55-Math.sin(t*Math.PI)*.35+.18,Z))}
      scene.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pp),16,.006,4,false),basic(0x222222)))}
    glowSpr(0xffc070,5.5,.07,3,3.3,3.75);
    /* barra de la caseta */
    const bar=new THREE.Mesh(new THREE.BoxGeometry(4.0,1.05,.6),std(0x1f7a3a,.7));add(bar,3.0,.525,7.0);
    const barTop=new THREE.Mesh(new THREE.BoxGeometry(4.2,.06,.75),roomWood);add(barTop,3.0,1.08,7.0);r.oldBar=[bar,barTop];
    const bottles=[];r.bottles=bottles;const btlCols=[0x2a6a2a,0x8a5a1a,0xd8d0a0,0x5a1a1a];for(let i=0;i<9;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.04,.045,.3,8),new THREE.MeshStandardMaterial({color:btlCols[i%4],roughness:.2,metalness:.1,transparent:true,opacity:.85}));add(b,1.3+i*.42,1.26,7.05);bottles.push(b)}
    shadow(3.0,6.95,4.6,1.1);block(.9,5.1,6.6,7.5);
    regAct('feria-lights','encender los farolillos',[hit(3.0,3.5,3.45,5.4,.5,5.0)],()=>{r.bright=!r.bright;ACTION_LABEL['feria-lights']=r.bright?'bajar los farolillos':'encender los farolillos';
      if(r.bright){toast('🏮 ¡Que empiece la feria!');[392,440,494,523,494,440,392,330,392,440,494,440].forEach((f,i)=>later(i*190,()=>beep(f,.15,.05)))}else noiseHit(500,'lowpass',.2,.1)});
    regAct('feria-bottles','brindar con las botellas',[hit(3.0,1.26,7.05,3.9,.4,.35)],()=>{r.clink=nowT();[2600,3100,2800].forEach((f,i)=>later(i*90,()=>beep(f,.07,.04)))});
    addFX(t=>{const e=t-(r.clink||-99),a=e<2?Math.exp(-e*2.2)*.25:0;bottles.forEach((b,i)=>{b.rotation.z=Math.sin(e*18+i*1.7)*a;b.rotation.x=Math.cos(e*15+i)*a*.6})});
    /* mesa y taburetes */
    shadow(3.0,3.2,2.6,2.6,.7);block(1.85,4.15,2.05,4.35);
    const tmpC=new THREE.Color();addFX(t=>{for(let i=0;i<pts.length;i++){const c=cols[(i*7)%4],k=(r.bright?.95:.36)+.06*Math.sin(t*1.3+i);far.setColorAt(i,tmpC.setRGB(c[0]*k,c[1]*k,c[2]*k));
        const [u,y,v]=pts[i],sw=Math.sin(t*1.1+i*.7)*.07,sv=Math.sin(t*.8+i*1.3)*.05,[X,Z]=W2(u+sw*.4,v+sv);d.position.set(X,FY+y-Math.abs(sw)*.15,Z);d.rotation.set(sv*1.2,0,sw*1.5);d.updateMatrix();far.setMatrixAt(i,d.matrix)}
      far.instanceColor.needsUpdate=true;far.instanceMatrix.needsUpdate=true});
  },
  /* montaje: modelos 3D, fotos y mecánicas propias; se ejecuta cuando ya está todo lo general. Puede devolver {update(t,dt)} */
  montaje(){
    /* feria: botellas en la barra, cesta y farol */
    /* una sola fila de botellas, entera sobre la barra (u 1,77…4,23): antes la de la izquierda sobresalía y flotaba */
    RM('feria','wine-bottles-01',3.72,7.05,{y:1.11,h:.32,onload:g=>{const r=Rf('feria');r.bottles.forEach(b=>b.visible=false);r.bottles.push(g)}});
    RM('feria','wicker-basket-01',3.0,3.2,{y:.9,ry:.5,h:.14});
    const FERIA_LANT=RM('feria','lantern-01',2.0,7.0,{y:1.11,h:.32});
    RM('feria','round-wooden-table-01',3.0,3.2,{h:.9});
    for(const a of[.3,2.4,4.5])RM('feria','bar-chair-round-01',3.0+Math.cos(a)*.98,3.2+Math.sin(a)*.98,{ry:-a-Math.PI/2,h:.75});
    /* altar de la capilla: se queda el propio de la web (el GLB 'altar-optix' no convencía) */
    RM('feria','barra-feria-optix',3.0,6.95,{ry:Math.PI,h:2.4,onload:g=>{glbFixN(g);const r=Rf('feria');(r.oldBar||[]).forEach(o=>o.visible=false);
      g.traverse(o=>{if(!o.isMesh)return;if(o.name==='barra_apoyapies'){o.geometry.computeBoundingBox();const c=o.geometry.boundingBox.getCenter(new THREE.Vector3());o.geometry.translate(-c.x,-c.y,-c.z);o.geometry.rotateY(Math.PI/2);o.geometry.translate(0,c.y,.5)}
        if(/Luz_calida/.test(o.material.name)){o.material.emissive=o.material.color.clone();o.material.emissiveIntensity=1.6;o.material.toneMapped=false}});
      glbMerge(g,null);if(FERIA_LANT){FERIA_LANT.o.x=r.s*(CW/2+2.0);if(FERIA_LANT.g)FERIA_LANT.g.position.x=FERIA_LANT.o.x}r.blocks.push([1.7,4.3,6.35,7.5])}});
    /* sala de Manolita: dos fotos sobre la barra */
    {const r=ROOMS.find(q=>q.theme==='feria'),s=r.s,X=u=>s*(CW/2+u),Z=v=>r.z0+v;
      wallPhoto({x:X(1.75),y:FY+2.55,z:Z(ROOM_LEN-.04),ry:Math.PI,name:'ma-flamenca',h:.8,cap:'💃 Manolita de Cádiz, de flamenca',label:'ver la foto de Manolita'});
      wallPhoto({x:X(4.25),y:FY+2.55,z:Z(ROOM_LEN-.04),ry:Math.PI,name:'ma-mesa',h:.8,cap:'🍷 Manolita, en plena tertulia',label:'ver la foto de Manolita'})}
    /* feria: toneles de vino */
    RM('feria','wine-barrel-01',5.4,5.3,{ry:-Math.PI/2,h:.95,block:[.8,.8]});
    RM('feria','wine-barrel-01',5.4,2.5,{ry:-Math.PI/2+.3,h:.95,block:[.8,.8]});
  },
  /* sonido ambiente Manolita en Feria: caseta — sevillanas con guitarra, palmas y castañuelas, y bullicio */
  sonido(a){const {c,sr,G,F,loop,lfo,mkIR,noRev,revS,revL,mk,env,noise,tone}=a;
    {const r=mk('feria',4200,.2);const beat=.36;
    const crowd=G(.07);loop(AU.white).connect(F('bandpass',520,.6)).connect(crowd).connect(r.inp);lfo(.31,.03,crowd.gain);lfo(.13,.025,crowd.gain);
    const PROG=[[57,64,69,72,76],[55,62,67,71,74],[53,60,65,69,72],[52,59,64,68,71]];   /* La m · Sol · Fa · Mi */
    const pluck=(t,m,a)=>{const o=c.createOscillator();o.type='triangle';o.frequency.value=mtof(m);const o2=c.createOscillator();o2.type='sawtooth';o2.frequency.value=mtof(m)*1.003;
      const lp=F('lowpass',2400,1);lp.frequency.setValueAtTime(3200,t);lp.frequency.exponentialRampToValueAtTime(700,t+.4);const e=env(t,.002,a,.7,r.inp);
      o.connect(lp);o2.connect(G(.3)).connect(lp);lp.connect(e);o.start(t);o2.start(t);o.stop(t+.8);o2.stop(t+.8)};
    r.tick=(t0,ah)=>{while(r.next<ah){const t=Math.max(r.next,t0),k=r.k%12,ch=PROG[Math.floor(r.k/3)%4];
      const accent=k%3===0;ch.forEach((m,i)=>pluck(t+i*(accent?.012:.02),m-12,accent?.09:.055));
      noise(t,.06,'bandpass',1300,1.5,accent?.2:.12,r.inp);
      if(Math.random()<.6){noise(t+beat*.5,.025,'bandpass',2600,4,.08,r.inp);noise(t+beat*.66,.025,'bandpass',2900,4,.07,r.inp)}
      r.k++;r.next=t+beat}}}},
});
