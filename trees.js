import * as T from 'three';

// All dimensions here are relative to canopy radius. Each tree shares one of
// three branch skeletons with its own rotation, width and foliage tint.
const vec=(x,y,z)=>new T.Vector3(x,y,z);
function sequence(first){
  let seed=first;
  return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
}

function cutout(){
  // Small branch sprays are painted once, including the holes between them.
  // The alpha test is shared by the color pass and the sun's depth pass.
  const c=document.createElement('canvas');
  c.width=c.height=384;
  const g=c.getContext('2d'),random=sequence(8713);
  g.translate(192,192);
  const leaf=(x,y,w,h,rotation,brightness)=>{
    const r=Math.round(brightness);
    const warmth=Math.sin(x*.14+y*.26);
    g.fillStyle='rgb('+Math.round(r*(1+.065*warmth))+','+r+','+Math.round(r*(.95-.08*warmth))+')';
    g.beginPath();
    const dx=w*Math.cos(rotation),dy=w*Math.sin(rotation);
    const nx=-dy*h/w,ny=dx*h/w;
    g.moveTo(x-dx,y-dy);
    g.quadraticCurveTo(x+1.7*nx,y+1.7*ny,x+dx,y+dy);
    g.quadraticCurveTo(x-1.9*nx,y-1.9*ny,x-dx,y-dy);
    g.fill();
  };
  const sprays=[[0,8,48,.12],[29,-16,47,.13],[-27,-16,44,.11]];
  for(let j=0;j<7;j++){
    const a=j*2*Math.PI/7+random()*.26;
    const reach=76+random()*57;
    const endX=Math.cos(a)*reach,endY=Math.sin(a)*reach;
    g.strokeStyle='#6b6357';g.lineWidth=3.6;g.beginPath();
    g.moveTo(0,18);g.lineTo(endX,endY);g.stroke();
    for(let k=0;k<4;k++){
      const p=.4+k*.2;
      const x=p*endX+Math.sin(a)*(random()-.5)*36;
      const y=p*endY-Math.cos(a)*(random()-.5)*36;
      sprays.push([x,y,26+random()*22,random()]);
    }
  }
  sprays.sort((a,b)=>b[1]-a[1]);
  for(const [x,y,size,hue] of sprays){
    // Compact dark interiors keep their coverage after mip filtering.
    leaf(x,y,size*.76,size*.71,0,143+hue*32);
    for(let i=0;i<91;i++){
      const a=random()*Math.PI*2,d=Math.sqrt(random())*size;
      const px=x+Math.cos(a)*d,py=y+Math.sin(a)*d;
      const light=155+random()*60+hue*28-28*(py/170)-27*Math.sin(a);
      leaf(px,py,5.4+random()*8,3.1+random()*4.4,a+random()*.95,Math.min(255,light));
    }
  }
  const texture=new T.CanvasTexture(c);
  texture.colorSpace=T.SRGBColorSpace;
  texture.anisotropy=2;
  return texture;
}

