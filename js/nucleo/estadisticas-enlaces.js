/* Estadísticas sin cookies (/api/visita) y enlaces a un lugar (/?ir=…). */
/* estadísticas sin cookies: cada evento se cuenta una vez por visita (nada personal) */
const TRK=new Set(),TRK_ON=/franperalta\.es$|pages\.dev$/.test(location.hostname);
function track(ev,always){if(!TRK_ON||(!always&&TRK.has(ev)))return;TRK.add(ev);try{fetch('/api/visita',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({ev}),keepalive:true}).catch(()=>{})}catch(e){}}
track('visita');track('disp:'+(touch?'movil':'escritorio'));
/* al irse: cuánto ha durado la visita y en qué zona estaba (una vez por visita, sin datos personales) */
{const T0=performance.now();let sent=false;const beacon=ev=>{try{const b=new Blob([JSON.stringify({ev})],{type:'application/json'});if(!(navigator.sendBeacon&&navigator.sendBeacon('/api/visita',b)))fetch('/api/visita',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({ev}),keepalive:true})}catch(e){}};
  const zone=()=>{try{if(ofIn)return'oficinas';if(mkIn)return'rodaje';if(BSM.below)return'sotano';if(mode==='play')return'viendo-trailer';if(!exploreOn)return'portada';const z=P.z;if(z<BACK)return'sala';if(inThemedRoom())return'sala-tematica';if(z<LZ0)return'pasillo';return'vestibulo'}catch(e){return'portada'}};
  const bye=()=>{if(sent||!TRK_ON)return;sent=true;const s=(performance.now()-T0)/1000;beacon('dur:'+(s<30?'0-30s':s<120?'30s-2m':s<300?'2-5m':s<900?'5-15m':'15m'));beacon('sale:'+zone())};
  addEventListener('pagehide',bye);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')bye()})}
if('serviceWorker'in navigator&&TRK_ON&&!/[?&]debug\b/.test(location.search)){const reg=()=>navigator.serviceWorker.register('/sw.js').catch(()=>{});if(document.readyState==='complete')reg();else addEventListener('load',reg)}
/* enlaces a un lugar: /?ir=sala|vestibulo|oficinas|rodaje|<sala temática> */
function goPlace(k){const r=ROOMS.find(q=>q.theme===k);
  if(k==='oficinas')return enterOffice(-1);if(k==='rodaje')return enterMaking();
  if(r)return mapGo({x:r.s*(CW/2+1.4),z:r.z0+(DOOR_V0+DOOR_V1)/2,yaw:r.s>0?-Math.PI/2:Math.PI/2});
  if(k==='sala')return mapGo({x:0,z:BACK-2.5,yaw:0});if(k==='vestibulo')return mapGo({x:0,z:LZ0+8,yaw:0})}
function deepLink(){const k=new URLSearchParams(location.search).get('ir');if(k)setTimeout(()=>goPlace(k),300)}
function placeKey(){if(ofIn)return'oficinas';if(mkIn)return'rodaje';const x=mode==='explore'?P.x:curPos.x,z=mode==='explore'?P.z:curPos.z;
  if(inThemedRoom()){const r=roomAt(x<0?-1:1,z);if(r)return r.theme}return z<BACK?'sala':'vestibulo'}
const PLACE_NAME={sala:'la sala de cine',vestibulo:'el vestíbulo',oficinas:'las oficinas de Optix Studio',rodaje:'detrás de las cámaras'};
async function sharePlace(){const k=placeKey(),r=ROOMS.find(q=>q.theme===k),name=r?'la sala de '+r.saga:PLACE_NAME[k],url=location.origin+'/?ir='+k,text='Mira '+name+' en el Universo Optix 🎬';
  try{if(navigator.share){await navigator.share({title:'Universo Optix',text,url});return}await navigator.clipboard.writeText(url);toast('🔗 Enlace copiado: '+url)}catch(e){if(e&&e.name!=='AbortError')toast('🔗 '+url)}}
let trkRoomT=0;function trackRoom(t){if(t-trkRoomT<2)return;trkRoomT=t;if(inThemedRoom()){const x=mode==='explore'?P.x:curPos.x,z=mode==='explore'?P.z:curPos.z,r=roomAt(x<0?-1:1,z);if(r)track('room:'+r.theme)}}
