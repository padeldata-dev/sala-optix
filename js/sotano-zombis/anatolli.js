/* Zombi especial: Anatolli, con su gorro ruso de pelo, la peluca larga, el bigote fino y la camiseta roja de «Anatolli 3».
   Sale como mucho uno por ronda a partir de la ronda 2; aguanta más y da más puntos. */
ZTYPES.anatolli={s:1.02,hp:2.6,dmg:50,pts:5,speed:1.0,tint:[1,1,1]};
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
  const wigM=new THREE.MeshLambertMaterial({color:0x2a1a10,emissive:0x2a1a10,emissiveIntensity:.1}),wig=new THREE.Group();head.add(wig);
  const seg=new THREE.BoxGeometry(.06,.2,.035);
  /* volumen de la melena por detrás */
  const back=new THREE.Mesh(new THREE.BoxGeometry(.24,.42,.07),wigM);back.position.set(0,-.17,-.1);back.rotation.x=.12;wig.add(back);
  for(let i=0;i<14;i++){const a=Math.PI*.36+i/13*Math.PI*1.28,r=.118,x=Math.sin(a)*r,zz=Math.cos(a)*r;if(zz>.06)continue;
    const g=new THREE.Group();g.position.set(x,.02,zz);g.rotation.y=a;wig.add(g);
    let y=0;for(let k=0;k<3;k++){const m=new THREE.Mesh(seg,wigM);m.position.set(Math.sin(k*1.7+i)*.014,y-.1,-.008*k);m.rotation.set(-.08*k,0,Math.sin(k*1.3+i*.7)*.14);g.add(m);y-=.16}}
  wig.children.forEach(g=>{if(g.isGroup)zMergeKids(g,wigM)});
  /* bigote fino de puntas retorcidas */
  const mu=new THREE.MeshBasicMaterial({color:0x0c0806});
  for(const sx of[-1,1]){const t=new THREE.Mesh(new THREE.TorusGeometry(.036,.009,5,12,Math.PI*.9),mu);t.position.set(sx*.03,-.04,.127);t.rotation.set(0,0,sx>0?Math.PI*.05:Math.PI*.95);head.add(t)}
  /* camiseta roja */
  const shirt=z.mats[1];shirt.color.setHex(0xa8161a);shirt.emissive.setHex(0xa8161a);shirt.userData.c0=shirt.color.clone();
  z.nombre='Anatolli'}
