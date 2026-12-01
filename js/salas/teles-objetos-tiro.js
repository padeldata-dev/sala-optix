/* Salas temáticas: televisores de tubo, objetos escondidos (pasaporte) y caseta de tiro de la feria. */
/* ---------- Televisores de tubo: uno por sala, sin sonido, con un tráiler al azar de su saga ---------- */
const tvVid=document.createElement('video');tvVid.muted=true;tvVid.defaultMuted=true;tvVid.loop=true;tvVid.playsInline=true;tvVid.setAttribute('playsinline','');tvVid.setAttribute('muted','');tvVid.preload='none';tvVid.crossOrigin='anonymous';
const tvTex=new THREE.VideoTexture(tvVid);tvTex.minFilter=THREE.LinearFilter;tvTex.magFilter=THREE.LinearFilter;
const TV_POS={para:{u:1.0,v:6.6},pool:{u:.95,v:6.55},bunker:{u:4.5,v:.9,y:.8,noStand:true},chapel:{u:5.3,v:1.0},street:{u:1.0,v:6.6},crime:{u:1.0,v:6.6},feria:{u:2.6,v:6.85,y:1.13,noStand:true}};
const CRT_VS='varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}';
const CRT_FS=`uniform sampler2D map;uniform float uOn,uTime,uVid,uLin;varying vec2 vUv;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 c=vUv*2.0-1.0;c*=1.0+dot(c,c)*0.07;vec2 uv=c*0.5+0.5;
  if(uv.x<0.0||uv.x>1.0||uv.y<0.0||uv.y>1.0){gl_FragColor=vec4(0.0,0.0,0.0,1.0);return;}
  float sy=smoothstep(0.15,0.75,uOn),sx=smoothstep(0.0,0.3,uOn);vec2 d=uv-0.5;
  float vis=step(abs(d.y),0.5*sy+0.004)*step(abs(d.x),0.5*sx+0.004);
  vec2 su=vec2(0.5+d.x/max(sx,0.02),0.5+d.y/max(sy,0.01));su.x+=sin(su.y*90.0+uTime*7.0)*0.0015;
  vec3 col=texture2D(map,clamp(su,0.0,1.0)).rgb;col=mix(col,pow(col,vec3(2.2)),uLin);
  float n=h(floor(uv*vec2(320.0,240.0))+fract(uTime*13.7)*97.0);
  col=mix(col,vec3(n*0.9),0.07+0.85*(1.0-uVid));
  col*=0.78+0.22*sin(uv.y*620.0);
  float m=mod(gl_FragCoord.x,3.0);col*=vec3(m<1.0?1.15:0.92,(m>=1.0&&m<2.0)?1.15:0.92,m>=2.0?1.15:0.92);
  col*=1.0-dot(d,d)*1.6;col*=0.97+0.03*sin(uTime*55.0);
  col+=vec3(0.9,0.95,1.0)*smoothstep(0.03,0.0,abs(d.y))*(1.0-sy)*sx*3.0;
  gl_FragColor=vec4(col*vis*1.3,1.0);}`;
