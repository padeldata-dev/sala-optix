/* Corcho grande del making of: «Sugerencias para Optix Studio». La gente pide lo que quiera a la productora;
   se guarda en la base de datos (/api/sugerencias) y las últimas se ven clavadas en el corcho. */
const SUG={list:[],loaded:false,err:false,c:null,tex:null,bg:null};
{const W=1024,H=640,c=document.createElement('canvas');c.width=W;c.height=H;SUG.c=c;
  const tex=new THREE.CanvasTexture(c);tex.encoding=THREE.sRGBEncoding;tex.anisotropy=4;SUG.tex=tex;
  const g=new THREE.Group();g.position.set(-2.95,2.15,-MD/2+.04);mkG.add(g);
  const fr=new THREE.Mesh(new THREE.BoxGeometry(3.74,2.4,.07),woodMat);fr.position.z=-.03;g.add(fr);
  const face=new THREE.Mesh(new THREE.PlaneGeometry(3.6,2.25),new THREE.MeshBasicMaterial({map:tex,toneMapped:false}));face.material.color.setScalar(.9);face.position.z=.012;g.add(face);
  const lamp=new THREE.Mesh(new THREE.BoxGeometry(1.6,.05,.12),brassMat);lamp.position.set(0,1.32,.1);g.add(lamp);
  const glow=new THREE.Mesh(new THREE.PlaneGeometry(4.4,3),new THREE.MeshBasicMaterial({map:glowTex,color:0xffe0b0,transparent:true,opacity:.18,blending:THREE.AdditiveBlending,depthWrite:false}));glow.position.z=.02;g.add(glow);
  regAct('sug','dejar una sugerencia para Optix Studio',[face,fr],openSug)}
function drawSug(){const x=SUG.c.getContext('2d'),W=SUG.c.width,H=SUG.c.height;let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  if(!SUG.bg){const b=document.createElement('canvas');b.width=W;b.height=H;const y=b.getContext('2d');y.fillStyle='#b4824f';y.fillRect(0,0,W,H);
    for(let i=0;i<5200;i++){const v=rnd();y.fillStyle=v<.5?`rgba(90,52,22,${.12+rnd()*.25})`:`rgba(235,196,140,${.1+rnd()*.2})`;y.fillRect(rnd()*W,rnd()*H,1+rnd()*3,1+rnd()*3)}SUG.bg=b}
  x.drawImage(SUG.bg,0,0);
  x.fillStyle='#1a0a0c';x.fillRect(0,0,W,96);x.textAlign='center';x.textBaseline='middle';
  x.font='900 54px "Big Shoulders Display",Impact,sans-serif';x.shadowColor='#ff2b3d';x.shadowBlur=18;x.fillStyle='#ff5c68';x.fillText('SUGERENCIAS PARA OPTIX STUDIO',W/2,50);x.shadowBlur=0;
  const notes=SUG.list.slice(0,6),cols=['#fff4a8','#ffd5df','#d5ecff','#dcf7cb','#ffe0bd','#eadcff'];
  if(!notes.length){x.save();x.translate(W/2,H/2+40);x.rotate(-.025);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(-330+8,-150+10,660,300);x.fillStyle='#fff4a8';x.fillRect(-330,-150,660,300);
    x.fillStyle='#d81f33';x.beginPath();x.arc(0,-130,13,0,7);x.fill();x.fillStyle='#2a1a10';x.font='800 46px "Big Shoulders Display",Impact,sans-serif';x.fillText('¿Qué te gustaría ver',0,-48);x.fillText('de Optix Studio?',0,6);
    x.font='600 26px "Instrument Sans",system-ui,sans-serif';x.fillStyle='#6a4a30';x.fillText(SUG.loaded?(touch?'Toca el corcho y pídelo':'Haz clic en el corcho y pídelo'):'Cargando…',0,84);x.restore()}
  notes.forEach((c,i)=>{const col=i%3,row=Math.floor(i/3),cx=180+col*332,cy=240+row*250;let s2=c.id*9301+49297;const r2=()=>(s2=(s2*16807)%2147483647)/2147483647;
    x.save();x.translate(cx,cy);x.rotate((r2()-.5)*.1);const w=300,h=224;x.fillStyle='rgba(0,0,0,.28)';x.fillRect(-w/2+7,-h/2+9,w,h);x.fillStyle=cols[Math.floor(r2()*cols.length)];x.fillRect(-w/2,-h/2,w,h);
    x.fillStyle='#d81f33';x.beginPath();x.arc(0,-h/2+14,11,0,7);x.fill();
    x.textAlign='left';x.textBaseline='alphabetic';x.fillStyle='#2a1a10';x.font='500 23px "Instrument Sans",system-ui,sans-serif';wrapLines(x,c.body,w-36,5).forEach((l,k)=>x.fillText(l,-w/2+18,-h/2+56+k*29));
    x.font='800 22px "Big Shoulders Display",Impact,sans-serif';x.fillStyle='#7a3a30';x.fillText('— '+(wrapLines(x,c.name,w-120,1)[0]||''),-w/2+18,h/2-16);
    x.font='500 16px "Instrument Sans",system-ui,sans-serif';x.fillStyle='#7a5a40';x.textAlign='right';x.fillText(tbAgo(c.created),w/2-14,h/2-16);x.restore()});
  SUG.tex.needsUpdate=true}
