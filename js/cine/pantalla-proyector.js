/* Sala de cine: pantalla, vídeo proyectado, luces, proyector, techo estrellado, contenido de la pantalla y créditos. */
/* Pantalla */
const scr=document.createElement('canvas');scr.width=1280;scr.height=550;
const sx=scr.getContext('2d');sx.setTransform(1.25,0,0,1.25,0,0);
const screenTex=new THREE.CanvasTexture(scr);screenTex.encoding=THREE.sRGBEncoding;
const screenFrame=new THREE.Mesh(new THREE.BoxGeometry(SW+.35,SH+.35,.08),blackMat);screenFrame.position.set(0,SY,SZ-.06);scene.add(screenFrame);
const screen=new THREE.Mesh(new THREE.PlaneGeometry(SW,SH),new THREE.MeshBasicMaterial({map:screenTex,toneMapped:false}));
screen.position.set(0,SY,SZ);scene.add(screen);

/* Vídeo real proyectado sobre la pantalla */
const vid=document.createElement('video');
vid.setAttribute('playsinline','');vid.playsInline=true;vid.crossOrigin='anonymous';vid.preload='auto';
const videoTex=new THREE.VideoTexture(vid);videoTex.encoding=THREE.sRGBEncoding;videoTex.minFilter=videoTex.magFilter=THREE.LinearFilter;videoTex.generateMipmaps=false;
const videoMat=new THREE.MeshBasicMaterial({map:videoTex,toneMapped:false,transparent:true,opacity:0});videoMat.color.setScalar(.94);
const videoPlane=new THREE.Mesh(new THREE.PlaneGeometry(1,1),videoMat);videoPlane.position.set(0,SY,SZ+.012);videoPlane.visible=false;scene.add(videoPlane);
let videoFailed=false,videoEnded=false;
function sizeVideo(){
  if(!film||!vid.videoWidth)return;const c=film.crop||[0,1];
  videoTex.repeat.set(1,c[1]);videoTex.offset.set(0,1-c[0]-c[1]);
  const a=vid.videoWidth/(vid.videoHeight*c[1]);let w=SW,h=SW/a;if(h>SH){h=SH;w=SH*a}
  videoPlane.scale.set(w,h,1);
}
vid.addEventListener('loadedmetadata',sizeVideo);
vid.addEventListener('ended',()=>{videoEnded=true;if(film)track('fin:'+film.id,true)});
vid.addEventListener('error',()=>{if(vid.getAttribute('src'))videoFailed=true});
/* muestreo del color del vídeo para iluminar la sala */
const smp=document.createElement('canvas');smp.width=16;smp.height=8;const smx=smp.getContext('2d',{willReadFrequently:true});
const vidCol=[.5,.5,.5];let vidLum=.4,smpTick=0;
function sampleVideo(){
  if(vid.readyState<2||!film)return;const c=film.crop||[0,1];
  try{smx.drawImage(vid,0,vid.videoHeight*c[0],vid.videoWidth,vid.videoHeight*c[1],0,0,16,8);
    const d=smx.getImageData(0,0,16,8).data;let r=0,g=0,b=0;for(let i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];b+=d[i+2]}
    const n=d.length/4;r/=n*255;g/=n*255;b/=n*255;vidLum=.2126*r+.7152*g+.0722*b;const m=Math.max(r,g,b,.04);vidCol[0]=r/m;vidCol[1]=g/m;vidCol[2]=b/m;
  }catch(e){}
}

/* Luces */
const hemi=new THREE.HemisphereLight(0x6a3a40,0x120406,.6);scene.add(hemi);
const spot=new THREE.SpotLight(0xff3344,1,32,1.05,1,1.1);spot.position.set(0,SY,SZ+.6);spot.target.position.set(0,1.2,6);scene.add(spot,spot.target);
const wash=new THREE.PointLight(0xff3344,.5,14,2);wash.position.set(0,1.6,FRONT+2.2);scene.add(wash);
const curtainSpots=[];
for(const s of[-1,1]){const L=new THREE.SpotLight(0xff3a48,1.2,12,.5,.8,1.4);L.position.set(s*(SW/2-1.0),.2,FRONT+3.4);L.target.position.set(s*(SW/2+1.6),5.5,FRONT+.5);scene.add(L,L.target);curtainSpots.push(L)}

