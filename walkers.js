import * as T from 'three'

// Metre-high rest mesh. Signed joint IDs identify the two sides of the gait.
// Every walk, conversation, coat and backpack shares one draw call.
function figure(){
  const p=[],f=[],c=[],roles=[]
  const ink=new T.Color()
  const skin=1,coat=2,pants=3,pack=4,hair=5
  function shape(joint,role,hex,sections,n=6){
    const start=p.length/3
    ink.set(hex)
    for(const [h,x,z,w,d] of sections){
      for(let i=0;i<n;i++){
        const a=2*Math.PI*i/n
        p.push(x+w*Math.cos(a),h,z+d*Math.sin(a))
        c.push(ink.r,ink.g,ink.b);roles.push(joint,role)
      }
    }
    let base=start
    for(let k=1;k<sections.length;k++){
      for(let i=0;i<n;i++){
        const a=base+i,b=base+(i+1)%n
        f.push(a,a+n,b,b,a+n,b+n)
      }
      base+=n
    }
    for(let i=1;i<n-1;i++)f.push(start,start+i,start+i+1,base,base+i+1,base+i)
  }
  shape(0,coat,0xffffff,[[.44,0,0,.078,.097],[.58,0,0,.063,.087],[.729,.009,0,.076,.115],[.798,.007,0,.055,.078]],8)
  shape(0,0,0xdecab1,[[.764,.014,0,.069,.067],[.805,.013,0,.055,.062]])
  shape(5,skin,0xffede4,[[.786,.016,0,.031,.034],[.854,.027,0,.043,.036]])
  shape(5,skin,0xffffff,[[.821,.048,0,.043,.038],[.866,.026,0,.073,.064],[.939,.022,0,.07,.062]],8)
  shape(5,hair,0xffffff,[[.852,-.014,0,.045,.058],[.917,.019,0,.083,.076],[.963,.018,0,.061,.063],[.982,.018,0,.025,.029]],8)
  shape(0,pack,0x49382d,[[.513,-.087,0,.049,.071],[.692,-.093,0,.052,.088],[.754,-.064,0,.043,.067]])
  shape(0,pack,0xa07c53,[[.536,-.133,0,.023,.061],[.619,-.138,0,.024,.069]])
  for(const side of [-1,1]){
    const z=side*.049
    shape(side,pants,0xffffff,[[.252,0,z,.046,.041],[.474,0,z,.068,.052],[.486,0,z,.062,.044]])
    shape(2*side,pants,0xe7e5df,[[.043,0,z,.032,.03],[.168,-.005,z,.046,.038],[.276,0,z,.046,.041]])
    shape(2*side,0,0x302721,[[0,.028,z,.067,.04],[.032,.028,z,.071,.04],[.064,-.002,z,.037,.034]])
    shape(3*side,coat,0xf1eeee,[[.59,.001,side*.128,.033,.033],[.741,0,side*.107,.044,.041],[.775,0,side*.09,.032,.032]])
    shape(4*side,coat,0xf5f5ef,[[.475,0,side*.13,.026,.024],[.615,0,side*.128,.038,.03]])
    shape(4*side,skin,0xfce6d6,[[.414,.01,side*.124,.017,.016],[.442,.003,side*.132,.028,.024],[.489,0,side*.13,.019,.019]],5)
  }
  const g=new T.BufferGeometry()
  for(const [key,data,size] of [['position',p,3],['color',c,3],['bodyPart',roles,2]])g.setAttribute(key,new T.Float32BufferAttribute(data,size))
  g.setIndex(f);g.computeVertexNormals()
  return g
}

