import * as THREE from 'three'

// Tileable mineral flecks with larger strata and weathered patches.
// Linear-space neutral map used both for albedo variation and micro relief.
function stoneTexture(){
  const n=256, data=new Uint8Array(n*n*4)
  let state=64872
  const rng=()=>((state=Math.imul(state,1664525)+1013904223|0)>>>0)/4294967296
  const table=Float32Array.from({length:n*n},rng)
  function field(x,y,d){
    const a=x*d,b=y*d,i=Math.floor(a),j=Math.floor(b), p=a-i,q=b-j
    const at=(u,v)=>table[(u%d)+n*(v%d)]-.5
    return (1-q)*((1-p)*at(i,j)+p*at(i+1,j))+q*((1-p)*at(i,j+1)+p*at(i+1,j+1))
  }
  for(let i=0;i<n*n;i++){
    const u=(i%n)/n,v=(i>>8)/n
    const vein=field(u,v,9)*.7+field(u,v,22)*.3
    const speck=table[i]
    const light=211+field(u,v,4)*40+vein*51+field(u,v,64)*43+
      (speck-.5)*42-(speck<.066?49:0)+(speck>.968?39:0)
    const t=Math.min(250,Math.max(70,light))
    data.set([t+vein*9,t,t-vein*10,255],i*4)
  }
  const tex=new THREE.DataTexture(data,n,n)
  tex.wrapS=tex.wrapT=THREE.RepeatWrapping
  tex.generateMipmaps=true;tex.anisotropy=4
  tex.minFilter=THREE.LinearMipmapLinearFilter;tex.magFilter=THREE.LinearFilter
  tex.needsUpdate=true
  return tex
}

