// Liberty Enlightening the World. Source and modifications in liberty.credits.md.
import * as T from 'three'
import { unzlibSync } from 'fflate'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import payload from './liberty.data.js'

// Seamless multiscale tarnish and squared ashlar. Use linear values for
// albedo and relief so the same map can supply a subtle height signal.
function surface(patina) {
  const w=patina ? 256 : 512, h=256, data=new Uint8Array(w*h*4)
  let seed=95327
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const cells=Float32Array.from({length:4096},random)
  const smooth=x=>x*x*(3-2*x)
  function noise(u,v,s,t){
    const x=u*s,y=v*t, ix=x|0,iy=y|0, a=smooth(x-ix),b=smooth(y-iy)
    const r=ix+1===s?0:ix+1, j=iy+1===t?0:iy+1
    return (cells[ix+iy*64]*(1-a)+cells[r+iy*64]*a)*(1-b)
      +(cells[ix+j*64]*(1-a)+cells[r+j*64]*a)*b-.5
  }
  for(let y=0;y<h;y++)for(let x=0;x<w;x++) {
    const k=(y*w+x)*4,u=x/w,v=y/h,grain=random()-.5
    const field=noise(u,v,6,5), run=noise(u,v,35,3), pebble=noise(u,v,61,60)
    if(patina) {
      const salt=.24*Math.max(0,field*.8+run*.47+pebble*.33)
      const base=.905+grain*.042+pebble*.055+run*.045
      const tarnish=.18*Math.max(0,-run-.06)*Math.max(.1,.38-field)
      data[k]=255*Math.min(1,base+salt*.45+tarnish*.67)
      data[k+1]=255*Math.min(1,base+salt*.18-tarnish*.46)
      data[k+2]=255*Math.min(1,base+salt*.32-tarnish*.34)
    } else {
      const row=y>>5, xx=(x+((row&1)?32:0))%512, s=xx%64, t=y%32
      const wear=field*.16+pebble*.13+run*.075+grain*.16
      const mineral=cells[(xx>>6)+8*row]-.5
      let light=.79+mineral*.23+wear
      if(s<=1||t<=1)light*=.48
      else if(t>=30||s===63)light*=1.13
      else if(t<4||s===2)light*=.85
      data[k]=255*Math.min(1,light)
      data[k+1]=255*Math.min(1,light-mineral*.052)
      data[k+2]=255*Math.min(1,light-mineral*.12)
    }
    data[k+3]=255
  }
  const map=new T.DataTexture(data,w,h)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.generateMipmaps=true
  map.magFilter=T.LinearFilter
  map.minFilter=T.LinearMipmapLinearFilter
  map.anisotropy=4
  map.needsUpdate=true
  return map
}

