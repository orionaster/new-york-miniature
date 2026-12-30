// Main tier proportions were informed by a separate OpenFreeMap / OSM
// extract. Ornament, recesses, curtain walls and lighting are interpretations.
// All dimensions are metres. Draw primitives are batched by the host.
export function landmarks({geo, box, faces}) {
  const result = [], grid = 0, tau = Math.PI * 2, signs = [-1, 1]
  let id, ox, oz, yaw, c, s
  function start(name, lon, lat, h, r, angle = grid) {
    id = name
    result.push({id, lon, lat, h, r})
    ;[ox, oz] = geo(lon, lat)
    yaw = angle
    c = Math.cos(angle)
    s = Math.sin(angle)
  }
  function block(y, top, w, d, material, x = 0, z = 0, spin = 0) {
    box(ox + x*c + z*s, oz - x*s + z*c, y, w, d, top-y, yaw + spin, material, id)
  }
  function panel(mat, ...points) {
    faces(points.map(([x,y,z]) => [ox + x*c + z*s, y, oz - x*s + z*c]), mat, id)
  }
  const blend=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
  function radial(i, n, radius, y, x = 0, z = 0) {
    const a = tau * i/n
    return [x + Math.cos(a)*radius, y, z + Math.sin(a)*radius]
  }
  function shaft(y, top, r1, r2, mat, n = 12, x = 0, z = 0) {
    const lid = []
    for(let i=0;i<n;i++){
      const a=radial(i,n,r1,y,x,z), b=radial(i+1,n,r1,y,x,z)
      const p=radial(i,n,r2,top,x,z), q=radial(i+1,n,r2,top,x,z)
      panel(mat, b, a, p, q)
      lid.push(p)
    }
    panel(mat, ...lid.reverse())
  }
  // Sloped posts with a square horizontal profile.
  function stay([x,y,z],[X,Y,Z],w,mat) {
    for(let i=0;i<4;i++)
      panel(mat,radial(i+1,4,w,y,x,z),radial(i,4,w,y,x,z),
        radial(i,4,w,Y,X,Z),radial(i+1,4,w,Y,X,Z))
  }
  // Thin trim on the drum of a tower. No hidden internal caps.
  function belt(y,top,r,mat,n=12) {
    for(let i=0;i<n;i++)panel(mat,radial(i+1,n,r,y),radial(i,n,r,y),
      radial(i,n,r,top),radial(i+1,n,r,top))
  }
  function line(y,top,w,d,m,X=0,Z=0) {
    const xy=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]]
    for(let j=0;j<4;j++) {
      const [a,b]=xy[j],[u,v]=xy[(j+1)%4]
      panel(m,[X+u,y,Z+v],[X+a,y,Z+b],[X+a,top,Z+b],[X+u,top,Z+v])
    }
  }
  // Local elevations: positive u runs to the right when facing the wall.
  // Pier backs and caps inside the wall/cornice are intentionally omitted.
  function elevation(side) {
    const u=[1,0,-1,0][side],v=[0,1,0,-1][side]
    return (x,y,z)=>[u*x-v*z,y,v*x+u*z]
  }
  function pier(p,x,y,top,depth,w,projection,material,edge=material,splay=0){
    const a=x-w/2,b=x+w/2,r=depth+projection
    panel(material,p(a+splay,y,r),p(b-splay,y,r),p(b-splay,top,r),p(a+splay,top,r))
    panel(edge,p(a,y,depth),p(a+splay,y,r),p(a+splay,top,r),p(a,top,depth))
    panel(edge,p(b-splay,y,r),p(b,y,depth),p(b,top,depth),p(b-splay,top,r))
  }
  // Connect two rectangular profiles with a real sloped return.
  function flashing(y,w,d,top,W,D,mat){
    for(let k=0;k<4;k++){
      const p=elevation(k)
      const a=(k%2?d:w)/2,b=(k%2?w:d)/2
      const A=(k%2?D:W)/2,B=(k%2?W:D)/2
      panel(mat,p(-a,y,b),p(a,y,b),p(A,top,B),p(-A,top,B))
    }
  }
  function terraceUnit(x,z,h,w,d) {
    // A low vent stack with a dark louvred neck and metallic coping.
    block(h,h+1.55,w,d,15,x,z)
    line(h+.74,h+1.43,w+.15,d+.15,16,x,z)
    block(h+1.49,h+1.81,w+.36,d+.36,7,x,z)
  }
  function fluted(y, top, w, d, countX, countZ, rib, material=5) {
    for(let side=0;side<4;side++){
      const p=elevation(side),n=side%2?countZ:countX
      const width=side%2?d:w,depth=(side%2?w:d)/2
      for(let i=0;i<=n;i++)
        pier(p,(width-rib)*(i/n-.5),y,top,depth,rib,.36,material)
    }
  }
  // One sloping sill per floor. The dark return is already baked into the
  // facade; superimposing two very thin strips caused noise at a distance.
  function courses(y,top,w,d,X=0,Z=0){
    const repeat=18*4.1, m=repeat/1536
    for(let k=Math.floor(y/repeat);k<=Math.floor(top/repeat);k++){
      for(let j=0;j<18;j++){
        const h=(k+1)*repeat-(j*85+15+53)*m
        if(h<y+.4||h>top-1.15)continue
        for(let i=0;i<4;i++){
          const p=elevation(i),a=(i%2?d:w)*.5,z=(i%2?w:d)*.5
          const v=(x,y,r)=>{const q=p(x,y,r);q[0]+=X;q[2]+=Z;return q}
          panel(14,v(-a-.24,h-.18,z+.24),v(a+.24,h-.18,z+.24),
            v(a,h+.08,z),v(-a,h+.08,z))
        }
      }
    }
  }
  // Folded bronze spandrels are lit by the same world light as the glass.
  // Each side gets a dark return and two planes meeting at the centre ridge.
  function spandrel(p,u,w,h,y,z,edge=14,metal=17){
    const a=u-w/2,b=u+w/2
    const l=p(a,y,z),r=p(b,y,z),L=p(a,y+h,z),R=p(b,y+h,z)
    panel(6,l,r,R,L)
    const crest=p(u,y+h*.86,z+.26),tip=p(u,y+.11,z+.44)
    panel(edge,p(a+.09,y+h*.84,z+.058),tip,crest)
    panel(metal,p(b-.09,y+h*.84,z+.058),crest,tip)
  }
  // Office-storey sash groups along the flanks of the limestone tower.
  // Alternate deep paired window bays and broad corner buttresses.
  function jamb(p,x,y,t,z,w,d,m=5){
    pier(p,x,y,t,z,w,d,m,14,.124)
    panel(14,p(x-w/2+.124,t,z+d),p(x+w/2-.124,t,z+d),p(x+w/2,t,z),p(x-w/2,t,z))
  }
  function portal(p,x,z,w,h,silver){
    const m=silver?7:17
    const a=x-w/2,b=x+w/2
    // The surround protrudes well past the glass, leaving a deep reveal.
    panel(6,p(a,0,z+.11),p(b,0,z+.11),p(b,h,z+.11),p(a,h,z+.11))
    const n=4
    for(let i=0;i<n;i++){
      const u=a+w*i/n,v=u+w/n
      panel(3,p(u+.24,.22,z+.22),p(v-.24,.22,z+.22),p(v-.24,h*.62,z+.22),p(u+.24,h*.62,z+.22))
      panel(8,p(u+.28,h*.642,z+.24),p(v-.28,h*.642,z+.24),p(v-.28,h*.705,z+.24),p(u+.28,h*.705,z+.24))
      for(let j=0;j<3;j++)pier(p,u+w*(j+.5)/n/3,h*.73,h-.32,z+.11,.18,.28,m,6)
    }
    for(const k of signs)jamb(p,x+k*(w*.5+.5),0,h+.36,z,1.65,1.47,14)
    const depth=z+3.26
    for(const x of [a-1.3,b+1.3]){
      panel(16,p(x,h,z),p(x,h-.27,depth),p(x,h+.33,depth),p(x,h+.59,z))
    }
    panel(6,p(a-1.3,h,z),p(b+1.3,h,z),p(b+1.3,h-.27,depth),p(a-1.3,h-.27,depth))
    panel(m,p(a-1.3,h-.27,depth),p(b+1.3,h-.27,depth),p(b+1.3,h+.33,depth),p(a-1.3,h+.33,depth))
    panel(14,p(a-1.3,h+.33,depth),p(b+1.3,h+.33,depth),p(b+1.3,h+.59,z),p(a-1.3,h+.59,z))
  }
  // Empire State Building. Deep central piers, recessed side wings,
  // limestone setbacks, observation terraces and the octagonal mooring mast.
  start('empire',-73.985673,40.748421,443,28)
  block(0,18,128,59,0,0,-2)
  block(16.8,18.5,129,60,5,0,-2)
  for(const f of signs) {
    block(0,17,31,1.3,1,0,f*29.4-2)
    for(let i=-3;i<=3;i++) block(0,17,1.1,1.7,5,i*5,f*29.5-2)
    block(0,18,1.1,18,1,f*64,-2)
    for(let j=-3;j<=3;j++) block(0,16,1.1,1.2,5,f*64,j*4-2)
    // Bronze entrance screens, central stepped hood and corner pilasters.
    for(let i=-2;i<=2;i++) {
      const x=5*i,z=f*30.55-2
      block(.1,6.8,4.6,.53,6,x,z)
      block(.63,5.92,3.9,.23,3,x,z+f*.31)
      block(.28,6.72,.24,.35,17,x,z+f*.46)
      block(6.11,6.53,4.06,.19,8,x,z+f*.43)
    }
    for(let i=0;i<3;i++)block(6.78+i*.32,7.11+i*.32,29-i*1.6,4.2-i*.53,i===1?17:6,0,31.4*f-2)
    for(let side of signs){
      block(0,16.7,2.43,1.76,5,15*side,f*30.28-2)
      block(8,16.1,.46,.22,17,15*side,f*31.21-2)
    }
  }
  for(const [y,top,w,d] of [
    [18,75,94,49],[75,90,71,48],[90,115,67,41],[115,255,55.5,40],
    [255,290,51.5,37],[290,309,45.5,28.5],[309,320,42,26],[320,329,36,20]
  ]) {
    block(y,top,w,d,0)
    const nx=Math.round(w/2.9),nz=Math.round(d/2.9)
    // A projecting reveal at every bay, with a thicker pier every third bay.
    for(let side=0;side<4;side++){
      const p=elevation(side),n=side%2?nz:nx
      const width=side%2?d:w,depth=(side%2?w:d)/2
      for(let i=1;i<n;i++){
        const x=width*(i/n-.5)
        if(side%2?Math.abs(x)<5.8:y>=90&&y<255&&Math.abs(x)<11.8)continue
        const main=Math.min(i,n-i)%3===0
        pier(p,x,y,top-.45,depth,main?1.12:.47,main?.71:.33,5,main?14:5,main?.192:.045)
      }
    }
    courses(y,top,w,d)
    if(top<255)block(top-1,top+.36,w+1.25,d+1.25,5)
    else{
      flashing(top-1.83,w,d,top-1.09,w+1.44,d+1.44,6)
      line(top-1.09,top-.52,w+1.44,d+1.44,8)
      flashing(top-.52,w+1.44,d+1.44,top+.05,w+2.02,d+2.02,5)
      flashing(top+.05,w+2.02,d+2.02,top+.49,w-.32,d-.32,7)
    }
    block(top-.05,top+.5,w-.3,d-.3,6)
    for(const f of signs){
      block(y,top,.9,12,y>=90?1:0,f*w*.5,0)
      for(const x of [-3,0,3])pier(elevation(f>0?3:1),x,y,top-.5,w*.5+.45,.82,.48,5,14)
      for(const side of signs) {
        block(y,top+.8,2.4,2.4,5,f*(w*.5-1.1),side*(d*.5-1.1))
        block(y,top+.4,1.65,1.65,5,side*(w*.5-1.2),f*6)
      }
    }
  }
  for(const f of signs){
    block(18,75,31,1.5,0,0,24.7*f)
    block(90,253,24.2,2,1,0,20.4*f)
    for(let i=-3;i<=3;i++){
      const p=elevation(f>0?0:2),x=i*3.025
      pier(p,x,90,255,21.38,1.04,.62,5,14,.14)
      pier(p,x,90,253,22,.48,.33,14,5,.055)
      block(253,254.29,.66,.78,7,x,f*22.03)
      block(254.29,255.38,.5,.55,9,x,f*22.03)
    }
    for(const x of [-12.2,12.2]){
      block(90,255,1.85,2.8,5,x,f*20.6)
      block(255,290,1.5,1.2,5,x,f*18.6)
    }
    for(const x of signs) {
      block(17.5,73,17,2,0,36*x,24.5*f)
      for(let k=0;k<3;k++) block(18,75,1.5,1.2,5,(30+k*6)*x,25.6*f)
      block(319,323,.45,.45,7,20.5*x,13*f)
    }
    block(320.5,321,42,.22,7,0,13*f)
    block(320.5,321,.22,26,7,20.5*f,0)
  }
  // Bronze doors on the avenue elevations and limestone keystones above
  // the lower wings. Their centres follow the bay grid on the facade.
  for(let k=0;k<4;k++){
    const wall=elevation(k),p=(x,y,r)=>{const a=wall(x,y,r);a[2]-=2;return a}
    if(k%2){
      portal(p,0,64.57,13.92,8.65,false)
      for(let i=-2;i<=2;i++)spandrel(p,i*3.1,2.93,4.15,9.72,64.72)
    }else{
      for(const f of signs){
        for(let i=0;i<5;i++){
          const u=f*(20.25+i*9.61)
          jamb(p,u,0,16.8,29.44,1.55,.94)
          spandrel(p,u,1.46,3.5,12.66,30.52)
          if(i<4){
            panel(6,p(u+f,0,29.69),p(u+f*8.6,0,29.69),p(u+f*8.6,6.19,29.69),p(u+f,6.19,29.69))
            for(const j of [1,2,3]){
              const x=u+f*(2.39*j)
              panel(3,p(x-1.03,.56,29.84),p(x+1.03,.56,29.84),p(x+1.03,5.37,29.84),p(x-1.03,5.37,29.84))
            }
          }
        }
      }
    }
  }
  for(const f of signs){
    const p=elevation(f>0?0:2)
    // Recessed galleries at the centre of each lower wing.
    for(const k of signs){
      for(let i=0;i<3;i++){
        const x=k*(30+6*i)
        jamb(p,x,18.62,70.28,26.16,1.29,.66)
        spandrel(p,x,1.29,4.5,65.65,26.91)
      }
      for(let i=0;i<2;i++){
        const x=k*(33+6*i)
        pier(p,x,18.62,69.28,25.45,.45,.36,14)
        spandrel(p,x,3.89,3.67,70.4,25.58)
      }
      // At the 115 m setback the piers start wide and narrow above
      // the mechanical transition. A pair of brass channels flank each.
      for(const bay of [5.5,8.5]){
        const u=55.5/19*bay*k,z=20.65
        jamb(p,u,115.52,237.75,z-.7,1.21,1.63)
        jamb(p,u,237.75,247.3,z-.62,1.07,1.22)
        for(const side of signs){
          pier(p,u+side*.312,118.2,232.65,z+.91,.175,.133,14,6)
        }
        spandrel(p,u,1.03,4.32,232.84,z+.99)
        panel(5,p(u-.45,247.3,z+.61),p(u+.45,247.3,z+.61),p(u,250.68,z-.05))
      }
    }
    // Projected cast-metal banding on the eight central mullion bays.
    for(let j=0;j<4;j++){
      const y=4.1*[30,41,51,60][j]
      for(let i=-4;i<=3;i++){
        const u=(i+.5)*3.025
        spandrel(p,u,2.045,1.39,y-.87,21.56,6,14)
      }
    }
    const a=elevation(f>0?3:1)
    for(const k of signs){
      for(const [y,top,w,d] of [[18.62,72.45,94,49],[75.65,87.96,71,48],[90.62,112.42,67,41],[115.51,248.24,55.5,40]]){
        const u=d*(.5-2/Math.round(d/2.9))*k
        jamb(a,u,y,top,w/2-.02,1.62,1.3)
        spandrel(a,u,1.33,3.96,top-4.19,w/2+1.36)
      }
    }
  }
  // Clustered, stepped limestone piers continue through the shoulders;
  // the recessed bronze window bays narrow below the observation deck.
  for(const f of signs) {
    const p=elevation(f>0?0:2)
    for(const [y,top,w,z] of [[255.5,289,18.2,18.5],[290.5,308,12.2,14.25],[309.5,319,12.2,13]]){
      block(y,top,w,.94,1,0,f*(z+.35))
      const n=Math.round(w/3)
      for(let i=0;i<=n;i++){
        const x=(i/n-.5)*w,edge=i===0||i===n
        const front=z+(edge?1.71:1.42)
        pier(p,x,y,top,z+.77,edge?1.66:1.04,edge?.94:.65,5,14,edge?.22:.13)
        const h=top-(edge?4.6:2.4)
        const a=p(x-.36,h,front),b=p(x+.36,h,front),tip=p(x,top-.22,front)
        const boss=p(x,h+.7,front+.46)
        panel(17,a,boss,tip)
        panel(7,tip,boss,b)
        panel(6,b,boss,a)
      }
      block(top-.3,top+.2,w+1.56,2,5,0,(z+.9)*f)
      for(const sign of signs){
        const center=sign*(w*.5+1.77)
        block(y,top-2.2,1.52,1.48,5,center,f*(z+.38))
        block(y,top-4.17,.47,.44,14,center,f*(z+1.2))
        block(top-2.2,top-1.48,1.32,1.15,7,center,f*(z+.38))
      }
    }
    // The lower mechanical setbacks have service plant and a raised curb.
    for(const side of signs){
      terraceUnit(side*41,f*15,75.45,6.2,4.4)
      terraceUnit(side*54,f*20,18.42,7,4.7)
      terraceUnit(side*30.7,f*12,115.43,3.28,4.4)
    }
    block(75.4,76.31,.46,42,14,46.8*f,0)
    block(115.4,116.22,.43,34.5,14,33.1*f,0)
  }
  // Visible observation terrace. Horizontal strips and posts share tower batches.
  for(let k=0;k<4;k++){
    const p=elevation(k),n=k%2?4:6,d=k%2?20.8:13.15
    for(let i=-n;i<=n;i++)pier(p,3*i,320.41,323.25,d-.17,.3,.36,7)
  }
  line(320.56,321.74,41.83,26.58,16)
  flashing(321.74,41.83,26.58,321.93,41.36,26.11,7)
  line(322.98,323.32,41.98,26.75,7)
  for(const [y,w,d] of [[309,45.5,28.5],[320,42,26],[329,36,20]]) {
    // Set the brass-backed sconces on the pilaster axes. Their cheeks
    // return to the wall so the warm strips also read from oblique angles.
    for(const f of signs){
      const n=Math.round(w/2.9),p=elevation(f>0?0:2)
      for(const side of signs)for(const i of [2,4]){
        const x=side*w*(.5-i/n),z=d*.5,t=y-(y===309?10:6.5)
        pier(p,x,t,y-1.7,z,1.12,.82,17,14,.136)
        pier(p,x,t+.33,y-2.1,z+.82,.61,.23,8,7,.065)
        panel(7,p(x-.43,t,z+.82),p(x+.43,t,z+.82),p(x,t-1.46,z+.28))
      }
      for(const k of signs){
        const z=k*(d/2-.76),x=f*(w/2-.82)
        block(y+.71,y+1.54,1.37,1.47,7,x,z)
        block(y+1.54,y+2.24,.89,.89,9,x,z)
      }
    }
  }
  // Mooring mast and lantern are in Crowns.glb.

  // One World Trade Center. The four original corners converge at
  // the midpoints of a rotated rooftop square (eight triangular facets).
  start('wtc',-74.013189,40.713000,541,43,0)
  block(0,8,62,62,1)
  block(8,55,64.4,64.4,2)
  fluted(8,54.9,64.4,64.4,32,32,.39,7)
  block(54.6,55.1,65.5,65.5,7)
  line(7.31,8.2,64.85,64.85,16)
  for(let k=0;k<4;k++){
    const p=elevation(k)
    for(let i=-3;i<=3;i++)pier(p,i*3.51,0,7.3,31,.54,.83,7)
    // Corrugated screen of folded glass fins. The base faces catch
    // strips of the sky between each pair, alternating by panel height.
    for(let j=-15;j<=15;j++){
      const x=j*2.0125
      for(let row=0;row<4;row++){
        const h=8.2+11.56*row,t=h+11.43
        const dx=((j+row)&1)?.31:-.31
        panel(16,p(x-.47,h,32.58),p(x+dx,h+.69,32.99),p(x+dx,t-.69,32.99),p(x-.47,t,32.58))
        panel(row%2?7:16,p(x+dx,h+.69,32.99),p(x+.47,h,32.58),p(x+.47,t,32.58),p(x+dx,t-.69,32.99))
      }
    }
    for(let j=1;j<4;j++){
      const h=8.2+11.56*j
      panel(6,p(-32.23,h-.24,33.06),p(32.23,h-.24,33.06),p(32.23,h+.24,33.06),p(-32.23,h+.24,33.06))
      panel(7,p(-32.23,h+.24,33.06),p(32.23,h+.24,33.06),p(32.23,h+.4,32.17),p(-32.23,h+.4,32.17))
    }
    for(let j=-3;j<3;j++){
      const a=(j+.5)*3.51
      panel(3,p(a-1.47,.55,31.16),p(a+1.47,.55,31.16),p(a+1.47,5.66,31.16),p(a-1.47,5.66,31.16))
      pier(p,a,.39,6.33,31.23,.16,.31,7)
      panel(9,p(a-1.4,5.82,31.31),p(a+1.4,5.82,31.31),p(a+1.4,6.13,31.31),p(a-1.4,6.13,31.31))
    }
    const [x,,z]=p(0,0,33)
    block(6.65,7.22,k%2?5.7:24,k%2?24:5.7,7,x,z)
    block(6.31,6.65,k%2?5.2:23.2,k%2?23.2:5.2,16,x,z)
  }
  const R = 32.5
  // Clip each stainless-steel mullion to the sloping sides of its own
  // triangular glazing panel. Each fin has a cool return and a silver edge.
  function curtain(left,right,tip){
    const width=Math.hypot(right[0]-left[0],right[2]-left[2])
    const count=Math.round(width/2.1)
    const dx=(right[0]-left[0])/width,dz=(right[2]-left[2])/width
    const outward=Math.sign(left[0]*dz-left[2]*dx)
    const point=(u,v,lift)=>{
      const t=(v-left[1])/(tip[1]-left[1])
      return [(left[0]+right[0])*.5*(1-t)+tip[0]*t+dx*u+dz*outward*lift,
        v,(left[2]+right[2])*.5*(1-t)+tip[2]*t+dz*u-dx*outward*lift]
    }
    for(let j=1;j<count;j++){
      const x=(j/count-.5)*width, y0=left[1]
      const major=Math.min(j,count-j)%5===0
      const r=major?.17:.087, depth=major?.29:.133
      const y1=y0+(tip[1]-y0)*(1-2*(Math.abs(x)+r+.02)/width)
      const bevel=major?.074:.029
      panel(7,point(x-r+bevel,y0,depth),point(x+r-bevel,y0,depth),
        point(x+r-bevel,y1,depth),point(x-r+bevel,y1,depth))
      panel(16,point(x-r+bevel,y0,depth),point(x-r,y0,0),
        point(x-r,y1,0),point(x-r+bevel,y1,depth))
      if(major)panel(7,point(x+r,y0,0),point(x+r-bevel,y0,depth),point(x+r-bevel,y1,depth),point(x+r,y1,0))
    }
    const span=y=>width*.5*(1-(y-left[1])/(tip[1]-left[1]))
    // Belt courses at the structural transfer floors follow the sloping
    // glass, including the inverse triangles, stopping before the chamfer.
    for(const base of [81.9,151.6,233.6,307.4,348.4]){
      const range=Math.min(span(base-.95),span(base+.73))-.96
      if(range<1.6)continue
      const a=-range,b=range
      panel(16,point(a,base-.95,.395),point(b,base-.95,.395),
        point(b,base+.34,.395),point(a,base+.34,.395))
      panel(7,point(a,base+.34,.395),point(b,base+.34,.395),
        point(b,base+.53,.59),point(a,base+.53,.59))
      panel(16,point(a,base+.53,.59),point(b,base+.53,.59),
        point(b,base+.73,0),point(a,base+.73,0))
    }
    // Fine transoms are already resolved in the mipmapped glass. Reserve
    // actual projecting profiles for the mechanical floors and the parapet.
    // The inverted facets widen toward the sky. Group their mechanical
    // vents in pairs with a wider spacing between service zones.
    if(tip[1]<left[1]){
      for(let j=-7;j<=7;j++){
        const x=j*width/count
        if(Math.abs(j)%3===2)continue
        const y=360.5,t=380.7
        panel(16,point(x-.54,y,.31),point(x+.54,y,.31),point(x+.54,t,.31),point(x-.54,t,.31))
        panel(7,point(x-.54,y,.31),point(x-.86,y,.47),point(x-.86,t,.47),point(x-.54,t,.31))
        panel(6,point(x+.54,y,.31),point(x+.86,y,.47),point(x+.86,t,.47),point(x+.54,t,.31))
      }
      for(const h of [359.5,380.7]){
        const a=span(h),b=span(h+.85)
        panel(7,point(-a,h,.36),point(a,h,.36),point(b,h+.85,.36),point(-b,h+.85,.36))
      }
    }
  }
  for(let k=0;k<4;k++){
    const a = radial(k-.5,4,R*Math.SQRT2,55)
    const b = radial(k+.5,4,R*Math.SQRT2,55)
    const p = radial(k,4,R,417), q = radial(k+1,4,R,417)
    panel(3,b,a,p)
    panel(2,p,q,b)
    curtain(a,b,p)
    curtain(p,q,b)
    // Faceted stainless corner caps, with a recessed dark heel.
    for(const tip of [a,b]){
      stay(tip,p,.79,7)
      const offset=tip===a?-.76:.76
      const [dx,,dz]=radial(k+1,4,offset,0)
      stay([tip[0]+dx,55,tip[2]+dz],[p[0]+dx,417,p[2]+dz],.23,16)
    }
    stay(radial(k,4,R+.14,55),radial(k,4,R+.14,416),.26,7)
    // Follow each tapered triangular facet instead of wrapping a square
    // around the crown. The roof is a diamond relative to the plaza.
    const edge=(v,w,y,offset)=>{
      const f=(y-55)/362
      return [(v[0]*(1-f)+w[0]*f)*offset,y,(v[2]*(1-f)+w[2]*f)*offset]
    }
    for(const [y,t,m,lo,hi] of [
      [382,383,7,1.012,1.022],[393,394,7,1.012,1.02],
      [401,404,6,1.016,1.016],[404,405,7,1.016,1.026],
      [412.1,413.1,16,1.01,1.022],[413.1,414.5,8,1.022,1.022],
      [414.5,415.6,7,1.022,1.035],[415.6,416.86,7,1.035,1.001]
    ]) {
      // Each triangle is cut on the original building edge so the bevel
      // changes direction at a real seam, without non-planar quads.
      const L=edge(b,p,y,lo),U=edge(b,p,t,hi)
      panel(m,L,edge(a,p,y,lo),edge(a,p,t,hi),U)
      panel(m,L,U,edge(b,q,t,hi),edge(b,q,y,lo))
    }
  }
  block(416.2,417.1,R*Math.SQRT2,R*Math.SQRT2,7,0,0,Math.PI/4)
  block(417,418,41,41,6,0,0,Math.PI/4)
  // Cable drum, galleries and broadcast mast are in Crowns.glb.

  // Chrysler Building. Four intersecting facades with layered steel
  // sunbursts, each cut with a fan of recessed triangular windows.
  start('chrysler',-73.975333,40.751601,319,38)
  block(0,20,52,58,0,4,-4)
  block(20,62,48,54,0,3,-3)
  block(62,90,36,46,0)
  block(89,91,37,47,7)
  block(91,199,28,34,0)
  for(const f of signs){
    for(const k of signs){
      terraceUnit(f<0?-19.61:22.6,-3+18*k,62,f<0?1.93:3.2,6.3)
      terraceUnit(11*f,19.52*k,90.96,4.3,2.94)
    }
  }
  // Dark marble lobby, stepped bronze reveal and terrazzo canopies.
  // Offsets respect the original asymmetric podium and its first setback.
  for(let k=0;k<4;k++){
    const side=elevation(k)
    const offset=(u,v)=>(x,y,r)=>{const q=side(x,y,r);q[0]+=u;q[2]+=v;return q}
    const a=offset(4,-4),b=offset(3,-3),z=k%2?26:29
    portal(a,0,z,12.67,8.13,true)
    for(const f of signs){
      const n=k%2?10:9,step=(k%2?58:52)/(n*2)
      for(let i=3;i<n;i+=2){
        const u=i*step*f
        jamb(a,u,0,18.15,z-.02,1.14,1.12,14)
        spandrel(a,u,1.15,2.54,14.84,z+1.25,16,7)
      }
      for(const u of [7.9,14.7,(k%2?25.9:22.9)]){
        const r=k%2?24:27
        jamb(b,u*f,20.36,60.63,r-.04,1.65,1.36)
        pier(b,u*f,21.27,53.36,r+1.31,.63,.28,14)
        spandrel(b,u*f,1.4,5.4,54,r+1.46,16,7)
      }
    }
    const r=k%2?18:23,w=k%2?46:36
    for(let j=0;j<Math.round(w/3.8);j++){
      const n=Math.round(w/3.8),d=w/n,u=(j+.5)*d-w/2
      jamb(side,u,62.44,83.89,r-.04,1.03,.69)
      spandrel(side,u,d-.21,3.14,84.08,r+.37,j%2?14:6,j%2?6:7)
    }
    // Two-tone diamond frieze at the mechanical level and folded
    // corner ornaments below the upper office section.
    for(const f of signs){
      const p=(u,y,d)=>side((w/2+u)*f,y,r+d)
      const nose=p(1.21,89.04,1.62),point=p(-1.16,84.85,-.94)
      const head=p(.37,91.67,.63),lip=p(2.58,89.84,3.07)
      if(k%2===0)for(const q of [-1,1]){
        const shoulder=p(q*1.45-1.05,88.61,-.59-q*1.45)
        panel(6,point,shoulder,nose)
        panel(7,shoulder,head,nose)
        panel(7,head,lip,shoulder)
        panel(16,lip,nose,shoulder)
      }
      const spacing=(k%2?34/12:28/10)
      for(let i=3;i<=(k%2?5:4);i+=2){
        const u=i*f*spacing,z=k%2?14:17
        jamb(side,u,91.6,178.71,z-.04,1.01,.94)
        spandrel(side,u,1.12,4.68,173.86,z+.97,6,7)
        panel(5,side(u-.36,178.71,z+.91),side(u+.36,178.71,z+.91),side(u,181.52,z))
      }
    }
  }
  line(18.17,18.92,52.63,58.63,16,4,-4)
  block(18.92,19.93,53.63,59.63,14,4,-4)
  line(19.09,19.56,53.91,59.91,7,4,-4)
  line(60.56,61.14,48.95,54.95,6,3,-3)
  block(61.14,62.27,49.62,55.62,14,3,-3)
  line(88.15,88.73,37.11,47.11,7)
  courses(20,62,48,54,3,-3)
  courses(62,90,36,46)
  courses(91,198,28,34)
  fluted(91,198,28,34,10,12,.68)
  line(87.4,88.17,36.7,46.7,16)
  line(90.2,90.74,37.34,47.34,8)
  // Paired bronze window stacks terminate in a rounded stainless arch.
  // The dark reveals separate the vertical shafts from the pale brick.
  for(let side=0;side<4;side++){
    const p=elevation(side),width=side%2?34:28,z=side%2?14:17
    const bay=width/(side%2?12:10)
    const [x,,u]=p(0,0,z+.31)
    const w=bay*4
    block(91.12,181.5,side%2?.52:w,side%2?w:.52,1,x,u)
    for(let i=-2;i<=2;i++)pier(p,i*bay,91,182,z+.55,i%2?.54:.76,.51,5,14)
    for(const f of signs) {
      const center=f*bay
      const archPoint=(a,r,dist)=>p(center+Math.cos(a)*r,181.5+Math.sin(a)*r,z+dist)
      for(let j=0;j<8;j++){
        const a=Math.PI*j/8,b=Math.PI*(j+1)/8
        panel(6,archPoint(a,2.36,.79),archPoint(b,2.36,.79),p(center,181.5,z+.79))
        panel(7,archPoint(a,2.64,1.05),archPoint(b,2.64,1.05),
          archPoint(b,2.19,1.05),archPoint(a,2.19,1.05))
      }
    }
  }
  // Alternating stainless and dark chevrons beneath the eagle terrace.
  for(let side=0;side<4;side++){
    const dx=Math.cos(side*tau/4),dz=Math.sin(side*tau/4)
    const width=side%2?34:28,depth=side%2?14:17
    const p=(x,y,r)=>[x*dx-(depth+r)*dz,y,x*dz+(depth+r)*dx]
    for(let i=0;i<10;i++){
      const x=(i/10-.5)*width,u=x+width/10
      panel(6,p(x,186,.48),p(u,186,.48),p(u,190,.48),p(x,190,.48))
      panel(7,p(x,189.95,.55),p(u,189.95,.55),p((x+u)/2,186.32,.55))
      panel(16,p(x+.66,189.96,.6),p(u-.66,189.96,.6),p((x+u)/2,187.92,.6))
    }
  }
  block(184,186,29,35,6)
  block(198,201,30,36,7)
  line(185.5,185.93,29.28,35.28,7)
  line(198.28,198.93,30.24,36.24,8)
  line(200.45,201,30.23,36.23,9)
  for(const f of signs) for(const k of signs) {
    stay([13*f,196,16*k],[17*f,201,20*k],1.5,7)
    stay([16*f,201,19*k],[20*f,201.8,23*k],.93,7)
    // Two folded wings, hooked beak and raised brow along each corner axis.
    const eagle=(u,v,h)=>[(13+u+v)*f,h,(16+u-v)*k]
    for(const side of signs){
      panel(7,eagle(0,side*4,198.8),eagle(6.45,side*.8,201.7),eagle(4,0,203.12))
      panel(16,eagle(0,side*4,198.8),eagle(6.45,side*.8,201.7),eagle(2,0,196.7))
      panel(7,eagle(6.45,side*.8,201.7),eagle(8.65,0,201.3),eagle(8.26,0,199.1))
      panel(7,eagle(4,0,203.12),eagle(8.65,0,201.3),eagle(6.45,side*.8,201.7))
      // Folded horizontal feathers beneath the polished mascot.
      for(let i=0;i<3;i++){
        const h=198.5-i*.65
        panel(i===1?16:7,eagle(.05,side*(3.97-i*.43),h),
          eagle(5.85,side*1.03,200.83),eagle(.16,side*(3.99-i*.43),h+.55))
      }
    }
  }
  block(201,224,25,25,0)
  fluted(201,224,25,25,6,6,1.3,7)
  line(202.1,202.62,26,26,6)
  line(217.1,217.94,26,26,7)
  for(const [y,r] of [[221,14.5],[229,12.5],[237,10.5],[245,9],[253,7],[260,5],[266,3.75]]){
    const rise = Math.max(6,r*.98)
    block(y-3,y,2*r,2*r,7)
    line(y-2.96,y-2.49,2*r+.27,2*r+.27,16)
    for(let side=0;side<4;side++){
      const a=tau*side/4, dx=Math.cos(a), dz=Math.sin(a)
      function arch(t,scale=1,d=r) {
        const x=scale*r*Math.cos(t)
        return [x*dx-d*dz,y+scale*rise*Math.sin(t),x*dz+d*dx]
      }
      // Each stainless bay is folded around a triangular opening. Three
      // bevels connect the sunburst to a recessed pane. There is no sheet
      // behind the window and no luminous decal floating above the metal.
      const n=r>7?9:5, arc=Math.PI/n, depth=Math.min(.64,r*.081)
      const hub=arch(0,0,r+.66*depth)
      for(let j=0;j<n;j++){
        const a=arc*j,b=arc*(j+1),t=(a+b)*.5
        const il=arch(a,.33,r+.51*depth),ir=arch(b,.33,r+.51*depth)
        const A=arch(a,.391,r+.98*depth),B=arch(b,.391,r+.98*depth)
        const L=blend(A,B,.115),R=blend(A,B,.885),T=arch(t,.91,r+.26*depth)
        panel(7,il,ir,hub)
        panel(16,il,ir,B,A)
        panel(7,A,L,T)
        panel(7,A,T,arch(a,.91,r+depth))
        panel(7,R,B,T)
        panel(7,B,arch(b,.91,r+depth),T)
        // Set the glass back along the wall normal, not toward the origin.
        const center=L.map((v,i)=>(v+R[i]+T[i])/3)
        const inset=v=>{
          const q=blend(v,center,.22)
          q[0]+=dz*.69*depth
          q[2]-=dx*.69*depth
          return q
        }
        const l=inset(L),m=inset(R),u=inset(T)
        panel(7,L,R,m,l)
        panel(16,R,T,u,m)
        panel(6,T,L,l,u)
        const glow=j%3===1?9:8
        if(r>8) {
          const x=blend(l,u,.27),y=blend(m,u,.27),X=blend(l,u,.345),Y=blend(m,u,.345)
          panel(glow,l,m,y,x)
          panel(16,x,y,Y,X)
          panel(glow,X,Y,u)
        } else panel(glow,l,m,u)
        // A turned lip catches the studio highlights. The boss above the
        // apex is shallower than the ends of the crease.
        for(let k=0;k<2;k++){
          const q=k?t:a,Q=k?b:t
          const e=arch(q,1),f=arch(Q,1)
          const p=arch(q,.959,r+.91*depth),P=arch(Q,.959,r+.91*depth)
          const o=k?T:arch(a,.91,r+depth),O=k?arch(b,.91,r+depth):T
          panel(7,arch(q,1,0),arch(Q,1,0),f,e)
          panel(9,e,f,P,p)
          panel(6,p,P,O)
          panel(6,p,O,o)
        }
      }
    }
  }
  shaft(269,284,2.7,1.25,7)
  shaft(284,319,1.25,.18,7)
  for(const y of [273,278,283])belt(y,y+.69,2.78-(y-269)*.093,9)

  return result
}


