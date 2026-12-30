import {sunset} from './sunset.js'
import * as T from 'three'
import {gallery} from './gallery.js'
export function studio(renderer,scene){
 const phase={value:.5},warm=false
 const cyc=gallery(renderer,scene,phase,warm)
 const indoor=scene.environment,evening=sunset(renderer,scene)
 evening.sky.visible=false
 let previousMode=null
 const sun=new T.DirectionalLight(),amb=new T.HemisphereLight(0xbad7ff,0xbc9488),rim=new T.DirectionalLight(0xd0e3ff)
 rim.position.set(150,125,175);sun.castShadow=true
 sun.shadow.mapSize.setScalar(innerWidth<700?1536:2560)
 Object.assign(sun.shadow.camera,{left:-180,right:180,top:237,bottom:-130,near:30,far:850})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.12;sun.shadow.bias=-.00009
 const beacon=new T.PointLight(0xffddb9,0,126),flood=new T.PointLight(0xffc481,0,147)
 beacon.position.set(-133,86,103);flood.position.set(45,41,120)
 scene.add(sun,rim,amb,beacon,flood)
 const mirror=new T.PerspectiveCamera(),matrix=new T.Matrix4(),size=new T.Vector2()
 const hdr=renderer.extensions.has('EXT_color_buffer_float')
 const type=hdr?T.HalfFloatType:T.UnsignedByteType
 const reflection=new T.WebGLRenderTarget(1,1,{type})
 // Bound the mirror pass by a circumscribed polygon around the water disk.
 // Expand for wave deflection, bilinear taps and subpixel motion.
 const perimeter=Array.from({length:32},(_,i)=>new T.Vector4(162*Math.cos(i*Math.PI/16),0,162*Math.sin(i*Math.PI/16),1))
 const pt=new T.Vector4()
 function cropMirror(){
   let x0=1,y0=1,x1=0,y1=0
   for(const v of perimeter){
     pt.copy(v).applyMatrix4(matrix)
     if(pt.w<=4){reflection.scissorTest=false;return true}
     const x=.5+.5*pt.x/pt.w,y=.5+.5*pt.y/pt.w
     x0=Math.min(x0,x);x1=Math.max(x1,x)
     y0=Math.min(y0,y);y1=Math.max(y1,y)
   }
   const w=reflection.width,h=reflection.height
   const x=Math.max(0,Math.floor(w*(x0-.048))),y=Math.max(0,Math.floor(h*(y0-.13)))
   const width=Math.min(w,Math.ceil(w*(x1+.048)))-x,height=Math.min(h,Math.ceil(h*(y1+.13)))-y
   if(width<=0||height<=0)return false
   reflection.scissor.set(x,y,width,height)
   reflection.scissorTest=true
   return true
 }
 const post=lens(renderer,type)
 let reducedTrees=[],branches=[],coarse=null
 function foliage(fast){
  if(!coarse){
   const pos=[],uv=[],tint=[]
   for(let i=0;i<3;i++){
    const dx=Math.cos(i*2.094)*1.22,dz=Math.sin(i*2.094)*1.22
    for(let [u,v] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
      const w=u*2-1
      pos.push(dx*w,.31+v*2.46,dz*w);uv.push(u,v);tint.push(.85,.88,.82)
    }
   }
   coarse=new T.BufferGeometry()
   for(let [name,data,count] of [['position',pos,3],['uv',uv,2],['color',tint,3]])coarse.setAttribute(name,new T.Float32BufferAttribute(data,count))
   coarse.computeVertexNormals()
   scene.traverse(o=>{
    if(o.parent?.name==='Canopy'&&o.isInstancedMesh){
      if(o.instanceColor)reducedTrees.push([o,o.geometry])
      else branches.push(o)
    }
   })
  }
  for(const [o,geo] of reducedTrees)o.geometry=fast?coarse:geo
  for(const o of branches)o.visible=!fast
 }
 function film(cam,base,n,t,d,moving,refresh,fast,golden){
   const day=Math.max(0,1-2*n),night=Math.max(0,2*n-1),dusk=1-day-night
   phase.value=n;beacon.intensity=9500*dusk+4150*night;flood.intensity=6700*dusk+3500*night
   if(previousMode!==golden){
     previousMode=golden;renderer.shadowMap.needsUpdate=true
     cyc.visible=!golden;evening.sky.visible=golden;cyc.userData.sunDeck.visible=golden
     scene.environment=golden?evening.env:indoor
     scene.environmentRotation.y=golden?0:2.58
     if(golden)sun.position.copy(evening.sun).multiplyScalar(416)
     else sun.position.set(-320,178,-171)
   }
   evening.sky.material.uniforms.time.value=t
   sun.color.set(golden?0xffa15c:0xffbf88).lerp(new T.Color(0xffead3),day).lerp(new T.Color(0x81aaff),night)
   sun.intensity=golden?5.45:5.05*dusk+3.38*day+.74*night
   scene.environmentIntensity=golden?.93:.335*dusk+.69*day+.075*night
   amb.intensity=golden?.94:.58*dusk+1.3*day+.16*night
   rim.intensity=golden?.53:.57*dusk+.87*day+.22*night
   renderer.getDrawingBufferSize(size)
   cam.updateMatrixWorld()
   const {sea,plinth}=base
   // Exact mirror pose every frame. The reflected trees alone have a fixed proxy.
   {
    const scale=.65;reflection.setSize(Math.ceil(size.x*scale),Math.ceil(size.y*scale))
    mirror.copy(cam);mirror.position.y*=-1
    mirror.projectionMatrix.elements[9]*=-1
    mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();mirror.up.set(0,-1,0)
    const dir=cam.getWorldDirection(new T.Vector3());dir.y*=-1
    mirror.lookAt(dir.add(mirror.position));mirror.updateMatrixWorld()
    matrix.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
    if(cropMirror()){
    plinth.visible=sea.visible=false;scene.background=new T.Color(.037,.051,.073).multiplyScalar(.94+day*2.3-night*.74)
    cyc.userData.sunDeck.visible=false;foliage(true)
    renderer.setRenderTarget(reflection);renderer.render(scene,mirror)
    foliage(false)
    plinth.visible=sea.visible=true;cyc.userData.sunDeck.visible=golden;scene.background=null
    }
   }
   const u=sea.material.uniforms
   u.sunDepth.value=sun.shadow.map?.texture;u.lightSpace.value.copy(sun.shadow.matrix)
   u.mirror.value=reflection.texture;u.proj.value=matrix;u.time.value=t;u.phase.value=n;u.solar.value.copy(sun.position).normalize();u.golden.value=+golden
   post(scene,cam,size,d,moving,n,fast)
 }
 film.probe=post.probe;return film
}
function lens(renderer,type){
 const rt=new T.WebGLRenderTarget(1,1,{type,samples:Math.min(innerWidth<740?2:4,renderer.capabilities.maxSamples)})
 rt.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType)
 const uniforms={pic:{value:rt.texture},depthPic:{value:rt.depthTexture},pixel:{value:new T.Vector2()},focus:{value:0},blur:{value:0},phase:{value:.5}}
 const material=new T.ShaderMaterial({uniforms,depthTest:false,depthWrite:false,
 vertexShader:`varying vec2 st; void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`varying vec2 st;
 uniform sampler2D pic,depthPic;
 uniform vec2 pixel;
 uniform float focus,blur,phase;
 float depth(vec2 u){return 16000./(4000.-texture2D(depthPic,u).x*3996.);}
 void main(){
  vec3 c=texture2D(pic,st).rgb;
  // Tame isolated specular outliers without smearing whole edges.
  vec3 l=texture2D(pic,st-vec2(pixel.x,0.)).rgb,rgt=texture2D(pic,st+vec2(pixel.x,0.)).rgb;
  vec3 u=texture2D(pic,st+vec2(0.,pixel.y)).rgb,dn=texture2D(pic,st-vec2(0.,pixel.y)).rgb;
  vec3 avg4=.25*(l+rgt+u+dn);
  c-=.58*max(vec3(0.),c-2.45*avg4-.205);
  // Limit narrow local extrema only. Monotonic gradients and step edges pass unchanged.
  vec3 ex=c-clamp(c,min(l,rgt),max(l,rgt)),ey=c-clamp(c,min(u,dn),max(u,dn));
  vec3 spike=mix(ex,ey,step(abs(ex),abs(ey)));
  // A distant pilaster can cover less than one pixel. Increase suppression
  // of isolated extrema there, with no camera-state or time thresholds.
  float footprint=smoothstep(.135,.338,focus*pixel.x*.462);
  c-=spike*smoothstep(vec3(.009),vec3(.111),abs(spike))*(.235+.161*footprint);
  vec3 comb=min(abs(ex)+abs(ey),vec3(.15));
  c+=clamp(avg4-c,-comb,comb)*(.19*footprint);
  float z=depth(st);
  float b=smoothstep(.066,.52,abs(z-focus)/focus)*blur*min(1.8,.0018/pixel.y);
  float occ=0.;vec3 glow=vec3(0.),soft=vec3(0.);
  vec2 v=vec2(1.,0.);
  for(int i=0;i<7;i++){
   v=mat2(-.737,.676,-.676,-.737)*v;
   float r=(float(i)+1.)/7.;
   float dif=z-depth(st+v*pixel*(1.+r*6.));
   occ+=smoothstep(.18,1.75,dif)*(1.-smoothstep(2.2,12.,dif));
   if(b>.2)soft+=texture2D(pic,st+v*pixel*b*sqrt(r)).rgb;
   vec3 hi=texture2D(pic,st+v*pixel*(1.+r*r*10.)).rgb;
   glow+=min(vec3(3.),max(hi-.59,0.));
  }
  c=mix(c,soft/7.,smoothstep(.2,1.25,b)*.77);
  c=c*(1.-.074*occ)+glow*.021;
  c=mix(c,vec3(dot(c,vec3(.2126,.7152,.0722))),.039);
  c*=1.-.47*dot(st-.5,st-.5);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>

 }`})
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),material),ortho=new T.OrthographicCamera(-1,1,1,-1,0,2)
 quad.frustumCulled=false
 function render(scene,cam,size,d,moving,n,fast){
  rt.setSize(size.x,size.y);uniforms.pixel.value.set(1/size.x,1/size.y)
  uniforms.focus.value=d;uniforms.blur.value=.46;uniforms.phase.value=n
  renderer.setRenderTarget(rt);renderer.render(scene,cam)
  renderer.setRenderTarget(null);renderer.render(quad,ortho)
 }
 // Read one resolved depth texel at the start of a gesture. No per-wheel
 // raycast through every building, no GPU readback during a drag.
 const sample=new T.WebGLRenderTarget(1,1,{depthBuffer:false})
 const probeMat=new T.ShaderMaterial({
   uniforms:{depthPic:uniforms.depthPic,at:{value:new T.Vector2()}},
   vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`uniform sampler2D depthPic;uniform vec2 at;
    void main(){
     float z=texture2D(depthPic,at).x;
     float d=16000./(4000.-3996.*z);
     float code=floor(min(4095.,d)*4096.);
     gl_FragColor=vec4(floor(code/65536.),mod(floor(code/256.),256.),mod(code,256.),255.)/255.;
    }`,depthWrite:false,depthTest:false
 })
 const pix=new Uint8Array(4)
 render.probe=(x,y)=>{
  if(rt.width<2)return 0
  const prev=renderer.getRenderTarget()
  try{
    probeMat.uniforms.at.value.set(x,1-y)
    quad.material=probeMat
    renderer.setRenderTarget(sample);renderer.render(quad,ortho)
    renderer.readRenderTargetPixels(sample,0,0,1,1,pix)
    return (pix[0]*65536+pix[1]*256+pix[2])/4096
  }finally{quad.material=material;renderer.setRenderTarget(prev)}
 }
 return render
}