const tvs=[];const blackTex=new THREE.DataTexture(new Uint8Array([0,0,0,255]),1,1);blackTex.needsUpdate=true;
ROOMS.forEach(r=>{const P=TV_POS[r.theme];if(!P)return;const s=r.s;
  const X=s*(CW/2+P.u),Z=r.z0+P.v,cx=s*(CW/2+3),cz=r.z0+3.75,base=P.y||.56;
  const g=new THREE.Group();g.position.set(X,FY,Z);g.rotation.y=Math.atan2(cx-X,cz-Z);scene.add(g);
  const plastic=new THREE.MeshStandardMaterial({color:0x2b2420,roughness:.55,metalness:.1});
  const prim=[];
  if(!P.noStand){const top=new THREE.Mesh(new THREE.BoxGeometry(.78,.05,.6),roomWood);top.position.y=.53;g.add(top);const stP=[top];
    for(const a of[-.34,.34])for(const b of[-.25,.25]){const l=new THREE.Mesh(new THREE.BoxGeometry(.04,.53,.04),roomWood);l.position.set(a,.265,b);g.add(l);stP.push(l)}
    model(MDL('small-wooden-table-01'),{parent:g,x:0,y:0,z:-.02,h:.53,near:13,hide:stP});
    r.blocks.push([P.u-.45,P.u+.45,P.v-.45,P.v+.45])}
  const body=new THREE.Mesh(new THREE.BoxGeometry(.74,.56,.5),plastic);body.position.y=base+.28;g.add(body);
  const back=new THREE.Mesh(new THREE.BoxGeometry(.5,.38,.22),plastic);back.position.set(0,base+.27,-.33);g.add(back);
  const bez=new THREE.Mesh(new THREE.BoxGeometry(.54,.44,.02),new THREE.MeshStandardMaterial({color:0x111010,roughness:.4}));bez.position.set(-.08,base+.29,.25);g.add(bez);
  const sg=new THREE.PlaneGeometry(.48,.38,12,10),sp=sg.attributes.position;
  for(let i=0;i<sp.count;i++){const x=sp.getX(i)/.24,y=sp.getY(i)/.19;sp.setZ(i,(1-.5*(x*x+y*y))*.02)}sg.computeVertexNormals();
  const mat=new THREE.ShaderMaterial({uniforms:{map:{value:blackTex},uOn:{value:0},uTime:{value:0},uVid:{value:0},uLin:{value:1}},vertexShader:CRT_VS,fragmentShader:CRT_FS});
  const screen=new THREE.Mesh(sg,mat);screen.position.set(-.08,base+.29,.262);g.add(screen);
  const glass=new THREE.Mesh(sg,new THREE.MeshStandardMaterial({color:0x000000,roughness:.08,metalness:.6,transparent:true,opacity:.18,envMapIntensity:1.2}));glass.position.set(-.08,base+.29,.266);g.add(glass);
  for(const ky of[.08,-.06]){const k=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.03,14),new THREE.MeshStandardMaterial({color:0xb8b0a0,roughness:.3,metalness:.7}));k.rotation.x=Math.PI/2;k.position.set(.27,base+.28+ky,.26);g.add(k)}
  for(let i=0;i<5;i++){const gr=new THREE.Mesh(new THREE.BoxGeometry(.1,.006,.005),new THREE.MeshBasicMaterial({color:0x0a0908}));gr.position.set(.27,base+.12+i*.02,.252);g.add(gr)}
  const led=new THREE.Mesh(new THREE.SphereGeometry(.008,8,6),new THREE.MeshBasicMaterial({color:0xff2020,toneMapped:false}));led.position.set(.27,base+.2,.256);g.add(led);
  g.children.forEach(c=>{if(c!==led&&c.isMesh&&c.geometry.type!=='PlaneGeometry'&&!(c.position.y<base))prim.push(c)});
  for(const a of[-1,1]){const ant=new THREE.Mesh(new THREE.CylinderGeometry(.004,.004,.55,6),new THREE.MeshStandardMaterial({color:0xc8c8c8,metalness:.9,roughness:.25}));
    ant.position.set(a*.12,base+.56+.24,-.05);ant.rotation.z=-a*.45;g.add(ant)}
  const glow=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1.1),new THREE.MeshBasicMaterial({map:glowTex,color:0x9fc4ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));glow.position.set(-.08,base+.29,.3);g.add(glow);
  const pool=new THREE.Mesh(new THREE.PlaneGeometry(2.2,2.2),new THREE.MeshBasicMaterial({map:glowTex,color:0x9fc4ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));pool.rotation.x=-Math.PI/2;pool.position.set(-.08,.012-FY+FY,.9);g.add(pool);
  screen.userData.film=null;screen.userData.tv=true;lobbyTargets.push(screen);
  model(MDL('television-01'),{parent:g,x:-.015,y:base,z:-.05,h:.57,near:13,onload:()=>{prim.forEach(c=>{if(c!==screen&&c!==glass)c.visible=false});led.visible=false}});
  tvs.push({room:r,mat,screen,glow,pool,led,on:0,target:0,film:null});
});
/* ---- objetos escondidos: uno por sala; sellan el pasaporte ---- */
const PASS_K='optix-pasaporte';let pass={};try{pass=JSON.parse(localStorage.getItem(PASS_K)||'{}')||{}}catch(e){pass={}}
const FINDS={pool:{u:5.35,v:3.75,name:'el patito de goma',what:'Patito de goma'},bunker:{u:3.1,v:6.95,name:'la chapa del soldado',what:'Chapa militar'},chapel:{u:5.45,v:6.85,name:'el rosario',what:'Rosario'},
  street:{u:3.2,v:.55,name:'la estaca',what:'Estaca'},crime:{u:5.4,v:6.85,name:'la placa de policía',what:'Placa'},feria:{u:.6,v:.6,name:'el abanico',what:'Abanico'}};
