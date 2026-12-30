import * as T from 'three'
import {body,finishCars} from './fleet.js'

// Local coordinates, +X points forward. Distances, not timestamps, parameterize
// the five protected routes so a queue can build on either side of a corner.
const tau=Math.PI*2, mod=(x,n)=>x-Math.floor(x/n)*n
const deck=x=>10-.0006*x*x
const hz=15,stopLine=6.76
// East/west and north/south greens alternate with amber and all-red clearance.
function signal(time,z,vertical){
  const phase=mod(time+(z===18?19:8)+(vertical?15:0),30)
  return phase<11?2:phase<13.5?1:0
}
function circuit(left,right,north,south,outer,cruise){
  const off=outer?-1.15:1.15,r=outer?4.55:2.25
  const x0=left+off,x1=right-off,z0=north+off,z1=south-off
  const sides=[[x0+r,z0,1,0],[x1,z0+r,0,1],[x1-r,z1,-1,0],[x0,z1-r,0,-1]]
  const curve=Math.PI*r*.5,bend=outer?3.8:2.7
  let total=0
  const parts=sides.map(([x,z,dx,dz])=>{
    const length=(dx?x1-x0:z1-z0)-2*r,start=total
    total+=length+curve
    return {x,z,dx,dz,length,start,end:total}
  })
  const stops=[]
  // Project each approach onto its straight. Opposite sides of a junction
  // reference the same clock as the signal heads mounted on the curbs.
  for(const {x,z,dx,dz,length,start} of parts){
    const sign=outer?-1:1
    for(const Z of [-50,18]){
      if(Math.abs(dx?z-Z:x-22)>1.2)continue
      const t=(22-x)*dx+(Z-z)*dz-sign*stopLine
      if(t>0&&t<length)stops.push({s:mod(sign*(start+t),total),z:Z,vertical:!!dz})
    }
  }
  function limit(s){
    const u=mod(outer?-s:s,total)
    for(const part of parts)if(u<part.end){
      const d=u-part.start
      const run=d<part.length?(outer?d:part.length-d):0
      return Math.sqrt(bend*bend+4.1*run)
    }
    return bend
  }
  // A short symmetric chord eases the steering angle into and out of each arc.
  function sample(s,out){
    const u=mod(outer?-s:s,total)
    for(const {x,z,dx,dz,length,start,end} of parts)if(u<end){
      const t=u-start,a=Math.max(0,t-length)/r
      const along=t<=length?t:length+r*Math.sin(a),across=r*(1-Math.cos(a))
      out[0]=x+dx*along-dz*across
      out[1]=z+dz*along+dx*across
      return
    }
  }
  const p=[],q=[],m=[]
  function at(s){
    sample(s-.52,p);sample(s+.52,q);sample(s,m)
    return [(m[0]*4+q[0]+p[0])/6,4.016,(m[1]*4+q[1]+p[1])/6,Math.atan2(q[1]-p[1],q[0]-p[0]),0]
  }
  return {at,total,limit,stops,cruise}
}

