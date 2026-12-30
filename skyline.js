// Art-directed groups on the existing island, in local (avenue, cross street) coordinates.
// Styles: zoning setbacks, curtain wall, lancets, supertall grid, sloped crown,
// brick industrial, bronze slab and a limestone slab with stepped shoulders.
export const lots=[
 [-55,-99,13,13,68,6],[-32,-103,15,20,83,0],[-13,-106,15,18,66,1],[5,-106,12,21,103,7],
 [32,-104,12,18,62,5],[46,-102,11,17,102,3],[67,-97,12,11,67,2],[82,-94,12,9,44,1],
 [-89,-70,11,17,72,0],[-74,-71,15,17,98,4],[-57,-68,13,21,54,1],
 [-32,-69,14,18,105,2],[-15,-69,13,18,78,6],[4,-69,19,21,94,0],
 [35,-70,15,17,68,7],[48,-68,7,21,42,6],[69,-68,13,20,89,4],
 [85,-71,12,18,61,1],[101,-66,11,17,69,0],[-89,-57,11,6,26,5],
 [-34,-39,11,11,49,5],[-21,-39,11,11,58,7],[-5,-39,15,11,41,1],[12,-39,11,11,75,6],
 [33,-39,12,11,66,0],[47,-39,9,11,49,1],[-109,-41,10,14,46,6],
 [-113,-21,13,19,65,2],[-110,0,12,17,37,5],[-86,5,11,13,46,7],[-71,5,13,14,57,1],[-55,4,11,14,38,0],
 [-34,6,9,13,28,5],[-4,7,13,13,29,6],[46,9,9,8,27,5],[35,32,12,13,27,0]
]