function skeleton(kind,understory=false){
  const rand=sequence(2356+kind*3007);
  const wood=[],wc=[],leaves=[],normals=[],lc=[],uv=[],indices=[];
  function vertex(array,point){array.push(point.x,point.y,point.z)}
  function limb(a,b,r0,r1,sides=4){
    const direction=b.clone().sub(a).normalize();
    // Slight overlap hides the seams where tapered limbs change direction.
    if(a.y>0)a=a.clone().addScaledVector(direction,-r0*.8);
    b=b.clone().addScaledVector(direction,r1*.75);
    const tangent=direction.clone().cross(vec(0,0,1)).normalize();
    const axis=direction.clone().cross(tangent);
    function corner(origin,r,i){
      const angle=2*Math.PI*i/sides;
      return origin.clone().addScaledVector(tangent,Math.cos(angle)*r).addScaledVector(axis,Math.sin(angle)*r);
    }
    for(let i=0;i<sides;i++){
      const A=corner(a,r0,i),B=corner(b,r1,i),C=corner(a,r0,i+1),D=corner(b,r1,i+1);
      const t=.68+rand()*.4;
      for(const p of [A,C,B,C,D,B]){
        wood.push(p.x,Math.max(0,p.y),p.z);
        const value=t*(p.y<.1?.47:1)*(1+.13*Math.sin(p.x*34+p.z*24));
        wc.push(value*1.05,value,value*.97);
      }
    }
  }
  function spray(center,w,h,angle,weight=1){
    const vertical=vec(0,1,0);
    // Three crossing leaf sprays, tilted towards the exterior of the crown.
    // Duplicate winding keeps the outward shading normal on either side.
    for(let k=0;k<3;k++){
      const a=angle+k*Math.PI/3;
      const tilt=(k===2?1.18:.16+rand()*.48)*(rand()>.5?1:-1);
      const P=vec(Math.cos(a),0,Math.sin(a)).multiplyScalar(w);
      const Q=vec(-Math.sin(a)*Math.sin(tilt),Math.cos(tilt),Math.cos(a)*Math.sin(tilt)).multiplyScalar(h);
      const brightness=(.85+rand()*.27)*weight;
      const first=leaves.length/3;
      const edge=.026*Math.cos(angle*8+center.y*13);
      for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
        const p=center.clone().addScaledVector(P,u*2-1).addScaledVector(Q,v*2-1);
        p.y=Math.min(2.65,p.y);
        // Normals follow the whole leaf mass as well as each individual spray.
        const local=p.clone().sub(center).normalize();
        const normal=p.clone().sub(vec(0,1.52,0)).multiplyScalar(.76).addScaledVector(local,.44).addScaledVector(vertical,.32).normalize();
        const value=brightness*T.MathUtils.clamp((p.y-.38)*.635,.31,1.38);
        vertex(leaves,p);vertex(normals,normal);
        uv.push(.5+(u-.5)*(1+edge),.5+(v-.5)*(1+edge));
        lc.push(value*(.90+.17*v),value,value*(1.12-.18*v));
      }
      // Four transformed vertices serve both sides of the cutout.
      for(const j of [0,1,2,0,2,3,0,2,1,0,3,2])indices.push(first+j);
    }
  }
  function geometry(attributes){
    const g=new T.BufferGeometry();
    for(const [name,values] of Object.entries(attributes))g.setAttribute(name,new T.Float32BufferAttribute(values,name==='uv'?2:3));
    if(!attributes.normal)g.computeVertexNormals();
    else g.setIndex(indices);
    return g;
  }
  if(understory){
    spray(vec(-.27,1.65,-.11),.82,.61,0,1.16);
    spray(vec(.32,1.79,.09),.74,.74,1.76,1.21);
    for(let i=1;i<leaves.length;i+=3)leaves[i]=Math.max(0,leaves[i]-1.31);
    return geometry({position:leaves,color:lc,normal:normals,uv});
  }
  const lean=kind===1?.10:-.065;
  const root=vec(0,0,0),fork=vec(lean,.72,-.028),crown=vec(lean*.5,1.54,.06);
  limb(root,fork,.105,.069,6);limb(fork,crown,.069,.038,5);
  limb(crown,vec(.086,2.26,0),.042,.012);
  for(let i=0;i<8;i++){
    const a=2.3999*i+rand()*.28;
    const radius=(.48+rand()*.16)*(kind===2?.78:1)*(i>5?.68:1);
    const height=1.24+i*.125+(rand()-.5)*.28+(kind===1?.12:0);
    const pivot=fork.clone().lerp(crown,.075+i*.113);
    const joint=vec(Math.cos(a)*radius*.57,height-.42,Math.sin(a)*radius*.57);
    const tip=vec(Math.cos(a)*radius,height,Math.sin(a)*radius);
    if(i<5){
      limb(pivot,joint,.045,.026);
      limb(joint,tip,.029,.009,3);
    }else limb(pivot,tip,.031,.009,3);
    const size=.423+rand()*.167;
    spray(tip,size,kind===2?size*1.22:size*.96,a);
    if(i%3===0) {
      const satellite=tip.clone().add(vec(Math.sin(a)*.246,.19,-Math.cos(a)*.246));
      spray(satellite,size*.68,size*.69,a+.33,1.15);
    }
  }
  spray(vec(.02,2.17,.04),.525,.515,rand()*4,1.04);
  spray(vec(-.06,1.66,-.07),.73,.67,rand()*4,.82);
  // Root flares share the trunk batch and leave the branch seed untouched.
  for(let i=0;i<5;i++){
    const a=i*2*Math.PI/5+kind*.58;
    const base=t=>vec(Math.cos(a+t)*(.19+.037*Math.sin(i*4.1)),0,Math.sin(a+t)*(.19+.037*Math.sin(i*4.1)));
    const A=base(0),B=base(.58),C=base(-.58);
    const D=vec(.079*Math.cos(a)+lean*.29,.195+.05*Math.sin(i),.079*Math.sin(a));
    for(const pt of [A,C,D,A,D,B]){
      vertex(wood,pt);
      const v=pt===D?.76:.32;
      wc.push(v,v*.96,v*.84);
    }
  }
  return [geometry({position:wood,color:wc}),geometry({position:leaves,color:lc,normal:normals,uv})];
}


