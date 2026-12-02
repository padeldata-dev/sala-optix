/* Sala «Hermanos Hellsing (callejón con lluvia)». Todo lo propio de esta sala está en este archivo.
   Coordenadas dentro de la sala: u = metros desde la pared de la puerta (0…6), v = a lo largo (0…7,5). */
FICHA('street',{
  /* lado del pasillo (-1 izquierda, 1 derecha) y puesto (0 = junto a la sala de cine … 3 = junto al vestíbulo) */
  sala:{lado:1,puesto:2,saga:'Hermanos Hellsing',neon:'#b46bff',glow:'rgba(170,100,255,.6)'},
  /* la tele de tubo con el tráiler */
  tele:{u:1.0,v:6.6},
  /* objeto escondido del pasaporte */
  objeto:{u:3.2,v:.55,name:'la estaca',what:'Estaca',
    /* su aspecto (g: grupo donde se coloca, M: material); devuelve la pieza que se pulsa */
    dibujar(g,M){let hit;
    const st=new THREE.Mesh(new THREE.CylinderGeometry(.025,.03,.42,10),M(0x8a5a30,{roughness:.9}));st.rotation.z=Math.PI/2;st.position.y=.03;const tp=new THREE.Mesh(new THREE.ConeGeometry(.025,.09,10),st.material);tp.rotation.z=-Math.PI/2;tp.position.set(.255,.03,0);g.add(st,tp);hit=st;g.rotation.y=.6
    return hit}},
  /* paredes, suelo y techo (pintados en textura: la luz va dibujada) */
  aspecto:{wall:(x,w,h)=>{x.fillStyle='#2a1612';x.fillRect(0,0,w,h);for(let y=0;y<h;y+=16)for(let X=((y/16)%2)*18;X<w+36;X+=36){const v=60+Math.random()*30;x.fillStyle=`rgb(${v+30},${v*.45},${v*.35})`;x.fillRect(X+1,y+1,34,14)}
      noise(x,w,h,.12);shadeV(x,w,h,.7,.35);poolOfLight(x,w*.18,h*.15,w*.25,'rgba(255,200,120,.12)');poolOfLight(x,w*.82,h*.15,w*.25,'rgba(255,200,120,.12)')},
    floor:(x,w,h)=>{x.fillStyle='#1d1d20';x.fillRect(0,0,w,h);noise(x,w,h,.22,12000);x.fillStyle='#3a3a3e';x.fillRect(w*.83,0,w*.17,h);x.fillStyle='#55555a';x.fillRect(w*.83,0,4,h);
      poolOfLight(x,w*.88,h*.16,w*.32,'rgba(255,200,120,.32)');poolOfLight(x,w*.88,h*.84,w*.32,'rgba(255,200,120,.32)')},
    ceil:0x050508,wallTint:.72,floorTint:.75,
    wimg:{src:'room_brick',tile:[2,2],over:(x,w,h)=>{shadeV(x,w,h,.7,.35);poolOfLight(x,w*.18,h*.15,w*.25,'rgba(255,200,120,.12)');poolOfLight(x,w*.82,h*.15,w*.25,'rgba(255,200,120,.12)')}},
    fimg:{src:'floor_asphalt',tile:[2,2],over:(x,w,h)=>{x.fillStyle='#3a3a3e';x.fillRect(w*.83,0,w*.17,h);x.fillStyle='#55555a';x.fillRect(w*.83,0,4,h);poolOfLight(x,w*.88,h*.16,w*.32,'rgba(255,200,120,.32)');poolOfLight(x,w*.88,h*.84,w*.32,'rgba(255,200,120,.32)')}}},
  /* interior: muebles y decorado hechos a mano. k trae las herramientas de la sala (add, std, block, shadow…) */
  interior(k){const {r,T,s,cx,cz,big,wallMatR,floorMatR,f,c,wp,ow,e0,e1,lt,sign,W2,W2y,add,std,basic,hit,glowSpr,block,shadow}=k;
    /* línea de carretera y alcantarilla */
    const yl=basic(0xe8c23a,.8);for(let v=.4;v<ROOM_LEN-.3;v+=1.0){const m=new THREE.Mesh(new THREE.PlaneGeometry(.12,.55),yl);m.rotation.x=-Math.PI/2;add(m,2.4,.006,v)}
    const mh=new THREE.Mesh(new THREE.CircleGeometry(.38,24),std(0x2a2a2c,.5,.7));mh.rotation.x=-Math.PI/2;add(mh,3.4,.007,3.0);
    const curb=new THREE.Mesh(new THREE.BoxGeometry(1.0,.14,ROOM_LEN),std(0x4a4a4e,.9));add(curb,ROOM_D-.5,.07,3.75);
    /* farolas con cono de luz */
    const lamps=[];const poleM=std(0x1a1a1c,.4,.7);const coneM=new THREE.MeshBasicMaterial({color:0xffd59a,transparent:true,opacity:.028,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.FrontSide});
    for(const v of[1.2,6.3]){
      const lampB=new THREE.Mesh(new THREE.CircleGeometry(.18,16),basic(0xffe2b0,2.4));lampB.rotation.x=Math.PI/2;add(lampB,4.45,3.29,v);
      const cone=new THREE.Mesh(new THREE.ConeGeometry(1.3,3.25,24,1,true),coneM);add(cone,4.45,1.65,v);
      const lg=glowSpr(0xffd090,1.4,.5,4.45,3.25,v);lamps.push({lampB,lg,v});shadow(5.3,v,.6,.6);block(5.1,5.5,v-.2,v+.2);
      dustMotes(35,[3.6,5.3,.3,3.1,v-.8,v+.8],0xffe0b0,.03,W2y)}
    /* niebla baja */
    const fog=[];for(let i=0;i<6;i++){const g=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.6),new THREE.MeshBasicMaterial({map:glowTex,color:0x9aa0b4,transparent:true,opacity:.05,blending:THREE.AdditiveBlending,depthWrite:false}));g.rotation.x=-Math.PI/2;add(g,1+Math.random()*4,.25+i*.04,1+Math.random()*5.5);fog.push([g,Math.random()*6])}
    addFX(t=>{fog.forEach(([g,ph])=>{g.material.opacity=.04+.025*Math.sin(t*.4+ph)})});
    regAct('street-lamp','dar un golpe a la farola',lamps.map(L=>hit(5.3,1.3,L.v,.5,2.6,.5)),()=>{r.lampOff=nowT()+2.6;noiseHit(1200,'bandpass',.12,.25);sweepTone(120,55,1.2,.06,'sawtooth')});
    addFX(t=>{const off=r.lampOff>t,fl=off?(Math.random()<.18?.9:.04):1;lamps.forEach(L=>{L.lampB.material.color.setRGB(2.4*fl,2.1*fl,1.6*fl);L.lg.material.opacity=.5*fl});coneM.opacity=.028*fl});
    const steamT2=rTex(64,64,(x,w,h)=>{const g=x.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,w,h)},1,1);
    const puffs=[];for(let i=0;i<8;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:steamT2,color:0xcfd6e0,transparent:true,depthWrite:false,opacity:0}));add(sp,3.4,.1,3.0);puffs.push(sp)}
    regAct('street-manhole','levantar la alcantarilla',[hit(3.4,.06,3.0,.85,.14,.85)],()=>{r.steam=nowT();noiseHit(320,'bandpass',.35,.32);later(160,()=>noiseHit(260,'bandpass',.25,.2));noiseHit(900,'highpass',1.8,.05)});
    addFX(t=>{const e=t-(r.steam||-99);mh.position.y=FY+.007+(e<.4?Math.sin(e/.4*Math.PI)*.08:0);if(r.mhM)r.mhM.position.y=mh.position.y-.012;
      puffs.forEach((p,i)=>{const k=e-i*.22;if(k<0||k>3.2){p.material.opacity=0;return}const [X,Y,Z]=W2y(3.4+Math.sin(i*2+k)*.15,.1+k*.8,3.0+Math.cos(i*3+k)*.12);p.position.set(X,Y,Z);const sc=.4+k*.5;p.scale.set(sc,sc,1);p.material.opacity=.32*Math.sin(Math.min(1,k/3.2)*Math.PI)})});
  },
  /* vida: lo que se mueve (cada addFX se ejecuta solo si estás cerca) */
  vida(k){const {r,T,s,cx,cz,big,wallMatR,floorMatR,f,c,wp,ow,e0,e1,lt,sign,W2,W2y,add,std,basic,hit,glowSpr,block,shadow}=k;
    /* lluvia: gotas largas cayendo y salpicaduras en el asfalto */
    const N=(lowTier||Q==='baja')?160:380,pos=new Float32Array(N*6),sp=new Float32Array(N);const base=[];
    for(let i=0;i<N;i++){base.push([.3+Math.random()*5.4,Math.random()*CH,.3+Math.random()*6.9]);sp[i]=7+Math.random()*3}
    const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.BufferAttribute(pos,3));
    const rain=new THREE.LineSegments(rg,new THREE.LineBasicMaterial({color:0xaab8d0,transparent:true,opacity:.38,blending:THREE.AdditiveBlending,depthWrite:false}));rain.frustumCulled=false;scene.add(rain);
    const SPL=24,ring=new THREE.RingGeometry(.04,.06,16);ring.rotateX(-Math.PI/2);
    const spl=new THREE.InstancedMesh(ring,new THREE.MeshBasicMaterial({color:0x9fb0c8,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false}),SPL);
    const sAge=new Float32Array(SPL).map(()=>Math.random()),sPos=[...Array(SPL)].map(()=>[.4+Math.random()*4.8,.4+Math.random()*6.7]);scene.add(spl);
    let last=0;addFX(t=>{const dt=Math.min(.1,t-last||0);last=t;
      for(let i=0;i<N;i++){const b=base[i];b[1]-=sp[i]*dt;if(b[1]<0){b[1]+=CH;b[0]=.3+Math.random()*5.4;b[2]=.3+Math.random()*6.9}
        const [X,Z]=W2(b[0],b[2]);pos[i*6]=X;pos[i*6+1]=FY+b[1];pos[i*6+2]=Z;pos[i*6+3]=X+.01;pos[i*6+4]=FY+b[1]+.22;pos[i*6+5]=Z+.02}
      rg.attributes.position.needsUpdate=true;
      for(let i=0;i<SPL;i++){sAge[i]+=dt*2.2;if(sAge[i]>1){sAge[i]=0;sPos[i]=[.4+Math.random()*4.8,.4+Math.random()*6.7]}const [X,Z]=W2(sPos[i][0],sPos[i][1]);
        d.position.set(X,FY+.01,Z);d.rotation.set(0,0,0);d.scale.setScalar(.3+sAge[i]*2.2);d.updateMatrix();spl.setMatrixAt(i,d.matrix)}
      d.scale.setScalar(1);spl.instanceMatrix.needsUpdate=true;spl.material.opacity=.2});
  },
  /* montaje: modelos 3D, fotos y mecánicas propias; se ejecuta cuando ya está todo lo general. Puede devolver {update(t,dt)} */
  montaje(){
    /* calle: farolas, alcantarilla, boca de riego, cubos y bolsas de basura */
    for(const v of[1.2,6.3])RM('street','street-lamp-01',5.3,v,{ry:-Math.PI/2,h:3.55,block:[.4,.4]});
    RM('street','water-manhole-cover',3.4,3.0,{h:.07,onload:g=>{Rf('street').mhM=g}});
    RM('street','fire-hydrant',5.35,3.0,{ry:-Math.PI/2,h:.75,block:[.5,.6]});
    RM('street','metal-trash-can',5.45,4.7,{ry:Math.PI/2,h:.85,block:[.6,1.9]});
    RM('street','trashbag',4.85,5.0,{ry:.7,h:.5});
    RM('street','trashbag',5.0,4.35,{ry:2.1,h:.42});
    RM('street','street-rat',4.7,5.5,{ry:2.4,h:.05});
    /* calle: barrera de hormigón y cajas de cartón junto a la basura */
    RMx('street','concrete-road-barrier',3.1,6.95,{ry:0,h:.8,block:[1.6,.6],tint:.8},0.14);
    RMx('street','cardboard-box-01',4.55,6.35,{ry:.3,h:.42,block:[.5,.5],tint:.8},0.14);
    RMx('street','cardboard-box-01',4.3,0.75,{ry:-.4,h:.5,block:[.55,.55],tint:.75},0.14);
  },
  /* sonido ambiente Hermanos Hellsing: calle de noche — lluvia, viento, perros y algún coche */
  sonido(a){const {c,sr,G,F,loop,lfo,mkIR,noRev,revS,revL,mk,env,noise,tone}=a;
    {const r=mk('street',9000,.25);
    /* lluvia: grabada (dwoboyle, CC BY 4.0) en cuanto carga; mientras, la sintetizada, que luego se queda de fondo muy baja */
    const rainSyn=G(.09);loop(AU.white).connect(F('highpass',1400,.5)).connect(F('lowpass',8000,.5)).connect(rainSyn).connect(r.inp);
    sndLoop('lluvia',r.inp,.55,()=>rainSyn.gain.setTargetAtTime(.015,c.currentTime,1));
    const wind=G(.04);loop(AU.white).connect(F('bandpass',320,1.4)).connect(wind).connect(r.inp);lfo(.07,.035,wind.gain);
    r.ev={dog:3,car:12,trueno:20+Math.random()*15};
    r.tick=(t0,ah)=>{
      if(t0>=r.ev.trueno){sndPlay('trueno',{dest:r.inp,g:.5,rate:.9+Math.random()*.2});r.ev.trueno=t0+35+Math.random()*40}
      for(let i=0;i<2;i++)if(Math.random()<.7)noise(t0+Math.random()*.1,.012,'bandpass',2500+Math.random()*4000,3,.03+Math.random()*.04,r.inp);
      if(t0>=r.ev.dog){const dist=F('lowpass',1300,.7);dist.connect(r.inp);let t=t0+.05;const n=2+Math.floor(Math.random()*3),p=.8+Math.random()*.5;
        for(let i=0;i<n;i++){const o=c.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(480*p,t);o.frequency.exponentialRampToValueAtTime(240*p,t+.14);
          o.connect(F('bandpass',950*p,2.2)).connect(env(t,.01,.32,.16,dist));o.start(t);o.stop(t+.25);noise(t,.1,'bandpass',1400,1,.08,dist);t+=.28+Math.random()*.2}
        r.ev.dog=t0+9+Math.random()*14}
      if(t0>=r.ev.car){const t=t0+.05,n=c.createBufferSource();n.buffer=AU.white;n.loop=true;const b=F('lowpass',260,.8);const g=c.createGain();
        g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+2.2);g.gain.linearRampToValueAtTime(0,t+4.6);b.frequency.setValueAtTime(260,t);b.frequency.linearRampToValueAtTime(900,t+2.2);b.frequency.linearRampToValueAtTime(240,t+4.6);
        n.connect(b).connect(g).connect(r.inp);n.start(t);n.stop(t+4.8);r.ev.car=t0+24+Math.random()*20}}}},
});
