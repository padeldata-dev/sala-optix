/* Vestíbulo: tragaperras, tablón de los fans, pasillo en obras y fotomatón. */
/* ---- tragaperras: tira de la palanca y la máquina elige qué película se proyecta ---- */
const slotG=new THREE.Group();slotG.position.set(-(LW/2-.5),FY,LZ0+6.0);slotG.rotation.y=Math.PI/2;scene.add(slotG);
const lacq=new THREE.MeshStandardMaterial({color:0x9a0f1e,roughness:.3,metalness:.25});
const sBase=new THREE.Mesh(RBox(.86,1.0,.7,.06),lacq);sBase.position.y=.5;slotG.add(sBase);
const sHead=new THREE.Mesh(RBox(.86,.95,.56,.06),lacq);sHead.position.set(0,1.47,-.07);slotG.add(sHead);
const sCrown=new THREE.Mesh(RBox(.92,.3,.6,.08),new THREE.MeshStandardMaterial({color:0x1a0a0c,roughness:.4,metalness:.3}));sCrown.position.set(0,2.09,-.07);slotG.add(sCrown);
const sCrownT=new THREE.Mesh(new THREE.BoxGeometry(.96,.03,.64),brassMat);sCrownT.position.set(0,2.255,-.07);slotG.add(sCrownT);
const sTrim=new THREE.Mesh(new THREE.BoxGeometry(.9,.05,.74),brassMat);sTrim.position.y=1.0;slotG.add(sTrim);
const sTray=new THREE.Mesh(new THREE.BoxGeometry(.5,.12,.16),brassMat);sTray.position.set(0,.3,.38);slotG.add(sTray);
const sFrame=new THREE.Mesh(new THREE.BoxGeometry(.72,.42,.03),brassMat);sFrame.position.set(0,1.42,.215);slotG.add(sFrame);
const sWin=new THREE.Mesh(new THREE.PlaneGeometry(.66,.36),new THREE.MeshBasicMaterial({color:0x050203}));sWin.position.set(0,1.42,.232);slotG.add(sWin);
/* tira de carteles para los rodillos */
const RN=FILMS.length,CELL=186,stripC=document.createElement('canvas');stripC.width=128;stripC.height=2048;
const sx2=stripC.getContext('2d');const stripImgs=FILMS.map(()=>null);
function drawStrip(){sx2.fillStyle='#f3ebdc';sx2.fillRect(0,0,128,2048);
  FILMS.forEach((f,i)=>{const y=i*2048/RN,h=2048/RN,im=stripImgs[i];sx2.fillStyle='#1a0a0c';sx2.fillRect(6,y+5,116,h-10);
    if(im){const ar=im.width/im.height,tw=116,th=h-10;let sw=im.width,sh=im.height,ox=0,oy=0;if(ar>tw/th){sw=im.height*tw/th;ox=(im.width-sw)/2}else{sh=im.width*th/tw;oy=(im.height-sh)/2}sx2.drawImage(im,ox,oy,sw,sh,6,y+5,tw,th)}
    else{sx2.fillStyle='#f3ebdc';sx2.font='800 20px "Big Shoulders Display",Impact,sans-serif';sx2.textAlign='center';sx2.fillText(f.title.slice(0,12),64,y+h/2)}});
  reels.forEach(r=>r.tex.needsUpdate=true)}
const reels=[];const REP=1.2/RN;
for(let k=0;k<3;k++){const tex=new THREE.CanvasTexture(stripC);tex.encoding=THREE.sRGBEncoding;tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(1,REP);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(.19,.34),new THREE.MeshBasicMaterial({map:tex,toneMapped:false}));m.material.color.setScalar(.92);m.position.set((k-1)*.215,1.42,.235);slotG.add(m);
  reels.push({mesh:m,tex,p:Math.floor(Math.random()*RN),v:0,st:0,from:0,to:0,t0:0,dur:0,last:0})}