// A chamfered perimeter keeps the facade UVs on their own elevations, so
// repeated window textures don't fold around a corner or onto a flat roof.
export function skyline(B){
 const F=B.faces
 const bayH=4.1*.51
 for(const [x,z,W,D,H,s] of lots){
  const variant=Math.abs(x*31+z*13)%23
  const stone=[14,7,5,5,7,15,6,variant%2?14:5][s]
  const glass=[variant%3===0?13:11,variant%3?3:2,0,12,2,4,1,variant%2?12:11][s]
  const modern=s===1||s===4||s===6
  const lintel=s===5?6:s===2?14:modern?16:stone
  const box=(y,w,d,h,m,u=0,v=0)=>B(x+u,z+v,w,d,h,m,y)
  const views=[(a,y,r)=>[x+a,y,z+r],(a,y,r)=>[x-r,y,z+a],
               (a,y,r)=>[x-a,y,z-r],(a,y,r)=>[x+r,y,z-a]]
  function walls(w,d,paint){
   for(let k=0;k<4;k++)paint(views[k],k%2?d:w,(k%2?w:d)*.5,k)
  }
  function face(p,a,b,y,t,r,m){
   F([p(a,y,r),p(b,y,r),p(b,t,r),p(a,t,r)],m)
  }
  // Swept horizontal profiles use one visible facet per fold, sharing
  // the existing stone, bronze and glass batches with the main shell.
  function sweep(p,a,b,profile){
   for(let j=1;j<profile.length;j++){
    const [v,y]=profile[j-1],[u,t,m]=profile[j]
    F([p(a,y,v),p(b,y,v),p(b,t,u),p(a,t,u)],m)
   }
  }
  function arch(p,u,y,r,span,rise,t,m){
   // A recessed fanlight and a gently curved segmental masonry arch.
   const point=(i,v,outer)=>p(u+span*(i/3-1),y+rise*Math.sin(Math.PI*i/6)+outer,v)
   for(let i=0;i<6;i++){
    F([point(i,r,0),point(i+1,r,0),point(i+1,r+.16,0),point(i,r+.16,0)],6)
    F([point(i,r+.16,0),point(i+1,r+.16,0),point(i+1,r+.16,t),point(i,r+.16,t)],m)
   }
  }
  // Five-plane projecting pier. The two outer bevels carry a different
  // material from the recessed cheek. Only broad bays get these bevels.
  function pier(p,u,y,t,r,w,offset,m,side,cut=0){
   const a=u-w/2,b=u+w/2,f=r+offset
   face(p,a+cut,b-cut,y,t,f,m)
   for(const sign of [-1,1]){
    const q=sign<0?a:b,v=q-cut*sign
    const outer=cut?f-cut:r
    if(cut)F([p(q,y,r),p(q,y,outer),p(q,t,outer),p(q,t,r)],side)
    F([p(q,y,outer),p(v,y,f),p(v,t,f),p(q,t,outer)],cut?m:side)
   }
  }
  function profile(w,d,y,c){
   const a=w/2,b=d/2
   return [[a-c,b],[-a+c,b],[-a,b-c],[-a,-b+c],[-a+c,-b],[a-c,-b],[a,-b+c],[a,b-c]].map(([u,v])=>[x+u,y,z+v])
  }
  function rim(w,d,y,W,D,t,c,m,edge=m){
   const lower=profile(w,d,y,c),upper=profile(W,D,t,c)
   for(let k=0;k<8;k++){
    const j=(k+1)%8
    F([lower[k],lower[j],upper[j],upper[k]],k%2?edge:m)
   }
  }
  // Return cornice, bevel and continuous coping. Profiles have no
  // overlapping side faces or double-sided luminous roof slabs.
  function cap(w,d,t,c){
   const wide=modern?.18:s===2?.43:.31
   rim(w,d,t-.6,w+2*wide,d+2*wide,t-.36,c,lintel)
   rim(w+2*wide,d+2*wide,t-.36,w+2*wide,d+2*wide,t-.12,c,stone)
   rim(w+2*wide,d+2*wide,t-.12,w-.19,d-.19,t,c,modern?16:14)
   F(profile(w-.19,d-.19,t,c),6)
  }
  // The podium is a glazed recessed arcade. Four elevations allow both a
  // street view and the rear view across the harbour to read as storefronts.
  box(3.95,W,D,.42,16)
  walls(W,D,(p,w,r,k)=>{
   const n=Math.max(3,Math.round((w-1)/2.16)),step=(w-.82)/n,entry=k===variant%4
   // Inner surfaces meet precisely at a corner, without the old
   // overlapping edges peeking through the return of the pilaster.
   face(p,-w/2+.34,w/2-.34,4.37,7.16,r-.34,modern?3:1)
   const q=(n%2?0:.5)*step
   const lobby=entry||k%2===0,retail=s===5||H<40
   const side=w*.5-.27
   const kick=(a,b)=>sweep(p,a,b,[[r-.349,4.37],[r-.124,4.37,16],[r-.124,4.61,lintel],[r-.34,4.68,stone]])
   if(lobby){kick(-side,q-.46*step);kick(q+.46*step,side)}
   else kick(-side,side)
   face(p,-side,side,6.74,6.99,r-.28,6)
   for(let i=0;i<=n;i++){
    const u=-w/2+.41+i*step,main=i===0||i===n
    pier(p,u,4.35,7.07,r-.35,main?.86:.25,main?.55:.37,stone,lintel,main?.12:0)
    const cell=u+step*.5
    if(i===n||(lobby&&Math.abs(cell-q)<.01))continue
    const a=u+(i===0?.42:.115),b=u+step-(i===n-1?.42:.115)
    // Wide transoms sit behind the reveal. Fewer illuminated panels on
    // service elevations give each frontage its own interior rhythm.
    face(p,a,b,6.19,6.31,r-.224,6)
    if((i+variant+k)%4===0)face(p,a+.047,b-.047,6.34,6.55,r-.264,8)
    if(!modern&&retail&&(i+variant)%2===0)
      arch(p,(a+b)/2,6.23,r-.16,(b-a)/2,.39,.165,stone)
   }
   if(lobby){
    const a=q-step*.47,b=q+step*.47
    face(p,a,b,4.4,6.31,r-.18,6)
    for(const i of [-1,1]){
     const center=q+i*step*.22
     face(p,center-.19*step,center+.19*step,4.51,6.21,r-.125,modern?2:3)
    }
    face(p,a,b,6.36,6.61,r-.17,8)
    const pen=x===-89?.53:entry?1.12:.69
    // A two-step threshold, jambs and bronze meeting stile.
    sweep(p,a+.04,b-.04,[[r+.28,4.01],[r+.28,4.16,16],[r+.12,4.16,14],[r+.12,4.41,stone],[r-.16,4.41,14]])
    face(p,q-.046,q+.046,4.41,6.28,r-.089,7)
    for(const sign of [-1,1])face(p,q+sign*.108-.024,q+sign*.108+.024,5.13,5.54,r-.071,17)
    for(const x of [a-.48,b+.48])F([p(x,6.37,r-.34),p(x,6.37,r+pen),p(x,6.58,r+pen),p(x,6.68,r-.34)],16)
    F([p(a-.48,6.37,r-.34),p(b+.48,6.37,r-.34),p(b+.48,6.37,r+pen),p(a-.48,6.37,r+pen)],6)
    F([p(a-.48,6.68,r-.34),p(b+.48,6.68,r-.34),p(b+.48,6.58,r+pen),p(a-.48,6.58,r+pen)],16)
    face(p,a-.48,b+.48,6.37,6.58,r+pen,s===5?15:modern?7:6)
    if(retail&&k%2===0){
     const width=Math.min(2.07,step*1.03)
     face(p,q-width*.5,q+width*.5,6.25,6.72,r+pen+.03,30+(variant+k)%3)
    }else if(!modern){
     face(p,a-.36,b+.36,6.42,6.5,r+pen+.023,17)
    }
   }
  })
  box(6.99,W+.49,D+.49,.31,stone)
  // The glazed bay projects past its neighbours, returning in two sloping
  // cheeks. Horizontal stiffeners and the underside follow its whole section.
  // Position broad mullions at *pairs* of panes, not every tiny lite.
  function bay(p,u,r,y,t,half,project,skin,bands){
   const clip=Math.min(.54,half*.31),a=u-half,b=u+half,l=a+clip,f=b-clip
   const edge=r-.025,front=r+project
   face(p,l,f,y,t,front,skin)
   for(const [v,w] of [[a,l],[b,f]]){
    F([p(v,y,edge),p(w,y,front),p(w,t,front),p(v,t,edge)],modern?16:stone)
    face(p,w-.082,w+.082,y,t,front+.038,stone)
   }
   for(const Y of [y,t])F([p(a,Y,r-.03),p(b,Y,r-.03),p(f,Y,front+.055),p(l,Y,front+.055)],16)
   const count=Math.max(1,Math.round((f-l)/(skin===2||skin===3?1.071:1.479)))
   for(let j=2;j<count;j+=2)pier(p,l+(f-l)*j/count,y,t,front-.022,.17,.121,stone,6)
   face(p,l,f,y,y+.31,front+.031,lintel)
   face(p,l,f,t-.35,t,front+.032,stone)
   for(let j=Math.ceil((y+.82)/bayH);j*bayH<t-.89;j+=bands){
    const Y=j*bayH
    face(p,l-.08,f+.08,Y-.16,Y+.14,front+.069,modern?16:14)
   }
  }
  // Align vertical piers to the actual count used in kit.batch(). The
  // centre pier group, outer buttresses and reveal depth vary by typology.
  function shaft(y,t,w,d){
   if(t-y<.83){box(y,w,d,t-y,stone);return}
   const c=Math.min(w*.104,d*.104,[.37,.56,.47,.3,.72,.27,.39,.44][s])
   rim(w,d,y,w,d,t-.6,c,glass,s===6?16:modern?1:stone)
   // Slipped, faceted corner mitres alternate dark glazing and metal,
   // especially legible at the shallow angles between two elevations.
   if(modern&&t-y>9){
    const rings=[profile(w,d,y+.25,c),profile(w,d,t-.66,c)]
    for(let i=1;i<8;i+=2){
     const k=(i+1)%8
     const edge=(p,lift)=>p.map((coord,jj)=>jj===1?coord:coord+Math.sign(coord-(jj?z:x))*lift)
     for(const [a,b] of [[i,k],[k,i]]){
      const point=(ring,mix,delta)=>edge(ring[a].map((v,j)=>v+(ring[b][j]-v)*mix),delta)
      F([point(rings[0],0,-.01),point(rings[0],.26,.158),point(rings[1],.26,.158),point(rings[1],0,-.01)],stone)
      F([point(rings[0],.26,.158),point(rings[0],.26,-.016),point(rings[1],.26,-.016),point(rings[1],.26,.158)],16)
     }
    }
   }
   walls(w,d,(p,width,r,k)=>{
    const f=width-2*c,n=Math.max(2,Math.round(f/((glass===2||glass===3?2.1:2.9)*.51)))
    const step=f/n,tall=t-y>11
    const thick=[.32,.2,.39,.35,.21,.38,.23,.36][s]
    // Oriel or curtain-wall projection between paired mechanical notches.
    // The narrower secondary faces retain continuous glass around the core.
    const glazed=modern&&tall&&f>6.4
    const oriel=s===5&&tall&&f>=8.5
    const focus=modern?(k+variant)%2===0?0:(k>1?1:-1)*step*.64:0
    const wing=Math.min(f*.29,step*(variant%2?1.85:2.23))
    const projection=s===6?.61:s===5?.52:.72
    if(glazed||oriel){
     const split=y+Math.round((t-y)*.56/bayH)*bayH
     const skin=s===6?(variant%2?3:1):s===5?13:s===4?3:glass===2?3:2
     if(glazed&&t-y>32){
      bay(p,focus,r,y+1.01,split-.74,wing,projection,skin,3)
      bay(p,focus,r,split+.62,t-1.06,wing,projection,skin,3)
      sweep(p,focus-wing,focus+wing,[[r,split-.85],[r+projection+.08,split-.66,16],
       [r+projection+.08,split-.42,stone],[r+.175,split-.42,16],[r+.175,split+.4,6],
       [r+projection+.08,split+.4,14],[r+projection+.08,split+.69,stone],[r,split+.69,16]])
     }else bay(p,focus,r,y+1.23,t-1.63,wing,projection,skin,oriel?2:3)
    }
    for(let j=0;j<=n;j++){
     const edge=j===0||j===n,side=Math.min(j,n-j)
     const major=edge||((s===0||s===7)&&side%3===0)||s===2&&side%2===0
     if(!major&&j%2&&(s===5||modern||!tall))continue
     const a=(j-n*.5)*step+(edge?(j?-1:1)*.13:0)
     if((glazed||oriel)&&Math.abs(a-focus)<wing-.26)continue
     const w=edge?Math.max(.32,thick*1.6):major?thick*1.63:thick
     const lift=edge?.33:major?.38:modern?.145:.18
     pier(p,a,y,t-.27,r-.015,w,lift,stone,modern?6:14,major&&tall?.081:0)
     // Caps close the projections where their tips clear the fascia.
     if(lift>.26)F([p(a-w*.5,t-.27,r),p(a+w*.5,t-.27,r),p(a+w*.36,t-.27,r+lift-.015),p(a-w*.36,t-.27,r+lift-.015)],stone)
     if(s===2&&major&&tall){
      const profileY=t-Math.min(5,(t-y)*.31),tip=p(a,t-.46,r+.39),nose=p(a,profileY+.54,r+.74)
      F([p(a-w*.34,profileY,r+.37),nose,tip],14)
      F([nose,p(a+w*.34,profileY,r+.37),tip],5)
     }
    }
    // Spandrels and belt courses intersect the pilasters, with a real
    // sloping lower sill. Stone lintels occur less frequently than glass.
    const stride=[4,3,5,1,3,3,4,4][s]
    for(let j=Math.ceil((y+.83)/bayH);j*bayH<t-.82;j+=stride){
     const b=j*bayH+.055,a=f/2,lip=modern?.105:.16
     face(p,-a,a,b-.14,b+.09,r+lip,lintel)
     if(!modern)F([p(-a,b+.09,r+lip),p(a,b+.09,r+lip),p(a,b+.22,r),p(-a,b+.22,r)],stone)
    }
    // Projected masonry apron and deep metal shadow line directly above
    // the lobby. Upper-window headers follow the outer bays on brick lofts.
    if(y<7.31&&t-y>4.23){
     const a=f/2,b=y+1.18
     sweep(p,-a,a,[[r,b-.36],[r+.43,b-.22,6],[r+.43,b+.17,stone],[r+.17,b+.29,14],[r,b+.29,16]])
     if(s===5){
      const pitch=f/(n%2?n:Math.max(n,4))
      for(const side of [-1,1]){
       const center=side*(a-pitch*.61)
       arch(p,center,t-1.93,r+.04,pitch*.51,.44,.25,14)
      }
     }
    }
    if(tall&&[0,2,7].includes(s)){
     // Narrow recessed double bays, returned bronze reveals and a
     // limestone crest give the setback towers a stepped central spine.
     const span=Math.min(step*1.06,f*.22),h=t-Math.min(3.25,(t-y)*.23)
     face(p,-span,span,y,h,r+.425,1)
     for(const sign of [-1,1]){
      const a=sign*span
      F([p(a,y,r),p(a,y,r+.425),p(a,h,r+.425),p(a,h,r)],14)
     }
     for(let i=-1;i<=1;i++)pier(p,span*i,y,h+.1,r+.38,i===0?.24:.35,i===0?.16:.25,stone,14)
     if(f>8.8&&t-y>15){
      // Stack of paired window groups with gently folded masonry heads.
      // The recess and each reveal point back into the existing wall.
      for(const side of [-1,1]){
       const u=side*(f*.5-.83),top=t-1.79,outer=r+.482
       pier(p,u,y,top,r-.035,.89,.517,stone,14,.117)
       face(p,u-.169,u+.169,y+.39,top-.47,outer+.028,s===7?6:15)
       const ledge=p(u,top+.85,r+.01)
       F([p(u-.329,top,outer),p(u+.329,top,outer),ledge],14)
      }
     }
     const peak=p(0,h+1.06,r+.82)
     for(const sign of [-1,1]){
      const a=p(sign*(span+.19),h,r+.62),b=p(0,h,r+.62),c=p(0,h+1.78,r)
      F([a,b,peak],lintel)
      F([a,peak,c],stone)
     }
    }
    if(s===5&&tall&&k%2===0){
     for(let j=-1;j<=1;j++){
      const u=j*step
      pier(p,u,t-3.13,t-.22,r+.12,.55,.31,15,6)
     }
    }
   })
   cap(w,d,t,c)
  }

  const h=H+4
  let w=W,d=D
  if([0,2,7].includes(s)){
   let y=7.3
   for(const [portion,f,g] of (s===7?[[.34,1,1],[.68,.94,.74],[.89,.78,.69],[1,.57,.51]]:[[.22,1,1],[.34,.86,.86],[.84,.73,.7],[.93,.66,.6],[1,.5,.47]])){
    w=W*f;d=D*g
    const top=4+portion*H
    if(top>y+.2){
     shaft(y,top,w,d)
     if(portion<1&&w>8){
      // Paired corner returns at the exposed terrace edges.
      for(const a of [-1,1])for(const b of [-1,1]){
       const u=a*(w*.5-.55),v=b*(d*.5-.55)
       box(top-.19,.69,.69,.78,stone,u,v)
       box(top+.59,.55,.55,.19,14,u,v)
      }
     }
     y=top
    }
   }
   if(s===2){
    // Folded ridges and corner finials break up the four sloped planes.
    const crown=profile(w*.96,d*.96,h,.34),peak=[x,h+.112*H,z]
    const mix=(a,b,t)=>a.map((n,i)=>n+(b[i]-n)*t)
    for(let k=0;k<8;k++){
     const a=crown[k],b=crown[(k+1)%8]
     F([a,b,peak],k%2?14:6)
     if(k%2)continue
     for(const f of [.23,.77]){
      const p=mix(a,b,f),q=mix(p,peak,.88),toe=mix(a,b,f-.043),fin=mix(a,b,f+.043)
      p[1]+=.43
      F([p,toe,q],16);F([p,q,fin],14)
     }
     const [X,,Z]=a
     B(X,Z,.46,.46,H*.048,stone,h-.37)
     B(X,Z,.22,.22,1.56,14,h+H*.048-.37)
    }
    box(h+H*.1,.27,.27,H*.08,7);box(h+H*.18,.32,.32,.37,10)
    continue
   }
  }else if(s===4){
   const y=h*.76,slope=u=>h-(u/w+.5)*.156*H
   shaft(7.3,y,w,d)
   // Louvred inclined cap and tapered glazed cheeks. The two towers have
   // different framing rhythms but share their original slope and outline.
   walls(w,d,(p,span,r,k)=>{
    const top=u=>slope(p(u,0,r)[0]-x)
    const a=-span/2,b=span/2
    F([p(a,y,r),p(b,y,r),p(b,top(b),r),p(a,top(a),r)],3)
    const n=Math.max(4,Math.round(span/2.17))
    for(let i=0;i<=n;i++){
     const u=(i/n-.5)*span
     pier(p,u,y,top(u),r-.04,i===0||i===n?.36:.17,.23,7,16)
    }
    F([p(a,top(a)-.39,r+.25),p(b,top(b)-.39,r+.25),p(b,top(b)+.19,r+.25),p(a,top(a)+.19,r+.25)],16)
    F([p(a,top(a)+.19,r+.25),p(b,top(b)+.19,r+.25),p(b,top(b)+.19,r-.1),p(a,top(a)+.19,r-.1)],7)
   })
   const q=(u,v,r=0)=>[x+u,slope(u)+r,z+v]
   const deck=(a,b,c,e,r,m)=>F([q(a,c,r),q(b,c,r),q(b,e,r),q(a,e,r)],m)
   deck(-w/2,w/2,-d/2,d/2,0,16)
   for(let j=0;j<4;j++){
    const a=(j-2)*w*.225,b=a+.201*w
    for(const sign of [-1,1]){
     const c=sign*.041*d,e=sign*.449*d
     deck(a,b,c,e,.128,6)
     for(let i=0;i<6;i++){
      const v=c+(e-c)*i/6
      F([q(a,v,.128),q(b,v,.128),q(b,v+sign*.22,.299),q(a,v+sign*.22,.299)],14)
     }
    }
   }
   // A shallow cantilever with a folded underside, rim and safety screen.
   const f=x>0?1:-1,p=views[f===1?0:2],r=d*.5,t=y-.59
   const a=p(-w*.4,t,r),b=p(w*.4,t,r),c=p(w*.1,t,r+4.43),tip=p(w*.1,t-.46,r+4.39)
   F([a,b,c],14);F([a,p(0,t-3,r),tip],16);F([b,p(0,t-3,r),tip],6)
   for(const point of [a,b]){
    const up=([x,y,z])=>[x,y+.58,z]
    F([point,c,tip],6)
    F([point,c,up(c),up(point)],16)
   }
   continue
  }else shaft(7.3,h,w,d)
  if(s===3){
   for(let a=16;a<h-2.6;a+=18){
    rim(w+.79,d+.79,a,w+.79,d+.79,a+1.69,.43,6)
    rim(w+.79,d+.79,a+1.69,w-.06,d-.06,a+1.96,.43,14)
    rim(w-.07,d-.07,a-.21,w+.79,d+.79,a,.43,14)
   }
  }
  // Flat, non-emissive roofs with a parapet, coping, access house,
  // louvred plant and ducts. No antenna on every single tall building.
  const lip=Math.min(.37,w*.08,d*.08)
  rim(w-.33,d-.33,h,w-.33,d-.33,h+.47,lip,lintel)
  rim(w-.33,d-.33,h+.47,w-.75,d-.75,h+.47,lip,stone)
  rim(w-.75,d-.75,h+.47,w-.75,d-.75,h,lip,16)
  const houseW=w*(modern?.59:.37),houseD=d*(s===5?.24:.33),pX=(variant%2?1:-1)*w*.092,pZ=-.115*d
  const lift=1.1+(variant%6)*.28
  box(h,houseW,houseD,lift,modern?16:15,pX,pZ)
  box(h+lift,houseW+.31,houseD+.29,.17,14,pX,pZ)
  for(let j=0;j<Math.floor(lift/.48);j++){
   const ry=h+.18+j*.46
   for(const f of [-1,1]){
    const p=views[f===1?0:2],u=pX*f,v=pZ*f+houseD/2+.075
    face(p,u-houseW*.42,u+houseW*.42,ry,ry+.16,v,6)
   }
  }
  function drum(y,t,u,v,r,R,n,m){
   const ring=(h,r)=>Array.from({length:n},(_,j)=>{
    const a=j*Math.PI*2/n
    return [x+u+r*Math.cos(a),h,z+v+r*Math.sin(a)]
   })
   const a=ring(y,r),b=ring(t,R)
   for(let j=0;j<n;j++){
    const k=(j+1)%n
    if(R===0)F([a[j],a[k],b[j]],m)
    else F([a[j],a[k],b[k],b[j]],m)
   }
   if(R)F(b.reverse(),m)
  }
  if(s===5||!modern&&w>=8&&d>=10&&variant%2===1){
   // Timber roof tank on a steel cradle. Full footprint stays on the lot.
   const u=.182*w,v=.246*d,r=Math.min(w*.133,d*.117,1.46)
   for(const i of [-1,1])for(const j of [-1,1])box(h,.18,.18,1.58,6,u+i*r*.63,v+j*r*.63)
   box(h+1.58,r*2.02,r*2.02,.24,16,u,v)
   drum(h+1.82,h+1.82+2*r,u,v,r,r,12,15)
   drum(h+1.82+2*r,h+1.82+r*2.69,u,v,1.14*r,0,12,6)
   for(const f of [.48,1.53])drum(h+1.82+r*f,h+1.95+r*f,u,v,r+.05,r+.05,12,6)
   // Paired flue stacks, a stone coping and clay chimney pots sit
   // across the service court from the roof tank.
   const bx=-w*.288,bz=d*.232
   box(h,1.64,1.02,2.47,34,bx,bz)
   box(h+2.47,1.84,1.21,.23,14,bx,bz)
   for(const j of [-1,1]){
    drum(h+2.70,h+3.13,bx+j*.37,bz,.228,.221,8,15)
    drum(h+3.13,h+3.29,bx+j*.37,bz,.27,.27,8,6)
   }
  }else{
   // Scale plant to the available setback and separate intake from exhaust.
   const layout=Math.abs(x+3*z+s)%4
   const n=w>9&&layout===0?3:2,span=Math.min(2.06,w*.71/n,d*.219)
   const v=d*.243
   if(layout===2&&w>6&&d>6){
    // Long screened cooling gallery with short return grilles and raised end caps.
    const L=w*.68,D=d*.185
    box(h,L,D,.86,6,0,v)
    for(let j=0;j<5;j++)box(h+.86,L*.112,D+.05,.091,16,L*(j-2)*.193,v)
    for(let sign of [-1,1]){
     box(h,L*.065,D+.11,1.02,14,sign*L*.477,v)
     for(let j=0;j<3;j++)box(h+.21+j*.241,L*.898,.102,.089,7,0,v+sign*D*.5)
    }
   }else for(let j=0;j<n;j++){
    const u=(j-(n-1)/2)*span*1.08+(w>8&&layout===1?w*.11:0)
    if(layout===3&&j===0){
     box(h,span,span,.48,16,u,v)
     drum(h+.48,h+1.28,u,v,span*.43,span*.32,12,14)
     drum(h+1.28,h+1.38,u,v,span*.36,span*.35,12,6)
     continue
    }
    box(h,span*.97,span,.47,16,u,v)
    box(h+.47,span,span,.21,14,u,v)
    drum(h+.68,h+.83,u,v,span*.4,span*.38,8,6)
    if(span>1.5)drum(h+.83,h+.93,u,v,span*.127,span*.103,8,14)
   }
   if(d>7)box(h,.41,d*.22,.32,16,pX,d*.069)
   if(w>7.5&&d>7.5&&layout!==1){
    // Offset a pair of short extraction cowls to one side of a roof
    // lantern, without occupying the full width of the plant room.
    const a=h+lift+.17,b=pX-houseW*.075
    if(layout===2){
     box(a,houseW*.81,houseD*.74,.34,6,pX,pZ)
     for(let j=-2;j<=2;j++)box(a+.34,houseW*.111,houseD*.68,.109,16,pX+j*houseW*.156,pZ)
    }else for(const j of [-1,1]){
     const u=b+j*houseW*.211
     drum(a,a+.42,u,pZ,.343,.33,8,6)
     drum(a+.42,a+.64,u,pZ,.44,.389,8,7)
    }
    const bx=x+(pX>0?-1:1)*w*.329,bz=z-d*.135
    B(bx,bz,w*.123,d*.208,.37,6,h)
    for(const j of [-1,1]){
     const a=bx+j*w*.07,b=bz-d*.11,c=bz+d*.11
     F([[a,h+.37,b],[a,h+.37,c],[bx,h+.78,c],[bx,h+.78,b]],16)
    }
    for(const v of [bz-d*.11,bz+d*.11])F([[bx-w*.07,h+.37,v],[bx+w*.07,h+.37,v],[bx,h+.78,v]],14)
   }
  }
  if(H>65&&s!==3&&variant%3!==0){
   const a=h+lift+.17
   box(a,.234,.234,5.4,7,pX,pZ)
   box(a+5.4,.157,.157,2.62,6,pX,pZ)
   box(a+8.02,.28,.28,.38,10,pX,pZ)
  }
 }
}

