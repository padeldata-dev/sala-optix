/* Mapa: plano del universo con viaje rápido. */
/* ---------- MAPA: plano del universo con viaje rápido ---------- */
const MAP={open:false,t:0,hit:[]};
function mapSeenBase(){try{return!!localStorage.getItem('optix-sotano')}catch(e){return false}}
function mapToggle(on){const was=MAP.open;MAP.open=on===undefined?!MAP.open:on;if(MAP.open)try{GUIA.map=true}catch(e){}if(was!==MAP.open)SFX.paper();if(MAP.open)track('mapa');$('mapP').hidden=!MAP.open;$('mapBtn').setAttribute('aria-pressed',String(MAP.open));if(MAP.open)drawMap()}
function mapLeaveZones(){if(ofIn){ofIn=false;ofG.visible=false}if(mkIn)mkIn=false;if(BSM.below){BSM.below=false;basementMood(false)}}
function mapGo(dest){if(ZM.state==='on'){toast('🔒 ¡No hay escapatoria! La reja está echada: de aquí solo se sale muerto');return}
  mapToggle(false);
  if(dest.fn){mapLeaveZones();dest.fn();return}
  mkFade(()=>{mapLeaveZones();if(!exploreOn)startExplore();P.x=dest.x;P.z=dest.z;P.y=floorAt(dest.z);P.yaw=dest.yaw||0;P.pitch=0;P.vx=P.vz=0},dest.name)}
