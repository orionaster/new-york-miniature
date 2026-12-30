import {finishes,mat,tex,glow} from './kit.js'

// Signs use one atlas cell per sign. Integer horizontal UV shifts repeat.
const unit=.51, repeat=18*4.1*unit, ySign=6.25, signHeight=.47
for(const [i,[name,ground]] of [['DELI','#25483d'],['COFFEE','#67251f'],['BOOKS','#243041']].entries()){
  const paint=tex(256,64,(c,w,h)=>{
    c.fillStyle=ground;c.fillRect(0,0,w,h)
    c.strokeStyle='#cba971';c.lineWidth=2;c.strokeRect(4,4,w-8,h-8)
    c.textAlign='center';c.textBaseline='middle'
    c.fillStyle='#fae6b6';c.font='bold 41px Georgia,serif'
    c.fillText([...name].join(' '),w*.5,h*.54,w*.85)
  })
  paint.repeat.set(16,repeat/signHeight);paint.offset.y=-ySign/signHeight
  finishes[30+i]=glow(mat(0xffffff,.18,.52,{map:paint,emissiveMap:paint,emissive:0xffc276,emissiveIntensity:0}),.9)
}
finishes[33]=mat(0x272427,.58,.46)
finishes[34]=mat(0x762c24,.04,.84)
finishes[41]=mat(0x405563,.53,.29)
finishes[42]=mat(0x644135,.06,.83)
finishes[43]=mat(0x465b55,.39,.56)

// The projected atlas uses whole bays across a wall and a floor every
// 4.1 × scale. This keeps masonry returns aligned on opposing elevations.
function courses(style,scale,lo,hi){
 const stride=4.1*scale,shape=style===4||style===12?3:style===11||style===13?2:0
 const rows=[]
 for(let k=1;k*stride<hi+.38;k++){
  const upper=(k-15*18/1536)*stride
  const sill=upper-[53,73,58,43][shape]*18*stride/1536
  if(sill>=lo&&upper<hi-.09)rows.push([sill,upper])
 }
 return {rows,ratio:[18,30,22,15][shape]/32}
}
function workshop(box,faces,w,d,style,scale,base,top,frontage,variant){
 const {rows,ratio}=courses(style,scale,base,top)
 const brick=style===13||style===4
 const stone=brick?15:14,flashing=brick?33:6
 for(let k=frontage?0:1;k<4;k++){
  const side=k%2===1,s=k===0||k===1?1:-1
  const length=side?d:w,depth=(side?w:d)*.5
  const pos=(u,y,r)=>side?[s*(depth+r),y,-s*u]:[s*u,y,s*(depth+r)]
  const plane=(m,...pts)=>faces(pts.map(p=>pos(...p)),m)
  const part=(u,y,r,L,H,D,m)=>{
   const [cx,,cz]=pos(u,y,r)
   box(cx,cz,y,side?D:L,side?L:D,H,m)
  }
  const bays=Math.round(length/(scale*2.9)),pitch=length/bays
  const span=pitch*ratio*.5
  const begin=frontage&&!side?8.699:6.355
  // Service door or loading bays on the short ends. Projected limestone
  // reveals mask the windows belonging to the floor above the plinth.
  if(side){
   const center=(variant%3-1)*pitch*.59
   part(0,4.001,.04,length-.02,2.19,.133,stone)
   part(0,6.15,.089,length+.09,.21,.197,flashing)
   part(center,4.038,.115,2.16,2.033,.092,33)
   part(center,4.086,.164,1.819,1.819,.038,variant%2?43:6)
   part(center,5.519,.193,1.514,.294,.058,variant%3?41:8)
   part(center,4.11,.205,.079,1.387,.063,33)
   part(center,4.01,.22,2.28,.113,.324,14)
   for(const sign of [-1,1]){
    part(center+sign*1.059,4.112,.127,.231,1.894,.232,14)
    const u=sign*(length*.5-1.005)
    part(u,4.939,.15,1.026,.704,.119,6)
    for(let j=0;j<3;j++)part(u,5.064+j*.17,.228,.905,.083,.089,33)
   }
  }
  if(side&&frontage){
   const u=(variant%3-1)*pitch*.59
   // Covered service entrance on the end wall with a clerestory, jambs
   // and a short exposed run of rainwater pipe.
   const hood=variant%2?43:33
   part(u,6.04,.46,2.71,.148,.985,hood)
   part(u,6.018,.961,2.761,.095,.074,14)
   part(u,5.965,.568,1.131,.072,.183,8)
   for(let sign of [-1,1]){
    part(u+sign*.72,5.57,.23,.068,.234,.09,33)
    part(u+sign*1.045,5.809,.353,.109,.239,.377,hood)
    part(u+sign*.32,4.877,.237,.048,.33,.068,7)
   }
   const pipe=(variant%2?1:-1)*(length*.5-.185)
   part(pipe,4.069,.201,.113,top-4.203,.115,hood)
   for(let y=4.42;y<top-.42;y+=2.1)part(pipe,y,.2,.16,.112,.182,7)
  }
  // Alternating brick pilasters with prominent bases and square corbels.
  for(let i=0;i<=bays;i++){
   const end=i===0||i===bays
   if(!end&&(i+variant)%3!==0)continue
   const u=(i-bays*.5)*pitch+(end?(i?-.122:.122):0)
   const width=end?.31:.202
   part(u,begin,.045,width,top-begin,.171,brick?42:stone)
   part(u,top-.389,.104,width+.141,.298,.22,14)
   if(end)part(u,begin,.096,width+.073,.357,.193,stone)
  }
  for(let j=0;j<rows.length;j++){
   const [sill,upper]=rows[j]
   if(sill<begin)continue
   const key=(j===0||j===rows.length-1||j%4===2)
   // A continuous drip course gives depth without a repeating row of boxes.
   if(key)part(0,sill-.137,.103,length+.067,.125,.176,stone)
   for(let i=0;i<bays;i++){
    const u=(i+.5-bays*.5)*pitch,l=u-span,r=u+span
    if(!key&&(i+j+variant)%2)continue
    plane(33,[l,sill,.009],[l,sill,.115],[l,upper,.115],[l,upper,.009])
    plane(stone,[r,sill,.115],[r,sill,.009],[r,upper,.009],[r,upper,.115])
    plane(14,[l-.079,sill,.009],[r+.079,sill,.009],[r+.079,sill-.027,.199],[l-.079,sill-.027,.199])
    plane(stone,[l-.079,sill-.117,.199],[r+.079,sill-.117,.199],[r+.079,sill-.027,.199],[l-.079,sill-.027,.199])
    if(key&&upper+.18<top){
     plane(brick?14:15,[l-.06,upper,.114],[r+.06,upper,.114],[r+.139,upper+.163,.114],[l-.139,upper+.163,.114])
     plane(14,[l-.139,upper+.163,.114],[r+.139,upper+.163,.114],[r+.139,upper+.163,.007],[l-.139,upper+.163,.007])
    }
   }
  }
 }
}

