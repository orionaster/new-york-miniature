import * as T from 'three'
import photos from './material-data.js'
// Shared texture objects. Use a second UV projection for horizontals in terrain.
const loader=new T.TextureLoader(), sets={}
export const surfacesReady=Promise.all(Object.entries(photos).map(async ([name,images])=>{
 const [map,roughnessMap,normalMap]=await Promise.all(images.map(async(src,i)=>{
  const t=await loader.loadAsync(src)
  t.wrapS=t.wrapT=T.RepeatWrapping
  t.anisotropy=4
  if(!i)t.colorSpace=T.SRGBColorSpace
  return t
 }))
 sets[name]={map,roughnessMap,normalMap}
}))
export function dress(m,kind){
 if(!sets[kind])throw Error('Material not loaded: '+kind)
 Object.assign(m,sets[kind])
 m.roughness=1
 m.normalScale.setScalar(kind==='brick'?.68:.43)
 return m
}