const finds=[];const sparkT=glowTex;
ROOMS.forEach(r=>{const F=FINDS[r.theme];if(!F)return;const s=r.s;const g=new THREE.Group();g.position.set(s*(CW/2+F.u),FY,r.z0+F.v);scene.add(g);
  const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.45},o));let hit;
  if(r.theme==='pool'){const b=new THREE.Mesh(new THREE.SphereGeometry(.11,18,14),M(0xffd21a,{emissive:0x553300}));b.scale.set(1.2,.8,1);b.position.y=.09;const h=new THREE.Mesh(new THREE.SphereGeometry(.065,16,12),b.material);h.position.set(.08,.2,0);
    const k=new THREE.Mesh(new THREE.ConeGeometry(.03,.07,10),M(0xff6a10));k.rotation.z=-Math.PI/2;k.position.set(.16,.19,0);g.add(b,h,k);hit=b}
  else if(r.theme==='bunker'){const m=M(0xe8ecf0,{metalness:.6,roughness:.3,emissive:0x303438});for(const o of[0,.025]){const t=new THREE.Mesh(new THREE.BoxGeometry(.11,.006,.065),m);t.position.set(o,.01+o*.3,o);t.rotation.y=o*8;g.add(t)}
    const ch=new THREE.Mesh(new THREE.TorusGeometry(.09,.004,6,30),m);ch.rotation.x=Math.PI/2;ch.position.y=.005;g.add(ch);hit=new THREE.Mesh(new THREE.BoxGeometry(.24,.06,.24),new THREE.MeshBasicMaterial({visible:false}));g.add(hit)}
  else if(r.theme==='chapel'){const m=M(0x6a3a1a);const tr=new THREE.Mesh(new THREE.TorusGeometry(.1,.012,8,24),m);tr.rotation.x=Math.PI/2;tr.position.y=.012;g.add(tr);
    const c1=new THREE.Mesh(new THREE.BoxGeometry(.02,.006,.09),M(0xd8b048,{metalness:.8})),c2=new THREE.Mesh(new THREE.BoxGeometry(.06,.006,.02),c1.material);c1.position.set(0,.01,.14);c2.position.set(0,.01,.125);g.add(c1,c2);
    hit=new THREE.Mesh(new THREE.BoxGeometry(.26,.06,.32),new THREE.MeshBasicMaterial({visible:false}));hit.position.z=.04;g.add(hit)}
  else if(r.theme==='street'){const st=new THREE.Mesh(new THREE.CylinderGeometry(.025,.03,.42,10),M(0x8a5a30,{roughness:.9}));st.rotation.z=Math.PI/2;st.position.y=.03;const tp=new THREE.Mesh(new THREE.ConeGeometry(.025,.09,10),st.material);tp.rotation.z=-Math.PI/2;tp.position.set(.255,.03,0);g.add(st,tp);hit=st;g.rotation.y=.6}
  else if(r.theme==='crime'){const bd=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.014,6),M(0xd8b048,{metalness:.85,roughness:.25}));bd.position.y=.008;const ct=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.016,20),M(0x1d4fd8,{metalness:.4}));ct.position.y=.012;g.add(bd,ct);hit=bd}
  else if(r.theme==='feria'){const ft=canvasTex(128,(x,w)=>{for(let i=0;i<10;i++){x.fillStyle=i%2?'#1a0406':'#d8122a';x.beginPath();x.moveTo(w/2,w);x.arc(w/2,w,w,Math.PI+i*Math.PI/10,Math.PI+(i+1)*Math.PI/10);x.fill()}});
    const fan=new THREE.Mesh(new THREE.CircleGeometry(.17,20,0,Math.PI),new THREE.MeshStandardMaterial({map:ft,side:THREE.DoubleSide,roughness:.6}));fan.rotation.x=-Math.PI/2+.25;fan.position.y=.04;g.add(fan);hit=fan}
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:sparkT,color:0xffe6a0,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0}));sp.scale.setScalar(.5);sp.position.y=.12;g.add(sp);
  const it={r,F,g,hit,sp,ph:Math.random()*6};finds.push(it);if(pass[r.theme])g.visible=false;
  g.traverse(o=>{if(o.isMesh){o.userData.action='find:'+r.theme;lobbyTargets.push(o)}});ACTION_LABEL['find:'+r.theme]='¿Qué es esto?';
  r.blocks.push([F.u-.2,F.u+.2,F.v-.2,F.v+.2])});
