/* Reparto de luces: las luces «virtuales» más cercanas se copian a 5 luces reales. */
/* ===== reserva de luces puntuales: el resto del código ajusta sus luces «virtuales» y aquí se copian las 5 más cercanas
   a 5 luces reales. Así cada píxel calcula 5 luces y no 12, y como el número no cambia nunca se recompilan shaders. ===== */
const LPOOL_N=5,LPOOL=[],LVIRT=[];
function warmShaders(){try{const hidden=[];scene.traverse(o=>{if(!o.visible&&o!==scene){hidden.push(o);o.visible=true}});renderer.compile(scene,camera);hidden.forEach(o=>o.visible=false)}catch(e){}}
function setupLightPool(){
  scene.children.filter(o=>o.isPointLight).forEach(L=>{scene.remove(L);LVIRT.push(L)});
  for(let i=0;i<LPOOL_N;i++){const L=new THREE.PointLight(0xffffff,0,1,2);scene.add(L);LPOOL.push(L)}
  updateLightPool()}
const lpScore=[];
function updateLightPool(){if(!LVIRT.length)return;const c=camera.position;
  for(let i=0;i<LVIRT.length;i++){const L=LVIRT[i];lpScore[i]=[L.intensity>0.001?c.distanceTo(L.position)-L.distance*.8:1e9,L]}
  lpScore.length=LVIRT.length;lpScore.sort((a,b)=>a[0]-b[0]);
  for(let i=0;i<LPOOL_N;i++){const P=LPOOL[i],e=lpScore[i];if(!e||e[0]>=1e8){P.intensity=0;continue}const L=e[1];
    P.position.copy(L.position);P.color.copy(L.color);P.intensity=L.intensity;P.distance=L.distance;P.decay=L.decay}}
