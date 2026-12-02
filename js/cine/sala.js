/* La sala de cine: suelo, gradas, luces del pasillo, butacas y paredes laterales. */
/* Sala */
const plane=(w,h,mat)=>new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);
const floor=plane(W,BACK-FRONT,carpetMat);floor.rotation.x=-Math.PI/2;floor.position.set(0,0,(BACK+FRONT)/2);scene.add(floor);
const ceil=plane(W,BACK-FRONT,blackMat);ceil.rotation.x=Math.PI/2;ceil.position.set(0,H,(BACK+FRONT)/2);scene.add(ceil);
const wl=plane(BACK-FRONT,H,wallMat);wl.rotation.y=Math.PI/2;wl.position.set(-W/2,H/2,(BACK+FRONT)/2);scene.add(wl);
const wr=wl.clone();wr.rotation.y=-Math.PI/2;wr.position.x=W/2;scene.add(wr);
const FY=(ROWS-1)*RISE,CW=4.6,CL=32,CH=4.2,DWH=1.35,DH=3.1,CZ=BACK+CL;
[[-(DWH+(W/2-DWH)/2),H/2,W/2-DWH,H],[DWH+(W/2-DWH)/2,H/2,W/2-DWH,H],[0,(FY+DH+H)/2,2*DWH,H-FY-DH],[0,FY/2,2*DWH,FY]].forEach(([x,y,w,h])=>{const m=plane(w,h,wallMat);m.rotation.y=Math.PI;m.position.set(x,y,BACK);scene.add(m)});
const wf=plane(W,H,blackMat);wf.position.set(0,H/2,FRONT);scene.add(wf);

for(let r=1;r<ROWS;r++){
  const z0=rowZ(r)-RD/2,d=BACK-z0;
  const m=new THREE.Mesh(new THREE.BoxGeometry(W,RISE,d),carpetMat);
  m.position.set(0,(r-.5)*RISE,z0+d/2);scene.add(m);
}

/* Luces de pasillo (rojo Optix) */
const neonMat=new THREE.MeshBasicMaterial({color:0xff2b3d,toneMapped:false});neonMat.color.setRGB(2.6,.14,.22);
for(let r=1;r<ROWS;r++){
  const s=new THREE.Mesh(new THREE.BoxGeometry(1.1,.025,.02),neonMat);
  s.position.set(0,r*RISE-.05,rowZ(r)-RD/2-.012);scene.add(s);
}
for(const sx of[-1,1])for(let z=FRONT+1.5;z<BACK;z+=1.6){
  const d=new THREE.Mesh(new THREE.BoxGeometry(.05,.02,.05),neonMat);
  const r=Math.max(0,Math.min(ROWS-1,Math.ceil((z-rowZ(0)+RD/2)/RD)-1));
  d.position.set(sx*(W/2-.4),(z>rowZ(0)-RD/2?r*RISE:0)+.012,z);scene.add(d);
}

/* Butacas */
const N=ROWS*PER*2,NA=ROWS*(PER+1)*2;
const RBox=(w,h,dd,r)=>THREE.RoundedBoxGeometry?new THREE.RoundedBoxGeometry(w,h,dd,3,r):new THREE.BoxGeometry(w,h,dd);
const iCush=new THREE.InstancedMesh(RBox(.54,.15,.5,.06),velvetMat,N);
const iBack=new THREE.InstancedMesh(RBox(.54,.74,.14,.06),velvetMat,N);
const headG=new THREE.CylinderGeometry(.065,.065,.54,12);headG.rotateZ(Math.PI/2);
const iHead=new THREE.InstancedMesh(headG,velvetMat,N);
const iStand=new THREE.InstancedMesh(new THREE.BoxGeometry(.28,.38,.28),darkMat,N);
const iArm=new THREE.InstancedMesh(RBox(.08,.07,.52,.03),darkMat,NA);
const iArmS=new THREE.InstancedMesh(new THREE.BoxGeometry(.05,.6,.08),darkMat,NA);
const d=new THREE.Object3D();let k=0,ka=0;
const setI=(im,i,x,y,z,rx)=>{d.position.set(x,y,z);d.rotation.set(rx||0,0,0);d.updateMatrix();im.setMatrixAt(i,d.matrix)};
for(let r=0;r<ROWS;r++){const b=r*RISE,z=rowZ(r);
  for(const s of[-1,1]){
    for(let i=0;i<PER;i++){const x=s*(1.06+i*.62);
      setI(iCush,k,x,b+.46,z-.02);setI(iBack,k,x,b+.86,z+.27,.13);setI(iHead,k,x,b+1.22,z+.32);setI(iStand,k,x,b+.19,z);k++}
    for(let j=0;j<=PER;j++){const x=s*(.75+j*.62);setI(iArm,ka,x,b+.64,z+.02);setI(iArmS,ka,x,b+.32,z+.06);ka++}
  }}
