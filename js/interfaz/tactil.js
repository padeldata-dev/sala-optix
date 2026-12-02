/* Controles táctiles: joystick y mirar. */
/* táctil: joystick a la izquierda, mirar a la derecha, tocar para elegir */
const joyEl=$('joy'),knob=$('knob'),joy={x:0,y:0},jo={x:0,y:0};let joyId=null,lookId=null,lookLast=null,tapStart=null;
canvas.addEventListener('pointerdown',e=>{
  if(mode!=='explore'||menuOpen)return;
  if(e.pointerType==='mouse'){if(!locked){requestLock();mouseLook={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY};try{canvas.setPointerCapture(e.pointerId)}catch(err){}}return}
  if(joyId===null&&e.clientX<innerWidth*.45){joyId=e.pointerId;jo.x=e.clientX;jo.y=e.clientY;joyEl.style.left=jo.x+'px';joyEl.style.top=jo.y+'px';joyEl.classList.add('on');knob.style.transform='translate(-50%,-50%)'}
  else if(lookId===null){lookId=e.pointerId;lookLast={x:e.clientX,y:e.clientY};tapStart={x:e.clientX,y:e.clientY,t:performance.now()}}
  try{canvas.setPointerCapture(e.pointerId)}catch(err){}
});
canvas.addEventListener('pointermove',e=>{
  if(mode!=='explore')return;
  if(e.pointerType==='mouse'){if(mouseLook&&!locked){pend.x+=e.clientX-mouseLook.x;pend.y+=e.clientY-mouseLook.y;mouseLook.x=e.clientX;mouseLook.y=e.clientY}return}
  if(e.pointerId===joyId){let dx=e.clientX-jo.x,dy=e.clientY-jo.y;const m=Math.hypot(dx,dy),RR=50;if(m>RR){dx*=RR/m;dy*=RR/m}joy.x=dx/RR;joy.y=dy/RR;knob.style.transform=`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px))`}
  else if(e.pointerId===lookId){P.yaw-=(e.clientX-lookLast.x)*.0055;P.pitch=Math.max(-1.2,Math.min(1.2,P.pitch-(e.clientY-lookLast.y)*.0045));lookLast={x:e.clientX,y:e.clientY}}
});
canvas.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse'||!mouseLook)return;const m=mouseLook;mouseLook=null;
  if(ZM.armed)return;if(mode==='explore'&&!locked&&lockFail&&Math.hypot(e.clientX-m.x0,e.clientY-m.y0)<6&&aimTarget)interactWith(aimTarget)});
const endTouch=e=>{
  if(e.pointerId===joyId){joyId=null;joy.x=joy.y=0;joyEl.classList.remove('on')}
  if(e.pointerId===lookId){lookId=null;if(mode==='explore'&&!ZM.armed&&tapStart&&e.type==='pointerup'&&Math.hypot(e.clientX-tapStart.x,e.clientY-tapStart.y)<10&&performance.now()-tapStart.t<350)interactWith(pickExplore(e.clientX,e.clientY)||aimTarget);tapStart=null}
};
canvas.addEventListener('pointerup',endTouch);canvas.addEventListener('pointercancel',endTouch);
$('exploreBtn').addEventListener('click',()=>exploreOn?stopExplore():startExplore());
$('exploreBtn2').addEventListener('click',startExplore);$('tourBtn').addEventListener('click',tourStart);$('mapBtn').addEventListener('click',()=>{if(!MAP.open&&document.exitPointerLock&&document.pointerLockElement)document.exitPointerLock();mapToggle()});$('mapX').addEventListener('click',()=>mapToggle(false));$('popDrop').addEventListener('click',dropPop);$('mapShare').addEventListener('click',sharePlace);
$('mapC').addEventListener('pointerdown',e=>{const r=e.currentTarget.getBoundingClientRect(),X=e.clientX-r.left,Y=e.clientY-r.top;for(let i=MAP.hit.length-1;i>=0;i--){const h=MAP.hit[i];if(X>=h.a&&X<=h.a+h.w&&Y>=h.b&&Y<=h.b+h.h){mapGo(h.dest);return}}});$('tourSkip').addEventListener('click',tourStop);addEventListener('keydown',e=>{if(TOUR.on&&e.key==='Escape')tourStop()});$('exploreBtn3').addEventListener('click',startExplore);

function resize(){
  const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;
  if(composer){composer.setSize(w,h);grade.uniforms.uRes.value.set(w*renderer.getPixelRatio(),h*renderer.getPixelRatio());
    if(bokeh){bokeh.renderTargetDepth.setSize(w*renderer.getPixelRatio(),h*renderer.getPixelRatio());bokeh.uniforms.aspect.value=w/h}}
  camera.fov=camera.userData.fov0=camera.aspect<.8?74:camera.aspect<1.2?64:55;camera.updateProjectionMatrix();
}
addEventListener('resize',resize);resize();

const clock=new THREE.Clock();let goodRuns=0,badRuns=0,lastRaise=-99,noRaise=false,fpsWall=0,lastDrop=-99,lastTier=-99,first=true,fpsAcc=0,fpsN=0,oePrev=0,stepAcc=0,stepAlt=false;const fixedRes=/[?&]hq\b/.test(location.search);