/* Telón de proyección: dos paños de terciopelo delante de la pantalla. Al empezar una sesión se cierran,
   se apagan las luces y se abren despacio dejando ver la cuenta atrás; al terminar se vuelven a cerrar. */
const TELON={o:1,want:1,moving:0,panels:[]};
{const pw=SW/2+.45,ph=SH+1.1,top=SY+SH/2+.55;
  const mat=new THREE.MeshStandardMaterial({color:0x7a0d18,map:velvetTex,roughness:.82,side:THREE.DoubleSide}),
    fringeM=new THREE.MeshStandardMaterial({color:0xc8963a,roughness:.4,metalness:.7,emissive:0x3a2408,side:THREE.DoubleSide});/* flecos dorados abajo */
  for(const s of[-1,1]){const g=new THREE.PlaneGeometry(pw,ph,48,1);g.translate(-s*pw/2,0,0);/* borde exterior en x=0 */
    const P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i);P.setZ(i,Math.sin(x/pw*9*Math.PI*2)*.09)}g.computeVertexNormals();
    const m=new THREE.Mesh(g,mat);m.position.set(s*(SW/2+.45),top-ph/2,SZ+.42);
    const fr=new THREE.Mesh(new THREE.PlaneGeometry(pw,.14).translate(-s*pw/2,0,.1),fringeM);fr.position.y=-ph/2+.07;m.add(fr);m.visible=false;scene.add(m);TELON.panels.push(m)}}
function updateTelon(dt,want){
  if(want!==TELON.want){TELON.want=want;if(AU.on)noiseHit(want?420:560,'lowpass',want?1.6:.8,.22,want?160:240)}
  const sp=want>TELON.o?1/1.7:1/.8;TELON.o+=Math.sign(want-TELON.o)*Math.min(Math.abs(want-TELON.o),dt*sp);
  const e=TELON.o*TELON.o*(3-2*TELON.o),k=1-e*.9;/* abierto: cada paño queda recogido a un 10 % en su lado */
  TELON.panels.forEach(m=>{m.visible=TELON.o<.995;m.scale.set(k,1,1+e*1.6)})}

/* Proyector: cabina, haz y polvo */
const booth=plane(1.4,.5,new THREE.MeshBasicMaterial({color:0xfff1d6,toneMapped:false}));booth.rotation.y=Math.PI;booth.position.set(0,6.8,BACK-.01);scene.add(booth);
const A=new THREE.Vector3(0,6.8,BACK-.15);
const C=[[-SW/2,SY-SH/2],[SW/2,SY-SH/2],[SW/2,SY+SH/2],[-SW/2,SY+SH/2]].map(([x,y])=>new THREE.Vector3(x,y,SZ+.03));
const bp=[],bc=[];
for(let i=0;i<4;i++){const a=C[i],b=C[(i+1)%4];bp.push(A.x,A.y,A.z,a.x,a.y,a.z,b.x,b.y,b.z);bc.push(1,1,1,.22,.22,.22,.22,.22,.22)}
const beamG=new THREE.BufferGeometry();beamG.setAttribute('position',new THREE.Float32BufferAttribute(bp,3));beamG.setAttribute('color',new THREE.Float32BufferAttribute(bc,3));
const beamMat=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
scene.add(new THREE.Mesh(beamG,beamMat));
const DN=520,dBase=new Float32Array(DN*3),dPos=new Float32Array(DN*3),dPh=new Float32Array(DN);
for(let i=0;i<DN;i++){const t=Math.pow(Math.random(),.8);const tx=(Math.random()-.5)*SW,ty=SY+(Math.random()-.5)*SH;
  dBase[i*3]=A.x+(tx-A.x)*t;dBase[i*3+1]=A.y+(ty-A.y)*t;dBase[i*3+2]=A.z+(SZ-A.z)*t;dPh[i]=Math.random()*100}
const dustG=new THREE.BufferGeometry();dustG.setAttribute('position',new THREE.BufferAttribute(dPos,3));
const dustMat=new THREE.PointsMaterial({map:glowTex,size:.05,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,color:0xffffff});
scene.add(new THREE.Points(dustG,dustMat));