const shadeT=canvasTex(64,(x,s)=>{const g=x.createLinearGradient(0,0,0,s);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(.28,'rgba(0,0,0,0)');g.addColorStop(.72,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.85)');x.fillStyle=g;x.fillRect(0,0,s,s)});
const sShade=new THREE.Mesh(new THREE.PlaneGeometry(.66,.36),new THREE.MeshBasicMaterial({map:shadeT,transparent:true,depthWrite:false}));sShade.position.set(0,1.42,.237);slotG.add(sShade);
const payline=new THREE.Mesh(new THREE.PlaneGeometry(.68,.008),new THREE.MeshBasicMaterial({color:0xff3346,toneMapped:false,transparent:true,opacity:.75}));payline.material.color.setRGB(2,.4,.5);payline.position.set(0,1.42,.238);slotG.add(payline);
FILMS.forEach((f,i)=>{const im=new Image();im.onload=()=>{stripImgs[i]=im;drawStrip()};im.src=f.poster});drawStrip();
/* rótulo y bombillas */
const sSign=neonSign('RULETA OPTIX',.78,.2,'#ffd23a','rgba(255,200,40,.55)');sSign.position.set(0,2.09,.235);slotG.add(sSign);
const sHint=canvasTex(256,(x,w)=>{x.fillStyle='#f3ebdc';x.fillRect(0,0,w,w);x.fillStyle='#9a0f1e';x.textAlign='center';x.textBaseline='middle';x.font='900 40px "Big Shoulders Display",Impact,sans-serif';x.fillText('TIRA DE LA',w/2,w*.36);x.fillText('PALANCA',w/2,w*.62)});
const sPlate=new THREE.Mesh(new THREE.PlaneGeometry(.34,.11),new THREE.MeshBasicMaterial({map:sHint,toneMapped:false}));sPlate.material.map.repeat.set(1,.52);sPlate.material.map.offset.set(0,.23);sPlate.material.color.setScalar(.85);sPlate.position.set(0,1.1,.233);slotG.add(sPlate);
const SB=[];for(let i=0;i<9;i++)SB.push([-.36+i*.09,1.97]);for(let i=1;i<5;i++)SB.push([.4,1.97-i*.2]);for(let i=1;i<5;i++)SB.push([-.4,1.97-i*.2]);
const sBulbs=new THREE.InstancedMesh(new THREE.SphereGeometry(.018,8,6),new THREE.MeshBasicMaterial({toneMapped:false}),SB.length);
SB.forEach(([x,y],i)=>{d.position.set(x,y,.22);d.rotation.set(0,0,0);d.scale.setScalar(1);d.updateMatrix();sBulbs.setMatrixAt(i,d.matrix);sBulbs.setColorAt(i,new THREE.Color(2,1.6,1))});slotG.add(sBulbs);
/* palanca */
const lever=new THREE.Group();lever.position.set(.47,1.3,0);slotG.add(lever);
const lBoss=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.08,18),brassMat);lBoss.rotation.z=Math.PI/2;lever.add(lBoss);
const lArm=new THREE.Mesh(new THREE.CylinderGeometry(.016,.016,.5,10),brassMat);lArm.position.set(.05,.25,0);lever.add(lArm);
const lBall=new THREE.Mesh(new THREE.SphereGeometry(.055,18,14),new THREE.MeshStandardMaterial({color:0xd8122a,roughness:.25,metalness:.1,emissive:0x2a0004}));lBall.position.set(.05,.52,0);lever.add(lBall);
[sBase,sHead,sWin,sShade,lBall,lArm,sPlate].forEach(o=>{o.userData.action='slot';lobbyTargets.push(o)});
const SLOT_POS=new THREE.Vector3();sWin.getWorldPosition(SLOT_POS);
/* tragaperras Optix (modelo de Fran): se usa el mueble; los rodillos con carteles, la palanca, el rótulo y las bombillas siguen siendo los de la web */
model('media/models/tragaperras-optix.glb',{parent:slotG,x:0,y:0,z:0,cx:0,cz:0,h:2.047,near:30,onload:g=>{
  const drop=/^(rodillo|aro_rodillo|simbolo|eje_palanca|bola_palanca)/;
  g.traverse(o=>{if(!o.isMesh)return;if(drop.test(o.name)){o.visible=false;return}
    if(!o.geometry.attributes.normal){const n=o.geometry.index?o.geometry.toNonIndexed():o.geometry;n.computeVertexNormals();o.geometry=n}
    if(/^medallon/.test(o.name)){o.geometry.computeBoundingBox();const c=o.geometry.boundingBox.getCenter(new THREE.Vector3());o.geometry.translate(-c.x,-c.y,-c.z);o.geometry.rotateY(Math.PI/2);o.geometry.translate(c.x+(c.x>0?-.01:.01),c.y,0)}
    o.userData.action='slot';lobbyTargets.push(o)});
  [sBase,sHead,sCrown,sCrownT,sTrim,sTray,sFrame,sPlate].forEach(o=>{o.visible=false;const i=lobbyTargets.indexOf(o);if(i>=0)lobbyTargets.splice(i,1)});
  /* la ventana de los rodillos del modelo: más alta y adelantada */
  sWin.position.set(0,1.32,.401);sWin.scale.set(.98,1.78,1);
  reels.forEach((r,k)=>{const m=r.mesh;m.position.set((k-1)*.215,1.32,.404);m.scale.set(1.02,1.75,1)});
  sShade.position.set(0,1.32,.407);sShade.scale.set(.98,1.78,1);payline.position.set(0,1.32,.409);payline.scale.set(.95,1,1);
  sSign.position.set(0,1.91,.385);sSign.scale.setScalar(1.05);
  SB.length=0;for(let i=0;i<9;i++)SB.push([-.32+i*.08,1.745,.34]);for(let i=0;i<4;i++){SB.push([.405,1.6-i*.2,.41]);SB.push([-.405,1.6-i*.2,.41])}
  SB.forEach(([x,y,z],i)=>{d.position.set(x,y,z);d.rotation.set(0,0,0);d.scale.setScalar(1);d.updateMatrix();sBulbs.setMatrixAt(i,d.matrix)});sBulbs.count=SB.length;sBulbs.instanceMatrix.needsUpdate=true;
  glbMerge(g,'slot');sWin.getWorldPosition(SLOT_POS)}});
