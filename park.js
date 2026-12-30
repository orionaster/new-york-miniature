import * as T from 'three';
import {grove} from './trees.js';

// A small, deliberately compressed interpretation of the lawns, ramble and Bow Bridge.
export function park(){
  const group=new T.Group();
  group.name='Central Park';
  let state=17032;
  function rand(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296}
  const pick=a=>a[Math.floor(rand()*a.length)];
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  function mesh(geometry,material,shadow=true){
    const m=new T.Mesh(geometry,material);
    m.castShadow=shadow;m.receiveShadow=true;group.add(m);return m;
  }
  const curve=(list,loop=false)=>new T.CatmullRomCurve3(list.map(([x,z])=>V(x,0,z)),loop).getPoints(list.length*7).map(p=>[p.x,p.z]);
  const lake=curve([[-16,4],[-14,.5],[-11,-1],[-10,-4],[-7,-5],[-3,-2],[1,-1],[4,-2],[7,-5.8],[13,-7.5],[17,-6.5],[16,-4],[18,-1],[16,2],[17,6],[14,10],[9,9],[6,6],[2,5],[-1,6],[-4,9],[-10,10],[-12,7]],true);
  lake.pop();
  const paths=[
    [[0,-41.5],[0,-34],[-6,-31],[-13,-29],[-18,-23],[-17,-16],[-13,-10],[-16,-5],[-19,3],[-17,11],[-11,16],[-14,24],[-12,31],[-6,35],[0,36],[0,41.5]],
    [[0,-34],[8,-32],[14,-30],[17,-25],[16,-19],[13,-14],[16,-11],[21,-5],[20,4],[17,12],[11,15],[13,22],[14,27],[10,32],[0,36]],
    [[-26,-19],[-20,-19],[-17.5,-19],[-10,-14],[0,-12],[7,-13],[13,-14],[20,-19],[26,-19]],
    [[-26,22],[-18,22],[-14,24],[-7,28],[0,29],[7,28],[14,27],[21,22],[26,22]],
    [[0,-12],[3,-9],[1,-4],[1,2],[1,8],[0,13],[0,20],[0,29],[0,36]],
    [[-17,11],[-11,12],[-5,13],[0,13],[5,13],[11,15],[18,16],[26,15]],
    [[-26,-36],[-21,-33],[-13,-29]],
    [[26,37],[19,34],[14,27]],
    [[-26,3],[-19,3]],
    [[26,-3],[21,-5]]
  ].map(a=>curve(a));
  const canvas=document.createElement('canvas');
  canvas.width=1040;canvas.height=1660;
  const c=canvas.getContext('2d');
  c.scale(20,20);c.translate(26,41.5);
  c.fillStyle='#68774d';c.fillRect(-26,-41.5,52,83);
  function disk(x,z,r,color){
    c.beginPath();c.arc(x,z,r,0,Math.PI*2);c.fillStyle=color;c.fill();
  }
  for(let i=0;i<1800;i++)disk(rand()*52-26,rand()*83-41.5,rand()*2.9+.3,pick(['#40533729','#a3a76223','#52653f32','#b39e621b']));
  function line(points,w,color,closed=false){
    c.beginPath();points.forEach(([x,z],i)=>i?c.lineTo(x,z):c.moveTo(x,z));
    if(closed)c.closePath();
    c.lineCap='round';c.lineJoin='round';c.lineWidth=w;c.strokeStyle=color;c.stroke();
  }
  for(let i=0;i<paths.length;i++)line(paths[i],i===4?2.75:1.8,'#4d5537');
  for(let i=0;i<paths.length;i++)line(paths[i],i===4?2.42:1.52,'#c5b397');
  for(let i=0;i<paths.length;i++)line(paths[i],i===4?2.14:1.35,'#a79475');
  for(const z of [-34,13,29,36])disk(0,z,2.1,'#b6a488');
  line(lake,1.72,'#465838',true);line(lake,.8,'#777456',true);
  c.strokeStyle='#b3a489';c.lineWidth=1.15;c.strokeRect(-25.35,-40.85,50.7,81.7);
  for(let i=0;i<38000;i++) {
    c.fillStyle=pick(['#ded59144','#342f273a','#e7ecc92c','#74613629']);
    c.fillRect(rand()*52-26,rand()*83-41.5,.04+rand()*.1,.05+rand()*.1);
  }
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  const lawn=mesh(new T.PlaneGeometry(52,83).rotateX(-Math.PI/2),new T.MeshStandardMaterial({map,roughness:.98,envMapIntensity:.44}),false);
  lawn.position.y=.105;
  const lakePts=lake.map(([x,z])=>new T.Vector2(x,z));
  const waterGeom=new T.BufferGeometry();
  waterGeom.setAttribute('position',new T.Float32BufferAttribute(lake.flatMap(([x,z])=>[x,.135,z]),3));
  waterGeom.setAttribute('uv',new T.Float32BufferAttribute(lake.flatMap(([x,z])=>[(x+20)/40,(12-z)/24]),2));
  waterGeom.setIndex(T.ShapeUtils.triangulateShape(lakePts,[]).flatMap(([a,b,c])=>[c,b,a]));
  waterGeom.computeVertexNormals();
  const lakeCanvas=document.createElement('canvas');
  lakeCanvas.width=640;lakeCanvas.height=384;
  const lac=lakeCanvas.getContext('2d');
  const glint=lac.createLinearGradient(0,0,560,384);
  glint.addColorStop(0,'#263d43');glint.addColorStop(.44,'#3b6c66');glint.addColorStop(1,'#233840');
  lac.fillStyle=glint;lac.fillRect(0,0,640,384);
  const savedSeed=state;
  for(let i=0;i<5000;i++){
    lac.fillStyle=pick(['#d4efeb32','#ffffff28','#16353133']);
    lac.fillRect(rand()*640,rand()*384,rand()*14+1,rand()+.55);
  }
  state=savedSeed;
  const ripples=new T.CanvasTexture(lakeCanvas);
  ripples.colorSpace=T.SRGBColorSpace;ripples.anisotropy=4;
  mesh(waterGeom,new T.MeshStandardMaterial({map:ripples,bumpMap:ripples,bumpScale:.034,roughness:.26,metalness:.17,envMapIntensity:.66,side:T.DoubleSide}),false);
  // Bake transformed primitives into vertex-colored geometry.
  const pos=[],norm=[],colors=[],box=new T.BoxGeometry(),ball=new T.IcosahedronGeometry(1,0);
  const post=new T.CylinderGeometry(.72,1,1,5);
  const up=V(0,1,0),v=V(0,0,0),mx=new T.Matrix4(),nm=new T.Matrix3();
  const quat=new T.Quaternion(),color=new T.Color();
  function put(g,center,scale,hex,rotation=0,variation=0){
    const q=typeof rotation==='number'?quat.setFromAxisAngle(up,rotation):rotation;
    mx.compose(center,q,scale);nm.getNormalMatrix(mx);color.set(hex);
    const p=g.attributes.position,n=g.attributes.normal;
    const N=g.index?g.index.count:p.count;
    let tint=1;
    for(let j=0;j<N;j++){
      const i=g.index?g.index.getX(j):j;
      v.fromBufferAttribute(p,i);
      if(variation){
        v.multiplyScalar(1+variation*Math.sin(v.x*7.2+v.y*11.25+v.z*8.7+center.x));
        if(j%3===0)tint=.89+rand()*.19+.14*v.y;
      }
      v.applyMatrix4(mx);pos.push(v.x,Math.max(0,v.y),v.z);
      v.fromBufferAttribute(n,i).applyNormalMatrix(nm);norm.push(v.x,v.y,v.z);
      colors.push(color.r*tint,color.g*tint,color.b*tint);
    }
  }
  const block=(x,y,z,w,h,d,col,ang=0)=>put(box,V(x,y,z),V(w,h,d),col,ang);
  function beam(a,b,r,col,shape=post,depth=r){
    const delta=b.clone().sub(a);
    put(shape,a.clone().lerp(b,.5),V(r,delta.length(),depth),col,quat.setFromUnitVectors(up,delta.normalize()));
  }
  const ivory=0xc0af93,metal=0x354033,stone=0x787265;
  const lamps=[];
  for(const s of [-1,1]){
    for(const [a,b] of [[-41.3,-37.6],[-34.5,-20.7],[-17.3,1.7],[4.4,13.7],[16.2,20.5],[23.5,35.5],[38.4,41.3]]){
      block(25.78*s,.31,(a+b)/2,.38,.49,b-a,stone);
      block(25.78*s,.57,(a+b)/2,.43,.11,b-a,ivory);
    }
    for(const k of [-1,1]){
      block(13.7*k,.31,41.27*s,24.25,.48,.43,stone);
      block(13.7*k,.585,41.27*s,24.25,.1,.44,ivory);
    }
  }
  const deck=(x,t,h)=>V(1+x,.35+1.35*Math.sin(Math.PI*t)+h,-2.45+9.5*t);
  for(let i=0;i<20;i++){
    let a=i/20,b=(i+1)/20;
    beam(deck(0,a,0),deck(0,b,0),2.62,0xc4ab80,box,.29);
    for(const s of [-1,1]){
      beam(deck(s*1.24,a,0),deck(s*1.24,b,0),.24,ivory,box,.48);
      beam(deck(s*1.24,a,.86),deck(s*1.24,b,.86),.14,ivory,box,.13);
      const h=i%5===0?.2:.087;
      beam(deck(s*1.24,a,.15),deck(s*1.24,a,.85),h,ivory,box,h);
    }
  }
  for(const side of [-1,1])for(const z of [-2.42,7.04]){
    block(1+side*1.23,.73,z,.38,1.2,.4,ivory);
    put(ball,V(1+side*1.23,1.48,z),V(.24,.24,.24),ivory);
  }
  // The Bow Bridge's cast iron lower rail and pierced ornamental medallions.
  for(const s of [-1,1]){
    for(let j=0;j<10;j++){
      const t=(j+.5)/10,post=s*1.24
      beam(deck(post,j/10,.24),deck(post,(j+1)/10,.24),.075,ivory,box,.091)
      const point=a=>deck(post,t+.026*Math.cos(a),.528+.247*Math.sin(a))
      for(let k=0;k<6;k++)beam(point(k*Math.PI/3),point((k+1)*Math.PI/3),.064,ivory,box,.066)
    }
  }
  // Two tied-up skiffs with plank seats, oars, gunwales and a short landing.
  const wharfX=10.63,wharfZ=7.06
  for(let j=0;j<14;j++)block(wharfX,.326,wharfZ+j*.248,1.93,.129,.231,0x89745a)
  for(let side of [-1,1]){
    for(let j=0;j<3;j++){
      const p=V(wharfX+side*.816,.04,wharfZ+j*1.51)
      beam(p,p.clone().add(V(0,.61,0)),.133,0x624c36)
      beam(p.clone().add(V(0,.55,0)),p.clone().add(V(0,.63,0)),.14,metal)
    }
    const a=wharfX+1.89*side,b=wharfZ-.81+(side<0?.03:.23)
    const hull=side<0?0x764636:0x395a55
    const edges=[[-1.67,.052],[-1,.513],[.08,.629],[1,.463],[1.54,.18]]
    for(const sign of [-1,1])for(let j=0;j<edges.length-1;j++){
      const [u,w]=edges[j],[v,W]=edges[j+1]
      const P=V(a+sign*w,.29,b+u),Q=V(a+sign*W,.29,b+v)
      beam(P,Q,.107,hull,box,.332)
      beam(P.add(V(0,.163,0)),Q.add(V(0,.163,0)),.136,ivory,box,.067)
    }
    for(const [d,w] of [[-.96,.953],[0,1.211],[.87,.966]])block(a,.319,b+d,w,.086,.241,0x916e46)
    block(a,.176,b,.568,.073,2.45,0x42372c)
    block(a,.285,b+1.53,.38,.334,.109,hull)
    for(const sign of [-1,1]){
      beam(V(a+sign*.21,.401,b+1.14),V(a+sign*.289,.415,b-.93),.038,ivory)
      block(a+sign*.289,.411,b-.96,.113,.059,.455,0x8c6441)
    }
    beam(V(wharfX+side*.816,.538,wharfZ),V(a,.412,b+1.53),.029,0x5a503f)
  }
  // Stone banks and a few flecks of reflected light.
  for(let i=0;i<lake.length;i++){
    const [x,z]=lake[i];
    if(Math.abs(x-1)<1.55)continue;
    put(ball,V(x,.16,z),V(.22+rand()*.31,.12+rand()*.24,.25+rand()*.33),pick([0x898578,0x857765,0xa9a292,0x657441]),rand()*3,.13);
  }
  for(let i=0;i<34;i++){
    const s=rand()>.5?-1:1;
    block(s*(6+rand()*6),.15,rand()*5,.25+rand()*.6,.012,.045,0x71908a);
  }
  // Benches, lamps and formal avenue.
  for(const s of [-1,1]){
    for(const z of [16,21,26,32]){
      const x=1.7*s;
      for(const k of [-1,1])block(x,.36,z+k*.69,.48,.54,.13,metal);
      block(x,.59,z,.58,.13,1.93,0xa46237);
      block(x+.28*s,.86,z,.11,.53,1.9,0xa46237);
      beam(V(x,.1,z-1.35),V(x,2.29,z-1.35),.089,metal);
      lamps.push([x,2.43,z-1.35]);
    }
  }

  // A two-tier fountain on the promenade.
  const basin=new T.CylinderGeometry(1,1,1,20);
  put(basin,V(0,.24,13),V(1.56,.3,1.56),ivory);
  put(basin,V(0,.4,13),V(1.37,.08,1.37),0x448584);
  put(basin,V(0,.91,13),V(.23,1.12,.23),stone);
  put(basin,V(0,1.32,13),V(.83,.17,.83),ivory);
  put(ball,V(0,1.64,13),V(.22,.31,.22),metal);
  function inside(x,z){
    let hit=false;
    for(let i=0,j=lake.length-1;i<lake.length;j=i++){
      const [a,b]=lake[i],[d,e]=lake[j];
      if((b>z)!==(e>z)&&x<(d-a)*(z-b)/(e-b)+a)hit=!hit;
    }
    return hit;
  }
  function near(x,z,point,d){return (point[0]-x)**2+(point[1]-z)**2<d*d}
  // Ambient occlusion for details smaller than a shadow-map texel.
  function contact(x,z,rx,rz,strength=1){
    c.save();c.translate(x,z);c.scale(rx,rz);
    const falloff=c.createRadialGradient(0,0,0,0,0,1);
    for(const [t,a] of [[0,.91],[.12,.71],[.29,.48],[.6,.23],[1,0]])
      falloff.addColorStop(t,'rgba(28,28,18,'+(a*strength)+')');
    c.fillStyle=falloff;c.fillRect(-1,-1,2,2);c.restore();
  }
  contact(0,13,2.42,2.42);
  for(const side of [-1,1])for(const z of [16,21,26,32])
    contact(side*1.7,z,.98,1.53,.95);
  for(const [x,z] of lake)contact(x,z,.72,.68,.56);
  for(const z of [-2.45,7.05])contact(1,z,2.2,1.3,.84);
  const trees=[];
  function plant(x,z,r){
    trees.push([x,z,r]);
    contact(x,z,r*1.35,r*1.29);
    contact(x+r*.26,z-r*.17,r*1.28,r*1.12,.48);
  }
  for(const x of [-3.88,3.88])for(let z=16;z<=36;z+=4)plant(x,z,1.84);
  for(let it=0;it<5200&&trees.length<216;it++){
    const x=rand()*46.6-23.3,z=rand()*76.8-38.4;
    if(inside(x,z)||lake.some(p=>near(x,z,p,.98)))continue;
    // Leave the Great Lawn and two smaller clearings open.
    if((x/10.45)**2+((z+22.5)/6.65)**2<1)continue;
    if(Math.abs(x)<5.6&&z>11||Math.abs(x-8)<3.6&&Math.abs(z-20)<4.5)continue;
    if(paths.some(path=>path.some(p=>near(x,z,p,1.65))))continue;
    // Keep even the transparent edges of each leaf spray inside the plinth.
    const r=Math.min(1.5+rand()*1.02,(25.98-Math.abs(x))/1.75,(41.48-Math.abs(z))/1.75);
    if(trees.some(p=>near(x,z,p,(p[2]+r)*.735)))continue;
    plant(x,z,r);
  }
  const shrubs=[];
  for(let i=0;i<360;i++){
    const [X,Z]=pick(trees);
    const a=rand()*Math.PI*2,x=X+Math.cos(a)*1.57,z=Z+Math.sin(a)*1.57;
    if(inside(x,z)||paths.some(path=>path.some(p=>near(x,z,p,1.2))))continue;
    const w=.45+rand()*.48;
    contact(x,z,w*1.38,w*1.09,.88);
    shrubs.push([x,.105,z,w]);
  }
  grove(group,trees.map(([x,z,r])=>[x,.105,z,r]),{contacts:false,shrubs});
  for(let j=0;j<2;j++){
    const path=paths[j];
    for(let i=8;i<path.length-4;i+=8){
      const [x,z]=path[i],[u,v]=path[i-1],a=Math.atan2(z-v,x-u);
      const X=x-Math.sin(a)*1.08,Z=z+Math.cos(a)*1.08;
      if(trees.some(p=>near(X,Z,p,1)))continue;
      beam(V(X,.1,Z),V(X,2.22,Z),.085,metal);
      lamps.push([X,2.36,Z]);
    }
  }
  for(const [x,,z] of lamps)contact(x,z,.44,.44,.9);
  const glass=new T.MeshStandardMaterial({color:0xffefc2,emissive:0xffc071,emissiveIntensity:.12});
  glass.userData.lit=1.6;
  const lanterns=new T.InstancedMesh(new T.IcosahedronGeometry(.245,1),glass,lamps.length);
  lamps.forEach(([x,y,z],i)=>lanterns.setMatrixAt(i,new T.Matrix4().makeTranslation(x,y,z)));
  group.add(lanterns);
  const detail=new T.BufferGeometry();
  for(const [name,values] of [['position',pos],['normal',norm],['color',colors]])detail.setAttribute(name,new T.Float32BufferAttribute(values,3));
  mesh(detail,new T.MeshStandardMaterial({vertexColors:true,roughness:.88}));
  for(const g of [box,ball,post,basin])g.dispose();
  return group;
}




