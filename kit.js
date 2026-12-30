import * as T from 'three'
export const PI=Math.PI,V=T.Vector3
let seed=43
export const R=()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
export const pick=a=>a[Math.floor(R()*a.length)]
export const mat=(color,metalness=.08,roughness=.68,more={})=>new T.MeshStandardMaterial({color,metalness,roughness,...more})
export function tex(w,h,cb){
 const can=document.createElement('canvas');can.width=w;can.height=h
 cb(can.getContext('2d'),w,h)
 const t=new T.CanvasTexture(can);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;return t
}
export function add(g,geo,m,x=0,y=0,z=0){
 const mesh=new T.Mesh(geo,m);mesh.position.set(x,y,z);g.add(mesh);return mesh
}
export function disk(g,r,t,y,m,x=0,z=0,s=192){return add(g,new T.CylinderGeometry(r,r,t,s),m,x,y,z)}
export function poly(g,points,h,y,m,b=.3){
 const shape=new T.Shape(points.map(([x,z])=>new T.Vector2(x,-z)))
 const geo=new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:2})
 geo.rotateX(-PI/2)
 return add(g,geo,m,0,y)
}
export function block(g,w,h,d,x,y,z,m,angle=0){const mesh=add(g,new T.BoxGeometry(w,h,d),m,x,y+h/2,z);mesh.rotation.y=angle;return mesh}
export function group(parent,x=0,y=0,z=0,yaw=0){let g=new T.Group();parent.add(g);g.position.set(x,y,z);g.rotation.y=yaw;return g}
export function glow(m,intensity=1){m.userData.lit=intensity;return m}
// Preserve the original town random stream regardless of studio textures.
export function townSeed(){seed=43;for(let j=0;j<8870;j++)R()}
export function facade(base,glass,kind=0){
 const terracotta=base==='#ae5b3e'||base==='#82604b'
 const limestone=base==='#ebd7b6'||base==='#e6d5c0'
 const panes=[]
 for(let j=0;j<288;j++)panes.push([R(),R(),R(),R()])
 const make=night=>tex(512,1536,c=>{
  c.fillStyle=night?'black':base;c.fillRect(0,0,512,1536)
  if(!night&&kind!==1){
   // Brick bond, ashlar courses or stone panels, with cuts the scale of a bay.
   const row=terracotta?4:limestone?1536/108:1536/144,col=terracotta?10:limestone?32:22
   let state=kind+base.charCodeAt(2)*13
   const grain=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
   for(let j=0;j*row<1536;j++)for(let x=-col*(j%2)/2;x<512;x+=col){
    c.fillStyle='rgba(33,19,13,'+(.025+grain()*(terracotta?.249:.103))+')'
    c.fillRect(x,j*row,col-.62,row-.78)
    if(!terracotta){c.fillStyle='#140f101a';c.fillRect(x,j*row,col,1)}
   }
   if(terracotta){
    for(let j=0;j<18;j++){
     c.fillStyle='#360e0833';c.fillRect(0,j*1536/18+2,512,5)
     c.fillStyle='#ffe6be45';c.fillRect(0,j*1536/18+7,512,1)
    }
   }
  }
  for(let i=0;i<16;i++)for(let j=0;j<18;j++){
    const [r,k,l,b]=panes[j*16+i],x=i*32,y=j*1536/18
    const w=[18,30,22,15][kind],h=[53,73,58,43][kind],u=x+16-w/2,v=y+(kind===1?6:15)
    if(night===2){c.fillStyle="#c0c20b";c.fillRect(x,y,32,86);c.fillStyle="#094dac";c.fillRect(u,v,w,h);c.fillStyle="#f7e32a";c.fillRect(u-2,v+h,w+4,3);continue}else if(!night){
      c.fillStyle='rgba(0,0,0,'+(.022+r*.08)+')';c.fillRect(x,y,32,86)
      c.fillStyle='#352f2948';c.fillRect(u-2,v-3,w+4,h+7)
      c.fillStyle=terracotta?'#ebbc8487':kind===1?'#9ea8a965':'#ffffff98'
      c.fillRect(u-2,v+h+1,w+4,3)
      if(kind!==1){
       c.fillStyle='#1f16123c';c.fillRect(u-1,v+h+4,w+3,3)
       c.fillStyle='#37282355';c.fillRect(u-1,v-1,w+2,1.6)
       if(terracotta){
        const lintel=kind===3?6:4
        c.fillStyle='#542c20aa';c.fillRect(u-2,v-1-lintel,w+4,lintel)
        c.fillStyle='#f2bc9544'
        for(let t=0;t<7;t++)c.fillRect(u-1+(w+3)*t/7,v-1-lintel,1,lintel)
       }
      }
      let pane=c.createLinearGradient(u,v,u,v+h);pane.addColorStop(0,glass);pane.addColorStop(.89,'#131a26');pane.addColorStop(1,'#2b3241')
      c.fillStyle=pane;c.fillRect(u,v,w,h)
      c.fillStyle='rgba(255,243,222,'+(.016+.26*k*k)+')';c.fillRect(u,v,w,h)
      if(l>.48){
        const fall=h*b*.7
        c.fillStyle='#e5d8bb44';c.fillRect(u,v,w,fall)
        c.fillStyle='#29292960';c.fillRect(u,v+fall,w,2)
        if(b>.33)for(let y=4;y<fall-2;y+=4)c.fillRect(u,v+y,w,.86)
      }
      // Roller shades, varied reflected neighbours and recessed edges
      if(kind===1){
       let tower=.36+.16*Math.cos(i*1.14)+.25*Math.sin(i*.26+j*.47)
       c.fillStyle='#121d2c4c'; c.fillRect(u,v+h*tower,w,h*(1-tower))
       c.fillStyle='#e4f3ff30'; c.fillRect(u,v,1.4,h)
      }else{
       c.fillStyle='#16161752';c.fillRect(u-1,v-2,w+2,4);c.fillRect(u+w-2,v,2,h)
       c.fillStyle='#fff2df73';c.fillRect(u-1,v,1.1,h);c.fillRect(u-2,v-4,w+4,1.55)
       if(k>.71){c.fillStyle='#ecd4b13a';c.fillRect(u+2,v+2,w*.27,h-6)}
      }
      if(terracotta&&i%3===1){
       c.fillStyle='#a78e7877';c.fillRect(u+1,v+h*.75,w-2,h*.23)
       c.fillStyle='#1d242bcc';c.fillRect(u+2,v+h*.78,w-5,h*.14)
       c.fillStyle='#b19b8d66';c.fillRect(u+2,v+h*.83,w-4,1.8)
      }
      c.fillStyle='#131e2b96';c.fillRect(u,v,w,5);c.fillRect(u,v,2,h)
    }else{
      c.fillStyle=k>.6?'#ffb764':l>.4?'#fff5df':'#ffdb80';c.globalAlpha=r>(kind===1?.807:.786)?.43+l*.52:.016;c.fillRect(u+1,v+2,w-2,h-2)
      c.fillStyle='#190e06';c.globalAlpha=.67
      if(k>.54)c.fillRect(u+1,v+2,w*(.13+l*.22),h-3)
      if(l>.5){
        c.fillRect(u+w*.34,v+h*(.67+.09*b),w*.56,h*(.32-.09*b))
        c.fillRect(u+w*.52,v+h*.56,w*.24,h*.21)
      }
      if(terracotta&&i%3===1){c.globalAlpha=.942;c.fillRect(u,v+h*.74,w,h*.26)}
      if(b>.43&&l>.72){c.globalAlpha=.89;c.fillRect(u+1,v+1,w*.26,h-1)}
      c.globalAlpha=.48;c.fillRect(u,v,w,h*b*.54);c.fillRect(u,v+h*.86,w,h*.14);c.globalAlpha=1
    }
    c.fillStyle=night?'#17100a':terracotta?'#251f1bc3':'#1f2d3677';c.fillRect(u,v+h*.54,w,2)
    if(kind===2||kind===1&&i%4===0)c.fillRect(x+15,v,1.6,h)
    if(kind===3||kind===0&&i%3===0)c.fillRect(u,v+h*.22,w,2.4)
  }
 })
 const surface=make(2);surface.colorSpace=T.NoColorSpace
 return glow(mat(0xffffff,kind===1?.91:.78,1,{map:make(false),roughnessMap:surface,metalnessMap:surface,bumpMap:surface,bumpScale:kind===1?.025:.056,emissive:0xffc487,emissiveMap:make(true),emissiveIntensity:0}),1.67)
}
export const finishes=[
 facade('#ebd7b6','#354755'),facade('#625344','#24313b'),facade('#b2c5ca','#6392ad',1),facade('#7092a2','#285570',1),
 facade('#ae5b3e','#293947',3),mat(0xb7aa9a),mat(0x484743,.36),mat(0xc4c8c9,.7,.28),
 glow(mat(0xecc589,.5,.28,{emissive:0xffa331,emissiveIntensity:0}),2),glow(mat(0xeff5f0,.5,.23,{emissive:0xffe7bb,emissiveIntensity:0}),1.7),
 glow(mat(0xaa3321,.25,.4,{emissive:0xff3311,emissiveIntensity:0}),2.8),
 facade('#c1ac91','#364855',2),facade('#e6d5c0','#50606a',3),facade('#82604b','#302c29',2),mat(0x968472),mat(0x8a7760),mat(0x52585d),mat(0xd2932a,.72,.25)
]
// Tile in street coordinates, including crossings. Seed independent of town layout.
const aggregate=tex(512,512,(c,w,h)=>{
 let a=175,rand=()=>((a=Math.imul(1664525,a)+1013904223>>>0)/4294967296)
 const b=c.createImageData(w,h)
 for(let i=0;i<w*h;i++){
  let x=i%w,z=Math.floor(i/w),l=73+40*(rand()-.5)+3*Math.cos(x*Math.PI/128+.28*Math.sin(z*Math.PI/256))+3*Math.sin((z+x)*Math.PI/64)
  b.data.set([l,l+2,l+4,255],i*4)
 }
 c.putImageData(b,0,0)
 for(let j=0;j<45;j++){
  let x=rand()*w,y=rand()*h
  c.strokeStyle='#130f0c33';c.lineWidth=.8;c.beginPath();c.moveTo(x,y)
  for(let i=0;i<12;i++)c.lineTo(x+=rand()*9-3,y+=rand()*9-2)
  c.stroke()
 }
})
finishes[40]=mat(0xffffff,.085,.62,{map:aggregate,bumpMap:aggregate,bumpScale:.014})
export function batch(g,unit=1){
 const bins=new Map()
 function faces(pts,m){
   let d=bins.get(m);if(!d){d={p:[],uv:[],idx:[]};bins.set(m,d)}
   const n=d.p.length/3,a=new V(...pts[0]),v=new V(...pts[1]).sub(a).cross(new V(...pts[2]).sub(a)).normalize()
   let S=unit*(m===2||m===3?2.1:2.9),H=unit*4.1
   let lo=1e6,hi=-1e6,k=Math.hypot(v.x,v.z)||1
   const uv=pts.map(([x,y,z])=>{let u=(x*v.z-z*v.x)/k;lo=Math.min(lo,u);hi=Math.max(hi,u);return [u,y]})
   const shift=Math.floor(16*Math.abs(Math.sin(pts[0][0]*.745+pts[0][2]*1.14)))
   const cols=Math.max(1,Math.round((hi-lo)/S))
   for(let j=0;j<pts.length;j++){
    d.p.push(...pts[j]);if(m===40)d.uv.push(pts[j][0]/14,pts[j][2]/14);else d.uv.push((uv[j][0]-lo)/Math.max(.01,hi-lo)*cols/16+shift/16,uv[j][1]/(18*H))
    if(j>=2)d.idx.push(n,n+j-1,n+j)
   }
 }
 function box(x,z,y,w,d,h,a,m){
   const c=Math.cos(a),s=Math.sin(a)
   const p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[x+(c*w*u+s*d*v)/2,y,z+(c*d*v-s*w*u)/2])
   let roof=p.map(([x,y,z])=>[x,y+h,z])
   for(let i=0;i<4;i++){let j=(i+1)%4;faces([p[i],roof[i],roof[j],p[j]],m)}
   faces(roof.reverse(),[0,1,2,3,4,11,12,13].includes(m)?16:m)
   faces(p,6)
 }
 function finish(){
   for(let [m,{p,uv,idx}] of bins){
    let geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals()
    let material=finishes[m].clone();material.side=T.DoubleSide
    add(g,geo,material)
   }
 }
 return {faces,box,finish}
}