function resources(){
  const map=cutout();
  const bark=new T.MeshStandardMaterial({color:0x644c3d,roughness:.95,vertexColors:true});
  const leaves=new T.MeshStandardMaterial({
    map,color:new T.Color(1.72,1.71,1.26),alphaTest:.335,roughness:.98,envMapIntensity:.48,vertexColors:true,
    shadowSide:T.FrontSide
  });
  const c=document.createElement('canvas');
  c.width=c.height=96;
  const g=c.getContext('2d'),gradient=g.createRadialGradient(48,48,0,48,48,48);
  for(const [t,alpha] of [[0,.93],[.14,.74],[.32,.4],[.65,.16],[1,0]])gradient.addColorStop(t,'rgba(255,255,255,'+alpha+')');
  g.fillStyle=gradient;g.fillRect(0,0,96,96);
  const shadow=new T.MeshStandardMaterial({
    map:new T.CanvasTexture(c),color:0x211c15,transparent:true,depthWrite:false,
    roughness:1,envMapIntensity:0,opacity:.86,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1
  });
  return {species:[0,1,2].map(kind=>skeleton(kind)),shrub:skeleton(0,true),bark,leaves,shadow,plane:new T.PlaneGeometry(2.28,2.28).rotateX(-Math.PI/2)};
}

let cache;
const evergreen=[0x4b6845,0x5d7448,0x4b6240,0x566d42,0x485b38,0x717e45,0x4c6346,0x667a48,0x65734a,0x70814a,0x4a6547];
const autumn=[0xad823e,0xb3934d,0xa36f38];

// [x, groundY, z, canopy radius]. The park bakes contact shadows into its
// ground texture, while street trees use a lightweight, non-casting decal.
export function grove(parent,trees,{contacts=true,shrubs=[]}={}){
  const group=new T.Group();
  group.name='Canopy';
  parent.add(group);
  if(!trees.length&&!shrubs.length)return group;
  const {species,bark,leaves,shadow,plane,shrub}=cache??=resources();
  const rand=sequence(1347+trees.length),pick=list=>list[Math.floor(rand()*list.length)];
  const groups=[[],[],[]];
  for(const tree of trees)groups[Math.floor(rand()*groups.length)].push(tree);
  const ob=new T.Object3D(),tint=new T.Color();
  for(let i=0;i<groups.length;i++){
    const list=groups[i];
    if(!list.length)continue;
    const [woodGeo,leafGeo]=species[i];
    const wood=new T.InstancedMesh(woodGeo,bark,list.length);
    const mass=new T.InstancedMesh(leafGeo,leaves,list.length);
    wood.castShadow=wood.receiveShadow=mass.castShadow=mass.receiveShadow=true;
    list.forEach(([x,y,z,r],j)=>{
      ob.position.set(x,y,z);
      ob.rotation.y=rand()*Math.PI*2;
      ob.scale.set(r*(.865+rand()*.16),r,r*(.84+rand()*.19));
      ob.updateMatrix();
      wood.setMatrixAt(j,ob.matrix);
      mass.setMatrixAt(j,ob.matrix);
      tint.set(pick(rand()<.055?autumn:evergreen)).multiplyScalar(.90+rand()*.30);
      mass.setColorAt(j,tint);
    });
    group.add(wood,mass);
  }
  if(shrubs.length){
    const hedge=new T.InstancedMesh(shrub,leaves,shrubs.length);
    hedge.castShadow=hedge.receiveShadow=true;
    shrubs.forEach(([x,y,z,r],i)=>{
      ob.position.set(x,y,z);
      ob.scale.set(r,r*(.78+rand()*.43),r);
      ob.rotation.y=rand()*Math.PI*2;
      ob.updateMatrix();
      hedge.setMatrixAt(i,ob.matrix);
      hedge.setColorAt(i,tint.set(pick(evergreen)).multiplyScalar(.86+rand()*.48));
    });
    group.add(hedge);
  }
  if(contacts&&trees.length){
    const pads=new T.InstancedMesh(plane,shadow,trees.length);
    pads.raycast=()=>{};
    pads.castShadow=false;
    trees.forEach(([x,y,z,r],i)=>{
      ob.position.set(x,y+.024,z);
      ob.scale.set(r,1,r);
      ob.updateMatrix();
      pads.setMatrixAt(i,ob.matrix);
    });
    group.add(pads);
  }
  return group;
}