// Two-phase fixed-step integration. Every driver sees its leader's position at
// the same instant. A reachability bound includes reaction time and a gap even
// when both vehicles are at rest. Never interpolate across a lane wrap.
function drivers(lanes){
  let frame=-Infinity
  function step(time){
    for(const {fleet,limit,total,stops} of lanes){
      for(const stop of stops)stop.open=signal(time,stop.z,stop.vertical)===2
      for(let i=0;i<fleet.length;i++){
        const car=fleet[i],lead=fleet[(i+1)%fleet.length],v=car.v
        const ahead=lead.s-car.s+(i===fleet.length-1?total:0)
        const space=Math.max(0,ahead-car.gap)
        const lag=car.lag*2.6
        const follow=Math.sqrt(lag*lag+lead.v*lead.v+5.2*space)-lag
        let target=Math.min(car.cruise,limit(car.s),follow)
        let room=space
        for(const stop of stops){
          if(stop.open){if(car.pass===stop)car.pass=null;continue}
          // Tiny cancellation error at zero must not become a full lap.
          const left=Math.max(0,mod(stop.s-car.s+.01,total)-.01)
          if(car.pass===stop)continue
          // Commit through amber only if normal braking would overshoot.
          if(!stop.wasClosed&&left<v*.18+v*v/5.6){car.pass=stop;continue}
          room=Math.min(room,left)
          // Include the current step's trapezoidal travel in braking distance.
          const h=2.35/(2*hz)
          target=Math.min(target,Math.sqrt(Math.max(0,4.7*(left-v/(2*hz)))+h*h)-h)
        }
        const next=Math.max(v-3.7/hz,Math.min(v+car.accel/hz,target))
        car.move=Math.min(room,(v+next)*.5/hz)
        car.next=room<.0001?0:next
        car.ease=Math.min(car.move,Math.max(-car.move,(car.next-v)/(2*hz)))
        car.lamp+=.35*((car.next<.15||car.next<v-.76/hz?1:0)-car.lamp)
      }
      for(const stop of stops)stop.wasClosed=!stop.open
      for(const car of fleet){
        car.prev=car.s
        car.s+=car.move
        car.v=car.next
      }
    }
  }
  return time=>{
    const tick=Math.floor(time*hz)
    // Pre-roll red lights. Bound work when a hidden tab wakes after minutes.
    if(tick<frame||tick-frame>hz*90){
      frame=tick>90*hz?tick-40*hz:-18*hz-1
      for(const {fleet,stops} of lanes){
        for(const stop of stops)stop.wasClosed=false
        for(const car of fleet){
          car.s=car.start;car.v=3;car.pass=null;car.lamp=0
        }
      }
    }
    while(frame<tick)step(++frame/hz)
    return time*hz-tick
  }
}

function geometry(glow=false){
  const coords=[],tone=[],indices=[]
  function face(color,...vertices){
    const base=coords.length/3
    const rgb=new T.Color(color)
    for(let i=0;i<vertices.length;i++){
      const [x,y,z,alpha=1]=vertices[i]
      coords.push(x,y,z)
      tone.push(rgb.r,rgb.g,rgb.b)
      if(glow)tone.push(alpha)
      if(i>=2)indices.push(base,base+i-1,base+i)
    }
  }
  function box(color,x,y,z,w,h,d){
    const a=x-.5*w,b=x+.5*w,u=y-h*.5,v=y+h*.5,p=z-d*.5,q=z+d*.5
    face(color,[a,u,p],[a,u,q],[a,v,q],[a,v,p])
    face(color,[b,u,q],[b,u,p],[b,v,p],[b,v,q])
    face(color,[a,u,q],[b,u,q],[b,v,q],[a,v,q])
    face(color,[b,u,p],[a,u,p],[a,v,p],[b,v,p])
    face(color,[a,v,q],[b,v,q],[b,v,p],[a,v,p])
    face(color,[a,u,p],[b,u,p],[b,u,q],[a,u,q])
  }
  function finish(){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(coords,3))
    g.setAttribute('color',new T.Float32BufferAttribute(tone,glow?4:3))
    g.setIndex(indices);g.computeVertexNormals()
    return g
  }
  return {box,face,finish}
}

function glowGeometry(){
  const {face,box,finish}=geometry(true)
  for(const s of [-1,1]){
    box(0xfff3cc,1.443,.481,.392*s,.094,.095,.256)
    box(0xff1405,-1.441,.484,.386*s,.096,.107,.242)
    // Local light pools obey road grade, with opacity decaying along the travel axis.
    const quad=(color,x,z,a,y,w,b,alpha)=>face(color,
      [x,.035,s*(z-a),alpha],[x,.035,s*(z+a),alpha],[y,.035,s*(w+b),0],[y,.035,s*(w-b),0])
    quad(0xffca6d,1.42,.401,.235,4.33,.375,.63,.35)
    quad(0xf34024,-1.46,.405,.19,-2.55,.422,.4,.24)
  }
  const corners=(x,z,a)=>[[-x,.026,-z,a],[x,.026,-z,a],[x,.026,z,a],[-x,.026,z,a]]
  const core=corners(1.21,.485,.63),falloff=corners(1.62,.721,0)
  face(0,...core)
  for(let i=0;i<4;i++){
    const j=(i+1)%4
    face(0,core[i],core[j],falloff[j],falloff[i])
  }
  return finish()
}
function lights(city){
  return new T.ShaderMaterial({
    uniforms:{brightness:{value:1},tunnel:{value:city?0:1}},transparent:true,depthWrite:false,side:T.DoubleSide,
    vertexShader:`
      attribute vec4 color;
      attribute float brake;
        uniform float tunnel;
      varying float stopLight;
      varying vec4 signal;
      void main(){
        signal=color;
        stopLight=position.x<0. && color.r>0.1 ? brake:0.;
        // Let road reflections fall away inside each enclosed anchorage.
        if(color.a<.99 && color.r>.1)
          signal.a*=1.-tunnel*smoothstep(92.,95.6,abs(instanceMatrix[3].x));
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec4 signal;
      uniform float brightness;
      varying float stopLight;
      void main(){
        float on=mix(.31,2.9,brightness)+stopLight*4.;
        if(signal.a>.99)gl_FragColor=vec4(signal.rgb*on,1.);
        else gl_FragColor=vec4(signal.rgb,signal.a*(signal.r>.1?brightness+stopLight*.9:1.));
      }`
  })
}

