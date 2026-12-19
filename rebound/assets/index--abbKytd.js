(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(n){if(n.ep)return;n.ep=!0;const o=e(n);fetch(n.href,o)}})();const cr="187",mh=0,qr=1,gh=2,ls=1,_h=2,zn=3,Wi=0,Je=1,Ie=2,Hn=0,cs=1,Yr=2,$r=3,Kr=4,vh=5,Bn=100,xh=101,Mh=102,bh=103,yh=104,Sh=200,wh=201,Eh=202,Th=203,cc=204,hc=205,Ah=206,Ch=207,Rh=208,Ph=209,Lh=210,Ih=211,Dh=212,Nh=213,Uh=214,Ma=0,ba=1,ya=2,ps=3,Sa=4,wa=5,Ea=6,Ta=7,dc=0,Fh=1,kh=2,Hi=0,uc=1,fc=2,pc=3,hr=4,mc=5,gc=6,_c=7,vc=300,Xn=301,ms=302,ko=303,Oo=304,Xi=1e3,Gi=1001,Aa=1002,Fe=1003,Oh=1004,Es=1005,We=1006,Bo=1007,sn=1008,hi=1009,xc=1010,Mc=1011,gs=1012,dr=1013,Li=1014,Ai=1015,Ii=1016,ur=1017,fr=1018,qn=1020,bc=35902,yc=35899,Sc=1021,wc=1022,Ci=1023,an=1026,on=1027,pr=1028,mr=1029,xn=1030,gr=1031,_r=1033,ro=33776,lo=33777,co=33778,ho=33779,Ca=35840,Ra=35841,Pa=35842,La=35843,Ia=36196,Da=37492,Na=37496,Ua=37488,Fa=37489,mo=37490,ka=37491,Oa=37808,Ba=37809,za=37810,Ga=37811,Ha=37812,Va=37813,Wa=37814,Xa=37815,qa=37816,Ya=37817,$a=37818,Ka=37819,Za=37820,Ja=37821,Qa=36492,ja=36494,tr=36495,er=36283,ir=36284,go=36285,nr=36286,Bh=3200,_o=0,zh=1,zi="",Re="srgb",vo="srgb-linear",xo="linear",Me="srgb",zo=7680,Gh=519,Hh=512,Vh=513,Wh=514,Ec=515,Xh=516,qh=517,Tc=518,Ac=519,Cc=35044,Zr="300 es",bi=2e3,_s=2001;function Yh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Mo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function $h(){const s=Mo("canvas");return s.style.display="block",s}const Jr={};function bo(...s){const t="THREE."+s.shift();console.log(t,...s)}function Rc(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Yt(...s){s=Rc(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ge(...s){s=Rc(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function uo(...s){const t=s.join(" ");t in Jr||(Jr[t]=!0,Yt(...s))}function Kh(s,t,e){return new Promise(function(i,n){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}const Zh={[Ma]:Ma,[ya]:Ea,[Sa]:Sa,[ps]:wa,[ba]:ba,[Ea]:ya,[Ta]:Ta,[wa]:ps};class Mn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const o=n.indexOf(e);o!==-1&&n.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let o=0,a=n.length;o<a;o++)n[o].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Qr=1234567;const hs=Math.PI/180,vs=180/Math.PI;function ln(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[s&255]+Ke[s>>8&255]+Ke[s>>16&255]+Ke[s>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function le(s,t,e){return Math.max(t,Math.min(e,s))}function vr(s,t){return(s%t+t)%t}function Jh(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Qh(s,t,e){return s!==t?(e-s)/(t-s):0}function ds(s,t,e){return(1-e)*s+e*t}function jh(s,t,e,i){return ds(s,t,1-Math.exp(-e*i))}function td(s,t=1){return t-Math.abs(vr(s,t*2)-t)}function ed(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function id(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function nd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function sd(s,t){return s+Math.random()*(t-s)}function od(s){return s*(.5-Math.random())}function ad(s){s!==void 0&&(Qr=s);let t=Qr+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rd(s){return s*hs}function ld(s){return s*vs}function cd(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function hd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Pc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function dd(s,t,e,i,n){const o=Math.cos,a=Math.sin,r=o(e/2),c=a(e/2),l=o((t+i)/2),h=a((t+i)/2),p=o((t-i)/2),d=a((t-i)/2),f=o((i-t)/2),g=a((i-t)/2);switch(n){case"XYX":s.set(r*h,c*p,c*d,r*l);break;case"YZY":s.set(c*d,r*h,c*p,r*l);break;case"ZXZ":s.set(c*p,c*d,r*h,r*l);break;case"XZX":s.set(r*h,c*g,c*f,r*l);break;case"YXY":s.set(c*f,r*h,c*g,r*l);break;case"ZYZ":s.set(c*g,c*f,r*h,r*l);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Ao(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xr(s,t){if(t.constructor===Float32Array)return s;const e=Ao(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Mr(s,t){if(t.constructor===Float32Array)return s;const e=Ao(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const sr={DEG2RAD:hs,RAD2DEG:vs,generateUUID:ln,clamp:le,euclideanModulo:vr,mapLinear:Jh,inverseLerp:Qh,lerp:ds,damp:jh,pingpong:td,smoothstep:ed,smootherstep:id,randInt:nd,randFloat:sd,randFloatSpread:od,seededRandom:ad,degToRad:rd,radToDeg:ld,isPowerOfTwo:cd,ceilPowerOfTwo:hd,floorPowerOfTwo:Pc,setQuaternionFromProperEuler:dd,normalize:Mr,denormalize:xr},Lr=class Lr{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*i-a*n+t.x,this.y=o*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lr.prototype.isVector2=!0;let ut=Lr;class Zn{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,o,a,r){let c=i[n+0],l=i[n+1],h=i[n+2],p=i[n+3],d=o[a+0],f=o[a+1],g=o[a+2],_=o[a+3];if(p!==_||c!==d||l!==f||h!==g){let u=c*d+l*f+h*g+p*_;u<0&&(d=-d,f=-f,g=-g,_=-_,u=-u);let m=1-r;if(u<.9995){const v=Math.acos(u),S=Math.sin(v);m=Math.sin(m*v)/S,r=Math.sin(r*v)/S,c=c*m+d*r,l=l*m+f*r,h=h*m+g*r,p=p*m+_*r}else{c=c*m+d*r,l=l*m+f*r,h=h*m+g*r,p=p*m+_*r;const v=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=v,l*=v,h*=v,p*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,n,o,a){const r=i[n],c=i[n+1],l=i[n+2],h=i[n+3],p=o[a],d=o[a+1],f=o[a+2],g=o[a+3];return t[e]=r*g+h*p+c*f-l*d,t[e+1]=c*g+h*d+l*p-r*f,t[e+2]=l*g+h*f+r*d-c*p,t[e+3]=h*g-r*p-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,o=t._z,a=t._order,r=Math.cos,c=Math.sin,l=r(i/2),h=r(n/2),p=r(o/2),d=c(i/2),f=c(n/2),g=c(o/2);switch(a){case"XYZ":this._x=d*h*p+l*f*g,this._y=l*f*p-d*h*g,this._z=l*h*g+d*f*p,this._w=l*h*p-d*f*g;break;case"YXZ":this._x=d*h*p+l*f*g,this._y=l*f*p-d*h*g,this._z=l*h*g-d*f*p,this._w=l*h*p+d*f*g;break;case"ZXY":this._x=d*h*p-l*f*g,this._y=l*f*p+d*h*g,this._z=l*h*g+d*f*p,this._w=l*h*p-d*f*g;break;case"ZYX":this._x=d*h*p-l*f*g,this._y=l*f*p+d*h*g,this._z=l*h*g-d*f*p,this._w=l*h*p+d*f*g;break;case"YZX":this._x=d*h*p+l*f*g,this._y=l*f*p+d*h*g,this._z=l*h*g-d*f*p,this._w=l*h*p-d*f*g;break;case"XZY":this._x=d*h*p-l*f*g,this._y=l*f*p-d*h*g,this._z=l*h*g+d*f*p,this._w=l*h*p+d*f*g;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],o=e[8],a=e[1],r=e[5],c=e[9],l=e[2],h=e[6],p=e[10],d=i+r+p;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(o-l)*f,this._z=(a-n)*f}else if(i>r&&i>p){const f=2*Math.sqrt(1+i-r-p);this._w=(h-c)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(o+l)/f}else if(r>p){const f=2*Math.sqrt(1+r-i-p);this._w=(o-l)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+p-i-r);this._w=(a-n)/f,this._x=(o+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,o=t._z,a=t._w,r=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*r+n*l-o*c,this._y=n*h+a*c+o*r-i*l,this._z=o*h+a*l+i*c-n*r,this._w=a*h-i*r-n*c-o*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,o=t._z,a=t._w,r=this.dot(t);r<0&&(i=-i,n=-n,o=-o,a=-a,r=-r);let c=1-e;if(r<.9995){const l=Math.acos(r),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+o*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+o*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ir=class Ir{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jr.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jr.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*n,this.y=o[1]*e+o[4]*i+o[7]*n,this.z=o[2]*e+o[5]*i+o[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,o=t.elements,a=1/(o[3]*e+o[7]*i+o[11]*n+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*n+o[12])*a,this.y=(o[1]*e+o[5]*i+o[9]*n+o[13])*a,this.z=(o[2]*e+o[6]*i+o[10]*n+o[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,o=t.x,a=t.y,r=t.z,c=t.w,l=2*(a*n-r*i),h=2*(r*e-o*n),p=2*(o*i-a*e);return this.x=e+c*l+a*p-r*h,this.y=i+c*h+r*l-o*p,this.z=n+c*p+o*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n,this.y=o[1]*e+o[5]*i+o[9]*n,this.z=o[2]*e+o[6]*i+o[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,o=t.z,a=e.x,r=e.y,c=e.z;return this.x=n*c-o*r,this.y=o*a-i*c,this.z=i*r-n*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Go.copy(this).projectOnVector(t),this.sub(Go)}reflect(t){return this.sub(Go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ir.prototype.isVector3=!0;let C=Ir;const Go=new C,jr=new Zn,Dr=class Dr{constructor(t,e,i,n,o,a,r,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,o,a,r,c,l)}set(t,e,i,n,o,a,r,c,l){const h=this.elements;return h[0]=t,h[1]=n,h[2]=r,h[3]=e,h[4]=o,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,o=this.elements,a=i[0],r=i[3],c=i[6],l=i[1],h=i[4],p=i[7],d=i[2],f=i[5],g=i[8],_=n[0],u=n[3],m=n[6],v=n[1],S=n[4],M=n[7],T=n[2],w=n[5],x=n[8];return o[0]=a*_+r*v+c*T,o[3]=a*u+r*S+c*w,o[6]=a*m+r*M+c*x,o[1]=l*_+h*v+p*T,o[4]=l*u+h*S+p*w,o[7]=l*m+h*M+p*x,o[2]=d*_+f*v+g*T,o[5]=d*u+f*S+g*w,o[8]=d*m+f*M+g*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],o=t[3],a=t[4],r=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*r*l-i*o*h+i*r*c+n*o*l-n*a*c}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],o=t[3],a=t[4],r=t[5],c=t[6],l=t[7],h=t[8],p=h*a-r*l,d=r*c-h*o,f=l*o-a*c,g=e*p+i*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=p*_,t[1]=(n*l-h*i)*_,t[2]=(r*i-n*a)*_,t[3]=d*_,t[4]=(h*e-n*c)*_,t[5]=(n*o-r*e)*_,t[6]=f*_,t[7]=(i*c-l*e)*_,t[8]=(a*e-i*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,o,a,r){const c=Math.cos(o),l=Math.sin(o);return this.set(i*c,i*l,-i*(c*a+l*r)+a+t,-n*l,n*c,-n*(-l*a+c*r)+r+e,0,0,1),this}scale(t,e){return uo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ho.makeScale(t,e)),this}rotate(t){return uo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ho.makeRotation(-t)),this}translate(t,e){return uo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ho.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Dr.prototype.isMatrix3=!0;let jt=Dr;const Ho=new jt,tl=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),el=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ud(){const s={enabled:!0,workingColorSpace:vo,spaces:{},convert:function(n,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===Me&&(n.r=Vi(n.r),n.g=Vi(n.g),n.b=Vi(n.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[o].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(n.r=Vn(n.r),n.g=Vn(n.g),n.b=Vn(n.b))),n},workingToColorSpace:function(n,o){return this.convert(n,this.workingColorSpace,o)},colorSpaceToWorking:function(n,o){return this.convert(n,o,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===zi?xo:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,o=this.workingColorSpace){return n.fromArray(this.spaces[o].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,o,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[vo]:{primaries:t,whitePoint:i,transfer:xo,toXYZ:tl,fromXYZ:el,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:tl,fromXYZ:el,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),s}const de=ud();function Vi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Vn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let bn;class fd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{bn===void 0&&(bn=Mo("canvas")),bn.width=t.width,bn.height=t.height;const n=bn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=bn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Mo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),o=n.data;for(let a=0;a<o.length;a++)o[a]=Vi(o[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Vi(e[i]/255)*255):e[i]=Vi(e[i]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let pd=0;class br{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=ln(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let o;if(Array.isArray(n)){o=[];for(let a=0,r=n.length;a<r;a++)n[a].isDataTexture?o.push(Vo(n[a].image)):o.push(Vo(n[a]))}else o=Vo(n);i.url=o}return e||(t.images[this.uuid]=i),i}}function Vo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?fd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}let md=0;const Wo=new C;class Qe extends Mn{constructor(t=Qe.DEFAULT_IMAGE,e=Qe.DEFAULT_MAPPING,i=Gi,n=Gi,o=We,a=sn,r=Ci,c=hi,l=Qe.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=ln(),this.name="",this.source=new br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=o,this.minFilter=a,this.anisotropy=l,this.format=r,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wo).x}get height(){return this.source.getSize(Wo).y}get depth(){return this.source.getSize(Wo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case Aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case Aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=vc;Qe.DEFAULT_ANISOTROPY=1;const Nr=class Nr{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*o,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*o,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*o,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,o;const c=t.elements,l=c[0],h=c[4],p=c[8],d=c[1],f=c[5],g=c[9],_=c[2],u=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(p-_)<.01&&Math.abs(g-u)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+_)<.1&&Math.abs(g+u)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,M=(f+1)/2,T=(m+1)/2,w=(h+d)/4,x=(p+_)/4,E=(g+u)/4;return S>M&&S>T?S<.01?(i=0,n=.707106781,o=.707106781):(i=Math.sqrt(S),n=w/i,o=x/i):M>T?M<.01?(i=.707106781,n=0,o=.707106781):(n=Math.sqrt(M),i=w/n,o=E/n):T<.01?(i=.707106781,n=.707106781,o=0):(o=Math.sqrt(T),i=x/o,n=E/o),this.set(i,n,o,e),this}let v=Math.sqrt((u-g)*(u-g)+(p-_)*(p-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(u-g)/v,this.y=(p-_)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nr.prototype.isVector4=!0;let Ce=Nr;class gd extends Mn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];const n=i.count;for(let o=0;o<n;o++)this.textures[o]=new Qe({width:t,height:e,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,o=this.textures.length;n<o;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new br(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ri extends gd{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Lc extends Qe{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class _d extends Qe{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const To=class To{constructor(t,e,i,n,o,a,r,c,l,h,p,d,f,g,_,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,o,a,r,c,l,h,p,d,f,g,_,u)}set(t,e,i,n,o,a,r,c,l,h,p,d,f,g,_,u){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=o,m[5]=a,m[9]=r,m[13]=c,m[2]=l,m[6]=h,m[10]=p,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new To().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,n=1/yn.setFromMatrixColumn(t,0).length(),o=1/yn.setFromMatrixColumn(t,1).length(),a=1/yn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,o=t.z,a=Math.cos(i),r=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(o),p=Math.sin(o);if(t.order==="XYZ"){const d=a*h,f=a*p,g=r*h,_=r*p;e[0]=c*h,e[4]=-c*p,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-r*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){const d=c*h,f=c*p,g=l*h,_=l*p;e[0]=d+_*r,e[4]=g*r-f,e[8]=a*l,e[1]=a*p,e[5]=a*h,e[9]=-r,e[2]=f*r-g,e[6]=_+d*r,e[10]=a*c}else if(t.order==="ZXY"){const d=c*h,f=c*p,g=l*h,_=l*p;e[0]=d-_*r,e[4]=-a*p,e[8]=g+f*r,e[1]=f+g*r,e[5]=a*h,e[9]=_-d*r,e[2]=-a*l,e[6]=r,e[10]=a*c}else if(t.order==="ZYX"){const d=a*h,f=a*p,g=r*h,_=r*p;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*p,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=r*c,e[10]=a*c}else if(t.order==="YZX"){const d=a*c,f=a*l,g=r*c,_=r*l;e[0]=c*h,e[4]=_-d*p,e[8]=g*p+f,e[1]=p,e[5]=a*h,e[9]=-r*h,e[2]=-l*h,e[6]=f*p+g,e[10]=d-_*p}else if(t.order==="XZY"){const d=a*c,f=a*l,g=r*c,_=r*l;e[0]=c*h,e[4]=-p,e[8]=l*h,e[1]=d*p+_,e[5]=a*h,e[9]=f*p-g,e[2]=g*p-f,e[6]=r*h,e[10]=_*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vd,t,xd)}lookAt(t,e,i){const n=this.elements;return li.subVectors(t,e),li.lengthSq()===0&&(li.z=1),li.normalize(),Zi.crossVectors(i,li),Zi.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),Zi.crossVectors(i,li)),Zi.normalize(),Ts.crossVectors(li,Zi),n[0]=Zi.x,n[4]=Ts.x,n[8]=li.x,n[1]=Zi.y,n[5]=Ts.y,n[9]=li.y,n[2]=Zi.z,n[6]=Ts.z,n[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,o=this.elements,a=i[0],r=i[4],c=i[8],l=i[12],h=i[1],p=i[5],d=i[9],f=i[13],g=i[2],_=i[6],u=i[10],m=i[14],v=i[3],S=i[7],M=i[11],T=i[15],w=n[0],x=n[4],E=n[8],D=n[12],P=n[1],U=n[5],O=n[9],X=n[13],N=n[2],q=n[6],J=n[10],H=n[14],lt=n[3],K=n[7],ot=n[11],at=n[15];return o[0]=a*w+r*P+c*N+l*lt,o[4]=a*x+r*U+c*q+l*K,o[8]=a*E+r*O+c*J+l*ot,o[12]=a*D+r*X+c*H+l*at,o[1]=h*w+p*P+d*N+f*lt,o[5]=h*x+p*U+d*q+f*K,o[9]=h*E+p*O+d*J+f*ot,o[13]=h*D+p*X+d*H+f*at,o[2]=g*w+_*P+u*N+m*lt,o[6]=g*x+_*U+u*q+m*K,o[10]=g*E+_*O+u*J+m*ot,o[14]=g*D+_*X+u*H+m*at,o[3]=v*w+S*P+M*N+T*lt,o[7]=v*x+S*U+M*q+T*K,o[11]=v*E+S*O+M*J+T*ot,o[15]=v*D+S*X+M*H+T*at,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],o=t[12],a=t[1],r=t[5],c=t[9],l=t[13],h=t[2],p=t[6],d=t[10],f=t[14],g=t[3],_=t[7],u=t[11],m=t[15],v=c*f-l*d,S=r*f-l*p,M=r*d-c*p,T=a*f-l*h,w=a*d-c*h,x=a*p-r*h;return e*(_*v-u*S+m*M)-i*(g*v-u*T+m*w)+n*(g*S-_*T+m*x)-o*(g*M-_*w+u*x)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],n=t[8],o=t[1],a=t[5],r=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-r*l)-i*(o*h-r*c)+n*(o*l-a*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],o=t[3],a=t[4],r=t[5],c=t[6],l=t[7],h=t[8],p=t[9],d=t[10],f=t[11],g=t[12],_=t[13],u=t[14],m=t[15],v=e*r-i*a,S=e*c-n*a,M=e*l-o*a,T=i*c-n*r,w=i*l-o*r,x=n*l-o*c,E=h*_-p*g,D=h*u-d*g,P=h*m-f*g,U=p*u-d*_,O=p*m-f*_,X=d*m-f*u,N=v*X-S*O+M*U+T*P-w*D+x*E;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/N;return t[0]=(r*X-c*O+l*U)*q,t[1]=(n*O-i*X-o*U)*q,t[2]=(_*x-u*w+m*T)*q,t[3]=(d*w-p*x-f*T)*q,t[4]=(c*P-a*X-l*D)*q,t[5]=(e*X-n*P+o*D)*q,t[6]=(u*M-g*x-m*S)*q,t[7]=(h*x-d*M+f*S)*q,t[8]=(a*O-r*P+l*E)*q,t[9]=(i*P-e*O-o*E)*q,t[10]=(g*w-_*M+m*v)*q,t[11]=(p*M-h*w-f*v)*q,t[12]=(r*D-a*U-c*E)*q,t[13]=(e*U-i*D+n*E)*q,t[14]=(_*S-g*T-u*v)*q,t[15]=(h*T-p*S+d*v)*q,this}scale(t){const e=this.elements,i=t.x,n=t.y,o=t.z;return e[0]*=i,e[4]*=n,e[8]*=o,e[1]*=i,e[5]*=n,e[9]*=o,e[2]*=i,e[6]*=n,e[10]*=o,e[3]*=i,e[7]*=n,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),o=1-i,a=t.x,r=t.y,c=t.z,l=o*a,h=o*r;return this.set(l*a+i,l*r-n*c,l*c+n*r,0,l*r+n*c,h*r+i,h*c-n*a,0,l*c-n*r,h*c+n*a,o*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,o,a){return this.set(1,i,o,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,o=e._x,a=e._y,r=e._z,c=e._w,l=o+o,h=a+a,p=r+r,d=o*l,f=o*h,g=o*p,_=a*h,u=a*p,m=r*p,v=c*l,S=c*h,M=c*p,T=i.x,w=i.y,x=i.z;return n[0]=(1-(_+m))*T,n[1]=(f+M)*T,n[2]=(g-S)*T,n[3]=0,n[4]=(f-M)*w,n[5]=(1-(d+m))*w,n[6]=(u+v)*w,n[7]=0,n[8]=(g+S)*x,n[9]=(u-v)*x,n[10]=(1-(d+_))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];const o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let a=yn.set(n[0],n[1],n[2]).length();const r=yn.set(n[4],n[5],n[6]).length(),c=yn.set(n[8],n[9],n[10]).length();o<0&&(a=-a),_i.copy(this);const l=1/a,h=1/r,p=1/c;return _i.elements[0]*=l,_i.elements[1]*=l,_i.elements[2]*=l,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=p,_i.elements[9]*=p,_i.elements[10]*=p,e.setFromRotationMatrix(_i),i.x=a,i.y=r,i.z=c,this}makePerspective(t,e,i,n,o,a,r=bi,c=!1){const l=this.elements,h=2*o/(e-t),p=2*o/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n);let g,_;if(c)g=o/(a-o),_=a*o/(a-o);else if(r===bi)g=-(a+o)/(a-o),_=-2*a*o/(a-o);else if(r===_s)g=-a/(a-o),_=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=p,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,o,a,r=bi,c=!1){const l=this.elements,h=2/(e-t),p=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n);let g,_;if(c)g=1/(a-o),_=a/(a-o);else if(r===bi)g=-2/(a-o),_=-(a+o)/(a-o);else if(r===_s)g=-1/(a-o),_=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=p,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};To.prototype.isMatrix4=!0;let Se=To;const yn=new C,_i=new Se,vd=new C(0,0,0),xd=new C(1,1,1),Zi=new C,Ts=new C,li=new C,il=new Se,nl=new Zn;class rn{constructor(t=0,e=0,i=0,n=rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,o=n[0],a=n[4],r=n[8],c=n[1],l=n[5],h=n[9],p=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(le(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,o),this._z=0);break;case"ZXY":this._x=Math.asin(le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-le(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,o)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return il.makeRotationFromQuaternion(t),this.setFromRotationMatrix(il,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nl.setFromEuler(this),this.setFromQuaternion(nl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rn.DEFAULT_ORDER="XYZ";class yr{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Md=0;const sl=new C,Sn=new Zn,Ni=new Se,As=new C,jn=new C,bd=new C,yd=new Zn,ol=new C(1,0,0),al=new C(0,1,0),rl=new C(0,0,1),ll={type:"added"},Sd={type:"removed"},wn={type:"childadded",child:null},Xo={type:"childremoved",child:null};class ke extends Mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ke.DEFAULT_UP.clone();const t=new C,e=new rn,i=new Zn,n=new C(1,1,1);function o(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Se},normalMatrix:{value:new jt}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Sn.setFromAxisAngle(t,e),this.quaternion.multiply(Sn),this}rotateOnWorldAxis(t,e){return Sn.setFromAxisAngle(t,e),this.quaternion.premultiply(Sn),this}rotateX(t){return this.rotateOnAxis(ol,t)}rotateY(t){return this.rotateOnAxis(al,t)}rotateZ(t){return this.rotateOnAxis(rl,t)}translateOnAxis(t,e){return sl.copy(t).applyQuaternion(this.quaternion),this.position.add(sl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ol,t)}translateY(t){return this.translateOnAxis(al,t)}translateZ(t){return this.translateOnAxis(rl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?As.copy(t):As.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),jn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(jn,As,this.up):Ni.lookAt(As,jn,this.up),this.quaternion.setFromRotationMatrix(Ni),n&&(Ni.extractRotation(n.matrixWorld),Sn.setFromRotationMatrix(Ni),this.quaternion.premultiply(Sn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ge("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ll),wn.child=t,this.dispatchEvent(wn),wn.child=null):ge("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sd),Xo.child=t,this.dispatchEvent(Xo),Xo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ll),wn.child=t,this.dispatchEvent(wn),wn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let o=0,a=n.length;o<a;o++)n[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jn,t,bd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jn,yd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,n=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*n,o[13]+=i-o[1]*e-o[5]*i-o[9]*n,o[14]+=n-o[2]*e-o[6]*i-o[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const o=this.children;for(let a=0,r=o.length;a<r;a++)o[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(r=>({...r})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function o(r,c){return r[c.uuid]===void 0&&(r[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=o(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const c=r.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const p=c[l];o(t.shapes,p)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let c=0,l=this.material.length;c<l;c++)r.push(o(t.materials,this.material[c]));n.material=r}else n.material=o(t.materials,this.material);if(this.children.length>0){n.children=[];for(let r=0;r<this.children.length;r++)n.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let r=0;r<this.animations.length;r++){const c=this.animations[r];n.animations.push(o(t.animations,c))}}if(e){const r=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),p=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);r.length>0&&(i.geometries=r),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(r){const c=[];for(const l in r){const h=r[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ke.DEFAULT_UP=new C(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class qt extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wd={type:"move"};class qo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,o=null,a=null;const r=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const u=e.getJointPose(_,i),m=this._getHandJoint(l,_);u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=u.radius),m.visible=u!==null}const h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],d=h.position.distanceTo(p.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));r!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&o!==null&&(n=o),n!==null&&(r.matrix.fromArray(n.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.matrixWorldNeedsUpdate=!0,n.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(n.linearVelocity)):r.hasLinearVelocity=!1,n.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(n.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(wd)))}return r!==null&&(r.visible=n!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new qt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Ic={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Cs={h:0,s:0,l:0};function Yo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Wt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=de.workingColorSpace){if(t=vr(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,a=2*i-o;this.r=Yo(a,o,t+1/3),this.g=Yo(a,o,t),this.b=Yo(a,o,t-1/3)}return de.colorSpaceToWorking(this,n),this}setStyle(t,e=Re){function i(o){o!==void 0&&parseFloat(o)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const a=n[1],r=n[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=n[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){const i=Ic[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=Vn(t.r),this.g=Vn(t.g),this.b=Vn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return de.workingToColorSpace(Ze.copy(this),t),Math.round(le(Ze.r*255,0,255))*65536+Math.round(le(Ze.g*255,0,255))*256+Math.round(le(Ze.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(Ze.copy(this),e);const i=Ze.r,n=Ze.g,o=Ze.b,a=Math.max(i,n,o),r=Math.min(i,n,o);let c,l;const h=(r+a)/2;if(r===a)c=0,l=0;else{const p=a-r;switch(l=h<=.5?p/(a+r):p/(2-a-r),a){case i:c=(n-o)/p+(n<o?6:0);break;case n:c=(o-i)/p+2;break;case o:c=(i-n)/p+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=Re){de.workingToColorSpace(Ze.copy(this),t);const e=Ze.r,i=Ze.g,n=Ze.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ji),this.setHSL(Ji.h+t,Ji.s+e,Ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ji),t.getHSL(Cs);const i=ds(Ji.h,Cs.h,e),n=ds(Ji.s,Cs.s,e),o=ds(Ji.l,Cs.l,e);return this.setHSL(i,n,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*n,this.g=o[1]*e+o[4]*i+o[7]*n,this.b=o[2]*e+o[5]*i+o[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ze=new Wt;Wt.NAMES=Ic;class Sr{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=i}clone(){return new Sr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ed extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const vi=new C,Ui=new C,$o=new C,Fi=new C,En=new C,Tn=new C,cl=new C,Ko=new C,Zo=new C,Jo=new C,Qo=new Ce,jo=new Ce,ta=new Ce;class mi{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),vi.subVectors(t,e),n.cross(vi);const o=n.lengthSq();return o>0?n.multiplyScalar(1/Math.sqrt(o)):n.set(0,0,0)}static getBarycoord(t,e,i,n,o){vi.subVectors(n,e),Ui.subVectors(i,e),$o.subVectors(t,e);const a=vi.dot(vi),r=vi.dot(Ui),c=vi.dot($o),l=Ui.dot(Ui),h=Ui.dot($o),p=a*l-r*r;if(p===0)return o.set(0,0,0),null;const d=1/p,f=(l*c-r*h)*d,g=(a*h-r*c)*d;return o.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,e,i,n,o,a,r,c){return this.getBarycoord(t,e,i,n,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Fi.x),c.addScaledVector(a,Fi.y),c.addScaledVector(r,Fi.z),c)}static getInterpolatedAttribute(t,e,i,n,o,a){return Qo.setScalar(0),jo.setScalar(0),ta.setScalar(0),Qo.fromBufferAttribute(t,e),jo.fromBufferAttribute(t,i),ta.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Qo,o.x),a.addScaledVector(jo,o.y),a.addScaledVector(ta,o.z),a}static isFrontFacing(t,e,i,n){return vi.subVectors(i,e),Ui.subVectors(t,e),vi.cross(Ui).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),vi.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return mi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,o){return mi.getInterpolation(t,this.a,this.b,this.c,e,i,n,o)}containsPoint(t){return mi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,o=this.c;let a,r;En.subVectors(n,i),Tn.subVectors(o,i),Ko.subVectors(t,i);const c=En.dot(Ko),l=Tn.dot(Ko);if(c<=0&&l<=0)return e.copy(i);Zo.subVectors(t,n);const h=En.dot(Zo),p=Tn.dot(Zo);if(h>=0&&p<=h)return e.copy(n);const d=c*p-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(En,a);Jo.subVectors(t,o);const f=En.dot(Jo),g=Tn.dot(Jo);if(g>=0&&f<=g)return e.copy(o);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return r=l/(l-g),e.copy(i).addScaledVector(Tn,r);const u=h*g-f*p;if(u<=0&&p-h>=0&&f-g>=0)return cl.subVectors(o,n),r=(p-h)/(p-h+(f-g)),e.copy(n).addScaledVector(cl,r);const m=1/(u+_+d);return a=_*m,r=d*m,e.copy(i).addScaledVector(En,a).addScaledVector(Tn,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ms{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,r=o.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,xi):xi.fromBufferAttribute(o,a),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rs.copy(i.boundingBox)),Rs.applyMatrix4(t.matrixWorld),this.union(Rs)}const n=t.children;for(let o=0,a=n.length;o<a;o++)this.expandByObject(n[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ts),Ps.subVectors(this.max,ts),An.subVectors(t.a,ts),Cn.subVectors(t.b,ts),Rn.subVectors(t.c,ts),Qi.subVectors(Cn,An),ji.subVectors(Rn,Cn),fn.subVectors(An,Rn);let e=[0,-Qi.z,Qi.y,0,-ji.z,ji.y,0,-fn.z,fn.y,Qi.z,0,-Qi.x,ji.z,0,-ji.x,fn.z,0,-fn.x,-Qi.y,Qi.x,0,-ji.y,ji.x,0,-fn.y,fn.x,0];return!ea(e,An,Cn,Rn,Ps)||(e=[1,0,0,0,1,0,0,0,1],!ea(e,An,Cn,Rn,Ps))?!1:(Ls.crossVectors(Qi,ji),e=[Ls.x,Ls.y,Ls.z],ea(e,An,Cn,Rn,Ps))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ki),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ki=[new C,new C,new C,new C,new C,new C,new C,new C],xi=new C,Rs=new Ms,An=new C,Cn=new C,Rn=new C,Qi=new C,ji=new C,fn=new C,ts=new C,Ps=new C,Ls=new C,pn=new C;function ea(s,t,e,i,n){for(let o=0,a=s.length-3;o<=a;o+=3){pn.fromArray(s,o);const r=n.x*Math.abs(pn.x)+n.y*Math.abs(pn.y)+n.z*Math.abs(pn.z),c=t.dot(pn),l=e.dot(pn),h=i.dot(pn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>r)return!1}return!0}const Le=new C,Is=new ut;let Td=0;class Pi extends Mn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Td++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Cc,this.updateRanges=[],this.gpuType=Ai,this.version=0,this._normalizationScale=t!==void 0?Ao(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,o=this.itemSize;n<o;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Is.fromBufferAttribute(this,e),Is.applyMatrix3(t),this.setXY(e,Is.x,Is.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xr(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mr(t,this.array)}}class Dc extends Pi{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Nc extends Pi{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ue extends Pi{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Ad=new Ms,es=new C,ia=new C;class Co{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Ad.setFromPoints(t).getCenter(i);let n=0;for(let o=0,a=t.length;o<a;o++)n=Math.max(n,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;es.subVectors(t,this.center);const e=es.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(es,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ia.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(es.copy(t.center).add(ia)),this.expandByPoint(es.copy(t.center).sub(ia))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Cd=0;const fi=new Se,na=new ke,Pn=new C,ci=new Ms,is=new Ms,He=new C;class De extends Mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yh(t)?Nc:Dc)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new jt().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,i){return fi.makeTranslation(t,e,i),this.applyMatrix4(fi),this}scale(t,e,i){return fi.makeScale(t,e,i),this.applyMatrix4(fi),this}lookAt(t){return na.lookAt(t),na.updateMatrix(),this.applyMatrix4(na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pn).negate(),this.translate(Pn.x,Pn.y,Pn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,o=t.length;n<o;n++){const a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const o=e[i];ci.setFromBufferAttribute(o),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Co);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const i=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){const r=e[o];is.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(ci.min,is.min),ci.expandByPoint(He),He.addVectors(ci.max,is.max),ci.expandByPoint(He)):(ci.expandByPoint(is.min),ci.expandByPoint(is.max))}ci.getCenter(i);let n=0;for(let o=0,a=t.count;o<a;o++)He.fromBufferAttribute(t,o),n=Math.max(n,i.distanceToSquared(He));if(e)for(let o=0,a=e.length;o<a;o++){const r=e[o],c=this.morphTargetsRelative;for(let l=0,h=r.count;l<h;l++)He.fromBufferAttribute(r,l),c&&(Pn.fromBufferAttribute(t,l),He.add(Pn)),n=Math.max(n,i.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,o=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Pi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const r=[],c=[],l=new Uint8Array(i.count);for(let D=0;D<i.count;D++)r[D]=new C,c[D]=new C;const h=new C,p=new C,d=new C,f=new ut,g=new ut,_=new ut,u=new C,m=new C;function v(D,P,U){l[D]=l[P]=l[U]=1,h.fromBufferAttribute(i,D),p.fromBufferAttribute(i,P),d.fromBufferAttribute(i,U),f.fromBufferAttribute(o,D),g.fromBufferAttribute(o,P),_.fromBufferAttribute(o,U),p.sub(h),d.sub(h),g.sub(f),_.sub(f);const O=1/(g.x*_.y-_.x*g.y);isFinite(O)&&(u.copy(p).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(O),m.copy(d).multiplyScalar(g.x).addScaledVector(p,-_.x).multiplyScalar(O),r[D].add(u),r[P].add(u),r[U].add(u),c[D].add(m),c[P].add(m),c[U].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let D=0,P=S.length;D<P;++D){const U=S[D],O=U.start,X=U.count;for(let N=O,q=O+X;N<q;N+=3)v(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const M=new C,T=new C,w=new C,x=new C;function E(D){w.fromBufferAttribute(n,D),x.copy(w);const P=r[D];M.copy(P),M.sub(w.multiplyScalar(w.dot(P))).normalize(),T.crossVectors(x,P);const O=T.dot(c[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,O)}for(let D=0,P=i.count;D<P;++D)l[D]&&E(D);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Pi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const n=new C,o=new C,a=new C,r=new C,c=new C,l=new C,h=new C,p=new C;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),u=t.getX(d+2);n.fromBufferAttribute(e,g),o.fromBufferAttribute(e,_),a.fromBufferAttribute(e,u),h.subVectors(a,o),p.subVectors(n,o),h.cross(p),r.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,u),r.add(h),c.add(h),l.add(h),i.setXYZ(g,r.x,r.y,r.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(u,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,o),p.subVectors(n,o),h.cross(p),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(r,c){const l=r.array,h=r.itemSize,p=r.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,u=c.length;_<u;_++){r.isInterleavedBufferAttribute?f=c[_]*r.data.stride+r.offset:f=c[_]*h;for(let m=0;m<h;m++)d[g++]=l[f++]}return new Pi(d,h,p)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,i=this.index.array,n=this.attributes;for(const r in n){const c=n[r],l=t(c,i);e.setAttribute(r,l)}const o=this.morphAttributes;for(const r in o){const c=[],l=o[r];for(let h=0,p=l.length;h<p;h++){const d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[r]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,c=a.length;r<c;r++){const l=a[r];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const n={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let p=0,d=l.length;p<d;p++){const f=l[p];h.push(f.toJSON(t.data))}h.length>0&&(n[c]=h,o=!0)}o&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere=r.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const l in n){const h=n[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],p=o[l];for(let d=0,f=p.length;d<f;d++)h.push(p[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Cc,this.updateRanges=[],this.version=0,this.uuid=ln()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,o=this.stride;n<o;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=hl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=hl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function hl(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ln()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const ii=new C;class yo{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?Ao(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ii.fromBufferAttribute(this,e),ii.applyMatrix4(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ii.fromBufferAttribute(this,e),ii.applyNormalMatrix(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ii.fromBufferAttribute(this,e),ii.transformDirection(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),o=this._normalize(o)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=o,this}clone(t){if(t===void 0){bo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[n+o])}return new Pi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new yo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){bo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[n+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xr(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mr(t,this.data.array)}}const sa=new C,Pd=new C,Ld=new jt;class en{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=sa.subVectors(i,e).cross(Pd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const n=t.delta(sa),o=this.normal.dot(n);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Ld.getNormalMatrix(t),n=this.coplanarPoint(sa).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Id=0;class cn extends Mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=ln(),this.name="",this.type="Material",this.blending=cs,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cc,this.blendDst=hc,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zo,this.stencilZFail=zo,this.stencilZPass=zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(o){const a=[];for(const r in o){const c=o[r];delete c.metadata,a.push(c)}return a}if(e){const o=n(t.textures),a=n(t.images);o.length>0&&(i.textures=o),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new en().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ut().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let o=0;o!==n;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Uc extends cn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ln;const ns=new C,In=new C,Dn=new C,Nn=new ut,ss=new ut,Fc=new Se,Ds=new C,os=new C,Ns=new C,dl=new ut,oa=new ut,ul=new ut;class Dd extends ke{constructor(t=new Uc){if(super(),this.isSprite=!0,this.type="Sprite",Ln===void 0){Ln=new De;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Rd(e,5);Ln.setIndex([0,1,2,0,2,3]),Ln.setAttribute("position",new yo(i,3,0,!1)),Ln.setAttribute("uv",new yo(i,2,3,!1))}this.geometry=Ln,this.material=t,this.center=new ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ge('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),In.setFromMatrixScale(this.matrixWorld),Fc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Dn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&In.multiplyScalar(-Dn.z);const i=this.material.rotation;let n,o;i!==0&&(o=Math.cos(i),n=Math.sin(i));const a=this.center;Us(Ds.set(-.5,-.5,0),Dn,a,In,n,o),Us(os.set(.5,-.5,0),Dn,a,In,n,o),Us(Ns.set(.5,.5,0),Dn,a,In,n,o),dl.set(0,0),oa.set(1,0),ul.set(1,1);let r=t.ray.intersectTriangle(Ds,os,Ns,!1,ns);if(r===null&&(Us(os.set(-.5,.5,0),Dn,a,In,n,o),oa.set(0,1),r=t.ray.intersectTriangle(Ds,Ns,os,!1,ns),r===null))return;const c=t.ray.origin.distanceTo(ns);c<t.near||c>t.far||e.push({distance:c,point:ns.clone(),uv:mi.getInterpolation(ns,Ds,os,Ns,dl,oa,ul,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function Us(s,t,e,i,n,o){Nn.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(ss.x=o*Nn.x-n*Nn.y,ss.y=n*Nn.x+o*Nn.y):ss.copy(Nn),s.copy(t),s.x+=ss.x,s.y+=ss.y,s.applyMatrix4(Fc)}const Oi=new C,aa=new C,Fs=new C,ks=new C;class wr{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){aa.copy(t).add(e).multiplyScalar(.5),Fs.copy(e).sub(t).normalize(),ks.copy(this.origin).sub(aa);const o=t.distanceTo(e)*.5,a=-this.direction.dot(Fs),r=ks.dot(this.direction),c=-ks.dot(Fs),l=ks.lengthSq(),h=Math.abs(1-a*a);let p,d,f,g;if(h>0)if(p=a*c-r,d=a*r-c,g=o*h,p>=0)if(d>=-g)if(d<=g){const _=1/h;p*=_,d*=_,f=p*(p+a*d+2*r)+d*(a*p+d+2*c)+l}else d=o,p=Math.max(0,-(a*d+r)),f=-p*p+d*(d+2*c)+l;else d=-o,p=Math.max(0,-(a*d+r)),f=-p*p+d*(d+2*c)+l;else d<=-g?(p=Math.max(0,-(-a*o+r)),d=p>0?-o:Math.min(Math.max(-o,-c),o),f=-p*p+d*(d+2*c)+l):d<=g?(p=0,d=Math.min(Math.max(-o,-c),o),f=d*(d+2*c)+l):(p=Math.max(0,-(a*o+r)),d=p>0?o:Math.min(Math.max(-o,-c),o),f=-p*p+d*(d+2*c)+l);else d=a>0?-o:o,p=Math.max(0,-(a*d+r)),f=-p*p+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,p),n&&n.copy(aa).addScaledVector(Fs,d),f}intersectSphere(t,e){if(t.radius<0)return null;Oi.subVectors(t.center,this.origin);const i=Oi.dot(this.direction),n=Oi.dot(Oi)-i*i,o=t.radius*t.radius;if(n>o)return null;const a=Math.sqrt(o-n),r=i-a,c=i+a;return c<0?null:r<0?this.at(c,e):this.at(r,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,o,a,r,c;const l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,n=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,n=(t.min.x-d.x)*l),h>=0?(o=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||o>n||((o>i||isNaN(i))&&(i=o),(a<n||isNaN(n))&&(n=a),p>=0?(r=(t.min.z-d.z)*p,c=(t.max.z-d.z)*p):(r=(t.max.z-d.z)*p,c=(t.min.z-d.z)*p),i>c||r>n)||((r>i||i!==i)&&(i=r),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,i,n,o){const a=this.origin,r=this.direction,c=r.x,l=r.y,h=r.z,p=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,_=e.y-a.y,u=e.z-a.z,m=i.x-a.x,v=i.y-a.y,S=i.z-a.z,M=Math.abs(c),T=Math.abs(l),w=Math.abs(h);let x,E,D,P,U,O,X,N,q,J,H,lt;if(M>=T&&M>=w?(D=c,O=p,q=g,lt=m,c>=0?(x=l,E=h,P=d,U=f,X=_,N=u,J=v,H=S):(x=h,E=l,P=f,U=d,X=u,N=_,J=S,H=v)):T>=w?(D=l,O=d,q=_,lt=v,l>=0?(x=h,E=c,P=f,U=p,X=u,N=g,J=S,H=m):(x=c,E=h,P=p,U=f,X=g,N=u,J=m,H=S)):(D=h,O=f,q=u,lt=S,h>=0?(x=c,E=l,P=p,U=d,X=g,N=_,J=m,H=v):(x=l,E=c,P=d,U=p,X=_,N=g,J=v,H=m)),D===0)return null;const K=x/D,ot=E/D,at=1/D,Nt=P-K*O,Kt=U-ot*O,j=X-K*q,Tt=N-ot*q,It=J-K*lt,R=H-ot*lt,F=It*Tt-R*j,B=Nt*R-Kt*It,rt=j*Kt-Tt*Nt;if(n){if(F<0||B<0||rt<0)return null}else if((F<0||B<0||rt<0)&&(F>0||B>0||rt>0))return null;const et=F+B+rt;if(et===0)return null;const ct=at*(F*O+B*q+rt*lt);return(et>0?ct<0:ct>0)?null:this.at(ct/et,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class se extends cn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const fl=new Se,mn=new wr,Os=new Co,pl=new C,Bs=new C,zs=new C,Gs=new C,ra=new C,Hs=new C,ml=new C,Vs=new C;class I extends ke{constructor(t=new De,e=new se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=n.length;o<a;o++){const r=n[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,o=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const r=this.morphTargetInfluences;if(o&&r){Hs.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=r[c],p=o[c];h!==0&&(ra.fromBufferAttribute(p,t),a?Hs.addScaledVector(ra,h):Hs.addScaledVector(ra.sub(e),h))}e.add(Hs)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.material,o=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Os.copy(i.boundingSphere),Os.applyMatrix4(o),mn.copy(t.ray).recast(t.near),!(Os.containsPoint(mn.origin)===!1&&(mn.intersectSphere(Os,pl)===null||mn.origin.distanceToSquared(pl)>(t.far-t.near)**2))&&(fl.copy(o).invert(),mn.copy(t.ray).applyMatrix4(fl),!(i.boundingBox!==null&&mn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,mn)))}_computeIntersections(t,e,i){let n;const o=this.geometry,a=this.material,r=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,p=o.attributes.normal,d=o.groups,f=o.drawRange;if(r!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const u=d[g],m=a[u.materialIndex],v=Math.max(u.start,f.start),S=Math.min(r.count,Math.min(u.start+u.count,f.start+f.count));for(let M=v,T=S;M<T;M+=3){const w=r.getX(M),x=r.getX(M+1),E=r.getX(M+2);n=Ws(this,m,t,i,l,h,p,w,x,E),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=u.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),_=Math.min(r.count,f.start+f.count);for(let u=g,m=_;u<m;u+=3){const v=r.getX(u),S=r.getX(u+1),M=r.getX(u+2);n=Ws(this,a,t,i,l,h,p,v,S,M),n&&(n.faceIndex=Math.floor(u/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const u=d[g],m=a[u.materialIndex],v=Math.max(u.start,f.start),S=Math.min(c.count,Math.min(u.start+u.count,f.start+f.count));for(let M=v,T=S;M<T;M+=3){const w=M,x=M+1,E=M+2;n=Ws(this,m,t,i,l,h,p,w,x,E),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=u.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let u=g,m=_;u<m;u+=3){const v=u,S=u+1,M=u+2;n=Ws(this,a,t,i,l,h,p,v,S,M),n&&(n.faceIndex=Math.floor(u/3),e.push(n))}}}}function Nd(s,t,e,i,n,o,a,r){let c;if(t.side===Je?c=i.intersectTriangle(a,o,n,!0,r):c=i.intersectTriangle(n,o,a,t.side===Wi,r),c===null)return null;Vs.copy(r),Vs.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Vs);return l<e.near||l>e.far?null:{distance:l,point:Vs.clone(),object:s}}function Ws(s,t,e,i,n,o,a,r,c,l){s.getVertexPosition(r,Bs),s.getVertexPosition(c,zs),s.getVertexPosition(l,Gs);const h=Nd(s,t,e,i,Bs,zs,Gs,ml);if(h){const p=new C;mi.getBarycoord(ml,Bs,zs,Gs,p),n&&(h.uv=mi.getInterpolatedAttribute(n,r,c,l,p,new ut)),o&&(h.uv1=mi.getInterpolatedAttribute(o,r,c,l,p,new ut)),a&&(h.normal=mi.getInterpolatedAttribute(a,r,c,l,p,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:r,b:c,c:l,normal:new C,materialIndex:0};mi.getNormal(Bs,zs,Gs,d.normal),h.face=d,h.barycoord=p}return h}class kc extends Qe{constructor(t=null,e=1,i=1,n,o,a,r,c,l=Fe,h=Fe,p,d){super(null,a,r,c,l,h,n,o,p,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const gn=new Co,Ud=new ut(.5,.5),Xs=new C;class xs{constructor(t=new en,e=new en,i=new en,n=new en,o=new en,a=new en){this.planes=[t,e,i,n,o,a]}set(t,e,i,n,o,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(i),r[3].copy(n),r[4].copy(o),r[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=bi,i=!1){const n=this.planes,o=t.elements,a=o[0],r=o[1],c=o[2],l=o[3],h=o[4],p=o[5],d=o[6],f=o[7],g=o[8],_=o[9],u=o[10],m=o[11],v=o[12],S=o[13],M=o[14],T=o[15];if(n[0].setComponents(l-a,f-h,m-g,T-v).normalize(),n[1].setComponents(l+a,f+h,m+g,T+v).normalize(),n[2].setComponents(l+r,f+p,m+_,T+S).normalize(),n[3].setComponents(l-r,f-p,m-_,T-S).normalize(),i)n[4].setComponents(c,d,u,M).normalize(),n[5].setComponents(l-c,f-d,m-u,T-M).normalize();else if(n[4].setComponents(l-c,f-d,m-u,T-M).normalize(),e===bi)n[5].setComponents(l+c,f+d,m+u,T+M).normalize();else if(e===_s)n[5].setComponents(c,d,u,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gn)}intersectsSprite(t){gn.center.set(0,0,0);const e=Ud.distanceTo(t.center);return gn.radius=.7071067811865476+e,gn.applyMatrix4(t.matrixWorld),this.intersectsSphere(gn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Xs.x=n.normal.x>0?t.max.x:t.min.x,Xs.y=n.normal.y>0?t.max.y:t.min.y,Xs.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Xs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const gl=new Se;class Er{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){const o=e[n];gl.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[n]===void 0&&(i[n]=new xs),i[n].setFromProjectionMatrix(gl,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new xs),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new Er().copy(this)}}class Oc extends cn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const _l=new Se,or=new wr,qs=new Co,Ys=new C;class Fd extends ke{constructor(t=new De,e=new Oc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,o=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qs.copy(i.boundingSphere),qs.applyMatrix4(n),qs.radius+=o,t.ray.intersectsSphere(qs)===!1)return;_l.copy(n).invert(),or.copy(t.ray).applyMatrix4(_l);const r=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=r*r,l=i.index,p=i.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,_=f;g<_;g++){const u=l.getX(g);Ys.fromBufferAttribute(p,u),vl(Ys,u,c,n,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let g=d,_=f;g<_;g++)Ys.fromBufferAttribute(p,g),vl(Ys,g,c,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=n.length;o<a;o++){const r=n[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}}function vl(s,t,e,i,n,o,a){const r=or.distanceSqToPoint(s);if(r<e){const c=new C;or.closestPointToPoint(s,c),c.applyMatrix4(i);const l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;o.push({distance:l,distanceToRay:Math.sqrt(r),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Bc extends Qe{constructor(t=[],e=Xn,i,n,o,a,r,c,l,h){super(t,e,i,n,o,a,r,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yi extends Qe{constructor(t,e,i,n,o,a,r,c,l){super(t,e,i,n,o,a,r,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Yn extends Qe{constructor(t,e,i=Li,n,o,a,r=Fe,c=Fe,l,h=an,p=1){if(h!==an&&h!==on)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:p};super(d,n,o,a,r,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class zc extends Yn{constructor(t,e=Li,i=Xn,n,o,a=Fe,r=Fe,c,l=an){const h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,i,n,o,a,r,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Gc extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class dt extends De{constructor(t=1,e=1,i=1,n=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:o,depthSegments:a};const r=this;n=Math.floor(n),o=Math.floor(o),a=Math.floor(a);const c=[],l=[],h=[],p=[];let d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,o,0),g("z","y","x",1,-1,i,e,-t,a,o,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,o,4),g("x","y","z",-1,-1,t,e,-i,n,o,5),this.setIndex(c),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(p,2));function g(_,u,m,v,S,M,T,w,x,E,D){const P=M/x,U=T/E,O=M/2,X=T/2,N=w/2,q=x+1,J=E+1;let H=0,lt=0;const K=new C;for(let ot=0;ot<J;ot++){const at=ot*U-X;for(let Nt=0;Nt<q;Nt++){const Kt=Nt*P-O;K[_]=Kt*v,K[u]=at*S,K[m]=N,l.push(K.x,K.y,K.z),K[_]=0,K[u]=0,K[m]=w>0?1:-1,h.push(K.x,K.y,K.z),p.push(Nt/x),p.push(1-ot/E),H+=1}}for(let ot=0;ot<E;ot++)for(let at=0;at<x;at++){const Nt=d+at+q*ot,Kt=d+at+q*(ot+1),j=d+(at+1)+q*(ot+1),Tt=d+(at+1)+q*ot;c.push(Nt,Kt,Tt),c.push(Kt,j,Tt),lt+=6}r.addGroup(f,lt,D),f+=lt,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Tr extends De{constructor(t=1,e=1,i=4,n=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:o},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),o=Math.max(1,Math.floor(o));const a=[],r=[],c=[],l=[],h=e/2,p=Math.PI/2*t,d=e,f=2*p+d,g=i*2+o,_=n+1,u=new C,m=new C;for(let v=0;v<=g;v++){let S=0,M=0,T=0,w=0;if(v<=i){const D=v/i,P=D*Math.PI/2;M=-h-t*Math.cos(P),T=t*Math.sin(P),w=-t*Math.cos(P),S=D*p}else if(v<=i+o){const D=(v-i)/o;M=-h+D*e,T=t,w=0,S=p+D*d}else{const D=(v-i-o)/i,P=D*Math.PI/2;M=h+t*Math.sin(P),T=t*Math.cos(P),w=t*Math.sin(P),S=p+d+D*p}const x=Math.max(0,Math.min(1,S/f));let E=0;v===0?E=.5/n:v===g&&(E=-.5/n);for(let D=0;D<=n;D++){const P=D/n,U=P*Math.PI*2,O=Math.sin(U),X=Math.cos(U);m.x=-T*X,m.y=M,m.z=T*O,r.push(m.x,m.y,m.z),u.set(-T*X,w,T*O),u.normalize(),c.push(u.x,u.y,u.z),l.push(P+E,x)}if(v>0){const D=(v-1)*_;for(let P=0;P<n;P++){const U=D+P,O=D+P+1,X=v*_+P,N=v*_+P+1;a.push(U,O,X),a.push(O,N,X)}}}this.setIndex(a),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tr(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class $n extends De{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const o=[],a=[],r=[],c=[],l=new C,h=new ut;a.push(0,0,0),r.push(0,0,1),c.push(.5,.5);for(let p=0,d=3;p<=e;p++,d+=3){const f=i+p/e*n;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),r.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let p=1;p<=e;p++)o.push(p,p+1,0);this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(r,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $n(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Lt extends De{constructor(t=1,e=1,i=1,n=32,o=1,a=!1,r=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:c};const l=this;n=Math.floor(n),o=Math.floor(o);const h=[],p=[],d=[],f=[];let g=0;const _=[],u=i/2;let m=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ue(p,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(f,2));function v(){const M=new C,T=new C;let w=0;const x=(e-t)/i;for(let E=0;E<=o;E++){const D=[],P=E/o,U=P*(e-t)+t;for(let O=0;O<=n;O++){const X=O/n,N=X*c+r,q=Math.sin(N),J=Math.cos(N);T.x=U*q,T.y=-P*i+u,T.z=U*J,p.push(T.x,T.y,T.z),M.set(q,x,J).normalize(),d.push(M.x,M.y,M.z),f.push(X,1-P),D.push(g++)}_.push(D)}for(let E=0;E<n;E++)for(let D=0;D<o;D++){const P=_[D][E],U=_[D+1][E],O=_[D+1][E+1],X=_[D][E+1];(t>0||D!==0)&&(h.push(P,U,X),w+=3),(e>0||D!==o-1)&&(h.push(U,O,X),w+=3)}l.addGroup(m,w,0),m+=w}function S(M){const T=g,w=new ut,x=new C;let E=0;const D=M===!0?t:e,P=M===!0?1:-1;for(let O=1;O<=n;O++)p.push(0,u*P,0),d.push(0,P,0),f.push(.5,.5),g++;const U=g;for(let O=0;O<=n;O++){const N=O/n*c+r,q=Math.cos(N),J=Math.sin(N);x.x=D*J,x.y=u*P,x.z=D*q,p.push(x.x,x.y,x.z),d.push(0,P,0),w.x=q*.5+.5,w.y=J*.5*P+.5,f.push(w.x,w.y),g++}for(let O=0;O<n;O++){const X=T+O,N=U+O;M===!0?h.push(N,N+1,X):h.push(N+1,N,X),E+=3}l.addGroup(m,E,M===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _n extends Lt{constructor(t=1,e=1,i=32,n=1,o=!1,a=0,r=Math.PI*2){super(0,t,e,i,n,o,a,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(t){return new _n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ro extends De{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const o=[],a=[];r(n),l(i),h(),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(o.slice(),3)),this.setAttribute("uv",new ue(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function r(v){const S=new C,M=new C,T=new C;for(let w=0;w<e.length;w+=3)f(e[w+0],S),f(e[w+1],M),f(e[w+2],T),c(S,M,T,v)}function c(v,S,M,T){const w=T+1,x=[];for(let E=0;E<=w;E++){x[E]=[];const D=v.clone().lerp(M,E/w),P=S.clone().lerp(M,E/w),U=w-E;for(let O=0;O<=U;O++)O===0&&E===w?x[E][O]=D:x[E][O]=D.clone().lerp(P,O/U)}for(let E=0;E<w;E++)for(let D=0;D<2*(w-E)-1;D++){const P=Math.floor(D/2);D%2===0?(d(x[E][P+1]),d(x[E+1][P]),d(x[E][P])):(d(x[E][P+1]),d(x[E+1][P+1]),d(x[E+1][P]))}}function l(v){const S=new C;for(let M=0;M<o.length;M+=3)S.x=o[M+0],S.y=o[M+1],S.z=o[M+2],S.normalize().multiplyScalar(v),o[M+0]=S.x,o[M+1]=S.y,o[M+2]=S.z}function h(){const v=new C;for(let S=0;S<o.length;S+=3){v.x=o[S+0],v.y=o[S+1],v.z=o[S+2];const M=u(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;a.push(M,1-T)}g(),p()}function p(){for(let v=0;v<a.length;v+=6){const S=a[v+0],M=a[v+2],T=a[v+4],w=Math.max(S,M,T),x=Math.min(S,M,T);w>.9&&x<.1&&(S<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function d(v){o.push(v.x,v.y,v.z)}function f(v,S){const M=v*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function g(){const v=new C,S=new C,M=new C,T=new C,w=new ut,x=new ut,E=new ut;for(let D=0,P=0;D<o.length;D+=9,P+=6){v.set(o[D+0],o[D+1],o[D+2]),S.set(o[D+3],o[D+4],o[D+5]),M.set(o[D+6],o[D+7],o[D+8]),w.set(a[P+0],a[P+1]),x.set(a[P+2],a[P+3]),E.set(a[P+4],a[P+5]),T.copy(v).add(S).add(M).divideScalar(3);const U=u(T);_(w,P+0,v,U),_(x,P+2,S,U),_(E,P+4,M,U)}}function _(v,S,M,T){T<0&&v.x===1&&(a[S]=v.x-1),M.x===0&&M.z===0&&(a[S]=T/2/Math.PI+.5)}function u(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ro(t.vertices,t.indices,t.radius,t.detail)}}class kd{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),o=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),o+=i.distanceTo(n),e.push(o),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let n=0;const o=i.length;let a;e?a=e:a=t*i[o-1];let r=0,c=o-1,l;for(;r<=c;)if(n=Math.floor(r+(c-r)/2),l=i[n]-a,l<0)r=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===a)return n/(o-1);const h=i[n],d=i[n+1]-h,f=(a-h)/d;return(n+f)/(o-1)}getTangent(t,e){let n=t-1e-4,o=t+1e-4;n<0&&(n=0),o>1&&(o=1);const a=this.getPoint(n),r=this.getPoint(o),c=e||(a.isVector2?new ut:new C);return c.copy(r).sub(a).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new C,n=[],o=[],a=[],r=new C,c=new Se;for(let f=0;f<=t;f++){const g=f/t;n[f]=this.getTangentAt(g,new C)}o[0]=new C,a[0]=new C;let l=Number.MAX_VALUE;const h=Math.abs(n[0].x),p=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),p<=l&&(l=p,i.set(0,1,0)),d<=l&&i.set(0,0,1),r.crossVectors(n[0],i).normalize(),o[0].crossVectors(n[0],r),a[0].crossVectors(n[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),a[f]=a[f-1].clone(),r.crossVectors(n[f-1],n[f]),r.length()>Number.EPSILON){r.normalize();const g=Math.acos(le(n[f-1].dot(n[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(r,g))}a[f].crossVectors(n[f],o[f])}if(e===!0){let f=Math.acos(le(o[0].dot(o[t]),-1,1));f/=t,n[0].dot(r.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(n[g],f*g)),a[g].crossVectors(n[g],o[g])}return{tangents:n,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}function Ar(){let s=0,t=0,e=0,i=0;function n(o,a,r,c){s=o,t=r,e=-3*o+3*a-2*r-c,i=2*o-2*a+r+c}return{initCatmullRom:function(o,a,r,c,l){n(a,r,l*(r-o),l*(c-a))},initNonuniformCatmullRom:function(o,a,r,c,l,h,p){let d=(a-o)/l-(r-o)/(l+h)+(r-a)/h,f=(r-a)/h-(c-a)/(h+p)+(c-r)/p;d*=h,f*=h,n(a,r,d,f)},calc:function(o){const a=o*o,r=a*o;return s+t*o+e*a+i*r}}}const xl=new C,Ml=new C,la=new Ar,ca=new Ar,ha=new Ar;class Od extends kd{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new C){const i=e,n=this.points,o=n.length,a=(o-(this.closed?0:1))*t;let r=Math.floor(a),c=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:c===0&&r===o-1&&(r=o-2,c=1);let l,h;this.closed||r>0?l=n[(r-1)%o]:(Ml.subVectors(n[0],n[1]).add(n[0]),l=Ml);const p=n[r%o],d=n[(r+1)%o];if(this.closed||r+2<o?h=n[(r+2)%o]:(xl.subVectors(n[o-1],n[o-2]).add(n[o-1]),h=xl),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(p),f),_=Math.pow(p.distanceToSquared(d),f),u=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),u<1e-4&&(u=_),la.initNonuniformCatmullRom(l.x,p.x,d.x,h.x,g,_,u),ca.initNonuniformCatmullRom(l.y,p.y,d.y,h.y,g,_,u),ha.initNonuniformCatmullRom(l.z,p.z,d.z,h.z,g,_,u)}else this.curveType==="catmullrom"&&(la.initCatmullRom(l.x,p.x,d.x,h.x,this.tension),ca.initCatmullRom(l.y,p.y,d.y,h.y,this.tension),ha.initCatmullRom(l.z,p.z,d.z,h.z,this.tension));return i.set(la.calc(c),ca.calc(c),ha.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new C().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class us extends Ro{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new us(t.radius,t.detail)}}class Gn extends De{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=le(n,0,Math.PI*2);const o=[],a=[],r=[],c=[],l=[],h=1/e,p=new C,d=new ut,f=new C,g=new C,_=new C;let u=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:u=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-u,f.z=m*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:u=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-u,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let v=0;v<=e;v++){const S=i+v*h*n,M=Math.sin(S),T=Math.cos(S);for(let w=0;w<=t.length-1;w++){p.x=t[w].x*M,p.y=t[w].y,p.z=t[w].x*T,a.push(p.x,p.y,p.z),d.x=v/e,d.y=w/(t.length-1),r.push(d.x,d.y);const x=c[3*w+0]*M,E=c[3*w+1],D=c[3*w+0]*T;l.push(x,E,D)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){const M=S+v*t.length,T=M,w=M+t.length,x=M+t.length+1,E=M+1;o.push(T,w,E),o.push(x,E,w)}this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("uv",new ue(r,2)),this.setAttribute("normal",new ue(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.points,t.segments,t.phiStart,t.phiLength)}}class Cr extends Ro{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Cr(t.radius,t.detail)}}class $t extends De{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const o=t/2,a=e/2,r=Math.floor(i),c=Math.floor(n),l=r+1,h=c+1,p=t/r,d=e/c,f=[],g=[],_=[],u=[];for(let m=0;m<h;m++){const v=m*d-a;for(let S=0;S<l;S++){const M=S*p-o;g.push(M,-v,0),_.push(0,0,1),u.push(S/r),u.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<r;v++){const S=v+l*m,M=v+l*(m+1),T=v+1+l*(m+1),w=v+1+l*m;f.push(S,M,w),f.push(M,T,w)}this.setIndex(f),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(_,3)),this.setAttribute("uv",new ue(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $t(t.width,t.height,t.widthSegments,t.heightSegments)}}class vn extends De{constructor(t=.5,e=1,i=32,n=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:o,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);const r=[],c=[],l=[],h=[];let p=t;const d=(e-t)/n,f=new C,g=new ut;for(let _=0;_<=n;_++){for(let u=0;u<=i;u++){const m=o+u/i*a;f.x=p*Math.cos(m),f.y=p*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}p+=d}for(let _=0;_<n;_++){const u=_*(i+1);for(let m=0;m<i;m++){const v=m+u,S=v,M=v+i+1,T=v+i+2,w=v+1;r.push(S,M,w),r.push(M,T,w)}}this.setIndex(r),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class re extends De{constructor(t=1,e=32,i=16,n=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:o,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(a+r,Math.PI);let l=0;const h=[],p=new C,d=new C,f=[],g=[],_=[],u=[];for(let m=0;m<=i;m++){const v=[],S=m/i,M=a+S*r,T=t*Math.cos(M),w=Math.sqrt(t*t-T*T);let x=0;m===0&&a===0?x=.5/e:m===i&&c===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){const D=E/e,P=n+D*o;p.x=-w*Math.cos(P),p.y=T,p.z=w*Math.sin(P),g.push(p.x,p.y,p.z),d.copy(p).normalize(),_.push(d.x,d.y,d.z),u.push(D+x,1-S),v.push(l++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){const S=h[m][v+1],M=h[m][v],T=h[m+1][v],w=h[m+1][v+1];(m!==0||a>0)&&f.push(S,M,w),(m!==i-1||c<Math.PI)&&f.push(M,T,w)}this.setIndex(f),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(_,3)),this.setAttribute("uv",new ue(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new re(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class si extends De{constructor(t=1,e=.4,i=12,n=48,o=Math.PI*2,a=0,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:o,thetaStart:a,thetaLength:r},i=Math.floor(i),n=Math.floor(n);const c=[],l=[],h=[],p=[],d=new C,f=new C,g=new C;for(let _=0;_<=i;_++){const u=a+_/i*r;for(let m=0;m<=n;m++){const v=m/n*o;f.x=(t+e*Math.cos(u))*Math.cos(v),f.y=(t+e*Math.cos(u))*Math.sin(v),f.z=e*Math.sin(u),l.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),p.push(m/n),p.push(_/i)}}for(let _=1;_<=i;_++)for(let u=1;u<=n;u++){const m=(n+1)*_+u-1,v=(n+1)*(_-1)+u-1,S=(n+1)*(_-1)+u,M=(n+1)*_+u;c.push(m,v,M),c.push(v,S,M)}this.setIndex(c),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Kn(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];if(bl(n))n.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(bl(n[0])){const o=[];for(let a=0,r=n.length;a<r;a++)o[a]=n[a].clone();t[e][i]=o}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ni(s){const t={};for(let e=0;e<s.length;e++){const i=Kn(s[e]);for(const n in i)t[n]=i[n]}return t}function bl(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Bd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Hc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const zd={clone:Kn,merge:ni};var Gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qi extends cn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gd,this.fragmentShader=Hd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Kn(t.uniforms),this.uniformsGroups=Bd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Wt().setHex(n.value);break;case"v2":this.uniforms[i].value=new ut().fromArray(n.value);break;case"v3":this.uniforms[i].value=new C().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Ce().fromArray(n.value);break;case"m3":this.uniforms[i].value=new jt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Se().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Vd extends qi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class qe extends cn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wn extends cn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Wt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class Wd extends cn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Xd extends cn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Rr extends ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class qd extends Rr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const da=new Se,yl=new C,Sl=new C;class Vc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;yl.setFromMatrixPosition(t.matrixWorld),e.position.copy(yl),Sl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){da.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(da,t.coordinateSystem,t.reversedDepth);const o=this._frameExtents,a=n?n.z/o.x:1,r=n?n.w/o.y:1,c=n?n.x/o.x:0,l=n?n.y/o.y:0;t.coordinateSystem===_s||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*r,0,.5*r+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*r,0,.5*r+l,0,0,.5,.5,0,0,0,1),e.multiply(da)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const $s=new C,Ks=new Zn,wi=new C;class Wc extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose($s,Ks,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($s,Ks,wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose($s,Ks,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($s,Ks,wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const tn=new C,wl=new ut,El=new ut;class pi extends Wc{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(hs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){tn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(tn.x,tn.y).multiplyScalar(-t/tn.z),tn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(tn.x,tn.y).multiplyScalar(-t/tn.z)}getViewSize(t,e){return this.getViewBounds(t,wl,El),e.subVectors(El,wl)}setViewOffset(t,e,i,n,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(hs*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,o=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;o+=a.offsetX*n/c,e-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}const r=this.filmOffset;r!==0&&(o+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Yd extends Vc{constructor(){super(new pi(90,1,.5,500)),this.isPointLightShadow=!0}}class So extends Rr{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Yd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Xc extends Wc{constructor(t=-1,e=1,i=1,n=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let o=i-t,a=i+t,r=n+e,c=n-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,a=o+l*this.view.width,r-=h*this.view.offsetY,c=r-h*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class $d extends Vc{constructor(){super(new Xc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Kd extends Rr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new $d}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Un=-90,Fn=1;class ar extends ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new pi(Un,Fn,t,e);n.layers=this.layers,this.add(n);const o=new pi(Un,Fn,t,e);o.layers=this.layers,this.add(o);const a=new pi(Un,Fn,t,e);a.layers=this.layers,this.add(a);const r=new pi(Un,Fn,t,e);r.layers=this.layers,this.add(r);const c=new pi(Un,Fn,t,e);c.layers=this.layers,this.add(c);const l=new pi(Un,Fn,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,o,a,r,c]=e;for(const l of e)this.remove(l);if(t===bi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===_s)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,c,l,h]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let u=!1;t.isWebGLRenderer===!0?u=t.state.buffers.depth.getReversed():u=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,n),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,3,n),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,n),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,n),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Zd extends pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const Tl=new Se;class Jd{constructor(t,e,i=0,n=1/0){this.ray=new wr(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ge("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tl),this}intersectObject(t,e=!0,i=[]){return rr(t,this,i,e),i.sort(Al),i}intersectObjects(t,e=!0,i=[]){for(let n=0,o=t.length;n<o;n++)rr(t[n],this,i,e);return i.sort(Al),i}}function Al(s,t){return s.distance-t.distance}function rr(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const o=s.children;for(let a=0,r=o.length;a<r;a++)rr(o[a],t,e,!0)}}class Qd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Yt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Cl(s,t,e,i){const n=jd(i);switch(e){case Sc:return s*t;case pr:return s*t/n.components*n.byteLength;case mr:return s*t/n.components*n.byteLength;case xn:return s*t*2/n.components*n.byteLength;case gr:return s*t*2/n.components*n.byteLength;case wc:return s*t*3/n.components*n.byteLength;case Ci:return s*t*4/n.components*n.byteLength;case _r:return s*t*4/n.components*n.byteLength;case ro:case lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case co:case ho:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ra:case La:return Math.max(s,16)*Math.max(t,8)/4;case Ca:case Pa:return Math.max(s,8)*Math.max(t,8)/2;case Ia:case Da:case Ua:case Fa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Na:case mo:case ka:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case za:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Va:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case qa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case $a:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ka:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Za:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Qa:case ja:case tr:return Math.ceil(s/4)*Math.ceil(t/4)*16;case er:case ir:return Math.ceil(s/4)*Math.ceil(t/4)*8;case go:case nr:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jd(s){switch(s){case hi:case xc:return{byteLength:1,components:1};case gs:case Mc:case Ii:return{byteLength:2,components:1};case ur:case fr:return{byteLength:2,components:4};case Li:case dr:case Ai:return{byteLength:4,components:1};case bc:case yc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cr}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cr);function qc(){let s=null,t=!1,e=null,i=null;function n(o,a){i=s.requestAnimationFrame(n),e(o,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function tu(s){const t=new WeakMap;function e(r,c){const l=r.array,h=r.usage,p=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),r.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)r.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:r.version,size:p}}function i(r,c,l){const h=c.array,p=c.updateRanges;if(s.bindBuffer(l,r),p.length===0)s.bufferSubData(l,0,h);else{p.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<p.length;f++){const g=p[d],_=p[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,p[d]=_)}p.length=d+1;for(let f=0,g=p.length;f<g;f++){const _=p[f];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const c=t.get(r);c&&(s.deleteBuffer(c.buffer),t.delete(r))}function a(r,c){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const l=t.get(r);if(l===void 0)t.set(r,e(r,c));else if(l.version<r.version){if(l.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,r,c),l.version=r.version}}return{get:n,remove:o,update:a}}var eu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,iu=`#ifdef USE_ALPHAHASH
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
#endif`,nu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,su=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ou=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,au=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ru=`#ifdef USE_AOMAP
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
#endif`,lu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cu=`#ifdef USE_BATCHING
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
#endif`,hu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,du=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pu=`#ifdef USE_IRIDESCENCE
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
#endif`,mu=`#ifdef USE_BUMPMAP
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
#endif`,gu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Su=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wu=`#define PI 3.141592653589793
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
} // validated`,Eu=`vec3 transformedNormal = objectNormal;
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
#endif`,Tu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Au=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ru=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Iu=`#ifdef USE_ENVMAP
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
#endif`,Du=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nu=`#ifdef USE_ENVMAP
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
#endif`,Uu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fu=`#ifdef USE_ENVMAP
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
#endif`,ku=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ou=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gu=`#ifdef USE_GRADIENTMAP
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
}`,Hu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qu=`#ifdef USE_ENVMAP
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
#endif`,Yu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$u=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ku=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ju=`PhysicalMaterial material;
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
#endif`,Qu=`uniform sampler2D dfgLUT;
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
}`,ju=`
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
#endif`,tf=`#if defined( RE_IndirectDiffuse )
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
#endif`,ef=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,of=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,af=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,df=`#if defined( USE_POINTS_UV )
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
#endif`,uf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ff=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mf=`#if defined( USE_MORPHCOLORS )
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
#endif`,gf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_f=`#ifdef USE_MORPHTARGETS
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
#endif`,vf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wf=`#ifdef USE_NORMALMAP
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
#endif`,Ef=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Af=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,If=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Df=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ff=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Of=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zf=`float getShadowMask() {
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
}`,Gf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hf=`#ifdef USE_SKINNING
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
#endif`,Vf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wf=`#ifdef USE_SKINNING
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
#endif`,Xf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$f=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kf=`#ifdef USE_TRANSMISSION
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
#endif`,Zf=`#ifdef USE_TRANSMISSION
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
#endif`,Jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ep=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ip=`uniform sampler2D t2D;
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
}`,np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sp=`uniform float backgroundBlurriness;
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
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ap=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rp=`#include <common>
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
}`,lp=`#if DEPTH_PACKING == 3200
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
}`,cp=`#define DISTANCE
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
}`,hp=`#define DISTANCE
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,up=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`uniform float scale;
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
}`,pp=`uniform vec3 diffuse;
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
}`,mp=`#include <common>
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
}`,gp=`uniform vec3 diffuse;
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
}`,_p=`#define LAMBERT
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
}`,vp=`#define LAMBERT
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
}`,xp=`#define MATCAP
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
}`,Mp=`#define MATCAP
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
}`,bp=`#define NORMAL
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
}`,yp=`#define NORMAL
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
}`,Sp=`#define PHONG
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
}`,wp=`#define PHONG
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
}`,Ep=`#define STANDARD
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
}`,Tp=`#define STANDARD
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
}`,Ap=`#define TOON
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
}`,Cp=`#define TOON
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
}`,Rp=`uniform float size;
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Lp=`#include <common>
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
}`,Ip=`uniform vec3 color;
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
}`,Dp=`uniform float rotation;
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
}`,Np=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:eu,alphahash_pars_fragment:iu,alphamap_fragment:nu,alphamap_pars_fragment:su,alphatest_fragment:ou,alphatest_pars_fragment:au,aomap_fragment:ru,aomap_pars_fragment:lu,batching_pars_vertex:cu,batching_vertex:hu,begin_vertex:du,beginnormal_vertex:uu,bsdfs:fu,iridescence_fragment:pu,bumpmap_pars_fragment:mu,clipping_planes_fragment:gu,clipping_planes_pars_fragment:_u,clipping_planes_pars_vertex:vu,clipping_planes_vertex:xu,color_fragment:Mu,color_pars_fragment:bu,color_pars_vertex:yu,color_vertex:Su,common:wu,defaultnormal_vertex:Eu,displacementmap_pars_vertex:Tu,displacementmap_vertex:Au,emissivemap_fragment:Cu,emissivemap_pars_fragment:Ru,colorspace_fragment:Pu,colorspace_pars_fragment:Lu,envmap_fragment:Iu,envmap_common_pars_fragment:Du,envmap_pars_fragment:Nu,envmap_pars_vertex:Uu,envmap_physical_pars_fragment:qu,envmap_vertex:Fu,fog_vertex:ku,fog_pars_vertex:Ou,fog_fragment:Bu,fog_pars_fragment:zu,gradientmap_pars_fragment:Gu,lightmap_pars_fragment:Hu,lights_lambert_fragment:Vu,lights_lambert_pars_fragment:Wu,lights_pars_begin:Xu,lights_toon_fragment:Yu,lights_toon_pars_fragment:$u,lights_phong_fragment:Ku,lights_phong_pars_fragment:Zu,lights_physical_fragment:Ju,lights_physical_pars_fragment:Qu,lights_fragment_begin:ju,lights_fragment_maps:tf,lights_fragment_end:ef,lightprobes_pars_fragment:nf,logdepthbuf_fragment:sf,logdepthbuf_pars_fragment:of,logdepthbuf_pars_vertex:af,logdepthbuf_vertex:rf,map_fragment:lf,map_pars_fragment:cf,map_particle_fragment:hf,map_particle_pars_fragment:df,metalnessmap_fragment:uf,metalnessmap_pars_fragment:ff,morphinstance_vertex:pf,morphcolor_vertex:mf,morphnormal_vertex:gf,morphtarget_pars_vertex:_f,morphtarget_vertex:vf,normal_fragment_begin:xf,normal_fragment_maps:Mf,normal_pars_fragment:bf,normal_pars_vertex:yf,normal_vertex:Sf,normalmap_pars_fragment:wf,clearcoat_normal_fragment_begin:Ef,clearcoat_normal_fragment_maps:Tf,clearcoat_pars_fragment:Af,iridescence_pars_fragment:Cf,opaque_fragment:Rf,packing:Pf,premultiplied_alpha_fragment:Lf,project_vertex:If,dithering_fragment:Df,dithering_pars_fragment:Nf,roughnessmap_fragment:Uf,roughnessmap_pars_fragment:Ff,shadowmap_pars_fragment:kf,shadowmap_pars_vertex:Of,shadowmap_vertex:Bf,shadowmask_pars_fragment:zf,skinbase_vertex:Gf,skinning_pars_vertex:Hf,skinning_vertex:Vf,skinnormal_vertex:Wf,specularmap_fragment:Xf,specularmap_pars_fragment:qf,tonemapping_fragment:Yf,tonemapping_pars_fragment:$f,transmission_fragment:Kf,transmission_pars_fragment:Zf,uv_pars_fragment:Jf,uv_pars_vertex:Qf,uv_vertex:jf,worldpos_vertex:tp,background_vert:ep,background_frag:ip,backgroundCube_vert:np,backgroundCube_frag:sp,cube_vert:op,cube_frag:ap,depth_vert:rp,depth_frag:lp,distance_vert:cp,distance_frag:hp,equirect_vert:dp,equirect_frag:up,linedashed_vert:fp,linedashed_frag:pp,meshbasic_vert:mp,meshbasic_frag:gp,meshlambert_vert:_p,meshlambert_frag:vp,meshmatcap_vert:xp,meshmatcap_frag:Mp,meshnormal_vert:bp,meshnormal_frag:yp,meshphong_vert:Sp,meshphong_frag:wp,meshphysical_vert:Ep,meshphysical_frag:Tp,meshtoon_vert:Ap,meshtoon_frag:Cp,points_vert:Rp,points_frag:Pp,shadow_vert:Lp,shadow_frag:Ip,sprite_vert:Dp,sprite_frag:Np},Rt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Ti={basic:{uniforms:ni([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:ni([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:ni([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:ni([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:ni([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:ni([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:ni([Rt.points,Rt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:ni([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:ni([Rt.common,Rt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:ni([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:ni([Rt.sprite,Rt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:ni([Rt.common,Rt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:ni([Rt.lights,Rt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Ti.physical={uniforms:ni([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};const Zs={r:0,b:0,g:0},Up=new Se,Yc=new jt;Yc.set(-1,0,0,0,1,0,0,0,1);function Fp(s,t,e,i,n,o){const a=new Wt(0);let r=n===!0?0:1,c,l,h=null,p=0,d=null;function f(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){const M=v.backgroundBlurriness>0;S=t.get(S,M)}return S}function g(v){let S=!1;const M=f(v);M===null?u(a,r):M&&M.isColor&&(u(M,1),S=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(v,S){const M=f(S);M&&M.isCubeTexture?(l===void 0&&(l=new I(new dt(1,1,1),new qi({name:"BackgroundCubeMaterial",uniforms:Kn(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Up.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Yc),l.material.toneMapped=de.getTransfer(M.colorSpace)!==Me,(h!==M||p!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,p=M.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new I(new $t(2,2),new qi({name:"BackgroundMaterial",uniforms:Kn(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=de.getTransfer(M.colorSpace)!==Me,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||p!==M.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,p=M.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function u(v,S){v.getRGB(Zs,Hc(s)),e.buffers.color.setClear(Zs.r,Zs.g,Zs.b,S,o)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),r=S,u(a,r)},getClearAlpha:function(){return r},setClearAlpha:function(v){r=v,u(a,r)},render:g,addToRenderList:_,dispose:m}}function kp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null);let o=n,a=!1;function r(U,O,X,N,q){let J=!1;const H=p(U,N,X,O);o!==H&&(o=H,l(o.object)),J=f(U,N,X,q),J&&g(U,N,X,q),q!==null&&t.update(q,s.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,M(U,O,X,N),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return s.createVertexArray()}function l(U){return s.bindVertexArray(U)}function h(U){return s.deleteVertexArray(U)}function p(U,O,X,N){const q=N.wireframe===!0;let J=i[O.id];J===void 0&&(J={},i[O.id]=J);const H=U.isInstancedMesh===!0?U.id:0;let lt=J[H];lt===void 0&&(lt={},J[H]=lt);let K=lt[X.id];K===void 0&&(K={},lt[X.id]=K);let ot=K[q];return ot===void 0&&(ot=d(c()),K[q]=ot),ot}function d(U){const O=[],X=[],N=[];for(let q=0;q<e;q++)O[q]=0,X[q]=0,N[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:X,attributeDivisors:N,object:U,attributes:{},index:null}}function f(U,O,X,N){const q=o.attributes,J=O.attributes;let H=0;const lt=X.getAttributes();for(const K in lt)if(lt[K].location>=0){const at=q[K];let Nt=J[K];if(Nt===void 0&&(K==="instanceMatrix"&&U.instanceMatrix&&(Nt=U.instanceMatrix),K==="instanceColor"&&U.instanceColor&&(Nt=U.instanceColor)),at===void 0||at.attribute!==Nt||Nt&&at.data!==Nt.data)return!0;H++}return o.attributesNum!==H||o.index!==N}function g(U,O,X,N){const q={},J=O.attributes;let H=0;const lt=X.getAttributes();for(const K in lt)if(lt[K].location>=0){let at=J[K];at===void 0&&(K==="instanceMatrix"&&U.instanceMatrix&&(at=U.instanceMatrix),K==="instanceColor"&&U.instanceColor&&(at=U.instanceColor));const Nt={};Nt.attribute=at,at&&at.data&&(Nt.data=at.data),q[K]=Nt,H++}o.attributes=q,o.attributesNum=H,o.index=N}function _(){const U=o.newAttributes;for(let O=0,X=U.length;O<X;O++)U[O]=0}function u(U){m(U,0)}function m(U,O){const X=o.newAttributes,N=o.enabledAttributes,q=o.attributeDivisors;X[U]=1,N[U]===0&&(s.enableVertexAttribArray(U),N[U]=1),q[U]!==O&&(s.vertexAttribDivisor(U,O),q[U]=O)}function v(){const U=o.newAttributes,O=o.enabledAttributes;for(let X=0,N=O.length;X<N;X++)O[X]!==U[X]&&(s.disableVertexAttribArray(X),O[X]=0)}function S(U,O,X,N,q,J,H){H===!0?s.vertexAttribIPointer(U,O,X,q,J):s.vertexAttribPointer(U,O,X,N,q,J)}function M(U,O,X,N){_();const q=N.attributes,J=X.getAttributes(),H=O.defaultAttributeValues;for(const lt in J){const K=J[lt];if(K.location>=0){let ot=q[lt];if(ot===void 0&&(lt==="instanceMatrix"&&U.instanceMatrix&&(ot=U.instanceMatrix),lt==="instanceColor"&&U.instanceColor&&(ot=U.instanceColor)),ot!==void 0){const at=ot.normalized,Nt=ot.itemSize,Kt=t.get(ot);if(Kt===void 0)continue;const j=Kt.buffer,Tt=Kt.type,It=Kt.bytesPerElement,R=Tt===s.INT||Tt===s.UNSIGNED_INT||ot.gpuType===dr;if(ot.isInterleavedBufferAttribute){const F=ot.data,B=F.isInterleavedBuffer===!0?F.stride:F.itemSize,rt=ot.offset;if(F.isInstancedInterleavedBuffer||F.isInstancedBufferAttribute){for(let et=0;et<K.locationSize;et++)m(K.location+et,F.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let et=0;et<K.locationSize;et++)u(K.location+et);s.bindBuffer(s.ARRAY_BUFFER,j);for(let et=0;et<K.locationSize;et++)S(K.location+et,Nt/K.locationSize,Tt,at,B*It,(rt+Nt/K.locationSize*et)*It,R)}else{if(ot.isInstancedBufferAttribute){for(let F=0;F<K.locationSize;F++)m(K.location+F,ot.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let F=0;F<K.locationSize;F++)u(K.location+F);s.bindBuffer(s.ARRAY_BUFFER,j);for(let F=0;F<K.locationSize;F++)S(K.location+F,Nt/K.locationSize,Tt,at,Nt*It,Nt/K.locationSize*F*It,R)}}else if(H!==void 0){const at=H[lt];if(at!==void 0)switch(at.length){case 2:s.vertexAttrib2fv(K.location,at);break;case 3:s.vertexAttrib3fv(K.location,at);break;case 4:s.vertexAttrib4fv(K.location,at);break;default:s.vertexAttrib1fv(K.location,at)}}}}v()}function T(){D();for(const U in i){const O=i[U];for(const X in O){const N=O[X];for(const q in N){const J=N[q];for(const H in J)h(J[H].object),delete J[H];delete N[q]}}delete i[U]}}function w(U){if(i[U.id]===void 0)return;const O=i[U.id];for(const X in O){const N=O[X];for(const q in N){const J=N[q];for(const H in J)h(J[H].object),delete J[H];delete N[q]}}delete i[U.id]}function x(U){for(const O in i){const X=i[O];for(const N in X){const q=X[N];if(q[U.id]===void 0)continue;const J=q[U.id];for(const H in J)h(J[H].object),delete J[H];delete q[U.id]}}}function E(U){for(const O in i){const X=i[O],N=U.isInstancedMesh===!0?U.id:0,q=X[N];if(q!==void 0){for(const J in q){const H=q[J];for(const lt in H)h(H[lt].object),delete H[lt];delete q[J]}delete X[N],Object.keys(X).length===0&&delete i[O]}}}function D(){P(),a=!0,o!==n&&(o=n,l(o.object))}function P(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:r,reset:D,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:u,disableUnusedAttributes:v}}function Op(s,t,e){let i;function n(c){i=c}function o(c,l){s.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(s.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function r(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,i,1)}this.setMode=n,this.render=o,this.renderInstances=a,this.renderMultiDraw=r}function Bp(s,t,e,i){let n;function o(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==Ci&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(x){const E=x===Ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==hi&&x!==Ai&&!E&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(Yt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),u=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:r,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:u,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:T,samples:w}}function zp(s){const t=this;let e=null,i=0,n=!1,o=!1;const a=new en,r=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){const f=p.length!==0||d||i!==0||n;return n=d,i=p.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(p,d){e=h(p,d,0)},this.setState=function(p,d,f){const g=p.clippingPlanes,_=p.clipIntersection,u=p.clipShadows,m=s.get(p);if(!n||g===null||g.length===0||o&&!u)o?h(null):l();else{const v=o?0:i,S=v*4;let M=m.clippingState||null;c.value=M,M=h(g,d,S,f);for(let T=0;T!==S;++T)M[T]=e[T];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(p,d,f,g){const _=p!==null?p.length:0;let u=null;if(_!==0){if(u=c.value,g!==!0||u===null){const m=f+_*4,v=d.matrixWorldInverse;r.getNormalMatrix(v),(u===null||u.length<m)&&(u=new Float32Array(m));for(let S=0,M=f;S!==_;++S,M+=4)a.copy(p[S]).applyMatrix4(v,r),a.normal.toArray(u,M),u[M+3]=a.constant}c.value=u,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,u}}class Pr extends Ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Bc(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new dt(5,5,5),o=new qi({name:"CubemapFromEquirect",uniforms:Kn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Je,blending:Hn});o.uniforms.tEquirect.value=e;const a=new I(n,o),r=e.minFilter;return e.minFilter===sn&&(e.minFilter=We),new ar(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(o)}}const Rl=256,Gp=3,Hp=20,$c=256,Kc=16,Vp=3,Wp=new C,Xp=new Wt;class wo{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ar(1,10,null),this._boxMesh=new I(new dt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,o={}){const{size:a=256,position:r=Wp}=o,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const p=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(Xp));const u=new ar(i,n,h);return u.position.copy(r),u.update(c,t),c.autoClear=p,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Il(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ll(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rl,Pc(t))}_fromTexture(t,e){t.mapping===Xn||t.mapping===ms?this._setSize(t.image.length===0?Rl:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Pl(t,!1,!1),i=Math.log2(t)-Gp;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Pl(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const n=this._boxMesh,o=this._cubeCamera;n.material=i,o.renderTarget=t,o.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),o.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Xn||t.mapping===ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=Il()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ll()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qp(),this._integrationMaterial=Yp());const e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/Kc);for(let a=0;a<=i;a++){const r=wo.lodToRoughness(a,i);if(a>i-Vp)o.roughness.value=r,this._renderCube(t,a,this._integrationMaterial);else{const c=r>0?Math.log2(e)+.5*Math.log2(6/($c*Math.pow(r,4)))+.5:0;n.roughness.value=r,n.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$p());const i=this._blurMaterial,n=i.uniforms,o=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=o.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(o,0,i)}}function Pl(s,t,e){return new Pr(s,{minFilter:sn,generateMipmaps:t,type:Ii,colorSpace:vo,depthBuffer:e})}function bs(s,t,e){return new qi({name:s,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:Je,blending:Hn,depthTest:!1,depthWrite:!1})}function qp(){return bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$c}u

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
	`)}function Yp(){return bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kc}},`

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
	`)}function $p(){return bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hp}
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
	`)}function Ll(){return bs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Il(){return bs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Kp(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):o(d)}function o(d){if(d&&d.isTexture){const f=d.mapping;if(f===ko||f===Oo)if(t.has(d)){const g=t.get(d).texture;return r(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const _=new Pr(g.height);return _.fromEquirectangularTexture(s,d),t.set(d,_),d.addEventListener("dispose",l),r(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,g=f===ko||f===Oo,_=f===Xn||f===ms;if(g||_){let u=e.get(d);const m=u!==void 0?u.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new wo(s)),u=g?i.fromEquirectangular(d,u):i.fromCubemap(d,u),u.texture.pmremVersion=d.pmremVersion,e.set(d,u),u.texture;if(u!==void 0)return u.texture;{const v=d.image;return g&&v&&v.height>0||_&&v&&c(v)?(i===null&&(i=new wo(s)),u=g?i.fromEquirectangular(d):i.fromCubemap(d),u.texture.pmremVersion=d.pmremVersion,e.set(d,u),d.addEventListener("dispose",h),u.texture):null}}}return d}function r(d,f){return f===ko?d.mapping=Xn:f===Oo&&(d.mapping=ms),d}function c(d){let f=0;const g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function l(d){const f=d.target;f.removeEventListener("dispose",l);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function p(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:p}}function Zp(s){const t={};function e(i){if(t[i]!==void 0)return t[i];const n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&uo("WebGLRenderer: "+i+" extension not supported."),n}}}function Jp(s,t,e,i){const n={},o=new WeakMap,a=new FinalizationRegistry(g=>delete n[g]);function r(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(const u in g.attributes)t.remove(g.attributes[u]);g.removeEventListener("dispose",r),delete n[g.id],a.unregister(g);const _=o.get(g);_&&(t.remove(_),o.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,_){return n[_.id]!==void 0||(_.addEventListener("dispose",r),n[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){const _=g.attributes;for(const u in _)t.update(_[u],s.ARRAY_BUFFER)}function p(g){const _=g.index,u=g.attributes.position;let m=0;if(u===void 0)return;const v=_!==null?_.array.length:u.array.length/3-1,S=u.count>=65535?Nc:Dc,M=new S(Math.ceil(v/3)*6,1),T=M.array;if(_!==null){const x=_.array;m=_.version;for(let E=0,D=0;E<v;E+=3){const P=x[E+0],U=x[E+1],O=x[E+2];T[D++]=P,T[D++]=U,T[D++]=U,T[D++]=O,T[D++]=O,T[D++]=P}}else{m=u.version;for(let x=0,E=0;x<v;x+=3){const D=x+0,P=x+1,U=x+2;T[E++]=D,T[E++]=P,T[E++]=P,T[E++]=U,T[E++]=U,T[E++]=D}}M.version=m;const w=o.get(g);w&&t.remove(w),o.set(g,M)}function d(g){const _=o.get(g);if(_){const u=g.index;u!==null&&_.version<u.version&&p(g)}else p(g);return o.get(g)}function f(){for(const g in n){const _=n[g].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function Qp(s,t,e){let i;function n(p){i=p}let o,a;function r(p){o=p.type,a=p.bytesPerElement}function c(p,d){s.drawElements(i,d,o,p*a),e.update(d,i,1)}function l(p,d,f){f!==0&&(s.drawElementsInstanced(i,d,o,p*a,f),e.update(d,i,f))}function h(p,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,p,0,f);let _=0;for(let u=0;u<f;u++)_+=d[u];e.update(_,i,1)}this.setMode=n,this.setIndex=r,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function jp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,a,r){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=r*(o/3);break;case s.LINES:e.lines+=r*(o/2);break;case s.LINE_STRIP:e.lines+=r*(o-1);break;case s.LINE_LOOP:e.lines+=r*o;break;case s.POINTS:e.points+=r*o;break;default:ge("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function tm(s,t,e){const i=new WeakMap,n=new Ce;function o(a,r,c){const l=a.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,p=h!==void 0?h.length:0;let d=i.get(r);if(d===void 0||d.count!==p){let P=function(){E.dispose(),i.delete(r),r.removeEventListener("dispose",P)};var f=P;d!==void 0&&d.texture.dispose();const g=r.morphAttributes.position!==void 0,_=r.morphAttributes.normal!==void 0,u=r.morphAttributes.color!==void 0,m=r.morphAttributes.position||[],v=r.morphAttributes.normal||[],S=r.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),u===!0&&(M=3);let T=r.attributes.position.count*M,w=1;T>t.maxTextureSize&&(w=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const x=new Float32Array(T*w*4*p),E=new Lc(x,T,w,p);E.type=Ai,E.needsUpdate=!0;const D=M*4;for(let U=0;U<p;U++){const O=m[U],X=v[U],N=S[U],q=T*w*4*U;for(let J=0;J<O.count;J++){const H=J*D;g===!0&&(n.fromBufferAttribute(O,J),x[q+H+0]=n.x,x[q+H+1]=n.y,x[q+H+2]=n.z,x[q+H+3]=0),_===!0&&(n.fromBufferAttribute(X,J),x[q+H+4]=n.x,x[q+H+5]=n.y,x[q+H+6]=n.z,x[q+H+7]=0),u===!0&&(n.fromBufferAttribute(N,J),x[q+H+8]=n.x,x[q+H+9]=n.y,x[q+H+10]=n.z,x[q+H+11]=N.itemSize===4?n.w:1)}}d={count:p,texture:E,size:new ut(T,w)},i.set(r,d),r.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let u=0;u<l.length;u++)g+=l[u];const _=r.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:o}}function em(s,t,e,i,n){let o=new WeakMap;function a(l){const h=n.render.frame,p=l.geometry,d=t.get(l,p);if(o.get(d)!==h&&(t.update(d),o.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),o.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),o.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;o.get(f)!==h&&(f.update(),o.set(f,h))}return d}function r(){o=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:r}}const im={[uc]:"LINEAR_TONE_MAPPING",[fc]:"REINHARD_TONE_MAPPING",[pc]:"CINEON_TONE_MAPPING",[hr]:"ACES_FILMIC_TONE_MAPPING",[gc]:"AGX_TONE_MAPPING",[_c]:"NEUTRAL_TONE_MAPPING",[mc]:"CUSTOM_TONE_MAPPING"};function nm(s,t,e,i,n,o){const a=new Ri(t,e,{type:s,depthBuffer:n,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let r=null,c=null,l=null;const h=new De;h.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ue([0,2,0,0,2,0],2));const p=new Vd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new I(h,p),f=new Xc(-1,1,1,-1,0,1);let g=null,_=null,u=!1,m,v=null,S=[],M=!1;this.setSize=function(T,w){a.setSize(T,w),r!==null&&r.setSize(T,w),c!==null&&c.setSize(T,w);for(let x=0;x<S.length;x++){const E=S[x];E.setSize&&E.setSize(T,w)}},this.setEffects=function(T){S=T,M=S.length>0&&S[0].isRenderPass===!0;const w=a.width,x=a.height;S.length>0&&r===null&&(r=new Ri(w,x,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),c=new Ri(w,x,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));const E=n===!0&&S.some(D=>D.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&l===null&&(l=new Yn(w,x),o===!0&&(l.format=on,l.type=qn)),a.dispose(),a.depthTexture=E?l:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let D=0;D<S.length;D++){const P=S[D];P.setSize&&P.setSize(w,x),E&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(T,w){if(u||T.toneMapping===Hi&&S.length===0)return!1;if(v=w,w!==null){const x=w.width,E=w.height;(a.width!==x||a.height!==E)&&this.setSize(x,E)}return M===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=Hi,!0},this.hasRenderPass=function(){return M},this.end=function(T,w){T.toneMapping=m,u=!0;let x=a,E=r;for(let D=0;D<S.length;D++){const P=S[D];P.enabled!==!1&&(P.render(T,E,x,w),P.needsSwap!==!1&&(x=E,E=E===r?c:r))}if(g!==T.outputColorSpace||_!==T.toneMapping){g=T.outputColorSpace,_=T.toneMapping,p.defines={},de.getTransfer(g)===Me&&(p.defines.SRGB_TRANSFER="");const D=im[_];D&&(p.defines[D]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(v),T.render(d,f),v=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),r!==null&&r.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}const Zc=new Qe,Jc=new Yn(1,1),Qc=new zc(1),jc=new Lc,th=new _d,eh=new Bc,Dl=[],Nl=[],Ul=new Float32Array(16),Fl=new Float32Array(9),kl=new Float32Array(4);function Jn(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let o=Dl[n];if(o===void 0&&(o=new Float32Array(n),Dl[n]=o),t!==0){i.toArray(o,0);for(let a=1,r=0;a!==t;++a)r+=e,s[a].toArray(o,r)}return o}function Oe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Be(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Po(s,t){let e=Nl[t];e===void 0&&(e=new Int32Array(t),Nl[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function sm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2fv(this.addr,t),Be(e,t)}}function am(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;s.uniform3fv(this.addr,t),Be(e,t)}}function rm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4fv(this.addr,t),Be(e,t)}}function lm(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;kl.set(i),s.uniformMatrix2fv(this.addr,!1,kl),Be(e,i)}}function cm(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;Fl.set(i),s.uniformMatrix3fv(this.addr,!1,Fl),Be(e,i)}}function hm(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;Ul.set(i),s.uniformMatrix4fv(this.addr,!1,Ul),Be(e,i)}}function dm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function um(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2iv(this.addr,t),Be(e,t)}}function fm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3iv(this.addr,t),Be(e,t)}}function pm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4iv(this.addr,t),Be(e,t)}}function mm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function gm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2uiv(this.addr,t),Be(e,t)}}function _m(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3uiv(this.addr,t),Be(e,t)}}function vm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4uiv(this.addr,t),Be(e,t)}}function Lo(s){return s.version===0&&(s.compareFunction=Ac,s.needsUpdate=!0),s}function xm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let o;this.type===s.SAMPLER_2D_SHADOW?o=Lo(Jc):o=Zc,e.setTexture2D(t||o,n)}function Mm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||th,n)}function bm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Lo(Qc):o=eh,e.setTextureCube(t||o,n)}function ym(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||jc,n)}function Sm(s){switch(s){case 5126:return sm;case 35664:return om;case 35665:return am;case 35666:return rm;case 35674:return lm;case 35675:return cm;case 35676:return hm;case 5124:case 35670:return dm;case 35667:case 35671:return um;case 35668:case 35672:return fm;case 35669:case 35673:return pm;case 5125:return mm;case 36294:return gm;case 36295:return _m;case 36296:return vm;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return Mm;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return ym}}function wm(s,t){s.uniform1fv(this.addr,t)}function Em(s,t){const e=Jn(t,this.size,2);s.uniform2fv(this.addr,e)}function Tm(s,t){const e=Jn(t,this.size,3);s.uniform3fv(this.addr,e)}function Am(s,t){const e=Jn(t,this.size,4);s.uniform4fv(this.addr,e)}function Cm(s,t){const e=Jn(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Rm(s,t){const e=Jn(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Pm(s,t){const e=Jn(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Lm(s,t){s.uniform1iv(this.addr,t)}function Im(s,t){s.uniform2iv(this.addr,t)}function Dm(s,t){s.uniform3iv(this.addr,t)}function Nm(s,t){s.uniform4iv(this.addr,t)}function Um(s,t){s.uniform1uiv(this.addr,t)}function Fm(s,t){s.uniform2uiv(this.addr,t)}function km(s,t){s.uniform3uiv(this.addr,t)}function Om(s,t){s.uniform4uiv(this.addr,t)}function Bm(s,t,e){const i=this.cache,n=t.length,o=Po(e,n);Oe(i,o)||(s.uniform1iv(this.addr,o),Be(i,o));let a;this.type===s.SAMPLER_2D_SHADOW?a=Lo(Jc):a=Zc;for(let r=0;r!==n;++r)e.setTexture2D(t[r]||a,o[r])}function zm(s,t,e){const i=this.cache,n=t.length,o=Po(e,n);Oe(i,o)||(s.uniform1iv(this.addr,o),Be(i,o));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||th,o[a])}function Gm(s,t,e){const i=this.cache,n=t.length,o=Po(e,n);Oe(i,o)||(s.uniform1iv(this.addr,o),Be(i,o));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Lo(Qc):a=eh;for(let r=0;r!==n;++r)e.setTextureCube(t[r]||a,o[r])}function Hm(s,t,e){const i=this.cache,n=t.length,o=Po(e,n);Oe(i,o)||(s.uniform1iv(this.addr,o),Be(i,o));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||jc,o[a])}function Vm(s){switch(s){case 5126:return wm;case 35664:return Em;case 35665:return Tm;case 35666:return Am;case 35674:return Cm;case 35675:return Rm;case 35676:return Pm;case 5124:case 35670:return Lm;case 35667:case 35671:return Im;case 35668:case 35672:return Dm;case 35669:case 35673:return Nm;case 5125:return Um;case 36294:return Fm;case 36295:return km;case 36296:return Om;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Hm}}class Wm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Sm(e.type)}}class Xm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vm(e.type)}}class qm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let o=0,a=n.length;o!==a;++o){const r=n[o];r.setValue(t,e[r.id],i)}}}const ua=/(\w+)(\])?(\[|\.)?/g;function Ol(s,t){s.seq.push(t),s.map[t.id]=t}function Ym(s,t,e){const i=s.name,n=i.length;for(ua.lastIndex=0;;){const o=ua.exec(i),a=ua.lastIndex;let r=o[1];const c=o[2]==="]",l=o[3];if(c&&(r=r|0),l===void 0||l==="["&&a+2===n){Ol(e,l===void 0?new Wm(r,s,t):new Xm(r,s,t));break}else{let p=e.map[r];p===void 0&&(p=new qm(r),Ol(e,p)),e=p}}}class fo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const r=t.getActiveUniform(e,a),c=t.getUniformLocation(e,r.name);Ym(r,c,this)}const n=[],o=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):o.push(a);n.length>0&&(this.seq=n.concat(o))}setValue(t,e,i,n){const o=this.map[e];o!==void 0&&o.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let o=0,a=e.length;o!==a;++o){const r=e[o],c=i[r.id];c.needsUpdate!==!1&&r.setValue(t,c.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,o=t.length;n!==o;++n){const a=t[n];a.id in e&&i.push(a)}return i}}function Bl(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const $m=37297;let Km=0;function Zm(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=n;a<o;a++){const r=a+1;i.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return i.join(`
`)}const zl=new jt;function Jm(s){de._getMatrix(zl,de.workingColorSpace,s);const t=`mat3( ${zl.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(s)){case xo:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Gl(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),o=(s.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const a=/ERROR: 0:(\d+)/.exec(o);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+o+`

`+Zm(s.getShaderSource(t),r)}else return o}function Qm(s,t){const e=Jm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const jm={[uc]:"Linear",[fc]:"Reinhard",[pc]:"Cineon",[hr]:"ACESFilmic",[gc]:"AgX",[_c]:"Neutral",[mc]:"Custom"};function t0(s,t){const e=jm[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Js=new C;function e0(){de.getLuminanceCoefficients(Js);const s=Js.x.toFixed(4),t=Js.y.toFixed(4),e=Js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rs).join(`
`)}function n0(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function s0(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const o=s.getActiveAttrib(t,n),a=o.name;let r=1;o.type===s.FLOAT_MAT2&&(r=2),o.type===s.FLOAT_MAT3&&(r=3),o.type===s.FLOAT_MAT4&&(r=4),e[a]={type:o.type,location:s.getAttribLocation(t,a),locationSize:r}}return e}function rs(s){return s!==""}function Hl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const o0=/^[ \t]*#include +<([\w\d./]+)>/gm;function lr(s){return s.replace(o0,a0)}function a0(s,t){const e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return lr(e)}const r0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wl(s){return s.replace(r0,l0)}function l0(s,t,e,i){let n="";for(let o=parseInt(t);o<parseInt(e);o++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return n}function Xl(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const c0={[ls]:"SHADOWMAP_TYPE_PCF",[zn]:"SHADOWMAP_TYPE_VSM"};function h0(s){return c0[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const d0={[ms]:"ENVMAP_MODE_REFRACTION"};function u0(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":d0[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const f0={[dc]:"ENVMAP_BLENDING_MULTIPLY",[Fh]:"ENVMAP_BLENDING_MIX",[kh]:"ENVMAP_BLENDING_ADD"};function p0(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":f0[s.combine]||"ENVMAP_BLENDING_NONE"}function m0(s,t,e,i){const n=s.getContext(),o=e.defines;let a=e.vertexShader,r=e.fragmentShader;const c=h0(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=u0(e),p=p0(e),d=i0(e),f=n0(o),g=n.createProgram();let _,u,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(rs).join(`
`),_.length>0&&(_+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(rs).join(`
`),u.length>0&&(u+=`
`)):(_=[Xl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rs).join(`
`),u=[Xl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?ae.tonemapping_pars_fragment:"",e.toneMapping!==Hi?t0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Qm("linearToOutputTexel",e.outputColorSpace),e0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rs).join(`
`)),a=lr(a),a=Hl(a,e),a=Vl(a,e),r=lr(r),r=Hl(r,e),r=Vl(r,e),a=Wl(a),r=Wl(r),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,u=["#define varying in",e.glslVersion===Zr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const v=m+_+a,S=m+u+r,M=Bl(n,n.VERTEX_SHADER,v),T=Bl(n,n.FRAGMENT_SHADER,S);n.attachShader(g,M),n.attachShader(g,T),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function w(P){if(s.debug.checkShaderErrors){const U=n.getProgramInfoLog(g)||"",O=n.getShaderInfoLog(M)||"",X=n.getShaderInfoLog(T)||"",N=U.trim(),q=O.trim(),J=X.trim();let H=!0,lt=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,M,T);else{const K=Gl(n,M,"vertex"),ot=Gl(n,T,"fragment");ge("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+K+`
`+ot)}else N!==""?Yt("WebGLProgram: Program Info Log:",N):(q===""||J==="")&&(lt=!1);lt&&(P.diagnostics={runnable:H,programLog:N,vertexShader:{log:q,prefix:_},fragmentShader:{log:J,prefix:u}})}n.deleteShader(M),n.deleteShader(T),x=new fo(n,g),E=s0(n,g)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=n.getProgramParameter(g,$m)),D},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Km++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}let g0=0;class _0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new v0(t),e.set(t,i)),i}}class v0{constructor(t){this.id=g0++,this.code=t,this.usedTimes=0}}function x0(s){return s===xn||s===mo||s===go}function M0(s,t,e,i,n,o){const a=new yr,r=new _0,c=new Set,l=[],h=new Map,p=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,E,D,P,U,O){const X=P.fog,N=U.geometry,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||q,J),lt=d[x.type];let K=i.precision;x.precision!==null&&(K=i.getMaxPrecision(x.precision),K!==x.precision&&Yt("WebGLProgram.getParameters:",x.precision,"not supported, using",K,"instead."));const ot=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,at=ot!==void 0?ot.length:0;let Nt=0;N.morphAttributes.position!==void 0&&(Nt=1),N.morphAttributes.normal!==void 0&&(Nt=2),N.morphAttributes.color!==void 0&&(Nt=3);let Kt,j,Tt,It;if(lt){const Ct=Ti[lt];Kt=Ct.vertexShader,j=Ct.fragmentShader}else{Kt=x.vertexShader,j=x.fragmentShader;const Ct=r.getVertexShaderStage(x),xe=r.getFragmentShaderStage(x);r.update(x,Ct,xe),Tt=Ct.id,It=xe.id}const R=s.getRenderTarget(),F=s.state.buffers.depth.getReversed(),B=U.isInstancedMesh===!0,rt=U.isBatchedMesh===!0,et=!!x.map,ct=!!x.matcap,Et=!!H,mt=Et&&H.isPMREMTexture===!0,At=!!x.aoMap,Gt=!!x.lightMap,Ot=!!x.bumpMap&&x.wireframe===!1,Ut=!!x.normalMap,fe=!!x.displacementMap,_e=!!x.emissiveMap,je=!!x.metalnessMap,ti=!!x.roughnessMap,di=x.anisotropy>0,z=x.clearcoat>0,ui=x.diffuseRoughness>0,Ee=x.dispersion>0,Te=x.retroreflectivity>0,wt=x.iridescence>0,Ne=x.sheen>0,Xt=x.transmission>0,Zt=di&&!!x.anisotropyMap,A=z&&!!x.clearcoatMap,b=z&&!!x.clearcoatNormalMap,V=z&&!!x.clearcoatRoughnessMap,ht=ui&&!!x.diffuseRoughnessMap,st=wt&&!!x.iridescenceMap,_t=wt&&!!x.iridescenceThicknessMap,yt=Ne&&!!x.sheenColorMap,Q=Ne&&!!x.sheenRoughnessMap,tt=!!x.specularMap,xt=!!x.specularColorMap,L=!!x.specularIntensityMap,it=Xt&&!!x.transmissionMap,Z=Xt&&!!x.thicknessMap,Mt=!!x.gradientMap,gt=!!x.alphaMap,vt=x.alphaTest>0,zt=!!x.alphaHash,oe=!!x.extensions;let pt=Hi;x.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(pt=s.toneMapping);const Ht=mt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ne={shaderID:lt,shaderType:x.type,shaderName:x.name,vertexShader:Kt,fragmentShader:j,defines:x.defines,customVertexShaderID:Tt,customFragmentShaderID:It,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:K,batching:rt,batchingColor:rt&&U._colorsTexture!==null,instancing:B,instancingColor:B&&U.instanceColor!==null,instancingMorph:B&&U.morphTexture!==null,outputColorSpace:R===null?s.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:et,matcap:ct,envMap:Et,envMapMode:Et&&H.mapping,envMapPMREM:mt,envMapMaxLod:mt?Ht.length-1:null,envMapSize:mt?Ht[0].width:null,aoMap:At,lightMap:Gt,bumpMap:Ot,normalMap:Ut,displacementMap:fe,emissiveMap:_e,normalMapObjectSpace:Ut&&x.normalMapType===zh,normalMapTangentSpace:Ut&&x.normalMapType===_o,packedNormalMap:Ut&&x.normalMapType===_o&&x0(x.normalMap.format),metalnessMap:je,roughnessMap:ti,anisotropy:di,anisotropyMap:Zt,clearcoat:z,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:ui,diffuseRoughnessMap:ht,dispersion:Ee,retroreflection:Te,iridescence:wt,iridescenceMap:st,iridescenceThicknessMap:_t,sheen:Ne,sheenColorMap:yt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:xt,specularIntensityMap:L,transmission:Xt,transmissionMap:it,thicknessMap:Z,gradientMap:Mt,opaque:x.transparent===!1&&x.blending===cs&&x.alphaToCoverage===!1,alphaMap:gt,alphaTest:vt,alphaHash:zt,combine:x.combine,mapUv:et&&f(x.map.channel),aoMapUv:At&&f(x.aoMap.channel),lightMapUv:Gt&&f(x.lightMap.channel),bumpMapUv:Ot&&f(x.bumpMap.channel),normalMapUv:Ut&&f(x.normalMap.channel),displacementMapUv:fe&&f(x.displacementMap.channel),emissiveMapUv:_e&&f(x.emissiveMap.channel),metalnessMapUv:je&&f(x.metalnessMap.channel),roughnessMapUv:ti&&f(x.roughnessMap.channel),anisotropyMapUv:Zt&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:tt&&f(x.specularMap.channel),specularColorMapUv:xt&&f(x.specularColorMap.channel),specularIntensityMapUv:L&&f(x.specularIntensityMap.channel),transmissionMapUv:it&&f(x.transmissionMap.channel),thicknessMapUv:Z&&f(x.thicknessMap.channel),alphaMapUv:gt&&f(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ut||di),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!N.attributes.uv&&(et||gt),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&Ut===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:F,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:Nt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:O.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:pt,decodeVideoTexture:et&&x.map.isVideoTexture===!0&&de.getTransfer(x.map.colorSpace)===Me,decodeVideoTextureEmissive:_e&&x.emissiveMap.isVideoTexture===!0&&de.getTransfer(x.emissiveMap.colorSpace)===Me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ie,flipSided:x.side===Je,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:oe&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&x.extensions.multiDraw===!0||rt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ne.vertexUv1s=c.has(1),ne.vertexUv2s=c.has(2),ne.vertexUv3s=c.has(3),c.clear(),ne}function _(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const D in x.defines)E.push(D),E.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(u(E,x),m(E,x),E.push(s.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function u(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function m(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){const E=d[x.type];let D;if(E){const P=Ti[E];D=zd.clone(P.uniforms)}else D=x.uniforms;return D}function S(x,E){let D=h.get(E);return D!==void 0?++D.usedTimes:(D=new m0(s,E,x,n),l.push(D),h.set(E,D)),D}function M(x){if(--x.usedTimes===0){const E=l.indexOf(x);l[E]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){r.remove(x)}function w(){r.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:w}}function b0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let r=s.get(a);return r===void 0&&(r={},s.set(a,r)),r}function i(a){s.delete(a)}function n(a,r,c){s.get(a)[r]=c}function o(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:o}}function y0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function ql(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Yl(){const s=[];let t=0;const e=[],i=[],n=[];function o(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function r(d,f,g,_,u,m){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:u,group:m},s[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=u,v.group=m),t++,v}function c(d,f,g,_,u,m,v){v.reversedDepth===!0&&(u=-u);const S=r(d,f,g,_,u,m);g.transmission>0?i.push(S):g.transparent===!0?n.push(S):e.push(S)}function l(d,f,g,_,u,m){const v=r(d,f,g,_,u,m);g.transmission>0?i.unshift(v):g.transparent===!0?n.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||y0),i.length>1&&i.sort(f||ql),n.length>1&&n.sort(f||ql)}function p(){for(let d=t,f=s.length;d<f;d++){const g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:o,push:c,unshift:l,finish:p,sort:h}}function S0(){let s=new WeakMap;function t(i,n){const o=s.get(i);let a;return o===void 0?(a=new Yl,s.set(i,[a])):n>=o.length?(a=new Yl,o.push(a)):a=o[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function w0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Wt};break;case"SpotLight":e={position:new C,direction:new C,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function E0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let T0=0;function A0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function C0(s){const t=new w0,e=E0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new C);const n=new C,o=new Se,a=new Se;function r(l){let h=0,p=0,d=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,g=0,_=0,u=0,m=0,v=0,S=0,M=0,T=0,w=0,x=0,E=0,D=0,P=0;l.sort(A0);for(let O=0,X=l.length;O<X;O++){const N=l[O],q=N.color,J=N.intensity,H=N.distance;let lt=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===xn?lt=N.shadow.map.texture:lt=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=q.r*J,p+=q.g*J,d+=q.b*J;else if(N.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(N.sh.coefficients[K],J);P++}else if(N.isSunLight){const K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const ot=N.shadow,at=e.get(N);at.shadowIntensity=ot.intensity,at.shadowBias=ot.bias,at.shadowNormalBias=ot.normalBias,at.shadowRadius=ot.radius,at.shadowMapSize.copy(ot.mapSize).multiply(ot.getFrameExtents()),i.sunShadow[g]=at,i.sunShadowMap[g]=lt;const Nt=ot.getViewportCount();for(let Kt=0;Kt<Nt;Kt++)i.sunShadowMatrix[_+Kt]=ot.getMatrix(Kt),i.sunShadowCascade[_+Kt]=ot._cascadeData[Kt];_+=Nt,g++}i.sun[f]=K,f++}else if(N.isDirectionalLight){const K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const ot=N.shadow,at=e.get(N);at.shadowIntensity=ot.intensity,at.shadowBias=ot.bias,at.shadowNormalBias=ot.normalBias,at.shadowRadius=ot.radius,at.shadowMapSize=ot.mapSize,i.directionalShadow[u]=at,i.directionalShadowMap[u]=lt,i.directionalShadowMatrix[u]=N.shadow.matrix,T++}i.directional[u]=K,u++}else if(N.isSpotLight){const K=t.get(N);K.position.setFromMatrixPosition(N.matrixWorld),K.color.copy(q).multiplyScalar(J),K.distance=H,K.coneCos=Math.cos(N.angle),K.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),K.decay=N.decay,i.spot[v]=K;const ot=N.shadow;if(N.map&&(i.spotLightMap[E]=N.map,E++,ot.updateMatrices(N),N.castShadow&&D++),i.spotLightMatrix[v]=ot.matrix,N.castShadow){const at=e.get(N);at.shadowIntensity=ot.intensity,at.shadowBias=ot.bias,at.shadowNormalBias=ot.normalBias,at.shadowRadius=ot.radius,at.shadowMapSize=ot.mapSize,i.spotShadow[v]=at,i.spotShadowMap[v]=lt,x++}v++}else if(N.isRectAreaLight){const K=t.get(N);K.color.copy(q).multiplyScalar(J),K.halfWidth.set(N.width*.5,0,0),K.halfHeight.set(0,N.height*.5,0),i.rectArea[S]=K,S++}else if(N.isPointLight){const K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),K.distance=N.distance,K.decay=N.decay,N.castShadow){const ot=N.shadow,at=e.get(N);at.shadowIntensity=ot.intensity,at.shadowBias=ot.bias,at.shadowNormalBias=ot.normalBias,at.shadowRadius=ot.radius,at.shadowMapSize=ot.mapSize,at.shadowCameraNear=ot.camera.near,at.shadowCameraFar=ot.camera.far,i.pointShadow[m]=at,i.pointShadowMap[m]=lt,i.pointShadowMatrix[m]=N.shadow.matrix,w++}i.point[m]=K,m++}else if(N.isHemisphereLight){const K=t.get(N);K.skyColor.copy(N.color).multiplyScalar(J),K.groundColor.copy(N.groundColor).multiplyScalar(J),i.hemi[M]=K,M++}}S>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=d;const U=i.hash;(U.sunLength!==f||U.directionalLength!==u||U.pointLength!==m||U.spotLength!==v||U.rectAreaLength!==S||U.hemiLength!==M||U.numSunShadows!==g||U.numDirectionalShadows!==T||U.numPointShadows!==w||U.numSpotShadows!==x||U.numSpotMaps!==E||U.numLightProbes!==P)&&(i.sun.length=f,i.directional.length=u,i.spot.length=v,i.rectArea.length=S,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-D,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=P,U.sunLength=f,U.directionalLength=u,U.pointLength=m,U.spotLength=v,U.rectAreaLength=S,U.hemiLength=M,U.numSunShadows=g,U.numDirectionalShadows=T,U.numPointShadows=w,U.numSpotShadows=x,U.numSpotMaps=E,U.numLightProbes=P,i.version=T0++)}function c(l,h){let p=0,d=0,f=0,g=0,_=0,u=0;const m=h.matrixWorldInverse;for(let v=0,S=l.length;v<S;v++){const M=l[v];if(M.isSunLight){const T=i.sun[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),p++}else if(M.isDirectionalLight){const T=i.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(m),d++}else if(M.isSpotLight){const T=i.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(m),g++}else if(M.isRectAreaLight){const T=i.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),a.identity(),o.copy(M.matrixWorld),o.premultiply(m),a.extractRotation(o),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){const T=i.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const T=i.hemi[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),u++}}}return{setup:r,setupView:c,state:i}}function $l(s){const t=new C0(s),e=[],i=[],n=[];function o(p){h.camera=p,e.length=0,i.length=0,n.length=0}function a(p){p.isLightProbeGrid?n.push(p):e.push(p)}function r(p){i.push(p)}function c(){t.setup(e),n.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function l(p){t.setupView(e,p)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:r}}function R0(s){let t=new WeakMap;function e(n,o=0){const a=t.get(n);let r;return a===void 0?(r=new $l(s),t.set(n,[r])):o>=a.length?(r=new $l(s),a.push(r)):r=a[o],r}function i(){t=new WeakMap}return{get:e,dispose:i}}const P0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L0=`uniform sampler2D shadow_pass;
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
}`,I0=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],D0=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Kl=new Se,as=new C,fa=new C;function N0(s,t,e){let i=new xs;const n=new ut,o=new ut,a=new Ce,r=new Wd,c=new Xd,l={},h=e.maxTextureSize,p={[Wi]:Je,[Je]:Wi,[Ie]:Ie},d=new qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:P0,fragmentShader:L0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new De;g.setAttribute("position",new Pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new I(g,d),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ls;let m=this.type;this.render=function(w,x,E){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||w.length===0)return;this.type===_h&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ls);const D=s.getRenderTarget(),P=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Hn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const X=m!==this.type;X&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(q=>q.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,q=w.length;N<q;N++){const J=w[N],H=J.shadow;if(H===void 0){Yt("WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);const lt=H.getFrameExtents();n.multiply(lt),o.copy(H.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(o.x=Math.floor(h/lt.x),n.x=o.x*lt.x,H.mapSize.x=o.x),n.y>h&&(o.y=Math.floor(h/lt.y),n.y=o.y*lt.y,H.mapSize.y=o.y));const K=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=K,H.map===null||X===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===zn){if(J.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Ri(n.x,n.y,{format:xn,type:Ii,minFilter:We,magFilter:We,generateMipmaps:!1}),H.map.texture.name=J.name+".shadowMap",H.map.depthTexture=new Yn(n.x,n.y,Ai),H.map.depthTexture.name=J.name+".shadowMapDepth",H.map.depthTexture.format=an,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Fe,H.map.depthTexture.magFilter=Fe}else J.isPointLight?(H.map=new Pr(n.x),H.map.depthTexture=new zc(n.x,Li)):(H.map=new Ri(n.x,n.y),H.map.depthTexture=new Yn(n.x,n.y,Li)),H.map.depthTexture.name=J.name+".shadowMap",H.map.depthTexture.format=an,this.type===ls?(H.map.depthTexture.compareFunction=K?Tc:Ec,H.map.depthTexture.minFilter=We,H.map.depthTexture.magFilter=We):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Fe,H.map.depthTexture.magFilter=Fe);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==n.x||H.map.height!==n.y)&&H.map.setSize(n.x,n.y);const ot=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();J.isPointLight!==!0&&H.updateMatrices(J,E);const at=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:E.layers;for(let Nt=0;Nt<ot;Nt++){const Kt=H.getCamera(Nt);if(J.isPointLight){const j=H.camera,Tt=H.matrix,It=J.distance||j.far;It!==j.far&&(j.far=It,j.updateProjectionMatrix()),as.setFromMatrixPosition(J.matrixWorld),j.position.copy(as),fa.copy(j.position),fa.add(I0[Nt]),j.up.copy(D0[Nt]),j.lookAt(fa),j.updateMatrixWorld(),Tt.makeTranslation(-as.x,-as.y,-as.z),Kl.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Kl,j.coordinateSystem,j.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,Nt),s.clear();else{Nt===0&&(s.setRenderTarget(H.map),s.clear());const j=H.getViewport(Nt);a.set(o.x*j.x,o.y*j.y,o.x*j.z,o.y*j.w),O.viewport(a)}i=H.getFrustum(Nt),M(x,E,Kt,J,at,this.type)}H.isPointLightShadow!==!0&&this.type===zn&&v(H,E),H.needsUpdate=!1}m=this.type,u.needsUpdate=!1,s.setRenderTarget(D,P,U)};function v(w,x){const E=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ri(n.x,n.y,{format:xn,type:Ii}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(x,null,E,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(x,null,E,f,_,null)}function S(w,x,E,D){let P=null;const U=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)P=U;else if(P=E.isPointLight===!0?c:r,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const O=P.uuid,X=x.uuid;let N=l[O];N===void 0&&(N={},l[O]=N);let q=N[X];q===void 0&&(q=P.clone(),N[X]=q,x.addEventListener("dispose",T)),P=q}if(P.visible=x.visible,P.wireframe=x.wireframe,D===zn?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:p[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const O=s.properties.get(P);O.light=E}return P}function M(w,x,E,D,P,U){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===zn)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);const N=t.update(w),q=w.material;if(Array.isArray(q)){const J=N.groups;for(let H=0,lt=J.length;H<lt;H++){const K=J[H],ot=q[K.materialIndex];if(ot&&ot.visible){const at=S(w,ot,D,U);w.onBeforeShadow(s,w,x,E,N,at,K),s.renderBufferDirect(E,null,N,at,w,K),w.onAfterShadow(s,w,x,E,N,at,K)}}}else if(q.visible){const J=S(w,q,D,U);w.onBeforeShadow(s,w,x,E,N,J,null),s.renderBufferDirect(E,null,N,J,w,null),w.onAfterShadow(s,w,x,E,N,J,null)}}const X=w.children;for(let N=0,q=X.length;N<q;N++)M(X[N],x,E,D,P,U)}function T(w){w.target.removeEventListener("dispose",T);for(const E in l){const D=l[E],P=w.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function U0(s,t){function e(){let L=!1;const it=new Ce;let Z=null;const Mt=new Ce(0,0,0,0);return{setMask:function(gt){Z!==gt&&!L&&(s.colorMask(gt,gt,gt,gt),Z=gt)},setLocked:function(gt){L=gt},setClear:function(gt,vt,zt,oe,pt){pt===!0&&(gt*=oe,vt*=oe,zt*=oe),it.set(gt,vt,zt,oe),Mt.equals(it)===!1&&(s.clearColor(gt,vt,zt,oe),Mt.copy(it))},reset:function(){L=!1,Z=null,Mt.set(-1,0,0,0)}}}function i(){let L=!1,it=!1,Z=null,Mt=null,gt=null;return{setReversed:function(vt){if(it!==vt){const zt=t.get("EXT_clip_control");vt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),it=vt;const oe=gt;gt=null,this.setClear(oe)}},getReversed:function(){return it},setTest:function(vt){vt?F(s.DEPTH_TEST):B(s.DEPTH_TEST)},setMask:function(vt){Z!==vt&&!L&&(s.depthMask(vt),Z=vt)},setFunc:function(vt){if(it&&(vt=Zh[vt]),Mt!==vt){switch(vt){case Ma:s.depthFunc(s.NEVER);break;case ba:s.depthFunc(s.ALWAYS);break;case ya:s.depthFunc(s.LESS);break;case ps:s.depthFunc(s.LEQUAL);break;case Sa:s.depthFunc(s.EQUAL);break;case wa:s.depthFunc(s.GEQUAL);break;case Ea:s.depthFunc(s.GREATER);break;case Ta:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Mt=vt}},setLocked:function(vt){L=vt},setClear:function(vt){gt!==vt&&(gt=vt,it&&(vt=1-vt),s.clearDepth(vt))},reset:function(){L=!1,Z=null,Mt=null,gt=null,it=!1}}}function n(){let L=!1,it=null,Z=null,Mt=null,gt=null,vt=null,zt=null,oe=null,pt=null;return{setTest:function(Ht){L||(Ht?F(s.STENCIL_TEST):B(s.STENCIL_TEST))},setMask:function(Ht){it!==Ht&&!L&&(s.stencilMask(Ht),it=Ht)},setFunc:function(Ht,ne,Ct){(Z!==Ht||Mt!==ne||gt!==Ct)&&(s.stencilFunc(Ht,ne,Ct),Z=Ht,Mt=ne,gt=Ct)},setOp:function(Ht,ne,Ct){(vt!==Ht||zt!==ne||oe!==Ct)&&(s.stencilOp(Ht,ne,Ct),vt=Ht,zt=ne,oe=Ct)},setLocked:function(Ht){L=Ht},setClear:function(Ht){pt!==Ht&&(s.clearStencil(Ht),pt=Ht)},reset:function(){L=!1,it=null,Z=null,Mt=null,gt=null,vt=null,zt=null,oe=null,pt=null}}}const o=new e,a=new i,r=new n;let c={};const l=new WeakMap;let h={},p={},d={},f=new WeakMap,g=[],_=null,u=!1,m=null,v=null,S=null,M=null,T=null,w=null,x=null,E=new Wt(0,0,0),D=0,P=!1,U=null,O=null,X=null,N=null,q=null;const J=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,lt=0;const K=s.getParameter(s.VERSION);K.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(K)[1]),H=lt>=1):K.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),H=lt>=2);let ot=null,at={};const Nt=s.getParameter(s.SCISSOR_BOX),Kt=s.getParameter(s.VIEWPORT),j=new Ce().fromArray(Nt),Tt=new Ce().fromArray(Kt);function It(L,it,Z,Mt){const gt=new Uint8Array(4),vt=s.createTexture();s.bindTexture(L,vt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let zt=0;zt<Z;zt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(it,0,s.RGBA,1,1,Mt,0,s.RGBA,s.UNSIGNED_BYTE,gt):s.texImage2D(it+zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,gt);return vt}const R={};R[s.TEXTURE_2D]=It(s.TEXTURE_2D,s.TEXTURE_2D,1),R[s.TEXTURE_CUBE_MAP]=It(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[s.TEXTURE_2D_ARRAY]=It(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),R[s.TEXTURE_3D]=It(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),F(s.DEPTH_TEST),a.setFunc(ps),Ot(!1),Ut(qr),F(s.CULL_FACE),At(Hn);function F(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function B(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function rt(L,it){return d[L]!==it?(s.bindFramebuffer(L,it),d[L]=it,L===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=it),L===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=it),!0):!1}function et(L,it){let Z=g,Mt=!1;if(L){Z=f.get(it),Z===void 0&&(Z=[],f.set(it,Z));const gt=L.textures;if(Z.length!==gt.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let vt=0,zt=gt.length;vt<zt;vt++)Z[vt]=s.COLOR_ATTACHMENT0+vt;Z.length=gt.length,Mt=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,Mt=!0);Mt&&s.drawBuffers(Z)}function ct(L){return _!==L?(s.useProgram(L),_=L,!0):!1}const Et={[Bn]:s.FUNC_ADD,[xh]:s.FUNC_SUBTRACT,[Mh]:s.FUNC_REVERSE_SUBTRACT};Et[bh]=s.MIN,Et[yh]=s.MAX;const mt={[Sh]:s.ZERO,[wh]:s.ONE,[Eh]:s.SRC_COLOR,[cc]:s.SRC_ALPHA,[Lh]:s.SRC_ALPHA_SATURATE,[Rh]:s.DST_COLOR,[Ah]:s.DST_ALPHA,[Th]:s.ONE_MINUS_SRC_COLOR,[hc]:s.ONE_MINUS_SRC_ALPHA,[Ph]:s.ONE_MINUS_DST_COLOR,[Ch]:s.ONE_MINUS_DST_ALPHA,[Ih]:s.CONSTANT_COLOR,[Dh]:s.ONE_MINUS_CONSTANT_COLOR,[Nh]:s.CONSTANT_ALPHA,[Uh]:s.ONE_MINUS_CONSTANT_ALPHA};function At(L,it,Z,Mt,gt,vt,zt,oe,pt,Ht){if(L===Hn){u===!0&&(B(s.BLEND),u=!1);return}if(u===!1&&(F(s.BLEND),u=!0),L!==vh){if(L!==m||Ht!==P){if((v!==Bn||T!==Bn)&&(s.blendEquation(s.FUNC_ADD),v=Bn,T=Bn),Ht)switch(L){case cs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yr:s.blendFunc(s.ONE,s.ONE);break;case $r:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kr:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ge("WebGLState: Invalid blending: ",L);break}else switch(L){case cs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case $r:ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kr:ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ge("WebGLState: Invalid blending: ",L);break}S=null,M=null,w=null,x=null,E.set(0,0,0),D=0,m=L,P=Ht}return}gt=gt||it,vt=vt||Z,zt=zt||Mt,(it!==v||gt!==T)&&(s.blendEquationSeparate(Et[it],Et[gt]),v=it,T=gt),(Z!==S||Mt!==M||vt!==w||zt!==x)&&(s.blendFuncSeparate(mt[Z],mt[Mt],mt[vt],mt[zt]),S=Z,M=Mt,w=vt,x=zt),(oe.equals(E)===!1||pt!==D)&&(s.blendColor(oe.r,oe.g,oe.b,pt),E.copy(oe),D=pt),m=L,P=!1}function Gt(L,it){L.side===Ie?B(s.CULL_FACE):F(s.CULL_FACE);let Z=L.side===Je;it&&(Z=!Z),Ot(Z),L.blending===cs&&L.transparent===!1?At(Hn):At(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),o.setMask(L.colorWrite);const Mt=L.stencilWrite;r.setTest(Mt),Mt&&(r.setMask(L.stencilWriteMask),r.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),r.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),_e(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?F(s.SAMPLE_ALPHA_TO_COVERAGE):B(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(L){U!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),U=L)}function Ut(L){L!==mh?(F(s.CULL_FACE),L!==O&&(L===qr?s.cullFace(s.BACK):L===gh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):B(s.CULL_FACE),O=L}function fe(L){L!==X&&(H&&s.lineWidth(L),X=L)}function _e(L,it,Z){L?(F(s.POLYGON_OFFSET_FILL),(N!==it||q!==Z)&&(N=it,q=Z,a.getReversed()&&(it=-it,Z=-Z),s.polygonOffset(it,Z))):B(s.POLYGON_OFFSET_FILL)}function je(L){L?F(s.SCISSOR_TEST):B(s.SCISSOR_TEST)}function ti(L){L===void 0&&(L=s.TEXTURE0+J-1),ot!==L&&(s.activeTexture(L),ot=L)}function di(L,it,Z){Z===void 0&&(ot===null?Z=s.TEXTURE0+J-1:Z=ot);let Mt=at[Z];Mt===void 0&&(Mt={type:void 0,texture:void 0},at[Z]=Mt),(Mt.type!==L||Mt.texture!==it)&&(ot!==Z&&(s.activeTexture(Z),ot=Z),s.bindTexture(L,it||R[L]),Mt.type=L,Mt.texture=it)}function z(){const L=at[ot];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ui(){try{s.compressedTexImage2D(...arguments)}catch(L){ge("WebGLState:",L)}}function Ee(){try{s.compressedTexImage3D(...arguments)}catch(L){ge("WebGLState:",L)}}function Te(){try{s.texSubImage2D(...arguments)}catch(L){ge("WebGLState:",L)}}function wt(){try{s.texSubImage3D(...arguments)}catch(L){ge("WebGLState:",L)}}function Ne(){try{s.compressedTexSubImage2D(...arguments)}catch(L){ge("WebGLState:",L)}}function Xt(){try{s.compressedTexSubImage3D(...arguments)}catch(L){ge("WebGLState:",L)}}function Zt(){try{s.texStorage2D(...arguments)}catch(L){ge("WebGLState:",L)}}function A(){try{s.texStorage3D(...arguments)}catch(L){ge("WebGLState:",L)}}function b(){try{s.texImage2D(...arguments)}catch(L){ge("WebGLState:",L)}}function V(){try{s.texImage3D(...arguments)}catch(L){ge("WebGLState:",L)}}function ht(L){return p[L]!==void 0?p[L]:s.getParameter(L)}function st(L,it){p[L]!==it&&(s.pixelStorei(L,it),p[L]=it)}function _t(L){j.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),j.copy(L))}function yt(L){Tt.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),Tt.copy(L))}function Q(L,it){let Z=l.get(it);Z===void 0&&(Z=new WeakMap,l.set(it,Z));let Mt=Z.get(L);Mt===void 0&&(Mt=s.getUniformBlockIndex(it,L.name),s.uniformBlockBinding(it,Mt,Mt),Z.set(L,Mt))}function tt(L,it,Z){const gt=l.get(it).get(L);c[gt]!==Z&&(s.bindBufferBase(s.UNIFORM_BUFFER,gt,Z),c[gt]=Z)}function xt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},p={},ot=null,at={},d={},c={},f=new WeakMap,g=[],_=null,u=!1,m=null,v=null,S=null,M=null,T=null,w=null,x=null,E=new Wt(0,0,0),D=0,P=!1,U=null,O=null,X=null,N=null,q=null,j.set(0,0,s.canvas.width,s.canvas.height),Tt.set(0,0,s.canvas.width,s.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:F,disable:B,bindFramebuffer:rt,drawBuffers:et,useProgram:ct,setBlending:At,setMaterial:Gt,setFlipSided:Ot,setCullFace:Ut,setLineWidth:fe,setPolygonOffset:_e,setScissorTest:je,activeTexture:ti,bindTexture:di,unbindTexture:z,compressedTexImage2D:ui,compressedTexImage3D:Ee,texImage2D:b,texImage3D:V,pixelStorei:st,getParameter:ht,updateUBOMapping:Q,uniformBlockBinding:tt,texStorage2D:Zt,texStorage3D:A,texSubImage2D:Te,texSubImage3D:wt,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Xt,scissor:_t,viewport:yt,reset:xt}}function F0(s,t,e,i,n,o,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap,p=new Set;let d;const f=new WeakMap,g=new Set,_=new FinalizationRegistry(A=>g.delete(A));let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,b){return u?new OffscreenCanvas(A,b):Mo("canvas")}function v(A,b,V){let ht=1;const st=Zt(A);if((st.width>V||st.height>V)&&(ht=V/Math.max(st.width,st.height)),ht<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const _t=Math.floor(ht*st.width),yt=Math.floor(ht*st.height);d===void 0&&(d=m(_t,yt));const Q=b?m(_t,yt):d;return Q.width=_t,Q.height=yt,Q.getContext("2d").drawImage(A,0,0,_t,yt),Yt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+_t+"x"+yt+")."),Q}else return"data"in A&&Yt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),A;return A}function S(A){return A.generateMipmaps}function M(A){s.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(A,b,V,ht,st,_t=!1){if(A!==null){if(s[A]!==void 0)return s[A];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let yt;ht&&(yt=t.get("EXT_texture_norm16"),yt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=b;if(b===s.RED&&(V===s.FLOAT&&(Q=s.R32F),V===s.HALF_FLOAT&&(Q=s.R16F),V===s.UNSIGNED_BYTE&&(Q=s.R8),V===s.UNSIGNED_SHORT&&yt&&(Q=yt.R16_EXT),V===s.SHORT&&yt&&(Q=yt.R16_SNORM_EXT)),b===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.R8UI),V===s.UNSIGNED_SHORT&&(Q=s.R16UI),V===s.UNSIGNED_INT&&(Q=s.R32UI),V===s.BYTE&&(Q=s.R8I),V===s.SHORT&&(Q=s.R16I),V===s.INT&&(Q=s.R32I)),b===s.RG&&(V===s.FLOAT&&(Q=s.RG32F),V===s.HALF_FLOAT&&(Q=s.RG16F),V===s.UNSIGNED_BYTE&&(Q=s.RG8),V===s.UNSIGNED_SHORT&&yt&&(Q=yt.RG16_EXT),V===s.SHORT&&yt&&(Q=yt.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RG8UI),V===s.UNSIGNED_SHORT&&(Q=s.RG16UI),V===s.UNSIGNED_INT&&(Q=s.RG32UI),V===s.BYTE&&(Q=s.RG8I),V===s.SHORT&&(Q=s.RG16I),V===s.INT&&(Q=s.RG32I)),b===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),V===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),V===s.UNSIGNED_INT&&(Q=s.RGB32UI),V===s.BYTE&&(Q=s.RGB8I),V===s.SHORT&&(Q=s.RGB16I),V===s.INT&&(Q=s.RGB32I)),b===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),V===s.UNSIGNED_INT&&(Q=s.RGBA32UI),V===s.BYTE&&(Q=s.RGBA8I),V===s.SHORT&&(Q=s.RGBA16I),V===s.INT&&(Q=s.RGBA32I)),b===s.RGB&&(V===s.UNSIGNED_SHORT&&yt&&(Q=yt.RGB16_EXT),V===s.SHORT&&yt&&(Q=yt.RGB16_SNORM_EXT),V===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),b===s.RGBA){const tt=_t?xo:de.getTransfer(st);V===s.FLOAT&&(Q=s.RGBA32F),V===s.HALF_FLOAT&&(Q=s.RGBA16F),V===s.UNSIGNED_BYTE&&(Q=tt===Me?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT&&yt&&(Q=yt.RGBA16_EXT),V===s.SHORT&&yt&&(Q=yt.RGBA16_SNORM_EXT),V===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(A,b){let V;return A?b===null||b===Li||b===qn?V=s.DEPTH24_STENCIL8:b===Ai?V=s.DEPTH32F_STENCIL8:b===gs&&(V=s.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Li||b===qn?V=s.DEPTH_COMPONENT24:b===Ai?V=s.DEPTH_COMPONENT32F:b===gs&&(V=s.DEPTH_COMPONENT16),V}function E(A,b){return S(A)===!0||A.isFramebufferTexture&&A.minFilter!==Fe&&A.minFilter!==We?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function D(A){const b=new WeakRef(A);i.get(A).__ref=b,g.add(b),_.register(A,b,b)}function P(A){const b=i.get(A).__ref;b!==void 0&&(g.delete(b),_.unregister(b))}function U(A){X(A.target)}function O(A){N(A.target)}function X(A){A.removeEventListener("dispose",U),P(A),J(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&p.delete(A)}function N(A){A.removeEventListener("dispose",O),P(A),lt(A)}function q(){for(const A of g){const b=A.deref();b!==void 0&&(b.isRenderTarget===!0?N(b):X(b))}g.clear(),p.clear()}function J(A){const b=i.get(A);if(b.__webglInit===void 0)return;const V=A.source,ht=f.get(V);if(ht){const st=ht[b.__cacheKey];st.usedTimes--,st.usedTimes===0&&H(A),Object.keys(ht).length===0&&f.delete(V)}i.remove(A)}function H(A){const b=i.get(A);s.deleteTexture(b.__webglTexture);const V=A.source,ht=f.get(V);delete ht[b.__cacheKey],a.memory.textures--}function lt(A){const b=i.get(A);b.__depthDisposeCallback&&b.__depthDisposeCallback();const V=A.depthTexture;if(V&&V.renderTarget===A&&X(V),A.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(b.__webglFramebuffer[st]))for(let _t=0;_t<b.__webglFramebuffer[st].length;_t++)s.deleteFramebuffer(b.__webglFramebuffer[st][_t]);else s.deleteFramebuffer(b.__webglFramebuffer[st]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[st])}else{if(Array.isArray(b.__webglFramebuffer))for(let st=0;st<b.__webglFramebuffer.length;st++)s.deleteFramebuffer(b.__webglFramebuffer[st]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let st=0;st<b.__webglColorRenderbuffer.length;st++)b.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[st]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ht=A.textures;for(let st=0,_t=ht.length;st<_t;st++){const yt=i.get(ht[st]);yt.__webglTexture&&(s.deleteTexture(yt.__webglTexture),a.memory.textures--),i.remove(ht[st])}i.remove(A)}let K=0;function ot(){K=0}function at(){return K}function Nt(A){K=A}function Kt(){const A=K;return A>=n.maxTextures&&Yt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),K+=1,A}function j(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function Tt(A,b){const V=i.get(A);if(A.isVideoTexture&&Ne(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){const ht=A.image;if(ht===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{Gt(V,A,b);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+b)}function It(A,b){const V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){Gt(V,A,b);return}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+b)}function R(A,b){const V=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){Gt(V,A,b);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+b)}function F(A,b){const V=i.get(A);if(A.version>0&&V.__version!==A.version){Ot(V,A,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+b)}const B={[Xi]:s.REPEAT,[Gi]:s.CLAMP_TO_EDGE,[Aa]:s.MIRRORED_REPEAT},rt={[Fe]:s.NEAREST,[Oh]:s.NEAREST_MIPMAP_NEAREST,[Es]:s.NEAREST_MIPMAP_LINEAR,[We]:s.LINEAR,[Bo]:s.LINEAR_MIPMAP_NEAREST,[sn]:s.LINEAR_MIPMAP_LINEAR},et={[Hh]:s.NEVER,[Ac]:s.ALWAYS,[Vh]:s.LESS,[Ec]:s.LEQUAL,[Wh]:s.EQUAL,[Tc]:s.GEQUAL,[Xh]:s.GREATER,[qh]:s.NOTEQUAL};function ct(A,b){if(b.type===Ai&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===We||b.magFilter===Bo||b.magFilter===Es||b.magFilter===sn||b.minFilter===We||b.minFilter===Bo||b.minFilter===Es||b.minFilter===sn)&&Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,B[b.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,B[b.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,B[b.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,rt[b.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,rt[b.minFilter]),b.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Fe||b.minFilter!==Es&&b.minFilter!==sn||b.type===Ai&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Et(A,b){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",U),D(b));const ht=b.source;let st=f.get(ht);st===void 0&&(st={},f.set(ht,st));const _t=j(b);if(_t!==A.__cacheKey){st[_t]===void 0&&(st[_t]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),st[_t].usedTimes++;const yt=st[A.__cacheKey];yt!==void 0&&(st[A.__cacheKey].usedTimes--,yt.usedTimes===0&&H(b)),A.__cacheKey=_t,A.__webglTexture=st[_t].texture}return V}function mt(A,b,V){return Math.floor(Math.floor(A/V)/b)}function At(A,b,V,ht){const _t=A.updateRanges;if(_t.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,V,ht,b.data);else{_t.sort((L,it)=>L.start-it.start);let yt=0;for(let L=1;L<_t.length;L++){const it=_t[yt],Z=_t[L],Mt=it.start+it.count,gt=mt(Z.start,b.width,4),vt=mt(it.start,b.width,4);Z.start<=Mt+1&&gt===vt&&mt(Z.start+Z.count-1,b.width,4)===gt?it.count=Math.max(it.count,Z.start+Z.count-it.start):(++yt,_t[yt]=Z)}_t.length=yt+1;const Q=e.getParameter(s.UNPACK_ROW_LENGTH),tt=e.getParameter(s.UNPACK_SKIP_PIXELS),xt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let L=0,it=_t.length;L<it;L++){const Z=_t[L],Mt=Math.floor(Z.start/4),gt=Math.ceil(Z.count/4),vt=Mt%b.width,zt=Math.floor(Mt/b.width),oe=gt,pt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(s.UNPACK_SKIP_ROWS,zt),e.texSubImage2D(s.TEXTURE_2D,0,vt,zt,oe,pt,V,ht,b.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,xt)}}function Gt(A,b,V){let ht=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ht=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ht=s.TEXTURE_3D);const st=Et(A,b),_t=b.source;e.bindTexture(ht,A.__webglTexture,s.TEXTURE0+V);const yt=i.get(_t);if(_t.version!==yt.__version||st===!0){if(e.activeTexture(s.TEXTURE0+V),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const pt=de.getPrimaries(de.workingColorSpace),Ht=b.colorSpace===zi?null:de.getPrimaries(b.colorSpace),ne=b.colorSpace===zi||pt===Ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne)}e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let tt=v(b.image,!1,n.maxTextureSize);tt=Xt(b,tt);const xt=o.convert(b.format,b.colorSpace),L=o.convert(b.type);let it=w(b.internalFormat,xt,L,b.normalized,b.colorSpace,b.isVideoTexture);ct(ht,b);let Z;const Mt=b.mipmaps,gt=b.isVideoTexture!==!0,vt=yt.__version===void 0||st===!0,zt=_t.dataReady,oe=E(b,tt);if(b.isDepthTexture)it=x(b.format===on,b.type),vt&&(gt?e.texStorage2D(s.TEXTURE_2D,1,it,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,it,tt.width,tt.height,0,xt,L,null));else if(b.isDataTexture)if(Mt.length>0){gt&&vt&&e.texStorage2D(s.TEXTURE_2D,oe,it,Mt[0].width,Mt[0].height);for(let pt=0,Ht=Mt.length;pt<Ht;pt++)Z=Mt[pt],gt?zt&&e.texSubImage2D(s.TEXTURE_2D,pt,0,0,Z.width,Z.height,xt,L,Z.data):e.texImage2D(s.TEXTURE_2D,pt,it,Z.width,Z.height,0,xt,L,Z.data);b.generateMipmaps=!1}else gt?(vt&&e.texStorage2D(s.TEXTURE_2D,oe,it,tt.width,tt.height),zt&&At(b,tt,xt,L)):e.texImage2D(s.TEXTURE_2D,0,it,tt.width,tt.height,0,xt,L,tt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){gt&&vt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,oe,it,Mt[0].width,Mt[0].height,tt.depth);for(let pt=0,Ht=Mt.length;pt<Ht;pt++)if(Z=Mt[pt],b.format!==Ci)if(xt!==null)if(gt){if(zt)if(b.layerUpdates.size>0){const ne=Cl(Z.width,Z.height,b.format,b.type);for(const Ct of b.layerUpdates){const xe=Z.data.subarray(Ct*ne/Z.data.BYTES_PER_ELEMENT,(Ct+1)*ne/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pt,0,0,Ct,Z.width,Z.height,1,xt,xe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pt,0,0,0,Z.width,Z.height,tt.depth,xt,Z.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,pt,it,Z.width,Z.height,tt.depth,0,Z.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?zt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,pt,0,0,0,Z.width,Z.height,tt.depth,xt,L,Z.data):e.texImage3D(s.TEXTURE_2D_ARRAY,pt,it,Z.width,Z.height,tt.depth,0,xt,L,Z.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{gt&&vt&&e.texStorage2D(s.TEXTURE_2D,oe,it,Mt[0].width,Mt[0].height);for(let pt=0,Ht=Mt.length;pt<Ht;pt++)Z=Mt[pt],b.format!==Ci?xt!==null?gt?zt&&e.compressedTexSubImage2D(s.TEXTURE_2D,pt,0,0,Z.width,Z.height,xt,Z.data):e.compressedTexImage2D(s.TEXTURE_2D,pt,it,Z.width,Z.height,0,Z.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?zt&&e.texSubImage2D(s.TEXTURE_2D,pt,0,0,Z.width,Z.height,xt,L,Z.data):e.texImage2D(s.TEXTURE_2D,pt,it,Z.width,Z.height,0,xt,L,Z.data)}else if(b.isDataArrayTexture)if(gt){if(vt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,oe,it,tt.width,tt.height,tt.depth),zt)if(b.layerUpdates.size>0){const pt=Cl(tt.width,tt.height,b.format,b.type);for(const Ht of b.layerUpdates){const ne=tt.data.subarray(Ht*pt/tt.data.BYTES_PER_ELEMENT,(Ht+1)*pt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ht,tt.width,tt.height,1,xt,L,ne)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,xt,L,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,it,tt.width,tt.height,tt.depth,0,xt,L,tt.data);else if(b.isData3DTexture)gt?(vt&&e.texStorage3D(s.TEXTURE_3D,oe,it,tt.width,tt.height,tt.depth),zt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,xt,L,tt.data)):e.texImage3D(s.TEXTURE_3D,0,it,tt.width,tt.height,tt.depth,0,xt,L,tt.data);else if(b.isFramebufferTexture){if(vt)if(gt)e.texStorage2D(s.TEXTURE_2D,oe,it,tt.width,tt.height);else{let pt=tt.width,Ht=tt.height;for(let ne=0;ne<oe;ne++)e.texImage2D(s.TEXTURE_2D,ne,it,pt,Ht,0,xt,L,null),pt>>=1,Ht>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){const pt=s.canvas;if(pt.hasAttribute("layoutsubtree")||pt.setAttribute("layoutsubtree","true"),tt.parentNode!==pt){pt.appendChild(tt),p.add(b),pt.onpaint=Ht=>{const ne=Ht.changedElements;for(const Ct of p)ne.includes(Ct.image)&&(Ct.needsUpdate=!0)},pt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,tt);else{const ne=s.RGBA,Ct=s.RGBA,xe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ne,Ct,xe,tt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(gt&&vt){const pt=Zt(Mt[0]);e.texStorage2D(s.TEXTURE_2D,oe,it,pt.width,pt.height)}for(let pt=0,Ht=Mt.length;pt<Ht;pt++)Z=Mt[pt],gt?zt&&e.texSubImage2D(s.TEXTURE_2D,pt,0,0,xt,L,Z):e.texImage2D(s.TEXTURE_2D,pt,it,xt,L,Z);b.generateMipmaps=!1}else if(gt){if(vt){const pt=Zt(tt);e.texStorage2D(s.TEXTURE_2D,oe,it,pt.width,pt.height)}zt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt,L,tt)}else e.texImage2D(s.TEXTURE_2D,0,it,xt,L,tt);S(b)&&b.mipmapsAutoUpdate===!0&&M(ht),yt.__version=_t.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Ot(A,b,V){if(b.image.length!==6)return;const ht=Et(A,b),st=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+V);const _t=i.get(st);if(st.version!==_t.__version||ht===!0){e.activeTexture(s.TEXTURE0+V);const yt=de.getPrimaries(de.workingColorSpace),Q=b.colorSpace===zi?null:de.getPrimaries(b.colorSpace),tt=b.colorSpace===zi||yt===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);const xt=b.isCompressedTexture||b.image[0].isCompressedTexture,L=b.image[0]&&b.image[0].isDataTexture,it=[];for(let Ct=0;Ct<6;Ct++)!xt&&!L?it[Ct]=v(b.image[Ct],!0,n.maxCubemapSize):it[Ct]=L?b.image[Ct].image:b.image[Ct],it[Ct]=Xt(b,it[Ct]);const Z=it[0],Mt=o.convert(b.format,b.colorSpace),gt=o.convert(b.type);let vt=w(b.internalFormat,Mt,gt,b.normalized,b.colorSpace);const zt=b.isVideoTexture!==!0,oe=_t.__version===void 0||ht===!0,pt=st.dataReady;let Ht=E(b,Z);ct(s.TEXTURE_CUBE_MAP,b);let ne;if(b.isDepthTexture){if(vt=x(b.format===on,b.type),oe)if(zt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,vt,Z.width,Z.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,vt,Z.width,Z.height,0,Mt,gt,null)}else if(xt){zt&&oe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ht,vt,Z.width,Z.height);for(let Ct=0;Ct<6;Ct++){ne=it[Ct].mipmaps;for(let xe=0;xe<ne.length;xe++){const ze=ne[xe];b.format!==Ci?Mt!==null?zt?pt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,xe,0,0,ze.width,ze.height,Mt,ze.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,xe,vt,ze.width,ze.height,0,ze.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,xe,0,0,ze.width,ze.height,Mt,gt,ze.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,xe,vt,ze.width,ze.height,0,Mt,gt,ze.data)}}}else{if(ne=b.mipmaps,zt&&oe){ne.length>0&&Ht++;const Ct=Zt(it[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ht,vt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(L){zt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,it[Ct].width,it[Ct].height,Mt,gt,it[Ct].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,vt,it[Ct].width,it[Ct].height,0,Mt,gt,it[Ct].data);for(let xe=0;xe<ne.length;xe++){const $i=ne[xe].image[Ct].image;zt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,xe+1,0,0,$i.width,$i.height,Mt,gt,$i.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,xe+1,vt,$i.width,$i.height,0,Mt,gt,$i.data)}}else{zt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,Mt,gt,it[Ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,vt,Mt,gt,it[Ct]);for(let xe=0;xe<ne.length;xe++){const ze=ne[xe];zt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,xe+1,0,0,Mt,gt,ze.image[Ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,xe+1,vt,Mt,gt,ze.image[Ct])}}}S(b)&&b.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),_t.__version=st.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Ut(A,b,V,ht,st,_t){const yt=o.convert(V.format,V.colorSpace),Q=o.convert(V.type),tt=w(V.internalFormat,yt,Q,V.normalized,V.colorSpace),xt=i.get(b),L=i.get(V);if(L.__renderTarget=b,!xt.__hasExternalTextures){const it=Math.max(1,b.width>>_t),Z=Math.max(1,b.height>>_t);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,_t,tt,it,Z,b.depth,0,yt,Q,null):e.texImage2D(st,_t,tt,it,Z,0,yt,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),wt(b)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,st,L.__webglTexture,0,Te(b)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ht,st,L.__webglTexture,_t),e.bindFramebuffer(s.FRAMEBUFFER,null)}function fe(A,b,V){if(s.bindRenderbuffer(s.RENDERBUFFER,A),b.depthBuffer){const ht=b.depthTexture,st=ht&&ht.isDepthTexture?ht.type:null,_t=x(b.stencilBuffer,st),yt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;wt(b)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te(b),_t,b.width,b.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te(b),_t,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,_t,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,A)}else{const ht=b.textures;for(let st=0;st<ht.length;st++){const _t=ht[st],yt=o.convert(_t.format,_t.colorSpace),Q=o.convert(_t.type),tt=w(_t.internalFormat,yt,Q,_t.normalized,_t.colorSpace);wt(b)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te(b),tt,b.width,b.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te(b),tt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,tt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function _e(A,b,V){const ht=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const st=i.get(b.depthTexture);st.__renderTarget=b;const _t=ht?b.depthTexture.image[0]:b.depthTexture.image;(!st.__webglTexture||_t.width!==b.width||_t.height!==b.height)&&(_t.width=b.width,_t.height=b.height,b.depthTexture.needsUpdate=!0),ht?F(b.depthTexture,0):Tt(b.depthTexture,0);const yt=st.__webglTexture,Q=Te(b),tt=ht?s.TEXTURE_CUBE_MAP_POSITIVE_X+V:s.TEXTURE_2D,xt=b.depthTexture.format===on?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===an)wt(b)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,tt,yt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,xt,tt,yt,0);else if(b.depthTexture.format===on)wt(b)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,tt,yt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,xt,tt,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(A){const b=i.get(A),V=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const ht=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ht){const st=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ht.removeEventListener("dispose",st)};ht.addEventListener("dispose",st),b.__depthDisposeCallback=st}b.__boundDepthTexture=ht}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let ht=0;ht<6;ht++)_e(b.__webglFramebuffer[ht],A,ht);else A.texture.mipmaps.length>0?_e(b.__webglFramebuffer[0],A,0):_e(b.__webglFramebuffer,A,0);else if(V){b.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[ht]),b.__webglDepthbuffer[ht]===void 0)b.__webglDepthbuffer[ht]=s.createRenderbuffer(),fe(b.__webglDepthbuffer[ht],A,!1);else{const st=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=b.__webglDepthbuffer[ht];s.bindRenderbuffer(s.RENDERBUFFER,_t),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,_t)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),fe(b.__webglDepthbuffer,A,!1);else{const st=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_t),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,_t)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ti(A,b,V){const ht=i.get(A);b!==void 0&&Ut(ht.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&je(A)}function di(A){const b=A.texture,V=i.get(A),ht=i.get(b);A.addEventListener("dispose",O),D(A);const st=A.textures,_t=A.isWebGLCubeRenderTarget===!0,yt=st.length>1;if(yt||(ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture()),ht.__version=b.version,a.memory.textures++),_t){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let tt=0;tt<b.mipmaps.length;tt++)V.__webglFramebuffer[Q][tt]=s.createFramebuffer()}else V.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)V.__webglFramebuffer[Q]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(yt)for(let Q=0,tt=st.length;Q<tt;Q++){const xt=i.get(st[Q]);xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&wt(A)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<st.length;Q++){const tt=st[Q];V.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);const xt=o.convert(tt.format,tt.colorSpace),L=o.convert(tt.type),it=w(tt.internalFormat,xt,L,tt.normalized,tt.colorSpace,A.isXRRenderTarget===!0),Z=Te(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,it,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),fe(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_t){e.bindTexture(s.TEXTURE_CUBE_MAP,ht.__webglTexture),ct(s.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0)for(let tt=0;tt<b.mipmaps.length;tt++)Ut(V.__webglFramebuffer[Q][tt],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else Ut(V.__webglFramebuffer[Q],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(b)?M(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let Q=0,tt=st.length;Q<tt;Q++){const xt=st[Q],L=i.get(xt);let it=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(it=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,L.__webglTexture),ct(it,xt),Ut(V.__webglFramebuffer,A,xt,s.COLOR_ATTACHMENT0+Q,it,0),S(xt)&&M(it)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,ht.__webglTexture),ct(Q,b),b.mipmaps.length>0)for(let tt=0;tt<b.mipmaps.length;tt++)Ut(V.__webglFramebuffer[tt],A,b,s.COLOR_ATTACHMENT0,Q,tt);else Ut(V.__webglFramebuffer,A,b,s.COLOR_ATTACHMENT0,Q,0);S(b)?M(Q):b.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&je(A)}function z(A){const b=A.textures;for(let V=0,ht=b.length;V<ht;V++){const st=b[V];if(S(st)&&st.mipmapsAutoUpdate===!0){const _t=T(A),yt=i.get(st).__webglTexture;e.bindTexture(_t,yt),M(_t),e.unbindTexture()}}}const ui=[];function Ee(A){if(A.samples>0){if(wt(A)===!1){const b=A.textures,V=A.width,ht=A.height;let st=s.COLOR_BUFFER_BIT;const _t=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=i.get(A),Q=b.length>1;if(Q)for(let xt=0;xt<b.length;xt++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let xt=0;xt<b.length;xt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);const L=i.get(b[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,L,0)}s.blitFramebuffer(0,0,V,ht,0,0,V,ht,st,s.NEAREST),c===!0&&(ui.length=0,ui.push(s.COLOR_ATTACHMENT0+xt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ui.push(_t),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ui))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let xt=0;xt<b.length;xt++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);const L=i.get(b[xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,L,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){const b=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Te(A){return Math.min(n.maxSamples,A.samples)}function wt(A){const b=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ne(A){const b=a.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function Xt(A,b){const V=A.colorSpace,ht=A.format,st=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==vo&&V!==zi&&(de.getTransfer(V)===Me?(ht!==Ci||st!==hi)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ge("WebGLTextures: Unsupported texture color space:",V)),b}function Zt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Kt,this.resetTextureUnits=ot,this.getTextureUnits=at,this.setTextureUnits=Nt,this.setTexture2D=Tt,this.setTexture2DArray=It,this.setTexture3D=R,this.setTextureCube=F,this.rebindTextures=ti,this.setupRenderTarget=di,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=wt,this.dispose=q}function k0(s,t){function e(i,n=zi){let o;const a=de.getTransfer(n);if(i===hi)return s.UNSIGNED_BYTE;if(i===ur)return s.UNSIGNED_SHORT_4_4_4_4;if(i===fr)return s.UNSIGNED_SHORT_5_5_5_1;if(i===bc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===yc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===xc)return s.BYTE;if(i===Mc)return s.SHORT;if(i===gs)return s.UNSIGNED_SHORT;if(i===dr)return s.INT;if(i===Li)return s.UNSIGNED_INT;if(i===Ai)return s.FLOAT;if(i===Ii)return s.HALF_FLOAT;if(i===Sc)return s.ALPHA;if(i===wc)return s.RGB;if(i===Ci)return s.RGBA;if(i===an)return s.DEPTH_COMPONENT;if(i===on)return s.DEPTH_STENCIL;if(i===pr)return s.RED;if(i===mr)return s.RED_INTEGER;if(i===xn)return s.RG;if(i===gr)return s.RG_INTEGER;if(i===_r)return s.RGBA_INTEGER;if(i===ro||i===lo||i===co||i===ho)if(a===Me)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===ro)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===co)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ho)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===ro)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===co)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ho)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ca||i===Ra||i===Pa||i===La)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Ca)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ra)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pa)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===La)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ia||i===Da||i===Na||i===Ua||i===Fa||i===mo||i===ka)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Ia||i===Da)return a===Me?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Na)return a===Me?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ua)return o.COMPRESSED_R11_EAC;if(i===Fa)return o.COMPRESSED_SIGNED_R11_EAC;if(i===mo)return o.COMPRESSED_RG11_EAC;if(i===ka)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Oa||i===Ba||i===za||i===Ga||i===Ha||i===Va||i===Wa||i===Xa||i===qa||i===Ya||i===$a||i===Ka||i===Za||i===Ja)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Oa)return a===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ba)return a===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===za)return a===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ga)return a===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ha)return a===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Va)return a===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wa)return a===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xa)return a===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qa)return a===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ya)return a===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$a)return a===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ka)return a===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Za)return a===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ja)return a===Me?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qa||i===ja||i===tr)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Qa)return a===Me?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ja)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tr)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===er||i===ir||i===go||i===nr)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===er)return o.COMPRESSED_RED_RGTC1_EXT;if(i===ir)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===go)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nr)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const O0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B0=`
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

}`;class z0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Gc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new qi({vertexShader:O0,fragmentShader:B0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new I(new $t(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class G0 extends Mn{constructor(t,e){super();const i=this;let n=null,o=1,a=null,r="local-floor",c=1,l=null,h=null,p=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",u=new z0,m={},v=e.getContextAttributes();let S=null,M=null;const T=[],w=[],x=new ut;let E=null,D=null;const P=new pi;P.viewport=new Ce;const U=new pi;U.viewport=new Ce;const O=[P,U],X=new Zd;let N=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Tt=T[j];return Tt===void 0&&(Tt=new qo,T[j]=Tt),Tt.getTargetRaySpace()},this.getControllerGrip=function(j){let Tt=T[j];return Tt===void 0&&(Tt=new qo,T[j]=Tt),Tt.getGripSpace()},this.getHand=function(j){let Tt=T[j];return Tt===void 0&&(Tt=new qo,T[j]=Tt),Tt.getHandSpace()};function J(j){const Tt=w.indexOf(j.inputSource);if(Tt===-1)return;const It=T[Tt];It!==void 0&&(It.update(j.inputSource,j.frame,l||a),It.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){n.removeEventListener("select",J),n.removeEventListener("selectstart",J),n.removeEventListener("selectend",J),n.removeEventListener("squeeze",J),n.removeEventListener("squeezestart",J),n.removeEventListener("squeezeend",J),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",lt);for(let j=0;j<T.length;j++){const Tt=w[j];Tt!==null&&(w[j]=null,T[j].disconnect(Tt))}N=null,q=null,u.reset();for(const j in m)delete m[j];if(t.setRenderTarget(S),f=null,d=null,p=null,n=null,M=null,Kt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),D!==null){const j=D.camera;j.fov=D.fov,j.zoom=D.zoom,j.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){o=j,i.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){r=j,i.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(n,e)),p},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(j){if(n=j,n!==null){if(S=t.getRenderTarget(),n.addEventListener("select",J),n.addEventListener("selectstart",J),n.addEventListener("selectend",J),n.addEventListener("squeeze",J),n.addEventListener("squeezestart",J),n.addEventListener("squeezeend",J),n.addEventListener("end",H),n.addEventListener("inputsourceschange",lt),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,R=null,F=null;v.depth&&(F=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=v.stencil?on:an,R=v.stencil?qn:Li);const B={colorFormat:e.RGBA8,depthFormat:F,scaleFactor:o};p=this.getBinding(),d=p.createProjectionLayer(B),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Ri(d.textureWidth,d.textureHeight,{format:Ci,type:hi,depthTexture:new Yn(d.textureWidth,d.textureHeight,R,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const It={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(n,e,It),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ri(f.framebufferWidth,f.framebufferHeight,{format:Ci,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(r),Kt.setContext(n),Kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function lt(j){for(let Tt=0;Tt<j.removed.length;Tt++){const It=j.removed[Tt],R=w.indexOf(It);R>=0&&(w[R]=null,T[R].disconnect(It))}for(let Tt=0;Tt<j.added.length;Tt++){const It=j.added[Tt];let R=w.indexOf(It);if(R===-1){for(let B=0;B<T.length;B++)if(B>=w.length){w.push(It),R=B;break}else if(w[B]===null){w[B]=It,R=B;break}if(R===-1)break}const F=T[R];F&&F.connect(It)}}function K(j,Tt){Tt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Tt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(n===null)return;let Tt=j.near,It=j.far;u.texture!==null&&(u.depthNear>0&&(Tt=u.depthNear),u.depthFar>0&&(It=u.depthFar)),X.near=U.near=P.near=Tt,X.far=U.far=P.far=It,(N!==X.near||q!==X.far)&&(n.updateRenderState({depthNear:X.near,depthFar:X.far}),N=X.near,q=X.far),X.layers.mask=j.layers.mask|6,P.layers.mask=X.layers.mask&-5,U.layers.mask=X.layers.mask&-3;const R=j.parent,F=X.cameras;K(X,R);for(let B=0;B<F.length;B++)K(F[B],R);X.projectionMatrix.copy(P.projectionMatrix),X.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&j.isPerspectiveCamera&&(D={camera:j,fov:j.fov,zoom:j.zoom}),ot(j,X,R)};function ot(j,Tt,It){It===null?j.matrix.copy(Tt.matrixWorld):(j.matrix.copy(It.matrixWorld),j.matrix.invert(),j.matrix.multiply(Tt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Tt.projectionMatrix),j.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=vs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(j){c=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(X)},this.getCameraTexture=function(j){return m[j]};let at=null;function Nt(j,Tt){if(h=Tt.getViewerPose(l||a),g=Tt,h!==null){const It=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let R=!1;It.length!==X.cameras.length&&(X.cameras.length=0,R=!0);for(let et=0;et<It.length;et++){const ct=It[et];let Et=null;if(f!==null)Et=f.getViewport(ct);else{const At=p.getViewSubImage(d,ct);Et=At.viewport,et===0&&(t.setRenderTargetTextures(M,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(M))}let mt=O[et];mt===void 0&&(mt=new pi,mt.layers.enable(et),mt.viewport=new Ce,O[et]=mt),mt.matrix.fromArray(ct.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(ct.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Et.x,Et.y,Et.width,Et.height),et===0&&(X.matrix.copy(mt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),R===!0&&X.cameras.push(mt)}const F=n.enabledFeatures;if(F&&F.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){p=i.getBinding();const et=p.getDepthInformation(It[0]);et&&et.isValid&&et.texture&&u.init(et,n.renderState)}if(F&&F.includes("camera-access")&&_){t.state.unbindTexture(),p=i.getBinding();for(let et=0;et<It.length;et++){const ct=It[et].camera;if(ct){let Et=m[ct];Et||(Et=new Gc,m[ct]=Et);const mt=p.getCameraImage(ct);Et.sourceTexture=mt}}}}for(let It=0;It<T.length;It++){const R=w[It],F=T[It];R!==null&&F!==void 0&&F.update(R,Tt,l||a)}at&&at(j,Tt),Tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Tt}),g=null}const Kt=new qc;Kt.setAnimationLoop(Nt),this.setAnimationLoop=function(j){at=j},this.dispose=function(){}}}const H0=new Se,ih=new jt;ih.set(-1,0,0,0,1,0,0,0,1);function V0(s,t){function e(u,m){u.matrixAutoUpdate===!0&&u.updateMatrix(),m.value.copy(u.matrix)}function i(u,m){m.color.getRGB(u.fogColor.value,Hc(s)),m.isFog?(u.fogNear.value=m.near,u.fogFar.value=m.far):m.isFogExp2&&(u.fogDensity.value=m.density)}function n(u,m,v,S,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?o(u,m):m.isMeshLambertMaterial?(o(u,m),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(o(u,m),p(u,m)):m.isMeshPhongMaterial?(o(u,m),h(u,m),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(o(u,m),d(u,m),m.isMeshPhysicalMaterial&&f(u,m,M)):m.isMeshMatcapMaterial?(o(u,m),g(u,m)):m.isMeshDepthMaterial?o(u,m):m.isMeshDistanceMaterial?(o(u,m),_(u,m)):m.isMeshNormalMaterial?o(u,m):m.isLineBasicMaterial?(a(u,m),m.isLineDashedMaterial&&r(u,m)):m.isPointsMaterial?c(u,m,v,S):m.isSpriteMaterial?l(u,m):m.isShadowMaterial?(u.color.value.copy(m.color),u.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(u,m){u.opacity.value=m.opacity,m.color&&u.diffuse.value.copy(m.color),m.emissive&&u.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(u.map.value=m.map,e(m.map,u.mapTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,e(m.alphaMap,u.alphaMapTransform)),m.bumpMap&&(u.bumpMap.value=m.bumpMap,e(m.bumpMap,u.bumpMapTransform),u.bumpScale.value=m.bumpScale,m.side===Je&&(u.bumpScale.value*=-1)),m.normalMap&&(u.normalMap.value=m.normalMap,e(m.normalMap,u.normalMapTransform),u.normalScale.value.copy(m.normalScale),m.side===Je&&u.normalScale.value.negate()),m.displacementMap&&(u.displacementMap.value=m.displacementMap,e(m.displacementMap,u.displacementMapTransform),u.displacementScale.value=m.displacementScale,u.displacementBias.value=m.displacementBias),m.emissiveMap&&(u.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,u.emissiveMapTransform)),m.specularMap&&(u.specularMap.value=m.specularMap,e(m.specularMap,u.specularMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest);const v=t.get(m),S=v.envMap,M=v.envMapRotation;S&&(u.envMap.value=S,u.envMapRotation.value.setFromMatrix4(H0.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(ih),u.reflectivity.value=m.reflectivity,u.ior.value=m.ior,u.refractionRatio.value=m.refractionRatio),m.lightMap&&(u.lightMap.value=m.lightMap,u.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,u.lightMapTransform)),m.aoMap&&(u.aoMap.value=m.aoMap,u.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,u.aoMapTransform))}function a(u,m){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,m.map&&(u.map.value=m.map,e(m.map,u.mapTransform))}function r(u,m){u.dashSize.value=m.dashSize,u.totalSize.value=m.dashSize+m.gapSize,u.scale.value=m.scale}function c(u,m,v,S){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,u.size.value=m.size*v,u.scale.value=S*.5,m.map&&(u.map.value=m.map,e(m.map,u.uvTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,e(m.alphaMap,u.alphaMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest)}function l(u,m){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,u.rotation.value=m.rotation,m.map&&(u.map.value=m.map,e(m.map,u.mapTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,e(m.alphaMap,u.alphaMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest)}function h(u,m){u.specular.value.copy(m.specular),u.shininess.value=Math.max(m.shininess,1e-4)}function p(u,m){m.gradientMap&&(u.gradientMap.value=m.gradientMap)}function d(u,m){u.metalness.value=m.metalness,m.metalnessMap&&(u.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,u.metalnessMapTransform)),u.roughness.value=m.roughness,m.roughnessMap&&(u.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,u.roughnessMapTransform)),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)}function f(u,m,v){u.ior.value=m.ior,m.diffuseRoughness>0&&(u.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),m.sheen>0&&(u.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),u.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(u.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,u.sheenColorMapTransform)),m.sheenRoughnessMap&&(u.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,u.sheenRoughnessMapTransform))),m.clearcoat>0&&(u.clearcoat.value=m.clearcoat,u.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(u.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,u.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(u.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Je&&u.clearcoatNormalScale.value.negate())),m.dispersion>0&&(u.dispersion.value=m.dispersion),m.retroreflectivity>0&&(u.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(u.iridescence.value=m.iridescence,u.iridescenceIOR.value=m.iridescenceIOR,u.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(u.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,u.iridescenceMapTransform)),m.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),m.transmission>0&&(u.transmission.value=m.transmission,u.transmissionSamplerMap.value=v.texture,u.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(u.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,u.transmissionMapTransform)),u.thickness.value=m.thickness,m.thicknessMap&&(u.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=m.attenuationDistance,u.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(u.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(u.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=m.specularIntensity,u.specularColor.value.copy(m.specularColor),m.specularColorMap&&(u.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,u.specularColorMapTransform)),m.specularIntensityMap&&(u.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,u.specularIntensityMapTransform))}function g(u,m){m.matcap&&(u.matcap.value=m.matcap)}function _(u,m){const v=t.get(m).light;u.referencePosition.value.setFromMatrixPosition(v.matrixWorld),u.nearDistance.value=v.shadow.camera.near,u.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function W0(s,t,e,i){let n={},o={};function a(v,S){const M=S.program;i.uniformBlockBinding(v,M,n[v.id])}function r(v,S){let M=n[v.id];M===void 0&&(g(v),M=c(v),n[v.id]=M,v.addEventListener("dispose",u));const T=S.program;i.updateUBOMapping(v,T);const w=t.render.frame;o[v.id]!==w&&(l(v),o[v.id]=w)}function c(v){const S=s.createBuffer(),M=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,M,T),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function l(v){const S=n[v.id],M=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let w=0,x=M.length;w<x;w++){const E=M[w];if(Array.isArray(E))for(let D=0,P=E.length;D<P;D++)h(E[D],w,D,T);else h(E,w,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,S,M,T){if(d(v,S,M,T)===!0){const w=v.__offset,x=v.value;if(Array.isArray(x)){let E=0;for(let D=0;D<x.length;D++){const P=x[D],U=_(P,!0);p(P,v.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,v.__data)}}function p(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function d(v,S,M,T){const w=v.value,x=S+"_"+M;if(Array.isArray(w)){T[x]===void 0&&(T[x]=[]);const E=T[x];let D=!1;for(let P=0;P<w.length;P++)f(w[P],E,P)===!0&&(D=!0);return D}return f(w,T,x)}function f(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{const T=S[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function g(v){const S=v.uniforms;let M=0;const T=16;for(let x=0,E=S.length;x<E;x++){const D=Array.isArray(S[x])?S[x]:[S[x]];for(let P=0,U=D.length;P<U;P++){const O=D[P],X=Array.isArray(O.value)?O.value:[O.value],N=Array.isArray(S[x])||Array.isArray(O.value);let q=M;for(let H=0,lt=X.length;H<lt;H++){const K=X[H],ot=_(K,N),at=M%T,Nt=at%ot.boundary,Kt=at+Nt;M+=Nt,Kt!==0&&T-Kt<ot.storage&&(M+=T-Kt),H===0&&(q=M),M+=ot.storage}const J=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new J((M-q)/Float32Array.BYTES_PER_ELEMENT),O.__offset=q}}const w=M%T;return w>0&&(M+=T-w),v.__size=M,v.__cache={},this}function _(v,S){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function u(v){const S=v.target;S.removeEventListener("dispose",u),s.deleteBuffer(n[S.id]),delete n[S.id],delete o[S.id]}function m(){for(const v in n)s.deleteBuffer(n[v]);n={},o={}}return{bind:a,update:r,dispose:m}}const X0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ei=null;function q0(){return Ei===null&&(Ei=new kc(X0,16,16,xn,Ii),Ei.name="DFG_LUT",Ei.minFilter=We,Ei.magFilter=We,Ei.wrapS=Gi,Ei.wrapT=Gi,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}class Y0{constructor(t={}){const{canvas:e=$h(),context:i=null,depth:n=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:f=hi}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const _=f,u=new Set([_r,gr,mr]),m=new Set([hi,Li,gs,qn,ur,fr]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let T=null,w=null;const x=[],E=[];let D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let U=!1,O=null,X=null,N=null,q=null;this._outputColorSpace=Re;let J=0,H=0,lt=null,K=-1,ot=null;const at=new Ce,Nt=new Ce;let Kt=null;const j=new Wt(0);let Tt=0,It=e.width,R=e.height,F=1,B=null,rt=null;const et=new Ce(0,0,It,R),ct=new Ce(0,0,It,R);let Et=!1;const mt=new xs,At=new Er;let Gt=!1,Ot=!1;const Ut=new Se,fe=new C,_e=new Ce,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ti=!1;function di(){return lt===null?F:1}let z=i;function ui(y,k){return e.getContext(y,k)}let Ee,Te,wt,Ne,Xt,Zt,A,b,V,ht,st,_t,yt,Q,tt,xt,L,it,Z,Mt,gt,vt,zt;try{const y={alpha:!0,depth:n,stencil:o,antialias:r,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${cr}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),z===null){const k="webgl2";if(z=ui(k,y),z===null)throw ui(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(y){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),ge("WebGLRenderer: "+y.message),y}function oe(){Ee=new Zp(z),Ee.init(),gt=new k0(z,Ee),Te=new Bp(z,Ee,t,gt),wt=new U0(z,Ee),Te.reversedDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),X=z.createFramebuffer(),N=z.createFramebuffer(),q=z.createFramebuffer(),Ne=new jp(z),Xt=new b0,Zt=new F0(z,Ee,wt,Xt,Te,gt,Ne),A=new Kp(P),b=new tu(z),vt=new kp(z,b),V=new Jp(z,b,Ne,vt),ht=new em(z,V,b,vt,Ne),it=new tm(z,Te,Zt),tt=new zp(Xt),st=new M0(P,A,Ee,Te,vt,tt),_t=new V0(P,Xt),yt=new S0,Q=new R0(Ee),L=new Fp(P,A,wt,ht,g,c),xt=new N0(P,ht,Te),zt=new W0(z,Ne,Te,wt),Z=new Op(z,Ee,Ne),Mt=new Qp(z,Ee,Ne),Ne.programs=st.programs,P.capabilities=Te,P.extensions=Ee,P.properties=Xt,P.renderLists=yt,P.shadowMap=xt,P.state=wt,P.info=Ne}_!==hi&&(D=new nm(_,e.width,e.height,r,n,o));const pt=new G0(P,z);this.xr=pt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const y=Ee.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Ee.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(y){y!==void 0&&(F=y,this.setSize(It,R,!1))},this.getSize=function(y){return y.set(It,R)},this.setSize=function(y,k,Y=!0){if(pt.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}It=y,R=k,e.width=Math.floor(y*F),e.height=Math.floor(k*F),Y===!0&&(e.style.width=y+"px",e.style.height=k+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,y,k)},this.getDrawingBufferSize=function(y){return y.set(It*F,R*F).floor()},this.setDrawingBufferSize=function(y,k,Y){It=y,R=k,F=Y,e.width=Math.floor(y*Y),e.height=Math.floor(k*Y),this.setViewport(0,0,y,k)},this.setEffects=function(y){if(_===hi){ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let k=0;k<y.length;k++)if(y[k].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(at)},this.getViewport=function(y){return y.copy(et)},this.setViewport=function(y,k,Y,G){y.isVector4?et.set(y.x,y.y,y.z,y.w):et.set(y,k,Y,G),wt.viewport(at.copy(et).multiplyScalar(di()).round())},this.getScissor=function(y){return y.copy(ct)},this.setScissor=function(y,k,Y,G){y.isVector4?ct.set(y.x,y.y,y.z,y.w):ct.set(y,k,Y,G),wt.scissor(Nt.copy(ct).multiplyScalar(di()).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(y){wt.setScissorTest(Et=y)},this.setOpaqueSort=function(y){B=y},this.setTransparentSort=function(y){rt=y},this.getClearColor=function(y){return y.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(y=!0,k=!0,Y=!0){let G=0;if(y){let W=!1;if(lt!==null){const St=lt.texture.format;W=u.has(St)}if(W){const St=lt.texture.type,Dt=m.has(St),bt=L.getClearColor(),Pt=L.getClearAlpha(),Bt=bt.r,te=bt.g,ce=bt.b;Dt?(v[0]=Bt,v[1]=te,v[2]=ce,v[3]=Pt,z.clearBufferuiv(z.COLOR,0,v)):(S[0]=Bt,S[1]=te,S[2]=ce,S[3]=Pt,z.clearBufferiv(z.COLOR,0,S))}else G|=z.COLOR_BUFFER_BIT}k&&(G|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&z.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),O=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),L.dispose(),yt.dispose(),Q.dispose(),Zt.dispose(),Xt.dispose(),A.dispose(),ht.dispose(),V.dispose(),vt.dispose(),zt.dispose(),st.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Fr),pt.removeEventListener("sessionend",kr),hn.stop()};function Ht(y){y.preventDefault(),bo("WebGLRenderer: Context Lost."),U=!0}function ne(){bo("WebGLRenderer: Context Restored."),U=!1;const y=Ne.autoReset,k=xt.enabled,Y=xt.autoUpdate,G=xt.needsUpdate,W=xt.type;oe(),Ne.autoReset=y,xt.enabled=k,xt.autoUpdate=Y,xt.needsUpdate=G,xt.type=W}function Ct(y){ge("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function xe(y){const k=y.target;k.removeEventListener("dispose",xe),ze(k)}function ze(y){$i(y),Xt.remove(y)}function $i(y){const k=Xt.get(y).programs;k!==void 0&&(k.forEach(function(Y){st.releaseProgram(Y)}),y.isShaderMaterial&&st.releaseShaderCache(y))}this.renderBufferDirect=function(y,k,Y,G,W,St){k===null&&(k=je);const Dt=W.isMesh&&W.matrixWorld.determinantAffine()<0,bt=uh(y,k,Y,G,W);wt.setMaterial(G,Dt);let Pt=Y.index,Bt=1;if(G.wireframe===!0){if(Pt=V.getWireframeAttribute(Y),Pt===void 0)return;Bt=2}const te=Y.drawRange,ce=Y.attributes.position;let Ft=te.start*Bt,he=(te.start+te.count)*Bt;St!==null&&(Ft=Math.max(Ft,St.start*Bt),he=Math.min(he,(St.start+St.count)*Bt)),Pt!==null?(Ft=Math.max(Ft,0),he=Math.min(he,Pt.count)):ce!=null&&(Ft=Math.max(Ft,0),he=Math.min(he,ce.count));const Pe=he-Ft;if(Pe<0||Pe===1/0)return;vt.setup(W,G,bt,Y,Pt);let we,ye=Z;if(Pt!==null&&(we=b.get(Pt),ye=Mt,ye.setIndex(we)),W.isMesh)G.wireframe===!0?(wt.setLineWidth(G.wireframeLinewidth*di()),ye.setMode(z.LINES)):ye.setMode(z.TRIANGLES);else if(W.isLine){let Ye=G.linewidth;Ye===void 0&&(Ye=1),wt.setLineWidth(Ye*di()),W.isLineSegments?ye.setMode(z.LINES):W.isLineLoop?ye.setMode(z.LINE_LOOP):ye.setMode(z.LINE_STRIP)}else W.isPoints?ye.setMode(z.POINTS):W.isSprite&&ye.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))ye.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Ye=W._multiDrawStarts,kt=W._multiDrawCounts,ei=W._multiDrawCount,ve=Pt?b.get(Pt).bytesPerElement:1,dn=Xt.get(G).currentProgram.getUniforms();for(let $e=0;$e<ei;$e++)dn.setValue(z,"_gl_DrawID",$e),ye.render(Ye[$e]/ve,kt[$e])}else if(W.isInstancedMesh)ye.renderInstances(Ft,Pe,W.count);else if(Y.isInstancedBufferGeometry){const Ye=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,kt=Math.min(Y.instanceCount,Ye);ye.renderInstances(Ft,Pe,kt)}else ye.render(Ft,Pe)};function Ur(y,k,Y,G){O!==null&&y.isNodeMaterial&&O.setObject(G,y),Gt===!0&&tt.setState(y,Y,!1),y.transparent===!0&&y.side===Ie&&y.forceSinglePass===!1?(y.side=Je,y.needsUpdate=!0,Qn(y,k,G),y.side=Wi,y.needsUpdate=!0,Qn(y,k,G),y.side=Ie):Qn(y,k,G)}this.compile=function(y,k,Y=null){Y===null&&(Y=y),O!==null&&O.renderStart(y,k,Y),w=Q.get(Y),w.init(k),E.push(w),Y.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),y!==Y&&y.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),Ot=this.localClippingEnabled,Gt=tt.init(this.clippingPlanes,Ot),Gt===!0&&tt.setGlobalState(this.clippingPlanes,k),O!==null&&xt.render(w.state.shadowsArray,Y,k);const G=new Set;return y.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const St=W.material;if(St)if(Array.isArray(St))for(let Dt=0;Dt<St.length;Dt++){const bt=St[Dt];Ur(bt,Y,k,W),G.add(bt)}else Ur(St,Y,k,W),G.add(St)}),w=E.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(y,k,Y=null){const G=this.compile(y,k,Y);return new Promise(W=>{function St(){if(G.forEach(function(Dt){const Pt=Xt.get(Dt).currentProgram;(Pt===void 0||Pt.isReady())&&G.delete(Dt)}),G.size===0){W(y);return}setTimeout(St,10)}Ee.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Uo=null;function hh(y){Uo&&Uo(y)}function Fr(){hn.stop()}function kr(){hn.start()}const hn=new qc;hn.setAnimationLoop(hh),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(y){Uo=y,pt.setAnimationLoop(y),y===null?hn.stop():hn.start()},pt.addEventListener("sessionstart",Fr),pt.addEventListener("sessionend",kr),this.render=function(y,k){if(k!==void 0&&k.isCamera!==!0){ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(y,k);const Y=pt.enabled===!0&&pt.isPresenting===!0,G=D!==null&&(lt===null||Y)&&D.begin(P,lt);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(k),k=pt.getCamera()),y.isScene===!0&&y.onBeforeRender(P,y,k,lt),w=Q.get(y,E.length),w.init(k),w.state.textureUnits=Zt.getTextureUnits(),E.push(w),Ut.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?At.setFromArrayCamera(k):mt.setFromProjectionMatrix(Ut,bi,k.reversedDepth),Ot=this.localClippingEnabled,Gt=tt.init(this.clippingPlanes,Ot),T=yt.get(y,x.length),T.init(),x.push(T),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){const Dt=P.xr.getDepthSensingMesh();Dt!==null&&Fo(Dt,k,-1/0,P.sortObjects)}Fo(y,k,0,P.sortObjects),T.finish(),O!==null&&O.updateLights(w.state.lightsArray),P.sortObjects===!0&&T.sort(B,rt),ti=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,ti&&L.addToRenderList(T,y),this.info.autoReset===!0&&this.info.reset(),Gt===!0&&tt.beginShadows();const W=w.state.shadowsArray;if(xt.render(W,y,k),Gt===!0&&tt.endShadows(),(G&&D.hasRenderPass())===!1){const Dt=T.opaque,bt=T.transmissive;if(w.setupLights(),k.isArrayCamera){const Pt=k.cameras;if(bt.length>0)for(let Bt=0,te=Pt.length;Bt<te;Bt++){const ce=Pt[Bt];Br(Dt,bt,y,ce)}ti&&L.render(y);for(let Bt=0,te=Pt.length;Bt<te;Bt++){const ce=Pt[Bt];Or(T,y,ce,ce.viewport)}}else bt.length>0&&Br(Dt,bt,y,k),ti&&L.render(y),Or(T,y,k)}lt!==null&&H===0&&(Zt.updateMultisampleRenderTarget(lt),Zt.updateRenderTargetMipmap(lt)),G&&D.end(P),y.isScene===!0&&y.onAfterRender(P,y,k),vt.resetDefaultState(),K=-1,ot=null,E.pop(),E.length>0?(w=E[E.length-1],Zt.setTextureUnits(w.state.textureUnits),Gt===!0&&tt.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,O!==null&&O.renderEnd()};function Fo(y,k,Y,G){if(y.visible===!1)return;if(y.layers.test(k.layers)){if(y.isGroup)Y=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(k);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){const Dt=k.isArrayCamera?At:mt;if(!y.frustumCulled||y.intersectsFrustum(Dt)){G&&_e.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ut);const bt=ht.update(y),Pt=y.material;Pt.visible&&T.push(y,bt,Pt,Y,_e.z,null,k)}}else if(y.isMesh||y.isLine||y.isPoints){const Dt=k.isArrayCamera?At:mt;if(!y.frustumCulled||y.intersectsFrustum(Dt)){const bt=ht.update(y),Pt=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),_e.copy(y.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),_e.copy(bt.boundingSphere.center)),_e.applyMatrix4(y.matrixWorld).applyMatrix4(Ut)),Array.isArray(Pt)){const Bt=bt.groups;for(let te=0,ce=Bt.length;te<ce;te++){const Ft=Bt[te],he=Pt[Ft.materialIndex];he&&he.visible&&T.push(y,bt,he,Y,_e.z,Ft,k)}}else Pt.visible&&T.push(y,bt,Pt,Y,_e.z,null,k)}}}const St=y.children;for(let Dt=0,bt=St.length;Dt<bt;Dt++)Fo(St[Dt],k,Y,G)}function Or(y,k,Y,G){const{opaque:W,transmissive:St,transparent:Dt}=y;w.setupLightsView(Y),Gt===!0&&tt.setGlobalState(P.clippingPlanes,Y),G&&wt.viewport(at.copy(G)),W.length>0&&Ss(W,k,Y),St.length>0&&Ss(St,k,Y),Dt.length>0&&Ss(Dt,k,Y),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Br(y,k,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){const Ft=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new Ri(1,1,{generateMipmaps:!0,type:Ft?Ii:hi,minFilter:sn,samples:Math.max(4,Te.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}const St=w.state.transmissionRenderTarget[G.id],Dt=G.viewport||at;St.setSize(Dt.z*P.transmissionResolutionScale,Dt.w*P.transmissionResolutionScale);const bt=P.getRenderTarget(),Pt=P.getActiveCubeFace(),Bt=P.getActiveMipmapLevel();P.setRenderTarget(St),P.getClearColor(j),Tt=P.getClearAlpha(),Tt<1&&P.setClearColor(16777215,.5),P.clear(),ti&&L.render(Y);const te=P.toneMapping;P.toneMapping=Hi;const ce=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),Gt===!0&&tt.setGlobalState(P.clippingPlanes,G),Ss(y,Y,G),Zt.updateMultisampleRenderTarget(St),Zt.updateRenderTargetMipmap(St),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let he=0,Pe=k.length;he<Pe;he++){const we=k[he],{object:ye,geometry:Ye,material:kt,group:ei}=we;if(kt.side===Ie&&ye.layers.test(G.layers)){const ve=kt.side;kt.side=Je,kt.needsUpdate=!0,zr(ye,Y,G,Ye,kt,ei),kt.side=ve,kt.needsUpdate=!0,Ft=!0}}Ft===!0&&(Zt.updateMultisampleRenderTarget(St),Zt.updateRenderTargetMipmap(St))}P.setRenderTarget(bt,Pt,Bt),P.setClearColor(j,Tt),ce!==void 0&&(G.viewport=ce),P.toneMapping=te}function Ss(y,k,Y){const G=k.isScene===!0?k.overrideMaterial:null;for(let W=0,St=y.length;W<St;W++){const Dt=y[W],{object:bt,geometry:Pt,group:Bt}=Dt;let te=Dt.material;te.allowOverride===!0&&G!==null&&(te=G),bt.layers.test(Y.layers)&&zr(bt,k,Y,Pt,te,Bt)}}function zr(y,k,Y,G,W,St){O!==null&&W.isNodeMaterial&&O.setObject(y,W),y.onBeforeRender(P,k,Y,G,W,St),y.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),W.onBeforeRender(P,k,Y,G,y,St),W.transparent===!0&&W.side===Ie&&W.forceSinglePass===!1?(W.side=Je,W.needsUpdate=!0,P.renderBufferDirect(Y,k,G,W,y,St),W.side=Wi,W.needsUpdate=!0,P.renderBufferDirect(Y,k,G,W,y,St),W.side=Ie):P.renderBufferDirect(Y,k,G,W,y,St),y.onAfterRender(P,k,Y,G,W,St)}function Gr(y){let k=0;for(const Y of y)Y.texture!==null&&k++;return k}function Qn(y,k,Y){k.isScene!==!0&&(k=je);const G=Xt.get(y),W=w.state.lights,St=w.state.shadowsArray,Dt=W.state.version,bt=st.getParameters(y,W.state,St,k,Y,w.state.lightProbeGridArray),Pt=st.getProgramCacheKey(bt);let Bt=G.programs;G.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?k.environment:null,G.fog=k.fog;const te=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;G.envMap=A.get(y.envMap||G.environment,te),G.envMapRotation=G.environment!==null&&y.envMap===null?k.environmentRotation:y.envMapRotation,Bt===void 0&&(y.addEventListener("dispose",xe),Bt=new Map,G.programs=Bt,G.programVariants=new Map);let ce=Bt.get(Pt);if(ce!==void 0){if(G.currentProgram===ce&&G.lightsStateVersion===Dt)return Vr(y,bt),ce}else bt.uniforms=st.getUniforms(y),O!==null&&y.isNodeMaterial&&O.build(y,Y,bt),y.onBeforeCompile(bt,P),ce=st.acquireProgram(bt,Pt),Bt.set(Pt,ce),G.uniforms=bt.uniforms;const Ft=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ft.clippingPlanes=tt.uniform),Vr(y,bt),G.needsLights=ph(y),G.lightsStateVersion=Dt,G.needsLights&&(Ft.ambientLightColor.value=W.state.ambient,Ft.lightProbe.value=W.state.probe,Ft.sunLights.value=W.state.sun,Ft.sunLightShadows.value=W.state.sunShadow,Ft.directionalLights.value=W.state.directional,Ft.directionalLightShadows.value=W.state.directionalShadow,Ft.spotLights.value=W.state.spot,Ft.spotLightShadows.value=W.state.spotShadow,Ft.rectAreaLights.value=W.state.rectArea,Ft.ltc_1.value=W.state.rectAreaLTC1,Ft.ltc_2.value=W.state.rectAreaLTC2,Ft.pointLights.value=W.state.point,Ft.pointLightShadows.value=W.state.pointShadow,Ft.hemisphereLights.value=W.state.hemi,Ft.sunShadowMatrix.value=W.state.sunShadowMatrix,Ft.sunShadowCascade.value=W.state.sunShadowCascade,Ft.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ft.spotLightMatrix.value=W.state.spotLightMatrix,Ft.spotLightMap.value=W.state.spotLightMap,Ft.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=Gr(w.state.lightProbeGridArray),G.currentProgram=ce,G.uniformsList=null,ce}function dh(y,k,Y,G,W){const St=Xt.get(y),Dt=St.currentProgram.id+","+G+","+W;let bt=St.programVariants.get(Dt);return bt===void 0?(bt=Qn(y,k,Y),St.programVariants.set(Dt,bt)):(St.currentProgram=bt,St.uniformsList=null,St.outputColorSpace=G,St.toneMapping=W),bt}function Hr(y){if(y.uniformsList===null){const k=y.currentProgram.getUniforms();y.uniformsList=fo.seqWithValue(k.seq,y.uniforms)}return y.uniformsList}function Vr(y,k){const Y=Xt.get(y);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function uh(y,k,Y,G,W){k.isScene!==!0&&(k=je),Zt.resetTextureUnits();const St=k.fog,Dt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?k.environment:null,bt=lt===null?P.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:de.workingColorSpace,Pt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Bt=A.get(G.envMap||Dt,Pt),te=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ce=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ft=!!Y.morphAttributes.position,he=!!Y.morphAttributes.normal,Pe=!!Y.morphAttributes.color;let we=Hi;G.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(we=P.toneMapping);const ye=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ye=ye!==void 0?ye.length:0,kt=Xt.get(G),ei=w.state.lights;if(Gt===!0&&(Ot===!0||y!==ot)){const Ae=y===ot&&G.id===K;tt.setState(G,y,Ae)}let ve=!1,dn=!1;G.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==ei.state.version||W.isBatchedMesh&&kt.batching===!1||!W.isBatchedMesh&&kt.batching===!0||W.isBatchedMesh&&kt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&kt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&kt.instancing===!1||!W.isInstancedMesh&&kt.instancing===!0||W.isSkinnedMesh&&kt.skinning===!1||!W.isSkinnedMesh&&kt.skinning===!0||W.isInstancedMesh&&kt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&kt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&kt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&kt.instancingMorph===!1&&W.morphTexture!==null||kt.envMap!==Bt||G.fog===!0&&kt.fog!==St||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==tt.numPlanes||kt.numIntersection!==tt.numIntersection)||kt.vertexAlphas!==te||kt.vertexTangents!==ce||kt.morphTargets!==Ft||kt.morphNormals!==he||kt.morphColors!==Pe||kt.morphTargetsCount!==Ye||kt.numLightProbeGrids!==Gr(w.state.lightProbeGridArray)?ve=!0:(kt.outputColorSpace!==bt||kt.toneMapping!==we)&&(dn=!0):(ve=!0,kt.__version=G.version);let $e=kt.currentProgram;(ve===!0||dn===!0)&&($e=dn===!0?dh(G,k,W,bt,we):Qn(G,k,W),O&&G.isNodeMaterial&&O.onUpdateProgram(G,$e,kt));let ws=!1,Ki=!1,un=!1;const pe=$e.getUniforms(),Xe=kt.uniforms;if(wt.useProgram($e.program)&&(ws=!0,Ki=!0,un=!0),G.id!==K&&(K=G.id,Ki=!0),ws||ot!==y){wt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),pe.setValue(z,"projectionMatrix",y.projectionMatrix),pe.setValue(z,"viewMatrix",y.matrixWorldInverse);const Ge=pe.map.cameraPosition;Ge!==void 0&&Ge.setValue(z,fe.setFromMatrixPosition(y.matrixWorld)),Te.logarithmicDepthBuffer&&pe.setValue(z,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&pe.setValue(z,"isOrthographic",y.isOrthographicCamera===!0),ot!==y&&(ot=y,Ki=!0,un=!0)}if(kt.needsLights&&(ei.state.sunShadowMap.length>0&&pe.setValue(z,"sunShadowMap",ei.state.sunShadowMap,Zt),ei.state.directionalShadowMap.length>0&&pe.setValue(z,"directionalShadowMap",ei.state.directionalShadowMap,Zt),ei.state.spotShadowMap.length>0&&pe.setValue(z,"spotShadowMap",ei.state.spotShadowMap,Zt),ei.state.pointShadowMap.length>0&&pe.setValue(z,"pointShadowMap",ei.state.pointShadowMap,Zt)),W.isSkinnedMesh){pe.setOptional(z,W,"bindMatrix"),pe.setOptional(z,W,"bindMatrixInverse");const Ae=W.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),pe.setValue(z,"boneTexture",Ae.boneTexture,Zt))}W.isBatchedMesh&&(pe.setOptional(z,W,"batchingTexture"),pe.setValue(z,"batchingTexture",W._matricesTexture,Zt),pe.setOptional(z,W,"batchingIdTexture"),pe.setValue(z,"batchingIdTexture",W._indirectTexture,Zt),pe.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&pe.setValue(z,"batchingColorTexture",W._colorsTexture,Zt));const gi=Y.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&it.update(W,Y,$e),(Ki||kt.receiveShadow!==W.receiveShadow)&&(kt.receiveShadow=W.receiveShadow,pe.setValue(z,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&k.environment!==null&&(Xe.envMapIntensity.value=k.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=q0()),Ki){if(pe.setValue(z,"toneMappingExposure",P.toneMappingExposure),kt.needsLights&&fh(Xe,un),St&&G.fog===!0&&_t.refreshFogUniforms(Xe,St),_t.refreshMaterialUniforms(Xe,G,F,R,w.state.transmissionRenderTarget[y.id]),kt.needsLights&&kt.numLightProbeGrids>0){const Ae=M;let Ge=0;for(const Di of w.state.lightProbeGridArray)Di.texture!==null&&(Ae.textures[Ge]=Di.texture,Ae.min[Ge]=Di.boundingBox.min,Ae.max[Ge]=Di.boundingBox.max,Ae.resolution[Ge]=Di.resolution,Ge++);for(const Di in Ae)Ae[Di].length=Ge;Xe.probesSH.value=Ae.textures,Xe.probesMin.value=Ae.min,Xe.probesMax.value=Ae.max,Xe.probesResolution.value=Ae.resolution}fo.upload(z,Hr(kt),Xe,Zt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(fo.upload(z,Hr(kt),Xe,Zt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&pe.setValue(z,"center",W.center),pe.setValue(z,"modelViewMatrix",W.modelViewMatrix),pe.setValue(z,"normalMatrix",W.normalMatrix),pe.setValue(z,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){const Ae=G.uniformsGroups;for(let Ge=0,Di=Ae.length;Ge<Di;Ge++){const Xr=Ae[Ge];zt.update(Xr,$e),zt.bind(Xr,$e)}}return $e}function fh(y,k){y.ambientLightColor.needsUpdate=k,y.lightProbe.needsUpdate=k,y.sunLights.needsUpdate=k,y.sunLightShadows.needsUpdate=k,y.directionalLights.needsUpdate=k,y.directionalLightShadows.needsUpdate=k,y.pointLights.needsUpdate=k,y.pointLightShadows.needsUpdate=k,y.spotLights.needsUpdate=k,y.spotLightShadows.needsUpdate=k,y.rectAreaLights.needsUpdate=k,y.hemisphereLights.needsUpdate=k}function ph(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return lt},this.setRenderTargetTextures=function(y,k,Y){const G=Xt.get(y);G.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Xt.get(y.texture).__webglTexture=k,Xt.get(y.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,k){const Y=Xt.get(y);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(y,k=0,Y=0){lt=y,J=k,H=Y;let G=null,W=!1,St=!1;if(y){const bt=Xt.get(y);if(bt.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(z.FRAMEBUFFER,bt.__webglFramebuffer),at.copy(y.viewport),Nt.copy(y.scissor),Kt=y.scissorTest,wt.viewport(at),wt.scissor(Nt),wt.setScissorTest(Kt),K=-1;return}else if(bt.__webglFramebuffer===void 0)Zt.setupRenderTarget(y);else if(bt.__hasExternalTextures)Zt.rebindTextures(y,Xt.get(y.texture).__webglTexture,Xt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const te=y.depthTexture;if(bt.__boundDepthTexture!==te){if(te!==null&&Xt.has(te)&&(y.width!==te.image.width||y.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(y)}}const Pt=y.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(St=!0);const Bt=Xt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Bt[k])?G=Bt[k][Y]:G=Bt[k],W=!0):y.samples>0&&Zt.useMultisampledRTT(y)===!1?G=Xt.get(y).__webglMultisampledFramebuffer:Array.isArray(Bt)?G=Bt[Y]:G=Bt,at.copy(y.viewport),Nt.copy(y.scissor),Kt=y.scissorTest}else at.copy(et).multiplyScalar(F).floor(),Nt.copy(ct).multiplyScalar(F).floor(),Kt=Et;if(Y!==0&&(G=X),wt.bindFramebuffer(z.FRAMEBUFFER,G)&&wt.drawBuffers(y,G),wt.viewport(at),wt.scissor(Nt),wt.setScissorTest(Kt),W){const bt=Xt.get(y.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,bt.__webglTexture,Y)}else if(St){const bt=k;for(let Pt=0;Pt<y.textures.length;Pt++){const Bt=Xt.get(y.textures[Pt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Pt,Bt.__webglTexture,Y,bt)}}else if(y!==null&&Y!==0){const bt=Xt.get(y.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,bt.__webglTexture,Y)}K=-1};function Wr(y){const k=Xt.get(y);return(k.__readFormat!==y.format||k.__readType!==y.type)&&(k.__readFormat=y.format,k.__readType=y.type,k.__formatReadable=Te.textureFormatReadable(y.format),k.__typeReadable=Te.textureTypeReadable(y.type)),k}this.readRenderTargetPixels=function(y,k,Y,G,W,St,Dt,bt=0){if(!(y&&y.isWebGLRenderTarget)){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Xt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Dt!==void 0&&(Pt=Pt[Dt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt){wt.bindFramebuffer(z.FRAMEBUFFER,Pt);try{const Bt=y.textures[bt],te=Bt.format,ce=Bt.type;y.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+bt);const Ft=Wr(Bt);if(Ft.__formatReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=y.width-G&&Y>=0&&Y<=y.height-W&&z.readPixels(k,Y,G,W,gt.convert(te),gt.convert(ce),St)}finally{const Bt=lt!==null?Xt.get(lt).__webglFramebuffer:null;wt.bindFramebuffer(z.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(y,k,Y,G,W,St,Dt,bt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Xt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Dt!==void 0&&(Pt=Pt[Dt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt)if(k>=0&&k<=y.width-G&&Y>=0&&Y<=y.height-W){wt.bindFramebuffer(z.FRAMEBUFFER,Pt);const Bt=y.textures[bt],te=Bt.format,ce=Bt.type;y.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+bt);const Ft=Wr(Bt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const he=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,he),z.bufferData(z.PIXEL_PACK_BUFFER,St.byteLength,z.STREAM_READ),z.readPixels(k,Y,G,W,gt.convert(te),gt.convert(ce),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const Pe=lt!==null?Xt.get(lt).__webglFramebuffer:null;wt.bindFramebuffer(z.FRAMEBUFFER,Pe);const we=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Kh(z,we,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,he),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,St),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(he),z.deleteSync(we),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,k=null,Y=0){const G=Math.pow(2,-Y),W=Math.floor(y.image.width*G),St=Math.floor(y.image.height*G),Dt=k!==null?k.x:0,bt=k!==null?k.y:0;Zt.setTexture2D(y,0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,Dt,bt,W,St),wt.unbindTexture()},this.copyTextureToTexture=function(y,k,Y=null,G=null,W=0,St=0){let Dt,bt,Pt,Bt,te,ce,Ft,he,Pe;const we=y.isCompressedTexture?y.mipmaps[St]:y.image;if(Y!==null)Dt=Y.max.x-Y.min.x,bt=Y.max.y-Y.min.y,Pt=Y.isBox3?Y.max.z-Y.min.z:1,Bt=Y.min.x,te=Y.min.y,ce=Y.isBox3?Y.min.z:0;else{const pe=Math.pow(2,-W);Dt=Math.floor(we.width*pe),bt=Math.floor(we.height*pe),y.isDataArrayTexture?Pt=we.depth:y.isData3DTexture?Pt=Math.floor(we.depth*pe):Pt=1,Bt=0,te=0,ce=0}G!==null?(Ft=G.x,he=G.y,Pe=G.z):(Ft=0,he=0,Pe=0);const ye=gt.convert(k.format),Ye=gt.convert(k.type);let kt;k.isData3DTexture?(Zt.setTexture3D(k,0),kt=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Zt.setTexture2DArray(k,0),kt=z.TEXTURE_2D_ARRAY):(Zt.setTexture2D(k,0),kt=z.TEXTURE_2D),wt.activeTexture(z.TEXTURE0),wt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),wt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),wt.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);const ei=wt.getParameter(z.UNPACK_ROW_LENGTH),ve=wt.getParameter(z.UNPACK_IMAGE_HEIGHT),dn=wt.getParameter(z.UNPACK_SKIP_PIXELS),$e=wt.getParameter(z.UNPACK_SKIP_ROWS),ws=wt.getParameter(z.UNPACK_SKIP_IMAGES);wt.pixelStorei(z.UNPACK_ROW_LENGTH,we.width),wt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,we.height),wt.pixelStorei(z.UNPACK_SKIP_PIXELS,Bt),wt.pixelStorei(z.UNPACK_SKIP_ROWS,te),wt.pixelStorei(z.UNPACK_SKIP_IMAGES,ce);const Ki=y.isDataArrayTexture||y.isData3DTexture,un=k.isDataArrayTexture||k.isData3DTexture;if(y.isDepthTexture){const pe=Xt.get(y),Xe=Xt.get(k),gi=Xt.get(pe.__renderTarget),Ae=Xt.get(Xe.__renderTarget);wt.bindFramebuffer(z.READ_FRAMEBUFFER,gi.__webglFramebuffer),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ge=0;Ge<Pt;Ge++)Ki&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xt.get(y).__webglTexture,W,ce+Ge),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xt.get(k).__webglTexture,St,Pe+Ge)),z.blitFramebuffer(Bt,te,Bt+Dt,te+bt,Ft,he,Ft+Dt,he+bt,z.DEPTH_BUFFER_BIT,z.NEAREST);wt.bindFramebuffer(z.READ_FRAMEBUFFER,null),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||y.isRenderTargetTexture||Xt.has(y)){const pe=Xt.get(y),Xe=Xt.get(k);wt.bindFramebuffer(z.READ_FRAMEBUFFER,N),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,q);for(let gi=0;gi<Pt;gi++)Ki?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pe.__webglTexture,W,ce+gi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pe.__webglTexture,W),un?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xe.__webglTexture,St,Pe+gi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Xe.__webglTexture,St),W!==0?z.blitFramebuffer(Bt,te,Bt+Dt,te+bt,Ft,he,Ft+Dt,he+bt,z.COLOR_BUFFER_BIT,z.NEAREST):un?z.copyTexSubImage3D(kt,St,Ft,he,Pe+gi,Bt,te,Dt,bt):z.copyTexSubImage2D(kt,St,Ft,he,Bt,te,Dt,bt);wt.bindFramebuffer(z.READ_FRAMEBUFFER,null),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else un?y.isDataTexture||y.isData3DTexture?z.texSubImage3D(kt,St,Ft,he,Pe,Dt,bt,Pt,ye,Ye,we.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(kt,St,Ft,he,Pe,Dt,bt,Pt,ye,we.data):z.texSubImage3D(kt,St,Ft,he,Pe,Dt,bt,Pt,ye,Ye,we):y.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,St,Ft,he,Dt,bt,ye,Ye,we.data):y.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,St,Ft,he,we.width,we.height,ye,we.data):z.texSubImage2D(z.TEXTURE_2D,St,Ft,he,Dt,bt,ye,Ye,we);wt.pixelStorei(z.UNPACK_ROW_LENGTH,ei),wt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ve),wt.pixelStorei(z.UNPACK_SKIP_PIXELS,dn),wt.pixelStorei(z.UNPACK_SKIP_ROWS,$e),wt.pixelStorei(z.UNPACK_SKIP_IMAGES,ws),St===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(kt),wt.unbindTexture()},this.initRenderTarget=function(y){Xt.get(y).__webglFramebuffer===void 0&&Zt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Zt.setTextureCube(y,0):y.isData3DTexture?Zt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Zt.setTexture2DArray(y,0):Zt.setTexture2D(y,0),wt.unbindTexture()},this.resetState=function(){J=0,H=0,lt=null,wt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}const ee=new Map;let nh=4;function $0(s){nh=Math.min(8,Math.max(1,s))}function Yi(s){return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function oi(s,t=s){const e=document.createElement("canvas");return e.width=s,e.height=t,{c:e,ctx:e.getContext("2d")}}function Si(s,t=1,e=!0){const i=new yi(s);return i.wrapS=Xi,i.wrapT=Xi,i.repeat.set(t,t),i.anisotropy=nh,e&&(i.colorSpace=Re),i.needsUpdate=!0,i}function Io(s,t,e,i,n,o=.06){const a=s.getImageData(0,0,t,e),r=a.data;for(let c=0;c<r.length;c+=4){const l=(n()-.5)*i;r[c]=Math.max(0,Math.min(255,r[c]+l)),r[c+1]=Math.max(0,Math.min(255,r[c+1]+l)),r[c+2]=Math.max(0,Math.min(255,r[c+2]+l))}if(s.putImageData(a,0,0),o>0){s.globalAlpha=o,s.fillStyle="#000";for(let c=0;c<400;c++){const l=n()*2+.4;s.beginPath(),s.arc(n()*t,n()*e,l,0,Math.PI*2),s.fill()}s.globalAlpha=1}}function K0(s,t=1.4){const e=s.width,i=s.height,o=s.getContext("2d").getImageData(0,0,e,i).data,a=oi(e,i),r=a.ctx.createImageData(e,i),c=(h,p)=>o[((p+i)%i*e+(h+e)%e)*4]/255;for(let h=0;h<i;h++)for(let p=0;p<e;p++){const d=c(p-1,h)-c(p+1,h),f=c(p,h-1)-c(p,h+1),g=d*t,_=f*t,u=1,m=Math.hypot(g,_,u)||1,v=(h*e+p)*4;r.data[v]=(g/m*.5+.5)*255,r.data[v+1]=(_/m*.5+.5)*255,r.data[v+2]=(u/m*.5+.5)*255,r.data[v+3]=255}a.ctx.putImageData(r,0,0);const l=new yi(a.c);return l.wrapS=l.wrapT=Xi,l.colorSpace=zi,l}function Zl(){const s="asphalt";if(!ee.has(s)){const{c:e,ctx:i}=oi(512),n=Yi(7);i.fillStyle="#8d8f92",i.fillRect(0,0,512,512);for(let p=0;p<5200;p++){const d=120+Math.floor(n()*70);i.fillStyle=`rgba(${d},${d},${d+3},${.25+n()*.5})`,i.beginPath(),i.arc(n()*512,n()*512,n()*1.7+.3,0,Math.PI*2),i.fill()}for(let p=0;p<26;p++){i.strokeStyle=`rgba(60,62,66,${.12+n()*.18})`,i.lineWidth=.7+n(),i.beginPath();let d=n()*512,f=n()*512;i.moveTo(d,f);const g=3+Math.floor(n()*5);for(let _=0;_<g;_++)d+=(n()-.5)*60,f+=(n()-.5)*60,i.lineTo(d,f);i.stroke()}Io(i,512,512,26,n,.02);const o=Si(e,12),a=oi(512).c,r=a.getContext("2d");r.fillStyle="#808080",r.fillRect(0,0,512,512);const c=r.getImageData(0,0,512,512),l=Yi(9);for(let p=0;p<c.data.length;p+=4){const d=128+(l()-.5)*90;c.data[p]=c.data[p+1]=c.data[p+2]=d}r.putImageData(c,0,0);const h=K0(a,.9);h.repeat.set(12,12),ee.set(s+":map",o),ee.set(s+":normal",h)}return{map:ee.get(s+":map"),normal:ee.get(s+":normal")}}function Z0(){const s="grass";if(ee.has(s))return ee.get(s);const t=512,{c:e,ctx:i}=oi(t),n=Yi(21);i.fillStyle="#5f8f4e",i.fillRect(0,0,t,t);for(let a=0;a<9e3;a++){const r=90+n()*80;i.strokeStyle=`rgba(${Math.floor(r*.62)},${Math.floor(r)},${Math.floor(r*.5)},${.25+n()*.5})`,i.lineWidth=1;const c=n()*t,l=n()*t;i.beginPath(),i.moveTo(c,l),i.lineTo(c+(n()-.5)*3,l-2-n()*4),i.stroke()}for(let a=0;a<60;a++)i.fillStyle=`rgba(255,235,150,${.1+n()*.2})`,i.beginPath(),i.arc(n()*t,n()*t,1+n(),0,Math.PI*2),i.fill();Io(i,t,t,18,n,0);const o=Si(e,26);return ee.set(s,o),o}function Jl(){const s="brick";if(ee.has(s))return ee.get(s);const t=512,e=512,{c:i,ctx:n}=oi(t,e),o=Yi(33);n.fillStyle="#c9b9a6",n.fillRect(0,0,t,e);const a=64,r=26,c=5;for(let h=0;h*(r+c)<e;h++){const p=h%2?a/2:0;for(let d=-1;d*(a+c)<t+a;d++){const f=d*(a+c)+p,g=h*(r+c),_=o(),u=150+_*50,m=96+_*40,v=78+_*34;n.fillStyle=`rgb(${u|0},${m|0},${v|0})`,n.fillRect(f,g,a,r),n.fillStyle=`rgba(255,255,255,${.04+o()*.05})`,n.fillRect(f,g,a,3),n.fillStyle=`rgba(0,0,0,${.05+o()*.06})`,n.fillRect(f,g+r-3,a,3)}}Io(n,t,e,22,o,0);const l=Si(i,3);return ee.set(s,l),l}function Qs(s="#e9e2d6"){const t="plaster"+s;if(ee.has(t))return ee.get(t);const e=256,{c:i,ctx:n}=oi(e),o=Yi(12);n.fillStyle=s,n.fillRect(0,0,e,e);for(let r=0;r<1800;r++)n.fillStyle=`rgba(${o()>.5?"255,255,255":"120,110,96"},${o()*.06})`,n.beginPath(),n.arc(o()*e,o()*e,o()*3,0,Math.PI*2),n.fill();const a=Si(i,2);return ee.set(t,a),a}function pa(s="#a9793f"){const t="wood"+s;if(ee.has(t))return ee.get(t);const e=512,i=256,{c:n,ctx:o}=oi(e,i),a=Yi(44);o.fillStyle=s,o.fillRect(0,0,e,i);for(let c=0;c<260;c++){o.strokeStyle=`rgba(${a()>.5?"60,36,16":"240,200,150"},${.05+a()*.16})`,o.lineWidth=.6+a()*2.4,o.beginPath();const l=a()*i;o.moveTo(0,l);for(let h=0;h<=e;h+=32)o.lineTo(h,l+Math.sin(h*.02+c)*3+(a()-.5)*2);o.stroke()}for(let c=0;c<6;c++)o.strokeStyle="rgba(50,30,12,0.25)",o.lineWidth=1+a(),o.beginPath(),o.ellipse(a()*e,a()*i,16+a()*20,6+a()*8,a()*Math.PI,0,Math.PI*2),o.stroke();const r=Si(n,1);return ee.set(t,r),r}function ma(s="#b9bec6"){const t="concrete"+s;if(ee.has(t))return ee.get(t);const e=512,{c:i,ctx:n}=oi(e),o=Yi(66);n.fillStyle=s,n.fillRect(0,0,e,e);for(let r=0;r<30;r++)n.fillStyle=`rgba(90,95,105,${.03+o()*.05})`,n.beginPath(),n.ellipse(o()*e,o()*e,20+o()*90,12+o()*50,o()*Math.PI,0,Math.PI*2),n.fill();Io(n,e,e,16,o,0);const a=Si(i,6);return ee.set(t,a),a}function J0(){const s="chain";if(ee.has(s))return ee.get(s);const t=128,{c:e,ctx:i}=oi(t);i.clearRect(0,0,t,t),i.strokeStyle="rgba(228,236,245,0.95)",i.lineWidth=3;for(let o=-t;o<t*2;o+=32)i.beginPath(),i.moveTo(o,0),i.lineTo(o+t,t),i.stroke(),i.beginPath(),i.moveTo(o,t),i.lineTo(o+t,0),i.stroke();const n=Si(e,1);return n.wrapS=n.wrapT=Xi,ee.set(s,n),n}function Q0(){const s="glass";if(ee.has(s))return ee.get(s);const t=128,e=128,{c:i,ctx:n}=oi(t,e),o=n.createLinearGradient(0,0,t,e);o.addColorStop(0,"#cfe9ff"),o.addColorStop(.45,"#8fc0e8"),o.addColorStop(.46,"#e8f6ff"),o.addColorStop(1,"#6ea6cf"),n.fillStyle=o,n.fillRect(0,0,t,e),n.fillStyle="rgba(255,255,255,0.5)",n.beginPath(),n.moveTo(0,e*.2),n.lineTo(t*.7,0),n.lineTo(t,0),n.lineTo(0,e*.6),n.fill();const a=Si(i,1);return ee.set(s,a),a}function j0(){const s="ball";if(ee.has(s))return ee.get(s);const t=256,{c:e,ctx:i}=oi(t),n=Yi(88);i.fillStyle="#d9762f",i.fillRect(0,0,t,t);for(let a=0;a<3e3;a++){const r=n();i.fillStyle=`rgba(${r>.5?"255,190,120":"120,52,18"},${n()*.12})`,i.beginPath(),i.arc(n()*t,n()*t,n()*1.6,0,Math.PI*2),i.fill()}i.strokeStyle="#2b1a10",i.lineWidth=5,i.beginPath(),i.moveTo(0,t/2),i.lineTo(t,t/2),i.stroke(),i.beginPath(),i.moveTo(t/2,0),i.lineTo(t/2,t),i.stroke(),i.beginPath(),i.arc(t*.5,t*.5,t*.32,0,Math.PI*2),i.stroke();const o=Si(e,1);return ee.set(s,o),o}function js(s){const t="poster"+s;if(ee.has(t))return ee.get(t);const e=256,i=340,{c:n,ctx:o}=oi(e,i),a=Yi(s.length*41+3),r=o.createLinearGradient(0,0,e,i);if(r.addColorStop(0,"#fdf3e3"),r.addColorStop(1,"#f2e3cd"),o.fillStyle=r,o.fillRect(0,0,e,i),s==="basket")o.fillStyle="#12324c",o.fillRect(0,0,e,74),o.fillStyle="#ff8f4d",o.beginPath(),o.arc(e/2,120,52,Math.PI,0),o.fill(),o.fillStyle="#12324c",o.fillRect(e/2-5,92,10,96),o.strokeStyle="#12324c",o.lineWidth=4,o.beginPath(),o.arc(e/2,214,42,0,Math.PI),o.stroke(),o.fillStyle="#12324c",o.font='bold 30px "Trebuchet MS", sans-serif',o.textAlign="center",o.fillText("TRYOUTS",e/2,286),o.font='bold 15px "Trebuchet MS", sans-serif',o.fillText("BASKETBALL CLUB · GYM 3PM",e/2,310);else if(s==="photo"){o.fillStyle="#0d2033",o.fillRect(0,0,e,i);const l=o.createRadialGradient(e*.5,i*.35,6,e*.5,i*.35,130);l.addColorStop(0,"#ffd6a1"),l.addColorStop(1,"#0d2033"),o.fillStyle=l,o.fillRect(0,0,e,i),o.strokeStyle="#ffb3c8",o.lineWidth=5,o.beginPath(),o.arc(e/2,112,34,0,Math.PI*2),o.stroke(),o.beginPath(),o.arc(e/2,112,17,0,Math.PI*2),o.stroke(),o.fillStyle="#fff",o.font="bold 27px Georgia, serif",o.textAlign="center",o.fillText("PHOTO CLUB",e/2,214),o.font="14px Georgia, serif",o.fillStyle="#ffb3c8",o.fillText("capture the moment",e/2,240),o.fillStyle="#9fd8ff",o.font='11px "Trebuchet MS", sans-serif',o.fillText("ROOM 204 · AFTER CLASS",e/2,282)}else if(s==="festival"){o.fillStyle="#3b1440",o.fillRect(0,0,e,88);for(let l=0;l<22;l++)o.fillStyle=["#ffcf6b","#ff7aa2","#38d6c2","#9fd8ff"][l%4],o.beginPath(),o.arc(14+a()*(e-28),16+a()*56,4+a()*5,0,Math.PI*2),o.fill();o.fillStyle="#3b1440",o.font="bold 34px Georgia, serif",o.textAlign="center",o.fillText("SPRING",e/2,150),o.fillText("FEST",e/2,190),o.fillStyle="#c26a8a",o.font='15px "Trebuchet MS", sans-serif',o.fillText("FRIDAY · MAIN QUAD",e/2,236),o.fillText("MUSIC · ART · FOOD",e/2,260)}else{const l=o.createLinearGradient(0,0,0,i);l.addColorStop(0,"#1b3a57"),l.addColorStop(.6,"#f0a964"),l.addColorStop(1,"#2a1c2e"),o.fillStyle=l,o.fillRect(0,0,e,i);for(let h=0;h<26;h++){const p=10+a()*26,d=40+a()*120;o.fillStyle=`rgba(10,16,30,${.55+a()*.35})`,o.fillRect(a()*e,i-d,p,d),o.fillStyle="rgba(255,220,150,0.55)";for(let f=0;f<8;f++)a()>.5&&o.fillRect(a()*e,i-d+a()*d,2,3)}o.fillStyle="#fff",o.font="bold 22px Georgia, serif",o.textAlign="center",o.fillText("CITY LIGHTS",e/2,46)}o.strokeStyle="rgba(0,0,0,0.18)",o.lineWidth=6,o.strokeRect(0,0,e,i);const c=Si(n,1);return ee.set(t,c),c}function tg(){const s="petal";if(ee.has(s))return ee.get(s);const t=64,{c:e,ctx:i}=oi(t);i.clearRect(0,0,t,t);const n=i.createRadialGradient(t/2,t/2,2,t/2,t/2,t/2);n.addColorStop(0,"rgba(255,240,246,1)"),n.addColorStop(.55,"rgba(255,190,214,0.95)"),n.addColorStop(1,"rgba(255,150,190,0)"),i.fillStyle=n,i.beginPath(),i.ellipse(t/2,t/2,t*.3,t*.42,.5,0,Math.PI*2),i.fill();const o=new yi(e);return o.colorSpace=Re,ee.set(s,o),o}function eg(){const s="blob";if(ee.has(s))return ee.get(s);const t=128,{c:e,ctx:i}=oi(t),n=i.createRadialGradient(t/2,t/2,2,t/2,t/2,t/2);n.addColorStop(0,"rgba(0,0,0,0.55)"),n.addColorStop(.6,"rgba(0,0,0,0.25)"),n.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=n,i.fillRect(0,0,t,t);const o=new yi(e);return ee.set(s,o),o}function ig(){const s="note";if(ee.has(s))return ee.get(s);const t=256,e=256,{c:i,ctx:n}=oi(t,e);n.fillStyle="#fdf7e3",n.fillRect(0,0,t,e),n.strokeStyle="rgba(120,150,190,0.35)",n.lineWidth=1;for(let a=44;a<e;a+=26)n.beginPath(),n.moveTo(16,a),n.lineTo(t-16,a),n.stroke();n.strokeStyle="rgba(255,140,170,0.5)",n.beginPath(),n.moveTo(40,0),n.lineTo(40,e),n.stroke(),n.fillStyle="rgba(30,40,60,0.75)",n.font="15px Georgia, serif",n.fillText("notes",52,30);const o=Si(i,1);return ee.set(s,o),o}function Do(s=3){const t="grad"+s;if(ee.has(t))return ee.get(t);const e=new Uint8Array(s);for(let n=0;n<s;n++)e[n]=Math.round((n+1)*(255/s));const i=new kc(e,s,1,pr);return i.minFilter=Fe,i.magFilter=Fe,i.generateMipmaps=!1,i.needsUpdate=!0,ee.set(t,i),i}const Mi={x:700},ng=new C(Mi.x,0,96),be={cafe:new C(1100,0,0),store:new C(1100,0,-70),gym:new C(1100,0,-140),news:new C(1100,0,-210),kai:new C(1240,0,0),chips:new C(1240,0,-70)},sg=()=>Do(3);function ft(s,t={}){return new Wn({color:new Wt(s),gradientMap:sg(),...t})}function sh(s,t,e){const i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"));const n=new yi(i);return n.colorSpace=Re,n.anisotropy=4,n}function to(s,t,e=6,i=5){return sh(512,512,n=>{n.fillStyle=s,n.fillRect(0,0,512,512);for(let r=0;r<260;r++){n.fillStyle=`rgba(255,255,255,${.02+Math.random()*.03})`;const c=10+Math.random()*60;n.fillRect(Math.random()*512,Math.random()*512,c,6+Math.random()*16)}const o=512/e,a=512/i;for(let r=0;r<i;r++)for(let c=0;c<e;c++){const l=c*o+o*.22,h=r*a+a*.2,p=o*.56,d=a*.5;n.fillStyle="rgba(30,34,44,.28)",n.fillRect(l-4,h-4,p+8,d+8);const f=n.createLinearGradient(l,h,l+p,h+d);f.addColorStop(0,t),f.addColorStop(.55,"rgba(255,255,255,.55)"),f.addColorStop(1,"rgba(90,120,150,.75)"),n.fillStyle=f,n.fillRect(l,h,p,d),n.fillStyle="rgba(255,255,255,.5)",n.fillRect(l+2,h+2,p-4,3),n.strokeStyle="rgba(40,44,52,.55)",n.lineWidth=2,n.strokeRect(l,h,p,d),n.beginPath(),n.moveTo(l+p/2,h),n.lineTo(l+p/2,h+d),n.stroke()}})}function eo(s,t,e){return sh(512,128,i=>{i.fillStyle=t,i.fillRect(0,0,512,128),i.strokeStyle=e,i.lineWidth=6,i.strokeRect(8,8,496,112),i.fillStyle=e,i.font="bold 54px Georgia, serif",i.textAlign="center",i.textBaseline="middle",i.fillText(s,256,68)})}function og(s){const t=s.root,e=s.colliders,i=s.spots,n=s.landmarks,o=Mi.x,a=(R,F,B,rt,et)=>{e.push({kind:"box",x1:Math.min(R,B),z1:Math.min(F,rt),x2:Math.max(R,B),z2:Math.max(F,rt),h:et})},r=R=>(t.add(R),R),c=(R,F,B,rt,et,ct,Et,mt=0)=>{const At=new I(new dt(R,F,B),rt);return At.position.set(et,ct,Et),At.rotation.y=mt,At.castShadow=!0,At.receiveShadow=!0,r(At)},l=(R,F,B,rt,et,ct)=>{const Et=Math.min(28,Math.max(1,Math.round(R/6))),mt=Math.min(28,Math.max(1,Math.round(F/6))),At=new I(new $t(R,F,Et,mt),B);return At.rotation.x=-Math.PI/2,At.position.set(rt,et,ct),At.receiveShadow=!0,r(At)},h=ft("#4a4f57"),p=ft("#b9b7ae"),d=ft("#7fa86a");l(420,420,ft("#9d9a8c"),o,-.06,0),l(18,360,h,o,.002,0),l(300,16,h,o,.002,0),l(260,14,h,o,.002,-100),l(14,150,h,o+96,.002,-40);for(const[R,F,B,rt]of[[o-15,0,14,360],[o+15,0,14,360],[o-40,10.2,250,6],[o+40,-10.2,250,6],[o-40,-92.2,230,6],[o+40,-108.2,230,6],[o-60,0,40,12],[o+60,0,40,12]])l(B,rt,p,R,.004,F);const f=ft("#e6e0cc");for(let R=-170;R<170;R+=8)l(.5,3.4,f,o,.006,R);for(let R=o-140;R<o+140;R+=8)l(3.4,.5,f,R,.006,0);for(const[R,F]of[[0,0],[16,0],[-100,0],[-116,0]])for(let B=-4;B<=4;B++)l(1.1,5.6,f,o+B*2,.008,R+(F||12));const g=[{x:o-34,z:-34,w:22,d:16,h:9.5,base:"#efe4d4",glass:"#9fc6d8",front:1},{x:o-34,z:-6,w:22,d:16,h:8,base:"#e6d2c0",glass:"#a8c8dc",front:1},{x:o-34,z:24,w:22,d:16,h:11,base:"#dfe0e6",glass:"#9dbdd4",front:1},{x:o-34,z:56,w:22,d:16,h:10,base:"#e8dcc8",glass:"#a6c4d8",front:1},{x:o+34,z:-34,w:22,d:16,h:12.5,base:"#e2d8cc",glass:"#9cc0d6",front:-1},{x:o+34,z:-6,w:22,d:16,h:8.5,base:"#d9dde4",glass:"#a2c2d8",front:-1},{x:o+34,z:24,w:22,d:16,h:9.5,base:"#efe0d2",glass:"#9fc2d6",front:-1},{x:o+34,z:56,w:22,d:16,h:7.5,base:"#e4e2da",glass:"#a4c2d4",front:-1},{x:o-34,z:-130,w:26,d:18,h:14,base:"#dad6cf",glass:"#9ab8cc"},{x:o-34,z:-160,w:26,d:18,h:9,base:"#e6ddd0",glass:"#a6c4d6"},{x:o+40,z:-140,w:26,d:20,h:16,base:"#d5d8de",glass:"#98b6ca"},{x:o+120,z:-40,w:20,d:22,h:11,base:"#e3d9cb",glass:"#a5c2d6"},{x:o+120,z:30,w:20,d:22,h:13,base:"#dbd6ce",glass:"#9cbad0"},{x:o-120,z:120,w:24,d:20,h:8,base:"#e7dccb",glass:"#a8c6d8"}],_=[[o-62,-96,10,10,6,"#e2d6c4"],[o-62,-62,10,10,7,"#dcd6cc"],[o-62,52,10,10,6.5,"#e6dccb"],[o-62,86,10,10,5.5,"#d8d2c6"],[o+62,-104,10,10,7,"#e0d8ca"],[o+62,62,10,10,6,"#e4dccc"],[o+96,4,12,12,8,"#dcd8ce"],[o+96,-76,12,12,9,"#e2dad0"],[o-100,-20,12,12,8,"#dfd8cc"],[o-100,40,12,12,7,"#e6ded0"]];for(const[R,F,B,rt,et,ct]of _){const Et=to(ct,"#a4c2d6",4,Math.max(2,Math.round(et/2.2))),mt=new I(new dt(B,et,rt),ft(ct,{map:Et}));mt.position.set(R,et/2,F),mt.castShadow=!0,r(mt),c(B+.5,.4,rt+.5,ft("#c8c2b6"),R,et+.15,F),a(R-B/2,F-rt/2,R+B/2,F+rt/2,et)}for(const R of g){const F=to(R.base,R.glass,5,Math.max(3,Math.round(R.h/2.4)));F.wrapS=Xi,F.wrapT=Xi;const B=new I(new dt(R.w,R.h,R.d),ft(R.base,{map:F}));B.position.set(R.x,R.h/2,R.z),B.castShadow=!0,B.receiveShadow=!0,r(B),c(R.w+.6,.5,R.d+.6,ft("#c8c2b6"),R.x,R.h+.2,R.z);for(let rt=0;rt<2;rt++){const et=1.4+rt%2*.9;c(et,1.1,et,ft("#b6b0a5"),R.x+(rt?2.4:-2.8),R.h+.9,R.z+(rt?-1.6:1.4))}a(R.x-R.w/2,R.z-R.d/2,R.x+R.w/2,R.z+R.d/2,R.h)}const u=R=>{const[F,B]=R.pos,rt=F+R.facing*.06,et=new qe({color:"#9fc6d8",roughness:.25,metalness:.1,transparent:!0,opacity:.75}),ct=new I(new $t(9.4,3.2),et);ct.position.set(rt+R.facing*.08,1.7,B),ct.rotation.y=R.facing>0?Math.PI/2:-Math.PI/2,r(ct);const Et=ft("#3b3f49");c(.18,.22,10.2,Et,rt+R.facing*.04,3.3,B),c(.18,.22,10.2,Et,rt+R.facing*.04,.14,B);for(const Gt of[-5,-1.7,1.7,5])c(.14,3.2,.16,Et,rt+R.facing*.04,1.7,B+Gt);c(.1,2.5,1.5,ft("#6e5a44"),rt+R.facing*.06,1.25,B+3.2);const mt=new I(new Lt(.001,1.7,1.5,4,1,!1,0,Math.PI),ft(R.awning));mt.rotation.z=R.facing>0?-Math.PI/2:Math.PI/2,mt.rotation.y=Math.PI/4,mt.position.set(rt+R.facing*1.4,3.6,B-1),mt.scale.set(1,1,4.4),mt.castShadow=!0,r(mt);const At=new I(new $t(7.2,1.8),new se({map:eo(R.text,R.bg,R.fg)}));At.position.set(rt+R.facing*.12,4.9,B),At.rotation.y=R.facing>0?Math.PI/2:-Math.PI/2,r(At),n[`sign_${R.id}`]=At,i[R.spot]={id:R.spot,pos:new C(rt+R.facing*1.1,0,B+3.2),label:R.doorLabel,radius:2.2},R.label};u({id:"cafe",pos:[o-23,-34],facing:1,text:"ПАРХУАН · CAFÉ",bg:"#2b3a4a",fg:"#f4d79a",label:{},spot:"cafeDoor",doorLabel:{ru:"Войти в кафе",en:"Enter the café"},awning:"#c0563f"}),u({id:"store",pos:[o-23,-6],facing:1,text:"24/7 MARKET",bg:"#1f5f4a",fg:"#eef7ee",label:{},spot:"storeDoor",doorLabel:{ru:"Зайти в магазин",en:"Enter the store"},awning:"#2f8f63"}),u({id:"news",pos:[o-23,24],facing:1,text:"PARHUAN POST",bg:"#2c2c36",fg:"#e8e6ef",label:{},spot:"newsDoor",doorLabel:{ru:"Войти в редакцию",en:"Enter the newsroom"},awning:"#4a5a8f"}),u({id:"gym",pos:[o+23,-34],facing:-1,text:"FALCONS GYM",bg:"#3a1f2a",fg:"#f2b3ae",label:{},spot:"gymDoor",doorLabel:{ru:"Войти в зал",en:"Enter the gym"},awning:"#a8434a"}),u({id:"books",pos:[o+23,-6],facing:-1,text:"BOOKS & PRINTS",bg:"#3b3226",fg:"#f0dfc0",label:{},spot:"booksDoor",doorLabel:{ru:"Зайти в лавку",en:"Enter the shop"},awning:"#c9a06a"}),u({id:"arcade",pos:[o+23,24],facing:-1,text:"ARCADE",bg:"#241f3a",fg:"#b8e6ff",label:{},spot:"arcadeDoor",doorLabel:{ru:"Зайти в аркаду",en:"Enter the arcade"},awning:"#6c5bd4"});const m=R=>{const{x:F,z:B}=R,rt=new I(new dt(13,6.4,11),ft(R.wall,{map:to(R.wall,"#a8c6d8",4,3)}));rt.position.set(F,3.2,B),rt.castShadow=!0,r(rt),a(F-6.5,B-5.5,F+6.5,B+5.5,9.8);const et=new I(new _n(9.4,3.4,4),ft(R.roof));et.position.set(F,8.1,B),et.rotation.y=Math.PI/4,et.castShadow=!0,r(et),c(7,.25,3,ft("#cfc7b8"),F,.12,B-6.4);for(const ct of[-3,3])c(.22,2.6,.22,ft("#e8e2d4"),F+ct,1.3,B-7.6);c(7.4,.24,3.2,ft(R.roof),F,2.7,B-6.4),c(1.5,2.3,.14,ft(R.door),F,1.15,B-5.55);for(const ct of[-4.6,4.6]){c(2.2,.45,1.4,ft("#8d6a4a"),F+ct,.22,B-6.2);for(let Et=0;Et<4;Et++){const mt=new I(new re(.14,8,6),ft(Et%2?"#e6a2b8":"#f2d060"));mt.position.set(F+ct-.7+Et*.45,.5,B-6.2+(Et%2?.2:-.2)),r(mt)}}i[R.spot]={id:R.spot,pos:new C(F,0,B-8.4),label:R.label,radius:2.3}};m({x:o+62,z:34,wall:"#e9dfd0",roof:"#7b5a4a",door:"#5a4030",label:{ru:"Дом Кая",en:"Kai’s house"},spot:"kaiDoor"}),m({x:o+62,z:-88,wall:"#dfd2c0",roof:"#5e5148",door:"#3f3026",label:{ru:"Дом Чипса",en:"Chips’ house"},spot:"chipsDoor"});const v=o+74,S=96;l(78,62,d,v,.02,S),l(6,58,ft("#d8cfbc"),v,.03,S),l(70,6,ft("#d8cfbc"),v,.03,S);const M=new I(new Lt(7.2,7.6,.9,28),ft("#c8c2b4"));M.position.set(v,.45,S),M.receiveShadow=!0,r(M);const T=new I(new $n(6.6,26),new qe({color:"#7fc3d8",roughness:.15,metalness:.2,transparent:!0,opacity:.85}));T.rotation.x=-Math.PI/2,T.position.set(v,.88,S),r(T);const w=new I(new Lt(1.1,1.5,2.2,16),ft("#d6d0c2"));w.position.set(v,2.1,S),r(w);const x=new I(new Lt(2.4,1.2,.5,22),ft("#d6d0c2"));x.position.set(v,3.3,S),r(x),n.cityFountain=M,e.push({kind:"circle",x:v,z:S,r:7.8,h:3.6}),i.parkFountain={id:"parkFountain",pos:new C(v,0,S+8.6),label:{ru:"Фонтан в парке",en:"Park fountain"},radius:2.4};const E=(R,F,B)=>{const rt=new qt,et=ft("#b5854e"),ct=ft("#4a4f57"),Et=new I(new dt(2.1,.12,.6),et);Et.position.y=.48;const mt=new I(new dt(2.1,.5,.1),et);mt.position.set(0,.76,-.26),rt.add(Et,mt);for(const At of[-.85,.85]){const Gt=new I(new dt(.1,.48,.5),ct);Gt.position.set(At,.24,0),rt.add(Gt)}rt.position.set(R,0,F),rt.rotation.y=B,rt.traverse(At=>{At.castShadow=!0}),r(rt),e.push({kind:"circle",x:R,z:F,r:1.1,h:.95})};for(const[R,F,B]of[[v-12,S+12,.4],[v+12,S+12,-.4],[v-12,S-12,2.6],[v+12,S-12,-2.6],[o+24,108,Math.PI/2]])E(R,F,B);const D=(R,F,B=1)=>{const rt=new I(new Lt(.18*B,.26*B,3.2*B,8),ft("#6b4b34"));rt.position.set(R,1.6*B,F),rt.castShadow=!0,r(rt);for(let et=0;et<3;et++){const ct=new I(new re((1.5-et*.18)*B,12,10),ft(et%2?"#6fa35e":"#7cb268"));ct.position.set(R+Math.cos(et*2.1)*.5*B,(3.4+et*.75)*B,F+Math.sin(et*2.1)*.5*B),ct.castShadow=!0,r(ct)}e.push({kind:"circle",x:R,z:F,r:.5*B,h:5.4*B})};for(const[R,F,B]of[[v-26,S-20,1.05],[v+26,S-20,.95],[v-26,S+20,1],[v+26,S+20,.9],[v,S-26,1.1],[o+20,120,1],[o-60,100,.95],[o-60,130,1.05]])D(R,F,B);const P=(R,F)=>{const B=new I(new Lt(.09,.11,5.4,8),ft("#3d4653"));B.position.set(R,2.7,F),B.castShadow=!0,r(B);const rt=new I(new re(.26,10,8),new se({color:"#ffe8b0"}));rt.position.set(R,5.4,F),r(rt);const et=new So(16769184,.6,9,2);et.position.set(R,5.2,F),r(et),e.push({kind:"circle",x:R,z:F,r:.35,h:5.4})};for(let R=-3;R<=3;R++)P(o-11,R*26),P(o+11,R*26+13);const U=(R,F,B)=>{const rt=new qt,et=new I(new Lt(.08,.1,4.2,8),ft("#37404b"));et.position.y=2.1,rt.add(et);const ct=new I(new dt(.34,.9,.3),ft("#22282f"));ct.position.set(0,4.3,0),rt.add(ct),["#e2574c","#f2c94c","#5fbf7a"].forEach((mt,At)=>{const Gt=new I(new $n(.09,10),new se({color:At===2?mt:"#3a3f45"}));Gt.position.set(0,4.6-At*.26,.16),rt.add(Gt)}),rt.position.set(R,0,F),rt.rotation.y=B,r(rt),e.push({kind:"circle",x:R,z:F,r:.3,h:4.3})};U(o-10.4,13,0),U(o+10.4,-13,Math.PI),U(o-10.4,-87,0);const O=(R,F,B,rt)=>{const et=new qt,ct=ft(rt),Et=new I(new dt(1.9,.72,4.3),ct);Et.position.y=.62;const mt=new I(new dt(1.72,.66,2.2),ft("#2b3038"));mt.position.set(0,1.2,-.15);const At=new qe({color:"#a8c8dc",roughness:.2,metalness:.3}),Gt=new I(new dt(1.6,.5,.06),At);Gt.position.set(0,1.24,.95),Gt.rotation.x=-.25,et.add(Et,mt,Gt);for(const[Ot,Ut]of[[-.92,1.42],[.92,1.42],[-.92,-1.42],[.92,-1.42]]){const fe=new I(new Lt(.34,.34,.24,12),ft("#1c1f24"));fe.rotation.z=Math.PI/2,fe.position.set(Ot,.34,Ut),et.add(fe)}for(const Ot of[-.6,.6]){const Ut=new I(new dt(.4,.16,.06),new se({color:"#ffeec2"}));Ut.position.set(Ot,.72,2.16),et.add(Ut)}et.position.set(R,0,F),et.rotation.y=B,et.traverse(Ot=>{Ot.castShadow=!0}),r(et),e.push({kind:"circle",x:R,z:F,r:2.4,h:1.7})};O(o-5.6,40,0,"#c85a4e"),O(o-5.6,62,0,"#4a6fa8"),O(o+5.6,-46,Math.PI,"#e6dfd0"),O(o+5.6,-70,Math.PI,"#5c8a6a"),O(o-5.6,-128,0,"#d8a13c");const X=o-12.6,N=74,q=new qt,J=ft("#3b4655"),H=new I(new dt(1.6,.14,6.2),J);H.position.y=2.5,q.add(H);for(const R of[-3,3]){const F=new I(new dt(.12,2.5,.12),J);F.position.set(-.7,1.25,R),q.add(F)}const lt=new I(new $t(6.1,2.1),new qe({color:"#b8d4e4",transparent:!0,opacity:.35,roughness:.2}));lt.rotation.y=Math.PI/2,lt.position.set(-.75,1.3,0),q.add(lt);const K=new I(new dt(.5,.1,4.6),ft("#b5854e"));K.position.set(-.55,.5,0),q.add(K),q.position.set(X,0,N),r(q);const ot=new I(new $t(1.1,1.5),new se({map:eo("BUS","#1d4f8a","#ffffff")}));ot.position.set(X+.9,2.4,N+3.6),r(ot);const at=new qt,Nt=new I(new dt(2.6,2.5,9.6),ft("#f2c94c"));Nt.position.y=1.6;const Kt=new I(new dt(2.62,.9,8.4),new qe({color:"#3d4b5c",roughness:.25}));Kt.position.y=2.2,at.add(Nt,Kt);for(const[R,F]of[[-1.3,3.2],[1.3,3.2],[-1.3,-3.2],[1.3,-3.2]]){const B=new I(new Lt(.52,.52,.3,12),ft("#1c1f24"));B.rotation.z=Math.PI/2,B.position.set(R,.52,F),at.add(B)}at.position.set(o-6.4,0,108),at.traverse(R=>{R.castShadow=!0}),r(at),e.push({kind:"box",x1:o-7.9,z1:103,x2:o-4.9,z2:113,h:3.2}),i.busStop={id:"busStop",pos:new C(o-12.6,0,N+4.6),label:{ru:"Автобус до школы",en:"Bus to school"},radius:2.4};const j=(R,F,B,rt)=>{const et=new I(new dt(1.1,2,.8),ft(rt));et.position.set(R,1,F),et.rotation.y=B,r(et);const ct=new I(new $t(.9,1.5),new se({map:to(rt,"#ffffff",2,3)}));ct.position.set(R+Math.sin(B)*.42,1.05,F+Math.cos(B)*.42),ct.rotation.y=B,r(ct),e.push({kind:"box",x1:R-.7,z1:F-.7,x2:R+.7,z2:F+.7,h:2})};j(o-13.4,-18,Math.PI/2,"#d9544e"),j(o-13.4,-20.2,Math.PI/2,"#3f7fd0"),j(o+13.4,6,-Math.PI/2,"#e6c34a");const Tt=(R,F)=>{const B=new I(new Lt(.32,.28,.9,12),ft("#4a6b52"));B.position.set(R,.45,F),r(B),e.push({kind:"circle",x:R,z:F,r:.4,h:.95})};for(const[R,F]of[[o-12.6,-30],[o+12.6,-12],[o-12.6,30],[v+8,S+22]])Tt(R,F);const It=new I(new Lt(.16,.2,.75,10),ft("#c8483c"));It.position.set(o+12.2,.38,44),r(It);for(const[R,F,B]of[[o-26,-18,Math.PI/2],[o+26,40,-Math.PI/2]]){for(const et of[0,1]){const ct=new I(new dt(.14,3.4,.14),ft("#3a4048"));ct.position.set(R+(et?2.6:-2.6)*Math.cos(B),1.7,F-(et?2.6:-2.6)*Math.sin(B)),r(ct)}const rt=new I(new $t(5.6,2.6),new se({map:eo("ПАРХУАН","#20364a","#ffe28a"),side:Ie}));rt.position.set(R,3.6,F),rt.rotation.y=B,r(rt)}kn(s,{id:"cafe",at:be.cafe,floor:"#8a6a4e",wall:"#e8dccb",ceiling:"#f6f1e6",exitLabel:{ru:"Выйти на улицу",en:"Back to the street"},props:(R,F,B)=>{const rt=new I(new dt(9,1.1,1.2),ft("#7a5638"));rt.position.set(F-1.5,.55,B-2.4),R.add(rt);const et=new I(new dt(9.3,.12,1.4),ft("#d8cbb6"));et.position.set(F-1.5,1.15,B-2.4),R.add(et);const ct=new I(new dt(1.4,.8,.7),ft("#4a4f57"));ct.position.set(F-3.4,1.6,B-2.6),R.add(ct);for(let At=0;At<6;At++){const Gt=new I(new Lt(.07,.06,.1,8),ft("#fbf7ee"));Gt.position.set(F-1+At*.35,1.26,B-2.2),R.add(Gt)}const Et=new I(new $t(3.4,1.7),new se({map:eo("КОФЕ · ЧАЙ · КРУАССАН","#21302c","#e6f0e2")}));Et.position.set(F+1.2,2.3,B-4.9),R.add(Et);for(const[At,Gt]of[[-4,1.6],[.4,2.4],[4.4,1.2]]){const Ot=new I(new Lt(.6,.6,.08,16),ft("#c9b79a"));Ot.position.set(F+At,.78,B+Gt),R.add(Ot);const Ut=new I(new Lt(.07,.09,.78,8),ft("#4a4f57"));Ut.position.set(F+At,.39,B+Gt),R.add(Ut);for(const[fe,_e]of[[-.8,0],[.8,0]]){const je=new I(new dt(.5,.06,.5),ft("#8a6a4e"));je.position.set(F+At+fe,.46,B+Gt+_e),R.add(je);const ti=new I(new dt(.5,.5,.06),ft("#8a6a4e"));ti.position.set(F+At+fe,.7,B+Gt+_e-.22),R.add(ti)}}const mt=new I(new Lt(.34,.26,.5,10),ft("#b0613f"));mt.position.set(F+6.2,.25,B-4.2),R.add(mt);for(let At=0;At<4;At++){const Gt=new I(new re(.35,10,8),ft("#5f9351"));Gt.position.set(F+6.2+Math.cos(At*1.6)*.24,.75+At*.18,B-4.2+Math.sin(At*1.6)*.24),R.add(Gt)}}}),kn(s,{id:"store",at:be.store,floor:"#cfd4cd",wall:"#eef1ea",ceiling:"#f8f8f2",exitLabel:{ru:"Выйти из магазина",en:"Leave the store"},props:(R,F,B)=>{for(let mt=0;mt<3;mt++)for(let At=0;At<4;At++){const Gt=new I(new dt(2.4,1.7,.6),ft("#cfd8dd"));Gt.position.set(F-5+At*3.2,.85,B-3+mt*2.4),R.add(Gt);for(let Ot=0;Ot<4;Ot++){const Ut=new I(new dt(.4,.3,.4),ft(["#e6a23c","#d95b5b","#5b9bd5","#7fb069"][(Ot+At+mt)%4]));Ut.position.set(F-5.8+At*3.2+Ot*.55,.95+Ot%2*.45,B-3+mt*2.4+.12),R.add(Ut)}}const rt=new I(new dt(4.4,1.05,1.1),ft("#5f6b72"));rt.position.set(F+4.6,.52,B+3.4),R.add(rt);const et=new I(new dt(.6,.4,.5),ft("#2f343a"));et.position.set(F+4.6,1.25,B+3.4),R.add(et);const ct=new I(new dt(3.2,2.3,.9),ft("#e6eef2"));ct.position.set(F-6.4,1.15,B+4.2),R.add(ct);const Et=new I(new $t(2.8,1.9),new qe({color:"#b8dce8",transparent:!0,opacity:.5,roughness:.15}));Et.position.set(F-6.4,1.25,B+3.74),R.add(Et)}}),kn(s,{id:"gym",at:be.gym,floor:"#c08a4e",wall:"#dfe4ea",ceiling:"#f0f2f5",exitLabel:{ru:"Выйти из зала",en:"Leave the gym"},props:(R,F,B)=>{const rt=new I(new $t(11,8),ft("#d8a45e"));rt.rotation.x=-Math.PI/2,rt.position.set(F,.012,B),R.add(rt);for(const Ot of[-4.2,4.2]){const Ut=new I(new dt(12,.02,.1),ft("#f4f1ea"));Ut.position.set(F,.02,B+Ot),R.add(Ut)}const et=new I(new vn(1.4,1.5,24),ft("#f4f1ea"));et.rotation.x=-Math.PI/2,et.position.set(F,.02,B),R.add(et);const ct=new I(new Lt(.11,.13,3.1,10),ft("#3f4652"));ct.position.set(F,1.55,B-5.6),R.add(ct);const Et=new I(new dt(1.8,1.1,.08),new qe({color:"#f4f1ea",roughness:.4}));Et.position.set(F,3.2,B-5.4),R.add(Et);const mt=new I(new si(.34,.045,8,18),new qe({color:"#e2703a",metalness:.4,roughness:.4}));mt.rotation.x=Math.PI/2,mt.position.set(F,2.72,B-4.85),R.add(mt);const At=new I(new Lt(.34,.22,.45,12,1,!0),new se({map:Do(2),color:"#f4f1ea",transparent:!0,opacity:.6,side:Ie}));At.position.set(F,2.48,B-4.85),R.add(At);const Gt=new I(new dt(5,.16,.7),ft("#8a6a4e"));Gt.position.set(F+4.2,.5,B+4.4),R.add(Gt);for(const Ot of[-2.1,2.1]){const Ut=new I(new dt(.14,.5,.6),ft("#4a4f57"));Ut.position.set(F+4.2+Ot,.25,B+4.4),R.add(Ut)}for(let Ot=0;Ot<3;Ot++){const Ut=new I(new re(.24,14,12),new qe({color:"#d9762f",roughness:.7}));Ut.position.set(F+3.2+Ot*.7,.82,B+4.4),R.add(Ut)}}}),kn(s,{id:"news",at:be.news,floor:"#7a6a58",wall:"#e6dfd2",ceiling:"#f4efe4",exitLabel:{ru:"Выйти из редакции",en:"Leave the newsroom"},props:(R,F,B)=>{const rt=new I(new dt(10,.12,2.2),ft("#6b5136"));rt.position.set(F,.78,B-1.6),R.add(rt);for(const ct of[-4.4,4.4]){const Et=new I(new dt(.16,.78,2),ft("#4a3a28"));Et.position.set(F+ct,.39,B-1.6),R.add(Et)}for(let ct=0;ct<4;ct++){const Et=new I(new dt(.7,.35,.55),ft("#3b3f49"));Et.position.set(F-3.6+ct*2.4,1,B-1.7),R.add(Et);const mt=new I(new dt(.4,.02,.5),ft("#fbf7ee"));mt.position.set(F-3.6+ct*2.4,.86,B-1.2),R.add(mt)}const et=new I(new dt(5.2,2.4,.08),ft("#b0895c"));et.position.set(F,2.1,B-4.9),R.add(et);for(let ct=0;ct<9;ct++){const Et=new I(new $t(.7,.9),new se({color:["#fbf7ee","#e8dfc8","#f2efe4"][ct%3]}));Et.position.set(F-2+ct%3*1.4,2.4-Math.floor(ct/3)*.95,B-4.84),R.add(Et)}for(let ct=0;ct<2;ct++){const Et=new I(new dt(3.4,2.4,.6),ft("#7d5f3f"));Et.position.set(F+5.4,1.2,B-2+ct*3),R.add(Et);for(let mt=0;mt<6;mt++){const At=new I(new dt(.28,.5,.4),ft(["#c85a4e","#4a6fa8","#c9a05a"][mt%3]));At.position.set(F+4.2+mt*.4,.6+mt%3*.62,B-2+ct*3),R.add(At)}}}}),kn(s,{id:"kai",at:be.kai,floor:"#a9793f",wall:"#e8e2d6",ceiling:"#f6f2ea",exitLabel:{ru:"Выйти из дома Кая",en:"Leave Kai’s house"},props:(R,F,B)=>{const rt=new I(new dt(2.4,.5,4.2),ft("#d8d2e6"));rt.position.set(F+4.4,.5,B-1.4),R.add(rt);const et=new I(new dt(1.8,.28,.9),ft("#fbf7ee"));et.position.set(F+4.4,.86,B-3.1),R.add(et);const ct=new I(new dt(2.5,.16,2.6),ft("#7fa8c8"));ct.position.set(F+4.4,.78,B-.6),R.add(ct);const Et=new I(new dt(3.6,.12,1.7),ft("#6b5136"));Et.position.set(F-3.6,.76,B-3.2),R.add(Et);for(const fe of[-1.6,1.6]){const _e=new I(new dt(.14,.76,1.5),ft("#4a3a28"));_e.position.set(F-3.6+fe,.38,B-3.2),R.add(_e)}const mt=new I(new dt(1.1,.06,.75),ft("#3b3f49"));mt.position.set(F-3.6,.85,B-3.2),R.add(mt);const At=new I(new dt(1.1,.7,.05),new se({color:"#5a6b7c"}));At.position.set(F-3.6,1.18,B-3.55),At.rotation.x=-.25,R.add(At);for(let fe=0;fe<8;fe++){const _e=new I(new $t(.62,.8),new se({color:["#fbf7ee","#e8dfc8","#dfe6ee"][fe%3]}));_e.position.set(F+1.4-fe%4*.9,2.6-Math.floor(fe/4)*1,B-4.92),R.add(_e)}const Gt=ft("#2f343a");for(let fe=0;fe<3;fe++){const _e=new I(new Lt(.02,.02,1.5,6),Gt);_e.position.set(F-6,.75,B+.6+(fe-1)*.35),_e.rotation.z=(fe-1)*.22,R.add(_e)}const Ot=new I(new dt(.34,.24,.2),Gt);Ot.position.set(F-6,1.56,B+.6),R.add(Ot);const Ut=new I(new Lt(.1,.11,.2,12),ft("#1f2328"));Ut.rotation.x=Math.PI/2,Ut.position.set(F-6,1.56,B+.74),R.add(Ut)}}),kn(s,{id:"chips",at:be.chips,floor:"#8a6a4e",wall:"#f0e6d6",ceiling:"#f8f2e6",exitLabel:{ru:"Выйти из дома Чипса",en:"Leave Chips’ house"},props:(R,F,B)=>{const rt=new I(new dt(4.2,.7,1.6),ft("#5f7a6a"));rt.position.set(F-2.6,.55,B+3.2),R.add(rt);const et=new I(new dt(4.2,.8,.4),ft("#54705f"));et.position.set(F-2.6,1,B+3.9),R.add(et);for(const Ot of[-1.4,1.4]){const Ut=new I(new dt(1.1,.2,1.3),ft("#7a9382"));Ut.position.set(F-2.6+Ot,.95,B+3.1),R.add(Ut)}const ct=new I(new dt(2.6,1.5,.12),ft("#1f2328"));ct.position.set(F-2.6,1.7,B-1.2),R.add(ct);const Et=new I(new $t(2.3,1.2),new se({color:"#5f8fa8"}));Et.position.set(F-2.6,1.7,B-1.13),R.add(Et);const mt=new I(new dt(1.1,.12,.5),ft("#3b3f49"));mt.position.set(F-2.6,.5,B-.9),R.add(mt);const At=new I(new dt(2.6,.1,1.6),ft("#c9a06a"));At.position.set(F+4,.76,B+1.6),R.add(At);for(const[Ot,Ut]of[[-1,.6],[1,.6],[-1,-.6],[1,-.6]]){const fe=new I(new dt(.1,.76,.1),ft("#8a6a4e"));fe.position.set(F+4+Ot,.38,B+1.6+Ut),R.add(fe)}for(let Ot=0;Ot<3;Ot++){const Ut=new I(new dt(.32,.02,.42),ft("#fbf7ee"));Ut.position.set(F+3.4+Ot*.5,.82,B+1.5+Ot%2*.2),Ut.rotation.y=Ot*.3,R.add(Ut)}const Gt=new I(new Lt(.28,.24,.5,12),new qe({color:"#cfe6ea",transparent:!0,opacity:.65}));Gt.position.set(F+5.4,1.05,B+1.6),R.add(Gt);for(let Ot=0;Ot<5;Ot++){const Ut=new I(new re(.08,8,6),ft(["#e6a2b8","#f2d060","#8fd3d6"][Ot%3]));Ut.position.set(F+5.4+Math.cos(Ot*1.7)*.08,.92+Ot*.07,B+1.6+Math.sin(Ot*1.7)*.08),R.add(Ut)}for(const Ot of[-.4,.4]){const Ut=new I(new dt(.3,.18,.7),ft("#f2f2ee"));Ut.position.set(F+1+Ot,.09,B+4.6),Ut.rotation.y=Ot*.3,R.add(Ut)}}}),i.cityBack={id:"cityBack",pos:new C(o,0,130),label:{ru:"Вернуться к школе",en:"Back to school"},radius:2.6},i.cityCenter={id:"cityCenter",pos:new C(o,0,0),label:{ru:"Перекрёсток Пархуана",en:"Pahruan crossing"},radius:2},n.city=t}function kn(s,t){const e=t.at.x,i=t.at.z,n=16,o=12,a=3.4,r=new qt,c=new I(new $t(n,o,8,6),ft(t.floor));c.rotation.x=-Math.PI/2,c.receiveShadow=!0,r.add(c);const l=new I(new $t(n,o,8,6),ft(t.ceiling));l.rotation.x=Math.PI/2,l.position.y=a,r.add(l);const h=ft(t.wall,{side:Ie}),p=[[0,a/2,-o/2,n,a],[-n/2,a/2,0,o,a],[n/2,a/2,0,o,a]];for(const[u,m,v,S,M]of p){const T=new dt(v===0?.2:S,M,v===0?S:.2),w=new I(T,h);w.position.set(u,m,v),w.receiveShadow=!0,r.add(w)}for(const[u,m]of[[-5.5,5],[5.5,5]]){const v=new I(new dt(m,a,.2),h);v.position.set(u,a/2,o/2),r.add(v)}const d=new I(new dt(6,a-2.3,.2),h);d.position.set(0,a-(a-2.3)/2,o/2),r.add(d);const f=ft("#3b3f49");for(const u of[-3,3]){const m=new I(new dt(.16,2.4,.3),f);m.position.set(u,1.2,o/2),r.add(m)}const g=new I(new dt(6.2,.18,.3),f);g.position.set(0,2.36,o/2),r.add(g);for(const u of[-3.5,3.5]){const m=new I(new dt(1.6,.1,.9),new se({color:"#fff4d8"}));m.position.set(u,a-.08,0),r.add(m);const v=new So(16772300,1.1,13,2);v.position.set(u,a-.5,0),r.add(v)}const _=a;s.colliders.push({kind:"box",x1:e-n/2,z1:i-o/2-.2,x2:e+n/2,z2:i-o/2+.2,h:_},{kind:"box",x1:e-n/2-.2,z1:i-o/2,x2:e-n/2+.2,z2:i+o/2,h:_},{kind:"box",x1:e+n/2-.2,z1:i-o/2,x2:e+n/2+.2,z2:i+o/2,h:_},{kind:"box",x1:e-n/2,z1:i+o/2-.2,x2:e-3,z2:i+o/2+.2,h:_},{kind:"box",x1:e+3,z1:i+o/2-.2,x2:e+n/2,z2:i+o/2+.2,h:_}),r.position.set(e,0,i),t.props?.(r,0,0),s.root.add(r),s.spots[`${t.id}Exit`]={id:`${t.id}Exit`,pos:new C(e,0,i+o/2-.9),label:t.exitLabel,radius:2.2}}const po=()=>Do(3);function Vt(s,t={}){return new Wn({color:new Wt(s),gradientMap:po(),...t})}function Ve(s,t=.92,e=0){return new qe({color:new Wt(s),roughness:t,metalness:e})}class ag{constructor(t="high"){this.quality=t,this.root=new qt,this.colliders=[],this.landmarks={},this.spots={},this.clouds=[],this.petalData=[],this.lampMats=[],this.time=0,this.mood="day",this.hallLights=[],this.spawn=new C(0,0,24),this.citySpawn=new C(700,0,96),this.courtCenter=new C(13,0,8),this.hoops=[],this.rooftopY=13,this.scene=null,this.buildSky(),this.buildLights(),this.buildGround(),this.buildSchool(),this.buildHall(),this.buildStudio(),this.buildRoof(),this.buildCourt(),this.buildFence(),this.buildTrees(),this.buildProps(),og(this),this.spots.cityGate={id:"cityGate",pos:new C(0,0,30.6),label:{ru:"Выйти в город",en:"Walk into the city"},radius:2.6},this.citySpawn=ng.clone(),this.buildPetals(),this.setMood("day")}addColliderBox(t,e,i,n){this.colliders.push({kind:"box",x1:Math.min(t,i),z1:Math.min(e,n),x2:Math.max(t,i),z2:Math.max(e,n)})}addColliderCircle(t,e,i){this.colliders.push({kind:"circle",x:t,z:e,r:i})}mesh(t,e,i=0,n=0,o=0){const a=new I(t,e);return a.position.set(i,n,o),a.castShadow=this.quality!=="low",a.receiveShadow=!0,a}boxMesh(t,e,i,n,o,a,r,c=0){const l=this.mesh(new dt(t,e,i),n,o,a,r);return l.rotation.y=c,l}buildSky(){const t=new re(300,32,20);this.skyMat=new qi({side:Je,depthWrite:!1,fog:!1,uniforms:{top:{value:new Wt("#3f7fd0")},bottom:{value:new Wt("#d8ecff")},sunDir:{value:new C(.4,.55,.3).normalize()},sunColor:{value:new Wt("#fff3d0")}},vertexShader:`varying vec3 vPos;
        void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`uniform vec3 top; uniform vec3 bottom; uniform vec3 sunDir; uniform vec3 sunColor;
        varying vec3 vPos;
        void main(){
          vec3 dir = normalize(vPos);
          float h = clamp(dir.y*0.5+0.5, 0.0, 1.0);
          vec3 col = mix(bottom, top, pow(h, 0.75));
          float d = max(dot(dir, normalize(sunDir)), 0.0);
          col += sunColor * pow(d, 280.0) * 2.2;
          col += sunColor * pow(d, 9.0) * 0.22;
          col = mix(col, bottom*1.04, smoothstep(0.2, 0.0, abs(dir.y))*0.55);
          gl_FragColor = vec4(col, 1.0);
        }`});const e=new I(t,this.skyMat);e.renderOrder=-10,this.root.add(e),this.landmarks.sky=e;const i=document.createElement("canvas");i.width=256,i.height=128;const n=i.getContext("2d"),o=n.createRadialGradient(128,64,8,128,64,120);o.addColorStop(0,"rgba(255,255,255,0.95)"),o.addColorStop(.4,"rgba(255,255,255,0.55)"),o.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=o;for(let r=0;r<8;r++)n.beginPath(),n.ellipse(50+Math.random()*156,55+Math.random()*40,40+Math.random()*46,22+Math.random()*22,0,0,Math.PI*2),n.fill();const a=new yi(i);a.colorSpace=Re;for(let r=0;r<9;r++){const c=new Dd(new Uc({map:a,transparent:!0,opacity:.55,depthWrite:!1,fog:!1})),l=r/9*Math.PI*2+Math.random(),h=120+Math.random()*90;c.position.set(Math.cos(l)*h,45+Math.random()*35,Math.sin(l)*h),c.scale.set(70+Math.random()*50,26+Math.random()*16,1),c.renderOrder=-5,this.clouds.push(c),this.root.add(c)}}buildLights(){this.hemi=new qd(13625087,8228724,1.02),this.root.add(this.hemi),this.sun=new Kd(16773334,2.05),this.sun.position.set(-28,46,34),this.sun.castShadow=this.quality!=="low";const t=this.quality==="ultra"?2048:1024;this.sun.shadow.mapSize.set(t,t);const e=this.sun.shadow.camera;e.left=-46,e.right=46,e.top=46,e.bottom=-46,e.near=1,e.far=180,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,this.sun.shadow.radius=this.quality==="ultra"?5:3,this.sun.shadow.blurSamples=this.quality==="ultra"?12:8,this.sun.target.position.set(4,0,-2),this.root.add(this.sun,this.sun.target)}buildGround(){const t=Ve("#ffffff",1);t.map=Z0();const e=this.mesh(new $t(260,260),t,0,-.02,0);e.rotation.x=-Math.PI/2,e.receiveShadow=!0,this.root.add(e);const i=Zl(),n=Ve("#ffffff",.97);n.map=i.map,n.normalMap=i.normal,n.normalScale.set(.55,.55);const o=this.mesh(new $t(64,66),n,0,0,2);o.rotation.x=-Math.PI/2,o.receiveShadow=!0,this.root.add(o);const a=Ve("#ffffff",.95);a.map=ma("#cfcac2");const r=this.mesh(new $t(7,46),a,0,.012,10);r.rotation.x=-Math.PI/2,r.receiveShadow=!0,this.root.add(r);const c=new Wn({color:15987178,gradientMap:po()});for(let l=0;l<4;l++){const h=this.mesh(new $t(4.6,.35),c,0,.02,-22-l*1.2);h.rotation.x=-Math.PI/2,this.root.add(h)}}buildSchool(){const t=Ve("#ffffff",.95);t.map=Qs("#e7ded0");const e=Ve("#ffffff",.95);e.map=Jl();const i=Vt("#f4efe6"),n=new qe({color:16777215,map:Q0(),roughness:.18,metalness:.35,transparent:!0,opacity:.82}),o=Vt("#3f4b5e"),a=Ve("#6b7480",.9),r=26,c=-36,l=12,h=13,p=r*2-4.4,d=this.boxMesh(p,h,l,t,0,h/2,c);d.receiveShadow=!0,this.root.add(d),this.landmarks.school=d,this.addColliderBox(-r,c-l/2,r,c+l/2);const f=this.boxMesh(r*2+.3,2.1,l+.3,e,0,1.05,c);this.root.add(f);for(const O of[4.4,8.6,12.8]){const X=this.boxMesh(r*2+.4,.35,l+.4,i,0,O,c);this.root.add(X)}const g=this.boxMesh(r*2+.6,.4,l+.6,a,0,h+.2,c);this.root.add(g);const _=c+l/2+.07,u=9;for(let O=0;O<3;O++){const X=2.6+O*4.2;for(let N=0;N<u;N++){const q=-r+3.4+N*((r*2-6.8)/(u-1));if(O===0&&Math.abs(q)<5.6)continue;const J=2.1,H=2.5,lt=this.mesh(new $t(J,H),n,q,X+H/2,_);lt.castShadow=!1,this.root.add(lt);const K=this.boxMesh(J+.22,H+.22,.16,o,q,X+H/2,_-.04);this.root.add(K);const ot=this.boxMesh(.08,H,.18,o,q,X+H/2,_+.02);this.root.add(ot);const at=this.boxMesh(J+.4,.1,.34,i,q,X-.1,_+.06);this.root.add(at)}}const m=0,v=this.boxMesh(7.4,5.2,.7,i,m,2.6,c+l/2+.12);this.root.add(v);const S=Vt("#26303f",{});for(const O of[-1,1]){const X=this.boxMesh(2.5,4.2,.2,S,m+O*1.4,2.1,c+l/2+.55);this.root.add(X);const N=this.mesh(new re(.06,8,8),Vt("#d9c48a"),m+O*.35,2.1,c+l/2+.72);this.root.add(N),this.landmarks["door"+O]=X}const M=this.mesh(new $t(6.2,1.2),n,m,4.8,c+l/2+.5);this.root.add(M);const T=this.boxMesh(9.2,.22,3.2,Vt("#d9d2c4"),m,4.6,c+l/2+1.6);this.root.add(T);for(const O of[-1,1]){const X=this.mesh(new Lt(.08,.08,4.6,10),Vt("#5d6675"),m+O*4.2,2.3,c+l/2+2.9);this.root.add(X),this.addColliderCircle(m+O*4.2,c+l/2+2.9,.22)}for(let O=0;O<3;O++){const X=this.boxMesh(9.4-O*.5,.18,1+O*.8,Vt("#cfc7b8"),m,.09+O*.18,c+l/2+1.2+O*.75);X.receiveShadow=!0,this.root.add(X)}const w=document.createElement("canvas");w.width=1024,w.height=256;const x=w.getContext("2d");x.fillStyle="#12324c",x.fillRect(0,0,1024,256),x.fillStyle="#eaf4ff",x.font="bold 92px Georgia, serif",x.textAlign="center",x.textBaseline="middle",x.fillText("NORTHSIDE HIGH",512,112),x.font='34px "Trebuchet MS", sans-serif',x.fillStyle="#9fd8ff",x.fillText("est. 1954 · home of the falcons",512,196);const E=new yi(w);E.colorSpace=Re;const D=this.mesh(new $t(8.6,2.15),new se({map:E}),0,6.6,c+l/2+.72);this.root.add(D),this.landmarks.sign=D;const P=this.boxMesh(4.6,3,3.6,t,7.2,h+.4+1.5,c-1.5);this.root.add(P);const U=this.boxMesh(1.3,2.3,.12,Vt("#2a3342"),6.1,h+.4+1.15,c+.34);this.root.add(U),this.landmarks.roofHut=P,this.spots.hallDoor={id:"hallDoor",pos:new C(0,0,c+l/2+1.4),label:{ru:"Войти в школу",en:"Enter the school"},radius:2.2},this.spots.roofDoor={id:"roofDoor",pos:new C(24,0,c+l/2+1.5),label:{ru:"Подняться на крышу",en:"Go up to the roof"},radius:2}}buildHall(){const e=new qt;e.position.set(-100,0,0),this.root.add(e);const i=g=>(e.add(g),g),n=Ve("#ffffff",.85);n.map=ma("#bdb6aa");const o=i(this.mesh(new $t(18,12),n,0,.02,-36));o.rotation.x=-Math.PI/2;const a=Ve("#ffffff",.95);a.map=Qs("#efe6d6"),i(this.boxMesh(18.6,5.4,.4,a,0,2.7,-42.2));for(const g of[-1,1])i(this.boxMesh(.4,5.4,12.4,a,g*9.2,2.7,-36)),this.addColliderBox(-100+g*9,-42.4,-100+g*9.4,-29.8);for(const g of[-1,1])i(this.boxMesh(6.2,5.4,.4,a,g*6.1,2.7,-30)),this.addColliderBox(-100+g*6.1-3.1,-30.3,-100+g*6.1+3.1,-29.7);i(this.boxMesh(6.4,1.2,.4,a,0,4.8,-30)),i(this.boxMesh(18.6,.3,12.6,Vt("#f6f0e4"),0,5.4,-36)),this.addColliderBox(-100-9.2,-42.4,-100+9.2,-41.9);const r=Vt("#e8dfcf");i(this.boxMesh(.4,5.2,.6,r,-3.1,2.6,-29.9)),i(this.boxMesh(.4,5.2,.6,r,3.1,2.6,-29.9)),i(this.boxMesh(6.6,.4,.6,r,0,5.3,-29.9));const c=Vt("#4d7f9c"),l=Vt("#2f576e");for(let g=0;g<8;g++){const _=-31.6-g*.98;i(this.boxMesh(.9,2.2,.55,c,-8.35,1.1,_)),i(this.boxMesh(.06,.06,.62,l,-7.88,1.85,_)),i(this.boxMesh(.05,.14,.05,l,-7.86,1.1,_-.2))}this.addColliderBox(-100-8.9,-39.8,-100-7.85,-31.1),["basket","photo","festival","skyline"].forEach((g,_)=>{const u=i(this.mesh(new $t(1.32,1.78),new se({map:js(g)}),8.94,2.55,-32.6-_*2.2));u.rotation.y=-Math.PI/2,u.rotation.z=(_%2?1:-1)*.02}),i(this.boxMesh(.14,2.4,1.5,Vt("#31465e"),-9.05,1.2,-36.4));const p=i(this.mesh(new $t(.66,.86),new se({map:js("photo")}),-8.93,2.75,-36.4));p.rotation.y=Math.PI/2,i(this.boxMesh(1.2,2.4,3,Vt("#6b5b47"),8.4,1.2,-39.4));const d=i(this.mesh(new $t(2.4,2),new qe({color:16777215,transparent:!0,opacity:.25,roughness:.1,metalness:.4}),7.78,1.35,-39.4));d.rotation.y=-Math.PI/2,this.addColliderBox(-100+7.8,-40.9,-91,-37.9);const f=this.bench(2.2,0,-34.5,0);f.position.x=-100+2.2,e.add(f);for(const g of[-32.5,-39.5]){const _=new So(16773852,1.6,17,2);_.position.set(0,4.6,g),e.add(_),this.hallLights.push(_),i(this.boxMesh(2.4,.08,.7,new se({color:16774883}),0,5.15,g))}this.spots.hallEntry={id:"hallEntry",pos:new C(-100,0,-32.2),label:{ru:"Выйти на улицу",en:"Go outside"},radius:2},this.spots.hallCenter={id:"hallCenter",pos:new C(-100,0,-36),label:{ru:"Школьный холл",en:"School hall"},radius:1.4},this.spots.studioDoor={id:"studioDoor",pos:new C(-100-7.2,0,-36.4),label:{ru:"Фотоклуб, кабинет 204",en:"Photo club, room 204"},radius:1.8}}buildStudio(){const e=new qt;e.position.set(-200,0,0),this.root.add(e);const i=_=>(e.add(_),_),n=Ve("#ffffff",.7);n.map=pa("#b98d5c");const o=i(this.mesh(new $t(9,7),n,0,.02,-36));o.rotation.x=-Math.PI/2;const a=Ve("#ffffff",.95);a.map=Qs("#e9decd"),i(this.boxMesh(9.4,4.2,.3,a,0,2.1,-39.6)),i(this.boxMesh(9.4,4.2,.3,a,0,2.1,-32.4));for(const _ of[-1,1])i(this.boxMesh(.3,4.2,7.4,a,_*4.6,2.1,-36)),this.addColliderBox(-200+_*4.45,-39.8,-200+_*4.75,-32.3);this.addColliderBox(-200-4.8,-39.8,-200+4.8,-39.5),this.addColliderBox(-200-4.8,-32.6,-200+4.8,-32.3),i(this.boxMesh(9.4,.2,7.4,Vt("#f3ead9"),0,4.3,-36));const r=new se({color:16771256}),c=i(this.mesh(new $t(1.6,1.5),r,-4.62,2.4,-36.6));c.rotation.y=Math.PI/2;const l=new So(16766106,1.6,12,2);l.position.set(-3.6,2.6,-36.6),e.add(l),this.hallLights.push(l);const h=i(this.mesh(new Lt(.12,.12,3.2,12),Vt("#8a7f70"),3.4,1.6,-38.4));h.rotation.z=Math.PI/2;const p=i(this.mesh(new $t(4.2,3.4),new Wn({color:16052196,gradientMap:po()}),1.6,1.7,-39.4));p.rotation.y=0;const d=Vt("#7a5a3c");i(this.boxMesh(2.6,.1,1.1,d,-2.4,.85,-38.6));for(const[_,u]of[[-1,-.4],[-1,.4],[1,-.4],[1,.4]])i(this.boxMesh(.08,.85,.08,d,-2.4+_*1.15,.42,-38.6+u*.4));i(this.boxMesh(.34,.24,.18,Vt("#22262f"),-2.6,1.03,-38.5));const f=i(this.mesh(new Lt(.09,.1,.16,14),Vt("#39404f"),-2.6,1.03,-38.32));f.rotation.x=Math.PI/2;for(let _=0;_<4;_++)i(this.boxMesh(.44,.3,.008,new se({color:16249574}),-3.1+_*.52,.93,-38.9));for(let _=0;_<6;_++){const u=-3.2+_%3*1.2,m=2.5+Math.floor(_/3)*.9,v=i(this.mesh(new $t(.85,.62),new se({color:_%2?15331830:16509144}),u,m,-39.42));v.rotation.z=(_%2?1:-1)*.03}i(this.boxMesh(1.1,1.6,.5,Vt("#5c6c7a"),3.6,.8,-35.6)),i(this.boxMesh(2,.12,.8,Vt("#6f4f33"),-.4,.42,-34.4));for(const _ of[-.9,.9])i(this.boxMesh(.1,.42,.1,Vt("#6f4f33"),-.4+_,.21,-34.4));["photo","skyline","festival"].forEach((_,u)=>{const m=i(this.mesh(new $t(1,1.35),new se({map:js(_)}),4.42,2.5,-34.2-u*1.5));m.rotation.y=-Math.PI/2}),this.spots.studioExit={id:"studioExit",pos:new C(-200,0,-33.2),label:{ru:"Выйти в холл",en:"Back to the hall"},radius:1.8},this.spots.studioCenter={id:"studioCenter",pos:new C(-200,0,-36),label:{ru:"Фотоклуб",en:"Photo club"},radius:1.4}}buildRoof(){const i=new qt;i.position.set(120,13,0),this.root.add(i);const n=_=>(i.add(_),_),o=Ve("#ffffff",.95);o.map=ma("#a9aeb6");const a=n(this.mesh(new dt(24,.6,16),o,0,-.3,0));a.receiveShadow=!0;const r=Ve("#ffffff",.95);r.map=Jl(),n(this.mesh(new dt(25,14,17),r,0,-7.3,0));const c=Vt("#cfc9bd"),l=Vt("#5f6b7c");n(this.boxMesh(24.4,.9,.4,c,0,.45,-8)),n(this.boxMesh(24.4,.9,.4,c,0,.45,8)),n(this.boxMesh(.4,.9,16,c,-12,.45,0)),n(this.boxMesh(.4,.9,16,c,12,.45,0)),this.addColliderBox(120-12.4,-8.4+0,120+12.4,-7.6),this.addColliderBox(120-12.4,7.6,120+12.4,8.4),this.addColliderBox(120-12.4,-8.4,120-11.6,8.4),this.addColliderBox(120+11.6,-8.4,120+12.4,8.4);for(let _=0;_<=12;_++){const u=-12+_*2;n(this.mesh(new dt(.05,.9,.05),l,u,1.35,-8)),n(this.mesh(new dt(.05,.9,.05),l,u,1.35,8))}for(let _=0;_<=8;_++){const u=-8+_*2;n(this.mesh(new dt(.05,.9,.05),l,-12,1.35,u)),n(this.mesh(new dt(.05,.9,.05),l,12,1.35,u))}n(this.boxMesh(24,.06,.06,l,0,1.8,-8)),n(this.boxMesh(24,.06,.06,l,0,1.8,8)),n(this.boxMesh(.06,.06,16,l,-12,1.8,0)),n(this.boxMesh(.06,.06,16,l,12,1.8,0)),n(this.mesh(new Lt(1.5,1.5,2.4,18),Vt("#8f979f"),-7.5,1.5,-4.6));for(let _=0;_<4;_++)n(this.mesh(new Lt(.07,.07,1.2,8),Vt("#5b6470"),-8.6+_*.73,.6,-4.6));n(this.mesh(new _n(1.65,.5,18),Vt("#6f7885"),-7.5,2.95,-4.6)),this.addColliderCircle(120-7.5,-4.6,1.75),n(this.mesh(new Lt(.05,.08,6,8),Vt("#7a8391"),8.6,3.2,-5.5));for(let _=0;_<3;_++)n(this.mesh(new dt(1.6-_*.4,.04,.04),Vt("#7a8391"),8.6,3.9+_*.7,-5.5));this.addColliderCircle(120+8.6,-5.5,.3);const h=this.bench(2.6,0,-4.2,0);h.position.x=120+2.4,i.add(h),this.addColliderBox(121,-4.9,120+3.8,-3.6);const p=this.bench(2.2,0,5.4,Math.PI);p.position.x=120-4.2,i.add(p),this.addColliderBox(120-5.4,4.8,117,6);for(const[_,u]of[[5.6,5.4],[-9.4,3.2]])n(this.mesh(new Lt(.62,.5,.6,12),Vt("#a8724a"),_,.3,u)),n(this.mesh(new us(.66,1),Vt("#4e7f4a"),_,1,u)).scale.set(1,.9,1),this.addColliderCircle(120+_,u,.7);const d=new qe({color:16767392,emissive:16757340,emissiveIntensity:2.2});for(let _=0;_<16;_++){const u=_/15,m=-10+u*20,v=-7.2+Math.sin(u*Math.PI)*.6;n(this.mesh(new re(.055,8,6),d,m,2.3-Math.sin(u*Math.PI)*.4,v))}for(const _ of[-10,10])n(this.mesh(new Lt(.05,.06,2.6,8),Vt("#5f6b7c"),_,1.3,-7.2));n(this.boxMesh(4.2,2.8,3.2,(()=>{const _=Ve("#ffffff",.95);return _.map=Qs("#e2d8c6"),_})(),7.4,1.4,4.6)),n(this.boxMesh(1.2,2.2,.1,Vt("#2a3342"),6.4,1.1,3.05)),this.addColliderBox(120+5.3,3,120+9.5,6.2);const f=new se({color:2766160,transparent:!0,opacity:.9}),g=new se({color:3951211});for(let _=0;_<26;_++){const u=-Math.PI*.75+_/25*Math.PI*1.5,m=46+Math.random()*60,v=Math.cos(u)*m,S=Math.sin(u)*m,M=12+Math.random()*34,T=6+Math.random()*10,w=6+Math.random()*10;if(n(this.mesh(new dt(T,M,w),_%3?f:g,v,-13+M/2,S)),Math.random()>.5){const x=n(this.mesh(new dt(T*.4,3,w*.4),g,v,-13+M+1.5,S));x.castShadow=!1}}this.spots.roofExit={id:"roofExit",pos:new C(120+6.4,13,2.4),label:{ru:"Спуститься вниз",en:"Go back down"},radius:2},this.spots.roofView={id:"roofView",pos:new C(118,13,-6.2),label:{ru:"Полюбоваться видом",en:"Take in the view"},radius:2.4},this.spots.roofCenter={id:"roofCenter",pos:new C(120,13,0),label:{ru:"Крыша",en:"Rooftop"},radius:1.4}}bench(t,e,i,n=0){const o=new qt,a=Ve("#ffffff",.85);a.map=pa();const r=Vt("#3c4451");for(let c=0;c<3;c++){const l=new I(new dt(t,.07,.16),a);l.position.set(0,.44,-.2+c*.19),l.castShadow=!0,l.receiveShadow=!0,o.add(l)}for(let c=0;c<2;c++){const l=new I(new dt(t,.14,.06),a);l.position.set(0,.66+c*.17,-.3),o.add(l)}for(const c of[-1,1]){const l=new I(new dt(.08,.44,.5),r);l.position.set(c*(t/2-.16),.22,-.02),o.add(l);const h=new I(new dt(.06,.06,.56),r);h.position.set(c*(t/2-.16),.62,-.02),o.add(h)}return o.position.set(0,e,i),o.rotation.y=n,this.root.add(o),o}buildCourt(){const o=Zl(),a=Ve("#ffffff",.95);a.map=o.map.clone(),a.map.needsUpdate=!0,a.map.repeat.set(3,5),a.normalMap=o.normal,a.normalScale.set(.35,.35);const r=this.mesh(new $t(15,26),a,13,.018,8);r.rotation.x=-Math.PI/2,r.receiveShadow=!0,this.root.add(r);const c=new Wn({color:2781062,gradientMap:po(),transparent:!0,opacity:.82}),l=new se({color:16119800,transparent:!0,opacity:.9});for(const d of[-1,1]){const f=this.mesh(new $t(5.2,5.8),c,13,.022,8+d*10.1);f.rotation.x=-Math.PI/2,this.root.add(f);const g=this.mesh(new vn(1.75,1.87,40),l,13,.026,8+d*(26/2-5.8));g.rotation.x=-Math.PI/2,this.root.add(g);const _=this.mesh(new vn(6.6,6.72,44,1,d>0?Math.PI*.15:Math.PI*1.15,Math.PI*.86),l,13,.026,8+d*(26/2-1.4));_.rotation.x=-Math.PI/2,this.root.add(_);const u=this.mesh(new $t(5.2,.08),l,13,.026,8+d*(26/2-.4));u.rotation.x=-Math.PI/2,this.root.add(u)}for(const d of[-1,1]){const f=this.mesh(new $t(.08,26),l,13+d*7.3,.026,8);f.rotation.x=-Math.PI/2,this.root.add(f);const g=this.mesh(new $t(15,.08),l,13,.026,8+d*(26/2-.2));g.rotation.x=-Math.PI/2,this.root.add(g)}const h=this.mesh(new $t(15,.1),l,13,.026,8);h.rotation.x=-Math.PI/2,this.root.add(h);const p=this.mesh(new vn(1.75,1.87,48),l,13,.026,8);p.rotation.x=-Math.PI/2,this.root.add(p);for(const d of[-1,1]){const f=8+d*13.2,g=new qt,_=Vt("#3d4653"),u=new I(new Lt(.11,.13,3.6,12),_);u.position.set(0,1.8,0),u.castShadow=!0,g.add(u);const m=new I(new dt(.12,.12,1.5),_);m.position.set(0,3.4,-d*.75),g.add(m);const v=new I(new dt(1.85,1.1,.07),Ve("#f2f5f8",.4));v.position.set(0,3.35,-d*1.45),g.add(v);const S=new I(new dt(1.95,1.2,.04),Vt("#e8622f"));S.position.set(0,3.35,-d*1.48),g.add(S);const M=new I(new $t(.62,.46),new se({color:15229487,side:Ie}));M.position.set(0,3.28,-d*1.52),M.rotation.y=d>0?Math.PI:0,g.add(M);const T=new I(new si(.23,.022,8,22),Vt("#e8622f"));T.rotation.x=Math.PI/2,T.position.set(0,3.05,-d*1.72),g.add(T);const w=new I(new Lt(.23,.14,.42,12,3,!0),new se({color:15922938,wireframe:!0,transparent:!0,opacity:.55}));w.position.set(0,2.83,-d*1.72),g.add(w),g.position.set(13,0,f),this.root.add(g),this.addColliderCircle(13,f,.35),this.hoops.push({rim:new C(13,3.05,f-d*1.72),board:v,dir:d}),this.landmarks["hoop"+(d>0?2:1)]=g}for(let d=0;d<3;d++){const f=this.boxMesh(1,.35+d*.34,10,Vt("#8b93a1"),4.1-d*1,(.35+d*.34)/2,8);this.root.add(f);const g=this.boxMesh(1,.1,10,Vt("#d9a24a"),13-15/2-1.4-d*1,.4+d*.34,8);this.root.add(g)}this.addColliderBox(13-15/2-2.1,3,13-15/2-.8,13),this.landmarks.court=r}buildFence(){const t=Vt("#5a6675"),e=J0(),i=new se({map:e,transparent:!0,opacity:.62,side:Ie,depthWrite:!1,alphaTest:.35}),n=(p,d,f,g)=>{const _=new $t(f,2.6),u=new I(_,i);u.position.set(p,1.3,d),u.rotation.y=g,this.root.add(u);const m=Math.max(2,Math.round(f/4));for(let S=0;S<=m;S++){const M=S/m-.5,T=p+Math.cos(g)*(M*f),w=d-Math.sin(g)*(M*f),x=this.mesh(new Lt(.06,.07,2.75,8),t,T,1.38,w);this.root.add(x)}const v=this.mesh(new dt(f,.06,.06),t,p,2.68,d);v.rotation.y=g,this.root.add(v)};n(0,34,62,0),n(-31,2,64,Math.PI/2),n(31,2,64,Math.PI/2),this.addColliderBox(-32,33.6,32,34.4),this.addColliderBox(-31.4,-30,-30.6,34),this.addColliderBox(30.6,-30,31.4,34);const o=Vt("#2d3b50");for(const p of[-1,1]){const d=this.boxMesh(.7,4.4,.7,o,p*4.6,2.2,33.4);this.root.add(d)}const a=this.boxMesh(10,.55,.6,o,0,4.4,33.4);this.root.add(a);const r=document.createElement("canvas");r.width=512,r.height=128;const c=r.getContext("2d");c.fillStyle="#12324c",c.fillRect(0,0,512,128),c.fillStyle="#ffcf6b",c.font="bold 52px Georgia, serif",c.textAlign="center",c.textBaseline="middle",c.fillText("GO FALCONS",256,66);const l=new yi(r);l.colorSpace=Re;const h=this.mesh(new $t(3.4,.85),new se({map:l}),0,4.4,33.1);this.root.add(h),this.landmarks.gate=h}buildTrees(){const t=[[-16,-18,1.05],[-24,-10,.9],[-19,2,1.1],[-25,16,.95],[-15,26,1],[22,-16,1],[27,6,.9],[24,24,1.05],[8,28,.85],[-6,28,.95],[10,-22,.8],[-11,-22,.85]],e=Ve("#ffffff",.95);e.map=pa("#7a4f2e");const i=[Vt("#ffc2d6"),Vt("#ffd7e4"),Vt("#ffb0c9")],n=[Vt("#5e924c"),Vt("#6fa35a"),Vt("#517f42")];t.forEach(([o,a,r],c)=>{const l=new qt,h=new I(new Lt(.16*r,.28*r,3.4*r,10),e);h.position.y=1.7*r,h.castShadow=!0,l.add(h);for(let g=0;g<3;g++){const _=new I(new Lt(.05*r,.1*r,1.6*r,6),e),u=g/3*Math.PI*2+c;_.position.set(Math.cos(u)*.5*r,2.9*r,Math.sin(u)*.5*r),_.rotation.set(Math.cos(u)*.6,0,Math.sin(u)*.6),l.add(_)}const d=c%3!==2?i:n,f=4;for(let g=0;g<f;g++){const _=(1.1+Math.random()*.6)*r,u=new I(new us(_,1),d[g%d.length]),m=g/f*Math.PI*2+c*1.7;u.position.set(Math.cos(m)*.8*r,(3.6+Math.sin(g*2.1)*.5)*r,Math.sin(m)*.8*r),u.castShadow=!0,u.receiveShadow=!0,u.scale.y=.85,l.add(u)}l.position.set(o,0,a),this.root.add(l),this.addColliderCircle(o,a,.42*r),this.landmarks["tree"+c]=l;for(let g=0;g<7;g++)this.petalData.push({seed:Math.random()*1e3,speed:.35+Math.random()*.6,radius:1.4+Math.random()*1.8,height:3+Math.random()*2.2,center:new C(o,0,a),phase:Math.random()*Math.PI*2})});for(let o=0;o<8;o++){const a=-22+o*6.2;if(Math.abs(a)<6)continue;const r=this.mesh(new us(.8,1),Vt(o%2?"#4f8247":"#5d9152"),a,.55,-28.6);r.scale.set(1.4,.9,1.1),this.root.add(r),this.addColliderCircle(a,-28.6,.9)}}buildPetals(){const t=this.petalData.length*3,e=new Float32Array(t*3),i=new Float32Array(t);for(let a=0;a<t;a++)i[a]=.11+Math.random()*.12;const n=new De;n.setAttribute("position",new Pi(e,3)),n.setAttribute("size",new Pi(i,1));const o=new Oc({map:tg(),size:.14,transparent:!0,opacity:.95,depthWrite:!1,sizeAttenuation:!0,color:16767462});this.petals=new Fd(n,o),this.petals.frustumCulled=!1,this.petalGeo=n,this.root.add(this.petals)}buildProps(){const t=this.bench(2.6,0,20);t.position.x=-3,t.rotation.y=Math.PI,this.root.add(t),this.addColliderBox(-4.4,19.3,-1.6,20.9);const e=this.bench(2.6,0,6);e.position.x=-3,this.root.add(e),this.addColliderBox(-4.4,5.3,-1.6,6.9);const i=Vt("#b9b2a4"),n=this.mesh(new Lt(2,2.2,.5,24),i,-12,.25,12);this.root.add(n);const o=this.mesh(new $n(1.75,28),new qe({color:5217988,roughness:.1,metalness:.5,transparent:!0,opacity:.9}),-12,.52,12);o.rotation.x=-Math.PI/2,this.root.add(o);const a=this.mesh(new Lt(.22,.3,1.5,12),i,-12,1.2,12);this.root.add(a);const r=this.mesh(new Lt(.7,.3,.25,16),i,-12,2,12);this.root.add(r),this.addColliderCircle(-12,12,2.25),this.landmarks.fountain=n;const c=Vt("#6b5136");this.boxMesh(2.9,2.1,.16,c,-6.2,1.85,-29.2);const l=this.mesh(new $t(2.6,1.8),Ve("#c8a97a",.95),-6.2,1.85,-29.1);this.root.add(l),["festival","basket","photo","skyline"].forEach((g,_)=>{const u=this.mesh(new $t(.62,.84),new se({map:js(g)}),-7.2+_%2*1.5+(_>1?.5:0),2.2-Math.floor(_/2)*.95,-29.03);u.rotation.z=(Math.random()-.5)*.08,this.root.add(u)}),[-7.4,-5].forEach(g=>this.root.add(this.mesh(new Lt(.05,.05,1.2,8),c,g,.6,-29.2))),this.addColliderBox(-7.7,-29.5,-4.7,-28.9),this.landmarks.notice=l,this.spots.notice={id:"notice",pos:new C(-6.2,0,-27.8),label:{ru:"Доска объявлений",en:"Notice board"},radius:2};for(const[g,_]of[[-20,22],[6,30],[26,20],[-26,-6],[20,-20]]){const u=this.mesh(new Lt(.07,.09,4.2,8),Vt("#3d4653"),g,2.1,_);this.root.add(u);const m=new qe({color:16773840,emissive:16764810,emissiveIntensity:.3,roughness:.4}),v=this.mesh(new re(.22,10,8),m,g,4.25,_);this.root.add(v),this.lampMats.push(m),this.addColliderCircle(g,_,.2)}for(const[g,_]of[[2,18],[-2,-24],[21,3]]){const u=this.mesh(new Lt(.28,.24,.8,12),Vt("#4b7247"),g,.4,_);this.root.add(u),this.addColliderCircle(g,_,.32)}const d=new qt,f=new I(new Lt(.04,.04,1.4,8),Vt("#4a5361"));f.rotation.z=Math.PI/2,f.position.y=.9,d.add(f);for(const g of[-1,1]){const _=new I(new Lt(.04,.05,.95,8),Vt("#4a5361"));_.position.set(g*.65,.47,0),d.add(_)}d.position.set(4.6,0,14),d.rotation.y=.4,this.root.add(d),this.addColliderCircle(4.6,14,.35),this.landmarks.ballRack=d,this.spots.ballRack={id:"ballRack",pos:new C(4.6,0,14.8),label:{ru:"Взять мяч",en:"Take the ball"},radius:1.7};for(let g=0;g<9;g++){const _=-22+Math.random()*44,u=-24+Math.random()*52;if(Math.abs(_-13)<9&&Math.abs(u-8)<14)continue;const m=this.mesh(new $n(.5+Math.random()*.9,16),new se({color:16761044,transparent:!0,opacity:.32,depthWrite:!1}),_,.015,u);m.rotation.x=-Math.PI/2,this.root.add(m)}}setMood(t){if(this.mood===t)return;this.mood=t;const e=this.skyMat.uniforms;t==="day"?(e.top.value.set("#4a86d8"),e.bottom.value.set("#dcefff"),e.sunColor.value.set("#fff6da"),e.sunDir.value.set(-.45,.62,.42).normalize(),this.sun.color.set("#fff2dd"),this.sun.intensity=2.2,this.sun.position.set(-30,50,36),this.hemi.color.set("#d6eaff"),this.hemi.groundColor.set("#75855f"),this.hemi.intensity=1,this.scene&&(this.scene.fog=null),this.lampMats.forEach(i=>{i.emissiveIntensity=.15}),this.hallLights.forEach(i=>{i.intensity=1.4}),this.clouds.forEach(i=>{i.material.opacity=.5})):(e.top.value.set("#20335e"),e.bottom.value.set("#ffb27a"),e.sunColor.value.set("#ffd8a0"),e.sunDir.value.set(-.85,.14,-.35).normalize(),this.sun.color.set("#ffb784"),this.sun.intensity=1.75,this.sun.position.set(46,16,-26),this.hemi.color.set("#8fa7d6"),this.hemi.groundColor.set("#5a4752"),this.hemi.intensity=.75,this.scene&&(this.scene.fog=new Sr("#e9a479",40,190)),this.lampMats.forEach(i=>{i.emissiveIntensity=1.9}),this.hallLights.forEach(i=>{i.intensity=1}),this.clouds.forEach(i=>{i.material.opacity=.75}))}get currentMood(){return this.mood}update(t,e){this.time+=t;const i=this.petalGeo.getAttribute("position"),n=i.array;for(let o=0;o<this.petalData.length;o++){const a=this.petalData[o];for(let r=0;r<3;r++){const c=(o*3+r)*3,l=this.time*a.speed+a.phase+r*1.7,h=(l*.35+r*.33)%1;n[c]=a.center.x+Math.cos(l*.8+r)*a.radius+Math.sin(l*1.6)*.3,n[c+1]=a.height*(1-h)+.15,n[c+2]=a.center.z+Math.sin(l*.7+r*2)*a.radius+Math.cos(l*1.3)*.3}}i.needsUpdate=!0;for(let o=0;o<this.clouds.length;o++){const a=this.clouds[o];a.position.x+=t*(.6+o*.08),a.position.x>240&&(a.position.x=-240)}this.landmarks.sky.position.copy(e)}}const rg=1775138,Ql=new Map;function Jt(s,t={}){const e=`${s}|${t.doubleSide?"d":""}|${t.map?t.map.uuid:""}`;let i=Ql.get(e);return i||(i=new Wn({color:new Wt(s),gradientMap:Do(4),map:t.map??null,side:t.doubleSide?Ie:Wi}),i.onBeforeCompile=n=>{n.uniforms.uRimColor={value:new Wt(12575999)},n.uniforms.uRimStrength={value:.34},n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRimColor;
uniform float uRimStrength;`).replace("#include <tonemapping_fragment>",`
          {
            float rim = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
            rim = pow(rim, 3.2);
            gl_FragColor.rgb += uRimColor * rim * uRimStrength;
          }
          #include <tonemapping_fragment>`)},i.customProgramCacheKey=()=>"toon-rim",Ql.set(e,i)),i}function Bi(s,t={}){return new se({color:new Wt(s),map:t.map??null,transparent:(t.opacity??1)<1,opacity:t.opacity??1,depthWrite:(t.opacity??1)>=1,side:t.doubleSide?Ie:Wi})}function On(s,t,e,i={}){const{bulge:n=0,bulgeAt:o=.35,flat:a=1,seg:r=16,rings:c=12}=i,l=[],h=[],p=_=>{let u=s+(t-s)*Math.pow(_,.85);return n&&(u+=n*Math.exp(-((_-o)**2)/.045)),u};for(let _=0;_<=c;_++){const u=_/c,m=p(u),v=-u*e;for(let S=0;S<r;S++){const M=S/r*Math.PI*2;l.push(Math.cos(M)*m,v,Math.sin(M)*m*a)}}for(let _=0;_<c;_++)for(let u=0;u<r;u++){const m=_*r+u,v=_*r+(u+1)%r,S=(_+1)*r+(u+1)%r,M=(_+1)*r+u;h.push(m,v,S,m,S,M)}const d=l.length/3;l.push(0,0,0);const f=l.length/3;l.push(0,-e,0);for(let _=0;_<r;_++){h.push(d,(_+1)%r,_);const u=c*r;h.push(f,u+_,u+(_+1)%r)}const g=new De;return g.setAttribute("position",new ue(l,3)),g.setIndex(h),g.computeVertexNormals(),g}const oh={value:new ut(1600,900)},lg=1.15;function jl(s,t){oh.value.set(Math.max(1,s),Math.max(1,t))}const tc=new Map;function cg(s){const t=Math.round(s*1e3);let e=tc.get(t);return e||(e=new qi({uniforms:{uThickness:{value:s},uColor:{value:new Wt(rg)},uViewport:oh},vertexShader:`
        uniform float uThickness;
        uniform vec2 uViewport;
        void main() {
          vec3 n = normalize(normalMatrix * normal);
          vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          // tilt the direction with the aspect ratio so lines stay even
          vec2 dir = vec2(n.x, n.y * (uViewport.x / uViewport.y));
          float len = length(dir);
          if (len > 1e-4) {
            dir /= len;
            // uThickness is authored in the same units as before (~0.02), so a
            // scale of 60 turns it into roughly two pixels of ink
            clip.xy += dir * (uThickness * 60.0 * ${lg.toFixed(2)}) * (2.0 / uViewport.y) * clip.w;
          }
          gl_Position = clip;
        }`,fragmentShader:`
        uniform vec3 uColor;
        void main() { gl_FragColor = vec4(uColor, 1.0); }`,side:Je}),tc.set(t,e)),e}function me(s,t=.03){const e=new I(s.geometry,cg(t));return e.castShadow=!1,e.receiveShadow=!1,e.renderOrder=-1,e.matrixAutoUpdate=!1,s.add(e),e}function ga(s,t){const e=t.segments??Math.max(6,s.length*4),i=new Od(s,!1,"catmullrom",.4),n=[],o=new C(0,1,0),a=new C,r=new C,c=new C;for(let g=0;g<=e;g++){const _=g/e,u=i.getPoint(_);i.getTangent(_,a).normalize();const m=t.push?t.push.clone().normalize():u.clone().setY(0).normalize();r.crossVectors(a,Math.abs(a.dot(o))>.95?m:o).normalize(),r.lengthSq()<.001&&r.set(1,0,0),c.crossVectors(r,a).normalize().lerp(m,.55).normalize();const v=sr.lerp(t.width,t.tipWidth??t.width*.25,_*_)*.5,S=(t.thickness??t.width*.32)*(1-_*.6)*.5,M=(t.twist??0)*_,T=r.clone().multiplyScalar(Math.cos(M)).addScaledVector(c,Math.sin(M)),w=c.clone().multiplyScalar(Math.cos(M)).addScaledVector(r,-Math.sin(M));n.push([u.clone().addScaledVector(T,v).addScaledVector(w,S),u.clone().addScaledVector(T,-v).addScaledVector(w,S),u.clone().addScaledVector(T,-v).addScaledVector(w,-S),u.clone().addScaledVector(T,v).addScaledVector(w,-S)])}const l=[];for(const g of n)for(const _ of g)l.push(_.x,_.y,_.z);const h=[];for(let g=0;g<n.length-1;g++){const _=g*4,u=(g+1)*4;for(let m=0;m<4;m++){const v=(m+1)%4;h.push(_+m,u+m,u+v),h.push(_+m,u+v,_+v)}}h.push(0,2,1,0,3,2);const p=(n.length-1)*4;h.push(p,p+1,p+2,p,p+2,p+3);const d=new De;d.setAttribute("position",new ue(l,3)),d.setIndex(h),d.computeVertexNormals();const f=new I(d,t.material);return f.castShadow=!0,f}function ah(s,t,e){const i=document.createElement("canvas");i.width=s,i.height=t;const n=i.getContext("2d");e(n);const o=new yi(i);return o.colorSpace=Re,o.anisotropy=4,o.needsUpdate=!0,o}function hg(s,t){return ah(256,256,e=>{if(e.fillStyle=t,e.fillRect(0,0,256,256),s==="tummy")["MY","TUMMY","HURTS"].forEach((n,o)=>{e.save(),e.translate(128,82+o*50),e.rotate((o-1)*.04),e.font="bold 40px sans-serif",e.textAlign="center",e.fillStyle="#f2c94c",e.fillText(n,0,0),e.restore()});else if(s==="hearts"){const i=["MY","HEART","HURTS"],n=["#ffd166","#ff6b8a","#7ad7f0"];i.forEach((o,a)=>{e.save(),e.translate(128,74+a*56),e.rotate((a-1)*.05),e.font="bold 44px sans-serif",e.textAlign="center",e.fillStyle=n[a],e.fillText(o,0,0),e.restore()}),e.fillStyle="#38d6c2",e.beginPath(),e.arc(196,214,16,0,Math.PI*2),e.fill()}else if(s==="smiley")e.strokeStyle="#2b2330",e.lineWidth=9,e.beginPath(),e.arc(128,132,62,0,Math.PI*2),e.stroke(),e.fillStyle="#2b2330",e.beginPath(),e.arc(106,114,9,0,Math.PI*2),e.arc(150,114,9,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(128,136,34,.2,Math.PI-.2),e.stroke(),e.lineWidth=8,e.beginPath(),e.arc(128,132,74,Math.PI*1.08,Math.PI*1.92),e.stroke();else if(s==="plaid"){e.fillStyle="#e8934a",e.fillRect(0,0,256,256),e.fillStyle="rgba(120,52,26,.55)";for(let i=0;i<256;i+=64)e.fillRect(i,0,26,256),e.fillRect(0,i,256,26);e.fillStyle="rgba(255,240,200,.30)";for(let i=40;i<256;i+=64)e.fillRect(i,0,6,256),e.fillRect(0,i,256,6)}else{e.fillStyle=t,e.fillRect(0,0,256,256);for(let i=0;i<256;i+=42)e.fillStyle=i%84===0?"rgba(255,255,255,.85)":"rgba(20,20,30,.25)",e.fillRect(0,i,256,18)}})}function dg(s,t){return ah(512,512,e=>{e.fillStyle=t,e.fillRect(0,0,512,512);const i=e.createLinearGradient(0,512,0,0);i.addColorStop(0,"rgba(0,0,0,.10)"),i.addColorStop(.35,"rgba(0,0,0,0)"),i.addColorStop(1,"rgba(255,255,255,.08)"),e.fillStyle=i,e.fillRect(0,0,512,512);for(const n of[0,512])if(s==="tummy"){const o=["MY","TUMMY","HURTS"],a=["#f2c94c","#f2c94c","#f2c94c"];o.forEach((r,c)=>{e.save(),e.translate(n,214+c*20),e.rotate((c-1)*.04),e.font="bold 17px sans-serif",e.textAlign="center",e.fillStyle=a[c],e.fillText(r,0,0),e.restore()})}else if(s==="hearts"){const o=["MY","HEART","HURTS"],a=["#ffd166","#ff6b8a","#7ad7f0"];o.forEach((r,c)=>{e.save(),e.translate(n,196+c*24),e.rotate((c-1)*.05),e.font="bold 19px sans-serif",e.textAlign="center",e.fillStyle=a[c],e.fillText(r,0,0),e.restore()}),e.strokeStyle="#38d6c2",e.lineWidth=3,e.beginPath(),e.arc(n,288,9,0,Math.PI*2),e.stroke(),e.fillStyle="#ff6b8a",e.beginPath(),e.moveTo(n,320),e.bezierCurveTo(n-13,306,n-8,294,n,302),e.bezierCurveTo(n+8,294,n+13,306,n,320),e.fill()}else e.strokeStyle="#2b2330",e.lineWidth=4,e.beginPath(),e.arc(n,250,30,0,Math.PI*2),e.stroke(),e.fillStyle="#2b2330",e.beginPath(),e.arc(n-10,243,4,0,Math.PI*2),e.arc(n+10,243,4,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(n,252,15,.25,Math.PI-.25),e.stroke(),e.lineWidth=3.5,e.beginPath(),e.arc(n,250,36,Math.PI*1.1,Math.PI*1.9),e.stroke()})}function ug(s,t,e){const i=new Wt(s),n=new Wt(t);return`#${i.lerp(n,e).getHexString()}`}const io=512;function Ue(s,t){const e=new Wt(s);return`rgba(${Math.round(e.r*255)},${Math.round(e.g*255)},${Math.round(e.b*255)},${t})`}function ai(s,t){const e=new Wt(s),i={h:0,s:0,l:0};return e.getHSL(i),e.setHSL(i.h,i.s,Math.max(0,Math.min(1,i.l+t))),`#${e.getHexString()}`}function nn(s,t,e,i,n,o=0){s.beginPath(),s.ellipse(t,e,Math.max(.1,i),Math.max(.1,n),o,0,Math.PI*2)}function no(s,t,e){s.beginPath(),s.moveTo(t,e)}function fg(s,t,e,i,n,o,a){const{side:r,open:c,tilt:l}=a;s.save(),s.translate(t,e),s.rotate(l);const h=n*.5*Math.max(.1,c);if(a.closed||a.crescent){s.strokeStyle=o.lash,s.lineCap="round",s.lineWidth=9,no(s,-i*.46*r,n*.04),s.quadraticCurveTo(0,a.crescent?-n*.3:n*.24,i*.46*r,n*0),s.stroke(),s.lineWidth=4,s.strokeStyle=Ue(o.lash,.6),no(s,-i*.44*r,n*0),s.quadraticCurveTo(-i*.5*r,-n*.12,-i*.58*r,-n*.17),s.stroke(),s.restore();return}const p=s.createLinearGradient(0,-h,0,h);p.addColorStop(0,"#e7dcea"),p.addColorStop(.5,"#fdfbfd"),p.addColorStop(1,"#f4eef7"),s.fillStyle=p,s.beginPath(),s.moveTo(-i*.5*r,h*.3),s.quadraticCurveTo(-i*.3*r,-h*.92,i*.1*r,-h*.98),s.quadraticCurveTo(i*.46*r,-h*.92,i*.5*r,-h*.3),s.quadraticCurveTo(i*.3*r,h*.92,-i*.08*r,h),s.quadraticCurveTo(-i*.36*r,h*.86,-i*.5*r,h*.3),s.closePath(),s.fill(),s.save(),s.clip();const d=i*.37,f=Math.min(h*1.18,n*.62),g=i*.02*r,_=h*.02,u=s.createLinearGradient(0,_-f,0,_+f);u.addColorStop(0,ai(o.eyeDark,-.16)),u.addColorStop(.42,o.eyeDark),u.addColorStop(.74,o.eye),u.addColorStop(1,ai(o.eye,.12)),nn(s,g,_,d,f),s.fillStyle=u,s.fill(),s.lineWidth=4,s.strokeStyle=Ue(ai(o.eyeDark,-.22),.75),s.stroke(),nn(s,g,_+f*.05,d*.4,f*.44),s.fillStyle=ai(o.eyeDark,-.34),s.fill();const m=s.createRadialGradient(g,_+f*.5,1,g,_+f*.3,d*1.1);m.addColorStop(0,Ue(ai(o.eye,.34),.5)),m.addColorStop(1,Ue(ai(o.eye,.34),0)),nn(s,g,_+f*.3,d*.9,f*.7),s.fillStyle=m,s.fill(),nn(s,g-d*.34,_-f*.42,d*.24,f*.2,-.4),s.fillStyle="rgba(255,255,255,.92)",s.fill(),nn(s,g+d*.34,_+f*.4,d*.11,f*.09),s.fillStyle="rgba(255,255,255,.55)",s.fill();const v=s.createLinearGradient(0,-h*1.05,0,-h*.1);v.addColorStop(0,Ue(o.lash,.5)),v.addColorStop(1,Ue(o.lash,0)),nn(s,0,-h*.95,i*.6,h*.62),s.fillStyle=v,s.fill(),s.restore(),s.lineCap="round",s.fillStyle=o.lash,s.beginPath(),s.moveTo(-i*.5*r,h*.26),s.quadraticCurveTo(-i*.34*r,-h*1.02,i*.12*r,-h*1.1),s.quadraticCurveTo(i*.46*r,-h*1.04,i*.53*r,-h*.34),s.quadraticCurveTo(i*.4*r,-h*.78,i*.1*r,-h*.86),s.quadraticCurveTo(-i*.3*r,-h*.86,-i*.5*r,h*.26),s.closePath(),s.fill(),s.beginPath(),s.moveTo(-i*.46*r,-h*.42),s.quadraticCurveTo(-i*.7*r,-h*.9,-i*.82*r,-h*.78),s.quadraticCurveTo(-i*.62*r,-h*.28,-i*.44*r,-h*.14),s.closePath(),s.fill(),s.strokeStyle=Ue(ai(o.skin,-.34),.5),s.lineWidth=2.6,no(s,-i*.3*r,-h*1.34),s.quadraticCurveTo(i*.1*r,-h*1.6,i*.5*r,-h*1),s.stroke(),s.strokeStyle=Ue(o.lash,.26),s.lineWidth=2.2,no(s,-i*.22*r,h*.98),s.quadraticCurveTo(i*.04*r,h*1.06,i*.34*r,h*.78),s.stroke(),s.restore()}function pg(s,t,e,i,n,o,a,r){s.save(),s.translate(t,e+a),s.rotate(o*r),s.fillStyle=n.brow,s.beginPath();const c=11;s.moveTo(-i*.5*r,c*.7),s.quadraticCurveTo(-i*.12*r,-c*1.2,i*.44*r,-c*.35),s.quadraticCurveTo(i*.5*r,-c*.1,i*.46*r,c*.25),s.quadraticCurveTo(-i*.06*r,-c*.25,-i*.5*r,c*1.15),s.closePath(),s.fill(),s.restore()}function mg(s,t,e,i,n){const{w:o,h:a,curve:r,open:c}=n;if(s.save(),s.translate(t,e),c){s.beginPath(),s.moveTo(-o*.5,0),s.quadraticCurveTo(0,-a*(.4+r),o*.5,0),s.quadraticCurveTo(0,a*(1.5-r*.4),-o*.5,0),s.closePath();const l=s.createLinearGradient(0,-a,0,a*1.4);l.addColorStop(0,"#5d2233"),l.addColorStop(.55,i.mouth),l.addColorStop(1,"#e2708f"),s.fillStyle=l,s.fill(),n.teeth&&(s.beginPath(),s.moveTo(-o*.5,0),s.quadraticCurveTo(0,-a*(.4+r),o*.5,0),s.quadraticCurveTo(0,-a*(.1+r),-o*.5,0),s.closePath(),s.fillStyle="rgba(255,255,255,.92)",s.fill()),n.fang&&(s.beginPath(),s.moveTo(o*.18,-a*.05),s.lineTo(o*.28,a*.28),s.lineTo(o*.1,a*.02),s.closePath(),s.fillStyle="#fffaf4",s.fill()),s.strokeStyle=Ue(i.mouth,.55),s.lineWidth=3,s.beginPath(),s.moveTo(-o*.5,0),s.quadraticCurveTo(0,-a*(.45+r),o*.5,0),s.stroke()}else s.strokeStyle=i.mouth,s.lineCap="round",s.lineWidth=7.5,s.beginPath(),s.moveTo(-o*.5,-r*a*.4),s.quadraticCurveTo(0,r*a*1.5,o*.5,-r*a*.4),s.stroke(),s.strokeStyle=Ue(ai(i.mouth,.25),.55),s.lineWidth=2.5,s.beginPath(),s.moveTo(-o*.28,r*a*.9+5),s.quadraticCurveTo(0,r*a*.9+11,o*.28,r*a*.9+5),s.stroke();s.restore()}function gg({emotion:s,blink:t,style:e}){const i=document.createElement("canvas");i.width=io,i.height=io;const n=i.getContext("2d");n.clearRect(0,0,io,io);const o=266,a=95,r=92,c=80,l={neutral:{open:1,browAngle:.02,browLift:0,mouth:{w:44,h:12,curve:.25,open:!1},blush:0,tilt:0},smile:{open:.92,browAngle:.05,browLift:-4,mouth:{w:58,h:17,curve:.75,open:!1},blush:.35,tilt:0},laugh:{open:0,browAngle:.12,browLift:-6,mouth:{w:66,h:30,curve:.9,open:!0,teeth:!0},blush:.45,tilt:0,crescent:!0},surprise:{open:1.18,browAngle:.2,browLift:-18,mouth:{w:26,h:22,curve:.15,open:!0},blush:.12,tilt:0},sad:{open:.9,browAngle:-.34,browLift:-2,mouth:{w:32,h:10,curve:-.6,open:!1},blush:.1,tilt:.03},shy:{open:.82,browAngle:-.16,browLift:2,mouth:{w:30,h:9,curve:.25,open:!1},blush:.9,tilt:-.02},angry:{open:.84,browAngle:.42,browLift:5,mouth:{w:40,h:16,curve:-.25,open:!1},blush:.25,tilt:.02},smug:{open:.88,browAngle:.12,browLift:-5,browLiftR:6,mouth:{w:44,h:13,curve:.45,open:!1},blush:.12,tilt:0},soft:{open:.8,browAngle:-.06,browLift:2,mouth:{w:38,h:11,curve:.4,open:!1},blush:.5,tilt:0}},h=l[s]??l.neutral;if(h.blush>0)for(const d of[-1,1]){const f=n.createRadialGradient(256+d*156,330,4,256+d*156,330,66);if(f.addColorStop(0,Ue(e.blush,.55*h.blush)),f.addColorStop(.6,Ue(e.blush,.28*h.blush)),f.addColorStop(1,Ue(e.blush,0)),nn(n,256+d*156,330,66,30),n.fillStyle=f,n.fill(),h.blush>.4){n.strokeStyle=Ue(ai(e.blush,-.1),.4*h.blush),n.lineWidth=3;for(let g=-1;g<=1;g++)n.beginPath(),n.moveTo(256+d*156+g*14-5,334),n.lineTo(256+d*156+g*14+5,323),n.stroke()}}n.lineCap="round",n.strokeStyle=Ue(ai(e.skin,-.42),.6),n.lineWidth=2.8;for(const d of[-1,1])n.beginPath(),n.moveTo(256+d*6,311),n.quadraticCurveTo(256+d*10,314,256+d*5,315),n.stroke();n.strokeStyle=Ue(ai(e.skin,-.2),.3),n.lineWidth=2.2,n.beginPath(),n.moveTo(249,317),n.quadraticCurveTo(256,320,263,317),n.stroke();for(const d of[-1,1])fg(n,256+d*a,o,r,c,e,{side:d,open:h.open,tilt:d*(h.tilt+.02),closed:t||h.closed,crescent:h.crescent&&!t}),pg(n,256+d*(a+2),o-55,r*.7,e,h.browAngle,d===1?h.browLiftR??h.browLift:h.browLift,d);if(e.glasses){n.strokeStyle="#22202b",n.lineWidth=6;for(const d of[-1,1])n.beginPath(),n.ellipse(256+d*a,o-2,61,50,0,0,Math.PI*2),n.stroke(),n.fillStyle="rgba(180,220,255,.10)",n.fill(),n.strokeStyle="rgba(255,255,255,.55)",n.lineWidth=3,n.beginPath(),n.arc(256+d*a-10,o-14,30,Math.PI*1.05,Math.PI*1.45),n.stroke(),n.strokeStyle="#22202b",n.lineWidth=6;n.beginPath(),n.moveTo(222,o-12),n.quadraticCurveTo(256,o-22,290,o-12),n.stroke();for(const d of[-1,1])n.beginPath(),n.moveTo(256+d*(a+54),o-10),n.lineTo(256+d*(a+62),o-22),n.stroke()}if(e.bandaid){n.save(),n.translate(374,322),n.rotate(-.35);const d=54,f=20;n.fillStyle="#e6c9a6",n.beginPath(),n.roundRect(-d/2,-f/2,d,f,6),n.fill(),n.strokeStyle="rgba(150,110,80,.55)",n.lineWidth=2,n.stroke(),n.fillStyle="rgba(255,255,255,.35)",n.beginPath(),n.roundRect(-d/4-4,-f/2+2,d/2+8,f-4,4),n.fill(),n.fillStyle="rgba(120,85,60,.45)";for(const g of[-5,5])n.beginPath(),n.arc(g,0,1.6,0,Math.PI*2),n.fill();n.restore()}if(e.freckles){n.fillStyle=Ue(ai(e.skin,-.22),.55);let d=7;const f=()=>(d=(d*9301+49297)%233280,d/233280);for(let g=0;g<26;g++){const u=256+(g%2===0?-1:1)*(86+f()*80),m=292+f()*56;n.beginPath(),n.arc(u,m,1.4+f()*1.5,0,Math.PI*2),n.fill()}for(let g=0;g<8;g++)n.beginPath(),n.arc(242+f()*28,306+f()*14,1.3+f(),0,Math.PI*2),n.fill()}const p=n.createLinearGradient(0,380,0,470);return p.addColorStop(0,Ue(ai(e.skin,-.16),0)),p.addColorStop(1,Ue(ai(e.skin,-.16),.22)),nn(n,256,430,150,62),n.fillStyle=p,n.fill(),i}const ec={closed:{w:34,h:8,curve:.15,open:!1},soft:{w:44,h:14,curve:.45,open:!1},open:{w:44,h:20,curve:.35,open:!0},wide:{w:50,h:26,curve:.55,open:!0,teeth:!0},smile:{w:52,h:16,curve:.8,open:!1},frown:{w:34,h:10,curve:-.55,open:!1},smirk:{w:46,h:13,curve:.35,open:!1},o:{w:26,h:24,curve:.1,open:!0}};function _g(s,t){const e=document.createElement("canvas");e.width=192,e.height=96;const i=e.getContext("2d");i.clearRect(0,0,192,96);const n=ec[t]??ec.closed;return mg(i,96,56,s,{...n,w:n.w*1.6,h:n.h*1.24,fang:s.fang&&n.open}),e}class vg{constructor(t,e){this.key=t,this.style=e,this.cache=new Map,this.mouthCache=new Map}mouth(t){let e=this.mouthCache.get(t);return e||(e=new yi(_g(this.style,t)),e.colorSpace=Re,e.minFilter=We,e.magFilter=We,e.generateMipmaps=!1,this.mouthCache.set(t,e)),e}texture(t,e=!1){const i=`${t}${e?"_b":""}`;let n=this.cache.get(i);if(!n){const o=gg({emotion:t,blink:e,style:this.style});n=new yi(o),n.colorSpace=Re,n.anisotropy=4,n.minFilter=We,n.magFilter=We,n.generateMipmaps=!1,this.cache.set(i,n)}return n}dispose(){for(const t of this.cache.values())t.dispose();for(const t of this.mouthCache.values())t.dispose();this.cache.clear(),this.mouthCache.clear()}}const ie=.1435;function _a(s,t=3.2,e=.034){const i=s.attributes.position;for(let n=0;n<i.count;n++){const o=i.getY(n);if(o<e){const a=Math.min(1,(e-o)/(ie*1.1)),r=1-t*.135*Math.pow(a,1.35);i.setX(n,i.getX(n)*r),i.setZ(n,i.getZ(n)*(r*1.03)),i.getZ(n)>0&&i.setZ(n,i.getZ(n)+a*a*ie*.1)}}return i.needsUpdate=!0,s.computeVertexNormals(),s}class xg{constructor(t){this.group=new qt,this.body=new qt,this.head=new qt,this.hairGroup=new qt,this.spine=new qt,this.chest=new qt,this.hips=new qt,this.armL=new qt,this.armR=new qt,this.foreL=new qt,this.foreR=new qt,this.legL=new qt,this.legR=new qt,this.shinL=new qt,this.shinR=new qt,this.mouthShape="closed",this.baseMouth="closed",this.mouthTimer=0,this.mouthFrame=0,this.skirt=null,this.lookPoint=null,this.mouthless=!0,this.hairTail=null,this.eyes=[],this.phase=Math.random()*Math.PI*2,this.t=Math.random()*10,this.emotion="neutral",this.blinkIn=2.2+Math.random()*3.5,this.blinkFor=0,this.talkT=0,this.headBaseY=0,this.baseArmRot=.06,this.shootPose=0,this.options=t,this.height=t.height??1.7;const e=this.height/1.7,i=t.build??1;this.group.add(this.body),this.body.scale.set(e*i,e,e*i),this.group.rotation.y=0;const n=t.eye??"#5fbfe8",o=t.eyeDark??"#23507f",a={skin:t.skin,brow:t.hairShade??t.hair,eye:n,eyeDark:o,lash:t.lash??ug(t.hairShade??t.hair,"#1a1420",.55),mouth:t.mouth??"#a34a63",blush:t.blush??"#ff8fa8",fang:!1,freckles:t.freckles,glasses:t.glasses,bandaid:t.bandaid};this.face=new vg(t.hair+n,a),this.buildLegs(),this.buildTorso(),this.buildArms(),this.buildHead();const r=t.proportions??1;r!==1&&(this.skullGroup.scale.setScalar(r),this.head.position.y=.456*(r<1?.94:1.02)),this.buildHair(),this.buildExtras(),this.buildShadow(),this.setEmotion("neutral")}buildLegs(){const t=this.options,e=Jt(t.skin),i=t.bareLegs?e:Jt(t.bottom),n=Jt(t.shoes),o=Jt(t.sole??"#f3efe6");for(const[a,r,c]of[[this.legL,this.shinL,-1],[this.legR,this.shinR,1]]){a.position.set(.082*c,.88,0);const l=t.shorts?Jt(t.bottom):i,h=new I(new re(.079,14,12),l);h.scale.set(1,.92,1),a.add(h);const p=new I(On(.088,.058,.435,{bulge:.008,bulgeAt:.32,flat:.93,seg:18,rings:14}),i);if(p.position.y=.012,p.castShadow=!0,me(p,.028),a.add(p),t.shorts){const T=Jt(t.bottom),w=new I(new Lt(.091,.097,.19,16),T);w.position.y=-.082,w.scale.set(1,1,.95),w.castShadow=!0,me(w,.026),a.add(w);const x=new I(new Lt(.098,.1,.024,16),T);x.position.y=-.176,x.scale.set(1,1,.95),a.add(x)}r.position.y=-.42;const d=new I(new re(.058,14,12),i);d.scale.set(1,.9,.95),r.add(d);const f=new I(On(.057,.031,.36,{bulge:.011,bulgeAt:.24,flat:.88,seg:16,rings:12}),i);if(f.position.y=-.01,f.castShadow=!0,me(f,.026),r.add(f),t.socks){const T=new I(new Lt(.055,.05,.13,12),Jt(t.socks));if(T.position.y=-.31,me(T,.024),r.add(T),t.sockStripe){const w=new I(new Lt(.056,.056,.022,12),Jt(t.sockStripe));w.position.y=-.27,r.add(w)}}const g=new qt;g.position.set(0,-.36,.012);const _=new I(new re(1,18,12),n);_.scale.set(.052,.046,.108),_.position.set(0,-.026,.03),_.castShadow=!0,me(_,.026);const u=new I(new re(.05,14,10),n);u.scale.set(1,.66,1.25),u.position.set(0,-.036,.108),me(u,.024);const m=new I(new re(.049,14,10),o);m.scale.set(.98,.34,1.06),m.position.set(0,-.062,.112);const v=new I(new dt(.098,.05,.06),o);v.position.set(0,-.052,-.058);const S=new I(new dt(.112,.034,.212),o);S.position.set(0,-.076,.032),me(S,.022);const M=new I(new si(.043,.011,8,18),n);M.rotation.x=Math.PI/2-.12,M.scale.set(1.06,1,.86),M.position.set(0,.012,-.012),g.add(M);for(let T=0;T<3;T++){const w=new I(new dt(.052,.006,.012),Bi("#f6f4ef"));w.position.set(0,.012-T*.014,.045+T*.02),g.add(w)}if(g.add(_,u,m,v,S),t.boots){const T=new I(new Lt(.062,.07,.16,12),n);T.position.set(0,.05,0),me(T,.024),g.add(T)}r.add(g),a.add(r),this.body.add(a)}}buildTorso(){const t=this.options,e=Jt(t.top),i=Jt(t.bottom),n=Jt(t.skin);this.body.add(this.hips),this.hips.position.y=.88;const o=[new ut(.001,-.14),new ut(.075,-.13),new ut(.112,-.09),new ut(.116,-.02),new ut(.11,.04),new ut(.001,.05)],a=t.shorts?i:t.bareLegs?n:i,r=new I(new Gn(o,18),a);if(r.scale.set(1,1,.8),r.castShadow=!0,me(r,.028),this.hips.add(r),t.skirt){const m=new Lt(.135,.255,.29,18,1,!0),v=m.attributes.position;for(let w=0;w<v.count;w++)if(v.getY(w)<0){const E=v.getX(w),D=v.getZ(w),P=Math.atan2(D,E),U=1+Math.cos(P*18)*.055;v.setX(w,E*U),v.setZ(w,D*U)}v.needsUpdate=!0,m.computeVertexNormals();const S=new I(m,Jt(t.bottom,{doubleSide:!0}));S.position.y=-.16,this.skirt=S,S.castShadow=!0,me(S,.026),this.hips.add(S);const M=new I(new Lt(.258,.262,.035,18,1,!0),Jt(t.accent===t.bottom?t.top:t.accent,{doubleSide:!0}));M.position.y=-.3,this.hips.add(M);const T=new I(new Lt(.126,.138,.05,18),Jt(t.accent===t.bottom?t.top:t.accent));T.position.y=-.005,this.hips.add(T)}if(t.shorts){const u=[new ut(.001,-.112),new ut(.07,-.108),new ut(.097,-.086),new ut(.106,-.04),new ut(.105,.006),new ut(.098,.044),new ut(.001,.05)],m=new I(new Gn(u,20),i);m.position.y=-.052,m.scale.z=.84,me(m,.026),this.hips.add(m)}this.hips.add(this.spine),this.spine.position.y=.11;const c=[new ut(.001,-.078),new ut(.086,-.074),new ut(.092,-.01),new ut(.09,.055),new ut(.1,.12),new ut(.114,.19),new ut(.126,.255),new ut(.132,.31),new ut(.13,.355),new ut(.118,.392),new ut(.088,.412),new ut(.06,.424),new ut(.001,.43)],l=new Gn(c,22),h=new C(1,1,.78),p=t.print==="hearts"||t.print==="smiley"||t.print==="tummy"?Jt("#ffffff",{map:dg(t.print,t.top)}):e,d=new I(l,p);d.scale.copy(h),d.position.y=0,d.castShadow=!0,me(d,.028),this.spine.add(d),this.spine.add(this.chest),this.chest.position.y=.22;const f=n,g=new I(new Lt(.05,.058,.105,14),f);g.position.y=.432,this.spine.add(g);for(const u of[-1,1]){const m=new I(new re(.058,14,10),e);m.scale.set(1.45,.5,.85),m.position.set(.052*u,.398,-.004),m.rotation.z=-.3*u,this.spine.add(m)}const _=new I(new re(.062,14,10),n);if(_.scale.set(1.25,.62,.9),_.position.y=.405,this.spine.add(_),t.outfit==="sailor"){const u=Jt(t.collar??t.accent,{doubleSide:!0}),m=new I(new _n(.15,.15,18,1,!0),u);m.scale.set(1,1,.72),m.position.y=.325,m.rotation.x=Math.PI,this.spine.add(m);const v=new I(new dt(.13,.09,.012),u);v.position.set(0,.31,-.1),v.rotation.x=.25,this.spine.add(v)}else if(t.outfit==="blouse"||t.outfit==="cardigan"){const u=Jt(t.collar??"#f7f4ee"),m=new I(new Lt(.062,.075,.055,14,1,!0),u);m.position.y=.4,this.spine.add(m)}if(t.ribbon){const u=new qt,m=Jt(t.ribbon);for(const S of[-1,1]){const M=new I(new _n(.035,.075,6),m);M.rotation.z=S*Math.PI*.5,M.rotation.x=.2,M.position.set(S*.04,0,0),me(M,.02),u.add(M)}const v=new I(new re(.022,10,8),m);u.add(v),u.position.set(0,.355,.078),this.spine.add(u)}if(t.outfit==="jacket"||t.outfit==="cardigan"){const u=[new ut(.001,0),new ut(.1,0),new ut(.112,.08),new ut(.126,.2),new ut(.145,.3),new ut(.148,.368),new ut(.1,.39)],m=Jt(t.accent===t.top?t.top:t.accent,{doubleSide:!0}),v=new I(new Gn(u,22,.62,Math.PI*2-1.24),m);v.scale.set(1.04,1,.86),v.position.y=.005,me(v,.028),this.spine.add(v);for(const S of[-1,1]){const M=new I(new dt(.035,.36,.016),m);M.position.set(S*.062,.208,.088),M.rotation.y=-S*.28,M.rotation.z=S*.04,me(M,.02),this.spine.add(M)}}if(t.plaid){const u=hg("plaid",t.accent),m=Jt(t.accent,{map:u}),v=new I(new Lt(.152,.118,.3,16,1,!0),m);v.scale.z=.72,v.position.y=.245,v.material.side=Ie,me(v,.028),this.spine.add(v)}this.mouthless}buildArms(){const t=this.options,e=Jt(t.top),i=Jt(t.skin),n=t.sleeve!=="short",o=t.outfit==="jacket"||t.outfit==="cardigan"?Jt(t.accent===t.top?t.top:t.accent):e,a=n?o:i;for(const[r,c,l]of[[this.armL,this.foreL,-1],[this.armR,this.foreR,1]]){r.position.set(.128*l,.362,0),r.rotation.z=-this.baseArmRot*l;const h=new I(new re(.058,14,12),o);h.scale.set(1,.82,.92),h.position.set(-.006*l,.006,0),r.add(h);const p=new I(On(.056,.041,.275,{bulge:.007,bulgeAt:.42,flat:.95,seg:14,rings:12}),a);if(p.position.y=-.015,p.castShadow=!0,me(p,.026),r.add(p),!n){const m=new I(On(.063,.052,.155,{seg:14,rings:6}),o);m.position.y=.026,me(m,.026),r.add(m)}c.position.y=-.292;const d=new I(new re(.047,12,10),a);c.add(d),c.rotation.x=-.16;const f=new I(On(.047,.027,.235,{bulge:.006,bulgeAt:.26,flat:.93,seg:14,rings:12}),a);if(f.position.y=-.008,f.castShadow=!0,me(f,.024),c.add(f),n){const m=new I(new Lt(.05,.047,.05,12),Jt(t.collar??t.top));m.position.y=-.235,c.add(m)}const g=new qt;g.position.y=-.242;const _=new I(new re(.04,12,10),i);_.scale.set(.8,1.05,.55),_.castShadow=!0,me(_,.02);for(let m=0;m<4;m++){const v=[.045,.05,.048,.04][m],S=new I(On(.0095,.007,v,{seg:8,rings:4}),i);S.position.set((m-1.5)*.0105,-.04,.004+Math.abs(m-1.5)*.002),S.rotation.x=.22,S.castShadow=!0,g.add(S)}const u=new I(new Tr(.014,.026,3,8),i);u.position.set(-.031*l,-.008,.012),u.rotation.z=l*.5,g.add(_,u),c.add(g),r.add(c),this.spine.add(r)}}hp(t,e,i=1.05,n=.97){return new C(Math.sin(t)*Math.cos(e)*ie*i,Math.sin(e)*ie*i*1.13,Math.cos(t)*Math.cos(e)*ie*i*n)}buildHead(){this.head.position.y=.456,this.headBaseY=.456,this.spine.add(this.head);const t=new qt;t.position.y=.115,t.name="skull",this.head.add(t),this.skullGroup=t;const e=Jt(this.options.skin),i=new re(ie,40,30);i.scale(.97,1.14,.94),_a(i);const n=new I(i,e);n.castShadow=!0,me(n,.03),t.add(n);for(const l of[-1,1]){const h=new I(new re(.032,10,8),e);h.scale.set(.4,1,.62),h.position.set(.118*l,-.005,-.005),t.add(h)}const o=new re(ie*1.012,48,36,Math.PI/2-.92,1.84,.52,2.06);o.scale(.97,1.14,.94),_a(o);const a=new se({map:this.face.texture("neutral"),transparent:!0,depthWrite:!1,alphaTest:.02,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});this.faceMesh=new I(o,a),this.faceMesh.renderOrder=2,this.faceMesh.frustumCulled=!1,t.add(this.faceMesh);const r=new re(ie*1.018,24,16,Math.PI/2-.34,.68,1.72,.3);r.scale(.97,1.14,.94),_a(r);const c=new se({map:this.face.mouth("closed"),transparent:!0,depthWrite:!1,alphaTest:.02,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5});this.mouthMesh=new I(r,c),this.mouthMesh.renderOrder=3,this.mouthMesh.frustumCulled=!1,t.add(this.mouthMesh)}buildHair(){const t=this.options,e=Jt(t.hair,{doubleSide:!0}),i=Jt(t.hairShade??t.hairHighlight??t.hair,{doubleSide:!0}),n=this.skullGroup,o=new I(new re(ie*1.075,32,22,Math.PI/2+.58,Math.PI*2-1.16,0,Math.PI*.75),e);o.scale.set(1,1.13,1),o.castShadow=!0,me(o,.034),n.add(o);const a=new I(new re(ie*1.12,30,20,Math.PI/2+1.5,Math.PI*2-3,.5,Math.PI*.6),e);a.scale.set(1,1.12,1.02),n.add(a);const r=(l,h,p,d=e,f=.028)=>{const g=l.map(([v,S,M])=>this.hp(v,S,M)),u=g[Math.floor(g.length/2)].clone().normalize(),m=ga(g,{width:h,tipWidth:p,thickness:f,material:d,segments:9,push:u});return n.add(m),m},c=[[[-.06,1.24],[-.16,.66],[-.24,.18]],[[.08,1.24],[.2,.68],[.28,.14]],[[-.32,1.18],[-.44,.58],[-.54,.22]],[[.32,1.18],[.46,.6],[.56,.24]],[[-.6,1.1],[-.74,.5],[-.84,.06]],[[.62,1.1],[.78,.52],[.88,.08]],[[-.86,1.02],[-1,.42],[-1.08,0]],[[.86,1.02],[1.02,.44],[1.1,.02]],[[.16,1.22],[.3,.74],[.38,.34]],[[-.2,1.2],[-.34,.72],[-.42,.32]],[[0,1.26],[.02,.8],[.04,.42]]];for(let l=0;l<c.length;l++){const h=c[l];r(h.map(([p,d])=>[p,d,1.075]),.05,.006,l%5===4?i:e,.018)}for(const l of[-1,1])r([[l*1.18,.78,1.08],[l*1.3,.05,1.1],[l*1.16,-.62,1.04]],.078,.02,i,.026),r([[l*.92,.62,1.06],[l*1.02,.02,1.09],[l*.94,-.42,1.03]],.05,.012,e,.022);switch(t.hairStyle){case"short":{for(let l=0;l<9;l++){const h=1.9+l/8*2.6,p=.95+l%3*.1;r([[h,p,1.06],[h+.06,p-.35,1.16],[h+.12,p-.62,1.2]],.075,.014,l%2?i:e,.03)}r([[0,1.42,1.02],[.1,1.62,1.02],[.22,1.72,.98]],.06,.008,e,.02),r([[-.2,1.4,1.02],[-.34,1.58,1],[-.48,1.62,.95]],.055,.008,i,.02);break}case"bob":{for(let l=0;l<7;l++){const h=Math.PI-1.3+l/6*2.6;r([[h,.55,1.09],[h,-.1,1.11],[h*1.03,-.72,1.05]],.085,.03,l%2?i:e,.028)}break}case"long":{for(let h=0;h<9;h++){const p=Math.PI-1.45+h/8*2.9;r([[p,.75,1.08],[p*1.02,-.15,1.14],[p*1.05,-1.25,1.1]],.12,.045,h%2?i:e,.03)}const l=new qt;l.position.set(0,-.03,-ie*.9);for(let h=0;h<3;h++){const p=ga([new C((h-1)*.045,.02,0),new C((h-1)*.06,-ie*1.5,-.02),new C((h-1)*.07,-ie*3.2,.03)],{width:.11,tipWidth:.035,thickness:.035,material:h%2?i:e,segments:8});l.add(p)}n.add(l),this.hairTail=l;break}case"ponytail":{for(let h=0;h<5;h++){const p=Math.PI-.9+h/4*1.8;r([[p,.6,1.08],[p,0,1.12],[p,-.6,1.06]],.1,.03,h%2?i:e,.026)}const l=new qt;l.position.set(0,ie*.55,-ie*1);for(let h=0;h<4;h++)l.add(ga([new C((h-1.5)*.02,0,0),new C((h-1.5)*.04,-ie*1.1,-ie*.25),new C((h-1.5)*.05,-ie*2.2,-ie*.1)],{width:.1,tipWidth:.028,thickness:.04,material:h%2?i:e,segments:8}));l.add(new I(new si(.03,.011,6,12),Jt(this.options.accent))),n.add(l),this.hairTail=l;break}case"spiky":{for(let l=0;l<11;l++){const h=l/11*Math.PI*2,p=.75+l%3*.18;r([[h,p,1.05],[h+.05,p+.35,1.12],[h+.1,p+.62,1.18]],.07,.006,l%2?e:i,.028)}break}case"wavy":{for(const l of[-1,1]){const h=new qt;h.position.copy(this.hp(l*1.02,1.05,1));const p=new I(new re(ie*.58,18,14),e);p.scale.set(1,.94,1),p.castShadow=!0,me(p,.032),h.add(p);for(let d=0;d<6;d++){const f=d/6*Math.PI*2,g=new I(new re(ie*.22,10,8),d%2?i:e);g.position.set(Math.cos(f)*ie*.5,Math.sin(f)*ie*.5,Math.sin(f*2)*ie*.18),h.add(g)}n.add(h)}for(let l=0;l<7;l++){const h=-.95+l*.32,p=new I(new re(ie*.155,10,8),l%2?i:e);p.scale.set(1,.85,.7),p.position.copy(this.hp(h,.74+l%2*.06,1.1)),n.add(p)}break}}if(r([[.9,1.15,1],[1.25,1.3,1.02],[1.5,1.12,1]],.03,.002,i,.01),r([[-.9,1.15,1],[-1.25,1.3,1.02],[-1.5,1.12,1]],.03,.002,i,.01),t.headband){const l=new I(new si(ie*1.02,ie*.085,10,40),Jt(t.headband));l.rotation.x=Math.PI/2.06,l.position.copy(this.hp(Math.PI,.42,1.02)),l.scale.set(1,1,.72),n.add(l)}if(t.flower){const l=Bi(t.flower,{doubleSide:!0}),h=Bi("#f2b23c"),p=new qt;for(let f=0;f<5;f++){const g=new I(new re(ie*.19,12,8),l);g.scale.set(1,.34,.78);const _=f/5*Math.PI*2;g.position.set(Math.cos(_)*ie*.17,Math.sin(_)*ie*.17,0),g.rotation.z=_,p.add(g)}const d=new I(new re(ie*.075,10,8),h);p.add(d),p.position.copy(this.hp(-1.3,.78,1.1)),p.rotation.set(.25,-1.15,.2),p.scale.setScalar(1.15),n.add(p)}}buildExtras(){const t=this.options;if(t.cap){const e=new qt,i=Jt(t.cap),n=new I(new re(ie*1.12,20,14,0,Math.PI*2,0,Math.PI*.5),i);n.scale.set(1,.85,1.02),me(n,.03);const o=new I(new Lt(.115,.13,.016,20,1,!1,-Math.PI*.55,Math.PI*1.1),Jt(t.capBrim??t.cap));o.position.set(0,.012,.055),o.scale.set(1,1,1.18),me(o,.024);const a=new I(new re(.012,8,6),Jt(t.capBrim??t.cap));a.position.y=ie*.56,e.add(n,o,a),e.position.set(0,.062,-.012),e.rotation.x=-.06,this.skullGroup.add(e)}if(t.goggles){const e=new qt,i=Bi("#3a3446"),n=new I(new si(ie*1.02,.009,6,26,Math.PI*1.55),i);n.rotation.x=Math.PI/2,n.rotation.z=Math.PI*.22,n.position.y=ie*.52;const o=Jt("#9be6ff"),a=Jt("#f0e9d8");for(const r of[-1,1]){const c=new I(new Lt(.029,.029,.018,14),a);c.rotation.x=Math.PI/2-.48,c.position.set(r*.05,ie*.62,.072);const l=new I(new Lt(.022,.022,.02,14),o);l.rotation.x=Math.PI/2-.48,l.position.set(r*.05,ie*.63,.075),me(c,.02),e.add(c,l)}e.add(n),this.skullGroup.add(e)}if(t.bow){const e=new qt,i=Jt(t.bow);for(const o of[-1,1]){const a=new I(new _n(.028,.052,6),i);a.rotation.z=o*Math.PI*.5,a.rotation.y=o*.2,a.position.set(o*.028,0,0),me(a,.02),e.add(a)}const n=new I(new re(.015,10,8),i);e.add(n),e.position.set(.062,ie*.82,-.02),e.rotation.set(.1,.5,-.3),this.skullGroup.add(e)}if(t.headphones){const e=new qt,i=Jt("#2c2b36"),n=new I(new si(ie*1.06,.016,8,24,Math.PI),i);n.rotation.z=Math.PI,n.position.y=ie*.34,e.add(n);for(const o of[-1,1]){const a=new I(new Lt(.043,.043,.028,14),i);a.rotation.z=Math.PI/2,a.position.set(o*ie*1.06,0,0);const r=new I(new si(.03,.011,6,16),Jt(t.accent));r.rotation.y=Math.PI/2,r.position.set(o*(ie*1.06-.016*o),0,0),me(a,.02),e.add(a,r)}if(t.headphones==="neck"){const o=new I(new si(.075,.014,8,24),i);o.rotation.x=Math.PI/2-.5,o.position.set(0,.378,.006),o.scale.set(1.05,1,1),me(o,.016),this.spine.add(o);for(const a of[-1,1]){const r=new I(new Lt(.033,.033,.024,14),i);r.rotation.z=Math.PI/2,r.rotation.x=-.35,r.position.set(a*.079,.352,.03),me(r,.016);const c=new I(new Lt(.024,.024,.026,12),Jt(t.accent));c.rotation.z=Math.PI/2,c.rotation.x=-.35,c.position.set(a*.079,.352,.038),this.spine.add(r,c)}}else e.position.y=.02,this.skullGroup.add(e)}if(t.fannyPack){const e=new I(new dt(.115,.062,.042),Jt(t.fannyPack));e.position.set(.095,.01,.062),e.rotation.z=-.16,me(e,.022),this.spine.add(e);const i=new I(new si(.118,.009,5,20),Jt(t.fannyPack));i.rotation.x=Math.PI/2-.16,i.scale.set(1,.72,1),i.position.y=.012,this.spine.add(i)}if(t.bag){const e=new qt,i=new I(new dt(.1,.13,.055),Jt(t.bag));i.position.y=-.07,me(i,.022);const n=new I(new si(.03,.005,5,14,Math.PI),Bi("#e7dccb"));n.position.y=0,e.add(i,n),e.position.set(.01,-.33,.03),e.rotation.z=.08,this.foreR.add(e)}if(t.drink){const e=new qt,i=new I(new Lt(.032,.026,.1,12),Bi(t.drink)),n=new I(new Lt(.034,.034,.012,12),Bi("#f6f2ea"));n.position.y=.055;const o=new I(new Lt(.005,.005,.09,6),Bi("#ff7ba8"));o.position.set(.008,.09,0),o.rotation.z=.2,e.add(i,n,o),e.position.set(0,-.35,.05),this.foreL.add(e)}if(t.accessory==="camera"){const e=new qt,i=Jt("#25252e"),n=new I(new dt(.105,.065,.045),i),o=new I(new Lt(.024,.026,.042,16),Jt("#41414f"));o.rotation.x=Math.PI/2,o.position.z=.038;const a=new I(new si(.025,.005,6,18),Jt("#c8c8d6"));a.position.z=.057;const r=new I(new dt(.03,.018,.012),Bi("#fdfdff"));r.position.set(.034,.038,.016),me(n,.02),e.add(n,o,a,r),e.position.set(-.088,-.028,.088),e.rotation.z=.12,this.spine.add(e);const c=new I(new si(.135,.006,5,22,Math.PI*.9),Jt("#33323f"));c.position.set(.01,.29,.01),c.rotation.set(.15,.2,Math.PI*.55),this.spine.add(c)}}buildShadow(){this.shadow=new I(new $t(.95,.95),new se({transparent:!0,opacity:.34,depthWrite:!1,toneMapped:!1})),this.shadow.name="shadow",this.shadow.rotation.x=-Math.PI/2,this.shadow.position.y=.014,this.group.add(this.shadow)}mouthForEmotion(t){switch(t){case"smile":return"smile";case"laugh":return"wide";case"surprise":return"o";case"sad":return"frown";case"shy":return"soft";case"angry":return"closed";case"smug":return"smirk";case"soft":return"soft";default:return"closed"}}setMouth(t){if(this.mouthShape===t||!this.mouthMesh)return;this.mouthShape=t;const e=this.mouthMesh.material;e.map=this.face.mouth(t),e.needsUpdate=!0}setEmotion(t){this.emotion=t,this.baseMouth=this.mouthForEmotion(t),this.talkT<=0&&this.setMouth(this.baseMouth),this.faceMesh&&(this.faceMesh.material.map=this.face.texture(t,this.blinkFor>0),this.faceMesh.material.needsUpdate=!0)}setTalking(t){t&&(this.talkT=.001,this.mouthTimer=0)}stopTalking(){this.talkT=0}wave(){const t=performance.now(),e=()=>{const i=(performance.now()-t)/900;i>=1||(this.armR.rotation.z=1.9*Math.sin(Math.min(1,i)*Math.PI)*(.6+.4*Math.sin(i*Math.PI*6)),requestAnimationFrame(e))};e()}lookAtPoint(t){this.lookPoint=t}faceTowards(t,e,i=6){const n=t.x-this.group.position.x,o=t.z-this.group.position.z;if(n*n+o*o<4e-4)return;const a=Math.atan2(n,o);let r=this.group.rotation.y,c=a-r;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;this.group.rotation.y=r+c*Math.min(1,e*i)}update(t,e,i=0){this.t+=t;const n=Math.min(1,i/5.2),o=e?Math.min(1,.35+i*.2):0;this.phase+=t*(e?6.2+n*5.5:1.5);const a=Math.sin(this.phase),r=Math.cos(this.phase);this.legL.rotation.x=a*(.42+n*.35)*o,this.legR.rotation.x=-a*(.42+n*.35)*o,this.shinL.rotation.x=-Math.max(0,Math.sin(this.phase-1.1))*(.75+n*.5)*o,this.shinR.rotation.x=-Math.max(0,Math.sin(this.phase-1.1+Math.PI))*(.75+n*.5)*o;const c=a*(.5+n*.35)*o;this.armL.rotation.x=-c,this.armR.rotation.x=c,this.armL.rotation.z=-this.baseArmRot-o*.05,this.armR.rotation.z=this.baseArmRot+o*.05,this.foreL.rotation.x=-.16-Math.max(0,-c)*.9-o*.25,this.foreR.rotation.x=-.16-Math.max(0,c)*.9-o*.25;const l=e?Math.abs(Math.sin(this.phase))*(.02+n*.03):Math.sin(this.t*1.6)*.006;if(this.body.position.y=l,this.hips.rotation.z=r*.035*o,this.hips.rotation.y=-a*.06*o,this.spine.rotation.y=a*.09*o,this.spine.rotation.x=o*(.04+n*.1),this.spine.rotation.z=-r*.02*o,this.chest.scale.setScalar(1+Math.sin(this.t*1.9)*.012*(1-o)),this.head.rotation.y=-a*.05*o,this.head.rotation.z=Math.sin(this.t*.7)*.02*(1-o),this.head.rotation.x=Math.sin(this.t*1.1)*.015,this.head.position.y=this.headBaseY+Math.sin(this.t*1.9)*.004,this.hairTail&&(this.hairTail.rotation.x=Math.sin(this.phase*.8)*(.06+o*.14),this.hairTail.rotation.z=Math.cos(this.phase*.6)*(.03+o*.08)),this.shootPose>0){const h=this.shootPose;this.armR.rotation.x=-2.35*h,this.armL.rotation.x=-2*h,this.foreR.rotation.x=-.9*h,this.foreL.rotation.x=-.75*h,this.armR.rotation.z=.22*h,this.armL.rotation.z=-.18*h,this.spine.rotation.x=-.12*h}if(this.blinkIn-=t,this.blinkIn<=0){this.blinkIn=2.4+Math.random()*4,this.blinkFor=.11;const h=this.faceMesh.material;h.map=this.face.texture(this.emotion,!0),h.needsUpdate=!0}if(this.blinkFor>0&&(this.blinkFor-=t,this.blinkFor<=0)){const h=this.faceMesh.material;h.map=this.face.texture(this.emotion,!1),h.needsUpdate=!0}if(this.talkT>0){if(this.talkT-=t,this.mouthTimer-=t,this.mouthTimer<=0){this.mouthTimer=.06+Math.random()*.085;const h=["open","soft","wide","open","soft","o"];this.mouthFrame=(this.mouthFrame+1)%h.length,this.setMouth(h[this.mouthFrame])}this.head.rotation.x+=Math.sin(this.t*26)*.012,this.talkT<=0&&this.setMouth(this.baseMouth)}if(this.lookPoint){const h=this.lookPoint.x-this.group.position.x,p=this.lookPoint.z-this.group.position.z,d=this.lookPoint.y-(this.group.position.y+this.height*.9);let g=Math.atan2(h,p)-this.group.rotation.y;for(;g>Math.PI;)g-=Math.PI*2;for(;g<-Math.PI;)g+=Math.PI*2;const _=sr.clamp(g,-.75,.75),u=sr.clamp(Math.atan2(d,Math.hypot(h,p)),-.35,.35);this.head.rotation.y+=(_-this.head.rotation.y)*Math.min(1,t*7),this.head.rotation.x+=(-u-this.head.rotation.x)*Math.min(1,t*6)}if(this.skirt){const h=-Math.min(.22,i*.045)-Math.sin(this.phase*2)*.02*o;this.skirt.rotation.x+=(h-this.skirt.rotation.x)*Math.min(1,t*6),this.skirt.rotation.z=Math.sin(this.phase*.8)*.03*(.4+o)}}dispose(){this.face.dispose()}}const ic={kai:{skin:"#f2d3b8",hair:"#e2c184",hairShade:"#c9a866",hairHighlight:"#f7e6b6",hairStyle:"short",top:"#f2f0ec",bottom:"#4e5468",shoes:"#f4f6fa",sole:"#c9d5e6",accent:"#8fd3d6",outfit:"tee",sleeve:"short",shorts:!0,bareLegs:!0,print:"tummy",bandaid:!0,socks:"#f6f3ec",eye:"#7fb6dc",eyeDark:"#2c5776",lash:"#4a4152",height:1.74,accessory:"camera"},chips:{skin:"#8a5b41",hair:"#4a332a",hairShade:"#33221b",hairHighlight:"#6b4a38",hairStyle:"long",top:"#f4f0e6",bottom:"#22232a",shoes:"#f1eee4",sole:"#d6d0c2",freckles:!0,accent:"#8c9a5c",outfit:"jacket",sleeve:"long",pants:!0,boots:!1,headphones:"neck",eye:"#d3a34a",eyeDark:"#6d4d18",lash:"#2b2018",mouth:"#7e3f4c",blush:"#e08a86",headband:"#2f8f97",height:1.87,build:1.05},mimi:{skin:"#f9ddc2",hair:"#f4a6c2",hairShade:"#dd7ea8",hairHighlight:"#ffc4d8",hairStyle:"bob",top:"#f8ecd6",bottom:"#f0a4bc",accent:"#f8ecd6",shoes:"#c08a58",sole:"#f4e6d0",outfit:"blouse",sleeve:"long",skirt:!0,bareLegs:!0,socks:"#fdfbf6",sockStripe:"#f0b9cc",collar:"#f8ecd6",ribbon:"#e35d7a",bow:"#fdfbf6",bag:"#f6eedb",eye:"#5fae86",eyeDark:"#2f6b4a",lash:"#7a4257",height:1.6},van:{skin:"#f0cfae",hair:"#e8d9b4",hairShade:"#c6b183",hairHighlight:"#f8eed4",hairStyle:"spiky",top:"#231f26",bottom:"#4a4038",shoes:"#d94a3d",sole:"#f4efe6",accent:"#df7f3f",outfit:"tee",sleeve:"long",plaid:!0,pants:!0,cap:"#232028",capBrim:"#181720",eye:"#8fb4d6",eyeDark:"#32536f",lash:"#6b5b45",height:1.88,build:1.04},noah:{skin:"#f1d3b4",hair:"#eef0f5",hairShade:"#b9bfd0",hairHighlight:"#fbfcff",hairStyle:"long",top:"#c8433f",accent:"#f2b3ae",bottom:"#6e6b74",shoes:"#cc3b3b",sole:"#f4efe6",outfit:"tee",sleeve:"short",shorts:!0,bareLegs:!0,socks:"#f4f1ea",print:"smiley",headphones:"head",flower:"#d4372f",lash:"#5b5a66",eye:"#7fb7d8",eyeDark:"#2f5b78",height:1.78},dawn:{skin:"#7b4b34",hair:"#2a2129",hairShade:"#3d3038",hairHighlight:"#4d3d47",hairStyle:"wavy",top:"#fbf7ee",bottom:"#4d5f7a",shoes:"#f2f2f0",sole:"#dcdcd6",accent:"#f0cf5e",outfit:"cardigan",sleeve:"long",pants:!0,bareLegs:!1,glasses:!0,collar:"#fbf7ee",lash:"#1d1620",mouth:"#8d4459",blush:"#d97a72",eye:"#b07c40",eyeDark:"#5c3a1d",height:1.69,build:1.02},bon:{skin:"#8a5b41",hair:"#3b2820",hairShade:"#2a1c16",hairHighlight:"#5b4030",hairStyle:"bob",top:"#f0a6c4",bottom:"#4a5b8a",shoes:"#f4f4f2",sole:"#dfe3ea",accent:"#f0a6c4",outfit:"tee",sleeve:"short",shorts:!0,bareLegs:!0,socks:"#fdfbf6",freckles:!0,eye:"#c8a13c",eyeDark:"#6d4d18",lash:"#2b2018",height:1.24,build:.92,proportions:.93,drink:"#f2c94c",accessory:"none"},kali:{skin:"#7d5039",hair:"#33231c",hairShade:"#241812",hairHighlight:"#4e3628",hairStyle:"long",top:"#2f3b52",bottom:"#2a2f3a",shoes:"#f2f2ee",sole:"#d8d8d0",accent:"#3c4a66",outfit:"hoodie",sleeve:"long",pants:!0,bareLegs:!1,eye:"#c8a13c",eyeDark:"#6d4d18",lash:"#241a14",freckles:!0,height:1.79,build:1.02},msjackson:{skin:"#7a4d36",hair:"#2e211b",hairShade:"#221812",hairHighlight:"#4a3327",hairStyle:"ponytail",top:"#efe6d6",bottom:"#3f4a5c",shoes:"#6b5340",sole:"#e6ddcf",accent:"#c58a4a",outfit:"cardigan",sleeve:"long",pants:!0,bareLegs:!1,eye:"#8c6236",eyeDark:"#4b2e17",lash:"#241811",mouth:"#8d4459",height:1.66,build:1.03,proportions:1.04},maki:{skin:"#f0d2b6",hair:"#6b5a52",hairShade:"#4e413b",hairHighlight:"#8d7b71",hairStyle:"bob",top:"#e8e2d6",bottom:"#4a4a54",shoes:"#4a4038",sole:"#ded6c8",accent:"#9fb4a0",outfit:"cardigan",sleeve:"long",pants:!0,bareLegs:!1,eye:"#6a8fa8",eyeDark:"#33505f",lash:"#4a4038",collar:"#fbf7ee",height:1.7,build:1,proportions:1.03},coach:{skin:"#e0b48c",hair:"#2b2b33",hairShade:"#1e1e24",hairHighlight:"#45454f",hairStyle:"short",top:"#2f6b70",bottom:"#2f6b70",shoes:"#f2f2ee",sole:"#d8d8d0",accent:"#f2e2a8",outfit:"tee",sleeve:"long",pants:!0,bareLegs:!1,eye:"#5b5b66",eyeDark:"#2a2a33",lash:"#222",height:1.82,build:1.06,proportions:1.02},studentA:{skin:"#f3d6bd",hair:"#4a3a35",hairShade:"#332622",hairHighlight:"#6b554c",hairStyle:"short",top:"#dfe6f0",bottom:"#3a4152",shoes:"#f2f2ee",sole:"#dcdcd4",accent:"#dfe6f0",outfit:"sailor",sleeve:"long",pants:!0,bareLegs:!1,eye:"#7a9bb5",eyeDark:"#33505f",height:1.7},studentB:{skin:"#c58f66",hair:"#231a15",hairShade:"#171110",hairHighlight:"#3b2a22",hairStyle:"bob",top:"#f2e4ea",bottom:"#4a4458",shoes:"#2f2f35",sole:"#e8e4da",accent:"#f2e4ea",outfit:"blouse",sleeve:"short",skirt:!0,bareLegs:!0,socks:"#fdfbf6",eye:"#8f6f43",eyeDark:"#4a3320",height:1.62},studentC:{skin:"#eed3b4",hair:"#7a5a3a",hairShade:"#5b4029",hairHighlight:"#9c7850",hairStyle:"wavy",top:"#c9d8c4",bottom:"#43506b",shoes:"#f2f0e8",sole:"#dcd8cc",accent:"#c9d8c4",outfit:"tee",sleeve:"short",pants:!0,bareLegs:!1,eye:"#6f9e7a",eyeDark:"#31543c",height:1.73}};class Mg{constructor(t){this.pos=new C(0,0,24),this.yaw=Math.PI,this.groundY=0,this.radius=.33,this.speed=0,this.moving=0,this.onGround=!0,this.locked=!1,this.vy=0,this.stepTimer=0,this.targetYaw=Math.PI,this.temp=new C,this.area="yard",this.onFootstep=null,this.character=t,t.group.position.copy(this.pos)}setPosition(t,e,i){this.pos.set(t,e,i),this.groundY=e,this.character.group.position.copy(this.pos),this.vy=0,this.onGround=!0}faceYaw(t){this.yaw=t,this.targetYaw=t,this.character.group.rotation.y=t}update(t,e,i,n,o){const a=e.move,r=!this.locked&&a.lengthSq()>.001,c=e.run&&!this.locked,l=c?5.2:2.6,h=this.temp.set(-Math.sin(i),0,-Math.cos(i)),p=-h.z,d=h.x;let f=0,g=0;if(r){f=h.x*-a.y+p*a.x,g=h.z*-a.y+d*a.x;const m=Math.hypot(f,g)||1;f/=m,g/=m,this.targetYaw=Math.atan2(f,g)}const _=r?l*Math.min(1,a.length()):0;this.speed+=(_-this.speed)*Math.min(1,t*(r?9:12)),this.speed<.02&&(this.speed=0),r&&(this.pos.x+=f*this.speed*t,this.pos.z+=g*this.speed*t),this.resolveCollisions(n),o&&this.onGround&&!this.locked&&(this.vy=5.4,this.onGround=!1,this.character.group.position.y=this.pos.y),this.onGround?this.pos.y=this.groundY:(this.vy-=16*t,this.pos.y+=this.vy*t,this.pos.y<=this.groundY&&(this.pos.y=this.groundY,this.vy=0,this.onGround=!0));let u=this.targetYaw-this.yaw;for(;u>Math.PI;)u-=Math.PI*2;for(;u<-Math.PI;)u+=Math.PI*2;this.yaw+=u*Math.min(1,t*11),this.character.group.rotation.y=this.yaw,this.character.group.position.set(this.pos.x,this.pos.y,this.pos.z),this.moving+=(this.speed/5.2-this.moving)*Math.min(1,t*8),this.character.update(t,this.speed>.15,this.speed),this.speed>.4?(this.stepTimer-=t*(c?1.55:1),this.stepTimer<=0&&(this.stepTimer=.34,this.onFootstep?.(!1))):this.stepTimer=0}resolveCollisions(t){const e=this.radius;for(const i of t)if(i.kind==="box"){const n=Math.max(i.x1,Math.min(this.pos.x,i.x2)),o=Math.max(i.z1,Math.min(this.pos.z,i.z2)),a=this.pos.x-n,r=this.pos.z-o,c=a*a+r*r;if(c<e*e)if(c<1e-6){const h=Math.abs(this.pos.x-i.x1),p=Math.abs(i.x2-this.pos.x),d=Math.abs(this.pos.z-i.z1),f=Math.abs(i.z2-this.pos.z),g=Math.min(h,p,d,f);g===h?this.pos.x=i.x1-e:g===p?this.pos.x=i.x2+e:g===d?this.pos.z=i.z1-e:this.pos.z=i.z2+e}else{const h=Math.sqrt(c);this.pos.x=n+a/h*e,this.pos.z=o+r/h*e}}else{const n=this.pos.x-i.x,o=this.pos.z-i.z,a=e+i.r,r=n*n+o*o;if(r<a*a&&r>1e-6){const c=Math.sqrt(r);this.pos.x=i.x+n/c*a,this.pos.z=i.z+o/c*a}}}get position(){return this.character.group.position}}const va=14;class bg{constructor(t){this.yaw=Math.PI,this.pitch=.16,this.dist=4.4,this.targetDist=4.4,this.mode="follow",this.photoZoom=1,this.pos=new C,this.lookGoal=new C,this.fixedPos=new C,this.fixedLook=new C,this.followFocus=new C,this.bobT=0,this.shakeT=0,this.shakeAmp=0,this.roll=0,this.sensitivity=1,this.allowLook=!0,this.minY=.7,this.colliders=[],this.camRadius=.34,this.lookHold=0,this.camera=new pi(58,t,.1,420),this.camera.position.set(0,3,10)}resize(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}setTargetDistance(t){this.targetDist=t}applyLook(t){if(!this.allowLook||t.x===0&&t.y===0)return;this.mode==="cutscene"&&this.follow(),this.lookHold=2.5,this.yaw-=t.x*this.sensitivity,this.pitch+=t.y*this.sensitivity;const e=this.mode==="photo"?-.85:-.62,i=this.mode==="photo"?1.05:1;this.pitch=Math.max(e,Math.min(i,this.pitch));const n=Math.PI*2;this.yaw=((this.yaw+Math.PI)%n+n)%n-Math.PI}forward(t=new C){return t.set(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch)).normalize()}flatForward(t=new C){return t.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)).normalize()}setFollow(t,e=!1){if(this.followFocus.copy(t),e){const i=this.offset();this.pos.copy(t).add(i),this.camera.position.copy(this.pos),this.camera.lookAt(t)}}offset(t=new C){const e=Math.cos(this.pitch);return t.set(Math.sin(this.yaw)*e*this.dist,Math.sin(this.pitch)*this.dist+.85,Math.cos(this.yaw)*e*this.dist)}update(t,e,i){if(this.lookHold>0&&(this.lookHold=Math.max(0,this.lookHold-t)),this.dist+=(this.targetDist-this.dist)*Math.min(1,t*4),this.mode==="follow"){this.followFocus.lerp(e,Math.min(1,t*10));const n=this.offset(),o=this.followFocus.clone(),a=o.clone().add(n);a.y<this.minY&&(a.y=this.minY);const r=o.clone();r.y+=.95;let c=1;for(let d=va;d>=1;d--){const f=r.clone().lerp(a,d/va);if(!this.boomBlocked(f)){c=d/va;break}c=.14}const l=r.clone().lerp(a,c);l.y<this.minY&&(l.y=this.minY);const h=l.distanceTo(r)<.9?t*26:t*12;this.pos.lerp(l,Math.min(1,h)),this.camera.position.copy(this.pos),this.bobT+=t*(4+i*10);const p=Math.sin(this.bobT)*.02*i;this.camera.position.y+=p,this.camera.lookAt(this.followFocus.x,this.followFocus.y+.25,this.followFocus.z),this.roll*=.9,this.camera.rotation.z=this.roll}else this.mode==="photo"?(this.followFocus.lerp(e,Math.min(1,t*20)),this.camera.position.copy(this.followFocus),this.camera.rotation.set(-this.pitch,this.yaw,0,"YXZ"),this.camera.fov+=(58/this.photoZoom-this.camera.fov)*Math.min(1,t*8),this.camera.updateProjectionMatrix()):this.mode==="cutscene"&&(this.pos.lerp(this.fixedPos,Math.min(1,t*3.2)),this.lookGoal.lerp(this.fixedLook,Math.min(1,t*3.2)),this.camera.position.copy(this.pos),this.camera.lookAt(this.lookGoal));this.shakeT>0&&(this.shakeT-=t,this.camera.position.x+=(Math.random()-.5)*this.shakeAmp,this.camera.position.y+=(Math.random()-.5)*this.shakeAmp)}boomBlocked(t){const e=this.camRadius;for(const i of this.colliders)if(i.kind==="box"){const n=i.h??1/0;if(t.y>n+.4)continue;if(t.x>i.x1-e&&t.x<i.x2+e&&t.z>i.z1-e&&t.z<i.z2+e)return!0}else{const n=i.h??2.8;if(t.y>n+.4)continue;const o=t.x-i.x,a=t.z-i.z;if(o*o+a*a<(i.r+e)*(i.r+e))return!0}return!1}setPhotoFov(t=!1){t&&(this.photoZoom=1,this.camera.fov=58,this.camera.updateProjectionMatrix())}cutTo(t,e,i=!1){this.lookHold>0||(this.mode="cutscene",this.fixedPos.copy(t),this.fixedLook.copy(e),i&&(this.pos.copy(t),this.lookGoal.copy(e),this.camera.position.copy(t),this.camera.lookAt(e)))}follow(){this.mode="follow",this.camera.fov=58,this.camera.updateProjectionMatrix()}shake(t=.08,e=.3){this.shakeAmp=t,this.shakeT=e}zoom(t){this.photoZoom=Math.max(1,Math.min(6,t))}}class yg{constructor(t){this.canvas=t,this.keys=new Set,this.move=new ut,this.run=!1,this.shootHeld=!1,this.runHeld=!1,this.look=new ut,this.sensitivity=1,this.invertY=!1,this.enabled=!0,this.pressed=new Set,this.pointerLook=new Map,this.stickPointer=null,this.stickOrigin=new ut,this.stickVec=new ut,this.stickZone=null,this.stickEl=null,this.isTouch=!1,this.pointerLockAllowed=!1,this.zoomDelta=0,this.dragging=!1,this.isTouch=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.bindKeyboard(),this.bindPointer()}get touchMode(){return this.isTouch||this.stickPointer!==null}bindKeyboard(){window.addEventListener("keydown",t=>{if(!(t.target instanceof HTMLInputElement))switch(this.keys.add(t.code),t.code){case"Space":this.pressed.add("jump"),t.preventDefault();break;case"KeyE":this.pressed.add("interact");break;case"KeyP":this.pressed.add("photo");break;case"Escape":this.pressed.add("menu");break;case"KeyM":this.pressed.add("map");break;case"KeyF":this.pressed.add("shoot"),this.shootHeld=!0;break;case"ShiftLeft":case"ShiftRight":this.run=!0;break;case"Enter":this.pressed.add("skip");break}}),window.addEventListener("keyup",t=>{this.keys.delete(t.code),(t.code==="ShiftLeft"||t.code==="ShiftRight")&&(this.run=!1),t.code==="KeyF"&&(this.shootHeld=!1)}),window.addEventListener("blur",()=>{this.keys.clear(),this.run=!1})}get locked(){return typeof document<"u"&&document.pointerLockElement===this.canvas}bindPointer(){const t=this.canvas,e=n=>{if(!(!this.enabled||n.pointerType==="mouse"&&n.button!==0||n.target?.closest?.("button, input, select, textarea, .screen, .dialogue, .joystick, .btn"))){n.pointerType==="mouse"&&(this.dragging=!0),this.pointerLook.set(n.pointerId,{x:n.clientX,y:n.clientY});try{n.currentTarget?.setPointerCapture?.(n.pointerId)}catch{}}};t.addEventListener("pointerdown",e),window.addEventListener("pointerdown",n=>{n.target!==t&&e(n)}),window.addEventListener("pointermove",n=>{if(!this.enabled)return;if(this.stickPointer===n.pointerId){this.updateStick(n.clientX,n.clientY);return}if(this.locked){const l=.0023*this.sensitivity;this.look.x-=(n.movementX??0)*l,this.look.y+=(this.invertY?1:-1)*(n.movementY??0)*l;return}const o=this.pointerLook.get(n.pointerId);if(!o)return;const a=n.clientX-o.x,r=n.clientY-o.y;o.x=n.clientX,o.y=n.clientY;const c=(n.pointerType==="touch"?.0055:.0056)*this.sensitivity;this.look.x-=a*c,this.look.y+=(this.invertY?r:-r)*c}),window.addEventListener("wheel",n=>{this.enabled&&(this.zoomDelta+=Math.sign(n.deltaY))},{passive:!0});const i=n=>{this.dragging=!1,this.pointerLook.delete(n.pointerId),this.stickPointer===n.pointerId&&this.releaseStick()};window.addEventListener("pointerup",i),window.addEventListener("pointercancel",i)}attachStick(t,e){this.stickZone=t,this.stickEl=e,t.addEventListener("pointerdown",i=>{if(!this.enabled)return;i.preventDefault(),this.stickPointer=i.pointerId,this.stickOrigin.set(i.clientX,i.clientY),e.classList.add("on"),e.style.left=i.clientX+"px",e.style.top=i.clientY+"px";const n=e.querySelector("i");n&&(n.style.transform="translate(0,0)")})}updateStick(t,e){const i=t-this.stickOrigin.x,n=e-this.stickOrigin.y,o=46,a=Math.hypot(i,n)||1,r=Math.min(a,o),c=i/a*(r/o),l=n/a*(r/o);if(this.stickVec.set(c,l),this.stickEl){const h=this.stickEl.querySelector("i");h&&(h.style.transform=`translate(${r*(i/a)}px, ${r*(n/a)}px)`)}}consumeZoom(){const t=this.zoomDelta;return this.zoomDelta=0,t}releasePointer(){typeof document>"u"||document.pointerLockElement===this.canvas&&document.exitPointerLock?.()}releaseStick(){this.stickPointer=null,this.stickVec.set(0,0),this.stickEl?.classList.remove("on")}update(){let t=0,e=0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(e-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(e+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(t-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(t+=1);const i=new ut(t,e);i.lengthSq()>1&&i.normalize();const n=this.stickVec;n.lengthSq()>.01?this.move.set(n.x,n.y):this.move.copy(i),this.stickVec.lengthSq()>.35&&(this.run=this.stickVec.length()>.82),this.keys.size===0&&!this.runHeld&&(this.run=this.stickVec.length()>.85),this.runHeld&&(this.run=!0)}consumeLook(t){return t.copy(this.look),this.look.set(0,0),t}wasPressed(t){return this.pressed.has(t)}consume(t){const e=this.pressed.has(t);return this.pressed.delete(t),e}trigger(t){this.pressed.add(t)}setShootHeld(t){this.shootHeld=t,t&&this.pressed.add("shoot")}setRunHeld(t){this.runHeld=t}endFrame(){this.pressed.clear()}releaseAll(){this.releasePointer(),this.keys.clear(),this.pressed.clear(),this.look.set(0,0),this.move.set(0,0),this.run=!1,this.releaseStick(),this.shootHeld=!1,this.runHeld=!1}}const Sg={day:{bpm:88,chords:[[0,4,7,11],[-3,2,5,9],[-5,0,4,7],[5,9,12,14]],bassEvery:2,arp:[0,2,1,3,2,1,3,2],bright:2400},court:{bpm:104,chords:[[0,3,7,10],[-2,2,5,9],[-4,0,3,7],[3,7,10,12]],bassEvery:1,arp:[0,1,2,3,2,1,3,1],bright:3200},roof:{bpm:66,chords:[[0,3,7,10],[-4,0,3,7],[3,7,10,14],[-2,2,5,9]],bassEvery:2,arp:[0,2,3,1,2,0,1,3],bright:1500},tension:{bpm:92,chords:[[0,3,7,10],[1,4,8,11],[0,3,7,10],[-1,3,6,10]],bassEvery:1,arp:[0,0,3,2,0,1,3,2],bright:2e3},menu:{bpm:72,chords:[[0,4,7,11],[5,9,12,16],[-3,2,5,9],[-5,0,4,7]],bassEvery:2,arp:[0,2,1,3,2,3,1,2],bright:1800}},so=110;class wg{constructor(){this.ctx=null,this.musicOn=!0,this.mood="none",this.nextNote=0,this.step=0,this.timer=null,this.volume={music:.45,sfx:.7,vo:.9},this.voiceEl=null,this.voiceEl2=null,this.speechUnlocked=!1,this.currentSpeech=null,this.windGain=null,this.voManifest={ru:{},en:{}},this.voiceCache=[]}get ready(){return this.ctx!==null}async init(){if(this.ctx){this.ctx.state==="suspended"&&await this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext,e=new t({latencyHint:"interactive"});this.ctx=e,this.master=e.createGain(),this.master.gain.value=.9,this.master.connect(e.destination),this.musicGain=e.createGain(),this.musicGain.gain.value=this.volume.music,this.musicGain.connect(this.master),this.sfxGain=e.createGain(),this.sfxGain.gain.value=this.volume.sfx,this.sfxGain.connect(this.master),this.conv=e.createConvolver(),this.conv.buffer=this.makeImpulse(2.4,.55);const i=e.createGain();i.gain.value=.42,this.conv.connect(i).connect(this.master),this.noiseBuf=this.makeNoise(2),this.startWind(),this.mood!=="none"&&this.startMusic(this.mood)}makeImpulse(t,e){const i=this.ctx,n=i.sampleRate,o=Math.floor(n*t),a=i.createBuffer(2,o,n);for(let r=0;r<2;r++){const c=a.getChannelData(r);for(let l=0;l<o;l++)c[l]=(Math.random()*2-1)*Math.pow(1-l/o,e*3)}return a}makeNoise(t){const e=this.ctx,i=Math.floor(e.sampleRate*t),n=e.createBuffer(1,i,e.sampleRate),o=n.getChannelData(0);for(let a=0;a<i;a++)o[a]=Math.random()*2-1;return n}startWind(){const t=this.ctx,e=t.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=420,i.Q.value=.6;const n=t.createGain();n.gain.value=.035;const o=t.createOscillator();o.frequency.value=.07;const a=t.createGain();a.gain.value=.022,o.connect(a).connect(n.gain),e.connect(i).connect(n).connect(this.master),e.start(),o.start(),this.windGain=n}setVolumes(t){this.volume={...t},this.ctx&&(this.musicGain.gain.setTargetAtTime(t.music,this.ctx.currentTime,.08),this.sfxGain.gain.setTargetAtTime(t.sfx,this.ctx.currentTime,.08))}setMusicEnabled(t){this.musicOn=t,this.ctx&&this.musicGain.gain.setTargetAtTime(t?this.volume.music:0,this.ctx.currentTime,.2)}startMusic(t){if(!(this.mood===t&&this.timer!==null)&&(this.mood=t,!!this.ctx)){if(this.timer!==null&&(window.clearInterval(this.timer),this.timer=null),t==="none"){this.musicGain.gain.setTargetAtTime(0,this.ctx.currentTime,.4);return}this.musicGain.gain.setTargetAtTime(this.musicOn?this.volume.music:0,this.ctx.currentTime,.6),this.nextNote=this.ctx.currentTime+.15,this.step=0,this.timer=window.setInterval(()=>this.schedule(),40)}}schedule(){const t=this.ctx;if(!t||this.mood==="none")return;const e=Sg[this.mood],i=60/e.bpm/2;for(;this.nextNote<t.currentTime+.25;){const n=Math.floor(this.step/8)%e.chords.length,o=e.chords[n],a=this.nextNote;if(this.step%8===0&&this.pad(a,o,i*8,e.bright),this.step%2===0){const r=e.arp[this.step/2%e.arp.length],c=o[r%o.length]+(r>=o.length?12:0);this.pluck(a,so*2*Math.pow(2,c/12),.22,.35)}this.step%(8*e.bassEvery)===0&&this.bass(a,so*Math.pow(2,o[0]/12),.5),this.step%16===8&&this.bell(a+.02,so*4*Math.pow(2,(o[2]+12)/12)),this.nextNote+=i,this.step++}}pad(t,e,i,n){const o=this.ctx,a=o.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(.075,t+.9),a.gain.exponentialRampToValueAtTime(1e-4,t+i);const r=o.createBiquadFilter();r.type="lowpass",r.frequency.value=n,r.Q.value=.5,a.connect(r),r.connect(this.musicGain),r.connect(this.conv);for(const c of e)for(const l of[-4,4]){const h=o.createOscillator();h.type="triangle",h.frequency.value=so*Math.pow(2,c/12),h.detune.value=l,h.connect(a),h.start(t),h.stop(t+i+.1)}}pluck(t,e,i,n){const o=this.ctx,a=o.createOscillator();a.type="sine",a.frequency.value=e;const r=o.createOscillator();r.type="triangle",r.frequency.value=e*2.002;const c=o.createGain(),l=o.createGain();l.gain.value=.25,c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(n,t+.012),c.gain.exponentialRampToValueAtTime(1e-4,t+i),a.connect(c),r.connect(l).connect(c),c.connect(this.musicGain),c.connect(this.conv),a.start(t),a.stop(t+i+.05),r.start(t),r.stop(t+i+.05)}bass(t,e,i){const n=this.ctx,o=n.createOscillator();o.type="sine",o.frequency.value=e/2;const a=n.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(.11,t+.05),a.gain.exponentialRampToValueAtTime(1e-4,t+i),o.connect(a).connect(this.musicGain),o.start(t),o.stop(t+i+.05)}bell(t,e){const i=this.ctx;for(const[n,o]of[[1,.06],[2.01,.03],[3.03,.012]]){const a=i.createOscillator();a.type="sine",a.frequency.value=e*n;const r=i.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(o,t+.01),r.gain.exponentialRampToValueAtTime(1e-4,t+1.6),a.connect(r),r.connect(this.musicGain),r.connect(this.conv),a.start(t),a.stop(t+1.7)}}burst(t,e,i,n,o=this.sfxGain,a){const r=this.ctx;if(!r)return;const c=r.createBufferSource();c.buffer=this.noiseBuf,c.playbackRate.value=.8+Math.random()*.4;const l=r.createBiquadFilter();l.type=i,l.frequency.setValueAtTime(t,r.currentTime),a&&l.frequency.exponentialRampToValueAtTime(a,r.currentTime+e),l.Q.value=.9;const h=r.createGain();h.gain.setValueAtTime(1e-4,r.currentTime),h.gain.exponentialRampToValueAtTime(n,r.currentTime+.008),h.gain.exponentialRampToValueAtTime(1e-4,r.currentTime+e),c.connect(l).connect(h).connect(o),c.start(),c.stop(r.currentTime+e+.02)}tone(t,e,i,n="sine",o){const a=this.ctx;if(!a)return;const r=a.createOscillator();r.type=n,r.frequency.setValueAtTime(t,a.currentTime),o&&r.frequency.exponentialRampToValueAtTime(o,a.currentTime+e);const c=a.createGain();c.gain.setValueAtTime(1e-4,a.currentTime),c.gain.exponentialRampToValueAtTime(i,a.currentTime+.01),c.gain.exponentialRampToValueAtTime(1e-4,a.currentTime+e),r.connect(c).connect(this.sfxGain),r.start(),r.stop(a.currentTime+e+.02)}footstep(t=!1){this.burst(t?500:700,.11,"bandpass",t?.05:.08,this.sfxGain,260)}jump(){this.tone(300,.14,.05,"sine",520)}land(){this.burst(240,.13,"lowpass",.09)}click(){this.tone(880,.05,.035,"triangle"),this.tone(1320,.04,.02,"sine")}hover(){this.tone(1200,.03,.015,"sine")}shutter(){this.burst(2600,.045,"highpass",.14),window.setTimeout(()=>this.burst(1500,.07,"bandpass",.1),70)}ballBounce(){this.tone(160,.14,.16,"sine",70),this.burst(900,.06,"bandpass",.05)}rim(){this.tone(880,.22,.06,"triangle",760),this.tone(1320,.18,.03,"sine")}backboard(){this.burst(420,.14,"lowpass",.12),this.tone(220,.1,.05,"sine",140)}swish(){this.burst(3200,.35,"bandpass",.12,this.sfxGain,900)}cheer(){const t=this.ctx;if(!t)return;const e=t.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;const i=t.createBiquadFilter();i.type="bandpass",i.frequency.value=1400,i.Q.value=.7;const n=t.createGain();n.gain.setValueAtTime(1e-4,t.currentTime),n.gain.exponentialRampToValueAtTime(.12,t.currentTime+.12),n.gain.exponentialRampToValueAtTime(1e-4,t.currentTime+1.6),e.connect(i).connect(n).connect(this.sfxGain),e.start(),e.stop(t.currentTime+1.7),this.tone(523,.5,.04,"triangle"),this.tone(659,.6,.03,"triangle"),this.tone(784,.8,.025,"triangle")}chime(){[523.25,659.25,783.99,1046.5].forEach((t,e)=>window.setTimeout(()=>this.tone(t,.5,.055,"triangle"),e*90))}whoosh(){this.burst(400,.5,"bandpass",.07,this.sfxGain,2400)}heartbeat(){this.tone(58,.2,.2,"sine"),window.setTimeout(()=>this.tone(52,.26,.14,"sine"),220)}petal(){this.tone(1400+Math.random()*400,.06,.012,"sine")}hasClip(t,e){return!!this.voManifest[t]?.[e]}async loadManifest(t="./assets/vo/"){try{const e=await fetch(t+"manifest.json",{cache:"no-cache"});if(!e.ok)return;const i=await e.json();this.voManifest={ru:i.ru||{},en:i.en||{}}}catch{}}stopVoice(){if(this.voiceEl?.pause(),this.voiceEl2?.pause(),"speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}this.currentSpeech=null}async playClip(t,e){if(!this.hasClip(t,e))return!1;this.stopVoice();const i=t==="ru"?this.voiceEl||(this.voiceEl=new Audio):this.voiceEl2||(this.voiceEl2=new Audio);i.src=`./assets/vo/${t}/${e}.mp3`,i.volume=this.volume.vo;try{return await i.play(),!0}catch{return!1}}allVoices(){if(!("speechSynthesis"in window))return[];const t=window.speechSynthesis.getVoices();return t.length&&(this.voiceCache=t),this.voiceCache}pickVoice(t,e){const i=this.allVoices().filter(r=>r.lang.toLowerCase().startsWith(t));if(!i.length)return;const n=/(female|woman|alina|alena|alyona|milena|katya|irina|anna|maria|mary|samantha|victoria|karen|moira|tessa|zira|aria|jenny|sonia|elena|daria|olga|yelena|susan|fiona|serena|amelie|joana)/,o=/(male|man|pavel|dmitri|dmitry|yuri|yuriy|alexander|aleksandr|daniel|fred|george|arthur|guy|david|mark|thomas|oliver|jorge|diego|aleksey|maxim)/,a=r=>{const c=r.name.toLowerCase();let l=0;return r.lang.toLowerCase().replace("_","-")===(t==="ru"?"ru-ru":"en-us")&&(l+=2),/natural|neural|premium|enhanced|online|wavenet/.test(c)&&(l+=6),/google/.test(c)&&(l+=3),r.localService&&(l+=2),e&&n.test(c)&&(l+=4),!e&&o.test(c)&&(l+=4),/compact|espeak|robot/.test(c)&&(l-=3),l};return i.slice().sort((r,c)=>a(c)-a(r))[0]}speak(t,e,i){if(!(!("speechSynthesis"in window)||!t.trim()))try{window.speechSynthesis.cancel();const n=new SpeechSynthesisUtterance(t),o=i.pitch>1,r=(i.voiceHint?this.allVoices().find(c=>c.name.toLowerCase().includes((i.voiceHint||"").toLowerCase())):void 0)??this.pickVoice(e,o);r&&(n.voice=r),n.lang=e==="ru"?"ru-RU":"en-US",n.pitch=i.pitch,n.rate=i.rate,n.volume=this.volume.vo,this.currentSpeech=n,window.speechSynthesis.speak(n),this.speechUnlocked=!0}catch{}}}const Eg={"ui.play":"Играть","ui.continue":"Продолжить","ui.newgame":"Новая игра","ui.chapters":"Главы","ui.settings":"Настройки","ui.gallery":"Галерея","ui.journal":"Дневник","ui.credits":"Титры","ui.back":"Назад","ui.close":"Закрыть","ui.resume":"Вернуться в игру","ui.mainmenu":"Главное меню","ui.restart":"Начать главу заново","ui.lang":"Язык","ui.voice":"Озвучка","ui.vo":"Голоса персонажей","ui.music":"Музыка","ui.sfx":"Звуки","ui.quality":"Графика","ui.sens":"Чувствительность камеры","ui.subtitles":"Субтитры","ui.fullscreen":"Полный экран","ui.install":"Установить игру","ui.installed":"Игра установлена","ui.on":"Вкл","ui.off":"Выкл","ui.low":"Низкая","ui.high":"Высокая","ui.ultra":"Ультра","ui.yes":"Да","ui.no":"Нет","ui.hint":"Подсказка","ui.tap":"Нажми","ui.space":"Пробел","ui.enter":"Enter","ui.esc":"Esc","ui.interact":"Говорить","ui.talk":"Поговорить","ui.look":"Осмотреть","ui.pick":"Взять","ui.read":"Прочитать","ui.sit":"Сесть","ui.photo":"Фото","ui.exitphoto":"Выйти из камеры","ui.shoot":"Снять кадр","ui.photo_hint":"Наведи камеру на объект · ЛКМ / F / Пробел — снимок · колесо — зум","ui.crash_title":"Игра сообщила об ошибке","ui.crash_reload":"Перезагрузить","ui.look_hint":"Зажми ЛКМ и веди мышью — осмотреться","ui.photo_score":"Кадр","ui.photo_saved":"Снимок добавлен в галерею","ui.photo_quest":"Хороших кадров","ui.ball_shoot":"Бросок","ui.ball_power":"Сила броска","ui.ball_sweet":"Идеальная зона","ui.ball_rebound":"ПОДБОР!","ui.ball_score":"Попадания","ui.ball_turn":"Твой бросок","ui.ball_result":"Результат","ui.ball_win":"Ты выиграл!","ui.ball_lose":"В этот раз не вышло","ui.ball_draw":"Ничья","ui.ball_start":"Готов? Бросай по таймингу","ui.chapter":"Глава","ui.objective":"Цель","ui.done":"Выполнено","ui.bond":"Доверие","ui.chips":"Чипс","ui.mimi":"Мими","ui.stats":"Статистика","ui.shots":"Броски","ui.rebounds":"Подборы","ui.photos":"Снимки","ui.notes":"Заметки","ui.time":"В игре","ui.chapter_select":"Выбор главы","ui.locked":"Закрыто","ui.saved":"Игра сохранена","ui.loaded":"Сохранение загружено","ui.deleted":"Сохранение удалено","ui.audio_need":"Нажми, чтобы включить звук","ui.rotate":"Поверни телефон горизонтально","ui.new_note":"Новая заметка в дневнике","ui.achievement":"Достижение","ui.replay":"Переиграть","ui.ending":"Финал главы","ui.next_chapter":"Следующая глава","ui.credit_title":"Фан-игра по мотивам","ui.credit_authors":"Вебтун «Rebound of the Heart» — octo_pie_ & pokuyaki","ui.credit_disclaimer":"Неофициальный некоммерческий проект, сделанный с любовью к оригиналу. Права на вселенную и персонажей принадлежат авторам вебтуна.","ui.credit_engine":"Движок: Three.js + TypeScript. Модели, текстуры, музыка — процедурные.","ui.credit_voice":"Голоса персонажей синтезированы нейросетью.","ui.credit_thanks":"Спасибо, что играешь!","ui.tips_title":"Управление","ui.tips_pc":"WASD — ходить · Shift — бежать · E — действие · ЛКМ + мышь — камера · колесо — зум · P — фотоаппарат · Esc — меню","ui.tips_mobile":"Стик слева — ходить, свайп справа — камера, кнопки справа — действия","ui.loading":"Загрузка…","ui.start_hint":"Введи имя и начни историю","ui.name":"Как тебя зовут?","ui.save":"Сохранить","ui.autosave":"Автосохранение","ui.reset":"Сбросить прогресс","ui.reset_confirm":"Удалить всё и начать с нуля?","ui.yes_reset":"Да, удалить","ui.cancel":"Отмена","ui.quality_note":"Низкая — для слабых телефонов","ui.photo_used":"Фотоаппарат","ui.camera_on":"Камера включена","ui.subject":"Объект","ui.marker":"Цель рядом","ui.ch_cleared":"Глава пройдена","ui.gallery_empty":"Пока ни одного кадра. Включи камеру (P) и поймай момент!","ui.journal_empty":"Дневник пуст","ui.notes_tab":"Заметки","ui.people_tab":"Персонажи","ui.stats_tab":"Статистика","ui.achievements_tab":"Достижения","ui.photo_quest_help":"Снимай Чипса, Мими и школьный двор. Кадр оценивается по композиции и близости.","ui.tutorial_photo":"Фотоохота","ui.tutorial_ball":"Баскетбол","ui.ready":"Готов","ui.go":"Начали!","ui.press_to_start":"Нажми, чтобы продолжить","ui.skip":"Пропустить","ui.skip_cutscene":"Пропустить сцену","ui.voice_missing":"Озвучка не загружена","ui.buffering":"Загрузка озвучки…","ui.error_webgl":"Твой браузер не поддерживает WebGL2. Попробуй Chrome или Safari последней версии.","ui.offline_ready":"Игра готова к работе офлайн","ui.install_hint":"Нажми «Установить», чтобы играть как приложение","ui.chapter_done":"Глава завершена","ui.to_be_continued":"Продолжение следует…","ui.free_roam":"Свободная прогулка","ui.free_roam_hint":"Школа открыта: гуляй, снимай, играй на площадке. Все записки и достижения всё ещё можно собрать.","ui.practice_done":"Разминка окончена","ui.photo_progress":"Кадры для стенда","ui.touch_shoot":"БРОСОК","ui.enter_camera":"Камера включена"},Tg={"ui.play":"Play","ui.continue":"Continue","ui.newgame":"New game","ui.chapters":"Chapters","ui.settings":"Settings","ui.gallery":"Gallery","ui.journal":"Journal","ui.credits":"Credits","ui.back":"Back","ui.close":"Close","ui.resume":"Resume","ui.mainmenu":"Main menu","ui.restart":"Restart chapter","ui.lang":"Language","ui.voice":"Voice-over","ui.vo":"Character voices","ui.music":"Music","ui.sfx":"Sound effects","ui.quality":"Graphics","ui.sens":"Camera sensitivity","ui.subtitles":"Subtitles","ui.fullscreen":"Fullscreen","ui.install":"Install game","ui.installed":"Game installed","ui.on":"On","ui.off":"Off","ui.low":"Low","ui.high":"High","ui.ultra":"Ultra","ui.yes":"Yes","ui.no":"No","ui.hint":"Hint","ui.tap":"Tap","ui.space":"Space","ui.enter":"Enter","ui.esc":"Esc","ui.interact":"Talk","ui.talk":"Talk","ui.look":"Look","ui.pick":"Pick up","ui.read":"Read","ui.sit":"Sit","ui.photo":"Photo","ui.exitphoto":"Exit camera","ui.shoot":"Take photo","ui.photo_hint":"Frame a subject · click / F / Space to shoot · wheel to zoom","ui.crash_title":"The game hit an error","ui.crash_reload":"Reload","ui.look_hint":"Hold the left button and drag to look around","ui.photo_score":"Shot","ui.photo_saved":"Saved to the gallery","ui.photo_quest":"Good shots","ui.ball_shoot":"Shoot","ui.ball_power":"Shot power","ui.ball_sweet":"Perfect zone","ui.ball_rebound":"REBOUND!","ui.ball_score":"Made","ui.ball_turn":"Your shot","ui.ball_result":"Result","ui.ball_win":"You win!","ui.ball_lose":"Not this time","ui.ball_draw":"Tie","ui.ball_start":"Ready? Release in rhythm","ui.chapter":"Chapter","ui.objective":"Objective","ui.done":"Completed","ui.bond":"Trust","ui.chips":"Chips","ui.mimi":"Mimi","ui.stats":"Statistics","ui.shots":"Shots","ui.rebounds":"Rebounds","ui.photos":"Photos","ui.notes":"Notes","ui.time":"Time played","ui.chapter_select":"Chapter select","ui.locked":"Locked","ui.saved":"Game saved","ui.loaded":"Save loaded","ui.deleted":"Save deleted","ui.audio_need":"Tap to enable sound","ui.rotate":"Rotate your phone to landscape","ui.new_note":"New journal note","ui.achievement":"Achievement","ui.replay":"Replay","ui.ending":"End of chapter","ui.next_chapter":"Next chapter","ui.credit_title":"A fan game based on","ui.credit_authors":"“Rebound of the Heart” webtoon — octo_pie_ & pokuyaki","ui.credit_disclaimer":"An unofficial, non-commercial project made with love for the original. All rights to the universe and characters belong to the webtoon’s authors.","ui.credit_engine":"Engine: Three.js + TypeScript. Models, textures and music are procedural.","ui.credit_voice":"Character voices are synthesised by neural TTS.","ui.credit_thanks":"Thanks for playing!","ui.tips_title":"Controls","ui.tips_pc":"WASD — move · Shift — run · E — action · drag mouse to look · wheel to zoom · P — camera · Esc — menu","ui.tips_mobile":"Left stick — move, swipe right — camera, buttons — actions","ui.loading":"Loading…","ui.start_hint":"Enter your name and begin the story","ui.name":"What’s your name?","ui.save":"Save","ui.autosave":"Autosave","ui.reset":"Reset progress","ui.reset_confirm":"Delete everything and start over?","ui.yes_reset":"Yes, delete","ui.cancel":"Cancel","ui.quality_note":"Low — for older phones","ui.photo_used":"Camera","ui.camera_on":"Camera on","ui.subject":"Subject","ui.marker":"Objective nearby","ui.ch_cleared":"Chapter complete","ui.gallery_empty":"No shots yet. Open the camera (P) and catch the moment!","ui.journal_empty":"Journal is empty","ui.notes_tab":"Notes","ui.people_tab":"People","ui.stats_tab":"Stats","ui.achievements_tab":"Achievements","ui.photo_quest_help":"Photograph Chips, Mimi and the courtyard. Shots are rated by framing and distance.","ui.tutorial_photo":"Photo hunt","ui.tutorial_ball":"Basketball","ui.ready":"Ready","ui.go":"Go!","ui.press_to_start":"Tap to continue","ui.skip":"Skip","ui.skip_cutscene":"Skip scene","ui.voice_missing":"Voice-over not loaded","ui.buffering":"Loading voice…","ui.error_webgl":"Your browser does not support WebGL2. Try the latest Chrome or Safari.","ui.offline_ready":"Game is ready offline","ui.install_hint":"Tap “Install” to play as an app","ui.chapter_done":"Chapter complete","ui.to_be_continued":"To be continued…","ui.free_roam":"Free roam","ui.free_roam_hint":"The school is open: walk, shoot photos, play on the court. All notes and achievements are still collectible.","ui.practice_done":"Warm-up finished","ui.photo_progress":"Stand photos","ui.touch_shoot":"SHOOT","ui.enter_camera":"Camera on"};let No="ru";const nc={ru:Eg,en:Tg};function sc(s){No=s,document.documentElement.lang=s}function rh(){return No}function nt(s){return nc[No][s]??nc.en[s]??s}function Qt(s){return typeof s=="string"?s:No==="ru"?s.ru:s.en}function $(s,t="",e=""){const i=document.createElement(s);return t&&(i.className=t),e&&(i.innerHTML=e),i}class Ag{constructor(t){this.screenEl=null,this.screenName=null,this.toastTimer=[],this.typing=!1,this.typeText="",this.typeIdx=0,this.typeTimer=0,this.lineDone=null,this.onInteract=null,this.onJump=null,this.onPhotoToggle=null,this.onMenu=null,this.onJournal=null,this.onShutter=null,this.onShoot=null,this.onChoice=null,this.onDialogClick=null,this.onScreenAction=null,this.getMenuData=null,this.isTouch=!1,this.root=t,this.isTouch=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.buildHud(),this.buildDialogue(),this.buildPhotoUI(),this.buildTouch(),this.bindKeys()}buildHud(){this.hud=$("div"),this.hud.id="hud",this.root.appendChild(this.hud);const t=$("div","hud-top-left");this.chapterChip=$("div","chapter-chip"),this.questCard=$("div","quest-card"),this.questCard.innerHTML='<div class="q-head">'+nt("ui.objective")+"</div>",this.questText=$("div","q-text"),this.questSub=$("div","q-sub"),this.questCard.append(this.questText,this.questSub),this.questCard.classList.add("hidden"),t.append(this.chapterChip,this.questCard),this.hud.appendChild(t);const e=$("div","hud-top-right"),i=$("button","icon-btn","📖");this.journalBadge=$("span","badge hidden","1"),i.appendChild(this.journalBadge),i.onclick=()=>this.onJournal?.();const n=$("button","icon-btn","📷");n.onclick=()=>this.onPhotoToggle?.();const o=$("button","icon-btn","☰");o.onclick=()=>this.onMenu?.(),e.append(i,n,o),this.hud.appendChild(e);const a=$("div","bond-panel"),r=(p,d)=>{const f=$("div","bond "+p),g=$("span","",d),_=$("i"),u=$("b");return _.appendChild(u),f.append(g,_),a.appendChild(f),u};this.bondChips=r("chips",nt("ui.chips")),this.bondMimi=r("mimi",nt("ui.mimi")),this.hud.appendChild(a),this.promptEl=$("div"),this.promptEl.id="prompt";const c=$("kbd","",this.isTouch?"●":"E");this.promptLabel=$("span","",""),this.promptEl.append(c,this.promptLabel),this.hud.appendChild(this.promptEl),this.toastsEl=$("div"),this.toastsEl.id="toasts",this.hud.appendChild(this.toastsEl),this.letterboxEl=$("div"),this.letterboxEl.id="letterbox",this.hud.appendChild(this.letterboxEl),this.photoEl=$("div"),this.photoEl.id="photo-ui",this.fadeEl=$("div"),this.fadeEl.id="fade",this.hud.append(this.photoEl,this.fadeEl),this.scoreCard=$("div","score-card"),this.scoreCard.innerHTML='<div class="big">0</div><div class="stars">★★★</div><div class="lbl"></div>',this.hud.appendChild(this.scoreCard),this.ballHud=$("div"),this.ballHud.id="ball-hud",this.ballLabelEl=$("div","ball-hud-label",nt("ui.ball_power"));const l=$("div","meter");this.meterFill=$("div","fill");const h=$("div","sweet");l.append(this.meterFill,h),this.ballScoreEl=$("div","ball-hud-score"),this.ballHud.append(this.ballLabelEl,l,this.ballScoreEl),this.hud.appendChild(this.ballHud),this.reboundFlash=$("div"),this.reboundFlash.id="rebound-flash",this.hud.appendChild(this.reboundFlash)}buildDialogue(){this.dialogueEl=$("div"),this.dialogueEl.id="dialogue",this.dialogueEl.classList.add("hidden");const t=$("div","dlg-box");this.dlgName=$("div","dlg-name"),this.dlgText=$("div","dlg-text");const e=$("div","dlg-foot");this.dlgHint=$("div","dlg-hint",this.isTouch?nt("ui.tap"):"E / Space · Enter"),this.dlgNext=$("div","dlg-next","▼"),e.append(this.dlgHint,this.dlgNext),t.append(this.dlgName,this.dlgText,e),t.onclick=()=>this.onDialogClick?.(),this.choicesEl=$("div","choices"),this.dialogueEl.append(this.choicesEl,t),this.hud.appendChild(this.dialogueEl)}buildPhotoUI(){const t=$("div","viewfinder");t.innerHTML='<div class="grid"></div><div class="corner tl"></div><div class="corner tr"></div><div class="corner bl"></div><div class="corner br"></div>',this.targetLayer=$("div"),this.targetLayer.style.position="absolute",this.targetLayer.style.inset="0",this.photoInfo=$("div","photo-info","");const e=$("div","photo-hud");this.shutterBtn=$("button","shutter"),this.shutterBtn.onclick=()=>this.onShutter?.();const i=$("button","btn ghost",nt("ui.exitphoto"));i.onclick=()=>this.onPhotoToggle?.();const n=$("div","photo-info");n.style.position="static",n.style.transform="none",n.textContent=nt("ui.photo_hint"),e.append(i,this.shutterBtn,n),this.photoEl.append(t,this.targetLayer,this.photoInfo,e)}buildTouch(){this.touchEl=$("div"),this.touchEl.id="touch",this.stickZone=$("div"),this.stickZone.id="stick-zone",this.stickEl=$("div"),this.stickEl.id="stick",this.stickEl.innerHTML="<i></i>",this.stickZone.appendChild(this.stickEl);const t=$("div","touch-buttons"),e=$("div","touch-row"),i=$("button","tbtn small","RUN");i.addEventListener("pointerdown",c=>{c.preventDefault(),this.onScreenAction?.("run-hold","1")}),i.addEventListener("pointerup",()=>this.onScreenAction?.("run-hold","0"));const n=$("button","tbtn","⤒");n.onclick=()=>this.onJump?.();const o=$("div","touch-row"),a=$("button","tbtn small","📷");a.onclick=()=>this.onPhotoToggle?.();const r=$("button","tbtn big",nt("ui.interact"));r.id="btn-interact",r.onclick=()=>this.onInteract?.(),e.append(i,n),o.append(a,r),t.append(e,o),this.touchEl.append(this.stickZone,t),this.hud.appendChild(this.touchEl),this.setTouchVisible(this.isTouch)}bindKeys(){window.addEventListener("keydown",t=>{t.target instanceof HTMLInputElement||this.dialogueEl.classList.contains("hidden")||(t.code==="Space"||t.code==="Enter"||t.code==="KeyE")&&(t.preventDefault(),this.onDialogClick?.())})}stickElements(){return{zone:this.stickZone,knob:this.stickEl}}setTouchVisible(t){this.touchEl.classList.toggle("on",t)}setInteractLabel(t){const e=this.root.querySelector("#btn-interact");e&&(e.textContent=t)}setChapter(t,e){this.chapterChip.innerHTML=`<b>${nt("ui.chapter")} ${t}</b> · ${e}`,this.chapterChip.classList.remove("hidden")}setObjective(t,e=""){this.questText.textContent=t,this.questSub.textContent=e,this.questSub.classList.toggle("done",!!e&&e.startsWith("✓")),this.questCard.classList.remove("hidden")}setObjectiveSub(t){this.questSub.textContent=t,this.questSub.classList.toggle("done",t.startsWith("✓"))}clearObjective(){this.questCard.classList.add("hidden")}setBond(t,e){this.bondChips.style.width=`${Math.max(0,Math.min(100,t))}%`,this.bondMimi.style.width=`${Math.max(0,Math.min(100,e))}%`}showPrompt(t,e="E"){const i=this.promptEl.querySelector("kbd");i&&(i.textContent=this.isTouch?"●":e),this.promptLabel.textContent=t,this.promptEl.classList.add("show")}hidePrompt(){this.promptEl.classList.remove("show")}toast(t,e=2400){const i=$("div","toast",t);this.toastsEl.appendChild(i);const n=window.setTimeout(()=>{i.classList.add("out"),window.setTimeout(()=>i.remove(),320)},e);this.toastTimer.push(n)}setJournalBadge(t){this.journalBadge.textContent=String(t),this.journalBadge.classList.toggle("hidden",t<=0)}fade(t,e=600){return this.fadeEl.style.transitionDuration=`${e}ms`,this.fadeEl.classList.toggle("on",t),new Promise(i=>window.setTimeout(i,e))}letterbox(t){this.letterboxEl.classList.toggle("on",t)}showDialogue(){this.dialogueEl.classList.remove("hidden"),this.isTouch&&this.setTouchVisible(!1)}hideDialogue(){this.dialogueEl.classList.add("hidden"),this.isTouch&&this.setTouchVisible(!0),this.choicesEl.innerHTML="",this.typing=!1}showLine(t,e,i,n){this.showDialogue(),this.dlgName.className="dlg-name "+e,this.dlgName.textContent=t,this.dlgName.style.display=t?"":"none",this.dlgText.textContent="",this.typeText=i,this.typeIdx=0,this.typeTimer=0,this.typing=!0,this.dlgNext.style.visibility="hidden",this.lineDone=n||null,this.choicesEl.innerHTML=""}isTyping(){return this.typing}finishTyping(){if(!this.typing)return!1;this.dlgText.textContent=this.typeText,this.typing=!1,this.typeIdx=this.typeText.length,this.dlgNext.style.visibility="visible";const t=this.lineDone;return this.lineDone=null,t?.(),!0}setNextVisible(t){this.dlgNext.style.visibility=t?"visible":"hidden"}showChoices(t,e){this.choicesEl.innerHTML="",this.dlgNext.style.visibility="hidden",t.forEach((i,n)=>{const o=$("button","choice");o.innerHTML=`<b>${n+1}</b>${i.label}${i.tag?` <span style="opacity:.6;font-size:11px">· ${i.tag}</span>`:""}`,o.onclick=()=>{this.choicesEl.innerHTML="",e(n)},this.choicesEl.appendChild(o)}),this.dialogueEl.classList.remove("hidden")}update(t){if(this.typing){this.typeTimer+=t;const e=.022;for(;this.typeTimer>e&&this.typeIdx<this.typeText.length;)this.typeTimer-=e,this.typeIdx++;if(this.dlgText.textContent=this.typeText.slice(0,this.typeIdx),this.typeIdx>=this.typeText.length){this.typing=!1,this.dlgNext.style.visibility="visible";const i=this.lineDone;this.lineDone=null,i?.()}}}async chapterCard(t,e,i){const n=$("div","screen");n.style.background="radial-gradient(120% 120% at 50% 20%, rgba(24,38,64,.92), rgba(4,7,14,.97))",n.innerHTML=`<div style="text-align:center;max-width:min(620px,90vw)">
      <div style="font-size:11px;letter-spacing:5px;text-transform:uppercase;color:#38d6c2;margin-bottom:14px">${nt("ui.chapter")} ${t}</div>
      <div style="font-family:var(--font-story);font-size:clamp(30px,7vw,52px);letter-spacing:2px;line-height:1.1">${e}</div>
      <div style="margin-top:16px;color:#b9c9df;font-size:13.5px;letter-spacing:1px;line-height:1.6">${i}</div>
    </div>`,this.root.appendChild(n),await new Promise(o=>window.setTimeout(o,200)),n.style.transition="opacity .5s ease",await new Promise(o=>window.setTimeout(o,1900)),n.style.opacity="0",await new Promise(o=>window.setTimeout(o,550)),n.remove()}get activeScreen(){return this.screenName}closeScreen(){this.screenEl?.remove(),this.screenEl=null,this.screenName=null}openScreen(t){const e=this.getMenuData?.();if(!e)return;this.closeScreen(),this.screenName=t;const i=$("div","screen");switch(this.screenEl=i,this.root.appendChild(i),t){case"main":this.renderMain(i,e);break;case"pause":this.renderPause(i,e);break;case"settings":this.renderSettings(i,e);break;case"gallery":this.renderGallery(i,e);break;case"journal":this.renderJournal(i,e);break;case"credits":this.renderCredits(i);break;case"chapters":this.renderChapters(i,e);break}}renderMain(t,e){t.classList.add("has-art");const i=$("div","menu-art");i.style.backgroundImage="url('./assets/keyart.jpg')",t.appendChild(i);const n=$("div","menu-wrap");n.innerHTML=`<div class="title-logo"><span class="t1">REBOUND</span><span class="t2">of the heart</span></div>
      <div class="title-sub">3D fan game · ${e.progress.chapter>=0,""}${new Date().getFullYear()}</div>`;const o=$("div","menu-list");if(e.canContinue){const f=$("button","btn pink",nt("ui.continue"));f.onclick=()=>this.onScreenAction?.("continue"),o.appendChild(f)}const a=$("button",e.canContinue?"btn ghost":"btn pink",nt("ui.newgame"));a.onclick=()=>this.onScreenAction?.("newgame"),o.appendChild(a);const r=$("button","btn ghost",nt("ui.chapters"));r.onclick=()=>this.openScreen("chapters");const c=$("button","btn ghost",nt("ui.settings"));c.onclick=()=>this.openScreen("settings");const l=$("button","btn ghost",`${nt("ui.gallery")}${e.progress.photos.length?` · ${e.progress.photos.length}`:""}`);l.onclick=()=>this.openScreen("gallery");const h=$("button","btn ghost",nt("ui.journal"));if(h.onclick=()=>this.openScreen("journal"),o.append(r,c,l,h),!e.installed){const f=$("button","btn teal",nt("ui.install"));f.onclick=()=>this.onScreenAction?.("install"),o.appendChild(f)}const p=$("button","btn ghost",nt("ui.credits"));p.onclick=()=>this.openScreen("credits"),o.appendChild(p);const d=$("div","menu-foot");d.innerHTML=`${nt("ui.credit_title")} <b>${nt("ui.credit_authors")}</b><br>${nt("ui.tips_pc")}<br><span style="opacity:.6">${nt("ui.credit_disclaimer")}</span>`,n.append(o,d),t.appendChild(n)}renderPause(t,e){const i=$("div","menu-wrap");i.innerHTML=`<div class="panel-head"><h2>${nt("ui.resume")}</h2></div>`;const n=$("div","menu-list"),o=$("button","btn pink",nt("ui.resume"));o.onclick=()=>this.onScreenAction?.("resume");const a=$("button","btn ghost",nt("ui.settings"));a.onclick=()=>this.openScreen("settings");const r=$("button","btn ghost",nt("ui.gallery"));r.onclick=()=>this.openScreen("gallery");const c=$("button","btn ghost",nt("ui.journal"));c.onclick=()=>this.openScreen("journal");const l=$("button","btn ghost",nt("ui.restart"));l.onclick=()=>this.onScreenAction?.("restart");const h=$("button","btn ghost",nt("ui.mainmenu"));h.onclick=()=>this.onScreenAction?.("menu"),n.append(o,a,r,c,l,h),i.appendChild(n),t.appendChild(i)}segment(t,e,i,n){const o=$("div","seg");return e.forEach(a=>{const r=$("button",a.value===i?"on":"",a.label);r.onclick=()=>{n(a.value)},o.appendChild(r)}),{label:t,seg:o}}renderSettings(t,e){const i=$("div","menu-wrap");i.style.width="min(620px, 94vw)";const n=$("div","panel-head");n.innerHTML=`<h2>${nt("ui.settings")}</h2>`;const o=$("button","icon-btn x","✕");o.onclick=()=>this.onScreenAction?.("back"),n.appendChild(o);const a=$("div","panel-body scroll"),r=e.settings,c=$("div","settings-row"),l=$("div","lab",nt("ui.lang")),h=$("div","seg");for(const[w,x]of[["ru","Русский"],["en","English"]]){const E=$("button",r.lang===w?"on":"",x);E.onclick=()=>this.onScreenAction?.("set-lang",w),h.appendChild(E)}c.append(l,h);const p=$("div","settings-row");p.innerHTML=`<div class="lab">${nt("ui.vo")}<small>${nt("ui.credit_voice")}</small></div>`;const d=$("button","switch"+(r.voice?" on":""));d.onclick=()=>this.onScreenAction?.("toggle-voice"),p.appendChild(d);const f=$("div","settings-row");f.innerHTML=`<div class="lab">${nt("ui.subtitles")}</div>`;const g=$("button","switch"+(r.subtitles?" on":""));g.onclick=()=>this.onScreenAction?.("toggle-subs"),f.appendChild(g);const _=(w,x,E)=>{const D=$("div","settings-row"),P=$("div","lab",w),U=$("input");return U.type="range",U.min="0",U.max="2",U.step="0.05",U.value=String(E),U.oninput=()=>this.onScreenAction?.("set-"+x,U.value),D.append(P,U),D},u=$("div","settings-row");u.innerHTML=`<div class="lab">${nt("ui.quality")}<small>${nt("ui.quality_note")}</small></div>`;const m=$("div","seg");["low","high","ultra"].forEach(w=>{const x=$("button",r.quality===w?"on":"",nt("ui."+w));x.onclick=()=>this.onScreenAction?.("set-quality",w),m.appendChild(x)}),u.appendChild(m);const v=$("div","settings-row");v.innerHTML=`<div class="lab">${nt("ui.fullscreen")}</div>`;const S=$("button","btn ghost","⛶");S.style.padding="7px 12px",S.onclick=()=>this.onScreenAction?.("fullscreen"),v.appendChild(S);const M=$("div","settings-row");M.innerHTML=`<div class="lab">${nt("ui.reset")}</div>`;const T=$("button","btn ghost",nt("ui.reset"));if(T.style.background="rgba(255,95,141,.18)",T.style.color="#ffd7e2",T.onclick=()=>this.onScreenAction?.("reset"),M.appendChild(T),a.append(c,p,f,_(nt("ui.vo")+" · %","voVolume",r.voVolume),_(nt("ui.music"),"music",r.music),_(nt("ui.sfx"),"sfx",r.sfx),_(nt("ui.sens"),"sensitivity",r.sensitivity),u,v),e.installed){const w=$("div","settings-row");w.innerHTML=`<div class="lab">${nt("ui.installed")} ✓</div>`,a.appendChild(w)}else{const w=$("div","settings-row");w.innerHTML=`<div class="lab">${nt("ui.install")}<small>${nt("ui.install_hint")}</small></div>`;const x=$("button","btn teal",nt("ui.install"));x.style.padding="7px 12px",x.onclick=()=>this.onScreenAction?.("install"),w.appendChild(x),a.appendChild(w)}a.appendChild(M),i.append(n,a),t.appendChild(i)}renderGallery(t,e){const i=$("div","menu-wrap");i.style.width="min(760px, 94vw)";const n=$("div","panel-head");n.innerHTML=`<h2>${nt("ui.gallery")}</h2>`;const o=$("button","icon-btn x","✕");o.onclick=()=>this.onScreenAction?.("back"),n.appendChild(o);const a=$("div","panel-body");if(!e.progress.photos.length)a.innerHTML=`<div class="empty-note">${nt("ui.gallery_empty")}</div>`;else{const r=$("div","gallery-grid");[...e.progress.photos].reverse().forEach(c=>{const l=$("div","shot"),h=$("img");h.src=c.url,h.alt=c.subject;const p=$("div","meta");p.innerHTML=`<span>${c.subject}</span><span>${c.score}/100</span>`,l.append(h,p),l.onclick=()=>this.onScreenAction?.("view-photo",c.url),r.appendChild(l)}),a.appendChild(r)}i.append(n,a),t.appendChild(i)}renderJournal(t,e){const i=$("div","menu-wrap");i.style.width="min(720px, 94vw)";const n=$("div","panel-head");n.innerHTML=`<h2>${nt("ui.journal")}</h2>`;const o=$("button","icon-btn x","✕");o.onclick=()=>this.onScreenAction?.("back"),n.appendChild(o);const a=$("div","journal-tabs"),r=$("div","panel-body scroll"),c=h=>{if(r.innerHTML="",[...a.children].forEach(p=>p.classList.toggle("on",p.dataset.tab===h)),h==="notes")e.notes.length||(r.innerHTML=`<div class="empty-note">${nt("ui.journal_empty")}</div>`),e.notes.forEach(p=>{const d=$("div","entry");d.innerHTML=`<div class="ehead">${p.title}</div><div class="edesc">${p.desc}</div>`,r.appendChild(d)});else if(h==="people")e.people.forEach(p=>{const d=$("div","entry");d.innerHTML=`<div class="ehead">${p.name} · ${p.role}</div><div>${p.desc}</div>`,r.appendChild(d)});else if(h==="stats"){const p=e.progress.stats;[[nt("ui.shots"),`${p.made}/${p.shots}`],[nt("ui.rebounds"),String(p.rebounds)],[nt("ui.photos"),String(p.photos)],[nt("ui.notes"),String(e.progress.notes.length)],[nt("ui.time"),`${Math.floor(p.playSeconds/60)} мин`]].forEach(([f,g])=>{const _=$("div","stat-row");_.innerHTML=`<span>${f}</span><b>${g}</b>`,r.appendChild(_)})}else e.achievements.forEach(p=>{const d=$("div","entry");d.style.opacity=p.unlocked?"1":".5",d.innerHTML=`<div class="ehead">${p.unlocked?"★ ":"☆ "}${p.title}</div><div class="edesc">${p.desc}</div>`,r.appendChild(d)})};[["notes",nt("ui.notes_tab")],["people",nt("ui.people_tab")],["stats",nt("ui.stats_tab")],["ach",nt("ui.achievements_tab")]].forEach(([h,p])=>{const d=$("button","",p);d.dataset.tab=h,d.onclick=()=>c(h),a.appendChild(d)}),i.append(n,a,r),t.appendChild(i),c("notes")}renderChapters(t,e){const i=$("div","menu-wrap");i.style.width="min(560px, 94vw)";const n=$("div","panel-head");n.innerHTML=`<h2>${nt("ui.chapter_select")}</h2>`;const o=$("button","icon-btn x","✕");o.onclick=()=>this.onScreenAction?.("back"),n.appendChild(o);const a=$("div","menu-list");e.chapters.forEach(c=>{const l=$("button","btn ghost","");l.style.opacity=c.unlocked?"1":".45",l.innerHTML=`<span style="display:flex;justify-content:space-between;gap:10px"><span>${nt("ui.chapter")} ${c.index+1} · ${c.title}</span><span style="opacity:.7;font-size:12px">${c.done?"✓":c.unlocked?"":nt("ui.locked")}</span></span>`,c.unlocked&&(l.onclick=()=>this.onScreenAction?.("chapter",String(c.index))),a.appendChild(l)});const r=$("button","btn teal","★ "+nt("ui.free_roam"));r.style.display=e.progress.finished?"":"none",r.onclick=()=>this.onScreenAction?.("free"),a.appendChild(r),i.append(n,a),t.appendChild(i)}renderCredits(t){const e=$("div","menu-wrap");e.style.width="min(620px, 94vw)";const i=$("div","panel-head");i.innerHTML=`<h2>${nt("ui.credits")}</h2>`;const n=$("button","icon-btn x","✕");n.onclick=()=>this.onScreenAction?.("back"),i.appendChild(n);const o=$("div","panel-body");o.innerHTML=`
      <div class="entry"><div class="ehead">${nt("ui.credit_title")}</div><div>${nt("ui.credit_authors")}</div>
      <div class="edesc" style="margin-top:8px">${nt("ui.credit_disclaimer")}</div></div>
      <div class="entry"><div class="ehead">Engine</div><div>${nt("ui.credit_engine")}</div></div>
      <div class="entry"><div class="ehead">Voices</div><div class="edesc">${nt("ui.credit_voice")}</div></div>
      <div class="entry" style="text-align:center;font-family:var(--font-story);font-size:16px">${nt("ui.credit_thanks")}</div>`,e.append(i,o),t.appendChild(e)}setPhotoMode(t){this.photoEl.classList.toggle("on",t),this.photoInfo.classList.toggle("hidden",!t)}setPhotoInfo(t){this.photoInfo.textContent=t}updatePhotoTargets(t){this.targetLayer.innerHTML="";for(const e of t){const i=$("div","target-box"+(e.good?" good":""));i.style.left=`${e.x}px`,i.style.top=`${e.y}px`,i.style.width=`${e.w}px`,i.style.height=`${e.h}px`;const n=$("div","tname",e.name);i.appendChild(n),this.targetLayer.appendChild(i)}}showScore(t,e){const i=t>=85?"★★★":t>=65?"★★☆":t>=40?"★☆☆":"☆☆☆";this.scoreCard.querySelector(".big").textContent=String(t),this.scoreCard.querySelector(".stars").textContent=i,this.scoreCard.querySelector(".lbl").textContent=e,this.scoreCard.classList.add("show"),window.setTimeout(()=>this.scoreCard.classList.remove("show"),2200)}showBallHud(t){this.ballHud.classList.toggle("on",t),t||(this.ballHud.style.pointerEvents="none")}setBallMeter(t,e){this.meterFill.style.width=`${Math.max(0,Math.min(1,t))*100}%`,this.ballLabelEl.textContent=nt(e?"ui.ball_power":"ui.ball_shoot")}setBallScore(t,e,i){this.ballScoreEl.textContent=i??`${nt("ui.ball_score")}: ${t}/${e}`}flashRebound(t=nt("ui.ball_rebound")){this.reboundFlash.textContent=t,this.reboundFlash.classList.remove("show"),this.reboundFlash.offsetWidth,this.reboundFlash.classList.add("show")}showBanner(t,e=1600){const i=$("div","toast",t);i.style.fontSize="15px",i.style.padding="14px 24px",this.toastsEl.appendChild(i),window.setTimeout(()=>{i.classList.add("out"),window.setTimeout(()=>i.remove(),300)},e)}clear(){this.closeScreen(),this.hideDialogue(),this.hidePrompt(),this.showBallHud(!1),this.setPhotoMode(!1),this.letterbox(!1),this.toastsEl.innerHTML=""}}const Cg={kai:{name:{ru:"Кай Хан",en:"Kai Han"},short:{ru:"Кай",en:"Kai"},plate:"kai",pitch:.95,rate:.97,color:"#8ecbff"},chips:{name:{ru:"Чипс Джексон",en:"Chips Jackson"},short:{ru:"Чипс",en:"Chips"},plate:"chips",pitch:.78,rate:.92,color:"#ffd98a"},mimi:{name:{ru:"Мими Роуз",en:"Mimi Rose"},short:{ru:"Мими",en:"Mimi"},plate:"mimi",pitch:1.18,rate:1.06,color:"#ffb3c8"},van:{name:{ru:"Ван Морозов",en:"Van Morozov"},short:{ru:"Ван",en:"Van"},plate:"van",pitch:.72,rate:.94,color:"#b9c6da"},dawn:{name:{ru:"Дон Миллер",en:"Dawn Miller"},short:{ru:"Дон",en:"Dawn"},plate:"mimi",pitch:1.1,rate:1,color:"#ffcfe0"},noah:{name:{ru:"Ноа Коллинс",en:"Noah Collins"},short:{ru:"Ноа",en:"Noah"},plate:"van",pitch:.86,rate:1.02,color:"#c7d5e8"},narr:{name:{ru:"",en:""},short:{ru:"",en:""},plate:"narr",pitch:.92,rate:.9,color:"#cfe0f5"},bon:{name:{ru:"Бон Джексон",en:"Bon Jackson"},short:{ru:"Бон",en:"Bon"},plate:"bon",pitch:1.45,rate:1.12,color:"#ffc4d8"},kali:{name:{ru:"Кали Джексон",en:"Kali Jackson"},short:{ru:"Кали",en:"Kali"},plate:"kali",pitch:1.02,rate:1,color:"#c8a13c"},msjackson:{name:{ru:"Миссис Джексон",en:"Ms. Jackson"},short:{ru:"Миссис Джексон",en:"Ms. Jackson"},plate:"msjackson",pitch:1.02,rate:.94,color:"#e0b48c"},maki:{name:{ru:"Маки",en:"Maki"},short:{ru:"Маки",en:"Maki"},plate:"maki",pitch:1.08,rate:.96,color:"#a8c8dc"},coach:{name:{ru:"Тренер Ито",en:"Coach Ito"},short:{ru:"Тренер",en:"Coach"},plate:"coach",pitch:.7,rate:1.02,color:"#8fd3a0"}},ri=[{index:0,title:{ru:"Первый кадр",en:"First frame"},subtitle:{ru:"Утро. Двор. Камера в рюкзаке и ни одной идеи.",en:"Morning. The courtyard. A camera in the bag and not a single idea."},mood:"day"},{index:1,title:{ru:"Отскок",en:"Rebound"},subtitle:{ru:"Иногда, чтобы двигаться дальше, нужно поймать мяч после промаха.",en:"Sometimes, to move on, you have to catch the ball after a miss."},mood:"day"},{index:2,title:{ru:"После уроков",en:"After class"},subtitle:{ru:"Закат, крыша и разговор, который ты откладывал три недели.",en:"Sunset, the rooftop, and the conversation you postponed for three weeks."},mood:"sunset"}],oo=[{id:"n1",title:{ru:"Записка на доске объявлений",en:"Note on the notice board"},text:{ru:"«Весенний фестиваль. Нужен фотограф. Если умеешь видеть свет — комната 204». Подпись: Мими.",en:"“Spring festival. Photographer wanted. If you can see the light — room 204.” Signed: Mimi."},where:{x:-6.2,z:-27.4,area:"yard"}},{id:"n2",title:{ru:"Кадр, который не получился",en:"The shot that did not work"},text:{ru:"Снимок размытый, но в углу видно, как Чипс смеётся. Я оставил его в рюкзаке. Не выбросил.",en:"The photo is blurry, but in the corner Chips is laughing. I kept it in my bag. I did not throw it away."},where:{x:4.6,z:15.4,area:"yard"}},{id:"n3",title:{ru:"Расписание тренировок",en:"Practice schedule"},text:{ru:"Пн/Ср/Пт — 16:00, площадка. «Кто приходит — тот и играет» — приписано от руки.",en:"Mon/Wed/Fri — 4 PM, the court. “Whoever shows up, plays” — handwritten at the bottom."},where:{x:-92.6,z:-31.4,area:"hall"}},{id:"n4",title:{ru:"Обратная сторона постера",en:"The back of a poster"},text:{ru:"«Свет — это не то, что ты снимаешь. Это то, что ты выбираешь». Почерк Мими. Наверное, она не знала, что я прочту.",en:"“Light is not what you shoot. It is what you choose.” Mimi’s handwriting. She probably didn’t know I’d read it."},where:{x:-203.2,z:-38.6,area:"studio"}},{id:"n5",title:{ru:"Снимок с крыши",en:"A photo from the roof"},text:{ru:"Город внизу выглядит как схема. Если долго смотреть, становится не так страшно ошибаться.",en:"The city below looks like a diagram. If you look long enough, making mistakes stops being so scary."},where:{x:125.4,z:-5.4,area:"roof"}},{id:"n6",title:{ru:"Черновик письма",en:"A draft of a letter"},text:{ru:"«Чипс, я снял тебя на закате. Я не знаю, показать ли тебе. Пока оставлю здесь».",en:"“Chips, I photographed you at sunset. I don’t know whether to show you. I’ll leave it here for now.”"},where:{x:118.2,z:-7.2,area:"roof"}}],oc=[{id:"first_photo",title:{ru:"Первый кадр",en:"First frame"},desc:{ru:"Сделай свой первый снимок в фоторежиме.",en:"Take your first photo in camera mode."}},{id:"gallery_8",title:{ru:"Восемь мгновений",en:"Eight moments"},desc:{ru:"Собери 8 снимков в галерее.",en:"Collect 8 photos in the gallery."}},{id:"perfect_shot",title:{ru:"Идеальный кадр",en:"Perfect shot"},desc:{ru:"Сними кадр с оценкой 90 и выше.",en:"Take a photo rated 90 or higher."}},{id:"hoop_3",title:{ru:"Три из трёх",en:"Three for three"},desc:{ru:"Забрось три мяча подряд.",en:"Make three shots in a row."}},{id:"rebound_master",title:{ru:"Хозяин отскока",en:"Rebound master"},desc:{ru:"Поймай 5 подборов.",en:"Catch 5 rebounds."}},{id:"beat_van",title:{ru:"Не в этот раз, Ван",en:"Not today, Van"},desc:{ru:"Обыграй Вана на площадке.",en:"Beat Van on the court."}},{id:"chips_bond",title:{ru:"Ближе",en:"Closer"},desc:{ru:"Доверие Чипса достигло 70.",en:"Chips’ trust reached 70."}},{id:"all_notes",title:{ru:"Внимательный",en:"Observant"},desc:{ru:"Найди все шесть заметок.",en:"Find all six notes."}},{id:"the_end",title:{ru:"Рикошет сердца",en:"Rebound of the heart"},desc:{ru:"Пройди все три главы.",en:"Finish all three chapters."}}],Rg=[{id:"kai",name:{ru:"Кай Хан",en:"Kai Han"},role:{ru:"Ты. Фотограф.",en:"You. Photographer."},desc:{ru:"Первокурсник, который снимает лучше, чем говорит. Три недели не открывал камеру. Умеет замечать свет — и пропускать собственную жизнь.",en:"A first-year who shoots better than he speaks. Hasn’t opened his camera in three weeks. He notices the light — and misses his own life."}},{id:"chips",name:{ru:"Чипс Джексон",en:"Chips Jackson"},role:{ru:"Баскетбол. Длинные волосы.",en:"Basketball. Long hair."},desc:{ru:"Звезда школьной команды. Шутит так, что не обидно, и смотрит так, будто правда слушает. Никогда не спрашивает «как дела» из вежливости.",en:"The school team’s star. Teases without the sting, looks at you like he is actually listening. Never asks “how are you” just to be polite."}},{id:"mimi",name:{ru:"Мими Роуз",en:"Mimi Rose"},role:{ru:"Фотоклуб, кабинет 204.",en:"Photo club, room 204."},desc:{ru:"Президент фотоклуба. Громкая, быстрая, уверенная настолько, что за неё хватаешься как за поручень. Знает про плёнку больше, чем твой телефон.",en:"Photo club president. Loud, fast, and confident enough to hold on to like a handrail. Knows more about film than your phone does."}},{id:"van",name:{ru:"Ван Морозов",en:"Van Morozov"},role:{ru:"Соперник. Капитан.",en:"Rival. Captain."},desc:{ru:"Капитан команды и главный спорщик школы. Считает, что мир должен быть честным и предсказуемым. Ошибается в обе стороны.",en:"Team captain and the school’s main arguer. Believes the world should be fair and predictable. Wrong on both counts."}},{id:"dawn",name:{ru:"Дон Миллер",en:"Dawn Miller"},role:{ru:"Подруга Мими.",en:"Mimi’s friend."},desc:{ru:"Видит всё и комментирует раньше, чем ты успеваешь ответить. Тот человек, который говорит «а я же говорила» нежно.",en:"Sees everything and comments before you can answer. The kind of person who says “told you so” warmly."}},{id:"noah",name:{ru:"Ноа Коллинс",en:"Noah Collins"},role:{ru:"Второй номер команды.",en:"Team’s number two."},desc:{ru:"Держит команду вместе, пока Ван держит счёт. Половина шуток Чипса — его.",en:"Keeps the team together while Van keeps score. Half of Chips’ jokes are his."}}],Pg={ch1_open:{id:"ch1_open",lines:[{who:"narr",text:{ru:"Десять минут до звонка. В рюкзаке — камера, которую я не включал две недели.",en:"Ten minutes to the bell. In my bag — a camera I haven’t turned on in two weeks."},vo:"c1_open_1"},{who:"narr",text:{ru:"Раньше я думал: фотография — это способ поймать момент. Теперь думаю: это способ в нём не участвовать.",en:"I used to think photography was how you catch a moment. Now I think it’s how you avoid being in one."},emo:"sad",vo:"c1_open_2"},{who:"mimi",text:{ru:"Кай! Ты стоишь на входе уже минуту. Люди решили, что ты новый памятник.",en:"Kai! You’ve been standing at the entrance for a whole minute. People think you’re the new statue."},emo:"smile",vo:"c1_open_3"},{who:"kai",text:{ru:"Я выбираю ракурс.",en:"I’m choosing an angle."},emo:"shy"},{who:"mimi",text:{ru:"Ракурс — это дверь?",en:"Is the angle a door?"},emo:"laugh"}],choices:[{text:{ru:"Сказать честно: идеи кончились",en:"Admit it: the ideas ran out"},next:"ch1_open_a",mimi:6},{text:{ru:"Пошутить про архитектуру школы",en:"Joke about the school architecture"},next:"ch1_open_b",mimi:3},{text:{ru:"Пробормотать что-то про свет",en:"Mumble something about the light"},next:"ch1_open_c",mimi:1}]},ch1_open_a:{id:"ch1_open_a",lines:[{who:"kai",text:{ru:"Честно? Идеи кончились. Я смотрю в видоискатель и вижу просто... предметы.",en:"Honestly? The ideas ran out. I look through the viewfinder and see just... objects."},emo:"sad"},{who:"mimi",text:{ru:"Наконец-то честно. Знаешь, что делают, когда идеи кончились? Идут туда, где шумно.",en:"Finally, honesty. You know what people do when the ideas run out? They go where it’s loud."},emo:"smile"},{who:"kai",text:{ru:"Это худший совет в моей жизни.",en:"That’s the worst advice of my life."},emo:"smile"},{who:"mimi",text:{ru:"Это лучший совет в твоей жизни. Просто ты ещё не знаешь.",en:"It’s the best advice of your life. You just don’t know it yet."},emo:"smug"}],next:null},ch1_open_b:{id:"ch1_open_b",lines:[{who:"kai",text:{ru:"Если встать под этим углом, школа выглядит как декорация к фильму про побег.",en:"From this angle, the school looks like a set for a movie about escaping."},emo:"smug"},{who:"mimi",text:{ru:"Побег отменяется. У нас выставка через две недели.",en:"Escape is cancelled. We have an exhibition in two weeks."},emo:"smile"}],next:null},ch1_open_c:{id:"ch1_open_c",lines:[{who:"kai",text:{ru:"Свет сегодня... неправильный. Слишком ровный.",en:"The light today is... wrong. Too even."},emo:"neutral"},{who:"mimi",text:{ru:"Свет всегда правильный. Это мы неправильные. Идём.",en:"The light is always right. We’re the wrong ones. Come on."},emo:"laugh"}],next:null},ch1_notice:{id:"ch1_notice",lines:[{who:"mimi",text:{ru:"Смотри. Весенний фестиваль, стенд, восемь кадров. Ты будешь снимать.",en:"Look. Spring festival, one stand, eight photos. You’re shooting them."},vo:"c1_notice_1"},{who:"kai",text:{ru:"Я? Я две недели ничего не снимал.",en:"Me? I haven’t shot anything in two weeks."},emo:"surprise"},{who:"mimi",text:{ru:"Значит, начнёшь с трёх. Не шедевров. Просто кадров. Двор, люди, свет — что угодно.",en:"Then start with three. Not masterpieces. Just frames. The yard, people, light — anything."},emo:"soft",vo:"c1_notice_2"},{who:"kai",text:{ru:"А если получится плохо?",en:"And if they come out bad?"},emo:"sad"},{who:"mimi",text:{ru:"Тогда будет плохо. Зато будет. Включай камеру, Кай.",en:"Then they’ll be bad. But they’ll exist. Turn the camera on, Kai."},emo:"smile",vo:"c1_notice_3"}],next:null},ch1_ball:{id:"ch1_ball",lines:[{who:"narr",text:{ru:"Мяч прилетает откуда-то с площадки и останавливается у моих ног. Как в кино. Только в кино за это отвечает сценарист.",en:"A ball flies in from the court and stops at my feet. Like in a movie. Except in movies, a writer is responsible for this."}},{who:"chips",text:{ru:"Прости! Это было не специально. Ну, почти.",en:"Sorry! That wasn’t on purpose. Well. Almost."},emo:"laugh",vo:"c1_ball_1"},{who:"chips",text:{ru:"Ты же фотограф? Я видел, как ты снимал доску. Можно вопрос?",en:"You’re the photographer, right? I saw you shooting the board. Can I ask something?"},emo:"smile"},{who:"chips",text:{ru:"Почему камера висит у тебя на шее, а не лежит в рюкзаке? Ты как будто готов. Но не снимаешь.",en:"Why is your camera around your neck instead of in your bag? You look ready. But you’re not shooting."},emo:"neutral",vo:"c1_ball_2"}],choices:[{text:{ru:"Вернуть мяч и уклониться от разговора",en:"Return the ball and dodge the conversation"},next:"ch1_ball_a",chips:2},{text:{ru:"Спросить, почему он так уверен в себе",en:"Ask why he’s so confident"},next:"ch1_ball_b",chips:6},{text:{ru:"Признаться, что боишься испортить кадр",en:"Admit you’re afraid of ruining the shot"},next:"ch1_ball_c",chips:8}]},ch1_ball_a:{id:"ch1_ball_a",lines:[{who:"kai",text:{ru:"Держи. Мне пора.",en:"Here. I should go."},emo:"shy"},{who:"chips",text:{ru:"Ладно. Только я всё равно побросаю. Может, попадёшь в кадр.",en:"Okay. I’ll keep shooting anyway. Maybe you’ll catch me in a frame."},emo:"smile"},{who:"kai",text:{ru:"...Попаду.",en:"...I will."},emo:"smile"}],next:"ch1_ball_end"},ch1_ball_b:{id:"ch1_ball_b",lines:[{who:"kai",text:{ru:"Ты всегда так уверенно подходишь к незнакомым людям?",en:"Do you always walk up to strangers this confidently?"},emo:"neutral"},{who:"chips",text:{ru:"Только к тем, кто стоит с камерой и делает вид, что не снимает. Такие обычно интересные.",en:"Only to the ones holding a camera and pretending not to shoot. Those are usually interesting."},emo:"smug",vo:"c1_ball_3"},{who:"kai",text:{ru:"Это не ответ.",en:"That’s not an answer."},emo:"smile"},{who:"chips",text:{ru:"Это был комплимент. Пойдём, проверим твою реакцию.",en:"It was a compliment. Come on, let’s test your reflexes."},emo:"laugh"}],next:"ch1_ball_end"},ch1_ball_c:{id:"ch1_ball_c",lines:[{who:"kai",text:{ru:"Я боюсь испортить кадр. Пока не нажимаю — он всё ещё может быть идеальным.",en:"I’m scared of ruining the shot. As long as I don’t press the button, it can still be perfect."},emo:"sad",vo:"c1_ball_4"},{who:"chips",text:{ru:"Ага. А пока не бросишь — промаха не будет. Знакомо.",en:"Right. And as long as you don’t shoot, you can’t miss. I know the feeling."},emo:"soft",vo:"c1_ball_5"},{who:"chips",text:{ru:"Только мяч всё равно надо когда-то бросать.",en:"But the ball has to be thrown eventually."},emo:"smile"}],next:"ch1_ball_end"},ch1_ball_end:{id:"ch1_ball_end",lines:[{who:"chips",text:{ru:"Я Чипс. Я с площадки. Пойдём, покажу тебе момент, который не позирует.",en:"I’m Chips. From the court. Come on, I’ll show you a moment that doesn’t pose."},emo:"smile"},{who:"kai",text:{ru:"Я Кай. И я... пойду.",en:"I’m Kai. And I’ll... come."},emo:"shy"}],next:null},ch1_after:{id:"ch1_after",lines:[{who:"chips",text:{ru:"У тебя неплохо выходит. Для человека, у которого в руках камера чаще, чем мяч.",en:"Not bad. For someone who holds a camera more often than a ball."},emo:"smile",vo:"c1_after_1"},{who:"kai",text:{ru:"Я просто смотрел, как ты бросаешь.",en:"I was just watching the way you shoot."},emo:"soft"},{who:"chips",text:{ru:"Вот. Вот это и есть твой кадр. Не предмет — момент.",en:"There. That’s your shot. Not the object — the moment."},emo:"neutral",vo:"c1_after_2"},{who:"kai",text:{ru:"Ты сейчас говоришь как преподаватель фотографии.",en:"You sound like a photography teacher right now."},emo:"smile"},{who:"chips",text:{ru:"А я говорил, что у меня пятёрка по искусству? Нет? Ну вот.",en:"Did I mention I get straight A’s in art? No? Well, now you know."},emo:"laugh"},{who:"narr",text:{ru:"Я поднимаю камеру. В видоискателе — закатный свет, сетка, мяч и человек, который не знает, что его снимают.",en:"I raise the camera. In the viewfinder: sunset light, the grid, a ball, and a person who doesn’t know he’s being photographed."},vo:"c1_after_3"},{who:"narr",text:{ru:"Первый кадр за две недели. Не идеальный. Но мой.",en:"The first shot in two weeks. Not perfect. But mine."},emo:"soft",vo:"c1_after_4"}],next:null},ch2_hall:{id:"ch2_hall",lines:[{who:"van",text:{ru:"Хан. Говорят, ты теперь фотографируешь спортсменов.",en:"Han. Word is you photograph athletes now."},emo:"smug",vo:"c2_hall_1"},{who:"kai",text:{ru:"Я фотографирую всё.",en:"I photograph everything."},emo:"neutral"},{who:"van",text:{ru:"Выставка — это конкурс. А конкурс — не про дружбу. Попадёшь в список — не удивляйся.",en:"The exhibition is a contest. And a contest isn’t about friendship. If you make the list, don’t be surprised."},emo:"angry",vo:"c2_hall_2"}],choices:[{text:{ru:"Спокойно ответить про свет, а не про имена",en:"Answer calmly — about light, not names"},next:"ch2_hall_a",chips:4},{text:{ru:"Ответить резко про неудачный ракурс",en:"Snap back about his bad angles"},next:"ch2_hall_b",mimi:2},{text:{ru:"Промолчать и уйти",en:"Say nothing and walk away"},next:"ch2_hall_c",chips:2}]},ch2_hall_a:{id:"ch2_hall_a",lines:[{who:"kai",text:{ru:"Я не выбираю людей по именам. Только по свету.",en:"I don’t choose people by name. Only by light."},emo:"neutral"},{who:"van",text:{ru:"Красиво сказал. Запиши это на стенд.",en:"Nicely said. Put that on the stand."},emo:"smug"},{who:"kai",text:{ru:"Запишу. И сниму, как ты это читаешь.",en:"I will. And I’ll photograph you reading it."},emo:"smile"},{who:"van",text:{ru:"...Ладно. Это было неплохо.",en:"...Fine. That wasn’t bad."},emo:"smile"}],next:null},ch2_hall_b:{id:"ch2_hall_b",lines:[{who:"kai",text:{ru:"А ты не боишься попасть на фото с неудачного ракурса?",en:"Aren’t you afraid of ending up in a photo from a bad angle?"},emo:"smug"},{who:"van",text:{ru:"Я не бываю с неудачного ракурса, Хан.",en:"I don’t have bad angles, Han."},emo:"angry"},{who:"kai",text:{ru:"Это мы ещё посмотрим.",en:"We’ll see about that."},emo:"smile"}],next:null},ch2_hall_c:{id:"ch2_hall_c",lines:[{who:"narr",text:{ru:"Я молчу. Иногда молчание — тоже выбор. Просто он плохо смотрится на выставке.",en:"I stay quiet. Sometimes silence is a choice too. It just doesn’t look good on an exhibition wall."},emo:"sad"},{who:"van",text:{ru:"Молчишь. Правильно.",en:"Quiet. Good."},emo:"smug"}],next:null},ch2_mimi:{id:"ch2_mimi",lines:[{who:"mimi",text:{ru:"Ты выглядишь как человек, которого только что переехали дверью.",en:"You look like someone who just got hit by a door."},emo:"smile"},{who:"kai",text:{ru:"Почти.",en:"Almost."},emo:"sad"},{who:"mimi",text:{ru:"Ван со всеми так. Он думает, что если громче — значит, прав.",en:"Van is like that with everyone. He thinks louder means right."},emo:"neutral"},{who:"mimi",text:{ru:"Стенд почти пустой. Мне нужно три кадра про школу. Не про спорт. Про жизнь.",en:"The stand is nearly empty. I need three photos about this school. Not about sport. About life."},vo:"c2_mimi_1"},{who:"kai",text:{ru:"Что это значит?",en:"What does that mean?"},emo:"neutral"},{who:"mimi",text:{ru:"Это значит: иди и смотри. Кто-то смеётся, кто-то ждёт, кто-то красиво стоит на свету. Сними это.",en:"It means: go and look. Someone’s laughing, someone’s waiting, someone looks beautiful in the light. Shoot that."},emo:"soft",vo:"c2_mimi_2"}],next:null},ch2_court:{id:"ch2_court",lines:[{who:"van",text:{ru:"Раз уж ты здесь. Пять бросков. Кто больше — тот и на постере.",en:"Since you’re here. Five shots. Whoever makes more gets the poster."},emo:"smug"},{who:"chips",text:{ru:"Ван. Он не играет.",en:"Van. He doesn’t play."},emo:"angry"},{who:"van",text:{ru:"Он снимает. Значит, смотрит. Пусть проверит, так ли это просто.",en:"He photographs. So he watches. Let him see if it’s that easy."},emo:"neutral"},{who:"chips",text:{ru:"Кай. Только если ты сам хочешь.",en:"Kai. Only if you want to."},emo:"soft"}],choices:[{text:{ru:"Выйти на площадку",en:"Step onto the court"},next:"ch2_court_a",chips:5},{text:{ru:"Сказать, что снимешь это лучше",en:"Say you’ll shoot it better than he plays it"},next:"ch2_court_b",chips:3},{text:{ru:"Отказаться и снимать",en:"Refuse and shoot instead"},next:"ch2_court_c",chips:6}]},ch2_court_a:{id:"ch2_court_a",lines:[{who:"kai",text:{ru:"Пять бросков. Но потом ты не будешь спорить, кто на постере.",en:"Five shots. But afterwards you won’t argue about who’s on the poster."},emo:"neutral"},{who:"van",text:{ru:"Посмотрим.",en:"We’ll see."},emo:"smug"},{who:"chips",text:{ru:"Кай. Держи локоть под мячом. И не думай — просто бросай.",en:"Kai. Keep your elbow under the ball. And don’t think — just shoot."},emo:"smile"}],next:null},ch2_court_b:{id:"ch2_court_b",lines:[{who:"kai",text:{ru:"Я сниму это так, что ты сам попросишь меня на постер.",en:"I’ll shoot this so well you’ll ask to be on the poster."},emo:"smug"},{who:"van",text:{ru:"Смело. Бросай.",en:"Bold. Shoot."},emo:"smile"}],next:null},ch2_court_c:{id:"ch2_court_c",lines:[{who:"kai",text:{ru:"Я лучше посмотрю.",en:"I’d rather watch."},emo:"neutral"},{who:"van",text:{ru:"Как всегда.",en:"Of course."},emo:"smug"},{who:"chips",text:{ru:"Ван. Хватит.",en:"Van. Enough."},emo:"angry"},{who:"kai",text:{ru:"Нет. Он прав. Я посмотрю — и сниму. Только это будет мой кадр, а не твой.",en:"No. He’s right. I’ll watch — and shoot. But it’ll be my frame, not yours."},emo:"neutral"}],next:null},ch2_after:{id:"ch2_after",lines:[{who:"van",text:{ru:"Ладно. Ты не безнадёжен. Не говори никому, что я это сказал.",en:"Fine. You’re not hopeless. Don’t tell anyone I said that."},emo:"smile",vo:"c2_after_1"},{who:"chips",text:{ru:"Я уже слышал.",en:"Already heard it."},emo:"laugh"},{who:"van",text:{ru:"Я в курсе, Джексон.",en:"I’m aware, Jackson."},emo:"angry"},{who:"mimi",text:{ru:"Стенд собран. Почти. Кай, выбери лучший кадр. Один.",en:"The stand is ready. Almost. Kai, pick the best photo. One."},emo:"smile"},{who:"kai",text:{ru:"Один?",en:"One?"},emo:"surprise"},{who:"mimi",text:{ru:"Один. Так всегда сложнее, чем восемь.",en:"One. It’s always harder than eight."},emo:"soft"}],next:null},ch3_roof:{id:"ch3_roof",lines:[{who:"narr",text:{ru:"Крыша. Закат. Чипс сидит на парапете так, будто это его личный балкон.",en:"The rooftop. Sunset. Chips sits on the parapet like it’s his private balcony."},vo:"c3_roof_1"},{who:"chips",text:{ru:"Ты пришёл. Я думал, ты будешь выбирать ракурс до ночи.",en:"You came. I thought you’d be choosing an angle until nightfall."},emo:"smile",vo:"c3_roof_2"},{who:"kai",text:{ru:"Я выбрал.",en:"I chose."},emo:"soft"},{who:"chips",text:{ru:"И?",en:"And?"},emo:"neutral"}],choices:[{text:{ru:"Показать снимок с закатом",en:"Show him the sunset photo"},next:"ch3_roof_a",chips:8},{text:{ru:"Сказать, что пока не готов",en:"Say you’re not ready yet"},next:"ch3_roof_b",chips:5},{text:{ru:"Спросить, зачем ему всё это",en:"Ask why any of this matters to him"},next:"ch3_roof_c",chips:6}]},ch3_roof_a:{id:"ch3_roof_a",lines:[{who:"chips",text:{ru:"Это... я? Тут я выгляжу как человек, который что-то понял.",en:"That’s... me? I look like someone who just figured something out."},emo:"surprise",vo:"c3_roof_3"},{who:"kai",text:{ru:"Ты тогда смеялся над своей же шуткой.",en:"You were laughing at your own joke."},emo:"smile"},{who:"chips",text:{ru:"Значит, я гений. Слушай, Кай. Можно я скажу одну вещь?",en:"Then I’m a genius. Hey, Kai. Can I say something?"},emo:"soft"}],next:"ch3_roof_talk"},ch3_roof_b:{id:"ch3_roof_b",lines:[{who:"chips",text:{ru:"Не готов — это нормально. Я вот до сих пор не готов признать, что проиграл Вану в девятом классе.",en:"Not ready is fine. I’m still not ready to admit I lost to Van in ninth grade."},emo:"laugh"},{who:"kai",text:{ru:"Ты не проиграл.",en:"You didn’t lose."},emo:"smile"},{who:"chips",text:{ru:"Вот сейчас ты сделал мне приятно. Опасно, знаешь.",en:"Now you’ve made me feel nice. Dangerous, you know."},emo:"shy"}],next:"ch3_roof_talk"},ch3_roof_c:{id:"ch3_roof_c",lines:[{who:"kai",text:{ru:"Зачем тебе всё это? Площадка, выставка, я.",en:"Why do you care about all this? The court, the exhibition, me."},emo:"sad"},{who:"chips",text:{ru:"Потому что с тобой не надо быть звездой команды. Можно просто стоять и смотреть на закат.",en:"Because with you I don’t have to be the team’s star. I can just stand here and watch the sunset."},emo:"soft",vo:"c3_roof_4"}],next:"ch3_roof_talk"},ch3_roof_talk:{id:"ch3_roof_talk",lines:[{who:"chips",text:{ru:"Все думают, что мне легко. Длинные волосы, мяч, улыбка. А я иногда стою здесь и думаю: а если я перестану быть удобным?",en:"Everyone thinks it’s easy for me. Long hair, the ball, the smile. Sometimes I stand up here and wonder: what if I stop being convenient?"},emo:"sad",vo:"c3_talk_1"},{who:"kai",text:{ru:"И что тогда?",en:"Then what?"},emo:"neutral"},{who:"chips",text:{ru:"Тогда, наверное, останусь я. Страшная штука, да?",en:"Then I guess I’m what’s left. Scary, huh?"},emo:"smile",vo:"c3_talk_2"},{who:"kai",text:{ru:"Очень.",en:"Very."},emo:"soft"},{who:"chips",text:{ru:"Ты поэтому не снимаешь? Боишься, что на фото будет не идеально?",en:"Is that why you don’t shoot? Afraid the photo won’t be perfect?"},emo:"neutral"},{who:"kai",text:{ru:"Боюсь, что на фото будет правда.",en:"I’m afraid the photo will be true."},emo:"sad",vo:"c3_talk_3"},{who:"chips",text:{ru:"Кай. Правда — это лучший свет. Покажи мне её.",en:"Kai. The truth is the best light. Show it to me."},emo:"soft",vo:"c3_talk_4"},{who:"narr",text:{ru:"Он смотрит на меня. И я впервые за три недели не думаю о композиции.",en:"He looks at me. And for the first time in three weeks, I’m not thinking about composition."},vo:"c3_talk_5"}],next:null},ch3_final:{id:"ch3_final",lines:[{who:"mimi",text:{ru:"Стенд готов. Мне нужен твой лучший кадр, Кай. Один.",en:"The stand is ready. I need your best photo, Kai. One."},emo:"smile"},{who:"kai",text:{ru:"Вот этот.",en:"This one."},emo:"soft"},{who:"mimi",text:{ru:"Ох. Это не про спорт.",en:"Oh. This isn’t about sport."},emo:"surprise",vo:"c3_final_1"},{who:"kai",text:{ru:"Нет. Это про то, что остаётся после.",en:"No. It’s about what stays after."},emo:"soft"},{who:"chips",text:{ru:"Это я? Мне идёт закат.",en:"That’s me? Sunset suits me."},emo:"laugh"},{who:"kai",text:{ru:"Тебе идёт всё.",en:"Everything suits you."},emo:"shy"},{who:"chips",text:{ru:"Так. Полегче. Меня теперь будут цитировать.",en:"Okay. Easy. People are going to quote me now."},emo:"shy"},{who:"narr",text:{ru:"Фестиваль открылся в пятницу. Восемь кадров. На самом большом — Чипс у парапета, за секунду до того, как он повернулся.",en:"The festival opened on Friday. Eight photos. The biggest one: Chips by the parapet, a second before he turned around."},vo:"c3_final_2"},{who:"narr",text:{ru:"Я не знал, что будет дальше. Впервые это не пугало.",en:"I didn’t know what would happen next. For the first time, that wasn’t scary."},emo:"soft",vo:"c3_final_3"}],next:null},amb_chips:{id:"amb_chips",lines:[{who:"chips",text:{ru:"Ты пришёл. Значит, день уже лучше.",en:"You showed up. So the day is already better."},emo:"smile"},{who:"kai",text:{ru:"Я просто мимо.",en:"I was just passing by."},emo:"shy"},{who:"chips",text:{ru:"Все так говорят. Никто не проходит мимо площадки случайно.",en:"Everyone says that. Nobody passes a court by accident."},emo:"smug"}],next:null},amb_mimi:{id:"amb_mimi",lines:[{who:"mimi",text:{ru:"Камера заряжена? Плёнка не бесконечная, а идеи — тем более.",en:"Camera charged? Film isn’t infinite, and neither are ideas."},emo:"smile"},{who:"kai",text:{ru:"У меня цифровая.",en:"Mine is digital."},emo:"smile"},{who:"mimi",text:{ru:"Тем более.",en:"Even more so."},emo:"laugh"}],next:null},amb_van:{id:"amb_van",lines:[{who:"van",text:{ru:"Хан. Ты не так плох. Не цитируй меня.",en:"Han. You’re not that bad. Don’t quote me."},emo:"smug"}],next:null},amb_noah:{id:"amb_noah",lines:[{who:"noah",text:{ru:"Если Ван бурчит — значит, ему нравится. Это его способ говорить «спасибо».",en:"If Van’s grumbling, he likes it. It’s his way of saying thank you."},emo:"smile"}],next:null},amb_bon:{id:"amb_bon",lines:[{who:"bon",text:{ru:"Ты друг Чипса? Он про тебя говорил. Плохо говорил. Шучу!",en:"Are you Chips’ friend? He talked about you. Badly. Kidding!"},emo:"laugh"},{who:"chips",text:{ru:"Бон. Мы обсуждали твои оценки.",en:"Bon. We discussed your grades."},emo:"angry"},{who:"bon",text:{ru:"Видишь? Он всегда такой скучный.",en:"See? He’s always this boring."},emo:"smug"}],next:null},amb_kali:{id:"amb_kali",lines:[{who:"kali",text:{ru:"Ты тот, из-за кого мой брат второй день улыбается в пустоту?",en:"You’re the one my brother’s been smiling at nothing about for two days?"},emo:"smug"},{who:"kali",text:{ru:"Не переживай. Просто я старшая — у меня обязанность его смущать.",en:"Relax. I’m the older sister — embarrassing him is my job."},emo:"laugh"}],next:null},amb_msjackson:{id:"amb_msjackson",lines:[{who:"msjackson",text:{ru:"Чипс, если друзья заходят — значит, всё правильно. Ешьте, а не сидите голодными.",en:"Chips, if friends come over, that’s the right thing. Eat, don’t sit around hungry."},emo:"smile"},{who:"msjackson",text:{ru:"И да, я знаю, что ты помыла посуду. Спасибо.",en:"And yes, I know you washed the dishes. Thank you."},emo:"soft"}],next:null},amb_maki:{id:"amb_maki",lines:[{who:"maki",text:{ru:"Кай, у тебя на столе опять двести фотографий одного и того же человека.",en:"Kai, there are two hundred photos of the same person on your desk again."},emo:"smug"},{who:"kai",text:{ru:"Это композиционно важно.",en:"It’s compositionally important."},emo:"shy"},{who:"maki",text:{ru:"Конечно. Принеси мне одну — я повешу на холодильник.",en:"Sure. Bring me one — I’ll put it on the fridge."},emo:"soft"}],next:null},amb_coach:{id:"amb_coach",lines:[{who:"coach",text:{ru:"Зал закрыт через час. Знаю, знаю — «ещё десять бросков».",en:"Gym closes in an hour. I know, I know — “ten more shots”."},emo:"smug"}],next:null},amb_student_a:{id:"amb_student_a",lines:[{who:"noah",text:{ru:"Нет, поехать на крышу нельзя. На крыше уже полтора фестиваля.",en:"No, we can’t add a trip to the roof. There are already one and a half festivals up there."},emo:"sad"}],next:null},amb_student_b:{id:"amb_student_b",lines:[{who:"dawn",text:{ru:"Газета выходит в пятницу. Сплетни принимаются в любое время.",en:"The paper comes out Friday. Gossip is accepted at any time."},emo:"smug"}],next:null},amb_student_c:{id:"amb_student_c",lines:[{who:"mimi",text:{ru:"Фонтан? Лучший свет в городе в четыре часа. Бери камеру.",en:"The fountain? Best light in town at four. Bring the camera."},emo:"smile"}],next:null},amb_dawn:{id:"amb_dawn",lines:[{who:"dawn",text:{ru:"А я говорила, что эта выставка изменит чью-то жизнь. Смотри, как вышло.",en:"I said this exhibition would change someone’s life. Look how it turned out."},emo:"smug"}],next:null}};function Lg(s){return Pg[s]??null}class Ig{constructor(t,e,i){this.ui=t,this.audio=e,this.hooks=i,this.active=!1,this.node=null,this.lineIndex=0,this.onDone=null,this.resolved=null,this.waitingChoice=!1}get currentSpeaker(){if(!this.active||!this.node)return null;const t=this.node.lines[this.lineIndex];return t?t.who:null}start(t,e){const i=Lg(t);if(!i){console.warn("Missing dialogue node",t),e?.();return}this.node=i,this.onDone=e??null,this.active=!0,this.lineIndex=0,this.waitingChoice=!1,this.ui.showDialogue(),this.showLine()}showLine(){if(!this.node)return;const t=this.node.lines[this.lineIndex];if(!t){this.afterLines();return}const e=Cg[t.who],i=t.who==="narr";this.ui.showLine(i?"":Qt(e.name),e.plate,Qt(t.text),void 0),this.hooks.onLineStart?.(t.who,t.emo,Qt(t.text));const n=rh();this.hooks.isVoiceEnabled()&&(this.audio.stopVoice(),t.vo&&this.audio.hasClip(n,t.vo)?this.audio.playClip(n,t.vo):this.audio.speak(Qt(t.text),n,{pitch:e.pitch,rate:e.rate}))}advance(){if(!(!this.active||!this.node||this.waitingChoice)){if(this.ui.isTyping()){this.ui.finishTyping();return}this.hooks.onLineEnd?.(),this.audio.stopVoice(),this.lineIndex++,this.lineIndex<this.node.lines.length?this.showLine():this.afterLines()}}afterLines(){const t=this.node;if(!t)return;if(t.choices&&t.choices.length){this.waitingChoice=!0,this.ui.showChoices(t.choices.map(i=>({label:Qt(i.text)})),i=>this.pickChoice(i));return}const e=t.next;if(e){this.start(e,this.onDone??void 0);return}this.finish()}pickChoice(t){const e=this.node;if(!e?.choices)return;const i=e.choices[t];this.waitingChoice=!1,this.hooks.onChoice?.(i),i.next?this.start(i.next,this.onDone??void 0):this.finish()}finish(){this.active=!1,this.node=null,this.ui.hideDialogue(),this.audio.stopVoice(),this.hooks.onLineEnd?.(),this.hooks.onDialogEnd?.();const t=this.onDone;this.onDone=null,t?.()}stop(){this.active&&(this.active=!1,this.node=null,this.ui.hideDialogue(),this.audio.stopVoice(),this.onDone=null)}get nodeId(){return this.node?.id??this.resolved?.id??null}}class Dg{constructor(t,e,i,n,o,a,r){this.rig=t,this.renderer=e,this.scene=i,this.ui=n,this.audio=o,this.hooks=a,this.playerVisible=r,this.active=!1,this.quest=null,this.subjects=[],this.views=[],this.raycaster=new Jd,this.v=new C,this.v2=new C,this.captureCooldown=0,this.questResolveBaseline=0}add(t){this.subjects.push(t)}find(t){return this.subjects.find(e=>e.id===t)}toggle(){this.active?this.exit():this.enter()}enter(){this.active||(this.active=!0,this.rig.mode="photo",this.rig.photoZoom=1.4,this.rig.camera.fov=58/this.rig.photoZoom,this.rig.camera.updateProjectionMatrix(),this.playerVisible(!1),this.ui.setPhotoMode(!0),this.ui.setPhotoInfo(nt("ui.photo_hint")),this.audio.whoosh(),this.updateInfo())}exit(){this.active&&(this.active=!1,this.rig.mode="follow",this.rig.camera.fov=58,this.rig.camera.updateProjectionMatrix(),this.playerVisible(!0),this.ui.setPhotoMode(!1),this.ui.updatePhotoTargets([]),this.audio.click())}startQuest(t,e,i,n){return new Promise(o=>{this.quest={need:t,minScore:e,targets:i,taken:0,best:0,title:n,resolve:(a,r)=>o({count:a,best:r})},this.questResolveBaseline=0,this.updateInfo()})}cancelQuest(){this.quest=null,this.updateInfo()}updateInfo(){if(this.active)if(this.quest){const t=this.quest;this.ui.setPhotoInfo(`${Qt(t.title)} · ${t.taken}/${t.need} · ≥${t.minScore}`)}else this.ui.setPhotoInfo(nt("ui.photo_hint"))}update(t,e){if(this.captureCooldown=Math.max(0,this.captureCooldown-t),!this.active)return;const i=this.rig.camera;i.updateMatrixWorld();const n=window.innerHeight,o=window.innerWidth,a=[];for(const r of this.subjects){if(r.isVisible&&!r.isVisible())continue;const c=this.evaluate(r,i,o,n);c.visible&&a.push(c.view)}a.sort((r,c)=>c.score-r.score),this.views=a.slice(0,3),this.ui.updatePhotoTargets(this.views.map(r=>({x:r.x,y:r.y,w:r.w,h:r.h,name:r.label,good:r.good})))}evaluate(t,e,i,n){const o=t.object.getWorldPosition(this.v),a=o.distanceTo(e.position),r=this.v2.copy(o).project(e);if(!(r.z>-1&&r.z<1&&Math.abs(r.x)<1.05&&Math.abs(r.y)<1.05))return{visible:!1,score:0,view:null};const l=new C().setFromMatrixColumn(e.matrixWorld,0).multiplyScalar(t.radius),h=o.clone().add(l).project(e),p=Math.abs(h.x-r.x)*i*.5,d=Math.abs(h.y-r.y)*n*.5,f=Math.max(p,d,6),g=r.x*.5+.5,_=-r.y*.5+.5,u=Math.hypot(r.x,r.y*1.15),m=Math.max(0,1-u*1.15),v=f/n;let S=0;v>.035&&(S+=Math.min(1,(v-.035)/.1)*12),v>.3&&(S-=(v-.3)*45),v<.02&&(S-=15);const M=Math.max(0,1-Math.abs(a-5.5)/22)*8;let T=46+m*34+S+M+(t.bonus??0);return T=Math.max(5,Math.min(100,Math.round(T))),{visible:!0,score:T,view:{id:t.id,label:Qt(t.label),score:T,x:g*i-f,y:_*n-f,w:f*2,h:f*2,good:T>=65}}}capture(){if(!this.active||this.captureCooldown>0)return!1;this.captureCooldown=.7,this.audio.shutter();let t=null;for(const _ of this.subjects){if(_.isVisible&&!_.isVisible())continue;const u=this.evaluate(_,this.rig.camera,window.innerWidth,window.innerHeight);u.visible&&(!t||u.score>t.score)&&(t={id:_.id,label:u.view.label,score:u.score})}let e=30,i="—";t&&(e=t.score,i=t.label),this.renderer.render(this.scene,this.rig.camera);const n=this.renderer.domElement,o=document.createElement("canvas"),a=480,r=360;o.width=a,o.height=r;const c=o.getContext("2d");let l=n.width,h=n.height,p=0,d=0;l/h>a/r?(l=h*(a/r),p=(n.width-l)/2):(h=l*(r/a),d=(n.height-h)/2),c.drawImage(n,p,d,l,h,0,0,a,r);const f=o.toDataURL("image/jpeg",.72);this.hooks.onPhoto(f,e,i),this.hooks.onFirstPhoto?.(),this.ui.showScore(e,i),e>=65?this.audio.chime():this.audio.click();const g=this.quest;if(g){const _=!g.targets||t&&g.targets.includes(t.id);if(_&&e>=g.minScore){if(g.taken++,g.best=Math.max(g.best,e),this.hooks.toast(`${Qt(g.title)}: ${g.taken}/${g.need}`),this.updateInfo(),g.taken>=g.need){const u=g;this.quest=null,this.updateInfo(),window.setTimeout(()=>u.resolve(u.taken,u.best),900)}}else t&&_&&this.hooks.toast(`${nt("ui.photo_score")}: ${e}/100 — ${nt("ui.photo_quest")} ${g.taken}/${g.need}`)}return!0}zoomBy(t){this.active&&this.rig.zoom(this.rig.photoZoom+t)}}const ac=9.8;class Ng{constructor(t,e,i,n,o,a){this.scene=t,this.player=e,this.ui=i,this.audio=n,this.input=o,this.hooks=a,this.active=!1,this.phase="idle",this.power=0,this.powerDir=1,this.charge=0,this.vel=new C,this.prevPos=new C,this.made=0,this.shots=0,this.shotIndex=0,this.totalShots=5,this.oppMade=0,this.oppShots=0,this.oppIndex=0,this.opponent=null,this.reboundWindow=0,this.resolveTimer=0,this.rimCenter=new C(13,3.05,-3.6),this.boardZ=-3.75,this.boardDir=1,this.spot=new C(13,0,2.6),this.resolvePromise=null,this.practice=!1,this.lastShotMade=!1,this.streak=0,this.ballHome=new C,this.heldPos=new C,this.held=!0;const r=new qe({map:j0(),roughness:.75,metalness:.02});this.ball=new I(new re(.12,20,16),r),this.ball.castShadow=!0,this.ball.visible=!1,this.scene.add(this.ball)}setRim(t,e,i){this.rimCenter.copy(t),this.boardZ=e,this.spot.copy(i),this.boardDir=1}start(t,e,i=!1){return this.active=!0,this.practice=i,this.totalShots=t,this.shotIndex=0,this.made=0,this.shots=0,this.oppMade=0,this.oppShots=e??0,this.oppIndex=0,this.opponent=e,this.held=!0,this.ball.visible=!0,this.phase="aim",this.hooks.setLocked(!0),this.ui.showBallHud(!0),this.ui.setBallMeter(0,!1),this.ui.setBallScore(0,this.totalShots),this.ui.showBanner(nt("ui.ball_start"),1700),this.audio.cheer(),this.updateHeldBall(),new Promise(n=>{this.resolvePromise=n})}stop(){this.active=!1,this.phase="idle",this.ball.visible=!1,this.ui.showBallHud(!1),this.hooks.setLocked(!1),this.resolvePromise=null}updateHeldBall(){const t=new C(Math.sin(this.player.yaw),0,Math.cos(this.player.yaw));this.heldPos.copy(this.player.pos).add(new C(0,1.15,0)).add(t.multiplyScalar(.28)),this.heldPos.x+=Math.cos(this.player.yaw)*.16,this.heldPos.z-=Math.sin(this.player.yaw)*.16,this.ball.position.copy(this.heldPos)}handleInput(t){if(!this.active)return;const e=this.input.shootHeld;this.phase==="aim"?e&&(this.phase="charge",this.power=0,this.powerDir=1,this.audio.click(),this.player.character.shootPose=.6):this.phase==="charge"?(this.charge+=t,this.power+=this.powerDir*t*1.15,this.power>=1&&(this.power=1,this.powerDir=-1),this.power<=0&&(this.power=0,this.powerDir=1),this.ui.setBallMeter(this.power,!0),this.player.character.shootPose=Math.min(1,.5+this.power*.6),(!e||this.charge>4)&&this.shoot(this.power)):(this.phase==="flight"||this.phase==="resolve"||this.phase==="opponent")&&this.reboundWindow>0&&(this.input.consume("interact")||this.input.consume("shoot")||e)&&(this.reboundWindow=0,this.hooks.onRebound(),this.ui.flashRebound(),this.audio.cheer())}shoot(t){this.phase="flight",this.held=!1,this.player.character.shootPose=0;const e=.6,i=.88;let n=0;t<e?n=(e-t)/e:t>i&&(n=(t-i)/(1-i));const o=Math.max(0,1-n),a=this.heldPos.clone(),r=this.rimCenter.clone(),c=r.x-a.x,l=r.z-a.z;r.y-a.y;const p=1.05+Math.hypot(c,l)*.045,d=new C(l,0,-c).normalize(),f=(1-o)*1.4+.03,g=(Math.random()*2-1)*f,_=(Math.random()*2-1)*f*.8,u=r.clone().add(d.multiplyScalar(g)).add(new C(c,0,l).normalize().multiplyScalar(_)),m=(u.x-a.x)/p,v=(u.z-a.z)/p,S=(u.y-a.y+.5*ac*p*p)/p;this.vel.set(m,S,v),this.ball.position.copy(a),this.prevPos.copy(a),this.shots++,this.shotIndex++,this.ui.setBallScore(this.made,Math.max(this.totalShots,this.shotIndex)),this.audio.whoosh(),this.resolveTimer=0,this.lastShotMade=!1,this.hooks.onShotComplete(),this.ui.setBallMeter(0,!1)}score(){this.made++,this.lastShotMade=!0,this.streak++,this.ui.setBallScore(this.made,Math.max(this.totalShots,this.shotIndex)),this.ui.flashRebound("SWISH!"),this.audio.swish(),window.setTimeout(()=>this.audio.cheer(),120),this.phase="resolve",this.resolveTimer=1.2}miss(t){this.streak=0,t==="ground"&&this.audio.ballBounce(),this.phase="resolve",this.resolveTimer=1,this.made}update(t){if(this.active){if(this.phase==="aim"||this.phase==="charge"){this.updateHeldBall(),this.ball.rotation.y+=t*2;return}if(this.phase==="flight"){this.prevPos.copy(this.ball.position),this.vel.y-=ac*t,this.ball.position.addScaledVector(this.vel,t),this.ball.rotation.x-=t*6,this.ball.rotation.z-=t*2;const e=this.ball.position,i=this.rimCenter.y,n=Math.hypot(e.x-this.rimCenter.x,e.z-this.rimCenter.z);if(this.prevPos.y>i&&e.y<=i&&this.vel.y<0&&n<.21){this.score();return}if(Math.abs(e.y-i)<.09&&n>.2&&n<.33){const o=(e.x-this.rimCenter.x)/(n||1),a=(e.z-this.rimCenter.z)/(n||1);this.vel.x=o*1.5+(Math.random()-.5)*.7,this.vel.z=a*1.5+(Math.random()-.5)*.7,this.vel.y=Math.abs(this.vel.y)*.35+.9,this.audio.rim(),this.reboundWindow=1.1,this.ui.flashRebound()}this.prevPos.z>this.boardZ&&e.z<=this.boardZ&&Math.abs(e.x-this.rimCenter.x)<.95&&e.y>2.7&&e.y<4&&(e.z=this.boardZ+.06,this.vel.z=Math.abs(this.vel.z)*.55,this.vel.x*=.7,this.vel.y*=.6,this.audio.backboard(),this.reboundWindow=1.1),this.reboundWindow>0&&(this.reboundWindow-=t),e.y<=.12&&(e.y=.12,Math.abs(this.vel.y)>1.2?(this.vel.y=Math.abs(this.vel.y)*.5,this.vel.x*=.6,this.vel.z*=.6,this.audio.ballBounce()):this.miss("ground")),(e.x<2||e.x>25||e.z<-12||e.z>22)&&this.miss("out"),this.ball.position.y>40&&this.miss("out");return}if(this.phase==="resolve"){this.resolveTimer-=t,this.resolveTimer<=0&&(this.shotIndex<this.totalShots?(this.phase="aim",this.held=!0,this.updateHeldBall(),this.player.character.shootPose=0):this.opponent!==null?this.startOpponent():this.finish());return}if(this.phase==="opponent"&&(this.resolveTimer-=t,this.resolveTimer<=0))if(this.oppIndex<this.oppShots){this.oppIndex++;const e=Math.random()<.62;e&&this.oppMade++,this.ui.setBallScore(this.made,this.totalShots,`VAN: ${this.oppMade}/${this.oppShots}`),this.audio.ballBounce(),e&&window.setTimeout(()=>this.audio.swish(),180),this.resolveTimer=.85}else this.finish()}}startOpponent(){this.phase="opponent",this.oppIndex=0,this.resolveTimer=.5;const t=this.hooks.getVan?.()??null;t&&(t.shootPose=.8),this.ui.showBanner(`${nt("ui.ball_turn")} · VAN`,1400)}finish(){this.phase="done",this.active=!1,this.ui.showBallHud(!1),this.hooks.setLocked(!1);const t=this.hooks.getVan?.()??null;t&&(t.shootPose=0),this.player.character.shootPose=0,this.ball.visible=!1;const e={made:this.made,shots:this.totalShots,oppMade:this.oppMade};this.hooks.onFinish(e);const i=this.resolvePromise;this.resolvePromise=null,i?.(e)}reset(){this.stop()}}const Eo="rebound.save.v1",lh={lang:"ru",voice:!0,voVolume:.9,music:.45,sfx:.7,quality:"high",sensitivity:1,subtitles:!0,invertY:!1,playerName:""};function ch(){return{chapter:0,step:0,flags:{},notes:[],achievements:[],stats:{shots:0,made:0,rebounds:0,photos:0,bondChips:0,bondMimi:0,playSeconds:0},photos:[],seenTitles:[],finished:!1}}function Ug(s={}){return{version:1,settings:{...lh,...s},progress:ch(),savedAt:Date.now()}}let fs=null;function Fg(){if(fs)return fs;try{const s=localStorage.getItem(Eo);if(!s)return null;const t=JSON.parse(s);if(!t||typeof t!="object"||!t.progress)return null;t.settings={...lh,...t.settings||{}};const e=t.progress;return e.stats={...ch().stats,...e.stats||{}},e.notes||(e.notes=[]),e.achievements||(e.achievements=[]),e.photos||(e.photos=[]),e.flags||(e.flags={}),e.seenTitles||(e.seenTitles=[]),fs=t,t}catch{return null}}function kg(s){fs=s,s.savedAt=Date.now();try{s.progress.photos.length>12&&(s.progress.photos=s.progress.photos.slice(-12)),localStorage.setItem(Eo,JSON.stringify(s))}catch{try{s.progress.photos=s.progress.photos.slice(-4),localStorage.setItem(Eo,JSON.stringify(s))}catch{}}}function rc(){fs=null;try{localStorage.removeItem(Eo)}catch{}}const Og=new C(-6.2,0,-27.8),Bg=new C(13,0,1.2);async function zg(s,t){const e=ri[s]??ri[0];t.mood(e.mood),s===0?await Gg(t):s===1?await Hg(t):await Vg(t)}async function Gg(s){s.npc("mimi",{x:-1.8,z:23.2,visible:!0,emo:"smile",facePlayer:!0}),s.npc("chips",{visible:!1}),s.npc("van",{visible:!1}),s.npc("noah",{x:8.5,z:12.5,visible:!0,facePlayer:!1}),s.npc("dawn",{x:-8.6,z:-25.4,visible:!0,facePlayer:!1}),s.npc("noah",{x:7.5,z:13.4,visible:!0}),await s.teleport("yard",0,0,25,Math.PI),await s.card(1,ri[0].title,ri[0].subtitle),await s.dialog("ch1_open"),await s.objective({ru:"Подойди к доске объявлений",en:"Go to the notice board"},{ru:"Мими ждёт у входа в школу",en:"Mimi is waiting by the school entrance"},Og,2.6),s.npc("mimi",{x:-4.4,z:-26.2,emo:"smile"}),await s.dialog("ch1_notice"),await s.photo(3,55,["mimi","notice","tree","sign","fountain","gate","school","hoop1"],{ru:"Фотоохота: три кадра",en:"Photo hunt: three frames"}),s.toast({ru:"Мими: «Уже лучше. Теперь — люди»",en:"Mimi: “Better. Now shoot people.”"}),await s.teleport("yard",13.2,0,4.2,Math.PI),s.npc("chips",{x:13,z:.6,visible:!0,emo:"smile",facePlayer:!0}),await s.dialog("ch1_ball"),await s.basket(3,null,!1),await s.dialog("ch1_after"),s.flag("ch1_done",!0),s.bond("chips",6),await s.ending(0)}async function Hg(s){s.npc("chips",{x:12.4,z:2.2,visible:!0,emo:"neutral",facePlayer:!1}),s.npc("mimi",{x:-104.6,z:-36.2,visible:!0,emo:"smile",facePlayer:!1}),s.npc("van",{x:-101.6,z:-33.4,visible:!0,emo:"angry",facePlayer:!0}),s.npc("noah",{x:8.5,z:12.5,visible:!0}),s.npc("dawn",{x:-8.6,z:-25.4,visible:!0}),await s.teleport("hall",-100,0,-34.4,Math.PI),await s.card(2,ri[1].title,ri[1].subtitle),await s.dialog("ch2_hall"),await s.objective({ru:"Зайди в фотоклуб",en:"Visit the photo club"},{ru:"Кабинет 204 — дверь в холле слева",en:"Room 204 — the door on the left of the hall"},new C(-107.2,0,-36.4),2),s.npc("mimi",{x:-201.4,z:-37,visible:!0,emo:"smile",facePlayer:!0}),await s.teleport("studio",-200,0,-33.4,Math.PI),await s.dialog("ch2_mimi"),await s.teleport("hall",-104.5,0,-36.4,Math.PI/2),await s.objective({ru:"Выйди во двор",en:"Go back outside"},{ru:"Через главный вход",en:"Through the main entrance"},new C(-100,0,-32.2),1.9),s.npc("mimi",{x:2.4,z:-22,visible:!0,emo:"smile",facePlayer:!1}),await s.teleport("yard",0,0,-25.5,Math.PI),await s.objective({ru:"Сними школу",en:"Photograph the school"},{ru:"Три кадра про жизнь, а не про спорт",en:"Three frames about life, not sport"},new C(2,0,-14),6),await s.photo(3,58,["chips","mimi","tree","hoop2","hoop1","fountain","notice","school","gate"],{ru:"Живые кадры: три",en:"Living frames: three"}),await s.objective({ru:"Подойди к площадке",en:"Head to the court"},{ru:"Ван ждёт. И Чипс тоже",en:"Van is waiting. So is Chips"},Bg,4.5),s.npc("van",{x:12,z:.4,visible:!0,emo:"smug",facePlayer:!0}),s.npc("chips",{x:14.4,z:2.2,visible:!0,emo:"smile",facePlayer:!0}),await s.dialog("ch2_court");const t=await s.basket(5,5,!1);s.flag("ch2_score",`${t.made}/${t.shots}`),t.made>t.oppMade?(s.flag("beat_van",!0),s.bond("chips",6)):s.bond("chips",3),s.npc("van",{x:15.2,z:1.2,emo:t.made>t.oppMade?"surprise":"smug",facePlayer:!0}),await s.dialog("ch2_after"),s.flag("ch2_done",!0),await s.ending(1)}async function Vg(s){s.mood("sunset"),s.npc("chips",{x:120.2,y:13,z:-4.4,visible:!0,emo:"soft",facePlayer:!0}),s.npc("mimi",{visible:!1}),s.npc("van",{visible:!1}),s.npc("noah",{visible:!1}),s.npc("dawn",{visible:!1}),await s.teleport("roof",120,13,3.6,Math.PI),await s.card(3,ri[2].title,ri[2].subtitle),await s.dialog("ch3_roof"),await s.objective({ru:"Сними Чипса на закате",en:"Photograph Chips at sunset"},{ru:"Один кадр. Лучший",en:"One frame. The best one"},new C(120.2,13,-3.2),2.6),await s.photo(1,65,["chips"],{ru:"Кадр для стенда",en:"The stand photo"}),s.npc("mimi",{x:117.4,y:13,z:.6,visible:!0,emo:"smile",facePlayer:!0}),await s.dialog("ch3_final"),s.flag("ch3_done",!0),await s.ending(2)}let Wg=s=>new Y0(s);function Xg(s){return Wg(s)}const qg="v4.1 · Пархуан · 2025-12-19",ao="v4";class Yg{constructor(){this.scene=new Ed,this.audio=new wg,this.npcs=new Map,this.mode="boot",this.markerPos=new C,this.objective=null,this.noteMeshes=[],this.interactTarget=null,this.clock=new Qd,this.menuAngle=0,this.paused=!1,this.currentPartner=null,this.playSeconds=0,this.saveTimer=0,this.chapterToken=0,this.endedChapters=new Set,this.installPrompt=null,this.loop=()=>{requestAnimationFrame(this.loop);const r=Math.min(.05,this.clock.getDelta());try{this.tick(r),this.renderer.render(this.scene,this.rig.camera)}catch(c){const l=window.__showGameError;l?l(c):console.error(c)}},this.lookVec=new ut,this.interactCooldown=0,this.cutTimer=0,this.journalFromPlay=!1,this.partnerSet=null,this.save=Fg()??Ug(),sc(this.save.settings.lang),this.renderer=Xg({antialias:this.save.settings.quality!=="low",powerPreference:"high-performance",preserveDrawingBuffer:!0});const t=this.save.settings.quality==="low"?1:this.save.settings.quality==="ultra"?2:1.6;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t)),this.renderer.setSize(window.innerWidth,window.innerHeight);const e=this.renderer.getDrawingBufferSize?.(new ut);jl(e?.x||window.innerWidth,e?.y||window.innerHeight),this.renderer.outputColorSpace=Re,this.renderer.toneMapping=hr,this.renderer.toneMappingExposure=1.04,this.renderer.shadowMap.enabled=this.save.settings.quality!=="low",this.renderer.shadowMap.type=this.save.settings.quality==="ultra"?zn:ls,$0(this.renderer.capabilities.getMaxAnisotropy()),document.getElementById("app").appendChild(this.renderer.domElement),this.rig=new bg(window.innerWidth/window.innerHeight),this.input=new yg(this.renderer.domElement),this.ui=new Ag(document.getElementById("ui")),this.ui.isTouch=this.input.touchMode,this.audio.setVolumes({music:this.save.settings.music,sfx:this.save.settings.sfx,vo:this.save.settings.voVolume}),this.audio.setMusicEnabled(this.save.settings.music>.01),this.world=new ag(this.save.settings.quality),this.world.scene=this.scene,this.scene.add(this.world.root),this.scene.fog=null,this.rig.colliders=this.world.colliders,this.playerChar=this.makeCharacter("kai"),this.player=new Mg(this.playerChar),this.scene.add(this.playerChar.group),this.player.onFootstep=()=>this.audio.footstep(),this.createNpcs(),this.marker=new qt;const n=new I(new vn(.62,.78,32),new se({color:3724994,transparent:!0,opacity:.85,side:Ie,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.y=.06;const o=new I(new Cr(.16),new se({color:16764779}));o.position.y=1.9,o.name="gem";const a=new I(new Lt(.5,.7,2.2,20,1,!0),new se({color:16764779,transparent:!0,opacity:.09,side:Ie,depthWrite:!1}));a.position.y=1.1,this.marker.add(n,o,a),this.marker.visible=!1,this.scene.add(this.marker),this.dialogue=new Ig(this.ui,this.audio,{isVoiceEnabled:()=>this.save.settings.voice,onLineStart:(r,c,l)=>{this.onLineStart(r,c,l)},onLineEnd:()=>this.onLineEnd(),onChoice:r=>{r.chips&&this.addBond("chips",r.chips),r.mimi&&this.addBond("mimi",r.mimi),r.flag&&(this.save.progress.flags[r.flag]=!0),r.note&&this.collectNote(r.note,!1),r.toast&&this.ui.toast(Qt(r.toast)),this.persist()},onDialogEnd:()=>{this.player.locked=!1,this.ui.letterbox(!1),this.currentPartner=null,this.partnerSet=null,this.interactCooldown=.45,this.rig.follow(),this.syncLock()}}),this.photo=new Dg(this.rig,this.renderer,this.scene,this.ui,this.audio,{isVoiceEnabled:()=>this.save.settings.voice,toast:r=>this.ui.toast(r),onFirstPhoto:()=>this.unlock("first_photo"),onPhoto:(r,c,l)=>{const h=this.save.progress;h.photos.push({id:"p"+Date.now(),url:r,score:c,subject:l,chapter:h.chapter+1}),h.stats.photos++,this.ui.setJournalBadge(h.notes.length),c>=90&&this.unlock("perfect_shot"),h.photos.length>=8&&this.unlock("gallery_8"),this.persist()}},r=>{this.playerChar.group.visible=r}),this.basket=new Ng(this.scene,this.player,this.ui,this.audio,this.input,{onShotComplete:()=>{this.save.progress.stats.shots=(this.save.progress.stats.shots||0)+1},onRebound:()=>{this.save.progress.stats.rebounds++,this.save.progress.stats.rebounds>=5&&this.unlock("rebound_master"),this.persist()},toast:r=>{r&&this.ui.toast(r)},setLocked:r=>{r||this.input.setShootHeld(!1),this.player.locked=r,this.syncLock(),this.ui.setInteractLabel(nt(r?"ui.touch_shoot":"ui.interact"))},getVan:()=>this.npcs.get("van")?.char??null,onFinish:r=>{this.save.progress.stats.made+=r.made,r.made>=3&&this.unlock("hoop_3"),this.persist()}}),this.registerSubjects(),this.registerNotes(),this.bindUi(),this.bindInstall(),this.input.attachStick(this.ui.stickElements().zone,this.ui.stickElements().knob),window.addEventListener("resize",()=>this.onResize()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.audio.stopVoice()})}async boot(){const t=document.getElementById("bootFill"),e=document.getElementById("bootStatus"),i=(a,r)=>{t&&(t.style.width=`${Math.round(a*100)}%`),e&&(e.textContent=r)};i(.12,nt("ui.loading")),await this.nextFrame(),i(.35,nt("ui.loading")),await this.nextFrame(),await this.audio.loadManifest(),i(.62,nt("ui.loading")),await this.nextFrame(),this.renderer.compile(this.scene,this.rig.camera),i(.86,nt("ui.loading")),await this.nextFrame(),this.ui.setBond(this.save.progress.stats.bondChips,this.save.progress.stats.bondMimi),this.ui.setJournalBadge(this.save.progress.notes.length),this.applySettings(),this.showMenu();let n=null;try{n=sessionStorage.getItem("rebound.start"),n!==null&&sessionStorage.removeItem("rebound.start")}catch{}n!==null&&window.setTimeout(()=>{this.startChapter(Number(n)||0,!0)},400),this.showBuildChip(),i(1,"OK"),await new Promise(a=>window.setTimeout(a,320));const o=document.getElementById("boot");o&&(o.classList.add("gone"),window.setTimeout(()=>o.remove(),800)),this.clock.start(),this.loop()}showBuildChip(){if(document.getElementById("build-chip"))return;const t=document.createElement("div");t.id="build-chip",t.textContent=qg,t.style.cssText="position:fixed;right:10px;bottom:8px;z-index:9999;font:600 10px/1 ui-monospace,monospace;color:rgba(255,255,255,.55);background:rgba(8,12,20,.45);padding:5px 8px;border-radius:8px;pointer-events:none;letter-spacing:.04em",document.body.appendChild(t)}nextFrame(){return new Promise(t=>requestAnimationFrame(()=>t()))}makeCharacter(t){const e=ic[t]??ic.kai,i=new xg(e),n=i.shadow.material;return n.map=eg(),n.needsUpdate=!0,i}createNpcs(){const t=[{id:"chips",ambient:"amb_chips",pos:[13,0,1.5]},{id:"mimi",ambient:"amb_mimi",pos:[-4.4,0,-26.2]},{id:"van",ambient:"amb_van",pos:[15,0,3]},{id:"noah",ambient:"amb_noah",pos:[8.5,0,12.5]},{id:"dawn",ambient:"amb_dawn",pos:[-8.6,0,-25.4]},{id:"msjackson",ambient:"amb_msjackson",pos:[be.chips.x+5.2,0,be.chips.z+3]},{id:"kali",ambient:"amb_kali",pos:[be.chips.x+3.4,0,be.chips.z-1.8]},{id:"bon",ambient:"amb_bon",pos:[be.chips.x-3.6,0,be.chips.z+2.4]},{id:"maki",ambient:"amb_maki",pos:[be.kai.x-3.2,0,be.kai.z+2.6]},{id:"coach",ambient:"amb_coach",pos:[be.gym.x+5.4,0,be.gym.z+4.4]},{id:"studentA",ambient:"amb_student_a",pos:[Mi.x-13.2,0,20]},{id:"studentB",ambient:"amb_student_b",pos:[Mi.x+13.2,0,-14]},{id:"studentC",ambient:"amb_student_c",pos:[Mi.x+66,0,112]}];for(const e of t){const i=this.makeCharacter(e.id);i.group.position.set(...e.pos),i.group.rotation.y=Math.PI,this.scene.add(i.group),this.npcs.set(e.id,{id:e.id,char:i,ambient:e.ambient,home:new C(...e.pos),defaultHome:new C(...e.pos),visible:!0,facePlayer:!0})}}registerSubjects(){const t=(i,n,o,a,r,c=0,l)=>{this.photo.add({id:i,label:{ru:n,en:o},object:a,radius:r,bonus:c,isVisible:l})},e=i=>this.npcs.get(i).char.group;t("chips","Чипс","Chips",e("chips"),.95,6,()=>this.npcs.get("chips").char.group.visible),t("mimi","Мими","Mimi",e("mimi"),.9,6,()=>this.npcs.get("mimi").char.group.visible),t("van","Ван","Van",e("van"),.95,4,()=>this.npcs.get("van").char.group.visible),t("noah","Ноа","Noah",e("noah"),.95,2,()=>this.npcs.get("noah").char.group.visible),t("dawn","Дон","Dawn",e("dawn"),.9,2,()=>this.npcs.get("dawn").char.group.visible),t("sign","Вывеска школы","School sign",this.world.landmarks.sign,4.4,0),t("notice","Доска объявлений","Notice board",this.world.landmarks.notice,1.4,2),t("tree","Сакура","Cherry tree",this.world.landmarks.tree0,1.9,3),t("hoop1","Кольцо","Hoop",this.world.landmarks.hoop1,1.7,3),t("hoop2","Кольцо","Hoop",this.world.landmarks.hoop2,1.7,3),t("fountain","Фонтан","Fountain",this.world.landmarks.fountain,2.1,2),t("gate","Ворота","Gate",this.world.landmarks.gate,1.7,1),t("school","Школа","School",this.world.landmarks.school,12,0),t("cafe","Кафе «Пархуан»","Pahruan café",this.world.landmarks.sign_cafe,3.4,3),t("cityFountain","Фонтан","Fountain",this.world.landmarks.cityFountain,3,3),t("sign_arcade","Вывеска аркады","Arcade sign",this.world.landmarks.sign_arcade,3,2)}registerNotes(){for(const t of oo){if(this.save.progress.notes.includes(t.id))continue;const e=new qt,i=new I(new $t(.34,.44),new se({map:ig(),side:Ie,transparent:!0}));i.position.y=1.15;const n=new I(new re(.34,12,10),new se({color:16770728,transparent:!0,opacity:.16,depthWrite:!1}));n.position.y=1.15,e.add(i,n),e.position.set(t.where.x,t.where.y??0,t.where.z),e.userData.noteId=t.id,e.userData.area=t.where.area,this.scene.add(e),this.noteMeshes.push({id:t.id,mesh:e})}}bindUi(){this.ui.onInteract=()=>this.pressInteract(),this.ui.onJump=()=>this.input.trigger("jump"),this.ui.onPhotoToggle=()=>this.togglePhoto(),this.ui.setTouchVisible(this.input.touchMode),this.ui.onShutter=()=>this.photo.capture(),this.ui.onMenu=()=>this.togglePause(),this.ui.onJournal=()=>this.openJournal(),this.ui.onDialogClick=()=>this.dialogue.advance(),this.ui.onScreenAction=(a,r)=>this.onScreenAction(a,r),this.ui.getMenuData=()=>this.menuData(),this.ui.onShoot=()=>this.input.setShootHeld(!0);const t=this.renderer.domElement;let e=0,i=0,n=0;t.addEventListener("pointerdown",a=>{e=a.clientX??0,i=a.clientY??0,n=performance.now()}),t.addEventListener("pointerup",a=>{if(!(a.button!==void 0&&a.button!==0||Math.hypot((a.clientX??0)-e,(a.clientY??0)-i)>8||performance.now()-n>420)&&!(this.mode!=="play"||this.paused)){if(this.photo.active){this.photo.capture();return}if(this.dialogue.active){this.ui.onDialogClick?.();return}this.interactCooldown<=0&&this.interactTarget?.()}});const o=document.getElementById("ui");o&&(o.addEventListener("pointerdown",a=>{a.target.id==="btn-interact"&&this.basket.active&&this.input.setShootHeld(!0)}),o.addEventListener("pointerup",()=>{this.basket.active&&this.input.setShootHeld(!1)}))}bindInstall(){window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),this.installPrompt=t}),window.addEventListener("appinstalled",()=>{this.installPrompt=null,this.ui.toast(nt("ui.installed"))})}showMenu(){this.mode="menu",this.paused=!1,this.input.releaseAll(),this.ui.setTouchVisible(!1),this.audio.startMusic("menu"),this.world.setMood("day"),this.player.setPosition(0,0,22),this.player.area="yard",this.player.faceYaw(Math.PI),this.player.locked=!0,this.rig.yaw=0,this.rig.pitch=.12,this.rig.setTargetDistance(4.4);for(const t of this.npcs.values())t.char.group.visible=!0,t.char.group.position.copy(t.defaultHome??t.home),t.home.copy(t.char.group.position),t.char.group.rotation.y=Math.PI,t.char.setEmotion("neutral");this.ui.clear(),this.ui.openScreen("main"),this.ui.setBond(this.save.progress.stats.bondChips,this.save.progress.stats.bondMimi),this.menuAngle=this.rig.yaw}menuData(){const t=this.save.progress,e=this.save.settings,i=n=>!!t.flags[`ch${n+1}_done`];return{settings:e,progress:t,chapters:ri.map((n,o)=>({index:o,title:Qt(n.title),subtitle:Qt(n.subtitle),unlocked:o<=t.chapter||t.finished||i(o),done:i(o)})),notes:oo.filter(n=>t.notes.includes(n.id)).map(n=>({title:Qt(n.title),desc:Qt(n.text)})),people:Rg.map(n=>({name:Qt(n.name),role:Qt(n.role),desc:Qt(n.desc),bond:n.id==="chips"?t.stats.bondChips:n.id==="mimi"?t.stats.bondMimi:void 0})),achievements:oc.map(n=>({title:Qt(n.title),desc:Qt(n.desc),unlocked:t.achievements.includes(n.id)})),installed:window.matchMedia("(display-mode: standalone)").matches,canContinue:t.chapter>0||t.finished||!!t.flags.ch1_done||t.stats.playSeconds>30}}onScreenAction(t,e){switch(this.audio.click(),t){case"newgame":this.newGame();break;case"continue":this.continueGame();break;case"chapter":this.startChapter(Number(e??0));break;case"free":this.startFreeRoam();break;case"resume":this.paused=!1,this.ui.closeScreen();break;case"back":this.paused&&this.journalFromPlay?(this.journalFromPlay=!1,this.paused=!1,this.ui.closeScreen()):this.paused?this.ui.openScreen("pause"):this.ui.openScreen(this.mode==="menu"?"main":"pause");break;case"menu":this.saveGame(),this.showMenu();break;case"restart":this.ui.closeScreen(),this.startChapter(this.save.progress.chapter);break;case"set-lang":this.save.settings.lang=e??"ru",sc(this.save.settings.lang),this.applySettings(),this.persist(),this.ui.openScreen(this.mode==="menu"?"main":"pause"),this.ui.openScreen("settings");break;case"toggle-voice":this.save.settings.voice=!this.save.settings.voice,this.save.settings.voice||this.audio.stopVoice(),this.persist(),this.ui.openScreen("settings");break;case"toggle-subs":this.save.settings.subtitles=!this.save.settings.subtitles,this.persist(),this.ui.openScreen("settings");break;case"set-voVolume":this.save.settings.voVolume=Number(e??.9),this.audio.setVolumes({music:this.save.settings.music,sfx:this.save.settings.sfx,vo:this.save.settings.voVolume}),this.persist();break;case"set-music":this.save.settings.music=Number(e??.5),this.audio.setVolumes({music:this.save.settings.music,sfx:this.save.settings.sfx,vo:this.save.settings.voVolume}),this.audio.setMusicEnabled(this.save.settings.music>.01),this.persist();break;case"set-sfx":this.save.settings.sfx=Number(e??.7),this.audio.setVolumes({music:this.save.settings.music,sfx:this.save.settings.sfx,vo:this.save.settings.voVolume}),this.persist();break;case"set-sensitivity":this.save.settings.sensitivity=Number(e??1),this.applySettings(),this.persist();break;case"set-quality":this.save.settings.quality=e??"high",this.persist(),this.ui.toast(nt("ui.loading")),window.setTimeout(()=>location.reload(),500);break;case"fullscreen":document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.();break;case"install":this.installApp();break;case"reset":this.confirmReset();break;case"view-photo":e&&this.showPhotoOverlay(e);break;case"run-hold":this.input.setRunHeld(e==="1");break}}async installApp(){if(this.installPrompt)try{await this.installPrompt.prompt(),(await this.installPrompt.userChoice)?.outcome==="accepted"&&this.ui.toast(nt("ui.installed")),this.installPrompt=null;return}catch{}this.ui.toast(nt("ui.install_hint"),4200)}confirmReset(){const t=document.createElement("div");t.className="screen",t.innerHTML=`<div class="card" style="padding:24px;max-width:min(420px,92vw);text-align:center">
      <div style="font-size:16px;line-height:1.5;margin-bottom:18px">${nt("ui.reset_confirm")}</div>
      <div style="display:flex;gap:10px;justify-content:center">
        <button class="btn ghost" id="cn">${nt("ui.cancel")}</button>
        <button class="btn pink" id="cy">${nt("ui.yes_reset")}</button>
      </div></div>`,document.getElementById("ui").appendChild(t),t.querySelector("#cn").addEventListener("click",()=>t.remove()),t.querySelector("#cy").addEventListener("click",()=>{rc(),location.reload()})}showPhotoOverlay(t){const e=document.createElement("div");e.className="screen",e.style.background="rgba(3,6,12,.94)";const i=document.createElement("img");i.src=t,i.style.cssText="max-width:92vw;max-height:84vh;border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.6)",e.appendChild(i),e.addEventListener("click",()=>e.remove()),document.getElementById("ui").appendChild(e)}openJournal(){this.freePointer(),this.ui.setJournalBadge(0),this.journalFromPlay=this.mode==="play"&&!this.paused&&!this.dialogue.active,this.journalFromPlay&&(this.paused=!0),this.ui.openScreen("journal")}togglePause(){this.mode!=="play"||this.dialogue.active||this.basket.active||(this.paused=!this.paused,this.paused?(this.input.releaseAll(),this.ui.openScreen("pause")):this.ui.closeScreen())}applySettings(){const t=this.save.settings;this.input.sensitivity=t.sensitivity,this.input.invertY=t.invertY,this.audio.setVolumes({music:t.music,sfx:t.sfx,vo:t.voVolume}),this.audio.setMusicEnabled(t.music>.01)}persist(){this.save.progress.stats.playSeconds=Math.round(this.playSeconds),kg(this.save)}saveGame(){this.mode==="play"&&this.persist()}newGame(){rc();try{sessionStorage.setItem("rebound.start","0")}catch{}location.reload()}continueGame(){const t=this.save.progress;if(t.finished){this.startFreeRoam();return}this.startChapter(t.chapter||0)}async startChapter(t,e=!1){const i=++this.chapterToken;this.mode="play",this.paused=!1,this.endedChapters.clear(),this.ui.closeScreen(),this.ui.clear(),this.dialogue.stop(),this.basket.stop(),this.photo.exit();const n=this.save.progress;n.chapter=Math.max(n.chapter,t),this.save.progress.chapter=t,e&&(n.flags={},n.notes=[],n.photos=[],n.stats={shots:0,made:0,rebounds:0,photos:0,bondChips:0,bondMimi:0,playSeconds:0}),this.persist(),this.objective=null,this.marker.visible=!1,this.ui.setChapter(t+1,Qt(ri[t].title)),this.ui.setBond(n.stats.bondChips,n.stats.bondMimi),this.player.locked=!1,this.player.area="yard",this.world.setMood("day"),this.rig.follow(),this.rig.setTargetDistance(4.4),this.rig.minY=.7,this.ui.setTouchVisible(this.input.touchMode),this.syncLock(),await this.ui.fade(!0,420),this.audio.startMusic("day"),t===0&&window.setTimeout(()=>this.ui.toast(this.input.touchMode?nt("ui.tips_mobile"):nt("ui.tips_pc"),5200),2600);try{await zg(t,this.host())}catch(o){console.error("chapter error",o)}this.chapterToken}startFreeRoam(){this.mode="play",this.paused=!1,this.ui.closeScreen(),this.ui.clear(),this.save.progress.chapter=2,this.persist(),this.world.setMood("sunset"),this.audio.startMusic("roof"),this.ui.setChapter(3,Qt(ri[2].title)),this.ui.setObjective(nt("ui.tips_title"),this.input.touchMode?nt("ui.tips_mobile"):nt("ui.tips_pc")),this.ui.setBond(this.save.progress.stats.bondChips,this.save.progress.stats.bondMimi);const t=[["chips",[13,0,1.5]],["mimi",[-4.4,0,-26.2]],["van",[15,0,3]],["noah",[8.5,0,12.5]],["dawn",[-8.6,0,-25.4]]];for(const[e,i]of t){const n=this.npcs.get(e);n.char.group.visible=!0,n.char.group.position.set(...i),n.home.set(...i)}this.player.setPosition(0,0,20),this.player.area="yard",this.player.faceYaw(Math.PI),this.rig.yaw=0,this.rig.follow(),this.ui.setObjective(nt("ui.free_roam"),nt("ui.free_roam_hint")),this.ui.toast("★ "+nt("ui.free_roam"),2600)}ensurePartner(t){if(t==="kai"||t==="narr")return;const e=this.npcs.get(t);if(!e)return;const i=this.player.pos,n=e.char.group,o=Math.hypot(n.position.x-i.x,n.position.z-i.z),a=Math.abs(n.position.y-i.y);if(n.visible&&o<6&&a<2){e.char.faceTowards(i,1,40);return}const r=this.player.yaw;n.position.set(i.x+Math.sin(r)*2.1,i.y,i.z+Math.cos(r)*2.1),n.visible=!0,e.home.copy(n.position),e.char.faceTowards(i,1,40)}onLineStart(t,e,i){this.ensurePartner(t);const n=this.npcs.get(t);n&&n.char.group.visible&&(e&&n.char.setEmotion(e),n.char.setTalking(!0),n.char.faceTowards(this.player.pos,.016,8),window.setTimeout(()=>n.char.stopTalking(),2200)),(t==="kai"||t==="narr")&&(e&&this.playerChar.setEmotion(e),t==="kai"&&(this.playerChar.setTalking(!0),window.setTimeout(()=>this.playerChar.stopTalking(),2e3)))}onLineEnd(){for(const t of this.npcs.values())t.char.stopTalking();this.playerChar.stopTalking()}addBond(t,e){const i=this.save.progress;t==="chips"?i.stats.bondChips=Math.max(0,Math.min(100,i.stats.bondChips+e)):i.stats.bondMimi=Math.max(0,Math.min(100,i.stats.bondMimi+e)),this.ui.setBond(i.stats.bondChips,i.stats.bondMimi),i.stats.bondChips>=70&&this.unlock("chips_bond"),this.persist()}unlock(t){const e=this.save.progress;if(e.achievements.includes(t))return;const i=oc.find(n=>n.id===t);e.achievements.push(t),i&&(this.ui.toast(`★ ${nt("ui.achievement")}: ${Qt(i.title)}`,3200),this.audio.chime()),this.persist()}collectNote(t,e=!0){const i=oo.find(a=>a.id===t);if(!i)return;const n=this.save.progress;n.notes.includes(t)||(n.notes.push(t),e&&(this.ui.toast(`📖 ${Qt(i.title)}`,3e3),this.audio.chime()),this.ui.setJournalBadge(1),n.notes.length>=oo.length&&this.unlock("all_notes"),this.persist());const o=this.noteMeshes.find(a=>a.id===t);o&&(o.mesh.visible=!1)}pressInteract(){if(!(this.mode!=="play"||this.paused)){if(this.dialogue.active){this.dialogue.advance();return}if(!this.basket.active){if(this.photo.active){this.photo.capture();return}this.interactTarget?.()}}}togglePhoto(){this.mode!=="play"||this.paused||this.dialogue.active||this.basket.active||(this.photo.active?this.photo.exit():this.photo.enter(),this.syncLock())}freePointer(){this.input.pointerLockAllowed=!1,this.input.releasePointer()}syncLock(){this.player.locked=this.dialogue.active||this.basket.active||this.photo.active||this.mode!=="play",this.input.pointerLockAllowed=this.mode==="play"&&!this.paused&&!this.dialogue.active&&!this.basket.active,this.input.pointerLockAllowed||this.input.releasePointer()}nearestNpc(t=2.4){let e=null,i=t;for(const n of this.npcs.values()){if(!n.char.group.visible)continue;const o=Math.hypot(n.char.group.position.x-this.player.pos.x,n.char.group.position.z-this.player.pos.z);o<i&&(i=o,e=n)}return e}updateInteractions(){if(this.mode!=="play"||this.paused||this.dialogue.active||this.basket.active||this.photo.active){this.ui.hidePrompt(),this.interactTarget=null;return}let t=null;const e=(i,n,o,a)=>{i>a||(!t||i<t.d)&&(t={d:i,label:n,act:o})};for(const i of this.npcs.values()){if(!i.char.group.visible||Math.abs(i.char.group.position.y-this.player.pos.y)>1.6)continue;const n=Math.hypot(i.char.group.position.x-this.player.pos.x,i.char.group.position.z-this.player.pos.z);e(n,`${nt("ui.talk")} · ${Qt($g[i.id]??{ru:"",en:""})}`,()=>{this.dialogue.active||this.startAmbient(i)},2.6)}for(const i of Object.values(this.world.spots)){if(Math.abs(i.pos.y-this.player.pos.y)>3)continue;const n=Math.hypot(i.pos.x-this.player.pos.x,i.pos.z-this.player.pos.z);e(n,Qt(i.label),()=>this.activateSpot(i.id),i.radius)}for(const i of this.noteMeshes){if(!i.mesh.visible||i.mesh.userData.area!==this.player.area)continue;const n=Math.hypot(i.mesh.position.x-this.player.pos.x,i.mesh.position.z-this.player.pos.z);e(n,nt("ui.read"),()=>this.collectNote(i.id),1.7)}if(t){const i=t;this.ui.showPrompt(i.label),this.interactTarget=i.act}else this.ui.hidePrompt(),this.interactTarget=null}startAmbient(t){this.dialogue.active||(this.freePointer(),this.dialogue.start(t.ambient),this.ui.letterbox(!1),this.player.locked=!0,t.char.faceTowards(this.player.pos,.016,8))}activateSpot(t){switch(t){case"hallDoor":this.teleport("hall",-100,0,-31.6,Math.PI);break;case"hallEntry":this.teleport("yard",0,0,-27,Math.PI);break;case"roofDoor":this.teleport("roof",120,13,3.6,Math.PI);break;case"roofExit":this.teleport("yard",24,0,-27.2,Math.PI);break;case"studioDoor":this.teleport("studio",-200,0,-33.2,Math.PI);break;case"studioExit":this.teleport("hall",-107.4,0,-36.4,Math.PI/2);break;case"ballRack":this.startPractice();break;case"notice":this.ui.toast(Qt({ru:"«Весенний фестиваль: нужен фотограф» — читай в дневнике",en:"“Spring festival: photographer wanted” — see the journal"}),3200),this.collectNote("n1",!1);break;case"cityGate":this.teleport("city",this.world.citySpawn.x,0,this.world.citySpawn.z,Math.PI);break;case"cityBack":this.teleport("yard",0,0,28,Math.PI);break;case"busStop":this.teleport("yard",0,0,28,Math.PI),this.ui.toast(Qt({ru:"Автобус домчит до школы за пару минут.",en:"The bus gets you to school in a couple of minutes."}),2600);break;case"cityCenter":this.ui.toast(Qt({ru:"Пархуан. Четыре квартала, один фонтан и слишком много сплетен.",en:"Pahruan. Four blocks, one fountain and far too much gossip."}),3e3);break;case"parkFountain":this.ui.toast(Qt({ru:"Вода шумит. Здесь хорошо молчать вдвоём.",en:"The water hums. A good place to be quiet together."}),3e3);break;case"cafeDoor":this.teleport("cafe",be.cafe.x,0,be.cafe.z+3.4,Math.PI);break;case"cafeExit":this.teleport("city",Mi.x-21.6,0,-30.8,Math.PI/2);break;case"storeDoor":this.teleport("store",be.store.x,0,be.store.z+3.4,Math.PI);break;case"storeExit":this.teleport("city",Mi.x-21.6,0,-2.8,Math.PI/2);break;case"newsDoor":this.teleport("news",be.news.x,0,be.news.z+3.4,Math.PI);break;case"newsExit":this.teleport("city",Mi.x-21.6,0,27.2,Math.PI/2);break;case"gymDoor":this.teleport("gym",be.gym.x,0,be.gym.z+3.4,Math.PI);break;case"gymExit":this.teleport("city",Mi.x+21.6,0,-30.8,-Math.PI/2);break;case"kaiDoor":this.teleport("kai",be.kai.x,0,be.kai.z+3.4,Math.PI);break;case"kaiExit":this.teleport("city",Mi.x+62,0,24.4,Math.PI);break;case"chipsDoor":this.teleport("chips",be.chips.x,0,be.chips.z+3.4,Math.PI);break;case"chipsExit":this.teleport("city",Mi.x+62,0,-97.6,Math.PI);break;case"booksDoor":this.ui.toast(Qt({ru:"«Книги и принты» закрыты — на двери записка: «вернусь в шесть».",en:"“Books & prints” is closed — a note says “back at six”."}),3e3);break;case"arcadeDoor":this.ui.toast(Qt({ru:"В аркаде грохочет автомат. Кажется, Бон опять обыгрывает Вана.",en:"The arcade is thundering. Looks like Bon is beating Van again."}),3200);break;case"roofView":this.ui.toast(Qt({ru:"Город внизу выглядит как схема. Дыши.",en:"The city below looks like a diagram. Breathe."}),3e3);break}}async startPractice(){if(this.basket.active)return;const t=this.world.hoops[0].rim;this.basket.setRim(t,t.z-.15,new C(13,0,2.6)),this.player.setPosition(13.2,0,4.2),this.player.area="yard",this.player.faceYaw(Math.PI),this.rig.yaw=0,this.ui.toast(Qt({ru:"Разминка: держи кнопку броска и отпускай в зелёной зоне",en:"Warm-up: hold the shoot button, release in the green zone"}),3600),this.audio.startMusic("court");const e=await this.basket.start(5,null,!0);this.ui.toast(`${nt("ui.practice_done")}: ${e.made}/5`,2800),this.audio.startMusic(this.world.currentMood==="sunset"?"roof":"day")}async teleport(t,e,i,n,o){this.photo.active&&this.photo.exit(),await this.ui.fade(!0,380),this.player.setPosition(e,i,n),this.player.area=t,this.player.faceYaw(o),this.rig.yaw=o+Math.PI,this.rig.pitch=.16,this.rig.follow(),this.rig.setFollow(new C(e,i+1.35,n),!0),this.playerChar.group.visible=!0,t==="hall"&&this.audio.startMusic("day"),t==="roof"&&this.audio.startMusic("roof"),(t==="city"||t==="cafe"||t==="store"||t==="gym"||t==="news"||t==="kai"||t==="chips")&&this.audio.startMusic("day"),await this.ui.fade(!1,420)}host(){return{card:async(t,e,i)=>{this.audio.whoosh(),await this.ui.chapterCard(t,Qt(e),Qt(i))},dialog:t=>new Promise(e=>{this.freePointer(),this.partnerSet=null,this.dialogue.start(t,()=>e()),this.player.locked=!0,this.ui.letterbox(!0),this.framePartner(),this.currentPartner=this.nearestNpc(9),this.partnerSet=this.currentPartner?.id??null}),objective:(t,e,i,n)=>new Promise(o=>{if(this.objective){const a=this.objective.resolve;this.objective=null,a()}this.ui.setObjective(Qt(t),Qt(e)),this.marker.position.copy(i),this.marker.visible=!0,this.markerPos.copy(i),this.objective={pos:i.clone(),radius:n,resolve:o},this.audio.petal()}),photo:async(t,e,i,n)=>{this.ui.setObjective(Qt(n),`${nt("ui.photo_progress")} 0/${t}`),this.ui.toast(`${nt("ui.enter_camera")} · P`,2600),await new Promise(a=>window.setTimeout(a,500)),this.photo.active||this.photo.enter(),this.syncLock();const o=await this.photo.startQuest(t,e,i,n);return this.ui.setObjective(Qt(n),`✓ ${o.count}/${t} · ★${o.best}`),this.photo.exit(),this.syncLock(),this.unlock("first_photo"),o},basket:async(t,e,i)=>{this.freePointer(),await this.teleport("yard",13.2,0,4.2,Math.PI);const n=this.world.hoops[0].rim;this.basket.setRim(n,n.z-.15,new C(13,0,2.6)),this.audio.startMusic("court"),this.ui.setObjective(nt("ui.tutorial_ball"),nt("ui.ball_start"));const o=await this.basket.start(t,e,i);return this.audio.startMusic(this.world.currentMood==="sunset"?"roof":"day"),o},teleport:async(t,e,i,n,o)=>{await this.teleport(t,e,i,n,o)},npc:(t,e)=>{const i=this.npcs.get(t);i&&this.applyNpc(i,e)},mood:t=>this.world.setMood(t),bond:(t,e)=>this.addBond(t,e),flag:(t,e)=>{this.save.progress.flags[t]=e,this.persist()},toast:t=>this.ui.toast(Qt(t),3e3),ending:t=>this.chapterEnding(t),camSpot:async(t,e,i=1800)=>{this.rig.cutTo(new C(...t),new C(...e)),await new Promise(n=>window.setTimeout(n,i)),this.rig.follow()}}}applyNpc(t,e){if(e.visible===!1){t.char.group.visible=!1;return}if(e.visible&&(t.char.group.visible=!0),e.x!==void 0&&e.z!==void 0){const i=e.y??0;t.char.group.position.set(e.x,i,e.z),t.home.set(e.x,i,e.z)}e.emo&&t.char.setEmotion(e.emo),e.facePlayer?t.char.faceTowards(this.player.pos,1,40):t.char.group.rotation.y=Math.PI}framePartner(){const t=this.nearestNpc(9);if(!t)return;const e=this.player.pos.clone(),i=t.char.group.position.clone(),n=e.clone().add(i).multiplyScalar(.5),o=i.clone().sub(e).normalize(),a=new C(-o.z,0,o.x),r=n.clone().add(a.multiplyScalar(3.4)).add(new C(0,2,0)).sub(o.multiplyScalar(.6));this.rig.cutTo(r,n.clone().add(new C(0,1.3,0)))}async chapterEnding(t){this.freePointer(),this.endChaptersMark(t);const e=t>=ri.length-1;e&&(this.save.progress.finished=!0,this.unlock("the_end")),this.persist(),this.audio.startMusic("roof"),this.player.locked=!0,this.rig.follow();const i=await this.finalScreen(e?Qt({ru:"Конец первой арки",en:"End of the first arc"}):`${nt("ui.chapter_done")} · ${Qt(ri[t].title)}`,Qt(e?{ru:"На стенде восемь кадров. На самом большом — Чипс у парапета, за секунду до того, как он повернулся.",en:"Eight photos on the stand. The biggest one: Chips by the parapet, a second before he turned around."}:{ru:"Сохранено. Следующая глава уже открыта.",en:"Saved. The next chapter is unlocked."}),e?[{label:Qt({ru:"Свободная прогулка",en:"Free roam"}),value:"free"},{label:nt("ui.mainmenu"),value:"menu"}]:[{label:nt("ui.next_chapter"),value:"next"},{label:Qt({ru:"Свободная прогулка",en:"Free roam"}),value:"free"},{label:nt("ui.mainmenu"),value:"menu"}]);i==="next"?await this.startChapter(t+1):i==="free"?this.startFreeRoam():this.showMenu()}endChaptersMark(t){this.save.progress.flags[`ch${t+1}_done`]=!0,this.save.progress.chapter=Math.min(t+1,ri.length-1),this.endedChapters.add(t)}finalScreen(t,e,i){return new Promise(n=>{const o=document.createElement("div");o.className="screen",o.style.background="radial-gradient(120% 120% at 50% 10%, rgba(38,28,48,.92), rgba(4,7,14,.97))";const a=document.createElement("div");a.className="menu-wrap",a.innerHTML=`<div style="font-family:var(--font-story);font-size:clamp(26px,6vw,44px);letter-spacing:1px;line-height:1.15">${t}</div>
        <div style="margin:16px 0 26px;color:#c2d1e6;font-size:13.5px;line-height:1.7;font-family:var(--font-story)">${e}</div>`;const r=document.createElement("div");r.className="menu-list";for(const c of i){const l=document.createElement("button");l.className="btn "+(c.value==="next"?"pink":"ghost"),l.textContent=c.label,l.onclick=()=>{this.audio.click(),o.remove(),n(c.value)},r.appendChild(l)}a.appendChild(r),o.appendChild(a),document.getElementById("ui").appendChild(o),this.audio.chime(),window.setTimeout(()=>this.audio.cheer(),300)})}tick(t){this.input.update(),this.ui.update(t);const e=this.input.consumeLook(this.lookVec);if(this.mode==="menu"){this.menuAngle+=t*.06;const o=20;this.rig.camera.position.set(Math.sin(this.menuAngle)*o,6.2,10+Math.cos(this.menuAngle)*o*.55),this.rig.camera.lookAt(2,2.4,-13),this.world.update(t,this.rig.camera.position),this.animateNpcs(t),this.input.endFrame();return}if(this.paused){this.input.consume("menu")&&(this.paused=!1,this.ui.closeScreen()),this.input.endFrame();return}this.interactCooldown>0&&(this.interactCooldown-=t),this.input.consume("menu")&&(this.photo.active?(this.photo.exit(),this.syncLock()):this.togglePause()),this.input.consume("photo")&&this.togglePhoto(),this.rig.applyLook(e),this.rig.mode==="cutscene"?(this.cutTimer+=t,this.cutTimer>14&&(this.rig.follow(),this.cutTimer=0)):this.cutTimer=0,this.input.dragging?document.body.classList.add("looking"):document.body.classList.remove("looking");const i=this.input.consumeZoom();if(i!==0&&(this.photo.active?this.rig.zoom(Math.min(4,Math.max(1,this.rig.photoZoom-i*.3))):this.rig.setTargetDistance(Math.min(7.2,Math.max(2.5,this.rig.targetDist+i*.5)))),this.input.pointerLockAllowed=!1,this.rig.minY=this.player.pos.y+.55,this.photo.active)(this.input.consume("interact")||this.input.consume("jump")||this.input.consume("shoot"))&&this.photo.capture(),this.photo.update(t,!0),this.player.character.update(t,!1,0);else{const o=this.input.consume("jump");this.player.update(t,this.input,this.rig.yaw,this.world.colliders,o),this.basket.active?this.basket.handleInput(t):!this.dialogue.active&&this.interactCooldown<=0&&this.input.consume("interact")&&this.interactTarget?.()}this.basket.update(t),this.animateNpcs(t),this.updateObjective(),this.updateInteractions(),this.updateNotesVisual(t),this.animateMarker(t);const n=this.player.pos.clone();if(this.photo.active){n.y+=1.62;const o=new C(Math.sin(this.player.yaw),0,Math.cos(this.player.yaw));n.addScaledVector(o,.12)}else n.y+=1.32;this.rig.update(t,n,this.player.moving),this.world.update(t,this.rig.camera.position),this.playSeconds+=t,this.saveTimer+=t,this.saveTimer>20&&(this.saveTimer=0,this.persist()),this.dialogue.active&&this.updateDialogueFraming(),this.input.endFrame()}updateDialogueFraming(){const t=this.nearestNpc(9);t&&(!this.partnerSet||this.partnerSet!==t.id)&&(this.partnerSet=t.id,this.framePartner())}animateNpcs(t){for(const e of this.npcs.values()){if(!e.char.group.visible)continue;const i=e.char.group.position.distanceTo(this.player.pos);i<4.5&&!this.dialogue.active&&this.basket.active===!1&&e.char.faceTowards(this.player.pos,t,3.2),e.char.lookAtPoint(i<9?this.player.pos:null),e.char.update(t,!1,0)}}updateObjective(){const t=this.objective;if(!t)return;const e=this.player.pos.x-t.pos.x,i=this.player.pos.z-t.pos.z,n=Math.abs(this.player.pos.y-t.pos.y);if(Math.hypot(e,i)<t.radius&&n<3.5){this.objective=null,this.marker.visible=!1,this.ui.setObjectiveSub("✓ "+nt("ui.done")),this.audio.petal();const o=t.resolve;window.setTimeout(o,220)}}animateMarker(t){if(!this.marker.visible)return;const e=performance.now()*.001;this.marker.children[0].rotation.z=e*.6;const i=this.marker.getObjectByName("gem");i.rotation.y=e*1.4,i.position.y=1.9+Math.sin(e*2)*.12;const n=1+Math.sin(e*2.4)*.06;this.marker.children[0].scale.setScalar(n),this.marker.children[2].rotation.y=e*.4}updateNotesVisual(t){const e=performance.now()*.001;for(const i of this.noteMeshes)i.mesh.visible&&(i.mesh.rotation.y=e*.7,i.mesh.position.y=(i.mesh.userData.baseY??(i.mesh.userData.baseY=i.mesh.position.y))+Math.sin(e*1.5+i.mesh.position.x)*.08)}onResize(){this.renderer.setSize(window.innerWidth,window.innerHeight);const t=this.renderer.getDrawingBufferSize?.(new ut);jl(t?.x||window.innerWidth,t?.y||window.innerHeight),this.rig.resize(window.innerWidth/window.innerHeight),this.rig.camera.updateProjectionMatrix()}}const $g={chips:{ru:"Чипс",en:"Chips"},mimi:{ru:"Мими",en:"Mimi"},van:{ru:"Ван",en:"Van"},noah:{ru:"Ноа",en:"Noah"},dawn:{ru:"Дон",en:"Dawn"},bon:{ru:"Бон",en:"Bon"},kali:{ru:"Кали",en:"Kali"},msjackson:{ru:"Миссис Джексон",en:"Ms. Jackson"},maki:{ru:"Маки",en:"Maki"},coach:{ru:"Тренер Ито",en:"Coach Ito"},studentA:{ru:"Ученик",en:"Student"},studentB:{ru:"Ученица",en:"Student"},studentC:{ru:"Ученик",en:"Student"}};function Kg(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}function lc(s){const t=document.getElementById("boot");if(!t){ys(s);return}t.innerHTML=`<div class="boot-inner"><div class="boot-logo"><span class="b1">REBOUND</span><span class="b2">of the heart</span></div>
    <div class="boot-status" style="margin-top:18px;font-size:13px;line-height:1.6;color:#ffb3c8">${s}</div></div>`}let xa=!1;function ys(s){const t=s instanceof Error?`${s.message}
${s.stack??""}`:String(s);if(console.error("[rebound]",t),xa)return;xa=!0;const e=document.createElement("div");e.id="crash-panel",e.style.cssText="position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483600;max-height:42vh;overflow:auto;padding:14px 16px;border-radius:14px;background:rgba(18,6,12,.94);border:1px solid rgba(255,120,150,.45);color:#ffd6e0;font:12px/1.5 ui-monospace,SFMono-Regular,monospace;box-shadow:0 18px 50px rgba(0,0,0,.6)";const i=document.createElement("div");i.textContent="⚠ "+nt("ui.crash_title"),i.style.cssText="font:700 13px/1.4 system-ui,sans-serif;color:#ff9ab5;margin-bottom:6px";const n=document.createElement("pre");n.textContent=t.slice(0,1200),n.style.cssText="margin:0;white-space:pre-wrap;word-break:break-word";const o=document.createElement("div");o.style.cssText="display:flex;gap:8px;margin-top:10px";const a=document.createElement("button");a.textContent=nt("ui.crash_reload"),a.style.cssText="padding:7px 12px;border-radius:9px;border:0;background:#ff7c9c;color:#26070f;font:700 12px system-ui;cursor:pointer",a.onclick=()=>location.reload();const r=document.createElement("button");r.textContent=nt("ui.cancel"),r.style.cssText="padding:7px 12px;border-radius:9px;border:1px solid rgba(255,255,255,.25);background:transparent;color:#ffd6e0;font:600 12px system-ui;cursor:pointer",r.onclick=()=>{e.remove(),xa=!1},o.append(a,r),e.append(i,n,o),document.body.appendChild(e)}window.__showGameError=ys;window.addEventListener("error",s=>ys(s.error??s.message));window.addEventListener("unhandledrejection",s=>ys(s.reason));function Zg(){document.addEventListener("gesturestart",t=>t.preventDefault()),document.addEventListener("dblclick",t=>t.preventDefault(),{passive:!1}),document.addEventListener("contextmenu",t=>{const e=t.target;e.tagName!=="INPUT"&&e.tagName!=="TEXTAREA"&&t.preventDefault()});const s=()=>window.focus();window.addEventListener("pointerdown",s),window.addEventListener("keydown",s)}async function Jg(){try{const s="rebound.build",t=localStorage.getItem(s);if(localStorage.setItem(s,ao),!t||t===ao||sessionStorage.getItem("rebound.healed")===ao)return;sessionStorage.setItem("rebound.healed",ao);const e=await navigator.serviceWorker?.getRegistrations?.()??[];if(await Promise.all(e.map(i=>i.unregister())),"caches"in window){const i=await caches.keys();await Promise.all(i.map(n=>caches.delete(n)))}console.info("[rebound] build changed, reloading without stale caches"),location.reload()}catch{}}async function Qg(){if("serviceWorker"in navigator&&!(location.protocol!=="https:"&&location.hostname!=="localhost"&&location.hostname!=="127.0.0.1"))try{const s=await navigator.serviceWorker.register("./sw.js",{scope:"./"});s.addEventListener("updatefound",()=>{const t=s.installing;t?.addEventListener("statechange",()=>{t.state==="activated"&&navigator.serviceWorker.controller&&console.info("[rebound] new build available — reload to play it")})})}catch{}}async function jg(){if(Zg(),await Jg(),Qg(),!Kg()){lc(nt("ui.error_webgl"));return}try{const s=new Yg;window.__game=s;const t=()=>{s.audio.init(),window.removeEventListener("pointerdown",t),window.removeEventListener("keydown",t)};window.addEventListener("pointerdown",t),window.addEventListener("keydown",t),await s.boot(),document.documentElement.lang=rh()}catch(s){ys(s),lc("Не удалось запустить игру. Обнови страницу. / Failed to start. Please reload.")}}jg();
