/* Modo explorar: moverse en primera persona, avisos contextuales. */
/* ---------- Modo Explorar: moverse libremente en primera persona ---------- */
const P={x:0,y:FY,z:BACK+20,yaw:0,pitch:0,vx:0,vz:0,bob:0};
const keys={};let exploreOn=false,locked=false,aimTick=0,aimTarget=null;
/* ratón: el movimiento se acumula y se aplica en cada fotograma, con un suavizado muy corto */
const pend={x:0,y:0};let sens=.0022,lockFail=0,mouseLook=null;
try{const v=parseFloat(localStorage.getItem('sala-sens'));if(v>0)sens=v}catch(e){}
/* volver a andar sin pasos extra: al cerrar una imagen o un panel en modo explorar, el ratón vuelve a quedar capturado
   (solo si viene de un clic o una tecla: el navegador no deja capturarlo por su cuenta) */
function relock(){if(mode==='explore'&&!touch&&!locked&&!menuOpen&&$('cbig').hidden&&(!navigator.userActivation||navigator.userActivation.isActive))requestLock()}
function requestLock(){
  if(touch||locked||!canvas.requestPointerLock)return;
  const plain=()=>{try{const q=canvas.requestPointerLock();if(q&&q.catch)q.catch(()=>{lockFail++})}catch(e){lockFail++}};
  try{const q=canvas.requestPointerLock({unadjustedMovement:true});if(q&&q.catch)q.catch(plain)}catch(e){plain()}
}
document.addEventListener('pointerlockerror',()=>{lockFail++});
const SEAT_DEFAULT={pos:POSE.seat.pos.clone(),look:POSE.seat.look.clone()};
const tmpV=new THREE.Vector3();
const LOBBY_BLOCKS=[[-3.6,-2.7,LZ0,LZ0+1.0],[2.7,3.6,LZ0,LZ0+1.0],[-LW/2+.55,-LW/2+1.75,LZ0+8.5,LZ0+9.5],[-LW/2+.55,-LW/2+1.75,LZ0+12.3,LZ0+13.3],[3.1+LDX,5.7+LDX,LZ1-1.3,LZ1],[LW/2-1.35,LW/2,LZ0+9.6,LZ0+10.8],[-5.05-LDX,-3.65-LDX,LZ1-1.45,LZ1],[LW/2-1.6,LW/2,LZ0+5.0,LZ0+7.8],[3.05+LDX,6.05+LDX,LZ0,LZ0+1.05],[-LW/2,-LW/2+1.15,LZ0+5.45,LZ0+6.55],[-6.95,-4.05,LZ0,LZ0+2.1],[-LW/2,-LW/2+.95,LZ0+2.5,LZ0+5.3]];
function walkable(x,z){
  if(BSM.below)return baseWalk(x,z);
  if(MK_IN(x,z))return mkWalk(x,z);
  if(OF_IN(x,z))return ofWalk(x,z);
  if(z>LZ0-.4){                                                     /* vestíbulo */
    if(z<LZ0+.3)return Math.abs(x)<=CW/2-.35;
    if(Math.abs(x)>LW/2-.45||(z>LZ1-.45&&!(BSM.open&&Math.abs(x)<HX-.1&&z<LZ1+.6)))return false;
    for(const b of LOBBY_BLOCKS)if(x>b[0]&&x<b[1]&&z>b[2]&&z<b[3])return false;
    for(const [px,pz] of POSTS)if(Math.hypot(x-px,z-pz)<.2)return false;
    return true;
  }
  if(z>BACK+.25){                                                   /* pasillo y salas */
    const ax=Math.abs(x);if(ax<=CW/2-.35)return true;
    const r=roomAt(x<0?-1:1,z);if(!r)return false;
    const u=ax-CW/2,v=z-r.z0;
    if(u<.4)return v>=DOOR_V0+.35&&v<=DOOR_V1-.35;
    if(u>ROOM_D-.4||v<.4||v>ROOM_LEN-.4)return false;
    if(r.blocks)for(const b of r.blocks)if(u>b[0]&&u<b[1]&&v>b[2]&&v<b[3])return false;
    return true;
  }
  if(z>BACK-.35)return Math.abs(x)<=DWH-.3;                        /* puerta */
  if(Math.abs(x)>W/2-.5||z<FRONT+1.7)return false;                 /* paredes y escenario */
  const ax=Math.abs(x);
  if(ax>=.62&&ax<=1.06+(PER-1)*.62+.45&&z>=rowZ(0)-.42&&z<=rowZ(ROWS-1)+.55)return false; /* filas de butacas */
  return true;
}
function canStand(x,z){const r=.26;return walkable(x-r,z-r)&&walkable(x+r,z-r)&&walkable(x-r,z+r)&&walkable(x+r,z+r)}
function floorAt(z){if(z>BACK-.35)return FY;let h=0;for(let r=1;r<ROWS;r++)if(z>=rowZ(r)-RD/2)h=r*RISE;return h}
function helpText(){return touch?'Joystick a la izquierda para andar · desliza a la derecha para mirar · toca lo que tengas delante para usarlo · 🗺️ Mapa para viajar'
  :'<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> para moverte · <kbd>Mayús</kbd> para correr · ratón para mirar · clic para usar lo que tengas delante · <kbd>+</kbd><kbd>−</kbd> sensibilidad · <kbd>M</kbd> mapa · <kbd>G</kbd> tirar palomitas · <kbd>Esc</kbd> para soltar el ratón'}
