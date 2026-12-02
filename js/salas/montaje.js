/* Montaje de las salas: ejecuta el «montaje» de cada ficha (modelos, fotos, mecánicas) cuando ya existe todo lo general */
const FICHA_UPD=[];
FICHAS.forEach(f=>{if(!f.montaje)return;const h=f.montaje(ROOMS.find(r=>r.theme===f.tema));if(h&&h.update)FICHA_UPD.push(h.update)});
function updateFichas(t,dt){for(const u of FICHA_UPD)u(t,dt)}
