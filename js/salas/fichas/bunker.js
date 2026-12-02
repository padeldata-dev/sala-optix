/* Sala «Anatolli (búnker)». Todo lo propio de esta sala está en este archivo.
   Coordenadas dentro de la sala: u = metros desde la pared de la puerta (0…6), v = a lo largo (0…7,5). */
FICHA('bunker',{
  /* lado del pasillo (-1 izquierda, 1 derecha) y puesto (0 = junto a la sala de cine … 3 = junto al vestíbulo) */
  sala:{lado:1,puesto:3,saga:'Anatolli',neon:'#ff3a2a',glow:'rgba(255,60,40,.6)'},
  tituloDentro:false,  /* sin el título en neón en la pared del fondo */
  /* la tele de tubo con el tráiler */
  tele:{u:4.5,v:.9,y:.8,noStand:true},
  /* objeto escondido del pasaporte */
  objeto:{u:3.1,v:6.95,name:'la chapa del soldado',what:'Chapa militar',
    /* su aspecto (g: grupo donde se coloca, M: material); devuelve la pieza que se pulsa */
    dibujar(g,M){let hit;
    const m=M(0xe8ecf0,{metalness:.6,roughness:.3,emissive:0x303438});for(const o of[0,.025]){const t=new THREE.Mesh(new THREE.BoxGeometry(.11,.006,.065),m);t.position.set(o,.01+o*.3,o);t.rotation.y=o*8;g.add(t)}
    const ch=new THREE.Mesh(new THREE.TorusGeometry(.09,.004,6,30),m);ch.rotation.x=Math.PI/2;ch.position.y=.005;g.add(ch);hit=new THREE.Mesh(new THREE.BoxGeometry(.24,.06,.24),new THREE.MeshBasicMaterial({visible:false}));g.add(hit)
    return hit}},
  /* paredes, suelo y techo (pintados en textura: la luz va dibujada) */
  aspecto:{wall:(x,w,h)=>{x.fillStyle='#5b5e55';x.fillRect(0,0,w,h);x.fillStyle='#3d4a35';x.fillRect(0,h*.62,w,h*.38);x.fillStyle='#2b3326';x.fillRect(0,h*.62,w,4);
      x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=2;for(let y=0;y<h;y+=32){x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke();for(let X=(y/32%2)*32;X<w;X+=64){x.beginPath();x.moveTo(X,y);x.lineTo(X,y+32);x.stroke()}}
      for(let i=0;i<14;i++){x.fillStyle=`rgba(40,30,20,${Math.random()*.25})`;x.beginPath();x.ellipse(Math.random()*w,Math.random()*h,10+Math.random()*30,20+Math.random()*50,0,0,7);x.fill()}
      noise(x,w,h,.12);shadeV(x,w,h,.55,.4)},
    floor:(x,w,h)=>{x.fillStyle='#4a4b47';x.fillRect(0,0,w,h);noise(x,w,h,.18,9000);x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1.5;for(let i=0;i<6;i++){x.beginPath();let X=Math.random()*w,Y=Math.random()*h;x.moveTo(X,Y);for(let k=0;k<6;k++){X+=(Math.random()-.5)*60;Y+=(Math.random()-.5)*60;x.lineTo(X,Y)}x.stroke()}
      poolOfLight(x,w/2,h/2,w*.45,'rgba(255,220,160,.18)')},
    ceil:0x16170f,wallTint:.62,floorTint:.6,
    wimg:{src:'room_concrete',over:(x,w,h)=>shadeV(x,w,h,.55,.4)},
    fimg:{src:'floor_concrete',tile:[2,2],over:(x,w,h)=>poolOfLight(x,w/2,h/2,w*.45,'rgba(255,220,160,.18)')}},
  /* interior: muebles y decorado hechos a mano. k trae las herramientas de la sala (add, std, block, shadow…) */
  interior(k){const {r,T,s,cx,cz,big,wallMatR,floorMatR,f,c,wp,ow,e0,e1,lt,sign,W2,W2y,add,std,basic,hit,glowSpr,block,shadow}=k;
    /* estrella roja de neón */
    const sc=document.createElement('canvas');sc.width=sc.height=512;const sx2=sc.getContext('2d');
    const star=(x)=>{x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?95:230;x.lineTo(256+Math.cos(a)*rr,262+Math.sin(a)*rr)}x.closePath()};
    for(const [b,lw,col] of[[50,22,'rgba(255,40,30,.5)'],[20,12,'#ff3a2a'],[0,5,'#ffe2dc']]){sx2.shadowColor='#ff2a1a';sx2.shadowBlur=b;sx2.lineWidth=lw;sx2.strokeStyle=col;sx2.lineJoin='round';star(sx2);sx2.stroke()}
    const stT=new THREE.CanvasTexture(sc);stT.encoding=THREE.sRGBEncoding;
    const st=new THREE.Mesh(new THREE.PlaneGeometry(1.25,1.25),new THREE.MeshBasicMaterial({map:stT,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));st.material.color.setScalar(1.8);
    add(st,ROOM_D-.04,3.45,3.75,-s*Math.PI/2);
    const stG=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.6),new THREE.MeshBasicMaterial({map:glowTex,color:0xff2a1a,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));add(stG,ROOM_D-.06,3.45,3.75,-s*Math.PI/2);
    /* sacos terreros junto a la entrada */
    const sandM=std(0x3e3b28,1);const sandG=new THREE.SphereGeometry(.5,12,8);
    const sandbags=(v0)=>{for(let row=0;row<3;row++)for(let k=0;k<3-row%2;k++){const m=new THREE.Mesh(sandG,sandM);m.scale.set(.55,.3,.9);add(m,.72+(k*.52)+(row%2)*.26,.14+row*.25,v0+(Math.random()-.5)*.06,0).rotation.y=(Math.random()-.5)*.25}};
    shadow(1.25,1.3,2.0,.9);shadow(1.25,6.2,2.0,.9);block(.4,2.1,.9,1.75);block(.4,2.1,5.8,6.65);
    /* cajas de munición */
    const crateT=rTex(128,128,(x,w,h)=>{x.fillStyle='#6b4a26';x.fillRect(0,0,w,h);x.strokeStyle='#3e2a14';x.lineWidth=6;x.strokeRect(3,3,w-6,h-6);x.beginPath();x.moveTo(0,0);x.lineTo(w,h);x.stroke();noise(x,w,h,.2);
      x.fillStyle='rgba(20,20,10,.75)';x.font='bold 18px monospace';x.textAlign='center';x.fillText('ANATOLLI',w/2,h/2+6)});
    const crM=new THREE.MeshStandardMaterial({map:crateT,roughness:.9});
    [].forEach(([u,y,v,sz])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(sz,sz,sz),crM);add(m,u,y,v,(Math.random()-.5)*.3);if(y<.5)shadow(u,v,sz*1.6,sz*1.6)});
    block(3.95,5.9,.45,1.6);block(4.75,5.9,5.95,7.05);
    /* tuberías y lámpara enjaulada */
    const pipeM=std(0x3a3d36,.5,.6);for(const u of[.9,1.25]){const pp=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,ROOM_LEN,10),pipeM);pp.rotation.x=Math.PI/2;add(pp,u,CH-.25,3.75)}
    const bulbM=basic(0xffd9a0,2.2);const bulb=new THREE.Mesh(new THREE.SphereGeometry(.1,12,10),bulbM);add(bulb,3,3.2,3.75);
    const cage=new THREE.Mesh(new THREE.SphereGeometry(.16,8,6),new THREE.MeshBasicMaterial({color:0x222222,wireframe:true}));add(cage,3,3.2,3.75);
    const cord=new THREE.Mesh(new THREE.CylinderGeometry(.01,.01,.8,4),basic(0x111111));add(cord,3,3.7,3.75);
    const bg=glowSpr(0xffc47a,2.4,.4,3,3.2,3.75);
    dustMotes(70,[1.2,4.8,.6,3.0,1.6,5.9],0xffd8a8,.035,W2y);
    const lp=new THREE.Mesh(new THREE.PlaneGeometry(3.4,3.4),new THREE.MeshBasicMaterial({map:glowTex,color:0xffc47a,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false}));lp.rotation.x=-Math.PI/2;add(lp,3,.008,3.75);
    let swingA=0,swingV=0,lastB=0;const PIV=CH-.08,LEN=PIV-3.2;
    addFX(t=>{const fl=(Math.sin(t*23)>.97||Math.sin(t*7.3)>.995)?.25:1;bulbM.color.setRGB(2.2*fl,1.7*fl,1.1*fl);bg.material.opacity=.4*fl;lp.material.opacity=.22*fl;
      const B=RA.R.bunker;if(B&&B.lastBoom&&B.lastBoom!==lastB){lastB=B.lastBoom;swingV+=.9}
      swingV+=(-swingA*9-swingV*.6)*.016+Math.sin(t*.7)*.0004;swingA+=swingV*.016;
      const ox=Math.sin(swingA)*LEN,oy=PIV-Math.cos(swingA)*LEN;
      for(const m of[bulb,cage,bg]){const [X,Y,Z]=W2y(3+ox,oy,3.75);m.position.set(X,Y,Z)}
      {const [X,Y,Z]=W2y(3+ox*.5,PIV-(PIV-oy)*.5+.1,3.75);cord.position.set(X,Y,Z);cord.rotation.z=-s*swingA}
      lp.position.x=W2(3+ox*1.6,0)[0]});
    regAct('bunker-bulb','empujar la lámpara',[hit(3,3.2,3.75,.7,.8,.7)],()=>{swingV+=(Math.random()<.5?-1:1)*1.5;noiseHit(1900,'bandpass',.18,.22);noiseHit(400,'lowpass',.2,.15)});
    const radio=new THREE.Group();{const body=new THREE.Mesh(new THREE.BoxGeometry(.42,.26,.2),std(0x2f3a26,.7,.2));radio.add(body);
      const dial=new THREE.Mesh(new THREE.PlaneGeometry(.16,.08),basic(0xffb050,1.6));dial.position.set(0,.03,.101);radio.add(dial);
      for(const k of[-.13,.13]){const kn=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.03,10),std(0x111111,.5));kn.rotation.x=Math.PI/2;kn.position.set(k,-.06,.11);radio.add(kn)}
      const ant=new THREE.Mesh(new THREE.CylinderGeometry(.005,.005,.5,4),std(0x888888,.3,.8));ant.position.set(.15,.35,0);ant.rotation.z=-.35;radio.add(ant);
      radio.userData.dial=dial}
    add(radio,5.3,1.05,1.0,-s*Math.PI/2);r.radioG=radio;
    const radioMsgs=['«…Aquí Anatolli. Repito: la operación sigue en marcha…»','«…Cambio. Los víveres se acaban. Cambio y corto…»','«…Si alguien escucha esto, no abráis la puerta del sótano…»'];let rmI=0;
    regAct('bunker-radio','encender la radio',[radio.children[0]],()=>{r.radio=nowT()+4;noiseHit(2500,'bandpass',1.6,.09);
      const m='... --- ...';let tt=300;for(const ch of m){if(ch!==' ')later(tt,()=>beep(760,ch==='.'?.08:.24,.05));tt+=ch==='.'?140:ch==='-'?300:240}
      later(400,()=>toast('📻 '+radioMsgs[rmI++%radioMsgs.length]))});
    addFX(t=>{radio.userData.dial.material.color.setRGB(r.radio>t?2.4:.5,r.radio>t?1.6:.3,r.radio>t?.6:.15)});
  },
  /* montaje: modelos 3D, fotos y mecánicas propias; se ejecuta cuando ya está todo lo general. Puede devolver {update(t,dt)} */
  montaje(){
    /* búnker: cajas militares, munición, bidón, prismáticos y latas */
    RM('bunker','wooden-military-crate',5.3,1.0,{ry:Math.PI/2,h:.46,block:[.7,1.4]});
    RM('bunker','wooden-crate-02',5.3,1.0,{y:.46,ry:Math.PI/2+.1,h:.45});
    RM('bunker','old-military-crate',5.4,6.4,{ry:Math.PI/2,h:.3,block:[.9,1.9]});
    RM('bunker','ammo-box',4.4,.75,{ry:.3,h:.18});
    RM('bunker','ammo-box',4.62,.7,{ry:-.2,h:.18});
    RM('bunker','metal-jerrycan-green',4.5,6.75,{ry:.4,h:.5,block:[.4,.4]});
    RM('bunker','binoculars',5.45,6.2,{y:.3,ry:1.1,h:.06});
    RM('bunker','russian-food-cans-01',5.2,6.7,{y:.3,ry:.5,h:.08});
    for(const v of[1.3,6.2]){[[.62,0,.05],[1.27,0,-.08],[1.92,0,.1],[.95,.17,-.12],[1.6,.17,.06]].forEach(([u,y,j],i)=>RM('bunker','cement-bag',u,v+j*.3,{y,ry:Math.PI/2+j,h:.19,tint:.75}))}
    {const r=Rf('bunker');if(r&&r.radioG)model(MDL('vintage-radio-transceiver'),{parent:r.radioG,x:0,y:-.13,z:0,h:.32,near:13,onload:()=>{const g=r.radioG;g.children.forEach((c,i)=>{if(c.isMesh){if(i===0)c.material=new THREE.MeshBasicMaterial({visible:false});else c.visible=false}})}})}
    RM('bunker','bolt-action-rifle-7-62',5.68,6.4,{y:.3,ry:Math.PI/2,rx:Math.PI/2,h:.07,tint:.85});
    RM('bunker','old-gas-mask',1.1,ROOM_LEN-.12,{y:.95,ry:Math.PI,h:.95,tint:.8});
    /* búnker: puesto de radio (mesa metálica, radio, flexo y silla), bidones y una lámpara de jaula colgando */
    RMx('bunker','metal-office-desk',5.5,2.5,{ry:-Math.PI/2,h:.76,block:[.8,1.5]},0.16);
    RMx('bunker','vintage-radio-transceiver',5.55,2.1,{y:.76,ry:-Math.PI/2,h:.24,tint:.85},0.16);
    RMx('bunker','desk-lamp-arm-01',5.6,3.0,{y:.76,ry:-Math.PI/2-.5,h:.45},0.16);
    RMx('bunker','school-chair-01',4.75,2.55,{ry:Math.PI/2+.25,h:.85,block:[.5,.5],tint:.85},0.16);
    RMx('bunker','barrel-01',1.55,7.1,{ry:.4,h:.9,block:[.6,.6],tint:.8},0.16);
    RMx('bunker','barrel-01',2.25,7.05,{ry:2.1,h:.9,block:[.6,.6],tint:.7},0.16);/* lejos de la chapa escondida (u 3,1) */
    RMx('bunker','caged-hanging-light',3.2,3.75,{y:CH-.55,h:.55},0.16);
  },
  /* sonido ambiente Anatolli: búnker — zumbido eléctrico, ventilación, radio con morse y explosiones lejanas */
  sonido(a){const {c,sr,G,F,loop,lfo,mkIR,noRev,revS,revL,mk,env,noise,tone}=a;
    {const r=mk('bunker',9000,.3);
    const hum=c.createOscillator();hum.type='sawtooth';hum.frequency.value=50;hum.start();hum.connect(F('lowpass',220,1)).connect(G(.05)).connect(r.inp);
    loop(AU.white).connect(F('lowpass',520,.7)).connect(G(.09)).connect(r.inp);
    r.ev={radio:0,boom:6};
    r.tick=(t0,ah)=>{if(t0<r.ev.radio)return void 0;
      if(t0>=r.ev.radio){const t=t0+.05;noise(t,1.2+Math.random(),'bandpass',1900,1.5,.05,r.inp,.08);
        let tt=t+1.6;const n=4+Math.floor(Math.random()*8);for(let i=0;i<n;i++){const d=Math.random()<.4?.24:.08;tone(tt,720,d,.05,r.inp,'sine',.004);tt+=d+.09}
        r.ev.radio=t0+7+Math.random()*7}}
    r.boomTick=t0=>{if(t0>=r.ev.boom){r.lastBoom=t0;noise(t0+.05,2.6,'lowpass',110,.7,.7,r.inp,.04);tone(t0+.05,48,1.4,.35,r.inp,'sine',.01,30);r.ev.boom=t0+16+Math.random()*16}}}},
});
