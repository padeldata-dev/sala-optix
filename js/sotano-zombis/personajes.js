/* Zombis especiales: personajes de los vídeos de Optix. Cada uno tiene su disfraz hecho con piezas,
   su habilidad y sus avisos. Sale como mucho un personaje por ronda.
   Para añadir otro: una entrada más en PERSONAJES (desde qué ronda sale, aguante, puntos…) y su función de disfraz. */
const PERSONAJES={
  anatolli:{nombre:'Anatolli',desde:2,s:1.02,hp:2.6,dmg:50,pts:5,speed:1.0,disfraz:z=>zAnatolli(z),
    sale:'☠️ ¡Anatolli ha vuelto del más allá!',cae:'🪦 Anatolli ha caído… otra vez. La tercera parte sigue sin estrenarse',acorde:[98,116.5,146.8]},
  /* Manolita: vestido de flamenca de lunares, pañuelo con flor y melena gris; de vez en cuando se arranca a dar una vuelta */
  manolita:{nombre:'Manolita',desde:2,s:.98,hp:2.2,dmg:45,pts:5,speed:1.1,disfraz:z=>zManolita(z),
    sale:'💃 ¡Manolita viene de la feria… y no viene sola!',cae:'🌹 Manolita se despide con un ¡olé!',acorde:[146.8,185,220],
    update(z,dt){z.vuelta=(z.vuelta||4+Math.random()*3)-dt;if(z.vuelta<0&&z.vuelta>-.8){z.body.rotation.y=(1+z.vuelta/.8)*Math.PI*2;if(!z.ole){z.ole=1;if(AU.on)for(let i=0;i<4;i++)later(i*110,()=>noiseHit(2600,'bandpass',.04,.35,1200))}}
      else if(z.vuelta<=-.8){z.body.rotation.y=0;z.vuelta=5+Math.random()*4;z.ole=0}}},
  /* la pitonisa: ve venir los disparos y a veces los esquiva */
  pitonisa:{nombre:'La pitonisa',desde:3,s:1,hp:2,dmg:45,pts:6,speed:.95,esquiva:.3,disfraz:z=>zPitonisa(z),
    sale:'🔮 La pitonisa ya sabía que ibas a estar aquí',cae:'🔮 Esto no lo vio venir',acorde:[110,130.8,155.6],
    update(z,dt){if(z.bola)z.bola.material.color.setHSL(.78+Math.sin(performance.now()/400)*.05,.9,.55)}},
  /* el cura: bendice a los zombis que tiene cerca y les devuelve vida */
  cura:{nombre:'El cura',desde:4,s:1.04,hp:3,dmg:40,pts:6,speed:.75,disfraz:z=>zCura(z),
    sale:'✝️ El cura ha venido a bendecir a los suyos: ¡a por él primero!',cae:'✝️ Descanse en paz… esta vez de verdad',acorde:[130.8,164.8,196],
    update(z,dt){z.bend=(z.bend||3)-dt;if(z.halo)z.halo.material.opacity=Math.max(0,z.halo.material.opacity-dt*.8);if(z.bend>0)return;z.bend=4;let n=0;
      for(const o of ZM.zs)if(o!==z&&o.state!=='dead'&&!o.boss&&Math.hypot(o.x-z.x,o.z-z.z)<3.5&&o.hp<o.hp0){o.hp=Math.min(o.hp0,o.hp+30+ZM.round*4);n++}
      if(n&&z.halo){z.halo.material.opacity=.7;if(AU.on)zmChord([392,523.3],.6,.03)}}},
  /* el policía: gafas de sol y paso rápido; no para hasta detenerte */
  policia:{nombre:'El policía',desde:3,s:1.03,hp:2.2,dmg:55,pts:5,speed:1.35,disfraz:z=>zPolicia(z),
    sale:'🚓 ¡Alto, policía! Viene a por ti',cae:'🚓 Caso cerrado',acorde:[87.3,110,130.8]}};
for(const k in PERSONAJES){const P=PERSONAJES[k];ZTYPES[k]={s:P.s,hp:P.hp,dmg:P.dmg,pts:P.pts,speed:P.speed,tint:[1,1,1]}}
/* qué personaje sale esta ronda (o ninguno): desde la ronda 2, un 35 %, sin repetir el de la ronda anterior */
function zmPersonaje(r){if(r<2||ZM.persRound===r||Math.random()>.35)return null;const L=Object.keys(PERSONAJES).filter(k=>PERSONAJES[k].desde<=r&&k!==ZM.persLast);
  if(!L.length)return null;const k=L[Math.random()*L.length|0];ZM.persRound=r;ZM.persLast=k;return k}
