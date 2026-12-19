(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(n){if(n.ep)return;n.ep=!0;const o=e(n);fetch(n.href,o)}})();const ta="187",oh=0,Fa=1,rh=2,js=1,jl=2,jn=3,Bi=0,qe=1,Ge=2,Nn=0,es=1,Oa=2,ka=3,Ba=4,ah=5,Dn=100,lh=101,ch=102,hh=103,uh=104,dh=200,fh=201,ph=202,mh=203,tc=204,ec=205,gh=206,_h=207,vh=208,xh=209,Mh=210,Sh=211,yh=212,bh=213,wh=214,ur=0,dr=1,fr=2,ls=3,pr=4,mr=5,gr=6,_r=7,ic=0,Eh=1,Th=2,Oi=0,nc=1,sc=2,oc=3,ea=4,rc=5,ac=6,lc=7,cc=300,kn=301,cs=302,Co=303,Po=304,pn=1e3,Fi=1001,vr=1002,Re=1003,Ah=1004,xs=1005,ke=1006,Lo=1007,Ji=1008,ni=1009,hc=1010,uc=1011,hs=1012,ia=1013,Ai=1014,yi=1015,Ri=1016,na=1017,sa=1018,Bn=1020,dc=35902,fc=35899,pc=1021,mc=1022,bi=1023,ji=1026,Qi=1027,oa=1028,ra=1029,mn=1030,aa=1031,la=1033,to=33776,eo=33777,io=33778,no=33779,xr=35840,Mr=35841,Sr=35842,yr=35843,br=36196,wr=37492,Er=37496,Tr=37488,Ar=37489,ao=37490,Rr=37491,Cr=37808,Pr=37809,Lr=37810,Ir=37811,Dr=37812,Nr=37813,Ur=37814,Fr=37815,Or=37816,kr=37817,Br=37818,zr=37819,Gr=37820,Hr=37821,Vr=36492,Wr=36494,Xr=36495,qr=36283,Yr=36284,lo=36285,$r=36286,Rh=3200,co=0,Ch=1,Ui="",Se="srgb",ho="srgb-linear",uo="linear",he="srgb",Io=7680,Ph=519,Lh=512,Ih=513,Dh=514,gc=515,Nh=516,Uh=517,_c=518,vc=519,xc=35044,za="300 es",gi=2e3,us=2001;function Fh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function fo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Oh(){const s=fo("canvas");return s.style.display="block",s}const Ga={};function po(...s){const t="THREE."+s.shift();console.log(t,...s)}function Mc(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ut(...s){s=Mc(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function oe(...s){s=Mc(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function so(...s){const t=s.join(" ");t in Ga||(Ga[t]=!0,Ut(...s))}function kh(s,t,e){return new Promise(function(i,n){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}const Bh={[ur]:ur,[fr]:gr,[pr]:pr,[ls]:mr,[dr]:dr,[gr]:fr,[_r]:_r,[mr]:ls};class gn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const o=n.indexOf(e);o!==-1&&n.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let o=0,r=n.length;o<r;o++)n[o].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ha=1234567;const is=Math.PI/180,ds=180/Math.PI;function en(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(We[s&255]+We[s>>8&255]+We[s>>16&255]+We[s>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]).toLowerCase()}function $t(s,t,e){return Math.max(t,Math.min(e,s))}function ca(s,t){return(s%t+t)%t}function zh(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Gh(s,t,e){return s!==t?(e-s)/(t-s):0}function ns(s,t,e){return(1-e)*s+e*t}function Hh(s,t,e,i){return ns(s,t,1-Math.exp(-e*i))}function Vh(s,t=1){return t-Math.abs(ca(s,t*2)-t)}function Wh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Xh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function qh(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Yh(s,t){return s+Math.random()*(t-s)}function $h(s){return s*(.5-Math.random())}function Kh(s){s!==void 0&&(Ha=s);let t=Ha+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Zh(s){return s*is}function Jh(s){return s*ds}function Qh(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function jh(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Sc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function tu(s,t,e,i,n){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+i)/2),h=r((t+i)/2),f=o((t-i)/2),u=r((t-i)/2),d=o((i-t)/2),g=r((i-t)/2);switch(n){case"XYX":s.set(a*h,l*f,l*u,a*c);break;case"YZY":s.set(l*u,a*h,l*f,a*c);break;case"ZXZ":s.set(l*f,l*u,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*d,a*h,a*c);break;default:Ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Mo(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ha(s,t){if(t.constructor===Float32Array)return s;const e=Mo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function ua(s,t){if(t.constructor===Float32Array)return s;const e=Mo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const Kr={DEG2RAD:is,RAD2DEG:ds,generateUUID:en,clamp:$t,euclideanModulo:ca,mapLinear:zh,inverseLerp:Gh,lerp:ns,damp:Hh,pingpong:Vh,smoothstep:Wh,smootherstep:Xh,randInt:qh,randFloat:Yh,randFloatSpread:$h,seededRandom:Kh,degToRad:Zh,radToDeg:Jh,isPowerOfTwo:Qh,ceilPowerOfTwo:jh,floorPowerOfTwo:Sc,setQuaternionFromProperEuler:tu,normalize:ua,denormalize:ha},Sa=class Sa{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*n+t.x,this.y=o*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sa.prototype.isVector2=!0;let ut=Sa;class Hn{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,o,r,a){let l=i[n+0],c=i[n+1],h=i[n+2],f=i[n+3],u=o[r+0],d=o[r+1],g=o[r+2],_=o[r+3];if(f!==_||l!==u||c!==d||h!==g){let p=l*u+c*d+h*g+f*_;p<0&&(u=-u,d=-d,g=-g,_=-_,p=-p);let m=1-a;if(p<.9995){const x=Math.acos(p),w=Math.sin(x);m=Math.sin(m*x)/w,a=Math.sin(a*x)/w,l=l*m+u*a,c=c*m+d*a,h=h*m+g*a,f=f*m+_*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+g*a,f=f*m+_*a;const x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,o,r){const a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],f=o[r],u=o[r+1],d=o[r+2],g=o[r+3];return t[e]=a*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-a*d,t[e+2]=c*g+h*d+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),f=a(o/2),u=l(i/2),d=l(n/2),g=l(o/2);switch(r){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(o-c)*d,this._z=(r-n)*d}else if(i>a&&i>f){const d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(n+r)/d,this._z=(o+c)/d}else if(a>f){const d=2*Math.sqrt(1+a-i-f);this._w=(o-c)/d,this._x=(n+r)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-i-a);this._w=(r-n)/d,this._x=(o+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+r*a+n*c-o*l,this._y=n*h+r*l+o*a-i*c,this._z=o*h+r*c+i*l-n*a,this._w=r*h-i*a-n*l-o*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,o=t._z,r=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,o=-o,r=-r,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ya=class ya{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Va.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Va.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*n,this.y=o[1]*e+o[4]*i+o[7]*n,this.z=o[2]*e+o[5]*i+o[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*n+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*n+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*n+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*n+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*n-a*i),h=2*(a*e-o*n),f=2*(o*i-r*e);return this.x=e+l*c+r*f-a*h,this.y=i+l*h+a*c-o*f,this.z=n+l*f+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n,this.y=o[1]*e+o[5]*i+o[9]*n,this.z=o[2]*e+o[6]*i+o[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=n*l-o*a,this.y=o*r-i*l,this.z=i*a-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Do.copy(this).projectOnVector(t),this.sub(Do)}reflect(t){return this.sub(Do.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ya.prototype.isVector3=!0;let R=ya;const Do=new R,Va=new Hn,ba=class ba{constructor(t,e,i,n,o,r,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,o,r,a,l,c)}set(t,e,i,n,o,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],g=i[8],_=n[0],p=n[3],m=n[6],x=n[1],w=n[4],y=n[7],T=n[2],E=n[5],v=n[8];return o[0]=r*_+a*x+l*T,o[3]=r*p+a*w+l*E,o[6]=r*m+a*y+l*v,o[1]=c*_+h*x+f*T,o[4]=c*p+h*w+f*E,o[7]=c*m+h*y+f*v,o[2]=u*_+d*x+g*T,o[5]=u*p+d*w+g*E,o[8]=u*m+d*y+g*v,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-i*o*h+i*a*l+n*o*c-n*r*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*r-a*c,u=a*l-h*o,d=c*o-r*l,g=e*f+i*u+n*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=f*_,t[1]=(n*c-h*i)*_,t[2]=(a*i-n*r)*_,t[3]=u*_,t[4]=(h*e-n*l)*_,t[5]=(n*o-a*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(r*e-i*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*a)+r+t,-n*c,n*l,-n*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return so("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(No.makeScale(t,e)),this}rotate(t){return so("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(No.makeRotation(-t)),this}translate(t,e){return so("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(No.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ba.prototype.isMatrix3=!0;let Ot=ba;const No=new Ot,Wa=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xa=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eu(){const s={enabled:!0,workingColorSpace:ho,spaces:{},convert:function(n,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===he&&(n.r=ki(n.r),n.g=ki(n.g),n.b=ki(n.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[o].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===he&&(n.r=Un(n.r),n.g=Un(n.g),n.b=Un(n.b))),n},workingToColorSpace:function(n,o){return this.convert(n,this.workingColorSpace,o)},colorSpaceToWorking:function(n,o){return this.convert(n,o,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ui?uo:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,o=this.workingColorSpace){return n.fromArray(this.spaces[o].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,o,r){return n.copy(this.spaces[r].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ho]:{primaries:t,whitePoint:i,transfer:uo,toXYZ:Wa,fromXYZ:Xa,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:t,whitePoint:i,transfer:he,toXYZ:Wa,fromXYZ:Xa,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}}),s}const jt=eu();function ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Un(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let _n;class iu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{_n===void 0&&(_n=fo("canvas")),_n.width=t.width,_n.height=t.height;const n=_n.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=_n}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=fo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),o=n.data;for(let r=0;r<o.length;r++)o[r]=ki(o[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ki(e[i]/255)*255):e[i]=ki(e[i]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let nu=0;class da{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=en(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let o;if(Array.isArray(n)){o=[];for(let r=0,a=n.length;r<a;r++)n[r].isDataTexture?o.push(Uo(n[r].image)):o.push(Uo(n[r]))}else o=Uo(n);i.url=o}return e||(t.images[this.uuid]=i),i}}function Uo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?iu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}let su=0;const Fo=new R;class Ye extends gn{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,i=Fi,n=Fi,o=ke,r=Ji,a=bi,l=ni,c=Ye.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=en(),this.name="",this.source=new da(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fo).x}get height(){return this.source.getSize(Fo).y}get depth(){return this.source.getSize(Fo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pn:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case vr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pn:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case vr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=cc;Ye.DEFAULT_ANISOTROPY=1;const wa=class wa{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,o;const l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,y=(d+1)/2,T=(m+1)/2,E=(h+u)/4,v=(f+_)/4,b=(g+p)/4;return w>y&&w>T?w<.01?(i=0,n=.707106781,o=.707106781):(i=Math.sqrt(w),n=E/i,o=v/i):y>T?y<.01?(i=.707106781,n=0,o=.707106781):(n=Math.sqrt(y),i=E/n,o=b/n):T<.01?(i=.707106781,n=.707106781,o=0):(o=Math.sqrt(T),i=v/o,n=b/o),this.set(i,n,o,e),this}let x=Math.sqrt((p-g)*(p-g)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(f-_)/x,this.z=(u-h)/x,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wa.prototype.isVector4=!0;let Me=wa;class ou extends gn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];const n=i.count;for(let o=0;o<n;o++)this.textures[o]=new Ye({width:t,height:e,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,o=this.textures.length;n<o;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new da(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wi extends ou{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class yc extends Ye{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Re,this.minFilter=Re,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ru extends Ye{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Re,this.minFilter=Re,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const xo=class xo{constructor(t,e,i,n,o,r,a,l,c,h,f,u,d,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,o,r,a,l,c,h,f,u,d,g,_,p)}set(t,e,i,n,o,r,a,l,c,h,f,u,d,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=o,m[5]=r,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xo().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,n=1/vn.setFromMatrixColumn(t,0).length(),o=1/vn.setFromMatrixColumn(t,1).length(),r=1/vn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(o),f=Math.sin(o);if(t.order==="XYZ"){const u=r*h,d=r*f,g=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=g+d*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*h,d=l*f,g=c*h,_=c*f;e[0]=u+_*a,e[4]=g*a-d,e[8]=r*c,e[1]=r*f,e[5]=r*h,e[9]=-a,e[2]=d*a-g,e[6]=_+u*a,e[10]=r*l}else if(t.order==="ZXY"){const u=l*h,d=l*f,g=c*h,_=c*f;e[0]=u-_*a,e[4]=-r*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=r*h,e[9]=_-u*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const u=r*h,d=r*f,g=a*h,_=a*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,d=r*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-u*f,e[8]=g*f+d,e[1]=f,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-_*f}else if(t.order==="XZY"){const u=r*l,d=r*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=r*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(au,t,lu)}lookAt(t,e,i){const n=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Wi.crossVectors(i,ei),Wi.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Wi.crossVectors(i,ei)),Wi.normalize(),Ms.crossVectors(ei,Wi),n[0]=Wi.x,n[4]=Ms.x,n[8]=ei.x,n[1]=Wi.y,n[5]=Ms.y,n[9]=ei.y,n[2]=Wi.z,n[6]=Ms.z,n[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],g=i[2],_=i[6],p=i[10],m=i[14],x=i[3],w=i[7],y=i[11],T=i[15],E=n[0],v=n[4],b=n[8],L=n[12],C=n[1],N=n[5],U=n[9],G=n[13],I=n[2],H=n[6],$=n[10],B=n[14],nt=n[3],X=n[7],tt=n[11],it=n[15];return o[0]=r*E+a*C+l*I+c*nt,o[4]=r*v+a*N+l*H+c*X,o[8]=r*b+a*U+l*$+c*tt,o[12]=r*L+a*G+l*B+c*it,o[1]=h*E+f*C+u*I+d*nt,o[5]=h*v+f*N+u*H+d*X,o[9]=h*b+f*U+u*$+d*tt,o[13]=h*L+f*G+u*B+d*it,o[2]=g*E+_*C+p*I+m*nt,o[6]=g*v+_*N+p*H+m*X,o[10]=g*b+_*U+p*$+m*tt,o[14]=g*L+_*G+p*B+m*it,o[3]=x*E+w*C+y*I+T*nt,o[7]=x*v+w*N+y*H+T*X,o[11]=x*b+w*U+y*$+T*tt,o[15]=x*L+w*G+y*B+T*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],_=t[7],p=t[11],m=t[15],x=l*d-c*u,w=a*d-c*f,y=a*u-l*f,T=r*d-c*h,E=r*u-l*h,v=r*f-a*h;return e*(_*x-p*w+m*y)-i*(g*x-p*T+m*E)+n*(g*w-_*T+m*v)-o*(g*y-_*E+p*v)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],n=t[8],o=t[1],r=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-a*c)-i*(o*h-a*l)+n*(o*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],_=t[13],p=t[14],m=t[15],x=e*a-i*r,w=e*l-n*r,y=e*c-o*r,T=i*l-n*a,E=i*c-o*a,v=n*c-o*l,b=h*_-f*g,L=h*p-u*g,C=h*m-d*g,N=f*p-u*_,U=f*m-d*_,G=u*m-d*p,I=x*G-w*U+y*N+T*C-E*L+v*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/I;return t[0]=(a*G-l*U+c*N)*H,t[1]=(n*U-i*G-o*N)*H,t[2]=(_*v-p*E+m*T)*H,t[3]=(u*E-f*v-d*T)*H,t[4]=(l*C-r*G-c*L)*H,t[5]=(e*G-n*C+o*L)*H,t[6]=(p*y-g*v-m*w)*H,t[7]=(h*v-u*y+d*w)*H,t[8]=(r*U-a*C+c*b)*H,t[9]=(i*C-e*U-o*b)*H,t[10]=(g*E-_*y+m*x)*H,t[11]=(f*y-h*E-d*x)*H,t[12]=(a*L-r*N-l*b)*H,t[13]=(e*N-i*L+n*b)*H,t[14]=(_*w-g*T-p*x)*H,t[15]=(h*T-f*w+u*x)*H,this}scale(t){const e=this.elements,i=t.x,n=t.y,o=t.z;return e[0]*=i,e[4]*=n,e[8]*=o,e[1]*=i,e[5]*=n,e[9]*=o,e[2]*=i,e[6]*=n,e[10]*=o,e[3]*=i,e[7]*=n,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*r,0,c*l-n*a,h*l+n*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,o,r){return this.set(1,i,o,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,f=a+a,u=o*c,d=o*h,g=o*f,_=r*h,p=r*f,m=a*f,x=l*c,w=l*h,y=l*f,T=i.x,E=i.y,v=i.z;return n[0]=(1-(_+m))*T,n[1]=(d+y)*T,n[2]=(g-w)*T,n[3]=0,n[4]=(d-y)*E,n[5]=(1-(u+m))*E,n[6]=(p+x)*E,n[7]=0,n[8]=(g+w)*v,n[9]=(p-x)*v,n[10]=(1-(u+_))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];const o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let r=vn.set(n[0],n[1],n[2]).length();const a=vn.set(n[4],n[5],n[6]).length(),l=vn.set(n[8],n[9],n[10]).length();o<0&&(r=-r),fi.copy(this);const c=1/r,h=1/a,f=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=f,fi.elements[9]*=f,fi.elements[10]*=f,e.setFromRotationMatrix(fi),i.x=r,i.y=a,i.z=l,this}makePerspective(t,e,i,n,o,r,a=gi,l=!1){const c=this.elements,h=2*o/(e-t),f=2*o/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n);let g,_;if(l)g=o/(r-o),_=r*o/(r-o);else if(a===gi)g=-(r+o)/(r-o),_=-2*r*o/(r-o);else if(a===us)g=-r/(r-o),_=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,o,r,a=gi,l=!1){const c=this.elements,h=2/(e-t),f=2/(i-n),u=-(e+t)/(e-t),d=-(i+n)/(i-n);let g,_;if(l)g=1/(r-o),_=r/(r-o);else if(a===gi)g=-2/(r-o),_=-(r+o)/(r-o);else if(a===us)g=-1/(r-o),_=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};xo.prototype.isMatrix4=!0;let pe=xo;const vn=new R,fi=new pe,au=new R(0,0,0),lu=new R(1,1,1),Wi=new R,Ms=new R,ei=new R,qa=new pe,Ya=new Hn;class tn{constructor(t=0,e=0,i=0,n=tn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,o=n[0],r=n[4],a=n[8],l=n[1],c=n[5],h=n[9],f=n[2],u=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-$t(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$t(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return qa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qa,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ya.setFromEuler(this),this.setFromQuaternion(Ya,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}tn.DEFAULT_ORDER="XYZ";class fa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let cu=0;const $a=new R,xn=new Hn,Pi=new pe,Ss=new R,Xn=new R,hu=new R,uu=new Hn,Ka=new R(1,0,0),Za=new R(0,1,0),Ja=new R(0,0,1),Qa={type:"added"},du={type:"removed"},Mn={type:"childadded",child:null},Oo={type:"childremoved",child:null};class Ce extends gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=en(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DEFAULT_UP.clone();const t=new R,e=new tn,i=new Hn,n=new R(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new pe},normalMatrix:{value:new Ot}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Ce.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xn.setFromAxisAngle(t,e),this.quaternion.multiply(xn),this}rotateOnWorldAxis(t,e){return xn.setFromAxisAngle(t,e),this.quaternion.premultiply(xn),this}rotateX(t){return this.rotateOnAxis(Ka,t)}rotateY(t){return this.rotateOnAxis(Za,t)}rotateZ(t){return this.rotateOnAxis(Ja,t)}translateOnAxis(t,e){return $a.copy(t).applyQuaternion(this.quaternion),this.position.add($a.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ka,t)}translateY(t){return this.translateOnAxis(Za,t)}translateZ(t){return this.translateOnAxis(Ja,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ss.copy(t):Ss.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Xn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Xn,Ss,this.up):Pi.lookAt(Ss,Xn,this.up),this.quaternion.setFromRotationMatrix(Pi),n&&(Pi.extractRotation(n.matrixWorld),xn.setFromRotationMatrix(Pi),this.quaternion.premultiply(xn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qa),Mn.child=t,this.dispatchEvent(Mn),Mn.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(du),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qa),Mn.child=t,this.dispatchEvent(Mn),Mn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let o=0,r=n.length;o<r;o++)n[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xn,t,hu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xn,uu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,n=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*n,o[13]+=i-o[1]*e-o[5]*i-o[9]*n,o[14]+=n-o[2]*e-o[6]*i-o[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];o(t.shapes,f)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));n.material=a}else n.material=o(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];n.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),f=r(t.shapes),u=r(t.skeletons),d=r(t.animations),g=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=n,i;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ce.DEFAULT_UP=new R(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ht extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fu={type:"move"};class ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,i),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&o!==null&&(n=o),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fu)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ht;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const bc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},ys={h:0,s:0,l:0};function Bo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Pt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,jt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=jt.workingColorSpace){if(t=ca(t,1),e=$t(e,0,1),i=$t(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=Bo(r,o,t+1/3),this.g=Bo(r,o,t),this.b=Bo(r,o,t-1/3)}return jt.colorSpaceToWorking(this,n),this}setStyle(t,e=Se){function i(o){o!==void 0&&parseFloat(o)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=n[1],a=n[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=n[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){const i=bc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return jt.workingToColorSpace(Xe.copy(this),t),Math.round($t(Xe.r*255,0,255))*65536+Math.round($t(Xe.g*255,0,255))*256+Math.round($t(Xe.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(Xe.copy(this),e);const i=Xe.r,n=Xe.g,o=Xe.b,r=Math.max(i,n,o),a=Math.min(i,n,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const f=r-a;switch(c=h<=.5?f/(r+a):f/(2-r-a),r){case i:l=(n-o)/f+(n<o?6:0);break;case n:l=(o-i)/f+2;break;case o:l=(i-n)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Se){jt.workingToColorSpace(Xe.copy(this),t);const e=Xe.r,i=Xe.g,n=Xe.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(ys);const i=ns(Xi.h,ys.h,e),n=ns(Xi.s,ys.s,e),o=ns(Xi.l,ys.l,e);return this.setHSL(i,n,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*n,this.g=o[1]*e+o[4]*i+o[7]*n,this.b=o[2]*e+o[5]*i+o[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new Pt;Pt.NAMES=bc;class pa{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Pt(t),this.near=e,this.far=i}clone(){return new pa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class pu extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const pi=new R,Li=new R,zo=new R,Ii=new R,Sn=new R,yn=new R,ja=new R,Go=new R,Ho=new R,Vo=new R,Wo=new Me,Xo=new Me,qo=new Me;class ui{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),pi.subVectors(t,e),n.cross(pi);const o=n.lengthSq();return o>0?n.multiplyScalar(1/Math.sqrt(o)):n.set(0,0,0)}static getBarycoord(t,e,i,n,o){pi.subVectors(n,e),Li.subVectors(i,e),zo.subVectors(t,e);const r=pi.dot(pi),a=pi.dot(Li),l=pi.dot(zo),c=Li.dot(Li),h=Li.dot(zo),f=r*c-a*a;if(f===0)return o.set(0,0,0),null;const u=1/f,d=(c*l-a*h)*u,g=(r*h-a*l)*u;return o.set(1-d-g,g,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,i,n,o,r,a,l){return this.getBarycoord(t,e,i,n,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Ii.x),l.addScaledVector(r,Ii.y),l.addScaledVector(a,Ii.z),l)}static getInterpolatedAttribute(t,e,i,n,o,r){return Wo.setScalar(0),Xo.setScalar(0),qo.setScalar(0),Wo.fromBufferAttribute(t,e),Xo.fromBufferAttribute(t,i),qo.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(Wo,o.x),r.addScaledVector(Xo,o.y),r.addScaledVector(qo,o.z),r}static isFrontFacing(t,e,i,n){return pi.subVectors(i,e),Li.subVectors(t,e),pi.cross(Li).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),pi.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ui.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ui.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,o){return ui.getInterpolation(t,this.a,this.b,this.c,e,i,n,o)}containsPoint(t){return ui.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ui.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,o=this.c;let r,a;Sn.subVectors(n,i),yn.subVectors(o,i),Go.subVectors(t,i);const l=Sn.dot(Go),c=yn.dot(Go);if(l<=0&&c<=0)return e.copy(i);Ho.subVectors(t,n);const h=Sn.dot(Ho),f=yn.dot(Ho);if(h>=0&&f<=h)return e.copy(n);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(i).addScaledVector(Sn,r);Vo.subVectors(t,o);const d=Sn.dot(Vo),g=yn.dot(Vo);if(g>=0&&d<=g)return e.copy(o);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(yn,a);const p=h*g-d*f;if(p<=0&&f-h>=0&&d-g>=0)return ja.subVectors(o,n),a=(f-h)/(f-h+(d-g)),e.copy(n).addScaledVector(ja,a);const m=1/(p+_+u);return r=_*m,a=u*m,e.copy(i).addScaledVector(Sn,r).addScaledVector(yn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ps{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,mi):mi.fromBufferAttribute(o,r),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bs.copy(i.boundingBox)),bs.applyMatrix4(t.matrixWorld),this.union(bs)}const n=t.children;for(let o=0,r=n.length;o<r;o++)this.expandByObject(n[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qn),ws.subVectors(this.max,qn),bn.subVectors(t.a,qn),wn.subVectors(t.b,qn),En.subVectors(t.c,qn),qi.subVectors(wn,bn),Yi.subVectors(En,wn),an.subVectors(bn,En);let e=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-an.z,an.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,an.z,0,-an.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-an.y,an.x,0];return!Yo(e,bn,wn,En,ws)||(e=[1,0,0,0,1,0,0,0,1],!Yo(e,bn,wn,En,ws))?!1:(Es.crossVectors(qi,Yi),e=[Es.x,Es.y,Es.z],Yo(e,bn,wn,En,ws))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Di=[new R,new R,new R,new R,new R,new R,new R,new R],mi=new R,bs=new ps,bn=new R,wn=new R,En=new R,qi=new R,Yi=new R,an=new R,qn=new R,ws=new R,Es=new R,ln=new R;function Yo(s,t,e,i,n){for(let o=0,r=s.length-3;o<=r;o+=3){ln.fromArray(s,o);const a=n.x*Math.abs(ln.x)+n.y*Math.abs(ln.y)+n.z*Math.abs(ln.z),l=t.dot(ln),c=e.dot(ln),h=i.dot(ln);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const we=new R,Ts=new ut;let mu=0;class Ei extends gn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xc,this.updateRanges=[],this.gpuType=yi,this.version=0,this._normalizationScale=t!==void 0?Mo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,o=this.itemSize;n<o;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ts.fromBufferAttribute(this,e),Ts.applyMatrix3(t),this.setXY(e,Ts.x,Ts.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ha(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):ua(t,this.array)}}class wc extends Ei{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Ec extends Ei{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class te extends Ei{constructor(t,e,i){super(new Float32Array(t),e,i)}}const gu=new ps,Yn=new R,$o=new R;class So{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):gu.setFromPoints(t).getCenter(i);let n=0;for(let o=0,r=t.length;o<r;o++)n=Math.max(n,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yn.subVectors(t,this.center);const e=Yn.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Yn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($o.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yn.copy(t.center).add($o)),this.expandByPoint(Yn.copy(t.center).sub($o))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let _u=0;const li=new pe,Ko=new Ce,Tn=new R,ii=new ps,$n=new ps,Fe=new R;class Ie extends gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=en(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fh(t)?Ec:wc)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new Ot().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,i){return li.makeTranslation(t,e,i),this.applyMatrix4(li),this}scale(t,e,i){return li.makeScale(t,e,i),this.applyMatrix4(li),this}lookAt(t){return Ko.lookAt(t),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tn).negate(),this.translate(Tn.x,Tn.y,Tn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,o=t.length;n<o;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new te(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const o=e[i];ii.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new So);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const i=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];$n.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(ii.min,$n.min),ii.expandByPoint(Fe),Fe.addVectors(ii.max,$n.max),ii.expandByPoint(Fe)):(ii.expandByPoint($n.min),ii.expandByPoint($n.max))}ii.getCenter(i);let n=0;for(let o=0,r=t.count;o<r;o++)Fe.fromBufferAttribute(t,o),n=Math.max(n,i.distanceToSquared(Fe));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Fe.fromBufferAttribute(a,c),l&&(Tn.fromBufferAttribute(t,c),Fe.add(Tn)),n=Math.max(n,i.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,o=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Ei(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new R,l[L]=new R;const h=new R,f=new R,u=new R,d=new ut,g=new ut,_=new ut,p=new R,m=new R;function x(L,C,N){c[L]=c[C]=c[N]=1,h.fromBufferAttribute(i,L),f.fromBufferAttribute(i,C),u.fromBufferAttribute(i,N),d.fromBufferAttribute(o,L),g.fromBufferAttribute(o,C),_.fromBufferAttribute(o,N),f.sub(h),u.sub(h),g.sub(d),_.sub(d);const U=1/(g.x*_.y-_.x*g.y);isFinite(U)&&(p.copy(f).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(U),m.copy(u).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(U),a[L].add(p),a[C].add(p),a[N].add(p),l[L].add(m),l[C].add(m),l[N].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,C=w.length;L<C;++L){const N=w[L],U=N.start,G=N.count;for(let I=U,H=U+G;I<H;I+=3)x(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const y=new R,T=new R,E=new R,v=new R;function b(L){E.fromBufferAttribute(n,L),v.copy(E);const C=a[L];y.copy(C),y.sub(E.multiplyScalar(E.dot(C))).normalize(),T.crossVectors(v,C);const U=T.dot(l[L])<0?-1:1;r.setXYZW(L,y.x,y.y,y.z,U)}for(let L=0,C=i.count;L<C;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ei(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);const n=new R,o=new R,r=new R,a=new R,l=new R,c=new R,h=new R,f=new R;if(t)for(let u=0,d=t.count;u<d;u+=3){const g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);n.fromBufferAttribute(e,g),o.fromBufferAttribute(e,_),r.fromBufferAttribute(e,p),h.subVectors(r,o),f.subVectors(n,o),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)n.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,o),f.subVectors(n,o),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h);let d=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let m=0;m<h;m++)u[g++]=c[d++]}return new Ei(u,h,f)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ie,i=this.index.array,n=this.attributes;for(const a in n){const l=n[a],c=t(l,i);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,o=!0)}o&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],f=o[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xc,this.updateRanges=[],this.version=0,this.uuid=en()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,o=this.stride;n<o;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=tl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=tl(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function tl(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=en()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const Ke=new R;class mo{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?Mo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),o=this._normalize(o)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=o,this}clone(t){if(t===void 0){po("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[n+o])}return new Ei(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new mo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){po("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[n+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ha(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):ua(t,this.data.array)}}const Zo=new R,xu=new R,Mu=new Ot;class Ki{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Zo.subVectors(i,e).cross(xu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const n=t.delta(Zo),o=this.normal.dot(n);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Mu.getNormalMatrix(t),n=this.coplanarPoint(Zo).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Su=0;class nn extends gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=en(),this.name="",this.type="Material",this.blending=es,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=ec,this.blendEquation=Dn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Io,this.stencilZFail=Io,this.stencilZPass=Io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=n(t.textures),r=n(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ki().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ut().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let o=0;o!==n;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Tc extends nn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let An;const Kn=new R,Rn=new R,Cn=new R,Pn=new ut,Zn=new ut,Ac=new pe,As=new R,Jn=new R,Rs=new R,el=new ut,Jo=new ut,il=new ut;class yu extends Ce{constructor(t=new Tc){if(super(),this.isSprite=!0,this.type="Sprite",An===void 0){An=new Ie;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new vu(e,5);An.setIndex([0,1,2,0,2,3]),An.setAttribute("position",new mo(i,3,0,!1)),An.setAttribute("uv",new mo(i,2,3,!1))}this.geometry=An,this.material=t,this.center=new ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&oe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rn.setFromMatrixScale(this.matrixWorld),Ac.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rn.multiplyScalar(-Cn.z);const i=this.material.rotation;let n,o;i!==0&&(o=Math.cos(i),n=Math.sin(i));const r=this.center;Cs(As.set(-.5,-.5,0),Cn,r,Rn,n,o),Cs(Jn.set(.5,-.5,0),Cn,r,Rn,n,o),Cs(Rs.set(.5,.5,0),Cn,r,Rn,n,o),el.set(0,0),Jo.set(1,0),il.set(1,1);let a=t.ray.intersectTriangle(As,Jn,Rs,!1,Kn);if(a===null&&(Cs(Jn.set(-.5,.5,0),Cn,r,Rn,n,o),Jo.set(0,1),a=t.ray.intersectTriangle(As,Rs,Jn,!1,Kn),a===null))return;const l=t.ray.origin.distanceTo(Kn);l<t.near||l>t.far||e.push({distance:l,point:Kn.clone(),uv:ui.getInterpolation(Kn,As,Jn,Rs,el,Jo,il,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function Cs(s,t,e,i,n,o){Pn.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(Zn.x=o*Pn.x-n*Pn.y,Zn.y=n*Pn.x+o*Pn.y):Zn.copy(Pn),s.copy(t),s.x+=Zn.x,s.y+=Zn.y,s.applyMatrix4(Ac)}const Ni=new R,Qo=new R,Ps=new R,Ls=new R;class ma{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Qo.copy(t).add(e).multiplyScalar(.5),Ps.copy(e).sub(t).normalize(),Ls.copy(this.origin).sub(Qo);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Ps),a=Ls.dot(this.direction),l=-Ls.dot(Ps),c=Ls.lengthSq(),h=Math.abs(1-r*r);let f,u,d,g;if(h>0)if(f=r*l-a,u=r*a-l,g=o*h,f>=0)if(u>=-g)if(u<=g){const _=1/h;f*=_,u*=_,d=f*(f+r*u+2*a)+u*(r*f+u+2*l)+c}else u=o,f=Math.max(0,-(r*u+a)),d=-f*f+u*(u+2*l)+c;else u=-o,f=Math.max(0,-(r*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-r*o+a)),u=f>0?-o:Math.min(Math.max(-o,-l),o),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-o,-l),o),d=u*(u+2*l)+c):(f=Math.max(0,-(r*o+a)),u=f>0?o:Math.min(Math.max(-o,-l),o),d=-f*f+u*(u+2*l)+c);else u=r>0?-o:o,f=Math.max(0,-(r*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(Qo).addScaledVector(Ps,u),d}intersectSphere(t,e){if(t.radius<0)return null;Ni.subVectors(t.center,this.origin);const i=Ni.dot(this.direction),n=Ni.dot(Ni)-i*i,o=t.radius*t.radius;if(n>o)return null;const r=Math.sqrt(o-n),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(o=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(o=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),i>r||o>n||((o>i||isNaN(i))&&(i=o),(r<n||isNaN(n))&&(n=r),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,i,n,o){const r=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-r.x,u=t.y-r.y,d=t.z-r.z,g=e.x-r.x,_=e.y-r.y,p=e.z-r.z,m=i.x-r.x,x=i.y-r.y,w=i.z-r.z,y=Math.abs(l),T=Math.abs(c),E=Math.abs(h);let v,b,L,C,N,U,G,I,H,$,B,nt;if(y>=T&&y>=E?(L=l,U=f,H=g,nt=m,l>=0?(v=c,b=h,C=u,N=d,G=_,I=p,$=x,B=w):(v=h,b=c,C=d,N=u,G=p,I=_,$=w,B=x)):T>=E?(L=c,U=u,H=_,nt=x,c>=0?(v=h,b=l,C=d,N=f,G=p,I=g,$=w,B=m):(v=l,b=h,C=f,N=d,G=g,I=p,$=m,B=w)):(L=h,U=d,H=p,nt=w,h>=0?(v=l,b=c,C=f,N=u,G=g,I=_,$=m,B=x):(v=c,b=l,C=u,N=f,G=_,I=g,$=x,B=m)),L===0)return null;const X=v/L,tt=b/L,it=1/L,Et=C-X*U,kt=N-tt*U,Z=G-X*H,vt=I-tt*H,yt=$-X*nt,Lt=B-tt*nt,xt=yt*vt-Lt*Z,Gt=Et*Lt-kt*yt,ye=Z*kt-vt*Et;if(n){if(xt<0||Gt<0||ye<0)return null}else if((xt<0||Gt<0||ye<0)&&(xt>0||Gt>0||ye>0))return null;const Dt=xt+Gt+ye;if(Dt===0)return null;const le=it*(xt*U+Gt*H+ye*nt);return(Dt>0?le<0:le>0)?null:this.at(le/Dt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe extends nn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const nl=new pe,cn=new ma,Is=new So,sl=new R,Ds=new R,Ns=new R,Us=new R,jo=new R,Fs=new R,ol=new R,Os=new R;class et extends Ce{constructor(t=new Ie,e=new fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=n.length;o<r;o++){const a=n[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const a=this.morphTargetInfluences;if(o&&a){Fs.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],f=o[l];h!==0&&(jo.fromBufferAttribute(f,t),r?Fs.addScaledVector(jo,h):Fs.addScaledVector(jo.sub(e),h))}e.add(Fs)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.material,o=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Is.copy(i.boundingSphere),Is.applyMatrix4(o),cn.copy(t.ray).recast(t.near),!(Is.containsPoint(cn.origin)===!1&&(cn.intersectSphere(Is,sl)===null||cn.origin.distanceToSquared(sl)>(t.far-t.near)**2))&&(nl.copy(o).invert(),cn.copy(t.ray).applyMatrix4(nl),!(i.boundingBox!==null&&cn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,cn)))}_computeIntersections(t,e,i){let n;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,u=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=r[p.materialIndex],x=Math.max(p.start,d.start),w=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,T=w;y<T;y+=3){const E=a.getX(y),v=a.getX(y+1),b=a.getX(y+2);n=ks(this,m,t,i,c,h,f,E,v,b),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){const x=a.getX(p),w=a.getX(p+1),y=a.getX(p+2);n=ks(this,r,t,i,c,h,f,x,w,y),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){const p=u[g],m=r[p.materialIndex],x=Math.max(p.start,d.start),w=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,T=w;y<T;y+=3){const E=y,v=y+1,b=y+2;n=ks(this,m,t,i,c,h,f,E,v,b),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){const x=p,w=p+1,y=p+2;n=ks(this,r,t,i,c,h,f,x,w,y),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}}function bu(s,t,e,i,n,o,r,a){let l;if(t.side===qe?l=i.intersectTriangle(r,o,n,!0,a):l=i.intersectTriangle(n,o,r,t.side===Bi,a),l===null)return null;Os.copy(a),Os.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Os);return c<e.near||c>e.far?null:{distance:c,point:Os.clone(),object:s}}function ks(s,t,e,i,n,o,r,a,l,c){s.getVertexPosition(a,Ds),s.getVertexPosition(l,Ns),s.getVertexPosition(c,Us);const h=bu(s,t,e,i,Ds,Ns,Us,ol);if(h){const f=new R;ui.getBarycoord(ol,Ds,Ns,Us,f),n&&(h.uv=ui.getInterpolatedAttribute(n,a,l,c,f,new ut)),o&&(h.uv1=ui.getInterpolatedAttribute(o,a,l,c,f,new ut)),r&&(h.normal=ui.getInterpolatedAttribute(r,a,l,c,f,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new R,materialIndex:0};ui.getNormal(Ds,Ns,Us,u.normal),h.face=u,h.barycoord=f}return h}class Rc extends Ye{constructor(t=null,e=1,i=1,n,o,r,a,l,c=Re,h=Re,f,u){super(null,r,a,l,c,h,n,o,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const hn=new So,wu=new ut(.5,.5),Bs=new R;class fs{constructor(t=new Ki,e=new Ki,i=new Ki,n=new Ki,o=new Ki,r=new Ki){this.planes=[t,e,i,n,o,r]}set(t,e,i,n,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gi,i=!1){const n=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],c=o[3],h=o[4],f=o[5],u=o[6],d=o[7],g=o[8],_=o[9],p=o[10],m=o[11],x=o[12],w=o[13],y=o[14],T=o[15];if(n[0].setComponents(c-r,d-h,m-g,T-x).normalize(),n[1].setComponents(c+r,d+h,m+g,T+x).normalize(),n[2].setComponents(c+a,d+f,m+_,T+w).normalize(),n[3].setComponents(c-a,d-f,m-_,T-w).normalize(),i)n[4].setComponents(l,u,p,y).normalize(),n[5].setComponents(c-l,d-u,m-p,T-y).normalize();else if(n[4].setComponents(c-l,d-u,m-p,T-y).normalize(),e===gi)n[5].setComponents(c+l,d+u,m+p,T+y).normalize();else if(e===us)n[5].setComponents(l,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hn)}intersectsSprite(t){hn.center.set(0,0,0);const e=wu.distanceTo(t.center);return hn.radius=.7071067811865476+e,hn.applyMatrix4(t.matrixWorld),this.intersectsSphere(hn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Bs.x=n.normal.x>0?t.max.x:t.min.x,Bs.y=n.normal.y>0?t.max.y:t.min.y,Bs.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Bs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const rl=new pe;class ga{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){const o=e[n];rl.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[n]===void 0&&(i[n]=new fs),i[n].setFromProjectionMatrix(rl,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new fs),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new ga().copy(this)}}class Cc extends nn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const al=new pe,Zr=new ma,zs=new So,Gs=new R;class Eu extends Ce{constructor(t=new Ie,e=new Cc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,o=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zs.copy(i.boundingSphere),zs.applyMatrix4(n),zs.radius+=o,t.ray.intersectsSphere(zs)===!1)return;al.copy(n).invert(),Zr.copy(t.ray).applyMatrix4(al);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const u=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let g=u,_=d;g<_;g++){const p=c.getX(g);Gs.fromBufferAttribute(f,p),ll(Gs,p,l,n,t,e,this)}}else{const u=Math.max(0,r.start),d=Math.min(f.count,r.start+r.count);for(let g=u,_=d;g<_;g++)Gs.fromBufferAttribute(f,g),ll(Gs,g,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=n.length;o<r;o++){const a=n[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function ll(s,t,e,i,n,o,r){const a=Zr.distanceSqToPoint(s);if(a<e){const l=new R;Zr.closestPointToPoint(s,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Pc extends Ye{constructor(t=[],e=kn,i,n,o,r,a,l,c,h){super(t,e,i,n,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ti extends Ye{constructor(t,e,i,n,o,r,a,l,c){super(t,e,i,n,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class zn extends Ye{constructor(t,e,i=Ai,n,o,r,a=Re,l=Re,c,h=ji,f=1){if(h!==ji&&h!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,n,o,r,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new da(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Lc extends zn{constructor(t,e=Ai,i=kn,n,o,r=Re,a=Re,l,c=ji){const h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,n,o,r,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Ic extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class se extends Ie{constructor(t=1,e=1,i=1,n=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:o,depthSegments:r};const a=this;n=Math.floor(n),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],f=[];let u=0,d=0;g("z","y","x",-1,-1,i,e,t,r,o,0),g("z","y","x",1,-1,i,e,-t,r,o,1),g("x","z","y",1,1,t,i,e,n,r,2),g("x","z","y",1,-1,t,i,-e,n,r,3),g("x","y","z",1,-1,t,e,i,n,o,4),g("x","y","z",-1,-1,t,e,-i,n,o,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(f,2));function g(_,p,m,x,w,y,T,E,v,b,L){const C=y/v,N=T/b,U=y/2,G=T/2,I=E/2,H=v+1,$=b+1;let B=0,nt=0;const X=new R;for(let tt=0;tt<$;tt++){const it=tt*N-G;for(let Et=0;Et<H;Et++){const kt=Et*C-U;X[_]=kt*x,X[p]=it*w,X[m]=I,c.push(X.x,X.y,X.z),X[_]=0,X[p]=0,X[m]=E>0?1:-1,h.push(X.x,X.y,X.z),f.push(Et/v),f.push(1-tt/b),B+=1}}for(let tt=0;tt<b;tt++)for(let it=0;it<v;it++){const Et=u+it+H*tt,kt=u+it+H*(tt+1),Z=u+(it+1)+H*(tt+1),vt=u+(it+1)+H*tt;l.push(Et,kt,vt),l.push(kt,Z,vt),nt+=6}a.addGroup(d,nt,L),d+=nt,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new se(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class dn extends Ie{constructor(t=1,e=1,i=4,n=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:o},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),o=Math.max(1,Math.floor(o));const r=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,g=i*2+o,_=n+1,p=new R,m=new R;for(let x=0;x<=g;x++){let w=0,y=0,T=0,E=0;if(x<=i){const L=x/i,C=L*Math.PI/2;y=-h-t*Math.cos(C),T=t*Math.sin(C),E=-t*Math.cos(C),w=L*f}else if(x<=i+o){const L=(x-i)/o;y=-h+L*e,T=t,E=0,w=f+L*u}else{const L=(x-i-o)/i,C=L*Math.PI/2;y=h+t*Math.sin(C),T=t*Math.cos(C),E=t*Math.sin(C),w=f+u+L*f}const v=Math.max(0,Math.min(1,w/d));let b=0;x===0?b=.5/n:x===g&&(b=-.5/n);for(let L=0;L<=n;L++){const C=L/n,N=C*Math.PI*2,U=Math.sin(N),G=Math.cos(N);m.x=-T*G,m.y=y,m.z=T*U,a.push(m.x,m.y,m.z),p.set(-T*G,E,T*U),p.normalize(),l.push(p.x,p.y,p.z),c.push(C+b,v)}if(x>0){const L=(x-1)*_;for(let C=0;C<n;C++){const N=L+C,U=L+C+1,G=x*_+C,I=x*_+C+1;r.push(N,U,G),r.push(U,I,G)}}}this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dn(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class go extends Ie{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new R,h=new ut;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const d=i+f/e*n;c.x=t*Math.cos(d),c.y=t*Math.sin(d),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new go(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Nt extends Ie{constructor(t=1,e=1,i=1,n=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;n=Math.floor(n),o=Math.floor(o);const h=[],f=[],u=[],d=[];let g=0;const _=[],p=i/2;let m=0;x(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(d,2));function x(){const y=new R,T=new R;let E=0;const v=(e-t)/i;for(let b=0;b<=o;b++){const L=[],C=b/o,N=C*(e-t)+t;for(let U=0;U<=n;U++){const G=U/n,I=G*l+a,H=Math.sin(I),$=Math.cos(I);T.x=N*H,T.y=-C*i+p,T.z=N*$,f.push(T.x,T.y,T.z),y.set(H,v,$).normalize(),u.push(y.x,y.y,y.z),d.push(G,1-C),L.push(g++)}_.push(L)}for(let b=0;b<n;b++)for(let L=0;L<o;L++){const C=_[L][b],N=_[L+1][b],U=_[L+1][b+1],G=_[L][b+1];(t>0||L!==0)&&(h.push(C,N,G),E+=3),(e>0||L!==o-1)&&(h.push(N,U,G),E+=3)}c.addGroup(m,E,0),m+=E}function w(y){const T=g,E=new ut,v=new R;let b=0;const L=y===!0?t:e,C=y===!0?1:-1;for(let U=1;U<=n;U++)f.push(0,p*C,0),u.push(0,C,0),d.push(.5,.5),g++;const N=g;for(let U=0;U<=n;U++){const I=U/n*l+a,H=Math.cos(I),$=Math.sin(I);v.x=L*$,v.y=p*C,v.z=L*H,f.push(v.x,v.y,v.z),u.push(0,C,0),E.x=H*.5+.5,E.y=$*.5*C+.5,d.push(E.x,E.y),g++}for(let U=0;U<n;U++){const G=T+U,I=N+U;y===!0?h.push(I,I+1,G):h.push(I+1,I,G),b+=3}c.addGroup(m,b,y===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fn extends Nt{constructor(t=1,e=1,i=32,n=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,i,n,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Fn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yo extends Ie{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const o=[],r=[];a(n),c(i),h(),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(o.slice(),3)),this.setAttribute("uv",new te(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const w=new R,y=new R,T=new R;for(let E=0;E<e.length;E+=3)d(e[E+0],w),d(e[E+1],y),d(e[E+2],T),l(w,y,T,x)}function l(x,w,y,T){const E=T+1,v=[];for(let b=0;b<=E;b++){v[b]=[];const L=x.clone().lerp(y,b/E),C=w.clone().lerp(y,b/E),N=E-b;for(let U=0;U<=N;U++)U===0&&b===E?v[b][U]=L:v[b][U]=L.clone().lerp(C,U/N)}for(let b=0;b<E;b++)for(let L=0;L<2*(E-b)-1;L++){const C=Math.floor(L/2);L%2===0?(u(v[b][C+1]),u(v[b+1][C]),u(v[b][C])):(u(v[b][C+1]),u(v[b+1][C+1]),u(v[b+1][C]))}}function c(x){const w=new R;for(let y=0;y<o.length;y+=3)w.x=o[y+0],w.y=o[y+1],w.z=o[y+2],w.normalize().multiplyScalar(x),o[y+0]=w.x,o[y+1]=w.y,o[y+2]=w.z}function h(){const x=new R;for(let w=0;w<o.length;w+=3){x.x=o[w+0],x.y=o[w+1],x.z=o[w+2];const y=p(x)/2/Math.PI+.5,T=m(x)/Math.PI+.5;r.push(y,1-T)}g(),f()}function f(){for(let x=0;x<r.length;x+=6){const w=r[x+0],y=r[x+2],T=r[x+4],E=Math.max(w,y,T),v=Math.min(w,y,T);E>.9&&v<.1&&(w<.2&&(r[x+0]+=1),y<.2&&(r[x+2]+=1),T<.2&&(r[x+4]+=1))}}function u(x){o.push(x.x,x.y,x.z)}function d(x,w){const y=x*3;w.x=t[y+0],w.y=t[y+1],w.z=t[y+2]}function g(){const x=new R,w=new R,y=new R,T=new R,E=new ut,v=new ut,b=new ut;for(let L=0,C=0;L<o.length;L+=9,C+=6){x.set(o[L+0],o[L+1],o[L+2]),w.set(o[L+3],o[L+4],o[L+5]),y.set(o[L+6],o[L+7],o[L+8]),E.set(r[C+0],r[C+1]),v.set(r[C+2],r[C+3]),b.set(r[C+4],r[C+5]),T.copy(x).add(w).add(y).divideScalar(3);const N=p(T);_(E,C+0,x,N),_(v,C+2,w,N),_(b,C+4,y,N)}}function _(x,w,y,T){T<0&&x.x===1&&(r[w]=x.x-1),y.x===0&&y.z===0&&(r[w]=T/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yo(t.vertices,t.indices,t.radius,t.detail)}}class Tu{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ut("Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),o+=i.distanceTo(n),e.push(o),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let n=0;const o=i.length;let r;e?r=e:r=t*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-r,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===r)return n/(o-1);const h=i[n],u=i[n+1]-h,d=(r-h)/u;return(n+d)/(o-1)}getTangent(t,e){let n=t-1e-4,o=t+1e-4;n<0&&(n=0),o>1&&(o=1);const r=this.getPoint(n),a=this.getPoint(o),l=e||(r.isVector2?new ut:new R);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new R,n=[],o=[],r=[],a=new R,l=new pe;for(let d=0;d<=t;d++){const g=d/t;n[d]=this.getTangentAt(g,new R)}o[0]=new R,r[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),f=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),o[0].crossVectors(n[0],a),r[0].crossVectors(n[0],o[0]);for(let d=1;d<=t;d++){if(o[d]=o[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(n[d-1],n[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos($t(n[d-1].dot(n[d]),-1,1));o[d].applyMatrix4(l.makeRotationAxis(a,g))}r[d].crossVectors(n[d],o[d])}if(e===!0){let d=Math.acos($t(o[0].dot(o[t]),-1,1));d/=t,n[0].dot(a.crossVectors(o[0],o[t]))>0&&(d=-d);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(n[g],d*g)),r[g].crossVectors(n[g],o[g])}return{tangents:n,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}function _a(){let s=0,t=0,e=0,i=0;function n(o,r,a,l){s=o,t=a,e=-3*o+3*r-2*a-l,i=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){n(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,f){let u=(r-o)/c-(a-o)/(c+h)+(a-r)/h,d=(a-r)/h-(l-r)/(h+f)+(l-a)/f;u*=h,d*=h,n(r,a,u,d)},calc:function(o){const r=o*o,a=r*o;return s+t*o+e*r+i*a}}}const cl=new R,hl=new R,tr=new _a,er=new _a,ir=new _a;class Au extends Tu{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new R){const i=e,n=this.points,o=n.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%o]:(hl.subVectors(n[0],n[1]).add(n[0]),c=hl);const f=n[a%o],u=n[(a+1)%o];if(this.closed||a+2<o?h=n[(a+2)%o]:(cl.subVectors(n[o-1],n[o-2]).add(n[o-1]),h=cl),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),tr.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,_,p),er.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,_,p),ir.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(tr.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),er.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),ir.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(tr.calc(l),er.calc(l),ir.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new R().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class ss extends yo{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ss(t.radius,t.detail)}}class os extends Ie{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=$t(n,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],h=1/e,f=new R,u=new ut,d=new R,g=new R,_=new R;let p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-p,d.z=m*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let x=0;x<=e;x++){const w=i+x*h*n,y=Math.sin(w),T=Math.cos(w);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*y,f.y=t[E].y,f.z=t[E].x*T,r.push(f.x,f.y,f.z),u.x=x/e,u.y=E/(t.length-1),a.push(u.x,u.y);const v=l[3*E+0]*y,b=l[3*E+1],L=l[3*E+0]*T;c.push(v,b,L)}}for(let x=0;x<e;x++)for(let w=0;w<t.length-1;w++){const y=w+x*t.length,T=y,E=y+t.length,v=y+t.length+1,b=y+1;o.push(T,E,b),o.push(v,b,E)}this.setIndex(o),this.setAttribute("position",new te(r,3)),this.setAttribute("uv",new te(a,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new os(t.points,t.segments,t.phiStart,t.phiLength)}}class va extends yo{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new va(t.radius,t.detail)}}class ne extends Ie{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,f=t/a,u=e/l,d=[],g=[],_=[],p=[];for(let m=0;m<h;m++){const x=m*u-r;for(let w=0;w<c;w++){const y=w*f-o;g.push(y,-x,0),_.push(0,0,1),p.push(w/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){const w=x+c*m,y=x+c*(m+1),T=x+1+c*(m+1),E=x+1+c*m;d.push(w,y,E),d.push(y,T,E)}this.setIndex(d),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ne(t.width,t.height,t.widthSegments,t.heightSegments)}}class On extends Ie{constructor(t=.5,e=1,i=32,n=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:o,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);const a=[],l=[],c=[],h=[];let f=t;const u=(e-t)/n,d=new R,g=new ut;for(let _=0;_<=n;_++){for(let p=0;p<=i;p++){const m=o+p/i*r;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let _=0;_<n;_++){const p=_*(i+1);for(let m=0;m<i;m++){const x=m+p,w=x,y=x+i+1,T=x+i+2,E=x+1;a.push(w,y,E),a.push(y,T,E)}}this.setIndex(a),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new On(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ae extends Ie{constructor(t=1,e=32,i=16,n=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+a,Math.PI);let c=0;const h=[],f=new R,u=new R,d=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){const x=[],w=m/i,y=r+w*a,T=t*Math.cos(y),E=Math.sqrt(t*t-T*T);let v=0;m===0&&r===0?v=.5/e:m===i&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){const L=b/e,C=n+L*o;f.x=-E*Math.cos(C),f.y=T,f.z=E*Math.sin(C),g.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),p.push(L+v,1-w),x.push(c++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){const w=h[m][x+1],y=h[m][x],T=h[m+1][x],E=h[m+1][x+1];(m!==0||r>0)&&d.push(w,y,E),(m!==i-1||l<Math.PI)&&d.push(y,T,E)}this.setIndex(d),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ae(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ci extends Ie{constructor(t=1,e=.4,i=12,n=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:o,thetaStart:r,thetaLength:a},i=Math.floor(i),n=Math.floor(n);const l=[],c=[],h=[],f=[],u=new R,d=new R,g=new R;for(let _=0;_<=i;_++){const p=r+_/i*a;for(let m=0;m<=n;m++){const x=m/n*o;d.x=(t+e*Math.cos(p))*Math.cos(x),d.y=(t+e*Math.cos(p))*Math.sin(x),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(m/n),f.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=n;p++){const m=(n+1)*_+p-1,x=(n+1)*(_-1)+p-1,w=(n+1)*(_-1)+p,y=(n+1)*_+p;l.push(m,x,y),l.push(x,w,y)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Gn(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];if(ul(n))n.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(ul(n[0])){const o=[];for(let r=0,a=n.length;r<a;r++)o[r]=n[r].clone();t[e][i]=o}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Ze(s){const t={};for(let e=0;e<s.length;e++){const i=Gn(s[e]);for(const n in i)t[n]=i[n]}return t}function ul(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ru(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Dc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const Cu={clone:Gn,merge:Ze};var Pu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zi extends nn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pu,this.fragmentShader=Lu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gn(t.uniforms),this.uniformsGroups=Ru(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Pt().setHex(n.value);break;case"v2":this.uniforms[i].value=new ut().fromArray(n.value);break;case"v3":this.uniforms[i].value=new R().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Me().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ot().fromArray(n.value);break;case"m4":this.uniforms[i].value=new pe().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Iu extends zi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class fn extends nn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class rs extends nn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Pt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class Du extends nn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Nu extends nn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class xa extends Ce{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Uu extends xa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const nr=new pe,dl=new R,fl=new R;class Nc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;dl.setFromMatrixPosition(t.matrixWorld),e.position.copy(dl),fl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){nr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(nr,t.coordinateSystem,t.reversedDepth);const o=this._frameExtents,r=n?n.z/o.x:1,a=n?n.w/o.y:1,l=n?n.x/o.x:0,c=n?n.y/o.y:0;t.coordinateSystem===us||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(nr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Hs=new R,Vs=new Hn,xi=new R;class Uc extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Hs,Vs,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hs,Vs,xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Hs,Vs,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hs,Vs,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const $i=new R,pl=new ut,ml=new ut;class hi extends Uc{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ds*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(is*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ds*2*Math.atan(Math.tan(is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,pl,ml),e.subVectors(ml,pl)}setViewOffset(t,e,i,n,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(is*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,o=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*n/l,e-=r.offsetY*i/c,n*=r.width/l,i*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Fu extends Nc{constructor(){super(new hi(90,1,.5,500)),this.isPointLightShadow=!0}}class gl extends xa{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Fu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Fc extends Uc{constructor(t=-1,e=1,i=1,n=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let o=i-t,r=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ou extends Nc{constructor(){super(new Fc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ku extends xa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Ou}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Ln=-90,In=1;class Jr extends Ce{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new hi(Ln,In,t,e);n.layers=this.layers,this.add(n);const o=new hi(Ln,In,t,e);o.layers=this.layers,this.add(o);const r=new hi(Ln,In,t,e);r.layers=this.layers,this.add(r);const a=new hi(Ln,In,t,e);a.layers=this.layers,this.add(a);const l=new hi(Ln,In,t,e);l.layers=this.layers,this.add(l);const c=new hi(Ln,In,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===gi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===us)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Bu extends hi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const _l=new pe;class zu{constructor(t,e,i=0,n=1/0){this.ray=new ma(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new fa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):oe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _l.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_l),this}intersectObject(t,e=!0,i=[]){return Qr(t,this,i,e),i.sort(vl),i}intersectObjects(t,e=!0,i=[]){for(let n=0,o=t.length;n<o;n++)Qr(t[n],this,i,e);return i.sort(vl),i}}function vl(s,t){return s.distance-t.distance}function Qr(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const o=s.children;for(let r=0,a=o.length;r<a;r++)Qr(o[r],t,e,!0)}}class Gu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ut("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function xl(s,t,e,i){const n=Hu(i);switch(e){case pc:return s*t;case oa:return s*t/n.components*n.byteLength;case ra:return s*t/n.components*n.byteLength;case mn:return s*t*2/n.components*n.byteLength;case aa:return s*t*2/n.components*n.byteLength;case mc:return s*t*3/n.components*n.byteLength;case bi:return s*t*4/n.components*n.byteLength;case la:return s*t*4/n.components*n.byteLength;case to:case eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case io:case no:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Mr:case yr:return Math.max(s,16)*Math.max(t,8)/4;case xr:case Sr:return Math.max(s,8)*Math.max(t,8)/2;case br:case wr:case Tr:case Ar:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Er:case ao:case Rr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Cr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Pr:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Lr:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ir:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Dr:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Nr:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ur:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Fr:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Or:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case kr:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Br:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case zr:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Gr:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Hr:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Vr:case Wr:case Xr:return Math.ceil(s/4)*Math.ceil(t/4)*16;case qr:case Yr:return Math.ceil(s/4)*Math.ceil(t/4)*8;case lo:case $r:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hu(s){switch(s){case ni:case hc:return{byteLength:1,components:1};case hs:case uc:case Ri:return{byteLength:2,components:1};case na:case sa:return{byteLength:2,components:4};case Ai:case ia:case yi:return{byteLength:4,components:1};case dc:case fc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ta}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ta);function Oc(){let s=null,t=!1,e=null,i=null;function n(o,r){i=s.requestAnimationFrame(n),e(o,r)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function Vu(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,f=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const h=l.array,f=l.updateRanges;if(s.bindBuffer(c,a),f.length===0)s.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){const g=f[u],_=f[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){const _=f[d];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:o,update:r}}var Wu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xu=`#ifdef USE_ALPHAHASH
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
#endif`,qu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$u=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ku=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zu=`#ifdef USE_AOMAP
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
#endif`,Ju=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qu=`#ifdef USE_BATCHING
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
#endif`,ju=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,td=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,id=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nd=`#ifdef USE_IRIDESCENCE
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
#endif`,sd=`#ifdef USE_BUMPMAP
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
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fd=`#define PI 3.141592653589793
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
} // validated`,pd=`vec3 transformedNormal = objectNormal;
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
#endif`,md=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Md=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sd=`#ifdef USE_ENVMAP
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
#endif`,yd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bd=`#ifdef USE_ENVMAP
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
#endif`,wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ed=`#ifdef USE_ENVMAP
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
#endif`,Td=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ad=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pd=`#ifdef USE_GRADIENTMAP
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
}`,Ld=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Id=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ud=`#ifdef USE_ENVMAP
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
#endif`,Fd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zd=`PhysicalMaterial material;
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
#endif`,Gd=`uniform sampler2D dfgLUT;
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
}`,Hd=`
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
#endif`,Vd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wd=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$d=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jd=`#if defined( USE_POINTS_UV )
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
#endif`,tf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ef=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sf=`#if defined( USE_MORPHCOLORS )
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
#endif`,of=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rf=`#ifdef USE_MORPHTARGETS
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
#endif`,af=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ff=`#ifdef USE_NORMALMAP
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
#endif`,pf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_f=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ef=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Af=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cf=`float getShadowMask() {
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
}`,Pf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lf=`#ifdef USE_SKINNING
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
#endif`,If=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Df=`#ifdef USE_SKINNING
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
#endif`,Nf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ff=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Of=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kf=`#ifdef USE_TRANSMISSION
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
#endif`,Bf=`#ifdef USE_TRANSMISSION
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
#endif`,zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xf=`uniform sampler2D t2D;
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
}`,qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yf=`uniform float backgroundBlurriness;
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
}`,$f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zf=`#include <common>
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
}`,Jf=`#if DEPTH_PACKING == 3200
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
}`,Qf=`#define DISTANCE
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
}`,jf=`#define DISTANCE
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
}`,tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ep=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ip=`uniform float scale;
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
}`,np=`uniform vec3 diffuse;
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
}`,sp=`#include <common>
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
}`,op=`uniform vec3 diffuse;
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
}`,rp=`#define LAMBERT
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
}`,ap=`#define LAMBERT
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
}`,lp=`#define MATCAP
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
}`,cp=`#define MATCAP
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
}`,hp=`#define NORMAL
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
}`,up=`#define NORMAL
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
}`,dp=`#define PHONG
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
}`,fp=`#define PHONG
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
}`,pp=`#define STANDARD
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
}`,mp=`#define STANDARD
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
}`,gp=`#define TOON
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
}`,_p=`#define TOON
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
}`,vp=`uniform float size;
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
}`,xp=`uniform vec3 diffuse;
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
}`,Mp=`#include <common>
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
}`,Sp=`uniform vec3 color;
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
}`,yp=`uniform float rotation;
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
}`,bp=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Wu,alphahash_pars_fragment:Xu,alphamap_fragment:qu,alphamap_pars_fragment:Yu,alphatest_fragment:$u,alphatest_pars_fragment:Ku,aomap_fragment:Zu,aomap_pars_fragment:Ju,batching_pars_vertex:Qu,batching_vertex:ju,begin_vertex:td,beginnormal_vertex:ed,bsdfs:id,iridescence_fragment:nd,bumpmap_pars_fragment:sd,clipping_planes_fragment:od,clipping_planes_pars_fragment:rd,clipping_planes_pars_vertex:ad,clipping_planes_vertex:ld,color_fragment:cd,color_pars_fragment:hd,color_pars_vertex:ud,color_vertex:dd,common:fd,defaultnormal_vertex:pd,displacementmap_pars_vertex:md,displacementmap_vertex:gd,emissivemap_fragment:_d,emissivemap_pars_fragment:vd,colorspace_fragment:xd,colorspace_pars_fragment:Md,envmap_fragment:Sd,envmap_common_pars_fragment:yd,envmap_pars_fragment:bd,envmap_pars_vertex:wd,envmap_physical_pars_fragment:Ud,envmap_vertex:Ed,fog_vertex:Td,fog_pars_vertex:Ad,fog_fragment:Rd,fog_pars_fragment:Cd,gradientmap_pars_fragment:Pd,lightmap_pars_fragment:Ld,lights_lambert_fragment:Id,lights_lambert_pars_fragment:Dd,lights_pars_begin:Nd,lights_toon_fragment:Fd,lights_toon_pars_fragment:Od,lights_phong_fragment:kd,lights_phong_pars_fragment:Bd,lights_physical_fragment:zd,lights_physical_pars_fragment:Gd,lights_fragment_begin:Hd,lights_fragment_maps:Vd,lights_fragment_end:Wd,lightprobes_pars_fragment:Xd,logdepthbuf_fragment:qd,logdepthbuf_pars_fragment:Yd,logdepthbuf_pars_vertex:$d,logdepthbuf_vertex:Kd,map_fragment:Zd,map_pars_fragment:Jd,map_particle_fragment:Qd,map_particle_pars_fragment:jd,metalnessmap_fragment:tf,metalnessmap_pars_fragment:ef,morphinstance_vertex:nf,morphcolor_vertex:sf,morphnormal_vertex:of,morphtarget_pars_vertex:rf,morphtarget_vertex:af,normal_fragment_begin:lf,normal_fragment_maps:cf,normal_pars_fragment:hf,normal_pars_vertex:uf,normal_vertex:df,normalmap_pars_fragment:ff,clearcoat_normal_fragment_begin:pf,clearcoat_normal_fragment_maps:mf,clearcoat_pars_fragment:gf,iridescence_pars_fragment:_f,opaque_fragment:vf,packing:xf,premultiplied_alpha_fragment:Mf,project_vertex:Sf,dithering_fragment:yf,dithering_pars_fragment:bf,roughnessmap_fragment:wf,roughnessmap_pars_fragment:Ef,shadowmap_pars_fragment:Tf,shadowmap_pars_vertex:Af,shadowmap_vertex:Rf,shadowmask_pars_fragment:Cf,skinbase_vertex:Pf,skinning_pars_vertex:Lf,skinning_vertex:If,skinnormal_vertex:Df,specularmap_fragment:Nf,specularmap_pars_fragment:Uf,tonemapping_fragment:Ff,tonemapping_pars_fragment:Of,transmission_fragment:kf,transmission_pars_fragment:Bf,uv_pars_fragment:zf,uv_pars_vertex:Gf,uv_vertex:Hf,worldpos_vertex:Vf,background_vert:Wf,background_frag:Xf,backgroundCube_vert:qf,backgroundCube_frag:Yf,cube_vert:$f,cube_frag:Kf,depth_vert:Zf,depth_frag:Jf,distance_vert:Qf,distance_frag:jf,equirect_vert:tp,equirect_frag:ep,linedashed_vert:ip,linedashed_frag:np,meshbasic_vert:sp,meshbasic_frag:op,meshlambert_vert:rp,meshlambert_frag:ap,meshmatcap_vert:lp,meshmatcap_frag:cp,meshnormal_vert:hp,meshnormal_frag:up,meshphong_vert:dp,meshphong_frag:fp,meshphysical_vert:pp,meshphysical_frag:mp,meshtoon_vert:gp,meshtoon_frag:_p,points_vert:vp,points_frag:xp,shadow_vert:Mp,shadow_frag:Sp,sprite_vert:yp,sprite_frag:bp},_t={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Si={basic:{uniforms:Ze([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ze([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ze([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ze([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ze([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Pt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ze([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ze([_t.points,_t.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ze([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ze([_t.common,_t.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ze([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ze([_t.sprite,_t.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:Ze([_t.common,_t.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:Ze([_t.lights,_t.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Si.physical={uniforms:Ze([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const Ws={r:0,b:0,g:0},wp=new pe,kc=new Ot;kc.set(-1,0,0,0,1,0,0,0,1);function Ep(s,t,e,i,n,o){const r=new Pt(0);let a=n===!0?0:1,l,c,h=null,f=0,u=null;function d(x){let w=x.isScene===!0?x.background:null;if(w&&w.isTexture){const y=x.backgroundBlurriness>0;w=t.get(w,y)}return w}function g(x){let w=!1;const y=d(x);y===null?p(r,a):y&&y.isColor&&(p(y,1),w=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(x,w){const y=d(w);y&&y.isCubeTexture?(c===void 0&&(c=new et(new se(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:Gn(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wp.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kc),c.material.toneMapped=jt.getTransfer(y.colorSpace)!==he,(h!==y||f!==y.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new et(new ne(2,2),new zi({name:"BackgroundMaterial",uniforms:Gn(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=jt.getTransfer(y.colorSpace)!==he,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,w){x.getRGB(Ws,Dc(s)),e.buffers.color.setClear(Ws.r,Ws.g,Ws.b,w,o)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(x,w=1){r.set(x),a=w,p(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(r,a)},render:g,addToRenderList:_,dispose:m}}function Tp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null);let o=n,r=!1;function a(N,U,G,I,H){let $=!1;const B=f(N,I,G,U);o!==B&&(o=B,c(o.object)),$=d(N,I,G,H),$&&g(N,I,G,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),($||r)&&(r=!1,y(N,U,G,I),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function h(N){return s.deleteVertexArray(N)}function f(N,U,G,I){const H=I.wireframe===!0;let $=i[U.id];$===void 0&&($={},i[U.id]=$);const B=N.isInstancedMesh===!0?N.id:0;let nt=$[B];nt===void 0&&(nt={},$[B]=nt);let X=nt[G.id];X===void 0&&(X={},nt[G.id]=X);let tt=X[H];return tt===void 0&&(tt=u(l()),X[H]=tt),tt}function u(N){const U=[],G=[],I=[];for(let H=0;H<e;H++)U[H]=0,G[H]=0,I[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:G,attributeDivisors:I,object:N,attributes:{},index:null}}function d(N,U,G,I){const H=o.attributes,$=U.attributes;let B=0;const nt=G.getAttributes();for(const X in nt)if(nt[X].location>=0){const it=H[X];let Et=$[X];if(Et===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(Et=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(Et=N.instanceColor)),it===void 0||it.attribute!==Et||Et&&it.data!==Et.data)return!0;B++}return o.attributesNum!==B||o.index!==I}function g(N,U,G,I){const H={},$=U.attributes;let B=0;const nt=G.getAttributes();for(const X in nt)if(nt[X].location>=0){let it=$[X];it===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(it=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(it=N.instanceColor));const Et={};Et.attribute=it,it&&it.data&&(Et.data=it.data),H[X]=Et,B++}o.attributes=H,o.attributesNum=B,o.index=I}function _(){const N=o.newAttributes;for(let U=0,G=N.length;U<G;U++)N[U]=0}function p(N){m(N,0)}function m(N,U){const G=o.newAttributes,I=o.enabledAttributes,H=o.attributeDivisors;G[N]=1,I[N]===0&&(s.enableVertexAttribArray(N),I[N]=1),H[N]!==U&&(s.vertexAttribDivisor(N,U),H[N]=U)}function x(){const N=o.newAttributes,U=o.enabledAttributes;for(let G=0,I=U.length;G<I;G++)U[G]!==N[G]&&(s.disableVertexAttribArray(G),U[G]=0)}function w(N,U,G,I,H,$,B){B===!0?s.vertexAttribIPointer(N,U,G,H,$):s.vertexAttribPointer(N,U,G,I,H,$)}function y(N,U,G,I){_();const H=I.attributes,$=G.getAttributes(),B=U.defaultAttributeValues;for(const nt in $){const X=$[nt];if(X.location>=0){let tt=H[nt];if(tt===void 0&&(nt==="instanceMatrix"&&N.instanceMatrix&&(tt=N.instanceMatrix),nt==="instanceColor"&&N.instanceColor&&(tt=N.instanceColor)),tt!==void 0){const it=tt.normalized,Et=tt.itemSize,kt=t.get(tt);if(kt===void 0)continue;const Z=kt.buffer,vt=kt.type,yt=kt.bytesPerElement,Lt=vt===s.INT||vt===s.UNSIGNED_INT||tt.gpuType===ia;if(tt.isInterleavedBufferAttribute){const xt=tt.data,Gt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,ye=tt.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Dt=0;Dt<X.locationSize;Dt++)m(X.location+Dt,xt.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Dt=0;Dt<X.locationSize;Dt++)p(X.location+Dt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Dt=0;Dt<X.locationSize;Dt++)w(X.location+Dt,Et/X.locationSize,vt,it,Gt*yt,(ye+Et/X.locationSize*Dt)*yt,Lt)}else{if(tt.isInstancedBufferAttribute){for(let xt=0;xt<X.locationSize;xt++)m(X.location+xt,tt.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let xt=0;xt<X.locationSize;xt++)p(X.location+xt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let xt=0;xt<X.locationSize;xt++)w(X.location+xt,Et/X.locationSize,vt,it,Et*yt,Et/X.locationSize*xt*yt,Lt)}}else if(B!==void 0){const it=B[nt];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(X.location,it);break;case 3:s.vertexAttrib3fv(X.location,it);break;case 4:s.vertexAttrib4fv(X.location,it);break;default:s.vertexAttrib1fv(X.location,it)}}}}x()}function T(){L();for(const N in i){const U=i[N];for(const G in U){const I=U[G];for(const H in I){const $=I[H];for(const B in $)h($[B].object),delete $[B];delete I[H]}}delete i[N]}}function E(N){if(i[N.id]===void 0)return;const U=i[N.id];for(const G in U){const I=U[G];for(const H in I){const $=I[H];for(const B in $)h($[B].object),delete $[B];delete I[H]}}delete i[N.id]}function v(N){for(const U in i){const G=i[U];for(const I in G){const H=G[I];if(H[N.id]===void 0)continue;const $=H[N.id];for(const B in $)h($[B].object),delete $[B];delete H[N.id]}}}function b(N){for(const U in i){const G=i[U],I=N.isInstancedMesh===!0?N.id:0,H=G[I];if(H!==void 0){for(const $ in H){const B=H[$];for(const nt in B)h(B[nt].object),delete B[nt];delete H[$]}delete G[I],Object.keys(G).length===0&&delete i[U]}}}function L(){C(),r=!0,o!==n&&(o=n,c(o.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:L,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function Ap(s,t,e){let i;function n(l){i=l}function o(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function r(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=n,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function Rp(s,t,e,i){let n;function o(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(v){return!(v!==bi&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){const b=v===Ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ni&&v!==yi&&!b&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:y,maxSamples:T,samples:E}}function Cp(s){const t=this;let e=null,i=0,n=!1,o=!1;const r=new Ki,a=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||i!==0||n;return n=u,i=f.length,d},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const g=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,m=s.get(f);if(!n||g===null||g.length===0||o&&!p)o?h(null):c();else{const x=o?0:i,w=x*4;let y=m.clippingState||null;l.value=y,y=h(g,u,w,d);for(let T=0;T!==w;++T)y[T]=e[T];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,g){const _=f!==null?f.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const m=d+_*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,y=d;w!==_;++w,y+=4)r.copy(f[w]).applyMatrix4(x,a),r.normal.toArray(p,y),p[y+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}class Ma extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Pc(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new se(5,5,5),o=new zi({name:"CubemapFromEquirect",uniforms:Gn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qe,blending:Nn});o.uniforms.tEquirect.value=e;const r=new et(n,o),a=e.minFilter;return e.minFilter===Ji&&(e.minFilter=ke),new Jr(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(o)}}const Ml=256,Pp=3,Lp=20,Bc=256,zc=16,Ip=3,Dp=new R,Np=new Pt;class _o{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Jr(1,10,null),this._boxMesh=new et(new se(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,o={}){const{size:r=256,position:a=Dp}=o,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Np));const p=new Jr(i,n,h);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ml,Sc(t))}_fromTexture(t,e){t.mapping===kn||t.mapping===cs?this._setSize(t.image.length===0?Ml:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Sl(t,!1,!1),i=Math.log2(t)-Pp;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Sl(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const n=this._boxMesh,o=this._cubeCamera;n.material=i,o.renderTarget=t,o.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),o.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===kn||t.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=bl()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yl()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Up(),this._integrationMaterial=Fp());const e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/zc);for(let r=0;r<=i;r++){const a=_o.lodToRoughness(r,i);if(r>i-Ip)o.roughness.value=a,this._renderCube(t,r,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(Bc*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Op());const i=this._blurMaterial,n=i.uniforms,o=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=o.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(o,0,i)}}function Sl(s,t,e){return new Ma(s,{minFilter:Ji,generateMipmaps:t,type:Ri,colorSpace:ho,depthBuffer:e})}function ms(s,t,e){return new zi({name:s,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:qe,blending:Nn,depthTest:!1,depthWrite:!1})}function Up(){return ms("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bc}u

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
	`)}function Fp(){return ms("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zc}},`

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
	`)}function Op(){return ms("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Lp}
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
	`)}function yl(){return ms("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bl(){return ms("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function kp(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,d=!1){return u==null?null:d?r(u):o(u)}function o(u){if(u&&u.isTexture){const d=u.mapping;if(d===Co||d===Po)if(t.has(u)){const g=t.get(u).texture;return a(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const _=new Ma(g.height);return _.fromEquirectangularTexture(s,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const d=u.mapping,g=d===Co||d===Po,_=d===kn||d===cs;if(g||_){let p=e.get(u);const m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new _o(s)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{const x=u.image;return g&&x&&x.height>0||_&&x&&l(x)?(i===null&&(i=new _o(s)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===Co?u.mapping=kn:d===Po&&(u.mapping=cs),u}function l(u){let d=0;const g=6;for(let _=0;_<g;_++)u[_]!==void 0&&d++;return d===g}function c(u){const d=u.target;d.removeEventListener("dispose",c);const g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){const d=u.target;d.removeEventListener("dispose",h);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:f}}function Bp(s){const t={};function e(i){if(t[i]!==void 0)return t[i];const n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&so("WebGLRenderer: "+i+" extension not supported."),n}}}function zp(s,t,e,i){const n={},o=new WeakMap,r=new FinalizationRegistry(g=>delete n[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(const p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete n[g.id],r.unregister(g);const _=o.get(g);_&&(t.remove(_),o.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return n[_.id]!==void 0||(_.addEventListener("dispose",a),n[_.id]=new WeakRef(_),r.register(_,_.id,_),e.memory.geometries++),_}function h(g){const _=g.attributes;for(const p in _)t.update(_[p],s.ARRAY_BUFFER)}function f(g){const _=g.index,p=g.attributes.position;let m=0;if(p===void 0)return;const x=_!==null?_.array.length:p.array.length/3-1,w=p.count>=65535?Ec:wc,y=new w(Math.ceil(x/3)*6,1),T=y.array;if(_!==null){const v=_.array;m=_.version;for(let b=0,L=0;b<x;b+=3){const C=v[b+0],N=v[b+1],U=v[b+2];T[L++]=C,T[L++]=N,T[L++]=N,T[L++]=U,T[L++]=U,T[L++]=C}}else{m=p.version;for(let v=0,b=0;v<x;v+=3){const L=v+0,C=v+1,N=v+2;T[b++]=L,T[b++]=C,T[b++]=C,T[b++]=N,T[b++]=N,T[b++]=L}}y.version=m;const E=o.get(g);E&&t.remove(E),o.set(g,y)}function u(g){const _=o.get(g);if(_){const p=g.index;p!==null&&_.version<p.version&&f(g)}else f(g);return o.get(g)}function d(){for(const g in n){const _=n[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Gp(s,t,e){let i;function n(f){i=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function l(f,u){s.drawElements(i,u,o,f*r),e.update(u,i,1)}function c(f,u,d){d!==0&&(s.drawElementsInstanced(i,u,o,f*r,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,o,f,0,d);let _=0;for(let p=0;p<d;p++)_+=u[p];e.update(_,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Hp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=a*(o/3);break;case s.LINES:e.lines+=a*(o/2);break;case s.LINE_STRIP:e.lines+=a*(o-1);break;case s.LINE_LOOP:e.lines+=a*o;break;case s.POINTS:e.points+=a*o;break;default:oe("WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Vp(s,t,e){const i=new WeakMap,n=new Me;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=i.get(a);if(u===void 0||u.count!==f){let C=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",C)};var d=C;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),p===!0&&(y=3);let T=a.attributes.position.count*y,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const v=new Float32Array(T*E*4*f),b=new yc(v,T,E,f);b.type=yi,b.needsUpdate=!0;const L=y*4;for(let N=0;N<f;N++){const U=m[N],G=x[N],I=w[N],H=T*E*4*N;for(let $=0;$<U.count;$++){const B=$*L;g===!0&&(n.fromBufferAttribute(U,$),v[H+B+0]=n.x,v[H+B+1]=n.y,v[H+B+2]=n.z,v[H+B+3]=0),_===!0&&(n.fromBufferAttribute(G,$),v[H+B+4]=n.x,v[H+B+5]=n.y,v[H+B+6]=n.z,v[H+B+7]=0),p===!0&&(n.fromBufferAttribute(I,$),v[H+B+8]=n.x,v[H+B+9]=n.y,v[H+B+10]=n.z,v[H+B+11]=I.itemSize===4?n.w:1)}}u={count:f,texture:b,size:new ut(T,E)},i.set(a,u),a.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:o}}function Wp(s,t,e,i,n){let o=new WeakMap;function r(c){const h=n.render.frame,f=c.geometry,u=t.get(c,f);if(o.get(u)!==h&&(t.update(u),o.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),o.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;o.get(d)!==h&&(d.update(),o.set(d,h))}return u}function a(){o=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}const Xp={[nc]:"LINEAR_TONE_MAPPING",[sc]:"REINHARD_TONE_MAPPING",[oc]:"CINEON_TONE_MAPPING",[ea]:"ACES_FILMIC_TONE_MAPPING",[ac]:"AGX_TONE_MAPPING",[lc]:"NEUTRAL_TONE_MAPPING",[rc]:"CUSTOM_TONE_MAPPING"};function qp(s,t,e,i,n,o){const r=new wi(t,e,{type:s,depthBuffer:n,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new Ie;h.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new te([0,2,0,0,2,0],2));const f=new Iu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new et(h,f),d=new Fc(-1,1,1,-1,0,1);let g=null,_=null,p=!1,m,x=null,w=[],y=!1;this.setSize=function(T,E){r.setSize(T,E),a!==null&&a.setSize(T,E),l!==null&&l.setSize(T,E);for(let v=0;v<w.length;v++){const b=w[v];b.setSize&&b.setSize(T,E)}},this.setEffects=function(T){w=T,y=w.length>0&&w[0].isRenderPass===!0;const E=r.width,v=r.height;w.length>0&&a===null&&(a=new wi(E,v,{type:Ri,depthBuffer:!1,stencilBuffer:!1}),l=new wi(E,v,{type:Ri,depthBuffer:!1,stencilBuffer:!1}));const b=n===!0&&w.some(L=>L.needsDepthTexture===!0);b!==(r.depthTexture!==null)&&(b===!0&&c===null&&(c=new zn(E,v),o===!0&&(c.format=Qi,c.type=Bn)),r.dispose(),r.depthTexture=b?c:null,r.resolveDepthBuffer=b,r.storeMultisampledDepthBuffer=b);for(let L=0;L<w.length;L++){const C=w[L];C.setSize&&C.setSize(E,v),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,E){if(p||T.toneMapping===Oi&&w.length===0)return!1;if(x=E,E!==null){const v=E.width,b=E.height;(r.width!==v||r.height!==b)&&this.setSize(v,b)}return y===!1&&T.setRenderTarget(r),m=T.toneMapping,T.toneMapping=Oi,!0},this.hasRenderPass=function(){return y},this.end=function(T,E){T.toneMapping=m,p=!0;let v=r,b=a;for(let L=0;L<w.length;L++){const C=w[L];C.enabled!==!1&&(C.render(T,b,v,E),C.needsSwap!==!1&&(v=b,b=b===a?l:a))}if(g!==T.outputColorSpace||_!==T.toneMapping){g=T.outputColorSpace,_=T.toneMapping,f.defines={},jt.getTransfer(g)===he&&(f.defines.SRGB_TRANSFER="");const L=Xp[_];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(x),T.render(u,d),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}const Gc=new Ye,Hc=new zn(1,1),Vc=new Lc(1),Wc=new yc,Xc=new ru,qc=new Pc,wl=[],El=[],Tl=new Float32Array(16),Al=new Float32Array(9),Rl=new Float32Array(4);function Vn(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let o=wl[n];if(o===void 0&&(o=new Float32Array(n),wl[n]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,s[r].toArray(o,a)}return o}function Pe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Le(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function bo(s,t){let e=El[t];e===void 0&&(e=new Int32Array(t),El[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Yp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function $p(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2fv(this.addr,t),Le(e,t)}}function Kp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;s.uniform3fv(this.addr,t),Le(e,t)}}function Zp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4fv(this.addr,t),Le(e,t)}}function Jp(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Rl.set(i),s.uniformMatrix2fv(this.addr,!1,Rl),Le(e,i)}}function Qp(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Al.set(i),s.uniformMatrix3fv(this.addr,!1,Al),Le(e,i)}}function jp(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Tl.set(i),s.uniformMatrix4fv(this.addr,!1,Tl),Le(e,i)}}function tm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function em(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2iv(this.addr,t),Le(e,t)}}function im(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3iv(this.addr,t),Le(e,t)}}function nm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4iv(this.addr,t),Le(e,t)}}function sm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2uiv(this.addr,t),Le(e,t)}}function rm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3uiv(this.addr,t),Le(e,t)}}function am(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4uiv(this.addr,t),Le(e,t)}}function wo(s){return s.version===0&&(s.compareFunction=vc,s.needsUpdate=!0),s}function lm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let o;this.type===s.SAMPLER_2D_SHADOW?o=wo(Hc):o=Gc,e.setTexture2D(t||o,n)}function cm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Xc,n)}function hm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let o;this.type===s.SAMPLER_CUBE_SHADOW?o=wo(Vc):o=qc,e.setTextureCube(t||o,n)}function um(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Wc,n)}function dm(s){switch(s){case 5126:return Yp;case 35664:return $p;case 35665:return Kp;case 35666:return Zp;case 35674:return Jp;case 35675:return Qp;case 35676:return jp;case 5124:case 35670:return tm;case 35667:case 35671:return em;case 35668:case 35672:return im;case 35669:case 35673:return nm;case 5125:return sm;case 36294:return om;case 36295:return rm;case 36296:return am;case 35678:case 36198:case 36298:case 36306:case 35682:return lm;case 35679:case 36299:case 36307:return cm;case 35680:case 36300:case 36308:case 36293:return hm;case 36289:case 36303:case 36311:case 36292:return um}}function fm(s,t){s.uniform1fv(this.addr,t)}function pm(s,t){const e=Vn(t,this.size,2);s.uniform2fv(this.addr,e)}function mm(s,t){const e=Vn(t,this.size,3);s.uniform3fv(this.addr,e)}function gm(s,t){const e=Vn(t,this.size,4);s.uniform4fv(this.addr,e)}function _m(s,t){const e=Vn(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function vm(s,t){const e=Vn(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function xm(s,t){const e=Vn(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Mm(s,t){s.uniform1iv(this.addr,t)}function Sm(s,t){s.uniform2iv(this.addr,t)}function ym(s,t){s.uniform3iv(this.addr,t)}function bm(s,t){s.uniform4iv(this.addr,t)}function wm(s,t){s.uniform1uiv(this.addr,t)}function Em(s,t){s.uniform2uiv(this.addr,t)}function Tm(s,t){s.uniform3uiv(this.addr,t)}function Am(s,t){s.uniform4uiv(this.addr,t)}function Rm(s,t,e){const i=this.cache,n=t.length,o=bo(e,n);Pe(i,o)||(s.uniform1iv(this.addr,o),Le(i,o));let r;this.type===s.SAMPLER_2D_SHADOW?r=wo(Hc):r=Gc;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||r,o[a])}function Cm(s,t,e){const i=this.cache,n=t.length,o=bo(e,n);Pe(i,o)||(s.uniform1iv(this.addr,o),Le(i,o));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||Xc,o[r])}function Pm(s,t,e){const i=this.cache,n=t.length,o=bo(e,n);Pe(i,o)||(s.uniform1iv(this.addr,o),Le(i,o));let r;this.type===s.SAMPLER_CUBE_SHADOW?r=wo(Vc):r=qc;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||r,o[a])}function Lm(s,t,e){const i=this.cache,n=t.length,o=bo(e,n);Pe(i,o)||(s.uniform1iv(this.addr,o),Le(i,o));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||Wc,o[r])}function Im(s){switch(s){case 5126:return fm;case 35664:return pm;case 35665:return mm;case 35666:return gm;case 35674:return _m;case 35675:return vm;case 35676:return xm;case 5124:case 35670:return Mm;case 35667:case 35671:return Sm;case 35668:case 35672:return ym;case 35669:case 35673:return bm;case 5125:return wm;case 36294:return Em;case 36295:return Tm;case 36296:return Am;case 35678:case 36198:case 36298:case 36306:case 35682:return Rm;case 35679:case 36299:case 36307:return Cm;case 35680:case 36300:case 36308:case 36293:return Pm;case 36289:case 36303:case 36311:case 36292:return Lm}}class Dm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=dm(e.type)}}class Nm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Im(e.type)}}class Um{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let o=0,r=n.length;o!==r;++o){const a=n[o];a.setValue(t,e[a.id],i)}}}const sr=/(\w+)(\])?(\[|\.)?/g;function Cl(s,t){s.seq.push(t),s.map[t.id]=t}function Fm(s,t,e){const i=s.name,n=i.length;for(sr.lastIndex=0;;){const o=sr.exec(i),r=sr.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===n){Cl(e,c===void 0?new Dm(a,s,t):new Nm(a,s,t));break}else{let f=e.map[a];f===void 0&&(f=new Um(a),Cl(e,f)),e=f}}}class oo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);Fm(a,l,this)}const n=[],o=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(r):o.push(r);n.length>0&&(this.seq=n.concat(o))}setValue(t,e,i,n){const o=this.map[e];o!==void 0&&o.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,o=t.length;n!==o;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function Pl(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const Om=37297;let km=0;function Bm(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=n;r<o;r++){const a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}const Ll=new Ot;function zm(s){jt._getMatrix(Ll,jt.workingColorSpace,s);const t=`mat3( ${Ll.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(s)){case uo:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Il(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),o=(s.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+Bm(s.getShaderSource(t),a)}else return o}function Gm(s,t){const e=zm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Hm={[nc]:"Linear",[sc]:"Reinhard",[oc]:"Cineon",[ea]:"ACESFilmic",[ac]:"AgX",[lc]:"Neutral",[rc]:"Custom"};function Vm(s,t){const e=Hm[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Xs=new R;function Wm(){jt.getLuminanceCoefficients(Xs);const s=Xs.x.toFixed(4),t=Xs.y.toFixed(4),e=Xs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ts).join(`
`)}function qm(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ym(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const o=s.getActiveAttrib(t,n),r=o.name;let a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:s.getAttribLocation(t,r),locationSize:a}}return e}function ts(s){return s!==""}function Dl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const $m=/^[ \t]*#include +<([\w\d./]+)>/gm;function jr(s){return s.replace($m,Km)}function Km(s,t){const e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jr(e)}const Zm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ul(s){return s.replace(Zm,Jm)}function Jm(s,t,e,i){let n="";for(let o=parseInt(t);o<parseInt(e);o++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return n}function Fl(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}const Qm={[js]:"SHADOWMAP_TYPE_PCF",[jn]:"SHADOWMAP_TYPE_VSM"};function jm(s){return Qm[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const t0={[cs]:"ENVMAP_MODE_REFRACTION"};function e0(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":t0[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const i0={[ic]:"ENVMAP_BLENDING_MULTIPLY",[Eh]:"ENVMAP_BLENDING_MIX",[Th]:"ENVMAP_BLENDING_ADD"};function n0(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":i0[s.combine]||"ENVMAP_BLENDING_NONE"}function s0(s,t,e,i){const n=s.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=jm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=e0(e),f=n0(e),u=Xm(e),d=qm(o),g=n.createProgram();let _,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ts).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ts).join(`
`),p.length>0&&(p+=`
`)):(_=[Fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ts).join(`
`),p=[Fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?qt.tonemapping_pars_fragment:"",e.toneMapping!==Oi?Vm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Gm("linearToOutputTexel",e.outputColorSpace),Wm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ts).join(`
`)),r=jr(r),r=Dl(r,e),r=Nl(r,e),a=jr(a),a=Dl(a,e),a=Nl(a,e),r=Ul(r),a=Ul(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===za?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===za?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=m+_+r,w=m+p+a,y=Pl(n,n.VERTEX_SHADER,x),T=Pl(n,n.FRAGMENT_SHADER,w);n.attachShader(g,y),n.attachShader(g,T),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function E(C){if(s.debug.checkShaderErrors){const N=n.getProgramInfoLog(g)||"",U=n.getShaderInfoLog(y)||"",G=n.getShaderInfoLog(T)||"",I=N.trim(),H=U.trim(),$=G.trim();let B=!0,nt=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,y,T);else{const X=Il(n,y,"vertex"),tt=Il(n,T,"fragment");oe("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+X+`
`+tt)}else I!==""?Ut("WebGLProgram: Program Info Log:",I):(H===""||$==="")&&(nt=!1);nt&&(C.diagnostics={runnable:B,programLog:I,vertexShader:{log:H,prefix:_},fragmentShader:{log:$,prefix:p}})}n.deleteShader(y),n.deleteShader(T),v=new oo(n,g),b=Ym(n,g)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=n.getProgramParameter(g,Om)),L},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=km++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=T,this}let o0=0;class r0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new a0(t),e.set(t,i)),i}}class a0{constructor(t){this.id=o0++,this.code=t,this.usedTimes=0}}function l0(s){return s===mn||s===ao||s===lo}function c0(s,t,e,i,n,o){const r=new fa,a=new r0,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,b,L,C,N,U){const G=C.fog,I=N.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||H,$),nt=u[v.type];let X=i.precision;v.precision!==null&&(X=i.getMaxPrecision(v.precision),X!==v.precision&&Ut("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));const tt=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,it=tt!==void 0?tt.length:0;let Et=0;I.morphAttributes.position!==void 0&&(Et=1),I.morphAttributes.normal!==void 0&&(Et=2),I.morphAttributes.color!==void 0&&(Et=3);let kt,Z,vt,yt;if(nt){const gt=Si[nt];kt=gt.vertexShader,Z=gt.fragmentShader}else{kt=v.vertexShader,Z=v.fragmentShader;const gt=a.getVertexShaderStage(v),ce=a.getFragmentShaderStage(v);a.update(v,gt,ce),vt=gt.id,yt=ce.id}const Lt=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),Gt=N.isInstancedMesh===!0,ye=N.isBatchedMesh===!0,Dt=!!v.map,le=!!v.matcap,ue=!!B,Kt=ue&&B.isPMREMTexture===!0,Be=!!v.aoMap,Ee=!!v.lightMap,Qe=!!v.bumpMap&&v.wireframe===!1,ve=!!v.normalMap,vi=!!v.displacementMap,De=!!v.emissiveMap,si=!!v.metalnessMap,oi=!!v.roughnessMap,ri=v.anisotropy>0,F=v.clearcoat>0,ai=v.diffuseRoughness>0,ge=v.dispersion>0,_e=v.retroreflectivity>0,mt=v.iridescence>0,Te=v.sheen>0,It=v.transmission>0,Ft=ri&&!!v.anisotropyMap,A=F&&!!v.clearcoatMap,M=F&&!!v.clearcoatNormalMap,k=F&&!!v.clearcoatRoughnessMap,st=ai&&!!v.diffuseRoughnessMap,j=mt&&!!v.iridescenceMap,at=mt&&!!v.iridescenceThicknessMap,ft=Te&&!!v.sheenColorMap,Y=Te&&!!v.sheenRoughnessMap,K=!!v.specularMap,ct=!!v.specularColorMap,P=!!v.specularIntensityMap,J=It&&!!v.transmissionMap,q=It&&!!v.thicknessMap,ht=!!v.gradientMap,rt=!!v.alphaMap,lt=v.alphaTest>0,At=!!v.alphaHash,Xt=!!v.extensions;let ot=Oi;v.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(ot=s.toneMapping);const Rt=Kt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Wt={shaderID:nt,shaderType:v.type,shaderName:v.name,vertexShader:kt,fragmentShader:Z,defines:v.defines,customVertexShaderID:vt,customFragmentShaderID:yt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:ye,batchingColor:ye&&N._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&N.instanceColor!==null,instancingMorph:Gt&&N.morphTexture!==null,outputColorSpace:Lt===null?s.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Dt,matcap:le,envMap:ue,envMapMode:ue&&B.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?Rt.length-1:null,envMapSize:Kt?Rt[0].width:null,aoMap:Be,lightMap:Ee,bumpMap:Qe,normalMap:ve,displacementMap:vi,emissiveMap:De,normalMapObjectSpace:ve&&v.normalMapType===Ch,normalMapTangentSpace:ve&&v.normalMapType===co,packedNormalMap:ve&&v.normalMapType===co&&l0(v.normalMap.format),metalnessMap:si,roughnessMap:oi,anisotropy:ri,anisotropyMap:Ft,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:ai,diffuseRoughnessMap:st,dispersion:ge,retroreflection:_e,iridescence:mt,iridescenceMap:j,iridescenceThicknessMap:at,sheen:Te,sheenColorMap:ft,sheenRoughnessMap:Y,specularMap:K,specularColorMap:ct,specularIntensityMap:P,transmission:It,transmissionMap:J,thicknessMap:q,gradientMap:ht,opaque:v.transparent===!1&&v.blending===es&&v.alphaToCoverage===!1,alphaMap:rt,alphaTest:lt,alphaHash:At,combine:v.combine,mapUv:Dt&&d(v.map.channel),aoMapUv:Be&&d(v.aoMap.channel),lightMapUv:Ee&&d(v.lightMap.channel),bumpMapUv:Qe&&d(v.bumpMap.channel),normalMapUv:ve&&d(v.normalMap.channel),displacementMapUv:vi&&d(v.displacementMap.channel),emissiveMapUv:De&&d(v.emissiveMap.channel),metalnessMapUv:si&&d(v.metalnessMap.channel),roughnessMapUv:oi&&d(v.roughnessMap.channel),anisotropyMapUv:Ft&&d(v.anisotropyMap.channel),clearcoatMapUv:A&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:at&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:Y&&d(v.sheenRoughnessMap.channel),specularMapUv:K&&d(v.specularMap.channel),specularColorMapUv:ct&&d(v.specularColorMap.channel),specularIntensityMapUv:P&&d(v.specularIntensityMap.channel),transmissionMapUv:J&&d(v.transmissionMap.channel),thicknessMapUv:q&&d(v.thicknessMap.channel),alphaMapUv:rt&&d(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ve||ri),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(Dt||rt),fog:!!G,useFog:v.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&ve===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:Et,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:U.filter(gt=>gt.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:ot,decodeVideoTexture:Dt&&v.map.isVideoTexture===!0&&jt.getTransfer(v.map.colorSpace)===he,decodeVideoTextureEmissive:De&&v.emissiveMap.isVideoTexture===!0&&jt.getTransfer(v.emissiveMap.colorSpace)===he,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ge,flipSided:v.side===qe,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Xt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&v.extensions.multiDraw===!0||ye)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function _(v){const b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(const L in v.defines)b.push(L),b.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(p(b,v),m(b,v),b.push(s.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function p(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function m(v,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.diffuseRoughness&&r.enable(25),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function x(v){const b=u[v.type];let L;if(b){const C=Si[b];L=Cu.clone(C.uniforms)}else L=v.uniforms;return L}function w(v,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new s0(s,b,v,n),c.push(L),h.set(b,L)),L}function y(v){if(--v.usedTimes===0){const b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:x,acquireProgram:w,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:E}}function h0(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function i(r){s.delete(r)}function n(r,a,l){s.get(r)[a]=l}function o(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:o}}function u0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Ol(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function kl(){const s=[];let t=0;const e=[],i=[],n=[];function o(){t=0,e.length=0,i.length=0,n.length=0}function r(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,g,_,p,m){let x=s[t];return x===void 0?(x={id:u.id,object:u,geometry:d,material:g,materialVariant:r(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},s[t]=x):(x.id=u.id,x.object=u,x.geometry=d,x.material=g,x.materialVariant=r(u),x.groupOrder=_,x.renderOrder=u.renderOrder,x.z=p,x.group=m),t++,x}function l(u,d,g,_,p,m,x){x.reversedDepth===!0&&(p=-p);const w=a(u,d,g,_,p,m);g.transmission>0?i.push(w):g.transparent===!0?n.push(w):e.push(w)}function c(u,d,g,_,p,m){const x=a(u,d,g,_,p,m);g.transmission>0?i.unshift(x):g.transparent===!0?n.unshift(x):e.unshift(x)}function h(u,d){e.length>1&&e.sort(u||u0),i.length>1&&i.sort(d||Ol),n.length>1&&n.sort(d||Ol)}function f(){for(let u=t,d=s.length;u<d;u++){const g=s[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:o,push:l,unshift:c,finish:f,sort:h}}function d0(){let s=new WeakMap;function t(i,n){const o=s.get(i);let r;return o===void 0?(r=new kl,s.set(i,[r])):n>=o.length?(r=new kl,o.push(r)):r=o[n],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function f0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new R,color:new Pt};break;case"SpotLight":e={position:new R,direction:new R,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new R,halfWidth:new R,halfHeight:new R};break}return s[t.id]=e,e}}}function p0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let m0=0;function g0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function _0(s){const t=new f0,e=p0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);const n=new R,o=new pe,r=new pe;function a(c){let h=0,f=0,u=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let d=0,g=0,_=0,p=0,m=0,x=0,w=0,y=0,T=0,E=0,v=0,b=0,L=0,C=0;c.sort(g0);for(let U=0,G=c.length;U<G;U++){const I=c[U],H=I.color,$=I.intensity,B=I.distance;let nt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===mn?nt=I.shadow.map.texture:nt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=H.r*$,f+=H.g*$,u+=H.b*$;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],$);C++}else if(I.isSunLight){const X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const tt=I.shadow,it=e.get(I);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),i.sunShadow[g]=it,i.sunShadowMap[g]=nt;const Et=tt.getViewportCount();for(let kt=0;kt<Et;kt++)i.sunShadowMatrix[_+kt]=tt.getMatrix(kt),i.sunShadowCascade[_+kt]=tt._cascadeData[kt];_+=Et,g++}i.sun[d]=X,d++}else if(I.isDirectionalLight){const X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const tt=I.shadow,it=e.get(I);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize=tt.mapSize,i.directionalShadow[p]=it,i.directionalShadowMap[p]=nt,i.directionalShadowMatrix[p]=I.shadow.matrix,T++}i.directional[p]=X,p++}else if(I.isSpotLight){const X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(H).multiplyScalar($),X.distance=B,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[x]=X;const tt=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,tt.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[x]=tt.matrix,I.castShadow){const it=e.get(I);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize=tt.mapSize,i.spotShadow[x]=it,i.spotShadowMap[x]=nt,v++}x++}else if(I.isRectAreaLight){const X=t.get(I);X.color.copy(H).multiplyScalar($),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[w]=X,w++}else if(I.isPointLight){const X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){const tt=I.shadow,it=e.get(I);it.shadowIntensity=tt.intensity,it.shadowBias=tt.bias,it.shadowNormalBias=tt.normalBias,it.shadowRadius=tt.radius,it.shadowMapSize=tt.mapSize,it.shadowCameraNear=tt.camera.near,it.shadowCameraFar=tt.camera.far,i.pointShadow[m]=it,i.pointShadowMap[m]=nt,i.pointShadowMatrix[m]=I.shadow.matrix,E++}i.point[m]=X,m++}else if(I.isHemisphereLight){const X=t.get(I);X.skyColor.copy(I.color).multiplyScalar($),X.groundColor.copy(I.groundColor).multiplyScalar($),i.hemi[y]=X,y++}}w>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;const N=i.hash;(N.sunLength!==d||N.directionalLength!==p||N.pointLength!==m||N.spotLength!==x||N.rectAreaLength!==w||N.hemiLength!==y||N.numSunShadows!==g||N.numDirectionalShadows!==T||N.numPointShadows!==E||N.numSpotShadows!==v||N.numSpotMaps!==b||N.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=p,i.spot.length=x,i.rectArea.length=w,i.point.length=m,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=C,N.sunLength=d,N.directionalLength=p,N.pointLength=m,N.spotLength=x,N.rectAreaLength=w,N.hemiLength=y,N.numSunShadows=g,N.numDirectionalShadows=T,N.numPointShadows=E,N.numSpotShadows=v,N.numSpotMaps=b,N.numLightProbes=C,i.version=m0++)}function l(c,h){let f=0,u=0,d=0,g=0,_=0,p=0;const m=h.matrixWorldInverse;for(let x=0,w=c.length;x<w;x++){const y=c[x];if(y.isSunLight){const T=i.sun[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),f++}else if(y.isDirectionalLight){const T=i.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(m),u++}else if(y.isSpotLight){const T=i.spot[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(m),g++}else if(y.isRectAreaLight){const T=i.rectArea[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),r.identity(),o.copy(y.matrixWorld),o.premultiply(m),r.extractRotation(o),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),_++}else if(y.isPointLight){const T=i.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const T=i.hemi[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function Bl(s){const t=new _0(s),e=[],i=[],n=[];function o(f){h.camera=f,e.length=0,i.length=0,n.length=0}function r(f){f.isLightProbeGrid?n.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),n.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:a}}function v0(s){let t=new WeakMap;function e(n,o=0){const r=t.get(n);let a;return r===void 0?(a=new Bl(s),t.set(n,[a])):o>=r.length?(a=new Bl(s),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const x0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M0=`uniform sampler2D shadow_pass;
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
}`,S0=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],y0=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],zl=new pe,Qn=new R,or=new R;function b0(s,t,e){let i=new fs;const n=new ut,o=new ut,r=new Me,a=new Du,l=new Nu,c={},h=e.maxTextureSize,f={[Bi]:qe,[qe]:Bi,[Ge]:Ge},u=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:x0,fragmentShader:M0}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ie;g.setAttribute("position",new Ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new et(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=js;let m=this.type;this.render=function(E,v,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===jl&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=js);const L=s.getRenderTarget(),C=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Nn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const G=m!==this.type;G&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(H=>H.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,H=E.length;I<H;I++){const $=E[I],B=$.shadow;if(B===void 0){Ut("WebGLShadowMap:",$,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);const nt=B.getFrameExtents();n.multiply(nt),o.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(o.x=Math.floor(h/nt.x),n.x=o.x*nt.x,B.mapSize.x=o.x),n.y>h&&(o.y=Math.floor(h/nt.y),n.y=o.y*nt.y,B.mapSize.y=o.y));const X=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||G===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===jn){if($.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new wi(n.x,n.y,{format:mn,type:Ri,minFilter:ke,magFilter:ke,generateMipmaps:!1}),B.map.texture.name=$.name+".shadowMap",B.map.depthTexture=new zn(n.x,n.y,yi),B.map.depthTexture.name=$.name+".shadowMapDepth",B.map.depthTexture.format=ji,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Re,B.map.depthTexture.magFilter=Re}else $.isPointLight?(B.map=new Ma(n.x),B.map.depthTexture=new Lc(n.x,Ai)):(B.map=new wi(n.x,n.y),B.map.depthTexture=new zn(n.x,n.y,Ai)),B.map.depthTexture.name=$.name+".shadowMap",B.map.depthTexture.format=ji,this.type===js?(B.map.depthTexture.compareFunction=X?_c:gc,B.map.depthTexture.minFilter=ke,B.map.depthTexture.magFilter=ke):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Re,B.map.depthTexture.magFilter=Re);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);const tt=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();$.isPointLight!==!0&&B.updateMatrices($,b);const it=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let Et=0;Et<tt;Et++){const kt=B.getCamera(Et);if($.isPointLight){const Z=B.camera,vt=B.matrix,yt=$.distance||Z.far;yt!==Z.far&&(Z.far=yt,Z.updateProjectionMatrix()),Qn.setFromMatrixPosition($.matrixWorld),Z.position.copy(Qn),or.copy(Z.position),or.add(S0[Et]),Z.up.copy(y0[Et]),Z.lookAt(or),Z.updateMatrixWorld(),vt.makeTranslation(-Qn.x,-Qn.y,-Qn.z),zl.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(zl,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,Et),s.clear();else{Et===0&&(s.setRenderTarget(B.map),s.clear());const Z=B.getViewport(Et);r.set(o.x*Z.x,o.y*Z.y,o.x*Z.z,o.y*Z.w),U.viewport(r)}i=B.getFrustum(Et),y(v,b,kt,$,it,this.type)}B.isPointLightShadow!==!0&&this.type===jn&&x(B,b),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(L,C,N)};function x(E,v){const b=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new wi(n.x,n.y,{format:mn,type:Ri}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(v,null,b,u,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(v,null,b,d,_,null)}function w(E,v,b,L){let C=null;const N=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)C=N;else if(C=b.isPointLight===!0?l:a,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const U=C.uuid,G=v.uuid;let I=c[U];I===void 0&&(I={},c[U]=I);let H=I[G];H===void 0&&(H=C.clone(),I[G]=H,v.addEventListener("dispose",T)),C=H}if(C.visible=v.visible,C.wireframe=v.wireframe,L===jn?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:f[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const U=s.properties.get(C);U.light=b}return C}function y(E,v,b,L,C,N){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===jn)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);const I=t.update(E),H=E.material;if(Array.isArray(H)){const $=I.groups;for(let B=0,nt=$.length;B<nt;B++){const X=$[B],tt=H[X.materialIndex];if(tt&&tt.visible){const it=w(E,tt,L,N);E.onBeforeShadow(s,E,v,b,I,it,X),s.renderBufferDirect(b,null,I,it,E,X),E.onAfterShadow(s,E,v,b,I,it,X)}}}else if(H.visible){const $=w(E,H,L,N);E.onBeforeShadow(s,E,v,b,I,$,null),s.renderBufferDirect(b,null,I,$,E,null),E.onAfterShadow(s,E,v,b,I,$,null)}}const G=E.children;for(let I=0,H=G.length;I<H;I++)y(G[I],v,b,L,C,N)}function T(E){E.target.removeEventListener("dispose",T);for(const b in c){const L=c[b],C=E.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function w0(s,t){function e(){let P=!1;const J=new Me;let q=null;const ht=new Me(0,0,0,0);return{setMask:function(rt){q!==rt&&!P&&(s.colorMask(rt,rt,rt,rt),q=rt)},setLocked:function(rt){P=rt},setClear:function(rt,lt,At,Xt,ot){ot===!0&&(rt*=Xt,lt*=Xt,At*=Xt),J.set(rt,lt,At,Xt),ht.equals(J)===!1&&(s.clearColor(rt,lt,At,Xt),ht.copy(J))},reset:function(){P=!1,q=null,ht.set(-1,0,0,0)}}}function i(){let P=!1,J=!1,q=null,ht=null,rt=null;return{setReversed:function(lt){if(J!==lt){const At=t.get("EXT_clip_control");lt?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),J=lt;const Xt=rt;rt=null,this.setClear(Xt)}},getReversed:function(){return J},setTest:function(lt){lt?xt(s.DEPTH_TEST):Gt(s.DEPTH_TEST)},setMask:function(lt){q!==lt&&!P&&(s.depthMask(lt),q=lt)},setFunc:function(lt){if(J&&(lt=Bh[lt]),ht!==lt){switch(lt){case ur:s.depthFunc(s.NEVER);break;case dr:s.depthFunc(s.ALWAYS);break;case fr:s.depthFunc(s.LESS);break;case ls:s.depthFunc(s.LEQUAL);break;case pr:s.depthFunc(s.EQUAL);break;case mr:s.depthFunc(s.GEQUAL);break;case gr:s.depthFunc(s.GREATER);break;case _r:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ht=lt}},setLocked:function(lt){P=lt},setClear:function(lt){rt!==lt&&(rt=lt,J&&(lt=1-lt),s.clearDepth(lt))},reset:function(){P=!1,q=null,ht=null,rt=null,J=!1}}}function n(){let P=!1,J=null,q=null,ht=null,rt=null,lt=null,At=null,Xt=null,ot=null;return{setTest:function(Rt){P||(Rt?xt(s.STENCIL_TEST):Gt(s.STENCIL_TEST))},setMask:function(Rt){J!==Rt&&!P&&(s.stencilMask(Rt),J=Rt)},setFunc:function(Rt,Wt,gt){(q!==Rt||ht!==Wt||rt!==gt)&&(s.stencilFunc(Rt,Wt,gt),q=Rt,ht=Wt,rt=gt)},setOp:function(Rt,Wt,gt){(lt!==Rt||At!==Wt||Xt!==gt)&&(s.stencilOp(Rt,Wt,gt),lt=Rt,At=Wt,Xt=gt)},setLocked:function(Rt){P=Rt},setClear:function(Rt){ot!==Rt&&(s.clearStencil(Rt),ot=Rt)},reset:function(){P=!1,J=null,q=null,ht=null,rt=null,lt=null,At=null,Xt=null,ot=null}}}const o=new e,r=new i,a=new n;let l={};const c=new WeakMap;let h={},f={},u={},d=new WeakMap,g=[],_=null,p=!1,m=null,x=null,w=null,y=null,T=null,E=null,v=null,b=new Pt(0,0,0),L=0,C=!1,N=null,U=null,G=null,I=null,H=null;const $=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,nt=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=nt>=1):X.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=nt>=2);let tt=null,it={};const Et=s.getParameter(s.SCISSOR_BOX),kt=s.getParameter(s.VIEWPORT),Z=new Me().fromArray(Et),vt=new Me().fromArray(kt);function yt(P,J,q,ht){const rt=new Uint8Array(4),lt=s.createTexture();s.bindTexture(P,lt),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let At=0;At<q;At++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(J,0,s.RGBA,1,1,ht,0,s.RGBA,s.UNSIGNED_BYTE,rt):s.texImage2D(J+At,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,rt);return lt}const Lt={};Lt[s.TEXTURE_2D]=yt(s.TEXTURE_2D,s.TEXTURE_2D,1),Lt[s.TEXTURE_CUBE_MAP]=yt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[s.TEXTURE_2D_ARRAY]=yt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Lt[s.TEXTURE_3D]=yt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),xt(s.DEPTH_TEST),r.setFunc(ls),Qe(!1),ve(Fa),xt(s.CULL_FACE),Be(Nn);function xt(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function Gt(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function ye(P,J){return u[P]!==J?(s.bindFramebuffer(P,J),u[P]=J,P===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=J),P===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=J),!0):!1}function Dt(P,J){let q=g,ht=!1;if(P){q=d.get(J),q===void 0&&(q=[],d.set(J,q));const rt=P.textures;if(q.length!==rt.length||q[0]!==s.COLOR_ATTACHMENT0){for(let lt=0,At=rt.length;lt<At;lt++)q[lt]=s.COLOR_ATTACHMENT0+lt;q.length=rt.length,ht=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,ht=!0);ht&&s.drawBuffers(q)}function le(P){return _!==P?(s.useProgram(P),_=P,!0):!1}const ue={[Dn]:s.FUNC_ADD,[lh]:s.FUNC_SUBTRACT,[ch]:s.FUNC_REVERSE_SUBTRACT};ue[hh]=s.MIN,ue[uh]=s.MAX;const Kt={[dh]:s.ZERO,[fh]:s.ONE,[ph]:s.SRC_COLOR,[tc]:s.SRC_ALPHA,[Mh]:s.SRC_ALPHA_SATURATE,[vh]:s.DST_COLOR,[gh]:s.DST_ALPHA,[mh]:s.ONE_MINUS_SRC_COLOR,[ec]:s.ONE_MINUS_SRC_ALPHA,[xh]:s.ONE_MINUS_DST_COLOR,[_h]:s.ONE_MINUS_DST_ALPHA,[Sh]:s.CONSTANT_COLOR,[yh]:s.ONE_MINUS_CONSTANT_COLOR,[bh]:s.CONSTANT_ALPHA,[wh]:s.ONE_MINUS_CONSTANT_ALPHA};function Be(P,J,q,ht,rt,lt,At,Xt,ot,Rt){if(P===Nn){p===!0&&(Gt(s.BLEND),p=!1);return}if(p===!1&&(xt(s.BLEND),p=!0),P!==ah){if(P!==m||Rt!==C){if((x!==Dn||T!==Dn)&&(s.blendEquation(s.FUNC_ADD),x=Dn,T=Dn),Rt)switch(P){case es:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oa:s.blendFunc(s.ONE,s.ONE);break;case ka:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ba:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:oe("WebGLState: Invalid blending: ",P);break}else switch(P){case es:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ka:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ba:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",P);break}w=null,y=null,E=null,v=null,b.set(0,0,0),L=0,m=P,C=Rt}return}rt=rt||J,lt=lt||q,At=At||ht,(J!==x||rt!==T)&&(s.blendEquationSeparate(ue[J],ue[rt]),x=J,T=rt),(q!==w||ht!==y||lt!==E||At!==v)&&(s.blendFuncSeparate(Kt[q],Kt[ht],Kt[lt],Kt[At]),w=q,y=ht,E=lt,v=At),(Xt.equals(b)===!1||ot!==L)&&(s.blendColor(Xt.r,Xt.g,Xt.b,ot),b.copy(Xt),L=ot),m=P,C=!1}function Ee(P,J){P.side===Ge?Gt(s.CULL_FACE):xt(s.CULL_FACE);let q=P.side===qe;J&&(q=!q),Qe(q),P.blending===es&&P.transparent===!1?Be(Nn):Be(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),o.setMask(P.colorWrite);const ht=P.stencilWrite;a.setTest(ht),ht&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),De(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?xt(s.SAMPLE_ALPHA_TO_COVERAGE):Gt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(P){N!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),N=P)}function ve(P){P!==oh?(xt(s.CULL_FACE),P!==U&&(P===Fa?s.cullFace(s.BACK):P===rh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Gt(s.CULL_FACE),U=P}function vi(P){P!==G&&(B&&s.lineWidth(P),G=P)}function De(P,J,q){P?(xt(s.POLYGON_OFFSET_FILL),(I!==J||H!==q)&&(I=J,H=q,r.getReversed()&&(J=-J,q=-q),s.polygonOffset(J,q))):Gt(s.POLYGON_OFFSET_FILL)}function si(P){P?xt(s.SCISSOR_TEST):Gt(s.SCISSOR_TEST)}function oi(P){P===void 0&&(P=s.TEXTURE0+$-1),tt!==P&&(s.activeTexture(P),tt=P)}function ri(P,J,q){q===void 0&&(tt===null?q=s.TEXTURE0+$-1:q=tt);let ht=it[q];ht===void 0&&(ht={type:void 0,texture:void 0},it[q]=ht),(ht.type!==P||ht.texture!==J)&&(tt!==q&&(s.activeTexture(q),tt=q),s.bindTexture(P,J||Lt[P]),ht.type=P,ht.texture=J)}function F(){const P=it[tt];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ai(){try{s.compressedTexImage2D(...arguments)}catch(P){oe("WebGLState:",P)}}function ge(){try{s.compressedTexImage3D(...arguments)}catch(P){oe("WebGLState:",P)}}function _e(){try{s.texSubImage2D(...arguments)}catch(P){oe("WebGLState:",P)}}function mt(){try{s.texSubImage3D(...arguments)}catch(P){oe("WebGLState:",P)}}function Te(){try{s.compressedTexSubImage2D(...arguments)}catch(P){oe("WebGLState:",P)}}function It(){try{s.compressedTexSubImage3D(...arguments)}catch(P){oe("WebGLState:",P)}}function Ft(){try{s.texStorage2D(...arguments)}catch(P){oe("WebGLState:",P)}}function A(){try{s.texStorage3D(...arguments)}catch(P){oe("WebGLState:",P)}}function M(){try{s.texImage2D(...arguments)}catch(P){oe("WebGLState:",P)}}function k(){try{s.texImage3D(...arguments)}catch(P){oe("WebGLState:",P)}}function st(P){return f[P]!==void 0?f[P]:s.getParameter(P)}function j(P,J){f[P]!==J&&(s.pixelStorei(P,J),f[P]=J)}function at(P){Z.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function ft(P){vt.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),vt.copy(P))}function Y(P,J){let q=c.get(J);q===void 0&&(q=new WeakMap,c.set(J,q));let ht=q.get(P);ht===void 0&&(ht=s.getUniformBlockIndex(J,P.name),s.uniformBlockBinding(J,ht,ht),q.set(P,ht))}function K(P,J,q){const rt=c.get(J).get(P);l[rt]!==q&&(s.bindBufferBase(s.UNIFORM_BUFFER,rt,q),l[rt]=q)}function ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},tt=null,it={},u={},l={},d=new WeakMap,g=[],_=null,p=!1,m=null,x=null,w=null,y=null,T=null,E=null,v=null,b=new Pt(0,0,0),L=0,C=!1,N=null,U=null,G=null,I=null,H=null,Z.set(0,0,s.canvas.width,s.canvas.height),vt.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:xt,disable:Gt,bindFramebuffer:ye,drawBuffers:Dt,useProgram:le,setBlending:Be,setMaterial:Ee,setFlipSided:Qe,setCullFace:ve,setLineWidth:vi,setPolygonOffset:De,setScissorTest:si,activeTexture:oi,bindTexture:ri,unbindTexture:F,compressedTexImage2D:ai,compressedTexImage3D:ge,texImage2D:M,texImage3D:k,pixelStorei:j,getParameter:st,updateUBOMapping:Y,uniformBlockBinding:K,texStorage2D:Ft,texStorage3D:A,texSubImage2D:_e,texSubImage3D:mt,compressedTexSubImage2D:Te,compressedTexSubImage3D:It,scissor:at,viewport:ft,reset:ct}}function E0(s,t,e,i,n,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,f=new Set;let u;const d=new WeakMap,g=new Set,_=new FinalizationRegistry(A=>g.delete(A));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,M){return p?new OffscreenCanvas(A,M):fo("canvas")}function x(A,M,k){let st=1;const j=Ft(A);if((j.width>k||j.height>k)&&(st=k/Math.max(j.width,j.height)),st<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const at=Math.floor(st*j.width),ft=Math.floor(st*j.height);u===void 0&&(u=m(at,ft));const Y=M?m(at,ft):u;return Y.width=at,Y.height=ft,Y.getContext("2d").drawImage(A,0,0,at,ft),Ut("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+at+"x"+ft+")."),Y}else return"data"in A&&Ut("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function w(A){return A.generateMipmaps}function y(A){s.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(A,M,k,st,j,at=!1){if(A!==null){if(s[A]!==void 0)return s[A];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ft;st&&(ft=t.get("EXT_texture_norm16"),ft||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=M;if(M===s.RED&&(k===s.FLOAT&&(Y=s.R32F),k===s.HALF_FLOAT&&(Y=s.R16F),k===s.UNSIGNED_BYTE&&(Y=s.R8),k===s.UNSIGNED_SHORT&&ft&&(Y=ft.R16_EXT),k===s.SHORT&&ft&&(Y=ft.R16_SNORM_EXT)),M===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(Y=s.R8UI),k===s.UNSIGNED_SHORT&&(Y=s.R16UI),k===s.UNSIGNED_INT&&(Y=s.R32UI),k===s.BYTE&&(Y=s.R8I),k===s.SHORT&&(Y=s.R16I),k===s.INT&&(Y=s.R32I)),M===s.RG&&(k===s.FLOAT&&(Y=s.RG32F),k===s.HALF_FLOAT&&(Y=s.RG16F),k===s.UNSIGNED_BYTE&&(Y=s.RG8),k===s.UNSIGNED_SHORT&&ft&&(Y=ft.RG16_EXT),k===s.SHORT&&ft&&(Y=ft.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(Y=s.RG8UI),k===s.UNSIGNED_SHORT&&(Y=s.RG16UI),k===s.UNSIGNED_INT&&(Y=s.RG32UI),k===s.BYTE&&(Y=s.RG8I),k===s.SHORT&&(Y=s.RG16I),k===s.INT&&(Y=s.RG32I)),M===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),k===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),k===s.UNSIGNED_INT&&(Y=s.RGB32UI),k===s.BYTE&&(Y=s.RGB8I),k===s.SHORT&&(Y=s.RGB16I),k===s.INT&&(Y=s.RGB32I)),M===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),k===s.UNSIGNED_INT&&(Y=s.RGBA32UI),k===s.BYTE&&(Y=s.RGBA8I),k===s.SHORT&&(Y=s.RGBA16I),k===s.INT&&(Y=s.RGBA32I)),M===s.RGB&&(k===s.UNSIGNED_SHORT&&ft&&(Y=ft.RGB16_EXT),k===s.SHORT&&ft&&(Y=ft.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),M===s.RGBA){const K=at?uo:jt.getTransfer(j);k===s.FLOAT&&(Y=s.RGBA32F),k===s.HALF_FLOAT&&(Y=s.RGBA16F),k===s.UNSIGNED_BYTE&&(Y=K===he?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&ft&&(Y=ft.RGBA16_EXT),k===s.SHORT&&ft&&(Y=ft.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(A,M){let k;return A?M===null||M===Ai||M===Bn?k=s.DEPTH24_STENCIL8:M===yi?k=s.DEPTH32F_STENCIL8:M===hs&&(k=s.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ai||M===Bn?k=s.DEPTH_COMPONENT24:M===yi?k=s.DEPTH_COMPONENT32F:M===hs&&(k=s.DEPTH_COMPONENT16),k}function b(A,M){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==Re&&A.minFilter!==ke?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function L(A){const M=new WeakRef(A);i.get(A).__ref=M,g.add(M),_.register(A,M,M)}function C(A){const M=i.get(A).__ref;M!==void 0&&(g.delete(M),_.unregister(M))}function N(A){G(A.target)}function U(A){I(A.target)}function G(A){A.removeEventListener("dispose",N),C(A),$(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&f.delete(A)}function I(A){A.removeEventListener("dispose",U),C(A),nt(A)}function H(){for(const A of g){const M=A.deref();M!==void 0&&(M.isRenderTarget===!0?I(M):G(M))}g.clear(),f.clear()}function $(A){const M=i.get(A);if(M.__webglInit===void 0)return;const k=A.source,st=d.get(k);if(st){const j=st[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(A),Object.keys(st).length===0&&d.delete(k)}i.remove(A)}function B(A){const M=i.get(A);s.deleteTexture(M.__webglTexture);const k=A.source,st=d.get(k);delete st[M.__cacheKey],r.memory.textures--}function nt(A){const M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();const k=A.depthTexture;if(k&&k.renderTarget===A&&G(k),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let at=0;at<M.__webglFramebuffer[j].length;at++)s.deleteFramebuffer(M.__webglFramebuffer[j][at]);else s.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)s.deleteFramebuffer(M.__webglFramebuffer[j]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const st=A.textures;for(let j=0,at=st.length;j<at;j++){const ft=i.get(st[j]);ft.__webglTexture&&(s.deleteTexture(ft.__webglTexture),r.memory.textures--),i.remove(st[j])}i.remove(A)}let X=0;function tt(){X=0}function it(){return X}function Et(A){X=A}function kt(){const A=X;return A>=n.maxTextures&&Ut("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,A}function Z(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function vt(A,M){const k=i.get(A);if(A.isVideoTexture&&Te(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const st=A.image;if(st===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(k,A,M);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+M)}function yt(A,M){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Ee(k,A,M);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+M)}function Lt(A,M){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Ee(k,A,M);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+M)}function xt(A,M){const k=i.get(A);if(A.version>0&&k.__version!==A.version){Qe(k,A,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+M)}const Gt={[pn]:s.REPEAT,[Fi]:s.CLAMP_TO_EDGE,[vr]:s.MIRRORED_REPEAT},ye={[Re]:s.NEAREST,[Ah]:s.NEAREST_MIPMAP_NEAREST,[xs]:s.NEAREST_MIPMAP_LINEAR,[ke]:s.LINEAR,[Lo]:s.LINEAR_MIPMAP_NEAREST,[Ji]:s.LINEAR_MIPMAP_LINEAR},Dt={[Lh]:s.NEVER,[vc]:s.ALWAYS,[Ih]:s.LESS,[gc]:s.LEQUAL,[Dh]:s.EQUAL,[_c]:s.GEQUAL,[Nh]:s.GREATER,[Uh]:s.NOTEQUAL};function le(A,M){if(M.type===yi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===ke||M.magFilter===Lo||M.magFilter===xs||M.magFilter===Ji||M.minFilter===ke||M.minFilter===Lo||M.minFilter===xs||M.minFilter===Ji)&&Ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,Gt[M.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Gt[M.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Gt[M.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,ye[M.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,ye[M.minFilter]),M.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Dt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Re||M.minFilter!==xs&&M.minFilter!==Ji||M.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ue(A,M){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",N),L(M));const st=M.source;let j=d.get(st);j===void 0&&(j={},d.set(st,j));const at=Z(M);if(at!==A.__cacheKey){j[at]===void 0&&(j[at]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,k=!0),j[at].usedTimes++;const ft=j[A.__cacheKey];ft!==void 0&&(j[A.__cacheKey].usedTimes--,ft.usedTimes===0&&B(M)),A.__cacheKey=at,A.__webglTexture=j[at].texture}return k}function Kt(A,M,k){return Math.floor(Math.floor(A/k)/M)}function Be(A,M,k,st){const at=A.updateRanges;if(at.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,k,st,M.data);else{at.sort((P,J)=>P.start-J.start);let ft=0;for(let P=1;P<at.length;P++){const J=at[ft],q=at[P],ht=J.start+J.count,rt=Kt(q.start,M.width,4),lt=Kt(J.start,M.width,4);q.start<=ht+1&&rt===lt&&Kt(q.start+q.count-1,M.width,4)===rt?J.count=Math.max(J.count,q.start+q.count-J.start):(++ft,at[ft]=q)}at.length=ft+1;const Y=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),ct=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let P=0,J=at.length;P<J;P++){const q=at[P],ht=Math.floor(q.start/4),rt=Math.ceil(q.count/4),lt=ht%M.width,At=Math.floor(ht/M.width),Xt=rt,ot=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(s.UNPACK_SKIP_ROWS,At),e.texSubImage2D(s.TEXTURE_2D,0,lt,At,Xt,ot,k,st,M.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Y),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,ct)}}function Ee(A,M,k){let st=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(st=s.TEXTURE_3D);const j=ue(A,M),at=M.source;e.bindTexture(st,A.__webglTexture,s.TEXTURE0+k);const ft=i.get(at);if(at.version!==ft.__version||j===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const ot=jt.getPrimaries(jt.workingColorSpace),Rt=M.colorSpace===Ui?null:jt.getPrimaries(M.colorSpace),Wt=M.colorSpace===Ui||ot===Rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let K=x(M.image,!1,n.maxTextureSize);K=It(M,K);const ct=o.convert(M.format,M.colorSpace),P=o.convert(M.type);let J=E(M.internalFormat,ct,P,M.normalized,M.colorSpace,M.isVideoTexture);le(st,M);let q;const ht=M.mipmaps,rt=M.isVideoTexture!==!0,lt=ft.__version===void 0||j===!0,At=at.dataReady,Xt=b(M,K);if(M.isDepthTexture)J=v(M.format===Qi,M.type),lt&&(rt?e.texStorage2D(s.TEXTURE_2D,1,J,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,J,K.width,K.height,0,ct,P,null));else if(M.isDataTexture)if(ht.length>0){rt&&lt&&e.texStorage2D(s.TEXTURE_2D,Xt,J,ht[0].width,ht[0].height);for(let ot=0,Rt=ht.length;ot<Rt;ot++)q=ht[ot],rt?At&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,q.width,q.height,ct,P,q.data):e.texImage2D(s.TEXTURE_2D,ot,J,q.width,q.height,0,ct,P,q.data);M.generateMipmaps=!1}else rt?(lt&&e.texStorage2D(s.TEXTURE_2D,Xt,J,K.width,K.height),At&&Be(M,K,ct,P)):e.texImage2D(s.TEXTURE_2D,0,J,K.width,K.height,0,ct,P,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){rt&&lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Xt,J,ht[0].width,ht[0].height,K.depth);for(let ot=0,Rt=ht.length;ot<Rt;ot++)if(q=ht[ot],M.format!==bi)if(ct!==null)if(rt){if(At)if(M.layerUpdates.size>0){const Wt=xl(q.width,q.height,M.format,M.type);for(const gt of M.layerUpdates){const ce=q.data.subarray(gt*Wt/q.data.BYTES_PER_ELEMENT,(gt+1)*Wt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,gt,q.width,q.height,1,ct,ce)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,q.width,q.height,K.depth,ct,q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ot,J,q.width,q.height,K.depth,0,q.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?At&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,q.width,q.height,K.depth,ct,P,q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ot,J,q.width,q.height,K.depth,0,ct,P,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{rt&&lt&&e.texStorage2D(s.TEXTURE_2D,Xt,J,ht[0].width,ht[0].height);for(let ot=0,Rt=ht.length;ot<Rt;ot++)q=ht[ot],M.format!==bi?ct!==null?rt?At&&e.compressedTexSubImage2D(s.TEXTURE_2D,ot,0,0,q.width,q.height,ct,q.data):e.compressedTexImage2D(s.TEXTURE_2D,ot,J,q.width,q.height,0,q.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?At&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,q.width,q.height,ct,P,q.data):e.texImage2D(s.TEXTURE_2D,ot,J,q.width,q.height,0,ct,P,q.data)}else if(M.isDataArrayTexture)if(rt){if(lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Xt,J,K.width,K.height,K.depth),At)if(M.layerUpdates.size>0){const ot=xl(K.width,K.height,M.format,M.type);for(const Rt of M.layerUpdates){const Wt=K.data.subarray(Rt*ot/K.data.BYTES_PER_ELEMENT,(Rt+1)*ot/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Rt,K.width,K.height,1,ct,P,Wt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ct,P,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,J,K.width,K.height,K.depth,0,ct,P,K.data);else if(M.isData3DTexture)rt?(lt&&e.texStorage3D(s.TEXTURE_3D,Xt,J,K.width,K.height,K.depth),At&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ct,P,K.data)):e.texImage3D(s.TEXTURE_3D,0,J,K.width,K.height,K.depth,0,ct,P,K.data);else if(M.isFramebufferTexture){if(lt)if(rt)e.texStorage2D(s.TEXTURE_2D,Xt,J,K.width,K.height);else{let ot=K.width,Rt=K.height;for(let Wt=0;Wt<Xt;Wt++)e.texImage2D(s.TEXTURE_2D,Wt,J,ot,Rt,0,ct,P,null),ot>>=1,Rt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in s){const ot=s.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),K.parentNode!==ot){ot.appendChild(K),f.add(M),ot.onpaint=Rt=>{const Wt=Rt.changedElements;for(const gt of f)Wt.includes(gt.image)&&(gt.needsUpdate=!0)},ot.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,K);else{const Wt=s.RGBA,gt=s.RGBA,ce=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Wt,gt,ce,K)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ht.length>0){if(rt&&lt){const ot=Ft(ht[0]);e.texStorage2D(s.TEXTURE_2D,Xt,J,ot.width,ot.height)}for(let ot=0,Rt=ht.length;ot<Rt;ot++)q=ht[ot],rt?At&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,ct,P,q):e.texImage2D(s.TEXTURE_2D,ot,J,ct,P,q);M.generateMipmaps=!1}else if(rt){if(lt){const ot=Ft(K);e.texStorage2D(s.TEXTURE_2D,Xt,J,ot.width,ot.height)}At&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ct,P,K)}else e.texImage2D(s.TEXTURE_2D,0,J,ct,P,K);w(M)&&M.mipmapsAutoUpdate===!0&&y(st),ft.__version=at.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Qe(A,M,k){if(M.image.length!==6)return;const st=ue(A,M),j=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+k);const at=i.get(j);if(j.version!==at.__version||st===!0){e.activeTexture(s.TEXTURE0+k);const ft=jt.getPrimaries(jt.workingColorSpace),Y=M.colorSpace===Ui?null:jt.getPrimaries(M.colorSpace),K=M.colorSpace===Ui||ft===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const ct=M.isCompressedTexture||M.image[0].isCompressedTexture,P=M.image[0]&&M.image[0].isDataTexture,J=[];for(let gt=0;gt<6;gt++)!ct&&!P?J[gt]=x(M.image[gt],!0,n.maxCubemapSize):J[gt]=P?M.image[gt].image:M.image[gt],J[gt]=It(M,J[gt]);const q=J[0],ht=o.convert(M.format,M.colorSpace),rt=o.convert(M.type);let lt=E(M.internalFormat,ht,rt,M.normalized,M.colorSpace);const At=M.isVideoTexture!==!0,Xt=at.__version===void 0||st===!0,ot=j.dataReady;let Rt=b(M,q);le(s.TEXTURE_CUBE_MAP,M);let Wt;if(M.isDepthTexture){if(lt=v(M.format===Qi,M.type),Xt)if(At)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,lt,q.width,q.height);else for(let gt=0;gt<6;gt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,lt,q.width,q.height,0,ht,rt,null)}else if(ct){At&&Xt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Rt,lt,q.width,q.height);for(let gt=0;gt<6;gt++){Wt=J[gt].mipmaps;for(let ce=0;ce<Wt.length;ce++){const Ne=Wt[ce];M.format!==bi?ht!==null?At?ot&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ce,0,0,Ne.width,Ne.height,ht,Ne.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ce,lt,Ne.width,Ne.height,0,Ne.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ce,0,0,Ne.width,Ne.height,ht,rt,Ne.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ce,lt,Ne.width,Ne.height,0,ht,rt,Ne.data)}}}else{if(Wt=M.mipmaps,At&&Xt){Wt.length>0&&Rt++;const gt=Ft(J[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Rt,lt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(P){At?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,J[gt].width,J[gt].height,ht,rt,J[gt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,lt,J[gt].width,J[gt].height,0,ht,rt,J[gt].data);for(let ce=0;ce<Wt.length;ce++){const Hi=Wt[ce].image[gt].image;At?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ce+1,0,0,Hi.width,Hi.height,ht,rt,Hi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ce+1,lt,Hi.width,Hi.height,0,ht,rt,Hi.data)}}else{At?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ht,rt,J[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,lt,ht,rt,J[gt]);for(let ce=0;ce<Wt.length;ce++){const Ne=Wt[ce];At?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ce+1,0,0,ht,rt,Ne.image[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ce+1,lt,ht,rt,Ne.image[gt])}}}w(M)&&M.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),at.__version=j.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function ve(A,M,k,st,j,at){const ft=o.convert(k.format,k.colorSpace),Y=o.convert(k.type),K=E(k.internalFormat,ft,Y,k.normalized,k.colorSpace),ct=i.get(M),P=i.get(k);if(P.__renderTarget=M,!ct.__hasExternalTextures){const J=Math.max(1,M.width>>at),q=Math.max(1,M.height>>at);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,at,K,J,q,M.depth,0,ft,Y,null):e.texImage2D(j,at,K,J,q,0,ft,Y,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),mt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,j,P.__webglTexture,0,_e(M)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,j,P.__webglTexture,at),e.bindFramebuffer(s.FRAMEBUFFER,null)}function vi(A,M,k){if(s.bindRenderbuffer(s.RENDERBUFFER,A),M.depthBuffer){const st=M.depthTexture,j=st&&st.isDepthTexture?st.type:null,at=v(M.stencilBuffer,j),ft=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;mt(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e(M),at,M.width,M.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e(M),at,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,at,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,A)}else{const st=M.textures;for(let j=0;j<st.length;j++){const at=st[j],ft=o.convert(at.format,at.colorSpace),Y=o.convert(at.type),K=E(at.internalFormat,ft,Y,at.normalized,at.colorSpace);mt(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e(M),K,M.width,M.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e(M),K,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,K,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function De(A,M,k){const st=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=i.get(M.depthTexture);j.__renderTarget=M;const at=st?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||at.width!==M.width||at.height!==M.height)&&(at.width=M.width,at.height=M.height,M.depthTexture.needsUpdate=!0),st?xt(M.depthTexture,0):vt(M.depthTexture,0);const ft=j.__webglTexture,Y=_e(M),K=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,ct=M.depthTexture.format===Qi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===ji)mt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ct,K,ft,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,ct,K,ft,0);else if(M.depthTexture.format===Qi)mt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ct,K,ft,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,ct,K,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function si(A){const M=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const st=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),st){const j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,st.removeEventListener("dispose",j)};st.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=st}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let st=0;st<6;st++)De(M.__webglFramebuffer[st],A,st);else A.texture.mipmaps.length>0?De(M.__webglFramebuffer[0],A,0):De(M.__webglFramebuffer,A,0);else if(k){M.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[st]),M.__webglDepthbuffer[st]===void 0)M.__webglDepthbuffer[st]=s.createRenderbuffer(),vi(M.__webglDepthbuffer[st],A,!1);else{const j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=M.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,at)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),vi(M.__webglDepthbuffer,A,!1);else{const j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,at)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function oi(A,M,k){const st=i.get(A);M!==void 0&&ve(st.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&si(A)}function ri(A){const M=A.texture,k=i.get(A),st=i.get(M);A.addEventListener("dispose",U),L(A);const j=A.textures,at=A.isWebGLCubeRenderTarget===!0,ft=j.length>1;if(ft||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=M.version,r.memory.textures++),at){k.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0){k.__webglFramebuffer[Y]=[];for(let K=0;K<M.mipmaps.length;K++)k.__webglFramebuffer[Y][K]=s.createFramebuffer()}else k.__webglFramebuffer[Y]=s.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let Y=0;Y<M.mipmaps.length;Y++)k.__webglFramebuffer[Y]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(ft)for(let Y=0,K=j.length;Y<K;Y++){const ct=i.get(j[Y]);ct.__webglTexture===void 0&&(ct.__webglTexture=s.createTexture(),r.memory.textures++)}if(A.samples>0&&mt(A)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Y=0;Y<j.length;Y++){const K=j[Y];k.__webglColorRenderbuffer[Y]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[Y]);const ct=o.convert(K.format,K.colorSpace),P=o.convert(K.type),J=E(K.internalFormat,ct,P,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),q=_e(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,J,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,k.__webglColorRenderbuffer[Y])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),vi(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(at){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),le(s.TEXTURE_CUBE_MAP,M);for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)ve(k.__webglFramebuffer[Y][K],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else ve(k.__webglFramebuffer[Y],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);w(M)?y(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let Y=0,K=j.length;Y<K;Y++){const ct=j[Y],P=i.get(ct);let J=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,P.__webglTexture),le(J,ct),ve(k.__webglFramebuffer,A,ct,s.COLOR_ATTACHMENT0+Y,J,0),w(ct)&&y(J)}e.unbindTexture()}else{let Y=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Y=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Y,st.__webglTexture),le(Y,M),M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)ve(k.__webglFramebuffer[K],A,M,s.COLOR_ATTACHMENT0,Y,K);else ve(k.__webglFramebuffer,A,M,s.COLOR_ATTACHMENT0,Y,0);w(M)?y(Y):M.mipmaps.length>0&&s.texParameteri(Y,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&si(A)}function F(A){const M=A.textures;for(let k=0,st=M.length;k<st;k++){const j=M[k];if(w(j)&&j.mipmapsAutoUpdate===!0){const at=T(A),ft=i.get(j).__webglTexture;e.bindTexture(at,ft),y(at),e.unbindTexture()}}}const ai=[];function ge(A){if(A.samples>0){if(mt(A)===!1){const M=A.textures,k=A.width,st=A.height;let j=s.COLOR_BUFFER_BIT;const at=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=i.get(A),Y=M.length>1;if(Y)for(let ct=0;ct<M.length;ct++)e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ct=0;ct<M.length;ct++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),Y){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ft.__webglColorRenderbuffer[ct]);const P=i.get(M[ct]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,P,0)}s.blitFramebuffer(0,0,k,st,0,0,k,st,j,s.NEAREST),l===!0&&(ai.length=0,ai.push(s.COLOR_ATTACHMENT0+ct),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ai.push(at),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ai))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Y)for(let ct=0;ct<M.length;ct++){e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,ft.__webglColorRenderbuffer[ct]);const P=i.get(M[ct]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,P,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const M=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function _e(A){return Math.min(n.maxSamples,A.samples)}function mt(A){const M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Te(A){const M=r.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function It(A,M){const k=A.colorSpace,st=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==ho&&k!==Ui&&(jt.getTransfer(k)===he?(st!==bi||j!==ni)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",k)),M}function Ft(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=tt,this.getTextureUnits=it,this.setTextureUnits=Et,this.setTexture2D=vt,this.setTexture2DArray=yt,this.setTexture3D=Lt,this.setTextureCube=xt,this.rebindTextures=oi,this.setupRenderTarget=ri,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=si,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=mt,this.dispose=H}function T0(s,t){function e(i,n=Ui){let o;const r=jt.getTransfer(n);if(i===ni)return s.UNSIGNED_BYTE;if(i===na)return s.UNSIGNED_SHORT_4_4_4_4;if(i===sa)return s.UNSIGNED_SHORT_5_5_5_1;if(i===dc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===fc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===hc)return s.BYTE;if(i===uc)return s.SHORT;if(i===hs)return s.UNSIGNED_SHORT;if(i===ia)return s.INT;if(i===Ai)return s.UNSIGNED_INT;if(i===yi)return s.FLOAT;if(i===Ri)return s.HALF_FLOAT;if(i===pc)return s.ALPHA;if(i===mc)return s.RGB;if(i===bi)return s.RGBA;if(i===ji)return s.DEPTH_COMPONENT;if(i===Qi)return s.DEPTH_STENCIL;if(i===oa)return s.RED;if(i===ra)return s.RED_INTEGER;if(i===mn)return s.RG;if(i===aa)return s.RG_INTEGER;if(i===la)return s.RGBA_INTEGER;if(i===to||i===eo||i===io||i===no)if(r===he)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===to)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===eo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===io)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===no)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===to)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===eo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===io)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===no)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xr||i===Mr||i===Sr||i===yr)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===xr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===br||i===wr||i===Er||i===Tr||i===Ar||i===ao||i===Rr)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===br||i===wr)return r===he?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Er)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Tr)return o.COMPRESSED_R11_EAC;if(i===Ar)return o.COMPRESSED_SIGNED_R11_EAC;if(i===ao)return o.COMPRESSED_RG11_EAC;if(i===Rr)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cr||i===Pr||i===Lr||i===Ir||i===Dr||i===Nr||i===Ur||i===Fr||i===Or||i===kr||i===Br||i===zr||i===Gr||i===Hr)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Cr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ir)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ur)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Or)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Br)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hr)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vr||i===Wr||i===Xr)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Vr)return r===he?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wr)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xr)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qr||i===Yr||i===lo||i===$r)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===qr)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Yr)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lo)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$r)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const A0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R0=`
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

}`;class C0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Ic(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new zi({vertexShader:A0,fragmentShader:R0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new et(new ne(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class P0 extends gn{constructor(t,e){super();const i=this;let n=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",p=new C0,m={},x=e.getContextAttributes();let w=null,y=null;const T=[],E=[],v=new ut;let b=null,L=null;const C=new hi;C.viewport=new Me;const N=new hi;N.viewport=new Me;const U=[C,N],G=new Bu;let I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let vt=T[Z];return vt===void 0&&(vt=new ko,T[Z]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(Z){let vt=T[Z];return vt===void 0&&(vt=new ko,T[Z]=vt),vt.getGripSpace()},this.getHand=function(Z){let vt=T[Z];return vt===void 0&&(vt=new ko,T[Z]=vt),vt.getHandSpace()};function $(Z){const vt=E.indexOf(Z.inputSource);if(vt===-1)return;const yt=T[vt];yt!==void 0&&(yt.update(Z.inputSource,Z.frame,c||r),yt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){n.removeEventListener("select",$),n.removeEventListener("selectstart",$),n.removeEventListener("selectend",$),n.removeEventListener("squeeze",$),n.removeEventListener("squeezestart",$),n.removeEventListener("squeezeend",$),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",nt);for(let Z=0;Z<T.length;Z++){const vt=E[Z];vt!==null&&(E[Z]=null,T[Z].disconnect(vt))}I=null,H=null,p.reset();for(const Z in m)delete m[Z];if(t.setRenderTarget(w),d=null,u=null,f=null,n=null,y=null,kt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),L!==null){const Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){o=Z,i.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(n,e)),f},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(w=t.getRenderTarget(),n.addEventListener("select",$),n.addEventListener("selectstart",$),n.addEventListener("selectend",$),n.addEventListener("squeeze",$),n.addEventListener("squeezestart",$),n.addEventListener("squeezeend",$),n.addEventListener("end",B),n.addEventListener("inputsourceschange",nt),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Lt=null,xt=null;x.depth&&(xt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=x.stencil?Qi:ji,Lt=x.stencil?Bn:Ai);const Gt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:o};f=this.getBinding(),u=f.createProjectionLayer(Gt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new wi(u.textureWidth,u.textureHeight,{format:bi,type:ni,depthTexture:new zn(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const yt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(n,e,yt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new wi(d.framebufferWidth,d.framebufferHeight,{format:bi,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await n.requestReferenceSpace(a),kt.setContext(n),kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function nt(Z){for(let vt=0;vt<Z.removed.length;vt++){const yt=Z.removed[vt],Lt=E.indexOf(yt);Lt>=0&&(E[Lt]=null,T[Lt].disconnect(yt))}for(let vt=0;vt<Z.added.length;vt++){const yt=Z.added[vt];let Lt=E.indexOf(yt);if(Lt===-1){for(let Gt=0;Gt<T.length;Gt++)if(Gt>=E.length){E.push(yt),Lt=Gt;break}else if(E[Gt]===null){E[Gt]=yt,Lt=Gt;break}if(Lt===-1)break}const xt=T[Lt];xt&&xt.connect(yt)}}function X(Z,vt){vt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(vt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let vt=Z.near,yt=Z.far;p.texture!==null&&(p.depthNear>0&&(vt=p.depthNear),p.depthFar>0&&(yt=p.depthFar)),G.near=N.near=C.near=vt,G.far=N.far=C.far=yt,(I!==G.near||H!==G.far)&&(n.updateRenderState({depthNear:G.near,depthFar:G.far}),I=G.near,H=G.far),G.layers.mask=Z.layers.mask|6,C.layers.mask=G.layers.mask&-5,N.layers.mask=G.layers.mask&-3;const Lt=Z.parent,xt=G.cameras;X(G,Lt);for(let Gt=0;Gt<xt.length;Gt++)X(xt[Gt],Lt);G.projectionMatrix.copy(C.projectionMatrix),G.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),tt(Z,G,Lt)};function tt(Z,vt,yt){yt===null?Z.matrix.copy(vt.matrixWorld):(Z.matrix.copy(yt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(vt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(vt.projectionMatrix),Z.projectionMatrixInverse.copy(vt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ds*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(G)},this.getCameraTexture=function(Z){return m[Z]};let it=null;function Et(Z,vt){if(h=vt.getViewerPose(c||r),g=vt,h!==null){const yt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Lt=!1;yt.length!==G.cameras.length&&(G.cameras.length=0,Lt=!0);for(let Dt=0;Dt<yt.length;Dt++){const le=yt[Dt];let ue=null;if(d!==null)ue=d.getViewport(le);else{const Be=f.getViewSubImage(u,le);ue=Be.viewport,Dt===0&&(t.setRenderTargetTextures(y,Be.colorTexture,Be.depthStencilTexture),t.setRenderTarget(y))}let Kt=U[Dt];Kt===void 0&&(Kt=new hi,Kt.layers.enable(Dt),Kt.viewport=new Me,U[Dt]=Kt),Kt.matrix.fromArray(le.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(le.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(ue.x,ue.y,ue.width,ue.height),Dt===0&&(G.matrix.copy(Kt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Lt===!0&&G.cameras.push(Kt)}const xt=n.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){f=i.getBinding();const Dt=f.getDepthInformation(yt[0]);Dt&&Dt.isValid&&Dt.texture&&p.init(Dt,n.renderState)}if(xt&&xt.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let Dt=0;Dt<yt.length;Dt++){const le=yt[Dt].camera;if(le){let ue=m[le];ue||(ue=new Ic,m[le]=ue);const Kt=f.getCameraImage(le);ue.sourceTexture=Kt}}}}for(let yt=0;yt<T.length;yt++){const Lt=E[yt],xt=T[yt];Lt!==null&&xt!==void 0&&xt.update(Lt,vt,c||r)}it&&it(Z,vt),vt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:vt}),g=null}const kt=new Oc;kt.setAnimationLoop(Et),this.setAnimationLoop=function(Z){it=Z},this.dispose=function(){}}}const L0=new pe,Yc=new Ot;Yc.set(-1,0,0,0,1,0,0,0,1);function I0(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Dc(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function n(p,m,x,w,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?o(p,m):m.isMeshLambertMaterial?(o(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(o(p,m),f(p,m)):m.isMeshPhongMaterial?(o(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(o(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),_(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,x,w):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===qe&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===qe&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=t.get(m),w=x.envMap,y=x.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(L0.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Yc),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=w*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qe&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function D0(s,t,e,i){let n={},o={};function r(x,w){const y=w.program;i.uniformBlockBinding(x,y,n[x.id])}function a(x,w){let y=n[x.id];y===void 0&&(g(x),y=l(x),n[x.id]=y,x.addEventListener("dispose",p));const T=w.program;i.updateUBOMapping(x,T);const E=t.render.frame;o[x.id]!==E&&(c(x),o[x.id]=E)}function l(x){const w=s.createBuffer(),y=x.__size,T=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,y,T),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(x){const w=n[x.id],y=x.uniforms,T=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let E=0,v=y.length;E<v;E++){const b=y[E];if(Array.isArray(b))for(let L=0,C=b.length;L<C;L++)h(b[L],E,L,T);else h(b,E,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,w,y,T){if(u(x,w,y,T)===!0){const E=x.__offset,v=x.value;if(Array.isArray(v)){let b=0;for(let L=0;L<v.length;L++){const C=v[L],N=_(C,!0);f(C,x.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,x.__data)}}function f(x,w,y){typeof x=="number"||typeof x=="boolean"?w[y]=x:x.isMatrix3?(w[y]=x.elements[0],w[y+1]=x.elements[1],w[y+2]=x.elements[2],w[y+3]=0,w[y+4]=x.elements[3],w[y+5]=x.elements[4],w[y+6]=x.elements[5],w[y+7]=0,w[y+8]=x.elements[6],w[y+9]=x.elements[7],w[y+10]=x.elements[8],w[y+11]=0):ArrayBuffer.isView(x)?w.set(x.subarray(0,w.length-y),y):x.toArray(w,y)}function u(x,w,y,T){const E=x.value,v=w+"_"+y;if(Array.isArray(E)){T[v]===void 0&&(T[v]=[]);const b=T[v];let L=!1;for(let C=0;C<E.length;C++)d(E[C],b,C)===!0&&(L=!0);return L}return d(E,T,v)}function d(x,w,y){if(w[y]===void 0)return typeof x=="number"||typeof x=="boolean"?w[y]=x:ArrayBuffer.isView(x)?w[y]=x.slice():w[y]=x.clone(),!0;{const T=w[y];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return w[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function g(x){const w=x.uniforms;let y=0;const T=16;for(let v=0,b=w.length;v<b;v++){const L=Array.isArray(w[v])?w[v]:[w[v]];for(let C=0,N=L.length;C<N;C++){const U=L[C],G=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(w[v])||Array.isArray(U.value);let H=y;for(let B=0,nt=G.length;B<nt;B++){const X=G[B],tt=_(X,I),it=y%T,Et=it%tt.boundary,kt=it+Et;y+=Et,kt!==0&&T-kt<tt.storage&&(y+=T-kt),B===0&&(H=y),y+=tt.storage}const $=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new $((y-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}const E=y%T;return E>0&&(y+=T-E),x.__size=y,x.__cache={},this}function _(x,w){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",x),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(x){const w=x.target;w.removeEventListener("dispose",p),s.deleteBuffer(n[w.id]),delete n[w.id],delete o[w.id]}function m(){for(const x in n)s.deleteBuffer(n[x]);n={},o={}}return{bind:r,update:a,dispose:m}}const N0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Mi=null;function U0(){return Mi===null&&(Mi=new Rc(N0,16,16,mn,Ri),Mi.name="DFG_LUT",Mi.minFilter=ke,Mi.magFilter=ke,Mi.wrapS=Fi,Mi.wrapT=Fi,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}class F0{constructor(t={}){const{canvas:e=Oh(),context:i=null,depth:n=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ni}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;const _=d,p=new Set([la,aa,ra]),m=new Set([ni,Ai,hs,Bn,na,sa]),x=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let T=null,E=null;const v=[],b=[];let L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let N=!1,U=null,G=null,I=null,H=null;this._outputColorSpace=Se;let $=0,B=0,nt=null,X=-1,tt=null;const it=new Me,Et=new Me;let kt=null;const Z=new Pt(0);let vt=0,yt=e.width,Lt=e.height,xt=1,Gt=null,ye=null;const Dt=new Me(0,0,yt,Lt),le=new Me(0,0,yt,Lt);let ue=!1;const Kt=new fs,Be=new ga;let Ee=!1,Qe=!1;const ve=new pe,vi=new R,De=new Me,si={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oi=!1;function ri(){return nt===null?xt:1}let F=i;function ai(S,D){return e.getContext(S,D)}let ge,_e,mt,Te,It,Ft,A,M,k,st,j,at,ft,Y,K,ct,P,J,q,ht,rt,lt,At;try{const S={alpha:!0,depth:n,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ta}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),F===null){const D="webgl2";if(F=ai(D,S),F===null)throw ai(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(S){throw e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),oe("WebGLRenderer: "+S.message),S}function Xt(){ge=new Bp(F),ge.init(),rt=new T0(F,ge),_e=new Rp(F,ge,t,rt),mt=new w0(F,ge),_e.reversedDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),G=F.createFramebuffer(),I=F.createFramebuffer(),H=F.createFramebuffer(),Te=new Hp(F),It=new h0,Ft=new E0(F,ge,mt,It,_e,rt,Te),A=new kp(C),M=new Vu(F),lt=new Tp(F,M),k=new zp(F,M,Te,lt),st=new Wp(F,k,M,lt,Te),J=new Vp(F,_e,Ft),K=new Cp(It),j=new c0(C,A,ge,_e,lt,K),at=new I0(C,It),ft=new d0,Y=new v0(ge),P=new Ep(C,A,mt,st,g,l),ct=new b0(C,st,_e),At=new D0(F,Te,_e,mt),q=new Ap(F,ge,Te),ht=new Gp(F,ge,Te),Te.programs=j.programs,C.capabilities=_e,C.extensions=ge,C.properties=It,C.renderLists=ft,C.shadowMap=ct,C.state=mt,C.info=Te}_!==ni&&(L=new qp(_,e.width,e.height,a,n,o));const ot=new P0(C,F);this.xr=ot,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const S=ge.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=ge.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(S){S!==void 0&&(xt=S,this.setSize(yt,Lt,!1))},this.getSize=function(S){return S.set(yt,Lt)},this.setSize=function(S,D,V=!0){if(ot.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=S,Lt=D,e.width=Math.floor(S*xt),e.height=Math.floor(D*xt),V===!0&&(e.style.width=S+"px",e.style.height=D+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(yt*xt,Lt*xt).floor()},this.setDrawingBufferSize=function(S,D,V){yt=S,Lt=D,xt=V,e.width=Math.floor(S*V),e.height=Math.floor(D*V),this.setViewport(0,0,S,D)},this.setEffects=function(S){if(_===ni){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let D=0;D<S.length;D++)if(S[D].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(it)},this.getViewport=function(S){return S.copy(Dt)},this.setViewport=function(S,D,V,O){S.isVector4?Dt.set(S.x,S.y,S.z,S.w):Dt.set(S,D,V,O),mt.viewport(it.copy(Dt).multiplyScalar(ri()).round())},this.getScissor=function(S){return S.copy(le)},this.setScissor=function(S,D,V,O){S.isVector4?le.set(S.x,S.y,S.z,S.w):le.set(S,D,V,O),mt.scissor(Et.copy(le).multiplyScalar(ri()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(S){mt.setScissorTest(ue=S)},this.setOpaqueSort=function(S){Gt=S},this.setTransparentSort=function(S){ye=S},this.getClearColor=function(S){return S.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,V=!0){let O=0;if(S){let z=!1;if(nt!==null){const pt=nt.texture.format;z=p.has(pt)}if(z){const pt=nt.texture.type,St=m.has(pt),dt=P.getClearColor(),Mt=P.getClearAlpha(),Tt=dt.r,Bt=dt.g,Zt=dt.b;St?(x[0]=Tt,x[1]=Bt,x[2]=Zt,x[3]=Mt,F.clearBufferuiv(F.COLOR,0,x)):(w[0]=Tt,w[1]=Bt,w[2]=Zt,w[3]=Mt,F.clearBufferiv(F.COLOR,0,w))}else O|=F.COLOR_BUFFER_BIT}D&&(O|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(O|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&F.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),U=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),P.dispose(),ft.dispose(),Y.dispose(),Ft.dispose(),It.dispose(),A.dispose(),st.dispose(),k.dispose(),lt.dispose(),At.dispose(),j.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Ta),ot.removeEventListener("sessionend",Aa),sn.stop()};function Rt(S){S.preventDefault(),po("WebGLRenderer: Context Lost."),N=!0}function Wt(){po("WebGLRenderer: Context Restored."),N=!1;const S=Te.autoReset,D=ct.enabled,V=ct.autoUpdate,O=ct.needsUpdate,z=ct.type;Xt(),Te.autoReset=S,ct.enabled=D,ct.autoUpdate=V,ct.needsUpdate=O,ct.type=z}function gt(S){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ce(S){const D=S.target;D.removeEventListener("dispose",ce),Ne(D)}function Ne(S){Hi(S),It.remove(S)}function Hi(S){const D=It.get(S).programs;D!==void 0&&(D.forEach(function(V){j.releaseProgram(V)}),S.isShaderMaterial&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,V,O,z,pt){D===null&&(D=si);const St=z.isMesh&&z.matrixWorld.determinantAffine()<0,dt=ih(S,D,V,O,z);mt.setMaterial(O,St);let Mt=V.index,Tt=1;if(O.wireframe===!0){if(Mt=k.getWireframeAttribute(V),Mt===void 0)return;Tt=2}const Bt=V.drawRange,Zt=V.attributes.position;let bt=Bt.start*Tt,Jt=(Bt.start+Bt.count)*Tt;pt!==null&&(bt=Math.max(bt,pt.start*Tt),Jt=Math.min(Jt,(pt.start+pt.count)*Tt)),Mt!==null?(bt=Math.max(bt,0),Jt=Math.min(Jt,Mt.count)):Zt!=null&&(bt=Math.max(bt,0),Jt=Math.min(Jt,Zt.count));const be=Jt-bt;if(be<0||be===1/0)return;lt.setup(z,O,dt,V,Mt);let me,de=q;if(Mt!==null&&(me=M.get(Mt),de=ht,de.setIndex(me)),z.isMesh)O.wireframe===!0?(mt.setLineWidth(O.wireframeLinewidth*ri()),de.setMode(F.LINES)):de.setMode(F.TRIANGLES);else if(z.isLine){let He=O.linewidth;He===void 0&&(He=1),mt.setLineWidth(He*ri()),z.isLineSegments?de.setMode(F.LINES):z.isLineLoop?de.setMode(F.LINE_LOOP):de.setMode(F.LINE_STRIP)}else z.isPoints?de.setMode(F.POINTS):z.isSprite&&de.setMode(F.TRIANGLES);if(z.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))de.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const He=z._multiDrawStarts,wt=z._multiDrawCounts,$e=z._multiDrawCount,re=Mt?M.get(Mt).bytesPerElement:1,on=It.get(O).currentProgram.getUniforms();for(let Ve=0;Ve<$e;Ve++)on.setValue(F,"_gl_DrawID",Ve),de.render(He[Ve]/re,wt[Ve])}else if(z.isInstancedMesh)de.renderInstances(bt,be,z.count);else if(V.isInstancedBufferGeometry){const He=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,wt=Math.min(V.instanceCount,He);de.renderInstances(bt,be,wt)}else de.render(bt,be)};function Ea(S,D,V,O){U!==null&&S.isNodeMaterial&&U.setObject(O,S),Ee===!0&&K.setState(S,V,!1),S.transparent===!0&&S.side===Ge&&S.forceSinglePass===!1?(S.side=qe,S.needsUpdate=!0,Wn(S,D,O),S.side=Bi,S.needsUpdate=!0,Wn(S,D,O),S.side=Ge):Wn(S,D,O)}this.compile=function(S,D,V=null){V===null&&(V=S),U!==null&&U.renderStart(S,D,V),E=Y.get(V),E.init(D),b.push(E),V.traverseVisible(function(z){z.isLight&&z.layers.test(D.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),S!==V&&S.traverseVisible(function(z){z.isLight&&z.layers.test(D.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),Qe=this.localClippingEnabled,Ee=K.init(this.clippingPlanes,Qe),Ee===!0&&K.setGlobalState(this.clippingPlanes,D),U!==null&&ct.render(E.state.shadowsArray,V,D);const O=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const pt=z.material;if(pt)if(Array.isArray(pt))for(let St=0;St<pt.length;St++){const dt=pt[St];Ea(dt,V,D,z),O.add(dt)}else Ea(pt,V,D,z),O.add(pt)}),E=b.pop(),U!==null&&U.renderEnd(),O},this.compileAsync=function(S,D,V=null){const O=this.compile(S,D,V);return new Promise(z=>{function pt(){if(O.forEach(function(St){const Mt=It.get(St).currentProgram;(Mt===void 0||Mt.isReady())&&O.delete(St)}),O.size===0){z(S);return}setTimeout(pt,10)}ge.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Ao=null;function th(S){Ao&&Ao(S)}function Ta(){sn.stop()}function Aa(){sn.start()}const sn=new Oc;sn.setAnimationLoop(th),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(S){Ao=S,ot.setAnimationLoop(S),S===null?sn.stop():sn.start()},ot.addEventListener("sessionstart",Ta),ot.addEventListener("sessionend",Aa),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(S,D);const V=ot.enabled===!0&&ot.isPresenting===!0,O=L!==null&&(nt===null||V)&&L.begin(C,nt);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(D),D=ot.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,D,nt),E=Y.get(S,b.length),E.init(D),E.state.textureUnits=Ft.getTextureUnits(),b.push(E),ve.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Be.setFromArrayCamera(D):Kt.setFromProjectionMatrix(ve,gi,D.reversedDepth),Qe=this.localClippingEnabled,Ee=K.init(this.clippingPlanes,Qe),T=ft.get(S,v.length),T.init(),v.push(T),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){const St=C.xr.getDepthSensingMesh();St!==null&&Ro(St,D,-1/0,C.sortObjects)}Ro(S,D,0,C.sortObjects),T.finish(),U!==null&&U.updateLights(E.state.lightsArray),C.sortObjects===!0&&T.sort(Gt,ye),oi=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,oi&&P.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&K.beginShadows();const z=E.state.shadowsArray;if(ct.render(z,S,D),Ee===!0&&K.endShadows(),(O&&L.hasRenderPass())===!1){const St=T.opaque,dt=T.transmissive;if(E.setupLights(),D.isArrayCamera){const Mt=D.cameras;if(dt.length>0)for(let Tt=0,Bt=Mt.length;Tt<Bt;Tt++){const Zt=Mt[Tt];Ca(St,dt,S,Zt)}oi&&P.render(S);for(let Tt=0,Bt=Mt.length;Tt<Bt;Tt++){const Zt=Mt[Tt];Ra(T,S,Zt,Zt.viewport)}}else dt.length>0&&Ca(St,dt,S,D),oi&&P.render(S),Ra(T,S,D)}nt!==null&&B===0&&(Ft.updateMultisampleRenderTarget(nt),Ft.updateRenderTargetMipmap(nt)),O&&L.end(C),S.isScene===!0&&S.onAfterRender(C,S,D),lt.resetDefaultState(),X=-1,tt=null,b.pop(),b.length>0?(E=b[b.length-1],Ft.setTextureUnits(E.state.textureUnits),Ee===!0&&K.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,U!==null&&U.renderEnd()};function Ro(S,D,V,O){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){const St=D.isArrayCamera?Be:Kt;if(!S.frustumCulled||S.intersectsFrustum(St)){O&&De.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ve);const dt=st.update(S),Mt=S.material;Mt.visible&&T.push(S,dt,Mt,V,De.z,null,D)}}else if(S.isMesh||S.isLine||S.isPoints){const St=D.isArrayCamera?Be:Kt;if(!S.frustumCulled||S.intersectsFrustum(St)){const dt=st.update(S),Mt=S.material;if(O&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),De.copy(S.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),De.copy(dt.boundingSphere.center)),De.applyMatrix4(S.matrixWorld).applyMatrix4(ve)),Array.isArray(Mt)){const Tt=dt.groups;for(let Bt=0,Zt=Tt.length;Bt<Zt;Bt++){const bt=Tt[Bt],Jt=Mt[bt.materialIndex];Jt&&Jt.visible&&T.push(S,dt,Jt,V,De.z,bt,D)}}else Mt.visible&&T.push(S,dt,Mt,V,De.z,null,D)}}}const pt=S.children;for(let St=0,dt=pt.length;St<dt;St++)Ro(pt[St],D,V,O)}function Ra(S,D,V,O){const{opaque:z,transmissive:pt,transparent:St}=S;E.setupLightsView(V),Ee===!0&&K.setGlobalState(C.clippingPlanes,V),O&&mt.viewport(it.copy(O)),z.length>0&&_s(z,D,V),pt.length>0&&_s(pt,D,V),St.length>0&&_s(St,D,V),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Ca(S,D,V,O){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[O.id]===void 0){const bt=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[O.id]=new wi(1,1,{generateMipmaps:!0,type:bt?Ri:ni,minFilter:Ji,samples:Math.max(4,_e.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}const pt=E.state.transmissionRenderTarget[O.id],St=O.viewport||it;pt.setSize(St.z*C.transmissionResolutionScale,St.w*C.transmissionResolutionScale);const dt=C.getRenderTarget(),Mt=C.getActiveCubeFace(),Tt=C.getActiveMipmapLevel();C.setRenderTarget(pt),C.getClearColor(Z),vt=C.getClearAlpha(),vt<1&&C.setClearColor(16777215,.5),C.clear(),oi&&P.render(V);const Bt=C.toneMapping;C.toneMapping=Oi;const Zt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),E.setupLightsView(O),Ee===!0&&K.setGlobalState(C.clippingPlanes,O),_s(S,V,O),Ft.updateMultisampleRenderTarget(pt),Ft.updateRenderTargetMipmap(pt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Jt=0,be=D.length;Jt<be;Jt++){const me=D[Jt],{object:de,geometry:He,material:wt,group:$e}=me;if(wt.side===Ge&&de.layers.test(O.layers)){const re=wt.side;wt.side=qe,wt.needsUpdate=!0,Pa(de,V,O,He,wt,$e),wt.side=re,wt.needsUpdate=!0,bt=!0}}bt===!0&&(Ft.updateMultisampleRenderTarget(pt),Ft.updateRenderTargetMipmap(pt))}C.setRenderTarget(dt,Mt,Tt),C.setClearColor(Z,vt),Zt!==void 0&&(O.viewport=Zt),C.toneMapping=Bt}function _s(S,D,V){const O=D.isScene===!0?D.overrideMaterial:null;for(let z=0,pt=S.length;z<pt;z++){const St=S[z],{object:dt,geometry:Mt,group:Tt}=St;let Bt=St.material;Bt.allowOverride===!0&&O!==null&&(Bt=O),dt.layers.test(V.layers)&&Pa(dt,D,V,Mt,Bt,Tt)}}function Pa(S,D,V,O,z,pt){U!==null&&z.isNodeMaterial&&U.setObject(S,z),S.onBeforeRender(C,D,V,O,z,pt),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(C,D,V,O,S,pt),z.transparent===!0&&z.side===Ge&&z.forceSinglePass===!1?(z.side=qe,z.needsUpdate=!0,C.renderBufferDirect(V,D,O,z,S,pt),z.side=Bi,z.needsUpdate=!0,C.renderBufferDirect(V,D,O,z,S,pt),z.side=Ge):C.renderBufferDirect(V,D,O,z,S,pt),S.onAfterRender(C,D,V,O,z,pt)}function La(S){let D=0;for(const V of S)V.texture!==null&&D++;return D}function Wn(S,D,V){D.isScene!==!0&&(D=si);const O=It.get(S),z=E.state.lights,pt=E.state.shadowsArray,St=z.state.version,dt=j.getParameters(S,z.state,pt,D,V,E.state.lightProbeGridArray),Mt=j.getProgramCacheKey(dt);let Tt=O.programs;O.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,O.fog=D.fog;const Bt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;O.envMap=A.get(S.envMap||O.environment,Bt),O.envMapRotation=O.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,Tt===void 0&&(S.addEventListener("dispose",ce),Tt=new Map,O.programs=Tt,O.programVariants=new Map);let Zt=Tt.get(Mt);if(Zt!==void 0){if(O.currentProgram===Zt&&O.lightsStateVersion===St)return Da(S,dt),Zt}else dt.uniforms=j.getUniforms(S),U!==null&&S.isNodeMaterial&&U.build(S,V,dt),S.onBeforeCompile(dt,C),Zt=j.acquireProgram(dt,Mt),Tt.set(Mt,Zt),O.uniforms=dt.uniforms;const bt=O.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(bt.clippingPlanes=K.uniform),Da(S,dt),O.needsLights=sh(S),O.lightsStateVersion=St,O.needsLights&&(bt.ambientLightColor.value=z.state.ambient,bt.lightProbe.value=z.state.probe,bt.sunLights.value=z.state.sun,bt.sunLightShadows.value=z.state.sunShadow,bt.directionalLights.value=z.state.directional,bt.directionalLightShadows.value=z.state.directionalShadow,bt.spotLights.value=z.state.spot,bt.spotLightShadows.value=z.state.spotShadow,bt.rectAreaLights.value=z.state.rectArea,bt.ltc_1.value=z.state.rectAreaLTC1,bt.ltc_2.value=z.state.rectAreaLTC2,bt.pointLights.value=z.state.point,bt.pointLightShadows.value=z.state.pointShadow,bt.hemisphereLights.value=z.state.hemi,bt.sunShadowMatrix.value=z.state.sunShadowMatrix,bt.sunShadowCascade.value=z.state.sunShadowCascade,bt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,bt.spotLightMatrix.value=z.state.spotLightMatrix,bt.spotLightMap.value=z.state.spotLightMap,bt.pointShadowMatrix.value=z.state.pointShadowMatrix),O.numLightProbeGrids=La(E.state.lightProbeGridArray),O.currentProgram=Zt,O.uniformsList=null,Zt}function eh(S,D,V,O,z){const pt=It.get(S),St=pt.currentProgram.id+","+O+","+z;let dt=pt.programVariants.get(St);return dt===void 0?(dt=Wn(S,D,V),pt.programVariants.set(St,dt)):(pt.currentProgram=dt,pt.uniformsList=null,pt.outputColorSpace=O,pt.toneMapping=z),dt}function Ia(S){if(S.uniformsList===null){const D=S.currentProgram.getUniforms();S.uniformsList=oo.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function Da(S,D){const V=It.get(S);V.outputColorSpace=D.outputColorSpace,V.batching=D.batching,V.batchingColor=D.batchingColor,V.instancing=D.instancing,V.instancingColor=D.instancingColor,V.instancingMorph=D.instancingMorph,V.skinning=D.skinning,V.morphTargets=D.morphTargets,V.morphNormals=D.morphNormals,V.morphColors=D.morphColors,V.morphTargetsCount=D.morphTargetsCount,V.numClippingPlanes=D.numClippingPlanes,V.numIntersection=D.numClipIntersection,V.vertexAlphas=D.vertexAlphas,V.vertexTangents=D.vertexTangents,V.toneMapping=D.toneMapping}function ih(S,D,V,O,z){D.isScene!==!0&&(D=si),Ft.resetTextureUnits();const pt=D.fog,St=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?D.environment:null,dt=nt===null?C.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:jt.workingColorSpace,Mt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Tt=A.get(O.envMap||St,Mt),Bt=O.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Zt=!!V.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),bt=!!V.morphAttributes.position,Jt=!!V.morphAttributes.normal,be=!!V.morphAttributes.color;let me=Oi;O.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(me=C.toneMapping);const de=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,He=de!==void 0?de.length:0,wt=It.get(O),$e=E.state.lights;if(Ee===!0&&(Qe===!0||S!==tt)){const xe=S===tt&&O.id===X;K.setState(O,S,xe)}let re=!1,on=!1;O.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==$e.state.version||z.isBatchedMesh&&wt.batching===!1||!z.isBatchedMesh&&wt.batching===!0||z.isBatchedMesh&&wt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&wt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&wt.instancing===!1||!z.isInstancedMesh&&wt.instancing===!0||z.isSkinnedMesh&&wt.skinning===!1||!z.isSkinnedMesh&&wt.skinning===!0||z.isInstancedMesh&&wt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&wt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&wt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&wt.instancingMorph===!1&&z.morphTexture!==null||wt.envMap!==Tt||O.fog===!0&&wt.fog!==pt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==K.numPlanes||wt.numIntersection!==K.numIntersection)||wt.vertexAlphas!==Bt||wt.vertexTangents!==Zt||wt.morphTargets!==bt||wt.morphNormals!==Jt||wt.morphColors!==be||wt.morphTargetsCount!==He||wt.numLightProbeGrids!==La(E.state.lightProbeGridArray)?re=!0:(wt.outputColorSpace!==dt||wt.toneMapping!==me)&&(on=!0):(re=!0,wt.__version=O.version);let Ve=wt.currentProgram;(re===!0||on===!0)&&(Ve=on===!0?eh(O,D,z,dt,me):Wn(O,D,z),U&&O.isNodeMaterial&&U.onUpdateProgram(O,Ve,wt));let vs=!1,Vi=!1,rn=!1;const ee=Ve.getUniforms(),ze=wt.uniforms;if(mt.useProgram(Ve.program)&&(vs=!0,Vi=!0,rn=!0),O.id!==X&&(X=O.id,Vi=!0),vs||tt!==S){mt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ee.setValue(F,"projectionMatrix",S.projectionMatrix),ee.setValue(F,"viewMatrix",S.matrixWorldInverse);const Ue=ee.map.cameraPosition;Ue!==void 0&&Ue.setValue(F,vi.setFromMatrixPosition(S.matrixWorld)),_e.logarithmicDepthBuffer&&ee.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&ee.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),tt!==S&&(tt=S,Vi=!0,rn=!0)}if(wt.needsLights&&($e.state.sunShadowMap.length>0&&ee.setValue(F,"sunShadowMap",$e.state.sunShadowMap,Ft),$e.state.directionalShadowMap.length>0&&ee.setValue(F,"directionalShadowMap",$e.state.directionalShadowMap,Ft),$e.state.spotShadowMap.length>0&&ee.setValue(F,"spotShadowMap",$e.state.spotShadowMap,Ft),$e.state.pointShadowMap.length>0&&ee.setValue(F,"pointShadowMap",$e.state.pointShadowMap,Ft)),z.isSkinnedMesh){ee.setOptional(F,z,"bindMatrix"),ee.setOptional(F,z,"bindMatrixInverse");const xe=z.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),ee.setValue(F,"boneTexture",xe.boneTexture,Ft))}z.isBatchedMesh&&(ee.setOptional(F,z,"batchingTexture"),ee.setValue(F,"batchingTexture",z._matricesTexture,Ft),ee.setOptional(F,z,"batchingIdTexture"),ee.setValue(F,"batchingIdTexture",z._indirectTexture,Ft),ee.setOptional(F,z,"batchingColorTexture"),z._colorsTexture!==null&&ee.setValue(F,"batchingColorTexture",z._colorsTexture,Ft));const di=V.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&J.update(z,V,Ve),(Vi||wt.receiveShadow!==z.receiveShadow)&&(wt.receiveShadow=z.receiveShadow,ee.setValue(F,"receiveShadow",z.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&D.environment!==null&&(ze.envMapIntensity.value=D.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=U0()),Vi){if(ee.setValue(F,"toneMappingExposure",C.toneMappingExposure),wt.needsLights&&nh(ze,rn),pt&&O.fog===!0&&at.refreshFogUniforms(ze,pt),at.refreshMaterialUniforms(ze,O,xt,Lt,E.state.transmissionRenderTarget[S.id]),wt.needsLights&&wt.numLightProbeGrids>0){const xe=y;let Ue=0;for(const Ci of E.state.lightProbeGridArray)Ci.texture!==null&&(xe.textures[Ue]=Ci.texture,xe.min[Ue]=Ci.boundingBox.min,xe.max[Ue]=Ci.boundingBox.max,xe.resolution[Ue]=Ci.resolution,Ue++);for(const Ci in xe)xe[Ci].length=Ue;ze.probesSH.value=xe.textures,ze.probesMin.value=xe.min,ze.probesMax.value=xe.max,ze.probesResolution.value=xe.resolution}oo.upload(F,Ia(wt),ze,Ft)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(oo.upload(F,Ia(wt),ze,Ft),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&ee.setValue(F,"center",z.center),ee.setValue(F,"modelViewMatrix",z.modelViewMatrix),ee.setValue(F,"normalMatrix",z.normalMatrix),ee.setValue(F,"modelMatrix",z.matrixWorld),O.uniformsGroups!==void 0){const xe=O.uniformsGroups;for(let Ue=0,Ci=xe.length;Ue<Ci;Ue++){const Ua=xe[Ue];At.update(Ua,Ve),At.bind(Ua,Ve)}}return Ve}function nh(S,D){S.ambientLightColor.needsUpdate=D,S.lightProbe.needsUpdate=D,S.sunLights.needsUpdate=D,S.sunLightShadows.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function sh(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(S,D,V){const O=It.get(S);O.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),It.get(S.texture).__webglTexture=D,It.get(S.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:V,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){const V=It.get(S);V.__webglFramebuffer=D,V.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,V=0){nt=S,$=D,B=V;let O=null,z=!1,pt=!1;if(S){const dt=It.get(S);if(dt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(F.FRAMEBUFFER,dt.__webglFramebuffer),it.copy(S.viewport),Et.copy(S.scissor),kt=S.scissorTest,mt.viewport(it),mt.scissor(Et),mt.setScissorTest(kt),X=-1;return}else if(dt.__webglFramebuffer===void 0)Ft.setupRenderTarget(S);else if(dt.__hasExternalTextures)Ft.rebindTextures(S,It.get(S.texture).__webglTexture,It.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Bt=S.depthTexture;if(dt.__boundDepthTexture!==Bt){if(Bt!==null&&It.has(Bt)&&(S.width!==Bt.image.width||S.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(S)}}const Mt=S.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(pt=!0);const Tt=It.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Tt[D])?O=Tt[D][V]:O=Tt[D],z=!0):S.samples>0&&Ft.useMultisampledRTT(S)===!1?O=It.get(S).__webglMultisampledFramebuffer:Array.isArray(Tt)?O=Tt[V]:O=Tt,it.copy(S.viewport),Et.copy(S.scissor),kt=S.scissorTest}else it.copy(Dt).multiplyScalar(xt).floor(),Et.copy(le).multiplyScalar(xt).floor(),kt=ue;if(V!==0&&(O=G),mt.bindFramebuffer(F.FRAMEBUFFER,O)&&mt.drawBuffers(S,O),mt.viewport(it),mt.scissor(Et),mt.setScissorTest(kt),z){const dt=It.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,dt.__webglTexture,V)}else if(pt){const dt=D;for(let Mt=0;Mt<S.textures.length;Mt++){const Tt=It.get(S.textures[Mt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Mt,Tt.__webglTexture,V,dt)}}else if(S!==null&&V!==0){const dt=It.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,dt.__webglTexture,V)}X=-1};function Na(S){const D=It.get(S);return(D.__readFormat!==S.format||D.__readType!==S.type)&&(D.__readFormat=S.format,D.__readType=S.type,D.__formatReadable=_e.textureFormatReadable(S.format),D.__typeReadable=_e.textureTypeReadable(S.type)),D}this.readRenderTargetPixels=function(S,D,V,O,z,pt,St,dt=0){if(!(S&&S.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=It.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&St!==void 0&&(Mt=Mt[St],Array.isArray(Mt)&&(Mt=Mt[0])),Mt){mt.bindFramebuffer(F.FRAMEBUFFER,Mt);try{const Tt=S.textures[dt],Bt=Tt.format,Zt=Tt.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+dt);const bt=Na(Tt);if(bt.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-O&&V>=0&&V<=S.height-z&&F.readPixels(D,V,O,z,rt.convert(Bt),rt.convert(Zt),pt)}finally{const Tt=nt!==null?It.get(nt).__webglFramebuffer:null;mt.bindFramebuffer(F.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(S,D,V,O,z,pt,St,dt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=It.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&St!==void 0&&(Mt=Mt[St],Array.isArray(Mt)&&(Mt=Mt[0])),Mt)if(D>=0&&D<=S.width-O&&V>=0&&V<=S.height-z){mt.bindFramebuffer(F.FRAMEBUFFER,Mt);const Tt=S.textures[dt],Bt=Tt.format,Zt=Tt.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+dt);const bt=Na(Tt);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Jt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Jt),F.bufferData(F.PIXEL_PACK_BUFFER,pt.byteLength,F.STREAM_READ),F.readPixels(D,V,O,z,rt.convert(Bt),rt.convert(Zt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const be=nt!==null?It.get(nt).__webglFramebuffer:null;mt.bindFramebuffer(F.FRAMEBUFFER,be);const me=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await kh(F,me,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Jt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,pt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Jt),F.deleteSync(me),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,D=null,V=0){const O=Math.pow(2,-V),z=Math.floor(S.image.width*O),pt=Math.floor(S.image.height*O),St=D!==null?D.x:0,dt=D!==null?D.y:0;Ft.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,St,dt,z,pt),mt.unbindTexture()},this.copyTextureToTexture=function(S,D,V=null,O=null,z=0,pt=0){let St,dt,Mt,Tt,Bt,Zt,bt,Jt,be;const me=S.isCompressedTexture?S.mipmaps[pt]:S.image;if(V!==null)St=V.max.x-V.min.x,dt=V.max.y-V.min.y,Mt=V.isBox3?V.max.z-V.min.z:1,Tt=V.min.x,Bt=V.min.y,Zt=V.isBox3?V.min.z:0;else{const ee=Math.pow(2,-z);St=Math.floor(me.width*ee),dt=Math.floor(me.height*ee),S.isDataArrayTexture?Mt=me.depth:S.isData3DTexture?Mt=Math.floor(me.depth*ee):Mt=1,Tt=0,Bt=0,Zt=0}O!==null?(bt=O.x,Jt=O.y,be=O.z):(bt=0,Jt=0,be=0);const de=rt.convert(D.format),He=rt.convert(D.type);let wt;D.isData3DTexture?(Ft.setTexture3D(D,0),wt=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ft.setTexture2DArray(D,0),wt=F.TEXTURE_2D_ARRAY):(Ft.setTexture2D(D,0),wt=F.TEXTURE_2D),mt.activeTexture(F.TEXTURE0),mt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),mt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),mt.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);const $e=mt.getParameter(F.UNPACK_ROW_LENGTH),re=mt.getParameter(F.UNPACK_IMAGE_HEIGHT),on=mt.getParameter(F.UNPACK_SKIP_PIXELS),Ve=mt.getParameter(F.UNPACK_SKIP_ROWS),vs=mt.getParameter(F.UNPACK_SKIP_IMAGES);mt.pixelStorei(F.UNPACK_ROW_LENGTH,me.width),mt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,me.height),mt.pixelStorei(F.UNPACK_SKIP_PIXELS,Tt),mt.pixelStorei(F.UNPACK_SKIP_ROWS,Bt),mt.pixelStorei(F.UNPACK_SKIP_IMAGES,Zt);const Vi=S.isDataArrayTexture||S.isData3DTexture,rn=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){const ee=It.get(S),ze=It.get(D),di=It.get(ee.__renderTarget),xe=It.get(ze.__renderTarget);mt.bindFramebuffer(F.READ_FRAMEBUFFER,di.__webglFramebuffer),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Ue=0;Ue<Mt;Ue++)Vi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.get(S).__webglTexture,z,Zt+Ue),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.get(D).__webglTexture,pt,be+Ue)),F.blitFramebuffer(Tt,Bt,Tt+St,Bt+dt,bt,Jt,bt+St,Jt+dt,F.DEPTH_BUFFER_BIT,F.NEAREST);mt.bindFramebuffer(F.READ_FRAMEBUFFER,null),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(z!==0||S.isRenderTargetTexture||It.has(S)){const ee=It.get(S),ze=It.get(D);mt.bindFramebuffer(F.READ_FRAMEBUFFER,I),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,H);for(let di=0;di<Mt;di++)Vi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ee.__webglTexture,z,Zt+di):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ee.__webglTexture,z),rn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ze.__webglTexture,pt,be+di):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ze.__webglTexture,pt),z!==0?F.blitFramebuffer(Tt,Bt,Tt+St,Bt+dt,bt,Jt,bt+St,Jt+dt,F.COLOR_BUFFER_BIT,F.NEAREST):rn?F.copyTexSubImage3D(wt,pt,bt,Jt,be+di,Tt,Bt,St,dt):F.copyTexSubImage2D(wt,pt,bt,Jt,Tt,Bt,St,dt);mt.bindFramebuffer(F.READ_FRAMEBUFFER,null),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else rn?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(wt,pt,bt,Jt,be,St,dt,Mt,de,He,me.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(wt,pt,bt,Jt,be,St,dt,Mt,de,me.data):F.texSubImage3D(wt,pt,bt,Jt,be,St,dt,Mt,de,He,me):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,pt,bt,Jt,St,dt,de,He,me.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,pt,bt,Jt,me.width,me.height,de,me.data):F.texSubImage2D(F.TEXTURE_2D,pt,bt,Jt,St,dt,de,He,me);mt.pixelStorei(F.UNPACK_ROW_LENGTH,$e),mt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,re),mt.pixelStorei(F.UNPACK_SKIP_PIXELS,on),mt.pixelStorei(F.UNPACK_SKIP_ROWS,Ve),mt.pixelStorei(F.UNPACK_SKIP_IMAGES,vs),pt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&F.generateMipmap(wt),mt.unbindTexture()},this.initRenderTarget=function(S){It.get(S).__webglFramebuffer===void 0&&Ft.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ft.setTextureCube(S,0):S.isData3DTexture?Ft.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ft.setTexture2DArray(S,0):Ft.setTexture2D(S,0),mt.unbindTexture()},this.resetState=function(){$=0,B=0,nt=null,mt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}const zt=new Map;let $c=4;function O0(s){$c=Math.min(8,Math.max(1,s))}function Gi(s){return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Je(s,t=s){const e=document.createElement("canvas");return e.width=s,e.height=t,{c:e,ctx:e.getContext("2d")}}function _i(s,t=1,e=!0){const i=new Ti(s);return i.wrapS=pn,i.wrapT=pn,i.repeat.set(t,t),i.anisotropy=$c,e&&(i.colorSpace=Se),i.needsUpdate=!0,i}function Eo(s,t,e,i,n,o=.06){const r=s.getImageData(0,0,t,e),a=r.data;for(let l=0;l<a.length;l+=4){const c=(n()-.5)*i;a[l]=Math.max(0,Math.min(255,a[l]+c)),a[l+1]=Math.max(0,Math.min(255,a[l+1]+c)),a[l+2]=Math.max(0,Math.min(255,a[l+2]+c))}if(s.putImageData(r,0,0),o>0){s.globalAlpha=o,s.fillStyle="#000";for(let l=0;l<400;l++){const c=n()*2+.4;s.beginPath(),s.arc(n()*t,n()*e,c,0,Math.PI*2),s.fill()}s.globalAlpha=1}}function k0(s,t=1.4){const e=s.width,i=s.height,o=s.getContext("2d").getImageData(0,0,e,i).data,r=Je(e,i),a=r.ctx.createImageData(e,i),l=(h,f)=>o[((f+i)%i*e+(h+e)%e)*4]/255;for(let h=0;h<i;h++)for(let f=0;f<e;f++){const u=l(f-1,h)-l(f+1,h),d=l(f,h-1)-l(f,h+1),g=u*t,_=d*t,p=1,m=Math.hypot(g,_,p)||1,x=(h*e+f)*4;a.data[x]=(g/m*.5+.5)*255,a.data[x+1]=(_/m*.5+.5)*255,a.data[x+2]=(p/m*.5+.5)*255,a.data[x+3]=255}r.ctx.putImageData(a,0,0);const c=new Ti(r.c);return c.wrapS=c.wrapT=pn,c.colorSpace=Ui,c}function Gl(){const s="asphalt";if(!zt.has(s)){const{c:e,ctx:i}=Je(512),n=Gi(7);i.fillStyle="#8d8f92",i.fillRect(0,0,512,512);for(let f=0;f<5200;f++){const u=120+Math.floor(n()*70);i.fillStyle=`rgba(${u},${u},${u+3},${.25+n()*.5})`,i.beginPath(),i.arc(n()*512,n()*512,n()*1.7+.3,0,Math.PI*2),i.fill()}for(let f=0;f<26;f++){i.strokeStyle=`rgba(60,62,66,${.12+n()*.18})`,i.lineWidth=.7+n(),i.beginPath();let u=n()*512,d=n()*512;i.moveTo(u,d);const g=3+Math.floor(n()*5);for(let _=0;_<g;_++)u+=(n()-.5)*60,d+=(n()-.5)*60,i.lineTo(u,d);i.stroke()}Eo(i,512,512,26,n,.02);const o=_i(e,12),r=Je(512).c,a=r.getContext("2d");a.fillStyle="#808080",a.fillRect(0,0,512,512);const l=a.getImageData(0,0,512,512),c=Gi(9);for(let f=0;f<l.data.length;f+=4){const u=128+(c()-.5)*90;l.data[f]=l.data[f+1]=l.data[f+2]=u}a.putImageData(l,0,0);const h=k0(r,.9);h.repeat.set(12,12),zt.set(s+":map",o),zt.set(s+":normal",h)}return{map:zt.get(s+":map"),normal:zt.get(s+":normal")}}function B0(){const s="grass";if(zt.has(s))return zt.get(s);const t=512,{c:e,ctx:i}=Je(t),n=Gi(21);i.fillStyle="#5f8f4e",i.fillRect(0,0,t,t);for(let r=0;r<9e3;r++){const a=90+n()*80;i.strokeStyle=`rgba(${Math.floor(a*.62)},${Math.floor(a)},${Math.floor(a*.5)},${.25+n()*.5})`,i.lineWidth=1;const l=n()*t,c=n()*t;i.beginPath(),i.moveTo(l,c),i.lineTo(l+(n()-.5)*3,c-2-n()*4),i.stroke()}for(let r=0;r<60;r++)i.fillStyle=`rgba(255,235,150,${.1+n()*.2})`,i.beginPath(),i.arc(n()*t,n()*t,1+n(),0,Math.PI*2),i.fill();Eo(i,t,t,18,n,0);const o=_i(e,26);return zt.set(s,o),o}function Hl(){const s="brick";if(zt.has(s))return zt.get(s);const t=512,e=512,{c:i,ctx:n}=Je(t,e),o=Gi(33);n.fillStyle="#c9b9a6",n.fillRect(0,0,t,e);const r=64,a=26,l=5;for(let h=0;h*(a+l)<e;h++){const f=h%2?r/2:0;for(let u=-1;u*(r+l)<t+r;u++){const d=u*(r+l)+f,g=h*(a+l),_=o(),p=150+_*50,m=96+_*40,x=78+_*34;n.fillStyle=`rgb(${p|0},${m|0},${x|0})`,n.fillRect(d,g,r,a),n.fillStyle=`rgba(255,255,255,${.04+o()*.05})`,n.fillRect(d,g,r,3),n.fillStyle=`rgba(0,0,0,${.05+o()*.06})`,n.fillRect(d,g+a-3,r,3)}}Eo(n,t,e,22,o,0);const c=_i(i,3);return zt.set(s,c),c}function qs(s="#e9e2d6"){const t="plaster"+s;if(zt.has(t))return zt.get(t);const e=256,{c:i,ctx:n}=Je(e),o=Gi(12);n.fillStyle=s,n.fillRect(0,0,e,e);for(let a=0;a<1800;a++)n.fillStyle=`rgba(${o()>.5?"255,255,255":"120,110,96"},${o()*.06})`,n.beginPath(),n.arc(o()*e,o()*e,o()*3,0,Math.PI*2),n.fill();const r=_i(i,2);return zt.set(t,r),r}function rr(s="#a9793f"){const t="wood"+s;if(zt.has(t))return zt.get(t);const e=512,i=256,{c:n,ctx:o}=Je(e,i),r=Gi(44);o.fillStyle=s,o.fillRect(0,0,e,i);for(let l=0;l<260;l++){o.strokeStyle=`rgba(${r()>.5?"60,36,16":"240,200,150"},${.05+r()*.16})`,o.lineWidth=.6+r()*2.4,o.beginPath();const c=r()*i;o.moveTo(0,c);for(let h=0;h<=e;h+=32)o.lineTo(h,c+Math.sin(h*.02+l)*3+(r()-.5)*2);o.stroke()}for(let l=0;l<6;l++)o.strokeStyle="rgba(50,30,12,0.25)",o.lineWidth=1+r(),o.beginPath(),o.ellipse(r()*e,r()*i,16+r()*20,6+r()*8,r()*Math.PI,0,Math.PI*2),o.stroke();const a=_i(n,1);return zt.set(t,a),a}function ar(s="#b9bec6"){const t="concrete"+s;if(zt.has(t))return zt.get(t);const e=512,{c:i,ctx:n}=Je(e),o=Gi(66);n.fillStyle=s,n.fillRect(0,0,e,e);for(let a=0;a<30;a++)n.fillStyle=`rgba(90,95,105,${.03+o()*.05})`,n.beginPath(),n.ellipse(o()*e,o()*e,20+o()*90,12+o()*50,o()*Math.PI,0,Math.PI*2),n.fill();Eo(n,e,e,16,o,0);const r=_i(i,6);return zt.set(t,r),r}function z0(){const s="chain";if(zt.has(s))return zt.get(s);const t=128,{c:e,ctx:i}=Je(t);i.clearRect(0,0,t,t),i.strokeStyle="rgba(228,236,245,0.95)",i.lineWidth=3;for(let o=-t;o<t*2;o+=32)i.beginPath(),i.moveTo(o,0),i.lineTo(o+t,t),i.stroke(),i.beginPath(),i.moveTo(o,t),i.lineTo(o+t,0),i.stroke();const n=_i(e,1);return n.wrapS=n.wrapT=pn,zt.set(s,n),n}function G0(){const s="glass";if(zt.has(s))return zt.get(s);const t=128,e=128,{c:i,ctx:n}=Je(t,e),o=n.createLinearGradient(0,0,t,e);o.addColorStop(0,"#cfe9ff"),o.addColorStop(.45,"#8fc0e8"),o.addColorStop(.46,"#e8f6ff"),o.addColorStop(1,"#6ea6cf"),n.fillStyle=o,n.fillRect(0,0,t,e),n.fillStyle="rgba(255,255,255,0.5)",n.beginPath(),n.moveTo(0,e*.2),n.lineTo(t*.7,0),n.lineTo(t,0),n.lineTo(0,e*.6),n.fill();const r=_i(i,1);return zt.set(s,r),r}function H0(){const s="ball";if(zt.has(s))return zt.get(s);const t=256,{c:e,ctx:i}=Je(t),n=Gi(88);i.fillStyle="#d9762f",i.fillRect(0,0,t,t);for(let r=0;r<3e3;r++){const a=n();i.fillStyle=`rgba(${a>.5?"255,190,120":"120,52,18"},${n()*.12})`,i.beginPath(),i.arc(n()*t,n()*t,n()*1.6,0,Math.PI*2),i.fill()}i.strokeStyle="#2b1a10",i.lineWidth=5,i.beginPath(),i.moveTo(0,t/2),i.lineTo(t,t/2),i.stroke(),i.beginPath(),i.moveTo(t/2,0),i.lineTo(t/2,t),i.stroke(),i.beginPath(),i.arc(t*.5,t*.5,t*.32,0,Math.PI*2),i.stroke();const o=_i(e,1);return zt.set(s,o),o}function Ys(s){const t="poster"+s;if(zt.has(t))return zt.get(t);const e=256,i=340,{c:n,ctx:o}=Je(e,i),r=Gi(s.length*41+3),a=o.createLinearGradient(0,0,e,i);if(a.addColorStop(0,"#fdf3e3"),a.addColorStop(1,"#f2e3cd"),o.fillStyle=a,o.fillRect(0,0,e,i),s==="basket")o.fillStyle="#12324c",o.fillRect(0,0,e,74),o.fillStyle="#ff8f4d",o.beginPath(),o.arc(e/2,120,52,Math.PI,0),o.fill(),o.fillStyle="#12324c",o.fillRect(e/2-5,92,10,96),o.strokeStyle="#12324c",o.lineWidth=4,o.beginPath(),o.arc(e/2,214,42,0,Math.PI),o.stroke(),o.fillStyle="#12324c",o.font='bold 30px "Trebuchet MS", sans-serif',o.textAlign="center",o.fillText("TRYOUTS",e/2,286),o.font='bold 15px "Trebuchet MS", sans-serif',o.fillText("BASKETBALL CLUB · GYM 3PM",e/2,310);else if(s==="photo"){o.fillStyle="#0d2033",o.fillRect(0,0,e,i);const c=o.createRadialGradient(e*.5,i*.35,6,e*.5,i*.35,130);c.addColorStop(0,"#ffd6a1"),c.addColorStop(1,"#0d2033"),o.fillStyle=c,o.fillRect(0,0,e,i),o.strokeStyle="#ffb3c8",o.lineWidth=5,o.beginPath(),o.arc(e/2,112,34,0,Math.PI*2),o.stroke(),o.beginPath(),o.arc(e/2,112,17,0,Math.PI*2),o.stroke(),o.fillStyle="#fff",o.font="bold 27px Georgia, serif",o.textAlign="center",o.fillText("PHOTO CLUB",e/2,214),o.font="14px Georgia, serif",o.fillStyle="#ffb3c8",o.fillText("capture the moment",e/2,240),o.fillStyle="#9fd8ff",o.font='11px "Trebuchet MS", sans-serif',o.fillText("ROOM 204 · AFTER CLASS",e/2,282)}else if(s==="festival"){o.fillStyle="#3b1440",o.fillRect(0,0,e,88);for(let c=0;c<22;c++)o.fillStyle=["#ffcf6b","#ff7aa2","#38d6c2","#9fd8ff"][c%4],o.beginPath(),o.arc(14+r()*(e-28),16+r()*56,4+r()*5,0,Math.PI*2),o.fill();o.fillStyle="#3b1440",o.font="bold 34px Georgia, serif",o.textAlign="center",o.fillText("SPRING",e/2,150),o.fillText("FEST",e/2,190),o.fillStyle="#c26a8a",o.font='15px "Trebuchet MS", sans-serif',o.fillText("FRIDAY · MAIN QUAD",e/2,236),o.fillText("MUSIC · ART · FOOD",e/2,260)}else{const c=o.createLinearGradient(0,0,0,i);c.addColorStop(0,"#1b3a57"),c.addColorStop(.6,"#f0a964"),c.addColorStop(1,"#2a1c2e"),o.fillStyle=c,o.fillRect(0,0,e,i);for(let h=0;h<26;h++){const f=10+r()*26,u=40+r()*120;o.fillStyle=`rgba(10,16,30,${.55+r()*.35})`,o.fillRect(r()*e,i-u,f,u),o.fillStyle="rgba(255,220,150,0.55)";for(let d=0;d<8;d++)r()>.5&&o.fillRect(r()*e,i-u+r()*u,2,3)}o.fillStyle="#fff",o.font="bold 22px Georgia, serif",o.textAlign="center",o.fillText("CITY LIGHTS",e/2,46)}o.strokeStyle="rgba(0,0,0,0.18)",o.lineWidth=6,o.strokeRect(0,0,e,i);const l=_i(n,1);return zt.set(t,l),l}function V0(){const s="petal";if(zt.has(s))return zt.get(s);const t=64,{c:e,ctx:i}=Je(t);i.clearRect(0,0,t,t);const n=i.createRadialGradient(t/2,t/2,2,t/2,t/2,t/2);n.addColorStop(0,"rgba(255,240,246,1)"),n.addColorStop(.55,"rgba(255,190,214,0.95)"),n.addColorStop(1,"rgba(255,150,190,0)"),i.fillStyle=n,i.beginPath(),i.ellipse(t/2,t/2,t*.3,t*.42,.5,0,Math.PI*2),i.fill();const o=new Ti(e);return o.colorSpace=Se,zt.set(s,o),o}function W0(){const s="blob";if(zt.has(s))return zt.get(s);const t=128,{c:e,ctx:i}=Je(t),n=i.createRadialGradient(t/2,t/2,2,t/2,t/2,t/2);n.addColorStop(0,"rgba(0,0,0,0.55)"),n.addColorStop(.6,"rgba(0,0,0,0.25)"),n.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=n,i.fillRect(0,0,t,t);const o=new Ti(e);return zt.set(s,o),o}function X0(){const s="note";if(zt.has(s))return zt.get(s);const t=256,e=256,{c:i,ctx:n}=Je(t,e);n.fillStyle="#fdf7e3",n.fillRect(0,0,t,e),n.strokeStyle="rgba(120,150,190,0.35)",n.lineWidth=1;for(let r=44;r<e;r+=26)n.beginPath(),n.moveTo(16,r),n.lineTo(t-16,r),n.stroke();n.strokeStyle="rgba(255,140,170,0.5)",n.beginPath(),n.moveTo(40,0),n.lineTo(40,e),n.stroke(),n.fillStyle="rgba(30,40,60,0.75)",n.font="15px Georgia, serif",n.fillText("notes",52,30);const o=_i(i,1);return zt.set(s,o),o}function Kc(s=3){const t="grad"+s;if(zt.has(t))return zt.get(t);const e=new Uint8Array(s);for(let n=0;n<s;n++)e[n]=Math.round((n+1)*(255/s));const i=new Rc(e,s,1,oa);return i.minFilter=Re,i.magFilter=Re,i.generateMipmaps=!1,i.needsUpdate=!0,zt.set(t,i),i}const ro=()=>Kc(3);function Ct(s,t={}){return new rs({color:new Pt(s),gradientMap:ro(),...t})}function Oe(s,t=.92,e=0){return new fn({color:new Pt(s),roughness:t,metalness:e})}class q0{constructor(t="high"){this.quality=t,this.root=new Ht,this.colliders=[],this.landmarks={},this.spots={},this.clouds=[],this.petalData=[],this.lampMats=[],this.time=0,this.mood="day",this.hallLights=[],this.spawn=new R(0,0,24),this.courtCenter=new R(13,0,8),this.hoops=[],this.rooftopY=13,this.scene=null,this.buildSky(),this.buildLights(),this.buildGround(),this.buildSchool(),this.buildHall(),this.buildStudio(),this.buildRoof(),this.buildCourt(),this.buildFence(),this.buildTrees(),this.buildProps(),this.buildPetals(),this.setMood("day")}addColliderBox(t,e,i,n){this.colliders.push({kind:"box",x1:Math.min(t,i),z1:Math.min(e,n),x2:Math.max(t,i),z2:Math.max(e,n)})}addColliderCircle(t,e,i){this.colliders.push({kind:"circle",x:t,z:e,r:i})}mesh(t,e,i=0,n=0,o=0){const r=new et(t,e);return r.position.set(i,n,o),r.castShadow=this.quality!=="low",r.receiveShadow=!0,r}boxMesh(t,e,i,n,o,r,a,l=0){const c=this.mesh(new se(t,e,i),n,o,r,a);return c.rotation.y=l,c}buildSky(){const t=new ae(300,32,20);this.skyMat=new zi({side:qe,depthWrite:!1,fog:!1,uniforms:{top:{value:new Pt("#3f7fd0")},bottom:{value:new Pt("#d8ecff")},sunDir:{value:new R(.4,.55,.3).normalize()},sunColor:{value:new Pt("#fff3d0")}},vertexShader:`varying vec3 vPos;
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
        }`});const e=new et(t,this.skyMat);e.renderOrder=-10,this.root.add(e),this.landmarks.sky=e;const i=document.createElement("canvas");i.width=256,i.height=128;const n=i.getContext("2d"),o=n.createRadialGradient(128,64,8,128,64,120);o.addColorStop(0,"rgba(255,255,255,0.95)"),o.addColorStop(.4,"rgba(255,255,255,0.55)"),o.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=o;for(let a=0;a<8;a++)n.beginPath(),n.ellipse(50+Math.random()*156,55+Math.random()*40,40+Math.random()*46,22+Math.random()*22,0,0,Math.PI*2),n.fill();const r=new Ti(i);r.colorSpace=Se;for(let a=0;a<9;a++){const l=new yu(new Tc({map:r,transparent:!0,opacity:.55,depthWrite:!1,fog:!1})),c=a/9*Math.PI*2+Math.random(),h=120+Math.random()*90;l.position.set(Math.cos(c)*h,45+Math.random()*35,Math.sin(c)*h),l.scale.set(70+Math.random()*50,26+Math.random()*16,1),l.renderOrder=-5,this.clouds.push(l),this.root.add(l)}}buildLights(){this.hemi=new Uu(13625087,8228724,1.02),this.root.add(this.hemi),this.sun=new ku(16773334,2.05),this.sun.position.set(-28,46,34),this.sun.castShadow=this.quality!=="low";const t=this.quality==="ultra"?2048:1024;this.sun.shadow.mapSize.set(t,t);const e=this.sun.shadow.camera;e.left=-46,e.right=46,e.top=46,e.bottom=-46,e.near=1,e.far=180,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,this.sun.target.position.set(4,0,-2),this.root.add(this.sun,this.sun.target)}buildGround(){const t=Oe("#ffffff",1);t.map=B0();const e=this.mesh(new ne(260,260),t,0,-.02,0);e.rotation.x=-Math.PI/2,e.receiveShadow=!0,this.root.add(e);const i=Gl(),n=Oe("#ffffff",.97);n.map=i.map,n.normalMap=i.normal,n.normalScale.set(.55,.55);const o=this.mesh(new ne(64,66),n,0,0,2);o.rotation.x=-Math.PI/2,o.receiveShadow=!0,this.root.add(o);const r=Oe("#ffffff",.95);r.map=ar("#cfcac2");const a=this.mesh(new ne(7,46),r,0,.012,10);a.rotation.x=-Math.PI/2,a.receiveShadow=!0,this.root.add(a);const l=new rs({color:15987178,gradientMap:ro()});for(let c=0;c<4;c++){const h=this.mesh(new ne(4.6,.35),l,0,.02,-22-c*1.2);h.rotation.x=-Math.PI/2,this.root.add(h)}}buildSchool(){const t=Oe("#ffffff",.95);t.map=qs("#e7ded0");const e=Oe("#ffffff",.95);e.map=Hl();const i=Ct("#f4efe6"),n=new fn({color:16777215,map:G0(),roughness:.18,metalness:.35,transparent:!0,opacity:.82}),o=Ct("#3f4b5e"),r=Oe("#6b7480",.9),a=26,l=-36,c=12,h=13,f=a*2-4.4,u=this.boxMesh(f,h,c,t,0,h/2,l);u.receiveShadow=!0,this.root.add(u),this.landmarks.school=u,this.addColliderBox(-a,l-c/2,a,l+c/2);const d=this.boxMesh(a*2+.3,2.1,c+.3,e,0,1.05,l);this.root.add(d);for(const U of[4.4,8.6,12.8]){const G=this.boxMesh(a*2+.4,.35,c+.4,i,0,U,l);this.root.add(G)}const g=this.boxMesh(a*2+.6,.4,c+.6,r,0,h+.2,l);this.root.add(g);const _=l+c/2+.07,p=9;for(let U=0;U<3;U++){const G=2.6+U*4.2;for(let I=0;I<p;I++){const H=-a+3.4+I*((a*2-6.8)/(p-1));if(U===0&&Math.abs(H)<5.6)continue;const $=2.1,B=2.5,nt=this.mesh(new ne($,B),n,H,G+B/2,_);nt.castShadow=!1,this.root.add(nt);const X=this.boxMesh($+.22,B+.22,.16,o,H,G+B/2,_-.04);this.root.add(X);const tt=this.boxMesh(.08,B,.18,o,H,G+B/2,_+.02);this.root.add(tt);const it=this.boxMesh($+.4,.1,.34,i,H,G-.1,_+.06);this.root.add(it)}}const m=0,x=this.boxMesh(7.4,5.2,.7,i,m,2.6,l+c/2+.12);this.root.add(x);const w=Ct("#26303f",{});for(const U of[-1,1]){const G=this.boxMesh(2.5,4.2,.2,w,m+U*1.4,2.1,l+c/2+.55);this.root.add(G);const I=this.mesh(new ae(.06,8,8),Ct("#d9c48a"),m+U*.35,2.1,l+c/2+.72);this.root.add(I),this.landmarks["door"+U]=G}const y=this.mesh(new ne(6.2,1.2),n,m,4.8,l+c/2+.5);this.root.add(y);const T=this.boxMesh(9.2,.22,3.2,Ct("#d9d2c4"),m,4.6,l+c/2+1.6);this.root.add(T);for(const U of[-1,1]){const G=this.mesh(new Nt(.08,.08,4.6,10),Ct("#5d6675"),m+U*4.2,2.3,l+c/2+2.9);this.root.add(G),this.addColliderCircle(m+U*4.2,l+c/2+2.9,.22)}for(let U=0;U<3;U++){const G=this.boxMesh(9.4-U*.5,.18,1+U*.8,Ct("#cfc7b8"),m,.09+U*.18,l+c/2+1.2+U*.75);G.receiveShadow=!0,this.root.add(G)}const E=document.createElement("canvas");E.width=1024,E.height=256;const v=E.getContext("2d");v.fillStyle="#12324c",v.fillRect(0,0,1024,256),v.fillStyle="#eaf4ff",v.font="bold 92px Georgia, serif",v.textAlign="center",v.textBaseline="middle",v.fillText("NORTHSIDE HIGH",512,112),v.font='34px "Trebuchet MS", sans-serif',v.fillStyle="#9fd8ff",v.fillText("est. 1954 · home of the falcons",512,196);const b=new Ti(E);b.colorSpace=Se;const L=this.mesh(new ne(8.6,2.15),new fe({map:b}),0,6.6,l+c/2+.72);this.root.add(L),this.landmarks.sign=L;const C=this.boxMesh(4.6,3,3.6,t,7.2,h+.4+1.5,l-1.5);this.root.add(C);const N=this.boxMesh(1.3,2.3,.12,Ct("#2a3342"),6.1,h+.4+1.15,l+.34);this.root.add(N),this.landmarks.roofHut=C,this.spots.hallDoor={id:"hallDoor",pos:new R(0,0,l+c/2+1.4),label:{ru:"Войти в школу",en:"Enter the school"},radius:2.2},this.spots.roofDoor={id:"roofDoor",pos:new R(24,0,l+c/2+1.5),label:{ru:"Подняться на крышу",en:"Go up to the roof"},radius:2}}buildHall(){const e=new Ht;e.position.set(-100,0,0),this.root.add(e);const i=g=>(e.add(g),g),n=Oe("#ffffff",.85);n.map=ar("#bdb6aa");const o=i(this.mesh(new ne(18,12),n,0,.02,-36));o.rotation.x=-Math.PI/2;const r=Oe("#ffffff",.95);r.map=qs("#efe6d6"),i(this.boxMesh(18.6,5.4,.4,r,0,2.7,-42.2));for(const g of[-1,1])i(this.boxMesh(.4,5.4,12.4,r,g*9.2,2.7,-36)),this.addColliderBox(-100+g*9,-42.4,-100+g*9.4,-29.8);for(const g of[-1,1])i(this.boxMesh(6.2,5.4,.4,r,g*6.1,2.7,-30)),this.addColliderBox(-100+g*6.1-3.1,-30.3,-100+g*6.1+3.1,-29.7);i(this.boxMesh(6.4,1.2,.4,r,0,4.8,-30)),i(this.boxMesh(18.6,.3,12.6,Ct("#f6f0e4"),0,5.4,-36)),this.addColliderBox(-100-9.2,-42.4,-100+9.2,-41.9);const a=Ct("#e8dfcf");i(this.boxMesh(.4,5.2,.6,a,-3.1,2.6,-29.9)),i(this.boxMesh(.4,5.2,.6,a,3.1,2.6,-29.9)),i(this.boxMesh(6.6,.4,.6,a,0,5.3,-29.9));const l=Ct("#4d7f9c"),c=Ct("#2f576e");for(let g=0;g<8;g++){const _=-31.6-g*.98;i(this.boxMesh(.9,2.2,.55,l,-8.35,1.1,_)),i(this.boxMesh(.06,.06,.62,c,-7.88,1.85,_)),i(this.boxMesh(.05,.14,.05,c,-7.86,1.1,_-.2))}this.addColliderBox(-100-8.9,-39.8,-100-7.85,-31.1),["basket","photo","festival","skyline"].forEach((g,_)=>{const p=i(this.mesh(new ne(1.32,1.78),new fe({map:Ys(g)}),8.94,2.55,-32.6-_*2.2));p.rotation.y=-Math.PI/2,p.rotation.z=(_%2?1:-1)*.02}),i(this.boxMesh(.14,2.4,1.5,Ct("#31465e"),-9.05,1.2,-36.4));const f=i(this.mesh(new ne(.66,.86),new fe({map:Ys("photo")}),-8.93,2.75,-36.4));f.rotation.y=Math.PI/2,i(this.boxMesh(1.2,2.4,3,Ct("#6b5b47"),8.4,1.2,-39.4));const u=i(this.mesh(new ne(2.4,2),new fn({color:16777215,transparent:!0,opacity:.25,roughness:.1,metalness:.4}),7.78,1.35,-39.4));u.rotation.y=-Math.PI/2,this.addColliderBox(-100+7.8,-40.9,-91,-37.9);const d=this.bench(2.2,0,-34.5,0);d.position.x=-100+2.2,e.add(d);for(const g of[-32.5,-39.5]){const _=new gl(16773852,1.6,17,2);_.position.set(0,4.6,g),e.add(_),this.hallLights.push(_),i(this.boxMesh(2.4,.08,.7,new fe({color:16774883}),0,5.15,g))}this.spots.hallEntry={id:"hallEntry",pos:new R(-100,0,-32.2),label:{ru:"Выйти на улицу",en:"Go outside"},radius:2},this.spots.hallCenter={id:"hallCenter",pos:new R(-100,0,-36),label:{ru:"Школьный холл",en:"School hall"},radius:1.4},this.spots.studioDoor={id:"studioDoor",pos:new R(-100-7.2,0,-36.4),label:{ru:"Фотоклуб, кабинет 204",en:"Photo club, room 204"},radius:1.8}}buildStudio(){const e=new Ht;e.position.set(-200,0,0),this.root.add(e);const i=_=>(e.add(_),_),n=Oe("#ffffff",.7);n.map=rr("#b98d5c");const o=i(this.mesh(new ne(9,7),n,0,.02,-36));o.rotation.x=-Math.PI/2;const r=Oe("#ffffff",.95);r.map=qs("#e9decd"),i(this.boxMesh(9.4,4.2,.3,r,0,2.1,-39.6)),i(this.boxMesh(9.4,4.2,.3,r,0,2.1,-32.4));for(const _ of[-1,1])i(this.boxMesh(.3,4.2,7.4,r,_*4.6,2.1,-36)),this.addColliderBox(-200+_*4.45,-39.8,-200+_*4.75,-32.3);this.addColliderBox(-200-4.8,-39.8,-200+4.8,-39.5),this.addColliderBox(-200-4.8,-32.6,-200+4.8,-32.3),i(this.boxMesh(9.4,.2,7.4,Ct("#f3ead9"),0,4.3,-36));const a=new fe({color:16771256}),l=i(this.mesh(new ne(1.6,1.5),a,-4.62,2.4,-36.6));l.rotation.y=Math.PI/2;const c=new gl(16766106,1.6,12,2);c.position.set(-3.6,2.6,-36.6),e.add(c),this.hallLights.push(c);const h=i(this.mesh(new Nt(.12,.12,3.2,12),Ct("#8a7f70"),3.4,1.6,-38.4));h.rotation.z=Math.PI/2;const f=i(this.mesh(new ne(4.2,3.4),new rs({color:16052196,gradientMap:ro()}),1.6,1.7,-39.4));f.rotation.y=0;const u=Ct("#7a5a3c");i(this.boxMesh(2.6,.1,1.1,u,-2.4,.85,-38.6));for(const[_,p]of[[-1,-.4],[-1,.4],[1,-.4],[1,.4]])i(this.boxMesh(.08,.85,.08,u,-2.4+_*1.15,.42,-38.6+p*.4));i(this.boxMesh(.34,.24,.18,Ct("#22262f"),-2.6,1.03,-38.5));const d=i(this.mesh(new Nt(.09,.1,.16,14),Ct("#39404f"),-2.6,1.03,-38.32));d.rotation.x=Math.PI/2;for(let _=0;_<4;_++)i(this.boxMesh(.44,.3,.008,new fe({color:16249574}),-3.1+_*.52,.93,-38.9));for(let _=0;_<6;_++){const p=-3.2+_%3*1.2,m=2.5+Math.floor(_/3)*.9,x=i(this.mesh(new ne(.85,.62),new fe({color:_%2?15331830:16509144}),p,m,-39.42));x.rotation.z=(_%2?1:-1)*.03}i(this.boxMesh(1.1,1.6,.5,Ct("#5c6c7a"),3.6,.8,-35.6)),i(this.boxMesh(2,.12,.8,Ct("#6f4f33"),-.4,.42,-34.4));for(const _ of[-.9,.9])i(this.boxMesh(.1,.42,.1,Ct("#6f4f33"),-.4+_,.21,-34.4));["photo","skyline","festival"].forEach((_,p)=>{const m=i(this.mesh(new ne(1,1.35),new fe({map:Ys(_)}),4.42,2.5,-34.2-p*1.5));m.rotation.y=-Math.PI/2}),this.spots.studioExit={id:"studioExit",pos:new R(-200,0,-33.2),label:{ru:"Выйти в холл",en:"Back to the hall"},radius:1.8},this.spots.studioCenter={id:"studioCenter",pos:new R(-200,0,-36),label:{ru:"Фотоклуб",en:"Photo club"},radius:1.4}}buildRoof(){const i=new Ht;i.position.set(120,13,0),this.root.add(i);const n=_=>(i.add(_),_),o=Oe("#ffffff",.95);o.map=ar("#a9aeb6");const r=n(this.mesh(new se(24,.6,16),o,0,-.3,0));r.receiveShadow=!0;const a=Oe("#ffffff",.95);a.map=Hl(),n(this.mesh(new se(25,14,17),a,0,-7.3,0));const l=Ct("#cfc9bd"),c=Ct("#5f6b7c");n(this.boxMesh(24.4,.9,.4,l,0,.45,-8)),n(this.boxMesh(24.4,.9,.4,l,0,.45,8)),n(this.boxMesh(.4,.9,16,l,-12,.45,0)),n(this.boxMesh(.4,.9,16,l,12,.45,0)),this.addColliderBox(120-12.4,-8.4+0,120+12.4,-7.6),this.addColliderBox(120-12.4,7.6,120+12.4,8.4),this.addColliderBox(120-12.4,-8.4,120-11.6,8.4),this.addColliderBox(120+11.6,-8.4,120+12.4,8.4);for(let _=0;_<=12;_++){const p=-12+_*2;n(this.mesh(new se(.05,.9,.05),c,p,1.35,-8)),n(this.mesh(new se(.05,.9,.05),c,p,1.35,8))}for(let _=0;_<=8;_++){const p=-8+_*2;n(this.mesh(new se(.05,.9,.05),c,-12,1.35,p)),n(this.mesh(new se(.05,.9,.05),c,12,1.35,p))}n(this.boxMesh(24,.06,.06,c,0,1.8,-8)),n(this.boxMesh(24,.06,.06,c,0,1.8,8)),n(this.boxMesh(.06,.06,16,c,-12,1.8,0)),n(this.boxMesh(.06,.06,16,c,12,1.8,0)),n(this.mesh(new Nt(1.5,1.5,2.4,18),Ct("#8f979f"),-7.5,1.5,-4.6));for(let _=0;_<4;_++)n(this.mesh(new Nt(.07,.07,1.2,8),Ct("#5b6470"),-8.6+_*.73,.6,-4.6));n(this.mesh(new Fn(1.65,.5,18),Ct("#6f7885"),-7.5,2.95,-4.6)),this.addColliderCircle(120-7.5,-4.6,1.75),n(this.mesh(new Nt(.05,.08,6,8),Ct("#7a8391"),8.6,3.2,-5.5));for(let _=0;_<3;_++)n(this.mesh(new se(1.6-_*.4,.04,.04),Ct("#7a8391"),8.6,3.9+_*.7,-5.5));this.addColliderCircle(120+8.6,-5.5,.3);const h=this.bench(2.6,0,-4.2,0);h.position.x=120+2.4,i.add(h),this.addColliderBox(121,-4.9,120+3.8,-3.6);const f=this.bench(2.2,0,5.4,Math.PI);f.position.x=120-4.2,i.add(f),this.addColliderBox(120-5.4,4.8,117,6);for(const[_,p]of[[5.6,5.4],[-9.4,3.2]])n(this.mesh(new Nt(.62,.5,.6,12),Ct("#a8724a"),_,.3,p)),n(this.mesh(new ss(.66,1),Ct("#4e7f4a"),_,1,p)).scale.set(1,.9,1),this.addColliderCircle(120+_,p,.7);const u=new fn({color:16767392,emissive:16757340,emissiveIntensity:2.2});for(let _=0;_<16;_++){const p=_/15,m=-10+p*20,x=-7.2+Math.sin(p*Math.PI)*.6;n(this.mesh(new ae(.055,8,6),u,m,2.3-Math.sin(p*Math.PI)*.4,x))}for(const _ of[-10,10])n(this.mesh(new Nt(.05,.06,2.6,8),Ct("#5f6b7c"),_,1.3,-7.2));n(this.boxMesh(4.2,2.8,3.2,(()=>{const _=Oe("#ffffff",.95);return _.map=qs("#e2d8c6"),_})(),7.4,1.4,4.6)),n(this.boxMesh(1.2,2.2,.1,Ct("#2a3342"),6.4,1.1,3.05)),this.addColliderBox(120+5.3,3,120+9.5,6.2);const d=new fe({color:2766160,transparent:!0,opacity:.9}),g=new fe({color:3951211});for(let _=0;_<26;_++){const p=-Math.PI*.75+_/25*Math.PI*1.5,m=46+Math.random()*60,x=Math.cos(p)*m,w=Math.sin(p)*m,y=12+Math.random()*34,T=6+Math.random()*10,E=6+Math.random()*10;if(n(this.mesh(new se(T,y,E),_%3?d:g,x,-13+y/2,w)),Math.random()>.5){const v=n(this.mesh(new se(T*.4,3,E*.4),g,x,-13+y+1.5,w));v.castShadow=!1}}this.spots.roofExit={id:"roofExit",pos:new R(120+6.4,13,2.4),label:{ru:"Спуститься вниз",en:"Go back down"},radius:2},this.spots.roofView={id:"roofView",pos:new R(118,13,-6.2),label:{ru:"Полюбоваться видом",en:"Take in the view"},radius:2.4},this.spots.roofCenter={id:"roofCenter",pos:new R(120,13,0),label:{ru:"Крыша",en:"Rooftop"},radius:1.4}}bench(t,e,i,n=0){const o=new Ht,r=Oe("#ffffff",.85);r.map=rr();const a=Ct("#3c4451");for(let l=0;l<3;l++){const c=new et(new se(t,.07,.16),r);c.position.set(0,.44,-.2+l*.19),c.castShadow=!0,c.receiveShadow=!0,o.add(c)}for(let l=0;l<2;l++){const c=new et(new se(t,.14,.06),r);c.position.set(0,.66+l*.17,-.3),o.add(c)}for(const l of[-1,1]){const c=new et(new se(.08,.44,.5),a);c.position.set(l*(t/2-.16),.22,-.02),o.add(c);const h=new et(new se(.06,.06,.56),a);h.position.set(l*(t/2-.16),.62,-.02),o.add(h)}return o.position.set(0,e,i),o.rotation.y=n,this.root.add(o),o}buildCourt(){const o=Gl(),r=Oe("#ffffff",.95);r.map=o.map.clone(),r.map.needsUpdate=!0,r.map.repeat.set(3,5),r.normalMap=o.normal,r.normalScale.set(.35,.35);const a=this.mesh(new ne(15,26),r,13,.018,8);a.rotation.x=-Math.PI/2,a.receiveShadow=!0,this.root.add(a);const l=new rs({color:2781062,gradientMap:ro(),transparent:!0,opacity:.82}),c=new fe({color:16119800,transparent:!0,opacity:.9});for(const u of[-1,1]){const d=this.mesh(new ne(5.2,5.8),l,13,.022,8+u*10.1);d.rotation.x=-Math.PI/2,this.root.add(d);const g=this.mesh(new On(1.75,1.87,40),c,13,.026,8+u*(26/2-5.8));g.rotation.x=-Math.PI/2,this.root.add(g);const _=this.mesh(new On(6.6,6.72,44,1,u>0?Math.PI*.15:Math.PI*1.15,Math.PI*.86),c,13,.026,8+u*(26/2-1.4));_.rotation.x=-Math.PI/2,this.root.add(_);const p=this.mesh(new ne(5.2,.08),c,13,.026,8+u*(26/2-.4));p.rotation.x=-Math.PI/2,this.root.add(p)}for(const u of[-1,1]){const d=this.mesh(new ne(.08,26),c,13+u*7.3,.026,8);d.rotation.x=-Math.PI/2,this.root.add(d);const g=this.mesh(new ne(15,.08),c,13,.026,8+u*(26/2-.2));g.rotation.x=-Math.PI/2,this.root.add(g)}const h=this.mesh(new ne(15,.1),c,13,.026,8);h.rotation.x=-Math.PI/2,this.root.add(h);const f=this.mesh(new On(1.75,1.87,48),c,13,.026,8);f.rotation.x=-Math.PI/2,this.root.add(f);for(const u of[-1,1]){const d=8+u*13.2,g=new Ht,_=Ct("#3d4653"),p=new et(new Nt(.11,.13,3.6,12),_);p.position.set(0,1.8,0),p.castShadow=!0,g.add(p);const m=new et(new se(.12,.12,1.5),_);m.position.set(0,3.4,-u*.75),g.add(m);const x=new et(new se(1.85,1.1,.07),Oe("#f2f5f8",.4));x.position.set(0,3.35,-u*1.45),g.add(x);const w=new et(new se(1.95,1.2,.04),Ct("#e8622f"));w.position.set(0,3.35,-u*1.48),g.add(w);const y=new et(new ne(.62,.46),new fe({color:15229487,side:Ge}));y.position.set(0,3.28,-u*1.52),y.rotation.y=u>0?Math.PI:0,g.add(y);const T=new et(new ci(.23,.022,8,22),Ct("#e8622f"));T.rotation.x=Math.PI/2,T.position.set(0,3.05,-u*1.72),g.add(T);const E=new et(new Nt(.23,.14,.42,12,3,!0),new fe({color:15922938,wireframe:!0,transparent:!0,opacity:.55}));E.position.set(0,2.83,-u*1.72),g.add(E),g.position.set(13,0,d),this.root.add(g),this.addColliderCircle(13,d,.35),this.hoops.push({rim:new R(13,3.05,d-u*1.72),board:x,dir:u}),this.landmarks["hoop"+(u>0?2:1)]=g}for(let u=0;u<3;u++){const d=this.boxMesh(1,.35+u*.34,10,Ct("#8b93a1"),4.1-u*1,(.35+u*.34)/2,8);this.root.add(d);const g=this.boxMesh(1,.1,10,Ct("#d9a24a"),13-15/2-1.4-u*1,.4+u*.34,8);this.root.add(g)}this.addColliderBox(13-15/2-2.1,3,13-15/2-.8,13),this.landmarks.court=a}buildFence(){const t=Ct("#5a6675"),e=z0(),i=new fe({map:e,transparent:!0,opacity:.62,side:Ge,depthWrite:!1,alphaTest:.35}),n=(f,u,d,g)=>{const _=new ne(d,2.6),p=new et(_,i);p.position.set(f,1.3,u),p.rotation.y=g,this.root.add(p);const m=Math.max(2,Math.round(d/4));for(let w=0;w<=m;w++){const y=w/m-.5,T=f+Math.cos(g)*(y*d),E=u-Math.sin(g)*(y*d),v=this.mesh(new Nt(.06,.07,2.75,8),t,T,1.38,E);this.root.add(v)}const x=this.mesh(new se(d,.06,.06),t,f,2.68,u);x.rotation.y=g,this.root.add(x)};n(0,34,62,0),n(-31,2,64,Math.PI/2),n(31,2,64,Math.PI/2),this.addColliderBox(-32,33.6,32,34.4),this.addColliderBox(-31.4,-30,-30.6,34),this.addColliderBox(30.6,-30,31.4,34);const o=Ct("#2d3b50");for(const f of[-1,1]){const u=this.boxMesh(.7,4.4,.7,o,f*4.6,2.2,33.4);this.root.add(u)}const r=this.boxMesh(10,.55,.6,o,0,4.4,33.4);this.root.add(r);const a=document.createElement("canvas");a.width=512,a.height=128;const l=a.getContext("2d");l.fillStyle="#12324c",l.fillRect(0,0,512,128),l.fillStyle="#ffcf6b",l.font="bold 52px Georgia, serif",l.textAlign="center",l.textBaseline="middle",l.fillText("GO FALCONS",256,66);const c=new Ti(a);c.colorSpace=Se;const h=this.mesh(new ne(3.4,.85),new fe({map:c}),0,4.4,33.1);this.root.add(h),this.landmarks.gate=h}buildTrees(){const t=[[-16,-18,1.05],[-24,-10,.9],[-19,2,1.1],[-25,16,.95],[-15,26,1],[22,-16,1],[27,6,.9],[24,24,1.05],[8,28,.85],[-6,28,.95],[10,-22,.8],[-11,-22,.85]],e=Oe("#ffffff",.95);e.map=rr("#7a4f2e");const i=[Ct("#ffc2d6"),Ct("#ffd7e4"),Ct("#ffb0c9")],n=[Ct("#5e924c"),Ct("#6fa35a"),Ct("#517f42")];t.forEach(([o,r,a],l)=>{const c=new Ht,h=new et(new Nt(.16*a,.28*a,3.4*a,10),e);h.position.y=1.7*a,h.castShadow=!0,c.add(h);for(let g=0;g<3;g++){const _=new et(new Nt(.05*a,.1*a,1.6*a,6),e),p=g/3*Math.PI*2+l;_.position.set(Math.cos(p)*.5*a,2.9*a,Math.sin(p)*.5*a),_.rotation.set(Math.cos(p)*.6,0,Math.sin(p)*.6),c.add(_)}const u=l%3!==2?i:n,d=4;for(let g=0;g<d;g++){const _=(1.1+Math.random()*.6)*a,p=new et(new ss(_,1),u[g%u.length]),m=g/d*Math.PI*2+l*1.7;p.position.set(Math.cos(m)*.8*a,(3.6+Math.sin(g*2.1)*.5)*a,Math.sin(m)*.8*a),p.castShadow=!0,p.receiveShadow=!0,p.scale.y=.85,c.add(p)}c.position.set(o,0,r),this.root.add(c),this.addColliderCircle(o,r,.42*a),this.landmarks["tree"+l]=c;for(let g=0;g<7;g++)this.petalData.push({seed:Math.random()*1e3,speed:.35+Math.random()*.6,radius:1.4+Math.random()*1.8,height:3+Math.random()*2.2,center:new R(o,0,r),phase:Math.random()*Math.PI*2})});for(let o=0;o<8;o++){const r=-22+o*6.2;if(Math.abs(r)<6)continue;const a=this.mesh(new ss(.8,1),Ct(o%2?"#4f8247":"#5d9152"),r,.55,-28.6);a.scale.set(1.4,.9,1.1),this.root.add(a),this.addColliderCircle(r,-28.6,.9)}}buildPetals(){const t=this.petalData.length*3,e=new Float32Array(t*3),i=new Float32Array(t);for(let r=0;r<t;r++)i[r]=.11+Math.random()*.12;const n=new Ie;n.setAttribute("position",new Ei(e,3)),n.setAttribute("size",new Ei(i,1));const o=new Cc({map:V0(),size:.14,transparent:!0,opacity:.95,depthWrite:!1,sizeAttenuation:!0,color:16767462});this.petals=new Eu(n,o),this.petals.frustumCulled=!1,this.petalGeo=n,this.root.add(this.petals)}buildProps(){const t=this.bench(2.6,0,20);t.position.x=-3,t.rotation.y=Math.PI,this.root.add(t),this.addColliderBox(-4.4,19.3,-1.6,20.9);const e=this.bench(2.6,0,6);e.position.x=-3,this.root.add(e),this.addColliderBox(-4.4,5.3,-1.6,6.9);const i=Ct("#b9b2a4"),n=this.mesh(new Nt(2,2.2,.5,24),i,-12,.25,12);this.root.add(n);const o=this.mesh(new go(1.75,28),new fn({color:5217988,roughness:.1,metalness:.5,transparent:!0,opacity:.9}),-12,.52,12);o.rotation.x=-Math.PI/2,this.root.add(o);const r=this.mesh(new Nt(.22,.3,1.5,12),i,-12,1.2,12);this.root.add(r);const a=this.mesh(new Nt(.7,.3,.25,16),i,-12,2,12);this.root.add(a),this.addColliderCircle(-12,12,2.25),this.landmarks.fountain=n;const l=Ct("#6b5136");this.boxMesh(2.9,2.1,.16,l,-6.2,1.85,-29.2);const c=this.mesh(new ne(2.6,1.8),Oe("#c8a97a",.95),-6.2,1.85,-29.1);this.root.add(c),["festival","basket","photo","skyline"].forEach((g,_)=>{const p=this.mesh(new ne(.62,.84),new fe({map:Ys(g)}),-7.2+_%2*1.5+(_>1?.5:0),2.2-Math.floor(_/2)*.95,-29.03);p.rotation.z=(Math.random()-.5)*.08,this.root.add(p)}),[-7.4,-5].forEach(g=>this.root.add(this.mesh(new Nt(.05,.05,1.2,8),l,g,.6,-29.2))),this.addColliderBox(-7.7,-29.5,-4.7,-28.9),this.landmarks.notice=c,this.spots.notice={id:"notice",pos:new R(-6.2,0,-27.8),label:{ru:"Доска объявлений",en:"Notice board"},radius:2};for(const[g,_]of[[-20,22],[6,30],[26,20],[-26,-6],[20,-20]]){const p=this.mesh(new Nt(.07,.09,4.2,8),Ct("#3d4653"),g,2.1,_);this.root.add(p);const m=new fn({color:16773840,emissive:16764810,emissiveIntensity:.3,roughness:.4}),x=this.mesh(new ae(.22,10,8),m,g,4.25,_);this.root.add(x),this.lampMats.push(m),this.addColliderCircle(g,_,.2)}for(const[g,_]of[[2,18],[-2,-24],[21,3]]){const p=this.mesh(new Nt(.28,.24,.8,12),Ct("#4b7247"),g,.4,_);this.root.add(p),this.addColliderCircle(g,_,.32)}const u=new Ht,d=new et(new Nt(.04,.04,1.4,8),Ct("#4a5361"));d.rotation.z=Math.PI/2,d.position.y=.9,u.add(d);for(const g of[-1,1]){const _=new et(new Nt(.04,.05,.95,8),Ct("#4a5361"));_.position.set(g*.65,.47,0),u.add(_)}u.position.set(4.6,0,14),u.rotation.y=.4,this.root.add(u),this.addColliderCircle(4.6,14,.35),this.landmarks.ballRack=u,this.spots.ballRack={id:"ballRack",pos:new R(4.6,0,14.8),label:{ru:"Взять мяч",en:"Take the ball"},radius:1.7};for(let g=0;g<9;g++){const _=-22+Math.random()*44,p=-24+Math.random()*52;if(Math.abs(_-13)<9&&Math.abs(p-8)<14)continue;const m=this.mesh(new go(.5+Math.random()*.9,16),new fe({color:16761044,transparent:!0,opacity:.32,depthWrite:!1}),_,.015,p);m.rotation.x=-Math.PI/2,this.root.add(m)}}setMood(t){if(this.mood===t)return;this.mood=t;const e=this.skyMat.uniforms;t==="day"?(e.top.value.set("#4a86d8"),e.bottom.value.set("#dcefff"),e.sunColor.value.set("#fff6da"),e.sunDir.value.set(-.45,.62,.42).normalize(),this.sun.color.set("#fff2dd"),this.sun.intensity=2.2,this.sun.position.set(-30,50,36),this.hemi.color.set("#d6eaff"),this.hemi.groundColor.set("#75855f"),this.hemi.intensity=1,this.scene&&(this.scene.fog=null),this.lampMats.forEach(i=>{i.emissiveIntensity=.15}),this.hallLights.forEach(i=>{i.intensity=1.4}),this.clouds.forEach(i=>{i.material.opacity=.5})):(e.top.value.set("#20335e"),e.bottom.value.set("#ffb27a"),e.sunColor.value.set("#ffd8a0"),e.sunDir.value.set(-.85,.14,-.35).normalize(),this.sun.color.set("#ffb784"),this.sun.intensity=1.75,this.sun.position.set(46,16,-26),this.hemi.color.set("#8fa7d6"),this.hemi.groundColor.set("#5a4752"),this.hemi.intensity=.75,this.scene&&(this.scene.fog=new pa("#e9a479",40,190)),this.lampMats.forEach(i=>{i.emissiveIntensity=1.9}),this.hallLights.forEach(i=>{i.intensity=1}),this.clouds.forEach(i=>{i.material.opacity=.75}))}get currentMood(){return this.mood}update(t,e){this.time+=t;const i=this.petalGeo.getAttribute("position"),n=i.array;for(let o=0;o<this.petalData.length;o++){const r=this.petalData[o];for(let a=0;a<3;a++){const l=(o*3+a)*3,c=this.time*r.speed+r.phase+a*1.7,h=(c*.35+a*.33)%1;n[l]=r.center.x+Math.cos(c*.8+a)*r.radius+Math.sin(c*1.6)*.3,n[l+1]=r.height*(1-h)+.15,n[l+2]=r.center.z+Math.sin(c*.7+a*2)*r.radius+Math.cos(c*1.3)*.3}}i.needsUpdate=!0;for(let o=0;o<this.clouds.length;o++){const r=this.clouds[o];r.position.x+=t*(.6+o*.08),r.position.x>240&&(r.position.x=-240)}this.landmarks.sky.position.copy(e)}}const Y0=1775138,Vl=new Map;function Vt(s,t={}){const e=`${s}|${t.doubleSide?"d":""}|${t.map?t.map.uuid:""}`;let i=Vl.get(e);return i||(i=new rs({color:new Pt(s),gradientMap:Kc(4),map:t.map??null,side:t.doubleSide?Ge:Bi}),i.onBeforeCompile=n=>{n.uniforms.uRimColor={value:new Pt(12575999)},n.uniforms.uRimStrength={value:.34},n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRimColor;
uniform float uRimStrength;`).replace("#include <tonemapping_fragment>",`
          {
            float rim = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
            rim = pow(rim, 3.2);
            gl_FragColor.rgb += uRimColor * rim * uRimStrength;
          }
          #include <tonemapping_fragment>`)},i.customProgramCacheKey=()=>"toon-rim",Vl.set(e,i)),i}function un(s,t={}){return new fe({color:new Pt(s),map:t.map??null,transparent:(t.opacity??1)<1,opacity:t.opacity??1,depthWrite:(t.opacity??1)>=1,side:t.doubleSide?Ge:Bi})}const Wl=new Map;function $0(s){const t=Math.round(s*1e3);let e=Wl.get(t);return e||(e=new zi({uniforms:{uThickness:{value:s},uColor:{value:new Pt(Y0)}},vertexShader:`
        uniform float uThickness;
        void main() {
          vec3 n = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float dist = max(-mv.z, 0.05);
          mv.xyz += n * uThickness * (0.10 + dist * 0.055);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform vec3 uColor;
        void main() { gl_FragColor = vec4(uColor, 1.0); }`,side:qe}),Wl.set(t,e)),e}function ie(s,t=.03){const e=new et(s.geometry,$0(t));return e.castShadow=!1,e.receiveShadow=!1,e.renderOrder=-1,e.matrixAutoUpdate=!1,s.add(e),e}function lr(s,t){const e=t.segments??Math.max(6,s.length*4),i=new Au(s,!1,"catmullrom",.4),n=[],o=new R(0,1,0),r=new R,a=new R,l=new R;for(let g=0;g<=e;g++){const _=g/e,p=i.getPoint(_);i.getTangent(_,r).normalize();const m=t.push?t.push.clone().normalize():p.clone().setY(0).normalize();a.crossVectors(r,Math.abs(r.dot(o))>.95?m:o).normalize(),a.lengthSq()<.001&&a.set(1,0,0),l.crossVectors(a,r).normalize().lerp(m,.55).normalize();const x=Kr.lerp(t.width,t.tipWidth??t.width*.25,_*_)*.5,w=(t.thickness??t.width*.32)*(1-_*.6)*.5,y=(t.twist??0)*_,T=a.clone().multiplyScalar(Math.cos(y)).addScaledVector(l,Math.sin(y)),E=l.clone().multiplyScalar(Math.cos(y)).addScaledVector(a,-Math.sin(y));n.push([p.clone().addScaledVector(T,x).addScaledVector(E,w),p.clone().addScaledVector(T,-x).addScaledVector(E,w),p.clone().addScaledVector(T,-x).addScaledVector(E,-w),p.clone().addScaledVector(T,x).addScaledVector(E,-w)])}const c=[];for(const g of n)for(const _ of g)c.push(_.x,_.y,_.z);const h=[];for(let g=0;g<n.length-1;g++){const _=g*4,p=(g+1)*4;for(let m=0;m<4;m++){const x=(m+1)%4;h.push(_+m,p+m,p+x),h.push(_+m,p+x,_+x)}}h.push(0,2,1,0,3,2);const f=(n.length-1)*4;h.push(f,f+1,f+2,f,f+2,f+3);const u=new Ie;u.setAttribute("position",new te(c,3)),u.setIndex(h),u.computeVertexNormals();const d=new et(u,t.material);return d.castShadow=!0,d}function Zc(s,t,e){const i=document.createElement("canvas");i.width=s,i.height=t;const n=i.getContext("2d");e(n);const o=new Ti(i);return o.colorSpace=Se,o.anisotropy=4,o.needsUpdate=!0,o}function K0(s,t){return Zc(256,256,e=>{if(e.fillStyle=t,e.fillRect(0,0,256,256),s==="tummy")["MY","TUMMY","HURTS"].forEach((n,o)=>{e.save(),e.translate(128,82+o*50),e.rotate((o-1)*.04),e.font="bold 40px sans-serif",e.textAlign="center",e.fillStyle="#f2c94c",e.fillText(n,0,0),e.restore()});else if(s==="hearts"){const i=["MY","HEART","HURTS"],n=["#ffd166","#ff6b8a","#7ad7f0"];i.forEach((o,r)=>{e.save(),e.translate(128,74+r*56),e.rotate((r-1)*.05),e.font="bold 44px sans-serif",e.textAlign="center",e.fillStyle=n[r],e.fillText(o,0,0),e.restore()}),e.fillStyle="#38d6c2",e.beginPath(),e.arc(196,214,16,0,Math.PI*2),e.fill()}else if(s==="smiley")e.strokeStyle="#2b2330",e.lineWidth=9,e.beginPath(),e.arc(128,132,62,0,Math.PI*2),e.stroke(),e.fillStyle="#2b2330",e.beginPath(),e.arc(106,114,9,0,Math.PI*2),e.arc(150,114,9,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(128,136,34,.2,Math.PI-.2),e.stroke(),e.lineWidth=8,e.beginPath(),e.arc(128,132,74,Math.PI*1.08,Math.PI*1.92),e.stroke();else if(s==="plaid"){e.fillStyle="#e8934a",e.fillRect(0,0,256,256),e.fillStyle="rgba(120,52,26,.55)";for(let i=0;i<256;i+=64)e.fillRect(i,0,26,256),e.fillRect(0,i,256,26);e.fillStyle="rgba(255,240,200,.30)";for(let i=40;i<256;i+=64)e.fillRect(i,0,6,256),e.fillRect(0,i,256,6)}else{e.fillStyle=t,e.fillRect(0,0,256,256);for(let i=0;i<256;i+=42)e.fillStyle=i%84===0?"rgba(255,255,255,.85)":"rgba(20,20,30,.25)",e.fillRect(0,i,256,18)}})}function Z0(s,t){return Zc(512,512,e=>{e.fillStyle=t,e.fillRect(0,0,512,512);const i=e.createLinearGradient(0,512,0,0);i.addColorStop(0,"rgba(0,0,0,.10)"),i.addColorStop(.35,"rgba(0,0,0,0)"),i.addColorStop(1,"rgba(255,255,255,.08)"),e.fillStyle=i,e.fillRect(0,0,512,512);for(const n of[0,512])if(s==="tummy"){const o=["MY","TUMMY","HURTS"],r=["#f2c94c","#f2c94c","#f2c94c"];o.forEach((a,l)=>{e.save(),e.translate(n,214+l*20),e.rotate((l-1)*.04),e.font="bold 17px sans-serif",e.textAlign="center",e.fillStyle=r[l],e.fillText(a,0,0),e.restore()})}else if(s==="hearts"){const o=["MY","HEART","HURTS"],r=["#ffd166","#ff6b8a","#7ad7f0"];o.forEach((a,l)=>{e.save(),e.translate(n,196+l*24),e.rotate((l-1)*.05),e.font="bold 19px sans-serif",e.textAlign="center",e.fillStyle=r[l],e.fillText(a,0,0),e.restore()}),e.strokeStyle="#38d6c2",e.lineWidth=3,e.beginPath(),e.arc(n,288,9,0,Math.PI*2),e.stroke(),e.fillStyle="#ff6b8a",e.beginPath(),e.moveTo(n,320),e.bezierCurveTo(n-13,306,n-8,294,n,302),e.bezierCurveTo(n+8,294,n+13,306,n,320),e.fill()}else e.strokeStyle="#2b2330",e.lineWidth=4,e.beginPath(),e.arc(n,250,30,0,Math.PI*2),e.stroke(),e.fillStyle="#2b2330",e.beginPath(),e.arc(n-10,243,4,0,Math.PI*2),e.arc(n+10,243,4,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(n,252,15,.25,Math.PI-.25),e.stroke(),e.lineWidth=3.5,e.beginPath(),e.arc(n,250,36,Math.PI*1.1,Math.PI*1.9),e.stroke()})}function J0(s,t,e){const i=new Pt(s),n=new Pt(t);return`#${i.lerp(n,e).getHexString()}`}const $s=512;function Ae(s,t){const e=new Pt(s);return`rgba(${Math.round(e.r*255)},${Math.round(e.g*255)},${Math.round(e.b*255)},${t})`}function je(s,t){const e=new Pt(s),i={h:0,s:0,l:0};return e.getHSL(i),e.setHSL(i.h,i.s,Math.max(0,Math.min(1,i.l+t))),`#${e.getHexString()}`}function Zi(s,t,e,i,n,o=0){s.beginPath(),s.ellipse(t,e,Math.max(.1,i),Math.max(.1,n),o,0,Math.PI*2)}function Ks(s,t,e){s.beginPath(),s.moveTo(t,e)}function Q0(s,t,e,i,n,o,r){const{side:a,open:l,tilt:c}=r;s.save(),s.translate(t,e),s.rotate(c);const h=n*.5*Math.max(.1,l);if(r.closed||r.crescent){s.strokeStyle=o.lash,s.lineCap="round",s.lineWidth=9,Ks(s,-i*.46*a,n*.04),s.quadraticCurveTo(0,r.crescent?-n*.3:n*.24,i*.46*a,n*0),s.stroke(),s.lineWidth=4,s.strokeStyle=Ae(o.lash,.6),Ks(s,-i*.44*a,n*0),s.quadraticCurveTo(-i*.5*a,-n*.12,-i*.58*a,-n*.17),s.stroke(),s.restore();return}const f=s.createLinearGradient(0,-h,0,h);f.addColorStop(0,"#e7dcea"),f.addColorStop(.5,"#fdfbfd"),f.addColorStop(1,"#f4eef7"),s.fillStyle=f,s.beginPath(),s.moveTo(-i*.5*a,h*.3),s.quadraticCurveTo(-i*.3*a,-h*.92,i*.1*a,-h*.98),s.quadraticCurveTo(i*.46*a,-h*.92,i*.5*a,-h*.3),s.quadraticCurveTo(i*.3*a,h*.92,-i*.08*a,h),s.quadraticCurveTo(-i*.36*a,h*.86,-i*.5*a,h*.3),s.closePath(),s.fill(),s.save(),s.clip();const u=i*.37,d=Math.min(h*1.18,n*.62),g=i*.02*a,_=h*.02,p=s.createLinearGradient(0,_-d,0,_+d);p.addColorStop(0,je(o.eyeDark,-.16)),p.addColorStop(.42,o.eyeDark),p.addColorStop(.74,o.eye),p.addColorStop(1,je(o.eye,.12)),Zi(s,g,_,u,d),s.fillStyle=p,s.fill(),s.lineWidth=4,s.strokeStyle=Ae(je(o.eyeDark,-.22),.75),s.stroke(),Zi(s,g,_+d*.05,u*.4,d*.44),s.fillStyle=je(o.eyeDark,-.34),s.fill();const m=s.createRadialGradient(g,_+d*.5,1,g,_+d*.3,u*1.1);m.addColorStop(0,Ae(je(o.eye,.34),.5)),m.addColorStop(1,Ae(je(o.eye,.34),0)),Zi(s,g,_+d*.3,u*.9,d*.7),s.fillStyle=m,s.fill(),Zi(s,g-u*.34,_-d*.42,u*.24,d*.2,-.4),s.fillStyle="rgba(255,255,255,.92)",s.fill(),Zi(s,g+u*.34,_+d*.4,u*.11,d*.09),s.fillStyle="rgba(255,255,255,.55)",s.fill();const x=s.createLinearGradient(0,-h*1.05,0,-h*.1);x.addColorStop(0,Ae(o.lash,.5)),x.addColorStop(1,Ae(o.lash,0)),Zi(s,0,-h*.95,i*.6,h*.62),s.fillStyle=x,s.fill(),s.restore(),s.lineCap="round",s.fillStyle=o.lash,s.beginPath(),s.moveTo(-i*.5*a,h*.26),s.quadraticCurveTo(-i*.34*a,-h*1.02,i*.12*a,-h*1.1),s.quadraticCurveTo(i*.46*a,-h*1.04,i*.53*a,-h*.34),s.quadraticCurveTo(i*.4*a,-h*.78,i*.1*a,-h*.86),s.quadraticCurveTo(-i*.3*a,-h*.86,-i*.5*a,h*.26),s.closePath(),s.fill(),s.beginPath(),s.moveTo(-i*.46*a,-h*.42),s.quadraticCurveTo(-i*.7*a,-h*.9,-i*.82*a,-h*.78),s.quadraticCurveTo(-i*.62*a,-h*.28,-i*.44*a,-h*.14),s.closePath(),s.fill(),s.strokeStyle=Ae(je(o.skin,-.34),.5),s.lineWidth=2.6,Ks(s,-i*.3*a,-h*1.34),s.quadraticCurveTo(i*.1*a,-h*1.6,i*.5*a,-h*1),s.stroke(),s.strokeStyle=Ae(o.lash,.26),s.lineWidth=2.2,Ks(s,-i*.22*a,h*.98),s.quadraticCurveTo(i*.04*a,h*1.06,i*.34*a,h*.78),s.stroke(),s.restore()}function j0(s,t,e,i,n,o,r,a){s.save(),s.translate(t,e+r),s.rotate(o*a),s.fillStyle=n.brow,s.beginPath();const l=13;s.moveTo(-i*.5*a,l*.7),s.quadraticCurveTo(-i*.12*a,-l*1.2,i*.44*a,-l*.35),s.quadraticCurveTo(i*.5*a,-l*.1,i*.46*a,l*.25),s.quadraticCurveTo(-i*.06*a,-l*.25,-i*.5*a,l*1.15),s.closePath(),s.fill(),s.restore()}function tg(s,t,e,i,n){const{w:o,h:r,curve:a,open:l}=n;if(s.save(),s.translate(t,e),l){s.beginPath(),s.moveTo(-o*.5,0),s.quadraticCurveTo(0,-r*(.4+a),o*.5,0),s.quadraticCurveTo(0,r*(1.5-a*.4),-o*.5,0),s.closePath();const c=s.createLinearGradient(0,-r,0,r*1.4);c.addColorStop(0,"#5d2233"),c.addColorStop(.55,i.mouth),c.addColorStop(1,"#e2708f"),s.fillStyle=c,s.fill(),n.teeth&&(s.beginPath(),s.moveTo(-o*.5,0),s.quadraticCurveTo(0,-r*(.4+a),o*.5,0),s.quadraticCurveTo(0,-r*(.1+a),-o*.5,0),s.closePath(),s.fillStyle="rgba(255,255,255,.92)",s.fill()),n.fang&&(s.beginPath(),s.moveTo(o*.18,-r*.05),s.lineTo(o*.28,r*.28),s.lineTo(o*.1,r*.02),s.closePath(),s.fillStyle="#fffaf4",s.fill()),s.strokeStyle=Ae(i.mouth,.55),s.lineWidth=3,s.beginPath(),s.moveTo(-o*.5,0),s.quadraticCurveTo(0,-r*(.45+a),o*.5,0),s.stroke()}else s.strokeStyle=i.mouth,s.lineCap="round",s.lineWidth=7.5,s.beginPath(),s.moveTo(-o*.5,-a*r*.4),s.quadraticCurveTo(0,a*r*1.5,o*.5,-a*r*.4),s.stroke(),s.strokeStyle=Ae(je(i.mouth,.25),.55),s.lineWidth=2.5,s.beginPath(),s.moveTo(-o*.28,a*r*.9+5),s.quadraticCurveTo(0,a*r*.9+11,o*.28,a*r*.9+5),s.stroke();s.restore()}function eg({emotion:s,blink:t,style:e}){const i=document.createElement("canvas");i.width=$s,i.height=$s;const n=i.getContext("2d");n.clearRect(0,0,$s,$s);const o=268,r=90,a=82,l=74,c={neutral:{open:1,browAngle:.02,browLift:0,mouth:{w:34,h:9,curve:.2,open:!1},blush:0,tilt:0},smile:{open:.92,browAngle:.05,browLift:-4,mouth:{w:52,h:15,curve:.75,open:!1},blush:.35,tilt:0},laugh:{open:0,browAngle:.12,browLift:-6,mouth:{w:66,h:30,curve:.9,open:!0,teeth:!0},blush:.45,tilt:0,crescent:!0},surprise:{open:1.18,browAngle:.2,browLift:-18,mouth:{w:26,h:22,curve:.15,open:!0},blush:.12,tilt:0},sad:{open:.9,browAngle:-.34,browLift:-2,mouth:{w:32,h:10,curve:-.6,open:!1},blush:.1,tilt:.03},shy:{open:.82,browAngle:-.16,browLift:2,mouth:{w:30,h:9,curve:.25,open:!1},blush:.9,tilt:-.02},angry:{open:.84,browAngle:.42,browLift:5,mouth:{w:40,h:16,curve:-.25,open:!1},blush:.25,tilt:.02},smug:{open:.88,browAngle:.12,browLift:-5,browLiftR:6,mouth:{w:44,h:13,curve:.45,open:!1},blush:.12,tilt:0},soft:{open:.8,browAngle:-.06,browLift:2,mouth:{w:38,h:11,curve:.4,open:!1},blush:.5,tilt:0}},h=c[s]??c.neutral;if(h.blush>0)for(const u of[-1,1]){const d=n.createRadialGradient(256+u*156,330,4,256+u*156,330,66);if(d.addColorStop(0,Ae(e.blush,.55*h.blush)),d.addColorStop(.6,Ae(e.blush,.28*h.blush)),d.addColorStop(1,Ae(e.blush,0)),Zi(n,256+u*156,330,66,30),n.fillStyle=d,n.fill(),h.blush>.4){n.strokeStyle=Ae(je(e.blush,-.1),.4*h.blush),n.lineWidth=3;for(let g=-1;g<=1;g++)n.beginPath(),n.moveTo(256+u*156+g*14-5,334),n.lineTo(256+u*156+g*14+5,323),n.stroke()}}n.lineCap="round",n.strokeStyle=Ae(je(e.skin,-.42),.6),n.lineWidth=2.8;for(const u of[-1,1])n.beginPath(),n.moveTo(256+u*6,311),n.quadraticCurveTo(256+u*10,314,256+u*5,315),n.stroke();n.strokeStyle=Ae(je(e.skin,-.2),.3),n.lineWidth=2.2,n.beginPath(),n.moveTo(249,317),n.quadraticCurveTo(256,320,263,317),n.stroke();for(const u of[-1,1])Q0(n,256+u*r,o,a,l,e,{side:u,open:h.open,tilt:u*(h.tilt+.02),closed:t||h.closed,crescent:h.crescent&&!t}),j0(n,256+u*(r+2),o-52,a*.7,e,h.browAngle,u===1?h.browLiftR??h.browLift:h.browLift,u);if(e.glasses){n.strokeStyle="#22202b",n.lineWidth=6;for(const u of[-1,1])n.beginPath(),n.ellipse(256+u*r,o-2,56,46,0,0,Math.PI*2),n.stroke(),n.fillStyle="rgba(180,220,255,.10)",n.fill(),n.strokeStyle="rgba(255,255,255,.55)",n.lineWidth=3,n.beginPath(),n.arc(256+u*r-10,o-14,30,Math.PI*1.05,Math.PI*1.45),n.stroke(),n.strokeStyle="#22202b",n.lineWidth=6;n.beginPath(),n.moveTo(222,o-12),n.quadraticCurveTo(256,o-22,290,o-12),n.stroke();for(const u of[-1,1])n.beginPath(),n.moveTo(256+u*(r+54),o-10),n.lineTo(256+u*(r+62),o-22),n.stroke()}if(e.bandaid){n.save(),n.translate(374,322),n.rotate(-.35);const u=54,d=20;n.fillStyle="#e6c9a6",n.beginPath(),n.roundRect(-u/2,-d/2,u,d,6),n.fill(),n.strokeStyle="rgba(150,110,80,.55)",n.lineWidth=2,n.stroke(),n.fillStyle="rgba(255,255,255,.35)",n.beginPath(),n.roundRect(-u/4-4,-d/2+2,u/2+8,d-4,4),n.fill(),n.fillStyle="rgba(120,85,60,.45)";for(const g of[-5,5])n.beginPath(),n.arc(g,0,1.6,0,Math.PI*2),n.fill();n.restore()}if(e.freckles){n.fillStyle=Ae(je(e.skin,-.22),.55);let u=7;const d=()=>(u=(u*9301+49297)%233280,u/233280);for(let g=0;g<26;g++){const p=256+(g%2===0?-1:1)*(86+d()*80),m=292+d()*56;n.beginPath(),n.arc(p,m,1.4+d()*1.5,0,Math.PI*2),n.fill()}for(let g=0;g<8;g++)n.beginPath(),n.arc(242+d()*28,306+d()*14,1.3+d(),0,Math.PI*2),n.fill()}const f=n.createLinearGradient(0,380,0,470);return f.addColorStop(0,Ae(je(e.skin,-.16),0)),f.addColorStop(1,Ae(je(e.skin,-.16),.22)),Zi(n,256,430,150,62),n.fillStyle=f,n.fill(),i}const Xl={closed:{w:34,h:8,curve:.15,open:!1},soft:{w:44,h:14,curve:.45,open:!1},open:{w:44,h:20,curve:.35,open:!0},wide:{w:50,h:26,curve:.55,open:!0,teeth:!0},smile:{w:52,h:16,curve:.8,open:!1},frown:{w:34,h:10,curve:-.55,open:!1},smirk:{w:46,h:13,curve:.35,open:!1},o:{w:26,h:24,curve:.1,open:!0}};function ig(s,t){const e=document.createElement("canvas");e.width=192,e.height=96;const i=e.getContext("2d");i.clearRect(0,0,192,96);const n=Xl[t]??Xl.closed;return tg(i,96,56,s,{...n,w:n.w*1.6,h:n.h*1.24,fang:s.fang&&n.open}),e}class ng{constructor(t,e){this.key=t,this.style=e,this.cache=new Map,this.mouthCache=new Map}mouth(t){let e=this.mouthCache.get(t);return e||(e=new Ti(ig(this.style,t)),e.colorSpace=Se,e.minFilter=ke,e.magFilter=ke,e.generateMipmaps=!1,this.mouthCache.set(t,e)),e}texture(t,e=!1){const i=`${t}${e?"_b":""}`;let n=this.cache.get(i);if(!n){const o=eg({emotion:t,blink:e,style:this.style});n=new Ti(o),n.colorSpace=Se,n.anisotropy=4,n.minFilter=ke,n.magFilter=ke,n.generateMipmaps=!1,this.cache.set(i,n)}return n}dispose(){for(const t of this.cache.values())t.dispose();for(const t of this.mouthCache.values())t.dispose();this.cache.clear(),this.mouthCache.clear()}}const Qt=.134;function cr(s,t=3.2,e=.034){const i=s.attributes.position;for(let n=0;n<i.count;n++){const o=i.getY(n);if(o<e){const r=Math.min(1,(e-o)/(Qt*1.1)),a=1-t*.135*Math.pow(r,1.35);i.setX(n,i.getX(n)*a),i.setZ(n,i.getZ(n)*(a*1.03)),i.getZ(n)>0&&i.setZ(n,i.getZ(n)+r*r*Qt*.1)}}return i.needsUpdate=!0,s.computeVertexNormals(),s}class sg{constructor(t){this.group=new Ht,this.body=new Ht,this.head=new Ht,this.hairGroup=new Ht,this.spine=new Ht,this.chest=new Ht,this.hips=new Ht,this.armL=new Ht,this.armR=new Ht,this.foreL=new Ht,this.foreR=new Ht,this.legL=new Ht,this.legR=new Ht,this.shinL=new Ht,this.shinR=new Ht,this.mouthShape="closed",this.baseMouth="closed",this.mouthTimer=0,this.mouthFrame=0,this.skirt=null,this.lookPoint=null,this.mouthless=!0,this.hairTail=null,this.eyes=[],this.phase=Math.random()*Math.PI*2,this.t=Math.random()*10,this.emotion="neutral",this.blinkIn=2.2+Math.random()*3.5,this.blinkFor=0,this.talkT=0,this.headBaseY=0,this.baseArmRot=.06,this.shootPose=0,this.options=t,this.height=t.height??1.7;const e=this.height/1.7,i=t.build??1;this.group.add(this.body),this.body.scale.set(e*i,e,e*i),this.group.rotation.y=0;const n=t.eye??"#5fbfe8",o=t.eyeDark??"#23507f",r={skin:t.skin,brow:t.hairShade??t.hair,eye:n,eyeDark:o,lash:t.lash??J0(t.hairShade??t.hair,"#1a1420",.55),mouth:t.mouth??"#a34a63",blush:t.blush??"#ff8fa8",fang:!1,freckles:t.freckles,glasses:t.glasses,bandaid:t.bandaid};this.face=new ng(t.hair+n,r),this.buildLegs(),this.buildTorso(),this.buildArms(),this.buildHead(),this.buildHair(),this.buildExtras(),this.buildShadow(),this.setEmotion("neutral")}buildLegs(){const t=this.options,e=Vt(t.skin),i=t.bareLegs?e:Vt(t.bottom),n=Vt(t.shoes),o=Vt(t.sole??"#f3efe6");for(const[r,a,l]of[[this.legL,this.shinL,-1],[this.legR,this.shinR,1]]){r.position.set(.082*l,.88,0);const c=new et(new ae(.085,14,12),i);c.scale.set(1,.92,1),r.add(c);const h=new et(new dn(.083,.31,5,16),i);h.position.y=-.215,h.scale.set(1,1,.98),h.castShadow=!0,ie(h,.028),r.add(h),a.position.y=-.42;const f=new et(new ae(.067,14,12),i);f.scale.set(1,.95,1),a.add(f);const u=new et(new dn(.064,.26,5,14),i);if(u.position.y=-.185,u.castShadow=!0,ie(u,.026),a.add(u),t.socks){const w=new et(new Nt(.055,.05,.13,12),Vt(t.socks));if(w.position.y=-.31,ie(w,.024),a.add(w),t.sockStripe){const y=new et(new Nt(.056,.056,.022,12),Vt(t.sockStripe));y.position.y=-.27,a.add(y)}}const d=new Ht;d.position.set(0,-.36,.012);const g=new et(new se(.1,.076,.19),n);g.position.set(0,-.03,.028),g.castShadow=!0,ie(g,.026);const _=new et(new ae(.05,14,10),n);_.scale.set(1,.66,1.25),_.position.set(0,-.036,.108),ie(_,.024);const p=new et(new ae(.049,14,10),o);p.scale.set(.98,.34,1.06),p.position.set(0,-.062,.112);const m=new et(new se(.098,.05,.06),o);m.position.set(0,-.052,-.058);const x=new et(new se(.112,.034,.212),o);x.position.set(0,-.076,.032),ie(x,.022);for(let w=0;w<3;w++){const y=new et(new se(.052,.006,.012),un("#f6f4ef"));y.position.set(0,.012-w*.014,.045+w*.02),d.add(y)}if(d.add(g,_,p,m,x),t.boots){const w=new et(new Nt(.062,.07,.16,12),n);w.position.set(0,.05,0),ie(w,.024),d.add(w)}a.add(d),r.add(a),this.body.add(r)}}buildTorso(){const t=this.options,e=Vt(t.top),i=Vt(t.bottom),n=Vt(t.skin);this.body.add(this.hips),this.hips.position.y=.88;const o=[new ut(.001,-.14),new ut(.075,-.13),new ut(.112,-.09),new ut(.122,-.02),new ut(.116,.04),new ut(.001,.05)],r=new et(new os(o,18),t.bareLegs?n:i);if(r.scale.set(1,1,.8),r.castShadow=!0,ie(r,.028),this.hips.add(r),t.skirt){const p=new Nt(.135,.255,.29,18,1,!0),m=p.attributes.position;for(let T=0;T<m.count;T++)if(m.getY(T)<0){const v=m.getX(T),b=m.getZ(T),L=Math.atan2(b,v),C=1+Math.cos(L*18)*.055;m.setX(T,v*C),m.setZ(T,b*C)}m.needsUpdate=!0,p.computeVertexNormals();const x=new et(p,Vt(t.bottom,{doubleSide:!0}));x.position.y=-.16,this.skirt=x,x.castShadow=!0,ie(x,.026),this.hips.add(x);const w=new et(new Nt(.258,.262,.035,18,1,!0),Vt(t.accent===t.bottom?t.top:t.accent,{doubleSide:!0}));w.position.y=-.3,this.hips.add(w);const y=new et(new Nt(.126,.138,.05,18),Vt(t.accent===t.bottom?t.top:t.accent));y.position.y=-.005,this.hips.add(y)}if(t.shorts){for(const p of[-1,1]){const m=new et(new Nt(.099,.093,.23,16),i);m.position.set(.072*p,-.1,0),m.scale.set(1,1,.94),ie(m,.027),this.hips.add(m);const x=new et(new Nt(.094,.096,.03,16),i);x.position.set(.072*p,-.208,0),x.scale.set(1,1,.94),this.hips.add(x)}const _=new et(new Nt(.118,.126,.2,18),i);_.position.y=-.055,_.scale.z=.9,ie(_,.026),this.hips.add(_)}this.hips.add(this.spine),this.spine.position.y=.11;const a=[new ut(.001,-.075),new ut(.09,-.07),new ut(.098,0),new ut(.104,.07),new ut(.112,.15),new ut(.122,.24),new ut(.138,.3),new ut(.139,.35),new ut(.135,.395),new ut(.062,.415),new ut(.001,.42)],l=new os(a,22),c=new R(1,1,.78),h=t.print==="hearts"||t.print==="smiley"||t.print==="tummy"?Vt("#ffffff",{map:Z0(t.print,t.top)}):e,f=new et(l,h);f.scale.copy(c),f.position.y=0,f.castShadow=!0,ie(f,.028),this.spine.add(f),this.spine.add(this.chest),this.chest.position.y=.22;const u=n,d=new et(new Nt(.05,.058,.105,14),u);d.position.y=.432,this.spine.add(d);const g=new et(new ae(.062,14,10),n);if(g.scale.set(1.25,.62,.9),g.position.y=.405,this.spine.add(g),t.outfit==="sailor"){const _=Vt(t.collar??t.accent,{doubleSide:!0}),p=new et(new Fn(.15,.15,18,1,!0),_);p.scale.set(1,1,.72),p.position.y=.325,p.rotation.x=Math.PI,this.spine.add(p);const m=new et(new se(.13,.09,.012),_);m.position.set(0,.31,-.1),m.rotation.x=.25,this.spine.add(m)}else if(t.outfit==="blouse"||t.outfit==="cardigan"){const _=Vt(t.collar??"#f7f4ee"),p=new et(new Nt(.062,.075,.055,14,1,!0),_);p.position.y=.4,this.spine.add(p)}if(t.ribbon){const _=new Ht,p=Vt(t.ribbon);for(const x of[-1,1]){const w=new et(new Fn(.035,.075,6),p);w.rotation.z=x*Math.PI*.5,w.rotation.x=.2,w.position.set(x*.04,0,0),ie(w,.02),_.add(w)}const m=new et(new ae(.022,10,8),p);_.add(m),_.position.set(0,.355,.078),this.spine.add(_)}if(t.outfit==="jacket"||t.outfit==="cardigan"){const _=[new ut(.001,0),new ut(.1,0),new ut(.112,.08),new ut(.126,.2),new ut(.145,.3),new ut(.148,.368),new ut(.1,.39)],p=Vt(t.accent===t.top?t.top:t.accent,{doubleSide:!0}),m=new et(new os(_,22,.62,Math.PI*2-1.24),p);m.scale.set(1.04,1,.86),m.position.y=.005,ie(m,.028),this.spine.add(m);for(const x of[-1,1]){const w=new et(new se(.035,.36,.016),p);w.position.set(x*.062,.208,.088),w.rotation.y=-x*.28,w.rotation.z=x*.04,ie(w,.02),this.spine.add(w)}}if(t.plaid){const _=K0("plaid",t.accent),p=Vt(t.accent,{map:_}),m=new et(new Nt(.152,.118,.3,16,1,!0),p);m.scale.z=.72,m.position.y=.245,m.material.side=Ge,ie(m,.028),this.spine.add(m)}this.mouthless}buildArms(){const t=this.options,e=Vt(t.top),i=Vt(t.skin),n=t.sleeve!=="short",o=t.outfit==="jacket"||t.outfit==="cardigan"?Vt(t.accent===t.top?t.top:t.accent):e,r=n?o:i;for(const[a,l,c]of[[this.armL,this.foreL,-1],[this.armR,this.foreR,1]]){a.position.set(.128*c,.362,0),a.rotation.z=-this.baseArmRot*c;const h=new et(new ae(.058,14,12),o);h.scale.set(1,.82,.92),h.position.set(-.006*c,.006,0),a.add(h);const f=new et(new dn(.055,.18,4,12),r);if(f.position.y=-.155,f.castShadow=!0,ie(f,.026),a.add(f),!n){const x=new et(new Nt(.064,.058,.15,12),o);x.position.y=-.048,ie(x,.026),a.add(x)}l.position.y=-.292;const u=new et(new ae(.047,12,10),r);l.add(u),l.rotation.x=-.16;const d=new et(new dn(.046,.145,4,12),r);if(d.position.y=-.106,d.castShadow=!0,ie(d,.024),l.add(d),n){const x=new et(new Nt(.05,.047,.05,12),Vt(t.collar??t.top));x.position.y=-.235,l.add(x)}const g=new Ht;g.position.y=-.242;const _=new et(new ae(.043,12,10),i);_.scale.set(.86,1.15,.62),_.castShadow=!0,ie(_,.02);const p=new et(new ae(.037,12,8),i);p.scale.set(.82,.9,.55),p.position.set(0,-.045,.004);const m=new et(new dn(.014,.026,3,8),i);m.position.set(-.031*c,-.008,.012),m.rotation.z=c*.5,g.add(_,p,m),l.add(g),a.add(l),this.spine.add(a)}}hp(t,e,i=1.05,n=.97){return new R(Math.sin(t)*Math.cos(e)*Qt*i,Math.sin(e)*Qt*i*1.13,Math.cos(t)*Math.cos(e)*Qt*i*n)}buildHead(){this.head.position.y=.456,this.headBaseY=.456,this.spine.add(this.head);const t=new Ht;t.position.y=.115,t.name="skull",this.head.add(t),this.skullGroup=t;const e=Vt(this.options.skin),i=new ae(Qt,40,30);i.scale(.97,1.14,.94),cr(i);const n=new et(i,e);n.castShadow=!0,ie(n,.03),t.add(n);for(const c of[-1,1]){const h=new et(new ae(.032,10,8),e);h.scale.set(.4,1,.62),h.position.set(.118*c,-.005,-.005),t.add(h)}const o=new ae(Qt*1.012,48,36,Math.PI/2-.92,1.84,.52,2.06);o.scale(.97,1.14,.94),cr(o);const r=new fe({map:this.face.texture("neutral"),transparent:!0,depthWrite:!1,alphaTest:.02,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});this.faceMesh=new et(o,r),this.faceMesh.renderOrder=2,this.faceMesh.frustumCulled=!1,t.add(this.faceMesh);const a=new ae(Qt*1.018,24,16,Math.PI/2-.34,.68,1.72,.3);a.scale(.97,1.14,.94),cr(a);const l=new fe({map:this.face.mouth("closed"),transparent:!0,depthWrite:!1,alphaTest:.02,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5});this.mouthMesh=new et(a,l),this.mouthMesh.renderOrder=3,this.mouthMesh.frustumCulled=!1,t.add(this.mouthMesh)}buildHair(){const t=this.options,e=Vt(t.hair,{doubleSide:!0}),i=Vt(t.hairShade??t.hairHighlight??t.hair,{doubleSide:!0}),n=this.skullGroup,o=new et(new ae(Qt*1.075,32,22,Math.PI/2+.58,Math.PI*2-1.16,0,Math.PI*.66),e);o.scale.set(1,1.13,1),o.castShadow=!0,ie(o,.034),n.add(o);const r=new et(new ae(Qt*1.12,30,20,Math.PI/2+1.5,Math.PI*2-3,.5,Math.PI*.6),e);r.scale.set(1,1.12,1.02),n.add(r);const a=(c,h,f,u=e,d=.028)=>{const g=c.map(([x,w,y])=>this.hp(x,w,y)),p=g[Math.floor(g.length/2)].clone().normalize(),m=lr(g,{width:h,tipWidth:f,thickness:d,material:u,segments:9,push:p});return n.add(m),m},l=[[[-.06,1.24],[-.16,.66],[-.24,.18]],[[.08,1.24],[.2,.68],[.28,.14]],[[-.32,1.18],[-.44,.58],[-.54,.22]],[[.32,1.18],[.46,.6],[.56,.24]],[[-.6,1.1],[-.74,.5],[-.84,.06]],[[.62,1.1],[.78,.52],[.88,.08]],[[-.86,1.02],[-1,.42],[-1.08,0]],[[.86,1.02],[1.02,.44],[1.1,.02]],[[.16,1.22],[.3,.74],[.38,.34]],[[-.2,1.2],[-.34,.72],[-.42,.32]],[[0,1.26],[.02,.8],[.04,.42]]];for(let c=0;c<l.length;c++){const h=l[c];a(h.map(([f,u])=>[f,u,1.075]),.05,.006,c%5===4?i:e,.018)}for(const c of[-1,1])a([[c*1.18,.78,1.08],[c*1.3,.05,1.1],[c*1.16,-.62,1.04]],.078,.02,i,.026);switch(t.hairStyle){case"short":{for(let c=0;c<9;c++){const h=1.9+c/8*2.6,f=.95+c%3*.1;a([[h,f,1.06],[h+.06,f-.35,1.16],[h+.12,f-.62,1.2]],.075,.014,c%2?i:e,.03)}a([[0,1.42,1.02],[.1,1.62,1.02],[.22,1.72,.98]],.06,.008,e,.02),a([[-.2,1.4,1.02],[-.34,1.58,1],[-.48,1.62,.95]],.055,.008,i,.02);break}case"bob":{for(let c=0;c<7;c++){const h=Math.PI-1.3+c/6*2.6;a([[h,.55,1.09],[h,-.1,1.11],[h*1.03,-.72,1.05]],.085,.03,c%2?i:e,.028)}break}case"long":{for(let h=0;h<9;h++){const f=Math.PI-1.45+h/8*2.9;a([[f,.75,1.08],[f*1.02,-.15,1.14],[f*1.05,-1.25,1.1]],.12,.045,h%2?i:e,.03)}const c=new Ht;c.position.set(0,-.03,-Qt*.9);for(let h=0;h<3;h++){const f=lr([new R((h-1)*.045,.02,0),new R((h-1)*.06,-Qt*1.5,-.02),new R((h-1)*.07,-Qt*3.2,.03)],{width:.11,tipWidth:.035,thickness:.035,material:h%2?i:e,segments:8});c.add(f)}n.add(c),this.hairTail=c;break}case"ponytail":{for(let h=0;h<5;h++){const f=Math.PI-.9+h/4*1.8;a([[f,.6,1.08],[f,0,1.12],[f,-.6,1.06]],.1,.03,h%2?i:e,.026)}const c=new Ht;c.position.set(0,Qt*.55,-Qt*1);for(let h=0;h<4;h++)c.add(lr([new R((h-1.5)*.02,0,0),new R((h-1.5)*.04,-Qt*1.1,-Qt*.25),new R((h-1.5)*.05,-Qt*2.2,-Qt*.1)],{width:.1,tipWidth:.028,thickness:.04,material:h%2?i:e,segments:8}));c.add(new et(new ci(.03,.011,6,12),Vt(this.options.accent))),n.add(c),this.hairTail=c;break}case"spiky":{for(let c=0;c<11;c++){const h=c/11*Math.PI*2,f=.75+c%3*.18;a([[h,f,1.05],[h+.05,f+.35,1.12],[h+.1,f+.62,1.18]],.07,.006,c%2?e:i,.028)}break}case"wavy":{for(const c of[-1,1]){const h=new Ht;h.position.copy(this.hp(c*1.02,1.05,1));const f=new et(new ae(Qt*.58,18,14),e);f.scale.set(1,.94,1),f.castShadow=!0,ie(f,.032),h.add(f);for(let u=0;u<6;u++){const d=u/6*Math.PI*2,g=new et(new ae(Qt*.22,10,8),u%2?i:e);g.position.set(Math.cos(d)*Qt*.5,Math.sin(d)*Qt*.5,Math.sin(d*2)*Qt*.18),h.add(g)}n.add(h)}for(let c=0;c<7;c++){const h=-.95+c*.32,f=new et(new ae(Qt*.155,10,8),c%2?i:e);f.scale.set(1,.85,.7),f.position.copy(this.hp(h,.74+c%2*.06,1.1)),n.add(f)}break}}a([[.9,1.15,1],[1.25,1.3,1.02],[1.5,1.12,1]],.03,.002,i,.01),a([[-.9,1.15,1],[-1.25,1.3,1.02],[-1.5,1.12,1]],.03,.002,i,.01)}buildExtras(){const t=this.options;if(t.cap){const e=new Ht,i=Vt(t.cap),n=new et(new ae(Qt*1.12,20,14,0,Math.PI*2,0,Math.PI*.5),i);n.scale.set(1,.85,1.02),ie(n,.03);const o=new et(new Nt(.115,.13,.016,20,1,!1,-Math.PI*.55,Math.PI*1.1),Vt(t.capBrim??t.cap));o.position.set(0,.012,.055),o.scale.set(1,1,1.18),ie(o,.024);const r=new et(new ae(.012,8,6),Vt(t.capBrim??t.cap));r.position.y=Qt*.56,e.add(n,o,r),e.position.set(0,.062,-.012),e.rotation.x=-.06,this.skullGroup.add(e)}if(t.goggles){const e=new Ht,i=un("#3a3446"),n=new et(new ci(Qt*1.02,.009,6,26,Math.PI*1.55),i);n.rotation.x=Math.PI/2,n.rotation.z=Math.PI*.22,n.position.y=Qt*.52;const o=Vt("#9be6ff"),r=Vt("#f0e9d8");for(const a of[-1,1]){const l=new et(new Nt(.029,.029,.018,14),r);l.rotation.x=Math.PI/2-.48,l.position.set(a*.05,Qt*.62,.072);const c=new et(new Nt(.022,.022,.02,14),o);c.rotation.x=Math.PI/2-.48,c.position.set(a*.05,Qt*.63,.075),ie(l,.02),e.add(l,c)}e.add(n),this.skullGroup.add(e)}if(t.bow){const e=new Ht,i=Vt(t.bow);for(const o of[-1,1]){const r=new et(new Fn(.028,.052,6),i);r.rotation.z=o*Math.PI*.5,r.rotation.y=o*.2,r.position.set(o*.028,0,0),ie(r,.02),e.add(r)}const n=new et(new ae(.015,10,8),i);e.add(n),e.position.set(.062,Qt*.82,-.02),e.rotation.set(.1,.5,-.3),this.skullGroup.add(e)}if(t.headphones){const e=new Ht,i=Vt("#2c2b36"),n=new et(new ci(Qt*1.06,.016,8,24,Math.PI),i);n.rotation.z=Math.PI,n.position.y=Qt*.34,e.add(n);for(const o of[-1,1]){const r=new et(new Nt(.043,.043,.028,14),i);r.rotation.z=Math.PI/2,r.position.set(o*Qt*1.06,0,0);const a=new et(new ci(.03,.011,6,16),Vt(t.accent));a.rotation.y=Math.PI/2,a.position.set(o*(Qt*1.06-.016*o),0,0),ie(r,.02),e.add(r,a)}if(t.headphones==="neck"){const o=new et(new ci(.075,.014,8,24),i);o.rotation.x=Math.PI/2-.5,o.position.set(0,.378,.006),o.scale.set(1.05,1,1),ie(o,.016),this.spine.add(o);for(const r of[-1,1]){const a=new et(new Nt(.033,.033,.024,14),i);a.rotation.z=Math.PI/2,a.rotation.x=-.35,a.position.set(r*.079,.352,.03),ie(a,.016);const l=new et(new Nt(.024,.024,.026,12),Vt(t.accent));l.rotation.z=Math.PI/2,l.rotation.x=-.35,l.position.set(r*.079,.352,.038),this.spine.add(a,l)}}else e.position.y=.02,this.skullGroup.add(e)}if(t.fannyPack){const e=new et(new se(.115,.062,.042),Vt(t.fannyPack));e.position.set(.095,.01,.062),e.rotation.z=-.16,ie(e,.022),this.spine.add(e);const i=new et(new ci(.118,.009,5,20),Vt(t.fannyPack));i.rotation.x=Math.PI/2-.16,i.scale.set(1,.72,1),i.position.y=.012,this.spine.add(i)}if(t.bag){const e=new Ht,i=new et(new se(.1,.13,.055),Vt(t.bag));i.position.y=-.07,ie(i,.022);const n=new et(new ci(.03,.005,5,14,Math.PI),un("#e7dccb"));n.position.y=0,e.add(i,n),e.position.set(.01,-.33,.03),e.rotation.z=.08,this.foreR.add(e)}if(t.drink){const e=new Ht,i=new et(new Nt(.032,.026,.1,12),un(t.drink)),n=new et(new Nt(.034,.034,.012,12),un("#f6f2ea"));n.position.y=.055;const o=new et(new Nt(.005,.005,.09,6),un("#ff7ba8"));o.position.set(.008,.09,0),o.rotation.z=.2,e.add(i,n,o),e.position.set(0,-.35,.05),this.foreL.add(e)}if(t.accessory==="camera"){const e=new Ht,i=Vt("#25252e"),n=new et(new se(.105,.065,.045),i),o=new et(new Nt(.024,.026,.042,16),Vt("#41414f"));o.rotation.x=Math.PI/2,o.position.z=.038;const r=new et(new ci(.025,.005,6,18),Vt("#c8c8d6"));r.position.z=.057;const a=new et(new se(.03,.018,.012),un("#fdfdff"));a.position.set(.034,.038,.016),ie(n,.02),e.add(n,o,r,a),e.position.set(-.07,.03,.085),e.rotation.z=.12,this.spine.add(e);const l=new et(new ci(.135,.006,5,22,Math.PI*.9),Vt("#33323f"));l.position.set(.01,.29,.01),l.rotation.set(.15,.2,Math.PI*.55),this.spine.add(l)}}buildShadow(){this.shadow=new et(new ne(.95,.95),new fe({transparent:!0,opacity:.34,depthWrite:!1,toneMapped:!1})),this.shadow.name="shadow",this.shadow.rotation.x=-Math.PI/2,this.shadow.position.y=.014,this.group.add(this.shadow)}mouthForEmotion(t){switch(t){case"smile":return"smile";case"laugh":return"wide";case"surprise":return"o";case"sad":return"frown";case"shy":return"soft";case"angry":return"closed";case"smug":return"smirk";case"soft":return"soft";default:return"closed"}}setMouth(t){if(this.mouthShape===t||!this.mouthMesh)return;this.mouthShape=t;const e=this.mouthMesh.material;e.map=this.face.mouth(t),e.needsUpdate=!0}setEmotion(t){this.emotion=t,this.baseMouth=this.mouthForEmotion(t),this.talkT<=0&&this.setMouth(this.baseMouth),this.faceMesh&&(this.faceMesh.material.map=this.face.texture(t,this.blinkFor>0),this.faceMesh.material.needsUpdate=!0)}setTalking(t){t&&(this.talkT=.001,this.mouthTimer=0)}stopTalking(){this.talkT=0}wave(){const t=performance.now(),e=()=>{const i=(performance.now()-t)/900;i>=1||(this.armR.rotation.z=1.9*Math.sin(Math.min(1,i)*Math.PI)*(.6+.4*Math.sin(i*Math.PI*6)),requestAnimationFrame(e))};e()}lookAtPoint(t){this.lookPoint=t}faceTowards(t,e,i=6){const n=t.x-this.group.position.x,o=t.z-this.group.position.z;if(n*n+o*o<4e-4)return;const r=Math.atan2(n,o);let a=this.group.rotation.y,l=r-a;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;this.group.rotation.y=a+l*Math.min(1,e*i)}update(t,e,i=0){this.t+=t;const n=Math.min(1,i/5.2),o=e?Math.min(1,.35+i*.2):0;this.phase+=t*(e?6.2+n*5.5:1.5);const r=Math.sin(this.phase),a=Math.cos(this.phase);this.legL.rotation.x=r*(.42+n*.35)*o,this.legR.rotation.x=-r*(.42+n*.35)*o,this.shinL.rotation.x=-Math.max(0,Math.sin(this.phase-1.1))*(.75+n*.5)*o,this.shinR.rotation.x=-Math.max(0,Math.sin(this.phase-1.1+Math.PI))*(.75+n*.5)*o;const l=r*(.5+n*.35)*o;this.armL.rotation.x=-l,this.armR.rotation.x=l,this.armL.rotation.z=-this.baseArmRot-o*.05,this.armR.rotation.z=this.baseArmRot+o*.05,this.foreL.rotation.x=-.16-Math.max(0,-l)*.9-o*.25,this.foreR.rotation.x=-.16-Math.max(0,l)*.9-o*.25;const c=e?Math.abs(Math.sin(this.phase))*(.02+n*.03):Math.sin(this.t*1.6)*.006;if(this.body.position.y=c,this.hips.rotation.z=a*.035*o,this.hips.rotation.y=-r*.06*o,this.spine.rotation.y=r*.09*o,this.spine.rotation.x=o*(.04+n*.1),this.spine.rotation.z=-a*.02*o,this.chest.scale.setScalar(1+Math.sin(this.t*1.9)*.012*(1-o)),this.head.rotation.y=-r*.05*o,this.head.rotation.z=Math.sin(this.t*.7)*.02*(1-o),this.head.rotation.x=Math.sin(this.t*1.1)*.015,this.head.position.y=this.headBaseY+Math.sin(this.t*1.9)*.004,this.hairTail&&(this.hairTail.rotation.x=Math.sin(this.phase*.8)*(.06+o*.14),this.hairTail.rotation.z=Math.cos(this.phase*.6)*(.03+o*.08)),this.shootPose>0){const h=this.shootPose;this.armR.rotation.x=-2.35*h,this.armL.rotation.x=-2*h,this.foreR.rotation.x=-.9*h,this.foreL.rotation.x=-.75*h,this.armR.rotation.z=.22*h,this.armL.rotation.z=-.18*h,this.spine.rotation.x=-.12*h}if(this.blinkIn-=t,this.blinkIn<=0){this.blinkIn=2.4+Math.random()*4,this.blinkFor=.11;const h=this.faceMesh.material;h.map=this.face.texture(this.emotion,!0),h.needsUpdate=!0}if(this.blinkFor>0&&(this.blinkFor-=t,this.blinkFor<=0)){const h=this.faceMesh.material;h.map=this.face.texture(this.emotion,!1),h.needsUpdate=!0}if(this.talkT>0){if(this.talkT-=t,this.mouthTimer-=t,this.mouthTimer<=0){this.mouthTimer=.06+Math.random()*.085;const h=["open","soft","wide","open","soft","o"];this.mouthFrame=(this.mouthFrame+1)%h.length,this.setMouth(h[this.mouthFrame])}this.head.rotation.x+=Math.sin(this.t*26)*.012,this.talkT<=0&&this.setMouth(this.baseMouth)}if(this.lookPoint){const h=this.lookPoint.x-this.group.position.x,f=this.lookPoint.z-this.group.position.z,u=this.lookPoint.y-(this.group.position.y+this.height*.9);let g=Math.atan2(h,f)-this.group.rotation.y;for(;g>Math.PI;)g-=Math.PI*2;for(;g<-Math.PI;)g+=Math.PI*2;const _=Kr.clamp(g,-.75,.75),p=Kr.clamp(Math.atan2(u,Math.hypot(h,f)),-.35,.35);this.head.rotation.y+=(_-this.head.rotation.y)*Math.min(1,t*7),this.head.rotation.x+=(-p-this.head.rotation.x)*Math.min(1,t*6)}if(this.skirt){const h=-Math.min(.22,i*.045)-Math.sin(this.phase*2)*.02*o;this.skirt.rotation.x+=(h-this.skirt.rotation.x)*Math.min(1,t*6),this.skirt.rotation.z=Math.sin(this.phase*.8)*.03*(.4+o)}}dispose(){this.face.dispose()}}const ql={kai:{skin:"#f2d3b8",hair:"#ded7e2",hairShade:"#8b8195",hairHighlight:"#f4f0f6",hairStyle:"short",top:"#f2f0ec",bottom:"#6b6a75",shoes:"#f4f6fa",sole:"#c9d5e6",accent:"#8fd3d6",outfit:"tee",sleeve:"short",shorts:!0,bareLegs:!0,print:"tummy",bandaid:!0,socks:"#f6f3ec",eye:"#7fb6dc",eyeDark:"#2c5776",lash:"#4a4152",height:1.74,accessory:"camera"},chips:{skin:"#8a5b41",hair:"#4a332a",hairShade:"#33221b",hairHighlight:"#6b4a38",hairStyle:"long",top:"#f4f0e6",bottom:"#22232a",shoes:"#f1eee4",sole:"#d6d0c2",freckles:!0,accent:"#8c9a5c",outfit:"jacket",sleeve:"long",pants:!0,boots:!1,headphones:"neck",eye:"#d3a34a",eyeDark:"#6d4d18",lash:"#2b2018",mouth:"#7e3f4c",blush:"#e08a86",height:1.87,build:1.05},mimi:{skin:"#f9ddc2",hair:"#f4a6c2",hairShade:"#dd7ea8",hairHighlight:"#ffc4d8",hairStyle:"bob",top:"#f8ecd6",bottom:"#f0a4bc",accent:"#f8ecd6",shoes:"#c08a58",sole:"#f4e6d0",outfit:"blouse",sleeve:"long",skirt:!0,bareLegs:!0,socks:"#fdfbf6",sockStripe:"#f0b9cc",collar:"#f8ecd6",ribbon:"#e35d7a",bow:"#fdfbf6",bag:"#f6eedb",eye:"#5fae86",eyeDark:"#2f6b4a",lash:"#7a4257",height:1.6},van:{skin:"#f0cfae",hair:"#e8d9b4",hairShade:"#c6b183",hairHighlight:"#f8eed4",hairStyle:"spiky",top:"#231f26",bottom:"#4a4038",shoes:"#d94a3d",sole:"#f4efe6",accent:"#df7f3f",outfit:"tee",sleeve:"long",plaid:!0,pants:!0,cap:"#232028",capBrim:"#181720",eye:"#8fb4d6",eyeDark:"#32536f",lash:"#6b5b45",height:1.88,build:1.04},noah:{skin:"#f1d3b4",hair:"#eef0f5",hairShade:"#b9bfd0",hairHighlight:"#fbfcff",hairStyle:"short",top:"#c8433f",accent:"#f2b3ae",bottom:"#6e6b74",shoes:"#cc3b3b",sole:"#f4efe6",outfit:"tee",sleeve:"short",shorts:!0,bareLegs:!0,socks:"#f4f1ea",print:"smiley",headphones:"head",lash:"#5b5a66",eye:"#7fb7d8",eyeDark:"#2f5b78",height:1.78},dawn:{skin:"#7b4b34",hair:"#2a2129",hairShade:"#3d3038",hairHighlight:"#4d3d47",hairStyle:"wavy",top:"#fbf7ee",bottom:"#4d5f7a",shoes:"#f2f2f0",sole:"#dcdcd6",accent:"#f0cf5e",outfit:"cardigan",sleeve:"long",pants:!0,bareLegs:!1,glasses:!0,collar:"#fbf7ee",lash:"#1d1620",mouth:"#8d4459",blush:"#d97a72",eye:"#b07c40",eyeDark:"#5c3a1d",height:1.69,build:1.02}};class og{constructor(t){this.pos=new R(0,0,24),this.yaw=Math.PI,this.groundY=0,this.radius=.33,this.speed=0,this.moving=0,this.onGround=!0,this.locked=!1,this.vy=0,this.stepTimer=0,this.targetYaw=Math.PI,this.temp=new R,this.area="yard",this.onFootstep=null,this.character=t,t.group.position.copy(this.pos)}setPosition(t,e,i){this.pos.set(t,e,i),this.groundY=e,this.character.group.position.copy(this.pos),this.vy=0,this.onGround=!0}faceYaw(t){this.yaw=t,this.targetYaw=t,this.character.group.rotation.y=t}update(t,e,i,n,o){const r=e.move,a=!this.locked&&r.lengthSq()>.001,l=e.run&&!this.locked,c=l?5.2:2.6,h=this.temp.set(-Math.sin(i),0,-Math.cos(i)),f=-h.z,u=h.x;let d=0,g=0;if(a){d=h.x*-r.y+f*r.x,g=h.z*-r.y+u*r.x;const m=Math.hypot(d,g)||1;d/=m,g/=m,this.targetYaw=Math.atan2(d,g)}const _=a?c*Math.min(1,r.length()):0;this.speed+=(_-this.speed)*Math.min(1,t*(a?9:12)),this.speed<.02&&(this.speed=0),a&&(this.pos.x+=d*this.speed*t,this.pos.z+=g*this.speed*t),this.resolveCollisions(n),o&&this.onGround&&!this.locked&&(this.vy=5.4,this.onGround=!1,this.character.group.position.y=this.pos.y),this.onGround?this.pos.y=this.groundY:(this.vy-=16*t,this.pos.y+=this.vy*t,this.pos.y<=this.groundY&&(this.pos.y=this.groundY,this.vy=0,this.onGround=!0));let p=this.targetYaw-this.yaw;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;this.yaw+=p*Math.min(1,t*11),this.character.group.rotation.y=this.yaw,this.character.group.position.set(this.pos.x,this.pos.y,this.pos.z),this.moving+=(this.speed/5.2-this.moving)*Math.min(1,t*8),this.character.update(t,this.speed>.15,this.speed),this.speed>.4?(this.stepTimer-=t*(l?1.55:1),this.stepTimer<=0&&(this.stepTimer=.34,this.onFootstep?.(!1))):this.stepTimer=0}resolveCollisions(t){const e=this.radius;for(const i of t)if(i.kind==="box"){const n=Math.max(i.x1,Math.min(this.pos.x,i.x2)),o=Math.max(i.z1,Math.min(this.pos.z,i.z2)),r=this.pos.x-n,a=this.pos.z-o,l=r*r+a*a;if(l<e*e)if(l<1e-6){const h=Math.abs(this.pos.x-i.x1),f=Math.abs(i.x2-this.pos.x),u=Math.abs(this.pos.z-i.z1),d=Math.abs(i.z2-this.pos.z),g=Math.min(h,f,u,d);g===h?this.pos.x=i.x1-e:g===f?this.pos.x=i.x2+e:g===u?this.pos.z=i.z1-e:this.pos.z=i.z2+e}else{const h=Math.sqrt(l);this.pos.x=n+r/h*e,this.pos.z=o+a/h*e}}else{const n=this.pos.x-i.x,o=this.pos.z-i.z,r=e+i.r,a=n*n+o*o;if(a<r*r&&a>1e-6){const l=Math.sqrt(a);this.pos.x=i.x+n/l*r,this.pos.z=i.z+o/l*r}}}get position(){return this.character.group.position}}class rg{constructor(t){this.yaw=Math.PI,this.pitch=.16,this.dist=4.4,this.targetDist=4.4,this.mode="follow",this.photoZoom=1,this.pos=new R,this.lookGoal=new R,this.fixedPos=new R,this.fixedLook=new R,this.followFocus=new R,this.bobT=0,this.shakeT=0,this.shakeAmp=0,this.roll=0,this.sensitivity=1,this.allowLook=!0,this.minY=.7,this.colliders=[],this.camRadius=.34,this.camera=new hi(58,t,.1,420),this.camera.position.set(0,3,10)}resize(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}setTargetDistance(t){this.targetDist=t}applyLook(t){if(!this.allowLook)return;this.yaw-=t.x*this.sensitivity,this.pitch+=t.y*this.sensitivity;const e=this.mode==="photo"?-.65:-.55,i=this.mode==="photo"?1:.95;this.pitch=Math.max(e,Math.min(i,this.pitch))}forward(t=new R){return t.set(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch)).normalize()}flatForward(t=new R){return t.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)).normalize()}setFollow(t,e=!1){if(this.followFocus.copy(t),e){const i=this.offset();this.pos.copy(t).add(i),this.camera.position.copy(this.pos),this.camera.lookAt(t)}}offset(t=new R){const e=Math.cos(this.pitch);return t.set(Math.sin(this.yaw)*e*this.dist,Math.sin(this.pitch)*this.dist+.85,Math.cos(this.yaw)*e*this.dist)}update(t,e,i){if(this.dist+=(this.targetDist-this.dist)*Math.min(1,t*4),this.mode==="follow"){this.followFocus.lerp(e,Math.min(1,t*10));const n=this.offset(),o=this.followFocus.clone().add(n);o.y<this.followFocus.y-.4&&(o.y=this.followFocus.y-.4),this.pos.lerp(o,Math.min(1,t*9)),this.resolveCameraCollisions(),this.camera.position.copy(this.pos),this.bobT+=t*(4+i*10);const r=Math.sin(this.bobT)*.02*i;this.camera.position.y+=r,this.camera.lookAt(this.followFocus.x,this.followFocus.y+.25,this.followFocus.z),this.roll*=.9,this.camera.rotation.z=this.roll}else this.mode==="photo"?(this.followFocus.lerp(e,Math.min(1,t*20)),this.camera.position.copy(this.followFocus),this.camera.rotation.set(-this.pitch,this.yaw,0,"YXZ"),this.camera.fov+=(58/this.photoZoom-this.camera.fov)*Math.min(1,t*8),this.camera.updateProjectionMatrix()):this.mode==="cutscene"&&(this.pos.lerp(this.fixedPos,Math.min(1,t*3.2)),this.lookGoal.lerp(this.fixedLook,Math.min(1,t*3.2)),this.camera.position.copy(this.pos),this.camera.lookAt(this.lookGoal));this.shakeT>0&&(this.shakeT-=t,this.camera.position.x+=(Math.random()-.5)*this.shakeAmp,this.camera.position.y+=(Math.random()-.5)*this.shakeAmp)}resolveCameraCollisions(){this.pos.y<this.minY&&(this.pos.y=this.minY);const t=this.camRadius;for(const e of this.colliders)if(e.kind==="box"){const i=Math.max(e.x1,Math.min(this.pos.x,e.x2)),n=Math.max(e.z1,Math.min(this.pos.z,e.z2)),o=this.pos.x-i,r=this.pos.z-n,a=o*o+r*r;if(a<t*t)if(a<1e-6){const l=this.pos.x-e.x1,c=e.x2-this.pos.x,h=this.pos.z-e.z1,f=e.z2-this.pos.z,u=Math.min(l,c,h,f);u===l?this.pos.x=e.x1-t:u===c?this.pos.x=e.x2+t:u===h?this.pos.z=e.z1-t:this.pos.z=e.z2+t}else{const l=Math.sqrt(a);this.pos.x=i+o/l*t,this.pos.z=n+r/l*t}}else{const i=this.pos.x-e.x,n=this.pos.z-e.z,o=t+e.r,r=i*i+n*n;if(r<o*o&&r>1e-6){const a=Math.sqrt(r);this.pos.x=e.x+i/a*o,this.pos.z=e.z+n/a*o}}}setPhotoFov(t=!1){t&&(this.photoZoom=1,this.camera.fov=58,this.camera.updateProjectionMatrix())}cutTo(t,e,i=!1){this.mode="cutscene",this.fixedPos.copy(t),this.fixedLook.copy(e),i&&(this.pos.copy(t),this.lookGoal.copy(e),this.camera.position.copy(t),this.camera.lookAt(e))}follow(){this.mode="follow",this.camera.fov=58,this.camera.updateProjectionMatrix()}shake(t=.08,e=.3){this.shakeAmp=t,this.shakeT=e}zoom(t){this.photoZoom=Math.max(1,Math.min(6,t))}}class ag{constructor(t){this.canvas=t,this.keys=new Set,this.move=new ut,this.run=!1,this.shootHeld=!1,this.runHeld=!1,this.look=new ut,this.sensitivity=1,this.invertY=!1,this.enabled=!0,this.pressed=new Set,this.pointerLook=new Map,this.stickPointer=null,this.stickOrigin=new ut,this.stickVec=new ut,this.stickZone=null,this.stickEl=null,this.isTouch=!1,this.pointerLockAllowed=!1,this.zoomDelta=0,this.dragging=!1,this.isTouch=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.bindKeyboard(),this.bindPointer()}get touchMode(){return this.isTouch||this.stickPointer!==null}bindKeyboard(){window.addEventListener("keydown",t=>{if(!(t.target instanceof HTMLInputElement))switch(this.keys.add(t.code),t.code){case"Space":this.pressed.add("jump"),t.preventDefault();break;case"KeyE":this.pressed.add("interact");break;case"KeyP":this.pressed.add("photo");break;case"Escape":this.pressed.add("menu");break;case"KeyM":this.pressed.add("map");break;case"KeyF":this.pressed.add("shoot"),this.shootHeld=!0;break;case"ShiftLeft":case"ShiftRight":this.run=!0;break;case"Enter":this.pressed.add("skip");break}}),window.addEventListener("keyup",t=>{this.keys.delete(t.code),(t.code==="ShiftLeft"||t.code==="ShiftRight")&&(this.run=!1),t.code==="KeyF"&&(this.shootHeld=!1)}),window.addEventListener("blur",()=>{this.keys.clear(),this.run=!1})}get locked(){return typeof document<"u"&&document.pointerLockElement===this.canvas}bindPointer(){this.canvas.addEventListener("pointerdown",i=>{this.enabled&&(i.pointerType==="mouse"&&i.button!==0||(i.pointerType==="mouse"&&(this.dragging=!0),this.pointerLook.set(i.pointerId,{x:i.clientX,y:i.clientY})))}),window.addEventListener("pointermove",i=>{if(!this.enabled)return;if(this.stickPointer===i.pointerId){this.updateStick(i.clientX,i.clientY);return}if(this.locked){const l=.0023*this.sensitivity;this.look.x-=(i.movementX??0)*l,this.look.y+=(this.invertY?1:-1)*(i.movementY??0)*l;return}const n=this.pointerLook.get(i.pointerId);if(!n)return;const o=i.clientX-n.x,r=i.clientY-n.y;n.x=i.clientX,n.y=i.clientY;const a=(i.pointerType==="touch"?.0055:.0056)*this.sensitivity;this.look.x-=o*a,this.look.y+=(this.invertY?r:-r)*a}),window.addEventListener("wheel",i=>{this.enabled&&(this.zoomDelta+=Math.sign(i.deltaY))},{passive:!0});const e=i=>{this.dragging=!1,this.pointerLook.delete(i.pointerId),this.stickPointer===i.pointerId&&this.releaseStick()};window.addEventListener("pointerup",e),window.addEventListener("pointercancel",e)}attachStick(t,e){this.stickZone=t,this.stickEl=e,t.addEventListener("pointerdown",i=>{if(!this.enabled)return;i.preventDefault(),this.stickPointer=i.pointerId,this.stickOrigin.set(i.clientX,i.clientY),e.classList.add("on"),e.style.left=i.clientX+"px",e.style.top=i.clientY+"px";const n=e.querySelector("i");n&&(n.style.transform="translate(0,0)")})}updateStick(t,e){const i=t-this.stickOrigin.x,n=e-this.stickOrigin.y,o=46,r=Math.hypot(i,n)||1,a=Math.min(r,o),l=i/r*(a/o),c=n/r*(a/o);if(this.stickVec.set(l,c),this.stickEl){const h=this.stickEl.querySelector("i");h&&(h.style.transform=`translate(${a*(i/r)}px, ${a*(n/r)}px)`)}}consumeZoom(){const t=this.zoomDelta;return this.zoomDelta=0,t}releasePointer(){typeof document>"u"||document.pointerLockElement===this.canvas&&document.exitPointerLock?.()}releaseStick(){this.stickPointer=null,this.stickVec.set(0,0),this.stickEl?.classList.remove("on")}update(){let t=0,e=0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(e-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(e+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(t-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(t+=1);const i=new ut(t,e);i.lengthSq()>1&&i.normalize();const n=this.stickVec;n.lengthSq()>.01?this.move.set(n.x,n.y):this.move.copy(i),this.stickVec.lengthSq()>.35&&(this.run=this.stickVec.length()>.82),this.keys.size===0&&!this.runHeld&&(this.run=this.stickVec.length()>.85),this.runHeld&&(this.run=!0)}consumeLook(t){return t.copy(this.look),this.look.set(0,0),t}wasPressed(t){return this.pressed.has(t)}consume(t){const e=this.pressed.has(t);return this.pressed.delete(t),e}trigger(t){this.pressed.add(t)}setShootHeld(t){this.shootHeld=t,t&&this.pressed.add("shoot")}setRunHeld(t){this.runHeld=t}endFrame(){this.pressed.clear()}releaseAll(){this.releasePointer(),this.keys.clear(),this.pressed.clear(),this.look.set(0,0),this.move.set(0,0),this.run=!1,this.releaseStick(),this.shootHeld=!1,this.runHeld=!1}}const lg={day:{bpm:88,chords:[[0,4,7,11],[-3,2,5,9],[-5,0,4,7],[5,9,12,14]],bassEvery:2,arp:[0,2,1,3,2,1,3,2],bright:2400},court:{bpm:104,chords:[[0,3,7,10],[-2,2,5,9],[-4,0,3,7],[3,7,10,12]],bassEvery:1,arp:[0,1,2,3,2,1,3,1],bright:3200},roof:{bpm:66,chords:[[0,3,7,10],[-4,0,3,7],[3,7,10,14],[-2,2,5,9]],bassEvery:2,arp:[0,2,3,1,2,0,1,3],bright:1500},tension:{bpm:92,chords:[[0,3,7,10],[1,4,8,11],[0,3,7,10],[-1,3,6,10]],bassEvery:1,arp:[0,0,3,2,0,1,3,2],bright:2e3},menu:{bpm:72,chords:[[0,4,7,11],[5,9,12,16],[-3,2,5,9],[-5,0,4,7]],bassEvery:2,arp:[0,2,1,3,2,3,1,2],bright:1800}},Zs=110;class cg{constructor(){this.ctx=null,this.musicOn=!0,this.mood="none",this.nextNote=0,this.step=0,this.timer=null,this.volume={music:.45,sfx:.7,vo:.9},this.voiceEl=null,this.voiceEl2=null,this.speechUnlocked=!1,this.currentSpeech=null,this.windGain=null,this.voManifest={ru:{},en:{}},this.voiceCache=[]}get ready(){return this.ctx!==null}async init(){if(this.ctx){this.ctx.state==="suspended"&&await this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext,e=new t({latencyHint:"interactive"});this.ctx=e,this.master=e.createGain(),this.master.gain.value=.9,this.master.connect(e.destination),this.musicGain=e.createGain(),this.musicGain.gain.value=this.volume.music,this.musicGain.connect(this.master),this.sfxGain=e.createGain(),this.sfxGain.gain.value=this.volume.sfx,this.sfxGain.connect(this.master),this.conv=e.createConvolver(),this.conv.buffer=this.makeImpulse(2.4,.55);const i=e.createGain();i.gain.value=.42,this.conv.connect(i).connect(this.master),this.noiseBuf=this.makeNoise(2),this.startWind(),this.mood!=="none"&&this.startMusic(this.mood)}makeImpulse(t,e){const i=this.ctx,n=i.sampleRate,o=Math.floor(n*t),r=i.createBuffer(2,o,n);for(let a=0;a<2;a++){const l=r.getChannelData(a);for(let c=0;c<o;c++)l[c]=(Math.random()*2-1)*Math.pow(1-c/o,e*3)}return r}makeNoise(t){const e=this.ctx,i=Math.floor(e.sampleRate*t),n=e.createBuffer(1,i,e.sampleRate),o=n.getChannelData(0);for(let r=0;r<i;r++)o[r]=Math.random()*2-1;return n}startWind(){const t=this.ctx,e=t.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=420,i.Q.value=.6;const n=t.createGain();n.gain.value=.035;const o=t.createOscillator();o.frequency.value=.07;const r=t.createGain();r.gain.value=.022,o.connect(r).connect(n.gain),e.connect(i).connect(n).connect(this.master),e.start(),o.start(),this.windGain=n}setVolumes(t){this.volume={...t},this.ctx&&(this.musicGain.gain.setTargetAtTime(t.music,this.ctx.currentTime,.08),this.sfxGain.gain.setTargetAtTime(t.sfx,this.ctx.currentTime,.08))}setMusicEnabled(t){this.musicOn=t,this.ctx&&this.musicGain.gain.setTargetAtTime(t?this.volume.music:0,this.ctx.currentTime,.2)}startMusic(t){if(!(this.mood===t&&this.timer!==null)&&(this.mood=t,!!this.ctx)){if(this.timer!==null&&(window.clearInterval(this.timer),this.timer=null),t==="none"){this.musicGain.gain.setTargetAtTime(0,this.ctx.currentTime,.4);return}this.musicGain.gain.setTargetAtTime(this.musicOn?this.volume.music:0,this.ctx.currentTime,.6),this.nextNote=this.ctx.currentTime+.15,this.step=0,this.timer=window.setInterval(()=>this.schedule(),40)}}schedule(){const t=this.ctx;if(!t||this.mood==="none")return;const e=lg[this.mood],i=60/e.bpm/2;for(;this.nextNote<t.currentTime+.25;){const n=Math.floor(this.step/8)%e.chords.length,o=e.chords[n],r=this.nextNote;if(this.step%8===0&&this.pad(r,o,i*8,e.bright),this.step%2===0){const a=e.arp[this.step/2%e.arp.length],l=o[a%o.length]+(a>=o.length?12:0);this.pluck(r,Zs*2*Math.pow(2,l/12),.22,.35)}this.step%(8*e.bassEvery)===0&&this.bass(r,Zs*Math.pow(2,o[0]/12),.5),this.step%16===8&&this.bell(r+.02,Zs*4*Math.pow(2,(o[2]+12)/12)),this.nextNote+=i,this.step++}}pad(t,e,i,n){const o=this.ctx,r=o.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(.075,t+.9),r.gain.exponentialRampToValueAtTime(1e-4,t+i);const a=o.createBiquadFilter();a.type="lowpass",a.frequency.value=n,a.Q.value=.5,r.connect(a),a.connect(this.musicGain),a.connect(this.conv);for(const l of e)for(const c of[-4,4]){const h=o.createOscillator();h.type="triangle",h.frequency.value=Zs*Math.pow(2,l/12),h.detune.value=c,h.connect(r),h.start(t),h.stop(t+i+.1)}}pluck(t,e,i,n){const o=this.ctx,r=o.createOscillator();r.type="sine",r.frequency.value=e;const a=o.createOscillator();a.type="triangle",a.frequency.value=e*2.002;const l=o.createGain(),c=o.createGain();c.gain.value=.25,l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(n,t+.012),l.gain.exponentialRampToValueAtTime(1e-4,t+i),r.connect(l),a.connect(c).connect(l),l.connect(this.musicGain),l.connect(this.conv),r.start(t),r.stop(t+i+.05),a.start(t),a.stop(t+i+.05)}bass(t,e,i){const n=this.ctx,o=n.createOscillator();o.type="sine",o.frequency.value=e/2;const r=n.createGain();r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(.11,t+.05),r.gain.exponentialRampToValueAtTime(1e-4,t+i),o.connect(r).connect(this.musicGain),o.start(t),o.stop(t+i+.05)}bell(t,e){const i=this.ctx;for(const[n,o]of[[1,.06],[2.01,.03],[3.03,.012]]){const r=i.createOscillator();r.type="sine",r.frequency.value=e*n;const a=i.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(o,t+.01),a.gain.exponentialRampToValueAtTime(1e-4,t+1.6),r.connect(a),a.connect(this.musicGain),a.connect(this.conv),r.start(t),r.stop(t+1.7)}}burst(t,e,i,n,o=this.sfxGain,r){const a=this.ctx;if(!a)return;const l=a.createBufferSource();l.buffer=this.noiseBuf,l.playbackRate.value=.8+Math.random()*.4;const c=a.createBiquadFilter();c.type=i,c.frequency.setValueAtTime(t,a.currentTime),r&&c.frequency.exponentialRampToValueAtTime(r,a.currentTime+e),c.Q.value=.9;const h=a.createGain();h.gain.setValueAtTime(1e-4,a.currentTime),h.gain.exponentialRampToValueAtTime(n,a.currentTime+.008),h.gain.exponentialRampToValueAtTime(1e-4,a.currentTime+e),l.connect(c).connect(h).connect(o),l.start(),l.stop(a.currentTime+e+.02)}tone(t,e,i,n="sine",o){const r=this.ctx;if(!r)return;const a=r.createOscillator();a.type=n,a.frequency.setValueAtTime(t,r.currentTime),o&&a.frequency.exponentialRampToValueAtTime(o,r.currentTime+e);const l=r.createGain();l.gain.setValueAtTime(1e-4,r.currentTime),l.gain.exponentialRampToValueAtTime(i,r.currentTime+.01),l.gain.exponentialRampToValueAtTime(1e-4,r.currentTime+e),a.connect(l).connect(this.sfxGain),a.start(),a.stop(r.currentTime+e+.02)}footstep(t=!1){this.burst(t?500:700,.11,"bandpass",t?.05:.08,this.sfxGain,260)}jump(){this.tone(300,.14,.05,"sine",520)}land(){this.burst(240,.13,"lowpass",.09)}click(){this.tone(880,.05,.035,"triangle"),this.tone(1320,.04,.02,"sine")}hover(){this.tone(1200,.03,.015,"sine")}shutter(){this.burst(2600,.045,"highpass",.14),window.setTimeout(()=>this.burst(1500,.07,"bandpass",.1),70)}ballBounce(){this.tone(160,.14,.16,"sine",70),this.burst(900,.06,"bandpass",.05)}rim(){this.tone(880,.22,.06,"triangle",760),this.tone(1320,.18,.03,"sine")}backboard(){this.burst(420,.14,"lowpass",.12),this.tone(220,.1,.05,"sine",140)}swish(){this.burst(3200,.35,"bandpass",.12,this.sfxGain,900)}cheer(){const t=this.ctx;if(!t)return;const e=t.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;const i=t.createBiquadFilter();i.type="bandpass",i.frequency.value=1400,i.Q.value=.7;const n=t.createGain();n.gain.setValueAtTime(1e-4,t.currentTime),n.gain.exponentialRampToValueAtTime(.12,t.currentTime+.12),n.gain.exponentialRampToValueAtTime(1e-4,t.currentTime+1.6),e.connect(i).connect(n).connect(this.sfxGain),e.start(),e.stop(t.currentTime+1.7),this.tone(523,.5,.04,"triangle"),this.tone(659,.6,.03,"triangle"),this.tone(784,.8,.025,"triangle")}chime(){[523.25,659.25,783.99,1046.5].forEach((t,e)=>window.setTimeout(()=>this.tone(t,.5,.055,"triangle"),e*90))}whoosh(){this.burst(400,.5,"bandpass",.07,this.sfxGain,2400)}heartbeat(){this.tone(58,.2,.2,"sine"),window.setTimeout(()=>this.tone(52,.26,.14,"sine"),220)}petal(){this.tone(1400+Math.random()*400,.06,.012,"sine")}hasClip(t,e){return!!this.voManifest[t]?.[e]}async loadManifest(t="./assets/vo/"){try{const e=await fetch(t+"manifest.json",{cache:"no-cache"});if(!e.ok)return;const i=await e.json();this.voManifest={ru:i.ru||{},en:i.en||{}}}catch{}}stopVoice(){if(this.voiceEl?.pause(),this.voiceEl2?.pause(),"speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}this.currentSpeech=null}async playClip(t,e){if(!this.hasClip(t,e))return!1;this.stopVoice();const i=t==="ru"?this.voiceEl||(this.voiceEl=new Audio):this.voiceEl2||(this.voiceEl2=new Audio);i.src=`./assets/vo/${t}/${e}.mp3`,i.volume=this.volume.vo;try{return await i.play(),!0}catch{return!1}}allVoices(){if(!("speechSynthesis"in window))return[];const t=window.speechSynthesis.getVoices();return t.length&&(this.voiceCache=t),this.voiceCache}pickVoice(t,e){const i=this.allVoices().filter(a=>a.lang.toLowerCase().startsWith(t));if(!i.length)return;const n=/(female|woman|alina|alena|alyona|milena|katya|irina|anna|maria|mary|samantha|victoria|karen|moira|tessa|zira|aria|jenny|sonia|elena|daria|olga|yelena|susan|fiona|serena|amelie|joana)/,o=/(male|man|pavel|dmitri|dmitry|yuri|yuriy|alexander|aleksandr|daniel|fred|george|arthur|guy|david|mark|thomas|oliver|jorge|diego|aleksey|maxim)/,r=a=>{const l=a.name.toLowerCase();let c=0;return a.lang.toLowerCase().replace("_","-")===(t==="ru"?"ru-ru":"en-us")&&(c+=2),/natural|neural|premium|enhanced|online|wavenet/.test(l)&&(c+=6),/google/.test(l)&&(c+=3),a.localService&&(c+=2),e&&n.test(l)&&(c+=4),!e&&o.test(l)&&(c+=4),/compact|espeak|robot/.test(l)&&(c-=3),c};return i.slice().sort((a,l)=>r(l)-r(a))[0]}speak(t,e,i){if(!(!("speechSynthesis"in window)||!t.trim()))try{window.speechSynthesis.cancel();const n=new SpeechSynthesisUtterance(t),o=i.pitch>1,a=(i.voiceHint?this.allVoices().find(l=>l.name.toLowerCase().includes((i.voiceHint||"").toLowerCase())):void 0)??this.pickVoice(e,o);a&&(n.voice=a),n.lang=e==="ru"?"ru-RU":"en-US",n.pitch=i.pitch,n.rate=i.rate,n.volume=this.volume.vo,this.currentSpeech=n,window.speechSynthesis.speak(n),this.speechUnlocked=!0}catch{}}}const hg={"ui.play":"Играть","ui.continue":"Продолжить","ui.newgame":"Новая игра","ui.chapters":"Главы","ui.settings":"Настройки","ui.gallery":"Галерея","ui.journal":"Дневник","ui.credits":"Титры","ui.back":"Назад","ui.close":"Закрыть","ui.resume":"Вернуться в игру","ui.mainmenu":"Главное меню","ui.restart":"Начать главу заново","ui.lang":"Язык","ui.voice":"Озвучка","ui.vo":"Голоса персонажей","ui.music":"Музыка","ui.sfx":"Звуки","ui.quality":"Графика","ui.sens":"Чувствительность камеры","ui.subtitles":"Субтитры","ui.fullscreen":"Полный экран","ui.install":"Установить игру","ui.installed":"Игра установлена","ui.on":"Вкл","ui.off":"Выкл","ui.low":"Низкая","ui.high":"Высокая","ui.ultra":"Ультра","ui.yes":"Да","ui.no":"Нет","ui.hint":"Подсказка","ui.tap":"Нажми","ui.space":"Пробел","ui.enter":"Enter","ui.esc":"Esc","ui.interact":"Говорить","ui.talk":"Поговорить","ui.look":"Осмотреть","ui.pick":"Взять","ui.read":"Прочитать","ui.sit":"Сесть","ui.photo":"Фото","ui.exitphoto":"Выйти из камеры","ui.shoot":"Снять кадр","ui.photo_hint":"Наведи камеру на объект · ЛКМ / F / Пробел — снимок · колесо — зум","ui.crash_title":"Игра сообщила об ошибке","ui.crash_reload":"Перезагрузить","ui.look_hint":"Зажми ЛКМ и веди мышью — осмотреться","ui.photo_score":"Кадр","ui.photo_saved":"Снимок добавлен в галерею","ui.photo_quest":"Хороших кадров","ui.ball_shoot":"Бросок","ui.ball_power":"Сила броска","ui.ball_sweet":"Идеальная зона","ui.ball_rebound":"ПОДБОР!","ui.ball_score":"Попадания","ui.ball_turn":"Твой бросок","ui.ball_result":"Результат","ui.ball_win":"Ты выиграл!","ui.ball_lose":"В этот раз не вышло","ui.ball_draw":"Ничья","ui.ball_start":"Готов? Бросай по таймингу","ui.chapter":"Глава","ui.objective":"Цель","ui.done":"Выполнено","ui.bond":"Доверие","ui.chips":"Чипс","ui.mimi":"Мими","ui.stats":"Статистика","ui.shots":"Броски","ui.rebounds":"Подборы","ui.photos":"Снимки","ui.notes":"Заметки","ui.time":"В игре","ui.chapter_select":"Выбор главы","ui.locked":"Закрыто","ui.saved":"Игра сохранена","ui.loaded":"Сохранение загружено","ui.deleted":"Сохранение удалено","ui.audio_need":"Нажми, чтобы включить звук","ui.rotate":"Поверни телефон горизонтально","ui.new_note":"Новая заметка в дневнике","ui.achievement":"Достижение","ui.replay":"Переиграть","ui.ending":"Финал главы","ui.next_chapter":"Следующая глава","ui.credit_title":"Фан-игра по мотивам","ui.credit_authors":"Вебтун «Rebound of the Heart» — octo_pie_ & pokuyaki","ui.credit_disclaimer":"Неофициальный некоммерческий проект, сделанный с любовью к оригиналу. Права на вселенную и персонажей принадлежат авторам вебтуна.","ui.credit_engine":"Движок: Three.js + TypeScript. Модели, текстуры, музыка — процедурные.","ui.credit_voice":"Голоса персонажей синтезированы нейросетью.","ui.credit_thanks":"Спасибо, что играешь!","ui.tips_title":"Управление","ui.tips_pc":"WASD — ходить · Shift — бежать · E — действие · ЛКМ + мышь — камера · колесо — зум · P — фотоаппарат · Esc — меню","ui.tips_mobile":"Стик слева — ходить, свайп справа — камера, кнопки справа — действия","ui.loading":"Загрузка…","ui.start_hint":"Введи имя и начни историю","ui.name":"Как тебя зовут?","ui.save":"Сохранить","ui.autosave":"Автосохранение","ui.reset":"Сбросить прогресс","ui.reset_confirm":"Удалить всё и начать с нуля?","ui.yes_reset":"Да, удалить","ui.cancel":"Отмена","ui.quality_note":"Низкая — для слабых телефонов","ui.photo_used":"Фотоаппарат","ui.camera_on":"Камера включена","ui.subject":"Объект","ui.marker":"Цель рядом","ui.ch_cleared":"Глава пройдена","ui.gallery_empty":"Пока ни одного кадра. Включи камеру (P) и поймай момент!","ui.journal_empty":"Дневник пуст","ui.notes_tab":"Заметки","ui.people_tab":"Персонажи","ui.stats_tab":"Статистика","ui.achievements_tab":"Достижения","ui.photo_quest_help":"Снимай Чипса, Мими и школьный двор. Кадр оценивается по композиции и близости.","ui.tutorial_photo":"Фотоохота","ui.tutorial_ball":"Баскетбол","ui.ready":"Готов","ui.go":"Начали!","ui.press_to_start":"Нажми, чтобы продолжить","ui.skip":"Пропустить","ui.skip_cutscene":"Пропустить сцену","ui.voice_missing":"Озвучка не загружена","ui.buffering":"Загрузка озвучки…","ui.error_webgl":"Твой браузер не поддерживает WebGL2. Попробуй Chrome или Safari последней версии.","ui.offline_ready":"Игра готова к работе офлайн","ui.install_hint":"Нажми «Установить», чтобы играть как приложение","ui.chapter_done":"Глава завершена","ui.to_be_continued":"Продолжение следует…","ui.free_roam":"Свободная прогулка","ui.free_roam_hint":"Школа открыта: гуляй, снимай, играй на площадке. Все записки и достижения всё ещё можно собрать.","ui.practice_done":"Разминка окончена","ui.photo_progress":"Кадры для стенда","ui.touch_shoot":"БРОСОК","ui.enter_camera":"Камера включена"},ug={"ui.play":"Play","ui.continue":"Continue","ui.newgame":"New game","ui.chapters":"Chapters","ui.settings":"Settings","ui.gallery":"Gallery","ui.journal":"Journal","ui.credits":"Credits","ui.back":"Back","ui.close":"Close","ui.resume":"Resume","ui.mainmenu":"Main menu","ui.restart":"Restart chapter","ui.lang":"Language","ui.voice":"Voice-over","ui.vo":"Character voices","ui.music":"Music","ui.sfx":"Sound effects","ui.quality":"Graphics","ui.sens":"Camera sensitivity","ui.subtitles":"Subtitles","ui.fullscreen":"Fullscreen","ui.install":"Install game","ui.installed":"Game installed","ui.on":"On","ui.off":"Off","ui.low":"Low","ui.high":"High","ui.ultra":"Ultra","ui.yes":"Yes","ui.no":"No","ui.hint":"Hint","ui.tap":"Tap","ui.space":"Space","ui.enter":"Enter","ui.esc":"Esc","ui.interact":"Talk","ui.talk":"Talk","ui.look":"Look","ui.pick":"Pick up","ui.read":"Read","ui.sit":"Sit","ui.photo":"Photo","ui.exitphoto":"Exit camera","ui.shoot":"Take photo","ui.photo_hint":"Frame a subject · click / F / Space to shoot · wheel to zoom","ui.crash_title":"The game hit an error","ui.crash_reload":"Reload","ui.look_hint":"Hold the left button and drag to look around","ui.photo_score":"Shot","ui.photo_saved":"Saved to the gallery","ui.photo_quest":"Good shots","ui.ball_shoot":"Shoot","ui.ball_power":"Shot power","ui.ball_sweet":"Perfect zone","ui.ball_rebound":"REBOUND!","ui.ball_score":"Made","ui.ball_turn":"Your shot","ui.ball_result":"Result","ui.ball_win":"You win!","ui.ball_lose":"Not this time","ui.ball_draw":"Tie","ui.ball_start":"Ready? Release in rhythm","ui.chapter":"Chapter","ui.objective":"Objective","ui.done":"Completed","ui.bond":"Trust","ui.chips":"Chips","ui.mimi":"Mimi","ui.stats":"Statistics","ui.shots":"Shots","ui.rebounds":"Rebounds","ui.photos":"Photos","ui.notes":"Notes","ui.time":"Time played","ui.chapter_select":"Chapter select","ui.locked":"Locked","ui.saved":"Game saved","ui.loaded":"Save loaded","ui.deleted":"Save deleted","ui.audio_need":"Tap to enable sound","ui.rotate":"Rotate your phone to landscape","ui.new_note":"New journal note","ui.achievement":"Achievement","ui.replay":"Replay","ui.ending":"End of chapter","ui.next_chapter":"Next chapter","ui.credit_title":"A fan game based on","ui.credit_authors":"“Rebound of the Heart” webtoon — octo_pie_ & pokuyaki","ui.credit_disclaimer":"An unofficial, non-commercial project made with love for the original. All rights to the universe and characters belong to the webtoon’s authors.","ui.credit_engine":"Engine: Three.js + TypeScript. Models, textures and music are procedural.","ui.credit_voice":"Character voices are synthesised by neural TTS.","ui.credit_thanks":"Thanks for playing!","ui.tips_title":"Controls","ui.tips_pc":"WASD — move · Shift — run · E — action · drag mouse to look · wheel to zoom · P — camera · Esc — menu","ui.tips_mobile":"Left stick — move, swipe right — camera, buttons — actions","ui.loading":"Loading…","ui.start_hint":"Enter your name and begin the story","ui.name":"What’s your name?","ui.save":"Save","ui.autosave":"Autosave","ui.reset":"Reset progress","ui.reset_confirm":"Delete everything and start over?","ui.yes_reset":"Yes, delete","ui.cancel":"Cancel","ui.quality_note":"Low — for older phones","ui.photo_used":"Camera","ui.camera_on":"Camera on","ui.subject":"Subject","ui.marker":"Objective nearby","ui.ch_cleared":"Chapter complete","ui.gallery_empty":"No shots yet. Open the camera (P) and catch the moment!","ui.journal_empty":"Journal is empty","ui.notes_tab":"Notes","ui.people_tab":"People","ui.stats_tab":"Stats","ui.achievements_tab":"Achievements","ui.photo_quest_help":"Photograph Chips, Mimi and the courtyard. Shots are rated by framing and distance.","ui.tutorial_photo":"Photo hunt","ui.tutorial_ball":"Basketball","ui.ready":"Ready","ui.go":"Go!","ui.press_to_start":"Tap to continue","ui.skip":"Skip","ui.skip_cutscene":"Skip scene","ui.voice_missing":"Voice-over not loaded","ui.buffering":"Loading voice…","ui.error_webgl":"Your browser does not support WebGL2. Try the latest Chrome or Safari.","ui.offline_ready":"Game is ready offline","ui.install_hint":"Tap “Install” to play as an app","ui.chapter_done":"Chapter complete","ui.to_be_continued":"To be continued…","ui.free_roam":"Free roam","ui.free_roam_hint":"The school is open: walk, shoot photos, play on the court. All notes and achievements are still collectible.","ui.practice_done":"Warm-up finished","ui.photo_progress":"Stand photos","ui.touch_shoot":"SHOOT","ui.enter_camera":"Camera on"};let To="ru";const Yl={ru:hg,en:ug};function $l(s){To=s,document.documentElement.lang=s}function Jc(){return To}function Q(s){return Yl[To][s]??Yl.en[s]??s}function Yt(s){return typeof s=="string"?s:To==="ru"?s.ru:s.en}function W(s,t="",e=""){const i=document.createElement(s);return t&&(i.className=t),e&&(i.innerHTML=e),i}class dg{constructor(t){this.screenEl=null,this.screenName=null,this.toastTimer=[],this.typing=!1,this.typeText="",this.typeIdx=0,this.typeTimer=0,this.lineDone=null,this.onInteract=null,this.onJump=null,this.onPhotoToggle=null,this.onMenu=null,this.onJournal=null,this.onShutter=null,this.onShoot=null,this.onChoice=null,this.onDialogClick=null,this.onScreenAction=null,this.getMenuData=null,this.isTouch=!1,this.root=t,this.isTouch=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.buildHud(),this.buildDialogue(),this.buildPhotoUI(),this.buildTouch(),this.bindKeys()}buildHud(){this.hud=W("div"),this.hud.id="hud",this.root.appendChild(this.hud);const t=W("div","hud-top-left");this.chapterChip=W("div","chapter-chip"),this.questCard=W("div","quest-card"),this.questCard.innerHTML='<div class="q-head">'+Q("ui.objective")+"</div>",this.questText=W("div","q-text"),this.questSub=W("div","q-sub"),this.questCard.append(this.questText,this.questSub),this.questCard.classList.add("hidden"),t.append(this.chapterChip,this.questCard),this.hud.appendChild(t);const e=W("div","hud-top-right"),i=W("button","icon-btn","📖");this.journalBadge=W("span","badge hidden","1"),i.appendChild(this.journalBadge),i.onclick=()=>this.onJournal?.();const n=W("button","icon-btn","📷");n.onclick=()=>this.onPhotoToggle?.();const o=W("button","icon-btn","☰");o.onclick=()=>this.onMenu?.(),e.append(i,n,o),this.hud.appendChild(e);const r=W("div","bond-panel"),a=(f,u)=>{const d=W("div","bond "+f),g=W("span","",u),_=W("i"),p=W("b");return _.appendChild(p),d.append(g,_),r.appendChild(d),p};this.bondChips=a("chips",Q("ui.chips")),this.bondMimi=a("mimi",Q("ui.mimi")),this.hud.appendChild(r),this.promptEl=W("div"),this.promptEl.id="prompt";const l=W("kbd","",this.isTouch?"●":"E");this.promptLabel=W("span","",""),this.promptEl.append(l,this.promptLabel),this.hud.appendChild(this.promptEl),this.toastsEl=W("div"),this.toastsEl.id="toasts",this.hud.appendChild(this.toastsEl),this.letterboxEl=W("div"),this.letterboxEl.id="letterbox",this.hud.appendChild(this.letterboxEl),this.photoEl=W("div"),this.photoEl.id="photo-ui",this.fadeEl=W("div"),this.fadeEl.id="fade",this.hud.append(this.photoEl,this.fadeEl),this.scoreCard=W("div","score-card"),this.scoreCard.innerHTML='<div class="big">0</div><div class="stars">★★★</div><div class="lbl"></div>',this.hud.appendChild(this.scoreCard),this.ballHud=W("div"),this.ballHud.id="ball-hud",this.ballLabelEl=W("div","ball-hud-label",Q("ui.ball_power"));const c=W("div","meter");this.meterFill=W("div","fill");const h=W("div","sweet");c.append(this.meterFill,h),this.ballScoreEl=W("div","ball-hud-score"),this.ballHud.append(this.ballLabelEl,c,this.ballScoreEl),this.hud.appendChild(this.ballHud),this.reboundFlash=W("div"),this.reboundFlash.id="rebound-flash",this.hud.appendChild(this.reboundFlash)}buildDialogue(){this.dialogueEl=W("div"),this.dialogueEl.id="dialogue",this.dialogueEl.classList.add("hidden");const t=W("div","dlg-box");this.dlgName=W("div","dlg-name"),this.dlgText=W("div","dlg-text");const e=W("div","dlg-foot");this.dlgHint=W("div","dlg-hint",this.isTouch?Q("ui.tap"):"E / Space · Enter"),this.dlgNext=W("div","dlg-next","▼"),e.append(this.dlgHint,this.dlgNext),t.append(this.dlgName,this.dlgText,e),t.onclick=()=>this.onDialogClick?.(),this.choicesEl=W("div","choices"),this.dialogueEl.append(this.choicesEl,t),this.hud.appendChild(this.dialogueEl)}buildPhotoUI(){const t=W("div","viewfinder");t.innerHTML='<div class="grid"></div><div class="corner tl"></div><div class="corner tr"></div><div class="corner bl"></div><div class="corner br"></div>',this.targetLayer=W("div"),this.targetLayer.style.position="absolute",this.targetLayer.style.inset="0",this.photoInfo=W("div","photo-info","");const e=W("div","photo-hud");this.shutterBtn=W("button","shutter"),this.shutterBtn.onclick=()=>this.onShutter?.();const i=W("button","btn ghost",Q("ui.exitphoto"));i.onclick=()=>this.onPhotoToggle?.();const n=W("div","photo-info");n.style.position="static",n.style.transform="none",n.textContent=Q("ui.photo_hint"),e.append(i,this.shutterBtn,n),this.photoEl.append(t,this.targetLayer,this.photoInfo,e)}buildTouch(){this.touchEl=W("div"),this.touchEl.id="touch",this.stickZone=W("div"),this.stickZone.id="stick-zone",this.stickEl=W("div"),this.stickEl.id="stick",this.stickEl.innerHTML="<i></i>",this.stickZone.appendChild(this.stickEl);const t=W("div","touch-buttons"),e=W("div","touch-row"),i=W("button","tbtn small","RUN");i.addEventListener("pointerdown",l=>{l.preventDefault(),this.onScreenAction?.("run-hold","1")}),i.addEventListener("pointerup",()=>this.onScreenAction?.("run-hold","0"));const n=W("button","tbtn","⤒");n.onclick=()=>this.onJump?.();const o=W("div","touch-row"),r=W("button","tbtn small","📷");r.onclick=()=>this.onPhotoToggle?.();const a=W("button","tbtn big",Q("ui.interact"));a.id="btn-interact",a.onclick=()=>this.onInteract?.(),e.append(i,n),o.append(r,a),t.append(e,o),this.touchEl.append(this.stickZone,t),this.hud.appendChild(this.touchEl),this.setTouchVisible(this.isTouch)}bindKeys(){window.addEventListener("keydown",t=>{t.target instanceof HTMLInputElement||this.dialogueEl.classList.contains("hidden")||(t.code==="Space"||t.code==="Enter"||t.code==="KeyE")&&(t.preventDefault(),this.onDialogClick?.())})}stickElements(){return{zone:this.stickZone,knob:this.stickEl}}setTouchVisible(t){this.touchEl.classList.toggle("on",t)}setInteractLabel(t){const e=this.root.querySelector("#btn-interact");e&&(e.textContent=t)}setChapter(t,e){this.chapterChip.innerHTML=`<b>${Q("ui.chapter")} ${t}</b> · ${e}`,this.chapterChip.classList.remove("hidden")}setObjective(t,e=""){this.questText.textContent=t,this.questSub.textContent=e,this.questSub.classList.toggle("done",!!e&&e.startsWith("✓")),this.questCard.classList.remove("hidden")}setObjectiveSub(t){this.questSub.textContent=t,this.questSub.classList.toggle("done",t.startsWith("✓"))}clearObjective(){this.questCard.classList.add("hidden")}setBond(t,e){this.bondChips.style.width=`${Math.max(0,Math.min(100,t))}%`,this.bondMimi.style.width=`${Math.max(0,Math.min(100,e))}%`}showPrompt(t,e="E"){const i=this.promptEl.querySelector("kbd");i&&(i.textContent=this.isTouch?"●":e),this.promptLabel.textContent=t,this.promptEl.classList.add("show")}hidePrompt(){this.promptEl.classList.remove("show")}toast(t,e=2400){const i=W("div","toast",t);this.toastsEl.appendChild(i);const n=window.setTimeout(()=>{i.classList.add("out"),window.setTimeout(()=>i.remove(),320)},e);this.toastTimer.push(n)}setJournalBadge(t){this.journalBadge.textContent=String(t),this.journalBadge.classList.toggle("hidden",t<=0)}fade(t,e=600){return this.fadeEl.style.transitionDuration=`${e}ms`,this.fadeEl.classList.toggle("on",t),new Promise(i=>window.setTimeout(i,e))}letterbox(t){this.letterboxEl.classList.toggle("on",t)}showDialogue(){this.dialogueEl.classList.remove("hidden"),this.isTouch&&this.setTouchVisible(!1)}hideDialogue(){this.dialogueEl.classList.add("hidden"),this.isTouch&&this.setTouchVisible(!0),this.choicesEl.innerHTML="",this.typing=!1}showLine(t,e,i,n){this.showDialogue(),this.dlgName.className="dlg-name "+e,this.dlgName.textContent=t,this.dlgName.style.display=t?"":"none",this.dlgText.textContent="",this.typeText=i,this.typeIdx=0,this.typeTimer=0,this.typing=!0,this.dlgNext.style.visibility="hidden",this.lineDone=n||null,this.choicesEl.innerHTML=""}isTyping(){return this.typing}finishTyping(){if(!this.typing)return!1;this.dlgText.textContent=this.typeText,this.typing=!1,this.typeIdx=this.typeText.length,this.dlgNext.style.visibility="visible";const t=this.lineDone;return this.lineDone=null,t?.(),!0}setNextVisible(t){this.dlgNext.style.visibility=t?"visible":"hidden"}showChoices(t,e){this.choicesEl.innerHTML="",this.dlgNext.style.visibility="hidden",t.forEach((i,n)=>{const o=W("button","choice");o.innerHTML=`<b>${n+1}</b>${i.label}${i.tag?` <span style="opacity:.6;font-size:11px">· ${i.tag}</span>`:""}`,o.onclick=()=>{this.choicesEl.innerHTML="",e(n)},this.choicesEl.appendChild(o)}),this.dialogueEl.classList.remove("hidden")}update(t){if(this.typing){this.typeTimer+=t;const e=.022;for(;this.typeTimer>e&&this.typeIdx<this.typeText.length;)this.typeTimer-=e,this.typeIdx++;if(this.dlgText.textContent=this.typeText.slice(0,this.typeIdx),this.typeIdx>=this.typeText.length){this.typing=!1,this.dlgNext.style.visibility="visible";const i=this.lineDone;this.lineDone=null,i?.()}}}async chapterCard(t,e,i){const n=W("div","screen");n.style.background="radial-gradient(120% 120% at 50% 20%, rgba(24,38,64,.92), rgba(4,7,14,.97))",n.innerHTML=`<div style="text-align:center;max-width:min(620px,90vw)">
      <div style="font-size:11px;letter-spacing:5px;text-transform:uppercase;color:#38d6c2;margin-bottom:14px">${Q("ui.chapter")} ${t}</div>
      <div style="font-family:var(--font-story);font-size:clamp(30px,7vw,52px);letter-spacing:2px;line-height:1.1">${e}</div>
      <div style="margin-top:16px;color:#b9c9df;font-size:13.5px;letter-spacing:1px;line-height:1.6">${i}</div>
    </div>`,this.root.appendChild(n),await new Promise(o=>window.setTimeout(o,200)),n.style.transition="opacity .5s ease",await new Promise(o=>window.setTimeout(o,1900)),n.style.opacity="0",await new Promise(o=>window.setTimeout(o,550)),n.remove()}get activeScreen(){return this.screenName}closeScreen(){this.screenEl?.remove(),this.screenEl=null,this.screenName=null}openScreen(t){const e=this.getMenuData?.();if(!e)return;this.closeScreen(),this.screenName=t;const i=W("div","screen");switch(this.screenEl=i,this.root.appendChild(i),t){case"main":this.renderMain(i,e);break;case"pause":this.renderPause(i,e);break;case"settings":this.renderSettings(i,e);break;case"gallery":this.renderGallery(i,e);break;case"journal":this.renderJournal(i,e);break;case"credits":this.renderCredits(i);break;case"chapters":this.renderChapters(i,e);break}}renderMain(t,e){t.classList.add("has-art");const i=W("div","menu-art");i.style.backgroundImage="url('./assets/keyart.jpg')",t.appendChild(i);const n=W("div","menu-wrap");n.innerHTML=`<div class="title-logo"><span class="t1">REBOUND</span><span class="t2">of the heart</span></div>
      <div class="title-sub">3D fan game · ${e.progress.chapter>=0,""}${new Date().getFullYear()}</div>`;const o=W("div","menu-list");if(e.canContinue){const d=W("button","btn pink",Q("ui.continue"));d.onclick=()=>this.onScreenAction?.("continue"),o.appendChild(d)}const r=W("button",e.canContinue?"btn ghost":"btn pink",Q("ui.newgame"));r.onclick=()=>this.onScreenAction?.("newgame"),o.appendChild(r);const a=W("button","btn ghost",Q("ui.chapters"));a.onclick=()=>this.openScreen("chapters");const l=W("button","btn ghost",Q("ui.settings"));l.onclick=()=>this.openScreen("settings");const c=W("button","btn ghost",`${Q("ui.gallery")}${e.progress.photos.length?` · ${e.progress.photos.length}`:""}`);c.onclick=()=>this.openScreen("gallery");const h=W("button","btn ghost",Q("ui.journal"));if(h.onclick=()=>this.openScreen("journal"),o.append(a,l,c,h),!e.installed){const d=W("button","btn teal",Q("ui.install"));d.onclick=()=>this.onScreenAction?.("install"),o.appendChild(d)}const f=W("button","btn ghost",Q("ui.credits"));f.onclick=()=>this.openScreen("credits"),o.appendChild(f);const u=W("div","menu-foot");u.innerHTML=`${Q("ui.credit_title")} <b>${Q("ui.credit_authors")}</b><br>${Q("ui.tips_pc")}<br><span style="opacity:.6">${Q("ui.credit_disclaimer")}</span>`,n.append(o,u),t.appendChild(n)}renderPause(t,e){const i=W("div","menu-wrap");i.innerHTML=`<div class="panel-head"><h2>${Q("ui.resume")}</h2></div>`;const n=W("div","menu-list"),o=W("button","btn pink",Q("ui.resume"));o.onclick=()=>this.onScreenAction?.("resume");const r=W("button","btn ghost",Q("ui.settings"));r.onclick=()=>this.openScreen("settings");const a=W("button","btn ghost",Q("ui.gallery"));a.onclick=()=>this.openScreen("gallery");const l=W("button","btn ghost",Q("ui.journal"));l.onclick=()=>this.openScreen("journal");const c=W("button","btn ghost",Q("ui.restart"));c.onclick=()=>this.onScreenAction?.("restart");const h=W("button","btn ghost",Q("ui.mainmenu"));h.onclick=()=>this.onScreenAction?.("menu"),n.append(o,r,a,l,c,h),i.appendChild(n),t.appendChild(i)}segment(t,e,i,n){const o=W("div","seg");return e.forEach(r=>{const a=W("button",r.value===i?"on":"",r.label);a.onclick=()=>{n(r.value)},o.appendChild(a)}),{label:t,seg:o}}renderSettings(t,e){const i=W("div","menu-wrap");i.style.width="min(620px, 94vw)";const n=W("div","panel-head");n.innerHTML=`<h2>${Q("ui.settings")}</h2>`;const o=W("button","icon-btn x","✕");o.onclick=()=>this.onScreenAction?.("back"),n.appendChild(o);const r=W("div","panel-body scroll"),a=e.settings,l=W("div","settings-row"),c=W("div","lab",Q("ui.lang")),h=W("div","seg");for(const[E,v]of[["ru","Русский"],["en","English"]]){const b=W("button",a.lang===E?"on":"",v);b.onclick=()=>this.onScreenAction?.("set-lang",E),h.appendChild(b)}l.append(c,h);const f=W("div","settings-row");f.innerHTML=`<div class="lab">${Q("ui.vo")}<small>${Q("ui.credit_voice")}</small></div>`;const u=W("button","switch"+(a.voice?" on":""));u.onclick=()=>this.onScreenAction?.("toggle-voice"),f.appendChild(u);const d=W("div","settings-row");d.innerHTML=`<div class="lab">${Q("ui.subtitles")}</div>`;const g=W("button","switch"+(a.subtitles?" on":""));g.onclick=()=>this.onScreenAction?.("toggle-subs"),d.appendChild(g);const _=(E,v,b)=>{const L=W("div","settings-row"),C=W("div","lab",E),N=W("input");return N.type="range",N.min="0",N.max="2",N.step="0.05",N.value=String(b),N.oninput=()=>this.onScreenAction?.("set-"+v,N.value),L.append(C,N),L},p=W("div","settings-row");p.innerHTML=`<div class="lab">${Q("ui.quality")}<small>${Q("ui.quality_note")}</small></div>`;const m=W("div","seg");["low","high","ultra"].forEach(E=>{const v=W("button",a.quality===E?"on":"",Q("ui."+E));v.onclick=()=>this.onScreenAction?.("set-quality",E),m.appendChild(v)}),p.appendChild(m);const x=W("div","settings-row");x.innerHTML=`<div class="lab">${Q("ui.fullscreen")}</div>`;const w=W("button","btn ghost","⛶");w.style.padding="7px 12px",w.onclick=()=>this.onScreenAction?.("fullscreen"),x.appendChild(w);const y=W("div","settings-row");y.innerHTML=`<div class="lab">${Q("ui.reset")}</div>`;const T=W("button","btn ghost",Q("ui.reset"));if(T.style.background="rgba(255,95,141,.18)",T.style.color="#ffd7e2",T.onclick=()=>this.onScreenAction?.("reset"),y.appendChild(T),r.append(l,f,d,_(Q("ui.vo")+" · %","voVolume",a.voVolume),_(Q("ui.music"),"music",a.music),_(Q("ui.sfx"),"sfx",a.sfx),_(Q("ui.sens"),"sensitivity",a.sensitivity),p,x),e.installed){const E=W("div","settings-row");E.innerHTML=`<div class="lab">${Q("ui.installed")} ✓</div>`,r.appendChild(E)}else{const E=W("div","settings-row");E.innerHTML=`<div class="lab">${Q("ui.install")}<small>${Q("ui.install_hint")}</small></div>`;const v=W("button","btn teal",Q("ui.install"));v.style.padding="7px 12px",v.onclick=()=>this.onScreenAction?.("install"),E.appendChild(v),r.appendChild(E)}r.appendChild(y),i.append(n,r),t.appendChild(i)}renderGallery(t,e){const i=W("div","menu-wrap");i.style.width="min(760px, 94vw)";const n=W("div","panel-head");n.innerHTML=`<h2>${Q("ui.gallery")}</h2>`;const o=W("button","icon-btn x","✕");o.onclick=()=>this.onScreenAction?.("back"),n.appendChild(o);const r=W("div","panel-body");if(!e.progress.photos.length)r.innerHTML=`<div class="empty-note">${Q("ui.gallery_empty")}</div>`;else{const a=W("div","gallery-grid");[...e.progress.photos].reverse().forEach(l=>{const c=W("div","shot"),h=W("img");h.src=l.url,h.alt=l.subject;const f=W("div","meta");f.innerHTML=`<span>${l.subject}</span><span>${l.score}/100</span>`,c.append(h,f),c.onclick=()=>this.onScreenAction?.("view-photo",l.url),a.appendChild(c)}),r.appendChild(a)}i.append(n,r),t.appendChild(i)}renderJournal(t,e){const i=W("div","menu-wrap");i.style.width="min(720px, 94vw)";const n=W("div","panel-head");n.innerHTML=`<h2>${Q("ui.journal")}</h2>`;const o=W("button","icon-btn x","✕");o.onclick=()=>this.onScreenAction?.("back"),n.appendChild(o);const r=W("div","journal-tabs"),a=W("div","panel-body scroll"),l=h=>{if(a.innerHTML="",[...r.children].forEach(f=>f.classList.toggle("on",f.dataset.tab===h)),h==="notes")e.notes.length||(a.innerHTML=`<div class="empty-note">${Q("ui.journal_empty")}</div>`),e.notes.forEach(f=>{const u=W("div","entry");u.innerHTML=`<div class="ehead">${f.title}</div><div class="edesc">${f.desc}</div>`,a.appendChild(u)});else if(h==="people")e.people.forEach(f=>{const u=W("div","entry");u.innerHTML=`<div class="ehead">${f.name} · ${f.role}</div><div>${f.desc}</div>`,a.appendChild(u)});else if(h==="stats"){const f=e.progress.stats;[[Q("ui.shots"),`${f.made}/${f.shots}`],[Q("ui.rebounds"),String(f.rebounds)],[Q("ui.photos"),String(f.photos)],[Q("ui.notes"),String(e.progress.notes.length)],[Q("ui.time"),`${Math.floor(f.playSeconds/60)} мин`]].forEach(([d,g])=>{const _=W("div","stat-row");_.innerHTML=`<span>${d}</span><b>${g}</b>`,a.appendChild(_)})}else e.achievements.forEach(f=>{const u=W("div","entry");u.style.opacity=f.unlocked?"1":".5",u.innerHTML=`<div class="ehead">${f.unlocked?"★ ":"☆ "}${f.title}</div><div class="edesc">${f.desc}</div>`,a.appendChild(u)})};[["notes",Q("ui.notes_tab")],["people",Q("ui.people_tab")],["stats",Q("ui.stats_tab")],["ach",Q("ui.achievements_tab")]].forEach(([h,f])=>{const u=W("button","",f);u.dataset.tab=h,u.onclick=()=>l(h),r.appendChild(u)}),i.append(n,r,a),t.appendChild(i),l("notes")}renderChapters(t,e){const i=W("div","menu-wrap");i.style.width="min(560px, 94vw)";const n=W("div","panel-head");n.innerHTML=`<h2>${Q("ui.chapter_select")}</h2>`;const o=W("button","icon-btn x","✕");o.onclick=()=>this.onScreenAction?.("back"),n.appendChild(o);const r=W("div","menu-list");e.chapters.forEach(l=>{const c=W("button","btn ghost","");c.style.opacity=l.unlocked?"1":".45",c.innerHTML=`<span style="display:flex;justify-content:space-between;gap:10px"><span>${Q("ui.chapter")} ${l.index+1} · ${l.title}</span><span style="opacity:.7;font-size:12px">${l.done?"✓":l.unlocked?"":Q("ui.locked")}</span></span>`,l.unlocked&&(c.onclick=()=>this.onScreenAction?.("chapter",String(l.index))),r.appendChild(c)});const a=W("button","btn teal","★ "+Q("ui.free_roam"));a.style.display=e.progress.finished?"":"none",a.onclick=()=>this.onScreenAction?.("free"),r.appendChild(a),i.append(n,r),t.appendChild(i)}renderCredits(t){const e=W("div","menu-wrap");e.style.width="min(620px, 94vw)";const i=W("div","panel-head");i.innerHTML=`<h2>${Q("ui.credits")}</h2>`;const n=W("button","icon-btn x","✕");n.onclick=()=>this.onScreenAction?.("back"),i.appendChild(n);const o=W("div","panel-body");o.innerHTML=`
      <div class="entry"><div class="ehead">${Q("ui.credit_title")}</div><div>${Q("ui.credit_authors")}</div>
      <div class="edesc" style="margin-top:8px">${Q("ui.credit_disclaimer")}</div></div>
      <div class="entry"><div class="ehead">Engine</div><div>${Q("ui.credit_engine")}</div></div>
      <div class="entry"><div class="ehead">Voices</div><div class="edesc">${Q("ui.credit_voice")}</div></div>
      <div class="entry" style="text-align:center;font-family:var(--font-story);font-size:16px">${Q("ui.credit_thanks")}</div>`,e.append(i,o),t.appendChild(e)}setPhotoMode(t){this.photoEl.classList.toggle("on",t),this.photoInfo.classList.toggle("hidden",!t)}setPhotoInfo(t){this.photoInfo.textContent=t}updatePhotoTargets(t){this.targetLayer.innerHTML="";for(const e of t){const i=W("div","target-box"+(e.good?" good":""));i.style.left=`${e.x}px`,i.style.top=`${e.y}px`,i.style.width=`${e.w}px`,i.style.height=`${e.h}px`;const n=W("div","tname",e.name);i.appendChild(n),this.targetLayer.appendChild(i)}}showScore(t,e){const i=t>=85?"★★★":t>=65?"★★☆":t>=40?"★☆☆":"☆☆☆";this.scoreCard.querySelector(".big").textContent=String(t),this.scoreCard.querySelector(".stars").textContent=i,this.scoreCard.querySelector(".lbl").textContent=e,this.scoreCard.classList.add("show"),window.setTimeout(()=>this.scoreCard.classList.remove("show"),2200)}showBallHud(t){this.ballHud.classList.toggle("on",t),t||(this.ballHud.style.pointerEvents="none")}setBallMeter(t,e){this.meterFill.style.width=`${Math.max(0,Math.min(1,t))*100}%`,this.ballLabelEl.textContent=Q(e?"ui.ball_power":"ui.ball_shoot")}setBallScore(t,e,i){this.ballScoreEl.textContent=i??`${Q("ui.ball_score")}: ${t}/${e}`}flashRebound(t=Q("ui.ball_rebound")){this.reboundFlash.textContent=t,this.reboundFlash.classList.remove("show"),this.reboundFlash.offsetWidth,this.reboundFlash.classList.add("show")}showBanner(t,e=1600){const i=W("div","toast",t);i.style.fontSize="15px",i.style.padding="14px 24px",this.toastsEl.appendChild(i),window.setTimeout(()=>{i.classList.add("out"),window.setTimeout(()=>i.remove(),300)},e)}clear(){this.closeScreen(),this.hideDialogue(),this.hidePrompt(),this.showBallHud(!1),this.setPhotoMode(!1),this.letterbox(!1),this.toastsEl.innerHTML=""}}const fg={kai:{name:{ru:"Кай Хан",en:"Kai Han"},short:{ru:"Кай",en:"Kai"},plate:"kai",pitch:.95,rate:.97,color:"#8ecbff"},chips:{name:{ru:"Чипс Джексон",en:"Chips Jackson"},short:{ru:"Чипс",en:"Chips"},plate:"chips",pitch:.78,rate:.92,color:"#ffd98a"},mimi:{name:{ru:"Мими Роуз",en:"Mimi Rose"},short:{ru:"Мими",en:"Mimi"},plate:"mimi",pitch:1.18,rate:1.06,color:"#ffb3c8"},van:{name:{ru:"Ван Морозов",en:"Van Morozov"},short:{ru:"Ван",en:"Van"},plate:"van",pitch:.72,rate:.94,color:"#b9c6da"},dawn:{name:{ru:"Дон Миллер",en:"Dawn Miller"},short:{ru:"Дон",en:"Dawn"},plate:"mimi",pitch:1.1,rate:1,color:"#ffcfe0"},noah:{name:{ru:"Ноа Коллинс",en:"Noah Collins"},short:{ru:"Ноа",en:"Noah"},plate:"van",pitch:.86,rate:1.02,color:"#c7d5e8"},narr:{name:{ru:"",en:""},short:{ru:"",en:""},plate:"narr",pitch:.92,rate:.9,color:"#cfe0f5"}},ti=[{index:0,title:{ru:"Первый кадр",en:"First frame"},subtitle:{ru:"Утро. Двор. Камера в рюкзаке и ни одной идеи.",en:"Morning. The courtyard. A camera in the bag and not a single idea."},mood:"day"},{index:1,title:{ru:"Отскок",en:"Rebound"},subtitle:{ru:"Иногда, чтобы двигаться дальше, нужно поймать мяч после промаха.",en:"Sometimes, to move on, you have to catch the ball after a miss."},mood:"day"},{index:2,title:{ru:"После уроков",en:"After class"},subtitle:{ru:"Закат, крыша и разговор, который ты откладывал три недели.",en:"Sunset, the rooftop, and the conversation you postponed for three weeks."},mood:"sunset"}],Js=[{id:"n1",title:{ru:"Записка на доске объявлений",en:"Note on the notice board"},text:{ru:"«Весенний фестиваль. Нужен фотограф. Если умеешь видеть свет — комната 204». Подпись: Мими.",en:"“Spring festival. Photographer wanted. If you can see the light — room 204.” Signed: Mimi."},where:{x:-6.2,z:-27.4,area:"yard"}},{id:"n2",title:{ru:"Кадр, который не получился",en:"The shot that did not work"},text:{ru:"Снимок размытый, но в углу видно, как Чипс смеётся. Я оставил его в рюкзаке. Не выбросил.",en:"The photo is blurry, but in the corner Chips is laughing. I kept it in my bag. I did not throw it away."},where:{x:4.6,z:15.4,area:"yard"}},{id:"n3",title:{ru:"Расписание тренировок",en:"Practice schedule"},text:{ru:"Пн/Ср/Пт — 16:00, площадка. «Кто приходит — тот и играет» — приписано от руки.",en:"Mon/Wed/Fri — 4 PM, the court. “Whoever shows up, plays” — handwritten at the bottom."},where:{x:-92.6,z:-31.4,area:"hall"}},{id:"n4",title:{ru:"Обратная сторона постера",en:"The back of a poster"},text:{ru:"«Свет — это не то, что ты снимаешь. Это то, что ты выбираешь». Почерк Мими. Наверное, она не знала, что я прочту.",en:"“Light is not what you shoot. It is what you choose.” Mimi’s handwriting. She probably didn’t know I’d read it."},where:{x:-203.2,z:-38.6,area:"studio"}},{id:"n5",title:{ru:"Снимок с крыши",en:"A photo from the roof"},text:{ru:"Город внизу выглядит как схема. Если долго смотреть, становится не так страшно ошибаться.",en:"The city below looks like a diagram. If you look long enough, making mistakes stops being so scary."},where:{x:125.4,z:-5.4,area:"roof"}},{id:"n6",title:{ru:"Черновик письма",en:"A draft of a letter"},text:{ru:"«Чипс, я снял тебя на закате. Я не знаю, показать ли тебе. Пока оставлю здесь».",en:"“Chips, I photographed you at sunset. I don’t know whether to show you. I’ll leave it here for now.”"},where:{x:118.2,z:-7.2,area:"roof"}}],Kl=[{id:"first_photo",title:{ru:"Первый кадр",en:"First frame"},desc:{ru:"Сделай свой первый снимок в фоторежиме.",en:"Take your first photo in camera mode."}},{id:"gallery_8",title:{ru:"Восемь мгновений",en:"Eight moments"},desc:{ru:"Собери 8 снимков в галерее.",en:"Collect 8 photos in the gallery."}},{id:"perfect_shot",title:{ru:"Идеальный кадр",en:"Perfect shot"},desc:{ru:"Сними кадр с оценкой 90 и выше.",en:"Take a photo rated 90 or higher."}},{id:"hoop_3",title:{ru:"Три из трёх",en:"Three for three"},desc:{ru:"Забрось три мяча подряд.",en:"Make three shots in a row."}},{id:"rebound_master",title:{ru:"Хозяин отскока",en:"Rebound master"},desc:{ru:"Поймай 5 подборов.",en:"Catch 5 rebounds."}},{id:"beat_van",title:{ru:"Не в этот раз, Ван",en:"Not today, Van"},desc:{ru:"Обыграй Вана на площадке.",en:"Beat Van on the court."}},{id:"chips_bond",title:{ru:"Ближе",en:"Closer"},desc:{ru:"Доверие Чипса достигло 70.",en:"Chips’ trust reached 70."}},{id:"all_notes",title:{ru:"Внимательный",en:"Observant"},desc:{ru:"Найди все шесть заметок.",en:"Find all six notes."}},{id:"the_end",title:{ru:"Рикошет сердца",en:"Rebound of the heart"},desc:{ru:"Пройди все три главы.",en:"Finish all three chapters."}}],pg=[{id:"kai",name:{ru:"Кай Хан",en:"Kai Han"},role:{ru:"Ты. Фотограф.",en:"You. Photographer."},desc:{ru:"Первокурсник, который снимает лучше, чем говорит. Три недели не открывал камеру. Умеет замечать свет — и пропускать собственную жизнь.",en:"A first-year who shoots better than he speaks. Hasn’t opened his camera in three weeks. He notices the light — and misses his own life."}},{id:"chips",name:{ru:"Чипс Джексон",en:"Chips Jackson"},role:{ru:"Баскетбол. Длинные волосы.",en:"Basketball. Long hair."},desc:{ru:"Звезда школьной команды. Шутит так, что не обидно, и смотрит так, будто правда слушает. Никогда не спрашивает «как дела» из вежливости.",en:"The school team’s star. Teases without the sting, looks at you like he is actually listening. Never asks “how are you” just to be polite."}},{id:"mimi",name:{ru:"Мими Роуз",en:"Mimi Rose"},role:{ru:"Фотоклуб, кабинет 204.",en:"Photo club, room 204."},desc:{ru:"Президент фотоклуба. Громкая, быстрая, уверенная настолько, что за неё хватаешься как за поручень. Знает про плёнку больше, чем твой телефон.",en:"Photo club president. Loud, fast, and confident enough to hold on to like a handrail. Knows more about film than your phone does."}},{id:"van",name:{ru:"Ван Морозов",en:"Van Morozov"},role:{ru:"Соперник. Капитан.",en:"Rival. Captain."},desc:{ru:"Капитан команды и главный спорщик школы. Считает, что мир должен быть честным и предсказуемым. Ошибается в обе стороны.",en:"Team captain and the school’s main arguer. Believes the world should be fair and predictable. Wrong on both counts."}},{id:"dawn",name:{ru:"Дон Миллер",en:"Dawn Miller"},role:{ru:"Подруга Мими.",en:"Mimi’s friend."},desc:{ru:"Видит всё и комментирует раньше, чем ты успеваешь ответить. Тот человек, который говорит «а я же говорила» нежно.",en:"Sees everything and comments before you can answer. The kind of person who says “told you so” warmly."}},{id:"noah",name:{ru:"Ноа Коллинс",en:"Noah Collins"},role:{ru:"Второй номер команды.",en:"Team’s number two."},desc:{ru:"Держит команду вместе, пока Ван держит счёт. Половина шуток Чипса — его.",en:"Keeps the team together while Van keeps score. Half of Chips’ jokes are his."}}],mg={ch1_open:{id:"ch1_open",lines:[{who:"narr",text:{ru:"Десять минут до звонка. В рюкзаке — камера, которую я не включал две недели.",en:"Ten minutes to the bell. In my bag — a camera I haven’t turned on in two weeks."},vo:"c1_open_1"},{who:"narr",text:{ru:"Раньше я думал: фотография — это способ поймать момент. Теперь думаю: это способ в нём не участвовать.",en:"I used to think photography was how you catch a moment. Now I think it’s how you avoid being in one."},emo:"sad",vo:"c1_open_2"},{who:"mimi",text:{ru:"Кай! Ты стоишь на входе уже минуту. Люди решили, что ты новый памятник.",en:"Kai! You’ve been standing at the entrance for a whole minute. People think you’re the new statue."},emo:"smile",vo:"c1_open_3"},{who:"kai",text:{ru:"Я выбираю ракурс.",en:"I’m choosing an angle."},emo:"shy"},{who:"mimi",text:{ru:"Ракурс — это дверь?",en:"Is the angle a door?"},emo:"laugh"}],choices:[{text:{ru:"Сказать честно: идеи кончились",en:"Admit it: the ideas ran out"},next:"ch1_open_a",mimi:6},{text:{ru:"Пошутить про архитектуру школы",en:"Joke about the school architecture"},next:"ch1_open_b",mimi:3},{text:{ru:"Пробормотать что-то про свет",en:"Mumble something about the light"},next:"ch1_open_c",mimi:1}]},ch1_open_a:{id:"ch1_open_a",lines:[{who:"kai",text:{ru:"Честно? Идеи кончились. Я смотрю в видоискатель и вижу просто... предметы.",en:"Honestly? The ideas ran out. I look through the viewfinder and see just... objects."},emo:"sad"},{who:"mimi",text:{ru:"Наконец-то честно. Знаешь, что делают, когда идеи кончились? Идут туда, где шумно.",en:"Finally, honesty. You know what people do when the ideas run out? They go where it’s loud."},emo:"smile"},{who:"kai",text:{ru:"Это худший совет в моей жизни.",en:"That’s the worst advice of my life."},emo:"smile"},{who:"mimi",text:{ru:"Это лучший совет в твоей жизни. Просто ты ещё не знаешь.",en:"It’s the best advice of your life. You just don’t know it yet."},emo:"smug"}],next:null},ch1_open_b:{id:"ch1_open_b",lines:[{who:"kai",text:{ru:"Если встать под этим углом, школа выглядит как декорация к фильму про побег.",en:"From this angle, the school looks like a set for a movie about escaping."},emo:"smug"},{who:"mimi",text:{ru:"Побег отменяется. У нас выставка через две недели.",en:"Escape is cancelled. We have an exhibition in two weeks."},emo:"smile"}],next:null},ch1_open_c:{id:"ch1_open_c",lines:[{who:"kai",text:{ru:"Свет сегодня... неправильный. Слишком ровный.",en:"The light today is... wrong. Too even."},emo:"neutral"},{who:"mimi",text:{ru:"Свет всегда правильный. Это мы неправильные. Идём.",en:"The light is always right. We’re the wrong ones. Come on."},emo:"laugh"}],next:null},ch1_notice:{id:"ch1_notice",lines:[{who:"mimi",text:{ru:"Смотри. Весенний фестиваль, стенд, восемь кадров. Ты будешь снимать.",en:"Look. Spring festival, one stand, eight photos. You’re shooting them."},vo:"c1_notice_1"},{who:"kai",text:{ru:"Я? Я две недели ничего не снимал.",en:"Me? I haven’t shot anything in two weeks."},emo:"surprise"},{who:"mimi",text:{ru:"Значит, начнёшь с трёх. Не шедевров. Просто кадров. Двор, люди, свет — что угодно.",en:"Then start with three. Not masterpieces. Just frames. The yard, people, light — anything."},emo:"soft",vo:"c1_notice_2"},{who:"kai",text:{ru:"А если получится плохо?",en:"And if they come out bad?"},emo:"sad"},{who:"mimi",text:{ru:"Тогда будет плохо. Зато будет. Включай камеру, Кай.",en:"Then they’ll be bad. But they’ll exist. Turn the camera on, Kai."},emo:"smile",vo:"c1_notice_3"}],next:null},ch1_ball:{id:"ch1_ball",lines:[{who:"narr",text:{ru:"Мяч прилетает откуда-то с площадки и останавливается у моих ног. Как в кино. Только в кино за это отвечает сценарист.",en:"A ball flies in from the court and stops at my feet. Like in a movie. Except in movies, a writer is responsible for this."}},{who:"chips",text:{ru:"Прости! Это было не специально. Ну, почти.",en:"Sorry! That wasn’t on purpose. Well. Almost."},emo:"laugh",vo:"c1_ball_1"},{who:"chips",text:{ru:"Ты же фотограф? Я видел, как ты снимал доску. Можно вопрос?",en:"You’re the photographer, right? I saw you shooting the board. Can I ask something?"},emo:"smile"},{who:"chips",text:{ru:"Почему камера висит у тебя на шее, а не лежит в рюкзаке? Ты как будто готов. Но не снимаешь.",en:"Why is your camera around your neck instead of in your bag? You look ready. But you’re not shooting."},emo:"neutral",vo:"c1_ball_2"}],choices:[{text:{ru:"Вернуть мяч и уклониться от разговора",en:"Return the ball and dodge the conversation"},next:"ch1_ball_a",chips:2},{text:{ru:"Спросить, почему он так уверен в себе",en:"Ask why he’s so confident"},next:"ch1_ball_b",chips:6},{text:{ru:"Признаться, что боишься испортить кадр",en:"Admit you’re afraid of ruining the shot"},next:"ch1_ball_c",chips:8}]},ch1_ball_a:{id:"ch1_ball_a",lines:[{who:"kai",text:{ru:"Держи. Мне пора.",en:"Here. I should go."},emo:"shy"},{who:"chips",text:{ru:"Ладно. Только я всё равно побросаю. Может, попадёшь в кадр.",en:"Okay. I’ll keep shooting anyway. Maybe you’ll catch me in a frame."},emo:"smile"},{who:"kai",text:{ru:"...Попаду.",en:"...I will."},emo:"smile"}],next:"ch1_ball_end"},ch1_ball_b:{id:"ch1_ball_b",lines:[{who:"kai",text:{ru:"Ты всегда так уверенно подходишь к незнакомым людям?",en:"Do you always walk up to strangers this confidently?"},emo:"neutral"},{who:"chips",text:{ru:"Только к тем, кто стоит с камерой и делает вид, что не снимает. Такие обычно интересные.",en:"Only to the ones holding a camera and pretending not to shoot. Those are usually interesting."},emo:"smug",vo:"c1_ball_3"},{who:"kai",text:{ru:"Это не ответ.",en:"That’s not an answer."},emo:"smile"},{who:"chips",text:{ru:"Это был комплимент. Пойдём, проверим твою реакцию.",en:"It was a compliment. Come on, let’s test your reflexes."},emo:"laugh"}],next:"ch1_ball_end"},ch1_ball_c:{id:"ch1_ball_c",lines:[{who:"kai",text:{ru:"Я боюсь испортить кадр. Пока не нажимаю — он всё ещё может быть идеальным.",en:"I’m scared of ruining the shot. As long as I don’t press the button, it can still be perfect."},emo:"sad",vo:"c1_ball_4"},{who:"chips",text:{ru:"Ага. А пока не бросишь — промаха не будет. Знакомо.",en:"Right. And as long as you don’t shoot, you can’t miss. I know the feeling."},emo:"soft",vo:"c1_ball_5"},{who:"chips",text:{ru:"Только мяч всё равно надо когда-то бросать.",en:"But the ball has to be thrown eventually."},emo:"smile"}],next:"ch1_ball_end"},ch1_ball_end:{id:"ch1_ball_end",lines:[{who:"chips",text:{ru:"Я Чипс. Я с площадки. Пойдём, покажу тебе момент, который не позирует.",en:"I’m Chips. From the court. Come on, I’ll show you a moment that doesn’t pose."},emo:"smile"},{who:"kai",text:{ru:"Я Кай. И я... пойду.",en:"I’m Kai. And I’ll... come."},emo:"shy"}],next:null},ch1_after:{id:"ch1_after",lines:[{who:"chips",text:{ru:"У тебя неплохо выходит. Для человека, у которого в руках камера чаще, чем мяч.",en:"Not bad. For someone who holds a camera more often than a ball."},emo:"smile",vo:"c1_after_1"},{who:"kai",text:{ru:"Я просто смотрел, как ты бросаешь.",en:"I was just watching the way you shoot."},emo:"soft"},{who:"chips",text:{ru:"Вот. Вот это и есть твой кадр. Не предмет — момент.",en:"There. That’s your shot. Not the object — the moment."},emo:"neutral",vo:"c1_after_2"},{who:"kai",text:{ru:"Ты сейчас говоришь как преподаватель фотографии.",en:"You sound like a photography teacher right now."},emo:"smile"},{who:"chips",text:{ru:"А я говорил, что у меня пятёрка по искусству? Нет? Ну вот.",en:"Did I mention I get straight A’s in art? No? Well, now you know."},emo:"laugh"},{who:"narr",text:{ru:"Я поднимаю камеру. В видоискателе — закатный свет, сетка, мяч и человек, который не знает, что его снимают.",en:"I raise the camera. In the viewfinder: sunset light, the grid, a ball, and a person who doesn’t know he’s being photographed."},vo:"c1_after_3"},{who:"narr",text:{ru:"Первый кадр за две недели. Не идеальный. Но мой.",en:"The first shot in two weeks. Not perfect. But mine."},emo:"soft",vo:"c1_after_4"}],next:null},ch2_hall:{id:"ch2_hall",lines:[{who:"van",text:{ru:"Хан. Говорят, ты теперь фотографируешь спортсменов.",en:"Han. Word is you photograph athletes now."},emo:"smug",vo:"c2_hall_1"},{who:"kai",text:{ru:"Я фотографирую всё.",en:"I photograph everything."},emo:"neutral"},{who:"van",text:{ru:"Выставка — это конкурс. А конкурс — не про дружбу. Попадёшь в список — не удивляйся.",en:"The exhibition is a contest. And a contest isn’t about friendship. If you make the list, don’t be surprised."},emo:"angry",vo:"c2_hall_2"}],choices:[{text:{ru:"Спокойно ответить про свет, а не про имена",en:"Answer calmly — about light, not names"},next:"ch2_hall_a",chips:4},{text:{ru:"Ответить резко про неудачный ракурс",en:"Snap back about his bad angles"},next:"ch2_hall_b",mimi:2},{text:{ru:"Промолчать и уйти",en:"Say nothing and walk away"},next:"ch2_hall_c",chips:2}]},ch2_hall_a:{id:"ch2_hall_a",lines:[{who:"kai",text:{ru:"Я не выбираю людей по именам. Только по свету.",en:"I don’t choose people by name. Only by light."},emo:"neutral"},{who:"van",text:{ru:"Красиво сказал. Запиши это на стенд.",en:"Nicely said. Put that on the stand."},emo:"smug"},{who:"kai",text:{ru:"Запишу. И сниму, как ты это читаешь.",en:"I will. And I’ll photograph you reading it."},emo:"smile"},{who:"van",text:{ru:"...Ладно. Это было неплохо.",en:"...Fine. That wasn’t bad."},emo:"smile"}],next:null},ch2_hall_b:{id:"ch2_hall_b",lines:[{who:"kai",text:{ru:"А ты не боишься попасть на фото с неудачного ракурса?",en:"Aren’t you afraid of ending up in a photo from a bad angle?"},emo:"smug"},{who:"van",text:{ru:"Я не бываю с неудачного ракурса, Хан.",en:"I don’t have bad angles, Han."},emo:"angry"},{who:"kai",text:{ru:"Это мы ещё посмотрим.",en:"We’ll see about that."},emo:"smile"}],next:null},ch2_hall_c:{id:"ch2_hall_c",lines:[{who:"narr",text:{ru:"Я молчу. Иногда молчание — тоже выбор. Просто он плохо смотрится на выставке.",en:"I stay quiet. Sometimes silence is a choice too. It just doesn’t look good on an exhibition wall."},emo:"sad"},{who:"van",text:{ru:"Молчишь. Правильно.",en:"Quiet. Good."},emo:"smug"}],next:null},ch2_mimi:{id:"ch2_mimi",lines:[{who:"mimi",text:{ru:"Ты выглядишь как человек, которого только что переехали дверью.",en:"You look like someone who just got hit by a door."},emo:"smile"},{who:"kai",text:{ru:"Почти.",en:"Almost."},emo:"sad"},{who:"mimi",text:{ru:"Ван со всеми так. Он думает, что если громче — значит, прав.",en:"Van is like that with everyone. He thinks louder means right."},emo:"neutral"},{who:"mimi",text:{ru:"Стенд почти пустой. Мне нужно три кадра про школу. Не про спорт. Про жизнь.",en:"The stand is nearly empty. I need three photos about this school. Not about sport. About life."},vo:"c2_mimi_1"},{who:"kai",text:{ru:"Что это значит?",en:"What does that mean?"},emo:"neutral"},{who:"mimi",text:{ru:"Это значит: иди и смотри. Кто-то смеётся, кто-то ждёт, кто-то красиво стоит на свету. Сними это.",en:"It means: go and look. Someone’s laughing, someone’s waiting, someone looks beautiful in the light. Shoot that."},emo:"soft",vo:"c2_mimi_2"}],next:null},ch2_court:{id:"ch2_court",lines:[{who:"van",text:{ru:"Раз уж ты здесь. Пять бросков. Кто больше — тот и на постере.",en:"Since you’re here. Five shots. Whoever makes more gets the poster."},emo:"smug"},{who:"chips",text:{ru:"Ван. Он не играет.",en:"Van. He doesn’t play."},emo:"angry"},{who:"van",text:{ru:"Он снимает. Значит, смотрит. Пусть проверит, так ли это просто.",en:"He photographs. So he watches. Let him see if it’s that easy."},emo:"neutral"},{who:"chips",text:{ru:"Кай. Только если ты сам хочешь.",en:"Kai. Only if you want to."},emo:"soft"}],choices:[{text:{ru:"Выйти на площадку",en:"Step onto the court"},next:"ch2_court_a",chips:5},{text:{ru:"Сказать, что снимешь это лучше",en:"Say you’ll shoot it better than he plays it"},next:"ch2_court_b",chips:3},{text:{ru:"Отказаться и снимать",en:"Refuse and shoot instead"},next:"ch2_court_c",chips:6}]},ch2_court_a:{id:"ch2_court_a",lines:[{who:"kai",text:{ru:"Пять бросков. Но потом ты не будешь спорить, кто на постере.",en:"Five shots. But afterwards you won’t argue about who’s on the poster."},emo:"neutral"},{who:"van",text:{ru:"Посмотрим.",en:"We’ll see."},emo:"smug"},{who:"chips",text:{ru:"Кай. Держи локоть под мячом. И не думай — просто бросай.",en:"Kai. Keep your elbow under the ball. And don’t think — just shoot."},emo:"smile"}],next:null},ch2_court_b:{id:"ch2_court_b",lines:[{who:"kai",text:{ru:"Я сниму это так, что ты сам попросишь меня на постер.",en:"I’ll shoot this so well you’ll ask to be on the poster."},emo:"smug"},{who:"van",text:{ru:"Смело. Бросай.",en:"Bold. Shoot."},emo:"smile"}],next:null},ch2_court_c:{id:"ch2_court_c",lines:[{who:"kai",text:{ru:"Я лучше посмотрю.",en:"I’d rather watch."},emo:"neutral"},{who:"van",text:{ru:"Как всегда.",en:"Of course."},emo:"smug"},{who:"chips",text:{ru:"Ван. Хватит.",en:"Van. Enough."},emo:"angry"},{who:"kai",text:{ru:"Нет. Он прав. Я посмотрю — и сниму. Только это будет мой кадр, а не твой.",en:"No. He’s right. I’ll watch — and shoot. But it’ll be my frame, not yours."},emo:"neutral"}],next:null},ch2_after:{id:"ch2_after",lines:[{who:"van",text:{ru:"Ладно. Ты не безнадёжен. Не говори никому, что я это сказал.",en:"Fine. You’re not hopeless. Don’t tell anyone I said that."},emo:"smile",vo:"c2_after_1"},{who:"chips",text:{ru:"Я уже слышал.",en:"Already heard it."},emo:"laugh"},{who:"van",text:{ru:"Я в курсе, Джексон.",en:"I’m aware, Jackson."},emo:"angry"},{who:"mimi",text:{ru:"Стенд собран. Почти. Кай, выбери лучший кадр. Один.",en:"The stand is ready. Almost. Kai, pick the best photo. One."},emo:"smile"},{who:"kai",text:{ru:"Один?",en:"One?"},emo:"surprise"},{who:"mimi",text:{ru:"Один. Так всегда сложнее, чем восемь.",en:"One. It’s always harder than eight."},emo:"soft"}],next:null},ch3_roof:{id:"ch3_roof",lines:[{who:"narr",text:{ru:"Крыша. Закат. Чипс сидит на парапете так, будто это его личный балкон.",en:"The rooftop. Sunset. Chips sits on the parapet like it’s his private balcony."},vo:"c3_roof_1"},{who:"chips",text:{ru:"Ты пришёл. Я думал, ты будешь выбирать ракурс до ночи.",en:"You came. I thought you’d be choosing an angle until nightfall."},emo:"smile",vo:"c3_roof_2"},{who:"kai",text:{ru:"Я выбрал.",en:"I chose."},emo:"soft"},{who:"chips",text:{ru:"И?",en:"And?"},emo:"neutral"}],choices:[{text:{ru:"Показать снимок с закатом",en:"Show him the sunset photo"},next:"ch3_roof_a",chips:8},{text:{ru:"Сказать, что пока не готов",en:"Say you’re not ready yet"},next:"ch3_roof_b",chips:5},{text:{ru:"Спросить, зачем ему всё это",en:"Ask why any of this matters to him"},next:"ch3_roof_c",chips:6}]},ch3_roof_a:{id:"ch3_roof_a",lines:[{who:"chips",text:{ru:"Это... я? Тут я выгляжу как человек, который что-то понял.",en:"That’s... me? I look like someone who just figured something out."},emo:"surprise",vo:"c3_roof_3"},{who:"kai",text:{ru:"Ты тогда смеялся над своей же шуткой.",en:"You were laughing at your own joke."},emo:"smile"},{who:"chips",text:{ru:"Значит, я гений. Слушай, Кай. Можно я скажу одну вещь?",en:"Then I’m a genius. Hey, Kai. Can I say something?"},emo:"soft"}],next:"ch3_roof_talk"},ch3_roof_b:{id:"ch3_roof_b",lines:[{who:"chips",text:{ru:"Не готов — это нормально. Я вот до сих пор не готов признать, что проиграл Вану в девятом классе.",en:"Not ready is fine. I’m still not ready to admit I lost to Van in ninth grade."},emo:"laugh"},{who:"kai",text:{ru:"Ты не проиграл.",en:"You didn’t lose."},emo:"smile"},{who:"chips",text:{ru:"Вот сейчас ты сделал мне приятно. Опасно, знаешь.",en:"Now you’ve made me feel nice. Dangerous, you know."},emo:"shy"}],next:"ch3_roof_talk"},ch3_roof_c:{id:"ch3_roof_c",lines:[{who:"kai",text:{ru:"Зачем тебе всё это? Площадка, выставка, я.",en:"Why do you care about all this? The court, the exhibition, me."},emo:"sad"},{who:"chips",text:{ru:"Потому что с тобой не надо быть звездой команды. Можно просто стоять и смотреть на закат.",en:"Because with you I don’t have to be the team’s star. I can just stand here and watch the sunset."},emo:"soft",vo:"c3_roof_4"}],next:"ch3_roof_talk"},ch3_roof_talk:{id:"ch3_roof_talk",lines:[{who:"chips",text:{ru:"Все думают, что мне легко. Длинные волосы, мяч, улыбка. А я иногда стою здесь и думаю: а если я перестану быть удобным?",en:"Everyone thinks it’s easy for me. Long hair, the ball, the smile. Sometimes I stand up here and wonder: what if I stop being convenient?"},emo:"sad",vo:"c3_talk_1"},{who:"kai",text:{ru:"И что тогда?",en:"Then what?"},emo:"neutral"},{who:"chips",text:{ru:"Тогда, наверное, останусь я. Страшная штука, да?",en:"Then I guess I’m what’s left. Scary, huh?"},emo:"smile",vo:"c3_talk_2"},{who:"kai",text:{ru:"Очень.",en:"Very."},emo:"soft"},{who:"chips",text:{ru:"Ты поэтому не снимаешь? Боишься, что на фото будет не идеально?",en:"Is that why you don’t shoot? Afraid the photo won’t be perfect?"},emo:"neutral"},{who:"kai",text:{ru:"Боюсь, что на фото будет правда.",en:"I’m afraid the photo will be true."},emo:"sad",vo:"c3_talk_3"},{who:"chips",text:{ru:"Кай. Правда — это лучший свет. Покажи мне её.",en:"Kai. The truth is the best light. Show it to me."},emo:"soft",vo:"c3_talk_4"},{who:"narr",text:{ru:"Он смотрит на меня. И я впервые за три недели не думаю о композиции.",en:"He looks at me. And for the first time in three weeks, I’m not thinking about composition."},vo:"c3_talk_5"}],next:null},ch3_final:{id:"ch3_final",lines:[{who:"mimi",text:{ru:"Стенд готов. Мне нужен твой лучший кадр, Кай. Один.",en:"The stand is ready. I need your best photo, Kai. One."},emo:"smile"},{who:"kai",text:{ru:"Вот этот.",en:"This one."},emo:"soft"},{who:"mimi",text:{ru:"Ох. Это не про спорт.",en:"Oh. This isn’t about sport."},emo:"surprise",vo:"c3_final_1"},{who:"kai",text:{ru:"Нет. Это про то, что остаётся после.",en:"No. It’s about what stays after."},emo:"soft"},{who:"chips",text:{ru:"Это я? Мне идёт закат.",en:"That’s me? Sunset suits me."},emo:"laugh"},{who:"kai",text:{ru:"Тебе идёт всё.",en:"Everything suits you."},emo:"shy"},{who:"chips",text:{ru:"Так. Полегче. Меня теперь будут цитировать.",en:"Okay. Easy. People are going to quote me now."},emo:"shy"},{who:"narr",text:{ru:"Фестиваль открылся в пятницу. Восемь кадров. На самом большом — Чипс у парапета, за секунду до того, как он повернулся.",en:"The festival opened on Friday. Eight photos. The biggest one: Chips by the parapet, a second before he turned around."},vo:"c3_final_2"},{who:"narr",text:{ru:"Я не знал, что будет дальше. Впервые это не пугало.",en:"I didn’t know what would happen next. For the first time, that wasn’t scary."},emo:"soft",vo:"c3_final_3"}],next:null},amb_chips:{id:"amb_chips",lines:[{who:"chips",text:{ru:"Ты пришёл. Значит, день уже лучше.",en:"You showed up. So the day is already better."},emo:"smile"},{who:"kai",text:{ru:"Я просто мимо.",en:"I was just passing by."},emo:"shy"},{who:"chips",text:{ru:"Все так говорят. Никто не проходит мимо площадки случайно.",en:"Everyone says that. Nobody passes a court by accident."},emo:"smug"}],next:null},amb_mimi:{id:"amb_mimi",lines:[{who:"mimi",text:{ru:"Камера заряжена? Плёнка не бесконечная, а идеи — тем более.",en:"Camera charged? Film isn’t infinite, and neither are ideas."},emo:"smile"},{who:"kai",text:{ru:"У меня цифровая.",en:"Mine is digital."},emo:"smile"},{who:"mimi",text:{ru:"Тем более.",en:"Even more so."},emo:"laugh"}],next:null},amb_van:{id:"amb_van",lines:[{who:"van",text:{ru:"Хан. Ты не так плох. Не цитируй меня.",en:"Han. You’re not that bad. Don’t quote me."},emo:"smug"}],next:null},amb_noah:{id:"amb_noah",lines:[{who:"noah",text:{ru:"Если Ван бурчит — значит, ему нравится. Это его способ говорить «спасибо».",en:"If Van’s grumbling, he likes it. It’s his way of saying thank you."},emo:"smile"}],next:null},amb_dawn:{id:"amb_dawn",lines:[{who:"dawn",text:{ru:"А я говорила, что эта выставка изменит чью-то жизнь. Смотри, как вышло.",en:"I said this exhibition would change someone’s life. Look how it turned out."},emo:"smug"}],next:null}};function gg(s){return mg[s]??null}class _g{constructor(t,e,i){this.ui=t,this.audio=e,this.hooks=i,this.active=!1,this.node=null,this.lineIndex=0,this.onDone=null,this.resolved=null,this.waitingChoice=!1}get currentSpeaker(){if(!this.active||!this.node)return null;const t=this.node.lines[this.lineIndex];return t?t.who:null}start(t,e){const i=gg(t);if(!i){console.warn("Missing dialogue node",t),e?.();return}this.node=i,this.onDone=e??null,this.active=!0,this.lineIndex=0,this.waitingChoice=!1,this.ui.showDialogue(),this.showLine()}showLine(){if(!this.node)return;const t=this.node.lines[this.lineIndex];if(!t){this.afterLines();return}const e=fg[t.who],i=t.who==="narr";this.ui.showLine(i?"":Yt(e.name),e.plate,Yt(t.text),void 0),this.hooks.onLineStart?.(t.who,t.emo,Yt(t.text));const n=Jc();this.hooks.isVoiceEnabled()&&(this.audio.stopVoice(),t.vo&&this.audio.hasClip(n,t.vo)?this.audio.playClip(n,t.vo):this.audio.speak(Yt(t.text),n,{pitch:e.pitch,rate:e.rate}))}advance(){if(!(!this.active||!this.node||this.waitingChoice)){if(this.ui.isTyping()){this.ui.finishTyping();return}this.hooks.onLineEnd?.(),this.audio.stopVoice(),this.lineIndex++,this.lineIndex<this.node.lines.length?this.showLine():this.afterLines()}}afterLines(){const t=this.node;if(!t)return;if(t.choices&&t.choices.length){this.waitingChoice=!0,this.ui.showChoices(t.choices.map(i=>({label:Yt(i.text)})),i=>this.pickChoice(i));return}const e=t.next;if(e){this.start(e,this.onDone??void 0);return}this.finish()}pickChoice(t){const e=this.node;if(!e?.choices)return;const i=e.choices[t];this.waitingChoice=!1,this.hooks.onChoice?.(i),i.next?this.start(i.next,this.onDone??void 0):this.finish()}finish(){this.active=!1,this.node=null,this.ui.hideDialogue(),this.audio.stopVoice(),this.hooks.onLineEnd?.(),this.hooks.onDialogEnd?.();const t=this.onDone;this.onDone=null,t?.()}stop(){this.active&&(this.active=!1,this.node=null,this.ui.hideDialogue(),this.audio.stopVoice(),this.onDone=null)}get nodeId(){return this.node?.id??this.resolved?.id??null}}class vg{constructor(t,e,i,n,o,r,a){this.rig=t,this.renderer=e,this.scene=i,this.ui=n,this.audio=o,this.hooks=r,this.playerVisible=a,this.active=!1,this.quest=null,this.subjects=[],this.views=[],this.raycaster=new zu,this.v=new R,this.v2=new R,this.captureCooldown=0,this.questResolveBaseline=0}add(t){this.subjects.push(t)}find(t){return this.subjects.find(e=>e.id===t)}toggle(){this.active?this.exit():this.enter()}enter(){this.active||(this.active=!0,this.rig.mode="photo",this.rig.photoZoom=1.4,this.rig.camera.fov=58/this.rig.photoZoom,this.rig.camera.updateProjectionMatrix(),this.playerVisible(!1),this.ui.setPhotoMode(!0),this.ui.setPhotoInfo(Q("ui.photo_hint")),this.audio.whoosh(),this.updateInfo())}exit(){this.active&&(this.active=!1,this.rig.mode="follow",this.rig.camera.fov=58,this.rig.camera.updateProjectionMatrix(),this.playerVisible(!0),this.ui.setPhotoMode(!1),this.ui.updatePhotoTargets([]),this.audio.click())}startQuest(t,e,i,n){return new Promise(o=>{this.quest={need:t,minScore:e,targets:i,taken:0,best:0,title:n,resolve:(r,a)=>o({count:r,best:a})},this.questResolveBaseline=0,this.updateInfo()})}cancelQuest(){this.quest=null,this.updateInfo()}updateInfo(){if(this.active)if(this.quest){const t=this.quest;this.ui.setPhotoInfo(`${Yt(t.title)} · ${t.taken}/${t.need} · ≥${t.minScore}`)}else this.ui.setPhotoInfo(Q("ui.photo_hint"))}update(t,e){if(this.captureCooldown=Math.max(0,this.captureCooldown-t),!this.active)return;const i=this.rig.camera;i.updateMatrixWorld();const n=window.innerHeight,o=window.innerWidth,r=[];for(const a of this.subjects){if(a.isVisible&&!a.isVisible())continue;const l=this.evaluate(a,i,o,n);l.visible&&r.push(l.view)}r.sort((a,l)=>l.score-a.score),this.views=r.slice(0,3),this.ui.updatePhotoTargets(this.views.map(a=>({x:a.x,y:a.y,w:a.w,h:a.h,name:a.label,good:a.good})))}evaluate(t,e,i,n){const o=t.object.getWorldPosition(this.v),r=o.distanceTo(e.position),a=this.v2.copy(o).project(e);if(!(a.z>-1&&a.z<1&&Math.abs(a.x)<1.05&&Math.abs(a.y)<1.05))return{visible:!1,score:0,view:null};const c=new R().setFromMatrixColumn(e.matrixWorld,0).multiplyScalar(t.radius),h=o.clone().add(c).project(e),f=Math.abs(h.x-a.x)*i*.5,u=Math.abs(h.y-a.y)*n*.5,d=Math.max(f,u,6),g=a.x*.5+.5,_=-a.y*.5+.5,p=Math.hypot(a.x,a.y*1.15),m=Math.max(0,1-p*1.15),x=d/n;let w=0;x>.035&&(w+=Math.min(1,(x-.035)/.1)*12),x>.3&&(w-=(x-.3)*45),x<.02&&(w-=15);const y=Math.max(0,1-Math.abs(r-5.5)/22)*8;let T=46+m*34+w+y+(t.bonus??0);return T=Math.max(5,Math.min(100,Math.round(T))),{visible:!0,score:T,view:{id:t.id,label:Yt(t.label),score:T,x:g*i-d,y:_*n-d,w:d*2,h:d*2,good:T>=65}}}capture(){if(!this.active||this.captureCooldown>0)return!1;this.captureCooldown=.7,this.audio.shutter();let t=null;for(const _ of this.subjects){if(_.isVisible&&!_.isVisible())continue;const p=this.evaluate(_,this.rig.camera,window.innerWidth,window.innerHeight);p.visible&&(!t||p.score>t.score)&&(t={id:_.id,label:p.view.label,score:p.score})}let e=30,i="—";t&&(e=t.score,i=t.label),this.renderer.render(this.scene,this.rig.camera);const n=this.renderer.domElement,o=document.createElement("canvas"),r=480,a=360;o.width=r,o.height=a;const l=o.getContext("2d");let c=n.width,h=n.height,f=0,u=0;c/h>r/a?(c=h*(r/a),f=(n.width-c)/2):(h=c*(a/r),u=(n.height-h)/2),l.drawImage(n,f,u,c,h,0,0,r,a);const d=o.toDataURL("image/jpeg",.72);this.hooks.onPhoto(d,e,i),this.hooks.onFirstPhoto?.(),this.ui.showScore(e,i),e>=65?this.audio.chime():this.audio.click();const g=this.quest;if(g){const _=!g.targets||t&&g.targets.includes(t.id);if(_&&e>=g.minScore){if(g.taken++,g.best=Math.max(g.best,e),this.hooks.toast(`${Yt(g.title)}: ${g.taken}/${g.need}`),this.updateInfo(),g.taken>=g.need){const p=g;this.quest=null,this.updateInfo(),window.setTimeout(()=>p.resolve(p.taken,p.best),900)}}else t&&_&&this.hooks.toast(`${Q("ui.photo_score")}: ${e}/100 — ${Q("ui.photo_quest")} ${g.taken}/${g.need}`)}return!0}zoomBy(t){this.active&&this.rig.zoom(this.rig.photoZoom+t)}}const Zl=9.8;class xg{constructor(t,e,i,n,o,r){this.scene=t,this.player=e,this.ui=i,this.audio=n,this.input=o,this.hooks=r,this.active=!1,this.phase="idle",this.power=0,this.powerDir=1,this.charge=0,this.vel=new R,this.prevPos=new R,this.made=0,this.shots=0,this.shotIndex=0,this.totalShots=5,this.oppMade=0,this.oppShots=0,this.oppIndex=0,this.opponent=null,this.reboundWindow=0,this.resolveTimer=0,this.rimCenter=new R(13,3.05,-3.6),this.boardZ=-3.75,this.boardDir=1,this.spot=new R(13,0,2.6),this.resolvePromise=null,this.practice=!1,this.lastShotMade=!1,this.streak=0,this.ballHome=new R,this.heldPos=new R,this.held=!0;const a=new fn({map:H0(),roughness:.75,metalness:.02});this.ball=new et(new ae(.12,20,16),a),this.ball.castShadow=!0,this.ball.visible=!1,this.scene.add(this.ball)}setRim(t,e,i){this.rimCenter.copy(t),this.boardZ=e,this.spot.copy(i),this.boardDir=1}start(t,e,i=!1){return this.active=!0,this.practice=i,this.totalShots=t,this.shotIndex=0,this.made=0,this.shots=0,this.oppMade=0,this.oppShots=e??0,this.oppIndex=0,this.opponent=e,this.held=!0,this.ball.visible=!0,this.phase="aim",this.hooks.setLocked(!0),this.ui.showBallHud(!0),this.ui.setBallMeter(0,!1),this.ui.setBallScore(0,this.totalShots),this.ui.showBanner(Q("ui.ball_start"),1700),this.audio.cheer(),this.updateHeldBall(),new Promise(n=>{this.resolvePromise=n})}stop(){this.active=!1,this.phase="idle",this.ball.visible=!1,this.ui.showBallHud(!1),this.hooks.setLocked(!1),this.resolvePromise=null}updateHeldBall(){const t=new R(Math.sin(this.player.yaw),0,Math.cos(this.player.yaw));this.heldPos.copy(this.player.pos).add(new R(0,1.15,0)).add(t.multiplyScalar(.28)),this.heldPos.x+=Math.cos(this.player.yaw)*.16,this.heldPos.z-=Math.sin(this.player.yaw)*.16,this.ball.position.copy(this.heldPos)}handleInput(t){if(!this.active)return;const e=this.input.shootHeld;this.phase==="aim"?e&&(this.phase="charge",this.power=0,this.powerDir=1,this.audio.click(),this.player.character.shootPose=.6):this.phase==="charge"?(this.charge+=t,this.power+=this.powerDir*t*1.15,this.power>=1&&(this.power=1,this.powerDir=-1),this.power<=0&&(this.power=0,this.powerDir=1),this.ui.setBallMeter(this.power,!0),this.player.character.shootPose=Math.min(1,.5+this.power*.6),(!e||this.charge>4)&&this.shoot(this.power)):(this.phase==="flight"||this.phase==="resolve"||this.phase==="opponent")&&this.reboundWindow>0&&(this.input.consume("interact")||this.input.consume("shoot")||e)&&(this.reboundWindow=0,this.hooks.onRebound(),this.ui.flashRebound(),this.audio.cheer())}shoot(t){this.phase="flight",this.held=!1,this.player.character.shootPose=0;const e=.6,i=.88;let n=0;t<e?n=(e-t)/e:t>i&&(n=(t-i)/(1-i));const o=Math.max(0,1-n),r=this.heldPos.clone(),a=this.rimCenter.clone(),l=a.x-r.x,c=a.z-r.z;a.y-r.y;const f=1.05+Math.hypot(l,c)*.045,u=new R(c,0,-l).normalize(),d=(1-o)*1.4+.03,g=(Math.random()*2-1)*d,_=(Math.random()*2-1)*d*.8,p=a.clone().add(u.multiplyScalar(g)).add(new R(l,0,c).normalize().multiplyScalar(_)),m=(p.x-r.x)/f,x=(p.z-r.z)/f,w=(p.y-r.y+.5*Zl*f*f)/f;this.vel.set(m,w,x),this.ball.position.copy(r),this.prevPos.copy(r),this.shots++,this.shotIndex++,this.ui.setBallScore(this.made,Math.max(this.totalShots,this.shotIndex)),this.audio.whoosh(),this.resolveTimer=0,this.lastShotMade=!1,this.hooks.onShotComplete(),this.ui.setBallMeter(0,!1)}score(){this.made++,this.lastShotMade=!0,this.streak++,this.ui.setBallScore(this.made,Math.max(this.totalShots,this.shotIndex)),this.ui.flashRebound("SWISH!"),this.audio.swish(),window.setTimeout(()=>this.audio.cheer(),120),this.phase="resolve",this.resolveTimer=1.2}miss(t){this.streak=0,t==="ground"&&this.audio.ballBounce(),this.phase="resolve",this.resolveTimer=1,this.made}update(t){if(this.active){if(this.phase==="aim"||this.phase==="charge"){this.updateHeldBall(),this.ball.rotation.y+=t*2;return}if(this.phase==="flight"){this.prevPos.copy(this.ball.position),this.vel.y-=Zl*t,this.ball.position.addScaledVector(this.vel,t),this.ball.rotation.x-=t*6,this.ball.rotation.z-=t*2;const e=this.ball.position,i=this.rimCenter.y,n=Math.hypot(e.x-this.rimCenter.x,e.z-this.rimCenter.z);if(this.prevPos.y>i&&e.y<=i&&this.vel.y<0&&n<.21){this.score();return}if(Math.abs(e.y-i)<.09&&n>.2&&n<.33){const o=(e.x-this.rimCenter.x)/(n||1),r=(e.z-this.rimCenter.z)/(n||1);this.vel.x=o*1.5+(Math.random()-.5)*.7,this.vel.z=r*1.5+(Math.random()-.5)*.7,this.vel.y=Math.abs(this.vel.y)*.35+.9,this.audio.rim(),this.reboundWindow=1.1,this.ui.flashRebound()}this.prevPos.z>this.boardZ&&e.z<=this.boardZ&&Math.abs(e.x-this.rimCenter.x)<.95&&e.y>2.7&&e.y<4&&(e.z=this.boardZ+.06,this.vel.z=Math.abs(this.vel.z)*.55,this.vel.x*=.7,this.vel.y*=.6,this.audio.backboard(),this.reboundWindow=1.1),this.reboundWindow>0&&(this.reboundWindow-=t),e.y<=.12&&(e.y=.12,Math.abs(this.vel.y)>1.2?(this.vel.y=Math.abs(this.vel.y)*.5,this.vel.x*=.6,this.vel.z*=.6,this.audio.ballBounce()):this.miss("ground")),(e.x<2||e.x>25||e.z<-12||e.z>22)&&this.miss("out"),this.ball.position.y>40&&this.miss("out");return}if(this.phase==="resolve"){this.resolveTimer-=t,this.resolveTimer<=0&&(this.shotIndex<this.totalShots?(this.phase="aim",this.held=!0,this.updateHeldBall(),this.player.character.shootPose=0):this.opponent!==null?this.startOpponent():this.finish());return}if(this.phase==="opponent"&&(this.resolveTimer-=t,this.resolveTimer<=0))if(this.oppIndex<this.oppShots){this.oppIndex++;const e=Math.random()<.62;e&&this.oppMade++,this.ui.setBallScore(this.made,this.totalShots,`VAN: ${this.oppMade}/${this.oppShots}`),this.audio.ballBounce(),e&&window.setTimeout(()=>this.audio.swish(),180),this.resolveTimer=.85}else this.finish()}}startOpponent(){this.phase="opponent",this.oppIndex=0,this.resolveTimer=.5;const t=this.hooks.getVan?.()??null;t&&(t.shootPose=.8),this.ui.showBanner(`${Q("ui.ball_turn")} · VAN`,1400)}finish(){this.phase="done",this.active=!1,this.ui.showBallHud(!1),this.hooks.setLocked(!1);const t=this.hooks.getVan?.()??null;t&&(t.shootPose=0),this.player.character.shootPose=0,this.ball.visible=!1;const e={made:this.made,shots:this.totalShots,oppMade:this.oppMade};this.hooks.onFinish(e);const i=this.resolvePromise;this.resolvePromise=null,i?.(e)}reset(){this.stop()}}const vo="rebound.save.v1",Qc={lang:"ru",voice:!0,voVolume:.9,music:.45,sfx:.7,quality:"high",sensitivity:1,subtitles:!0,invertY:!1,playerName:""};function jc(){return{chapter:0,step:0,flags:{},notes:[],achievements:[],stats:{shots:0,made:0,rebounds:0,photos:0,bondChips:0,bondMimi:0,playSeconds:0},photos:[],seenTitles:[],finished:!1}}function Mg(s={}){return{version:1,settings:{...Qc,...s},progress:jc(),savedAt:Date.now()}}let as=null;function Sg(){if(as)return as;try{const s=localStorage.getItem(vo);if(!s)return null;const t=JSON.parse(s);if(!t||typeof t!="object"||!t.progress)return null;t.settings={...Qc,...t.settings||{}};const e=t.progress;return e.stats={...jc().stats,...e.stats||{}},e.notes||(e.notes=[]),e.achievements||(e.achievements=[]),e.photos||(e.photos=[]),e.flags||(e.flags={}),e.seenTitles||(e.seenTitles=[]),as=t,t}catch{return null}}function yg(s){as=s,s.savedAt=Date.now();try{s.progress.photos.length>12&&(s.progress.photos=s.progress.photos.slice(-12)),localStorage.setItem(vo,JSON.stringify(s))}catch{try{s.progress.photos=s.progress.photos.slice(-4),localStorage.setItem(vo,JSON.stringify(s))}catch{}}}function Jl(){as=null;try{localStorage.removeItem(vo)}catch{}}const bg=new R(-6.2,0,-27.8),wg=new R(13,0,1.2);async function Eg(s,t){const e=ti[s]??ti[0];t.mood(e.mood),s===0?await Tg(t):s===1?await Ag(t):await Rg(t)}async function Tg(s){s.npc("mimi",{x:-1.8,z:23.2,visible:!0,emo:"smile",facePlayer:!0}),s.npc("chips",{visible:!1}),s.npc("van",{visible:!1}),s.npc("noah",{x:8.5,z:12.5,visible:!0,facePlayer:!1}),s.npc("dawn",{x:-8.6,z:-25.4,visible:!0,facePlayer:!1}),s.npc("noah",{x:7.5,z:13.4,visible:!0}),await s.teleport("yard",0,0,25,Math.PI),await s.card(1,ti[0].title,ti[0].subtitle),await s.dialog("ch1_open"),await s.objective({ru:"Подойди к доске объявлений",en:"Go to the notice board"},{ru:"Мими ждёт у входа в школу",en:"Mimi is waiting by the school entrance"},bg,2.6),s.npc("mimi",{x:-4.4,z:-26.2,emo:"smile"}),await s.dialog("ch1_notice"),await s.photo(3,55,["mimi","notice","tree","sign","fountain","gate","school","hoop1"],{ru:"Фотоохота: три кадра",en:"Photo hunt: three frames"}),s.toast({ru:"Мими: «Уже лучше. Теперь — люди»",en:"Mimi: “Better. Now shoot people.”"}),await s.teleport("yard",13.2,0,4.2,Math.PI),s.npc("chips",{x:13,z:.6,visible:!0,emo:"smile",facePlayer:!0}),await s.dialog("ch1_ball"),await s.basket(3,null,!1),await s.dialog("ch1_after"),s.flag("ch1_done",!0),s.bond("chips",6),await s.ending(0)}async function Ag(s){s.npc("chips",{x:12.4,z:2.2,visible:!0,emo:"neutral",facePlayer:!1}),s.npc("mimi",{x:-104.6,z:-36.2,visible:!0,emo:"smile",facePlayer:!1}),s.npc("van",{x:-101.6,z:-33.4,visible:!0,emo:"angry",facePlayer:!0}),s.npc("noah",{x:8.5,z:12.5,visible:!0}),s.npc("dawn",{x:-8.6,z:-25.4,visible:!0}),await s.teleport("hall",-100,0,-34.4,Math.PI),await s.card(2,ti[1].title,ti[1].subtitle),await s.dialog("ch2_hall"),await s.objective({ru:"Зайди в фотоклуб",en:"Visit the photo club"},{ru:"Кабинет 204 — дверь в холле слева",en:"Room 204 — the door on the left of the hall"},new R(-107.2,0,-36.4),2),s.npc("mimi",{x:-201.4,z:-37,visible:!0,emo:"smile",facePlayer:!0}),await s.teleport("studio",-200,0,-33.4,Math.PI),await s.dialog("ch2_mimi"),await s.teleport("hall",-104.5,0,-36.4,Math.PI/2),await s.objective({ru:"Выйди во двор",en:"Go back outside"},{ru:"Через главный вход",en:"Through the main entrance"},new R(-100,0,-32.2),1.9),s.npc("mimi",{x:2.4,z:-22,visible:!0,emo:"smile",facePlayer:!1}),await s.teleport("yard",0,0,-25.5,Math.PI),await s.objective({ru:"Сними школу",en:"Photograph the school"},{ru:"Три кадра про жизнь, а не про спорт",en:"Three frames about life, not sport"},new R(2,0,-14),6),await s.photo(3,58,["chips","mimi","tree","hoop2","hoop1","fountain","notice","school","gate"],{ru:"Живые кадры: три",en:"Living frames: three"}),await s.objective({ru:"Подойди к площадке",en:"Head to the court"},{ru:"Ван ждёт. И Чипс тоже",en:"Van is waiting. So is Chips"},wg,4.5),s.npc("van",{x:12,z:.4,visible:!0,emo:"smug",facePlayer:!0}),s.npc("chips",{x:14.4,z:2.2,visible:!0,emo:"smile",facePlayer:!0}),await s.dialog("ch2_court");const t=await s.basket(5,5,!1);s.flag("ch2_score",`${t.made}/${t.shots}`),t.made>t.oppMade?(s.flag("beat_van",!0),s.bond("chips",6)):s.bond("chips",3),s.npc("van",{x:15.2,z:1.2,emo:t.made>t.oppMade?"surprise":"smug",facePlayer:!0}),await s.dialog("ch2_after"),s.flag("ch2_done",!0),await s.ending(1)}async function Rg(s){s.mood("sunset"),s.npc("chips",{x:120.2,y:13,z:-4.4,visible:!0,emo:"soft",facePlayer:!0}),s.npc("mimi",{visible:!1}),s.npc("van",{visible:!1}),s.npc("noah",{visible:!1}),s.npc("dawn",{visible:!1}),await s.teleport("roof",120,13,3.6,Math.PI),await s.card(3,ti[2].title,ti[2].subtitle),await s.dialog("ch3_roof"),await s.objective({ru:"Сними Чипса на закате",en:"Photograph Chips at sunset"},{ru:"Один кадр. Лучший",en:"One frame. The best one"},new R(120.2,13,-3.2),2.6),await s.photo(1,65,["chips"],{ru:"Кадр для стенда",en:"The stand photo"}),s.npc("mimi",{x:117.4,y:13,z:.6,visible:!0,emo:"smile",facePlayer:!0}),await s.dialog("ch3_final"),s.flag("ch3_done",!0),await s.ending(2)}let Cg=s=>new F0(s);function Pg(s){return Cg(s)}const Lg="v3 · 2025-12-19",Qs="v3";class Ig{constructor(){this.scene=new pu,this.audio=new cg,this.npcs=new Map,this.mode="boot",this.markerPos=new R,this.objective=null,this.noteMeshes=[],this.interactTarget=null,this.clock=new Gu,this.menuAngle=0,this.paused=!1,this.currentPartner=null,this.playSeconds=0,this.saveTimer=0,this.chapterToken=0,this.endedChapters=new Set,this.installPrompt=null,this.loop=()=>{requestAnimationFrame(this.loop);const r=Math.min(.05,this.clock.getDelta());try{this.tick(r),this.renderer.render(this.scene,this.rig.camera)}catch(a){const l=window.__showGameError;l?l(a):console.error(a)}},this.lookVec=new ut,this.interactCooldown=0,this.journalFromPlay=!1,this.partnerSet=null,this.save=Sg()??Mg(),$l(this.save.settings.lang),this.renderer=Pg({antialias:this.save.settings.quality!=="low",powerPreference:"high-performance",preserveDrawingBuffer:!0});const t=this.save.settings.quality==="low"?1:this.save.settings.quality==="ultra"?2:1.6;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.outputColorSpace=Se,this.renderer.toneMapping=ea,this.renderer.toneMappingExposure=1.04,this.renderer.shadowMap.enabled=this.save.settings.quality!=="low",this.renderer.shadowMap.type=jl,O0(this.renderer.capabilities.getMaxAnisotropy()),document.getElementById("app").appendChild(this.renderer.domElement),this.rig=new rg(window.innerWidth/window.innerHeight),this.input=new ag(this.renderer.domElement),this.ui=new dg(document.getElementById("ui")),this.ui.isTouch=this.input.touchMode,this.audio.setVolumes({music:this.save.settings.music,sfx:this.save.settings.sfx,vo:this.save.settings.voVolume}),this.audio.setMusicEnabled(this.save.settings.music>.01),this.world=new q0(this.save.settings.quality),this.world.scene=this.scene,this.scene.add(this.world.root),this.scene.fog=null,this.rig.colliders=this.world.colliders,this.playerChar=this.makeCharacter("kai"),this.player=new og(this.playerChar),this.scene.add(this.playerChar.group),this.player.onFootstep=()=>this.audio.footstep(),this.createNpcs(),this.marker=new Ht;const i=new et(new On(.62,.78,32),new fe({color:3724994,transparent:!0,opacity:.85,side:Ge,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=.06;const n=new et(new va(.16),new fe({color:16764779}));n.position.y=1.9,n.name="gem";const o=new et(new Nt(.5,.7,2.2,20,1,!0),new fe({color:16764779,transparent:!0,opacity:.09,side:Ge,depthWrite:!1}));o.position.y=1.1,this.marker.add(i,n,o),this.marker.visible=!1,this.scene.add(this.marker),this.dialogue=new _g(this.ui,this.audio,{isVoiceEnabled:()=>this.save.settings.voice,onLineStart:(r,a,l)=>{this.onLineStart(r,a,l)},onLineEnd:()=>this.onLineEnd(),onChoice:r=>{r.chips&&this.addBond("chips",r.chips),r.mimi&&this.addBond("mimi",r.mimi),r.flag&&(this.save.progress.flags[r.flag]=!0),r.note&&this.collectNote(r.note,!1),r.toast&&this.ui.toast(Yt(r.toast)),this.persist()},onDialogEnd:()=>{this.player.locked=!1,this.ui.letterbox(!1),this.currentPartner=null,this.partnerSet=null,this.interactCooldown=.45,this.rig.follow(),this.syncLock()}}),this.photo=new vg(this.rig,this.renderer,this.scene,this.ui,this.audio,{isVoiceEnabled:()=>this.save.settings.voice,toast:r=>this.ui.toast(r),onFirstPhoto:()=>this.unlock("first_photo"),onPhoto:(r,a,l)=>{const c=this.save.progress;c.photos.push({id:"p"+Date.now(),url:r,score:a,subject:l,chapter:c.chapter+1}),c.stats.photos++,this.ui.setJournalBadge(c.notes.length),a>=90&&this.unlock("perfect_shot"),c.photos.length>=8&&this.unlock("gallery_8"),this.persist()}},r=>{this.playerChar.group.visible=r}),this.basket=new xg(this.scene,this.player,this.ui,this.audio,this.input,{onShotComplete:()=>{this.save.progress.stats.shots=(this.save.progress.stats.shots||0)+1},onRebound:()=>{this.save.progress.stats.rebounds++,this.save.progress.stats.rebounds>=5&&this.unlock("rebound_master"),this.persist()},toast:r=>{r&&this.ui.toast(r)},setLocked:r=>{r||this.input.setShootHeld(!1),this.player.locked=r,this.syncLock(),this.ui.setInteractLabel(Q(r?"ui.touch_shoot":"ui.interact"))},getVan:()=>this.npcs.get("van")?.char??null,onFinish:r=>{this.save.progress.stats.made+=r.made,r.made>=3&&this.unlock("hoop_3"),this.persist()}}),this.registerSubjects(),this.registerNotes(),this.bindUi(),this.bindInstall(),this.input.attachStick(this.ui.stickElements().zone,this.ui.stickElements().knob),window.addEventListener("resize",()=>this.onResize()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.audio.stopVoice()})}async boot(){const t=document.getElementById("bootFill"),e=document.getElementById("bootStatus"),i=(r,a)=>{t&&(t.style.width=`${Math.round(r*100)}%`),e&&(e.textContent=a)};i(.12,Q("ui.loading")),await this.nextFrame(),i(.35,Q("ui.loading")),await this.nextFrame(),await this.audio.loadManifest(),i(.62,Q("ui.loading")),await this.nextFrame(),this.renderer.compile(this.scene,this.rig.camera),i(.86,Q("ui.loading")),await this.nextFrame(),this.ui.setBond(this.save.progress.stats.bondChips,this.save.progress.stats.bondMimi),this.ui.setJournalBadge(this.save.progress.notes.length),this.applySettings(),this.showMenu();let n=null;try{n=sessionStorage.getItem("rebound.start"),n!==null&&sessionStorage.removeItem("rebound.start")}catch{}n!==null&&window.setTimeout(()=>{this.startChapter(Number(n)||0,!0)},400),this.showBuildChip(),i(1,"OK"),await new Promise(r=>window.setTimeout(r,320));const o=document.getElementById("boot");o&&(o.classList.add("gone"),window.setTimeout(()=>o.remove(),800)),this.clock.start(),this.loop()}showBuildChip(){if(document.getElementById("build-chip"))return;const t=document.createElement("div");t.id="build-chip",t.textContent=Lg,t.style.cssText="position:fixed;right:10px;bottom:8px;z-index:9999;font:600 10px/1 ui-monospace,monospace;color:rgba(255,255,255,.55);background:rgba(8,12,20,.45);padding:5px 8px;border-radius:8px;pointer-events:none;letter-spacing:.04em",document.body.appendChild(t)}nextFrame(){return new Promise(t=>requestAnimationFrame(()=>t()))}makeCharacter(t){const e=ql[t]??ql.kai,i=new sg(e),n=i.shadow.material;return n.map=W0(),n.needsUpdate=!0,i}createNpcs(){const t=[{id:"chips",ambient:"amb_chips",pos:[13,0,1.5]},{id:"mimi",ambient:"amb_mimi",pos:[-4.4,0,-26.2]},{id:"van",ambient:"amb_van",pos:[15,0,3]},{id:"noah",ambient:"amb_noah",pos:[8.5,0,12.5]},{id:"dawn",ambient:"amb_dawn",pos:[-8.6,0,-25.4]}];for(const e of t){const i=this.makeCharacter(e.id);i.group.position.set(...e.pos),i.group.rotation.y=Math.PI,this.scene.add(i.group),this.npcs.set(e.id,{id:e.id,char:i,ambient:e.ambient,home:new R(...e.pos),defaultHome:new R(...e.pos),visible:!0,facePlayer:!0})}}registerSubjects(){const t=(i,n,o,r,a,l=0,c)=>{this.photo.add({id:i,label:{ru:n,en:o},object:r,radius:a,bonus:l,isVisible:c})},e=i=>this.npcs.get(i).char.group;t("chips","Чипс","Chips",e("chips"),.95,6,()=>this.npcs.get("chips").char.group.visible),t("mimi","Мими","Mimi",e("mimi"),.9,6,()=>this.npcs.get("mimi").char.group.visible),t("van","Ван","Van",e("van"),.95,4,()=>this.npcs.get("van").char.group.visible),t("noah","Ноа","Noah",e("noah"),.95,2,()=>this.npcs.get("noah").char.group.visible),t("dawn","Дон","Dawn",e("dawn"),.9,2,()=>this.npcs.get("dawn").char.group.visible),t("sign","Вывеска школы","School sign",this.world.landmarks.sign,4.4,0),t("notice","Доска объявлений","Notice board",this.world.landmarks.notice,1.4,2),t("tree","Сакура","Cherry tree",this.world.landmarks.tree0,1.9,3),t("hoop1","Кольцо","Hoop",this.world.landmarks.hoop1,1.7,3),t("hoop2","Кольцо","Hoop",this.world.landmarks.hoop2,1.7,3),t("fountain","Фонтан","Fountain",this.world.landmarks.fountain,2.1,2),t("gate","Ворота","Gate",this.world.landmarks.gate,1.7,1),t("school","Школа","School",this.world.landmarks.school,12,0)}registerNotes(){for(const t of Js){if(this.save.progress.notes.includes(t.id))continue;const e=new Ht,i=new et(new ne(.34,.44),new fe({map:X0(),side:Ge,transparent:!0}));i.position.y=1.15;const n=new et(new ae(.34,12,10),new fe({color:16770728,transparent:!0,opacity:.16,depthWrite:!1}));n.position.y=1.15,e.add(i,n),e.position.set(t.where.x,t.where.y??0,t.where.z),e.userData.noteId=t.id,e.userData.area=t.where.area,this.scene.add(e),this.noteMeshes.push({id:t.id,mesh:e})}}bindUi(){this.ui.onInteract=()=>this.pressInteract(),this.ui.onJump=()=>this.input.trigger("jump"),this.ui.onPhotoToggle=()=>this.togglePhoto(),this.ui.setTouchVisible(this.input.touchMode),this.ui.onShutter=()=>this.photo.capture(),this.ui.onMenu=()=>this.togglePause(),this.ui.onJournal=()=>this.openJournal(),this.ui.onDialogClick=()=>this.dialogue.advance(),this.ui.onScreenAction=(r,a)=>this.onScreenAction(r,a),this.ui.getMenuData=()=>this.menuData(),this.ui.onShoot=()=>this.input.setShootHeld(!0);const t=this.renderer.domElement;let e=0,i=0,n=0;t.addEventListener("pointerdown",r=>{e=r.clientX??0,i=r.clientY??0,n=performance.now()}),t.addEventListener("pointerup",r=>{if(!(r.button!==void 0&&r.button!==0||Math.hypot((r.clientX??0)-e,(r.clientY??0)-i)>8||performance.now()-n>420)&&!(this.mode!=="play"||this.paused)){if(this.photo.active){this.photo.capture();return}if(this.dialogue.active){this.ui.onDialogClick?.();return}this.interactCooldown<=0&&this.interactTarget?.()}});const o=document.getElementById("ui");o&&(o.addEventListener("pointerdown",r=>{r.target.id==="btn-interact"&&this.basket.active&&this.input.setShootHeld(!0)}),o.addEventListener("pointerup",()=>{this.basket.active&&this.input.setShootHeld(!1)}))}bindInstall(){window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),this.installPrompt=t}),window.addEventListener("appinstalled",()=>{this.installPrompt=null,this.ui.toast(Q("ui.installed"))})}showMenu(){this.mode="menu",this.paused=!1,this.input.releaseAll(),this.ui.setTouchVisible(!1),this.audio.startMusic("menu"),this.world.setMood("day"),this.player.setPosition(0,0,22),this.player.area="yard",this.player.faceYaw(Math.PI),this.player.locked=!0,this.rig.yaw=0,this.rig.pitch=.12,this.rig.setTargetDistance(4.4);for(const t of this.npcs.values())t.char.group.visible=!0,t.char.group.position.copy(t.defaultHome??t.home),t.home.copy(t.char.group.position),t.char.group.rotation.y=Math.PI,t.char.setEmotion("neutral");this.ui.clear(),this.ui.openScreen("main"),this.ui.setBond(this.save.progress.stats.bondChips,this.save.progress.stats.bondMimi),this.menuAngle=this.rig.yaw}menuData(){const t=this.save.progress,e=this.save.settings,i=n=>!!t.flags[`ch${n+1}_done`];return{settings:e,progress:t,chapters:ti.map((n,o)=>({index:o,title:Yt(n.title),subtitle:Yt(n.subtitle),unlocked:o<=t.chapter||t.finished||i(o),done:i(o)})),notes:Js.filter(n=>t.notes.includes(n.id)).map(n=>({title:Yt(n.title),desc:Yt(n.text)})),people:pg.map(n=>({name:Yt(n.name),role:Yt(n.role),desc:Yt(n.desc),bond:n.id==="chips"?t.stats.bondChips:n.id==="mimi"?t.stats.bondMimi:void 0})),achievements:Kl.map(n=>({title:Yt(n.title),desc:Yt(n.desc),unlocked:t.achievements.includes(n.id)})),installed:window.matchMedia("(display-mode: standalone)").matches,canContinue:t.chapter>0||t.finished||!!t.flags.ch1_done||t.stats.playSeconds>30}}onScreenAction(t,e){switch(this.audio.click(),t){case"newgame":this.newGame();break;case"continue":this.continueGame();break;case"chapter":this.startChapter(Number(e??0));break;case"free":this.startFreeRoam();break;case"resume":this.paused=!1,this.ui.closeScreen();break;case"back":this.paused&&this.journalFromPlay?(this.journalFromPlay=!1,this.paused=!1,this.ui.closeScreen()):this.paused?this.ui.openScreen("pause"):this.ui.openScreen(this.mode==="menu"?"main":"pause");break;case"menu":this.saveGame(),this.showMenu();break;case"restart":this.ui.closeScreen(),this.startChapter(this.save.progress.chapter);break;case"set-lang":this.save.settings.lang=e??"ru",$l(this.save.settings.lang),this.applySettings(),this.persist(),this.ui.openScreen(this.mode==="menu"?"main":"pause"),this.ui.openScreen("settings");break;case"toggle-voice":this.save.settings.voice=!this.save.settings.voice,this.save.settings.voice||this.audio.stopVoice(),this.persist(),this.ui.openScreen("settings");break;case"toggle-subs":this.save.settings.subtitles=!this.save.settings.subtitles,this.persist(),this.ui.openScreen("settings");break;case"set-voVolume":this.save.settings.voVolume=Number(e??.9),this.audio.setVolumes({music:this.save.settings.music,sfx:this.save.settings.sfx,vo:this.save.settings.voVolume}),this.persist();break;case"set-music":this.save.settings.music=Number(e??.5),this.audio.setVolumes({music:this.save.settings.music,sfx:this.save.settings.sfx,vo:this.save.settings.voVolume}),this.audio.setMusicEnabled(this.save.settings.music>.01),this.persist();break;case"set-sfx":this.save.settings.sfx=Number(e??.7),this.audio.setVolumes({music:this.save.settings.music,sfx:this.save.settings.sfx,vo:this.save.settings.voVolume}),this.persist();break;case"set-sensitivity":this.save.settings.sensitivity=Number(e??1),this.applySettings(),this.persist();break;case"set-quality":this.save.settings.quality=e??"high",this.persist(),this.ui.toast(Q("ui.loading")),window.setTimeout(()=>location.reload(),500);break;case"fullscreen":document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.();break;case"install":this.installApp();break;case"reset":this.confirmReset();break;case"view-photo":e&&this.showPhotoOverlay(e);break;case"run-hold":this.input.setRunHeld(e==="1");break}}async installApp(){if(this.installPrompt)try{await this.installPrompt.prompt(),(await this.installPrompt.userChoice)?.outcome==="accepted"&&this.ui.toast(Q("ui.installed")),this.installPrompt=null;return}catch{}this.ui.toast(Q("ui.install_hint"),4200)}confirmReset(){const t=document.createElement("div");t.className="screen",t.innerHTML=`<div class="card" style="padding:24px;max-width:min(420px,92vw);text-align:center">
      <div style="font-size:16px;line-height:1.5;margin-bottom:18px">${Q("ui.reset_confirm")}</div>
      <div style="display:flex;gap:10px;justify-content:center">
        <button class="btn ghost" id="cn">${Q("ui.cancel")}</button>
        <button class="btn pink" id="cy">${Q("ui.yes_reset")}</button>
      </div></div>`,document.getElementById("ui").appendChild(t),t.querySelector("#cn").addEventListener("click",()=>t.remove()),t.querySelector("#cy").addEventListener("click",()=>{Jl(),location.reload()})}showPhotoOverlay(t){const e=document.createElement("div");e.className="screen",e.style.background="rgba(3,6,12,.94)";const i=document.createElement("img");i.src=t,i.style.cssText="max-width:92vw;max-height:84vh;border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.6)",e.appendChild(i),e.addEventListener("click",()=>e.remove()),document.getElementById("ui").appendChild(e)}openJournal(){this.freePointer(),this.ui.setJournalBadge(0),this.journalFromPlay=this.mode==="play"&&!this.paused&&!this.dialogue.active,this.journalFromPlay&&(this.paused=!0),this.ui.openScreen("journal")}togglePause(){this.mode!=="play"||this.dialogue.active||this.basket.active||(this.paused=!this.paused,this.paused?(this.input.releaseAll(),this.ui.openScreen("pause")):this.ui.closeScreen())}applySettings(){const t=this.save.settings;this.input.sensitivity=t.sensitivity,this.input.invertY=t.invertY,this.audio.setVolumes({music:t.music,sfx:t.sfx,vo:t.voVolume}),this.audio.setMusicEnabled(t.music>.01)}persist(){this.save.progress.stats.playSeconds=Math.round(this.playSeconds),yg(this.save)}saveGame(){this.mode==="play"&&this.persist()}newGame(){Jl();try{sessionStorage.setItem("rebound.start","0")}catch{}location.reload()}continueGame(){const t=this.save.progress;if(t.finished){this.startFreeRoam();return}this.startChapter(t.chapter||0)}async startChapter(t,e=!1){const i=++this.chapterToken;this.mode="play",this.paused=!1,this.endedChapters.clear(),this.ui.closeScreen(),this.ui.clear(),this.dialogue.stop(),this.basket.stop(),this.photo.exit();const n=this.save.progress;n.chapter=Math.max(n.chapter,t),this.save.progress.chapter=t,e&&(n.flags={},n.notes=[],n.photos=[],n.stats={shots:0,made:0,rebounds:0,photos:0,bondChips:0,bondMimi:0,playSeconds:0}),this.persist(),this.objective=null,this.marker.visible=!1,this.ui.setChapter(t+1,Yt(ti[t].title)),this.ui.setBond(n.stats.bondChips,n.stats.bondMimi),this.player.locked=!1,this.player.area="yard",this.world.setMood("day"),this.rig.follow(),this.rig.setTargetDistance(4.4),this.rig.minY=.7,this.ui.setTouchVisible(this.input.touchMode),this.syncLock(),await this.ui.fade(!0,420),this.audio.startMusic("day"),t===0&&window.setTimeout(()=>this.ui.toast(this.input.touchMode?Q("ui.tips_mobile"):Q("ui.tips_pc"),5200),2600);try{await Eg(t,this.host())}catch(o){console.error("chapter error",o)}this.chapterToken}startFreeRoam(){this.mode="play",this.paused=!1,this.ui.closeScreen(),this.ui.clear(),this.save.progress.chapter=2,this.persist(),this.world.setMood("sunset"),this.audio.startMusic("roof"),this.ui.setChapter(3,Yt(ti[2].title)),this.ui.setObjective(Q("ui.tips_title"),this.input.touchMode?Q("ui.tips_mobile"):Q("ui.tips_pc")),this.ui.setBond(this.save.progress.stats.bondChips,this.save.progress.stats.bondMimi);const t=[["chips",[13,0,1.5]],["mimi",[-4.4,0,-26.2]],["van",[15,0,3]],["noah",[8.5,0,12.5]],["dawn",[-8.6,0,-25.4]]];for(const[e,i]of t){const n=this.npcs.get(e);n.char.group.visible=!0,n.char.group.position.set(...i),n.home.set(...i)}this.player.setPosition(0,0,20),this.player.area="yard",this.player.faceYaw(Math.PI),this.rig.yaw=0,this.rig.follow(),this.ui.setObjective(Q("ui.free_roam"),Q("ui.free_roam_hint")),this.ui.toast("★ "+Q("ui.free_roam"),2600)}ensurePartner(t){if(t==="kai"||t==="narr")return;const e=this.npcs.get(t);if(!e)return;const i=this.player.pos,n=e.char.group,o=Math.hypot(n.position.x-i.x,n.position.z-i.z),r=Math.abs(n.position.y-i.y);if(n.visible&&o<6&&r<2){e.char.faceTowards(i,1,40);return}const a=this.player.yaw;n.position.set(i.x+Math.sin(a)*2.1,i.y,i.z+Math.cos(a)*2.1),n.visible=!0,e.home.copy(n.position),e.char.faceTowards(i,1,40)}onLineStart(t,e,i){this.ensurePartner(t);const n=this.npcs.get(t);n&&n.char.group.visible&&(e&&n.char.setEmotion(e),n.char.setTalking(!0),n.char.faceTowards(this.player.pos,.016,8),window.setTimeout(()=>n.char.stopTalking(),2200)),(t==="kai"||t==="narr")&&(e&&this.playerChar.setEmotion(e),t==="kai"&&(this.playerChar.setTalking(!0),window.setTimeout(()=>this.playerChar.stopTalking(),2e3)))}onLineEnd(){for(const t of this.npcs.values())t.char.stopTalking();this.playerChar.stopTalking()}addBond(t,e){const i=this.save.progress;t==="chips"?i.stats.bondChips=Math.max(0,Math.min(100,i.stats.bondChips+e)):i.stats.bondMimi=Math.max(0,Math.min(100,i.stats.bondMimi+e)),this.ui.setBond(i.stats.bondChips,i.stats.bondMimi),i.stats.bondChips>=70&&this.unlock("chips_bond"),this.persist()}unlock(t){const e=this.save.progress;if(e.achievements.includes(t))return;const i=Kl.find(n=>n.id===t);e.achievements.push(t),i&&(this.ui.toast(`★ ${Q("ui.achievement")}: ${Yt(i.title)}`,3200),this.audio.chime()),this.persist()}collectNote(t,e=!0){const i=Js.find(r=>r.id===t);if(!i)return;const n=this.save.progress;n.notes.includes(t)||(n.notes.push(t),e&&(this.ui.toast(`📖 ${Yt(i.title)}`,3e3),this.audio.chime()),this.ui.setJournalBadge(1),n.notes.length>=Js.length&&this.unlock("all_notes"),this.persist());const o=this.noteMeshes.find(r=>r.id===t);o&&(o.mesh.visible=!1)}pressInteract(){if(!(this.mode!=="play"||this.paused)){if(this.dialogue.active){this.dialogue.advance();return}if(!this.basket.active){if(this.photo.active){this.photo.capture();return}this.interactTarget?.()}}}togglePhoto(){this.mode!=="play"||this.paused||this.dialogue.active||this.basket.active||(this.photo.active?this.photo.exit():this.photo.enter(),this.syncLock())}freePointer(){this.input.pointerLockAllowed=!1,this.input.releasePointer()}syncLock(){this.player.locked=this.dialogue.active||this.basket.active||this.photo.active||this.mode!=="play",this.input.pointerLockAllowed=this.mode==="play"&&!this.paused&&!this.dialogue.active&&!this.basket.active,this.input.pointerLockAllowed||this.input.releasePointer()}nearestNpc(t=2.4){let e=null,i=t;for(const n of this.npcs.values()){if(!n.char.group.visible)continue;const o=Math.hypot(n.char.group.position.x-this.player.pos.x,n.char.group.position.z-this.player.pos.z);o<i&&(i=o,e=n)}return e}updateInteractions(){if(this.mode!=="play"||this.paused||this.dialogue.active||this.basket.active||this.photo.active){this.ui.hidePrompt(),this.interactTarget=null;return}let t=null;const e=(i,n,o,r)=>{i>r||(!t||i<t.d)&&(t={d:i,label:n,act:o})};for(const i of this.npcs.values()){if(!i.char.group.visible||Math.abs(i.char.group.position.y-this.player.pos.y)>1.6)continue;const n=Math.hypot(i.char.group.position.x-this.player.pos.x,i.char.group.position.z-this.player.pos.z);e(n,`${Q("ui.talk")} · ${Yt(Dg[i.id]??{ru:"",en:""})}`,()=>{this.dialogue.active||this.startAmbient(i)},2.6)}for(const i of Object.values(this.world.spots)){if(Math.abs(i.pos.y-this.player.pos.y)>3)continue;const n=Math.hypot(i.pos.x-this.player.pos.x,i.pos.z-this.player.pos.z);e(n,Yt(i.label),()=>this.activateSpot(i.id),i.radius)}for(const i of this.noteMeshes){if(!i.mesh.visible||i.mesh.userData.area!==this.player.area)continue;const n=Math.hypot(i.mesh.position.x-this.player.pos.x,i.mesh.position.z-this.player.pos.z);e(n,Q("ui.read"),()=>this.collectNote(i.id),1.7)}if(t){const i=t;this.ui.showPrompt(i.label),this.interactTarget=i.act}else this.ui.hidePrompt(),this.interactTarget=null}startAmbient(t){this.dialogue.active||(this.freePointer(),this.dialogue.start(t.ambient),this.ui.letterbox(!1),this.player.locked=!0,t.char.faceTowards(this.player.pos,.016,8))}activateSpot(t){switch(t){case"hallDoor":this.teleport("hall",-100,0,-31.6,Math.PI);break;case"hallEntry":this.teleport("yard",0,0,-27,Math.PI);break;case"roofDoor":this.teleport("roof",120,13,3.6,Math.PI);break;case"roofExit":this.teleport("yard",24,0,-27.2,Math.PI);break;case"studioDoor":this.teleport("studio",-200,0,-33.2,Math.PI);break;case"studioExit":this.teleport("hall",-107.4,0,-36.4,Math.PI/2);break;case"ballRack":this.startPractice();break;case"notice":this.ui.toast(Yt({ru:"«Весенний фестиваль: нужен фотограф» — читай в дневнике",en:"“Spring festival: photographer wanted” — see the journal"}),3200),this.collectNote("n1",!1);break;case"roofView":this.ui.toast(Yt({ru:"Город внизу выглядит как схема. Дыши.",en:"The city below looks like a diagram. Breathe."}),3e3);break}}async startPractice(){if(this.basket.active)return;const t=this.world.hoops[0].rim;this.basket.setRim(t,t.z-.15,new R(13,0,2.6)),this.player.setPosition(13.2,0,4.2),this.player.area="yard",this.player.faceYaw(Math.PI),this.rig.yaw=0,this.ui.toast(Yt({ru:"Разминка: держи кнопку броска и отпускай в зелёной зоне",en:"Warm-up: hold the shoot button, release in the green zone"}),3600),this.audio.startMusic("court");const e=await this.basket.start(5,null,!0);this.ui.toast(`${Q("ui.practice_done")}: ${e.made}/5`,2800),this.audio.startMusic(this.world.currentMood==="sunset"?"roof":"day")}async teleport(t,e,i,n,o){this.photo.active&&this.photo.exit(),await this.ui.fade(!0,380),this.player.setPosition(e,i,n),this.player.area=t,this.player.faceYaw(o),this.rig.yaw=o+Math.PI,this.rig.pitch=.16,this.rig.follow(),this.rig.setFollow(new R(e,i+1.35,n),!0),this.playerChar.group.visible=!0,t==="hall"&&this.audio.startMusic("day"),t==="roof"&&this.audio.startMusic("roof"),await this.ui.fade(!1,420)}host(){return{card:async(t,e,i)=>{this.audio.whoosh(),await this.ui.chapterCard(t,Yt(e),Yt(i))},dialog:t=>new Promise(e=>{this.freePointer(),this.partnerSet=null,this.dialogue.start(t,()=>e()),this.player.locked=!0,this.ui.letterbox(!0),this.framePartner(),this.currentPartner=this.nearestNpc(9),this.partnerSet=this.currentPartner?.id??null}),objective:(t,e,i,n)=>new Promise(o=>{if(this.objective){const r=this.objective.resolve;this.objective=null,r()}this.ui.setObjective(Yt(t),Yt(e)),this.marker.position.copy(i),this.marker.visible=!0,this.markerPos.copy(i),this.objective={pos:i.clone(),radius:n,resolve:o},this.audio.petal()}),photo:async(t,e,i,n)=>{this.ui.setObjective(Yt(n),`${Q("ui.photo_progress")} 0/${t}`),this.ui.toast(`${Q("ui.enter_camera")} · P`,2600),await new Promise(r=>window.setTimeout(r,500)),this.photo.active||this.photo.enter(),this.syncLock();const o=await this.photo.startQuest(t,e,i,n);return this.ui.setObjective(Yt(n),`✓ ${o.count}/${t} · ★${o.best}`),this.photo.exit(),this.syncLock(),this.unlock("first_photo"),o},basket:async(t,e,i)=>{this.freePointer(),await this.teleport("yard",13.2,0,4.2,Math.PI);const n=this.world.hoops[0].rim;this.basket.setRim(n,n.z-.15,new R(13,0,2.6)),this.audio.startMusic("court"),this.ui.setObjective(Q("ui.tutorial_ball"),Q("ui.ball_start"));const o=await this.basket.start(t,e,i);return this.audio.startMusic(this.world.currentMood==="sunset"?"roof":"day"),o},teleport:async(t,e,i,n,o)=>{await this.teleport(t,e,i,n,o)},npc:(t,e)=>{const i=this.npcs.get(t);i&&this.applyNpc(i,e)},mood:t=>this.world.setMood(t),bond:(t,e)=>this.addBond(t,e),flag:(t,e)=>{this.save.progress.flags[t]=e,this.persist()},toast:t=>this.ui.toast(Yt(t),3e3),ending:t=>this.chapterEnding(t),camSpot:async(t,e,i=1800)=>{this.rig.cutTo(new R(...t),new R(...e)),await new Promise(n=>window.setTimeout(n,i)),this.rig.follow()}}}applyNpc(t,e){if(e.visible===!1){t.char.group.visible=!1;return}if(e.visible&&(t.char.group.visible=!0),e.x!==void 0&&e.z!==void 0){const i=e.y??0;t.char.group.position.set(e.x,i,e.z),t.home.set(e.x,i,e.z)}e.emo&&t.char.setEmotion(e.emo),e.facePlayer?t.char.faceTowards(this.player.pos,1,40):t.char.group.rotation.y=Math.PI}framePartner(){const t=this.nearestNpc(9);if(!t)return;const e=this.player.pos.clone(),i=t.char.group.position.clone(),n=e.clone().add(i).multiplyScalar(.5),o=i.clone().sub(e).normalize(),r=new R(-o.z,0,o.x),a=n.clone().add(r.multiplyScalar(3.4)).add(new R(0,2,0)).sub(o.multiplyScalar(.6));this.rig.cutTo(a,n.clone().add(new R(0,1.3,0)))}async chapterEnding(t){this.freePointer(),this.endChaptersMark(t);const e=t>=ti.length-1;e&&(this.save.progress.finished=!0,this.unlock("the_end")),this.persist(),this.audio.startMusic("roof"),this.player.locked=!0,this.rig.follow();const i=await this.finalScreen(e?Yt({ru:"Конец первой арки",en:"End of the first arc"}):`${Q("ui.chapter_done")} · ${Yt(ti[t].title)}`,Yt(e?{ru:"На стенде восемь кадров. На самом большом — Чипс у парапета, за секунду до того, как он повернулся.",en:"Eight photos on the stand. The biggest one: Chips by the parapet, a second before he turned around."}:{ru:"Сохранено. Следующая глава уже открыта.",en:"Saved. The next chapter is unlocked."}),e?[{label:Yt({ru:"Свободная прогулка",en:"Free roam"}),value:"free"},{label:Q("ui.mainmenu"),value:"menu"}]:[{label:Q("ui.next_chapter"),value:"next"},{label:Yt({ru:"Свободная прогулка",en:"Free roam"}),value:"free"},{label:Q("ui.mainmenu"),value:"menu"}]);i==="next"?await this.startChapter(t+1):i==="free"?this.startFreeRoam():this.showMenu()}endChaptersMark(t){this.save.progress.flags[`ch${t+1}_done`]=!0,this.save.progress.chapter=Math.min(t+1,ti.length-1),this.endedChapters.add(t)}finalScreen(t,e,i){return new Promise(n=>{const o=document.createElement("div");o.className="screen",o.style.background="radial-gradient(120% 120% at 50% 10%, rgba(38,28,48,.92), rgba(4,7,14,.97))";const r=document.createElement("div");r.className="menu-wrap",r.innerHTML=`<div style="font-family:var(--font-story);font-size:clamp(26px,6vw,44px);letter-spacing:1px;line-height:1.15">${t}</div>
        <div style="margin:16px 0 26px;color:#c2d1e6;font-size:13.5px;line-height:1.7;font-family:var(--font-story)">${e}</div>`;const a=document.createElement("div");a.className="menu-list";for(const l of i){const c=document.createElement("button");c.className="btn "+(l.value==="next"?"pink":"ghost"),c.textContent=l.label,c.onclick=()=>{this.audio.click(),o.remove(),n(l.value)},a.appendChild(c)}r.appendChild(a),o.appendChild(r),document.getElementById("ui").appendChild(o),this.audio.chime(),window.setTimeout(()=>this.audio.cheer(),300)})}tick(t){this.input.update(),this.ui.update(t);const e=this.input.consumeLook(this.lookVec);if(this.mode==="menu"){this.menuAngle+=t*.06;const o=20;this.rig.camera.position.set(Math.sin(this.menuAngle)*o,6.2,10+Math.cos(this.menuAngle)*o*.55),this.rig.camera.lookAt(2,2.4,-13),this.world.update(t,this.rig.camera.position),this.animateNpcs(t),this.input.endFrame();return}if(this.paused){this.input.consume("menu")&&(this.paused=!1,this.ui.closeScreen()),this.input.endFrame();return}this.interactCooldown>0&&(this.interactCooldown-=t),this.input.consume("menu")&&(this.photo.active?(this.photo.exit(),this.syncLock()):this.togglePause()),this.input.consume("photo")&&this.togglePhoto(),this.rig.applyLook(e),this.input.dragging?document.body.classList.add("looking"):document.body.classList.remove("looking");const i=this.input.consumeZoom();if(i!==0&&(this.photo.active?this.rig.zoom(Math.min(4,Math.max(1,this.rig.photoZoom-i*.3))):this.rig.setTargetDistance(Math.min(7.2,Math.max(2.5,this.rig.targetDist+i*.5)))),this.input.pointerLockAllowed=!1,this.rig.minY=this.player.pos.y+.55,this.photo.active)(this.input.consume("interact")||this.input.consume("jump")||this.input.consume("shoot"))&&this.photo.capture(),this.photo.update(t,!0),this.player.character.update(t,!1,0);else{const o=this.input.consume("jump");this.player.update(t,this.input,this.rig.yaw,this.world.colliders,o),this.basket.active?this.basket.handleInput(t):!this.dialogue.active&&this.interactCooldown<=0&&this.input.consume("interact")&&this.interactTarget?.()}this.basket.update(t),this.animateNpcs(t),this.updateObjective(),this.updateInteractions(),this.updateNotesVisual(t),this.animateMarker(t);const n=this.player.pos.clone();if(this.photo.active){n.y+=1.62;const o=new R(Math.sin(this.player.yaw),0,Math.cos(this.player.yaw));n.addScaledVector(o,.12)}else n.y+=1.32;this.rig.update(t,n,this.player.moving),this.world.update(t,this.rig.camera.position),this.playSeconds+=t,this.saveTimer+=t,this.saveTimer>20&&(this.saveTimer=0,this.persist()),this.dialogue.active&&this.updateDialogueFraming(),this.input.endFrame()}updateDialogueFraming(){const t=this.nearestNpc(9);t&&(!this.partnerSet||this.partnerSet!==t.id)&&(this.partnerSet=t.id,this.framePartner())}animateNpcs(t){for(const e of this.npcs.values()){if(!e.char.group.visible)continue;const i=e.char.group.position.distanceTo(this.player.pos);i<4.5&&!this.dialogue.active&&this.basket.active===!1&&e.char.faceTowards(this.player.pos,t,3.2),e.char.lookAtPoint(i<9?this.player.pos:null),e.char.update(t,!1,0)}}updateObjective(){const t=this.objective;if(!t)return;const e=this.player.pos.x-t.pos.x,i=this.player.pos.z-t.pos.z,n=Math.abs(this.player.pos.y-t.pos.y);if(Math.hypot(e,i)<t.radius&&n<3.5){this.objective=null,this.marker.visible=!1,this.ui.setObjectiveSub("✓ "+Q("ui.done")),this.audio.petal();const o=t.resolve;window.setTimeout(o,220)}}animateMarker(t){if(!this.marker.visible)return;const e=performance.now()*.001;this.marker.children[0].rotation.z=e*.6;const i=this.marker.getObjectByName("gem");i.rotation.y=e*1.4,i.position.y=1.9+Math.sin(e*2)*.12;const n=1+Math.sin(e*2.4)*.06;this.marker.children[0].scale.setScalar(n),this.marker.children[2].rotation.y=e*.4}updateNotesVisual(t){const e=performance.now()*.001;for(const i of this.noteMeshes)i.mesh.visible&&(i.mesh.rotation.y=e*.7,i.mesh.position.y=(i.mesh.userData.baseY??(i.mesh.userData.baseY=i.mesh.position.y))+Math.sin(e*1.5+i.mesh.position.x)*.08)}onResize(){this.renderer.setSize(window.innerWidth,window.innerHeight),this.rig.resize(window.innerWidth/window.innerHeight),this.rig.camera.updateProjectionMatrix()}}const Dg={chips:{ru:"Чипс",en:"Chips"},mimi:{ru:"Мими",en:"Mimi"},van:{ru:"Ван",en:"Van"},noah:{ru:"Ноа",en:"Noah"},dawn:{ru:"Дон",en:"Dawn"}};function Ng(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}function Ql(s){const t=document.getElementById("boot");if(!t){gs(s);return}t.innerHTML=`<div class="boot-inner"><div class="boot-logo"><span class="b1">REBOUND</span><span class="b2">of the heart</span></div>
    <div class="boot-status" style="margin-top:18px;font-size:13px;line-height:1.6;color:#ffb3c8">${s}</div></div>`}let hr=!1;function gs(s){const t=s instanceof Error?`${s.message}
${s.stack??""}`:String(s);if(console.error("[rebound]",t),hr)return;hr=!0;const e=document.createElement("div");e.id="crash-panel",e.style.cssText="position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483600;max-height:42vh;overflow:auto;padding:14px 16px;border-radius:14px;background:rgba(18,6,12,.94);border:1px solid rgba(255,120,150,.45);color:#ffd6e0;font:12px/1.5 ui-monospace,SFMono-Regular,monospace;box-shadow:0 18px 50px rgba(0,0,0,.6)";const i=document.createElement("div");i.textContent="⚠ "+Q("ui.crash_title"),i.style.cssText="font:700 13px/1.4 system-ui,sans-serif;color:#ff9ab5;margin-bottom:6px";const n=document.createElement("pre");n.textContent=t.slice(0,1200),n.style.cssText="margin:0;white-space:pre-wrap;word-break:break-word";const o=document.createElement("div");o.style.cssText="display:flex;gap:8px;margin-top:10px";const r=document.createElement("button");r.textContent=Q("ui.crash_reload"),r.style.cssText="padding:7px 12px;border-radius:9px;border:0;background:#ff7c9c;color:#26070f;font:700 12px system-ui;cursor:pointer",r.onclick=()=>location.reload();const a=document.createElement("button");a.textContent=Q("ui.cancel"),a.style.cssText="padding:7px 12px;border-radius:9px;border:1px solid rgba(255,255,255,.25);background:transparent;color:#ffd6e0;font:600 12px system-ui;cursor:pointer",a.onclick=()=>{e.remove(),hr=!1},o.append(r,a),e.append(i,n,o),document.body.appendChild(e)}window.__showGameError=gs;window.addEventListener("error",s=>gs(s.error??s.message));window.addEventListener("unhandledrejection",s=>gs(s.reason));function Ug(){document.addEventListener("gesturestart",t=>t.preventDefault()),document.addEventListener("dblclick",t=>t.preventDefault(),{passive:!1}),document.addEventListener("contextmenu",t=>{const e=t.target;e.tagName!=="INPUT"&&e.tagName!=="TEXTAREA"&&t.preventDefault()});const s=()=>window.focus();window.addEventListener("pointerdown",s),window.addEventListener("keydown",s)}async function Fg(){try{const s="rebound.build",t=localStorage.getItem(s);if(localStorage.setItem(s,Qs),!t||t===Qs||sessionStorage.getItem("rebound.healed")===Qs)return;sessionStorage.setItem("rebound.healed",Qs);const e=await navigator.serviceWorker?.getRegistrations?.()??[];if(await Promise.all(e.map(i=>i.unregister())),"caches"in window){const i=await caches.keys();await Promise.all(i.map(n=>caches.delete(n)))}console.info("[rebound] build changed, reloading without stale caches"),location.reload()}catch{}}async function Og(){if("serviceWorker"in navigator&&!(location.protocol!=="https:"&&location.hostname!=="localhost"&&location.hostname!=="127.0.0.1"))try{const s=await navigator.serviceWorker.register("./sw.js",{scope:"./"});s.addEventListener("updatefound",()=>{const t=s.installing;t?.addEventListener("statechange",()=>{t.state==="activated"&&navigator.serviceWorker.controller&&console.info("[rebound] new build available — reload to play it")})})}catch{}}async function kg(){if(Ug(),await Fg(),Og(),!Ng()){Ql(Q("ui.error_webgl"));return}try{const s=new Ig;window.__game=s;const t=()=>{s.audio.init(),window.removeEventListener("pointerdown",t),window.removeEventListener("keydown",t)};window.addEventListener("pointerdown",t),window.addEventListener("keydown",t),await s.boot(),document.documentElement.lang=Jc()}catch(s){gs(s),Ql("Не удалось запустить игру. Обнови страницу. / Failed to start. Please reload.")}}kg();
