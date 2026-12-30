import {cafe} from './walkers.js'
import * as T from 'three'
import {dress} from './surfaces.js'
// Keep the surface continuous across the bevels and along each promenade.
export const intensity={value:.6}
const benches=[[-32,49.2,.02],[-22.8,49.1,.07],[-13.6,49,.143],[-4.4,47.65,.143],[4.8,46.52,.143],[13.8,46.1,.12]]
const stands=[[-17.86,49.5,.06],[.66,47.16,.145]]
const hydrants=[[-26.57,49.56],[10.18,46.68],[-3.67,44.7]]
const news=[[-8.65,48.3,.13],[17.34,45.73,.11]]
export function paving(m,trees,lights){
 const can=document.createElement('canvas');can.width=can.height=1536
 const ctx=can.getContext('2d')
 ctx.setTransform(5,0,0,-5,768,768)
 ctx.fillStyle='black';ctx.fillRect(-154,-154,308,308)
 ctx.globalCompositeOperation='lighter'
 function stamp(x,z,w,d,col,a=0){
  ctx.save();ctx.translate(x,z);ctx.rotate(-a);ctx.scale(w,d)
  const g=ctx.createRadialGradient(0,0,0,0,0,1)
  g.addColorStop(0,col);g.addColorStop(1,'#000')
  ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore()
 }
 for(const [x,z] of cafe){stamp(x,z,1.94,1.48,'#cd0000');stamp(x,z,.61,.61,'#c50000')}
 for(const [x,z,r] of trees)stamp(x,z,r*.82,r*.81,'#d50000')
 for(const [x,z,a] of benches)stamp(x,z,2.1,.79,'#e10000',a)
 for(const [x,z,a] of stands)stamp(x,z,1.43,.57,'#b40000',a)
 for(const [x,z] of hydrants)stamp(x,z,.49,.46,'#e70000')
 for(const [x,z,a] of news)stamp(x,z,.76,.65,'#ee0000',a)
 for(const [x,y,z] of lights){
   stamp(x,z,4.21,4.21,'#00c600')
   stamp(x,z,.59,.59,'#d70000')
 }
 for(let x=-37;x<15;x+=1.6)stamp(x,41.7,1.66,2.1,'#8c4200')
 const field=new T.CanvasTexture(can)
 field.anisotropy=2
 dress(m,'concrete')
 m.color.setRGB(.87,.84,.82);m.metalness=.06
 m.normalScale.setScalar(.35)
 m.onBeforeCompile=s=>{
   s.uniforms.pools={value:field};s.uniforms.watts=intensity
   s.vertexShader='varying vec2 slab;\n'+s.vertexShader.replace('#include <uv_vertex>',`
    #include <uv_vertex>
    slab=position.xz;
    vMapUv=vNormalMapUv=vRoughnessMapUv=slab*.191;
   `)
   s.fragmentShader='uniform sampler2D pools;uniform float watts;varying vec2 slab;\n'+s.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    vec2 sampleQ=texture2D(pools,.5+slab*(5./1536.)).rg;
    vec2 tile=slab/vec2(1.88,1.11);
    tile.x+=mod(floor(tile.y),2.)*.5;
    vec2 fw=fwidth(slab)/vec2(1.88,1.11);
    vec2 border=abs(fract(tile+.5)-.5);
    vec2 seams=1.-smoothstep(vec2(.005),.019+fw*.46,border);
    float tone=fract(17.61*fract(dot(floor(tile),vec2(.167,.418))));
    float detail=1.-smoothstep(.11,.69,max(fw.x,fw.y));
    diffuseColor.rgb*=.915+detail*(.21*(tone-.5)-.4*max(seams.x,seams.y)/(1.+10.*length(fw)));
   `).replace('#include <opaque_fragment>', 'outgoingLight=(outgoingLight+vec3(.167,.092,.038)*watts*sampleQ.g*sampleQ.g)*(1.-.74*sampleQ.r);\n#include <opaque_fragment>')
 }
}
export function quay(B,trees){
 // Reuse the street batch for tubes, tapered castings and wheel rims.
 const V=(x,y,z)=>new T.Vector3(x,y,z)
 function tube(a,b,r,R,m,n=6){
   const start=V(...a),end=V(...b),axis=end.clone().sub(start).normalize()
   const u=V(0,Math.abs(axis.y)>.92?0:1,Math.abs(axis.y)>.92?1:0).cross(axis).normalize()
   const v=axis.clone().cross(u),ring=[],cap=[]
   for(let i=0;i<n;i++){
     const t=i*Math.PI*2/n,delta=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v,Math.sin(t))
     ring.push(start.clone().addScaledVector(delta,r).toArray())
     cap.push(end.clone().addScaledVector(delta,R).toArray())
   }
   for(let i=0;i<n;i++){
     const j=(i+1)%n
     B.faces([ring[i],ring[j],cap[j],cap[i]],m)
   }
   if(n>5)B.faces(cap,m)
 }
 for(const [x,z] of hydrants){
   // Cast-iron barrel with a silver bonnet and hexagonal valve plugs.
   const cast=(y,Y,w,W,m)=>tube([x,y,z],[x,Y,z],w,W,m,8)
   cast(3.973,4.095,.244,.225,33)
   cast(4.09,4.676,.186,.159,33)
   cast(4.637,4.71,.221,.216,7)
   cast(4.71,4.839,.177,.084,7)
   cast(4.834,4.91,.054,.048,6)
   for(const s of [-1,1]){
     tube([x+.094*s,4.49,z],[x+.279*s,4.49,z],.117,.095,33,8)
     tube([x+.27*s,4.49,z],[x+.324*s,4.49,z],.109,.104,7,6)
   }
   tube([x,4.41,z+.105],[x,4.41,z+.244],.136,.127,33,8)
   tube([x,4.41,z+.236],[x,4.41,z+.285],.075,.075,7,6)
 }
 for(const [x,z,a] of stands){
   const at=(u,y,v=0)=>[x+u*Math.cos(a)+v*Math.sin(a),3.982+y,z+v*Math.cos(a)-u*Math.sin(a)]
   const pipe=(p,q,r,m)=>tube(at(...p),at(...q),r,r,m,4)
   // U-shaped steel rack, frame, chain stays, fork, saddle and swept bars.
   for(let side of [-1,1]){
     pipe([side*.33,0,-.19],[side*.33,.82,-.19],.052,6)
     pipe([side*.33,.82,-.19],[side*.247,.91,-.19],.052,6)
   }
   pipe([-.249,.91,-.19],[.249,.91,-.19],.052,6)
   const paint=x<0?34:17
   for(const k of [-1,1]){
     const wheel=t=>[k*.58+.338*Math.cos(t),.346+.338*Math.sin(t)]
     for(let i=0;i<16;i++){
       const t=i*Math.PI/8
       pipe(wheel(t),wheel(t+Math.PI/8),.034,33)
       if(i%4===0)pipe([k*.58,.346],wheel(t),.015,6)
     }
   }
   const hub=[-.58,.346],pin=[-.07,.315],seat=[-.24,.792],ear=[.423,.844]
   for(const [p,q] of [[hub,pin],[hub,seat],[seat,pin],[pin,ear],[seat,ear],[ear,[.58,.346]]])pipe(p,q,.039,paint)
   pipe(seat,[-.266,.91],.034,6)
   pipe(ear,[.384,1.013],.033,6)
   pipe([.384,1.013,-.19],[.384,1.013,.19],.036,33)
   const [X,Y,Z]=at(-.269,.887)
   B(X,Z,.274,.119,.069,33,Y,a)
 }
 for(const [x,z,a] of news){
   const part=(u,v,w,d,h,m,y)=>B(x+u*Math.cos(a)+v*Math.sin(a),z+v*Math.cos(a)-u*Math.sin(a),w,d,h,m,y,a)
   const paint=x<0?34:6
   part(0,0,.724,.487,.084,33,3.977)
   part(0,0,.526,.384,.451,paint,4.055)
   part(0,0,.76,.529,.762,paint,4.491)
   part(0,.267,.637,.05,.56,33,4.551)
   part(0,.296,.523,.024,.427,5,4.614)
   part(0,.319,.458,.025,.092,6,4.905)
   part(-.071,.318,.277,.022,.151,14,4.686)
   part(.209,.319,.088,.025,.176,16,4.667)
   part(0,.31,.48,.097,.062,7,5.108)
   part(0,0,.804,.582,.073,paint,5.253)
 }
 for(const [x,z] of trees){
   if(z<42||x>18||x< -36)continue
   B(x,z,1.56,1.56,.092,6,3.976)
   for(let i=-3;i<=3;i++)B(x+.195*i,z,.076,1.39,.047,15,4.068)
   for(let s of [-1,1]){
     B(x+.726*s,z,.112,1.54,.071,33,4.064)
     B(x,z+.718*s,1.398,.113,.071,33,4.064)
   }
   B(x,z,.69,.68,.054,33,4.11)
 }
 // A small curbside café; flare the cast bases, turn the crockery and
 // pitch each fabric panel independently. Seating anchors live with the patrons.
 for(const [x,z] of cafe){
   const post=(a,b,r,R,m,n=8)=>tube([x,a,z],[x,b,z],r,R,m,n)
   post(3.976,4.031,.26,.24,33)
   post(4.028,4.469,.069,.047,6)
   post(4.467,4.521,.414,.421,15,14)
   post(4.52,4.538,.427,.423,5,14)
   for(const s of [-1,1]){
     const u=x+s*.802
     B(u,z,.384,.398,.042,15,4.266)
     for(const i of [-1,1])for(const j of [-1,1]){
       const w=u+i*.164,v=z+j*.159
       tube([w,3.975,v],[w,4.275+(i===s?.415:0),v],.027,.023,33,4)
     }
     for(let j=0;j<2;j++)B(u+s*.168,z,.059,.361,.086,15,4.515+.107*j)
     const X=x+.229*s,Z=z-.118*s
     tube([X,4.538,Z],[X,4.56,Z],.108,.109,5,8)
     tube([X,4.555,Z],[X,4.665,Z],.052,.069,14,8)
     tube([X,4.664,Z],[X,4.671,Z],.056,.056,33,7)
   }
   if(x===-29)continue
   post(4.537,6.464,.032,.028,15)
   post(6.404,6.52,.087,.051,17)
   const p=(i,r,y)=>[x+r*Math.cos(i*Math.PI/5),y,z+r*Math.sin(i*Math.PI/5)]
   for(let i=0;i<10;i++){
     const tone=x===-34?34:14,edge=p(i,1.44,5.89),next=p(i+1,1.44,5.89)
     B.faces([[x,6.47,z],p(i+1,.91,6.2),p(i,.91,6.2)],tone)
     B.faces([p(i,.91,6.2),p(i+1,.91,6.2),next,edge],tone)
     B.faces([edge,next,p(i+1,1.44,5.79),p(i,1.44,5.79)],i%2?5:tone)
     tube([x,5.83,z],p(i,.91,6.191),.018,.016,6,4)
   }
 }
 // Quay edge: paired bollards, shallow rub strips and life rings at the outlooks.
 for(const [x,z,angle] of [[-31,61.85,.41],[-15.8,55.55,.143],[.6,53.16,.143],[18,50.66,.143],[30,48.98,.143],[43,47.81,.08]]){
   const at=(u,y,v=0)=>[x+u*Math.cos(angle)+v*Math.sin(angle),y,z+v*Math.cos(angle)-u*Math.sin(angle)]
   B(x,z,1.09,.54,.064,6,3.977,angle)
   for(const side of [-1,1]){
     tube(at(.29*side,4.03),at(.32*side,4.41),.145,.117,33,7)
     tube(at(.32*side,4.41),at(.32*side,4.51),.182,.176,33,7)
   }
   if(x< -24||x>32)continue
   tube(at(1.09,3.981),at(1.09,5.17),.051,.045,6,5)
   for(let j=0;j<16;j++){
     const rim=a=>at(1.09+.303*Math.cos(a*Math.PI/8),4.743+.303*Math.sin(a*Math.PI/8),.102)
     tube(rim(j),rim(j+1),.071,.071,j%4===0?5:34,5)
   }
 }
 // Slatted ipe promenade benches, cast legs and centre arm rest.
 for(let [x,z,a] of benches){
  const seat=(u,v,w,d,h,m,y)=>B(x+u*Math.cos(a)+v*Math.sin(a),z+v*Math.cos(a)-u*Math.sin(a),w,d,h,m,y,a)
  for(let j of [-1,0,1]){
   seat(0,.19*j,2.8,.157,.071,15,4.438)
   seat(0,-.25-.025*j,2.8,.09,.116,15,4.79+j*.136)
   seat(1.14*j,0,.067,.46,.44,6,4)
   seat(1.14*j,-.209,.069,.069,.6,6,4.41)
   seat(1.14*j,0,.068,.462,.061,6,4.681)
   seat(1.14*j,.21,.068,.056,.28,6,4.42)
   seat(1.14*j,0,.205,.57,.066,33,3.978)
  }
  seat(0,-.18,.467,.046,.14,17,4.8)
  seat(0,-.26,2.85,.112,.054,14,5.049)
 }
 for(const [x,z] of [[-29.5,49],[-11,48.61],[7.3,46.6]]){
   B(x,z,.67,.63,.88,6,3.99)
   B(x,z,.72,.68,.1,7,4.87)
   B(x,z,.54,.51,.02,1,4.97)
   for(let s of [-1,1])for(let j=-2;j<=2;j++)B(x+j*.132,z+s*.323,.045,.05,.73,15,4.08)
 }
}