[iCush,iBack,iHead,iStand,iArm,iArmS].forEach(m=>{m.instanceMatrix.needsUpdate=true;scene.add(m)});
/* butaca de cine de Fran: se instancia (una llamada de dibujo por material para las 144 butacas); si no carga quedan las de cajas */
glbParts('media/models/butaca-cine-optix.glb',false,parts=>{const keep=parts.filter(p=>!/^(tachuela|contera|tapa_eje|placa_)/.test(p.name));if(!keep.length)return;
  const ims=mergeByMat(keep,(p,g)=>{g.rotateY(Math.PI);g.scale(.8,.9,.9)}).map(({g,mat})=>{
    /* el terciopelo del modelo salía muy oscuro: se usa el mismo terciopelo rojo de las butacas de siempre */
    let m=mat.clone();if(/terciopelo/i.test(mat.name||'')){m=velvetMat.clone();if(!g.attributes.uv){m.map=null;m.normalMap=null;m.color.setHex(0x7a1019)}}
    else if(/madera/i.test(mat.name||'')){m.color.setHex(0x6a1f16);m.roughness=.42;m.metalness=.05}
    const im=new THREE.InstancedMesh(g,m,N);
    g.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,1.5,(rowZ(0)+rowZ(ROWS-1))/2),10);return im});
  let k=0;for(let r=0;r<ROWS;r++){const b=r*RISE,z=rowZ(r);for(const s of[-1,1])for(let i=0;i<PER;i++){const x=s*(1.06+i*.62);d.position.set(x,b,z+.03);d.rotation.set(0,0,0);d.scale.setScalar(1);d.updateMatrix();ims.forEach(im=>im.setMatrixAt(k,d.matrix));k++}}
  ims.forEach(im=>{im.instanceMatrix.needsUpdate=true;scene.add(im)});[iCush,iBack,iHead,iStand,iArm,iArmS].forEach(m=>m.visible=false)});

/* Paredes laterales: paneles, apliques y puertas */
const sconceMats=[];const sconceLights=[];const CINE_DOORS=[];
const CINE_DOOR_M=new THREE.MeshStandardMaterial({roughness:.55,metalness:.3,map:(()=>{const c=document.createElement('canvas');c.width=128;c.height=256;const x=c.getContext('2d');
  x.fillStyle='#1c0d10';x.fillRect(0,0,128,256);x.strokeStyle='#3a1c22';x.lineWidth=4;x.strokeRect(6,6,56,244);x.strokeRect(66,6,56,244);x.fillStyle='#0a0506';x.fillRect(62,0,4,256);
  x.fillStyle='#9a9ea6';x.fillRect(10,120,108,9);x.fillStyle='#5a5e66';x.fillRect(10,129,108,3);x.fillStyle='#c8ccd2';x.fillRect(48,30,32,22);x.fillStyle='#1c0d10';x.font='700 11px sans-serif';x.textAlign='center';x.fillText('OPTIX',64,45);
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t})()});
for(const s of[-1,1]){
  for(let z=-8;z<=7;z+=3){const p=new THREE.Mesh(new THREE.BoxGeometry(.12,4.4,2.6),panelMat);p.position.set(s*(W/2-.07),4.3,z);scene.add(p)}
  for(const z of(s<0?[-7.95,-4.65,-1.35,1.95,5.25]:[-6.35,-3.05,.25,3.55,6.85])){
    const m=new THREE.MeshBasicMaterial({color:0xffb36b,toneMapped:false});sconceMats.push(m);
    const sc=new THREE.Mesh(new THREE.BoxGeometry(.06,.34,.16),m);sc.position.set(s*(W/2-.16),4.1,z);scene.add(sc);
    const gm=new THREE.MeshBasicMaterial({map:glowTex,color:0xffa060,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.55});gm.userData.glow=true;
    const g=new THREE.Mesh(new THREE.PlaneGeometry(1.0,2.0),gm);g.rotation.y=-s*Math.PI/2;g.position.set(s*(W/2-.145),4.35,z);scene.add(g);sconceMats.push(gm);
  }
  for(const z of[-3.5,2.5]){const L=new THREE.PointLight(0xffa25c,1,9,2);L.position.set(s*(W/2-.6),4.6,z);scene.add(L);sconceLights.push(L)}
  const door=new THREE.Mesh(new THREE.BoxGeometry(.06,2.3,1.2),CINE_DOOR_M);door.position.set(s*(W/2-.03),1.15,-10);scene.add(door);CINE_DOORS.push([door,s]);
}
const exitTex=canvasTex(256,(x,s)=>{x.fillStyle='#0d3b1e';x.fillRect(0,0,s,s);x.fillStyle='#7dffae';x.font='bold 74px "Instrument Sans",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('SALIDA',s/2,s/2)});
for(const s of[-1,1]){
  const e=new THREE.Mesh(new THREE.PlaneGeometry(.75,.28),new THREE.MeshBasicMaterial({map:exitTex,toneMapped:false}));
  e.material.map.repeat.set(1,.36);e.material.map.offset.set(0,.32);
  e.rotation.y=s*-Math.PI/2;e.position.set(s*(W/2-.02),2.7,-10);scene.add(e);
  const g=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x3dff8a,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.35}));
  g.scale.set(1.6,.9,1);g.position.set(s*(W/2-.15),2.7,-10);scene.add(g);
  const of=new THREE.Mesh(new THREE.PlaneGeometry(.62,.36),new THREE.MeshBasicMaterial({toneMapped:false,map:canvasTex(256,(x,w)=>{x.fillStyle='#14100e';x.fillRect(0,0,w,w);x.strokeStyle='#c9a04a';x.lineWidth=6;x.strokeRect(8,40,w-16,w-80);
    x.fillStyle='#f3ead8';x.textAlign='center';x.font='800 34px "Big Shoulders Display",Impact,sans-serif';x.fillText('OFICINAS',w/2,108);x.font='600 22px "Instrument Sans",sans-serif';x.fillStyle='#ff5a6a';x.fillText('OPTIX STUDIO',w/2,142);
    x.fillStyle='#c9a04a';x.font='700 40px sans-serif';x.fillText(s<0?'⟶':'⟵',w/2,192)})}));
  of.material.map.repeat.set(1,.62);of.material.map.offset.set(0,.19);of.rotation.y=s*-Math.PI/2;of.position.set(s*(W/2-.02),1.55,-10+(s<0?.98:.98));scene.add(of);
}