let slotSpin=false,slotPullT=-9,slotWin=null,slotWinT=-9;const sCol=new THREE.Color();
function slotDing(){if(!AU.on)return;const c=AU.ctx,t0=c.currentTime;
  [0,.16,.32,.6].forEach((dt,j)=>{[[1,1],[2.76,.25],[5.4,.08]].forEach(([r,a])=>{const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=(j===3?2093:[1046.5,1318.5,1568][j])*r;
    g.gain.setValueAtTime(0,t0+dt);g.gain.linearRampToValueAtTime(.12*a,t0+dt+.005);g.gain.exponentialRampToValueAtTime(.0001,t0+dt+(j===3?1.6:.5));o.connect(g).connect(AU.master);o.start(t0+dt);o.stop(t0+dt+1.7)})})}
let slotRes='none';
function slotPull(){
  if(slotSpin)return;if(!spendTicket('Una tirada'))return;const t=clock.elapsedTime;slotSpin=true;slotPullT=t;
  const a=Math.floor(Math.random()*RN),other=()=>{let b;do{b=Math.floor(Math.random()*RN)}while(b===a);return b},q=Math.random();
  let tg;if(q<.08){slotRes='jack';tg=[a,a,a]}else if(q<.28){slotRes='pair';const b=other(),k=Math.floor(Math.random()*3);tg=[a,a,a];tg[k]=b}
  else{slotRes='none';let b=other(),c;do{c=Math.floor(Math.random()*RN)}while(c===a||c===b);tg=[a,b,c]}
  slotWin=FILMS[a];
  reels.forEach((r,k)=>{r.target=tg[k];r.st=1;r.v=9+k*1.5+Math.random()*2;r.stopAt=t+1.3+k*.6+Math.random()*.15});
  if(AU.on){noiseHit(180,'lowpass',.25,.6);noiseHit(900,'bandpass',.12,.35)}
}
function updateSlot(t,dt){
  /* palanca: baja y vuelve con un pequeño rebote */
  const e=t-slotPullT;lever.rotation.x=e<.18?(e/.18)*1.05:e<.8?1.05*Math.exp(-(e-.18)*6)*Math.cos((e-.18)*9):0;
  let allStop=true;
  reels.forEach((r,k)=>{
    if(r.st===1){r.p+=r.v*dt;allStop=false;
      if(t>=r.stopAt){const tgt=r.target;let to=Math.ceil(r.p)+2;to+=((tgt-to)%RN+RN)%RN;r.st=2;r.from=r.p;r.to=to;r.t0=t;r.dur=.55+(to-r.p)*.02}}
    else if(r.st===2){allStop=false;const q=Math.min(1,(t-r.t0)/r.dur),c1=1.6,ease=1+(c1+1)*Math.pow(q-1,3)+c1*Math.pow(q-1,2);r.p=r.from+(r.to-r.from)*ease;
      if(q>=1){r.p=r.to;r.st=0;if(AU.on)noiseHit(260,'lowpass',.12,.5)}}
    const cell=Math.floor(r.p);if(cell!==r.last){r.last=cell;if(r.st&&AU.on&&Math.random()<.6)noiseHit(3200,'bandpass',.018,.12)}
    const pm=((r.p%RN)+RN)%RN;r.tex.offset.y=1-(pm+.5)/RN-REP/2});
  if(slotSpin&&allStop){slotSpin=false;const f=slotWin;
    if(slotRes==='jack'){slotWinT=t;slotDing();addDollars(6);toast(`🎰 ¡PREMIO GORDO! Tres ${f.full}: +6 $`)}
    else if(slotRes==='pair'){slotWinT=t-2;addDollars(1);if(AU.on)noiseHit(2600,'bandpass',.25,.2);toast('🎰 ¡Pareja! +1 $')}
    else toast('🎰 Sin premio esta vez… ¡Prueba otra vez!')}
  /* bombillas: persecución mientras gira, parpadeo al ganar, suave en reposo */
  const win=t-slotWinT<3.5;
  for(let i=0;i<SB.length;i++){let k;if(slotSpin)k=((i+Math.floor(t*14))%3===0)?1:.15;else if(win)k=Math.floor(t*8)%2?1:.1;else k=.55+.45*Math.sin(t*2+i*.7);
    sBulbs.setColorAt(i,sCol.setRGB(2.2*k,1.7*k,1.0*k))}
  sBulbs.instanceColor.needsUpdate=true;payline.material.opacity=win&&Math.floor(t*8)%2?1:.75;
}

