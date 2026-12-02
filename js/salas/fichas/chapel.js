/* Sala «Eucaristía Fatal (capilla)». Todo lo propio de esta sala está en este archivo.
   Coordenadas dentro de la sala: u = metros desde la pared de la puerta (0…6), v = a lo largo (0…7,5). */
FICHA('chapel',{
  /* lado del pasillo (-1 izquierda, 1 derecha) y puesto (0 = junto a la sala de cine … 3 = junto al vestíbulo) */
  sala:{lado:-1,puesto:2,saga:'Eucaristía Fatal',neon:'#ffb347',glow:'rgba(255,170,70,.55)'},
  /* la tele de tubo con el tráiler */
  tele:{u:5.3,v:1.0},
  /* objeto escondido del pasaporte */
  objeto:{u:5.45,v:6.85,name:'el rosario',what:'Rosario',
    /* su aspecto (g: grupo donde se coloca, M: material); devuelve la pieza que se pulsa */
    dibujar(g,M){let hit;
    const m=M(0x6a3a1a);const tr=new THREE.Mesh(new THREE.TorusGeometry(.1,.012,8,24),m);tr.rotation.x=Math.PI/2;tr.position.y=.012;g.add(tr);
    const c1=new THREE.Mesh(new THREE.BoxGeometry(.02,.006,.09),M(0xd8b048,{metalness:.8})),c2=new THREE.Mesh(new THREE.BoxGeometry(.06,.006,.02),c1.material);c1.position.set(0,.01,.14);c2.position.set(0,.01,.125);g.add(c1,c2);
    hit=new THREE.Mesh(new THREE.BoxGeometry(.26,.06,.32),new THREE.MeshBasicMaterial({visible:false}));hit.position.z=.04;g.add(hit)
    return hit}},
  /* paredes, suelo y techo (pintados en textura: la luz va dibujada) */
  aspecto:{wall:(x,w,h)=>{x.fillStyle='#3b322c';x.fillRect(0,0,w,h);for(let y=0;y<h;y+=28)for(let X=((y/28)%2)*24;X<w+48;X+=48){const v=40+Math.random()*25;x.fillStyle=`rgb(${v+14},${v+6},${v})`;x.fillRect(X+2,y+2,44,24)}
      noise(x,w,h,.1);shadeV(x,w,h,.6,.45)},
    floor:(x,w,h)=>{x.fillStyle='#2a2522';x.fillRect(0,0,w,h);x.save();x.translate(w/2,h/2);x.rotate(Math.PI/4);for(let i=-w;i<w;i+=40)for(let j=-h;j<h;j+=40){x.fillStyle=((i+j)/40)%2?'#3a332e':'#25201c';x.fillRect(i,j,40,40)}x.restore();
      noise(x,w,h,.1);poolOfLight(x,w*.5,h*.92,w*.5,'rgba(255,170,80,.28)')},
    ceil:0x0e0a08,wallTint:.72,floorTint:.62,
    wimg:{src:'room_stone',over:(x,w,h)=>shadeV(x,w,h,.6,.45)},
    fimg:{src:'floor_stone',tile:[2,2],over:(x,w,h)=>poolOfLight(x,w*.5,h*.92,w*.5,'rgba(255,170,80,.28)')}},
  /* interior: muebles y decorado hechos a mano. k trae las herramientas de la sala (add, std, block, shadow…) */
  interior(k){const {r,T,s,cx,cz,big,wallMatR,floorMatR,f,c,wp,ow,e0,e1,lt,sign,W2,W2y,add,std,basic,hit,glowSpr,block,shadow}=k;
    /* altar: presbiterio de piedra, mesa de mármol con frontal de terciopelo, retablo dorado y cruz */
    const wood=roomWood;const marble=std(0xd9d0c0,.45,.05),goldA=std(0xc89a3c,.3,.9),stoneD=std(0x4a443c,.8);
    const step=new THREE.Mesh(new THREE.BoxGeometry(2.7,.07,1.25),stoneD);add(step,3.0,.035,ROOM_LEN-.62);
    const body=new THREE.Mesh(new THREE.BoxGeometry(1.7,.86,.66),marble);add(body,3.0,.5,6.98);
    const mensa=new THREE.Mesh(new THREE.BoxGeometry(1.86,.05,.78),marble);add(mensa,3.0,.955,6.95);
    for(const du of[-.8,.8]){const pil=new THREE.Mesh(new THREE.BoxGeometry(.12,.86,.12),marble);add(pil,3.0+du,.5,6.64);const cap=new THREE.Mesh(new THREE.BoxGeometry(.15,.04,.15),goldA);add(cap,3.0+du,.91,6.64);add(cap.clone(),3.0+du,.09,6.64)}
    /* frontal: terciopelo granate con galón y cruz dorados */
    const antT=rTex(256,160,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5a0c14');g.addColorStop(1,'#33060b');x.fillStyle=g;x.fillRect(0,0,w,h);
      for(let i=0;i<w;i+=8){x.fillStyle='rgba(0,0,0,'+(.06+.06*Math.sin(i*.7))+')';x.fillRect(i,0,4,h)}
      x.strokeStyle='#d6a640';x.lineWidth=7;x.strokeRect(9,9,w-18,h-18);x.lineWidth=2;x.strokeRect(20,20,w-40,h-40);
      x.fillStyle='#e0b04c';x.fillRect(w/2-6,38,12,88);x.fillRect(w/2-28,60,56,12);
      x.strokeStyle='rgba(224,176,76,.55)';x.lineWidth=2;for(let k=0;k<12;k++){const a=k/12*Math.PI*2;x.beginPath();x.moveTo(w/2+Math.cos(a)*34,66+Math.sin(a)*34);x.lineTo(w/2+Math.cos(a)*48,66+Math.sin(a)*48);x.stroke()}
      x.fillStyle='#d6a640';for(let i=24;i<w-20;i+=16){x.beginPath();x.arc(i,h-9,4,0,7);x.fill()}});
    const ant=new THREE.Mesh(new THREE.PlaneGeometry(1.42,.72),new THREE.MeshStandardMaterial({map:antT,roughness:.85}));add(ant,3.0,.5,6.98-.335,Math.PI);
    /* mantel blanco con puntilla que cae por delante */
    const cloth=new THREE.Mesh(new THREE.BoxGeometry(1.9,.02,.8),std(0xf1ece2,.9));add(cloth,3.0,.99,6.95);
    const laceT=rTex(256,32,(x,w,h)=>{x.fillStyle='#f1ece2';x.fillRect(0,0,w,h*.55);for(let i=0;i<w;i+=16){x.beginPath();x.arc(i+8,h*.55,8,0,Math.PI);x.fill();x.clearRect(i+6,h*.55,4,4)}});
    const lace=new THREE.Mesh(new THREE.PlaneGeometry(1.9,.17),new THREE.MeshStandardMaterial({map:laceT,transparent:true,alphaTest:.4,roughness:.9,side:THREE.DoubleSide}));add(lace,3.0,.905,6.95-.402,Math.PI);
    /* retablo: arco de madera oscura con marco dorado, nicho iluminado y cruz */
    const retT=rTex(256,320,(x,w,h)=>{x.clearRect(0,0,w,h);const arch=(p)=>{x.beginPath();x.moveTo(p,h);x.lineTo(p,w/2);x.arc(w/2,w/2,w/2-p,Math.PI,0);x.lineTo(w-p,h);x.closePath()};
      arch(0);x.fillStyle='#2a160c';x.fill();arch(10);x.fillStyle='#c8963a';x.fill();arch(18);x.fillStyle='#3a1f10';x.fill();
      arch(40);const g=x.createRadialGradient(w/2,h*.42,10,w/2,h*.45,w*.6);g.addColorStop(0,'#7a4a1c');g.addColorStop(1,'#24120a');x.fillStyle=g;x.fill();
      x.strokeStyle='#c8963a';x.lineWidth=3;arch(46);x.stroke();
      for(const px of[24,w-24]){x.fillStyle='#c8963a';x.fillRect(px-4,w/2,8,h-w/2)}});
    const ret=new THREE.Mesh(new THREE.PlaneGeometry(2.3,2.9),new THREE.MeshStandardMaterial({map:retT,transparent:true,alphaTest:.5,roughness:.6,metalness:.2}));add(ret,3.0,2.48,ROOM_LEN-.07,Math.PI);
    const crossM=std(0xd0a045,.35,.6);crossM.emissive.setHex(0x8a6420);const cv=new THREE.Mesh(new THREE.BoxGeometry(.1,1.2,.07),crossM);add(cv,3.0,2.55,ROOM_LEN-.14);const ch=new THREE.Mesh(new THREE.BoxGeometry(.6,.1,.07),crossM);add(ch,3.0,2.8,ROOM_LEN-.14);
    const crG=new THREE.Mesh(new THREE.PlaneGeometry(2.0,2.4),new THREE.MeshBasicMaterial({map:glowTex,color:0xffb060,transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false}));add(crG,3.0,2.55,ROOM_LEN-.17,Math.PI);
    shadow(3.0,6.95,2.3,1.2);block(1.9,4.1,6.3,7.5);
    const flames=[],cores=[];const candleM=std(0xf3ead6,.9);
    const candle=(u,y,v,hh)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,hh,8),candleM);add(m,u,y+hh/2,v);const fl=glowSpr(0xffb04a,.22,.9,u,y+hh+.05,v);const core=new THREE.Mesh(new THREE.SphereGeometry(.018,6,6),basic(0xffe0a0,2.5));add(core,u,y+hh+.03,v);flames.push(fl);cores.push(core);return[m,fl,core]};
    /* velas del altar en candeleros de latón, de menor a mayor hacia los extremos */
    [[2.2,.3],[2.4,.22],[3.6,.22],[3.8,.3]].forEach(([u,hh])=>{const b=new THREE.Mesh(new THREE.CylinderGeometry(.035,.06,.1,10),goldA);add(b,u,1.05,7.18);candle(u,1.1,7.18,hh)});
    for(const u of[1.6,4.4]){const st=new THREE.Mesh(new THREE.CylinderGeometry(.04,.08,1.3,10),std(0xb08a4a,.35,.85));add(st,u,.65,6.95);candle(u,1.3,6.95,.25)}
    for(let i=0;i<9;i++)candle(.7+Math.random()*1.0,0,5.6+Math.random()*1.4,.08+Math.random()*.2);
    for(let i=0;i<7;i++)candle(5.0+Math.random()*.7,0,5.8+Math.random()*1.2,.08+Math.random()*.2);
    addFX(t=>{flames.forEach((f,i)=>{const k=.75+.25*Math.sin(t*9+i*2.1)*Math.sin(t*5.3+i);f.material.opacity=.85*k*(r.out?0:1);f.scale.setScalar(.2+.05*k)})});
    /* bancos */
    const pew=(v)=>{const g=new THREE.Group();const seat=new THREE.Mesh(new THREE.BoxGeometry(3.2,.07,.45),wood);seat.position.y=.45;g.add(seat);
      const back=new THREE.Mesh(new THREE.BoxGeometry(3.2,.6,.06),wood);back.position.set(0,.8,-.22);g.add(back);
      for(const a of[-1.55,1.55]){const sd=new THREE.Mesh(new THREE.BoxGeometry(.08,.9,.5),wood);sd.position.set(a,.45,0);g.add(sd)}
      shadow(3.0,v-.05,3.0,.9);block(1.6,4.4,v-.35,v+.3)};
    pew(3.1);pew(4.6);
    /* vidriera en la pared opuesta al altar */
    const vt=rTex(256,384,(x,w,h)=>{x.fillStyle='#000';x.fillRect(0,0,w,h);x.save();x.beginPath();x.moveTo(20,h);x.lineTo(20,120);x.quadraticCurveTo(w/2,-40,w-20,120);x.lineTo(w-20,h);x.closePath();x.clip();
      const cols=['#c0202a','#1e4fbf','#e0a21e','#2a8a3a','#7a2ab0'];for(let i=0;i<60;i++){x.fillStyle=cols[i%5];x.beginPath();const X=Math.random()*w,Y=Math.random()*h;x.moveTo(X,Y);x.lineTo(X+30+Math.random()*30,Y+Math.random()*40);x.lineTo(X+Math.random()*30,Y+40+Math.random()*30);x.fill()}
      x.restore();x.strokeStyle='#111';x.lineWidth=6;x.beginPath();x.moveTo(20,h);x.lineTo(20,120);x.quadraticCurveTo(w/2,-40,w-20,120);x.lineTo(w-20,h);x.stroke();x.beginPath();x.moveTo(w/2,30);x.lineTo(w/2,h);x.moveTo(20,200);x.lineTo(w-20,200);x.stroke()});
    const vw=new THREE.Mesh(new THREE.PlaneGeometry(1.4,2.1),new THREE.MeshBasicMaterial({map:vt,transparent:true,toneMapped:false}));vw.material.color.setScalar(1.25);add(vw,3.0,2.45,.06,0);
    const vg=new THREE.Mesh(new THREE.PlaneGeometry(3,3.4),new THREE.MeshBasicMaterial({map:glowTex,color:0x8a6aff,transparent:true,opacity:.18,blending:THREE.AdditiveBlending,depthWrite:false}));add(vg,3.0,2.4,.08,0);
    regAct('chapel-candles','apagar las velas',[hit(3.0,1.15,6.9,1.9,.5,.9),hit(1.2,.15,6.3,1.4,.4,1.6),hit(5.35,.15,6.4,1.0,.4,1.4)],()=>{r.out=!r.out;cores.forEach(c=>c.visible=!r.out);
      ACTION_LABEL['chapel-candles']=r.out?'encender las velas':'apagar las velas';crG.material.opacity=r.out?.08:.3;
      if(r.out){noiseHit(700,'lowpass',.45,.22,200);toast('🕯️ Las velas se apagan… se oye algo en los bancos.')}else{noiseHit(3000,'highpass',.12,.12);toast('🕯️ Las velas vuelven a arder.')}});
    regAct('chapel-window','contemplar la vidriera',[vw],()=>{r.glory=nowT()+6;[[262,330,392],[294,370,440],[262,330,392]].forEach((ch,i)=>later(i*900,()=>ch.forEach(f=>beep(f,.85,.035))))});
    addFX(t=>{const g=r.glory>t?Math.min(1,(r.glory-t)/1.5):0;vg.material.opacity=.18+.3*g;vw.material.color.setScalar(1.25+.6*g)});
    {/* volumen de luz entre la ventana y el suelo */
      const A=[[2.35,1.45,.08],[3.65,1.45,.08],[3.65,3.45,.08],[2.35,3.45,.08]],B=[[2.1,0,2.6],[3.9,0,2.6],[3.9,0,4.9],[2.1,0,4.9]];
      const pos=[],col=[];const P3=([u,y,v])=>W2y(u,y,v);
      for(let i=0;i<4;i++){const a0=P3(A[i]),a1=P3(A[(i+1)%4]),b0=P3(B[i]),b1=P3(B[(i+1)%4]);
        pos.push(...a0,...a1,...b1,...a0,...b1,...b0);col.push(1,1,1, 1,1,1, 0,0,0, 1,1,1, 0,0,0, 0,0,0)}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
      const rayM=new THREE.MeshBasicMaterial({vertexColors:true,color:0xb9a2ff,transparent:true,opacity:.045,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
      scene.add(new THREE.Mesh(g,rayM));
      const fp=new THREE.Mesh(new THREE.PlaneGeometry(1.8,2.3),new THREE.MeshBasicMaterial({map:vt,transparent:true,opacity:.32,blending:THREE.AdditiveBlending,depthWrite:false}));
      fp.rotation.x=-Math.PI/2;fp.rotation.z=s>0?0:Math.PI;add(fp,3.0,.009,3.75);
      dustMotes(60,[2.2,3.8,.4,2.8,1.0,4.2],0xd8ccff,.03,W2y);
      addFX(t=>{rayM.opacity=.045+.015*Math.sin(t*.35);fp.material.opacity=.28+.06*Math.sin(t*.35)})}
  },
  /* montaje: modelos 3D, fotos y mecánicas propias; se ejecuta cuando ya está todo lo general. Puede devolver {update(t,dt)} */
  montaje(){
    /* capilla: cálices y jarrón sobre el altar, candelabro colgante */
    const ALT_PROPS=[RM('chapel','brass-goblets',2.55,6.95,{y:.99,ry:Math.PI,h:.2}),RM('chapel','brass-vase-03',3.45,6.9,{y:.99,h:.22})];
    RM('chapel','lantern-chandelier-01',3.0,3.75,{y:CH-1.0,h:1.0});
    /* muebles reales (Poly Haven, CC0) en lugar de las piezas básicas */
    for(const v of[3.1,4.6])for(const u of[2.35,3.65])RM('chapel','painted-wooden-bench',u,v,{ry:0,h:.89,tint:.8});
    ALT_PROPS.push(RM('chapel','brass-candleholders',3.0,7.12,{y:.99,ry:Math.PI,h:.3}));
    /* capilla: la sede gótica junto al altar */
    RMx('chapel','woodenchair-01',1.25,6.95,{ry:Math.PI-.3,h:1.25,block:[.55,.55],tint:.8},0.22);
  },
  /* sonido ambiente Eucaristía Fatal: capilla — coro lejano y campana */
  sonido(a){const {c,sr,G,F,loop,lfo,mkIR,noRev,revS,revL,mk,env,noise,tone}=a;
    {const r=mk('chapel',7000,.9,revL);const CH=[[50,57,62,65],[48,55,60,64],[46,53,58,62],[45,52,57,60]];r.ci=0;r.ev={chord:0,bell:8};
    const formant=dest=>{const a=F('bandpass',780,7),b=F('bandpass',1150,9),o=G(1);o.connect(a).connect(dest);o.connect(b).connect(dest);return o};
    r.tick=(t0,ah)=>{
      if(t0>=r.ev.chord){const t=t0+.05,dur=8.5,f=formant(r.inp);
        CH[r.ci].forEach(m=>{for(const det of[-9,6]){const o=c.createOscillator();o.type='sawtooth';o.frequency.value=mtof(m);o.detune.value=det;
          const vib=c.createOscillator();vib.frequency.value=4.6+Math.random();const vg=G(6);vib.connect(vg).connect(o.detune);vib.start(t);vib.stop(t+dur+4);
          const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+2.6);g.gain.setValueAtTime(.05,t+dur);g.gain.linearRampToValueAtTime(0,t+dur+3.5);
          o.connect(g).connect(f);o.start(t);o.stop(t+dur+3.8)}});
        r.ci=(r.ci+1)%CH.length;r.ev.chord=t0+dur}
      if(t0>=r.ev.bell){const t=t0+.05,f0=98;[[1,.5],[2.0,.25],[2.76,.18],[5.4,.08]].forEach(([k,a])=>tone(t,f0*k,6/k+1.5,a*.35,r.inp,'sine',.004));r.ev.bell=t0+22+Math.random()*14}}}},
});