// Y-up, the front of the monument faces +Z. The base sits on the origin.
export async function liberty() {
  const group = new T.Group()
  group.name='Statue of Liberty'
  function mount(geometry, material, parent=group) {
    const mesh = new T.Mesh(geometry, material)
    mesh.name = material.name
    mesh.castShadow = mesh.receiveShadow = true
    parent.add(mesh)
    return mesh
  }
  // One shared position and normal stream, separate triangles for the flame.
  const buffer = unzlibSync(Uint8Array.from(atob(payload),c=>c.charCodeAt(0)))
  const view = new DataView(buffer.buffer,buffer.byteOffset,buffer.length)
  const count=view.getUint32(0,true), n=view.getUint32(4,true), m=view.getUint32(8,true)
  const points = new Float32Array(count*3)
  const normals = new Float32Array(count*3)
  const colors = new Float32Array(count*3)
  const uv = new Float32Array(count*2)
  const tint = new T.Color()
  const pedestal=50.78

  for(let i=0;i<count;i++){
    const off=12+12*i
    for(let k=0;k<3;k++){
      const pos = view.getInt16(off+k*2,true)/512
      points[3*i+k]=pos
      normals[3*i+k]=view.getInt8(off+6+k)/127
    }
    tint.setRGB(buffer[off+9]/255,buffer[off+10]/255,buffer[off+11]/255,T.SRGBColorSpace)
    const [x,y,z]=[points[i*3],points[i*3+1],points[i*3+2]]
    uv[i*2]=(x+.71*z)/5.8
    uv[i*2+1]=(y-.23*z+.064*x)/7
    tint.toArray(colors,i*3)
  }
  const statue = new T.Group()
  statue.position.y=pedestal
  group.add(statue)
  const mesh = new T.BufferGeometry()
  mesh.setAttribute('position',new T.BufferAttribute(points,3))
  mesh.setAttribute('normal',new T.BufferAttribute(normals,3))
  mesh.setAttribute('color',new T.BufferAttribute(colors,3))
  mesh.setAttribute('uv',new T.BufferAttribute(uv,2))
  const triangles = new Uint32Array(n+m)
  for(let i=0;i<n+m;i++)triangles[i]=view.getUint32(12+count*12+i*4,true)
  mesh.setIndex(new T.BufferAttribute(triangles.subarray(0,n),1))
  mesh.computeBoundingBox()
  const oxide=surface(true)
  const bronze=new T.MeshStandardMaterial({
    name:'Verdigris',vertexColors:true,roughness:.65,metalness:.195,side:T.DoubleSide,
    map:oxide
  })
  mount(mesh,bronze,statue)
  const flame = new T.BufferGeometry()
  flame.setAttribute('position', mesh.attributes.position)
  flame.setAttribute('normal', mesh.attributes.normal)
  flame.setIndex(new T.BufferAttribute(triangles.subarray(n),1))
  mount(flame,new T.MeshStandardMaterial({
    name:'flame',side:T.DoubleSide,color:0xffc34c,roughness:.37,metalness:.32,
    emissive:0xff8c1d,emissiveIntensity:.48
  }),statue)
  // Batch the plinth, loggias, balcony, and cornices into one mesh.
  const parts=[]
  function add(g, hex, x, y, z, yaw=0, roll=0, pitch=0) {
    g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(pitch,yaw,roll,'YXZ')))
    g.translate(x,y,z)
    const {position:p,normal:n,uv}=g.attributes
    const col=new T.Color(hex), attr=new Float32Array(p.count*3)
    const ashlar=y<49.8&&p.count===24&&hex!==recess&&hex!==0x354044
    for(let i=0;i<p.count;i++) {
      const a=p.getX(i),b=p.getY(i),c=p.getZ(i)
      const side=Math.abs(n.getZ(i))>Math.abs(n.getX(i))
      if(ashlar)uv.setXY(i,(side?a:c)/15.8+.033,Math.abs(n.getY(i))>.7?(a+c)/7.28:(b-22.9)/7.28)
      else uv.setXY(i,.06,.08)
      const baked=(b<49.8 ? 1-.25*Math.max(0,-n.getY(i)) : .9)
      attr[i*3]=col.r*baked
      attr[i*3+1]=col.g*baked
      attr[i*3+2]=col.b*baked
    }
    g.setAttribute('color',new T.BufferAttribute(attr,3))
    parts.push(g)
  }
  const stone=0xb6a894, lip=0xd5c5ab, shadow=0x695e53, recess=0x302c29, trim=0xc3b39a
  const copper=0x4d9f8e, dark=0x326e65, bright=0x7ec0aa
  function box(x,y,z,w,h,d,color,yaw=0) {
    add(new T.BoxGeometry(w,h,d),color,x,y,z,yaw)
  }
  function step(y,top,a,b,color) {
    const g=new T.BoxGeometry(1,top-y,1),p=g.attributes.position
    for(let i=0;i<p.count;i++) {
      const width=p.getY(i)>0?b:a
      p.setXYZ(i,p.getX(i)*width,p.getY(i),p.getZ(i)*width)
    }
    g.computeVertexNormals()
    add(g,color,0,(top+y)/2,0)
  }
  // Stepped square footing and a battered granite pier.
  const tiers=[
    [0,.8,30,30,stone],[.8,1.3,29,29,trim],[1.3,1.7,28,28,lip],
    [1.7,7.1,27.4,27.4,stone],[7.1,7.34,27.7,27.7,shadow],[7.34,7.94,28,28,trim],
    [7.94,8.35,28.45,28.45,lip],[8.35,9.14,25,25,stone],[9.14,9.5,24.3,24.3,trim],
    [9.5,18.1,20.7,20.7,recess],[18.1,19.65,22.85,22.65,stone],[19.65,20.2,23,23,shadow],
    [20.2,20.9,23.36,23.36,trim],[20.9,21.35,23.8,23.8,lip],
    [21.35,22.1,21.5,21.5,trim],[22.1,22.9,20.5,20.5,stone],
    [22.9,32.9,20,17.4,shadow],[32.9,33.55,18,18,trim],[33.55,34,17.75,17.75,stone],
    [34,40.65,15.8,15.8,recess],[40.65,41.1,18.3,18.3,shadow],
    [41.1,41.5,18.8,18.8,lip],[41.5,43,18.1,18.1,stone],
    [43,43.65,18.5,19.3,trim],[43.65,44.1,20,20,lip],[44.1,44.42,20.5,20.5,shadow],
    [44.42,44.8,20.7,20.7,trim],[44.8,45.25,16,16,stone],
    [45.25,48.75,14.6,14.6,stone],[48.75,49.14,15.1,15.1,lip],
    [49.14,49.76,14.6,14.6,shadow],[49.76,50.64,14.28,14.28,dark],
    [50.64,50.81,14.08,14.08,copper]
  ]
  for(const t of tiers)step(...t)
  // The four rusticated corner masses leave true recessed portals in the
  // sloped walls. Geometry is used at the silhouette, relief maps elsewhere.
  for(const sx of [-1,1])for(const sz of [-1,1]){
    const g=new T.BoxGeometry(1,8.6,1),p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const r=p.getY(i)>0?11.425:11.9
      const x=p.getX(i)*sx>0?r:2.06
      const z=p.getZ(i)*sz>0?r:2.06
      p.setXYZ(i,sx*x,p.getY(i),sz*z)
    }
    g.computeVertexNormals()
    add(g,stone,0,13.8,0)
  }
  // Alternating stone courses; the slightly darker joints remain visible
  // even when the camera is far above the island.
  for(let i=0;i<11;i++){
    const y=22.9+i*.91,w=20-i*.236
    step(y+.035,y+.89,w+.22,w+.003,[stone,0xb7ac9e,0xb4a48e,0xbcad96][i%4])
  }
  for(let side=0;side<4;side++) {
    const a=side*Math.PI/2, c=Math.cos(a),s=Math.sin(a)
    const face=(x,y,z,w,h,d,color)=>box(x*c+z*s,y,z*c-x*s,w,h,d,color,a)
    for(const k of [-1,1]) {
      face(7.91*k,37.35,8.16,1.98,6.7,1.51,stone)
      face(7.91*k,34.41,8.33,2.23,.64,1.58,trim)
      face(7.91*k,40.33,8.33,2.23,.64,1.58,trim)
      for(let j=0;j<6;j++) {
        const w=1.75+(j%2)*.45
        face(k*(8.94-w/2),35.09+j*.91,8.87,w,.82,.45,stone)
      }
      face(0,37.36+k*2.73,8.03,13.8,.36,.34,shadow)
    }
    for(const r of [-5.96,-2,2,5.96]){
      const d=8.63
      add(new T.CylinderGeometry(.525,.595,5.74,12),trim,r*c+d*s,37.36,d*c-r*s,a)
      face(r,34.39,d,1.41,.52,1.24,stone)
      face(r,40.26,d,1.51,.54,1.24,lip)
      face(r,39.88,d,1.25,.26,1.2,stone)
      for(const k of [-1,1])face(r+k*.19,37.27,d+.54,.078,5.09,.056,0x918679)
    }
    face(0,35.08,8.29,13.56,1.2,.36,stone)
    face(0,35.77,8.41,13.64,.2,.36,lip)
    face(0,47.19,7.38,2.44,1.36,.23,shadow)
    face(0,47.12,7.52,1.98,1.03,.14,recess)
    face(0,47.98,7.51,2.93,.29,.66,trim)
    face(0,46.36,7.52,3.12,.22,.57,trim)
    for(const k of [-1,1]){
      face(k*4.49,47.33,7.34,5.09,.71,.29,shadow)
      face(k*4.49,47.33,7.49,4.76,.54,.16,stone)
    }
    for(let j=0;j<10;j++){
      const x=(j-4.5)*1.65,z=9.1
      add(new T.CylinderGeometry(.43,.43,.24,12),trim,x*c+z*s,42.23,z*c-x*s,a,0,Math.PI/2)
    }
    face(0,45.78,10.04,20.22,.12,.11,shadow)
    face(0,45.26,10.04,20.22,.09,.09,shadow)
    for(let k=-10;k<=10;k++)face(k,45.3,10.04,.075,1.04,.075,shadow)
    face(0,13.76,10.42,3.98,7.72,.22,0x354044)
    for(const k of [-1,1]){
      face(k*1.89,13.81,10.61,.27,8.21,.37,shadow)
      face(k*.63,13.8,10.56,.105,7.65,.24,recess)
      face(k*2.28,13.76,11.67,.58,8.38,.62,trim)
    }
    for(const y of [11.8,13.8,15.8])face(0,y,10.59,3.89,.143,.29,recess)
    face(0,18.08,11.78,5.58,.48,.78,trim)
    face(0,17.72,11.55,4.72,.26,.67,shadow)
    face(0,10.03,11.27,4.97,.71,1.86,trim)
    face(0,13.73,11.3,4.96,.39,1.89,stone)
    for(let k=-4;k<=4;k++){
      face(k*2.5,19.1,11.63,.51,1.05,.49,trim)
      if(k!==0) {
        face(k*2.5,4.24,13.72,.77,1.75,.1,recess)
        face(k*2.5,5.23,13.77,1.24,.22,.28,trim)
        face(k*2.5,3.26,13.76,1.16,.19,.22,stone)
      }
    }
    if(side%2===0)face(0,4.31,13.73,2.28,5.21,.1,recess)
  }
  const granite=surface(false)
  mount(mergeGeometries(parts),new T.MeshStandardMaterial({
    name:'Granite and detailing',vertexColors:true,roughness:.9,metalness:.025,
    map:granite
  }))
  for(const g of parts)g.dispose()
  return group
}