// Batch the seven signal poles, stop bars and mast arms. The only animated
// pieces are colored lenses, all drawn in a single instanced call.
function signals(island,lanes){
  const {box,finish}=geometry(),heads=[]
  const iron=0x373634
  for(const {at,stops} of lanes)for(const stop of stops){
    const [x,,z,yaw]=at(stop.s),dx=Math.round(Math.cos(yaw)),dz=Math.round(Math.sin(yaw))
    const part=(u,y,v,w,h,d,color)=>box(color,x+u*dx-v*dz,y,z+u*dz+v*dx,dx?w:d,h,dx?d:w)
    part(1.72,4.082,0,.19,.02,2.03,0xb4ab9a)
    part(3.35,5.94,2.13,.12,3.84,.12,iron)
    part(3.35,4.31,2.13,.28,.49,.28,iron)
    part(3.35,7.81,1.04,.1,.1,2.31,iron)
    part(3.35,7.27,0,.29,1.09,.46,0xe8a22e)
    part(3.19,7.27,0,.05,.98,.38,iron)
    for(let i=0;i<3;i++){
      part(3.13,7.70-i*.302,0,.21,.037,.33,iron)
      heads.push({stop,x:x+dx*3.135,y:7.57-i*.302,z:z+dz*3.135,i})
    }
  }
  const poles=new T.Mesh(finish(),new T.MeshStandardMaterial({vertexColors:true,metalness:.35,roughness:.57}))
  const lenses=new T.InstancedMesh(new T.SphereGeometry(.109,7,4),new T.MeshBasicMaterial(),heads.length)
  const matrix=new T.Matrix4(),color=new T.Color()
  heads.forEach(({x,y,z},i)=>lenses.setMatrixAt(i,matrix.makeTranslation(x,y,z)))
  poles.name='Signal poles';lenses.name='Traffic signals'
  lenses.userData.moving=true
  poles.raycast=lenses.raycast=()=>{}
  island.add(poles,lenses)
  return t=>{
    let changed=false
    heads.forEach((head,index)=>{
      const {stop,i}=head,lit=signal(t,stop.z,stop.vertical)===i
      if(head.lit===lit)return
      head.lit=lit
      lenses.setColorAt(index,color.setHex([0xff220b,0xffbc36,0x29f393][i]).multiplyScalar(lit?3.5:.045))
      changed=true
    })
    if(changed)lenses.instanceColor.needsUpdate=true
  }
}

