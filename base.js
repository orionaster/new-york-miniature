import * as T from 'three'
import {mat,PI,tex,disk,add,group,block,R} from './kit.js'
export function pedestal(world){

 const g=group(world),plinth=group(g)
 const grit=tex(1024,96,(c,w,h)=>{
   c.fillStyle='#888';c.fillRect(0,0,w,h)
   for(let n=0;n<80000;n++){
    c.fillStyle=R()<.5?'#a7a49f80':'#18171650';c.fillRect(R()*w,R()*h,.6+R()*1.4,.95)
   }
 });grit.repeat.set(8,1)
 const stone=mat(0xb9b9ba,.39,.56,{map:grit,bumpMap:grit,bumpScale:.21})
 const edge=mat(0x706a63,.52,.6),black=mat(0x19191d,.19,.77)
 disk(plinth,159,2.7,-14.68,black)
 disk(plinth,165.6,.89,-13.35,edge)
 disk(plinth,166,12.3,-6.93,stone)
 disk(plinth,166.04,.38,-.66,edge)
 disk(plinth,165.74,.46,-.355,black)
 disk(plinth,165.90,.13,-.27,edge)
 disk(plinth,161,.16,-.58,edge)
 const waves=tex(512,512,(c,w,h)=>{
   let data=c.createImageData(w,h),arr=new Float32Array(w*h)
   for(let n=0;n<54;n++){
    let a=Math.round(R()*28-14),b=Math.round(R()*86-43),f=R()*6
    for(let z=0;z<h;z++)for(let x=0;x<w;x++)arr[z*w+x]+=Math.sin((x*a+z*b)*PI/256+f)
   }
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
     let i=y*w+x
     data.data.set([128+10*(arr[i]-arr[y*w+(x+1)%w]),128+9*(arr[i]-arr[((y+1)%h)*w+x]),249,255],4*i)
   }
   c.putImageData(data,0,0)
 })
 waves.colorSpace=T.NoColorSpace;waves.repeat.set(6,6)

 // Bake unsigned distance to the actual three quay outlines and Liberty Island once.
 const N=768,dx=332/N,field=new Uint8Array(N*N).fill(255)
 const shore=new T.DataTexture(field,N,N,T.RedFormat)
 shore.minFilter=shore.magFilter=T.LinearFilter
 function addShore(node,points){
   const pts=points.map(([x,z])=>node.localToWorld(new T.Vector3(x,0,z)))
   const ix=x=>Math.max(0,Math.min(N-1,Math.floor((x+166)/dx)))
   pts.forEach((a,i)=>{
     const b=pts[(i+1)%pts.length],vx=b.x-a.x,vz=b.z-a.z,ll=vx*vx+vz*vz||1
     const xmax=ix(Math.max(a.x,b.x)+8),zmax=ix(Math.max(a.z,b.z)+8)
     for(let j=ix(Math.min(a.z,b.z)-8);j<=zmax;j++)
      for(let k=ix(Math.min(a.x,b.x)-8);k<=xmax;k++){
       const x=(k+.5)*dx-166-a.x,z=(j+.5)*dx-166-a.z,h=Math.max(0,Math.min(1,(x*vx+z*vz)/ll))
       const u=x-h*vx,v=z-h*vz,index=j*N+k
       field[index]=Math.min(field[index],Math.round(Math.sqrt(u*u+v*v)*255/8))
      }
   })
   shore.needsUpdate=true
 }
 addShore(world,Array.from({length:92},(_,j)=>[-104+30.7*Math.cos(j*PI/46),65+30.7*Math.sin(j*PI/46)]))
 const thrust=new Float32Array(3)
 const ships=Array.from({length:9},()=>new T.Vector4())
 // Indexed disk with actual shallow relief. Keep the original outer lip.
 const track=Array.from({length:12},()=>new T.Vector4())
 const diskMesh=new T.RingGeometry(.01,160.35,240,103)
 let sea=add(g,diskMesh,new T.ShaderMaterial({
 uniforms:{thrust:{value:thrust},track:{value:track},sunDepth:{value:null},lightSpace:{value:new T.Matrix4()},shore:{value:shore},ships:{value:ships},solar:{value:new T.Vector3()},golden:{value:0},waves:{value:waves},proj:{value:null},mirror:{value:null},phase:{value:.5},time:{value:0}},
 vertexShader:`
 varying vec3 pos;
 uniform float time;
 void main(){
   pos=(modelMatrix*vec4(position,1.)).xyz;
   vec2 p=pos.xz;
   float crossSea=sin(dot(p,vec2(.83,-.21))-time*1.71);
   float heave=sin(dot(p,vec2(.32,.61))+.38*crossSea-1.34*time);
   pos.y+=(.036*heave+.017*crossSea)*(1.-smoothstep(156.,160.,length(p)));
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
 }
 `,
 fragmentShader:`
 varying vec3 pos;uniform mat4 proj;uniform sampler2D mirror,waves;uniform float time,phase,golden;
 uniform vec3 solar;
 uniform sampler2D shore;
 uniform float thrust[3];
 uniform vec4 ships[9],track[12];
 #include <packing>
 uniform mat4 lightSpace;
 uniform sampler2D sunDepth;
 float maskSun(vec2 p){
   vec3 sc=(lightSpace*vec4(p.x,0.,p.y,1.)).xyz;
   if(any(greaterThan(abs(sc.xy-.5),vec2(.5))))return 1.;
   vec2 pitch=1./vec2(textureSize(sunDepth,0));
   float total=0.;
   for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
     vec2 off=vec2(float(i),float(j));
     float depth=unpackRGBAToDepth(texture2D(sunDepth,sc.xy+off*pitch));
     total+=smoothstep(-.001,.0003,depth-sc.z+.00008);
   }
   return total/9.;
 }
 // Suppress unresolved wavelengths at grazing angles without switching LOD.
 float wave(float a,float w){return sin(a)*inversesqrt(1.+.31*w*w);}
 vec3 wash(vec2 p,vec4 src,float px){
   vec2 a=p-src.xy;
   float l=sqrt(dot(a,a)+.015),r=l-src.z;
   float k=src.w*exp(-.23*r*r);
   float ripple=wave(4.1*r,4.1*px)*k;
   return vec3(.056*a/l*ripple, .065*k*max(0.,ripple));
 }
 // Interpolate the vessel's recent course. The two asymmetric arms bend
 // through turns and spread out with distance behind the bow.
 vec3 stern(vec2 p,int index,float px){
  vec2 dir=vec2(0.),delta;float square=1e5,along=0.,size=track[index].w;
  for(int k=0;k<3;k++){
   vec4 a=track[index+k],b=track[index+k+1];
   vec2 d=b.xy-a.xy;
   float t=clamp(dot(p-a.xy,d)/max(.01,dot(d,d)),0.,1.);
   vec2 r=p-mix(a.xy,b.xy,t);
   if(dot(r,r)<square){
     dir=d*inversesqrt(max(.01,dot(d,d)));delta=r;
     square=dot(r,r);along=mix(a.z,b.z,t);
   }
  }
  vec2 axis=vec2(-dir.y,dir.x);
  float side=dot(delta,axis),width=abs(side),d=along/size;
  float u=width/size-.285*d-.27+.19*sin(.64*d+.55*time)+.09*cos(dot(p,vec2(.49,.37)));
  float envelope=smoothstep(1.,6.,d)*(1.-smoothstep(15.,39.,d));
  float wavefront=wave(3.48*u+.085*d+.24*sin(d),px*3.48/size);
  float outer=exp(-abs(u)*.64);
  float inner=exp(-width/(1.7*size+.06*along));
  float rip=wave(2.47*d+.16*width*width-time*1.43,px*2.47/size);
  vec2 slope=.087*axis*sign(side)*wavefront*outer+.051*dir*inner*rip;
  return vec3(slope,.109*outer*max(0.,wavefront)+.035*inner)*envelope;
 }
 void main(){
 vec2 uv=pos.xz/48.;
 vec2 slope=(texture2D(waves,uv+time*vec2(.003,.008)).rg-.5)*.65+
 (texture2D(waves,uv.yx*1.6-time*.01).gr-.5)*.26+
 (texture2D(waves,uv*.45-time*.004).rg-.5)*.49;
 vec2 p=pos.xz;
 float px=max(length(dFdx(p)),length(dFdy(p)));
 float tide=dot(p,vec2(.44,.92));
 float crossPhase=dot(p,vec2(.83,-.21))-time*1.71;
 float heavePhase=dot(p,vec2(.32,.61))+.38*sin(crossPhase)-1.34*time;
 // Surface derivatives match the geometry, then add short gravity and capillary waves.
 slope*=.56/(1.+.39*px);
 slope-=.036*cos(heavePhase)*(vec2(.32,.61)+.38*cos(crossPhase)*vec2(.83,-.21));
 slope-=.017*cos(crossPhase)*vec2(.83,-.21);
 slope+=vec2(-.009,.014)*wave(dot(p,vec2(-1.29,2.11))+.63*sin(.56*tide)-2.35*time,2.49*px);
 slope+=vec2(.003,.011)*wave(5.4*tide+1.4*sin(p.x*.61+time*.38)-3.25*time,5.45*px);
 slope+=vec2(.006,-.005)*wave(dot(p,vec2(7.3,-8.7))+1.9*sin(tide)-4.6*time,px*11.4);
 vec2 wuv=p/332.+.5,dd=vec2(1./768.,0.);
 float coast=texture2D(shore,wuv).r*8.;
 vec2 grad=vec2(texture2D(shore,wuv+dd).r-texture2D(shore,wuv-dd).r,texture2D(shore,wuv+dd.yx).r-texture2D(shore,wuv-dd.yx).r);
 float lineIn=wave(3.35*coast+2.18*time+.78*sin(tide),3.35*px);
 lineIn+=.34*wave(4.25*coast-2.54*time+.68*cos(.6*tide),4.25*px);
 float shoal=1.-smoothstep(.3,5.,coast);
 slope+=.047*grad*inversesqrt(.002+dot(grad,grad))*lineIn*shoal;
 float foam=shoal*max(.0,.46+lineIn)*(.26+.16*sin(.88*tide+time))*.16;
 for(int j=0;j<9;j++){
   vec3 ring=wash(p,ships[j],px);
   slope+=ring.xy;foam+=ring.z;
 }
 for(int i=0;i<3;i++){
   vec3 ch=stern(p,4*i,px)*thrust[i];
   slope+=ch.xy;foam+=ch.z;
 }
 vec3 n=normalize(vec3(slope.x,1.,slope.y));
 vec3 eye=normalize(cameraPosition-pos);
 vec4 q=proj*vec4(pos,1.);
 // Project world normals on the real camera axes, including reverse views.
 vec3 camSlope=mat3(viewMatrix)*vec3(slope.x,0.,slope.y);
 vec2 bend=vec2(-camSlope.x,camSlope.z)*vec2(.060,.149);
 // Pixel footprint of the reflected ray, not a per-frame noise sample.
 vec2 baseUV=.5+.5*q.xy/q.w;
 vec2 pixel=1./vec2(textureSize(mirror,0));
 vec2 at=clamp(baseUV+bend,.001,.999);
 vec2 radius=clamp(.21*fwidth(bend),vec2(0.),pixel*vec2(.9,1.59))+.367*pixel;
 vec3 sum=vec3(0.);
 float weight=0.;
 for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++){
   vec2 off=vec2(float(k),float(j));
   float w=(k==0?2.:1.)*(j==0?2.:1.);
   vec3 r=texture2D(mirror,at+off*radius).rgb;
   sum+=w*r/(1.+r*.115);
   weight+=w;
 }
 vec3 image=sum/weight;
 float f=pow(1.-clamp(dot(n,eye),0.,1.),4.);
 float day=max(0.,1.-phase*2.),night=max(0.,2.*phase-1.);
 float sunlit=maskSun(p);
 float shine=clamp(dot(reflect(-eye,n),solar),0.,1.);
 float width=1.+min(1.6,px*1.12);
 vec3 spec=vec3(1.,.54,.22)*(pow(shine,232./width)*1.72/width+pow(shine,54.)*.31)*(1.-night)*(1.+golden*.67)*sunlit;
 vec3 col=vec3(.018,.039,.051)*(1.+2.*day-.61*night)*(.92+slope.y*2.65);
  col*=.7+.3*sunlit;
 col+=(image*(.78+.46*f)+spec)*(1.-.25*shoal)+vec3(.66,.82,.9)*foam*(.64-.49*night)*(.58+.42*sunlit);
 col+=vec3(.014,.046,.042)*shoal*(.5+.5*lineIn)*(1.-night);
 // Project the finite row of sodium lamps onto short broken wavelets.
 vec3 reflectDir=reflect(-eye,n);
 float ribbons=0.;
 for(int i=0;i<20;i++){
   float fi=float(i);
   vec3 lamp=i<12?vec3(46.8+(fi-5.5)*14.33,12.-.22*(fi-5.5)*(fi-5.5),79.7-(fi-5.5)*7.103+5.):
      vec3(-60.+(fi-12.)*22.,7.7,66.-(fi-12.)*5.5);
   vec3 ray=lamp-pos;
   float reach=1./(1.+dot(ray,ray)*.0012);
   vec3 dir=normalize(ray);
   float line=dot(dir,reflectDir);
   float spread=1.-abs(dir.x*reflectDir.z-dir.z*reflectDir.x);
   ribbons+=pow(max(0.,line),38.)*pow(max(0.,spread),25.)*reach;
 }
 col+=vec3(1.07,.51,.194)*ribbons*(1.-day)*(.62+.38*night);
 
 gl_FragColor=vec4(col*(1.-.62*smoothstep(157.,160.,length(pos.xz))),1.);
 }
 `}))
 sea.rotation.x=-PI/2;sea.userData.studio=true
 return {sea,plinth,addShore,ships,track,thrust}
}
