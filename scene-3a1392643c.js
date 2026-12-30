function Fp(s,e){let t=e.sampleRate,n=Math.round(.17*t),i=Math.round(t*1.55),r=e.length-2*n-i,o=s.createBuffer(e.numberOfChannels,r,t);for(let a=0;a<e.numberOfChannels;a++){let c=e.getChannelData(a),l=o.getChannelData(a);l.set(c.subarray(n+i,n+i+r));for(let h=0;h<i;h++){let u=Math.PI*.5*h/(i-1);l[r-i+h]=l[r-i+h]*Math.cos(u)+c[n+h]*Math.sin(u)}}return o}function hu(s,e){let t,n,i,r=!1,o,a=-5,c={},l,h=0,u=!1,f=[],d,m=0;function v(){s.innerHTML=e(r?"loud":"quiet")+"<span>"+(r?"\u58F0\u97F3\u5F00":"\u542C\u57CE\u5E02")+"</span>",s.setAttribute("aria-pressed",r),s.title=u?"\u58F0\u97F3\u6682\u4E0D\u53EF\u7528\uFF0C\u70B9\u51FB\u91CD\u8BD5":r?"\u5173\u95ED\u57CE\u5E02\u58F0\u97F3 (M)":"\u5F00\u542F\u57CE\u5E02\u58F0\u97F3 (M)",s.setAttribute("aria-label",s.title.split(" (")[0])}function g(S,T,D=.28){S.cancelScheduledValues(h),S.setTargetAtTime(T,h,D)}async function p(){let S=(await import("./sound-data.js")).default;n=t.createGain(),n.gain.value=0,n.connect(t.destination);let T=t.createDynamicsCompressor();T.threshold.value=-12,T.knee.value=8,T.ratio.value=5,T.attack.value=.004,T.release.value=.23,T.connect(n);function D(A,R=0){let B=t.createBufferSource(),H=t.createBiquadFilter(),$=t.createStereoPanner(),j=t.createGain();return B.loop=!0,B.buffer=A,H.frequency.value=8500,H.Q.value=.53,j.gain.value=0,B.connect(H).connect($).connect(j).connect(T),B.start(0,R),{input:B,fader:j,eq:H,pan:$}}await Promise.all(Object.entries(S).map(async([A,R])=>{let B=Uint8Array.from(atob(R),j=>j.charCodeAt(0)),H=await t.decodeAudioData(B.buffer);if(A==="horn"){d={decoded:H,limiter:T};return}let $=Fp(t,H);A==="motor"?f=[0,.32,.66].map(j=>D($,j*$.duration)):c[A]=D($)}));let k=t.sampleRate*5,F=t.createBuffer(1,k,t.sampleRate),O=F.getChannelData(0);for(let A=0;A<k;A++)O[A]=(Math.random()-.5)*(.73+.19*Math.sin(2*Math.PI*A*13.6/t.sampleRate));l=D(F),l.eq.type="bandpass",l.eq.Q.value=1.65,m=t.currentTime+6.4}function b(){if(!t||!n)return;clearTimeout(i),h=t.currentTime;let S=r&&!document.hidden;S&&t.state==="suspended"&&t.resume().catch(()=>{}),g(n.gain,S?.91:0,.075),S||(i=setTimeout(()=>{(!r||document.hidden)&&t?.suspend().catch(()=>{})},720))}return s.onclick=async()=>{r=!r,u=!1,v();try{r&&(clearTimeout(i),t??(t=new AudioContext),await t.resume(),o??(o=p()),await o,a=-5),b()}catch{r=!1,u=!0,v(),t&&t.close().catch(()=>{}),o=t=n=l=void 0,c={},f=[]}},document.addEventListener("visibilitychange",b),window.addEventListener("pagehide",()=>t?.suspend()),window.addEventListener("pageshow",()=>{r&&t?.resume()}),v(),function({x:T,y:D,z:k,span:F,a:O},A,R){if(!r||!l||!R.ferry||document.hidden||(h=t.currentTime,h-a<.045))return;a=h;let B=Math.max(0,2*A-1),H=1/(1+(F/126)**2),$=Math.cos(O),j=Math.sin(O),q=I=>Math.hypot(I.x-T,I.z-k,.66*(I.y-D)),Z=I=>.82*Math.tanh(((I.x-T)*$-(I.z-k)*j)/Math.max(12,F*.34));function E(I,V,X,G,Y=.65){g(I.pan.pan,Z(V)*Y),g(I.eq.frequency,G),g(I.fader.gain,X)}let x=R.cars,w=R.crowds.reduce((I,V)=>q(I)<q(V)?I:V),y=1/(1+(q(w)/38)**2);E(c.people,w,(.38+.57*y*(H+.21))*(1-.49*B),4800+H*5e3,.52);let _={x:32,y:1,z:100},M={x:82,y:7,z:-23};E(c.quay,_,.102+.51*H/(1+(q(_)/62)**2),4300+H*5600),E(c.canopy,M,(.045+.5*H/(1+(q(M)/46)**2))*(1-B),7300+H*4200),E(l,R.ferry,.003+.28*H/(1+(q(R.ferry)/31)**2),108+H*30,1);let L=null,P=1/0;for(let I of x){I.range=q(I);let V=I.range+Math.min(I.speed*2.4,13);I.kind===1&&V<P&&(L=I,P=V)}let C=new Set;for(let I=0;I<f.length;I++){let V=f[I],X=null,G=1/0;for(let W of x){if(C.has(W))continue;let K=W.range*(V.src===W?.73:1);K<G&&(G=K,X=W)}if(!X)continue;V.src=X,C.add(X);let Y=Math.min(1,X.speed/9.6),ne=1/(1+(X.range/19)**2);g(V.input.playbackRate,(X.kind===2?.64:.79)+.35*Y+I*.031,.17),E(V,X,(.033+.335*H*ne)*(.55+.57*Y),1240+ne*4900,1)}let U=f[0].src;if(U&&E(c.cars,U,(.48+.38*H/(1+(U.range/35)**2))*(1-.27*B),4300+H*4700,.29),L&&h>m&&(m=h+13+Math.random()*16+13*B,L.range<Math.max(62,F*.67))){let I=t.createBufferSource(),V=t.createStereoPanner(),X=t.createGain();I.buffer=d.decoded,I.playbackRate.value=.89+Math.random()*.18,V.pan.value=Z(L),X.gain.value=(.31+.17*H)/(1+L.range/129),I.connect(V).connect(X).connect(d.limiter),I.start(h,0,Math.random()<.5?.27:.66)}}}var Qu=0,Ul=1,ef=2;var Nl=1,Fa=2,ti=3,Mn=0,Ut=1,pt=2,Ti=0,es=1,_o=2,Fl=3,Ol=4,tf=5,Bi=100,nf=101,sf=102,rf=103,of=104,af=200,cf=201,lf=202,hf=203,ua=204,fa=205,uf=206,ff=207,df=208,pf=209,mf=210,gf=211,xf=212,vf=213,_f=214,Oa=0,Ba=1,za=2,ts=3,ka=4,Va=5,Ha=6,Ga=7,Bl=0,yf=1,Mf=2,wi=0,bf=1,Sf=2,Tf=3,Wa=4,wf=5,Ef=6,Af=7,vl="attached",Rf="detached",zl=300,ps=301,ms=302,ir=303,Xa=304,yo=306,zt=1e3,Nn=1001,Hs=1002,Wt=1003,qa=1004;var gs=1005;var ht=1006,sr=1007;var Vt=1008;var En=1009,kl=1010,Vl=1011,rr=1012,Ya=1013,ni=1014,Zt=1015,rn=1016,Za=1017,ja=1018,or=1020,Hl=35902,Gl=35899,Wl=1021,Xl=1022,on=1023,Gs=1026,ar=1027,Wi=1028,Ka=1029,ql=1030,$a=1031;var Ja=1033,Mo=33776,bo=33777,So=33778,To=33779,Qa=35840,ec=35841,tc=35842,nc=35843,ic=36196,sc=37492,rc=37496,oc=37808,ac=37809,cc=37810,lc=37811,hc=37812,uc=37813,fc=37814,dc=37815,pc=37816,mc=37817,gc=37818,xc=37819,vc=37820,_c=37821,yc=36492,Mc=36494,bc=36495,Sc=36283,Tc=36284,wc=36285,Ec=36286;var ns=2300,is=2301,ha=2302,_l=2400,yl=2401,Ml=2402,Cf=2500;var Yl=0,wo=1,cr=2,If=3200,Pf=3201;var Zl=0,Lf=1,An="",lt="srgb",Pt="srgb-linear",zr="linear",gt="srgb";var Qi=7680;var bl=519,Df=512,Uf=513,Nf=514,jl=515,Ff=516,Of=517,Bf=518,zf=519,da=35044,Ei=35048;var Kl="300 es",Hn=2e3,kr=2001;var xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uu=1234567,Nr=Math.PI/180,ss=180/Math.PI;function Fn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xt[s&255]+Xt[s>>8&255]+Xt[s>>16&255]+Xt[s>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[t&63|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[n&255]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function Je(s,e,t){return Math.max(e,Math.min(t,s))}function $l(s,e){return(s%e+e)%e}function Op(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Bp(s,e,t){return s!==e?(t-s)/(e-s):0}function Fr(s,e,t){return(1-t)*s+t*e}function zp(s,e,t,n){return Fr(s,e,1-Math.exp(-t*n))}function kp(s,e=1){return e-Math.abs($l(s,e*2)-e)}function Vp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Hp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Gp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Wp(s,e){return s+Math.random()*(e-s)}function Xp(s){return s*(.5-Math.random())}function qp(s){s!==void 0&&(uu=s);let e=uu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Yp(s){return s*Nr}function Zp(s){return s*ss}function jp(s){return(s&s-1)===0&&s!==0}function Kp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function $p(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Jp(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*m,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*m,a*l);break;case"ZYZ":s.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Vn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function mt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ht={DEG2RAD:Nr,RAD2DEG:ss,generateUUID:Fn,clamp:Je,euclideanModulo:$l,mapLinear:Op,inverseLerp:Bp,lerp:Fr,damp:zp,pingpong:kp,smoothstep:Vp,smootherstep:Hp,randInt:Gp,randFloat:Wp,randFloatSpread:Xp,seededRandom:qp,degToRad:Yp,radToDeg:Zp,isPowerOfTwo:jp,ceilPowerOfTwo:Kp,floorPowerOfTwo:$p,setQuaternionFromProperEuler:Jp,normalize:mt,denormalize:Vn},Ce=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(u!==v||c!==f||l!==d||h!==m){let g=1-a,p=c*f+l*d+h*m+u*v,b=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let D=Math.sqrt(S),k=Math.atan2(D,p*b);g=Math.sin(g*k)/D,a=Math.sin(a*k)/D}let T=a*b;if(c=c*g+f*T,l=l*g+d*T,h=h*g+m*T,u=u*g+v*T,g===1-a){let D=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=D,l*=D,h*=D,u*=D}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-a*d,e[t+2]=l*m+h*d+a*f-c*u,e[t+3]=h*m-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ae=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hc.copy(this).projectOnVector(e),this.sub(Hc)}reflect(e){return this.sub(Hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hc=new ae,fu=new cn,je=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],v=i[0],g=i[3],p=i[6],b=i[1],S=i[4],T=i[7],D=i[2],k=i[5],F=i[8];return r[0]=o*v+a*b+c*D,r[3]=o*g+a*S+c*k,r[6]=o*p+a*T+c*F,r[1]=l*v+h*b+u*D,r[4]=l*g+h*S+u*k,r[7]=l*p+h*T+u*F,r[2]=f*v+d*b+m*D,r[5]=f*g+d*S+m*k,r[8]=f*p+d*T+m*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=t*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(i*l-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=f*v,e[4]=(h*t-i*c)*v,e[5]=(i*r-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Gc.makeScale(e,t)),this}rotate(e){return this.premultiply(Gc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gc=new je;function Jl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ws(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function kf(){let s=Ws("canvas");return s.style.display="block",s}var du={};function Xs(s){s in du||(du[s]=!0,console.warn(s))}function Vf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var pu=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qp(){let s={enabled:!0,workingColorSpace:Pt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(i.r=gi(i.r),i.g=gi(i.g),i.b=gi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(i.r=Vs(i.r),i.g=Vs(i.g),i.b=Vs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===An?zr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Xs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Xs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Pt]:{primaries:e,whitePoint:n,transfer:zr,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:lt},outputColorSpaceConfig:{drawingBufferColorSpace:lt}},[lt]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:lt}}}),s}var rt=Qp();function gi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Vs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var As,pa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{As===void 0&&(As=Ws("canvas")),As.width=e.width,As.height=e.height;let i=As.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=As}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gi(t[n]/255)*255):t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},em=0,qs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Fn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Wc(i[o].image)):r.push(Wc(i[o]))}else r=Wc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?pa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tm=0,Xc=new ae,Dt=class s extends xi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Nn,i=Nn,r=ht,o=Vt,a=on,c=En,l=s.DEFAULT_ANISOTROPY,h=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Fn(),this.name="",this.source=new qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zt:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case Hs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zt:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case Hs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=zl;Dt.DEFAULT_ANISOTROPY=1;var tt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,T=(d+1)/2,D=(p+1)/2,k=(h+f)/4,F=(u+v)/4,O=(m+g)/4;return S>T&&S>D?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=k/n,r=F/n):T>D?T<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(T),n=k/i,r=O/i):D<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(D),n=F/r,i=O/r),this.set(n,i,r,t),this}let b=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-v)/b,this.z=(f-h)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ma=class extends xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ht,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Dt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new qs(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends ma{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vr=class extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ga=class extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var en=class{constructor(e=new ae(1/0,1/0,1/0),t=new ae(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(e.matrixWorld),this.union(Oo)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),Bo.subVectors(this.max,Er),Rs.subVectors(e.a,Er),Cs.subVectors(e.b,Er),Is.subVectors(e.c,Er),Pi.subVectors(Cs,Rs),Li.subVectors(Is,Cs),ji.subVectors(Rs,Is);let t=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-ji.z,ji.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,ji.z,0,-ji.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-ji.y,ji.x,0];return!qc(t,Rs,Cs,Is,Bo)||(t=[1,0,0,0,1,0,0,0,1],!qc(t,Rs,Cs,Is,Bo))?!1:(zo.crossVectors(Pi,Li),t=[zo.x,zo.y,zo.z],qc(t,Rs,Cs,Is,Bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},li=[new ae,new ae,new ae,new ae,new ae,new ae,new ae,new ae],Bn=new ae,Oo=new en,Rs=new ae,Cs=new ae,Is=new ae,Pi=new ae,Li=new ae,ji=new ae,Er=new ae,Bo=new ae,zo=new ae,Ki=new ae;function qc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ki.fromArray(s,r);let a=i.x*Math.abs(Ki.x)+i.y*Math.abs(Ki.y)+i.z*Math.abs(Ki.z),c=e.dot(Ki),l=t.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var nm=new en,Ar=new ae,Yc=new ae,hn=class{constructor(e=new ae,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):nm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ar.subVectors(e,this.center);let t=Ar.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ar,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ar.copy(e.center).add(Yc)),this.expandByPoint(Ar.copy(e.center).sub(Yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hi=new ae,Zc=new ae,ko=new ae,Di=new ae,jc=new ae,Vo=new ae,Kc=new ae,zi=class{constructor(e=new ae,t=new ae(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Zc.copy(e).add(t).multiplyScalar(.5),ko.copy(t).sub(e).normalize(),Di.copy(this.origin).sub(Zc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ko),a=Di.dot(this.direction),c=-Di.dot(ko),l=Di.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Zc).addScaledVector(ko,f),d}intersectSphere(e,t){hi.subVectors(e.center,this.origin);let n=hi.dot(this.direction),i=hi.dot(hi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,i,r){jc.subVectors(t,e),Vo.subVectors(n,e),Kc.crossVectors(jc,Vo);let o=this.direction.dot(Kc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,e);let c=a*this.direction.dot(Vo.crossVectors(Di,Vo));if(c<0)return null;let l=a*this.direction.dot(jc.cross(Di));if(l<0||c+l>o)return null;let h=-a*Di.dot(Kc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class s{constructor(e,t,n,i,r,o,a,c,l,h,u,f,d,m,v,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,f,d,m,v,g)}set(e,t,n,i,r,o,a,c,l,h,u,f,d,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ps.setFromMatrixColumn(e,0).length(),r=1/Ps.setFromMatrixColumn(e,1).length(),o=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,v=l*u;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,v=a*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(im,e,sm)}lookAt(e,t,n){let i=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ui.crossVectors(n,_n),Ui.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ui.crossVectors(n,_n)),Ui.normalize(),Ho.crossVectors(_n,Ui),i[0]=Ui.x,i[4]=Ho.x,i[8]=_n.x,i[1]=Ui.y,i[5]=Ho.y,i[9]=_n.y,i[2]=Ui.z,i[6]=Ho.z,i[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],b=n[3],S=n[7],T=n[11],D=n[15],k=i[0],F=i[4],O=i[8],A=i[12],R=i[1],B=i[5],H=i[9],$=i[13],j=i[2],q=i[6],Z=i[10],E=i[14],x=i[3],w=i[7],y=i[11],_=i[15];return r[0]=o*k+a*R+c*j+l*x,r[4]=o*F+a*B+c*q+l*w,r[8]=o*O+a*H+c*Z+l*y,r[12]=o*A+a*$+c*E+l*_,r[1]=h*k+u*R+f*j+d*x,r[5]=h*F+u*B+f*q+d*w,r[9]=h*O+u*H+f*Z+d*y,r[13]=h*A+u*$+f*E+d*_,r[2]=m*k+v*R+g*j+p*x,r[6]=m*F+v*B+g*q+p*w,r[10]=m*O+v*H+g*Z+p*y,r[14]=m*A+v*$+g*E+p*_,r[3]=b*k+S*R+T*j+D*x,r[7]=b*F+S*B+T*q+D*w,r[11]=b*O+S*H+T*Z+D*y,r[15]=b*A+S*$+T*E+D*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+v*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+g*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],b=u*g*l-v*f*l+v*c*d-a*g*d-u*c*p+a*f*p,S=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,T=h*v*l-m*u*l+m*a*d-o*v*d-h*a*p+o*u*p,D=m*u*c-h*v*c-m*a*f+o*v*f+h*a*g-o*u*g,k=t*b+n*S+i*T+r*D;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/k;return e[0]=b*F,e[1]=(v*f*r-u*g*r-v*i*d+n*g*d+u*i*p-n*f*p)*F,e[2]=(a*g*r-v*c*r+v*i*l-n*g*l-a*i*p+n*c*p)*F,e[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*F,e[4]=S*F,e[5]=(h*g*r-m*f*r+m*i*d-t*g*d-h*i*p+t*f*p)*F,e[6]=(m*c*r-o*g*r-m*i*l+t*g*l+o*i*p-t*c*p)*F,e[7]=(o*f*r-h*c*r+h*i*l-t*f*l-o*i*d+t*c*d)*F,e[8]=T*F,e[9]=(m*u*r-h*v*r-m*n*d+t*v*d+h*n*p-t*u*p)*F,e[10]=(o*v*r-m*a*r+m*n*l-t*v*l-o*n*p+t*a*p)*F,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*F,e[12]=D*F,e[13]=(h*v*i-m*u*i+m*n*f-t*v*f-h*n*g+t*u*g)*F,e[14]=(m*a*i-o*v*i-m*n*c+t*v*c+o*n*g-t*a*g)*F,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*f+t*a*f)*F,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,v=o*h,g=o*u,p=a*u,b=c*l,S=c*h,T=c*u,D=n.x,k=n.y,F=n.z;return i[0]=(1-(v+p))*D,i[1]=(d+T)*D,i[2]=(m-S)*D,i[3]=0,i[4]=(d-T)*k,i[5]=(1-(f+p))*k,i[6]=(g+b)*k,i[7]=0,i[8]=(m+S)*F,i[9]=(g-b)*F,i[10]=(1-(f+v))*F,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ps.set(i[0],i[1],i[2]).length(),o=Ps.set(i[4],i[5],i[6]).length(),a=Ps.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],zn.copy(this);let l=1/r,h=1/o,u=1/a;return zn.elements[0]*=l,zn.elements[1]*=l,zn.elements[2]*=l,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,t.setFromRotationMatrix(zn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Hn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===Hn)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===kr)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Hn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===Hn)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===kr)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ps=new ae,zn=new Ve,im=new ae(0,0,0),sm=new ae(1,1,1),Ui=new ae,Ho=new ae,_n=new ae,gu=new Ve,xu=new cn,bn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xu.setFromEuler(this),this.setFromQuaternion(xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rm=0,vu=new ae,Ls=new cn,ui=new Ve,Go=new ae,Rr=new ae,om=new ae,am=new cn,_u=new ae(1,0,0),yu=new ae(0,1,0),Mu=new ae(0,0,1),bu={type:"added"},cm={type:"removed"},Ds={type:"childadded",child:null},$c={type:"childremoved",child:null},dt=class s extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new ae,t=new bn,n=new cn,i=new ae(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ve},normalMatrix:{value:new je}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(_u,e)}rotateY(e){return this.rotateOnAxis(yu,e)}rotateZ(e){return this.rotateOnAxis(Mu,e)}translateOnAxis(e,t){return vu.copy(e).applyQuaternion(this.quaternion),this.position.add(vu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_u,e)}translateY(e){return this.translateOnAxis(yu,e)}translateZ(e){return this.translateOnAxis(Mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Go.copy(e):Go.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Rr,Go,this.up):ui.lookAt(Go,Rr,this.up),this.quaternion.setFromRotationMatrix(ui),i&&(ui.extractRotation(i.matrixWorld),Ls.setFromRotationMatrix(ui),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bu),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cm),$c.child=e,this.dispatchEvent($c),$c.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bu),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,e,om),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,am,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};dt.DEFAULT_UP=new ae(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new ae,fi=new ae,Jc=new ae,di=new ae,Us=new ae,Ns=new ae,Su=new ae,Qc=new ae,el=new ae,tl=new ae,nl=new tt,il=new tt,sl=new tt,Oi=class s{constructor(e=new ae,t=new ae,n=new ae){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),kn.subVectors(e,t),i.cross(kn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){kn.subVectors(i,t),fi.subVectors(n,t),Jc.subVectors(e,t);let o=kn.dot(kn),a=kn.dot(fi),c=kn.dot(Jc),l=fi.dot(fi),h=fi.dot(Jc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,di.x),c.addScaledVector(o,di.y),c.addScaledVector(a,di.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return nl.setScalar(0),il.setScalar(0),sl.setScalar(0),nl.fromBufferAttribute(e,t),il.fromBufferAttribute(e,n),sl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(nl,r.x),o.addScaledVector(il,r.y),o.addScaledVector(sl,r.z),o}static isFrontFacing(e,t,n,i){return kn.subVectors(n,t),fi.subVectors(e,t),kn.cross(fi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),kn.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Us.subVectors(i,n),Ns.subVectors(r,n),Qc.subVectors(e,n);let c=Us.dot(Qc),l=Ns.dot(Qc);if(c<=0&&l<=0)return t.copy(n);el.subVectors(e,i);let h=Us.dot(el),u=Ns.dot(el);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Us,o);tl.subVectors(e,r);let d=Us.dot(tl),m=Ns.dot(tl);if(m>=0&&d<=m)return t.copy(r);let v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Ns,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Su.subVectors(r,i),a=(u-h)/(u-h+(d-m)),t.copy(i).addScaledVector(Su,a);let p=1/(g+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(Us,o).addScaledVector(Ns,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Wo={h:0,s:0,l:0};function rl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=rt.workingColorSpace){if(e=$l(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=rl(o,r,e+1/3),this.g=rl(o,r,e),this.b=rl(o,r,e-1/3)}return rt.colorSpaceToWorking(this,i),this}setStyle(e,t=lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=lt){let n=Hf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=lt){return rt.workingToColorSpace(qt.copy(this),e),Math.round(Je(qt.r*255,0,255))*65536+Math.round(Je(qt.g*255,0,255))*256+Math.round(Je(qt.b*255,0,255))}getHexString(e=lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(qt.copy(this),t);let n=qt.r,i=qt.g,r=qt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=lt){rt.workingToColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,i=qt.b;return e!==lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(Wo);let n=Fr(Ni.h,Wo.h,t),i=Fr(Ni.s,Wo.s,t),r=Fr(Ni.l,Wo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Ue;Ue.NAMES=Hf;var lm=0,un=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=es,this.side=Mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ua,this.blendDst=fa,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(n.blending=this.blending),this.side!==Mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ua&&(n.blendSrc=this.blendSrc),this.blendDst!==fa&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Sn=class extends un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mi=hm();function hm(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function um(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Je(s,-65504,65504),mi.floatView[0]=s;let e=mi.uint32View[0],t=e>>23&511;return mi.baseTable[t]+((e&8388607)>>mi.shiftTable[t])}function fm(s){let e=s>>10;return mi.uint32View[0]=mi.mantissaTable[mi.offsetTable[e]+(s&1023)]+mi.exponentTable[e],mi.floatView[0]}var Wn=class{static toHalfFloat(e){return um(e)}static fromHalfFloat(e){return fm(e)}},Lt=new ae,Xo=new Ce,dm=0,ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=da,this.updateRanges=[],this.gpuType=Zt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xo.fromBufferAttribute(this,t),Xo.applyMatrix3(e),this.setXY(t,Xo.x,Xo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==da&&(e.usage=this.usage),e}};var Hr=class extends ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Gr=class extends ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ze=class extends ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},pm=0,Un=new Ve,ol=new dt,Fs=new ae,yn=new en,Cr=new en,Bt=new ae,Ye=class s extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jl(e)?Gr:Hr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return ol.lookAt(e),ol.updateMatrix(),this.applyMatrix4(ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ze(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new en);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ae(-1/0,-1/0,-1/0),new ae(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ae,1/0);return}if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Cr.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(yn.min,Cr.min),yn.expandByPoint(Bt),Bt.addVectors(yn.max,Cr.max),yn.expandByPoint(Bt)):(yn.expandByPoint(Cr.min),yn.expandByPoint(Cr.max))}yn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Bt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Bt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Bt.fromBufferAttribute(a,l),c&&(Fs.fromBufferAttribute(e,l),Bt.add(Fs)),i=Math.max(i,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let O=0;O<n.count;O++)a[O]=new ae,c[O]=new ae;let l=new ae,h=new ae,u=new ae,f=new Ce,d=new Ce,m=new Ce,v=new ae,g=new ae;function p(O,A,R){l.fromBufferAttribute(n,O),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,R),f.fromBufferAttribute(r,O),d.fromBufferAttribute(r,A),m.fromBufferAttribute(r,R),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let B=1/(d.x*m.y-m.x*d.y);isFinite(B)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(B),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(B),a[O].add(v),a[A].add(v),a[R].add(v),c[O].add(g),c[A].add(g),c[R].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let O=0,A=b.length;O<A;++O){let R=b[O],B=R.start,H=R.count;for(let $=B,j=B+H;$<j;$+=3)p(e.getX($+0),e.getX($+1),e.getX($+2))}let S=new ae,T=new ae,D=new ae,k=new ae;function F(O){D.fromBufferAttribute(i,O),k.copy(D);let A=a[O];S.copy(A),S.sub(D.multiplyScalar(D.dot(A))).normalize(),T.crossVectors(k,A);let B=T.dot(c[O])<0?-1:1;o.setXYZW(O,S.x,S.y,S.z,B)}for(let O=0,A=b.length;O<A;++O){let R=b[O],B=R.start,H=R.count;for(let $=B,j=B+H;$<j;$+=3)F(e.getX($+0)),F(e.getX($+1)),F(e.getX($+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new ae,r=new ae,o=new ae,a=new ae,c=new ae,l=new ae,h=new ae,u=new ae;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new ut(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tu=new Ve,$i=new zi,qo=new hn,wu=new ae,Yo=new ae,Zo=new ae,jo=new ae,al=new ae,Ko=new ae,Eu=new ae,$o=new ae,$e=class extends dt{constructor(e=new Ye,t=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Ko.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(al.fromBufferAttribute(u,e),o?Ko.addScaledVector(al,h):Ko.addScaledVector(al.sub(t),h))}t.add(Ko)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(r),$i.copy(e.ray).recast(e.near),!(qo.containsPoint($i.origin)===!1&&($i.intersectSphere(qo,wu)===null||$i.origin.distanceToSquared(wu)>(e.far-e.near)**2))&&(Tu.copy(r).invert(),$i.copy(e.ray).applyMatrix4(Tu),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let T=b,D=S;T<D;T+=3){let k=a.getX(T),F=a.getX(T+1),O=a.getX(T+2);i=Jo(this,p,e,n,l,h,u,k,F,O),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let b=a.getX(g),S=a.getX(g+1),T=a.getX(g+2);i=Jo(this,o,e,n,l,h,u,b,S,T),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),S=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let T=b,D=S;T<D;T+=3){let k=T,F=T+1,O=T+2;i=Jo(this,p,e,n,l,h,u,k,F,O),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let b=g,S=g+1,T=g+2;i=Jo(this,o,e,n,l,h,u,b,S,T),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function mm(s,e,t,n,i,r,o,a){let c;if(e.side===Ut?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Mn,a),c===null)return null;$o.copy(a),$o.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo($o);return l<t.near||l>t.far?null:{distance:l,point:$o.clone(),object:s}}function Jo(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Yo),s.getVertexPosition(c,Zo),s.getVertexPosition(l,jo);let h=mm(s,e,t,n,Yo,Zo,jo,Eu);if(h){let u=new ae;Oi.getBarycoord(Eu,Yo,Zo,jo,u),i&&(h.uv=Oi.getInterpolatedAttribute(i,a,c,l,u,new Ce)),r&&(h.uv1=Oi.getInterpolatedAttribute(r,a,c,l,u,new Ce)),o&&(h.normal=Oi.getInterpolatedAttribute(o,a,c,l,u,new ae),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new ae,materialIndex:0};Oi.getNormal(Yo,Zo,jo,f.normal),h.face=f,h.barycoord=u}return h}var tn=class s extends Ye{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(u,2));function m(v,g,p,b,S,T,D,k,F,O,A){let R=T/F,B=D/O,H=T/2,$=D/2,j=k/2,q=F+1,Z=O+1,E=0,x=0,w=new ae;for(let y=0;y<Z;y++){let _=y*B-$;for(let M=0;M<q;M++){let L=M*R-H;w[v]=L*b,w[g]=_*S,w[p]=j,l.push(w.x,w.y,w.z),w[v]=0,w[g]=0,w[p]=k>0?1:-1,h.push(w.x,w.y,w.z),u.push(M/F),u.push(1-y/O),E+=1}}for(let y=0;y<O;y++)for(let _=0;_<F;_++){let M=f+_+q*y,L=f+_+q*(y+1),P=f+(_+1)+q*(y+1),C=f+(_+1)+q*y;c.push(M,L,C),c.push(L,P,C),x+=6}a.addGroup(d,x,A),d+=x,f+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function jt(s){let e={};for(let t=0;t<s.length;t++){let n=xs(s[t]);for(let i in n)e[i]=n[i]}return e}function gm(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ql(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var Ac={clone:xs,merge:jt},xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xm,this.fragmentShader=vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=gm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Wr=class extends dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fi=new ae,Au=new Ce,Ru=new Ce,Ct=class extends Wr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ss*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,Au,Ru),t.subVectors(Ru,Au)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Os=-90,Bs=1,xa=class extends dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ct(Os,Bs,e,t);i.layers=this.layers,this.add(i);let r=new Ct(Os,Bs,e,t);r.layers=this.layers,this.add(r);let o=new Ct(Os,Bs,e,t);o.layers=this.layers,this.add(o);let a=new Ct(Os,Bs,e,t);a.layers=this.layers,this.add(a);let c=new Ct(Os,Bs,e,t);c.layers=this.layers,this.add(c);let l=new Ct(Os,Bs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Xr=class extends Dt{constructor(e=[],t=ps,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},va=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Xr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new tn(5,5,5),r=new xt({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ut,blending:Ti});r.uniforms.tEquirect.value=t;let o=new $e(i,r),a=t.minFilter;return t.minFilter===Vt&&(t.minFilter=ht),new xa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},yt=class extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},_m={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ae,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ae),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ae,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ae),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_m)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var rs=class extends dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ki=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=da,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Qt=new ae,vi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Vn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),i=mt(i,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Cu=new ae,Iu=new tt,Pu=new tt,ym=new ae,Lu=new Ve,Qo=new ae,cl=new hn,Du=new Ve,ll=new zi,qr=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vl,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new en),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qo),this.boundingBox.expandByPoint(Qo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qo),this.boundingSphere.expandByPoint(Qo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cl.copy(this.boundingSphere),cl.applyMatrix4(i),e.ray.intersectsSphere(cl)!==!1&&(Du.copy(i).invert(),ll.copy(e.ray).applyMatrix4(Du),!(this.boundingBox!==null&&ll.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ll)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Iu.fromBufferAttribute(i.attributes.skinIndex,e),Pu.fromBufferAttribute(i.attributes.skinWeight,e),Cu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Pu.getComponent(r);if(o!==0){let a=Iu.getComponent(r);Lu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(ym.copy(Cu).applyMatrix4(Lu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},js=class extends dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Yt=class extends Dt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Wt,h=Wt,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Uu=new Ve,Mm=new Ve,Yr=class s{constructor(e=[],t=[]){this.uuid=Fn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Mm;Uu.multiplyMatrices(a,t[r]),Uu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Yt(t,e,e,on,Zt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new js),this.bones.push(o),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Tn=class extends ut{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zs=new Ve,Nu=new Ve,ea=[],Fu=new en,bm=new Ve,Ir=new $e,Pr=new hn,kt=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,bm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new en),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zs),Fu.copy(e.boundingBox).applyMatrix4(zs),this.boundingBox.union(Fu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zs),Pr.copy(e.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(n),e.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,zs),Nu.multiplyMatrices(n,zs),Ir.matrixWorld=Nu,Ir.raycast(e,ea);for(let o=0,a=ea.length;o<a;o++){let c=ea[o];c.instanceId=r,c.object=this,t.push(c)}ea.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yt(new Float32Array(i*this.count),i,this.count,Wi,Zt));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hl=new ae,Sm=new ae,Tm=new je,Kn=class{constructor(e=new ae(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=hl.subVectors(n,t).cross(Sm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(hl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tm.getNormalMatrix(e),i=this.coplanarPoint(hl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new hn,wm=new Ce(.5,.5),ta=new ae,Ks=class{constructor(e=new Kn,t=new Kn,n=new Kn,i=new Kn,r=new Kn,o=new Kn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],v=r[9],g=r[10],p=r[11],b=r[12],S=r[13],T=r[14],D=r[15];if(i[0].setComponents(l-o,d-h,p-m,D-b).normalize(),i[1].setComponents(l+o,d+h,p+m,D+b).normalize(),i[2].setComponents(l+a,d+u,p+v,D+S).normalize(),i[3].setComponents(l-a,d-u,p-v,D-S).normalize(),n)i[4].setComponents(c,f,g,T).normalize(),i[5].setComponents(l-c,d-f,p-g,D-T).normalize();else if(i[4].setComponents(l-c,d-f,p-g,D-T).normalize(),t===Hn)i[5].setComponents(l+c,d+f,p+g,D+T).normalize();else if(t===kr)i[5].setComponents(c,f,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);let t=wm.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ta.x=i.normal.x>0?e.max.x:e.min.x,ta.y=i.normal.y>0?e.max.y:e.min.y,ta.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $s=class extends un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_a=new ae,ya=new ae,Ou=new Ve,Lr=new zi,na=new hn,ul=new ae,Bu=new ae,os=class extends dt{constructor(e=new Ye,t=new $s){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)_a.fromBufferAttribute(t,i-1),ya.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=_a.distanceTo(ya);e.setAttribute("lineDistance",new ze(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(i),na.radius+=r,e.ray.intersectsSphere(na)===!1)return;Ou.copy(i).invert(),Lr.copy(e.ray).applyMatrix4(Ou);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){let p=h.getX(v),b=h.getX(v+1),S=ia(this,e,Lr,c,p,b,v);S&&t.push(S)}if(this.isLineLoop){let v=h.getX(m-1),g=h.getX(d),p=ia(this,e,Lr,c,v,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){let p=ia(this,e,Lr,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=ia(this,e,Lr,c,m-1,d,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ia(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(_a.fromBufferAttribute(a,i),ya.fromBufferAttribute(a,r),t.distanceSqToSegment(_a,ya,ul,Bu)>n)return;ul.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(ul);if(!(l<e.near||l>e.far))return{distance:l,point:Bu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var zu=new ae,ku=new ae,Zr=class extends os{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)zu.fromBufferAttribute(t,i),ku.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+zu.distanceTo(ku);e.setAttribute("lineDistance",new ze(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},jr=class extends os{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Js=class extends un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vu=new Ve,Sl=new zi,sa=new hn,ra=new ae,as=class extends dt{constructor(e=new Ye,t=new Js){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(i),sa.radius+=r,e.ray.intersectsSphere(sa)===!1)return;Vu.copy(i).invert(),Sl.copy(e.ray).applyMatrix4(Vu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,v=d;m<v;m++){let g=l.getX(m);ra.fromBufferAttribute(u,g),Hu(ra,g,c,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,v=d;m<v;m++)ra.fromBufferAttribute(u,m),Hu(ra,m,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hu(s,e,t,n,i,r,o){let a=Sl.distanceSqToPoint(s);if(a<t){let c=new ae;Sl.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var nn=class extends Dt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},cs=class extends Dt{constructor(e,t,n=ni,i,r,o,a=Wt,c=Wt,l,h=Gs,u=1){if(h!==Gs&&h!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Kr=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var $r=class s extends Ye{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new ae,h=new Ce;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ze(o,3)),this.setAttribute("normal",new ze(a,3)),this.setAttribute("uv",new ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},fn=class s extends Ye{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,v=[],g=n/2,p=0;b(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ze(u,3)),this.setAttribute("normal",new ze(f,3)),this.setAttribute("uv",new ze(d,2));function b(){let T=new ae,D=new ae,k=0,F=(t-e)/n;for(let O=0;O<=r;O++){let A=[],R=O/r,B=R*(t-e)+e;for(let H=0;H<=i;H++){let $=H/i,j=$*c+a,q=Math.sin(j),Z=Math.cos(j);D.x=B*q,D.y=-R*n+g,D.z=B*Z,u.push(D.x,D.y,D.z),T.set(q,F,Z).normalize(),f.push(T.x,T.y,T.z),d.push($,1-R),A.push(m++)}v.push(A)}for(let O=0;O<i;O++)for(let A=0;A<r;A++){let R=v[A][O],B=v[A+1][O],H=v[A+1][O+1],$=v[A][O+1];(e>0||A!==0)&&(h.push(R,B,$),k+=3),(t>0||A!==r-1)&&(h.push(B,H,$),k+=3)}l.addGroup(p,k,0),p+=k}function S(T){let D=m,k=new Ce,F=new ae,O=0,A=T===!0?e:t,R=T===!0?1:-1;for(let H=1;H<=i;H++)u.push(0,g*R,0),f.push(0,R,0),d.push(.5,.5),m++;let B=m;for(let H=0;H<=i;H++){let j=H/i*c+a,q=Math.cos(j),Z=Math.sin(j);F.x=A*Z,F.y=g*R,F.z=A*q,u.push(F.x,F.y,F.z),f.push(0,R,0),k.x=q*.5+.5,k.y=Z*.5*R+.5,d.push(k.x,k.y),m++}for(let H=0;H<i;H++){let $=D+H,j=B+H;T===!0?h.push(j,j+1,$):h.push(j+1,j,$),O+=3}l.addGroup(p,O,T===!0?1:2),p+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jr=class s extends fn{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ma=class s extends Ye{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(r.slice(),3)),this.setAttribute("uv",new ze(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let S=new ae,T=new ae,D=new ae;for(let k=0;k<t.length;k+=3)d(t[k+0],S),d(t[k+1],T),d(t[k+2],D),c(S,T,D,b)}function c(b,S,T,D){let k=D+1,F=[];for(let O=0;O<=k;O++){F[O]=[];let A=b.clone().lerp(T,O/k),R=S.clone().lerp(T,O/k),B=k-O;for(let H=0;H<=B;H++)H===0&&O===k?F[O][H]=A:F[O][H]=A.clone().lerp(R,H/B)}for(let O=0;O<k;O++)for(let A=0;A<2*(k-O)-1;A++){let R=Math.floor(A/2);A%2===0?(f(F[O][R+1]),f(F[O+1][R]),f(F[O][R])):(f(F[O][R+1]),f(F[O+1][R+1]),f(F[O+1][R]))}}function l(b){let S=new ae;for(let T=0;T<r.length;T+=3)S.x=r[T+0],S.y=r[T+1],S.z=r[T+2],S.normalize().multiplyScalar(b),r[T+0]=S.x,r[T+1]=S.y,r[T+2]=S.z}function h(){let b=new ae;for(let S=0;S<r.length;S+=3){b.x=r[S+0],b.y=r[S+1],b.z=r[S+2];let T=g(b)/2/Math.PI+.5,D=p(b)/Math.PI+.5;o.push(T,1-D)}m(),u()}function u(){for(let b=0;b<o.length;b+=6){let S=o[b+0],T=o[b+2],D=o[b+4],k=Math.max(S,T,D),F=Math.min(S,T,D);k>.9&&F<.1&&(S<.2&&(o[b+0]+=1),T<.2&&(o[b+2]+=1),D<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,S){let T=b*3;S.x=e[T+0],S.y=e[T+1],S.z=e[T+2]}function m(){let b=new ae,S=new ae,T=new ae,D=new ae,k=new Ce,F=new Ce,O=new Ce;for(let A=0,R=0;A<r.length;A+=9,R+=6){b.set(r[A+0],r[A+1],r[A+2]),S.set(r[A+3],r[A+4],r[A+5]),T.set(r[A+6],r[A+7],r[A+8]),k.set(o[R+0],o[R+1]),F.set(o[R+2],o[R+3]),O.set(o[R+4],o[R+5]),D.copy(b).add(S).add(T).divideScalar(3);let B=g(D);v(k,R+0,b,B),v(F,R+2,S,B),v(O,R+4,T,B)}}function v(b,S,T,D){D<0&&b.x===1&&(o[S]=b.x-1),T.x===0&&T.z===0&&(o[S]=D/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Ce:new ae);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new ae,i=[],r=[],o=[],a=new ae,c=new Ve;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new ae)}r[0]=new ae,o[0]=new ae;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Je(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Je(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Qs=class extends wn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ce){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ba=class extends Qs{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function eh(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var oa=new ae,fl=new eh,dl=new eh,pl=new eh,Vi=class extends wn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new ae){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(oa.subVectors(i[0],i[1]).add(i[0]),l=oa);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(oa.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=oa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),fl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,v,g),dl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,v,g),pl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(fl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),dl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),pl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(fl.calc(c),dl.calc(c),pl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ae().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gu(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Em(s,e){let t=1-s;return t*t*e}function Am(s,e){return 2*(1-s)*s*e}function Rm(s,e){return s*s*e}function Or(s,e,t,n){return Em(s,e)+Am(s,t)+Rm(s,n)}function Cm(s,e){let t=1-s;return t*t*t*e}function Im(s,e){let t=1-s;return 3*t*t*s*e}function Pm(s,e){return 3*(1-s)*s*s*e}function Lm(s,e){return s*s*s*e}function Br(s,e,t,n,i){return Cm(s,e)+Im(s,t)+Pm(s,n)+Lm(s,i)}var Qr=class extends wn{constructor(e=new Ce,t=new Ce,n=new Ce,i=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ce){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(e,i.x,r.x,o.x,a.x),Br(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sa=class extends wn{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(e,i.x,r.x,o.x,a.x),Br(e,i.y,r.y,o.y,a.y),Br(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eo=class extends wn{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends wn{constructor(e=new ae,t=new ae){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends wn{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Or(e,i.x,r.x,o.x),Or(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends wn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Or(e,i.x,r.x,o.x),Or(e,i.y,r.y,o.y),Or(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Gu(a,c.x,l.x,h.x,u.x),Gu(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ce().fromArray(i))}return this}},Tl=Object.freeze({__proto__:null,ArcCurve:ba,CatmullRomCurve3:Vi,CubicBezierCurve:Qr,CubicBezierCurve3:Sa,EllipseCurve:Qs,LineCurve:eo,LineCurve3:Ta,QuadraticBezierCurve:to,QuadraticBezierCurve3:wa,SplineCurve:no}),Ea=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Tl[i.type]().fromJSON(i))}return this}},io=class extends Ea{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new eo(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new to(this.currentPoint.clone(),new Ce(e,t),new Ce(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Qr(this.currentPoint.clone(),new Ce(e,t),new Ce(n,i),new Ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new no(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){let l=new Qs(e,t,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},er=class extends io{constructor(e){super(e),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new io().fromJSON(i))}return this}};function Dm(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Gf(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Bm(s,e,r,t)),s.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<i;f+=t){let d=s[f],m=s[f+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return so(r,o,t,a,c,l,0),o}function Gf(s,e,t,n,i){let r;if(i===jm(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Wu(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Wu(o/n|0,s[o],s[o+1],r);return r&&tr(r,r.next)&&(oo(r),r=r.next),r}function ls(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(tr(t,t.next)||At(t.prev,t,t.next)===0)){if(oo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function so(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Gm(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?Nm(s,n,i,r):Um(s)){e.push(c.i,s.i,l.i),oo(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Fm(ls(s),e),so(s,e,t,n,i,r,2)):o===2&&Om(s,e,t,n,i,r):so(ls(s),e,t,n,i,r,1);break}}}function Um(s){let e=s.prev,t=s,n=s.next;if(At(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),f=Math.max(i,r,o),d=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Ur(i,a,r,c,o,l,m.x,m.y)&&At(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Nm(s,e,t,n){let i=s.prev,r=s,o=s.next;if(At(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(h,u,f),v=Math.max(a,c,l),g=Math.max(h,u,f),p=wl(d,m,e,t,n),b=wl(v,g,e,t,n),S=s.prevZ,T=s.nextZ;for(;S&&S.z>=p&&T&&T.z<=b;){if(S.x>=d&&S.x<=v&&S.y>=m&&S.y<=g&&S!==i&&S!==o&&Ur(a,h,c,u,l,f,S.x,S.y)&&At(S.prev,S,S.next)>=0||(S=S.prevZ,T.x>=d&&T.x<=v&&T.y>=m&&T.y<=g&&T!==i&&T!==o&&Ur(a,h,c,u,l,f,T.x,T.y)&&At(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=v&&S.y>=m&&S.y<=g&&S!==i&&S!==o&&Ur(a,h,c,u,l,f,S.x,S.y)&&At(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;T&&T.z<=b;){if(T.x>=d&&T.x<=v&&T.y>=m&&T.y<=g&&T!==i&&T!==o&&Ur(a,h,c,u,l,f,T.x,T.y)&&At(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Fm(s,e){let t=s;do{let n=t.prev,i=t.next.next;!tr(n,i)&&Xf(n,t,t.next,i)&&ro(n,i)&&ro(i,n)&&(e.push(n.i,t.i,i.i),oo(t),oo(t.next),t=s=i),t=t.next}while(t!==s);return ls(t)}function Om(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&qm(o,a)){let c=qf(o,a);o=ls(o,o.next),c=ls(c,c.next),so(o,e,t,n,i,r,0),so(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Bm(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Gf(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Xm(l))}i.sort(zm);for(let r=0;r<i.length;r++)t=km(i[r],t);return t}function zm(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function km(s,e){let t=Vm(s,e);if(!t)return e;let n=qf(t,s);return ls(n,n.next),ls(t,t.next)}function Vm(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(tr(s,t))return t;do{if(tr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Wf(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);ro(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Hm(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Hm(s,e){return At(s.prev,s,e.prev)<0&&At(e.next,s,s.next)<0}function Gm(s,e,t,n){let i=s;do i.z===0&&(i.z=wl(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Wm(i)}function Wm(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function wl(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Xm(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Wf(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Ur(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Wf(s,e,t,n,i,r,o,a)}function qm(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Ym(s,e)&&(ro(s,e)&&ro(e,s)&&Zm(s,e)&&(At(s.prev,s,e.prev)||At(s,e.prev,e))||tr(s,e)&&At(s.prev,s,s.next)>0&&At(e.prev,e,e.next)>0)}function At(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function tr(s,e){return s.x===e.x&&s.y===e.y}function Xf(s,e,t,n){let i=ca(At(s,e,t)),r=ca(At(s,e,n)),o=ca(At(t,n,s)),a=ca(At(t,n,e));return!!(i!==r&&o!==a||i===0&&aa(s,t,e)||r===0&&aa(s,n,e)||o===0&&aa(t,s,n)||a===0&&aa(t,e,n))}function aa(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ca(s){return s>0?1:s<0?-1:0}function Ym(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Xf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ro(s,e){return At(s.prev,s,s.next)<0?At(s,e,s.next)>=0&&At(s,s.prev,e)>=0:At(s,e,s.prev)<0||At(s,s.next,e)<0}function Zm(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function qf(s,e){let t=El(s.i,s.x,s.y),n=El(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Wu(s,e,t,n){let i=El(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function oo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function El(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jm(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Al=class{static triangulate(e,t,n=2){return Dm(e,t,n)}},Gn=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Xu(e),qu(n,e);let o=e.length;t.forEach(Xu);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,qu(n,t[c]);let a=Al.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Xu(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function qu(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var ao=class s extends Ye{constructor(e=new er([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new ze(i,3)),this.setAttribute("uv",new ze(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Km,S,T=!1,D,k,F,O;p&&(S=p.getSpacedPoints(h),T=!0,f=!1,D=p.computeFrenetFrames(h,!1),k=new ae,F=new ae,O=new ae),f||(g=0,d=0,m=0,v=0);let A=a.extractPoints(l),R=A.shape,B=A.holes;if(!Gn.isClockWise(R)){R=R.reverse();for(let K=0,oe=B.length;K<oe;K++){let le=B[K];Gn.isClockWise(le)&&(B[K]=le.reverse())}}function $(K){let le=10000000000000001e-36,fe=K[0];for(let J=1;J<=K.length;J++){let ie=J%K.length,Q=K[ie],se=Q.x-fe.x,pe=Q.y-fe.y,z=se*se+pe*pe,N=Math.max(Math.abs(Q.x),Math.abs(Q.y),Math.abs(fe.x),Math.abs(fe.y)),te=le*N*N;if(z<=te){K.splice(ie,1),J--;continue}fe=Q}}$(R),B.forEach($);let j=B.length,q=R;for(let K=0;K<j;K++){let oe=B[K];R=R.concat(oe)}function Z(K,oe,le){return oe||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(oe,le)}let E=R.length;function x(K,oe,le){let fe,J,ie,Q=K.x-oe.x,se=K.y-oe.y,pe=le.x-K.x,z=le.y-K.y,N=Q*Q+se*se,te=Q*z-se*pe;if(Math.abs(te)>Number.EPSILON){let re=Math.sqrt(N),de=Math.sqrt(pe*pe+z*z),ue=oe.x-se/re,ve=oe.y+Q/re,_e=le.x-z/de,Ee=le.y+pe/de,Le=((_e-ue)*z-(Ee-ve)*pe)/(Q*z-se*pe);fe=ue+Q*Le-K.x,J=ve+se*Le-K.y;let Re=fe*fe+J*J;if(Re<=2)return new Ce(fe,J);ie=Math.sqrt(Re/2)}else{let re=!1;Q>Number.EPSILON?pe>Number.EPSILON&&(re=!0):Q<-Number.EPSILON?pe<-Number.EPSILON&&(re=!0):Math.sign(se)===Math.sign(z)&&(re=!0),re?(fe=-se,J=Q,ie=Math.sqrt(N)):(fe=Q,J=se,ie=Math.sqrt(N/2))}return new Ce(fe/ie,J/ie)}let w=[];for(let K=0,oe=q.length,le=oe-1,fe=K+1;K<oe;K++,le++,fe++)le===oe&&(le=0),fe===oe&&(fe=0),w[K]=x(q[K],q[le],q[fe]);let y=[],_,M=w.concat();for(let K=0,oe=j;K<oe;K++){let le=B[K];_=[];for(let fe=0,J=le.length,ie=J-1,Q=fe+1;fe<J;fe++,ie++,Q++)ie===J&&(ie=0),Q===J&&(Q=0),_[fe]=x(le[fe],le[ie],le[Q]);y.push(_),M=M.concat(_)}let L;if(g===0)L=Gn.triangulateShape(q,B);else{let K=[],oe=[];for(let le=0;le<g;le++){let fe=le/g,J=d*Math.cos(fe*Math.PI/2),ie=m*Math.sin(fe*Math.PI/2)+v;for(let Q=0,se=q.length;Q<se;Q++){let pe=Z(q[Q],w[Q],ie);X(pe.x,pe.y,-J),fe===0&&K.push(pe)}for(let Q=0,se=j;Q<se;Q++){let pe=B[Q];_=y[Q];let z=[];for(let N=0,te=pe.length;N<te;N++){let re=Z(pe[N],_[N],ie);X(re.x,re.y,-J),fe===0&&z.push(re)}fe===0&&oe.push(z)}}L=Gn.triangulateShape(K,oe)}let P=L.length,C=m+v;for(let K=0;K<E;K++){let oe=f?Z(R[K],M[K],C):R[K];T?(F.copy(D.normals[0]).multiplyScalar(oe.x),k.copy(D.binormals[0]).multiplyScalar(oe.y),O.copy(S[0]).add(F).add(k),X(O.x,O.y,O.z)):X(oe.x,oe.y,0)}for(let K=1;K<=h;K++)for(let oe=0;oe<E;oe++){let le=f?Z(R[oe],M[oe],C):R[oe];T?(F.copy(D.normals[K]).multiplyScalar(le.x),k.copy(D.binormals[K]).multiplyScalar(le.y),O.copy(S[K]).add(F).add(k),X(O.x,O.y,O.z)):X(le.x,le.y,u/h*K)}for(let K=g-1;K>=0;K--){let oe=K/g,le=d*Math.cos(oe*Math.PI/2),fe=m*Math.sin(oe*Math.PI/2)+v;for(let J=0,ie=q.length;J<ie;J++){let Q=Z(q[J],w[J],fe);X(Q.x,Q.y,u+le)}for(let J=0,ie=B.length;J<ie;J++){let Q=B[J];_=y[J];for(let se=0,pe=Q.length;se<pe;se++){let z=Z(Q[se],_[se],fe);T?X(z.x,z.y+S[h-1].y,S[h-1].x+le):X(z.x,z.y,u+le)}}}U(),I();function U(){let K=i.length/3;if(f){let oe=0,le=E*oe;for(let fe=0;fe<P;fe++){let J=L[fe];G(J[2]+le,J[1]+le,J[0]+le)}oe=h+g*2,le=E*oe;for(let fe=0;fe<P;fe++){let J=L[fe];G(J[0]+le,J[1]+le,J[2]+le)}}else{for(let oe=0;oe<P;oe++){let le=L[oe];G(le[2],le[1],le[0])}for(let oe=0;oe<P;oe++){let le=L[oe];G(le[0]+E*h,le[1]+E*h,le[2]+E*h)}}n.addGroup(K,i.length/3-K,0)}function I(){let K=i.length/3,oe=0;V(q,oe),oe+=q.length;for(let le=0,fe=B.length;le<fe;le++){let J=B[le];V(J,oe),oe+=J.length}n.addGroup(K,i.length/3-K,1)}function V(K,oe){let le=K.length;for(;--le>=0;){let fe=le,J=le-1;J<0&&(J=K.length-1);for(let ie=0,Q=h+g*2;ie<Q;ie++){let se=E*ie,pe=E*(ie+1),z=oe+fe+se,N=oe+J+se,te=oe+J+pe,re=oe+fe+pe;Y(z,N,te,re)}}}function X(K,oe,le){c.push(K),c.push(oe),c.push(le)}function G(K,oe,le){ne(K),ne(oe),ne(le);let fe=i.length/3,J=b.generateTopUV(n,i,fe-3,fe-2,fe-1);W(J[0]),W(J[1]),W(J[2])}function Y(K,oe,le,fe){ne(K),ne(oe),ne(fe),ne(oe),ne(le),ne(fe);let J=i.length/3,ie=b.generateSideWallUV(n,i,J-6,J-3,J-2,J-1);W(ie[0]),W(ie[1]),W(ie[3]),W(ie[1]),W(ie[2]),W(ie[3])}function ne(K){i.push(c[K*3+0]),i.push(c[K*3+1]),i.push(c[K*3+2])}function W(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return $m(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Tl[i.type]().fromJSON(i)),new s(n,e.options)}},Km={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new Ce(r,o),new Ce(a,c),new Ce(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],v=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Ce(o,1-c),new Ce(l,1-u),new Ce(f,1-m),new Ce(v,1-p)]:[new Ce(a,1-c),new Ce(h,1-u),new Ce(d,1-m),new Ce(g,1-p)]}};function $m(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var nr=class s extends Ma{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},co=class s extends Ye{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Je(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new ae,f=new Ce,d=new ae,m=new ae,v=new ae,g=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(m)}for(let b=0;b<=t;b++){let S=n+b*h*i,T=Math.sin(S),D=Math.cos(S);for(let k=0;k<=e.length-1;k++){u.x=e[k].x*T,u.y=e[k].y,u.z=e[k].x*D,o.push(u.x,u.y,u.z),f.x=b/t,f.y=k/(e.length-1),a.push(f.x,f.y);let F=c[3*k+0]*T,O=c[3*k+1],A=c[3*k+0]*D;l.push(F,O,A)}}for(let b=0;b<t;b++)for(let S=0;S<e.length-1;S++){let T=S+b*e.length,D=T,k=T+e.length,F=T+e.length+1,O=T+1;r.push(D,k,O),r.push(F,O,k)}this.setIndex(r),this.setAttribute("position",new ze(o,3)),this.setAttribute("uv",new ze(a,2)),this.setAttribute("normal",new ze(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var sn=class s extends Ye{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let b=p*f-o;for(let S=0;S<l;S++){let T=S*u-r;m.push(T,-b,0),v.push(0,0,1),g.push(S/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let S=b+l*p,T=b+l*(p+1),D=b+1+l*(p+1),k=b+1+l*p;d.push(S,T,k),d.push(T,D,k)}this.setIndex(d),this.setAttribute("position",new ze(m,3)),this.setAttribute("normal",new ze(v,3)),this.setAttribute("uv",new ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},hs=class s extends Ye{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/i,d=new ae,m=new Ce;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){let p=r+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let v=0;v<i;v++){let g=v*(n+1);for(let p=0;p<n;p++){let b=p+g,S=b,T=b+n+1,D=b+n+2,k=b+1;a.push(S,T,k),a.push(T,D,k)}}this.setIndex(a),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(l,3)),this.setAttribute("uv",new ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var lo=class s extends Ye{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new ae,f=new ae,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let b=[],S=p/n,T=0;p===0&&o===0?T=.5/t:p===n&&c===Math.PI&&(T=-.5/t);for(let D=0;D<=t;D++){let k=D/t;u.x=-e*Math.cos(i+k*r)*Math.sin(o+S*a),u.y=e*Math.cos(o+S*a),u.z=e*Math.sin(i+k*r)*Math.sin(o+S*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(k+T,1-S),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let S=h[p][b+1],T=h[p][b],D=h[p+1][b],k=h[p+1][b+1];(p!==0||o>0)&&d.push(S,T,k),(p!==n-1||c<Math.PI)&&d.push(T,D,k)}this.setIndex(d),this.setAttribute("position",new ze(m,3)),this.setAttribute("normal",new ze(v,3)),this.setAttribute("uv",new ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var at=class extends un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dn=class extends at{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Aa=class extends un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=If,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ra=class extends un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function la(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Jm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Qm(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Yu(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Yf(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var _i=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ca=class extends _i{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_l,endingEnd:_l}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case yl:r=e,a=2*t-n;break;case Ml:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case yl:o=e,c=2*n-t;break;case Ml:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,b=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,S=(-1-d)*g+(1.5+d)*v+.5*m,T=d*g-d*v;for(let D=0;D!==a;++D)r[D]=p*o[h+D]+b*o[l+D]+S*o[c+D]+T*o[u+D];return r}},Ia=class extends _i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Pa=class extends _i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},pn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=la(t,this.TimeBufferType),this.values=la(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:la(e.times,Array),values:la(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ca(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ns:t=this.InterpolantFactoryMethodDiscrete;break;case is:t=this.InterpolantFactoryMethodLinear;break;case ha:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ns;case this.InterpolantFactoryMethodLinear:return is;case this.InterpolantFactoryMethodSmooth:return ha}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Jm(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ha,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let v=t[u+m];if(v!==t[f+m]||v!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=is;var yi=class extends pn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=ns;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends pn{constructor(e,t,n,i){super(e,t,n,i)}};ho.prototype.ValueTypeName="color";var Jn=class extends pn{constructor(e,t,n,i){super(e,t,n,i)}};Jn.prototype.ValueTypeName="number";var La=class extends _i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)cn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Qn=class extends pn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}};Qn.prototype.ValueTypeName="quaternion";Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends pn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=ns;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ei=class extends pn{constructor(e,t,n,i){super(e,t,n,i)}};ei.prototype.ValueTypeName="vector";var uo=class{constructor(e="",t=-1,n=[],i=Cf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Fn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(t0(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(pn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Qm(c);c=Yu(c,1,h),l=Yu(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Jn(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,v){if(d.length!==0){let g=[],p=[];Yf(d,g,p,m),g.length!==0&&v.push(new u(f,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let v=0;v<f[m].morphTargets.length;v++)d[f[m].morphTargets[v]]=-1;for(let v in d){let g=[],p=[];for(let b=0;b!==f[m].morphTargets.length;++b){let S=f[m];g.push(S.time),p.push(S.morphTarget===v?1:0)}i.push(new Jn(".morphTargetInfluence["+v+"]",g,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(ei,d+".position",f,"pos",i),n(Qn,d+".quaternion",f,"rot",i),n(ei,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function e0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Jn;case"vector":case"vector2":case"vector3":case"vector4":return ei;case"color":return ho;case"quaternion":return Qn;case"bool":case"boolean":return yi;case"string":return Mi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function t0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=e0(s.type);if(s.times===void 0){let t=[],n=[];Yf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var $n={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Da=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Zf=new Da,Xn=class{constructor(e){this.manager=e!==void 0?e:Zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Xn.DEFAULT_MATERIAL_NAME="__DEFAULT";var pi={},Rl=class extends Error{constructor(e,t){super(e),this.response=t}},us=class extends Xn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=$n.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(pi[e]!==void 0){pi[e].push({onLoad:t,onProgress:n,onError:i});return}pi[e]=[],pi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=pi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,v=0,g=new ReadableStream({start(p){b();function b(){u.read().then(({done:S,value:T})=>{if(S)p.close();else{v+=T.byteLength;let D=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let k=0,F=h.length;k<F;k++){let O=h[k];O.onProgress&&O.onProgress(D)}p.enqueue(T),b()}},S=>{p.error(S)})}}});return new Response(g)}else throw new Rl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{$n.add(`file:${e}`,l);let h=pi[e];delete pi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=pi[e];if(h===void 0)throw this.manager.itemError(e),l;delete pi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ks=new WeakMap,Ua=class extends Xn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=$n.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=ks.get(o);u===void 0&&(u=[],ks.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Ws("img");function c(){h(),t&&t(this);let u=ks.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}ks.delete(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),$n.remove(`image:${e}`);let f=ks.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}ks.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),$n.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var fo=class extends Xn{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new Yt,a=new us(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:Nn,o.wrapT=l.wrapT!==void 0?l.wrapT:Nn,o.magFilter=l.magFilter!==void 0?l.magFilter:ht,o.minFilter=l.minFilter!==void 0?l.minFilter:ht,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=Vt),l.mipmapCount===1&&(o.minFilter=ht),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,i),o}},fs=class extends Xn{constructor(e){super(e)}load(e,t,n,i){let r=new Dt,o=new Ua(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ds=class extends dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},po=class extends ds{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ml=new Ve,Zu=new ae,ju=new ae,mo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Zu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zu),ju.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ju),t.updateMatrixWorld(),ml.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ml,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cl=class extends mo{constructor(){super(new Ct(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ss*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},go=class extends ds{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Cl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ku=new Ve,Dr=new ae,gl=new ae,Il=class extends mo{constructor(){super(new Ct(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ce(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new ae(1,0,0),new ae(-1,0,0),new ae(0,0,1),new ae(0,0,-1),new ae(0,1,0),new ae(0,-1,0)],this._cubeUps=[new ae(0,1,0),new ae(0,1,0),new ae(0,1,0),new ae(0,1,0),new ae(0,0,1),new ae(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Dr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Dr),gl.copy(n.position),gl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(gl),n.updateMatrixWorld(),i.makeTranslation(-Dr.x,-Dr.y,-Dr.z),Ku.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ku,n.coordinateSystem,n.reversedDepth)}},Hi=class extends ds{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Il}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},bi=class extends Wr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pl=class extends mo{constructor(){super(new bi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gi=class extends ds{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new Pl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Si=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var xl=new WeakMap,xo=class extends Xn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=$n.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(xl.has(o)===!0)i&&i(xl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return $n.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),xl.set(c,l),$n.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});$n.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Na=class extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var th="\\[\\]\\.:\\/",n0=new RegExp("["+th+"]","g"),nh="[^"+th+"]",i0="[^"+th.replace("\\.","")+"]",s0=/((?:WC+[\/:])*)/.source.replace("WC",nh),r0=/(WCOD+)?/.source.replace("WCOD",i0),o0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),a0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),c0=new RegExp("^"+s0+r0+o0+a0+"$"),l0=["material","materials","bones","map"],Ll=class{constructor(e,t,n){let i=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(n0,"")}static parseTrackName(e){let t=c0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);l0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Ll;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kv=new Float32Array(1);var $u=new Ve,vo=class{constructor(e,t,n=0,i=1/0){this.ray=new zi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $u.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($u),this}intersectObject(e,t=!0,n=[]){return Dl(e,this,n,t),n.sort(Ju),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Dl(e[i],this,n,t);return n.sort(Ju),n}};function Ju(s,e){return s.distance-e.distance}function Dl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Dl(r[o],e,t,!0)}}function ih(s,e,t,n){let i=h0(n);switch(t){case Wl:return s*e;case Wi:return s*e/i.components*i.byteLength;case Ka:return s*e/i.components*i.byteLength;case ql:return s*e*2/i.components*i.byteLength;case $a:return s*e*2/i.components*i.byteLength;case Xl:return s*e*3/i.components*i.byteLength;case on:return s*e*4/i.components*i.byteLength;case Ja:return s*e*4/i.components*i.byteLength;case Mo:case bo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case So:case To:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ec:case nc:return Math.max(s,16)*Math.max(e,8)/4;case Qa:case tc:return Math.max(s,8)*Math.max(e,8)/2;case ic:case sc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case rc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case cc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case lc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case hc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case uc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case fc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case dc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case pc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case mc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case gc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case xc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case vc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case _c:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case yc:case Mc:case bc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Sc:case Tc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case wc:case Ec:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function h0(s){switch(s){case En:case kl:return{byteLength:1,components:1};case rr:case Vl:case rn:return{byteLength:2,components:1};case Za:case ja:return{byteLength:2,components:4};case ni:case Ya:case Zt:return{byteLength:4,components:1};case Hl:case Gl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function vd(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function f0(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],v=u[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let v=u[d];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var d0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,m0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,b0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,E0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,A0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,F0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,O0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,B0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Y0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,K0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,t1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,r1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,o1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,u1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,f1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,p1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,b1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,A1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,C1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,P1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,L1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,F1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,H1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,K1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,$1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,J1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,og=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ag=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,_g=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Mg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Eg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ag=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ig=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Pg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Dg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ug=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ng=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Og=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Vg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Wg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Xg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,et={alphahash_fragment:d0,alphahash_pars_fragment:p0,alphamap_fragment:m0,alphamap_pars_fragment:g0,alphatest_fragment:x0,alphatest_pars_fragment:v0,aomap_fragment:_0,aomap_pars_fragment:y0,batching_pars_vertex:M0,batching_vertex:b0,begin_vertex:S0,beginnormal_vertex:T0,bsdfs:w0,iridescence_fragment:E0,bumpmap_pars_fragment:A0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:C0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:P0,color_fragment:L0,color_pars_fragment:D0,color_pars_vertex:U0,color_vertex:N0,common:F0,cube_uv_reflection_fragment:O0,defaultnormal_vertex:B0,displacementmap_pars_vertex:z0,displacementmap_vertex:k0,emissivemap_fragment:V0,emissivemap_pars_fragment:H0,colorspace_fragment:G0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:q0,envmap_pars_fragment:Y0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:r1,envmap_vertex:j0,fog_vertex:K0,fog_pars_vertex:$0,fog_fragment:J0,fog_pars_fragment:Q0,gradientmap_pars_fragment:e1,lightmap_pars_fragment:t1,lights_lambert_fragment:n1,lights_lambert_pars_fragment:i1,lights_pars_begin:s1,lights_toon_fragment:o1,lights_toon_pars_fragment:a1,lights_phong_fragment:c1,lights_phong_pars_fragment:l1,lights_physical_fragment:h1,lights_physical_pars_fragment:u1,lights_fragment_begin:f1,lights_fragment_maps:d1,lights_fragment_end:p1,logdepthbuf_fragment:m1,logdepthbuf_pars_fragment:g1,logdepthbuf_pars_vertex:x1,logdepthbuf_vertex:v1,map_fragment:_1,map_pars_fragment:y1,map_particle_fragment:M1,map_particle_pars_fragment:b1,metalnessmap_fragment:S1,metalnessmap_pars_fragment:T1,morphinstance_vertex:w1,morphcolor_vertex:E1,morphnormal_vertex:A1,morphtarget_pars_vertex:R1,morphtarget_vertex:C1,normal_fragment_begin:I1,normal_fragment_maps:P1,normal_pars_fragment:L1,normal_pars_vertex:D1,normal_vertex:U1,normalmap_pars_fragment:N1,clearcoat_normal_fragment_begin:F1,clearcoat_normal_fragment_maps:O1,clearcoat_pars_fragment:B1,iridescence_pars_fragment:z1,opaque_fragment:k1,packing:V1,premultiplied_alpha_fragment:H1,project_vertex:G1,dithering_fragment:W1,dithering_pars_fragment:X1,roughnessmap_fragment:q1,roughnessmap_pars_fragment:Y1,shadowmap_pars_fragment:Z1,shadowmap_pars_vertex:j1,shadowmap_vertex:K1,shadowmask_pars_fragment:$1,skinbase_vertex:J1,skinning_pars_vertex:Q1,skinning_vertex:eg,skinnormal_vertex:tg,specularmap_fragment:ng,specularmap_pars_fragment:ig,tonemapping_fragment:sg,tonemapping_pars_fragment:rg,transmission_fragment:og,transmission_pars_fragment:ag,uv_pars_fragment:cg,uv_pars_vertex:lg,uv_vertex:hg,worldpos_vertex:ug,background_vert:fg,background_frag:dg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:xg,depth_vert:vg,depth_frag:_g,distanceRGBA_vert:yg,distanceRGBA_frag:Mg,equirect_vert:bg,equirect_frag:Sg,linedashed_vert:Tg,linedashed_frag:wg,meshbasic_vert:Eg,meshbasic_frag:Ag,meshlambert_vert:Rg,meshlambert_frag:Cg,meshmatcap_vert:Ig,meshmatcap_frag:Pg,meshnormal_vert:Lg,meshnormal_frag:Dg,meshphong_vert:Ug,meshphong_frag:Ng,meshphysical_vert:Fg,meshphysical_frag:Og,meshtoon_vert:Bg,meshtoon_frag:zg,points_vert:kg,points_frag:Vg,shadow_vert:Hg,shadow_frag:Gg,sprite_vert:Wg,sprite_frag:Xg},Ne={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},ii={basic:{uniforms:jt([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:jt([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ue(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:jt([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:jt([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:jt([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ue(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:jt([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:jt([Ne.points,Ne.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:jt([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:jt([Ne.common,Ne.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:jt([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:jt([Ne.sprite,Ne.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:jt([Ne.common,Ne.displacementmap,{referencePosition:{value:new ae},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:jt([Ne.lights,Ne.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};ii.physical={uniforms:jt([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Rc={r:0,b:0,g:0},vs=new bn,qg=new Ve;function Yg(s,e,t,n,i,r,o){let a=new Ue(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(S){let T=S.isScene===!0?S.background:null;return T&&T.isTexture&&(T=(S.backgroundBlurriness>0?t:e).get(T)),T}function v(S){let T=!1,D=m(S);D===null?p(a,c):D&&D.isColor&&(p(D,1),T=!0);let k=s.xr.getEnvironmentBlendMode();k==="additive"?n.buffers.color.setClear(0,0,0,1,o):k==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(S,T){let D=m(T);D&&(D.isCubeTexture||D.mapping===yo)?(h===void 0&&(h=new $e(new tn(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:xs(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(k,F,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),vs.copy(T.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),h.material.uniforms.envMap.value=D,h.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qg.makeRotationFromEuler(vs)),h.material.toneMapped=rt.getTransfer(D.colorSpace)!==gt,(u!==D||f!==D.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=D,f=D.version,d=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):D&&D.isTexture&&(l===void 0&&(l=new $e(new sn(2,2),new xt({name:"BackgroundMaterial",uniforms:xs(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=D,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=rt.getTransfer(D.colorSpace)!==gt,D.matrixAutoUpdate===!0&&D.updateMatrix(),l.material.uniforms.uvTransform.value.copy(D.matrix),(u!==D||f!==D.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=D,f=D.version,d=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,T){S.getRGB(Rc,Ql(s)),n.buffers.color.setClear(Rc.r,Rc.g,Rc.b,T,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,T=1){a.set(S),c=T,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:v,addToRenderList:g,dispose:b}}function Zg(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(R,B,H,$,j){let q=!1,Z=u($,H,B);r!==Z&&(r=Z,l(r.object)),q=d(R,$,H,j),q&&m(R,$,H,j),j!==null&&e.update(j,s.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,T(R,B,H,$),j!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function c(){return s.createVertexArray()}function l(R){return s.bindVertexArray(R)}function h(R){return s.deleteVertexArray(R)}function u(R,B,H){let $=H.wireframe===!0,j=n[R.id];j===void 0&&(j={},n[R.id]=j);let q=j[B.id];q===void 0&&(q={},j[B.id]=q);let Z=q[$];return Z===void 0&&(Z=f(c()),q[$]=Z),Z}function f(R){let B=[],H=[],$=[];for(let j=0;j<t;j++)B[j]=0,H[j]=0,$[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:H,attributeDivisors:$,object:R,attributes:{},index:null}}function d(R,B,H,$){let j=r.attributes,q=B.attributes,Z=0,E=H.getAttributes();for(let x in E)if(E[x].location>=0){let y=j[x],_=q[x];if(_===void 0&&(x==="instanceMatrix"&&R.instanceMatrix&&(_=R.instanceMatrix),x==="instanceColor"&&R.instanceColor&&(_=R.instanceColor)),y===void 0||y.attribute!==_||_&&y.data!==_.data)return!0;Z++}return r.attributesNum!==Z||r.index!==$}function m(R,B,H,$){let j={},q=B.attributes,Z=0,E=H.getAttributes();for(let x in E)if(E[x].location>=0){let y=q[x];y===void 0&&(x==="instanceMatrix"&&R.instanceMatrix&&(y=R.instanceMatrix),x==="instanceColor"&&R.instanceColor&&(y=R.instanceColor));let _={};_.attribute=y,y&&y.data&&(_.data=y.data),j[x]=_,Z++}r.attributes=j,r.attributesNum=Z,r.index=$}function v(){let R=r.newAttributes;for(let B=0,H=R.length;B<H;B++)R[B]=0}function g(R){p(R,0)}function p(R,B){let H=r.newAttributes,$=r.enabledAttributes,j=r.attributeDivisors;H[R]=1,$[R]===0&&(s.enableVertexAttribArray(R),$[R]=1),j[R]!==B&&(s.vertexAttribDivisor(R,B),j[R]=B)}function b(){let R=r.newAttributes,B=r.enabledAttributes;for(let H=0,$=B.length;H<$;H++)B[H]!==R[H]&&(s.disableVertexAttribArray(H),B[H]=0)}function S(R,B,H,$,j,q,Z){Z===!0?s.vertexAttribIPointer(R,B,H,j,q):s.vertexAttribPointer(R,B,H,$,j,q)}function T(R,B,H,$){v();let j=$.attributes,q=H.getAttributes(),Z=B.defaultAttributeValues;for(let E in q){let x=q[E];if(x.location>=0){let w=j[E];if(w===void 0&&(E==="instanceMatrix"&&R.instanceMatrix&&(w=R.instanceMatrix),E==="instanceColor"&&R.instanceColor&&(w=R.instanceColor)),w!==void 0){let y=w.normalized,_=w.itemSize,M=e.get(w);if(M===void 0)continue;let L=M.buffer,P=M.type,C=M.bytesPerElement,U=P===s.INT||P===s.UNSIGNED_INT||w.gpuType===Ya;if(w.isInterleavedBufferAttribute){let I=w.data,V=I.stride,X=w.offset;if(I.isInstancedInterleavedBuffer){for(let G=0;G<x.locationSize;G++)p(x.location+G,I.meshPerAttribute);R.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let G=0;G<x.locationSize;G++)g(x.location+G);s.bindBuffer(s.ARRAY_BUFFER,L);for(let G=0;G<x.locationSize;G++)S(x.location+G,_/x.locationSize,P,y,V*C,(X+_/x.locationSize*G)*C,U)}else{if(w.isInstancedBufferAttribute){for(let I=0;I<x.locationSize;I++)p(x.location+I,w.meshPerAttribute);R.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=w.meshPerAttribute*w.count)}else for(let I=0;I<x.locationSize;I++)g(x.location+I);s.bindBuffer(s.ARRAY_BUFFER,L);for(let I=0;I<x.locationSize;I++)S(x.location+I,_/x.locationSize,P,y,_*C,_/x.locationSize*I*C,U)}}else if(Z!==void 0){let y=Z[E];if(y!==void 0)switch(y.length){case 2:s.vertexAttrib2fv(x.location,y);break;case 3:s.vertexAttrib3fv(x.location,y);break;case 4:s.vertexAttrib4fv(x.location,y);break;default:s.vertexAttrib1fv(x.location,y)}}}}b()}function D(){O();for(let R in n){let B=n[R];for(let H in B){let $=B[H];for(let j in $)h($[j].object),delete $[j];delete B[H]}delete n[R]}}function k(R){if(n[R.id]===void 0)return;let B=n[R.id];for(let H in B){let $=B[H];for(let j in $)h($[j].object),delete $[j];delete B[H]}delete n[R.id]}function F(R){for(let B in n){let H=n[B];if(H[R.id]===void 0)continue;let $=H[R.id];for(let j in $)h($[j].object),delete $[j];delete H[R.id]}}function O(){A(),o=!0,r!==i&&(r=i,l(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:O,resetDefaultState:A,dispose:D,releaseStatesOfGeometry:k,releaseStatesOfProgram:F,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function jg(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*f[v];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Kg(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let F=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(F){return!(F!==on&&n.convert(F)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(F){let O=F===rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==En&&n.convert(F)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Zt&&!O)}function c(F){if(F==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),T=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),D=m>0,k=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:T,vertexTextures:D,maxSamples:k}}function $g(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Kn,a=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let b=r?0:n,S=b*4,T=p.clippingState||null;c.value=T,T=h(m,f,S,d);for(let D=0;D!==S;++D)T[D]=t[D];p.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=d+v*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,T=d;S!==v;++S,T+=4)o.copy(u[S]).applyMatrix4(b,a),o.normal.toArray(g,T),g[T+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Jg(s){let e=new WeakMap;function t(o,a){return a===ir?o.mapping=ps:a===Xa&&(o.mapping=ms),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ir||a===Xa)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new va(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var hr=4,jf=[.125,.215,.35,.446,.526,.582],Ms=20,sh=new bi,Kf=new Ue,rh=null,oh=0,ah=0,ch=!1,ys=(1+Math.sqrt(5))/2,lr=1/ys,$f=[new ae(-ys,lr,0),new ae(ys,lr,0),new ae(-lr,0,ys),new ae(lr,0,ys),new ae(0,ys,-lr),new ae(0,ys,lr),new ae(-1,1,-1),new ae(1,1,-1),new ae(-1,1,1),new ae(1,1,1)],Qg=new ae,Xi=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Qg}=r;rh=this._renderer.getRenderTarget(),oh=this._renderer.getActiveCubeFace(),ah=this._renderer.getActiveMipmapLevel(),ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(rh,oh,ah),this._renderer.xr.enabled=ch,e.scissorTest=!1,Cc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ps||e.mapping===ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rh=this._renderer.getRenderTarget(),oh=this._renderer.getActiveCubeFace(),ah=this._renderer.getActiveMipmapLevel(),ch=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ht,minFilter:ht,generateMipmaps:!1,type:rn,format:on,colorSpace:Pt,depthBuffer:!1},i=Jf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=e2(r)),this._blurMaterial=t2(r,e,t)}return i}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,sh)}_sceneToCubeUV(e,t,n,i,r){let c=new Ct(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Kf),u.toneMapping=wi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let v=new Sn({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1}),g=new $e(new tn,v),p=!1,b=e.background;b?b.isColor&&(v.color.copy(b),e.background=null,p=!0):(v.color.copy(Kf),p=!0);for(let S=0;S<6;S++){let T=S%3;T===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):T===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));let D=this._cubeSize;Cc(i,T*D,S>2?D:0,D,D),u.setRenderTarget(i),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ps||e.mapping===ms;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ed()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Cc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,sh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=$f[(i-r-1)%$f.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $e(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ms-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):Ms;g>Ms&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ms}`);let p=[],b=0;for(let F=0;F<Ms;++F){let O=F/v,A=Math.exp(-O*O/2);p.push(A),F===0?b+=A:F<g&&(b+=2*A)}for(let F=0;F<p.length;F++)p[F]=p[F]/b;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=m,f.mipInt.value=S-n;let T=this._sizeLods[i],D=3*T*(i>S-hr?i-S+hr:0),k=4*(this._cubeSize-T);Cc(t,D,k,3*T,2*T),c.setRenderTarget(t),c.render(u,sh)}};function e2(s){let e=[],t=[],n=[],i=s,r=s-hr+1+jf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-hr?c=jf[o-s+hr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,v=3,g=2,p=1,b=new Float32Array(v*m*d),S=new Float32Array(g*m*d),T=new Float32Array(p*m*d);for(let k=0;k<d;k++){let F=k%3*2/3-1,O=k>2?0:-1,A=[F,O,0,F+2/3,O,0,F+2/3,O+1,0,F,O,0,F+2/3,O+1,0,F,O+1,0];b.set(A,v*m*k),S.set(f,g*m*k);let R=[k,k,k,k,k,k];T.set(R,p*m*k)}let D=new Ye;D.setAttribute("position",new ut(b,v)),D.setAttribute("uv",new ut(S,g)),D.setAttribute("faceIndex",new ut(T,p)),e.push(D),i>hr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Jf(s,e,t){let n=new ln(s,e,t);return n.texture.mapping=yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function t2(s,e,t){let n=new Float32Array(Ms),i=new ae(0,1,0);return new xt({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Qf(){return new xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function ed(){return new xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function vh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function n2(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ir||c===Xa,h=c===ps||c===ms;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Xi(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new Xi(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function i2(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Xs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function s2(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,v=0;if(d!==null){let b=d.array;v=d.version;for(let S=0,T=b.length;S<T;S+=3){let D=b[S+0],k=b[S+1],F=b[S+2];f.push(D,k,k,F,F,D)}}else if(m!==void 0){let b=m.array;v=m.version;for(let S=0,T=b.length/3-1;S<T;S+=3){let D=S+0,k=S+1,F=S+2;f.push(D,k,k,F,F,D)}}else return;let g=new(Jl(f)?Gr:Hr)(f,1);g.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function r2(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*v[b];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function o2(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function a2(s,e,t){let n=new WeakMap,i=new tt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let A=function(){F.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),v===!0&&(S=3);let T=a.attributes.position.count*S,D=1;T>e.maxTextureSize&&(D=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let k=new Float32Array(T*D*4*u),F=new Vr(k,T,D,u);F.type=Zt,F.needsUpdate=!0;let O=S*4;for(let R=0;R<u;R++){let B=g[R],H=p[R],$=b[R],j=T*D*4*R;for(let q=0;q<B.count;q++){let Z=q*O;d===!0&&(i.fromBufferAttribute(B,q),k[j+Z+0]=i.x,k[j+Z+1]=i.y,k[j+Z+2]=i.z,k[j+Z+3]=0),m===!0&&(i.fromBufferAttribute(H,q),k[j+Z+4]=i.x,k[j+Z+5]=i.y,k[j+Z+6]=i.z,k[j+Z+7]=0),v===!0&&(i.fromBufferAttribute($,q),k[j+Z+8]=i.x,k[j+Z+9]=i.y,k[j+Z+10]=i.z,k[j+Z+11]=$.itemSize===4?i.w:1)}}f={count:u,texture:F,size:new Ce(T,D)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function c2(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var _d=new Dt,td=new cs(1,1),yd=new Vr,Md=new ga,bd=new Xr,nd=[],id=[],sd=new Float32Array(16),rd=new Float32Array(9),od=new Float32Array(4);function fr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=nd[i];if(r===void 0&&(r=new Float32Array(i),nd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Nt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ft(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Lc(s,e){let t=id[e];t===void 0&&(t=new Int32Array(e),id[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function l2(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function h2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2fv(this.addr,e),Ft(t,e)}}function u2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;s.uniform3fv(this.addr,e),Ft(t,e)}}function f2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4fv(this.addr,e),Ft(t,e)}}function d2(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;od.set(n),s.uniformMatrix2fv(this.addr,!1,od),Ft(t,n)}}function p2(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;rd.set(n),s.uniformMatrix3fv(this.addr,!1,rd),Ft(t,n)}}function m2(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;sd.set(n),s.uniformMatrix4fv(this.addr,!1,sd),Ft(t,n)}}function g2(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function x2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2iv(this.addr,e),Ft(t,e)}}function v2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;s.uniform3iv(this.addr,e),Ft(t,e)}}function _2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4iv(this.addr,e),Ft(t,e)}}function y2(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function M2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;s.uniform2uiv(this.addr,e),Ft(t,e)}}function b2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;s.uniform3uiv(this.addr,e),Ft(t,e)}}function S2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;s.uniform4uiv(this.addr,e),Ft(t,e)}}function T2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(td.compareFunction=jl,r=td):r=_d,t.setTexture2D(e||r,i)}function w2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Md,i)}function E2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||bd,i)}function A2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||yd,i)}function R2(s){switch(s){case 5126:return l2;case 35664:return h2;case 35665:return u2;case 35666:return f2;case 35674:return d2;case 35675:return p2;case 35676:return m2;case 5124:case 35670:return g2;case 35667:case 35671:return x2;case 35668:case 35672:return v2;case 35669:case 35673:return _2;case 5125:return y2;case 36294:return M2;case 36295:return b2;case 36296:return S2;case 35678:case 36198:case 36298:case 36306:case 35682:return T2;case 35679:case 36299:case 36307:return w2;case 35680:case 36300:case 36308:case 36293:return E2;case 36289:case 36303:case 36311:case 36292:return A2}}function C2(s,e){s.uniform1fv(this.addr,e)}function I2(s,e){let t=fr(e,this.size,2);s.uniform2fv(this.addr,t)}function P2(s,e){let t=fr(e,this.size,3);s.uniform3fv(this.addr,t)}function L2(s,e){let t=fr(e,this.size,4);s.uniform4fv(this.addr,t)}function D2(s,e){let t=fr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function U2(s,e){let t=fr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function N2(s,e){let t=fr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function F2(s,e){s.uniform1iv(this.addr,e)}function O2(s,e){s.uniform2iv(this.addr,e)}function B2(s,e){s.uniform3iv(this.addr,e)}function z2(s,e){s.uniform4iv(this.addr,e)}function k2(s,e){s.uniform1uiv(this.addr,e)}function V2(s,e){s.uniform2uiv(this.addr,e)}function H2(s,e){s.uniform3uiv(this.addr,e)}function G2(s,e){s.uniform4uiv(this.addr,e)}function W2(s,e,t){let n=this.cache,i=e.length,r=Lc(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||_d,r[o])}function X2(s,e,t){let n=this.cache,i=e.length,r=Lc(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Md,r[o])}function q2(s,e,t){let n=this.cache,i=e.length,r=Lc(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||bd,r[o])}function Y2(s,e,t){let n=this.cache,i=e.length,r=Lc(t,i);Nt(n,r)||(s.uniform1iv(this.addr,r),Ft(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||yd,r[o])}function Z2(s){switch(s){case 5126:return C2;case 35664:return I2;case 35665:return P2;case 35666:return L2;case 35674:return D2;case 35675:return U2;case 35676:return N2;case 5124:case 35670:return F2;case 35667:case 35671:return O2;case 35668:case 35672:return B2;case 35669:case 35673:return z2;case 5125:return k2;case 36294:return V2;case 36295:return H2;case 36296:return G2;case 35678:case 36198:case 36298:case 36306:case 35682:return W2;case 35679:case 36299:case 36307:return X2;case 35680:case 36300:case 36308:case 36293:return q2;case 36289:case 36303:case 36311:case 36292:return Y2}}var hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=R2(t.type)}},uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Z2(t.type)}},fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},lh=/(\w+)(\])?(\[|\.)?/g;function ad(s,e){s.seq.push(e),s.map[e.id]=e}function j2(s,e,t){let n=s.name,i=n.length;for(lh.lastIndex=0;;){let r=lh.exec(n),o=lh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){ad(t,l===void 0?new hh(a,s,e):new uh(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new fh(a),ad(t,u)),t=u}}}var ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);j2(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function cd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var K2=37297,$2=0;function J2(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ld=new je;function Q2(s){rt._getMatrix(ld,rt.workingColorSpace,s);let e=`mat3( ${ld.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(s)){case zr:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function hd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+J2(s.getShaderSource(e),a)}else return r}function ex(s,e){let t=Q2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tx(s,e){let t;switch(e){case bf:t="Linear";break;case Sf:t="Reinhard";break;case Tf:t="Cineon";break;case Wa:t="ACESFilmic";break;case Ef:t="AgX";break;case Af:t="Neutral";break;case wf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ic=new ae;function nx(){rt.getLuminanceCoefficients(Ic);let s=Ic.x.toFixed(4),e=Ic.y.toFixed(4),t=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ix(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function sx(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Eo(s){return s!==""}function ud(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(s){return s.replace(ox,cx)}var ax=new Map;function cx(s,e){let t=et[e];if(t===void 0){let n=ax.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return dh(t)}var lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dd(s){return s.replace(lx,hx)}function hx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function pd(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ux(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Nl?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Fa?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ti&&(e="SHADOWMAP_TYPE_VSM"),e}function fx(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ps:case ms:e="ENVMAP_TYPE_CUBE";break;case yo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dx(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ms&&(e="ENVMAP_MODE_REFRACTION"),e}function px(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Bl:e="ENVMAP_BLENDING_MULTIPLY";break;case yf:e="ENVMAP_BLENDING_MIX";break;case Mf:e="ENVMAP_BLENDING_ADD";break}return e}function mx(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function gx(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=ux(t),l=fx(t),h=dx(t),u=px(t),f=mx(t),d=ix(t),m=sx(r),v=i.createProgram(),g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Eo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Eo).join(`
`),p.length>0&&(p+=`
`)):(g=[pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),p=[pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wi?"#define TONE_MAPPING":"",t.toneMapping!==wi?et.tonemapping_pars_fragment:"",t.toneMapping!==wi?tx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,ex("linearToOutputTexel",t.outputColorSpace),nx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Eo).join(`
`)),o=dh(o),o=ud(o,t),o=fd(o,t),a=dh(a),a=ud(a,t),a=fd(a,t),o=dd(o),a=dd(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=b+g+o,T=b+p+a,D=cd(i,i.VERTEX_SHADER,S),k=cd(i,i.FRAGMENT_SHADER,T);i.attachShader(v,D),i.attachShader(v,k),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function F(B){if(s.debug.checkShaderErrors){let H=i.getProgramInfoLog(v)||"",$=i.getShaderInfoLog(D)||"",j=i.getShaderInfoLog(k)||"",q=H.trim(),Z=$.trim(),E=j.trim(),x=!0,w=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(x=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,D,k);else{let y=hd(i,D,"vertex"),_=hd(i,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+q+`
`+y+`
`+_)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(Z===""||E==="")&&(w=!1);w&&(B.diagnostics={runnable:x,programLog:q,vertexShader:{log:Z,prefix:g},fragmentShader:{log:E,prefix:p}})}i.deleteShader(D),i.deleteShader(k),O=new ur(i,v),A=rx(i,v)}let O;this.getUniforms=function(){return O===void 0&&F(this),O};let A;this.getAttributes=function(){return A===void 0&&F(this),A};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(v,K2)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$2++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=k,this}var xx=0,ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mh(e),t.set(e,n)),n}},mh=class{constructor(e){this.id=xx++,this.code=e,this.usedTimes=0}};function vx(s,e,t,n,i,r,o){let a=new Ys,c=new ph,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(A){return l.add(A),A===0?"uv":`uv${A}`}function g(A,R,B,H,$){let j=H.fog,q=$.geometry,Z=A.isMeshStandardMaterial?H.environment:null,E=(A.isMeshStandardMaterial?t:e).get(A.envMap||Z),x=E&&E.mapping===yo?E.image.height:null,w=m[A.type];A.precision!==null&&(d=i.getMaxPrecision(A.precision),d!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",d,"instead."));let y=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_=y!==void 0?y.length:0,M=0;q.morphAttributes.position!==void 0&&(M=1),q.morphAttributes.normal!==void 0&&(M=2),q.morphAttributes.color!==void 0&&(M=3);let L,P,C,U;if(w){let ot=ii[w];L=ot.vertexShader,P=ot.fragmentShader}else L=A.vertexShader,P=A.fragmentShader,c.update(A),C=c.getVertexShaderID(A),U=c.getFragmentShaderID(A);let I=s.getRenderTarget(),V=s.state.buffers.depth.getReversed(),X=$.isInstancedMesh===!0,G=$.isBatchedMesh===!0,Y=!!A.map,ne=!!A.matcap,W=!!E,K=!!A.aoMap,oe=!!A.lightMap,le=!!A.bumpMap,fe=!!A.normalMap,J=!!A.displacementMap,ie=!!A.emissiveMap,Q=!!A.metalnessMap,se=!!A.roughnessMap,pe=A.anisotropy>0,z=A.clearcoat>0,N=A.dispersion>0,te=A.iridescence>0,re=A.sheen>0,de=A.transmission>0,ue=pe&&!!A.anisotropyMap,ve=z&&!!A.clearcoatMap,_e=z&&!!A.clearcoatNormalMap,Ee=z&&!!A.clearcoatRoughnessMap,Le=te&&!!A.iridescenceMap,Re=te&&!!A.iridescenceThicknessMap,De=re&&!!A.sheenColorMap,He=re&&!!A.sheenRoughnessMap,he=!!A.specularMap,me=!!A.specularColorMap,we=!!A.specularIntensityMap,ce=de&&!!A.transmissionMap,ye=de&&!!A.thicknessMap,Se=!!A.gradientMap,Pe=!!A.alphaMap,Ae=A.alphaTest>0,Te=!!A.alphaHash,Fe=!!A.extensions,Ge=wi;A.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ge=s.toneMapping);let nt={shaderID:w,shaderType:A.type,shaderName:A.name,vertexShader:L,fragmentShader:P,defines:A.defines,customVertexShaderID:C,customFragmentShaderID:U,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:d,batching:G,batchingColor:G&&$._colorsTexture!==null,instancing:X,instancingColor:X&&$.instanceColor!==null,instancingMorph:X&&$.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:I===null?s.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Pt,alphaToCoverage:!!A.alphaToCoverage,map:Y,matcap:ne,envMap:W,envMapMode:W&&E.mapping,envMapCubeUVHeight:x,aoMap:K,lightMap:oe,bumpMap:le,normalMap:fe,displacementMap:f&&J,emissiveMap:ie,normalMapObjectSpace:fe&&A.normalMapType===Lf,normalMapTangentSpace:fe&&A.normalMapType===Zl,metalnessMap:Q,roughnessMap:se,anisotropy:pe,anisotropyMap:ue,clearcoat:z,clearcoatMap:ve,clearcoatNormalMap:_e,clearcoatRoughnessMap:Ee,dispersion:N,iridescence:te,iridescenceMap:Le,iridescenceThicknessMap:Re,sheen:re,sheenColorMap:De,sheenRoughnessMap:He,specularMap:he,specularColorMap:me,specularIntensityMap:we,transmission:de,transmissionMap:ce,thicknessMap:ye,gradientMap:Se,opaque:A.transparent===!1&&A.blending===es&&A.alphaToCoverage===!1,alphaMap:Pe,alphaTest:Ae,alphaHash:Te,combine:A.combine,mapUv:Y&&v(A.map.channel),aoMapUv:K&&v(A.aoMap.channel),lightMapUv:oe&&v(A.lightMap.channel),bumpMapUv:le&&v(A.bumpMap.channel),normalMapUv:fe&&v(A.normalMap.channel),displacementMapUv:J&&v(A.displacementMap.channel),emissiveMapUv:ie&&v(A.emissiveMap.channel),metalnessMapUv:Q&&v(A.metalnessMap.channel),roughnessMapUv:se&&v(A.roughnessMap.channel),anisotropyMapUv:ue&&v(A.anisotropyMap.channel),clearcoatMapUv:ve&&v(A.clearcoatMap.channel),clearcoatNormalMapUv:_e&&v(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&v(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&v(A.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&v(A.iridescenceThicknessMap.channel),sheenColorMapUv:De&&v(A.sheenColorMap.channel),sheenRoughnessMapUv:He&&v(A.sheenRoughnessMap.channel),specularMapUv:he&&v(A.specularMap.channel),specularColorMapUv:me&&v(A.specularColorMap.channel),specularIntensityMapUv:we&&v(A.specularIntensityMap.channel),transmissionMapUv:ce&&v(A.transmissionMap.channel),thicknessMapUv:ye&&v(A.thicknessMap.channel),alphaMapUv:Pe&&v(A.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(fe||pe),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!q.attributes.uv&&(Y||Pe),fog:!!j,useFog:A.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:V,skinning:$.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:_,morphTextureStride:M,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Y&&A.map.isVideoTexture===!0&&rt.getTransfer(A.map.colorSpace)===gt,decodeVideoTextureEmissive:ie&&A.emissiveMap.isVideoTexture===!0&&rt.getTransfer(A.emissiveMap.colorSpace)===gt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===pt,flipSided:A.side===Ut,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Fe&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&A.extensions.multiDraw===!0||G)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function p(A){let R=[];if(A.shaderID?R.push(A.shaderID):(R.push(A.customVertexShaderID),R.push(A.customFragmentShaderID)),A.defines!==void 0)for(let B in A.defines)R.push(B),R.push(A.defines[B]);return A.isRawShaderMaterial===!1&&(b(R,A),S(R,A),R.push(s.outputColorSpace)),R.push(A.customProgramCacheKey),R.join()}function b(A,R){A.push(R.precision),A.push(R.outputColorSpace),A.push(R.envMapMode),A.push(R.envMapCubeUVHeight),A.push(R.mapUv),A.push(R.alphaMapUv),A.push(R.lightMapUv),A.push(R.aoMapUv),A.push(R.bumpMapUv),A.push(R.normalMapUv),A.push(R.displacementMapUv),A.push(R.emissiveMapUv),A.push(R.metalnessMapUv),A.push(R.roughnessMapUv),A.push(R.anisotropyMapUv),A.push(R.clearcoatMapUv),A.push(R.clearcoatNormalMapUv),A.push(R.clearcoatRoughnessMapUv),A.push(R.iridescenceMapUv),A.push(R.iridescenceThicknessMapUv),A.push(R.sheenColorMapUv),A.push(R.sheenRoughnessMapUv),A.push(R.specularMapUv),A.push(R.specularColorMapUv),A.push(R.specularIntensityMapUv),A.push(R.transmissionMapUv),A.push(R.thicknessMapUv),A.push(R.combine),A.push(R.fogExp2),A.push(R.sizeAttenuation),A.push(R.morphTargetsCount),A.push(R.morphAttributeCount),A.push(R.numDirLights),A.push(R.numPointLights),A.push(R.numSpotLights),A.push(R.numSpotLightMaps),A.push(R.numHemiLights),A.push(R.numRectAreaLights),A.push(R.numDirLightShadows),A.push(R.numPointLightShadows),A.push(R.numSpotLightShadows),A.push(R.numSpotLightShadowsWithMaps),A.push(R.numLightProbes),A.push(R.shadowMapType),A.push(R.toneMapping),A.push(R.numClippingPlanes),A.push(R.numClipIntersection),A.push(R.depthPacking)}function S(A,R){a.disableAll(),R.supportsVertexTextures&&a.enable(0),R.instancing&&a.enable(1),R.instancingColor&&a.enable(2),R.instancingMorph&&a.enable(3),R.matcap&&a.enable(4),R.envMap&&a.enable(5),R.normalMapObjectSpace&&a.enable(6),R.normalMapTangentSpace&&a.enable(7),R.clearcoat&&a.enable(8),R.iridescence&&a.enable(9),R.alphaTest&&a.enable(10),R.vertexColors&&a.enable(11),R.vertexAlphas&&a.enable(12),R.vertexUv1s&&a.enable(13),R.vertexUv2s&&a.enable(14),R.vertexUv3s&&a.enable(15),R.vertexTangents&&a.enable(16),R.anisotropy&&a.enable(17),R.alphaHash&&a.enable(18),R.batching&&a.enable(19),R.dispersion&&a.enable(20),R.batchingColor&&a.enable(21),R.gradientMap&&a.enable(22),A.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),A.push(a.mask)}function T(A){let R=m[A.type],B;if(R){let H=ii[R];B=Ac.clone(H.uniforms)}else B=A.uniforms;return B}function D(A,R){let B;for(let H=0,$=h.length;H<$;H++){let j=h[H];if(j.cacheKey===R){B=j,++B.usedTimes;break}}return B===void 0&&(B=new gx(s,R,A,r),h.push(B)),B}function k(A){if(--A.usedTimes===0){let R=h.indexOf(A);h[R]=h[h.length-1],h.pop(),A.destroy()}}function F(A){c.remove(A)}function O(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:T,acquireProgram:D,releaseProgram:k,releaseShaderCache:F,programs:h,dispose:O}}function _x(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function yx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function md(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function gd(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,m,v,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),e++,p}function a(u,f,d,m,v,g){let p=o(u,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(u,f,d,m,v,g){let p=o(u,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||yx),n.length>1&&n.sort(f||md),i.length>1&&i.sort(f||md)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function Mx(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new gd,s.set(n,[o])):i>=r.length?(o=new gd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function bx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ae,color:new Ue};break;case"SpotLight":t={position:new ae,direction:new ae,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ae,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ae,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new ae,halfWidth:new ae,halfHeight:new ae};break}return s[e.id]=t,t}}}function Sx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Tx=0;function wx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Ex(s){let e=new bx,t=Sx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new ae);let i=new ae,r=new Ve,o=new Ve;function a(l){let h=0,u=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,b=0,S=0,T=0,D=0,k=0,F=0;l.sort(wx);for(let A=0,R=l.length;A<R;A++){let B=l[A],H=B.color,$=B.intensity,j=B.distance,q=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)h+=H.r*$,u+=H.g*$,f+=H.b*$;else if(B.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(B.sh.coefficients[Z],$);F++}else if(B.isDirectionalLight){let Z=e.get(B);if(Z.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let E=B.shadow,x=t.get(B);x.shadowIntensity=E.intensity,x.shadowBias=E.bias,x.shadowNormalBias=E.normalBias,x.shadowRadius=E.radius,x.shadowMapSize=E.mapSize,n.directionalShadow[d]=x,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=B.shadow.matrix,b++}n.directional[d]=Z,d++}else if(B.isSpotLight){let Z=e.get(B);Z.position.setFromMatrixPosition(B.matrixWorld),Z.color.copy(H).multiplyScalar($),Z.distance=j,Z.coneCos=Math.cos(B.angle),Z.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),Z.decay=B.decay,n.spot[v]=Z;let E=B.shadow;if(B.map&&(n.spotLightMap[D]=B.map,D++,E.updateMatrices(B),B.castShadow&&k++),n.spotLightMatrix[v]=E.matrix,B.castShadow){let x=t.get(B);x.shadowIntensity=E.intensity,x.shadowBias=E.bias,x.shadowNormalBias=E.normalBias,x.shadowRadius=E.radius,x.shadowMapSize=E.mapSize,n.spotShadow[v]=x,n.spotShadowMap[v]=q,T++}v++}else if(B.isRectAreaLight){let Z=e.get(B);Z.color.copy(H).multiplyScalar($),Z.halfWidth.set(B.width*.5,0,0),Z.halfHeight.set(0,B.height*.5,0),n.rectArea[g]=Z,g++}else if(B.isPointLight){let Z=e.get(B);if(Z.color.copy(B.color).multiplyScalar(B.intensity),Z.distance=B.distance,Z.decay=B.decay,B.castShadow){let E=B.shadow,x=t.get(B);x.shadowIntensity=E.intensity,x.shadowBias=E.bias,x.shadowNormalBias=E.normalBias,x.shadowRadius=E.radius,x.shadowMapSize=E.mapSize,x.shadowCameraNear=E.camera.near,x.shadowCameraFar=E.camera.far,n.pointShadow[m]=x,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=B.shadow.matrix,S++}n.point[m]=Z,m++}else if(B.isHemisphereLight){let Z=e.get(B);Z.skyColor.copy(B.color).multiplyScalar($),Z.groundColor.copy(B.groundColor).multiplyScalar($),n.hemi[p]=Z,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let O=n.hash;(O.directionalLength!==d||O.pointLength!==m||O.spotLength!==v||O.rectAreaLength!==g||O.hemiLength!==p||O.numDirectionalShadows!==b||O.numPointShadows!==S||O.numSpotShadows!==T||O.numSpotMaps!==D||O.numLightProbes!==F)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=T+D-k,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=k,n.numLightProbes=F,O.directionalLength=d,O.pointLength=m,O.spotLength=v,O.rectAreaLength=g,O.hemiLength=p,O.numDirectionalShadows=b,O.numPointShadows=S,O.numSpotShadows=T,O.numSpotMaps=D,O.numLightProbes=F,n.version=Tx++)}function c(l,h){let u=0,f=0,d=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let S=l[p];if(S.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),u++}else if(S.isSpotLight){let T=n.spot[d];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),d++}else if(S.isRectAreaLight){let T=n.rectArea[m];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let T=n.hemi[v];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function xd(s){let e=new Ex(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ax(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new xd(s),e.set(i,[a])):r>=o.length?(a=new xd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ix(s,e,t){let n=new Ks,i=new Ce,r=new Ce,o=new tt,a=new Aa({depthPacking:Pf}),c=new Ra,l={},h=t.maxTextureSize,u={[Mn]:Ut,[Ut]:Mn,[pt]:pt},f=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:Rx,fragmentShader:Cx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ye;m.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new $e(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nl;let p=this.type;this.render=function(k,F,O){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||k.length===0)return;let A=s.getRenderTarget(),R=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),H=s.state;H.setBlending(Ti),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let $=p!==ti&&this.type===ti,j=p===ti&&this.type!==ti;for(let q=0,Z=k.length;q<Z;q++){let E=k[q],x=E.shadow;if(x===void 0){console.warn("THREE.WebGLShadowMap:",E,"has no shadow.");continue}if(x.autoUpdate===!1&&x.needsUpdate===!1)continue;i.copy(x.mapSize);let w=x.getFrameExtents();if(i.multiply(w),r.copy(x.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/w.x),i.x=r.x*w.x,x.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/w.y),i.y=r.y*w.y,x.mapSize.y=r.y)),x.map===null||$===!0||j===!0){let _=this.type!==ti?{minFilter:Wt,magFilter:Wt}:{};x.map!==null&&x.map.dispose(),x.map=new ln(i.x,i.y,_),x.map.texture.name=E.name+".shadowMap",x.camera.updateProjectionMatrix()}s.setRenderTarget(x.map),s.clear();let y=x.getViewportCount();for(let _=0;_<y;_++){let M=x.getViewport(_);o.set(r.x*M.x,r.y*M.y,r.x*M.z,r.y*M.w),H.viewport(o),x.updateMatrices(E,_),n=x.getFrustum(),T(F,O,x.camera,E,this.type)}x.isPointLightShadow!==!0&&this.type===ti&&b(x,O),x.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(A,R,B)};function b(k,F){let O=e.update(v);f.defines.VSM_SAMPLES!==k.blurSamples&&(f.defines.VSM_SAMPLES=k.blurSamples,d.defines.VSM_SAMPLES=k.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new ln(i.x,i.y)),f.uniforms.shadow_pass.value=k.map.texture,f.uniforms.resolution.value=k.mapSize,f.uniforms.radius.value=k.radius,s.setRenderTarget(k.mapPass),s.clear(),s.renderBufferDirect(F,null,O,f,v,null),d.uniforms.shadow_pass.value=k.mapPass.texture,d.uniforms.resolution.value=k.mapSize,d.uniforms.radius.value=k.radius,s.setRenderTarget(k.map),s.clear(),s.renderBufferDirect(F,null,O,d,v,null)}function S(k,F,O,A){let R=null,B=O.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(B!==void 0)R=B;else if(R=O.isPointLight===!0?c:a,s.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){let H=R.uuid,$=F.uuid,j=l[H];j===void 0&&(j={},l[H]=j);let q=j[$];q===void 0&&(q=R.clone(),j[$]=q,F.addEventListener("dispose",D)),R=q}if(R.visible=F.visible,R.wireframe=F.wireframe,A===ti?R.side=F.shadowSide!==null?F.shadowSide:F.side:R.side=F.shadowSide!==null?F.shadowSide:u[F.side],R.alphaMap=F.alphaMap,R.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,R.map=F.map,R.clipShadows=F.clipShadows,R.clippingPlanes=F.clippingPlanes,R.clipIntersection=F.clipIntersection,R.displacementMap=F.displacementMap,R.displacementScale=F.displacementScale,R.displacementBias=F.displacementBias,R.wireframeLinewidth=F.wireframeLinewidth,R.linewidth=F.linewidth,O.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let H=s.properties.get(R);H.light=O}return R}function T(k,F,O,A,R){if(k.visible===!1)return;if(k.layers.test(F.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&R===ti)&&(!k.frustumCulled||n.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,k.matrixWorld);let $=e.update(k),j=k.material;if(Array.isArray(j)){let q=$.groups;for(let Z=0,E=q.length;Z<E;Z++){let x=q[Z],w=j[x.materialIndex];if(w&&w.visible){let y=S(k,w,A,R);k.onBeforeShadow(s,k,F,O,$,y,x),s.renderBufferDirect(O,null,$,y,k,x),k.onAfterShadow(s,k,F,O,$,y,x)}}}else if(j.visible){let q=S(k,j,A,R);k.onBeforeShadow(s,k,F,O,$,q,null),s.renderBufferDirect(O,null,$,q,k,null),k.onAfterShadow(s,k,F,O,$,q,null)}}let H=k.children;for(let $=0,j=H.length;$<j;$++)T(H[$],F,O,A,R)}function D(k){k.target.removeEventListener("dispose",D);for(let O in l){let A=l[O],R=k.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}var Px={[Oa]:Ba,[za]:Ha,[ka]:Ga,[ts]:Va,[Ba]:Oa,[Ha]:za,[Ga]:ka,[Va]:ts};function Lx(s,e){function t(){let ce=!1,ye=new tt,Se=null,Pe=new tt(0,0,0,0);return{setMask:function(Ae){Se!==Ae&&!ce&&(s.colorMask(Ae,Ae,Ae,Ae),Se=Ae)},setLocked:function(Ae){ce=Ae},setClear:function(Ae,Te,Fe,Ge,nt){nt===!0&&(Ae*=Ge,Te*=Ge,Fe*=Ge),ye.set(Ae,Te,Fe,Ge),Pe.equals(ye)===!1&&(s.clearColor(Ae,Te,Fe,Ge),Pe.copy(ye))},reset:function(){ce=!1,Se=null,Pe.set(-1,0,0,0)}}}function n(){let ce=!1,ye=!1,Se=null,Pe=null,Ae=null;return{setReversed:function(Te){if(ye!==Te){let Fe=e.get("EXT_clip_control");Te?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),ye=Te;let Ge=Ae;Ae=null,this.setClear(Ge)}},getReversed:function(){return ye},setTest:function(Te){Te?I(s.DEPTH_TEST):V(s.DEPTH_TEST)},setMask:function(Te){Se!==Te&&!ce&&(s.depthMask(Te),Se=Te)},setFunc:function(Te){if(ye&&(Te=Px[Te]),Pe!==Te){switch(Te){case Oa:s.depthFunc(s.NEVER);break;case Ba:s.depthFunc(s.ALWAYS);break;case za:s.depthFunc(s.LESS);break;case ts:s.depthFunc(s.LEQUAL);break;case ka:s.depthFunc(s.EQUAL);break;case Va:s.depthFunc(s.GEQUAL);break;case Ha:s.depthFunc(s.GREATER);break;case Ga:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Pe=Te}},setLocked:function(Te){ce=Te},setClear:function(Te){Ae!==Te&&(ye&&(Te=1-Te),s.clearDepth(Te),Ae=Te)},reset:function(){ce=!1,Se=null,Pe=null,Ae=null,ye=!1}}}function i(){let ce=!1,ye=null,Se=null,Pe=null,Ae=null,Te=null,Fe=null,Ge=null,nt=null;return{setTest:function(ot){ce||(ot?I(s.STENCIL_TEST):V(s.STENCIL_TEST))},setMask:function(ot){ye!==ot&&!ce&&(s.stencilMask(ot),ye=ot)},setFunc:function(ot,Pn,gn){(Se!==ot||Pe!==Pn||Ae!==gn)&&(s.stencilFunc(ot,Pn,gn),Se=ot,Pe=Pn,Ae=gn)},setOp:function(ot,Pn,gn){(Te!==ot||Fe!==Pn||Ge!==gn)&&(s.stencilOp(ot,Pn,gn),Te=ot,Fe=Pn,Ge=gn)},setLocked:function(ot){ce=ot},setClear:function(ot){nt!==ot&&(s.clearStencil(ot),nt=ot)},reset:function(){ce=!1,ye=null,Se=null,Pe=null,Ae=null,Te=null,Fe=null,Ge=null,nt=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,b=null,S=null,T=null,D=null,k=null,F=new Ue(0,0,0),O=0,A=!1,R=null,B=null,H=null,$=null,j=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,E=0,x=s.getParameter(s.VERSION);x.indexOf("WebGL")!==-1?(E=parseFloat(/^WebGL (\d)/.exec(x)[1]),Z=E>=1):x.indexOf("OpenGL ES")!==-1&&(E=parseFloat(/^OpenGL ES (\d)/.exec(x)[1]),Z=E>=2);let w=null,y={},_=s.getParameter(s.SCISSOR_BOX),M=s.getParameter(s.VIEWPORT),L=new tt().fromArray(_),P=new tt().fromArray(M);function C(ce,ye,Se,Pe){let Ae=new Uint8Array(4),Te=s.createTexture();s.bindTexture(ce,Te),s.texParameteri(ce,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(ce,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Fe=0;Fe<Se;Fe++)ce===s.TEXTURE_3D||ce===s.TEXTURE_2D_ARRAY?s.texImage3D(ye,0,s.RGBA,1,1,Pe,0,s.RGBA,s.UNSIGNED_BYTE,Ae):s.texImage2D(ye+Fe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ae);return Te}let U={};U[s.TEXTURE_2D]=C(s.TEXTURE_2D,s.TEXTURE_2D,1),U[s.TEXTURE_CUBE_MAP]=C(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[s.TEXTURE_2D_ARRAY]=C(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),U[s.TEXTURE_3D]=C(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),I(s.DEPTH_TEST),o.setFunc(ts),le(!1),fe(Ul),I(s.CULL_FACE),K(Ti);function I(ce){h[ce]!==!0&&(s.enable(ce),h[ce]=!0)}function V(ce){h[ce]!==!1&&(s.disable(ce),h[ce]=!1)}function X(ce,ye){return u[ce]!==ye?(s.bindFramebuffer(ce,ye),u[ce]=ye,ce===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ye),ce===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ye),!0):!1}function G(ce,ye){let Se=d,Pe=!1;if(ce){Se=f.get(ye),Se===void 0&&(Se=[],f.set(ye,Se));let Ae=ce.textures;if(Se.length!==Ae.length||Se[0]!==s.COLOR_ATTACHMENT0){for(let Te=0,Fe=Ae.length;Te<Fe;Te++)Se[Te]=s.COLOR_ATTACHMENT0+Te;Se.length=Ae.length,Pe=!0}}else Se[0]!==s.BACK&&(Se[0]=s.BACK,Pe=!0);Pe&&s.drawBuffers(Se)}function Y(ce){return m!==ce?(s.useProgram(ce),m=ce,!0):!1}let ne={[Bi]:s.FUNC_ADD,[nf]:s.FUNC_SUBTRACT,[sf]:s.FUNC_REVERSE_SUBTRACT};ne[rf]=s.MIN,ne[of]=s.MAX;let W={[af]:s.ZERO,[cf]:s.ONE,[lf]:s.SRC_COLOR,[ua]:s.SRC_ALPHA,[mf]:s.SRC_ALPHA_SATURATE,[df]:s.DST_COLOR,[uf]:s.DST_ALPHA,[hf]:s.ONE_MINUS_SRC_COLOR,[fa]:s.ONE_MINUS_SRC_ALPHA,[pf]:s.ONE_MINUS_DST_COLOR,[ff]:s.ONE_MINUS_DST_ALPHA,[gf]:s.CONSTANT_COLOR,[xf]:s.ONE_MINUS_CONSTANT_COLOR,[vf]:s.CONSTANT_ALPHA,[_f]:s.ONE_MINUS_CONSTANT_ALPHA};function K(ce,ye,Se,Pe,Ae,Te,Fe,Ge,nt,ot){if(ce===Ti){v===!0&&(V(s.BLEND),v=!1);return}if(v===!1&&(I(s.BLEND),v=!0),ce!==tf){if(ce!==g||ot!==A){if((p!==Bi||T!==Bi)&&(s.blendEquation(s.FUNC_ADD),p=Bi,T=Bi),ot)switch(ce){case es:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _o:s.blendFunc(s.ONE,s.ONE);break;case Fl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ol:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",ce);break}else switch(ce){case es:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _o:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Fl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",ce);break}b=null,S=null,D=null,k=null,F.set(0,0,0),O=0,g=ce,A=ot}return}Ae=Ae||ye,Te=Te||Se,Fe=Fe||Pe,(ye!==p||Ae!==T)&&(s.blendEquationSeparate(ne[ye],ne[Ae]),p=ye,T=Ae),(Se!==b||Pe!==S||Te!==D||Fe!==k)&&(s.blendFuncSeparate(W[Se],W[Pe],W[Te],W[Fe]),b=Se,S=Pe,D=Te,k=Fe),(Ge.equals(F)===!1||nt!==O)&&(s.blendColor(Ge.r,Ge.g,Ge.b,nt),F.copy(Ge),O=nt),g=ce,A=!1}function oe(ce,ye){ce.side===pt?V(s.CULL_FACE):I(s.CULL_FACE);let Se=ce.side===Ut;ye&&(Se=!Se),le(Se),ce.blending===es&&ce.transparent===!1?K(Ti):K(ce.blending,ce.blendEquation,ce.blendSrc,ce.blendDst,ce.blendEquationAlpha,ce.blendSrcAlpha,ce.blendDstAlpha,ce.blendColor,ce.blendAlpha,ce.premultipliedAlpha),o.setFunc(ce.depthFunc),o.setTest(ce.depthTest),o.setMask(ce.depthWrite),r.setMask(ce.colorWrite);let Pe=ce.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(ce.stencilWriteMask),a.setFunc(ce.stencilFunc,ce.stencilRef,ce.stencilFuncMask),a.setOp(ce.stencilFail,ce.stencilZFail,ce.stencilZPass)),ie(ce.polygonOffset,ce.polygonOffsetFactor,ce.polygonOffsetUnits),ce.alphaToCoverage===!0?I(s.SAMPLE_ALPHA_TO_COVERAGE):V(s.SAMPLE_ALPHA_TO_COVERAGE)}function le(ce){R!==ce&&(ce?s.frontFace(s.CW):s.frontFace(s.CCW),R=ce)}function fe(ce){ce!==Qu?(I(s.CULL_FACE),ce!==B&&(ce===Ul?s.cullFace(s.BACK):ce===ef?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):V(s.CULL_FACE),B=ce}function J(ce){ce!==H&&(Z&&s.lineWidth(ce),H=ce)}function ie(ce,ye,Se){ce?(I(s.POLYGON_OFFSET_FILL),($!==ye||j!==Se)&&(s.polygonOffset(ye,Se),$=ye,j=Se)):V(s.POLYGON_OFFSET_FILL)}function Q(ce){ce?I(s.SCISSOR_TEST):V(s.SCISSOR_TEST)}function se(ce){ce===void 0&&(ce=s.TEXTURE0+q-1),w!==ce&&(s.activeTexture(ce),w=ce)}function pe(ce,ye,Se){Se===void 0&&(w===null?Se=s.TEXTURE0+q-1:Se=w);let Pe=y[Se];Pe===void 0&&(Pe={type:void 0,texture:void 0},y[Se]=Pe),(Pe.type!==ce||Pe.texture!==ye)&&(w!==Se&&(s.activeTexture(Se),w=Se),s.bindTexture(ce,ye||U[ce]),Pe.type=ce,Pe.texture=ye)}function z(){let ce=y[w];ce!==void 0&&ce.type!==void 0&&(s.bindTexture(ce.type,null),ce.type=void 0,ce.texture=void 0)}function N(){try{s.compressedTexImage2D(...arguments)}catch(ce){console.error("THREE.WebGLState:",ce)}}function te(){try{s.compressedTexImage3D(...arguments)}catch(ce){console.error("THREE.WebGLState:",ce)}}function re(){try{s.texSubImage2D(...arguments)}catch(ce){console.error("THREE.WebGLState:",ce)}}function de(){try{s.texSubImage3D(...arguments)}catch(ce){console.error("THREE.WebGLState:",ce)}}function ue(){try{s.compressedTexSubImage2D(...arguments)}catch(ce){console.error("THREE.WebGLState:",ce)}}function ve(){try{s.compressedTexSubImage3D(...arguments)}catch(ce){console.error("THREE.WebGLState:",ce)}}function _e(){try{s.texStorage2D(...arguments)}catch(ce){console.error("THREE.WebGLState:",ce)}}function Ee(){try{s.texStorage3D(...arguments)}catch(ce){console.error("THREE.WebGLState:",ce)}}function Le(){try{s.texImage2D(...arguments)}catch(ce){console.error("THREE.WebGLState:",ce)}}function Re(){try{s.texImage3D(...arguments)}catch(ce){console.error("THREE.WebGLState:",ce)}}function De(ce){L.equals(ce)===!1&&(s.scissor(ce.x,ce.y,ce.z,ce.w),L.copy(ce))}function He(ce){P.equals(ce)===!1&&(s.viewport(ce.x,ce.y,ce.z,ce.w),P.copy(ce))}function he(ce,ye){let Se=l.get(ye);Se===void 0&&(Se=new WeakMap,l.set(ye,Se));let Pe=Se.get(ce);Pe===void 0&&(Pe=s.getUniformBlockIndex(ye,ce.name),Se.set(ce,Pe))}function me(ce,ye){let Pe=l.get(ye).get(ce);c.get(ye)!==Pe&&(s.uniformBlockBinding(ye,Pe,ce.__bindingPointIndex),c.set(ye,Pe))}function we(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},w=null,y={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,b=null,S=null,T=null,D=null,k=null,F=new Ue(0,0,0),O=0,A=!1,R=null,B=null,H=null,$=null,j=null,L.set(0,0,s.canvas.width,s.canvas.height),P.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:I,disable:V,bindFramebuffer:X,drawBuffers:G,useProgram:Y,setBlending:K,setMaterial:oe,setFlipSided:le,setCullFace:fe,setLineWidth:J,setPolygonOffset:ie,setScissorTest:Q,activeTexture:se,bindTexture:pe,unbindTexture:z,compressedTexImage2D:N,compressedTexImage3D:te,texImage2D:Le,texImage3D:Re,updateUBOMapping:he,uniformBlockBinding:me,texStorage2D:_e,texStorage3D:Ee,texSubImage2D:re,texSubImage3D:de,compressedTexSubImage2D:ue,compressedTexSubImage3D:ve,scissor:De,viewport:He,reset:we}}function Dx(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ce,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(z,N){return d?new OffscreenCanvas(z,N):Ws("canvas")}function v(z,N,te){let re=1,de=pe(z);if((de.width>te||de.height>te)&&(re=te/Math.max(de.width,de.height)),re<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let ue=Math.floor(re*de.width),ve=Math.floor(re*de.height);u===void 0&&(u=m(ue,ve));let _e=N?m(ue,ve):u;return _e.width=ue,_e.height=ve,_e.getContext("2d").drawImage(z,0,0,ue,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ue+"x"+ve+")."),_e}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),z;return z}function g(z){return z.generateMipmaps}function p(z){s.generateMipmap(z)}function b(z){return z.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?s.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(z,N,te,re,de=!1){if(z!==null){if(s[z]!==void 0)return s[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let ue=N;if(N===s.RED&&(te===s.FLOAT&&(ue=s.R32F),te===s.HALF_FLOAT&&(ue=s.R16F),te===s.UNSIGNED_BYTE&&(ue=s.R8)),N===s.RED_INTEGER&&(te===s.UNSIGNED_BYTE&&(ue=s.R8UI),te===s.UNSIGNED_SHORT&&(ue=s.R16UI),te===s.UNSIGNED_INT&&(ue=s.R32UI),te===s.BYTE&&(ue=s.R8I),te===s.SHORT&&(ue=s.R16I),te===s.INT&&(ue=s.R32I)),N===s.RG&&(te===s.FLOAT&&(ue=s.RG32F),te===s.HALF_FLOAT&&(ue=s.RG16F),te===s.UNSIGNED_BYTE&&(ue=s.RG8)),N===s.RG_INTEGER&&(te===s.UNSIGNED_BYTE&&(ue=s.RG8UI),te===s.UNSIGNED_SHORT&&(ue=s.RG16UI),te===s.UNSIGNED_INT&&(ue=s.RG32UI),te===s.BYTE&&(ue=s.RG8I),te===s.SHORT&&(ue=s.RG16I),te===s.INT&&(ue=s.RG32I)),N===s.RGB_INTEGER&&(te===s.UNSIGNED_BYTE&&(ue=s.RGB8UI),te===s.UNSIGNED_SHORT&&(ue=s.RGB16UI),te===s.UNSIGNED_INT&&(ue=s.RGB32UI),te===s.BYTE&&(ue=s.RGB8I),te===s.SHORT&&(ue=s.RGB16I),te===s.INT&&(ue=s.RGB32I)),N===s.RGBA_INTEGER&&(te===s.UNSIGNED_BYTE&&(ue=s.RGBA8UI),te===s.UNSIGNED_SHORT&&(ue=s.RGBA16UI),te===s.UNSIGNED_INT&&(ue=s.RGBA32UI),te===s.BYTE&&(ue=s.RGBA8I),te===s.SHORT&&(ue=s.RGBA16I),te===s.INT&&(ue=s.RGBA32I)),N===s.RGB&&(te===s.UNSIGNED_INT_5_9_9_9_REV&&(ue=s.RGB9_E5),te===s.UNSIGNED_INT_10F_11F_11F_REV&&(ue=s.R11F_G11F_B10F)),N===s.RGBA){let ve=de?zr:rt.getTransfer(re);te===s.FLOAT&&(ue=s.RGBA32F),te===s.HALF_FLOAT&&(ue=s.RGBA16F),te===s.UNSIGNED_BYTE&&(ue=ve===gt?s.SRGB8_ALPHA8:s.RGBA8),te===s.UNSIGNED_SHORT_4_4_4_4&&(ue=s.RGBA4),te===s.UNSIGNED_SHORT_5_5_5_1&&(ue=s.RGB5_A1)}return(ue===s.R16F||ue===s.R32F||ue===s.RG16F||ue===s.RG32F||ue===s.RGBA16F||ue===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function T(z,N){let te;return z?N===null||N===ni||N===or?te=s.DEPTH24_STENCIL8:N===Zt?te=s.DEPTH32F_STENCIL8:N===rr&&(te=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===ni||N===or?te=s.DEPTH_COMPONENT24:N===Zt?te=s.DEPTH_COMPONENT32F:N===rr&&(te=s.DEPTH_COMPONENT16),te}function D(z,N){return g(z)===!0||z.isFramebufferTexture&&z.minFilter!==Wt&&z.minFilter!==ht?Math.log2(Math.max(N.width,N.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?N.mipmaps.length:1}function k(z){let N=z.target;N.removeEventListener("dispose",k),O(N),N.isVideoTexture&&h.delete(N)}function F(z){let N=z.target;N.removeEventListener("dispose",F),R(N)}function O(z){let N=n.get(z);if(N.__webglInit===void 0)return;let te=z.source,re=f.get(te);if(re){let de=re[N.__cacheKey];de.usedTimes--,de.usedTimes===0&&A(z),Object.keys(re).length===0&&f.delete(te)}n.remove(z)}function A(z){let N=n.get(z);s.deleteTexture(N.__webglTexture);let te=z.source,re=f.get(te);delete re[N.__cacheKey],o.memory.textures--}function R(z){let N=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(N.__webglFramebuffer[re]))for(let de=0;de<N.__webglFramebuffer[re].length;de++)s.deleteFramebuffer(N.__webglFramebuffer[re][de]);else s.deleteFramebuffer(N.__webglFramebuffer[re]);N.__webglDepthbuffer&&s.deleteRenderbuffer(N.__webglDepthbuffer[re])}else{if(Array.isArray(N.__webglFramebuffer))for(let re=0;re<N.__webglFramebuffer.length;re++)s.deleteFramebuffer(N.__webglFramebuffer[re]);else s.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&s.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&s.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let re=0;re<N.__webglColorRenderbuffer.length;re++)N.__webglColorRenderbuffer[re]&&s.deleteRenderbuffer(N.__webglColorRenderbuffer[re]);N.__webglDepthRenderbuffer&&s.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let te=z.textures;for(let re=0,de=te.length;re<de;re++){let ue=n.get(te[re]);ue.__webglTexture&&(s.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(te[re])}n.remove(z)}let B=0;function H(){B=0}function $(){let z=B;return z>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+i.maxTextures),B+=1,z}function j(z){let N=[];return N.push(z.wrapS),N.push(z.wrapT),N.push(z.wrapR||0),N.push(z.magFilter),N.push(z.minFilter),N.push(z.anisotropy),N.push(z.internalFormat),N.push(z.format),N.push(z.type),N.push(z.generateMipmaps),N.push(z.premultiplyAlpha),N.push(z.flipY),N.push(z.unpackAlignment),N.push(z.colorSpace),N.join()}function q(z,N){let te=n.get(z);if(z.isVideoTexture&&Q(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&te.__version!==z.version){let re=z.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(te,z,N);return}}else z.isExternalTexture&&(te.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,te.__webglTexture,s.TEXTURE0+N)}function Z(z,N){let te=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&te.__version!==z.version){U(te,z,N);return}t.bindTexture(s.TEXTURE_2D_ARRAY,te.__webglTexture,s.TEXTURE0+N)}function E(z,N){let te=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&te.__version!==z.version){U(te,z,N);return}t.bindTexture(s.TEXTURE_3D,te.__webglTexture,s.TEXTURE0+N)}function x(z,N){let te=n.get(z);if(z.version>0&&te.__version!==z.version){I(te,z,N);return}t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture,s.TEXTURE0+N)}let w={[zt]:s.REPEAT,[Nn]:s.CLAMP_TO_EDGE,[Hs]:s.MIRRORED_REPEAT},y={[Wt]:s.NEAREST,[qa]:s.NEAREST_MIPMAP_NEAREST,[gs]:s.NEAREST_MIPMAP_LINEAR,[ht]:s.LINEAR,[sr]:s.LINEAR_MIPMAP_NEAREST,[Vt]:s.LINEAR_MIPMAP_LINEAR},_={[Df]:s.NEVER,[zf]:s.ALWAYS,[Uf]:s.LESS,[jl]:s.LEQUAL,[Nf]:s.EQUAL,[Bf]:s.GEQUAL,[Ff]:s.GREATER,[Of]:s.NOTEQUAL};function M(z,N){if(N.type===Zt&&e.has("OES_texture_float_linear")===!1&&(N.magFilter===ht||N.magFilter===sr||N.magFilter===gs||N.magFilter===Vt||N.minFilter===ht||N.minFilter===sr||N.minFilter===gs||N.minFilter===Vt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(z,s.TEXTURE_WRAP_S,w[N.wrapS]),s.texParameteri(z,s.TEXTURE_WRAP_T,w[N.wrapT]),(z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY)&&s.texParameteri(z,s.TEXTURE_WRAP_R,w[N.wrapR]),s.texParameteri(z,s.TEXTURE_MAG_FILTER,y[N.magFilter]),s.texParameteri(z,s.TEXTURE_MIN_FILTER,y[N.minFilter]),N.compareFunction&&(s.texParameteri(z,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(z,s.TEXTURE_COMPARE_FUNC,_[N.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===Wt||N.minFilter!==gs&&N.minFilter!==Vt||N.type===Zt&&e.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||n.get(N).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");s.texParameterf(z,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,i.getMaxAnisotropy())),n.get(N).__currentAnisotropy=N.anisotropy}}}function L(z,N){let te=!1;z.__webglInit===void 0&&(z.__webglInit=!0,N.addEventListener("dispose",k));let re=N.source,de=f.get(re);de===void 0&&(de={},f.set(re,de));let ue=j(N);if(ue!==z.__cacheKey){de[ue]===void 0&&(de[ue]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,te=!0),de[ue].usedTimes++;let ve=de[z.__cacheKey];ve!==void 0&&(de[z.__cacheKey].usedTimes--,ve.usedTimes===0&&A(N)),z.__cacheKey=ue,z.__webglTexture=de[ue].texture}return te}function P(z,N,te){return Math.floor(Math.floor(z/te)/N)}function C(z,N,te,re){let ue=z.updateRanges;if(ue.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,N.width,N.height,te,re,N.data);else{ue.sort((Re,De)=>Re.start-De.start);let ve=0;for(let Re=1;Re<ue.length;Re++){let De=ue[ve],He=ue[Re],he=De.start+De.count,me=P(He.start,N.width,4),we=P(De.start,N.width,4);He.start<=he+1&&me===we&&P(He.start+He.count-1,N.width,4)===me?De.count=Math.max(De.count,He.start+He.count-De.start):(++ve,ue[ve]=He)}ue.length=ve+1;let _e=s.getParameter(s.UNPACK_ROW_LENGTH),Ee=s.getParameter(s.UNPACK_SKIP_PIXELS),Le=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,N.width);for(let Re=0,De=ue.length;Re<De;Re++){let He=ue[Re],he=Math.floor(He.start/4),me=Math.ceil(He.count/4),we=he%N.width,ce=Math.floor(he/N.width),ye=me,Se=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,we),s.pixelStorei(s.UNPACK_SKIP_ROWS,ce),t.texSubImage2D(s.TEXTURE_2D,0,we,ce,ye,Se,te,re,N.data)}z.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,_e),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ee),s.pixelStorei(s.UNPACK_SKIP_ROWS,Le)}}function U(z,N,te){let re=s.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(re=s.TEXTURE_2D_ARRAY),N.isData3DTexture&&(re=s.TEXTURE_3D);let de=L(z,N),ue=N.source;t.bindTexture(re,z.__webglTexture,s.TEXTURE0+te);let ve=n.get(ue);if(ue.version!==ve.__version||de===!0){t.activeTexture(s.TEXTURE0+te);let _e=rt.getPrimaries(rt.workingColorSpace),Ee=N.colorSpace===An?null:rt.getPrimaries(N.colorSpace),Le=N.colorSpace===An||_e===Ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,N.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,N.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Re=v(N.image,!1,i.maxTextureSize);Re=se(N,Re);let De=r.convert(N.format,N.colorSpace),He=r.convert(N.type),he=S(N.internalFormat,De,He,N.colorSpace,N.isVideoTexture);M(re,N);let me,we=N.mipmaps,ce=N.isVideoTexture!==!0,ye=ve.__version===void 0||de===!0,Se=ue.dataReady,Pe=D(N,Re);if(N.isDepthTexture)he=T(N.format===ar,N.type),ye&&(ce?t.texStorage2D(s.TEXTURE_2D,1,he,Re.width,Re.height):t.texImage2D(s.TEXTURE_2D,0,he,Re.width,Re.height,0,De,He,null));else if(N.isDataTexture)if(we.length>0){ce&&ye&&t.texStorage2D(s.TEXTURE_2D,Pe,he,we[0].width,we[0].height);for(let Ae=0,Te=we.length;Ae<Te;Ae++)me=we[Ae],ce?Se&&t.texSubImage2D(s.TEXTURE_2D,Ae,0,0,me.width,me.height,De,He,me.data):t.texImage2D(s.TEXTURE_2D,Ae,he,me.width,me.height,0,De,He,me.data);N.generateMipmaps=!1}else ce?(ye&&t.texStorage2D(s.TEXTURE_2D,Pe,he,Re.width,Re.height),Se&&C(N,Re,De,He)):t.texImage2D(s.TEXTURE_2D,0,he,Re.width,Re.height,0,De,He,Re.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){ce&&ye&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,he,we[0].width,we[0].height,Re.depth);for(let Ae=0,Te=we.length;Ae<Te;Ae++)if(me=we[Ae],N.format!==on)if(De!==null)if(ce){if(Se)if(N.layerUpdates.size>0){let Fe=ih(me.width,me.height,N.format,N.type);for(let Ge of N.layerUpdates){let nt=me.data.subarray(Ge*Fe/me.data.BYTES_PER_ELEMENT,(Ge+1)*Fe/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ae,0,0,Ge,me.width,me.height,1,De,nt)}N.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ae,0,0,0,me.width,me.height,Re.depth,De,me.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ae,he,me.width,me.height,Re.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Se&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Ae,0,0,0,me.width,me.height,Re.depth,De,He,me.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Ae,he,me.width,me.height,Re.depth,0,De,He,me.data)}else{ce&&ye&&t.texStorage2D(s.TEXTURE_2D,Pe,he,we[0].width,we[0].height);for(let Ae=0,Te=we.length;Ae<Te;Ae++)me=we[Ae],N.format!==on?De!==null?ce?Se&&t.compressedTexSubImage2D(s.TEXTURE_2D,Ae,0,0,me.width,me.height,De,me.data):t.compressedTexImage2D(s.TEXTURE_2D,Ae,he,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Se&&t.texSubImage2D(s.TEXTURE_2D,Ae,0,0,me.width,me.height,De,He,me.data):t.texImage2D(s.TEXTURE_2D,Ae,he,me.width,me.height,0,De,He,me.data)}else if(N.isDataArrayTexture)if(ce){if(ye&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,he,Re.width,Re.height,Re.depth),Se)if(N.layerUpdates.size>0){let Ae=ih(Re.width,Re.height,N.format,N.type);for(let Te of N.layerUpdates){let Fe=Re.data.subarray(Te*Ae/Re.data.BYTES_PER_ELEMENT,(Te+1)*Ae/Re.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Te,Re.width,Re.height,1,De,He,Fe)}N.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Re.width,Re.height,Re.depth,De,He,Re.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,he,Re.width,Re.height,Re.depth,0,De,He,Re.data);else if(N.isData3DTexture)ce?(ye&&t.texStorage3D(s.TEXTURE_3D,Pe,he,Re.width,Re.height,Re.depth),Se&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Re.width,Re.height,Re.depth,De,He,Re.data)):t.texImage3D(s.TEXTURE_3D,0,he,Re.width,Re.height,Re.depth,0,De,He,Re.data);else if(N.isFramebufferTexture){if(ye)if(ce)t.texStorage2D(s.TEXTURE_2D,Pe,he,Re.width,Re.height);else{let Ae=Re.width,Te=Re.height;for(let Fe=0;Fe<Pe;Fe++)t.texImage2D(s.TEXTURE_2D,Fe,he,Ae,Te,0,De,He,null),Ae>>=1,Te>>=1}}else if(we.length>0){if(ce&&ye){let Ae=pe(we[0]);t.texStorage2D(s.TEXTURE_2D,Pe,he,Ae.width,Ae.height)}for(let Ae=0,Te=we.length;Ae<Te;Ae++)me=we[Ae],ce?Se&&t.texSubImage2D(s.TEXTURE_2D,Ae,0,0,De,He,me):t.texImage2D(s.TEXTURE_2D,Ae,he,De,He,me);N.generateMipmaps=!1}else if(ce){if(ye){let Ae=pe(Re);t.texStorage2D(s.TEXTURE_2D,Pe,he,Ae.width,Ae.height)}Se&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,De,He,Re)}else t.texImage2D(s.TEXTURE_2D,0,he,De,He,Re);g(N)&&p(re),ve.__version=ue.version,N.onUpdate&&N.onUpdate(N)}z.__version=N.version}function I(z,N,te){if(N.image.length!==6)return;let re=L(z,N),de=N.source;t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+te);let ue=n.get(de);if(de.version!==ue.__version||re===!0){t.activeTexture(s.TEXTURE0+te);let ve=rt.getPrimaries(rt.workingColorSpace),_e=N.colorSpace===An?null:rt.getPrimaries(N.colorSpace),Ee=N.colorSpace===An||ve===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,N.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,N.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Le=N.isCompressedTexture||N.image[0].isCompressedTexture,Re=N.image[0]&&N.image[0].isDataTexture,De=[];for(let Te=0;Te<6;Te++)!Le&&!Re?De[Te]=v(N.image[Te],!0,i.maxCubemapSize):De[Te]=Re?N.image[Te].image:N.image[Te],De[Te]=se(N,De[Te]);let He=De[0],he=r.convert(N.format,N.colorSpace),me=r.convert(N.type),we=S(N.internalFormat,he,me,N.colorSpace),ce=N.isVideoTexture!==!0,ye=ue.__version===void 0||re===!0,Se=de.dataReady,Pe=D(N,He);M(s.TEXTURE_CUBE_MAP,N);let Ae;if(Le){ce&&ye&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,we,He.width,He.height);for(let Te=0;Te<6;Te++){Ae=De[Te].mipmaps;for(let Fe=0;Fe<Ae.length;Fe++){let Ge=Ae[Fe];N.format!==on?he!==null?ce?Se&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Fe,0,0,Ge.width,Ge.height,he,Ge.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Fe,we,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Fe,0,0,Ge.width,Ge.height,he,me,Ge.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Fe,we,Ge.width,Ge.height,0,he,me,Ge.data)}}}else{if(Ae=N.mipmaps,ce&&ye){Ae.length>0&&Pe++;let Te=pe(De[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,we,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Re){ce?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,De[Te].width,De[Te].height,he,me,De[Te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,we,De[Te].width,De[Te].height,0,he,me,De[Te].data);for(let Fe=0;Fe<Ae.length;Fe++){let nt=Ae[Fe].image[Te].image;ce?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Fe+1,0,0,nt.width,nt.height,he,me,nt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Fe+1,we,nt.width,nt.height,0,he,me,nt.data)}}else{ce?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,he,me,De[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,we,he,me,De[Te]);for(let Fe=0;Fe<Ae.length;Fe++){let Ge=Ae[Fe];ce?Se&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Fe+1,0,0,he,me,Ge.image[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Fe+1,we,he,me,Ge.image[Te])}}}g(N)&&p(s.TEXTURE_CUBE_MAP),ue.__version=de.version,N.onUpdate&&N.onUpdate(N)}z.__version=N.version}function V(z,N,te,re,de,ue){let ve=r.convert(te.format,te.colorSpace),_e=r.convert(te.type),Ee=S(te.internalFormat,ve,_e,te.colorSpace),Le=n.get(N),Re=n.get(te);if(Re.__renderTarget=N,!Le.__hasExternalTextures){let De=Math.max(1,N.width>>ue),He=Math.max(1,N.height>>ue);de===s.TEXTURE_3D||de===s.TEXTURE_2D_ARRAY?t.texImage3D(de,ue,Ee,De,He,N.depth,0,ve,_e,null):t.texImage2D(de,ue,Ee,De,He,0,ve,_e,null)}t.bindFramebuffer(s.FRAMEBUFFER,z),ie(N)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,re,de,Re.__webglTexture,0,J(N)):(de===s.TEXTURE_2D||de>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,re,de,Re.__webglTexture,ue),t.bindFramebuffer(s.FRAMEBUFFER,null)}function X(z,N,te){if(s.bindRenderbuffer(s.RENDERBUFFER,z),N.depthBuffer){let re=N.depthTexture,de=re&&re.isDepthTexture?re.type:null,ue=T(N.stencilBuffer,de),ve=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=J(N);ie(N)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e,ue,N.width,N.height):te?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e,ue,N.width,N.height):s.renderbufferStorage(s.RENDERBUFFER,ue,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,z)}else{let re=N.textures;for(let de=0;de<re.length;de++){let ue=re[de],ve=r.convert(ue.format,ue.colorSpace),_e=r.convert(ue.type),Ee=S(ue.internalFormat,ve,_e,ue.colorSpace),Le=J(N);te&&ie(N)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le,Ee,N.width,N.height):ie(N)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le,Ee,N.width,N.height):s.renderbufferStorage(s.RENDERBUFFER,Ee,N.width,N.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function G(z,N){if(N&&N.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,z),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=n.get(N.depthTexture);re.__renderTarget=N,(!re.__webglTexture||N.depthTexture.image.width!==N.width||N.depthTexture.image.height!==N.height)&&(N.depthTexture.image.width=N.width,N.depthTexture.image.height=N.height,N.depthTexture.needsUpdate=!0),q(N.depthTexture,0);let de=re.__webglTexture,ue=J(N);if(N.depthTexture.format===Gs)ie(N)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,de,0,ue):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,de,0);else if(N.depthTexture.format===ar)ie(N)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,de,0,ue):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function Y(z){let N=n.get(z),te=z.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==z.depthTexture){let re=z.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),re){let de=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,re.removeEventListener("dispose",de)};re.addEventListener("dispose",de),N.__depthDisposeCallback=de}N.__boundDepthTexture=re}if(z.depthTexture&&!N.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");let re=z.texture.mipmaps;re&&re.length>0?G(N.__webglFramebuffer[0],z):G(N.__webglFramebuffer,z)}else if(te){N.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(s.FRAMEBUFFER,N.__webglFramebuffer[re]),N.__webglDepthbuffer[re]===void 0)N.__webglDepthbuffer[re]=s.createRenderbuffer(),X(N.__webglDepthbuffer[re],z,!1);else{let de=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=N.__webglDepthbuffer[re];s.bindRenderbuffer(s.RENDERBUFFER,ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,ue)}}else{let re=z.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(s.FRAMEBUFFER,N.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=s.createRenderbuffer(),X(N.__webglDepthbuffer,z,!1);else{let de=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=N.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,ue)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(z,N,te){let re=n.get(z);N!==void 0&&V(re.__webglFramebuffer,z,z.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),te!==void 0&&Y(z)}function W(z){let N=z.texture,te=n.get(z),re=n.get(N);z.addEventListener("dispose",F);let de=z.textures,ue=z.isWebGLCubeRenderTarget===!0,ve=de.length>1;if(ve||(re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture()),re.__version=N.version,o.memory.textures++),ue){te.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(N.mipmaps&&N.mipmaps.length>0){te.__webglFramebuffer[_e]=[];for(let Ee=0;Ee<N.mipmaps.length;Ee++)te.__webglFramebuffer[_e][Ee]=s.createFramebuffer()}else te.__webglFramebuffer[_e]=s.createFramebuffer()}else{if(N.mipmaps&&N.mipmaps.length>0){te.__webglFramebuffer=[];for(let _e=0;_e<N.mipmaps.length;_e++)te.__webglFramebuffer[_e]=s.createFramebuffer()}else te.__webglFramebuffer=s.createFramebuffer();if(ve)for(let _e=0,Ee=de.length;_e<Ee;_e++){let Le=n.get(de[_e]);Le.__webglTexture===void 0&&(Le.__webglTexture=s.createTexture(),o.memory.textures++)}if(z.samples>0&&ie(z)===!1){te.__webglMultisampledFramebuffer=s.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let _e=0;_e<de.length;_e++){let Ee=de[_e];te.__webglColorRenderbuffer[_e]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,te.__webglColorRenderbuffer[_e]);let Le=r.convert(Ee.format,Ee.colorSpace),Re=r.convert(Ee.type),De=S(Ee.internalFormat,Le,Re,Ee.colorSpace,z.isXRRenderTarget===!0),He=J(z);s.renderbufferStorageMultisample(s.RENDERBUFFER,He,De,z.width,z.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,te.__webglColorRenderbuffer[_e])}s.bindRenderbuffer(s.RENDERBUFFER,null),z.depthBuffer&&(te.__webglDepthRenderbuffer=s.createRenderbuffer(),X(te.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ue){t.bindTexture(s.TEXTURE_CUBE_MAP,re.__webglTexture),M(s.TEXTURE_CUBE_MAP,N);for(let _e=0;_e<6;_e++)if(N.mipmaps&&N.mipmaps.length>0)for(let Ee=0;Ee<N.mipmaps.length;Ee++)V(te.__webglFramebuffer[_e][Ee],z,N,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ee);else V(te.__webglFramebuffer[_e],z,N,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);g(N)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let _e=0,Ee=de.length;_e<Ee;_e++){let Le=de[_e],Re=n.get(Le),De=s.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(De=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(De,Re.__webglTexture),M(De,Le),V(te.__webglFramebuffer,z,Le,s.COLOR_ATTACHMENT0+_e,De,0),g(Le)&&p(De)}t.unbindTexture()}else{let _e=s.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(_e=z.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(_e,re.__webglTexture),M(_e,N),N.mipmaps&&N.mipmaps.length>0)for(let Ee=0;Ee<N.mipmaps.length;Ee++)V(te.__webglFramebuffer[Ee],z,N,s.COLOR_ATTACHMENT0,_e,Ee);else V(te.__webglFramebuffer,z,N,s.COLOR_ATTACHMENT0,_e,0);g(N)&&p(_e),t.unbindTexture()}z.depthBuffer&&Y(z)}function K(z){let N=z.textures;for(let te=0,re=N.length;te<re;te++){let de=N[te];if(g(de)){let ue=b(z),ve=n.get(de).__webglTexture;t.bindTexture(ue,ve),p(ue),t.unbindTexture()}}}let oe=[],le=[];function fe(z){if(z.samples>0){if(ie(z)===!1){let N=z.textures,te=z.width,re=z.height,de=s.COLOR_BUFFER_BIT,ue=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=n.get(z),_e=N.length>1;if(_e)for(let Le=0;Le<N.length;Le++)t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let Ee=z.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Le=0;Le<N.length;Le++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(de|=s.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(de|=s.STENCIL_BUFFER_BIT)),_e){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ve.__webglColorRenderbuffer[Le]);let Re=n.get(N[Le]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Re,0)}s.blitFramebuffer(0,0,te,re,0,0,te,re,de,s.NEAREST),c===!0&&(oe.length=0,le.length=0,oe.push(s.COLOR_ATTACHMENT0+Le),z.depthBuffer&&z.resolveDepthBuffer===!1&&(oe.push(ue),le.push(ue),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,le)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),_e)for(let Le=0;Le<N.length;Le++){t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,ve.__webglColorRenderbuffer[Le]);let Re=n.get(N[Le]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,Re,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&c){let N=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[N])}}}function J(z){return Math.min(i.maxSamples,z.samples)}function ie(z){let N=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function Q(z){let N=o.render.frame;h.get(z)!==N&&(h.set(z,N),z.update())}function se(z,N){let te=z.colorSpace,re=z.format,de=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||te!==Pt&&te!==An&&(rt.getTransfer(te)===gt?(re!==on||de!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),N}function pe(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=$,this.resetTextureUnits=H,this.setTexture2D=q,this.setTexture2DArray=Z,this.setTexture3D=E,this.setTextureCube=x,this.rebindTextures=ne,this.setupRenderTarget=W,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=V,this.useMultisampledRTT=ie}function Ux(s,e){function t(n,i=An){let r,o=rt.getTransfer(i);if(n===En)return s.UNSIGNED_BYTE;if(n===Za)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Hl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Gl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===kl)return s.BYTE;if(n===Vl)return s.SHORT;if(n===rr)return s.UNSIGNED_SHORT;if(n===Ya)return s.INT;if(n===ni)return s.UNSIGNED_INT;if(n===Zt)return s.FLOAT;if(n===rn)return s.HALF_FLOAT;if(n===Wl)return s.ALPHA;if(n===Xl)return s.RGB;if(n===on)return s.RGBA;if(n===Gs)return s.DEPTH_COMPONENT;if(n===ar)return s.DEPTH_STENCIL;if(n===Wi)return s.RED;if(n===Ka)return s.RED_INTEGER;if(n===ql)return s.RG;if(n===$a)return s.RG_INTEGER;if(n===Ja)return s.RGBA_INTEGER;if(n===Mo||n===bo||n===So||n===To)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===ec||n===tc||n===nc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ic||n===sc)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===oc||n===ac||n===cc||n===lc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===vc||n===_c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ac)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yc||n===Mc||n===bc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yc)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sc||n===Tc||n===wc||n===Ec)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xt({vertexShader:Nx,fragmentShader:Fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xh=class extends xi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,v=typeof XRWebGLBinding<"u",g=new gh,p={},b=t.getContextAttributes(),S=null,T=null,D=[],k=[],F=new Ce,O=null,A=new Ct;A.viewport=new tt;let R=new Ct;R.viewport=new tt;let B=[A,R],H=new Na,$=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let I=D[U];return I===void 0&&(I=new Zs,D[U]=I),I.getTargetRaySpace()},this.getControllerGrip=function(U){let I=D[U];return I===void 0&&(I=new Zs,D[U]=I),I.getGripSpace()},this.getHand=function(U){let I=D[U];return I===void 0&&(I=new Zs,D[U]=I),I.getHandSpace()};function q(U){let I=k.indexOf(U.inputSource);if(I===-1)return;let V=D[I];V!==void 0&&(V.update(U.inputSource,U.frame,l||o),V.dispatchEvent({type:U.type,data:U.inputSource}))}function Z(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",Z),i.removeEventListener("inputsourceschange",E);for(let U=0;U<D.length;U++){let I=k[U];I!==null&&(k[U]=null,D[U].disconnect(I))}$=null,j=null,g.reset();for(let U in p)delete p[U];e.setRenderTarget(S),d=null,f=null,u=null,i=null,T=null,C.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(U){if(i=U,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",Z),i.addEventListener("inputsourceschange",E),b.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(F),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let V=null,X=null,G=null;b.depth&&(G=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,V=b.stencil?ar:Gs,X=b.stencil?or:ni);let Y={colorFormat:t.RGBA8,depthFormat:G,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Y),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new ln(f.textureWidth,f.textureHeight,{format:on,type:En,depthTexture:new cs(f.textureWidth,f.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let V={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,V),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new ln(d.framebufferWidth,d.framebufferHeight,{format:on,type:En,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),C.setContext(i),C.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function E(U){for(let I=0;I<U.removed.length;I++){let V=U.removed[I],X=k.indexOf(V);X>=0&&(k[X]=null,D[X].disconnect(V))}for(let I=0;I<U.added.length;I++){let V=U.added[I],X=k.indexOf(V);if(X===-1){for(let Y=0;Y<D.length;Y++)if(Y>=k.length){k.push(V),X=Y;break}else if(k[Y]===null){k[Y]=V,X=Y;break}if(X===-1)break}let G=D[X];G&&G.connect(V)}}let x=new ae,w=new ae;function y(U,I,V){x.setFromMatrixPosition(I.matrixWorld),w.setFromMatrixPosition(V.matrixWorld);let X=x.distanceTo(w),G=I.projectionMatrix.elements,Y=V.projectionMatrix.elements,ne=G[14]/(G[10]-1),W=G[14]/(G[10]+1),K=(G[9]+1)/G[5],oe=(G[9]-1)/G[5],le=(G[8]-1)/G[0],fe=(Y[8]+1)/Y[0],J=ne*le,ie=ne*fe,Q=X/(-le+fe),se=Q*-le;if(I.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(se),U.translateZ(Q),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),G[10]===-1)U.projectionMatrix.copy(I.projectionMatrix),U.projectionMatrixInverse.copy(I.projectionMatrixInverse);else{let pe=ne+Q,z=W+Q,N=J-se,te=ie+(X-se),re=K*W/z*pe,de=oe*W/z*pe;U.projectionMatrix.makePerspective(N,te,re,de,pe,z),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function _(U,I){I===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(I.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(i===null)return;let I=U.near,V=U.far;g.texture!==null&&(g.depthNear>0&&(I=g.depthNear),g.depthFar>0&&(V=g.depthFar)),H.near=R.near=A.near=I,H.far=R.far=A.far=V,($!==H.near||j!==H.far)&&(i.updateRenderState({depthNear:H.near,depthFar:H.far}),$=H.near,j=H.far),H.layers.mask=U.layers.mask|6,A.layers.mask=H.layers.mask&3,R.layers.mask=H.layers.mask&5;let X=U.parent,G=H.cameras;_(H,X);for(let Y=0;Y<G.length;Y++)_(G[Y],X);G.length===2?y(H,A,R):H.projectionMatrix.copy(A.projectionMatrix),M(U,H,X)};function M(U,I,V){V===null?U.matrix.copy(I.matrixWorld):(U.matrix.copy(V.matrixWorld),U.matrix.invert(),U.matrix.multiply(I.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(I.projectionMatrix),U.projectionMatrixInverse.copy(I.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=ss*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(U){c=U,f!==null&&(f.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)},this.getCameraTexture=function(U){return p[U]};let L=null;function P(U,I){if(h=I.getViewerPose(l||o),m=I,h!==null){let V=h.views;d!==null&&(e.setRenderTargetFramebuffer(T,d.framebuffer),e.setRenderTarget(T));let X=!1;V.length!==H.cameras.length&&(H.cameras.length=0,X=!0);for(let W=0;W<V.length;W++){let K=V[W],oe=null;if(d!==null)oe=d.getViewport(K);else{let fe=u.getViewSubImage(f,K);oe=fe.viewport,W===0&&(e.setRenderTargetTextures(T,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(T))}let le=B[W];le===void 0&&(le=new Ct,le.layers.enable(W),le.viewport=new tt,B[W]=le),le.matrix.fromArray(K.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(K.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(oe.x,oe.y,oe.width,oe.height),W===0&&(H.matrix.copy(le.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),X===!0&&H.cameras.push(le)}let G=i.enabledFeatures;if(G&&G.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let W=u.getDepthInformation(V[0]);W&&W.isValid&&W.texture&&g.init(W,i.renderState)}if(G&&G.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let W=0;W<V.length;W++){let K=V[W].camera;if(K){let oe=p[K];oe||(oe=new Kr,p[K]=oe);let le=u.getCameraImage(K);oe.sourceTexture=le}}}}for(let V=0;V<D.length;V++){let X=k[V],G=D[V];X!==null&&G!==void 0&&G.update(X,I,l||o)}L&&L(U,I),I.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:I}),m=null}let C=new vd;C.setAnimationLoop(P),this.setAnimationLoop=function(U){L=U},this.dispose=function(){}}},_s=new bn,Ox=new Ve;function Bx(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Ql(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,b,S,T){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,T)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,b,S):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ut&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ut&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),S=b.envMap,T=b.envMapRotation;S&&(g.envMap.value=S,_s.copy(T),_s.x*=-1,_s.y*=-1,_s.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),g.envMapRotation.value.setFromMatrix4(Ox.makeRotationFromEuler(_s)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ut&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function zx(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,S){let T=S.program;n.uniformBlockBinding(b,T)}function l(b,S){let T=i[b.id];T===void 0&&(m(b),T=h(b),i[b.id]=T,b.addEventListener("dispose",g));let D=S.program;n.updateUBOMapping(b,D);let k=e.render.frame;r[b.id]!==k&&(f(b),r[b.id]=k)}function h(b){let S=u();b.__bindingPointIndex=S;let T=s.createBuffer(),D=b.__size,k=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,D,k),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,T),T}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let S=i[b.id],T=b.uniforms,D=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let k=0,F=T.length;k<F;k++){let O=Array.isArray(T[k])?T[k]:[T[k]];for(let A=0,R=O.length;A<R;A++){let B=O[A];if(d(B,k,A,D)===!0){let H=B.__offset,$=Array.isArray(B.value)?B.value:[B.value],j=0;for(let q=0;q<$.length;q++){let Z=$[q],E=v(Z);typeof Z=="number"||typeof Z=="boolean"?(B.__data[0]=Z,s.bufferSubData(s.UNIFORM_BUFFER,H+j,B.__data)):Z.isMatrix3?(B.__data[0]=Z.elements[0],B.__data[1]=Z.elements[1],B.__data[2]=Z.elements[2],B.__data[3]=0,B.__data[4]=Z.elements[3],B.__data[5]=Z.elements[4],B.__data[6]=Z.elements[5],B.__data[7]=0,B.__data[8]=Z.elements[6],B.__data[9]=Z.elements[7],B.__data[10]=Z.elements[8],B.__data[11]=0):(Z.toArray(B.__data,j),j+=E.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,B.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(b,S,T,D){let k=b.value,F=S+"_"+T;if(D[F]===void 0)return typeof k=="number"||typeof k=="boolean"?D[F]=k:D[F]=k.clone(),!0;{let O=D[F];if(typeof k=="number"||typeof k=="boolean"){if(O!==k)return D[F]=k,!0}else if(O.equals(k)===!1)return O.copy(k),!0}return!1}function m(b){let S=b.uniforms,T=0,D=16;for(let F=0,O=S.length;F<O;F++){let A=Array.isArray(S[F])?S[F]:[S[F]];for(let R=0,B=A.length;R<B;R++){let H=A[R],$=Array.isArray(H.value)?H.value:[H.value];for(let j=0,q=$.length;j<q;j++){let Z=$[j],E=v(Z),x=T%D,w=x%E.boundary,y=x+w;T+=w,y!==0&&D-y<E.storage&&(T+=D-y),H.__data=new Float32Array(E.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=T,T+=E.storage}}}let k=T%D;return k>0&&(T+=D-k),b.__size=T,b.__cache={},this}function v(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function g(b){let S=b.target;S.removeEventListener("dispose",g);let T=o.indexOf(S.__bindingPointIndex);o.splice(T,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function p(){for(let b in i)s.deleteBuffer(i[b]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Pc=class{constructor(e={}){let{canvas:t=kf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,b=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1;this._outputColorSpace=lt;let k=0,F=0,O=null,A=-1,R=null,B=new tt,H=new tt,$=null,j=new Ue(0),q=0,Z=t.width,E=t.height,x=1,w=null,y=null,_=new tt(0,0,Z,E),M=new tt(0,0,Z,E),L=!1,P=new Ks,C=!1,U=!1,I=new Ve,V=new ae,X=new tt,G={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Y=!1;function ne(){return O===null?x:1}let W=n;function K(ee,ge){return t.getContext(ee,ge)}try{let ee={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),W===null){let ge="webgl2";if(W=K(ge,ee),W===null)throw K(ge)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(ee){throw console.error("THREE.WebGLRenderer: "+ee.message),ee}let oe,le,fe,J,ie,Q,se,pe,z,N,te,re,de,ue,ve,_e,Ee,Le,Re,De,He,he,me,we;function ce(){oe=new i2(W),oe.init(),he=new Ux(W,oe),le=new Kg(W,oe,e,he),fe=new Lx(W,oe),le.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),J=new o2(W),ie=new _x,Q=new Dx(W,oe,fe,ie,le,he,J),se=new Jg(T),pe=new n2(T),z=new f0(W),me=new Zg(W,z),N=new s2(W,z,J,me),te=new c2(W,N,z,J),Re=new a2(W,le,Q),_e=new $g(ie),re=new vx(T,se,pe,oe,le,me,_e),de=new Bx(T,ie),ue=new Mx,ve=new Ax(oe),Le=new Yg(T,se,pe,fe,te,d,c),Ee=new Ix(T,te,le),we=new zx(W,J,le,fe),De=new jg(W,oe,J),He=new r2(W,oe,J),J.programs=re.programs,T.capabilities=le,T.extensions=oe,T.properties=ie,T.renderLists=ue,T.shadowMap=Ee,T.state=fe,T.info=J}ce();let ye=new xh(T,W);this.xr=ye,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let ee=oe.get("WEBGL_lose_context");ee&&ee.loseContext()},this.forceContextRestore=function(){let ee=oe.get("WEBGL_lose_context");ee&&ee.restoreContext()},this.getPixelRatio=function(){return x},this.setPixelRatio=function(ee){ee!==void 0&&(x=ee,this.setSize(Z,E,!1))},this.getSize=function(ee){return ee.set(Z,E)},this.setSize=function(ee,ge,Me=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=ee,E=ge,t.width=Math.floor(ee*x),t.height=Math.floor(ge*x),Me===!0&&(t.style.width=ee+"px",t.style.height=ge+"px"),this.setViewport(0,0,ee,ge)},this.getDrawingBufferSize=function(ee){return ee.set(Z*x,E*x).floor()},this.setDrawingBufferSize=function(ee,ge,Me){Z=ee,E=ge,x=Me,t.width=Math.floor(ee*Me),t.height=Math.floor(ge*Me),this.setViewport(0,0,ee,ge)},this.getCurrentViewport=function(ee){return ee.copy(B)},this.getViewport=function(ee){return ee.copy(_)},this.setViewport=function(ee,ge,Me,be){ee.isVector4?_.set(ee.x,ee.y,ee.z,ee.w):_.set(ee,ge,Me,be),fe.viewport(B.copy(_).multiplyScalar(x).round())},this.getScissor=function(ee){return ee.copy(M)},this.setScissor=function(ee,ge,Me,be){ee.isVector4?M.set(ee.x,ee.y,ee.z,ee.w):M.set(ee,ge,Me,be),fe.scissor(H.copy(M).multiplyScalar(x).round())},this.getScissorTest=function(){return L},this.setScissorTest=function(ee){fe.setScissorTest(L=ee)},this.setOpaqueSort=function(ee){w=ee},this.setTransparentSort=function(ee){y=ee},this.getClearColor=function(ee){return ee.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(ee=!0,ge=!0,Me=!0){let be=0;if(ee){let xe=!1;if(O!==null){let Ie=O.texture.format;xe=Ie===Ja||Ie===$a||Ie===Ka}if(xe){let Ie=O.texture.type,Oe=Ie===En||Ie===ni||Ie===rr||Ie===or||Ie===Za||Ie===ja,ke=Le.getClearColor(),Be=Le.getClearAlpha(),qe=ke.r,Ze=ke.g,We=ke.b;Oe?(m[0]=qe,m[1]=Ze,m[2]=We,m[3]=Be,W.clearBufferuiv(W.COLOR,0,m)):(v[0]=qe,v[1]=Ze,v[2]=We,v[3]=Be,W.clearBufferiv(W.COLOR,0,v))}else be|=W.COLOR_BUFFER_BIT}ge&&(be|=W.DEPTH_BUFFER_BIT),Me&&(be|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(be)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Le.dispose(),ue.dispose(),ve.dispose(),ie.dispose(),se.dispose(),pe.dispose(),te.dispose(),me.dispose(),we.dispose(),re.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",gn),ye.removeEventListener("sessionend",ws),vt.stop()};function Se(ee){ee.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let ee=J.autoReset,ge=Ee.enabled,Me=Ee.autoUpdate,be=Ee.needsUpdate,xe=Ee.type;ce(),J.autoReset=ee,Ee.enabled=ge,Ee.autoUpdate=Me,Ee.needsUpdate=be,Ee.type=xe}function Ae(ee){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",ee.statusMessage)}function Te(ee){let ge=ee.target;ge.removeEventListener("dispose",Te),Fe(ge)}function Fe(ee){Ge(ee),ie.remove(ee)}function Ge(ee){let ge=ie.get(ee).programs;ge!==void 0&&(ge.forEach(function(Me){re.releaseProgram(Me)}),ee.isShaderMaterial&&re.releaseShaderCache(ee))}this.renderBufferDirect=function(ee,ge,Me,be,xe,Ie){ge===null&&(ge=G);let Oe=xe.isMesh&&xe.matrixWorld.determinant()<0,ke=Ip(ee,ge,Me,be,xe);fe.setMaterial(be,Oe);let Be=Me.index,qe=1;if(be.wireframe===!0){if(Be=N.getWireframeAttribute(Me),Be===void 0)return;qe=2}let Ze=Me.drawRange,We=Me.attributes.position,st=Ze.start*qe,_t=(Ze.start+Ze.count)*qe;Ie!==null&&(st=Math.max(st,Ie.start*qe),_t=Math.min(_t,(Ie.start+Ie.count)*qe)),Be!==null?(st=Math.max(st,0),_t=Math.min(_t,Be.count)):We!=null&&(st=Math.max(st,0),_t=Math.min(_t,We.count));let Rt=_t-st;if(Rt<0||Rt===1/0)return;me.setup(xe,be,ke,Me,Be);let St,Mt=De;if(Be!==null&&(St=z.get(Be),Mt=He,Mt.setIndex(St)),xe.isMesh)be.wireframe===!0?(fe.setLineWidth(be.wireframeLinewidth*ne()),Mt.setMode(W.LINES)):Mt.setMode(W.TRIANGLES);else if(xe.isLine){let Xe=be.linewidth;Xe===void 0&&(Xe=1),fe.setLineWidth(Xe*ne()),xe.isLineSegments?Mt.setMode(W.LINES):xe.isLineLoop?Mt.setMode(W.LINE_LOOP):Mt.setMode(W.LINE_STRIP)}else xe.isPoints?Mt.setMode(W.POINTS):xe.isSprite&&Mt.setMode(W.TRIANGLES);if(xe.isBatchedMesh)if(xe._multiDrawInstances!==null)Xs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(xe._multiDrawStarts,xe._multiDrawCounts,xe._multiDrawCount,xe._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))Mt.renderMultiDraw(xe._multiDrawStarts,xe._multiDrawCounts,xe._multiDrawCount);else{let Xe=xe._multiDrawStarts,wt=xe._multiDrawCounts,ct=xe._multiDrawCount,xn=Be?z.get(Be).bytesPerElement:1,Es=ie.get(be).currentProgram.getUniforms();for(let vn=0;vn<ct;vn++)Es.setValue(W,"_gl_DrawID",vn),Mt.render(Xe[vn]/xn,wt[vn])}else if(xe.isInstancedMesh)Mt.renderInstances(st,Rt,xe.count);else if(Me.isInstancedBufferGeometry){let Xe=Me._maxInstanceCount!==void 0?Me._maxInstanceCount:1/0,wt=Math.min(Me.instanceCount,Xe);Mt.renderInstances(st,Rt,wt)}else Mt.render(st,Rt)};function nt(ee,ge,Me){ee.transparent===!0&&ee.side===pt&&ee.forceSinglePass===!1?(ee.side=Ut,ee.needsUpdate=!0,Fo(ee,ge,Me),ee.side=Mn,ee.needsUpdate=!0,Fo(ee,ge,Me),ee.side=pt):Fo(ee,ge,Me)}this.compile=function(ee,ge,Me=null){Me===null&&(Me=ee),p=ve.get(Me),p.init(ge),S.push(p),Me.traverseVisible(function(xe){xe.isLight&&xe.layers.test(ge.layers)&&(p.pushLight(xe),xe.castShadow&&p.pushShadow(xe))}),ee!==Me&&ee.traverseVisible(function(xe){xe.isLight&&xe.layers.test(ge.layers)&&(p.pushLight(xe),xe.castShadow&&p.pushShadow(xe))}),p.setupLights();let be=new Set;return ee.traverse(function(xe){if(!(xe.isMesh||xe.isPoints||xe.isLine||xe.isSprite))return;let Ie=xe.material;if(Ie)if(Array.isArray(Ie))for(let Oe=0;Oe<Ie.length;Oe++){let ke=Ie[Oe];nt(ke,Me,xe),be.add(ke)}else nt(Ie,Me,xe),be.add(Ie)}),p=S.pop(),be},this.compileAsync=function(ee,ge,Me=null){let be=this.compile(ee,ge,Me);return new Promise(xe=>{function Ie(){if(be.forEach(function(Oe){ie.get(Oe).currentProgram.isReady()&&be.delete(Oe)}),be.size===0){xe(ee);return}setTimeout(Ie,10)}oe.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let ot=null;function Pn(ee){ot&&ot(ee)}function gn(){vt.stop()}function ws(){vt.start()}let vt=new vd;vt.setAnimationLoop(Pn),typeof self<"u"&&vt.setContext(self),this.setAnimationLoop=function(ee){ot=ee,ye.setAnimationLoop(ee),ee===null?vt.stop():vt.start()},ye.addEventListener("sessionstart",gn),ye.addEventListener("sessionend",ws),this.render=function(ee,ge){if(ge!==void 0&&ge.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),ge.parent===null&&ge.matrixWorldAutoUpdate===!0&&ge.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(ge),ge=ye.getCamera()),ee.isScene===!0&&ee.onBeforeRender(T,ee,ge,O),p=ve.get(ee,S.length),p.init(ge),S.push(p),I.multiplyMatrices(ge.projectionMatrix,ge.matrixWorldInverse),P.setFromProjectionMatrix(I,Hn,ge.reversedDepth),U=this.localClippingEnabled,C=_e.init(this.clippingPlanes,U),g=ue.get(ee,b.length),g.init(),b.push(g),ye.enabled===!0&&ye.isPresenting===!0){let Ie=T.xr.getDepthSensingMesh();Ie!==null&&ci(Ie,ge,-1/0,T.sortObjects)}ci(ee,ge,0,T.sortObjects),g.finish(),T.sortObjects===!0&&g.sort(w,y),Y=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Y&&Le.addToRenderList(g,ee),this.info.render.frame++,C===!0&&_e.beginShadows();let Me=p.state.shadowsArray;Ee.render(Me,ee,ge),C===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let be=g.opaque,xe=g.transmissive;if(p.setupLights(),ge.isArrayCamera){let Ie=ge.cameras;if(xe.length>0)for(let Oe=0,ke=Ie.length;Oe<ke;Oe++){let Be=Ie[Oe];Tr(be,xe,ee,Be)}Y&&Le.render(ee);for(let Oe=0,ke=Ie.length;Oe<ke;Oe++){let Be=Ie[Oe];Uo(g,ee,Be,Be.viewport)}}else xe.length>0&&Tr(be,xe,ee,ge),Y&&Le.render(ee),Uo(g,ee,ge);O!==null&&F===0&&(Q.updateMultisampleRenderTarget(O),Q.updateRenderTargetMipmap(O)),ee.isScene===!0&&ee.onAfterRender(T,ee,ge),me.resetDefaultState(),A=-1,R=null,S.pop(),S.length>0?(p=S[S.length-1],C===!0&&_e.setGlobalState(T.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function ci(ee,ge,Me,be){if(ee.visible===!1)return;if(ee.layers.test(ge.layers)){if(ee.isGroup)Me=ee.renderOrder;else if(ee.isLOD)ee.autoUpdate===!0&&ee.update(ge);else if(ee.isLight)p.pushLight(ee),ee.castShadow&&p.pushShadow(ee);else if(ee.isSprite){if(!ee.frustumCulled||P.intersectsSprite(ee)){be&&X.setFromMatrixPosition(ee.matrixWorld).applyMatrix4(I);let Oe=te.update(ee),ke=ee.material;ke.visible&&g.push(ee,Oe,ke,Me,X.z,null)}}else if((ee.isMesh||ee.isLine||ee.isPoints)&&(!ee.frustumCulled||P.intersectsObject(ee))){let Oe=te.update(ee),ke=ee.material;if(be&&(ee.boundingSphere!==void 0?(ee.boundingSphere===null&&ee.computeBoundingSphere(),X.copy(ee.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),X.copy(Oe.boundingSphere.center)),X.applyMatrix4(ee.matrixWorld).applyMatrix4(I)),Array.isArray(ke)){let Be=Oe.groups;for(let qe=0,Ze=Be.length;qe<Ze;qe++){let We=Be[qe],st=ke[We.materialIndex];st&&st.visible&&g.push(ee,Oe,st,Me,X.z,We)}}else ke.visible&&g.push(ee,Oe,ke,Me,X.z,null)}}let Ie=ee.children;for(let Oe=0,ke=Ie.length;Oe<ke;Oe++)ci(Ie[Oe],ge,Me,be)}function Uo(ee,ge,Me,be){let xe=ee.opaque,Ie=ee.transmissive,Oe=ee.transparent;p.setupLightsView(Me),C===!0&&_e.setGlobalState(T.clippingPlanes,Me),be&&fe.viewport(B.copy(be)),xe.length>0&&Ii(xe,ge,Me),Ie.length>0&&Ii(Ie,ge,Me),Oe.length>0&&Ii(Oe,ge,Me),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Tr(ee,ge,Me,be){if((Me.isScene===!0?Me.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[be.id]===void 0&&(p.state.transmissionRenderTarget[be.id]=new ln(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?rn:En,minFilter:Vt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let Ie=p.state.transmissionRenderTarget[be.id],Oe=be.viewport||B;Ie.setSize(Oe.z*T.transmissionResolutionScale,Oe.w*T.transmissionResolutionScale);let ke=T.getRenderTarget(),Be=T.getActiveCubeFace(),qe=T.getActiveMipmapLevel();T.setRenderTarget(Ie),T.getClearColor(j),q=T.getClearAlpha(),q<1&&T.setClearColor(16777215,.5),T.clear(),Y&&Le.render(Me);let Ze=T.toneMapping;T.toneMapping=wi;let We=be.viewport;if(be.viewport!==void 0&&(be.viewport=void 0),p.setupLightsView(be),C===!0&&_e.setGlobalState(T.clippingPlanes,be),Ii(ee,Me,be),Q.updateMultisampleRenderTarget(Ie),Q.updateRenderTargetMipmap(Ie),oe.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let _t=0,Rt=ge.length;_t<Rt;_t++){let St=ge[_t],Mt=St.object,Xe=St.geometry,wt=St.material,ct=St.group;if(wt.side===pt&&Mt.layers.test(be.layers)){let xn=wt.side;wt.side=Ut,wt.needsUpdate=!0,No(Mt,Me,be,Xe,wt,ct),wt.side=xn,wt.needsUpdate=!0,st=!0}}st===!0&&(Q.updateMultisampleRenderTarget(Ie),Q.updateRenderTargetMipmap(Ie))}T.setRenderTarget(ke,Be,qe),T.setClearColor(j,q),We!==void 0&&(be.viewport=We),T.toneMapping=Ze}function Ii(ee,ge,Me){let be=ge.isScene===!0?ge.overrideMaterial:null;for(let xe=0,Ie=ee.length;xe<Ie;xe++){let Oe=ee[xe],ke=Oe.object,Be=Oe.geometry,qe=Oe.group,Ze=Oe.material;Ze.allowOverride===!0&&be!==null&&(Ze=be),ke.layers.test(Me.layers)&&No(ke,ge,Me,Be,Ze,qe)}}function No(ee,ge,Me,be,xe,Ie){ee.onBeforeRender(T,ge,Me,be,xe,Ie),ee.modelViewMatrix.multiplyMatrices(Me.matrixWorldInverse,ee.matrixWorld),ee.normalMatrix.getNormalMatrix(ee.modelViewMatrix),xe.onBeforeRender(T,ge,Me,be,ee,Ie),xe.transparent===!0&&xe.side===pt&&xe.forceSinglePass===!1?(xe.side=Ut,xe.needsUpdate=!0,T.renderBufferDirect(Me,ge,be,xe,ee,Ie),xe.side=Mn,xe.needsUpdate=!0,T.renderBufferDirect(Me,ge,be,xe,ee,Ie),xe.side=pt):T.renderBufferDirect(Me,ge,be,xe,ee,Ie),ee.onAfterRender(T,ge,Me,be,xe,Ie)}function Fo(ee,ge,Me){ge.isScene!==!0&&(ge=G);let be=ie.get(ee),xe=p.state.lights,Ie=p.state.shadowsArray,Oe=xe.state.version,ke=re.getParameters(ee,xe.state,Ie,ge,Me),Be=re.getProgramCacheKey(ke),qe=be.programs;be.environment=ee.isMeshStandardMaterial?ge.environment:null,be.fog=ge.fog,be.envMap=(ee.isMeshStandardMaterial?pe:se).get(ee.envMap||be.environment),be.envMapRotation=be.environment!==null&&ee.envMap===null?ge.environmentRotation:ee.envMapRotation,qe===void 0&&(ee.addEventListener("dispose",Te),qe=new Map,be.programs=qe);let Ze=qe.get(Be);if(Ze!==void 0){if(be.currentProgram===Ze&&be.lightsStateVersion===Oe)return lu(ee,ke),Ze}else ke.uniforms=re.getUniforms(ee),ee.onBeforeCompile(ke,T),Ze=re.acquireProgram(ke,Be),qe.set(Be,Ze),be.uniforms=ke.uniforms;let We=be.uniforms;return(!ee.isShaderMaterial&&!ee.isRawShaderMaterial||ee.clipping===!0)&&(We.clippingPlanes=_e.uniform),lu(ee,ke),be.needsLights=Lp(ee),be.lightsStateVersion=Oe,be.needsLights&&(We.ambientLightColor.value=xe.state.ambient,We.lightProbe.value=xe.state.probe,We.directionalLights.value=xe.state.directional,We.directionalLightShadows.value=xe.state.directionalShadow,We.spotLights.value=xe.state.spot,We.spotLightShadows.value=xe.state.spotShadow,We.rectAreaLights.value=xe.state.rectArea,We.ltc_1.value=xe.state.rectAreaLTC1,We.ltc_2.value=xe.state.rectAreaLTC2,We.pointLights.value=xe.state.point,We.pointLightShadows.value=xe.state.pointShadow,We.hemisphereLights.value=xe.state.hemi,We.directionalShadowMap.value=xe.state.directionalShadowMap,We.directionalShadowMatrix.value=xe.state.directionalShadowMatrix,We.spotShadowMap.value=xe.state.spotShadowMap,We.spotLightMatrix.value=xe.state.spotLightMatrix,We.spotLightMap.value=xe.state.spotLightMap,We.pointShadowMap.value=xe.state.pointShadowMap,We.pointShadowMatrix.value=xe.state.pointShadowMatrix),be.currentProgram=Ze,be.uniformsList=null,Ze}function cu(ee){if(ee.uniformsList===null){let ge=ee.currentProgram.getUniforms();ee.uniformsList=ur.seqWithValue(ge.seq,ee.uniforms)}return ee.uniformsList}function lu(ee,ge){let Me=ie.get(ee);Me.outputColorSpace=ge.outputColorSpace,Me.batching=ge.batching,Me.batchingColor=ge.batchingColor,Me.instancing=ge.instancing,Me.instancingColor=ge.instancingColor,Me.instancingMorph=ge.instancingMorph,Me.skinning=ge.skinning,Me.morphTargets=ge.morphTargets,Me.morphNormals=ge.morphNormals,Me.morphColors=ge.morphColors,Me.morphTargetsCount=ge.morphTargetsCount,Me.numClippingPlanes=ge.numClippingPlanes,Me.numIntersection=ge.numClipIntersection,Me.vertexAlphas=ge.vertexAlphas,Me.vertexTangents=ge.vertexTangents,Me.toneMapping=ge.toneMapping}function Ip(ee,ge,Me,be,xe){ge.isScene!==!0&&(ge=G),Q.resetTextureUnits();let Ie=ge.fog,Oe=be.isMeshStandardMaterial?ge.environment:null,ke=O===null?T.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Pt,Be=(be.isMeshStandardMaterial?pe:se).get(be.envMap||Oe),qe=be.vertexColors===!0&&!!Me.attributes.color&&Me.attributes.color.itemSize===4,Ze=!!Me.attributes.tangent&&(!!be.normalMap||be.anisotropy>0),We=!!Me.morphAttributes.position,st=!!Me.morphAttributes.normal,_t=!!Me.morphAttributes.color,Rt=wi;be.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Rt=T.toneMapping);let St=Me.morphAttributes.position||Me.morphAttributes.normal||Me.morphAttributes.color,Mt=St!==void 0?St.length:0,Xe=ie.get(be),wt=p.state.lights;if(C===!0&&(U===!0||ee!==R)){let Jt=ee===R&&be.id===A;_e.setState(be,ee,Jt)}let ct=!1;be.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==wt.state.version||Xe.outputColorSpace!==ke||xe.isBatchedMesh&&Xe.batching===!1||!xe.isBatchedMesh&&Xe.batching===!0||xe.isBatchedMesh&&Xe.batchingColor===!0&&xe.colorTexture===null||xe.isBatchedMesh&&Xe.batchingColor===!1&&xe.colorTexture!==null||xe.isInstancedMesh&&Xe.instancing===!1||!xe.isInstancedMesh&&Xe.instancing===!0||xe.isSkinnedMesh&&Xe.skinning===!1||!xe.isSkinnedMesh&&Xe.skinning===!0||xe.isInstancedMesh&&Xe.instancingColor===!0&&xe.instanceColor===null||xe.isInstancedMesh&&Xe.instancingColor===!1&&xe.instanceColor!==null||xe.isInstancedMesh&&Xe.instancingMorph===!0&&xe.morphTexture===null||xe.isInstancedMesh&&Xe.instancingMorph===!1&&xe.morphTexture!==null||Xe.envMap!==Be||be.fog===!0&&Xe.fog!==Ie||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==_e.numPlanes||Xe.numIntersection!==_e.numIntersection)||Xe.vertexAlphas!==qe||Xe.vertexTangents!==Ze||Xe.morphTargets!==We||Xe.morphNormals!==st||Xe.morphColors!==_t||Xe.toneMapping!==Rt||Xe.morphTargetsCount!==Mt)&&(ct=!0):(ct=!0,Xe.__version=be.version);let xn=Xe.currentProgram;ct===!0&&(xn=Fo(be,ge,xe));let Es=!1,vn=!1,wr=!1,Et=xn.getUniforms(),Ln=Xe.uniforms;if(fe.useProgram(xn.program)&&(Es=!0,vn=!0,wr=!0),be.id!==A&&(A=be.id,vn=!0),Es||R!==ee){fe.buffers.depth.getReversed()&&ee.reversedDepth!==!0&&(ee._reversedDepth=!0,ee.updateProjectionMatrix()),Et.setValue(W,"projectionMatrix",ee.projectionMatrix),Et.setValue(W,"viewMatrix",ee.matrixWorldInverse);let an=Et.map.cameraPosition;an!==void 0&&an.setValue(W,V.setFromMatrixPosition(ee.matrixWorld)),le.logarithmicDepthBuffer&&Et.setValue(W,"logDepthBufFC",2/(Math.log(ee.far+1)/Math.LN2)),(be.isMeshPhongMaterial||be.isMeshToonMaterial||be.isMeshLambertMaterial||be.isMeshBasicMaterial||be.isMeshStandardMaterial||be.isShaderMaterial)&&Et.setValue(W,"isOrthographic",ee.isOrthographicCamera===!0),R!==ee&&(R=ee,vn=!0,wr=!0)}if(xe.isSkinnedMesh){Et.setOptional(W,xe,"bindMatrix"),Et.setOptional(W,xe,"bindMatrixInverse");let Jt=xe.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Et.setValue(W,"boneTexture",Jt.boneTexture,Q))}xe.isBatchedMesh&&(Et.setOptional(W,xe,"batchingTexture"),Et.setValue(W,"batchingTexture",xe._matricesTexture,Q),Et.setOptional(W,xe,"batchingIdTexture"),Et.setValue(W,"batchingIdTexture",xe._indirectTexture,Q),Et.setOptional(W,xe,"batchingColorTexture"),xe._colorsTexture!==null&&Et.setValue(W,"batchingColorTexture",xe._colorsTexture,Q));let Dn=Me.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&Re.update(xe,Me,xn),(vn||Xe.receiveShadow!==xe.receiveShadow)&&(Xe.receiveShadow=xe.receiveShadow,Et.setValue(W,"receiveShadow",xe.receiveShadow)),be.isMeshGouraudMaterial&&be.envMap!==null&&(Ln.envMap.value=Be,Ln.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),be.isMeshStandardMaterial&&be.envMap===null&&ge.environment!==null&&(Ln.envMapIntensity.value=ge.environmentIntensity),vn&&(Et.setValue(W,"toneMappingExposure",T.toneMappingExposure),Xe.needsLights&&Pp(Ln,wr),Ie&&be.fog===!0&&de.refreshFogUniforms(Ln,Ie),de.refreshMaterialUniforms(Ln,be,x,E,p.state.transmissionRenderTarget[ee.id]),ur.upload(W,cu(Xe),Ln,Q)),be.isShaderMaterial&&be.uniformsNeedUpdate===!0&&(ur.upload(W,cu(Xe),Ln,Q),be.uniformsNeedUpdate=!1),be.isSpriteMaterial&&Et.setValue(W,"center",xe.center),Et.setValue(W,"modelViewMatrix",xe.modelViewMatrix),Et.setValue(W,"normalMatrix",xe.normalMatrix),Et.setValue(W,"modelMatrix",xe.matrixWorld),be.isShaderMaterial||be.isRawShaderMaterial){let Jt=be.uniformsGroups;for(let an=0,Vc=Jt.length;an<Vc;an++){let Zi=Jt[an];we.update(Zi,xn),we.bind(Zi,xn)}}return xn}function Pp(ee,ge){ee.ambientLightColor.needsUpdate=ge,ee.lightProbe.needsUpdate=ge,ee.directionalLights.needsUpdate=ge,ee.directionalLightShadows.needsUpdate=ge,ee.pointLights.needsUpdate=ge,ee.pointLightShadows.needsUpdate=ge,ee.spotLights.needsUpdate=ge,ee.spotLightShadows.needsUpdate=ge,ee.rectAreaLights.needsUpdate=ge,ee.hemisphereLights.needsUpdate=ge}function Lp(ee){return ee.isMeshLambertMaterial||ee.isMeshToonMaterial||ee.isMeshPhongMaterial||ee.isMeshStandardMaterial||ee.isShadowMaterial||ee.isShaderMaterial&&ee.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(ee,ge,Me){let be=ie.get(ee);be.__autoAllocateDepthBuffer=ee.resolveDepthBuffer===!1,be.__autoAllocateDepthBuffer===!1&&(be.__useRenderToTexture=!1),ie.get(ee.texture).__webglTexture=ge,ie.get(ee.depthTexture).__webglTexture=be.__autoAllocateDepthBuffer?void 0:Me,be.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(ee,ge){let Me=ie.get(ee);Me.__webglFramebuffer=ge,Me.__useDefaultFramebuffer=ge===void 0};let Dp=W.createFramebuffer();this.setRenderTarget=function(ee,ge=0,Me=0){O=ee,k=ge,F=Me;let be=!0,xe=null,Ie=!1,Oe=!1;if(ee){let Be=ie.get(ee);if(Be.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(W.FRAMEBUFFER,null),be=!1;else if(Be.__webglFramebuffer===void 0)Q.setupRenderTarget(ee);else if(Be.__hasExternalTextures)Q.rebindTextures(ee,ie.get(ee.texture).__webglTexture,ie.get(ee.depthTexture).__webglTexture);else if(ee.depthBuffer){let We=ee.depthTexture;if(Be.__boundDepthTexture!==We){if(We!==null&&ie.has(We)&&(ee.width!==We.image.width||ee.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(ee)}}let qe=ee.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Oe=!0);let Ze=ie.get(ee).__webglFramebuffer;ee.isWebGLCubeRenderTarget?(Array.isArray(Ze[ge])?xe=Ze[ge][Me]:xe=Ze[ge],Ie=!0):ee.samples>0&&Q.useMultisampledRTT(ee)===!1?xe=ie.get(ee).__webglMultisampledFramebuffer:Array.isArray(Ze)?xe=Ze[Me]:xe=Ze,B.copy(ee.viewport),H.copy(ee.scissor),$=ee.scissorTest}else B.copy(_).multiplyScalar(x).floor(),H.copy(M).multiplyScalar(x).floor(),$=L;if(Me!==0&&(xe=Dp),fe.bindFramebuffer(W.FRAMEBUFFER,xe)&&be&&fe.drawBuffers(ee,xe),fe.viewport(B),fe.scissor(H),fe.setScissorTest($),Ie){let Be=ie.get(ee.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Be.__webglTexture,Me)}else if(Oe){let Be=ge;for(let qe=0;qe<ee.textures.length;qe++){let Ze=ie.get(ee.textures[qe]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+qe,Ze.__webglTexture,Me,Be)}}else if(ee!==null&&Me!==0){let Be=ie.get(ee.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Be.__webglTexture,Me)}A=-1},this.readRenderTargetPixels=function(ee,ge,Me,be,xe,Ie,Oe,ke=0){if(!(ee&&ee.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=ie.get(ee).__webglFramebuffer;if(ee.isWebGLCubeRenderTarget&&Oe!==void 0&&(Be=Be[Oe]),Be){fe.bindFramebuffer(W.FRAMEBUFFER,Be);try{let qe=ee.textures[ke],Ze=qe.format,We=qe.type;if(!le.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ge>=0&&ge<=ee.width-be&&Me>=0&&Me<=ee.height-xe&&(ee.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+ke),W.readPixels(ge,Me,be,xe,he.convert(Ze),he.convert(We),Ie))}finally{let qe=O!==null?ie.get(O).__webglFramebuffer:null;fe.bindFramebuffer(W.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(ee,ge,Me,be,xe,Ie,Oe,ke=0){if(!(ee&&ee.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=ie.get(ee).__webglFramebuffer;if(ee.isWebGLCubeRenderTarget&&Oe!==void 0&&(Be=Be[Oe]),Be)if(ge>=0&&ge<=ee.width-be&&Me>=0&&Me<=ee.height-xe){fe.bindFramebuffer(W.FRAMEBUFFER,Be);let qe=ee.textures[ke],Ze=qe.format,We=qe.type;if(!le.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,st),W.bufferData(W.PIXEL_PACK_BUFFER,Ie.byteLength,W.STREAM_READ),ee.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+ke),W.readPixels(ge,Me,be,xe,he.convert(Ze),he.convert(We),0);let _t=O!==null?ie.get(O).__webglFramebuffer:null;fe.bindFramebuffer(W.FRAMEBUFFER,_t);let Rt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Vf(W,Rt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,st),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ie),W.deleteBuffer(st),W.deleteSync(Rt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(ee,ge=null,Me=0){let be=Math.pow(2,-Me),xe=Math.floor(ee.image.width*be),Ie=Math.floor(ee.image.height*be),Oe=ge!==null?ge.x:0,ke=ge!==null?ge.y:0;Q.setTexture2D(ee,0),W.copyTexSubImage2D(W.TEXTURE_2D,Me,0,0,Oe,ke,xe,Ie),fe.unbindTexture()};let Up=W.createFramebuffer(),Np=W.createFramebuffer();this.copyTextureToTexture=function(ee,ge,Me=null,be=null,xe=0,Ie=null){Ie===null&&(xe!==0?(Xs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ie=xe,xe=0):Ie=0);let Oe,ke,Be,qe,Ze,We,st,_t,Rt,St=ee.isCompressedTexture?ee.mipmaps[Ie]:ee.image;if(Me!==null)Oe=Me.max.x-Me.min.x,ke=Me.max.y-Me.min.y,Be=Me.isBox3?Me.max.z-Me.min.z:1,qe=Me.min.x,Ze=Me.min.y,We=Me.isBox3?Me.min.z:0;else{let Dn=Math.pow(2,-xe);Oe=Math.floor(St.width*Dn),ke=Math.floor(St.height*Dn),ee.isDataArrayTexture?Be=St.depth:ee.isData3DTexture?Be=Math.floor(St.depth*Dn):Be=1,qe=0,Ze=0,We=0}be!==null?(st=be.x,_t=be.y,Rt=be.z):(st=0,_t=0,Rt=0);let Mt=he.convert(ge.format),Xe=he.convert(ge.type),wt;ge.isData3DTexture?(Q.setTexture3D(ge,0),wt=W.TEXTURE_3D):ge.isDataArrayTexture||ge.isCompressedArrayTexture?(Q.setTexture2DArray(ge,0),wt=W.TEXTURE_2D_ARRAY):(Q.setTexture2D(ge,0),wt=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,ge.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ge.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,ge.unpackAlignment);let ct=W.getParameter(W.UNPACK_ROW_LENGTH),xn=W.getParameter(W.UNPACK_IMAGE_HEIGHT),Es=W.getParameter(W.UNPACK_SKIP_PIXELS),vn=W.getParameter(W.UNPACK_SKIP_ROWS),wr=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,St.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,St.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,qe),W.pixelStorei(W.UNPACK_SKIP_ROWS,Ze),W.pixelStorei(W.UNPACK_SKIP_IMAGES,We);let Et=ee.isDataArrayTexture||ee.isData3DTexture,Ln=ge.isDataArrayTexture||ge.isData3DTexture;if(ee.isDepthTexture){let Dn=ie.get(ee),Jt=ie.get(ge),an=ie.get(Dn.__renderTarget),Vc=ie.get(Jt.__renderTarget);fe.bindFramebuffer(W.READ_FRAMEBUFFER,an.__webglFramebuffer),fe.bindFramebuffer(W.DRAW_FRAMEBUFFER,Vc.__webglFramebuffer);for(let Zi=0;Zi<Be;Zi++)Et&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ie.get(ee).__webglTexture,xe,We+Zi),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ie.get(ge).__webglTexture,Ie,Rt+Zi)),W.blitFramebuffer(qe,Ze,Oe,ke,st,_t,Oe,ke,W.DEPTH_BUFFER_BIT,W.NEAREST);fe.bindFramebuffer(W.READ_FRAMEBUFFER,null),fe.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(xe!==0||ee.isRenderTargetTexture||ie.has(ee)){let Dn=ie.get(ee),Jt=ie.get(ge);fe.bindFramebuffer(W.READ_FRAMEBUFFER,Up),fe.bindFramebuffer(W.DRAW_FRAMEBUFFER,Np);for(let an=0;an<Be;an++)Et?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Dn.__webglTexture,xe,We+an):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Dn.__webglTexture,xe),Ln?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Jt.__webglTexture,Ie,Rt+an):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Jt.__webglTexture,Ie),xe!==0?W.blitFramebuffer(qe,Ze,Oe,ke,st,_t,Oe,ke,W.COLOR_BUFFER_BIT,W.NEAREST):Ln?W.copyTexSubImage3D(wt,Ie,st,_t,Rt+an,qe,Ze,Oe,ke):W.copyTexSubImage2D(wt,Ie,st,_t,qe,Ze,Oe,ke);fe.bindFramebuffer(W.READ_FRAMEBUFFER,null),fe.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ln?ee.isDataTexture||ee.isData3DTexture?W.texSubImage3D(wt,Ie,st,_t,Rt,Oe,ke,Be,Mt,Xe,St.data):ge.isCompressedArrayTexture?W.compressedTexSubImage3D(wt,Ie,st,_t,Rt,Oe,ke,Be,Mt,St.data):W.texSubImage3D(wt,Ie,st,_t,Rt,Oe,ke,Be,Mt,Xe,St):ee.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ie,st,_t,Oe,ke,Mt,Xe,St.data):ee.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ie,st,_t,St.width,St.height,Mt,St.data):W.texSubImage2D(W.TEXTURE_2D,Ie,st,_t,Oe,ke,Mt,Xe,St);W.pixelStorei(W.UNPACK_ROW_LENGTH,ct),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,xn),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Es),W.pixelStorei(W.UNPACK_SKIP_ROWS,vn),W.pixelStorei(W.UNPACK_SKIP_IMAGES,wr),Ie===0&&ge.generateMipmaps&&W.generateMipmap(wt),fe.unbindTexture()},this.initRenderTarget=function(ee){ie.get(ee).__webglFramebuffer===void 0&&Q.setupRenderTarget(ee)},this.initTexture=function(ee){ee.isCubeTexture?Q.setTextureCube(ee,0):ee.isData3DTexture?Q.setTexture3D(ee,0):ee.isDataArrayTexture||ee.isCompressedArrayTexture?Q.setTexture2DArray(ee,0):Q.setTexture2D(ee,0),fe.unbindTexture()},this.resetState=function(){k=0,F=0,O=null,fe.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};function kx(){let s=[],e=[],t=[],n=[],i=new Ue,r=1,o=2,a=3,c=4,l=5;function h(f,d,m,v,g=6){let p=s.length/3;i.set(m);for(let[S,T,D,k,F]of v)for(let O=0;O<g;O++){let A=2*Math.PI*O/g;s.push(T+k*Math.cos(A),S,D+F*Math.sin(A)),t.push(i.r,i.g,i.b),n.push(f,d)}let b=p;for(let S=1;S<v.length;S++){for(let T=0;T<g;T++){let D=b+T,k=b+(T+1)%g;e.push(D,D+g,k,k,D+g,k+g)}b+=g}for(let S=1;S<g-1;S++)e.push(p,p+S,p+S+1,b,b+S+1,b+S)}h(0,o,16777215,[[.44,0,0,.078,.097],[.58,0,0,.063,.087],[.729,.009,0,.076,.115],[.798,.007,0,.055,.078]],8),h(0,0,14600881,[[.764,.014,0,.069,.067],[.805,.013,0,.055,.062]]),h(5,r,16772580,[[.786,.016,0,.031,.034],[.854,.027,0,.043,.036]]),h(5,r,16777215,[[.821,.048,0,.043,.038],[.866,.026,0,.073,.064],[.939,.022,0,.07,.062]],8),h(5,l,16777215,[[.852,-.014,0,.045,.058],[.917,.019,0,.083,.076],[.963,.018,0,.061,.063],[.982,.018,0,.025,.029]],8),h(0,c,4798509,[[.513,-.087,0,.049,.071],[.692,-.093,0,.052,.088],[.754,-.064,0,.043,.067]]),h(0,c,10517587,[[.536,-.133,0,.023,.061],[.619,-.138,0,.024,.069]]);for(let f of[-1,1]){let d=f*.049;h(f,a,16777215,[[.252,0,d,.046,.041],[.474,0,d,.068,.052],[.486,0,d,.062,.044]]),h(2*f,a,15197663,[[.043,0,d,.032,.03],[.168,-.005,d,.046,.038],[.276,0,d,.046,.041]]),h(2*f,0,3155745,[[0,.028,d,.067,.04],[.032,.028,d,.071,.04],[.064,-.002,d,.037,.034]]),h(3*f,o,15855342,[[.59,.001,f*.128,.033,.033],[.741,0,f*.107,.044,.041],[.775,0,f*.09,.032,.032]]),h(4*f,o,16119279,[[.475,0,f*.13,.026,.024],[.615,0,f*.128,.038,.03]]),h(4*f,r,16574166,[[.414,.01,f*.124,.017,.016],[.442,.003,f*.132,.028,.024],[.489,0,f*.13,.019,.019]],5)}let u=new Ye;for(let[f,d,m]of[["position",s,3],["color",t,3],["bodyPart",n,2]])u.setAttribute(f,new ze(d,m));return u.setIndex(e),u.computeVertexNormals(),u}function Vx(){let s=new at({vertexColors:!0,roughness:.84,envMapIntensity:.8});return s.onBeforeCompile=e=>{e.vertexShader=`
      attribute vec2 bodyPart;
      attribute vec4 stepPhase;
      attribute vec3 coatTone,skinTone,denim;
      mat2 twist(float a){float s=sin(a), c=cos(a);return mat2(c,s,-s,c);}
    `+e.vertexShader.replace("#include <color_vertex>",`
      #include <color_vertex>
      float fabric=bodyPart.y;
      if(fabric==1.)vColor.rgb*=skinTone;
      if(fabric==2.)vColor.rgb*=coatTone;
      if(fabric==3.)vColor.rgb*=denim;
      if(fabric==5.)vColor.rgb*=vec3(.03,.018,.014)+.18*skinTone*abs(stepPhase.w);
    `).replace("#include <beginnormal_vertex>",`
      #include <beginnormal_vertex>
      vec3 articulated=position;
      float j=abs(bodyPart.x),side=sign(bodyPart.x);
      float swing=stepPhase.x, gesture=stepPhase.z;
      bool seated=stepPhase.w<0.;
      if(fabric==4.&&stepPhase.w<.65)articulated=vec3(0.,.62,0.);
      if(j==5.){
        mat2 look=twist(gesture*.68);
        articulated.xz=look*articulated.xz;objectNormal.xz=look*objectNormal.xz;
      } else if(j>0.){
        bool leg=j<3.;
        float pivot=leg?.48:.742;
        float mid=leg?.26:.60;
        float lift=leg?-.49*max(0.,stepPhase.y*side):.28+max(0.,gesture*side)*1.86;
        float angle=leg?.405*swing*side:-.278*swing*side-.082+max(0.,gesture*side)*.8;
        if(seated){angle=leg?1.53:.1;lift=leg?-1.53:1.29+gesture*.26;}
        if(j==2.||j==4.){
          mat2 m=twist(lift);
          articulated.xy=m*(articulated.xy-vec2(0.,mid))+vec2(0.,mid);
          objectNormal.xy=m*objectNormal.xy;
        }
        mat2 m=twist(angle);
        articulated.xy=m*(articulated.xy-vec2(0.,pivot))+vec2(0.,pivot);
        objectNormal.xy=m*objectNormal.xy;
      }
      articulated.y-=.028*swing*swing;
      if(j==2.)articulated.y=max(articulated.y,0.);
    `).replace("#include <begin_vertex>","vec3 transformed=articulated;")},s}var _h=Math.PI*2,Dc=[[-34,46.45],[-29,47.31],[-25,46.97]];function Sd(s,e,t){let n=[],i=[],a=711,c=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,l=D=>D[Math.floor(c()*D.length)];function h(D,k,F,O,A,R,B,H,$){let j=Math.hypot(O-k,A-F),q=Math.atan2(A-F,O-k),Z=2*j+_h*R,E=Math.cos(q),x=Math.sin(q),w=(y,_,M)=>{let L=y*H+.29*Math.sin(.57*y+_),P=(L+_+Math.PI*R*.5+Z*.25)%(Z*.5)-Z*.25;L-=.54*P*Math.exp(-P*P/1.67);let C=(L+_)%Z,U,I,V;return C<j?(U=C,I=-R,V=0):(C-=j)<Math.PI*R?(V=C/R,U=j+R*Math.sin(V),I=-R*Math.cos(V)):(C-=Math.PI*R)<j?(U=j-C,I=R,V=Math.PI):(V=Math.PI+(C-j)/R,U=R*Math.sin(V),I=-R*Math.cos(V)),M.x=k+U*E-I*x,M.z=F+U*x+I*E,M.yaw=q+V,M.y=D===e?10.449-6e-4*M.x**2:$,L};for(let y=0;y<B;y++)n.push({parent:D,start:Z*(y+.18+c()*.55)/B,sample:w})}function u(D,k,F,O,A,R=.62){let B=new ae(k,O+.99,F);D.localToWorld(B),t.worldToLocal(B),i.push({x:B.x,y:B.y,z:B.z});for(let H of A)n.push({parent:D,x:k+R*Math.cos(H),z:F+R*Math.sin(H),y:O,yaw:H+Math.PI})}h(s,-36,42.89,16.15,42.89,.46,16,.91,3.972),h(s,-34,55.4,16,49.36,.51,13,1.09,3.972),h(s,26,45.73,48,44.72,.44,6,.84,3.972),h(s,86,16.55,86,32.07,.48,6,1,4.147),h(s,79,-25.3,93,-25.3,.48,3,.85,4.147),h(e,-41,0,41,0,.248,13,.97,0),u(s,-21.8,47.36,3.972,[.44,2.39,4.15]),u(s,-9.61,46.7,3.972,[.83,3.96],.53),u(s,3.52,44.96,3.972,[.11,2.29,4.31],.53),u(s,-26.4,51.78,3.972,[.51,3.4]),u(s,-7,50.46,3.972,[.02,3.4]),u(s,9.29,48.18,3.972,[.21,3.29],.47),u(s,35,47,3.972,[.4,2.5,4.63],.6),u(s,83.8,10,4.147,[.91,3.73],.45),u(s,87,-23.18,4.147,[.26,2.4,4.1]),u(s,87,-.74,4.04+1.85,[0,Math.PI],.42);for(let[D,k]of Dc)for(let F of[-1,1])F>0&&D===-29||n.push({parent:s,x:D+F*.794,z:k,y:3.972,yaw:F>0?Math.PI:0,seated:!0});h(t,-29.8,143.8,-22.2,143.15,.41,4,.78,3.972),u(t,-34.75,144.25,3.972,[.37,2.53],.47);let f=kx(),d=n.length,m=new kt(f,Vx(),d),v=new kt(new sn(.93,.58).rotateX(-Math.PI/2),new xt({transparent:!0,depthWrite:!1,uniforms:{opacity:{value:.48}},vertexShader:`varying vec2 p;
      void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;uniform float opacity;
      void main(){float s=max(0.,1.-dot(p,p));gl_FragColor=vec4(.019,.014,.012,opacity*s*s);}`}),d);m.name="Manhattan | Pedestrians",v.name="Manhattan | Contact shade";for(let D of[m,v])D.userData.moving=!0,D.frustumCulled=!1,D.instanceMatrix.setUsage(Ei),t.add(D);for(let[D,k]of[["coatTone",[4340804,10053702,3885659,12421696,14141358,3158073,7177579,10830384,3560565,9725010,14140605,4278349]],["skinTone",[8081464,12946277,12747350,15777176,9987146,15185040]],["denim",[3158584,2635854,5662068,3617326,4932413,7693137]]]){let F=[];for(let O of n)F.push(...new Ue(l(k)).toArray());f.setAttribute(D,new Tn(new Float32Array(F),3))}let g=new Tn(new Float32Array(d*4),4).setUsage(Ei);f.setAttribute("stepPhase",g),e.updateWorldMatrix(!0,!1),s.updateWorldMatrix(!0,!1);let p=new Ve().copy(t.matrixWorld).invert();for(let D of n)D.local=new Ve().multiplyMatrices(p,D.parent.matrixWorld),D.h=1.185+c()*.218,D.width=D.h*(.89+c()*.17),D.phase=_h*c(),D.style=c(),D.seated&&(D.style=-.47,D.h=1.349,D.width=1.29,D.y-=.48*D.h-.36);let b=new dt,S=new Ve,T=(D,k)=>{for(let F=0;F<n.length;F++){let O=n[F],A=O.sample?.(D,O.start,O),R=O.phase+(A||0)*_h/(.731*O.h),B=O.sample?.085*Math.sin(.93*D+O.phase):.052+.42*Math.sin(D*1.39+O.phase)*(.51+.49*Math.sin(D*.94-O.phase));g.setXYZW(F,O.sample?Math.sin(R):0,O.sample?Math.cos(R):0,B,O.style),b.position.set(O.x,O.y,O.z),b.scale.set(O.width,O.h,O.width),b.rotation.set(0,-O.yaw,0,"YXZ"),b.updateMatrix(),m.setMatrixAt(F,S.multiplyMatrices(O.local,b.matrix)),b.position.y=O.seated?3.972+.009:O.y+.009,O.parent===e&&(b.rotation.z=Math.atan(-.0012*O.x*Math.cos(O.yaw))),b.updateMatrix(),v.setMatrixAt(F,S.multiplyMatrices(O.local,b.matrix))}v.material.uniforms.opacity.value=.48-k*.21,g.needsUpdate=m.instanceMatrix.needsUpdate=v.instanceMatrix.needsUpdate=!0};return T.crowds=i,T(0,.5),T}import Hx from"./material-data.js";var Gx=new fs,yh={},Td=Promise.all(Object.entries(Hx).map(async([s,e])=>{let[t,n,i]=await Promise.all(e.map(async(r,o)=>{let a=await Gx.loadAsync(r);return a.wrapS=a.wrapT=zt,a.anisotropy=4,o||(a.colorSpace=lt),a}));yh[s]={map:t,roughnessMap:n,normalMap:i}}));function Ao(s,e){if(!yh[e])throw Error("Material not loaded: "+e);return Object.assign(s,yh[e]),s.roughness=1,s.normalScale.setScalar(e==="brick"?.68:.43),s}var Mh={value:.6},wd=[[-32,49.2,.02],[-22.8,49.1,.07],[-13.6,49,.143],[-4.4,47.65,.143],[4.8,46.52,.143],[13.8,46.1,.12]],Ed=[[-17.86,49.5,.06],[.66,47.16,.145]],Ad=[[-26.57,49.56],[10.18,46.68],[-3.67,44.7]],Rd=[[-8.65,48.3,.13],[17.34,45.73,.11]];function Cd(s,e,t){let n=document.createElement("canvas");n.width=n.height=1536;let i=n.getContext("2d");i.setTransform(5,0,0,-5,768,768),i.fillStyle="black",i.fillRect(-154,-154,308,308),i.globalCompositeOperation="lighter";function r(a,c,l,h,u,f=0){i.save(),i.translate(a,c),i.rotate(-f),i.scale(l,h);let d=i.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,u),d.addColorStop(1,"#000"),i.fillStyle=d,i.fillRect(-1,-1,2,2),i.restore()}for(let[a,c]of Dc)r(a,c,1.94,1.48,"#cd0000"),r(a,c,.61,.61,"#c50000");for(let[a,c,l]of e)r(a,c,l*.82,l*.81,"#d50000");for(let[a,c,l]of wd)r(a,c,2.1,.79,"#e10000",l);for(let[a,c,l]of Ed)r(a,c,1.43,.57,"#b40000",l);for(let[a,c]of Ad)r(a,c,.49,.46,"#e70000");for(let[a,c,l]of Rd)r(a,c,.76,.65,"#ee0000",l);for(let[a,c,l]of t)r(a,l,4.21,4.21,"#00c600"),r(a,l,.59,.59,"#d70000");for(let a=-37;a<15;a+=1.6)r(a,41.7,1.66,2.1,"#8c4200");let o=new nn(n);o.anisotropy=2,Ao(s,"concrete"),s.color.setRGB(.87,.84,.82),s.metalness=.06,s.normalScale.setScalar(.35),s.onBeforeCompile=a=>{a.uniforms.pools={value:o},a.uniforms.watts=Mh,a.vertexShader=`varying vec2 slab;
`+a.vertexShader.replace("#include <uv_vertex>",`
    #include <uv_vertex>
    slab=position.xz;
    vMapUv=vNormalMapUv=vRoughnessMapUv=slab*.191;
   `),a.fragmentShader=`uniform sampler2D pools;uniform float watts;varying vec2 slab;
`+a.fragmentShader.replace("#include <map_fragment>",`
    #include <map_fragment>
    vec2 sampleQ=texture2D(pools,.5+slab*(5./1536.)).rg;
    vec2 tile=slab/vec2(1.88,1.11);
    tile.x+=mod(floor(tile.y),2.)*.5;
    vec2 fw=fwidth(slab)/vec2(1.88,1.11);
    vec2 border=abs(fract(tile+.5)-.5);
    vec2 seams=1.-smoothstep(vec2(.005),.019+fw*.46,border);
    float tone=fract(17.61*fract(dot(floor(tile),vec2(.167,.418))));
    float detail=1.-smoothstep(.11,.69,max(fw.x,fw.y));
    diffuseColor.rgb*=.915+detail*(.21*(tone-.5)-.4*max(seams.x,seams.y)/(1.+10.*length(fw)));
   `).replace("#include <opaque_fragment>",`outgoingLight=(outgoingLight+vec3(.167,.092,.038)*watts*sampleQ.g*sampleQ.g)*(1.-.74*sampleQ.r);
#include <opaque_fragment>`)}}function Id(s,e){let t=(i,r,o)=>new ae(i,r,o);function n(i,r,o,a,c,l=6){let h=t(...i),u=t(...r),f=u.clone().sub(h).normalize(),d=t(0,Math.abs(f.y)>.92?0:1,Math.abs(f.y)>.92?1:0).cross(f).normalize(),m=f.clone().cross(d),v=[],g=[];for(let p=0;p<l;p++){let b=p*Math.PI*2/l,S=d.clone().multiplyScalar(Math.cos(b)).addScaledVector(m,Math.sin(b));v.push(h.clone().addScaledVector(S,o).toArray()),g.push(u.clone().addScaledVector(S,a).toArray())}for(let p=0;p<l;p++){let b=(p+1)%l;s.faces([v[p],v[b],g[b],g[p]],c)}l>5&&s.faces(g,c)}for(let[i,r]of Ad){let o=(a,c,l,h,u)=>n([i,a,r],[i,c,r],l,h,u,8);o(3.973,4.095,.244,.225,33),o(4.09,4.676,.186,.159,33),o(4.637,4.71,.221,.216,7),o(4.71,4.839,.177,.084,7),o(4.834,4.91,.054,.048,6);for(let a of[-1,1])n([i+.094*a,4.49,r],[i+.279*a,4.49,r],.117,.095,33,8),n([i+.27*a,4.49,r],[i+.324*a,4.49,r],.109,.104,7,6);n([i,4.41,r+.105],[i,4.41,r+.244],.136,.127,33,8),n([i,4.41,r+.236],[i,4.41,r+.285],.075,.075,7,6)}for(let[i,r,o]of Ed){let a=(p,b,S=0)=>[i+p*Math.cos(o)+S*Math.sin(o),3.982+b,r+S*Math.cos(o)-p*Math.sin(o)],c=(p,b,S,T)=>n(a(...p),a(...b),S,S,T,4);for(let p of[-1,1])c([p*.33,0,-.19],[p*.33,.82,-.19],.052,6),c([p*.33,.82,-.19],[p*.247,.91,-.19],.052,6);c([-.249,.91,-.19],[.249,.91,-.19],.052,6);let l=i<0?34:17;for(let p of[-1,1]){let b=S=>[p*.58+.338*Math.cos(S),.346+.338*Math.sin(S)];for(let S=0;S<16;S++){let T=S*Math.PI/8;c(b(T),b(T+Math.PI/8),.034,33),S%4===0&&c([p*.58,.346],b(T),.015,6)}}let h=[-.58,.346],u=[-.07,.315],f=[-.24,.792],d=[.423,.844];for(let[p,b]of[[h,u],[h,f],[f,u],[u,d],[f,d],[d,[.58,.346]]])c(p,b,.039,l);c(f,[-.266,.91],.034,6),c(d,[.384,1.013],.033,6),c([.384,1.013,-.19],[.384,1.013,.19],.036,33);let[m,v,g]=a(-.269,.887);s(m,g,.274,.119,.069,33,v,o)}for(let[i,r,o]of Rd){let a=(l,h,u,f,d,m,v)=>s(i+l*Math.cos(o)+h*Math.sin(o),r+h*Math.cos(o)-l*Math.sin(o),u,f,d,m,v,o),c=i<0?34:6;a(0,0,.724,.487,.084,33,3.977),a(0,0,.526,.384,.451,c,4.055),a(0,0,.76,.529,.762,c,4.491),a(0,.267,.637,.05,.56,33,4.551),a(0,.296,.523,.024,.427,5,4.614),a(0,.319,.458,.025,.092,6,4.905),a(-.071,.318,.277,.022,.151,14,4.686),a(.209,.319,.088,.025,.176,16,4.667),a(0,.31,.48,.097,.062,7,5.108),a(0,0,.804,.582,.073,c,5.253)}for(let[i,r]of e)if(!(r<42||i>18||i<-36)){s(i,r,1.56,1.56,.092,6,3.976);for(let o=-3;o<=3;o++)s(i+.195*o,r,.076,1.39,.047,15,4.068);for(let o of[-1,1])s(i+.726*o,r,.112,1.54,.071,33,4.064),s(i,r+.718*o,1.398,.113,.071,33,4.064);s(i,r,.69,.68,.054,33,4.11)}for(let[i,r]of Dc){let o=(c,l,h,u,f,d=8)=>n([i,c,r],[i,l,r],h,u,f,d);o(3.976,4.031,.26,.24,33),o(4.028,4.469,.069,.047,6),o(4.467,4.521,.414,.421,15,14),o(4.52,4.538,.427,.423,5,14);for(let c of[-1,1]){let l=i+c*.802;s(l,r,.384,.398,.042,15,4.266);for(let f of[-1,1])for(let d of[-1,1]){let m=l+f*.164,v=r+d*.159;n([m,3.975,v],[m,4.275+(f===c?.415:0),v],.027,.023,33,4)}for(let f=0;f<2;f++)s(l+c*.168,r,.059,.361,.086,15,4.515+.107*f);let h=i+.229*c,u=r-.118*c;n([h,4.538,u],[h,4.56,u],.108,.109,5,8),n([h,4.555,u],[h,4.665,u],.052,.069,14,8),n([h,4.664,u],[h,4.671,u],.056,.056,33,7)}if(i===-29)continue;o(4.537,6.464,.032,.028,15),o(6.404,6.52,.087,.051,17);let a=(c,l,h)=>[i+l*Math.cos(c*Math.PI/5),h,r+l*Math.sin(c*Math.PI/5)];for(let c=0;c<10;c++){let l=i===-34?34:14,h=a(c,1.44,5.89),u=a(c+1,1.44,5.89);s.faces([[i,6.47,r],a(c+1,.91,6.2),a(c,.91,6.2)],l),s.faces([a(c,.91,6.2),a(c+1,.91,6.2),u,h],l),s.faces([h,u,a(c+1,1.44,5.79),a(c,1.44,5.79)],c%2?5:l),n([i,5.83,r],a(c,.91,6.191),.018,.016,6,4)}}for(let[i,r,o]of[[-31,61.85,.41],[-15.8,55.55,.143],[.6,53.16,.143],[18,50.66,.143],[30,48.98,.143],[43,47.81,.08]]){let a=(c,l,h=0)=>[i+c*Math.cos(o)+h*Math.sin(o),l,r+h*Math.cos(o)-c*Math.sin(o)];s(i,r,1.09,.54,.064,6,3.977,o);for(let c of[-1,1])n(a(.29*c,4.03),a(.32*c,4.41),.145,.117,33,7),n(a(.32*c,4.41),a(.32*c,4.51),.182,.176,33,7);if(!(i<-24||i>32)){n(a(1.09,3.981),a(1.09,5.17),.051,.045,6,5);for(let c=0;c<16;c++){let l=h=>a(1.09+.303*Math.cos(h*Math.PI/8),4.743+.303*Math.sin(h*Math.PI/8),.102);n(l(c),l(c+1),.071,.071,c%4===0?5:34,5)}}}for(let[i,r,o]of wd){let a=(c,l,h,u,f,d,m)=>s(i+c*Math.cos(o)+l*Math.sin(o),r+l*Math.cos(o)-c*Math.sin(o),h,u,f,d,m,o);for(let c of[-1,0,1])a(0,.19*c,2.8,.157,.071,15,4.438),a(0,-.25-.025*c,2.8,.09,.116,15,4.79+c*.136),a(1.14*c,0,.067,.46,.44,6,4),a(1.14*c,-.209,.069,.069,.6,6,4.41),a(1.14*c,0,.068,.462,.061,6,4.681),a(1.14*c,.21,.068,.056,.28,6,4.42),a(1.14*c,0,.205,.57,.066,33,3.978);a(0,-.18,.467,.046,.14,17,4.8),a(0,-.26,2.85,.112,.054,14,5.049)}for(let[i,r]of[[-29.5,49],[-11,48.61],[7.3,46.6]]){s(i,r,.67,.63,.88,6,3.99),s(i,r,.72,.68,.1,7,4.87),s(i,r,.54,.51,.02,1,4.97);for(let o of[-1,1])for(let a=-2;a<=2;a++)s(i+a*.132,r+o*.323,.045,.05,.73,15,4.08)}}var dr={value:0};function Pd(s,e){let t=s.isInstancedMesh&&s.instanceColor&&s.parent?.name==="Canopy",n=e.emissiveMap&&e.emissiveMap.image.width===512;if(!t&&!n)return;let i=e.onBeforeCompile,r=e.customProgramCacheKey();e.customProgramCacheKey=()=>r+(t?"-wind":"-rooms"),e.onBeforeCompile=(o,a)=>{i.call(e,o,a),o.uniforms.cityTime=dr,t?o.vertexShader=`uniform float cityTime;
`+o.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    float breeze=dot(instanceMatrix[3].xz,vec2(.19,.066));
    transformed.xz+=smoothstep(.56,2.74,position.y)*vec2((.031+.014*sin(cityTime*.47+breeze*.27))*sin(1.36*cityTime+breeze)+.011*sin(2.43*cityTime+breeze+position.z),.016*cos(1.17*cityTime+breeze));
   `):(o.vertexShader=`varying vec2 revealUV;
`+o.vertexShader.replace("#include <project_vertex>",`
     #include <project_vertex>
     vec3 vRay=normalize(-mvPosition.xyz);
     vec3 axisUp=mat3(viewMatrix)*vec3(0.,1.,0.);
     vec3 sideways=cross(axisUp,transformedNormal);
     revealUV=vec2(dot(sideways,vRay),dot(axisUp,vRay));
    `),o.fragmentShader=`varying vec2 revealUV;uniform float cityTime;
`+o.fragmentShader.replace("#include <emissivemap_fragment>",`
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
   `))}}var Ro=class s extends $e{constructor(){let e=s.SkyShader,t=new xt({name:e.name,uniforms:Ac.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Ut,depthWrite:!1});super(new tn(1,1,1),t),this.isSky=!0}};Ro.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new ae},up:{value:new ae(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Ld(s,e){let t=new ae(-.224,.115,-1).normalize(),n=new Ro,i=n.material,r=i.uniforms;n.name="Golden hour \xB7 atmosphere",n.scale.setScalar(16e3),n.renderOrder=920,n.frustumCulled=!1,n.userData.studio=!0,r.sunPosition.value.copy(t),r.turbidity.value=4.25,r.rayleigh.value=2.87,r.mieCoefficient.value=.006,r.mieDirectionalG.value=.79;let o=new Uint8Array(256*256),a=8391;for(let f=0;f<o.length;f++)a=Math.imul(1664525,a)+1013904223>>>0,o[f]=a>>>24;let c=new Yt(o,256,256,Wi);c.wrapS=c.wrapT=zt,c.minFilter=Vt,c.magFilter=ht,c.generateMipmaps=!0,c.needsUpdate=!0,r.weather={value:c},r.time={value:0},r.horizon={value:.316},r.skyGain={value:1},i.fragmentShader=`
 uniform sampler2D weather;
 uniform float time,horizon,skyGain;
 float vapour(vec2 pos){
   return texture2D(weather,(pos+.5)/256.).r;
 }
 float cloud(vec2 pos){
   mat2 r=mat2(1.91,.77,-.77,1.91);
   float f=.49*vapour(pos);
   pos=r*pos+41.; f+=.25*vapour(pos);
   pos=r*pos+17.; f+=.142*vapour(pos);
   pos=r*pos+57.; f+=.078*vapour(pos);
   pos=r*pos+29.; return f+.04*vapour(pos);
 }
 `+i.fragmentShader.replace("vec3 direction = normalize( vWorldPosition - cameraPosition );",`
   vec3 ray=normalize(vWorldPosition-cameraPosition);
   // Underwater mirror cameras and the probe at the origin see the
   // undistorted sky. The distant display sweep occupies the forward rays.
   float bend=horizon*step(0.01,cameraPosition.y);
   vec3 direction=normalize(vec3(ray.x,ray.y+bend*length(ray.xz),ray.z));
 `).replace("L0 += ( vSunE * 19000.0 * Fex ) * sundisk;","").replace("gl_FragColor = vec4( retColor, 1.0 );",`
   float h=direction.y;
   float radius=length(direction-vSunDirection);
   float aureole=exp(-radius*10.5);
   float dusk=exp(-abs(h-.095)*12.5);
   vec3 zenith=vec3(.035,.063,.118)+vec3(.08,.13,.21)*smoothstep(.26,.85,h);
   vec3 air=zenith+retColor*retColor*vec3(.047,.025,.026);
   air+=vec3(.37,.124,.044)*dusk*(.19+.81*aureole);
   air+=vec3(.95,.39,.086)*aureole;
   air=mix(air,zenith,.84*smoothstep(.151,.309,h));
   vec3 skyLight=air;
   if(h>-.065){
     // Two different angular depths, illuminated from the sun-facing edge.
     vec2 wind=vec2(.018,.003)*time;
     vec2 p=direction.xz/(.146+max(h,-.05)*.69);
     vec2 q=p*vec2(3.12,7.6)+wind+vec2(73.8,18.51);
     float high=cloud(q*.68+vec2(.007*time,67.3));
     float f=cloud(q+vec2(1.55,2.2)*(high-.5));
     float edge=cloud(q+vec2(1.55,2.2)*(high-.5)+.24*normalize(vec2(.0001)+vSunDirection.xz-p*.23));
     float density=f+.18*(high-.5)-.18*(1.-smoothstep(.012,.085,radius));
     float coverage=smoothstep(.425,.663,density);
     float rim=clamp(2.55*(f-edge)+.24,0.,1.);
     float scatter=exp(-radius*4.6)*(.21+.79*dusk);
     vec3 lit=vec3(.036,.049,.076)+vec3(.076,.082,.097)*rim;
     lit+=vec3(1.,.389,.139)*scatter*(.13+.54*rim);
     vec3 veil=vec3(.15,.134,.143)+vec3(.47,.138,.067)*dusk*(.23+aureole);
     skyLight=mix(air,veil,smoothstep(.49,.79,high)*.43);
     skyLight=mix(skyLight,lit,.87*coverage);
     float corona=1./(1.+radius*radius*930.);
     float orb=1.-smoothstep(.0066,.00755,radius);
     skyLight+=(vec3(1.39,.647,.228)*corona+vec3(28.,17.,6.4)*orb)*(1.-.83*coverage);
   }
   vec3 lower=vec3(.021,.029,.047)+vec3(.034,.02,.012)*aureole;
   skyLight=mix(lower,skyLight,smoothstep(-.056,.074,h));
   gl_FragColor=vec4(max(skyLight,vec3(0.))*skyGain,1.);
 `);let l=new rs;l.add(n);let h=new Xi(s),u=h.fromScene(l,.004,.1,5e3,{size:128}).texture;return h.dispose(),e.add(n),{sky:n,env:u,sun:t}}var Uc=class extends fo{constructor(e){super(e),this.type=rn}parse(e){let o=function(O,A){switch(O){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(A||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(A||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(A||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(A||""))}},u=function(O,A,R){A=A||1024;let H=O.pos,$=-1,j=0,q="",Z=String.fromCharCode.apply(null,new Uint16Array(O.subarray(H,H+128)));for(;0>($=Z.indexOf(`
`))&&j<A&&H<O.byteLength;)q+=Z,j+=Z.length,H+=128,Z+=String.fromCharCode.apply(null,new Uint16Array(O.subarray(H,H+128)));return-1<$?(R!==!1&&(O.pos+=j+$+1),q+Z.slice(0,$)):!1},f=function(O){let A=/^#\?(\S+)/,R=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,B=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,H=/^\s*FORMAT=(\S+)\s*$/,$=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,j={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},q,Z;for((O.pos>=O.byteLength||!(q=u(O)))&&o(1,"no header found"),(Z=q.match(A))||o(3,"bad initial token"),j.valid|=1,j.programtype=Z[1],j.string+=q+`
`;q=u(O),q!==!1;){if(j.string+=q+`
`,q.charAt(0)==="#"){j.comments+=q+`
`;continue}if((Z=q.match(R))&&(j.gamma=parseFloat(Z[1])),(Z=q.match(B))&&(j.exposure=parseFloat(Z[1])),(Z=q.match(H))&&(j.valid|=2,j.format=Z[1]),(Z=q.match($))&&(j.valid|=4,j.height=parseInt(Z[1],10),j.width=parseInt(Z[2],10)),j.valid&2&&j.valid&4)break}return j.valid&2||o(3,"missing format specifier"),j.valid&4||o(3,"missing image size specifier"),j},d=function(O,A,R){let B=A;if(B<8||B>32767||O[0]!==2||O[1]!==2||O[2]&128)return new Uint8Array(O);B!==(O[2]<<8|O[3])&&o(3,"wrong scanline width");let H=new Uint8Array(4*A*R);H.length||o(4,"unable to allocate buffer space");let $=0,j=0,q=4*B,Z=new Uint8Array(4),E=new Uint8Array(q),x=R;for(;x>0&&j<O.byteLength;){j+4>O.byteLength&&o(1),Z[0]=O[j++],Z[1]=O[j++],Z[2]=O[j++],Z[3]=O[j++],(Z[0]!=2||Z[1]!=2||(Z[2]<<8|Z[3])!=B)&&o(3,"bad rgbe scanline format");let w=0,y;for(;w<q&&j<O.byteLength;){y=O[j++];let M=y>128;if(M&&(y-=128),(y===0||w+y>q)&&o(3,"bad scanline data"),M){let L=O[j++];for(let P=0;P<y;P++)E[w++]=L}else E.set(O.subarray(j,j+y),w),w+=y,j+=y}let _=B;for(let M=0;M<_;M++){let L=0;H[$]=E[M+L],L+=B,H[$+1]=E[M+L],L+=B,H[$+2]=E[M+L],L+=B,H[$+3]=E[M+L],$+=4}x--}return H},m=function(O,A,R,B){let H=O[A+3],$=Math.pow(2,H-128)/255;R[B+0]=O[A+0]*$,R[B+1]=O[A+1]*$,R[B+2]=O[A+2]*$,R[B+3]=1},v=function(O,A,R,B){let H=O[A+3],$=Math.pow(2,H-128)/255;R[B+0]=Wn.toHalfFloat(Math.min(O[A+0]*$,65504)),R[B+1]=Wn.toHalfFloat(Math.min(O[A+1]*$,65504)),R[B+2]=Wn.toHalfFloat(Math.min(O[A+2]*$,65504)),R[B+3]=Wn.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let p=f(g),b=p.width,S=p.height,T=d(g.subarray(g.pos),b,S),D,k,F;switch(this.type){case Zt:F=T.length/4;let O=new Float32Array(F*4);for(let R=0;R<F;R++)m(T,R*4,O,R*4);D=O,k=Zt;break;case rn:F=T.length/4;let A=new Uint16Array(F*4);for(let R=0;R<F;R++)v(T,R*4,A,R*4);D=A,k=rn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:b,height:S,data:D,header:p.string,gamma:p.gamma,exposure:p.exposure,type:k}}setDataType(e){return this.type=e,this}load(e,t,n,i){function r(o,a){switch(o.type){case Zt:case rn:o.colorSpace=Pt,o.minFilter=ht,o.magFilter=ht,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,r,n,i)}};import Wx from"./softbox.js";function Dd(s,e,t,n){let i=new Uc().parse(Uint8Array.from(atob(Wx),v=>v.charCodeAt(0)).buffer),r=i.data;for(let v=0;v<r.length;v+=4){let g=Wn.fromHalfFloat,p=Wn.toHalfFloat,S=1/(1+.026*Math.max(g(r[v]),g(r[v+1]),g(r[v+2])));for(let T=0;T<3;T++)r[v+T]=p(g(r[v+T])*S*[1,.976,.975][T])}let o=new Yt(r,i.width,i.height,on,rn);o.flipY=!0,o.colorSpace=Pt,o.mapping=ir,o.magFilter=o.minFilter=ht,o.needsUpdate=!0;let a=new Xi(s),c=a.fromEquirectangular(o);e.environment=c.texture,e.environmentRotation.y=2.58,a.dispose(),o.dispose();let l=[new Ce(0,-16.03)];for(let v=0;v<=48;v++){let g=Math.PI*.5*v/48;l.push(new Ce(330+226*Math.sin(g),-16.03+226*(1-Math.cos(g))))}l.push(new Ce(556,1220),new Ce(0,1220));let h=new $e(new co(l,192),new xt({side:Ut,uniforms:{phase:t,warm:{value:+n}},vertexShader:`varying vec3 P,N;
   void main(){P=position;N=-normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
  varying vec3 P,N;uniform float phase,warm;
  float grain(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
  float lobe(vec3 d,vec3 s,float a){return pow(max(.0,dot(d,normalize(s))),a);}
  void main(){
   float day=max(0.,1.-phase*2.),night=max(0.,phase*2.-1.),dusk=1.-night-day;
   float r=length(P.xz);
   vec3 n=normalize(N),viewDir=normalize(cameraPosition-P);
   vec3 delta=P-vec3(-300.,270.,-169.);
   float light=1./(1.+dot(delta,delta)*.000008);
   float floorL=1.-smoothstep(330.,551.,r);
   float vign=exp(-.000009*pow(max(0.,P.y+25.),2.));
   float angle=dot(normalize(P.xz+.0001),normalize(vec2(-.72,-.86)));
   float left=exp((angle-1.)*3.5);
   float right=exp((dot(normalize(P.xz+.0001),normalize(vec2(.81,-.74)))-1.)*3.4);
   vec3 slate=mix(vec3(.037,.048,.068),vec3(.072,.057,.052),warm);
   vec3 wall=(slate*(.29+vign*.59)+vec3(.042,.056,.091)*right*vign);
   wall+=mix(vec3(.119,.095,.079),vec3(.49,.221,.095),warm)*left*vign;
   vec3 floorColor=mix(vec3(.042,.049,.062),vec3(.089,.076,.065),warm);
   vec3 polished=reflect(-viewDir,n);
   float soft=lobe(polished,vec3(-.86,.53,-.48),8.);
   floorColor+=vec3(.17,.115,.066)*soft*(.82+.95*warm)+vec3(.055,.073,.096)*lobe(polished,vec3(.65,.61,.74),5.);
   float shade=smoothstep(132.,217.,length(P.xz-vec2(19.,11.)));
   float seat=1.-exp(-max(0.,r-159.)*.137);
   floorColor*=mix(.18,1.,shade)*mix(.05,1.,seat);
   vec3 color=mix(wall,floorColor,floorL);
   color*=.83+.45*light;
   color*=mix(vec3(1.),vec3(1.6,1.76,2.03),day);
   color=mix(color,vec3(.008,.015,.033)*(.35+.65*vign)*mix(1.,seat*shade,floorL)+.065*color,night);
   color*=.968+.064*grain(floor(P.xz*4.2+P.y));
   gl_FragColor=vec4(color,1.);
  }`}));h.renderOrder=900,h.frustumCulled=!1,e.add(h);let u=new hs(326,9e3,192);u.rotateX(Math.PI*.5),u.translate(0,-16.08,0);let f=new $e(u,h.material);f.renderOrder=901,h.add(f);let d=new $r(438,160);d.rotateX(-Math.PI/2);let m=new $e(d,new xt({transparent:!0,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;
   void main(){
    float r=length(p.xz);
    vec3 eye=normalize(cameraPosition-vec3(p.x,-16.,p.z));
    vec3 refl=reflect(-eye,vec3(0.,1.,0.));
    float sheen=pow(max(0.,dot(refl,normalize(vec3(-.224,.115,-1.)))),32.);
    float contact=(1.-exp(-max(0.,r-159.)*.094))*mix(.17,1.,smoothstep(144.,216.,length(p.xz-vec2(4.,21.))));
    vec3 c=vec3(.032,.035,.049)+vec3(.24,.094,.034)*sheen;
    gl_FragColor=vec4(c*contact,1.-smoothstep(236.,424.,r));
   }`}));return m.position.y=-16.03,m.visible=!1,m.renderOrder=-100,e.add(m),h.userData.sunDeck=m,h}function Ud(s,e){let t={value:.5},i=Dd(s,e,t,!1),r=e.environment,o=Ld(s,e);o.sky.visible=!1;let a=null,c=new Gi,l=new po(12244991,12358792),h=new Gi(13689855);h.position.set(150,125,175),c.castShadow=!0,c.shadow.mapSize.setScalar(innerWidth<700?1536:2560),Object.assign(c.shadow.camera,{left:-180,right:180,top:237,bottom:-130,near:30,far:850}),c.shadow.camera.updateProjectionMatrix(),c.shadow.normalBias=.12,c.shadow.bias=-9e-5;let u=new Hi(16768441,0,126),f=new Hi(16761985,0,147);u.position.set(-133,86,103),f.position.set(45,41,120),e.add(c,h,l,u,f);let d=new Ct,m=new Ve,v=new Ce,p=s.extensions.has("EXT_color_buffer_float")?rn:En,b=new ln(1,1,{type:p}),S=Array.from({length:32},(H,$)=>new tt(162*Math.cos($*Math.PI/16),0,162*Math.sin($*Math.PI/16),1)),T=new tt;function D(){let H=1,$=1,j=0,q=0;for(let M of S){if(T.copy(M).applyMatrix4(m),T.w<=4)return b.scissorTest=!1,!0;let L=.5+.5*T.x/T.w,P=.5+.5*T.y/T.w;H=Math.min(H,L),j=Math.max(j,L),$=Math.min($,P),q=Math.max(q,P)}let Z=b.width,E=b.height,x=Math.max(0,Math.floor(Z*(H-.048))),w=Math.max(0,Math.floor(E*($-.13))),y=Math.min(Z,Math.ceil(Z*(j+.048)))-x,_=Math.min(E,Math.ceil(E*(q+.13)))-w;return y<=0||_<=0?!1:(b.scissor.set(x,w,y,_),b.scissorTest=!0,!0)}let k=Xx(s,p),F=[],O=[],A=null;function R(H){if(!A){let $=[],j=[],q=[];for(let Z=0;Z<3;Z++){let E=Math.cos(Z*2.094)*1.22,x=Math.sin(Z*2.094)*1.22;for(let[w,y]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let _=w*2-1;$.push(E*_,.31+y*2.46,x*_),j.push(w,y),q.push(.85,.88,.82)}}A=new Ye;for(let[Z,E,x]of[["position",$,3],["uv",j,2],["color",q,3]])A.setAttribute(Z,new ze(E,x));A.computeVertexNormals(),e.traverse(Z=>{Z.parent?.name==="Canopy"&&Z.isInstancedMesh&&(Z.instanceColor?F.push([Z,Z.geometry]):O.push(Z))})}for(let[$,j]of F)$.geometry=H?A:j;for(let $ of O)$.visible=!H}function B(H,$,j,q,Z,E,x,w,y){let _=Math.max(0,1-2*j),M=Math.max(0,2*j-1),L=1-_-M;t.value=j,u.intensity=9500*L+4150*M,f.intensity=6700*L+3500*M,a!==y&&(a=y,s.shadowMap.needsUpdate=!0,i.visible=!y,o.sky.visible=y,i.userData.sunDeck.visible=y,e.environment=y?o.env:r,e.environmentRotation.y=y?0:2.58,y?c.position.copy(o.sun).multiplyScalar(416):c.position.set(-320,178,-171)),o.sky.material.uniforms.time.value=q,c.color.set(y?16752988:16760712).lerp(new Ue(16771795),_).lerp(new Ue(8497919),M),c.intensity=y?5.45:5.05*L+3.38*_+.74*M,e.environmentIntensity=y?.93:.335*L+.69*_+.075*M,l.intensity=y?.94:.58*L+1.3*_+.16*M,h.intensity=y?.53:.57*L+.87*_+.22*M,s.getDrawingBufferSize(v),H.updateMatrixWorld();let{sea:P,plinth:C}=$;{b.setSize(Math.ceil(v.x*.65),Math.ceil(v.y*.65)),d.copy(H),d.position.y*=-1,d.projectionMatrix.elements[9]*=-1,d.projectionMatrixInverse.copy(d.projectionMatrix).invert(),d.up.set(0,-1,0);let V=H.getWorldDirection(new ae);V.y*=-1,d.lookAt(V.add(d.position)),d.updateMatrixWorld(),m.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),D()&&(C.visible=P.visible=!1,e.background=new Ue(.037,.051,.073).multiplyScalar(.94+_*2.3-M*.74),i.userData.sunDeck.visible=!1,R(!0),s.setRenderTarget(b),s.render(e,d),R(!1),C.visible=P.visible=!0,i.userData.sunDeck.visible=y,e.background=null)}let U=P.material.uniforms;U.sunDepth.value=c.shadow.map?.texture,U.lightSpace.value.copy(c.shadow.matrix),U.mirror.value=b.texture,U.proj.value=m,U.time.value=q,U.phase.value=j,U.solar.value.copy(c.position).normalize(),U.golden.value=+y,k(e,H,v,Z,E,j,w)}return B.probe=k.probe,B}function Xx(s,e){let t=new ln(1,1,{type:e,samples:Math.min(innerWidth<740?2:4,s.capabilities.maxSamples)});t.depthTexture=new cs(1,1,ni);let n={pic:{value:t.texture},depthPic:{value:t.depthTexture},pixel:{value:new Ce},focus:{value:0},blur:{value:0},phase:{value:.5}},i=new xt({uniforms:n,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st; void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;
 uniform sampler2D pic,depthPic;
 uniform vec2 pixel;
 uniform float focus,blur,phase;
 float depth(vec2 u){return 16000./(4000.-texture2D(depthPic,u).x*3996.);}
 void main(){
  vec3 c=texture2D(pic,st).rgb;
  // Tame isolated specular outliers without smearing whole edges.
  vec3 l=texture2D(pic,st-vec2(pixel.x,0.)).rgb,rgt=texture2D(pic,st+vec2(pixel.x,0.)).rgb;
  vec3 u=texture2D(pic,st+vec2(0.,pixel.y)).rgb,dn=texture2D(pic,st-vec2(0.,pixel.y)).rgb;
  vec3 avg4=.25*(l+rgt+u+dn);
  c-=.58*max(vec3(0.),c-2.45*avg4-.205);
  // Limit narrow local extrema only. Monotonic gradients and step edges pass unchanged.
  vec3 ex=c-clamp(c,min(l,rgt),max(l,rgt)),ey=c-clamp(c,min(u,dn),max(u,dn));
  vec3 spike=mix(ex,ey,step(abs(ex),abs(ey)));
  // A distant pilaster can cover less than one pixel. Increase suppression
  // of isolated extrema there, with no camera-state or time thresholds.
  float footprint=smoothstep(.135,.338,focus*pixel.x*.462);
  c-=spike*smoothstep(vec3(.009),vec3(.111),abs(spike))*(.235+.161*footprint);
  vec3 comb=min(abs(ex)+abs(ey),vec3(.15));
  c+=clamp(avg4-c,-comb,comb)*(.19*footprint);
  float z=depth(st);
  float b=smoothstep(.066,.52,abs(z-focus)/focus)*blur*min(1.8,.0018/pixel.y);
  float occ=0.;vec3 glow=vec3(0.),soft=vec3(0.);
  vec2 v=vec2(1.,0.);
  for(int i=0;i<7;i++){
   v=mat2(-.737,.676,-.676,-.737)*v;
   float r=(float(i)+1.)/7.;
   float dif=z-depth(st+v*pixel*(1.+r*6.));
   occ+=smoothstep(.18,1.75,dif)*(1.-smoothstep(2.2,12.,dif));
   if(b>.2)soft+=texture2D(pic,st+v*pixel*b*sqrt(r)).rgb;
   vec3 hi=texture2D(pic,st+v*pixel*(1.+r*r*10.)).rgb;
   glow+=min(vec3(3.),max(hi-.59,0.));
  }
  c=mix(c,soft/7.,smoothstep(.2,1.25,b)*.77);
  c=c*(1.-.074*occ)+glow*.021;
  c=mix(c,vec3(dot(c,vec3(.2126,.7152,.0722))),.039);
  c*=1.-.47*dot(st-.5,st-.5);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>

 }`}),r=new $e(new sn(2,2),i),o=new bi(-1,1,1,-1,0,2);r.frustumCulled=!1;function a(u,f,d,m,v,g,p){t.setSize(d.x,d.y),n.pixel.value.set(1/d.x,1/d.y),n.focus.value=m,n.blur.value=.46,n.phase.value=g,s.setRenderTarget(t),s.render(u,f),s.setRenderTarget(null),s.render(r,o)}let c=new ln(1,1,{depthBuffer:!1}),l=new xt({uniforms:{depthPic:n.depthPic,at:{value:new Ce}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D depthPic;uniform vec2 at;
    void main(){
     float z=texture2D(depthPic,at).x;
     float d=16000./(4000.-3996.*z);
     float code=floor(min(4095.,d)*4096.);
     gl_FragColor=vec4(floor(code/65536.),mod(floor(code/256.),256.),mod(code,256.),255.)/255.;
    }`,depthWrite:!1,depthTest:!1}),h=new Uint8Array(4);return a.probe=(u,f)=>{if(t.width<2)return 0;let d=s.getRenderTarget();try{return l.uniforms.at.value.set(u,1-f),r.material=l,s.setRenderTarget(c),s.render(r,o),s.readRenderTargetPixels(c,0,0,1,1,h),(h[0]*65536+h[1]*256+h[2])/4096}finally{r.material=i,s.setRenderTarget(d)}},a}function pr(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Ye,l=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Nd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let m=Nd(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Nd(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new ut(o,t,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let v=h.getComponent(f,m);a.setComponent(f+u,m,v)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function bh(s,e){if(e===Yl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===cr||e===wo){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===cr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var gr=class extends Xn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ch(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Gh(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Si.extractUrlBase(e);o=Si.resolveURL(l,this.path)}else o=Si.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new us(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===kd){try{o[it.KHR_BINARY_GLTF]=new Wh(e)}catch(u){i&&i(u);return}r=JSON.parse(o[it.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new $h(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case it.KHR_MATERIALS_UNLIT:o[u]=new Ah;break;case it.KHR_DRACO_MESH_COMPRESSION:o[u]=new Xh(r,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:o[u]=new qh;break;case it.KHR_MESH_QUANTIZATION:o[u]=new Yh;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function qx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Eh=class{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ue(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Pt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Gi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Hi(h),l.distance=u;break;case"spot":l=new go(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),si(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Ah=class{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return Sn}extendParams(e,t,n){let i=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Pt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,lt))}return Promise.all(i)}},Rh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Ch=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ce(a,a)}return Promise.all(r)}},Ih=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Ph=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Lh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Pt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,lt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Dh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Uh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(a[0],a[1],a[2],Pt),Promise.all(r)}},Nh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Fh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(a[0],a[1],a[2],Pt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,lt)),Promise.all(r)}},Oh=class{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Bh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},zh=class{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},kh=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Vh=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Hh=class{constructor(e){this.name=it.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},Gh=class{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==On.TRIANGLES&&l.mode!==On.TRIANGLE_STRIP&&l.mode!==On.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let v=new Ve,g=new ae,p=new cn,b=new ae(1,1,1),S=new kt(m.geometry,m.material,f);for(let T=0;T<f;T++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,T),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,T),c.SCALE&&b.fromBufferAttribute(c.SCALE,T),S.setMatrixAt(T,v.compose(g,p,b));for(let T in c)if(T==="_COLOR_0"){let D=c[T];S.instanceColor=new Tn(D.array,D.itemSize,D.normalized)}else T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"&&m.geometry.setAttribute(T,c[T]);dt.prototype.copy.call(S,m),this.parser.assignFinalMaterial(S),d.push(S)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},kd="glTF",Co=12,Fd={JSON:1313821514,BIN:5130562},Wh=class{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Co),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==kd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Co,r=new DataView(e,Co),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Fd.JSON){let l=new Uint8Array(e,Co+o,a);this.content=n.decode(l)}else if(c===Fd.BIN){let l=Co+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Xh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=jh[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=jh[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=mr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let m in d.attributes){let v=d.attributes[m],g=c[m];g!==void 0&&(v.normalized=g)}u(d)},a,l,Pt,f)})})}},qh=class{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Yh=class{constructor(){this.name=it.KHR_MESH_QUANTIZATION}},Nc=class extends _i{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,m=e*l,v=m-l,g=-2*d+3*f,p=d-f,b=1-g,S=p-f+u;for(let T=0;T!==a;T++){let D=o[v+T+a],k=o[v+T+c]*h,F=o[m+T+a],O=o[m+T]*h;r[T]=b*D+S*k+g*F+p*O}return r}},Yx=new cn,Zh=class extends Nc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Yx.fromArray(r).normalize().toArray(r),r}},On={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},mr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Od={9728:Wt,9729:ht,9984:qa,9985:sr,9986:gs,9987:Vt},Bd={33071:Nn,33648:Hs,10497:zt},Sh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},jh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},qi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Zx={CUBICSPLINE:void 0,LINEAR:is,STEP:ns},Th={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function jx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new at({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mn})),s.DefaultMaterial}function bs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function si(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Kx(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function $x(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Jx(s){let e,t=s.extensions&&s.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+wh(t.attributes):e=s.indices+":"+wh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+wh(s.targets[n]);return e}function wh(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Kh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Qx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ev=new Ve,$h=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new qx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new fs(this.options.manager):this.textureLoader=new xo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new us(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return bs(r,a,i),si(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Si.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Sh[i.type],a=mr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new ut(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Sh[i.type],l=mr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,v,g;if(d&&d!==u){let p=Math.floor(f/d),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,S=t.cache.get(b);S||(v=new l(a,p*d,i.count*d/h),S=new ki(v,d/h),t.cache.add(b,S)),g=new vi(S,c,f%d/h,m)}else a===null?v=new l(i.count*c):v=new l(a,f,i.count*c),g=new ut(v,c,m);if(i.sparse!==void 0){let p=Sh.SCALAR,b=mr[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,T=i.sparse.values.byteOffset||0,D=new b(o[1],S,i.sparse.count*p),k=new l(o[2],T,i.sparse.count*c);a!==null&&(g=new ut(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let F=0,O=D.length;F<O;F++){let A=D[F];if(g.setX(A,k[F*c]),c>=2&&g.setY(A,k[F*c+1]),c>=3&&g.setZ(A,k[F*c+2]),c>=4&&g.setW(A,k[F*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Od[f.magFilter]||ht,h.minFilter=Od[f.minFilter]||Vt,h.wrapS=Bd[f.wrapS]||zt,h.wrapT=Bd[f.wrapT]||zt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Wt&&h.minFilter!==ht,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(v){let g=new Dt(v);g.needsUpdate=!0,f(g)}),t.load(Si.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),si(u,o),u.userData.mimeType=o.mimeType||Qx(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[it.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Js,un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new $s,un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return at}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[it.KHR_MATERIALS_UNLIT]){let u=i[it.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ue(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Pt),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,lt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=pt);let h=r.alphaMode||Th.OPAQUE;if(h===Th.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Th.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Sn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ce(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Sn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Sn){let u=r.emissiveFactor;a.emissive=new Ue().setRGB(u[0],u[1],u[2],Pt)}return r.emissiveTexture!==void 0&&o!==Sn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,lt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),si(u,r),t.associations.set(u,{materials:e}),r.extensions&&bs(i,u,r),u})}createUniqueName(e){let t=bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return zd(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=Jx(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[it.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=zd(new Ye,l,t),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?jx(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let v=h[d],g=o[d],p,b=l[d];if(g.mode===On.TRIANGLES||g.mode===On.TRIANGLE_STRIP||g.mode===On.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new qr(v,b):new $e(v,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===On.TRIANGLE_STRIP?p.geometry=bh(p.geometry,wo):g.mode===On.TRIANGLE_FAN&&(p.geometry=bh(p.geometry,cr));else if(g.mode===On.LINES)p=new Zr(v,b);else if(g.mode===On.LINE_STRIP)p=new os(v,b);else if(g.mode===On.LINE_LOOP)p=new jr(v,b);else if(g.mode===On.POINTS)p=new as(v,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&$x(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),si(p,r),g.extensions&&bs(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&bs(i,u[0],r),u[0];let f=new yt;r.extensions&&bs(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ct(Ht.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new bi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),si(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Ve;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Yr(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],m=i.samplers[d.sampler],v=d.target,g=v.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,b=i.parameters!==void 0?i.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(m),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],v=u[3],g=u[4],p=[];for(let S=0,T=f.length;S<T;S++){let D=f[S],k=d[S],F=m[S],O=v[S],A=g[S];if(D===void 0)continue;D.updateMatrix&&D.updateMatrix();let R=n._createAnimationTracks(D,k,F,O,A);if(R)for(let B=0;B<R.length;B++)p.push(R[B])}let b=new uo(r,void 0,p);return si(b,i),b})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,ev)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new js:l.length>1?h=new yt:l.length===1?h=l[0]:h=new dt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),si(h,r),r.extensions&&bs(n,h,r),r.matrix!==void 0){let u=new Ve;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new yt;n.name&&(r.name=i.createUniqueName(n.name)),si(r,n),n.extensions&&bs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof un||f instanceof Dt)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];qi[r.path]===qi.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(qi[r.path]){case qi.weights:l=Jn;break;case qi.rotation:l=Qn;break;case qi.translation:case qi.scale:l=ei;break;default:n.itemSize===1?l=Jn:l=ei;break}let h=i.interpolation!==void 0?Zx[i.interpolation]:is,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+qi[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Kh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Qn?Zh:Nc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function tv(s,e,t){let n=e.attributes,i=new en;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new ae(c[0],c[1],c[2]),new ae(l[0],l[1],l[2])),a.normalized){let h=Kh(mr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new ae,c=new ae;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let v=Kh(mr[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new hn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function zd(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=jh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return rt.workingColorSpace!==Pt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),si(s,e),tv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Kx(s,e.targets,t):s})}var Cn=Uint8Array,xr=Uint16Array,nv=Int32Array,Vd=new Cn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Hd=new Cn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),iv=new Cn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Gd=function(s,e){for(var t=new xr(31),n=0;n<31;++n)t[n]=e+=1<<s[n-1];for(var i=new nv(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)i[r]=r-t[n]<<5|n;return{b:t,r:i}},Wd=Gd(Vd,2),Xd=Wd.b,sv=Wd.r;Xd[28]=258,sv[258]=28;var qd=Gd(Hd,0),rv=qd.b,F3=qd.r,eu=new xr(32768);for(ft=0;ft<32768;++ft)Ai=(ft&43690)>>1|(ft&21845)<<1,Ai=(Ai&52428)>>2|(Ai&13107)<<2,Ai=(Ai&61680)>>4|(Ai&3855)<<4,eu[ft]=((Ai&65280)>>8|(Ai&255)<<8)>>1;var Ai,ft,Io=(function(s,e,t){for(var n=s.length,i=0,r=new xr(e);i<n;++i)s[i]&&++r[s[i]-1];var o=new xr(e);for(i=1;i<e;++i)o[i]=o[i-1]+r[i-1]<<1;var a;if(t){a=new xr(1<<e);var c=15-e;for(i=0;i<n;++i)if(s[i])for(var l=i<<4|s[i],h=e-s[i],u=o[s[i]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[eu[u]>>c]=l}else for(a=new xr(n),i=0;i<n;++i)s[i]&&(a[i]=eu[o[s[i]-1]++]>>15-s[i]);return a}),Po=new Cn(288);for(ft=0;ft<144;++ft)Po[ft]=8;var ft;for(ft=144;ft<256;++ft)Po[ft]=9;var ft;for(ft=256;ft<280;++ft)Po[ft]=7;var ft;for(ft=280;ft<288;++ft)Po[ft]=8;var ft,Yd=new Cn(32);for(ft=0;ft<32;++ft)Yd[ft]=5;var ft;var ov=Io(Po,9,1);var av=Io(Yd,5,1),Jh=function(s){for(var e=s[0],t=1;t<s.length;++t)s[t]>e&&(e=s[t]);return e},qn=function(s,e,t){var n=e/8|0;return(s[n]|s[n+1]<<8)>>(e&7)&t},Qh=function(s,e){var t=e/8|0;return(s[t]|s[t+1]<<8|s[t+2]<<16)>>(e&7)},cv=function(s){return(s+7)/8|0},lv=function(s,e,t){return(e==null||e<0)&&(e=0),(t==null||t>s.length)&&(t=s.length),new Cn(s.subarray(e,t))};var hv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Rn=function(s,e,t){var n=new Error(e||hv[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,Rn),!t)throw n;return n},Zd=function(s,e,t,n){var i=s.length,r=n?n.length:0,o=i*8,a=!t,c=e.i,l=a||c!=2,h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,m=e.d,v=e.m,g=e.n;if(!i||h&&!d)return a?new Cn(0):t.subarray(0,e.b||0);a&&(t=new Cn(i*3));var p=function(Y){var ne=t.length;if(Y>ne){var W=new Cn(Math.max(ne*2,Y));W.set(t),t=W}};do{if(!d){h=qn(s,u,1);var b=qn(s,u+1,3);if(u+=3,b)if(b==1)d=ov,m=av,v=9,g=5;else if(b==2){var k=qn(s,u,31)+257,F=qn(s,u+10,15)+4,O=k+qn(s,u+5,31)+1;u+=14;for(var A=new Cn(O),R=new Cn(19),B=0;B<F;++B)R[iv[B]]=qn(s,u+B*3,7);u+=F*3;for(var H=Jh(R),$=(1<<H)-1,j=Io(R,H,1),B=0;B<O;){var q=j[qn(s,u,$)];u+=q&15;var S=q>>4;if(S<16)A[B++]=S;else{var Z=0,E=0;for(S==16?(E=3+qn(s,u,3),u+=2,Z=A[B-1]):S==17?(E=3+qn(s,u,7),u+=3):S==18&&(E=11+qn(s,u,127),u+=7);E--;)A[B++]=Z}}var x=A.subarray(0,k),w=A.subarray(k);v=Jh(x),g=Jh(w),d=Io(x,v,1),m=Io(w,g,1)}else Rn(1);else{var S=cv(u)+4,T=s[S-4]|s[S-3]<<8,D=S+T;if(D>i){c&&Rn(0);break}l&&p(f+T),t.set(s.subarray(S,Math.min(D,S+t.length-f)),f),e.b=f+=T,e.p=u=D*8,e.f=h;continue}if(u>o){c&&Rn(0);break}}l&&p(f+131072);for(var y=(1<<v)-1,_=(1<<g)-1,M=u;;M=u){var Z=d[Qh(s,u)&y],L=Z>>4;if(u+=Z&15,u>o){c&&Rn(0);break}if(Z||Rn(2),L<256)t[f++]=L;else if(L==256){M=u,d=null;break}else{var P=L-254;if(L>264){var B=L-257,C=Vd[B];P=qn(s,u,(1<<C)-1)+Xd[B],u+=C}var U=m[Qh(s,u)&_],I=U>>4;U||Rn(3),u+=U&15;var w=rv[I];if(I>3){var C=Hd[I];w+=Qh(s,u)&(1<<C)-1,u+=C}if(u>o){c&&Rn(0);break}l&&p(f+131072);var V=f+P;if(f<w){var X=r-w,G=Math.min(w,V);for(X+f<0&&Rn(3);f<G;++f)t[f]=n[X+f]}for(;f<V;++f)t[f]=t[f-w]}}e.l=d,e.p=M,e.b=f,e.f=h,d&&(h=1,e.m=v,e.d=m,e.n=g)}while(!h&&(l||f<t.length));return f!=t.length&&a?lv(t,0,f):t.subarray(0,f)};var uv=new Cn(0);var fv=function(s){(s[0]!=31||s[1]!=139||s[2]!=8)&&Rn(6,"invalid gzip data");var e=s[3],t=10;e&4&&(t+=(s[10]|s[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!s[t++]);return t+(e&2)},dv=function(s){var e=s.length;return(s[e-4]|s[e-3]<<8|s[e-2]<<16|s[e-1]<<24)>>>0};var pv=function(s,e){return((s[0]&15)!=8||s[0]>>4>7||(s[0]<<8|s[1])%31)&&Rn(6,"invalid zlib data"),(s[1]>>5&1)==+!e&&Rn(6,"invalid zlib data: "+(s[1]&32?"need":"unexpected")+" dictionary"),(s[1]>>3&4)+2};function Fc(s,e){var t=fv(s),n=s.length-t-8,i=dv(s);return(n<0||i>n*1032)&&Rn(6,"invalid gzip data"),Zd(s.subarray(t,-8),{i:2},e&&e.out||new Cn(i),e&&e.dictionary)}function jd(s,e){return Zd(s.subarray(pv(s,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var mv=typeof TextDecoder<"u"&&new TextDecoder,gv=0;try{mv.decode(uv,{stream:!0}),gv=1}catch{}import xv from"./arcade-data.js";async function Kd(s,e){let t=Fc(Uint8Array.from(atob(xv),h=>h.charCodeAt(0))),{scene:n}=await new gr().parseAsync(t.slice().buffer,""),i=new Map,r=document.createElement("canvas");r.width=r.height=1024;let o=r.getContext("2d");for(let[h,u]of["BINDERY","THE  ANCHOR","PANTRY","RIVER  PRESS","FLOWERS","MARKET","GALLERY","COFFEE","BAKERY","TAVERN"].entries()){let f=h*48;o.fillStyle=["#1f3536","#30221b","#233140","#45312b"][h%4],o.fillRect(0,f,1024,48),o.fillStyle="#efcb94",o.fillRect(44,f+5,936,1),o.fillRect(44,f+42,936,1),o.font="bold 32px Georgia,serif",o.textAlign="center",o.save(),o.translate(512,f+34),o.scale(1.58,1),o.fillText(u.split("").join("  "),0,0,486),o.restore();let d=102*h,m=o.createLinearGradient(0,510,0,1e3);m.addColorStop(0,"#1b1c21"),m.addColorStop(.42,["#857668","#88624b","#525861"][h%3]),m.addColorStop(1,"#362720"),o.fillStyle=m,o.fillRect(d,510,102,510);for(let v of[0,1,2]){let g=740+78*v;o.fillStyle="#1a1819",o.fillRect(d,g,102,16);for(let p=0;p<9;p++){let b=17+24*Math.abs(Math.sin(v*14.3+p*2+h*.7));o.fillStyle=["#303031","#b88d5f","#623f2d","#6e5140","#373835"][(v+p*3+h)%5],o.fillRect(d+p*11+1,g-b,9,b)}}o.fillStyle="#221c19",o.fillRect(d+48,510,3,85),o.fillStyle="#ffdfa4",o.fillRect(d+38,595,25,16),o.fillStyle="#aaccff18",o.fillRect(d+13,510,17,460)}let a=new nn(r);a.colorSpace=lt,a.anisotropy=8;let c=new at({map:a,roughness:.37,metalness:.28,emissive:16763266,emissiveMap:a});c.userData.lit=1.22,i.set(c,[]);let l=0;for(let{x:h,z:u,w:f,a:d}of e){for(let m of[0,1]){let g=function(b,S,T,D,k,F,O,A,R){let B=new sn(D,k);B.setAttribute("uv",new ze([F,1024-O,A,1024-O,F,1024-R,A,1024-R].map(H=>H/1024),2)),B.translate(b,S,T).applyMatrix4(v.matrixWorld),i.get(c).push(B)},v=n.getObjectByName("front"+(l+m)%3);v.position.set(h,4,u),v.scale.set(f/9,1,1),v.rotation.y=d+Math.PI*m,v.updateMatrixWorld(!0);let p=(l+m*4)%10;g(0,2.437,4.516,8.32,.251,5,p*48+2,1019,p*48+46);for(let b=0;b<5;b++){if(b===[2,1,3][(l+m)%3])continue;let S=(b+p)%10*102;g(1.678*(b-2),1.031,4.306,1.357,1.061,S+2,516,S+98,959)}v.traverse(b=>{if(!b.isMesh)return;let S=b.material;S.name==="Opal"&&(S.userData.lit=.83),i.has(S)||i.set(S,[]),i.get(S).push(b.geometry.clone().applyMatrix4(b.matrixWorld))})}l++}for(let[h,u]of i){let f=new $e(pr(u),h);f.name="Waterfront / "+h.name,s.add(f),u.forEach(d=>d.dispose())}}import vv from"./asset-data.js";async function $d(s){let e=Fc(Uint8Array.from(atob(vv),n=>n.charCodeAt(0))),{scene:t}=await new gr().parseAsync(e.slice().buffer,"");for(let n of["empire","wtc"]){let i=t.getObjectByName(n);if(!i)throw new Error("Missing crown "+n);i.position.set(0,0,0),i.traverse(r=>{if(!r.isMesh)return;r.castShadow=r.receiveShadow=!0;let o=r.material;n==="empire"&&o.name==="Satin nickel"&&o.color.multiplyScalar(1.18),o.name==="Opal"&&(o.userData.lit=1.28),o.name==="Beacon"&&(o.userData.lit=1.3)}),s[n].add(i)}}var Oc=[{id:771026,bin:1015847,x:7.13,z:-15.09,w:14.25,d:30.18,h:28.54,roofFeet:93.62,source:"Photogrammetric",ring:[[7.13,-15.06],[7.06,15.09],[-7.13,15.06],[-7.06,-15.09]]},{id:1054992,bin:1015848,x:17.9,z:-15.07,w:7.42,d:30.16,h:17.68,roofFeet:58,source:"Other (Manual)",ring:[[3.71,-15.07],[3.65,15.08],[-3.71,15.07],[-3.65,-15.08]]},{id:821409,bin:1015849,x:32.89,z:-14.66,w:22.67,d:30.95,h:46.01,roofFeet:150.95,source:"Photogrammetric",ring:[[-4.09,-15.46],[3.76,-15.45],[9.3,-15.43],[11.34,-15.43],[11.28,14.66],[11.28,14.96],[11.27,15.48],[0,15.45],[-11.34,15.43],[-11.34,15.03],[-11.34,14.67],[-11.27,-15.48]]},{id:712902,bin:1015850,x:59.34,z:-13.39,w:15.08,d:26.88,h:45.86,roofFeet:150.47,source:"Photogrammetric",ring:[[7.54,-12.28],[7.5,3.73],[7.49,11.91],[7.48,13.44],[2.77,13.43],[-7.54,13.41],[-7.54,13.4],[-7.48,-13.44],[7.54,-13.41]]},{id:89691,bin:1015851,x:70.8,z:-13.57,w:7.94,d:24.21,h:18.88,roofFeet:61.94,source:"Photogrammetric",ring:[[3.96,-6.6],[3.95,-1.6],[3.92,12.11],[-3.97,12.09],[-3.96,3.91],[-3.92,-12.11],[3.97,-12.09]]}];var Kt=Math.PI,ri=ae,tu=43,Tt=()=>(tu=Math.imul(tu,1664525)+1013904223>>>0)/4294967296,Bc=s=>s[Math.floor(Tt()*s.length)],Qe=(s,e=.08,t=.68,n={})=>new at({color:s,metalness:e,roughness:t,...n});function Yn(s,e,t){let n=document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"),s,e);let i=new nn(n);return i.colorSpace=lt,i.anisotropy=8,i.wrapS=i.wrapT=zt,i}function Ri(s,e,t,n=0,i=0,r=0){let o=new $e(e,t);return o.position.set(n,i,r),s.add(o),o}function In(s,e,t,n,i,r=0,o=0,a=192){return Ri(s,new fn(e,e,t,a),i,r,n,o)}function Ss(s,e,t,n,i,r=.3){let o=new er(e.map(([c,l])=>new Ce(c,-l))),a=new ao(o,{depth:t,bevelEnabled:r>0,bevelThickness:r,bevelSize:r,bevelSegments:2});return a.rotateX(-Kt/2),Ri(s,a,i,0,n)}function Zn(s,e=0,t=0,n=0,i=0){let r=new yt;return s.add(r),r.position.set(e,t,n),r.rotation.y=i,r}function oi(s,e=1){return s.userData.lit=e,s}function Qd(){tu=43;for(let s=0;s<8870;s++)Tt()}function Yi(s,e,t=0){let n=s==="#ae5b3e"||s==="#82604b",i=s==="#ebd7b6"||s==="#e6d5c0",r=[];for(let c=0;c<288;c++)r.push([Tt(),Tt(),Tt(),Tt()]);let o=c=>Yn(512,1536,l=>{if(l.fillStyle=c?"black":s,l.fillRect(0,0,512,1536),!c&&t!==1){let h=n?4:i?14.222222222222221:10.666666666666666,u=n?10:i?32:22,f=t+s.charCodeAt(2)*13,d=()=>(f=Math.imul(1664525,f)+1013904223>>>0)/4294967296;for(let m=0;m*h<1536;m++)for(let v=-u*(m%2)/2;v<512;v+=u)l.fillStyle="rgba(33,19,13,"+(.025+d()*(n?.249:.103))+")",l.fillRect(v,m*h,u-.62,h-.78),n||(l.fillStyle="#140f101a",l.fillRect(v,m*h,u,1));if(n)for(let m=0;m<18;m++)l.fillStyle="#360e0833",l.fillRect(0,m*1536/18+2,512,5),l.fillStyle="#ffe6be45",l.fillRect(0,m*1536/18+7,512,1)}for(let h=0;h<16;h++)for(let u=0;u<18;u++){let[f,d,m,v]=r[u*16+h],g=h*32,p=u*1536/18,b=[18,30,22,15][t],S=[53,73,58,43][t],T=g+16-b/2,D=p+(t===1?6:15);if(c===2){l.fillStyle="#c0c20b",l.fillRect(g,p,32,86),l.fillStyle="#094dac",l.fillRect(T,D,b,S),l.fillStyle="#f7e32a",l.fillRect(T-2,D+S,b+4,3);continue}else if(c)l.fillStyle=d>.6?"#ffb764":m>.4?"#fff5df":"#ffdb80",l.globalAlpha=f>(t===1?.807:.786)?.43+m*.52:.016,l.fillRect(T+1,D+2,b-2,S-2),l.fillStyle="#190e06",l.globalAlpha=.67,d>.54&&l.fillRect(T+1,D+2,b*(.13+m*.22),S-3),m>.5&&(l.fillRect(T+b*.34,D+S*(.67+.09*v),b*.56,S*(.32-.09*v)),l.fillRect(T+b*.52,D+S*.56,b*.24,S*.21)),n&&h%3===1&&(l.globalAlpha=.942,l.fillRect(T,D+S*.74,b,S*.26)),v>.43&&m>.72&&(l.globalAlpha=.89,l.fillRect(T+1,D+1,b*.26,S-1)),l.globalAlpha=.48,l.fillRect(T,D,b,S*v*.54),l.fillRect(T,D+S*.86,b,S*.14),l.globalAlpha=1;else{if(l.fillStyle="rgba(0,0,0,"+(.022+f*.08)+")",l.fillRect(g,p,32,86),l.fillStyle="#352f2948",l.fillRect(T-2,D-3,b+4,S+7),l.fillStyle=n?"#ebbc8487":t===1?"#9ea8a965":"#ffffff98",l.fillRect(T-2,D+S+1,b+4,3),t!==1&&(l.fillStyle="#1f16123c",l.fillRect(T-1,D+S+4,b+3,3),l.fillStyle="#37282355",l.fillRect(T-1,D-1,b+2,1.6),n)){let F=t===3?6:4;l.fillStyle="#542c20aa",l.fillRect(T-2,D-1-F,b+4,F),l.fillStyle="#f2bc9544";for(let O=0;O<7;O++)l.fillRect(T-1+(b+3)*O/7,D-1-F,1,F)}let k=l.createLinearGradient(T,D,T,D+S);if(k.addColorStop(0,e),k.addColorStop(.89,"#131a26"),k.addColorStop(1,"#2b3241"),l.fillStyle=k,l.fillRect(T,D,b,S),l.fillStyle="rgba(255,243,222,"+(.016+.26*d*d)+")",l.fillRect(T,D,b,S),m>.48){let F=S*v*.7;if(l.fillStyle="#e5d8bb44",l.fillRect(T,D,b,F),l.fillStyle="#29292960",l.fillRect(T,D+F,b,2),v>.33)for(let O=4;O<F-2;O+=4)l.fillRect(T,D+O,b,.86)}if(t===1){let F=.36+.16*Math.cos(h*1.14)+.25*Math.sin(h*.26+u*.47);l.fillStyle="#121d2c4c",l.fillRect(T,D+S*F,b,S*(1-F)),l.fillStyle="#e4f3ff30",l.fillRect(T,D,1.4,S)}else l.fillStyle="#16161752",l.fillRect(T-1,D-2,b+2,4),l.fillRect(T+b-2,D,2,S),l.fillStyle="#fff2df73",l.fillRect(T-1,D,1.1,S),l.fillRect(T-2,D-4,b+4,1.55),d>.71&&(l.fillStyle="#ecd4b13a",l.fillRect(T+2,D+2,b*.27,S-6));n&&h%3===1&&(l.fillStyle="#a78e7877",l.fillRect(T+1,D+S*.75,b-2,S*.23),l.fillStyle="#1d242bcc",l.fillRect(T+2,D+S*.78,b-5,S*.14),l.fillStyle="#b19b8d66",l.fillRect(T+2,D+S*.83,b-4,1.8)),l.fillStyle="#131e2b96",l.fillRect(T,D,b,5),l.fillRect(T,D,2,S)}l.fillStyle=c?"#17100a":n?"#251f1bc3":"#1f2d3677",l.fillRect(T,D+S*.54,b,2),(t===2||t===1&&h%4===0)&&l.fillRect(g+15,D,1.6,S),(t===3||t===0&&h%3===0)&&l.fillRect(T,D+S*.22,b,2.4)}}),a=o(2);return a.colorSpace=An,oi(Qe(16777215,t===1?.91:.78,1,{map:o(!1),roughnessMap:a,metalnessMap:a,bumpMap:a,bumpScale:t===1?.025:.056,emissive:16761991,emissiveMap:o(!0),emissiveIntensity:0}),1.67)}var Ci=[Yi("#ebd7b6","#354755"),Yi("#625344","#24313b"),Yi("#b2c5ca","#6392ad",1),Yi("#7092a2","#285570",1),Yi("#ae5b3e","#293947",3),Qe(12036762),Qe(4736835,.36),Qe(12896457,.7,.28),oi(Qe(15517065,.5,.28,{emissive:16753457,emissiveIntensity:0}),2),oi(Qe(15726064,.5,.23,{emissive:16771003,emissiveIntensity:0}),1.7),oi(Qe(11154209,.25,.4,{emissive:16724753,emissiveIntensity:0}),2.8),Yi("#c1ac91","#364855",2),Yi("#e6d5c0","#50606a",3),Yi("#82604b","#302c29",2),Qe(9864306),Qe(9074528),Qe(5396573),Qe(13800234,.72,.25)],Jd=Yn(512,512,(s,e,t)=>{let n=175,i=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,r=s.createImageData(e,t);for(let o=0;o<e*t;o++){let a=o%e,c=Math.floor(o/e),l=73+40*(i()-.5)+3*Math.cos(a*Math.PI/128+.28*Math.sin(c*Math.PI/256))+3*Math.sin((c+a)*Math.PI/64);r.data.set([l,l+2,l+4,255],o*4)}s.putImageData(r,0,0);for(let o=0;o<45;o++){let a=i()*e,c=i()*t;s.strokeStyle="#130f0c33",s.lineWidth=.8,s.beginPath(),s.moveTo(a,c);for(let l=0;l<12;l++)s.lineTo(a+=i()*9-3,c+=i()*9-2);s.stroke()}});Ci[40]=Qe(16777215,.085,.62,{map:Jd,bumpMap:Jd,bumpScale:.014});function zc(s,e=1){let t=new Map;function n(o,a){let c=t.get(a);c||(c={p:[],uv:[],idx:[]},t.set(a,c));let l=c.p.length/3,h=new ri(...o[0]),u=new ri(...o[1]).sub(h).cross(new ri(...o[2]).sub(h)).normalize(),f=e*(a===2||a===3?2.1:2.9),d=e*4.1,m=1e6,v=-1e6,g=Math.hypot(u.x,u.z)||1,p=o.map(([T,D,k])=>{let F=(T*u.z-k*u.x)/g;return m=Math.min(m,F),v=Math.max(v,F),[F,D]}),b=Math.floor(16*Math.abs(Math.sin(o[0][0]*.745+o[0][2]*1.14))),S=Math.max(1,Math.round((v-m)/f));for(let T=0;T<o.length;T++)c.p.push(...o[T]),a===40?c.uv.push(o[T][0]/14,o[T][2]/14):c.uv.push((p[T][0]-m)/Math.max(.01,v-m)*S/16+b/16,p[T][1]/(18*d)),T>=2&&c.idx.push(l,l+T-1,l+T)}function i(o,a,c,l,h,u,f,d){let m=Math.cos(f),v=Math.sin(f),g=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([b,S])=>[o+(m*l*b+v*h*S)/2,c,a+(m*h*S-v*l*b)/2]),p=g.map(([b,S,T])=>[b,S+u,T]);for(let b=0;b<4;b++){let S=(b+1)%4;n([g[b],p[b],p[S],g[S]],d)}n(p.reverse(),[0,1,2,3,4,11,12,13].includes(d)?16:d),n(g,6)}function r(){for(let[o,{p:a,uv:c,idx:l}]of t){let h=new Ye;h.setAttribute("position",new ze(a,3)),h.setAttribute("uv",new ze(c,2)),h.setIndex(l),h.computeVertexNormals();let u=Ci[o].clone();u.side=pt,Ri(s,h,u)}}return{faces:n,box:i,finish:r}}function ep(s){let e=new yt;e.name="Garment lofts \xB7 W 32nd St",s.add(e);let t=["SULLIVAN   &   CO.","BOOKS","R I V E R   H O U S E","FULTON    CAFE","DELI"],n=[2836800,5780531,3485486,8730406,2508615],i=Yn(1536,640,F=>{for(let A=0;A<5;A++){let R=A*128;F.fillStyle="#"+n[A].toString(16),F.fillRect(0,R,1536,128),F.strokeStyle="#bc9c62",F.lineWidth=4,F.strokeRect(8,R+7,1264,114),F.fillStyle="#f6d39a",F.textAlign="center",F.textBaseline="middle",F.font="bold 85px Georgia, serif",F.fillText(t[A],1280*.5,R+67,1280*.84),F.strokeRect(1352,R+8,112,112),F.font="bold 86px Georgia, serif",F.fillText(t[A][0],1408,R+68,96)}}),r=Qe(16777215,.06,.81),o=Qe(16777215,.04,.74);Ao(r,"brick"),Ao(o,"concrete"),r.color.setRGB(4.9,6.3,6.8),o.color.setRGB(2.94,3.32,4.28);let a=Qe(16777215,.64,.39),c=Qe(16777215,.12,.69),l=Qe(16777215,.49,.288),h=oi(Qe(16777215,.32,.31,{emissive:16759666}),.78),u=oi(Qe(16777215,.2,.41,{emissive:16763511}),1.9);h.onBeforeCompile=F=>{F.vertexShader=`varying vec3 bay;
`+F.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bay=position;`),F.fragmentShader=`varying vec3 bay;
`+F.fragmentShader.replace("#include <emissivemap_fragment>",`
     #include <emissivemap_fragment>
     float seed=vColor.r;
     float blend=fract(seed*27.);
     float shade=fract(bay.x*1.39+floor(bay.y*.54)*.76);
     float back=.54+.46*smoothstep(.12,.46,shade);
     totalEmissiveRadiance*=mix(vec3(.95,.78,.56),vec3(.95,1.19,1.5),blend)*(.41+1.06*seed)*back;
   `)};let f=oi(Qe(16777215,.23,.52,{map:i,emissiveMap:i,emissive:16761216}),.56),d=new Map,m=new Ue;function v(F,O,A,R,B,H,$){let j=d.get(F);j||(j={p:[],c:[],uv:[],i:[]},d.set(F,j));let q=j.p.length/3;m.setHex(O);let Z=Math.abs(A[0]-R[0])>Math.abs(A[2]-R[2])?0:2,E=Math.abs(A[1]-B[1])>1e-4?1:2-Z,x=F===r?2.18:5.4,w=0;for(let y of H?[A,R,B,H]:[A,R,B])j.p.push(...y),j.c.push(m.r,m.g,m.b),$?j.uv.push(...$[w++]):j.uv.push(y[Z]/x,y[E]/x);j.i.push(q,q+1,q+2),H&&j.i.push(q,q+2,q+3)}function g(F,O,A,R,B,H,$,j){let q=A-H/2,Z=A+H/2,E=B-j/2,x=B+j/2,w=R+$;v(F,O,[q,R,x],[Z,R,x],[Z,w,x],[q,w,x]),v(F,O,[Z,R,E],[q,R,E],[q,w,E],[Z,w,E]),v(F,O,[q,R,E],[q,R,x],[q,w,x],[q,w,E]),v(F,O,[Z,R,x],[Z,R,E],[Z,w,E],[Z,w,x]),v(F,O,[q,w,x],[Z,w,x],[Z,w,E],[q,w,E]),v(F,O,[q,R,E],[Z,R,E],[Z,R,x],[q,R,x])}let p=3683890,b=10977867,S=8550762,T=13680546,D=207,k=()=>(D=Math.imul(D,16807)>>>0)/4294967296;for(let F=0;F<Oc.length;F++){let O=Oc[F],A=O.x*.7-38,R=O.z*.47+41,B=O.h*.49,H=O.w*.7-.27,$=O.d*.47,j=4+B,q=j-.42,Z=F===2,E=F===3,x=[11365458,12362116,7950658,13548705,9526853][F],w=[13147769,13411707,12359536,13745566,14400406][F],y=E?o:r,_=O.ring.map(([G,Y])=>[A+G*H/O.w,R+Y*.47]),M=_.map(([G,Y])=>new Ce(G,Y)),L=Gn.triangulateShape(M,[]);for(let G=0;G<_.length;G++){let Y=_[G],ne=_[(G+1)%_.length],W=(oe,le)=>[oe[0],le,oe[1]];v(o,S,W(Y,q),W(Y,j),W(ne,j),W(ne,q));let K=(oe,le)=>[A+(oe[0]-A)*(1-.48/H),le,R+(oe[1]-R)*(1-2.25/$)];v(c,3221543,K(Y,4),K(Y,q),K(ne,q),K(ne,4))}for(let G of L)v(o,5854546,...G.map(Y=>[_[Y][0],j,_[Y][1]]));for(let G of[-1,1])g(o,S,A,j,R+G*($/2-.12),H,.39,.21),g(o,S,A+G*(H/2-.11),j,R,.21,.39,$-.34),g(a,7894393,A,j+.39,R+G*($/2-.12),H+.05,.055,.26),g(a,7894393,A+G*(H/2-.11),j+.39,R,.26,.055,$-.38);let P=A-H*.21;g(y,x,P,j,R-$*.195,H*.37,1.28,2.8),g(a,p,P,j+1.28,R-$*.195,H*.37+.25,.14,3.05);let C=R-$*.195+1.4,U=H*.37,I=(G,Y,ne,W,K,oe,le,fe)=>g(G,Y,P+ne,j+W,C+K,oe,le,fe);I(a,5394507,0,.02,.04,.69,1.08,.1),I(a,p,0,1.09,.087,.86,.089,.22),I(o,S,0,0,.19,.97,.084,.41),I(a,b,.19,.399,.131,.144,.052,.085),I(l,9016727,0,.597,.111,.415,.394,.055);for(let G of[-1,1]){I(a,7829101,G*.362,.047,.08,.079,1.05,.144),I(a,p,G*U*.5,.4,-1.57,.084,.572,.96);for(let Y of[.49,.65,.81])I(a,S,G*(U*.5+.055),Y,-1.57,.105,.074,.84);I(a,S,0,1.389,-1.4+G*1.495,U+.274,.091,.097)}if(F===4||Z||F===0){let G=P+U*.184,Y=C-1.87,ne=(W,K,oe)=>[G+K*Math.cos(W*Math.PI/6),j+oe,Y+K*Math.sin(W*Math.PI/6)];for(let W=0;W<12;W++){for(let[K,oe,le,fe,J]of[[1.415,.399,1.567,.315,p],[1.56,.245,1.988,.245,S],[1.988,.245,2.076,.245,p],[2.076,.41,2.19,.305,S]])v(a,J,ne(W,oe,K),ne(W,fe,le),ne(W+1,fe,le),ne(W+1,oe,K));v(a,8881531,ne(W,.305,2.19),ne(0,0,2.245),ne(W+1,.305,2.19))}}for(let G=0;G<1+F%2;G++){let Y=A+H*.22,ne=R-2.3+G*1.94;g(a,10132630,Y,j,ne,1.15,.81,1.52),g(a,p,Y,j+.81,ne,.982,.038,1.24);for(let W=-2;W<=2;W++)g(a,S,Y,j+.85,ne+W*.22,.968,.04,.063);g(a,6645858,Y,j+.636,ne,1.199,.088,1.58),g(a,p,Y,j+.109,ne+.766,.879,.428,.047);for(let W of[.18,.313,.446])g(a,S,Y,j+W,ne+.811,.87,.063,.064);for(let W of[-1,1])g(a,p,Y+W*.582,j+.062,ne,.043,.53,.106)}for(let G of[-1,1]){let Y=A+G*(H*.5-.44),ne=R+$*.26;g(r,x,Y,j,ne,.47,1.25,.62),g(o,T,Y,j+1.25,ne,.59,.12,.77),g(a,p,Y,j+1.37,ne,.33,.31,.38)}if(F===2||F===0){let G=A+.06*H,Y=R+$*.16;for(let K of[-1,1])for(let oe of[-1,1])g(a,p,G+K*.82,j,Y+oe*.82,.11,1.48,.11);g(a,p,G,j+1.24,Y,2.16,.15,2.16);for(let K of[-1,1]){let oe=Y+K*.82;for(let le of[-1,1]){let fe=G+.82*le,J=G-.82*le;v(a,p,[fe,j,oe],[J,j+1.16,oe],[J,j+1.27,oe],[fe,j+.11,oe])}}let ne=(K,oe,le)=>[G+Math.cos(Math.PI*K/8)*oe,j+le,Y+Math.sin(Math.PI*K/8)*oe];for(let K=0;K<16;K++){let oe=(le,fe,J,ie,Q)=>v(ie,Q,ne(K,J,le),ne(K,J,le+fe),ne(K+1,J,le+fe),ne(K+1,J,le));oe(1.35,2.13,1.24,c,K%2?7555890:8412484);for(let le of[1.34,1.69,2.58,3.27,3.46])oe(le,.083,1.27,a,p);v(a,6512217,ne(K,1.42,3.49),ne(0,0,4.2),ne(K+1,1.42,3.49))}let W=G+1.46;for(let K of[-1,1]){let oe=Y+K*.287;g(a,p,W,j,oe,.086,3.79,.084);for(let le of[.76,1.61,3.29])g(a,S,G+1.238,j+le,oe,.516,.084,.097)}for(let K=0;K<10;K++)g(a,p,W,j+.201+K*.368,Y,.085,.078,.559)}if(Z||E||F===1){let G=A+(Z?-H*.29:0),Y=R+$*.213,ne=Z?3.6:2.51,W=j+.33,K=W+.52;g(a,5591634,G,j,Y,ne+.1,.33,2.02);for(let oe of[-1,1]){let le=G+oe*ne/2;v(a,S,[le,W,Y-1],[le,K,Y],[le,W,Y+1]);let fe=(J,ie,Q,se,pe)=>v(se,pe,[J,W+Q,Y+oe],[ie,W+Q,Y+oe],[ie,K+Q,Y],[J,K+Q,Y]);fe(G-ne/2,G+ne/2,0,l,oe>0?5793899:3623255);for(let J=0;J<=5;J++){let ie=G+ne*(J*.2-.5);fe(ie-.052,ie+.052,.023,a,p)}}g(a,S,G,K-.03,Y,ne+.14,.103,.126)}if(Z||F===0||E){let G=A+.22*H,Y=R-2.3;g(a,7434088,G-.37,j+.15,Y-1.03,1.16,.41,.6),g(a,9735550,A+.022*H,j+.15,Y-1.03,.31*H,.41,.6);for(let ne of[-1,0,1])g(a,5656387,A+H*(.046+.063*ne),j+.137,Y-1.03,.095,.46,.647)}let V=[5,2,9,9,3][F],X=(q-7.31)/V;for(let G of[1,-1]){let Y=R+G*($*.5-.06),ne=[5,2,6,5,2][F],W=(H-.56)/ne,K=(Q,se,pe,z,N,te,re,de)=>g(Q,se,pe,z,Y+G*N,te,re,de),oe=(Q,se,pe,z,N,te,re)=>v(Q,se,[pe,z,Y+G*re],[pe+N,z,Y+G*re],[pe+N,z+te,Y+G*re],[pe,z+te,Y+G*re]),le=(Q,se,pe,z,N,te,re,de)=>{let ue=pe-te*.5,ve=pe+te*.5,_e=Y+G*N,Ee=_e-G*de;oe(Q,se,ue,z,te,re,N),v(Q,se,[ue,z+re,_e],[ve,z+re,_e],[ve,z+re,Ee],[ue,z+re,Ee]);for(let Le of[ue,ve])v(Q,se,[Le,z,_e],[Le,z,Ee],[Le,z+re,Ee],[Le,z+re,_e])};K(o,S,A,4,-.45,H,.14,1.3),K(a,p,A,6.61,-.39,H,.21,1.46),K(o,T,A,7.08,.01,H+.12,.23,.66),K(a,p,A,6.84,0,H,.26,.42);let fe=Math.max(2,Math.round(H/2.52)),J=(H-.44)/fe;for(let Q=0;Q<fe;Q++){let se=A+J*(Q-(fe-1)/2),pe=Q===Math.floor(fe*.43);if(G<0){let z=Q===(F%2?fe-1:0),N=J-.168;if(K(y,x,se,4.14,-.53,J,2.47,.57),K(o,w,se+J*.5-.07,4.14,-.118,.166,2.47,.571),K(a,p,se,4.14,-.153,N,2.21,.215),K(a,S,se,6.347,-.067,N+.083,.197,.366),z)K(c,n[F],se,4.14,-.04,N*.723,2.105,.084),oe(l,5858923,se-N*.286,5.107,N*.572,.84,.015),K(a,b,se+N*.22,4.826,.038,.144,.064,.121),K(a,p,se,5.083,.052,.073,.904,.092),K(a,p,se,6.272,.202,N,.137,.698),K(u,15913890,se,6.154,.292,.54,.117,.163),K(o,S,se,3.969,.211,N,.169,.541);else{oe(c,F%2?6514787:5923431,se-N*.455,4.161,N*.91,2.123,-.02);for(let te=0;te<8;te++){let re=4.274+te*.244;te===5?(oe(l,2503747,se-N*.4,re,N*.8,.204,.007),oe(a,S,se-.041,re,.082,.21,.026)):oe(a,4343879,se-N*.453,re,N*.906,.051,.008)}K(a,p,se,4.14,.037,N,.108,.149),K(o,S,se,3.958,.302,N,.178,.759)}if(!pe)for(let te=0;te<4;te++)k();continue}if(oe(c,4667442,se-J*.5,4.14,J,2.47,-.956),oe(h,Z?8936768:6898738,se-J*.405,4.64,J*.81,1.52,-.89),K(a,p,se+J*.5-.04,4.13,-.44,.15,2.58,1.13),K(a,b,se+J*.5-.04,4.2,.16,.049,2.42,.057),K(a,p,se,6.04,.06,J,.093,.12),K(a,p,se,4.15,.06,.07,1.95,.12),pe){K(c,3157033,se,4.16,-.18,J-.18,1.84,.14);for(let z of[-1,1]){let N=se+z*J*.228;oe(l,3952731,N-J*.19,4.49,J*.38,1.39,-.075),le(a,b,N,4.26,-.021,J*.405,.145,.086),K(a,b,se+z*.127,4.73,.104,.061,.555,.082);for(let te of[4.735,5.2])K(a,b,se+z*.127,te,.01,.081,.073,.18)}if(K(o,S,se,4,.32,J,.13,.53),G>0){K(o,T,se,3.986,.694,J+.09,.075,.23),le(a,b,se,5.93,.169,J-.07,.101,.22),oe(l,5326392,se-J*.45,6.138,J*.9,.357,-.07);for(let z of[-1,1])oe(a,b,se+z*J*.21-.037,6.11,.074,.412,.05)}}else{K(a,4340792,se,4.14,-.038,J,.34,.33),K(a,b,se,4.46,.13,J,.052,.09),K(a,p,se,5.19,-.58,J-.12,.062,.39);for(let z=0;z<4;z++){let N=[8144182,4809579,11371095,6909520][(z+F+Q)%4],te=.16+k()*.22,re=se+J*(z-1.5)*.178;G>0&&Z&&(Q+z)%4===1?(le(c,N,re,5.255,-.416,.337,.089,.235),le(c,T,re+.025,5.344,-.434,.276,.087,.224)):(G<0||F===1||(z+Q+F)%5!==0)&&le(c,N,re,5.255,-.427,F===1?.152:.228,te,.226),G>0&&Z&&(Q+z)%2===0&&(le(c,8214585,re,4.552,-.39,J*.302,.122,.257),le(c,z?12819050:5398877,re,4.674,-.439,J*.237,te*.88,.207)),G>0&&F===1&&(le(c,N,re,4.554,-.332,.253,.26+te*.49,.225),oe(c,T,re-.088,4.776,.176,.063,-.311))}if(G>0&&(le(a,p,se,4.472,-.208,J-.13,.081,.53),le(a,b,se,4.181,.168,J-.092,.093,.09),E||F===4)){le(c,F===4?5596997:8082746,se,4.554,-.28,J*.68,.212,.38),le(o,T,se,4.759,-.24,J*.704,.084,.434);for(let z of[-1,1])le(c,14861466,se+z*.29,4.85,-.34,.185,.145,.16)}K(a,p,se,6.25,-.47,.067,.37,.067),K(u,16768417,se,6.11,-.47,.27,.15,.22),G>0&&K(a,b,se,6.248,-.47,.41,.085,.339)}}for(let Q of[-1,1]){let se=A+Q*(H/2-.17);K(o,w,se,4,-.34,.37,3.14,1.49),K(o,T,se,4.12,.04,.46,.32,.94),K(o,T,se,6.42,.09,.44,.14,.86)}if(G===1){let Q=Math.min(H-.54,Z?7.65:5.35),se=Y+.34,pe=1-(F+1)/5+.004,z=1-F/5-.004,N=Y+.431;K(a,p,A,6.522,.302,Q+.108,.553,.176),v(f,16777215,[A-Q/2,6.54,N],[A+Q/2,6.54,N],[A+Q/2,7.06,N],[A-Q/2,7.06,N],[[.002,pe],[.831,pe],[.831,z],[.002,z]]);for(let te of[-1,1])K(a,b,A,6.785+te*.27,.398,Q+.107,.055,.141);if(F!==1&&F!==4){let te=A+H*.5-.151;K(a,p,te,6.793,.896,.131,.126,1.56),K(a,b,te,6.54,.357,.179,.461,.24),v(a,p,[te,6.419,Y+.31],[te,6.781,Y+1.16],[te,6.781,Y+1.34],[te,6.334,Y+.31]),K(c,n[F],te,5.824,1.221,.128,.929,.854);for(let re of[-1,1]){let de=te+re*.072,ue=Y+1.221+.401*re,ve=Y+1.221-.401*re;v(f,16777215,[de,5.88,ue],[de,5.88,ve],[de,6.687,ve],[de,6.687,ue],[[.877,pe],[.957,pe],[.957,z],[.877,z]])}for(let re of[5.818,6.705])K(a,b,te,re,1.221,.177,.076,.904)}if(Z){let te=A+J*(Math.floor(fe*.43)-(fe-1)/2),re=J*.594;K(l,6312775,te,6.12,.898,re*2,.104,1.625),K(a,b,te,6.074,1.686,re*2+.192,.164,.131);for(let de of[-1,1]){let ue=te+de*re;K(a,p,ue,6.096,.894,.118,.145,1.618),v(a,b,[ue,6.19,Y+1.59],[ue,6.41,Y+.157],[ue,6.493,Y+.157],[ue,6.273,Y+1.59]),K(u,16768417,te+de*.76,6.023,1.26,.212,.124,.217)}}if(!Z)for(let te=0;te<fe;te++){let re=A+J*(te-(fe-1)/2),de=re-J*.486,ue=re+J*.486;v(c,n[F],[de,6.16,se+.82],[ue,6.16,se+.82],[ue,6.48,se-.17],[de,6.48,se-.17]),K(c,n[F],re,5.91,1.15,J*.97,.26,.055),oe(c,15388320,de,5.955,ue-de,.053,1.19);for(let ve of[de,ue])v(c,n[F],[ve,6.16,se+.82],[ve,6.48,se-.17],[ve,6.09,se-.17]);if(F===1||F===4)for(let ve=0;ve<3;ve++){let _e=de+(ve+.14)*(ue-de)/3,Ee=_e+(ue-de)*.112;v(c,13285012,[_e,6.174,se+.82],[Ee,6.174,se+.82],[Ee,6.494,se-.17],[_e,6.494,se-.17])}}}let ie=Z?.35:E?.31:.27;for(let Q=0;Q<=ne;Q++){let se=A+(Q-ne*.5)*W;if(K(y,x,se,7.31,-.235,ie,q-7.31,.5),Z||E){let pe=Z?Q%2===0:Q===0||Q===ne||Q===1||Q===ne-1,z=Z?12029545:13284245;if(G<0||!pe)K(o,w,se,7.36,.045,.145,q-7.36,.17);else{K(o,z,se,7.33,.122,ie+.09,q-7.49,.33),K(o,w,se,7.57,.301,ie-.12,q-8.19,.11);for(let N of[7.31,7.31+X*2,q-.52])K(o,z,se,N,.149,ie+.24,.22,.52),K(o,T,se,N+.22,.18,ie+.32,.094,.54)}}}for(let Q of[-1,1])if(K(y,x,A+Q*(H/2-.14),7.31,-.39,.28,q-7.31,.91),G>0)for(let se=7.31;se<q-.44;se+=.52)K(o,w,A+Q*(H/2-.155),se,.08,.3,.487,.21);for(let Q=0;Q<V;Q++){let se=7.31+X*Q,pe=X*(Z?.718:.64),z=se+(X-pe)*.49;K(y,x,A,se,-.25,H,z-se,.5),K(y,x,A,z+pe,-.25,H,se+X-z-pe,.5),(E||Q===0)&&K(o,w,A,se,.02,H,.09,.26),G>0&&(Q===2||Q===V-1)&&V>3&&(K(o,w,A,se-.16,.089,H+.038,.186,.498),K(a,p,A,se-.218,.064,H+.018,.066,.43),K(o,T,A,se+.026,.112,H+.065,.077,.58));for(let N=0;N<ne;N++){let te=A+(N-(ne-1)*.5)*W,re=te-(W-ie)*.5,de=W-ie,ue=k()<(Z?.31:.24),ve=ue?h:l,_e=ue?[7754546,10319696,12817507,14067303][(Q*5+N*3+F)%4]:[3228238,5201248,2373699,3557717][Math.floor(k()*4)],Ee=(F*31+Q*7+N*13)%11,Le=G<0?-.27:ue?-.475:-.33,Re=ue?0:Math.sin(Ee*2.1)*.027,De=Y+G*Le,He=Y+G*(Le+Re);if(v(ve,_e,[re,z,De],[re+de,z,De],[re+de,z+pe,He],[re,z+pe,He]),G>0&&ue){let me=Ee%2?re:re+de-.195;oe(c,6574141,me,z,.195,pe,-.393),Ee<6&&(oe(c,4537138,re+.11,z,de*.46,pe*.21,-.374),oe(c,5456691,re+.34,z+pe*.21,.25,pe*.176,-.36))}if(k()<.56){let me=pe*(.14+k()*.48);oe(c,ue?9595205:Ee%2?9406587:6379854,re,z+pe-me,de,me,-.25)}let he=pe*(Z?.646:E?.55:.48);if(oe(a,p,re,z+he,de,.076,-.185),G>0){let me=z+he+.076;v(a,7037524,[re,me,Y-.19],[re+de,me,Y-.19],[re+de,me,Y-.301],[re,me,Y-.301]);for(let we of[-1,1]){let ce=te+we*de*.5,ye=ce-we*.08;v(Z?a:o,Z?6443845:10982007,[ce,z,Y+.02],[ye,z,Y-.168],[ye,z+pe,Y-.168],[ce,z+pe,Y+.02])}}oe(a,p,re,z+pe-.067,de,.067,-.18);for(let me of[0,1])oe(a,p,re+(de-.065)*me,z,.065,pe,-.165);if(Z||E||F===1)for(let me=1;me<=(Z?2:1);me++)oe(a,p,re+de*me/(Z?3:2)-.034,z,.068,pe,-.17);if(K(o,w,te,z-.092,-.01,de+.15,.105,.48),G>0&&E&&Q>0&&Q!==2&&Q!==V-1&&(oe(o,10061682,re+.018,se-.17,de-.036,.337,.045),K(o,12364434,te,se-.12,.096,de-.164,.241,.132)),G>0&&(Z&&(Q===V-1||Q===1)||F===0&&Q===V-1||F===1&&Q===1)){let me=(we,ce,ye)=>[re-.037+(de+.074)*we/7,z+pe-.121+.224*Math.sin(Math.PI*we/7)+ce,ye+Y];for(let we=0;we<7;we++){let ce=we===3,ye=ce?.22:.157,Se=ce?.283:.171,Pe=me(we,0,Se),Ae=me(we+1,0,Se);v(o,ce?T:we%2?w:11438953,Pe,Ae,me(we+1,ye,Se),me(we,ye,Se)),v(o,9467479,Pe,me(we,0,-.18),me(we+1,0,-.18),Ae),v(o,w,me(we,ye,Se),me(we+1,ye,Se),me(we+1,ye,.001),me(we,ye,.001))}}else G>0&&!Z&&Q===V-1&&(K(o,T,te,z+pe,.03,de+.12,.121,.31),K(o,w,te,z+pe-.061,.12,.226,.24,.23));if(G>0&&Q%4===2&&N===1&&!Z){K(a,12169895,te,z,.12,.76,.344,.53);for(let me=0;me<2;me++)oe(a,p,te-.31,z+.072+.132*me,.62,.069,.398)}}}K(o,w,A,q-.18,.018,H+.055,.19,.42),K(a,p,A,q+.02,.107,H+.066,.14,.45);for(let Q=0;Q<ne*3;Q++)le(o,T,A+((Q+.5)/(ne*3)-.5)*H,q+.16,.339,.152,.18,.36);if(K(o,w,A,q+.34,.115,H+.078,.13,.57),G>0&&(Z||E)){K(o,w,A,q+.474,.194,H+.19,.123,.75),K(a,S,A,q+.601,.196,H+.21,.087,.797);for(let Q=0;Q<=ne;Q++){let se=A+(Q-ne*.5)*W;le(o,w,se,q-.52,.44,.453,.303,.33),le(o,T,se,q-.24,.56,.544,.168,.447),le(a,b,se,q-.433,.465,.263,.122,.048)}}if((F===0||F===3||Z)&&G>0){let Q=A+(Z?-2*W:F===0?-.64:1.23),se=Z?W*1.44:W*1.58,pe=2828582,z=(N,te,re,de,ue,ve,_e)=>{let Ee=Y+ue;v(a,_e,[N,re,Ee],[te,de,Ee],[te,de+ve,Ee],[N,re+ve,Ee]),v(a,6840405,[N,re+ve,Ee],[te,de+ve,Ee],[te,de+ve,Ee-.075],[N,re+ve,Ee-.075])};for(let N=0;N<V;N++){let te=7.5+N*X;K(a,pe,Q,te,.244,se,.1,.426),K(a,pe,Q,te,.982,se,.11,.189),K(a,p,Q,te+.69,1.066,se,.077,.096);for(let ue of[-1,1]){let ve=Q+ue*se*.393;K(a,p,ve,te,.672,se*.213,.094,.434),K(a,p,Q+ue*(se*.5-.038),te+.693,.59,.083,.079,.964);let _e=ve+ue*.073;v(a,pe,[_e,te-.58,Y+.11],[_e,te,Y+.975],[_e,te,Y+.775],[_e,te-.437,Y+.11]),K(a,p,_e,te-.35,.16,.126,.31,.273)}for(let ue=-3;ue<=3;ue++)oe(a,p,Q+(se-.08)*ue/6-.039,te,.078,.708,1.083);if(!N){let ue=Q-se*.32;for(let ve of[-1,1])K(a,pe,ue+ve*.294,te-1.57,1.212,.076,1.74,.116);for(let ve=0;ve<5;ve++)K(a,pe,ue,te-1.42+.328*ve,1.213,.581,.068,.078)}if(!N)continue;let re=Q+(N%2?1:-1)*se*.328,de=2*Q-re;for(let ue of[.49,.925]){z(re,de,te-X,te,ue,.127,pe),z(re,de,te-X+.663,te+.663,ue,.076,p);for(let ve of[.29,.714]){let _e=re+(de-re)*ve;oe(a,p,_e-.036,te-X*(1-ve)+.09,.072,.589,ue-.023)}}for(let ue=1;ue<9;ue++){let ve=re+(de-re)*ue/9,_e=te-X*(1-ue/9)+.079,Ee=Math.abs(de-re)/18;v(a,5459527,[ve-Ee,_e,Y+.424],[ve+Ee,_e,Y+.424],[ve+Ee,_e,Y+.905],[ve-Ee,_e,Y+.905]);let Le=ve+Math.sign(re-de)*Ee;v(a,pe,[Le,_e,Y+.424],[Le,_e,Y+.905],[Le,_e-.074,Y+.905],[Le,_e-.074,Y+.424])}}}}for(let G of[-1,1]){let Y=A+G*(H/2-.113),ne=Oc[F+G],W=ne&&Math.abs(ne.x-O.x)-(ne.w+O.w)*.5<.35?ne.h*.49+4.68:4;g(o,w,Y,7.08,R,.373,.23,$-.06);let K=Y+.137*G,oe=K-G*.194,le=R-$*.5+.033,fe=R+$*.5-.033,J=(pe,z,N,te,re,de,ue)=>v(pe,z,[N,de,te],[N,ue,te],[N,ue,re],[N,de,re]),ie=(pe,z,N,te,re,de,ue,ve)=>g(pe,z,K+re*G,te,R+N,ve,ue,de),Q=(pe,z,N,te,re,de,ue)=>J(pe,z,K+re*G,R+N-de/2,R+N+de/2,te,te+ue);if(W===4){let pe=($-2.66)/4;ie(o,S,0,3.966,.084,$-.55,.42,.262),ie(a,p,0,6.499,.128,$-.51,.202,.46),ie(c,n[F],0,6.632,.177,$-.54,.43,.259),ie(o,T,0,7.069,.148,$-.44,.235,.428);for(let ve=0;ve<=4;ve++){let _e=(ve-2)*pe;if(ie(o,w,_e,4.19,.163,.263,2.33,.412),ie(o,T,_e,4.165,.162,.409,.428,.489),ie(a,b,_e,6.276,.217,.355,.166,.361),ve===4)continue;let Ee=_e+pe*.5,Le=ve===(F%2?1:2),Re=pe-.243;Q(a,p,Ee,4.253,.038,Re,2.246);for(let De of[-1,1]){let He=Ee+De*Re*.233;Q((ve+F+De)%3?l:h,Le?3490375:6705474,He,Le?4.49:4.79,.087,Re*.425,Le?1.51:1.21),Q(l,5923938,He,6.115,.089,Re*.425,.304),Le?ie(a,b,Ee+De*.112,4.91,.185,.067,.434,.122):(ve+De+F)%2&&Q(c,9926232,He,5.71,.108,Re*.425,.287)}ie(a,p,Ee,4.32,.092,.079,2.161,.122),ie(a,b,Ee,6.019,.124,Re,.091,.106),Le?(ie(o,S,Ee,3.97,.353,Re,.263,.617),ie(a,p,Ee,6.119,.528,Re+.18,.122,.972),ie(u,16768417,Ee,6.062,.607,.595,.085,.222)):ie(o,w,Ee,4.421,.128,Re,.316,.39)}let z=K+G*.335,N=R-G*3.16,te=R+G*3.16,re=1-(F+1)/5+.005,de=1-F/5-.005;v(f,16777215,[z,6.689,te],[z,6.689,N],[z,7.033,N],[z,7.033,te],[[.003,re],[.83,re],[.83,de],[.003,de]]);let ue=-$*.5+.829;ie(a,5722696,ue,4.068,.177,.153,q-4.068,.16),ie(a,p,ue,4.068,.188,.231,1.181,.245);for(let ve=6.46;ve<q;ve+=2*X)ie(a,S,ue,ve,.135,.278,.11,.314)}W<q-.37&&(ie(a,p,0,q+.03,.06,$-.32,.133,.226),ie(o,w,0,q+.285,.081,$-.32,.156,.289));let se=4;for(let pe=0;pe<V;pe++){let z=7.31+pe*X+.31,N=z+X*.61;if(z<W)continue;J(y,x,K,le,fe,se,z),se=N;let te=le;for(let re=-2;re<=2;re++){let de=R+re*1.97,ue=de-.43,ve=de+.43;J(y,x,K,te,ue,z,N),te=ve;for(let Ee of[ue,ve])v(y,x,[K,z,Ee],[oe,z,Ee],[oe,N,Ee],[K,N,Ee]);v(o,S,[K,N,ue],[K,N,ve],[oe,N,ve],[oe,N,ue]);let _e=(pe*7+re*11+F*3+G+55)%13;J(_e<3?h:l,_e<3?9267266:_e%3?3623255:2372923,oe,ue,ve,z,N),(_e===1||_e>9)&&J(c,_e===1?11438421:7562840,oe+.046*G,ue,ve,N-X*.157,N),J(a,p,oe+.077*G,ue,ve,z+X*.32,z+X*.32+.081);for(let Ee of[ue,ve-.058])J(a,p,oe+.091*G,Ee,Ee+.058,z,N);if(ie(o,w,de-R,z-.076,.023,1.045,.113,.214),ie(o,E?T:w,de-R,N-.018,.024,1.039,.129,.146),_e===2&&W===4){ie(a,12367784,de-R,z+.037,.129,.658,.308,.498);for(let Ee of[.122,.242])Q(a,p,de-R,z+Ee,.401,.536,.063)}v(o,w,[oe,z,ue],[oe,z,ve],[K,z,ve],[K,z,ue])}J(y,x,K,te,fe,z,N)}J(y,x,K,le,fe,se,q)}}for(let[F,O]of d){let A=new Ye;for(let[B,H,$]of[["position",O.p,3],["color",O.c,3],["uv",O.uv,2]])A.setAttribute(B,new ze(H,$));A.setIndex(O.i),A.computeVertexNormals(),F.vertexColors=!0,F.side=pt;let R=new $e(A,F);R.name="West 32nd Street \xB7 "+e.children.length,R.castShadow=R.receiveShadow=!0,e.add(R)}return e}var _v=[[-55,-99,13,13,68,6],[-32,-103,15,20,83,0],[-13,-106,15,18,66,1],[5,-106,12,21,103,7],[32,-104,12,18,62,5],[46,-102,11,17,102,3],[67,-97,12,11,67,2],[82,-94,12,9,44,1],[-89,-70,11,17,72,0],[-74,-71,15,17,98,4],[-57,-68,13,21,54,1],[-32,-69,14,18,105,2],[-15,-69,13,18,78,6],[4,-69,19,21,94,0],[35,-70,15,17,68,7],[48,-68,7,21,42,6],[69,-68,13,20,89,4],[85,-71,12,18,61,1],[101,-66,11,17,69,0],[-89,-57,11,6,26,5],[-34,-39,11,11,49,5],[-21,-39,11,11,58,7],[-5,-39,15,11,41,1],[12,-39,11,11,75,6],[33,-39,12,11,66,0],[47,-39,9,11,49,1],[-109,-41,10,14,46,6],[-113,-21,13,19,65,2],[-110,0,12,17,37,5],[-86,5,11,13,46,7],[-71,5,13,14,57,1],[-55,4,11,14,38,0],[-34,6,9,13,28,5],[-4,7,13,13,29,6],[46,9,9,8,27,5],[35,32,12,13,27,0]];function tp(s){let e=s.faces,t=4.1*.51;for(let[n,i,r,o,a,c]of _v){let g=function(y,_,M){for(let L=0;L<4;L++)M(v[L],L%2?_:y,(L%2?y:_)*.5,L)},p=function(y,_,M,L,P,C,U){e([y(_,L,C),y(M,L,C),y(M,P,C),y(_,P,C)],U)},b=function(y,_,M,L){for(let P=1;P<L.length;P++){let[C,U]=L[P-1],[I,V,X]=L[P];e([y(_,U,C),y(M,U,C),y(M,V,I),y(_,V,I)],X)}},S=function(y,_,M,L,P,C,U,I){let V=(X,G,Y)=>y(_+P*(X/3-1),M+C*Math.sin(Math.PI*X/6)+Y,G);for(let X=0;X<6;X++)e([V(X,L,0),V(X+1,L,0),V(X+1,L+.16,0),V(X,L+.16,0)],6),e([V(X,L+.16,0),V(X+1,L+.16,0),V(X+1,L+.16,U),V(X,L+.16,U)],I)},T=function(y,_,M,L,P,C,U,I,V,X=0){let G=_-C/2,Y=_+C/2,ne=P+U;p(y,G+X,Y-X,M,L,ne,I);for(let W of[-1,1]){let K=W<0?G:Y,oe=K-X*W,le=X?ne-X:P;X&&e([y(K,M,P),y(K,M,le),y(K,L,le),y(K,L,P)],V),e([y(K,M,le),y(oe,M,ne),y(oe,L,ne),y(K,L,le)],X?I:V)}},D=function(y,_,M,L){let P=y/2,C=_/2;return[[P-L,C],[-P+L,C],[-P,C-L],[-P,-C+L],[-P+L,-C],[P-L,-C],[P,-C+L],[P,C-L]].map(([U,I])=>[n+U,M,i+I])},k=function(y,_,M,L,P,C,U,I,V=I){let X=D(y,_,M,U),G=D(L,P,C,U);for(let Y=0;Y<8;Y++){let ne=(Y+1)%8;e([X[Y],X[ne],G[ne],G[Y]],Y%2?V:I)}},F=function(y,_,M,L){let P=f?.18:c===2?.43:.31;k(y,_,M-.6,y+2*P,_+2*P,M-.36,L,d),k(y+2*P,_+2*P,M-.36,y+2*P,_+2*P,M-.12,L,h),k(y+2*P,_+2*P,M-.12,y-.19,_-.19,M,L,f?16:14),e(D(y-.19,_-.19,M,L),6)},O=function(y,_,M,L,P,C,U,I,V){let X=Math.min(.54,C*.31),G=_-C,Y=_+C,ne=G+X,W=Y-X,K=M-.025,oe=M+U;p(y,ne,W,L,P,oe,I);for(let[fe,J]of[[G,ne],[Y,W]])e([y(fe,L,K),y(J,L,oe),y(J,P,oe),y(fe,P,K)],f?16:h),p(y,J-.082,J+.082,L,P,oe+.038,h);for(let fe of[L,P])e([y(G,fe,M-.03),y(Y,fe,M-.03),y(W,fe,oe+.055),y(ne,fe,oe+.055)],16);let le=Math.max(1,Math.round((W-ne)/(I===2||I===3?1.071:1.479)));for(let fe=2;fe<le;fe+=2)T(y,ne+(W-ne)*fe/le,L,P,oe-.022,.17,.121,h,6);p(y,ne,W,L,L+.31,oe+.031,d),p(y,ne,W,P-.35,P,oe+.032,h);for(let fe=Math.ceil((L+.82)/t);fe*t<P-.89;fe+=V){let J=fe*t;p(y,ne-.08,W+.08,J-.16,J+.14,oe+.069,f?16:14)}},A=function(y,_,M,L){if(_-y<.83){m(y,M,L,_-y,h);return}let P=Math.min(M*.104,L*.104,[.37,.56,.47,.3,.72,.27,.39,.44][c]);if(k(M,L,y,M,L,_-.6,P,u,c===6?16:f?1:h),f&&_-y>9){let C=[D(M,L,y+.25,P),D(M,L,_-.66,P)];for(let U=1;U<8;U+=2){let I=(U+1)%8,V=(X,G)=>X.map((Y,ne)=>ne===1?Y:Y+Math.sign(Y-(ne?i:n))*G);for(let[X,G]of[[U,I],[I,U]]){let Y=(ne,W,K)=>V(ne[X].map((oe,le)=>oe+(ne[G][le]-oe)*W),K);e([Y(C[0],0,-.01),Y(C[0],.26,.158),Y(C[1],.26,.158),Y(C[1],0,-.01)],h),e([Y(C[0],.26,.158),Y(C[0],.26,-.016),Y(C[1],.26,-.016),Y(C[1],.26,.158)],16)}}}g(M,L,(C,U,I,V)=>{let X=U-2*P,G=Math.max(2,Math.round(X/((u===2||u===3?2.1:2.9)*.51))),Y=X/G,ne=_-y>11,W=[.32,.2,.39,.35,.21,.38,.23,.36][c],K=f&&ne&&X>6.4,oe=c===5&&ne&&X>=8.5,le=f?(V+l)%2===0?0:(V>1?1:-1)*Y*.64:0,fe=Math.min(X*.29,Y*(l%2?1.85:2.23)),J=c===6?.61:c===5?.52:.72;if(K||oe){let Q=y+Math.round((_-y)*.56/t)*t,se=c===6?l%2?3:1:c===5?13:c===4||u===2?3:2;K&&_-y>32?(O(C,le,I,y+1.01,Q-.74,fe,J,se,3),O(C,le,I,Q+.62,_-1.06,fe,J,se,3),b(C,le-fe,le+fe,[[I,Q-.85],[I+J+.08,Q-.66,16],[I+J+.08,Q-.42,h],[I+.175,Q-.42,16],[I+.175,Q+.4,6],[I+J+.08,Q+.4,14],[I+J+.08,Q+.69,h],[I,Q+.69,16]])):O(C,le,I,y+1.23,_-1.63,fe,J,se,oe?2:3)}for(let Q=0;Q<=G;Q++){let se=Q===0||Q===G,pe=Math.min(Q,G-Q),z=se||(c===0||c===7)&&pe%3===0||c===2&&pe%2===0;if(!z&&Q%2&&(c===5||f||!ne))continue;let N=(Q-G*.5)*Y+(se?(Q?-1:1)*.13:0);if((K||oe)&&Math.abs(N-le)<fe-.26)continue;let te=se?Math.max(.32,W*1.6):z?W*1.63:W,re=se?.33:z?.38:f?.145:.18;if(T(C,N,y,_-.27,I-.015,te,re,h,f?6:14,z&&ne?.081:0),re>.26&&e([C(N-te*.5,_-.27,I),C(N+te*.5,_-.27,I),C(N+te*.36,_-.27,I+re-.015),C(N-te*.36,_-.27,I+re-.015)],h),c===2&&z&&ne){let de=_-Math.min(5,(_-y)*.31),ue=C(N,_-.46,I+.39),ve=C(N,de+.54,I+.74);e([C(N-te*.34,de,I+.37),ve,ue],14),e([ve,C(N+te*.34,de,I+.37),ue],5)}}let ie=[4,3,5,1,3,3,4,4][c];for(let Q=Math.ceil((y+.83)/t);Q*t<_-.82;Q+=ie){let se=Q*t+.055,pe=X/2,z=f?.105:.16;p(C,-pe,pe,se-.14,se+.09,I+z,d),f||e([C(-pe,se+.09,I+z),C(pe,se+.09,I+z),C(pe,se+.22,I),C(-pe,se+.22,I)],h)}if(y<7.31&&_-y>4.23){let Q=X/2,se=y+1.18;if(b(C,-Q,Q,[[I,se-.36],[I+.43,se-.22,6],[I+.43,se+.17,h],[I+.17,se+.29,14],[I,se+.29,16]]),c===5){let pe=X/(G%2?G:Math.max(G,4));for(let z of[-1,1]){let N=z*(Q-pe*.61);S(C,N,_-1.93,I+.04,pe*.51,.44,.25,14)}}}if(ne&&[0,2,7].includes(c)){let Q=Math.min(Y*1.06,X*.22),se=_-Math.min(3.25,(_-y)*.23);p(C,-Q,Q,y,se,I+.425,1);for(let z of[-1,1]){let N=z*Q;e([C(N,y,I),C(N,y,I+.425),C(N,se,I+.425),C(N,se,I)],14)}for(let z=-1;z<=1;z++)T(C,Q*z,y,se+.1,I+.38,z===0?.24:.35,z===0?.16:.25,h,14);if(X>8.8&&_-y>15)for(let z of[-1,1]){let N=z*(X*.5-.83),te=_-1.79,re=I+.482;T(C,N,y,te,I-.035,.89,.517,h,14,.117),p(C,N-.169,N+.169,y+.39,te-.47,re+.028,c===7?6:15);let de=C(N,te+.85,I+.01);e([C(N-.329,te,re),C(N+.329,te,re),de],14)}let pe=C(0,se+1.06,I+.82);for(let z of[-1,1]){let N=C(z*(Q+.19),se,I+.62),te=C(0,se,I+.62),re=C(0,se+1.78,I);e([N,te,pe],d),e([N,pe,re],h)}}if(c===5&&ne&&V%2===0)for(let Q=-1;Q<=1;Q++){let se=Q*Y;T(C,se,_-3.13,_-.22,I+.12,.55,.31,15,6)}}),F(M,L,_,P)},w=function(y,_,M,L,P,C,U,I){let V=(Y,ne)=>Array.from({length:U},(W,K)=>{let oe=K*Math.PI*2/U;return[n+M+ne*Math.cos(oe),Y,i+L+ne*Math.sin(oe)]}),X=V(y,P),G=V(_,C);for(let Y=0;Y<U;Y++){let ne=(Y+1)%U;e(C===0?[X[Y],X[ne],G[Y]]:[X[Y],X[ne],G[ne],G[Y]],I)}C&&e(G.reverse(),I)},l=Math.abs(n*31+i*13)%23,h=[14,7,5,5,7,15,6,l%2?14:5][c],u=[l%3===0?13:11,l%3?3:2,0,12,2,4,1,l%2?12:11][c],f=c===1||c===4||c===6,d=c===5?6:c===2?14:f?16:h,m=(y,_,M,L,P,C=0,U=0)=>s(n+C,i+U,_,M,L,P,y),v=[(y,_,M)=>[n+y,_,i+M],(y,_,M)=>[n-M,_,i+y],(y,_,M)=>[n-y,_,i-M],(y,_,M)=>[n+M,_,i-y]];m(3.95,r,o,.42,16),g(r,o,(y,_,M,L)=>{let P=Math.max(3,Math.round((_-1)/2.16)),C=(_-.82)/P,U=L===l%4;p(y,-_/2+.34,_/2-.34,4.37,7.16,M-.34,f?3:1);let I=(P%2?0:.5)*C,V=U||L%2===0,X=c===5||a<40,G=_*.5-.27,Y=(ne,W)=>b(y,ne,W,[[M-.349,4.37],[M-.124,4.37,16],[M-.124,4.61,d],[M-.34,4.68,h]]);V?(Y(-G,I-.46*C),Y(I+.46*C,G)):Y(-G,G),p(y,-G,G,6.74,6.99,M-.28,6);for(let ne=0;ne<=P;ne++){let W=-_/2+.41+ne*C,K=ne===0||ne===P;T(y,W,4.35,7.07,M-.35,K?.86:.25,K?.55:.37,h,d,K?.12:0);let oe=W+C*.5;if(ne===P||V&&Math.abs(oe-I)<.01)continue;let le=W+(ne===0?.42:.115),fe=W+C-(ne===P-1?.42:.115);p(y,le,fe,6.19,6.31,M-.224,6),(ne+l+L)%4===0&&p(y,le+.047,fe-.047,6.34,6.55,M-.264,8),!f&&X&&(ne+l)%2===0&&S(y,(le+fe)/2,6.23,M-.16,(fe-le)/2,.39,.165,h)}if(V){let ne=I-C*.47,W=I+C*.47;p(y,ne,W,4.4,6.31,M-.18,6);for(let oe of[-1,1]){let le=I+oe*C*.22;p(y,le-.19*C,le+.19*C,4.51,6.21,M-.125,f?2:3)}p(y,ne,W,6.36,6.61,M-.17,8);let K=n===-89?.53:U?1.12:.69;b(y,ne+.04,W-.04,[[M+.28,4.01],[M+.28,4.16,16],[M+.12,4.16,14],[M+.12,4.41,h],[M-.16,4.41,14]]),p(y,I-.046,I+.046,4.41,6.28,M-.089,7);for(let oe of[-1,1])p(y,I+oe*.108-.024,I+oe*.108+.024,5.13,5.54,M-.071,17);for(let oe of[ne-.48,W+.48])e([y(oe,6.37,M-.34),y(oe,6.37,M+K),y(oe,6.58,M+K),y(oe,6.68,M-.34)],16);if(e([y(ne-.48,6.37,M-.34),y(W+.48,6.37,M-.34),y(W+.48,6.37,M+K),y(ne-.48,6.37,M+K)],6),e([y(ne-.48,6.68,M-.34),y(W+.48,6.68,M-.34),y(W+.48,6.58,M+K),y(ne-.48,6.58,M+K)],16),p(y,ne-.48,W+.48,6.37,6.58,M+K,c===5?15:f?7:6),X&&L%2===0){let oe=Math.min(2.07,C*1.03);p(y,I-oe*.5,I+oe*.5,6.25,6.72,M+K+.03,30+(l+L)%3)}else f||p(y,ne-.36,W+.36,6.42,6.5,M+K+.023,17)}}),m(6.99,r+.49,o+.49,.31,h);let R=a+4,B=r,H=o;if([0,2,7].includes(c)){let y=7.3;for(let[_,M,L]of c===7?[[.34,1,1],[.68,.94,.74],[.89,.78,.69],[1,.57,.51]]:[[.22,1,1],[.34,.86,.86],[.84,.73,.7],[.93,.66,.6],[1,.5,.47]]){B=r*M,H=o*L;let P=4+_*a;if(P>y+.2){if(A(y,P,B,H),_<1&&B>8)for(let C of[-1,1])for(let U of[-1,1]){let I=C*(B*.5-.55),V=U*(H*.5-.55);m(P-.19,.69,.69,.78,h,I,V),m(P+.59,.55,.55,.19,14,I,V)}y=P}}if(c===2){let _=D(B*.96,H*.96,R,.34),M=[n,R+.112*a,i],L=(P,C,U)=>P.map((I,V)=>I+(C[V]-I)*U);for(let P=0;P<8;P++){let C=_[P],U=_[(P+1)%8];if(e([C,U,M],P%2?14:6),P%2)continue;for(let X of[.23,.77]){let G=L(C,U,X),Y=L(G,M,.88),ne=L(C,U,X-.043),W=L(C,U,X+.043);G[1]+=.43,e([G,ne,Y],16),e([G,Y,W],14)}let[I,,V]=C;s(I,V,.46,.46,a*.048,h,R-.37),s(I,V,.22,.22,1.56,14,R+a*.048-.37)}m(R+a*.1,.27,.27,a*.08,7),m(R+a*.18,.32,.32,.37,10);continue}}else if(c===4){let y=R*.76,_=ne=>R-(ne/B+.5)*.156*a;A(7.3,y,B,H),g(B,H,(ne,W,K,oe)=>{let le=Q=>_(ne(Q,0,K)[0]-n),fe=-W/2,J=W/2;e([ne(fe,y,K),ne(J,y,K),ne(J,le(J),K),ne(fe,le(fe),K)],3);let ie=Math.max(4,Math.round(W/2.17));for(let Q=0;Q<=ie;Q++){let se=(Q/ie-.5)*W;T(ne,se,y,le(se),K-.04,Q===0||Q===ie?.36:.17,.23,7,16)}e([ne(fe,le(fe)-.39,K+.25),ne(J,le(J)-.39,K+.25),ne(J,le(J)+.19,K+.25),ne(fe,le(fe)+.19,K+.25)],16),e([ne(fe,le(fe)+.19,K+.25),ne(J,le(J)+.19,K+.25),ne(J,le(J)+.19,K-.1),ne(fe,le(fe)+.19,K-.1)],7)});let M=(ne,W,K=0)=>[n+ne,_(ne)+K,i+W],L=(ne,W,K,oe,le,fe)=>e([M(ne,K,le),M(W,K,le),M(W,oe,le),M(ne,oe,le)],fe);L(-B/2,B/2,-H/2,H/2,0,16);for(let ne=0;ne<4;ne++){let W=(ne-2)*B*.225,K=W+.201*B;for(let oe of[-1,1]){let le=oe*.041*H,fe=oe*.449*H;L(W,K,le,fe,.128,6);for(let J=0;J<6;J++){let ie=le+(fe-le)*J/6;e([M(W,ie,.128),M(K,ie,.128),M(K,ie+oe*.22,.299),M(W,ie+oe*.22,.299)],14)}}}let P=n>0?1:-1,C=v[P===1?0:2],U=H*.5,I=y-.59,V=C(-B*.4,I,U),X=C(B*.4,I,U),G=C(B*.1,I,U+4.43),Y=C(B*.1,I-.46,U+4.39);e([V,X,G],14),e([V,C(0,I-3,U),Y],16),e([X,C(0,I-3,U),Y],6);for(let ne of[V,X]){let W=([K,oe,le])=>[K,oe+.58,le];e([ne,G,Y],6),e([ne,G,W(G),W(ne)],16)}continue}else A(7.3,R,B,H);if(c===3)for(let y=16;y<R-2.6;y+=18)k(B+.79,H+.79,y,B+.79,H+.79,y+1.69,.43,6),k(B+.79,H+.79,y+1.69,B-.06,H-.06,y+1.96,.43,14),k(B-.07,H-.07,y-.21,B+.79,H+.79,y,.43,14);let $=Math.min(.37,B*.08,H*.08);k(B-.33,H-.33,R,B-.33,H-.33,R+.47,$,d),k(B-.33,H-.33,R+.47,B-.75,H-.75,R+.47,$,h),k(B-.75,H-.75,R+.47,B-.75,H-.75,R,$,16);let j=B*(f?.59:.37),q=H*(c===5?.24:.33),Z=(l%2?1:-1)*B*.092,E=-.115*H,x=1.1+l%6*.28;m(R,j,q,x,f?16:15,Z,E),m(R+x,j+.31,q+.29,.17,14,Z,E);for(let y=0;y<Math.floor(x/.48);y++){let _=R+.18+y*.46;for(let M of[-1,1]){let L=v[M===1?0:2],P=Z*M,C=E*M+q/2+.075;p(L,P-j*.42,P+j*.42,_,_+.16,C,6)}}if(c===5||!f&&B>=8&&H>=10&&l%2===1){let y=.182*B,_=.246*H,M=Math.min(B*.133,H*.117,1.46);for(let C of[-1,1])for(let U of[-1,1])m(R,.18,.18,1.58,6,y+C*M*.63,_+U*M*.63);m(R+1.58,M*2.02,M*2.02,.24,16,y,_),w(R+1.82,R+1.82+2*M,y,_,M,M,12,15),w(R+1.82+2*M,R+1.82+M*2.69,y,_,1.14*M,0,12,6);for(let C of[.48,1.53])w(R+1.82+M*C,R+1.95+M*C,y,_,M+.05,M+.05,12,6);let L=-B*.288,P=H*.232;m(R,1.64,1.02,2.47,34,L,P),m(R+2.47,1.84,1.21,.23,14,L,P);for(let C of[-1,1])w(R+2.7,R+3.13,L+C*.37,P,.228,.221,8,15),w(R+3.13,R+3.29,L+C*.37,P,.27,.27,8,6)}else{let y=Math.abs(n+3*i+c)%4,_=B>9&&y===0?3:2,M=Math.min(2.06,B*.71/_,H*.219),L=H*.243;if(y===2&&B>6&&H>6){let P=B*.68,C=H*.185;m(R,P,C,.86,6,0,L);for(let U=0;U<5;U++)m(R+.86,P*.112,C+.05,.091,16,P*(U-2)*.193,L);for(let U of[-1,1]){m(R,P*.065,C+.11,1.02,14,U*P*.477,L);for(let I=0;I<3;I++)m(R+.21+I*.241,P*.898,.102,.089,7,0,L+U*C*.5)}}else for(let P=0;P<_;P++){let C=(P-(_-1)/2)*M*1.08+(B>8&&y===1?B*.11:0);if(y===3&&P===0){m(R,M,M,.48,16,C,L),w(R+.48,R+1.28,C,L,M*.43,M*.32,12,14),w(R+1.28,R+1.38,C,L,M*.36,M*.35,12,6);continue}m(R,M*.97,M,.47,16,C,L),m(R+.47,M,M,.21,14,C,L),w(R+.68,R+.83,C,L,M*.4,M*.38,8,6),M>1.5&&w(R+.83,R+.93,C,L,M*.127,M*.103,8,14)}if(H>7&&m(R,.41,H*.22,.32,16,Z,H*.069),B>7.5&&H>7.5&&y!==1){let P=R+x+.17,C=Z-j*.075;if(y===2){m(P,j*.81,q*.74,.34,6,Z,E);for(let V=-2;V<=2;V++)m(P+.34,j*.111,q*.68,.109,16,Z+V*j*.156,E)}else for(let V of[-1,1]){let X=C+V*j*.211;w(P,P+.42,X,E,.343,.33,8,6),w(P+.42,P+.64,X,E,.44,.389,8,7)}let U=n+(Z>0?-1:1)*B*.329,I=i-H*.135;s(U,I,B*.123,H*.208,.37,6,R);for(let V of[-1,1]){let X=U+V*B*.07,G=I-H*.11,Y=I+H*.11;e([[X,R+.37,G],[X,R+.37,Y],[U,R+.78,Y],[U,R+.78,G]],16)}for(let V of[I-H*.11,I+H*.11])e([[U-B*.07,R+.37,V],[U+B*.07,R+.37,V],[U,R+.78,V]],14)}}if(a>65&&c!==3&&l%3!==0){let y=R+x+.17;m(y,.234,.234,5.4,7,Z,E),m(y+5.4,.157,.157,2.62,6,Z,E),m(y+8.02,.28,.28,.38,10,Z,E)}}}function np(){let s=new at({vertexColors:!0,metalness:.26,roughness:.38,side:pt});return s.name="coachwork",s.customProgramCacheKey=()=>"fleet-lacquer-v1",s.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 coating; varying vec2 optics;
`+e.vertexShader.replace("#include <color_vertex>",`
   vColor=color*mix(vec3(1.),instanceColor,coating.x);
   optics=coating.yz;
  `),e.fragmentShader=`varying vec2 optics;
`+e.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=optics.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=optics.y;")},s}function ip(s){let e=s===2,t=s===1,n=[],i=[],r=[],o=[],a=(P,C=.54,U=.18,I=0)=>[...new Ue(P).toArray(),I,C,U],c=a(16777215,.36,.3,1),l=a(14408667,.44,.25,1),h=a(2506323,.23,.47),u=a(1516850,.29,.38),f=a(1513241,.85,.02),d=a(2697514,.56,.31),m=a(13290701,.39,.62),v=a(15715957),g=a(15657693),p=a(14711322);function b(P,...C){let U=n.length/3;for(let[I,V,X]of C)n.push(I,V,X),i.push(P[0],P[1],P[2]),r.push(P[3],P[4],P[5]);for(let I=2;I<C.length;I++)o.push(U,U+I-1,U+I)}let S=(P,C,U,I,V,X)=>b(P,[C-V/2,U-X/2,I],[C+V/2,U-X/2,I],[C+V/2,U+X/2,I],[C-V/2,U+X/2,I]),T=(P,C,U,I,V,X)=>b(P,[C,U-X/2,I-V/2],[C,U-X/2,I+V/2],[C,U+X/2,I+V/2],[C,U+X/2,I-V/2]),D=(P,C,U,I,V,X)=>b(P,[C-V/2,U,I-X/2],[C+V/2,U,I-X/2],[C+V/2,U,I+X/2],[C-V/2,U,I+X/2]),k=(P,C,U,I,V=.112)=>[[P+V,U,I],[C-V,U,I],[C,U,I-V],[C,U,V-I],[C-V,U,-I],[P+V,U,-I],[P,U,V-I],[P,U,I-V]],F=(P,C,U,I=!1)=>{for(let V=0;V<8;V++){let X=(V+1)%8;b(P,C[V],C[X],U[X],U[V])}I&&b(P,...U)},O=t||e,A=e?1.28:t?1.043:.91,R=e?.71:t?.665:.613,B=k(-1.391,1.389,.135,.533),H=k(-1.466,1.468,.231,.584),$=k(-1.473,1.472,.49,.59),j=k(-1.415,1.428,R,.547);F(d,B,H),F(c,H,$),F(c,$,j,!0);let q=e?-1.416:t?-1.3:-1.113,Z=e?1.15:t?1.087:1.016,E=e?-1.41:t?-1.205:-.675,x=e?.771:t?.595:.546,w=e?.536:.489,y=k(q,Z,R,.548,.067),_=k(E,x,A,w,.069);F(e?c:h,y,_),F(c,_,k(E+.064,x-.062,A+.049,w-.049,.062),!0);let M=(P,C,U,I,V)=>b(P,[U,R,.552*C],[U+V,R,.552*C],[I+V,A,(w+.004)*C],[I,A,(w+.004)*C]);for(let P of[-1,1]){M(c,P,Z-.112,x-.109,.071),M(d,P,e?.303:-.052,e?.303:-.052,.069),M(c,P,q+.032,E+.032,.068),t&&M(c,P,-.805,-.734,.085),e&&(b(h,[.37,R,.552*P],[1.037,R,.552*P],[.673,A-.032,.542*P],[.37,A-.032,.542*P]),S(d,-.522,.607,.564*P,1.497,.061),S(l,-.534,.987,.552*P,1.364,.371),S(g,-.538,.99,.555*P,1.312,.326),S(p,-.54,.866,.559*P,1.312,.042),S(d,.149,.494,.591*P,.022,.22));let C=Z-.181;D(d,C,R+.043,P*.594,.114,.173),S(c,C,R+.075,P*.676,.11,.064),T(u,C-.057,R+.075,P*.614,.13,.066);for(let U of[e?.394:.053,-.624])S(m,U,R-.096,P*.58,.135,.028);S(d,0,.24,.59*P,1.383,.046),S(d,e?.342:-.016,.385,.592*P,.013,.282),S(p,1.271,.472,.594*P,.129,.048);for(let U of[-.946,.946]){let V=(G,Y,ne)=>[U+Y*Math.cos(G*2*Math.PI/12),.211+Y*Math.sin(G*2*Math.PI/12),P*ne],X=(G,Y,ne)=>b(G,...Array.from({length:12},(W,K)=>V(K,Y,ne)));for(let G=0;G<12;G++)b(f,V(G,.211,.487),V(G+1,.211,.487),V(G+1,.211,.621),V(G,.211,.621)),G<6&&b(d,V(G,.211,.624),V(G+1,.211,.624),V(G+1,.242,.596),V(G,.242,.596));X(f,.211,.621),X(m,.135,.625),X(d,.082,.628),X(m,.046,.631)}t&&(b(f,...Array.from({length:12},(U,I)=>[-.388+Math.cos(I*Math.PI/6)*.13,.441+Math.sin(I*Math.PI/6)*.13,P*.596])),S(c,-.388,.489,.599*P,.144,.041),S(c,-.388,.425,.599*P,.038,.104))}if(T(d,1.475,.374,0,.579,.216),T(m,1.477,.462,0,.635,.028),T(v,1.481,.335,0,.245,.093),T(d,-1.476,.387,0,.39,.158),T(v,-1.48,.382,0,.264,.115),e){b(h,[1.15,R,-.463],[1.15,R,.463],[.782,A-.01,.442],[.782,A-.01,-.442]),T(d,-1.418,.979,0,.017,.549);for(let P of[-1,1])T(u,-1.421,1.037,P*.236,.389,.301)}if(t){F(d,k(-.54,.36,A+.047,.157,.044),k(-.513,.332,A+.105,.149,.04)),F(g,k(-.493,.305,A+.105,.14,.041),k(-.444,.265,A+.248,.102,.04),!0);for(let P of[-1,1])S(d,-.09,A+.178,.132*P,.536,.038)}let L=new Ye;for(let[P,C]of[["position",n],["color",i],["coating",r]])L.setAttribute(P,new ze(C,3));return L.setIndex(o),L.computeVertexNormals(),L}var nM=Math.PI*2,vr=(s,e)=>s-Math.floor(s/e)*e,yv=s=>10-6e-4*s*s,mn=15,Mv=6.76;function rp(s,e,t){let n=vr(s+(e===18?19:8)+(t?15:0),30);return n<11?2:n<13.5?1:0}function bv(s,e,t,n,i,r){let o=i?-1.15:1.15,a=i?4.55:2.25,c=s+o,l=e-o,h=t+o,u=n-o,f=[[c+a,h,1,0],[l,h+a,0,1],[l-a,u,-1,0],[c,u-a,0,-1]],d=Math.PI*a*.5,m=i?3.8:2.7,v=0,g=f.map(([O,A,R,B])=>{let H=(R?l-c:u-h)-2*a,$=v;return v+=H+d,{x:O,z:A,dx:R,dz:B,length:H,start:$,end:v}}),p=[];for(let{x:O,z:A,dx:R,dz:B,length:H,start:$}of g){let j=i?-1:1;for(let q of[-50,18]){if(Math.abs(R?A-q:O-22)>1.2)continue;let Z=(22-O)*R+(q-A)*B-j*Mv;Z>0&&Z<H&&p.push({s:vr(j*($+Z),v),z:q,vertical:!!B})}}function b(O){let A=vr(i?-O:O,v);for(let R of g)if(A<R.end){let B=A-R.start,H=B<R.length?i?B:R.length-B:0;return Math.sqrt(m*m+4.1*H)}return m}function S(O,A){let R=vr(i?-O:O,v);for(let{x:B,z:H,dx:$,dz:j,length:q,start:Z,end:E}of g)if(R<E){let x=R-Z,w=Math.max(0,x-q)/a,y=x<=q?x:q+a*Math.sin(w),_=a*(1-Math.cos(w));A[0]=B+$*y-j*_,A[1]=H+j*y+$*_;return}}let T=[],D=[],k=[];function F(O){return S(O-.52,T),S(O+.52,D),S(O,k),[(k[0]*4+D[0]+T[0])/6,4.016,(k[1]*4+D[1]+T[1])/6,Math.atan2(D[1]-T[1],D[0]-T[0]),0]}return{at:F,total:v,limit:b,stops:p,cruise:r}}function Sv(s){let e=-1/0;function t(n){for(let{fleet:i,limit:r,total:o,stops:a}of s){for(let c of a)c.open=rp(n,c.z,c.vertical)===2;for(let c=0;c<i.length;c++){let l=i[c],h=i[(c+1)%i.length],u=l.v,f=h.s-l.s+(c===i.length-1?o:0),d=Math.max(0,f-l.gap),m=l.lag*2.6,v=Math.sqrt(m*m+h.v*h.v+5.2*d)-m,g=Math.min(l.cruise,r(l.s),v),p=d;for(let S of a){if(S.open){l.pass===S&&(l.pass=null);continue}let T=Math.max(0,vr(S.s-l.s+.01,o)-.01);if(l.pass===S)continue;if(!S.wasClosed&&T<u*.18+u*u/5.6){l.pass=S;continue}p=Math.min(p,T);let D=2.35/(2*mn);g=Math.min(g,Math.sqrt(Math.max(0,4.7*(T-u/(2*mn)))+D*D)-D)}let b=Math.max(u-3.7/mn,Math.min(u+l.accel/mn,g));l.move=Math.min(p,(u+b)*.5/mn),l.next=p<1e-4?0:b,l.ease=Math.min(l.move,Math.max(-l.move,(l.next-u)/(2*mn))),l.lamp+=.35*((l.next<.15||l.next<u-.76/mn?1:0)-l.lamp)}for(let c of a)c.wasClosed=!c.open;for(let c of i)c.prev=c.s,c.s+=c.move,c.v=c.next}}return n=>{let i=Math.floor(n*mn);if(i<e||i-e>mn*90){e=i>90*mn?i-40*mn:-18*mn-1;for(let{fleet:r,stops:o}of s){for(let a of o)a.wasClosed=!1;for(let a of r)a.s=a.start,a.v=3,a.pass=null,a.lamp=0}}for(;e<i;)t(++e/mn);return n*mn-i}}function op(s=!1){let e=[],t=[],n=[];function i(a,...c){let l=e.length/3,h=new Ue(a);for(let u=0;u<c.length;u++){let[f,d,m,v=1]=c[u];e.push(f,d,m),t.push(h.r,h.g,h.b),s&&t.push(v),u>=2&&n.push(l,l+u-1,l+u)}}function r(a,c,l,h,u,f,d){let m=c-.5*u,v=c+.5*u,g=l-f*.5,p=l+f*.5,b=h-d*.5,S=h+d*.5;i(a,[m,g,b],[m,g,S],[m,p,S],[m,p,b]),i(a,[v,g,S],[v,g,b],[v,p,b],[v,p,S]),i(a,[m,g,S],[v,g,S],[v,p,S],[m,p,S]),i(a,[v,g,b],[m,g,b],[m,p,b],[v,p,b]),i(a,[m,p,S],[v,p,S],[v,p,b],[m,p,b]),i(a,[m,g,b],[v,g,b],[v,g,S],[m,g,S])}function o(){let a=new Ye;return a.setAttribute("position",new ze(e,3)),a.setAttribute("color",new ze(t,s?4:3)),a.setIndex(n),a.computeVertexNormals(),a}return{box:r,face:i,finish:o}}function Tv(){let{face:s,box:e,finish:t}=op(!0);for(let o of[-1,1]){e(16774092,1.443,.481,.392*o,.094,.095,.256),e(16716805,-1.441,.484,.386*o,.096,.107,.242);let a=(c,l,h,u,f,d,m,v)=>s(c,[l,.035,o*(h-u),v],[l,.035,o*(h+u),v],[f,.035,o*(d+m),0],[f,.035,o*(d-m),0]);a(16763501,1.42,.401,.235,4.33,.375,.63,.35),a(15941668,-1.46,.405,.19,-2.55,.422,.4,.24)}let n=(o,a,c)=>[[-o,.026,-a,c],[o,.026,-a,c],[o,.026,a,c],[-o,.026,a,c]],i=n(1.21,.485,.63),r=n(1.62,.721,0);s(0,...i);for(let o=0;o<4;o++){let a=(o+1)%4;s(0,i[o],i[a],r[a],r[o])}return t()}function wv(s){return new xt({uniforms:{brightness:{value:1},tunnel:{value:s?0:1}},transparent:!0,depthWrite:!1,side:pt,vertexShader:`
      attribute vec4 color;
      attribute float brake;
        uniform float tunnel;
      varying float stopLight;
      varying vec4 signal;
      void main(){
        signal=color;
        stopLight=position.x<0. && color.r>0.1 ? brake:0.;
        // Let road reflections fall away inside each enclosed anchorage.
        if(color.a<.99 && color.r>.1)
          signal.a*=1.-tunnel*smoothstep(92.,95.6,abs(instanceMatrix[3].x));
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec4 signal;
      uniform float brightness;
      varying float stopLight;
      void main(){
        float on=mix(.31,2.9,brightness)+stopLight*4.;
        if(signal.a>.99)gl_FragColor=vec4(signal.rgb*on,1.);
        else gl_FragColor=vec4(signal.rgb,signal.a*(signal.r>.1?brightness+stopLight*.9:1.));
      }`})}function Ev(s,e){let{box:t,finish:n}=op(),i=[],r=3618356;for(let{at:h,stops:u}of e)for(let f of u){let[d,,m,v]=h(f.s),g=Math.round(Math.cos(v)),p=Math.round(Math.sin(v)),b=(S,T,D,k,F,O,A)=>t(A,d+S*g-D*p,T,m+S*p+D*g,g?k:O,F,g?O:k);b(1.72,4.082,0,.19,.02,2.03,11840410),b(3.35,5.94,2.13,.12,3.84,.12,r),b(3.35,4.31,2.13,.28,.49,.28,r),b(3.35,7.81,1.04,.1,.1,2.31,r),b(3.35,7.27,0,.29,1.09,.46,15245870),b(3.19,7.27,0,.05,.98,.38,r);for(let S=0;S<3;S++)b(3.13,7.7-S*.302,0,.21,.037,.33,r),i.push({stop:f,x:d+g*3.135,y:7.57-S*.302,z:m+p*3.135,i:S})}let o=new $e(n(),new at({vertexColors:!0,metalness:.35,roughness:.57})),a=new kt(new lo(.109,7,4),new Sn,i.length),c=new Ve,l=new Ue;return i.forEach(({x:h,y:u,z:f},d)=>a.setMatrixAt(d,c.makeTranslation(h,u,f))),o.name="Signal poles",a.name="Traffic signals",a.userData.moving=!0,o.raycast=a.raycast=()=>{},s.add(o,a),h=>{let u=!1;i.forEach((f,d)=>{let{stop:m,i:v}=f,g=rp(h,m.z,m.vertical)===v;f.lit!==g&&(f.lit=g,a.setColorAt(d,l.setHex([16720395,16759862,2749331][v]).multiplyScalar(g?3.5:.045)),u=!0)}),u&&(a.instanceColor.needsUpdate=!0)}}function sp(s,e,t,n,i){let r=[],o=[0,0,0];for(let p of e){let{count:b,at:S,total:T,taxiRate:D=.34}=p;p.fleet=[];let k=t()*T;for(let F=0;F<b;F++){let O=t(),A=O<D?1:O<D+.133?2:0,R=(F+(t()-.5)*.48)/b*T+k,B={x:0,y:0,z:0,speed:0,kind:A};i.push(B);let H={kind:A,at:S,s:R,start:R,index:o[A]++,source:B};p.fleet.push(H),r.push(H)}}if(n)for(let{fleet:p,cruise:b}of e)for(let S of p)S.cruise=b*(.95+t()*.11),S.accel=1.48+t()*.69,S.lag=.63+t()*.21,S.gap=4.93+t()*.29;let a=n?Sv(e):null,c=np();function l(p,b,S,T){let D=new kt(p,b,S);return D.frustumCulled=!1,D.name=T,D.raycast=()=>{},D.userData.moving=!0,D.instanceMatrix.setUsage(Ei),s.add(D),D}let h=o.map((p,b)=>l(ip(b),c,p,["Cars","Yellow cabs","Delivery vans"][b])),u=l(Tv(),wv(n),r.length,"Driving lights"),f=new Tn(new Float32Array(r.length),1);u.geometry.setAttribute("brake",f.setUsage(Ei));let d=[14046008,16249055,15658730,3298935,8753816,11776419,4407877,2566194];for(let{index:p,kind:b}of r){let S=b===1?16758037:b===2?16315628:d[Math.floor(t()*d.length)];h[b].setColorAt(p,new Ue(S))}let m=new ae,v=new dt,g=[...h,u];return(p,b)=>{s.updateWorldMatrix(!0,!1);let S=a?.(p);for(let T=0;T<r.length;T++){let{kind:D,at:k,s:F,index:O}=r[T],A=r[T],[R,B,H,$,j,q]=n?k(A.prev+S*(F-A.prev+A.ease*(S-1))):k(p,F);n&&(f.array[T]=A.lamp),m.set(R,B+.39,H).applyMatrix4(s.matrixWorld);let Z=A.source;Z.x=m.x,Z.y=m.y,Z.z=m.z,Z.speed=n?A.v:q*s.scale.x,v.position.set(R,B,H),v.rotation.set(0,-$,j,"YXZ"),v.updateMatrix(),h[D].setMatrixAt(O,v.matrix),u.setMatrixAt(T,v.matrix)}n&&(f.needsUpdate=!0);for(let T of g)T.instanceMatrix.needsUpdate=!0;u.material.uniforms.brightness.value=Math.min(1,b*1.73)}}function ap(s,e){let t=12345,n=()=>(t=t*16807%2147483647)/2147483647,i=[];for(let[f,d,m,v,g,p]of[[-44,22,-84,-50,11,5.7],[22,56,-84,-50,7,5.03],[-44,22,-50,18,14,6.18],[22,56,-50,18,12,5.85],[-44,56,-84,18,22,6.62]])i.push({...bv(f,d,m,v,g===22,p),count:g,taxiRate:v===18?.56:.315});let r=[];for(let f of[-1,1])for(let d of[!1,!0]){let m=(d?9.35:7.06)+f*.35,v=194.8,g=f*(d?1.84:3.76);r.push({total:v,count:d?12:14,at(p,b){let S=b+p*m+1.42*Math.sin(.51*p+b*.074)+.81*Math.sin(.34*p+b*.19),T=f*(vr(S,v)-97.4),D=m+.7242*Math.cos(.51*p+b*.074)+.2754*Math.cos(.34*p+b*.19);return[T,yv(T)+.011,g,f===1?0:Math.PI,Math.atan(-.0012*T*f),D*Math.hypot(1,.0012*T)]}})}let o=Ev(s,i),a=[],c=sp(s,i,n,!0,a),l=sp(e,r,n,!1,a),h=e.children.find(f=>f.userData.breeze)?.userData.breeze,u=(f,d)=>{o(f),c(f,d),l(f,d),h?.(f)};return u.sources=a,u(0,.5),u}var Av=[[[56,132],[26,141],[10,138],[6,127],[16,115],[51,98],[86,80],[99,78],[104,86],[99,99],[82,117]],[[72,50],[44,63],[5,81],[-22,89],[-48,86],[-53,81],[-46,75],[-22,79],[-9,77],[19,60],[55,46],[74,40],[79,43]],[[-144,1],[-140,-33],[-131,-65],[-86,-109],[-35,-133],[-46,-142],[-82,-125],[-129,-80],[-151,-26],[-151,15],[-143,36],[-135,31]]],_r=2*Math.PI,yr=(s,e)=>s-e*Math.floor(s/e);function Rv(s,e){let t=new Vi(s.map(([c,l])=>new ae(c,0,l)),!0);t.arcLengthDivisions=1024;let n=t.getLength()/1024,i=[0],r=[];for(let c=0;c<1024;c++)r.push(t.getPointAt(c/1024));for(let c=0;c<1024;c++){let l=r[(c+1024-9)%1024],h=r[c],u=r[(c+9)%1024],f=1-h.clone().sub(l).normalize().dot(u.clone().sub(h).normalize());i.push(i[c]+n/e*Math.sqrt(1+9*f))}return{sample:(c,l)=>{let h=yr(l/n,1024),u=Math.floor(h);return c.copy(r[u]).lerp(r[(u+1)%1024],h-u)},distance:c=>{c=yr(c,i[1024]);let l=0,h=1024;for(;h-l>1;){let u=l+h>>1;i[u]>c?h=u:l=u}return n*(l+(c-i[l])/(i[h]-i[l]))},duration:i[1024],length:n*1024}}function hp(s){let e=[[],[]],t=new Map;function n(a,...c){let l=e[a<0?1:0];t.has(a)||t.set(a,new Ue(Math.abs(a)));let h=t.get(a);for(let u=2;u<c.length;u++)for(let f of[0,u-1,u])l.push(...c[f],h.r,h.g,h.b)}function i(a,c,l,h,u,f,d){let m=[],v=[];for(let[g,p]of[[-1,-1],[1,-1],[1,1],[-1,1]])m.push([c+g*u*.5,l-f*.5,h+p*d*.5]),v.push([c+g*u*.5,l+f*.5,h+p*d*.5]);n(a,...m),n(a,...v);for(let g=0;g<4;g++)n(a,m[g],v[g],v[(g+1)%4],m[(g+1)%4])}function r(a,c,l,h,u,f,d=10){let m=[];for(let v=0;v<d;v++){let g=c+u*Math.cos(v*_r/d),p=h+u*Math.sin(v*_r/d),b=c+u*Math.cos((v+1)*_r/d),S=h+u*Math.sin((v+1)*_r/d);n(a,[g,l,p],[b,l,S],[b,l+f,S],[g,l+f,p]),m.push([g,l+f,p])}n(a,...m)}function o(){for(let a=0;a<2;a++){let c=e[a];if(!c.length)continue;let l=new Ye,h=new ki(new Float32Array(c),6);l.setAttribute("position",new vi(h,3,0)),l.setAttribute("color",new vi(h,3,3)),l.computeVertexNormals();let u=new at({vertexColors:!0,side:pt,roughness:.45,metalness:.24});a&&(u.emissive.set(16777215),u.userData.lit=1.82,u.onBeforeCompile=d=>{d.fragmentShader=d.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance*=vColor.rgb;`)},u.customProgramCacheKey=()=>"port-lights");let f=new $e(l,u);f.castShadow=!a,f.receiveShadow=!0,s.add(f)}}return{box:i,face:n,cylinder:r,finish:o}}var jn=15854040,cp=1253427,It=3158329;var Ts=2572881,Lo=16052969,Cv=11108694;function Iv(s,e){let{box:t,face:n,cylinder:i,finish:r}=hp(s),o=e===0,a=e===1,c=e===2,l=[2111046,15182385,12471071][e],h=2105639,u=8292233,f=14013379,d=[[-7.5,1.69],[-6.6,2.1],[-5.4,2.19],[3.25,2.19],[5.5,1.92],[6.95,1.26],[8.35,.12]],m=[[-.52,.856],[.055,.929],[.668,.981],[.755,1],[.851,.987],[.95,1]],v=q=>.95+Math.max(0,q-3.25)*.071;function g(q,Z,E){let[x,w]=d[q],[y,_]=m[Z];return[x*_,y+v(x)-.95,w*E*_]}for(let q=1;q<d.length;q++){n(c?u:Cv,g(q,5,1),g(q,5,-1),g(q-1,5,-1),g(q-1,5,1));for(let Z=1;Z<m.length;Z++)for(let E of[-1,1])n([0,6367006,l,h,h,o?jn:l][Z],g(q-1,Z-1,E),g(q,Z-1,E),g(q,Z,E),g(q-1,Z,E))}for(let q of[0,d.length-1])for(let Z=1;Z<m.length;Z++)n(Z<2?6367006:Z===3?h:l,g(q,Z,1),g(q,Z,-1),g(q,Z-1,-1),g(q,Z-1,1));function p(q,Z,E,x){let w=new ae(...Z),y=new ae(...E),_=y.clone().sub(w).normalize(),M=new ae(0,1,0);Math.abs(_.y)>.95&&M.set(1,0,0);let L=_.clone().cross(M).setLength(x*.5),P=_.clone().cross(L).setLength(x*.5),C=V=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([X,G])=>V.clone().addScaledVector(L,X).addScaledVector(P,G).toArray()),U=C(w),I=C(y);for(let V=0;V<4;V++){let X=(V+1)%4;n(q,U[V],U[X],I[X],I[V])}}function b(q,Z=.48){for(let E=0;E<q.length;E++){let x=([w,y,_],M)=>[w,y+M,_];if(p(f,q[E],x(q[E],Z),.058),E)for(let w of[.22,Z])p(w===Z?jn:u,x(q[E-1],w),x(q[E],w),w===Z?.063:.04)}}function S(q,Z,E,x,w,y,_=.23){let M=C=>[[Z+_,C,-w],[E-_,C,-w],[E,C,-w+_],[E,C,w-_],[E-_,C,w],[Z+_,C,w],[Z,C,w-_],[Z,C,-w+_]],L=M(x),P=M(x+y);n(q,...P),n(q,...L);for(let C=0;C<8;C++){let U=(C+1)%8;n(q,L[C],L[U],P[U],P[C])}}function T(q,Z,E){for(let x=0;x<16;x++){let w=(y,_)=>[q+_*Math.cos(y*_r/16),Z+_*Math.sin(y*_r/16),E];n(x%4===0?Lo:15488025,w(x,.136),w(x,.231),w(x+1,.231),w(x+1,.136))}}let D=o?-5.45:a?-4.83:-1.67,k=o?4.91:a?5.29:4.32,F=o?1.77:a?1.73:1.51;function O(q,Z,E,x,w,y,_){let M=E+w,L=a?l:jn,P=c?It:cp;S(L,q,Z,E,x,w,.29),S(P,q-.023,Z+.023,E+w*.287,x+.02,w*.605,.29),S(f,q-.14,Z+.14,M-.054,x+.16,.105,.28),S(_?cp:l,q-.17,Z+.17,M+.05,x+.18,.078,.28);let C=(Z-q-.76)/y;for(let U of[-1,1]){for(let I=0;I<y;I++){let V=q+.38+C*(I+.5),X=U*(x+.032),G=[3625310,1979972,-13011278,2110789,4675420,-14924151,Ts][(I+(U>0?2:0)+e)%7],Y=C*.44;n(G,[V-Y,M-.18,X],[V+Y,M-.18,X],[V+Y,M-w*.66,X],[V-Y,M-w*.66,X]),I&&I%3===0&&t(L,V-.5*C,E+w*.582,U*(x+.037),.076,w*.632,.054)}for(let I=-2;I<=2;I++){let V=I*(x-.34)*.397,X=(U>0?Z:q)+.031*U,G=(x-.34)*.171;n(_&&U<0&&I===1?-12157003:Ts,[X,M-.18,V-G],[X,M-.18,V+G],[X,M-w*.66,V+G],[X,M-w*.66,V-G])}t(P,(q+Z)*.5,E+.15,(x+.022)*U,Z-q-.51,.056,.061),t(L,q+.74,E+w*.46,(x+.071)*U,.563,w*.89,.087),t(Ts,q+.74,E+w*.623,(x+.126)*U,.383,w*.424,.032),T(q+1.375,E+w*.504,(x+.099)*U)}return M+.128}let A=O(D,k,.95,F,1.207,c?6:11,!1),B=o?O(-2.8,3.22,A,1.41,1.021,7,!0):A,H=o?3.42:c?3.18:4.04,$=H-2.41;S(Lo,$,H,B,1.217,.411);for(let q of[-1,1]){let Z=1.204*q;n(Ts,[$,B+.408,Z],[H,B+.408,Z],[H+.19,B+.993,Z],[$+.02,B+.993,Z]);for(let E of[$+.05,$+.79,$+1.59,H-.023])p(jn,[E,B+.38,Z],[E+(E>H-.1?.182:0),B+1,Z],.087);t(q>0?-2734473:-14689295,H-.3,B+1.122,q*1.194,.17,.122,.13),t(It,(H+$)*.5,B+.357,1.233*q,2.4,.078,.07)}n(Ts,[H,B+.405,-1.2],[H,B+.405,1.2],[H+.19,B+1,1.2],[H+.19,B+1,-1.2]),t(Ts,$+.021,B+.691,0,.049,.59,2.42);for(let q=-2;q<=2;q++)p(jn,[H,B+.4,q*.59],[H+.2,B+1,q*.59],.071);S(Lo,$-.11,H+.31,B+.983,1.35,.107),S(l,$-.053,H+.24,B+1.088,1.305,.059);let j=$+.72;i(jn,j,B+1.14,0,.063,.94,7),i(Lo,j,B+1.15,.664,.217,.31),t(f,j,B+1.66,0,.14,.098,1.29),t(-16765323,j,B+2.115,0,.122,.109,.115),t(It,j-.077,B+1.439,-.821,.034,.57,.038);for(let q of[-1,1]){let Z=[[-7.29,1.62],[-6.47,1.982],[-5.32,2.07],[D+1.33,2.075],[D+2.36,2.075]];b(Z.map(([E,x])=>[E,v(E),q*x])),b([[k+.071,1.796],[5.73,1.73],[6.91,1.11],[7.58,.61],[8.11,.059]].map(([E,x])=>[E,v(E),q*x]),.401),t(It,-6.834,1.105,q*1.302,.465,.217,.188),i(It,6.23,v(6.23),q*.91,.101,.23,7);for(let E of[-5.13,-3.99,-1.61,1.11,3.1])t(h,E,.623,q*2.155,.195,.468,.141),t(u,E,.777,q*2.158,.21,.059,.16);if(o){i(It,-1.813,B,q*.681,.329,.984),i(13199150,-1.813,B+.06,q*.681,.34,.721),i(jn,-1.813,B+.592,q*.681,.354,.113),i(h,-1.813,B+.981,q*.681,.244,.031),b(Array.from({length:7},(E,x)=>[-5.41+x*.578,A,q*1.8]));for(let E=0;E<3;E++){let x=-4.893+E*.723;t(9265220,x,A+.188,.946*q,.492,.269,1.212),t(11897442,x-.15,A+.382,.946*q,.118,.154,1.212)}for(let E of[-.57,.32])t(It,E,B+.073,q*.829,.613,.146,.468),i(f,E,B+.147,q*.829,.254,.218,8)}else if(a){for(let E=0;E<5;E++)for(let x=0;x<2;x++)(E+x)%2===0&&t(It,-.24+E*.24,1.043,q*1.785,.222,.092,.029);t(It,-2.12,A+.159,q*.684,2.352,.317,.697);for(let E=-1;E<=1;E++)i(f,-2.12+E*.66,A+.315,q*.684,.213,.104,8)}else{for(let E=0;E<3;E++)t(It,-2.67-E*.83,1.096,q*1.328,.58,.278,.597);i(It,-1.14,A,.841*q,.26,.714),i(jn,-1.14,A+.46,.841*q,.271,.122)}}if(t(It,6.237,1.31,0,.747,.311,.645),i(u,6.235,1.455,0,.26,.143,8),b(Array.from({length:5},(q,Z)=>[-7.296,.95,-1.614+Z*.807])),o){b(Array.from({length:7},(q,Z)=>[-5.43,A,-1.776+Z*.592]));for(let q=0;q<7;q++)t(f,-6.743+q*.23,1.043+q*.189,0,.254,.132,.895);for(let q of[-1,1])p(Lo,[-6.82,1.534,q*.443],[-5.238,A+.464,q*.443],.062)}else c&&(i(It,-4.341,.95,0,.564,.58),i(u,-4.341,1.51,0,.661,.162),i(It,-4.341,1.67,0,.236,.172),t(It,-3.414,1.875,-.69,.217,1.85,.227),p(l,[-3.424,2.72,-.68],[-6.2,2.21,-1.03],.173),p(It,[-3.414,1.83,-.69],[-5.335,2.32,-.948],.102));r()}function lp(s,e,t,n,i){let r=new yt;r.position.set(e,0,t),r.rotation.y=n,s.add(r);let{box:o,cylinder:a,face:c,finish:l}=hp(r);o(It,i,1,0,4.1,1.1,13.4);for(let u=0;u<28;u++)o(u%4?9596753:7427396,i,1.62,u*.475-6.41,4.13,.19,.448);let h=i-1.91;for(let u of[-1,1]){for(let d=-2;d<=2;d++){let m=i+2.02*u,v=d*3.17;a(It,m,-.22,v,.225,2.4),a(jn,m,2.13,v,.237,.16),Math.abs(d)===2&&(a(It,m,2.2,v,.088,1.99),a(-16757070,m,4.09,v,.189,.44),a(It,m,4.53,v,.214,.097))}let f=u*1.44;c(It,[-.6,4,f],[h,1.66,f],[h,1.2,f],[-.6,3.6,f]),c(jn,[-.6,4.85,f],[h,2.5,f],[h,2.37,f],[-.6,4.72,f]);for(let d=0;d<=6;d++)o(It,h*d/6,4.27-d*.375,f,.12,1,.12)}c(11967348,[-.6,4,1.44],[-.6,4,-1.44],[h,1.66,-1.44],[h,1.66,1.44]),o(jn,i,2.76,-3.45,2.74,2.12,3.55),o(Ts,i,3.08,-3.45,2.85,1.04,3.65),o(2372924,i,3.95,-3.45,3.29,.23,4.03);for(let u=-1;u<=1;u++)o(-15772258,i+1.45,3.06,-3.45+u*1.07,.05,.89,.86);l()}function Pv(s,e,t){let i=new Ye,r=new ut(new Float32Array(222),3);r.setUsage(Ei);let o=[],a=[];for(let d=0;d<=36;d++){let m=d*2;o.push(-1,d/36,1,d/36),d<36&&a.push(m,m+1,m+2,m+1,m+3,m+2)}i.setAttribute("position",r),i.setAttribute("uv",new ze(o,2)),i.setIndex(a);let c={t:{value:0},lum:{value:1},strength:{value:1}},l=new xt({uniforms:c,side:pt,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 v; varying vec2 p;
    void main(){v=uv;p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v; varying vec2 p; uniform float t,lum,strength;
    void main(){
      float u=abs(v.x),f=v.y;
      float streak=.72+.048*sin(f*61.+t*3.2)+.035*sin(f*117.-t*2.2);
      float shoulder=exp(-abs(streak-u)*15.)*smoothstep(0.,.12,f);
      float churn=(1.-smoothstep(.29,.64,u))*smoothstep(.27,.42,f);
      float froth=.51+.26*sin(16.*u+47.*f-2.3*t+sin(24.*f))+.20*cos(31.*u-39.*f+t);
      float chop=.5+.5*sin(19.*u+84.*f-t*1.8+froth*2.5);
      float a=(shoulder*.67+churn*.63)*(1.-smoothstep(.33,1.,f))*(.24+.5*froth+.24*chop);
      gl_FragColor=vec4(vec3(.73,.87,.95)*lum,a*strength);
    }`}),h=new $e(i,l);h.frustumCulled=!1,h.userData.studio=!0,s.add(h);let u=new ae,f=u.clone();return(d,m,v,g)=>{c.strength.value=g,c.t.value=m,c.lum.value=(.74-.58*v)*(.48+.52*g);for(let p=0;p<=36;p++){let b=p/36,S=d+(6.3-(29+9*g)*b)*t;e.sample(u,S),e.sample(f,S+.55).sub(u).normalize();let T=t*(1.4+3.54*b+1.3*Math.min(1,b*6));r.setXYZ(2*p,u.x-T*f.z,.078,u.z+T*f.x),r.setXYZ(2*p+1,u.x+T*f.z,.078,u.z-T*f.x)}r.needsUpdate=!0}}function up(s,e,t){let n=new yt;n.name="Harbor and ferry routes",s.add(n),lp(n,-55.18,60.8,-1.22,8.1),lp(n,-15.3,118.6,.434,8.8);let i=Av.map((o,a)=>{let c=Rv(o,[3.35,4.47,3.96][a]),l=[1,.568,.716][a],h=new yt;h.name=["Harbor ferry","Water taxi","Pilot launch"][a],a===0&&(t.ferry=h.position),h.scale.setScalar(l),n.add(h),Iv(h,a);for(let p of h.children)p.userData.moving=!0,p.castShadow=!1;let u=Pv(n,c,l),f=new ae,d=new ae,m=d.clone(),v=d.clone(),g=d.clone();return(p,b)=>{let S=p+[0,20,76][a],T=c.distance(S),D=yr(c.distance(S+.16)-c.distance(S-.16),c.length)/.32,k=Math.min(1,D/[3.35,4.47,3.96][a]);c.sample(v,T+5.2*l),c.sample(g,T-5.2*l),c.sample(d,T+3.4*l),c.sample(m,T-3.4*l),c.sample(h.position,T),v.sub(h.position),g.sub(h.position);let F=Ht.clamp((v.x*g.z-v.z*g.x)*.003,-.045,.045)*k*k,O=p*1.22+.13*h.position.x+.061*h.position.z,{x:A,z:R}=h.position,B=Math.sin(.83*A-.21*R-1.71*p);h.position.y=.019*l+(.036*Math.sin(.32*A+.61*R+.38*B-1.34*p)+.017*B)*(1.18-.59*l),h.rotation.set(F+.011*Math.sin(O+.8),Math.atan2(m.z-d.z,d.x-m.x),.007*Math.cos(O)+.006*k,"YXZ");for(let $=0;$<3;$++){let j=yr(S+$*1.75,5.25),q=S-j;c.sample(f,c.distance(q)+($===0?3.65:-3.8)*l);let Z=Math.min(1,yr(c.distance(q+.12)-c.distance(q-.12),c.length)/.86);e[3*a+$].set(f.x,f.z,(1.84+j*1.47)*Math.sqrt(l),Z*l*(.93-.092*j)*Ht.smoothstep(j,0,.38)*(1-Ht.smoothstep(j,3.9,5.25)))}for(let $=0;$<4;$++){let j=[0,10,22,39][$];c.sample(f,T+(5.2-j)*l),t.track[4*a+$].set(f.x,f.z,j*l,l)}let H=yr(T-c.distance(S-4.2),c.length)/(4.2*[3.35,4.47,3.96][a]);t.thrust[a]=Math.min(1,k*.54+H*.46),u(T,p,b,t.thrust[a])}}),r=(o,a)=>{for(let c of i)c(o,a)};return r(0,.5),r}var nu=.51,Lv=18*4.1*nu,iu=6.25,kc=.47;for(let[s,[e,t]]of[["DELI","#25483d"],["COFFEE","#67251f"],["BOOKS","#243041"]].entries()){let n=Yn(256,64,(i,r,o)=>{i.fillStyle=t,i.fillRect(0,0,r,o),i.strokeStyle="#cba971",i.lineWidth=2,i.strokeRect(4,4,r-8,o-8),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#fae6b6",i.font="bold 41px Georgia,serif",i.fillText([...e].join(" "),r*.5,o*.54,r*.85)});n.repeat.set(16,Lv/kc),n.offset.y=-iu/kc,Ci[30+s]=oi(Qe(16777215,.18,.52,{map:n,emissiveMap:n,emissive:16761462,emissiveIntensity:0}),.9)}Ci[33]=Qe(2565159,.58,.46);Ci[34]=Qe(7744548,.04,.84);Ci[41]=Qe(4216163,.53,.29);Ci[42]=Qe(6570293,.06,.83);Ci[43]=Qe(4610901,.39,.56);function fp(s,e,t,n){let i=4.1*e,r=s===4||s===12?3:s===11||s===13?2:0,o=[];for(let a=1;a*i<n+.38;a++){let c=(a-.17578125)*i,l=c-[53,73,58,43][r]*18*i/1536;l>=t&&c<n-.09&&o.push([l,c])}return{rows:o,ratio:[18,30,22,15][r]/32}}function dp(s,e,t,n,i,r,o,a,c,l){let{rows:h,ratio:u}=fp(i,r,o,a),f=i===13||i===4,d=f?15:14,m=f?33:6;for(let v=c?0:1;v<4;v++){let g=v%2===1,p=v===0||v===1?1:-1,b=g?n:t,S=(g?t:n)*.5,T=(B,H,$)=>g?[p*(S+$),H,-p*B]:[p*B,H,p*(S+$)],D=(B,...H)=>e(H.map($=>T(...$)),B),k=(B,H,$,j,q,Z,E)=>{let[x,,w]=T(B,H,$);s(x,w,H,g?Z:j,g?j:Z,q,E)},F=Math.round(b/(r*2.9)),O=b/F,A=O*u*.5,R=c&&!g?8.699:6.355;if(g){let B=(l%3-1)*O*.59;k(0,4.001,.04,b-.02,2.19,.133,d),k(0,6.15,.089,b+.09,.21,.197,m),k(B,4.038,.115,2.16,2.033,.092,33),k(B,4.086,.164,1.819,1.819,.038,l%2?43:6),k(B,5.519,.193,1.514,.294,.058,l%3?41:8),k(B,4.11,.205,.079,1.387,.063,33),k(B,4.01,.22,2.28,.113,.324,14);for(let H of[-1,1]){k(B+H*1.059,4.112,.127,.231,1.894,.232,14);let $=H*(b*.5-1.005);k($,4.939,.15,1.026,.704,.119,6);for(let j=0;j<3;j++)k($,5.064+j*.17,.228,.905,.083,.089,33)}}if(g&&c){let B=(l%3-1)*O*.59,H=l%2?43:33;k(B,6.04,.46,2.71,.148,.985,H),k(B,6.018,.961,2.761,.095,.074,14),k(B,5.965,.568,1.131,.072,.183,8);for(let j of[-1,1])k(B+j*.72,5.57,.23,.068,.234,.09,33),k(B+j*1.045,5.809,.353,.109,.239,.377,H),k(B+j*.32,4.877,.237,.048,.33,.068,7);let $=(l%2?1:-1)*(b*.5-.185);k($,4.069,.201,.113,a-4.203,.115,H);for(let j=4.42;j<a-.42;j+=2.1)k($,j,.2,.16,.112,.182,7)}for(let B=0;B<=F;B++){let H=B===0||B===F;if(!H&&(B+l)%3!==0)continue;let $=(B-F*.5)*O+(H?B?-.122:.122:0),j=H?.31:.202;k($,R,.045,j,a-R,.171,f?42:d),k($,a-.389,.104,j+.141,.298,.22,14),H&&k($,R,.096,j+.073,.357,.193,d)}for(let B=0;B<h.length;B++){let[H,$]=h[B];if(H<R)continue;let j=B===0||B===h.length-1||B%4===2;j&&k(0,H-.137,.103,b+.067,.125,.176,d);for(let q=0;q<F;q++){let Z=(q+.5-F*.5)*O,E=Z-A,x=Z+A;!j&&(q+B+l)%2||(D(33,[E,H,.009],[E,H,.115],[E,$,.115],[E,$,.009]),D(d,[x,H,.115],[x,H,.009],[x,$,.009],[x,$,.115]),D(14,[E-.079,H,.009],[x+.079,H,.009],[x+.079,H-.027,.199],[E-.079,H-.027,.199]),D(d,[E-.079,H-.117,.199],[x+.079,H-.117,.199],[x+.079,H-.027,.199],[E-.079,H-.027,.199]),j&&$+.18<a&&(D(f?14:15,[E-.06,$,.114],[x+.06,$,.114],[x+.139,$+.163,.114],[E-.139,$+.163,.114]),D(14,[E-.139,$+.163,.114],[x+.139,$+.163,.114],[x+.139,$+.163,.007],[E-.139,$+.163,.007])))}}}}function su(s,e,t,n,i,r,o){let a=i+.201,c=i+.632;s(t,n,i,r+.144,o+.125,.206,6);for(let l of[-1,1]){let h=t+l*r/2,u=n+l*o/2;e([[h,a,n-o/2],[h,c,n],[h,a,n+o/2]],43);for(let f=0;f<3;f++){let d=t+r*(f/3-.5);e([[d,c,n],[d+r/3,c,n],[d+r/3,a,u],[d,a,u]],l>0?41:16),f>0&&e([[d-.047,c+.023,n],[d+.047,c+.023,n],[d+.047,a+.023,u],[d-.047,a+.023,u]],7)}}s(t,n,c-.025,r+.094,.13,.082,7)}function pp(s,e,t,n,i,r,o,a,c){let l=r+5.63,h=l+.09,u=Math.abs(e+t),f=(m,v,g,p,b,S,T)=>s(e+m,t+v,p,b,S,T,g),d=(m,v)=>s.faces(m.map(([g,p,b])=>[e+g,p,t+b]),v);dp(f,d,n,i,o,.51,6.35,r+5,!1,u);for(let m of[-1,1]){let v=m*i*.5;for(let g=-1;g<=1;g++){let p=g*n*.309;f(p,v+m*.127,4.165,n*.237,.175,1.961,33),f(p,v+m*.224,4.293,n*.213,.063,1.652,41),f(p,v+m*.26,4.241,.09,.08,1.82,6),m<0&&(f(p,v-.276,5.596,n*.211,.091,.073,33),f(p,v-.268,5.686,n*.19,.17,.187,(g+u)%3===0?8:6),f(p,v-.322,4.042,n*.244,.312,.157,14))}m<0&&f(0,v-.292,6.398,n*.971,.685,.206,o===4?6:15)}if(!a){if(c){let m=n*.129,v=i*.039,g=n*.36,p=i*.332;f(m,v,h,g,p,1.391,o===4?42:15),f(m,v,h+1.383,g+.199,p+.229,.156,6),f(m,v+p/2,h,.991,.114,1.246,33),f(m,v+p/2+.067,h+.178,.784,.08,.939,43);for(let b of[-1,1]){f(m+b*g*.5,v,h+.451,.19,p*.684,.571,6);for(let S=0;S<2;S++)f(m+b*(g*.5+.115),v,h+.551+.229*S,.093,p*.514,.109,33)}}su(f,d,-n*.276,-i*.025,h,Math.min(n*.284,3.5),1.462)}}function mp(s,e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r),h=(b,S,T,D,k,F,O)=>s.box(e+b*c+S*l,t-b*l+S*c,T,D,k,F,r,O),u=(b,S)=>s.faces(b.map(([T,D,k])=>[e+T*c+k*l,D,t-T*l+k*c]),S),f=i+4,d=f+.442,m=o===4?42:14,v=a%3===0?43:6;h(0,0,3.96,n,8,i+.04,o),dp(h,u,n,8,o,.5,6.35,f,!0,a),h(0,0,f-.108,n+.33,8.31,.237,m),h(0,0,f+.111,n+.54,8.53,.158,v),h(0,0,f+.249,n-.13,7.912,.193,16);for(let b of[-1,1])h(b*(n*.5-.125),0,d-.181,.206,8.011,.495,m),h(0,b*3.918,d-.18,n-.452,.176,.494,m),h(b*(n*.5-.125),0,d+.312,.262,8.087,.105,v),h(0,b*3.918,d+.311,n-.499,.254,.105,v),h(b*(n*.5-.817),2.47,d-.04,.744,.797,1.254,42),h(b*(n*.5-.817),2.47,d+1.21,.859,.925,.133,14),h(b*(n*.5-.817),2.47,d+1.342,.423,.432,.267,33);let g=a%2?1.51:-1.51,p=-.93;h(g,p,d,2.446,2.53,1.41,m),h(g,p,d+1.4,2.656,2.767,.172,v),h(g,p+1.312,d,1.023,.148,1.266,33),h(g,p+1.417,d+.099,.845,.078,1.049,43),h(g,p+1.486,d+.901,.571,.069,.16,41);for(let b of[-1,1]){h(g+b*1.223,p,d+.452,.142,1.468,.647,33);for(let S=0;S<3;S++)h(g+b*1.316,p,d+.523+S*.199,.095,1.307,.078,v)}if(su(h,u,-g,.693,d,2.325,1.662),a%2)su(h,u,-g,-1.505,d,2.325,1.662);else{h(-g,-1.48,d,2.26,1.356,.686,6);for(let b of[-1,1]){let S=-g+b*.536;h(S,-1.48,d+.685,.935,.95,.094,7);let T=[];for(let D=0;D<10;D++)T.push([S+.397*Math.cos(D*.2*Math.PI),d+.791,-1.48+.397*Math.sin(D*.2*Math.PI)]);u(T,33),h(S,-1.48,d+.78,.198,.203,.073,6)}}}function gp(s,e,t,n,i,r,o){if(!s.faces||r>48||n<6)return;let a=t>0,c=a&&r<34,l=o===2||o===3,h=33,u=l?7:o===4?15:14,f=Math.abs(Math.floor(e*11-t*7+r*3)),d=r+5.64,m=e-n*.36,v=t+i*.34;s(m,v,1.58,1.17,.83,16,d),s(m,v,1.76,1.29,.12,7,d+.82);for(let E=0;E<4;E++)s(m,v+.59,1.33,.08,.07,h,d+.13+E*.17);for(let E of[-1,1])s(m+E*.43,v,.27,.27,.44,7,d+.94),s(m+E*.43,v,.38,.37,.09,h,d+1.36);let g=Math.max(2,Math.round(n/((l?2.1:2.9)*nu))),p=n/g,b=t+i*.5,S=(E,x,w,y,_,M)=>{let L=e+E-y*.5,P=L+y,C=b+w;s.faces([[L,x,C],[P,x,C],[P,x+_,C],[L,x+_,C]],M)},T=(E,x,w,y,_)=>s.faces([E,x,w,y],_);function D(E,x,w,y,_,M,L,P=L){let C=e+E-_*.5,U=C+_,I=b+w,V=b+y,X=x+M;S(E,x,w,_,M,L),T([C,X,I],[U,X,I],[U,X,V],[C,X,V],P);for(let G of[C,U])T([G,x,I],[G,X,I],[G,X,V],[G,x,V],L)}if(!l&&n>=9&&i>=8){let E=d+.095,x=t-i*.395,w=n>11?3:2;s(e,x,w*1.16+.16,1.01,.67,6,E),s(e,x,w*1.16+.21,1.08,.099,7,E+.665);for(let y=0;y<w;y++){let _=e+(y-(w-1)/2)*1.16,M=(P,C,U)=>[_+Math.cos(P*Math.PI/5)*C,E+U,x+Math.sin(P*Math.PI/5)*C],L=[];for(let P=0;P<10;P++)L.push(M(P,.371,.875)),T(M(P,.39,.758),M(P,.39,.902),M(P+1,.39,.902),M(P+1,.39,.758),7);s.faces(L,h),s(_,x,.23,.23,.094,7,E+.862);for(let P of[-1,1])s(_,x-.512,.89,.063,.098,h,E+.29+P*.104)}}for(let E=0;E<=g;E++){let x=e-n/2+p*E,w=E===0||E===g||E%3===0;!w&&!l||(s(x,b,w?.2:.052,.26,r-.84,u,5.62),c&&s(x,b+.12,.25,.36,.29,5,d-1.02))}if(s(e,b+.13,n+.58,.59,.17,h,d-.66),s(e,b+.13,n+.67,.74,.12,u,d-.47),l)return;let k=o===4||o===12?3:o===11||o===13?2:0,F=o===4||o===13,O=t>24,A=p*[18,30,22,15][k]/32,R=[];for(let[E,x]of fp(o,nu,6.68,d-.82).rows){R.push(E);let w=R.length===2||x>d-2.94;if(F&&w){s(e,b+.143,n+.35,.418,.15,14,E-.17),s(e,b+.159,n+.47,.526,.095,5,E-.045);for(let y of[-1,1])s(e+y*n*.485,b+.17,.42,.44,.294,5,E-.374)}for(let y=0;y<g;y++){let _=(y+.5)*p-n*.5,M=e+_-A*.5,L=M+A,P=b+.11,C=b+.014;if(T([M,E,C],[M,E,P],[M,x,P],[M,x,C],h),T([L,E,P],[L,E,C],[L,x,C],[L,x,P],u),T([M-.08,E,C],[L+.08,E,C],[L+.08,E,P+.09],[M-.08,E,P+.09],5),S(_,E-.095,.198,A+.16,.095,u),c&&k===3&&S(_,x,.09,A+.22,.132,14),F&&(w||R.length===1)){let U=b+.206,I=x+.141;T([M-.06,x,U],[L+.06,x,U],[L+.142,I,U],[M-.142,I,U],14),T([M-.142,I,U],[L+.142,I,U],[L+.142,I,C],[M-.142,I,C],5);let V=e+_;T([V-.096,x-.04,U+.018],[V+.096,x-.04,U+.018],[V+.157,I+.081,U+.018],[V-.157,I+.081,U+.018],5)}}}if(!c)return;if(O){s(e,b+.21,n+.54,.591,.145,14,d-.836);for(let E=0;E<=g;E++){let x=(E-g*.5)*p;if(D(x,d-.994,.451,.117,.329,.204,u,5),E%2===0){let w=d-1.342;for(let y of[-1,1]){let _=e+x+y*.115;T([_,w,b+.096],[_,w,b+.175],[_,w+.389,b+.414],[_,w+.389,b+.096],u)}T([e+x-.115,w,b+.175],[e+x+.115,w,b+.175],[e+x+.115,w+.389,b+.414],[e+x-.115,w+.389,b+.414],14)}}if(R.length>1){let E=R[1]-.19;s(e,b+.194,n+.23,.34,.116,14,E);for(let x of[-1,1])for(let w=6.87;w+.43<E;w+=.55)D(x*(n*.5-.168),w,.332,.113,.443,.456,14,5)}}for(let E of[-1,1]){let x=e+E*n*.5;if(s(x,t,.327,i+.11,.209,u,d-.65),s(x,t,.419,i+.17,.117,5,d-.436),F){s(x,b-.12,.357,.631,d-7.4,14,6.69);for(let w of R)s(x,b-.09,.461,.708,.287,5,w+.016)}}let B=30+f%3,H=f%3===1?34:h;for(let E=-1;E<=1;E++){let x=E*n*.309,w=n*.231;if(s(e+x,b+.289,.087,.135,1.98,17,4.21),s(e+x,b+.292,w,.15,.1,17,5.79),E===0){for(let L of[-1,1])s(e+L*w*.492,b+.386,.159,.472,2.29,h,4.14),s(e+L*w*.492,b+.633,.108,.109,2.14,17,4.23),s(e+L*.135,b+.35,.076,.087,.687,17,4.86);if(s(e,b+.43,w+.19,.484,.217,h,6.06),s(e,b+.481,w+.21,.632,.15,5,4.036),O){for(let L of[-1,1])D(L*w*.234,4.213,.384,.214,w*.37,.274,17,7),D(L*w*.234,5.891,.379,.243,w*.371,.102,6,17);s(e,b+.926,w+.354,.269,.089,14,3.986);for(let L of[-1,1])s(e+L*(w*.5+.207),b+.409,.191,.447,.366,14,4.01),s(e+L*(w*.5+.207),b+.409,.266,.49,.073,5,4.375)}}else{s(e+x,b+.331,w,.296,.243,6,4.115),s(e+x,b+.359,w+.05,.351,.092,17,4.357);for(let L of[-1,1]){let P=e+x+L*w*.478;s(P,b+.281,.128,.311,2.12,h,4.162),s(P,b+.324,.194,.367,.188,14,6.02)}}let y=e+x-n*.142,_=e+x+n*.142,M=(L,P,C,U)=>T([L,7.065+C,b+.04],[P,7.065+C,b+.04],[P,6.68+C,b+1.13],[L,6.68+C,b+1.13],U);M(y,_,0,H),S(x,6.37,1.13,n*.284,.31,H),S(x,6.426,1.146,n*.282,.062,5);for(let L of[y,_])s.faces([[L,6.68,b+1.13],[L,7.065,b+.04],[L,6.564,b+.04]],H);if(O){if(B!==30)for(let L=0;L<4;L++){let P=y+(_-y)*(L+.18)/4;M(P,P+(_-y)*.094,.017,5)}if(E!==0){D(x,5.016,.529,.21,w*.929,.102,h,17);for(let P of[-1,1]){let C=x+P*w*.239;D(C,4.496,.46,.239,w*.313,.284,P===1?15:14,5),D(C,5.016+.115,.408,.234,w*.198,P===1?.389:.283,B===31?34:15,14),s(e+C,b+.521,.074,.084,.492,h,5.869),s(e+C,b+.521,.274,.247,.117,17,5.788),s(e+C,b+.521,.196,.186,.164,8,5.627)}}}}s(e,b+1.14,2.03,.16,kc+.07,h,iu-.035),S(0,iu,1.23,1.976,kc,B);for(let E of[-1,1])s(e+E*(n*.5-.29),b+.26,.38,.43,2.45,14,4),s(e+E*(n*.5-.29),b+.28,.57,.58,.28,5,4),s(e+E*(n*.5-.29),b+.53,.23,.18,.31,8,5.69);if(R[0]<7.2&&R.shift(),o!==4&&o!==13&&f%4!==1||R.length<3)return;let $=e+(f%2?1:-1)*(g>5?p:0),j=33,q=b+1.06,Z=p*1.15;for(let E=0;E<R.length;E++){let x=R[E]-.09;s($,b+.54,2*Z,1.1,.096,j,x),s($,q,2*Z,.084,.082,j,x+.676);for(let P of[-1,1]){s($+P*Z,b+.54,.082,1.09,.079,j,x+.66);let C=$+P*Z*.8;T([C,x-.51,b+.096],[C,x,b+.907],[C,x,b+.71],[C,x-.371,b+.096],j)}for(let P=-3;P<=3;P++){let C=$+P*(Z-.031)/3;T([C-.034,x,q],[C+.034,x,q],[C+.034,x+.68,q],[C-.034,x+.68,q],j)}if(!E)continue;let w=R[E-1]-.09,y=(x-w)/9,_=E%2?1:-1,M=$-Z*.79*_,L=$+Z*.79*_;for(let P=1;P<9;P++){let C=M+(L-M)*P/9,U=w+P*y,I=Math.abs(L-M)/18;T([C-I,U,q-.74],[C+I,U,q-.74],[C+I,U,q-.15],[C-I,U,q-.15],j)}for(let P of[q-.75,q-.14])for(let C of[0,.56]){let U=C?.075:.116;T([M,w+C,P],[L,x+C,P],[L,x+C+U,P],[M,w+C+U,P],j)}}}var Gt=(s,e,t)=>new ae(s,e,t);function ru(s){let e=s;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}function Dv(){let s=document.createElement("canvas");s.width=s.height=384;let e=s.getContext("2d"),t=ru(8713);e.translate(192,192);let n=(o,a,c,l,h,u)=>{let f=Math.round(u),d=Math.sin(o*.14+a*.26);e.fillStyle="rgb("+Math.round(f*(1+.065*d))+","+f+","+Math.round(f*(.95-.08*d))+")",e.beginPath();let m=c*Math.cos(h),v=c*Math.sin(h),g=-v*l/c,p=m*l/c;e.moveTo(o-m,a-v),e.quadraticCurveTo(o+1.7*g,a+1.7*p,o+m,a+v),e.quadraticCurveTo(o-1.9*g,a-1.9*p,o-m,a-v),e.fill()},i=[[0,8,48,.12],[29,-16,47,.13],[-27,-16,44,.11]];for(let o=0;o<7;o++){let a=o*2*Math.PI/7+t()*.26,c=76+t()*57,l=Math.cos(a)*c,h=Math.sin(a)*c;e.strokeStyle="#6b6357",e.lineWidth=3.6,e.beginPath(),e.moveTo(0,18),e.lineTo(l,h),e.stroke();for(let u=0;u<4;u++){let f=.4+u*.2,d=f*l+Math.sin(a)*(t()-.5)*36,m=f*h-Math.cos(a)*(t()-.5)*36;i.push([d,m,26+t()*22,t()])}}i.sort((o,a)=>a[1]-o[1]);for(let[o,a,c,l]of i){n(o,a,c*.76,c*.71,0,143+l*32);for(let h=0;h<91;h++){let u=t()*Math.PI*2,f=Math.sqrt(t())*c,d=o+Math.cos(u)*f,m=a+Math.sin(u)*f,v=155+t()*60+l*28-28*(m/170)-27*Math.sin(u);n(d,m,5.4+t()*8,3.1+t()*4.4,u+t()*.95,Math.min(255,v))}}let r=new nn(s);return r.colorSpace=lt,r.anisotropy=2,r}function xp(s,e=!1){let t=ru(2356+s*3007),n=[],i=[],r=[],o=[],a=[],c=[],l=[];function h(b,S){b.push(S.x,S.y,S.z)}function u(b,S,T,D,k=4){let F=S.clone().sub(b).normalize();b.y>0&&(b=b.clone().addScaledVector(F,-T*.8)),S=S.clone().addScaledVector(F,D*.75);let O=F.clone().cross(Gt(0,0,1)).normalize(),A=F.clone().cross(O);function R(B,H,$){let j=2*Math.PI*$/k;return B.clone().addScaledVector(O,Math.cos(j)*H).addScaledVector(A,Math.sin(j)*H)}for(let B=0;B<k;B++){let H=R(b,T,B),$=R(S,D,B),j=R(b,T,B+1),q=R(S,D,B+1),Z=.68+t()*.4;for(let E of[H,j,$,j,q,$]){n.push(E.x,Math.max(0,E.y),E.z);let x=Z*(E.y<.1?.47:1)*(1+.13*Math.sin(E.x*34+E.z*24));i.push(x*1.05,x,x*.97)}}}function f(b,S,T,D,k=1){let F=Gt(0,1,0);for(let O=0;O<3;O++){let A=D+O*Math.PI/3,R=(O===2?1.18:.16+t()*.48)*(t()>.5?1:-1),B=Gt(Math.cos(A),0,Math.sin(A)).multiplyScalar(S),H=Gt(-Math.sin(A)*Math.sin(R),Math.cos(R),Math.cos(A)*Math.sin(R)).multiplyScalar(T),$=(.85+t()*.27)*k,j=r.length/3,q=.026*Math.cos(D*8+b.y*13);for(let[Z,E]of[[0,0],[1,0],[1,1],[0,1]]){let x=b.clone().addScaledVector(B,Z*2-1).addScaledVector(H,E*2-1);x.y=Math.min(2.65,x.y);let w=x.clone().sub(b).normalize(),y=x.clone().sub(Gt(0,1.52,0)).multiplyScalar(.76).addScaledVector(w,.44).addScaledVector(F,.32).normalize(),_=$*Ht.clamp((x.y-.38)*.635,.31,1.38);h(r,x),h(o,y),c.push(.5+(Z-.5)*(1+q),.5+(E-.5)*(1+q)),a.push(_*(.9+.17*E),_,_*(1.12-.18*E))}for(let Z of[0,1,2,0,2,3,0,2,1,0,3,2])l.push(j+Z)}}function d(b){let S=new Ye;for(let[T,D]of Object.entries(b))S.setAttribute(T,new ze(D,T==="uv"?2:3));return b.normal?S.setIndex(l):S.computeVertexNormals(),S}if(e){f(Gt(-.27,1.65,-.11),.82,.61,0,1.16),f(Gt(.32,1.79,.09),.74,.74,1.76,1.21);for(let b=1;b<r.length;b+=3)r[b]=Math.max(0,r[b]-1.31);return d({position:r,color:a,normal:o,uv:c})}let m=s===1?.1:-.065,v=Gt(0,0,0),g=Gt(m,.72,-.028),p=Gt(m*.5,1.54,.06);u(v,g,.105,.069,6),u(g,p,.069,.038,5),u(p,Gt(.086,2.26,0),.042,.012);for(let b=0;b<8;b++){let S=2.3999*b+t()*.28,T=(.48+t()*.16)*(s===2?.78:1)*(b>5?.68:1),D=1.24+b*.125+(t()-.5)*.28+(s===1?.12:0),k=g.clone().lerp(p,.075+b*.113),F=Gt(Math.cos(S)*T*.57,D-.42,Math.sin(S)*T*.57),O=Gt(Math.cos(S)*T,D,Math.sin(S)*T);b<5?(u(k,F,.045,.026),u(F,O,.029,.009,3)):u(k,O,.031,.009,3);let A=.423+t()*.167;if(f(O,A,s===2?A*1.22:A*.96,S),b%3===0){let R=O.clone().add(Gt(Math.sin(S)*.246,.19,-Math.cos(S)*.246));f(R,A*.68,A*.69,S+.33,1.15)}}f(Gt(.02,2.17,.04),.525,.515,t()*4,1.04),f(Gt(-.06,1.66,-.07),.73,.67,t()*4,.82);for(let b=0;b<5;b++){let S=b*2*Math.PI/5+s*.58,T=A=>Gt(Math.cos(S+A)*(.19+.037*Math.sin(b*4.1)),0,Math.sin(S+A)*(.19+.037*Math.sin(b*4.1))),D=T(0),k=T(.58),F=T(-.58),O=Gt(.079*Math.cos(S)+m*.29,.195+.05*Math.sin(b),.079*Math.sin(S));for(let A of[D,F,O,D,O,k]){h(n,A);let R=A===O?.76:.32;i.push(R,R*.96,R*.84)}}return[d({position:n,color:i}),d({position:r,color:a,normal:o,uv:c})]}function Uv(){let s=Dv(),e=new at({color:6573117,roughness:.95,vertexColors:!0}),t=new at({map:s,color:new Ue(1.72,1.71,1.26),alphaTest:.335,roughness:.98,envMapIntensity:.48,vertexColors:!0,shadowSide:Mn}),n=document.createElement("canvas");n.width=n.height=96;let i=n.getContext("2d"),r=i.createRadialGradient(48,48,0,48,48,48);for(let[a,c]of[[0,.93],[.14,.74],[.32,.4],[.65,.16],[1,0]])r.addColorStop(a,"rgba(255,255,255,"+c+")");i.fillStyle=r,i.fillRect(0,0,96,96);let o=new at({map:new nn(n),color:2169877,transparent:!0,depthWrite:!1,roughness:1,envMapIntensity:0,opacity:.86,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});return{species:[0,1,2].map(a=>xp(a)),shrub:xp(0,!0),bark:e,leaves:t,shadow:o,plane:new sn(2.28,2.28).rotateX(-Math.PI/2)}}var vp,_p=[4941893,6124616,4940352,5664066,4741944,7437893,5006150,6715976,6648650,7373130,4875591],Nv=[11371070,11768653,10710840];function Mr(s,e,{contacts:t=!0,shrubs:n=[]}={}){let i=new yt;if(i.name="Canopy",s.add(i),!e.length&&!n.length)return i;let{species:r,bark:o,leaves:a,shadow:c,plane:l,shrub:h}=vp??(vp=Uv()),u=ru(1347+e.length),f=g=>g[Math.floor(u()*g.length)],d=[[],[],[]];for(let g of e)d[Math.floor(u()*d.length)].push(g);let m=new dt,v=new Ue;for(let g=0;g<d.length;g++){let p=d[g];if(!p.length)continue;let[b,S]=r[g],T=new kt(b,o,p.length),D=new kt(S,a,p.length);T.castShadow=T.receiveShadow=D.castShadow=D.receiveShadow=!0,p.forEach(([k,F,O,A],R)=>{m.position.set(k,F,O),m.rotation.y=u()*Math.PI*2,m.scale.set(A*(.865+u()*.16),A,A*(.84+u()*.19)),m.updateMatrix(),T.setMatrixAt(R,m.matrix),D.setMatrixAt(R,m.matrix),v.set(f(u()<.055?Nv:_p)).multiplyScalar(.9+u()*.3),D.setColorAt(R,v)}),i.add(T,D)}if(n.length){let g=new kt(h,a,n.length);g.castShadow=g.receiveShadow=!0,n.forEach(([p,b,S,T],D)=>{m.position.set(p,b,S),m.scale.set(T,T*(.78+u()*.43),T),m.rotation.y=u()*Math.PI*2,m.updateMatrix(),g.setMatrixAt(D,m.matrix),g.setColorAt(D,v.set(f(_p)).multiplyScalar(.86+u()*.48))}),i.add(g)}if(t&&e.length){let g=new kt(l,c,e.length);g.raycast=()=>{},g.castShadow=!1,e.forEach(([p,b,S,T],D)=>{m.position.set(p,b+.024,S),m.scale.set(T,1,T),m.updateMatrix(),g.setMatrixAt(D,m.matrix)}),i.add(g)}return i}function yp({geo:s,box:e,faces:t}){let n=[],r=Math.PI*2,o=[-1,1],a,c,l,h,u,f;function d(E,x,w,y,_,M=0){a=E,n.push({id:a,lon:x,lat:w,h:y,r:_}),[c,l]=s(x,w),h=M,u=Math.cos(M),f=Math.sin(M)}function m(E,x,w,y,_,M=0,L=0,P=0){e(c+M*u+L*f,l-M*f+L*u,E,w,y,x-E,h+P,_,a)}function v(E,...x){t(x.map(([w,y,_])=>[c+w*u+_*f,y,l-w*f+_*u]),E,a)}let g=(E,x,w)=>E.map((y,_)=>y+(x[_]-y)*w);function p(E,x,w,y,_=0,M=0){let L=r*E/x;return[_+Math.cos(L)*w,y,M+Math.sin(L)*w]}function b(E,x,w,y,_,M=12,L=0,P=0){let C=[];for(let U=0;U<M;U++){let I=p(U,M,w,E,L,P),V=p(U+1,M,w,E,L,P),X=p(U,M,y,x,L,P),G=p(U+1,M,y,x,L,P);v(_,V,I,X,G),C.push(X)}v(_,...C.reverse())}function S([E,x,w],[y,_,M],L,P){for(let C=0;C<4;C++)v(P,p(C+1,4,L,x,E,w),p(C,4,L,x,E,w),p(C,4,L,_,y,M),p(C+1,4,L,_,y,M))}function T(E,x,w,y,_=12){for(let M=0;M<_;M++)v(y,p(M+1,_,w,E),p(M,_,w,E),p(M,_,w,x),p(M+1,_,w,x))}function D(E,x,w,y,_,M=0,L=0){let P=[[-w/2,-y/2],[w/2,-y/2],[w/2,y/2],[-w/2,y/2]];for(let C=0;C<4;C++){let[U,I]=P[C],[V,X]=P[(C+1)%4];v(_,[M+V,E,L+X],[M+U,E,L+I],[M+U,x,L+I],[M+V,x,L+X])}}function k(E){let x=[1,0,-1,0][E],w=[0,1,0,-1][E];return(y,_,M)=>[x*y-w*M,_,w*y+x*M]}function F(E,x,w,y,_,M,L,P,C=P,U=0){let I=x-M/2,V=x+M/2,X=_+L;v(P,E(I+U,w,X),E(V-U,w,X),E(V-U,y,X),E(I+U,y,X)),v(C,E(I,w,_),E(I+U,w,X),E(I+U,y,X),E(I,y,_)),v(C,E(V-U,w,X),E(V,w,_),E(V,y,_),E(V-U,y,X))}function O(E,x,w,y,_,M,L){for(let P=0;P<4;P++){let C=k(P),U=(P%2?w:x)/2,I=(P%2?x:w)/2,V=(P%2?M:_)/2,X=(P%2?_:M)/2;v(L,C(-U,E,I),C(U,E,I),C(V,y,X),C(-V,y,X))}}function A(E,x,w,y,_){m(w,w+1.55,y,_,15,E,x),D(w+.74,w+1.43,y+.15,_+.15,16,E,x),m(w+1.49,w+1.81,y+.36,_+.36,7,E,x)}function R(E,x,w,y,_,M,L,P=5){for(let C=0;C<4;C++){let U=k(C),I=C%2?M:_,V=C%2?y:w,X=(C%2?w:y)/2;for(let G=0;G<=I;G++)F(U,(V-L)*(G/I-.5),E,x,X,L,.36,P)}}function B(E,x,w,y,_=0,M=0){let P=.048046874999999996;for(let C=Math.floor(E/73.8);C<=Math.floor(x/73.8);C++)for(let U=0;U<18;U++){let I=(C+1)*73.8-(U*85+15+53)*P;if(!(I<E+.4||I>x-1.15))for(let V=0;V<4;V++){let X=k(V),G=(V%2?y:w)*.5,Y=(V%2?w:y)*.5,ne=(W,K,oe)=>{let le=X(W,K,oe);return le[0]+=_,le[2]+=M,le};v(14,ne(-G-.24,I-.18,Y+.24),ne(G+.24,I-.18,Y+.24),ne(G,I+.08,Y),ne(-G,I+.08,Y))}}}function H(E,x,w,y,_,M,L=14,P=17){let C=x-w/2,U=x+w/2,I=E(C,_,M),V=E(U,_,M),X=E(C,_+y,M),G=E(U,_+y,M);v(6,I,V,G,X);let Y=E(x,_+y*.86,M+.26),ne=E(x,_+.11,M+.44);v(L,E(C+.09,_+y*.84,M+.058),ne,Y),v(P,E(U-.09,_+y*.84,M+.058),Y,ne)}function $(E,x,w,y,_,M,L,P=5){F(E,x,w,y,_,M,L,P,14,.124),v(14,E(x-M/2+.124,y,_+L),E(x+M/2-.124,y,_+L),E(x+M/2,y,_),E(x-M/2,y,_))}function j(E,x,w,y,_,M){let L=M?7:17,P=x-y/2,C=x+y/2;v(6,E(P,0,w+.11),E(C,0,w+.11),E(C,_,w+.11),E(P,_,w+.11));let U=4;for(let V=0;V<U;V++){let X=P+y*V/U,G=X+y/U;v(3,E(X+.24,.22,w+.22),E(G-.24,.22,w+.22),E(G-.24,_*.62,w+.22),E(X+.24,_*.62,w+.22)),v(8,E(X+.28,_*.642,w+.24),E(G-.28,_*.642,w+.24),E(G-.28,_*.705,w+.24),E(X+.28,_*.705,w+.24));for(let Y=0;Y<3;Y++)F(E,X+y*(Y+.5)/U/3,_*.73,_-.32,w+.11,.18,.28,L,6)}for(let V of o)$(E,x+V*(y*.5+.5),0,_+.36,w,1.65,1.47,14);let I=w+3.26;for(let V of[P-1.3,C+1.3])v(16,E(V,_,w),E(V,_-.27,I),E(V,_+.33,I),E(V,_+.59,w));v(6,E(P-1.3,_,w),E(C+1.3,_,w),E(C+1.3,_-.27,I),E(P-1.3,_-.27,I)),v(L,E(P-1.3,_-.27,I),E(C+1.3,_-.27,I),E(C+1.3,_+.33,I),E(P-1.3,_+.33,I)),v(14,E(P-1.3,_+.33,I),E(C+1.3,_+.33,I),E(C+1.3,_+.59,w),E(P-1.3,_+.59,w))}d("empire",-73.985673,40.748421,443,28),m(0,18,128,59,0,0,-2),m(16.8,18.5,129,60,5,0,-2);for(let E of o){m(0,17,31,1.3,1,0,E*29.4-2);for(let x=-3;x<=3;x++)m(0,17,1.1,1.7,5,x*5,E*29.5-2);m(0,18,1.1,18,1,E*64,-2);for(let x=-3;x<=3;x++)m(0,16,1.1,1.2,5,E*64,x*4-2);for(let x=-2;x<=2;x++){let w=5*x,y=E*30.55-2;m(.1,6.8,4.6,.53,6,w,y),m(.63,5.92,3.9,.23,3,w,y+E*.31),m(.28,6.72,.24,.35,17,w,y+E*.46),m(6.11,6.53,4.06,.19,8,w,y+E*.43)}for(let x=0;x<3;x++)m(6.78+x*.32,7.11+x*.32,29-x*1.6,4.2-x*.53,x===1?17:6,0,31.4*E-2);for(let x of o)m(0,16.7,2.43,1.76,5,15*x,E*30.28-2),m(8,16.1,.46,.22,17,15*x,E*31.21-2)}for(let[E,x,w,y]of[[18,75,94,49],[75,90,71,48],[90,115,67,41],[115,255,55.5,40],[255,290,51.5,37],[290,309,45.5,28.5],[309,320,42,26],[320,329,36,20]]){m(E,x,w,y,0);let _=Math.round(w/2.9),M=Math.round(y/2.9);for(let L=0;L<4;L++){let P=k(L),C=L%2?M:_,U=L%2?y:w,I=(L%2?w:y)/2;for(let V=1;V<C;V++){let X=U*(V/C-.5);if(L%2?Math.abs(X)<5.8:E>=90&&E<255&&Math.abs(X)<11.8)continue;let G=Math.min(V,C-V)%3===0;F(P,X,E,x-.45,I,G?1.12:.47,G?.71:.33,5,G?14:5,G?.192:.045)}}B(E,x,w,y),x<255?m(x-1,x+.36,w+1.25,y+1.25,5):(O(x-1.83,w,y,x-1.09,w+1.44,y+1.44,6),D(x-1.09,x-.52,w+1.44,y+1.44,8),O(x-.52,w+1.44,y+1.44,x+.05,w+2.02,y+2.02,5),O(x+.05,w+2.02,y+2.02,x+.49,w-.32,y-.32,7)),m(x-.05,x+.5,w-.3,y-.3,6);for(let L of o){m(E,x,.9,12,E>=90?1:0,L*w*.5,0);for(let P of[-3,0,3])F(k(L>0?3:1),P,E,x-.5,w*.5+.45,.82,.48,5,14);for(let P of o)m(E,x+.8,2.4,2.4,5,L*(w*.5-1.1),P*(y*.5-1.1)),m(E,x+.4,1.65,1.65,5,P*(w*.5-1.2),L*6)}}for(let E of o){m(18,75,31,1.5,0,0,24.7*E),m(90,253,24.2,2,1,0,20.4*E);for(let x=-3;x<=3;x++){let w=k(E>0?0:2),y=x*3.025;F(w,y,90,255,21.38,1.04,.62,5,14,.14),F(w,y,90,253,22,.48,.33,14,5,.055),m(253,254.29,.66,.78,7,y,E*22.03),m(254.29,255.38,.5,.55,9,y,E*22.03)}for(let x of[-12.2,12.2])m(90,255,1.85,2.8,5,x,E*20.6),m(255,290,1.5,1.2,5,x,E*18.6);for(let x of o){m(17.5,73,17,2,0,36*x,24.5*E);for(let w=0;w<3;w++)m(18,75,1.5,1.2,5,(30+w*6)*x,25.6*E);m(319,323,.45,.45,7,20.5*x,13*E)}m(320.5,321,42,.22,7,0,13*E),m(320.5,321,.22,26,7,20.5*E,0)}for(let E=0;E<4;E++){let x=k(E),w=(y,_,M)=>{let L=x(y,_,M);return L[2]-=2,L};if(E%2){j(w,0,64.57,13.92,8.65,!1);for(let y=-2;y<=2;y++)H(w,y*3.1,2.93,4.15,9.72,64.72)}else for(let y of o)for(let _=0;_<5;_++){let M=y*(20.25+_*9.61);if($(w,M,0,16.8,29.44,1.55,.94),H(w,M,1.46,3.5,12.66,30.52),_<4){v(6,w(M+y,0,29.69),w(M+y*8.6,0,29.69),w(M+y*8.6,6.19,29.69),w(M+y,6.19,29.69));for(let L of[1,2,3]){let P=M+y*(2.39*L);v(3,w(P-1.03,.56,29.84),w(P+1.03,.56,29.84),w(P+1.03,5.37,29.84),w(P-1.03,5.37,29.84))}}}}for(let E of o){let x=k(E>0?0:2);for(let y of o){for(let _=0;_<3;_++){let M=y*(30+6*_);$(x,M,18.62,70.28,26.16,1.29,.66),H(x,M,1.29,4.5,65.65,26.91)}for(let _=0;_<2;_++){let M=y*(33+6*_);F(x,M,18.62,69.28,25.45,.45,.36,14),H(x,M,3.89,3.67,70.4,25.58)}for(let _ of[5.5,8.5]){let M=2.9210526315789473*_*y,L=20.65;$(x,M,115.52,237.75,L-.7,1.21,1.63),$(x,M,237.75,247.3,L-.62,1.07,1.22);for(let P of o)F(x,M+P*.312,118.2,232.65,L+.91,.175,.133,14,6);H(x,M,1.03,4.32,232.84,L+.99),v(5,x(M-.45,247.3,L+.61),x(M+.45,247.3,L+.61),x(M,250.68,L-.05))}}for(let y=0;y<4;y++){let _=4.1*[30,41,51,60][y];for(let M=-4;M<=3;M++){let L=(M+.5)*3.025;H(x,L,2.045,1.39,_-.87,21.56,6,14)}}let w=k(E>0?3:1);for(let y of o)for(let[_,M,L,P]of[[18.62,72.45,94,49],[75.65,87.96,71,48],[90.62,112.42,67,41],[115.51,248.24,55.5,40]]){let C=P*(.5-2/Math.round(P/2.9))*y;$(w,C,_,M,L/2-.02,1.62,1.3),H(w,C,1.33,3.96,M-4.19,L/2+1.36)}}for(let E of o){let x=k(E>0?0:2);for(let[w,y,_,M]of[[255.5,289,18.2,18.5],[290.5,308,12.2,14.25],[309.5,319,12.2,13]]){m(w,y,_,.94,1,0,E*(M+.35));let L=Math.round(_/3);for(let P=0;P<=L;P++){let C=(P/L-.5)*_,U=P===0||P===L,I=M+(U?1.71:1.42);F(x,C,w,y,M+.77,U?1.66:1.04,U?.94:.65,5,14,U?.22:.13);let V=y-(U?4.6:2.4),X=x(C-.36,V,I),G=x(C+.36,V,I),Y=x(C,y-.22,I),ne=x(C,V+.7,I+.46);v(17,X,ne,Y),v(7,Y,ne,G),v(6,G,ne,X)}m(y-.3,y+.2,_+1.56,2,5,0,(M+.9)*E);for(let P of o){let C=P*(_*.5+1.77);m(w,y-2.2,1.52,1.48,5,C,E*(M+.38)),m(w,y-4.17,.47,.44,14,C,E*(M+1.2)),m(y-2.2,y-1.48,1.32,1.15,7,C,E*(M+.38))}}for(let w of o)A(w*41,E*15,75.45,6.2,4.4),A(w*54,E*20,18.42,7,4.7),A(w*30.7,E*12,115.43,3.28,4.4);m(75.4,76.31,.46,42,14,46.8*E,0),m(115.4,116.22,.43,34.5,14,33.1*E,0)}for(let E=0;E<4;E++){let x=k(E),w=E%2?4:6,y=E%2?20.8:13.15;for(let _=-w;_<=w;_++)F(x,3*_,320.41,323.25,y-.17,.3,.36,7)}D(320.56,321.74,41.83,26.58,16),O(321.74,41.83,26.58,321.93,41.36,26.11,7),D(322.98,323.32,41.98,26.75,7);for(let[E,x,w]of[[309,45.5,28.5],[320,42,26],[329,36,20]])for(let y of o){let _=Math.round(x/2.9),M=k(y>0?0:2);for(let L of o)for(let P of[2,4]){let C=L*x*(.5-P/_),U=w*.5,I=E-(E===309?10:6.5);F(M,C,I,E-1.7,U,1.12,.82,17,14,.136),F(M,C,I+.33,E-2.1,U+.82,.61,.23,8,7,.065),v(7,M(C-.43,I,U+.82),M(C+.43,I,U+.82),M(C,I-1.46,U+.28))}for(let L of o){let P=L*(w/2-.76),C=y*(x/2-.82);m(E+.71,E+1.54,1.37,1.47,7,C,P),m(E+1.54,E+2.24,.89,.89,9,C,P)}}d("wtc",-74.013189,40.713,541,43,0),m(0,8,62,62,1),m(8,55,64.4,64.4,2),R(8,54.9,64.4,64.4,32,32,.39,7),m(54.6,55.1,65.5,65.5,7),D(7.31,8.2,64.85,64.85,16);for(let E=0;E<4;E++){let x=k(E);for(let _=-3;_<=3;_++)F(x,_*3.51,0,7.3,31,.54,.83,7);for(let _=-15;_<=15;_++){let M=_*2.0125;for(let L=0;L<4;L++){let P=8.2+11.56*L,C=P+11.43,U=_+L&1?.31:-.31;v(16,x(M-.47,P,32.58),x(M+U,P+.69,32.99),x(M+U,C-.69,32.99),x(M-.47,C,32.58)),v(L%2?7:16,x(M+U,P+.69,32.99),x(M+.47,P,32.58),x(M+.47,C,32.58),x(M+U,C-.69,32.99))}}for(let _=1;_<4;_++){let M=8.2+11.56*_;v(6,x(-32.23,M-.24,33.06),x(32.23,M-.24,33.06),x(32.23,M+.24,33.06),x(-32.23,M+.24,33.06)),v(7,x(-32.23,M+.24,33.06),x(32.23,M+.24,33.06),x(32.23,M+.4,32.17),x(-32.23,M+.4,32.17))}for(let _=-3;_<3;_++){let M=(_+.5)*3.51;v(3,x(M-1.47,.55,31.16),x(M+1.47,.55,31.16),x(M+1.47,5.66,31.16),x(M-1.47,5.66,31.16)),F(x,M,.39,6.33,31.23,.16,.31,7),v(9,x(M-1.4,5.82,31.31),x(M+1.4,5.82,31.31),x(M+1.4,6.13,31.31),x(M-1.4,6.13,31.31))}let[w,,y]=x(0,0,33);m(6.65,7.22,E%2?5.7:24,E%2?24:5.7,7,w,y),m(6.31,6.65,E%2?5.2:23.2,E%2?23.2:5.2,16,w,y)}let q=32.5;function Z(E,x,w){let y=Math.hypot(x[0]-E[0],x[2]-E[2]),_=Math.round(y/2.1),M=(x[0]-E[0])/y,L=(x[2]-E[2])/y,P=Math.sign(E[0]*L-E[2]*M),C=(I,V,X)=>{let G=(V-E[1])/(w[1]-E[1]);return[(E[0]+x[0])*.5*(1-G)+w[0]*G+M*I+L*P*X,V,(E[2]+x[2])*.5*(1-G)+w[2]*G+L*I-M*P*X]};for(let I=1;I<_;I++){let V=(I/_-.5)*y,X=E[1],G=Math.min(I,_-I)%5===0,Y=G?.17:.087,ne=G?.29:.133,W=X+(w[1]-X)*(1-2*(Math.abs(V)+Y+.02)/y),K=G?.074:.029;v(7,C(V-Y+K,X,ne),C(V+Y-K,X,ne),C(V+Y-K,W,ne),C(V-Y+K,W,ne)),v(16,C(V-Y+K,X,ne),C(V-Y,X,0),C(V-Y,W,0),C(V-Y+K,W,ne)),G&&v(7,C(V+Y,X,0),C(V+Y-K,X,ne),C(V+Y-K,W,ne),C(V+Y,W,0))}let U=I=>y*.5*(1-(I-E[1])/(w[1]-E[1]));for(let I of[81.9,151.6,233.6,307.4,348.4]){let V=Math.min(U(I-.95),U(I+.73))-.96;if(V<1.6)continue;let X=-V,G=V;v(16,C(X,I-.95,.395),C(G,I-.95,.395),C(G,I+.34,.395),C(X,I+.34,.395)),v(7,C(X,I+.34,.395),C(G,I+.34,.395),C(G,I+.53,.59),C(X,I+.53,.59)),v(16,C(X,I+.53,.59),C(G,I+.53,.59),C(G,I+.73,0),C(X,I+.73,0))}if(w[1]<E[1]){for(let I=-7;I<=7;I++){let V=I*y/_;if(Math.abs(I)%3===2)continue;let X=360.5,G=380.7;v(16,C(V-.54,X,.31),C(V+.54,X,.31),C(V+.54,G,.31),C(V-.54,G,.31)),v(7,C(V-.54,X,.31),C(V-.86,X,.47),C(V-.86,G,.47),C(V-.54,G,.31)),v(6,C(V+.54,X,.31),C(V+.86,X,.47),C(V+.86,G,.47),C(V+.54,G,.31))}for(let I of[359.5,380.7]){let V=U(I),X=U(I+.85);v(7,C(-V,I,.36),C(V,I,.36),C(X,I+.85,.36),C(-X,I+.85,.36))}}}for(let E=0;E<4;E++){let x=p(E-.5,4,q*Math.SQRT2,55),w=p(E+.5,4,q*Math.SQRT2,55),y=p(E,4,q,417),_=p(E+1,4,q,417);v(3,w,x,y),v(2,y,_,w),Z(x,w,y),Z(y,_,w);for(let L of[x,w]){S(L,y,.79,7);let P=L===x?-.76:.76,[C,,U]=p(E+1,4,P,0);S([L[0]+C,55,L[2]+U],[y[0]+C,417,y[2]+U],.23,16)}S(p(E,4,q+.14,55),p(E,4,q+.14,416),.26,7);let M=(L,P,C,U)=>{let I=(C-55)/362;return[(L[0]*(1-I)+P[0]*I)*U,C,(L[2]*(1-I)+P[2]*I)*U]};for(let[L,P,C,U,I]of[[382,383,7,1.012,1.022],[393,394,7,1.012,1.02],[401,404,6,1.016,1.016],[404,405,7,1.016,1.026],[412.1,413.1,16,1.01,1.022],[413.1,414.5,8,1.022,1.022],[414.5,415.6,7,1.022,1.035],[415.6,416.86,7,1.035,1.001]]){let V=M(w,y,L,U),X=M(w,y,P,I);v(C,V,M(x,y,L,U),M(x,y,P,I),X),v(C,V,X,M(w,_,P,I),M(w,_,L,U))}}m(416.2,417.1,q*Math.SQRT2,q*Math.SQRT2,7,0,0,Math.PI/4),m(417,418,41,41,6,0,0,Math.PI/4),d("chrysler",-73.975333,40.751601,319,38),m(0,20,52,58,0,4,-4),m(20,62,48,54,0,3,-3),m(62,90,36,46,0),m(89,91,37,47,7),m(91,199,28,34,0);for(let E of o)for(let x of o)A(E<0?-19.61:22.6,-3+18*x,62,E<0?1.93:3.2,6.3),A(11*E,19.52*x,90.96,4.3,2.94);for(let E=0;E<4;E++){let x=k(E),w=(C,U)=>(I,V,X)=>{let G=x(I,V,X);return G[0]+=C,G[2]+=U,G},y=w(4,-4),_=w(3,-3),M=E%2?26:29;j(y,0,M,12.67,8.13,!0);for(let C of o){let U=E%2?10:9,I=(E%2?58:52)/(U*2);for(let V=3;V<U;V+=2){let X=V*I*C;$(y,X,0,18.15,M-.02,1.14,1.12,14),H(y,X,1.15,2.54,14.84,M+1.25,16,7)}for(let V of[7.9,14.7,E%2?25.9:22.9]){let X=E%2?24:27;$(_,V*C,20.36,60.63,X-.04,1.65,1.36),F(_,V*C,21.27,53.36,X+1.31,.63,.28,14),H(_,V*C,1.4,5.4,54,X+1.46,16,7)}}let L=E%2?18:23,P=E%2?46:36;for(let C=0;C<Math.round(P/3.8);C++){let U=Math.round(P/3.8),I=P/U,V=(C+.5)*I-P/2;$(x,V,62.44,83.89,L-.04,1.03,.69),H(x,V,I-.21,3.14,84.08,L+.37,C%2?14:6,C%2?6:7)}for(let C of o){let U=(ne,W,K)=>x((P/2+ne)*C,W,L+K),I=U(1.21,89.04,1.62),V=U(-1.16,84.85,-.94),X=U(.37,91.67,.63),G=U(2.58,89.84,3.07);if(E%2===0)for(let ne of[-1,1]){let W=U(ne*1.45-1.05,88.61,-.59-ne*1.45);v(6,V,W,I),v(7,W,X,I),v(7,X,G,W),v(16,G,I,W)}let Y=E%2?34/12:28/10;for(let ne=3;ne<=(E%2?5:4);ne+=2){let W=ne*C*Y,K=E%2?14:17;$(x,W,91.6,178.71,K-.04,1.01,.94),H(x,W,1.12,4.68,173.86,K+.97,6,7),v(5,x(W-.36,178.71,K+.91),x(W+.36,178.71,K+.91),x(W,181.52,K))}}}D(18.17,18.92,52.63,58.63,16,4,-4),m(18.92,19.93,53.63,59.63,14,4,-4),D(19.09,19.56,53.91,59.91,7,4,-4),D(60.56,61.14,48.95,54.95,6,3,-3),m(61.14,62.27,49.62,55.62,14,3,-3),D(88.15,88.73,37.11,47.11,7),B(20,62,48,54,3,-3),B(62,90,36,46),B(91,198,28,34),R(91,198,28,34,10,12,.68),D(87.4,88.17,36.7,46.7,16),D(90.2,90.74,37.34,47.34,8);for(let E=0;E<4;E++){let x=k(E),w=E%2?34:28,y=E%2?14:17,_=w/(E%2?12:10),[M,,L]=x(0,0,y+.31),P=_*4;m(91.12,181.5,E%2?.52:P,E%2?P:.52,1,M,L);for(let C=-2;C<=2;C++)F(x,C*_,91,182,y+.55,C%2?.54:.76,.51,5,14);for(let C of o){let U=C*_,I=(V,X,G)=>x(U+Math.cos(V)*X,181.5+Math.sin(V)*X,y+G);for(let V=0;V<8;V++){let X=Math.PI*V/8,G=Math.PI*(V+1)/8;v(6,I(X,2.36,.79),I(G,2.36,.79),x(U,181.5,y+.79)),v(7,I(X,2.64,1.05),I(G,2.64,1.05),I(G,2.19,1.05),I(X,2.19,1.05))}}}for(let E=0;E<4;E++){let x=Math.cos(E*r/4),w=Math.sin(E*r/4),y=E%2?34:28,_=E%2?14:17,M=(L,P,C)=>[L*x-(_+C)*w,P,L*w+(_+C)*x];for(let L=0;L<10;L++){let P=(L/10-.5)*y,C=P+y/10;v(6,M(P,186,.48),M(C,186,.48),M(C,190,.48),M(P,190,.48)),v(7,M(P,189.95,.55),M(C,189.95,.55),M((P+C)/2,186.32,.55)),v(16,M(P+.66,189.96,.6),M(C-.66,189.96,.6),M((P+C)/2,187.92,.6))}}m(184,186,29,35,6),m(198,201,30,36,7),D(185.5,185.93,29.28,35.28,7),D(198.28,198.93,30.24,36.24,8),D(200.45,201,30.23,36.23,9);for(let E of o)for(let x of o){S([13*E,196,16*x],[17*E,201,20*x],1.5,7),S([16*E,201,19*x],[20*E,201.8,23*x],.93,7);let w=(y,_,M)=>[(13+y+_)*E,M,(16+y-_)*x];for(let y of o){v(7,w(0,y*4,198.8),w(6.45,y*.8,201.7),w(4,0,203.12)),v(16,w(0,y*4,198.8),w(6.45,y*.8,201.7),w(2,0,196.7)),v(7,w(6.45,y*.8,201.7),w(8.65,0,201.3),w(8.26,0,199.1)),v(7,w(4,0,203.12),w(8.65,0,201.3),w(6.45,y*.8,201.7));for(let _=0;_<3;_++){let M=198.5-_*.65;v(_===1?16:7,w(.05,y*(3.97-_*.43),M),w(5.85,y*1.03,200.83),w(.16,y*(3.99-_*.43),M+.55))}}}m(201,224,25,25,0),R(201,224,25,25,6,6,1.3,7),D(202.1,202.62,26,26,6),D(217.1,217.94,26,26,7);for(let[E,x]of[[221,14.5],[229,12.5],[237,10.5],[245,9],[253,7],[260,5],[266,3.75]]){let w=Math.max(6,x*.98);m(E-3,E,2*x,2*x,7),D(E-2.96,E-2.49,2*x+.27,2*x+.27,16);for(let y=0;y<4;y++){let P=function(X,G=1,Y=x){let ne=G*x*Math.cos(X);return[ne*M-Y*L,E+G*w*Math.sin(X),ne*L+Y*M]},_=r*y/4,M=Math.cos(_),L=Math.sin(_),C=x>7?9:5,U=Math.PI/C,I=Math.min(.64,x*.081),V=P(0,0,x+.66*I);for(let X=0;X<C;X++){let G=U*X,Y=U*(X+1),ne=(G+Y)*.5,W=P(G,.33,x+.51*I),K=P(Y,.33,x+.51*I),oe=P(G,.391,x+.98*I),le=P(Y,.391,x+.98*I),fe=g(oe,le,.115),J=g(oe,le,.885),ie=P(ne,.91,x+.26*I);v(7,W,K,V),v(16,W,K,le,oe),v(7,oe,fe,ie),v(7,oe,ie,P(G,.91,x+I)),v(7,J,le,ie),v(7,le,P(Y,.91,x+I),ie);let Q=fe.map((re,de)=>(re+J[de]+ie[de])/3),se=re=>{let de=g(re,Q,.22);return de[0]+=L*.69*I,de[2]-=M*.69*I,de},pe=se(fe),z=se(J),N=se(ie);v(7,fe,J,z,pe),v(16,J,ie,N,z),v(6,ie,fe,pe,N);let te=X%3===1?9:8;if(x>8){let re=g(pe,N,.27),de=g(z,N,.27),ue=g(pe,N,.345),ve=g(z,N,.345);v(te,pe,z,de,re),v(16,re,de,ve,ue),v(te,ue,ve,N)}else v(te,pe,z,N);for(let re=0;re<2;re++){let de=re?ne:G,ue=re?Y:ne,ve=P(de,1),_e=P(ue,1),Ee=P(de,.959,x+.91*I),Le=P(ue,.959,x+.91*I),Re=re?ie:P(G,.91,x+I),De=re?P(Y,.91,x+I):ie;v(7,P(de,1,0),P(ue,1,0),_e,ve),v(9,ve,_e,Le,Ee),v(6,Ee,Le,De),v(6,Ee,De,Re)}}}}b(269,284,2.7,1.25,7),b(284,319,1.25,.18,7);for(let E of[273,278,283])T(E,E+.69,2.78-(E-269)*.093,9);return n}import Fv from"./liberty.data.js";function Mp(s){let e=s?256:512,t=256,n=new Uint8Array(e*t*4),i=95327,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,o=Float32Array.from({length:4096},r),a=h=>h*h*(3-2*h);function c(h,u,f,d){let m=h*f,v=u*d,g=m|0,p=v|0,b=a(m-g),S=a(v-p),T=g+1===f?0:g+1,D=p+1===d?0:p+1;return(o[g+p*64]*(1-b)+o[T+p*64]*b)*(1-S)+(o[g+D*64]*(1-b)+o[T+D*64]*b)*S-.5}for(let h=0;h<t;h++)for(let u=0;u<e;u++){let f=(h*e+u)*4,d=u/e,m=h/t,v=r()-.5,g=c(d,m,6,5),p=c(d,m,35,3),b=c(d,m,61,60);if(s){let S=.24*Math.max(0,g*.8+p*.47+b*.33),T=.905+v*.042+b*.055+p*.045,D=.18*Math.max(0,-p-.06)*Math.max(.1,.38-g);n[f]=255*Math.min(1,T+S*.45+D*.67),n[f+1]=255*Math.min(1,T+S*.18-D*.46),n[f+2]=255*Math.min(1,T+S*.32-D*.34)}else{let S=h>>5,T=(u+(S&1?32:0))%512,D=T%64,k=h%32,F=g*.16+b*.13+p*.075+v*.16,O=o[(T>>6)+8*S]-.5,A=.79+O*.23+F;D<=1||k<=1?A*=.48:k>=30||D===63?A*=1.13:(k<4||D===2)&&(A*=.85),n[f]=255*Math.min(1,A),n[f+1]=255*Math.min(1,A-O*.052),n[f+2]=255*Math.min(1,A-O*.12)}n[f+3]=255}let l=new Yt(n,e,t);return l.wrapS=l.wrapT=zt,l.generateMipmaps=!0,l.magFilter=ht,l.minFilter=Vt,l.anisotropy=4,l.needsUpdate=!0,l}async function bp(){let s=new yt;s.name="Statue of Liberty";function e(E,x,w=s){let y=new $e(E,x);return y.name=x.name,y.castShadow=y.receiveShadow=!0,w.add(y),y}let t=jd(Uint8Array.from(atob(Fv),E=>E.charCodeAt(0))),n=new DataView(t.buffer,t.byteOffset,t.length),i=n.getUint32(0,!0),r=n.getUint32(4,!0),o=n.getUint32(8,!0),a=new Float32Array(i*3),c=new Float32Array(i*3),l=new Float32Array(i*3),h=new Float32Array(i*2),u=new Ue,f=50.78;for(let E=0;E<i;E++){let x=12+12*E;for(let M=0;M<3;M++){let L=n.getInt16(x+M*2,!0)/512;a[3*E+M]=L,c[3*E+M]=n.getInt8(x+6+M)/127}u.setRGB(t[x+9]/255,t[x+10]/255,t[x+11]/255,lt);let[w,y,_]=[a[E*3],a[E*3+1],a[E*3+2]];h[E*2]=(w+.71*_)/5.8,h[E*2+1]=(y-.23*_+.064*w)/7,u.toArray(l,E*3)}let d=new yt;d.position.y=f,s.add(d);let m=new Ye;m.setAttribute("position",new ut(a,3)),m.setAttribute("normal",new ut(c,3)),m.setAttribute("color",new ut(l,3)),m.setAttribute("uv",new ut(h,2));let v=new Uint32Array(r+o);for(let E=0;E<r+o;E++)v[E]=n.getUint32(12+i*12+E*4,!0);m.setIndex(new ut(v.subarray(0,r),1)),m.computeBoundingBox();let g=Mp(!0),p=new at({name:"Verdigris",vertexColors:!0,roughness:.65,metalness:.195,side:pt,map:g});e(m,p,d);let b=new Ye;b.setAttribute("position",m.attributes.position),b.setAttribute("normal",m.attributes.normal),b.setIndex(new ut(v.subarray(r),1)),e(b,new at({name:"flame",side:pt,color:16761676,roughness:.37,metalness:.32,emissive:16747549,emissiveIntensity:.48}),d);let S=[];function T(E,x,w,y,_,M=0,L=0,P=0){E.applyMatrix4(new Ve().makeRotationFromEuler(new bn(P,M,L,"YXZ"))),E.translate(w,y,_);let{position:C,normal:U,uv:I}=E.attributes,V=new Ue(x),X=new Float32Array(C.count*3),G=y<49.8&&C.count===24&&x!==O&&x!==3489860;for(let Y=0;Y<C.count;Y++){let ne=C.getX(Y),W=C.getY(Y),K=C.getZ(Y),oe=Math.abs(U.getZ(Y))>Math.abs(U.getX(Y));G?I.setXY(Y,(oe?ne:K)/15.8+.033,Math.abs(U.getY(Y))>.7?(ne+K)/7.28:(W-22.9)/7.28):I.setXY(Y,.06,.08);let le=W<49.8?1-.25*Math.max(0,-U.getY(Y)):.9;X[Y*3]=V.r*le,X[Y*3+1]=V.g*le,X[Y*3+2]=V.b*le}E.setAttribute("color",new ut(X,3)),S.push(E)}let D=11970708,k=14009771,F=6905427,O=3157033,A=12825498,R=5087118,B=3305061,H=8306858;function $(E,x,w,y,_,M,L,P=0){T(new tn(y,_,M),L,E,x,w,P)}function j(E,x,w,y,_){let M=new tn(1,x-E,1),L=M.attributes.position;for(let P=0;P<L.count;P++){let C=L.getY(P)>0?y:w;L.setXYZ(P,L.getX(P)*C,L.getY(P),L.getZ(P)*C)}M.computeVertexNormals(),T(M,_,0,(x+E)/2,0)}let q=[[0,.8,30,30,D],[.8,1.3,29,29,A],[1.3,1.7,28,28,k],[1.7,7.1,27.4,27.4,D],[7.1,7.34,27.7,27.7,F],[7.34,7.94,28,28,A],[7.94,8.35,28.45,28.45,k],[8.35,9.14,25,25,D],[9.14,9.5,24.3,24.3,A],[9.5,18.1,20.7,20.7,O],[18.1,19.65,22.85,22.65,D],[19.65,20.2,23,23,F],[20.2,20.9,23.36,23.36,A],[20.9,21.35,23.8,23.8,k],[21.35,22.1,21.5,21.5,A],[22.1,22.9,20.5,20.5,D],[22.9,32.9,20,17.4,F],[32.9,33.55,18,18,A],[33.55,34,17.75,17.75,D],[34,40.65,15.8,15.8,O],[40.65,41.1,18.3,18.3,F],[41.1,41.5,18.8,18.8,k],[41.5,43,18.1,18.1,D],[43,43.65,18.5,19.3,A],[43.65,44.1,20,20,k],[44.1,44.42,20.5,20.5,F],[44.42,44.8,20.7,20.7,A],[44.8,45.25,16,16,D],[45.25,48.75,14.6,14.6,D],[48.75,49.14,15.1,15.1,k],[49.14,49.76,14.6,14.6,F],[49.76,50.64,14.28,14.28,B],[50.64,50.81,14.08,14.08,R]];for(let E of q)j(...E);for(let E of[-1,1])for(let x of[-1,1]){let w=new tn(1,8.6,1),y=w.attributes.position;for(let _=0;_<y.count;_++){let M=y.getY(_)>0?11.425:11.9,L=y.getX(_)*E>0?M:2.06,P=y.getZ(_)*x>0?M:2.06;y.setXYZ(_,E*L,y.getY(_),x*P)}w.computeVertexNormals(),T(w,D,0,13.8,0)}for(let E=0;E<11;E++){let x=22.9+E*.91,w=20-E*.236;j(x+.035,x+.89,w+.22,w+.003,[D,12037278,11838606,12365206][E%4])}for(let E=0;E<4;E++){let x=E*Math.PI/2,w=Math.cos(x),y=Math.sin(x),_=(M,L,P,C,U,I,V)=>$(M*w+P*y,L,P*w-M*y,C,U,I,V,x);for(let M of[-1,1]){_(7.91*M,37.35,8.16,1.98,6.7,1.51,D),_(7.91*M,34.41,8.33,2.23,.64,1.58,A),_(7.91*M,40.33,8.33,2.23,.64,1.58,A);for(let L=0;L<6;L++){let P=1.75+L%2*.45;_(M*(8.94-P/2),35.09+L*.91,8.87,P,.82,.45,D)}_(0,37.36+M*2.73,8.03,13.8,.36,.34,F)}for(let M of[-5.96,-2,2,5.96]){T(new fn(.525,.595,5.74,12),A,M*w+8.63*y,37.36,8.63*w-M*y,x),_(M,34.39,8.63,1.41,.52,1.24,D),_(M,40.26,8.63,1.51,.54,1.24,k),_(M,39.88,8.63,1.25,.26,1.2,D);for(let P of[-1,1])_(M+P*.19,37.27,8.63+.54,.078,5.09,.056,9537145)}_(0,35.08,8.29,13.56,1.2,.36,D),_(0,35.77,8.41,13.64,.2,.36,k),_(0,47.19,7.38,2.44,1.36,.23,F),_(0,47.12,7.52,1.98,1.03,.14,O),_(0,47.98,7.51,2.93,.29,.66,A),_(0,46.36,7.52,3.12,.22,.57,A);for(let M of[-1,1])_(M*4.49,47.33,7.34,5.09,.71,.29,F),_(M*4.49,47.33,7.49,4.76,.54,.16,D);for(let M=0;M<10;M++){let L=(M-4.5)*1.65,P=9.1;T(new fn(.43,.43,.24,12),A,L*w+P*y,42.23,P*w-L*y,x,0,Math.PI/2)}_(0,45.78,10.04,20.22,.12,.11,F),_(0,45.26,10.04,20.22,.09,.09,F);for(let M=-10;M<=10;M++)_(M,45.3,10.04,.075,1.04,.075,F);_(0,13.76,10.42,3.98,7.72,.22,3489860);for(let M of[-1,1])_(M*1.89,13.81,10.61,.27,8.21,.37,F),_(M*.63,13.8,10.56,.105,7.65,.24,O),_(M*2.28,13.76,11.67,.58,8.38,.62,A);for(let M of[11.8,13.8,15.8])_(0,M,10.59,3.89,.143,.29,O);_(0,18.08,11.78,5.58,.48,.78,A),_(0,17.72,11.55,4.72,.26,.67,F),_(0,10.03,11.27,4.97,.71,1.86,A),_(0,13.73,11.3,4.96,.39,1.89,D);for(let M=-4;M<=4;M++)_(M*2.5,19.1,11.63,.51,1.05,.49,A),M!==0&&(_(M*2.5,4.24,13.72,.77,1.75,.1,O),_(M*2.5,5.23,13.77,1.24,.22,.28,A),_(M*2.5,3.26,13.76,1.16,.19,.22,D));E%2===0&&_(0,4.31,13.73,2.28,5.21,.1,O)}let Z=Mp(!1);e(pr(S),new at({name:"Granite and detailing",vertexColors:!0,roughness:.9,metalness:.025,map:Z}));for(let E of S)E.dispose();return s}function Ov(){let e=new Uint8Array(262144),t=64872,n=()=>((t=Math.imul(t,1664525)+1013904223|0)>>>0)/4294967296,i=Float32Array.from({length:256*256},n);function r(a,c,l){let h=a*l,u=c*l,f=Math.floor(h),d=Math.floor(u),m=h-f,v=u-d,g=(p,b)=>i[p%l+256*(b%l)]-.5;return(1-v)*((1-m)*g(f,d)+m*g(f+1,d))+v*((1-m)*g(f,d+1)+m*g(f+1,d+1))}for(let a=0;a<256*256;a++){let c=a%256/256,l=(a>>8)/256,h=r(c,l,9)*.7+r(c,l,22)*.3,u=i[a],f=211+r(c,l,4)*40+h*51+r(c,l,64)*43+(u-.5)*42-(u<.066?49:0)+(u>.968?39:0),d=Math.min(250,Math.max(70,f));e.set([d+h*9,d,d-h*10,255],a*4)}let o=new Yt(e,256,256);return o.wrapS=o.wrapT=zt,o.generateMipmaps=!0,o.anisotropy=4,o.minFilter=Vt,o.magFilter=ht,o.needsUpdate=!0,o}function Sp(){let s=new yt;s.name="Brooklyn Bridge";let e=(x,w,y,_={})=>{let M=new at({vertexColors:!0,side:pt,roughness:w,metalness:y,..._});return M.name=x,{m:M,p:[],colors:[],idx:[],uv:[]}},t=Ov(),n=e("weathered granite",.89,0,{map:t,bumpMap:t,bumpScale:.028}),i=e("bitumen",.91,0,{map:t,bumpMap:t,bumpScale:.012}),r=e("painted steel",.6,.3),o=[],a=e("light",.4,0,{emissive:16756304,emissiveIntensity:.52}),c=new Map,l=271,h=()=>(l=l*16807%2147483647)/2147483647;function u(x,w,...y){c.has(w)||c.set(w,new Ue(w));let _=c.get(w),M=x.p.length/3,L=x===n&&y[0][1]<39,P=1,C=0,U=0;if(L){let[I,V,X]=y,G=V[0]-I[0],Y=V[1]-I[1],ne=V[2]-I[2],W=X[0]-I[0],K=X[1]-I[1],oe=X[2]-I[2],le=Math.abs(Y*oe-ne*K),fe=Math.abs(ne*W-G*oe),J=Math.abs(G*K-Y*W);P=fe>=le&&fe>=J?1:le>J?0:2,C=Math.min(...y.map(ie=>ie[1])),U=Math.max(...y.map(ie=>ie[1]))}for(let I=0;I<y.length;I++){let V=y[I];x.p.push(...V);let X=1;if(x.m.map){let[G,Y,ne]=V;if(x.uv.push((P===0?ne:G)/5.43,(P===1?ne:Y)/5.43),L){let W=(Y-C)/Math.max(.01,U-C);X=P===1?1.09:.835+.22*W,X*=.64+.36*Ht.smoothstep(Y,0,5.8),Y>7.4&&Y<31.7&&Math.abs(ne)<5.7&&(X*=.72+.28*Ht.smoothstep(Math.abs(Math.abs(G)-52),2.4,3.1)),(Y>34.24&&Y<35.02||Y>36.75&&Y<37.04||Y>6&&Y<6.41)&&(X*=.74),Y>8.25&&Y<9.7&&(X*=.72)}}x.colors.push(_.r*X,_.g*X,_.b*X),I>1&&x.idx.push(M,M+I-1,M+I)}}function f(x,w,y,_,M,L,P,C){let U=y-L/2,I=y+L/2,V=_-P/2,X=_+P/2,G=M-C/2,Y=M+C/2;u(x,w,[U,V,G],[U,V,Y],[U,X,Y],[U,X,G]),u(x,w,[I,V,Y],[I,V,G],[I,X,G],[I,X,Y]),u(x,w,[U,V,Y],[I,V,Y],[I,X,Y],[U,X,Y]),u(x,w,[I,V,G],[U,V,G],[U,X,G],[I,X,G]),u(x,w,[U,X,Y],[I,X,Y],[I,X,G],[U,X,G]),u(x,w,[U,V,G],[I,V,G],[I,V,Y],[U,V,Y])}function d(x,w,y,_,M,L=4){let P=new ae(..._).sub(new ae(...y)).normalize(),C=Math.abs(P.y)>.92?new ae(0,0,1):new ae(0,1,0);C.cross(P).normalize();let U=new ae().crossVectors(P,C),I,V;for(let X=0;X<=L;X++){let G=(X+.5)*Math.PI*2/L,Y=C.clone().multiplyScalar(Math.cos(G)*M).addScaledVector(U,Math.sin(G)*M),ne=[y[0]+Y.x,y[1]+Y.y,y[2]+Y.z],W=[_[0]+Y.x,_[1]+Y.y,_[2]+Y.z];X>0&&u(x,w,I,ne,W,V),I=ne,V=W}}let m=3356218,v=5327943,g=10065032,p=7824986,b=8411206,S=11904401,T=13944235,D=7693395,k=11703403,F=[12364175,11640711,10786180,12760228,11510162,12102552,10983046,12693916],O=()=>F[Math.floor(h()*F.length)],A=x=>10-6*(x/100)**2;function R(x,w,y,_,M,L,P,C){let U=O(),I=.071,V=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([G,Y])=>P===0?[x+C*_*.5,w+Y*M*.5,y+G*L*.5]:[x+G*_*.5,w+Y*M*.5,y+C*L*.5]),X=V.map(G=>{let Y=G.slice();return Y[P]-=I*C,Y});u(n,U,...V);for(let G=0;G<4;G++){let Y=(G+1)%4;u(n,G===0?D:U,V[G],V[Y],X[Y],X[G])}}function B(x,w,y,_,M,L,P,C,U){let I=(G,Y)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([ne,W])=>[x+ne*(_/2-Y),G,y+W*(M/2-Y)]),V=I(w,P),X=I(w+L,C);u(n,U,...X),u(n,D,...V.slice().reverse());for(let G=0;G<4;G++){let Y=(G+1)%4;u(n,U,V[G],V[Y],X[Y],X[G])}}function H(x,w){let y=7.03*w,_=24.52;f(n,D,x,_,w*6.835,3.42,2.12,.2),f(n,S,x,_,w*6.93,3.24,1.88,.22),f(r,4340784,x,_,w*7.05,2.92,1.46,.12);for(let M of[-1,1])f(n,T,x,_+M*1.02,y,3.66,.23,.53),f(r,k,x,_+M*.66,w*7.118,2.89,.078,.055),f(r,k,x+M*1.398,_,w*7.118,.083,1.28,.055);for(let M=0;M<4;M++){let L=x+(M-1.5)*w*.64,P=(C,U,I,V)=>f(r,14269056,L+w*C,_+U,w*7.146,I,V,.07);if(!M){P(.04,0,.116,.85),P(-.037,.355,.21,.113),P(.04,-.398,.34,.1);continue}for(let C of[-1,0,1])P(0,C*.406,.415,.104);for(let C of[-1,1])P(.176,C*.203,.107,.302),M!==3&&P(-.176,C*.203,.107,.302)}}function $(x){let w=n.p.length;d(r,m,[x,37.7,0],[x,44.4,0],.085,7),f(r,k,x,44.4,0,.29,.28,.29);function y(M,L,P=0){return[x+.08+M*4.5,44.04-L*2.49-.32*M+.11*M*Math.cos(M*8+L),.28*Math.sin(M*9-L*.7)*M+.5*M+P]}let _=(M,L,P,C,U)=>{for(let I=0;I<10;I++){let V=M+(L-M)*I/10,X=M+(L-M)*(I+1)/10;u(n,U,y(V,P),y(X,P),y(X,C),y(V,C))}};for(let M=0;M<13;M++)_(M<7?.43:0,1,M/13,(M+1)/13,M%2===0?11677495:16774883);_(0,.43,0,7/13,2243688);for(let M=0;M<5;M++)for(let L=0;L<4;L++){let P=(M+.49)*.084,C=(L+.56)*.13;for(let U of[-.017,.017])u(n,16776159,y(P-.014,C,U),y(P,C+.023,U),y(P+.014,C,U),y(P,C-.023,U))}o.push({first:w,end:n.p.length,X:x})}function j(x){let w=(U,I,V,X,G,Y=S)=>f(n,Y,x,U,I,V,X,G);function y(U,I,V,X,G,Y){w((U+I)*.5,V,X-.115,I-U,G-.115,D);let ne=(I-U)/Y;for(let W=0;W<Y;W++){let K=U+ne*(W+.5);for(let oe of[-1,1]){let le=Math.ceil(G/1.64);for(let J=0;J<le;J++)R(x+oe*(X/2-.048),K,V-G/2+G/le*(J+.5),.12,ne-.037,G/le-.034,0,oe);let fe=Math.ceil(X/1.83);for(let J=0;J<fe+W%2;J++){let ie=Math.max(0,J-W%2*.5),Q=Math.min(fe,J+1-W%2*.5);R(x+X*((ie+Q)*.5/fe-.5),K,V+oe*(G/2-.043),X*(Q-ie)/fe-.039,ne-.037,.11,2,oe)}}}}w(.36,0,9.3,1.3,15.25,8415578),y(.93,2.64,0,8.8,14.55,3),w(2.71,0,8.97,.36,14.8,T),B(x,2.89,0,8.94,14.77,.49,.02,.52,11443847),y(2.89,6.36,0,7.22,13.7,5),B(x,5.89,0,7.79,14.13,.38,.29,0,9338733),w(6.44,0,7.8,.44,14.15,S),w(6.85,0,7.5,.38,14,T);let _=3.1,M=2.42,L=21.6,P=31.7;for(let U of[-1,0,1]){let I=U*5.99,V=U===0?1.36:1.6;if(y(6.96,L,I,6.14,V,18),w(7.43,I,6.88,.91,V+.33,S),w(8.11,I,6.7,.43,V+.19,T),w(L-.28,I,6.52,.62,V+.29,T),U){H(x,U);for(let X of[-1,1]){f(n,S,x+X*2.15,21.4,U*6.869,.85,26.2,.28),f(n,T,x+X*2.15,21.65,U*6.91,1.12,.48,.4),f(n,D,x+X*2.15,29,U*7.013,.21,9,.04);let G=x+X*2.16;f(n,S,G,16.76,U*7.01,.66,7.83,.37),f(n,10721160,G,16.85,U*7.203,.35,7.5,.065),B(G,12.64,U*6.94,1.23,.82,.61,.025,.24,T),B(G,20.39,U*6.94,1.26,.82,.45,.25,.015,T)}}}let C=(U,I)=>[L+(P-L+I)*U,(M+I)*(1-U*U)];for(let U of[-1,1]){let I=U*_;for(let V=0;V<14;V++){let X=L+(P-L)*V/14,G=L+(P-L)*(V+1)/14,Y=U*6.78;u(n,O(),[x-3.07,X,Y],[x+3.07,X,Y],[x+3.07,G,Y],[x-3.07,G,Y])}for(let V of[-1,1]){let X=V===U?6.78*U:0;for(let G=0;G<14;G++){let Y=G/14,ne=(G+1)/14,[W,K]=C(Y,0),[oe,le]=C(ne,0),fe=I+V*K,J=I+V*le;u(n,S,[x-3.07,W,fe],[x+3.07,W,fe],[x+3.07,oe,J],[x-3.07,oe,J]);for(let ie of[-1,1]){let Q=x+ie*3.07;u(n,O(),[Q,W,fe],[Q,W,X],[Q,oe,X],[Q,oe,J]);let se=(pe,z,N=.09)=>{let[te,re]=C(pe,z);return[Q+ie*N,te,I+V*re]};u(n,G%3?12956569:S,se(Y,0),se(ne-.002,0),se(ne-.002,.43),se(Y,.43)),u(n,D,se(Y,0,0),se(ne,0,0),se(ne,0),se(Y,0)),u(n,T,se(Y,.42),se(ne,.42),se(ne,.5,.16),se(Y,.5,.16)),u(n,D,se(Y,.5,.16),se(ne,.5,.16),se(ne,.56,0),se(Y,.56,0))}}}for(let V of[-1,1]){let X=x+3.18*V;B(X,31.36,I,.86,1.02,1.07,.24,.08,T),f(n,S,X,32.49,I,.82,.16,1.12)}}y(31.7,34.66,0,6.24,13.65,4),w(34.77,0,6.75,.45,14,S),B(x,34.32,0,6.72,14.01,.32,.24,.01,T),w(35.09,0,7.1,.28,14.4,T),y(35.23,36.94,0,6.6,13.76,3),w(37.16,0,7.15,.54,14.23,T),w(36.88,0,7.29,.11,14.4,D),w(37.39,0,7.29,.11,14.4,13944241),w(37.46,0,6.47,.06,12.82,7761253);for(let U of[-1,0,1]){w(37.63,U*5.59,7.18,.74,2.81,S),w(37.93,U*5.59,7.35,.14,2.97,T),B(x,38,U*5.59,7.33,2.95,.21,.02,.27,11971739);for(let I of[-1,1])f(n,T,x+I*3.33,36.04,U*5.59,.56,2.17,2)}for(let U of[-1,1]){for(let I of[-1,1]){let V=U*3;for(let X=-1;X<=1;X++)f(n,D,x+I*3.321,36.11,V+X*.78,.11,1.12,.6),f(n,S,x+I*3.383,36.06,V+X*.78,.08,.96,.48);f(n,T,x+I*3.51,35.49,V,.21,.14,2.87),f(r,m,x+I*3.42,10.2,U*6,.26,1.05,.73),f(a,16766361,x+I*3.57,10.22,U*6,.15,.69,.41)}for(let I=-2;I<=2;I++)f(n,D,x+I*1.14,36.12,U*6.91,.71,1.12,.09);f(a,16772540,x,34.57,U*6.94,3.4,.11,.13)}$(x)}j(-52),j(52);function q(x,w,y,_,M,L,P=r){u(P,L,[x,A(x)+M,y],[x,A(x)+M,_],[w,A(w)+M,_],[w,A(w)+M,y])}for(let x=-100;x<100;x+=2){let w=x+2;q(x,w,-5.5,5.5,0,5855061,i),q(x,w,-5.5,5.5,-1.25,m),q(x,w,-.63,.63,.43,9862499,i);for(let y=0;y<4;y++)q(x+y*.5,x+y*.5+.032,-.62,.62,.45,5457463,i);for(let y of[-1,1]){let _=5.47*y,M=A(x),L=A(w);for(let P of[1.31,2.36,3.39,4.44])q(x,w,y*(P-.18),y*(P+.18),.012,4802633,i);x%20===0&&x!==-100&&q(x,x+.09,y*.7,y*5.18,.025,m),u(r,v,[x,M,_],[w,L,_],[w,L-1.25,_],[x,M-1.25,_]),d(r,g,[x,M,_+y*.07],[w,L,_+y*.07],.074),x%4===0&&f(r,b,x,M-.61,_+y*.064,.17,1.34,.12),d(r,m,[x,M-1.26,_],[w,L-1.26,_],.134),d(r,p,[x,M-1.21,_+.05*y],[w,L,_+.05*y],.105),d(r,p,[x,M+.01,_+.05*y],[w,L-1.21,_+.05*y],.105),u(r,m,[x,M,.63*y],[w,L,.63*y],[w,L+.43,.63*y],[x,M+.43,.63*y]),q(x,x+1.05,y*2.86,y*2.935,.03,14012352),q(x,w,y*.76,y*.85,.029,13673824),q(x,w,y*4.96,y*5.04,.029,14407624);for(let P of[_,.62*y]){let C=Math.abs(P)<1?1.2:.82;d(r,m,[x,M,P],[x,M+C,P],.068),d(r,m,[x,M+C,P],[w,L+C,P],.073),d(r,g,[x,M+C-.28,P],[w,L+C-.28,P],.043)}}}for(let x of[-1,1]){let w=75.18*x,y=A(w);for(let L of[-1,1]){let P=5.21*L;f(r,m,w,y+1.51,P,.167,3.02,.18),f(r,v,w,y+.43,P,.341,.86,.241),d(r,b,[w,y+2.19,P],[w,y+2.99,P-L*.98],.093)}for(let L of[2.98,3.43])f(r,m,w,y+L,0,.141,.121,10.61);for(let L=-6;L<6;L++)d(r,p,[w,y+(L%2?2.98:3.43),L*.861],[w,y+(L%2?3.43:2.98),(L+1)*.861],.051);let _=-2.81*x,M=w+.222*x;f(r,2512970,w+.128*x,y+3.31,_,.16,1.01,3.52);for(let L of[-1,1]){let P=_+L*.86;f(r,13029052,M,y+3.31+.442*L,_,.039,.044,3.39),f(r,13029052,M,y+3.31,_+L*1.65,.039,.914,.046),f(r,13948088,M,y+3.23,P,.042,.433,.107);for(let C of[-1,1])d(r,13948088,[M,y+3.056,P],[M,y+3.245,P+.187*C],.072);f(r,12896690,M,y+3.56,P,.044,.076,.61),f(r,m,w+.246*x,y+3.9,P,.35,.113,.55),f(a,16770227,w+.332*x,y+3.837,P,.116,.05,.42)}}for(let x of[-52,52])for(let w of[-1,1]){for(let y=-2;y<=2;y++){let _=x+y*1.77;f(r,5259059,_,.791,w*7.66,.363,1.58,.407),f(r,m,_,1.57,w*7.66,.43,.18,.475);for(let M of[.43,1.1])f(r,g,_,M,w*8.062,.115,.111,.059)}for(let y of[.43,1.1])f(r,6969413,x,y,w*7.906,7.97,.294,.28)}for(let x=-90;x<=90;x+=6){if(Math.abs(Math.abs(x)-52)<4)continue;let w=A(x);f(r,v,x,w-1.19,0,.26,.55,11.48);for(let y of[-1,1]){d(r,b,[x,w-1.31,4.46*y],[x,w-.05,5.68*y],.094),f(r,b,x,w-.68,5.63*y,.35,1.37,.13);for(let _ of[-1.13,-.22])f(r,g,x,w+_,5.71*y,.17,.115,.064)}}for(let x of[-52,52])for(let w of[-1,1]){for(let y of[-1,1]){let _=x+2.16*y;for(let[M,L,P,C,U]of[[10.71,1.43,3.61,.52,D],[12.48,1.61,.25,.62,T],[12.72,1.39,.34,.45,S],[20.93,1.37,.31,.5,S],[21.16,1.48,.14,.57,T],[32.92,1.34,.43,.47,S],[33.22,1.46,.19,.55,T]])f(n,U,_,M,w*6.883,L,P,C);f(r,m,_,12.97,7.08*w,.51,.26,.3),f(a,16768938,_,13.13,7.08*w,.43,.095,.24)}for(let y=-3;y<=3;y++){let _=x+y*.95;d(r,m,[_,37.92,6.49*w],[_,38.77,6.49*w],.058)}for(let y of[38.33,38.77])d(r,p,[x-2.85,y,w*6.49],[x+2.85,y,w*6.49],.057);for(let y of[5.32,.67])for(let _ of[-1,1]){let M=x+_*3.43,L=y*w;f(r,m,M,33.74,L,.86,1.6,.98),f(r,g,M,34.59,L,.93,.18,1.05),f(r,b,M,33.05,L,1,.21,1.12);for(let P of[-1,1]){let C=L+P*.39;d(r,b,[M,33.04,C],[x+_*4.16,33.83,C],.146,5),f(r,p,M+_*.49,33.82,C,.21,.85,.16),d(r,k,[M+_*.398,34.22,C],[M+_*.67,34.22,C],.12,6)}}for(let y=-1;y<=1;y++){let _=x+y*.74;f(n,D,_,29.58,w*6.825,.48,3.54,.11),f(n,S,_,29.57,w*6.896,.32,3.25,.069),f(n,T,_,31.41,w*6.947,.57,.19,.32)}}for(let x of[-1,1]){let w=x*98.3;f(n,D,w,1.31,0,3.4,3.21,11.65),f(n,S,w,2.64,0,3.39,.42,11.95);for(let y of[-1,1]){let _=y*5.36;f(n,S,w,4.1,_,3.38,2.7,1.18),f(n,T,w,5.47,_,3.38,.25,1.28),f(r,m,w,5.63,_,1.13,.23,.79),f(r,p,w,5.83,_,.57,.35,.62),f(a,16767633,w,6.09,_,.34,.18,.32);for(let M=0;M<3;M++){let L=x*(99-M*.18);q(L,L+.09,y*.65,y*4.8,.037,m)}}}function Z(x){let w=Math.min(100,Math.abs(x));return w<52?12.35+24.38*(w/52)**2:5.66+31.07*((100-w)/48)**1.38}function E(x){let w=new Ue(8547678),y=8;for(let _=-100;_<=100;_+=2){let M=(Z(_+.08)-Z(_-.08))/.16,L=r.p.length/3;for(let P=0;P<y;P++){let C=2*Math.PI*P/y,U=.174*Math.cos(C)/Math.sqrt(1+M*M);if(r.p.push(_-U*M,Z(_)+U,x+.174*Math.sin(C)),r.colors.push(w.r,w.g,w.b),_>-100){let I=L+P,V=L+(P+1)%y;r.idx.push(I-y,V-y,V,I-y,V,I)}}}}for(let x of[-1,1]){for(let w of[5.32*x,.67*x]){E(w);for(let y=-92;y<=92;y+=4){if(Math.abs(Math.abs(y)-52)<4)continue;let _=Z(y),M=A(y),L=Math.abs(w)>4,P=(Z(y+.1)-Z(y-.1))/.2,C=.179/Math.sqrt(1+P*P);d(r,4735549,[y,M+.36,w],[y,_,w],.072,4),d(r,g,[y-C,_-C*P,w],[y+C,_+C*P,w],.237,6),L&&(f(r,m,y,_+.23,w,.228,.17,.213),f(a,16765847,y,_+.415,w,.285,.27,.285),f(r,v,y,M+.24,w,.32,.51,.29),d(r,b,[y,M+.49,w],[y,M+.96,w],.128,5))}for(let y of[-1,1])for(let _ of[-1,1]){let M=y*52+_*3.81;for(let L=0;L<8;L++){let P=y*52+_*(8+L*4.76),C=A(P)+.65,U=[M,33.16+L*.15,w],I=[P,C,w];if(d(r,p,U,I,.084,4),Math.abs(w)>4){let V=Math.hypot(U[0]-P,U[1]-C);d(r,g,I,[P+.66*(U[0]-P)/V,C+.66*(U[1]-C)/V,w],.124,5),f(r,v,P,C-.308,w,.255,.68,.278)}}}}for(let w=-96;w<100;w+=12){if(Math.abs(Math.abs(w)-52)<5||Math.abs(w)>91)continue;let y=x*5.18,_=A(w);d(r,m,[w,_,y],[w,_+3.3,y],.087),d(r,m,[w,_+3.2,y],[w,_+3.55,y-x*.88],.07),d(r,m,[w,_+2.65,y],[w,_+3.43,y-x*.63],.047),f(r,m,w,_+.43,y,.2,.86,.21),f(r,m,w,_+3.52,y-x*.97,.31,.15,.59),f(a,16775123,w,_+3.35,y-x*.97,.28,.2,.44)}}for(let x of[-1,1]){let w=x*96.4;f(n,S,w,7.41,0,8.06,.59,12.15),f(n,T,w,7.76,0,8.25,.17,12.35),f(i,m,w,7.89,0,7.44,.11,11.39),f(i,790548,x*100.21,5.55,0,.23,3.45,10.94);for(let y of[-1,1]){let _=y*5.45;f(n,S,w,5.45,_,7.95,3.7,.93),f(r,m,w,7,y*2.77,7.89,.18,4.43);for(let M=0;M<4;M++){let L=x*(93.07+M*2.21);f(n,T,L,5.37,_+y*.51,.41,3.42,.219),f(n,D,L+x*.26,5.68,_+y*.49,.09,2.82,.16)}f(n,D,w,6.91,_+y*.53,7.95,.13,.17),f(r,m,x*92.22,6.97,y*2.88,.19,.61,4.58);for(let M of[-1,1])f(a,16768929,x*92.09,6.91,y*2.88+M*1.59,.105,.25,.34);for(let M of[5.32,.67]){let L=y*M;f(r,m,94.13*x,8.017,L,3.13,.23,1.07);for(let P of[-1,1]){let C=L+P*.384;u(r,b,[x*92.64,8.13,C],[x*92.64,8.92,C],[x*95.31,8.13,C]),d(r,p,[x*92.64,8.92,C],[x*95.31,8.13,C],.116,4)}f(r,v,x*92.84,8.46,L,.52,.71,.73),d(r,g,[x*92.93,8.54,L-.56],[x*92.93,8.54,L+.56],.154,7)}}f(n,S,w,5.52,0,7.95,3.72,1.18)}for(let x of[n,i,r,a]){let w=new Ye;w.setAttribute("position",new ze(x.p,3)),w.setAttribute("color",new ze(x.colors,3)),x.uv.length&&w.setAttribute("uv",new ze(x.uv,2)),w.setIndex(x.idx),w.computeVertexNormals(),w.computeBoundingSphere();let y=new $e(w,x.m);if(y.castShadow=x!==a,y.receiveShadow=x!==a,y.name="Brooklyn / "+x.m.name,s.add(y),x===n){let _=w.getAttribute("position");s.userData.breeze=M=>{_.clearUpdateRanges();for(let{first:L,end:P,X:C}of o){for(let U=L;U<P;U+=3){let I=(x.p[U]-C-.08)/4.5,V=I*7.75-M*2.94-.56*Math.sin(M*.51+C*.011)+C*.03+x.p[U+1]*.47;_.array[U+1]=x.p[U+1]+I*.074*Math.sin(V),_.array[U+2]=x.p[U+2]+I*((.195+.078*Math.sin(M*.49+C*.011))*Math.sin(V)+.09*Math.sin(M*1.12+C))}_.addUpdateRange(L,P-L)}_.needsUpdate=!0}}}return s}function Tp(){let s=new yt;s.name="Central Park";let e=17032;function t(){return e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296}let n=J=>J[Math.floor(t()*J.length)],i=(J,ie,Q)=>new ae(J,ie,Q);function r(J,ie,Q=!0){let se=new $e(J,ie);return se.castShadow=Q,se.receiveShadow=!0,s.add(se),se}let o=(J,ie=!1)=>new Vi(J.map(([Q,se])=>i(Q,0,se)),ie).getPoints(J.length*7).map(Q=>[Q.x,Q.z]),a=o([[-16,4],[-14,.5],[-11,-1],[-10,-4],[-7,-5],[-3,-2],[1,-1],[4,-2],[7,-5.8],[13,-7.5],[17,-6.5],[16,-4],[18,-1],[16,2],[17,6],[14,10],[9,9],[6,6],[2,5],[-1,6],[-4,9],[-10,10],[-12,7]],!0);a.pop();let c=[[[0,-41.5],[0,-34],[-6,-31],[-13,-29],[-18,-23],[-17,-16],[-13,-10],[-16,-5],[-19,3],[-17,11],[-11,16],[-14,24],[-12,31],[-6,35],[0,36],[0,41.5]],[[0,-34],[8,-32],[14,-30],[17,-25],[16,-19],[13,-14],[16,-11],[21,-5],[20,4],[17,12],[11,15],[13,22],[14,27],[10,32],[0,36]],[[-26,-19],[-20,-19],[-17.5,-19],[-10,-14],[0,-12],[7,-13],[13,-14],[20,-19],[26,-19]],[[-26,22],[-18,22],[-14,24],[-7,28],[0,29],[7,28],[14,27],[21,22],[26,22]],[[0,-12],[3,-9],[1,-4],[1,2],[1,8],[0,13],[0,20],[0,29],[0,36]],[[-17,11],[-11,12],[-5,13],[0,13],[5,13],[11,15],[18,16],[26,15]],[[-26,-36],[-21,-33],[-13,-29]],[[26,37],[19,34],[14,27]],[[-26,3],[-19,3]],[[26,-3],[21,-5]]].map(J=>o(J)),l=document.createElement("canvas");l.width=1040,l.height=1660;let h=l.getContext("2d");h.scale(20,20),h.translate(26,41.5),h.fillStyle="#68774d",h.fillRect(-26,-41.5,52,83);function u(J,ie,Q,se){h.beginPath(),h.arc(J,ie,Q,0,Math.PI*2),h.fillStyle=se,h.fill()}for(let J=0;J<1800;J++)u(t()*52-26,t()*83-41.5,t()*2.9+.3,n(["#40533729","#a3a76223","#52653f32","#b39e621b"]));function f(J,ie,Q,se=!1){h.beginPath(),J.forEach(([pe,z],N)=>N?h.lineTo(pe,z):h.moveTo(pe,z)),se&&h.closePath(),h.lineCap="round",h.lineJoin="round",h.lineWidth=ie,h.strokeStyle=Q,h.stroke()}for(let J=0;J<c.length;J++)f(c[J],J===4?2.75:1.8,"#4d5537");for(let J=0;J<c.length;J++)f(c[J],J===4?2.42:1.52,"#c5b397");for(let J=0;J<c.length;J++)f(c[J],J===4?2.14:1.35,"#a79475");for(let J of[-34,13,29,36])u(0,J,2.1,"#b6a488");f(a,1.72,"#465838",!0),f(a,.8,"#777456",!0),h.strokeStyle="#b3a489",h.lineWidth=1.15,h.strokeRect(-25.35,-40.85,50.7,81.7);for(let J=0;J<38e3;J++)h.fillStyle=n(["#ded59144","#342f273a","#e7ecc92c","#74613629"]),h.fillRect(t()*52-26,t()*83-41.5,.04+t()*.1,.05+t()*.1);let d=new nn(l);d.colorSpace=lt,d.anisotropy=4;let m=r(new sn(52,83).rotateX(-Math.PI/2),new at({map:d,roughness:.98,envMapIntensity:.44}),!1);m.position.y=.105;let v=a.map(([J,ie])=>new Ce(J,ie)),g=new Ye;g.setAttribute("position",new ze(a.flatMap(([J,ie])=>[J,.135,ie]),3)),g.setAttribute("uv",new ze(a.flatMap(([J,ie])=>[(J+20)/40,(12-ie)/24]),2)),g.setIndex(Gn.triangulateShape(v,[]).flatMap(([J,ie,Q])=>[Q,ie,J])),g.computeVertexNormals();let p=document.createElement("canvas");p.width=640,p.height=384;let b=p.getContext("2d"),S=b.createLinearGradient(0,0,560,384);S.addColorStop(0,"#263d43"),S.addColorStop(.44,"#3b6c66"),S.addColorStop(1,"#233840"),b.fillStyle=S,b.fillRect(0,0,640,384);let T=e;for(let J=0;J<5e3;J++)b.fillStyle=n(["#d4efeb32","#ffffff28","#16353133"]),b.fillRect(t()*640,t()*384,t()*14+1,t()+.55);e=T;let D=new nn(p);D.colorSpace=lt,D.anisotropy=4,r(g,new at({map:D,bumpMap:D,bumpScale:.034,roughness:.26,metalness:.17,envMapIntensity:.66,side:pt}),!1);let k=[],F=[],O=[],A=new tn,R=new nr(1,0),B=new fn(.72,1,1,5),H=i(0,1,0),$=i(0,0,0),j=new Ve,q=new je,Z=new cn,E=new Ue;function x(J,ie,Q,se,pe=0,z=0){let N=typeof pe=="number"?Z.setFromAxisAngle(H,pe):pe;j.compose(ie,N,Q),q.getNormalMatrix(j),E.set(se);let te=J.attributes.position,re=J.attributes.normal,de=J.index?J.index.count:te.count,ue=1;for(let ve=0;ve<de;ve++){let _e=J.index?J.index.getX(ve):ve;$.fromBufferAttribute(te,_e),z&&($.multiplyScalar(1+z*Math.sin($.x*7.2+$.y*11.25+$.z*8.7+ie.x)),ve%3===0&&(ue=.89+t()*.19+.14*$.y)),$.applyMatrix4(j),k.push($.x,Math.max(0,$.y),$.z),$.fromBufferAttribute(re,_e).applyNormalMatrix(q),F.push($.x,$.y,$.z),O.push(E.r*ue,E.g*ue,E.b*ue)}}let w=(J,ie,Q,se,pe,z,N,te=0)=>x(A,i(J,ie,Q),i(se,pe,z),N,te);function y(J,ie,Q,se,pe=B,z=Q){let N=ie.clone().sub(J);x(pe,J.clone().lerp(ie,.5),i(Q,N.length(),z),se,Z.setFromUnitVectors(H,N.normalize()))}let _=12627859,M=3489843,L=7893605,P=[];for(let J of[-1,1]){for(let[ie,Q]of[[-41.3,-37.6],[-34.5,-20.7],[-17.3,1.7],[4.4,13.7],[16.2,20.5],[23.5,35.5],[38.4,41.3]])w(25.78*J,.31,(ie+Q)/2,.38,.49,Q-ie,L),w(25.78*J,.57,(ie+Q)/2,.43,.11,Q-ie,_);for(let ie of[-1,1])w(13.7*ie,.31,41.27*J,24.25,.48,.43,L),w(13.7*ie,.585,41.27*J,24.25,.1,.44,_)}let C=(J,ie,Q)=>i(1+J,.35+1.35*Math.sin(Math.PI*ie)+Q,-2.45+9.5*ie);for(let J=0;J<20;J++){let ie=J/20,Q=(J+1)/20;y(C(0,ie,0),C(0,Q,0),2.62,12888960,A,.29);for(let se of[-1,1]){y(C(se*1.24,ie,0),C(se*1.24,Q,0),.24,_,A,.48),y(C(se*1.24,ie,.86),C(se*1.24,Q,.86),.14,_,A,.13);let pe=J%5===0?.2:.087;y(C(se*1.24,ie,.15),C(se*1.24,ie,.85),pe,_,A,pe)}}for(let J of[-1,1])for(let ie of[-2.42,7.04])w(1+J*1.23,.73,ie,.38,1.2,.4,_),x(R,i(1+J*1.23,1.48,ie),i(.24,.24,.24),_);for(let J of[-1,1])for(let ie=0;ie<10;ie++){let Q=(ie+.5)/10,se=J*1.24;y(C(se,ie/10,.24),C(se,(ie+1)/10,.24),.075,_,A,.091);let pe=z=>C(se,Q+.026*Math.cos(z),.528+.247*Math.sin(z));for(let z=0;z<6;z++)y(pe(z*Math.PI/3),pe((z+1)*Math.PI/3),.064,_,A,.066)}let U=10.63,I=7.06;for(let J=0;J<14;J++)w(U,.326,I+J*.248,1.93,.129,.231,9008218);for(let J of[-1,1]){for(let z=0;z<3;z++){let N=i(U+J*.816,.04,I+z*1.51);y(N,N.clone().add(i(0,.61,0)),.133,6442038),y(N.clone().add(i(0,.55,0)),N.clone().add(i(0,.63,0)),.14,M)}let ie=U+1.89*J,Q=I-.81+(J<0?.03:.23),se=J<0?7751222:3758677,pe=[[-1.67,.052],[-1,.513],[.08,.629],[1,.463],[1.54,.18]];for(let z of[-1,1])for(let N=0;N<pe.length-1;N++){let[te,re]=pe[N],[de,ue]=pe[N+1],ve=i(ie+z*re,.29,Q+te),_e=i(ie+z*ue,.29,Q+de);y(ve,_e,.107,se,A,.332),y(ve.add(i(0,.163,0)),_e.add(i(0,.163,0)),.136,_,A,.067)}for(let[z,N]of[[-.96,.953],[0,1.211],[.87,.966]])w(ie,.319,Q+z,N,.086,.241,9530950);w(ie,.176,Q,.568,.073,2.45,4339500),w(ie,.285,Q+1.53,.38,.334,.109,se);for(let z of[-1,1])y(i(ie+z*.21,.401,Q+1.14),i(ie+z*.289,.415,Q-.93),.038,_),w(ie+z*.289,.411,Q-.96,.113,.059,.455,9200705);y(i(U+J*.816,.538,I),i(ie,.412,Q+1.53),.029,5918783)}for(let J=0;J<a.length;J++){let[ie,Q]=a[J];Math.abs(ie-1)<1.55||x(R,i(ie,.16,Q),i(.22+t()*.31,.12+t()*.24,.25+t()*.33),n([9012600,8746853,11117202,6648897]),t()*3,.13)}for(let J=0;J<34;J++){let ie=t()>.5?-1:1;w(ie*(6+t()*6),.15,t()*5,.25+t()*.6,.012,.045,7442570)}for(let J of[-1,1])for(let ie of[16,21,26,32]){let Q=1.7*J;for(let se of[-1,1])w(Q,.36,ie+se*.69,.48,.54,.13,M);w(Q,.59,ie,.58,.13,1.93,10773047),w(Q+.28*J,.86,ie,.11,.53,1.9,10773047),y(i(Q,.1,ie-1.35),i(Q,2.29,ie-1.35),.089,M),P.push([Q,2.43,ie-1.35])}let V=new fn(1,1,1,20);x(V,i(0,.24,13),i(1.56,.3,1.56),_),x(V,i(0,.4,13),i(1.37,.08,1.37),4490628),x(V,i(0,.91,13),i(.23,1.12,.23),L),x(V,i(0,1.32,13),i(.83,.17,.83),_),x(R,i(0,1.64,13),i(.22,.31,.22),M);function X(J,ie){let Q=!1;for(let se=0,pe=a.length-1;se<a.length;pe=se++){let[z,N]=a[se],[te,re]=a[pe];N>ie!=re>ie&&J<(te-z)*(ie-N)/(re-N)+z&&(Q=!Q)}return Q}function G(J,ie,Q,se){return(Q[0]-J)**2+(Q[1]-ie)**2<se*se}function Y(J,ie,Q,se,pe=1){h.save(),h.translate(J,ie),h.scale(Q,se);let z=h.createRadialGradient(0,0,0,0,0,1);for(let[N,te]of[[0,.91],[.12,.71],[.29,.48],[.6,.23],[1,0]])z.addColorStop(N,"rgba(28,28,18,"+te*pe+")");h.fillStyle=z,h.fillRect(-1,-1,2,2),h.restore()}Y(0,13,2.42,2.42);for(let J of[-1,1])for(let ie of[16,21,26,32])Y(J*1.7,ie,.98,1.53,.95);for(let[J,ie]of a)Y(J,ie,.72,.68,.56);for(let J of[-2.45,7.05])Y(1,J,2.2,1.3,.84);let ne=[];function W(J,ie,Q){ne.push([J,ie,Q]),Y(J,ie,Q*1.35,Q*1.29),Y(J+Q*.26,ie-Q*.17,Q*1.28,Q*1.12,.48)}for(let J of[-3.88,3.88])for(let ie=16;ie<=36;ie+=4)W(J,ie,1.84);for(let J=0;J<5200&&ne.length<216;J++){let ie=t()*46.6-23.3,Q=t()*76.8-38.4;if(X(ie,Q)||a.some(pe=>G(ie,Q,pe,.98))||(ie/10.45)**2+((Q+22.5)/6.65)**2<1||Math.abs(ie)<5.6&&Q>11||Math.abs(ie-8)<3.6&&Math.abs(Q-20)<4.5||c.some(pe=>pe.some(z=>G(ie,Q,z,1.65))))continue;let se=Math.min(1.5+t()*1.02,(25.98-Math.abs(ie))/1.75,(41.48-Math.abs(Q))/1.75);ne.some(pe=>G(ie,Q,pe,(pe[2]+se)*.735))||W(ie,Q,se)}let K=[];for(let J=0;J<360;J++){let[ie,Q]=n(ne),se=t()*Math.PI*2,pe=ie+Math.cos(se)*1.57,z=Q+Math.sin(se)*1.57;if(X(pe,z)||c.some(te=>te.some(re=>G(pe,z,re,1.2))))continue;let N=.45+t()*.48;Y(pe,z,N*1.38,N*1.09,.88),K.push([pe,.105,z,N])}Mr(s,ne.map(([J,ie,Q])=>[J,.105,ie,Q]),{contacts:!1,shrubs:K});for(let J=0;J<2;J++){let ie=c[J];for(let Q=8;Q<ie.length-4;Q+=8){let[se,pe]=ie[Q],[z,N]=ie[Q-1],te=Math.atan2(pe-N,se-z),re=se-Math.sin(te)*1.08,de=pe+Math.cos(te)*1.08;ne.some(ue=>G(re,de,ue,1))||(y(i(re,.1,de),i(re,2.22,de),.085,M),P.push([re,2.36,de]))}}for(let[J,,ie]of P)Y(J,ie,.44,.44,.9);let oe=new at({color:16773058,emissive:16760945,emissiveIntensity:.12});oe.userData.lit=1.6;let le=new kt(new nr(.245,1),oe,P.length);P.forEach(([J,ie,Q],se)=>le.setMatrixAt(se,new Ve().makeTranslation(J,ie,Q))),s.add(le);let fe=new Ye;for(let[J,ie]of[["position",k],["normal",F],["color",O]])fe.setAttribute(J,new ze(ie,3));r(fe,new at({vertexColors:!0,roughness:.88}));for(let J of[A,R,B,V])J.dispose();return s}function wp(s){let e=Zn(s),t=Zn(e),n=Yn(1024,96,(b,S,T)=>{b.fillStyle="#888",b.fillRect(0,0,S,T);for(let D=0;D<8e4;D++)b.fillStyle=Tt()<.5?"#a7a49f80":"#18171650",b.fillRect(Tt()*S,Tt()*T,.6+Tt()*1.4,.95)});n.repeat.set(8,1);let i=Qe(12171706,.39,.56,{map:n,bumpMap:n,bumpScale:.21}),r=Qe(7367267,.52,.6),o=Qe(1644829,.19,.77);In(t,159,2.7,-14.68,o),In(t,165.6,.89,-13.35,r),In(t,166,12.3,-6.93,i),In(t,166.04,.38,-.66,r),In(t,165.74,.46,-.355,o),In(t,165.9,.13,-.27,r),In(t,161,.16,-.58,r);let a=Yn(512,512,(b,S,T)=>{let D=b.createImageData(S,T),k=new Float32Array(S*T);for(let F=0;F<54;F++){let O=Math.round(Tt()*28-14),A=Math.round(Tt()*86-43),R=Tt()*6;for(let B=0;B<T;B++)for(let H=0;H<S;H++)k[B*S+H]+=Math.sin((H*O+B*A)*Kt/256+R)}for(let F=0;F<T;F++)for(let O=0;O<S;O++){let A=F*S+O;D.data.set([128+10*(k[A]-k[F*S+(O+1)%S]),128+9*(k[A]-k[(F+1)%T*S+O]),249,255],4*A)}b.putImageData(D,0,0)});a.colorSpace=An,a.repeat.set(6,6);let c=768,l=332/c,h=new Uint8Array(c*c).fill(255),u=new Yt(h,c,c,Wi);u.minFilter=u.magFilter=ht;function f(b,S){let T=S.map(([k,F])=>b.localToWorld(new ae(k,0,F))),D=k=>Math.max(0,Math.min(c-1,Math.floor((k+166)/l)));T.forEach((k,F)=>{let O=T[(F+1)%T.length],A=O.x-k.x,R=O.z-k.z,B=A*A+R*R||1,H=D(Math.max(k.x,O.x)+8),$=D(Math.max(k.z,O.z)+8);for(let j=D(Math.min(k.z,O.z)-8);j<=$;j++)for(let q=D(Math.min(k.x,O.x)-8);q<=H;q++){let Z=(q+.5)*l-166-k.x,E=(j+.5)*l-166-k.z,x=Math.max(0,Math.min(1,(Z*A+E*R)/B)),w=Z-x*A,y=E-x*R,_=j*c+q;h[_]=Math.min(h[_],Math.round(Math.sqrt(w*w+y*y)*255/8))}}),u.needsUpdate=!0}f(s,Array.from({length:92},(b,S)=>[-104+30.7*Math.cos(S*Kt/46),65+30.7*Math.sin(S*Kt/46)]));let d=new Float32Array(3),m=Array.from({length:9},()=>new tt),v=Array.from({length:12},()=>new tt),g=new hs(.01,160.35,240,103),p=Ri(e,g,new xt({uniforms:{thrust:{value:d},track:{value:v},sunDepth:{value:null},lightSpace:{value:new Ve},shore:{value:u},ships:{value:m},solar:{value:new ae},golden:{value:0},waves:{value:a},proj:{value:null},mirror:{value:null},phase:{value:.5},time:{value:0}},vertexShader:`
 varying vec3 pos;
 uniform float time;
 void main(){
   pos=(modelMatrix*vec4(position,1.)).xyz;
   vec2 p=pos.xz;
   float crossSea=sin(dot(p,vec2(.83,-.21))-time*1.71);
   float heave=sin(dot(p,vec2(.32,.61))+.38*crossSea-1.34*time);
   pos.y+=(.036*heave+.017*crossSea)*(1.-smoothstep(156.,160.,length(p)));
   gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
 }
 `,fragmentShader:`
 varying vec3 pos;uniform mat4 proj;uniform sampler2D mirror,waves;uniform float time,phase,golden;
 uniform vec3 solar;
 uniform sampler2D shore;
 uniform float thrust[3];
 uniform vec4 ships[9],track[12];
 #include <packing>
 uniform mat4 lightSpace;
 uniform sampler2D sunDepth;
 float maskSun(vec2 p){
   vec3 sc=(lightSpace*vec4(p.x,0.,p.y,1.)).xyz;
   if(any(greaterThan(abs(sc.xy-.5),vec2(.5))))return 1.;
   vec2 pitch=1./vec2(textureSize(sunDepth,0));
   float total=0.;
   for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
     vec2 off=vec2(float(i),float(j));
     float depth=unpackRGBAToDepth(texture2D(sunDepth,sc.xy+off*pitch));
     total+=smoothstep(-.001,.0003,depth-sc.z+.00008);
   }
   return total/9.;
 }
 // Suppress unresolved wavelengths at grazing angles without switching LOD.
 float wave(float a,float w){return sin(a)*inversesqrt(1.+.31*w*w);}
 vec3 wash(vec2 p,vec4 src,float px){
   vec2 a=p-src.xy;
   float l=sqrt(dot(a,a)+.015),r=l-src.z;
   float k=src.w*exp(-.23*r*r);
   float ripple=wave(4.1*r,4.1*px)*k;
   return vec3(.056*a/l*ripple, .065*k*max(0.,ripple));
 }
 // Interpolate the vessel's recent course. The two asymmetric arms bend
 // through turns and spread out with distance behind the bow.
 vec3 stern(vec2 p,int index,float px){
  vec2 dir=vec2(0.),delta;float square=1e5,along=0.,size=track[index].w;
  for(int k=0;k<3;k++){
   vec4 a=track[index+k],b=track[index+k+1];
   vec2 d=b.xy-a.xy;
   float t=clamp(dot(p-a.xy,d)/max(.01,dot(d,d)),0.,1.);
   vec2 r=p-mix(a.xy,b.xy,t);
   if(dot(r,r)<square){
     dir=d*inversesqrt(max(.01,dot(d,d)));delta=r;
     square=dot(r,r);along=mix(a.z,b.z,t);
   }
  }
  vec2 axis=vec2(-dir.y,dir.x);
  float side=dot(delta,axis),width=abs(side),d=along/size;
  float u=width/size-.285*d-.27+.19*sin(.64*d+.55*time)+.09*cos(dot(p,vec2(.49,.37)));
  float envelope=smoothstep(1.,6.,d)*(1.-smoothstep(15.,39.,d));
  float wavefront=wave(3.48*u+.085*d+.24*sin(d),px*3.48/size);
  float outer=exp(-abs(u)*.64);
  float inner=exp(-width/(1.7*size+.06*along));
  float rip=wave(2.47*d+.16*width*width-time*1.43,px*2.47/size);
  vec2 slope=.087*axis*sign(side)*wavefront*outer+.051*dir*inner*rip;
  return vec3(slope,.109*outer*max(0.,wavefront)+.035*inner)*envelope;
 }
 void main(){
 vec2 uv=pos.xz/48.;
 vec2 slope=(texture2D(waves,uv+time*vec2(.003,.008)).rg-.5)*.65+
 (texture2D(waves,uv.yx*1.6-time*.01).gr-.5)*.26+
 (texture2D(waves,uv*.45-time*.004).rg-.5)*.49;
 vec2 p=pos.xz;
 float px=max(length(dFdx(p)),length(dFdy(p)));
 float tide=dot(p,vec2(.44,.92));
 float crossPhase=dot(p,vec2(.83,-.21))-time*1.71;
 float heavePhase=dot(p,vec2(.32,.61))+.38*sin(crossPhase)-1.34*time;
 // Surface derivatives match the geometry, then add short gravity and capillary waves.
 slope*=.56/(1.+.39*px);
 slope-=.036*cos(heavePhase)*(vec2(.32,.61)+.38*cos(crossPhase)*vec2(.83,-.21));
 slope-=.017*cos(crossPhase)*vec2(.83,-.21);
 slope+=vec2(-.009,.014)*wave(dot(p,vec2(-1.29,2.11))+.63*sin(.56*tide)-2.35*time,2.49*px);
 slope+=vec2(.003,.011)*wave(5.4*tide+1.4*sin(p.x*.61+time*.38)-3.25*time,5.45*px);
 slope+=vec2(.006,-.005)*wave(dot(p,vec2(7.3,-8.7))+1.9*sin(tide)-4.6*time,px*11.4);
 vec2 wuv=p/332.+.5,dd=vec2(1./768.,0.);
 float coast=texture2D(shore,wuv).r*8.;
 vec2 grad=vec2(texture2D(shore,wuv+dd).r-texture2D(shore,wuv-dd).r,texture2D(shore,wuv+dd.yx).r-texture2D(shore,wuv-dd.yx).r);
 float lineIn=wave(3.35*coast+2.18*time+.78*sin(tide),3.35*px);
 lineIn+=.34*wave(4.25*coast-2.54*time+.68*cos(.6*tide),4.25*px);
 float shoal=1.-smoothstep(.3,5.,coast);
 slope+=.047*grad*inversesqrt(.002+dot(grad,grad))*lineIn*shoal;
 float foam=shoal*max(.0,.46+lineIn)*(.26+.16*sin(.88*tide+time))*.16;
 for(int j=0;j<9;j++){
   vec3 ring=wash(p,ships[j],px);
   slope+=ring.xy;foam+=ring.z;
 }
 for(int i=0;i<3;i++){
   vec3 ch=stern(p,4*i,px)*thrust[i];
   slope+=ch.xy;foam+=ch.z;
 }
 vec3 n=normalize(vec3(slope.x,1.,slope.y));
 vec3 eye=normalize(cameraPosition-pos);
 vec4 q=proj*vec4(pos,1.);
 // Project world normals on the real camera axes, including reverse views.
 vec3 camSlope=mat3(viewMatrix)*vec3(slope.x,0.,slope.y);
 vec2 bend=vec2(-camSlope.x,camSlope.z)*vec2(.060,.149);
 // Pixel footprint of the reflected ray, not a per-frame noise sample.
 vec2 baseUV=.5+.5*q.xy/q.w;
 vec2 pixel=1./vec2(textureSize(mirror,0));
 vec2 at=clamp(baseUV+bend,.001,.999);
 vec2 radius=clamp(.21*fwidth(bend),vec2(0.),pixel*vec2(.9,1.59))+.367*pixel;
 vec3 sum=vec3(0.);
 float weight=0.;
 for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++){
   vec2 off=vec2(float(k),float(j));
   float w=(k==0?2.:1.)*(j==0?2.:1.);
   vec3 r=texture2D(mirror,at+off*radius).rgb;
   sum+=w*r/(1.+r*.115);
   weight+=w;
 }
 vec3 image=sum/weight;
 float f=pow(1.-clamp(dot(n,eye),0.,1.),4.);
 float day=max(0.,1.-phase*2.),night=max(0.,2.*phase-1.);
 float sunlit=maskSun(p);
 float shine=clamp(dot(reflect(-eye,n),solar),0.,1.);
 float width=1.+min(1.6,px*1.12);
 vec3 spec=vec3(1.,.54,.22)*(pow(shine,232./width)*1.72/width+pow(shine,54.)*.31)*(1.-night)*(1.+golden*.67)*sunlit;
 vec3 col=vec3(.018,.039,.051)*(1.+2.*day-.61*night)*(.92+slope.y*2.65);
  col*=.7+.3*sunlit;
 col+=(image*(.78+.46*f)+spec)*(1.-.25*shoal)+vec3(.66,.82,.9)*foam*(.64-.49*night)*(.58+.42*sunlit);
 col+=vec3(.014,.046,.042)*shoal*(.5+.5*lineIn)*(1.-night);
 // Project the finite row of sodium lamps onto short broken wavelets.
 vec3 reflectDir=reflect(-eye,n);
 float ribbons=0.;
 for(int i=0;i<20;i++){
   float fi=float(i);
   vec3 lamp=i<12?vec3(46.8+(fi-5.5)*14.33,12.-.22*(fi-5.5)*(fi-5.5),79.7-(fi-5.5)*7.103+5.):
      vec3(-60.+(fi-12.)*22.,7.7,66.-(fi-12.)*5.5);
   vec3 ray=lamp-pos;
   float reach=1./(1.+dot(ray,ray)*.0012);
   vec3 dir=normalize(ray);
   float line=dot(dir,reflectDir);
   float spread=1.-abs(dir.x*reflectDir.z-dir.z*reflectDir.x);
   ribbons+=pow(max(0.,line),38.)*pow(max(0.,spread),25.)*reach;
 }
 col+=vec3(1.07,.51,.194)*ribbons*(1.-day)*(.62+.38*night);
 
 gl_FragColor=vec4(col*(1.-.62*smoothstep(157.,160.,length(pos.xz))),1.);
 }
 `}));return p.rotation.x=-Kt/2,p.userData.studio=!0,{sea:p,plinth:t,addShore:f,ships:m,track:v,thrust:d}}var ou=Qe(7561552),au=Qe(10853007),Ep=Qe(4674612),Ap=Qe(8486265,.27,.37),zM=Qe(5263957);async function Rp(s){let e=Zn(s),t=wp(e),n={};Qd();function i(_,M){return M.userData.id=_,n[_]=M,M}let r=Zn(e,0,0,0,.23),o=[[-131,-27],[-108,-82],[-65,-112],[-38,-124],[39,-123],[94,-96],[113,-66],[118,-33],[118,34],[99,45],[38,50],[-18,58],[-34,65],[-60,55],[-79,34],[-117,22]];function a(_,M){t.addShore(_,M),Ss(_,M,3.4,-1.4,ou,.54),Ss(_,M,1.11,2.21,au,.19),Ss(_,M.map(([L,P])=>[L*.988,P*.988]),.5,3.35,_===r?Ap:Qe(7630181,.12,.74),.12)}a(r,o),i("park",Zn(r,86,4.04,-3)).add(Tp());let l=zc(r,.51),h=(_,M,L,P,C,U,I=4,V=0)=>l.box(_,M,I,L,P,C,V,U);h.faces=l.faces;let u=[],f=[];function d(_,M,L=1.9+Tt()*1.15){u.push([_,M,L])}function m(_,M,L,P=0,C=5.6){let U=Math.cos(P),I=Math.sin(P);function V(X,G,Y,ne,W,K){h(_+U*X+I*G,M-I*X+U*G,Y,ne,.012,W,K,P)}V(0,0,C,L,40,3.998);for(let X=-L/2+1;X<L/2;X+=3.4)V(0,X,.157,1.65,5,4.012);for(let X of[-1,1]){V(C*.47*X,0,.125,L,5,4.012);for(let G=-L/2+2;G<L/2-1;G+=2.6){let Y=X*(C*.5+.28),ne=_+U*Y+I*G,W=M-I*Y+U*G;[-44,22,56,-98].some(K=>Math.abs(ne-K)<3.5)&&[-50,18,-84].some(K=>Math.abs(W-K)<3.5)||h(ne,W,.35,2.55,.18,5,4.02,P)}}}m(-44,-24,153),m(22,-31,155),m(56,-29,147,0,4.6),m(-1,-50,223,Kt/2),m(-16,18,146,Kt/2),m(0,-84,184,Kt/2,4.35),m(-98,-22,104,0,4);for(let _ of[-44,22,56])for(let M of[-50,18,-84])for(let L=-2;L<=2;L++)for(let P of[-1,1])h(_+L,M+P*4,.565,1.49,.012,5,4.014);for(let _ of[-48,-40,26,52,60,113])for(let M=-72;M<(_<0?45:39);M+=5.3)Math.abs(M+50)<4||Math.abs(M-18)<4||_>110&&(M<-50||M>30)||(d(_,M,1.75+Tt()*.86),Tt()>.48&&(h(_,M,.27,.27,4,6),h(_,M,.76,.76,.69,8,7.94),h(_,M,.94,.94,.12,6,8.63),f.push([_,8.27,M])));for(let _=-94;_<98;_+=5.1)[-44,22,56].some(M=>Math.abs(M-_)<3.55)||(d(_,-54,2.21),_<54&&d(_,22,1.64));for(let _=-30;_<108;_+=4.5)Math.abs(_-22)>3&&Math.abs(_-56)>3&&d(_,45.6-Math.max(0,_)*.061);for(let _=-119;_<=-63;_+=6)d(_,18+(_+115)*.28);for(let _=0;_<o.length;_++){let[M,L]=o[_],[P,C]=o[(_+1)%o.length],U=Math.ceil(Math.hypot(P-M,C-L)/2.25),I=Math.atan2(L-C,P-M);for(let V=0;V<U;V++){let X=M+(P-M)*V/U,G=L+(C-L)*V/U;h(X*1.008,G*1.008,.46,.52,3.6,6,.04,I),h(X*.998,G*.998,.21,.21,1.32,6,3.71),h(X*.998,G*.998,2.42,.155,.135,7,4.94,I),V%5===0&&(h(X*.98,G*.98,.124,.124,3.47,6,3.83),h(X*.98,G*.98,.35,.35,.34,6,3.97),h(X*.98,G*.98,.24,.24,.58,6,4.27),h(X*.98,G*.98,.44,.44,.088,6,7.18),h(X*.98,G*.98,.39,.39,.59,8,7.23),h(X*.98,G*.98,.53,.53,.12,6,7.82),f.push([X*.98,7.55,G*.98]))}}let v=Qe(7688250,.14,.71),g=Qe(4208694,.69,.35);function p(_,M,L,P,C,U=Bc([0,1,11,11,4,12,13,2,3])){let I=Bc([14,16,7,15]);h(_,M,L+.12,P+.08,1.2,14,3.96),h(_,M,L+.39,P+.37,.147,6,3.96),h(_,M,L,P,C,U,5),h(_,M,L+.43,P+.43,.24,I,6.094),h(_,M,L+.32,P+.32,.63,I,C+5);let V=C+5.63;h(_,M,L-.32,P-.32,.09,6,V);for(let G of[-1,1])h(_+G*.49*L,M,.23,P,.47,I,V),h(_,M+G*.49*P,L,.23,.47,I,V),h(_+.39*L*G,M-.36*P,.68,.77,1.7,15,V),h(_+.39*L*G,M-.36*P,.84,.91,.21,6,V+1.7);let X=Math.sin(_*35+M*3)<-.59&&C>13;if(X){let G=_+L*.12,Y=M+P*.062,ne=V+4.3;for(let W of[-1,1]){h(G+W*1.02,Y,.24,2.69,.24,6,ne-.24);for(let K of[-1,1]){h(G+W*1.02,Y+K*1.02,.18,.18,4.3,6,V),h(G+W*1.02,Y+K*1.02,.36,.36,.24,14,V);let oe=(le,fe)=>[G+le*1.02,V+fe,Y+K*1.02];h.faces([oe(W,.28),oe(W,.53),oe(-W,4.01),oe(-W,3.76)],33)}}Ri(r,new fn(1.65,1.65,3.4,16),v,G,ne+1.7,Y),Ri(r,new Jr(1.89,1.03,16),g,G,ne+3.88,Y);for(let W=0;W<4;W++)In(r,1.69,.105,ne+.27+W*.94,g,G,Y,16)}pp(h,_,M,L,P,C,U,X,Tt()>.21),gp(h,_,M,L,P,C,U)}let b={empire:[-9,-14,.409,.414,.035],wtc:[-73,-25,.394,.307,-.49],chrysler:[36.8,-11,.47,.477,-.05]},S={};for(let[_,[M,L,P,C,U]]of Object.entries(b)){let I=i(_,Zn(r,M,4.15,L,U));I.scale.set(P,C,P),S[_]=zc(I)}yp({geo:()=>[0,0],box:(..._)=>S[_[8]].box(..._),faces:(_,M,L)=>S[L].faces(_,M)});for(let _ of Object.values(S))_.finish();await $d(n),tp(h),ep(r),Id(h,u),Cd(Ap,u,f);for(let _ of[[-20,7,14,13,19,12],[12,7,10,14,18,11],[35,9,11,8,16,13],[-67,28,13,10,14,4],[-55,33,10,16,27,0],[47,31,9,13,13,11],[-55,-42,8,7,21,12],[-88,-42,8,6,24,13]])p(..._);l.finish();for(let _=0;_<u.length*13;_++)Tt();Mr(r,u.map(([_,M,L])=>[_,4,M,L]));let T=Zn(e,-104,0,65,.23),D=(_,M,L=11)=>Array.from({length:L*2},(P,C)=>[Math.sin(C*Kt/L)*(C%2?_:M),Math.cos(C*Kt/L)*(C%2?_:M)]);In(T,30.7,2.95,.21,ou),In(T,30.2,.6,1.95,au),In(T,29.3,.6,2.35,Ep),Ss(T,D(18.7,26.8),3.9,2.5,ou,.5),Ss(T,D(18.9,27.1),.52,6.5,au,.23),Ss(T,D(17.5,24),.33,7.2,Ep,.12);let k=[];for(let _=0;_<14;_++){let M=(_+.21)*2*Kt/14;k.push([26.5*Math.sin(M),2.53,26.5*Math.cos(M),1.82])}Mr(T,k);let F=i("liberty",Zn(T,0,7.6,0,-.165));F.add(await bp()),F.scale.setScalar(.891);let O=i("bridge",Zn(e,46.8,0,79.7,.46));O.scale.setScalar(.967),O.add(Sp()),a(e,[[-75,98],[-60,94],[-32,101],[-17,115],[-5,135],[-12,148],[-48,144],[-68,129]]),a(e,[[112,17],[136,-8],[150,2],[147,43],[131,75],[120,68],[114,49]]);let A=[],R=zc(e,.5);for(let[_,M]of[[-64,107],[-53,105],[-41,108],[-45,136],[-33,138],[-21,137],[126,16],[138,12],[129,52],[127.5,62.45]]){let L=6+Tt()*7,P=8+Tt()*1.4,C=.4;A.push({x:_,z:M,w:P,a:C}),mp(R,_,M,P,L,C,Bc([4,4,0,11,12,13]),A.length-1)}for(let[_,M,L,P]of[[-49,127,.46,21],[138.7,33.8,.46,14]]){R.box(_,M,4,P,10,.28,L,16);for(let C of[-1,1])R.box(_+C*2.37,M+C*4.7,4.3,P,.5,.62,L,5)}let B=[];for(let _=0;_<=18;_++){let M=-46+1.85*_,L=144.1+(M+48)/9-.43;if(R.box(M,L,3.65,.111,.111,1.19,0,6),_<18)for(let P of[4.22,4.82])R.box(M+.925,L+.103,P,1.89,.07,.071,-.1107,6);if(_%5===0){R.box(M,L-.25,3.94,.117,.117,2.94,0,6),R.box(M,L-.25,3.94,.31,.31,.49,0,6),R.box(M,L-.25,6.85,.31,.31,.45,0,8);for(let P of[6.78,7.3])R.box(M,L-.25,P,.43,.43,.091,0,6);B.push([M,7.06,L-.25])}}for(let[_,M,L,P,C]of[[147.72,3,146.2,23,10],[144.04,44,137.89,56.26,7],[129.17,72.45,120.07,66.65,5],[-72.64,99.74,-58.87,96.23,7],[-58.87,96.23,-33.1,102.2,13]]){let U=(L-_)/C,I=(P-M)/C,V=Math.hypot(U,I),X=Math.atan2(-I,U);for(let G=0;G<C;G++){let Y=_+U*G,ne=M+I*G;R.box(Y+U/2,ne+I/2,3.474,V-.04,.51,.64,X,14);for(let W of[4.53,5])R.box(Y+U/2,ne+I/2,W,V,.077,.075,X,33);if(R.box(Y,ne,3.967,.121,.121,1.166,X,33),G%5===1){R.box(Y,ne,4.096,.36,.36,.39,X,6),R.box(Y,ne,4.445,.131,.131,2.227,X,33),R.box(Y,ne,6.643,.323,.323,.409,X,8);for(let W of[6.56,7.05])R.box(Y,ne,W,.414,.414,.098,X,6)}}R.box(L,P,3.971,.157,.157,1.219,X,6)}R.finish(),await Kd(e,A);let H=[];for(let _=0;_<23;_++){let M=-65+Tt()*44,L=100+Tt()*38;L>105&&Math.abs((M+40)*.49+L-123)>8&&H.push([M,4,L,1.96])}Mr(e,H);for(let _ of[r,...e.children[0].children.slice(2)]){let M=new Map;for(let L of _.children)!L.isMesh||L.material.transparent||!L.geometry.index||L.isInstancedMesh||(M.has(L.material)||M.set(L.material,[]),M.get(L.material).push(L));for(let[L,P]of M)if(P.length>1){let C=P.map(I=>(I.updateMatrix(),I.geometry.clone().applyMatrix4(I.matrix))),U=pr(C);U&&(_.remove(...P),Ri(_,U,L))}}let $=ap(r,O),j=up(e,t.ships,t),q=Sd(r,O,e);t.crowds=q.crowds,t.cars=$.sources,t.tick=(_,M)=>{$(_,M),j(_,M),q(_,M)},e.traverse(_=>{_.isMesh&&!_.userData.studio&&(_.castShadow=!_.userData.moving&&!_.material.transparent,_.receiveShadow=!0)});let Z=Yn(64,64,_=>{let M=_.createRadialGradient(32,32,0,32,32,32);for(let[L,P]of[[0,1],[.1,.78],[.25,.31],[.59,.086],[1,0]])M.addColorStop(L,"rgba(255,204,93,"+P+")");_.fillStyle=M,_.fillRect(0,0,64,64)});e.updateMatrixWorld(!0);let E=[],x=[];function w(_,M,L,P,C,U){let I=new ae(M,L,P).applyMatrix4(_.matrixWorld);E.push(...I.toArray()),x.push(C*_.getWorldScale(new ae).x,U)}for(let _ of B)w(e,..._,3.6,.69);for(let[_,M,L]of f)w(r,_,M,L,5.8,.86);for(let _=-92;_<=92;_+=8)for(let M of[-1,1])w(O,_,12.6-5.7*(_/100)**2,M*5.24,4.4,.66);w(F,-7.435,97.23,3.017,11,1),w(n.empire,0,378,0,28,.53),w(n.wtc,0,540,0,19,1);let y=new Ye;return y.setAttribute("position",new ze(E,3)),y.setAttribute("factors",new ze(x,2)),t.halos=new as(y,new xt({transparent:!0,depthWrite:!1,blending:_o,uniforms:{time:{value:0},power:{value:0},halo:{value:Z},height:{value:850}},vertexShader:`uniform float time;attribute vec2 factors;uniform float height;varying float bright;
  void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=height*factors.x*1.09*projectionMatrix[1][1]*.5/gl_Position.w;bright=factors.y*(.984+.016*sin(time*.39+position.x*.38+position.z));}`,fragmentShader:`uniform float power;uniform sampler2D halo;varying float bright;
  void main(){gl_FragColor=texture2D(halo,gl_PointCoord);gl_FragColor.a*=power*bright;}`})),t.halos.onBeforeRender=_=>{t.halos.material.uniforms.height.value=_.getRenderTarget()?.height||_.domElement.height},e.add(t.halos),{world:e,base:t,poi:n}}var Ke=s=>document.getElementById(s),Bv={pan:'<path d="M3 12h18M12 3v18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3m12-6 3 3-3 3"/>',fold:'<path d="m6 9 6 6 6-6"/>',quiet:'<path d="M3 9h4l5-4v14l-5-4H3zM16 10l5 5m0-5-5 5"/>',loud:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9a4.8 4.8 0 0 1 0 6m2.9-9a8.4 8.4 0 0 1 0 12"/>',gold:'<circle cx="12" cy="12" r="4"/><path d="M5 5l2 2m10 10 2 2M12 1v3m0 16v3M1 12h3m16 0h3M5 19l2-2M17 7l2-2"/>',dusk:'<path d="M2 17h20M5 21h14M7 14a5 5 0 0 1 10 0M12 3v3M2 14h2m16 0h2M4 6l2 2m14-2-2 2"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2 2m11.6 11.6 2 2m-15.6 0 2-2M17.8 6.2l2-2"/>',moon:'<path d="M20.8 14a9 9 0 1 1-11-11A8.5 8.5 0 0 0 21 14Z"/>',full:'<path d="M8 4H4v4m12-4h4v4M4 16v4h4m8 0h4v-4"/>',restore:'<path d="M8 4v4H4m16 0h-4V4M4 16h4v4m8 0v-4h4"/>',plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.2"/>',reset:'<path d="M3 4v6h6M3.5 9a9 9 0 1 1 .65 8"/>',play:'<path d="M7 4q0-1 1.5-.25L20 11q1.5 1 0 2L8.5 20.25Q7 21 7 20Z" fill="currentColor" stroke-width="1"/>',pause:'<path d="M6 4h4v16H6zm8 0h4v16h-4z" fill="currentColor" stroke="none"/>',city:'<path d="M2 21h20M4 20V9h5v12m0-12V5h6v16m0-10h5v10M12 2v3m0 3v.1m0 3v.1m0 3v.1m0 3v.1"/>',mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',up:'<path d="m6 15 6-6 6 6"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',prev:'<path d="m14 5-7 7 7 7"/>',next:'<path d="m10 5 7 7-7 7"/>'},br=s=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+Bv[s]+"</svg>";document.querySelectorAll("[data-symbol]").forEach(s=>s.insertAdjacentHTML("afterbegin",br(s.dataset.symbol)));var Do=[["liberty","\u81EA\u7531\u5973\u795E\u50CF","Statue of Liberty","\u4E00\u624B\u9AD8\u4E3E\u706B\u70AC\uFF0C\u4E00\u624B\u62B1\u7740\u94ED\u677F\u3002\u94DC\u7EFF\u957F\u888D\u4E0B\u65B9\uFF0C\u661F\u5F62\u5821\u5792\u6CBF\u7740\u5C0F\u5C9B\u7684\u8FB9\u7F18\u5C55\u5F00\u3002",.268,.163,119],["empire","\u5E1D\u56FD\u5927\u53A6","Empire State Building","\u89C6\u7EBF\u987A\u7740\u77F3\u7070\u5CA9\u7ACB\u9762\u7684\u7AD6\u5411\u7EBF\u6761\u5411\u4E0A\uFF0C\u5854\u8EAB\u4E00\u5C42\u5C42\u9000\u53F0\uFF0C\u6700\u540E\u6536\u6210\u4E00\u6839\u7EC6\u957F\u7684\u5929\u7EBF\u3002",.22,.31,243],["chrysler","\u514B\u83B1\u65AF\u52D2\u5927\u53A6","Chrysler Building","\u94F6\u8272\u5854\u51A0\u7531\u5C42\u5C42\u53E0\u8D77\u7684\u62F1\u5F62\u6784\u6210\uFF0C\u6BCF\u4E00\u5708\u90FD\u5D4C\u7740\u653E\u5C04\u72B6\u4E09\u89D2\u7A97\u3002\u8F6C\u52A8\u6A21\u578B\uFF0C\u89C2\u5BDF\u91D1\u5C5E\u8868\u9762\u968F\u5149\u7EBF\u53D8\u5316\u7684\u660E\u6697\u3002",.52,.23,211],["wtc","\u4E16\u8D38\u4E2D\u5FC3\u4E00\u53F7\u697C","One World Trade Center","\u516B\u5757\u4E09\u89D2\u5F62\u73BB\u7483\u7ACB\u9762\u4ECE\u65B9\u5F62\u57FA\u5EA7\u5411\u4E0A\u4EA4\u9519\u3002\u7ED5\u5854\u89C2\u5BDF\uFF0C\u80FD\u770B\u5230\u697C\u9876\u7684\u6B63\u65B9\u5F62\u76F8\u5BF9\u5E95\u90E8\u8F6C\u8FC7\u4E86 45\xB0\u3002",-.5,.315,222],["bridge","\u5E03\u9C81\u514B\u6797\u5927\u6865","Brooklyn Bridge","\u4E24\u5BF9\u54E5\u7279\u5F0F\u5C16\u62F1\u6491\u8D77\u77F3\u780C\u6865\u5854\u3002\u6CBF\u4E3B\u7F06\u5411\u4E0B\u770B\uFF0C\u7EC6\u5BC6\u7684\u540A\u7D22\u4E4B\u95F4\u7A7F\u884C\u7740\u7EBD\u7EA6\u7684\u9EC4\u8272\u51FA\u79DF\u8F66\u3002",.38,.31,209],["park","\u4E2D\u592E\u516C\u56ED","Central Park","\u628A\u9AD8\u697C\u7559\u5728\u8EAB\u540E\uFF0C\u6CBF\u6E56\u5CB8\u5BFB\u627E\u5FAE\u7F29\u62F1\u6865\u548C\u6811\u95F4\u6B65\u9053\u3002\u8FD9\u7247\u7EFF\u5730\u4E3A\u5BC6\u96C6\u7684\u57CE\u5E02\u5929\u9645\u7EBF\u7559\u51FA\u4E86\u7A7A\u9699\u3002",1.29,.84,128]],ai=Ke("panel"),Sr=Ke("list"),$t=Ke("view");Sr.innerHTML=Do.map(([s,e,t],n)=>`<button data-pick="${n}"><b>0${n+1}</b>${e}</button>`).join("");Sr.innerHTML+='<button data-view="4"><b>\u2197</b>\u6CBF\u8857\u5E97\u9762</button><button data-view="3"><b>\u2197</b>\u6E2F\u53E3\u8FD1\u666F</button><button data-view="8"><b>\u2197</b>\u6CB3\u5CB8\u5496\u5561\u5EA7</button><button data-view="6"><b>\u2197</b>\u6865\u4E0A\u8F66\u6D41</button><button data-view="7"><b>\u2197</b>\u6EE8\u6C34\u62F1\u5ECA</button>';var Cp=$t.getContext("webgl2",{alpha:!1,powerPreference:"high-performance"});if(!Cp)window.showStill();else{let B=function(){t.aspect=innerWidth/innerHeight;let he=Math.min(devicePixelRatio,innerWidth<740?1.74:1.16,Math.sqrt(131e4/(innerWidth*innerHeight)));s.setPixelRatio(he),s.setSize(innerWidth,innerHeight,!1),T=!0},H=function(he,me=!1){o=me,Ke("gold").setAttribute("aria-pressed",o),d=he,Ke("day").setAttribute("aria-pressed",!he),Ke("night").setAttribute("aria-pressed",he===1),Ke("dusk").setAttribute("aria-pressed",!o&&he===.5),document.body.classList.toggle("night",!!he),T=!0},$=function(he){v=he,D=0,Ke("auto").innerHTML=br(v?"pause":"play")+"<span>"+(he?"\u6682\u505C\u65CB\u8F6C":"\u81EA\u52A8\u65CB\u8F6C")+"</span>",Ke("auto").setAttribute("aria-pressed",he),Ke("auto").setAttribute("aria-label",he?"\u6682\u505C\u65CB\u8F6C":"\u81EA\u52A8\u65CB\u8F6C"),Ke("auto").title=he?"\u6682\u505C\u65CB\u8F6C":"\u81EA\u52A8\u65CB\u8F6C"},j=function(he){Sr.hidden=!he,Ke("places").setAttribute("aria-expanded",he)},q=function(){document.body.classList.remove("detail"),ai.hidden=!0,j(!1),g=-1,p=-1,T=!0},Z=function(he){return A.a+Math.atan2(Math.sin(he-A.a),Math.cos(he-A.a))},E=function(){L=-10,ne(!1),$(!1),q(),O=F(),O.a=Z(O.a)},x=function(he){if(!a)return;q(),$(!1),g=he,document.body.classList.add("detail");let[me,we,ce,ye,Se,Pe,Ae]=Do[he],Te=h[me],Fe=new en().setFromObject(Te,!0),Ge=Fe.getCenter(new ri);me==="bridge"&&(Ge.x=44,Ge.z=80),me==="liberty"&&(Ge.y=57);let nt=innerWidth<740?1.18:1;O={x:Ge.x,y:Ge.y,z:Ge.z,a:Z(Se),p:Pe,span:Ae*nt},Ke("caption").innerHTML=`<div class="eyebrow">Landmark &nbsp; 0${he+1} / 06</div><h2>${ce}</h2><h3>${we}</h3><p>${ye}</p><footer><button id="prev" aria-label="\u4E0A\u4E00\u4E2A\u5730\u6807">${br("prev")}</button><button id="next" aria-label="\u4E0B\u4E00\u4E2A\u5730\u6807">${br("next")}</button><button id="back">\u56DE\u5230\u5168\u666F</button></footer>`,ai.className="glass",ai.hidden=!1,Ke("prev").onclick=()=>x((he+5)%6),Ke("next").onclick=()=>x((he+1)%6),Ke("back").onclick=E},w=function(he){M&&Y(!1),he&&g>=0&&le(),document.body.classList.toggle("clean",he),Ke("full").innerHTML=br(he?"restore":"full"),Ke("full").title=he?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F",Ke("full").setAttribute("aria-label",Ke("full").title),B()},y=function(){w(!!(document.fullscreenElement||document.webkitFullscreenElement))},Y=function(he){he&&document.body.classList.contains("clean")||(M=he,j(!1),document.body.classList.toggle("folded",he),Ke("unfold").hidden=!he,he&&g>=0&&le(),he&&!ai.hidden&&q(),document.activeElement?.tagName==="BUTTON"&&$t.focus({preventScroll:!0}))},ne=function(he){_=he,Ke("pan").setAttribute("aria-pressed",he);let me=he?"\u5207\u6362\u5230\u65CB\u8F6C":"\u5207\u6362\u5230\u5E73\u79FB";Ke("pan").title=me+" (P)",Ke("pan").setAttribute("aria-label",me),$t.style.cursor="",$t.classList.toggle("pan",he),p=-1},le=function(){let he=t.position.distanceTo(new ri(A.x,A.y,A.z)),me=t.view,we=t.getWorldDirection(new ri),ce=t.position.clone().addScaledVector(we,he);q(),A={x:ce.x,y:ce.y,z:ce.z,span:he/oe(),p:A.p,a:A.a},me&&fe(A,me.offsetX,me.offsetY),O={...A}},fe=function(he,me,we){let ce=he.span*W()/innerHeight,ye=me*ce,Se=-we*ce,Pe=Math.cos(he.a),Ae=Math.sin(he.a),Te=Math.sin(he.p);he.x+=ye*Pe-Se*Ae*Te,he.y+=Se*Math.cos(he.p),he.z-=ye*Ae+Se*Pe*Te},J=function(he){let me=Math.hypot(he.x,he.z);me>182&&(he.x*=182/me,he.z*=182/me);let we=Math.min(128,he.span*W()*.13);he.y=R(he.y,Math.max(-8-we,4.5-he.span*oe()*Math.sin(he.p)),194+we)},ie=function(he,me){if(!a)return;v&&$(!1);let we=t.position.distanceTo(new ri(A.x,A.y,A.z)),ce=n.probe(he/innerWidth,me/innerHeight),ye=new ri(he/innerWidth*2-1,1-me/innerHeight*2,.5).unproject(t).sub(t.position),Se=t.getWorldDirection(new ri);ye.multiplyScalar(ce/Math.max(1e-5,ye.dot(Se))).add(t.position);let Ae=ce>t.near&&ce<t.far*.76&&Math.hypot(ye.x,ye.z)<164&&ye.y>-3&&ye.y<196?ce:we,Te=t.position.clone().addScaledVector(Se,Ae),Fe=t.view;q(),A={x:Te.x,y:Te.y,z:Te.z,a:A.a,p:A.p,span:Ae/oe()},Fe&&fe(A,Fe.offsetX,Fe.offsetY),O={...A},T=!0},Q=function(he,me,we,ce,ye){let Se=O.span;O.span=R(Se*ye,Math.min(Se,K()),Math.max(Se,580));let Pe=O.span/Se,Ae=he-innerWidth/2-Pe*(we-innerWidth/2),Te=me-innerHeight/2-Pe*(ce-innerHeight/2),Fe={...O,span:Se};fe(Fe,Ae,Te),O.x=Fe.x,O.y=Fe.y,O.z=Fe.z,J(O),T=!0},se=function(he,me=innerWidth/2,we=innerHeight/2){if(!a)return;(r()-L>.28||Math.hypot(P-me,C-we)>20||v||g>=0)&&ie(me,we),L=r(),P=me,C=we,Q(me,we,me,we,he)},z=function(he,me,we=!1){if(!a||M||_||document.body.classList.contains("clean"))return-1;pe.setFromCamera(new Ce(he/innerWidth*2-1,1-me/innerHeight*2),t);let ce=pe.intersectObjects(u,!0)[0];if(!ce||we&&-ce.point.clone().applyMatrix4(t.matrixWorldInverse).z>n.probe(he/innerWidth,me/innerHeight)+.7)return-1;let ye=ce.object;for(;ye&&!ye.userData.id;)ye=ye.parent;return Do.findIndex(Se=>Se[0]===ye?.userData.id)},N=function(he){U.delete(he.pointerId)&&(I=null,X=_)},te=function(he){E();let[me,we,ce,ye,Se,Pe]=[[0,55,0,-.078,.292,345],[-79,55,60,.147,.166,142],[48,23,83,-.175,.204,112],[-3,14,43,.45,.19,40],[0,51,0,2.42,.42,334],[46.8,12,79.7,.69,.227,25],[-33,7.45,138,.53,.135,16],[-16,8,46,.45,.14,21]][+he-1];O={x:me,y:we,z:ce,a:Z(ye),p:Se,span:Pe}},Ee=function(){de||(de=requestAnimationFrame(()=>{de=0,clearTimeout(ue),ve=_e>0&&r()-_e>.16,_e=r(),Le()})),clearTimeout(ue),!document.hidden&&!re.matches&&(ue=setTimeout(()=>{document.hidden||(ve=!0,Le())},ve?20:30))},Le=function(){Ee();let he=r(),me=Math.min(.22,he-S),we=v||U.size||T||Math.abs(d-m)>.001||Object.keys(O).some(vt=>Math.abs(A[vt]-O[vt])>8e-4);if(document.hidden||he-S<.006||!we&&(re.matches||he-S<(innerWidth<740?.031:.019)))return;let ce=v||U.size||Object.keys(O).some(vt=>Math.abs(A[vt]-O[vt])>(["a","p"].includes(vt)?.003:.42));S=he,T=!1,v&&(D=Ht.lerp(D,.14,1-Math.exp(-me*3)),O.a+=D*me);for(let vt in O)A[vt]=Ht.lerp(A[vt],O[vt],1-Math.exp(-me*(U.size?17:5.85)));let{x:ye,y:Se,z:Pe,p:Ae,a:Te,span:Fe}=A,Ge=t.aspect,nt=Fe;if(g>=0){let vt=Do[g][0];vt==="bridge"?nt=Math.max(nt,nt*.87/Ge):nt=Math.max(nt,nt*(vt==="park"?.84:.47)/Ge)}else nt*=Math.max(1,1.165/Ge);let ot=nt*.5/Math.tan(t.fov*Kt/360);t.position.set(ye+ot*Math.sin(Te)*Math.cos(Ae),Se+ot*Math.sin(Ae),Pe+ot*Math.cos(Te)*Math.cos(Ae)),t.lookAt(ye,Se,Pe);let Pn=g>=0?innerWidth<741?0:Math.min(.15,160/innerWidth):0,gn=g>=0&&innerWidth<741?-.117:0;(!t.view||t.view.fullWidth!==innerWidth||t.view.fullHeight!==innerHeight||t.view.offsetX!==-Pn*innerWidth||t.view.offsetY!==-gn*innerHeight)&&t.setViewOffset(innerWidth,innerHeight,-Pn*innerWidth,-gn*innerHeight,innerWidth,innerHeight),m=Ht.lerp(m,d,1-Math.exp(-me*5)),Math.abs(m-d)<.001&&(m=d);let ws=Math.min(1,m*1.22);Mh.value=ws,Re.value=Math.min(1,m*1.33);for(let vt of f){let{m:ci,baseE:Uo,lit:Tr,i:Ii}=vt,No=Ii>=0&&(Ii===g||Ii===p);vt.focus=Ht.lerp(vt.focus,No?1:0,1-Math.exp(-me*6)),ci.emissive.copy(Uo).multiplyScalar(Tr[0]+Tr[1]*ws),ci.emissive.r+=vt.focus*.064,ci.emissive.g+=vt.focus*.028,ci.emissive.b+=vt.focus*.008,ci.emissiveIntensity=1}l.halos.material.uniforms.power.value=ws*.31,dr.value=re.matches?0:he-b,l.tick(dr.value,m),l.halos.material.uniforms.time.value=dr.value,i(A,m,l),n(t,l,m,dr.value,ot,!!ce,Math.abs(m-d)>.001,k,o)},De=function(he,me){if(me==="wtc"&&he.emissiveMap){he.customProgramCacheKey=()=>"glass",he.onBeforeCompile=ce=>{ce.uniforms.prom=Re,ce.vertexShader=`varying vec3 localP;
`+ce.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localP=position;`),ce.fragmentShader=`varying vec3 localP;uniform float prom;
`+ce.fragmentShader.replace("#include <emissivemap_fragment>",`
    #include <emissivemap_fragment>
    float floorIndex=floor(localP.y/4.1);
    float unit=fract(sin(dot(vec2(floorIndex,floor(localP.x*.34)+floor(localP.z*.35)),vec2(71.3,43.32)))*5213.);
    totalEmissiveRadiance*=.11+1.86*unit*unit;
    float stripe=fract(sin(floorIndex*8.178)*935.24);
    diffuseColor.rgb*=.7+stripe*.23;
    float veil=smoothstep(48.,410.,localP.y);
    totalEmissiveRadiance+=vec3(.023,.042,.070)*veil*(.77+.21*sin(localP.y*.06))*(.43+.57*abs(normal.z));
   `)};return}let we={empire:"(.075*smoothstep(42.,128.,elevation)+.31*smoothstep(121.,165.,elevation)+.27*exp(-abs(elevation-145.)*.18))*(.29+pow(abs(sin(objectPos.x*.79)),7.))",chrysler:".265*smoothstep(104.,136.,elevation)*(1.-smoothstep(146.,158.,elevation))+.058*smoothstep(38.,89.,elevation)",bridge:".043*exp(-abs(elevation-13.)*.092)+.064*smoothstep(24.,39.,elevation)",liberty:".036*exp(-abs(elevation-43.)*.061)"}[me];!we||he.userData.lit||he.name==="flame"||(he.customProgramCacheKey=()=>me,he.onBeforeCompile=ce=>{ce.uniforms.prom=Re,ce.vertexShader=`varying float elevation;varying vec3 objectPos;
`+ce.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
elevation=(modelMatrix*vec4(position,1.)).y;objectPos=position;`),ce.fragmentShader=`varying float elevation;varying vec3 objectPos;uniform float prom;
`+ce.fragmentShader.replace("#include <opaque_fragment>","outgoingLight+=vec3(1.,.465,.133)*("+we+`)*prom*(diffuseColor.rgb*1.44+.153);
#include <opaque_fragment>`)})};$t.addEventListener("webglcontextlost",()=>window.showStill());let s=new Pc({canvas:$t,context:Cp,antialias:!1,alpha:!1,powerPreference:"high-performance"});s.shadowMap.enabled=!0,s.shadowMap.type=Fa,s.shadowMap.autoUpdate=!1,s.toneMapping=Wa,s.toneMappingExposure=.895;let e=new rs,t=new Ct(26,1,4,4e3),n=Ud(s,e),i=hu(Ke("sounds"),br),r=()=>performance.now()/1e3,o=!1,a=!1,c,l,h,u=[],f=[],d=.5,m=.5,v=!1,g=-1,p=-1,b=r(),S=0,T=!0,D=0,k=!1,F=()=>({x:0,y:51,z:0,a:-.011,p:.268,span:324}),O=F(),A=F(),R=Ht.clamp;B(),addEventListener("resize",B),Ke("gold").onclick=()=>H(.5,!0),Ke("dusk").onclick=()=>H(.5),Ke("day").onclick=()=>H(0),Ke("night").onclick=()=>H(1),Ke("auto").onclick=()=>{j(!1),$(!v)},Ke("places").onclick=()=>{let he=Sr.hidden;g>=0&&E(),ai.hidden=!0,j(he)},Sr.onclick=he=>{let me=he.target.closest("button");me&&(me.dataset.view?te(me.dataset.view):x(+me.dataset.pick))},Ke("about").onclick=()=>{if(!ai.hidden&&ai.classList.contains("info")){q();return}q(),ai.className="glass info",ai.hidden=!1,Ke("caption").innerHTML='<div class="eyebrow">City Series &nbsp; N\xBA 01</div><h2>New York Miniature</h2><p>\u8FD9\u5EA7\u684C\u9762\u6C99\u76D8\u628A\u7EBD\u7EA6\u7684\u516D\u5904\u5730\u6807\u6D53\u7F29\u5230\u540C\u4E00\u5EA7\u5706\u76D8\u4E0A\u3002\u5EFA\u7B51\u6BD4\u4F8B\u3001\u65B9\u4F4D\u548C\u8857\u9053\u5747\u4F5C\u4E86\u827A\u672F\u5316\u8C03\u6574\u3002</p><p>\u62D6\u52A8\u65CB\u8F6C\uFF0C\u6EDA\u8F6E\u6307\u5411\u7F29\u653E\u3002\u53F3\u952E\u62D6\u52A8\u6216\u6309 P \u5207\u6362\u5E73\u79FB\uFF0C\u53CC\u6307\u79FB\u52A8\u6216\u634F\u5408\u3002\u53CC\u51FB\u666E\u901A\u5EFA\u7B51\u53EF\u62C9\u8FD1\u3002H \u9690\u85CF\u6216\u6062\u590D\u754C\u9762\uFF0C\u5E95\u90E8\u77ED\u7EBF\u4E5F\u53EF\u6062\u590D\u3002\u70B9\u9009\u5730\u6807\u53EF\u67E5\u770B\u7EC6\u8282\u3002\u70B9\u51FB\u626C\u58F0\u5668\u6216\u6309 M \u542C\u8F66\u6D41\u548C\u4EBA\u7FA4\uFF0CG \u5207\u6362\u9EC4\u91D1\u65F6\u523B\u4E0E\u5C55\u89C8\u3002\u6309 1\u20138 \u5207\u6362\u56FA\u5B9A\u673A\u4F4D\uFF086 \u6865\u4E0A\u8F66\u6D41\u30017 \u6EE8\u6C34\u62F1\u5ECA\u30018 \u6CB3\u5CB8\u5496\u5561\u5EA7\uFF09\uFF0C\u6309 R \u590D\u4F4D\uFF0C\u7A7A\u683C\u5207\u6362\u81EA\u52A8\u65CB\u8F6C\u3002</p><p>\u81EA\u7531\u5973\u795E\u50CF\u9762\u90E8\u6539\u7F16\u81EA <a href="https://www.lincoln3dscans.co.uk/lincoln-3d-scans/2018/7/3/aphrodite" target="_blank" rel="noopener">Lincoln 3D Scans \xB7 Aphrodite</a>\uFF0C\u5176\u4F59\u90E8\u5206\u6309\u5FAE\u7F29\u573A\u666F\u8BBE\u8BA1\u3002\u5854\u697C\u90E8\u5206\u5C3A\u5BF8\u53C2\u8003 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">\xA9 OpenStreetMap</a>\u3001OpenFreeMap \u4E0E \xA9 OpenMapTiles\u3002\u524D\u6392\u53D6\u6837\u81EA NYC Open Data \xB7 Building Footprints\u3002\u6444\u5F71\u68DA\u4E0E\u8868\u9762\u6765\u81EA <a href="https://polyhaven.com/license" target="_blank" rel="noopener">Poly Haven \xB7 CC0</a>\u3002\u4F7F\u7528 Three.js \u6E32\u67D3\u3002</p>'},Ke("close").onclick=()=>g>=0?E():q(),Ke("reset").onclick=E,Ke("full").onclick=async()=>{let he=document.documentElement;if(document.fullscreenElement||document.webkitFullscreenElement){await(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}if(document.body.classList.contains("clean")){w(!1);return}let me=he.requestFullscreen||he.webkitRequestFullscreen;try{if(!me){w(!0);return}await me.call(he),w(!0)}catch{w(!0)}},document.addEventListener("fullscreenchange",y),document.addEventListener("webkitfullscreenchange",y);let _=!1,M=!1,L=-10,P=0,C=0,U=new Map,I=null,V=0,X=!1,G=null;Ke("fold").onclick=()=>Y(!0),Ke("unfold").onclick=()=>Y(!1),Ke("pan").onclick=()=>{j(!1),ne(!_)};let W=()=>Math.max(1,1.165/t.aspect),K=()=>7.5/W(),oe=()=>W()*.5/Math.tan(t.fov*Kt/360);Ke("plus").onclick=()=>se(.8),Ke("minus").onclick=()=>se(1.25),$t.addEventListener("wheel",he=>{he.preventDefault();let me=he.deltaMode===1?16:he.deltaMode===2?innerHeight:1;se(Math.exp(R(he.deltaY*me*(he.ctrlKey?.008:.00195),-.54,.54)),he.clientX,he.clientY)},{passive:!1}),$t.oncontextmenu=he=>he.preventDefault();let pe=new vo;$t.onpointerdown=he=>{if(!a||U.size>=2)return;if(!Sr.hidden){j(!1);return}!ai.hidden&&g<0&&q();let me=he.clientX,we=he.clientY;if($t.setPointerCapture(he.pointerId),v&&$(!1),L=-10,p=-1,U.set(he.pointerId,[me,we]),X=_||he.button===1||he.button===2||he.shiftKey,I=U.size===1&&he.button===0&&!he.shiftKey?[me,we]:null,U.size===2){let[ce,ye]=U.values().next().value;ie((me+ce)/2,(we+ye)/2),G=null}else X&&ie(me,we)},$t.onpointermove=he=>{let me=he.clientX,we=he.clientY;if(!U.has(he.pointerId)){he.pointerType==="mouse"&&r()-V>.085&&(V=r(),p=z(me,we),$t.style.cursor=_?"move":p>=0?"pointer":"",T=!0);return}let[ce,ye]=U.get(he.pointerId);if(I&&Math.hypot(me-I[0],we-I[1])>4&&(I=null,G=null),U.size===2){let[Se,Pe]=[...U].find(([Te])=>Te!==he.pointerId)[1],Ae=Math.max(5,Math.hypot(Se-ce,Pe-ye))/Math.max(5,Math.hypot(me-Se,we-Pe));Q((Se+ce)/2,(Pe+ye)/2,(Se+me)/2,(Pe+we)/2,R(Ae,.42,2.38))}else X?Q(ce,ye,me,we,1):(O.a-=(me-ce)*4.8/Math.min(900,innerWidth),O.p=R(O.p+(we-ye)*2.6/innerHeight,.045,1.46),J(O));U.set(he.pointerId,[me,we]),T=!0},$t.onpointercancel=$t.onlostpointercapture=N,$t.onpointerup=he=>{if(!U.has(he.pointerId))return;let me=I&&U.size===1&&Math.hypot(he.clientX-I[0],he.clientY-I[1])<5;if(N(he),!me)return;let we=he.clientX,ce=he.clientY,ye=r(),Se=z(we,ce,!0);if(Se>=0){G=null,x(Se);return}G&&ye-G.t<.38&&Math.hypot(we-G.x,ce-G.y)<22?(ie(we,ce),Q(we,ce,innerWidth/2,innerHeight/2,.52),G=null):(G={t:ye,x:we,y:ce},g>=0&&le())},$t.onpointerleave=()=>{p=-1,T=!0},addEventListener("keydown",he=>{if(!he.repeat&&he.code==="KeyH"){Y(!M);return}if(he.code==="Escape"&&M){Y(!1);return}if(!he.repeat&&he.code==="KeyP"&&ne(!_),["1","2","3","4","5","6","7","8"].includes(he.key)&&te(he.key),he.code==="KeyM"&&!he.repeat&&Ke("sounds").click(),he.code==="KeyG"&&H(.5,!o),he.code==="Escape"&&document.body.classList.contains("clean")){w(!1);return}(he.code==="Escape"||he.code==="KeyR")&&E(),he.code==="Space"&&he.target.tagName!=="BUTTON"&&(he.preventDefault(),$(!v)),(he.key==="+"||he.key==="=")&&se(.8),he.key==="-"&&se(1.25),he.key.startsWith("Arrow")&&($(!1),O.a+=he.key==="ArrowRight"?.2:he.key==="ArrowLeft"?-.2:0,O.p=R(O.p+(he.key==="ArrowDown"?-.11:he.key==="ArrowUp"?.11:0),.045,1.46))});let re=matchMedia("(prefers-reduced-motion: reduce)"),de=0,ue=0,ve=!1,_e=0,Re={value:1};async function He(){document.getElementById("stage47").textContent="\u6B63\u5728\u642D\u5EFA\u8857\u533A\u548C\u706F\u5149\u2026",await Td,{world:c,base:l,poi:h}=await Rp(e),c.updateMatrixWorld(!0),u=Object.values(h);let me=new Set;c.traverse(we=>{if(!we.isMesh||!we.material.emissive)return;let ce=we;for(;ce&&!ce.userData.id;)ce=ce.parent;let ye=Do.findIndex(Ae=>Ae[0]===ce?.userData.id);ye>=0&&we.material.userData.owner!==ye&&(we.material=we.material.clone(),we.material.userData.owner=ye);let Se=we.material;if(Se.alphaTest>0&&(Se.alphaToCoverage=!0),me.has(Se))return;me.add(Se),De(Se,ce?.userData.id),Pd(we,Se),ye===3&&Se.emissiveMap&&(Se.userData.lit=.75,Se.roughness=.63,Se.metalness=.92,Se.color.setRGB(1.44,1.65,1.69));let Pe=Se.userData.lit?[0,Se.userData.lit]:Se.name==="flame"?[.88,1.85]:Se.name==="light"?[.1,2.5]:[Se.emissiveIntensity,0];f.push({m:Se,baseE:Se.emissive.clone(),lit:Pe,i:ye,focus:0})}),b=r(),s.shadowMap.needsUpdate=!0,a=!0,Le(),Ke("load").style.opacity=0,setTimeout(()=>Ke("load").hidden=!0,650)}He().catch(he=>window.fail(he.message))}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