/* ---- tablón de los fans: corcho en la pared derecha con las últimas notas ---- */
const TB={list:[],loaded:false,err:false,admin:null};
try{const m=location.search.match(/[?&]admin=([\w-]{10,})/);if(m){sessionStorage.setItem('tb-admin',m[1]);const u=new URL(location.href);u.searchParams.delete('admin');history.replaceState(null,'',u.pathname+u.search+u.hash)}TB.admin=sessionStorage.getItem('tb-admin')}catch(e){}
const boardC=document.createElement('canvas');boardC.width=1024;boardC.height=672;
const boardTex=new THREE.CanvasTexture(boardC);boardTex.encoding=THREE.sRGBEncoding;boardTex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
const boardG=new THREE.Group();boardG.position.set(LW/2-.05,FY+2.15,LZ0+2.7);boardG.rotation.y=-Math.PI/2;scene.add(boardG);
const boardFr=new THREE.Mesh(new THREE.BoxGeometry(2.42,1.62,.06),woodMat);boardFr.position.z=-.02;boardG.add(boardFr);
const boardM=new THREE.Mesh(new THREE.PlaneGeometry(2.3,1.51),new THREE.MeshBasicMaterial({map:boardTex,toneMapped:false}));boardM.material.color.setScalar(.88);boardM.position.z=.012;boardG.add(boardM);
const boardSh=new THREE.Mesh(new THREE.PlaneGeometry(2.9,2.1),new THREE.MeshBasicMaterial({color:0,map:softRect,transparent:true,opacity:.6,depthWrite:false}));boardSh.position.set(.03,-.08,-.06);boardG.add(boardSh);
boardM.userData.action='board';lobbyTargets.push(boardM);boardFr.userData.action='board';lobbyTargets.push(boardFr);
function tbAgo(ms){const s=(Date.now()-ms)/1000;if(s<60)return 'ahora mismo';const m=s/60;if(m<60)return `hace ${Math.floor(m)} min`;const h=m/60;if(h<24)return `hace ${Math.floor(h)} h`;const d=Math.floor(h/24);if(d<7)return d===1?'ayer':`hace ${d} días`;return new Date(ms).toLocaleDateString('es-ES',{day:'numeric',month:'short',year:'numeric'})}
function wrapLines(x,text,maxW,maxL){const words=text.replace(/\s+/g,' ').split(' '),out=[];let line='';
  for(const w of words){const t=line?line+' '+w:w;if(x.measureText(t).width<=maxW){line=t;continue}if(line)out.push(line);line=w;while(x.measureText(line).width>maxW&&line.length>1){let k=line.length;while(k>1&&x.measureText(line.slice(0,k)).width>maxW)k--;out.push(line.slice(0,k));line=line.slice(k)}if(out.length>=maxL)break}
  if(out.length<maxL&&line)out.push(line);if(out.length>maxL)out.length=maxL;
  const full=out.join(' ').length<text.replace(/\s+/g,' ').length;if(full&&out.length){let l=out[out.length-1];while(l&&x.measureText(l+'…').width>maxW)l=l.slice(0,-1);out[out.length-1]=l+'…'}return out}