function populate(parent,lanes,random,city,sources){
  const cars=[],counts=[0,0,0]
  for(const lane of lanes){
    const {count,at,total,taxiRate=.34}=lane
    lane.fleet=[]
    const phase=random()*total
    for(let j=0;j<count;j++){
      const p=random(),kind=p<taxiRate?1:p<taxiRate+.133?2:0
      const s=(j+(random()-.5)*.48)/count*total+phase
      const source={x:0,y:0,z:0,speed:0,kind}
      sources.push(source)
      const car={kind,at,s,start:s,index:counts[kind]++,source}
      lane.fleet.push(car)
      cars.push(car)
    }
  }
  // Driver temperament is independent from paint selection.
  if(city)for(const {fleet,cruise} of lanes)for(const car of fleet){
    car.cruise=cruise*(.95+random()*.11)
    car.accel=1.48+random()*.69
    car.lag=.63+random()*.21
    car.gap=4.93+random()*.29
  }
  const advance=city?drivers(lanes):null
  const paint=finishCars()
  function instances(geometry,material,count,label){
    const mesh=new T.InstancedMesh(geometry,material,count)
    mesh.frustumCulled=false
    mesh.name=label
    mesh.raycast=()=>{}
    mesh.userData.moving=true
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    parent.add(mesh)
    return mesh
  }
  const groups=counts.map((n,k)=>instances(body(k),paint,n,['Cars','Yellow cabs','Delivery vans'][k]))
  const beams=instances(glowGeometry(),lights(city),cars.length,'Driving lights')
  const brake=new T.InstancedBufferAttribute(new Float32Array(cars.length),1)
  beams.geometry.setAttribute('brake',brake.setUsage(T.DynamicDrawUsage))
  const palette=[0xd65338,0xf7f0df,0xeeeeea,0x325677,0x859298,0xb3b1a3,0x434245,0x272832]
  for(const {index,kind} of cars){
    const color=kind===1?0xffb515:kind===2?0xf8f4ec:palette[Math.floor(random()*palette.length)]
    groups[kind].setColorAt(index,new T.Color(color))
  }
  const point=new T.Vector3(),dummy=new T.Object3D(),batches=[...groups,beams]
  return (seconds,phase)=>{
    parent.updateWorldMatrix(true,false)
    const alpha=advance?.(seconds)
    for(let i=0;i<cars.length;i++){
      const {kind,at,s,index}=cars[i]
      const car=cars[i]
      const [x,y,z,yaw,grade,bridgeSpeed]=city?at(car.prev+alpha*(s-car.prev+car.ease*(alpha-1))):at(seconds,s)
      if(city)brake.array[i]=car.lamp
      // Derive bridge speed analytically so masked wraps never become audible spikes.
      point.set(x,y+.39,z).applyMatrix4(parent.matrixWorld)
      const src=car.source
      src.x=point.x;src.y=point.y;src.z=point.z
      src.speed=city?car.v:bridgeSpeed*parent.scale.x
      dummy.position.set(x,y,z)
      dummy.rotation.set(0,-yaw,grade,'YXZ')
      dummy.updateMatrix()
      groups[kind].setMatrixAt(index,dummy.matrix)
      beams.setMatrixAt(i,dummy.matrix)
    }
    if(city)brake.needsUpdate=true
    for(const batch of batches)batch.instanceMatrix.needsUpdate=true
    beams.material.uniforms.brightness.value=Math.min(1,phase*1.73)
  }
}

export function traffic(island,span){
  let seed=12345
  const random=()=>((seed=seed*16807%2147483647)/2147483647)
  const street=[]
  for(const [x,X,z,Z,count,speed] of [
    [-44,22,-84,-50,11,5.7],[22,56,-84,-50,7,5.03],
    [-44,22,-50,18,14,6.18],[22,56,-50,18,12,5.85],
    [-44,56,-84,18,22,6.62]
  ])street.push({...circuit(x,X,z,Z,count===22,speed),count,taxiRate:Z===18?.56:.315})
  const lanes=[]
  for(const sign of [-1,1])for(const inner of [false,true]){
    const speed=(inner?9.35:7.06)+sign*.35
    const total=194.8,z=sign*(inner?1.84:3.76)
    lanes.push({
      total,count:inner?12:14,
      at(t,s){
        // Bounded speed waves preserve the minimum headway. The spatial seam
        // stays beneath the two covered anchorages, including wheel overhang.
        const d=s+t*speed+1.42*Math.sin(.51*t+s*.074)+.81*Math.sin(.34*t+s*.19)
        const x=sign*(mod(d,total)-97.4)
        const v=speed+.7242*Math.cos(.51*t+s*.074)+.2754*Math.cos(.34*t+s*.19)
        return [x,deck(x)+.011,z,sign===1?0:Math.PI,Math.atan(-.0012*x*sign),v*Math.hypot(1,.0012*x)]
      }
    })
  }
  const heads=signals(island,street)
  const sources=[]
  const road=populate(island,street,random,true,sources),overpass=populate(span,lanes,random,false,sources)
  const breeze=span.children.find(o=>o.userData.breeze)?.userData.breeze
  const tick=(seconds,phase)=>{heads(seconds);road(seconds,phase);overpass(seconds,phase);breeze?.(seconds)}
  tick.sources=sources
  tick(0,.5)
  return tick
}


