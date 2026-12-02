/* Sala «Paramnesia». Todo lo propio de esta sala está en este archivo.
   Coordenadas dentro de la sala: u = metros desde la pared de la puerta (0…6), v = a lo largo (0…7,5). */
FICHA('para',{
  /* lado del pasillo (-1 izquierda, 1 derecha) y puesto (0 = junto a la sala de cine … 3 = junto al vestíbulo) */
  sala:{lado:-1,puesto:0,saga:'Paramnesia',neon:'#5ab4ff',glow:'rgba(90,170,255,.6)'},
  /* la tele de tubo con el tráiler */
  tele:{u:1.0,v:6.6},
  /* paredes, suelo y techo (pintados en textura: la luz va dibujada) */
  aspecto:{wall:(x,w,h)=>{x.fillStyle='#0b0a0d';x.fillRect(0,0,w,h);for(let i=0;i<w;i+=16){x.fillStyle=`rgba(255,255,255,${i%32?.012:.03})`;x.fillRect(i,0,1,h)}
      for(let i=0;i<900;i++){x.fillStyle=`rgba(${Math.random()<.33?'255,40,60':Math.random()<.5?'40,255,90':'60,90,255'},.05)`;x.fillRect(Math.random()*w,Math.random()*h,2,2)}shadeV(x,w,h,.5,.3)},
    floor:(x,w,h)=>{x.fillStyle='#0a0a0c';x.fillRect(0,0,w,h);noise(x,w,h,.08)},ceil:0x030304,wallTint:.85,floorTint:.6},
  /* interior: muebles y decorado hechos a mano. k trae las herramientas de la sala (add, std, block, shadow…) */
  interior(k){const {r,T,s,cx,cz,big,wallMatR,floorMatR,f,c,wp,ow,e0,e1,lt,sign,W2,W2y,add,std,basic,hit,glowSpr,block,shadow}=k;
    /* el pedestal del maletín no se atraviesa */
    r.blocks.push([2.85,3.95,3.3,4.2]);
  },
  /* montaje: modelos 3D, fotos y mecánicas propias; se ejecuta cuando ya está todo lo general. Puede devolver {update(t,dt)} */
  montaje(){
    /* ===== Sala PARAMNESIA: luz roja, verde y azul, y un maletín negro en el centro ===== */
    const PR=ROOMS.find(r=>r.theme==='para'),PZ0=PR.z0,PZ1=PR.z1,PX0=-(CW/2+ROOM_D),PX1=-CW/2,PRH=CH,PCX=-(CW/2+3.4),PCZ=PZ0+3.75;
    const paraG=new THREE.Group();
    scene.add(paraG);
    {/* tubos de neón rojo, verde y azul */
      const tube=(col,x,z,ry)=>{const m=new THREE.MeshBasicMaterial({toneMapped:false});m.color.setRGB(...col);const t=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,2.6,8),m);t.position.set(x,FY+1.55,z);paraG.add(t);
        const g=new THREE.Mesh(new THREE.PlaneGeometry(1.3,3.2),new THREE.MeshBasicMaterial({map:glowTex,color:new THREE.Color(col[0]/3,col[1]/3,col[2]/3),transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false}));g.position.set(x,FY+1.55,z);g.rotation.y=ry;paraG.add(g)};
      tube([3,.2,.3],PX0+.06,PZ0+.8,Math.PI/2);tube([.3,.5,3],PX0+.06,PZ1-.8,Math.PI/2);tube([.3,3,.5],-(CW/2+2.6),PZ0+.06,0);tube([3,.2,.3],-(CW/2+5.2),PZ1-.06,Math.PI);
      paraG.userData.pools=[[2.2,.25,.35],[.25,2.2,.5],[.3,.5,2.4]].map(c=>{const m=new THREE.Mesh(new THREE.CircleGeometry(1.5,36),new THREE.MeshBasicMaterial({map:glowTex,color:new THREE.Color(c[0]*.35,c[1]*.35,c[2]*.35),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));
        m.rotation.x=-Math.PI/2;m.position.y=FY+.007;m.userData.zona='room'+ROOMS.indexOf(PR);paraG.add(m);return m});
      /* fotos */
      wallPhoto({x:PX0+.06,y:FY+1.85,z:PCZ,ry:Math.PI/2,name:'pa-principal',h:1.65,cap:'🌀 Paramnesia',label:'ver la foto de Paramnesia'});
      wallPhoto({x:-(CW/2+4.3),y:FY+1.9,z:PZ0+.06,ry:0,name:'pa-maletin',h:.95,cap:'💼 Paramnesia · el maletín',label:'ver la foto'});
      wallPhoto({x:-(CW/2+1.5),y:FY+1.9,z:PZ0+.06,ry:0,name:'pa-manos',h:.95,cap:'🖐️ Paramnesia · las manos',label:'ver la foto'});
      wallPhoto({x:-(CW/2+3.6),y:FY+1.9,z:PZ1-.06,ry:Math.PI,name:'pa-abriendo',h:.95,cap:'💼 Paramnesia · ¿qué hay dentro?',label:'ver la foto'})}
    /* pedestal, foco cenital y maletín */
    const caseG=new THREE.Group();
    caseG.position.set(PCX,FY,PCZ);
    paraG.add(caseG);
    const leather=new THREE.MeshStandardMaterial({color:0x2e1a10,roughness:.35,metalness:.15}),goldM=new THREE.MeshStandardMaterial({color:0xd4a840,roughness:.25,metalness:.95});
    {const ped=new THREE.Mesh(new THREE.BoxGeometry(.95,.92,.75),new THREE.MeshStandardMaterial({color:0x101012,roughness:.6}));ped.position.y=.46;caseG.add(ped);
      const edge=new THREE.MeshBasicMaterial({toneMapped:false});edge.color.setRGB(1.6,1.6,1.8);for(const [w,d,x,z] of[[.97,.012,0,.38],[.97,.012,0,-.38],[.012,.77,.48,0],[.012,.77,-.48,0]]){const e1=new THREE.Mesh(new THREE.BoxGeometry(w,.012,d),edge);e1.position.set(x,.916,z);caseG.add(e1)}
      const cone=new THREE.Mesh(new THREE.ConeGeometry(.9,PRH-.95,32,1,true),new THREE.MeshBasicMaterial({color:0xfff6e8,transparent:true,opacity:.028,blending:THREE.AdditiveBlending,depthWrite:false}));cone.position.y=.95+(PRH-.95)/2;caseG.add(cone);
      const pool=new THREE.Mesh(new THREE.CircleGeometry(1.1,32),new THREE.MeshBasicMaterial({map:glowTex,color:0xfff2dc,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));pool.rotation.x=-Math.PI/2;pool.position.y=.006;caseG.add(pool);
      const lampH=new THREE.Mesh(new THREE.CylinderGeometry(.12,.18,.2,16),new THREE.MeshStandardMaterial({color:0x111111}));lampH.position.y=PRH-.1;caseG.add(lampH);
      const blob=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.3),aoMat(softRect,.6));blob.rotation.x=-Math.PI/2;blob.position.y=.004;caseG.add(blob)}
    const brief=new THREE.Group();
    brief.position.y=.92;
    brief.rotation.y=.35;
    caseG.add(brief);
    const cBase=new THREE.Mesh(new THREE.BoxGeometry(.66,.1,.46),leather);
    cBase.position.y=.05;
    brief.add(cBase);
    const cInside=new THREE.Mesh(new THREE.PlaneGeometry(.6,.4),new THREE.MeshBasicMaterial({color:0x3a0a12}));
    cInside.rotation.x=-Math.PI/2;
    cInside.position.y=.101;
    brief.add(cInside);
    const lidPiv=new THREE.Group();
    lidPiv.position.set(0,.1,-.23);
    brief.add(lidPiv);
    const cLid=new THREE.Mesh(new THREE.BoxGeometry(.66,.07,.46),leather);
    cLid.position.set(0,.035,.23);
    lidPiv.add(cLid);
    for(const sx of[-.2,.2]){const l=new THREE.Mesh(new THREE.BoxGeometry(.06,.035,.02),goldM);l.position.set(sx,-.01,.465);lidPiv.add(l);const l2=l.clone();l2.position.set(sx,.06,.235);brief.add(l2)}
    {const hnd=new THREE.Mesh(new THREE.TorusGeometry(.07,.014,8,16,Math.PI),leather);hnd.position.set(0,.05,.26);hnd.rotation.x=Math.PI/2;hnd.rotation.y=Math.PI;brief.add(hnd)}
    /* dentro: luz dorada y un reloj de bolsillo que va hacia atrás */
    const caseGlow=new THREE.Mesh(new THREE.PlaneGeometry(.62,.42),new THREE.MeshBasicMaterial({map:glowTex,color:0xffc860,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));
    caseGlow.rotation.x=-Math.PI/2;
    caseGlow.position.y=.105;
    brief.add(caseGlow);
    const caseRay=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffd280,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));
    caseRay.scale.set(1.4,1.4,1);
    caseRay.position.y=.35;
    brief.add(caseRay);
    const watch=new THREE.Group();
    watch.position.y=.14;
    brief.add(watch);
    {const body=new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,.022,28),goldM);body.rotation.x=Math.PI/2;watch.add(body);
      const face=new THREE.Mesh(new THREE.CircleGeometry(.066,28),new THREE.MeshBasicMaterial({map:canvasTex(128,(x,w)=>{x.fillStyle='#f4ecd8';x.beginPath();x.arc(64,64,62,0,7);x.fill();x.fillStyle='#2a1a10';x.font='700 15px Georgia,serif';x.textAlign='center';x.textBaseline='middle';
        for(let i=1;i<=12;i++){const a=i/12*Math.PI*2-Math.PI/2;x.fillText(String(13-i),64+Math.cos(a)*48,64+Math.sin(a)*48)}}),toneMapped:false}));face.position.z=.012;watch.add(face);
      const ring=new THREE.Mesh(new THREE.TorusGeometry(.02,.006,6,12),goldM);ring.position.y=.09;watch.add(ring);
      const handM=new THREE.MeshBasicMaterial({color:0x1a0a08});const hM=new THREE.Mesh(new THREE.BoxGeometry(.006,.05,.002),handM);hM.geometry.translate(0,.025,0);hM.position.z=.014;watch.add(hM);
      const hH=new THREE.Mesh(new THREE.BoxGeometry(.008,.034,.002),handM);hH.geometry.translate(0,.017,0);hH.position.z=.015;watch.add(hH);watch.userData={hM,hH}}
    watch.visible=false;
    /* reloj de bolsillo de verdad (Poly Haven) dentro del maletín */
    model('media/models/vintage-pocket-watch.glb',{parent:watch,x:0,y:-.075,z:0,h:.16,near:14,onload:()=>watch.children.forEach(c=>{if(!c.isGroup)c.visible=false})});
    const PARA={open:false,k:0,first:true,t:0};
    try{PARA.first=!localStorage.getItem('optix-maletin')}catch(e){}
    const PARA_MSGS=['⌚ Un reloj que va hacia atrás… ¿no habías estado ya aquí?','⌚ Las agujas retroceden. Esto ya lo has vivido.','⌚ Tic, tac… al revés. Tienes la sensación de haber abierto este maletín antes.','⌚ Paramnesia: recordar lo que todavía no ha pasado.'];
    let paraMi=0;
    regAct('para-case','abrir el maletín',[cBase,cLid],()=>{PARA.open=!PARA.open;ACTION_LABEL['para-case']=PARA.open?'cerrar el maletín':'abrir el maletín';
      noiseHit(2600,'bandpass',.05,.3);later(90,()=>noiseHit(2400,'bandpass',.05,.3));
      if(PARA.open){watch.visible=true;sweepTone(110,220,1.6,.05,'sine');later(500,()=>toast(PARA_MSGS[paraMi++%PARA_MSGS.length]));
        if(PARA.first){PARA.first=false;try{localStorage.setItem('optix-maletin','1')}catch(e){}later(2600,()=>{album['pa-maletin']=(album['pa-maletin']||0)+1;saveAlbum();toast('💼 Dentro había algo más: un cromo de Paramnesia para tu álbum')})}}
      else{noiseHit(300,'lowpass',.25,.3);toast('🔒 Mejor cerrarlo. Por si acaso.')}});
    function updatePara(t,dt){if(camera.position.z<PZ0-9||camera.position.z>PZ1+9||camera.position.y<FY-1)return;
      PARA.k+=((PARA.open?1:0)-PARA.k)*(1-Math.exp(-dt*3));const k=PARA.k;
      lidPiv.rotation.x=-k*1.85;caseGlow.material.opacity=.9*k;caseRay.material.opacity=.45*k*(0.8+.2*Math.sin(t*6));
      watch.position.y=.14+k*.2+Math.sin(t*1.6)*.015*k;watch.rotation.y=t*.6;watch.rotation.x=-.3*k;if(k<.02&&!PARA.open)watch.visible=false;
      watch.userData.hM.rotation.z=t*2.2;watch.userData.hH.rotation.z=t*.18;
      paraG.userData.pools.forEach((m,i)=>{const a=t*.23+i*2.1,rr=1.0+.3*Math.sin(t*.4+i);m.position.x=PCX+Math.cos(a)*rr*1.2;m.position.z=PCZ+Math.sin(a)*rr;m.material.opacity=.55+.25*k*Math.sin(t*5+i*2)})}
    /* Paramnesia: un reloj de pie (el déjà vu, el tiempo que se repite) y un sillón mirando al maletín */
    RMx('para','vintage-grandfather-clock-01',5.55,6.95,{ry:-Math.PI/2-.35,h:2.15,block:[.6,.6],tint:.85},0.35);
    RMx('para','armchair-01',4.85,1.0,{ry:-.47,h:.95,block:[.85,.85],tint:.8},0.35);
    return {update:updatePara};
  },
});
