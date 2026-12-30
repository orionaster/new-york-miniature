import {soundstage} from './ambience.js'
import {intensity} from './quay.js'
import {surfacesReady} from './surfaces.js'
import {life,elapsed} from './life.js'
import * as T from 'three'
import {studio} from './studio.js'
import {model} from './model.js'
import {PI,V} from './kit.js'
const $=id=>document.getElementById(id)
const icons={
 pan:'<path d="M3 12h18M12 3v18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3m12-6 3 3-3 3"/>',
 fold:'<path d="m6 9 6 6 6-6"/>',
 quiet:'<path d="M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5"/>',
 loud:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9a4.8 4.8 0 0 1 0 6m2.9-9a8.4 8.4 0 0 1 0 12"/>',
 gold:'<circle cx="12" cy="12" r="4"/><path d="M5 5l2 2m10 10 2 2M12 1v3m0 16v3M1 12h3m16 0h3M5 19l2-2M17 7l2-2"/>',
 dusk:'<path d="M2 17h20M5 21h14M7 14a5 5 0 0 1 10 0M12 3v3M2 14h2m16 0h2M4 6l2 2m14-2-2 2"/>' ,
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2 2m11.6 11.6 2 2m-15.6 0 2-2M17.8 6.2l2-2"/>',
 moon:'<path d="M20.8 14a9 9 0 1 1-11-11A8.5 8.5 0 0 0 21 14Z"/>',
 full:'<path d="M8 4H4v4m12-4h4v4M4 16v4h4m8 0h4v-4"/>',
 restore:'<path d="M8 4v4H4m16 0h-4V4M4 16h4v4m8 0v-4h4"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.2"/>',
 reset:'<path d="M3 4v6h6M3.5 9a9 9 0 1 1 .65 8"/>',
 play:'<path d="M7 4q0-1 1.5-.25L20 11q1.5 1 0 2L8.5 20.25Q7 21 7 20Z" fill="currentColor" stroke-width="1"/>',
 pause:'<path d="M6 4h4v16H6zm8 0h4v16h-4z" fill="currentColor" stroke="none"/>',
 city:'<path d="M2 21h20M4 20V9h5v12m0-12V5h6v16m0-10h5v10M12 2v3m0 3v.1m0 3v.1m0 3v.1m0 3v.1"/>',
 mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',
 up:'<path d="m6 15 6-6 6 6"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 prev:'<path d="m14 5-7 7 7 7"/>',next:'<path d="m10 5 7 7-7 7"/>'
}
const icon=name=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+icons[name]+'</svg>'
document.querySelectorAll('[data-symbol]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.symbol)))
const data=[
 ['liberty','自由女神像','Statue of Liberty','一手高举火炬，一手抱着铭板。铜绿长袍下方，星形堡垒沿着小岛的边缘展开。',.268,.163,119],
 ['empire','帝国大厦','Empire State Building','视线顺着石灰岩立面的竖向线条向上，塔身一层层退台，最后收成一根细长的天线。',.22,.31,243],
 ['chrysler','克莱斯勒大厦','Chrysler Building','银色塔冠由层层叠起的拱形构成，每一圈都嵌着放射状三角窗。转动模型，观察金属表面随光线变化的明暗。',.52,.23,211],
 ['wtc','世贸中心一号楼','One World Trade Center','八块三角形玻璃立面从方形基座向上交错。绕塔观察，能看到楼顶的正方形相对底部转过了 45°。',-.5,.315,222],
 ['bridge','布鲁克林大桥','Brooklyn Bridge','两对哥特式尖拱撑起石砌桥塔。沿主缆向下看，细密的吊索之间穿行着纽约的黄色出租车。',.38,.31,209],
 ['park','中央公园','Central Park','把高楼留在身后，沿湖岸寻找微缩拱桥和树间步道。这片绿地为密集的城市天际线留出了空隙。',1.29,.84,128]
]
const panel=$('panel'),list=$('list'),canvas=$('view')
list.innerHTML=data.map(([id,cn,en],i)=>`<button data-pick="${i}"><b>0${i+1}</b>${cn}</button>`).join('')
list.innerHTML+='<button data-view="4"><b>↗</b>沿街店面</button><button data-view="3"><b>↗</b>港口近景</button><button data-view="8"><b>↗</b>河岸咖啡座</button><button data-view="6"><b>↗</b>桥上车流</button><button data-view="7"><b>↗</b>滨水拱廊</button>'
const context=canvas.getContext("webgl2",{alpha:false,powerPreference:"high-performance"})
if(!context)window.showStill()
else{
canvas.addEventListener("webglcontextlost",()=>window.showStill())
const renderer=new T.WebGLRenderer({canvas,context,antialias:false,alpha:false,powerPreference:'high-performance'})
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.shadowMap.autoUpdate=false
renderer.toneMapping=T.ACESFilmicToneMapping
renderer.toneMappingExposure=.895
const scene=new T.Scene(),cam=new T.PerspectiveCamera(26,1,4,4000)
const film=studio(renderer,scene)
const listen=soundstage($('sounds'),icon)
const clock=()=>performance.now()/1000
let golden=false,ready=false,world,base,poi,targets=[],materials=[],night=.5,n=.5,auto=false,index=-1,hover=-1
let start=clock(),last=0,updated=true,speed=0,fastMotion=false
const home=()=>({x:0,y:51,z:0,a:-.011,p:.268,span:324})
let goal=home(),curr=home()
const clamp=T.MathUtils.clamp
function resize(){
 cam.aspect=innerWidth/innerHeight
 const pixel=Math.min(devicePixelRatio,innerWidth<740?1.74:1.16,Math.sqrt(1310000/(innerWidth*innerHeight)))
 renderer.setPixelRatio(pixel);renderer.setSize(innerWidth,innerHeight,false)
 updated=true
}
resize();addEventListener('resize',resize)
function lighting(num,exterior=false){
 golden=exterior; $('gold').setAttribute('aria-pressed',golden)
 night=num
 $('day').setAttribute('aria-pressed',!num);$('night').setAttribute('aria-pressed',num===1);$('dusk').setAttribute('aria-pressed',!golden&&num===.5)
 document.body.classList.toggle('night',!!num);updated=true
}
$('gold').onclick=()=>lighting(.5,true);$('dusk').onclick=()=>lighting(.5);$('day').onclick=()=>lighting(0);$('night').onclick=()=>lighting(1)
function spin(v){
 auto=v;speed=0
 $('auto').innerHTML=icon(auto?'pause':'play')+'<span>'+(v?'暂停旋转':'自动旋转')+'</span>'
 $('auto').setAttribute('aria-pressed',v)
 $('auto').setAttribute('aria-label',v?'暂停旋转':'自动旋转')
 $('auto').title=v?'暂停旋转':'自动旋转'
}
function menu(v){list.hidden=!v;$('places').setAttribute('aria-expanded',v)}
function dismiss(){document.body.classList.remove('detail');panel.hidden=true;menu(false);index=-1;hover=-1;updated=true}
function azimuth(a){return curr.a+Math.atan2(Math.sin(a-curr.a),Math.cos(a-curr.a))}
function reset(){lastWheel=-10;setPan(false);spin(false);dismiss();goal=home();goal.a=azimuth(goal.a)}
function focus(i){
 if(!ready)return
 dismiss();spin(false);index=i;document.body.classList.add('detail')
 const [id,cn,en,body,a,p,size]=data[i]
 const group=poi[id],box=new T.Box3().setFromObject(group,true),c=box.getCenter(new V())
 if(id==='bridge'){c.x=44;c.z=80}
 if(id==='liberty')c.y=57
 const width=innerWidth<740?1.18:1
 goal={x:c.x,y:c.y,z:c.z,a:azimuth(a),p,span:size*width}
 $('caption').innerHTML=`<div class="eyebrow">Landmark &nbsp; 0${i+1} / 06</div><h2>${en}</h2><h3>${cn}</h3><p>${body}</p><footer><button id="prev" aria-label="上一个地标">${icon('prev')}</button><button id="next" aria-label="下一个地标">${icon('next')}</button><button id="back">回到全景</button></footer>`
 panel.className='glass';panel.hidden=false
 $('prev').onclick=()=>focus((i+5)%6);$('next').onclick=()=>focus((i+1)%6);$('back').onclick=reset
}
$('auto').onclick=()=>{menu(false);spin(!auto)}
$('places').onclick=()=>{let show=list.hidden;if(index>=0)reset();panel.hidden=true;menu(show)}
list.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.view)view(b.dataset.view);else focus(+b.dataset.pick)}
$('about').onclick=()=>{
 if(!panel.hidden&&panel.classList.contains('info')){dismiss();return}
 dismiss();panel.className='glass info';panel.hidden=false
 $('caption').innerHTML=`<div class="eyebrow">City Series &nbsp; Nº 01</div><h2>New York Miniature</h2><p>这座桌面沙盘把纽约的六处地标浓缩到同一座圆盘上。建筑比例、方位和街道均作了艺术化调整。</p><p>拖动旋转，滚轮指向缩放。右键拖动或按 P 切换平移，双指移动或捏合。双击普通建筑可拉近。H 隐藏或恢复界面，底部短线也可恢复。点选地标可查看细节。点击扬声器或按 M 听车流和人群，G 切换黄金时刻与展览。按 1–8 切换固定机位（6 桥上车流、7 滨水拱廊、8 河岸咖啡座），按 R 复位，空格切换自动旋转。</p><p>自由女神像面部改编自 <a href="https://www.lincoln3dscans.co.uk/lincoln-3d-scans/2018/7/3/aphrodite" target="_blank" rel="noopener">Lincoln 3D Scans · Aphrodite</a>，其余部分按微缩场景设计。塔楼部分尺寸参考 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>、OpenFreeMap 与 © OpenMapTiles。前排取样自 NYC Open Data · Building Footprints。摄影棚与表面来自 <a href="https://polyhaven.com/license" target="_blank" rel="noopener">Poly Haven · CC0</a>。使用 Three.js 渲染。</p>`
}
$('close').onclick=()=>index>=0?reset():dismiss()
$('reset').onclick=reset
function presentation(active){
 if(folded)hideHud(false);if(active&&index>=0)detach()
 document.body.classList.toggle('clean',active)
 $('full').innerHTML=icon(active?'restore':'full')
 $('full').title=active?'退出全屏':'全屏'
 $('full').setAttribute('aria-label',$('full').title)
 resize()
}
$('full').onclick=async()=>{
 const doc=document.documentElement
 if(document.fullscreenElement||document.webkitFullscreenElement) {
   await (document.exitFullscreen||document.webkitExitFullscreen).call(document)
   return
 }
 if(document.body.classList.contains('clean')){presentation(false);return}
 const request=doc.requestFullscreen||doc.webkitRequestFullscreen
 try{
   if(!request){presentation(true);return}
   await request.call(doc)
   presentation(true)
 }catch{presentation(true)}
}
function changed(){presentation(!!(document.fullscreenElement||document.webkitFullscreenElement))}
document.addEventListener('fullscreenchange',changed)
document.addEventListener('webkitfullscreenchange',changed)
// Anchor in camera space so even a long eased dolly retains the cursor's
// pixel. Sample only once per wheel burst, once per pan or pinch.
let panMode=false,folded=false,lastWheel=-10,anchorX=0,anchorY=0
let points=new Map(),down=null,hoverTick=0,leftPan=false,lastTap=null
function hideHud(v){
 if(v&&document.body.classList.contains('clean'))return
 folded=v;menu(false)
 document.body.classList.toggle('folded',v)
 $('unfold').hidden=!v
 if(v&&index>=0)detach()
 if(v&&!panel.hidden)dismiss()
 if(document.activeElement?.tagName==='BUTTON')canvas.focus({preventScroll:true})
}
$('fold').onclick=()=>hideHud(true)
$('unfold').onclick=()=>hideHud(false)
function setPan(v){
 panMode=v
 $('pan').setAttribute('aria-pressed',v)
 const text=v?'切换到旋转':'切换到平移'
 $('pan').title=text+' (P)';$('pan').setAttribute('aria-label',text)
 canvas.style.cursor='';canvas.classList.toggle('pan',v);hover=-1
}
$('pan').onclick=()=>{menu(false);setPan(!panMode)}
const freeFit=()=>Math.max(1,1.165/cam.aspect)
const minSpan=()=>7.5/freeFit()
const spanUnit=()=>freeFit()*.5/Math.tan(cam.fov*PI/360)
function detach(){
 // Bake any landmark card shift into the aim before freeing the lens.
 const d=cam.position.distanceTo(new V(curr.x,curr.y,curr.z))
 const v=cam.view
 const f=cam.getWorldDirection(new V())
 const center=cam.position.clone().addScaledVector(f,d)
 dismiss()
 curr={x:center.x,y:center.y,z:center.z,span:d/spanUnit(),p:curr.p,a:curr.a}
 if(v)offset(curr,v.offsetX,v.offsetY)
 goal={...curr}
}
function offset(p,dx,dy){
 // Positive dx moves the pivot right. Camera local +Y is screen up.
 const scale=p.span*freeFit()/innerHeight
 const u=dx*scale,v=-dy*scale
 const ca=Math.cos(p.a),sa=Math.sin(p.a),sp=Math.sin(p.p)
 p.x+=u*ca-v*sa*sp
 p.y+=v*Math.cos(p.p)
 p.z-=u*sa+v*ca*sp
}
function bounds(p){
 const radius=Math.hypot(p.x,p.z)
 if(radius>182){p.x*=182/radius;p.z*=182/radius}
 // On a portrait screen the miniature fits across the short axis. Leave
 // room to pan through the extra vertical field without hitting the floor.
 const margin=Math.min(128,p.span*freeFit()*.13)
 p.y=clamp(p.y,Math.max(-8-margin,4.5-p.span*spanUnit()*Math.sin(p.p)),194+margin)
}
function beginPlane(x,y){
 if(!ready)return
 if(auto)spin(false)
 const d0=cam.position.distanceTo(new V(curr.x,curr.y,curr.z))
 const z=film.probe(x/innerWidth,y/innerHeight)
 const at=new V(x/innerWidth*2-1,1-y/innerHeight*2,.5).unproject(cam).sub(cam.position)
 const dir=cam.getWorldDirection(new V())
 at.multiplyScalar(z/Math.max(.00001,at.dot(dir))).add(cam.position)
 const hit=z>cam.near&&z<cam.far*.76&&Math.hypot(at.x,at.z)<164&&at.y>-3&&at.y<196
 const d=hit?z:d0
 const pivot=cam.position.clone().addScaledVector(dir,d)
 const v=cam.view
 dismiss()
 curr={x:pivot.x,y:pivot.y,z:pivot.z,a:curr.a,p:curr.p,span:d/spanUnit()}
 // The old card frustum has already shifted the apparent centre. Remove
 // it on this plane without disturbing the pixel under the finger.
 if(v)offset(curr,v.offsetX,v.offsetY)
 goal={...curr}
 updated=true
}
function adjust(x,y,u,v,f){
 const prev=goal.span
 goal.span=clamp(prev*f,Math.min(prev,minSpan()),Math.max(prev,580))
 const k=goal.span/prev
 // Offset at the old scale minus offset at the new scale.
 const dx=(x-innerWidth/2)-k*(u-innerWidth/2)
 const dy=(y-innerHeight/2)-k*(v-innerHeight/2)
 const q={...goal,span:prev}
 offset(q,dx,dy)
 goal.x=q.x;goal.y=q.y;goal.z=q.z
 bounds(goal);updated=true
}
function zoom(f,x=innerWidth/2,y=innerHeight/2){
 if(!ready)return
 const t=clock()
 if(t-lastWheel>.28||Math.hypot(anchorX-x,anchorY-y)>20||auto||index>=0)beginPlane(x,y)
 lastWheel=clock();anchorX=x;anchorY=y
 adjust(x,y,x,y,f)
}
$('plus').onclick=()=>zoom(.8);$('minus').onclick=()=>zoom(1.25)
canvas.addEventListener('wheel',e=>{
 e.preventDefault()
 const unit=e.deltaMode===1?16:e.deltaMode===2?innerHeight:1
 zoom(Math.exp(clamp(e.deltaY*unit*(e.ctrlKey?.008:.00195),-.54,.54)),e.clientX,e.clientY)
},{passive:false})
canvas.oncontextmenu=e=>e.preventDefault()
const ray=new T.Raycaster()
function pick(x,y,confirm=false){
 if(!ready||folded||panMode||document.body.classList.contains('clean'))return -1
 ray.setFromCamera(new T.Vector2(x/innerWidth*2-1,1-y/innerHeight*2),cam)
 let hit=ray.intersectObjects(targets,true)[0]
 if(!hit)return -1
 // A foreground house must win over a landmark behind its facade.
 if(confirm&&-hit.point.clone().applyMatrix4(cam.matrixWorldInverse).z>film.probe(x/innerWidth,y/innerHeight)+.7)return -1
 let obj=hit.object;while(obj&&!obj.userData.id)obj=obj.parent
 return data.findIndex(t=>t[0]===obj?.userData.id)
}
canvas.onpointerdown=e=>{
 if(!ready||points.size>=2)return
 if(!list.hidden){menu(false);return}
 if(!panel.hidden&&index<0)dismiss()
 const x=e.clientX,y=e.clientY
 canvas.setPointerCapture(e.pointerId)
 if(auto)spin(false)
 lastWheel=-10;hover=-1
 points.set(e.pointerId,[x,y])
 leftPan=panMode||e.button===1||e.button===2||e.shiftKey
 down=points.size===1&&e.button===0&&!e.shiftKey?[x,y]:null
 if(points.size===2){
  const [u,v]=points.values().next().value
  beginPlane((x+u)/2,(y+v)/2)
  lastTap=null
 }else if(leftPan)beginPlane(x,y)
}
canvas.onpointermove=e=>{
 const x=e.clientX,y=e.clientY
 if(!points.has(e.pointerId)){
   if(e.pointerType==='mouse'&&clock()-hoverTick>.085){
    hoverTick=clock();hover=pick(x,y);canvas.style.cursor=panMode?'move':hover>=0?'pointer':''
    updated=true
   }
   return
 }
 const [u,v]=points.get(e.pointerId)
 if(down&&Math.hypot(x-down[0],y-down[1])>4){down=null;lastTap=null}
 if(points.size===2){
   const [a,b]=[...points].find(([k])=>k!==e.pointerId)[1]
   const f=Math.max(5,Math.hypot(a-u,b-v))/Math.max(5,Math.hypot(x-a,y-b))
   adjust((a+u)/2,(b+v)/2,(a+x)/2,(b+y)/2,clamp(f,.42,2.38))
 }else if(leftPan){
   adjust(u,v,x,y,1)
 }else{
   goal.a-=(x-u)*4.8/Math.min(900,innerWidth)
   goal.p=clamp(goal.p+(y-v)*2.6/innerHeight,.045,1.46)
   bounds(goal)
 }
 points.set(e.pointerId,[x,y]);updated=true
}
function release(e){
 if(!points.delete(e.pointerId))return
 down=null;leftPan=panMode
}
canvas.onpointercancel=canvas.onlostpointercapture=release
canvas.onpointerup=e=>{
 if(!points.has(e.pointerId))return
 const click=down&&points.size===1&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<5
 release(e)
 if(!click)return
 const x=e.clientX,y=e.clientY,t=clock(),id=pick(x,y,true)
 if(id>=0){lastTap=null;focus(id);return}
 if(lastTap&&t-lastTap.t<.38&&Math.hypot(x-lastTap.x,y-lastTap.y)<22){
   beginPlane(x,y);adjust(x,y,innerWidth/2,innerHeight/2,.52)
   lastTap=null
 }else{
   lastTap={t,x,y}
   if(index>=0)detach()
 }
}
canvas.onpointerleave=()=>{hover=-1;updated=true}

