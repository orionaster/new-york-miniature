import * as T from 'three'
import {Sky} from 'three/addons/objects/Sky.js'

// At the model, the light and PMREM use the physical elevation of the sun.
// From the elevated display camera, the sky curves down toward the far edge
// of the stage. No camera roll, azimuth or screen UV enters this mapping.
export function sunset(renderer,scene){
 const sun=new T.Vector3(-.224,.115,-1).normalize()
 const sky=new Sky(), m=sky.material, u=m.uniforms
 sky.name='Golden hour · atmosphere'
 sky.scale.setScalar(16000)
 sky.renderOrder=920
 sky.frustumCulled=false
 sky.userData.studio=true
 u.sunPosition.value.copy(sun)
 u.turbidity.value=4.25
 u.rayleigh.value=2.87
 u.mieCoefficient.value=.006
 u.mieDirectionalG.value=.79
 // Filtered, periodic value noise for both cloud decks. It encodes no image.
 const noise=new Uint8Array(256*256)
 let seed=8391
 for(let k=0;k<noise.length;k++){
  seed=(Math.imul(1664525,seed)+1013904223)>>>0
  noise[k]=seed>>>24
 }
 const tile=new T.DataTexture(noise,256,256,T.RedFormat)
 tile.wrapS=tile.wrapT=T.RepeatWrapping
 tile.minFilter=T.LinearMipmapLinearFilter
 tile.magFilter=T.LinearFilter
 tile.generateMipmaps=true
 tile.needsUpdate=true
 u.weather={value:tile}
 u.time={value:0}
 u.horizon={value:.316}
 u.skyGain={value:1}
 // Extend the Preetham sky shipped with Three.js r180 (MIT).
 // Retain its wavelength-dependent extinction and Rayleigh/Mie scattering.
 // The common HDR output pass performs ACES and the display transformation.
 m.fragmentShader=`
 uniform sampler2D weather;
 uniform float time,horizon,skyGain;
 float vapour(vec2 pos){
   return texture2D(weather,(pos+.5)/256.).r;
 }
 float cloud(vec2 pos){
   mat2 r=mat2(1.91,.77,-.77,1.91);
   float f=.49*vapour(pos);
   pos=r*pos+41.; f+=.25*vapour(pos);
   pos=r*pos+17.; f+=.142*vapour(pos);
   pos=r*pos+57.; f+=.078*vapour(pos);
   pos=r*pos+29.; return f+.04*vapour(pos);
 }
 `+m.fragmentShader
 .replace('vec3 direction = normalize( vWorldPosition - cameraPosition );',`
   vec3 ray=normalize(vWorldPosition-cameraPosition);
   // Underwater mirror cameras and the probe at the origin see the
   // undistorted sky. The distant display sweep occupies the forward rays.
   float bend=horizon*step(0.01,cameraPosition.y);
   vec3 direction=normalize(vec3(ray.x,ray.y+bend*length(ray.xz),ray.z));
 `)
 .replace('L0 += ( vSunE * 19000.0 * Fex ) * sundisk;', '')
 .replace('gl_FragColor = vec4( retColor, 1.0 );',`
   float h=direction.y;
   float radius=length(direction-vSunDirection);
   float aureole=exp(-radius*10.5);
   float dusk=exp(-abs(h-.095)*12.5);
   vec3 zenith=vec3(.035,.063,.118)+vec3(.08,.13,.21)*smoothstep(.26,.85,h);
   vec3 air=zenith+retColor*retColor*vec3(.047,.025,.026);
   air+=vec3(.37,.124,.044)*dusk*(.19+.81*aureole);
   air+=vec3(.95,.39,.086)*aureole;
   air=mix(air,zenith,.84*smoothstep(.151,.309,h));
   vec3 skyLight=air;
   if(h>-.065){
     // Two different angular depths, illuminated from the sun-facing edge.
     vec2 wind=vec2(.018,.003)*time;
     vec2 p=direction.xz/(.146+max(h,-.05)*.69);
     vec2 q=p*vec2(3.12,7.6)+wind+vec2(73.8,18.51);
     float high=cloud(q*.68+vec2(.007*time,67.3));
     float f=cloud(q+vec2(1.55,2.2)*(high-.5));
     float edge=cloud(q+vec2(1.55,2.2)*(high-.5)+.24*normalize(vec2(.0001)+vSunDirection.xz-p*.23));
     float density=f+.18*(high-.5)-.18*(1.-smoothstep(.012,.085,radius));
     float coverage=smoothstep(.425,.663,density);
     float rim=clamp(2.55*(f-edge)+.24,0.,1.);
     float scatter=exp(-radius*4.6)*(.21+.79*dusk);
     vec3 lit=vec3(.036,.049,.076)+vec3(.076,.082,.097)*rim;
     lit+=vec3(1.,.389,.139)*scatter*(.13+.54*rim);
     vec3 veil=vec3(.15,.134,.143)+vec3(.47,.138,.067)*dusk*(.23+aureole);
     skyLight=mix(air,veil,smoothstep(.49,.79,high)*.43);
     skyLight=mix(skyLight,lit,.87*coverage);
     float corona=1./(1.+radius*radius*930.);
     float orb=1.-smoothstep(.0066,.00755,radius);
     skyLight+=(vec3(1.39,.647,.228)*corona+vec3(28.,17.,6.4)*orb)*(1.-.83*coverage);
   }
   vec3 lower=vec3(.021,.029,.047)+vec3(.034,.02,.012)*aureole;
   skyLight=mix(lower,skyLight,smoothstep(-.056,.074,h));
   gl_FragColor=vec4(max(skyLight,vec3(0.))*skyGain,1.);
 `)
 const probe=new T.Scene()
 probe.add(sky)
 const pm=new T.PMREMGenerator(renderer)
 const env=pm.fromScene(probe,.004,.1,5000,{size:128}).texture
 pm.dispose()
 scene.add(sky)
 return {sky,env,sun}
}
