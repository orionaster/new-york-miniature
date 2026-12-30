import {arcades} from './arcades.js'
import {walkers} from './walkers.js'
import {crowns} from './crowns.js'
import {quay,paving} from './quay.js'
import {sampleBlock} from './block.js'
import {skyline} from './skyline.js'
import {traffic} from './traffic.js'
import {marine} from './marine.js'
import {dress,warehouse,tenement} from './shops.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {grove} from './trees.js'
import {townSeed} from './kit.js'
import * as T from 'three'
import {mat,PI,tex,disk,add,group,block,poly,batch,finishes,R,pick} from './kit.js'
import {landmarks} from './towers.js'
import {liberty} from './liberty.js'
import {bridge} from './bridge.js'
import {park} from './park.js'
import {pedestal} from './base.js'
const sand=mat(0x736150),stone=mat(0xa59a8f),grass=mat(0x475434),pave=mat(0x817d79,.27,.37),street=mat(0x505255)
export async function model(scene){

 const world=group(scene)
 const base=pedestal(world),poi={}
 townSeed()
 function point(id,g){g.userData.id=id;poi[id]=g;return g}
 const island=group(world,0,0,0,.23)
 const edge=[[-131,-27],[-108,-82],[-65,-112],[-38,-124],[39,-123],[94,-96],[113,-66],[118,-33],[118,34],[99,45],[38,50],[-18,58],[-34,65],[-60,55],[-79,34],[-117,22]]
 function pier(g,edge){
   base.addShore(g,edge)
   poly(g,edge,3.4,-1.4,sand,.54)
   poly(g,edge,1.11,2.21,stone,.19)
   poly(g,edge.map(([x,z])=>[x*.988,z*.988]),.5,3.35,g===island?pave:mat(0x746d65,.12,.74),.12)
 }
 pier(island,edge)
 const parkG=point('park',group(island,86,4.04,-3))
 parkG.add(park())
 const props=batch(island,.51),B=(x,z,w,d,h,m,y=4,a=0)=>props.box(x,z,y,w,d,h,a,m)
 B.faces=props.faces
 const trees=[],lights=[]
 function tree(x,z,r=1.9+R()*1.15){
   trees.push([x,z,r])
 }
 // Quays, pavements and avenues laid out in the model's own coordinate frame.
 function avenue(x,z,len,a=0,w=5.6){
   const c=Math.cos(a),s=Math.sin(a)
   function part(u,v,W,D,t,y){B(x+c*u+s*v,z-s*u+c*v,W,D,.012,t,y,a)}
   part(0,0,w,len,40,3.998)
   for(let j=-len/2+1;j<len/2;j+=3.4)part(0,j,.157,1.65,5,4.012)
   for(let sign of [-1,1]){
    part(w*.47*sign,0,.125,len,5,4.012)
    for(let j=-len/2+2;j<len/2-1;j+=2.6){
     const u=sign*(w*.5+.28),X=x+c*u+s*j,Z=z-s*u+c*j
     if([-44,22,56,-98].some(t=>Math.abs(X-t)<3.5)&&[-50,18,-84].some(t=>Math.abs(Z-t)<3.5))continue
     B(X,Z,.35,2.55,.18,5,4.02,a)
    }
   }
 }
 avenue(-44,-24,153);avenue(22,-31,155);avenue(56,-29,147,0,4.6)
 avenue(-1,-50,223,PI/2);avenue(-16,18,146,PI/2);avenue(0,-84,184,PI/2,4.35)
 avenue(-98,-22,104,0,4)
 for(let x of [-44,22,56])for(let z of [-50,18,-84])for(let j=-2;j<=2;j++)for(let f of [-1,1])B(x+j,z+f*4,.565,1.49,.012,5,4.014)
 for(let x of [-48,-40,26,52,60,113])for(let z=-72;z<(x<0?45:39);z+=5.3){
   if(Math.abs(z+50)<4||Math.abs(z-18)<4||x>110&&(z< -50||z>30))continue
   tree(x,z,1.75+R()*.86)
   if(R()>.48){B(x,z,.27,.27,4,6);B(x,z,.76,.76,.69,8,7.94);B(x,z,.94,.94,.12,6,8.63);lights.push([x,8.27,z])}
 }
 for(let x=-94;x<98;x+=5.1){if([-44,22,56].some(v=>Math.abs(v-x)<3.55))continue;tree(x,-54,2.21);if(x<54)tree(x,22,1.64)}
 for(let x=-30;x<108;x+=4.5)if(Math.abs(x-22)>3&&Math.abs(x-56)>3)tree(x,45.6-Math.max(0,x)*.061)
 for(let x=-119;x<=-63;x+=6)tree(x,18+(x+115)*.28)

 for(let i=0;i<edge.length;i++){
   const [x,z]=edge[i],[X,Z]=edge[(i+1)%edge.length],n=Math.ceil(Math.hypot(X-x,Z-z)/2.25),a=Math.atan2(z-Z,X-x)
   for(let j=0;j<n;j++){
     let u=x+(X-x)*j/n,v=z+(Z-z)*j/n
     B(u*1.008,v*1.008,.46,.52,3.6,6,.04,a)
     B(u*.998,v*.998,.21,.21,1.32,6,3.71)
     B(u*.998,v*.998,2.42,.155,.135,7,4.94,a)
     if(j%5===0){
       B(u*.98,v*.98,.124,.124,3.47,6,3.83)
       B(u*.98,v*.98,.35,.35,.34,6,3.97)
       B(u*.98,v*.98,.24,.24,.58,6,4.27)
       B(u*.98,v*.98,.44,.44,.088,6,7.18)
       B(u*.98,v*.98,.39,.39,.59,8,7.23)
       B(u*.98,v*.98,.53,.53,.12,6,7.82)
       lights.push([u*.98,7.55,v*.98])
     }
   }
 }
 const tank=mat(0x75503a,.14,.71),tin=mat(0x403836,.69,.35)
 function house(x,z,w,d,h,style=pick([0,1,11,11,4,12,13,2,3])){
   let cap=pick([14,16,7,15])
   B(x,z,w+.12,d+.08,1.2,14,3.96)
   B(x,z,w+.39,d+.37,.147,6,3.96)
   B(x,z,w,d,h,style,5)
   B(x,z,w+.43,d+.43,.24,cap,6.094)
   B(x,z,w+.32,d+.32,.63,cap,h+5)

   const roof=h+5.63
   B(x,z,w-.32,d-.32,.09,6,roof)
   for(let s of [-1,1]){
     B(x+s*.49*w,z,.23,d,.47,cap,roof)
     B(x,z+s*.49*d,w,.23,.47,cap,roof)
     B(x+.39*w*s,z-.36*d,.68,.77,1.7,15,roof)
     B(x+.39*w*s,z-.36*d,.84,.91,.21,6,roof+1.7)
   }
   const tower=Math.sin(x*35+z*3)<-.59&&h>13
   if(tower){
    const u=x+w*.12,v=z+d*.062,y=roof+4.3
    // X-braced trestle and carrying beams underneath the tank.
    for(let q of [-1,1]){
     B(u+q*1.02,v,.24,2.69,.24,6,y-.24)
     for(let r of [-1,1]){
      B(u+q*1.02,v+r*1.02,.18,.18,4.3,6,roof)
      B(u+q*1.02,v+r*1.02,.36,.36,.24,14,roof)
      const P=(s,dy)=>[u+s*1.02,roof+dy,v+r*1.02]
      B.faces([P(q,.28),P(q,.53),P(-q,4.01),P(-q,3.76)],33)
     }
    }
    add(island,new T.CylinderGeometry(1.65,1.65,3.4,16),tank,u,y+1.7,v)
    add(island,new T.ConeGeometry(1.89,1.03,16),tin,u,y+3.88,v)
    for(let i=0;i<4;i++)disk(island,1.69,.105,y+.27+i*.94,tin,u,v,16)
   }
   tenement(B,x,z,w,d,h,style,tower,R()>.21)
   dress(B,x,z,w,d,h,style)
 }
 const towers={empire:[-9,-14,.409,.414,.035],wtc:[-73,-25,.394,.307,-.49],chrysler:[36.8,-11,.47,.477,-.05]}
 const builders={}
 for(const [id,[x,z,w,h,a]] of Object.entries(towers)){
   let node=point(id,group(island,x,4.15,z,a))
   node.scale.set(w,h,w);builders[id]=batch(node)
 }
 landmarks({geo:()=>[0,0],box:(...args)=>builders[args[8]].box(...args),faces:(p,m,id)=>builders[id].faces(p,m)})
 for(let b of Object.values(builders))b.finish()
 await crowns(poi)
 skyline(B)
 sampleBlock(island)
 quay(B,trees)
 paving(pave,trees,lights)
 for(let lot of [[-20,7,14,13,19,12],[12,7,10,14,18,11],[35,9,11,8,16,13],[-67,28,13,10,14,4],[-55,33,10,16,27,0],[47,31,9,13,13,11],[-55,-42,8,7,21,12],[-88,-42,8,6,24,13]])house(...lot)
 props.finish()

 for(let i=0;i<trees.length*13;i++)R()
 grove(island,trees.map(([x,z,r])=>[x,4,z,r]))
 const fort=group(world,-104,0,65,.23)
 const star=(a,b,n=11)=>Array.from({length:n*2},(_,i)=>[Math.sin(i*PI/n)*(i%2?a:b),Math.cos(i*PI/n)*(i%2?a:b)])
 disk(fort,30.7,2.95,.21,sand);disk(fort,30.2,.6,1.95,stone);disk(fort,29.3,.6,2.35,grass)
 poly(fort,star(18.7,26.8),3.9,2.5,sand,.5);poly(fort,star(18.9,27.1),.52,6.5,stone,.23)
 poly(fort,star(17.5,24),.33,7.2,grass,.12)
 let groveFort=[];for(let i=0;i<14;i++){
  const a=(i+.21)*2*PI/14
  groveFort.push([26.5*Math.sin(a),2.53,26.5*Math.cos(a),1.82])
 }
 grove(fort,groveFort)
 const statue=point('liberty',group(fort,0,7.6,0,-.165));statue.add(await liberty())
 statue.scale.setScalar(.891)
 const span=point('bridge',group(world,46.8,0,79.7,.46));span.scale.setScalar(.967);span.add(bridge())
 pier(world,[[-75,98],[-60,94],[-32,101],[-17,115],[-5,135],[-12,148],[-48,144],[-68,129]])
 pier(world,[[112,17],[136,-8],[150,2],[147,43],[131,75],[120,68],[114,49]])
 const storefronts=[];const neighborhood=batch(world,.50)
 for(let [x,z] of [[-64,107],[-53,105],[-41,108],[-45,136],[-33,138],[-21,137],[126,16],[138,12],[129,52],[127.5,62.45]]){
   let h=6+R()*7,w=8+R()*1.4,a=.40
   storefronts.push({x,z,w,a})
   warehouse(neighborhood,x,z,w,h,a,pick([4,4,0,11,12,13]),storefronts.length-1)
 }
 for(let [x,z,yaw,len] of [[-49,127,.46,21],[138.7,33.8,.46,14]]){
   neighborhood.box(x,z,4,len,10,.28,yaw,16)
   for(let sign of [-1,1])neighborhood.box(x+sign*2.37,z+sign*4.7,4.3,len,.5,.62,yaw,5)
 }
 // Waterfront rail follows the actual edge of the small pier.
 const promenade=[]
 for(let j=0;j<=18;j++){
   let x=-46+1.85*j,z=144.1+(x+48)/9-.43
   neighborhood.box(x,z,3.65,.111,.111,1.19,0,6)
   if(j<18)for(let h of [4.22,4.82])neighborhood.box(x+.925,z+.103,h,1.89,.07,.071,-.1107,6)
   if(j%5===0){
    neighborhood.box(x,z-.25,3.94,.117,.117,2.94,0,6)
    neighborhood.box(x,z-.25,3.94,.31,.31,.49,0,6)
    neighborhood.box(x,z-.25,6.85,.31,.31,.45,0,8)
    for(let y of [6.78,7.3])neighborhood.box(x,z-.25,y,.43,.43,.091,0,6)
    promenade.push([x,7.06,z-.25])
   }
 }
 // Cast-iron rail and stone coping along the outer edge of the eastern pier.
 // Breaks in the railing leave the bridge approach open.
 for(const [x,z,X,Z,n] of [[147.72,3,146.2,23,10],[144.04,44,137.89,56.26,7],[129.17,72.45,120.07,66.65,5],[-72.64,99.74,-58.87,96.23,7],[-58.87,96.23,-33.1,102.2,13]]){
  const dx=(X-x)/n,dz=(Z-z)/n,L=Math.hypot(dx,dz),a=Math.atan2(-dz,dx)
  for(let j=0;j<n;j++){
   const u=x+dx*j,v=z+dz*j
   neighborhood.box(u+dx/2,v+dz/2,3.474,L-.04,.51,.64,a,14)
   for(let b of [4.53,5])neighborhood.box(u+dx/2,v+dz/2,b,L,.077,.075,a,33)
   neighborhood.box(u,v,3.967,.121,.121,1.166,a,33)
   if(j%5===1){
    neighborhood.box(u,v,4.096,.36,.36,.39,a,6)
    neighborhood.box(u,v,4.445,.131,.131,2.227,a,33)
    neighborhood.box(u,v,6.643,.323,.323,.409,a,8)
    for(let y of [6.56,7.05])neighborhood.box(u,v,y,.414,.414,.098,a,6)
   }
  }
  neighborhood.box(X,Z,3.971,.157,.157,1.219,a,6)
 }
 neighborhood.finish()
 await arcades(world,storefronts)
 let groveBridge=[];for(let i=0;i<23;i++){
   let x=-65+R()*44,z=100+R()*38
   if(z>105&&Math.abs((x+40)*.49+z-123)>8) groveBridge.push([x,4,z,1.96])
 }
 grove(world,groveBridge)
 // Consolidate repeated boat and tank pieces in their parent coordinate frames.
 for(let parent of [island,...world.children[0].children.slice(2)]){
  const byMat=new Map()
  for(const mesh of parent.children){
   if(!mesh.isMesh||mesh.material.transparent||!mesh.geometry.index||mesh.isInstancedMesh)continue
   if(!byMat.has(mesh.material))byMat.set(mesh.material,[])
   byMat.get(mesh.material).push(mesh)
  }
  for(const [mat,meshes] of byMat)if(meshes.length>1){
    const pieces=meshes.map(mesh=>{mesh.updateMatrix();return mesh.geometry.clone().applyMatrix4(mesh.matrix)})
    const geo=mergeGeometries(pieces)
    if(geo){parent.remove(...meshes);add(parent,geo,mat)}
  }
 }
 const drive=traffic(island,span),sail=marine(world,base.ships,base)
 const step=walkers(island,span,world)
 base.crowds=step.crowds;base.cars=drive.sources
 base.tick=(t,n)=>{drive(t,n);sail(t,n);step(t,n)}
 world.traverse(m=>{if(m.isMesh&&!m.userData.studio){m.castShadow=!m.userData.moving&&!m.material.transparent;m.receiveShadow=true}})
 const halo=tex(64,64,c=>{const g=c.createRadialGradient(32,32,0,32,32,32)
 for(const [stop,alpha] of [[0,1],[.1,.78],[.25,.31],[.59,.086],[1,0]])g.addColorStop(stop,'rgba(255,204,93,'+alpha+')')
 c.fillStyle=g;c.fillRect(0,0,64,64)})
 world.updateMatrixWorld(true)
 const places=[],factors=[]
 function spark(g,x,y,z,size,k){
  const v=new T.Vector3(x,y,z).applyMatrix4(g.matrixWorld)
  places.push(...v.toArray());factors.push(size*g.getWorldScale(new T.Vector3()).x,k)
 }
 for(let p of promenade)spark(world,...p,3.6,.69)
 for(let [x,y,z] of lights)spark(island,x,y,z,5.8,.86)
 for(let i=-92;i<=92;i+=8)for(let s of [-1,1])spark(span,i,12.6-5.7*(i/100)**2,s*5.24,4.4,.66)

 spark(statue,-7.435,97.23,3.017,11,1)
 spark(poi.empire,0,378,0,28,.53);spark(poi.wtc,0,540,0,19,1)
 const lightsGeo=new T.BufferGeometry()
 lightsGeo.setAttribute('position',new T.Float32BufferAttribute(places,3))
 lightsGeo.setAttribute('factors',new T.Float32BufferAttribute(factors,2))
 base.halos=new T.Points(lightsGeo,new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{time:{value:0},power:{value:0},halo:{value:halo},height:{value:850}},
  vertexShader:`uniform float time;attribute vec2 factors;uniform float height;varying float bright;
  void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=height*factors.x*1.09*projectionMatrix[1][1]*.5/gl_Position.w;bright=factors.y*(.984+.016*sin(time*.39+position.x*.38+position.z));}`,
  fragmentShader:`uniform float power;uniform sampler2D halo;varying float bright;
  void main(){gl_FragColor=texture2D(halo,gl_PointCoord);gl_FragColor.a*=power*bright;}`
 }))
 base.halos.onBeforeRender=r=>{base.halos.material.uniforms.height.value=r.getRenderTarget()?.height||r.domElement.height}
 world.add(base.halos)
 return {world,base,poi}
}