/* el corcho se dibuja una vez y se reutiliza en cada actualización del tablón (misma secuencia aleatoria después) */
let boardBg=null,boardSd=0;
function drawBoard(){const x=boardC.getContext('2d'),W=1024,H=672;let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  if(!boardBg){boardBg=document.createElement('canvas');boardBg.width=W;boardBg.height=H;const b=boardBg.getContext('2d');
    b.fillStyle='#b4824f';b.fillRect(0,0,W,H);
    for(let i=0;i<5200;i++){const v=rnd();b.fillStyle=v<.5?`rgba(90,52,22,${.12+rnd()*.25})`:`rgba(235,196,140,${.1+rnd()*.2})`;b.fillRect(rnd()*W,rnd()*H,1+rnd()*3,1+rnd()*3)}boardSd=sd}
  else sd=boardSd;
  x.drawImage(boardBg,0,0);
  x.fillStyle='#1a0a0c';x.fillRect(0,0,W,88);x.textAlign='center';x.textBaseline='middle';
  x.font='900 58px "Big Shoulders Display",Impact,sans-serif';x.shadowColor='#ff2b3d';x.shadowBlur=18;x.fillStyle='#ff5c68';x.fillText('TABLÓN DE LOS FANS',W/2,46);x.shadowBlur=0;
  const notes=TB.list.slice(0,6),cols=['#fff4a8','#ffd5df','#d5ecff','#dcf7cb','#ffe0bd','#eadcff'];
  if(!notes.length){x.save();x.translate(W/2,H/2+36);x.rotate(-.03);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(-300+8,-150+10,600,300);x.fillStyle='#fff4a8';x.fillRect(-300,-150,600,300);
    x.fillStyle='#d81f33';x.beginPath();x.arc(0,-130,13,0,7);x.fill();x.fillStyle='#2a1a10';x.font='800 50px "Big Shoulders Display",Impact,sans-serif';x.fillText('¡Sé el primero',0,-40);x.fillText('en dejar tu mensaje!',0,18);
    x.font='600 28px "Instrument Sans",system-ui,sans-serif';x.fillStyle='#6a4a30';x.fillText(touch?'Toca el tablón para escribir':'Haz clic en el tablón para escribir',0,90);x.restore()}
  notes.forEach((c,i)=>{const col=i%3,row=Math.floor(i/3),cx=180+col*332,cy=232+row*262;let s2=c.id*9301+49297;const r2=()=>(s2=(s2*16807)%2147483647)/2147483647;
    x.save();x.translate(cx,cy);x.rotate((r2()-.5)*.1);const w=296,h=232;x.fillStyle='rgba(0,0,0,.28)';x.fillRect(-w/2+7,-h/2+9,w,h);x.fillStyle=cols[Math.floor(r2()*cols.length)];x.fillRect(-w/2,-h/2,w,h);
    x.fillStyle='#d81f33';x.beginPath();x.arc(0,-h/2+14,11,0,7);x.fill();x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.arc(-3,-h/2+11,4,0,7);x.fill();
    x.textAlign='left';x.textBaseline='alphabetic';x.fillStyle='#2a1a10';x.font='800 32px "Big Shoulders Display",Impact,sans-serif';
    const nm=wrapLines(x,c.name,w-36,1)[0]||'';x.fillText(nm,-w/2+18,-h/2+62);
    x.font='500 23px "Instrument Sans",system-ui,sans-serif';wrapLines(x,c.body,w-36,4).forEach((l,k)=>x.fillText(l,-w/2+18,-h/2+98+k*29));
    x.font='500 18px "Instrument Sans",system-ui,sans-serif';x.fillStyle='#7a5a40';x.fillText(tbAgo(c.created),-w/2+18,h/2-14);x.restore()});
  boardTex.needsUpdate=true}
drawBoard();neonSigns.push(drawBoard);
function renderTB(){const ul=$('tbList');ul.textContent='';
  if(!TB.list.length){const li=document.createElement('li');li.className='tbempty';li.textContent=!TB.loaded?'Cargando mensajes…':TB.err?'No se ha podido cargar el tablón. Prueba de nuevo en un rato.':'Aún no hay mensajes. ¡Estrena el tablón!';ul.appendChild(li)}
  TB.list.forEach(c=>{const li=document.createElement('li');li.className='tbitem';const h=document.createElement('div');h.className='tbh';
    const n=document.createElement('span');n.className='tbn';n.textContent=c.name;const d2=document.createElement('span');d2.className='tbd';d2.textContent=tbAgo(c.created);h.append(n,d2);
    const p=document.createElement('p');p.textContent=c.body;li.append(h,p);
    if(TB.admin){const b=document.createElement('button');b.type='button';b.className='tbdel';b.textContent='Ocultar mensaje';b.addEventListener('click',()=>tbHide(c.id,b));li.append(b)}
    ul.appendChild(li)});
  drawBoard()}
