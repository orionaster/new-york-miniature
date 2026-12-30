import * as T from 'three'

// One indexed geometry per family, per-instance lacquer, separate response
// for metal trim, rubber and glass. Tiny lettering uses silhouette cuts.
export function finishCars(){
 const mat=new T.MeshStandardMaterial({vertexColors:true,metalness:.26,roughness:.38,side:T.DoubleSide})
 mat.name='coachwork'
 mat.customProgramCacheKey=()=> 'fleet-lacquer-v1'
 mat.onBeforeCompile=s=>{
  s.vertexShader='attribute vec3 coating; varying vec2 optics;\n'+s.vertexShader.replace('#include <color_vertex>',`
   vColor=color*mix(vec3(1.),instanceColor,coating.x);
   optics=coating.yz;
  `)
  s.fragmentShader='varying vec2 optics;\n'+s.fragmentShader
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=optics.x;')
   .replace('#include <metalnessmap_fragment>','float metalnessFactor=optics.y;')
 }
 return mat
}

export function body(kind){
 const van=kind===2,taxi=kind===1
 const pos=[],tint=[],optics=[],idx=[]
 const coat=(t,r=.54,m=.18,paint=0)=>[...new T.Color(t).toArray(),paint,r,m]
 const enamel=coat(0xffffff,.36,.3,1),returnLip=coat(0xdbdbdb,.44,.25,1)
 const window=coat(0x263e53,.23,.47),laminate=coat(0x172532,.29,.38)
 const rubber=coat(0x171719,.85,.02),trim=coat(0x29292a,.56,.31),rim=coat(0xcacccd,.39,.62)
 const plate=coat(0xefce75),white=coat(0xeeeadd),amber=coat(0xe07a1a)
 function face(m,...p){
  const n=pos.length/3
  for(const [x,y,z] of p){pos.push(x,y,z);tint.push(m[0],m[1],m[2]);optics.push(m[3],m[4],m[5])}
  for(let i=2;i<p.length;i++)idx.push(n,n+i-1,n+i)
 }
 const rect=(m,x,y,z,w,h)=>face(m,[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z])
 const end=(m,x,y,z,w,h)=>face(m,[x,y-h/2,z-w/2],[x,y-h/2,z+w/2],[x,y+h/2,z+w/2],[x,y+h/2,z-w/2])
 const roof=(m,x,y,z,w,h)=>face(m,[x-w/2,y,z-h/2],[x+w/2,y,z-h/2],[x+w/2,y,z+h/2],[x-w/2,y,z+h/2])
 const oct=(l,r,h,w,c=.112)=>[[l+c,h,w],[r-c,h,w],[r,h,w-c],[r,h,c-w],[r-c,h,-w],[l+c,h,-w],[l,h,c-w],[l,h,w-c]]
 const belt=(m,p,q,top=false)=>{
  for(let i=0;i<8;i++){const j=(i+1)%8;face(m,p[i],p[j],q[j],q[i])}
  if(top)face(m,...q)
 }
 const upright=taxi||van, eave=van?1.28:taxi?1.043:.91
 const sill=van?.71:taxi?.665:.613
 // Folded lower valance, fenders, shoulder pressing and body-coloured hood.
 const skirt=oct(-1.391,1.389,.135,.533),lower=oct(-1.466,1.468,.231,.584)
 const wide=oct(-1.473,1.472,.49,.59),hood=oct(-1.415,1.428,sill,.547)
 belt(trim,skirt,lower);belt(enamel,lower,wide);belt(enamel,wide,hood,true)
 const rear=van?-1.416:taxi?-1.30:-1.113, nose=van?1.15:taxi?1.087:1.016
 const back=van?-1.41:taxi?-1.205:-.675, front=van?.771:taxi?.595:.546
 const side=van?.536:.489
 const ledge=oct(rear,nose,sill,.548,.067),upper=oct(back,front,eave,side,.069)
 belt(van?enamel:window,ledge,upper)
 belt(enamel,upper,oct(back+.064,front-.062,eave+.049,side-.049,.062),true)
 // Windscreen and angled quarter lights. A single layer per surface to avoid shimmering.
 const stripe=(m,s,a,b,w)=>face(m,[a,sill,.552*s],[a+w,sill,.552*s],[b+w,eave,(side+.004)*s],[b,eave,(side+.004)*s])
 for(const s of [-1,1]){
  stripe(enamel,s,nose-.112,front-.109,.071)
  stripe(trim,s,van?.303:-.052,van?.303:-.052,.069)
  stripe(enamel,s,rear+.032,back+.032,.068)
  if(taxi)stripe(enamel,s,-.805,-.734,.085)
  if(van){
   face(window,[.37,sill,.552*s],[1.037,sill,.552*s],[.673,eave-.032,.542*s],[.37,eave-.032,.542*s])
   rect(trim,-.522,.607,.564*s,1.497,.061)
   rect(returnLip,-.534,.987,.552*s,1.364,.371)
   rect(white,-.538,.99,.555*s,1.312,.326)
   rect(amber,-.54,.866,.559*s,1.312,.042)
   rect(trim,.149,.494,.591*s,.022,.22)
  }
  const mx=nose-.181
  roof(trim,mx,sill+.043,s*.594,.114,.173)
  rect(enamel,mx,sill+.075,s*.676,.11,.064)
  end(laminate,mx-.057,sill+.075,s*.614,.13,.066)
  for(const x of [van?.394:.053,-.624])rect(rim,x,sill-.096,s*.58,.135,.028)
  rect(trim,0,.24,.59*s,1.383,.046)
  rect(trim,van?.342:-.016,.385,.592*s,.013,.282)
  rect(amber,1.271,.472,.594*s,.129,.048)
  // Tyre sidewall, tread, flared wheel-arch and machined rim.
  for(const axle of [-.946,.946]){
   const step=12,point=(i,r,z)=>[axle+r*Math.cos(i*2*Math.PI/step),.211+r*Math.sin(i*2*Math.PI/step),s*z]
   const circle=(m,r,z)=>face(m,...Array.from({length:step},(_,i)=>point(i,r,z)))
   for(let j=0;j<step;j++){
    face(rubber,point(j,.211,.487),point(j+1,.211,.487),point(j+1,.211,.621),point(j,.211,.621))
    if(j<6)face(trim,point(j,.211,.624),point(j+1,.211,.624),point(j+1,.242,.596),point(j,.242,.596))
   }
   circle(rubber,.211,.621);circle(rim,.135,.625);circle(trim,.082,.628);circle(rim,.046,.631)
  }
  if(taxi){
   face(rubber,...Array.from({length:12},(_,j)=>[-.388+Math.cos(j*Math.PI/6)*.13,.441+Math.sin(j*Math.PI/6)*.13,s*.596]))
   rect(enamel,-.388,.489,.599*s,.144,.041)
   rect(enamel,-.388,.425,.599*s,.038,.104)
  }
 }
 // Radiator grille, moulded bumpers and inset plates.
 end(trim,1.475,.374,0,.579,.216);end(rim,1.477,.462,0,.635,.028)
 end(plate,1.481,.335,0,.245,.093)
 end(trim,-1.476,.387,0,.39,.158);end(plate,-1.48,.382,0,.264,.115)
 if(van){
  face(window,[1.15,sill,-.463],[1.15,sill,.463],[.782,eave-.01,.442],[.782,eave-.01,-.442])
  end(trim,-1.418,.979,0,.017,.549)
  for(const s of [-1,1])end(laminate,-1.421,1.037,s*.236,.389,.301)
 }
 if(taxi){
  belt(trim,oct(-.54,.36,eave+.047,.157,.044),oct(-.513,.332,eave+.105,.149,.04))
  belt(white,oct(-.493,.305,eave+.105,.14,.041),oct(-.444,.265,eave+.248,.102,.04),true)
  for(const s of [-1,1])rect(trim,-.09,eave+.178,.132*s,.536,.038)
 }
 const g=new T.BufferGeometry()
 for(const [name,v] of [['position',pos],['color',tint],['coating',optics]])g.setAttribute(name,new T.Float32BufferAttribute(v,3))
 g.setIndex(idx);g.computeVertexNormals()
 return g
}