// Diorama scale. The towers, masonry courses, flag and vehicles are illustrative.
// Every face is built in bridge coordinates and batched by surface response.
export function bridge() {
  const group = new THREE.Group()
  group.name = 'Brooklyn Bridge'
  const material = (name, roughness, metalness, options = {}) => {
    const m = new THREE.MeshStandardMaterial({vertexColors:true, side:THREE.DoubleSide, roughness, metalness, ...options})
    m.name = name
    return {m, p:[], colors:[], idx:[], uv:[]}
  }
  const rock=stoneTexture()
  const masonry = material('weathered granite', .89, 0, {map:rock,bumpMap:rock,bumpScale:.028})
  const pavement=material('bitumen',.91,0,{map:rock,bumpMap:rock,bumpScale:.012})
  const steel = material('painted steel', .60, .30)
  const folds=[]
  const light = material('light', .40, 0, {emissive:0xffae50,emissiveIntensity:.52})
  const colors = new Map()
  let seq=271
  const random = () => (seq = seq * 16807 % 2147483647) / 2147483647

  function face(batch,tone,...vs) {
    if(!colors.has(tone)) colors.set(tone,new THREE.Color(tone))
    const tint = colors.get(tone), start = batch.p.length/3
    const stonework=batch===masonry&&vs[0][1]<39
    let axis=1, bottom=0,top=0
    if(stonework){
      const [a,b,c]=vs
      const p=b[0]-a[0],q=b[1]-a[1],r=b[2]-a[2],P=c[0]-a[0],Q=c[1]-a[1],R=c[2]-a[2]
      const nx=Math.abs(q*R-r*Q), ny=Math.abs(r*P-p*R), nz=Math.abs(p*Q-q*P)
      axis=ny>=nx&&ny>=nz?1:nx>nz?0:2
      bottom=Math.min(...vs.map(v=>v[1]));top=Math.max(...vs.map(v=>v[1]))
    }
    for(let i=0;i<vs.length;i++){
      const v=vs[i]
      batch.p.push(...v)
      let k=1
      if(batch.m.map){
        const [x,y,z]=v
        batch.uv.push((axis===0?z:x)/5.43,(axis===1?z:y)/5.43)
        if(stonework){
          // Darker at water, below projecting caps and inside each opening.
          const edge=(y-bottom)/Math.max(.01,top-bottom)
          k=axis===1?1.09:.835+.22*edge
          k*=.64+.36*THREE.MathUtils.smoothstep(y,0,5.8)
          if(y>7.4&&y<31.7&&Math.abs(z)<5.7)
            k*=.72+.28*THREE.MathUtils.smoothstep(Math.abs(Math.abs(x)-52),2.4,3.1)
          if((y>34.24&&y<35.02)||(y>36.75&&y<37.04)||(y>6&&y<6.41)) k*=.74
          if(y>8.25&&y<9.7) k*=.72
        }
      }
      batch.colors.push(tint.r*k,tint.g*k,tint.b*k)
      if(i>1) batch.idx.push(start,start+i-1,start+i)
    }
  }
  function box(b,t,x,y,z,w,h,d) {
    const a=x-w/2,A=x+w/2,k=y-h/2,K=y+h/2,r=z-d/2,R=z+d/2
    face(b,t,[a,k,r],[a,k,R],[a,K,R],[a,K,r])
    face(b,t,[A,k,R],[A,k,r],[A,K,r],[A,K,R])
    face(b,t,[a,k,R],[A,k,R],[A,K,R],[a,K,R])
    face(b,t,[A,k,r],[a,k,r],[a,K,r],[A,K,r])
    face(b,t,[a,K,R],[A,K,R],[A,K,r],[a,K,r])
    face(b,t,[a,k,r],[A,k,r],[A,k,R],[a,k,R])
  }
  // Straight beams and cables, including inclined and transverse elements.
  function line(b,t,A,B,r,n=4){
    const axis = new THREE.Vector3(...B).sub(new THREE.Vector3(...A)).normalize()
    const v = Math.abs(axis.y)>.92 ? new THREE.Vector3(0,0,1) : new THREE.Vector3(0,1,0)
    v.cross(axis).normalize()
    const u = new THREE.Vector3().crossVectors(axis,v)
    let a,b0
    for(let i=0;i<=n;i++){
      const phi=(i+.5)*Math.PI*2/n
      const d=v.clone().multiplyScalar(Math.cos(phi)*r).addScaledVector(u,Math.sin(phi)*r)
      const e=[A[0]+d.x,A[1]+d.y,A[2]+d.z], f=[B[0]+d.x,B[1]+d.y,B[2]+d.z]
      if(i>0)face(b,t,a,e,f,b0)
      a=e;b0=f
    }
  }
  const iron=0x33363a, slate=0x514c47, trim=0x999488, wire=0x77665a, russet=0x805846
  const stone=0xb5a591, cap=0xd4c5ab, seam=0x756453, gold=0xb2946b
  const stones=[0xbca98f,0xb19f87,0xa49584,0xc2b4a4,0xafa192,0xb8ab98,0xa79686,0xc1b19c]
  const tint=()=>stones[Math.floor(random()*stones.length)]
  const deck=x=>10-6*(x/100)**2
  // The back of every stone touches the recessed mortar bed. Omit that face
  // and project all four returns back to the bed, keeping open joints dark.
  function ashlar(x,y,z,w,h,d,axis,sign){
    const color=tint(),back=.071
    const quad=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>axis===0?
      [x+sign*w*.5,y+v*h*.5,z+u*d*.5]:[x+u*w*.5,y+v*h*.5,z+sign*d*.5])
    const inside=quad.map(p=>{const q=p.slice();q[axis]-=back*sign;return q})
    face(masonry,color,...quad)
    for(let i=0;i<4;i++){
      const j=(i+1)%4
      face(masonry,i===0?seam:color,quad[i],quad[j],inside[j],inside[i])
    }
  }
  // Clipped stone shoulders in profile. A shadow gap follows the return.
  function moulding(X,y,z,w,d,h,lower,upper,tone){
    const rim=(height,margin)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([a,b])=>
      [X+a*(w/2-margin),height,z+b*(d/2-margin)])
    const low=rim(y,lower),high=rim(y+h,upper)
    face(masonry,tone,...high)
    face(masonry,seam,...low.slice().reverse())
    for(let i=0;i<4;i++){
      const j=(i+1)%4
      face(masonry,tone,low[i],low[j],high[j],high[i])
    }
  }
  // Cast-bronze dedication panel and inset numerals on each river-facing wall.
  function plaque(X,s){
    const z=7.03*s,y=24.52
    box(masonry,seam,X,y,s*6.835,3.42,2.12,.20)
    box(masonry,stone,X,y,s*6.93,3.24,1.88,.22)
    box(steel,0x423c30,X,y,s*7.05,2.92,1.46,.12)
    for(const k of [-1,1]){
      box(masonry,cap,X,y+k*1.02,z,3.66,.23,.53)
      box(steel,gold,X,y+k*.66,s*7.118,2.89,.078,.055)
      box(steel,gold,X+k*1.398,y,s*7.118,.083,1.28,.055)
    }
    for(let j=0;j<4;j++){
      const x=X+(j-1.5)*s*.64
      const mark=(u,v,w,h)=>box(steel,0xd9ba80,x+s*u,y+v,s*7.146,w,h,.07)
      if(!j){mark(.04,0,.116,.85);mark(-.037,.355,.21,.113);mark(.04,-.398,.34,.10);continue}
      for(const k of [-1,0,1])mark(0,k*.406,.415,.104)
      for(const k of [-1,1]){
        mark(.176,k*.203,.107,.302)
        if(j!==3)mark(-.176,k*.203,.107,.302)
      }
    }
  }
  function flag(X) {
    const first=masonry.p.length
    line(steel,iron,[X,37.7,0],[X,44.4,0],.085,7)
    box(steel,gold,X,44.4,0,.29,.28,.29)
    function cloth(t,s,offset=0){
      return [X+.08+t*4.5,44.04-s*2.49-.32*t+.11*t*Math.cos(t*8+s),.28*Math.sin(t*9-s*.7)*t+.5*t+offset]
    }
    const band=(a,b,k,h,c)=>{
      for(let i=0;i<10;i++){
        const p=a+(b-a)*i/10,q=a+(b-a)*(i+1)/10
        face(masonry,c,cloth(p,k),cloth(q,k),cloth(q,h),cloth(p,h))
      }
    }
    for(let j=0;j<13;j++)band(j<7?.43:0,1,j/13,(j+1)/13,j%2===0?0xb22f37:0xfff6e3)
    band(0,.43,0,7/13,0x223c68)
    for(let i=0;i<5;i++)for(let j=0;j<4;j++){
      const t=(i+.49)*.084,s=(j+.56)*.13
      for(let offset of [-.017,.017])face(masonry,0xfffbdf,cloth(t-.014,s,offset),cloth(t,s+.023,offset),cloth(t+.014,s,offset),cloth(t,s-.023,offset))
    }
    folds.push({first,end:masonry.p.length,X})
  }
  function tower(X) {
    // Recessed mortar beds and staggered, shallow-relief ashlar.
    const bed = (y,z,w,h,d,t=stone)=>box(masonry,t,X,y,z,w,h,d)
    function courses(y0,y1,z,w,d,N) {
      bed((y0+y1)*.5,z,w-.115,y1-y0,d-.115,seam)
      const dy=(y1-y0)/N
      for(let i=0;i<N;i++){
        const Y=y0+dy*(i+.5)
        for(const s of [-1,1]) {
          const n=Math.ceil(d/1.64)
          for(let j=0;j<n;j++){
            ashlar(X+s*(w/2-.048),Y,z-d/2+d/n*(j+.5),.12,dy-.037,d/n-.034,0,s)
          }
          const count=Math.ceil(w/1.83)
          for(let j=0;j<count+(i%2);j++){
            const a=Math.max(0,j-(i%2)*.5), b=Math.min(count,j+1-(i%2)*.5)
            ashlar(X+w*((a+b)*.5/count-.5),Y,z+s*(d/2-.043),w*(b-a)/count-.039,dy-.037,.11,2,s)
          }
        }
      }
    }
    bed(.36,0,9.3,1.3,15.25,0x80695a)
    courses(.93,2.64,0,8.8,14.55,3)
    bed(2.71,0,8.97,.36,14.8,cap)
    moulding(X,2.89,0,8.94,14.77,.49,.02,.52,0xae9e87)
    courses(2.89,6.36,0,7.22,13.7,5)
    moulding(X,5.89,0,7.79,14.13,.38,.29,0,0x8e7f6d)
    bed(6.44,0,7.8,.44,14.15,stone)
    bed(6.85,0,7.5,.38,14,cap)
    const Z=3.1,W=2.42, spring=21.6, apex=31.7
    for(const s of [-1,0,1]){
      const z=s*5.99, d=s===0?1.36:1.6
      courses(6.96,spring,z,6.14,d,18)
      bed(7.43,z,6.88,.91,d+.33,stone)
      bed(8.11,z,6.7,.43,d+.19,cap)
      bed(spring-.28,z,6.52,.62,d+.29,cap)
      // Vertical pilaster on each long wall, visible in profile.
      if(s){
        plaque(X,s)
        for(const a of [-1,1]) {
          box(masonry,stone,X+a*2.15,21.4,s*6.869,.85,26.2,.28)
          box(masonry,cap,X+a*2.15,21.65,s*6.91,1.12,.48,.4)
          box(masonry,seam,X+a*2.15,29,s*7.013,.21,9,.04)
          // Two stepped ribs flank the lower recess, with splayed feet.
          const U=X+a*2.16
          box(masonry,stone,U,16.76,s*7.01,.66,7.83,.37)
          box(masonry,0xa39788,U,16.85,s*7.203,.35,7.5,.065)
          moulding(U,12.64,s*6.94,1.23,.82,.61,.025,.24,cap)
          moulding(U,20.39,s*6.94,1.26,.82,.45,.25,.015,cap)
        }
      }
    }
    // Continuous pointed openings cut through both faces of the tower.
    const arch=(u,r)=>[spring+(apex-spring+r)*u,(W+r)*(1-u*u)]
    for(const side of [-1,1]){
      const center=side*Z
      for(let row=0;row<14;row++){
        const y=spring+(apex-spring)*row/14, Y=spring+(apex-spring)*(row+1)/14
        const z=side*6.78
        face(masonry,tint(),[X-3.07,y,z],[X+3.07,y,z],[X+3.07,Y,z],[X-3.07,Y,z])
      }
      for(const s of [-1,1]) {
        const bound=s===side?6.78*side:0
        for(let i=0;i<14;i++){
          const lo=i/14,hi=(i+1)/14
          const [y,a]=arch(lo,0), [Y,A]=arch(hi,0)
          const z=center+s*a,zz=center+s*A
          face(masonry,stone,[X-3.07,y,z],[X+3.07,y,z],[X+3.07,Y,zz],[X-3.07,Y,zz])
          for(const sideX of [-1,1]){
            const x=X+sideX*3.07
            face(masonry,tint(),[x,y,z],[x,y,bound],[x,Y,bound],[x,Y,zz])
            const at=(t,r,relief=.09)=>{
              const [k,v]=arch(t,r)
              return [x+sideX*relief,k,center+s*v]
            }
            face(masonry,i%3?0xc5b399:stone,at(lo,0),at(hi-.002,0),at(hi-.002,.43),at(lo,.43))
            face(masonry,seam,at(lo,0,0),at(hi,0,0),at(hi,0),at(lo,0))
            face(masonry,cap,at(lo,.42),at(hi,.42),at(hi,.5,.16),at(lo,.5,.16))
            face(masonry,seam,at(lo,.5,.16),at(hi,.5,.16),at(hi,.56,0),at(lo,.56,0))
          }
        }
      }
      for(const a of [-1,1]){
        // Tapered keystone with a projecting table and a recessed base.
        const x=X+3.18*a
        moulding(x,31.36,center,.86,1.02,1.07,.24,.08,cap)
        box(masonry,stone,x,32.49,center,.82,.16,1.12)
      }
    }
    courses(31.7,34.66,0,6.24,13.65,4)
    bed(34.77,0,6.75,.45,14,stone)
    moulding(X,34.32,0,6.72,14.01,.32,.24,.01,cap)
    bed(35.09,0,7.1,.28,14.4,cap)
    courses(35.23,36.94,0,6.6,13.76,3)
    bed(37.16,0,7.15,.54,14.23,cap)
    bed(36.88,0,7.29,.11,14.4,seam)
    bed(37.39,0,7.29,.11,14.4,0xd4c5b1)
    bed(37.46,0,6.47,.06,12.82,0x766d65)
    for(let s of [-1,0,1]){
      bed(37.63,s*5.59,7.18,.74,2.81,stone)
      bed(37.93,s*5.59,7.35,.14,2.97,cap)
      moulding(X,38,s*5.59,7.33,2.95,.21,.02,.27,0xb6ac9b)
      for(let a of [-1,1])box(masonry,cap,X+a*3.33,36.04,s*5.59,.56,2.17,2)
    }
    for(let s of [-1,1]){
      for(let a of [-1,1]){
        const Z=s*3
        for(let j=-1;j<=1;j++){
          box(masonry,seam,X+a*3.321,36.11,Z+j*.78,.11,1.12,.6)
          box(masonry,stone,X+a*3.383,36.06,Z+j*.78,.08,.96,.48)
        }
        box(masonry,cap,X+a*3.51,35.49,Z,.21,.14,2.87)
        box(steel,iron,X+a*3.42,10.2,s*6,.26,1.05,.73)
        box(light,0xffd599,X+a*3.57,10.22,s*6,.15,.69,.41)
      }
      for(let j=-2;j<=2;j++)box(masonry,seam,X+j*1.14,36.12,s*6.91,.71,1.12,.09)
      box(light,0xffedbc,X,34.57,s*6.94,3.4,.11,.13)
    }
    flag(X)
  }
  tower(-52);tower(52)
  function strip(x,X,z,Z,h,t,b=steel) {
    face(b,t,[x,deck(x)+h,z],[x,deck(x)+h,Z],[X,deck(X)+h,Z],[X,deck(X)+h,z])
  }
  for(let x=-100;x<100;x+=2){
    const X=x+2
    strip(x,X,-5.5,5.5,0,0x595755,pavement)
    strip(x,X,-5.5,5.5,-1.25,iron)
    strip(x,X,-.63,.63,.43,0x967d63,pavement)
    for(let j=0;j<4;j++)strip(x+j*.5,x+j*.5+.032,-.62,.62,.45,0x534637,pavement)
    for(let s of [-1,1]){
      const z=5.47*s, y=deck(x),Y=deck(X)
      for(let track of [1.31,2.36,3.39,4.44]){
        strip(x,X,s*(track-.18),s*(track+.18),.012,0x494849,pavement)
      }
      if(x%20===0&&x!==-100)strip(x,x+.09,s*.7,s*5.18,.025,iron)
      face(steel,slate,[x,y,z],[X,Y,z],[X,Y-1.25,z],[x,y-1.25,z])
      line(steel,trim,[x,y,z+s*.07],[X,Y,z+s*.07],.074)
      if(x%4===0)box(steel,russet,x,y-.61,z+s*.064,.17,1.34,.12)
      line(steel,iron,[x,y-1.26,z],[X,Y-1.26,z],.134)
      line(steel,wire,[x,y-1.21,z+.05*s],[X,Y,z+.05*s],.105)
      line(steel,wire,[x,y+.01,z+.05*s],[X,Y-1.21,z+.05*s],.105)
      face(steel,iron,[x,y,.63*s],[X,Y,.63*s],[X,Y+.43,.63*s],[x,y+.43,.63*s])
      strip(x,x+1.05,s*2.86,s*2.935,.03,0xd5cfc0)
      strip(x,X,s*.76,s*.85,.029,0xd0a560)
      strip(x,X,s*4.96,s*5.04,.029,0xdbd7c8)
      for(let v of [z,.62*s]){
        const h=Math.abs(v)<1?1.2:.82
        line(steel,iron,[x,y,v],[x,y+h,v],.068)
        line(steel,iron,[x,y+h,v],[X,Y+h,v],.073)
        line(steel,trim,[x,y+h-.28,v],[X,Y+h-.28,v],.043)
      }
    }
  }

  // Approach portals on the entry spans. Gantry columns land on the raised curb,
  // outside the running lanes; the centre timber walk stays open for pedestrians.
  for(const end of [-1,1]){
    const x=75.18*end,y=deck(x)
    for(const s of [-1,1]){
      const z=5.21*s
      box(steel,iron,x,y+1.51,z,.167,3.02,.18)
      box(steel,slate,x,y+.43,z,.341,.86,.241)
      line(steel,russet,[x,y+2.19,z],[x,y+2.99,z-s*.98],.093)
    }
    for(const h of [2.98,3.43])box(steel,iron,x,y+h,0,.141,.121,10.61)
    for(let j=-6;j<6;j++)line(steel,wire,[x,y+(j%2?2.98:3.43),j*.861],[x,y+(j%2?3.43:2.98),(j+1)*.861],.051)
    const z=-2.81*end,front=x+.222*end
    box(steel,0x26584a,x+.128*end,y+3.31,z,.16,1.01,3.52)
    for(const d of [-1,1]){
      const Z=z+d*.86
      box(steel,0xc6cebc,front,y+3.31+.442*d,z,.039,.044,3.39)
      box(steel,0xc6cebc,front,y+3.31,z+d*1.65,.039,.914,.046)
      box(steel,0xd4d4b8,front,y+3.23,Z,.042,.433,.107)
      for(const k of [-1,1])line(steel,0xd4d4b8,[front,y+3.056,Z],[front,y+3.245,Z+.187*k],.072)
      box(steel,0xc4c9b2,front,y+3.56,Z,.044,.076,.61)
      box(steel,iron,x+.246*end,y+3.9,Z,.35,.113,.55)
      box(light,0xffe4b3,x+.332*end,y+3.837,Z,.116,.05,.42)
    }
  }
  // Timber fenders and bolted rub plates interrupt the pier at the waterline.
  for(const X of [-52,52])for(const s of [-1,1]){
    for(let j=-2;j<=2;j++){
      const x=X+j*1.77
      box(steel,0x503f33,x,.791,s*7.66,.363,1.58,.407)
      box(steel,iron,x,1.57,s*7.66,.43,.18,.475)
      for(let y of [.43,1.1])box(steel,trim,x,y,s*8.062,.115,.111,.059)
    }
    for(let y of [.43,1.1])box(steel,0x6a5845,X,y,s*7.906,7.97,.294,.28)
  }
  // Tie the deck halves together with diaphragms and projecting end plates.
  for(let x=-90;x<=90;x+=6){
    if(Math.abs(Math.abs(x)-52)<4)continue
    const y=deck(x)
    box(steel,slate,x,y-1.19,0,.26,.55,11.48)
    for(let s of [-1,1]){
      line(steel,russet,[x,y-1.31,4.46*s],[x,y-.05,5.68*s],.094)
      box(steel,russet,x,y-.68,5.63*s,.35,1.37,.13)
      for(let h of [-1.13,-.22])box(steel,trim,x,y+h,5.71*s,.17,.115,.064)
    }
  }
  // Visible side of the pier: buttresses, stepped stone and parapet rail.
  for(const X of [-52,52])for(const s of [-1,1]){
    for(const u of [-1,1]){
      const x=X+2.16*u
      for(const [y,w,h,d,t] of [[10.71,1.43,3.61,.52,seam],[12.48,1.61,.25,.62,cap],
          [12.72,1.39,.34,.45,stone],[20.93,1.37,.31,.5,stone],[21.16,1.48,.14,.57,cap],
          [32.92,1.34,.43,.47,stone],[33.22,1.46,.19,.55,cap]]){
        box(masonry,t,x,y,s*6.883,w,h,d)
      }
      box(steel,iron,x,12.97,7.08*s,.51,.26,.3)
      box(light,0xffdfaa,x,13.13,7.08*s,.43,.095,.24)
    }
    for(let k=-3;k<=3;k++){
      const x=X+k*.95
      line(steel,iron,[x,37.92,6.49*s],[x,38.77,6.49*s],.058)
    }
    for(let y of [38.33,38.77])line(steel,wire,[X-2.85,y,s*6.49],[X+2.85,y,s*6.49],.057)
    // Saddle brackets and clamps where the four main suspension cables meet stone.
    for(let k of [5.32,.67])for(let side of [-1,1]){
      const x=X+side*3.43
      const z=k*s
      box(steel,iron,x,33.74,z,.86,1.60,.98)
      box(steel,trim,x,34.59,z,.93,.18,1.05)
      box(steel,russet,x,33.05,z,1,.21,1.12)
      for(const lateral of [-1,1]){
        const Z=z+lateral*.39
        line(steel,russet,[x,33.04,Z],[X+side*4.16,33.83,Z],.146,5)
        box(steel,wire,x+side*.49,33.82,Z,.21,.85,.16)
        line(steel,gold,[x+side*.398,34.22,Z],[x+side*.67,34.22,Z],.12,6)
      }
    }
    for(let k=-1;k<=1;k++){
      const x=X+k*.74
      box(masonry,seam,x,29.58,s*6.825,.48,3.54,.11)
      box(masonry,stone,x,29.57,s*6.896,.32,3.25,.069)
      box(masonry,cap,x,31.41,s*6.947,.57,.19,.32)
    }
  }
  // End shoes, anchor blocks and compression joints.
  for(const end of [-1,1]){
    const x=end*98.3
    box(masonry,seam,x,1.31,0,3.4,3.21,11.65)
    box(masonry,stone,x,2.64,0,3.39,.42,11.95)
    for(const side of [-1,1]){
      const z=side*5.36
      box(masonry,stone,x,4.1,z,3.38,2.7,1.18)
      box(masonry,cap,x,5.47,z,3.38,.25,1.28)
      box(steel,iron,x,5.63,z,1.13,.23,.79)
      box(steel,wire,x,5.83,z,.57,.35,.62)
      box(light,0xffda91,x,6.09,z,.34,.18,.32)
      for(let j=0;j<3;j++){
        const edge=end*(99-j*.18)
        strip(edge,edge+.09,side*.65,side*4.8,.037,iron)
      }
    }
  }
  // Suspended catenary approximated by parabolas and Brooklyn's diagonal stays.
  function cable(x){
    const t=Math.min(100,Math.abs(x))
    return t<52 ? 12.35+24.38*(t/52)**2 : 5.66+31.07*((100-t)/48)**1.38
  }
  // Shared rings give each cable a continuous, softly reflecting cross section.
  // There is no second highlight wire; it used to flicker against the main rope.
  function rope(z){
    const tint=new THREE.Color(0x826d5e),n=8
    for(let x=-100;x<=100;x+=2){
      const slope=(cable(x+.08)-cable(x-.08))/.16
      const ring=steel.p.length/3
      for(let j=0;j<n;j++){
        const a=2*Math.PI*j/n,r=.174*Math.cos(a)/Math.sqrt(1+slope*slope)
        steel.p.push(x-r*slope,cable(x)+r,z+.174*Math.sin(a))
        steel.colors.push(tint.r,tint.g,tint.b)
        if(x>-100){
          const i=ring+j,k=ring+(j+1)%n
          steel.idx.push(i-n,k-n,k,i-n,k,i)
        }
      }
    }
  }
  for(let s of [-1,1]){
    for(let z of [5.32*s,.67*s]){
      rope(z)
      for(let x=-92;x<=92;x+=4){
        if(Math.abs(Math.abs(x)-52)<4)continue
        const h=cable(x),y=deck(x),out=Math.abs(z)>4
        const slope=(cable(x+.1)-cable(x-.1))/.2
        const reach=.179/Math.sqrt(1+slope*slope)
        line(steel,0x48423d,[x,y+.36,z],[x,h,z],.072,4)
        line(steel,trim,[x-reach,h-reach*slope,z],[x+reach,h+reach*slope,z],.237,6)
        if(out){
          box(steel,iron,x,h+.23,z,.228,.17,.213)
          box(light,0xffd397,x,h+.415,z,.285,.27,.285)
          // Fork and tensioner at the lower pin, above the deck curb.
          box(steel,slate,x,y+.24,z,.32,.51,.29)
          line(steel,russet,[x,y+.49,z],[x,y+.96,z],.128,5)
        }
      }
      for(let a of [-1,1])for(let d of [-1,1]){
        const X=a*52+d*3.81
        for(let k=0;k<8;k++){
          const x=a*52+d*(8+k*4.76),y=deck(x)+.65
          const A=[X,33.16+k*.15,z],B=[x,y,z]
          line(steel,wire,A,B,.084,4)
          if(Math.abs(z)>4){
            const length=Math.hypot(A[0]-x,A[1]-y)
            line(steel,trim,B,[x+.66*(A[0]-x)/length,y+.66*(A[1]-y)/length,z],.124,5)
            box(steel,slate,x,y-.308,z,.255,.68,.278)
          }
        }
      }
    }
    for(let x=-96;x<100;x+=12){
      if(Math.abs(Math.abs(x)-52)<5||Math.abs(x)>91)continue
      const z=s*5.18,y=deck(x)
      line(steel,iron,[x,y,z],[x,y+3.3,z],.087)
      line(steel,iron,[x,y+3.2,z],[x,y+3.55,z-s*.88],.07)
      line(steel,iron,[x,y+2.65,z],[x,y+3.43,z-s*.63],.047)
      box(steel,iron,x,y+.43,z,.2,.86,.21)
      box(steel,iron,x,y+3.52,z-s*.97,.31,.15,.59)
      box(light,0xfff7d3,x,y+3.35,z-s*.97,.28,.2,.44)
    }
  }
  // Both lanes disappear inside a covered anchorage, hiding their loop seam.
  for(const end of [-1,1]){
    const x=end*96.4
    box(masonry,stone,x,7.41,0,8.06,.59,12.15)
    box(masonry,cap,x,7.76,0,8.25,.17,12.35)
    box(pavement,iron,x,7.89,0,7.44,.11,11.39)
    box(pavement,0x0c1014,end*100.21,5.55,0,.23,3.45,10.94)
    for(const s of [-1,1]){
      const z=s*5.45
      box(masonry,stone,x,5.45,z,7.95,3.7,.93)
      box(steel,iron,x,7.0,s*2.77,7.89,.18,4.43)
      for(let j=0;j<4;j++){
        const v=end*(93.07+j*2.21)
        box(masonry,cap,v,5.37,z+s*.51,.41,3.42,.219)
        box(masonry,seam,v+end*.26,5.68,z+s*.49,.09,2.82,.16)
      }
      box(masonry,seam,x,6.91,z+s*.53,7.95,.13,.17)
      box(steel,iron,end*92.22,6.97,s*2.88,.19,.61,4.58)
      for(const j of [-1,1])box(light,0xffdfa1,end*92.09,6.91,s*2.88+j*1.59,.105,.25,.34)
      // The four cables vanish into paired triangular anchor shoes on the roof.
      for(const offset of [5.32,.67]){
        const Z=s*offset
        box(steel,iron,94.13*end,8.017,Z,3.13,.23,1.07)
        for(const side of [-1,1]){
          const u=Z+side*.384
          face(steel,russet,[end*92.64,8.13,u],[end*92.64,8.92,u],[end*95.31,8.13,u])
          line(steel,wire,[end*92.64,8.92,u],[end*95.31,8.13,u],.116,4)
        }
        box(steel,slate,end*92.84,8.46,Z,.52,.71,.73)
        line(steel,trim,[end*92.93,8.54,Z-.56],[end*92.93,8.54,Z+.56],.154,7)
      }
    }
    box(masonry,stone,x,5.52,0,7.95,3.72,1.18)
  }
  for(const batch of [masonry,pavement,steel,light]){
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position',new THREE.Float32BufferAttribute(batch.p,3))
    geometry.setAttribute('color',new THREE.Float32BufferAttribute(batch.colors,3))
    if(batch.uv.length)geometry.setAttribute('uv',new THREE.Float32BufferAttribute(batch.uv,2))
    geometry.setIndex(batch.idx)
    geometry.computeVertexNormals()
    geometry.computeBoundingSphere()
    const mesh=new THREE.Mesh(geometry,batch.m)
    mesh.castShadow=batch!==light
    mesh.receiveShadow=batch!==light
    mesh.name='Brooklyn / '+batch.m.name
    group.add(mesh)
    if(batch===masonry){
      const p=geometry.getAttribute('position')
      // Only stream the small ranges occupied by fabric, never the ashlar.
      group.userData.breeze=(seconds)=>{
        p.clearUpdateRanges()
        for(const {first,end,X} of folds){
          for(let i=first;i<end;i+=3){
            const u=(batch.p[i]-X-.08)/4.5
            const angle=u*7.75-seconds*2.94-.56*Math.sin(seconds*.51+X*.011)+X*.03+batch.p[i+1]*.47
            p.array[i+1]=batch.p[i+1]+u*.074*Math.sin(angle)
            p.array[i+2]=batch.p[i+2]+u*((.195+.078*Math.sin(seconds*.49+X*.011))*Math.sin(angle)+.09*Math.sin(seconds*1.12+X))
          }
          p.addUpdateRange(first,end-first)
        }
        p.needsUpdate=true
      }
    }
  }
  return group
}


