import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { gunzipSync } from 'fflate'
import payload from './asset-data.js'

// The Blender file lays out the assemblies beside each other for inspection.
// Mount each on the local origin of its tower, retaining the glTF Y-up conversion.
export async function crowns(poi) {
 const bytes = gunzipSync(Uint8Array.from(atob(payload),c=>c.charCodeAt(0)))
 const {scene} = await new GLTFLoader().parseAsync(bytes.slice().buffer,'')
 for (const name of ['empire','wtc']){
  const group=scene.getObjectByName(name)
  if(!group)throw new Error('Missing crown '+name)
  group.position.set(0,0,0)
  group.traverse(mesh=>{
   if(!mesh.isMesh)return
   mesh.castShadow=mesh.receiveShadow=true
   const m=mesh.material
   if(name==='empire'&&m.name==='Satin nickel')m.color.multiplyScalar(1.18)
   if(m.name==='Opal')m.userData.lit=1.28
   if(m.name==='Beacon')m.userData.lit=1.3
  })
  poi[name].add(group)
 }
}