function updateFinds(t){finds.forEach(it=>{if(!it.g.visible)return;const k=Math.max(0,Math.sin(t*2.2+it.ph));it.sp.material.opacity=.15+.45*k*k;it.sp.scale.setScalar(.35+.2*k)})}
function findItem(theme){const it=finds.find(f=>f.r.theme===theme);if(!it||pass[theme])return;pass[theme]=Date.now();try{localStorage.setItem(PASS_K,JSON.stringify(pass))}catch(e){}
  it.g.visible=false;confetti(it.g.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0,.2,0)),parseInt(it.r.neon.slice(1),16));addDollars(2);
  const n=Object.keys(pass).length;if(AU.on){[0,.12,.24].forEach((d2,i)=>setTimeout(()=>noiseHit([2200,2900,3800][i],'bandpass',.1,.25),d2*1000))}
  if(n>=6){addDollars(5);album.secreto=(album.secreto||0)+1;saveAlbum();toast('🏆 ¡Pasaporte completo! +7 $ y el cromo secreto para tu álbum')}
  else toast(`🛂 ¡Has encontrado ${it.F.name}! Sello de ${it.r.saga}: +2 $ (${n}/6)`);renderPass()}
const stampURL={};
function stampImg(r){if(stampURL[r.theme])return stampURL[r.theme];const c=document.createElement('canvas');c.width=c.height=240;const x=c.getContext('2d');x.strokeStyle=x.fillStyle=r.neon;x.globalAlpha=.85;
  x.lineWidth=7;x.beginPath();x.arc(120,120,108,0,7);x.stroke();x.lineWidth=3;x.beginPath();x.arc(120,120,94,0,7);x.stroke();x.textAlign='center';x.textBaseline='middle';
  x.font='900 26px "Big Shoulders Display",Impact,sans-serif';x.fillText('UNIVERSO OPTIX',120,62);x.font='900 34px "Big Shoulders Display",Impact,sans-serif';
  const w=r.saga.split(' ');if(w.length>2){x.fillText(w.slice(0,2).join(' '),120,112);x.fillText(w.slice(2).join(' '),120,146)}else x.fillText(r.saga,120,128,180);
  x.font='700 18px "Instrument Sans",system-ui,sans-serif';x.fillText('★ VISITADO ★',120,184);
  for(let i=0;i<500;i++){x.globalCompositeOperation='destination-out';x.fillRect(Math.random()*240,Math.random()*240,2,2)}x.globalCompositeOperation='source-over';
  return stampURL[r.theme]=c.toDataURL()}
function renderPass(){const n=Object.keys(pass).length;$('passCount').textContent=`${n} / 6`;$('passBar').style.width=(100*n/6)+'%';$('passDone').hidden=n<6;
  $('passMenuSub').textContent=n?`${n} de 6 sellos`:'Encuentra los objetos escondidos en las salas';
  const gr=$('passGrid');gr.textContent='';ROOMS.filter(r=>FINDS[r.theme]).forEach((r,i)=>{const d2=document.createElement('div');d2.className='stamp';
    if(pass[r.theme]){const im=document.createElement('img');im.src=stampImg(r);im.alt='Sello de '+r.saga;d2.style.setProperty('--rot',((i*37)%21-10)+'deg');d2.append(im)}
    else{const q=document.createElement('div');q.className='q';q.innerHTML='<b></b>Busca en su sala…';q.firstChild.textContent=r.saga;d2.append(q)}gr.append(d2)})}
