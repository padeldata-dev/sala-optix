/* Salas temáticas: más atrezo (modelos CC0 de Poly Haven) para que ninguna sala se vea vacía. u = metros desde la puerta, v = a lo largo de la sala. */
/* las salas son oscuras: este atrezo lleva un poco de luz propia (k) para que se lea sin añadir luces reales */
function RMx(theme,file,u,v,o,k){return RM(theme,file,u,v,Object.assign({},o,{onload:g=>{g.traverse(n=>{if(!n.isMesh)return;const M=n.material;M.emissive=new THREE.Color(1,1,1);M.emissiveMap=M.map||null;if(!M.map)M.emissive.copy(M.color);M.emissiveIntensity=k});if(o.onload)o.onload(g)}}))}
/* Paramnesia: un reloj de pie (el déjà vu, el tiempo que se repite) y un sillón mirando al maletín */
RMx('para','vintage-grandfather-clock-01',5.55,6.95,{ry:-Math.PI/2-.35,h:2.15,block:[.6,.6],tint:.85},0.35);
RMx('para','armchair-01',4.85,1.0,{ry:-.47,h:.95,block:[.85,.85],tint:.8},0.35);
/* piscina: el cartel de suelo mojado */
RM('pool','wetfloorsign-01',1.45,1.25,{ry:.6,h:.62,block:[.35,.35]});
/* búnker: puesto de radio (mesa metálica, radio, flexo y silla), bidones y una lámpara de jaula colgando */
RMx('bunker','metal-office-desk',5.5,2.5,{ry:-Math.PI/2,h:.76,block:[.8,1.5]},0.16);
RMx('bunker','vintage-radio-transceiver',5.55,2.1,{y:.76,ry:-Math.PI/2,h:.24,tint:.85},0.16);
RMx('bunker','desk-lamp-arm-01',5.6,3.0,{y:.76,ry:-Math.PI/2-.5,h:.45},0.16);
RMx('bunker','school-chair-01',4.75,2.55,{ry:Math.PI/2+.25,h:.85,block:[.5,.5],tint:.85},0.16);
RMx('bunker','barrel-01',2.6,7.05,{ry:.4,h:.9,block:[.6,.6],tint:.8},0.16);RMx('bunker','barrel-01',3.25,7.1,{ry:2.1,h:.9,block:[.6,.6],tint:.7},0.16);
RMx('bunker','caged-hanging-light',3.2,3.75,{y:CH-.55,h:.55},0.16);
/* capilla: la sede gótica junto al altar */
RMx('chapel','woodenchair-01',1.25,6.95,{ry:Math.PI-.3,h:1.25,block:[.55,.55],tint:.8},0.22);
/* calle: barrera de hormigón y cajas de cartón junto a la basura */
RMx('street','concrete-road-barrier',3.1,6.95,{ry:0,h:.8,block:[1.6,.6],tint:.8},0.14);
RMx('street','cardboard-box-01',4.55,6.35,{ry:.3,h:.42,block:[.5,.5],tint:.8},0.14);RMx('street','cardboard-box-01',4.3,0.75,{ry:-.4,h:.5,block:[.55,.55],tint:.75},0.14);
/* escena del crimen: silla del detective, archivador y lupa sobre la mesa */
RMx('crime','school-chair-01',5.05,5.8,{ry:.15,h:.85,block:[.5,.5],tint:.8},0.3);
RMx('crime','drawer-cabinet',1.0,.38,{ry:0,h:1.05,block:[.8,.5],tint:.8},0.3);
RMx('crime','magnifying-glass-01',4.75,6.6,{y:.8,ry:1.2,h:.04},0.3);
/* feria: toneles de vino */
RM('feria','wine-barrel-01',5.4,5.3,{ry:-Math.PI/2,h:.95,block:[.8,.8]});RM('feria','wine-barrel-01',5.4,2.5,{ry:-Math.PI/2+.3,h:.95,block:[.8,.8]});
