import * as T from 'three'

// Knots are in world X/Z. Each lane remains on one side of the bridge.
// South ferry, East River taxi and western pilot launch, in that order.
const courses=[
 [[56,132],[26,141],[10,138],[6,127],[16,115],[51,98],[86,80],[99,78],[104,86],[99,99],[82,117]],
 [[72,50],[44,63],[5,81],[-22,89],[-48,86],[-53,81],[-46,75],[-22,79],[-9,77],[19,60],[55,46],[74,40],[79,43]],
 [[-144,1],[-140,-33],[-131,-65],[-86,-109],[-35,-133],[-46,-142],[-82,-125],[-129,-80],[-151,-26],[-151,15],[-143,36],[-135,31]]]
const tau=2*Math.PI
const loop=(a,b)=>a-b*Math.floor(a/b)
function schedule(points,nominal){
  const route=new T.CatmullRomCurve3(points.map(([x,z])=>new T.Vector3(x,0,z)),true)
  route.arcLengthDivisions=1024
  const step=route.getLength()/1024
  const times=[0],knots=[]
  for(let i=0;i<1024;i++)knots.push(route.getPointAt(i/1024))
  for(let i=0;i<1024;i++){
    const a=knots[(i+1024-9)%1024],b=knots[i],c=knots[(i+9)%1024]
    const bend=1-(b.clone().sub(a).normalize().dot(c.clone().sub(b).normalize()))
    times.push(times[i]+step/nominal*Math.sqrt(1+9*bend))
  }
  const sample=(out,s)=>{
    const n=loop(s/step,1024),i=Math.floor(n)
    return out.copy(knots[i]).lerp(knots[(i+1)%1024],n-i)
  }
  const distance=t=>{
    t=loop(t,times[1024])
    let lo=0,hi=1024
    while(hi-lo>1){let m=(lo+hi)>>1;if(times[m]>t)hi=m;else lo=m}
    return step*(lo+(t-times[lo])/(times[hi]-times[lo]))
  }
  return {sample,distance,duration:times[1024],length:step*1024}
}