/* ---- caseta de tiro en la feria de Manolita: escopeta de corchos contra vasos; premio en tickets ---- */
const FR=ROOMS.find(r=>r.theme==='feria');
const shG=new THREE.Group();shG.position.set(FR.s*(CW/2+3.35),FY,FR.z0+.03);scene.add(shG);
FR.blocks.push([1.75,4.95,0,1.55]);
const shBack=new THREE.Mesh(new THREE.PlaneGeometry(3.0,2.6),new THREE.MeshBasicMaterial({map:canvasTex(256,(x,w)=>{for(let i=0;i<10;i++){x.fillStyle=i%2?'#ffd23a':'#d8122a';x.fillRect(i*w/10,0,w/10+1,w)}})}));shBack.material.color.setScalar(.55);shBack.position.set(0,1.45,.02);shG.add(shBack);
const shRed=new THREE.MeshStandardMaterial({color:0xc4122c,roughness:.45});
for(const sx of[-1,1]){const p=new THREE.Mesh(new THREE.BoxGeometry(.1,3.0,.1),shRed);p.position.set(sx*1.5,1.5,1.25);shG.add(p);const p2=p.clone();p2.position.z=.06;shG.add(p2)}
const shAwn=new THREE.Mesh(new THREE.PlaneGeometry(3.2,.3),new THREE.MeshBasicMaterial({map:canvasTex(256,(x,w)=>{x.fillStyle='#d8122a';x.fillRect(0,0,w,w);x.fillStyle='#ffd23a';for(let i=0;i<9;i++){x.beginPath();x.arc(i*w/8,0,w/16,0,Math.PI);x.fill()}}),side:THREE.DoubleSide}));shAwn.material.color.setScalar(.8);shAwn.position.set(0,2.85,1.3);shG.add(shAwn);
const shTop=new THREE.Mesh(new THREE.BoxGeometry(3.2,.06,1.3),new THREE.MeshStandardMaterial({color:0xd8122a,roughness:.5}));shTop.position.set(0,3.0,.66);shG.add(shTop);
const shSign=neonSign('TIRO AL VASO',2.2,.42,'#ffd23a','rgba(255,200,40,.6)');shSign.position.set(0,3.3,1.1);shG.add(shSign);
const shCounter=new THREE.Mesh(new THREE.BoxGeometry(3.0,.95,.4),woodMat);shCounter.position.set(0,.475,1.25);shG.add(shCounter);
const shCTop=new THREE.Mesh(new THREE.BoxGeometry(3.1,.05,.5),brassMat);shCTop.position.set(0,.97,1.25);shG.add(shCTop);
const shBulbs=new THREE.InstancedMesh(new THREE.SphereGeometry(.03,8,6),new THREE.MeshBasicMaterial({toneMapped:false}),14);for(let i=0;i<14;i++){d.position.set(-1.45+i*.223,2.72,1.31);d.rotation.set(0,0,0);d.scale.setScalar(1);d.updateMatrix();shBulbs.setMatrixAt(i,d.matrix);shBulbs.setColorAt(i,new THREE.Color(2.2,1.8,1.1))}shG.add(shBulbs);
const SHELF_YS=[1.05,1.55];SHELF_YS.forEach(y=>{const sh=new THREE.Mesh(new THREE.BoxGeometry(2.6,.04,.3),woodMat);sh.position.set(0,y-.02,.22);shG.add(sh)});
const cupGeo=new THREE.CylinderGeometry(.05,.037,.12,18,1,true),cupMats=[0xf4ede0,0xd8122a,0x2f7bff,0x22b35a].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:.4,side:THREE.DoubleSide,emissive:c,emissiveIntensity:.15}));
const cups=[];for(let r2=0;r2<2;r2++)for(let i=0;i<5;i++){const m=new THREE.Mesh(cupGeo,cupMats[(i+r2)%4]);const home=new THREE.Vector3(-1.0+i*.5+(r2?.25:0)-(r2?.25:0),SHELF_YS[r2]+.06,.22);m.position.copy(home);m.userData.cup=cups.length;shG.add(m);cups.push({m,home,down:false,falling:false,vel:new THREE.Vector3(),spin:new THREE.Vector3(),ph:i*1.3+r2})}
/* escopeta de feria que aparece en primera persona */
const rifle=new THREE.Group();rifle.visible=false;scene.add(rifle);window.rifle=rifle;const rifleIn=new THREE.Group();rifle.add(rifleIn);
{const wd=new THREE.MeshStandardMaterial({color:0x7a4a26,roughness:.6}),mt=new THREE.MeshStandardMaterial({color:0x2a2a2e,metalness:.8,roughness:.3});
  const stock=new THREE.Mesh(new THREE.BoxGeometry(.06,.09,.32),wd);stock.position.set(0,-.02,.12);rifleIn.add(stock);
  const barrel=new THREE.Mesh(new THREE.CylinderGeometry(.014,.016,.5,12),mt);barrel.rotation.x=Math.PI/2;barrel.position.set(0,.02,-.25);rifleIn.add(barrel);
  const tip=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.03,12),new THREE.MeshStandardMaterial({color:0xc8a050,metalness:.8}));tip.rotation.x=Math.PI/2;tip.position.set(0,.02,-.5);rifleIn.add(tip)}
