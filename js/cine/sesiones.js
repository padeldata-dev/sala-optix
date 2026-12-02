/* Cartelera viva: cada 20 minutos hay una sesión en la sala de cine, igual para todo el mundo (sale del reloj, no de un servidor).
   Si estás en la sala cuando empieza, arranca sola; si entras con la sesión ya empezada, te unes por donde va.
   Así, quien esté conectado a la vez ve lo mismo al mismo tiempo. */
const SES={per:20*60,aviso:60,i:-1,avisado:-1,empezado:-1,skip:-1,seekAt:0,boxT:0};
/* la peli de la sesión i: siempre la misma para todos, sin repetir la de la sesión anterior */
function sesFilm(i){const n=FILMS.length,h=k=>(Math.imul(k^0x9e3779b9,2654435761)>>>0)%n;let a=h(i);if(a===h(i-1))a=(a+1)%n;return FILMS[a]}
function sesInfo(t){t=t??Date.now()/1000;const i=Math.floor(t/SES.per),f=sesFilm(i),start=i*SES.per,dur=(f.dur||120)+4;
  return{i,f,start,run:t-start<dur,el:t-start,next:{i:i+1,f:sesFilm(i+1),start:start+SES.per}}}
const sesHora=s=>new Date(s*1000).toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'});
const sesFalta=s=>{const d=Math.max(0,Math.round(s-Date.now()/1000)),m=Math.floor(d/60),x=d%60;return m?`${m} min${x&&m<5?' '+x+' s':''}`:`${x} s`};
/* ¿estás dentro de la sala de cine, sin una peli puesta? */
function sesEnSala(){return mode==='idle'||(mode==='explore'&&exploreOn&&P.z<BACK-.2&&!ofIn&&!mkIn&&!BSM.below&&ZM.state!=='on')}
function sesUnirse(S,mitad){if(SES.skip===S.i)return;SES.empezado=S.i;SES.seekAt=mitad?S.start+3+TEL_LEAD:0;
  toast(mitad?`🎬 Sesión en curso: «${S.f.full}». Te unes por donde va`:`🎬 Empieza la sesión de las ${sesHora(S.start)}: «${S.f.full}»`,3500);play(S.f);SES.sesion=S.i}
function sesUpdate(){const now=Date.now()/1000;if(now-SES.boxT<1)return;SES.boxT=now;const S=sesInfo(now);
  /* aviso un minuto antes, estés donde estés (menos en plena partida de zombis o en el tren) */
  const N=S.next;if(N.start-now<=SES.aviso&&SES.avisado!==N.i&&mode!=='tren'&&ZM.state!=='on'&&mode!=='play'){SES.avisado=N.i;
    toast(`📢 En 1 minuto, sesión en la sala de cine: «${N.f.full}»`,4500);if(AU.on){SFX.tone(784,.35,.05,'triangle');SFX.tone(1047,.5,.05,'triangle',0,.18)}}
  /* empieza: si estás en la sala, arranca; si entras con la sesión empezada (y queda rato), te unes */
  if(S.run&&SES.empezado!==S.i&&sesEnSala()){if(S.el<8)sesUnirse(S,false);else if(S.el<(S.f.dur||120)-15)sesUnirse(S,true)}
  /* la marquesina del vestíbulo alterna su nombre con la sesión (solo se redibuja si estás cerca y cambia) */
  if(typeof mqText!=='undefined'&&curPos.z>LZ0-16){const alt=Math.floor(now/8)%2;const t=alt?(S.run?'AHORA EN LA SALA · '+S.f.full:'SESIÓN '+sesHora(N.start)+' · '+N.f.full).toUpperCase():'UNIVERSO OPTIX · '+FILMS.length+' PROYECCIONES';mqText.userData.setText(t)}
  if(!$('menu').classList.contains('open')&&SES.drawn)return;sesBox(S)}
/* recuadro de la cartelera: la sesión de ahora o la próxima, con cuenta atrás y cuánta gente hay conectada */
function sesBox(S){const b=$('sesBox');if(!b)return;SES.drawn=true;S=S||sesInfo();const now=Date.now()/1000,N=S.next;
  const gente=(PRES&&PRES.count>1)?` · ${PRES.count} personas conectadas ahora`:'';
  b.querySelector('.sesT').textContent=S.run?`Ahora en la sala · ${sesHora(S.start)}`:`Próxima sesión · ${sesHora(N.start)}`;
  b.querySelector('.sesF').textContent=(S.run?S.f:N.f).full;
  b.querySelector('.sesS').textContent=(S.run?'Se puede entrar con la sesión empezada':`Empieza en ${sesFalta(N.start)}`)+gente;}
/* si sales de la sala a mitad de sesión, no te vuelve a meter en la misma */
function sesSalir(){if(SES.sesion!=null){SES.skip=SES.sesion;SES.sesion=null}}