/* Techo estrellado */
const stars=new Float32Array(240*3);
for(let i=0;i<240;i++){stars[i*3]=(Math.random()-.5)*(W-1);stars[i*3+1]=H-.04;stars[i*3+2]=FRONT+2+Math.random()*(BACK-FRONT-2.5)}
const starG=new THREE.BufferGeometry();starG.setAttribute('position',new THREE.BufferAttribute(stars,3));
const starMat=new THREE.PointsMaterial({map:glowTex,size:.09,color:0xffd2a0,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.8});
scene.add(new THREE.Points(starG,starMat));

/* ---------- Contenido de la pantalla ---------- */
const grainP=sx.createPattern(grainC,'repeat');
const SWp=1024,SHp=440;
const DISPLAY='"Big Shoulders Display",Impact,"Arial Narrow",sans-serif';
const UI='"Instrument Sans",system-ui,sans-serif';

function grain(a){sx.save();sx.globalAlpha=a;const ox=Math.random()*256,oy=Math.random()*256;sx.translate(-ox,-oy);sx.fillStyle=grainP;sx.fillRect(ox,oy,SWp,SHp);sx.restore()}
function vignette(a){const g=sx.createRadialGradient(SWp/2,SHp/2,SHp*.35,SWp/2,SHp/2,SWp*.62);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${a})`);sx.fillStyle=g;sx.fillRect(0,0,SWp,SHp)}
function scratches(p){if(Math.random()<p){sx.strokeStyle=`rgba(255,255,255,${.15+Math.random()*.25})`;sx.lineWidth=1;const x=Math.random()*SWp;sx.beginPath();sx.moveTo(x,0);sx.lineTo(x+(Math.random()-.5)*8,SHp);sx.stroke()}
  if(Math.random()<p*1.5){sx.fillStyle='rgba(10,8,6,.6)';sx.beginPath();sx.arc(Math.random()*SWp,Math.random()*SHp,1+Math.random()*3,0,7);sx.fill()}}

function drawIdle(t){
  const g=sx.createRadialGradient(SWp/2,SHp/2,20,SWp/2,SHp/2,SWp*.6);g.addColorStop(0,'#1a080b');g.addColorStop(1,'#060203');
  sx.fillStyle=g;sx.fillRect(0,0,SWp,SHp);
  const flick=Math.random()>.975?.55:1;
  sx.save();sx.textAlign='center';sx.textBaseline='middle';
  sx.font=`800 110px ${DISPLAY}`;sx.shadowColor='rgba(255,43,61,.9)';sx.shadowBlur=30;
  sx.fillStyle=`rgba(255,70,85,${.88*flick})`;sx.fillText('Universo Optix',SWp/2,SHp/2+60);
  sx.shadowBlur=0;sx.font=`500 26px ${UI}`;sx.fillStyle='rgba(243,235,227,.55)';
  sx.fillText('Elige un cartel o abre la cartelera',SWp/2,SHp/2+138);sx.restore();
  grain(.35);vignette(.6);
  return .16;
}
function drawCountdown(t){
  const n=3-Math.floor(t),fr=t%1,cx=SWp/2,cy=SHp/2;
  sx.fillStyle='#a49e91';sx.fillRect(0,0,SWp,SHp);
  sx.beginPath();sx.moveTo(cx,cy);sx.arc(cx,cy,700,-Math.PI/2,-Math.PI/2+fr*Math.PI*2);sx.closePath();sx.fillStyle='rgba(30,26,22,.3)';sx.fill();
  sx.strokeStyle='rgba(30,26,22,.55)';sx.lineWidth=2;sx.beginPath();sx.moveTo(0,cy);sx.lineTo(SWp,cy);sx.moveTo(cx,0);sx.lineTo(cx,SHp);sx.stroke();
  sx.strokeStyle='rgba(250,248,240,.92)';sx.lineWidth=6;sx.beginPath();sx.arc(cx,cy,165,0,7);sx.stroke();
  sx.lineWidth=3;sx.beginPath();sx.arc(cx,cy,192,0,7);sx.stroke();
  sx.fillStyle='#1a1613';sx.font=`800 250px ${DISPLAY}`;sx.textAlign='center';sx.textBaseline='middle';sx.fillText(String(n),cx,cy+10);
  vignette(.7);grain(.9);scratches(.5);
  return .75+Math.random()*.12;
}
function fitFont(txt,max,size,weight,fam){let fs=size;sx.font=`${weight} ${fs}px ${fam}`;while(sx.measureText(txt).width>max&&fs>24){fs-=4;sx.font=`${weight} ${fs}px ${fam}`}return fs}
function drawBlack(){sx.fillStyle='#000';sx.fillRect(0,0,SWp,SHp)}
function drawMsg(a,b){drawBlack();sx.save();sx.textAlign='center';sx.textBaseline='middle';sx.fillStyle='#f3ece4';fitFont(a,900,64,800,DISPLAY);sx.fillText(a,SWp/2,SHp/2-20);
  sx.font=`400 22px ${UI}`;sx.fillStyle='rgba(243,236,228,.6)';sx.fillText(b,SWp/2,SHp/2+40);sx.restore();grain(.3);return .05}
function drawOutro(f,t){
  const a=Math.max(0,Math.min(1,t/1.1,(FINL-t)/1.1));
  drawBlack();sx.save();sx.globalAlpha=a;sx.textAlign='center';sx.textBaseline='middle';
  sx.fillStyle='#f3ece4';fitFont(f.title,900,120,800,DISPLAY);sx.fillText(f.title,SWp/2,SHp/2-34);
  sx.font=`500 24px ${UI}`;sx.fillStyle='rgba(243,236,228,.62)';sx.fillText(`${f.sub?f.sub+' · ':''}${f.year}`,SWp/2,SHp/2+42);
  sx.font=`600 16px ${UI}`;sx.fillStyle='rgba(243,236,228,.4)';sx.fillText('FRAN PERALTA · OPTIX STUDIO',SWp/2,SHp-52);
  sx.restore();grain(.4);scratches(.25);
  return .06*a+.02;
}
/* créditos: se muestran solo si el tráiler tiene f.credits = [{big},{r,n},{c},{gap}] */
function creditsFor(f){return f.credits||[]}
function drawCredits(f,t){
  sx.fillStyle='#020101';sx.fillRect(0,0,SWp,SHp);
  const L=creditsFor(f),LH=46,total=L.length*LH+SHp,y0=SHp+30-(t/CRED)*total;
  sx.save();sx.textBaseline='middle';
  L.forEach((l,i)=>{const y=y0+i*LH;if(y<-60||y>SHp+60)return;
    const a=Math.min(1,y/70,(SHp-y)/70);sx.globalAlpha=Math.max(0,a);
    if(l.big){sx.textAlign='center';sx.font=`800 72px ${DISPLAY}`;sx.fillStyle='#f3ece4';sx.fillText(l.big,SWp/2,y)}
    else if(l.c){sx.textAlign='center';sx.font=`400 22px ${UI}`;sx.fillStyle='rgba(243,236,228,.75)';sx.fillText(l.c,SWp/2,y)}
    else if(!l.gap){sx.textAlign='right';sx.font=`400 20px ${UI}`;sx.fillStyle='rgba(243,236,228,.55)';sx.fillText(l.r,SWp/2-16,y);
      sx.textAlign='left';sx.font=`600 24px ${UI}`;sx.fillStyle='#f3ece4';sx.fillText(l.n,SWp/2+16,y)}});
  sx.restore();grain(.35);scratches(.12);vignette(.5);
  return .07;
}
function drawEnded(f,t){
  const a=Math.min(1,t/2.5);
  const g=sx.createRadialGradient(SWp/2,SHp/2,20,SWp/2,SHp/2,SWp*.6);g.addColorStop(0,'#2a140d');g.addColorStop(1,'#0a0504');sx.fillStyle=g;sx.fillRect(0,0,SWp,SHp);
  sx.save();sx.globalAlpha=a;sx.textAlign='center';sx.textBaseline='middle';
  sx.font=`800 104px ${DISPLAY}`;sx.fillStyle='#f6e7d4';sx.shadowColor='rgba(255,170,100,.5)';sx.shadowBlur=30;sx.fillText('Gracias por venir',SWp/2,SHp/2-30);
  sx.shadowBlur=0;sx.font=`500 24px ${UI}`;sx.fillStyle='rgba(246,231,212,.6)';sx.fillText(`Siguiente sesión: ${nextFilm(f).title}`,SWp/2,SHp/2+56);
  sx.font=`500 17px ${UI}`;sx.fillStyle='rgba(246,231,212,.4)';sx.fillText('Fran Peralta · Optix Studio',SWp/2,SHp-48);
  sx.restore();grain(.3);vignette(.55);
  return .2;
}
