import * as T from 'three'
import {lots} from './district.js'
import {mat,tex,glow} from './kit.js'
import {dress} from './surfaces.js'

// Five buildings west of Fifth Avenue in a single row. Keep the relative
// storefront pitches, back courts and measured heights; compress lot depth.
// All positions below are in the island frame. No global random state.
export function sampleBlock(parent){
 const group=new T.Group(); group.name='Garment lofts · W 32nd St';parent.add(group)
 const signs=['SULLIVAN   &   CO.', 'BOOKS', 'R I V E R   H O U S E', 'FULTON    CAFE', 'DELI']
 const awnings=[0x2b4940,0x583433,0x352f2e,0x853726,0x264747]
 // Reserve one sixth of the same atlas for double-sided projecting shop signs.
 const sign=tex(1536,640,c=>{
   const w=1280
   for(let i=0;i<5;i++){
     const y=i*128
     c.fillStyle='#'+awnings[i].toString(16);c.fillRect(0,y,w+256,128)
     c.strokeStyle='#bc9c62';c.lineWidth=4;c.strokeRect(8,y+7,w-16,114)
     c.fillStyle='#f6d39a';c.textAlign='center';c.textBaseline='middle'
     c.font='bold 85px Georgia, serif';c.fillText(signs[i],w*.5,y+67,w*.84)
     c.strokeRect(w+72,y+8,112,112)
     c.font='bold 86px Georgia, serif';c.fillText(signs[i][0],w+128,y+68,96)
   }
 })
 const paint=mat(0xffffff,.06,.81),lime=mat(0xffffff,.04,.74)
 dress(paint,'brick');dress(lime,'concrete')
 // The scans already contain dark base colour. Calibrate their linear RGB
 // before applying the hand-picked masonry tints baked into the vertices.
 paint.color.setRGB(4.9,6.3,6.8);lime.color.setRGB(2.94,3.32,4.28)
 const steel=mat(0xffffff,.64,.39),enamel=mat(0xffffff,.12,.69)
 const glass=mat(0xffffff,.49,.288)
 const lit=glow(mat(0xffffff,.32,.31,{emissive:0xffbb72}),.78)
 const lamp=glow(mat(0xffffff,.20,.41,{emissive:0xffca77}),1.9)
 // Different colour temperatures, drawn shades and dark furniture silhouettes
 // break up the light from the rear of the same recessed loft bay.
 lit.onBeforeCompile=s=>{
   s.vertexShader='varying vec3 bay;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbay=position;')
   s.fragmentShader='varying vec3 bay;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`
     #include <emissivemap_fragment>
     float seed=vColor.r;
     float blend=fract(seed*27.);
     float shade=fract(bay.x*1.39+floor(bay.y*.54)*.76);
     float back=.54+.46*smoothstep(.12,.46,shade);
     totalEmissiveRadiance*=mix(vec3(.95,.78,.56),vec3(.95,1.19,1.5),blend)*(.41+1.06*seed)*back;
   `)
 }
 const board=glow(mat(0xffffff,.23,.52,{map:sign,emissiveMap:sign,emissive:0xffc180}),.56)
 const bins=new Map()

 const rgb=new T.Color()
 function face(m,color,a,b,c,d,uv){
   let out=bins.get(m)
   if(!out){out={p:[],c:[],uv:[],i:[]};bins.set(m,out)}
   const n=out.p.length/3
   rgb.setHex(color)
   const u=Math.abs(a[0]-b[0])>Math.abs(a[2]-b[2])?0:2
   const v=Math.abs(a[1]-c[1])>.0001?1:2-u
   const repeat=m===paint?2.18:5.4
   let j=0
   for(let p of d?[a,b,c,d]:[a,b,c]){
     out.p.push(...p);out.c.push(rgb.r,rgb.g,rgb.b)
     if(uv)out.uv.push(...uv[j++]);else out.uv.push(p[u]/repeat,p[v]/repeat)
   }
   out.i.push(n,n+1,n+2)
   if(d)out.i.push(n,n+2,n+3)
 }
 // Axis-aligned batch, planar quads share vertices but keep hard normals.
 function box(m,t,x,y,z,w,h,d){
   const a=x-w/2,b=x+w/2,l=z-d/2,r=z+d/2,Y=y+h
   face(m,t,[a,y,r],[b,y,r],[b,Y,r],[a,Y,r])
   face(m,t,[b,y,l],[a,y,l],[a,Y,l],[b,Y,l])
   face(m,t,[a,y,l],[a,y,r],[a,Y,r],[a,Y,l])
   face(m,t,[b,y,r],[b,y,l],[b,Y,l],[b,Y,r])
   face(m,t,[a,Y,r],[b,Y,r],[b,Y,l],[a,Y,l])
   face(m,t,[a,y,l],[b,y,l],[b,y,r],[a,y,r])
 }
 const iron=0x383632,bronze=0xa7824b,gray=0x82796a,sill=0xd0bfa2
 let seed=207
 const rand=()=>((seed=Math.imul(seed,16807)>>>0)/4294967296)
 for(let i=0;i<lots.length;i++){
   const q=lots[i],x=q.x*.7-38,z=q.z*.47+41,h=q.h*.49
   const w=q.w*.7-.27,d=q.d*.47
   const roof=4+h,Y=roof-.42,loft=i===2,limestone=i===3
   const color=[0xad6c52,0xbca184,0x795142,0xcebca1,0x915e45][i]
   const edge=[0xc89e79,0xcca57b,0xbc9770,0xd1bd9e,0xdbbb96][i]
   const wall=limestone?lime:paint
   const r=q.ring.map(([a,b])=>[x+a*w/q.w,z+b*.47])
   const contour=r.map(([u,v])=>new T.Vector2(u,v))
   const triangles=T.ShapeUtils.triangulateShape(contour,[])
   // Extrude actual municipal roof ring, narrowing the load-bearing core to
   // leave room for reveal depth and a separate ground-floor retail interior.
   for(let j=0;j<r.length;j++){
     const p=r[j],b=r[(j+1)%r.length]
     const vertex=(p,y)=>[p[0],y,p[1]]
     face(lime,gray,vertex(p,Y),vertex(p,roof),vertex(b,roof),vertex(b,Y))
     const inside=(p,y)=>[x+(p[0]-x)*(1-.48/w),y,z+(p[1]-z)*(1-2.25/d)]
     face(enamel,0x312827,inside(p,4),inside(p,Y),inside(b,Y),inside(b,4))
   }
   for(let tri of triangles)face(lime,0x595552,...tri.map(n=>[r[n][0],roof,r[n][1]]))
   // Parapet cap, roof access, flashing, vent boxes and chimney stacks.
   for(let k of [-1,1]){
     box(lime,gray,x,roof,z+k*(d/2-.12),w,.39,.21)
     box(lime,gray,x+k*(w/2-.11),roof,z,.21,.39,d-.34)
     box(steel,0x787579,x,roof+.39,z+k*(d/2-.12),w+.05,.055,.26)
     box(steel,0x787579,x+k*(w/2-.11),roof+.39,z,.26,.055,d-.38)
   }
   const head=x-w*.21
   box(wall,color,head,roof,z-d*.195,w*.37,1.28,2.8)
   box(steel,iron,head,roof+1.28,z-d*.195,w*.37+.25,.14,3.05)
   // Keep the access footprint; return the flashing, side ventilation and wired-glass exit.
   const exit=z-d*.195+1.4,stair=w*.37
   const roofBox=(m,c,u,y,f,W,H,D)=>box(m,c,head+u,roof+y,exit+f,W,H,D)
   roofBox(steel,0x52504b,0,.02,.04,.69,1.08,.10)
   roofBox(steel,iron,0,1.09,.087,.86,.089,.22)
   roofBox(lime,gray,0,0,.19,.97,.084,.41)
   roofBox(steel,bronze,.19,.399,.131,.144,.052,.085)
   roofBox(glass,0x899597,0,.597,.111,.415,.394,.055)
   for(const s of [-1,1]){
     roofBox(steel,0x77766d,s*.362,.047,.08,.079,1.05,.144)
     roofBox(steel,iron,s*stair*.5,.4,-1.57,.084,.572,.96)
     for(const y of [.49,.65,.81])roofBox(steel,gray,s*(stair*.5+.055),y,-1.57,.105,.074,.84)
     roofBox(steel,gray,0,1.389,-1.4+s*1.495,stair+.274,.091,.097)
   }
   if(i===4||loft||i===0){
     const axis=head+stair*.184,V=exit-1.87
     const point=(j,r,H)=>[axis+r*Math.cos(j*Math.PI/6),roof+H,V+r*Math.sin(j*Math.PI/6)]
     for(let j=0;j<12;j++){
       for(const [h,r,t,s,finish] of [[1.415,.399,1.567,.315,iron],[1.56,.245,1.988,.245,gray],[1.988,.245,2.076,.245,iron],[2.076,.41,2.19,.305,gray]])
         face(steel,finish,point(j,r,h),point(j,s,t),point(j+1,s,t),point(j+1,r,h))
       face(steel,0x87857b,point(j,.305,2.19),point(0,0,2.245),point(j+1,.305,2.19))
     }
   }
   for(let j=0;j<1+(i%2);j++){
     const u=x+w*.22,v=z-2.3+j*1.94
     box(steel,0x9a9c96,u,roof,v,1.15,.81,1.52)
     box(steel,iron,u,roof+.81,v,.982,.038,1.24)
     for(let l=-2;l<=2;l++)box(steel,gray,u,roof+.85,v+l*.22,.968,.04,.063)
     box(steel,0x656862,u,roof+.636,v,1.199,.088,1.58)
     box(steel,iron,u,roof+.109,v+.766,.879,.428,.047)
     for(const y of [.18,.313,.446])box(steel,gray,u,roof+y,v+.811,.87,.063,.064)
     for(const s of [-1,1])box(steel,iron,u+s*.582,roof+.062,v,.043,.53,.106)
   }
   for(let k of [-1,1]){
     const u=x+k*(w*.5-.44),v=z+d*.26
     box(paint,color,u,roof,v,.47,1.25,.62)
     box(lime,sill,u,roof+1.25,v,.59,.12,.77)
     box(steel,iron,u,roof+1.37,v,.33,.31,.38)
   }
   if(i===2||i===0){
     const X=x+.06*w,Z=z+d*.16
     for(let k of [-1,1])for(let l of [-1,1])box(steel,iron,X+k*.82,roof,Z+l*.82,.11,1.48,.11)
     box(steel,iron,X,roof+1.24,Z,2.16,.15,2.16)
     for(const k of [-1,1]){
       const z0=Z+k*.82
       for(const a of [-1,1]){
         const u=X+.82*a,v=X-.82*a
         face(steel,iron,[u,roof,z0],[v,roof+1.16,z0],[v,roof+1.27,z0],[u,roof+.11,z0])
       }
     }
     const point=(a,rad,H)=>[X+Math.cos(Math.PI*a/8)*rad,roof+H,Z+Math.sin(Math.PI*a/8)*rad]
     for(let a=0;a<16;a++){
       const side=(y,t,r,m,c)=>face(m,c,point(a,r,y),point(a,r,y+t),point(a+1,r,y+t),point(a+1,r,y))
       side(1.35,2.13,1.24,enamel,a%2?0x734b32:0x805d44)
       for(let y of [1.34,1.69,2.58,3.27,3.46])side(y,.083,1.27,steel,iron)
       face(steel,0x635e59,point(a,1.42,3.49),point(0,0,4.2),point(a+1,1.42,3.49))
     }
     const access=X+1.46
     for(const k of [-1,1]){
       const p=Z+k*.287
       box(steel,iron,access,roof,p,.086,3.79,.084)
       for(const y of [.76,1.61,3.29])box(steel,gray,X+1.238,roof+y,p,.516,.084,.097)
     }
     for(let j=0;j<10;j++)box(steel,iron,access,roof+.201+j*.368,Z,.085,.078,.559)
   }
   // Wire-glass roof lights over the loft stairs. Alternate the glazing
   // with standing seams, closing the gables and the shaded plinth.
   if(loft||limestone||i===1){
     const u=x+(loft?-w*.29:0),v=z+d*.213,span=loft?3.6:2.51
     const eave=roof+.33,ridge=eave+.52
     box(steel,0x555252,u,roof,v,span+.1,.33,2.02)
     for(const s of [-1,1]){
       const end=u+s*span/2
       face(steel,gray,[end,eave,v-1],[end,ridge,v],[end,eave,v+1])
       const sheet=(a,b,dy,m,t)=>face(m,t,[a,eave+dy,v+s],[b,eave+dy,v+s],[b,ridge+dy,v],[a,ridge+dy,v])
       sheet(u-span/2,u+span/2,0,glass,s>0?0x58686b:0x374957)
       for(let j=0;j<=5;j++){
         const a=u+span*(j*.2-.5)
         sheet(a-.052,a+.052,.023,steel,iron)
       }
     }
     box(steel,gray,u,ridge-.03,v,span+.14,.103,.126)
   }
   if(loft||i===0||limestone){
     const u=x+.22*w,v=z-2.3
     box(steel,0x716f68,u-.37,roof+.15,v-1.03,1.16,.41,.6)
     box(steel,0x948d7e,x+.022*w,roof+.15,v-1.03,.31*w,.41,.6)
     for(const k of [-1,0,1])box(steel,0x564f43,x+w*(.046+.063*k),roof+.137,v-1.03,.095,.46,.647)
   }
   const floors=[5,2,9,9,3][i],pitch=(Y-7.31)/floors
   for(let f of [1,-1]){
     const front=z+f*(d*.5-.06),bays=[5,2,6,5,2][i]
     const span=(w-.56)/bays
     const B=(m,c,u,y,t,W,H,D)=>box(m,c,u,y,front+f*t,W,H,D)
     const panel=(m,c,l,y,s,t,depth)=>face(m,c,[l,y,front+f*depth],[l+s,y,front+f*depth],[l+s,y+t,front+f*depth],[l,y+t,front+f*depth])
     // Solid return and top ledge without hidden backs or bottoms.
     const ledge=(m,c,u,y,t,W,H,D)=>{
       const a=u-W*.5,b=u+W*.5,p=front+f*t,q=p-f*D
       panel(m,c,a,y,W,H,t)
       face(m,c,[a,y+H,p],[b,y+H,p],[b,y+H,q],[a,y+H,q])
       for(const e of [a,b])face(m,c,[e,y,p],[e,y,q],[e,y+H,q],[e,y+H,p])
     }
     // Deep shop bays. Shelves and pendant fixtures are set behind the frame.
     B(lime,gray,x,4,-.45,w,.14,1.3)
     B(steel,iron,x,6.61,-.39,w,.21,1.46)
     B(lime,sill,x,7.08,.01,w+.12,.23,.66)
     B(steel,iron,x,6.84,0,w,.26,.42)
     const storefronts=Math.max(2,Math.round(w/2.52)),width=(w-.44)/storefronts
     for(let j=0;j<storefronts;j++){
       const u=x+width*(j-(storefronts-1)/2),door=j===Math.floor(storefronts*.43)
       // Separate the working courts from the glazed retail frontage.
       if(f<0){
         const service=j===(i%2?storefronts-1:0),bay=width-.168
         B(wall,color,u,4.14,-.53,width,2.47,.57)
         B(lime,edge,u+width*.5-.07,4.14,-.118,.166,2.47,.571)
         B(steel,iron,u,4.14,-.153,bay,2.21,.215)
         B(steel,gray,u,6.347,-.067,bay+.083,.197,.366)
         if(service){
           B(enamel,awnings[i],u,4.14,-.04,bay*.723,2.105,.084)
           panel(glass,0x59666b,u-bay*.286,5.107,bay*.572,.84,.015)
           B(steel,bronze,u+bay*.22,4.826,.038,.144,.064,.121)
           B(steel,iron,u,5.083,.052,.073,.904,.092)
           B(steel,iron,u,6.272,.202,bay,.137,.698)
           B(lamp,0xf2d3a2,u,6.154,.292,.54,.117,.163)
           B(lime,gray,u,3.969,.211,bay,.169,.541)
         }else{
           panel(enamel,i%2?0x636863:0x5a6267,u-bay*.455,4.161,bay*.91,2.123,-.02)
           for(let k=0;k<8;k++){
             const y=4.274+k*.244
             if(k===5){
               panel(glass,0x263443,u-bay*.4,y,bay*.8,.204,.007)
               panel(steel,gray,u-.041,y,.082,.21,.026)
             }else panel(steel,0x424847,u-bay*.453,y,bay*.906,.051,.008)
           }
           B(steel,iron,u,4.14,.037,bay,.108,.149)
           B(lime,gray,u,3.958,.302,bay,.178,.759)
         }
         // Preserve curtain seeds of all subsequent elevations.
         if(!door)for(let n=0;n<4;n++)rand()
         continue
       }
       panel(enamel,0x473832,u-width*.5,4.14,width,2.47,-.956)
       panel(lit,loft?0x885d40:0x694432,u-width*.405,4.64,width*.81,1.52,-.89)
       B(steel,iron,u+width*.5-.04,4.13,-.44,.15,2.58,1.13)
       B(steel,bronze,u+width*.5-.04,4.2,.16,.049,2.42,.057)
       B(steel,iron,u,6.04,.06,width,.093,.12)
       B(steel,iron,u,4.15,.06,.07,1.95,.12)
       if(door){
         B(enamel,0x302c29,u,4.16,-.18,width-.18,1.84,.14)
         for(const s of [-1,1]){
           const center=u+s*width*.228
           panel(glass,0x3c505b,center-width*.19,4.49,width*.38,1.39,-.075)
           ledge(steel,bronze,center,4.26,-.021,width*.405,.145,.086)
           B(steel,bronze,u+s*.127,4.73,.104,.061,.555,.082)
           for(const y of [4.735,5.2])B(steel,bronze,u+s*.127,y,.01,.081,.073,.18)
         }
         B(lime,gray,u,4,.32,width,.13,.53)
         if(f>0){
           B(lime,sill,u,3.986,.694,width+.09,.075,.23)
           ledge(steel,bronze,u,5.93,.169,width-.07,.101,.22)
           panel(glass,0x514638,u-width*.45,6.138,width*.9,.357,-.07)
           for(const side of [-1,1])panel(steel,bronze,u+side*width*.21-.037,6.11,.074,.412,.05)
         }
       }else{
         B(steel,0x423c38,u,4.14,-.038,width,.34,.33)
         B(steel,bronze,u,4.46,.13,width,.052,.09)
         B(steel,iron,u,5.19,-.58,width-.12,.062,.39)
         // Preserve the existing four draws per bay. The two display levels use
         // those same heights to vary the books, boxes and cafe canisters.
         for(let k=0;k<4;k++){
           const shade=[0x7c4536,0x49636b,0xad8257,0x696e50][(k+i+j)%4]
           const H=.16+rand()*.22,U=u+width*(k-1.5)*.178
           if(f>0&&loft&&(j+k)%4===1){
             ledge(enamel,shade,U,5.255,-.416,.337,.089,.235)
             ledge(enamel,sill,U+.025,5.344,-.434,.276,.087,.224)
           }else if(f<0||i===1||(k+j+i)%5!==0){
             ledge(enamel,shade,U,5.255,-.427,i===1?.152:.228,H,.226)
           }
           if(f>0&&loft&&(j+k)%2===0){
             ledge(enamel,0x7d5839,U,4.552,-.39,width*.302,.122,.257)
             ledge(enamel,k?0xc39a6a:0x52615d,U,4.674,-.439,width*.237,H*.88,.207)
           }
           if(f>0&&i===1){
             ledge(enamel,shade,U,4.554,-.332,.253,.26+H*.49,.225)
             panel(enamel,sill,U-.088,4.776,.176,.063,-.311)
           }
         }
         if(f>0){
           ledge(steel,iron,u,4.472,-.208,width-.13,.081,.53)
           ledge(steel,bronze,u,4.181,.168,width-.092,.093,.09)
           if(limestone||i===4){
             ledge(enamel,i===4?0x556745:0x7b553a,u,4.554,-.28,width*.68,.212,.38)
             ledge(lime,sill,u,4.759,-.24,width*.704,.084,.434)
             for(const s of [-1,1])ledge(enamel,0xe2c49a,u+s*.29,4.85,-.34,.185,.145,.16)
           }
         }
         B(steel,iron,u,6.25,-.47,.067,.37,.067)
         B(lamp,0xffdda1,u,6.11,-.47,.27,.15,.22)
         if(f>0)B(steel,bronze,u,6.248,-.47,.41,.085,.339)
       }
     }
     for(let k of [-1,1]){
       const u=x+k*(w/2-.17)
       B(lime,edge,u,4,-.34,.37,3.14,1.49)
       B(lime,sill,u,4.12,.04,.46,.32,.94)
       B(lime,sill,u,6.42,.09,.44,.14,.86)
     }
     if(f===1){
       const length=Math.min(w-.54,loft?7.65:5.35),v=front+.34
       const low=1-(i+1)/5+.004,high=1-i/5-.004
       // A separate enamel face sits proud of the transom, avoiding the
       // original coincident face at front + .34 during camera motion.
       const signZ=front+.431
       B(steel,iron,x,6.522,.302,length+.108,.553,.176)
       face(board,0xffffff,[x-length/2,6.54,signZ],[x+length/2,6.54,signZ],[x+length/2,7.06,signZ],[x-length/2,7.06,signZ],[[.002,low],[.831,low],[.831,high],[.002,high]])
       for(let k of [-1,1])B(steel,bronze,x,6.785+k*.27,.398,length+.107,.055,.141)
       // Metal bracket on the corner pier, carrying a two-sided enamel sign.
       // Readable down the street, not just when facing the storefront.
       if(i!==1&&i!==4){
         const U=x+w*.5-.151
         B(steel,iron,U,6.793,.896,.131,.126,1.56)
         B(steel,bronze,U,6.54,.357,.179,.461,.24)
         face(steel,iron,[U,6.419,front+.31],[U,6.781,front+1.16],[U,6.781,front+1.34],[U,6.334,front+.31])
         B(enamel,awnings[i],U,5.824,1.221,.128,.929,.854)
         for(const s of [-1,1]){
           const a=U+s*.072,b=front+1.221+.401*s,r=front+1.221-.401*s
           face(board,0xffffff,[a,5.88,b],[a,5.88,r],[a,6.687,r],[a,6.687,b],
             [[.877,low],[.957,low],[.957,high],[.877,high]])
         }
         for(const y of [5.818,6.705])B(steel,bronze,U,y,1.221,.177,.076,.904)
       }
       if(loft){
         // Deep glass entrance marquee with a copper fascia, sloping ties
         // and two downlights, aligned with the recessed entrance.
         const U=x+width*(Math.floor(storefronts*.43)-(storefronts-1)/2)
         const r=width*.594
         B(glass,0x605347,U,6.12,.898,r*2,.104,1.625)
         B(steel,bronze,U,6.074,1.686,r*2+.192,.164,.131)
         for(const s of [-1,1]){
           const p=U+s*r
           B(steel,iron,p,6.096,.894,.118,.145,1.618)
           face(steel,bronze,[p,6.19,front+1.59],[p,6.41,front+.157],[p,6.493,front+.157],[p,6.273,front+1.59])
           B(lamp,0xffdda1,U+s*.76,6.023,1.26,.212,.124,.217)
         }
       }
       if(!loft)for(let j=0;j<storefronts;j++){
         const u=x+width*(j-(storefronts-1)/2),l=u-width*.486,r=u+width*.486
         face(enamel,awnings[i],[l,6.16,v+.82],[r,6.16,v+.82],[r,6.48,v-.17],[l,6.48,v-.17])
         B(enamel,awnings[i],u,5.91,1.15,width*.97,.26,.055)
         panel(enamel,0xeacea0,l,5.955,r-l,.053,1.19)
         for(const p of [l,r])face(enamel,awnings[i],[p,6.16,v+.82],[p,6.48,v-.17],[p,6.09,v-.17])
         if(i===1||i===4)for(let k=0;k<3;k++){
           const a=l+(k+.14)*(r-l)/3,b=a+(r-l)*.112
           face(enamel,0xcab694,[a,6.174,v+.82],[b,6.174,v+.82],[b,6.494,v-.17],[a,6.494,v-.17])
         }
       }
     }

     // Independent piers and spandrels leave real openings, not dark decals.
     const frame=loft?.35:limestone?.31:.27
     for(let j=0;j<=bays;j++){
       const u=x+(j-bays*.5)*span
       B(wall,color,u,7.31,-.235,frame,Y-7.31,.5)
       if(loft||limestone){
         const main=loft?j%2===0:j===0||j===bays||j===1||j===bays-1
         const sandstone=loft?0xb78e69:0xcab395
         if(f<0||!main)B(lime,edge,u,7.36,.045,.145,Y-7.36,.17)
         else{
           B(lime,sandstone,u,7.33,.122,frame+.09,Y-7.49,.33)
           B(lime,edge,u,7.57,.301,frame-.12,Y-8.19,.11)
           for(const y of [7.31,7.31+pitch*2,Y-.52]){
             B(lime,sandstone,u,y,.149,frame+.24,.22,.52)
             B(lime,sill,u,y+.22,.18,frame+.32,.094,.54)
           }
         }
       }
     }
     for(let k of [-1,1]){
       B(wall,color,x+k*(w/2-.14),7.31,-.39,.28,Y-7.31,.91)
       if(f>0)for(let y=7.31;y<Y-.44;y+=.52)B(lime,edge,x+k*(w/2-.155),y,.08,.3,.487,.21)
     }
     for(let j=0;j<floors;j++){
       const bottom=7.31+pitch*j,wh=pitch*(loft?.718:.64),a=bottom+(pitch-wh)*.49
       B(wall,color,x,bottom,-.25,w,a-bottom,.5)
       B(wall,color,x,a+wh,-.25,w,bottom+pitch-a-wh,.5)
       if(limestone||j===0)B(lime,edge,x,bottom,.02,w,.09,.26)
       if(f>0&&(j===2||j===floors-1)&&floors>3){
         B(lime,edge,x,bottom-.16,.089,w+.038,.186,.498)
         B(steel,iron,x,bottom-.218,.064,w+.018,.066,.43)
         B(lime,sill,x,bottom+.026,.112,w+.065,.077,.58)
       }
       for(let k=0;k<bays;k++){
         const u=x+(k-(bays-1)*.5)*span,l=u-(span-frame)*.5,bw=span-frame
         // Window frames, alternating curtains, raised keys and lintels.
         const on=rand()<(loft?.31:.24)
         const pane=on?lit:glass
         const tone=on?[0x765332,0x9d7750,0xc39463,0xd6a667][(j*5+k*3+i)%4]:[0x31424e,0x4f5d60,0x243843,0x364955][Math.floor(rand()*4)]
         // Separate recessed glazing from rolled-steel framing. Slightly
         // irregular glass normals catch different parts of the studio.
         const variant=(i*31+j*7+k*13)%11
         const depth=f<0?-.27:on?-.475:-.33
         const warp=on?0:Math.sin(variant*2.1)*.027
         const near=front+f*depth,far=front+f*(depth+warp)
         face(pane,tone,[l,a,near],[l+bw,a,near],[l+bw,a+wh,far],[l,a+wh,far])
         if(f>0&&on){
           const side=variant%2?l:l+bw-.195
           panel(enamel,0x64503d,side,a,.195,wh,-.393)
           if(variant<6){
             panel(enamel,0x453b32,l+.11,a,bw*.46,wh*.21,-.374)
             panel(enamel,0x534333,l+.34,a+wh*.21,.25,wh*.176,-.36)
           }
         }
         if(rand()<.56){
           let blind=wh*(.14+rand()*.48)
           panel(enamel,on?0x926945:variant%2?0x8f887b:0x61594e,l,a+wh-blind,bw,blind,-.25)
         }
         const split=wh*(loft?.646:limestone?.55:.48)
         panel(steel,iron,l,a+split,bw,.076,-.185)
         if(f>0){
           const y=a+split+.076
           face(steel,0x6b6254,[l,y,front-.19],[l+bw,y,front-.19],[l+bw,y,front-.301],[l,y,front-.301])
           // Sloped cast-stone reveals: angle and shadow remain visible
           // when viewed obliquely. The loft gets deep bronze returns.
           for(const s of [-1,1]){
             const edge=u+s*bw*.5,back=edge-s*.08
             face(loft?steel:lime,loft?0x625345:0xa79277,[edge,a,front+.02],[back,a,front-.168],[back,a+wh,front-.168],[edge,a+wh,front+.02])
           }
         }
         panel(steel,iron,l,a+wh-.067,bw,.067,-.18)
         for(let b of [0,1])panel(steel,iron,l+(bw-.065)*b,a,.065,wh,-.165)
         if(loft||limestone||i===1)for(let m=1;m<=(loft?2:1);m++)panel(steel,iron,l+bw*m/(loft?3:2)-.034,a,.068,wh,-.17)
         B(lime,edge,u,a-.092,-.01,bw+.15,.105,.48)
         if(f>0&&limestone&&j>0&&j!==2&&j!==floors-1){
           panel(lime,0x998772,l+.018,bottom-.17,bw-.036,.337,.045)
           B(lime,0xbcaa92,u,bottom-.12,.096,bw-.164,.241,.132)
         }
         if(f>0&&((loft&&(j===floors-1||j===1))||(i===0&&j===floors-1)||i===1&&j===1)){
           // Segmental lintels. Each wedge has an exposed curved soffit
           // and a raised centre key rather than a painted arch.
           const point=(m,outer,z)=>[l-.037+(bw+.074)*m/7,a+wh-.121+.224*Math.sin(Math.PI*m/7)+outer,z+front]
           for(let m=0;m<7;m++){
             const key=m===3,t=key?.22:.157,depth=key?.283:.171
             const a0=point(m,0,depth),b0=point(m+1,0,depth)
             face(lime,key?sill:m%2?edge:0xae8b69,a0,b0,point(m+1,t,depth),point(m,t,depth))
             face(lime,0x907657,a0,point(m,0,-.18),point(m+1,0,-.18),b0)
             face(lime,edge,point(m,t,depth),point(m+1,t,depth),point(m+1,t,.001),point(m,t,.001))
           }
         }else if(f>0&&!loft&&j===floors-1){
           B(lime,sill,u,a+wh,.03,bw+.12,.121,.31)
           B(lime,edge,u,a+wh-.061,.12,.226,.24,.23)
         }
         if(f>0&&j%4===2&&k===1&&!loft){
           B(steel,0xb9b2a7,u,a,.12,.76,.344,.53)
           for(let m=0;m<2;m++)panel(steel,iron,u-.31,a+.072+.132*m,.62,.069,.398)
         }
       }
     }
     B(lime,edge,x,Y-.18,.018,w+.055,.19,.42)
     B(steel,iron,x,Y+.02,.107,w+.066,.14,.45)
     for(let j=0;j<bays*3;j++)ledge(lime,sill,x+((j+.5)/(bays*3)-.5)*w,Y+.16,.339,.152,.18,.36)
     B(lime,edge,x,Y+.34,.115,w+.078,.13,.57)
     if(f>0&&(loft||limestone)){
       // Corbelled parapet and cornice on the two taller commercial buildings.
       B(lime,edge,x,Y+.474,.194,w+.19,.123,.75)
       B(steel,gray,x,Y+.601,.196,w+.21,.087,.797)
       for(let k=0;k<=bays;k++){
         const p=x+(k-bays*.5)*span
         ledge(lime,edge,p,Y-.52,.44,.453,.303,.33)
         ledge(lime,sill,p,Y-.24,.56,.544,.168,.447)
         ledge(steel,bronze,p,Y-.433,.465,.263,.122,.048)
       }
     }
     // Alternating iron stair flights stand clear of the windows.
     if((i===0||i===3||loft)&&f>0){
       const cx=x+(loft?-2*span:i===0?-.64:1.23),width=loft?span*1.44:span*1.58
       const dark=0x2b2926
       const strip=(l,r,h,H,t,thickness,tone)=>{
         const p=front+t
         face(steel,tone,[l,h,p],[r,H,p],[r,H+thickness,p],[l,h+thickness,p])
         face(steel,0x686055,[l,h+thickness,p],[r,H+thickness,p],[r,H+thickness,p-.075],[l,h+thickness,p-.075])
       }
       for(let j=0;j<floors;j++){
         const y=7.5+j*pitch
         // Keep the stair well open. Each run meets a side landing and
         // the narrow catwalk against the windows, not a solid floor above.
         B(steel,dark,cx,y,.244,width,.10,.426)
         B(steel,dark,cx,y,.982,width,.11,.189)
         B(steel,iron,cx,y+.69,1.066,width,.077,.096)
         for(let s of [-1,1]){
           const p=cx+s*width*.393
           B(steel,iron,p,y,.672,width*.213,.094,.434)
           B(steel,iron,cx+s*(width*.5-.038),y+.693,.59,.083,.079,.964)
           const u=p+s*.073
           face(steel,dark,[u,y-.58,front+.11],[u,y,front+.975],[u,y,front+.775],[u,y-.437,front+.11])
           B(steel,iron,u,y-.35,.16,.126,.31,.273)
         }
         for(let k=-3;k<=3;k++)panel(steel,iron,cx+(width-.08)*k/6-.039,y,.078,.708,1.083)
         if(!j){
           // Folded lower ladder held in place above the sidewalk.
           const p=cx-width*.32
           for(const s of [-1,1])B(steel,dark,p+s*.294,y-1.57,1.212,.076,1.74,.116)
           for(let k=0;k<5;k++)B(steel,dark,p,y-1.42+.328*k,1.213,.581,.068,.078)
         }
         if(!j)continue
         const l=cx+(j%2?1:-1)*width*.328,r=2*cx-l
         for(let depth of [.49,.925]){
           strip(l,r,y-pitch,y,depth,.127,dark)
           strip(l,r,y-pitch+.663,y+.663,depth,.076,iron)
           for(const u of [.29,.714]){
             const p=l+(r-l)*u
             panel(steel,iron,p-.036,y-pitch*(1-u)+.09,.072,.589,depth-.023)
           }
         }
         for(let a=1;a<9;a++){
           const p=l+(r-l)*a/9,H=y-pitch*(1-a/9)+.079,b=Math.abs(r-l)/18
           face(steel,0x534e47,[p-b,H,front+.424],[p+b,H,front+.424],[p+b,H,front+.905],[p-b,H,front+.905])
           const lip=p+Math.sign(l-r)*b
           face(steel,dark,[lip,H,front+.424],[lip,H,front+.905],[lip,H-.074,front+.905],[lip,H-.074,front+.424])
         }
       }
     }
   }
   for(let k of [-1,1]){
     // Exposed side returns. Upper floors get side windows only where visible.
     const X=x+k*(w/2-.113),neighbour=lots[i+k]
     const starts=neighbour&&Math.abs(neighbour.x-q.x)-(neighbour.w+q.w)*.5<.35?neighbour.h*.49+4.68:4
     box(lime,edge,X,7.08,z,.373,.23,d-.06)
     // The exposed ends are perforated masonry, avoiding dark raised
     // squares when the viewer moves around to the back of the block.
     const surface=X+.137*k,inside=surface-k*.194
     const left=z-d*.5+.033,right=z+d*.5-.033
     const skin=(m,c,x,a,b,y,top)=>face(m,c,[x,y,a],[x,top,a],[x,top,b],[x,y,b])
     const block=(m,c,a,y,t,w,h,d)=>box(m,c,surface+t*k,y,z+a,d,h,w)
     const slab=(m,c,a,y,t,w,h)=>skin(m,c,surface+t*k,z+a-w/2,z+a+w/2,y,y+h)
     if(starts===4){
       // Full-height street returns only on the two corners and exposed alley faces.
       const opening=(d-2.66)/4
       block(lime,gray,0,3.966,.084,d-.55,.42,.262)
       block(steel,iron,0,6.499,.128,d-.51,.202,.46)
       block(enamel,awnings[i],0,6.632,.177,d-.54,.43,.259)
       block(lime,sill,0,7.069,.148,d-.44,.235,.428)
       for(let b=0;b<=4;b++){
         const u=(b-2)*opening
         block(lime,edge,u,4.19,.163,.263,2.33,.412)
         block(lime,sill,u,4.165,.162,.409,.428,.489)
         block(steel,bronze,u,6.276,.217,.355,.166,.361)
         if(b===4)continue
         const c=u+opening*.5,door=b===(i%2?1:2),W=opening-.243
         slab(steel,iron,c,4.253,.038,W,2.246)
         for(const s of [-1,1]){
           const a=c+s*W*.233
           slab((b+i+s)%3?glass:lit,door?0x354247:0x665142,a,door?4.49:4.79,.087,W*.425,door?1.51:1.21)
           slab(glass,0x5a6462,a,6.115,.089,W*.425,.304)
           if(door)block(steel,bronze,c+s*.112,4.91,.185,.067,.434,.122)
           else if((b+s+i)%2)slab(enamel,0x977658,a,5.71,.108,W*.425,.287)
         }
         block(steel,iron,c,4.32,.092,.079,2.161,.122)
         block(steel,bronze,c,6.019,.124,W,.091,.106)
         if(door){
           block(lime,gray,c,3.97,.353,W,.263,.617)
           block(steel,iron,c,6.119,.528,W+.18,.122,.972)
           block(lamp,0xffdda1,c,6.062,.607,.595,.085,.222)
         }else block(lime,edge,c,4.421,.128,W,.316,.39)
       }
       const a=surface+k*.335,b=z-k*3.16,c=z+k*3.16
       const low=1-(i+1)/5+.005,high=1-i/5-.005
       face(board,0xffffff,[a,6.689,c],[a,6.689,b],[a,7.033,b],[a,7.033,c],[[.003,low],[.83,low],[.83,high],[.003,high]])
       // Cast drainpipe and projecting clamps on the service corner.
       const drain=-d*.5+.829
       block(steel,0x575248,drain,4.068,.177,.153,Y-4.068,.16)
       block(steel,iron,drain,4.068,.188,.231,1.181,.245)
       for(let t=6.46;t<Y;t+=2*pitch)block(steel,gray,drain,t,.135,.278,.11,.314)
     }
     if(starts<Y-.37){
       block(steel,iron,0,Y+.03,.06,d-.32,.133,.226)
       block(lime,edge,0,Y+.285,.081,d-.32,.156,.289)
     }
     let last=4
     for(let row=0;row<floors;row++){
       const y=7.31+row*pitch+.31,top=y+pitch*.61
       if(y<starts)continue
       skin(wall,color,surface,left,right,last,y)
       last=top
       let end=left
       for(let j=-2;j<=2;j++){
         const a=z+j*1.97,l=a-.43,r=a+.43
         skin(wall,color,surface,end,l,y,top)
         end=r
         for(const edge of [l,r])face(wall,color,[surface,y,edge],[inside,y,edge],[inside,top,edge],[surface,top,edge])
         face(lime,gray,[surface,top,l],[surface,top,r],[inside,top,r],[inside,top,l])
         const style=(row*7+j*11+i*3+k+55)%13
         skin(style<3?lit:glass,style<3?0x8d6842:style%3?0x374957:0x24353b,inside,l,r,y,top)
         if(style===1||style>9)skin(enamel,style===1?0xae8955:0x736658,inside+.046*k,l,r,top-pitch*.157,top)
         skin(steel,iron,inside+.077*k,l,r,y+pitch*.32,y+pitch*.32+.081)
         for(let b of [l,r-.058])skin(steel,iron,inside+.091*k,b,b+.058,y,top)
         block(lime,edge,a-z,y-.076,.023,1.045,.113,.214)
         block(lime,limestone?sill:edge,a-z,top-.018,.024,1.039,.129,.146)
         if(style===2&&starts===4){
           block(steel,0xbcb7a8,a-z,y+.037,.129,.658,.308,.498)
           for(let y0 of [.122,.242])slab(steel,iron,a-z,y+y0,.401,.536,.063)
         }
         face(lime,edge,[inside,y,l],[inside,y,r],[surface,y,r],[surface,y,l])
       }
       skin(wall,color,surface,end,right,y,top)
     }
     skin(wall,color,surface,left,right,last,Y)
   }
 }
 for(const [material,out] of bins){
   const geo=new T.BufferGeometry()
   for(let [key,arr,size] of [['position',out.p,3],['color',out.c,3],['uv',out.uv,2]])geo.setAttribute(key,new T.Float32BufferAttribute(arr,size))
   geo.setIndex(out.i);geo.computeVertexNormals()
   material.vertexColors=true;material.side=T.DoubleSide
   const obj=new T.Mesh(geo,material)
   obj.name='West 32nd Street · '+group.children.length
   obj.castShadow=obj.receiveShadow=true;group.add(obj)
 }
 return group
}

