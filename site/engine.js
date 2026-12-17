export default function(A,w,Nt,i_){const zR="187",lIe=0,n$=1,cIe=2,r_=1,uIe=2,gg=3,cl=0,Lr=1,rs=2,th=0,vg=1,i$=2,r$=3,a$=4,fIe=5,nh=100,dIe=101,hIe=102,pIe=103,mIe=104,gIe=200,vIe=201,yIe=202,xIe=203,o$=204,s$=205,bIe=206,_Ie=207,SIe=208,wIe=209,AIe=210,EIe=211,MIe=212,TIe=213,CIe=214,jR=0,VR=1,HR=2,yg=3,GR=4,WR=5,$R=6,XR=7,l$=0,RIe=1,PIe=2,ul=0,c$=1,u$=2,f$=3,d$=4,h$=5,qR=6,p$=7,m$="attached",OIe="detached",g$=300,ih=301,xg=302,a_=303,KR=304,rh=1e3,as=1001,o_=1002,Pi=1003,v$=1004,bg=1005,er=1006,s_=1007,os=1008,qr=1009,y$=1010,x$=1011,_g=1012,YR=1013,ss=1014,Ta=1015,ls=1016,ZR=1017,QR=1018,ah=1020,b$=35902,_$=35899,S$=1021,w$=1022,lo=1023,uc=1026,fc=1027,JR=1028,eP=1029,Ku=1030,tP=1031,nP=1033,l_=33776,c_=33777,u_=33778,f_=33779,iP=35840,rP=35841,aP=35842,oP=35843,sP=36196,lP=37492,cP=37496,uP=37488,fP=37489,d_=37490,dP=37491,hP=37808,pP=37809,mP=37810,gP=37811,vP=37812,yP=37813,xP=37814,bP=37815,_P=37816,SP=37817,wP=37818,AP=37819,EP=37820,MP=37821,TP=36492,CP=36494,RP=36495,PP=36283,OP=36284,h_=36285,DP=36286,A$=2200,DIe=2201,NIe=2202,Sg=2300,wg=2301,NP=2302,E$=2303,oh=2400,sh=2401,p_=2402,IP=2500,IIe=2501,LIe=0,M$=1,LP=2,kIe=3200,kP=0,UIe=1,dc="",ji="srgb",Kr="srgb-linear",m_="linear",bn="srgb",UP=7680,BIe=519,FIe=512,zIe=513,jIe=514,T$=515,VIe=516,HIe=517,C$=518,R$=519,P$=35044,O$="300 es",co=2e3,Ag=2001;function GIe(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function WIe(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Eg(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function $Ie(){const t=Eg("canvas");return t.style.display="block",t}const D$={};function g_(...t){const e="THREE."+t.shift();console.log(e,...t)}function N$(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function vt(...t){t=N$(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Tt(...t){t=N$(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function lh(...t){const e=t.join(" ");e in D$||(D$[e]=!0,vt(...t))}function XIe(t,e,n){return new Promise(function(i,r){function a(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}const qIe={[jR]:jR,[HR]:$R,[GR]:GR,[yg]:WR,[VR]:VR,[$R]:HR,[XR]:XR,[WR]:yg};class hc{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const a=r.indexOf(n);a!==-1&&r.splice(a,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}}const dr=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let I$=1234567;const Mg=Math.PI/180,ch=180/Math.PI;function cs(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dr[t&255]+dr[t>>8&255]+dr[t>>16&255]+dr[t>>24&255]+"-"+dr[e&255]+dr[e>>8&255]+"-"+dr[e>>16&15|64]+dr[e>>24&255]+"-"+dr[n&63|128]+dr[n>>8&255]+"-"+dr[n>>16&255]+dr[n>>24&255]+dr[i&255]+dr[i>>8&255]+dr[i>>16&255]+dr[i>>24&255]).toLowerCase()}function Kt(t,e,n){return Math.max(e,Math.min(n,t))}function BP(t,e){return(t%e+e)%e}function KIe(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function YIe(t,e,n){return t!==e?(n-t)/(e-t):0}function Tg(t,e,n){return(1-n)*t+n*e}function ZIe(t,e,n,i){return Tg(t,e,1-Math.exp(-n*i))}function QIe(t,e=1){return e-Math.abs(BP(t,e*2)-e)}function JIe(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function eLe(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function tLe(t,e){return t+Math.floor(Math.random()*(e-t+1))}function nLe(t,e){return t+Math.random()*(e-t)}function iLe(t){return t*(.5-Math.random())}function rLe(t){t!==void 0&&(I$=t);let e=I$+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function aLe(t){return t*Mg}function oLe(t){return t*ch}function sLe(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function lLe(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function L$(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function cLe(t,e,n,i,r){const a=Math.cos,s=Math.sin,l=a(n/2),u=s(n/2),f=a((e+i)/2),h=s((e+i)/2),p=a((e-i)/2),m=s((e-i)/2),v=a((i-e)/2),x=s((i-e)/2);switch(r){case"XYX":t.set(l*h,u*p,u*m,l*f);break;case"YZY":t.set(u*m,l*h,u*p,l*f);break;case"ZXZ":t.set(u*p,u*m,l*h,l*f);break;case"XZX":t.set(l*h,u*x,u*v,l*f);break;case"YXY":t.set(u*v,l*h,u*x,l*f);break;case"ZYZ":t.set(u*x,u*v,l*h,l*f);break;default:vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function v_(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function FP(t,e){if(e.constructor===Float32Array)return t;const n=v_(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function zP(t,e){if(e.constructor===Float32Array)return t;const n=v_(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const y_={DEG2RAD:Mg,RAD2DEG:ch,generateUUID:cs,clamp:Kt,euclideanModulo:BP,mapLinear:KIe,inverseLerp:YIe,lerp:Tg,damp:ZIe,pingpong:QIe,smoothstep:JIe,smootherstep:eLe,randInt:tLe,randFloat:nLe,randFloatSpread:iLe,seededRandom:rLe,degToRad:aLe,radToDeg:oLe,isPowerOfTwo:sLe,ceilPowerOfTwo:lLe,floorPowerOfTwo:L$,setQuaternionFromProperEuler:cLe,normalize:zP,denormalize:FP};class tn{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Kt(this.x,e.x,n.x),this.y=Kt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Kt(this.x,e,n),this.y=Kt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ca{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,a,s,l){let u=i[r+0],f=i[r+1],h=i[r+2],p=i[r+3],m=a[s+0],v=a[s+1],x=a[s+2],b=a[s+3];if(p!==b||u!==m||f!==v||h!==x){let y=u*m+f*v+h*x+p*b;y<0&&(m=-m,v=-v,x=-x,b=-b,y=-y);let _=1-l;if(y<.9995){const M=Math.acos(y),C=Math.sin(M);_=Math.sin(_*M)/C,l=Math.sin(l*M)/C,u=u*_+m*l,f=f*_+v*l,h=h*_+x*l,p=p*_+b*l}else{u=u*_+m*l,f=f*_+v*l,h=h*_+x*l,p=p*_+b*l;const M=1/Math.sqrt(u*u+f*f+h*h+p*p);u*=M,f*=M,h*=M,p*=M}}e[n]=u,e[n+1]=f,e[n+2]=h,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,r,a,s){const l=i[r],u=i[r+1],f=i[r+2],h=i[r+3],p=a[s],m=a[s+1],v=a[s+2],x=a[s+3];return e[n]=l*x+h*p+u*v-f*m,e[n+1]=u*x+h*m+f*p-l*v,e[n+2]=f*x+h*v+l*m-u*p,e[n+3]=h*x-l*p-u*m-f*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,a=e._z,s=e._order,l=Math.cos,u=Math.sin,f=l(i/2),h=l(r/2),p=l(a/2),m=u(i/2),v=u(r/2),x=u(a/2);switch(s){case"XYZ":this._x=m*h*p+f*v*x,this._y=f*v*p-m*h*x,this._z=f*h*x+m*v*p,this._w=f*h*p-m*v*x;break;case"YXZ":this._x=m*h*p+f*v*x,this._y=f*v*p-m*h*x,this._z=f*h*x-m*v*p,this._w=f*h*p+m*v*x;break;case"ZXY":this._x=m*h*p-f*v*x,this._y=f*v*p+m*h*x,this._z=f*h*x+m*v*p,this._w=f*h*p-m*v*x;break;case"ZYX":this._x=m*h*p-f*v*x,this._y=f*v*p+m*h*x,this._z=f*h*x-m*v*p,this._w=f*h*p+m*v*x;break;case"YZX":this._x=m*h*p+f*v*x,this._y=f*v*p+m*h*x,this._z=f*h*x-m*v*p,this._w=f*h*p-m*v*x;break;case"XZY":this._x=m*h*p-f*v*x,this._y=f*v*p-m*h*x,this._z=f*h*x+m*v*p,this._w=f*h*p+m*v*x;break;default:vt("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],a=n[8],s=n[1],l=n[5],u=n[9],f=n[2],h=n[6],p=n[10],m=i+l+p;if(m>0){const v=.5/Math.sqrt(m+1);this._w=.25/v,this._x=(h-u)*v,this._y=(a-f)*v,this._z=(s-r)*v}else if(i>l&&i>p){const v=2*Math.sqrt(1+i-l-p);this._w=(h-u)/v,this._x=.25*v,this._y=(r+s)/v,this._z=(a+f)/v}else if(l>p){const v=2*Math.sqrt(1+l-i-p);this._w=(a-f)/v,this._x=(r+s)/v,this._y=.25*v,this._z=(u+h)/v}else{const v=2*Math.sqrt(1+p-i-l);this._w=(s-r)/v,this._x=(a+f)/v,this._y=(u+h)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,a=e._z,s=e._w,l=n._x,u=n._y,f=n._z,h=n._w;return this._x=i*h+s*l+r*f-a*u,this._y=r*h+s*u+a*l-i*f,this._z=a*h+s*f+i*u-r*l,this._w=s*h-i*l-r*u-a*f,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,a=e._z,s=e._w,l=this.dot(e);l<0&&(i=-i,r=-r,a=-a,s=-s,l=-l);let u=1-n;if(l<.9995){const f=Math.acos(l),h=Math.sin(f);u=Math.sin(u*f)/h,n=Math.sin(n*f)/h,this._x=this._x*u+i*n,this._y=this._y*u+r*n,this._z=this._z*u+a*n,this._w=this._w*u+s*n,this._onChangeCallback()}else this._x=this._x*u+i*n,this._y=this._y*u+r*n,this._z=this._z*u+a*n,this._w=this._w*u+s*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(n),a*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Se{static{this.prototype.isVector3=!0}constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(k$.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(k$.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*n+a[3]*i+a[6]*r,this.y=a[1]*n+a[4]*i+a[7]*r,this.z=a[2]*n+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*n+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*n+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*n+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,a=e.x,s=e.y,l=e.z,u=e.w,f=2*(s*r-l*i),h=2*(l*n-a*r),p=2*(a*i-s*n);return this.x=n+u*f+s*p-l*h,this.y=i+u*h+l*f-a*p,this.z=r+u*p+a*h-s*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r,this.y=a[1]*n+a[5]*i+a[9]*r,this.z=a[2]*n+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Kt(this.x,e.x,n.x),this.y=Kt(this.y,e.y,n.y),this.z=Kt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Kt(this.x,e,n),this.y=Kt(this.y,e,n),this.z=Kt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,a=e.z,s=n.x,l=n.y,u=n.z;return this.x=r*u-a*l,this.y=a*s-i*u,this.z=i*l-r*s,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return jP.copy(this).projectOnVector(e),this.sub(jP)}reflect(e){return this.sub(jP.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jP=new Se,k$=new Ca;class Lt{static{this.prototype.isMatrix3=!0}constructor(e,n,i,r,a,s,l,u,f){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,a,s,l,u,f)}set(e,n,i,r,a,s,l,u,f){const h=this.elements;return h[0]=e,h[1]=r,h[2]=l,h[3]=n,h[4]=a,h[5]=u,h[6]=i,h[7]=s,h[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,a=this.elements,s=i[0],l=i[3],u=i[6],f=i[1],h=i[4],p=i[7],m=i[2],v=i[5],x=i[8],b=r[0],y=r[3],_=r[6],M=r[1],C=r[4],R=r[7],P=r[2],D=r[5],T=r[8];return a[0]=s*b+l*M+u*P,a[3]=s*y+l*C+u*D,a[6]=s*_+l*R+u*T,a[1]=f*b+h*M+p*P,a[4]=f*y+h*C+p*D,a[7]=f*_+h*R+p*T,a[2]=m*b+v*M+x*P,a[5]=m*y+v*C+x*D,a[8]=m*_+v*R+x*T,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],a=e[3],s=e[4],l=e[5],u=e[6],f=e[7],h=e[8];return n*s*h-n*l*f-i*a*h+i*l*u+r*a*f-r*s*u}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],a=e[3],s=e[4],l=e[5],u=e[6],f=e[7],h=e[8],p=h*s-l*f,m=l*u-h*a,v=f*a-s*u,x=n*p+i*m+r*v;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/x;return e[0]=p*b,e[1]=(r*f-h*i)*b,e[2]=(l*i-r*s)*b,e[3]=m*b,e[4]=(h*n-r*u)*b,e[5]=(r*a-l*n)*b,e[6]=v*b,e[7]=(i*u-f*n)*b,e[8]=(s*n-i*a)*b,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,a,s,l){const u=Math.cos(a),f=Math.sin(a);return this.set(i*u,i*f,-i*(u*s+f*l)+s+e,-r*f,r*u,-r*(-f*s+u*l)+l+n,0,0,1),this}scale(e,n){return lh("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(VP.makeScale(e,n)),this}rotate(e){return lh("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(VP.makeRotation(-e)),this}translate(e,n){return lh("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(VP.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const VP=new Lt,U$=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),B$=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uLe(){const t={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===bn&&(r.r=fl(r.r),r.g=fl(r.g),r.b=fl(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===bn&&(r.r=uh(r.r),r.g=uh(r.g),r.b=uh(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===dc?m_:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Kr]:{primaries:e,whitePoint:i,transfer:m_,toXYZ:U$,fromXYZ:B$,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ji},outputColorSpaceConfig:{drawingBufferColorSpace:ji}},[ji]:{primaries:e,whitePoint:i,transfer:bn,toXYZ:U$,fromXYZ:B$,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ji}}}),t}const Yt=uLe();function fl(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function uh(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let fh;class fLe{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{fh===void 0&&(fh=Eg("canvas")),fh.width=e.width,fh.height=e.height;const r=fh.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=fh}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Eg("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=fl(a[s]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(fl(n[i]/255)*255):n[i]=fl(n[i]);return{data:n,width:e.width,height:e.height}}else return vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let dLe=0;class HP{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dLe++}),this.uuid=cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,l=r.length;s<l;s++)r[s].isDataTexture?a.push(GP(r[s].image)):a.push(GP(r[s]))}else a=GP(r);i.url=a}return n||(e.images[this.uuid]=i),i}}function GP(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?fLe.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(vt("Texture: Unable to serialize Texture."),{})}let hLe=0;const WP=new Se;class Oi extends hc{constructor(e=Oi.DEFAULT_IMAGE,n=Oi.DEFAULT_MAPPING,i=as,r=as,a=er,s=os,l=lo,u=qr,f=Oi.DEFAULT_ANISOTROPY,h=dc){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hLe++}),this.uuid=cs(),this.name="",this.source=new HP(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=l,this.internalFormat=null,this.type=u,this.offset=new tn(0,0),this.repeat=new tn(1,1),this.center=new tn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(WP).x}get height(){return this.source.getSize(WP).y}get depth(){return this.source.getSize(WP).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){vt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){vt(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==g$)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rh:e.x=e.x-Math.floor(e.x);break;case as:e.x=e.x<0?0:1;break;case o_:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rh:e.y=e.y-Math.floor(e.y);break;case as:e.y=e.y<0?0:1;break;case o_:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Oi.DEFAULT_IMAGE=null,Oi.DEFAULT_MAPPING=g$,Oi.DEFAULT_ANISOTROPY=1;class kn{static{this.prototype.isVector4=!0}constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*n+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*n+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*n+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,a;const u=e.elements,f=u[0],h=u[4],p=u[8],m=u[1],v=u[5],x=u[9],b=u[2],y=u[6],_=u[10];if(Math.abs(h-m)<.01&&Math.abs(p-b)<.01&&Math.abs(x-y)<.01){if(Math.abs(h+m)<.1&&Math.abs(p+b)<.1&&Math.abs(x+y)<.1&&Math.abs(f+v+_-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const C=(f+1)/2,R=(v+1)/2,P=(_+1)/2,D=(h+m)/4,T=(p+b)/4,O=(x+y)/4;return C>R&&C>P?C<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(C),r=D/i,a=T/i):R>P?R<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(R),i=D/r,a=O/r):P<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(P),i=T/a,r=O/a),this.set(i,r,a,n),this}let M=Math.sqrt((y-x)*(y-x)+(p-b)*(p-b)+(m-h)*(m-h));return Math.abs(M)<.001&&(M=1),this.x=(y-x)/M,this.y=(p-b)/M,this.z=(m-h)/M,this.w=Math.acos((f+v+_-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Kt(this.x,e.x,n.x),this.y=Kt(this.y,e.y,n.y),this.z=Kt(this.z,e.z,n.z),this.w=Kt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Kt(this.x,e,n),this.y=Kt(this.y,e,n),this.z=Kt(this.z,e,n),this.w=Kt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pLe extends hc{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:er,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new kn(0,0,e,n),this.scissorTest=!1,this.viewport=new kn(0,0,e,n),this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=new Oi({width:e,height:n,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:er,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new HP(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class us extends pLe{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class F$ extends Oi{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class mLe extends Oi{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Bt{static{this.prototype.isMatrix4=!0}constructor(e,n,i,r,a,s,l,u,f,h,p,m,v,x,b,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,a,s,l,u,f,h,p,m,v,x,b,y)}set(e,n,i,r,a,s,l,u,f,h,p,m,v,x,b,y){const _=this.elements;return _[0]=e,_[4]=n,_[8]=i,_[12]=r,_[1]=a,_[5]=s,_[9]=l,_[13]=u,_[2]=f,_[6]=h,_[10]=p,_[14]=m,_[3]=v,_[7]=x,_[11]=b,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/dh.setFromMatrixColumn(e,0).length(),a=1/dh.setFromMatrixColumn(e,1).length(),s=1/dh.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*s,n[9]=i[9]*s,n[10]=i[10]*s,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),l=Math.sin(i),u=Math.cos(r),f=Math.sin(r),h=Math.cos(a),p=Math.sin(a);if(e.order==="XYZ"){const m=s*h,v=s*p,x=l*h,b=l*p;n[0]=u*h,n[4]=-u*p,n[8]=f,n[1]=v+x*f,n[5]=m-b*f,n[9]=-l*u,n[2]=b-m*f,n[6]=x+v*f,n[10]=s*u}else if(e.order==="YXZ"){const m=u*h,v=u*p,x=f*h,b=f*p;n[0]=m+b*l,n[4]=x*l-v,n[8]=s*f,n[1]=s*p,n[5]=s*h,n[9]=-l,n[2]=v*l-x,n[6]=b+m*l,n[10]=s*u}else if(e.order==="ZXY"){const m=u*h,v=u*p,x=f*h,b=f*p;n[0]=m-b*l,n[4]=-s*p,n[8]=x+v*l,n[1]=v+x*l,n[5]=s*h,n[9]=b-m*l,n[2]=-s*f,n[6]=l,n[10]=s*u}else if(e.order==="ZYX"){const m=s*h,v=s*p,x=l*h,b=l*p;n[0]=u*h,n[4]=x*f-v,n[8]=m*f+b,n[1]=u*p,n[5]=b*f+m,n[9]=v*f-x,n[2]=-f,n[6]=l*u,n[10]=s*u}else if(e.order==="YZX"){const m=s*u,v=s*f,x=l*u,b=l*f;n[0]=u*h,n[4]=b-m*p,n[8]=x*p+v,n[1]=p,n[5]=s*h,n[9]=-l*h,n[2]=-f*h,n[6]=v*p+x,n[10]=m-b*p}else if(e.order==="XZY"){const m=s*u,v=s*f,x=l*u,b=l*f;n[0]=u*h,n[4]=-p,n[8]=f*h,n[1]=m*p+b,n[5]=s*h,n[9]=v*p-x,n[2]=x*p-v,n[6]=l*h,n[10]=b*p+m}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gLe,e,vLe)}lookAt(e,n,i){const r=this.elements;return Yr.subVectors(e,n),Yr.lengthSq()===0&&(Yr.z=1),Yr.normalize(),pc.crossVectors(i,Yr),pc.lengthSq()===0&&(Math.abs(i.z)===1?Yr.x+=1e-4:Yr.z+=1e-4,Yr.normalize(),pc.crossVectors(i,Yr)),pc.normalize(),x_.crossVectors(Yr,pc),r[0]=pc.x,r[4]=x_.x,r[8]=Yr.x,r[1]=pc.y,r[5]=x_.y,r[9]=Yr.y,r[2]=pc.z,r[6]=x_.z,r[10]=Yr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,a=this.elements,s=i[0],l=i[4],u=i[8],f=i[12],h=i[1],p=i[5],m=i[9],v=i[13],x=i[2],b=i[6],y=i[10],_=i[14],M=i[3],C=i[7],R=i[11],P=i[15],D=r[0],T=r[4],O=r[8],L=r[12],I=r[1],B=r[5],F=r[9],W=r[13],j=r[2],Y=r[6],H=r[10],K=r[14],Z=r[3],Q=r[7],$=r[11],re=r[15];return a[0]=s*D+l*I+u*j+f*Z,a[4]=s*T+l*B+u*Y+f*Q,a[8]=s*O+l*F+u*H+f*$,a[12]=s*L+l*W+u*K+f*re,a[1]=h*D+p*I+m*j+v*Z,a[5]=h*T+p*B+m*Y+v*Q,a[9]=h*O+p*F+m*H+v*$,a[13]=h*L+p*W+m*K+v*re,a[2]=x*D+b*I+y*j+_*Z,a[6]=x*T+b*B+y*Y+_*Q,a[10]=x*O+b*F+y*H+_*$,a[14]=x*L+b*W+y*K+_*re,a[3]=M*D+C*I+R*j+P*Z,a[7]=M*T+C*B+R*Y+P*Q,a[11]=M*O+C*F+R*H+P*$,a[15]=M*L+C*W+R*K+P*re,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],a=e[12],s=e[1],l=e[5],u=e[9],f=e[13],h=e[2],p=e[6],m=e[10],v=e[14],x=e[3],b=e[7],y=e[11],_=e[15],M=u*v-f*m,C=l*v-f*p,R=l*m-u*p,P=s*v-f*h,D=s*m-u*h,T=s*p-l*h;return n*(b*M-y*C+_*R)-i*(x*M-y*P+_*D)+r*(x*C-b*P+_*T)-a*(x*R-b*D+y*T)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],a=e[1],s=e[5],l=e[9],u=e[2],f=e[6],h=e[10];return n*(s*h-l*f)-i*(a*h-l*u)+r*(a*f-s*u)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],a=e[3],s=e[4],l=e[5],u=e[6],f=e[7],h=e[8],p=e[9],m=e[10],v=e[11],x=e[12],b=e[13],y=e[14],_=e[15],M=n*l-i*s,C=n*u-r*s,R=n*f-a*s,P=i*u-r*l,D=i*f-a*l,T=r*f-a*u,O=h*b-p*x,L=h*y-m*x,I=h*_-v*x,B=p*y-m*b,F=p*_-v*b,W=m*_-v*y,j=M*W-C*F+R*B+P*I-D*L+T*O;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Y=1/j;return e[0]=(l*W-u*F+f*B)*Y,e[1]=(r*F-i*W-a*B)*Y,e[2]=(b*T-y*D+_*P)*Y,e[3]=(m*D-p*T-v*P)*Y,e[4]=(u*I-s*W-f*L)*Y,e[5]=(n*W-r*I+a*L)*Y,e[6]=(y*R-x*T-_*C)*Y,e[7]=(h*T-m*R+v*C)*Y,e[8]=(s*F-l*I+f*O)*Y,e[9]=(i*I-n*F-a*O)*Y,e[10]=(x*D-b*R+_*M)*Y,e[11]=(p*R-h*D-v*M)*Y,e[12]=(l*L-s*B-u*O)*Y,e[13]=(n*B-i*L+r*O)*Y,e[14]=(b*C-x*P-y*M)*Y,e[15]=(h*P-p*C+m*M)*Y,this}scale(e){const n=this.elements,i=e.x,r=e.y,a=e.z;return n[0]*=i,n[4]*=r,n[8]*=a,n[1]*=i,n[5]*=r,n[9]*=a,n[2]*=i,n[6]*=r,n[10]*=a,n[3]*=i,n[7]*=r,n[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),a=1-i,s=e.x,l=e.y,u=e.z,f=a*s,h=a*l;return this.set(f*s+i,f*l-r*u,f*u+r*l,0,f*l+r*u,h*l+i,h*u-r*s,0,f*u-r*l,h*u+r*s,a*u*u+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,a=n._x,s=n._y,l=n._z,u=n._w,f=a+a,h=s+s,p=l+l,m=a*f,v=a*h,x=a*p,b=s*h,y=s*p,_=l*p,M=u*f,C=u*h,R=u*p,P=i.x,D=i.y,T=i.z;return r[0]=(1-(b+_))*P,r[1]=(v+R)*P,r[2]=(x-C)*P,r[3]=0,r[4]=(v-R)*D,r[5]=(1-(m+_))*D,r[6]=(y+M)*D,r[7]=0,r[8]=(x+C)*T,r[9]=(y-M)*T,r[10]=(1-(m+b))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),n.identity(),this;let s=dh.set(r[0],r[1],r[2]).length();const l=dh.set(r[4],r[5],r[6]).length(),u=dh.set(r[8],r[9],r[10]).length();a<0&&(s=-s),uo.copy(this);const f=1/s,h=1/l,p=1/u;return uo.elements[0]*=f,uo.elements[1]*=f,uo.elements[2]*=f,uo.elements[4]*=h,uo.elements[5]*=h,uo.elements[6]*=h,uo.elements[8]*=p,uo.elements[9]*=p,uo.elements[10]*=p,n.setFromRotationMatrix(uo),i.x=s,i.y=l,i.z=u,this}makePerspective(e,n,i,r,a,s,l=co,u=!1){const f=this.elements,h=2*a/(n-e),p=2*a/(i-r),m=(n+e)/(n-e),v=(i+r)/(i-r);let x,b;if(u)x=a/(s-a),b=s*a/(s-a);else if(l===co)x=-(s+a)/(s-a),b=-2*s*a/(s-a);else if(l===Ag)x=-s/(s-a),b=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return f[0]=h,f[4]=0,f[8]=m,f[12]=0,f[1]=0,f[5]=p,f[9]=v,f[13]=0,f[2]=0,f[6]=0,f[10]=x,f[14]=b,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,n,i,r,a,s,l=co,u=!1){const f=this.elements,h=2/(n-e),p=2/(i-r),m=-(n+e)/(n-e),v=-(i+r)/(i-r);let x,b;if(u)x=1/(s-a),b=s/(s-a);else if(l===co)x=-2/(s-a),b=-(s+a)/(s-a);else if(l===Ag)x=-1/(s-a),b=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return f[0]=h,f[4]=0,f[8]=0,f[12]=m,f[1]=0,f[5]=p,f[9]=0,f[13]=v,f[2]=0,f[6]=0,f[10]=x,f[14]=b,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const dh=new Se,uo=new Bt,gLe=new Se(0,0,0),vLe=new Se(1,1,1),pc=new Se,x_=new Se,Yr=new Se,z$=new Bt,j$=new Ca;class mc{constructor(e=0,n=0,i=0,r=mc.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,a=r[0],s=r[4],l=r[8],u=r[1],f=r[5],h=r[9],p=r[2],m=r[6],v=r[10];switch(n){case"XYZ":this._y=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,v),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(m,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,v),this._z=Math.atan2(u,f)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,v),this._z=Math.atan2(-s,f)):(this._y=0,this._z=Math.atan2(u,a));break;case"ZYX":this._y=Math.asin(-Kt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,v),this._z=Math.atan2(u,a)):(this._x=0,this._z=Math.atan2(-s,f));break;case"YZX":this._z=Math.asin(Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-h,f),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(l,v));break;case"XZY":this._z=Math.asin(-Kt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(m,f),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-h,v),this._y=0);break;default:vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return z$.makeRotationFromQuaternion(e),this.setFromRotationMatrix(z$,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return j$.setFromEuler(this),this.setFromQuaternion(j$,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mc.DEFAULT_ORDER="XYZ";class V${constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let yLe=0;const H$=new Se,hh=new Ca,dl=new Bt,b_=new Se,Cg=new Se,xLe=new Se,bLe=new Ca,G$=new Se(1,0,0),W$=new Se(0,1,0),$$=new Se(0,0,1),X$={type:"added"},_Le={type:"removed"},ph={type:"childadded",child:null},$P={type:"childremoved",child:null};class Xn extends hc{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yLe++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xn.DEFAULT_UP.clone();const e=new Se,n=new mc,i=new Ca,r=new Se(1,1,1);function a(){i.setFromEuler(n,!1)}function s(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Bt},normalMatrix:{value:new Lt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=Xn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new V$,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return hh.setFromAxisAngle(e,n),this.quaternion.multiply(hh),this}rotateOnWorldAxis(e,n){return hh.setFromAxisAngle(e,n),this.quaternion.premultiply(hh),this}rotateX(e){return this.rotateOnAxis(G$,e)}rotateY(e){return this.rotateOnAxis(W$,e)}rotateZ(e){return this.rotateOnAxis($$,e)}translateOnAxis(e,n){return H$.copy(e).applyQuaternion(this.quaternion),this.position.add(H$.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(G$,e)}translateY(e){return this.translateOnAxis(W$,e)}translateZ(e){return this.translateOnAxis($$,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dl.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?b_.copy(e):b_.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Cg.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dl.lookAt(Cg,b_,this.up):dl.lookAt(b_,Cg,this.up),this.quaternion.setFromRotationMatrix(dl),r&&(dl.extractRotation(r.matrixWorld),hh.setFromRotationMatrix(dl),this.quaternion.premultiply(hh.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(X$),ph.child=e,this.dispatchEvent(ph),ph.child=null):Tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(_Le),$P.child=e,this.dispatchEvent($P),$P.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dl.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dl.multiply(e.parent.matrixWorld)),e.applyMatrix4(dl),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(X$),ph.child=e,this.dispatchEvent(ph),ph.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const s=this.children[i].getObjectByProperty(e,n);if(s!==void 0)return s}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cg,e,xLe),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cg,bLe,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,a=this.matrix.elements;a[12]+=n-a[0]*n-a[4]*i-a[8]*r,a[13]+=i-a[1]*n-a[5]*i-a[9]*r,a[14]+=r-a[2]*n-a[6]*i-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const a=this.children;for(let s=0,l=a.length;s<l;s++)a[s].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(l,u){return l[u.uuid]===void 0&&(l[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const u=l.shapes;if(Array.isArray(u))for(let f=0,h=u.length;f<h;f++){const p=u[f];a(e.shapes,p)}else a(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let u=0,f=this.material.length;u<f;u++)l.push(a(e.materials,this.material[u]));r.material=l}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const u=this.animations[l];r.animations.push(a(e.animations,u))}}if(n){const l=s(e.geometries),u=s(e.materials),f=s(e.textures),h=s(e.images),p=s(e.shapes),m=s(e.skeletons),v=s(e.animations),x=s(e.nodes);l.length>0&&(i.geometries=l),u.length>0&&(i.materials=u),f.length>0&&(i.textures=f),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),m.length>0&&(i.skeletons=m),v.length>0&&(i.animations=v),x.length>0&&(i.nodes=x)}return i.object=r,i;function s(l){const u=[];for(const f in l){const h=l[f];delete h.metadata,u.push(h)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Xn.DEFAULT_UP=new Se(0,1,0),Xn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class gc extends Xn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const SLe={type:"move"};class XP{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Se,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,a=null,s=null;const l=this._targetRay,u=this._grip,f=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(f&&e.hand){s=!0;for(const b of e.hand.values()){const y=n.getJointPose(b,i),_=this._getHandJoint(f,b);y!==null&&(_.matrix.fromArray(y.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=y.radius),_.visible=y!==null}const h=f.joints["index-finger-tip"],p=f.joints["thumb-tip"],m=h.position.distanceTo(p.position),v=.02,x=.005;f.inputState.pinching&&m>v+x?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&m<=v-x&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(a=n.getPose(e.gripSpace,i),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(SLe)))}return l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),f!==null&&(f.visible=s!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new gc;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const q$={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vc={h:0,s:0,l:0},__={h:0,s:0,l:0};function qP(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ct{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=ji){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Yt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=Yt.workingColorSpace){return this.r=e,this.g=n,this.b=i,Yt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=Yt.workingColorSpace){if(e=BP(e,1),n=Kt(n,0,1),i=Kt(i,0,1),n===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+n):i+n-i*n,s=2*i-a;this.r=qP(s,a,e+1/3),this.g=qP(s,a,e),this.b=qP(s,a,e-1/3)}return Yt.colorSpaceToWorking(this,r),this}setStyle(e,n=ji){function i(a){a!==void 0&&parseFloat(a)<1&&vt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=r[1],l=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,n);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:vt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(s===6)return this.setHex(parseInt(a,16),n);vt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=ji){const i=q$[e.toLowerCase()];return i!==void 0?this.setHex(i,n):vt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fl(e.r),this.g=fl(e.g),this.b=fl(e.b),this}copyLinearToSRGB(e){return this.r=uh(e.r),this.g=uh(e.g),this.b=uh(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ji){return Yt.workingToColorSpace(hr.copy(this),e),Math.round(Kt(hr.r*255,0,255))*65536+Math.round(Kt(hr.g*255,0,255))*256+Math.round(Kt(hr.b*255,0,255))}getHexString(e=ji){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Yt.workingColorSpace){Yt.workingToColorSpace(hr.copy(this),n);const i=hr.r,r=hr.g,a=hr.b,s=Math.max(i,r,a),l=Math.min(i,r,a);let u,f;const h=(l+s)/2;if(l===s)u=0,f=0;else{const p=s-l;switch(f=h<=.5?p/(s+l):p/(2-s-l),s){case i:u=(r-a)/p+(r<a?6:0);break;case r:u=(a-i)/p+2;break;case a:u=(i-r)/p+4;break}u/=6}return e.h=u,e.s=f,e.l=h,e}getRGB(e,n=Yt.workingColorSpace){return Yt.workingToColorSpace(hr.copy(this),n),e.r=hr.r,e.g=hr.g,e.b=hr.b,e}getStyle(e=ji){Yt.workingToColorSpace(hr.copy(this),e);const n=hr.r,i=hr.g,r=hr.b;return e!==ji?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(vc),this.setHSL(vc.h+e,vc.s+n,vc.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(vc),e.getHSL(__);const i=Tg(vc.h,__.h,n),r=Tg(vc.s,__.s,n),a=Tg(vc.l,__.l,n);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*n+a[3]*i+a[6]*r,this.g=a[1]*n+a[4]*i+a[7]*r,this.b=a[2]*n+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hr=new Ct;Ct.NAMES=q$;let wLe=class extends Xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mc,this.environmentIntensity=1,this.environmentRotation=new mc,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}};const fo=new Se,hl=new Se,KP=new Se,pl=new Se,mh=new Se,gh=new Se,K$=new Se,YP=new Se,ZP=new Se,QP=new Se,JP=new kn,eO=new kn,tO=new kn;class ho{constructor(e=new Se,n=new Se,i=new Se){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),fo.subVectors(e,n),r.cross(fo);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,n,i,r,a){fo.subVectors(r,n),hl.subVectors(i,n),KP.subVectors(e,n);const s=fo.dot(fo),l=fo.dot(hl),u=fo.dot(KP),f=hl.dot(hl),h=hl.dot(KP),p=s*f-l*l;if(p===0)return a.set(0,0,0),null;const m=1/p,v=(f*u-l*h)*m,x=(s*h-l*u)*m;return a.set(1-v-x,x,v)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,pl)===null?!1:pl.x>=0&&pl.y>=0&&pl.x+pl.y<=1}static getInterpolation(e,n,i,r,a,s,l,u){return this.getBarycoord(e,n,i,r,pl)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(a,pl.x),u.addScaledVector(s,pl.y),u.addScaledVector(l,pl.z),u)}static getInterpolatedAttribute(e,n,i,r,a,s){return JP.setScalar(0),eO.setScalar(0),tO.setScalar(0),JP.fromBufferAttribute(e,n),eO.fromBufferAttribute(e,i),tO.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(JP,a.x),s.addScaledVector(eO,a.y),s.addScaledVector(tO,a.z),s}static isFrontFacing(e,n,i,r){return fo.subVectors(i,n),hl.subVectors(e,n),fo.cross(hl).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fo.subVectors(this.c,this.b),hl.subVectors(this.a,this.b),fo.cross(hl).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ho.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return ho.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,a){return ho.getInterpolation(e,this.a,this.b,this.c,n,i,r,a)}containsPoint(e){return ho.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ho.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,a=this.c;let s,l;mh.subVectors(r,i),gh.subVectors(a,i),YP.subVectors(e,i);const u=mh.dot(YP),f=gh.dot(YP);if(u<=0&&f<=0)return n.copy(i);ZP.subVectors(e,r);const h=mh.dot(ZP),p=gh.dot(ZP);if(h>=0&&p<=h)return n.copy(r);const m=u*p-h*f;if(m<=0&&u>=0&&h<=0&&u-h>0)return s=u/(u-h),n.copy(i).addScaledVector(mh,s);QP.subVectors(e,a);const v=mh.dot(QP),x=gh.dot(QP);if(x>=0&&v<=x)return n.copy(a);const b=v*f-u*x;if(b<=0&&f>=0&&x<=0)return l=f/(f-x),n.copy(i).addScaledVector(gh,l);const y=h*x-v*p;if(y<=0&&p-h>=0&&v-x>=0)return K$.subVectors(a,r),l=(p-h)/(p-h+(v-x)),n.copy(r).addScaledVector(K$,l);const _=1/(y+b+m);return s=b*_,l=m*_,n.copy(i).addScaledVector(mh,s).addScaledVector(gh,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ml{constructor(e=new Se(1/0,1/0,1/0),n=new Se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(po.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(po.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=po.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(n===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,l=a.count;s<l;s++)e.isMesh===!0?e.getVertexPosition(s,po):po.fromBufferAttribute(a,s),po.applyMatrix4(e.matrixWorld),this.expandByPoint(po);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),S_.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),S_.copy(i.boundingBox)),S_.applyMatrix4(e.matrixWorld),this.union(S_)}const r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,po),po.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rg),w_.subVectors(this.max,Rg),vh.subVectors(e.a,Rg),yh.subVectors(e.b,Rg),xh.subVectors(e.c,Rg),yc.subVectors(yh,vh),xc.subVectors(xh,yh),Yu.subVectors(vh,xh);let n=[0,-yc.z,yc.y,0,-xc.z,xc.y,0,-Yu.z,Yu.y,yc.z,0,-yc.x,xc.z,0,-xc.x,Yu.z,0,-Yu.x,-yc.y,yc.x,0,-xc.y,xc.x,0,-Yu.y,Yu.x,0];return!nO(n,vh,yh,xh,w_)||(n=[1,0,0,0,1,0,0,0,1],!nO(n,vh,yh,xh,w_))?!1:(A_.crossVectors(yc,xc),n=[A_.x,A_.y,A_.z],nO(n,vh,yh,xh,w_))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,po).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(po).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gl[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gl[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gl[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gl[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gl[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gl[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gl[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gl[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gl),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const gl=[new Se,new Se,new Se,new Se,new Se,new Se,new Se,new Se],po=new Se,S_=new ml,vh=new Se,yh=new Se,xh=new Se,yc=new Se,xc=new Se,Yu=new Se,Rg=new Se,w_=new Se,A_=new Se,Zu=new Se;function nO(t,e,n,i,r){for(let a=0,s=t.length-3;a<=s;a+=3){Zu.fromArray(t,a);const l=r.x*Math.abs(Zu.x)+r.y*Math.abs(Zu.y)+r.z*Math.abs(Zu.z),u=e.dot(Zu),f=n.dot(Zu),h=i.dot(Zu);if(Math.max(-Math.max(u,f,h),Math.min(u,f,h))>l)return!1}return!0}const hi=new Se,E_=new tn;let ALe=0;class Ra extends hc{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ALe++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=P$,this.updateRanges=[],this.gpuType=Ta,this.version=0,this._normalizationScale=e!==void 0?v_(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)E_.fromBufferAttribute(this,n),E_.applyMatrix3(e),this.setXY(n,E_.x,E_.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)hi.fromBufferAttribute(this,n),hi.applyMatrix3(e),this.setXYZ(n,hi.x,hi.y,hi.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)hi.fromBufferAttribute(this,n),hi.applyMatrix4(e),this.setXYZ(n,hi.x,hi.y,hi.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)hi.fromBufferAttribute(this,n),hi.applyNormalMatrix(e),this.setXYZ(n,hi.x,hi.y,hi.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)hi.fromBufferAttribute(this,n),hi.transformDirection(e),this.setXYZ(n,hi.x,hi.y,hi.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,a){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):FP(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):zP(e,this.array)}}class Y$ extends Ra{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Z$ extends Ra{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class mo extends Ra{constructor(e,n,i){super(new Float32Array(e),n,i)}}const ELe=new ml,Pg=new Se,iO=new Se;class fs{constructor(e=new Se,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):ELe.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pg.subVectors(e,this.center);const n=Pg.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Pg,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(iO.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pg.copy(e.center).add(iO)),this.expandByPoint(Pg.copy(e.center).sub(iO))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let MLe=0;const Pa=new Bt,rO=new Xn,bh=new Se,Zr=new ml,Og=new ml,Vi=new Se;class go extends hc{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:MLe++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(GIe(e)?Z$:Y$)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Lt().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pa.makeRotationFromQuaternion(e),this.applyMatrix4(Pa),this}rotateX(e){return Pa.makeRotationX(e),this.applyMatrix4(Pa),this}rotateY(e){return Pa.makeRotationY(e),this.applyMatrix4(Pa),this}rotateZ(e){return Pa.makeRotationZ(e),this.applyMatrix4(Pa),this}translate(e,n,i){return Pa.makeTranslation(e,n,i),this.applyMatrix4(Pa),this}scale(e,n,i){return Pa.makeScale(e,n,i),this.applyMatrix4(Pa),this}lookAt(e){return rO.lookAt(e),rO.updateMatrix(),this.applyMatrix4(rO.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bh).negate(),this.translate(bh.x,bh.y,bh.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,a=e.length;r<a;r++){const s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new mo(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const a=e[r];n.setXYZ(r,a.x,a.y,a.z||0)}e.length>n.count&&vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ml);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Se(-1/0,-1/0,-1/0),new Se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const a=n[i];Zr.setFromBufferAttribute(a),this.morphTargetsRelative?(Vi.addVectors(this.boundingBox.min,Zr.min),this.boundingBox.expandByPoint(Vi),Vi.addVectors(this.boundingBox.max,Zr.max),this.boundingBox.expandByPoint(Vi)):(this.boundingBox.expandByPoint(Zr.min),this.boundingBox.expandByPoint(Zr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fs);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Se,1/0);return}if(e){const i=this.boundingSphere.center;if(Zr.setFromBufferAttribute(e),n)for(let a=0,s=n.length;a<s;a++){const l=n[a];Og.setFromBufferAttribute(l),this.morphTargetsRelative?(Vi.addVectors(Zr.min,Og.min),Zr.expandByPoint(Vi),Vi.addVectors(Zr.max,Og.max),Zr.expandByPoint(Vi)):(Zr.expandByPoint(Og.min),Zr.expandByPoint(Og.max))}Zr.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Vi.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Vi));if(n)for(let a=0,s=n.length;a<s;a++){const l=n[a],u=this.morphTargetsRelative;for(let f=0,h=l.count;f<h;f++)Vi.fromBufferAttribute(l,f),u&&(bh.fromBufferAttribute(e,f),Vi.add(bh)),r=Math.max(r,i.distanceToSquared(Vi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,a=n.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new Ra(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));const l=[],u=[],f=new Uint8Array(i.count);for(let L=0;L<i.count;L++)l[L]=new Se,u[L]=new Se;const h=new Se,p=new Se,m=new Se,v=new tn,x=new tn,b=new tn,y=new Se,_=new Se;function M(L,I,B){f[L]=f[I]=f[B]=1,h.fromBufferAttribute(i,L),p.fromBufferAttribute(i,I),m.fromBufferAttribute(i,B),v.fromBufferAttribute(a,L),x.fromBufferAttribute(a,I),b.fromBufferAttribute(a,B),p.sub(h),m.sub(h),x.sub(v),b.sub(v);const F=1/(x.x*b.y-b.x*x.y);isFinite(F)&&(y.copy(p).multiplyScalar(b.y).addScaledVector(m,-x.y).multiplyScalar(F),_.copy(m).multiplyScalar(x.x).addScaledVector(p,-b.x).multiplyScalar(F),l[L].add(y),l[I].add(y),l[B].add(y),u[L].add(_),u[I].add(_),u[B].add(_))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let L=0,I=C.length;L<I;++L){const B=C[L],F=B.start,W=B.count;for(let j=F,Y=F+W;j<Y;j+=3)M(e.getX(j+0),e.getX(j+1),e.getX(j+2))}const R=new Se,P=new Se,D=new Se,T=new Se;function O(L){D.fromBufferAttribute(r,L),T.copy(D);const I=l[L];R.copy(I),R.sub(D.multiplyScalar(D.dot(I))).normalize(),P.crossVectors(T,I);const F=P.dot(u[L])<0?-1:1;s.setXYZW(L,R.x,R.y,R.z,F)}for(let L=0,I=i.count;L<I;++L)f[L]&&O(L);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Ra(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let m=0,v=i.count;m<v;m++)i.setXYZ(m,0,0,0);const r=new Se,a=new Se,s=new Se,l=new Se,u=new Se,f=new Se,h=new Se,p=new Se;if(e)for(let m=0,v=e.count;m<v;m+=3){const x=e.getX(m+0),b=e.getX(m+1),y=e.getX(m+2);r.fromBufferAttribute(n,x),a.fromBufferAttribute(n,b),s.fromBufferAttribute(n,y),h.subVectors(s,a),p.subVectors(r,a),h.cross(p),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,y),l.add(h),u.add(h),f.add(h),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(b,u.x,u.y,u.z),i.setXYZ(y,f.x,f.y,f.z)}else for(let m=0,v=n.count;m<v;m+=3)r.fromBufferAttribute(n,m+0),a.fromBufferAttribute(n,m+1),s.fromBufferAttribute(n,m+2),h.subVectors(s,a),p.subVectors(r,a),h.cross(p),i.setXYZ(m+0,h.x,h.y,h.z),i.setXYZ(m+1,h.x,h.y,h.z),i.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Vi.fromBufferAttribute(e,n),Vi.normalize(),e.setXYZ(n,Vi.x,Vi.y,Vi.z)}toNonIndexed(){function e(l,u){const f=l.array,h=l.itemSize,p=l.normalized,m=new f.constructor(u.length*h);let v=0,x=0;for(let b=0,y=u.length;b<y;b++){l.isInterleavedBufferAttribute?v=u[b]*l.data.stride+l.offset:v=u[b]*h;for(let _=0;_<h;_++)m[x++]=f[v++]}return new Ra(m,h,p)}if(this.index===null)return vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new go,i=this.index.array,r=this.attributes;for(const l in r){const u=r[l],f=e(u,i);n.setAttribute(l,f)}const a=this.morphAttributes;for(const l in a){const u=[],f=a[l];for(let h=0,p=f.length;h<p;h++){const m=f[h],v=e(m,i);u.push(v)}n.morphAttributes[l]=u}n.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let l=0,u=s.length;l<u;l++){const f=s[l];n.addGroup(f.start,f.count,f.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const u=this.parameters;for(const f in u)u[f]!==void 0&&(e[f]=u[f]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const u in i){const f=i[u];e.data.attributes[u]=f.toJSON(e.data)}const r={};let a=!1;for(const u in this.morphAttributes){const f=this.morphAttributes[u],h=[];for(let p=0,m=f.length;p<m;p++){const v=f[p];h.push(v.toJSON(e.data))}h.length>0&&(r[u]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const f in r){const h=r[f];this.setAttribute(f,h.clone(n))}const a=e.morphAttributes;for(const f in a){const h=[],p=a[f];for(let m=0,v=p.length;m<v;m++)h.push(p[m].clone(n));this.morphAttributes[f]=h}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let f=0,h=s.length;f<h;f++){const p=s[f];this.addGroup(p.start,p.count,p.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class TLe{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=P$,this.updateRanges=[],this.version=0,this.uuid=cs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=Q$(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[n]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=Q$(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Q$(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=cs()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}const Sr=new Se;class aO{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?v_(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)Sr.fromBufferAttribute(this,n),Sr.applyMatrix4(e),this.setXYZ(n,Sr.x,Sr.y,Sr.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Sr.fromBufferAttribute(this,n),Sr.applyNormalMatrix(e),this.setXYZ(n,Sr.x,Sr.y,Sr.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Sr.fromBufferAttribute(this,n),Sr.transformDirection(e),this.setXYZ(n,Sr.x,Sr.y,Sr.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){g_("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[r+a])}return new Ra(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new aO(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){g_("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):FP(e,this.data.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):zP(e,this.data.array)}}const oO=new Se,CLe=new Se,RLe=new Lt;class bc{constructor(e=new Se(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=oO.subVectors(i,n).cross(CLe.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(oO),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:n.copy(e.start).addScaledVector(r,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||RLe.getNormalMatrix(e),r=this.coplanarPoint(oO).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let PLe=0;class ds extends hc{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:PLe++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=vg,this.side=cl,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=o$,this.blendDst=s$,this.blendEquation=nh,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=yg,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=BIe,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=UP,this.stencilZFail=UP,this.stencilZPass=UP,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){vt(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){vt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){const s=[];for(const l in a){const u=a[l];delete u.metadata,s.push(u)}return s}if(n){const a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new bc().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new tn().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tn().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const vl=new Se,sO=new Se,M_=new Se,T_=new Se;class C_{constructor(e=new Se,n=new Se(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vl)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=vl.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(vl.copy(this.origin).addScaledVector(this.direction,n),vl.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){sO.copy(e).add(n).multiplyScalar(.5),M_.copy(n).sub(e).normalize(),T_.copy(this.origin).sub(sO);const a=e.distanceTo(n)*.5,s=-this.direction.dot(M_),l=T_.dot(this.direction),u=-T_.dot(M_),f=T_.lengthSq(),h=Math.abs(1-s*s);let p,m,v,x;if(h>0)if(p=s*u-l,m=s*l-u,x=a*h,p>=0)if(m>=-x)if(m<=x){const b=1/h;p*=b,m*=b,v=p*(p+s*m+2*l)+m*(s*p+m+2*u)+f}else m=a,p=Math.max(0,-(s*m+l)),v=-p*p+m*(m+2*u)+f;else m=-a,p=Math.max(0,-(s*m+l)),v=-p*p+m*(m+2*u)+f;else m<=-x?(p=Math.max(0,-(-s*a+l)),m=p>0?-a:Math.min(Math.max(-a,-u),a),v=-p*p+m*(m+2*u)+f):m<=x?(p=0,m=Math.min(Math.max(-a,-u),a),v=m*(m+2*u)+f):(p=Math.max(0,-(s*a+l)),m=p>0?a:Math.min(Math.max(-a,-u),a),v=-p*p+m*(m+2*u)+f);else m=s>0?-a:a,p=Math.max(0,-(s*m+l)),v=-p*p+m*(m+2*u)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(sO).addScaledVector(M_,m),v}intersectSphere(e,n){if(e.radius<0)return null;vl.subVectors(e.center,this.origin);const i=vl.dot(this.direction),r=vl.dot(vl)-i*i,a=e.radius*e.radius;if(r>a)return null;const s=Math.sqrt(a-r),l=i-s,u=i+s;return u<0?null:l<0?this.at(u,n):this.at(l,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,a,s,l,u;const f=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,m=this.origin;return f>=0?(i=(e.min.x-m.x)*f,r=(e.max.x-m.x)*f):(i=(e.max.x-m.x)*f,r=(e.min.x-m.x)*f),h>=0?(a=(e.min.y-m.y)*h,s=(e.max.y-m.y)*h):(a=(e.max.y-m.y)*h,s=(e.min.y-m.y)*h),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),p>=0?(l=(e.min.z-m.z)*p,u=(e.max.z-m.z)*p):(l=(e.max.z-m.z)*p,u=(e.min.z-m.z)*p),i>u||l>r)||((l>i||i!==i)&&(i=l),(u<r||r!==r)&&(r=u),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,vl)!==null}intersectTriangle(e,n,i,r,a){const s=this.origin,l=this.direction,u=l.x,f=l.y,h=l.z,p=e.x-s.x,m=e.y-s.y,v=e.z-s.z,x=n.x-s.x,b=n.y-s.y,y=n.z-s.z,_=i.x-s.x,M=i.y-s.y,C=i.z-s.z,R=Math.abs(u),P=Math.abs(f),D=Math.abs(h);let T,O,L,I,B,F,W,j,Y,H,K,Z;if(R>=P&&R>=D?(L=u,F=p,Y=x,Z=_,u>=0?(T=f,O=h,I=m,B=v,W=b,j=y,H=M,K=C):(T=h,O=f,I=v,B=m,W=y,j=b,H=C,K=M)):P>=D?(L=f,F=m,Y=b,Z=M,f>=0?(T=h,O=u,I=v,B=p,W=y,j=x,H=C,K=_):(T=u,O=h,I=p,B=v,W=x,j=y,H=_,K=C)):(L=h,F=v,Y=y,Z=C,h>=0?(T=u,O=f,I=p,B=m,W=x,j=b,H=_,K=M):(T=f,O=u,I=m,B=p,W=b,j=x,H=M,K=_)),L===0)return null;const Q=T/L,$=O/L,re=1/L,xe=I-Q*F,we=B-$*F,U=W-Q*Y,X=j-$*Y,J=H-Q*Z,ie=K-$*Z,ce=J*X-ie*U,oe=xe*ie-we*J,me=U*we-X*xe;if(r){if(ce<0||oe<0||me<0)return null}else if((ce<0||oe<0||me<0)&&(ce>0||oe>0||me>0))return null;const ue=ce+oe+me;if(ue===0)return null;const te=re*(ce*F+oe*Y+me*Z);return(ue>0?te<0:te>0)?null:this.at(te/ue,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _h extends ds{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mc,this.combine=l$,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const J$=new Bt,Qu=new C_,R_=new fs,eX=new Se,P_=new Se,O_=new Se,D_=new Se,lO=new Se,N_=new Se,tX=new Se,I_=new Se;class kr extends Xn{constructor(e=new go,n=new _h){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const l=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(a&&l){N_.set(0,0,0);for(let u=0,f=a.length;u<f;u++){const h=l[u],p=a[u];h!==0&&(lO.fromBufferAttribute(p,e),s?N_.addScaledVector(lO,h):N_.addScaledVector(lO.sub(n),h))}n.add(N_)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),R_.copy(i.boundingSphere),R_.applyMatrix4(a),Qu.copy(e.ray).recast(e.near),!(R_.containsPoint(Qu.origin)===!1&&(Qu.intersectSphere(R_,eX)===null||Qu.origin.distanceToSquared(eX)>(e.far-e.near)**2))&&(J$.copy(a).invert(),Qu.copy(e.ray).applyMatrix4(J$),!(i.boundingBox!==null&&Qu.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Qu)))}_computeIntersections(e,n,i){let r;const a=this.geometry,s=this.material,l=a.index,u=a.attributes.position,f=a.attributes.uv,h=a.attributes.uv1,p=a.attributes.normal,m=a.groups,v=a.drawRange;if(l!==null)if(Array.isArray(s))for(let x=0,b=m.length;x<b;x++){const y=m[x],_=s[y.materialIndex],M=Math.max(y.start,v.start),C=Math.min(l.count,Math.min(y.start+y.count,v.start+v.count));for(let R=M,P=C;R<P;R+=3){const D=l.getX(R),T=l.getX(R+1),O=l.getX(R+2);r=L_(this,_,e,i,f,h,p,D,T,O),r&&(r.faceIndex=Math.floor(R/3),r.face.materialIndex=y.materialIndex,n.push(r))}}else{const x=Math.max(0,v.start),b=Math.min(l.count,v.start+v.count);for(let y=x,_=b;y<_;y+=3){const M=l.getX(y),C=l.getX(y+1),R=l.getX(y+2);r=L_(this,s,e,i,f,h,p,M,C,R),r&&(r.faceIndex=Math.floor(y/3),n.push(r))}}else if(u!==void 0)if(Array.isArray(s))for(let x=0,b=m.length;x<b;x++){const y=m[x],_=s[y.materialIndex],M=Math.max(y.start,v.start),C=Math.min(u.count,Math.min(y.start+y.count,v.start+v.count));for(let R=M,P=C;R<P;R+=3){const D=R,T=R+1,O=R+2;r=L_(this,_,e,i,f,h,p,D,T,O),r&&(r.faceIndex=Math.floor(R/3),r.face.materialIndex=y.materialIndex,n.push(r))}}else{const x=Math.max(0,v.start),b=Math.min(u.count,v.start+v.count);for(let y=x,_=b;y<_;y+=3){const M=y,C=y+1,R=y+2;r=L_(this,s,e,i,f,h,p,M,C,R),r&&(r.faceIndex=Math.floor(y/3),n.push(r))}}}}function OLe(t,e,n,i,r,a,s,l){let u;if(e.side===Lr?u=i.intersectTriangle(s,a,r,!0,l):u=i.intersectTriangle(r,a,s,e.side===cl,l),u===null)return null;I_.copy(l),I_.applyMatrix4(t.matrixWorld);const f=n.ray.origin.distanceTo(I_);return f<n.near||f>n.far?null:{distance:f,point:I_.clone(),object:t}}function L_(t,e,n,i,r,a,s,l,u,f){t.getVertexPosition(l,P_),t.getVertexPosition(u,O_),t.getVertexPosition(f,D_);const h=OLe(t,e,n,i,P_,O_,D_,tX);if(h){const p=new Se;ho.getBarycoord(tX,P_,O_,D_,p),r&&(h.uv=ho.getInterpolatedAttribute(r,l,u,f,p,new tn)),a&&(h.uv1=ho.getInterpolatedAttribute(a,l,u,f,p,new tn)),s&&(h.normal=ho.getInterpolatedAttribute(s,l,u,f,p,new Se),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const m={a:l,b:u,c:f,normal:new Se,materialIndex:0};ho.getNormal(P_,O_,D_,m.normal),h.face=m,h.barycoord=p}return h}const Dg=new kn,nX=new kn,iX=new kn,DLe=new kn,rX=new Bt,k_=new Se,cO=new fs,aX=new Bt,uO=new C_;class NLe extends kr{constructor(e,n){super(e,n),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=m$,this.bindMatrix=new Bt,this.bindMatrixInverse=new Bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ml),this.boundingBox.makeEmpty();const n=e.getAttribute("position");for(let i=0;i<n.count;i++)this.getVertexPosition(i,k_),this.boundingBox.expandByPoint(k_)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fs),this.boundingSphere.makeEmpty();const n=e.getAttribute("position");for(let i=0;i<n.count;i++)this.getVertexPosition(i,k_),this.boundingSphere.expandByPoint(k_)}copy(e,n){return super.copy(e,n),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,n){const i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cO.copy(this.boundingSphere),cO.applyMatrix4(r),e.ray.intersectsSphere(cO)!==!1&&(aX.copy(r).invert(),uO.copy(e.ray).applyMatrix4(aX),!(this.boundingBox!==null&&uO.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,n,uO)))}getVertexPosition(e,n){return super.getVertexPosition(e,n),this.applyBoneTransform(e,n),n}bind(e,n){this.skeleton=e,n===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),n=this.matrixWorld),this.bindMatrix.copy(n),this.bindMatrixInverse.copy(n).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new kn,n=this.geometry.attributes.skinWeight;for(let i=0,r=n.count;i<r;i++){e.fromBufferAttribute(n,i);const a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),n.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===m$?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===OIe?this.bindMatrixInverse.copy(this.bindMatrix).invert():vt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,n){const i=this.skeleton,r=this.geometry;nX.fromBufferAttribute(r.attributes.skinIndex,e),iX.fromBufferAttribute(r.attributes.skinWeight,e),n.isVector4?(Dg.copy(n),n.set(0,0,0,0)):(Dg.set(n.x,n.y,n.z,1),n.set(0,0,0)),Dg.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){const s=iX.getComponent(a);if(s!==0){const l=nX.getComponent(a);rX.multiplyMatrices(i.bones[l].matrixWorld,i.boneInverses[l]),n.addScaledVector(DLe.copy(Dg).applyMatrix4(rX),s)}}return n.isVector4&&(n.w=Dg.w),n.applyMatrix4(this.bindMatrixInverse)}}class oX extends Xn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class fO extends Oi{constructor(e=null,n=1,i=1,r,a,s,l,u,f=Pi,h=Pi,p,m){super(null,s,l,u,f,h,r,a,p,m),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const sX=new Bt,ILe=new Bt;class dO{constructor(e=[],n=[]){this.uuid=cs(),this.bones=e.slice(0),this.boneInverses=n,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,n=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),n.length===0)this.calculateInverses();else if(e.length!==n.length){vt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Bt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,n=this.bones.length;e<n;e++){const i=new Bt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,n=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let a=0,s=e.length;a<s;a++){const l=e[a]?e[a].matrixWorld:ILe;sX.multiplyMatrices(l,n[a]),sX.toArray(i,a*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new dO(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const n=new Float32Array(e*e*4);n.set(this.boneMatrices);const i=new fO(n,e,e,lo,Ta);return i.needsUpdate=!0,this.boneMatrices=n,this.boneTexture=i,this}getBoneByName(e){for(let n=0,i=this.bones.length;n<i;n++){const r=this.bones[n];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,n){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){const a=e.bones[i];let s=n[a];s===void 0&&(vt("Skeleton: No bone found with UUID:",a),s=new oX),this.bones.push(s),this.boneInverses.push(new Bt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const n=this.bones,i=this.boneInverses;for(let r=0,a=n.length;r<a;r++){const s=n[r];e.bones.push(s.uuid);const l=i[r];e.boneInverses.push(l.toArray())}return e}}class U_ extends Ra{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Sh=new Bt,lX=new Bt,B_=[],cX=new ml,LLe=new Bt,Ng=new kr,Ig=new fs;class kLe extends kr{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new U_(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,LLe)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new ml),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Sh),cX.copy(e.boundingBox).applyMatrix4(Sh),this.boundingBox.union(cX)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new fs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Sh),Ig.copy(e.boundingSphere).applyMatrix4(Sh),this.boundingSphere.union(Ig)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,s=e*a+1;for(let l=0;l<i.length;l++)i[l]=r[s+l]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Ng.geometry=this.geometry,Ng.material=this.material,Ng.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ig.copy(this.boundingSphere),Ig.applyMatrix4(i),e.ray.intersectsSphere(Ig)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Sh),lX.multiplyMatrices(i,Sh),Ng.matrixWorld=lX,Ng.raycast(e,B_);for(let s=0,l=B_.length;s<l;s++){const u=B_[s];u.instanceId=a,u.object=this,n.push(u)}B_.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new U_(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new fO(new Float32Array(r*this.count),r,this.count,JR,Ta));const a=this.morphTexture.source.data.data;let s=0;for(let f=0;f<i.length;f++)s+=i[f];const l=this.geometry.morphTargetsRelative?1:1-s,u=r*e;return a[u]=l,a.set(i,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ju=new fs,ULe=new tn(.5,.5),F_=new Se;class Lg{constructor(e=new bc,n=new bc,i=new bc,r=new bc,a=new bc,s=new bc){this.planes=[e,n,i,r,a,s]}set(e,n,i,r,a,s){const l=this.planes;return l[0].copy(e),l[1].copy(n),l[2].copy(i),l[3].copy(r),l[4].copy(a),l[5].copy(s),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=co,i=!1){const r=this.planes,a=e.elements,s=a[0],l=a[1],u=a[2],f=a[3],h=a[4],p=a[5],m=a[6],v=a[7],x=a[8],b=a[9],y=a[10],_=a[11],M=a[12],C=a[13],R=a[14],P=a[15];if(r[0].setComponents(f-s,v-h,_-x,P-M).normalize(),r[1].setComponents(f+s,v+h,_+x,P+M).normalize(),r[2].setComponents(f+l,v+p,_+b,P+C).normalize(),r[3].setComponents(f-l,v-p,_-b,P-C).normalize(),i)r[4].setComponents(u,m,y,R).normalize(),r[5].setComponents(f-u,v-m,_-y,P-R).normalize();else if(r[4].setComponents(f-u,v-m,_-y,P-R).normalize(),n===co)r[5].setComponents(f+u,v+m,_+y,P+R).normalize();else if(n===Ag)r[5].setComponents(u,m,y,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ju.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ju.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ju)}intersectsSprite(e){Ju.center.set(0,0,0);const n=ULe.distanceTo(e.center);return Ju.radius=.7071067811865476+n,Ju.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ju)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(F_.x=r.normal.x>0?e.max.x:e.min.x,F_.y=r.normal.y>0?e.max.y:e.min.y,F_.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(F_)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const uX=new Bt;class hO{constructor(){this.coordinateSystem=co,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const a=n[r];uX.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[r]===void 0&&(i[r]=new Lg),i[r].setFromProjectionMatrix(uX,a.coordinateSystem,a.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Lg),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new hO().copy(this)}}class fX extends ds{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const z_=new Se,j_=new Se,dX=new Bt,kg=new C_,V_=new fs,pO=new Se,hX=new Se;class mO extends Xn{constructor(e=new go,n=new fX){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,a=n.count;r<a;r++)z_.fromBufferAttribute(n,r-1),j_.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=z_.distanceTo(j_);e.setAttribute("lineDistance",new mo(i,1))}else vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),V_.copy(i.boundingSphere),V_.applyMatrix4(r),V_.radius+=a,e.ray.intersectsSphere(V_)===!1)return;dX.copy(r).invert(),kg.copy(e.ray).applyMatrix4(dX);const l=a/((this.scale.x+this.scale.y+this.scale.z)/3),u=l*l,f=this.isLineSegments?2:1,h=i.index,m=i.attributes.position;if(h!==null){const v=Math.max(0,s.start),x=Math.min(h.count,s.start+s.count);for(let b=v,y=x-1;b<y;b+=f){const _=h.getX(b),M=h.getX(b+1),C=H_(this,e,kg,u,_,M,b);C&&n.push(C)}if(this.isLineLoop){const b=h.getX(x-1),y=h.getX(v),_=H_(this,e,kg,u,b,y,x-1);_&&n.push(_)}}else{const v=Math.max(0,s.start),x=Math.min(m.count,s.start+s.count);for(let b=v,y=x-1;b<y;b+=f){const _=H_(this,e,kg,u,b,b+1,b);_&&n.push(_)}if(this.isLineLoop){const b=H_(this,e,kg,u,x-1,v,x-1);b&&n.push(b)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const l=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}}function H_(t,e,n,i,r,a,s){const l=t.geometry.attributes.position;if(z_.fromBufferAttribute(l,r),j_.fromBufferAttribute(l,a),n.distanceSqToSegment(z_,j_,pO,hX)>i)return;pO.applyMatrix4(t.matrixWorld);const f=e.ray.origin.distanceTo(pO);if(!(f<e.near||f>e.far))return{distance:f,point:hX.clone().applyMatrix4(t.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:t}}const pX=new Se,mX=new Se;class BLe extends mO{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,a=n.count;r<a;r+=2)pX.fromBufferAttribute(n,r),mX.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+pX.distanceTo(mX);e.setAttribute("lineDistance",new mo(i,1))}else vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class FLe extends mO{constructor(e,n){super(e,n),this.isLineLoop=!0,this.type="LineLoop"}}class gX extends ds{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const vX=new Bt,gO=new C_,G_=new fs,W_=new Se;class zLe extends Xn{constructor(e=new go,n=new gX){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),G_.copy(i.boundingSphere),G_.applyMatrix4(r),G_.radius+=a,e.ray.intersectsSphere(G_)===!1)return;vX.copy(r).invert(),gO.copy(e.ray).applyMatrix4(vX);const l=a/((this.scale.x+this.scale.y+this.scale.z)/3),u=l*l,f=i.index,p=i.attributes.position;if(f!==null){const m=Math.max(0,s.start),v=Math.min(f.count,s.start+s.count);for(let x=m,b=v;x<b;x++){const y=f.getX(x);W_.fromBufferAttribute(p,y),yX(W_,y,u,r,e,n,this)}}else{const m=Math.max(0,s.start),v=Math.min(p.count,s.start+s.count);for(let x=m,b=v;x<b;x++)W_.fromBufferAttribute(p,x),yX(W_,x,u,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const l=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}}function yX(t,e,n,i,r,a,s){const l=gO.distanceSqToPoint(t);if(l<n){const u=new Se;gO.closestPointToPoint(t,u),u.applyMatrix4(i);const f=r.ray.origin.distanceTo(u);if(f<r.near||f>r.far)return;a.push({distance:f,distanceToRay:Math.sqrt(l),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}class xX extends Oi{constructor(e=[],n=ih,i,r,a,s,l,u,f,h){super(e,n,i,r,a,s,l,u,f,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class wh extends Oi{constructor(e,n,i=ss,r,a,s,l=Pi,u=Pi,f,h=uc,p=1){if(h!==uc&&h!==fc)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const m={width:e,height:n,depth:p};super(m,r,a,s,l,u,h,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new HP(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class bX extends wh{constructor(e,n=ss,i=ih,r,a,s=Pi,l=Pi,u,f=uc){const h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,n,i,r,a,s,l,u,f),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class _X extends Oi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ug extends go{constructor(e=1,n=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};const l=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);const u=[],f=[],h=[],p=[];let m=0,v=0;x("z","y","x",-1,-1,i,n,e,s,a,0),x("z","y","x",1,-1,i,n,-e,s,a,1),x("x","z","y",1,1,e,i,n,r,s,2),x("x","z","y",1,-1,e,i,-n,r,s,3),x("x","y","z",1,-1,e,n,i,r,a,4),x("x","y","z",-1,-1,e,n,-i,r,a,5),this.setIndex(u),this.setAttribute("position",new mo(f,3)),this.setAttribute("normal",new mo(h,3)),this.setAttribute("uv",new mo(p,2));function x(b,y,_,M,C,R,P,D,T,O,L){const I=R/T,B=P/O,F=R/2,W=P/2,j=D/2,Y=T+1,H=O+1;let K=0,Z=0;const Q=new Se;for(let $=0;$<H;$++){const re=$*B-W;for(let xe=0;xe<Y;xe++){const we=xe*I-F;Q[b]=we*M,Q[y]=re*C,Q[_]=j,f.push(Q.x,Q.y,Q.z),Q[b]=0,Q[y]=0,Q[_]=D>0?1:-1,h.push(Q.x,Q.y,Q.z),p.push(xe/T),p.push(1-$/O),K+=1}}for(let $=0;$<O;$++)for(let re=0;re<T;re++){const xe=m+re+Y*$,we=m+re+Y*($+1),U=m+(re+1)+Y*($+1),X=m+(re+1)+Y*$;u.push(xe,we,X),u.push(we,U,X),Z+=6}l.addGroup(v,Z,L),v+=Z,m+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ug(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class $_ extends go{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const a=e/2,s=n/2,l=Math.floor(i),u=Math.floor(r),f=l+1,h=u+1,p=e/l,m=n/u,v=[],x=[],b=[],y=[];for(let _=0;_<h;_++){const M=_*m-s;for(let C=0;C<f;C++){const R=C*p-a;x.push(R,-M,0),b.push(0,0,1),y.push(C/l),y.push(1-_/u)}}for(let _=0;_<u;_++)for(let M=0;M<l;M++){const C=M+f*_,R=M+f*(_+1),P=M+1+f*(_+1),D=M+1+f*_;v.push(C,R,D),v.push(R,P,D)}this.setIndex(v),this.setAttribute("position",new mo(x,3)),this.setAttribute("normal",new mo(b,3)),this.setAttribute("uv",new mo(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $_(e.width,e.height,e.widthSegments,e.heightSegments)}}function Ah(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(SX(r))r.isRenderTargetTexture?(vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(SX(r[0])){const a=[];for(let s=0,l=r.length;s<l;s++)a[s]=r[s].clone();e[n][i]=a}else e[n][i]=r.slice();else e[n][i]=r}}return e}function wr(t){const e={};for(let n=0;n<t.length;n++){const i=Ah(t[n]);for(const r in i)e[r]=i[r]}return e}function SX(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function jLe(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function wX(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Yt.workingColorSpace}const VLe={clone:Ah,merge:wr};var HLe=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,GLe=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ef extends ds{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=HLe,this.fragmentShader=GLe,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ah(e.uniforms),this.uniformsGroups=jLe(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?n.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?n.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?n.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?n.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?n.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?n.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?n.uniforms[r]={type:"m4",value:s.toArray()}:n.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Ct().setHex(r.value);break;case"v2":this.uniforms[i].value=new tn().fromArray(r.value);break;case"v3":this.uniforms[i].value=new Se().fromArray(r.value);break;case"v4":this.uniforms[i].value=new kn().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Lt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Bt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class WLe extends ef{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vO extends ds{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kP,this.normalScale=new tn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mc,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qr extends vO{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tn(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return lh('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){lh('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class $Le extends ds{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kIe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class XLe extends ds{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function _c(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Bg(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}function qLe(t){function e(r,a){return t[r]-t[a]}const n=t.length,i=new Array(n);for(let r=0;r!==n;++r)i[r]=r;return i.sort(e),i}function AX(t,e,n){const i=t.length,r=new t.constructor(i);for(let a=0,s=0;s!==i;++a){const l=n[a]*e;for(let u=0;u!==e;++u)r[s++]=t[l+u]}return r}function KLe(t,e,n,i){let r=1,a=t[0];for(;a!==void 0&&a[i]===void 0;)a=t[r++];if(a===void 0)return;let s=a[i];if(s!==void 0)if(Array.isArray(s))do s=a[i],s!==void 0&&(e.push(a.time),n.push(...s)),a=t[r++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[i],s!==void 0&&(e.push(a.time),s.toArray(n,n.length)),a=t[r++];while(a!==void 0);else do s=a[i],s!==void 0&&(e.push(a.time),n.push(s)),a=t[r++];while(a!==void 0)}class Eh{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const n=this.parameterPositions;let i=this._cachedIndex,r=n[i],a=n[i-1];e:{t:{let s;n:{i:if(!(e<r)){for(let l=i+2;;){if(r===void 0){if(e<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(a=r,r=n[++i],e<r)break t}s=n.length;break n}if(!(e>=a)){const l=n[1];e<l&&(i=2,a=l);for(let u=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===u)break;if(r=a,a=n[--i-1],e>=a)break t}s=i,i=0;break n}break e}for(;i<s;){const l=i+s>>>1;e<n[l]?s=l:i=l+1}if(r=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)n[s]=i[a+s];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class YLe extends Eh{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oh,endingEnd:oh}}intervalChanged_(e,n,i){const r=this.parameterPositions;let a=e-2,s=e+1,l=r[a],u=r[s];if(l===void 0)switch(this.getSettings_().endingStart){case sh:a=e,l=2*n-i;break;case p_:a=r.length-2,l=n+r[a]-r[a+1];break;default:a=e,l=i}if(u===void 0)switch(this.getSettings_().endingEnd){case sh:s=e,u=2*i-n;break;case p_:s=1,u=i+r[1]-r[0];break;default:s=e-1,u=n}const f=(i-n)*.5,h=this.valueSize;this._weightPrev=f/(n-l),this._weightNext=f/(u-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,n,i,r){const a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,u=e*l,f=u-l,h=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,v=this._weightNext,x=(i-n)/(r-n),b=x*x,y=b*x,_=-m*y+2*m*b-m*x,M=(1+m)*y+(-1.5-2*m)*b+(-.5+m)*x+1,C=(-1-v)*y+(1.5+v)*b+.5*x,R=v*y-v*b;for(let P=0;P!==l;++P)a[P]=_*s[h+P]+M*s[f+P]+C*s[u+P]+R*s[p+P];return a}}class EX extends Eh{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){const a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,u=e*l,f=u-l,h=(i-n)/(r-n),p=1-h;for(let m=0;m!==l;++m)a[m]=s[f+m]*p+s[u+m]*h;return a}}class ZLe extends Eh{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class QLe extends Eh{interpolate_(e,n,i,r){const a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,u=e*l,f=u-l,h=this.inTangents,p=this.outTangents;if(!h||!p){const x=(i-n)/(r-n),b=1-x;for(let y=0;y!==l;++y)a[y]=s[f+y]*b+s[u+y]*x;return a}const m=l*2,v=e-1;for(let x=0;x!==l;++x){const b=s[f+x],y=s[u+x],_=v*m+x*2,M=p[_],C=p[_+1],R=e*m+x*2,P=h[R],D=h[R+1],T=e3e(i,n,M,P,r);a[x]=MX(T,b,C,D,y)}return a}}function MX(t,e,n,i,r){const a=1-t;return a*a*a*e+3*a*a*t*n+3*a*t*t*i+t*t*t*r}function JLe(t,e,n,i,r){const a=1-t;return 3*a*a*(n-e)+6*a*t*(i-n)+3*t*t*(r-i)}function e3e(t,e,n,i,r){let a=(t-e)/(r-e);for(let s=0;s<8;s++){const l=MX(a,e,n,i,r)-t;if(Math.abs(l)<1e-10)break;const u=JLe(a,e,n,i,r);if(Math.abs(u)<1e-10)break;a=Math.max(0,Math.min(1,a-l/u))}return a}class vo{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_c(n,this.TimeBufferType),this.values=_c(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const n=e.constructor;let i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:_c(e.times,Array),values:_c(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Bg(e.settings)&&(i.settings={inTangents:_c(e.settings.inTangents,Array),outTangents:_c(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ZLe(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new EX(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new YLe(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const n=new QLe(this.times,this.values,this.getValueSize(),e);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(e){let n;switch(e){case Sg:n=this.InterpolantFactoryMethodDiscrete;break;case wg:n=this.InterpolantFactoryMethodLinear;break;case NP:n=this.InterpolantFactoryMethodSmooth;break;case E$:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return vt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sg;case this.InterpolantFactoryMethodLinear:return wg;case this.InterpolantFactoryMethodSmooth:return NP;case this.InterpolantFactoryMethodBezier:return E$}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e;Bg(this.settings)&&(TX(this.settings.inTangents,e),TX(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e;Bg(this.settings)&&(CX(this.settings.inTangents,e),CX(this.settings.outTangents,e))}return this}trim(e,n){const i=this.times,r=i.length;let a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>n;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);const l=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*l,s*l)}return this}validate(){let e=!0;const n=this.getValueSize();n-Math.floor(n)!==0&&(Tt("KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,r=this.values,a=i.length;a===0&&(Tt("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let l=0;l!==a;l++){const u=i[l];if(typeof u=="number"&&isNaN(u)){Tt("KeyframeTrack: Time is not a valid number.",this,l,u),e=!1;break}if(s!==null&&s>u){Tt("KeyframeTrack: Out of order keys.",this,l,u,s),e=!1;break}s=u}if(r!==void 0&&WIe(r))for(let l=0,u=r.length;l!==u;++l){const f=r[l];if(isNaN(f)){Tt("KeyframeTrack: Value is not a valid number.",this,l,f),e=!1;break}}return e}optimize(){const e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===NP,a=e.length-1;let s=1;for(let l=1;l<a;++l){let u=!1;const f=e[l],h=e[l+1];if(f!==h&&(l!==1||f!==e[0]))if(r)u=!0;else{const p=l*i,m=p-i,v=p+i;for(let x=0;x!==i;++x){const b=n[p+x];if(b!==n[m+x]||b!==n[v+x]){u=!0;break}}}if(u){if(l!==s){e[s]=e[l];const p=l*i,m=s*i;for(let v=0;v!==i;++v)n[m+v]=n[p+v]}++s}}if(a>0){e[s]=e[a];for(let l=a*i,u=s*i,f=0;f!==i;++f)n[u+f]=n[l+f];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=n.slice(0,s*i)):(this.times=e,this.values=n),this}clone(){const e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,Bg(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}}function TX(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function CX(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}vo.prototype.ValueTypeName="",vo.prototype.TimeBufferType=Float32Array,vo.prototype.ValueBufferType=Float32Array,vo.prototype.DefaultInterpolation=wg;class Mh extends vo{constructor(e,n,i){super(e,n,i)}}Mh.prototype.ValueTypeName="bool",Mh.prototype.ValueBufferType=Array,Mh.prototype.DefaultInterpolation=Sg,Mh.prototype.InterpolantFactoryMethodLinear=void 0,Mh.prototype.InterpolantFactoryMethodSmooth=void 0;class RX extends vo{constructor(e,n,i,r){super(e,n,i,r)}}RX.prototype.ValueTypeName="color";class Fg extends vo{constructor(e,n,i,r){super(e,n,i,r)}}Fg.prototype.ValueTypeName="number";class t3e extends Eh{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){const a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,u=(i-n)/(r-n);let f=e*l;for(let h=f+l;f!==h;f+=4)Ca.slerpFlat(a,0,s,f-l,s,f,u);return a}}class zg extends vo{constructor(e,n,i,r){super(e,n,i,r)}InterpolantFactoryMethodLinear(e){return new t3e(this.times,this.values,this.getValueSize(),e)}}zg.prototype.ValueTypeName="quaternion",zg.prototype.InterpolantFactoryMethodSmooth=void 0;class Th extends vo{constructor(e,n,i){super(e,n,i)}}Th.prototype.ValueTypeName="string",Th.prototype.ValueBufferType=Array,Th.prototype.DefaultInterpolation=Sg,Th.prototype.InterpolantFactoryMethodLinear=void 0,Th.prototype.InterpolantFactoryMethodSmooth=void 0;class X_ extends vo{constructor(e,n,i,r){super(e,n,i,r)}}X_.prototype.ValueTypeName="vector";class yO{constructor(e="",n=-1,i=[],r=IP){this.name=e,this.tracks=i,this.duration=n,this.blendMode=r,this.uuid=cs(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const n=[],i=e.tracks,r=1/(e.fps||1);for(let s=0,l=i.length;s!==l;++s)n.push(i3e(i[s]).scale(r));const a=new this(e.name,e.duration,n,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){const n=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:n,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,s=i.length;a!==s;++a)n.push(vo.toJSON(i[a]));return r}static CreateFromMorphTargetSequence(e,n,i,r){const a=n.length,s=[];for(let l=0;l<a;l++){let u=[],f=[];u.push((l+a-1)%a,l,(l+1)%a),f.push(0,1,0);const h=qLe(u);u=AX(u,1,h),f=AX(f,1,h),!r&&u[0]===0&&(u.push(a),f.push(f[0])),s.push(new Fg(".morphTargetInfluences["+n[l].name+"]",u,f).scale(1/i))}return new this(e,-1,s)}static findByName(e,n){let i=e;if(!Array.isArray(e)){const r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===n)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,n,i){const r={},a=/^([\w-]*?)([\d]+)$/;for(let l=0,u=e.length;l<u;l++){const f=e[l],h=f.name.match(a);if(h&&h.length>1){const p=h[1];let m=r[p];m||(r[p]=m=[]),m.push(f)}}const s=[];for(const l in r)s.push(this.CreateFromMorphTargetSequence(l,r[l],n,i));return s}resetDuration(){const e=this.tracks;let n=0;for(let i=0,r=e.length;i!==r;++i){const a=this.tracks[i];n=Math.max(n,a.times[a.times.length-1])}return this.duration=n,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let n=0;n<this.tracks.length;n++)e=e&&this.tracks[n].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());const n=new this.constructor(this.name,this.duration,e,this.blendMode);return n.userData=JSON.parse(JSON.stringify(this.userData)),n}toJSON(){return this.constructor.toJSON(this)}}function n3e(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fg;case"vector":case"vector2":case"vector3":case"vector4":return X_;case"color":return RX;case"quaternion":return zg;case"bool":case"boolean":return Mh;case"string":return Th}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}function i3e(t){if(t.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=n3e(t.type);if(t.times===void 0){const i=[],r=[];KLe(t.keys,i,r,"value"),t.times=i,t.values=r}let n;return e.parse!==void 0?n=e.parse(t):n=new e(t.name,t.times,t.values,t.interpolation),Bg(t.settings)&&(n.settings={inTangents:_c(t.settings.inTangents,Float32Array),outTangents:_c(t.settings.outTangents,Float32Array)}),n}const yl={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(PX(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!PX(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function PX(t){try{const e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class r3e{constructor(e,n,i){const r=this;let a=!1,s=0,l=0,u;const f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,s,l),a=!0},this.itemEnd=function(h){s++,r.onProgress!==void 0&&r.onProgress(h,s,l),s===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),u?u(h):h},this.setURLModifier=function(h){return u=h,this},this.addHandler=function(h,p){return f.push(h,p),this},this.removeHandler=function(h){const p=f.indexOf(h);return p!==-1&&f.splice(p,2),this},this.getHandler=function(h){for(let p=0,m=f.length;p<m;p+=2){const v=f[p],x=f[p+1];if(v.global&&(v.lastIndex=0),v.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const a3e=new r3e;class Ch{constructor(e){this.manager=e!==void 0?e:a3e,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){const i=this;return new Promise(function(r,a){i.load(e,r,n,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Ch.DEFAULT_MATERIAL_NAME="__DEFAULT";const xl={};class o3e extends Error{constructor(e,n){super(e),this.response=n}}class OX extends Ch{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,n,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=yl.get(`file:${e}`);if(a!==void 0){this.manager.itemStart(e),setTimeout(()=>{n&&n(a),this.manager.itemEnd(e)},0);return}if(xl[e]!==void 0){xl[e].push({onLoad:n,onProgress:i,onError:r});return}xl[e]=[],xl[e].push({onLoad:n,onProgress:i,onError:r});const s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,u=this.responseType;fetch(s).then(f=>{if(f.status===200||f.status===0){if(f.status===0&&vt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||f.body===void 0||f.body.getReader===void 0)return f;const h=xl[e],p=f.body.getReader(),m=f.headers.get("X-File-Size")||f.headers.get("Content-Length"),v=m?parseInt(m):0,x=v!==0;let b=0;const y=new ReadableStream({start(_){M();function M(){p.read().then(({done:C,value:R})=>{if(C)_.close();else{b+=R.byteLength;const P=new ProgressEvent("progress",{lengthComputable:x,loaded:b,total:v});for(let D=0,T=h.length;D<T;D++){const O=h[D];O.onProgress&&O.onProgress(P)}_.enqueue(R),M()}},C=>{_.error(C)})}}});return new Response(y)}else throw new o3e(`fetch for "${f.url}" responded with ${f.status}: ${f.statusText}`,f)}).then(f=>{switch(u){case"arraybuffer":return f.arrayBuffer();case"blob":return f.blob();case"document":return f.text().then(h=>new DOMParser().parseFromString(h,l));case"json":return f.json();default:if(l==="")return f.text();{const p=/charset="?([^;"\s]*)"?/i.exec(l),m=p&&p[1]?p[1].toLowerCase():void 0,v=new TextDecoder(m);return f.arrayBuffer().then(x=>v.decode(x))}}}).then(f=>{yl.add(`file:${e}`,f);const h=xl[e];delete xl[e];for(let p=0,m=h.length;p<m;p++){const v=h[p];v.onLoad&&v.onLoad(f)}}).catch(f=>{const h=xl[e];if(h===void 0)throw this.manager.itemError(e),f;delete xl[e];for(let p=0,m=h.length;p<m;p++){const v=h[p];v.onError&&v.onError(f)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Rh=new WeakMap;class s3e extends Ch{constructor(e){super(e)}load(e,n,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,s=yl.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){n&&n(s),a.manager.itemEnd(e)},0);else{let p=Rh.get(s);p===void 0&&(p=[],Rh.set(s,p)),p.push({onLoad:n,onError:r})}return s}const l=Eg("img");function u(){h(),n&&n(this);const p=Rh.get(this)||[];for(let m=0;m<p.length;m++){const v=p[m];v.onLoad&&v.onLoad(this)}Rh.delete(this),a.manager.itemEnd(e)}function f(p){h(),r&&r(p),yl.remove(`image:${e}`);const m=Rh.get(this)||[];for(let v=0;v<m.length;v++){const x=m[v];x.onError&&x.onError(p)}Rh.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){l.removeEventListener("load",u,!1),l.removeEventListener("error",f,!1)}return l.addEventListener("load",u,!1),l.addEventListener("error",f,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),yl.add(`image:${e}`,l),a.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}}class DX extends Ch{constructor(e){super(e)}load(e,n,i,r){const a=new Oi,s=new s3e(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(l){a.image=l,a.needsUpdate=!0,n!==void 0&&n(a)},i,r),a}}class xO extends Xn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}const bO=new Bt,NX=new Se,IX=new Se;class _O{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tn(512,512),this.mapType=qr,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lg,this._frameExtents=new tn(1,1),this._viewportCount=1,this._viewports=[new kn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;NX.setFromMatrixPosition(e.matrixWorld),n.position.copy(NX),IX.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(IX),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){bO.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(bO,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,s=r?r.z/a.x:1,l=r?r.w/a.y:1,u=r?r.x/a.x:0,f=r?r.y/a.y:0;e.coordinateSystem===Ag||e.reversedDepth?n.set(.5*s,0,0,.5*s+u,0,.5*l,0,.5*l+f,0,0,1,0,0,0,0,1):n.set(.5*s,0,0,.5*s+u,0,.5*l,0,.5*l+f,0,0,.5,.5,0,0,0,1),n.multiply(bO)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const q_=new Se,K_=new Ca,hs=new Se;class LX extends Xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=co,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(q_,K_,hs),hs.x===1&&hs.y===1&&hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(q_,K_,hs.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(q_,K_,hs),hs.x===1&&hs.y===1&&hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(q_,K_,hs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Sc=new Se,kX=new tn,UX=new tn;class Jr extends LX{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=ch*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Mg*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ch*2*Math.atan(Math.tan(Mg*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Sc.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sc.x,Sc.y).multiplyScalar(-e/Sc.z),Sc.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Sc.x,Sc.y).multiplyScalar(-e/Sc.z)}getViewSize(e,n){return this.getViewBounds(e,kX,UX),n.subVectors(UX,kX)}setViewOffset(e,n,i,r,a,s){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Mg*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,a=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const u=s.fullWidth,f=s.fullHeight;a+=s.offsetX*r/u,n-=s.offsetY*i/f,r*=s.width/u,i*=s.height/f}const l=this.filmOffset;l!==0&&(a+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class l3e extends _O{constructor(){super(new Jr(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const n=this.camera,i=ch*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||n.far;(i!==n.fov||r!==n.aspect||a!==n.far)&&(n.fov=i,n.aspect=r,n.far=a,n.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class c3e extends xO{constructor(e,n,i=0,r=Math.PI/3,a=0,s=2){super(e,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.target=new Xn,this.distance=i,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new l3e}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(e).uuid),n.object.shadow=this.shadow.toJSON(),n}}class u3e extends _O{constructor(){super(new Jr(90,1,.5,500)),this.isPointLightShadow=!0}}class f3e extends xO{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new u3e}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Y_ extends LX{constructor(e=-1,n=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=i-e,s=i+e,l=r+n,u=r-n;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=f*this.view.offsetX,s=a+f*this.view.width,l-=h*this.view.offsetY,u=l-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,l,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class d3e extends _O{constructor(){super(new Y_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class BX extends xO{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.target=new Xn,this.shadow=new d3e}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}class jg{static extractUrlBase(e){const n=e.lastIndexOf("/");return n===-1?"./":e.slice(0,n+1)}static resolveURL(e,n){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(n)&&/^\//.test(e)&&(n=n.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:n+e)}}const SO=new WeakMap;class h3e extends Ch{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&vt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&vt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,n,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,s=yl.get(`image-bitmap:${e}`);if(s!==void 0){if(a.manager.itemStart(e),s.then){s.then(f=>{SO.has(s)===!0?(r&&r(SO.get(s)),a.manager.itemError(e),a.manager.itemEnd(e)):(n&&n(f),a.manager.itemEnd(e))});return}setTimeout(function(){n&&n(s),a.manager.itemEnd(e)},0);return}const l={};l.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",l.headers=this.requestHeader,l.priority=this.priority,l.cache=this.cache,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const u=fetch(e,l).then(function(f){return f.blob()}).then(function(f){return createImageBitmap(f,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(f){return yl.add(`image-bitmap:${e}`,f),n&&n(f),a.manager.itemEnd(e),f}).catch(function(f){r&&r(f),SO.set(u,f),yl.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});yl.add(`image-bitmap:${e}`,u),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ph=-90,Oh=1;class wO extends Xn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Jr(Ph,Oh,e,n);r.layers=this.layers,this.add(r);const a=new Jr(Ph,Oh,e,n);a.layers=this.layers,this.add(a);const s=new Jr(Ph,Oh,e,n);s.layers=this.layers,this.add(s);const l=new Jr(Ph,Oh,e,n);l.layers=this.layers,this.add(l);const u=new Jr(Ph,Oh,e,n);u.layers=this.layers,this.add(u);const f=new Jr(Ph,Oh,e,n);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,a,s,l,u]=n;for(const f of n)this.remove(f);if(e===co)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Ag)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const f of n)this.add(f),f.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,l,u,f,h]=this.children,p=e.getRenderTarget(),m=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,1,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,2,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,3,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),e.setRenderTarget(i,4,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(p,m,v),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class p3e extends Jr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class m3e{constructor(e,n,i){this.binding=e,this.valueSize=i;let r,a,s;switch(n){case"quaternion":r=this._slerp,a=this._slerpAdditive,s=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":r=this._select,a=this._select,s=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:r=this._lerp,a=this._lerpAdditive,s=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=a,this._setIdentity=s,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,n){const i=this.buffer,r=this.valueSize,a=e*r+r;let s=this.cumulativeWeight;if(s===0){for(let l=0;l!==r;++l)i[a+l]=i[l];s=n}else{s+=n;const l=n/s;this._mixBufferRegion(i,a,0,l,r)}this.cumulativeWeight=s}accumulateAdditive(e){const n=this.buffer,i=this.valueSize,r=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(n,r,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){const n=this.valueSize,i=this.buffer,r=e*n+n,a=this.cumulativeWeight,s=this.cumulativeWeightAdditive,l=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,a<1){const u=n*this._origIndex;this._mixBufferRegion(i,r,u,1-a,n)}s>0&&this._mixBufferRegionAdditive(i,r,this._addIndex*n,1,n);for(let u=n,f=n+n;u!==f;++u)if(i[u]!==i[u+n]){l.setValue(i,r);break}}saveOriginalState(){const e=this.binding,n=this.buffer,i=this.valueSize,r=i*this._origIndex;e.getValue(n,r);for(let a=i,s=r;a!==s;++a)n[a]=n[r+a%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,n=e+this.valueSize;for(let i=e;i<n;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,n=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[n+i]=this.buffer[e+i]}_select(e,n,i,r,a){if(r>=.5)for(let s=0;s!==a;++s)e[n+s]=e[i+s]}_slerp(e,n,i,r){Ca.slerpFlat(e,n,e,n,e,i,r)}_slerpAdditive(e,n,i,r,a){const s=this._workIndex*a;Ca.multiplyQuaternionsFlat(e,s,e,n,e,i),Ca.slerpFlat(e,n,e,n,e,s,r)}_lerp(e,n,i,r,a){const s=1-r;for(let l=0;l!==a;++l){const u=n+l;e[u]=e[u]*s+e[i+l]*r}}_lerpAdditive(e,n,i,r,a){for(let s=0;s!==a;++s){const l=n+s;e[l]=e[l]+e[i+s]*r}}}const AO="\\[\\]\\.:\\/",g3e=new RegExp("["+AO+"]","g"),EO="[^"+AO+"]",v3e="[^"+AO.replace("\\.","")+"]",y3e=/((?:WC+[\/:])*)/.source.replace("WC",EO),x3e=/(WCOD+)?/.source.replace("WCOD",v3e),b3e=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",EO),_3e=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",EO),S3e=new RegExp("^"+y3e+x3e+b3e+_3e+"$"),w3e=["material","materials","bones","map"];class A3e{constructor(e,n,i){const r=i||yn.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();const i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){const i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,n)}bind(){const e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){const e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}}class yn{constructor(e,n,i){this.path=n,this.parsedPath=i||yn.parseTrackName(n),this.node=yn.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new yn.Composite(e,n,i):new yn(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(g3e,"")}static parseTrackName(e){const n=S3e.exec(e);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const a=i.nodeName.substring(r+1);w3e.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){const i=function(a){for(let s=0;s<a.length;s++){const l=a[s];if(l.name===n||l.uuid===n)return l;const u=i(l.children);if(u)return u}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){const i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){const i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){const i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){const i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node;const n=this.parsedPath,i=n.objectName,r=n.propertyName;let a=n.propertyIndex;if(e||(e=yn.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=n.objectIndex;switch(i){case"materials":if(!e.material){Tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===f){f=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(f!==void 0){if(e[f]===void 0){Tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}const s=e[r];if(s===void 0){const f=n.nodeName;Tt("PropertyBinding: Trying to update property for track: "+f+"."+r+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}u=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(u=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}yn.Composite=A3e,yn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yn.prototype.GetterByBindingType=[yn.prototype._getValue_direct,yn.prototype._getValue_array,yn.prototype._getValue_arrayElement,yn.prototype._getValue_toArray],yn.prototype.SetterByBindingTypeAndVersioning=[[yn.prototype._setValue_direct,yn.prototype._setValue_direct_setNeedsUpdate,yn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_array,yn.prototype._setValue_array_setNeedsUpdate,yn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_arrayElement,yn.prototype._setValue_arrayElement_setNeedsUpdate,yn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_fromArray,yn.prototype._setValue_fromArray_setNeedsUpdate,yn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class E3e{constructor(e,n,i=null,r=n.blendMode){this._mixer=e,this._clip=n,this._localRoot=i,this.blendMode=r;const a=n.tracks,s=a.length,l=new Array(s),u={endingStart:oh,endingEnd:oh};for(let f=0;f!==s;++f){const h=a[f].createInterpolant(null);l[f]=h,h.settings=u}this._interpolantSettings=u,this._interpolants=l,this._propertyBindings=new Array(s),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=DIe,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,n){return this.loop=e,this.repetitions=n,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,n,i=!1){if(e.fadeOut(n),this.fadeIn(n),i===!0){const r=this._clip.duration,a=e._clip.duration,s=a/r,l=r/a;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,s,n),this.warp(l,1,n)}return this}crossFadeTo(e,n,i=!1){return e.crossFadeFrom(this,n,i)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,n,i){const r=this._mixer,a=r.time,s=this.timeScale;let l=this._timeScaleInterpolant;l===null&&(l=r._lendControlInterpolant(),this._timeScaleInterpolant=l);const u=l.parameterPositions,f=l.sampleValues;return u[0]=a,u[1]=a+i,f[0]=e/s,f[1]=n/s,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,n,i,r){if(!this.enabled){this._updateWeight(e);return}const a=this._startTime;if(a!==null){const u=(e-a)*i;u<0||i===0?n=0:(this._startTime=null,n=i*u)}n*=this._updateTimeScale(e);const s=this._updateTime(n),l=this._updateWeight(e);if(l>0){const u=this._interpolants,f=this._propertyBindings;switch(this.blendMode){case IIe:for(let h=0,p=u.length;h!==p;++h)u[h].evaluate(s),f[h].accumulateAdditive(l);break;case IP:default:for(let h=0,p=u.length;h!==p;++h)u[h].evaluate(s),f[h].accumulate(r,l)}}}_updateWeight(e){let n=0;if(this.enabled){n=this.weight;const i=this._weightInterpolant;if(i!==null){const r=i.evaluate(e)[0];n*=r,e>i.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=n,n}_updateTimeScale(e){let n=0;if(!this.paused){n=this.timeScale;const i=this._timeScaleInterpolant;if(i!==null){const r=i.evaluate(e)[0];n*=r,e>i.parameterPositions[1]&&(n===0?this.paused=!0:(this._restoreTimeScale!==null&&(n=this._restoreTimeScale),this.timeScale=n),this.stopWarping())}}return this._effectiveTimeScale=n,n}_updateTime(e){const n=this._clip.duration,i=this.loop;let r=this.time+e,a=this._loopCount;const s=i===NIe;if(e===0)return a===-1?r:s&&(a&1)===1?n-r:r;if(i===A$){a===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=n)r=n;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(a===-1&&(e>=0?(a=0,this._setEndings(!0,this.repetitions===0,s)):this._setEndings(this.repetitions===0,!0,s)),r>=n||r<0){const l=Math.floor(r/n);r-=n*l,a+=Math.abs(l);const u=this.repetitions-a;if(u<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?n:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(u===1){const f=e<0;this._setEndings(f,!f,s)}else this._setEndings(!1,!1,s);this._loopCount=a,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:l})}}else this._loopCount=a,this.time=r;if(s&&(a&1)===1)return n-r}return r}_setEndings(e,n,i){const r=this._interpolantSettings;i?(r.endingStart=sh,r.endingEnd=sh):(e?r.endingStart=this.zeroSlopeAtStart?sh:oh:r.endingStart=p_,n?r.endingEnd=this.zeroSlopeAtEnd?sh:oh:r.endingEnd=p_)}_scheduleFading(e,n,i){const r=this._mixer,a=r.time;let s=this._weightInterpolant;s===null&&(s=r._lendControlInterpolant(),this._weightInterpolant=s);const l=s.parameterPositions,u=s.sampleValues;return l[0]=a,u[0]=n,l[1]=a+e,u[1]=i,this}}const M3e=new Float32Array(1);class T3e extends hc{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,n){const i=e._localRoot||this._root,r=e._clip.tracks,a=r.length,s=e._propertyBindings,l=e._interpolants,u=i.uuid,f=this._bindingsByRootAndName;let h=f[u];h===void 0&&(h={},f[u]=h);for(let p=0;p!==a;++p){const m=r[p],v=m.name;let x=h[v];if(x!==void 0)++x.referenceCount,s[p]=x;else{if(x=s[p],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,u,v));continue}const b=n&&n._propertyBindings[p].binding.parsedPath;x=new m3e(yn.create(i,v,b),m.ValueTypeName,m.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,u,v),s[p]=x}l[p].resultBuffer=x.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const i=(e._localRoot||this._root).uuid,r=e._clip.uuid,a=this._actionsByClip[r];this._bindAction(e,a&&a.knownActions[0]),this._addInactiveAction(e,r,i)}const n=e._propertyBindings;for(let i=0,r=n.length;i!==r;++i){const a=n[i];a.useCount++===0&&(this._lendBinding(a),a.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const n=e._propertyBindings;for(let i=0,r=n.length;i!==r;++i){const a=n[i];--a.useCount===0&&(a.restoreOriginalState(),this._takeBackBinding(a))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const n=e._cacheIndex;return n!==null&&n<this._nActiveActions}_addInactiveAction(e,n,i){const r=this._actions,a=this._actionsByClip;let s=a[n];if(s===void 0)s={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,a[n]=s;else{const l=s.knownActions;e._byClipCacheIndex=l.length,l.push(e)}e._cacheIndex=r.length,r.push(e),s.actionByRoot[i]=e}_removeInactiveAction(e){const n=this._actions,i=n[n.length-1],r=e._cacheIndex;i._cacheIndex=r,n[r]=i,n.pop(),e._cacheIndex=null;const a=e._clip.uuid,s=this._actionsByClip,l=s[a],u=l.knownActions,f=u[u.length-1],h=e._byClipCacheIndex;f._byClipCacheIndex=h,u[h]=f,u.pop(),e._byClipCacheIndex=null;const p=l.actionByRoot,m=(e._localRoot||this._root).uuid;delete p[m],u.length===0&&delete s[a],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const n=e._propertyBindings;for(let i=0,r=n.length;i!==r;++i){const a=n[i];--a.referenceCount===0&&this._removeInactiveBinding(a)}}_lendAction(e){const n=this._actions,i=e._cacheIndex,r=this._nActiveActions++,a=n[r];e._cacheIndex=r,n[r]=e,a._cacheIndex=i,n[i]=a}_takeBackAction(e){const n=this._actions,i=e._cacheIndex,r=--this._nActiveActions,a=n[r];e._cacheIndex=r,n[r]=e,a._cacheIndex=i,n[i]=a}_addInactiveBinding(e,n,i){const r=this._bindingsByRootAndName,a=this._bindings;let s=r[n];s===void 0&&(s={},r[n]=s),s[i]=e,e._cacheIndex=a.length,a.push(e)}_removeInactiveBinding(e){const n=this._bindings,i=e.binding,r=i.rootNode.uuid,a=i.path,s=this._bindingsByRootAndName,l=s[r],u=n[n.length-1],f=e._cacheIndex;u._cacheIndex=f,n[f]=u,n.pop(),delete l[a],Object.keys(l).length===0&&delete s[r]}_lendBinding(e){const n=this._bindings,i=e._cacheIndex,r=this._nActiveBindings++,a=n[r];e._cacheIndex=r,n[r]=e,a._cacheIndex=i,n[i]=a}_takeBackBinding(e){const n=this._bindings,i=e._cacheIndex,r=--this._nActiveBindings,a=n[r];e._cacheIndex=r,n[r]=e,a._cacheIndex=i,n[i]=a}_lendControlInterpolant(){const e=this._controlInterpolants,n=this._nActiveControlInterpolants++;let i=e[n];return i===void 0&&(i=new EX(new Float32Array(2),new Float32Array(2),1,M3e),i.__cacheIndex=n,e[n]=i),i}_takeBackControlInterpolant(e){const n=this._controlInterpolants,i=e.__cacheIndex,r=--this._nActiveControlInterpolants,a=n[r];e.__cacheIndex=r,n[r]=e,a.__cacheIndex=i,n[i]=a}clipAction(e,n,i){const r=n||this._root,a=r.uuid;let s=typeof e=="string"?yO.findByName(r,e):e;const l=s!==null?s.uuid:e,u=this._actionsByClip[l];let f=null;if(i===void 0&&(s!==null?i=s.blendMode:i=IP),u!==void 0){const p=u.actionByRoot[a];if(p!==void 0&&p.blendMode===i)return p;f=u.knownActions[0],s===null&&(s=f._clip)}if(s===null)return null;const h=new E3e(this,s,n,i);return this._bindAction(h,f),this._addInactiveAction(h,l,a),h}existingAction(e,n){const i=n||this._root,r=i.uuid,a=typeof e=="string"?yO.findByName(i,e):e,s=a?a.uuid:e,l=this._actionsByClip[s];return l!==void 0&&l.actionByRoot[r]||null}stopAllAction(){const e=this._actions,n=this._nActiveActions;for(let i=n-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;const n=this._actions,i=this._nActiveActions,r=this.time+=e,a=Math.sign(e),s=this._accuIndex^=1;for(let f=0;f!==i;++f)n[f]._update(r,e,a,s);const l=this._bindings,u=this._nActiveBindings;for(let f=0;f!==u;++f)l[f].apply(s);return this}setTime(e){this.time=0;for(let n=0;n<this._actions.length;n++)this._actions[n].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const n=this._actions,i=e.uuid,r=this._actionsByClip,a=r[i];if(a!==void 0){const s=a.knownActions;for(let l=0,u=s.length;l!==u;++l){const f=s[l];this._deactivateAction(f);const h=f._cacheIndex,p=n[n.length-1];f._cacheIndex=null,f._byClipCacheIndex=null,p._cacheIndex=h,n[h]=p,n.pop(),this._removeInactiveBindingsForAction(f)}delete r[i]}}uncacheRoot(e){const n=e.uuid,i=this._actionsByClip;for(const s in i){const l=i[s].actionByRoot,u=l[n];u!==void 0&&(this._deactivateAction(u),this._removeInactiveAction(u))}const r=this._bindingsByRootAndName,a=r[n];if(a!==void 0)for(const s in a){const l=a[s];l.restoreOriginalState(),this._removeInactiveBinding(l)}}uncacheAction(e,n){const i=this.existingAction(e,n);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}}function FX(t,e,n,i){const r=C3e(i);switch(n){case S$:return t*e;case JR:return t*e/r.components*r.byteLength;case eP:return t*e/r.components*r.byteLength;case Ku:return t*e*2/r.components*r.byteLength;case tP:return t*e*2/r.components*r.byteLength;case w$:return t*e*3/r.components*r.byteLength;case lo:return t*e*4/r.components*r.byteLength;case nP:return t*e*4/r.components*r.byteLength;case l_:case c_:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case u_:case f_:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case rP:case oP:return Math.max(t,16)*Math.max(e,8)/4;case iP:case aP:return Math.max(t,8)*Math.max(e,8)/2;case sP:case lP:case uP:case fP:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case cP:case d_:case dP:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case hP:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case pP:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case mP:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case gP:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case vP:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case yP:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case xP:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case bP:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case _P:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case SP:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case wP:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case AP:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case EP:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case MP:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case TP:case CP:case RP:return Math.ceil(t/4)*Math.ceil(e/4)*16;case PP:case OP:return Math.ceil(t/4)*Math.ceil(e/4)*8;case h_:case DP:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function C3e(t){switch(t){case qr:case y$:return{byteLength:1,components:1};case _g:case x$:case ls:return{byteLength:2,components:1};case ZR:case QR:return{byteLength:2,components:4};case ss:case YR:case Ta:return{byteLength:4,components:1};case b$:case _$:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zR}})),typeof window<"u"&&(window.__THREE__?vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zR);function zX(){let t=null,e=!1,n=null,i=null;function r(a,s){i=t.requestAnimationFrame(r),n(a,s)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){n=a},setContext:function(a){t=a}}}function R3e(t){const e=new WeakMap;function n(l,u){const f=l.array,h=l.usage,p=f.byteLength,m=t.createBuffer();t.bindBuffer(u,m),t.bufferData(u,f,h),l.onUploadCallback();let v;if(f instanceof Float32Array)v=t.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)v=t.HALF_FLOAT;else if(f instanceof Uint16Array)l.isFloat16BufferAttribute?v=t.HALF_FLOAT:v=t.UNSIGNED_SHORT;else if(f instanceof Int16Array)v=t.SHORT;else if(f instanceof Uint32Array)v=t.UNSIGNED_INT;else if(f instanceof Int32Array)v=t.INT;else if(f instanceof Int8Array)v=t.BYTE;else if(f instanceof Uint8Array)v=t.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)v=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:m,type:v,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,u,f){const h=u.array,p=u.updateRanges;if(t.bindBuffer(f,l),p.length===0)t.bufferSubData(f,0,h);else{p.sort((v,x)=>v.start-x.start);let m=0;for(let v=1;v<p.length;v++){const x=p[m],b=p[v];b.start<=x.start+x.count+1?x.count=Math.max(x.count,b.start+b.count-x.start):(++m,p[m]=b)}p.length=m+1;for(let v=0,x=p.length;v<x;v++){const b=p[v];t.bufferSubData(f,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const u=e.get(l);u&&(t.deleteBuffer(u.buffer),e.delete(l))}function s(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const f=e.get(l);if(f===void 0)e.set(l,n(l,u));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,u),f.version=l.version}}return{get:r,remove:a,update:s}}var P3e=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O3e=`#ifdef USE_ALPHAHASH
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
#endif`,D3e=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N3e=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I3e=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L3e=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k3e=`#ifdef USE_AOMAP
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
#endif`,U3e=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B3e=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,F3e=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z3e=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j3e=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V3e=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H3e=`#ifdef USE_IRIDESCENCE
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
#endif`,G3e=`#ifdef USE_BUMPMAP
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
#endif`,W3e=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$3e=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X3e=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,q3e=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K3e=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Y3e=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Z3e=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Q3e=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,J3e=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,eke=`vec3 transformedNormal = objectNormal;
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
#endif`,tke=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nke=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ike=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rke=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ake="gl_FragColor = linearToOutputTexel( gl_FragColor );",oke=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ske=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,lke=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cke=`#ifdef USE_ENVMAP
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
#endif`,uke=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fke=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dke=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hke=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pke=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mke=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gke=`#ifdef USE_GRADIENTMAP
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
}`,vke=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yke=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xke=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bke=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,_ke=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ske=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wke=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ake=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Eke=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mke=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Tke=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cke=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Rke=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Pke=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Oke=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Dke=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nke=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ike=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lke=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kke=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uke=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bke=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fke=`#if defined( USE_POINTS_UV )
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
#endif`,zke=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jke=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vke=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hke=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gke=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wke=`#ifdef USE_MORPHTARGETS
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
#endif`,$ke=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xke=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,qke=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Kke=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yke=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zke=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qke=`#ifdef USE_NORMALMAP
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
#endif`,Jke=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eUe=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tUe=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nUe=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iUe=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rUe=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,aUe=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,oUe=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sUe=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lUe=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cUe=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uUe=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fUe=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,dUe=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,hUe=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,pUe=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,mUe=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gUe=`#ifdef USE_SKINNING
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
#endif`,vUe=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yUe=`#ifdef USE_SKINNING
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
#endif`,xUe=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bUe=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_Ue=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,SUe=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wUe=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,AUe=`#ifdef USE_TRANSMISSION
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
#endif`,EUe=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,MUe=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,TUe=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,CUe=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gt={alphahash_fragment:P3e,alphahash_pars_fragment:O3e,alphamap_fragment:D3e,alphamap_pars_fragment:N3e,alphatest_fragment:I3e,alphatest_pars_fragment:L3e,aomap_fragment:k3e,aomap_pars_fragment:U3e,batching_pars_vertex:B3e,batching_vertex:F3e,begin_vertex:z3e,beginnormal_vertex:j3e,bsdfs:V3e,iridescence_fragment:H3e,bumpmap_pars_fragment:G3e,clipping_planes_fragment:W3e,clipping_planes_pars_fragment:$3e,clipping_planes_pars_vertex:X3e,clipping_planes_vertex:q3e,color_fragment:K3e,color_pars_fragment:Y3e,color_pars_vertex:Z3e,color_vertex:Q3e,common:J3e,defaultnormal_vertex:eke,displacementmap_pars_vertex:tke,displacementmap_vertex:nke,emissivemap_fragment:ike,emissivemap_pars_fragment:rke,colorspace_fragment:ake,colorspace_pars_fragment:oke,envmap_fragment:ske,envmap_common_pars_fragment:lke,envmap_pars_fragment:cke,envmap_pars_vertex:uke,envmap_physical_pars_fragment:_ke,envmap_vertex:fke,fog_vertex:dke,fog_pars_vertex:hke,fog_fragment:pke,fog_pars_fragment:mke,gradientmap_pars_fragment:gke,lightmap_pars_fragment:vke,lights_lambert_fragment:yke,lights_lambert_pars_fragment:xke,lights_pars_begin:bke,lights_toon_fragment:Ske,lights_toon_pars_fragment:wke,lights_phong_fragment:Ake,lights_phong_pars_fragment:Eke,lights_physical_fragment:Mke,lights_physical_pars_fragment:Tke,lights_fragment_begin:Cke,lights_fragment_maps:Rke,lights_fragment_end:Pke,lightprobes_pars_fragment:Oke,logdepthbuf_fragment:Dke,logdepthbuf_pars_fragment:Nke,logdepthbuf_pars_vertex:Ike,logdepthbuf_vertex:Lke,map_fragment:kke,map_pars_fragment:Uke,map_particle_fragment:Bke,map_particle_pars_fragment:Fke,metalnessmap_fragment:zke,metalnessmap_pars_fragment:jke,morphinstance_vertex:Vke,morphcolor_vertex:Hke,morphnormal_vertex:Gke,morphtarget_pars_vertex:Wke,morphtarget_vertex:$ke,normal_fragment_begin:Xke,normal_fragment_maps:qke,normal_pars_fragment:Kke,normal_pars_vertex:Yke,normal_vertex:Zke,normalmap_pars_fragment:Qke,clearcoat_normal_fragment_begin:Jke,clearcoat_normal_fragment_maps:eUe,clearcoat_pars_fragment:tUe,iridescence_pars_fragment:nUe,opaque_fragment:iUe,packing:rUe,premultiplied_alpha_fragment:aUe,project_vertex:oUe,dithering_fragment:sUe,dithering_pars_fragment:lUe,roughnessmap_fragment:cUe,roughnessmap_pars_fragment:uUe,shadowmap_pars_fragment:fUe,shadowmap_pars_vertex:dUe,shadowmap_vertex:hUe,shadowmask_pars_fragment:pUe,skinbase_vertex:mUe,skinning_pars_vertex:gUe,skinning_vertex:vUe,skinnormal_vertex:yUe,specularmap_fragment:xUe,specularmap_pars_fragment:bUe,tonemapping_fragment:_Ue,tonemapping_pars_fragment:SUe,transmission_fragment:wUe,transmission_pars_fragment:AUe,uv_pars_fragment:EUe,uv_pars_vertex:MUe,uv_vertex:TUe,worldpos_vertex:CUe,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},it={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new tn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new tn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},ps={basic:{uniforms:wr([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:wr([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:wr([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:wr([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:wr([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:wr([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:wr([it.points,it.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:wr([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:wr([it.common,it.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:wr([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:wr([it.sprite,it.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:wr([it.common,it.displacementmap,{referencePosition:{value:new Se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:wr([it.lights,it.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};ps.physical={uniforms:wr([ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new tn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new tn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new tn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const Z_={r:0,b:0,g:0},RUe=new Bt,jX=new Lt;jX.set(-1,0,0,0,1,0,0,0,1);function PUe(t,e,n,i,r,a){const s=new Ct(0);let l=r===!0?0:1,u,f,h=null,p=0,m=null;function v(M){let C=M.isScene===!0?M.background:null;if(C&&C.isTexture){const R=M.backgroundBlurriness>0;C=e.get(C,R)}return C}function x(M){let C=!1;const R=v(M);R===null?y(s,l):R&&R.isColor&&(y(R,1),C=!0);const P=t.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(t.autoClear||C)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function b(M,C){const R=v(C);R&&R.isCubeTexture?(f===void 0&&(f=new kr(new Ug(1,1,1),new ef({name:"BackgroundCubeMaterial",uniforms:Ah(ps.backgroundCube.uniforms),vertexShader:ps.backgroundCube.vertexShader,fragmentShader:ps.backgroundCube.fragmentShader,side:Lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(P,D,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=R,f.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(RUe.makeRotationFromEuler(C.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(jX),f.material.toneMapped=Yt.getTransfer(R.colorSpace)!==bn,(h!==R||p!==R.version||m!==t.toneMapping)&&(f.material.needsUpdate=!0,h=R,p=R.version,m=t.toneMapping),f.layers.enableAll(),M.unshift(f,f.geometry,f.material,0,0,null)):R&&R.isTexture&&(u===void 0&&(u=new kr(new $_(2,2),new ef({name:"BackgroundMaterial",uniforms:Ah(ps.background.uniforms),vertexShader:ps.background.vertexShader,fragmentShader:ps.background.fragmentShader,side:cl,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=R,u.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,u.material.toneMapped=Yt.getTransfer(R.colorSpace)!==bn,R.matrixAutoUpdate===!0&&R.updateMatrix(),u.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||p!==R.version||m!==t.toneMapping)&&(u.material.needsUpdate=!0,h=R,p=R.version,m=t.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null))}function y(M,C){M.getRGB(Z_,wX(t)),n.buffers.color.setClear(Z_.r,Z_.g,Z_.b,C,a)}function _(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return s},setClearColor:function(M,C=1){s.set(M),l=C,y(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,y(s,l)},render:x,addToRenderList:b,dispose:_}}function OUe(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=m(null);let a=r,s=!1;function l(B,F,W,j,Y){let H=!1;const K=p(B,j,W,F);a!==K&&(a=K,f(a.object)),H=v(B,j,W,Y),H&&x(B,j,W,Y),Y!==null&&e.update(Y,t.ELEMENT_ARRAY_BUFFER),(H||s)&&(s=!1,R(B,F,W,j),Y!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function u(){return t.createVertexArray()}function f(B){return t.bindVertexArray(B)}function h(B){return t.deleteVertexArray(B)}function p(B,F,W,j){const Y=j.wireframe===!0;let H=i[F.id];H===void 0&&(H={},i[F.id]=H);const K=B.isInstancedMesh===!0?B.id:0;let Z=H[K];Z===void 0&&(Z={},H[K]=Z);let Q=Z[W.id];Q===void 0&&(Q={},Z[W.id]=Q);let $=Q[Y];return $===void 0&&($=m(u()),Q[Y]=$),$}function m(B){const F=[],W=[],j=[];for(let Y=0;Y<n;Y++)F[Y]=0,W[Y]=0,j[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:W,attributeDivisors:j,object:B,attributes:{},index:null}}function v(B,F,W,j){const Y=a.attributes,H=F.attributes;let K=0;const Z=W.getAttributes();for(const Q in Z)if(Z[Q].location>=0){const re=Y[Q];let xe=H[Q];if(xe===void 0&&(Q==="instanceMatrix"&&B.instanceMatrix&&(xe=B.instanceMatrix),Q==="instanceColor"&&B.instanceColor&&(xe=B.instanceColor)),re===void 0||re.attribute!==xe||xe&&re.data!==xe.data)return!0;K++}return a.attributesNum!==K||a.index!==j}function x(B,F,W,j){const Y={},H=F.attributes;let K=0;const Z=W.getAttributes();for(const Q in Z)if(Z[Q].location>=0){let re=H[Q];re===void 0&&(Q==="instanceMatrix"&&B.instanceMatrix&&(re=B.instanceMatrix),Q==="instanceColor"&&B.instanceColor&&(re=B.instanceColor));const xe={};xe.attribute=re,re&&re.data&&(xe.data=re.data),Y[Q]=xe,K++}a.attributes=Y,a.attributesNum=K,a.index=j}function b(){const B=a.newAttributes;for(let F=0,W=B.length;F<W;F++)B[F]=0}function y(B){_(B,0)}function _(B,F){const W=a.newAttributes,j=a.enabledAttributes,Y=a.attributeDivisors;W[B]=1,j[B]===0&&(t.enableVertexAttribArray(B),j[B]=1),Y[B]!==F&&(t.vertexAttribDivisor(B,F),Y[B]=F)}function M(){const B=a.newAttributes,F=a.enabledAttributes;for(let W=0,j=F.length;W<j;W++)F[W]!==B[W]&&(t.disableVertexAttribArray(W),F[W]=0)}function C(B,F,W,j,Y,H,K){K===!0?t.vertexAttribIPointer(B,F,W,Y,H):t.vertexAttribPointer(B,F,W,j,Y,H)}function R(B,F,W,j){b();const Y=j.attributes,H=W.getAttributes(),K=F.defaultAttributeValues;for(const Z in H){const Q=H[Z];if(Q.location>=0){let $=Y[Z];if($===void 0&&(Z==="instanceMatrix"&&B.instanceMatrix&&($=B.instanceMatrix),Z==="instanceColor"&&B.instanceColor&&($=B.instanceColor)),$!==void 0){const re=$.normalized,xe=$.itemSize,we=e.get($);if(we===void 0)continue;const U=we.buffer,X=we.type,J=we.bytesPerElement,ie=X===t.INT||X===t.UNSIGNED_INT||$.gpuType===YR;if($.isInterleavedBufferAttribute){const ce=$.data,oe=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,me=$.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let ue=0;ue<Q.locationSize;ue++)_(Q.location+ue,ce.meshPerAttribute);B.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ue=0;ue<Q.locationSize;ue++)y(Q.location+ue);t.bindBuffer(t.ARRAY_BUFFER,U);for(let ue=0;ue<Q.locationSize;ue++)C(Q.location+ue,xe/Q.locationSize,X,re,oe*J,(me+xe/Q.locationSize*ue)*J,ie)}else{if($.isInstancedBufferAttribute){for(let ce=0;ce<Q.locationSize;ce++)_(Q.location+ce,$.meshPerAttribute);B.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ce=0;ce<Q.locationSize;ce++)y(Q.location+ce);t.bindBuffer(t.ARRAY_BUFFER,U);for(let ce=0;ce<Q.locationSize;ce++)C(Q.location+ce,xe/Q.locationSize,X,re,xe*J,xe/Q.locationSize*ce*J,ie)}}else if(K!==void 0){const re=K[Z];if(re!==void 0)switch(re.length){case 2:t.vertexAttrib2fv(Q.location,re);break;case 3:t.vertexAttrib3fv(Q.location,re);break;case 4:t.vertexAttrib4fv(Q.location,re);break;default:t.vertexAttrib1fv(Q.location,re)}}}}M()}function P(){L();for(const B in i){const F=i[B];for(const W in F){const j=F[W];for(const Y in j){const H=j[Y];for(const K in H)h(H[K].object),delete H[K];delete j[Y]}}delete i[B]}}function D(B){if(i[B.id]===void 0)return;const F=i[B.id];for(const W in F){const j=F[W];for(const Y in j){const H=j[Y];for(const K in H)h(H[K].object),delete H[K];delete j[Y]}}delete i[B.id]}function T(B){for(const F in i){const W=i[F];for(const j in W){const Y=W[j];if(Y[B.id]===void 0)continue;const H=Y[B.id];for(const K in H)h(H[K].object),delete H[K];delete Y[B.id]}}}function O(B){for(const F in i){const W=i[F],j=B.isInstancedMesh===!0?B.id:0,Y=W[j];if(Y!==void 0){for(const H in Y){const K=Y[H];for(const Z in K)h(K[Z].object),delete K[Z];delete Y[H]}delete W[j],Object.keys(W).length===0&&delete i[F]}}}function L(){I(),s=!0,a!==r&&(a=r,f(a.object))}function I(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:L,resetDefaultState:I,dispose:P,releaseStatesOfGeometry:D,releaseStatesOfObject:O,releaseStatesOfProgram:T,initAttributes:b,enableAttribute:y,disableUnusedAttributes:M}}function DUe(t,e,n){let i;function r(u){i=u}function a(u,f){t.drawArrays(i,u,f),n.update(f,i,1)}function s(u,f,h){h!==0&&(t.drawArraysInstanced(i,u,f,h),n.update(f,i,h))}function l(u,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,f,0,h);let m=0;for(let v=0;v<h;v++)m+=f[v];n.update(m,i,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=l}function NUe(t,e,n,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(T){return!(T!==lo&&i.convert(T)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(T){const O=T===ls&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==qr&&T!==Ta&&!O&&i.convert(T)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function u(T){if(T==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=n.precision!==void 0?n.precision:"highp";const h=u(f);h!==f&&(vt("WebGLRenderer:",f,"not supported, using",h,"instead."),f=h);const p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const v=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=t.getParameter(t.MAX_TEXTURE_SIZE),y=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),_=t.getParameter(t.MAX_VERTEX_ATTRIBS),M=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),C=t.getParameter(t.MAX_VARYING_VECTORS),R=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),P=t.getParameter(t.MAX_SAMPLES),D=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:u,textureFormatReadable:s,textureTypeReadable:l,precision:f,logarithmicDepthBuffer:m,reversedDepthBuffer:p,maxTextures:v,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:R,maxSamples:P,samples:D}}function IUe(t){const e=this;let n=null,i=0,r=!1,a=!1;const s=new bc,l=new Lt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){const v=p.length!==0||m||i!==0||r;return r=m,i=p.length,v},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,m){n=h(p,m,0)},this.setState=function(p,m,v){const x=p.clippingPlanes,b=p.clipIntersection,y=p.clipShadows,_=t.get(p);if(!r||x===null||x.length===0||a&&!y)a?h(null):f();else{const M=a?0:i,C=M*4;let R=_.clippingState||null;u.value=R,R=h(x,m,C,v);for(let P=0;P!==C;++P)R[P]=n[P];_.clippingState=R,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function f(){u.value!==n&&(u.value=n,u.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,m,v,x){const b=p!==null?p.length:0;let y=null;if(b!==0){if(y=u.value,x!==!0||y===null){const _=v+b*4,M=m.matrixWorldInverse;l.getNormalMatrix(M),(y===null||y.length<_)&&(y=new Float32Array(_));for(let C=0,R=v;C!==b;++C,R+=4)s.copy(p[C]).applyMatrix4(M,l),s.normal.toArray(y,R),y[R+3]=s.constant}u.value=y,u.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,y}}class MO extends us{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new xX(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ug(5,5,5),a=new ef({name:"CubemapFromEquirect",uniforms:Ah(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Lr,blending:th});a.uniforms.tEquirect.value=n;const s=new kr(r,a),l=n.minFilter;return n.minFilter===os&&(n.minFilter=er),new wO(1,10,this).update(e,s),n.minFilter=l,s.geometry.dispose(),s.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(n,i,r);e.setRenderTarget(a)}}const VX=256,LUe=3,kUe=20,HX=256,GX=16,UUe=3,BUe=new Se,FUe=new Ct;class Q_{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new wO(1,10,null),this._boxMesh=new kr(new Ug(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,a={}){const{size:s=256,position:l=BUe}=a,u=this._renderer;this._setSize(s);const f=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);const p=u.autoClear,m=u.autoClearColor,v=u.autoClearDepth,x=u.autoClearStencil,b=e.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,b===null&&(e.background=u.getClearColor(FUe));const y=new wO(i,r,h);return y.position.copy(l),y.update(u,e),u.autoClear=p,u.autoClearColor=m,u.autoClearDepth=v,u.autoClearStencil=x,e.background=b,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(f,n)),this._applyPMREM(f),f}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=XX(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$X(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(VX,L$(e))}_fromTexture(e,n){e.mapping===ih||e.mapping===xg?this._setSize(e.image.length===0?VX:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=WX(e,!1,!1),i=Math.log2(e)-LUe;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=WX(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=n;const s=e.width>>n;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===ih||e.mapping===xg?(this._cubemapMaterial===null&&(this._cubemapMaterial=XX()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$X()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zUe(),this._integrationMaterial=jUe());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/GX);for(let s=0;s<=i;s++){const l=Q_.lodToRoughness(s,i);if(s>i-UUe)a.roughness.value=l,this._renderCube(e,s,this._integrationMaterial);else{const u=l>0?Math.log2(n)+.5*Math.log2(6/(HX*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=u,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=VUe());const i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(a,0,i)}}function WX(t,e,n){return new MO(t,{minFilter:os,generateMipmaps:e,type:ls,colorSpace:Kr,depthBuffer:n})}function Vg(t,e,n){return new ef({name:t,uniforms:e,vertexShader:Gt.cube_vert,fragmentShader:n,side:Lr,blending:th,depthTest:!1,depthWrite:!1})}function zUe(){return Vg("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${HX}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function jUe(){return Vg("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:GX}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function VUe(){return Vg("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kUe}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function $X(){return Vg("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function XX(){return Vg("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function HUe(t){let e=new WeakMap,n=new WeakMap,i=null;function r(m,v=!1){return m==null?null:v?s(m):a(m)}function a(m){if(m&&m.isTexture){const v=m.mapping;if(v===a_||v===KR)if(e.has(m)){const x=e.get(m).texture;return l(x,m.mapping)}else{const x=m.image;if(x&&x.height>0){const b=new MO(x.height);return b.fromEquirectangularTexture(t,m),e.set(m,b),m.addEventListener("dispose",f),l(b.texture,m.mapping)}else return null}}return m}function s(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){const v=m.mapping,x=v===a_||v===KR,b=v===ih||v===xg;if(x||b){let y=n.get(m);const _=y!==void 0?y.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==_)return i===null&&(i=new Q_(t)),y=x?i.fromEquirectangular(m,y):i.fromCubemap(m,y),y.texture.pmremVersion=m.pmremVersion,n.set(m,y),y.texture;if(y!==void 0)return y.texture;{const M=m.image;return x&&M&&M.height>0||b&&M&&u(M)?(i===null&&(i=new Q_(t)),y=x?i.fromEquirectangular(m):i.fromCubemap(m),y.texture.pmremVersion=m.pmremVersion,n.set(m,y),m.addEventListener("dispose",h),y.texture):null}}}return m}function l(m,v){return v===a_?m.mapping=ih:v===KR&&(m.mapping=xg),m}function u(m){let v=0;const x=6;for(let b=0;b<x;b++)m[b]!==void 0&&v++;return v===x}function f(m){const v=m.target;v.removeEventListener("dispose",f);const x=e.get(v);x!==void 0&&(e.delete(v),x.dispose())}function h(m){const v=m.target;v.removeEventListener("dispose",h);const x=n.get(v);x!==void 0&&(n.delete(v),x.dispose())}function p(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function GUe(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&lh("WebGLRenderer: "+i+" extension not supported."),r}}}function WUe(t,e,n,i){const r={},a=new WeakMap,s=new FinalizationRegistry(x=>delete r[x]);function l(x){u(x.target)}function u(x){x.index!==null&&e.remove(x.index);for(const y in x.attributes)e.remove(x.attributes[y]);x.removeEventListener("dispose",l),delete r[x.id],s.unregister(x);const b=a.get(x);b&&(e.remove(b),a.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,n.memory.geometries--}function f(x,b){return r[b.id]!==void 0||(b.addEventListener("dispose",l),r[b.id]=new WeakRef(b),s.register(b,b.id,b),n.memory.geometries++),b}function h(x){const b=x.attributes;for(const y in b)e.update(b[y],t.ARRAY_BUFFER)}function p(x){const b=x.index,y=x.attributes.position;let _=0;if(y===void 0)return;const M=b!==null?b.array.length:y.array.length/3-1,C=y.count>=65535?Z$:Y$,R=new C(Math.ceil(M/3)*6,1),P=R.array;if(b!==null){const T=b.array;_=b.version;for(let O=0,L=0;O<M;O+=3){const I=T[O+0],B=T[O+1],F=T[O+2];P[L++]=I,P[L++]=B,P[L++]=B,P[L++]=F,P[L++]=F,P[L++]=I}}else{_=y.version;for(let T=0,O=0;T<M;T+=3){const L=T+0,I=T+1,B=T+2;P[O++]=L,P[O++]=I,P[O++]=I,P[O++]=B,P[O++]=B,P[O++]=L}}R.version=_;const D=a.get(x);D&&e.remove(D),a.set(x,R)}function m(x){const b=a.get(x);if(b){const y=x.index;y!==null&&b.version<y.version&&p(x)}else p(x);return a.get(x)}function v(){for(const x in r){const b=r[x].deref();b!==void 0&&u(b)}}return{get:f,update:h,getWireframeAttribute:m,dispose:v}}function $Ue(t,e,n){let i;function r(p){i=p}let a,s;function l(p){a=p.type,s=p.bytesPerElement}function u(p,m){t.drawElements(i,m,a,p*s),n.update(m,i,1)}function f(p,m,v){v!==0&&(t.drawElementsInstanced(i,m,a,p*s,v),n.update(m,i,v))}function h(p,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,a,p,0,v);let b=0;for(let y=0;y<v;y++)b+=m[y];n.update(b,i,1)}this.setMode=r,this.setIndex=l,this.render=u,this.renderInstances=f,this.renderMultiDraw=h}function XUe(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,l){switch(n.calls++,s){case t.TRIANGLES:n.triangles+=l*(a/3);break;case t.LINES:n.lines+=l*(a/2);break;case t.LINE_STRIP:n.lines+=l*(a-1);break;case t.LINE_LOOP:n.lines+=l*a;break;case t.POINTS:n.points+=l*a;break;default:Tt("WebGLInfo: Unknown draw mode:",s);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function qUe(t,e,n){const i=new WeakMap,r=new kn;function a(s,l,u){const f=s.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=h!==void 0?h.length:0;let m=i.get(l);if(m===void 0||m.count!==p){let L=function(){T.dispose(),i.delete(l),l.removeEventListener("dispose",L)};m!==void 0&&m.texture.dispose();const v=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,b=l.morphAttributes.color!==void 0,y=l.morphAttributes.position||[],_=l.morphAttributes.normal||[],M=l.morphAttributes.color||[];let C=0;v===!0&&(C=1),x===!0&&(C=2),b===!0&&(C=3);let R=l.attributes.position.count*C,P=1;R>e.maxTextureSize&&(P=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const D=new Float32Array(R*P*4*p),T=new F$(D,R,P,p);T.type=Ta,T.needsUpdate=!0;const O=C*4;for(let I=0;I<p;I++){const B=y[I],F=_[I],W=M[I],j=R*P*4*I;for(let Y=0;Y<B.count;Y++){const H=Y*O;v===!0&&(r.fromBufferAttribute(B,Y),D[j+H+0]=r.x,D[j+H+1]=r.y,D[j+H+2]=r.z,D[j+H+3]=0),x===!0&&(r.fromBufferAttribute(F,Y),D[j+H+4]=r.x,D[j+H+5]=r.y,D[j+H+6]=r.z,D[j+H+7]=0),b===!0&&(r.fromBufferAttribute(W,Y),D[j+H+8]=r.x,D[j+H+9]=r.y,D[j+H+10]=r.z,D[j+H+11]=W.itemSize===4?r.w:1)}}m={count:p,texture:T,size:new tn(R,P)},i.set(l,m),l.addEventListener("dispose",L)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)u.getUniforms().setValue(t,"morphTexture",s.morphTexture,n);else{let v=0;for(let b=0;b<f.length;b++)v+=f[b];const x=l.morphTargetsRelative?1:1-v;u.getUniforms().setValue(t,"morphTargetBaseInfluence",x),u.getUniforms().setValue(t,"morphTargetInfluences",f)}u.getUniforms().setValue(t,"morphTargetsTexture",m.texture,n),u.getUniforms().setValue(t,"morphTargetsTextureSize",m.size)}return{update:a}}function KUe(t,e,n,i,r){let a=new WeakMap;function s(f){const h=r.render.frame,p=f.geometry,m=e.get(f,p);if(a.get(m)!==h&&(e.update(m),a.set(m,h)),f.isInstancedMesh&&(f.hasEventListener("dispose",u)===!1&&f.addEventListener("dispose",u),a.get(f)!==h&&(n.update(f.instanceMatrix,t.ARRAY_BUFFER),f.instanceColor!==null&&n.update(f.instanceColor,t.ARRAY_BUFFER),a.set(f,h))),f.isSkinnedMesh){const v=f.skeleton;a.get(v)!==h&&(v.update(),a.set(v,h))}return m}function l(){a=new WeakMap}function u(f){const h=f.target;h.removeEventListener("dispose",u),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:s,dispose:l}}const YUe={[c$]:"LINEAR_TONE_MAPPING",[u$]:"REINHARD_TONE_MAPPING",[f$]:"CINEON_TONE_MAPPING",[d$]:"ACES_FILMIC_TONE_MAPPING",[qR]:"AGX_TONE_MAPPING",[p$]:"NEUTRAL_TONE_MAPPING",[h$]:"CUSTOM_TONE_MAPPING"};function ZUe(t,e,n,i,r,a){const s=new us(e,n,{type:t,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,u=null,f=null;const h=new go;h.setAttribute("position",new mo([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new mo([0,2,0,0,2,0],2));const p=new WLe({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),m=new kr(h,p),v=new Y_(-1,1,1,-1,0,1);let x=null,b=null,y=!1,_,M=null,C=[],R=!1;this.setSize=function(P,D){s.setSize(P,D),l!==null&&l.setSize(P,D),u!==null&&u.setSize(P,D);for(let T=0;T<C.length;T++){const O=C[T];O.setSize&&O.setSize(P,D)}},this.setEffects=function(P){C=P,R=C.length>0&&C[0].isRenderPass===!0;const D=s.width,T=s.height;C.length>0&&l===null&&(l=new us(D,T,{type:ls,depthBuffer:!1,stencilBuffer:!1}),u=new us(D,T,{type:ls,depthBuffer:!1,stencilBuffer:!1}));const O=r===!0&&C.some(L=>L.needsDepthTexture===!0);O!==(s.depthTexture!==null)&&(O===!0&&f===null&&(f=new wh(D,T),a===!0&&(f.format=fc,f.type=ah)),s.dispose(),s.depthTexture=O?f:null,s.resolveDepthBuffer=O,s.storeMultisampledDepthBuffer=O);for(let L=0;L<C.length;L++){const I=C[L];I.setSize&&I.setSize(D,T),O&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(f)}},this.begin=function(P,D){if(y||P.toneMapping===ul&&C.length===0)return!1;if(M=D,D!==null){const T=D.width,O=D.height;(s.width!==T||s.height!==O)&&this.setSize(T,O)}return R===!1&&P.setRenderTarget(s),_=P.toneMapping,P.toneMapping=ul,!0},this.hasRenderPass=function(){return R},this.end=function(P,D){P.toneMapping=_,y=!0;let T=s,O=l;for(let L=0;L<C.length;L++){const I=C[L];I.enabled!==!1&&(I.render(P,O,T,D),I.needsSwap!==!1&&(T=O,O=O===l?u:l))}if(x!==P.outputColorSpace||b!==P.toneMapping){x=P.outputColorSpace,b=P.toneMapping,p.defines={},Yt.getTransfer(x)===bn&&(p.defines.SRGB_TRANSFER="");const L=YUe[b];L&&(p.defines[L]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=T.texture,P.setRenderTarget(M),P.render(m,v),M=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){s.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),h.dispose(),p.dispose()}}const qX=new Oi,KX=new wh(1,1),YX=new bX(1),ZX=new F$,QX=new mLe,JX=new xX,eq=[],tq=[],nq=new Float32Array(16),iq=new Float32Array(9),rq=new Float32Array(4);function Dh(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let a=eq[r];if(a===void 0&&(a=new Float32Array(r),eq[r]=a),e!==0){i.toArray(a,0);for(let s=1,l=0;s!==e;++s)l+=n,t[s].toArray(a,l)}return a}function Di(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ni(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function J_(t,e){let n=tq[e];n===void 0&&(n=new Int32Array(e),tq[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function QUe(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function JUe(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Di(n,e))return;t.uniform2fv(this.addr,e),Ni(n,e)}}function eBe(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Di(n,e))return;t.uniform3fv(this.addr,e),Ni(n,e)}}function tBe(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Di(n,e))return;t.uniform4fv(this.addr,e),Ni(n,e)}}function nBe(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Di(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ni(n,e)}else{if(Di(n,i))return;rq.set(i),t.uniformMatrix2fv(this.addr,!1,rq),Ni(n,i)}}function iBe(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Di(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ni(n,e)}else{if(Di(n,i))return;iq.set(i),t.uniformMatrix3fv(this.addr,!1,iq),Ni(n,i)}}function rBe(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Di(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ni(n,e)}else{if(Di(n,i))return;nq.set(i),t.uniformMatrix4fv(this.addr,!1,nq),Ni(n,i)}}function aBe(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function oBe(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Di(n,e))return;t.uniform2iv(this.addr,e),Ni(n,e)}}function sBe(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Di(n,e))return;t.uniform3iv(this.addr,e),Ni(n,e)}}function lBe(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Di(n,e))return;t.uniform4iv(this.addr,e),Ni(n,e)}}function cBe(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function uBe(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Di(n,e))return;t.uniform2uiv(this.addr,e),Ni(n,e)}}function fBe(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Di(n,e))return;t.uniform3uiv(this.addr,e),Ni(n,e)}}function dBe(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Di(n,e))return;t.uniform4uiv(this.addr,e),Ni(n,e)}}function eS(t){return t.version===0&&(t.compareFunction=R$,t.needsUpdate=!0),t}function hBe(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let a;this.type===t.SAMPLER_2D_SHADOW?a=eS(KX):a=qX,n.setTexture2D(e||a,r)}function pBe(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||QX,r)}function mBe(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let a;this.type===t.SAMPLER_CUBE_SHADOW?a=eS(YX):a=JX,n.setTextureCube(e||a,r)}function gBe(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||ZX,r)}function vBe(t){switch(t){case 5126:return QUe;case 35664:return JUe;case 35665:return eBe;case 35666:return tBe;case 35674:return nBe;case 35675:return iBe;case 35676:return rBe;case 5124:case 35670:return aBe;case 35667:case 35671:return oBe;case 35668:case 35672:return sBe;case 35669:case 35673:return lBe;case 5125:return cBe;case 36294:return uBe;case 36295:return fBe;case 36296:return dBe;case 35678:case 36198:case 36298:case 36306:case 35682:return hBe;case 35679:case 36299:case 36307:return pBe;case 35680:case 36300:case 36308:case 36293:return mBe;case 36289:case 36303:case 36311:case 36292:return gBe}}function yBe(t,e){t.uniform1fv(this.addr,e)}function xBe(t,e){const n=Dh(e,this.size,2);t.uniform2fv(this.addr,n)}function bBe(t,e){const n=Dh(e,this.size,3);t.uniform3fv(this.addr,n)}function _Be(t,e){const n=Dh(e,this.size,4);t.uniform4fv(this.addr,n)}function SBe(t,e){const n=Dh(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function wBe(t,e){const n=Dh(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function ABe(t,e){const n=Dh(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function EBe(t,e){t.uniform1iv(this.addr,e)}function MBe(t,e){t.uniform2iv(this.addr,e)}function TBe(t,e){t.uniform3iv(this.addr,e)}function CBe(t,e){t.uniform4iv(this.addr,e)}function RBe(t,e){t.uniform1uiv(this.addr,e)}function PBe(t,e){t.uniform2uiv(this.addr,e)}function OBe(t,e){t.uniform3uiv(this.addr,e)}function DBe(t,e){t.uniform4uiv(this.addr,e)}function NBe(t,e,n){const i=this.cache,r=e.length,a=J_(n,r);Di(i,a)||(t.uniform1iv(this.addr,a),Ni(i,a));let s;this.type===t.SAMPLER_2D_SHADOW?s=eS(KX):s=qX;for(let l=0;l!==r;++l)n.setTexture2D(e[l]||s,a[l])}function IBe(t,e,n){const i=this.cache,r=e.length,a=J_(n,r);Di(i,a)||(t.uniform1iv(this.addr,a),Ni(i,a));for(let s=0;s!==r;++s)n.setTexture3D(e[s]||QX,a[s])}function LBe(t,e,n){const i=this.cache,r=e.length,a=J_(n,r);Di(i,a)||(t.uniform1iv(this.addr,a),Ni(i,a));let s;this.type===t.SAMPLER_CUBE_SHADOW?s=eS(YX):s=JX;for(let l=0;l!==r;++l)n.setTextureCube(e[l]||s,a[l])}function kBe(t,e,n){const i=this.cache,r=e.length,a=J_(n,r);Di(i,a)||(t.uniform1iv(this.addr,a),Ni(i,a));for(let s=0;s!==r;++s)n.setTexture2DArray(e[s]||ZX,a[s])}function UBe(t){switch(t){case 5126:return yBe;case 35664:return xBe;case 35665:return bBe;case 35666:return _Be;case 35674:return SBe;case 35675:return wBe;case 35676:return ABe;case 5124:case 35670:return EBe;case 35667:case 35671:return MBe;case 35668:case 35672:return TBe;case 35669:case 35673:return CBe;case 5125:return RBe;case 36294:return PBe;case 36295:return OBe;case 36296:return DBe;case 35678:case 36198:case 36298:case 36306:case 35682:return NBe;case 35679:case 36299:case 36307:return IBe;case 35680:case 36300:case 36308:case 36293:return LBe;case 36289:case 36303:case 36311:case 36292:return kBe}}class BBe{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=vBe(n.type)}}class FBe{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=UBe(n.type)}}class zBe{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let a=0,s=r.length;a!==s;++a){const l=r[a];l.setValue(e,n[l.id],i)}}}const TO=/(\w+)(\])?(\[|\.)?/g;function aq(t,e){t.seq.push(e),t.map[e.id]=e}function jBe(t,e,n){const i=t.name,r=i.length;for(TO.lastIndex=0;;){const a=TO.exec(i),s=TO.lastIndex;let l=a[1];const u=a[2]==="]",f=a[3];if(u&&(l=l|0),f===void 0||f==="["&&s+2===r){aq(n,f===void 0?new BBe(l,t,e):new FBe(l,t,e));break}else{let p=n.map[l];p===void 0&&(p=new zBe(l),aq(n,p)),n=p}}}class tS{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const l=e.getActiveUniform(n,s),u=e.getUniformLocation(n,l.name);jBe(l,u,this)}const r=[],a=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,n,i,r){const a=this.map[n];a!==void 0&&a.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let a=0,s=n.length;a!==s;++a){const l=n[a],u=i[l.id];u.needsUpdate!==!1&&l.setValue(e,u.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,a=e.length;r!==a;++r){const s=e[r];s.id in n&&i.push(s)}return i}}function oq(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const VBe=37297;let HBe=0;function GBe(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,n.length);for(let s=r;s<a;s++){const l=s+1;i.push(`${l===e?">":" "} ${l}: ${n[s]}`)}return i.join(`
`)}const sq=new Lt;function WBe(t){Yt._getMatrix(sq,Yt.workingColorSpace,t);const e=`mat3( ${sq.elements.map(n=>n.toFixed(4))} )`;switch(Yt.getTransfer(t)){case m_:return[e,"LinearTransferOETF"];case bn:return[e,"sRGBTransferOETF"];default:return vt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function lq(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),a=(t.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const l=parseInt(s[1]);return n.toUpperCase()+`

`+a+`

`+GBe(t.getShaderSource(e),l)}else return a}function $Be(t,e){const n=WBe(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const XBe={[c$]:"Linear",[u$]:"Reinhard",[f$]:"Cineon",[d$]:"ACESFilmic",[qR]:"AgX",[p$]:"Neutral",[h$]:"Custom"};function qBe(t,e){const n=XBe[e];return n===void 0?(vt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const nS=new Se;function KBe(){Yt.getLuminanceCoefficients(nS);const t=nS.x.toFixed(4),e=nS.y.toFixed(4),n=nS.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function YBe(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hg).join(`
`)}function ZBe(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function QBe(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=t.getActiveAttrib(e,r),s=a.name;let l=1;a.type===t.FLOAT_MAT2&&(l=2),a.type===t.FLOAT_MAT3&&(l=3),a.type===t.FLOAT_MAT4&&(l=4),n[s]={type:a.type,location:t.getAttribLocation(e,s),locationSize:l}}return n}function Hg(t){return t!==""}function cq(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function uq(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const JBe=/^[ \t]*#include +<([\w\d./]+)>/gm;function CO(t){return t.replace(JBe,eFe)}function eFe(t,e){const n=Gt[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return CO(n)}const tFe=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fq(t){return t.replace(tFe,nFe)}function nFe(t,e,n,i){let r="";for(let a=parseInt(e);a<parseInt(n);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function dq(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const iFe={[r_]:"SHADOWMAP_TYPE_PCF",[gg]:"SHADOWMAP_TYPE_VSM"};function rFe(t){return iFe[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const aFe={[xg]:"ENVMAP_MODE_REFRACTION"};function oFe(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":aFe[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const sFe={[l$]:"ENVMAP_BLENDING_MULTIPLY",[RIe]:"ENVMAP_BLENDING_MIX",[PIe]:"ENVMAP_BLENDING_ADD"};function lFe(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":sFe[t.combine]||"ENVMAP_BLENDING_NONE"}function cFe(t,e,n,i){const r=t.getContext(),a=n.defines;let s=n.vertexShader,l=n.fragmentShader;const u=rFe(n),f=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=oFe(n),p=lFe(n),m=YBe(n),v=ZBe(a),x=r.createProgram();let b,y,_=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(b=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Hg).join(`
`),b.length>0&&(b+=`
`),y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Hg).join(`
`),y.length>0&&(y+=`
`)):(b=[dq(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+u:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hg).join(`
`),y=[dq(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.envMap?"#define "+h:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+u:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ul?"#define TONE_MAPPING":"",n.toneMapping!==ul?Gt.tonemapping_pars_fragment:"",n.toneMapping!==ul?qBe("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,$Be("linearToOutputTexel",n.outputColorSpace),KBe(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Hg).join(`
`)),s=CO(s),s=cq(s,n),s=uq(s,n),l=CO(l),l=cq(l,n),l=uq(l,n),s=fq(s),l=fq(l),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,b=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,y=["#define varying in",n.glslVersion===O$?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===O$?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const M=_+b+s,C=_+y+l,R=oq(r,r.VERTEX_SHADER,M),P=oq(r,r.FRAGMENT_SHADER,C);r.attachShader(x,R),r.attachShader(x,P),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function D(I){if(t.debug.checkShaderErrors){const B=r.getProgramInfoLog(x)||"",F=r.getShaderInfoLog(R)||"",W=r.getShaderInfoLog(P)||"",j=B.trim(),Y=F.trim(),H=W.trim();let K=!0,Z=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(K=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,x,R,P);else{const Q=lq(r,R,"vertex"),$=lq(r,P,"fragment");Tt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+j+`
`+Q+`
`+$)}else j!==""?vt("WebGLProgram: Program Info Log:",j):(Y===""||H==="")&&(Z=!1);Z&&(I.diagnostics={runnable:K,programLog:j,vertexShader:{log:Y,prefix:b},fragmentShader:{log:H,prefix:y}})}r.deleteShader(R),r.deleteShader(P),T=new tS(r,x),O=QBe(r,x)}let T;this.getUniforms=function(){return T===void 0&&D(this),T};let O;this.getAttributes=function(){return O===void 0&&D(this),O};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(x,VBe)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=HBe++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=P,this}let uFe=0;class fFe{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new dFe(e),n.set(e,i)),i}}class dFe{constructor(e){this.id=uFe++,this.code=e,this.usedTimes=0}}function hFe(t){return t===Ku||t===d_||t===h_}function pFe(t,e,n,i,r,a){const s=new V$,l=new fFe,u=new Set,f=[],h=new Map,p=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return u.add(T),T===0?"uv":`uv${T}`}function x(T,O,L,I,B,F){const W=I.fog,j=B.geometry,Y=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?I.environment:null,H=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap,K=e.get(T.envMap||Y,H),Z=m[T.type];let Q=i.precision;T.precision!==null&&(Q=i.getMaxPrecision(T.precision),Q!==T.precision&&vt("WebGLProgram.getParameters:",T.precision,"not supported, using",Q,"instead."));const $=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,re=$!==void 0?$.length:0;let xe=0;j.morphAttributes.position!==void 0&&(xe=1),j.morphAttributes.normal!==void 0&&(xe=2),j.morphAttributes.color!==void 0&&(xe=3);let we,U,X,J;if(Z){const et=ps[Z];we=et.vertexShader,U=et.fragmentShader}else{we=T.vertexShader,U=T.fragmentShader;const et=l.getVertexShaderStage(T),hn=l.getFragmentShaderStage(T);l.update(T,et,hn),X=et.id,J=hn.id}const ie=t.getRenderTarget(),ce=t.state.buffers.depth.getReversed(),oe=B.isInstancedMesh===!0,me=B.isBatchedMesh===!0,ue=!!T.map,te=!!T.matcap,Le=!!K,Oe=Le&&K.isPMREMTexture===!0,Ke=!!T.aoMap,Qe=!!T.lightMap,tt=!!T.bumpMap&&T.wireframe===!1,nt=!!T.normalMap,Ft=!!T.displacementMap,bt=!!T.emissiveMap,Rt=!!T.metalnessMap,Pt=!!T.roughnessMap,ze=T.anisotropy>0,ae=T.clearcoat>0,Wt=T.diffuseRoughness>0,It=T.dispersion>0,At=T.retroreflectivity>0,He=T.iridescence>0,Vt=T.sheen>0,ke=T.transmission>0,Ue=ze&&!!T.anisotropyMap,q=ae&&!!T.clearcoatMap,z=ae&&!!T.clearcoatNormalMap,de=ae&&!!T.clearcoatRoughnessMap,Ie=Wt&&!!T.diffuseRoughnessMap,Ce=He&&!!T.iridescenceMap,Be=He&&!!T.iridescenceThicknessMap,je=Vt&&!!T.sheenColorMap,Ee=Vt&&!!T.sheenRoughnessMap,Pe=!!T.specularMap,$e=!!T.specularColorMap,ee=!!T.specularIntensityMap,Re=ke&&!!T.transmissionMap,Me=ke&&!!T.thicknessMap,We=!!T.gradientMap,Ve=!!T.alphaMap,Ge=T.alphaTest>0,pt=!!T.alphaHash,xt=!!T.extensions;let Fe=ul;T.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Fe=t.toneMapping);const ot=Oe?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Ot={shaderID:Z,shaderType:T.type,shaderName:T.name,vertexShader:we,fragmentShader:U,defines:T.defines,customVertexShaderID:X,customFragmentShaderID:J,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:Q,batching:me,batchingColor:me&&B._colorsTexture!==null,instancing:oe,instancingColor:oe&&B.instanceColor!==null,instancingMorph:oe&&B.morphTexture!==null,outputColorSpace:ie===null?t.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!T.alphaToCoverage,map:ue,matcap:te,envMap:Le,envMapMode:Le&&K.mapping,envMapPMREM:Oe,envMapMaxLod:Oe?ot.length-1:null,envMapSize:Oe?ot[0].width:null,aoMap:Ke,lightMap:Qe,bumpMap:tt,normalMap:nt,displacementMap:Ft,emissiveMap:bt,normalMapObjectSpace:nt&&T.normalMapType===UIe,normalMapTangentSpace:nt&&T.normalMapType===kP,packedNormalMap:nt&&T.normalMapType===kP&&hFe(T.normalMap.format),metalnessMap:Rt,roughnessMap:Pt,anisotropy:ze,anisotropyMap:Ue,clearcoat:ae,clearcoatMap:q,clearcoatNormalMap:z,clearcoatRoughnessMap:de,diffuseRoughness:Wt,diffuseRoughnessMap:Ie,dispersion:It,retroreflection:At,iridescence:He,iridescenceMap:Ce,iridescenceThicknessMap:Be,sheen:Vt,sheenColorMap:je,sheenRoughnessMap:Ee,specularMap:Pe,specularColorMap:$e,specularIntensityMap:ee,transmission:ke,transmissionMap:Re,thicknessMap:Me,gradientMap:We,opaque:T.transparent===!1&&T.blending===vg&&T.alphaToCoverage===!1,alphaMap:Ve,alphaTest:Ge,alphaHash:pt,combine:T.combine,mapUv:ue&&v(T.map.channel),aoMapUv:Ke&&v(T.aoMap.channel),lightMapUv:Qe&&v(T.lightMap.channel),bumpMapUv:tt&&v(T.bumpMap.channel),normalMapUv:nt&&v(T.normalMap.channel),displacementMapUv:Ft&&v(T.displacementMap.channel),emissiveMapUv:bt&&v(T.emissiveMap.channel),metalnessMapUv:Rt&&v(T.metalnessMap.channel),roughnessMapUv:Pt&&v(T.roughnessMap.channel),anisotropyMapUv:Ue&&v(T.anisotropyMap.channel),clearcoatMapUv:q&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:z&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&v(T.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ie&&v(T.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:je&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&v(T.sheenRoughnessMap.channel),specularMapUv:Pe&&v(T.specularMap.channel),specularColorMapUv:$e&&v(T.specularColorMap.channel),specularIntensityMapUv:ee&&v(T.specularIntensityMap.channel),transmissionMapUv:Re&&v(T.transmissionMap.channel),thicknessMapUv:Me&&v(T.thicknessMap.channel),alphaMapUv:Ve&&v(T.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(nt||ze),vertexNormals:!!j.attributes.normal,vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!j.attributes.uv&&(ue||Ve),fog:!!W,useFog:T.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:T.wireframe===!1&&(T.flatShading===!0||j.attributes.normal===void 0&&nt===!1&&(T.isMeshLambertMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isMeshPhysicalMaterial)),sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ce,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:xe,numSunLights:O.sun.length,numDirLights:O.directional.length,numPointLights:O.point.length,numSpotLights:O.spot.length,numSpotLightMaps:O.spotLightMap.length,numRectAreaLights:O.rectArea.length,numHemiLights:O.hemi.length,numSunLightShadows:O.sunShadowMap.length,numDirLightShadows:O.directionalShadowMap.length,numPointLightShadows:O.pointShadowMap.length,numSpotLightShadows:O.spotShadowMap.length,numSpotLightShadowsWithMaps:O.numSpotLightShadowsWithMaps,numLightProbes:O.numLightProbes,numLightProbeGrids:F.filter(et=>et.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:t.shadowMap.enabled&&L.length>0,shadowMapType:t.shadowMap.type,toneMapping:Fe,decodeVideoTexture:ue&&T.map.isVideoTexture===!0&&Yt.getTransfer(T.map.colorSpace)===bn,decodeVideoTextureEmissive:bt&&T.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(T.emissiveMap.colorSpace)===bn,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===rs,flipSided:T.side===Lr,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:xt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&T.extensions.multiDraw===!0||me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ot.vertexUv1s=u.has(1),Ot.vertexUv2s=u.has(2),Ot.vertexUv3s=u.has(3),u.clear(),Ot}function b(T){const O=[];if(T.shaderID?O.push(T.shaderID):(O.push(T.customVertexShaderID),O.push(T.customFragmentShaderID)),T.defines!==void 0)for(const L in T.defines)O.push(L),O.push(T.defines[L]);return T.isRawShaderMaterial===!1&&(y(O,T),_(O,T),O.push(t.outputColorSpace)),O.push(T.customProgramCacheKey),O.join()}function y(T,O){T.push(O.precision),T.push(O.outputColorSpace),T.push(O.envMapMode),T.push(O.envMapPMREM),T.push(O.envMapMaxLod),T.push(O.envMapSize),T.push(O.mapUv),T.push(O.alphaMapUv),T.push(O.lightMapUv),T.push(O.aoMapUv),T.push(O.bumpMapUv),T.push(O.normalMapUv),T.push(O.displacementMapUv),T.push(O.emissiveMapUv),T.push(O.metalnessMapUv),T.push(O.roughnessMapUv),T.push(O.anisotropyMapUv),T.push(O.clearcoatMapUv),T.push(O.clearcoatNormalMapUv),T.push(O.clearcoatRoughnessMapUv),T.push(O.diffuseRoughnessMapUv),T.push(O.iridescenceMapUv),T.push(O.iridescenceThicknessMapUv),T.push(O.sheenColorMapUv),T.push(O.sheenRoughnessMapUv),T.push(O.specularMapUv),T.push(O.specularColorMapUv),T.push(O.specularIntensityMapUv),T.push(O.transmissionMapUv),T.push(O.thicknessMapUv),T.push(O.combine),T.push(O.fogExp2),T.push(O.sizeAttenuation),T.push(O.morphTargetsCount),T.push(O.numSunLights),T.push(O.numDirLights),T.push(O.numPointLights),T.push(O.numSpotLights),T.push(O.numSpotLightMaps),T.push(O.numHemiLights),T.push(O.numRectAreaLights),T.push(O.numSunLightShadows),T.push(O.numDirLightShadows),T.push(O.numPointLightShadows),T.push(O.numSpotLightShadows),T.push(O.numSpotLightShadowsWithMaps),T.push(O.numLightProbes),T.push(O.numLightProbeGrids),T.push(O.shadowMapType),T.push(O.toneMapping),T.push(O.numClippingPlanes),T.push(O.numClipIntersection),T.push(O.depthPacking)}function _(T,O){s.disableAll(),O.instancing&&s.enable(0),O.instancingColor&&s.enable(1),O.instancingMorph&&s.enable(2),O.matcap&&s.enable(3),O.envMap&&s.enable(4),O.normalMapObjectSpace&&s.enable(5),O.normalMapTangentSpace&&s.enable(6),O.clearcoat&&s.enable(7),O.iridescence&&s.enable(8),O.alphaTest&&s.enable(9),O.vertexColors&&s.enable(10),O.vertexAlphas&&s.enable(11),O.vertexUv1s&&s.enable(12),O.vertexUv2s&&s.enable(13),O.vertexUv3s&&s.enable(14),O.vertexTangents&&s.enable(15),O.anisotropy&&s.enable(16),O.alphaHash&&s.enable(17),O.batching&&s.enable(18),O.dispersion&&s.enable(19),O.retroreflection&&s.enable(24),O.diffuseRoughness&&s.enable(25),O.batchingColor&&s.enable(20),O.gradientMap&&s.enable(21),O.packedNormalMap&&s.enable(22),O.vertexNormals&&s.enable(23),T.push(s.mask),s.disableAll(),O.fog&&s.enable(0),O.useFog&&s.enable(1),O.flatShading&&s.enable(2),O.logarithmicDepthBuffer&&s.enable(3),O.reversedDepthBuffer&&s.enable(4),O.skinning&&s.enable(5),O.morphTargets&&s.enable(6),O.morphNormals&&s.enable(7),O.morphColors&&s.enable(8),O.premultipliedAlpha&&s.enable(9),O.shadowMapEnabled&&s.enable(10),O.doubleSided&&s.enable(11),O.flipSided&&s.enable(12),O.useDepthPacking&&s.enable(13),O.dithering&&s.enable(14),O.transmission&&s.enable(15),O.sheen&&s.enable(16),O.opaque&&s.enable(17),O.pointsUvs&&s.enable(18),O.decodeVideoTexture&&s.enable(19),O.decodeVideoTextureEmissive&&s.enable(20),O.alphaToCoverage&&s.enable(21),O.numLightProbeGrids>0&&s.enable(22),O.hasPositionAttribute&&s.enable(23),T.push(s.mask)}function M(T){const O=m[T.type];let L;if(O){const I=ps[O];L=VLe.clone(I.uniforms)}else L=T.uniforms;return L}function C(T,O){let L=h.get(O);return L!==void 0?++L.usedTimes:(L=new cFe(t,O,T,r),f.push(L),h.set(O,L)),L}function R(T){if(--T.usedTimes===0){const O=f.indexOf(T);f[O]=f[f.length-1],f.pop(),h.delete(T.cacheKey),T.destroy()}}function P(T){l.remove(T)}function D(){l.dispose()}return{getParameters:x,getProgramCacheKey:b,getUniforms:M,acquireProgram:C,releaseProgram:R,releaseShaderCache:P,programs:f,dispose:D}}function mFe(){let t=new WeakMap;function e(s){return t.has(s)}function n(s){let l=t.get(s);return l===void 0&&(l={},t.set(s,l)),l}function i(s){t.delete(s)}function r(s,l,u){t.get(s)[l]=u}function a(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:a}}function gFe(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function hq(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function pq(){const t=[];let e=0;const n=[],i=[],r=[];function a(){e=0,n.length=0,i.length=0,r.length=0}function s(m){let v=0;return m.isInstancedMesh&&(v+=2),m.isSkinnedMesh&&(v+=1),v}function l(m,v,x,b,y,_){let M=t[e];return M===void 0?(M={id:m.id,object:m,geometry:v,material:x,materialVariant:s(m),groupOrder:b,renderOrder:m.renderOrder,z:y,group:_},t[e]=M):(M.id=m.id,M.object=m,M.geometry=v,M.material=x,M.materialVariant=s(m),M.groupOrder=b,M.renderOrder=m.renderOrder,M.z=y,M.group=_),e++,M}function u(m,v,x,b,y,_,M){M.reversedDepth===!0&&(y=-y);const C=l(m,v,x,b,y,_);x.transmission>0?i.push(C):x.transparent===!0?r.push(C):n.push(C)}function f(m,v,x,b,y,_){const M=l(m,v,x,b,y,_);x.transmission>0?i.unshift(M):x.transparent===!0?r.unshift(M):n.unshift(M)}function h(m,v){n.length>1&&n.sort(m||gFe),i.length>1&&i.sort(v||hq),r.length>1&&r.sort(v||hq)}function p(){for(let m=e,v=t.length;m<v;m++){const x=t[m];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:r,init:a,push:u,unshift:f,finish:p,sort:h}}function vFe(){let t=new WeakMap;function e(i,r){const a=t.get(i);let s;return a===void 0?(s=new pq,t.set(i,[s])):r>=a.length?(s=new pq,a.push(s)):s=a[r],s}function n(){t=new WeakMap}return{get:e,dispose:n}}function yFe(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new Se,color:new Ct};break;case"SpotLight":n={position:new Se,direction:new Se,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Se,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Se,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":n={color:new Ct,position:new Se,halfWidth:new Se,halfHeight:new Se};break}return t[e.id]=n,n}}}function xFe(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tn};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tn};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tn,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let bFe=0;function _Fe(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function SFe(t){const e=new yFe,n=xFe(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)i.probe.push(new Se);const r=new Se,a=new Bt,s=new Bt;function l(f){let h=0,p=0,m=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let v=0,x=0,b=0,y=0,_=0,M=0,C=0,R=0,P=0,D=0,T=0,O=0,L=0,I=0;f.sort(_Fe);for(let F=0,W=f.length;F<W;F++){const j=f[F],Y=j.color,H=j.intensity,K=j.distance;let Z=null;if(j.shadow&&j.shadow.map&&(j.shadow.map.texture.format===Ku?Z=j.shadow.map.texture:Z=j.shadow.map.depthTexture||j.shadow.map.texture),j.isAmbientLight)h+=Y.r*H,p+=Y.g*H,m+=Y.b*H;else if(j.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(j.sh.coefficients[Q],H);I++}else if(j.isSunLight){const Q=e.get(j);if(Q.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){const $=j.shadow,re=n.get(j);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[x]=re,i.sunShadowMap[x]=Z;const xe=$.getViewportCount();for(let we=0;we<xe;we++)i.sunShadowMatrix[b+we]=$.getMatrix(we),i.sunShadowCascade[b+we]=$._cascadeData[we];b+=xe,x++}i.sun[v]=Q,v++}else if(j.isDirectionalLight){const Q=e.get(j);if(Q.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){const $=j.shadow,re=n.get(j);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,i.directionalShadow[y]=re,i.directionalShadowMap[y]=Z,i.directionalShadowMatrix[y]=j.shadow.matrix,P++}i.directional[y]=Q,y++}else if(j.isSpotLight){const Q=e.get(j);Q.position.setFromMatrixPosition(j.matrixWorld),Q.color.copy(Y).multiplyScalar(H),Q.distance=K,Q.coneCos=Math.cos(j.angle),Q.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),Q.decay=j.decay,i.spot[M]=Q;const $=j.shadow;if(j.map&&(i.spotLightMap[O]=j.map,O++,$.updateMatrices(j),j.castShadow&&L++),i.spotLightMatrix[M]=$.matrix,j.castShadow){const re=n.get(j);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,i.spotShadow[M]=re,i.spotShadowMap[M]=Z,T++}M++}else if(j.isRectAreaLight){const Q=e.get(j);Q.color.copy(Y).multiplyScalar(H),Q.halfWidth.set(j.width*.5,0,0),Q.halfHeight.set(0,j.height*.5,0),i.rectArea[C]=Q,C++}else if(j.isPointLight){const Q=e.get(j);if(Q.color.copy(j.color).multiplyScalar(j.intensity),Q.distance=j.distance,Q.decay=j.decay,j.castShadow){const $=j.shadow,re=n.get(j);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,re.shadowCameraNear=$.camera.near,re.shadowCameraFar=$.camera.far,i.pointShadow[_]=re,i.pointShadowMap[_]=Z,i.pointShadowMatrix[_]=j.shadow.matrix,D++}i.point[_]=Q,_++}else if(j.isHemisphereLight){const Q=e.get(j);Q.skyColor.copy(j.color).multiplyScalar(H),Q.groundColor.copy(j.groundColor).multiplyScalar(H),i.hemi[R]=Q,R++}}C>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=it.LTC_FLOAT_1,i.rectAreaLTC2=it.LTC_FLOAT_2):(i.rectAreaLTC1=it.LTC_HALF_1,i.rectAreaLTC2=it.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=m;const B=i.hash;(B.sunLength!==v||B.directionalLength!==y||B.pointLength!==_||B.spotLength!==M||B.rectAreaLength!==C||B.hemiLength!==R||B.numSunShadows!==x||B.numDirectionalShadows!==P||B.numPointShadows!==D||B.numSpotShadows!==T||B.numSpotMaps!==O||B.numLightProbes!==I)&&(i.sun.length=v,i.directional.length=y,i.spot.length=M,i.rectArea.length=C,i.point.length=_,i.hemi.length=R,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=D,i.pointShadowMap.length=D,i.pointShadowMatrix.length=D,i.spotShadow.length=T,i.spotShadowMap.length=T,i.spotLightMatrix.length=T+O-L,i.spotLightMap.length=O,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=I,B.sunLength=v,B.directionalLength=y,B.pointLength=_,B.spotLength=M,B.rectAreaLength=C,B.hemiLength=R,B.numSunShadows=x,B.numDirectionalShadows=P,B.numPointShadows=D,B.numSpotShadows=T,B.numSpotMaps=O,B.numLightProbes=I,i.version=bFe++)}function u(f,h){let p=0,m=0,v=0,x=0,b=0,y=0;const _=h.matrixWorldInverse;for(let M=0,C=f.length;M<C;M++){const R=f[M];if(R.isSunLight){const P=i.sun[p];P.direction.setFromMatrixPosition(R.matrixWorld),P.direction.transformDirection(_),p++}else if(R.isDirectionalLight){const P=i.directional[m];P.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(_),m++}else if(R.isSpotLight){const P=i.spot[x];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(_),P.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(_),x++}else if(R.isRectAreaLight){const P=i.rectArea[b];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(_),s.identity(),a.copy(R.matrixWorld),a.premultiply(_),s.extractRotation(a),P.halfWidth.set(R.width*.5,0,0),P.halfHeight.set(0,R.height*.5,0),P.halfWidth.applyMatrix4(s),P.halfHeight.applyMatrix4(s),b++}else if(R.isPointLight){const P=i.point[v];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(_),v++}else if(R.isHemisphereLight){const P=i.hemi[y];P.direction.setFromMatrixPosition(R.matrixWorld),P.direction.transformDirection(_),y++}}}return{setup:l,setupView:u,state:i}}function mq(t){const e=new SFe(t),n=[],i=[],r=[];function a(p){h.camera=p,n.length=0,i.length=0,r.length=0}function s(p){p.isLightProbeGrid?r.push(p):n.push(p)}function l(p){i.push(p)}function u(){e.setup(n),r.sort((p,m)=>p.priority-m.priority||p.id-m.id)}function f(p){e.setupView(n,p)}const h={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:u,setupLightsView:f,pushLight:s,pushShadow:l}}function wFe(t){let e=new WeakMap;function n(r,a=0){const s=e.get(r);let l;return s===void 0?(l=new mq(t),e.set(r,[l])):a>=s.length?(l=new mq(t),s.push(l)):l=s[a],l}function i(){e=new WeakMap}return{get:n,dispose:i}}const AFe=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,EFe=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,MFe=[new Se(1,0,0),new Se(-1,0,0),new Se(0,1,0),new Se(0,-1,0),new Se(0,0,1),new Se(0,0,-1)],TFe=[new Se(0,-1,0),new Se(0,-1,0),new Se(0,0,1),new Se(0,0,-1),new Se(0,-1,0),new Se(0,-1,0)],gq=new Bt,Gg=new Se,RO=new Se;function CFe(t,e,n){let i=new Lg;const r=new tn,a=new tn,s=new kn,l=new $Le,u=new XLe,f={},h=n.maxTextureSize,p={[cl]:Lr,[Lr]:cl,[rs]:rs},m=new ef({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tn},radius:{value:4}},vertexShader:AFe,fragmentShader:EFe}),v=m.clone();v.defines.HORIZONTAL_PASS=1;const x=new go;x.setAttribute("position",new Ra(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new kr(x,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=r_;let _=this.type;this.render=function(D,T,O){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||D.length===0)return;this.type===uIe&&(vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=r_);const L=t.getRenderTarget(),I=t.getActiveCubeFace(),B=t.getActiveMipmapLevel(),F=t.state;F.setBlending(th),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const W=_!==this.type;W&&T.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(Y=>Y.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,Y=D.length;j<Y;j++){const H=D[j],K=H.shadow;if(K===void 0){vt("WebGLShadowMap:",H,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);const Z=K.getFrameExtents();r.multiply(Z),a.copy(K.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/Z.x),r.x=a.x*Z.x,K.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/Z.y),r.y=a.y*Z.y,K.mapSize.y=a.y));const Q=t.state.buffers.depth.getReversed();if(K.camera._reversedDepth=Q,K.map===null||W===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===gg){if(H.isPointLight){vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new us(r.x,r.y,{format:Ku,type:ls,minFilter:er,magFilter:er,generateMipmaps:!1}),K.map.texture.name=H.name+".shadowMap",K.map.depthTexture=new wh(r.x,r.y,Ta),K.map.depthTexture.name=H.name+".shadowMapDepth",K.map.depthTexture.format=uc,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Pi,K.map.depthTexture.magFilter=Pi}else H.isPointLight?(K.map=new MO(r.x),K.map.depthTexture=new bX(r.x,ss)):(K.map=new us(r.x,r.y),K.map.depthTexture=new wh(r.x,r.y,ss)),K.map.depthTexture.name=H.name+".shadowMap",K.map.depthTexture.format=uc,this.type===r_?(K.map.depthTexture.compareFunction=Q?C$:T$,K.map.depthTexture.minFilter=er,K.map.depthTexture.magFilter=er):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Pi,K.map.depthTexture.magFilter=Pi);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==r.x||K.map.height!==r.y)&&K.map.setSize(r.x,r.y);const $=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();H.isPointLight!==!0&&K.updateMatrices(H,O);const re=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:O.layers;for(let xe=0;xe<$;xe++){const we=K.getCamera(xe);if(H.isPointLight){const U=K.camera,X=K.matrix,J=H.distance||U.far;J!==U.far&&(U.far=J,U.updateProjectionMatrix()),Gg.setFromMatrixPosition(H.matrixWorld),U.position.copy(Gg),RO.copy(U.position),RO.add(MFe[xe]),U.up.copy(TFe[xe]),U.lookAt(RO),U.updateMatrixWorld(),X.makeTranslation(-Gg.x,-Gg.y,-Gg.z),gq.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),K._frustum.setFromProjectionMatrix(gq,U.coordinateSystem,U.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)t.setRenderTarget(K.map,xe),t.clear();else{xe===0&&(t.setRenderTarget(K.map),t.clear());const U=K.getViewport(xe);s.set(a.x*U.x,a.y*U.y,a.x*U.z,a.y*U.w),F.viewport(s)}i=K.getFrustum(xe),R(T,O,we,H,re,this.type)}K.isPointLightShadow!==!0&&this.type===gg&&M(K,O),K.needsUpdate=!1}_=this.type,y.needsUpdate=!1,t.setRenderTarget(L,I,B)};function M(D,T){const O=e.update(b);m.defines.VSM_SAMPLES!==D.blurSamples&&(m.defines.VSM_SAMPLES=D.blurSamples,v.defines.VSM_SAMPLES=D.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),D.mapPass===null?D.mapPass=new us(r.x,r.y,{format:Ku,type:ls}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),m.uniforms.shadow_pass.value=D.map.depthTexture,m.uniforms.resolution.value.set(D.map.width,D.map.height),m.uniforms.radius.value=D.radius,t.setRenderTarget(D.mapPass),t.clear(),t.renderBufferDirect(T,null,O,m,b,null),v.uniforms.shadow_pass.value=D.mapPass.texture,v.uniforms.resolution.value.set(D.map.width,D.map.height),v.uniforms.radius.value=D.radius,t.setRenderTarget(D.map),t.clear(),t.renderBufferDirect(T,null,O,v,b,null)}function C(D,T,O,L){let I=null;const B=O.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(B!==void 0)I=B;else if(I=O.isPointLight===!0?u:l,t.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const F=I.uuid,W=T.uuid;let j=f[F];j===void 0&&(j={},f[F]=j);let Y=j[W];Y===void 0&&(Y=I.clone(),j[W]=Y,T.addEventListener("dispose",P)),I=Y}if(I.visible=T.visible,I.wireframe=T.wireframe,L===gg?I.side=T.shadowSide!==null?T.shadowSide:T.side:I.side=T.shadowSide!==null?T.shadowSide:p[T.side],I.alphaMap=T.alphaMap,I.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,I.map=T.map,I.clipShadows=T.clipShadows,I.clippingPlanes=T.clippingPlanes,I.clipIntersection=T.clipIntersection,I.displacementMap=T.displacementMap,I.displacementScale=T.displacementScale,I.displacementBias=T.displacementBias,I.wireframeLinewidth=T.wireframeLinewidth,I.linewidth=T.linewidth,O.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const F=t.properties.get(I);F.light=O}return I}function R(D,T,O,L,I,B){if(D.visible===!1)return;if(D.layers.test(I)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&B===gg)&&(!D.frustumCulled||D.intersectsFrustum(i))){D.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,D.matrixWorld);const j=e.update(D),Y=D.material;if(Array.isArray(Y)){const H=j.groups;for(let K=0,Z=H.length;K<Z;K++){const Q=H[K],$=Y[Q.materialIndex];if($&&$.visible){const re=C(D,$,L,B);D.onBeforeShadow(t,D,T,O,j,re,Q),t.renderBufferDirect(O,null,j,re,D,Q),D.onAfterShadow(t,D,T,O,j,re,Q)}}}else if(Y.visible){const H=C(D,Y,L,B);D.onBeforeShadow(t,D,T,O,j,H,null),t.renderBufferDirect(O,null,j,H,D,null),D.onAfterShadow(t,D,T,O,j,H,null)}}const W=D.children;for(let j=0,Y=W.length;j<Y;j++)R(W[j],T,O,L,I,B)}function P(D){D.target.removeEventListener("dispose",P);for(const O in f){const L=f[O],I=D.target.uuid;I in L&&(L[I].dispose(),delete L[I])}}}function RFe(t,e){function n(){let ee=!1;const Re=new kn;let Me=null;const We=new kn(0,0,0,0);return{setMask:function(Ve){Me!==Ve&&!ee&&(t.colorMask(Ve,Ve,Ve,Ve),Me=Ve)},setLocked:function(Ve){ee=Ve},setClear:function(Ve,Ge,pt,xt,Fe){Fe===!0&&(Ve*=xt,Ge*=xt,pt*=xt),Re.set(Ve,Ge,pt,xt),We.equals(Re)===!1&&(t.clearColor(Ve,Ge,pt,xt),We.copy(Re))},reset:function(){ee=!1,Me=null,We.set(-1,0,0,0)}}}function i(){let ee=!1,Re=!1,Me=null,We=null,Ve=null;return{setReversed:function(Ge){if(Re!==Ge){const pt=e.get("EXT_clip_control");Ge?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),Re=Ge;const xt=Ve;Ve=null,this.setClear(xt)}},getReversed:function(){return Re},setTest:function(Ge){Ge?ce(t.DEPTH_TEST):oe(t.DEPTH_TEST)},setMask:function(Ge){Me!==Ge&&!ee&&(t.depthMask(Ge),Me=Ge)},setFunc:function(Ge){if(Re&&(Ge=qIe[Ge]),We!==Ge){switch(Ge){case jR:t.depthFunc(t.NEVER);break;case VR:t.depthFunc(t.ALWAYS);break;case HR:t.depthFunc(t.LESS);break;case yg:t.depthFunc(t.LEQUAL);break;case GR:t.depthFunc(t.EQUAL);break;case WR:t.depthFunc(t.GEQUAL);break;case $R:t.depthFunc(t.GREATER);break;case XR:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}We=Ge}},setLocked:function(Ge){ee=Ge},setClear:function(Ge){Ve!==Ge&&(Ve=Ge,Re&&(Ge=1-Ge),t.clearDepth(Ge))},reset:function(){ee=!1,Me=null,We=null,Ve=null,Re=!1}}}function r(){let ee=!1,Re=null,Me=null,We=null,Ve=null,Ge=null,pt=null,xt=null,Fe=null;return{setTest:function(ot){ee||(ot?ce(t.STENCIL_TEST):oe(t.STENCIL_TEST))},setMask:function(ot){Re!==ot&&!ee&&(t.stencilMask(ot),Re=ot)},setFunc:function(ot,Ot,et){(Me!==ot||We!==Ot||Ve!==et)&&(t.stencilFunc(ot,Ot,et),Me=ot,We=Ot,Ve=et)},setOp:function(ot,Ot,et){(Ge!==ot||pt!==Ot||xt!==et)&&(t.stencilOp(ot,Ot,et),Ge=ot,pt=Ot,xt=et)},setLocked:function(ot){ee=ot},setClear:function(ot){Fe!==ot&&(t.clearStencil(ot),Fe=ot)},reset:function(){ee=!1,Re=null,Me=null,We=null,Ve=null,Ge=null,pt=null,xt=null,Fe=null}}}const a=new n,s=new i,l=new r;let u={};const f=new WeakMap;let h={},p={},m={},v=new WeakMap,x=[],b=null,y=!1,_=null,M=null,C=null,R=null,P=null,D=null,T=null,O=new Ct(0,0,0),L=0,I=!1,B=null,F=null,W=null,j=null,Y=null;const H=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,Z=0;const Q=t.getParameter(t.VERSION);Q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(Q)[1]),K=Z>=1):Q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),K=Z>=2);let $=null,re={};const xe=t.getParameter(t.SCISSOR_BOX),we=t.getParameter(t.VIEWPORT),U=new kn().fromArray(xe),X=new kn().fromArray(we);function J(ee,Re,Me,We){const Ve=new Uint8Array(4),Ge=t.createTexture();t.bindTexture(ee,Ge),t.texParameteri(ee,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(ee,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let pt=0;pt<Me;pt++)ee===t.TEXTURE_3D||ee===t.TEXTURE_2D_ARRAY?t.texImage3D(Re,0,t.RGBA,1,1,We,0,t.RGBA,t.UNSIGNED_BYTE,Ve):t.texImage2D(Re+pt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Ve);return Ge}const ie={};ie[t.TEXTURE_2D]=J(t.TEXTURE_2D,t.TEXTURE_2D,1),ie[t.TEXTURE_CUBE_MAP]=J(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[t.TEXTURE_2D_ARRAY]=J(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ie[t.TEXTURE_3D]=J(t.TEXTURE_3D,t.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),l.setClear(0),ce(t.DEPTH_TEST),s.setFunc(yg),tt(!1),nt(n$),ce(t.CULL_FACE),Ke(th);function ce(ee){h[ee]!==!0&&(t.enable(ee),h[ee]=!0)}function oe(ee){h[ee]!==!1&&(t.disable(ee),h[ee]=!1)}function me(ee,Re){return m[ee]!==Re?(t.bindFramebuffer(ee,Re),m[ee]=Re,ee===t.DRAW_FRAMEBUFFER&&(m[t.FRAMEBUFFER]=Re),ee===t.FRAMEBUFFER&&(m[t.DRAW_FRAMEBUFFER]=Re),!0):!1}function ue(ee,Re){let Me=x,We=!1;if(ee){Me=v.get(Re),Me===void 0&&(Me=[],v.set(Re,Me));const Ve=ee.textures;if(Me.length!==Ve.length||Me[0]!==t.COLOR_ATTACHMENT0){for(let Ge=0,pt=Ve.length;Ge<pt;Ge++)Me[Ge]=t.COLOR_ATTACHMENT0+Ge;Me.length=Ve.length,We=!0}}else Me[0]!==t.BACK&&(Me[0]=t.BACK,We=!0);We&&t.drawBuffers(Me)}function te(ee){return b!==ee?(t.useProgram(ee),b=ee,!0):!1}const Le={[nh]:t.FUNC_ADD,[dIe]:t.FUNC_SUBTRACT,[hIe]:t.FUNC_REVERSE_SUBTRACT};Le[pIe]=t.MIN,Le[mIe]=t.MAX;const Oe={[gIe]:t.ZERO,[vIe]:t.ONE,[yIe]:t.SRC_COLOR,[o$]:t.SRC_ALPHA,[AIe]:t.SRC_ALPHA_SATURATE,[SIe]:t.DST_COLOR,[bIe]:t.DST_ALPHA,[xIe]:t.ONE_MINUS_SRC_COLOR,[s$]:t.ONE_MINUS_SRC_ALPHA,[wIe]:t.ONE_MINUS_DST_COLOR,[_Ie]:t.ONE_MINUS_DST_ALPHA,[EIe]:t.CONSTANT_COLOR,[MIe]:t.ONE_MINUS_CONSTANT_COLOR,[TIe]:t.CONSTANT_ALPHA,[CIe]:t.ONE_MINUS_CONSTANT_ALPHA};function Ke(ee,Re,Me,We,Ve,Ge,pt,xt,Fe,ot){if(ee===th){y===!0&&(oe(t.BLEND),y=!1);return}if(y===!1&&(ce(t.BLEND),y=!0),ee!==fIe){if(ee!==_||ot!==I){if((M!==nh||P!==nh)&&(t.blendEquation(t.FUNC_ADD),M=nh,P=nh),ot)switch(ee){case vg:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case i$:t.blendFunc(t.ONE,t.ONE);break;case r$:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case a$:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Tt("WebGLState: Invalid blending: ",ee);break}else switch(ee){case vg:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case i$:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case r$:Tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case a$:Tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Tt("WebGLState: Invalid blending: ",ee);break}C=null,R=null,D=null,T=null,O.set(0,0,0),L=0,_=ee,I=ot}return}Ve=Ve||Re,Ge=Ge||Me,pt=pt||We,(Re!==M||Ve!==P)&&(t.blendEquationSeparate(Le[Re],Le[Ve]),M=Re,P=Ve),(Me!==C||We!==R||Ge!==D||pt!==T)&&(t.blendFuncSeparate(Oe[Me],Oe[We],Oe[Ge],Oe[pt]),C=Me,R=We,D=Ge,T=pt),(xt.equals(O)===!1||Fe!==L)&&(t.blendColor(xt.r,xt.g,xt.b,Fe),O.copy(xt),L=Fe),_=ee,I=!1}function Qe(ee,Re){ee.side===rs?oe(t.CULL_FACE):ce(t.CULL_FACE);let Me=ee.side===Lr;Re&&(Me=!Me),tt(Me),ee.blending===vg&&ee.transparent===!1?Ke(th):Ke(ee.blending,ee.blendEquation,ee.blendSrc,ee.blendDst,ee.blendEquationAlpha,ee.blendSrcAlpha,ee.blendDstAlpha,ee.blendColor,ee.blendAlpha,ee.premultipliedAlpha),s.setFunc(ee.depthFunc),s.setTest(ee.depthTest),s.setMask(ee.depthWrite),a.setMask(ee.colorWrite);const We=ee.stencilWrite;l.setTest(We),We&&(l.setMask(ee.stencilWriteMask),l.setFunc(ee.stencilFunc,ee.stencilRef,ee.stencilFuncMask),l.setOp(ee.stencilFail,ee.stencilZFail,ee.stencilZPass)),bt(ee.polygonOffset,ee.polygonOffsetFactor,ee.polygonOffsetUnits),ee.alphaToCoverage===!0?ce(t.SAMPLE_ALPHA_TO_COVERAGE):oe(t.SAMPLE_ALPHA_TO_COVERAGE)}function tt(ee){B!==ee&&(ee?t.frontFace(t.CW):t.frontFace(t.CCW),B=ee)}function nt(ee){ee!==lIe?(ce(t.CULL_FACE),ee!==F&&(ee===n$?t.cullFace(t.BACK):ee===cIe?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):oe(t.CULL_FACE),F=ee}function Ft(ee){ee!==W&&(K&&t.lineWidth(ee),W=ee)}function bt(ee,Re,Me){ee?(ce(t.POLYGON_OFFSET_FILL),(j!==Re||Y!==Me)&&(j=Re,Y=Me,s.getReversed()&&(Re=-Re,Me=-Me),t.polygonOffset(Re,Me))):oe(t.POLYGON_OFFSET_FILL)}function Rt(ee){ee?ce(t.SCISSOR_TEST):oe(t.SCISSOR_TEST)}function Pt(ee){ee===void 0&&(ee=t.TEXTURE0+H-1),$!==ee&&(t.activeTexture(ee),$=ee)}function ze(ee,Re,Me){Me===void 0&&($===null?Me=t.TEXTURE0+H-1:Me=$);let We=re[Me];We===void 0&&(We={type:void 0,texture:void 0},re[Me]=We),(We.type!==ee||We.texture!==Re)&&($!==Me&&(t.activeTexture(Me),$=Me),t.bindTexture(ee,Re||ie[ee]),We.type=ee,We.texture=Re)}function ae(){const ee=re[$];ee!==void 0&&ee.type!==void 0&&(t.bindTexture(ee.type,null),ee.type=void 0,ee.texture=void 0)}function Wt(){try{t.compressedTexImage2D(...arguments)}catch(ee){Tt("WebGLState:",ee)}}function It(){try{t.compressedTexImage3D(...arguments)}catch(ee){Tt("WebGLState:",ee)}}function At(){try{t.texSubImage2D(...arguments)}catch(ee){Tt("WebGLState:",ee)}}function He(){try{t.texSubImage3D(...arguments)}catch(ee){Tt("WebGLState:",ee)}}function Vt(){try{t.compressedTexSubImage2D(...arguments)}catch(ee){Tt("WebGLState:",ee)}}function ke(){try{t.compressedTexSubImage3D(...arguments)}catch(ee){Tt("WebGLState:",ee)}}function Ue(){try{t.texStorage2D(...arguments)}catch(ee){Tt("WebGLState:",ee)}}function q(){try{t.texStorage3D(...arguments)}catch(ee){Tt("WebGLState:",ee)}}function z(){try{t.texImage2D(...arguments)}catch(ee){Tt("WebGLState:",ee)}}function de(){try{t.texImage3D(...arguments)}catch(ee){Tt("WebGLState:",ee)}}function Ie(ee){return p[ee]!==void 0?p[ee]:t.getParameter(ee)}function Ce(ee,Re){p[ee]!==Re&&(t.pixelStorei(ee,Re),p[ee]=Re)}function Be(ee){U.equals(ee)===!1&&(t.scissor(ee.x,ee.y,ee.z,ee.w),U.copy(ee))}function je(ee){X.equals(ee)===!1&&(t.viewport(ee.x,ee.y,ee.z,ee.w),X.copy(ee))}function Ee(ee,Re){let Me=f.get(Re);Me===void 0&&(Me=new WeakMap,f.set(Re,Me));let We=Me.get(ee);We===void 0&&(We=t.getUniformBlockIndex(Re,ee.name),t.uniformBlockBinding(Re,We,We),Me.set(ee,We))}function Pe(ee,Re,Me){const Ve=f.get(Re).get(ee);u[Ve]!==Me&&(t.bindBufferBase(t.UNIFORM_BUFFER,Ve,Me),u[Ve]=Me)}function $e(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),s.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},p={},$=null,re={},m={},u={},v=new WeakMap,x=[],b=null,y=!1,_=null,M=null,C=null,R=null,P=null,D=null,T=null,O=new Ct(0,0,0),L=0,I=!1,B=null,F=null,W=null,j=null,Y=null,U.set(0,0,t.canvas.width,t.canvas.height),X.set(0,0,t.canvas.width,t.canvas.height),a.reset(),s.reset(),l.reset()}return{buffers:{color:a,depth:s,stencil:l},enable:ce,disable:oe,bindFramebuffer:me,drawBuffers:ue,useProgram:te,setBlending:Ke,setMaterial:Qe,setFlipSided:tt,setCullFace:nt,setLineWidth:Ft,setPolygonOffset:bt,setScissorTest:Rt,activeTexture:Pt,bindTexture:ze,unbindTexture:ae,compressedTexImage2D:Wt,compressedTexImage3D:It,texImage2D:z,texImage3D:de,pixelStorei:Ce,getParameter:Ie,updateUBOMapping:Ee,uniformBlockBinding:Pe,texStorage2D:Ue,texStorage3D:q,texSubImage2D:At,texSubImage3D:He,compressedTexSubImage2D:Vt,compressedTexSubImage3D:ke,scissor:Be,viewport:je,reset:$e}}function PFe(t,e,n,i,r,a,s){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new tn,h=new WeakMap,p=new Set;let m;const v=new WeakMap,x=new Set,b=new FinalizationRegistry(q=>x.delete(q));let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(q,z){return y?new OffscreenCanvas(q,z):Eg("canvas")}function M(q,z,de){let Ie=1;const Ce=Ue(q);if((Ce.width>de||Ce.height>de)&&(Ie=de/Math.max(Ce.width,Ce.height)),Ie<1)if(typeof HTMLImageElement<"u"&&q instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&q instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&q instanceof ImageBitmap||typeof VideoFrame<"u"&&q instanceof VideoFrame){const Be=Math.floor(Ie*Ce.width),je=Math.floor(Ie*Ce.height);m===void 0&&(m=_(Be,je));const Ee=z?_(Be,je):m;return Ee.width=Be,Ee.height=je,Ee.getContext("2d").drawImage(q,0,0,Be,je),vt("WebGLRenderer: Texture has been resized from ("+Ce.width+"x"+Ce.height+") to ("+Be+"x"+je+")."),Ee}else return"data"in q&&vt("WebGLRenderer: Image in DataTexture is too big ("+Ce.width+"x"+Ce.height+")."),q;return q}function C(q){return q.generateMipmaps}function R(q){t.generateMipmap(q)}function P(q){return q.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:q.isWebGL3DRenderTarget?t.TEXTURE_3D:q.isWebGLArrayRenderTarget||q.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function D(q,z,de,Ie,Ce,Be=!1){if(q!==null){if(t[q]!==void 0)return t[q];vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+q+"'")}let je;Ie&&(je=e.get("EXT_texture_norm16"),je||vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Ee=z;if(z===t.RED&&(de===t.FLOAT&&(Ee=t.R32F),de===t.HALF_FLOAT&&(Ee=t.R16F),de===t.UNSIGNED_BYTE&&(Ee=t.R8),de===t.UNSIGNED_SHORT&&je&&(Ee=je.R16_EXT),de===t.SHORT&&je&&(Ee=je.R16_SNORM_EXT)),z===t.RED_INTEGER&&(de===t.UNSIGNED_BYTE&&(Ee=t.R8UI),de===t.UNSIGNED_SHORT&&(Ee=t.R16UI),de===t.UNSIGNED_INT&&(Ee=t.R32UI),de===t.BYTE&&(Ee=t.R8I),de===t.SHORT&&(Ee=t.R16I),de===t.INT&&(Ee=t.R32I)),z===t.RG&&(de===t.FLOAT&&(Ee=t.RG32F),de===t.HALF_FLOAT&&(Ee=t.RG16F),de===t.UNSIGNED_BYTE&&(Ee=t.RG8),de===t.UNSIGNED_SHORT&&je&&(Ee=je.RG16_EXT),de===t.SHORT&&je&&(Ee=je.RG16_SNORM_EXT)),z===t.RG_INTEGER&&(de===t.UNSIGNED_BYTE&&(Ee=t.RG8UI),de===t.UNSIGNED_SHORT&&(Ee=t.RG16UI),de===t.UNSIGNED_INT&&(Ee=t.RG32UI),de===t.BYTE&&(Ee=t.RG8I),de===t.SHORT&&(Ee=t.RG16I),de===t.INT&&(Ee=t.RG32I)),z===t.RGB_INTEGER&&(de===t.UNSIGNED_BYTE&&(Ee=t.RGB8UI),de===t.UNSIGNED_SHORT&&(Ee=t.RGB16UI),de===t.UNSIGNED_INT&&(Ee=t.RGB32UI),de===t.BYTE&&(Ee=t.RGB8I),de===t.SHORT&&(Ee=t.RGB16I),de===t.INT&&(Ee=t.RGB32I)),z===t.RGBA_INTEGER&&(de===t.UNSIGNED_BYTE&&(Ee=t.RGBA8UI),de===t.UNSIGNED_SHORT&&(Ee=t.RGBA16UI),de===t.UNSIGNED_INT&&(Ee=t.RGBA32UI),de===t.BYTE&&(Ee=t.RGBA8I),de===t.SHORT&&(Ee=t.RGBA16I),de===t.INT&&(Ee=t.RGBA32I)),z===t.RGB&&(de===t.UNSIGNED_SHORT&&je&&(Ee=je.RGB16_EXT),de===t.SHORT&&je&&(Ee=je.RGB16_SNORM_EXT),de===t.UNSIGNED_INT_5_9_9_9_REV&&(Ee=t.RGB9_E5),de===t.UNSIGNED_INT_10F_11F_11F_REV&&(Ee=t.R11F_G11F_B10F)),z===t.RGBA){const Pe=Be?m_:Yt.getTransfer(Ce);de===t.FLOAT&&(Ee=t.RGBA32F),de===t.HALF_FLOAT&&(Ee=t.RGBA16F),de===t.UNSIGNED_BYTE&&(Ee=Pe===bn?t.SRGB8_ALPHA8:t.RGBA8),de===t.UNSIGNED_SHORT&&je&&(Ee=je.RGBA16_EXT),de===t.SHORT&&je&&(Ee=je.RGBA16_SNORM_EXT),de===t.UNSIGNED_SHORT_4_4_4_4&&(Ee=t.RGBA4),de===t.UNSIGNED_SHORT_5_5_5_1&&(Ee=t.RGB5_A1)}return(Ee===t.R16F||Ee===t.R32F||Ee===t.RG16F||Ee===t.RG32F||Ee===t.RGBA16F||Ee===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Ee}function T(q,z){let de;return q?z===null||z===ss||z===ah?de=t.DEPTH24_STENCIL8:z===Ta?de=t.DEPTH32F_STENCIL8:z===_g&&(de=t.DEPTH24_STENCIL8,vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):z===null||z===ss||z===ah?de=t.DEPTH_COMPONENT24:z===Ta?de=t.DEPTH_COMPONENT32F:z===_g&&(de=t.DEPTH_COMPONENT16),de}function O(q,z){return C(q)===!0||q.isFramebufferTexture&&q.minFilter!==Pi&&q.minFilter!==er?Math.log2(Math.max(z.width,z.height))+1:q.mipmaps.length>0?q.mipmaps.length:q.isCompressedTexture&&Array.isArray(q.image)?z.mipmaps.length:1}function L(q){const z=new WeakRef(q);i.get(q).__ref=z,x.add(z),b.register(q,z,z)}function I(q){const z=i.get(q).__ref;z!==void 0&&(x.delete(z),b.unregister(z))}function B(q){W(q.target)}function F(q){j(q.target)}function W(q){q.removeEventListener("dispose",B),I(q),H(q),q.isVideoTexture&&h.delete(q),q.isHTMLTexture&&p.delete(q)}function j(q){q.removeEventListener("dispose",F),I(q),Z(q)}function Y(){for(const q of x){const z=q.deref();z!==void 0&&(z.isRenderTarget===!0?j(z):W(z))}x.clear(),p.clear()}function H(q){const z=i.get(q);if(z.__webglInit===void 0)return;const de=q.source,Ie=v.get(de);if(Ie){const Ce=Ie[z.__cacheKey];Ce.usedTimes--,Ce.usedTimes===0&&K(q),Object.keys(Ie).length===0&&v.delete(de)}i.remove(q)}function K(q){const z=i.get(q);t.deleteTexture(z.__webglTexture);const de=q.source,Ie=v.get(de);delete Ie[z.__cacheKey],s.memory.textures--}function Z(q){const z=i.get(q);z.__depthDisposeCallback&&z.__depthDisposeCallback();const de=q.depthTexture;if(de&&de.renderTarget===q&&W(de),q.isWebGLCubeRenderTarget)for(let Ce=0;Ce<6;Ce++){if(Array.isArray(z.__webglFramebuffer[Ce]))for(let Be=0;Be<z.__webglFramebuffer[Ce].length;Be++)t.deleteFramebuffer(z.__webglFramebuffer[Ce][Be]);else t.deleteFramebuffer(z.__webglFramebuffer[Ce]);z.__webglDepthbuffer&&t.deleteRenderbuffer(z.__webglDepthbuffer[Ce])}else{if(Array.isArray(z.__webglFramebuffer))for(let Ce=0;Ce<z.__webglFramebuffer.length;Ce++)t.deleteFramebuffer(z.__webglFramebuffer[Ce]);else t.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&t.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&t.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let Ce=0;Ce<z.__webglColorRenderbuffer.length;Ce++)z.__webglColorRenderbuffer[Ce]&&t.deleteRenderbuffer(z.__webglColorRenderbuffer[Ce]);z.__webglDepthRenderbuffer&&t.deleteRenderbuffer(z.__webglDepthRenderbuffer)}const Ie=q.textures;for(let Ce=0,Be=Ie.length;Ce<Be;Ce++){const je=i.get(Ie[Ce]);je.__webglTexture&&(t.deleteTexture(je.__webglTexture),s.memory.textures--),i.remove(Ie[Ce])}i.remove(q)}let Q=0;function $(){Q=0}function re(){return Q}function xe(q){Q=q}function we(){const q=Q;return q>=r.maxTextures&&vt("WebGLTextures: Trying to use "+(q+1)+" texture units while this GPU supports only "+r.maxTextures),Q+=1,q}function U(q){const z=[];return z.push(q.wrapS),z.push(q.wrapT),z.push(q.wrapR||0),z.push(q.magFilter),z.push(q.minFilter),z.push(q.anisotropy),z.push(q.internalFormat),z.push(q.format),z.push(q.type),z.push(q.generateMipmaps),z.push(q.mipmapsAutoUpdate),z.push(q.premultiplyAlpha),z.push(q.flipY),z.push(q.unpackAlignment),z.push(q.colorSpace),z.join()}function X(q,z){const de=i.get(q);if(q.isVideoTexture&&Vt(q),q.isRenderTargetTexture===!1&&q.isExternalTexture!==!0&&q.version>0&&de.__version!==q.version){const Ie=q.image;if(Ie===null)vt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ie.complete===!1)vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Qe(de,q,z);return}}else q.isExternalTexture&&(de.__webglTexture=q.sourceTexture?q.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,de.__webglTexture,t.TEXTURE0+z)}function J(q,z){const de=i.get(q);if(q.isRenderTargetTexture===!1&&q.version>0&&de.__version!==q.version){Qe(de,q,z);return}else q.isExternalTexture&&(de.__webglTexture=q.sourceTexture?q.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,de.__webglTexture,t.TEXTURE0+z)}function ie(q,z){const de=i.get(q);if(q.isRenderTargetTexture===!1&&q.version>0&&de.__version!==q.version){Qe(de,q,z);return}n.bindTexture(t.TEXTURE_3D,de.__webglTexture,t.TEXTURE0+z)}function ce(q,z){const de=i.get(q);if(q.version>0&&de.__version!==q.version){tt(de,q,z);return}n.bindTexture(t.TEXTURE_CUBE_MAP,de.__webglTexture,t.TEXTURE0+z)}const oe={[rh]:t.REPEAT,[as]:t.CLAMP_TO_EDGE,[o_]:t.MIRRORED_REPEAT},me={[Pi]:t.NEAREST,[v$]:t.NEAREST_MIPMAP_NEAREST,[bg]:t.NEAREST_MIPMAP_LINEAR,[er]:t.LINEAR,[s_]:t.LINEAR_MIPMAP_NEAREST,[os]:t.LINEAR_MIPMAP_LINEAR},ue={[FIe]:t.NEVER,[R$]:t.ALWAYS,[zIe]:t.LESS,[T$]:t.LEQUAL,[jIe]:t.EQUAL,[C$]:t.GEQUAL,[VIe]:t.GREATER,[HIe]:t.NOTEQUAL};function te(q,z){if(z.type===Ta&&e.has("OES_texture_float_linear")===!1&&(z.magFilter===er||z.magFilter===s_||z.magFilter===bg||z.magFilter===os||z.minFilter===er||z.minFilter===s_||z.minFilter===bg||z.minFilter===os)&&vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(q,t.TEXTURE_WRAP_S,oe[z.wrapS]),t.texParameteri(q,t.TEXTURE_WRAP_T,oe[z.wrapT]),(q===t.TEXTURE_3D||q===t.TEXTURE_2D_ARRAY)&&t.texParameteri(q,t.TEXTURE_WRAP_R,oe[z.wrapR]),t.texParameteri(q,t.TEXTURE_MAG_FILTER,me[z.magFilter]),t.texParameteri(q,t.TEXTURE_MIN_FILTER,me[z.minFilter]),z.compareFunction&&(t.texParameteri(q,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(q,t.TEXTURE_COMPARE_FUNC,ue[z.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===Pi||z.minFilter!==bg&&z.minFilter!==os||z.type===Ta&&e.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||i.get(z).__currentAnisotropy){const de=e.get("EXT_texture_filter_anisotropic");t.texParameterf(q,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,r.getMaxAnisotropy())),i.get(z).__currentAnisotropy=z.anisotropy}}}function Le(q,z){let de=!1;q.__webglInit===void 0&&(q.__webglInit=!0,z.addEventListener("dispose",B),L(z));const Ie=z.source;let Ce=v.get(Ie);Ce===void 0&&(Ce={},v.set(Ie,Ce));const Be=U(z);if(Be!==q.__cacheKey){Ce[Be]===void 0&&(Ce[Be]={texture:t.createTexture(),usedTimes:0},s.memory.textures++,de=!0),Ce[Be].usedTimes++;const je=Ce[q.__cacheKey];je!==void 0&&(Ce[q.__cacheKey].usedTimes--,je.usedTimes===0&&K(z)),q.__cacheKey=Be,q.__webglTexture=Ce[Be].texture}return de}function Oe(q,z,de){return Math.floor(Math.floor(q/de)/z)}function Ke(q,z,de,Ie){const Be=q.updateRanges;if(Be.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,z.width,z.height,de,Ie,z.data);else{Be.sort((ee,Re)=>ee.start-Re.start);let je=0;for(let ee=1;ee<Be.length;ee++){const Re=Be[je],Me=Be[ee],We=Re.start+Re.count,Ve=Oe(Me.start,z.width,4),Ge=Oe(Re.start,z.width,4);Me.start<=We+1&&Ve===Ge&&Oe(Me.start+Me.count-1,z.width,4)===Ve?Re.count=Math.max(Re.count,Me.start+Me.count-Re.start):(++je,Be[je]=Me)}Be.length=je+1;const Ee=n.getParameter(t.UNPACK_ROW_LENGTH),Pe=n.getParameter(t.UNPACK_SKIP_PIXELS),$e=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,z.width);for(let ee=0,Re=Be.length;ee<Re;ee++){const Me=Be[ee],We=Math.floor(Me.start/4),Ve=Math.ceil(Me.count/4),Ge=We%z.width,pt=Math.floor(We/z.width),xt=Ve,Fe=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Ge),n.pixelStorei(t.UNPACK_SKIP_ROWS,pt),n.texSubImage2D(t.TEXTURE_2D,0,Ge,pt,xt,Fe,de,Ie,z.data)}q.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Ee),n.pixelStorei(t.UNPACK_SKIP_PIXELS,Pe),n.pixelStorei(t.UNPACK_SKIP_ROWS,$e)}}function Qe(q,z,de){let Ie=t.TEXTURE_2D;(z.isDataArrayTexture||z.isCompressedArrayTexture)&&(Ie=t.TEXTURE_2D_ARRAY),z.isData3DTexture&&(Ie=t.TEXTURE_3D);const Ce=Le(q,z),Be=z.source;n.bindTexture(Ie,q.__webglTexture,t.TEXTURE0+de);const je=i.get(Be);if(Be.version!==je.__version||Ce===!0){if(n.activeTexture(t.TEXTURE0+de),(typeof ImageBitmap<"u"&&z.image instanceof ImageBitmap)===!1){const Fe=Yt.getPrimaries(Yt.workingColorSpace),ot=z.colorSpace===dc?null:Yt.getPrimaries(z.colorSpace),Ot=z.colorSpace===dc||Fe===ot?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,z.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}n.pixelStorei(t.UNPACK_ALIGNMENT,z.unpackAlignment);let Pe=M(z.image,!1,r.maxTextureSize);Pe=ke(z,Pe);const $e=a.convert(z.format,z.colorSpace),ee=a.convert(z.type);let Re=D(z.internalFormat,$e,ee,z.normalized,z.colorSpace,z.isVideoTexture);te(Ie,z);let Me;const We=z.mipmaps,Ve=z.isVideoTexture!==!0,Ge=je.__version===void 0||Ce===!0,pt=Be.dataReady,xt=O(z,Pe);if(z.isDepthTexture)Re=T(z.format===fc,z.type),Ge&&(Ve?n.texStorage2D(t.TEXTURE_2D,1,Re,Pe.width,Pe.height):n.texImage2D(t.TEXTURE_2D,0,Re,Pe.width,Pe.height,0,$e,ee,null));else if(z.isDataTexture)if(We.length>0){Ve&&Ge&&n.texStorage2D(t.TEXTURE_2D,xt,Re,We[0].width,We[0].height);for(let Fe=0,ot=We.length;Fe<ot;Fe++)Me=We[Fe],Ve?pt&&n.texSubImage2D(t.TEXTURE_2D,Fe,0,0,Me.width,Me.height,$e,ee,Me.data):n.texImage2D(t.TEXTURE_2D,Fe,Re,Me.width,Me.height,0,$e,ee,Me.data);z.generateMipmaps=!1}else Ve?(Ge&&n.texStorage2D(t.TEXTURE_2D,xt,Re,Pe.width,Pe.height),pt&&Ke(z,Pe,$e,ee)):n.texImage2D(t.TEXTURE_2D,0,Re,Pe.width,Pe.height,0,$e,ee,Pe.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){Ve&&Ge&&n.texStorage3D(t.TEXTURE_2D_ARRAY,xt,Re,We[0].width,We[0].height,Pe.depth);for(let Fe=0,ot=We.length;Fe<ot;Fe++)if(Me=We[Fe],z.format!==lo)if($e!==null)if(Ve){if(pt)if(z.layerUpdates.size>0){const Ot=FX(Me.width,Me.height,z.format,z.type);for(const et of z.layerUpdates){const hn=Me.data.subarray(et*Ot/Me.data.BYTES_PER_ELEMENT,(et+1)*Ot/Me.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Fe,0,0,et,Me.width,Me.height,1,$e,hn)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Fe,0,0,0,Me.width,Me.height,Pe.depth,$e,Me.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,Fe,Re,Me.width,Me.height,Pe.depth,0,Me.data,0,0);else vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?pt&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,Fe,0,0,0,Me.width,Me.height,Pe.depth,$e,ee,Me.data):n.texImage3D(t.TEXTURE_2D_ARRAY,Fe,Re,Me.width,Me.height,Pe.depth,0,$e,ee,Me.data);z.layerUpdates.size>0&&z.clearLayerUpdates()}else{Ve&&Ge&&n.texStorage2D(t.TEXTURE_2D,xt,Re,We[0].width,We[0].height);for(let Fe=0,ot=We.length;Fe<ot;Fe++)Me=We[Fe],z.format!==lo?$e!==null?Ve?pt&&n.compressedTexSubImage2D(t.TEXTURE_2D,Fe,0,0,Me.width,Me.height,$e,Me.data):n.compressedTexImage2D(t.TEXTURE_2D,Fe,Re,Me.width,Me.height,0,Me.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?pt&&n.texSubImage2D(t.TEXTURE_2D,Fe,0,0,Me.width,Me.height,$e,ee,Me.data):n.texImage2D(t.TEXTURE_2D,Fe,Re,Me.width,Me.height,0,$e,ee,Me.data)}else if(z.isDataArrayTexture)if(Ve){if(Ge&&n.texStorage3D(t.TEXTURE_2D_ARRAY,xt,Re,Pe.width,Pe.height,Pe.depth),pt)if(z.layerUpdates.size>0){const Fe=FX(Pe.width,Pe.height,z.format,z.type);for(const ot of z.layerUpdates){const Ot=Pe.data.subarray(ot*Fe/Pe.data.BYTES_PER_ELEMENT,(ot+1)*Fe/Pe.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ot,Pe.width,Pe.height,1,$e,ee,Ot)}z.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Pe.width,Pe.height,Pe.depth,$e,ee,Pe.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Re,Pe.width,Pe.height,Pe.depth,0,$e,ee,Pe.data);else if(z.isData3DTexture)Ve?(Ge&&n.texStorage3D(t.TEXTURE_3D,xt,Re,Pe.width,Pe.height,Pe.depth),pt&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Pe.width,Pe.height,Pe.depth,$e,ee,Pe.data)):n.texImage3D(t.TEXTURE_3D,0,Re,Pe.width,Pe.height,Pe.depth,0,$e,ee,Pe.data);else if(z.isFramebufferTexture){if(Ge)if(Ve)n.texStorage2D(t.TEXTURE_2D,xt,Re,Pe.width,Pe.height);else{let Fe=Pe.width,ot=Pe.height;for(let Ot=0;Ot<xt;Ot++)n.texImage2D(t.TEXTURE_2D,Ot,Re,Fe,ot,0,$e,ee,null),Fe>>=1,ot>>=1}}else if(z.isHTMLTexture){if("texElementImage2D"in t){const Fe=t.canvas;if(Fe.hasAttribute("layoutsubtree")||Fe.setAttribute("layoutsubtree","true"),Pe.parentNode!==Fe){Fe.appendChild(Pe),p.add(z),Fe.onpaint=ot=>{const Ot=ot.changedElements;for(const et of p)Ot.includes(et.image)&&(et.needsUpdate=!0)},Fe.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,Pe);else{const Ot=t.RGBA,et=t.RGBA,hn=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Ot,et,hn,Pe)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(We.length>0){if(Ve&&Ge){const Fe=Ue(We[0]);n.texStorage2D(t.TEXTURE_2D,xt,Re,Fe.width,Fe.height)}for(let Fe=0,ot=We.length;Fe<ot;Fe++)Me=We[Fe],Ve?pt&&n.texSubImage2D(t.TEXTURE_2D,Fe,0,0,$e,ee,Me):n.texImage2D(t.TEXTURE_2D,Fe,Re,$e,ee,Me);z.generateMipmaps=!1}else if(Ve){if(Ge){const Fe=Ue(Pe);n.texStorage2D(t.TEXTURE_2D,xt,Re,Fe.width,Fe.height)}pt&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,$e,ee,Pe)}else n.texImage2D(t.TEXTURE_2D,0,Re,$e,ee,Pe);C(z)&&z.mipmapsAutoUpdate===!0&&R(Ie),je.__version=Be.version,z.onUpdate&&z.onUpdate(z)}q.__version=z.version}function tt(q,z,de){if(z.image.length!==6)return;const Ie=Le(q,z),Ce=z.source;n.bindTexture(t.TEXTURE_CUBE_MAP,q.__webglTexture,t.TEXTURE0+de);const Be=i.get(Ce);if(Ce.version!==Be.__version||Ie===!0){n.activeTexture(t.TEXTURE0+de);const je=Yt.getPrimaries(Yt.workingColorSpace),Ee=z.colorSpace===dc?null:Yt.getPrimaries(z.colorSpace),Pe=z.colorSpace===dc||je===Ee?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,z.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,z.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);const $e=z.isCompressedTexture||z.image[0].isCompressedTexture,ee=z.image[0]&&z.image[0].isDataTexture,Re=[];for(let et=0;et<6;et++)!$e&&!ee?Re[et]=M(z.image[et],!0,r.maxCubemapSize):Re[et]=ee?z.image[et].image:z.image[et],Re[et]=ke(z,Re[et]);const Me=Re[0],We=a.convert(z.format,z.colorSpace),Ve=a.convert(z.type);let Ge=D(z.internalFormat,We,Ve,z.normalized,z.colorSpace);const pt=z.isVideoTexture!==!0,xt=Be.__version===void 0||Ie===!0,Fe=Ce.dataReady;let ot=O(z,Me);te(t.TEXTURE_CUBE_MAP,z);let Ot;if(z.isDepthTexture){if(Ge=T(z.format===fc,z.type),xt)if(pt)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Ge,Me.width,Me.height);else for(let et=0;et<6;et++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Ge,Me.width,Me.height,0,We,Ve,null)}else if($e){pt&&xt&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ot,Ge,Me.width,Me.height);for(let et=0;et<6;et++){Ot=Re[et].mipmaps;for(let hn=0;hn<Ot.length;hn++){const Kn=Ot[hn];z.format!==lo?We!==null?pt?Fe&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,hn,0,0,Kn.width,Kn.height,We,Kn.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,hn,Ge,Kn.width,Kn.height,0,Kn.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?Fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,hn,0,0,Kn.width,Kn.height,We,Ve,Kn.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,hn,Ge,Kn.width,Kn.height,0,We,Ve,Kn.data)}}}else{if(Ot=z.mipmaps,pt&&xt){Ot.length>0&&ot++;const et=Ue(Re[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ot,Ge,et.width,et.height)}for(let et=0;et<6;et++)if(ee){pt?Fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Re[et].width,Re[et].height,We,Ve,Re[et].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Ge,Re[et].width,Re[et].height,0,We,Ve,Re[et].data);for(let hn=0;hn<Ot.length;hn++){const ea=Ot[hn].image[et].image;pt?Fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,hn+1,0,0,ea.width,ea.height,We,Ve,ea.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,hn+1,Ge,ea.width,ea.height,0,We,Ve,ea.data)}}else{pt?Fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,We,Ve,Re[et]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Ge,We,Ve,Re[et]);for(let hn=0;hn<Ot.length;hn++){const Kn=Ot[hn];pt?Fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,hn+1,0,0,We,Ve,Kn.image[et]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,hn+1,Ge,We,Ve,Kn.image[et])}}}C(z)&&z.mipmapsAutoUpdate===!0&&R(t.TEXTURE_CUBE_MAP),Be.__version=Ce.version,z.onUpdate&&z.onUpdate(z)}q.__version=z.version}function nt(q,z,de,Ie,Ce,Be){const je=a.convert(de.format,de.colorSpace),Ee=a.convert(de.type),Pe=D(de.internalFormat,je,Ee,de.normalized,de.colorSpace),$e=i.get(z),ee=i.get(de);if(ee.__renderTarget=z,!$e.__hasExternalTextures){const Re=Math.max(1,z.width>>Be),Me=Math.max(1,z.height>>Be);Ce===t.TEXTURE_3D||Ce===t.TEXTURE_2D_ARRAY?n.texImage3D(Ce,Be,Pe,Re,Me,z.depth,0,je,Ee,null):n.texImage2D(Ce,Be,Pe,Re,Me,0,je,Ee,null)}n.bindFramebuffer(t.FRAMEBUFFER,q),He(z)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Ie,Ce,ee.__webglTexture,0,At(z)):(Ce===t.TEXTURE_2D||Ce>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Ce<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,Ie,Ce,ee.__webglTexture,Be),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ft(q,z,de){if(t.bindRenderbuffer(t.RENDERBUFFER,q),z.depthBuffer){const Ie=z.depthTexture,Ce=Ie&&Ie.isDepthTexture?Ie.type:null,Be=T(z.stencilBuffer,Ce),je=z.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;He(z)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,At(z),Be,z.width,z.height):de?t.renderbufferStorageMultisample(t.RENDERBUFFER,At(z),Be,z.width,z.height):t.renderbufferStorage(t.RENDERBUFFER,Be,z.width,z.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,je,t.RENDERBUFFER,q)}else{const Ie=z.textures;for(let Ce=0;Ce<Ie.length;Ce++){const Be=Ie[Ce],je=a.convert(Be.format,Be.colorSpace),Ee=a.convert(Be.type),Pe=D(Be.internalFormat,je,Ee,Be.normalized,Be.colorSpace);He(z)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,At(z),Pe,z.width,z.height):de?t.renderbufferStorageMultisample(t.RENDERBUFFER,At(z),Pe,z.width,z.height):t.renderbufferStorage(t.RENDERBUFFER,Pe,z.width,z.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function bt(q,z,de){const Ie=z.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,q),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Ce=i.get(z.depthTexture);Ce.__renderTarget=z;const Be=Ie?z.depthTexture.image[0]:z.depthTexture.image;(!Ce.__webglTexture||Be.width!==z.width||Be.height!==z.height)&&(Be.width=z.width,Be.height=z.height,z.depthTexture.needsUpdate=!0),Ie?ce(z.depthTexture,0):X(z.depthTexture,0);const je=Ce.__webglTexture,Ee=At(z),Pe=Ie?t.TEXTURE_CUBE_MAP_POSITIVE_X+de:t.TEXTURE_2D,$e=z.depthTexture.format===fc?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(z.depthTexture.format===uc)He(z)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,$e,Pe,je,0,Ee):t.framebufferTexture2D(t.FRAMEBUFFER,$e,Pe,je,0);else if(z.depthTexture.format===fc)He(z)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,$e,Pe,je,0,Ee):t.framebufferTexture2D(t.FRAMEBUFFER,$e,Pe,je,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(q){const z=i.get(q),de=q.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==q.depthTexture){const Ie=q.depthTexture;if(z.__depthDisposeCallback&&z.__depthDisposeCallback(),Ie){const Ce=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,Ie.removeEventListener("dispose",Ce)};Ie.addEventListener("dispose",Ce),z.__depthDisposeCallback=Ce}z.__boundDepthTexture=Ie}if(q.depthTexture&&!z.__autoAllocateDepthBuffer)if(de)for(let Ie=0;Ie<6;Ie++)bt(z.__webglFramebuffer[Ie],q,Ie);else q.texture.mipmaps.length>0?bt(z.__webglFramebuffer[0],q,0):bt(z.__webglFramebuffer,q,0);else if(de){z.__webglDepthbuffer=[];for(let Ie=0;Ie<6;Ie++)if(n.bindFramebuffer(t.FRAMEBUFFER,z.__webglFramebuffer[Ie]),z.__webglDepthbuffer[Ie]===void 0)z.__webglDepthbuffer[Ie]=t.createRenderbuffer(),Ft(z.__webglDepthbuffer[Ie],q,!1);else{const Ce=q.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Be=z.__webglDepthbuffer[Ie];t.bindRenderbuffer(t.RENDERBUFFER,Be),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ce,t.RENDERBUFFER,Be)}}else if(q.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,z.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,z.__webglFramebuffer),z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=t.createRenderbuffer(),Ft(z.__webglDepthbuffer,q,!1);else{const Ce=q.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Be=z.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Be),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ce,t.RENDERBUFFER,Be)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Pt(q,z,de){const Ie=i.get(q);z!==void 0&&nt(Ie.__webglFramebuffer,q,q.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),de!==void 0&&Rt(q)}function ze(q){const z=q.texture,de=i.get(q),Ie=i.get(z);q.addEventListener("dispose",F),L(q);const Ce=q.textures,Be=q.isWebGLCubeRenderTarget===!0,je=Ce.length>1;if(je||(Ie.__webglTexture===void 0&&(Ie.__webglTexture=t.createTexture()),Ie.__version=z.version,s.memory.textures++),Be){de.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(z.mipmaps.length>0){de.__webglFramebuffer[Ee]=[];for(let Pe=0;Pe<z.mipmaps.length;Pe++)de.__webglFramebuffer[Ee][Pe]=t.createFramebuffer()}else de.__webglFramebuffer[Ee]=t.createFramebuffer()}else{if(z.mipmaps.length>0){de.__webglFramebuffer=[];for(let Ee=0;Ee<z.mipmaps.length;Ee++)de.__webglFramebuffer[Ee]=t.createFramebuffer()}else de.__webglFramebuffer=t.createFramebuffer();if(je)for(let Ee=0,Pe=Ce.length;Ee<Pe;Ee++){const $e=i.get(Ce[Ee]);$e.__webglTexture===void 0&&($e.__webglTexture=t.createTexture(),s.memory.textures++)}if(q.samples>0&&He(q)===!1){de.__webglMultisampledFramebuffer=t.createFramebuffer(),de.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,de.__webglMultisampledFramebuffer);for(let Ee=0;Ee<Ce.length;Ee++){const Pe=Ce[Ee];de.__webglColorRenderbuffer[Ee]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,de.__webglColorRenderbuffer[Ee]);const $e=a.convert(Pe.format,Pe.colorSpace),ee=a.convert(Pe.type),Re=D(Pe.internalFormat,$e,ee,Pe.normalized,Pe.colorSpace,q.isXRRenderTarget===!0),Me=At(q);t.renderbufferStorageMultisample(t.RENDERBUFFER,Me,Re,q.width,q.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ee,t.RENDERBUFFER,de.__webglColorRenderbuffer[Ee])}t.bindRenderbuffer(t.RENDERBUFFER,null),q.depthBuffer&&(de.__webglDepthRenderbuffer=t.createRenderbuffer(),Ft(de.__webglDepthRenderbuffer,q,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Be){n.bindTexture(t.TEXTURE_CUBE_MAP,Ie.__webglTexture),te(t.TEXTURE_CUBE_MAP,z);for(let Ee=0;Ee<6;Ee++)if(z.mipmaps.length>0)for(let Pe=0;Pe<z.mipmaps.length;Pe++)nt(de.__webglFramebuffer[Ee][Pe],q,z,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Pe);else nt(de.__webglFramebuffer[Ee],q,z,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);C(z)?R(t.TEXTURE_CUBE_MAP):z.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),n.unbindTexture()}else if(je){for(let Ee=0,Pe=Ce.length;Ee<Pe;Ee++){const $e=Ce[Ee],ee=i.get($e);let Re=t.TEXTURE_2D;(q.isWebGL3DRenderTarget||q.isWebGLArrayRenderTarget)&&(Re=q.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Re,ee.__webglTexture),te(Re,$e),nt(de.__webglFramebuffer,q,$e,t.COLOR_ATTACHMENT0+Ee,Re,0),C($e)&&R(Re)}n.unbindTexture()}else{let Ee=t.TEXTURE_2D;if((q.isWebGL3DRenderTarget||q.isWebGLArrayRenderTarget)&&(Ee=q.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Ee,Ie.__webglTexture),te(Ee,z),z.mipmaps.length>0)for(let Pe=0;Pe<z.mipmaps.length;Pe++)nt(de.__webglFramebuffer[Pe],q,z,t.COLOR_ATTACHMENT0,Ee,Pe);else nt(de.__webglFramebuffer,q,z,t.COLOR_ATTACHMENT0,Ee,0);C(z)?R(Ee):z.mipmaps.length>0&&t.texParameteri(Ee,t.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),n.unbindTexture()}q.depthBuffer&&Rt(q)}function ae(q){const z=q.textures;for(let de=0,Ie=z.length;de<Ie;de++){const Ce=z[de];if(C(Ce)&&Ce.mipmapsAutoUpdate===!0){const Be=P(q),je=i.get(Ce).__webglTexture;n.bindTexture(Be,je),R(Be),n.unbindTexture()}}}const Wt=[];function It(q){if(q.samples>0){if(He(q)===!1){const z=q.textures,de=q.width,Ie=q.height;let Ce=t.COLOR_BUFFER_BIT;const Be=q.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,je=i.get(q),Ee=z.length>1;if(Ee)for(let $e=0;$e<z.length;$e++)n.bindFramebuffer(t.FRAMEBUFFER,je.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+$e,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,je.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+$e,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,je.__webglMultisampledFramebuffer),q.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,je.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let $e=0;$e<z.length;$e++){if(q.resolveDepthBuffer&&(q.depthBuffer&&(Ce|=t.DEPTH_BUFFER_BIT),q.stencilBuffer&&q.resolveStencilBuffer&&(Ce|=t.STENCIL_BUFFER_BIT)),Ee){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,je.__webglColorRenderbuffer[$e]);const ee=i.get(z[$e]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ee,0)}t.blitFramebuffer(0,0,de,Ie,0,0,de,Ie,Ce,t.NEAREST),u===!0&&(Wt.length=0,Wt.push(t.COLOR_ATTACHMENT0+$e),q.depthBuffer&&q.storeMultisampledDepthBuffer===!1&&Wt.push(Be),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Wt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Ee)for(let $e=0;$e<z.length;$e++){n.bindFramebuffer(t.FRAMEBUFFER,je.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+$e,t.RENDERBUFFER,je.__webglColorRenderbuffer[$e]);const ee=i.get(z[$e]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,je.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+$e,t.TEXTURE_2D,ee,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,je.__webglMultisampledFramebuffer)}else if(q.depthBuffer&&q.storeMultisampledDepthBuffer===!1&&u){const z=q.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[z])}}}function At(q){return Math.min(r.maxSamples,q.samples)}function He(q){const z=i.get(q);return q.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function Vt(q){const z=s.render.frame;h.get(q)!==z&&(h.set(q,z),q.update())}function ke(q,z){const de=q.colorSpace,Ie=q.format,Ce=q.type;return q.isCompressedTexture===!0||q.isVideoTexture===!0||de!==Kr&&de!==dc&&(Yt.getTransfer(de)===bn?(Ie!==lo||Ce!==qr)&&vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Tt("WebGLTextures: Unsupported texture color space:",de)),z}function Ue(q){return typeof HTMLImageElement<"u"&&q instanceof HTMLImageElement?(f.width=q.naturalWidth||q.width,f.height=q.naturalHeight||q.height):typeof VideoFrame<"u"&&q instanceof VideoFrame?(f.width=q.displayWidth,f.height=q.displayHeight):(f.width=q.width,f.height=q.height),f}this.allocateTextureUnit=we,this.resetTextureUnits=$,this.getTextureUnits=re,this.setTextureUnits=xe,this.setTexture2D=X,this.setTexture2DArray=J,this.setTexture3D=ie,this.setTextureCube=ce,this.rebindTextures=Pt,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=He,this.dispose=Y}function OFe(t,e){function n(i,r=dc){let a;const s=Yt.getTransfer(r);if(i===qr)return t.UNSIGNED_BYTE;if(i===ZR)return t.UNSIGNED_SHORT_4_4_4_4;if(i===QR)return t.UNSIGNED_SHORT_5_5_5_1;if(i===b$)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===_$)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===y$)return t.BYTE;if(i===x$)return t.SHORT;if(i===_g)return t.UNSIGNED_SHORT;if(i===YR)return t.INT;if(i===ss)return t.UNSIGNED_INT;if(i===Ta)return t.FLOAT;if(i===ls)return t.HALF_FLOAT;if(i===S$)return t.ALPHA;if(i===w$)return t.RGB;if(i===lo)return t.RGBA;if(i===uc)return t.DEPTH_COMPONENT;if(i===fc)return t.DEPTH_STENCIL;if(i===JR)return t.RED;if(i===eP)return t.RED_INTEGER;if(i===Ku)return t.RG;if(i===tP)return t.RG_INTEGER;if(i===nP)return t.RGBA_INTEGER;if(i===l_||i===c_||i===u_||i===f_)if(s===bn)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===l_)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===c_)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===u_)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===f_)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===l_)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===c_)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===u_)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===f_)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===iP||i===rP||i===aP||i===oP)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===iP)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rP)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===aP)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oP)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sP||i===lP||i===cP||i===uP||i===fP||i===d_||i===dP)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===sP||i===lP)return s===bn?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===cP)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===uP)return a.COMPRESSED_R11_EAC;if(i===fP)return a.COMPRESSED_SIGNED_R11_EAC;if(i===d_)return a.COMPRESSED_RG11_EAC;if(i===dP)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hP||i===pP||i===mP||i===gP||i===vP||i===yP||i===xP||i===bP||i===_P||i===SP||i===wP||i===AP||i===EP||i===MP)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===hP)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pP)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mP)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gP)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vP)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yP)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xP)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bP)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_P)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===SP)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wP)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===AP)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===EP)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===MP)return s===bn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===TP||i===CP||i===RP)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===TP)return s===bn?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===CP)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===RP)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===PP||i===OP||i===h_||i===DP)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===PP)return a.COMPRESSED_RED_RGTC1_EXT;if(i===OP)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===h_)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===DP)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ah?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const DFe=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,NFe=`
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

}`;class IFe{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new _X(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new ef({vertexShader:DFe,fragmentShader:NFe,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new kr(new $_(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class LFe extends hc{constructor(e,n){super();const i=this;let r=null,a=1,s=null,l="local-floor",u=1,f=null,h=null,p=null,m=null,v=null,x=null;const b=typeof XRWebGLBinding<"u",y=new IFe,_={},M=n.getContextAttributes();let C=null,R=null;const P=[],D=[],T=new tn;let O=null,L=null;const I=new Jr;I.viewport=new kn;const B=new Jr;B.viewport=new kn;const F=[I,B],W=new p3e;let j=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let X=P[U];return X===void 0&&(X=new XP,P[U]=X),X.getTargetRaySpace()},this.getControllerGrip=function(U){let X=P[U];return X===void 0&&(X=new XP,P[U]=X),X.getGripSpace()},this.getHand=function(U){let X=P[U];return X===void 0&&(X=new XP,P[U]=X),X.getHandSpace()};function H(U){const X=D.indexOf(U.inputSource);if(X===-1)return;const J=P[X];J!==void 0&&(J.update(U.inputSource,U.frame,f||s),J.dispatchEvent({type:U.type,data:U.inputSource}))}function K(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",Z);for(let U=0;U<P.length;U++){const X=D[U];X!==null&&(D[U]=null,P[U].disconnect(X))}j=null,Y=null,y.reset();for(const U in _)delete _[U];if(e.setRenderTarget(C),v=null,m=null,p=null,r=null,R=null,we.stop(),i.isPresenting=!1,e.setPixelRatio(O),e.setSize(T.width,T.height,!1),L!==null){const U=L.camera;U.fov=L.fov,U.zoom=L.zoom,U.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){a=U,i.isPresenting===!0&&vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){l=U,i.isPresenting===!0&&vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||s},this.setReferenceSpace=function(U){f=U},this.getBaseLayer=function(){return m!==null?m:v},this.getBinding=function(){return p===null&&b&&(p=new XRWebGLBinding(r,n)),p},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(U){if(r=U,r!==null){if(C=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",K),r.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await n.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(T),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ie=null,ce=null;M.depth&&(ce=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,J=M.stencil?fc:uc,ie=M.stencil?ah:ss);const oe={colorFormat:n.RGBA8,depthFormat:ce,scaleFactor:a};p=this.getBinding(),m=p.createProjectionLayer(oe),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),R=new us(m.textureWidth,m.textureHeight,{format:lo,type:qr,depthTexture:new wh(m.textureWidth,m.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{const J={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};v=new XRWebGLLayer(r,n,J),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),R=new us(v.framebufferWidth,v.framebufferHeight,{format:lo,type:qr,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(u),f=null,s=await r.requestReferenceSpace(l),we.setContext(r),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Z(U){for(let X=0;X<U.removed.length;X++){const J=U.removed[X],ie=D.indexOf(J);ie>=0&&(D[ie]=null,P[ie].disconnect(J))}for(let X=0;X<U.added.length;X++){const J=U.added[X];let ie=D.indexOf(J);if(ie===-1){for(let oe=0;oe<P.length;oe++)if(oe>=D.length){D.push(J),ie=oe;break}else if(D[oe]===null){D[oe]=J,ie=oe;break}if(ie===-1)break}const ce=P[ie];ce&&ce.connect(J)}}function Q(U,X){X===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(X.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(r===null)return;let X=U.near,J=U.far;y.texture!==null&&(y.depthNear>0&&(X=y.depthNear),y.depthFar>0&&(J=y.depthFar)),W.near=B.near=I.near=X,W.far=B.far=I.far=J,(j!==W.near||Y!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),j=W.near,Y=W.far),W.layers.mask=U.layers.mask|6,I.layers.mask=W.layers.mask&-5,B.layers.mask=W.layers.mask&-3;const ie=U.parent,ce=W.cameras;Q(W,ie);for(let oe=0;oe<ce.length;oe++)Q(ce[oe],ie);W.projectionMatrix.copy(I.projectionMatrix),W.projectionMatrixInverse.copy(I.projectionMatrixInverse),L===null&&U.isPerspectiveCamera&&(L={camera:U,fov:U.fov,zoom:U.zoom}),$(U,W,ie)};function $(U,X,J){J===null?U.matrix.copy(X.matrixWorld):(U.matrix.copy(J.matrixWorld),U.matrix.invert(),U.matrix.multiply(X.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(X.projectionMatrix),U.projectionMatrixInverse.copy(X.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=ch*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(m===null&&v===null))return u},this.setFoveation=function(U){u=U,m!==null&&(m.fixedFoveation=U),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=U)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(W)},this.getCameraTexture=function(U){return _[U]};let re=null;function xe(U,X){if(h=X.getViewerPose(f||s),x=X,h!==null){const J=h.views;v!==null&&(e.setRenderTargetFramebuffer(R,v.framebuffer),e.setRenderTarget(R));let ie=!1;J.length!==W.cameras.length&&(W.cameras.length=0,ie=!0);for(let ue=0;ue<J.length;ue++){const te=J[ue];let Le=null;if(v!==null)Le=v.getViewport(te);else{const Ke=p.getViewSubImage(m,te);Le=Ke.viewport,ue===0&&(e.setRenderTargetTextures(R,Ke.colorTexture,Ke.depthStencilTexture),e.setRenderTarget(R))}let Oe=F[ue];Oe===void 0&&(Oe=new Jr,Oe.layers.enable(ue),Oe.viewport=new kn,F[ue]=Oe),Oe.matrix.fromArray(te.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(te.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Le.x,Le.y,Le.width,Le.height),ue===0&&(W.matrix.copy(Oe.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),ie===!0&&W.cameras.push(Oe)}const ce=r.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){p=i.getBinding();const ue=p.getDepthInformation(J[0]);ue&&ue.isValid&&ue.texture&&y.init(ue,r.renderState)}if(ce&&ce.includes("camera-access")&&b){e.state.unbindTexture(),p=i.getBinding();for(let ue=0;ue<J.length;ue++){const te=J[ue].camera;if(te){let Le=_[te];Le||(Le=new _X,_[te]=Le);const Oe=p.getCameraImage(te);Le.sourceTexture=Oe}}}}for(let J=0;J<P.length;J++){const ie=D[J],ce=P[J];ie!==null&&ce!==void 0&&ce.update(ie,X,f||s)}re&&re(U,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),x=null}const we=new zX;we.setAnimationLoop(xe),this.setAnimationLoop=function(U){re=U},this.dispose=function(){}}}const kFe=new Bt,vq=new Lt;vq.set(-1,0,0,0,1,0,0,0,1);function UFe(t,e){function n(y,_){y.matrixAutoUpdate===!0&&y.updateMatrix(),_.value.copy(y.matrix)}function i(y,_){_.color.getRGB(y.fogColor.value,wX(t)),_.isFog?(y.fogNear.value=_.near,y.fogFar.value=_.far):_.isFogExp2&&(y.fogDensity.value=_.density)}function r(y,_,M,C,R){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?a(y,_):_.isMeshLambertMaterial?(a(y,_),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(a(y,_),p(y,_)):_.isMeshPhongMaterial?(a(y,_),h(y,_),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(a(y,_),m(y,_),_.isMeshPhysicalMaterial&&v(y,_,R)):_.isMeshMatcapMaterial?(a(y,_),x(y,_)):_.isMeshDepthMaterial?a(y,_):_.isMeshDistanceMaterial?(a(y,_),b(y,_)):_.isMeshNormalMaterial?a(y,_):_.isLineBasicMaterial?(s(y,_),_.isLineDashedMaterial&&l(y,_)):_.isPointsMaterial?u(y,_,M,C):_.isSpriteMaterial?f(y,_):_.isShadowMaterial?(y.color.value.copy(_.color),y.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function a(y,_){y.opacity.value=_.opacity,_.color&&y.diffuse.value.copy(_.color),_.emissive&&y.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(y.map.value=_.map,n(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,n(_.alphaMap,y.alphaMapTransform)),_.bumpMap&&(y.bumpMap.value=_.bumpMap,n(_.bumpMap,y.bumpMapTransform),y.bumpScale.value=_.bumpScale,_.side===Lr&&(y.bumpScale.value*=-1)),_.normalMap&&(y.normalMap.value=_.normalMap,n(_.normalMap,y.normalMapTransform),y.normalScale.value.copy(_.normalScale),_.side===Lr&&y.normalScale.value.negate()),_.displacementMap&&(y.displacementMap.value=_.displacementMap,n(_.displacementMap,y.displacementMapTransform),y.displacementScale.value=_.displacementScale,y.displacementBias.value=_.displacementBias),_.emissiveMap&&(y.emissiveMap.value=_.emissiveMap,n(_.emissiveMap,y.emissiveMapTransform)),_.specularMap&&(y.specularMap.value=_.specularMap,n(_.specularMap,y.specularMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);const M=e.get(_),C=M.envMap,R=M.envMapRotation;C&&(y.envMap.value=C,y.envMapRotation.value.setFromMatrix4(kFe.makeRotationFromEuler(R)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(vq),y.reflectivity.value=_.reflectivity,y.ior.value=_.ior,y.refractionRatio.value=_.refractionRatio),_.lightMap&&(y.lightMap.value=_.lightMap,y.lightMapIntensity.value=_.lightMapIntensity,n(_.lightMap,y.lightMapTransform)),_.aoMap&&(y.aoMap.value=_.aoMap,y.aoMapIntensity.value=_.aoMapIntensity,n(_.aoMap,y.aoMapTransform))}function s(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,_.map&&(y.map.value=_.map,n(_.map,y.mapTransform))}function l(y,_){y.dashSize.value=_.dashSize,y.totalSize.value=_.dashSize+_.gapSize,y.scale.value=_.scale}function u(y,_,M,C){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.size.value=_.size*M,y.scale.value=C*.5,_.map&&(y.map.value=_.map,n(_.map,y.uvTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,n(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function f(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.rotation.value=_.rotation,_.map&&(y.map.value=_.map,n(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,n(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function h(y,_){y.specular.value.copy(_.specular),y.shininess.value=Math.max(_.shininess,1e-4)}function p(y,_){_.gradientMap&&(y.gradientMap.value=_.gradientMap)}function m(y,_){y.metalness.value=_.metalness,_.metalnessMap&&(y.metalnessMap.value=_.metalnessMap,n(_.metalnessMap,y.metalnessMapTransform)),y.roughness.value=_.roughness,_.roughnessMap&&(y.roughnessMap.value=_.roughnessMap,n(_.roughnessMap,y.roughnessMapTransform)),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)}function v(y,_,M){y.ior.value=_.ior,_.diffuseRoughness>0&&(y.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=_.diffuseRoughnessMap,n(_.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),_.sheen>0&&(y.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),y.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(y.sheenColorMap.value=_.sheenColorMap,n(_.sheenColorMap,y.sheenColorMapTransform)),_.sheenRoughnessMap&&(y.sheenRoughnessMap.value=_.sheenRoughnessMap,n(_.sheenRoughnessMap,y.sheenRoughnessMapTransform))),_.clearcoat>0&&(y.clearcoat.value=_.clearcoat,y.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(y.clearcoatMap.value=_.clearcoatMap,n(_.clearcoatMap,y.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,n(_.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(y.clearcoatNormalMap.value=_.clearcoatNormalMap,n(_.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Lr&&y.clearcoatNormalScale.value.negate())),_.dispersion>0&&(y.dispersion.value=_.dispersion),_.retroreflectivity>0&&(y.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(y.iridescence.value=_.iridescence,y.iridescenceIOR.value=_.iridescenceIOR,y.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(y.iridescenceMap.value=_.iridescenceMap,n(_.iridescenceMap,y.iridescenceMapTransform)),_.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=_.iridescenceThicknessMap,n(_.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),_.transmission>0&&(y.transmission.value=_.transmission,y.transmissionSamplerMap.value=M.texture,y.transmissionSamplerSize.value.set(M.width,M.height),_.transmissionMap&&(y.transmissionMap.value=_.transmissionMap,n(_.transmissionMap,y.transmissionMapTransform)),y.thickness.value=_.thickness,_.thicknessMap&&(y.thicknessMap.value=_.thicknessMap,n(_.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=_.attenuationDistance,y.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(y.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(y.anisotropyMap.value=_.anisotropyMap,n(_.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=_.specularIntensity,y.specularColor.value.copy(_.specularColor),_.specularColorMap&&(y.specularColorMap.value=_.specularColorMap,n(_.specularColorMap,y.specularColorMapTransform)),_.specularIntensityMap&&(y.specularIntensityMap.value=_.specularIntensityMap,n(_.specularIntensityMap,y.specularIntensityMapTransform))}function x(y,_){_.matcap&&(y.matcap.value=_.matcap)}function b(y,_){const M=e.get(_).light;y.referencePosition.value.setFromMatrixPosition(M.matrixWorld),y.nearDistance.value=M.shadow.camera.near,y.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function BFe(t,e,n,i){let r={},a={};function s(M,C){const R=C.program;i.uniformBlockBinding(M,R,r[M.id])}function l(M,C){let R=r[M.id];R===void 0&&(x(M),R=u(M),r[M.id]=R,M.addEventListener("dispose",y));const P=C.program;i.updateUBOMapping(M,P);const D=e.render.frame;a[M.id]!==D&&(f(M),a[M.id]=D)}function u(M){const C=t.createBuffer(),R=M.__size,P=M.usage;return t.bindBuffer(t.UNIFORM_BUFFER,C),t.bufferData(t.UNIFORM_BUFFER,R,P),t.bindBuffer(t.UNIFORM_BUFFER,null),C}function f(M){const C=r[M.id],R=M.uniforms,P=M.__cache;t.bindBuffer(t.UNIFORM_BUFFER,C);for(let D=0,T=R.length;D<T;D++){const O=R[D];if(Array.isArray(O))for(let L=0,I=O.length;L<I;L++)h(O[L],D,L,P);else h(O,D,0,P)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(M,C,R,P){if(m(M,C,R,P)===!0){const D=M.__offset,T=M.value;if(Array.isArray(T)){let O=0;for(let L=0;L<T.length;L++){const I=T[L],B=b(I,!0);p(I,M.__data,O),O+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else p(T,M.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,D,M.__data)}}function p(M,C,R){typeof M=="number"||typeof M=="boolean"?C[R]=M:M.isMatrix3?(C[R]=M.elements[0],C[R+1]=M.elements[1],C[R+2]=M.elements[2],C[R+3]=0,C[R+4]=M.elements[3],C[R+5]=M.elements[4],C[R+6]=M.elements[5],C[R+7]=0,C[R+8]=M.elements[6],C[R+9]=M.elements[7],C[R+10]=M.elements[8],C[R+11]=0):ArrayBuffer.isView(M)?C.set(M.subarray(0,C.length-R),R):M.toArray(C,R)}function m(M,C,R,P){const D=M.value,T=C+"_"+R;if(Array.isArray(D)){P[T]===void 0&&(P[T]=[]);const O=P[T];let L=!1;for(let I=0;I<D.length;I++)v(D[I],O,I)===!0&&(L=!0);return L}return v(D,P,T)}function v(M,C,R){if(C[R]===void 0)return typeof M=="number"||typeof M=="boolean"?C[R]=M:ArrayBuffer.isView(M)?C[R]=M.slice():C[R]=M.clone(),!0;{const P=C[R];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return C[R]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(P.equals(M)===!1)return P.copy(M),!0}}return!1}function x(M){const C=M.uniforms;let R=0;const P=16;for(let T=0,O=C.length;T<O;T++){const L=Array.isArray(C[T])?C[T]:[C[T]];for(let I=0,B=L.length;I<B;I++){const F=L[I],W=Array.isArray(F.value)?F.value:[F.value],j=Array.isArray(C[T])||Array.isArray(F.value);let Y=R;for(let K=0,Z=W.length;K<Z;K++){const Q=W[K],$=b(Q,j),re=R%P,xe=re%$.boundary,we=re+xe;R+=xe,we!==0&&P-we<$.storage&&(R+=P-we),K===0&&(Y=R),R+=$.storage}const H=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new H((R-Y)/Float32Array.BYTES_PER_ELEMENT),F.__offset=Y}}const D=R%P;return D>0&&(R+=P-D),M.__size=R,M.__cache={},this}function b(M,C){const R={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(R.boundary=4,R.storage=4):M.isVector2?(R.boundary=8,R.storage=8):M.isVector3||M.isColor?(R.boundary=16,R.storage=12):M.isVector4?(R.boundary=16,R.storage=16):M.isMatrix3?(R.boundary=16,R.storage=48):M.isMatrix4?(R.boundary=16,R.storage=64):M.isTexture?vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(R.boundary=16,R.storage=M.byteLength):vt("WebGLRenderer: Unsupported uniform value type.",M),C===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function y(M){const C=M.target;C.removeEventListener("dispose",y),t.deleteBuffer(r[C.id]),delete r[C.id],delete a[C.id]}function _(){for(const M in r)t.deleteBuffer(r[M]);r={},a={}}return{bind:s,update:l,dispose:_}}const FFe=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ms=null;function zFe(){return ms===null&&(ms=new fO(FFe,16,16,Ku,ls),ms.name="DFG_LUT",ms.minFilter=er,ms.magFilter=er,ms.wrapS=as,ms.wrapT=as,ms.generateMipmaps=!1,ms.needsUpdate=!0),ms}class jFe{constructor(e={}){const{canvas:n=$Ie(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:f=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:v=qr}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=s;const b=v,y=new Set([nP,tP,eP]),_=new Set([qr,ss,_g,ah,ZR,QR]),M=new Uint32Array(4),C=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[]};let P=null,D=null;const T=[],O=[];let L=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ul,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let B=!1,F=null,W=null,j=null,Y=null;this._outputColorSpace=ji;let H=0,K=0,Z=null,Q=-1,$=null;const re=new kn,xe=new kn;let we=null;const U=new Ct(0);let X=0,J=n.width,ie=n.height,ce=1,oe=null,me=null;const ue=new kn(0,0,J,ie),te=new kn(0,0,J,ie);let Le=!1;const Oe=new Lg,Ke=new hO;let Qe=!1,tt=!1;const nt=new Bt,Ft=new Se,bt=new kn,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pt=!1;function ze(){return Z===null?ce:1}let ae=i;function Wt(G,se){return n.getContext(G,se)}let It,At,He,Vt,ke,Ue,q,z,de,Ie,Ce,Be,je,Ee,Pe,$e,ee,Re,Me,We,Ve,Ge,pt;try{const G={alpha:!0,depth:r,stencil:a,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:f,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${zR}`),n.addEventListener("webglcontextlost",ot,!1),n.addEventListener("webglcontextrestored",Ot,!1),n.addEventListener("webglcontextcreationerror",et,!1),ae===null){const se="webgl2";if(ae=Wt(se,G),ae===null)throw Wt(se)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xt()}catch(G){throw n.removeEventListener("webglcontextlost",ot,!1),n.removeEventListener("webglcontextrestored",Ot,!1),n.removeEventListener("webglcontextcreationerror",et,!1),Tt("WebGLRenderer: "+G.message),G}function xt(){It=new GUe(ae),It.init(),Ve=new OFe(ae,It),At=new NUe(ae,It,e,Ve),He=new RFe(ae,It),At.reversedDepthBuffer&&m&&He.buffers.depth.setReversed(!0),W=ae.createFramebuffer(),j=ae.createFramebuffer(),Y=ae.createFramebuffer(),Vt=new XUe(ae),ke=new mFe,Ue=new PFe(ae,It,He,ke,At,Ve,Vt),q=new HUe(I),z=new R3e(ae),Ge=new OUe(ae,z),de=new WUe(ae,z,Vt,Ge),Ie=new KUe(ae,de,z,Ge,Vt),Re=new qUe(ae,At,Ue),Pe=new IUe(ke),Ce=new pFe(I,q,It,At,Ge,Pe),Be=new UFe(I,ke),je=new vFe,Ee=new wFe(It),ee=new PUe(I,q,He,Ie,x,u),$e=new CFe(I,Ie,At),pt=new BFe(ae,Vt,At,He),Me=new DUe(ae,It,Vt),We=new $Ue(ae,It,Vt),Vt.programs=Ce.programs,I.capabilities=At,I.extensions=It,I.properties=ke,I.renderLists=je,I.shadowMap=$e,I.state=He,I.info=Vt}b!==qr&&(L=new ZUe(b,n.width,n.height,l,r,a));const Fe=new LFe(I,ae);this.xr=Fe,this.getContext=function(){return ae},this.getContextAttributes=function(){return ae.getContextAttributes()},this.forceContextLoss=function(){const G=It.get("WEBGL_lose_context");G&&G.loseContext()},this.forceContextRestore=function(){const G=It.get("WEBGL_lose_context");G&&G.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(G){G!==void 0&&(ce=G,this.setSize(J,ie,!1))},this.getSize=function(G){return G.set(J,ie)},this.setSize=function(G,se,Te=!0){if(Fe.isPresenting){vt("WebGLRenderer: Can't change size while VR device is presenting.");return}J=G,ie=se,n.width=Math.floor(G*ce),n.height=Math.floor(se*ce),Te===!0&&(n.style.width=G+"px",n.style.height=se+"px"),L!==null&&L.setSize(n.width,n.height),this.setViewport(0,0,G,se)},this.getDrawingBufferSize=function(G){return G.set(J*ce,ie*ce).floor()},this.setDrawingBufferSize=function(G,se,Te){J=G,ie=se,ce=Te,n.width=Math.floor(G*Te),n.height=Math.floor(se*Te),this.setViewport(0,0,G,se)},this.setEffects=function(G){if(b===qr){Tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(G){for(let se=0;se<G.length;se++)if(G[se].isOutputPass===!0){vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(G||[])},this.getCurrentViewport=function(G){return G.copy(re)},this.getViewport=function(G){return G.copy(ue)},this.setViewport=function(G,se,Te,ve){G.isVector4?ue.set(G.x,G.y,G.z,G.w):ue.set(G,se,Te,ve),He.viewport(re.copy(ue).multiplyScalar(ze()).round())},this.getScissor=function(G){return G.copy(te)},this.setScissor=function(G,se,Te,ve){G.isVector4?te.set(G.x,G.y,G.z,G.w):te.set(G,se,Te,ve),He.scissor(xe.copy(te).multiplyScalar(ze()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(G){He.setScissorTest(Le=G)},this.setOpaqueSort=function(G){oe=G},this.setTransparentSort=function(G){me=G},this.getClearColor=function(G){return G.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(G=!0,se=!0,Te=!0){let ve=0;if(G){let be=!1;if(Z!==null){const Xe=Z.texture.format;be=y.has(Xe)}if(be){const Xe=Z.texture.type,lt=_.has(Xe),qe=ee.getClearColor(),Ze=ee.getClearAlpha(),ft=qe.r,St=qe.g,kt=qe.b;lt?(M[0]=ft,M[1]=St,M[2]=kt,M[3]=Ze,ae.clearBufferuiv(ae.COLOR,0,M)):(C[0]=ft,C[1]=St,C[2]=kt,C[3]=Ze,ae.clearBufferiv(ae.COLOR,0,C))}else ve|=ae.COLOR_BUFFER_BIT}se&&(ve|=ae.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Te&&(ve|=ae.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ve!==0&&ae.clear(ve)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(G){G.setRenderer(this),F=G},this.dispose=function(){n.removeEventListener("webglcontextlost",ot,!1),n.removeEventListener("webglcontextrestored",Ot,!1),n.removeEventListener("webglcontextcreationerror",et,!1),ee.dispose(),je.dispose(),Ee.dispose(),Ue.dispose(),ke.dispose(),q.dispose(),Ie.dispose(),de.dispose(),Ge.dispose(),pt.dispose(),Ce.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",Ac),Fe.removeEventListener("sessionend",$g),bl.stop()};function ot(G){G.preventDefault(),g_("WebGLRenderer: Context Lost."),B=!0}function Ot(){g_("WebGLRenderer: Context Restored."),B=!1;const G=Vt.autoReset,se=$e.enabled,Te=$e.autoUpdate,ve=$e.needsUpdate,be=$e.type;xt(),Vt.autoReset=G,$e.enabled=se,$e.autoUpdate=Te,$e.needsUpdate=ve,$e.type=be}function et(G){Tt("WebGLRenderer: A WebGL context could not be created. Reason: ",G.statusMessage)}function hn(G){const se=G.target;se.removeEventListener("dispose",hn),Kn(se)}function Kn(G){ea(G),ke.remove(G)}function ea(G){const se=ke.get(G).programs;se!==void 0&&(se.forEach(function(Te){Ce.releaseProgram(Te)}),G.isShaderMaterial&&Ce.releaseShaderCache(G))}this.renderBufferDirect=function(G,se,Te,ve,be,Xe){se===null&&(se=Rt);const lt=be.isMesh&&be.matrixWorld.determinantAffine()<0,qe=iS(G,se,Te,ve,be);He.setMaterial(ve,lt);let Ze=Te.index,ft=1;if(ve.wireframe===!0){if(Ze=de.getWireframeAttribute(Te),Ze===void 0)return;ft=2}const St=Te.drawRange,kt=Te.attributes.position;let Ye=St.start*ft,Xt=(St.start+St.count)*ft;Xe!==null&&(Ye=Math.max(Ye,Xe.start*ft),Xt=Math.min(Xt,(Xe.start+Xe.count)*ft)),Ze!==null?(Ye=Math.max(Ye,0),Xt=Math.min(Xt,Ze.count)):kt!=null&&(Ye=Math.max(Ye,0),Xt=Math.min(Xt,kt.count));const Yn=Xt-Ye;if(Yn<0||Yn===1/0)return;Ge.setup(be,ve,qe,Te,Ze);let _n,on=Me;if(Ze!==null&&(_n=z.get(Ze),on=We,on.setIndex(_n)),be.isMesh)ve.wireframe===!0?(He.setLineWidth(ve.wireframeLinewidth*ze()),on.setMode(ae.LINES)):on.setMode(ae.TRIANGLES);else if(be.isLine){let Zn=ve.linewidth;Zn===void 0&&(Zn=1),He.setLineWidth(Zn*ze()),be.isLineSegments?on.setMode(ae.LINES):be.isLineLoop?on.setMode(ae.LINE_LOOP):on.setMode(ae.LINE_STRIP)}else be.isPoints?on.setMode(ae.POINTS):be.isSprite&&on.setMode(ae.TRIANGLES);if(be.isBatchedMesh)if(It.get("WEBGL_multi_draw"))on.renderMultiDraw(be._multiDrawStarts,be._multiDrawCounts,be._multiDrawCount);else{const Zn=be._multiDrawStarts,mt=be._multiDrawCounts,Hi=be._multiDrawCount,ln=Ze?z.get(Ze).bytesPerElement:1,_l=ke.get(ve).currentProgram.getUniforms();for(let Et=0;Et<Hi;Et++)_l.setValue(ae,"_gl_DrawID",Et),on.render(Zn[Et]/ln,mt[Et])}else if(be.isInstancedMesh)on.renderInstances(Ye,Yn,be.count);else if(Te.isInstancedBufferGeometry){const Zn=Te._maxInstanceCount!==void 0?Te._maxInstanceCount:1/0,mt=Math.min(Te.instanceCount,Zn);on.renderInstances(Ye,Yn,mt)}else on.render(Ye,Yn)};function nf(G,se,Te,ve){F!==null&&G.isNodeMaterial&&F.setObject(ve,G),Qe===!0&&Pe.setState(G,Te,!1),G.transparent===!0&&G.side===rs&&G.forceSinglePass===!1?(G.side=Lr,G.needsUpdate=!0,Mc(G,se,ve),G.side=cl,G.needsUpdate=!0,Mc(G,se,ve),G.side=rs):Mc(G,se,ve)}this.compile=function(G,se,Te=null){Te===null&&(Te=G),F!==null&&F.renderStart(G,se,Te),D=Ee.get(Te),D.init(se),O.push(D),Te.traverseVisible(function(be){be.isLight&&be.layers.test(se.layers)&&(D.pushLight(be),be.castShadow&&D.pushShadow(be))}),G!==Te&&G.traverseVisible(function(be){be.isLight&&be.layers.test(se.layers)&&(D.pushLight(be),be.castShadow&&D.pushShadow(be))}),D.setupLights(),F!==null&&F.updateLights(D.state.lightsArray),tt=this.localClippingEnabled,Qe=Pe.init(this.clippingPlanes,tt),Qe===!0&&Pe.setGlobalState(this.clippingPlanes,se),F!==null&&$e.render(D.state.shadowsArray,Te,se);const ve=new Set;return G.traverse(function(be){if(!(be.isMesh||be.isPoints||be.isLine||be.isSprite))return;const Xe=be.material;if(Xe)if(Array.isArray(Xe))for(let lt=0;lt<Xe.length;lt++){const qe=Xe[lt];nf(qe,Te,se,be),ve.add(qe)}else nf(Xe,Te,se,be),ve.add(Xe)}),D=O.pop(),F!==null&&F.renderEnd(),ve},this.compileAsync=function(G,se,Te=null){const ve=this.compile(G,se,Te);return new Promise(be=>{function Xe(){if(ve.forEach(function(lt){const Ze=ke.get(lt).currentProgram;(Ze===void 0||Ze.isReady())&&ve.delete(lt)}),ve.size===0){be(G);return}setTimeout(Xe,10)}It.get("KHR_parallel_shader_compile")!==null?Xe():setTimeout(Xe,10)})};let yo=null;function Ih(G){yo&&yo(G)}function Ac(){bl.stop()}function $g(){bl.start()}const bl=new zX;bl.setAnimationLoop(Ih),typeof self<"u"&&bl.setContext(self),this.setAnimationLoop=function(G){yo=G,Fe.setAnimationLoop(G),G===null?bl.stop():bl.start()},Fe.addEventListener("sessionstart",Ac),Fe.addEventListener("sessionend",$g),this.render=function(G,se){if(se!==void 0&&se.isCamera!==!0){Tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;F!==null&&F.renderStart(G,se);const Te=Fe.enabled===!0&&Fe.isPresenting===!0,ve=L!==null&&(Z===null||Te)&&L.begin(I,Z);if(G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(se),se=Fe.getCamera()),G.isScene===!0&&G.onBeforeRender(I,G,se,Z),D=Ee.get(G,O.length),D.init(se),D.state.textureUnits=Ue.getTextureUnits(),O.push(D),nt.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),se.isArrayCamera?Ke.setFromArrayCamera(se):Oe.setFromProjectionMatrix(nt,co,se.reversedDepth),tt=this.localClippingEnabled,Qe=Pe.init(this.clippingPlanes,tt),P=je.get(G,T.length),P.init(),T.push(P),this.info.render.frame++,Fe.enabled===!0&&Fe.isPresenting===!0){const lt=I.xr.getDepthSensingMesh();lt!==null&&Lh(lt,se,-1/0,I.sortObjects)}Lh(G,se,0,I.sortObjects),P.finish(),F!==null&&F.updateLights(D.state.lightsArray),I.sortObjects===!0&&P.sort(oe,me),Pt=Fe.enabled===!1||Fe.isPresenting===!1||Fe.hasDepthSensing()===!1,Pt&&ee.addToRenderList(P,G),this.info.autoReset===!0&&this.info.reset(),Qe===!0&&Pe.beginShadows();const be=D.state.shadowsArray;if($e.render(be,G,se),Qe===!0&&Pe.endShadows(),(ve&&L.hasRenderPass())===!1){const lt=P.opaque,qe=P.transmissive;if(D.setupLights(),se.isArrayCamera){const Ze=se.cameras;if(qe.length>0)for(let ft=0,St=Ze.length;ft<St;ft++){const kt=Ze[ft];Ec(lt,qe,G,kt)}Pt&&ee.render(G);for(let ft=0,St=Ze.length;ft<St;ft++){const kt=Ze[ft];kh(P,G,kt,kt.viewport)}}else qe.length>0&&Ec(lt,qe,G,se),Pt&&ee.render(G),kh(P,G,se)}Z!==null&&K===0&&(Ue.updateMultisampleRenderTarget(Z),Ue.updateRenderTargetMipmap(Z)),ve&&L.end(I),G.isScene===!0&&G.onAfterRender(I,G,se),Ge.resetDefaultState(),Q=-1,$=null,O.pop(),O.length>0?(D=O[O.length-1],Ue.setTextureUnits(D.state.textureUnits),Qe===!0&&Pe.setGlobalState(I.clippingPlanes,D.state.camera)):D=null,T.pop(),T.length>0?P=T[T.length-1]:P=null,F!==null&&F.renderEnd()};function Lh(G,se,Te,ve){if(G.visible===!1)return;if(G.layers.test(se.layers)){if(G.isGroup)Te=G.renderOrder;else if(G.isLOD)G.autoUpdate===!0&&G.update(se);else if(G.isLight)D.pushLight(G),G.castShadow&&D.pushShadow(G);else if(G.isSprite){const lt=se.isArrayCamera?Ke:Oe;if(!G.frustumCulled||G.intersectsFrustum(lt)){ve&&bt.setFromMatrixPosition(G.matrixWorld).applyMatrix4(nt);const qe=Ie.update(G),Ze=G.material;Ze.visible&&P.push(G,qe,Ze,Te,bt.z,null,se)}}else if(G.isMesh||G.isLine||G.isPoints){const lt=se.isArrayCamera?Ke:Oe;if(!G.frustumCulled||G.intersectsFrustum(lt)){const qe=Ie.update(G),Ze=G.material;if(ve&&(G.boundingSphere!==void 0?(G.boundingSphere===null&&G.computeBoundingSphere(),bt.copy(G.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),bt.copy(qe.boundingSphere.center)),bt.applyMatrix4(G.matrixWorld).applyMatrix4(nt)),Array.isArray(Ze)){const ft=qe.groups;for(let St=0,kt=ft.length;St<kt;St++){const Ye=ft[St],Xt=Ze[Ye.materialIndex];Xt&&Xt.visible&&P.push(G,qe,Xt,Te,bt.z,Ye,se)}}else Ze.visible&&P.push(G,qe,Ze,Te,bt.z,null,se)}}}const Xe=G.children;for(let lt=0,qe=Xe.length;lt<qe;lt++)Lh(Xe[lt],se,Te,ve)}function kh(G,se,Te,ve){const{opaque:be,transmissive:Xe,transparent:lt}=G;D.setupLightsView(Te),Qe===!0&&Pe.setGlobalState(I.clippingPlanes,Te),ve&&He.viewport(re.copy(ve)),be.length>0&&Uh(be,se,Te),Xe.length>0&&Uh(Xe,se,Te),lt.length>0&&Uh(lt,se,Te),He.buffers.depth.setTest(!0),He.buffers.depth.setMask(!0),He.buffers.color.setMask(!0),He.setPolygonOffset(!1)}function Ec(G,se,Te,ve){if((Te.isScene===!0?Te.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[ve.id]===void 0){const Ye=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[ve.id]=new us(1,1,{generateMipmaps:!0,type:Ye?ls:qr,minFilter:os,samples:Math.max(4,At.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}const Xe=D.state.transmissionRenderTarget[ve.id],lt=ve.viewport||re;Xe.setSize(lt.z*I.transmissionResolutionScale,lt.w*I.transmissionResolutionScale);const qe=I.getRenderTarget(),Ze=I.getActiveCubeFace(),ft=I.getActiveMipmapLevel();I.setRenderTarget(Xe),I.getClearColor(U),X=I.getClearAlpha(),X<1&&I.setClearColor(16777215,.5),I.clear(),Pt&&ee.render(Te);const St=I.toneMapping;I.toneMapping=ul;const kt=ve.viewport;if(ve.viewport!==void 0&&(ve.viewport=void 0),D.setupLightsView(ve),Qe===!0&&Pe.setGlobalState(I.clippingPlanes,ve),Uh(G,Te,ve),Ue.updateMultisampleRenderTarget(Xe),Ue.updateRenderTargetMipmap(Xe),It.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Xt=0,Yn=se.length;Xt<Yn;Xt++){const _n=se[Xt],{object:on,geometry:Zn,material:mt,group:Hi}=_n;if(mt.side===rs&&on.layers.test(ve.layers)){const ln=mt.side;mt.side=Lr,mt.needsUpdate=!0,Xg(on,Te,ve,Zn,mt,Hi),mt.side=ln,mt.needsUpdate=!0,Ye=!0}}Ye===!0&&(Ue.updateMultisampleRenderTarget(Xe),Ue.updateRenderTargetMipmap(Xe))}I.setRenderTarget(qe,Ze,ft),I.setClearColor(U,X),kt!==void 0&&(ve.viewport=kt),I.toneMapping=St}function Uh(G,se,Te){const ve=se.isScene===!0?se.overrideMaterial:null;for(let be=0,Xe=G.length;be<Xe;be++){const lt=G[be],{object:qe,geometry:Ze,group:ft}=lt;let St=lt.material;St.allowOverride===!0&&ve!==null&&(St=ve),qe.layers.test(Te.layers)&&Xg(qe,se,Te,Ze,St,ft)}}function Xg(G,se,Te,ve,be,Xe){F!==null&&be.isNodeMaterial&&F.setObject(G,be),G.onBeforeRender(I,se,Te,ve,be,Xe),G.modelViewMatrix.multiplyMatrices(Te.matrixWorldInverse,G.matrixWorld),G.normalMatrix.getNormalMatrix(G.modelViewMatrix),be.onBeforeRender(I,se,Te,ve,G,Xe),be.transparent===!0&&be.side===rs&&be.forceSinglePass===!1?(be.side=Lr,be.needsUpdate=!0,I.renderBufferDirect(Te,se,ve,be,G,Xe),be.side=cl,be.needsUpdate=!0,I.renderBufferDirect(Te,se,ve,be,G,Xe),be.side=rs):I.renderBufferDirect(Te,se,ve,be,G,Xe),G.onAfterRender(I,se,Te,ve,be,Xe)}function qg(G){let se=0;for(const Te of G)Te.texture!==null&&se++;return se}function Mc(G,se,Te){se.isScene!==!0&&(se=Rt);const ve=ke.get(G),be=D.state.lights,Xe=D.state.shadowsArray,lt=be.state.version,qe=Ce.getParameters(G,be.state,Xe,se,Te,D.state.lightProbeGridArray),Ze=Ce.getProgramCacheKey(qe);let ft=ve.programs;ve.environment=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?se.environment:null,ve.fog=se.fog;const St=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap;ve.envMap=q.get(G.envMap||ve.environment,St),ve.envMapRotation=ve.environment!==null&&G.envMap===null?se.environmentRotation:G.envMapRotation,ft===void 0&&(G.addEventListener("dispose",hn),ft=new Map,ve.programs=ft,ve.programVariants=new Map);let kt=ft.get(Ze);if(kt!==void 0){if(ve.currentProgram===kt&&ve.lightsStateVersion===lt)return Yg(G,qe),kt}else qe.uniforms=Ce.getUniforms(G),F!==null&&G.isNodeMaterial&&F.build(G,Te,qe),G.onBeforeCompile(qe,I),kt=Ce.acquireProgram(qe,Ze),ft.set(Ze,kt),ve.uniforms=qe.uniforms;const Ye=ve.uniforms;return(!G.isShaderMaterial&&!G.isRawShaderMaterial||G.clipping===!0)&&(Ye.clippingPlanes=Pe.uniform),Yg(G,qe),ve.needsLights=Ii(G),ve.lightsStateVersion=lt,ve.needsLights&&(Ye.ambientLightColor.value=be.state.ambient,Ye.lightProbe.value=be.state.probe,Ye.sunLights.value=be.state.sun,Ye.sunLightShadows.value=be.state.sunShadow,Ye.directionalLights.value=be.state.directional,Ye.directionalLightShadows.value=be.state.directionalShadow,Ye.spotLights.value=be.state.spot,Ye.spotLightShadows.value=be.state.spotShadow,Ye.rectAreaLights.value=be.state.rectArea,Ye.ltc_1.value=be.state.rectAreaLTC1,Ye.ltc_2.value=be.state.rectAreaLTC2,Ye.pointLights.value=be.state.point,Ye.pointLightShadows.value=be.state.pointShadow,Ye.hemisphereLights.value=be.state.hemi,Ye.sunShadowMatrix.value=be.state.sunShadowMatrix,Ye.sunShadowCascade.value=be.state.sunShadowCascade,Ye.directionalShadowMatrix.value=be.state.directionalShadowMatrix,Ye.spotLightMatrix.value=be.state.spotLightMatrix,Ye.spotLightMap.value=be.state.spotLightMap,Ye.pointShadowMatrix.value=be.state.pointShadowMatrix),ve.numLightProbeGrids=qg(D.state.lightProbeGridArray),ve.currentProgram=kt,ve.uniformsList=null,kt}function Kg(G,se,Te,ve,be){const Xe=ke.get(G),lt=Xe.currentProgram.id+","+ve+","+be;let qe=Xe.programVariants.get(lt);return qe===void 0?(qe=Mc(G,se,Te),Xe.programVariants.set(lt,qe)):(Xe.currentProgram=qe,Xe.uniformsList=null,Xe.outputColorSpace=ve,Xe.toneMapping=be),qe}function Bh(G){if(G.uniformsList===null){const se=G.currentProgram.getUniforms();G.uniformsList=tS.seqWithValue(se.seq,G.uniforms)}return G.uniformsList}function Yg(G,se){const Te=ke.get(G);Te.outputColorSpace=se.outputColorSpace,Te.batching=se.batching,Te.batchingColor=se.batchingColor,Te.instancing=se.instancing,Te.instancingColor=se.instancingColor,Te.instancingMorph=se.instancingMorph,Te.skinning=se.skinning,Te.morphTargets=se.morphTargets,Te.morphNormals=se.morphNormals,Te.morphColors=se.morphColors,Te.morphTargetsCount=se.morphTargetsCount,Te.numClippingPlanes=se.numClippingPlanes,Te.numIntersection=se.numClipIntersection,Te.vertexAlphas=se.vertexAlphas,Te.vertexTangents=se.vertexTangents,Te.toneMapping=se.toneMapping}function iS(G,se,Te,ve,be){se.isScene!==!0&&(se=Rt),Ue.resetTextureUnits();const Xe=se.fog,lt=ve.isMeshStandardMaterial||ve.isMeshLambertMaterial||ve.isMeshPhongMaterial?se.environment:null,qe=Z===null?I.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Yt.workingColorSpace,Ze=ve.isMeshStandardMaterial||ve.isMeshLambertMaterial&&!ve.envMap||ve.isMeshPhongMaterial&&!ve.envMap,ft=q.get(ve.envMap||lt,Ze),St=ve.vertexColors===!0&&!!Te.attributes.color&&Te.attributes.color.itemSize===4,kt=!!Te.attributes.tangent&&(!!ve.normalMap||ve.anisotropy>0),Ye=!!Te.morphAttributes.position,Xt=!!Te.morphAttributes.normal,Yn=!!Te.morphAttributes.color;let _n=ul;ve.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(_n=I.toneMapping);const on=Te.morphAttributes.position||Te.morphAttributes.normal||Te.morphAttributes.color,Zn=on!==void 0?on.length:0,mt=ke.get(ve),Hi=D.state.lights;if(Qe===!0&&(tt===!0||G!==$)){const Vn=G===$&&ve.id===Q;Pe.setState(ve,G,Vn)}let ln=!1,_l=!1;ve.version===mt.__version?mt.needsLights&&mt.lightsStateVersion!==Hi.state.version||be.isBatchedMesh&&mt.batching===!1||!be.isBatchedMesh&&mt.batching===!0||be.isBatchedMesh&&mt.batchingColor===!0&&be._colorsTexture===null||be.isBatchedMesh&&mt.batchingColor===!1&&be._colorsTexture!==null||be.isInstancedMesh&&mt.instancing===!1||!be.isInstancedMesh&&mt.instancing===!0||be.isSkinnedMesh&&mt.skinning===!1||!be.isSkinnedMesh&&mt.skinning===!0||be.isInstancedMesh&&mt.instancingColor===!0&&be.instanceColor===null||be.isInstancedMesh&&mt.instancingColor===!1&&be.instanceColor!==null||be.isInstancedMesh&&mt.instancingMorph===!0&&be.morphTexture===null||be.isInstancedMesh&&mt.instancingMorph===!1&&be.morphTexture!==null||mt.envMap!==ft||ve.fog===!0&&mt.fog!==Xe||mt.numClippingPlanes!==void 0&&(mt.numClippingPlanes!==Pe.numPlanes||mt.numIntersection!==Pe.numIntersection)||mt.vertexAlphas!==St||mt.vertexTangents!==kt||mt.morphTargets!==Ye||mt.morphNormals!==Xt||mt.morphColors!==Yn||mt.morphTargetsCount!==Zn||mt.numLightProbeGrids!==qg(D.state.lightProbeGridArray)?ln=!0:(mt.outputColorSpace!==qe||mt.toneMapping!==_n)&&(_l=!0):(ln=!0,mt.__version=ve.version);let Et=mt.currentProgram;(ln===!0||_l===!0)&&(Et=_l===!0?Kg(ve,se,be,qe,_n):Mc(ve,se,be),F&&ve.isNodeMaterial&&F.onUpdateProgram(ve,Et,mt));let rf=!1,ta=!1,Da=!1;const Ut=Et.getUniforms(),pn=mt.uniforms;if(He.useProgram(Et.program)&&(rf=!0,ta=!0,Da=!0),ve.id!==Q&&(Q=ve.id,ta=!0),rf||$!==G){He.buffers.depth.getReversed()&&G.reversedDepth!==!0&&(G._reversedDepth=!0,G.updateProjectionMatrix()),Ut.setValue(ae,"projectionMatrix",G.projectionMatrix),Ut.setValue(ae,"viewMatrix",G.matrixWorldInverse);const ei=Ut.map.cameraPosition;ei!==void 0&&ei.setValue(ae,Ft.setFromMatrixPosition(G.matrixWorld)),At.logarithmicDepthBuffer&&Ut.setValue(ae,"logDepthBufFC",2/(Math.log(G.far+1)/Math.LN2)),(ve.isMeshPhongMaterial||ve.isMeshToonMaterial||ve.isMeshLambertMaterial||ve.isMeshBasicMaterial||ve.isMeshStandardMaterial||ve.isShaderMaterial)&&Ut.setValue(ae,"isOrthographic",G.isOrthographicCamera===!0),$!==G&&($=G,ta=!0,Da=!0)}if(mt.needsLights&&(Hi.state.sunShadowMap.length>0&&Ut.setValue(ae,"sunShadowMap",Hi.state.sunShadowMap,Ue),Hi.state.directionalShadowMap.length>0&&Ut.setValue(ae,"directionalShadowMap",Hi.state.directionalShadowMap,Ue),Hi.state.spotShadowMap.length>0&&Ut.setValue(ae,"spotShadowMap",Hi.state.spotShadowMap,Ue),Hi.state.pointShadowMap.length>0&&Ut.setValue(ae,"pointShadowMap",Hi.state.pointShadowMap,Ue)),be.isSkinnedMesh){Ut.setOptional(ae,be,"bindMatrix"),Ut.setOptional(ae,be,"bindMatrixInverse");const Vn=be.skeleton;Vn&&(Vn.boneTexture===null&&Vn.computeBoneTexture(),Ut.setValue(ae,"boneTexture",Vn.boneTexture,Ue))}be.isBatchedMesh&&(Ut.setOptional(ae,be,"batchingTexture"),Ut.setValue(ae,"batchingTexture",be._matricesTexture,Ue),Ut.setOptional(ae,be,"batchingIdTexture"),Ut.setValue(ae,"batchingIdTexture",be._indirectTexture,Ue),Ut.setOptional(ae,be,"batchingColorTexture"),be._colorsTexture!==null&&Ut.setValue(ae,"batchingColorTexture",be._colorsTexture,Ue));const Ur=Te.morphAttributes;if((Ur.position!==void 0||Ur.normal!==void 0||Ur.color!==void 0)&&Re.update(be,Te,Et),(ta||mt.receiveShadow!==be.receiveShadow)&&(mt.receiveShadow=be.receiveShadow,Ut.setValue(ae,"receiveShadow",be.receiveShadow)),(ve.isMeshStandardMaterial||ve.isMeshLambertMaterial||ve.isMeshPhongMaterial)&&ve.envMap===null&&se.environment!==null&&(pn.envMapIntensity.value=se.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=zFe()),ta){if(Ut.setValue(ae,"toneMappingExposure",I.toneMappingExposure),mt.needsLights&&xo(pn,Da),Xe&&ve.fog===!0&&Be.refreshFogUniforms(pn,Xe),Be.refreshMaterialUniforms(pn,ve,ce,ie,D.state.transmissionRenderTarget[G.id]),mt.needsLights&&mt.numLightProbeGrids>0){const Vn=R;let ei=0;for(const Na of D.state.lightProbeGridArray)Na.texture!==null&&(Vn.textures[ei]=Na.texture,Vn.min[ei]=Na.boundingBox.min,Vn.max[ei]=Na.boundingBox.max,Vn.resolution[ei]=Na.resolution,ei++);for(const Na in Vn)Vn[Na].length=ei;pn.probesSH.value=Vn.textures,pn.probesMin.value=Vn.min,pn.probesMax.value=Vn.max,pn.probesResolution.value=Vn.resolution}tS.upload(ae,Bh(mt),pn,Ue)}if(ve.isShaderMaterial&&ve.uniformsNeedUpdate===!0&&(tS.upload(ae,Bh(mt),pn,Ue),ve.uniformsNeedUpdate=!1),ve.isSpriteMaterial&&Ut.setValue(ae,"center",be.center),Ut.setValue(ae,"modelViewMatrix",be.modelViewMatrix),Ut.setValue(ae,"normalMatrix",be.normalMatrix),Ut.setValue(ae,"modelMatrix",be.matrixWorld),ve.uniformsGroups!==void 0){const Vn=ve.uniformsGroups;for(let ei=0,Na=Vn.length;ei<Na;ei++){const rS=Vn[ei];pt.update(rS,Et),pt.bind(rS,Et)}}return Et}function xo(G,se){G.ambientLightColor.needsUpdate=se,G.lightProbe.needsUpdate=se,G.sunLights.needsUpdate=se,G.sunLightShadows.needsUpdate=se,G.directionalLights.needsUpdate=se,G.directionalLightShadows.needsUpdate=se,G.pointLights.needsUpdate=se,G.pointLightShadows.needsUpdate=se,G.spotLights.needsUpdate=se,G.spotLightShadows.needsUpdate=se,G.rectAreaLights.needsUpdate=se,G.hemisphereLights.needsUpdate=se}function Ii(G){return G.isMeshLambertMaterial||G.isMeshToonMaterial||G.isMeshPhongMaterial||G.isMeshStandardMaterial||G.isShadowMaterial||G.isShaderMaterial&&G.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(G,se,Te){const ve=ke.get(G);ve.__autoAllocateDepthBuffer=G.resolveDepthBuffer===!1,ve.__autoAllocateDepthBuffer===!1&&(ve.__useRenderToTexture=!1),ke.get(G.texture).__webglTexture=se,ke.get(G.depthTexture).__webglTexture=ve.__autoAllocateDepthBuffer?void 0:Te,ve.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(G,se){const Te=ke.get(G);Te.__webglFramebuffer=se,Te.__useDefaultFramebuffer=se===void 0},this.setRenderTarget=function(G,se=0,Te=0){Z=G,H=se,K=Te;let ve=null,be=!1,Xe=!1;if(G){const qe=ke.get(G);if(qe.__useDefaultFramebuffer!==void 0){He.bindFramebuffer(ae.FRAMEBUFFER,qe.__webglFramebuffer),re.copy(G.viewport),xe.copy(G.scissor),we=G.scissorTest,He.viewport(re),He.scissor(xe),He.setScissorTest(we),Q=-1;return}else if(qe.__webglFramebuffer===void 0)Ue.setupRenderTarget(G);else if(qe.__hasExternalTextures)Ue.rebindTextures(G,ke.get(G.texture).__webglTexture,ke.get(G.depthTexture).__webglTexture);else if(G.depthBuffer){const St=G.depthTexture;if(qe.__boundDepthTexture!==St){if(St!==null&&ke.has(St)&&(G.width!==St.image.width||G.height!==St.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(G)}}const Ze=G.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Xe=!0);const ft=ke.get(G).__webglFramebuffer;G.isWebGLCubeRenderTarget?(Array.isArray(ft[se])?ve=ft[se][Te]:ve=ft[se],be=!0):G.samples>0&&Ue.useMultisampledRTT(G)===!1?ve=ke.get(G).__webglMultisampledFramebuffer:Array.isArray(ft)?ve=ft[Te]:ve=ft,re.copy(G.viewport),xe.copy(G.scissor),we=G.scissorTest}else re.copy(ue).multiplyScalar(ce).floor(),xe.copy(te).multiplyScalar(ce).floor(),we=Le;if(Te!==0&&(ve=W),He.bindFramebuffer(ae.FRAMEBUFFER,ve)&&He.drawBuffers(G,ve),He.viewport(re),He.scissor(xe),He.setScissorTest(we),be){const qe=ke.get(G.texture);ae.framebufferTexture2D(ae.FRAMEBUFFER,ae.COLOR_ATTACHMENT0,ae.TEXTURE_CUBE_MAP_POSITIVE_X+se,qe.__webglTexture,Te)}else if(Xe){const qe=se;for(let Ze=0;Ze<G.textures.length;Ze++){const ft=ke.get(G.textures[Ze]);ae.framebufferTextureLayer(ae.FRAMEBUFFER,ae.COLOR_ATTACHMENT0+Ze,ft.__webglTexture,Te,qe)}}else if(G!==null&&Te!==0){const qe=ke.get(G.texture);ae.framebufferTexture2D(ae.FRAMEBUFFER,ae.COLOR_ATTACHMENT0,ae.TEXTURE_2D,qe.__webglTexture,Te)}Q=-1};function tr(G){const se=ke.get(G);return(se.__readFormat!==G.format||se.__readType!==G.type)&&(se.__readFormat=G.format,se.__readType=G.type,se.__formatReadable=At.textureFormatReadable(G.format),se.__typeReadable=At.textureTypeReadable(G.type)),se}this.readRenderTargetPixels=function(G,se,Te,ve,be,Xe,lt,qe=0){if(!(G&&G.isWebGLRenderTarget)){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=ke.get(G).__webglFramebuffer;if(G.isWebGLCubeRenderTarget&&lt!==void 0&&(Ze=Ze[lt],Array.isArray(Ze)&&(Ze=Ze[0])),Ze){He.bindFramebuffer(ae.FRAMEBUFFER,Ze);try{const ft=G.textures[qe],St=ft.format,kt=ft.type;G.textures.length>1&&ae.readBuffer(ae.COLOR_ATTACHMENT0+qe);const Ye=tr(ft);if(Ye.__formatReadable===!1){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=G.width-ve&&Te>=0&&Te<=G.height-be&&ae.readPixels(se,Te,ve,be,Ve.convert(St),Ve.convert(kt),Xe)}finally{const ft=Z!==null?ke.get(Z).__webglFramebuffer:null;He.bindFramebuffer(ae.FRAMEBUFFER,ft)}}},this.readRenderTargetPixelsAsync=async function(G,se,Te,ve,be,Xe,lt,qe=0){if(!(G&&G.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=ke.get(G).__webglFramebuffer;if(G.isWebGLCubeRenderTarget&&lt!==void 0&&(Ze=Ze[lt],Array.isArray(Ze)&&(Ze=Ze[0])),Ze)if(se>=0&&se<=G.width-ve&&Te>=0&&Te<=G.height-be){He.bindFramebuffer(ae.FRAMEBUFFER,Ze);const ft=G.textures[qe],St=ft.format,kt=ft.type;G.textures.length>1&&ae.readBuffer(ae.COLOR_ATTACHMENT0+qe);const Ye=tr(ft);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Xt=ae.createBuffer();ae.bindBuffer(ae.PIXEL_PACK_BUFFER,Xt),ae.bufferData(ae.PIXEL_PACK_BUFFER,Xe.byteLength,ae.STREAM_READ),ae.readPixels(se,Te,ve,be,Ve.convert(St),Ve.convert(kt),0),ae.bindBuffer(ae.PIXEL_PACK_BUFFER,null);const Yn=Z!==null?ke.get(Z).__webglFramebuffer:null;He.bindFramebuffer(ae.FRAMEBUFFER,Yn);const _n=ae.fenceSync(ae.SYNC_GPU_COMMANDS_COMPLETE,0);return ae.flush(),await XIe(ae,_n,4),ae.bindBuffer(ae.PIXEL_PACK_BUFFER,Xt),ae.getBufferSubData(ae.PIXEL_PACK_BUFFER,0,Xe),ae.bindBuffer(ae.PIXEL_PACK_BUFFER,null),ae.deleteBuffer(Xt),ae.deleteSync(_n),Xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(G,se=null,Te=0){const ve=Math.pow(2,-Te),be=Math.floor(G.image.width*ve),Xe=Math.floor(G.image.height*ve),lt=se!==null?se.x:0,qe=se!==null?se.y:0;Ue.setTexture2D(G,0),ae.copyTexSubImage2D(ae.TEXTURE_2D,Te,0,0,lt,qe,be,Xe),He.unbindTexture()},this.copyTextureToTexture=function(G,se,Te=null,ve=null,be=0,Xe=0){let lt,qe,Ze,ft,St,kt,Ye,Xt,Yn;const _n=G.isCompressedTexture?G.mipmaps[Xe]:G.image;if(Te!==null)lt=Te.max.x-Te.min.x,qe=Te.max.y-Te.min.y,Ze=Te.isBox3?Te.max.z-Te.min.z:1,ft=Te.min.x,St=Te.min.y,kt=Te.isBox3?Te.min.z:0;else{const Ut=Math.pow(2,-be);lt=Math.floor(_n.width*Ut),qe=Math.floor(_n.height*Ut),G.isDataArrayTexture?Ze=_n.depth:G.isData3DTexture?Ze=Math.floor(_n.depth*Ut):Ze=1,ft=0,St=0,kt=0}ve!==null?(Ye=ve.x,Xt=ve.y,Yn=ve.z):(Ye=0,Xt=0,Yn=0);const on=Ve.convert(se.format),Zn=Ve.convert(se.type);let mt;se.isData3DTexture?(Ue.setTexture3D(se,0),mt=ae.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(Ue.setTexture2DArray(se,0),mt=ae.TEXTURE_2D_ARRAY):(Ue.setTexture2D(se,0),mt=ae.TEXTURE_2D),He.activeTexture(ae.TEXTURE0),He.pixelStorei(ae.UNPACK_FLIP_Y_WEBGL,se.flipY),He.pixelStorei(ae.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),He.pixelStorei(ae.UNPACK_ALIGNMENT,se.unpackAlignment);const Hi=He.getParameter(ae.UNPACK_ROW_LENGTH),ln=He.getParameter(ae.UNPACK_IMAGE_HEIGHT),_l=He.getParameter(ae.UNPACK_SKIP_PIXELS),Et=He.getParameter(ae.UNPACK_SKIP_ROWS),rf=He.getParameter(ae.UNPACK_SKIP_IMAGES);He.pixelStorei(ae.UNPACK_ROW_LENGTH,_n.width),He.pixelStorei(ae.UNPACK_IMAGE_HEIGHT,_n.height),He.pixelStorei(ae.UNPACK_SKIP_PIXELS,ft),He.pixelStorei(ae.UNPACK_SKIP_ROWS,St),He.pixelStorei(ae.UNPACK_SKIP_IMAGES,kt);const ta=G.isDataArrayTexture||G.isData3DTexture,Da=se.isDataArrayTexture||se.isData3DTexture;if(G.isDepthTexture){const Ut=ke.get(G),pn=ke.get(se),Ur=ke.get(Ut.__renderTarget),Vn=ke.get(pn.__renderTarget);He.bindFramebuffer(ae.READ_FRAMEBUFFER,Ur.__webglFramebuffer),He.bindFramebuffer(ae.DRAW_FRAMEBUFFER,Vn.__webglFramebuffer);for(let ei=0;ei<Ze;ei++)ta&&(ae.framebufferTextureLayer(ae.READ_FRAMEBUFFER,ae.COLOR_ATTACHMENT0,ke.get(G).__webglTexture,be,kt+ei),ae.framebufferTextureLayer(ae.DRAW_FRAMEBUFFER,ae.COLOR_ATTACHMENT0,ke.get(se).__webglTexture,Xe,Yn+ei)),ae.blitFramebuffer(ft,St,ft+lt,St+qe,Ye,Xt,Ye+lt,Xt+qe,ae.DEPTH_BUFFER_BIT,ae.NEAREST);He.bindFramebuffer(ae.READ_FRAMEBUFFER,null),He.bindFramebuffer(ae.DRAW_FRAMEBUFFER,null)}else if(be!==0||G.isRenderTargetTexture||ke.has(G)){const Ut=ke.get(G),pn=ke.get(se);He.bindFramebuffer(ae.READ_FRAMEBUFFER,j),He.bindFramebuffer(ae.DRAW_FRAMEBUFFER,Y);for(let Ur=0;Ur<Ze;Ur++)ta?ae.framebufferTextureLayer(ae.READ_FRAMEBUFFER,ae.COLOR_ATTACHMENT0,Ut.__webglTexture,be,kt+Ur):ae.framebufferTexture2D(ae.READ_FRAMEBUFFER,ae.COLOR_ATTACHMENT0,ae.TEXTURE_2D,Ut.__webglTexture,be),Da?ae.framebufferTextureLayer(ae.DRAW_FRAMEBUFFER,ae.COLOR_ATTACHMENT0,pn.__webglTexture,Xe,Yn+Ur):ae.framebufferTexture2D(ae.DRAW_FRAMEBUFFER,ae.COLOR_ATTACHMENT0,ae.TEXTURE_2D,pn.__webglTexture,Xe),be!==0?ae.blitFramebuffer(ft,St,ft+lt,St+qe,Ye,Xt,Ye+lt,Xt+qe,ae.COLOR_BUFFER_BIT,ae.NEAREST):Da?ae.copyTexSubImage3D(mt,Xe,Ye,Xt,Yn+Ur,ft,St,lt,qe):ae.copyTexSubImage2D(mt,Xe,Ye,Xt,ft,St,lt,qe);He.bindFramebuffer(ae.READ_FRAMEBUFFER,null),He.bindFramebuffer(ae.DRAW_FRAMEBUFFER,null)}else Da?G.isDataTexture||G.isData3DTexture?ae.texSubImage3D(mt,Xe,Ye,Xt,Yn,lt,qe,Ze,on,Zn,_n.data):se.isCompressedArrayTexture?ae.compressedTexSubImage3D(mt,Xe,Ye,Xt,Yn,lt,qe,Ze,on,_n.data):ae.texSubImage3D(mt,Xe,Ye,Xt,Yn,lt,qe,Ze,on,Zn,_n):G.isDataTexture?ae.texSubImage2D(ae.TEXTURE_2D,Xe,Ye,Xt,lt,qe,on,Zn,_n.data):G.isCompressedTexture?ae.compressedTexSubImage2D(ae.TEXTURE_2D,Xe,Ye,Xt,_n.width,_n.height,on,_n.data):ae.texSubImage2D(ae.TEXTURE_2D,Xe,Ye,Xt,lt,qe,on,Zn,_n);He.pixelStorei(ae.UNPACK_ROW_LENGTH,Hi),He.pixelStorei(ae.UNPACK_IMAGE_HEIGHT,ln),He.pixelStorei(ae.UNPACK_SKIP_PIXELS,_l),He.pixelStorei(ae.UNPACK_SKIP_ROWS,Et),He.pixelStorei(ae.UNPACK_SKIP_IMAGES,rf),Xe===0&&se.generateMipmaps===!0&&se.mipmapsAutoUpdate===!0&&ae.generateMipmap(mt),He.unbindTexture()},this.initRenderTarget=function(G){ke.get(G).__webglFramebuffer===void 0&&Ue.setupRenderTarget(G)},this.initTexture=function(G){G.isCubeTexture?Ue.setTextureCube(G,0):G.isData3DTexture?Ue.setTexture3D(G,0):G.isDataArrayTexture||G.isCompressedArrayTexture?Ue.setTexture2DArray(G,0):Ue.setTexture2D(G,0),He.unbindTexture()},this.resetState=function(){H=0,K=0,Z=null,He.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return co}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(e),n.unpackColorSpace=Yt._getUnpackColorSpace()}}function yq(t,e){if(e===LIe)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),t;if(e===LP||e===M$){let n=t.getIndex();if(n===null){const a=[],s=t.getAttribute("position");if(s!==void 0){for(let l=0;l<s.count;l++)a.push(l);t.setIndex(a),n=t.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),t}const i=n.count-2,r=[];if(e===LP)for(let a=1;a<=i;a++)r.push(n.getX(0)),r.push(n.getX(a)),r.push(n.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(n.getX(a)),r.push(n.getX(a+1)),r.push(n.getX(a+2))):(r.push(n.getX(a+2)),r.push(n.getX(a+1)),r.push(n.getX(a)));return r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),t.setIndex(r),t.clearGroups(),t}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),t}function VFe(t){const e=new Map,n=new Map,i=t.clone();return xq(t,i,function(r,a){e.set(a,r),n.set(r,a)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;const a=r,s=e.get(r),l=s.skeleton.bones;a.skeleton=s.skeleton.clone(),a.bindMatrix.copy(s.bindMatrix),a.skeleton.bones=l.map(function(u){return n.get(u)}),a.bind(a.skeleton,a.bindMatrix)}),i}function xq(t,e,n){n(t,e);for(let i=0;i<t.children.length;i++)xq(t.children[i],e.children[i],n)}class HFe extends Ch{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(n){return new qFe(n)}),this.register(function(n){return new KFe(n)}),this.register(function(n){return new YFe(n)}),this.register(function(n){return new aze(n)}),this.register(function(n){return new oze(n)}),this.register(function(n){return new sze(n)}),this.register(function(n){return new QFe(n)}),this.register(function(n){return new JFe(n)}),this.register(function(n){return new eze(n)}),this.register(function(n){return new tze(n)}),this.register(function(n){return new XFe(n)}),this.register(function(n){return new nze(n)}),this.register(function(n){return new ZFe(n)}),this.register(function(n){return new rze(n)}),this.register(function(n){return new ize(n)}),this.register(function(n){return new WFe(n)}),this.register(function(n){return new bq(n,$t.EXT_MESHOPT_COMPRESSION)}),this.register(function(n){return new bq(n,$t.KHR_MESHOPT_COMPRESSION)}),this.register(function(n){return new lze(n)})}load(e,n,i,r){const a=this;let s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){const f=jg.extractUrlBase(e);s=jg.resolveURL(f,this.path)}else s=jg.extractUrlBase(e);this.manager.itemStart(e);const l=function(f){r?r(f):console.error(f),a.manager.itemError(e),a.manager.itemEnd(e)},u=new OX(this.manager);u.setPriority(this.priority),u.setCache(this.cache),u.setPath(this.path),u.setResponseType("arraybuffer"),u.setRequestHeader(this.requestHeader),u.setWithCredentials(this.withCredentials),u.load(e,function(f){try{a.parse(f,s,function(h){n(h),a.manager.itemEnd(e)},l)}catch(h){l(h)}},i,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,n,i,r){let a;const s={},l={},u=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(u.decode(new Uint8Array(e,0,4))===_q){try{s[$t.KHR_BINARY_GLTF]=new cze(e)}catch(p){r&&r(p);return}a=JSON.parse(s[$t.KHR_BINARY_GLTF].content)}else a=JSON.parse(u.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const f=new Sze(a,{path:n||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});f.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const p=this.pluginCallbacks[h](f);p.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[p.name]=p,s[p.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){const p=a.extensionsUsed[h],m=a.extensionsRequired||[];switch(p){case $t.KHR_MATERIALS_UNLIT:s[p]=new $Fe;break;case $t.KHR_DRACO_MESH_COMPRESSION:s[p]=new uze(a,this.dracoLoader);break;case $t.KHR_TEXTURE_TRANSFORM:s[p]=new fze;break;case $t.KHR_MESH_QUANTIZATION:s[p]=new dze;break;default:m.indexOf(p)>=0&&l[p]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+p+'".')}}f.setExtensions(s),f.setPlugins(l),f.parse(i,r)}parseAsync(e,n){const i=this;return new Promise(function(r,a){i.parse(e,n,r,a)})}}function GFe(){let t={};return{get:function(e){return t[e]},add:function(e,n){t[e]=n},remove:function(e){delete t[e]},removeAll:function(){t={}}}}function qn(t,e,n){const i=t.json.materials[e];return i.extensions&&i.extensions[n]?i.extensions[n]:null}const $t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class WFe{constructor(e){this.parser=e,this.name=$t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,n=this.parser.json.nodes||[];for(let i=0,r=n.length;i<r;i++){const a=n[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){const n=this.parser,i="light:"+e;let r=n.cache.get(i);if(r)return r;const a=n.json,u=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e];let f;const h=new Ct(16777215);u.color!==void 0&&h.setRGB(u.color[0],u.color[1],u.color[2],Kr);const p=u.range!==void 0?u.range:0;switch(u.type){case"directional":f=new BX(h),f.target.position.set(0,0,-1),f.add(f.target);break;case"point":f=new f3e(h),f.distance=p;break;case"spot":f=new c3e(h),f.distance=p,u.spot=u.spot||{},u.spot.innerConeAngle=u.spot.innerConeAngle!==void 0?u.spot.innerConeAngle:0,u.spot.outerConeAngle=u.spot.outerConeAngle!==void 0?u.spot.outerConeAngle:Math.PI/4,f.angle=u.spot.outerConeAngle,f.penumbra=1-u.spot.innerConeAngle/u.spot.outerConeAngle,f.target.position.set(0,0,-1),f.add(f.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+u.type)}return f.position.set(0,0,0),gs(f,u),u.intensity!==void 0&&(f.intensity=u.intensity),f.name=n.createUniqueName(u.name||"light_"+e),r=Promise.resolve(f),n.cache.add(i,r),r}getDependency(e,n){if(e==="light")return this._loadLight(n)}createNodeAttachment(e){const n=this,i=this.parser,a=i.json.nodes[e],l=(a.extensions&&a.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(u){return i._getNodeRef(n.cache,l,u)})}}class $Fe{constructor(){this.name=$t.KHR_MATERIALS_UNLIT}getMaterialType(){return _h}extendParams(e,n,i){const r=[];e.color=new Ct(1,1,1),e.opacity=1;const a=n.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const s=a.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],Kr),e.opacity=s[3]}a.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",a.baseColorTexture,ji))}return Promise.all(r)}}class XFe{constructor(e){this.parser=e,this.name=$t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,n){const i=qn(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(n.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class qFe{constructor(e){this.parser=e,this.name=$t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return qn(this.parser,e,this.name)!==null?Qr:null}extendMaterialParams(e,n){const i=qn(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];if(i.clearcoatFactor!==void 0&&(n.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(n,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(n.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(n,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(n,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const a=i.clearcoatNormalTexture.scale;n.clearcoatNormalScale=new tn(a,a)}return Promise.all(r)}}class KFe{constructor(e){this.parser=e,this.name=$t.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return qn(this.parser,e,this.name)!==null?Qr:null}extendMaterialParams(e,n){const i=qn(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];return n.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(n,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(r)}}class YFe{constructor(e){this.parser=e,this.name=$t.KHR_MATERIALS_DISPERSION}getMaterialType(e){return qn(this.parser,e,this.name)!==null?Qr:null}extendMaterialParams(e,n){const i=qn(this.parser,e,this.name);return i===null||(n.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class ZFe{constructor(e){this.parser=e,this.name=$t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return qn(this.parser,e,this.name)!==null?Qr:null}extendMaterialParams(e,n){const i=qn(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];return i.iridescenceFactor!==void 0&&(n.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(n,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(n.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(n,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}}class QFe{constructor(e){this.parser=e,this.name=$t.KHR_MATERIALS_SHEEN}getMaterialType(e){return qn(this.parser,e,this.name)!==null?Qr:null}extendMaterialParams(e,n){const i=qn(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];if(n.sheenColor=new Ct(0,0,0),n.sheenRoughness=0,n.sheen=1,i.sheenColorFactor!==void 0){const a=i.sheenColorFactor;n.sheenColor.setRGB(a[0],a[1],a[2],Kr)}return i.sheenRoughnessFactor!==void 0&&(n.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(n,"sheenColorMap",i.sheenColorTexture,ji)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(n,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}}class JFe{constructor(e){this.parser=e,this.name=$t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return qn(this.parser,e,this.name)!==null?Qr:null}extendMaterialParams(e,n){const i=qn(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];return i.transmissionFactor!==void 0&&(n.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(n,"transmissionMap",i.transmissionTexture)),Promise.all(r)}}class eze{constructor(e){this.parser=e,this.name=$t.KHR_MATERIALS_VOLUME}getMaterialType(e){return qn(this.parser,e,this.name)!==null?Qr:null}extendMaterialParams(e,n){const i=qn(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];n.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(n,"thicknessMap",i.thicknessTexture)),n.attenuationDistance=i.attenuationDistance||1/0;const a=i.attenuationColor||[1,1,1];return n.attenuationColor=new Ct().setRGB(a[0],a[1],a[2],Kr),Promise.all(r)}}class tze{constructor(e){this.parser=e,this.name=$t.KHR_MATERIALS_IOR}getMaterialType(e){return qn(this.parser,e,this.name)!==null?Qr:null}extendMaterialParams(e,n){const i=qn(this.parser,e,this.name);return i===null||(n.ior=i.ior!==void 0?i.ior:1.5,n.ior===0&&(n.ior=1e3)),Promise.resolve()}}class nze{constructor(e){this.parser=e,this.name=$t.KHR_MATERIALS_SPECULAR}getMaterialType(e){return qn(this.parser,e,this.name)!==null?Qr:null}extendMaterialParams(e,n){const i=qn(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];n.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(n,"specularIntensityMap",i.specularTexture));const a=i.specularColorFactor||[1,1,1];return n.specularColor=new Ct().setRGB(a[0],a[1],a[2],Kr),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(n,"specularColorMap",i.specularColorTexture,ji)),Promise.all(r)}}class ize{constructor(e){this.parser=e,this.name=$t.EXT_MATERIALS_BUMP}getMaterialType(e){return qn(this.parser,e,this.name)!==null?Qr:null}extendMaterialParams(e,n){const i=qn(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];return n.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(n,"bumpMap",i.bumpTexture)),Promise.all(r)}}class rze{constructor(e){this.parser=e,this.name=$t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return qn(this.parser,e,this.name)!==null?Qr:null}extendMaterialParams(e,n){const i=qn(this.parser,e,this.name);if(i===null)return Promise.resolve();const r=[];return i.anisotropyStrength!==void 0&&(n.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(n.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(n,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}}class aze{constructor(e){this.parser=e,this.name=$t.KHR_TEXTURE_BASISU}loadTexture(e){const n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const a=r.extensions[this.name],s=n.options.ktx2Loader;if(!s){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return n.loadTextureImage(e,a.source,s)}}class oze{constructor(e){this.parser=e,this.name=$t.EXT_TEXTURE_WEBP}loadTexture(e){const n=this.name,i=this.parser,r=i.json,a=r.textures[e];if(!a.extensions||!a.extensions[n])return null;const s=a.extensions[n],l=r.images[s.source];let u=i.textureLoader;if(l.uri){const f=i.options.manager.getHandler(l.uri);f!==null&&(u=f)}return i.loadTextureImage(e,s.source,u)}}class sze{constructor(e){this.parser=e,this.name=$t.EXT_TEXTURE_AVIF}loadTexture(e){const n=this.name,i=this.parser,r=i.json,a=r.textures[e];if(!a.extensions||!a.extensions[n])return null;const s=a.extensions[n],l=r.images[s.source];let u=i.textureLoader;if(l.uri){const f=i.options.manager.getHandler(l.uri);f!==null&&(u=f)}return i.loadTextureImage(e,s.source,u)}}class bq{constructor(e,n){this.name=n,this.parser=e}loadBufferView(e){const n=this.parser.json,i=n.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const r=i.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(l){const u=r.byteOffset||0,f=r.byteLength||0,h=r.count,p=r.byteStride,m=new Uint8Array(l,u,f);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(h,p,m,r.mode,r.filter).then(function(v){return v.buffer}):s.ready.then(function(){const v=new ArrayBuffer(h*p);return s.decodeGltfBuffer(new Uint8Array(v),h,p,m,r.mode,r.filter),v})})}else return null}}class lze{constructor(e){this.name=$t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const n=this.parser.json,i=n.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const r=n.meshes[i.mesh];for(const f of r.primitives)if(f.mode!==Oa.TRIANGLES&&f.mode!==Oa.TRIANGLE_STRIP&&f.mode!==Oa.TRIANGLE_FAN&&f.mode!==void 0)return null;const s=i.extensions[this.name].attributes,l=[],u={};for(const f in s)l.push(this.parser.getDependency("accessor",s[f]).then(h=>(u[f]=h,u[f])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(f=>{const h=f.pop(),p=h.isGroup?h.children:[h],m=f[0].count,v=[];for(const x of p){const b=new Bt,y=new Se,_=new Ca,M=new Se(1,1,1),C=new kLe(x.geometry,x.material,m);for(let P=0;P<m;P++)u.TRANSLATION&&y.fromBufferAttribute(u.TRANSLATION,P),u.ROTATION&&_.fromBufferAttribute(u.ROTATION,P),u.SCALE&&M.fromBufferAttribute(u.SCALE,P),C.setMatrixAt(P,b.compose(y,_,M));let R=null;for(const P in u)if(P==="_COLOR_0"){const D=u[P];C.instanceColor=new U_(D.array,D.itemSize,D.normalized)}else if(P!=="TRANSLATION"&&P!=="ROTATION"&&P!=="SCALE"){if(R===null){const T=C.geometry;R=new go,R.name=T.name;for(const O in T.attributes)R.setAttribute(O,T.attributes[O]);for(const O in T.morphAttributes)R.morphAttributes[O]=T.morphAttributes[O];T.index!==null&&R.setIndex(T.index),R.morphTargetsRelative=T.morphTargetsRelative;for(const O of T.groups)R.addGroup(O.start,O.count,O.materialIndex);T.boundingBox!==null&&(R.boundingBox=T.boundingBox.clone()),T.boundingSphere!==null&&(R.boundingSphere=T.boundingSphere.clone()),R.drawRange.start=T.drawRange.start,R.drawRange.count=T.drawRange.count,R.userData=Object.assign({},T.userData),C.geometry=R}const D=u[P];R.setAttribute(P,new U_(D.array,D.itemSize,D.normalized))}Xn.prototype.copy.call(C,x),this.parser.assignFinalMaterial(C),v.push(C)}return h.isGroup?(h.clear(),h.add(...v),h):v[0]}))}}const _q="glTF",Wg=12,Sq={JSON:1313821514,BIN:5130562};class cze{constructor(e){this.name=$t.KHR_BINARY_GLTF,this.content=null,this.body=null;const n=new DataView(e,0,Wg),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:n.getUint32(4,!0),length:n.getUint32(8,!0)},this.header.magic!==_q)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-Wg,a=new DataView(e,Wg);let s=0;for(;s<r;){const l=a.getUint32(s,!0);s+=4;const u=a.getUint32(s,!0);if(s+=4,u===Sq.JSON){const f=new Uint8Array(e,Wg+s,l);this.content=i.decode(f)}else if(u===Sq.BIN){const f=Wg+s;this.body=e.slice(f,f+l)}s+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class uze{constructor(e,n){if(!n)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=n,this.dracoLoader.preload()}decodePrimitive(e,n){const i=this.json,r=this.dracoLoader,a=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,l={},u={},f={};for(const h in s){const p=OO[h]||h.toLowerCase();l[p]=s[h]}for(const h in e.attributes){const p=OO[h]||h.toLowerCase();if(s[h]!==void 0){const m=i.accessors[e.attributes[h]],v=Nh[m.componentType];f[p]=v.name,u[p]=m.normalized===!0}}return n.getDependency("bufferView",a).then(function(h){return new Promise(function(p,m){r.decodeDracoFile(h,function(v){for(const x in v.attributes){const b=v.attributes[x],y=u[x];y!==void 0&&(b.normalized=y)}p(v)},l,f,Kr,m)})})}}class fze{constructor(){this.name=$t.KHR_TEXTURE_TRANSFORM}extendTexture(e,n){if((n.texCoord===void 0||n.texCoord===e.channel)&&n.offset===void 0&&n.rotation===void 0&&n.scale===void 0)return e;if(e=e.clone(),n.texCoord!==void 0&&(e.channel=n.texCoord),n.offset!==void 0&&e.offset.fromArray(n.offset),n.rotation!==void 0&&(e.rotation=n.rotation),n.scale!==void 0&&e.repeat.fromArray(n.scale),n.rotation!==void 0){const i=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class dze{constructor(){this.name=$t.KHR_MESH_QUANTIZATION}}class wq extends Eh{constructor(e,n,i,r){super(e,n,i,r)}copySampleValue_(e){const n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r*3+r;for(let s=0;s!==r;s++)n[s]=i[a+s];return n}interpolate_(e,n,i,r){const a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,u=l*2,f=l*3,h=r-n,p=(i-n)/h,m=p*p,v=m*p,x=e*f,b=x-f,y=-2*v+3*m,_=v-m,M=1-y,C=_-m+p;for(let R=0;R!==l;R++){const P=s[b+R+l],D=s[b+R+u]*h,T=s[x+R+l],O=s[x+R]*h;a[R]=M*P+C*D+y*T+_*O}return a}}const hze=new Ca;class pze extends wq{interpolate_(e,n,i,r){const a=super.interpolate_(e,n,i,r);return hze.fromArray(a).normalize().toArray(a),a}}const Oa={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Nh={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Aq={9728:Pi,9729:er,9984:v$,9985:s_,9986:bg,9987:os},Eq={33071:as,33648:o_,10497:rh},PO={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},OO={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},wc={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},mze={CUBICSPLINE:void 0,LINEAR:wg,STEP:Sg},DO={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function gze(t){return t.DefaultMaterial===void 0&&(t.DefaultMaterial=new vO({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:cl})),t.DefaultMaterial}function tf(t,e,n){for(const i in n.extensions)t[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=n.extensions[i])}function gs(t,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(t.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function vze(t,e,n){let i=!1,r=!1,a=!1;for(let f=0,h=e.length;f<h;f++){const p=e[f];if(p.POSITION!==void 0&&(i=!0),p.NORMAL!==void 0&&(r=!0),p.COLOR_0!==void 0&&(a=!0),i&&r&&a)break}if(!i&&!r&&!a)return Promise.resolve(t);const s=[],l=[],u=[];for(let f=0,h=e.length;f<h;f++){const p=e[f];if(i){const m=p.POSITION!==void 0?n.getDependency("accessor",p.POSITION):t.attributes.position;s.push(m)}if(r){const m=p.NORMAL!==void 0?n.getDependency("accessor",p.NORMAL):t.attributes.normal;l.push(m)}if(a){const m=p.COLOR_0!==void 0?n.getDependency("accessor",p.COLOR_0):t.attributes.color;u.push(m)}}return Promise.all([Promise.all(s),Promise.all(l),Promise.all(u)]).then(function(f){const h=f[0],p=f[1],m=f[2];return i&&(t.morphAttributes.position=h),r&&(t.morphAttributes.normal=p),a&&(t.morphAttributes.color=m),t.morphTargetsRelative=!0,t})}function yze(t,e){if(t.updateMorphTargets(),e.weights!==void 0)for(let n=0,i=e.weights.length;n<i;n++)t.morphTargetInfluences[n]=e.weights[n];if(e.extras&&Array.isArray(e.extras.targetNames)){const n=e.extras.targetNames;if(t.morphTargetInfluences.length===n.length){t.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++)t.morphTargetDictionary[n[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function xze(t){let e;const n=t.extensions&&t.extensions[$t.KHR_DRACO_MESH_COMPRESSION];if(n?e="draco:"+n.bufferView+":"+n.indices+":"+NO(n.attributes):e=t.indices+":"+NO(t.attributes)+":"+t.mode,t.targets!==void 0)for(let i=0,r=t.targets.length;i<r;i++)e+=":"+NO(t.targets[i]);return e}function NO(t){let e="";const n=Object.keys(t).sort();for(let i=0,r=n.length;i<r;i++)e+=n[i]+":"+t[n[i]]+";";return e}function IO(t){switch(t){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function bze(t){return t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?"image/jpeg":t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?"image/webp":t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const _ze=new Bt;class Sze{constructor(e={},n={}){this.json=e,this.extensions={},this.plugins={},this.options=n,this.cache=new GFe,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,a=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const l=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(l)===!0;const u=l.match(/Version\/(\d+)/);r=i&&u?parseInt(u[1],10):-1,a=l.indexOf("Firefox")>-1,s=a?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||a&&s<98?(this.textureLoader=new DX(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new h3e(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new OX(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,n){const i=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(s){const l={scene:s[0][r.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:r.asset,parser:i,userData:{}};return tf(a,l,r),gs(l,r),Promise.all(i._invokeAll(function(u){return u.afterRoot&&u.afterRoot(l)})).then(function(){for(const u of l.scenes)u.updateMatrixWorld();e(l)})}).catch(n)}_markDefs(){const e=this.json.nodes||[],n=this.json.skins||[],i=this.json.meshes||[];for(let r=0,a=n.length;r<a;r++){const s=n[r].joints;for(let l=0,u=s.length;l<u;l++)e[s[l]].isBone=!0}for(let r=0,a=e.length;r<a;r++){const s=e[r];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(i[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,n){n!==void 0&&(e.refs[n]===void 0&&(e.refs[n]=e.uses[n]=0),e.refs[n]++)}_getNodeRef(e,n,i){if(e.refs[n]<=1)return i;const r=i.clone(),a=(s,l)=>{const u=this.associations.get(s);u!=null&&this.associations.set(l,u);for(const[f,h]of s.children.entries())a(h,l.children[f])};return a(i,r),r.name+="_instance_"+e.uses[n]++,r}_invokeOne(e){const n=Object.values(this.plugins);n.push(this);for(let i=0;i<n.length;i++){const r=e(n[i]);if(r)return r}return null}_invokeAll(e){const n=Object.values(this.plugins);n.unshift(this);const i=[];for(let r=0;r<n.length;r++){const a=e(n[r]);a&&i.push(a)}return i}getDependency(e,n){const i=e+":"+n;let r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(n);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(n)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(n)});break;case"accessor":r=this.loadAccessor(n);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(n)});break;case"buffer":r=this.loadBuffer(n);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(n)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(n)});break;case"skin":r=this.loadSkin(n);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(n)});break;case"camera":r=this.loadCamera(n);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,n)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let n=this.cache.get(e);if(!n){const i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];n=Promise.all(r.map(function(a,s){return i.getDependency(e,s)})),this.cache.add(e,n)}return n}loadBuffer(e){const n=this.json.buffers[e],i=this.fileLoader;if(n.type&&n.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+n.type+" buffer type is not supported.");if(n.uri===void 0&&e===0)return Promise.resolve(this.extensions[$t.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(a,s){i.load(jg.resolveURL(n.uri,r.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+n.uri+'".'))})})}loadBufferView(e){const n=this.json.bufferViews[e];return this.getDependency("buffer",n.buffer).then(function(i){const r=n.byteLength||0,a=n.byteOffset||0;return i.slice(a,a+r)})}loadAccessor(e){const n=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const s=PO[r.type],l=Nh[r.componentType],u=r.normalized===!0,f=new l(r.count*s);return Promise.resolve(new Ra(f,s,u))}const a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(s){const l=s[0],u=PO[r.type],f=Nh[r.componentType],h=f.BYTES_PER_ELEMENT,p=h*u,m=r.byteOffset||0,v=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,x=r.normalized===!0;let b,y;if(v&&v!==p){const _=Math.floor(m/v),M="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+_+":"+r.count;let C=n.cache.get(M);C||(b=new f(l,_*v,r.count*v/h),C=new TLe(b,v/h),n.cache.add(M,C)),y=new aO(C,u,m%v/h,x)}else l===null?b=new f(r.count*u):b=new f(l,m,r.count*u),y=new Ra(b,u,x);if(r.sparse!==void 0){const _=PO.SCALAR,M=Nh[r.sparse.indices.componentType],C=r.sparse.indices.byteOffset||0,R=r.sparse.values.byteOffset||0,P=new M(s[1],C,r.sparse.count*_),D=new f(s[2],R,r.sparse.count*u);l!==null&&(y=new Ra(y.array.slice(),y.itemSize,y.normalized)),y.normalized=!1;for(let T=0,O=P.length;T<O;T++){const L=P[T];if(y.setX(L,D[T*u]),u>=2&&y.setY(L,D[T*u+1]),u>=3&&y.setZ(L,D[T*u+2]),u>=4&&y.setW(L,D[T*u+3]),u>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}y.normalized=x}return y})}loadTexture(e){const n=this.json,i=this.options,a=n.textures[e].source,s=n.images[a];let l=this.textureLoader;if(s.uri){const u=i.manager.getHandler(s.uri);u!==null&&(l=u)}return this.loadTextureImage(e,a,l)}loadTextureImage(e,n,i){const r=this,a=this.json,s=a.textures[e],l=a.images[n],u=(l.uri||l.bufferView)+":"+s.sampler;if(this.textureCache[u])return this.textureCache[u];const f=this.loadImageSource(n,i).then(function(h){h.flipY=!1,h.name=s.name||l.name||"",h.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(h.name=l.uri);const m=(a.samplers||{})[s.sampler]||{};return h.magFilter=Aq[m.magFilter]||er,h.minFilter=Aq[m.minFilter]||os,h.wrapS=Eq[m.wrapS]||rh,h.wrapT=Eq[m.wrapT]||rh,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Pi&&h.minFilter!==er,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[u]=f,f}loadImageSource(e,n){const i=this,r=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(m=>m.clone());const s=r.images[e],l=self.URL||self.webkitURL;let u=s.uri||"",f=!1,h;if(n.isKTX2Loader===!0&&s.bufferView!==void 0)h=i.getDependency("bufferView",s.bufferView).then(function(m){return new Promise(function(v,x){n.parse(m,v,x)})});else{if(s.bufferView!==void 0)u=i.getDependency("bufferView",s.bufferView).then(function(m){f=!0;const v=new Blob([m],{type:s.mimeType});return u=l.createObjectURL(v),u});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(u).then(function(m){return new Promise(function(v,x){let b=v;n.isImageBitmapLoader===!0&&(b=function(y){const _=new Oi(y);_.needsUpdate=!0,v(_)}),n.load(jg.resolveURL(m,a.path),b,void 0,x)})})}const p=h.then(function(m){return f===!0&&l.revokeObjectURL(u),gs(m,s),m.userData.mimeType=s.mimeType||bze(s.uri),m}).catch(function(m){throw console.error("THREE.GLTFLoader: Couldn't load texture",u),m});return this.sourceCache[e]=p,p}assignTexture(e,n,i,r){const a=this;return this.getDependency("texture",i.index).then(function(s){if(!s)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(s=s.clone(),s.channel=i.texCoord),a.extensions[$t.KHR_TEXTURE_TRANSFORM]){const l=i.extensions!==void 0?i.extensions[$t.KHR_TEXTURE_TRANSFORM]:void 0;if(l){const u=a.associations.get(s);s=a.extensions[$t.KHR_TEXTURE_TRANSFORM].extendTexture(s,l),a.associations.set(s,u)}}return r!==void 0&&(s.colorSpace=r),e[n]=s,s})}assignFinalMaterial(e){const n=e.geometry;let i=e.material;const r=n.attributes.tangent===void 0,a=n.attributes.color!==void 0,s=n.attributes.normal===void 0;if(e.isPoints){const l="PointsMaterial:"+i.uuid;let u=this.cache.get(l);u||(u=new gX,ds.prototype.copy.call(u,i),u.color.copy(i.color),u.map=i.map,u.sizeAttenuation=!1,this.cache.add(l,u)),i=u}else if(e.isLine){const l="LineBasicMaterial:"+i.uuid;let u=this.cache.get(l);u||(u=new fX,ds.prototype.copy.call(u,i),u.color.copy(i.color),u.map=i.map,this.cache.add(l,u)),i=u}if(r||a||s){let l="ClonedMaterial:"+i.uuid+":";r&&(l+="derivative-tangents:"),a&&(l+="vertex-colors:"),s&&(l+="flat-shading:");let u=this.cache.get(l);u||(u=i.clone(),a&&(u.vertexColors=!0),s&&(u.flatShading=!0),r&&(u.normalScale&&(u.normalScale.y*=-1),u.clearcoatNormalScale&&(u.clearcoatNormalScale.y*=-1)),this.cache.add(l,u),this.associations.set(u,this.associations.get(i))),i=u}e.material=i}getMaterialType(){return vO}loadMaterial(e){const n=this,i=this.json,r=this.extensions,a=i.materials[e];let s;const l={},u=a.extensions||{},f=[];if(u[$t.KHR_MATERIALS_UNLIT]){const p=r[$t.KHR_MATERIALS_UNLIT];s=p.getMaterialType(),f.push(p.extendParams(l,a,n))}else{const p=a.pbrMetallicRoughness||{};if(l.color=new Ct(1,1,1),l.opacity=1,Array.isArray(p.baseColorFactor)){const m=p.baseColorFactor;l.color.setRGB(m[0],m[1],m[2],Kr),l.opacity=m[3]}p.baseColorTexture!==void 0&&f.push(n.assignTexture(l,"map",p.baseColorTexture,ji)),l.metalness=p.metallicFactor!==void 0?p.metallicFactor:1,l.roughness=p.roughnessFactor!==void 0?p.roughnessFactor:1,p.metallicRoughnessTexture!==void 0&&(f.push(n.assignTexture(l,"metalnessMap",p.metallicRoughnessTexture)),f.push(n.assignTexture(l,"roughnessMap",p.metallicRoughnessTexture))),s=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(e)}),f.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(e,l)})))}a.doubleSided===!0&&(l.side=rs);const h=a.alphaMode||DO.OPAQUE;if(h===DO.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,h===DO.MASK&&(l.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==_h&&(f.push(n.assignTexture(l,"normalMap",a.normalTexture)),l.normalScale=new tn(1,1),a.normalTexture.scale!==void 0)){const p=a.normalTexture.scale;l.normalScale.set(p,p)}if(a.occlusionTexture!==void 0&&s!==_h&&(f.push(n.assignTexture(l,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==_h){const p=a.emissiveFactor;l.emissive=new Ct().setRGB(p[0],p[1],p[2],Kr)}return a.emissiveTexture!==void 0&&s!==_h&&f.push(n.assignTexture(l,"emissiveMap",a.emissiveTexture,ji)),Promise.all(f).then(function(){const p=new s(l);return a.name&&(p.name=a.name),gs(p,a),n.associations.set(p,{materials:e}),a.extensions&&tf(r,p,a),p})}createUniqueName(e){const n=yn.sanitizeNodeName(e||"");return n in this.nodeNamesUsed?n+"_"+ ++this.nodeNamesUsed[n]:(this.nodeNamesUsed[n]=0,n)}loadGeometries(e){const n=this,i=this.extensions,r=this.primitiveCache;function a(l){return i[$t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,n).then(function(u){return Mq(u,l,n)})}const s=[];for(let l=0,u=e.length;l<u;l++){const f=e[l],h=xze(f),p=r[h];if(p)s.push(p.promise);else{let m;f.extensions&&f.extensions[$t.KHR_DRACO_MESH_COMPRESSION]?m=a(f):m=Mq(new go,f,n),f.mode===Oa.TRIANGLE_STRIP?m=m.then(v=>yq(v,M$)):f.mode===Oa.TRIANGLE_FAN&&(m=m.then(v=>yq(v,LP))),r[h]={primitive:f,promise:m},s.push(m)}}return Promise.all(s)}loadMesh(e){const n=this,i=this.json,r=this.extensions,a=i.meshes[e],s=a.primitives,l=[];for(let u=0,f=s.length;u<f;u++){const h=s[u].material===void 0?gze(this.cache):this.getDependency("material",s[u].material);l.push(h)}return l.push(n.loadGeometries(s)),Promise.all(l).then(async function(u){const f=u.slice(0,u.length-1),h=u[u.length-1],p=[];for(let v=0,x=h.length;v<x;v++){const b=h[v],y=s[v];let _;const M=f[v];if(y.mode===Oa.TRIANGLES||y.mode===Oa.TRIANGLE_STRIP||y.mode===Oa.TRIANGLE_FAN||y.mode===void 0){const C=a.isSkinnedMesh===!0,R=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");C&&R===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),_=C&&R?new NLe(b,M):new kr(b,M),_.isSkinnedMesh===!0&&_.normalizeSkinWeights()}else if(y.mode===Oa.LINES)_=new BLe(b,M);else if(y.mode===Oa.LINE_STRIP)_=new mO(b,M);else if(y.mode===Oa.LINE_LOOP)_=new FLe(b,M);else if(y.mode===Oa.POINTS)_=new zLe(b,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);Object.keys(_.geometry.morphAttributes).length>0&&yze(_,a),_.name=n.createUniqueName(a.name||"mesh_"+e),gs(_,a),y.extensions&&tf(r,_,y),n.assignFinalMaterial(_),p.push(_)}for(let v=0,x=p.length;v<x;v++)n.associations.set(p[v],{meshes:e,primitives:v});if(p.length===1)return a.extensions&&tf(r,p[0],a),p[0];const m=new gc;a.extensions&&tf(r,m,a),n.associations.set(m,{meshes:e});for(let v=0,x=p.length;v<x;v++)m.add(p[v]);return m})}loadCamera(e){let n;const i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?n=new Jr(y_.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(n=new Y_(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(n.name=this.createUniqueName(i.name)),gs(n,i),Promise.resolve(n)}loadSkin(e){const n=this.json.skins[e],i=[];for(let r=0,a=n.joints.length;r<a;r++)i.push(this._loadNodeShallow(n.joints[r]));return n.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",n.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){const a=r.pop(),s=r,l=[],u=[];for(let f=0,h=s.length;f<h;f++){const p=s[f];if(p){l.push(p);const m=new Bt;a!==null&&m.fromArray(a.array,f*16),u.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',n.joints[f])}return new dO(l,u)})}loadAnimation(e){const n=this.json,i=this,r=n.animations[e],a=r.name?r.name:"animation_"+e,s=[],l=[],u=[],f=[],h=[];for(let p=0,m=r.channels.length;p<m;p++){const v=r.channels[p],x=r.samplers[v.sampler],b=v.target,y=b.node,_=r.parameters!==void 0?r.parameters[x.input]:x.input,M=r.parameters!==void 0?r.parameters[x.output]:x.output;b.node!==void 0&&(s.push(this.getDependency("node",y)),l.push(this.getDependency("accessor",_)),u.push(this.getDependency("accessor",M)),f.push(x),h.push(b))}return Promise.all([Promise.all(s),Promise.all(l),Promise.all(u),Promise.all(f),Promise.all(h)]).then(function(p){const m=p[0],v=p[1],x=p[2],b=p[3],y=p[4],_=[];for(let C=0,R=m.length;C<R;C++){const P=m[C],D=v[C],T=x[C],O=b[C],L=y[C];if(P===void 0)continue;P.updateMatrix&&P.updateMatrix();const I=i._createAnimationTracks(P,D,T,O,L);if(I)for(let B=0;B<I.length;B++)_.push(I[B])}const M=new yO(a,void 0,_);return gs(M,r),M})}createNodeMesh(e){const n=this.json,i=this,r=n.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(a){const s=i._getNodeRef(i.meshCache,r.mesh,a);return r.weights!==void 0&&s.traverse(function(l){if(l.isMesh)for(let u=0,f=r.weights.length;u<f;u++)l.morphTargetInfluences[u]=r.weights[u]}),s})}loadNode(e){const n=this.json,i=this,r=n.nodes[e],a=i._loadNodeShallow(e),s=[],l=r.children||[];for(let f=0,h=l.length;f<h;f++)s.push(i.getDependency("node",l[f]));const u=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([a,Promise.all(s),u]).then(function(f){const h=f[0],p=f[1],m=f[2];m!==null&&h.traverse(function(v){v.isSkinnedMesh&&v.bind(m,_ze)});for(let v=0,x=p.length;v<x;v++)h.add(p[v]);if(h.userData.pivot!==void 0&&p.length>0){const v=h.userData.pivot,x=p[0];h.pivot=new Se().fromArray(v),h.position.x-=v[0],h.position.y-=v[1],h.position.z-=v[2],x.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const n=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const a=n.nodes[e],s=a.name?r.createUniqueName(a.name):"",l=[],u=r._invokeOne(function(f){return f.createNodeMesh&&f.createNodeMesh(e)});return u&&l.push(u),a.camera!==void 0&&l.push(r.getDependency("camera",a.camera).then(function(f){return r._getNodeRef(r.cameraCache,a.camera,f)})),r._invokeAll(function(f){return f.createNodeAttachment&&f.createNodeAttachment(e)}).forEach(function(f){l.push(f)}),this.nodeCache[e]=Promise.all(l).then(function(f){let h;if(a.isBone===!0?h=new oX:f.length>1?h=new gc:f.length===1?h=f[0]:h=new Xn,h!==f[0])for(let p=0,m=f.length;p<m;p++)h.add(f[p]);if(a.name&&(h.userData.name=a.name,h.name=s),gs(h,a),a.extensions&&tf(i,h,a),a.matrix!==void 0){const p=new Bt;p.fromArray(a.matrix),h.applyMatrix4(p)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);if(!r.associations.has(h))r.associations.set(h,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){const p=r.associations.get(h);r.associations.set(h,{...p})}return r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const n=this.extensions,i=this.json.scenes[e],r=this,a=new gc;i.name&&(a.name=r.createUniqueName(i.name)),gs(a,i),i.extensions&&tf(n,a,i);const s=i.nodes||[],l=[];for(let u=0,f=s.length;u<f;u++)l.push(r.getDependency("node",s[u]));return Promise.all(l).then(function(u){for(let h=0,p=u.length;h<p;h++){const m=u[h];m.parent!==null?a.add(VFe(m)):a.add(m)}const f=h=>{const p=new Map;for(const[m,v]of r.associations)(m instanceof ds||m instanceof Oi)&&p.set(m,v);return h.traverse(m=>{const v=r.associations.get(m);v!=null&&p.set(m,v)}),p};return r.associations=f(a),a})}_createAnimationTracks(e,n,i,r,a){const s=[],l=e.name?e.name:e.uuid,u=[];function f(v){v.morphTargetInfluences&&u.push(v.name?v.name:v.uuid)}wc[a.path]===wc.weights?(f(e),e.isGroup&&e.children.forEach(f)):u.push(l);let h;switch(wc[a.path]){case wc.weights:h=Fg;break;case wc.rotation:h=zg;break;case wc.translation:case wc.scale:h=X_;break;default:i.itemSize===1?h=Fg:h=X_;break}const p=r.interpolation!==void 0?mze[r.interpolation]:wg,m=this._getArrayFromAccessor(i);for(let v=0,x=u.length;v<x;v++){const b=new h(u[v]+"."+wc[a.path],n.array,m,p);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),s.push(b)}return s}_getArrayFromAccessor(e){let n=e.array;if(e.normalized){const i=IO(n.constructor),r=new Float32Array(n.length);for(let a=0,s=n.length;a<s;a++)r[a]=n[a]*i;n=r}return n}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const r=this instanceof zg?pze:wq;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function wze(t,e,n){const i=e.attributes,r=new ml;if(i.POSITION!==void 0){const l=n.json.accessors[i.POSITION],u=l.min,f=l.max;if(u!==void 0&&f!==void 0){if(r.set(new Se(u[0],u[1],u[2]),new Se(f[0],f[1],f[2])),l.normalized){const h=IO(Nh[l.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=e.targets;if(a!==void 0){const l=new Se,u=new Se;for(let f=0,h=a.length;f<h;f++){const p=a[f];if(p.POSITION!==void 0){const m=n.json.accessors[p.POSITION],v=m.min,x=m.max;if(v!==void 0&&x!==void 0){if(u.setX(Math.max(Math.abs(v[0]),Math.abs(x[0]))),u.setY(Math.max(Math.abs(v[1]),Math.abs(x[1]))),u.setZ(Math.max(Math.abs(v[2]),Math.abs(x[2]))),m.normalized){const b=IO(Nh[m.componentType]);u.multiplyScalar(b)}l.max(u)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(l)}t.boundingBox=r;const s=new fs;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,t.boundingSphere=s}function Mq(t,e,n){const i=e.attributes,r=[];function a(s,l){return n.getDependency("accessor",s).then(function(u){t.setAttribute(l,u)})}for(const s in i){const l=OO[s]||s.toLowerCase();l in t.attributes||r.push(a(i[s],l))}if(e.indices!==void 0&&!t.index){const s=n.getDependency("accessor",e.indices).then(function(l){t.setIndex(l)});r.push(s)}return Yt.workingColorSpace!==Kr&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Yt.workingColorSpace}" not supported.`),gs(t,e),wze(t,e,n),Promise.all(r).then(function(){return e.targets!==void 0?vze(t,e.targets,n):t})}const Aze=`
  #include <project_vertex>
  vec3 local = mat3(viewMatrix) * (modelMatrix * vec4(transformed, 1.)).xyz;
  float r = length(local);
  float a = acos(clamp(local.z / r, -1., 1.));
  float k = glassRadius * invIor / r;
  float t = min(1.5707963, a * .8);
  for (int j = 0; j < 3; j++) {
    vec2 m = vec2(k, invIor);
    vec2 s = m * sin(t);
    vec2 deriv = m * cos(t) * inversesqrt(max(vec2(.0001), 1. - s*s));
    t = clamp(t - (t + asin(s.x) - asin(s.y) - a) /
              (1. + deriv.x - deriv.y), 0., 1.5707963);
  }
  mvPosition.xy = local.xy * (glassRadius * sin(t) / max(length(local.xy), .00001));
  gl_Position = projectionMatrix * mvPosition;
`,Eze=`
  struct Panel {
    vec3 center;
    vec3 u;
    vec3 v;
    vec2 halfSize;
    vec3 radiance;
  };
  uniform Panel panels[7];
  vec3 windows(vec3 p, vec3 n, float rough) {
    vec3 ray = reflect(vec3(0., 0., -1.), n);
    vec3 sum = vec3(0.);
    for (int i = 0; i < 7; i++) {
      Panel lamp = panels[i];
      vec3 axis = normalize(lamp.center);
      float facing = dot(ray, axis);
      if (facing <= .001) continue;
      float travel = dot(lamp.center - p, axis) / facing;
      vec3 hit = p + travel * ray - lamp.center;
      vec2 off = abs(vec2(dot(hit, lamp.u), dot(hit, lamp.v))) - lamp.halfSize;
      float blur = travel * (rough * rough * 3.6 + .014);
      vec2 mask = 1. - smoothstep(vec2(-blur), vec2(blur), off);
      sum += lamp.radiance * mask.x * mask.y;
    }
    return sum;
  }
`;function Mze(t,e){const n=t.getObjectByName("Lens"),i=n.material=n.material.clone();i.side=cl,n.geometry.computeBoundingSphere();const r=n.geometry.boundingSphere.radius,a=new Map;let s=0;t.traverse(h=>{if(!(h instanceof kr))return;const p=h.material;p.name==="Nebula inner lacquer"&&(h.geometry.computeBoundingSphere(),s=h.geometry.boundingSphere.radius),h.name.startsWith("Latitude")&&(a.has(p)||a.set(p,p.clone()),h.material=a.get(p))});const l=new Set(a.values()),u=e.quaternion.clone().invert(),f=i_.lights.map(h=>{const[p,m,v,x,b]=h,y=new Se(p[0],p[2],-p[1]),_=new Se(0,1,0).cross(y).normalize(),M=y.clone().cross(_).normalize();return{center:y.applyQuaternion(u),u:_.applyQuaternion(u),v:M.applyQuaternion(u),halfSize:new tn(x/2,b/2),radiance:new Ct("#"+m).multiplyScalar(v*.58/(Math.PI*x*b))}});return(h,p)=>{const m=h.name==="Nebula inner lacquer";if((m||l.has(h))&&(p.uniforms.glassRadius={value:r},p.uniforms.invIor={value:1/i.ior},p.vertexShader=`uniform float glassRadius, invIor;
`+p.vertexShader.replace("#include <project_vertex>",Aze)),h===i||m){p.uniforms.panels={value:f},p.uniforms.glassRadius={value:r},p.uniforms.coreRadius={value:s},p.fragmentShader=`uniform float glassRadius, coreRadius;
`+Eze+p.fragmentShader;const v=h===i?`
        // Resolve sub-pixel engraving in linear space before tone mapping.
        vec2 opticUv = gl_FragCoord.xy / transmissionSamplerSize;
        vec3 rayColor = textureLod(transmissionSamplerMap, opticUv, .42).rgb;
        float f0 = pow2((ior - 1.) / (ior + 1.));
        float fresnel = f0 + (1. - f0) * pow(1. - saturate(normal.z), 5.);
        vec3 studio = windows(mat3(viewMatrix) * vWorldPosition, normal, roughness);
        // Beer attenuation increases towards the limb. Evaluate the optical
        // path up to the lacquer rather than tinting the entire shell equally.
        float b2 = (1. - normal.z * normal.z) * pow2(glassRadius / ior);
        float path = sqrt(pow2(glassRadius) - b2) - sqrt(max(.0, pow2(coreRadius) - b2));
        vec3 tint = pow(diffuse, vec3(2. * path));
        outgoingLight = rayColor * transmission * (1. - fresnel) * tint * .9
          + totalDiffuse * (1. - transmission) * .5 + reflectedLight.indirectSpecular * .58
          + studio * (fresnel + clearcoat * .04) * 1.31;
        material.transmissionAlpha = 1.;
      `:`
        vec3 studio = windows(normal * coreRadius, normal, roughness);
        outgoingLight = totalDiffuse + reflectedLight.indirectSpecular
          + studio * material.specularColorBlended * .18;
      `;p.fragmentShader=p.fragmentShader.replace("#include <transmission_fragment>","").replace("#include <opaque_fragment>",v+`
#include <opaque_fragment>`)}if(m||l.has(h))return"inner";if(h===i)return"lens"}}const Tze=["data:image/webp;base64,UklGRjQIAABXRUJQVlA4ICgIAADwOACdASoAAYAAPhkMhEGhBTKjOQQAYSzt3C4mHDL/zP7czW8RzuiBa645U+YDtr/nD2E/1y6hfm226PgAPNE/8XtBfbdR6OkX4TMcuM/k/aOjDPJ2x0UVmvyGkKZ/E7JjDNkuyg2p6D6yaUBhCjyFuxXCdqwCJCk1uC81v4yt4VKaONynz453srsxOwPHC7IbFPSoNxfckGL3Om3Bw4UgGhnYc8d3OLkAGuqWl1i8UAxjEkbhcMsyv+QlIAfFbGs2Cdr4N26JHwRP3AAlM7slvl3y1cWxldyJS1dCVf/MBXHiBKqeb40e/phwqYg40jLjpM50FVPWAgCujfTxryl1nU/nmQMBN5K5J/6DoglAG0bz2MGZ1SDiODouANKRvp5+LrtdOPG1eaHerJHx855y5b6UcVPs1OUC1GIPFJxdmU6/oT76RqvRnVSAdC12VQ4AuRF1BCNtkfY99dvvDqmZ9cUg7/ioXJF1HeN2UQzSAOR57LdYfMsuXLWIJGiVBHNI+RsuAKB0qdmkISmoiTp8GudSz3bIbFT2pTQcVK3FXSNkSKiCzmyEajQypAhWr/pubiz/dPskdD4o0ndbIPAGEr+vnoHjtV41dChwhR49AAD+/9sWj5xrFC3YB+rCWlbPcAo6CfJfsve7hH4BMh/y9HxzPubbLifsClQ9HrsCm0+Kg/Vixc/NWEfn+XvpnvcwNQYkQLrygcf+fm/R88kSSwAExRdByriYd9TnreuWVdBAOTEh37It+gQGisODV21NiKWI5Ra5B3539KeBcglPio+b37xnnlSveRTl9eLftHs44vfYn6vNs+BgMotDw7zElAOgIty0UjaAM9gD60em79dGR0OW7on+vYR9FgSKyB2kMi9n7nxvG2dGBiRCIiI3zdXC5th/3N1BJXn7/YHwrhOljg/MyxAp1OB02vmnJXfGVQMJp/AXKW1erVaE/Qv/H2z/k5c/wGgkMdsUSXi11OXVuy+QdAsvwVJQWSukBRb3sncewvkprM0mGEitEKxiKWDg4xlFjxz2001ITHt+nOxE90C/NY8Se2KlBqyWevuoMqef4Ms6NSdY57Sb2vIhiom4ua2FFt6ki0I0W5hRGx9epZmNVIORjLGlxAJ8z9pYvCOLEqTsONNxuKD7U7LBhXMfLZB0UR/JorXOYFaSkytUTpYmj8fn+dvqpGIjv2n378djYEjZpBPouvvHUYybIzRhywbXblfeeAkGiaa8+U1rYLfD7cKQ8UCFvzvDWnkkPVGyBHUx/jMwJTYQFInaTEz9G4LLIh5WdRBATpBtdA2c+f6Afh99OgwIOwHCqydpTqNPnMFK4LBRfAvXZD2qJLOawI22xuWwYSeJE6XQbAQaczguYb5V32FnDTr3u3PTbzPHXCAgvOn021YuFkG9f2Tm0hnwMOEqKPgEhAMvW6BXQ6EHUbQud9c0G10e4ebZ2C0998L0m9Jl6LMqt5aJzHxaxIAUD3p2ahLmZ5cZ1porp6qBQzEk95OaknjsvJGxmtcQNe5ReoGhIPrVmf19vxUsl+64OygX0CBxBNESkCgr1FQpJhrcXe1QowJeuPpXJ4XxhWZkoWO/0rJASI8tfi4iDpLUtMoTZx+nGIFf3Pp4v+/dLcEbsOQ092vhh5MBG5RCoYJILcWGaBbbIC+Fq6JHk+HgMmfiRn31yG1jZLBP/gzgsavyjerhmJKt78FdIaxCgnLdPo+AYmedmuilxeNzP8uPZC0wVMfYAS+0678kg7jsjirw/TusebhKfjQGaMPx1hoLHIBEpM35gXZvLq2r/1FHewaYNYZHnG2OQvkLTEo3pAH1ywtmKNITt3N4kg3iuvPt7dYxLMPD4YeVTHUNR0y02qZDwA/vKxveqhzkkA9v5XlkBjmzKzJsSVEoBLjQwtxsuCFIiffwnU9xl9zF/Ao9kqQxw1nw7cmUP7jWo4cstr+lCLsp6iz7ro/ypmf6bma9OBMmmgw7uReXn9mwmEFfgM330IgsGBagm+jDNourcX8d2uOvudb4AOAn5jifAlL68bRl/vy73TPPQpJH4Vmjv2wt6cHfSFStkuPdD/7Zkd4nbuVuzNAZ/0e5IX/zwsYR6UzENv1QZyXOClJLs+7VZq1O6dL+2A083TqwqHP07l0yhPAP3fffsobbv2LhTbmCGWIq6FV/VmFn296tt9Ycoz7alk2ePbOdqWiSFLIufLQguF6jzyvUQ/yrEU2Jc4EMFf8Atw3Mqh/gJziLX0UAhXyimqrdwrj1PHaEia/fw7Ukveosv13J9lAZ2a3gtUFctp8MJRzS956EWSrky7H9doe55EGrWMFslcB+2FpoV99HgoVYvb+stY7FHVm3YdUxm5A6cJRfHgUIW5K9P+XMdkvnWVQh1zHDm0+VdKhK1ltSOqAhO9wVDq3u7UsA2DINeSkGdWgt3un2sQIgLCbFjX+TmPF8ujLJ7v8rhfDuKZrZgHLrirRq+tBimi6UpMMOjdIrx+iMXeZORxlxG4mKIoOfpINcJRDCL4peKW7mslonUF8so45QHduoehieFEify2/0hTLNKOAxGHbit9P+Co5r3FF5ssvGfDvLJ1dVuf4mE0RRdGN4tHtXhKZYLgANALwFoFoW36OSbFEjWDEqJAALtQ58EqXYwyznBKFIIjMZA8bdjcjq5eZcT+cF5GrTXZHRElgYm+CMz7I5aNk8qxLxqq57+I8v1PTL9OaBJz6cSWncHmy9btWAwgQerdGoOX0h7scstrUqh3c/m8ol8QK8PXtD5MbHD6Zou/gAAAA=","data:image/webp;base64,UklGRkYDAABXRUJQVlA4IDoDAABQHACdASoAAYAAPhkMhUGhBFtzEQQAYSzt3C6/fnw/qSpVv7H+Bdz2J96le/H8D7d/fx61PzX7AH62/6/q8eZjcgOqU59L2h35ze/CTGpMSYkxJiTEmJMSYkxJiTEjofLImvjQPaZ9wUWj2qv1amFwEEIIO0Ap+YelQX7SA2dmJVt1ygBVUCozh6BYIHYNb/NQ/DGAmSinni7Arug+0druBHHO2RsuVN52SskxJiRszq4AhsKwcCAHEn2mewX1ihAytvZePOsEuO03JuTcj/EVcJUUN53xs9Uum1o2ZmQYYrN2bs3Zuzdm7NeAAP7/86R+T1DLXAAATVCOiiqHUx5jWgrDBzlTlnRFhg2hkv4pWeqN8ycj6ckbDcbkB2EXLYkrzo5pVGBOKKMB9P0sFHkoXTeNQxRIiLOzUhVwfijs8YmBHon9R4UD6A7i87SE13pY9ZH5YniOjugORY84XtiszXgLmb/wqlFpmCLX4UrjkYcne/gb+XFtnukjt5djSTlXPQdfypSgxRDaUajv088jmBql5yr5DFinBLIU1iXJ0E0MM4PZZ2/PO6Nu+zMvffOP8pJZiW0+bvauVI8ydIHZA5msMEeZRkyv/4NnghCRRywZxAdptiQSJPl7ZvbvnX23Wl2h96C3A8gNrn6W/p7O2qvn3VBy5v8YQ0hviBjXezEJ9P9p5kGPqFn+eaN6J3TBqz7CjcStumoFLhXaIKnDlJoaCJ34/Y9jurYCP/dJfArNAxbcTEdAw8S01ZktXwf48VfE+P1G+O9M4DFz//wxfkzM8PN7+jzH12CB2zYwVITHFGcqDCSy5mphVp1AtYhQCj+fVoC1YrrH9zbDnoVzkzybz7rkbn9yui7oASkXe59CCG8os9hctlUdLf+A8TexwTX8aE+PZkb/eWkUgF/53v2Mh6Pz/Ph2aNiB3S58gKFasJ9MJRM8H80qyAGggk//+MVzOSDVYcKzR4TOk7KH4ahQzGP7pz/k2sNg6L35i/1enX27v63gsGyFkAJIbc8q3r82RLUMIx/yPFJel8mtT2lq5mQNueKVNpRTROwyyzBqFLt0wZmGBuzAL1tg/ECbEb3J2wgAAAAA","data:image/webp;base64,UklGRgoMAABXRUJQVlA4IP4LAABwTACdASoAAYAAPhkKhEEhBasrOgQAYSgCFBjV+4f0v9jfy5+TGqv2D+0/o3+1ftP8nOvnqryaOaf+P/jvy9+D3/B9lX50/5vuHfqD/nv6z/d/+//hfm/6kf6z6Nv2q/bf3VfNo9Drqk/RV81X/y+0L+3/7ae0Vg8dJMAt1EvAN4wEJ/BVcnoVJCl9CxbPaFUjzUMaiahO9h/PzF0AIZV/G2JOF9fE6RcZ5R+N2S+uTww0io4ZtvlgpNv/rhYb0/D47vspm7vYANC54IeDrapkzcV2W++aoYCrXC44bKOUmN0tKT6gKnCEvW36QUb/YoaEPlWKOByJMeSTLYowAWglTPJH+y/03sbV0JnchDlAm5tL61UcNW2hHrOcFQo1OrgiIo7B6HOXxCUf2CfyTx5B9hCn1KycrfSM6EE+MyHjnmuBCzRWwTNbltF4YtCQ1s4quss/oShSbwbLN1u0c1EkEqVqu+P2zfY3cSAkXaZiCpOZ2oMt1TYFGXwIRpWGhCrdM14VsvhlTrUqH0ryCKY8nO8+j4h0kbzjx9CiPIw0Q4Sp2v1EWYdP2NOYPWm0NcXZK4Y9r0k6dy3ZJPClPLfXYlDrUntE7JvclvuYcnwFkgHDcBlvwUzdA2923aajwuxzEluirRVhDINw3eq5+iFcYfLWdO/8rMhpfGwq761KxdTUuL8XhNVnANYCkppcsJEheqtwUCTVk3/2yKYF7oz+PBCkygVuXGOXPHSFDhgnKWY5PcXbvsNrIWwW/KIUJxoaMrN5lU3eTcPYjGkEe3ukP65k9aTx+bRMC/m0TAv5tEwL+bRMC/m0TAuQAAD+/7yCbEzQOCk+ds7W1AX//8tWPlsDkpqL5AiNn//YJv8PekhuGFwGsu9cDovRzgFJyH+tcrvngTx7LSMKWRjudnk0juyo/d5eb7OQV3DMtL2INh+6QpFQ3HtezxTT+Yj944y/oTI8D9uxymgwXwl9Fv/KhvdjlFQGdrTB256zQrE9jUUpENUJN2rj+acPLhm21uRK/9LKz2pC00wTLr9ip5IlsOxUuvwmYFRH04lM4tsEnZfAWA3z0ogRP5+vFKWZoHyOmVPKnmI6VvfFnh++2xiXICP2q2DIxzV+JxN4/LDeyw8NljAJgt4dO+QLYKfDMGpoZXkIEMiYe6yIN2WBPMxOw03DmWSFDURTChBXUH9iMAe8Bj7qfAdMEQlkKpn7QfMkD7jd1e89o0qG9BDxEVFGtnBoWSoBYB2V2ihL5UUbkhsNE+QORihy3bEmuKjvMx539/Qb/dE1jz79UavUPEqDs+kGOso3ks+I1GD5vEc3KM1oUVzRMCf9x+tKwxVBUc9LN5p/MlAYGWeInHqM4FoD/bxSbxC+ejupUucR5az3gYnI4VpEnVDbHIgQmuK0Lu/MbY7/Ygnr6rJqipqDLeFb9fEW2T54kopCezLl+AamgDWqonhuryN/dA8V+jg4w3t8yMgnGRRz+yQa/qyXaV6slCUfN8qs+QW3mAC/Sze3Sxv33x1QvlJR7tR5Ob2PI3i2fjIQx0wx9YhL286x0q8AtBTdDXzeQ80WBR4kBdmFHAwup51A6NkOETwbi2NIu9W/0XCN5TWMkNlVGMEOywubDDLHuzC/38MwJwZ2E2I1U96gZa95c4U4C/fZzHkfDCkQFii0qo4CAJvUN/8tjd/sV7zXCI5m5fG4KTxDdX0Z7/e9m+otGWBye12mK2QQ3qHtNrmZ2WhhHSIPXqU0hNqS39eOsEQXqm7n/tQSc/dw+R/nfvRm/7NJNNtXHCQfrPvPf+FnrpJxn9NxqxwKORjMNOIJFwy5mmKd74e1JpCcYCf791aBpBnCNkVP9WmkzRmbjtWntkuOuap/sYxRT/4ick/nSSmYhGEo62FgQHXMMyU2j/4WEcvodrfa52652JQKOvmCcOvjcm+7j55UdlfBoCgN/4RwAVADVfHn84ht41ZjKrCh+f7BQRRVkDcuAcvqKLGucl6CbJEIklgRSIcWrVrDROgL8hHeR6YTydIRNVhmHXZ5lE+q43Qb5kAUh5/wk/Q9XSl4UzeJPrLAJO/Wt3bpO+uhogVhSv/VQ/wWWApfgOgg8oKrL9zmewSPh7lrZ6No5IdlZQedNA/rKPkKqIlsESeCv4B2zweQ5w0wuy5yEiWJjZc26WMtKqnrEaAISwXGh6xpWjUM59TKX/TgIODPcml9VThrs6M/lIxHKG0FRsWkDG3rgc+PHDAoTqpH6NrDKmxQZV748cQinE7TigIoe0ip/hPuMU6XuQqgb9D1u+Xadwv3hop3jDns12OWkdQpUa32ZxXQ9KY5lW2wYmeYeIYCus7XSwWwzI2VOZ/wzduQm/gDeZvkrtsfhfxCwJeylwwJprZ9j4hRPsjXZp6vmXjyTnCRUUWDm7VRYeQNusqKc/p8D+9r4nPqqVhyKHOtfH+Z7fAgCov7GAMjYJJAmDoHLD9V047Mm2xCm5fP/7Nj/KLUMz3H3OgLMtBDYsewt6h5GMRYVR6Nw9NARWckPXpBo/wR6HAFEiXgJuZYymfA//S+bJ6zxlUlXcC5rnEVHMyhQ6fE7CsZG/O6e4gGz31YvGeFcpe3+6aOupS32G3MpqVCP6da4rD21lo+JfMRXJl/UgGWlrFOXlJlG7LYAe/1KzHl1eO4FUIZyBdJaEkh16neyCbWqL/ppWvjKWo0W/tp19p258boHikQycDi4Zhb0g6bHgyi96Bu5gwN6dB+NxFzOsgaUxg8xXV0Z7lRHRAlQA0JZOErUYZEwU0D4iSRvry3H5t11+PJWx9bq+aC+QwbvLAt1ww2byv22eMztdKrvblxbBkgZ9kqCyYABWY3eoHRwhzSz/fLbJiP0sSq+2poggWhoncF4InKdi+BhWestk2bxF19TJWXCJFViv/ynuc7KBGMzYov4z7OGVcxbEqzRCpv1nMUl9KatBbS2N8ODL2AClPWmt3xEdROPMKfz/gFgY66rlROYzPavF0rmH/IcDZ40ufUVPftgld6Ss031T8i8pB29Z4Qk6KTVremBBJNn6V/6CRnTzOm7zFQFqV8+CejNO7d6m6xFc7x37NiPwMlNZdgI1GPr/taAJnoFfcxbh7H6VUp9erKo96Gc7ZFUv2RhISL/Z7XT4tP5WgE+TTtCH9yd7EYAWYo7sB0WwvrLz60QnGL+GG9MG7ohvQ+zJgzwYls3VmeBiCIB/odggwrnUot/KpptQRyQ7/jX1PQdPrfBF8kwBy4Fir3GOOYc5aTZ6rKQE5VnKUNXJLz0aq7uIZIynxavtjrad51eK0k3rEcafOX4469lw78MqwVRHXdP6sXOk8k1OlM38C/iHJXKmh/TQpacdPkziZrK/MSw7JlDqYvx146T/GDT3bnI5d/k8vCRTKqqByKn8/Jgv9LAMguMzzzjxX1d/J6kM/VpU3CG+SJHQKALCGGB/RiLBnTPyDtPKndMNBKsjy4Ghm97jfSOGW4AqJEVHd1G/ICNIr6MyNU/2rkfsE3EqvVBwkRaX3SSw+sweIWNZ3F7RmhjnF84Tsfd0UXAQMAN02TlIYoSMUcPsDX44lBu/3s4eDwPjHv533cP/O+iK2ms480xxx1lP2i9WlYKn6BQMFLIvTEFUMQCYppto2hSa4lmy4FRN5mishcrOI/m5L5JweRwMWlvdRMRGNRs5RhYqu/HB0CDLK5wrTqOoFlLuVQMdLKnJDPmdvDQMG1CU+8UIDGYPx8p1vErh6Z3OpGje2HIiSmToFALmlLq1LQRw98xTY/iI6smfG5911CxURvJzT96GrRJCEHnZ8whMei8d+QQHPNV6T7dX5+D47tsESG1Ki8bgRiABNRK7xVbpdkPY+4SgyQpa5eDsDL9ICyADaxWqG87IPw+6EwLZdpfa+jw+orY1hmQhSsZ3JnIidxteAGG/JUMEcOvIs344U3Y2BMlvHYSHFg79ixln3kK5/xs4wdjuQY71TFXD/bH07sjXfp1iJABuFtebdrA9VwLNJNdwAGDUEAOs1AgBKQKgJVCZnsHYzTC53IbzDp7YcS00AHiC0TDjKyRReELHTIW71AyTBTyt3PFg3QSsagAAAAAAAAAAAA","data:image/webp;base64,UklGRpIDAABXRUJQVlA4IIYDAAAQHQCdASoAAYAAPhkMhUGhBLpvDAQAYS0t3C6/Owv87fQen8yb3vzAbcB1o3oAeZH/yv2qwWvcVljmRB9K3rRxjoxf2OTWohD6gI1aTs8r5RJS2EUZNYsCcfjDDm82gh9QQ54G+3i2y3drXQLZhL3jWvFx7Q8s2q/QyHFw3O8kn2/O1h22HPejq1cSUPqJL86ed53YJdnukOLhuUqMjMSqbRtBfCPXq52rgEoUnQJq+CIe2s+oIfQPDwxeTPfJ8pQBRQwEiiaTz2+3mkzQyw0RFw12nOSME5a8LJnteWLkEtNiy+zz/0dC4aIi4bn1BDkAAP7/9pG7zZ2K52cbc1Ar5H2r3d2lbn4bHBjWl5X7b0cmVhchyOou553Uz8Y2ArUVKe82+NKzxrNnmUW6CuNdLsMnk6qTNyY4v6fyHa0+fCGywo39TfIYmTqr6h1zSTvWfiYAEa0Pw7A0Y7KbQpBgHOw+coL5gDYojMdDXvCiVed/oYeUPSwnQRO4+tSms7E98nFP395F8au3BFpgWUSE3LsgGA7Ab8qI9h3TtpELhHyyuNb9fbh8LXm1rP9BzfLNdzK1VRgnyyW3EzuaOlAxoCn8q6n1+nEJD98qyW6uc59G/bsNyx1lS5yppYendHFDyPHhD9Cii9WaCq9lt/eQqc3Qz8vneFhT/g5gCZ3kXs/6qkyCb76A777wRJb/Xyso8zZtKftR1X7JOFr9rgOvTrtVIcYJQ3NOYu6fGS/5T+22M8F4Vhgi37RwwAPJ5/r+8fZn3Zm5YOwhZZwqbTL/w4kyL4NPFSSZnzfVlxgRkibTt/y/a0O6H+iqypi6BmQxsXDdR/o7b72CAHbClyGIJJu0jlzfbXzTGr/n3rqzEQVGpU1xklm/o5QK1pE/R8EAbvzod+hhaRPMhwp3FkNjPjWQBfAIpr0B/qxzbJVv+J5tBZL/6T+RP5+WubNzR2lj6uvGRv5Yr/tj+mUUn//BvT+RU33hgdO/3l/K0n+R3O6upzS3nb5BPtNhah9KUqiqxXWxhbYrp3t8qsR0IjFdO9vlVhipl3ZgguZdYaWHS8zBRjP2zBbqz+VeylcTzCPjemmRGV4RVLhva25zSg66aFgeTl3EjOIzJ++Is2Bg9C8e5xBT6DW/8Vuxafa1mg0xAcJWqG5lA5ceOaqm56dmsAr65jQgTixQP4uX5pBQT8uE6oQAAA==","data:image/webp;base64,UklGRmACAABXRUJQVlA4IFQCAAAwFgCdASoAAYAAPhkMhUGhBKudCgQAYS0t3C59WBYL4TfTNsSAbeWU5EesmqAQzCGYQrrNOyJzK+rCwJvxv8Ys0/YTid/jG142vGOmMuFMlWbqdP0OySQNHtLEKVhMxjuMdxamXusPhdWDKj8YtgcqnZe4pl/L76a7YA88Tvp34ec9Wcr2V8QzCGYQrf4b+67C+49spyKif2InqwszCGYQyd2WVpNGlIzrJV0oKPhccdxjuMdxjuMdxaAA/v/tI0eh5IjDU9g1y+YHpo32LrSAglM2eLUm7fjuJ229QTgOUdjAc561KchJCtwK/njXWr9fZwru4dC+mrrFqrjrWND7UUiv2f4Tr63WPBIo4yq6u+wpZZACf9hk4Pm1iy1QzTgm8WmKUmBmTVZL7VhpiPVomCCNBJr/rhsVOl3sSg3xSHMHnbGysK3mNh7WpnmswnJAVAtUhFFPJpnvApq+RhC30Ltqkj94Pzk4f8jCuWVZ+w9uUbQA2f5YIN1FI2d1mOFF003V1yBnOfDBZF4wsxBp5gKTRiTJt8wSXtbjCu2vc/o9UfxJRkwqp/pLT1f4G5up++B8oQ1MRZIRfCET6u+/QwZccdxlfJAv1MyGBINBFScDxzG0GBg4Wlw8bQMh119+U/f6aKtVfjTmW8AbX+J7xcGbE1zyGIQ2SFb2brg/7QyHrR27i4wNrJnGOKkLLCzf6LWq/WAgx8PS93VR/7+1A9JmATk4DdrA06uvo0DcZZ+Q7dA6CQGtY4CGKacCs7OElislHStHsCe5ch7P6LjB0AAAAA==","data:image/webp;base64,UklGRg4PAABXRUJQVlA4IAIPAACwWQCdASoAAYAAPhkKg0EhBibBfQQAYSgC814UDP8j+V35VfKBXX8P/c/1R/dePmLX3R/1v8h6rv/B7Of07/4vcT/V//aeu/1Z+c390fVR6DfqpPQr8uX9tPir/cb9kPaHrQbnOhJpHITeAP8A260ytHb3E8H6nlLKQkrSbanFpJs1f+N7/3bHOpttqtb/NyKetgqxL5fBG6THssdae0hcKV1PU0KplzdfcpJ9isDvvq6IKqNq6sBkWQd8kCbxIE+jkTyJeenJU/4OaoVTU2mkCGU/Q7QeKWtsixxv/vBC7mB0ILiYpFN1cCPacbZm5++2Hh2RsbGVy727z3H2z06pcblPJTaobkB+W8YTcKgRhHz6iBdnQKWc6GyqvfwvjqqCpBGu9ZyRw6BD8f7cprcQyBJVSD23fDxF6A23EZa3+hxcb7/cIOx/yvtCN2BGObSJA+C3HO2N0cYPC7fM85Dk+3u8I0bSporWqItmih6ZG2mMZRu888wXc6FnKgNZHOC0HE5m6/wNoiqdpyxoB+VlgpXWuj4ssrAKAWDwQgX++CCYgctS1EgIwUegcGNXa8vRDWQL8fsqHi87jM1K4ikLGSERTaihqcjWJkuy9761iEQWsYdO7khao2eN2kx4ZGxsSkMDtuHqpYk223dHmEz8QMbOLD9mqhbnNKuX7IaSmG8xcd/pnwlE9VlX5abV+d512K86HMt1LWgKR3kRI6HIqEUCLJZb2CtAx6E01itCSAKtXAIHuSOZXilwTgx/58wCP7VmcZnXfKg1NTtLVwhWUuY8v09YQeCpxLBZiVnHKh4J1cYU9pvj5y13F67mSd/3dA+ufhmjVayemOgeCK/zsYSaAsNtq2Kn/Qs3HI70afqMZoaW0yp4a2tIdm3SVARkr/VHkIFkMJh33SK037Qhjh/KDfL4UKUlsrYAzAxuY6uVFGFRMxtsxq7/GhJxk9NapS1bNIAA/v+4berQCAZbXqg2YPOOsGazSa6jU1J5BnJv3w/Jh4gnexdppmv1uqxoqbEbmsedjPVEQv+1wdiUcffKLPXtTTNcF71BTGcqjFBvbV2r4/h6F/0j0BodvHFV+jRC/XNGxTubI9lijRwAIbjvKtZlohaYpIWcrpTAVNZWCwkJOymJKM4OlCXktdwbSAfs7itTLrLE8c18Mw/b8Y0KDDzdPOKcwBzmwxtcZFr1SOI76jgID+b16V7owNrxHtFfh96gscoJ145zkgmM8OLC0X+PRbtuf9HezwyyYqlBW/ZjG9rK2xiAD3/751S/oUkawg0oL8NxySLRJ80NfV//jyMXBTfV81Z2dEEwDK3qzsyWp1d7pkGN0q3pD48iPqcBIbPlqoIf+A4Ag4NzXSSBsAr7i53RKbyoHDf/bM8Wl2gISUmr/qbqlXfRk00lPHmF++NLlXOT5HrkltsEcpF1TQieWLUA4ffCbJZeTeNE/uwSvQatzRGO/5oc1aMILXTNbYgWEixPcyaMkLlIMBBGffNdRLdEwdacaeuaX6jjvvy9HakUKQn62Hqc4xDqJJyal8n425cumpMsjh8Si2RBDjA+JMgumdpgvxlvZybi6nWYsn+EW5DRuiO/OS1inNXH55K8ZeGEdL+QjBlJw6Oz+vaAvk2V53/+eW6zHvAXL8WlYpULvieB0zpMlh5qs07L8q9Mewchqm63odSY9V+n6943qY/eTb7HA0xj8IxHeZ7Guj/074kljdxowpvenbqzcIB6c38Txcc9+1ShsH4dPkrjj31gA76o4aPXnQdvsMQDOqr6ALZqRirwwHMOihAaD0Ko/P4JQHSL1h6xZaXjpcDHlrEPgxeK+8JfksoTuUcELqX98r4H9zKGqL16mR6Iyo+koSqnwpgY+OGvtPvez1fQq+XqiUypXw4RB20JA5e7gFMylIWw4bBIth9NAGGgo4AHHHwUCPSvyPxA7oQ2s1AiYBw0b093EwkfN/zCgPsWv3ls16umRX69+7wScPKVlGDldHxM4q2FAA+DN7LBRqDoxXG3qZBwZwBkG4y5cd/idXGvzBvC1pb8NWSJKvqIZHvJEvxeJD3VvHlpjvKMQsYZjQz+7DOcfna/BZGWvUXXhfN6z/ErpxTMQ+MpeRiGI5kMreseQutO+7Vub2PIJQX5T9XYfBV/wrBrSP9piN/xUeRsE72ba3WOtYmyyxTUHB6vxB0p1UK1nGMPb09aLt4SscWVw/hxbHEd88AHQTXup/Xzx5p3fFLFhV5VztYmRobw6FRNyNcvmou5+Odt14CcAWPFCyuOhXPWIXa7NKXC75/upyzrCslijebVZDBFgHNa2pmh3Va+oi6qb1+7d8d5I0EqU4IbKR2wNaXwpq1L2QJmayAVbQvhnZrJ6Qq47vyz4uFFXqzuFepzhs2A3RPsHPqNTs1zcOPBgNDohRtOwhCc3obvFUQlEpr9ob++yLMivXoZl3ykY6BmlLT3DGyDcSmeT0uOqAu5ruI/M0t8X703KZpyrV6hdkmVnmPH1PFftNkVQaLqZu5SQ6Ndm6HLpfKn9o7msG9nlcaa9KdMzNRKRpc8yrmCYgfl8CiDhZyL/L0NiocEba9GsBgkAV6UAyKVbD0v2DOkqv4+3RwbHjpabP6vMJQfIk4ds1Fjp/jQylF32VrJ59YKNEZkAVKDJB//m6IpdNutfFf9BzFT9lkPF+xSSOUnhBhePKpJQgtg5zoWU7F3b2kGYwCLd25k0zWrE9xtRcHCIcaX24Fzmr7u8HLxKBmjM4eSOjXi4SUjF67OKB898MtZcX2PJP0/usCi6uDVL7yCAGQZTWZBAl/GBZds5kegDCiQuKs2XzaB3hXXbBc+/Mb+OZBZiqulqrqkC3gTxCk1aGCwzjDXxqvYJ/kBxfUjSVjPU/ILbft8ut1v2VBS06EzRgtGKpUwKE82wXQVbCA6kEF8MboKqDGilvfXWt/hK32maDwpzL+D/CvZOd8QNfSH3Be0UxbQ9XVUNfC69pDCOA2Mvn2jf4eJ6IH85KJWovJ51F82Gd5BVsNZb9XPULuxm2u442QlbwhIrqXFCDP7Z0BDKA8L/GwwQ69Zz0A0vEvmrjuNh33o29MVD5V3gxCttWSb3/2NZJvnmG6WpWZf1GCxNDjvdJ78ANJMrtln6SkC26cGSHJgH9SMOAmA23Vdmntd23usWygATJPqv6X1ojWhjI9eeOvftb6Py6VNlrRdf5g2qXuTaBY+Mk9ZvR36DMJZSVgnXrNzmhBi4FnTdmKpGPMHXOrzc2ECkTCOzZ5TbGFPg/VoM2JPauTDaoUGmpqslKpolZrcsxmB9McAro7An6mA8OOgCTrEq0CCaJ4Wh3fK/+gTObR8OQSSi59DENWOcNXScXUNeje/9AF7O/nGLNfnUibsE7rx7HkdUDdKE0f8qU1vH3Pq9rtXuzGHaEphC/jue+KaNdxxt6Rj7Y+GcizfGc0VTjO8+Xu2/8mAdkit3QyK78Trs3QUUzXs2diVfoO8RP7RoFeuhlVAlSzpH1/Ywmcw3+QdHolRhmul8/JGQq3jNRUypVsnG9qWe5HpZ5JFA9uQ6nAoBSmqFKQOyVzPiiYVsQBuYKkaB9RYNYN0skHrbUfVVR6yLBVI3SRM2q6Mtx6Aku7Q0IVgrhhEraIFvT0UiSJ0aDH4ClWjEcUc8Ne1yXmqnA97hfTzhQeX7p5LfHBMYaJ3gRv5zMMnUuwbrOtsnmxIBr8FyF/xLs7e9b6y/3Tta5rpVs3Qddy9iVrqseeDNvCyKULobHsKy0KZTXeTG4VyEK47KRdO5jMj+b0fqVjMM6o5vCXPVI1XEpjo1VLD5y+Q4rEQecS2pCN8UBGg1fAc4WYhew6gjgfQv+xlvDmTMyw3SwwDgw9nBDyYfkAh7P+xt1pJgWwSBMNaJT9t8/PTwqZCFbgtEX0vtYBr92dMGytwsg//3k8bm9RyL52lSFT8GsZ9cik0ys68Hxl255qnlCNeLudxfPFpBRoiujxP3kfBh4vlCXj+NmyqZjUvNJN6qyQyTKgyYtie45dzwpOEvjq5nCKDjiCqBkOVXpyPeNhBmy680icZtLgjwQsQmAeFnYnyTEbEMU5LE2Gifde4ja4o7Vm6MgsDNGRIbNsvd62/KdVuFhkOUU9ofEoZ78nnWU3DS8fvHiq77lVUPJ8wc5eYvikS6aTciCJWK6VWrSXMjXFW9hbmC7W13ea1n4Ko8aPFyrcp/VKeZzkOmz0zTVPODJqvub6suplnx+K7W6FhfM+YvpCkXUYJGGdf6VAYWhTZjJX/uEr19Rx1t+ZB1z1cTvgtj7tFeeejDk22HAxQlsNiV6jDYpKcNwxkvtIgtibnVAvkmy0oCSM1lRSIPqdHl+Zykbkbsvfgu4OqDMbT92CwTcOmo4PkSVNqIjAj7c4+wpPiAAFLaOeUdK36otDCcoMaBs74vFrldcy/JBCv6jg/YnpewHh0j7iD7PQaxjHlics9Mkv9g6coi3AQsEfzsGAT9GHTU2QOqpfQLbiExY0/HYuMpbeV4Lukpx9hIwHUO3yGrGzuby2m/+338PzeYdaq+zsBvBagRpudz95i688EjJQovQl+xPzxa4bUwfRbvMxnrHR9OOz2SsKTsxE9iV6WyS/faHTJDNXiV73dcX2/oiRqpknCDDearDW/HoI4wl0Waz6n0nSDFv2Lzf7oiTTcUEXiuf5V+LnkuzVH4H+tosJ4CTS52jU0v458cpP4WkGqqHcmtWbrwY2zdfMEMakjv0AYk0UW2omCPtZageEVUxgZu+RIKIpUkUBZxusuCX2JW2buvbxmlPEUY6eumaxaUgaJdnuAHBe+jdvxsEB3aMRycv6ikroBR+2/QEJaRXtJ7fKvbuT4o5dq90/cTgCRCvGj2qImeCwAuYpKEwKBDBobZGRHibGc22uTH8/l92jw1LiPXGdc6YyeqjJZRAAWnmCPVzbiBDUYVP6Yw6NYNXJGYnl7pcNH2C9ckTt/OpgvbTj5ktqtOX2hjCjrZzgC9hZzt/zu8jzffPg7tCGAh5c0zyFf0I4UBOoqAS7XkGq9tLQLZjrAYIUvVvAn11EkAMimC1CWukcw84qHSQ2KswCp02lnF5hR24RIXGTY4NWVmUTDCNlpB3ypryc8UUAAAA=="];
async function Cze(t){
  const [mod,res]=await Promise.all([import("./media/decoder.js"),fetch(Nt("scene"+t+".glb"))]);
  if (!res.ok) throw Error("Scene "+res.status);
  const i=await new HFe().setMeshoptDecoder(mod.MeshoptDecoder).parseAsync(await res.arrayBuffer(),"");
  return i.scene.getObjectByName("Icosphere")?.removeFromParent(),i}function Rze({id:t,angle:e,ready:n,fail:i,move:r}){const a=w.useRef(()=>{}),s=w.useRef(r);w.useEffect(()=>{s.current=r,a.current(r)},[r]);const l=w.useRef(null),u=w.useRef(()=>{}),f=w.useRef(e);return w.useEffect(()=>{f.current=e,u.current(e)},[e]),w.useEffect(()=>{let h=!1,p=0;const m=l.current,v=new wLe,x=new Set,b=i_.shots[t],y=b.size/2,_=new Y_(-y,y,y,-y,.1,100),M=new Se(0,b.targetY,0),C=y_.degToRad;function R(W){const j=C(b.az-W),Y=C(b.el);_.position.set(Math.sin(j)*Math.cos(Y),Math.sin(Y),Math.cos(j)*Math.cos(Y)).multiplyScalar(b.distance).add(M),_.lookAt(M),_.rotateZ(C(b.roll)),_.updateMatrixWorld()}R(0);const P=new Bt().multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),D={value:1},T=new gc;v.add(T);const O=[1.9,1.02,.78,.92,.57,.73,.52];i_.lights.forEach((W,j)=>{const[Y,H]=W,K=new BX("#"+H,O[j]*(t===1?.58:t===2?1.03:1));K.position.set(Y[0],Y[2],-Y[1]),T.add(K)}),v.environmentIntensity=.42;let L;const I=new ResizeObserver(()=>u.current(f.current));function B(){m.removeEventListener("webglcontextlost",i),v.traverse(W=>{if(W instanceof kr){W.geometry.dispose();for(const j of[W.material].flat()){for(const Y of Object.values(j))Y instanceof Oi&&x.add(Y);j.dispose()}}}),x.forEach(W=>W.dispose()),cancelAnimationFrame(p),L?.dispose(),L?.forceContextLoss()}async function F(){L=new jFe({canvas:m,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),L.setPixelRatio(Math.min(devicePixelRatio,matchMedia("(pointer:coarse)").matches?1.5:2)),L.toneMapping=qR,L.toneMappingExposure=t===2?1.38:1.1;const W=new DX,[j,Y,{scene:H,animations:K}]=await Promise.all([W.loadAsync(Tze[t]),W.loadAsync(Nt("plate"+t+".webp")),Cze(t)]);if(j.mapping=a_,j.colorSpace=ji,x.add(j),x.add(Y),v.environment=j,v.add(H),h){B();return}const Z=new Set,Q=t===1?Mze(H,_):void 0;H.traverse(U=>{if(U instanceof kr)for(const X of[U.material].flat())Z.add(X)});for(const U of Z){if(t===2&&U instanceof Qr&&(U.clearcoat=.27),t===5&&U instanceof Qr&&U.name==="Counter print"){U.clearcoat=0,U.metalness=0,U.specularIntensity=0;for(const X of[U.map,U.emissiveMap])X&&(X.anisotropy=Math.min(8,L.capabilities.getMaxAnisotropy()))}Q&&(U.customProgramCacheKey=()=>U.uuid),U.onBeforeCompile=X=>{const J=Q?.(U,X);if(J==="inner")return;const ie=J==="lens"?`
      if (studioWeight > .0) {
        vec4 fixedLight = texture2D(studioPlate, opticUv);
        float reflection = smoothstep(.68, .85, max(fixedLight.g, bakedLight.g));
        bakedLight = mix(bakedLight, fixedLight, reflection);
      }`:"";X.uniforms.studioVP={value:P},X.uniforms.studioPlate={value:Y},X.uniforms.studioWeight=D,X.vertexShader=`uniform mat4 studioVP; varying vec2 studioUv;
`+X.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 studioUv = (studioVP * modelMatrix * vec4(transformed, 1.)).xy * .5 + .5;`),X.fragmentShader=`uniform sampler2D studioPlate; uniform float studioWeight; varying vec2 studioUv;
`+X.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
      vec4 bakedLight = texture2D(studioPlate,studioUv);
      ${ie}
      vec3 liveColor = gl_FragColor.rgb;
      liveColor = mix(liveColor, smoothstep(vec3(.10),vec3(.91),liveColor),.63);
      gl_FragColor.rgb = mix(liveColor, bakedLight.rgb, studioWeight * smoothstep(.05,.86,bakedLight.a));`)}}const $=new T3e(H),re=K.find(U=>U.name==="Wave");let xe=1;const we=()=>{$.stopAllAction(),re&&($.clipAction(re).reset().play(),$.setTime(b.frameTime)),xe=1};we(),a.current=U=>{cancelAnimationFrame(p);const X=K.find(ue=>ue.name===U.split("|")[0]);if(!X){we(),u.current(f.current);return}const J=$.existingAction(re),ie=$.clipAction(X);J&&J!==ie&&J.isRunning()?J.fadeOut(.14):$.stopAllAction(),ie.reset(),ie.setLoop(A$,1),ie.clampWhenFinished=!0,J&&J!==ie&&J.isRunning()&&ie.fadeIn(.14),ie.play();const ce=performance.now();let oe=0;const me=ue=>{if(h)return;const te=Math.max(0,Math.min(X.duration,(ue-ce)/1e3));xe=1-y_.smoothstep(te,0,.14),$.update(te-oe),oe=te,u.current(f.current),te<X.duration&&(p=requestAnimationFrame(me))};p=requestAnimationFrame(me)},u.current=U=>{const X=m.clientWidth,J=m.clientHeight;!X||!J||h||((m.width!==Math.floor(X*L.getPixelRatio())||m.height!==Math.floor(J*L.getPixelRatio()))&&L.setSize(X,J,!1),R(U),Q&&(T.rotation.y=v.environmentRotation.y=-C(U)),D.value=xe*(1-y_.smoothstep(Math.abs(U),0,Q?4:31)),L.render(v,_))},I.observe(m),u.current(f.current),n(),s.current&&a.current(s.current)}return F().catch(W=>{console.warn(W),B(),h||i()}),m.addEventListener("webglcontextlost",i),()=>{h=!0,u.current=()=>{},a.current=()=>{},I.disconnect(),B()}},[t]),A.jsx("canvas",{ref:l,tabIndex:location.pathname.endsWith("viewer.html")?0:void 0,"aria-label":"Celetric 3D"})}const Pze=Object.freeze(Object.defineProperty({__proto__:null,default:Rze},Symbol.toStringTag,{value:"Module"}));return Pze}