// Glazed north-light skylights, with a sloping metal ridge and closed ends.
function monitor(box,faces,x,z,y,w,d){
 const low=y+.201,high=y+.632
 box(x,z,y,w+.144,d+.125,.206,6)
 for(const s of [-1,1]){
  const a=x+s*w/2,b=z+s*d/2
  faces([[a,low,z-d/2],[a,high,z],[a,low,z+d/2]],43)
  for(let j=0;j<3;j++){
   const u=x+w*(j/3-.5)
   faces([[u,high,z],[u+w/3,high,z],[u+w/3,low,b],[u,low,b]],s>0?41:16)
   if(j>0)faces([[u-.047,high+.023,z],[u+.047,high+.023,z],[u+.047,low+.023,b],[u-.047,low+.023,b]],7)
  }
 }
 box(x,z,high-.025,w+.094,.13,.082,7)
}
export function tenement(B,x,z,w,d,h,style,tower,penthouse){
 const roof=h+5.63,y=roof+.09,variant=Math.abs(x+z)
 const box=(u,v,b,W,D,H,m)=>B(x+u,z+v,W,D,H,m,b)
 const faces=(points,m)=>B.faces(points.map(([u,b,v])=>[x+u,b,z+v]),m)
 workshop(box,faces,w,d,style,.51,6.35,h+5,false,variant)
 // Entrances on both streets. The coloured glass has its own material
 // instead of the upper-storey window texture repeated inside shop doors.
 for(const s of [-1,1]){
  const r=s*d*.5
  for(let i=-1;i<=1;i++){
   const u=i*w*.309
   box(u,r+s*.127,4.165,w*.237,.175,1.961,33)
   box(u,r+s*.224,4.293,w*.213,.063,1.652,41)
   box(u,r+s*.26,4.241,.09,.08,1.82,6)
   if(s<0){
    box(u,r-.276,5.596,w*.211,.091,.073,33)
    box(u,r-.268,5.686,w*.19,.17,.187,(i+variant)%3===0?8:6)
    box(u,r-.322,4.042,w*.244,.312,.157,14)
   }
  }
  if(s<0)box(0,r-.292,6.398,w*.971,.685,.206,style===4?6:15)
 }
 if(!tower){
  if(penthouse){
   const u=w*.129,v=d*.039,W=w*.36,D=d*.332
   box(u,v,y,W,D,1.391,style===4?42:15)
   box(u,v,y+1.383,W+.199,D+.229,.156,6)
   box(u,v+D/2,y,.991,.114,1.246,33)
   box(u,v+D/2+.067,y+.178,.784,.08,.939,43)
   for(const s of [-1,1]){
    box(u+s*W*.5,v,y+.451,.19,D*.684,.571,6)
    for(let j=0;j<2;j++)box(u+s*(W*.5+.115),v,y+.551+.229*j,.093,D*.514,.109,33)
   }
  }
  monitor(box,faces,-w*.276,-d*.025,y,Math.min(w*.284,3.5),1.462)
 }
}

