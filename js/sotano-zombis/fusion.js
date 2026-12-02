/* Sótano: junta en una sola pieza por material todo lo que nunca se mueve (paredes, humedad, peldaños, columnas).
   Menos llamadas de dibujo = más fluido en móvil. Para que algo entre, basta con marcarlo con userData.fusion=1 al crearlo. */
(function(){const groups=new Map();
  bsG.children.slice().forEach(o=>{if(!o.isMesh||!o.userData.fusion)return;const M=o.material,base=M.userData&&M.userData.base?M.userData.base:M.color;
    const key=[M.map?M.map.uuid:'-',base.getHexString(),M.transparent,M.blending,M.opacity,M.side,M.polygonOffset,M.depthWrite].join('|');
    if(!groups.has(key))groups.set(key,[]);groups.get(key).push(o)});
  let antes=0,despues=0;
  groups.forEach(list=>{antes+=list.length;despues++;if(list.length<2)return;let n=0;
    const geos=list.map(o=>{o.updateMatrix();const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrix);n+=g.attributes.position.count;return g});
    const P=new Float32Array(n*3),U=geos.every(g=>g.attributes.uv)?new Float32Array(n*2):null;let k=0;
    geos.forEach(g=>{P.set(g.attributes.position.array,k*3);if(U)U.set(g.attributes.uv.array,k*2);k+=g.attributes.position.count});
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));if(U)G.setAttribute('uv',new THREE.BufferAttribute(U,2));G.computeBoundingSphere();
    const M=list[0].material,m=new THREE.Mesh(G,M);m.renderOrder=list[0].renderOrder;bsG.add(m);
    list.forEach(o=>{bsG.remove(o);if(o.material!==M){const i=BMATS.indexOf(o.material);if(i>=0)BMATS.splice(i,1)}})});
  if(/[?&]debug\b/.test(location.search))console.log('sótano: '+antes+' piezas fijas → '+despues)})();
