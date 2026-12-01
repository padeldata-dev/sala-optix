/* Presencia: siluetas de los demás visitantes (servidor optix-presencia). */
/* ===== presencia: siluetas de los demás visitantes (servidor optix-presencia en Cloudflare) ===== */
const PRES={ws:null,id:null,peers:new Map(),fails:0,retryT:0,sendT:0,last:null,count:0,off:/[?&]solo\b/.test(location.search),
  url:(()=>{const m=location.search.match(/[?&]pres=([^&]+)/);if(m)return decodeURIComponent(m[1]);return(location.protocol==='https:'?'wss://':'ws://')+location.host+'/api/presencia'})()};
const presMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,
  uniforms:{uA:{value:1},uT:{value:0}},
  vertexShader:'varying vec3 vN;varying vec3 vV;varying float vY;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);vY=position.y;gl_Position=projectionMatrix*mv;}',
  fragmentShader:'uniform float uA;uniform float uT;varying vec3 vN;varying vec3 vV;varying float vY;void main(){float f=pow(1.-abs(dot(vN,vV)),2.2);float scan=.85+.15*sin(vY*38.-uT*3.);vec3 c=mix(vec3(.02,.01,.015),vec3(1.,.17,.24)*1.6,f*scan);float a=(.55+.45*f)*uA*smoothstep(0.,.25,vY);gl_FragColor=vec4(c,a);}'});
const presGeo=(()=>{const pts=[[0,0],[.13,0],[.16,.35],[.17,.8],[.2,1.12],[.24,1.3],[.22,1.38],[.1,1.42],[.07,1.46],[0,1.46]].map(p=>new THREE.Vector2(p[0],p[1]));
  const body=new THREE.LatheGeometry(pts,20);const head=new THREE.SphereGeometry(.12,16,12);head.translate(0,1.6,0);
  return [body,head]})();
function presLabel(n){const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');
  x.font='700 26px "Instrument Sans",system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';
  const t='Espectador '+n,w=Math.min(250,x.measureText(t).width+30);
  x.fillStyle='rgba(20,8,10,.72)';x.beginPath();x.roundRect?x.roundRect(128-w/2,10,w,44,22):x.rect(128-w/2,10,w,44);x.fill();
  x.fillStyle='#f3ebe3';x.fillText(t,128,33);
  const tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,depthWrite:false,opacity:0}));s.scale.set(.8,.2,1);s.position.y=1.98;return s}
function presAdd(p){if(!p||p.id===PRES.id)return null;let o=PRES.peers.get(p.id);if(o)return o;
  const g=new THREE.Group(),mat=presMat.clone();presGeo.forEach(ge=>g.add(new THREE.Mesh(ge,mat)));
  const lab=presLabel(p.n);g.add(lab);g.visible=false;scene.add(g);
  o={id:p.id,n:p.n,g,mat,lab,tgt:null,yaw:0,a:0,gone:false};PRES.peers.set(p.id,o);return o}
function presSet(o,p){if(!o)return;const ok=[p.x,p.y,p.z,p.r].every(Number.isFinite);if(!ok)return;
  const first=!o.tgt;o.tgt={x:p.x,y:p.y,z:p.z,r:p.r};o.m=p.m;
  if(first){o.g.position.set(p.x,p.y,p.z);o.yaw=p.r}}
function presDrop(id){const o=PRES.peers.get(id);if(o)o.gone=true}
function presCount(n){PRES.count=n;const k=Math.max(0,n-1),el=$('gente');if(!el)return;el.hidden=k<1;$('genteN').textContent=k;$('genteT').textContent=k===1?'espectador más en el cine':'espectadores más en el cine'}
function presConnect(){if(PRES.off||PRES.ws||!('WebSocket' in window))return;
  let ws;try{ws=new WebSocket(PRES.url)}catch(e){return presRetry()}
  PRES.ws=ws;let opened=false;
  ws.onopen=()=>{opened=true;PRES.fails=0;PRES.last=null};
  ws.onmessage=ev=>{let d;try{d=JSON.parse(ev.data)}catch(e){return}
    if(d.t==='hi'){PRES.id=d.id;(d.peers||[]).forEach(p=>presSet(presAdd(p),p));presCount(d.count||1)}
    else if(d.t==='p'){const o=presAdd(d);if(o){o.gone=false;presSet(o,d)}}
    else if(d.t==='join'){presCount(d.count||PRES.count+1)}
    else if(d.t==='bye'){presDrop(d.id);presCount(d.count||Math.max(1,PRES.count-1))}};
  ws.onclose=()=>{PRES.ws=null;PRES.peers.forEach(o=>o.gone=true);presCount(1);if(!opened)PRES.fails++;presRetry()};
  ws.onerror=()=>{}}
function presRetry(){if(PRES.fails>=4)return;/* sin servidor: la web sigue igual, sin siluetas */
  clearTimeout(PRES.retryT);PRES.retryT=setTimeout(presConnect,Math.min(30000,2000*Math.pow(2,PRES.fails)))}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(PRES.ws)try{PRES.ws.close()}catch(e){}}else if(started){PRES.fails=0;setTimeout(presConnect,300)}});
const presV=new V();
function updatePres(time,dt){
  const ws=PRES.ws;
  if(ws&&ws.readyState===1&&time-PRES.sendT>.12){
    let x,y,z,r;
    if(mode==='explore'){x=P.x;y=P.y;z=P.z;r=P.yaw}
    else{camera.getWorldDirection(presV);x=camera.position.x;y=camera.position.y-1.62;z=camera.position.z;r=Math.atan2(-presV.x,-presV.z)}
    const L=PRES.last,moved=!L||Math.hypot(x-L.x,z-L.z)>.04||Math.abs(y-L.y)>.04||Math.abs(r-L.r)>.06;
    if(moved||time-PRES.sendT>5){PRES.sendT=time;PRES.last={x,y,z,r};
      try{ws.send(JSON.stringify({t:'p',x,y,z,r,m:mode}))}catch(e){}}
  }
  if(!PRES.peers.size)return;
  presMat.uniforms.uT.value=time;
  const k=1-Math.exp(-dt*9),cp=camera.position;
  PRES.peers.forEach((o,id)=>{
    if(o.tgt){const g=o.g,t=o.tgt;g.position.x+=(t.x-g.position.x)*k;g.position.y+=(t.y-g.position.y)*k;g.position.z+=(t.z-g.position.z)*k;
      let dy=t.r-o.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));o.yaw+=dy*k;g.rotation.y=o.yaw}
    const d=o.tgt?Math.hypot(o.g.position.x-cp.x,o.g.position.z-cp.z):0;
    /* demasiado cerca de la cámara (por ejemplo, mismo asiento) o fuera del nivel en que estoy: se desvanece */
    const near=d<.55,want=(!o.gone&&o.tgt&&!near)?1:0;
    o.a+=(want-o.a)*(1-Math.exp(-dt*(want?3:5)));
    o.mat.uniforms.uA.value=o.a*Math.min(1,(d-.4)/.8);o.mat.uniforms.uT.value=time;
    o.lab.material.opacity=o.a*Math.max(0,Math.min(1,(9-d)/3));
    o.g.visible=o.a>.02;
    if(o.gone&&o.a<.02){scene.remove(o.g);o.mat.dispose();o.lab.material.map.dispose();o.lab.material.dispose();PRES.peers.delete(id)}
  });
}