rifleIn.position.set(.16,-.17,-.38);
const cork=new THREE.Mesh(new THREE.CylinderGeometry(.012,.016,.03,10),new THREE.MeshStandardMaterial({color:0xc89a60,roughness:.8}));cork.visible=false;scene.add(cork);
let shKick=0,shCork=null,shLastShot=0;
function shootReset(){cups.forEach(c=>{c.down=c.falling=false;c.m.position.copy(c.home);c.m.rotation.set(0,0,0);c.m.visible=true});cork.visible=false;shCork=null}
shootReset();
const shInv=new THREE.Quaternion();
function shootFire(cx,cy){if(shCork)return;gV.set(cx/innerWidth*2-1,-(cy/innerHeight)*2+1);gRay.setFromCamera(gV,camera);
  const h=gRay.intersectObjects(cups.filter(c=>!c.down&&!c.falling).map(c=>c.m))[0],bh=gRay.intersectObject(shBack)[0];
  const end=h?h.point.clone():bh?bh.point.clone():gRay.ray.at(4,new THREE.Vector3());
  GM.left--;gHud();shKick=1;shLastShot=clock.elapsedTime;
  const from=new THREE.Vector3(.16,-.15,-.9).applyMatrix4(camera.matrixWorld);cork.visible=true;cork.position.copy(from);
  shCork={from,end,t:0,dur:Math.max(.08,from.distanceTo(end)/30),cup:h?cups[h.object.userData.cup]:null,dir:gRay.ray.direction.clone()};
  if(AU.on){noiseHit(1800,'bandpass',.06,.6);noiseHit(220,'lowpass',.08,.4)}}
function updateShoot(t,dt){
  const near=GM.on&&GM.kind==='shoot';
  if(rifle.visible){rifle.position.copy(camera.position);rifle.quaternion.copy(camera.quaternion);shKick=Math.max(0,shKick-dt*6);rifleIn.position.z=-.38+shKick*.06;rifleIn.rotation.x=shKick*.15}
  if(!near&&!cups.some(c=>c.falling))return;
  if(shCork){shCork.t+=dt/shCork.dur;const q=Math.min(1,shCork.t);cork.position.lerpVectors(shCork.from,shCork.end,q);
    if(q>=1){if(shCork.cup){const c=shCork.cup;shInv.copy(shG.quaternion).invert();const dl=shCork.dir.clone().applyQuaternion(shInv);c.falling=true;c.vel.set(dl.x*1.5,1.2+Math.random()*.6,-1.4-Math.random());c.spin.set((Math.random()-.5)*16,0,(Math.random()-.5)*16);
        GM.won++;gHud();$('gTxt').textContent=['¡Bien!','¡Otro!','¡Puntería!','¡Fenómeno!','¡Pleno!'][Math.min(4,GM.won-1)];if(AU.on){noiseHit(3800,'bandpass',.05,.35);noiseHit(700,'bandpass',.1,.2)}}
      else{$('gTxt').textContent='¡Fallo! Apunta bien…';if(AU.on)noiseHit(500,'lowpass',.05,.25)}
      cork.visible=false;shCork=null}}
  cups.forEach(c=>{if(!c.falling)return;c.vel.y-=9.8*dt;c.m.position.addScaledVector(c.vel,dt);c.m.rotation.x+=c.spin.x*dt;c.m.rotation.z+=c.spin.z*dt;if(c.m.position.z<.05){c.m.position.z=.05;c.vel.z*=-.3}
    if(c.m.position.y<.06&&c.vel.y<0){c.m.position.y=.06;c.vel.multiplyScalar(.3);if(c.vel.length()<.3){c.falling=false;c.down=true}}});
  if(near&&!GM.endT&&GM.left===0&&!shCork&&t-shLastShot>1.4){const k=GM.won,tk=k>=5?1:0;
    if(tk){wallet.t+=tk;saveWallet('t');if(AU.on)slotDing()}
    gEnd(t,tk?`🏆 ¡${k} vasos! Ganas ${tk} ticket${tk>1?'s':''} 🎟️`:`${k} vaso${k===1?'':'s'}… necesitas los 5 para ganar el ticket`)}}