zoneLater('mk',drawSug);neonSigns.push(()=>{if(ZDONE.mk)drawSug()});
function renderSug(){const ul=$('sgList');if(!ul)return;ul.textContent='';
  if(!SUG.list.length){const li=document.createElement('li');li.className='tbempty';li.textContent=!SUG.loaded?'Cargando sugerencias…':SUG.err?'No se han podido cargar. Prueba de nuevo en un rato.':'Aún no hay sugerencias. ¡Pide la primera!';ul.appendChild(li)}
  SUG.list.forEach(c=>{const li=document.createElement('li');li.className='tbitem';const h=document.createElement('div');h.className='tbh';
    const n=document.createElement('span');n.className='tbn';n.textContent=c.name;const d=document.createElement('span');d.className='tbd';d.textContent=tbAgo(c.created);h.append(n,d);
    const p=document.createElement('p');p.textContent=c.body;li.append(h,p);
    if(TB.admin){const b=document.createElement('button');b.type='button';b.className='tbdel';b.textContent='Ocultar sugerencia';b.addEventListener('click',()=>sugHide(c.id,b));li.append(b)}
    ul.appendChild(li)});
  if(ZDONE.mk)drawSug()}
async function loadSug(){try{const r=await fetch('/api/sugerencias',{cache:'no-store'});if(!r.ok)throw new Error(r.status);const j=await r.json();SUG.list=j.comments||[];SUG.err=false}catch(e){SUG.err=true}SUG.loaded=true;renderSug()}
async function sugHide(id,btn){if(!confirm('¿Ocultar esta sugerencia?'))return;btn.disabled=true;
  try{const r=await fetch('/api/sugerencias?id='+id,{method:'DELETE',headers:{'x-admin-key':TB.admin}});const j=await r.json();if(!r.ok)throw new Error(j.error||'error');SUG.list=j.comments||[];renderSug()}
  catch(e){btn.disabled=false;$('sgMsg').className='tbmsg err';$('sgMsg').textContent='No se pudo ocultar: '+e.message}}
function openSug(){track('sugerencias');openMenu('sug');loadSug()}
{const nm=$('sgName'),bd=$('sgBody'),cnt=$('sgCount'),msg=$('sgMsg'),send=$('sgSend');
  try{nm.value=localStorage.getItem('tb-name')||''}catch(e){}
  bd.addEventListener('input',()=>{cnt.textContent=bd.value.length+' / 500'});
  $('sgOpenMenu').addEventListener('click',openSug);$('sgClose').addEventListener('click',closeMenu);
  $('sgForm').addEventListener('submit',async e=>{e.preventDefault();const name=nm.value.trim(),body=bd.value.trim();msg.className='tbmsg';
    if(name.length<2){msg.className='tbmsg err';msg.textContent='Escribe tu nombre (mínimo 2 letras).';nm.focus();return}
    if(body.length<3){msg.className='tbmsg err';msg.textContent='Escribe tu sugerencia.';bd.focus();return}
    send.disabled=true;msg.textContent='Enviando…';
    try{const r=await fetch('/api/sugerencias',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name,body,web:$('sgWeb').value})});
      let j={};try{j=await r.json()}catch(err){}
      if(!r.ok)throw new Error(j.error||'No se ha podido enviar. Prueba de nuevo en un rato.');
      SUG.list=j.comments||SUG.list;SUG.loaded=true;SUG.err=false;renderSug();bd.value='';cnt.textContent='0 / 500';msg.textContent='¡Enviada! Fran la leerá 🎬';
      try{localStorage.setItem('tb-name',name)}catch(err){}
      if(AU.on)optixJingle(.6)}
    catch(err){msg.className='tbmsg err';msg.textContent=err.message}
    send.disabled=false})}
/* el corcho se rellena al entrar en el making of */
{const z0=zoneRun;zoneRun=function(z){const r=z0.apply(this,arguments);if(z==='mk'&&!SUG.loaded&&!SUG.busy){SUG.busy=true;loadSug()}return r}}