function clothing(){
  const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.84,envMapIntensity:.8})
  material.onBeforeCompile=shader=>{
    shader.vertexShader=`
      attribute vec2 bodyPart;
      attribute vec4 stepPhase;
      attribute vec3 coatTone,skinTone,denim;
      mat2 twist(float a){float s=sin(a), c=cos(a);return mat2(c,s,-s,c);}
    `+shader.vertexShader.replace('#include <color_vertex>',`
      #include <color_vertex>
      float fabric=bodyPart.y;
      if(fabric==1.)vColor.rgb*=skinTone;
      if(fabric==2.)vColor.rgb*=coatTone;
      if(fabric==3.)vColor.rgb*=denim;
      if(fabric==5.)vColor.rgb*=vec3(.03,.018,.014)+.18*skinTone*abs(stepPhase.w);
    `).replace('#include <beginnormal_vertex>',`
      #include <beginnormal_vertex>
      vec3 articulated=position;
      float j=abs(bodyPart.x),side=sign(bodyPart.x);
      float swing=stepPhase.x, gesture=stepPhase.z;
      bool seated=stepPhase.w<0.;
      if(fabric==4.&&stepPhase.w<.65)articulated=vec3(0.,.62,0.);
      if(j==5.){
        mat2 look=twist(gesture*.68);
        articulated.xz=look*articulated.xz;objectNormal.xz=look*objectNormal.xz;
      } else if(j>0.){
        bool leg=j<3.;
        float pivot=leg?.48:.742;
        float mid=leg?.26:.60;
        float lift=leg?-.49*max(0.,stepPhase.y*side):.28+max(0.,gesture*side)*1.86;
        float angle=leg?.405*swing*side:-.278*swing*side-.082+max(0.,gesture*side)*.8;
        if(seated){angle=leg?1.53:.1;lift=leg?-1.53:1.29+gesture*.26;}
        if(j==2.||j==4.){
          mat2 m=twist(lift);
          articulated.xy=m*(articulated.xy-vec2(0.,mid))+vec2(0.,mid);
          objectNormal.xy=m*objectNormal.xy;
        }
        mat2 m=twist(angle);
        articulated.xy=m*(articulated.xy-vec2(0.,pivot))+vec2(0.,pivot);
        objectNormal.xy=m*objectNormal.xy;
      }
      articulated.y-=.028*swing*swing;
      if(j==2.)articulated.y=max(articulated.y,0.);
    `).replace('#include <begin_vertex>', 'vec3 transformed=articulated;')
  }
  return material
}
const TAU=Math.PI*2
export const cafe=[[-34,46.45],[-29,47.31],[-25,46.97]]
export function walkers(island,span,world){
  const people=[],crowds=[]
  const shops=3.972,grass=4.147
  let seed=711
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  const pick=a=>a[Math.floor(rand()*a.length)]
  // All paths stay inside one continuous public space. No teleports at either end.
  // Pairs of semicircular turns preserve tangent and step length.
  function route(parent,x,z,u,v,width,n,speed,y){
    const len=Math.hypot(u-x,v-z),dir=Math.atan2(v-z,u-x),total=2*len+TAU*width
    const c=Math.cos(dir),s=Math.sin(dir)
    const sample=(time,start,entry)=>{
      let d=time*speed+.29*Math.sin(.57*time+start)
      // Ease into both tight bends without changing lane ordering.
      const nearest=((d+start+Math.PI*width*.5+total*.25)%(total*.5))-total*.25
      d-=.54*nearest*Math.exp(-nearest*nearest/1.67)
      let q=(d+start)%total,a,b,yaw
      if(q<len){a=q;b=-width;yaw=0}
      else if((q-=len)<Math.PI*width){yaw=q/width;a=len+width*Math.sin(yaw);b=-width*Math.cos(yaw)}
      else if((q-=Math.PI*width)<len){a=len-q;b=width;yaw=Math.PI}
      else{yaw=Math.PI+(q-len)/width;a=width*Math.sin(yaw);b=-width*Math.cos(yaw)}
      entry.x=x+a*c-b*s;entry.z=z+a*s+b*c;entry.yaw=dir+yaw
      entry.y=parent===span?10.449-.0006*entry.x**2:y
      return d
    }
    for(let i=0;i<n;i++)people.push({parent,start:total*(i+.18+rand()*.55)/n,sample})
  }
  function group(parent,x,z,y,angles,r=.62){
    const center=new T.Vector3(x,y+.99,z)
    parent.localToWorld(center);world.worldToLocal(center)
    crowds.push({x:center.x,y:center.y,z:center.z})
    for(const a of angles)people.push({parent,x:x+r*Math.cos(a),z:z+r*Math.sin(a),y,yaw:a+Math.PI})
  }

  route(island,-36,42.89,16.15,42.89,.46,16,.91,shops)
  route(island,-34,55.4,16,49.36,.51,13,1.09,shops)
  route(island,26,45.73,48,44.72,.44,6,.84,shops)
  route(island,86,16.55,86,32.07,.48,6,1,grass)
  route(island,79,-25.3,93,-25.3,.48,3,.85,grass)
  route(span,-41,0,41,0,.248,13,.97,0)
  group(island,-21.8,47.36,shops,[.44,2.39,4.15])
  group(island,-9.61,46.7,shops,[.83,3.96],.53)
  group(island,3.52,44.96,shops,[.11,2.29,4.31],.53)
  group(island,-26.4,51.78,shops,[.51,3.4])
  group(island,-7,50.46,shops,[.02,3.4])
  group(island,9.29,48.18,shops,[.21,3.29],.47)
  group(island,35,47,shops,[.4,2.5,4.63],.6)
  group(island,83.8,10,grass,[.91,3.73],.45)
  group(island,87,-23.18,grass,[.26,2.4,4.1])
  group(island,87,-.74,4.04+1.85,[.0,Math.PI],.42)

  for(const [x,z] of cafe){
    for(const side of [-1,1]){
      if(side>0&&x===-29)continue
      people.push({parent:island,x:x+side*.794,z,y:shops,yaw:side>0?Math.PI:0,seated:true})
    }
  }
  route(world,-29.8,143.8,-22.2,143.15,.41,4,.78,shops)
  group(world,-34.75,144.25,shops,[.37,2.53],.47)
  const g=figure(),count=people.length
  const bodies=new T.InstancedMesh(g,clothing(),count)
  const contact=new T.InstancedMesh(new T.PlaneGeometry(.93,.58).rotateX(-Math.PI/2),new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{opacity:{value:.48}},
    vertexShader:`varying vec2 p;
      void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 p;uniform float opacity;
      void main(){float s=max(0.,1.-dot(p,p));gl_FragColor=vec4(.019,.014,.012,opacity*s*s);}`
  }),count)
  bodies.name='Manhattan | Pedestrians';contact.name='Manhattan | Contact shade'
  for(const mesh of [bodies,contact]){
    mesh.userData.moving=true;mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);world.add(mesh)
  }
  for(const [key,values] of [
   ['coatTone',[0x423c44,0x996846,0x3b4a5b,0xbd8a40,0xd7c7ae,0x303039,0x6d856b,0xa54230,0x365475,0x946452,0xd7c4bd,0x41484d]],
   ['skinTone',[0x7b5038,0xc58b65,0xc28256,0xf0bd98,0x98644a,0xe7b490]],
   ['denim',[0x303238,0x28384e,0x566574,0x37322e,0x4b433d,0x756351]]]){
     const colors=[]
     for(const _ of people)colors.push(...new T.Color(pick(values)).toArray())
     g.setAttribute(key,new T.InstancedBufferAttribute(new Float32Array(colors),3))
  }
  const stride=new T.InstancedBufferAttribute(new Float32Array(count*4),4).setUsage(T.DynamicDrawUsage)
  g.setAttribute('stepPhase',stride)
  span.updateWorldMatrix(true,false);island.updateWorldMatrix(true,false)
  const origin=new T.Matrix4().copy(world.matrixWorld).invert()
  for(const p of people){
    p.local=new T.Matrix4().multiplyMatrices(origin,p.parent.matrixWorld)
    p.h=1.185+rand()*.218;p.width=p.h*(.89+rand()*.17)
    p.phase=TAU*rand();p.style=rand()
    if(p.seated){
      p.style=-.47;p.h=1.349;p.width=1.29
      p.y-=.48*p.h-.36
    }
  }
  const dummy=new T.Object3D(),local=new T.Matrix4()
  const tick=(t,n)=>{
    for(let i=0;i<people.length;i++){
      const p=people[i],d=p.sample?.(t,p.start,p)
      const step=p.phase+(d||0)*TAU/(.731*p.h)
      const gesture=p.sample ? .085*Math.sin(.93*t+p.phase):.052+.42*Math.sin(t*1.39+p.phase)*(.51+.49*Math.sin(t*.94-p.phase))
      stride.setXYZW(i,p.sample?Math.sin(step):0,p.sample?Math.cos(step):0,gesture,p.style)
      dummy.position.set(p.x,p.y,p.z);dummy.scale.set(p.width,p.h,p.width)
      dummy.rotation.set(0,-p.yaw,0,'YXZ');dummy.updateMatrix()
      bodies.setMatrixAt(i,local.multiplyMatrices(p.local,dummy.matrix))
      dummy.position.y=p.seated?shops+.009:p.y+.009
      if(p.parent===span)dummy.rotation.z=Math.atan(-.0012*p.x*Math.cos(p.yaw))
      dummy.updateMatrix()
      contact.setMatrixAt(i,local.multiplyMatrices(p.local,dummy.matrix))
    }
    contact.material.uniforms.opacity.value=.48-n*.21
    stride.needsUpdate=bodies.instanceMatrix.needsUpdate=contact.instanceMatrix.needsUpdate=true
  }
  tick.crowds=crowds
  tick(0,.5)
  return tick
}





