import * as T from 'three'
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js'
import hdr from './softbox.js'
// The sweep is fixed to the tabletop, in model coordinates. Never move it with the camera.
export function gallery(renderer,scene,phase,warm){
 const src=new HDRLoader().parse(Uint8Array.from(atob(hdr),s=>s.charCodeAt(0)).buffer)
 const pixels=src.data
 // Keep softbox luminance and angular extent but tame very hot bulbs.
 for(let i=0;i<pixels.length;i+=4){
  const from=T.DataUtils.fromHalfFloat,to=T.DataUtils.toHalfFloat
  let peak=Math.max(from(pixels[i]),from(pixels[i+1]),from(pixels[i+2]))
  const k=1/(1+.026*peak)
  for(let j=0;j<3;j++)pixels[i+j]=to(from(pixels[i+j])*k*[1,.976,.975][j])
 }
 const map=new T.DataTexture(pixels,src.width,src.height,T.RGBAFormat,T.HalfFloatType)
 map.flipY=true;map.colorSpace=T.LinearSRGBColorSpace;map.mapping=T.EquirectangularReflectionMapping
 map.magFilter=map.minFilter=T.LinearFilter;map.needsUpdate=true
 const pm=new T.PMREMGenerator(renderer),target=pm.fromEquirectangular(map)
 scene.environment=target.texture;scene.environmentRotation.y=2.58
 pm.dispose();map.dispose()
 const section=[new T.Vector2(0,-16.03)]
 for(let i=0;i<=48;i++){
   const a=Math.PI*.5*i/48
   section.push(new T.Vector2(330+226*Math.sin(a),-16.03+226*(1-Math.cos(a))))
 }
 section.push(new T.Vector2(556,1220),new T.Vector2(0,1220))
 const sweep=new T.Mesh(new T.LatheGeometry(section,192),new T.ShaderMaterial({
  side:T.BackSide,uniforms:{phase,warm:{value:+warm}},
  vertexShader:`varying vec3 P,N;
   void main(){P=position;N=-normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`
  varying vec3 P,N;uniform float phase,warm;
  float grain(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
  float lobe(vec3 d,vec3 s,float a){return pow(max(.0,dot(d,normalize(s))),a);}
  void main(){
   float day=max(0.,1.-phase*2.),night=max(0.,phase*2.-1.),dusk=1.-night-day;
   float r=length(P.xz);
   vec3 n=normalize(N),viewDir=normalize(cameraPosition-P);
   vec3 delta=P-vec3(-300.,270.,-169.);
   float light=1./(1.+dot(delta,delta)*.000008);
   float floorL=1.-smoothstep(330.,551.,r);
   float vign=exp(-.000009*pow(max(0.,P.y+25.),2.));
   float angle=dot(normalize(P.xz+.0001),normalize(vec2(-.72,-.86)));
   float left=exp((angle-1.)*3.5);
   float right=exp((dot(normalize(P.xz+.0001),normalize(vec2(.81,-.74)))-1.)*3.4);
   vec3 slate=mix(vec3(.037,.048,.068),vec3(.072,.057,.052),warm);
   vec3 wall=(slate*(.29+vign*.59)+vec3(.042,.056,.091)*right*vign);
   wall+=mix(vec3(.119,.095,.079),vec3(.49,.221,.095),warm)*left*vign;
   vec3 floorColor=mix(vec3(.042,.049,.062),vec3(.089,.076,.065),warm);
   vec3 polished=reflect(-viewDir,n);
   float soft=lobe(polished,vec3(-.86,.53,-.48),8.);
   floorColor+=vec3(.17,.115,.066)*soft*(.82+.95*warm)+vec3(.055,.073,.096)*lobe(polished,vec3(.65,.61,.74),5.);
   float shade=smoothstep(132.,217.,length(P.xz-vec2(19.,11.)));
   float seat=1.-exp(-max(0.,r-159.)*.137);
   floorColor*=mix(.18,1.,shade)*mix(.05,1.,seat);
   vec3 color=mix(wall,floorColor,floorL);
   color*=.83+.45*light;
   color*=mix(vec3(1.),vec3(1.6,1.76,2.03),day);
   color=mix(color,vec3(.008,.015,.033)*(.35+.65*vign)*mix(1.,seat*shade,floorL)+.065*color,night);
   color*=.968+.064*grain(floor(P.xz*4.2+P.y));
   gl_FragColor=vec4(color,1.);
  }`}))
 sweep.renderOrder=900;sweep.frustumCulled=false;scene.add(sweep)
 // Tall viewports can see past the front opening of the cyclorama.
 // Extend the same finish to the edge of the lens, without wrapping a wall
 // in front of the camera or travelling with the viewer.
 const outside=new T.RingGeometry(326,9000,192)
 outside.rotateX(Math.PI*.5);outside.translate(0,-16.08,0)
 const apron=new T.Mesh(outside,sweep.material)
 apron.renderOrder=901;sweep.add(apron)
 const surface=new T.CircleGeometry(438,160)
 surface.rotateX(-Math.PI/2)
 const deck=new T.Mesh(surface,new T.ShaderMaterial({
   transparent:true,depthWrite:false,
   vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec3 p;
   void main(){
    float r=length(p.xz);
    vec3 eye=normalize(cameraPosition-vec3(p.x,-16.,p.z));
    vec3 refl=reflect(-eye,vec3(0.,1.,0.));
    float sheen=pow(max(0.,dot(refl,normalize(vec3(-.224,.115,-1.)))),32.);
    float contact=(1.-exp(-max(0.,r-159.)*.094))*mix(.17,1.,smoothstep(144.,216.,length(p.xz-vec2(4.,21.))));
    vec3 c=vec3(.032,.035,.049)+vec3(.24,.094,.034)*sheen;
    gl_FragColor=vec4(c*contact,1.-smoothstep(236.,424.,r));
   }`
 }))
 deck.position.y=-16.03;deck.visible=false;deck.renderOrder=-100;scene.add(deck)
 sweep.userData.sunDeck=deck
 return sweep
}