function drawMap(){const c=$('mapC'),dpr=Math.min(2,devicePixelRatio||1),Wc=c.clientWidth,Hc=c.clientHeight;if(!Wc)return;
  if(c.width!==Wc*dpr){c.width=Wc*dpr;c.height=Hc*dpr}const x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,Wc,Hc);
  const z0=FRONT-1,z1=LZ1+1,k=Math.min((Hc-16)/(z1-z0),(Wc*.5)/(LW+2)),cx=Wc/2,mz=z=>8+(z-z0)*k,mx=X=>cx+X*k;MAP.hit=[];
  const box=(x0,z0_,x1,z1_,fill,stroke,label,dest,col)=>{const a=mx(Math.min(x0,x1)),b=mz(Math.min(z0_,z1_)),w=Math.abs(x1-x0)*k,h=Math.abs(z1_-z0_)*k;
    x.fillStyle=fill;x.fillRect(a,b,w,h);x.strokeStyle=stroke;x.lineWidth=1;x.strokeRect(a+.5,b+.5,w-1,h-1);
    if(label){x.fillStyle=col||'#f3ead8';x.font='600 10px "Instrument Sans",system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';const ls=label.split('\n');ls.forEach((l,i)=>x.fillText(l,a+w/2,b+h/2+(i-(ls.length-1)/2)*11,w+30))}
    if(dest){if(!dest.name){const l=(label||'Pasillo').replace('\n',' ');dest.name=l===l.toUpperCase()?l[0]+l.slice(1).toLowerCase():l}MAP.hit.push({a,b,w,h,dest})}};
  /* sala, pasillo, salas, vestíbulo */
  box(-W/2,FRONT,W/2,BACK,'rgba(120,10,25,.55)','rgba(255,80,100,.6)','SALA DE CINE',{x:0,z:BACK-2.5,yaw:0});
  x.fillStyle='rgba(255,255,255,.75)';x.fillRect(mx(-SW/2),mz(FRONT)+2,SW*k,2);
  box(-CW/2,BACK,CW/2,LZ0,'rgba(80,20,30,.55)','rgba(255,255,255,.18)','',{x:0,z:(BACK+LZ0)/2,yaw:0});
  ROOMS.forEach(r=>{const xa=r.s*CW/2,xb=r.s*(CW/2+ROOM_D);const nm=r.saga.replace('Hermanos ','H. ').replace('Eucaristía','Euc.').replace('El Triángulo','Triáng.');
    box(xa,r.z0,xb,r.z0+ROOM_LEN,'rgba(20,20,30,.7)',r.neon,nm.split(' ').length>1&&nm.length>10?nm.replace(' ','\n'):nm,{name:r.saga,x:r.s*(CW/2+1.4),z:r.z0+(DOOR_V0+DOOR_V1)/2,yaw:r.s>0?-Math.PI/2:Math.PI/2},r.neon)});
  box(-LW/2,LZ0,LW/2,LZ1,'rgba(90,20,30,.55)','rgba(255,200,120,.45)','VESTÍBULO',{x:0,z:LZ0+8,yaw:0});
  /* zonas aparte: oficinas (por las salidas del cine), rodaje (puerta del vestíbulo) y sótano */
  const side=(x0,y0,w,h,title,sub,col,dest)=>{x.fillStyle='rgba(15,15,20,.85)';x.fillRect(x0,y0,w,h);x.strokeStyle=col;x.strokeRect(x0+.5,y0+.5,w-1,h-1);
    x.fillStyle=col;x.font='700 10px "Instrument Sans",system-ui,sans-serif';x.textAlign='center';x.fillText(title,x0+w/2,y0+h/2-5,w-6);x.fillStyle='rgba(243,234,216,.6)';x.font='500 9px "Instrument Sans",system-ui,sans-serif';x.fillText(sub,x0+w/2,y0+h/2+8,w-6);
    MAP.hit.push({a:x0,b:y0,w,h,dest})};
  const sw=Math.max(56,(Wc-(LW+2)*k)/2-10);
  side(4,mz(FRONT+2),sw,46,'OFICINAS','por las salidas','#ff5a6a',{fn:()=>enterOffice(-1)});
  x.strokeStyle='rgba(255,90,106,.5)';x.setLineDash([3,3]);x.beginPath();x.moveTo(4+sw,mz(FRONT+2)+23);x.lineTo(mx(-W/2),mz(-10));x.stroke();x.setLineDash([]);
  side(Wc-4-sw,mz(LZ0+3),sw,46,'RODAJE','detrás de las cámaras','#ffb347',{fn:()=>enterMaking()});
  x.strokeStyle='rgba(255,179,71,.5)';x.setLineDash([3,3]);x.beginPath();x.moveTo(Wc-4-sw,mz(LZ0+3)+23);x.lineTo(mx(LW/2),mz(LZ0+1.6));x.stroke();x.setLineDash([]);
  if(mapSeenBase())side(Wc-4-sw,mz(LZ0+3)+54,sw,40,'SÓTANO','bajo el vestíbulo','#9aff7a',BSM.open?{fn:()=>enterBasement()}:{x:0,z:LZ1-1.5,yaw:Math.PI});
  else{x.fillStyle='rgba(243,234,216,.35)';x.font='700 12px "Instrument Sans",system-ui,sans-serif';x.textAlign='center';x.fillText('?',mx(0),mz(LZ1)-6)}
  /* tú */
  let px=P.x,pz=P.z,inside=null;if(mode!=='explore'){px=curPos.x;pz=curPos.z}
  if(ofIn)inside=[4,mz(FRONT+2),sw,46,(px-OX)/OW,(pz-OZ)/OD];else if(mkIn)inside=[Wc-4-sw,mz(LZ0+3),sw,46,(px-MX)/MW,(pz-MZ)/MD];else if(BSM.below)inside=[Wc-4-sw,mz(LZ0+3)+54,sw,40,0,0];
  let dx,dy;if(inside){dx=inside[0]+inside[2]/2+inside[4]*inside[2]*.8;dy=inside[1]+inside[3]/2+inside[5]*inside[3]*.8}else{dx=mx(px);dy=mz(pz)}
  const yaw=mode==='explore'?P.yaw:0,t=performance.now()/1000;x.save();x.translate(dx,dy);x.rotate(-yaw);
  x.fillStyle='rgba(255,255,255,'+(.25+.2*Math.sin(t*5))+')';x.beginPath();x.arc(0,0,9,0,7);x.fill();
  x.fillStyle='#fff';x.beginPath();x.moveTo(0,-7);x.lineTo(5,5);x.lineTo(0,2.5);x.lineTo(-5,5);x.closePath();x.fill();x.restore()}
function updateMap(t){if(!MAP.open)return;if(t-MAP.t>.12){MAP.t=t;drawMap()}}