function view(k){
   reset()
   const [x,y,z,a,p,span]=[[0,55,0,-.078,.292,345],[-79,55,60,.147,.166,142],[48,23,83,-.175,.204,112],[-3,14,43,.45,.19,40],[0,51,0,2.42,.42,334],[46.8,12,79.7,.69,.227,25],[-33,7.45,138,.53,.135,16],[-16,8,46,.45,.14,21]][+k-1]
   goal={x,y,z,a:azimuth(a),p,span}
 }
addEventListener('keydown',e=>{
 if(!e.repeat&&e.code==='KeyH'){hideHud(!folded);return}
 if(e.code==='Escape'&&folded){hideHud(false);return}
 if(!e.repeat&&e.code==='KeyP')setPan(!panMode)
 if(['1','2','3','4','5','6','7','8'].includes(e.key))view(e.key)
 if(e.code==='KeyM'&&!e.repeat)$('sounds').click()
 if(e.code==='KeyG')lighting(.5,!golden)
 if(e.code==='Escape'&&document.body.classList.contains('clean')){presentation(false);return}
 if(e.code==='Escape'||e.code==='KeyR')reset()
 if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();spin(!auto)}
 if(e.key==='+'||e.key==='=')zoom(.8)
 if(e.key==='-')zoom(1.25)
 if(e.key.startsWith('Arrow')){spin(false);goal.a+=e.key==='ArrowRight'?.2:e.key==='ArrowLeft'?-.2:0;goal.p=clamp(goal.p+(e.key==='ArrowDown'?-.11:e.key==='ArrowUp'?.11:0),.045,1.46)}
})
const reduced=matchMedia("(prefers-reduced-motion: reduce)")
// Prefer the compositor. Some desktop window managers starve rAF on a visible
// canvas. A watchdog keeps a bounded foreground cadence only in that case.
let scheduled=0,watch=0,usingTimer=false,rafAt=0
function schedule(){
 if(!scheduled)scheduled=requestAnimationFrame(()=>{
  scheduled=0;clearTimeout(watch);usingTimer=rafAt>0&&clock()-rafAt>.16;rafAt=clock()
  draw()
 })
 clearTimeout(watch)
 if(!document.hidden&&!reduced.matches)watch=setTimeout(()=>{
   if(document.hidden)return
   usingTimer=true;draw()
 },usingTimer?20:30)
}
function draw(){
 schedule()
 const t=clock(),dt=Math.min(.22,t-last)
 const active=auto||points.size||updated||Math.abs(night-n)>.001||Object.keys(goal).some(k=>Math.abs(curr[k]-goal[k])>.0008)
 if(document.hidden||t-last<.006||(!active&&(reduced.matches||t-last<(innerWidth<740?.031:.019))))return
 const moving=auto||points.size||Object.keys(goal).some(k=>Math.abs(curr[k]-goal[k])>(['a','p'].includes(k)?.003:.42))
 last=t;updated=false
 if(auto){speed=T.MathUtils.lerp(speed,.14,1-Math.exp(-dt*3));goal.a+=speed*dt}
 for(let k in goal)curr[k]=T.MathUtils.lerp(curr[k],goal[k],1-Math.exp(-dt*(points.size?17:5.85)))
 const {x,y,z,p,a,span}=curr,aspect=cam.aspect
 
 let width=span
 if(index>=0){
   const fit=data[index][0]
   if(fit==='bridge')width=Math.max(width,width*.87/aspect)
   else width=Math.max(width,width*(fit==='park'?.84:.47)/aspect)
 }else width*=Math.max(1,1.165/aspect)
 const d=width*.5/Math.tan(cam.fov*PI/360)
 cam.position.set(x+d*Math.sin(a)*Math.cos(p),y+d*Math.sin(p),z+d*Math.cos(a)*Math.cos(p))
 cam.lookAt(x,y,z)
 const shift=index>=0?(innerWidth<741?0:Math.min(.15,160/innerWidth)):0
 const up=index>=0&&innerWidth<741?-.117:0
 if(!cam.view||cam.view.fullWidth!==innerWidth||cam.view.fullHeight!==innerHeight||cam.view.offsetX!==-shift*innerWidth||cam.view.offsetY!==-up*innerHeight)cam.setViewOffset(innerWidth,innerHeight,-shift*innerWidth,-up*innerHeight,innerWidth,innerHeight)
 n=T.MathUtils.lerp(n,night,1-Math.exp(-dt*5))
 if(Math.abs(n-night)<.001)n=night
 const litFactor=Math.min(1,n*1.22);intensity.value=litFactor;promenade.value=Math.min(1,n*1.33)
 for(let entry of materials){
   const {m,baseE,lit,i}=entry
   const highlight=i>=0&&(i===index||i===hover)
   entry.focus=T.MathUtils.lerp(entry.focus,highlight?1:0,1-Math.exp(-dt*6))
   m.emissive.copy(baseE).multiplyScalar(lit[0]+lit[1]*litFactor)
   m.emissive.r+=entry.focus*.064;m.emissive.g+=entry.focus*.028;m.emissive.b+=entry.focus*.008
   m.emissiveIntensity=1
 }
 base.halos.material.uniforms.power.value=litFactor*.31
 elapsed.value=reduced.matches?0:t-start; base.tick(elapsed.value,n);base.halos.material.uniforms.time.value=elapsed.value
 listen(curr,n,base)
 film(cam,base,n,elapsed.value,d,!!moving,Math.abs(n-night)>.001,fastMotion,golden)
}
// Architectural uplights fall off away from the upper terraces.
const promenade={value:1}
function uplight(material,id){
 // Vary occupancy per floor, retaining the sill and blind pattern in the atlas.
 if(id==='wtc'&&material.emissiveMap){
  material.customProgramCacheKey=()=>'glass'
  material.onBeforeCompile=shader=>{
   shader.uniforms.prom=promenade
   shader.vertexShader='varying vec3 localP;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalP=position;')
   shader.fragmentShader='varying vec3 localP;uniform float prom;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
    #include <emissivemap_fragment>
    float floorIndex=floor(localP.y/4.1);
    float unit=fract(sin(dot(vec2(floorIndex,floor(localP.x*.34)+floor(localP.z*.35)),vec2(71.3,43.32)))*5213.);
    totalEmissiveRadiance*=.11+1.86*unit*unit;
    float stripe=fract(sin(floorIndex*8.178)*935.24);
    diffuseColor.rgb*=.7+stripe*.23;
    float veil=smoothstep(48.,410.,localP.y);
    totalEmissiveRadiance+=vec3(.023,.042,.070)*veil*(.77+.21*sin(localP.y*.06))*(.43+.57*abs(normal.z));
   `)
  }
  return
 }
 const effect={
  empire:'(.075*smoothstep(42.,128.,elevation)+.31*smoothstep(121.,165.,elevation)+.27*exp(-abs(elevation-145.)*.18))*(.29+pow(abs(sin(objectPos.x*.79)),7.))',
  chrysler:'.265*smoothstep(104.,136.,elevation)*(1.-smoothstep(146.,158.,elevation))+.058*smoothstep(38.,89.,elevation)',
  bridge:'.043*exp(-abs(elevation-13.)*.092)+.064*smoothstep(24.,39.,elevation)',
  liberty:'.036*exp(-abs(elevation-43.)*.061)'
 }[id]
 if(!effect||material.userData.lit||material.name==='flame')return
 material.customProgramCacheKey=()=>id
 material.onBeforeCompile=shader=>{
  shader.uniforms.prom=promenade
  shader.vertexShader='varying float elevation;varying vec3 objectPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nelevation=(modelMatrix*vec4(position,1.)).y;objectPos=position;')
  shader.fragmentShader='varying float elevation;varying vec3 objectPos;uniform float prom;\n'+shader.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight+=vec3(1.,.465,.133)*('+effect+')*prom*(diffuseColor.rgb*1.44+.153);\n#include <opaque_fragment>')
 }
}
async function init(){
 await surfacesReady
 const result=await model(scene)
 ;({world,base,poi}=result)
 world.updateMatrixWorld(true)
 targets=Object.values(poi)
 let known=new Set()
 world.traverse(mesh=>{
  if(!mesh.isMesh||!mesh.material.emissive)return
  let root=mesh;while(root&&!root.userData.id)root=root.parent
  const i=data.findIndex(t=>t[0]===root?.userData.id)
  if(i>=0&&mesh.material.userData.owner!==i){
   mesh.material=mesh.material.clone();mesh.material.userData.owner=i
  }
  const m=mesh.material
  if(m.alphaTest>0)m.alphaToCoverage=true
  if(known.has(m))return;known.add(m)
  uplight(m,root?.userData.id);life(mesh,m)
  if(i===3&&m.emissiveMap){m.userData.lit=.75;m.roughness=.63;m.metalness=.92;m.color.setRGB(1.44,1.65,1.69)}
  let lit=m.userData.lit?[0,m.userData.lit]:m.name==='flame'?[.88,1.85]:m.name==='light'?[.1,2.5]:[m.emissiveIntensity,0]
  materials.push({m,baseE:m.emissive.clone(),lit,i,focus:0})
 })
 start=clock();renderer.shadowMap.needsUpdate=true;ready=true;draw()
 $('load').style.opacity=0;setTimeout(()=>$('load').hidden=true,650)
}
init().catch(e=>window.fail(e.message))
}

