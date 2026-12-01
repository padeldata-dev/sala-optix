/* Postprocesado: bloom y gradación cinematográfica. */
/* ---------- Postprocesado: bloom + gradación cinematográfica ---------- */
const GradeShader={
  uniforms:{tDiffuse:{value:null},uTime:{value:0},uExposure:{value:1.15},uRes:{value:new THREE.Vector2(1,1)},uGrain:{value:.045}},
  vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
  fragmentShader:`uniform sampler2D tDiffuse;uniform float uTime,uExposure,uGrain;uniform vec2 uRes;varying vec2 vUv;
vec3 fit(vec3 v){vec3 a=v*(v+0.0245786)-0.000090537;vec3 b=v*(0.983729*v+0.4329510)+0.238081;return a/b;}
vec3 aces(vec3 c){const mat3 I=mat3(vec3(0.59719,0.07600,0.02840),vec3(0.35458,0.90834,0.13383),vec3(0.04823,0.01566,0.83777));
  const mat3 O=mat3(vec3(1.60475,-0.10208,-0.00327),vec3(-0.53108,1.10813,-0.07276),vec3(-0.07367,-0.00605,1.07602));
  c*=uExposure/0.6;c=I*c;c=fit(c);c=O*c;return clamp(c,0.0,1.0);}
vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(c,vec3(1.0/2.4))-0.055,step(0.0031308,c));}
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  vec2 d=vUv-0.5;float r2=dot(d,d);vec2 off=d*r2*0.012;
  vec3 c=vec3(texture2D(tDiffuse,vUv+off).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv-off).b);
  c=aces(c);
  float l=dot(c,vec3(0.2126,0.7152,0.0722));
  c=mix(c*vec3(0.93,0.99,1.07),c*vec3(1.06,1.0,0.93),smoothstep(0.04,0.55,l));
  c=mix(vec3(l),c,1.08);
  c*=1.0-smoothstep(0.12,0.62,r2)*0.5;
  c=srgb(clamp(c,0.0,1.0));
  c+=(hash(floor(vUv*uRes)+fract(uTime*7.13)*97.0)-0.5)*uGrain;
  gl_FragColor=vec4(c,1.0);}`
};
let composer=null,bloom=null,grade=null,bokeh=null,dofK=0;
const glowBase=lampGlows.map(m=>m.opacity),salaGlowBase=salaGlow.material.opacity;
function buildComposer(){
  if(composer){try{composer.renderTarget1.dispose();composer.renderTarget2.dispose();composer.passes.forEach(p=>{if(p.renderTargetDepth)p.renderTargetDepth.dispose();if(p.dispose)p.dispose()})}catch(e){}}
  composer=bloom=grade=bokeh=null;dofK=0;
  try{
    if(Q!=='baja'&&THREE.EffectComposer&&THREE.UnrealBloomPass&&!/[?&]sinefectos\b/.test(location.search)){
      const gl2=renderer.capabilities.isWebGL2;
      /* stencilBuffer:true hace que three use un búfer de profundidad de 24 bits (por defecto es de 16 y provoca parpadeos a distancia) */
      const opts={type:gl2?THREE.HalfFloatType:THREE.UnsignedByteType,format:THREE.RGBAFormat,stencilBuffer:true};
      const rt=gl2&&Q==='alta'&&!lowTier&&THREE.WebGLMultisampleRenderTarget?new THREE.WebGLMultisampleRenderTarget(innerWidth,innerHeight,opts):new THREE.WebGLRenderTarget(innerWidth,innerHeight,opts);
      composer=new THREE.EffectComposer(renderer,rt);
      composer.addPass(new THREE.RenderPass(scene,camera));
      if(Q==='alta'&&!touch&&THREE.BokehPass){bokeh=new THREE.BokehPass(scene,camera,{focus:3,aperture:0,maxblur:.007,width:innerWidth,height:innerHeight});bokeh.renderTargetDepth.stencilBuffer=true;bokeh.enabled=false;composer.addPass(bokeh)}
      bloom=new THREE.UnrealBloomPass(new THREE.Vector2(innerWidth,innerHeight),.9,.55,1.0);
      if(Q!=='alta'){const os=bloom.setSize.bind(bloom);bloom.setSize=(w,h)=>os(Math.max(2,Math.round(w*.5)),Math.max(2,Math.round(h*.5)))}  /* resplandor a media resolución */
      composer.addPass(bloom);
      grade=new THREE.ShaderPass(GradeShader);composer.addPass(grade);
      renderer.toneMapping=THREE.NoToneMapping;document.body.classList.add('post');
      lampGlows.forEach(m=>m.opacity=.16);salaGlow.material.opacity=.22;
      return}
  }catch(e){composer=bloom=grade=bokeh=null}
  renderer.toneMapping=THREE.ACESFilmicToneMapping;document.body.classList.remove('post');
  lampGlows.forEach((m,i)=>m.opacity=glowBase[i]);salaGlow.material.opacity=salaGlowBase;
}
buildComposer();
function applyPR(){const pr=prBase*prScale;renderer.setPixelRatio(pr);if(composer)composer.setPixelRatio(pr);resize()}