[shBack,shCounter,shSign,shTop].forEach(o=>{o.userData.action='shoot';lobbyTargets.push(o)});
{const a=new THREE.Vector3(0,1.55,2.9),b=new THREE.Vector3(0,1.3,0);shG.updateMatrixWorld();GPOSES.shoot={pos:shG.localToWorld(a),look:shG.localToWorld(b)}}
let tvRoom=null,tvToken=0;
function tvStart(tv){
  const pool=FILMS.filter(f=>f.saga===tv.room.saga);const f=pool[Math.floor(Math.random()*pool.length)];tv.film=f;tv.screen.userData.film=f;
  const my=++tvToken;tv.target=1;tv.mat.uniforms.uVid.value=0;
  if(lowTier||Q==='baja'){const t=loadTex(f.still);tv.mat.uniforms.map.value=t;tv.mat.uniforms.uLin.value=0;tv.mat.uniforms.uVid.value=.75;return}
  tv.mat.uniforms.map.value=tvTex;tv.mat.uniforms.uLin.value=1;
  tvVid.src=f.video;tvVid.load();
  tvVid.onloadedmetadata=()=>{if(my!==tvToken)return;try{tvVid.currentTime=Math.random()*Math.max(0,(tvVid.duration||f.dur||60)-12)}catch(e){}};
  tvVid.onplaying=()=>{if(my===tvToken)tv.mat.uniforms.uVid.value=1};
  const p=tvVid.play();if(p&&p.catch)p.catch(()=>{});
}
function tvStop(tv){tv.target=0;tvToken++;try{tvVid.pause()}catch(e){}tvVid.removeAttribute('src');try{tvVid.load()}catch(e){}tvVid.onplaying=tvVid.onloadedmetadata=null}
function updateTV(time,dt){
  const x=curPos.x,z=curPos.z,ax=Math.abs(x),sd=x<0?-1:1;
  const cur=(mode!=='play'&&ax>CW/2&&z>BACK&&z<LZ0)?tvs.find(t=>t.room.s===sd&&z>=t.room.z0&&z<=t.room.z1)||null:null;
  if(cur!==tvRoom){if(tvRoom)tvStop(tvRoom);tvRoom=cur;if(cur){tvStart(cur);if(!cur.room.hinted){cur.room.hinted=true;setTimeout(()=>toast('✨ En esta sala hay objetos que reaccionan: apunta y pulsa'),900)}}}
  tvs.forEach(t=>{const k=t.target?1.6:5;t.on+=(t.target-t.on)*(1-Math.exp(-dt*k));if(t.target&&t.on>.995)t.on=1;
    t.mat.uniforms.uOn.value=t.on;t.mat.uniforms.uTime.value=time;
    const vis=t.on*t.mat.uniforms.uVid.value;t.glow.material.opacity=.28*vis;t.pool.material.opacity=.16*vis;
    t.led.material.color.setRGB(t.target?.3:1.6,t.target?1.6:.1,.1)});
}
