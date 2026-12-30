import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { gunzipSync } from 'fflate'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import payload from './arcade-data.js'

// Project files keep the three shop fronts beside one another. Fit each to
// its original lot and combine by finish rather than drawing 20 separate kits.
export async function arcades(world,placements){
 const bytes=gunzipSync(Uint8Array.from(atob(payload),c=>c.charCodeAt(0)))
 const {scene}=await new GLTFLoader().parseAsync(bytes.slice().buffer,'')
 const byMat=new Map()
 // One mipmapped atlas for letterpress fascias and recessed shop displays.
 const page=document.createElement('canvas');page.width=page.height=1024
 const c=page.getContext('2d')
 for(const [i,name] of ['BINDERY','THE  ANCHOR','PANTRY','RIVER  PRESS','FLOWERS','MARKET','GALLERY','COFFEE','BAKERY','TAVERN'].entries()){
   const y=i*48
   c.fillStyle=['#1f3536','#30221b','#233140','#45312b'][i%4]
   c.fillRect(0,y,1024,48)
   c.fillStyle='#efcb94';c.fillRect(44,y+5,936,1);c.fillRect(44,y+42,936,1)
   c.font='bold 32px Georgia,serif';c.textAlign='center'
   c.save();c.translate(512,y+34);c.scale(1.58,1);c.fillText(name.split('').join('  '),0,0,486);c.restore()
   const x=102*i
   const shade=c.createLinearGradient(0,510,0,1000)
   shade.addColorStop(0,'#1b1c21');shade.addColorStop(.42,['#857668','#88624b','#525861'][i%3]);shade.addColorStop(1,'#362720')
   c.fillStyle=shade;c.fillRect(x,510,102,510)
   for(let k of [0,1,2]){
    const t=740+78*k
    c.fillStyle='#1a1819';c.fillRect(x,t,102,16)
    for(let u=0;u<9;u++){
     const h=17+24*Math.abs(Math.sin(k*14.3+u*2+i*.7))
     c.fillStyle=['#303031','#b88d5f','#623f2d','#6e5140','#373835'][(k+u*3+i)%5]
     c.fillRect(x+u*11+1,t-h,9,h)
    }
   }
   c.fillStyle='#221c19';c.fillRect(x+48,510,3,85)
   c.fillStyle='#ffdfa4';c.fillRect(x+38,595,25,16)
   c.fillStyle='#aaccff18';c.fillRect(x+13,510,17,460)
 }
 const map=new T.CanvasTexture(page);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 const merch=new T.MeshStandardMaterial({map,roughness:.37,metalness:.28,emissive:0xffc982,emissiveMap:map})
 merch.userData.lit=1.22
 byMat.set(merch,[])
 let j=0
 for(const {x,z,w,a} of placements){
  for(const side of [0,1]){
   const kit=scene.getObjectByName('front'+((j+side)%3))
   kit.position.set(x,4,z)
   kit.scale.set(w/9,1,1)
   kit.rotation.y=a+Math.PI*side
   kit.updateMatrixWorld(true)
   function card(x,y,z,w,h,l,t,r,b){
    const g=new T.PlaneGeometry(w,h)
    g.setAttribute('uv',new T.Float32BufferAttribute([l,1024-t,r,1024-t,l,1024-b,r,1024-b].map(k=>k/1024),2))
    g.translate(x,y,z).applyMatrix4(kit.matrixWorld)
    byMat.get(merch).push(g)
   }
   const id=(j+side*4)%10
   card(0,2.437,4.516,8.32,.251,5,id*48+2,1019,id*48+46)
   for(let u=0;u<5;u++){
    if(u===[2,1,3][(j+side)%3])continue
    let l=(u+id)%10*102
    card(1.678*(u-2),1.031,4.306,1.357,1.061,l+2,516,l+98,959)
   }
   kit.traverse(c=>{
    if(!c.isMesh)return
    const m=c.material
    if(m.name==='Opal')m.userData.lit=.83
    if(!byMat.has(m))byMat.set(m,[])
    byMat.get(m).push(c.geometry.clone().applyMatrix4(c.matrixWorld))
   })
  }
  j++
 }
 for(const [mat,geos] of byMat){
   const mesh=new T.Mesh(mergeGeometries(geos),mat)
   mesh.name='Waterfront / '+mat.name
   world.add(mesh)
   geos.forEach(g=>g.dispose())
 }
}