// A flat-shaded painted surface batch, and a second batch for working lights.
function builder(root){
  const batches=[[],[]]
  const tints=new Map()
  function face(color,...points){
    const out=batches[color<0?1:0]
    if(!tints.has(color))tints.set(color,new T.Color(Math.abs(color)))
    const c=tints.get(color)
    for(let i=2;i<points.length;i++)for(let j of [0,i-1,i])out.push(...points[j],c.r,c.g,c.b)
  }
  function box(color,x,y,z,w,h,d){
    const low=[],high=[]
    for(let [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      low.push([x+a*w*.5,y-h*.5,z+b*d*.5])
      high.push([x+a*w*.5,y+h*.5,z+b*d*.5])
    }
    face(color,...low);face(color,...high)
    for(let i=0;i<4;i++)face(color,low[i],high[i],high[(i+1)%4],low[(i+1)%4])
  }
  function cylinder(color,x,y,z,r,h,n=10){
    const cap=[]
    for(let j=0;j<n;j++){
      const p=x+r*Math.cos(j*tau/n),q=z+r*Math.sin(j*tau/n)
      const u=x+r*Math.cos((j+1)*tau/n),v=z+r*Math.sin((j+1)*tau/n)
      face(color,[p,y,q],[u,y,v],[u,y+h,v],[p,y+h,q]);cap.push([p,y+h,q])
    }
    face(color,...cap)
  }
  function finish(){
    for(let i=0;i<2;i++){
      const data=batches[i]
      if(!data.length)continue
      const geo=new T.BufferGeometry(),buffer=new T.InterleavedBuffer(new Float32Array(data),6)
      geo.setAttribute('position',new T.InterleavedBufferAttribute(buffer,3,0))
      geo.setAttribute('color',new T.InterleavedBufferAttribute(buffer,3,3))
      geo.computeVertexNormals()
      const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.45,metalness:.24})
      if(i){
        mat.emissive.set(0xffffff);mat.userData.lit=1.82
        mat.onBeforeCompile=s=>{
          s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance*=vColor.rgb;')
        }
        mat.customProgramCacheKey=()=> 'port-lights'
      }
      const mesh=new T.Mesh(geo,mat)
      mesh.castShadow=!i;mesh.receiveShadow=true;root.add(mesh)
    }
  }
  return {box,face,cylinder,finish}
}
const cream=0xf1e9d8,navy=0x132033,iron=0x303139,red=0xb83b17,slate=0x274251,white=0xf4f2e9,oak=0xa98156
function launch(root,type){
  const {box:B,face:F,cylinder:C,finish}=builder(root)
  const ferry=type===0,taxi=type===1,pilot=type===2
  const paint=[0x203646,0xe7aa31,0xbe4b1f][type],rubber=0x202127,grey=0x7e8789,rail=0xd5d3c3
  const hull=[[-7.5,1.69],[-6.6,2.1],[-5.4,2.19],[3.25,2.19],[5.5,1.92],[6.95,1.26],[8.35,.12]]
  const bands=[[-.52,.856],[.055,.929],[.668,.981],[.755,1],[.851,.987],[.95,1]]
  const deck=x=>.95+Math.max(0,x-3.25)*.071
  function point(i,j,s){
   const [x,z]=hull[i],[y,k]=bands[j]
   return [x*k,y+deck(x)-.95,z*s*k]
  }
  for(let i=1;i<hull.length;i++){
    F(pilot?grey:oak,point(i,5,1),point(i,5,-1),point(i-1,5,-1),point(i-1,5,1))
    for(let j=1;j<bands.length;j++)for(let s of [-1,1])
      F([0,0x61271e,paint,rubber,rubber,ferry?cream:paint][j],point(i-1,j-1,s),point(i,j-1,s),point(i,j,s),point(i-1,j,s))
  }
  for(let i of [0,hull.length-1])for(let j=1;j<bands.length;j++)
    F(j<2?0x61271e:j===3?rubber:paint,point(i,j,1),point(i,j,-1),point(i,j-1,-1),point(i,j-1,1))
  // Open decks use folded sheet metal, handrails follow the sheer at the bow.
  function bar(m,a,b,w){
    const p=new T.Vector3(...a),q=new T.Vector3(...b),dir=q.clone().sub(p).normalize()
    const h=new T.Vector3(0,1,0)
    if(Math.abs(dir.y)>.95)h.set(1,0,0)
    const u=dir.clone().cross(h).setLength(w*.5),v=dir.clone().cross(u).setLength(w*.5)
    const corners=o=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>o.clone().addScaledVector(u,a).addScaledVector(v,b).toArray())
    const A=corners(p),D=corners(q)
    for(let i=0;i<4;i++){const j=(i+1)%4;F(m,A[i],A[j],D[j],D[i])}
  }
  function fence(path,h=.48){
    for(let j=0;j<path.length;j++){
      const lift=([x,y,z],d)=>[x,y+d,z]
      bar(rail,path[j],lift(path[j],h),.058)
      if(j)for(const d of [.22,h])bar(d===h?cream:grey,lift(path[j-1],d),lift(path[j],d),d===h?.063:.04)
    }
  }
  function slab(m,x,X,y,w,h,c=.23){
    const row=v=>[[x+c,v,-w],[X-c,v,-w],[X,v,-w+c],[X,v,w-c],[X-c,v,w],[x+c,v,w],[x,v,w-c],[x,v,-w+c]]
    const a=row(y),b=row(y+h)
    F(m,...b);F(m,...a)
    for(let i=0;i<8;i++){const j=(i+1)%8;F(m,a[i],a[j],b[j],b[i])}
  }
  function lifering(x,y,z){
    for(let i=0;i<16;i++){
      const p=(j,r)=>[x+r*Math.cos(j*tau/16),y+r*Math.sin(j*tau/16),z]
      F(i%4===0?white:0xec5419,p(i,.136),p(i,.231),p(i+1,.231),p(i+1,.136))
    }
  }
  const aft=ferry?-5.45:taxi?-4.83:-1.67,fore=ferry?4.91:taxi?5.29:4.32
  const beam=ferry?1.77:taxi?1.73:1.51
  // Recessed glazing under a continuous sun visor. The launch retains an aft work deck.
  function cabin(x,X,y,w,h,n,upper){
   const cap=y+h,m=taxi?paint:cream,frame=pilot?iron:navy
   slab(m,x,X,y,w,h,.29)
   slab(frame,x-.023,X+.023,y+h*.287,w+.02,h*.605,.29)
   slab(rail,x-.14,X+.14,cap-.054,w+.16,.105,.28)
   slab(upper?navy:paint,x-.17,X+.17,cap+.05,w+.18,.078,.28)
   const pitch=(X-x-.76)/n
   for(const s of [-1,1]){
    for(let i=0;i<n;i++){
      const u=x+.38+pitch*(i+.5),v=s*(w+.032)
      const glass=[0x37515e,0x1e3644,-0xc6894e,0x203545,0x47575c,-0xe3b977,slate][(i+(s>0?2:0)+type)%7]
      const a=pitch*.44
      F(glass,[u-a,cap-.18,v],[u+a,cap-.18,v],[u+a,cap-h*.66,v],[u-a,cap-h*.66,v])
      if(i&&i%3===0)B(m,u-.5*pitch,y+h*.582,s*(w+.037),.076,h*.632,.054)
    }
    for(let i=-2;i<=2;i++){
      const z=i*(w-.34)*.397,off=(s>0?X:x)+.031*s,r=(w-.34)*.171
      F(upper&&s<0&&i===1?-0xb9804b:slate,[off,cap-.18,z-r],[off,cap-.18,z+r],[off,cap-h*.66,z+r],[off,cap-h*.66,z-r])
    }
    B(frame,(x+X)*.5,y+.15,(w+.022)*s,X-x-.51,.056,.061)
    B(m,x+.74,y+h*.46,(w+.071)*s,.563,h*.89,.087)
    B(slate,x+.74,y+h*.623,(w+.126)*s,.383,h*.424,.032)
    lifering(x+1.375,y+h*.504,(w+.099)*s)
   }
   return cap+.128
  }
  const first=cabin(aft,fore,.95,beam,1.207,pilot?6:11,false)
  const upper=ferry?cabin(-2.8,3.22,first,1.41,1.021,7,true):first
  // Sloping wheelhouse with raked windscreen, paired running lights, antenna and radar.
  const y=upper,front=ferry?3.42:pilot?3.18:4.04,back=front-2.41
  slab(white,back,front,y,1.217,.411)
  for(let s of [-1,1]){
    const z=1.204*s
    F(slate,[back,y+.408,z],[front,y+.408,z],[front+.19,y+.993,z],[back+.02,y+.993,z])
    for(const x of [back+.05,back+.79,back+1.59,front-.023])
      bar(cream,[x,y+.38,z],[x+(x>front-.1?.182:0),y+1,z],.087)
    B(s>0?-0x29b989:-0xe0240f,front-.3,y+1.122,s*1.194,.17,.122,.13)
    B(iron,(front+back)*.5,y+.357,1.233*s,2.4,.078,.07)
  }
  F(slate,[front,y+.405,-1.2],[front,y+.405,1.2],[front+.19,y+1,1.2],[front+.19,y+1,-1.2])
  B(slate,back+.021,y+.691,0,.049,.59,2.42)
  for(let j=-2;j<=2;j++)bar(cream,[front,y+.4,j*.59],[front+.2,y+1,j*.59],.071)
  slab(white,back-.11,front+.31,y+.983,1.35,.107)
  slab(paint,back-.053,front+.24,y+1.088,1.305,.059)
  const mast=back+.72
  C(cream,mast,y+1.14,0,.063,.94,7)
  C(white,mast,y+1.15,.664,.217,.31)
  B(rail,mast,y+1.66,0,.14,.098,1.29)
  B(-0xffd18b,mast,y+2.115,0,.122,.109,.115)
  B(iron,mast-.077,y+1.439,-.821,.034,.57,.038)
  for(const s of [-1,1]){
    const railing=[[-7.29,1.62],[-6.47,1.982],[-5.32,2.07],[aft+1.33,2.075],[aft+2.36,2.075]]
    fence(railing.map(([x,z])=>[x,deck(x),s*z]))
    fence([[fore+.071,1.796],[5.73,1.73],[6.91,1.11],[7.58,.61],[8.11,.059]].map(([x,z])=>[x,deck(x),s*z]),.401)
    B(iron,-6.834,1.105,s*1.302,.465,.217,.188)
    C(iron,6.23,deck(6.23),s*.91,.101,.23,7)
    for(let x of [-5.13,-3.99,-1.61,1.11,3.1]){
      B(rubber,x,.623,s*2.155,.195,.468,.141)
      B(grey,x,.777,s*2.158,.21,.059,.16)
    }
    // A pair of exhaust uptakes, side intake grilles and elliptical life rafts.
    if(ferry){
      C(iron,-1.813,y,s*.681,.329,.984)
      C(0xc9672e,-1.813,y+.06,s*.681,.34,.721)
      C(cream,-1.813,y+.592,s*.681,.354,.113)
      C(rubber,-1.813,y+.981,s*.681,.244,.031)
      fence(Array.from({length:7},(_,i)=>[-5.41+i*.578,first,s*1.8]))
      for(let i=0;i<3;i++){
        const x=-4.893+i*.723
        B(0x8d6044,x,first+.188,.946*s,.492,.269,1.212)
        B(0xb58a62,x-.15,first+.382,.946*s,.118,.154,1.212)
      }
      for(let x of [-.57,.32]){
        B(iron,x,y+.073,s*.829,.613,.146,.468)
        C(rail,x,y+.147,s*.829,.254,.218,8)
      }
    }else if(taxi){
      for(let i=0;i<5;i++)for(let j=0;j<2;j++)if((i+j)%2===0)
       B(iron,-.24+i*.24,1.043,s*1.785,.222,.092,.029)
      B(iron,-2.12,first+.159,s*.684,2.352,.317,.697)
      for(let j=-1;j<=1;j++)C(rail,-2.12+j*.66,first+.315,s*.684,.213,.104,8)
    }else{
      for(let j=0;j<3;j++)B(iron,-2.67-j*.83,1.096,s*1.328,.58,.278,.597)
      C(iron,-1.14,first,.841*s,.26,.714)
      C(cream,-1.14,first+.46,.841*s,.271,.122)
    }
  }
  B(iron,6.237,1.31,0,.747,.311,.645)
  C(grey,6.235,1.455,0,.26,.143,8)
  fence(Array.from({length:5},(_,j)=>[-7.296,.95,-1.614+j*.807]))
  if(ferry){
    fence(Array.from({length:7},(_,j)=>[-5.43,first,-1.776+j*.592]))
    for(let j=0;j<7;j++)B(rail,-6.743+j*.23,1.043+j*.189,0,.254,.132,.895)
    for(let s of [-1,1])bar(white,[-6.82,1.534,s*.443],[-5.238,first+.464,s*.443],.062)
  }else if(pilot){
    C(iron,-4.341,.95,0,.564,.58)
    C(grey,-4.341,1.51,0,.661,.162)
    C(iron,-4.341,1.67,0,.236,.172)
    B(iron,-3.414,1.875,-.69,.217,1.85,.227)
    bar(paint,[-3.424,2.72,-.68],[-6.2,2.21,-1.03],.173)
    bar(iron,[-3.414,1.83,-.69],[-5.335,2.32,-.948],.102)
  }
  finish()
}
// A floating T-head landing joined to the seawall by a sloped gangway.
function landing(root,x,z,a,length){
  const dock=new T.Group();dock.position.set(x,0,z);dock.rotation.y=a;root.add(dock)
  const {box:B,cylinder:C,face:F,finish}=builder(dock)
  B(iron,length,1,0,4.1,1.1,13.4)
  for(let i=0;i<28;i++)B(i%4?0x926f51:0x715544,length,1.62,i*.475-6.41,4.13,.19,.448)
  const end=length-1.91
  for(let s of [-1,1]){
    for(let k=-2;k<=2;k++){
      const u=length+2.02*s,v=k*3.17
      C(iron,u,-.22,v,.225,2.4)
      C(cream,u,2.13,v,.237,.16)
      if(Math.abs(k)===2){
        C(iron,u,2.2,v,.088,1.99)
        C(-0xffb14e,u,4.09,v,.189,.44)
        C(iron,u,4.53,v,.214,.097)
      }
    }
    const v=s*1.44
    F(iron,[-.6,4,v],[end,1.66,v],[end,1.2,v],[-.6,3.6,v])
    F(cream,[-.6,4.85,v],[end,2.5,v],[end,2.37,v],[-.6,4.72,v])
    for(let i=0;i<=6;i++)B(iron,end*i/6,4.27-i*.375,v,.12,1,.12)
  }
  F(0xb69b74,[-.6,4,1.44],[-.6,4,-1.44],[end,1.66,-1.44],[end,1.66,1.44])
  B(cream,length,2.76,-3.45,2.74,2.12,3.55)
  B(slate,length,3.08,-3.45,2.85,1.04,3.65)
  B(0x24353c,length,3.95,-3.45,3.29,.23,4.03)
  for(let j=-1;j<=1;j++)B(-0xf0aa62,length+1.45,3.06,-3.45+j*1.07,.05,.89,.86)
  finish()
}

