/* Calidad gráfica, pantalla completa, paneles (fotomatón, pasaporte, álbum, taquilla, tablón) y botón de sonido. */
/* ---------- Calidad gráfica ---------- */
const QN={alta:'Alta',media:'Media',baja:'Baja'};
const qbtns=[...document.querySelectorAll('.qbtns button')];
function updateQUI(){qbtns.forEach(b=>b.setAttribute('aria-checked',String(b.dataset.q===qPref)));
  $('qnote').textContent=(qPref==='auto'?'Se ajusta sola a tu equipo. Ahora mismo: '+QN[Q]+'.':'Fijada en '+QN[Q]+'. Si va a tirones, prueba una más baja.')+(gpuName?' Gráfica: '+gpuLabel()+'.':'')}
function liteMaps(on){scene.traverse(o=>{const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];ms.forEach(m=>{if(!m||!m.isMeshStandardMaterial)return;
  if(on){if(m.normalMap||m.roughnessMap){m.userData.nm=m.normalMap;m.userData.rm=m.roughnessMap;m.normalMap=m.roughnessMap=null}}
  else if(m.userData.nm!==undefined){m.normalMap=m.userData.nm;m.roughnessMap=m.userData.rm;delete m.userData.nm;delete m.userData.rm}})})}
function setQuality(q,auto){
  Q=q;calcPR();buildComposer();liteMaps(Q==='baja');if(Q==='baja')prScale=Math.min(prScale,.8);
  if(Q==='alta')setupEnv();else scene.environment=null;
  scene.traverse(o=>{const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];ms.forEach(m=>{if(m)m.needsUpdate=true})});
  applyPR();updateQUI();
  if(auto)toast('Calidad gráfica ajustada a '+QN[Q]+' para que vaya más fluido. Puedes cambiarla en la Cartelera.')}
qbtns.forEach(b=>b.addEventListener('click',()=>{qPref=b.dataset.q;try{localStorage.setItem(QK,qPref)}catch(e){}
  const t=qPref==='auto'?qAutoTier:qPref;if(t!==Q)setQuality(t);else updateQUI()}));
