(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=e(n);fetch(n.href,r)}})();const Ua="187",Lc=0,po=1,Ic=2,Bs=1,El=2,qn=3,rn=0,Be=1,$e=2,An=0,$n=1,mo=2,go=3,_o=4,Dc=5,Tn=100,Nc=101,Uc=102,Fc=103,Oc=104,kc=200,Bc=201,zc=202,Gc=203,Tl=204,Al=205,Hc=206,Vc=207,Wc=208,Xc=209,qc=210,Yc=211,$c=212,Kc=213,Zc=214,qr=0,Yr=1,$r=2,Qn=3,Kr=4,Zr=5,Jr=6,Qr=7,Rl=0,Jc=1,Qc=2,Ii=0,Cl=1,Pl=2,Ll=3,Fa=4,Il=5,Dl=6,Nl=7,Ul=300,Ln=301,jn=302,pr=303,mr=304,an=1e3,Li=1001,jr=1002,ye=1003,jc=1004,ls=1005,Ke=1006,gr=1007,Vi=1008,je=1009,Fl=1010,Ol=1011,ts=1012,Oa=1013,yi=1014,xi=1015,bi=1016,ka=1017,Ba=1018,In=1020,kl=35902,Bl=35899,zl=1021,Gl=1022,vi=1023,Xi=1026,Wi=1027,za=1028,Ga=1029,on=1030,Ha=1031,Va=1033,zs=33776,Gs=33777,Hs=33778,Vs=33779,ta=35840,ea=35841,ia=35842,na=35843,sa=36196,ra=37492,aa=37496,oa=37488,la=37489,Ys=37490,ca=37491,ha=37808,ua=37809,da=37810,fa=37811,pa=37812,ma=37813,ga=37814,_a=37815,xa=37816,va=37817,Ma=37818,Sa=37819,ya=37820,ba=37821,wa=36492,Ea=36494,Ta=36495,Aa=36283,Ra=36284,$s=36285,Ca=36286,th=3200,Ks=0,eh=1,Pi="",Le="srgb",Zs="srgb-linear",Js="linear",re="srgb",_r=7680,ih=519,nh=512,sh=513,rh=514,Hl=515,ah=516,oh=517,Vl=518,Wl=519,Xl=35044,xo="300 es",di=2e3,es=2001;function lh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Qs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ch(){const s=Qs("canvas");return s.style.display="block",s}const vo={};function js(...s){const t="THREE."+s.shift();console.log(t,...s)}function ql(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Dt(...s){s=ql(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Qt(...s){s=ql(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Ws(...s){const t=s.join(" ");t in vo||(vo[t]=!0,Dt(...s))}function hh(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const uh={[qr]:qr,[$r]:Jr,[Kr]:Kr,[Qn]:Zr,[Yr]:Yr,[Jr]:$r,[Qr]:Qr,[Zr]:Qn};class ln{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xr=Math.PI/180,Pa=180/Math.PI;function cn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Oe[s&255]+Oe[s>>8&255]+Oe[s>>16&255]+Oe[s>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]).toLowerCase()}function Kt(s,t,e){return Math.max(t,Math.min(e,s))}function dh(s,t){return(s%t+t)%t}function vr(s,t,e){return(1-e)*s+e*t}function fh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function sr(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yl(s,t){if(t.constructor===Float32Array)return s;const e=sr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function $l(s,t){if(t.constructor===Float32Array)return s;const e=sr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const Qa=class Qa{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Qa.prototype.isVector2=!0;let Ct=Qa;class Un{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],u=i[n+2],f=i[n+3],h=r[a+0],m=r[a+1],g=r[a+2],x=r[a+3];if(f!==x||l!==h||c!==m||u!==g){let d=l*h+c*m+u*g+f*x;d<0&&(h=-h,m=-m,g=-g,x=-x,d=-d);let p=1-o;if(d<.9995){const v=Math.acos(d),E=Math.sin(v);p=Math.sin(p*v)/E,o=Math.sin(o*v)/E,l=l*p+h*o,c=c*p+m*o,u=u*p+g*o,f=f*p+x*o}else{l=l*p+h*o,c=c*p+m*o,u=u*p+g*o,f=f*p+x*o;const v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,r,a){const o=i[n],l=i[n+1],c=i[n+2],u=i[n+3],f=r[a],h=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+u*f+l*m-c*h,t[e+1]=l*g+u*h+c*f-o*m,t[e+2]=c*g+u*m+o*h-l*f,t[e+3]=u*g-o*f-l*h-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(n/2),f=o(r/2),h=l(i/2),m=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*m*g,this._y=c*m*f-h*u*g,this._z=c*u*g+h*m*f,this._w=c*u*f-h*m*g;break;case"YXZ":this._x=h*u*f+c*m*g,this._y=c*m*f-h*u*g,this._z=c*u*g-h*m*f,this._w=c*u*f+h*m*g;break;case"ZXY":this._x=h*u*f-c*m*g,this._y=c*m*f+h*u*g,this._z=c*u*g+h*m*f,this._w=c*u*f-h*m*g;break;case"ZYX":this._x=h*u*f-c*m*g,this._y=c*m*f+h*u*g,this._z=c*u*g-h*m*f,this._w=c*u*f+h*m*g;break;case"YZX":this._x=h*u*f+c*m*g,this._y=c*m*f+h*u*g,this._z=c*u*g-h*m*f,this._w=c*u*f-h*m*g;break;case"XZY":this._x=h*u*f-c*m*g,this._y=c*m*f-h*u*g,this._z=c*u*g+h*m*f,this._w=c*u*f+h*m*g;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=i+o+f;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-n)*m}else if(i>o&&i>f){const m=2*Math.sqrt(1+i-o-f);this._w=(u-l)/m,this._x=.25*m,this._y=(n+a)/m,this._z=(r+c)/m}else if(o>f){const m=2*Math.sqrt(1+o-i-f);this._w=(r-c)/m,this._x=(n+a)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+f-i-o);this._w=(a-n)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+n*c-r*l,this._y=n*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-n*o,this._w=a*u-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ja=class ja{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),u=2*(o*e-r*n),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=n+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Mr.copy(this).projectOnVector(t),this.sub(Mr)}reflect(t){return this.sub(Mr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ja.prototype.isVector3=!0;let C=ja;const Mr=new C,Mo=new Un,to=class to{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=n,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],m=i[5],g=i[8],x=n[0],d=n[3],p=n[6],v=n[1],E=n[4],b=n[7],T=n[2],w=n[5],_=n[8];return r[0]=a*x+o*v+l*T,r[3]=a*d+o*E+l*w,r[6]=a*p+o*b+l*_,r[1]=c*x+u*v+f*T,r[4]=c*d+u*E+f*w,r[7]=c*p+u*b+f*_,r[2]=h*x+m*v+g*T,r[5]=h*d+m*E+g*w,r[8]=h*p+m*b+g*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+n*r*c-n*a*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,m=c*r-a*l,g=e*f+i*h+n*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=f*x,t[1]=(n*c-u*i)*x,t[2]=(o*i-n*a)*x,t[3]=h*x,t[4]=(u*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=m*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ws("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sr.makeScale(t,e)),this}rotate(t){return Ws("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sr.makeRotation(-t)),this}translate(t,e){return Ws("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};to.prototype.isMatrix3=!0;let Ut=to;const Sr=new Ut,So=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yo=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ph(){const s={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===re&&(n.r=Di(n.r),n.g=Di(n.g),n.b=Di(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===re&&(n.r=Rn(n.r),n.g=Rn(n.g),n.b=Rn(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Pi?Js:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Zs]:{primaries:t,whitePoint:i,transfer:Js,toXYZ:So,fromXYZ:yo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:i,transfer:re,toXYZ:So,fromXYZ:yo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),s}const $t=ph();function Di(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Rn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let hn;class mh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{hn===void 0&&(hn=Qs("canvas")),hn.width=t.width,hn.height=t.height;const n=hn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=hn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qs("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Di(e[i]/255)*255):e[i]=Di(e[i]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gh=0;class Wa{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=cn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(yr(n[a].image)):r.push(yr(n[a]))}else r=yr(n);i.url=r}return e||(t.images[this.uuid]=i),i}}function yr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?mh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}let _h=0;const br=new C;class ze extends ln{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,i=Li,n=Li,r=Ke,a=Vi,o=vi,l=je,c=ze.DEFAULT_ANISOTROPY,u=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_h++}),this.uuid=cn(),this.name="",this.source=new Wa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(br).x}get height(){return this.source.getSize(br).y}get depth(){return this.source.getSize(br).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ul)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case an:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case jr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case an:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case jr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Ul;ze.DEFAULT_ANISOTROPY=1;const eo=class eo{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r;const l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],m=l[5],g=l[9],x=l[2],d=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(g+d)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(c+1)/2,b=(m+1)/2,T=(p+1)/2,w=(u+h)/4,_=(f+x)/4,y=(g+d)/4;return E>b&&E>T?E<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(E),n=w/i,r=_/i):b>T?b<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(b),i=w/n,r=y/n):T<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(T),i=_/r,n=y/r),this.set(i,n,r,e),this}let v=Math.sqrt((d-g)*(d-g)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(d-g)/v,this.y=(f-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};eo.prototype.isVector4=!0;let ge=eo;class xh extends ln{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];const n=i.count;for(let r=0;r<n;r++)this.textures[r]=new ze({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new Wa(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mi extends xh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Kl extends ze{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ye,this.minFilter=ye,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class vh extends ze{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ye,this.minFilter=ye,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const nr=class nr{constructor(t,e,i,n,r,a,o,l,c,u,f,h,m,g,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,u,f,h,m,g,x,d)}set(t,e,i,n,r,a,o,l,c,u,f,h,m,g,x,d){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=m,p[7]=g,p[11]=x,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nr().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,n=1/un.setFromMatrixColumn(t,0).length(),r=1/un.setFromMatrixColumn(t,1).length(),a=1/un.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const h=a*u,m=a*f,g=o*u,x=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=m+g*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){const h=l*u,m=l*f,g=c*u,x=c*f;e[0]=h+x*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=m*o-g,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){const h=l*u,m=l*f,g=c*u,x=c*f;e[0]=h-x*o,e[4]=-a*f,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*u,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const h=a*u,m=a*f,g=o*u,x=o*f;e[0]=l*u,e[4]=g*c-m,e[8]=h*c+x,e[1]=l*f,e[5]=x*c+h,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const h=a*l,m=a*c,g=o*l,x=o*c;e[0]=l*u,e[4]=x-h*f,e[8]=g*f+m,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*f+g,e[10]=h-x*f}else if(t.order==="XZY"){const h=a*l,m=a*c,g=o*l,x=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+x,e[5]=a*u,e[9]=m*f-g,e[2]=g*f-m,e[6]=o*u,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mh,t,Sh)}lookAt(t,e,i){const n=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Oi.crossVectors(i,Ze),Oi.lengthSq()===0&&(Math.abs(i.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Oi.crossVectors(i,Ze)),Oi.normalize(),cs.crossVectors(Ze,Oi),n[0]=Oi.x,n[4]=cs.x,n[8]=Ze.x,n[1]=Oi.y,n[5]=cs.y,n[9]=Ze.y,n[2]=Oi.z,n[6]=cs.z,n[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],m=i[13],g=i[2],x=i[6],d=i[10],p=i[14],v=i[3],E=i[7],b=i[11],T=i[15],w=n[0],_=n[4],y=n[8],L=n[12],R=n[1],N=n[5],U=n[9],G=n[13],I=n[2],H=n[6],$=n[10],B=n[14],it=n[3],X=n[7],tt=n[11],et=n[15];return r[0]=a*w+o*R+l*I+c*it,r[4]=a*_+o*N+l*H+c*X,r[8]=a*y+o*U+l*$+c*tt,r[12]=a*L+o*G+l*B+c*et,r[1]=u*w+f*R+h*I+m*it,r[5]=u*_+f*N+h*H+m*X,r[9]=u*y+f*U+h*$+m*tt,r[13]=u*L+f*G+h*B+m*et,r[2]=g*w+x*R+d*I+p*it,r[6]=g*_+x*N+d*H+p*X,r[10]=g*y+x*U+d*$+p*tt,r[14]=g*L+x*G+d*B+p*et,r[3]=v*w+E*R+b*I+T*it,r[7]=v*_+E*N+b*H+T*X,r[11]=v*y+E*U+b*$+T*tt,r[15]=v*L+E*G+b*B+T*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],m=t[14],g=t[3],x=t[7],d=t[11],p=t[15],v=l*m-c*h,E=o*m-c*f,b=o*h-l*f,T=a*m-c*u,w=a*h-l*u,_=a*f-o*u;return e*(x*v-d*E+p*b)-i*(g*v-d*T+p*w)+n*(g*E-x*T+p*_)-r*(g*b-x*w+d*_)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+n*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],m=t[11],g=t[12],x=t[13],d=t[14],p=t[15],v=e*o-i*a,E=e*l-n*a,b=e*c-r*a,T=i*l-n*o,w=i*c-r*o,_=n*c-r*l,y=u*x-f*g,L=u*d-h*g,R=u*p-m*g,N=f*d-h*x,U=f*p-m*x,G=h*p-m*d,I=v*G-E*U+b*N+T*R-w*L+_*y;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/I;return t[0]=(o*G-l*U+c*N)*H,t[1]=(n*U-i*G-r*N)*H,t[2]=(x*_-d*w+p*T)*H,t[3]=(h*w-f*_-m*T)*H,t[4]=(l*R-a*G-c*L)*H,t[5]=(e*G-n*R+r*L)*H,t[6]=(d*b-g*_-p*E)*H,t[7]=(u*_-h*b+m*E)*H,t[8]=(a*U-o*R+c*y)*H,t[9]=(i*R-e*U-r*y)*H,t[10]=(g*w-x*b+p*v)*H,t[11]=(f*b-u*w-m*v)*H,t[12]=(o*L-a*N-l*y)*H,t[13]=(e*N-i*L+n*y)*H,t[14]=(x*E-g*T-d*v)*H,t[15]=(u*T-f*E+h*v)*H,this}scale(t){const e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,u*o+i,u*l-n*a,0,c*l-n*o,u*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,m=r*u,g=r*f,x=a*u,d=a*f,p=o*f,v=l*c,E=l*u,b=l*f,T=i.x,w=i.y,_=i.z;return n[0]=(1-(x+p))*T,n[1]=(m+b)*T,n[2]=(g-E)*T,n[3]=0,n[4]=(m-b)*w,n[5]=(1-(h+p))*w,n[6]=(d+v)*w,n[7]=0,n[8]=(g+E)*_,n[9]=(d-v)*_,n[10]=(1-(h+x))*_,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=un.set(n[0],n[1],n[2]).length();const o=un.set(n[4],n[5],n[6]).length(),l=un.set(n[8],n[9],n[10]).length();r<0&&(a=-a),li.copy(this);const c=1/a,u=1/o,f=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=u,li.elements[5]*=u,li.elements[6]*=u,li.elements[8]*=f,li.elements[9]*=f,li.elements[10]*=f,e.setFromRotationMatrix(li),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=di,l=!1){const c=this.elements,u=2*r/(e-t),f=2*r/(i-n),h=(e+t)/(e-t),m=(i+n)/(i-n);let g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===di)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===es)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=di,l=!1){const c=this.elements,u=2/(e-t),f=2/(i-n),h=-(e+t)/(e-t),m=-(i+n)/(i-n);let g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===di)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===es)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};nr.prototype.isMatrix4=!0;let he=nr;const un=new C,li=new he,Mh=new C(0,0,0),Sh=new C(1,1,1),Oi=new C,cs=new C,Ze=new C,bo=new he,wo=new Un;class qi{constructor(t=0,e=0,i=0,n=qi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],u=n[9],f=n[2],h=n[6],m=n[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return bo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bo,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wo.setFromEuler(this),this.setFromQuaternion(wo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qi.DEFAULT_ORDER="XYZ";class Xa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let yh=0;const Eo=new C,dn=new Un,Ei=new he,hs=new C,kn=new C,bh=new C,wh=new Un,To=new C(1,0,0),Ao=new C(0,1,0),Ro=new C(0,0,1),Co={type:"added"},Eh={type:"removed"},fn={type:"childadded",child:null},wr={type:"childremoved",child:null};class be extends ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=be.DEFAULT_UP.clone();const t=new C,e=new qi,i=new Un,n=new C(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new he},normalMatrix:{value:new Ut}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return dn.setFromAxisAngle(t,e),this.quaternion.multiply(dn),this}rotateOnWorldAxis(t,e){return dn.setFromAxisAngle(t,e),this.quaternion.premultiply(dn),this}rotateX(t){return this.rotateOnAxis(To,t)}rotateY(t){return this.rotateOnAxis(Ao,t)}rotateZ(t){return this.rotateOnAxis(Ro,t)}translateOnAxis(t,e){return Eo.copy(t).applyQuaternion(this.quaternion),this.position.add(Eo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(To,t)}translateY(t){return this.translateOnAxis(Ao,t)}translateZ(t){return this.translateOnAxis(Ro,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?hs.copy(t):hs.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),kn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(kn,hs,this.up):Ei.lookAt(hs,kn,this.up),this.quaternion.setFromRotationMatrix(Ei),n&&(Ei.extractRotation(n.matrixWorld),dn.setFromRotationMatrix(Ei),this.quaternion.premultiply(dn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Co),fn.child=t,this.dispatchEvent(fn),fn.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Eh),wr.child=t,this.dispatchEvent(wr),wr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Co),fn.child=t,this.dispatchEvent(fn),fn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kn,t,bh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kn,wh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}be.DEFAULT_UP=new C(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class fe extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Th={type:"move"};class Er{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const d=e.getJointPose(x,i),p=this._getHandJoint(c,x);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),m=.02,g=.005;c.inputState.pinching&&h>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Th)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new fe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Zl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},us={h:0,s:0,l:0};function Tr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ft{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=$t.workingColorSpace){return this.r=t,this.g=e,this.b=i,$t.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=$t.workingColorSpace){if(t=dh(t,1),e=Kt(e,0,1),i=Kt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Tr(a,r,t+1/3),this.g=Tr(a,r,t),this.b=Tr(a,r,t-1/3)}return $t.colorSpaceToWorking(this,n),this}setStyle(t,e=Le){function i(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){const i=Zl[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=Rn(t.r),this.g=Rn(t.g),this.b=Rn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return $t.workingToColorSpace(ke.copy(this),t),Math.round(Kt(ke.r*255,0,255))*65536+Math.round(Kt(ke.g*255,0,255))*256+Math.round(Kt(ke.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(ke.copy(this),e);const i=ke.r,n=ke.g,r=ke.b,a=Math.max(i,n,r),o=Math.min(i,n,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(n-r)/f+(n<r?6:0);break;case n:l=(r-i)/f+2;break;case r:l=(i-n)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=Le){$t.workingToColorSpace(ke.copy(this),t);const e=ke.r,i=ke.g,n=ke.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(ki),this.setHSL(ki.h+t,ki.s+e,ki.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ki),t.getHSL(us);const i=vr(ki.h,us.h,e),n=vr(ki.s,us.s,e),r=vr(ki.l,us.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ke=new Ft;Ft.NAMES=Zl;class qa{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=i}clone(){return new qa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ah extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ci=new C,Ti=new C,Ar=new C,Ai=new C,pn=new C,mn=new C,Po=new C,Rr=new C,Cr=new C,Pr=new C,Lr=new ge,Ir=new ge,Dr=new ge;class ai{constructor(t=new C,e=new C,i=new C){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ci.subVectors(t,e),n.cross(ci);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){ci.subVectors(n,e),Ti.subVectors(i,e),Ar.subVectors(t,e);const a=ci.dot(ci),o=ci.dot(Ti),l=ci.dot(Ar),c=Ti.dot(Ti),u=Ti.dot(Ar),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const h=1/f,m=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(a,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Lr.setScalar(0),Ir.setScalar(0),Dr.setScalar(0),Lr.fromBufferAttribute(t,e),Ir.fromBufferAttribute(t,i),Dr.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Lr,r.x),a.addScaledVector(Ir,r.y),a.addScaledVector(Dr,r.z),a}static isFrontFacing(t,e,i,n){return ci.subVectors(i,e),Ti.subVectors(t,e),ci.cross(Ti).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ci.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ai.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ai.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return ai.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return ai.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ai.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,r=this.c;let a,o;pn.subVectors(n,i),mn.subVectors(r,i),Rr.subVectors(t,i);const l=pn.dot(Rr),c=mn.dot(Rr);if(l<=0&&c<=0)return e.copy(i);Cr.subVectors(t,n);const u=pn.dot(Cr),f=mn.dot(Cr);if(u>=0&&f<=u)return e.copy(n);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(pn,a);Pr.subVectors(t,r);const m=pn.dot(Pr),g=mn.dot(Pr);if(g>=0&&m<=g)return e.copy(r);const x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(mn,o);const d=u*g-m*f;if(d<=0&&f-u>=0&&m-g>=0)return Po.subVectors(r,n),o=(f-u)/(f-u+(m-g)),e.copy(n).addScaledVector(Po,o);const p=1/(d+x+h);return a=x*p,o=h*p,e.copy(i).addScaledVector(pn,a).addScaledVector(mn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ss{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ds.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ds.copy(i.boundingBox)),ds.applyMatrix4(t.matrixWorld),this.union(ds)}const n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bn),fs.subVectors(this.max,Bn),gn.subVectors(t.a,Bn),_n.subVectors(t.b,Bn),xn.subVectors(t.c,Bn),Bi.subVectors(_n,gn),zi.subVectors(xn,_n),Qi.subVectors(gn,xn);let e=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-Qi.z,Qi.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,Qi.z,0,-Qi.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-Qi.y,Qi.x,0];return!Nr(e,gn,_n,xn,fs)||(e=[1,0,0,0,1,0,0,0,1],!Nr(e,gn,_n,xn,fs))?!1:(ps.crossVectors(Bi,zi),e=[ps.x,ps.y,ps.z],Nr(e,gn,_n,xn,fs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ri=[new C,new C,new C,new C,new C,new C,new C,new C],hi=new C,ds=new ss,gn=new C,_n=new C,xn=new C,Bi=new C,zi=new C,Qi=new C,Bn=new C,fs=new C,ps=new C,ji=new C;function Nr(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){ji.fromArray(s,r);const o=n.x*Math.abs(ji.x)+n.y*Math.abs(ji.y)+n.z*Math.abs(ji.z),l=t.dot(ji),c=e.dot(ji),u=i.dot(ji);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const ve=new C,ms=new Ct;let Rh=0;class Si extends ln{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Xl,this.updateRanges=[],this.gpuType=xi,this.version=0,this._normalizationScale=t!==void 0?sr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ms.fromBufferAttribute(this,e),ms.applyMatrix3(t),this.setXY(e,ms.x,ms.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yl(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):$l(t,this.array)}}class Jl extends Si{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Ql extends Si{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ie extends Si{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Ch=new ss,zn=new C,Ur=new C;class rr{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Ch.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zn.subVectors(t,this.center);const e=zn.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(zn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ur.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zn.copy(t.center).add(Ur)),this.expandByPoint(zn.copy(t.center).sub(Ur))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Ph=0;const si=new he,Fr=new be,vn=new C,Je=new ss,Gn=new ss,Ce=new C;class Ne extends ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lh(t)?Ql:Jl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ut().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,i){return si.makeTranslation(t,e,i),this.applyMatrix4(si),this}scale(t,e,i){return si.makeScale(t,e,i),this.applyMatrix4(si),this}lookAt(t){return Fr.lookAt(t),Fr.updateMatrix(),this.applyMatrix4(Fr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vn).negate(),this.translate(vn.x,vn.y,vn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,r=t.length;n<r;n++){const a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const r=e[i];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const i=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Gn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ce.addVectors(Je.min,Gn.min),Je.expandByPoint(Ce),Ce.addVectors(Je.max,Gn.max),Je.expandByPoint(Ce)):(Je.expandByPoint(Gn.min),Je.expandByPoint(Gn.max))}Je.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Ce.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ce));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ce.fromBufferAttribute(o,c),l&&(vn.fromBufferAttribute(t,c),Ce.add(vn)),n=Math.max(n,i.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Si(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new C,l[L]=new C;const u=new C,f=new C,h=new C,m=new Ct,g=new Ct,x=new Ct,d=new C,p=new C;function v(L,R,N){c[L]=c[R]=c[N]=1,u.fromBufferAttribute(i,L),f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,N),m.fromBufferAttribute(r,L),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,N),f.sub(u),h.sub(u),g.sub(m),x.sub(m);const U=1/(g.x*x.y-x.x*g.y);isFinite(U)&&(d.copy(f).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(U),p.copy(h).multiplyScalar(g.x).addScaledVector(f,-x.x).multiplyScalar(U),o[L].add(d),o[R].add(d),o[N].add(d),l[L].add(p),l[R].add(p),l[N].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,R=E.length;L<R;++L){const N=E[L],U=N.start,G=N.count;for(let I=U,H=U+G;I<H;I+=3)v(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const b=new C,T=new C,w=new C,_=new C;function y(L){w.fromBufferAttribute(n,L),_.copy(w);const R=o[L];b.copy(R),b.sub(w.multiplyScalar(w.dot(R))).normalize(),T.crossVectors(_,R);const U=T.dot(l[L])<0?-1:1;a.setXYZW(L,b.x,b.y,b.z,U)}for(let L=0,R=i.count;L<R;++L)c[L]&&y(L);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Si(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);const n=new C,r=new C,a=new C,o=new C,l=new C,c=new C,u=new C,f=new C;if(t)for(let h=0,m=t.count;h<m;h+=3){const g=t.getX(h+0),x=t.getX(h+1),d=t.getX(h+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,d),u.subVectors(a,r),f.subVectors(n,r),u.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,d),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let h=0,m=e.count;h<m;h+=3)n.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(n,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u);let m=0,g=0;for(let x=0,d=l.length;x<d;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*u;for(let p=0;p<u;p++)h[g++]=c[m++]}return new Si(h,u,f)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ne,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){const h=c[u],m=t(h,i);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const m=c[f];u.push(m.toJSON(t.data))}u.length>0&&(n[l]=u,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const c in n){const u=n[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],f=r[c];for(let h=0,m=f.length;h<m;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Lh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xl,this.updateRanges=[],this.version=0,this.uuid=cn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Lo(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Lo(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Lo(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=cn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const He=new C;class tr{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?sr(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){js("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Si(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new tr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){js("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yl(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):$l(t,this.data.array)}}const Or=new C,Ih=new C,Dh=new Ut;class Hi{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Or.subVectors(i,e).cross(Ih.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const n=t.delta(Or),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Dh.getNormalMatrix(t),n=this.coplanarPoint(Or).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Nh=0;class $i extends ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=cn(),this.name="",this.type="Material",this.blending=$n,this.side=rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tl,this.blendDst=Al,this.blendEquation=Tn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Qn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_r,this.stencilZFail=_r,this.stencilZPass=_r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Hi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ct().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class jl extends $i{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Mn;const Hn=new C,Sn=new C,yn=new C,bn=new Ct,Vn=new Ct,tc=new he,gs=new C,Wn=new C,_s=new C,Io=new Ct,kr=new Ct,Do=new Ct;class Uh extends be{constructor(t=new jl){if(super(),this.isSprite=!0,this.type="Sprite",Mn===void 0){Mn=new Ne;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Lh(e,5);Mn.setIndex([0,1,2,0,2,3]),Mn.setAttribute("position",new tr(i,3,0,!1)),Mn.setAttribute("uv",new tr(i,2,3,!1))}this.geometry=Mn,this.material=t,this.center=new Ct(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sn.setFromMatrixScale(this.matrixWorld),tc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),yn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sn.multiplyScalar(-yn.z);const i=this.material.rotation;let n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));const a=this.center;xs(gs.set(-.5,-.5,0),yn,a,Sn,n,r),xs(Wn.set(.5,-.5,0),yn,a,Sn,n,r),xs(_s.set(.5,.5,0),yn,a,Sn,n,r),Io.set(0,0),kr.set(1,0),Do.set(1,1);let o=t.ray.intersectTriangle(gs,Wn,_s,!1,Hn);if(o===null&&(xs(Wn.set(-.5,.5,0),yn,a,Sn,n,r),kr.set(0,1),o=t.ray.intersectTriangle(gs,_s,Wn,!1,Hn),o===null))return;const l=t.ray.origin.distanceTo(Hn);l<t.near||l>t.far||e.push({distance:l,point:Hn.clone(),uv:ai.getInterpolation(Hn,gs,Wn,_s,Io,kr,Do,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function xs(s,t,e,i,n,r){bn.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(Vn.x=r*bn.x-n*bn.y,Vn.y=n*bn.x+r*bn.y):Vn.copy(bn),s.copy(t),s.x+=Vn.x,s.y+=Vn.y,s.applyMatrix4(tc)}const Ci=new C,Br=new C,vs=new C,Ms=new C;class Ya{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Br.copy(t).add(e).multiplyScalar(.5),vs.copy(e).sub(t).normalize(),Ms.copy(this.origin).sub(Br);const r=t.distanceTo(e)*.5,a=-this.direction.dot(vs),o=Ms.dot(this.direction),l=-Ms.dot(vs),c=Ms.lengthSq(),u=Math.abs(1-a*a);let f,h,m,g;if(u>0)if(f=a*l-o,h=a*o-l,g=r*u,f>=0)if(h>=-g)if(h<=g){const x=1/u;f*=x,h*=x,m=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),m=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),m=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),m=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(Br).addScaledVector(vs,h),m}intersectSphere(t,e){if(t.radius<0)return null;Ci.subVectors(t.center,this.origin);const i=Ci.dot(this.direction),n=Ci.dot(Ci)-i*i,r=t.radius*t.radius;if(n>r)return null;const a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,n=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,n=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,i,n,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,m=t.z-a.z,g=e.x-a.x,x=e.y-a.y,d=e.z-a.z,p=i.x-a.x,v=i.y-a.y,E=i.z-a.z,b=Math.abs(l),T=Math.abs(c),w=Math.abs(u);let _,y,L,R,N,U,G,I,H,$,B,it;if(b>=T&&b>=w?(L=l,U=f,H=g,it=p,l>=0?(_=c,y=u,R=h,N=m,G=x,I=d,$=v,B=E):(_=u,y=c,R=m,N=h,G=d,I=x,$=E,B=v)):T>=w?(L=c,U=h,H=x,it=v,c>=0?(_=u,y=l,R=m,N=f,G=d,I=g,$=E,B=p):(_=l,y=u,R=f,N=m,G=g,I=d,$=p,B=E)):(L=u,U=m,H=d,it=E,u>=0?(_=l,y=c,R=f,N=h,G=g,I=x,$=p,B=v):(_=c,y=l,R=h,N=f,G=x,I=g,$=v,B=p)),L===0)return null;const X=_/L,tt=y/L,et=1/L,wt=R-X*U,Ot=N-tt*U,Z=G-X*H,gt=I-tt*H,St=$-X*it,Pt=B-tt*it,_t=St*gt-Pt*Z,zt=wt*Pt-Ot*St,_e=Z*Ot-gt*wt;if(n){if(_t<0||zt<0||_e<0)return null}else if((_t<0||zt<0||_e<0)&&(_t>0||zt>0||_e>0))return null;const It=_t+zt+_e;if(It===0)return null;const ne=et*(_t*U+zt*H+_e*it);return(It>0?ne<0:ne>0)?null:this.at(ne/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class te extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const No=new he,tn=new Ya,Ss=new rr,Uo=new C,ys=new C,bs=new C,ws=new C,zr=new C,Es=new C,Fo=new C,Ts=new C;class vt extends be{constructor(t=new Ne,e=new te){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(r&&o){Es.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],f=r[l];u!==0&&(zr.fromBufferAttribute(f,t),a?Es.addScaledVector(zr,u):Es.addScaledVector(zr.sub(e),u))}e.add(Es)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ss.copy(i.boundingSphere),Ss.applyMatrix4(r),tn.copy(t.ray).recast(t.near),!(Ss.containsPoint(tn.origin)===!1&&(tn.intersectSphere(Ss,Uo)===null||tn.origin.distanceToSquared(Uo)>(t.far-t.near)**2))&&(No.copy(r).invert(),tn.copy(t.ray).applyMatrix4(No),!(i.boundingBox!==null&&tn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,tn)))}_computeIntersections(t,e,i){let n;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){const d=h[g],p=a[d.materialIndex],v=Math.max(d.start,m.start),E=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let b=v,T=E;b<T;b+=3){const w=o.getX(b),_=o.getX(b+1),y=o.getX(b+2);n=As(this,p,t,i,c,u,f,w,_,y),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=d.materialIndex,e.push(n))}}else{const g=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let d=g,p=x;d<p;d+=3){const v=o.getX(d),E=o.getX(d+1),b=o.getX(d+2);n=As(this,a,t,i,c,u,f,v,E,b),n&&(n.faceIndex=Math.floor(d/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){const d=h[g],p=a[d.materialIndex],v=Math.max(d.start,m.start),E=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let b=v,T=E;b<T;b+=3){const w=b,_=b+1,y=b+2;n=As(this,p,t,i,c,u,f,w,_,y),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=d.materialIndex,e.push(n))}}else{const g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let d=g,p=x;d<p;d+=3){const v=d,E=d+1,b=d+2;n=As(this,a,t,i,c,u,f,v,E,b),n&&(n.faceIndex=Math.floor(d/3),e.push(n))}}}}function Fh(s,t,e,i,n,r,a,o){let l;if(t.side===Be?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===rn,o),l===null)return null;Ts.copy(o),Ts.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Ts);return c<e.near||c>e.far?null:{distance:c,point:Ts.clone(),object:s}}function As(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,ys),s.getVertexPosition(l,bs),s.getVertexPosition(c,ws);const u=Fh(s,t,e,i,ys,bs,ws,Fo);if(u){const f=new C;ai.getBarycoord(Fo,ys,bs,ws,f),n&&(u.uv=ai.getInterpolatedAttribute(n,o,l,c,f,new Ct)),r&&(u.uv1=ai.getInterpolatedAttribute(r,o,l,c,f,new Ct)),a&&(u.normal=ai.getInterpolatedAttribute(a,o,l,c,f,new C),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new C,materialIndex:0};ai.getNormal(ys,bs,ws,h.normal),u.face=h,u.barycoord=f}return u}class ec extends ze{constructor(t=null,e=1,i=1,n,r,a,o,l,c=ye,u=ye,f,h){super(null,a,o,l,c,u,n,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const en=new rr,Oh=new Ct(.5,.5),Rs=new C;class is{constructor(t=new Hi,e=new Hi,i=new Hi,n=new Hi,r=new Hi,a=new Hi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=di,i=!1){const n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],m=r[7],g=r[8],x=r[9],d=r[10],p=r[11],v=r[12],E=r[13],b=r[14],T=r[15];if(n[0].setComponents(c-a,m-u,p-g,T-v).normalize(),n[1].setComponents(c+a,m+u,p+g,T+v).normalize(),n[2].setComponents(c+o,m+f,p+x,T+E).normalize(),n[3].setComponents(c-o,m-f,p-x,T-E).normalize(),i)n[4].setComponents(l,h,d,b).normalize(),n[5].setComponents(c-l,m-h,p-d,T-b).normalize();else if(n[4].setComponents(c-l,m-h,p-d,T-b).normalize(),e===di)n[5].setComponents(c+l,m+h,p+d,T+b).normalize();else if(e===es)n[5].setComponents(l,h,d,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),en.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),en.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(en)}intersectsSprite(t){en.center.set(0,0,0);const e=Oh.distanceTo(t.center);return en.radius=.7071067811865476+e,en.applyMatrix4(t.matrixWorld),this.intersectsSphere(en)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Rs.x=n.normal.x>0?t.max.x:t.min.x,Rs.y=n.normal.y>0?t.max.y:t.min.y,Rs.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Rs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Oo=new he;class $a{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){const r=e[n];Oo.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new is),i[n].setFromProjectionMatrix(Oo,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new is),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new $a().copy(this)}}class ic extends $i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ko=new he,La=new Ya,Cs=new rr,Ps=new C;class kh extends be{constructor(t=new Ne,e=new ic){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cs.copy(i.boundingSphere),Cs.applyMatrix4(n),Cs.radius+=r,t.ray.intersectsSphere(Cs)===!1)return;ko.copy(n).invert(),La.copy(t.ray).applyMatrix4(ko);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=h,x=m;g<x;g++){const d=c.getX(g);Ps.fromBufferAttribute(f,d),Bo(Ps,d,l,n,t,e,this)}}else{const h=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let g=h,x=m;g<x;g++)Ps.fromBufferAttribute(f,g),Bo(Ps,g,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){const o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Bo(s,t,e,i,n,r,a){const o=La.distanceSqToPoint(s);if(o<e){const l=new C;La.closestPointToPoint(s,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class nc extends ze{constructor(t=[],e=Ln,i,n,r,a,o,l,c,u){super(t,e,i,n,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class sn extends ze{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Dn extends ze{constructor(t,e,i=yi,n,r,a,o=ye,l=ye,c,u=Xi,f=1){if(u!==Xi&&u!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:f};super(h,n,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class sc extends Dn{constructor(t,e=yi,i=Ln,n,r,a=ye,o=ye,l,c=Xi){const u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,i,n,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class rc extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class le extends Ne{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};const o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],f=[];let h=0,m=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(f,2));function g(x,d,p,v,E,b,T,w,_,y,L){const R=b/_,N=T/y,U=b/2,G=T/2,I=w/2,H=_+1,$=y+1;let B=0,it=0;const X=new C;for(let tt=0;tt<$;tt++){const et=tt*N-G;for(let wt=0;wt<H;wt++){const Ot=wt*R-U;X[x]=Ot*v,X[d]=et*E,X[p]=I,c.push(X.x,X.y,X.z),X[x]=0,X[d]=0,X[p]=w>0?1:-1,u.push(X.x,X.y,X.z),f.push(wt/_),f.push(1-tt/y),B+=1}}for(let tt=0;tt<y;tt++)for(let et=0;et<_;et++){const wt=h+et+H*tt,Ot=h+et+H*(tt+1),Z=h+(et+1)+H*(tt+1),gt=h+(et+1)+H*tt;l.push(wt,Ot,gt),l.push(Ot,Z,gt),it+=6}o.addGroup(m,it,L),m+=it,h+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new le(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ui extends Ne{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],u=e/2,f=Math.PI/2*t,h=e,m=2*f+h,g=i*2+r,x=n+1,d=new C,p=new C;for(let v=0;v<=g;v++){let E=0,b=0,T=0,w=0;if(v<=i){const L=v/i,R=L*Math.PI/2;b=-u-t*Math.cos(R),T=t*Math.sin(R),w=-t*Math.cos(R),E=L*f}else if(v<=i+r){const L=(v-i)/r;b=-u+L*e,T=t,w=0,E=f+L*h}else{const L=(v-i-r)/i,R=L*Math.PI/2;b=u+t*Math.sin(R),T=t*Math.cos(R),w=t*Math.sin(R),E=f+h+L*f}const _=Math.max(0,Math.min(1,E/m));let y=0;v===0?y=.5/n:v===g&&(y=-.5/n);for(let L=0;L<=n;L++){const R=L/n,N=R*Math.PI*2,U=Math.sin(N),G=Math.cos(N);p.x=-T*G,p.y=b,p.z=T*U,o.push(p.x,p.y,p.z),d.set(-T*G,w,T*U),d.normalize(),l.push(d.x,d.y,d.z),c.push(R+y,_)}if(v>0){const L=(v-1)*x;for(let R=0;R<n;R++){const N=L+R,U=L+R+1,G=v*x+R,I=v*x+R+1;a.push(N,U,G),a.push(U,I,G)}}}this.setIndex(a),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ui(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class ns extends Ne{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new C,u=new Ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){const m=i+f/e*n;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ns(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ee extends Ne{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),r=Math.floor(r);const u=[],f=[],h=[],m=[];let g=0;const x=[],d=i/2;let p=0;v(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new ie(f,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(m,2));function v(){const b=new C,T=new C;let w=0;const _=(e-t)/i;for(let y=0;y<=r;y++){const L=[],R=y/r,N=R*(e-t)+t;for(let U=0;U<=n;U++){const G=U/n,I=G*l+o,H=Math.sin(I),$=Math.cos(I);T.x=N*H,T.y=-R*i+d,T.z=N*$,f.push(T.x,T.y,T.z),b.set(H,_,$).normalize(),h.push(b.x,b.y,b.z),m.push(G,1-R),L.push(g++)}x.push(L)}for(let y=0;y<n;y++)for(let L=0;L<r;L++){const R=x[L][y],N=x[L+1][y],U=x[L+1][y+1],G=x[L][y+1];(t>0||L!==0)&&(u.push(R,N,G),w+=3),(e>0||L!==r-1)&&(u.push(N,U,G),w+=3)}c.addGroup(p,w,0),p+=w}function E(b){const T=g,w=new Ct,_=new C;let y=0;const L=b===!0?t:e,R=b===!0?1:-1;for(let U=1;U<=n;U++)f.push(0,d*R,0),h.push(0,R,0),m.push(.5,.5),g++;const N=g;for(let U=0;U<=n;U++){const I=U/n*l+o,H=Math.cos(I),$=Math.sin(I);_.x=L*$,_.y=d*R,_.z=L*H,f.push(_.x,_.y,_.z),h.push(0,R,0),w.x=H*.5+.5,w.y=$*.5*R+.5,m.push(w.x,w.y),g++}for(let U=0;U<n;U++){const G=T+U,I=N+U;b===!0?u.push(I,I+1,G):u.push(I+1,I,G),y+=3}c.addGroup(p,y,b===!0?1:2),p+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ee(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ar extends ee{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ar(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class or extends Ne{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const r=[],a=[];o(n),c(i),u(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const E=new C,b=new C,T=new C;for(let w=0;w<e.length;w+=3)m(e[w+0],E),m(e[w+1],b),m(e[w+2],T),l(E,b,T,v)}function l(v,E,b,T){const w=T+1,_=[];for(let y=0;y<=w;y++){_[y]=[];const L=v.clone().lerp(b,y/w),R=E.clone().lerp(b,y/w),N=w-y;for(let U=0;U<=N;U++)U===0&&y===w?_[y][U]=L:_[y][U]=L.clone().lerp(R,U/N)}for(let y=0;y<w;y++)for(let L=0;L<2*(w-y)-1;L++){const R=Math.floor(L/2);L%2===0?(h(_[y][R+1]),h(_[y+1][R]),h(_[y][R])):(h(_[y][R+1]),h(_[y+1][R+1]),h(_[y+1][R]))}}function c(v){const E=new C;for(let b=0;b<r.length;b+=3)E.x=r[b+0],E.y=r[b+1],E.z=r[b+2],E.normalize().multiplyScalar(v),r[b+0]=E.x,r[b+1]=E.y,r[b+2]=E.z}function u(){const v=new C;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];const b=d(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;a.push(b,1-T)}g(),f()}function f(){for(let v=0;v<a.length;v+=6){const E=a[v+0],b=a[v+2],T=a[v+4],w=Math.max(E,b,T),_=Math.min(E,b,T);w>.9&&_<.1&&(E<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function m(v,E){const b=v*3;E.x=t[b+0],E.y=t[b+1],E.z=t[b+2]}function g(){const v=new C,E=new C,b=new C,T=new C,w=new Ct,_=new Ct,y=new Ct;for(let L=0,R=0;L<r.length;L+=9,R+=6){v.set(r[L+0],r[L+1],r[L+2]),E.set(r[L+3],r[L+4],r[L+5]),b.set(r[L+6],r[L+7],r[L+8]),w.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),y.set(a[R+4],a[R+5]),T.copy(v).add(E).add(b).divideScalar(3);const N=d(T);x(w,R+0,v,N),x(_,R+2,E,N),x(y,R+4,b,N)}}function x(v,E,b,T){T<0&&v.x===1&&(a[E]=v.x-1),b.x===0&&b.z===0&&(a[E]=T/2/Math.PI+.5)}function d(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new or(t.vertices,t.indices,t.radius,t.detail)}}class Kn extends or{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Kn(t.radius,t.detail)}}class Ka extends or{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ka(t.radius,t.detail)}}class Jt extends Ne{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,u=l+1,f=t/o,h=e/l,m=[],g=[],x=[],d=[];for(let p=0;p<u;p++){const v=p*h-a;for(let E=0;E<c;E++){const b=E*f-r;g.push(b,-v,0),x.push(0,0,1),d.push(E/o),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const E=v+c*p,b=v+c*(p+1),T=v+1+c*(p+1),w=v+1+c*p;m.push(E,b,w),m.push(b,T,w)}this.setIndex(m),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jt(t.width,t.height,t.widthSegments,t.heightSegments)}}class Cn extends Ne{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],c=[],u=[];let f=t;const h=(e-t)/n,m=new C,g=new Ct;for(let x=0;x<=n;x++){for(let d=0;d<=i;d++){const p=r+d/i*a;m.x=f*Math.cos(p),m.y=f*Math.sin(p),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,u.push(g.x,g.y)}f+=h}for(let x=0;x<n;x++){const d=x*(i+1);for(let p=0;p<i;p++){const v=p+d,E=v,b=v+i+1,T=v+i+2,w=v+1;o.push(E,b,w),o.push(b,T,w)}}this.setIndex(o),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class We extends Ne{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],f=new C,h=new C,m=[],g=[],x=[],d=[];for(let p=0;p<=i;p++){const v=[],E=p/i,b=a+E*o,T=t*Math.cos(b),w=Math.sqrt(t*t-T*T);let _=0;p===0&&a===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let y=0;y<=e;y++){const L=y/e,R=n+L*r;f.x=-w*Math.cos(R),f.y=T,f.z=w*Math.sin(R),g.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),d.push(L+_,1-E),v.push(c++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){const E=u[p][v+1],b=u[p][v],T=u[p+1][v],w=u[p+1][v+1];(p!==0||a>0)&&m.push(E,b,w),(p!==i-1||l<Math.PI)&&m.push(b,T,w)}this.setIndex(m),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new We(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Pn extends Ne{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);const l=[],c=[],u=[],f=[],h=new C,m=new C,g=new C;for(let x=0;x<=i;x++){const d=a+x/i*o;for(let p=0;p<=n;p++){const v=p/n*r;m.x=(t+e*Math.cos(d))*Math.cos(v),m.y=(t+e*Math.cos(d))*Math.sin(v),m.z=e*Math.sin(d),c.push(m.x,m.y,m.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),g.subVectors(m,h).normalize(),u.push(g.x,g.y,g.z),f.push(p/n),f.push(x/i)}}for(let x=1;x<=i;x++)for(let d=1;d<=n;d++){const p=(n+1)*x+d-1,v=(n+1)*(x-1)+d-1,E=(n+1)*(x-1)+d,b=(n+1)*x+d;l.push(p,v,b),l.push(v,E,b)}this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Nn(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];if(zo(n))n.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(zo(n[0])){const r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Ve(s){const t={};for(let e=0;e<s.length;e++){const i=Nn(s[e]);for(const n in i)t[n]=i[n]}return t}function zo(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Bh(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ac(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const zh={clone:Nn,merge:Ve};var Gh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yi extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gh,this.fragmentShader=Hh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Nn(t.uniforms),this.uniformsGroups=Bh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Ft().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ct().fromArray(n.value);break;case"v3":this.uniforms[i].value=new C().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ge().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ut().fromArray(n.value);break;case"m4":this.uniforms[i].value=new he().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Vh extends Yi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class nn extends $i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ks,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Zn extends $i{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ft(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ks,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class Wh extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Xh extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Za extends be{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class qh extends Za{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Gr=new he,Go=new C,Ho=new C;class oc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=je,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Go.setFromMatrixPosition(t.matrixWorld),e.position.copy(Go),Ho.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ho),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Gr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Gr,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===es||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Gr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ls=new C,Is=new Un,mi=new C;class lc extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ls,Is,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ls,Is,mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ls,Is,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ls,Is,mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Gi=new C,Vo=new Ct,Wo=new Ct;class ri extends lc{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Pa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pa*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Vo,Wo),e.subVectors(Wo,Vo)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Yh extends oc{constructor(){super(new ri(90,1,.5,500)),this.isPointLightShadow=!0}}class Xo extends Za{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Yh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class cc extends lc{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class $h extends oc{constructor(){super(new cc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Kh extends Za{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new $h}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const wn=-90,En=1;class Ia extends be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new ri(wn,En,t,e);n.layers=this.layers,this.add(n);const r=new ri(wn,En,t,e);r.layers=this.layers,this.add(r);const a=new ri(wn,En,t,e);a.layers=this.layers,this.add(a);const o=new ri(wn,En,t,e);o.layers=this.layers,this.add(o);const l=new ri(wn,En,t,e);l.layers=this.layers,this.add(l);const c=new ri(wn,En,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===di)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===es)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Zh extends ri{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const qo=new he;class Jh{constructor(t,e,i=0,n=1/0){this.ray=new Ya(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Xa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return qo.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qo),this}intersectObject(t,e=!0,i=[]){return Da(t,this,i,e),i.sort(Yo),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)Da(t[n],this,i,e);return i.sort(Yo),i}}function Yo(s,t){return s.distance-t.distance}function Da(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)Da(r[a],t,e,!0)}}class Qh{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Dt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function $o(s,t,e,i){const n=jh(i);switch(e){case zl:return s*t;case za:return s*t/n.components*n.byteLength;case Ga:return s*t/n.components*n.byteLength;case on:return s*t*2/n.components*n.byteLength;case Ha:return s*t*2/n.components*n.byteLength;case Gl:return s*t*3/n.components*n.byteLength;case vi:return s*t*4/n.components*n.byteLength;case Va:return s*t*4/n.components*n.byteLength;case zs:case Gs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Hs:case Vs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ea:case na:return Math.max(s,16)*Math.max(t,8)/4;case ta:case ia:return Math.max(s,8)*Math.max(t,8)/2;case sa:case ra:case oa:case la:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case aa:case Ys:case ca:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ha:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ua:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case da:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case fa:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case pa:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ma:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ga:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case _a:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case xa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case va:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Sa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ya:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ba:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case wa:case Ea:case Ta:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Aa:case Ra:return Math.ceil(s/4)*Math.ceil(t/4)*8;case $s:case Ca:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jh(s){switch(s){case je:case Fl:return{byteLength:1,components:1};case ts:case Ol:case bi:return{byteLength:2,components:1};case ka:case Ba:return{byteLength:2,components:4};case yi:case Oa:case xi:return{byteLength:4,components:1};case kl:case Bl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ua}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ua);function hc(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function tu(s){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,f=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=s.SHORT;else if(c instanceof Uint32Array)m=s.UNSIGNED_INT;else if(c instanceof Int32Array)m=s.INT;else if(c instanceof Int8Array)m=s.BYTE;else if(c instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){const u=l.array,f=l.updateRanges;if(s.bindBuffer(c,o),f.length===0)s.bufferSubData(c,0,u);else{f.sort((m,g)=>m.start-g.start);let h=0;for(let m=1;m<f.length;m++){const g=f[h],x=f[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,f[h]=x)}f.length=h+1;for(let m=0,g=f.length;m<g;m++){const x=f[m];s.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var eu=`#ifdef USE_ALPHAHASH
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
#endif`,ru=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,au=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ou=`#ifdef USE_AOMAP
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
#endif`,uu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,du=`vec3 objectNormal = vec3( normal );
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
#endif`,xu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Su=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ru=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cu=`#ifdef USE_EMISSIVEMAP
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
#endif`,Ou=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ku=`#ifdef USE_FOG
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
#endif`,td=`#if defined( RE_IndirectDiffuse )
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
#endif`,ed=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,id=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,nd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ad=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,od=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ld=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hd=`#if defined( USE_POINTS_UV )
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
#endif`,ud=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pd=`#if defined( USE_MORPHCOLORS )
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
#endif`,md=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gd=`#ifdef USE_MORPHTARGETS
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
#endif`,_d=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Md=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bd=`#ifdef USE_NORMALMAP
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
#endif`,wd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ed=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Td=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ad=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ld=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Id=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ud=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Od=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bd=`float getShadowMask() {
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
}`,zd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gd=`#ifdef USE_SKINNING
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
#endif`,Hd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vd=`#ifdef USE_SKINNING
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
#endif`,Wd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$d=`#ifdef USE_TRANSMISSION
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
#endif`,Kd=`#ifdef USE_TRANSMISSION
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
#endif`,Zd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ef=`uniform sampler2D t2D;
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
}`,nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sf=`uniform float backgroundBlurriness;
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
}`,rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,af=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,of=`#include <common>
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
}`,lf=`#if DEPTH_PACKING == 3200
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
}`,cf=`#define DISTANCE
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
}`,hf=`#define DISTANCE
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
}`,uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,df=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ff=`uniform float scale;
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
}`,pf=`uniform vec3 diffuse;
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
}`,mf=`#include <common>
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
}`,gf=`uniform vec3 diffuse;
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
}`,_f=`#define LAMBERT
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
}`,xf=`#define LAMBERT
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
}`,vf=`#define MATCAP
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
}`,Mf=`#define MATCAP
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
}`,Sf=`#define NORMAL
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
}`,yf=`#define NORMAL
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
}`,bf=`#define PHONG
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
}`,wf=`#define PHONG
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
}`,Ef=`#define STANDARD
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
}`,Tf=`#define STANDARD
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
}`,Af=`#define TOON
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
}`,Rf=`#define TOON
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
}`,Cf=`uniform float size;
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
}`,Pf=`uniform vec3 diffuse;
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
}`,Lf=`#include <common>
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
}`,If=`uniform vec3 color;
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
}`,Df=`uniform float rotation;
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
}`,Nf=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:eu,alphahash_pars_fragment:iu,alphamap_fragment:nu,alphamap_pars_fragment:su,alphatest_fragment:ru,alphatest_pars_fragment:au,aomap_fragment:ou,aomap_pars_fragment:lu,batching_pars_vertex:cu,batching_vertex:hu,begin_vertex:uu,beginnormal_vertex:du,bsdfs:fu,iridescence_fragment:pu,bumpmap_pars_fragment:mu,clipping_planes_fragment:gu,clipping_planes_pars_fragment:_u,clipping_planes_pars_vertex:xu,clipping_planes_vertex:vu,color_fragment:Mu,color_pars_fragment:Su,color_pars_vertex:yu,color_vertex:bu,common:wu,defaultnormal_vertex:Eu,displacementmap_pars_vertex:Tu,displacementmap_vertex:Au,emissivemap_fragment:Ru,emissivemap_pars_fragment:Cu,colorspace_fragment:Pu,colorspace_pars_fragment:Lu,envmap_fragment:Iu,envmap_common_pars_fragment:Du,envmap_pars_fragment:Nu,envmap_pars_vertex:Uu,envmap_physical_pars_fragment:qu,envmap_vertex:Fu,fog_vertex:Ou,fog_pars_vertex:ku,fog_fragment:Bu,fog_pars_fragment:zu,gradientmap_pars_fragment:Gu,lightmap_pars_fragment:Hu,lights_lambert_fragment:Vu,lights_lambert_pars_fragment:Wu,lights_pars_begin:Xu,lights_toon_fragment:Yu,lights_toon_pars_fragment:$u,lights_phong_fragment:Ku,lights_phong_pars_fragment:Zu,lights_physical_fragment:Ju,lights_physical_pars_fragment:Qu,lights_fragment_begin:ju,lights_fragment_maps:td,lights_fragment_end:ed,lightprobes_pars_fragment:id,logdepthbuf_fragment:nd,logdepthbuf_pars_fragment:sd,logdepthbuf_pars_vertex:rd,logdepthbuf_vertex:ad,map_fragment:od,map_pars_fragment:ld,map_particle_fragment:cd,map_particle_pars_fragment:hd,metalnessmap_fragment:ud,metalnessmap_pars_fragment:dd,morphinstance_vertex:fd,morphcolor_vertex:pd,morphnormal_vertex:md,morphtarget_pars_vertex:gd,morphtarget_vertex:_d,normal_fragment_begin:xd,normal_fragment_maps:vd,normal_pars_fragment:Md,normal_pars_vertex:Sd,normal_vertex:yd,normalmap_pars_fragment:bd,clearcoat_normal_fragment_begin:wd,clearcoat_normal_fragment_maps:Ed,clearcoat_pars_fragment:Td,iridescence_pars_fragment:Ad,opaque_fragment:Rd,packing:Cd,premultiplied_alpha_fragment:Pd,project_vertex:Ld,dithering_fragment:Id,dithering_pars_fragment:Dd,roughnessmap_fragment:Nd,roughnessmap_pars_fragment:Ud,shadowmap_pars_fragment:Fd,shadowmap_pars_vertex:Od,shadowmap_vertex:kd,shadowmask_pars_fragment:Bd,skinbase_vertex:zd,skinning_pars_vertex:Gd,skinning_vertex:Hd,skinnormal_vertex:Vd,specularmap_fragment:Wd,specularmap_pars_fragment:Xd,tonemapping_fragment:qd,tonemapping_pars_fragment:Yd,transmission_fragment:$d,transmission_pars_fragment:Kd,uv_pars_fragment:Zd,uv_pars_vertex:Jd,uv_vertex:Qd,worldpos_vertex:jd,background_vert:tf,background_frag:ef,backgroundCube_vert:nf,backgroundCube_frag:sf,cube_vert:rf,cube_frag:af,depth_vert:of,depth_frag:lf,distance_vert:cf,distance_frag:hf,equirect_vert:uf,equirect_frag:df,linedashed_vert:ff,linedashed_frag:pf,meshbasic_vert:mf,meshbasic_frag:gf,meshlambert_vert:_f,meshlambert_frag:xf,meshmatcap_vert:vf,meshmatcap_frag:Mf,meshnormal_vert:Sf,meshnormal_frag:yf,meshphong_vert:bf,meshphong_frag:wf,meshphysical_vert:Ef,meshphysical_frag:Tf,meshtoon_vert:Af,meshtoon_frag:Rf,points_vert:Cf,points_frag:Pf,shadow_vert:Lf,shadow_frag:If,sprite_vert:Df,sprite_frag:Nf},mt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},_i={basic:{uniforms:Ve([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Ve([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Ve([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Ve([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Ve([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Ve([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Ve([mt.points,mt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Ve([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Ve([mt.common,mt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Ve([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Ve([mt.sprite,mt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:Ve([mt.common,mt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:Ve([mt.lights,mt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};_i.physical={uniforms:Ve([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const Ds={r:0,b:0,g:0},Uf=new he,uc=new Ut;uc.set(-1,0,0,0,1,0,0,0,1);function Ff(s,t,e,i,n,r){const a=new Ft(0);let o=n===!0?0:1,l,c,u=null,f=0,h=null;function m(v){let E=v.isScene===!0?v.background:null;if(E&&E.isTexture){const b=v.backgroundBlurriness>0;E=t.get(E,b)}return E}function g(v){let E=!1;const b=m(v);b===null?d(a,o):b&&b.isColor&&(d(b,1),E=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,E){const b=m(E);b&&b.isCubeTexture?(c===void 0&&(c=new vt(new le(1,1,1),new Yi({name:"BackgroundCubeMaterial",uniforms:Nn(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Uf.makeRotationFromEuler(E.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(uc),c.material.toneMapped=$t.getTransfer(b.colorSpace)!==re,(u!==b||f!==b.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,h=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new vt(new Jt(2,2),new Yi({name:"BackgroundMaterial",uniforms:Nn(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=$t.getTransfer(b.colorSpace)!==re,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,h=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function d(v,E){v.getRGB(Ds,ac(s)),e.buffers.color.setClear(Ds.r,Ds.g,Ds.b,E,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,E=1){a.set(v),o=E,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,d(a,o)},render:g,addToRenderList:x,dispose:p}}function Of(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=h(null);let r=n,a=!1;function o(N,U,G,I,H){let $=!1;const B=f(N,I,G,U);r!==B&&(r=B,c(r.object)),$=m(N,I,G,H),$&&g(N,I,G,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,b(N,U,G,I),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function u(N){return s.deleteVertexArray(N)}function f(N,U,G,I){const H=I.wireframe===!0;let $=i[U.id];$===void 0&&($={},i[U.id]=$);const B=N.isInstancedMesh===!0?N.id:0;let it=$[B];it===void 0&&(it={},$[B]=it);let X=it[G.id];X===void 0&&(X={},it[G.id]=X);let tt=X[H];return tt===void 0&&(tt=h(l()),X[H]=tt),tt}function h(N){const U=[],G=[],I=[];for(let H=0;H<e;H++)U[H]=0,G[H]=0,I[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:G,attributeDivisors:I,object:N,attributes:{},index:null}}function m(N,U,G,I){const H=r.attributes,$=U.attributes;let B=0;const it=G.getAttributes();for(const X in it)if(it[X].location>=0){const et=H[X];let wt=$[X];if(wt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(wt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(wt=N.instanceColor)),et===void 0||et.attribute!==wt||wt&&et.data!==wt.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function g(N,U,G,I){const H={},$=U.attributes;let B=0;const it=G.getAttributes();for(const X in it)if(it[X].location>=0){let et=$[X];et===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(et=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(et=N.instanceColor));const wt={};wt.attribute=et,et&&et.data&&(wt.data=et.data),H[X]=wt,B++}r.attributes=H,r.attributesNum=B,r.index=I}function x(){const N=r.newAttributes;for(let U=0,G=N.length;U<G;U++)N[U]=0}function d(N){p(N,0)}function p(N,U){const G=r.newAttributes,I=r.enabledAttributes,H=r.attributeDivisors;G[N]=1,I[N]===0&&(s.enableVertexAttribArray(N),I[N]=1),H[N]!==U&&(s.vertexAttribDivisor(N,U),H[N]=U)}function v(){const N=r.newAttributes,U=r.enabledAttributes;for(let G=0,I=U.length;G<I;G++)U[G]!==N[G]&&(s.disableVertexAttribArray(G),U[G]=0)}function E(N,U,G,I,H,$,B){B===!0?s.vertexAttribIPointer(N,U,G,H,$):s.vertexAttribPointer(N,U,G,I,H,$)}function b(N,U,G,I){x();const H=I.attributes,$=G.getAttributes(),B=U.defaultAttributeValues;for(const it in $){const X=$[it];if(X.location>=0){let tt=H[it];if(tt===void 0&&(it==="instanceMatrix"&&N.instanceMatrix&&(tt=N.instanceMatrix),it==="instanceColor"&&N.instanceColor&&(tt=N.instanceColor)),tt!==void 0){const et=tt.normalized,wt=tt.itemSize,Ot=t.get(tt);if(Ot===void 0)continue;const Z=Ot.buffer,gt=Ot.type,St=Ot.bytesPerElement,Pt=gt===s.INT||gt===s.UNSIGNED_INT||tt.gpuType===Oa;if(tt.isInterleavedBufferAttribute){const _t=tt.data,zt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,_e=tt.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let It=0;It<X.locationSize;It++)p(X.location+It,_t.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let It=0;It<X.locationSize;It++)d(X.location+It);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let It=0;It<X.locationSize;It++)E(X.location+It,wt/X.locationSize,gt,et,zt*St,(_e+wt/X.locationSize*It)*St,Pt)}else{if(tt.isInstancedBufferAttribute){for(let _t=0;_t<X.locationSize;_t++)p(X.location+_t,tt.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let _t=0;_t<X.locationSize;_t++)d(X.location+_t);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let _t=0;_t<X.locationSize;_t++)E(X.location+_t,wt/X.locationSize,gt,et,wt*St,wt/X.locationSize*_t*St,Pt)}}else if(B!==void 0){const et=B[it];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(X.location,et);break;case 3:s.vertexAttrib3fv(X.location,et);break;case 4:s.vertexAttrib4fv(X.location,et);break;default:s.vertexAttrib1fv(X.location,et)}}}}v()}function T(){L();for(const N in i){const U=i[N];for(const G in U){const I=U[G];for(const H in I){const $=I[H];for(const B in $)u($[B].object),delete $[B];delete I[H]}}delete i[N]}}function w(N){if(i[N.id]===void 0)return;const U=i[N.id];for(const G in U){const I=U[G];for(const H in I){const $=I[H];for(const B in $)u($[B].object),delete $[B];delete I[H]}}delete i[N.id]}function _(N){for(const U in i){const G=i[U];for(const I in G){const H=G[I];if(H[N.id]===void 0)continue;const $=H[N.id];for(const B in $)u($[B].object),delete $[B];delete H[N.id]}}}function y(N){for(const U in i){const G=i[U],I=N.isInstancedMesh===!0?N.id:0,H=G[I];if(H!==void 0){for(const $ in H){const B=H[$];for(const it in B)u(B[it].object),delete B[it];delete H[$]}delete G[I],Object.keys(G).length===0&&delete i[U]}}}function L(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:d,disableUnusedAttributes:v}}function kf(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];e.update(h,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Bf(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(_){return!(_!==vi&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const y=_===bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==je&&_!==xi&&!y&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(Dt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),d=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:b,maxSamples:T,samples:w}}function zf(s){const t=this;let e=null,i=0,n=!1,r=!1;const a=new Hi,o=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const m=f.length!==0||h||i!==0||n;return n=h,i=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,m){const g=f.clippingPlanes,x=f.clipIntersection,d=f.clipShadows,p=s.get(f);if(!n||g===null||g.length===0||r&&!d)r?u(null):c();else{const v=r?0:i,E=v*4;let b=p.clippingState||null;l.value=b,b=u(g,h,E,m);for(let T=0;T!==E;++T)b[T]=e[T];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,h,m,g){const x=f!==null?f.length:0;let d=null;if(x!==0){if(d=l.value,g!==!0||d===null){const p=m+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(d===null||d.length<p)&&(d=new Float32Array(p));for(let E=0,b=m;E!==x;++E,b+=4)a.copy(f[E]).applyMatrix4(v,o),a.normal.toArray(d,b),d[b+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}class Ja extends Mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new nc(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new le(5,5,5),r=new Yi({name:"CubemapFromEquirect",uniforms:Nn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Be,blending:An});r.uniforms.tEquirect.value=e;const a=new vt(n,r),o=e.minFilter;return e.minFilter===Vi&&(e.minFilter=Ke),new Ia(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}}const Ko=256,Gf=3,Hf=20,dc=256,fc=16,Vf=3,Wf=new C,Xf=new Ft;class er{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ia(1,10,null),this._boxMesh=new vt(new le(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){const{size:a=256,position:o=Wf}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Xf));const d=new Ia(i,n,u);return d.position.copy(o),d.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=g,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ko,fh(t))}_fromTexture(t,e){t.mapping===Ln||t.mapping===jn?this._setSize(t.image.length===0?Ko:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Zo(t,!1,!1),i=Math.log2(t)-Gf;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Zo(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ln||t.mapping===jn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qo()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jo()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qf(),this._integrationMaterial=Yf());const e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/fc);for(let a=0;a<=i;a++){const o=er.lodToRoughness(a,i);if(a>i-Vf)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(dc*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$f());const i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}}function Zo(s,t,e){return new Ja(s,{minFilter:Vi,generateMipmaps:t,type:bi,colorSpace:Zs,depthBuffer:e})}function rs(s,t,e){return new Yi({name:s,uniforms:t,vertexShader:Vt.cube_vert,fragmentShader:e,side:Be,blending:An,depthTest:!1,depthWrite:!1})}function qf(){return rs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dc}u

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
	`)}function Yf(){return rs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fc}},`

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
	`)}function $f(){return rs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hf}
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
	`)}function Jo(){return rs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qo(){return rs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Kf(s){let t=new WeakMap,e=new WeakMap,i=null;function n(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){const m=h.mapping;if(m===pr||m===mr)if(t.has(h)){const g=t.get(h).texture;return o(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const x=new Ja(g.height);return x.fromEquirectangularTexture(s,h),t.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const m=h.mapping,g=m===pr||m===mr,x=m===Ln||m===jn;if(g||x){let d=e.get(h);const p=d!==void 0?d.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new er(s)),d=g?i.fromEquirectangular(h,d):i.fromCubemap(h,d),d.texture.pmremVersion=h.pmremVersion,e.set(h,d),d.texture;if(d!==void 0)return d.texture;{const v=h.image;return g&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new er(s)),d=g?i.fromEquirectangular(h):i.fromCubemap(h),d.texture.pmremVersion=h.pmremVersion,e.set(h,d),h.addEventListener("dispose",u),d.texture):null}}}return h}function o(h,m){return m===pr?h.mapping=Ln:m===mr&&(h.mapping=jn),h}function l(h){let m=0;const g=6;for(let x=0;x<g;x++)h[x]!==void 0&&m++;return m===g}function c(h){const m=h.target;m.removeEventListener("dispose",c);const g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function u(h){const m=h.target;m.removeEventListener("dispose",u);const g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:f}}function Zf(s){const t={};function e(i){if(t[i]!==void 0)return t[i];const n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Ws("WebGLRenderer: "+i+" extension not supported."),n}}}function Jf(s,t,e,i){const n={},r=new WeakMap,a=new FinalizationRegistry(g=>delete n[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(const d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete n[g.id],a.unregister(g);const x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(g){const x=g.attributes;for(const d in x)t.update(x[d],s.ARRAY_BUFFER)}function f(g){const x=g.index,d=g.attributes.position;let p=0;if(d===void 0)return;const v=x!==null?x.array.length:d.array.length/3-1,E=d.count>=65535?Ql:Jl,b=new E(Math.ceil(v/3)*6,1),T=b.array;if(x!==null){const _=x.array;p=x.version;for(let y=0,L=0;y<v;y+=3){const R=_[y+0],N=_[y+1],U=_[y+2];T[L++]=R,T[L++]=N,T[L++]=N,T[L++]=U,T[L++]=U,T[L++]=R}}else{p=d.version;for(let _=0,y=0;_<v;_+=3){const L=_+0,R=_+1,N=_+2;T[y++]=L,T[y++]=R,T[y++]=R,T[y++]=N,T[y++]=N,T[y++]=L}}b.version=p;const w=r.get(g);w&&t.remove(w),r.set(g,b)}function h(g){const x=r.get(g);if(x){const d=g.index;d!==null&&x.version<d.version&&f(g)}else f(g);return r.get(g)}function m(){for(const g in n){const x=n[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:m}}function Qf(s,t,e){let i;function n(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){s.drawElements(i,h,r,f*a),e.update(h,i,1)}function c(f,h,m){m!==0&&(s.drawElementsInstanced(i,h,r,f*a,m),e.update(h,i,m))}function u(f,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,m);let x=0;for(let d=0;d<m;d++)x+=h[d];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function jf(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function tp(s,t,e){const i=new WeakMap,n=new ge;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==f){let R=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",R)};var m=R;h!==void 0&&h.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let b=0;g===!0&&(b=1),x===!0&&(b=2),d===!0&&(b=3);let T=o.attributes.position.count*b,w=1;T>t.maxTextureSize&&(w=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const _=new Float32Array(T*w*4*f),y=new Kl(_,T,w,f);y.type=xi,y.needsUpdate=!0;const L=b*4;for(let N=0;N<f;N++){const U=p[N],G=v[N],I=E[N],H=T*w*4*N;for(let $=0;$<U.count;$++){const B=$*L;g===!0&&(n.fromBufferAttribute(U,$),_[H+B+0]=n.x,_[H+B+1]=n.y,_[H+B+2]=n.z,_[H+B+3]=0),x===!0&&(n.fromBufferAttribute(G,$),_[H+B+4]=n.x,_[H+B+5]=n.y,_[H+B+6]=n.z,_[H+B+7]=0),d===!0&&(n.fromBufferAttribute(I,$),_[H+B+8]=n.x,_[H+B+9]=n.y,_[H+B+10]=n.z,_[H+B+11]=I.itemSize===4?n.w:1)}}h={count:f,texture:y,size:new Ct(T,w)},i.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let d=0;d<c.length;d++)g+=c[d];const x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function ep(s,t,e,i,n){let r=new WeakMap;function a(c){const u=n.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}const ip={[Cl]:"LINEAR_TONE_MAPPING",[Pl]:"REINHARD_TONE_MAPPING",[Ll]:"CINEON_TONE_MAPPING",[Fa]:"ACES_FILMIC_TONE_MAPPING",[Dl]:"AGX_TONE_MAPPING",[Nl]:"NEUTRAL_TONE_MAPPING",[Il]:"CUSTOM_TONE_MAPPING"};function np(s,t,e,i,n,r){const a=new Mi(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Ne;u.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ie([0,2,0,0,2,0],2));const f=new Vh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new vt(u,f),m=new cc(-1,1,1,-1,0,1);let g=null,x=null,d=!1,p,v=null,E=[],b=!1;this.setSize=function(T,w){a.setSize(T,w),o!==null&&o.setSize(T,w),l!==null&&l.setSize(T,w);for(let _=0;_<E.length;_++){const y=E[_];y.setSize&&y.setSize(T,w)}},this.setEffects=function(T){E=T,b=E.length>0&&E[0].isRenderPass===!0;const w=a.width,_=a.height;E.length>0&&o===null&&(o=new Mi(w,_,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new Mi(w,_,{type:bi,depthBuffer:!1,stencilBuffer:!1}));const y=n===!0&&E.some(L=>L.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new Dn(w,_),r===!0&&(c.format=Wi,c.type=In)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let L=0;L<E.length;L++){const R=E[L];R.setSize&&R.setSize(w,_),y&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,w){if(d||T.toneMapping===Ii&&E.length===0)return!1;if(v=w,w!==null){const _=w.width,y=w.height;(a.width!==_||a.height!==y)&&this.setSize(_,y)}return b===!1&&T.setRenderTarget(a),p=T.toneMapping,T.toneMapping=Ii,!0},this.hasRenderPass=function(){return b},this.end=function(T,w){T.toneMapping=p,d=!0;let _=a,y=o;for(let L=0;L<E.length;L++){const R=E[L];R.enabled!==!1&&(R.render(T,y,_,w),R.needsSwap!==!1&&(_=y,y=y===o?l:o))}if(g!==T.outputColorSpace||x!==T.toneMapping){g=T.outputColorSpace,x=T.toneMapping,f.defines={},$t.getTransfer(g)===re&&(f.defines.SRGB_TRANSFER="");const L=ip[x];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(v),T.render(h,m),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}const pc=new ze,mc=new Dn(1,1),gc=new sc(1),_c=new Kl,xc=new vh,vc=new nc,jo=[],tl=[],el=new Float32Array(16),il=new Float32Array(9),nl=new Float32Array(4);function Fn(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let r=jo[n];if(r===void 0&&(r=new Float32Array(n),jo[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function we(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ee(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function lr(s,t){let e=tl[t];e===void 0&&(e=new Int32Array(t),tl[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function sp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function rp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2fv(this.addr,t),Ee(e,t)}}function ap(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;s.uniform3fv(this.addr,t),Ee(e,t)}}function op(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4fv(this.addr,t),Ee(e,t)}}function lp(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,i))return;nl.set(i),s.uniformMatrix2fv(this.addr,!1,nl),Ee(e,i)}}function cp(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,i))return;il.set(i),s.uniformMatrix3fv(this.addr,!1,il),Ee(e,i)}}function hp(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,i))return;el.set(i),s.uniformMatrix4fv(this.addr,!1,el),Ee(e,i)}}function up(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function dp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2iv(this.addr,t),Ee(e,t)}}function fp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;s.uniform3iv(this.addr,t),Ee(e,t)}}function pp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4iv(this.addr,t),Ee(e,t)}}function mp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function gp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2uiv(this.addr,t),Ee(e,t)}}function _p(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;s.uniform3uiv(this.addr,t),Ee(e,t)}}function xp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4uiv(this.addr,t),Ee(e,t)}}function cr(s){return s.version===0&&(s.compareFunction=Wl,s.needsUpdate=!0),s}function vp(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=cr(mc):r=pc,e.setTexture2D(t||r,n)}function Mp(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||xc,n)}function Sp(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=cr(gc):r=vc,e.setTextureCube(t||r,n)}function yp(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||_c,n)}function bp(s){switch(s){case 5126:return sp;case 35664:return rp;case 35665:return ap;case 35666:return op;case 35674:return lp;case 35675:return cp;case 35676:return hp;case 5124:case 35670:return up;case 35667:case 35671:return dp;case 35668:case 35672:return fp;case 35669:case 35673:return pp;case 5125:return mp;case 36294:return gp;case 36295:return _p;case 36296:return xp;case 35678:case 36198:case 36298:case 36306:case 35682:return vp;case 35679:case 36299:case 36307:return Mp;case 35680:case 36300:case 36308:case 36293:return Sp;case 36289:case 36303:case 36311:case 36292:return yp}}function wp(s,t){s.uniform1fv(this.addr,t)}function Ep(s,t){const e=Fn(t,this.size,2);s.uniform2fv(this.addr,e)}function Tp(s,t){const e=Fn(t,this.size,3);s.uniform3fv(this.addr,e)}function Ap(s,t){const e=Fn(t,this.size,4);s.uniform4fv(this.addr,e)}function Rp(s,t){const e=Fn(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Cp(s,t){const e=Fn(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Pp(s,t){const e=Fn(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Lp(s,t){s.uniform1iv(this.addr,t)}function Ip(s,t){s.uniform2iv(this.addr,t)}function Dp(s,t){s.uniform3iv(this.addr,t)}function Np(s,t){s.uniform4iv(this.addr,t)}function Up(s,t){s.uniform1uiv(this.addr,t)}function Fp(s,t){s.uniform2uiv(this.addr,t)}function Op(s,t){s.uniform3uiv(this.addr,t)}function kp(s,t){s.uniform4uiv(this.addr,t)}function Bp(s,t,e){const i=this.cache,n=t.length,r=lr(e,n);we(i,r)||(s.uniform1iv(this.addr,r),Ee(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=cr(mc):a=pc;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function zp(s,t,e){const i=this.cache,n=t.length,r=lr(e,n);we(i,r)||(s.uniform1iv(this.addr,r),Ee(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||xc,r[a])}function Gp(s,t,e){const i=this.cache,n=t.length,r=lr(e,n);we(i,r)||(s.uniform1iv(this.addr,r),Ee(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=cr(gc):a=vc;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Hp(s,t,e){const i=this.cache,n=t.length,r=lr(e,n);we(i,r)||(s.uniform1iv(this.addr,r),Ee(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||_c,r[a])}function Vp(s){switch(s){case 5126:return wp;case 35664:return Ep;case 35665:return Tp;case 35666:return Ap;case 35674:return Rp;case 35675:return Cp;case 35676:return Pp;case 5124:case 35670:return Lp;case 35667:case 35671:return Ip;case 35668:case 35672:return Dp;case 35669:case 35673:return Np;case 5125:return Up;case 36294:return Fp;case 36295:return Op;case 36296:return kp;case 35678:case 36198:case 36298:case 36306:case 35682:return Bp;case 35679:case 36299:case 36307:return zp;case 35680:case 36300:case 36308:case 36293:return Gp;case 36289:case 36303:case 36311:case 36292:return Hp}}class Wp{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=bp(e.type)}}class Xp{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vp(e.type)}}class qp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.setValue(t,e[o.id],i)}}}const Hr=/(\w+)(\])?(\[|\.)?/g;function sl(s,t){s.seq.push(t),s.map[t.id]=t}function Yp(s,t,e){const i=s.name,n=i.length;for(Hr.lastIndex=0;;){const r=Hr.exec(i),a=Hr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){sl(e,c===void 0?new Wp(o,s,t):new Xp(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new qp(o),sl(e,f)),e=f}}}class Xs{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Yp(o,l,this)}const n=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){const r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,r=t.length;n!==r;++n){const a=t[n];a.id in e&&i.push(a)}return i}}function rl(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const $p=37297;let Kp=0;function Zp(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const al=new Ut;function Jp(s){$t._getMatrix(al,$t.workingColorSpace,s);const t=`mat3( ${al.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(s)){case Js:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ol(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Zp(s.getShaderSource(t),o)}else return r}function Qp(s,t){const e=Jp(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const jp={[Cl]:"Linear",[Pl]:"Reinhard",[Ll]:"Cineon",[Fa]:"ACESFilmic",[Dl]:"AgX",[Nl]:"Neutral",[Il]:"Custom"};function tm(s,t){const e=jp[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ns=new C;function em(){$t.getLuminanceCoefficients(Ns);const s=Ns.x.toFixed(4),t=Ns.y.toFixed(4),e=Ns.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function im(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yn).join(`
`)}function nm(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function sm(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(t,n),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Yn(s){return s!==""}function ll(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const rm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Na(s){return s.replace(rm,am)}function am(s,t){const e=Vt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Na(e)}const om=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hl(s){return s.replace(om,lm)}function lm(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function ul(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}const cm={[Bs]:"SHADOWMAP_TYPE_PCF",[qn]:"SHADOWMAP_TYPE_VSM"};function hm(s){return cm[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const um={[jn]:"ENVMAP_MODE_REFRACTION"};function dm(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":um[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const fm={[Rl]:"ENVMAP_BLENDING_MULTIPLY",[Jc]:"ENVMAP_BLENDING_MIX",[Qc]:"ENVMAP_BLENDING_ADD"};function pm(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":fm[s.combine]||"ENVMAP_BLENDING_NONE"}function mm(s,t,e,i){const n=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=hm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=dm(e),f=pm(e),h=im(e),m=nm(r),g=n.createProgram();let x,d,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Yn).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Yn).join(`
`),d.length>0&&(d+=`
`)):(x=[ul(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yn).join(`
`),d=[ul(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Ii?tm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,Qp("linearToOutputTexel",e.outputColorSpace),em(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yn).join(`
`)),a=Na(a),a=ll(a,e),a=cl(a,e),o=Na(o),o=ll(o,e),o=cl(o,e),a=hl(a),o=hl(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===xo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const v=p+x+a,E=p+d+o,b=rl(n,n.VERTEX_SHADER,v),T=rl(n,n.FRAGMENT_SHADER,E);n.attachShader(g,b),n.attachShader(g,T),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function w(R){if(s.debug.checkShaderErrors){const N=n.getProgramInfoLog(g)||"",U=n.getShaderInfoLog(b)||"",G=n.getShaderInfoLog(T)||"",I=N.trim(),H=U.trim(),$=G.trim();let B=!0,it=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,b,T);else{const X=ol(n,b,"vertex"),tt=ol(n,T,"fragment");Qt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+X+`
`+tt)}else I!==""?Dt("WebGLProgram: Program Info Log:",I):(H===""||$==="")&&(it=!1);it&&(R.diagnostics={runnable:B,programLog:I,vertexShader:{log:H,prefix:x},fragmentShader:{log:$,prefix:d}})}n.deleteShader(b),n.deleteShader(T),_=new Xs(n,g),y=sm(n,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=n.getProgramParameter(g,$p)),L},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kp++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=T,this}let gm=0;class _m{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new xm(t),e.set(t,i)),i}}class xm{constructor(t){this.id=gm++,this.code=t,this.usedTimes=0}}function vm(s){return s===on||s===Ys||s===$s}function Mm(s,t,e,i,n,r){const a=new Xa,o=new _m,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,y,L,R,N,U){const G=R.fog,I=N.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=t.get(_.envMap||H,$),it=h[_.type];let X=i.precision;_.precision!==null&&(X=i.getMaxPrecision(_.precision),X!==_.precision&&Dt("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));const tt=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,et=tt!==void 0?tt.length:0;let wt=0;I.morphAttributes.position!==void 0&&(wt=1),I.morphAttributes.normal!==void 0&&(wt=2),I.morphAttributes.color!==void 0&&(wt=3);let Ot,Z,gt,St;if(it){const pt=_i[it];Ot=pt.vertexShader,Z=pt.fragmentShader}else{Ot=_.vertexShader,Z=_.fragmentShader;const pt=o.getVertexShaderStage(_),se=o.getFragmentShaderStage(_);o.update(_,pt,se),gt=pt.id,St=se.id}const Pt=s.getRenderTarget(),_t=s.state.buffers.depth.getReversed(),zt=N.isInstancedMesh===!0,_e=N.isBatchedMesh===!0,It=!!_.map,ne=!!_.matcap,ae=!!B,Xt=ae&&B.isPMREMTexture===!0,Ie=!!_.aoMap,Me=!!_.lightMap,qe=!!_.bumpMap&&_.wireframe===!1,pe=!!_.normalMap,pi=!!_.displacementMap,Te=!!_.emissiveMap,ti=!!_.metalnessMap,ei=!!_.roughnessMap,ii=_.anisotropy>0,F=_.clearcoat>0,ni=_.diffuseRoughness>0,ue=_.dispersion>0,de=_.retroreflectivity>0,ft=_.iridescence>0,Se=_.sheen>0,Lt=_.transmission>0,Nt=ii&&!!_.anisotropyMap,A=F&&!!_.clearcoatMap,M=F&&!!_.clearcoatNormalMap,k=F&&!!_.clearcoatRoughnessMap,nt=ni&&!!_.diffuseRoughnessMap,j=ft&&!!_.iridescenceMap,at=ft&&!!_.iridescenceThicknessMap,ut=Se&&!!_.sheenColorMap,Y=Se&&!!_.sheenRoughnessMap,K=!!_.specularMap,lt=!!_.specularColorMap,P=!!_.specularIntensityMap,J=Lt&&!!_.transmissionMap,q=Lt&&!!_.thicknessMap,ct=!!_.gradientMap,rt=!!_.alphaMap,ot=_.alphaTest>0,Tt=!!_.alphaHash,Ht=!!_.extensions;let st=Ii;_.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(st=s.toneMapping);const At=Xt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Gt={shaderID:it,shaderType:_.type,shaderName:_.name,vertexShader:Ot,fragmentShader:Z,defines:_.defines,customVertexShaderID:gt,customFragmentShaderID:St,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:_e,batchingColor:_e&&N._colorsTexture!==null,instancing:zt,instancingColor:zt&&N.instanceColor!==null,instancingMorph:zt&&N.morphTexture!==null,outputColorSpace:Pt===null?s.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:$t.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:It,matcap:ne,envMap:ae,envMapMode:ae&&B.mapping,envMapPMREM:Xt,envMapMaxLod:Xt?At.length-1:null,envMapSize:Xt?At[0].width:null,aoMap:Ie,lightMap:Me,bumpMap:qe,normalMap:pe,displacementMap:pi,emissiveMap:Te,normalMapObjectSpace:pe&&_.normalMapType===eh,normalMapTangentSpace:pe&&_.normalMapType===Ks,packedNormalMap:pe&&_.normalMapType===Ks&&vm(_.normalMap.format),metalnessMap:ti,roughnessMap:ei,anisotropy:ii,anisotropyMap:Nt,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:ni,diffuseRoughnessMap:nt,dispersion:ue,retroreflection:de,iridescence:ft,iridescenceMap:j,iridescenceThicknessMap:at,sheen:Se,sheenColorMap:ut,sheenRoughnessMap:Y,specularMap:K,specularColorMap:lt,specularIntensityMap:P,transmission:Lt,transmissionMap:J,thicknessMap:q,gradientMap:ct,opaque:_.transparent===!1&&_.blending===$n&&_.alphaToCoverage===!1,alphaMap:rt,alphaTest:ot,alphaHash:Tt,combine:_.combine,mapUv:It&&m(_.map.channel),aoMapUv:Ie&&m(_.aoMap.channel),lightMapUv:Me&&m(_.lightMap.channel),bumpMapUv:qe&&m(_.bumpMap.channel),normalMapUv:pe&&m(_.normalMap.channel),displacementMapUv:pi&&m(_.displacementMap.channel),emissiveMapUv:Te&&m(_.emissiveMap.channel),metalnessMapUv:ti&&m(_.metalnessMap.channel),roughnessMapUv:ei&&m(_.roughnessMap.channel),anisotropyMapUv:Nt&&m(_.anisotropyMap.channel),clearcoatMapUv:A&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:at&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:Y&&m(_.sheenRoughnessMap.channel),specularMapUv:K&&m(_.specularMap.channel),specularColorMapUv:lt&&m(_.specularColorMap.channel),specularIntensityMapUv:P&&m(_.specularIntensityMap.channel),transmissionMapUv:J&&m(_.transmissionMap.channel),thicknessMapUv:q&&m(_.thicknessMap.channel),alphaMapUv:rt&&m(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(pe||ii),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(It||rt),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&pe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_t,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:wt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:U.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:It&&_.map.isVideoTexture===!0&&$t.getTransfer(_.map.colorSpace)===re,decodeVideoTextureEmissive:Te&&_.emissiveMap.isVideoTexture===!0&&$t.getTransfer(_.emissiveMap.colorSpace)===re,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===$e,flipSided:_.side===Be,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ht&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&_.extensions.multiDraw===!0||_e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function x(_){const y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(const L in _.defines)y.push(L),y.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(d(y,_),p(y,_),y.push(s.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function d(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function p(_,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){const y=h[_.type];let L;if(y){const R=_i[y];L=zh.clone(R.uniforms)}else L=_.uniforms;return L}function E(_,y){let L=u.get(y);return L!==void 0?++L.usedTimes:(L=new mm(s,y,_,n),c.push(L),u.set(y,L)),L}function b(_){if(--_.usedTimes===0){const y=c.indexOf(_);c[y]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:E,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:w}}function Sm(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function ym(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function dl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function fl(){const s=[];let t=0;const e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,g,x,d,p){let v=s[t];return v===void 0?(v={id:h.id,object:h,geometry:m,material:g,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:d,group:p},s[t]=v):(v.id=h.id,v.object=h,v.geometry=m,v.material=g,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=d,v.group=p),t++,v}function l(h,m,g,x,d,p,v){v.reversedDepth===!0&&(d=-d);const E=o(h,m,g,x,d,p);g.transmission>0?i.push(E):g.transparent===!0?n.push(E):e.push(E)}function c(h,m,g,x,d,p){const v=o(h,m,g,x,d,p);g.transmission>0?i.unshift(v):g.transparent===!0?n.unshift(v):e.unshift(v)}function u(h,m){e.length>1&&e.sort(h||ym),i.length>1&&i.sort(m||dl),n.length>1&&n.sort(m||dl)}function f(){for(let h=t,m=s.length;h<m;h++){const g=s[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:f,sort:u}}function bm(){let s=new WeakMap;function t(i,n){const r=s.get(i);let a;return r===void 0?(a=new fl,s.set(i,[a])):n>=r.length?(a=new fl,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function wm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Ft};break;case"SpotLight":e={position:new C,direction:new C,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function Em(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Tm=0;function Am(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Rm(s){const t=new wm,e=Em(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);const n=new C,r=new he,a=new he;function o(c){let u=0,f=0,h=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let m=0,g=0,x=0,d=0,p=0,v=0,E=0,b=0,T=0,w=0,_=0,y=0,L=0,R=0;c.sort(Am);for(let U=0,G=c.length;U<G;U++){const I=c[U],H=I.color,$=I.intensity,B=I.distance;let it=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===on?it=I.shadow.map.texture:it=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=H.r*$,f+=H.g*$,h+=H.b*$;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],$);R++}else if(I.isSunLight){const X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const tt=I.shadow,et=e.get(I);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),i.sunShadow[g]=et,i.sunShadowMap[g]=it;const wt=tt.getViewportCount();for(let Ot=0;Ot<wt;Ot++)i.sunShadowMatrix[x+Ot]=tt.getMatrix(Ot),i.sunShadowCascade[x+Ot]=tt._cascadeData[Ot];x+=wt,g++}i.sun[m]=X,m++}else if(I.isDirectionalLight){const X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const tt=I.shadow,et=e.get(I);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize=tt.mapSize,i.directionalShadow[d]=et,i.directionalShadowMap[d]=it,i.directionalShadowMatrix[d]=I.shadow.matrix,T++}i.directional[d]=X,d++}else if(I.isSpotLight){const X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(H).multiplyScalar($),X.distance=B,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[v]=X;const tt=I.shadow;if(I.map&&(i.spotLightMap[y]=I.map,y++,tt.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[v]=tt.matrix,I.castShadow){const et=e.get(I);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize=tt.mapSize,i.spotShadow[v]=et,i.spotShadowMap[v]=it,_++}v++}else if(I.isRectAreaLight){const X=t.get(I);X.color.copy(H).multiplyScalar($),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[E]=X,E++}else if(I.isPointLight){const X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){const tt=I.shadow,et=e.get(I);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize=tt.mapSize,et.shadowCameraNear=tt.camera.near,et.shadowCameraFar=tt.camera.far,i.pointShadow[p]=et,i.pointShadowMap[p]=it,i.pointShadowMatrix[p]=I.shadow.matrix,w++}i.point[p]=X,p++}else if(I.isHemisphereLight){const X=t.get(I);X.skyColor.copy(I.color).multiplyScalar($),X.groundColor.copy(I.groundColor).multiplyScalar($),i.hemi[b]=X,b++}}E>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const N=i.hash;(N.sunLength!==m||N.directionalLength!==d||N.pointLength!==p||N.spotLength!==v||N.rectAreaLength!==E||N.hemiLength!==b||N.numSunShadows!==g||N.numDirectionalShadows!==T||N.numPointShadows!==w||N.numSpotShadows!==_||N.numSpotMaps!==y||N.numLightProbes!==R)&&(i.sun.length=m,i.directional.length=d,i.spot.length=v,i.rectArea.length=E,i.point.length=p,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+y-L,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,N.sunLength=m,N.directionalLength=d,N.pointLength=p,N.spotLength=v,N.rectAreaLength=E,N.hemiLength=b,N.numSunShadows=g,N.numDirectionalShadows=T,N.numPointShadows=w,N.numSpotShadows=_,N.numSpotMaps=y,N.numLightProbes=R,i.version=Tm++)}function l(c,u){let f=0,h=0,m=0,g=0,x=0,d=0;const p=u.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){const b=c[v];if(b.isSunLight){const T=i.sun[f];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(p),f++}else if(b.isDirectionalLight){const T=i.directional[h];T.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(p),h++}else if(b.isSpotLight){const T=i.spot[g];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(p),g++}else if(b.isRectAreaLight){const T=i.rectArea[x];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){const T=i.point[m];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),m++}else if(b.isHemisphereLight){const T=i.hemi[d];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(p),d++}}}return{setup:o,setupView:l,state:i}}function pl(s){const t=new Rm(s),e=[],i=[],n=[];function r(f){u.camera=f,e.length=0,i.length=0,n.length=0}function a(f){f.isLightProbeGrid?n.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),n.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}const u={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Cm(s){let t=new WeakMap;function e(n,r=0){const a=t.get(n);let o;return a===void 0?(o=new pl(s),t.set(n,[o])):r>=a.length?(o=new pl(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const Pm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lm=`uniform sampler2D shadow_pass;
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
}`,Im=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],Dm=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],ml=new he,Xn=new C,Vr=new C;function Nm(s,t,e){let i=new is;const n=new Ct,r=new Ct,a=new ge,o=new Wh,l=new Xh,c={},u=e.maxTextureSize,f={[rn]:Be,[Be]:rn,[$e]:$e},h=new Yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:Pm,fragmentShader:Lm}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const g=new Ne;g.setAttribute("position",new Si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new vt(g,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bs;let p=this.type;this.render=function(w,_,y){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;this.type===El&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bs);const L=s.getRenderTarget(),R=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),U=s.state;U.setBlending(An),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const G=p!==this.type;G&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(H=>H.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,H=w.length;I<H;I++){const $=w[I],B=$.shadow;if(B===void 0){Dt("WebGLShadowMap:",$,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);const it=B.getFrameExtents();n.multiply(it),r.copy(B.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(r.x=Math.floor(u/it.x),n.x=r.x*it.x,B.mapSize.x=r.x),n.y>u&&(r.y=Math.floor(u/it.y),n.y=r.y*it.y,B.mapSize.y=r.y));const X=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||G===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===qn){if($.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Mi(n.x,n.y,{format:on,type:bi,minFilter:Ke,magFilter:Ke,generateMipmaps:!1}),B.map.texture.name=$.name+".shadowMap",B.map.depthTexture=new Dn(n.x,n.y,xi),B.map.depthTexture.name=$.name+".shadowMapDepth",B.map.depthTexture.format=Xi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ye,B.map.depthTexture.magFilter=ye}else $.isPointLight?(B.map=new Ja(n.x),B.map.depthTexture=new sc(n.x,yi)):(B.map=new Mi(n.x,n.y),B.map.depthTexture=new Dn(n.x,n.y,yi)),B.map.depthTexture.name=$.name+".shadowMap",B.map.depthTexture.format=Xi,this.type===Bs?(B.map.depthTexture.compareFunction=X?Vl:Hl,B.map.depthTexture.minFilter=Ke,B.map.depthTexture.magFilter=Ke):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ye,B.map.depthTexture.magFilter=ye);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);const tt=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();$.isPointLight!==!0&&B.updateMatrices($,y);const et=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:y.layers;for(let wt=0;wt<tt;wt++){const Ot=B.getCamera(wt);if($.isPointLight){const Z=B.camera,gt=B.matrix,St=$.distance||Z.far;St!==Z.far&&(Z.far=St,Z.updateProjectionMatrix()),Xn.setFromMatrixPosition($.matrixWorld),Z.position.copy(Xn),Vr.copy(Z.position),Vr.add(Im[wt]),Z.up.copy(Dm[wt]),Z.lookAt(Vr),Z.updateMatrixWorld(),gt.makeTranslation(-Xn.x,-Xn.y,-Xn.z),ml.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),B._frustum.setFromProjectionMatrix(ml,Z.coordinateSystem,Z.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,wt),s.clear();else{wt===0&&(s.setRenderTarget(B.map),s.clear());const Z=B.getViewport(wt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(a)}i=B.getFrustum(wt),b(_,y,Ot,$,et,this.type)}B.isPointLightShadow!==!0&&this.type===qn&&v(B,y),B.needsUpdate=!1}p=this.type,d.needsUpdate=!1,s.setRenderTarget(L,R,N)};function v(w,_){const y=t.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new Mi(n.x,n.y,{format:on,type:bi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(_,null,y,h,x,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(_,null,y,m,x,null)}function E(w,_,y,L){let R=null;const N=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)R=N;else if(R=y.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const U=R.uuid,G=_.uuid;let I=c[U];I===void 0&&(I={},c[U]=I);let H=I[G];H===void 0&&(H=R.clone(),I[G]=H,_.addEventListener("dispose",T)),R=H}if(R.visible=_.visible,R.wireframe=_.wireframe,L===qn?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:f[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const U=s.properties.get(R);U.light=y}return R}function b(w,_,y,L,R,N){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===qn)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);const I=t.update(w),H=w.material;if(Array.isArray(H)){const $=I.groups;for(let B=0,it=$.length;B<it;B++){const X=$[B],tt=H[X.materialIndex];if(tt&&tt.visible){const et=E(w,tt,L,N);w.onBeforeShadow(s,w,_,y,I,et,X),s.renderBufferDirect(y,null,I,et,w,X),w.onAfterShadow(s,w,_,y,I,et,X)}}}else if(H.visible){const $=E(w,H,L,N);w.onBeforeShadow(s,w,_,y,I,$,null),s.renderBufferDirect(y,null,I,$,w,null),w.onAfterShadow(s,w,_,y,I,$,null)}}const G=w.children;for(let I=0,H=G.length;I<H;I++)b(G[I],_,y,L,R,N)}function T(w){w.target.removeEventListener("dispose",T);for(const y in c){const L=c[y],R=w.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function Um(s,t){function e(){let P=!1;const J=new ge;let q=null;const ct=new ge(0,0,0,0);return{setMask:function(rt){q!==rt&&!P&&(s.colorMask(rt,rt,rt,rt),q=rt)},setLocked:function(rt){P=rt},setClear:function(rt,ot,Tt,Ht,st){st===!0&&(rt*=Ht,ot*=Ht,Tt*=Ht),J.set(rt,ot,Tt,Ht),ct.equals(J)===!1&&(s.clearColor(rt,ot,Tt,Ht),ct.copy(J))},reset:function(){P=!1,q=null,ct.set(-1,0,0,0)}}}function i(){let P=!1,J=!1,q=null,ct=null,rt=null;return{setReversed:function(ot){if(J!==ot){const Tt=t.get("EXT_clip_control");ot?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),J=ot;const Ht=rt;rt=null,this.setClear(Ht)}},getReversed:function(){return J},setTest:function(ot){ot?_t(s.DEPTH_TEST):zt(s.DEPTH_TEST)},setMask:function(ot){q!==ot&&!P&&(s.depthMask(ot),q=ot)},setFunc:function(ot){if(J&&(ot=uh[ot]),ct!==ot){switch(ot){case qr:s.depthFunc(s.NEVER);break;case Yr:s.depthFunc(s.ALWAYS);break;case $r:s.depthFunc(s.LESS);break;case Qn:s.depthFunc(s.LEQUAL);break;case Kr:s.depthFunc(s.EQUAL);break;case Zr:s.depthFunc(s.GEQUAL);break;case Jr:s.depthFunc(s.GREATER);break;case Qr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ct=ot}},setLocked:function(ot){P=ot},setClear:function(ot){rt!==ot&&(rt=ot,J&&(ot=1-ot),s.clearDepth(ot))},reset:function(){P=!1,q=null,ct=null,rt=null,J=!1}}}function n(){let P=!1,J=null,q=null,ct=null,rt=null,ot=null,Tt=null,Ht=null,st=null;return{setTest:function(At){P||(At?_t(s.STENCIL_TEST):zt(s.STENCIL_TEST))},setMask:function(At){J!==At&&!P&&(s.stencilMask(At),J=At)},setFunc:function(At,Gt,pt){(q!==At||ct!==Gt||rt!==pt)&&(s.stencilFunc(At,Gt,pt),q=At,ct=Gt,rt=pt)},setOp:function(At,Gt,pt){(ot!==At||Tt!==Gt||Ht!==pt)&&(s.stencilOp(At,Gt,pt),ot=At,Tt=Gt,Ht=pt)},setLocked:function(At){P=At},setClear:function(At){st!==At&&(s.clearStencil(At),st=At)},reset:function(){P=!1,J=null,q=null,ct=null,rt=null,ot=null,Tt=null,Ht=null,st=null}}}const r=new e,a=new i,o=new n;let l={};const c=new WeakMap;let u={},f={},h={},m=new WeakMap,g=[],x=null,d=!1,p=null,v=null,E=null,b=null,T=null,w=null,_=null,y=new Ft(0,0,0),L=0,R=!1,N=null,U=null,G=null,I=null,H=null;const $=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,it=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=it>=1):X.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=it>=2);let tt=null,et={};const wt=s.getParameter(s.SCISSOR_BOX),Ot=s.getParameter(s.VIEWPORT),Z=new ge().fromArray(wt),gt=new ge().fromArray(Ot);function St(P,J,q,ct){const rt=new Uint8Array(4),ot=s.createTexture();s.bindTexture(P,ot),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Tt=0;Tt<q;Tt++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(J,0,s.RGBA,1,1,ct,0,s.RGBA,s.UNSIGNED_BYTE,rt):s.texImage2D(J+Tt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,rt);return ot}const Pt={};Pt[s.TEXTURE_2D]=St(s.TEXTURE_2D,s.TEXTURE_2D,1),Pt[s.TEXTURE_CUBE_MAP]=St(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[s.TEXTURE_2D_ARRAY]=St(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pt[s.TEXTURE_3D]=St(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(s.DEPTH_TEST),a.setFunc(Qn),qe(!1),pe(po),_t(s.CULL_FACE),Ie(An);function _t(P){u[P]!==!0&&(s.enable(P),u[P]=!0)}function zt(P){u[P]!==!1&&(s.disable(P),u[P]=!1)}function _e(P,J){return h[P]!==J?(s.bindFramebuffer(P,J),h[P]=J,P===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=J),P===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=J),!0):!1}function It(P,J){let q=g,ct=!1;if(P){q=m.get(J),q===void 0&&(q=[],m.set(J,q));const rt=P.textures;if(q.length!==rt.length||q[0]!==s.COLOR_ATTACHMENT0){for(let ot=0,Tt=rt.length;ot<Tt;ot++)q[ot]=s.COLOR_ATTACHMENT0+ot;q.length=rt.length,ct=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,ct=!0);ct&&s.drawBuffers(q)}function ne(P){return x!==P?(s.useProgram(P),x=P,!0):!1}const ae={[Tn]:s.FUNC_ADD,[Nc]:s.FUNC_SUBTRACT,[Uc]:s.FUNC_REVERSE_SUBTRACT};ae[Fc]=s.MIN,ae[Oc]=s.MAX;const Xt={[kc]:s.ZERO,[Bc]:s.ONE,[zc]:s.SRC_COLOR,[Tl]:s.SRC_ALPHA,[qc]:s.SRC_ALPHA_SATURATE,[Wc]:s.DST_COLOR,[Hc]:s.DST_ALPHA,[Gc]:s.ONE_MINUS_SRC_COLOR,[Al]:s.ONE_MINUS_SRC_ALPHA,[Xc]:s.ONE_MINUS_DST_COLOR,[Vc]:s.ONE_MINUS_DST_ALPHA,[Yc]:s.CONSTANT_COLOR,[$c]:s.ONE_MINUS_CONSTANT_COLOR,[Kc]:s.CONSTANT_ALPHA,[Zc]:s.ONE_MINUS_CONSTANT_ALPHA};function Ie(P,J,q,ct,rt,ot,Tt,Ht,st,At){if(P===An){d===!0&&(zt(s.BLEND),d=!1);return}if(d===!1&&(_t(s.BLEND),d=!0),P!==Dc){if(P!==p||At!==R){if((v!==Tn||T!==Tn)&&(s.blendEquation(s.FUNC_ADD),v=Tn,T=Tn),At)switch(P){case $n:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mo:s.blendFunc(s.ONE,s.ONE);break;case go:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _o:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Qt("WebGLState: Invalid blending: ",P);break}else switch(P){case $n:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case mo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case go:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _o:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",P);break}E=null,b=null,w=null,_=null,y.set(0,0,0),L=0,p=P,R=At}return}rt=rt||J,ot=ot||q,Tt=Tt||ct,(J!==v||rt!==T)&&(s.blendEquationSeparate(ae[J],ae[rt]),v=J,T=rt),(q!==E||ct!==b||ot!==w||Tt!==_)&&(s.blendFuncSeparate(Xt[q],Xt[ct],Xt[ot],Xt[Tt]),E=q,b=ct,w=ot,_=Tt),(Ht.equals(y)===!1||st!==L)&&(s.blendColor(Ht.r,Ht.g,Ht.b,st),y.copy(Ht),L=st),p=P,R=!1}function Me(P,J){P.side===$e?zt(s.CULL_FACE):_t(s.CULL_FACE);let q=P.side===Be;J&&(q=!q),qe(q),P.blending===$n&&P.transparent===!1?Ie(An):Ie(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const ct=P.stencilWrite;o.setTest(ct),ct&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Te(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?_t(s.SAMPLE_ALPHA_TO_COVERAGE):zt(s.SAMPLE_ALPHA_TO_COVERAGE)}function qe(P){N!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),N=P)}function pe(P){P!==Lc?(_t(s.CULL_FACE),P!==U&&(P===po?s.cullFace(s.BACK):P===Ic?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):zt(s.CULL_FACE),U=P}function pi(P){P!==G&&(B&&s.lineWidth(P),G=P)}function Te(P,J,q){P?(_t(s.POLYGON_OFFSET_FILL),(I!==J||H!==q)&&(I=J,H=q,a.getReversed()&&(J=-J,q=-q),s.polygonOffset(J,q))):zt(s.POLYGON_OFFSET_FILL)}function ti(P){P?_t(s.SCISSOR_TEST):zt(s.SCISSOR_TEST)}function ei(P){P===void 0&&(P=s.TEXTURE0+$-1),tt!==P&&(s.activeTexture(P),tt=P)}function ii(P,J,q){q===void 0&&(tt===null?q=s.TEXTURE0+$-1:q=tt);let ct=et[q];ct===void 0&&(ct={type:void 0,texture:void 0},et[q]=ct),(ct.type!==P||ct.texture!==J)&&(tt!==q&&(s.activeTexture(q),tt=q),s.bindTexture(P,J||Pt[P]),ct.type=P,ct.texture=J)}function F(){const P=et[tt];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ni(){try{s.compressedTexImage2D(...arguments)}catch(P){Qt("WebGLState:",P)}}function ue(){try{s.compressedTexImage3D(...arguments)}catch(P){Qt("WebGLState:",P)}}function de(){try{s.texSubImage2D(...arguments)}catch(P){Qt("WebGLState:",P)}}function ft(){try{s.texSubImage3D(...arguments)}catch(P){Qt("WebGLState:",P)}}function Se(){try{s.compressedTexSubImage2D(...arguments)}catch(P){Qt("WebGLState:",P)}}function Lt(){try{s.compressedTexSubImage3D(...arguments)}catch(P){Qt("WebGLState:",P)}}function Nt(){try{s.texStorage2D(...arguments)}catch(P){Qt("WebGLState:",P)}}function A(){try{s.texStorage3D(...arguments)}catch(P){Qt("WebGLState:",P)}}function M(){try{s.texImage2D(...arguments)}catch(P){Qt("WebGLState:",P)}}function k(){try{s.texImage3D(...arguments)}catch(P){Qt("WebGLState:",P)}}function nt(P){return f[P]!==void 0?f[P]:s.getParameter(P)}function j(P,J){f[P]!==J&&(s.pixelStorei(P,J),f[P]=J)}function at(P){Z.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function ut(P){gt.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),gt.copy(P))}function Y(P,J){let q=c.get(J);q===void 0&&(q=new WeakMap,c.set(J,q));let ct=q.get(P);ct===void 0&&(ct=s.getUniformBlockIndex(J,P.name),s.uniformBlockBinding(J,ct,ct),q.set(P,ct))}function K(P,J,q){const rt=c.get(J).get(P);l[rt]!==q&&(s.bindBufferBase(s.UNIFORM_BUFFER,rt,q),l[rt]=q)}function lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},f={},tt=null,et={},h={},l={},m=new WeakMap,g=[],x=null,d=!1,p=null,v=null,E=null,b=null,T=null,w=null,_=null,y=new Ft(0,0,0),L=0,R=!1,N=null,U=null,G=null,I=null,H=null,Z.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:zt,bindFramebuffer:_e,drawBuffers:It,useProgram:ne,setBlending:Ie,setMaterial:Me,setFlipSided:qe,setCullFace:pe,setLineWidth:pi,setPolygonOffset:Te,setScissorTest:ti,activeTexture:ei,bindTexture:ii,unbindTexture:F,compressedTexImage2D:ni,compressedTexImage3D:ue,texImage2D:M,texImage3D:k,pixelStorei:j,getParameter:nt,updateUBOMapping:Y,uniformBlockBinding:K,texStorage2D:Nt,texStorage3D:A,texSubImage2D:de,texSubImage3D:ft,compressedTexSubImage2D:Se,compressedTexSubImage3D:Lt,scissor:at,viewport:ut,reset:lt}}function Fm(s,t,e,i,n,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,u=new WeakMap,f=new Set;let h;const m=new WeakMap,g=new Set,x=new FinalizationRegistry(A=>g.delete(A));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,M){return d?new OffscreenCanvas(A,M):Qs("canvas")}function v(A,M,k){let nt=1;const j=Nt(A);if((j.width>k||j.height>k)&&(nt=k/Math.max(j.width,j.height)),nt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const at=Math.floor(nt*j.width),ut=Math.floor(nt*j.height);h===void 0&&(h=p(at,ut));const Y=M?p(at,ut):h;return Y.width=at,Y.height=ut,Y.getContext("2d").drawImage(A,0,0,at,ut),Dt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+at+"x"+ut+")."),Y}else return"data"in A&&Dt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function E(A){return A.generateMipmaps}function b(A){s.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(A,M,k,nt,j,at=!1){if(A!==null){if(s[A]!==void 0)return s[A];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ut;nt&&(ut=t.get("EXT_texture_norm16"),ut||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=M;if(M===s.RED&&(k===s.FLOAT&&(Y=s.R32F),k===s.HALF_FLOAT&&(Y=s.R16F),k===s.UNSIGNED_BYTE&&(Y=s.R8),k===s.UNSIGNED_SHORT&&ut&&(Y=ut.R16_EXT),k===s.SHORT&&ut&&(Y=ut.R16_SNORM_EXT)),M===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(Y=s.R8UI),k===s.UNSIGNED_SHORT&&(Y=s.R16UI),k===s.UNSIGNED_INT&&(Y=s.R32UI),k===s.BYTE&&(Y=s.R8I),k===s.SHORT&&(Y=s.R16I),k===s.INT&&(Y=s.R32I)),M===s.RG&&(k===s.FLOAT&&(Y=s.RG32F),k===s.HALF_FLOAT&&(Y=s.RG16F),k===s.UNSIGNED_BYTE&&(Y=s.RG8),k===s.UNSIGNED_SHORT&&ut&&(Y=ut.RG16_EXT),k===s.SHORT&&ut&&(Y=ut.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(Y=s.RG8UI),k===s.UNSIGNED_SHORT&&(Y=s.RG16UI),k===s.UNSIGNED_INT&&(Y=s.RG32UI),k===s.BYTE&&(Y=s.RG8I),k===s.SHORT&&(Y=s.RG16I),k===s.INT&&(Y=s.RG32I)),M===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),k===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),k===s.UNSIGNED_INT&&(Y=s.RGB32UI),k===s.BYTE&&(Y=s.RGB8I),k===s.SHORT&&(Y=s.RGB16I),k===s.INT&&(Y=s.RGB32I)),M===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),k===s.UNSIGNED_INT&&(Y=s.RGBA32UI),k===s.BYTE&&(Y=s.RGBA8I),k===s.SHORT&&(Y=s.RGBA16I),k===s.INT&&(Y=s.RGBA32I)),M===s.RGB&&(k===s.UNSIGNED_SHORT&&ut&&(Y=ut.RGB16_EXT),k===s.SHORT&&ut&&(Y=ut.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),M===s.RGBA){const K=at?Js:$t.getTransfer(j);k===s.FLOAT&&(Y=s.RGBA32F),k===s.HALF_FLOAT&&(Y=s.RGBA16F),k===s.UNSIGNED_BYTE&&(Y=K===re?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&ut&&(Y=ut.RGBA16_EXT),k===s.SHORT&&ut&&(Y=ut.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(A,M){let k;return A?M===null||M===yi||M===In?k=s.DEPTH24_STENCIL8:M===xi?k=s.DEPTH32F_STENCIL8:M===ts&&(k=s.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===yi||M===In?k=s.DEPTH_COMPONENT24:M===xi?k=s.DEPTH_COMPONENT32F:M===ts&&(k=s.DEPTH_COMPONENT16),k}function y(A,M){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==ye&&A.minFilter!==Ke?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function L(A){const M=new WeakRef(A);i.get(A).__ref=M,g.add(M),x.register(A,M,M)}function R(A){const M=i.get(A).__ref;M!==void 0&&(g.delete(M),x.unregister(M))}function N(A){G(A.target)}function U(A){I(A.target)}function G(A){A.removeEventListener("dispose",N),R(A),$(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&f.delete(A)}function I(A){A.removeEventListener("dispose",U),R(A),it(A)}function H(){for(const A of g){const M=A.deref();M!==void 0&&(M.isRenderTarget===!0?I(M):G(M))}g.clear(),f.clear()}function $(A){const M=i.get(A);if(M.__webglInit===void 0)return;const k=A.source,nt=m.get(k);if(nt){const j=nt[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(A),Object.keys(nt).length===0&&m.delete(k)}i.remove(A)}function B(A){const M=i.get(A);s.deleteTexture(M.__webglTexture);const k=A.source,nt=m.get(k);delete nt[M.__cacheKey],a.memory.textures--}function it(A){const M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();const k=A.depthTexture;if(k&&k.renderTarget===A&&G(k),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let at=0;at<M.__webglFramebuffer[j].length;at++)s.deleteFramebuffer(M.__webglFramebuffer[j][at]);else s.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)s.deleteFramebuffer(M.__webglFramebuffer[j]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const nt=A.textures;for(let j=0,at=nt.length;j<at;j++){const ut=i.get(nt[j]);ut.__webglTexture&&(s.deleteTexture(ut.__webglTexture),a.memory.textures--),i.remove(nt[j])}i.remove(A)}let X=0;function tt(){X=0}function et(){return X}function wt(A){X=A}function Ot(){const A=X;return A>=n.maxTextures&&Dt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,A}function Z(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function gt(A,M){const k=i.get(A);if(A.isVideoTexture&&Se(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const nt=A.image;if(nt===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(k,A,M);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+M)}function St(A,M){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Me(k,A,M);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+M)}function Pt(A,M){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Me(k,A,M);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+M)}function _t(A,M){const k=i.get(A);if(A.version>0&&k.__version!==A.version){qe(k,A,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+M)}const zt={[an]:s.REPEAT,[Li]:s.CLAMP_TO_EDGE,[jr]:s.MIRRORED_REPEAT},_e={[ye]:s.NEAREST,[jc]:s.NEAREST_MIPMAP_NEAREST,[ls]:s.NEAREST_MIPMAP_LINEAR,[Ke]:s.LINEAR,[gr]:s.LINEAR_MIPMAP_NEAREST,[Vi]:s.LINEAR_MIPMAP_LINEAR},It={[nh]:s.NEVER,[Wl]:s.ALWAYS,[sh]:s.LESS,[Hl]:s.LEQUAL,[rh]:s.EQUAL,[Vl]:s.GEQUAL,[ah]:s.GREATER,[oh]:s.NOTEQUAL};function ne(A,M){if(M.type===xi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Ke||M.magFilter===gr||M.magFilter===ls||M.magFilter===Vi||M.minFilter===Ke||M.minFilter===gr||M.minFilter===ls||M.minFilter===Vi)&&Dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,zt[M.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,zt[M.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,zt[M.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,_e[M.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,_e[M.minFilter]),M.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,It[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ye||M.minFilter!==ls&&M.minFilter!==Vi||M.type===xi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ae(A,M){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",N),L(M));const nt=M.source;let j=m.get(nt);j===void 0&&(j={},m.set(nt,j));const at=Z(M);if(at!==A.__cacheKey){j[at]===void 0&&(j[at]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),j[at].usedTimes++;const ut=j[A.__cacheKey];ut!==void 0&&(j[A.__cacheKey].usedTimes--,ut.usedTimes===0&&B(M)),A.__cacheKey=at,A.__webglTexture=j[at].texture}return k}function Xt(A,M,k){return Math.floor(Math.floor(A/k)/M)}function Ie(A,M,k,nt){const at=A.updateRanges;if(at.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,k,nt,M.data);else{at.sort((P,J)=>P.start-J.start);let ut=0;for(let P=1;P<at.length;P++){const J=at[ut],q=at[P],ct=J.start+J.count,rt=Xt(q.start,M.width,4),ot=Xt(J.start,M.width,4);q.start<=ct+1&&rt===ot&&Xt(q.start+q.count-1,M.width,4)===rt?J.count=Math.max(J.count,q.start+q.count-J.start):(++ut,at[ut]=q)}at.length=ut+1;const Y=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),lt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let P=0,J=at.length;P<J;P++){const q=at[P],ct=Math.floor(q.start/4),rt=Math.ceil(q.count/4),ot=ct%M.width,Tt=Math.floor(ct/M.width),Ht=rt,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(s.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(s.TEXTURE_2D,0,ot,Tt,Ht,st,k,nt,M.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Y),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,lt)}}function Me(A,M,k){let nt=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(nt=s.TEXTURE_3D);const j=ae(A,M),at=M.source;e.bindTexture(nt,A.__webglTexture,s.TEXTURE0+k);const ut=i.get(at);if(at.version!==ut.__version||j===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const st=$t.getPrimaries($t.workingColorSpace),At=M.colorSpace===Pi?null:$t.getPrimaries(M.colorSpace),Gt=M.colorSpace===Pi||st===At?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let K=v(M.image,!1,n.maxTextureSize);K=Lt(M,K);const lt=r.convert(M.format,M.colorSpace),P=r.convert(M.type);let J=w(M.internalFormat,lt,P,M.normalized,M.colorSpace,M.isVideoTexture);ne(nt,M);let q;const ct=M.mipmaps,rt=M.isVideoTexture!==!0,ot=ut.__version===void 0||j===!0,Tt=at.dataReady,Ht=y(M,K);if(M.isDepthTexture)J=_(M.format===Wi,M.type),ot&&(rt?e.texStorage2D(s.TEXTURE_2D,1,J,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,J,K.width,K.height,0,lt,P,null));else if(M.isDataTexture)if(ct.length>0){rt&&ot&&e.texStorage2D(s.TEXTURE_2D,Ht,J,ct[0].width,ct[0].height);for(let st=0,At=ct.length;st<At;st++)q=ct[st],rt?Tt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,q.width,q.height,lt,P,q.data):e.texImage2D(s.TEXTURE_2D,st,J,q.width,q.height,0,lt,P,q.data);M.generateMipmaps=!1}else rt?(ot&&e.texStorage2D(s.TEXTURE_2D,Ht,J,K.width,K.height),Tt&&Ie(M,K,lt,P)):e.texImage2D(s.TEXTURE_2D,0,J,K.width,K.height,0,lt,P,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){rt&&ot&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ht,J,ct[0].width,ct[0].height,K.depth);for(let st=0,At=ct.length;st<At;st++)if(q=ct[st],M.format!==vi)if(lt!==null)if(rt){if(Tt)if(M.layerUpdates.size>0){const Gt=$o(q.width,q.height,M.format,M.type);for(const pt of M.layerUpdates){const se=q.data.subarray(pt*Gt/q.data.BYTES_PER_ELEMENT,(pt+1)*Gt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,pt,q.width,q.height,1,lt,se)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,K.depth,lt,q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,J,q.width,q.height,K.depth,0,q.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Tt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,K.depth,lt,P,q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,J,q.width,q.height,K.depth,0,lt,P,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{rt&&ot&&e.texStorage2D(s.TEXTURE_2D,Ht,J,ct[0].width,ct[0].height);for(let st=0,At=ct.length;st<At;st++)q=ct[st],M.format!==vi?lt!==null?rt?Tt&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,q.width,q.height,lt,q.data):e.compressedTexImage2D(s.TEXTURE_2D,st,J,q.width,q.height,0,q.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Tt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,q.width,q.height,lt,P,q.data):e.texImage2D(s.TEXTURE_2D,st,J,q.width,q.height,0,lt,P,q.data)}else if(M.isDataArrayTexture)if(rt){if(ot&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ht,J,K.width,K.height,K.depth),Tt)if(M.layerUpdates.size>0){const st=$o(K.width,K.height,M.format,M.type);for(const At of M.layerUpdates){const Gt=K.data.subarray(At*st/K.data.BYTES_PER_ELEMENT,(At+1)*st/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,At,K.width,K.height,1,lt,P,Gt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,lt,P,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,J,K.width,K.height,K.depth,0,lt,P,K.data);else if(M.isData3DTexture)rt?(ot&&e.texStorage3D(s.TEXTURE_3D,Ht,J,K.width,K.height,K.depth),Tt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,lt,P,K.data)):e.texImage3D(s.TEXTURE_3D,0,J,K.width,K.height,K.depth,0,lt,P,K.data);else if(M.isFramebufferTexture){if(ot)if(rt)e.texStorage2D(s.TEXTURE_2D,Ht,J,K.width,K.height);else{let st=K.width,At=K.height;for(let Gt=0;Gt<Ht;Gt++)e.texImage2D(s.TEXTURE_2D,Gt,J,st,At,0,lt,P,null),st>>=1,At>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in s){const st=s.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),K.parentNode!==st){st.appendChild(K),f.add(M),st.onpaint=At=>{const Gt=At.changedElements;for(const pt of f)Gt.includes(pt.image)&&(pt.needsUpdate=!0)},st.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,K);else{const Gt=s.RGBA,pt=s.RGBA,se=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Gt,pt,se,K)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ct.length>0){if(rt&&ot){const st=Nt(ct[0]);e.texStorage2D(s.TEXTURE_2D,Ht,J,st.width,st.height)}for(let st=0,At=ct.length;st<At;st++)q=ct[st],rt?Tt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,lt,P,q):e.texImage2D(s.TEXTURE_2D,st,J,lt,P,q);M.generateMipmaps=!1}else if(rt){if(ot){const st=Nt(K);e.texStorage2D(s.TEXTURE_2D,Ht,J,st.width,st.height)}Tt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt,P,K)}else e.texImage2D(s.TEXTURE_2D,0,J,lt,P,K);E(M)&&M.mipmapsAutoUpdate===!0&&b(nt),ut.__version=at.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function qe(A,M,k){if(M.image.length!==6)return;const nt=ae(A,M),j=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+k);const at=i.get(j);if(j.version!==at.__version||nt===!0){e.activeTexture(s.TEXTURE0+k);const ut=$t.getPrimaries($t.workingColorSpace),Y=M.colorSpace===Pi?null:$t.getPrimaries(M.colorSpace),K=M.colorSpace===Pi||ut===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const lt=M.isCompressedTexture||M.image[0].isCompressedTexture,P=M.image[0]&&M.image[0].isDataTexture,J=[];for(let pt=0;pt<6;pt++)!lt&&!P?J[pt]=v(M.image[pt],!0,n.maxCubemapSize):J[pt]=P?M.image[pt].image:M.image[pt],J[pt]=Lt(M,J[pt]);const q=J[0],ct=r.convert(M.format,M.colorSpace),rt=r.convert(M.type);let ot=w(M.internalFormat,ct,rt,M.normalized,M.colorSpace);const Tt=M.isVideoTexture!==!0,Ht=at.__version===void 0||nt===!0,st=j.dataReady;let At=y(M,q);ne(s.TEXTURE_CUBE_MAP,M);let Gt;if(M.isDepthTexture){if(ot=_(M.format===Wi,M.type),Ht)if(Tt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ot,q.width,q.height);else for(let pt=0;pt<6;pt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ot,q.width,q.height,0,ct,rt,null)}else if(lt){Tt&&Ht&&e.texStorage2D(s.TEXTURE_CUBE_MAP,At,ot,q.width,q.height);for(let pt=0;pt<6;pt++){Gt=J[pt].mipmaps;for(let se=0;se<Gt.length;se++){const Ae=Gt[se];M.format!==vi?ct!==null?Tt?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,se,0,0,Ae.width,Ae.height,ct,Ae.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,se,ot,Ae.width,Ae.height,0,Ae.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,se,0,0,Ae.width,Ae.height,ct,rt,Ae.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,se,ot,Ae.width,Ae.height,0,ct,rt,Ae.data)}}}else{if(Gt=M.mipmaps,Tt&&Ht){Gt.length>0&&At++;const pt=Nt(J[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,At,ot,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(P){Tt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,J[pt].width,J[pt].height,ct,rt,J[pt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ot,J[pt].width,J[pt].height,0,ct,rt,J[pt].data);for(let se=0;se<Gt.length;se++){const Ui=Gt[se].image[pt].image;Tt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,se+1,0,0,Ui.width,Ui.height,ct,rt,Ui.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,se+1,ot,Ui.width,Ui.height,0,ct,rt,Ui.data)}}else{Tt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,ct,rt,J[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ot,ct,rt,J[pt]);for(let se=0;se<Gt.length;se++){const Ae=Gt[se];Tt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,se+1,0,0,ct,rt,Ae.image[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,se+1,ot,ct,rt,Ae.image[pt])}}}E(M)&&M.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),at.__version=j.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function pe(A,M,k,nt,j,at){const ut=r.convert(k.format,k.colorSpace),Y=r.convert(k.type),K=w(k.internalFormat,ut,Y,k.normalized,k.colorSpace),lt=i.get(M),P=i.get(k);if(P.__renderTarget=M,!lt.__hasExternalTextures){const J=Math.max(1,M.width>>at),q=Math.max(1,M.height>>at);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,at,K,J,q,M.depth,0,ut,Y,null):e.texImage2D(j,at,K,J,q,0,ut,Y,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),ft(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,j,P.__webglTexture,0,de(M)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,j,P.__webglTexture,at),e.bindFramebuffer(s.FRAMEBUFFER,null)}function pi(A,M,k){if(s.bindRenderbuffer(s.RENDERBUFFER,A),M.depthBuffer){const nt=M.depthTexture,j=nt&&nt.isDepthTexture?nt.type:null,at=_(M.stencilBuffer,j),ut=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ft(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de(M),at,M.width,M.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,de(M),at,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,at,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,A)}else{const nt=M.textures;for(let j=0;j<nt.length;j++){const at=nt[j],ut=r.convert(at.format,at.colorSpace),Y=r.convert(at.type),K=w(at.internalFormat,ut,Y,at.normalized,at.colorSpace);ft(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de(M),K,M.width,M.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,de(M),K,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,K,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Te(A,M,k){const nt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=i.get(M.depthTexture);j.__renderTarget=M;const at=nt?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||at.width!==M.width||at.height!==M.height)&&(at.width=M.width,at.height=M.height,M.depthTexture.needsUpdate=!0),nt?_t(M.depthTexture,0):gt(M.depthTexture,0);const ut=j.__webglTexture,Y=de(M),K=nt?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,lt=M.depthTexture.format===Wi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===Xi)ft(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,K,ut,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,lt,K,ut,0);else if(M.depthTexture.format===Wi)ft(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,K,ut,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,lt,K,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ti(A){const M=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const nt=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),nt){const j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,nt.removeEventListener("dispose",j)};nt.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=nt}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let nt=0;nt<6;nt++)Te(M.__webglFramebuffer[nt],A,nt);else A.texture.mipmaps.length>0?Te(M.__webglFramebuffer[0],A,0):Te(M.__webglFramebuffer,A,0);else if(k){M.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[nt]),M.__webglDepthbuffer[nt]===void 0)M.__webglDepthbuffer[nt]=s.createRenderbuffer(),pi(M.__webglDepthbuffer[nt],A,!1);else{const j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=M.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,at)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),pi(M.__webglDepthbuffer,A,!1);else{const j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,at)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ei(A,M,k){const nt=i.get(A);M!==void 0&&pe(nt.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&ti(A)}function ii(A){const M=A.texture,k=i.get(A),nt=i.get(M);A.addEventListener("dispose",U),L(A);const j=A.textures,at=A.isWebGLCubeRenderTarget===!0,ut=j.length>1;if(ut||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=M.version,a.memory.textures++),at){k.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0){k.__webglFramebuffer[Y]=[];for(let K=0;K<M.mipmaps.length;K++)k.__webglFramebuffer[Y][K]=s.createFramebuffer()}else k.__webglFramebuffer[Y]=s.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let Y=0;Y<M.mipmaps.length;Y++)k.__webglFramebuffer[Y]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(ut)for(let Y=0,K=j.length;Y<K;Y++){const lt=i.get(j[Y]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&ft(A)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Y=0;Y<j.length;Y++){const K=j[Y];k.__webglColorRenderbuffer[Y]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[Y]);const lt=r.convert(K.format,K.colorSpace),P=r.convert(K.type),J=w(K.internalFormat,lt,P,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),q=de(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,J,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,k.__webglColorRenderbuffer[Y])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),pi(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(at){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),ne(s.TEXTURE_CUBE_MAP,M);for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)pe(k.__webglFramebuffer[Y][K],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else pe(k.__webglFramebuffer[Y],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);E(M)?b(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let Y=0,K=j.length;Y<K;Y++){const lt=j[Y],P=i.get(lt);let J=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,P.__webglTexture),ne(J,lt),pe(k.__webglFramebuffer,A,lt,s.COLOR_ATTACHMENT0+Y,J,0),E(lt)&&b(J)}e.unbindTexture()}else{let Y=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Y=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Y,nt.__webglTexture),ne(Y,M),M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)pe(k.__webglFramebuffer[K],A,M,s.COLOR_ATTACHMENT0,Y,K);else pe(k.__webglFramebuffer,A,M,s.COLOR_ATTACHMENT0,Y,0);E(M)?b(Y):M.mipmaps.length>0&&s.texParameteri(Y,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&ti(A)}function F(A){const M=A.textures;for(let k=0,nt=M.length;k<nt;k++){const j=M[k];if(E(j)&&j.mipmapsAutoUpdate===!0){const at=T(A),ut=i.get(j).__webglTexture;e.bindTexture(at,ut),b(at),e.unbindTexture()}}}const ni=[];function ue(A){if(A.samples>0){if(ft(A)===!1){const M=A.textures,k=A.width,nt=A.height;let j=s.COLOR_BUFFER_BIT;const at=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=i.get(A),Y=M.length>1;if(Y)for(let lt=0;lt<M.length;lt++)e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let lt=0;lt<M.length;lt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),Y){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);const P=i.get(M[lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,P,0)}s.blitFramebuffer(0,0,k,nt,0,0,k,nt,j,s.NEAREST),l===!0&&(ni.length=0,ni.push(s.COLOR_ATTACHMENT0+lt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ni.push(at),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ni))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Y)for(let lt=0;lt<M.length;lt++){e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);const P=i.get(M[lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,P,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const M=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function de(A){return Math.min(n.maxSamples,A.samples)}function ft(A){const M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Se(A){const M=a.render.frame;u.get(A)!==M&&(u.set(A,M),A.update())}function Lt(A,M){const k=A.colorSpace,nt=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Zs&&k!==Pi&&($t.getTransfer(k)===re?(nt!==vi||j!==je)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",k)),M}function Nt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=tt,this.getTextureUnits=et,this.setTextureUnits=wt,this.setTexture2D=gt,this.setTexture2DArray=St,this.setTexture3D=Pt,this.setTextureCube=_t,this.rebindTextures=ei,this.setupRenderTarget=ii,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=ti,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ft,this.dispose=H}function Om(s,t){function e(i,n=Pi){let r;const a=$t.getTransfer(n);if(i===je)return s.UNSIGNED_BYTE;if(i===ka)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Ba)return s.UNSIGNED_SHORT_5_5_5_1;if(i===kl)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Bl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fl)return s.BYTE;if(i===Ol)return s.SHORT;if(i===ts)return s.UNSIGNED_SHORT;if(i===Oa)return s.INT;if(i===yi)return s.UNSIGNED_INT;if(i===xi)return s.FLOAT;if(i===bi)return s.HALF_FLOAT;if(i===zl)return s.ALPHA;if(i===Gl)return s.RGB;if(i===vi)return s.RGBA;if(i===Xi)return s.DEPTH_COMPONENT;if(i===Wi)return s.DEPTH_STENCIL;if(i===za)return s.RED;if(i===Ga)return s.RED_INTEGER;if(i===on)return s.RG;if(i===Ha)return s.RG_INTEGER;if(i===Va)return s.RGBA_INTEGER;if(i===zs||i===Gs||i===Hs||i===Vs)if(a===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Gs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ta||i===ea||i===ia||i===na)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ea)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ia)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===na)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sa||i===ra||i===aa||i===oa||i===la||i===Ys||i===ca)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sa||i===ra)return a===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===aa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===oa)return r.COMPRESSED_R11_EAC;if(i===la)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ys)return r.COMPRESSED_RG11_EAC;if(i===ca)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ha||i===ua||i===da||i===fa||i===pa||i===ma||i===ga||i===_a||i===xa||i===va||i===Ma||i===Sa||i===ya||i===ba)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ha)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ua)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===da)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ma)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ga)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_a)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===va)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ma)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ya)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ba)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wa||i===Ea||i===Ta)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===wa)return a===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ea)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ta)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Aa||i===Ra||i===$s||i===Ca)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Aa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ra)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$s)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ca)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===In?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const km=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bm=`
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

}`;class zm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new rc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Yi({vertexShader:km,fragmentShader:Bm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new vt(new Jt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gm extends ln{constructor(t,e){super();const i=this;let n=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,m=null,g=null;const x=typeof XRWebGLBinding<"u",d=new zm,p={},v=e.getContextAttributes();let E=null,b=null;const T=[],w=[],_=new Ct;let y=null,L=null;const R=new ri;R.viewport=new ge;const N=new ri;N.viewport=new ge;const U=[R,N],G=new Zh;let I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let gt=T[Z];return gt===void 0&&(gt=new Er,T[Z]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Z){let gt=T[Z];return gt===void 0&&(gt=new Er,T[Z]=gt),gt.getGripSpace()},this.getHand=function(Z){let gt=T[Z];return gt===void 0&&(gt=new Er,T[Z]=gt),gt.getHandSpace()};function $(Z){const gt=w.indexOf(Z.inputSource);if(gt===-1)return;const St=T[gt];St!==void 0&&(St.update(Z.inputSource,Z.frame,c||a),St.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){n.removeEventListener("select",$),n.removeEventListener("selectstart",$),n.removeEventListener("selectend",$),n.removeEventListener("squeeze",$),n.removeEventListener("squeezestart",$),n.removeEventListener("squeezeend",$),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",it);for(let Z=0;Z<T.length;Z++){const gt=w[Z];gt!==null&&(w[Z]=null,T[Z].disconnect(gt))}I=null,H=null,d.reset();for(const Z in p)delete p[Z];if(t.setRenderTarget(E),m=null,h=null,f=null,n=null,b=null,Ot.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(_.width,_.height,!1),L!==null){const Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(n,e)),f},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(E=t.getRenderTarget(),n.addEventListener("select",$),n.addEventListener("selectstart",$),n.addEventListener("selectend",$),n.addEventListener("squeeze",$),n.addEventListener("squeezestart",$),n.addEventListener("squeezeend",$),n.addEventListener("end",B),n.addEventListener("inputsourceschange",it),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Pt=null,_t=null;v.depth&&(_t=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=v.stencil?Wi:Xi,Pt=v.stencil?In:yi);const zt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(zt),n.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new Mi(h.textureWidth,h.textureHeight,{format:vi,type:je,depthTexture:new Dn(h.textureWidth,h.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const St={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(n,e,St),n.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Mi(m.framebufferWidth,m.framebufferHeight,{format:vi,type:je,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Ot.setContext(n),Ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function it(Z){for(let gt=0;gt<Z.removed.length;gt++){const St=Z.removed[gt],Pt=w.indexOf(St);Pt>=0&&(w[Pt]=null,T[Pt].disconnect(St))}for(let gt=0;gt<Z.added.length;gt++){const St=Z.added[gt];let Pt=w.indexOf(St);if(Pt===-1){for(let zt=0;zt<T.length;zt++)if(zt>=w.length){w.push(St),Pt=zt;break}else if(w[zt]===null){w[zt]=St,Pt=zt;break}if(Pt===-1)break}const _t=T[Pt];_t&&_t.connect(St)}}function X(Z,gt){gt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(gt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let gt=Z.near,St=Z.far;d.texture!==null&&(d.depthNear>0&&(gt=d.depthNear),d.depthFar>0&&(St=d.depthFar)),G.near=N.near=R.near=gt,G.far=N.far=R.far=St,(I!==G.near||H!==G.far)&&(n.updateRenderState({depthNear:G.near,depthFar:G.far}),I=G.near,H=G.far),G.layers.mask=Z.layers.mask|6,R.layers.mask=G.layers.mask&-5,N.layers.mask=G.layers.mask&-3;const Pt=Z.parent,_t=G.cameras;X(G,Pt);for(let zt=0;zt<_t.length;zt++)X(_t[zt],Pt);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),tt(Z,G,Pt)};function tt(Z,gt,St){St===null?Z.matrix.copy(gt.matrixWorld):(Z.matrix.copy(St.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(gt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(gt.projectionMatrix),Z.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Pa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(G)},this.getCameraTexture=function(Z){return p[Z]};let et=null;function wt(Z,gt){if(u=gt.getViewerPose(c||a),g=gt,u!==null){const St=u.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let Pt=!1;St.length!==G.cameras.length&&(G.cameras.length=0,Pt=!0);for(let It=0;It<St.length;It++){const ne=St[It];let ae=null;if(m!==null)ae=m.getViewport(ne);else{const Ie=f.getViewSubImage(h,ne);ae=Ie.viewport,It===0&&(t.setRenderTargetTextures(b,Ie.colorTexture,Ie.depthStencilTexture),t.setRenderTarget(b))}let Xt=U[It];Xt===void 0&&(Xt=new ri,Xt.layers.enable(It),Xt.viewport=new ge,U[It]=Xt),Xt.matrix.fromArray(ne.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(ne.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(ae.x,ae.y,ae.width,ae.height),It===0&&(G.matrix.copy(Xt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Pt===!0&&G.cameras.push(Xt)}const _t=n.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){f=i.getBinding();const It=f.getDepthInformation(St[0]);It&&It.isValid&&It.texture&&d.init(It,n.renderState)}if(_t&&_t.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let It=0;It<St.length;It++){const ne=St[It].camera;if(ne){let ae=p[ne];ae||(ae=new rc,p[ne]=ae);const Xt=f.getCameraImage(ne);ae.sourceTexture=Xt}}}}for(let St=0;St<T.length;St++){const Pt=w[St],_t=T[St];Pt!==null&&_t!==void 0&&_t.update(Pt,gt,c||a)}et&&et(Z,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),g=null}const Ot=new hc;Ot.setAnimationLoop(wt),this.setAnimationLoop=function(Z){et=Z},this.dispose=function(){}}}const Hm=new he,Mc=new Ut;Mc.set(-1,0,0,0,1,0,0,0,1);function Vm(s,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function i(d,p){p.color.getRGB(d.fogColor.value,ac(s)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function n(d,p,v,E,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),f(d,p)):p.isMeshPhongMaterial?(r(d,p),u(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),h(d,p),p.isMeshPhysicalMaterial&&m(d,p,b)):p.isMeshMatcapMaterial?(r(d,p),g(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),x(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?l(d,p,v,E):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===Be&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===Be&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);const v=t.get(p),E=v.envMap,b=v.envMapRotation;E&&(d.envMap.value=E,d.envMapRotation.value.setFromMatrix4(Hm.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Mc),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,v,E){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*v,d.scale.value=E*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function u(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function f(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function h(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,v){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Be&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,p){p.matcap&&(d.matcap.value=p.matcap)}function x(d,p){const v=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Wm(s,t,e,i){let n={},r={};function a(v,E){const b=E.program;i.uniformBlockBinding(v,b,n[v.id])}function o(v,E){let b=n[v.id];b===void 0&&(g(v),b=l(v),n[v.id]=b,v.addEventListener("dispose",d));const T=E.program;i.updateUBOMapping(v,T);const w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){const E=s.createBuffer(),b=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,b,T),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function c(v){const E=n[v.id],b=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let w=0,_=b.length;w<_;w++){const y=b[w];if(Array.isArray(y))for(let L=0,R=y.length;L<R;L++)u(y[L],w,L,T);else u(y,w,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,E,b,T){if(h(v,E,b,T)===!0){const w=v.__offset,_=v.value;if(Array.isArray(_)){let y=0;for(let L=0;L<_.length;L++){const R=_[L],N=x(R,!0);f(R,v.__data,y),y+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,v.__data)}}function f(v,E,b){typeof v=="number"||typeof v=="boolean"?E[b]=v:v.isMatrix3?(E[b]=v.elements[0],E[b+1]=v.elements[1],E[b+2]=v.elements[2],E[b+3]=0,E[b+4]=v.elements[3],E[b+5]=v.elements[4],E[b+6]=v.elements[5],E[b+7]=0,E[b+8]=v.elements[6],E[b+9]=v.elements[7],E[b+10]=v.elements[8],E[b+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-b),b):v.toArray(E,b)}function h(v,E,b,T){const w=v.value,_=E+"_"+b;if(Array.isArray(w)){T[_]===void 0&&(T[_]=[]);const y=T[_];let L=!1;for(let R=0;R<w.length;R++)m(w[R],y,R)===!0&&(L=!0);return L}return m(w,T,_)}function m(v,E,b){if(E[b]===void 0)return typeof v=="number"||typeof v=="boolean"?E[b]=v:ArrayBuffer.isView(v)?E[b]=v.slice():E[b]=v.clone(),!0;{const T=E[b];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return E[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function g(v){const E=v.uniforms;let b=0;const T=16;for(let _=0,y=E.length;_<y;_++){const L=Array.isArray(E[_])?E[_]:[E[_]];for(let R=0,N=L.length;R<N;R++){const U=L[R],G=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(E[_])||Array.isArray(U.value);let H=b;for(let B=0,it=G.length;B<it;B++){const X=G[B],tt=x(X,I),et=b%T,wt=et%tt.boundary,Ot=et+wt;b+=wt,Ot!==0&&T-Ot<tt.storage&&(b+=T-Ot),B===0&&(H=b),b+=tt.storage}const $=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new $((b-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}const w=b%T;return w>0&&(b+=T-w),v.__size=b,v.__cache={},this}function x(v,E){const b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function d(v){const E=v.target;E.removeEventListener("dispose",d),s.deleteBuffer(n[E.id]),delete n[E.id],delete r[E.id]}function p(){for(const v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:a,update:o,dispose:p}}const Xm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let gi=null;function qm(){return gi===null&&(gi=new ec(Xm,16,16,on,bi),gi.name="DFG_LUT",gi.minFilter=Ke,gi.magFilter=Ke,gi.wrapS=Li,gi.wrapT=Li,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}class Ym{constructor(t={}){const{canvas:e=ch(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:m=je}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const x=m,d=new Set([Va,Ha,Ga]),p=new Set([je,yi,ts,In,ka,Ba]),v=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]};let T=null,w=null;const _=[],y=[];let L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let N=!1,U=null,G=null,I=null,H=null;this._outputColorSpace=Le;let $=0,B=0,it=null,X=-1,tt=null;const et=new ge,wt=new ge;let Ot=null;const Z=new Ft(0);let gt=0,St=e.width,Pt=e.height,_t=1,zt=null,_e=null;const It=new ge(0,0,St,Pt),ne=new ge(0,0,St,Pt);let ae=!1;const Xt=new is,Ie=new $a;let Me=!1,qe=!1;const pe=new he,pi=new C,Te=new ge,ti={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ei=!1;function ii(){return it===null?_t:1}let F=i;function ni(S,D){return e.getContext(S,D)}let ue,de,ft,Se,Lt,Nt,A,M,k,nt,j,at,ut,Y,K,lt,P,J,q,ct,rt,ot,Tt;try{const S={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ua}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),F===null){const D="webgl2";if(F=ni(D,S),F===null)throw ni(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(S){throw e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Qt("WebGLRenderer: "+S.message),S}function Ht(){ue=new Zf(F),ue.init(),rt=new Om(F,ue),de=new Bf(F,ue,t,rt),ft=new Um(F,ue),de.reversedDepthBuffer&&h&&ft.buffers.depth.setReversed(!0),G=F.createFramebuffer(),I=F.createFramebuffer(),H=F.createFramebuffer(),Se=new jf(F),Lt=new Sm,Nt=new Fm(F,ue,ft,Lt,de,rt,Se),A=new Kf(R),M=new tu(F),ot=new Of(F,M),k=new Jf(F,M,Se,ot),nt=new ep(F,k,M,ot,Se),J=new tp(F,de,Nt),K=new zf(Lt),j=new Mm(R,A,ue,de,ot,K),at=new Vm(R,Lt),ut=new bm,Y=new Cm(ue),P=new Ff(R,A,ft,nt,g,l),lt=new Nm(R,nt,de),Tt=new Wm(F,Se,de,ft),q=new kf(F,ue,Se),ct=new Qf(F,ue,Se),Se.programs=j.programs,R.capabilities=de,R.extensions=ue,R.properties=Lt,R.renderLists=ut,R.shadowMap=lt,R.state=ft,R.info=Se}x!==je&&(L=new np(x,e.width,e.height,o,n,r));const st=new Gm(R,F);this.xr=st,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const S=ue.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=ue.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(S){S!==void 0&&(_t=S,this.setSize(St,Pt,!1))},this.getSize=function(S){return S.set(St,Pt)},this.setSize=function(S,D,V=!0){if(st.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=S,Pt=D,e.width=Math.floor(S*_t),e.height=Math.floor(D*_t),V===!0&&(e.style.width=S+"px",e.style.height=D+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(St*_t,Pt*_t).floor()},this.setDrawingBufferSize=function(S,D,V){St=S,Pt=D,_t=V,e.width=Math.floor(S*V),e.height=Math.floor(D*V),this.setViewport(0,0,S,D)},this.setEffects=function(S){if(x===je){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let D=0;D<S.length;D++)if(S[D].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(et)},this.getViewport=function(S){return S.copy(It)},this.setViewport=function(S,D,V,O){S.isVector4?It.set(S.x,S.y,S.z,S.w):It.set(S,D,V,O),ft.viewport(et.copy(It).multiplyScalar(ii()).round())},this.getScissor=function(S){return S.copy(ne)},this.setScissor=function(S,D,V,O){S.isVector4?ne.set(S.x,S.y,S.z,S.w):ne.set(S,D,V,O),ft.scissor(wt.copy(ne).multiplyScalar(ii()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(S){ft.setScissorTest(ae=S)},this.setOpaqueSort=function(S){zt=S},this.setTransparentSort=function(S){_e=S},this.getClearColor=function(S){return S.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,V=!0){let O=0;if(S){let z=!1;if(it!==null){const dt=it.texture.format;z=d.has(dt)}if(z){const dt=it.texture.type,Mt=p.has(dt),ht=P.getClearColor(),xt=P.getClearAlpha(),Et=ht.r,kt=ht.g,qt=ht.b;Mt?(v[0]=Et,v[1]=kt,v[2]=qt,v[3]=xt,F.clearBufferuiv(F.COLOR,0,v)):(E[0]=Et,E[1]=kt,E[2]=qt,E[3]=xt,F.clearBufferiv(F.COLOR,0,E))}else O|=F.COLOR_BUFFER_BIT}D&&(O|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(O|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&F.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),U=S},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),P.dispose(),ut.dispose(),Y.dispose(),Nt.dispose(),Lt.dispose(),A.dispose(),nt.dispose(),k.dispose(),ot.dispose(),Tt.dispose(),j.dispose(),st.dispose(),st.removeEventListener("sessionstart",no),st.removeEventListener("sessionend",so),Ki.stop()};function At(S){S.preventDefault(),js("WebGLRenderer: Context Lost."),N=!0}function Gt(){js("WebGLRenderer: Context Restored."),N=!1;const S=Se.autoReset,D=lt.enabled,V=lt.autoUpdate,O=lt.needsUpdate,z=lt.type;Ht(),Se.autoReset=S,lt.enabled=D,lt.autoUpdate=V,lt.needsUpdate=O,lt.type=z}function pt(S){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function se(S){const D=S.target;D.removeEventListener("dispose",se),Ae(D)}function Ae(S){Ui(S),Lt.remove(S)}function Ui(S){const D=Lt.get(S).programs;D!==void 0&&(D.forEach(function(V){j.releaseProgram(V)}),S.isShaderMaterial&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,V,O,z,dt){D===null&&(D=ti);const Mt=z.isMesh&&z.matrixWorld.determinantAffine()<0,ht=Rc(S,D,V,O,z);ft.setMaterial(O,Mt);let xt=V.index,Et=1;if(O.wireframe===!0){if(xt=k.getWireframeAttribute(V),xt===void 0)return;Et=2}const kt=V.drawRange,qt=V.attributes.position;let yt=kt.start*Et,Yt=(kt.start+kt.count)*Et;dt!==null&&(yt=Math.max(yt,dt.start*Et),Yt=Math.min(Yt,(dt.start+dt.count)*Et)),xt!==null?(yt=Math.max(yt,0),Yt=Math.min(Yt,xt.count)):qt!=null&&(yt=Math.max(yt,0),Yt=Math.min(Yt,qt.count));const xe=Yt-yt;if(xe<0||xe===1/0)return;ot.setup(z,O,ht,V,xt);let ce,oe=q;if(xt!==null&&(ce=M.get(xt),oe=ct,oe.setIndex(ce)),z.isMesh)O.wireframe===!0?(ft.setLineWidth(O.wireframeLinewidth*ii()),oe.setMode(F.LINES)):oe.setMode(F.TRIANGLES);else if(z.isLine){let Ue=O.linewidth;Ue===void 0&&(Ue=1),ft.setLineWidth(Ue*ii()),z.isLineSegments?oe.setMode(F.LINES):z.isLineLoop?oe.setMode(F.LINE_LOOP):oe.setMode(F.LINE_STRIP)}else z.isPoints?oe.setMode(F.POINTS):z.isSprite&&oe.setMode(F.TRIANGLES);if(z.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))oe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ue=z._multiDrawStarts,bt=z._multiDrawCounts,Ge=z._multiDrawCount,jt=xt?M.get(xt).bytesPerElement:1,Zi=Lt.get(O).currentProgram.getUniforms();for(let Fe=0;Fe<Ge;Fe++)Zi.setValue(F,"_gl_DrawID",Fe),oe.render(Ue[Fe]/jt,bt[Fe])}else if(z.isInstancedMesh)oe.renderInstances(yt,xe,z.count);else if(V.isInstancedBufferGeometry){const Ue=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,bt=Math.min(V.instanceCount,Ue);oe.renderInstances(yt,xe,bt)}else oe.render(yt,xe)};function io(S,D,V,O){U!==null&&S.isNodeMaterial&&U.setObject(O,S),Me===!0&&K.setState(S,V,!1),S.transparent===!0&&S.side===$e&&S.forceSinglePass===!1?(S.side=Be,S.needsUpdate=!0,On(S,D,O),S.side=rn,S.needsUpdate=!0,On(S,D,O),S.side=$e):On(S,D,O)}this.compile=function(S,D,V=null){V===null&&(V=S),U!==null&&U.renderStart(S,D,V),w=Y.get(V),w.init(D),y.push(w),V.traverseVisible(function(z){z.isLight&&z.layers.test(D.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),S!==V&&S.traverseVisible(function(z){z.isLight&&z.layers.test(D.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),qe=this.localClippingEnabled,Me=K.init(this.clippingPlanes,qe),Me===!0&&K.setGlobalState(this.clippingPlanes,D),U!==null&&lt.render(w.state.shadowsArray,V,D);const O=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const dt=z.material;if(dt)if(Array.isArray(dt))for(let Mt=0;Mt<dt.length;Mt++){const ht=dt[Mt];io(ht,V,D,z),O.add(ht)}else io(dt,V,D,z),O.add(dt)}),w=y.pop(),U!==null&&U.renderEnd(),O},this.compileAsync=function(S,D,V=null){const O=this.compile(S,D,V);return new Promise(z=>{function dt(){if(O.forEach(function(Mt){const xt=Lt.get(Mt).currentProgram;(xt===void 0||xt.isReady())&&O.delete(Mt)}),O.size===0){z(S);return}setTimeout(dt,10)}ue.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let dr=null;function Tc(S){dr&&dr(S)}function no(){Ki.stop()}function so(){Ki.start()}const Ki=new hc;Ki.setAnimationLoop(Tc),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(S){dr=S,st.setAnimationLoop(S),S===null?Ki.stop():Ki.start()},st.addEventListener("sessionstart",no),st.addEventListener("sessionend",so),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(S,D);const V=st.enabled===!0&&st.isPresenting===!0,O=L!==null&&(it===null||V)&&L.begin(R,it);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(D),D=st.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,D,it),w=Y.get(S,y.length),w.init(D),w.state.textureUnits=Nt.getTextureUnits(),y.push(w),pe.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Ie.setFromArrayCamera(D):Xt.setFromProjectionMatrix(pe,di,D.reversedDepth),qe=this.localClippingEnabled,Me=K.init(this.clippingPlanes,qe),T=ut.get(S,_.length),T.init(),_.push(T),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){const Mt=R.xr.getDepthSensingMesh();Mt!==null&&fr(Mt,D,-1/0,R.sortObjects)}fr(S,D,0,R.sortObjects),T.finish(),U!==null&&U.updateLights(w.state.lightsArray),R.sortObjects===!0&&T.sort(zt,_e),ei=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,ei&&P.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),Me===!0&&K.beginShadows();const z=w.state.shadowsArray;if(lt.render(z,S,D),Me===!0&&K.endShadows(),(O&&L.hasRenderPass())===!1){const Mt=T.opaque,ht=T.transmissive;if(w.setupLights(),D.isArrayCamera){const xt=D.cameras;if(ht.length>0)for(let Et=0,kt=xt.length;Et<kt;Et++){const qt=xt[Et];ao(Mt,ht,S,qt)}ei&&P.render(S);for(let Et=0,kt=xt.length;Et<kt;Et++){const qt=xt[Et];ro(T,S,qt,qt.viewport)}}else ht.length>0&&ao(Mt,ht,S,D),ei&&P.render(S),ro(T,S,D)}it!==null&&B===0&&(Nt.updateMultisampleRenderTarget(it),Nt.updateRenderTargetMipmap(it)),O&&L.end(R),S.isScene===!0&&S.onAfterRender(R,S,D),ot.resetDefaultState(),X=-1,tt=null,y.pop(),y.length>0?(w=y[y.length-1],Nt.setTextureUnits(w.state.textureUnits),Me===!0&&K.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,U!==null&&U.renderEnd()};function fr(S,D,V,O){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){const Mt=D.isArrayCamera?Ie:Xt;if(!S.frustumCulled||S.intersectsFrustum(Mt)){O&&Te.setFromMatrixPosition(S.matrixWorld).applyMatrix4(pe);const ht=nt.update(S),xt=S.material;xt.visible&&T.push(S,ht,xt,V,Te.z,null,D)}}else if(S.isMesh||S.isLine||S.isPoints){const Mt=D.isArrayCamera?Ie:Xt;if(!S.frustumCulled||S.intersectsFrustum(Mt)){const ht=nt.update(S),xt=S.material;if(O&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Te.copy(S.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Te.copy(ht.boundingSphere.center)),Te.applyMatrix4(S.matrixWorld).applyMatrix4(pe)),Array.isArray(xt)){const Et=ht.groups;for(let kt=0,qt=Et.length;kt<qt;kt++){const yt=Et[kt],Yt=xt[yt.materialIndex];Yt&&Yt.visible&&T.push(S,ht,Yt,V,Te.z,yt,D)}}else xt.visible&&T.push(S,ht,xt,V,Te.z,null,D)}}}const dt=S.children;for(let Mt=0,ht=dt.length;Mt<ht;Mt++)fr(dt[Mt],D,V,O)}function ro(S,D,V,O){const{opaque:z,transmissive:dt,transparent:Mt}=S;w.setupLightsView(V),Me===!0&&K.setGlobalState(R.clippingPlanes,V),O&&ft.viewport(et.copy(O)),z.length>0&&as(z,D,V),dt.length>0&&as(dt,D,V),Mt.length>0&&as(Mt,D,V),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function ao(S,D,V,O){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[O.id]===void 0){const yt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[O.id]=new Mi(1,1,{generateMipmaps:!0,type:yt?bi:je,minFilter:Vi,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$t.workingColorSpace})}const dt=w.state.transmissionRenderTarget[O.id],Mt=O.viewport||et;dt.setSize(Mt.z*R.transmissionResolutionScale,Mt.w*R.transmissionResolutionScale);const ht=R.getRenderTarget(),xt=R.getActiveCubeFace(),Et=R.getActiveMipmapLevel();R.setRenderTarget(dt),R.getClearColor(Z),gt=R.getClearAlpha(),gt<1&&R.setClearColor(16777215,.5),R.clear(),ei&&P.render(V);const kt=R.toneMapping;R.toneMapping=Ii;const qt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),w.setupLightsView(O),Me===!0&&K.setGlobalState(R.clippingPlanes,O),as(S,V,O),Nt.updateMultisampleRenderTarget(dt),Nt.updateRenderTargetMipmap(dt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let yt=!1;for(let Yt=0,xe=D.length;Yt<xe;Yt++){const ce=D[Yt],{object:oe,geometry:Ue,material:bt,group:Ge}=ce;if(bt.side===$e&&oe.layers.test(O.layers)){const jt=bt.side;bt.side=Be,bt.needsUpdate=!0,oo(oe,V,O,Ue,bt,Ge),bt.side=jt,bt.needsUpdate=!0,yt=!0}}yt===!0&&(Nt.updateMultisampleRenderTarget(dt),Nt.updateRenderTargetMipmap(dt))}R.setRenderTarget(ht,xt,Et),R.setClearColor(Z,gt),qt!==void 0&&(O.viewport=qt),R.toneMapping=kt}function as(S,D,V){const O=D.isScene===!0?D.overrideMaterial:null;for(let z=0,dt=S.length;z<dt;z++){const Mt=S[z],{object:ht,geometry:xt,group:Et}=Mt;let kt=Mt.material;kt.allowOverride===!0&&O!==null&&(kt=O),ht.layers.test(V.layers)&&oo(ht,D,V,xt,kt,Et)}}function oo(S,D,V,O,z,dt){U!==null&&z.isNodeMaterial&&U.setObject(S,z),S.onBeforeRender(R,D,V,O,z,dt),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(R,D,V,O,S,dt),z.transparent===!0&&z.side===$e&&z.forceSinglePass===!1?(z.side=Be,z.needsUpdate=!0,R.renderBufferDirect(V,D,O,z,S,dt),z.side=rn,z.needsUpdate=!0,R.renderBufferDirect(V,D,O,z,S,dt),z.side=$e):R.renderBufferDirect(V,D,O,z,S,dt),S.onAfterRender(R,D,V,O,z,dt)}function lo(S){let D=0;for(const V of S)V.texture!==null&&D++;return D}function On(S,D,V){D.isScene!==!0&&(D=ti);const O=Lt.get(S),z=w.state.lights,dt=w.state.shadowsArray,Mt=z.state.version,ht=j.getParameters(S,z.state,dt,D,V,w.state.lightProbeGridArray),xt=j.getProgramCacheKey(ht);let Et=O.programs;O.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,O.fog=D.fog;const kt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;O.envMap=A.get(S.envMap||O.environment,kt),O.envMapRotation=O.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,Et===void 0&&(S.addEventListener("dispose",se),Et=new Map,O.programs=Et,O.programVariants=new Map);let qt=Et.get(xt);if(qt!==void 0){if(O.currentProgram===qt&&O.lightsStateVersion===Mt)return ho(S,ht),qt}else ht.uniforms=j.getUniforms(S),U!==null&&S.isNodeMaterial&&U.build(S,V,ht),S.onBeforeCompile(ht,R),qt=j.acquireProgram(ht,xt),Et.set(xt,qt),O.uniforms=ht.uniforms;const yt=O.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(yt.clippingPlanes=K.uniform),ho(S,ht),O.needsLights=Pc(S),O.lightsStateVersion=Mt,O.needsLights&&(yt.ambientLightColor.value=z.state.ambient,yt.lightProbe.value=z.state.probe,yt.sunLights.value=z.state.sun,yt.sunLightShadows.value=z.state.sunShadow,yt.directionalLights.value=z.state.directional,yt.directionalLightShadows.value=z.state.directionalShadow,yt.spotLights.value=z.state.spot,yt.spotLightShadows.value=z.state.spotShadow,yt.rectAreaLights.value=z.state.rectArea,yt.ltc_1.value=z.state.rectAreaLTC1,yt.ltc_2.value=z.state.rectAreaLTC2,yt.pointLights.value=z.state.point,yt.pointLightShadows.value=z.state.pointShadow,yt.hemisphereLights.value=z.state.hemi,yt.sunShadowMatrix.value=z.state.sunShadowMatrix,yt.sunShadowCascade.value=z.state.sunShadowCascade,yt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,yt.spotLightMatrix.value=z.state.spotLightMatrix,yt.spotLightMap.value=z.state.spotLightMap,yt.pointShadowMatrix.value=z.state.pointShadowMatrix),O.numLightProbeGrids=lo(w.state.lightProbeGridArray),O.currentProgram=qt,O.uniformsList=null,qt}function Ac(S,D,V,O,z){const dt=Lt.get(S),Mt=dt.currentProgram.id+","+O+","+z;let ht=dt.programVariants.get(Mt);return ht===void 0?(ht=On(S,D,V),dt.programVariants.set(Mt,ht)):(dt.currentProgram=ht,dt.uniformsList=null,dt.outputColorSpace=O,dt.toneMapping=z),ht}function co(S){if(S.uniformsList===null){const D=S.currentProgram.getUniforms();S.uniformsList=Xs.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function ho(S,D){const V=Lt.get(S);V.outputColorSpace=D.outputColorSpace,V.batching=D.batching,V.batchingColor=D.batchingColor,V.instancing=D.instancing,V.instancingColor=D.instancingColor,V.instancingMorph=D.instancingMorph,V.skinning=D.skinning,V.morphTargets=D.morphTargets,V.morphNormals=D.morphNormals,V.morphColors=D.morphColors,V.morphTargetsCount=D.morphTargetsCount,V.numClippingPlanes=D.numClippingPlanes,V.numIntersection=D.numClipIntersection,V.vertexAlphas=D.vertexAlphas,V.vertexTangents=D.vertexTangents,V.toneMapping=D.toneMapping}function Rc(S,D,V,O,z){D.isScene!==!0&&(D=ti),Nt.resetTextureUnits();const dt=D.fog,Mt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?D.environment:null,ht=it===null?R.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:$t.workingColorSpace,xt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Et=A.get(O.envMap||Mt,xt),kt=O.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,qt=!!V.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),yt=!!V.morphAttributes.position,Yt=!!V.morphAttributes.normal,xe=!!V.morphAttributes.color;let ce=Ii;O.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ce=R.toneMapping);const oe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ue=oe!==void 0?oe.length:0,bt=Lt.get(O),Ge=w.state.lights;if(Me===!0&&(qe===!0||S!==tt)){const me=S===tt&&O.id===X;K.setState(O,S,me)}let jt=!1,Zi=!1;O.version===bt.__version?bt.needsLights&&bt.lightsStateVersion!==Ge.state.version||z.isBatchedMesh&&bt.batching===!1||!z.isBatchedMesh&&bt.batching===!0||z.isBatchedMesh&&bt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&bt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&bt.instancing===!1||!z.isInstancedMesh&&bt.instancing===!0||z.isSkinnedMesh&&bt.skinning===!1||!z.isSkinnedMesh&&bt.skinning===!0||z.isInstancedMesh&&bt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&bt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&bt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&bt.instancingMorph===!1&&z.morphTexture!==null||bt.envMap!==Et||O.fog===!0&&bt.fog!==dt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==K.numPlanes||bt.numIntersection!==K.numIntersection)||bt.vertexAlphas!==kt||bt.vertexTangents!==qt||bt.morphTargets!==yt||bt.morphNormals!==Yt||bt.morphColors!==xe||bt.morphTargetsCount!==Ue||bt.numLightProbeGrids!==lo(w.state.lightProbeGridArray)?jt=!0:(bt.outputColorSpace!==ht||bt.toneMapping!==ce)&&(Zi=!0):(jt=!0,bt.__version=O.version);let Fe=bt.currentProgram;(jt===!0||Zi===!0)&&(Fe=Zi===!0?Ac(O,D,z,ht,ce):On(O,D,z),U&&O.isNodeMaterial&&U.onUpdateProgram(O,Fe,bt));let os=!1,Fi=!1,Ji=!1;const Zt=Fe.getUniforms(),De=bt.uniforms;if(ft.useProgram(Fe.program)&&(os=!0,Fi=!0,Ji=!0),O.id!==X&&(X=O.id,Fi=!0),os||tt!==S){ft.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Zt.setValue(F,"projectionMatrix",S.projectionMatrix),Zt.setValue(F,"viewMatrix",S.matrixWorldInverse);const Re=Zt.map.cameraPosition;Re!==void 0&&Re.setValue(F,pi.setFromMatrixPosition(S.matrixWorld)),de.logarithmicDepthBuffer&&Zt.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Zt.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),tt!==S&&(tt=S,Fi=!0,Ji=!0)}if(bt.needsLights&&(Ge.state.sunShadowMap.length>0&&Zt.setValue(F,"sunShadowMap",Ge.state.sunShadowMap,Nt),Ge.state.directionalShadowMap.length>0&&Zt.setValue(F,"directionalShadowMap",Ge.state.directionalShadowMap,Nt),Ge.state.spotShadowMap.length>0&&Zt.setValue(F,"spotShadowMap",Ge.state.spotShadowMap,Nt),Ge.state.pointShadowMap.length>0&&Zt.setValue(F,"pointShadowMap",Ge.state.pointShadowMap,Nt)),z.isSkinnedMesh){Zt.setOptional(F,z,"bindMatrix"),Zt.setOptional(F,z,"bindMatrixInverse");const me=z.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),Zt.setValue(F,"boneTexture",me.boneTexture,Nt))}z.isBatchedMesh&&(Zt.setOptional(F,z,"batchingTexture"),Zt.setValue(F,"batchingTexture",z._matricesTexture,Nt),Zt.setOptional(F,z,"batchingIdTexture"),Zt.setValue(F,"batchingIdTexture",z._indirectTexture,Nt),Zt.setOptional(F,z,"batchingColorTexture"),z._colorsTexture!==null&&Zt.setValue(F,"batchingColorTexture",z._colorsTexture,Nt));const oi=V.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&J.update(z,V,Fe),(Fi||bt.receiveShadow!==z.receiveShadow)&&(bt.receiveShadow=z.receiveShadow,Zt.setValue(F,"receiveShadow",z.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&D.environment!==null&&(De.envMapIntensity.value=D.environmentIntensity),De.dfgLUT!==void 0&&(De.dfgLUT.value=qm()),Fi){if(Zt.setValue(F,"toneMappingExposure",R.toneMappingExposure),bt.needsLights&&Cc(De,Ji),dt&&O.fog===!0&&at.refreshFogUniforms(De,dt),at.refreshMaterialUniforms(De,O,_t,Pt,w.state.transmissionRenderTarget[S.id]),bt.needsLights&&bt.numLightProbeGrids>0){const me=b;let Re=0;for(const wi of w.state.lightProbeGridArray)wi.texture!==null&&(me.textures[Re]=wi.texture,me.min[Re]=wi.boundingBox.min,me.max[Re]=wi.boundingBox.max,me.resolution[Re]=wi.resolution,Re++);for(const wi in me)me[wi].length=Re;De.probesSH.value=me.textures,De.probesMin.value=me.min,De.probesMax.value=me.max,De.probesResolution.value=me.resolution}Xs.upload(F,co(bt),De,Nt)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Xs.upload(F,co(bt),De,Nt),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Zt.setValue(F,"center",z.center),Zt.setValue(F,"modelViewMatrix",z.modelViewMatrix),Zt.setValue(F,"normalMatrix",z.normalMatrix),Zt.setValue(F,"modelMatrix",z.matrixWorld),O.uniformsGroups!==void 0){const me=O.uniformsGroups;for(let Re=0,wi=me.length;Re<wi;Re++){const fo=me[Re];Tt.update(fo,Fe),Tt.bind(fo,Fe)}}return Fe}function Cc(S,D){S.ambientLightColor.needsUpdate=D,S.lightProbe.needsUpdate=D,S.sunLights.needsUpdate=D,S.sunLightShadows.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function Pc(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(S,D,V){const O=Lt.get(S);O.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Lt.get(S.texture).__webglTexture=D,Lt.get(S.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:V,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){const V=Lt.get(S);V.__webglFramebuffer=D,V.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,V=0){it=S,$=D,B=V;let O=null,z=!1,dt=!1;if(S){const ht=Lt.get(S);if(ht.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(F.FRAMEBUFFER,ht.__webglFramebuffer),et.copy(S.viewport),wt.copy(S.scissor),Ot=S.scissorTest,ft.viewport(et),ft.scissor(wt),ft.setScissorTest(Ot),X=-1;return}else if(ht.__webglFramebuffer===void 0)Nt.setupRenderTarget(S);else if(ht.__hasExternalTextures)Nt.rebindTextures(S,Lt.get(S.texture).__webglTexture,Lt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const kt=S.depthTexture;if(ht.__boundDepthTexture!==kt){if(kt!==null&&Lt.has(kt)&&(S.width!==kt.image.width||S.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(S)}}const xt=S.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(dt=!0);const Et=Lt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Et[D])?O=Et[D][V]:O=Et[D],z=!0):S.samples>0&&Nt.useMultisampledRTT(S)===!1?O=Lt.get(S).__webglMultisampledFramebuffer:Array.isArray(Et)?O=Et[V]:O=Et,et.copy(S.viewport),wt.copy(S.scissor),Ot=S.scissorTest}else et.copy(It).multiplyScalar(_t).floor(),wt.copy(ne).multiplyScalar(_t).floor(),Ot=ae;if(V!==0&&(O=G),ft.bindFramebuffer(F.FRAMEBUFFER,O)&&ft.drawBuffers(S,O),ft.viewport(et),ft.scissor(wt),ft.setScissorTest(Ot),z){const ht=Lt.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,ht.__webglTexture,V)}else if(dt){const ht=D;for(let xt=0;xt<S.textures.length;xt++){const Et=Lt.get(S.textures[xt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+xt,Et.__webglTexture,V,ht)}}else if(S!==null&&V!==0){const ht=Lt.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ht.__webglTexture,V)}X=-1};function uo(S){const D=Lt.get(S);return(D.__readFormat!==S.format||D.__readType!==S.type)&&(D.__readFormat=S.format,D.__readType=S.type,D.__formatReadable=de.textureFormatReadable(S.format),D.__typeReadable=de.textureTypeReadable(S.type)),D}this.readRenderTargetPixels=function(S,D,V,O,z,dt,Mt,ht=0){if(!(S&&S.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Mt!==void 0&&(xt=xt[Mt],Array.isArray(xt)&&(xt=xt[0])),xt){ft.bindFramebuffer(F.FRAMEBUFFER,xt);try{const Et=S.textures[ht],kt=Et.format,qt=Et.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ht);const yt=uo(Et);if(yt.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-O&&V>=0&&V<=S.height-z&&F.readPixels(D,V,O,z,rt.convert(kt),rt.convert(qt),dt)}finally{const Et=it!==null?Lt.get(it).__webglFramebuffer:null;ft.bindFramebuffer(F.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(S,D,V,O,z,dt,Mt,ht=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Mt!==void 0&&(xt=xt[Mt],Array.isArray(xt)&&(xt=xt[0])),xt)if(D>=0&&D<=S.width-O&&V>=0&&V<=S.height-z){ft.bindFramebuffer(F.FRAMEBUFFER,xt);const Et=S.textures[ht],kt=Et.format,qt=Et.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ht);const yt=uo(Et);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Yt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Yt),F.bufferData(F.PIXEL_PACK_BUFFER,dt.byteLength,F.STREAM_READ),F.readPixels(D,V,O,z,rt.convert(kt),rt.convert(qt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const xe=it!==null?Lt.get(it).__webglFramebuffer:null;ft.bindFramebuffer(F.FRAMEBUFFER,xe);const ce=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await hh(F,ce,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Yt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,dt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Yt),F.deleteSync(ce),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,D=null,V=0){const O=Math.pow(2,-V),z=Math.floor(S.image.width*O),dt=Math.floor(S.image.height*O),Mt=D!==null?D.x:0,ht=D!==null?D.y:0;Nt.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,Mt,ht,z,dt),ft.unbindTexture()},this.copyTextureToTexture=function(S,D,V=null,O=null,z=0,dt=0){let Mt,ht,xt,Et,kt,qt,yt,Yt,xe;const ce=S.isCompressedTexture?S.mipmaps[dt]:S.image;if(V!==null)Mt=V.max.x-V.min.x,ht=V.max.y-V.min.y,xt=V.isBox3?V.max.z-V.min.z:1,Et=V.min.x,kt=V.min.y,qt=V.isBox3?V.min.z:0;else{const Zt=Math.pow(2,-z);Mt=Math.floor(ce.width*Zt),ht=Math.floor(ce.height*Zt),S.isDataArrayTexture?xt=ce.depth:S.isData3DTexture?xt=Math.floor(ce.depth*Zt):xt=1,Et=0,kt=0,qt=0}O!==null?(yt=O.x,Yt=O.y,xe=O.z):(yt=0,Yt=0,xe=0);const oe=rt.convert(D.format),Ue=rt.convert(D.type);let bt;D.isData3DTexture?(Nt.setTexture3D(D,0),bt=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Nt.setTexture2DArray(D,0),bt=F.TEXTURE_2D_ARRAY):(Nt.setTexture2D(D,0),bt=F.TEXTURE_2D),ft.activeTexture(F.TEXTURE0),ft.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),ft.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ft.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);const Ge=ft.getParameter(F.UNPACK_ROW_LENGTH),jt=ft.getParameter(F.UNPACK_IMAGE_HEIGHT),Zi=ft.getParameter(F.UNPACK_SKIP_PIXELS),Fe=ft.getParameter(F.UNPACK_SKIP_ROWS),os=ft.getParameter(F.UNPACK_SKIP_IMAGES);ft.pixelStorei(F.UNPACK_ROW_LENGTH,ce.width),ft.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ce.height),ft.pixelStorei(F.UNPACK_SKIP_PIXELS,Et),ft.pixelStorei(F.UNPACK_SKIP_ROWS,kt),ft.pixelStorei(F.UNPACK_SKIP_IMAGES,qt);const Fi=S.isDataArrayTexture||S.isData3DTexture,Ji=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){const Zt=Lt.get(S),De=Lt.get(D),oi=Lt.get(Zt.__renderTarget),me=Lt.get(De.__renderTarget);ft.bindFramebuffer(F.READ_FRAMEBUFFER,oi.__webglFramebuffer),ft.bindFramebuffer(F.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Re=0;Re<xt;Re++)Fi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.get(S).__webglTexture,z,qt+Re),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.get(D).__webglTexture,dt,xe+Re)),F.blitFramebuffer(Et,kt,Et+Mt,kt+ht,yt,Yt,yt+Mt,Yt+ht,F.DEPTH_BUFFER_BIT,F.NEAREST);ft.bindFramebuffer(F.READ_FRAMEBUFFER,null),ft.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(z!==0||S.isRenderTargetTexture||Lt.has(S)){const Zt=Lt.get(S),De=Lt.get(D);ft.bindFramebuffer(F.READ_FRAMEBUFFER,I),ft.bindFramebuffer(F.DRAW_FRAMEBUFFER,H);for(let oi=0;oi<xt;oi++)Fi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Zt.__webglTexture,z,qt+oi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Zt.__webglTexture,z),Ji?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,De.__webglTexture,dt,xe+oi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,De.__webglTexture,dt),z!==0?F.blitFramebuffer(Et,kt,Et+Mt,kt+ht,yt,Yt,yt+Mt,Yt+ht,F.COLOR_BUFFER_BIT,F.NEAREST):Ji?F.copyTexSubImage3D(bt,dt,yt,Yt,xe+oi,Et,kt,Mt,ht):F.copyTexSubImage2D(bt,dt,yt,Yt,Et,kt,Mt,ht);ft.bindFramebuffer(F.READ_FRAMEBUFFER,null),ft.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ji?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(bt,dt,yt,Yt,xe,Mt,ht,xt,oe,Ue,ce.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(bt,dt,yt,Yt,xe,Mt,ht,xt,oe,ce.data):F.texSubImage3D(bt,dt,yt,Yt,xe,Mt,ht,xt,oe,Ue,ce):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,dt,yt,Yt,Mt,ht,oe,Ue,ce.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,dt,yt,Yt,ce.width,ce.height,oe,ce.data):F.texSubImage2D(F.TEXTURE_2D,dt,yt,Yt,Mt,ht,oe,Ue,ce);ft.pixelStorei(F.UNPACK_ROW_LENGTH,Ge),ft.pixelStorei(F.UNPACK_IMAGE_HEIGHT,jt),ft.pixelStorei(F.UNPACK_SKIP_PIXELS,Zi),ft.pixelStorei(F.UNPACK_SKIP_ROWS,Fe),ft.pixelStorei(F.UNPACK_SKIP_IMAGES,os),dt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&F.generateMipmap(bt),ft.unbindTexture()},this.initRenderTarget=function(S){Lt.get(S).__webglFramebuffer===void 0&&Nt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Nt.setTextureCube(S,0):S.isData3DTexture?Nt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Nt.setTexture2DArray(S,0):Nt.setTexture2D(S,0),ft.unbindTexture()},this.resetState=function(){$=0,B=0,it=null,ft.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}const Bt=new Map;let Sc=4;function $m(s){Sc=Math.min(8,Math.max(1,s))}function Ni(s){return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Xe(s,t=s){const e=document.createElement("canvas");return e.width=s,e.height=t,{c:e,ctx:e.getContext("2d")}}function fi(s,t=1,e=!0){const i=new sn(s);return i.wrapS=an,i.wrapT=an,i.repeat.set(t,t),i.anisotropy=Sc,e&&(i.colorSpace=Le),i.needsUpdate=!0,i}function hr(s,t,e,i,n,r=.06){const a=s.getImageData(0,0,t,e),o=a.data;for(let l=0;l<o.length;l+=4){const c=(n()-.5)*i;o[l]=Math.max(0,Math.min(255,o[l]+c)),o[l+1]=Math.max(0,Math.min(255,o[l+1]+c)),o[l+2]=Math.max(0,Math.min(255,o[l+2]+c))}if(s.putImageData(a,0,0),r>0){s.globalAlpha=r,s.fillStyle="#000";for(let l=0;l<400;l++){const c=n()*2+.4;s.beginPath(),s.arc(n()*t,n()*e,c,0,Math.PI*2),s.fill()}s.globalAlpha=1}}function Km(s,t=1.4){const e=s.width,i=s.height,r=s.getContext("2d").getImageData(0,0,e,i).data,a=Xe(e,i),o=a.ctx.createImageData(e,i),l=(u,f)=>r[((f+i)%i*e+(u+e)%e)*4]/255;for(let u=0;u<i;u++)for(let f=0;f<e;f++){const h=l(f-1,u)-l(f+1,u),m=l(f,u-1)-l(f,u+1),g=h*t,x=m*t,d=1,p=Math.hypot(g,x,d)||1,v=(u*e+f)*4;o.data[v]=(g/p*.5+.5)*255,o.data[v+1]=(x/p*.5+.5)*255,o.data[v+2]=(d/p*.5+.5)*255,o.data[v+3]=255}a.ctx.putImageData(o,0,0);const c=new sn(a.c);return c.wrapS=c.wrapT=an,c.colorSpace=Pi,c}function gl(){const s="asphalt";if(!Bt.has(s)){const{c:e,ctx:i}=Xe(512),n=Ni(7);i.fillStyle="#8d8f92",i.fillRect(0,0,512,512);for(let f=0;f<5200;f++){const h=120+Math.floor(n()*70);i.fillStyle=`rgba(${h},${h},${h+3},${.25+n()*.5})`,i.beginPath(),i.arc(n()*512,n()*512,n()*1.7+.3,0,Math.PI*2),i.fill()}for(let f=0;f<26;f++){i.strokeStyle=`rgba(60,62,66,${.12+n()*.18})`,i.lineWidth=.7+n(),i.beginPath();let h=n()*512,m=n()*512;i.moveTo(h,m);const g=3+Math.floor(n()*5);for(let x=0;x<g;x++)h+=(n()-.5)*60,m+=(n()-.5)*60,i.lineTo(h,m);i.stroke()}hr(i,512,512,26,n,.02);const r=fi(e,12),a=Xe(512).c,o=a.getContext("2d");o.fillStyle="#808080",o.fillRect(0,0,512,512);const l=o.getImageData(0,0,512,512),c=Ni(9);for(let f=0;f<l.data.length;f+=4){const h=128+(c()-.5)*90;l.data[f]=l.data[f+1]=l.data[f+2]=h}o.putImageData(l,0,0);const u=Km(a,.9);u.repeat.set(12,12),Bt.set(s+":map",r),Bt.set(s+":normal",u)}return{map:Bt.get(s+":map"),normal:Bt.get(s+":normal")}}function Zm(){const s="grass";if(Bt.has(s))return Bt.get(s);const t=512,{c:e,ctx:i}=Xe(t),n=Ni(21);i.fillStyle="#5f8f4e",i.fillRect(0,0,t,t);for(let a=0;a<9e3;a++){const o=90+n()*80;i.strokeStyle=`rgba(${Math.floor(o*.62)},${Math.floor(o)},${Math.floor(o*.5)},${.25+n()*.5})`,i.lineWidth=1;const l=n()*t,c=n()*t;i.beginPath(),i.moveTo(l,c),i.lineTo(l+(n()-.5)*3,c-2-n()*4),i.stroke()}for(let a=0;a<60;a++)i.fillStyle=`rgba(255,235,150,${.1+n()*.2})`,i.beginPath(),i.arc(n()*t,n()*t,1+n(),0,Math.PI*2),i.fill();hr(i,t,t,18,n,0);const r=fi(e,26);return Bt.set(s,r),r}function _l(){const s="brick";if(Bt.has(s))return Bt.get(s);const t=512,e=512,{c:i,ctx:n}=Xe(t,e),r=Ni(33);n.fillStyle="#c9b9a6",n.fillRect(0,0,t,e);const a=64,o=26,l=5;for(let u=0;u*(o+l)<e;u++){const f=u%2?a/2:0;for(let h=-1;h*(a+l)<t+a;h++){const m=h*(a+l)+f,g=u*(o+l),x=r(),d=150+x*50,p=96+x*40,v=78+x*34;n.fillStyle=`rgb(${d|0},${p|0},${v|0})`,n.fillRect(m,g,a,o),n.fillStyle=`rgba(255,255,255,${.04+r()*.05})`,n.fillRect(m,g,a,3),n.fillStyle=`rgba(0,0,0,${.05+r()*.06})`,n.fillRect(m,g+o-3,a,3)}}hr(n,t,e,22,r,0);const c=fi(i,3);return Bt.set(s,c),c}function Us(s="#e9e2d6"){const t="plaster"+s;if(Bt.has(t))return Bt.get(t);const e=256,{c:i,ctx:n}=Xe(e),r=Ni(12);n.fillStyle=s,n.fillRect(0,0,e,e);for(let o=0;o<1800;o++)n.fillStyle=`rgba(${r()>.5?"255,255,255":"120,110,96"},${r()*.06})`,n.beginPath(),n.arc(r()*e,r()*e,r()*3,0,Math.PI*2),n.fill();const a=fi(i,2);return Bt.set(t,a),a}function Wr(s="#a9793f"){const t="wood"+s;if(Bt.has(t))return Bt.get(t);const e=512,i=256,{c:n,ctx:r}=Xe(e,i),a=Ni(44);r.fillStyle=s,r.fillRect(0,0,e,i);for(let l=0;l<260;l++){r.strokeStyle=`rgba(${a()>.5?"60,36,16":"240,200,150"},${.05+a()*.16})`,r.lineWidth=.6+a()*2.4,r.beginPath();const c=a()*i;r.moveTo(0,c);for(let u=0;u<=e;u+=32)r.lineTo(u,c+Math.sin(u*.02+l)*3+(a()-.5)*2);r.stroke()}for(let l=0;l<6;l++)r.strokeStyle="rgba(50,30,12,0.25)",r.lineWidth=1+a(),r.beginPath(),r.ellipse(a()*e,a()*i,16+a()*20,6+a()*8,a()*Math.PI,0,Math.PI*2),r.stroke();const o=fi(n,1);return Bt.set(t,o),o}function Xr(s="#b9bec6"){const t="concrete"+s;if(Bt.has(t))return Bt.get(t);const e=512,{c:i,ctx:n}=Xe(e),r=Ni(66);n.fillStyle=s,n.fillRect(0,0,e,e);for(let o=0;o<30;o++)n.fillStyle=`rgba(90,95,105,${.03+r()*.05})`,n.beginPath(),n.ellipse(r()*e,r()*e,20+r()*90,12+r()*50,r()*Math.PI,0,Math.PI*2),n.fill();hr(n,e,e,16,r,0);const a=fi(i,6);return Bt.set(t,a),a}function Jm(){const s="chain";if(Bt.has(s))return Bt.get(s);const t=128,{c:e,ctx:i}=Xe(t);i.clearRect(0,0,t,t),i.strokeStyle="rgba(228,236,245,0.95)",i.lineWidth=3;for(let r=-t;r<t*2;r+=32)i.beginPath(),i.moveTo(r,0),i.lineTo(r+t,t),i.stroke(),i.beginPath(),i.moveTo(r,t),i.lineTo(r+t,0),i.stroke();const n=fi(e,1);return n.wrapS=n.wrapT=an,Bt.set(s,n),n}function Qm(){const s="glass";if(Bt.has(s))return Bt.get(s);const t=128,e=128,{c:i,ctx:n}=Xe(t,e),r=n.createLinearGradient(0,0,t,e);r.addColorStop(0,"#cfe9ff"),r.addColorStop(.45,"#8fc0e8"),r.addColorStop(.46,"#e8f6ff"),r.addColorStop(1,"#6ea6cf"),n.fillStyle=r,n.fillRect(0,0,t,e),n.fillStyle="rgba(255,255,255,0.5)",n.beginPath(),n.moveTo(0,e*.2),n.lineTo(t*.7,0),n.lineTo(t,0),n.lineTo(0,e*.6),n.fill();const a=fi(i,1);return Bt.set(s,a),a}function jm(){const s="ball";if(Bt.has(s))return Bt.get(s);const t=256,{c:e,ctx:i}=Xe(t),n=Ni(88);i.fillStyle="#d9762f",i.fillRect(0,0,t,t);for(let a=0;a<3e3;a++){const o=n();i.fillStyle=`rgba(${o>.5?"255,190,120":"120,52,18"},${n()*.12})`,i.beginPath(),i.arc(n()*t,n()*t,n()*1.6,0,Math.PI*2),i.fill()}i.strokeStyle="#2b1a10",i.lineWidth=5,i.beginPath(),i.moveTo(0,t/2),i.lineTo(t,t/2),i.stroke(),i.beginPath(),i.moveTo(t/2,0),i.lineTo(t/2,t),i.stroke(),i.beginPath(),i.arc(t*.5,t*.5,t*.32,0,Math.PI*2),i.stroke();const r=fi(e,1);return Bt.set(s,r),r}function Fs(s){const t="poster"+s;if(Bt.has(t))return Bt.get(t);const e=256,i=340,{c:n,ctx:r}=Xe(e,i),a=Ni(s.length*41+3),o=r.createLinearGradient(0,0,e,i);if(o.addColorStop(0,"#fdf3e3"),o.addColorStop(1,"#f2e3cd"),r.fillStyle=o,r.fillRect(0,0,e,i),s==="basket")r.fillStyle="#12324c",r.fillRect(0,0,e,74),r.fillStyle="#ff8f4d",r.beginPath(),r.arc(e/2,120,52,Math.PI,0),r.fill(),r.fillStyle="#12324c",r.fillRect(e/2-5,92,10,96),r.strokeStyle="#12324c",r.lineWidth=4,r.beginPath(),r.arc(e/2,214,42,0,Math.PI),r.stroke(),r.fillStyle="#12324c",r.font='bold 30px "Trebuchet MS", sans-serif',r.textAlign="center",r.fillText("TRYOUTS",e/2,286),r.font='bold 15px "Trebuchet MS", sans-serif',r.fillText("BASKETBALL CLUB · GYM 3PM",e/2,310);else if(s==="photo"){r.fillStyle="#0d2033",r.fillRect(0,0,e,i);const c=r.createRadialGradient(e*.5,i*.35,6,e*.5,i*.35,130);c.addColorStop(0,"#ffd6a1"),c.addColorStop(1,"#0d2033"),r.fillStyle=c,r.fillRect(0,0,e,i),r.strokeStyle="#ffb3c8",r.lineWidth=5,r.beginPath(),r.arc(e/2,112,34,0,Math.PI*2),r.stroke(),r.beginPath(),r.arc(e/2,112,17,0,Math.PI*2),r.stroke(),r.fillStyle="#fff",r.font="bold 27px Georgia, serif",r.textAlign="center",r.fillText("PHOTO CLUB",e/2,214),r.font="14px Georgia, serif",r.fillStyle="#ffb3c8",r.fillText("capture the moment",e/2,240),r.fillStyle="#9fd8ff",r.font='11px "Trebuchet MS", sans-serif',r.fillText("ROOM 204 · AFTER CLASS",e/2,282)}else if(s==="festival"){r.fillStyle="#3b1440",r.fillRect(0,0,e,88);for(let c=0;c<22;c++)r.fillStyle=["#ffcf6b","#ff7aa2","#38d6c2","#9fd8ff"][c%4],r.beginPath(),r.arc(14+a()*(e-28),16+a()*56,4+a()*5,0,Math.PI*2),r.fill();r.fillStyle="#3b1440",r.font="bold 34px Georgia, serif",r.textAlign="center",r.fillText("SPRING",e/2,150),r.fillText("FEST",e/2,190),r.fillStyle="#c26a8a",r.font='15px "Trebuchet MS", sans-serif',r.fillText("FRIDAY · MAIN QUAD",e/2,236),r.fillText("MUSIC · ART · FOOD",e/2,260)}else{const c=r.createLinearGradient(0,0,0,i);c.addColorStop(0,"#1b3a57"),c.addColorStop(.6,"#f0a964"),c.addColorStop(1,"#2a1c2e"),r.fillStyle=c,r.fillRect(0,0,e,i);for(let u=0;u<26;u++){const f=10+a()*26,h=40+a()*120;r.fillStyle=`rgba(10,16,30,${.55+a()*.35})`,r.fillRect(a()*e,i-h,f,h),r.fillStyle="rgba(255,220,150,0.55)";for(let m=0;m<8;m++)a()>.5&&r.fillRect(a()*e,i-h+a()*h,2,3)}r.fillStyle="#fff",r.font="bold 22px Georgia, serif",r.textAlign="center",r.fillText("CITY LIGHTS",e/2,46)}r.strokeStyle="rgba(0,0,0,0.18)",r.lineWidth=6,r.strokeRect(0,0,e,i);const l=fi(n,1);return Bt.set(t,l),l}function t0(){const s="petal";if(Bt.has(s))return Bt.get(s);const t=64,{c:e,ctx:i}=Xe(t);i.clearRect(0,0,t,t);const n=i.createRadialGradient(t/2,t/2,2,t/2,t/2,t/2);n.addColorStop(0,"rgba(255,240,246,1)"),n.addColorStop(.55,"rgba(255,190,214,0.95)"),n.addColorStop(1,"rgba(255,150,190,0)"),i.fillStyle=n,i.beginPath(),i.ellipse(t/2,t/2,t*.3,t*.42,.5,0,Math.PI*2),i.fill();const r=new sn(e);return r.colorSpace=Le,Bt.set(s,r),r}function e0(){const s="blob";if(Bt.has(s))return Bt.get(s);const t=128,{c:e,ctx:i}=Xe(t),n=i.createRadialGradient(t/2,t/2,2,t/2,t/2,t/2);n.addColorStop(0,"rgba(0,0,0,0.55)"),n.addColorStop(.6,"rgba(0,0,0,0.25)"),n.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=n,i.fillRect(0,0,t,t);const r=new sn(e);return Bt.set(s,r),r}function i0(){const s="note";if(Bt.has(s))return Bt.get(s);const t=256,e=256,{c:i,ctx:n}=Xe(t,e);n.fillStyle="#fdf7e3",n.fillRect(0,0,t,e),n.strokeStyle="rgba(120,150,190,0.35)",n.lineWidth=1;for(let a=44;a<e;a+=26)n.beginPath(),n.moveTo(16,a),n.lineTo(t-16,a),n.stroke();n.strokeStyle="rgba(255,140,170,0.5)",n.beginPath(),n.moveTo(40,0),n.lineTo(40,e),n.stroke(),n.fillStyle="rgba(30,40,60,0.75)",n.font="15px Georgia, serif",n.fillText("notes",52,30);const r=fi(i,1);return Bt.set(s,r),r}function yc(s=3){const t="grad"+s;if(Bt.has(t))return Bt.get(t);const e=new Uint8Array(s);for(let n=0;n<s;n++)e[n]=Math.round((n+1)*(255/s));const i=new ec(e,s,1,za);return i.minFilter=ye,i.magFilter=ye,i.generateMipmaps=!1,i.needsUpdate=!0,Bt.set(t,i),i}const qs=()=>yc(3);function Rt(s,t={}){return new Zn({color:new Ft(s),gradientMap:qs(),...t})}function Pe(s,t=.92,e=0){return new nn({color:new Ft(s),roughness:t,metalness:e})}class n0{constructor(t="high"){this.quality=t,this.root=new fe,this.colliders=[],this.landmarks={},this.spots={},this.clouds=[],this.petalData=[],this.lampMats=[],this.time=0,this.mood="day",this.hallLights=[],this.spawn=new C(0,0,24),this.courtCenter=new C(13,0,8),this.hoops=[],this.rooftopY=13,this.scene=null,this.buildSky(),this.buildLights(),this.buildGround(),this.buildSchool(),this.buildHall(),this.buildStudio(),this.buildRoof(),this.buildCourt(),this.buildFence(),this.buildTrees(),this.buildProps(),this.buildPetals(),this.setMood("day")}addColliderBox(t,e,i,n){this.colliders.push({kind:"box",x1:Math.min(t,i),z1:Math.min(e,n),x2:Math.max(t,i),z2:Math.max(e,n)})}addColliderCircle(t,e,i){this.colliders.push({kind:"circle",x:t,z:e,r:i})}mesh(t,e,i=0,n=0,r=0){const a=new vt(t,e);return a.position.set(i,n,r),a.castShadow=this.quality!=="low",a.receiveShadow=!0,a}boxMesh(t,e,i,n,r,a,o,l=0){const c=this.mesh(new le(t,e,i),n,r,a,o);return c.rotation.y=l,c}buildSky(){const t=new We(300,32,20);this.skyMat=new Yi({side:Be,depthWrite:!1,fog:!1,uniforms:{top:{value:new Ft("#3f7fd0")},bottom:{value:new Ft("#d8ecff")},sunDir:{value:new C(.4,.55,.3).normalize()},sunColor:{value:new Ft("#fff3d0")}},vertexShader:`varying vec3 vPos;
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
        }`});const e=new vt(t,this.skyMat);e.renderOrder=-10,this.root.add(e),this.landmarks.sky=e;const i=document.createElement("canvas");i.width=256,i.height=128;const n=i.getContext("2d"),r=n.createRadialGradient(128,64,8,128,64,120);r.addColorStop(0,"rgba(255,255,255,0.95)"),r.addColorStop(.4,"rgba(255,255,255,0.55)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r;for(let o=0;o<8;o++)n.beginPath(),n.ellipse(50+Math.random()*156,55+Math.random()*40,40+Math.random()*46,22+Math.random()*22,0,0,Math.PI*2),n.fill();const a=new sn(i);a.colorSpace=Le;for(let o=0;o<9;o++){const l=new Uh(new jl({map:a,transparent:!0,opacity:.55,depthWrite:!1,fog:!1})),c=o/9*Math.PI*2+Math.random(),u=120+Math.random()*90;l.position.set(Math.cos(c)*u,45+Math.random()*35,Math.sin(c)*u),l.scale.set(70+Math.random()*50,26+Math.random()*16,1),l.renderOrder=-5,this.clouds.push(l),this.root.add(l)}}buildLights(){this.hemi=new qh(13625087,6978915,1.05),this.root.add(this.hemi),this.sun=new Kh(16773334,2.1),this.sun.position.set(-28,46,34),this.sun.castShadow=this.quality!=="low";const t=this.quality==="ultra"?2048:1024;this.sun.shadow.mapSize.set(t,t);const e=this.sun.shadow.camera;e.left=-46,e.right=46,e.top=46,e.bottom=-46,e.near=1,e.far=180,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,this.sun.target.position.set(4,0,-2),this.root.add(this.sun,this.sun.target)}buildGround(){const t=Pe("#ffffff",1);t.map=Zm();const e=this.mesh(new Jt(260,260),t,0,-.02,0);e.rotation.x=-Math.PI/2,e.receiveShadow=!0,this.root.add(e);const i=gl(),n=Pe("#ffffff",.97);n.map=i.map,n.normalMap=i.normal,n.normalScale.set(.55,.55);const r=this.mesh(new Jt(64,66),n,0,0,2);r.rotation.x=-Math.PI/2,r.receiveShadow=!0,this.root.add(r);const a=Pe("#ffffff",.95);a.map=Xr("#cfcac2");const o=this.mesh(new Jt(7,46),a,0,.012,10);o.rotation.x=-Math.PI/2,o.receiveShadow=!0,this.root.add(o);const l=new Zn({color:15987178,gradientMap:qs()});for(let c=0;c<4;c++){const u=this.mesh(new Jt(4.6,.35),l,0,.02,-22-c*1.2);u.rotation.x=-Math.PI/2,this.root.add(u)}}buildSchool(){const t=Pe("#ffffff",.95);t.map=Us("#e7ded0");const e=Pe("#ffffff",.95);e.map=_l();const i=Rt("#f4efe6"),n=new nn({color:16777215,map:Qm(),roughness:.18,metalness:.35,transparent:!0,opacity:.82}),r=Rt("#3f4b5e"),a=Pe("#6b7480",.9),o=26,l=-36,c=12,u=13,f=o*2-4.4,h=this.boxMesh(f,u,c,t,0,u/2,l);h.receiveShadow=!0,this.root.add(h),this.landmarks.school=h,this.addColliderBox(-o,l-c/2,o,l+c/2);const m=this.boxMesh(o*2+.3,2.1,c+.3,e,0,1.05,l);this.root.add(m);for(const U of[4.4,8.6,12.8]){const G=this.boxMesh(o*2+.4,.35,c+.4,i,0,U,l);this.root.add(G)}const g=this.boxMesh(o*2+.6,.4,c+.6,a,0,u+.2,l);this.root.add(g);const x=l+c/2+.07,d=9;for(let U=0;U<3;U++){const G=2.6+U*4.2;for(let I=0;I<d;I++){const H=-o+3.4+I*((o*2-6.8)/(d-1));if(U===0&&Math.abs(H)<5.6)continue;const $=2.1,B=2.5,it=this.mesh(new Jt($,B),n,H,G+B/2,x);it.castShadow=!1,this.root.add(it);const X=this.boxMesh($+.22,B+.22,.16,r,H,G+B/2,x-.04);this.root.add(X);const tt=this.boxMesh(.08,B,.18,r,H,G+B/2,x+.02);this.root.add(tt);const et=this.boxMesh($+.4,.1,.34,i,H,G-.1,x+.06);this.root.add(et)}}const p=0,v=this.boxMesh(7.4,5.2,.7,i,p,2.6,l+c/2+.12);this.root.add(v);const E=Rt("#26303f",{});for(const U of[-1,1]){const G=this.boxMesh(2.5,4.2,.2,E,p+U*1.4,2.1,l+c/2+.55);this.root.add(G);const I=this.mesh(new We(.06,8,8),Rt("#d9c48a"),p+U*.35,2.1,l+c/2+.72);this.root.add(I),this.landmarks["door"+U]=G}const b=this.mesh(new Jt(6.2,1.2),n,p,4.8,l+c/2+.5);this.root.add(b);const T=this.boxMesh(9.2,.22,3.2,Rt("#d9d2c4"),p,4.6,l+c/2+1.6);this.root.add(T);for(const U of[-1,1]){const G=this.mesh(new ee(.08,.08,4.6,10),Rt("#5d6675"),p+U*4.2,2.3,l+c/2+2.9);this.root.add(G),this.addColliderCircle(p+U*4.2,l+c/2+2.9,.22)}for(let U=0;U<3;U++){const G=this.boxMesh(9.4-U*.5,.18,1+U*.8,Rt("#cfc7b8"),p,.09+U*.18,l+c/2+1.2+U*.75);G.receiveShadow=!0,this.root.add(G)}const w=document.createElement("canvas");w.width=1024,w.height=256;const _=w.getContext("2d");_.fillStyle="#12324c",_.fillRect(0,0,1024,256),_.fillStyle="#eaf4ff",_.font="bold 92px Georgia, serif",_.textAlign="center",_.textBaseline="middle",_.fillText("NORTHSIDE HIGH",512,112),_.font='34px "Trebuchet MS", sans-serif',_.fillStyle="#9fd8ff",_.fillText("est. 1954 · home of the falcons",512,196);const y=new sn(w);y.colorSpace=Le;const L=this.mesh(new Jt(8.6,2.15),new te({map:y}),0,6.6,l+c/2+.72);this.root.add(L),this.landmarks.sign=L;const R=this.boxMesh(4.6,3,3.6,t,7.2,u+.4+1.5,l-1.5);this.root.add(R);const N=this.boxMesh(1.3,2.3,.12,Rt("#2a3342"),6.1,u+.4+1.15,l+.34);this.root.add(N),this.landmarks.roofHut=R,this.spots.hallDoor={id:"hallDoor",pos:new C(0,0,l+c/2+1.4),label:{ru:"Войти в школу",en:"Enter the school"},radius:2.2},this.spots.roofDoor={id:"roofDoor",pos:new C(24,0,l+c/2+1.5),label:{ru:"Подняться на крышу",en:"Go up to the roof"},radius:2}}buildHall(){const e=new fe;e.position.set(-100,0,0),this.root.add(e);const i=g=>(e.add(g),g),n=Pe("#ffffff",.85);n.map=Xr("#bdb6aa");const r=i(this.mesh(new Jt(18,12),n,0,.02,-36));r.rotation.x=-Math.PI/2;const a=Pe("#ffffff",.95);a.map=Us("#efe6d6"),i(this.boxMesh(18.6,5.4,.4,a,0,2.7,-42.2));for(const g of[-1,1])i(this.boxMesh(.4,5.4,12.4,a,g*9.2,2.7,-36)),this.addColliderBox(-100+g*9,-42.4,-100+g*9.4,-29.8);for(const g of[-1,1])i(this.boxMesh(6.2,5.4,.4,a,g*6.1,2.7,-30)),this.addColliderBox(-100+g*6.1-3.1,-30.3,-100+g*6.1+3.1,-29.7);i(this.boxMesh(6.4,1.2,.4,a,0,4.8,-30)),i(this.boxMesh(18.6,.3,12.6,Rt("#f6f0e4"),0,5.4,-36)),this.addColliderBox(-100-9.2,-42.4,-100+9.2,-41.9);const o=Rt("#e8dfcf");i(this.boxMesh(.4,5.2,.6,o,-3.1,2.6,-29.9)),i(this.boxMesh(.4,5.2,.6,o,3.1,2.6,-29.9)),i(this.boxMesh(6.6,.4,.6,o,0,5.3,-29.9));const l=Rt("#4d7f9c"),c=Rt("#2f576e");for(let g=0;g<8;g++){const x=-31.6-g*.98;i(this.boxMesh(.9,2.2,.55,l,-8.35,1.1,x)),i(this.boxMesh(.06,.06,.62,c,-7.88,1.85,x)),i(this.boxMesh(.05,.14,.05,c,-7.86,1.1,x-.2))}this.addColliderBox(-100-8.9,-39.8,-100-7.85,-31.1),["basket","photo","festival","skyline"].forEach((g,x)=>{const d=i(this.mesh(new Jt(1.32,1.78),new te({map:Fs(g)}),8.94,2.55,-32.6-x*2.2));d.rotation.y=-Math.PI/2,d.rotation.z=(x%2?1:-1)*.02}),i(this.boxMesh(.14,2.4,1.5,Rt("#31465e"),-9.05,1.2,-36.4));const f=i(this.mesh(new Jt(.66,.86),new te({map:Fs("photo")}),-8.93,2.75,-36.4));f.rotation.y=Math.PI/2,i(this.boxMesh(1.2,2.4,3,Rt("#6b5b47"),8.4,1.2,-39.4));const h=i(this.mesh(new Jt(2.4,2),new nn({color:16777215,transparent:!0,opacity:.25,roughness:.1,metalness:.4}),7.78,1.35,-39.4));h.rotation.y=-Math.PI/2,this.addColliderBox(-100+7.8,-40.9,-91,-37.9);const m=this.bench(2.2,0,-34.5,0);m.position.x=-100+2.2,e.add(m);for(const g of[-32.5,-39.5]){const x=new Xo(16773852,1.6,17,2);x.position.set(0,4.6,g),e.add(x),this.hallLights.push(x),i(this.boxMesh(2.4,.08,.7,new te({color:16774883}),0,5.15,g))}this.spots.hallEntry={id:"hallEntry",pos:new C(-100,0,-32.2),label:{ru:"Выйти на улицу",en:"Go outside"},radius:2},this.spots.hallCenter={id:"hallCenter",pos:new C(-100,0,-36),label:{ru:"Школьный холл",en:"School hall"},radius:1.4},this.spots.studioDoor={id:"studioDoor",pos:new C(-100-7.2,0,-36.4),label:{ru:"Фотоклуб, кабинет 204",en:"Photo club, room 204"},radius:1.8}}buildStudio(){const e=new fe;e.position.set(-200,0,0),this.root.add(e);const i=x=>(e.add(x),x),n=Pe("#ffffff",.7);n.map=Wr("#b98d5c");const r=i(this.mesh(new Jt(9,7),n,0,.02,-36));r.rotation.x=-Math.PI/2;const a=Pe("#ffffff",.95);a.map=Us("#e9decd"),i(this.boxMesh(9.4,4.2,.3,a,0,2.1,-39.6)),i(this.boxMesh(9.4,4.2,.3,a,0,2.1,-32.4));for(const x of[-1,1])i(this.boxMesh(.3,4.2,7.4,a,x*4.6,2.1,-36)),this.addColliderBox(-200+x*4.45,-39.8,-200+x*4.75,-32.3);this.addColliderBox(-200-4.8,-39.8,-200+4.8,-39.5),this.addColliderBox(-200-4.8,-32.6,-200+4.8,-32.3),i(this.boxMesh(9.4,.2,7.4,Rt("#f3ead9"),0,4.3,-36));const o=new te({color:16771256}),l=i(this.mesh(new Jt(1.6,1.5),o,-4.62,2.4,-36.6));l.rotation.y=Math.PI/2;const c=new Xo(16766106,1.6,12,2);c.position.set(-3.6,2.6,-36.6),e.add(c),this.hallLights.push(c);const u=i(this.mesh(new ee(.12,.12,3.2,12),Rt("#8a7f70"),3.4,1.6,-38.4));u.rotation.z=Math.PI/2;const f=i(this.mesh(new Jt(4.2,3.4),new Zn({color:16052196,gradientMap:qs()}),1.6,1.7,-39.4));f.rotation.y=0;const h=Rt("#7a5a3c");i(this.boxMesh(2.6,.1,1.1,h,-2.4,.85,-38.6));for(const[x,d]of[[-1,-.4],[-1,.4],[1,-.4],[1,.4]])i(this.boxMesh(.08,.85,.08,h,-2.4+x*1.15,.42,-38.6+d*.4));i(this.boxMesh(.34,.24,.18,Rt("#22262f"),-2.6,1.03,-38.5));const m=i(this.mesh(new ee(.09,.1,.16,14),Rt("#39404f"),-2.6,1.03,-38.32));m.rotation.x=Math.PI/2;for(let x=0;x<4;x++)i(this.boxMesh(.44,.3,.008,new te({color:16249574}),-3.1+x*.52,.93,-38.9));for(let x=0;x<6;x++){const d=-3.2+x%3*1.2,p=2.5+Math.floor(x/3)*.9,v=i(this.mesh(new Jt(.85,.62),new te({color:x%2?15331830:16509144}),d,p,-39.42));v.rotation.z=(x%2?1:-1)*.03}i(this.boxMesh(1.1,1.6,.5,Rt("#5c6c7a"),3.6,.8,-35.6)),i(this.boxMesh(2,.12,.8,Rt("#6f4f33"),-.4,.42,-34.4));for(const x of[-.9,.9])i(this.boxMesh(.1,.42,.1,Rt("#6f4f33"),-.4+x,.21,-34.4));["photo","skyline","festival"].forEach((x,d)=>{const p=i(this.mesh(new Jt(1,1.35),new te({map:Fs(x)}),4.42,2.5,-34.2-d*1.5));p.rotation.y=-Math.PI/2}),this.spots.studioExit={id:"studioExit",pos:new C(-200,0,-33.2),label:{ru:"Выйти в холл",en:"Back to the hall"},radius:1.8},this.spots.studioCenter={id:"studioCenter",pos:new C(-200,0,-36),label:{ru:"Фотоклуб",en:"Photo club"},radius:1.4}}buildRoof(){const i=new fe;i.position.set(120,13,0),this.root.add(i);const n=x=>(i.add(x),x),r=Pe("#ffffff",.95);r.map=Xr("#a9aeb6");const a=n(this.mesh(new le(24,.6,16),r,0,-.3,0));a.receiveShadow=!0;const o=Pe("#ffffff",.95);o.map=_l(),n(this.mesh(new le(25,14,17),o,0,-7.3,0));const l=Rt("#cfc9bd"),c=Rt("#5f6b7c");n(this.boxMesh(24.4,.9,.4,l,0,.45,-8)),n(this.boxMesh(24.4,.9,.4,l,0,.45,8)),n(this.boxMesh(.4,.9,16,l,-12,.45,0)),n(this.boxMesh(.4,.9,16,l,12,.45,0)),this.addColliderBox(120-12.4,-8.4+0,120+12.4,-7.6),this.addColliderBox(120-12.4,7.6,120+12.4,8.4),this.addColliderBox(120-12.4,-8.4,120-11.6,8.4),this.addColliderBox(120+11.6,-8.4,120+12.4,8.4);for(let x=0;x<=12;x++){const d=-12+x*2;n(this.mesh(new le(.05,.9,.05),c,d,1.35,-8)),n(this.mesh(new le(.05,.9,.05),c,d,1.35,8))}for(let x=0;x<=8;x++){const d=-8+x*2;n(this.mesh(new le(.05,.9,.05),c,-12,1.35,d)),n(this.mesh(new le(.05,.9,.05),c,12,1.35,d))}n(this.boxMesh(24,.06,.06,c,0,1.8,-8)),n(this.boxMesh(24,.06,.06,c,0,1.8,8)),n(this.boxMesh(.06,.06,16,c,-12,1.8,0)),n(this.boxMesh(.06,.06,16,c,12,1.8,0)),n(this.mesh(new ee(1.5,1.5,2.4,18),Rt("#8f979f"),-7.5,1.5,-4.6));for(let x=0;x<4;x++)n(this.mesh(new ee(.07,.07,1.2,8),Rt("#5b6470"),-8.6+x*.73,.6,-4.6));n(this.mesh(new ar(1.65,.5,18),Rt("#6f7885"),-7.5,2.95,-4.6)),this.addColliderCircle(120-7.5,-4.6,1.75),n(this.mesh(new ee(.05,.08,6,8),Rt("#7a8391"),8.6,3.2,-5.5));for(let x=0;x<3;x++)n(this.mesh(new le(1.6-x*.4,.04,.04),Rt("#7a8391"),8.6,3.9+x*.7,-5.5));this.addColliderCircle(120+8.6,-5.5,.3);const u=this.bench(2.6,0,-4.2,0);u.position.x=120+2.4,i.add(u),this.addColliderBox(121,-4.9,120+3.8,-3.6);const f=this.bench(2.2,0,5.4,Math.PI);f.position.x=120-4.2,i.add(f),this.addColliderBox(120-5.4,4.8,117,6);for(const[x,d]of[[5.6,5.4],[-9.4,3.2]])n(this.mesh(new ee(.62,.5,.6,12),Rt("#a8724a"),x,.3,d)),n(this.mesh(new Kn(.66,1),Rt("#4e7f4a"),x,1,d)).scale.set(1,.9,1),this.addColliderCircle(120+x,d,.7);const h=new nn({color:16767392,emissive:16757340,emissiveIntensity:2.2});for(let x=0;x<16;x++){const d=x/15,p=-10+d*20,v=-7.2+Math.sin(d*Math.PI)*.6;n(this.mesh(new We(.055,8,6),h,p,2.3-Math.sin(d*Math.PI)*.4,v))}for(const x of[-10,10])n(this.mesh(new ee(.05,.06,2.6,8),Rt("#5f6b7c"),x,1.3,-7.2));n(this.boxMesh(4.2,2.8,3.2,(()=>{const x=Pe("#ffffff",.95);return x.map=Us("#e2d8c6"),x})(),7.4,1.4,4.6)),n(this.boxMesh(1.2,2.2,.1,Rt("#2a3342"),6.4,1.1,3.05)),this.addColliderBox(120+5.3,3,120+9.5,6.2);const m=new te({color:2766160,transparent:!0,opacity:.9}),g=new te({color:3951211});for(let x=0;x<26;x++){const d=-Math.PI*.75+x/25*Math.PI*1.5,p=46+Math.random()*60,v=Math.cos(d)*p,E=Math.sin(d)*p,b=12+Math.random()*34,T=6+Math.random()*10,w=6+Math.random()*10;if(n(this.mesh(new le(T,b,w),x%3?m:g,v,-13+b/2,E)),Math.random()>.5){const _=n(this.mesh(new le(T*.4,3,w*.4),g,v,-13+b+1.5,E));_.castShadow=!1}}this.spots.roofExit={id:"roofExit",pos:new C(120+6.4,13,2.4),label:{ru:"Спуститься вниз",en:"Go back down"},radius:2},this.spots.roofView={id:"roofView",pos:new C(118,13,-6.2),label:{ru:"Полюбоваться видом",en:"Take in the view"},radius:2.4},this.spots.roofCenter={id:"roofCenter",pos:new C(120,13,0),label:{ru:"Крыша",en:"Rooftop"},radius:1.4}}bench(t,e,i,n=0){const r=new fe,a=Pe("#ffffff",.85);a.map=Wr();const o=Rt("#3c4451");for(let l=0;l<3;l++){const c=new vt(new le(t,.07,.16),a);c.position.set(0,.44,-.2+l*.19),c.castShadow=!0,c.receiveShadow=!0,r.add(c)}for(let l=0;l<2;l++){const c=new vt(new le(t,.14,.06),a);c.position.set(0,.66+l*.17,-.3),r.add(c)}for(const l of[-1,1]){const c=new vt(new le(.08,.44,.5),o);c.position.set(l*(t/2-.16),.22,-.02),r.add(c);const u=new vt(new le(.06,.06,.56),o);u.position.set(l*(t/2-.16),.62,-.02),r.add(u)}return r.position.set(0,e,i),r.rotation.y=n,this.root.add(r),r}buildCourt(){const r=gl(),a=Pe("#ffffff",.95);a.map=r.map.clone(),a.map.needsUpdate=!0,a.map.repeat.set(3,5),a.normalMap=r.normal,a.normalScale.set(.35,.35);const o=this.mesh(new Jt(15,26),a,13,.018,8);o.rotation.x=-Math.PI/2,o.receiveShadow=!0,this.root.add(o);const l=new Zn({color:2781062,gradientMap:qs(),transparent:!0,opacity:.82}),c=new te({color:16119800,transparent:!0,opacity:.9});for(const h of[-1,1]){const m=this.mesh(new Jt(5.2,5.8),l,13,.022,8+h*10.1);m.rotation.x=-Math.PI/2,this.root.add(m);const g=this.mesh(new Cn(1.75,1.87,40),c,13,.026,8+h*(26/2-5.8));g.rotation.x=-Math.PI/2,this.root.add(g);const x=this.mesh(new Cn(6.6,6.72,44,1,h>0?Math.PI*.15:Math.PI*1.15,Math.PI*.86),c,13,.026,8+h*(26/2-1.4));x.rotation.x=-Math.PI/2,this.root.add(x);const d=this.mesh(new Jt(5.2,.08),c,13,.026,8+h*(26/2-.4));d.rotation.x=-Math.PI/2,this.root.add(d)}for(const h of[-1,1]){const m=this.mesh(new Jt(.08,26),c,13+h*7.3,.026,8);m.rotation.x=-Math.PI/2,this.root.add(m);const g=this.mesh(new Jt(15,.08),c,13,.026,8+h*(26/2-.2));g.rotation.x=-Math.PI/2,this.root.add(g)}const u=this.mesh(new Jt(15,.1),c,13,.026,8);u.rotation.x=-Math.PI/2,this.root.add(u);const f=this.mesh(new Cn(1.75,1.87,48),c,13,.026,8);f.rotation.x=-Math.PI/2,this.root.add(f);for(const h of[-1,1]){const m=8+h*13.2,g=new fe,x=Rt("#3d4653"),d=new vt(new ee(.11,.13,3.6,12),x);d.position.set(0,1.8,0),d.castShadow=!0,g.add(d);const p=new vt(new le(.12,.12,1.5),x);p.position.set(0,3.4,-h*.75),g.add(p);const v=new vt(new le(1.85,1.1,.07),Pe("#f2f5f8",.4));v.position.set(0,3.35,-h*1.45),g.add(v);const E=new vt(new le(1.95,1.2,.04),Rt("#e8622f"));E.position.set(0,3.35,-h*1.48),g.add(E);const b=new vt(new Jt(.62,.46),new te({color:15229487,side:$e}));b.position.set(0,3.28,-h*1.52),b.rotation.y=h>0?Math.PI:0,g.add(b);const T=new vt(new Pn(.23,.022,8,22),Rt("#e8622f"));T.rotation.x=Math.PI/2,T.position.set(0,3.05,-h*1.72),g.add(T);const w=new vt(new ee(.23,.14,.42,12,3,!0),new te({color:15922938,wireframe:!0,transparent:!0,opacity:.55}));w.position.set(0,2.83,-h*1.72),g.add(w),g.position.set(13,0,m),this.root.add(g),this.addColliderCircle(13,m,.35),this.hoops.push({rim:new C(13,3.05,m-h*1.72),board:v,dir:h}),this.landmarks["hoop"+(h>0?2:1)]=g}for(let h=0;h<3;h++){const m=this.boxMesh(1,.35+h*.34,10,Rt("#8b93a1"),4.1-h*1,(.35+h*.34)/2,8);this.root.add(m);const g=this.boxMesh(1,.1,10,Rt("#d9a24a"),13-15/2-1.4-h*1,.4+h*.34,8);this.root.add(g)}this.addColliderBox(13-15/2-2.1,3,13-15/2-.8,13),this.landmarks.court=o}buildFence(){const t=Rt("#5a6675"),e=Jm(),i=new te({map:e,transparent:!0,opacity:.62,side:$e,depthWrite:!1,alphaTest:.35}),n=(f,h,m,g)=>{const x=new Jt(m,2.6),d=new vt(x,i);d.position.set(f,1.3,h),d.rotation.y=g,this.root.add(d);const p=Math.max(2,Math.round(m/4));for(let E=0;E<=p;E++){const b=E/p-.5,T=f+Math.cos(g)*(b*m),w=h-Math.sin(g)*(b*m),_=this.mesh(new ee(.06,.07,2.75,8),t,T,1.38,w);this.root.add(_)}const v=this.mesh(new le(m,.06,.06),t,f,2.68,h);v.rotation.y=g,this.root.add(v)};n(0,34,62,0),n(-31,2,64,Math.PI/2),n(31,2,64,Math.PI/2),this.addColliderBox(-32,33.6,32,34.4),this.addColliderBox(-31.4,-30,-30.6,34),this.addColliderBox(30.6,-30,31.4,34);const r=Rt("#2d3b50");for(const f of[-1,1]){const h=this.boxMesh(.7,4.4,.7,r,f*4.6,2.2,33.4);this.root.add(h)}const a=this.boxMesh(10,.55,.6,r,0,4.4,33.4);this.root.add(a);const o=document.createElement("canvas");o.width=512,o.height=128;const l=o.getContext("2d");l.fillStyle="#12324c",l.fillRect(0,0,512,128),l.fillStyle="#ffcf6b",l.font="bold 52px Georgia, serif",l.textAlign="center",l.textBaseline="middle",l.fillText("GO FALCONS",256,66);const c=new sn(o);c.colorSpace=Le;const u=this.mesh(new Jt(3.4,.85),new te({map:c}),0,4.4,33.1);this.root.add(u),this.landmarks.gate=u}buildTrees(){const t=[[-16,-18,1.05],[-24,-10,.9],[-19,2,1.1],[-25,16,.95],[-15,26,1],[22,-16,1],[27,6,.9],[24,24,1.05],[8,28,.85],[-6,28,.95],[10,-22,.8],[-11,-22,.85]],e=Pe("#ffffff",.95);e.map=Wr("#7a4f2e");const i=[Rt("#ffc2d6"),Rt("#ffd7e4"),Rt("#ffb0c9")],n=[Rt("#5e924c"),Rt("#6fa35a"),Rt("#517f42")];t.forEach(([r,a,o],l)=>{const c=new fe,u=new vt(new ee(.16*o,.28*o,3.4*o,10),e);u.position.y=1.7*o,u.castShadow=!0,c.add(u);for(let g=0;g<3;g++){const x=new vt(new ee(.05*o,.1*o,1.6*o,6),e),d=g/3*Math.PI*2+l;x.position.set(Math.cos(d)*.5*o,2.9*o,Math.sin(d)*.5*o),x.rotation.set(Math.cos(d)*.6,0,Math.sin(d)*.6),c.add(x)}const h=l%3!==2?i:n,m=4;for(let g=0;g<m;g++){const x=(1.1+Math.random()*.6)*o,d=new vt(new Kn(x,1),h[g%h.length]),p=g/m*Math.PI*2+l*1.7;d.position.set(Math.cos(p)*.8*o,(3.6+Math.sin(g*2.1)*.5)*o,Math.sin(p)*.8*o),d.castShadow=!0,d.receiveShadow=!0,d.scale.y=.85,c.add(d)}c.position.set(r,0,a),this.root.add(c),this.addColliderCircle(r,a,.42*o),this.landmarks["tree"+l]=c;for(let g=0;g<7;g++)this.petalData.push({seed:Math.random()*1e3,speed:.35+Math.random()*.6,radius:1.4+Math.random()*1.8,height:3+Math.random()*2.2,center:new C(r,0,a),phase:Math.random()*Math.PI*2})});for(let r=0;r<8;r++){const a=-22+r*6.2;if(Math.abs(a)<6)continue;const o=this.mesh(new Kn(.8,1),Rt(r%2?"#4f8247":"#5d9152"),a,.55,-28.6);o.scale.set(1.4,.9,1.1),this.root.add(o),this.addColliderCircle(a,-28.6,.9)}}buildPetals(){const t=this.petalData.length*3,e=new Float32Array(t*3),i=new Float32Array(t);for(let a=0;a<t;a++)i[a]=.11+Math.random()*.12;const n=new Ne;n.setAttribute("position",new Si(e,3)),n.setAttribute("size",new Si(i,1));const r=new ic({map:t0(),size:.14,transparent:!0,opacity:.95,depthWrite:!1,sizeAttenuation:!0,color:16767462});this.petals=new kh(n,r),this.petals.frustumCulled=!1,this.petalGeo=n,this.root.add(this.petals)}buildProps(){const t=this.bench(2.6,0,20);t.position.x=-3,t.rotation.y=Math.PI,this.root.add(t),this.addColliderBox(-4.4,19.3,-1.6,20.9);const e=this.bench(2.6,0,6);e.position.x=-3,this.root.add(e),this.addColliderBox(-4.4,5.3,-1.6,6.9);const i=Rt("#b9b2a4"),n=this.mesh(new ee(2,2.2,.5,24),i,-12,.25,12);this.root.add(n);const r=this.mesh(new ns(1.75,28),new nn({color:5217988,roughness:.1,metalness:.5,transparent:!0,opacity:.9}),-12,.52,12);r.rotation.x=-Math.PI/2,this.root.add(r);const a=this.mesh(new ee(.22,.3,1.5,12),i,-12,1.2,12);this.root.add(a);const o=this.mesh(new ee(.7,.3,.25,16),i,-12,2,12);this.root.add(o),this.addColliderCircle(-12,12,2.25),this.landmarks.fountain=n;const l=Rt("#6b5136");this.boxMesh(2.9,2.1,.16,l,-6.2,1.85,-29.2);const c=this.mesh(new Jt(2.6,1.8),Pe("#c8a97a",.95),-6.2,1.85,-29.1);this.root.add(c),["festival","basket","photo","skyline"].forEach((g,x)=>{const d=this.mesh(new Jt(.62,.84),new te({map:Fs(g)}),-7.2+x%2*1.5+(x>1?.5:0),2.2-Math.floor(x/2)*.95,-29.03);d.rotation.z=(Math.random()-.5)*.08,this.root.add(d)}),[-7.4,-5].forEach(g=>this.root.add(this.mesh(new ee(.05,.05,1.2,8),l,g,.6,-29.2))),this.addColliderBox(-7.7,-29.5,-4.7,-28.9),this.landmarks.notice=c,this.spots.notice={id:"notice",pos:new C(-6.2,0,-27.8),label:{ru:"Доска объявлений",en:"Notice board"},radius:2};for(const[g,x]of[[-20,22],[6,30],[26,20],[-26,-6],[20,-20]]){const d=this.mesh(new ee(.07,.09,4.2,8),Rt("#3d4653"),g,2.1,x);this.root.add(d);const p=new nn({color:16773840,emissive:16764810,emissiveIntensity:.3,roughness:.4}),v=this.mesh(new We(.22,10,8),p,g,4.25,x);this.root.add(v),this.lampMats.push(p),this.addColliderCircle(g,x,.2)}for(const[g,x]of[[2,18],[-2,-24],[21,3]]){const d=this.mesh(new ee(.28,.24,.8,12),Rt("#4b7247"),g,.4,x);this.root.add(d),this.addColliderCircle(g,x,.32)}const h=new fe,m=new vt(new ee(.04,.04,1.4,8),Rt("#4a5361"));m.rotation.z=Math.PI/2,m.position.y=.9,h.add(m);for(const g of[-1,1]){const x=new vt(new ee(.04,.05,.95,8),Rt("#4a5361"));x.position.set(g*.65,.47,0),h.add(x)}h.position.set(4.6,0,14),h.rotation.y=.4,this.root.add(h),this.addColliderCircle(4.6,14,.35),this.landmarks.ballRack=h,this.spots.ballRack={id:"ballRack",pos:new C(4.6,0,14.8),label:{ru:"Взять мяч",en:"Take the ball"},radius:1.7};for(let g=0;g<9;g++){const x=-22+Math.random()*44,d=-24+Math.random()*52;if(Math.abs(x-13)<9&&Math.abs(d-8)<14)continue;const p=this.mesh(new ns(.5+Math.random()*.9,16),new te({color:16761044,transparent:!0,opacity:.32,depthWrite:!1}),x,.015,d);p.rotation.x=-Math.PI/2,this.root.add(p)}}setMood(t){if(this.mood===t)return;this.mood=t;const e=this.skyMat.uniforms;t==="day"?(e.top.value.set("#4a86d8"),e.bottom.value.set("#dcefff"),e.sunColor.value.set("#fff6da"),e.sunDir.value.set(-.45,.62,.42).normalize(),this.sun.color.set("#fff2dd"),this.sun.intensity=2.2,this.sun.position.set(-30,50,36),this.hemi.color.set("#d6eaff"),this.hemi.groundColor.set("#75855f"),this.hemi.intensity=1,this.scene&&(this.scene.fog=null),this.lampMats.forEach(i=>{i.emissiveIntensity=.15}),this.hallLights.forEach(i=>{i.intensity=1.4}),this.clouds.forEach(i=>{i.material.opacity=.5})):(e.top.value.set("#20335e"),e.bottom.value.set("#ffb27a"),e.sunColor.value.set("#ffd8a0"),e.sunDir.value.set(-.85,.14,-.35).normalize(),this.sun.color.set("#ffb784"),this.sun.intensity=1.75,this.sun.position.set(46,16,-26),this.hemi.color.set("#8fa7d6"),this.hemi.groundColor.set("#5a4752"),this.hemi.intensity=.75,this.scene&&(this.scene.fog=new qa("#e9a479",40,190)),this.lampMats.forEach(i=>{i.emissiveIntensity=1.9}),this.hallLights.forEach(i=>{i.intensity=1}),this.clouds.forEach(i=>{i.material.opacity=.75}))}get currentMood(){return this.mood}update(t,e){this.time+=t;const i=this.petalGeo.getAttribute("position"),n=i.array;for(let r=0;r<this.petalData.length;r++){const a=this.petalData[r];for(let o=0;o<3;o++){const l=(r*3+o)*3,c=this.time*a.speed+a.phase+o*1.7,u=(c*.35+o*.33)%1;n[l]=a.center.x+Math.cos(c*.8+o)*a.radius+Math.sin(c*1.6)*.3,n[l+1]=a.height*(1-u)+.15,n[l+2]=a.center.z+Math.sin(c*.7+o*2)*a.radius+Math.cos(c*1.3)*.3}}i.needsUpdate=!0;for(let r=0;r<this.clouds.length;r++){const a=this.clouds[r];a.position.x+=t*(.6+r*.08),a.position.x>240&&(a.position.x=-240)}this.landmarks.sky.position.copy(e)}}const s0=new te({color:1515571,side:Be}),r0=()=>yc(3);function Qe(s,t={}){return new Zn({color:new Ft(s),gradientMap:r0(),...t})}class a0{constructor(t){this.group=new fe,this.body=new fe,this.head=new fe,this.hairGroup=new fe,this.armL=new fe,this.armR=new fe,this.legL=new fe,this.legR=new fe,this.walkPhase=0,this.idlePhase=Math.random()*Math.PI*2,this.emotion="neutral",this.emotionT=0,this.blinkT=2+Math.random()*4,this.hairTail=null,this.headBaseY=0,this.speechT=0,this.shootPose=0,this.options=t,this.height=t.height??1.68;const e=this.height/1.68,i=t.build??1;this.group.add(this.body),this.body.scale.set(e*i,e,e*i);const n=Qe(t.skin),r=Qe(t.top),a=Qe(t.bottom),o=Qe(t.shoes),l=new ui(.075,.58,4,10);for(const[w,_]of[[this.legL,-1],[this.legR,1]]){w.position.set(.085*_,.8,0);const y=new vt(l,a);y.position.y=-.32,y.castShadow=!0,w.add(y),this.addOutline(y,1.06);const L=new vt(new le(.15,.1,.26),o);L.position.set(0,-.62,.04),L.castShadow=!0,w.add(L),this.body.add(w)}if(t.skirt||t.shorts){const w=new vt(new ee((t.skirt,.2),t.skirt?.31:.24,t.skirt?.3:.22,14),a);w.position.y=.7,w.castShadow=!0,this.body.add(w),this.addOutline(w,1.05)}const c=new ui(.19,.34,5,14);this.torso=new vt(c,r),this.torso.position.y=1.08,this.torso.scale.set(1,1,.78),this.torso.castShadow=!0,this.body.add(this.torso),this.addOutline(this.torso,1.055);const u=new vt(new ee(.115,.14,.08,14),Qe(t.accent));u.position.y=1.31,this.body.add(u);const f=new vt(new ee(.06,.07,.1,10),n);f.position.y=1.35,this.body.add(f);const h=new ui(.058,.42,4,8),m=new We(.062,10,8);for(const[w,_]of[[this.armL,-1],[this.armR,1]]){w.position.set(.225*_*(t.build??1),1.26,0);const y=new vt(h,r);y.position.y=-.24,y.castShadow=!0,w.add(y),this.addOutline(y,1.07);const L=new vt(m,n);L.position.y=-.5,w.add(L),this.body.add(w)}this.head.position.y=1.5,this.headBaseY=1.5,this.body.add(this.head);const g=new vt(new We(.2,22,18),n);g.scale.set(1,1.05,.97),g.castShadow=!0,this.head.add(g),this.addOutline(g,1.05);const x=new We(.032,12,10),d=new te({color:2300459}),p=new te({color:16777215});this.eyeL=new vt(x,d),this.eyeR=new vt(x,d);for(const[w,_]of[[this.eyeL,-1],[this.eyeR,1]]){w.position.set(.072*_,.012,.183),w.scale.set(1,1.28,.55),this.head.add(w);const y=new vt(new We(.011,8,6),p);y.position.set(.072*_+.012,.03,.196),this.head.add(y)}const v=new le(.062,.011,.014),E=new te({color:t.hair});this.browL=new vt(v,E),this.browR=new vt(v,E),this.browL.position.set(-.074,.078,.186),this.browR.position.set(.074,.078,.186),this.head.add(this.browL,this.browR),this.mouth=new vt(new We(.028,10,8),new te({color:9189963})),this.mouth.position.set(0,-.072,.188),this.mouth.scale.set(1.1,.4,.4),this.head.add(this.mouth);const b=new te({color:16748456,transparent:!0,opacity:0}),T=new ns(.036,12);if(this.blushL=new vt(T,b),this.blushR=new vt(T,b.clone()),this.blushL.position.set(-.115,-.028,.168),this.blushR.position.set(.115,-.028,.168),this.blushL.rotation.y=-.45,this.blushR.rotation.y=.45,this.head.add(this.blushL,this.blushR),t.glasses){const w=new vt(new Pn(.05,.006,6,18),new te({color:2765638}));w.position.set(-.072,.012,.19);const _=w.clone();_.position.x=.072,this.head.add(w,_)}this.buildHair(t),this.buildAccessory(t),this.head.add(this.hairGroup),this.shadow=new vt(new Jt(.9,.9),new te({transparent:!0,opacity:.28,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.position.y=.012,this.group.add(this.shadow)}addOutline(t,e){const i=new vt(t.geometry,s0);i.scale.multiplyScalar(e),t.add(i)}buildHair(t){const e=Qe(t.hair),i=Qe(t.hairHighlight??t.hair,{}),n=new vt(new We(.212,20,16,0,Math.PI*2,0,Math.PI*.62),e);n.position.y=.012,n.scale.set(1.02,1.06,1.04),n.castShadow=!0,this.hairGroup.add(n),this.addOutline(n,1.045);const r=new vt(new We(.2,18,12,0,Math.PI,Math.PI*.05,Math.PI*.34),e);if(r.position.set(0,.055,.02),r.rotation.x=-.25,r.scale.set(1.03,.9,1.03),this.hairGroup.add(r),t.hairStyle==="bob"){const a=new vt(new ui(.055,.15,4,8),e);a.position.set(-.185,-.06,.01);const o=a.clone();o.position.x=.185;const l=new vt(new ui(.11,.1,4,10),e);l.position.set(0,-.06,-.11),l.scale.set(1.1,1,.7),this.hairGroup.add(a,o,l)}else if(t.hairStyle==="long"||t.hairStyle==="ponytail"||t.hairStyle==="wavy"){const a=new vt(new ui(.135,.34,5,12),e);a.position.set(0,-.28,-.1),a.scale.set(1.06,1,.6),a.castShadow=!0,this.hairGroup.add(a);const o=new vt(new ui(.05,.24,4,8),e);o.position.set(-.19,-.16,.03);const l=o.clone();if(l.position.x=.19,this.hairGroup.add(o,l),t.hairStyle==="ponytail"||t.hairStyle==="wavy"){const c=new fe;c.position.set(0,.02,-.18);const u=new vt(new ui(.075,.42,5,10),e);u.position.set(0,-.26,-.06),u.rotation.x=.16;const f=new vt(new ui(.055,.2,4,8),i);f.position.set(.02,-.52,-.11),f.rotation.z=.12,c.add(u,f),this.hairGroup.add(c),this.hairTail=c}}else if(t.hairStyle==="spiky")for(let a=0;a<7;a++){const o=new vt(new ar(.06,.16,6),e),l=a/7*Math.PI*2;o.position.set(Math.cos(l)*.14,.16+Math.sin(l*2)*.02,Math.sin(l)*.13),o.rotation.set(Math.sin(l)*.5,0,-Math.cos(l)*.5),this.hairGroup.add(o)}}buildAccessory(t){if(t.accessory==="camera"){const e=new fe,i=Qe("#22262f"),n=new vt(new le(.16,.1,.07),i),r=new vt(new ee(.036,.04,.06,14),Qe("#3a4152"));r.rotation.x=Math.PI/2,r.position.z=.06;const a=new vt(new le(.05,.03,.02),Qe("#f4f7ff"));a.position.set(.05,.06,.02),e.add(n,r,a),e.position.set(0,1.03,.17),this.body.add(e);const o=new vt(new Pn(.17,.008,4,20,Math.PI),Qe("#31384a"));o.position.set(0,1.18,.06),o.rotation.x=Math.PI/2,o.rotation.z=Math.PI,this.body.add(o)}else if(t.accessory==="headphones"){const e=new vt(new Pn(.19,.018,6,20,Math.PI),Qe("#2a2f3d"));e.position.y=.06,e.rotation.z=Math.PI;const i=new vt(new ee(.055,.055,.04,12),Qe("#2a2f3d"));i.rotation.z=Math.PI/2,i.position.set(-.2,-.01,.01);const n=i.clone();n.position.x=.2,this.hairGroup.add(e,i,n)}}setEmotion(t){this.emotion=t,this.emotionT=0;const e={neutral:[0,0],smile:[-.05,.05],laugh:[-.08,.08],surprise:[.12,.12],sad:[.14,-.14],shy:[.06,-.06],angry:[-.18,.18],smug:[-.1,.04],soft:[0,0]},[i,n]=e[t];this.browL.rotation.z=-i,this.browR.rotation.z=n;const r={neutral:[1.1,.4,.028],smile:[1.5,.5,.02],laugh:[1.9,1.2,.03],surprise:[.7,.9,.026],sad:[1,.35,.024],shy:[1.2,.45,.022],angry:[.9,.5,.026],smug:[1.4,.35,.024],soft:[1.3,.45,.022]},[a,o,l]=r[t];this.mouth.scale.set(a,o,l/.028*.4),this.mouth.position.y=t==="surprise"?-.082:-.072;const c=t==="shy"||t==="laugh"?.5:t==="smile"||t==="soft"?.22:0;this.blushL.material.opacity=c,this.blushR.material.opacity=c;const u=t==="surprise"?1.5:t==="laugh"?.55:1;this.eyeL.scale.y=1.28*u,this.eyeR.scale.y=1.28*u}setTalking(t){t&&(this.speechT=Math.max(this.speechT,.001))}update(t,e,i=0){this.emotionT+=t,this.idlePhase+=t*(e?6.2*Math.max(.6,i):1.5);const n=e?Math.min(1,i/4.4):0,r=Math.sin(this.idlePhase)*(.55+n*.45)*n;this.legL.rotation.x=r,this.legR.rotation.x=-r,this.armL.rotation.x=-r*.85,this.armR.rotation.x=r*.85,this.armL.rotation.z=.08+n*.06,this.armR.rotation.z=-.08-n*.06;const a=e?Math.abs(Math.sin(this.idlePhase))*.035*n:Math.sin(this.idlePhase*.9)*.008;if(this.body.position.y=a,this.torso.rotation.z=Math.sin(this.idlePhase)*.02*n,this.head.rotation.z=-this.torso.rotation.z*.5,this.head.position.y=this.headBaseY+Math.sin(this.idlePhase*2)*.004,this.hairTail&&(this.hairTail.rotation.x=Math.sin(this.idlePhase*.9)*.05*(1+n)),this.shootPose>0&&(this.armR.rotation.x=-2.35*this.shootPose,this.armL.rotation.x=-2.1*this.shootPose,this.armR.rotation.z=-.25,this.armL.rotation.z=.25),this.blinkT-=t,this.blinkT<0&&(this.blinkT=2.4+Math.random()*4.5,this.eyeL.scale.y=.15,this.eyeR.scale.y=.15,window.setTimeout(()=>{this.eyeL.scale.y=this.emotion==="surprise"?1.8:1.28,this.eyeR.scale.y=this.emotion==="surprise"?1.8:1.28},120)),this.speechT>0){this.speechT-=t;const o=.6+Math.abs(Math.sin(performance.now()*.018))*1.4;this.mouth.scale.y=o,this.speechT<=0&&this.setEmotion(this.emotion)}}stopTalking(){this.speechT=0,this.mouth.scale.y=.4}wave(){const t=performance.now(),e=()=>{const i=(performance.now()-t)/900;if(i>=1){this.armR.rotation.z=-.08;return}this.armR.rotation.z=-2.2+Math.sin(i*Math.PI*4)*.28,this.armR.rotation.x=-.35,requestAnimationFrame(e)};e()}faceTowards(t,e,i=6){const n=t.x-this.group.position.x,r=t.z-this.group.position.z;if(n*n+r*r<4e-4)return;const a=Math.atan2(n,r);let o=this.group.rotation.y,l=a-o;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;this.group.rotation.y=o+l*Math.min(1,e*i)}}class o0{constructor(t){this.pos=new C(0,0,24),this.yaw=Math.PI,this.groundY=0,this.radius=.33,this.speed=0,this.moving=0,this.onGround=!0,this.locked=!1,this.vy=0,this.stepTimer=0,this.targetYaw=Math.PI,this.temp=new C,this.area="yard",this.onFootstep=null,this.character=t,t.group.position.copy(this.pos)}setPosition(t,e,i){this.pos.set(t,e,i),this.groundY=e,this.character.group.position.copy(this.pos),this.vy=0,this.onGround=!0}faceYaw(t){this.yaw=t,this.targetYaw=t,this.character.group.rotation.y=t}update(t,e,i,n,r){const a=e.move,o=!this.locked&&a.lengthSq()>.001,l=e.run&&!this.locked,c=l?5.2:2.6,u=this.temp.set(-Math.sin(i),0,-Math.cos(i)),f=-u.z,h=u.x;let m=0,g=0;if(o){m=u.x*-a.y+f*a.x,g=u.z*-a.y+h*a.x;const p=Math.hypot(m,g)||1;m/=p,g/=p,this.targetYaw=Math.atan2(m,g)}const x=o?c*Math.min(1,a.length()):0;this.speed+=(x-this.speed)*Math.min(1,t*(o?9:12)),this.speed<.02&&(this.speed=0),o&&(this.pos.x+=m*this.speed*t,this.pos.z+=g*this.speed*t),this.resolveCollisions(n),r&&this.onGround&&!this.locked&&(this.vy=5.4,this.onGround=!1,this.character.group.position.y=this.pos.y),this.onGround?this.pos.y=this.groundY:(this.vy-=16*t,this.pos.y+=this.vy*t,this.pos.y<=this.groundY&&(this.pos.y=this.groundY,this.vy=0,this.onGround=!0));let d=this.targetYaw-this.yaw;for(;d>Math.PI;)d-=Math.PI*2;for(;d<-Math.PI;)d+=Math.PI*2;this.yaw+=d*Math.min(1,t*11),this.character.group.rotation.y=this.yaw,this.character.group.position.set(this.pos.x,this.pos.y,this.pos.z),this.moving+=(this.speed/5.2-this.moving)*Math.min(1,t*8),this.character.update(t,this.speed>.15,this.speed),this.speed>.4?(this.stepTimer-=t*(l?1.55:1),this.stepTimer<=0&&(this.stepTimer=.34,this.onFootstep?.(!1))):this.stepTimer=0}resolveCollisions(t){const e=this.radius;for(const i of t)if(i.kind==="box"){const n=Math.max(i.x1,Math.min(this.pos.x,i.x2)),r=Math.max(i.z1,Math.min(this.pos.z,i.z2)),a=this.pos.x-n,o=this.pos.z-r,l=a*a+o*o;if(l<e*e)if(l<1e-6){const u=Math.abs(this.pos.x-i.x1),f=Math.abs(i.x2-this.pos.x),h=Math.abs(this.pos.z-i.z1),m=Math.abs(i.z2-this.pos.z),g=Math.min(u,f,h,m);g===u?this.pos.x=i.x1-e:g===f?this.pos.x=i.x2+e:g===h?this.pos.z=i.z1-e:this.pos.z=i.z2+e}else{const u=Math.sqrt(l);this.pos.x=n+a/u*e,this.pos.z=r+o/u*e}}else{const n=this.pos.x-i.x,r=this.pos.z-i.z,a=e+i.r,o=n*n+r*r;if(o<a*a&&o>1e-6){const l=Math.sqrt(o);this.pos.x=i.x+n/l*a,this.pos.z=i.z+r/l*a}}}get position(){return this.character.group.position}}class l0{constructor(t){this.yaw=Math.PI,this.pitch=.16,this.dist=4.4,this.targetDist=4.4,this.mode="follow",this.photoZoom=1,this.pos=new C,this.lookGoal=new C,this.fixedPos=new C,this.fixedLook=new C,this.followFocus=new C,this.bobT=0,this.shakeT=0,this.shakeAmp=0,this.roll=0,this.sensitivity=1,this.allowLook=!0,this.camera=new ri(58,t,.1,420),this.camera.position.set(0,3,10)}resize(t){this.camera.aspect=t,this.camera.updateProjectionMatrix()}setTargetDistance(t){this.targetDist=t}applyLook(t){if(!this.allowLook)return;this.yaw-=t.x*this.sensitivity,this.pitch+=t.y*this.sensitivity;const e=this.mode==="photo"?-.65:-.55,i=this.mode==="photo"?1:.95;this.pitch=Math.max(e,Math.min(i,this.pitch))}forward(t=new C){return t.set(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch)).normalize()}flatForward(t=new C){return t.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)).normalize()}setFollow(t,e=!1){if(this.followFocus.copy(t),e){const i=this.offset();this.pos.copy(t).add(i),this.camera.position.copy(this.pos),this.camera.lookAt(t)}}offset(t=new C){const e=Math.cos(this.pitch);return t.set(Math.sin(this.yaw)*e*this.dist,Math.sin(this.pitch)*this.dist+.85,Math.cos(this.yaw)*e*this.dist)}update(t,e,i){if(this.dist+=(this.targetDist-this.dist)*Math.min(1,t*4),this.mode==="follow"){this.followFocus.lerp(e,Math.min(1,t*10));const n=this.offset(),r=this.followFocus.clone().add(n);r.y<this.followFocus.y-.4&&(r.y=this.followFocus.y-.4),this.pos.lerp(r,Math.min(1,t*9)),this.camera.position.copy(this.pos),this.bobT+=t*(4+i*10);const a=Math.sin(this.bobT)*.02*i;this.camera.position.y+=a,this.camera.lookAt(this.followFocus.x,this.followFocus.y+.25,this.followFocus.z),this.roll*=.9,this.camera.rotation.z=this.roll}else this.mode==="photo"?(this.followFocus.lerp(e,Math.min(1,t*20)),this.camera.position.copy(this.followFocus),this.camera.rotation.set(this.pitch,this.yaw,0,"YXZ"),this.camera.fov+=(58/this.photoZoom-this.camera.fov)*Math.min(1,t*8),this.camera.updateProjectionMatrix()):this.mode==="cutscene"&&(this.pos.lerp(this.fixedPos,Math.min(1,t*3.2)),this.lookGoal.lerp(this.fixedLook,Math.min(1,t*3.2)),this.camera.position.copy(this.pos),this.camera.lookAt(this.lookGoal));this.shakeT>0&&(this.shakeT-=t,this.camera.position.x+=(Math.random()-.5)*this.shakeAmp,this.camera.position.y+=(Math.random()-.5)*this.shakeAmp)}setPhotoFov(t=!1){t&&(this.photoZoom=1,this.camera.fov=58,this.camera.updateProjectionMatrix())}cutTo(t,e,i=!1){this.mode="cutscene",this.fixedPos.copy(t),this.fixedLook.copy(e),i&&(this.pos.copy(t),this.lookGoal.copy(e),this.camera.position.copy(t),this.camera.lookAt(e))}follow(){this.mode="follow",this.camera.fov=58,this.camera.updateProjectionMatrix()}shake(t=.08,e=.3){this.shakeAmp=t,this.shakeT=e}zoom(t){this.photoZoom=Math.max(1,Math.min(6,t))}}class c0{constructor(t){this.canvas=t,this.keys=new Set,this.move=new Ct,this.run=!1,this.shootHeld=!1,this.runHeld=!1,this.look=new Ct,this.sensitivity=1,this.invertY=!1,this.enabled=!0,this.pressed=new Set,this.pointerLook=new Map,this.stickPointer=null,this.stickOrigin=new Ct,this.stickVec=new Ct,this.stickZone=null,this.stickEl=null,this.isTouch=!1,this.isTouch=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.bindKeyboard(),this.bindPointer()}get touchMode(){return this.isTouch||this.stickPointer!==null}bindKeyboard(){window.addEventListener("keydown",t=>{if(!(t.target instanceof HTMLInputElement))switch(this.keys.add(t.code),t.code){case"Space":this.pressed.add("jump"),t.preventDefault();break;case"KeyE":this.pressed.add("interact");break;case"KeyP":this.pressed.add("photo");break;case"Escape":this.pressed.add("menu");break;case"KeyM":this.pressed.add("map");break;case"KeyF":this.pressed.add("shoot"),this.shootHeld=!0;break;case"ShiftLeft":case"ShiftRight":this.run=!0;break;case"Enter":this.pressed.add("skip");break}}),window.addEventListener("keyup",t=>{this.keys.delete(t.code),(t.code==="ShiftLeft"||t.code==="ShiftRight")&&(this.run=!1),t.code==="KeyF"&&(this.shootHeld=!1)}),window.addEventListener("blur",()=>{this.keys.clear(),this.run=!1})}bindPointer(){this.canvas.addEventListener("pointerdown",i=>{this.enabled&&(i.pointerType==="mouse"&&i.button!==0||this.pointerLook.set(i.pointerId,{x:i.clientX,y:i.clientY}))}),window.addEventListener("pointermove",i=>{if(!this.enabled)return;if(this.stickPointer===i.pointerId){this.updateStick(i.clientX,i.clientY);return}const n=this.pointerLook.get(i.pointerId);if(!n)return;const r=i.clientX-n.x,a=i.clientY-n.y;n.x=i.clientX,n.y=i.clientY;const o=(i.pointerType==="touch"?.0055:.0042)*this.sensitivity;this.look.x-=r*o,this.look.y+=(this.invertY?a:-a)*o});const e=i=>{this.pointerLook.delete(i.pointerId),this.stickPointer===i.pointerId&&this.releaseStick()};window.addEventListener("pointerup",e),window.addEventListener("pointercancel",e)}attachStick(t,e){this.stickZone=t,this.stickEl=e,t.addEventListener("pointerdown",i=>{if(!this.enabled)return;i.preventDefault(),this.stickPointer=i.pointerId,this.stickOrigin.set(i.clientX,i.clientY),e.classList.add("on"),e.style.left=i.clientX+"px",e.style.top=i.clientY+"px";const n=e.querySelector("i");n&&(n.style.transform="translate(0,0)")})}updateStick(t,e){const i=t-this.stickOrigin.x,n=e-this.stickOrigin.y,r=46,a=Math.hypot(i,n)||1,o=Math.min(a,r),l=i/a*(o/r),c=n/a*(o/r);if(this.stickVec.set(l,c),this.stickEl){const u=this.stickEl.querySelector("i");u&&(u.style.transform=`translate(${o*(i/a)}px, ${o*(n/a)}px)`)}}releaseStick(){this.stickPointer=null,this.stickVec.set(0,0),this.stickEl?.classList.remove("on")}update(){let t=0,e=0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(e-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(e+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(t-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(t+=1);const i=new Ct(t,e);i.lengthSq()>1&&i.normalize();const n=this.stickVec;n.lengthSq()>.01?this.move.set(n.x,n.y):this.move.copy(i),this.stickVec.lengthSq()>.35&&(this.run=this.stickVec.length()>.82),this.keys.size===0&&!this.runHeld&&(this.run=this.stickVec.length()>.85),this.runHeld&&(this.run=!0)}consumeLook(t){return t.copy(this.look),this.look.set(0,0),t}wasPressed(t){return this.pressed.has(t)}consume(t){const e=this.pressed.has(t);return this.pressed.delete(t),e}trigger(t){this.pressed.add(t)}setShootHeld(t){this.shootHeld=t,t&&this.pressed.add("shoot")}setRunHeld(t){this.runHeld=t}endFrame(){this.pressed.clear()}releaseAll(){this.keys.clear(),this.pressed.clear(),this.look.set(0,0),this.move.set(0,0),this.run=!1,this.releaseStick(),this.shootHeld=!1,this.runHeld=!1}}const h0={day:{bpm:88,chords:[[0,4,7,11],[-3,2,5,9],[-5,0,4,7],[5,9,12,14]],bassEvery:2,arp:[0,2,1,3,2,1,3,2],bright:2400},court:{bpm:104,chords:[[0,3,7,10],[-2,2,5,9],[-4,0,3,7],[3,7,10,12]],bassEvery:1,arp:[0,1,2,3,2,1,3,1],bright:3200},roof:{bpm:66,chords:[[0,3,7,10],[-4,0,3,7],[3,7,10,14],[-2,2,5,9]],bassEvery:2,arp:[0,2,3,1,2,0,1,3],bright:1500},tension:{bpm:92,chords:[[0,3,7,10],[1,4,8,11],[0,3,7,10],[-1,3,6,10]],bassEvery:1,arp:[0,0,3,2,0,1,3,2],bright:2e3},menu:{bpm:72,chords:[[0,4,7,11],[5,9,12,16],[-3,2,5,9],[-5,0,4,7]],bassEvery:2,arp:[0,2,1,3,2,3,1,2],bright:1800}},Os=110;class u0{constructor(){this.ctx=null,this.musicOn=!0,this.mood="none",this.nextNote=0,this.step=0,this.timer=null,this.volume={music:.45,sfx:.7,vo:.9},this.voiceEl=null,this.voiceEl2=null,this.speechUnlocked=!1,this.currentSpeech=null,this.windGain=null,this.voManifest={ru:{},en:{}}}get ready(){return this.ctx!==null}async init(){if(this.ctx){this.ctx.state==="suspended"&&await this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext,e=new t({latencyHint:"interactive"});this.ctx=e,this.master=e.createGain(),this.master.gain.value=.9,this.master.connect(e.destination),this.musicGain=e.createGain(),this.musicGain.gain.value=this.volume.music,this.musicGain.connect(this.master),this.sfxGain=e.createGain(),this.sfxGain.gain.value=this.volume.sfx,this.sfxGain.connect(this.master),this.conv=e.createConvolver(),this.conv.buffer=this.makeImpulse(2.4,.55);const i=e.createGain();i.gain.value=.42,this.conv.connect(i).connect(this.master),this.noiseBuf=this.makeNoise(2),this.startWind(),this.mood!=="none"&&this.startMusic(this.mood)}makeImpulse(t,e){const i=this.ctx,n=i.sampleRate,r=Math.floor(n*t),a=i.createBuffer(2,r,n);for(let o=0;o<2;o++){const l=a.getChannelData(o);for(let c=0;c<r;c++)l[c]=(Math.random()*2-1)*Math.pow(1-c/r,e*3)}return a}makeNoise(t){const e=this.ctx,i=Math.floor(e.sampleRate*t),n=e.createBuffer(1,i,e.sampleRate),r=n.getChannelData(0);for(let a=0;a<i;a++)r[a]=Math.random()*2-1;return n}startWind(){const t=this.ctx,e=t.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=420,i.Q.value=.6;const n=t.createGain();n.gain.value=.035;const r=t.createOscillator();r.frequency.value=.07;const a=t.createGain();a.gain.value=.022,r.connect(a).connect(n.gain),e.connect(i).connect(n).connect(this.master),e.start(),r.start(),this.windGain=n}setVolumes(t){this.volume={...t},this.ctx&&(this.musicGain.gain.setTargetAtTime(t.music,this.ctx.currentTime,.08),this.sfxGain.gain.setTargetAtTime(t.sfx,this.ctx.currentTime,.08))}setMusicEnabled(t){this.musicOn=t,this.ctx&&this.musicGain.gain.setTargetAtTime(t?this.volume.music:0,this.ctx.currentTime,.2)}startMusic(t){if(!(this.mood===t&&this.timer!==null)&&(this.mood=t,!!this.ctx)){if(this.timer!==null&&(window.clearInterval(this.timer),this.timer=null),t==="none"){this.musicGain.gain.setTargetAtTime(0,this.ctx.currentTime,.4);return}this.musicGain.gain.setTargetAtTime(this.musicOn?this.volume.music:0,this.ctx.currentTime,.6),this.nextNote=this.ctx.currentTime+.15,this.step=0,this.timer=window.setInterval(()=>this.schedule(),40)}}schedule(){const t=this.ctx;if(!t||this.mood==="none")return;const e=h0[this.mood],i=60/e.bpm/2;for(;this.nextNote<t.currentTime+.25;){const n=Math.floor(this.step/8)%e.chords.length,r=e.chords[n],a=this.nextNote;if(this.step%8===0&&this.pad(a,r,i*8,e.bright),this.step%2===0){const o=e.arp[this.step/2%e.arp.length],l=r[o%r.length]+(o>=r.length?12:0);this.pluck(a,Os*2*Math.pow(2,l/12),.22,.35)}this.step%(8*e.bassEvery)===0&&this.bass(a,Os*Math.pow(2,r[0]/12),.5),this.step%16===8&&this.bell(a+.02,Os*4*Math.pow(2,(r[2]+12)/12)),this.nextNote+=i,this.step++}}pad(t,e,i,n){const r=this.ctx,a=r.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(.075,t+.9),a.gain.exponentialRampToValueAtTime(1e-4,t+i);const o=r.createBiquadFilter();o.type="lowpass",o.frequency.value=n,o.Q.value=.5,a.connect(o),o.connect(this.musicGain),o.connect(this.conv);for(const l of e)for(const c of[-4,4]){const u=r.createOscillator();u.type="triangle",u.frequency.value=Os*Math.pow(2,l/12),u.detune.value=c,u.connect(a),u.start(t),u.stop(t+i+.1)}}pluck(t,e,i,n){const r=this.ctx,a=r.createOscillator();a.type="sine",a.frequency.value=e;const o=r.createOscillator();o.type="triangle",o.frequency.value=e*2.002;const l=r.createGain(),c=r.createGain();c.gain.value=.25,l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(n,t+.012),l.gain.exponentialRampToValueAtTime(1e-4,t+i),a.connect(l),o.connect(c).connect(l),l.connect(this.musicGain),l.connect(this.conv),a.start(t),a.stop(t+i+.05),o.start(t),o.stop(t+i+.05)}bass(t,e,i){const n=this.ctx,r=n.createOscillator();r.type="sine",r.frequency.value=e/2;const a=n.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(.11,t+.05),a.gain.exponentialRampToValueAtTime(1e-4,t+i),r.connect(a).connect(this.musicGain),r.start(t),r.stop(t+i+.05)}bell(t,e){const i=this.ctx;for(const[n,r]of[[1,.06],[2.01,.03],[3.03,.012]]){const a=i.createOscillator();a.type="sine",a.frequency.value=e*n;const o=i.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(r,t+.01),o.gain.exponentialRampToValueAtTime(1e-4,t+1.6),a.connect(o),o.connect(this.musicGain),o.connect(this.conv),a.start(t),a.stop(t+1.7)}}burst(t,e,i,n,r=this.sfxGain,a){const o=this.ctx;if(!o)return;const l=o.createBufferSource();l.buffer=this.noiseBuf,l.playbackRate.value=.8+Math.random()*.4;const c=o.createBiquadFilter();c.type=i,c.frequency.setValueAtTime(t,o.currentTime),a&&c.frequency.exponentialRampToValueAtTime(a,o.currentTime+e),c.Q.value=.9;const u=o.createGain();u.gain.setValueAtTime(1e-4,o.currentTime),u.gain.exponentialRampToValueAtTime(n,o.currentTime+.008),u.gain.exponentialRampToValueAtTime(1e-4,o.currentTime+e),l.connect(c).connect(u).connect(r),l.start(),l.stop(o.currentTime+e+.02)}tone(t,e,i,n="sine",r){const a=this.ctx;if(!a)return;const o=a.createOscillator();o.type=n,o.frequency.setValueAtTime(t,a.currentTime),r&&o.frequency.exponentialRampToValueAtTime(r,a.currentTime+e);const l=a.createGain();l.gain.setValueAtTime(1e-4,a.currentTime),l.gain.exponentialRampToValueAtTime(i,a.currentTime+.01),l.gain.exponentialRampToValueAtTime(1e-4,a.currentTime+e),o.connect(l).connect(this.sfxGain),o.start(),o.stop(a.currentTime+e+.02)}footstep(t=!1){this.burst(t?500:700,.11,"bandpass",t?.05:.08,this.sfxGain,260)}jump(){this.tone(300,.14,.05,"sine",520)}land(){this.burst(240,.13,"lowpass",.09)}click(){this.tone(880,.05,.035,"triangle"),this.tone(1320,.04,.02,"sine")}hover(){this.tone(1200,.03,.015,"sine")}shutter(){this.burst(2600,.045,"highpass",.14),window.setTimeout(()=>this.burst(1500,.07,"bandpass",.1),70)}ballBounce(){this.tone(160,.14,.16,"sine",70),this.burst(900,.06,"bandpass",.05)}rim(){this.tone(880,.22,.06,"triangle",760),this.tone(1320,.18,.03,"sine")}backboard(){this.burst(420,.14,"lowpass",.12),this.tone(220,.1,.05,"sine",140)}swish(){this.burst(3200,.35,"bandpass",.12,this.sfxGain,900)}cheer(){const t=this.ctx;if(!t)return;const e=t.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;const i=t.createBiquadFilter();i.type="bandpass",i.frequency.value=1400,i.Q.value=.7;const n=t.createGain();n.gain.setValueAtTime(1e-4,t.currentTime),n.gain.exponentialRampToValueAtTime(.12,t.currentTime+.12),n.gain.exponentialRampToValueAtTime(1e-4,t.currentTime+1.6),e.connect(i).connect(n).connect(this.sfxGain),e.start(),e.stop(t.currentTime+1.7),this.tone(523,.5,.04,"triangle"),this.tone(659,.6,.03,"triangle"),this.tone(784,.8,.025,"triangle")}chime(){[523.25,659.25,783.99,1046.5].forEach((t,e)=>window.setTimeout(()=>this.tone(t,.5,.055,"triangle"),e*90))}whoosh(){this.burst(400,.5,"bandpass",.07,this.sfxGain,2400)}heartbeat(){this.tone(58,.2,.2,"sine"),window.setTimeout(()=>this.tone(52,.26,.14,"sine"),220)}petal(){this.tone(1400+Math.random()*400,.06,.012,"sine")}hasClip(t,e){return!!this.voManifest[t]?.[e]}async loadManifest(t="./assets/vo/"){try{const e=await fetch(t+"manifest.json",{cache:"no-cache"});if(!e.ok)return;const i=await e.json();this.voManifest={ru:i.ru||{},en:i.en||{}}}catch{}}stopVoice(){if(this.voiceEl?.pause(),this.voiceEl2?.pause(),"speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}this.currentSpeech=null}async playClip(t,e){if(!this.hasClip(t,e))return!1;this.stopVoice();const i=t==="ru"?this.voiceEl||(this.voiceEl=new Audio):this.voiceEl2||(this.voiceEl2=new Audio);i.src=`./assets/vo/${t}/${e}.mp3`,i.volume=this.volume.vo;try{return await i.play(),!0}catch{return!1}}speak(t,e,i){if(!(!("speechSynthesis"in window)||!t.trim()))try{window.speechSynthesis.cancel();const n=new SpeechSynthesisUtterance(t),r=window.speechSynthesis.getVoices(),a=e==="ru"?/ru[-_]/i:/en[-_]/i,o=r.filter(l=>a.test(l.lang));if(o.length){const l=i.voiceHint?o.find(c=>c.name.toLowerCase().includes((i.voiceHint||"").toLowerCase())):void 0;n.voice=l||o[0]}n.lang=e==="ru"?"ru-RU":"en-US",n.pitch=i.pitch,n.rate=i.rate,n.volume=this.volume.vo,this.currentSpeech=n,window.speechSynthesis.speak(n),this.speechUnlocked=!0}catch{}}}const d0={"ui.play":"Играть","ui.continue":"Продолжить","ui.newgame":"Новая игра","ui.chapters":"Главы","ui.settings":"Настройки","ui.gallery":"Галерея","ui.journal":"Дневник","ui.credits":"Титры","ui.back":"Назад","ui.close":"Закрыть","ui.resume":"Вернуться в игру","ui.mainmenu":"Главное меню","ui.restart":"Начать главу заново","ui.lang":"Язык","ui.voice":"Озвучка","ui.vo":"Голоса персонажей","ui.music":"Музыка","ui.sfx":"Звуки","ui.quality":"Графика","ui.sens":"Чувствительность камеры","ui.subtitles":"Субтитры","ui.fullscreen":"Полный экран","ui.install":"Установить игру","ui.installed":"Игра установлена","ui.on":"Вкл","ui.off":"Выкл","ui.low":"Низкая","ui.high":"Высокая","ui.ultra":"Ультра","ui.yes":"Да","ui.no":"Нет","ui.hint":"Подсказка","ui.tap":"Нажми","ui.space":"Пробел","ui.enter":"Enter","ui.esc":"Esc","ui.interact":"Говорить","ui.talk":"Поговорить","ui.look":"Осмотреть","ui.pick":"Взять","ui.read":"Прочитать","ui.sit":"Сесть","ui.photo":"Фото","ui.exitphoto":"Выйти из камеры","ui.shoot":"Снять кадр","ui.photo_hint":"Наведи камеру на объект и нажми «Снять кадр»","ui.photo_score":"Кадр","ui.photo_saved":"Снимок добавлен в галерею","ui.photo_quest":"Хороших кадров","ui.ball_shoot":"Бросок","ui.ball_power":"Сила броска","ui.ball_sweet":"Идеальная зона","ui.ball_rebound":"ПОДБОР!","ui.ball_score":"Попадания","ui.ball_turn":"Твой бросок","ui.ball_result":"Результат","ui.ball_win":"Ты выиграл!","ui.ball_lose":"В этот раз не вышло","ui.ball_draw":"Ничья","ui.ball_start":"Готов? Бросай по таймингу","ui.chapter":"Глава","ui.objective":"Цель","ui.done":"Выполнено","ui.bond":"Доверие","ui.chips":"Чипс","ui.mimi":"Мими","ui.stats":"Статистика","ui.shots":"Броски","ui.rebounds":"Подборы","ui.photos":"Снимки","ui.notes":"Заметки","ui.time":"В игре","ui.chapter_select":"Выбор главы","ui.locked":"Закрыто","ui.saved":"Игра сохранена","ui.loaded":"Сохранение загружено","ui.deleted":"Сохранение удалено","ui.audio_need":"Нажми, чтобы включить звук","ui.rotate":"Поверни телефон горизонтально","ui.new_note":"Новая заметка в дневнике","ui.achievement":"Достижение","ui.replay":"Переиграть","ui.ending":"Финал главы","ui.next_chapter":"Следующая глава","ui.credit_title":"Фан-игра по мотивам","ui.credit_authors":"Вебтун «Rebound of the Heart» — octo_pie_ & pokuyaki","ui.credit_disclaimer":"Неофициальный некоммерческий проект, сделанный с любовью к оригиналу. Права на вселенную и персонажей принадлежат авторам вебтуна.","ui.credit_engine":"Движок: Three.js + TypeScript. Модели, текстуры, музыка — процедурные.","ui.credit_voice":"Голоса персонажей синтезированы нейросетью.","ui.credit_thanks":"Спасибо, что играешь!","ui.tips_title":"Управление","ui.tips_pc":"WASD — ходить · Shift — бежать · Пробел — прыжок · E — действие · P — камера · Esc — меню","ui.tips_mobile":"Стик слева — ходить, свайп справа — камера, кнопки справа — действия","ui.loading":"Загрузка…","ui.start_hint":"Введи имя и начни историю","ui.name":"Как тебя зовут?","ui.save":"Сохранить","ui.autosave":"Автосохранение","ui.reset":"Сбросить прогресс","ui.reset_confirm":"Удалить всё и начать с нуля?","ui.yes_reset":"Да, удалить","ui.cancel":"Отмена","ui.quality_note":"Низкая — для слабых телефонов","ui.photo_used":"Фотоаппарат","ui.camera_on":"Камера включена","ui.subject":"Объект","ui.marker":"Цель рядом","ui.ch_cleared":"Глава пройдена","ui.gallery_empty":"Пока ни одного кадра. Включи камеру (P) и поймай момент!","ui.journal_empty":"Дневник пуст","ui.notes_tab":"Заметки","ui.people_tab":"Персонажи","ui.stats_tab":"Статистика","ui.achievements_tab":"Достижения","ui.photo_quest_help":"Снимай Чипса, Мими и школьный двор. Кадр оценивается по композиции и близости.","ui.tutorial_photo":"Фотоохота","ui.tutorial_ball":"Баскетбол","ui.ready":"Готов","ui.go":"Начали!","ui.press_to_start":"Нажми, чтобы продолжить","ui.skip":"Пропустить","ui.skip_cutscene":"Пропустить сцену","ui.voice_missing":"Озвучка не загружена","ui.buffering":"Загрузка озвучки…","ui.error_webgl":"Твой браузер не поддерживает WebGL2. Попробуй Chrome или Safari последней версии.","ui.offline_ready":"Игра готова к работе офлайн","ui.install_hint":"Нажми «Установить», чтобы играть как приложение","ui.chapter_done":"Глава завершена","ui.to_be_continued":"Продолжение следует…","ui.free_roam":"Свободная прогулка","ui.free_roam_hint":"Школа открыта: гуляй, снимай, играй на площадке. Все записки и достижения всё ещё можно собрать.","ui.practice_done":"Разминка окончена","ui.photo_progress":"Кадры для стенда","ui.touch_shoot":"БРОСОК","ui.enter_camera":"Камера включена"},f0={"ui.play":"Play","ui.continue":"Continue","ui.newgame":"New game","ui.chapters":"Chapters","ui.settings":"Settings","ui.gallery":"Gallery","ui.journal":"Journal","ui.credits":"Credits","ui.back":"Back","ui.close":"Close","ui.resume":"Resume","ui.mainmenu":"Main menu","ui.restart":"Restart chapter","ui.lang":"Language","ui.voice":"Voice-over","ui.vo":"Character voices","ui.music":"Music","ui.sfx":"Sound effects","ui.quality":"Graphics","ui.sens":"Camera sensitivity","ui.subtitles":"Subtitles","ui.fullscreen":"Fullscreen","ui.install":"Install game","ui.installed":"Game installed","ui.on":"On","ui.off":"Off","ui.low":"Low","ui.high":"High","ui.ultra":"Ultra","ui.yes":"Yes","ui.no":"No","ui.hint":"Hint","ui.tap":"Tap","ui.space":"Space","ui.enter":"Enter","ui.esc":"Esc","ui.interact":"Talk","ui.talk":"Talk","ui.look":"Look","ui.pick":"Pick up","ui.read":"Read","ui.sit":"Sit","ui.photo":"Photo","ui.exitphoto":"Exit camera","ui.shoot":"Take photo","ui.photo_hint":"Frame a subject and press “Take photo”","ui.photo_score":"Shot","ui.photo_saved":"Saved to the gallery","ui.photo_quest":"Good shots","ui.ball_shoot":"Shoot","ui.ball_power":"Shot power","ui.ball_sweet":"Perfect zone","ui.ball_rebound":"REBOUND!","ui.ball_score":"Made","ui.ball_turn":"Your shot","ui.ball_result":"Result","ui.ball_win":"You win!","ui.ball_lose":"Not this time","ui.ball_draw":"Tie","ui.ball_start":"Ready? Release in rhythm","ui.chapter":"Chapter","ui.objective":"Objective","ui.done":"Completed","ui.bond":"Trust","ui.chips":"Chips","ui.mimi":"Mimi","ui.stats":"Statistics","ui.shots":"Shots","ui.rebounds":"Rebounds","ui.photos":"Photos","ui.notes":"Notes","ui.time":"Time played","ui.chapter_select":"Chapter select","ui.locked":"Locked","ui.saved":"Game saved","ui.loaded":"Save loaded","ui.deleted":"Save deleted","ui.audio_need":"Tap to enable sound","ui.rotate":"Rotate your phone to landscape","ui.new_note":"New journal note","ui.achievement":"Achievement","ui.replay":"Replay","ui.ending":"End of chapter","ui.next_chapter":"Next chapter","ui.credit_title":"A fan game based on","ui.credit_authors":"“Rebound of the Heart” webtoon — octo_pie_ & pokuyaki","ui.credit_disclaimer":"An unofficial, non-commercial project made with love for the original. All rights to the universe and characters belong to the webtoon’s authors.","ui.credit_engine":"Engine: Three.js + TypeScript. Models, textures and music are procedural.","ui.credit_voice":"Character voices are synthesised by neural TTS.","ui.credit_thanks":"Thanks for playing!","ui.tips_title":"Controls","ui.tips_pc":"WASD — move · Shift — run · Space — jump · E — action · P — camera · Esc — menu","ui.tips_mobile":"Left stick — move, swipe right — camera, buttons — actions","ui.loading":"Loading…","ui.start_hint":"Enter your name and begin the story","ui.name":"What’s your name?","ui.save":"Save","ui.autosave":"Autosave","ui.reset":"Reset progress","ui.reset_confirm":"Delete everything and start over?","ui.yes_reset":"Yes, delete","ui.cancel":"Cancel","ui.quality_note":"Low — for older phones","ui.photo_used":"Camera","ui.camera_on":"Camera on","ui.subject":"Subject","ui.marker":"Objective nearby","ui.ch_cleared":"Chapter complete","ui.gallery_empty":"No shots yet. Open the camera (P) and catch the moment!","ui.journal_empty":"Journal is empty","ui.notes_tab":"Notes","ui.people_tab":"People","ui.stats_tab":"Stats","ui.achievements_tab":"Achievements","ui.photo_quest_help":"Photograph Chips, Mimi and the courtyard. Shots are rated by framing and distance.","ui.tutorial_photo":"Photo hunt","ui.tutorial_ball":"Basketball","ui.ready":"Ready","ui.go":"Go!","ui.press_to_start":"Tap to continue","ui.skip":"Skip","ui.skip_cutscene":"Skip scene","ui.voice_missing":"Voice-over not loaded","ui.buffering":"Loading voice…","ui.error_webgl":"Your browser does not support WebGL2. Try the latest Chrome or Safari.","ui.offline_ready":"Game is ready offline","ui.install_hint":"Tap “Install” to play as an app","ui.chapter_done":"Chapter complete","ui.to_be_continued":"To be continued…","ui.free_roam":"Free roam","ui.free_roam_hint":"The school is open: walk, shoot photos, play on the court. All notes and achievements are still collectible.","ui.practice_done":"Warm-up finished","ui.photo_progress":"Stand photos","ui.touch_shoot":"SHOOT","ui.enter_camera":"Camera on"};let ur="ru";const xl={ru:d0,en:f0};function vl(s){ur=s,document.documentElement.lang=s}function bc(){return ur}function Q(s){return xl[ur][s]??xl.en[s]??s}function Wt(s){return typeof s=="string"?s:ur==="ru"?s.ru:s.en}function W(s,t="",e=""){const i=document.createElement(s);return t&&(i.className=t),e&&(i.innerHTML=e),i}class p0{constructor(t){this.screenEl=null,this.screenName=null,this.toastTimer=[],this.typing=!1,this.typeText="",this.typeIdx=0,this.typeTimer=0,this.lineDone=null,this.onInteract=null,this.onJump=null,this.onPhotoToggle=null,this.onMenu=null,this.onJournal=null,this.onShutter=null,this.onShoot=null,this.onChoice=null,this.onDialogClick=null,this.onScreenAction=null,this.getMenuData=null,this.isTouch=!1,this.root=t,this.isTouch=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,this.buildHud(),this.buildDialogue(),this.buildPhotoUI(),this.buildTouch(),this.bindKeys()}buildHud(){this.hud=W("div"),this.hud.id="hud",this.root.appendChild(this.hud);const t=W("div","hud-top-left");this.chapterChip=W("div","chapter-chip"),this.questCard=W("div","quest-card"),this.questCard.innerHTML='<div class="q-head">'+Q("ui.objective")+"</div>",this.questText=W("div","q-text"),this.questSub=W("div","q-sub"),this.questCard.append(this.questText,this.questSub),this.questCard.classList.add("hidden"),t.append(this.chapterChip,this.questCard),this.hud.appendChild(t);const e=W("div","hud-top-right"),i=W("button","icon-btn","📖");this.journalBadge=W("span","badge hidden","1"),i.appendChild(this.journalBadge),i.onclick=()=>this.onJournal?.();const n=W("button","icon-btn","📷");n.onclick=()=>this.onPhotoToggle?.();const r=W("button","icon-btn","☰");r.onclick=()=>this.onMenu?.(),e.append(i,n,r),this.hud.appendChild(e);const a=W("div","bond-panel"),o=(f,h)=>{const m=W("div","bond "+f),g=W("span","",h),x=W("i"),d=W("b");return x.appendChild(d),m.append(g,x),a.appendChild(m),d};this.bondChips=o("chips",Q("ui.chips")),this.bondMimi=o("mimi",Q("ui.mimi")),this.hud.appendChild(a),this.promptEl=W("div"),this.promptEl.id="prompt";const l=W("kbd","",this.isTouch?"●":"E");this.promptLabel=W("span","",""),this.promptEl.append(l,this.promptLabel),this.hud.appendChild(this.promptEl),this.toastsEl=W("div"),this.toastsEl.id="toasts",this.hud.appendChild(this.toastsEl),this.letterboxEl=W("div"),this.letterboxEl.id="letterbox",this.hud.appendChild(this.letterboxEl),this.photoEl=W("div"),this.photoEl.id="photo-ui",this.fadeEl=W("div"),this.fadeEl.id="fade",this.hud.append(this.photoEl,this.fadeEl),this.scoreCard=W("div","score-card"),this.scoreCard.innerHTML='<div class="big">0</div><div class="stars">★★★</div><div class="lbl"></div>',this.hud.appendChild(this.scoreCard),this.ballHud=W("div"),this.ballHud.id="ball-hud",this.ballLabelEl=W("div","ball-hud-label",Q("ui.ball_power"));const c=W("div","meter");this.meterFill=W("div","fill");const u=W("div","sweet");c.append(this.meterFill,u),this.ballScoreEl=W("div","ball-hud-score"),this.ballHud.append(this.ballLabelEl,c,this.ballScoreEl),this.hud.appendChild(this.ballHud),this.reboundFlash=W("div"),this.reboundFlash.id="rebound-flash",this.hud.appendChild(this.reboundFlash)}buildDialogue(){this.dialogueEl=W("div"),this.dialogueEl.id="dialogue",this.dialogueEl.classList.add("hidden");const t=W("div","dlg-box");this.dlgName=W("div","dlg-name"),this.dlgText=W("div","dlg-text");const e=W("div","dlg-foot");this.dlgHint=W("div","dlg-hint",this.isTouch?Q("ui.tap"):"E / Space · Enter"),this.dlgNext=W("div","dlg-next","▼"),e.append(this.dlgHint,this.dlgNext),t.append(this.dlgName,this.dlgText,e),t.onclick=()=>this.onDialogClick?.(),this.choicesEl=W("div","choices"),this.dialogueEl.append(this.choicesEl,t),this.hud.appendChild(this.dialogueEl)}buildPhotoUI(){const t=W("div","viewfinder");t.innerHTML='<div class="grid"></div><div class="corner tl"></div><div class="corner tr"></div><div class="corner bl"></div><div class="corner br"></div>',this.targetLayer=W("div"),this.targetLayer.style.position="absolute",this.targetLayer.style.inset="0",this.photoInfo=W("div","photo-info","");const e=W("div","photo-hud");this.shutterBtn=W("button","shutter"),this.shutterBtn.onclick=()=>this.onShutter?.();const i=W("button","btn ghost",Q("ui.exitphoto"));i.onclick=()=>this.onPhotoToggle?.();const n=W("div","photo-info");n.style.position="static",n.style.transform="none",n.textContent=Q("ui.photo_hint"),e.append(i,this.shutterBtn,n),this.photoEl.append(t,this.targetLayer,this.photoInfo,e)}buildTouch(){this.touchEl=W("div"),this.touchEl.id="touch",this.stickZone=W("div"),this.stickZone.id="stick-zone",this.stickEl=W("div"),this.stickEl.id="stick",this.stickEl.innerHTML="<i></i>",this.stickZone.appendChild(this.stickEl);const t=W("div","touch-buttons"),e=W("div","touch-row"),i=W("button","tbtn small","RUN");i.addEventListener("pointerdown",l=>{l.preventDefault(),this.onScreenAction?.("run-hold","1")}),i.addEventListener("pointerup",()=>this.onScreenAction?.("run-hold","0"));const n=W("button","tbtn","⤒");n.onclick=()=>this.onJump?.();const r=W("div","touch-row"),a=W("button","tbtn small","📷");a.onclick=()=>this.onPhotoToggle?.();const o=W("button","tbtn big",Q("ui.interact"));o.id="btn-interact",o.onclick=()=>this.onInteract?.(),e.append(i,n),r.append(a,o),t.append(e,r),this.touchEl.append(this.stickZone,t),this.hud.appendChild(this.touchEl),this.setTouchVisible(this.isTouch)}bindKeys(){window.addEventListener("keydown",t=>{t.target instanceof HTMLInputElement||this.dialogueEl.classList.contains("hidden")||(t.code==="Space"||t.code==="Enter"||t.code==="KeyE")&&(t.preventDefault(),this.onDialogClick?.())})}stickElements(){return{zone:this.stickZone,knob:this.stickEl}}setTouchVisible(t){this.touchEl.classList.toggle("on",t)}setInteractLabel(t){const e=this.root.querySelector("#btn-interact");e&&(e.textContent=t)}setChapter(t,e){this.chapterChip.innerHTML=`<b>${Q("ui.chapter")} ${t}</b> · ${e}`,this.chapterChip.classList.remove("hidden")}setObjective(t,e=""){this.questText.textContent=t,this.questSub.textContent=e,this.questSub.classList.toggle("done",!!e&&e.startsWith("✓")),this.questCard.classList.remove("hidden")}setObjectiveSub(t){this.questSub.textContent=t,this.questSub.classList.toggle("done",t.startsWith("✓"))}clearObjective(){this.questCard.classList.add("hidden")}setBond(t,e){this.bondChips.style.width=`${Math.max(0,Math.min(100,t))}%`,this.bondMimi.style.width=`${Math.max(0,Math.min(100,e))}%`}showPrompt(t,e="E"){const i=this.promptEl.querySelector("kbd");i&&(i.textContent=this.isTouch?"●":e),this.promptLabel.textContent=t,this.promptEl.classList.add("show")}hidePrompt(){this.promptEl.classList.remove("show")}toast(t,e=2400){const i=W("div","toast",t);this.toastsEl.appendChild(i);const n=window.setTimeout(()=>{i.classList.add("out"),window.setTimeout(()=>i.remove(),320)},e);this.toastTimer.push(n)}setJournalBadge(t){this.journalBadge.textContent=String(t),this.journalBadge.classList.toggle("hidden",t<=0)}fade(t,e=600){return this.fadeEl.style.transitionDuration=`${e}ms`,this.fadeEl.classList.toggle("on",t),new Promise(i=>window.setTimeout(i,e))}letterbox(t){this.letterboxEl.classList.toggle("on",t)}showDialogue(){this.dialogueEl.classList.remove("hidden"),this.isTouch&&this.setTouchVisible(!1)}hideDialogue(){this.dialogueEl.classList.add("hidden"),this.isTouch&&this.setTouchVisible(!0),this.choicesEl.innerHTML="",this.typing=!1}showLine(t,e,i,n){this.showDialogue(),this.dlgName.className="dlg-name "+e,this.dlgName.textContent=t,this.dlgName.style.display=t?"":"none",this.dlgText.textContent="",this.typeText=i,this.typeIdx=0,this.typeTimer=0,this.typing=!0,this.dlgNext.style.visibility="hidden",this.lineDone=n||null,this.choicesEl.innerHTML=""}isTyping(){return this.typing}finishTyping(){if(!this.typing)return!1;this.dlgText.textContent=this.typeText,this.typing=!1,this.typeIdx=this.typeText.length,this.dlgNext.style.visibility="visible";const t=this.lineDone;return this.lineDone=null,t?.(),!0}setNextVisible(t){this.dlgNext.style.visibility=t?"visible":"hidden"}showChoices(t,e){this.choicesEl.innerHTML="",this.dlgNext.style.visibility="hidden",t.forEach((i,n)=>{const r=W("button","choice");r.innerHTML=`<b>${n+1}</b>${i.label}${i.tag?` <span style="opacity:.6;font-size:11px">· ${i.tag}</span>`:""}`,r.onclick=()=>{this.choicesEl.innerHTML="",e(n)},this.choicesEl.appendChild(r)}),this.dialogueEl.classList.remove("hidden")}update(t){if(this.typing){this.typeTimer+=t;const e=.022;for(;this.typeTimer>e&&this.typeIdx<this.typeText.length;)this.typeTimer-=e,this.typeIdx++;if(this.dlgText.textContent=this.typeText.slice(0,this.typeIdx),this.typeIdx>=this.typeText.length){this.typing=!1,this.dlgNext.style.visibility="visible";const i=this.lineDone;this.lineDone=null,i?.()}}}async chapterCard(t,e,i){const n=W("div","screen");n.style.background="radial-gradient(120% 120% at 50% 20%, rgba(24,38,64,.92), rgba(4,7,14,.97))",n.innerHTML=`<div style="text-align:center;max-width:min(620px,90vw)">
      <div style="font-size:11px;letter-spacing:5px;text-transform:uppercase;color:#38d6c2;margin-bottom:14px">${Q("ui.chapter")} ${t}</div>
      <div style="font-family:var(--font-story);font-size:clamp(30px,7vw,52px);letter-spacing:2px;line-height:1.1">${e}</div>
      <div style="margin-top:16px;color:#b9c9df;font-size:13.5px;letter-spacing:1px;line-height:1.6">${i}</div>
    </div>`,this.root.appendChild(n),await new Promise(r=>window.setTimeout(r,200)),n.style.transition="opacity .5s ease",await new Promise(r=>window.setTimeout(r,1900)),n.style.opacity="0",await new Promise(r=>window.setTimeout(r,550)),n.remove()}get activeScreen(){return this.screenName}closeScreen(){this.screenEl?.remove(),this.screenEl=null,this.screenName=null}openScreen(t){const e=this.getMenuData?.();if(!e)return;this.closeScreen(),this.screenName=t;const i=W("div","screen");switch(this.screenEl=i,this.root.appendChild(i),t){case"main":this.renderMain(i,e);break;case"pause":this.renderPause(i,e);break;case"settings":this.renderSettings(i,e);break;case"gallery":this.renderGallery(i,e);break;case"journal":this.renderJournal(i,e);break;case"credits":this.renderCredits(i);break;case"chapters":this.renderChapters(i,e);break}}renderMain(t,e){t.classList.add("has-art");const i=W("div","menu-art");i.style.backgroundImage="url('./assets/keyart.jpg')",t.appendChild(i);const n=W("div","menu-wrap");n.innerHTML=`<div class="title-logo"><span class="t1">REBOUND</span><span class="t2">of the heart</span></div>
      <div class="title-sub">3D fan game · ${e.progress.chapter>=0,""}${new Date().getFullYear()}</div>`;const r=W("div","menu-list");if(e.canContinue){const m=W("button","btn pink",Q("ui.continue"));m.onclick=()=>this.onScreenAction?.("continue"),r.appendChild(m)}const a=W("button",e.canContinue?"btn ghost":"btn pink",Q("ui.newgame"));a.onclick=()=>this.onScreenAction?.("newgame"),r.appendChild(a);const o=W("button","btn ghost",Q("ui.chapters"));o.onclick=()=>this.openScreen("chapters");const l=W("button","btn ghost",Q("ui.settings"));l.onclick=()=>this.openScreen("settings");const c=W("button","btn ghost",`${Q("ui.gallery")}${e.progress.photos.length?` · ${e.progress.photos.length}`:""}`);c.onclick=()=>this.openScreen("gallery");const u=W("button","btn ghost",Q("ui.journal"));if(u.onclick=()=>this.openScreen("journal"),r.append(o,l,c,u),!e.installed){const m=W("button","btn teal",Q("ui.install"));m.onclick=()=>this.onScreenAction?.("install"),r.appendChild(m)}const f=W("button","btn ghost",Q("ui.credits"));f.onclick=()=>this.openScreen("credits"),r.appendChild(f);const h=W("div","menu-foot");h.innerHTML=`${Q("ui.credit_title")} <b>${Q("ui.credit_authors")}</b><br>${Q("ui.tips_pc")}<br><span style="opacity:.6">${Q("ui.credit_disclaimer")}</span>`,n.append(r,h),t.appendChild(n)}renderPause(t,e){const i=W("div","menu-wrap");i.innerHTML=`<div class="panel-head"><h2>${Q("ui.resume")}</h2></div>`;const n=W("div","menu-list"),r=W("button","btn pink",Q("ui.resume"));r.onclick=()=>this.onScreenAction?.("resume");const a=W("button","btn ghost",Q("ui.settings"));a.onclick=()=>this.openScreen("settings");const o=W("button","btn ghost",Q("ui.gallery"));o.onclick=()=>this.openScreen("gallery");const l=W("button","btn ghost",Q("ui.journal"));l.onclick=()=>this.openScreen("journal");const c=W("button","btn ghost",Q("ui.restart"));c.onclick=()=>this.onScreenAction?.("restart");const u=W("button","btn ghost",Q("ui.mainmenu"));u.onclick=()=>this.onScreenAction?.("menu"),n.append(r,a,o,l,c,u),i.appendChild(n),t.appendChild(i)}segment(t,e,i,n){const r=W("div","seg");return e.forEach(a=>{const o=W("button",a.value===i?"on":"",a.label);o.onclick=()=>{n(a.value)},r.appendChild(o)}),{label:t,seg:r}}renderSettings(t,e){const i=W("div","menu-wrap");i.style.width="min(620px, 94vw)";const n=W("div","panel-head");n.innerHTML=`<h2>${Q("ui.settings")}</h2>`;const r=W("button","icon-btn x","✕");r.onclick=()=>this.onScreenAction?.("back"),n.appendChild(r);const a=W("div","panel-body scroll"),o=e.settings,l=W("div","settings-row"),c=W("div","lab",Q("ui.lang")),u=W("div","seg");for(const[w,_]of[["ru","Русский"],["en","English"]]){const y=W("button",o.lang===w?"on":"",_);y.onclick=()=>this.onScreenAction?.("set-lang",w),u.appendChild(y)}l.append(c,u);const f=W("div","settings-row");f.innerHTML=`<div class="lab">${Q("ui.vo")}<small>${Q("ui.credit_voice")}</small></div>`;const h=W("button","switch"+(o.voice?" on":""));h.onclick=()=>this.onScreenAction?.("toggle-voice"),f.appendChild(h);const m=W("div","settings-row");m.innerHTML=`<div class="lab">${Q("ui.subtitles")}</div>`;const g=W("button","switch"+(o.subtitles?" on":""));g.onclick=()=>this.onScreenAction?.("toggle-subs"),m.appendChild(g);const x=(w,_,y)=>{const L=W("div","settings-row"),R=W("div","lab",w),N=W("input");return N.type="range",N.min="0",N.max="2",N.step="0.05",N.value=String(y),N.oninput=()=>this.onScreenAction?.("set-"+_,N.value),L.append(R,N),L},d=W("div","settings-row");d.innerHTML=`<div class="lab">${Q("ui.quality")}<small>${Q("ui.quality_note")}</small></div>`;const p=W("div","seg");["low","high","ultra"].forEach(w=>{const _=W("button",o.quality===w?"on":"",Q("ui."+w));_.onclick=()=>this.onScreenAction?.("set-quality",w),p.appendChild(_)}),d.appendChild(p);const v=W("div","settings-row");v.innerHTML=`<div class="lab">${Q("ui.fullscreen")}</div>`;const E=W("button","btn ghost","⛶");E.style.padding="7px 12px",E.onclick=()=>this.onScreenAction?.("fullscreen"),v.appendChild(E);const b=W("div","settings-row");b.innerHTML=`<div class="lab">${Q("ui.reset")}</div>`;const T=W("button","btn ghost",Q("ui.reset"));if(T.style.background="rgba(255,95,141,.18)",T.style.color="#ffd7e2",T.onclick=()=>this.onScreenAction?.("reset"),b.appendChild(T),a.append(l,f,m,x(Q("ui.vo")+" · %","voVolume",o.voVolume),x(Q("ui.music"),"music",o.music),x(Q("ui.sfx"),"sfx",o.sfx),x(Q("ui.sens"),"sensitivity",o.sensitivity),d,v),e.installed){const w=W("div","settings-row");w.innerHTML=`<div class="lab">${Q("ui.installed")} ✓</div>`,a.appendChild(w)}else{const w=W("div","settings-row");w.innerHTML=`<div class="lab">${Q("ui.install")}<small>${Q("ui.install_hint")}</small></div>`;const _=W("button","btn teal",Q("ui.install"));_.style.padding="7px 12px",_.onclick=()=>this.onScreenAction?.("install"),w.appendChild(_),a.appendChild(w)}a.appendChild(b),i.append(n,a),t.appendChild(i)}renderGallery(t,e){const i=W("div","menu-wrap");i.style.width="min(760px, 94vw)";const n=W("div","panel-head");n.innerHTML=`<h2>${Q("ui.gallery")}</h2>`;const r=W("button","icon-btn x","✕");r.onclick=()=>this.onScreenAction?.("back"),n.appendChild(r);const a=W("div","panel-body");if(!e.progress.photos.length)a.innerHTML=`<div class="empty-note">${Q("ui.gallery_empty")}</div>`;else{const o=W("div","gallery-grid");[...e.progress.photos].reverse().forEach(l=>{const c=W("div","shot"),u=W("img");u.src=l.url,u.alt=l.subject;const f=W("div","meta");f.innerHTML=`<span>${l.subject}</span><span>${l.score}/100</span>`,c.append(u,f),c.onclick=()=>this.onScreenAction?.("view-photo",l.url),o.appendChild(c)}),a.appendChild(o)}i.append(n,a),t.appendChild(i)}renderJournal(t,e){const i=W("div","menu-wrap");i.style.width="min(720px, 94vw)";const n=W("div","panel-head");n.innerHTML=`<h2>${Q("ui.journal")}</h2>`;const r=W("button","icon-btn x","✕");r.onclick=()=>this.onScreenAction?.("back"),n.appendChild(r);const a=W("div","journal-tabs"),o=W("div","panel-body scroll"),l=u=>{if(o.innerHTML="",[...a.children].forEach(f=>f.classList.toggle("on",f.dataset.tab===u)),u==="notes")e.notes.length||(o.innerHTML=`<div class="empty-note">${Q("ui.journal_empty")}</div>`),e.notes.forEach(f=>{const h=W("div","entry");h.innerHTML=`<div class="ehead">${f.title}</div><div class="edesc">${f.desc}</div>`,o.appendChild(h)});else if(u==="people")e.people.forEach(f=>{const h=W("div","entry");h.innerHTML=`<div class="ehead">${f.name} · ${f.role}</div><div>${f.desc}</div>`,o.appendChild(h)});else if(u==="stats"){const f=e.progress.stats;[[Q("ui.shots"),`${f.made}/${f.shots}`],[Q("ui.rebounds"),String(f.rebounds)],[Q("ui.photos"),String(f.photos)],[Q("ui.notes"),String(e.progress.notes.length)],[Q("ui.time"),`${Math.floor(f.playSeconds/60)} мин`]].forEach(([m,g])=>{const x=W("div","stat-row");x.innerHTML=`<span>${m}</span><b>${g}</b>`,o.appendChild(x)})}else e.achievements.forEach(f=>{const h=W("div","entry");h.style.opacity=f.unlocked?"1":".5",h.innerHTML=`<div class="ehead">${f.unlocked?"★ ":"☆ "}${f.title}</div><div class="edesc">${f.desc}</div>`,o.appendChild(h)})};[["notes",Q("ui.notes_tab")],["people",Q("ui.people_tab")],["stats",Q("ui.stats_tab")],["ach",Q("ui.achievements_tab")]].forEach(([u,f])=>{const h=W("button","",f);h.dataset.tab=u,h.onclick=()=>l(u),a.appendChild(h)}),i.append(n,a,o),t.appendChild(i),l("notes")}renderChapters(t,e){const i=W("div","menu-wrap");i.style.width="min(560px, 94vw)";const n=W("div","panel-head");n.innerHTML=`<h2>${Q("ui.chapter_select")}</h2>`;const r=W("button","icon-btn x","✕");r.onclick=()=>this.onScreenAction?.("back"),n.appendChild(r);const a=W("div","menu-list");e.chapters.forEach(l=>{const c=W("button","btn ghost","");c.style.opacity=l.unlocked?"1":".45",c.innerHTML=`<span style="display:flex;justify-content:space-between;gap:10px"><span>${Q("ui.chapter")} ${l.index+1} · ${l.title}</span><span style="opacity:.7;font-size:12px">${l.done?"✓":l.unlocked?"":Q("ui.locked")}</span></span>`,l.unlocked&&(c.onclick=()=>this.onScreenAction?.("chapter",String(l.index))),a.appendChild(c)});const o=W("button","btn teal","★ "+Q("ui.free_roam"));o.style.display=e.progress.finished?"":"none",o.onclick=()=>this.onScreenAction?.("free"),a.appendChild(o),i.append(n,a),t.appendChild(i)}renderCredits(t){const e=W("div","menu-wrap");e.style.width="min(620px, 94vw)";const i=W("div","panel-head");i.innerHTML=`<h2>${Q("ui.credits")}</h2>`;const n=W("button","icon-btn x","✕");n.onclick=()=>this.onScreenAction?.("back"),i.appendChild(n);const r=W("div","panel-body");r.innerHTML=`
      <div class="entry"><div class="ehead">${Q("ui.credit_title")}</div><div>${Q("ui.credit_authors")}</div>
      <div class="edesc" style="margin-top:8px">${Q("ui.credit_disclaimer")}</div></div>
      <div class="entry"><div class="ehead">Engine</div><div>${Q("ui.credit_engine")}</div></div>
      <div class="entry"><div class="ehead">Voices</div><div class="edesc">${Q("ui.credit_voice")}</div></div>
      <div class="entry" style="text-align:center;font-family:var(--font-story);font-size:16px">${Q("ui.credit_thanks")}</div>`,e.append(i,r),t.appendChild(e)}setPhotoMode(t){this.photoEl.classList.toggle("on",t),this.photoInfo.classList.toggle("hidden",!t)}setPhotoInfo(t){this.photoInfo.textContent=t}updatePhotoTargets(t){this.targetLayer.innerHTML="";for(const e of t){const i=W("div","target-box"+(e.good?" good":""));i.style.left=`${e.x}px`,i.style.top=`${e.y}px`,i.style.width=`${e.w}px`,i.style.height=`${e.h}px`;const n=W("div","tname",e.name);i.appendChild(n),this.targetLayer.appendChild(i)}}showScore(t,e){const i=t>=85?"★★★":t>=65?"★★☆":t>=40?"★☆☆":"☆☆☆";this.scoreCard.querySelector(".big").textContent=String(t),this.scoreCard.querySelector(".stars").textContent=i,this.scoreCard.querySelector(".lbl").textContent=e,this.scoreCard.classList.add("show"),window.setTimeout(()=>this.scoreCard.classList.remove("show"),2200)}showBallHud(t){this.ballHud.classList.toggle("on",t),t||(this.ballHud.style.pointerEvents="none")}setBallMeter(t,e){this.meterFill.style.width=`${Math.max(0,Math.min(1,t))*100}%`,this.ballLabelEl.textContent=Q(e?"ui.ball_power":"ui.ball_shoot")}setBallScore(t,e,i){this.ballScoreEl.textContent=i??`${Q("ui.ball_score")}: ${t}/${e}`}flashRebound(t=Q("ui.ball_rebound")){this.reboundFlash.textContent=t,this.reboundFlash.classList.remove("show"),this.reboundFlash.offsetWidth,this.reboundFlash.classList.add("show")}showBanner(t,e=1600){const i=W("div","toast",t);i.style.fontSize="15px",i.style.padding="14px 24px",this.toastsEl.appendChild(i),window.setTimeout(()=>{i.classList.add("out"),window.setTimeout(()=>i.remove(),300)},e)}clear(){this.closeScreen(),this.hideDialogue(),this.hidePrompt(),this.showBallHud(!1),this.setPhotoMode(!1),this.letterbox(!1),this.toastsEl.innerHTML=""}}const m0={kai:{name:{ru:"Кай Хан",en:"Kai Han"},short:{ru:"Кай",en:"Kai"},plate:"kai",pitch:.95,rate:.97,color:"#8ecbff"},chips:{name:{ru:"Чипс Джексон",en:"Chips Jackson"},short:{ru:"Чипс",en:"Chips"},plate:"chips",pitch:.78,rate:.92,color:"#ffd98a"},mimi:{name:{ru:"Мими Роуз",en:"Mimi Rose"},short:{ru:"Мими",en:"Mimi"},plate:"mimi",pitch:1.18,rate:1.06,color:"#ffb3c8"},van:{name:{ru:"Ван Морозов",en:"Van Morozov"},short:{ru:"Ван",en:"Van"},plate:"van",pitch:.72,rate:.94,color:"#b9c6da"},dawn:{name:{ru:"Дон Миллер",en:"Dawn Miller"},short:{ru:"Дон",en:"Dawn"},plate:"mimi",pitch:1.1,rate:1,color:"#ffcfe0"},noah:{name:{ru:"Ноа Коллинс",en:"Noah Collins"},short:{ru:"Ноа",en:"Noah"},plate:"van",pitch:.86,rate:1.02,color:"#c7d5e8"},narr:{name:{ru:"",en:""},short:{ru:"",en:""},plate:"narr",pitch:.92,rate:.9,color:"#cfe0f5"}},Ye=[{index:0,title:{ru:"Первый кадр",en:"First frame"},subtitle:{ru:"Утро. Двор. Камера в рюкзаке и ни одной идеи.",en:"Morning. The courtyard. A camera in the bag and not a single idea."},mood:"day"},{index:1,title:{ru:"Отскок",en:"Rebound"},subtitle:{ru:"Иногда, чтобы двигаться дальше, нужно поймать мяч после промаха.",en:"Sometimes, to move on, you have to catch the ball after a miss."},mood:"day"},{index:2,title:{ru:"После уроков",en:"After class"},subtitle:{ru:"Закат, крыша и разговор, который ты откладывал три недели.",en:"Sunset, the rooftop, and the conversation you postponed for three weeks."},mood:"sunset"}],ks=[{id:"n1",title:{ru:"Записка на доске объявлений",en:"Note on the notice board"},text:{ru:"«Весенний фестиваль. Нужен фотограф. Если умеешь видеть свет — комната 204». Подпись: Мими.",en:"“Spring festival. Photographer wanted. If you can see the light — room 204.” Signed: Mimi."},where:{x:-6.2,z:-27.4,area:"yard"}},{id:"n2",title:{ru:"Кадр, который не получился",en:"The shot that did not work"},text:{ru:"Снимок размытый, но в углу видно, как Чипс смеётся. Я оставил его в рюкзаке. Не выбросил.",en:"The photo is blurry, but in the corner Chips is laughing. I kept it in my bag. I did not throw it away."},where:{x:4.6,z:15.4,area:"yard"}},{id:"n3",title:{ru:"Расписание тренировок",en:"Practice schedule"},text:{ru:"Пн/Ср/Пт — 16:00, площадка. «Кто приходит — тот и играет» — приписано от руки.",en:"Mon/Wed/Fri — 4 PM, the court. “Whoever shows up, plays” — handwritten at the bottom."},where:{x:-92.6,z:-31.4,area:"hall"}},{id:"n4",title:{ru:"Обратная сторона постера",en:"The back of a poster"},text:{ru:"«Свет — это не то, что ты снимаешь. Это то, что ты выбираешь». Почерк Мими. Наверное, она не знала, что я прочту.",en:"“Light is not what you shoot. It is what you choose.” Mimi’s handwriting. She probably didn’t know I’d read it."},where:{x:-203.2,z:-38.6,area:"studio"}},{id:"n5",title:{ru:"Снимок с крыши",en:"A photo from the roof"},text:{ru:"Город внизу выглядит как схема. Если долго смотреть, становится не так страшно ошибаться.",en:"The city below looks like a diagram. If you look long enough, making mistakes stops being so scary."},where:{x:125.4,z:-5.4,area:"roof"}},{id:"n6",title:{ru:"Черновик письма",en:"A draft of a letter"},text:{ru:"«Чипс, я снял тебя на закате. Я не знаю, показать ли тебе. Пока оставлю здесь».",en:"“Chips, I photographed you at sunset. I don’t know whether to show you. I’ll leave it here for now.”"},where:{x:118.2,z:-7.2,area:"roof"}}],Ml=[{id:"first_photo",title:{ru:"Первый кадр",en:"First frame"},desc:{ru:"Сделай свой первый снимок в фоторежиме.",en:"Take your first photo in camera mode."}},{id:"gallery_8",title:{ru:"Восемь мгновений",en:"Eight moments"},desc:{ru:"Собери 8 снимков в галерее.",en:"Collect 8 photos in the gallery."}},{id:"perfect_shot",title:{ru:"Идеальный кадр",en:"Perfect shot"},desc:{ru:"Сними кадр с оценкой 90 и выше.",en:"Take a photo rated 90 or higher."}},{id:"hoop_3",title:{ru:"Три из трёх",en:"Three for three"},desc:{ru:"Забрось три мяча подряд.",en:"Make three shots in a row."}},{id:"rebound_master",title:{ru:"Хозяин отскока",en:"Rebound master"},desc:{ru:"Поймай 5 подборов.",en:"Catch 5 rebounds."}},{id:"beat_van",title:{ru:"Не в этот раз, Ван",en:"Not today, Van"},desc:{ru:"Обыграй Вана на площадке.",en:"Beat Van on the court."}},{id:"chips_bond",title:{ru:"Ближе",en:"Closer"},desc:{ru:"Доверие Чипса достигло 70.",en:"Chips’ trust reached 70."}},{id:"all_notes",title:{ru:"Внимательный",en:"Observant"},desc:{ru:"Найди все шесть заметок.",en:"Find all six notes."}},{id:"the_end",title:{ru:"Рикошет сердца",en:"Rebound of the heart"},desc:{ru:"Пройди все три главы.",en:"Finish all three chapters."}}],g0=[{id:"kai",name:{ru:"Кай Хан",en:"Kai Han"},role:{ru:"Ты. Фотограф.",en:"You. Photographer."},desc:{ru:"Первокурсник, который снимает лучше, чем говорит. Три недели не открывал камеру. Умеет замечать свет — и пропускать собственную жизнь.",en:"A first-year who shoots better than he speaks. Hasn’t opened his camera in three weeks. He notices the light — and misses his own life."}},{id:"chips",name:{ru:"Чипс Джексон",en:"Chips Jackson"},role:{ru:"Баскетбол. Длинные волосы.",en:"Basketball. Long hair."},desc:{ru:"Звезда школьной команды. Шутит так, что не обидно, и смотрит так, будто правда слушает. Никогда не спрашивает «как дела» из вежливости.",en:"The school team’s star. Teases without the sting, looks at you like he is actually listening. Never asks “how are you” just to be polite."}},{id:"mimi",name:{ru:"Мими Роуз",en:"Mimi Rose"},role:{ru:"Фотоклуб, кабинет 204.",en:"Photo club, room 204."},desc:{ru:"Президент фотоклуба. Громкая, быстрая, уверенная настолько, что за неё хватаешься как за поручень. Знает про плёнку больше, чем твой телефон.",en:"Photo club president. Loud, fast, and confident enough to hold on to like a handrail. Knows more about film than your phone does."}},{id:"van",name:{ru:"Ван Морозов",en:"Van Morozov"},role:{ru:"Соперник. Капитан.",en:"Rival. Captain."},desc:{ru:"Капитан команды и главный спорщик школы. Считает, что мир должен быть честным и предсказуемым. Ошибается в обе стороны.",en:"Team captain and the school’s main arguer. Believes the world should be fair and predictable. Wrong on both counts."}},{id:"dawn",name:{ru:"Дон Миллер",en:"Dawn Miller"},role:{ru:"Подруга Мими.",en:"Mimi’s friend."},desc:{ru:"Видит всё и комментирует раньше, чем ты успеваешь ответить. Тот человек, который говорит «а я же говорила» нежно.",en:"Sees everything and comments before you can answer. The kind of person who says “told you so” warmly."}},{id:"noah",name:{ru:"Ноа Коллинс",en:"Noah Collins"},role:{ru:"Второй номер команды.",en:"Team’s number two."},desc:{ru:"Держит команду вместе, пока Ван держит счёт. Половина шуток Чипса — его.",en:"Keeps the team together while Van keeps score. Half of Chips’ jokes are his."}}],_0={ch1_open:{id:"ch1_open",lines:[{who:"narr",text:{ru:"Десять минут до звонка. В рюкзаке — камера, которую я не включал две недели.",en:"Ten minutes to the bell. In my bag — a camera I haven’t turned on in two weeks."},vo:"c1_open_1"},{who:"narr",text:{ru:"Раньше я думал: фотография — это способ поймать момент. Теперь думаю: это способ в нём не участвовать.",en:"I used to think photography was how you catch a moment. Now I think it’s how you avoid being in one."},emo:"sad",vo:"c1_open_2"},{who:"mimi",text:{ru:"Кай! Ты стоишь на входе уже минуту. Люди решили, что ты новый памятник.",en:"Kai! You’ve been standing at the entrance for a whole minute. People think you’re the new statue."},emo:"smile",vo:"c1_open_3"},{who:"kai",text:{ru:"Я выбираю ракурс.",en:"I’m choosing an angle."},emo:"shy"},{who:"mimi",text:{ru:"Ракурс — это дверь?",en:"Is the angle a door?"},emo:"laugh"}],choices:[{text:{ru:"Сказать честно: идеи кончились",en:"Admit it: the ideas ran out"},next:"ch1_open_a",mimi:6},{text:{ru:"Пошутить про архитектуру школы",en:"Joke about the school architecture"},next:"ch1_open_b",mimi:3},{text:{ru:"Пробормотать что-то про свет",en:"Mumble something about the light"},next:"ch1_open_c",mimi:1}]},ch1_open_a:{id:"ch1_open_a",lines:[{who:"kai",text:{ru:"Честно? Идеи кончились. Я смотрю в видоискатель и вижу просто... предметы.",en:"Honestly? The ideas ran out. I look through the viewfinder and see just... objects."},emo:"sad"},{who:"mimi",text:{ru:"Наконец-то честно. Знаешь, что делают, когда идеи кончились? Идут туда, где шумно.",en:"Finally, honesty. You know what people do when the ideas run out? They go where it’s loud."},emo:"smile"},{who:"kai",text:{ru:"Это худший совет в моей жизни.",en:"That’s the worst advice of my life."},emo:"smile"},{who:"mimi",text:{ru:"Это лучший совет в твоей жизни. Просто ты ещё не знаешь.",en:"It’s the best advice of your life. You just don’t know it yet."},emo:"smug"}],next:null},ch1_open_b:{id:"ch1_open_b",lines:[{who:"kai",text:{ru:"Если встать под этим углом, школа выглядит как декорация к фильму про побег.",en:"From this angle, the school looks like a set for a movie about escaping."},emo:"smug"},{who:"mimi",text:{ru:"Побег отменяется. У нас выставка через две недели.",en:"Escape is cancelled. We have an exhibition in two weeks."},emo:"smile"}],next:null},ch1_open_c:{id:"ch1_open_c",lines:[{who:"kai",text:{ru:"Свет сегодня... неправильный. Слишком ровный.",en:"The light today is... wrong. Too even."},emo:"neutral"},{who:"mimi",text:{ru:"Свет всегда правильный. Это мы неправильные. Идём.",en:"The light is always right. We’re the wrong ones. Come on."},emo:"laugh"}],next:null},ch1_notice:{id:"ch1_notice",lines:[{who:"mimi",text:{ru:"Смотри. Весенний фестиваль, стенд, восемь кадров. Ты будешь снимать.",en:"Look. Spring festival, one stand, eight photos. You’re shooting them."},vo:"c1_notice_1"},{who:"kai",text:{ru:"Я? Я две недели ничего не снимал.",en:"Me? I haven’t shot anything in two weeks."},emo:"surprise"},{who:"mimi",text:{ru:"Значит, начнёшь с трёх. Не шедевров. Просто кадров. Двор, люди, свет — что угодно.",en:"Then start with three. Not masterpieces. Just frames. The yard, people, light — anything."},emo:"soft",vo:"c1_notice_2"},{who:"kai",text:{ru:"А если получится плохо?",en:"And if they come out bad?"},emo:"sad"},{who:"mimi",text:{ru:"Тогда будет плохо. Зато будет. Включай камеру, Кай.",en:"Then they’ll be bad. But they’ll exist. Turn the camera on, Kai."},emo:"smile",vo:"c1_notice_3"}],next:null},ch1_ball:{id:"ch1_ball",lines:[{who:"narr",text:{ru:"Мяч прилетает откуда-то с площадки и останавливается у моих ног. Как в кино. Только в кино за это отвечает сценарист.",en:"A ball flies in from the court and stops at my feet. Like in a movie. Except in movies, a writer is responsible for this."}},{who:"chips",text:{ru:"Прости! Это было не специально. Ну, почти.",en:"Sorry! That wasn’t on purpose. Well. Almost."},emo:"laugh",vo:"c1_ball_1"},{who:"chips",text:{ru:"Ты же фотограф? Я видел, как ты снимал доску. Можно вопрос?",en:"You’re the photographer, right? I saw you shooting the board. Can I ask something?"},emo:"smile"},{who:"chips",text:{ru:"Почему камера висит у тебя на шее, а не лежит в рюкзаке? Ты как будто готов. Но не снимаешь.",en:"Why is your camera around your neck instead of in your bag? You look ready. But you’re not shooting."},emo:"neutral",vo:"c1_ball_2"}],choices:[{text:{ru:"Вернуть мяч и уклониться от разговора",en:"Return the ball and dodge the conversation"},next:"ch1_ball_a",chips:2},{text:{ru:"Спросить, почему он так уверен в себе",en:"Ask why he’s so confident"},next:"ch1_ball_b",chips:6},{text:{ru:"Признаться, что боишься испортить кадр",en:"Admit you’re afraid of ruining the shot"},next:"ch1_ball_c",chips:8}]},ch1_ball_a:{id:"ch1_ball_a",lines:[{who:"kai",text:{ru:"Держи. Мне пора.",en:"Here. I should go."},emo:"shy"},{who:"chips",text:{ru:"Ладно. Только я всё равно побросаю. Может, попадёшь в кадр.",en:"Okay. I’ll keep shooting anyway. Maybe you’ll catch me in a frame."},emo:"smile"},{who:"kai",text:{ru:"...Попаду.",en:"...I will."},emo:"smile"}],next:"ch1_ball_end"},ch1_ball_b:{id:"ch1_ball_b",lines:[{who:"kai",text:{ru:"Ты всегда так уверенно подходишь к незнакомым людям?",en:"Do you always walk up to strangers this confidently?"},emo:"neutral"},{who:"chips",text:{ru:"Только к тем, кто стоит с камерой и делает вид, что не снимает. Такие обычно интересные.",en:"Only to the ones holding a camera and pretending not to shoot. Those are usually interesting."},emo:"smug",vo:"c1_ball_3"},{who:"kai",text:{ru:"Это не ответ.",en:"That’s not an answer."},emo:"smile"},{who:"chips",text:{ru:"Это был комплимент. Пойдём, проверим твою реакцию.",en:"It was a compliment. Come on, let’s test your reflexes."},emo:"laugh"}],next:"ch1_ball_end"},ch1_ball_c:{id:"ch1_ball_c",lines:[{who:"kai",text:{ru:"Я боюсь испортить кадр. Пока не нажимаю — он всё ещё может быть идеальным.",en:"I’m scared of ruining the shot. As long as I don’t press the button, it can still be perfect."},emo:"sad",vo:"c1_ball_4"},{who:"chips",text:{ru:"Ага. А пока не бросишь — промаха не будет. Знакомо.",en:"Right. And as long as you don’t shoot, you can’t miss. I know the feeling."},emo:"soft",vo:"c1_ball_5"},{who:"chips",text:{ru:"Только мяч всё равно надо когда-то бросать.",en:"But the ball has to be thrown eventually."},emo:"smile"}],next:"ch1_ball_end"},ch1_ball_end:{id:"ch1_ball_end",lines:[{who:"chips",text:{ru:"Я Чипс. Я с площадки. Пойдём, покажу тебе момент, который не позирует.",en:"I’m Chips. From the court. Come on, I’ll show you a moment that doesn’t pose."},emo:"smile"},{who:"kai",text:{ru:"Я Кай. И я... пойду.",en:"I’m Kai. And I’ll... come."},emo:"shy"}],next:null},ch1_after:{id:"ch1_after",lines:[{who:"chips",text:{ru:"У тебя неплохо выходит. Для человека, у которого в руках камера чаще, чем мяч.",en:"Not bad. For someone who holds a camera more often than a ball."},emo:"smile",vo:"c1_after_1"},{who:"kai",text:{ru:"Я просто смотрел, как ты бросаешь.",en:"I was just watching the way you shoot."},emo:"soft"},{who:"chips",text:{ru:"Вот. Вот это и есть твой кадр. Не предмет — момент.",en:"There. That’s your shot. Not the object — the moment."},emo:"neutral",vo:"c1_after_2"},{who:"kai",text:{ru:"Ты сейчас говоришь как преподаватель фотографии.",en:"You sound like a photography teacher right now."},emo:"smile"},{who:"chips",text:{ru:"А я говорил, что у меня пятёрка по искусству? Нет? Ну вот.",en:"Did I mention I get straight A’s in art? No? Well, now you know."},emo:"laugh"},{who:"narr",text:{ru:"Я поднимаю камеру. В видоискателе — закатный свет, сетка, мяч и человек, который не знает, что его снимают.",en:"I raise the camera. In the viewfinder: sunset light, the grid, a ball, and a person who doesn’t know he’s being photographed."},vo:"c1_after_3"},{who:"narr",text:{ru:"Первый кадр за две недели. Не идеальный. Но мой.",en:"The first shot in two weeks. Not perfect. But mine."},emo:"soft",vo:"c1_after_4"}],next:null},ch2_hall:{id:"ch2_hall",lines:[{who:"van",text:{ru:"Хан. Говорят, ты теперь фотографируешь спортсменов.",en:"Han. Word is you photograph athletes now."},emo:"smug",vo:"c2_hall_1"},{who:"kai",text:{ru:"Я фотографирую всё.",en:"I photograph everything."},emo:"neutral"},{who:"van",text:{ru:"Выставка — это конкурс. А конкурс — не про дружбу. Попадёшь в список — не удивляйся.",en:"The exhibition is a contest. And a contest isn’t about friendship. If you make the list, don’t be surprised."},emo:"angry",vo:"c2_hall_2"}],choices:[{text:{ru:"Спокойно ответить про свет, а не про имена",en:"Answer calmly — about light, not names"},next:"ch2_hall_a",chips:4},{text:{ru:"Ответить резко про неудачный ракурс",en:"Snap back about his bad angles"},next:"ch2_hall_b",mimi:2},{text:{ru:"Промолчать и уйти",en:"Say nothing and walk away"},next:"ch2_hall_c",chips:2}]},ch2_hall_a:{id:"ch2_hall_a",lines:[{who:"kai",text:{ru:"Я не выбираю людей по именам. Только по свету.",en:"I don’t choose people by name. Only by light."},emo:"neutral"},{who:"van",text:{ru:"Красиво сказал. Запиши это на стенд.",en:"Nicely said. Put that on the stand."},emo:"smug"},{who:"kai",text:{ru:"Запишу. И сниму, как ты это читаешь.",en:"I will. And I’ll photograph you reading it."},emo:"smile"},{who:"van",text:{ru:"...Ладно. Это было неплохо.",en:"...Fine. That wasn’t bad."},emo:"smile"}],next:null},ch2_hall_b:{id:"ch2_hall_b",lines:[{who:"kai",text:{ru:"А ты не боишься попасть на фото с неудачного ракурса?",en:"Aren’t you afraid of ending up in a photo from a bad angle?"},emo:"smug"},{who:"van",text:{ru:"Я не бываю с неудачного ракурса, Хан.",en:"I don’t have bad angles, Han."},emo:"angry"},{who:"kai",text:{ru:"Это мы ещё посмотрим.",en:"We’ll see about that."},emo:"smile"}],next:null},ch2_hall_c:{id:"ch2_hall_c",lines:[{who:"narr",text:{ru:"Я молчу. Иногда молчание — тоже выбор. Просто он плохо смотрится на выставке.",en:"I stay quiet. Sometimes silence is a choice too. It just doesn’t look good on an exhibition wall."},emo:"sad"},{who:"van",text:{ru:"Молчишь. Правильно.",en:"Quiet. Good."},emo:"smug"}],next:null},ch2_mimi:{id:"ch2_mimi",lines:[{who:"mimi",text:{ru:"Ты выглядишь как человек, которого только что переехали дверью.",en:"You look like someone who just got hit by a door."},emo:"smile"},{who:"kai",text:{ru:"Почти.",en:"Almost."},emo:"sad"},{who:"mimi",text:{ru:"Ван со всеми так. Он думает, что если громче — значит, прав.",en:"Van is like that with everyone. He thinks louder means right."},emo:"neutral"},{who:"mimi",text:{ru:"Стенд почти пустой. Мне нужно три кадра про школу. Не про спорт. Про жизнь.",en:"The stand is nearly empty. I need three photos about this school. Not about sport. About life."},vo:"c2_mimi_1"},{who:"kai",text:{ru:"Что это значит?",en:"What does that mean?"},emo:"neutral"},{who:"mimi",text:{ru:"Это значит: иди и смотри. Кто-то смеётся, кто-то ждёт, кто-то красиво стоит на свету. Сними это.",en:"It means: go and look. Someone’s laughing, someone’s waiting, someone looks beautiful in the light. Shoot that."},emo:"soft",vo:"c2_mimi_2"}],next:null},ch2_court:{id:"ch2_court",lines:[{who:"van",text:{ru:"Раз уж ты здесь. Пять бросков. Кто больше — тот и на постере.",en:"Since you’re here. Five shots. Whoever makes more gets the poster."},emo:"smug"},{who:"chips",text:{ru:"Ван. Он не играет.",en:"Van. He doesn’t play."},emo:"angry"},{who:"van",text:{ru:"Он снимает. Значит, смотрит. Пусть проверит, так ли это просто.",en:"He photographs. So he watches. Let him see if it’s that easy."},emo:"neutral"},{who:"chips",text:{ru:"Кай. Только если ты сам хочешь.",en:"Kai. Only if you want to."},emo:"soft"}],choices:[{text:{ru:"Выйти на площадку",en:"Step onto the court"},next:"ch2_court_a",chips:5},{text:{ru:"Сказать, что снимешь это лучше",en:"Say you’ll shoot it better than he plays it"},next:"ch2_court_b",chips:3},{text:{ru:"Отказаться и снимать",en:"Refuse and shoot instead"},next:"ch2_court_c",chips:6}]},ch2_court_a:{id:"ch2_court_a",lines:[{who:"kai",text:{ru:"Пять бросков. Но потом ты не будешь спорить, кто на постере.",en:"Five shots. But afterwards you won’t argue about who’s on the poster."},emo:"neutral"},{who:"van",text:{ru:"Посмотрим.",en:"We’ll see."},emo:"smug"},{who:"chips",text:{ru:"Кай. Держи локоть под мячом. И не думай — просто бросай.",en:"Kai. Keep your elbow under the ball. And don’t think — just shoot."},emo:"smile"}],next:null},ch2_court_b:{id:"ch2_court_b",lines:[{who:"kai",text:{ru:"Я сниму это так, что ты сам попросишь меня на постер.",en:"I’ll shoot this so well you’ll ask to be on the poster."},emo:"smug"},{who:"van",text:{ru:"Смело. Бросай.",en:"Bold. Shoot."},emo:"smile"}],next:null},ch2_court_c:{id:"ch2_court_c",lines:[{who:"kai",text:{ru:"Я лучше посмотрю.",en:"I’d rather watch."},emo:"neutral"},{who:"van",text:{ru:"Как всегда.",en:"Of course."},emo:"smug"},{who:"chips",text:{ru:"Ван. Хватит.",en:"Van. Enough."},emo:"angry"},{who:"kai",text:{ru:"Нет. Он прав. Я посмотрю — и сниму. Только это будет мой кадр, а не твой.",en:"No. He’s right. I’ll watch — and shoot. But it’ll be my frame, not yours."},emo:"neutral"}],next:null},ch2_after:{id:"ch2_after",lines:[{who:"van",text:{ru:"Ладно. Ты не безнадёжен. Не говори никому, что я это сказал.",en:"Fine. You’re not hopeless. Don’t tell anyone I said that."},emo:"smile",vo:"c2_after_1"},{who:"chips",text:{ru:"Я уже слышал.",en:"Already heard it."},emo:"laugh"},{who:"van",text:{ru:"Я в курсе, Джексон.",en:"I’m aware, Jackson."},emo:"angry"},{who:"mimi",text:{ru:"Стенд собран. Почти. Кай, выбери лучший кадр. Один.",en:"The stand is ready. Almost. Kai, pick the best photo. One."},emo:"smile"},{who:"kai",text:{ru:"Один?",en:"One?"},emo:"surprise"},{who:"mimi",text:{ru:"Один. Так всегда сложнее, чем восемь.",en:"One. It’s always harder than eight."},emo:"soft"}],next:null},ch3_roof:{id:"ch3_roof",lines:[{who:"narr",text:{ru:"Крыша. Закат. Чипс сидит на парапете так, будто это его личный балкон.",en:"The rooftop. Sunset. Chips sits on the parapet like it’s his private balcony."},vo:"c3_roof_1"},{who:"chips",text:{ru:"Ты пришёл. Я думал, ты будешь выбирать ракурс до ночи.",en:"You came. I thought you’d be choosing an angle until nightfall."},emo:"smile",vo:"c3_roof_2"},{who:"kai",text:{ru:"Я выбрал.",en:"I chose."},emo:"soft"},{who:"chips",text:{ru:"И?",en:"And?"},emo:"neutral"}],choices:[{text:{ru:"Показать снимок с закатом",en:"Show him the sunset photo"},next:"ch3_roof_a",chips:8},{text:{ru:"Сказать, что пока не готов",en:"Say you’re not ready yet"},next:"ch3_roof_b",chips:5},{text:{ru:"Спросить, зачем ему всё это",en:"Ask why any of this matters to him"},next:"ch3_roof_c",chips:6}]},ch3_roof_a:{id:"ch3_roof_a",lines:[{who:"chips",text:{ru:"Это... я? Тут я выгляжу как человек, который что-то понял.",en:"That’s... me? I look like someone who just figured something out."},emo:"surprise",vo:"c3_roof_3"},{who:"kai",text:{ru:"Ты тогда смеялся над своей же шуткой.",en:"You were laughing at your own joke."},emo:"smile"},{who:"chips",text:{ru:"Значит, я гений. Слушай, Кай. Можно я скажу одну вещь?",en:"Then I’m a genius. Hey, Kai. Can I say something?"},emo:"soft"}],next:"ch3_roof_talk"},ch3_roof_b:{id:"ch3_roof_b",lines:[{who:"chips",text:{ru:"Не готов — это нормально. Я вот до сих пор не готов признать, что проиграл Вану в девятом классе.",en:"Not ready is fine. I’m still not ready to admit I lost to Van in ninth grade."},emo:"laugh"},{who:"kai",text:{ru:"Ты не проиграл.",en:"You didn’t lose."},emo:"smile"},{who:"chips",text:{ru:"Вот сейчас ты сделал мне приятно. Опасно, знаешь.",en:"Now you’ve made me feel nice. Dangerous, you know."},emo:"shy"}],next:"ch3_roof_talk"},ch3_roof_c:{id:"ch3_roof_c",lines:[{who:"kai",text:{ru:"Зачем тебе всё это? Площадка, выставка, я.",en:"Why do you care about all this? The court, the exhibition, me."},emo:"sad"},{who:"chips",text:{ru:"Потому что с тобой не надо быть звездой команды. Можно просто стоять и смотреть на закат.",en:"Because with you I don’t have to be the team’s star. I can just stand here and watch the sunset."},emo:"soft",vo:"c3_roof_4"}],next:"ch3_roof_talk"},ch3_roof_talk:{id:"ch3_roof_talk",lines:[{who:"chips",text:{ru:"Все думают, что мне легко. Длинные волосы, мяч, улыбка. А я иногда стою здесь и думаю: а если я перестану быть удобным?",en:"Everyone thinks it’s easy for me. Long hair, the ball, the smile. Sometimes I stand up here and wonder: what if I stop being convenient?"},emo:"sad",vo:"c3_talk_1"},{who:"kai",text:{ru:"И что тогда?",en:"Then what?"},emo:"neutral"},{who:"chips",text:{ru:"Тогда, наверное, останусь я. Страшная штука, да?",en:"Then I guess I’m what’s left. Scary, huh?"},emo:"smile",vo:"c3_talk_2"},{who:"kai",text:{ru:"Очень.",en:"Very."},emo:"soft"},{who:"chips",text:{ru:"Ты поэтому не снимаешь? Боишься, что на фото будет не идеально?",en:"Is that why you don’t shoot? Afraid the photo won’t be perfect?"},emo:"neutral"},{who:"kai",text:{ru:"Боюсь, что на фото будет правда.",en:"I’m afraid the photo will be true."},emo:"sad",vo:"c3_talk_3"},{who:"chips",text:{ru:"Кай. Правда — это лучший свет. Покажи мне её.",en:"Kai. The truth is the best light. Show it to me."},emo:"soft",vo:"c3_talk_4"},{who:"narr",text:{ru:"Он смотрит на меня. И я впервые за три недели не думаю о композиции.",en:"He looks at me. And for the first time in three weeks, I’m not thinking about composition."},vo:"c3_talk_5"}],next:null},ch3_final:{id:"ch3_final",lines:[{who:"mimi",text:{ru:"Стенд готов. Мне нужен твой лучший кадр, Кай. Один.",en:"The stand is ready. I need your best photo, Kai. One."},emo:"smile"},{who:"kai",text:{ru:"Вот этот.",en:"This one."},emo:"soft"},{who:"mimi",text:{ru:"Ох. Это не про спорт.",en:"Oh. This isn’t about sport."},emo:"surprise",vo:"c3_final_1"},{who:"kai",text:{ru:"Нет. Это про то, что остаётся после.",en:"No. It’s about what stays after."},emo:"soft"},{who:"chips",text:{ru:"Это я? Мне идёт закат.",en:"That’s me? Sunset suits me."},emo:"laugh"},{who:"kai",text:{ru:"Тебе идёт всё.",en:"Everything suits you."},emo:"shy"},{who:"chips",text:{ru:"Так. Полегче. Меня теперь будут цитировать.",en:"Okay. Easy. People are going to quote me now."},emo:"shy"},{who:"narr",text:{ru:"Фестиваль открылся в пятницу. Восемь кадров. На самом большом — Чипс у парапета, за секунду до того, как он повернулся.",en:"The festival opened on Friday. Eight photos. The biggest one: Chips by the parapet, a second before he turned around."},vo:"c3_final_2"},{who:"narr",text:{ru:"Я не знал, что будет дальше. Впервые это не пугало.",en:"I didn’t know what would happen next. For the first time, that wasn’t scary."},emo:"soft",vo:"c3_final_3"}],next:null},amb_chips:{id:"amb_chips",lines:[{who:"chips",text:{ru:"Ты пришёл. Значит, день уже лучше.",en:"You showed up. So the day is already better."},emo:"smile"},{who:"kai",text:{ru:"Я просто мимо.",en:"I was just passing by."},emo:"shy"},{who:"chips",text:{ru:"Все так говорят. Никто не проходит мимо площадки случайно.",en:"Everyone says that. Nobody passes a court by accident."},emo:"smug"}],next:null},amb_mimi:{id:"amb_mimi",lines:[{who:"mimi",text:{ru:"Камера заряжена? Плёнка не бесконечная, а идеи — тем более.",en:"Camera charged? Film isn’t infinite, and neither are ideas."},emo:"smile"},{who:"kai",text:{ru:"У меня цифровая.",en:"Mine is digital."},emo:"smile"},{who:"mimi",text:{ru:"Тем более.",en:"Even more so."},emo:"laugh"}],next:null},amb_van:{id:"amb_van",lines:[{who:"van",text:{ru:"Хан. Ты не так плох. Не цитируй меня.",en:"Han. You’re not that bad. Don’t quote me."},emo:"smug"}],next:null},amb_noah:{id:"amb_noah",lines:[{who:"noah",text:{ru:"Если Ван бурчит — значит, ему нравится. Это его способ говорить «спасибо».",en:"If Van’s grumbling, he likes it. It’s his way of saying thank you."},emo:"smile"}],next:null},amb_dawn:{id:"amb_dawn",lines:[{who:"dawn",text:{ru:"А я говорила, что эта выставка изменит чью-то жизнь. Смотри, как вышло.",en:"I said this exhibition would change someone’s life. Look how it turned out."},emo:"smug"}],next:null}};function x0(s){return _0[s]??null}class v0{constructor(t,e,i){this.ui=t,this.audio=e,this.hooks=i,this.active=!1,this.node=null,this.lineIndex=0,this.onDone=null,this.resolved=null,this.waitingChoice=!1}get currentSpeaker(){if(!this.active||!this.node)return null;const t=this.node.lines[this.lineIndex];return t?t.who:null}start(t,e){const i=x0(t);if(!i){console.warn("Missing dialogue node",t),e?.();return}this.node=i,this.onDone=e??null,this.active=!0,this.lineIndex=0,this.waitingChoice=!1,this.ui.showDialogue(),this.showLine()}showLine(){if(!this.node)return;const t=this.node.lines[this.lineIndex];if(!t){this.afterLines();return}const e=m0[t.who],i=t.who==="narr";this.ui.showLine(i?"":Wt(e.name),e.plate,Wt(t.text),void 0),this.hooks.onLineStart?.(t.who,t.emo,Wt(t.text));const n=bc();this.hooks.isVoiceEnabled()&&(this.audio.stopVoice(),t.vo&&this.audio.hasClip(n,t.vo)?this.audio.playClip(n,t.vo):this.audio.speak(Wt(t.text),n,{pitch:e.pitch,rate:e.rate}))}advance(){if(!(!this.active||!this.node||this.waitingChoice)){if(this.ui.isTyping()){this.ui.finishTyping();return}this.hooks.onLineEnd?.(),this.audio.stopVoice(),this.lineIndex++,this.lineIndex<this.node.lines.length?this.showLine():this.afterLines()}}afterLines(){const t=this.node;if(!t)return;if(t.choices&&t.choices.length){this.waitingChoice=!0,this.ui.showChoices(t.choices.map(i=>({label:Wt(i.text)})),i=>this.pickChoice(i));return}const e=t.next;if(e){this.start(e,this.onDone??void 0);return}this.finish()}pickChoice(t){const e=this.node;if(!e?.choices)return;const i=e.choices[t];this.waitingChoice=!1,this.hooks.onChoice?.(i),i.next?this.start(i.next,this.onDone??void 0):this.finish()}finish(){this.active=!1,this.node=null,this.ui.hideDialogue(),this.audio.stopVoice(),this.hooks.onLineEnd?.(),this.hooks.onDialogEnd?.();const t=this.onDone;this.onDone=null,t?.()}stop(){this.active&&(this.active=!1,this.node=null,this.ui.hideDialogue(),this.audio.stopVoice(),this.onDone=null)}get nodeId(){return this.node?.id??this.resolved?.id??null}}class M0{constructor(t,e,i,n,r,a,o){this.rig=t,this.renderer=e,this.scene=i,this.ui=n,this.audio=r,this.hooks=a,this.playerVisible=o,this.active=!1,this.quest=null,this.subjects=[],this.views=[],this.raycaster=new Jh,this.v=new C,this.v2=new C,this.captureCooldown=0,this.questResolveBaseline=0}add(t){this.subjects.push(t)}find(t){return this.subjects.find(e=>e.id===t)}toggle(){this.active?this.exit():this.enter()}enter(){this.active||(this.active=!0,this.rig.mode="photo",this.rig.photoZoom=1.4,this.rig.camera.fov=58/this.rig.photoZoom,this.rig.camera.updateProjectionMatrix(),this.playerVisible(!1),this.ui.setPhotoMode(!0),this.ui.setPhotoInfo(Q("ui.photo_hint")),this.audio.whoosh(),this.updateInfo())}exit(){this.active&&(this.active=!1,this.rig.mode="follow",this.rig.camera.fov=58,this.rig.camera.updateProjectionMatrix(),this.playerVisible(!0),this.ui.setPhotoMode(!1),this.ui.updatePhotoTargets([]),this.audio.click())}startQuest(t,e,i,n){return new Promise(r=>{this.quest={need:t,minScore:e,targets:i,taken:0,best:0,title:n,resolve:(a,o)=>r({count:a,best:o})},this.questResolveBaseline=0,this.updateInfo()})}cancelQuest(){this.quest=null,this.updateInfo()}updateInfo(){if(this.active)if(this.quest){const t=this.quest;this.ui.setPhotoInfo(`${Wt(t.title)} · ${t.taken}/${t.need} · ≥${t.minScore}`)}else this.ui.setPhotoInfo(Q("ui.photo_hint"))}update(t,e){if(this.captureCooldown=Math.max(0,this.captureCooldown-t),!this.active)return;const i=this.rig.camera;i.updateMatrixWorld();const n=window.innerHeight,r=window.innerWidth,a=[];for(const o of this.subjects){if(o.isVisible&&!o.isVisible())continue;const l=this.evaluate(o,i,r,n);l.visible&&a.push(l.view)}a.sort((o,l)=>l.score-o.score),this.views=a.slice(0,3),this.ui.updatePhotoTargets(this.views.map(o=>({x:o.x,y:o.y,w:o.w,h:o.h,name:o.label,good:o.good})))}evaluate(t,e,i,n){const r=t.object.getWorldPosition(this.v),a=r.distanceTo(e.position),o=this.v2.copy(r).project(e);if(!(o.z>-1&&o.z<1&&Math.abs(o.x)<1.05&&Math.abs(o.y)<1.05))return{visible:!1,score:0,view:null};const c=new C().setFromMatrixColumn(e.matrixWorld,0).multiplyScalar(t.radius),u=r.clone().add(c).project(e),f=Math.abs(u.x-o.x)*i*.5,h=Math.abs(u.y-o.y)*n*.5,m=Math.max(f,h,6),g=o.x*.5+.5,x=-o.y*.5+.5,d=Math.hypot(o.x,o.y*1.15),p=Math.max(0,1-d*1.15),v=m/n;let E=0;v>.035&&(E+=Math.min(1,(v-.035)/.1)*12),v>.3&&(E-=(v-.3)*45),v<.02&&(E-=15);const b=Math.max(0,1-Math.abs(a-5.5)/22)*8;let T=46+p*34+E+b+(t.bonus??0);return T=Math.max(5,Math.min(100,Math.round(T))),{visible:!0,score:T,view:{id:t.id,label:Wt(t.label),score:T,x:g*i-m,y:x*n-m,w:m*2,h:m*2,good:T>=65}}}capture(){if(!this.active||this.captureCooldown>0)return!1;this.captureCooldown=.7,this.audio.shutter();let t=null;for(const x of this.subjects){if(x.isVisible&&!x.isVisible())continue;const d=this.evaluate(x,this.rig.camera,window.innerWidth,window.innerHeight);d.visible&&(!t||d.score>t.score)&&(t={id:x.id,label:d.view.label,score:d.score})}let e=30,i="—";t&&(e=t.score,i=t.label),this.renderer.render(this.scene,this.rig.camera);const n=this.renderer.domElement,r=document.createElement("canvas"),a=480,o=360;r.width=a,r.height=o;const l=r.getContext("2d");let c=n.width,u=n.height,f=0,h=0;c/u>a/o?(c=u*(a/o),f=(n.width-c)/2):(u=c*(o/a),h=(n.height-u)/2),l.drawImage(n,f,h,c,u,0,0,a,o);const m=r.toDataURL("image/jpeg",.72);this.hooks.onPhoto(m,e,i),this.hooks.onFirstPhoto?.(),this.ui.showScore(e,i),e>=65?this.audio.chime():this.audio.click();const g=this.quest;if(g){const x=!g.targets||t&&g.targets.includes(t.id);if(x&&e>=g.minScore){if(g.taken++,g.best=Math.max(g.best,e),this.hooks.toast(`${Wt(g.title)}: ${g.taken}/${g.need}`),this.updateInfo(),g.taken>=g.need){const d=g;this.quest=null,this.updateInfo(),window.setTimeout(()=>d.resolve(d.taken,d.best),900)}}else t&&x&&this.hooks.toast(`${Q("ui.photo_score")}: ${e}/100 — ${Q("ui.photo_quest")} ${g.taken}/${g.need}`)}return!0}zoomBy(t){this.active&&this.rig.zoom(this.rig.photoZoom+t)}}const Sl=9.8;class S0{constructor(t,e,i,n,r,a){this.scene=t,this.player=e,this.ui=i,this.audio=n,this.input=r,this.hooks=a,this.active=!1,this.phase="idle",this.power=0,this.powerDir=1,this.charge=0,this.vel=new C,this.prevPos=new C,this.made=0,this.shots=0,this.shotIndex=0,this.totalShots=5,this.oppMade=0,this.oppShots=0,this.oppIndex=0,this.opponent=null,this.reboundWindow=0,this.resolveTimer=0,this.rimCenter=new C(13,3.05,-3.6),this.boardZ=-3.75,this.boardDir=1,this.spot=new C(13,0,2.6),this.resolvePromise=null,this.practice=!1,this.lastShotMade=!1,this.streak=0,this.ballHome=new C,this.heldPos=new C,this.held=!0;const o=new nn({map:jm(),roughness:.75,metalness:.02});this.ball=new vt(new We(.12,20,16),o),this.ball.castShadow=!0,this.ball.visible=!1,this.scene.add(this.ball)}setRim(t,e,i){this.rimCenter.copy(t),this.boardZ=e,this.spot.copy(i),this.boardDir=1}start(t,e,i=!1){return this.active=!0,this.practice=i,this.totalShots=t,this.shotIndex=0,this.made=0,this.shots=0,this.oppMade=0,this.oppShots=e??0,this.oppIndex=0,this.opponent=e,this.held=!0,this.ball.visible=!0,this.phase="aim",this.hooks.setLocked(!0),this.ui.showBallHud(!0),this.ui.setBallMeter(0,!1),this.ui.setBallScore(0,this.totalShots),this.ui.showBanner(Q("ui.ball_start"),1700),this.audio.cheer(),this.updateHeldBall(),new Promise(n=>{this.resolvePromise=n})}stop(){this.active=!1,this.phase="idle",this.ball.visible=!1,this.ui.showBallHud(!1),this.hooks.setLocked(!1),this.resolvePromise=null}updateHeldBall(){const t=new C(Math.sin(this.player.yaw),0,Math.cos(this.player.yaw));this.heldPos.copy(this.player.pos).add(new C(0,1.15,0)).add(t.multiplyScalar(.28)),this.heldPos.x+=Math.cos(this.player.yaw)*.16,this.heldPos.z-=Math.sin(this.player.yaw)*.16,this.ball.position.copy(this.heldPos)}handleInput(t){if(!this.active)return;const e=this.input.shootHeld;this.phase==="aim"?e&&(this.phase="charge",this.power=0,this.powerDir=1,this.audio.click(),this.player.character.shootPose=.6):this.phase==="charge"?(this.charge+=t,this.power+=this.powerDir*t*1.15,this.power>=1&&(this.power=1,this.powerDir=-1),this.power<=0&&(this.power=0,this.powerDir=1),this.ui.setBallMeter(this.power,!0),this.player.character.shootPose=Math.min(1,.5+this.power*.6),(!e||this.charge>4)&&this.shoot(this.power)):(this.phase==="flight"||this.phase==="resolve"||this.phase==="opponent")&&this.reboundWindow>0&&(this.input.consume("interact")||this.input.consume("shoot")||e)&&(this.reboundWindow=0,this.hooks.onRebound(),this.ui.flashRebound(),this.audio.cheer())}shoot(t){this.phase="flight",this.held=!1,this.player.character.shootPose=0;const e=.6,i=.88;let n=0;t<e?n=(e-t)/e:t>i&&(n=(t-i)/(1-i));const r=Math.max(0,1-n),a=this.heldPos.clone(),o=this.rimCenter.clone(),l=o.x-a.x,c=o.z-a.z;o.y-a.y;const f=1.05+Math.hypot(l,c)*.045,h=new C(c,0,-l).normalize(),m=(1-r)*1.4+.03,g=(Math.random()*2-1)*m,x=(Math.random()*2-1)*m*.8,d=o.clone().add(h.multiplyScalar(g)).add(new C(l,0,c).normalize().multiplyScalar(x)),p=(d.x-a.x)/f,v=(d.z-a.z)/f,E=(d.y-a.y+.5*Sl*f*f)/f;this.vel.set(p,E,v),this.ball.position.copy(a),this.prevPos.copy(a),this.shots++,this.shotIndex++,this.ui.setBallScore(this.made,Math.max(this.totalShots,this.shotIndex)),this.audio.whoosh(),this.resolveTimer=0,this.lastShotMade=!1,this.hooks.onShotComplete(),this.ui.setBallMeter(0,!1)}score(){this.made++,this.lastShotMade=!0,this.streak++,this.ui.setBallScore(this.made,Math.max(this.totalShots,this.shotIndex)),this.ui.flashRebound("SWISH!"),this.audio.swish(),window.setTimeout(()=>this.audio.cheer(),120),this.phase="resolve",this.resolveTimer=1.2}miss(t){this.streak=0,t==="ground"&&this.audio.ballBounce(),this.phase="resolve",this.resolveTimer=1,this.made}update(t){if(this.active){if(this.phase==="aim"||this.phase==="charge"){this.updateHeldBall(),this.ball.rotation.y+=t*2;return}if(this.phase==="flight"){this.prevPos.copy(this.ball.position),this.vel.y-=Sl*t,this.ball.position.addScaledVector(this.vel,t),this.ball.rotation.x-=t*6,this.ball.rotation.z-=t*2;const e=this.ball.position,i=this.rimCenter.y,n=Math.hypot(e.x-this.rimCenter.x,e.z-this.rimCenter.z);if(this.prevPos.y>i&&e.y<=i&&this.vel.y<0&&n<.21){this.score();return}if(Math.abs(e.y-i)<.09&&n>.2&&n<.33){const r=(e.x-this.rimCenter.x)/(n||1),a=(e.z-this.rimCenter.z)/(n||1);this.vel.x=r*1.5+(Math.random()-.5)*.7,this.vel.z=a*1.5+(Math.random()-.5)*.7,this.vel.y=Math.abs(this.vel.y)*.35+.9,this.audio.rim(),this.reboundWindow=1.1,this.ui.flashRebound()}this.prevPos.z>this.boardZ&&e.z<=this.boardZ&&Math.abs(e.x-this.rimCenter.x)<.95&&e.y>2.7&&e.y<4&&(e.z=this.boardZ+.06,this.vel.z=Math.abs(this.vel.z)*.55,this.vel.x*=.7,this.vel.y*=.6,this.audio.backboard(),this.reboundWindow=1.1),this.reboundWindow>0&&(this.reboundWindow-=t),e.y<=.12&&(e.y=.12,Math.abs(this.vel.y)>1.2?(this.vel.y=Math.abs(this.vel.y)*.5,this.vel.x*=.6,this.vel.z*=.6,this.audio.ballBounce()):this.miss("ground")),(e.x<2||e.x>25||e.z<-12||e.z>22)&&this.miss("out"),this.ball.position.y>40&&this.miss("out");return}if(this.phase==="resolve"){this.resolveTimer-=t,this.resolveTimer<=0&&(this.shotIndex<this.totalShots?(this.phase="aim",this.held=!0,this.updateHeldBall(),this.player.character.shootPose=0):this.opponent!==null?this.startOpponent():this.finish());return}if(this.phase==="opponent"&&(this.resolveTimer-=t,this.resolveTimer<=0))if(this.oppIndex<this.oppShots){this.oppIndex++;const e=Math.random()<.62;e&&this.oppMade++,this.ui.setBallScore(this.made,this.totalShots,`VAN: ${this.oppMade}/${this.oppShots}`),this.audio.ballBounce(),e&&window.setTimeout(()=>this.audio.swish(),180),this.resolveTimer=.85}else this.finish()}}startOpponent(){this.phase="opponent",this.oppIndex=0,this.resolveTimer=.5;const t=this.hooks.getVan?.()??null;t&&(t.shootPose=.8),this.ui.showBanner(`${Q("ui.ball_turn")} · VAN`,1400)}finish(){this.phase="done",this.active=!1,this.ui.showBallHud(!1),this.hooks.setLocked(!1);const t=this.hooks.getVan?.()??null;t&&(t.shootPose=0),this.player.character.shootPose=0,this.ball.visible=!1;const e={made:this.made,shots:this.totalShots,oppMade:this.oppMade};this.hooks.onFinish(e);const i=this.resolvePromise;this.resolvePromise=null,i?.(e)}reset(){this.stop()}}const ir="rebound.save.v1",wc={lang:"ru",voice:!0,voVolume:.9,music:.45,sfx:.7,quality:"high",sensitivity:1,subtitles:!0,invertY:!1,playerName:""};function Ec(){return{chapter:0,step:0,flags:{},notes:[],achievements:[],stats:{shots:0,made:0,rebounds:0,photos:0,bondChips:0,bondMimi:0,playSeconds:0},photos:[],seenTitles:[],finished:!1}}function y0(s={}){return{version:1,settings:{...wc,...s},progress:Ec(),savedAt:Date.now()}}let Jn=null;function b0(){if(Jn)return Jn;try{const s=localStorage.getItem(ir);if(!s)return null;const t=JSON.parse(s);if(!t||typeof t!="object"||!t.progress)return null;t.settings={...wc,...t.settings||{}};const e=t.progress;return e.stats={...Ec().stats,...e.stats||{}},e.notes||(e.notes=[]),e.achievements||(e.achievements=[]),e.photos||(e.photos=[]),e.flags||(e.flags={}),e.seenTitles||(e.seenTitles=[]),Jn=t,t}catch{return null}}function w0(s){Jn=s,s.savedAt=Date.now();try{s.progress.photos.length>12&&(s.progress.photos=s.progress.photos.slice(-12)),localStorage.setItem(ir,JSON.stringify(s))}catch{try{s.progress.photos=s.progress.photos.slice(-4),localStorage.setItem(ir,JSON.stringify(s))}catch{}}}function yl(){Jn=null;try{localStorage.removeItem(ir)}catch{}}const E0=new C(-6.2,0,-27.8),T0=new C(13,0,1.2);async function A0(s,t){const e=Ye[s]??Ye[0];t.mood(e.mood),s===0?await R0(t):s===1?await C0(t):await P0(t)}async function R0(s){s.npc("mimi",{x:-4.4,z:-26.2,visible:!0,emo:"smile",facePlayer:!0}),s.npc("chips",{visible:!1}),s.npc("van",{visible:!1}),s.npc("noah",{x:8.5,z:12.5,visible:!0,facePlayer:!1}),s.npc("dawn",{x:-8.6,z:-25.4,visible:!0,facePlayer:!1}),s.npc("noah",{x:7.5,z:13.4,visible:!0}),await s.teleport("yard",0,0,25,Math.PI),await s.card(1,Ye[0].title,Ye[0].subtitle),await s.dialog("ch1_open"),await s.objective({ru:"Подойди к доске объявлений",en:"Go to the notice board"},{ru:"Мими ждёт у входа в школу",en:"Mimi is waiting by the school entrance"},E0,2.6),s.npc("mimi",{x:-4.4,z:-26.2,emo:"smile"}),await s.dialog("ch1_notice"),await s.photo(3,55,["mimi","notice","tree","sign","fountain","gate","school","hoop1"],{ru:"Фотоохота: три кадра",en:"Photo hunt: three frames"}),s.toast({ru:"Мими: «Уже лучше. Теперь — люди»",en:"Mimi: “Better. Now shoot people.”"}),await s.dialog("ch1_ball"),await s.teleport("yard",13.2,0,4.2,Math.PI),s.npc("chips",{x:13,z:.6,visible:!0,emo:"smile",facePlayer:!0}),await s.dialog("ch1_ball"),await s.basket(3,null,!1),await s.dialog("ch1_after"),s.flag("ch1_done",!0),s.bond("chips",6),await s.ending(0)}async function C0(s){s.npc("chips",{x:12.4,z:2.2,visible:!0,emo:"neutral",facePlayer:!1}),s.npc("mimi",{x:-104.6,z:-36.2,visible:!0,emo:"smile",facePlayer:!1}),s.npc("van",{x:-101.6,z:-33.4,visible:!0,emo:"angry",facePlayer:!0}),s.npc("noah",{x:8.5,z:12.5,visible:!0}),s.npc("dawn",{x:-8.6,z:-25.4,visible:!0}),await s.teleport("hall",-100,0,-34.4,Math.PI),await s.card(2,Ye[1].title,Ye[1].subtitle),await s.dialog("ch2_hall"),await s.objective({ru:"Зайди в фотоклуб",en:"Visit the photo club"},{ru:"Кабинет 204 — дверь в холле слева",en:"Room 204 — the door on the left of the hall"},new C(-107.2,0,-36.4),2),s.npc("mimi",{x:-201.4,z:-37,visible:!0,emo:"smile",facePlayer:!0}),await s.teleport("studio",-200,0,-33.4,Math.PI),await s.dialog("ch2_mimi"),await s.teleport("hall",-104.5,0,-36.4,Math.PI/2),await s.objective({ru:"Выйди во двор",en:"Go back outside"},{ru:"Через главный вход",en:"Through the main entrance"},new C(-100,0,-32.2),1.9),s.npc("mimi",{x:2.4,z:-22,visible:!0,emo:"smile",facePlayer:!1}),await s.teleport("yard",0,0,-25.5,Math.PI),await s.objective({ru:"Сними школу",en:"Photograph the school"},{ru:"Три кадра про жизнь, а не про спорт",en:"Three frames about life, not sport"},new C(2,0,-14),6),await s.photo(3,58,["chips","mimi","tree","hoop2","hoop1","fountain","notice","school","gate"],{ru:"Живые кадры: три",en:"Living frames: three"}),await s.objective({ru:"Подойди к площадке",en:"Head to the court"},{ru:"Ван ждёт. И Чипс тоже",en:"Van is waiting. So is Chips"},T0,4.5),s.npc("van",{x:12,z:.4,visible:!0,emo:"smug",facePlayer:!0}),s.npc("chips",{x:14.4,z:2.2,visible:!0,emo:"smile",facePlayer:!0}),await s.dialog("ch2_court");const t=await s.basket(5,5,!1);s.flag("ch2_score",`${t.made}/${t.shots}`),t.made>t.oppMade?(s.flag("beat_van",!0),s.bond("chips",6)):s.bond("chips",3),s.npc("van",{x:15.2,z:1.2,emo:t.made>t.oppMade?"surprise":"smug",facePlayer:!0}),await s.dialog("ch2_after"),s.flag("ch2_done",!0),await s.ending(1)}async function P0(s){s.mood("sunset"),s.npc("chips",{x:120.2,z:-4.4,visible:!0,emo:"soft",facePlayer:!0}),s.npc("mimi",{visible:!1}),s.npc("van",{visible:!1}),s.npc("noah",{visible:!1}),s.npc("dawn",{visible:!1}),await s.teleport("roof",120,13,3.6,Math.PI),await s.card(3,Ye[2].title,Ye[2].subtitle),await s.dialog("ch3_roof"),await s.objective({ru:"Сними Чипса на закате",en:"Photograph Chips at sunset"},{ru:"Один кадр. Лучший",en:"One frame. The best one"},new C(120.2,13,-3.2),2.6),await s.photo(1,65,["chips"],{ru:"Кадр для стенда",en:"The stand photo"}),s.npc("mimi",{x:117.4,z:.6,visible:!0,emo:"smile",facePlayer:!0}),await s.dialog("ch3_final"),s.flag("ch3_done",!0),await s.ending(2)}let L0=s=>new Ym(s);function I0(s){return L0(s)}class D0{constructor(){this.scene=new Ah,this.audio=new u0,this.npcs=new Map,this.mode="boot",this.markerPos=new C,this.objective=null,this.noteMeshes=[],this.interactTarget=null,this.clock=new Qh,this.menuAngle=0,this.paused=!1,this.currentPartner=null,this.playSeconds=0,this.saveTimer=0,this.chapterToken=0,this.endedChapters=new Set,this.installPrompt=null,this.loop=()=>{requestAnimationFrame(this.loop);const a=Math.min(.05,this.clock.getDelta());this.tick(a),this.renderer.render(this.scene,this.rig.camera)},this.lookVec=new Ct,this.interactCooldown=0,this.journalFromPlay=!1,this.partnerSet=null,this.save=b0()??y0(),vl(this.save.settings.lang),this.renderer=I0({antialias:this.save.settings.quality!=="low",powerPreference:"high-performance",preserveDrawingBuffer:!0});const t=this.save.settings.quality==="low"?1:this.save.settings.quality==="ultra"?2:1.6;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.outputColorSpace=Le,this.renderer.toneMapping=Fa,this.renderer.toneMappingExposure=1.02,this.renderer.shadowMap.enabled=this.save.settings.quality!=="low",this.renderer.shadowMap.type=El,$m(this.renderer.capabilities.getMaxAnisotropy()),document.getElementById("app").appendChild(this.renderer.domElement),this.rig=new l0(window.innerWidth/window.innerHeight),this.input=new c0(this.renderer.domElement),this.ui=new p0(document.getElementById("ui")),this.ui.isTouch=this.input.touchMode,this.audio.setVolumes({music:this.save.settings.music,sfx:this.save.settings.sfx,vo:this.save.settings.voVolume}),this.audio.setMusicEnabled(this.save.settings.music>.01),this.world=new n0(this.save.settings.quality),this.world.scene=this.scene,this.scene.add(this.world.root),this.scene.fog=null,this.playerChar=this.makeCharacter("kai"),this.player=new o0(this.playerChar),this.scene.add(this.playerChar.group),this.player.onFootstep=()=>this.audio.footstep(),this.createNpcs(),this.marker=new fe;const i=new vt(new Cn(.62,.78,32),new te({color:3724994,transparent:!0,opacity:.85,side:$e,depthWrite:!1}));i.rotation.x=-Math.PI/2,i.position.y=.06;const n=new vt(new Ka(.16),new te({color:16764779}));n.position.y=1.9,n.name="gem";const r=new vt(new ee(.5,.7,2.2,20,1,!0),new te({color:16764779,transparent:!0,opacity:.09,side:$e,depthWrite:!1}));r.position.y=1.1,this.marker.add(i,n,r),this.marker.visible=!1,this.scene.add(this.marker),this.dialogue=new v0(this.ui,this.audio,{isVoiceEnabled:()=>this.save.settings.voice,onLineStart:(a,o,l)=>{this.onLineStart(a,o,l)},onLineEnd:()=>this.onLineEnd(),onChoice:a=>{a.chips&&this.addBond("chips",a.chips),a.mimi&&this.addBond("mimi",a.mimi),a.flag&&(this.save.progress.flags[a.flag]=!0),a.note&&this.collectNote(a.note,!1),a.toast&&this.ui.toast(Wt(a.toast)),this.persist()},onDialogEnd:()=>{this.player.locked=!1,this.ui.letterbox(!1),this.currentPartner=null,this.partnerSet=null,this.interactCooldown=.45,this.rig.follow(),this.syncLock()}}),this.photo=new M0(this.rig,this.renderer,this.scene,this.ui,this.audio,{isVoiceEnabled:()=>this.save.settings.voice,toast:a=>this.ui.toast(a),onFirstPhoto:()=>this.unlock("first_photo"),onPhoto:(a,o,l)=>{const c=this.save.progress;c.photos.push({id:"p"+Date.now(),url:a,score:o,subject:l,chapter:c.chapter+1}),c.stats.photos++,this.ui.setJournalBadge(c.notes.length),o>=90&&this.unlock("perfect_shot"),c.photos.length>=8&&this.unlock("gallery_8"),this.persist()}},a=>{this.playerChar.group.visible=a}),this.basket=new S0(this.scene,this.player,this.ui,this.audio,this.input,{onShotComplete:()=>{this.save.progress.stats.shots=(this.save.progress.stats.shots||0)+1},onRebound:()=>{this.save.progress.stats.rebounds++,this.save.progress.stats.rebounds>=5&&this.unlock("rebound_master"),this.persist()},toast:a=>{a&&this.ui.toast(a)},setLocked:a=>{this.player.locked=a,this.syncLock(),this.ui.setInteractLabel(Q(a?"ui.touch_shoot":"ui.interact"))},getVan:()=>this.npcs.get("van")?.char??null,onFinish:a=>{this.save.progress.stats.made+=a.made,a.made>=3&&this.unlock("hoop_3"),this.persist()}}),this.registerSubjects(),this.registerNotes(),this.bindUi(),this.bindInstall(),this.input.attachStick(this.ui.stickElements().zone,this.ui.stickElements().knob),window.addEventListener("resize",()=>this.onResize()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.audio.stopVoice()})}async boot(){const t=document.getElementById("bootFill"),e=document.getElementById("bootStatus"),i=(a,o)=>{t&&(t.style.width=`${Math.round(a*100)}%`),e&&(e.textContent=o)};i(.12,Q("ui.loading")),await this.nextFrame(),i(.35,Q("ui.loading")),await this.nextFrame(),await this.audio.loadManifest(),i(.62,Q("ui.loading")),await this.nextFrame(),this.renderer.compile(this.scene,this.rig.camera),i(.86,Q("ui.loading")),await this.nextFrame(),this.ui.setBond(this.save.progress.stats.bondChips,this.save.progress.stats.bondMimi),this.ui.setJournalBadge(this.save.progress.notes.length),this.applySettings(),this.showMenu();let n=null;try{n=sessionStorage.getItem("rebound.start"),n!==null&&sessionStorage.removeItem("rebound.start")}catch{}n!==null&&window.setTimeout(()=>{this.startChapter(Number(n)||0,!0)},400),i(1,"OK"),await new Promise(a=>window.setTimeout(a,320));const r=document.getElementById("boot");r&&(r.classList.add("gone"),window.setTimeout(()=>r.remove(),800)),this.clock.start(),this.loop()}nextFrame(){return new Promise(t=>requestAnimationFrame(()=>t()))}makeCharacter(t){const e=bl[t]??bl.kai,i=new a0(e),n=i.shadow.material;return n.map=e0(),n.needsUpdate=!0,i}createNpcs(){const t=[{id:"chips",ambient:"amb_chips",pos:[13,0,1.5]},{id:"mimi",ambient:"amb_mimi",pos:[-4.4,0,-26.2]},{id:"van",ambient:"amb_van",pos:[15,0,3]},{id:"noah",ambient:"amb_noah",pos:[8.5,0,12.5]},{id:"dawn",ambient:"amb_dawn",pos:[-8.6,0,-25.4]}];for(const e of t){const i=this.makeCharacter(e.id);i.group.position.set(...e.pos),i.group.rotation.y=Math.PI,this.scene.add(i.group),this.npcs.set(e.id,{id:e.id,char:i,ambient:e.ambient,home:new C(...e.pos),visible:!0,facePlayer:!0})}}registerSubjects(){const t=(i,n,r,a,o,l=0,c)=>{this.photo.add({id:i,label:{ru:n,en:r},object:a,radius:o,bonus:l,isVisible:c})},e=i=>this.npcs.get(i).char.group;t("chips","Чипс","Chips",e("chips"),.95,6,()=>this.npcs.get("chips").char.group.visible),t("mimi","Мими","Mimi",e("mimi"),.9,6,()=>this.npcs.get("mimi").char.group.visible),t("van","Ван","Van",e("van"),.95,4,()=>this.npcs.get("van").char.group.visible),t("noah","Ноа","Noah",e("noah"),.95,2,()=>this.npcs.get("noah").char.group.visible),t("dawn","Дон","Dawn",e("dawn"),.9,2,()=>this.npcs.get("dawn").char.group.visible),t("sign","Вывеска школы","School sign",this.world.landmarks.sign,4.4,0),t("notice","Доска объявлений","Notice board",this.world.landmarks.notice,1.4,2),t("tree","Сакура","Cherry tree",this.world.landmarks.tree0,1.9,3),t("hoop1","Кольцо","Hoop",this.world.landmarks.hoop1,1.7,3),t("hoop2","Кольцо","Hoop",this.world.landmarks.hoop2,1.7,3),t("fountain","Фонтан","Fountain",this.world.landmarks.fountain,2.1,2),t("gate","Ворота","Gate",this.world.landmarks.gate,1.7,1),t("school","Школа","School",this.world.landmarks.school,12,0)}registerNotes(){for(const t of ks){if(this.save.progress.notes.includes(t.id))continue;const e=new fe,i=new vt(new Jt(.34,.44),new te({map:i0(),side:$e,transparent:!0}));i.position.y=1.15;const n=new vt(new We(.34,12,10),new te({color:16770728,transparent:!0,opacity:.16,depthWrite:!1}));n.position.y=1.15,e.add(i,n),e.position.set(t.where.x,t.where.y??0,t.where.z),e.userData.noteId=t.id,e.userData.area=t.where.area,this.scene.add(e),this.noteMeshes.push({id:t.id,mesh:e})}}bindUi(){this.ui.onInteract=()=>this.pressInteract(),this.ui.onJump=()=>this.input.trigger("jump"),this.ui.onPhotoToggle=()=>this.togglePhoto(),this.ui.setTouchVisible(this.input.touchMode),this.ui.onShutter=()=>this.photo.capture(),this.ui.onMenu=()=>this.togglePause(),this.ui.onJournal=()=>this.openJournal(),this.ui.onDialogClick=()=>this.dialogue.advance(),this.ui.onScreenAction=(e,i)=>this.onScreenAction(e,i),this.ui.getMenuData=()=>this.menuData(),this.ui.onShoot=()=>this.input.setShootHeld(!0);const t=document.getElementById("ui");t&&(t.addEventListener("pointerdown",e=>{e.target.id==="btn-interact"&&this.basket.active&&this.input.setShootHeld(!0)}),t.addEventListener("pointerup",()=>{this.basket.active&&this.input.setShootHeld(!1)}))}bindInstall(){window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),this.installPrompt=t}),window.addEventListener("appinstalled",()=>{this.installPrompt=null,this.ui.toast(Q("ui.installed"))})}showMenu(){this.mode="menu",this.paused=!1,this.audio.startMusic("menu"),this.world.setMood("day"),this.player.setPosition(0,0,22),this.player.faceYaw(Math.PI),this.player.locked=!0;for(const t of this.npcs.values())t.char.group.visible=!0,t.char.group.position.copy(t.home),t.char.setEmotion("neutral");this.ui.clear(),this.ui.openScreen("main"),this.ui.setBond(this.save.progress.stats.bondChips,this.save.progress.stats.bondMimi),this.menuAngle=this.rig.yaw}menuData(){const t=this.save.progress,e=this.save.settings,i=n=>!!t.flags[`ch${n+1}_done`];return{settings:e,progress:t,chapters:Ye.map((n,r)=>({index:r,title:Wt(n.title),subtitle:Wt(n.subtitle),unlocked:r<=t.chapter||t.finished||i(r),done:i(r)})),notes:ks.filter(n=>t.notes.includes(n.id)).map(n=>({title:Wt(n.title),desc:Wt(n.text)})),people:g0.map(n=>({name:Wt(n.name),role:Wt(n.role),desc:Wt(n.desc),bond:n.id==="chips"?t.stats.bondChips:n.id==="mimi"?t.stats.bondMimi:void 0})),achievements:Ml.map(n=>({title:Wt(n.title),desc:Wt(n.desc),unlocked:t.achievements.includes(n.id)})),installed:window.matchMedia("(display-mode: standalone)").matches,canContinue:t.chapter>0||t.finished||!!t.flags.ch1_done||t.stats.playSeconds>30}}onScreenAction(t,e){switch(this.audio.click(),t){case"newgame":this.newGame();break;case"continue":this.continueGame();break;case"chapter":this.startChapter(Number(e??0));break;case"free":this.startFreeRoam();break;case"resume":this.paused=!1,this.ui.closeScreen();break;case"back":this.paused&&this.journalFromPlay?(this.journalFromPlay=!1,this.paused=!1,this.ui.closeScreen()):this.paused?this.ui.openScreen("pause"):this.ui.openScreen(this.mode==="menu"?"main":"pause");break;case"menu":this.saveGame(),this.showMenu();break;case"restart":this.ui.closeScreen(),this.startChapter(this.save.progress.chapter);break;case"set-lang":this.save.settings.lang=e??"ru",vl(this.save.settings.lang),this.applySettings(),this.persist(),this.ui.openScreen(this.mode==="menu"?"main":"pause"),this.ui.openScreen("settings");break;case"toggle-voice":this.save.settings.voice=!this.save.settings.voice,this.save.settings.voice||this.audio.stopVoice(),this.persist(),this.ui.openScreen("settings");break;case"toggle-subs":this.save.settings.subtitles=!this.save.settings.subtitles,this.persist(),this.ui.openScreen("settings");break;case"set-voVolume":this.save.settings.voVolume=Number(e??.9),this.audio.setVolumes({music:this.save.settings.music,sfx:this.save.settings.sfx,vo:this.save.settings.voVolume}),this.persist();break;case"set-music":this.save.settings.music=Number(e??.5),this.audio.setVolumes({music:this.save.settings.music,sfx:this.save.settings.sfx,vo:this.save.settings.voVolume}),this.audio.setMusicEnabled(this.save.settings.music>.01),this.persist();break;case"set-sfx":this.save.settings.sfx=Number(e??.7),this.audio.setVolumes({music:this.save.settings.music,sfx:this.save.settings.sfx,vo:this.save.settings.voVolume}),this.persist();break;case"set-sensitivity":this.save.settings.sensitivity=Number(e??1),this.applySettings(),this.persist();break;case"set-quality":this.save.settings.quality=e??"high",this.persist(),this.ui.toast(Q("ui.loading")),window.setTimeout(()=>location.reload(),500);break;case"fullscreen":document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.();break;case"install":this.installApp();break;case"reset":this.confirmReset();break;case"view-photo":e&&this.showPhotoOverlay(e);break;case"run-hold":this.input.setRunHeld(e==="1");break}}async installApp(){if(this.installPrompt)try{await this.installPrompt.prompt(),(await this.installPrompt.userChoice)?.outcome==="accepted"&&this.ui.toast(Q("ui.installed")),this.installPrompt=null;return}catch{}this.ui.toast(Q("ui.install_hint"),4200)}confirmReset(){const t=document.createElement("div");t.className="screen",t.innerHTML=`<div class="card" style="padding:24px;max-width:min(420px,92vw);text-align:center">
      <div style="font-size:16px;line-height:1.5;margin-bottom:18px">${Q("ui.reset_confirm")}</div>
      <div style="display:flex;gap:10px;justify-content:center">
        <button class="btn ghost" id="cn">${Q("ui.cancel")}</button>
        <button class="btn pink" id="cy">${Q("ui.yes_reset")}</button>
      </div></div>`,document.getElementById("ui").appendChild(t),t.querySelector("#cn").addEventListener("click",()=>t.remove()),t.querySelector("#cy").addEventListener("click",()=>{yl(),location.reload()})}showPhotoOverlay(t){const e=document.createElement("div");e.className="screen",e.style.background="rgba(3,6,12,.94)";const i=document.createElement("img");i.src=t,i.style.cssText="max-width:92vw;max-height:84vh;border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.6)",e.appendChild(i),e.addEventListener("click",()=>e.remove()),document.getElementById("ui").appendChild(e)}openJournal(){this.ui.setJournalBadge(0),this.journalFromPlay=this.mode==="play"&&!this.paused&&!this.dialogue.active,this.journalFromPlay&&(this.paused=!0),this.ui.openScreen("journal")}togglePause(){this.mode!=="play"||this.dialogue.active||this.basket.active||(this.paused=!this.paused,this.paused?(this.input.releaseAll(),this.ui.openScreen("pause")):this.ui.closeScreen())}applySettings(){const t=this.save.settings;this.input.sensitivity=t.sensitivity,this.input.invertY=t.invertY,this.audio.setVolumes({music:t.music,sfx:t.sfx,vo:t.voVolume}),this.audio.setMusicEnabled(t.music>.01)}persist(){this.save.progress.stats.playSeconds=Math.round(this.playSeconds),w0(this.save)}saveGame(){this.mode==="play"&&this.persist()}newGame(){yl();try{sessionStorage.setItem("rebound.start","0")}catch{}location.reload()}continueGame(){const t=this.save.progress;if(t.finished){this.startFreeRoam();return}this.startChapter(t.chapter||0)}async startChapter(t,e=!1){const i=++this.chapterToken;this.mode="play",this.paused=!1,this.endedChapters.clear(),this.ui.closeScreen(),this.ui.clear(),this.dialogue.stop(),this.basket.stop(),this.photo.exit();const n=this.save.progress;n.chapter=Math.max(n.chapter,t),this.save.progress.chapter=t,e&&(n.flags={},n.notes=[],n.photos=[],n.stats={shots:0,made:0,rebounds:0,photos:0,bondChips:0,bondMimi:0,playSeconds:0}),this.persist(),this.objective=null,this.marker.visible=!1,this.ui.setChapter(t+1,Wt(Ye[t].title)),this.ui.setBond(n.stats.bondChips,n.stats.bondMimi),this.player.locked=!1,this.rig.follow(),await this.ui.fade(!0,420),this.audio.startMusic("day"),t===0&&window.setTimeout(()=>this.ui.toast(this.input.touchMode?Q("ui.tips_mobile"):Q("ui.tips_pc"),5200),2600);try{await A0(t,this.host())}catch(r){console.error("chapter error",r)}this.chapterToken}startFreeRoam(){this.mode="play",this.paused=!1,this.ui.closeScreen(),this.ui.clear(),this.save.progress.chapter=2,this.persist(),this.world.setMood("sunset"),this.audio.startMusic("roof"),this.ui.setChapter(3,Wt(Ye[2].title)),this.ui.setObjective(Q("ui.tips_title"),this.input.touchMode?Q("ui.tips_mobile"):Q("ui.tips_pc")),this.ui.setBond(this.save.progress.stats.bondChips,this.save.progress.stats.bondMimi);const t=[["chips",[13,0,1.5]],["mimi",[-4.4,0,-26.2]],["van",[15,0,3]],["noah",[8.5,0,12.5]],["dawn",[-8.6,0,-25.4]]];for(const[e,i]of t){const n=this.npcs.get(e);n.char.group.visible=!0,n.char.group.position.set(...i),n.home.set(...i)}this.player.setPosition(0,0,20),this.player.area="yard",this.player.faceYaw(Math.PI),this.rig.yaw=0,this.rig.follow(),this.ui.setObjective(Q("ui.free_roam"),Q("ui.free_roam_hint")),this.ui.toast("★ "+Q("ui.free_roam"),2600)}onLineStart(t,e,i){const n=this.npcs.get(t);n&&n.char.group.visible&&(e&&n.char.setEmotion(e),n.char.setTalking(!0),n.char.faceTowards(this.player.pos,.016,8),window.setTimeout(()=>n.char.stopTalking(),2200)),(t==="kai"||t==="narr")&&(e&&this.playerChar.setEmotion(e),t==="kai"&&(this.playerChar.setTalking(!0),window.setTimeout(()=>this.playerChar.stopTalking(),2e3)))}onLineEnd(){for(const t of this.npcs.values())t.char.stopTalking();this.playerChar.stopTalking()}addBond(t,e){const i=this.save.progress;t==="chips"?i.stats.bondChips=Math.max(0,Math.min(100,i.stats.bondChips+e)):i.stats.bondMimi=Math.max(0,Math.min(100,i.stats.bondMimi+e)),this.ui.setBond(i.stats.bondChips,i.stats.bondMimi),i.stats.bondChips>=70&&this.unlock("chips_bond"),this.persist()}unlock(t){const e=this.save.progress;if(e.achievements.includes(t))return;const i=Ml.find(n=>n.id===t);e.achievements.push(t),i&&(this.ui.toast(`★ ${Q("ui.achievement")}: ${Wt(i.title)}`,3200),this.audio.chime()),this.persist()}collectNote(t,e=!0){const i=ks.find(a=>a.id===t);if(!i)return;const n=this.save.progress;n.notes.includes(t)||(n.notes.push(t),e&&(this.ui.toast(`📖 ${Wt(i.title)}`,3e3),this.audio.chime()),this.ui.setJournalBadge(1),n.notes.length>=ks.length&&this.unlock("all_notes"),this.persist());const r=this.noteMeshes.find(a=>a.id===t);r&&(r.mesh.visible=!1)}pressInteract(){if(!(this.mode!=="play"||this.paused)){if(this.dialogue.active){this.dialogue.advance();return}if(!this.basket.active){if(this.photo.active){this.photo.capture();return}this.interactTarget?.()}}}togglePhoto(){this.mode!=="play"||this.paused||this.dialogue.active||this.basket.active||(this.photo.active?this.photo.exit():this.photo.enter(),this.syncLock())}syncLock(){this.player.locked=this.dialogue.active||this.basket.active||this.photo.active||this.mode!=="play"}nearestNpc(t=2.4){let e=null,i=t;for(const n of this.npcs.values()){if(!n.char.group.visible)continue;const r=Math.hypot(n.char.group.position.x-this.player.pos.x,n.char.group.position.z-this.player.pos.z);r<i&&(i=r,e=n)}return e}updateInteractions(){if(this.mode!=="play"||this.paused||this.dialogue.active||this.basket.active||this.photo.active){this.ui.hidePrompt(),this.interactTarget=null;return}let t=null;const e=(i,n,r,a)=>{i>a||(!t||i<t.d)&&(t={d:i,label:n,act:r})};for(const i of this.npcs.values()){if(!i.char.group.visible)continue;const n=Math.hypot(i.char.group.position.x-this.player.pos.x,i.char.group.position.z-this.player.pos.z);e(n,`${Q("ui.talk")} · ${Wt(N0[i.id]??{ru:"",en:""})}`,()=>{this.dialogue.active||this.startAmbient(i)},2.6)}for(const i of Object.values(this.world.spots)){if(Math.abs(i.pos.y-this.player.pos.y)>3)continue;const n=Math.hypot(i.pos.x-this.player.pos.x,i.pos.z-this.player.pos.z);e(n,Wt(i.label),()=>this.activateSpot(i.id),i.radius)}for(const i of this.noteMeshes){if(!i.mesh.visible||i.mesh.userData.area!==this.player.area)continue;const n=Math.hypot(i.mesh.position.x-this.player.pos.x,i.mesh.position.z-this.player.pos.z);e(n,Q("ui.read"),()=>this.collectNote(i.id),1.7)}if(t){const i=t;this.ui.showPrompt(i.label),this.interactTarget=i.act}else this.ui.hidePrompt(),this.interactTarget=null}startAmbient(t){this.dialogue.active||(this.dialogue.start(t.ambient),this.ui.letterbox(!1),this.player.locked=!0,t.char.faceTowards(this.player.pos,.016,8))}activateSpot(t){switch(t){case"hallDoor":this.teleport("hall",-100,0,-31.6,Math.PI);break;case"hallEntry":this.teleport("yard",0,0,-27,Math.PI);break;case"roofDoor":this.teleport("roof",120,13,3.6,Math.PI);break;case"roofExit":this.teleport("yard",24,0,-27.2,Math.PI);break;case"studioDoor":this.teleport("studio",-200,0,-33.2,Math.PI);break;case"studioExit":this.teleport("hall",-107.4,0,-36.4,Math.PI/2);break;case"ballRack":this.startPractice();break;case"notice":this.ui.toast(Wt({ru:"«Весенний фестиваль: нужен фотограф» — читай в дневнике",en:"“Spring festival: photographer wanted” — see the journal"}),3200),this.collectNote("n1",!1);break;case"roofView":this.ui.toast(Wt({ru:"Город внизу выглядит как схема. Дыши.",en:"The city below looks like a diagram. Breathe."}),3e3);break}}async startPractice(){if(this.basket.active)return;const t=this.world.hoops[0].rim;this.basket.setRim(t,t.z-.15,new C(13,0,2.6)),this.player.setPosition(13.2,0,4.2),this.player.area="yard",this.player.faceYaw(Math.PI),this.rig.yaw=0,this.ui.toast(Wt({ru:"Разминка: держи кнопку броска и отпускай в зелёной зоне",en:"Warm-up: hold the shoot button, release in the green zone"}),3600),this.audio.startMusic("court");const e=await this.basket.start(5,null,!0);this.ui.toast(`${Q("ui.practice_done")}: ${e.made}/5`,2800),this.audio.startMusic(this.world.currentMood==="sunset"?"roof":"day")}async teleport(t,e,i,n,r){this.photo.active&&this.photo.exit(),await this.ui.fade(!0,380),this.player.setPosition(e,i,n),this.player.area=t,this.player.faceYaw(r),this.rig.yaw=r+Math.PI,this.rig.pitch=.16,this.rig.follow(),this.rig.setFollow(new C(e,i+1.35,n),!0),this.playerChar.group.visible=!0,t==="hall"&&this.audio.startMusic("day"),t==="roof"&&this.audio.startMusic("roof"),await this.ui.fade(!1,420)}host(){return{card:async(t,e,i)=>{this.audio.whoosh(),await this.ui.chapterCard(t,Wt(e),Wt(i))},dialog:t=>new Promise(e=>{this.partnerSet=null,this.dialogue.start(t,()=>e()),this.player.locked=!0,this.ui.letterbox(!0),this.framePartner(),this.currentPartner=this.nearestNpc(9),this.partnerSet=this.currentPartner?.id??null}),objective:(t,e,i,n)=>new Promise(r=>{if(this.objective){const a=this.objective.resolve;this.objective=null,a()}this.ui.setObjective(Wt(t),Wt(e)),this.marker.position.copy(i),this.marker.visible=!0,this.markerPos.copy(i),this.objective={pos:i.clone(),radius:n,resolve:r},this.audio.petal()}),photo:async(t,e,i,n)=>{this.ui.setObjective(Wt(n),`${Q("ui.photo_progress")} 0/${t}`),this.ui.toast(`${Q("ui.enter_camera")} · P`,2600),await new Promise(a=>window.setTimeout(a,500)),this.photo.active||this.photo.enter(),this.syncLock();const r=await this.photo.startQuest(t,e,i,n);return this.ui.setObjective(Wt(n),`✓ ${r.count}/${t} · ★${r.best}`),this.photo.exit(),this.syncLock(),this.unlock("first_photo"),r},basket:async(t,e,i)=>{await this.teleport("yard",13.2,0,4.2,Math.PI);const n=this.world.hoops[0].rim;this.basket.setRim(n,n.z-.15,new C(13,0,2.6)),this.audio.startMusic("court"),this.ui.setObjective(Q("ui.tutorial_ball"),Q("ui.ball_start"));const r=await this.basket.start(t,e,i);return this.audio.startMusic(this.world.currentMood==="sunset"?"roof":"day"),r},teleport:async(t,e,i,n,r)=>{await this.teleport(t,e,i,n,r)},npc:(t,e)=>{const i=this.npcs.get(t);i&&this.applyNpc(i,e)},mood:t=>this.world.setMood(t),bond:(t,e)=>this.addBond(t,e),flag:(t,e)=>{this.save.progress.flags[t]=e,this.persist()},toast:t=>this.ui.toast(Wt(t),3e3),ending:t=>this.chapterEnding(t),camSpot:async(t,e,i=1800)=>{this.rig.cutTo(new C(...t),new C(...e)),await new Promise(n=>window.setTimeout(n,i)),this.rig.follow()}}}applyNpc(t,e){if(e.visible===!1){t.char.group.visible=!1;return}if(e.visible&&(t.char.group.visible=!0),e.x!==void 0&&e.z!==void 0){const i=e.y??0;t.char.group.position.set(e.x,i,e.z),t.home.set(e.x,i,e.z)}e.emo&&t.char.setEmotion(e.emo),e.facePlayer?t.char.faceTowards(this.player.pos,1,40):t.char.group.rotation.y=Math.PI}framePartner(){const t=this.nearestNpc(9);if(!t)return;const e=this.player.pos.clone(),i=t.char.group.position.clone(),n=e.clone().add(i).multiplyScalar(.5),r=i.clone().sub(e).normalize(),a=new C(-r.z,0,r.x),o=n.clone().add(a.multiplyScalar(3.4)).add(new C(0,2,0)).sub(r.multiplyScalar(.6));this.rig.cutTo(o,n.clone().add(new C(0,1.3,0)))}async chapterEnding(t){this.endChaptersMark(t);const e=t>=Ye.length-1;e&&(this.save.progress.finished=!0,this.unlock("the_end")),this.persist(),this.audio.startMusic("roof"),this.player.locked=!0,this.rig.follow();const i=await this.finalScreen(e?Wt({ru:"Конец первой арки",en:"End of the first arc"}):`${Q("ui.chapter_done")} · ${Wt(Ye[t].title)}`,Wt(e?{ru:"На стенде восемь кадров. На самом большом — Чипс у парапета, за секунду до того, как он повернулся.",en:"Eight photos on the stand. The biggest one: Chips by the parapet, a second before he turned around."}:{ru:"Сохранено. Следующая глава уже открыта.",en:"Saved. The next chapter is unlocked."}),e?[{label:Wt({ru:"Свободная прогулка",en:"Free roam"}),value:"free"},{label:Q("ui.mainmenu"),value:"menu"}]:[{label:Q("ui.next_chapter"),value:"next"},{label:Wt({ru:"Свободная прогулка",en:"Free roam"}),value:"free"},{label:Q("ui.mainmenu"),value:"menu"}]);i==="next"?await this.startChapter(t+1):i==="free"?this.startFreeRoam():this.showMenu()}endChaptersMark(t){this.save.progress.flags[`ch${t+1}_done`]=!0,this.save.progress.chapter=Math.min(t+1,Ye.length-1),this.endedChapters.add(t)}finalScreen(t,e,i){return new Promise(n=>{const r=document.createElement("div");r.className="screen",r.style.background="radial-gradient(120% 120% at 50% 10%, rgba(38,28,48,.92), rgba(4,7,14,.97))";const a=document.createElement("div");a.className="menu-wrap",a.innerHTML=`<div style="font-family:var(--font-story);font-size:clamp(26px,6vw,44px);letter-spacing:1px;line-height:1.15">${t}</div>
        <div style="margin:16px 0 26px;color:#c2d1e6;font-size:13.5px;line-height:1.7;font-family:var(--font-story)">${e}</div>`;const o=document.createElement("div");o.className="menu-list";for(const l of i){const c=document.createElement("button");c.className="btn "+(l.value==="next"?"pink":"ghost"),c.textContent=l.label,c.onclick=()=>{this.audio.click(),r.remove(),n(l.value)},o.appendChild(c)}a.appendChild(o),r.appendChild(a),document.getElementById("ui").appendChild(r),this.audio.chime(),window.setTimeout(()=>this.audio.cheer(),300)})}tick(t){this.input.update(),this.ui.update(t);const e=this.input.consumeLook(this.lookVec);if(this.mode==="menu"){this.menuAngle+=t*.06;const n=20;this.rig.camera.position.set(Math.sin(this.menuAngle)*n,6.2,10+Math.cos(this.menuAngle)*n*.55),this.rig.camera.lookAt(2,2.4,-13),this.world.update(t,this.rig.camera.position),this.animateNpcs(t),this.input.endFrame();return}if(this.paused){this.input.consume("menu")&&(this.paused=!1,this.ui.closeScreen()),this.input.endFrame();return}if(this.interactCooldown>0&&(this.interactCooldown-=t),this.input.consume("menu")&&(this.photo.active?(this.photo.exit(),this.syncLock()):this.togglePause()),this.input.consume("photo")&&this.togglePhoto(),this.rig.applyLook(e),this.photo.active)(this.input.consume("interact")||this.input.consume("jump")||this.input.consume("shoot"))&&this.photo.capture(),this.photo.update(t,!0),this.player.character.update(t,!1,0);else{const n=this.input.consume("jump");this.player.update(t,this.input,this.rig.yaw,this.world.colliders,n),this.basket.active?this.basket.handleInput(t):!this.dialogue.active&&this.interactCooldown<=0&&this.input.consume("interact")&&this.interactTarget?.()}this.basket.update(t),this.animateNpcs(t),this.updateObjective(),this.updateInteractions(),this.updateNotesVisual(t),this.animateMarker(t);const i=this.player.pos.clone();if(this.photo.active){i.y+=1.62;const n=new C(Math.sin(this.player.yaw),0,Math.cos(this.player.yaw));i.addScaledVector(n,.12)}else i.y+=1.32;this.rig.update(t,i,this.player.moving),this.world.update(t,this.rig.camera.position),this.playSeconds+=t,this.saveTimer+=t,this.saveTimer>20&&(this.saveTimer=0,this.persist()),this.dialogue.active&&this.updateDialogueFraming(),this.input.endFrame()}updateDialogueFraming(){const t=this.nearestNpc(9);t&&(!this.partnerSet||this.partnerSet!==t.id)&&(this.partnerSet=t.id,this.framePartner())}animateNpcs(t){for(const e of this.npcs.values()){if(!e.char.group.visible)continue;e.char.group.position.distanceTo(this.player.pos)<4.5&&!this.dialogue.active&&this.basket.active===!1&&e.char.faceTowards(this.player.pos,t,3.2),e.char.update(t,!1,0)}}updateObjective(){const t=this.objective;if(!t)return;const e=this.player.pos.x-t.pos.x,i=this.player.pos.z-t.pos.z,n=Math.abs(this.player.pos.y-t.pos.y);if(Math.hypot(e,i)<t.radius&&n<3.5){this.objective=null,this.marker.visible=!1,this.ui.setObjectiveSub("✓ "+Q("ui.done")),this.audio.petal();const r=t.resolve;window.setTimeout(r,220)}}animateMarker(t){if(!this.marker.visible)return;const e=performance.now()*.001;this.marker.children[0].rotation.z=e*.6;const i=this.marker.getObjectByName("gem");i.rotation.y=e*1.4,i.position.y=1.9+Math.sin(e*2)*.12;const n=1+Math.sin(e*2.4)*.06;this.marker.children[0].scale.setScalar(n),this.marker.children[2].rotation.y=e*.4}updateNotesVisual(t){const e=performance.now()*.001;for(const i of this.noteMeshes)i.mesh.visible&&(i.mesh.rotation.y=e*.7,i.mesh.position.y=(i.mesh.userData.baseY??(i.mesh.userData.baseY=i.mesh.position.y))+Math.sin(e*1.5+i.mesh.position.x)*.08)}onResize(){this.renderer.setSize(window.innerWidth,window.innerHeight),this.rig.resize(window.innerWidth/window.innerHeight),this.rig.camera.updateProjectionMatrix()}}const N0={chips:{ru:"Чипс",en:"Chips"},mimi:{ru:"Мими",en:"Mimi"},van:{ru:"Ван",en:"Van"},noah:{ru:"Ноа",en:"Noah"},dawn:{ru:"Дон",en:"Dawn"}},bl={kai:{skin:"#f0c9a4",hair:"#2b2330",hairStyle:"short",top:"#31507a",bottom:"#2b3346",shoes:"#eee9e1",accent:"#e9e4da",accessory:"camera",height:1.74},chips:{skin:"#8b5a3c",hair:"#1f1a1c",hairStyle:"long",top:"#f4f6f8",bottom:"#22405f",shoes:"#f6f6f6",accent:"#38d6c2",height:1.87,build:1.05,hairHighlight:"#2b2426"},mimi:{skin:"#f6d6b6",hair:"#c96d8c",hairStyle:"bob",top:"#ffb3c8",bottom:"#3a3f55",shoes:"#2c2c34",accent:"#ffe6ee",skirt:!0,accessory:"camera",height:1.62},van:{skin:"#eccfae",hair:"#d9c9a0",hairStyle:"spiky",top:"#3b4a63",bottom:"#22293a",shoes:"#d8d8dc",accent:"#8fa3bd",height:1.9,build:1.04},noah:{skin:"#e6b98c",hair:"#5a3a22",hairStyle:"short",top:"#4b7f5a",bottom:"#2e3648",shoes:"#e2ded4",accent:"#cfe8d4",height:1.78},dawn:{skin:"#c98d63",hair:"#2f2a33",hairStyle:"wavy",top:"#e8c96a",bottom:"#4a3f55",shoes:"#f0ece0",accent:"#fff0bf",skirt:!0,height:1.66,accessory:"headphones"}};function U0(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}function wl(s){const t=document.getElementById("boot");t&&(t.innerHTML=`<div class="boot-inner"><div class="boot-logo"><span class="b1">REBOUND</span><span class="b2">of the heart</span></div>
    <div class="boot-status" style="margin-top:18px;font-size:13px;line-height:1.6;color:#ffb3c8">${s}</div></div>`)}function F0(){document.addEventListener("gesturestart",s=>s.preventDefault()),document.addEventListener("dblclick",s=>s.preventDefault(),{passive:!1}),document.addEventListener("contextmenu",s=>{const t=s.target;t.tagName!=="INPUT"&&t.tagName!=="TEXTAREA"&&s.preventDefault()})}async function O0(){if("serviceWorker"in navigator&&!(location.protocol!=="https:"&&location.hostname!=="localhost"&&location.hostname!=="127.0.0.1"))try{await navigator.serviceWorker.register("./sw.js",{scope:"./"})}catch{}}async function k0(){if(F0(),O0(),!U0()){wl(Q("ui.error_webgl"));return}try{const s=new D0;window.__game=s;const t=()=>{s.audio.init(),window.removeEventListener("pointerdown",t),window.removeEventListener("keydown",t)};window.addEventListener("pointerdown",t),window.addEventListener("keydown",t),await s.boot(),document.documentElement.lang=bc()}catch(s){console.error(s),wl("Не удалось запустить игру. Обнови страницу. / Failed to start. Please reload.")}}k0();
