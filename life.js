// Shared uniform clock. Each illuminated room has its own smooth occupancy cycle.
export const elapsed={value:0}
export function life(o,m){
 const leaves=o.isInstancedMesh&&o.instanceColor&&o.parent?.name==='Canopy'
 const rooms=m.emissiveMap&&m.emissiveMap.image.width===512
 if(!leaves&&!rooms)return
 const previous=m.onBeforeCompile, key=m.customProgramCacheKey()
 m.customProgramCacheKey=()=>key+(leaves?'-wind':'-rooms')
 m.onBeforeCompile=(s,r)=>{
   previous.call(m,s,r);s.uniforms.cityTime=elapsed
   if(leaves)s.vertexShader='uniform float cityTime;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float breeze=dot(instanceMatrix[3].xz,vec2(.19,.066));
    transformed.xz+=smoothstep(.56,2.74,position.y)*vec2((.031+.014*sin(cityTime*.47+breeze*.27))*sin(1.36*cityTime+breeze)+.011*sin(2.43*cityTime+breeze+position.z),.016*cos(1.17*cityTime+breeze));
   `)
   else{
    s.vertexShader='varying vec2 revealUV;\n'+s.vertexShader.replace('#include <project_vertex>',`
     #include <project_vertex>
     vec3 vRay=normalize(-mvPosition.xyz);
     vec3 axisUp=mat3(viewMatrix)*vec3(0.,1.,0.);
     vec3 sideways=cross(axisUp,transformedNormal);
     revealUV=vec2(dot(sideways,vRay),dot(axisUp,vRay));
    `)
    s.fragmentShader='varying vec2 revealUV;uniform float cityTime;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`
    #include <emissivemap_fragment>
    vec2 room=floor(vEmissiveMapUv*vec2(16.,18.));
    vec2 bay=vEmissiveMapUv*vec2(16.,18.);
    vec2 delta=fract(bay)-.5;
    vec2 texel=fwidth(bay);
    float closeUp=1.-smoothstep(.045,.158,max(texel.x,texel.y));
    vec2 reveal=abs(delta+revealUV*vec2(.255,.159));
    float cheek=max(smoothstep(.21,.34,reveal.x),smoothstep(.24,.36,reveal.y));
    totalEmissiveRadiance*=1.-closeUp*cheek*.63;
    float keyRoom=fract(sin(dot(room,vec2(39.971,77.931)))*4375.9);
    float hour=cos(6.283*keyRoom+cityTime*(.024+.097*fract(keyRoom*42.91)));
    totalEmissiveRadiance*=.095+smoothstep(-.73,-.58,hour)*(.57+.82*fract(keyRoom*19.05));
   `)
   }
 }
}
