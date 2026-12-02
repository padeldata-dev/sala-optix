/* Reparto de luces: las luces «virtuales» más cercanas se copian a 5 luces reales. */
/* ===== reserva de luces puntuales: el resto del código ajusta sus luces «virtuales» y aquí se copian las 5 más cercanas
   a 5 luces reales. Así cada píxel calcula 5 luces y no 12, y como el número no cambia nunca se recompilan shaders. ===== */
const LPOOL_N=5,LPOOL=[],LVIRT=[];
function warmShaders(){try{const hidden=[];scene.traverse(o=>{if(!o.visible&&o!==scene){hidden.push(o);o.visible=true}});const prev=renderer.getRenderTarget();if(composer)renderer.setRenderTarget(composer.renderTarget1);renderer.compile(scene,camera);renderer.setRenderTarget(prev);hidden.forEach(o=>o.visible=false)}catch(e){}}
function setupLightPool(){
  scene.children.filter(o=>o.isPointLight).forEach(L=>{scene.remove(L);LVIRT.push(L)});
  for(let i=0;i<LPOOL_N;i++){const L=new THREE.PointLight(0xffffff,0,1,2);scene.add(L);LPOOL.push(L)}
  updateLightPool()}
const lpScore=[],LSLOT=[];let lpT=0;
/* sin saltos: cada luz real se queda con su luz virtual mientras siga entre las más cercanas (con margen de 1,5 m para no bailar en la frontera);
   cuando hay que cambiarla, se apaga en un cuarto de segundo y la nueva se enciende igual de suave */
function updateLightPool(){if(!LVIRT.length)return;const c=camera.position,now=performance.now(),dt=Math.min(.1,(now-(lpT||now))/1000);lpT=now;
  if(!LSLOT.length)for(let i=0;i<LPOOL_N;i++)LSLOT.push({L:null,k:0});
  const asig=new Set(LSLOT.map(s=>s.L));
  for(let i=0;i<LVIRT.length;i++){const L=LVIRT[i];lpScore[i]=[L.intensity>0.001?c.distanceTo(L.position)-L.distance*.8-(asig.has(L)?1.5:0):1e9,L]}
  lpScore.length=LVIRT.length;lpScore.sort((a,b)=>a[0]-b[0]);
  const want=new Set();for(let i=0;i<LPOOL_N;i++){const e=lpScore[i];if(e&&e[0]<1e8)want.add(e[1])}
  const libres=[...want].filter(L=>!asig.has(L));
  for(let i=0;i<LPOOL_N;i++){const S=LSLOT[i],P=LPOOL[i];
    if(S.L&&want.has(S.L))S.k=Math.min(1,S.k+dt*4);
    else{S.k=Math.max(0,S.k-dt*4);if(S.k<=0){S.L=libres.shift()||null;S.k=0}}
    const L=S.L;if(!L){P.intensity=0;continue}
    P.position.copy(L.position);P.color.copy(L.color);P.distance=L.distance;P.decay=L.decay;P.intensity=L.intensity*S.k*S.k*(3-2*S.k)}}
