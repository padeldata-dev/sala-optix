/* Interfaz HTML básica: $(), la cartelera lateral, teclado general y botones de entrada. */
/* ---------- Interfaz ---------- */
const $=id=>document.getElementById(id);
const cart=$('cartelera');
let lastSaga='';
FILMS.forEach(f=>{
  if(f.saga!==lastSaga){lastSaga=f.saga;const h=document.createElement('h3');h.className='saga';h.textContent=f.saga;cart.appendChild(h)}
  const b=document.createElement('button');
  b.type='button';b.className='item';b.setAttribute('aria-pressed','false');
  b.innerHTML=`<span class="thumb" style="background-image:url(${f.poster})"></span><span class="txt"><span class="t"></span><span class="m"></span><span class="now">Proyectándose ahora</span></span>`;
  b.querySelector('.t').textContent=f.full;b.querySelector('.m').textContent=`${f.year} · ${f.label} · ${f.durTxt}`;
  b.addEventListener('click',()=>play(f));
  f.btn=b;cart.appendChild(b);
});
const touch=matchMedia('(pointer:coarse)').matches;if(touch)document.body.classList.add('touchdev');
if(touch)$('corrMore').textContent='o desliza hacia arriba para avanzar por el pasillo';
let menuOpen=false,menuPanel='menu';
function openMenu(id){id=typeof id==='string'?id:'menu';if(!menuOpen&&typeof SFX!=='undefined')SFX.ui(true);if(menuOpen&&menuPanel!==id){$(menuPanel).classList.remove('open')}
  if(document.exitPointerLock&&document.pointerLockElement)document.exitPointerLock();menuOpen=true;menuPanel=id;$(id).classList.add('open');$('scrim').classList.add('on');document.body.classList.add('panel-open');
  if(id==='menu'){$('menuBtn').setAttribute('aria-expanded','true');setTimeout(()=>{const a=cart.querySelector('[aria-pressed="true"]')||cart.firstChild;a&&a.focus()},60)}else if(id==='taq'||id==='album'||id==='pasaporte'||id==='zmrank')setTimeout(()=>$({taq:'taqClose',album:'albClose',pasaporte:'passClose',zmrank:'zrClose'}[id]).focus(),30);else setTimeout(()=>{const n=$('tbName');(touch?$('tbClose'):(n.value.trim().length>1?$('tbBody'):n)).focus({preventScroll:true})},30)}
function closeMenu(){if(!menuOpen)return;SFX.ui(false);menuOpen=false;$(menuPanel).classList.remove('open');$('scrim').classList.remove('on');document.body.classList.remove('panel-open');$('menuBtn').setAttribute('aria-expanded','false');relock()}
$('menuBtn').addEventListener('click',()=>menuOpen?closeMenu():openMenu());
$('menuClose').addEventListener('click',()=>{closeMenu();$('menuBtn').focus()});
$('scrim').addEventListener('click',closeMenu);
$('exitBtn').addEventListener('click',exitSala);
$('skipBtn').addEventListener('click',()=>enterSala());
$('corrSound').addEventListener('click',()=>$('soundBtn').click());
$('backBtn').addEventListener('click',()=>backToCorridor());
addEventListener('keydown',e=>{
  if(e.key==='Escape'&&PH.on){photoExit();return}
  if(e.key==='Escape'&&!$('cbig').hidden){$('cbig').hidden=true;return}
  if(!$('pack').hidden){if(PACK_DONE&&(e.key==='Escape'||e.key==='Enter'||/^(w|a|s|d|arrow)/i.test(e.key))){e.preventDefault();closePack()}else if(!PACK_DONE&&(e.key===' '||e.key==='Enter'||e.key==='e'||e.key==='E')){e.preventDefault();PACK_GO&&PACK_GO()}return}
  if(e.key==='Escape'&&mode==='game'&&!menuOpen){gameExit();return}
  if(e.key==='Escape'){if(menuOpen){const p=menuPanel;closeMenu();if(p==='menu')$('menuBtn').focus()}else exitSala();return}
  if(mode!=='corridor'||menuOpen)return;
  if(e.key==='ArrowUp'||e.key==='w'){e.preventDefault();advance(.06)}
  else if(e.key==='ArrowDown'||e.key==='s'){e.preventDefault();advance(-.06)}
  else if(e.key==='Enter'&&e.target===document.body)enterSala();
});