async function loadTB(){try{const r=await fetch('/api/tablon',{cache:'no-store'});if(!r.ok)throw new Error(r.status);const j=await r.json();TB.list=j.comments||[];TB.err=false}catch(e){TB.err=true}TB.loaded=true;renderTB()}
async function tbHide(id,btn){if(!confirm('¿Ocultar este mensaje del tablón?'))return;btn.disabled=true;
  try{const r=await fetch('/api/tablon?id='+id,{method:'DELETE',headers:{'x-admin-key':TB.admin}});const j=await r.json();if(!r.ok)throw new Error(j.error||'error');TB.list=j.comments||[];renderTB()}
  catch(e){btn.disabled=false;$('tbMsg').className='tbmsg err';$('tbMsg').textContent='No se pudo ocultar: '+e.message}}
function openTablon(){track('tablon');openMenu('tablon');loadTB()}

/* ---- pasillo en obras: «Próxima apertura (en construcción)» en la pared del fondo, a la derecha ---- */
const soonG=new THREE.Group();soonG.position.set(4.55+LDX,FY,LZ0);scene.add(soonG);
const SW2=2.3,SH2=3.1;
const jambM=new THREE.MeshStandardMaterial({color:0x2a1416,roughness:.55,metalness:.3});
for(const sx of[-1,1]){const j=new THREE.Mesh(new THREE.BoxGeometry(.16,SH2+.1,.22),jambM);j.position.set(sx*(SW2/2+.08),(SH2+.1)/2,.08);soonG.add(j)}
const sHdr=new THREE.Mesh(new THREE.BoxGeometry(SW2+.48,.22,.24),jambM);sHdr.position.set(0,SH2+.2,.08);soonG.add(sHdr);
const sVoid=new THREE.Mesh(new THREE.PlaneGeometry(SW2,SH2),new THREE.MeshBasicMaterial({color:0x020101}));sVoid.position.set(0,SH2/2,.012);soonG.add(sVoid);
/* tablones de contrachapado */
const plyT=canvasTex(512,(x,w)=>{x.fillStyle='#b88a58';x.fillRect(0,0,w,w);let sd=3;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let i=0;i<90;i++){x.strokeStyle=`rgba(${110+r()*40|0},${70+r()*30|0},${35+r()*20|0},${.15+r()*.25})`;x.lineWidth=1+r()*3;x.beginPath();const y=r()*w;x.moveTo(0,y);x.bezierCurveTo(w*.3,y+(r()-.5)*30,w*.7,y+(r()-.5)*30,w,y+(r()-.5)*20);x.stroke()}
  for(let i=0;i<6;i++){x.fillStyle='rgba(80,50,25,.35)';x.beginPath();x.ellipse(r()*w,r()*w,6+r()*10,3+r()*5,r()*3,0,7);x.fill()}});
const plyM=new THREE.MeshStandardMaterial({map:plyT,roughness:.9});
const PW=[.74,.76,.72];let px0=-SW2/2+.02;
PW.forEach((w,i)=>{const p=new THREE.Mesh(new THREE.BoxGeometry(w,SH2-.12,.03),plyM);p.position.set(px0+w/2,(SH2-.12)/2+.02,.05+i%2*.012);p.rotation.z=(i-1)*.006;soonG.add(p);px0+=w+.025});
for(const [y,a] of[[.75,.32],[2.2,-.3]]){const b=new THREE.Mesh(new THREE.BoxGeometry(SW2+.1,.12,.04),plyM);b.material=new THREE.MeshStandardMaterial({map:plyT,roughness:.9,color:0x8a6a4a});b.position.set(0,y,.085);b.rotation.z=a;soonG.add(b)}
/* cartel pintado con plantilla sobre los tablones */
const stT=canvasTex(512,(x,w)=>{x.clearRect(0,0,w,w);x.textAlign='center';x.textBaseline='middle';x.fillStyle='rgba(20,12,10,.88)';
  x.font='900 92px "Big Shoulders Display",Impact,sans-serif';x.fillText('PRÓXIMA',w/2,w*.36);x.fillText('APERTURA',w/2,w*.55);
  x.fillStyle='#c4122c';x.font='800 40px "Big Shoulders Display",Impact,sans-serif';x.fillText('— UNIVERSO OPTIX —',w/2,w*.7)});
