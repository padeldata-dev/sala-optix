/* Sonidos grabados (todos de dominio público, CC0; ver media/sonidos/CREDITOS.md).
   Se cargan al activar el sonido y se tocan con sndPlay(). Si una muestra aún no ha llegado, sndPlay devuelve false
   y quien la pide usa su sonido sintetizado de siempre: nunca se queda en silencio. */
const SND={buf:{},pend:{},on:false,
  /* nombre → número de variantes (archivo «nombre-1.mp3», «nombre-2.mp3»…); 0 = un solo archivo «nombre.mp3» */
  base:{'paso-carpet':5,'paso-concrete':5,'paso-wood':5,'dooropen':2,'doorclose':[1,2,4],'creak':3,metalclick:0},
  zombis:{'tiro-pistola':2,'tiro-subfusil':2,'tiro-escopeta':2,'tiro-carabina':2,'tiro-asalto':2,
    'pist-saca':0,'pist-mete':0,'pist-corredera':0,seco:0,'rifle-saca':0,'rifle-mete':0,'rifle-cerrojo-atras':0,'rifle-cerrojo-suelta':0,
    'smg-saca':0,'smg-mete':0,'smg-cerrojo':0,'esc-cartucho':0,'esc-bomba':0,zombi:24},
  /* ambientes largos en bucle */
  amb:{lluvia:0,trueno:0},
  /* voces de zombi por tipo (números de archivo del pack) */
  voz:{gime:[16,18,1,15],gru:[17,21,19,14],grita:[8,10,12,9,2],golpe:[3,4,6,7],duele:[5,11,13,24],muere:[20,23,22]}};
function sndFiles(group){const out=[];for(const [k,n] of Object.entries(group)){
  if(Array.isArray(n))n.forEach(i=>out.push(k+'-'+i));else if(n)for(let i=1;i<=n;i++)out.push(k+'-'+i);else out.push(k)}return out}
function sndLoad(group){if(!AU.ctx)return;const c=AU.ctx;
  sndFiles(group).forEach(f=>{if(SND.buf[f]||SND.pend[f])return;SND.pend[f]=1;
    fetch('media/sonidos/'+f+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject(r.status))
      .then(ab=>new Promise((res,rej)=>{const p=c.decodeAudioData(ab,res,rej);if(p&&p.catch)p.catch(rej)}))
      .then(b=>{SND.buf[f]=b}).catch(()=>{}).finally(()=>{delete SND.pend[f]})})}
/* elige una variante al azar sin repetir la anterior */
const SND_LAST={};
function sndPick(name,list){const ok=list.filter(f=>SND.buf[f]);if(!ok.length)return null;let f=ok[Math.random()*ok.length|0];
  if(ok.length>1&&f===SND_LAST[name])f=ok[(ok.indexOf(f)+1)%ok.length];SND_LAST[name]=f;return f}
function sndVariants(name){const n=SND.base[name]??SND.zombis[name];if(Array.isArray(n))return n.map(i=>name+'-'+i);if(n)return[...Array(n)].map((_,i)=>name+'-'+(i+1));return[name]}
/* o: g (volumen), rate (tono/velocidad), pan (-1…1), dl (retardo en s), list (archivos concretos) */
function sndPlay(name,o){if(!AU.on||!AU.ctx)return false;o=o||{};const f=sndPick(name,o.list||sndVariants(name));if(!f)return false;
  const c=AU.ctx,t=aNow()+(o.dl||0),s=c.createBufferSource(),g=c.createGain();s.buffer=SND.buf[f];s.playbackRate.value=(o.rate||1)*(o.jit?1+(Math.random()-.5)*o.jit:1);g.gain.value=o.g??.6;
  let n=s.connect(g);if(o.pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,o.pan));n=n.connect(p)}
  n.connect(o.dest||AU.bus||AU.master);s.start(t);return true}
/* sonido de manejo del arma que llevas (saca, mete, corredera…) */
function sndArma(k,o){const w=ZM.wpn||'pistola',fam=/pistola/.test(w)?'pist':/subfusil/.test(w)?'smg':'rifle';return sndPlay(fam+'-'+k,Object.assign({g:.55,jit:.06},o))}
const SND_TIRO={pistola:'tiro-pistola',pistolas:'tiro-pistola',subfusil:'tiro-subfusil',subfusiles:'tiro-subfusil',escopeta:'tiro-escopeta',tactica:'tiro-carabina',asalto:'tiro-asalto'};
/* voz de zombi con distancia y lado; tipo: gime, gru, grita, golpe, duele, muere */
function sndZombi(z,tipo,g){const d=Math.hypot(z.x-P.x,z.z-P.z);if(d>18)return false;
  const rel=((z.x-P.x)*Math.cos(P.yaw)-(z.z-P.z)*Math.sin(P.yaw))/(d||1);
  return sndPlay('zombi',{list:SND.voz[tipo].map(i=>'zombi-'+i),g:(g||.5)/(1+d*.28),pan:rel*.8,rate:(.92+Math.random()*.14)/Math.pow(z.S||1,.5)})}
/* bucle de ambiente: espera a que la muestra cargue y entonces suena sin fin en «dest»; onStart avisa para bajar el sintetizado */
function sndLoop(name,dest,g,onStart){let tries=0;const go=()=>{const b=SND.buf[name];if(!b){if(++tries<120)setTimeout(go,500);return}
  const c=AU.ctx,s=c.createBufferSource(),e=c.createGain();s.buffer=b;s.loop=true;s.loopStart=.06;s.loopEnd=b.duration-.06;e.gain.value=g;s.connect(e).connect(dest);
  s.start(c.currentTime+.05,.06+Math.random()*(b.duration-1));if(onStart)onStart()};go()}
/* música de la partida de zombis («Los Defensores Cromáticos», de Fran): suena una sola vez al empezar la partida (sin bucle).
   En pausa (fuera del sótano, vestíbulo o pasillo) baja a cero y sigue donde iba al volver; al morir se apaga y la siguiente partida empieza desde el principio.
   Va en un <audio> aparte: se descarga a trozos al empezar la primera partida, no antes. */
const ZMUS={el:null,v:0,fin:false,on:false};
function zmMusica(dt){
  if(ZM.state==='on'&&!ZMUS.on){ZMUS.on=true;ZMUS.fin=false;if(ZMUS.el)try{ZMUS.el.currentTime=0}catch(e){}}/* partida nueva: desde el principio */
  if(ZM.state!=='on')ZMUS.on=false;
  const want=AU.on&&ZM.state==='on'&&!ZM.pausa&&!document.hidden&&!ZMUS.fin?.3:0;
  if(!ZMUS.el){if(!want)return;const a=new Audio('media/sonidos/musica-zombis.mp3');a.loop=false;a.preload='auto';a.volume=0;a.addEventListener('ended',()=>{ZMUS.fin=true});ZMUS.el=a}
  const a=ZMUS.el;ZMUS.v+=(want-ZMUS.v)*Math.min(1,dt*(want?1.2:2.5));if(Math.abs(ZMUS.v-want)<.004)ZMUS.v=want;
  a.volume=Math.max(0,Math.min(1,ZMUS.v));
  if(want&&a.paused)a.play().catch(()=>{});
  if(!want&&ZMUS.v===0&&!a.paused)a.pause()}