// The trail follows a varying width strip of the vessel's actual lane.
// Foam noise lives in water coordinates instead of moving as a decal on the hull.
function wake(root,lane,size){
  const rows=36,g=new T.BufferGeometry()
  const pos=new T.BufferAttribute(new Float32Array((rows+1)*6),3)
  pos.setUsage(T.DynamicDrawUsage)
  const uv=[],idx=[]
  for(let j=0;j<=rows;j++){
    const i=j*2
    uv.push(-1,j/rows,1,j/rows)
    if(j<rows)idx.push(i,i+1,i+2,i+1,i+3,i+2)
  }
  g.setAttribute('position',pos);g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx)
  const uniforms={t:{value:0},lum:{value:1},strength:{value:1}}
  const m=new T.ShaderMaterial({uniforms,side:T.DoubleSide,transparent:true,depthWrite:false,
    vertexShader:`varying vec2 v; varying vec2 p;
    void main(){v=uv;p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v; varying vec2 p; uniform float t,lum,strength;
    void main(){
      float u=abs(v.x),f=v.y;
      float streak=.72+.048*sin(f*61.+t*3.2)+.035*sin(f*117.-t*2.2);
      float shoulder=exp(-abs(streak-u)*15.)*smoothstep(0.,.12,f);
      float churn=(1.-smoothstep(.29,.64,u))*smoothstep(.27,.42,f);
      float froth=.51+.26*sin(16.*u+47.*f-2.3*t+sin(24.*f))+.20*cos(31.*u-39.*f+t);
      float chop=.5+.5*sin(19.*u+84.*f-t*1.8+froth*2.5);
      float a=(shoulder*.67+churn*.63)*(1.-smoothstep(.33,1.,f))*(.24+.5*froth+.24*chop);
      gl_FragColor=vec4(vec3(.73,.87,.95)*lum,a*strength);
    }`
  })
  const plane=new T.Mesh(g,m)
  plane.frustumCulled=false;plane.userData.studio=true;root.add(plane)
  const p=new T.Vector3(),q=p.clone()
  return (d,t,phase,power)=>{
    uniforms.strength.value=power;uniforms.t.value=t;uniforms.lum.value=(.74-.58*phase)*(.48+.52*power)
    for(let j=0;j<=rows;j++){
      const f=j/rows,s=d+(6.3-(29.+9.*power)*f)*size
      lane.sample(p,s);lane.sample(q,s+.55).sub(p).normalize()
      const w=size*(1.4+3.54*f+1.3*Math.min(1,f*6))
      pos.setXYZ(2*j,p.x-w*q.z,.078,p.z+w*q.x)
      pos.setXYZ(2*j+1,p.x+w*q.z,.078,p.z-w*q.x)
    }
    pos.needsUpdate=true
  }
}
export function marine(world,ships,base){
  const fleet=new T.Group();fleet.name='Harbor and ferry routes';world.add(fleet)
  landing(fleet,-55.18,60.8,-1.22,8.1)
  landing(fleet,-15.3,118.6,.434,8.8)
  const update=courses.map((points,i)=>{
    const lane=schedule(points,[3.35,4.47,3.96][i]),size=[1,.568,.716][i]
    const craft=new T.Group()
    craft.name=['Harbor ferry','Water taxi','Pilot launch'][i]
    if(i===0)base.ferry=craft.position
    craft.scale.setScalar(size);fleet.add(craft);launch(craft,i)
    // The main shadow map is cached. Do not leave stale shadows on the quays.
    for(const mesh of craft.children){mesh.userData.moving=true;mesh.castShadow=false}
    const spray=wake(fleet,lane,size)
    const history=new T.Vector3(),bow=new T.Vector3(),aft=bow.clone(),lead=bow.clone(),last=bow.clone()
    return (t,n)=>{
      const at=t+[0,20,76][i],d=lane.distance(at)
      const v=loop(lane.distance(at+.16)-lane.distance(at-.16),lane.length)/.32
      const power=Math.min(1,v/[3.35,4.47,3.96][i])
      lane.sample(lead,d+5.2*size);lane.sample(last,d-5.2*size)
      lane.sample(bow,d+3.4*size);lane.sample(aft,d-3.4*size)
      lane.sample(craft.position,d)
      lead.sub(craft.position);last.sub(craft.position)
      const roll=T.MathUtils.clamp((lead.x*last.z-lead.z*last.x)*.003,-.045,.045)*power*power
      const swell=t*1.22+.13*craft.position.x+.061*craft.position.z
      const {x,z}=craft.position
      const cross=Math.sin(.83*x-.21*z-1.71*t)
      craft.position.y=.019*size+(.036*Math.sin(.32*x+.61*z+.38*cross-1.34*t)+.017*cross)*(1.18-.59*size)
      craft.rotation.set(roll+.011*Math.sin(swell+.8),Math.atan2(aft.z-bow.z,bow.x-aft.x),.007*Math.cos(swell)+.006*power,'YXZ')
      // Moving emission points sampled along the true route, including turns and stops.
      for(let j=0;j<3;j++){
        const age=loop(at+j*1.75,5.25),s=at-age
        lane.sample(history,lane.distance(s)+(j===0?3.65:-3.8)*size)
        const v0=Math.min(1,loop(lane.distance(s+.12)-lane.distance(s-.12),lane.length)/.86)
        ships[3*i+j].set(history.x,history.z,(1.84+age*1.47)*Math.sqrt(size),v0*size*(.93-.092*age)*T.MathUtils.smoothstep(age,0,.38)*(1-T.MathUtils.smoothstep(age,3.9,5.25)))
      }
      for(let k=0;k<4;k++){
        const back=[0,10,22,39][k]
        lane.sample(history,d+(5.2-back)*size)
        base.track[4*i+k].set(history.x,history.z,back*size,size)
      }
      const residual=loop(d-lane.distance(at-4.2),lane.length)/(4.2*[3.35,4.47,3.96][i])
      base.thrust[i]=Math.min(1,power*.54+residual*.46)
      spray(d,t,n,base.thrust[i])
    }
  })
  const tick=(seconds,phase)=>{for(const f of update)f(seconds,phase)}
  tick(0,.5)
  return tick
}