function zPersonajeSale(z){const P=PERSONAJES[z.type];if(!P)return;P.disfraz(z);later(400,()=>{toast(P.sale);if(AU.on)zmChord(P.acorde,1.6,.08)})}
/* piezas comunes */
const PJ_TEX={};
function pjTex(id,f){return PJ_TEX[id]||(PJ_TEX[id]=bsTex(128,f))}
function pjQuitaPelo(head){head.children.filter(c=>c.material===zHairM).forEach(c=>head.remove(c))}
/* peluca larga: volumen por detrás y mechones ondulados hasta los hombros (n = tramos de largo) */
function zPeluca(head,color,n,rizo){const wigM=new THREE.MeshLambertMaterial({color,emissive:color,emissiveIntensity:.12}),wig=new THREE.Group();head.add(wig);
  const seg=new THREE.BoxGeometry(rizo?.07:.06,.2,rizo?.05:.035);
  const back=new THREE.Mesh(new THREE.BoxGeometry(.24,.14+n*.1,.07),wigM);back.position.set(0,-.03-n*.05,-.1);back.rotation.x=.12;wig.add(back);
  const top=new THREE.Mesh(new THREE.SphereGeometry(.128,14,8,0,Math.PI*2,0,Math.PI/2),wigM);top.position.set(0,.02,-.02);top.scale.set(1.04,.85,1.08);top.rotation.x=-.75;/* inclinado hacia atrás: no tapa la cara */wig.add(top);
  for(let i=0;i<14;i++){const a=Math.PI*.36+i/13*Math.PI*1.28,r=.118,x=Math.sin(a)*r,zz=Math.cos(a)*r;if(zz>.06)continue;
    const g=new THREE.Group();g.position.set(x,.02,zz);g.rotation.y=a;wig.add(g);
    let y=0;for(let k=0;k<n;k++){const m=new THREE.Mesh(seg,wigM);m.position.set(Math.sin(k*1.7+i)*(rizo?.03:.014),y-.1,-.008*k);m.rotation.set(-.08*k,0,Math.sin(k*1.3+i*.7)*(rizo?.4:.14));g.add(m);y-=.16}}
  wig.children.forEach(g=>{if(g.isGroup)zMergeKids(g,wigM)});zMergeKids(wig,wigM);return wigM}
function pjRopa(z,i,hex,map){const m=z.mats[i];m.color.setHex(hex);m.emissive.setHex(map?0x101010:hex);if(map){m.map=map;m.needsUpdate=true}m.userData.c0=m.color.clone();return m}
function pjAros(head,color,r){const m=new THREE.MeshStandardMaterial({color,metalness:.8,roughness:.3,emissive:color,emissiveIntensity:.2});
  for(const sx of[-1,1]){const t=new THREE.Mesh(new THREE.TorusGeometry(r||.035,.006,6,16),m);t.position.set(sx*.125,-.07,0);t.rotation.y=Math.PI/2;head.add(t)}}
/* falda o sotana: un cono abierto colgado de la cadera */
function pjFalda(z,mat,arriba,abajo,largo){const g=new THREE.CylinderGeometry(arriba,abajo,largo,18,1,true);g.translate(0,-largo/2,0);const m=new THREE.Mesh(g,mat);m.position.y=.06;z.L.hips.add(m);return m}