const soonBoard=new THREE.Mesh(new THREE.PlaneGeometry(1.9,1.9),new THREE.MeshBasicMaterial({map:stT,transparent:true,depthWrite:false}));soonBoard.material.color.setScalar(.9);soonBoard.position.set(0,1.55,.1);soonG.add(soonBoard);
/* cinta de obras en aspa */
const tapeT=canvasTex(256,(x,w)=>{for(let i=-2;i<12;i++){x.fillStyle=i%2?'#151010':'#f2c40c';x.beginPath();x.moveTo(i*w/8,0);x.lineTo(i*w/8+w/8,0);x.lineTo(i*w/8+w/8-w/4,w);x.lineTo(i*w/8-w/4,w);x.fill()}
  x.fillStyle='rgba(242,196,12,.96)';x.fillRect(w*.18,w*.22,w*.64,w*.56);x.fillStyle='#151010';x.font='900 64px "Big Shoulders Display",Impact,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('OBRAS',w/2,w/2+3)});
tapeT.wrapS=THREE.RepeatWrapping;tapeT.repeat.set(5,1);
const tapeM=new THREE.MeshBasicMaterial({map:tapeT,side:THREE.DoubleSide,toneMapped:false});tapeM.color.setScalar(.85);
for(const a of[.95,-.95]){const t=new THREE.Mesh(new THREE.PlaneGeometry(3.3,.13),tapeM);t.position.set(0,1.5,.14+(a>0?0:.006));t.rotation.z=a;soonG.add(t)}
/* letrero: neón «PRÓXIMA APERTURA» y placa «EN CONSTRUCCIÓN» */
const soonNeon=neonSign('PRÓXIMA APERTURA',2.5,.4,'#ffb43a','rgba(255,150,40,.55)');soonNeon.position.set(0,SH2+.62,.06);soonG.add(soonNeon);
const plateT=canvasTex(512,(x,w)=>{x.fillStyle='#f2c40c';x.fillRect(0,0,w,w);x.fillStyle='#151010';for(let i=-2;i<14;i++){x.beginPath();x.moveTo(i*42,0);x.lineTo(i*42+21,0);x.lineTo(i*42-9,30);x.lineTo(i*42-30,30);x.fill();x.beginPath();x.moveTo(i*42,w*.25-30);x.lineTo(i*42+21,w*.25-30);x.lineTo(i*42-9,w*.25);x.lineTo(i*42-30,w*.25);x.fill()}
  x.font='900 70px "Big Shoulders Display",Impact,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('EN CONSTRUCCIÓN',w/2,w*.125)});
plateT.repeat.set(1,.25);plateT.offset.set(0,.75);
const soonPlate=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.3),new THREE.MeshBasicMaterial({map:plateT,toneMapped:false}));soonPlate.material.color.setScalar(.85);soonPlate.position.set(0,SH2+.2,.205);soonG.add(soonPlate);
/* conos y valla con luz ámbar intermitente */
const coneM=new THREE.MeshStandardMaterial({color:0xff5a12,roughness:.5});const bandM=new THREE.MeshStandardMaterial({color:0xf4f0e8,roughness:.5});
for(const [cx,cz] of[[-1.25,.75],[1.2,.62]]){const c=new THREE.Group();c.position.set(cx,0,cz);
  const base=new THREE.Mesh(new THREE.BoxGeometry(.34,.03,.34),coneM);base.position.y=.015;c.add(base);
  const body=new THREE.Mesh(new THREE.ConeGeometry(.13,.55,20,1,true),coneM);body.position.y=.3;c.add(body);
  const band=new THREE.Mesh(new THREE.CylinderGeometry(.071,.094,.08,20,1,true),bandM);band.position.y=.33;c.add(band);soonG.add(c)}
const barM=new THREE.MeshStandardMaterial({map:canvasTex(256,(x,w)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#f4f0e8':'#c8102e';x.fillRect(i*w/8,0,w/8,w)}}),roughness:.5});
const bar=new THREE.Mesh(new THREE.BoxGeometry(1.6,.2,.04),barM);bar.position.set(0,.85,.7);soonG.add(bar);
for(const sx of[-.7,.7])for(const dz of[-.18,.18]){const l=new THREE.Mesh(new THREE.BoxGeometry(.05,.95,.05),new THREE.MeshStandardMaterial({color:0x303030,roughness:.6}));l.position.set(sx,.47,.7+dz*.5);l.rotation.x=dz>0?-.2:.2;soonG.add(l)}
const amberM=new THREE.MeshBasicMaterial({color:0xffa020,toneMapped:false});
const amber=new THREE.Mesh(new THREE.SphereGeometry(.055,14,10),amberM);amber.position.set(.62,1.02,.7);soonG.add(amber);
const amberGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffa030,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0}));amberGlow.scale.set(.9,.9,1);amberGlow.position.copy(amber.position);soonG.add(amberGlow);
const amberWash=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.4),new THREE.MeshBasicMaterial({color:0xff9a30,map:glowTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0}));amberWash.position.set(.4,1.2,.16);soonG.add(amberWash);
[soonBoard,sVoid].forEach(o=>{o.userData.action='soon';lobbyTargets.push(o)});
const soonW=new THREE.Vector3(4.55+LDX,FY+1.5,LZ0);let soonNext=4;
function soonKnock(now){if(!AU.on)return;const n=3+Math.floor(Math.random()*4);
  for(let i=0;i<n;i++)setTimeout(()=>{noiseHit(140+Math.random()*60,'lowpass',.09,.55);noiseHit(1100,'bandpass',.03,.18)},i*(230+Math.random()*60)+(now?200:0))}