updateQUI();
/* pantalla completa y horizontal en móvil (donde el navegador lo permite) */
const fsBtn=$('fsBtn'),de=document.documentElement;
const fsReq=de.requestFullscreen||de.webkitRequestFullscreen,canFS=touch&&!!fsReq&&(document.fullscreenEnabled||document.webkitFullscreenEnabled);
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement;
function goFS(){
  if(fsEl()){(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}
  try{const p=fsReq.call(de,{navigationUI:'hide'});const lock=()=>{try{const o=screen.orientation;if(o&&o.lock)o.lock('landscape').catch(()=>{})}catch(e){}};
    if(p&&p.then)p.then(lock).catch(()=>{});else setTimeout(lock,300)}catch(e){}}
function fsLabel(){const on=!!fsEl();fsBtn.textContent=on?'Salir de pantalla completa':'⤢ Pantalla completa';$('fsMenu').textContent=on?'Salir de pantalla completa':'⤢ Pantalla completa en horizontal';$('fsTop').setAttribute('aria-pressed',String(on))}
if(canFS){$('fsRow').hidden=false;document.body.classList.add('canfs');
  [fsBtn,$('fsMenu'),$('fsTop')].forEach(b=>b.addEventListener('click',goFS));
  document.addEventListener('fullscreenchange',fsLabel);document.addEventListener('webkitfullscreenchange',fsLabel)}
/* al abrir en el móvil en vertical: invitación a ponerlo en horizontal */
const rotCard=$('rotCard'),portrait=matchMedia('(orientation:portrait)');
function hideRot(remember){rotCard.hidden=true;if(remember)try{localStorage.setItem('sala-rot','1')}catch(e){}}
function showRot(){let seen=null;try{seen=localStorage.getItem('sala-rot')}catch(e){}
  if(!touch||!portrait.matches||seen||fsEl())return;
  $('rotS').textContent=canFS?'Pulsa el botón y la sala ocupará toda la pantalla, en horizontal.':'Gira el móvil para ver la sala en grande. Si no gira, quita el bloqueo de rotación.';
  $('rotGo').hidden=!canFS;$('rotNo').textContent=canFS?'Seguir así':'Entendido';rotCard.hidden=false}
$('rotGo').addEventListener('click',()=>{hideRot(false);goFS()});
$('rotNo').addEventListener('click',()=>hideRot(true));
(portrait.addEventListener?portrait.addEventListener('change',()=>{if(!portrait.matches)hideRot(false)}):portrait.addListener(()=>{if(!portrait.matches)hideRot(false)}));
/* ---------- Globos Optix: botones ---------- */
$('gExit').addEventListener('click',gameExit);$('gAgain').addEventListener('click',gameRound);
/* ---------- Fotomatón ---------- */
const PH={on:false,pending:false,url:null,first:true};try{PH.first=!localStorage.getItem('optix-foto')}catch(e){}
function photoStart(){track('fotomaton');if(PH.on)return;closeMenu();PH.on=true;document.body.classList.add('photo');photoShoot()}
function photoExit(){PH.on=false;document.body.classList.remove('photo','snap');$('phRes').hidden=true}
function photoShoot(){if(!PH.on||document.body.classList.contains('snap'))return;document.body.classList.add('snap');const c=$('phCount');let n=3;c.hidden=false;c.textContent=n;
  if(AU.on)beep(880,.08,.1);const iv=setInterval(()=>{n--;if(n>0){c.textContent=n;if(AU.on)beep(880,.08,.1)}else{clearInterval(iv);c.hidden=true;PH.pending=true}},800)}
function photoCompose(src){
  const sw=src.width,sh=src.height,W=1600,iw=W-120,ih=Math.round(iw*sh/sw),H=ih+60+190,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
  x.fillStyle='#0d0405';x.fillRect(0,0,W,H);x.drawImage(src,60,60,iw,ih);
  x.fillStyle='#1a0a0c';for(let y=18;y<H;y+=44){x.fillRect(16,y,26,22);x.fillRect(W-42,y,26,22)}x.fillStyle='#f3ebdc';for(let y=18;y<H;y+=44){x.globalAlpha=.22;x.fillRect(19,y+3,20,16);x.fillRect(W-39,y+3,20,16)}x.globalAlpha=1;
  x.strokeStyle='#ff2b3d';x.lineWidth=4;x.shadowColor='#ff2b3d';x.shadowBlur=18;x.strokeRect(60,60,iw,ih);x.shadowBlur=0;
  const by=60+ih+40;x.textBaseline='alphabetic';x.textAlign='left';x.fillStyle='#f3ebdc';x.font='900 92px "Big Shoulders Display",Impact,sans-serif';x.shadowColor='#ff2b3d';x.shadowBlur=24;x.fillText('UNIVERSO OPTIX',150,by+90);x.shadowBlur=0;
  x.font='600 30px "Instrument Sans",system-ui,sans-serif';x.fillStyle='rgba(243,235,227,.75)';x.fillText('El cine de Optix Studio · sala.franperalta.es',152,by+136);
  x.textAlign='right';x.font='800 36px "Big Shoulders Display",Impact,sans-serif';x.fillStyle='#ff5c68';x.fillText(new Date().toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'}).toUpperCase(),W-80,by+90);
  return new Promise(r=>{const lg=new Image();lg.onload=()=>{x.drawImage(lg,60,by+20,84,84);r(cv)};lg.onerror=()=>r(cv);lg.src='media/optix-logo-alpha.webp'})}
async function photoTaken(src){const f=$('phFlash');f.classList.add('on');requestAnimationFrame(()=>requestAnimationFrame(()=>f.classList.remove('on')));if(AU.on)noiseHit(3500,'highpass',.15,.5);
  const cv=await photoCompose(src);const blob=await new Promise(r=>cv.toBlob(r,'image/jpeg',.9));if(PH.url)URL.revokeObjectURL(PH.url);PH.url=URL.createObjectURL(blob);PH.blob=blob;
  $('phImg').src=PH.url;$('phDown').href=PH.url;const file=new File([blob],'universo-optix.jpg',{type:'image/jpeg'});
  $('phShare').hidden=!(navigator.canShare&&navigator.canShare({files:[file]}));PH.file=file;
  if(document.exitPointerLock&&document.pointerLockElement)document.exitPointerLock();$('phRes').hidden=false;$('phDown').focus();
  if(PH.first){PH.first=false;try{localStorage.setItem('optix-foto','1')}catch(e){}addDollars(1);toast('📸 ¡Primera foto! +1 $ por estrenar el fotomatón')}}
$('phOpenMenu').addEventListener('click',photoStart);$('phShot').addEventListener('click',photoShoot);$('phExit').addEventListener('click',photoExit);
$('phClose').addEventListener('click',photoExit);$('phAgain').addEventListener('click',()=>{$('phRes').hidden=true;document.body.classList.remove('snap');photoShoot()});
$('phShare').addEventListener('click',()=>{navigator.share({files:[PH.file],title:'Universo Optix',text:'Mi visita al Universo Optix 🎬 sala.franperalta.es'}).catch(()=>{})});
/* ---------- Pasaporte ---------- */
$('passClose').addEventListener('click',closeMenu);$('passOpenMenu').addEventListener('click',()=>{openMenu('pasaporte');renderPass()});renderPass();
/* ---------- Álbum ---------- */
$('albClose').addEventListener('click',closeMenu);$('zrClose').addEventListener('click',closeMenu);$('zrOpenMenu').addEventListener('click',()=>zmRankOpen(null));$('zrForm').addEventListener('submit',zmRankSend);$('albOpenMenu').addEventListener('click',openAlbum);$('taqAlb').addEventListener('click',openAlbum);
$('albSell').addEventListener('click',sellDups);$('pkOk').addEventListener('click',()=>closePack());$('pkAlb').addEventListener('click',()=>closePack(true));
$('cbig').addEventListener('click',()=>{$('cbig').hidden=true;$('cbig').className='cbig';$('cbigW').style.transform='';relock()});
$('cbig').addEventListener('pointermove',e=>{if(!$('cbig').classList.contains('iscard')||reduceMotion)return;const r=$('cbigW').getBoundingClientRect(),dx=(e.clientX-(r.left+r.width/2))/r.width,dy=(e.clientY-(r.top+r.height/2))/r.height;$('cbigW').style.transform=`perspective(800px) rotateY(${dx*18}deg) rotateX(${-dy*18}deg)`});
$('cbig').addEventListener('pointerleave',()=>$('cbigW').style.transform='');if(touch)$('cbHint').textContent='Toca para volver'
/* ---------- Taquilla ---------- */
$('taqClose').addEventListener('click',closeMenu);$('taqCart').addEventListener('click',()=>openMenu('menu'));
/* monedero: al pulsarlo se abre una ficha que explica dólares y tickets */
$('wallet').addEventListener('click',e=>{e.stopPropagation();const c=$('walletCard');c.hidden=!c.hidden;if(!c.hidden)track('monedero')});
addEventListener('pointerdown',e=>{const c=$('walletCard');if(!c.hidden&&!c.contains(e.target)&&!$('wallet').contains(e.target))c.hidden=true});
document.querySelectorAll('.taqbuy button').forEach(b=>b.addEventListener('click',()=>{const n=+b.dataset.n,c=+b.dataset.c;
  if(wallet.d<c){$('taqMsg').className='tbmsg err';$('taqMsg').textContent='No tienes dólares suficientes. Gánalos en Globos Optix.';return}
  wallet.d-=c;wallet.t+=n;saveWallet('t');$('taqMsg').className='tbmsg';$('taqMsg').textContent=`¡Hecho! +${n} ticket${n>1?'s':''} 🎟️`;SFX.ticket(n);
  if(AU.on){noiseHit(3000,'bandpass',.05,.25);setTimeout(()=>noiseHit(5200,'bandpass',.08,.18),90)}}));
renderWallet();
/* ---------- Tablón: formulario ---------- */
{const nm=$('tbName'),bd=$('tbBody'),cnt=$('tbCount'),msg=$('tbMsg'),send=$('tbSend');
  try{nm.value=localStorage.getItem('tb-name')||''}catch(e){}
  bd.addEventListener('input',()=>{cnt.textContent=bd.value.length+' / 500'});
  $('tbOpenMenu').addEventListener('click',openTablon);
  $('tbClose').addEventListener('click',closeMenu);
  $('tbForm').addEventListener('submit',async e=>{e.preventDefault();const name=nm.value.trim(),body=bd.value.trim();msg.className='tbmsg';
    if(name.length<2){msg.className='tbmsg err';msg.textContent='Escribe tu nombre (mínimo 2 letras).';nm.focus();return}
    if(body.length<3){msg.className='tbmsg err';msg.textContent='Escribe tu mensaje.';bd.focus();return}
    send.disabled=true;msg.textContent='Publicando…';
    try{const r=await fetch('/api/tablon',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name,body,web:$('tbWeb').value})});
      let j={};try{j=await r.json()}catch(err){}
      if(!r.ok)throw new Error(j.error||'No se ha podido publicar. Prueba de nuevo en un rato.');
      TB.list=j.comments||TB.list;TB.loaded=true;TB.err=false;renderTB();bd.value='';cnt.textContent='0 / 500';msg.textContent='¡Publicado! Gracias por tu mensaje 🙌';
      try{localStorage.setItem('tb-name',name)}catch(err){}
      if(AU.on)for(let i=0;i<3;i++)setTimeout(()=>noiseHit(2400,'bandpass',.03,.2),i*60)}
    catch(err){msg.className='tbmsg err';msg.textContent=err.message}
    send.disabled=false})}
const soundBtn=$('soundBtn');
let userMuted=false;
function setSound(on){
  if(!audioInit()){soundBtn.textContent='Sin sonido en este navegador';soundBtn.disabled=true;vid.muted=!on;return}
  AU.ctx.resume();AU.on=on;aSet(AU.master.gain,on?.9:0,.15);vid.muted=!on;musicInit();roomAudioInit();if(on){sndLoad(SND.base);sndLoad(SND.zombis);sndLoad(SND.amb)}
  $('corrSound').textContent=on?'Silenciar música':'♪ Activar música';
  soundBtn.setAttribute('aria-pressed',String(on));soundBtn.textContent=on?'Silenciar':'Activar sonido';
  if(on&&mode==='play'&&film&&(phase==='count'||phase==='film')){projectorOn();if(phase==='film')aSet(AU.proj.gain,.06,.3)}
  if(!on){projectorOff(false);padStop(0);if(MU.ready)MU.on=false}
}
soundBtn.addEventListener('click',()=>{userMuted=AU.on;setSound(!AU.on)});