function zManolita(z){const L=z.L,head=L.head;pjQuitaPelo(head);
  const lunares=pjTex('lunares',(c,w)=>{c.fillStyle='#f4f0ea';c.fillRect(0,0,w,w);c.fillStyle='#c2121f';for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.beginPath();c.arc((x+.5+(y%2)*.5)*w/4,(y+.5)*w/4,9,0,7);c.fill()}});
  lunares.wrapS=lunares.wrapT=THREE.RepeatWrapping;lunares.repeat.set(2,2);
  const vest=pjRopa(z,1,0xffffff,lunares);
  /* falda de flamenca con dos volantes */
  const fM=new THREE.MeshLambertMaterial({map:lunares,side:THREE.DoubleSide,emissive:0x2a2020});
  pjFalda(z,fM,.2,.34,.5);const v1=pjFalda(z,fM,.34,.46,.18);v1.position.y=-.42;const v2=pjFalda(z,fM,.44,.56,.16);v2.position.y=-.58;
  pjRopa(z,2,0x1a1416);/* medias oscuras */
  zPeluca(head,0xb8b2aa,3);
  /* pañuelo gris anudado y flor roja encima */
  const pa=new THREE.Mesh(new THREE.SphereGeometry(.135,14,8,0,Math.PI*2,0,Math.PI*.55),new THREE.MeshLambertMaterial({color:0x8d8f94,emissive:0x2a2a2e}));pa.position.set(0,.03,-.02);pa.scale.set(1.06,.9,1.1);pa.rotation.x=-.6;head.add(pa);
  const flor=new THREE.Group();flor.position.set(.06,.13,.02);head.add(flor);const fm=new THREE.MeshLambertMaterial({color:0xd0102a,emissive:0x500008});
  for(let i=0;i<6;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(.032,8,6),fm);const a=i/6*Math.PI*2;p.position.set(Math.cos(a)*.035,Math.sin(a)*.035*.6,Math.sin(a)*.03);flor.add(p)}zMergeKids(flor,fm);
  pjAros(head,0xd0102a,.04);z.nombre='Manolita'}

function zPitonisa(z){const L=z.L,head=L.head;pjQuitaPelo(head);
  const chal=pjTex('chal',(c,w)=>{c.fillStyle='#7a3a1c';c.fillRect(0,0,w,w);const cols=['#e08a2a','#f0c860','#a02a2a','#2a6a7a','#3a1a10'];
    for(let i=0;i<150;i++){c.fillStyle=cols[i%4];c.beginPath();const x=Math.random()*w,y=Math.random()*w;c.ellipse(x,y,6+Math.random()*6,3+Math.random()*3,Math.random()*3,0,7);c.fill()}});
  pjRopa(z,1,0xffffff,chal);pjRopa(z,2,0x231512);
  zPeluca(head,0x120c0a,3,true);
  /* turbante: banda enrollada alrededor de la frente */
  const tm=new THREE.MeshLambertMaterial({map:chal,emissive:0x1a0c06});const tb=new THREE.Group();tb.position.set(0,.07,0);head.add(tb);
  for(let i=0;i<3;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(.128-i*.01,.026,8,20),tm);t.rotation.x=Math.PI/2+(i-1)*.18;t.position.y=i*.035;tb.add(t)}zMergeKids(tb,tm);
  pjAros(head,0xe0b040,.045);
  /* bola de cristal en la mano */
  const bola=new THREE.Mesh(new THREE.SphereGeometry(.075,16,12),new THREE.MeshBasicMaterial({color:0xb070ff,transparent:true,opacity:.75,toneMapped:false}));bola.position.set(0,-.4,.04);L.aR.el.add(bola);z.bola=bola;
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xa060ff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.5}));gl.scale.setScalar(.45);bola.add(gl);
  z.nombre='La pitonisa'}

function zCura(z){const L=z.L,head=L.head;pjQuitaPelo(head);
  pjRopa(z,1,0x111114);pjRopa(z,2,0x111114);
  /* sotana hasta los tobillos y alzacuellos blanco */
  pjFalda(z,new THREE.MeshLambertMaterial({color:0x111114,side:THREE.DoubleSide,emissive:0x050506}),.2,.3,.95);
  const col=new THREE.Mesh(new THREE.BoxGeometry(.05,.035,.012),new THREE.MeshBasicMaterial({color:0xf4f4f0}));col.position.set(0,.64,.135);L.spine.add(col);
  const cr=new THREE.MeshStandardMaterial({color:0xd4af37,metalness:.9,roughness:.25,emissive:0x5a4000}),cruz=new THREE.Group();cruz.position.set(0,.4,.155);L.spine.add(cruz);
  const a=new THREE.Mesh(new THREE.BoxGeometry(.025,.12,.01),cr),b=new THREE.Mesh(new THREE.BoxGeometry(.08,.022,.01),cr);b.position.y=.025;cruz.add(a,b);zMergeKids(cruz,cr);
  /* calva con corona de pelo gris por los lados */
  const pm=new THREE.MeshLambertMaterial({color:0x6a6a6a});const ring=new THREE.Mesh(new THREE.TorusGeometry(.115,.03,6,16,Math.PI*1.3),pm);ring.rotation.set(Math.PI/2,0,Math.PI*.35+Math.PI);ring.position.set(0,-.01,-.01);head.add(ring);
  /* halo dorado que se enciende cuando bendice */
  const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffd870,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0}));halo.scale.set(3,3,1);halo.position.y=1.1;z.root.add(halo);z.halo=halo;
  z.nombre='El cura'}