function updateSoon(t){const on=(t*1.6)%1<.5;amberM.color.setRGB(on?2.4:.25,on?1.4:.12,on?.25:.02);amberGlow.material.opacity=on?.55:0;amberWash.material.opacity=on?.07:0;
  /* de vez en cuando se oyen martillazos al otro lado */
  if(!MAKING_OPEN&&t>soonNext){soonNext=t+7+Math.random()*9;if(camera.position.distanceTo(soonW)<9)soonKnock(false)}}


/* ---- fotomatón: cabina en la esquina del fondo, a la izquierda ---- */
const phG=new THREE.Group();phG.position.set(-4.35-LDX,FY,LZ1-.72);phG.rotation.y=Math.PI;scene.add(phG);
const phBody=new THREE.Mesh(new THREE.BoxGeometry(1.25,2.3,1.25),new THREE.MeshStandardMaterial({color:0x1d4fd8,roughness:.35,metalness:.2}));phBody.position.y=1.15;phG.add(phBody);
const phTrim=new THREE.Mesh(new THREE.BoxGeometry(1.3,.08,1.3),brassMat);phTrim.position.y=2.32;phG.add(phTrim);
const phCurT=canvasTex(256,(x,w)=>{for(let i=0;i<w;i+=16){const g=x.createLinearGradient(i,0,i+16,0);g.addColorStop(0,'#5a0812');g.addColorStop(.5,'#c4122c');g.addColorStop(1,'#5a0812');x.fillStyle=g;x.fillRect(i,0,16,w)}});
const phCur=new THREE.Mesh(new THREE.PlaneGeometry(.62,1.75),new THREE.MeshStandardMaterial({map:phCurT,roughness:.8,side:THREE.DoubleSide}));phCur.position.set(.28,1.05,.63);phG.add(phCur);
const phIn=new THREE.Mesh(new THREE.PlaneGeometry(.52,1.75),new THREE.MeshBasicMaterial({color:0xfff2dc}));phIn.material.color.setRGB(.85,.78,.66);phIn.position.set(-.3,1.05,.626);phG.add(phIn);
const phSign=neonSign('FOTOMATÓN',1.3,.32,'#7fd8ff','rgba(80,190,255,.55)');phSign.position.set(0,2.58,.5);phG.add(phSign);
const phStrip=new THREE.Mesh(new THREE.PlaneGeometry(.26,.86),new THREE.MeshBasicMaterial({map:canvasTex(256,(x,w)=>{x.fillStyle='#f4ede0';x.fillRect(0,0,w,w);const cols=['#c4122c','#1d4fd8','#ffb21a','#22b35a'];
  for(let i=0;i<4;i++){x.fillStyle='#222';x.fillRect(w*.33,10+i*61,w*.34,52);x.fillStyle=cols[i];x.globalAlpha=.55;x.fillRect(w*.35,13+i*61,w*.3,46);x.globalAlpha=1}}),toneMapped:false}));
phStrip.material.map.repeat.set(.36,1);phStrip.material.map.offset.set(.32,0);phStrip.position.set(.66,1.5,.15);phStrip.rotation.y=Math.PI/2;phG.add(phStrip);
const phBooth=phBody;[phBody,phCur,phIn,phSign].forEach(o=>{o.userData.action='photo';lobbyTargets.push(o)});