export function warehouse(batch,x,z,w,h,a,style,variant){
 const c=Math.cos(a),s=Math.sin(a)
 const box=(u,v,y,W,D,H,m)=>batch.box(x+u*c+v*s,z-u*s+v*c,y,W,D,H,a,m)
 const faces=(points,m)=>batch.faces(points.map(([u,y,v])=>[x+u*c+v*s,y,z-u*s+v*c]),m)
 const top=h+4,y=top+.442,trim=style===4?42:14,metal=variant%3===0?43:6
 box(0,0,3.96,w,8,h+.04,style)
 workshop(box,faces,w,8,style,.50,6.35,top,true,variant)
 // Leave the tall arcade and its keystones clear of intermediate bands.
 box(0,0,top-.108,w+.33,8.31,.237,trim)
 box(0,0,top+.111,w+.54,8.53,.158,metal)
 box(0,0,top+.249,w-.13,7.912,.193,16)
 for(const sign of [-1,1]){
  box(sign*(w*.5-.125),0,y-.181,.206,8.011,.495,trim)
  box(0,sign*3.918,y-.18,w-.452,.176,.494,trim)
  box(sign*(w*.5-.125),0,y+.312,.262,8.087,.105,metal)
  box(0,sign*3.918,y+.311,w-.499,.254,.105,metal)
  box(sign*(w*.5-.817),2.47,y-.04,.744,.797,1.254,42)
  box(sign*(w*.5-.817),2.47,y+1.21,.859,.925,.133,14)
  box(sign*(w*.5-.817),2.47,y+1.342,.423,.432,.267,33)
 }
 const u=variant%2?1.51:-1.51,v=-.93
 box(u,v,y,2.446,2.53,1.41,trim)
 box(u,v,y+1.4,2.656,2.767,.172,metal)
 box(u,v+1.312,y,1.023,.148,1.266,33)
 box(u,v+1.417,y+.099,.845,.078,1.049,43)
 box(u,v+1.486,y+.901,.571,.069,.16,41)
 for(const dir of [-1,1]){
  box(u+dir*1.223,v,y+.452,.142,1.468,.647,33)
  for(let j=0;j<3;j++)box(u+dir*1.316,v,y+.523+j*.199,.095,1.307,.078,metal)
 }
 monitor(box,faces,-u,.693,y,2.325,1.662)
 if(variant%2)monitor(box,faces,-u,-1.505,y,2.325,1.662)
 else{
  box(-u,-1.48,y,2.26,1.356,.686,6)
  for(const dir of [-1,1]){
   const p=-u+dir*.536
   box(p,-1.48,y+.685,.935,.95,.094,7)
   const rotor=[]
   for(let i=0;i<10;i++)rotor.push([p+.397*Math.cos(i*.2*Math.PI),y+.791,-1.48+.397*Math.sin(i*.2*Math.PI)])
   faces(rotor,33)
   box(p,-1.48,y+.78,.198,.203,.073,6)
  }
 }
}