function zPolicia(z){const L=z.L,head=L.head;
  const cam=pjTex('poli',(c,w)=>{c.fillStyle='#141418';c.fillRect(0,0,w,w);c.fillStyle='#d8b040';c.beginPath();c.arc(w*.72,w*.32,9,0,7);c.fill();c.fillStyle='#e8e8e8';c.font='bold 13px sans-serif';c.fillText('POLICÍA',w*.08,w*.82)});
  pjRopa(z,1,0xffffff,cam);pjRopa(z,2,0x2a3a5a);
  /* gafas de sol */
  const gm=new THREE.MeshStandardMaterial({color:0x050505,metalness:.9,roughness:.1}),gaf=new THREE.Group();gaf.position.set(0,.035,.118);head.add(gaf);
  for(const sx of[-1,1]){const l=new THREE.Mesh(new THREE.BoxGeometry(.075,.04,.012),gm);l.position.x=sx*.045;gaf.add(l)}
  const br=new THREE.Mesh(new THREE.BoxGeometry(.03,.008,.01),gm);gaf.add(br);zMergeKids(gaf,gm);
  /* barba corta */
  const bm=new THREE.MeshLambertMaterial({color:0x1a120c});const ba=new THREE.Mesh(new THREE.SphereGeometry(.12,14,8,0,Math.PI*2,Math.PI*.55,Math.PI*.45),bm);ba.position.set(0,-.025,.01);ba.scale.set(1,.9,1.05);head.add(ba);
  /* pistolera al costado */
  const pis=new THREE.Mesh(new THREE.BoxGeometry(.05,.14,.1),new THREE.MeshLambertMaterial({color:0x111111}));pis.position.set(.21,-.05,0);L.hips.add(pis);
  z.nombre='El policía'}

const ANA={furT:bsTex(64,(c,w)=>{c.fillStyle='#fff';c.fillRect(0,0,w,w);for(let i=0;i<260;i++){c.fillStyle=`rgba(${Math.random()<.7?'0,0,0':'255,255,255'},${Math.random()*.2})`;c.fillRect(Math.random()*w,Math.random()*w,1,2+Math.random()*5)}})};
function zAnatolli(z){const L=z.L,head=L.head;
  /* fuera el pelo corto de siempre */
  head.children.filter(c=>c.material===zHairM).forEach(c=>head.remove(c));
  /* gorro ruso: copa, ala delantera doblada hacia arriba y orejeras */
  const fur=new THREE.MeshLambertMaterial({color:0x3e4e56,map:ANA.furT,emissive:0x1c2a30,emissiveIntensity:.25}),hat=new THREE.Group();hat.position.set(0,.085,-.005);head.add(hat);
  const P=(geo,x,y,zz,rx,rz)=>{const m=new THREE.Mesh(geo,fur);m.position.set(x,y,zz);m.rotation.set(rx||0,0,rz||0);hat.add(m);return m};
  P(new THREE.CylinderGeometry(.135,.15,.12,16),0,.04,0);P(new THREE.SphereGeometry(.135,16,8,0,Math.PI*2,0,Math.PI/2),0,.1,0).scale.y=.45;
  P(new THREE.BoxGeometry(.3,.09,.05),0,.035,.135,-.35);
  for(const sx of[-1,1])P(new THREE.BoxGeometry(.05,.17,.13),sx*.15,-.06,-.005,0,sx*.08);
  zMergeKids(hat,fur);
  /* peluca: mechones largos y ondulados que caen por detrás y por los lados hasta los hombros */
  zPeluca(head,0x2a1a10,3);
  /* bigote fino de puntas retorcidas */
  const mu=new THREE.MeshBasicMaterial({color:0x0c0806});
  for(const sx of[-1,1]){const t=new THREE.Mesh(new THREE.TorusGeometry(.036,.009,5,12,Math.PI*.9),mu);t.position.set(sx*.03,-.04,.127);t.rotation.set(0,0,sx>0?Math.PI*.05:Math.PI*.95);head.add(t)}
  /* camiseta roja */
  const shirt=z.mats[1];shirt.color.setHex(0xa8161a);shirt.emissive.setHex(0xa8161a);shirt.userData.c0=shirt.color.clone();
  z.nombre='Anatolli'}