let helpT=0;
function showHelp(){const h=$('xhelp');h.innerHTML=helpText();h.classList.remove('gone');clearTimeout(helpT);helpT=setTimeout(()=>h.classList.add('gone'),9000)}
/* ---- avisos contextuales: aparecen al usar una tienda o un puesto y se desvanecen solos ---- */
let hintHold=0;
const K=k=>touch?'':'<kbd>'+k+'</kbd>';
const SHOP_HINTS={
  booth:()=>'🎟️ <b>Taquilla</b> · cambia 💵 por tickets · con un ticket pides palomitas, un sobre de cromos o una tirada en la ruleta',
  popcorn:()=>'🍿 <b>Palomitas</b> · 1 🎟️ el cubo · '+(touch?'mira hacia abajo para verlas · botón «Tirar palomitas» para soltarlas':'mira hacia abajo para verlas · '+K('G')+' para tirarlas al suelo'),
  slot:()=>'🎰 <b>Ruleta Optix</b> · 1 🎟️ por tirada · pareja = +1 $ · tres iguales = +6 $',
  vending:()=>'🃏 <b>Cromos</b> · 1 🎟️ = 1 sobre · los cromos van a tu álbum (lo abres desde la taquilla)',
  board:()=>'📌 <b>Tablón de los fans</b> · lee lo que dejan otros y escribe tu mensaje',
};
const ZM_HINTS={
  arma:()=>touch?'🔫 Botón rojo para disparar · recarga automática':'🔫 Clic para disparar · '+K('R')+' recargar · '+K('Q')+' cambiar de arma',
  laser:()=>'🔴 La mira láser va en todas tus armas: el punto rojo marca dónde impactas',
  tactica:()=>touch?'🔦 La carabina lleva linterna: se enciende sola en las zonas oscuras':'🔦 '+K('F')+' enciende y apaga la linterna de la carabina',
  elixir:()=>'🧪 Aguantas el doble de golpes hasta que mueras',
  mejora:()=>'✨ El arma que llevas ahora hace el doble de daño',
  box:()=>'🎁 La caja da un arma al azar · '+(touch?'tócala':'pulsa '+K('E'))+' cuando se abra para cogerla',
  zone:()=>'🚪 Zona nueva abierta: más estaciones dentro, y más sitios por donde entran ellos'};
function ctxHint(html,secs){if(!html||mode!=='explore')return;const h=$('xhelp');h.innerHTML=html;h.classList.remove('gone');clearTimeout(helpT);hintHold=performance.now()+2500;helpT=setTimeout(()=>h.classList.add('gone'),(secs||7)*1000)}
/* el aviso de «haz clic para mirar» también se va solo y vuelve cada vez que sueltas el ratón */
{let lt=0;const lm=$('lockMsg');new MutationObserver(()=>{const un=!document.body.classList.contains('locked');if(un&&!lm.dataset.un){lm.classList.remove('gone');clearTimeout(lt);lt=setTimeout(()=>lm.classList.add('gone'),6000)}lm.dataset.un=un?'1':''}).observe(document.body,{attributes:true,attributeFilter:['class']})}
function setExploreUI(on){document.body.classList.toggle('exploring',on);const b=$('exploreBtn');b.textContent=on?'Salir de explorar':'Explorar';b.setAttribute('aria-pressed',String(on))}