export function dress(B,x,z,w,d,h,style){
  if(!B.faces||h>48||w<6)return
  const street=z>0, shop=street&&h<34
  const glass=style===2||style===3
  const ink=33,trim=glass?7:style===4?15:14
  const hash=Math.abs(Math.floor(x*11-z*7+h*3))
  const roof=h+5.64
  // Vented roof walk-up, paired stacks and a sheet-metal cap.
  const u=x-w*.36,v=z+d*.34
  B(u,v,1.58,1.17,.83,16,roof)
  B(u,v,1.76,1.29,.12,7,roof+.82)
  for(let j=0;j<4;j++)B(u,v+.59,1.33,.08,.07,ink,roof+.13+j*.17)
  for(let s of [-1,1]){
    B(u+s*.43,v,.27,.27,.44,7,roof+.94)
    B(u+s*.43,v,.38,.37,.09,ink,roof+1.36)
  }
  // Brick piers, projecting sills and a dentiled iron or stone cornice.
  const bays=Math.max(2,Math.round(w/((glass?2.1:2.9)*unit)))
  const pitch=w/bays,front=z+d*.5
  const slab=(dx,y,r,ww,hh,m)=>{
    const a=x+dx-ww*.5,b=a+ww,f=front+r
    B.faces([[a,y,f],[b,y,f],[b,y+hh,f],[a,y+hh,f]],m)
  }
  const quad=(a,b,c,d,m)=>B.faces([a,b,c,d],m)
  // Wall-mounted projection. Omit the back hidden by its pier and vary the
  // upper surface to give cast stone, iron and bronze different readings.
  function returnBox(dx,y,f,b,width,height,m,top=m){
    const L=x+dx-width*.5,R=L+width,N=front+f,P=front+b,Y=y+height
    slab(dx,y,f,width,height,m)
    quad([L,Y,N],[R,Y,N],[R,Y,P],[L,Y,P],top)
    for(const u of [L,R])quad([u,y,N],[u,Y,N],[u,Y,P],[u,y,P],m)
  }
  // Roof machinery occupies only the strip behind the existing penthouse.
  // Vary the number of ventilators with the actual clear width.
  if(!glass&&w>=9&&d>=8){
    const y=roof+.095,r=z-d*.395,n=w>11?3:2
    B(x,r,n*1.16+.16,1.01,.67,6,y)
    B(x,r,n*1.16+.21,1.08,.099,7,y+.665)
    for(let j=0;j<n;j++){
      const cx=x+(j-(n-1)/2)*1.16
      const point=(i,t,h)=>[cx+Math.cos(i*Math.PI/5)*t,y+h,r+Math.sin(i*Math.PI/5)*t]
      const lid=[]
      for(let i=0;i<10;i++){
        lid.push(point(i,.371,.875))
        quad(point(i,.39,.758),point(i,.39,.902),point(i+1,.39,.902),point(i+1,.39,.758),7)
      }
      B.faces(lid,ink)
      B(cx,r,.23,.23,.094,7,y+.862)
      for(let k of [-1,1])B(cx,r-.512,.89,.063,.098,ink,y+.29+k*.104)
    }
  }
  for(let i=0;i<=bays;i++){
    const a=x-w/2+pitch*i
    const main=i===0||i===bays||i%3===0
    if(!main&&!glass)continue
    B(a,front,main?.2:.052,.26,h-.84,trim,5.62)
    if(shop)B(a,front+.12,.25,.36,.29,5,roof-1.02)
  }
  B(x,front+.13,w+.58,.59,.17,ink,roof-.66)
  B(x,front+.13,w+.67,.74,.12,trim,roof-.47)
  if(glass)return
  const kind=style===4||style===12?3:style===11||style===13?2:0
  const old=style===4||style===13
  const waterfront=z>24
  const ww=pitch*[18,30,22,15][kind]/32
  const rows=[]
  for(const [bottom,top] of courses(style,unit,6.68,roof-.82).rows){
    rows.push(bottom)
    const mainFloor=rows.length===2||top>roof-2.94
    if(old&&mainFloor){
      B(x,front+.143,w+.35,.418,.15,14,bottom-.17)
      B(x,front+.159,w+.47,.526,.095,5,bottom-.045)
      for(let s of [-1,1])B(x+s*w*.485,front+.17,.42,.44,.294,5,bottom-.374)
    }
    for(let i=0;i<bays;i++){
      const dx=(i+.5)*pitch-w*.5,a=x+dx-ww*.5,b=a+ww
      const f=front+.11, r=front+.014
      // A dark jamb and horizontal return react to lateral light.
      quad([a,bottom,r],[a,bottom,f],[a,top,f],[a,top,r],ink)
      quad([b,bottom,f],[b,bottom,r],[b,top,r],[b,top,f],trim)
      quad([a-.08,bottom,r],[b+.08,bottom,r],[b+.08,bottom,f+.09],[a-.08,bottom,f+.09],5)
      slab(dx,bottom-.095,.198,ww+.16,.095,trim)
      if(shop&&kind===3)slab(dx,top,.09,ww+.22,.132,14)
      if(old&&(mainFloor||rows.length===1)){
        // Planed lintels and wedge-shaped stones over the feature bays.
        const f0=front+.206,h=top+.141
        quad([a-.06,top,f0],[b+.06,top,f0],[b+.142,h,f0],[a-.142,h,f0],14)
        quad([a-.142,h,f0],[b+.142,h,f0],[b+.142,h,r],[a-.142,h,r],5)
        const mid=x+dx
        quad([mid-.096,top-.04,f0+.018],[mid+.096,top-.04,f0+.018],[mid+.157,h+.081,f0+.018],[mid-.157,h+.081,f0+.018],5)
      }
    }
  }
  if(!shop)return
  if(waterfront){
    // Projecting paired consoles and a folded coping above the upper bays.
    // Keep the full entablature out of the glazing below.
    B(x,front+.21,w+.54,.591,.145,14,roof-.836)
    for(let i=0;i<=bays;i++){
      const dx=(i-bays*.5)*pitch
      returnBox(dx,roof-.994,.451,.117,.329,.204,trim,5)
      if(i%2===0){
        const y=roof-1.342
        for(const s of [-1,1]){
          const u=x+dx+s*.115
          quad([u,y,front+.096],[u,y,front+.175],[u,y+.389,front+.414],[u,y+.389,front+.096],trim)
        }
        quad([x+dx-.115,y,front+.175],[x+dx+.115,y,front+.175],[x+dx+.115,y+.389,front+.414],[x+dx-.115,y+.389,front+.414],14)
      }
    }
    // Raised rusticated stone joints stop at the first belt course.
    if(rows.length>1){
      const top=rows[1]-.19
      B(x,front+.194,w+.23,.34,.116,14,top)
      for(const s of [-1,1])for(let y=6.87;y+.43<top;y+=.55)
        returnBox(s*(w*.5-.168),y,.332,.113,.443,.456,14,5)
    }
  }
  // Return the entablature around exposed corners and step the side
  // pilasters. Keep the stair runs clear by confining trim to each end.
  for(let s of [-1,1]){
    const p=x+s*w*.5
    B(p,z,.327,d+.11,.209,trim,roof-.65)
    B(p,z,.419,d+.17,.117,5,roof-.436)
    if(old){
      B(p,front-.12,.357,.631,roof-7.4,14,6.69)
      for(const y of rows)B(p,front-.09,.461,.708,.287,5,y+.016)
    }
  }
  const sign=30+hash%3, awning=hash%3===1?34:ink
  for(let i=-1;i<=1;i++){
    const a=i*w*.309
    const opening=w*.231
    B(x+a,front+.289,.087,.135,1.98,17,4.21)
    B(x+a,front+.292,opening,.15,.1,17,5.79)
    if(i===0){
      for(let s of [-1,1]){
        B(x+s*opening*.492,front+.386,.159,.472,2.29,ink,4.14)
        B(x+s*opening*.492,front+.633,.108,.109,2.14,17,4.23)
        B(x+s*.135,front+.35,.076,.087,.687,17,4.86)
      }
      B(x,front+.43,opening+.19,.484,.217,ink,6.06)
      B(x,front+.481,opening+.21,.632,.15,5,4.036)
      if(waterfront){
        // Closed kick plates beneath the paired door pulls. Recess the
        // door itself relative to the two flanking display bays.
        for(const s of [-1,1]){
          returnBox(s*opening*.234,4.213,.384,.214,opening*.37,.274,17,7)
          returnBox(s*opening*.234,5.891,.379,.243,opening*.371,.102,6,17)
        }
        B(x,front+.926,opening+.354,.269,.089,14,3.986)
        for(const s of [-1,1]){
          B(x+s*(opening*.5+.207),front+.409,.191,.447,.366,14,4.01)
          B(x+s*(opening*.5+.207),front+.409,.266,.49,.073,5,4.375)
        }
      }
    }else{
      B(x+a,front+.331,opening,.296,.243,6,4.115)
      B(x+a,front+.359,opening+.05,.351,.092,17,4.357)
      for(let s of [-1,1]){
        const p=x+a+s*opening*.478
        B(p,front+.281,.128,.311,2.12,ink,4.162)
        B(p,front+.324,.194,.367,.188,14,6.02)
      }
    }
    // Sloped canvas canopy and stitched valance over individual storefronts.
    const left=x+a-w*.142,right=x+a+w*.142
    const canvas=(l,r,raise,m)=>quad([l,7.065+raise,front+.04],[r,7.065+raise,front+.04],[r,6.68+raise,front+1.13],[l,6.68+raise,front+1.13],m)
    canvas(left,right,0,awning)
    slab(a,6.37,1.13,w*.284,.31,awning)
    slab(a,6.426,1.146,w*.282,.062,5)
    for(const u of [left,right])
      B.faces([[u,6.68,front+1.13],[u,7.065,front+.04],[u,6.564,front+.04]],awning)
    if(waterfront){
      if(sign!==30)for(let j=0;j<4;j++){
        const l=left+(right-left)*(j+.18)/4
        canvas(l,l+(right-left)*.094,.017,5)
      }
      if(i!==0){
        // Copper-edged bay windows, shop goods and a pair of pendant lamps.
        const y=5.016
        returnBox(a,y,.529,.21,opening*.929,.102,ink,17)
        for(const s of [-1,1]){
          const q=a+s*opening*.239
          returnBox(q,4.496,.46,.239,opening*.313,.284,s===1?15:14,5)
          returnBox(q,y+.115,.408,.234,opening*.198,s===1?.389:.283,sign===31?34:15,14)
          B(x+q,front+.521,.074,.084,.492,ink,5.869)
          B(x+q,front+.521,.274,.247,.117,17,5.788)
          B(x+q,front+.521,.196,.186,.164,8,5.627)
        }
      }
    }
  }
  B(x,front+1.14,2.03,.16,signHeight+.07,ink,ySign-.035)
  slab(0,ySign,1.23,1.976,signHeight,sign)
  for(let s of [-1,1]){
    B(x+s*(w*.5-.29),front+.26,.38,.43,2.45,14,4)
    B(x+s*(w*.5-.29),front+.28,.57,.58,.28,5,4)
    B(x+s*(w*.5-.29),front+.53,.23,.18,.31,8,5.69)
  }
  if(rows[0]<7.2)rows.shift()
  if((style!==4&&style!==13&&hash%4!==1)||rows.length<3)return
  // Zig-zag fire escape. Both the floor landings and each stair run are
  // physical surfaces, leaving open gaps between the balusters.
  const cx=x+((hash%2)?1:-1)*(bays>5?pitch:0)
  const metal=33, f=front+1.06, ww2=pitch*1.15
  for(let j=0;j<rows.length;j++){
    const y=rows[j]-.09
    B(cx,front+.54,2*ww2,1.1,.096,metal,y)
    B(cx,f,2*ww2,.084,.082,metal,y+.676)
    for(let s of [-1,1]){
      B(cx+s*ww2,front+.54,.082,1.09,.079,metal,y+.66)
      const p=cx+s*ww2*.8
      quad([p,y-.51,front+.096],[p,y,front+.907],[p,y,front+.71],[p,y-.371,front+.096],metal)
    }
    for(let i=-3;i<=3;i++){
      const p=cx+i*(ww2-.031)/3
      quad([p-.034,y,f],[p+.034,y,f],[p+.034,y+.68,f],[p-.034,y+.68,f],metal)
    }
    if(!j)continue
    const y0=rows[j-1]-.09, step=(y-y0)/9
    const s=j%2?1:-1
    const xa=cx-ww2*.79*s, xb=cx+ww2*.79*s
    for(let k=1;k<9;k++){
      const u=xa+(xb-xa)*k/9,h=y0+k*step,b=Math.abs(xb-xa)/18
      quad([u-b,h,f-.74],[u+b,h,f-.74],[u+b,h,f-.15],[u-b,h,f-.15],metal)
    }
    for(let z0 of [f-.75,f-.14])for(let y1 of [0,.56]){
      const gauge=y1?.075:.116
      quad([xa,y0+y1,z0],[xb,y+y1,z0],[xb,y+y1+gauge,z0],[xa,y0+y1+gauge,z0],metal)
    }
  }
}
