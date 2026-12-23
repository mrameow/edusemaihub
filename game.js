(()=>{var RA=Object.defineProperty;var CA=(n,t)=>{for(var e in t)RA(n,e,{get:t[e],enumerable:!0})};var Ep=0,Ru=1,Tp=2;var Xi=1,Rp=2,$r=3,ms=0,Ve=1,nn=2,tr=0,ta=1,Cu=2,Pu=3,Iu=4,Cp=5;var er=100,Pp=101,Ip=102,Lp=103,Dp=104,Bp=200,Np=201,Fp=202,Up=203,Lu=204,Du=205,Op=206,kp=207,Hp=208,zp=209,Gp=210,Vp=211,Wp=212,Xp=213,Yp=214,Dl=0,Bl=1,Nl=2,Or=3,Fl=4,Ul=5,Ol=6,kl=7,Bu=0,Zp=1,qp=2,Mi=0,Nu=1,Fu=2,Uu=3,Ou=4,ku=5,Hu=6,zu=7;var Gu=300,Yi=301,As=302,Ao=303,go=304,os=1e3,Zn=1001,Hl=1002,Te=1003,mc=1004;var Vu=1005;var on=1006,Jp=1007;var nr=1008;var Cn=1009,Wu=1010,Xu=1011,ea=1012,Ac=1013,ci=1014,wn=1015,hi=1016,gc=1017,xc=1018,ir=1020,Yu=35902,Zu=35899,qu=1021,Ju=1022,ui=1023,yi=1026,Si=1027,gs=1028,vc=1029,xs=1030,yc=1031;var bc=1033,xo=33776,vo=33777,yo=33778,bo=33779,Mc=35840,Sc=35841,wc=35842,_c=35843,Ec=36196,Tc=37492,Rc=37496,Cc=37488,Pc=37489,Mo=37490,Ic=37491,Lc=37808,Dc=37809,Bc=37810,Nc=37811,Fc=37812,Uc=37813,Oc=37814,kc=37815,Hc=37816,zc=37817,Gc=37818,Vc=37819,Wc=37820,Xc=37821,Yc=36492,Zc=36494,qc=36495,Jc=36283,Qc=36284,So=36285,jc=36286;var Ha=2300,zl=2301,Il=2302,gu=2303,xu=2400,vu=2401,yu=2402;var Qp=3200;var Kc=0,jp=1,Zi="",Ue="srgb",za="srgb-linear",Ga="linear",Me="srgb";var Ll=7680;var Kp=519,$p=512,t0=513,e0=514,Qu=515,n0=516,i0=517,ju=518,Ku=519,$u=35044;var td="300 es",qn=2e3,kr=2001;function PA(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var IA={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(IA.Float16Array=Float16Array);function LA(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Va(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function s0(){let n=Va("canvas");return n.style.display="block",n}var zf={},Hr=null;function Wa(...n){let t="THREE."+n.shift();Hr?Hr("log",t,...n):console.log(t,...n)}function r0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Jt(...n){n=r0(n);let t="THREE."+n.shift();if(Hr)Hr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Xt(...n){n=r0(n);let t="THREE."+n.shift();if(Hr)Hr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function xi(...n){let t=n.join(" ");t in zf||(zf[t]=!0,Jt(...n))}function a0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var o0={[Dl]:Dl,[Nl]:Ol,[Fl]:Fl,[Or]:Ul,[Bl]:Bl,[Ol]:Nl,[kl]:kl,[Ul]:Or},bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vh=Math.PI/180,Gl=180/Math.PI;function vs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function ue(n,t,e){return Math.max(t,Math.min(e,n))}function DA(n,t){return(n%t+t)%t}function Wh(n,t,e){return(1-e)*n+e*t}function $c(n){return Math.pow(2,Math.floor(Math.log2(n)))}function th(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function l0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function c0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ad=class ad{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ad.prototype.isVector2=!0;var at=ad,qe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==m){let p=l*d+c*f+h*m+u*x;p<0&&(d=-d,f=-f,m=-m,x=-x,p=-p);let A=1-o;if(p<.9995){let v=Math.acos(p),w=Math.sin(v);A=Math.sin(A*v)/w,o=Math.sin(o*v)/w,l=l*A+d*o,c=c*A+f*o,h=h*A+m*o,u=u*A+x*o}else{l=l*A+d*o,c=c*A+f*o,h=h*A+m*o,u=u*A+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},od=class od{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Xh.copy(this).projectOnVector(t),this.sub(Xh)}reflect(t){return this.sub(Xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};od.prototype.isVector3=!0;var I=od,Xh=new I,Gf=new qe,ld=class ld{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],x=s[0],p=s[3],A=s[6],v=s[1],w=s[4],y=s[7],T=s[2],_=s[5],g=s[8];return r[0]=a*x+o*v+l*T,r[3]=a*p+o*w+l*_,r[6]=a*A+o*y+l*g,r[1]=c*x+h*v+u*T,r[4]=c*p+h*w+u*_,r[7]=c*A+h*y+u*g,r[2]=d*x+f*v+m*T,r[5]=d*p+f*w+m*_,r[8]=d*A+f*y+m*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yh.makeScale(t,e)),this}rotate(t){return xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yh.makeRotation(-t)),this}translate(t,e){return xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ld.prototype.isMatrix3=!0;var Kt=ld,Yh=new Kt,Vf=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wf=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function BA(){let n={enabled:!0,workingColorSpace:za,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Me&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?Ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[za]:{primaries:t,whitePoint:i,transfer:Ga,toXYZ:Vf,fromXYZ:Wf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:Vf,fromXYZ:Wf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),n}var me=BA();function Oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var vr,Vl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{vr===void 0&&(vr=Va("canvas")),vr.width=t.width,vr.height=t.height;let s=vr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=vr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Va("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Oi(e[i]/255)*255):e[i]=Oi(e[i]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},NA=0,zr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:NA++}),this.uuid=vs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zh(s[a].image)):r.push(Zh(s[a]))}else r=Zh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Zh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var FA=0,qh=new I,Je=class n extends bi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Zn,s=Zn,r=on,a=nr,o=ui,l=Cn,c=n.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:FA++}),this.uuid=vs(),this.name="",this.source=new zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qh).x}get height(){return this.source.getSize(qh).y}get depth(){return this.source.getSize(qh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case os:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case Hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case os:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case Hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=Gu;Je.DEFAULT_ANISOTROPY=1;var cd=class cd{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],p=l[6],A=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+A-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,y=(f+1)/2,T=(A+1)/2,_=(h+d)/4,g=(u+x)/4,S=(m+p)/4;return w>y&&w>T?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=_/i,r=g/i):y>T?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=_/s,r=S/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=g/r,s=S/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+A-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};cd.prototype.isVector4=!0;var Re=cd,Wl=class extends bi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Je({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends Wl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Xa=class extends Je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xl=class extends Je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pc=class pc{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,m,x,p)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,m,x,p){let A=this.elements;return A[0]=t,A[4]=e,A[8]=i,A[12]=s,A[1]=r,A[5]=a,A[9]=o,A[13]=l,A[2]=c,A[6]=h,A[10]=u,A[14]=d,A[3]=f,A[7]=m,A[11]=x,A[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/yr.setFromMatrixColumn(t,0).length(),r=1/yr.setFromMatrixColumn(t,1).length(),a=1/yr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d+x*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(UA,t,OA)}lookAt(t,e,i){let s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),is.crossVectors(i,Bn),is.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),is.crossVectors(i,Bn)),is.normalize(),tl.crossVectors(Bn,is),s[0]=is.x,s[4]=tl.x,s[8]=Bn.x,s[1]=is.y,s[5]=tl.y,s[9]=Bn.y,s[2]=is.z,s[6]=tl.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],x=i[6],p=i[10],A=i[14],v=i[3],w=i[7],y=i[11],T=i[15],_=s[0],g=s[4],S=s[8],C=s[12],E=s[1],D=s[5],U=s[9],B=s[13],G=s[2],W=s[6],O=s[10],F=s[14],V=s[3],H=s[7],Q=s[11],st=s[15];return r[0]=a*_+o*E+l*G+c*V,r[4]=a*g+o*D+l*W+c*H,r[8]=a*S+o*U+l*O+c*Q,r[12]=a*C+o*B+l*F+c*st,r[1]=h*_+u*E+d*G+f*V,r[5]=h*g+u*D+d*W+f*H,r[9]=h*S+u*U+d*O+f*Q,r[13]=h*C+u*B+d*F+f*st,r[2]=m*_+x*E+p*G+A*V,r[6]=m*g+x*D+p*W+A*H,r[10]=m*S+x*U+p*O+A*Q,r[14]=m*C+x*B+p*F+A*st,r[3]=v*_+w*E+y*G+T*V,r[7]=v*g+w*D+y*W+T*H,r[11]=v*S+w*U+y*O+T*Q,r[15]=v*C+w*B+y*F+T*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],p=t[11],A=t[15],v=l*f-c*d,w=o*f-c*u,y=o*d-l*u,T=a*f-c*h,_=a*d-l*h,g=a*u-o*h;return e*(x*v-p*w+A*y)-i*(m*v-p*T+A*_)+s*(m*w-x*T+A*g)-r*(m*y-x*_+p*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],p=t[14],A=t[15],v=e*o-i*a,w=e*l-s*a,y=e*c-r*a,T=i*l-s*o,_=i*c-r*o,g=s*c-r*l,S=h*x-u*m,C=h*p-d*m,E=h*A-f*m,D=u*p-d*x,U=u*A-f*x,B=d*A-f*p,G=v*B-w*U+y*D+T*E-_*C+g*S;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/G;return t[0]=(o*B-l*U+c*D)*W,t[1]=(s*U-i*B-r*D)*W,t[2]=(x*g-p*_+A*T)*W,t[3]=(d*_-u*g-f*T)*W,t[4]=(l*E-a*B-c*C)*W,t[5]=(e*B-s*E+r*C)*W,t[6]=(p*y-m*g-A*w)*W,t[7]=(h*g-d*y+f*w)*W,t[8]=(a*U-o*E+c*S)*W,t[9]=(i*E-e*U-r*S)*W,t[10]=(m*_-x*y+A*v)*W,t[11]=(u*y-h*_-f*v)*W,t[12]=(o*C-a*D-l*S)*W,t[13]=(e*D-i*C+s*S)*W,t[14]=(x*w-m*T-p*v)*W,t[15]=(h*T-u*w+d*v)*W,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,x=a*h,p=a*u,A=o*u,v=l*c,w=l*h,y=l*u,T=i.x,_=i.y,g=i.z;return s[0]=(1-(x+A))*T,s[1]=(f+y)*T,s[2]=(m-w)*T,s[3]=0,s[4]=(f-y)*_,s[5]=(1-(d+A))*_,s[6]=(p+v)*_,s[7]=0,s[8]=(m+w)*g,s[9]=(p-v)*g,s[10]=(1-(d+x))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=yr.set(s[0],s[1],s[2]).length(),o=yr.set(s[4],s[5],s[6]).length(),l=yr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ii.copy(this);let c=1/a,h=1/o,u=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,e.setFromRotationMatrix(ii),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=qn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===qn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===kr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=qn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===qn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===kr)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};pc.prototype.isMatrix4=!0;var oe=pc,yr=new I,ii=new oe,UA=new I(0,0,0),OA=new I(1,1,1),is=new I,tl=new I,Bn=new I,Xf=new oe,Yf=new qe,Rn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Xf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yf.setFromEuler(this),this.setFromQuaternion(Yf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kA=0,Zf=new I,br=new qe,Di=new oe,el=new I,Ra=new I,HA=new I,zA=new qe,qf=new I(1,0,0),Jf=new I(0,1,0),Qf=new I(0,0,1),jf={type:"added"},GA={type:"removed"},Mr={type:"childadded",child:null},Jh={type:"childremoved",child:null},Qh=!0,jh=!0,ln=class n extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kA++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new I,e=new Rn,i=new qe,s=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Kt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Qh,this.matrixWorldAutoUpdate=jh,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.multiply(br),this}rotateOnWorldAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.premultiply(br),this}rotateX(t){return this.rotateOnAxis(qf,t)}rotateY(t){return this.rotateOnAxis(Jf,t)}rotateZ(t){return this.rotateOnAxis(Qf,t)}translateOnAxis(t,e){return Zf.copy(t).applyQuaternion(this.quaternion),this.position.add(Zf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qf,t)}translateY(t){return this.translateOnAxis(Jf,t)}translateZ(t){return this.translateOnAxis(Qf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?el.copy(t):el.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Ra,el,this.up):Di.lookAt(el,Ra,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),br.setFromRotationMatrix(Di),this.quaternion.premultiply(br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jf),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(GA),Jh.child=t,this.dispatchEvent(Jh),Jh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jf),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,t,HA),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,zA,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jh=t}};ln.DEFAULT_UP=new I(0,1,0);var Ie=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},VA={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),A=this._getHandJoint(c,x);p!==null&&(A.matrix.fromArray(p.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,A.jointRadius=p.radius),A.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(VA)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ie;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},h0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},ks={h:0,s:0,l:0};function Kh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Nt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=i,me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=me.workingColorSpace){if(t=DA(t,1),e=ue(e,0,1),i=ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Kh(a,r,t+1/3),this.g=Kh(a,r,t),this.b=Kh(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=Ue){function i(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let i=h0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=Ur(t.r),this.g=Ur(t.g),this.b=Ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return me.workingToColorSpace(mn.copy(this),t),Math.round(ue(mn.r*255,0,255))*65536+Math.round(ue(mn.g*255,0,255))*256+Math.round(ue(mn.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(mn.copy(this),e);let i=mn.r,s=mn.g,r=mn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=Ue){me.workingToColorSpace(mn.copy(this),t);let e=mn.r,i=mn.g,s=mn.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(ks),si.s===0&&(si.h=ks.h),ks.s===0&&(ks.h=si.h);let i=Wh(si.h,ks.h,e),s=Wh(si.s,ks.s,e),r=Wh(si.l,ks.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Nt;Nt.NAMES=h0;var Ws=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Nt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xs=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ri=new I,Bi=new I,$h=new I,Ni=new I,Sr=new I,wr=new I,Kf=new I,tu=new I,eu=new I,nu=new I,iu=new Re,su=new Re,ru=new Re,Wr=class n{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ri.subVectors(t,e),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ri.subVectors(s,e),Bi.subVectors(i,e),$h.subVectors(t,e);let a=ri.dot(ri),o=ri.dot(Bi),l=ri.dot($h),c=Bi.dot(Bi),h=Bi.dot($h),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(a,Ni.y),l.addScaledVector(o,Ni.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return iu.setScalar(0),su.setScalar(0),ru.setScalar(0),iu.fromBufferAttribute(t,e),su.fromBufferAttribute(t,i),ru.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(iu,r.x),a.addScaledVector(su,r.y),a.addScaledVector(ru,r.z),a}static isFrontFacing(t,e,i,s){return ri.subVectors(i,e),Bi.subVectors(t,e),ri.cross(Bi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ri.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Sr.subVectors(s,i),wr.subVectors(r,i),tu.subVectors(t,i);let l=Sr.dot(tu),c=wr.dot(tu);if(l<=0&&c<=0)return e.copy(i);eu.subVectors(t,s);let h=Sr.dot(eu),u=wr.dot(eu);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Sr,a);nu.subVectors(t,r);let f=Sr.dot(nu),m=wr.dot(nu);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(wr,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return Kf.subVectors(r,s),o=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Kf,o);let A=1/(p+x+d);return a=x*A,o=d*A,e.copy(i).addScaledVector(Sr,a).addScaledVector(wr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),nl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),nl.copy(i.boundingBox)),nl.applyMatrix4(t.matrixWorld),this.union(nl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ca),il.subVectors(this.max,Ca),_r.subVectors(t.a,Ca),Er.subVectors(t.b,Ca),Tr.subVectors(t.c,Ca),!au(WA,_r,Er,Tr,il)))return!1;ss.subVectors(Er,_r),rs.subVectors(Tr,Er),Hs.subVectors(_r,Tr);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Hs.z,Hs.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Hs.z,0,-Hs.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Hs.y,Hs.x,0];return au(e,_r,Er,Tr,il)?(sl.crossVectors(ss,rs),e=[sl.x,sl.y,sl.z],au(e,_r,Er,Tr,il)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fi=[new I,new I,new I,new I,new I,new I,new I,new I],ai=new I,nl=new Jn,_r=new I,Er=new I,Tr=new I,ss=new I,rs=new I,Hs=new I,Ca=new I,il=new I,sl=new I,zs=new I,WA=[1,0,0,0,1,0,0,0,1];function au(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){zs.fromArray(n,r);let o=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),l=t.dot(zs),c=e.dot(zs),h=i.dot(zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ye=new I,rl=new at,XA=0,Ze=class extends bi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:XA++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=$u,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=t!==void 0?th(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)rl.fromBufferAttribute(this,e),rl.applyMatrix3(t),this.setXY(e,rl.x,rl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):l0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):c0(t,this.array)}};var Xr=class extends Ze{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Yr=class extends Ze{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Zt=class extends Ze{constructor(t,e,i){super(new Float32Array(t),e,i)}},YA=new Jn,Pa=new I,ou=new I,ls=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):YA.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pa.subVectors(t,this.center);let e=Pa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Pa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ou.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pa.copy(t.center).add(ou)),this.expandByPoint(Pa.copy(t.center).sub(ou))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ZA=0,Yn=new oe,lu=new ln,Rr=new I,Nn=new Jn,Ia=new Jn,Ai=new I,al=new I,ol=new I,Be=class n extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ZA++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(PA(t)?Yr:Xr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,i){return Yn.makeTranslation(t,e,i),this.applyMatrix4(Yn),this}scale(t,e,i){return Yn.makeScale(t,e,i),this.applyMatrix4(Yn),this}lookAt(t){return lu.lookAt(t),lu.updateMatrix(),this.applyMatrix4(lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(al.addVectors(this.boundingBox.min,Nn.min),ol.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(al),this.boundingBox.expandByPoint(ol)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ia.setFromBufferAttribute(o),this.morphTargetsRelative?(al.addVectors(Nn.min,Ia.min),ol.addVectors(Nn.max,Ia.max),Nn.expandByPoint(al),Nn.expandByPoint(ol)):(Nn.expandByPoint(Ia.min),Nn.expandByPoint(Ia.max))}Nn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ai.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ai));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ai.fromBufferAttribute(o,c),l&&(Rr.fromBufferAttribute(t,c),Ai.add(Rr)),s=Math.max(s,i.distanceToSquared(Ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ze(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new I,l[C]=new I;let h=new I,u=new I,d=new I,f=new at,m=new at,x=new at,p=new I,A=new I;function v(C,E,D){c[C]=c[E]=c[D]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,D),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,E),x.fromBufferAttribute(r,D),u.sub(h),d.sub(h),m.sub(f),x.sub(f);let U=1/(m.x*x.y-x.x*m.y);isFinite(U)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(U),A.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(U),o[C].add(p),o[E].add(p),o[D].add(p),l[C].add(A),l[E].add(A),l[D].add(A))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let C=0,E=w.length;C<E;++C){let D=w[C],U=D.start,B=D.count;for(let G=U,W=Math.min(t.count,U+B);G<W;G+=3)v(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let y=new I,T=new I,_=new I,g=new I;function S(C){_.fromBufferAttribute(s,C),g.copy(_);let E=o[C];y.copy(E),y.sub(_.multiplyScalar(_.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(g.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(g,y).normalize()),T.crossVectors(g,E);let U=T.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,U)}for(let C=0,E=i.count;C<E;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ai.fromBufferAttribute(t,e),Ai.normalize(),t.setXYZ(e,Ai.x,Ai.y,Ai.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let A=0;A<h;A++)d[m++]=c[f++]}return new Ze(d,h,u)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ya=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$u,this.updateRanges=[],this.version=0,this.uuid=vs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=$f(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=$f(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function $f(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=vs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var bn=new I,Zr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?th(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Wa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Wa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):l0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):c0(t,this.data.array)}},cu=new I,qA=new I,JA=new Kt,oi=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=cu.subVectors(i,e).cross(qA.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(cu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||JA.getNormalMatrix(t),s=this.coplanarPoint(cu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},QA=0,ki=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:QA++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=ta,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lu,this.blendDst=Du,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ll,this.stencilZFail=Ll,this.stencilZPass=Ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new oi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new at().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},qr=class extends ki{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cr,La=new I,Pr=new I,Ir=new I,Lr=new at,Da=new at,u0=new oe,ll=new I,Ba=new I,cl=new I,tp=new at,hu=new at,ep=new at,Za=class extends ln{constructor(t=new qr){if(super(),this.isSprite=!0,this.type="Sprite",Cr===void 0){Cr=new Be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ya(e,5);Cr.setIndex([0,1,2,0,2,3]),Cr.setAttribute("position",new Zr(i,3,0,!1)),Cr.setAttribute("uv",new Zr(i,2,3,!1))}this.geometry=Cr,this.material=t,this.center=new at(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Xt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pr.setFromMatrixScale(this.matrixWorld),u0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ir.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pr.multiplyScalar(-Ir.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;hl(ll.set(-.5,-.5,0),Ir,a,Pr,s,r),hl(Ba.set(.5,-.5,0),Ir,a,Pr,s,r),hl(cl.set(.5,.5,0),Ir,a,Pr,s,r),tp.set(0,0),hu.set(1,0),ep.set(1,1);let o=t.ray.intersectTriangle(ll,Ba,cl,!1,La);if(o===null&&(hl(Ba.set(-.5,.5,0),Ir,a,Pr,s,r),hu.set(0,1),o=t.ray.intersectTriangle(ll,cl,Ba,!1,La),o===null))return;let l=t.ray.origin.distanceTo(La);l<t.near||l>t.far||e.push({distance:l,point:La.clone(),uv:Wr.getInterpolation(La,ll,Ba,cl,tp,hu,ep,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function hl(n,t,e,i,s,r){Lr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Da.x=r*Lr.x-s*Lr.y,Da.y=s*Lr.x+r*Lr.y):Da.copy(Lr),n.copy(t),n.x+=Da.x,n.y+=Da.y,n.applyMatrix4(u0)}var Ui=new I,uu=new I,ul=new I,dl=new I,qa=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){uu.copy(t).add(e).multiplyScalar(.5),ul.copy(e).sub(t).normalize(),dl.copy(this.origin).sub(uu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ul),o=dl.dot(this.direction),l=-dl.dot(ul),c=dl.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(uu).addScaledVector(ul,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ui.subVectors(t.center,this.origin);let i=Ui.dot(this.direction),s=Ui.dot(Ui)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,m=e.x-a.x,x=e.y-a.y,p=e.z-a.z,A=i.x-a.x,v=i.y-a.y,w=i.z-a.z,y=Math.abs(l),T=Math.abs(c),_=Math.abs(h),g,S,C,E,D,U,B,G,W,O,F,V;if(y>=T&&y>=_?(C=l,U=u,W=m,V=A,l>=0?(g=c,S=h,E=d,D=f,B=x,G=p,O=v,F=w):(g=h,S=c,E=f,D=d,B=p,G=x,O=w,F=v)):T>=_?(C=c,U=d,W=x,V=v,c>=0?(g=h,S=l,E=f,D=u,B=p,G=m,O=w,F=A):(g=l,S=h,E=u,D=f,B=m,G=p,O=A,F=w)):(C=h,U=f,W=p,V=w,h>=0?(g=l,S=c,E=u,D=d,B=m,G=x,O=A,F=v):(g=c,S=l,E=d,D=u,B=x,G=m,O=v,F=A)),C===0)return null;let H=g/C,Q=S/C,st=1/C,pt=E-H*U,et=D-Q*U,q=B-H*W,k=G-Q*W,tt=O-H*V,j=F-Q*V,z=tt*k-j*q,ut=pt*j-et*tt,Ht=q*et-k*pt;if(s){if(z<0||ut<0||Ht<0)return null}else if((z<0||ut<0||Ht<0)&&(z>0||ut>0||Ht>0))return null;let wt=z+ut+Ht;if(wt===0)return null;let Ft=st*(z*U+ut*W+Ht*V);return(wt>0?Ft<0:Ft>0)?null:this.at(Ft/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},np=new oe,Gs=new qa,fl=new ls,ip=new I,pl=new I,ml=new I,Al=new I,sp=new I,rp=new I,ap=new I,gl=new at,xl=new at,vl=new at,du=new Re,yl=new Re,op=new I,bl=new I,se=class extends ln{constructor(t=new Be,e=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){yl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(du.fromBufferAttribute(a[c],e),o?yl.addScaledVector(du,u):yl.addScaledVector(du.sub(i),u))}i.add(yl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fl.copy(i.boundingSphere),fl.applyMatrix4(r),Gs.copy(t.ray).recast(t.near),!(fl.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(fl,ip)===null||Gs.origin.distanceToSquared(ip)>(t.far-t.near)**2))&&(np.copy(r).invert(),Gs.copy(t.ray).applyMatrix4(np),!(i.boundingBox!==null&&Gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Gs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],A=a[p.materialIndex],v=Math.max(p.start,f.start),w=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,T=w;y<T;y+=3){let _=o.getX(y),g=o.getX(y+1),S=o.getX(y+2);s=Ml(this,A,t,i,c,h,u,_,g,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=m,A=x;p<A;p+=3){let v=o.getX(p),w=o.getX(p+1),y=o.getX(p+2);s=Ml(this,a,t,i,c,h,u,v,w,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],A=a[p.materialIndex],v=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,T=w;y<T;y+=3){let _=y,g=y+1,S=y+2;s=Ml(this,A,t,i,c,h,u,_,g,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,A=x;p<A;p+=3){let v=p,w=p+1,y=p+2;s=Ml(this,a,t,i,c,h,u,v,w,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function jA(n,t,e,i,s,r,a,o){let l;if(t.side===Ve?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ms,o),l===null)return null;bl.copy(o),bl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(bl);return c<e.near||c>e.far?null:{distance:c,point:bl.clone(),object:n}}function Ml(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,pl),n.getVertexAttribute("position",l,ml),n.getVertexAttribute("position",c,Al);let h=jA(n,t,e,i,pl,ml,Al,op);if(h){let u=new I;Wr.getBarycoord(op,pl,ml,Al,u),s&&(n.getVertexAttribute("uv",o,gl),n.getVertexAttribute("uv",l,xl),n.getVertexAttribute("uv",c,vl),h.uv=new at().addScaledVector(gl,u.x).addScaledVector(xl,u.y).addScaledVector(vl,u.z)),r&&(n.getVertexAttribute("uv1",o,gl),n.getVertexAttribute("uv1",l,xl),n.getVertexAttribute("uv1",c,vl),h.uv1=new at().addScaledVector(gl,u.x).addScaledVector(xl,u.y).addScaledVector(vl,u.z)),a&&(n.getVertexAttribute("normal",o,sp),n.getVertexAttribute("normal",l,rp),n.getVertexAttribute("normal",c,ap),h.normal=new I().addScaledVector(sp,u.x).addScaledVector(rp,u.y).addScaledVector(ap,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};Wr.getNormal(pl,ml,Al,d.normal),h.face=d,h.barycoord=u}return h}var Hi=class extends Je{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Te,h=Te,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jr=class extends Ze{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Dr=new oe,lp=new oe,Sl=[],cp=new Jn,KA=new oe,Na=new se,Fa=new ls,Ja=class extends se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Jr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,KA)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Dr),cp.copy(t.boundingBox).applyMatrix4(Dr),this.boundingBox.union(cp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ls),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Dr),Fa.copy(t.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(Fa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Na.geometry=this.geometry,Na.material=this.material,Na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fa.copy(this.boundingSphere),Fa.applyMatrix4(i),t.ray.intersectsSphere(Fa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),lp.multiplyMatrices(i,Dr),Na.matrixWorld=lp,Na.raycast(t,Sl);for(let a=0,o=Sl.length;a<o;a++){let l=Sl[a];l.instanceId=r,l.object=this,e.push(l)}Sl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hi(new Float32Array(s*this.count),s,this.count,gs,wn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Vs=new ls,$A=new at(.5,.5),wl=new I,cs=class{constructor(t=new oi,e=new oi,i=new oi,s=new oi,r=new oi,a=new oi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],p=r[10],A=r[11],v=r[12],w=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,A-m,T-v).normalize(),s[1].setComponents(c+a,f+h,A+m,T+v).normalize(),s[2].setComponents(c+o,f+u,A+x,T+w).normalize(),s[3].setComponents(c-o,f-u,A-x,T-w).normalize(),i)s[4].setComponents(l,d,p,y).normalize(),s[5].setComponents(c-l,f-d,A-p,T-y).normalize();else if(s[4].setComponents(c-l,f-d,A-p,T-y).normalize(),e===qn)s[5].setComponents(c+l,f+d,A+p,T+y).normalize();else if(e===kr)s[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){Vs.center.set(0,0,0);let e=$A.distanceTo(t.center);return Vs.radius=.7071067811865476+e,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(wl.x=s.normal.x>0?t.max.x:t.min.x,wl.y=s.normal.y>0?t.max.y:t.min.y,wl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hp=new oe,Yl=class n{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];hp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new cs),i[s].setFromProjectionMatrix(hp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new cs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Qa=class extends Je{constructor(t,e,i,s,r=on,a=on,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var ja=class extends Je{constructor(t=[],e=Yi,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ys=class extends Je{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends Je{constructor(t,e,i=ci,s,r,a,o=Te,l=Te,c,h=yi,u=1){if(h!==yi&&h!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ka=class extends zi{constructor(t,e=ci,i=Yi,s,r,a=Te,o=Te,l,c=yi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$a=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Un=class n extends Be{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function m(x,p,A,v,w,y,T,_,g,S,C){let E=y/g,D=T/S,U=y/2,B=T/2,G=_/2,W=g+1,O=S+1,F=0,V=0,H=new I;for(let Q=0;Q<O;Q++){let st=Q*D-B;for(let pt=0;pt<W;pt++){let et=pt*E-U;H[x]=et*v,H[p]=st*w,H[A]=G,c.push(H.x,H.y,H.z),H[x]=0,H[p]=0,H[A]=_>0?1:-1,h.push(H.x,H.y,H.z),u.push(pt/g),u.push(1-Q/S),F+=1}}for(let Q=0;Q<S;Q++)for(let st=0;st<g;st++){let pt=d+st+W*Q,et=d+st+W*(Q+1),q=d+(st+1)+W*(Q+1),k=d+(st+1)+W*Q;l.push(pt,et,k),l.push(et,q,k),V+=6}o.addGroup(f,V,C),f+=V,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Zs=class n extends Be{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,m=i*2+r,x=s+1,p=new I,A=new I;for(let v=0;v<=m;v++){let w=0,y=0,T=0,_=0;if(v<=i){let C=v/i,E=C*Math.PI/2;y=-h-t*Math.cos(E),T=t*Math.sin(E),_=-t*Math.cos(E),w=C*u}else if(v<=i+r){let C=(v-i)/r;y=-h+C*e,T=t,_=0,w=u+C*d}else{let C=(v-i-r)/i,E=C*Math.PI/2;y=h+t*Math.sin(E),T=t*Math.cos(E),_=t*Math.sin(E),w=u+d+C*u}let g=Math.max(0,Math.min(1,w/f)),S=0;v===0?S=-.5/s:v===m&&(S=.5/s);for(let C=0;C<=s;C++){let E=C/s,D=E*Math.PI*2,U=Math.sin(D),B=Math.cos(D);A.x=-T*B,A.y=y,A.z=T*U,o.push(A.x,A.y,A.z),p.set(-T*B,_,T*U),p.normalize(),l.push(p.x,p.y,p.z),c.push(E+S,g)}if(v>0){let C=(v-1)*x;for(let E=0;E<s;E++){let D=C+E,U=C+E+1,B=v*x+E,G=v*x+E+1;a.push(D,U,B),a.push(U,G,B)}}}this.setIndex(a),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},to=class n extends Be{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new at;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(o,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hs=class n extends Be{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],p=i/2,A=0;v(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(f,2));function v(){let y=new I,T=new I,_=0,g=(e-t)/i;for(let S=0;S<=r;S++){let C=[],E=S/r,D=E*(e-t)+t;for(let U=0;U<=s;U++){let B=U/s,G=B*l+o,W=Math.sin(G),O=Math.cos(G);T.x=D*W,T.y=-E*i+p,T.z=D*O,u.push(T.x,T.y,T.z),y.set(W,g,O).normalize(),d.push(y.x,y.y,y.z),f.push(B,1-E),C.push(m++)}x.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let E=x[C][S],D=x[C+1][S],U=x[C+1][S+1],B=x[C][S+1];(t>0||C!==0)&&(h.push(E,D,B),_+=3),(e>0||C!==r-1)&&(h.push(D,U,B),_+=3)}c.addGroup(A,_,0),A+=_}function w(y){let T=m,_=new at,g=new I,S=0,C=y===!0?t:e,E=y===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,p*E,0),d.push(0,E,0),f.push(.5,.5),m++;let D=m;for(let U=0;U<=s;U++){let G=U/s*l+o,W=Math.cos(G),O=Math.sin(G);g.x=C*O,g.y=p*E,g.z=C*W,u.push(g.x,g.y,g.z),d.push(0,E,0),_.x=W*.5+.5,_.y=O*.5*E+.5,f.push(_.x,_.y),m++}for(let U=0;U<s;U++){let B=T+U,G=D+U;y===!0?h.push(G,G+1,B):h.push(G+1,G,B),S+=3}c.addGroup(A,S,y===!0?1:2),A+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qs=class n extends hs{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zl=class n extends Be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let w=new I,y=new I,T=new I;for(let _=0;_<e.length;_+=3)f(e[_+0],w),f(e[_+1],y),f(e[_+2],T),l(w,y,T,v)}function l(v,w,y,T){let _=T+1,g=[];for(let S=0;S<=_;S++){g[S]=[];let C=v.clone().lerp(y,S/_),E=w.clone().lerp(y,S/_),D=_-S;for(let U=0;U<=D;U++)U===0&&S===_?g[S][U]=C:g[S][U]=C.clone().lerp(E,U/D)}for(let S=0;S<_;S++)for(let C=0;C<2*(_-S)-1;C++){let E=Math.floor(C/2);C%2===0?(d(g[S][E+1]),d(g[S+1][E]),d(g[S][E])):(d(g[S][E+1]),d(g[S+1][E+1]),d(g[S+1][E]))}}function c(v){let w=new I;for(let y=0;y<r.length;y+=3)w.x=r[y+0],w.y=r[y+1],w.z=r[y+2],w.normalize().multiplyScalar(v),r[y+0]=w.x,r[y+1]=w.y,r[y+2]=w.z}function h(){let v=new I;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let y=p(v)/2/Math.PI+.5,T=A(v)/Math.PI+.5;a.push(y,1-T)}m(),u()}function u(){for(let v=0;v<a.length;v+=6){let w=a[v+0],y=a[v+2],T=a[v+4],_=Math.max(w,y,T),g=Math.min(w,y,T);_>.9&&g<.1&&(w<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,w){let y=v*3;w.x=t[y+0],w.y=t[y+1],w.z=t[y+2]}function m(){let v=new I,w=new I,y=new I,T=new I,_=new at,g=new at,S=new at;for(let C=0,E=0;C<r.length;C+=9,E+=6){v.set(r[C+0],r[C+1],r[C+2]),w.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),_.set(a[E+0],a[E+1]),g.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),T.copy(v).add(w).add(y).divideScalar(3);let D=p(T);x(_,E+0,v,D),x(g,E+2,w,D),x(S,E+4,y,D)}}function x(v,w,y,T){T<0&&v.x===1&&(a[w]=v.x-1),y.x===0&&y.z===0&&(a[w]=T/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function A(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new at:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new I,s=[],r=[],a=[],o=new I,l=new oe;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ue(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ue(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Qr=class extends On{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new at){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ql=class extends Qr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ed(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var up=new I,dp=new I,fu=new ed,pu=new ed,mu=new ed,li=class extends On{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new I){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(dp.subVectors(s[0],s[1]).add(s[0]),c=dp);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(up.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=up),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),fu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,p),pu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,p),mu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(fu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),pu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),mu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(fu.calc(l),pu.calc(l),mu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function fp(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function tg(n,t){let e=1-n;return e*e*t}function eg(n,t){return 2*(1-n)*n*t}function ng(n,t){return n*n*t}function Oa(n,t,e,i){return tg(n,t)+eg(n,e)+ng(n,i)}function ig(n,t){let e=1-n;return e*e*e*t}function sg(n,t){let e=1-n;return 3*e*e*n*t}function rg(n,t){return 3*(1-n)*n*n*t}function ag(n,t){return n*n*n*t}function ka(n,t,e,i,s){return ig(n,t)+sg(n,e)+rg(n,i)+ag(n,s)}var eo=class extends On{constructor(t=new at,e=new at,i=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new at){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ka(t,s.x,r.x,a.x,o.x),ka(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jl=class extends On{constructor(t=new I,e=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new I){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ka(t,s.x,r.x,a.x,o.x),ka(t,s.y,r.y,a.y,o.y),ka(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},no=class extends On{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ql=class extends On{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends On{constructor(t=new at,e=new at,i=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new at){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Oa(t,s.x,r.x,a.x),Oa(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends On{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Oa(t,s.x,r.x,a.x),Oa(t,s.y,r.y,a.y),Oa(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(fp(o,l.x,c.x,h.x,u.x),fp(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new at().fromArray(s))}return this}},jl=Object.freeze({__proto__:null,ArcCurve:ql,CatmullRomCurve3:li,CubicBezierCurve:eo,CubicBezierCurve3:Jl,EllipseCurve:Qr,LineCurve:no,LineCurve3:Ql,QuadraticBezierCurve:io,QuadraticBezierCurve3:so,SplineCurve:ro}),Kl=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new jl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ao=class extends Kl{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new no(this.currentPoint.clone(),new at(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new io(this.currentPoint.clone(),new at(t,e),new at(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new eo(this.currentPoint.clone(),new at(t,e),new at(i,s),new at(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ro(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Qr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},kn=class extends ao{constructor(t){super(t),this.uuid=vs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ao().fromJSON(s))}return this}};function og(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=d0(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=dg(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=n[d],m=n[d+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return oo(r,a,e,o,l,c,0),a}function d0(n,t,e,i,s){let r;if(s===Sg(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=pp(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=pp(a/i|0,n[a],n[a+1],r);return r&&jr(r,r.next)&&(co(r),r=r.next),r}function Js(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(jr(e,e.next)||Oe(e.prev,e,e.next)===0)){if(co(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function oo(n,t,e,i,s,r,a){if(!n)return;!a&&r&&gg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?cg(n,i,s,r):lg(n)){t.push(l.i,n.i,c.i),co(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=hg(Js(n),t),oo(n,t,e,i,s,r,2)):a===2&&ug(n,t,e,i,s,r):oo(Js(n),t,e,i,s,r,1);break}}}function lg(n){let t=n.prev,e=n,i=n.next;if(Oe(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Ua(s,o,r,l,a,c,m.x,m.y)&&Oe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function cg(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Oe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),m=Math.min(h,u,d),x=Math.max(o,l,c),p=Math.max(h,u,d),A=bu(f,m,t,e,i),v=bu(x,p,t,e,i),w=n.prevZ,y=n.nextZ;for(;w&&w.z>=A&&y&&y.z<=v;){if(w.x>=f&&w.x<=x&&w.y>=m&&w.y<=p&&w!==s&&w!==a&&Ua(o,h,l,u,c,d,w.x,w.y)&&Oe(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=f&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&Ua(o,h,l,u,c,d,y.x,y.y)&&Oe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=A;){if(w.x>=f&&w.x<=x&&w.y>=m&&w.y<=p&&w!==s&&w!==a&&Ua(o,h,l,u,c,d,w.x,w.y)&&Oe(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&Ua(o,h,l,u,c,d,y.x,y.y)&&Oe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function hg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!jr(i,s)&&p0(i,e,e.next,s)&&lo(i,s)&&lo(s,i)&&(t.push(i.i,e.i,s.i),co(e),co(e.next),e=n=s),e=e.next}while(e!==n);return Js(e)}function ug(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&yg(a,o)){let l=m0(a,o);a=Js(a,a.next),l=Js(l,l.next),oo(a,t,e,i,s,r,0),oo(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function dg(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=d0(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(vg(c))}s.sort(fg);for(let r=0;r<s.length;r++)e=pg(s[r],e);return e}function fg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function pg(n,t){let e=mg(n,t);if(!e)return t;let i=m0(e,n);return Js(i,i.next),Js(e,e.next)}function mg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(jr(n,e))return e;do{if(jr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&f0(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);lo(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Ag(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Ag(n,t){return Oe(n.prev,n,t.prev)<0&&Oe(t.next,n,n.next)<0}function gg(n,t,e,i){let s=n;do s.z===0&&(s.z=bu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,xg(s)}function xg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function bu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function vg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function f0(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Ua(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&f0(n,t,e,i,s,r,a,o)}function yg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!bg(n,t)&&(lo(n,t)&&lo(t,n)&&Mg(n,t)&&(Oe(n.prev,n,t.prev)||Oe(n,t.prev,t))||jr(n,t)&&Oe(n.prev,n,n.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function jr(n,t){return n.x===t.x&&n.y===t.y}function p0(n,t,e,i){let s=El(Oe(n,t,e)),r=El(Oe(n,t,i)),a=El(Oe(e,i,n)),o=El(Oe(e,i,t));return!!(s!==r&&a!==o||s===0&&_l(n,e,t)||r===0&&_l(n,i,t)||a===0&&_l(e,n,i)||o===0&&_l(e,t,i))}function _l(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function El(n){return n>0?1:n<0?-1:0}function bg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&p0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function lo(n,t){return Oe(n.prev,n,n.next)<0?Oe(n,t,n.next)>=0&&Oe(n,n.prev,t)>=0:Oe(n,t,n.prev)<0||Oe(n,n.next,t)<0}function Mg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function m0(n,t){let e=Mu(n.i,n.x,n.y),i=Mu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function pp(n,t,e,i){let s=Mu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function co(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Mu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sg(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Su=class{static triangulate(t,e,i=2){return og(t,e,i)}},vi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];mp(t),Ap(i,t);let a=t.length;e.forEach(mp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ap(i,e[l]);let o=Su.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function mp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ap(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Gi=class n extends Be{constructor(t=new kn([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,A=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:wg,w,y=!1,T,_,g,S;if(A){w=A.getSpacedPoints(h),y=!0,d=!1;let K=A.isCatmullRomCurve3?A.closed:!1;T=A.computeFrenetFrames(h,K),_=new I,g=new I,S=new I}d||(p=0,f=0,m=0,x=0);let C=o.extractPoints(c),E=C.shape,D=C.holes;!vi.isClockWise(E)&&(E=E.reverse());for(let K=0,ft=D.length;K<ft;K++){let dt=D[K];vi.isClockWise(dt)&&(D[K]=dt.reverse())}function B(K){let dt=10000000000000001e-36,_t=K[0];for(let mt=1;mt<=K.length;mt++){let Vt=mt%K.length,It=K[Vt],ne=It.x-_t.x,ie=It.y-_t.y,Wt=ne*ne+ie*ie,L=Math.max(Math.abs(It.x),Math.abs(It.y),Math.abs(_t.x),Math.abs(_t.y)),Se=dt*L*L;if(Wt<=Se){K.splice(Vt,1),mt--;continue}_t=It}}B(E),D.forEach(B);let G=D.length,W=E;for(let K=0;K<G;K++){let ft=D[K];E=E.concat(ft)}function O(K,ft,dt){return ft||Xt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ft,dt)}let F=E.length;function V(K,ft,dt){let _t,mt,Vt,It=K.x-ft.x,ne=K.y-ft.y,ie=dt.x-K.x,Wt=dt.y-K.y,L=It*It+ne*ne,Se=It*Wt-ne*ie;if(Math.abs(Se)>Number.EPSILON){let ee=Math.sqrt(L),ge=Math.sqrt(ie*ie+Wt*Wt),gt=ft.x-ne/ee,Ne=ft.y+It/ee,zt=dt.x-Wt/ge,jt=dt.y+ie/ge,R=((zt-gt)*Wt-(jt-Ne)*ie)/(It*Wt-ne*ie);_t=gt+It*R-K.x,mt=Ne+ne*R-K.y;let b=_t*_t+mt*mt;if(b<=2)return new at(_t,mt);Vt=Math.sqrt(b/2)}else{let ee=!1;It>Number.EPSILON?ie>Number.EPSILON&&(ee=!0):It<-Number.EPSILON?ie<-Number.EPSILON&&(ee=!0):Math.sign(ne)===Math.sign(Wt)&&(ee=!0),ee?(_t=-ne,mt=It,Vt=Math.sqrt(L)):(_t=It,mt=ne,Vt=Math.sqrt(L/2))}return new at(_t/Vt,mt/Vt)}let H=[];for(let K=0,ft=W.length,dt=ft-1,_t=K+1;K<ft;K++,dt++,_t++)dt===ft&&(dt=0),_t===ft&&(_t=0),H[K]=V(W[K],W[dt],W[_t]);let Q=[],st,pt=H.concat();for(let K=0,ft=G;K<ft;K++){let dt=D[K];st=[];for(let _t=0,mt=dt.length,Vt=mt-1,It=_t+1;_t<mt;_t++,Vt++,It++)Vt===mt&&(Vt=0),It===mt&&(It=0),st[_t]=V(dt[_t],dt[Vt],dt[It]);Q.push(st),pt=pt.concat(st)}let et;if(p===0)et=vi.triangulateShape(W,D);else{let K=[],ft=[];for(let dt=0;dt<p;dt++){let _t=dt/p,mt=f*Math.cos(_t*Math.PI/2),Vt=m*Math.sin(_t*Math.PI/2)+x;for(let It=0,ne=W.length;It<ne;It++){let ie=O(W[It],H[It],Vt);ut(ie.x,ie.y,-mt),_t===0&&K.push(ie)}for(let It=0,ne=G;It<ne;It++){let ie=D[It];st=Q[It];let Wt=[];for(let L=0,Se=ie.length;L<Se;L++){let ee=O(ie[L],st[L],Vt);ut(ee.x,ee.y,-mt),_t===0&&Wt.push(ee)}_t===0&&ft.push(Wt)}}et=vi.triangulateShape(K,ft)}let q=et.length,k=m+x;for(let K=0;K<F;K++){let ft=d?O(E[K],pt[K],k):E[K];y?(g.copy(T.normals[0]).multiplyScalar(ft.x),_.copy(T.binormals[0]).multiplyScalar(ft.y),S.copy(w[0]).add(g).add(_),ut(S.x,S.y,S.z)):ut(ft.x,ft.y,0)}for(let K=1;K<=h;K++)for(let ft=0;ft<F;ft++){let dt=d?O(E[ft],pt[ft],k):E[ft];y?(g.copy(T.normals[K]).multiplyScalar(dt.x),_.copy(T.binormals[K]).multiplyScalar(dt.y),S.copy(w[K]).add(g).add(_),ut(S.x,S.y,S.z)):ut(dt.x,dt.y,u/h*K)}for(let K=p-1;K>=0;K--){let ft=K/p,dt=f*Math.cos(ft*Math.PI/2),_t=m*Math.sin(ft*Math.PI/2)+x;for(let mt=0,Vt=W.length;mt<Vt;mt++){let It=O(W[mt],H[mt],_t);ut(It.x,It.y,u+dt)}for(let mt=0,Vt=D.length;mt<Vt;mt++){let It=D[mt];st=Q[mt];for(let ne=0,ie=It.length;ne<ie;ne++){let Wt=O(It[ne],st[ne],_t);y?ut(Wt.x,Wt.y+w[h-1].y,w[h-1].x+dt):ut(Wt.x,Wt.y,u+dt)}}}tt(),j();function tt(){let K=s.length/3;if(d){let ft=0,dt=F*ft;for(let _t=0;_t<q;_t++){let mt=et[_t];Ht(mt[2]+dt,mt[1]+dt,mt[0]+dt)}ft=h+p*2,dt=F*ft;for(let _t=0;_t<q;_t++){let mt=et[_t];Ht(mt[0]+dt,mt[1]+dt,mt[2]+dt)}}else{for(let ft=0;ft<q;ft++){let dt=et[ft];Ht(dt[2],dt[1],dt[0])}for(let ft=0;ft<q;ft++){let dt=et[ft];Ht(dt[0]+F*h,dt[1]+F*h,dt[2]+F*h)}}i.addGroup(K,s.length/3-K,0)}function j(){let K=s.length/3,ft=0;z(W,ft),ft+=W.length;for(let dt=0,_t=D.length;dt<_t;dt++){let mt=D[dt];z(mt,ft),ft+=mt.length}i.addGroup(K,s.length/3-K,1)}function z(K,ft){let dt=K.length;for(;--dt>=0;){let _t=dt,mt=dt-1;mt<0&&(mt=K.length-1);for(let Vt=0,It=h+p*2;Vt<It;Vt++){let ne=F*Vt,ie=F*(Vt+1),Wt=ft+_t+ne,L=ft+mt+ne,Se=ft+mt+ie,ee=ft+_t+ie;wt(Wt,L,Se,ee)}}}function ut(K,ft,dt){l.push(K),l.push(ft),l.push(dt)}function Ht(K,ft,dt){Ft(K),Ft(ft),Ft(dt);let _t=s.length/3,mt=v.generateTopUV(i,s,_t-3,_t-2,_t-1);$t(mt[0]),$t(mt[1]),$t(mt[2])}function wt(K,ft,dt,_t){Ft(K),Ft(ft),Ft(_t),Ft(ft),Ft(dt),Ft(_t);let mt=s.length/3,Vt=v.generateSideWallUV(i,s,mt-6,mt-3,mt-2,mt-1);$t(Vt[0]),$t(Vt[1]),$t(Vt[3]),$t(Vt[1]),$t(Vt[2]),$t(Vt[3])}function Ft(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function $t(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return _g(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new jl[s.type]().fromJSON(s)),new n(i,t.options)}},wg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new at(r,a),new at(o,l),new at(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],p=t[r*3+1],A=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new at(a,1-l),new at(c,1-u),new at(d,1-m),new at(x,1-A)]:[new at(o,1-l),new at(h,1-u),new at(f,1-m),new at(p,1-A)]}};function _g(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qs=class n extends Zl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},us=class n extends Be{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ue(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new I,d=new at,f=new I,m=new I,x=new I,p=0,A=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,A=t[v+1].y-t[v].y,f.x=A*1,f.y=-p,f.z=A*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=t[v+1].x-t[v].x,A=t[v+1].y-t[v].y,f.x=A*1,f.y=-p,f.z=A*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let v=0;v<=e;v++){let w=i+v*h*s,y=Math.sin(w),T=Math.cos(w);for(let _=0;_<=t.length-1;_++){u.x=t[_].x*y,u.y=t[_].y,u.z=t[_].x*T,a.push(u.x,u.y,u.z),d.x=v/e,d.y=_/(t.length-1),o.push(d.x,d.y);let g=l[3*_+0]*y,S=l[3*_+1],C=l[3*_+0]*T;c.push(g,S,C)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let y=w+v*t.length,T=y,_=y+t.length,g=y+t.length+1,S=y+1;r.push(T,_,S),r.push(g,S,_)}this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("uv",new Zt(o,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var cn=class n extends Be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],x=[],p=[];for(let A=0;A<h;A++){let v=A*d-a;for(let w=0;w<c;w++){let y=w*u-r;m.push(y,-v,0),x.push(0,0,1),p.push(w/o),p.push(1-A/l)}}for(let A=0;A<l;A++)for(let v=0;v<o;v++){let w=v+c*A,y=v+c*(A+1),T=v+1+c*(A+1),_=v+1+c*A;f.push(w,y,_),f.push(y,T,_)}this.setIndex(f),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ho=class n extends Be{constructor(t=new kn([new at(0,.5),new at(-.5,-.5),new at(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Zt(s,3)),this.setAttribute("normal",new Zt(r,3)),this.setAttribute("uv",new Zt(a,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,m=d.holes;vi.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,A=m.length;p<A;p++){let v=m[p];vi.isClockWise(v)===!0&&(m[p]=v.reverse())}let x=vi.triangulateShape(f,m);for(let p=0,A=m.length;p<A;p++){let v=m[p];f=f.concat(v)}for(let p=0,A=f.length;p<A;p++){let v=f[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,A=x.length;p<A;p++){let v=x[p],w=v[0]+u,y=v[1]+u,T=v[2]+u;i.push(w,y,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Eg(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function Eg(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Sn=class n extends Be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],m=[],x=[],p=[];for(let A=0;A<=i;A++){let v=[],w=A/i,y=a+w*o,T=t*Math.cos(y),_=Math.sqrt(t*t-T*T),g=0;A===0&&a===0?g=.5/e:A===i&&l===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){let C=S/e,E=s+C*r;u.x=-_*Math.cos(E),u.y=T,u.z=_*Math.sin(E),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(C+g,1-w),v.push(c++)}h.push(v)}for(let A=0;A<i;A++)for(let v=0;v<e;v++){let w=h[A][v+1],y=h[A][v],T=h[A+1][v],_=h[A+1][v+1];(A!==0||a>0)&&f.push(w,y,_),(A!==i-1||l<Math.PI)&&f.push(y,T,_)}this.setIndex(f),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(x,3)),this.setAttribute("uv",new Zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vi=class n extends Be{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new I,f=new I,m=new I;for(let x=0;x<=i;x++){let p=a+x/i*o;for(let A=0;A<=s;A++){let v=A/s*r;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(A/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){let A=(s+1)*x+p-1,v=(s+1)*(x-1)+p-1,w=(s+1)*(x-1)+p,y=(s+1)*x+p;l.push(A,v,y),l.push(v,w,y)}this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Wi=class n extends Be{constructor(t=new so(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new at,h=new I,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(f,2));function x(){for(let w=0;w<e;w++)p(w);p(r===!1?e:0),v(),A()}function p(w){h=t.getPointAt(w/e,h);let y=a.normals[w],T=a.binormals[w];for(let _=0;_<=s;_++){let g=_/s*Math.PI*2,S=Math.sin(g),C=-Math.cos(g);l.x=C*y.x+S*T.x,l.y=C*y.y+S*T.y,l.z=C*y.z+S*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function A(){for(let w=1;w<=e;w++)for(let y=1;y<=s;y++){let T=(s+1)*(w-1)+(y-1),_=(s+1)*w+(y-1),g=(s+1)*w+y,S=(s+1)*(w-1)+y;m.push(T,_,S),m.push(_,g,S)}}function v(){for(let w=0;w<=e;w++)for(let y=0;y<=s;y++)c.x=w/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new jl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function sr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(gp(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(gp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function An(n){let t={};for(let e=0;e<n.length;e++){let i=sr(n[e]);for(let s in i)t[s]=i[s]}return t}function gp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Tg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function nd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var A0={clone:sr,merge:An},Rg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rg,this.fragmentShader=Cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sr(t.uniforms),this.uniformsGroups=Tg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Nt().setHex(s.value);break;case"v2":this.uniforms[i].value=new at().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Re().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new oe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$l=class extends Hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var hn=class extends ki{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Nt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kc,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var tc=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ec=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Br(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Tl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ds=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nc=class extends ds{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xu,endingEnd:xu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vu:r=t,o=2*e-i;break;case yu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case vu:a=t,l=2*i-e;break;case yu:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),x=m*m,p=x*m,A=-d*p+2*d*x-d*m,v=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*m+1,w=(-1-f)*p+(1.5+f)*x+.5*m,y=f*p-f*x;for(let T=0;T!==o;++T)r[T]=A*a[h+T]+v*a[c+T]+w*a[l+T]+y*a[u+T];return r}},ic=class extends ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},sc=class extends ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},rc=class extends ds{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(s-e),x=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*m;return r}let d=o*2,f=t-1;for(let m=0;m!==o;++m){let x=a[c+m],p=a[l+m],A=f*d+m*2,v=u[A],w=u[A+1],y=t*d+m*2,T=h[y],_=h[y+1],g=Ig(i,e,v,T,s);r[m]=g0(g,x,w,_,p)}return r}};function g0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Pg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Ig(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=g0(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Pg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var zn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Br(e,this.TimeBufferType),this.values=Br(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Br(t.times,Array),values:Br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Tl(t.settings)&&(i.settings={inTangents:Br(t.settings.inTangents,Array),outTangents:Br(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new rc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ha:e=this.InterpolantFactoryMethodDiscrete;break;case zl:e=this.InterpolantFactoryMethodLinear;break;case Il:e=this.InterpolantFactoryMethodSmooth;break;case gu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ha;case this.InterpolantFactoryMethodLinear:return zl;case this.InterpolantFactoryMethodSmooth:return Il;case this.InterpolantFactoryMethodBezier:return gu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Tl(this.settings)&&(xp(this.settings.inTangents,t),xp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Tl(this.settings)&&(vp(this.settings.inTangents,t),vp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Xt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&LA(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Il,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Tl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function vp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=zl;var fs=class extends zn{constructor(t,e,i){super(t,e,i)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Ha;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}};ac.prototype.ValueTypeName="color";var oc=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}};oc.prototype.ValueTypeName="number";var lc=class extends ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)qe.slerpFlat(r,0,a,c-o,a,c,l);return r}},uo=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new lc(this.times,this.values,this.getValueSize(),t)}};uo.prototype.ValueTypeName="quaternion";uo.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends zn{constructor(t,e,i){super(t,e,i)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Ha;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends zn{constructor(t,e,i,s){super(t,e,i,s)}};cc.prototype.ValueTypeName="vector";var hc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},x0=new hc,uc=class{constructor(t){this.manager=t!==void 0?t:x0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};uc.DEFAULT_MATERIAL_NAME="__DEFAULT";var fo=class extends ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},js=class extends fo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Au=new oe,yp=new I,bp=new I,dc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;yp.setFromMatrixPosition(t.matrixWorld),e.position.copy(yp),bp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Au.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Au,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===kr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Au)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Rl=new I,Cl=new qe,gi=new I,po=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Rl,Cl,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Cl,gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Rl,Cl,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Cl,gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},as=new I,Mp=new at,Sp=new at,Mn=class extends po{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gl*2*Math.atan(Math.tan(Vh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,Mp,Sp),e.subVectors(Sp,Mp)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ks=class extends po{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wu=class extends dc{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends fo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new wu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Nr=-90,Fr=1,Kr=class extends ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Nr,Fr,t,e);s.layers=this.layers,this.add(s);let r=new Mn(Nr,Fr,t,e);r.layers=this.layers,this.add(r);let a=new Mn(Nr,Fr,t,e);a.layers=this.layers,this.add(a);let o=new Mn(Nr,Fr,t,e);o.layers=this.layers,this.add(o);let l=new Mn(Nr,Fr,t,e);l.layers=this.layers,this.add(l);let c=new Mn(Nr,Fr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===kr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},fc=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var id="\\[\\]\\.:\\/",Lg=new RegExp("["+id+"]","g"),sd="[^"+id+"]",Dg="[^"+id.replace("\\.","")+"]",Bg=/((?:WC+[\/:])*)/.source.replace("WC",sd),Ng=/(WCOD+)?/.source.replace("WCOD",Dg),Fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sd),Ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sd),Og=new RegExp("^"+Bg+Ng+Fg+Ug+"$"),kg=["material","materials","bones","map"],Pl=["__proto__","constructor","prototype"],_u=class{constructor(t,e,i){let s=i||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},De=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lg,"")}static parseTrackName(t){let e=Og.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);kg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Pl.includes(i)||Pl.includes(e.objectIndex)||Pl.includes(s)||Pl.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=_u;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aS=new Float32Array(1);var wp=new oe,mo=class{constructor(t,e,i=0,s=1/0){this.ray=new qa(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Xt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return wp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wp),this}intersectObject(t,e=!0,i=[]){return Eu(t,this,i,e),i.sort(_p),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Eu(t[s],this,i,e);return i.sort(_p),i}};function _p(n,t){return n.distance-t.distance}function Eu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Eu(r[a],t,e,!0)}}var hd=class hd{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};hd.prototype.isMatrix2=!0;var Tu=hd;function rd(n,t,e,i){let s=Hg(i);switch(e){case qu:return n*t;case gs:return n*t/s.components*s.byteLength;case vc:return n*t/s.components*s.byteLength;case xs:return n*t*2/s.components*s.byteLength;case yc:return n*t*2/s.components*s.byteLength;case Ju:return n*t*3/s.components*s.byteLength;case ui:return n*t*4/s.components*s.byteLength;case bc:return n*t*4/s.components*s.byteLength;case xo:case vo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case yo:case bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sc:case _c:return Math.max(n,16)*Math.max(t,8)/4;case Mc:case wc:return Math.max(n,8)*Math.max(t,8)/2;case Ec:case Tc:case Cc:case Pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Rc:case Mo:case Ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case kc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case zc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Vc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Yc:case Zc:case qc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Jc:case Qc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case So:case jc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hg(n){switch(n){case Cn:case Wu:return{byteLength:1,components:1};case ea:case Xu:case hi:return{byteLength:2,components:1};case gc:case xc:return{byteLength:2,components:4};case ci:case Ac:case wn:return{byteLength:4,components:1};case Yu:case Zu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function H0(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Yg(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let x=d[f],p=d[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,d[f]=p)}d.length=f+1;for(let m=0,x=d.length;m<x;m++){let p=d[m];n.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Zg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qg=`#ifdef USE_ALPHAHASH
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
#endif`,Jg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$g=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ex=`#ifdef USE_BATCHING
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
#endif`,nx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ax=`#ifdef USE_IRIDESCENCE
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
#endif`,ox=`#ifdef USE_BUMPMAP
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
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ax=`#define PI 3.141592653589793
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
} // validated`,gx=`vec3 transformedNormal = objectNormal;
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
#endif`,xx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ex=`#ifdef USE_ENVMAP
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
#endif`,Tx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Bx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ux=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ox=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,kx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vx=`PhysicalMaterial material;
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
#endif`,Wx=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Xx=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Yx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$x=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ev=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nv=`#if defined( USE_POINTS_UV )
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
#endif`,iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,av=`#if defined( USE_MORPHCOLORS )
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
#endif`,ov=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lv=`#ifdef USE_MORPHTARGETS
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
#endif`,cv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mv=`#ifdef USE_NORMALMAP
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
#endif`,Av=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_v=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ev=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Iv=`float getShadowMask() {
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
}`,Lv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dv=`#ifdef USE_SKINNING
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
#endif`,Bv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nv=`#ifdef USE_SKINNING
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
#endif`,Fv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ov=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hv=`#ifdef USE_TRANSMISSION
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
#endif`,zv=`#ifdef USE_TRANSMISSION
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zv=`uniform sampler2D t2D;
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
}`,qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kv=`#include <common>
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
}`,$v=`#if DEPTH_PACKING == 3200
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
}`,ty=`#define DISTANCE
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
}`,ey=`#define DISTANCE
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`uniform float scale;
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
}`,ry=`uniform vec3 diffuse;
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
}`,ay=`#include <common>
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
}`,oy=`uniform vec3 diffuse;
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
}`,ly=`#define LAMBERT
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
}`,cy=`#define LAMBERT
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
}`,hy=`#define MATCAP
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
}`,uy=`#define MATCAP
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
}`,dy=`#define NORMAL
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
}`,fy=`#define NORMAL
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
}`,py=`#define PHONG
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
}`,my=`#define PHONG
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
}`,Ay=`#define STANDARD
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
}`,gy=`#define STANDARD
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
}`,xy=`#define TOON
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
}`,vy=`#define TOON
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
}`,yy=`uniform float size;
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
}`,by=`uniform vec3 diffuse;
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
}`,My=`#include <common>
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
}`,Sy=`uniform vec3 color;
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
}`,wy=`uniform float rotation;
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
}`,_y=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Zg,alphahash_pars_fragment:qg,alphamap_fragment:Jg,alphamap_pars_fragment:Qg,alphatest_fragment:jg,alphatest_pars_fragment:Kg,aomap_fragment:$g,aomap_pars_fragment:tx,batching_pars_vertex:ex,batching_vertex:nx,begin_vertex:ix,beginnormal_vertex:sx,bsdfs:rx,iridescence_fragment:ax,bumpmap_pars_fragment:ox,clipping_planes_fragment:lx,clipping_planes_pars_fragment:cx,clipping_planes_pars_vertex:hx,clipping_planes_vertex:ux,color_fragment:dx,color_pars_fragment:fx,color_pars_vertex:px,color_vertex:mx,common:Ax,defaultnormal_vertex:gx,displacementmap_pars_vertex:xx,displacementmap_vertex:vx,emissivemap_fragment:yx,emissivemap_pars_fragment:bx,colorspace_fragment:Mx,colorspace_pars_fragment:Sx,envmap_fragment:wx,envmap_common_pars_fragment:_x,envmap_pars_fragment:Ex,envmap_pars_vertex:Tx,envmap_physical_pars_fragment:Ox,envmap_vertex:Rx,fog_vertex:Cx,fog_pars_vertex:Px,fog_fragment:Ix,fog_pars_fragment:Lx,gradientmap_pars_fragment:Dx,lightmap_pars_fragment:Bx,lights_lambert_fragment:Nx,lights_lambert_pars_fragment:Fx,lights_pars_begin:Ux,lights_toon_fragment:kx,lights_toon_pars_fragment:Hx,lights_phong_fragment:zx,lights_phong_pars_fragment:Gx,lights_physical_fragment:Vx,lights_physical_pars_fragment:Wx,lights_fragment_begin:Xx,lights_fragment_maps:Yx,lights_fragment_end:Zx,lightprobes_pars_fragment:qx,logdepthbuf_fragment:Jx,logdepthbuf_pars_fragment:Qx,logdepthbuf_pars_vertex:jx,logdepthbuf_vertex:Kx,map_fragment:$x,map_pars_fragment:tv,map_particle_fragment:ev,map_particle_pars_fragment:nv,metalnessmap_fragment:iv,metalnessmap_pars_fragment:sv,morphinstance_vertex:rv,morphcolor_vertex:av,morphnormal_vertex:ov,morphtarget_pars_vertex:lv,morphtarget_vertex:cv,normal_fragment_begin:hv,normal_fragment_maps:uv,normal_pars_fragment:dv,normal_pars_vertex:fv,normal_vertex:pv,normalmap_pars_fragment:mv,clearcoat_normal_fragment_begin:Av,clearcoat_normal_fragment_maps:gv,clearcoat_pars_fragment:xv,iridescence_pars_fragment:vv,opaque_fragment:yv,packing:bv,premultiplied_alpha_fragment:Mv,project_vertex:Sv,dithering_fragment:wv,dithering_pars_fragment:_v,roughnessmap_fragment:Ev,roughnessmap_pars_fragment:Tv,shadowmap_pars_fragment:Rv,shadowmap_pars_vertex:Cv,shadowmap_vertex:Pv,shadowmask_pars_fragment:Iv,skinbase_vertex:Lv,skinning_pars_vertex:Dv,skinning_vertex:Bv,skinnormal_vertex:Nv,specularmap_fragment:Fv,specularmap_pars_fragment:Uv,tonemapping_fragment:Ov,tonemapping_pars_fragment:kv,transmission_fragment:Hv,transmission_pars_fragment:zv,uv_pars_fragment:Gv,uv_pars_vertex:Vv,uv_vertex:Wv,worldpos_vertex:Xv,background_vert:Yv,background_frag:Zv,backgroundCube_vert:qv,backgroundCube_frag:Jv,cube_vert:Qv,cube_frag:jv,depth_vert:Kv,depth_frag:$v,distance_vert:ty,distance_frag:ey,equirect_vert:ny,equirect_frag:iy,linedashed_vert:sy,linedashed_frag:ry,meshbasic_vert:ay,meshbasic_frag:oy,meshlambert_vert:ly,meshlambert_frag:cy,meshmatcap_vert:hy,meshmatcap_frag:uy,meshnormal_vert:dy,meshnormal_frag:fy,meshphong_vert:py,meshphong_frag:my,meshphysical_vert:Ay,meshphysical_frag:gy,meshtoon_vert:xy,meshtoon_frag:vy,points_vert:yy,points_frag:by,shadow_vert:My,shadow_frag:Sy,sprite_vert:wy,sprite_frag:_y},Eo=class extends Fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ja(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Un(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ve,blending:tr});r.uniforms.tEquirect.value=e;let a=new se(s,r),o=e.minFilter;return e.minFilter===nr&&(e.minFilter=on),new Kr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},ih=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Kr(1,10,null),this._boxMesh=new se(new Un(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Yi||t.mapping===As?(this._cubemapMaterial===null&&(this._cubemapMaterial=y0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=v0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=y0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=v0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sh(n,t,e){return new Eo(n,{minFilter:nr,generateMipmaps:t,type:hi,colorSpace:za,depthBuffer:e})}function sa(n,t,e){return new Hn({name:n,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:Ve,blending:tr,depthTest:!1,depthWrite:!1})}function v0(n){return sa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function y0(n){return sa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ey=256,b0=256,Ty=512,fd=class{constructor(t){this._cubeMapGenerator=new ih(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max($c(6/r),16),Ey),o=Math.min(2*a,b0),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=sh(a,!1,!1),i.texture.minFilter=on);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ry());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Yi||t.mapping===As?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max($c(s),b0),Ty);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ry(){return sa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ct={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},_i={basic:{uniforms:An([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:An([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:An([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:An([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:An([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Nt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:An([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:An([Ct.points,Ct.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:An([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:An([Ct.common,Ct.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:An([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:An([Ct.sprite,Ct.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:An([Ct.common,Ct.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:An([Ct.lights,Ct.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};_i.physical={uniforms:An([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var eh={r:0,b:0,g:0},Cy=new oe,z0=new Kt;z0.set(-1,0,0,0,1,0,0,0,1);function Py(n,t,e,i,s,r){let a=new Nt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,m=null;function x(T){let _=T.isScene===!0?T.background:null;if(_&&_.isTexture){let g=_.mapping;(g===Yi||g===As||g===Ao||g===go)&&T.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=p(T):_=t.get(_)}return _}function p(T){let _=T.background,g=f.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(T,g));let S=T.backgroundBlurriness;if(g.texture!==_||g.version!==_.pmremVersion||g.blurriness!==S){let C=_.image;if(!(C&&(_.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new fd(n)),g.renderTarget=m.fromTexture(_,S,g.renderTarget),g.texture!==_&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),_.addEventListener("dispose",g.onTextureDispose),g.texture=_),g.version=_.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function A(T){let _=!1,g=x(T);g===null?w(a,o):g&&g.isColor&&(w(g,1),_=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(T,_){let g=x(_);g&&g.isCubeTexture?(c===void 0&&(c=new se(new Un(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:sr(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(_.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(z0),c.material.toneMapped=me.getTransfer(g.colorSpace)!==Me,(h!==g||u!==g.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new se(new cn(2,2),new Hn({name:"BackgroundMaterial",uniforms:sr(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=me.getTransfer(g.colorSpace)!==Me,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,_){T.getRGB(eh,nd(n)),e.buffers.color.setClear(eh.r,eh.g,eh.b,_,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,_=1){a.set(T),o=_,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,w(a,o)},render:A,addToRenderList:v,dispose:y}}function Iy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(D,U,B,G,W){let O=!1,F=u(D,G,B,U);r!==F&&(r=F,c(r.object)),O=f(D,G,B,W),O&&m(D,G,B,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,y(D,U,B,G),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,U,B,G){let W=G.wireframe===!0,O=i[U.id];O===void 0&&(O={},i[U.id]=O);let F=D.isInstancedMesh===!0?D.id:0,V=O[F];V===void 0&&(V={},O[F]=V);let H=V[B.id];H===void 0&&(H={},V[B.id]=H);let Q=H[W];return Q===void 0&&(Q=d(l()),H[W]=Q),Q}function d(D){let U=[],B=[],G=[];for(let W=0;W<e;W++)U[W]=0,B[W]=0,G[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:G,object:D,attributes:{},index:null}}function f(D,U,B,G){let W=r.attributes,O=U.attributes,F=0,V=B.getAttributes();for(let H in V)if(V[H].location>=0){let st=W[H],pt=O[H];if(pt===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(pt=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(pt=D.instanceColor)),st===void 0||st.attribute!==pt||pt&&st.data!==pt.data)return!0;F++}return r.attributesNum!==F||r.index!==G}function m(D,U,B,G){let W={},O=U.attributes,F=0,V=B.getAttributes();for(let H in V)if(V[H].location>=0){let st=O[H];st===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(st=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(st=D.instanceColor));let pt={};pt.attribute=st,st&&st.data&&(pt.data=st.data),W[H]=pt,F++}r.attributes=W,r.attributesNum=F,r.index=G}function x(){let D=r.newAttributes;for(let U=0,B=D.length;U<B;U++)D[U]=0}function p(D){A(D,0)}function A(D,U){let B=r.newAttributes,G=r.enabledAttributes,W=r.attributeDivisors;B[D]=1,G[D]===0&&(n.enableVertexAttribArray(D),G[D]=1),W[D]!==U&&(n.vertexAttribDivisor(D,U),W[D]=U)}function v(){let D=r.newAttributes,U=r.enabledAttributes;for(let B=0,G=U.length;B<G;B++)U[B]!==D[B]&&(n.disableVertexAttribArray(B),U[B]=0)}function w(D,U,B,G,W,O,F){F===!0?n.vertexAttribIPointer(D,U,B,W,O):n.vertexAttribPointer(D,U,B,G,W,O)}function y(D,U,B,G){x();let W=G.attributes,O=B.getAttributes(),F=U.defaultAttributeValues;for(let V in O){let H=O[V];if(H.location>=0){let Q=W[V];if(Q===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor)),Q!==void 0){let st=Q.normalized,pt=Q.itemSize,et=t.get(Q);if(et===void 0)continue;let q=et.buffer,k=et.type,tt=et.bytesPerElement,j=k===n.INT||k===n.UNSIGNED_INT||Q.gpuType===Ac;if(Q.isInterleavedBufferAttribute){let z=Q.data,ut=z.isInterleavedBuffer===!0?z.stride:z.itemSize,Ht=Q.offset;if(z.isInstancedInterleavedBuffer||z.isInstancedBufferAttribute){for(let wt=0;wt<H.locationSize;wt++)A(H.location+wt,z.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let wt=0;wt<H.locationSize;wt++)p(H.location+wt);n.bindBuffer(n.ARRAY_BUFFER,q);for(let wt=0;wt<H.locationSize;wt++)w(H.location+wt,pt/H.locationSize,k,st,ut*tt,(Ht+pt/H.locationSize*wt)*tt,j)}else{if(Q.isInstancedBufferAttribute){for(let z=0;z<H.locationSize;z++)A(H.location+z,Q.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let z=0;z<H.locationSize;z++)p(H.location+z);n.bindBuffer(n.ARRAY_BUFFER,q);for(let z=0;z<H.locationSize;z++)w(H.location+z,pt/H.locationSize,k,st,pt*tt,pt/H.locationSize*z*tt,j)}}else if(F!==void 0){let st=F[V];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(H.location,st);break;case 3:n.vertexAttrib3fv(H.location,st);break;case 4:n.vertexAttrib4fv(H.location,st);break;default:n.vertexAttrib1fv(H.location,st)}}}}v()}function T(){C();for(let D in i){let U=i[D];for(let B in U){let G=U[B];for(let W in G){let O=G[W];for(let F in O)h(O[F].object),delete O[F];delete G[W]}}delete i[D]}}function _(D){if(i[D.id]===void 0)return;let U=i[D.id];for(let B in U){let G=U[B];for(let W in G){let O=G[W];for(let F in O)h(O[F].object),delete O[F];delete G[W]}}delete i[D.id]}function g(D){for(let U in i){let B=i[U];for(let G in B){let W=B[G];if(W[D.id]===void 0)continue;let O=W[D.id];for(let F in O)h(O[F].object),delete O[F];delete W[D.id]}}}function S(D){for(let U in i){let B=i[U],G=D.isInstancedMesh===!0?D.id:0,W=B[G];if(W!==void 0){for(let O in W){let F=W[O];for(let V in F)h(F[V].object),delete F[V];delete W[O]}delete B[G],Object.keys(B).length===0&&delete i[U]}}}function C(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Ly(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Dy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==ui&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let S=g===hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Cn&&g!==wn&&!S&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),A=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:A,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:y,maxSamples:T,samples:_}}function By(n){let t=this,e=null,i=0,s=!1,r=!1,a=new oi,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,A=n.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let v=r?0:i,w=v*4,y=A.clippingState||null;l.value=y,y=h(m,d,w,f);for(let T=0;T!==w;++T)y[T]=e[T];A.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let A=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<A)&&(p=new Float32Array(A));for(let w=0,y=f;w!==x;++w,y+=4)a.copy(u[w]).applyMatrix4(v,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var M0=256,Ny=3,Fy=20,G0=256,V0=16,Uy=3,Oy=new I,ky=new Nt,rh=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ih(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Oy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(ky));let p=new Kr(i,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(M0,$c(t))}_fromTexture(t,e){t.mapping===Yi||t.mapping===As?this._setSize(t.image.length===0?M0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=sh(t,!1,!1),i=Math.log2(t)-Ny;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=sh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Hy(),this._integrationMaterial=zy());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/V0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Uy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(G0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Gy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Hy(){return sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${G0}u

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
	`)}function zy(){return sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:V0}},`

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
	`)}function Gy(){return sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fy}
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
	`)}function Vy(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ao||f===go)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new Eo(m.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Ao||f===go,x=f===Yi||f===As;if(m||x){let p=e.get(d),A=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==A)return i===null&&(i=new rh(n)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return m&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new rh(n)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Ao?d.mapping=Yi:f===go&&(d.mapping=As),d}function l(d){let f=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Wy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&xi("WebGLRenderer: "+i+" extension not supported."),s}}}function Xy(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)t.update(x[p],n.ARRAY_BUFFER)}function u(m){let x=m.index,p=m.attributes.position,A=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,w=p.count>=65535?Yr:Xr,y=new w(Math.ceil(v/3)*6,1),T=y.array;if(x!==null){let g=x.array;A=x.version;for(let S=0,C=0;S<v;S+=3){let E=g[S+0],D=g[S+1],U=g[S+2];T[C++]=E,T[C++]=D,T[C++]=D,T[C++]=U,T[C++]=U,T[C++]=E}}else{A=p.version;for(let g=0,S=0;g<v;g+=3){let C=g+0,E=g+1,D=g+2;T[S++]=C,T[S++]=E,T[S++]=E,T[S++]=D,T[S++]=D,T[S++]=C}}y.version=A;let _=r.get(m);_&&t.remove(_),r.set(m,y)}function d(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Yy(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Zy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function qy(n,t,e){let i=new WeakMap,s=new Re;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let C=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],A=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),x===!0&&(w=3);let y=o.attributes.position.count*w,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let _=new Float32Array(y*T*4*u),g=new Xa(_,y,T,u);g.type=wn,g.needsUpdate=!0;let S=w*4;for(let E=0;E<u;E++){let D=p[E],U=A[E],B=v[E],G=y*T*4*E;for(let W=0;W<D.count;W++){let O=W*S;f===!0&&(s.fromBufferAttribute(D,W),_[G+O+0]=s.x,_[G+O+1]=s.y,_[G+O+2]=s.z,_[G+O+3]=0),m===!0&&(s.fromBufferAttribute(U,W),_[G+O+4]=s.x,_[G+O+5]=s.y,_[G+O+6]=s.z,_[G+O+7]=0),x===!0&&(s.fromBufferAttribute(B,W),_[G+O+8]=s.x,_[G+O+9]=s.y,_[G+O+10]=s.z,_[G+O+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new at(y,T)},i.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Jy(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Qy={[Nu]:"LINEAR_TONE_MAPPING",[Fu]:"REINHARD_TONE_MAPPING",[Uu]:"CINEON_TONE_MAPPING",[Ou]:"ACES_FILMIC_TONE_MAPPING",[Hu]:"AGX_TONE_MAPPING",[zu]:"NEUTRAL_TONE_MAPPING",[ku]:"CUSTOM_TONE_MAPPING"};function jy(n,t,e,i,s,r){let a=new Fn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Be;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let u=new $l({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new se(h,u),f=new Ks(-1,1,1,-1,0,1),m=null,x=null,p=!1,A,v=null,w=[],y=!1,T=performance.now();this.setSize=function(_,g){a.setSize(_,g),o!==null&&o.setSize(_,g),l!==null&&l.setSize(_,g);for(let S=0;S<w.length;S++){let C=w[S];C.setSize&&C.setSize(_,g)}},this.setEffects=function(_){w=_,y=w.length>0&&w[0].isRenderPass===!0;let g=a.width,S=a.height;w.length>0&&o===null&&(o=new Fn(g,S,{type:hi,depthBuffer:!1,stencilBuffer:!1}),l=new Fn(g,S,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&w.some(E=>E.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new zi(g,S),r===!0&&(c.format=Si,c.type=ir)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let E=0;E<w.length;E++){let D=w[E];D.setSize&&D.setSize(g,S),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(_,g){if(p||_.toneMapping===Mi&&w.length===0)return!1;if(v=g,g!==null){let S=g.width,C=g.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return y===!1&&_.setRenderTarget(a),A=_.toneMapping,_.toneMapping=Mi,!0},this.hasRenderPass=function(){return y},this.end=function(_){_.toneMapping=A,p=!0;let g=performance.now(),S=(g-T)/1e3;T=g;let C=a,E=o;for(let D=0;D<w.length;D++){let U=w[D];U.enabled!==!1&&(U.render(_,E,C,S),U.needsSwap!==!1&&(C=E,E=E===o?l:o))}if(m!==_.outputColorSpace||x!==_.toneMapping){m=_.outputColorSpace,x=_.toneMapping,u.defines={},me.getTransfer(m)===Me&&(u.defines.SRGB_TRANSFER="");let D=Qy[x];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,_.setRenderTarget(v),_.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var W0=new Je,X0=new zi(1,1),Y0=new Ka(1),Z0=new Xa,q0=new Xl,J0=new ja,S0=[],w0=[],_0=new Float32Array(16),E0=new Float32Array(9),T0=new Float32Array(4);function ra(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=S0[s];if(r===void 0&&(r=new Float32Array(s),S0[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function $e(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ah(n,t){let e=w0[t];e===void 0&&(e=new Int32Array(t),w0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ky(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function $y(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2fv(this.addr,t),tn(e,t)}}function tb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;n.uniform3fv(this.addr,t),tn(e,t)}}function eb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4fv(this.addr,t),tn(e,t)}}function nb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if($e(e,i))return;T0.set(i),n.uniformMatrix2fv(this.addr,!1,T0),tn(e,i)}}function ib(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if($e(e,i))return;E0.set(i),n.uniformMatrix3fv(this.addr,!1,E0),tn(e,i)}}function sb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if($e(e,i))return;_0.set(i),n.uniformMatrix4fv(this.addr,!1,_0),tn(e,i)}}function rb(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ab(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2iv(this.addr,t),tn(e,t)}}function ob(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3iv(this.addr,t),tn(e,t)}}function lb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4iv(this.addr,t),tn(e,t)}}function cb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function hb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2uiv(this.addr,t),tn(e,t)}}function ub(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3uiv(this.addr,t),tn(e,t)}}function db(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4uiv(this.addr,t),tn(e,t)}}function oh(n){return n.version===0&&(n.compareFunction=Ku,n.needsUpdate=!0),n}function fb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=oh(X0):r=W0,e.setTexture2D(t||r,s)}function pb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||q0,s)}function mb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=oh(Y0):r=J0,e.setTextureCube(t||r,s)}function Ab(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Z0,s)}function gb(n){switch(n){case 5126:return Ky;case 35664:return $y;case 35665:return tb;case 35666:return eb;case 35674:return nb;case 35675:return ib;case 35676:return sb;case 5124:case 35670:return rb;case 35667:case 35671:return ab;case 35668:case 35672:return ob;case 35669:case 35673:return lb;case 5125:return cb;case 36294:return hb;case 36295:return ub;case 36296:return db;case 35678:case 36198:case 36298:case 36306:case 35682:return fb;case 35679:case 36299:case 36307:return pb;case 35680:case 36300:case 36308:case 36293:return mb;case 36289:case 36303:case 36311:case 36292:return Ab}}function xb(n,t){n.uniform1fv(this.addr,t)}function vb(n,t){let e=ra(t,this.size,2);n.uniform2fv(this.addr,e)}function yb(n,t){let e=ra(t,this.size,3);n.uniform3fv(this.addr,e)}function bb(n,t){let e=ra(t,this.size,4);n.uniform4fv(this.addr,e)}function Mb(n,t){let e=ra(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Sb(n,t){let e=ra(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function wb(n,t){let e=ra(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function _b(n,t){n.uniform1iv(this.addr,t)}function Eb(n,t){n.uniform2iv(this.addr,t)}function Tb(n,t){n.uniform3iv(this.addr,t)}function Rb(n,t){n.uniform4iv(this.addr,t)}function Cb(n,t){n.uniform1uiv(this.addr,t)}function Pb(n,t){n.uniform2uiv(this.addr,t)}function Ib(n,t){n.uniform3uiv(this.addr,t)}function Lb(n,t){n.uniform4uiv(this.addr,t)}function Db(n,t,e){let i=this.cache,s=t.length,r=ah(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=oh(X0):a=W0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Bb(n,t,e){let i=this.cache,s=t.length,r=ah(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||q0,r[a])}function Nb(n,t,e){let i=this.cache,s=t.length,r=ah(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=oh(Y0):a=J0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Fb(n,t,e){let i=this.cache,s=t.length,r=ah(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Z0,r[a])}function Ub(n){switch(n){case 5126:return xb;case 35664:return vb;case 35665:return yb;case 35666:return bb;case 35674:return Mb;case 35675:return Sb;case 35676:return wb;case 5124:case 35670:return _b;case 35667:case 35671:return Eb;case 35668:case 35672:return Tb;case 35669:case 35673:return Rb;case 5125:return Cb;case 36294:return Pb;case 36295:return Ib;case 36296:return Lb;case 35678:case 36198:case 36298:case 36306:case 35682:return Db;case 35679:case 36299:case 36307:return Bb;case 35680:case 36300:case 36308:case 36293:return Nb;case 36289:case 36303:case 36311:case 36292:return Fb}}var pd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=gb(e.type)}},md=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ub(e.type)}},Ad=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},ud=/(\w+)(\])?(\[|\.)?/g;function R0(n,t){n.seq.push(t),n.map[t.id]=t}function Ob(n,t,e){let i=n.name,s=i.length;for(ud.lastIndex=0;;){let r=ud.exec(i),a=ud.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){R0(e,c===void 0?new pd(o,n,t):new md(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Ad(o),R0(e,u)),e=u}}}var na=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ob(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function C0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var kb=37297,Hb=0;function zb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var P0=new Kt;function Gb(n){me._getMatrix(P0,me.workingColorSpace,n);let t=`mat3( ${P0.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(n)){case Ga:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function I0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+zb(n.getShaderSource(t),o)}else return r}function Vb(n,t){let e=Gb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wb={[Nu]:"Linear",[Fu]:"Reinhard",[Uu]:"Cineon",[Ou]:"ACESFilmic",[Hu]:"AgX",[zu]:"Neutral",[ku]:"Custom"};function Xb(n,t){let e=Wb[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nh=new I;function Yb(){me.getLuminanceCoefficients(nh);let n=nh.x.toFixed(4),t=nh.y.toFixed(4),e=nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function qb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Jb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function _o(n){return n!==""}function L0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function D0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qb=/^[ \t]*#include +<([\w\d./]+)>/gm;function gd(n){return n.replace(Qb,jb)}function jb(n,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gd(e)}var Kb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function B0(n){return n.replace(Kb,$b)}function $b(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function N0(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var tM={[Xi]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function eM(n){return tM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nM={[As]:"ENVMAP_MODE_REFRACTION"};function iM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":nM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sM={[Bu]:"ENVMAP_BLENDING_MULTIPLY",[Zp]:"ENVMAP_BLENDING_MIX",[qp]:"ENVMAP_BLENDING_ADD"};function rM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":sM[n.combine]||"ENVMAP_BLENDING_NONE"}function aM(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=eM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=iM(e),u=rM(e),d=Zb(e),f=qb(r),m=s.createProgram(),x,p,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_o).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_o).join(`
`),p.length>0&&(p+=`
`)):(x=[N0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),p=[N0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?he.tonemapping_pars_fragment:"",e.toneMapping!==Mi?Xb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Vb("linearToOutputTexel",e.outputColorSpace),Yb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_o).join(`
`)),a=gd(a),a=L0(a,e),a=D0(a,e),o=gd(o),o=L0(o,e),o=D0(o,e),a=B0(a),o=B0(o),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===td?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=A+x+a,w=A+p+o,y=C0(s,s.VERTEX_SHADER,v),T=C0(s,s.FRAGMENT_SHADER,w);s.attachShader(m,y),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function _(E){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(y)||"",B=s.getShaderInfoLog(T)||"",G=D.trim(),W=U.trim(),O=B.trim(),F=!0,V=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,y,T);else{let H=I0(s,y,"vertex"),Q=I0(s,T,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+G+`
`+H+`
`+Q)}else G!==""?Jt("WebGLProgram: Program Info Log:",G):(W===""||O==="")&&(V=!1);V&&(E.diagnostics={runnable:F,programLog:G,vertexShader:{log:W,prefix:x},fragmentShader:{log:O,prefix:p}})}s.deleteShader(y),s.deleteShader(T),g=new na(s,m),S=Jb(s,m)}let g;this.getUniforms=function(){return g===void 0&&_(this),g};let S;this.getAttributes=function(){return S===void 0&&_(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,kb)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hb++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=T,this}var oM=0,xd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new vd(t),e.set(t,i)),i}},vd=class{constructor(t){this.id=oM++,this.code=t,this.usedTimes=0}};function lM(n){return n===xs||n===Mo||n===So}function cM(n,t,e,i,s,r){let a=new Gr,o=new xd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,S,C,E,D,U){let B=E.fog,G=D.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,O=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,F=t.get(g.envMap||W,O),V=d[g.type],H=i.precision;g.precision!==null&&(H=i.getMaxPrecision(g.precision),H!==g.precision&&Jt("WebGLProgram.getParameters:",g.precision,"not supported, using",H,"instead."));let Q=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,st=Q!==void 0?Q.length:0,pt=0;G.morphAttributes.position!==void 0&&(pt=1),G.morphAttributes.normal!==void 0&&(pt=2),G.morphAttributes.color!==void 0&&(pt=3);let et,q,k,tt;if(V){let Rt=_i[V];et=Rt.vertexShader,q=Rt.fragmentShader}else{et=g.vertexShader,q=g.fragmentShader;let Rt=o.getVertexShaderStage(g),ce=o.getFragmentShaderStage(g);o.update(g,Rt,ce),k=Rt.id,tt=ce.id}let j=n.getRenderTarget(),z=n.state.buffers.depth.getReversed(),ut=D.isInstancedMesh===!0,Ht=D.isBatchedMesh===!0,wt=!!g.map,Ft=!!g.matcap,$t=!!F,K=$t&&F.isPMREMTexture===!0,ft=!!g.aoMap,dt=!!g.lightMap,_t=!!g.bumpMap&&g.wireframe===!1,mt=!!g.normalMap,Vt=!!g.displacementMap,It=!!g.emissiveMap,ne=!!g.metalnessMap,ie=!!g.roughnessMap,Wt=g.anisotropy>0,L=g.clearcoat>0,Se=g.diffuseRoughness>0,ee=g.dispersion>0,ge=g.retroreflectivity>0,gt=g.iridescence>0,Ne=g.sheen>0,zt=g.transmission>0,jt=Wt&&!!g.anisotropyMap,R=L&&!!g.clearcoatMap,b=L&&!!g.clearcoatNormalMap,X=L&&!!g.clearcoatRoughnessMap,lt=Se&&!!g.diffuseRoughnessMap,rt=gt&&!!g.iridescenceMap,xt=gt&&!!g.iridescenceThicknessMap,yt=Ne&&!!g.sheenColorMap,nt=Ne&&!!g.sheenRoughnessMap,it=!!g.specularMap,vt=!!g.specularColorMap,Lt=!!g.specularIntensityMap,P=zt&&!!g.transmissionMap,$=zt&&!!g.thicknessMap,ct=!!g.gradientMap,At=!!g.alphaMap,Et=g.alphaTest>0,Tt=!!g.alphaHash,qt=!!g.extensions,ht=Mi;g.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ht=n.toneMapping);let ae=K?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,kt={shaderID:V,shaderType:g.type,shaderName:g.name,vertexShader:et,fragmentShader:q,defines:g.defines,customVertexShaderID:k,customFragmentShaderID:tt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:H,batching:Ht,batchingColor:Ht&&D._colorsTexture!==null,instancing:ut,instancingColor:ut&&D.instanceColor!==null,instancingMorph:ut&&D.morphTexture!==null,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:wt,matcap:Ft,envMap:$t,envMapMode:$t&&F.mapping,envMapPMREM:K,envMapMaxLod:K?ae.length-1:null,envMapSize:K?ae[0].width:null,aoMap:ft,lightMap:dt,bumpMap:_t,normalMap:mt,displacementMap:Vt,emissiveMap:It,normalMapObjectSpace:mt&&g.normalMapType===jp,normalMapTangentSpace:mt&&g.normalMapType===Kc,packedNormalMap:mt&&g.normalMapType===Kc&&lM(g.normalMap.format),metalnessMap:ne,roughnessMap:ie,anisotropy:Wt,anisotropyMap:jt,clearcoat:L,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:X,diffuseRoughness:Se,diffuseRoughnessMap:lt,dispersion:ee,retroreflection:ge,iridescence:gt,iridescenceMap:rt,iridescenceThicknessMap:xt,sheen:Ne,sheenColorMap:yt,sheenRoughnessMap:nt,specularMap:it,specularColorMap:vt,specularIntensityMap:Lt,transmission:zt,transmissionMap:P,thicknessMap:$,gradientMap:ct,opaque:g.transparent===!1&&g.blending===ta&&g.alphaToCoverage===!1,alphaMap:At,alphaTest:Et,alphaHash:Tt,combine:g.combine,mapUv:wt&&f(g.map.channel),aoMapUv:ft&&f(g.aoMap.channel),lightMapUv:dt&&f(g.lightMap.channel),bumpMapUv:_t&&f(g.bumpMap.channel),normalMapUv:mt&&f(g.normalMap.channel),displacementMapUv:Vt&&f(g.displacementMap.channel),emissiveMapUv:It&&f(g.emissiveMap.channel),metalnessMapUv:ne&&f(g.metalnessMap.channel),roughnessMapUv:ie&&f(g.roughnessMap.channel),anisotropyMapUv:jt&&f(g.anisotropyMap.channel),clearcoatMapUv:R&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:nt&&f(g.sheenRoughnessMap.channel),specularMapUv:it&&f(g.specularMap.channel),specularColorMapUv:vt&&f(g.specularColorMap.channel),specularIntensityMapUv:Lt&&f(g.specularIntensityMap.channel),transmissionMapUv:P&&f(g.transmissionMap.channel),thicknessMapUv:$&&f(g.thicknessMap.channel),alphaMapUv:At&&f(g.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(mt||Wt),vertexNormals:!!G.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(wt||At),fog:!!B,useFog:g.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||G.attributes.normal===void 0&&mt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:z,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:pt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ht,decodeVideoTexture:wt&&g.map.isVideoTexture===!0&&me.getTransfer(g.map.colorSpace)===Me,decodeVideoTextureEmissive:It&&g.emissiveMap.isVideoTexture===!0&&me.getTransfer(g.emissiveMap.colorSpace)===Me,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===nn,flipSided:g.side===Ve,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:qt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&g.extensions.multiDraw===!0||Ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function x(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)S.push(C),S.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(p(S,g),A(S,g)),S.push(g.customProgramCacheKey),S.join()}function p(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function A(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let S=d[g.type],C;if(S){let E=_i[S];C=A0.clone(E.uniforms)}else C=g.uniforms;return C}function w(g,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new aM(n,S,g,s),c.push(C),h.set(S,C)),C}function y(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function _(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:w,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:_}}function hM(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function uM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function F0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function U0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,x,p,A){let v=n[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:A},n[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=m,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=p,v.group=A),t++,v}function l(d,f,m,x,p,A,v){v.reversedDepth===!0&&(p=-p);let w=o(d,f,m,x,p,A);m.transmission>0?i.push(w):m.transparent===!0?s.push(w):e.push(w)}function c(d,f,m,x,p,A){let v=o(d,f,m,x,p,A);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||uM),i.length>1&&i.sort(f||F0),s.length>1&&s.sort(f||F0)}function u(){for(let d=t,f=n.length;d<f;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function dM(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new U0,n.set(i,[a])):s>=r.length?(a=new U0,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function fM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new Nt};break;case"SpotLight":e={position:new I,direction:new I,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function pM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var mM=0;function AM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function gM(n){let t=new fM,e=pM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new oe,a=new oe;function o(c){let h=0,u=0,d=0,f=0,m=0,x=0,p=0,A=0,v=0,w=0,y=0,T=0,_=0,g=0,S=0,C=0;c.sort(AM);for(let D=0,U=c.length;D<U;D++){let B=c[D],G=B.color,W=B.intensity,O=B.distance,F=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===xs?F=B.shadow.map.texture:F=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=G.r*W,u+=G.g*W,d+=G.b*W;else if(B.isSunLight){let V=t.get(B);if(V.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let H=B.shadow,Q=e.get(B);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[m]=Q,i.sunShadowMap[m]=F;let st=H.getViewportCount();for(let pt=0;pt<st;pt++)i.sunShadowMatrix[x+pt]=H.getMatrix(pt),i.sunShadowCascade[x+pt]=H._cascadeData[pt];x+=st,m++}i.sun[f]=V,f++}else if(B.isDirectionalLight){let V=t.get(B);if(V.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let H=B.shadow,Q=e.get(B);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize=H.mapSize,i.directionalShadow[p]=Q,i.directionalShadowMap[p]=F,i.directionalShadowMatrix[p]=B.shadow.matrix,T++}i.directional[p]=V,p++}else if(B.isSpotLight){let V=t.get(B);V.position.setFromMatrixPosition(B.matrixWorld),V.color.copy(G).multiplyScalar(W),V.distance=O,V.coneCos=Math.cos(B.angle),V.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),V.decay=B.decay,i.spot[v]=V;let H=B.shadow;if(B.map&&(i.spotLightMap[S]=B.map,S++,H.updateMatrices(B),B.castShadow&&C++),i.spotLightMatrix[v]=H.matrix,B.castShadow){let Q=e.get(B);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize=H.mapSize,i.spotShadow[v]=Q,i.spotShadowMap[v]=F,g++}v++}else if(B.isRectAreaLight){let V=t.get(B);V.color.copy(G).multiplyScalar(W),V.halfWidth.set(B.width*.5,0,0),V.halfHeight.set(0,B.height*.5,0),i.rectArea[w]=V,w++}else if(B.isPointLight){let V=t.get(B);if(V.color.copy(B.color).multiplyScalar(B.intensity),V.distance=B.distance,V.decay=B.decay,B.castShadow){let H=B.shadow,Q=e.get(B);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize=H.mapSize,Q.shadowCameraNear=H.camera.near,Q.shadowCameraFar=H.camera.far,i.pointShadow[A]=Q,i.pointShadowMap[A]=F,i.pointShadowMatrix[A]=B.shadow.matrix,_++}i.point[A]=V,A++}else if(B.isHemisphereLight){let V=t.get(B);V.skyColor.copy(B.color).multiplyScalar(W),V.groundColor.copy(B.groundColor).multiplyScalar(W),i.hemi[y]=V,y++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let E=i.hash;(E.sunLength!==f||E.directionalLength!==p||E.pointLength!==A||E.spotLength!==v||E.rectAreaLength!==w||E.hemiLength!==y||E.numSunShadows!==m||E.numDirectionalShadows!==T||E.numPointShadows!==_||E.numSpotShadows!==g||E.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=p,i.spot.length=v,i.rectArea.length=w,i.point.length=A,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,E.sunLength=f,E.directionalLength=p,E.pointLength=A,E.spotLength=v,E.rectAreaLength=w,E.hemiLength=y,E.numSunShadows=m,E.numDirectionalShadows=T,E.numPointShadows=_,E.numSpotShadows=g,E.numSpotMaps=S,i.version=mM++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,p=0,A=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let y=c[v];if(y.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(A),u++}else if(y.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(A),d++}else if(y.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(A),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(A),m++}else if(y.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(A),a.identity(),r.copy(y.matrixWorld),r.premultiply(A),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(A),f++}else if(y.isHemisphereLight){let T=i.hemi[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(A),p++}}}return{setup:o,setupView:l,state:i}}function O0(n){let t=new gM(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function xM(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new O0(n),t.set(s,[o])):r>=a.length?(o=new O0(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var vM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yM=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,bM=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],MM=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],k0=new oe,wo=new I,dd=new I;function SM(n,t,e){let i=new cs,s=new at,r=new at,a=new Re,o=new tc,l=new ec,c={},h=e.maxTextureSize,u={[ms]:Ve,[Ve]:ms,[nn]:nn},d=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:vM,fragmentShader:yM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Be;m.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new se(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xi;let A=this.type;this.render=function(_,g,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||_.length===0)return;this.type===Rp&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xi);let C=n.getRenderTarget(),E=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),U=n.state;U.setBlending(tr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=A!==this.type;B&&g.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(W=>W.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,W=_.length;G<W;G++){let O=_[G],F=O.shadow;if(F===void 0){Jt("WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let V=F.getFrameExtents();s.multiply(V),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,F.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=H,F.map===null||B===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===$r){if(O.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Fn(s.x,s.y,{format:xs,type:hi,minFilter:on,magFilter:on,generateMipmaps:!1}),F.map.texture.name=O.name+".shadowMap",F.map.depthTexture=new zi(s.x,s.y,wn),F.map.depthTexture.name=O.name+".shadowMapDepth",F.map.depthTexture.format=yi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Te,F.map.depthTexture.magFilter=Te}else O.isPointLight?(F.map=new Eo(s.x),F.map.depthTexture=new Ka(s.x,ci)):(F.map=new Fn(s.x,s.y),F.map.depthTexture=new zi(s.x,s.y,ci)),F.map.depthTexture.name=O.name+".shadowMap",F.map.depthTexture.format=yi,this.type===Xi?(F.map.depthTexture.compareFunction=H?ju:Qu,F.map.depthTexture.minFilter=on,F.map.depthTexture.magFilter=on):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Te,F.map.depthTexture.magFilter=Te);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let Q=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();O.isPointLight!==!0&&F.updateMatrices(O,S);let st=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:S.layers;for(let pt=0;pt<Q;pt++){let et=F.getCamera(pt);if(O.isPointLight){let q=F.camera,k=F.matrix,tt=O.distance||q.far;tt!==q.far&&(q.far=tt,q.updateProjectionMatrix()),wo.setFromMatrixPosition(O.matrixWorld),q.position.copy(wo),dd.copy(q.position),dd.add(bM[pt]),q.up.copy(MM[pt]),q.lookAt(dd),q.updateMatrixWorld(),k.makeTranslation(-wo.x,-wo.y,-wo.z),k0.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),F._frustum.setFromProjectionMatrix(k0,q.coordinateSystem,q.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,pt),n.clear();else{pt===0&&(n.setRenderTarget(F.map),n.clear());let q=F.getViewport(pt);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),U.viewport(a)}i=F.getFrustum(pt),y(g,S,et,O,st,this.type)}F.isPointLightShadow!==!0&&this.type===$r&&v(F,S),F.needsUpdate=!1}A=this.type,p.needsUpdate=!1,n.setRenderTarget(C,E,D)};function v(_,g){let S=t.update(x);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null?_.mapPass=new Fn(s.x,s.y,{format:xs,type:hi}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),d.uniforms.shadow_pass.value=_.map.depthTexture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(g,null,S,d,x,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(g,null,S,f,x,null)}function w(_,g,S,C){let E=null,D=S.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(D!==void 0)E=D;else if(E=S.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let U=E.uuid,B=g.uuid,G=c[U];G===void 0&&(G={},c[U]=G);let W=G[B];W===void 0&&(W=E.clone(),G[B]=W,g.addEventListener("dispose",T)),E=W}if(E.visible=g.visible,E.wireframe=g.wireframe,C===$r?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:u[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=n.properties.get(E);U.light=S}return E}function y(_,g,S,C,E,D){if(_.visible===!1)return;if(_.layers.test(E)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&D===$r)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,_.matrixWorld);let G=t.update(_),W=_.material;if(Array.isArray(W)){let O=G.groups;for(let F=0,V=O.length;F<V;F++){let H=O[F],Q=W[H.materialIndex];if(Q&&Q.visible){let st=w(_,Q,C,D);_.onBeforeShadow(n,_,g,S,G,st,H),n.renderBufferDirect(S,null,G,st,_,H),_.onAfterShadow(n,_,g,S,G,st,H)}}}else if(W.visible){let O=w(_,W,C,D);_.onBeforeShadow(n,_,g,S,G,O,null),n.renderBufferDirect(S,null,G,O,_,null),_.onAfterShadow(n,_,g,S,G,O,null)}}let B=_.children;for(let G=0,W=B.length;G<W;G++)y(B[G],g,S,C,E,D)}function T(_){_.target.removeEventListener("dispose",T);for(let S in c){let C=c[S],E=_.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function wM(n,t){function e(){let P=!1,$=new Re,ct=null,At=new Re(0,0,0,0);return{setMask:function(Et){ct!==Et&&!P&&(n.colorMask(Et,Et,Et,Et),ct=Et)},setLocked:function(Et){P=Et},setClear:function(Et,Tt,qt,ht,ae){ae===!0&&(Et*=ht,Tt*=ht,qt*=ht),$.set(Et,Tt,qt,ht),At.equals($)===!1&&(n.clearColor(Et,Tt,qt,ht),At.copy($))},reset:function(){P=!1,ct=null,At.set(-1,0,0,0)}}}function i(){let P=!1,$=!1,ct=null,At=null,Et=null;return{setReversed:function(Tt){if($!==Tt){let qt=t.get("EXT_clip_control");Tt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),$=Tt;let ht=Et;Et=null,this.setClear(ht)}},getReversed:function(){return $},setTest:function(Tt){Tt?z(n.DEPTH_TEST):ut(n.DEPTH_TEST)},setMask:function(Tt){ct!==Tt&&!P&&(n.depthMask(Tt),ct=Tt)},setFunc:function(Tt){if($&&(Tt=o0[Tt]),At!==Tt){switch(Tt){case Dl:n.depthFunc(n.NEVER);break;case Bl:n.depthFunc(n.ALWAYS);break;case Nl:n.depthFunc(n.LESS);break;case Or:n.depthFunc(n.LEQUAL);break;case Fl:n.depthFunc(n.EQUAL);break;case Ul:n.depthFunc(n.GEQUAL);break;case Ol:n.depthFunc(n.GREATER);break;case kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}At=Tt}},setLocked:function(Tt){P=Tt},setClear:function(Tt){Et!==Tt&&(Et=Tt,$&&(Tt=1-Tt),n.clearDepth(Tt))},reset:function(){P=!1,ct=null,At=null,Et=null,$=!1}}}function s(){let P=!1,$=null,ct=null,At=null,Et=null,Tt=null,qt=null,ht=null,ae=null;return{setTest:function(kt){P||(kt?z(n.STENCIL_TEST):ut(n.STENCIL_TEST))},setMask:function(kt){$!==kt&&!P&&(n.stencilMask(kt),$=kt)},setFunc:function(kt,Rt,ce){(ct!==kt||At!==Rt||Et!==ce)&&(n.stencilFunc(kt,Rt,ce),ct=kt,At=Rt,Et=ce)},setOp:function(kt,Rt,ce){(Tt!==kt||qt!==Rt||ht!==ce)&&(n.stencilOp(kt,Rt,ce),Tt=kt,qt=Rt,ht=ce)},setLocked:function(kt){P=kt},setClear:function(kt){ae!==kt&&(n.clearStencil(kt),ae=kt)},reset:function(){P=!1,$=null,ct=null,At=null,Et=null,Tt=null,qt=null,ht=null,ae=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],x=null,p=!1,A=null,v=null,w=null,y=null,T=null,_=null,g=null,S=new Nt(0,0,0),C=0,E=!1,D=null,U=null,B=null,G=null,W=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,V=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=V>=1):H.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=V>=2);let Q=null,st={},pt=n.getParameter(n.SCISSOR_BOX),et=n.getParameter(n.VIEWPORT),q=new Re().fromArray(pt),k=new Re().fromArray(et);function tt(P,$,ct,At){let Et=new Uint8Array(4),Tt=n.createTexture();n.bindTexture(P,Tt),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<ct;qt++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,At,0,n.RGBA,n.UNSIGNED_BYTE,Et):n.texImage2D($+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Et);return Tt}let j={};j[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),z(n.DEPTH_TEST),a.setFunc(Or),mt(!1),Vt(Ru),z(n.CULL_FACE),dt(tr);function z(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function ut(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function Ht(P,$){return P===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===$&&d[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),d[n.DRAW_FRAMEBUFFER]=$,d[n.READ_FRAMEBUFFER]=$,!0):d[P]===$?!1:(n.bindFramebuffer(P,$),d[P]=$,!0)}function wt(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),d[P]||null}function Ft(P,$){let ct=m,At=!1;if(P){ct=f.get($),ct===void 0&&(ct=[],f.set($,ct));let Et=P.textures;if(ct.length!==Et.length||ct[0]!==n.COLOR_ATTACHMENT0){for(let Tt=0,qt=Et.length;Tt<qt;Tt++)ct[Tt]=n.COLOR_ATTACHMENT0+Tt;ct.length=Et.length,At=!0}}else ct[0]!==n.BACK&&(ct[0]=n.BACK,At=!0);At&&n.drawBuffers(ct)}function $t(P){return x!==P?(n.useProgram(P),x=P,!0):!1}let K={[er]:n.FUNC_ADD,[Pp]:n.FUNC_SUBTRACT,[Ip]:n.FUNC_REVERSE_SUBTRACT};K[Lp]=n.MIN,K[Dp]=n.MAX;let ft={[Bp]:n.ZERO,[Np]:n.ONE,[Fp]:n.SRC_COLOR,[Lu]:n.SRC_ALPHA,[Gp]:n.SRC_ALPHA_SATURATE,[Hp]:n.DST_COLOR,[Op]:n.DST_ALPHA,[Up]:n.ONE_MINUS_SRC_COLOR,[Du]:n.ONE_MINUS_SRC_ALPHA,[zp]:n.ONE_MINUS_DST_COLOR,[kp]:n.ONE_MINUS_DST_ALPHA,[Vp]:n.CONSTANT_COLOR,[Wp]:n.ONE_MINUS_CONSTANT_COLOR,[Xp]:n.CONSTANT_ALPHA,[Yp]:n.ONE_MINUS_CONSTANT_ALPHA};function dt(P,$,ct,At,Et,Tt,qt,ht,ae,kt){if(P===tr){p===!0&&(ut(n.BLEND),p=!1);return}if(p===!1&&(z(n.BLEND),p=!0),P!==Cp){if(P!==A||kt!==E){if((v!==er||T!==er)&&(n.blendEquation(n.FUNC_ADD),v=er,T=er),kt)switch(P){case ta:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cu:n.blendFunc(n.ONE,n.ONE);break;case Pu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Iu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xt("WebGLState: Invalid blending: ",P);break}else switch(P){case ta:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Pu:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Iu:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",P);break}w=null,y=null,_=null,g=null,S.set(0,0,0),C=0,A=P,E=kt}return}Et=Et||$,Tt=Tt||ct,qt=qt||At,($!==v||Et!==T)&&(n.blendEquationSeparate(K[$],K[Et]),v=$,T=Et),(ct!==w||At!==y||Tt!==_||qt!==g)&&(n.blendFuncSeparate(ft[ct],ft[At],ft[Tt],ft[qt]),w=ct,y=At,_=Tt,g=qt),(ht.equals(S)===!1||ae!==C)&&(n.blendColor(ht.r,ht.g,ht.b,ae),S.copy(ht),C=ae),A=P,E=!1}function _t(P,$){P.side===nn?ut(n.CULL_FACE):z(n.CULL_FACE);let ct=P.side===Ve;$&&(ct=!ct),mt(ct),P.blending===ta&&P.transparent===!1?dt(tr):dt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let At=P.stencilWrite;o.setTest(At),At&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ne(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?z(n.SAMPLE_ALPHA_TO_COVERAGE):ut(n.SAMPLE_ALPHA_TO_COVERAGE)}function mt(P){D!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),D=P)}function Vt(P){P!==Ep?(z(n.CULL_FACE),P!==U&&(P===Ru?n.cullFace(n.BACK):P===Tp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ut(n.CULL_FACE),U=P}function It(P){P!==B&&(F&&n.lineWidth(P),B=P)}function ne(P,$,ct){P?(z(n.POLYGON_OFFSET_FILL),(G!==$||W!==ct)&&(G=$,W=ct,a.getReversed()&&($=-$,ct=-ct),n.polygonOffset($,ct))):ut(n.POLYGON_OFFSET_FILL)}function ie(P){P?z(n.SCISSOR_TEST):ut(n.SCISSOR_TEST)}function Wt(P){P===void 0&&(P=n.TEXTURE0+O-1),Q!==P&&(n.activeTexture(P),Q=P)}function L(P,$,ct){ct===void 0&&(Q===null?ct=n.TEXTURE0+O-1:ct=Q);let At=st[ct];At===void 0&&(At={type:void 0,texture:void 0},st[ct]=At),(At.type!==P||At.texture!==$)&&(Q!==ct&&(n.activeTexture(ct),Q=ct),n.bindTexture(P,$||j[P]),At.type=P,At.texture=$)}function Se(){let P=st[Q];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ee(){try{n.compressedTexImage2D(...arguments)}catch(P){Xt("WebGLState:",P)}}function ge(){try{n.compressedTexImage3D(...arguments)}catch(P){Xt("WebGLState:",P)}}function gt(){try{n.texSubImage2D(...arguments)}catch(P){Xt("WebGLState:",P)}}function Ne(){try{n.texSubImage3D(...arguments)}catch(P){Xt("WebGLState:",P)}}function zt(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Xt("WebGLState:",P)}}function jt(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Xt("WebGLState:",P)}}function R(){try{n.texStorage2D(...arguments)}catch(P){Xt("WebGLState:",P)}}function b(){try{n.texStorage3D(...arguments)}catch(P){Xt("WebGLState:",P)}}function X(){try{n.texImage2D(...arguments)}catch(P){Xt("WebGLState:",P)}}function lt(){try{n.texImage3D(...arguments)}catch(P){Xt("WebGLState:",P)}}function rt(P){return u[P]!==void 0?u[P]:n.getParameter(P)}function xt(P,$){u[P]!==$&&(n.pixelStorei(P,$),u[P]=$)}function yt(P){q.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),q.copy(P))}function nt(P){k.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),k.copy(P))}function it(P,$){let ct=c.get($);ct===void 0&&(ct=new WeakMap,c.set($,ct));let At=ct.get(P);At===void 0&&(At=n.getUniformBlockIndex($,P.name),n.uniformBlockBinding($,At,At),ct.set(P,At))}function vt(P,$,ct){let Et=c.get($).get(P);l[Et]!==ct&&(n.bindBufferBase(n.UNIFORM_BUFFER,Et,ct),l[Et]=ct)}function Lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,st={},d={},l={},f=new WeakMap,m=[],x=null,p=!1,A=null,v=null,w=null,y=null,T=null,_=null,g=null,S=new Nt(0,0,0),C=0,E=!1,D=null,U=null,B=null,G=null,W=null,q.set(0,0,n.canvas.width,n.canvas.height),k.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:z,disable:ut,bindFramebuffer:Ht,getBoundFramebuffer:wt,drawBuffers:Ft,useProgram:$t,setBlending:dt,setMaterial:_t,setFlipSided:mt,setCullFace:Vt,setLineWidth:It,setPolygonOffset:ne,setScissorTest:ie,activeTexture:Wt,bindTexture:L,unbindTexture:Se,compressedTexImage2D:ee,compressedTexImage3D:ge,texImage2D:X,texImage3D:lt,pixelStorei:xt,getParameter:rt,updateUBOMapping:it,uniformBlockBinding:vt,texStorage2D:R,texStorage3D:b,texSubImage2D:gt,texSubImage3D:Ne,compressedTexSubImage2D:zt,compressedTexSubImage3D:jt,scissor:yt,viewport:nt,reset:Lt}}function _M(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,x=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(R,b){return p?new OffscreenCanvas(R,b):Va("canvas")}function v(R,b,X){let lt=1,rt=jt(R);if((rt.width>X||rt.height>X)&&(lt=X/Math.max(rt.width,rt.height)),lt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let xt=Math.floor(lt*rt.width),yt=Math.floor(lt*rt.height);d===void 0&&(d=A(xt,yt));let nt=b?A(xt,yt):d;return nt.width=xt,nt.height=yt,nt.getContext("2d").drawImage(R,0,0,xt,yt),Jt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+xt+"x"+yt+")."),nt}else return"data"in R&&Jt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),R;return R}function w(R){return R.type===wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){n.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(R,b,X,lt,rt,xt=!1){if(R!==null){if(n[R]!==void 0)return n[R];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let yt;lt&&(yt=t.get("EXT_texture_norm16"),yt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=b;if(b===n.RED&&(X===n.FLOAT&&(nt=n.R32F),X===n.HALF_FLOAT&&(nt=n.R16F),X===n.UNSIGNED_BYTE&&(nt=n.R8),X===n.UNSIGNED_SHORT&&yt&&(nt=yt.R16_EXT),X===n.SHORT&&yt&&(nt=yt.R16_SNORM_EXT)),b===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.R8UI),X===n.UNSIGNED_SHORT&&(nt=n.R16UI),X===n.UNSIGNED_INT&&(nt=n.R32UI),X===n.BYTE&&(nt=n.R8I),X===n.SHORT&&(nt=n.R16I),X===n.INT&&(nt=n.R32I)),b===n.RG&&(X===n.FLOAT&&(nt=n.RG32F),X===n.HALF_FLOAT&&(nt=n.RG16F),X===n.UNSIGNED_BYTE&&(nt=n.RG8),X===n.UNSIGNED_SHORT&&yt&&(nt=yt.RG16_EXT),X===n.SHORT&&yt&&(nt=yt.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.RG8UI),X===n.UNSIGNED_SHORT&&(nt=n.RG16UI),X===n.UNSIGNED_INT&&(nt=n.RG32UI),X===n.BYTE&&(nt=n.RG8I),X===n.SHORT&&(nt=n.RG16I),X===n.INT&&(nt=n.RG32I)),b===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),X===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),X===n.UNSIGNED_INT&&(nt=n.RGB32UI),X===n.BYTE&&(nt=n.RGB8I),X===n.SHORT&&(nt=n.RGB16I),X===n.INT&&(nt=n.RGB32I)),b===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),X===n.UNSIGNED_INT&&(nt=n.RGBA32UI),X===n.BYTE&&(nt=n.RGBA8I),X===n.SHORT&&(nt=n.RGBA16I),X===n.INT&&(nt=n.RGBA32I)),b===n.RGB&&(X===n.UNSIGNED_SHORT&&yt&&(nt=yt.RGB16_EXT),X===n.SHORT&&yt&&(nt=yt.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),b===n.RGBA){let it=xt?Ga:me.getTransfer(rt);X===n.FLOAT&&(nt=n.RGBA32F),X===n.HALF_FLOAT&&(nt=n.RGBA16F),X===n.UNSIGNED_BYTE&&(nt=it===Me?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&yt&&(nt=yt.RGBA16_EXT),X===n.SHORT&&yt&&(nt=yt.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function g(R,b){let X;return R?b===null||b===ci||b===ir?X=n.DEPTH24_STENCIL8:b===wn?X=n.DEPTH32F_STENCIL8:b===ea&&(X=n.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ci||b===ir?X=n.DEPTH_COMPONENT24:b===wn?X=n.DEPTH_COMPONENT32F:b===ea&&(X=n.DEPTH_COMPONENT16),X}function S(R,b){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==Te&&R.minFilter!==on?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function C(R){let b=new WeakRef(R);i.get(R).__ref=b,m.add(b),x.register(R,b,b)}function E(R){let b=i.get(R).__ref;b!==void 0&&(m.delete(b),x.unregister(b))}function D(R){B(R.target)}function U(R){G(R.target)}function B(R){R.removeEventListener("dispose",D),E(R),O(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function G(R){R.removeEventListener("dispose",U),E(R),V(R)}function W(){for(let R of m){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?G(b):B(b))}m.clear(),u.clear()}function O(R){let b=i.get(R);if(b.__webglInit===void 0)return;let X=R.source,lt=f.get(X);if(lt){let rt=lt[b.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&F(R),Object.keys(lt).length===0&&f.delete(X)}i.remove(R)}function F(R){let b=i.get(R);n.deleteTexture(b.__webglTexture);let X=R.source,lt=f.get(X);delete lt[b.__cacheKey],a.memory.textures--}function V(R){let b=i.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let X=R.depthTexture;if(X&&X.renderTarget===R&&B(X),R.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(b.__webglFramebuffer[rt]))for(let xt=0;xt<b.__webglFramebuffer[rt].length;xt++)n.deleteFramebuffer(b.__webglFramebuffer[rt][xt]);else n.deleteFramebuffer(b.__webglFramebuffer[rt]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[rt])}else{if(Array.isArray(b.__webglFramebuffer))for(let rt=0;rt<b.__webglFramebuffer.length;rt++)n.deleteFramebuffer(b.__webglFramebuffer[rt]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let rt=0;rt<b.__webglColorRenderbuffer.length;rt++)b.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[rt]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let lt=R.textures;for(let rt=0,xt=lt.length;rt<xt;rt++){let yt=i.get(lt[rt]);yt.__webglTexture&&(n.deleteTexture(yt.__webglTexture),a.memory.textures--),i.remove(lt[rt])}i.remove(R)}let H=0;function Q(){H=0}function st(){return H}function pt(R){H=R}function et(){let R=H;return R>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,R}function q(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function k(R,b){let X=i.get(R);if(R.isVideoTexture&&Ne(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let lt=R.image;if(lt===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(X,R,b);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+b)}function tt(R,b){let X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){dt(X,R,b);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+b)}function j(R,b){let X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){dt(X,R,b);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+b)}function z(R,b){let X=i.get(R);if(R.version>0&&X.__version!==R.version){_t(X,R,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+b)}let ut={[os]:n.REPEAT,[Zn]:n.CLAMP_TO_EDGE,[Hl]:n.MIRRORED_REPEAT},Ht={[Te]:n.NEAREST,[mc]:n.NEAREST_MIPMAP_NEAREST,[Vu]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[Jp]:n.LINEAR_MIPMAP_NEAREST,[nr]:n.LINEAR_MIPMAP_LINEAR},wt={[$p]:n.NEVER,[Ku]:n.ALWAYS,[t0]:n.LESS,[Qu]:n.LEQUAL,[e0]:n.EQUAL,[ju]:n.GEQUAL,[n0]:n.GREATER,[i0]:n.NOTEQUAL};function Ft(R,b){let X=b.magFilter,lt=b.minFilter;if(b.type===wn&&b.format!==yi&&b.format!==Si&&t.has("OES_texture_float_linear")===!1&&((X!==Te||lt!==Te&&lt!==mc)&&xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Te,lt=lt!==Te&&lt!==on&&b.mipmaps.length>0?mc:Te),n.texParameteri(R,n.TEXTURE_WRAP_S,ut[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ut[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ut[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ht[X]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ht[lt]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,wt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Te||b.minFilter!==Vu&&b.minFilter!==nr||b.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function $t(R,b){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",D),C(b));let lt=b.source,rt=f.get(lt);rt===void 0&&(rt={},f.set(lt,rt));let xt=q(b);if(xt!==R.__cacheKey){rt[xt]===void 0&&(rt[xt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),rt[xt].usedTimes++;let yt=rt[R.__cacheKey];yt!==void 0&&(rt[R.__cacheKey].usedTimes--,yt.usedTimes===0&&F(b)),R.__cacheKey=xt,R.__webglTexture=rt[xt].texture}return X}function K(R,b,X){return Math.floor(Math.floor(R/X)/b)}function ft(R,b,X,lt){let xt=R.updateRanges;if(xt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,X,lt,b.data);else{xt.sort((Lt,P)=>Lt.start-P.start);let yt=0;for(let Lt=1;Lt<xt.length;Lt++){let P=xt[yt],$=xt[Lt],ct=P.start+P.count,At=K($.start,b.width,4),Et=K(P.start,b.width,4);$.start<=ct+1&&At===Et&&K($.start+$.count-1,b.width,4)===At?P.count=Math.max(P.count,$.start+$.count-P.start):(++yt,xt[yt]=$)}xt.length=yt+1;let nt=e.getParameter(n.UNPACK_ROW_LENGTH),it=e.getParameter(n.UNPACK_SKIP_PIXELS),vt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Lt=0,P=xt.length;Lt<P;Lt++){let $=xt[Lt],ct=Math.floor($.start/4),At=Math.ceil($.count/4),Et=ct%b.width,Tt=Math.floor(ct/b.width),qt=At,ht=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(n.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(n.TEXTURE_2D,0,Et,Tt,qt,ht,X,lt,b.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,nt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,it),e.pixelStorei(n.UNPACK_SKIP_ROWS,vt)}}function dt(R,b,X){let lt=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(lt=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(lt=n.TEXTURE_3D);let rt=$t(R,b),xt=b.source;e.bindTexture(lt,R.__webglTexture,n.TEXTURE0+X);let yt=i.get(xt);if(xt.version!==yt.__version||rt===!0){if(e.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ht=me.getPrimaries(me.workingColorSpace),ae=b.colorSpace===Zi?null:me.getPrimaries(b.colorSpace),kt=b.colorSpace===Zi||ht===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let it=v(b.image,!1,s.maxTextureSize);it=zt(b,it);let vt=r.convert(b.format,b.colorSpace),Lt=r.convert(b.type),P=_(b.internalFormat,vt,Lt,b.normalized,b.colorSpace,b.isVideoTexture);Ft(lt,b);let $,ct=b.mipmaps,At=b.isVideoTexture!==!0,Et=yt.__version===void 0||rt===!0,Tt=xt.dataReady,qt=S(b,it);if(b.isDepthTexture)P=g(b.format===Si,b.type),Et&&(At?e.texStorage2D(n.TEXTURE_2D,1,P,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,P,it.width,it.height,0,vt,Lt,null));else if(b.isDataTexture)if(ct.length>0){At&&Et&&e.texStorage2D(n.TEXTURE_2D,qt,P,ct[0].width,ct[0].height);for(let ht=0,ae=ct.length;ht<ae;ht++)$=ct[ht],At?Tt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,$.width,$.height,vt,Lt,$.data):e.texImage2D(n.TEXTURE_2D,ht,P,$.width,$.height,0,vt,Lt,$.data);b.generateMipmaps=!1}else At?(Et&&e.texStorage2D(n.TEXTURE_2D,qt,P,it.width,it.height),Tt&&ft(b,it,vt,Lt)):e.texImage2D(n.TEXTURE_2D,0,P,it.width,it.height,0,vt,Lt,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){At&&Et&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,P,ct[0].width,ct[0].height,it.depth);for(let ht=0,ae=ct.length;ht<ae;ht++)if($=ct[ht],b.format!==ui)if(vt!==null)if(At){if(Tt)if(b.layerUpdates.size>0){let kt=rd($.width,$.height,b.format,b.type);for(let Rt of b.layerUpdates){let ce=$.data.subarray(Rt*kt/$.data.BYTES_PER_ELEMENT,(Rt+1)*kt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,Rt,$.width,$.height,1,vt,ce)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,$.width,$.height,it.depth,vt,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ht,P,$.width,$.height,it.depth,0,$.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Tt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,$.width,$.height,it.depth,vt,Lt,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ht,P,$.width,$.height,it.depth,0,vt,Lt,$.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{At&&Et&&e.texStorage2D(n.TEXTURE_2D,qt,P,ct[0].width,ct[0].height);for(let ht=0,ae=ct.length;ht<ae;ht++)$=ct[ht],b.format!==ui?vt!==null?At?Tt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ht,0,0,$.width,$.height,vt,$.data):e.compressedTexImage2D(n.TEXTURE_2D,ht,P,$.width,$.height,0,$.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Tt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,$.width,$.height,vt,Lt,$.data):e.texImage2D(n.TEXTURE_2D,ht,P,$.width,$.height,0,vt,Lt,$.data)}else if(b.isDataArrayTexture)if(At){if(Et&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,P,it.width,it.height,it.depth),Tt)if(b.layerUpdates.size>0){let ht=rd(it.width,it.height,b.format,b.type);for(let ae of b.layerUpdates){let kt=it.data.subarray(ae*ht/it.data.BYTES_PER_ELEMENT,(ae+1)*ht/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ae,it.width,it.height,1,vt,Lt,kt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,vt,Lt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,P,it.width,it.height,it.depth,0,vt,Lt,it.data);else if(b.isData3DTexture)At?(Et&&e.texStorage3D(n.TEXTURE_3D,qt,P,it.width,it.height,it.depth),Tt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,vt,Lt,it.data)):e.texImage3D(n.TEXTURE_3D,0,P,it.width,it.height,it.depth,0,vt,Lt,it.data);else if(b.isFramebufferTexture){if(Et)if(At)e.texStorage2D(n.TEXTURE_2D,qt,P,it.width,it.height);else{let ht=it.width,ae=it.height;for(let kt=0;kt<qt;kt++)e.texImage2D(n.TEXTURE_2D,kt,P,ht,ae,0,vt,Lt,null),ht>>=1,ae>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ht=n.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==ht){ht.appendChild(it),u.add(b),ht.onpaint=ce=>{let Xe=ce.changedElements;for(let ei of u)Xe.includes(ei.image)&&(ei.needsUpdate=!0)},ht.requestPaint();return}let ae;try{ae=ht.getElementImageDefaultSize(it)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;ht.requestPaint();return}let kt=Math.ceil(ae.width),Rt=Math.ceil(ae.height);if(kt===0||Rt===0)return;(Et||R.__width!==kt||R.__height!==Rt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,kt,Rt,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=kt,R.__height=Rt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,it,{width:kt,height:Rt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ct.length>0){if(At&&Et){let ht=jt(ct[0]);e.texStorage2D(n.TEXTURE_2D,qt,P,ht.width,ht.height)}for(let ht=0,ae=ct.length;ht<ae;ht++)$=ct[ht],At?Tt&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,vt,Lt,$):e.texImage2D(n.TEXTURE_2D,ht,P,vt,Lt,$);b.generateMipmaps=!1}else if(At){if(Et){let ht=jt(it);e.texStorage2D(n.TEXTURE_2D,qt,P,ht.width,ht.height)}Tt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,Lt,it)}else e.texImage2D(n.TEXTURE_2D,0,P,vt,Lt,it);w(b)&&b.mipmapsAutoUpdate===!0&&y(lt),yt.__version=xt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function _t(R,b,X){if(b.image.length!==6)return;let lt=$t(R,b),rt=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+X);let xt=i.get(rt);if(rt.version!==xt.__version||lt===!0){e.activeTexture(n.TEXTURE0+X);let yt=me.getPrimaries(me.workingColorSpace),nt=b.colorSpace===Zi?null:me.getPrimaries(b.colorSpace),it=b.colorSpace===Zi||yt===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let vt=b.isCompressedTexture||b.image[0].isCompressedTexture,Lt=b.image[0]&&b.image[0].isDataTexture,P=[];for(let Rt=0;Rt<6;Rt++)!vt&&!Lt?P[Rt]=v(b.image[Rt],!0,s.maxCubemapSize):P[Rt]=Lt?b.image[Rt].image:b.image[Rt],P[Rt]=zt(b,P[Rt]);let $=P[0],ct=r.convert(b.format,b.colorSpace),At=r.convert(b.type),Et=_(b.internalFormat,ct,At,b.normalized,b.colorSpace),Tt=b.isVideoTexture!==!0,qt=xt.__version===void 0||lt===!0,ht=rt.dataReady,ae=S(b,$);Ft(n.TEXTURE_CUBE_MAP,b);let kt;if(b.isDepthTexture){if(Et=g(b.format===Si,b.type),qt)if(Tt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Et,$.width,$.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Et,$.width,$.height,0,ct,At,null)}else if(vt){Tt&&qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ae,Et,$.width,$.height);for(let Rt=0;Rt<6;Rt++){kt=P[Rt].mipmaps;for(let ce=0;ce<kt.length;ce++){let Xe=kt[ce];b.format!==ui?ct!==null?Tt?ht&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce,0,0,Xe.width,Xe.height,ct,Xe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce,Et,Xe.width,Xe.height,0,Xe.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce,0,0,Xe.width,Xe.height,ct,At,Xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce,Et,Xe.width,Xe.height,0,ct,At,Xe.data)}}}else{if(kt=b.mipmaps,Tt&&qt){kt.length>0&&ae++;let Rt=jt(P[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ae,Et,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(Lt){Tt?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,P[Rt].width,P[Rt].height,ct,At,P[Rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Et,P[Rt].width,P[Rt].height,0,ct,At,P[Rt].data);for(let ce=0;ce<kt.length;ce++){let ei=kt[ce].image[Rt].image;Tt?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce+1,0,0,ei.width,ei.height,ct,At,ei.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce+1,Et,ei.width,ei.height,0,ct,At,ei.data)}}else{Tt?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,ct,At,P[Rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Et,ct,At,P[Rt]);for(let ce=0;ce<kt.length;ce++){let Xe=kt[ce];Tt?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce+1,0,0,ct,At,Xe.image[Rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce+1,Et,ct,At,Xe.image[Rt])}}}w(b)&&b.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),xt.__version=rt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function mt(R,b,X,lt,rt,xt){let yt=r.convert(X.format,X.colorSpace),nt=r.convert(X.type),it=_(X.internalFormat,yt,nt,X.normalized,X.colorSpace),vt=i.get(b),Lt=i.get(X);if(Lt.__renderTarget=b,!vt.__hasExternalTextures){let P=Math.max(1,b.width>>xt),$=Math.max(1,b.height>>xt);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,xt,it,P,$,b.depth,0,yt,nt,null):e.texImage2D(rt,xt,it,P,$,0,yt,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),gt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,rt,Lt.__webglTexture,0,ge(b)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,lt,rt,Lt.__webglTexture,xt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Vt(R,b,X){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){let lt=b.depthTexture,rt=lt&&lt.isDepthTexture?lt.type:null,xt=g(b.stencilBuffer,rt),yt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;gt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge(b),xt,b.width,b.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge(b),xt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,xt,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,R)}else{let lt=b.textures;for(let rt=0;rt<lt.length;rt++){let xt=lt[rt],yt=r.convert(xt.format,xt.colorSpace),nt=r.convert(xt.type),it=_(xt.internalFormat,yt,nt,xt.normalized,xt.colorSpace);gt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge(b),it,b.width,b.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge(b),it,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,it,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function It(R,b,X){let lt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=i.get(b.depthTexture);rt.__renderTarget=b;let xt=lt?b.depthTexture.image[0]:b.depthTexture.image;(!rt.__webglTexture||xt.width!==b.width||xt.height!==b.height)&&(xt.width=b.width,xt.height=b.height,b.depthTexture.needsUpdate=!0),lt?z(b.depthTexture,0):k(b.depthTexture,0);let yt=rt.__webglTexture,nt=ge(b),it=lt?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,vt=b.depthTexture.format===Si?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===yi)gt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,it,yt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,vt,it,yt,0);else if(b.depthTexture.format===Si)gt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,it,yt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,vt,it,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(R){let b=i.get(R),X=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let lt=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),lt){let rt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,lt.removeEventListener("dispose",rt)};lt.addEventListener("dispose",rt),b.__depthDisposeCallback=rt}b.__boundDepthTexture=lt}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(X)for(let lt=0;lt<6;lt++)It(b.__webglFramebuffer[lt],R,lt);else R.texture.mipmaps.length>0?It(b.__webglFramebuffer[0],R,0):It(b.__webglFramebuffer,R,0);else if(X){b.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[lt]),b.__webglDepthbuffer[lt]===void 0)b.__webglDepthbuffer[lt]=n.createRenderbuffer(),Vt(b.__webglDepthbuffer[lt],R,!1);else{let rt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=b.__webglDepthbuffer[lt];n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,xt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Vt(b.__webglDepthbuffer,R,!1);else{let rt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,xt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(R,b,X){let lt=i.get(R);b!==void 0&&mt(lt.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&ne(R)}function Wt(R){let b=R.texture,X=i.get(R),lt=i.get(b);R.addEventListener("dispose",U),C(R);let rt=R.textures,xt=R.isWebGLCubeRenderTarget===!0,yt=rt.length>1;if(yt||(lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture()),lt.__version=b.version,a.memory.textures++),xt){X.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(b.mipmaps.length>0){X.__webglFramebuffer[nt]=[];for(let it=0;it<b.mipmaps.length;it++)X.__webglFramebuffer[nt][it]=n.createFramebuffer()}else X.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(b.mipmaps.length>0){X.__webglFramebuffer=[];for(let nt=0;nt<b.mipmaps.length;nt++)X.__webglFramebuffer[nt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(yt)for(let nt=0,it=rt.length;nt<it;nt++){let vt=i.get(rt[nt]);vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&gt(R)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let nt=0;nt<rt.length;nt++){let it=rt[nt];X.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[nt]);let vt=r.convert(it.format,it.colorSpace),Lt=r.convert(it.type),P=_(it.internalFormat,vt,Lt,it.normalized,it.colorSpace,R.isXRRenderTarget===!0),$=ge(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,P,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,X.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Vt(X.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xt){e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture),Ft(n.TEXTURE_CUBE_MAP,b);for(let nt=0;nt<6;nt++)if(b.mipmaps.length>0)for(let it=0;it<b.mipmaps.length;it++)mt(X.__webglFramebuffer[nt][it],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else mt(X.__webglFramebuffer[nt],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);w(b)?y(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let nt=0,it=rt.length;nt<it;nt++){let vt=rt[nt],Lt=i.get(vt),P=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(P,Lt.__webglTexture),Ft(P,vt),mt(X.__webglFramebuffer,R,vt,n.COLOR_ATTACHMENT0+nt,P,0),w(vt)&&y(P)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(nt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,lt.__webglTexture),Ft(nt,b),b.mipmaps.length>0)for(let it=0;it<b.mipmaps.length;it++)mt(X.__webglFramebuffer[it],R,b,n.COLOR_ATTACHMENT0,nt,it);else mt(X.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,nt,0);w(b)?y(nt):b.mipmaps.length>0&&n.texParameteri(nt,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ne(R)}function L(R){let b=R.textures;for(let X=0,lt=b.length;X<lt;X++){let rt=b[X];if(w(rt)&&rt.mipmapsAutoUpdate===!0){let xt=T(R),yt=i.get(rt).__webglTexture;e.bindTexture(xt,yt),y(xt),e.unbindTexture()}}}let Se=[];function ee(R){if(R.samples>0){if(gt(R)===!1){let b=R.textures,X=R.width,lt=R.height,rt=n.COLOR_BUFFER_BIT,xt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=i.get(R),nt=b.length>1;if(nt)for(let vt=0;vt<b.length;vt++)e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let vt=0;vt<b.length;vt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);let Lt=i.get(b[vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Lt,0)}n.blitFramebuffer(0,0,X,lt,0,0,X,lt,rt,n.NEAREST),l===!0&&(Se.length=0,Se.push(n.COLOR_ATTACHMENT0+vt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Se.push(xt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Se))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let vt=0;vt<b.length;vt++){e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);let Lt=i.get(b[vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,Lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ge(R){return Math.min(s.maxSamples,R.samples)}function gt(R){let b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ne(R){let b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function zt(R,b){let X=R.colorSpace,lt=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==za&&X!==Zi&&(me.getTransfer(X)===Me?(lt!==ui||rt!==Cn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",X)),b}function jt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=et,this.resetTextureUnits=Q,this.getTextureUnits=st,this.setTextureUnits=pt,this.setTexture2D=k,this.setTexture2DArray=tt,this.setTexture3D=j,this.setTextureCube=z,this.rebindTextures=ie,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=gt,this.dispose=W}function EM(n,t){function e(i,s=Zi){let r,a=me.getTransfer(s);if(i===Cn)return n.UNSIGNED_BYTE;if(i===gc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wu)return n.BYTE;if(i===Xu)return n.SHORT;if(i===ea)return n.UNSIGNED_SHORT;if(i===Ac)return n.INT;if(i===ci)return n.UNSIGNED_INT;if(i===wn)return n.FLOAT;if(i===hi)return n.HALF_FLOAT;if(i===qu)return n.ALPHA;if(i===Ju)return n.RGB;if(i===ui)return n.RGBA;if(i===yi)return n.DEPTH_COMPONENT;if(i===Si)return n.DEPTH_STENCIL;if(i===gs)return n.RED;if(i===vc)return n.RED_INTEGER;if(i===xs)return n.RG;if(i===yc)return n.RG_INTEGER;if(i===bc)return n.RGBA_INTEGER;if(i===xo||i===vo||i===yo||i===bo)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mc||i===Sc||i===wc||i===_c)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ec||i===Tc||i===Rc||i===Cc||i===Pc||i===Mo||i===Ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ec||i===Tc)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Rc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Cc)return r.COMPRESSED_R11_EAC;if(i===Pc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Mo)return r.COMPRESSED_RG11_EAC;if(i===Ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Lc||i===Dc||i===Bc||i===Nc||i===Fc||i===Uc||i===Oc||i===kc||i===Hc||i===zc||i===Gc||i===Vc||i===Wc||i===Xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Lc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Oc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yc||i===Zc||i===qc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Yc)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jc||i===Qc||i===So||i===jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Jc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===So)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ir?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var TM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RM=`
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

}`,yd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new $a(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Hn({vertexShader:TM,fragmentShader:RM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bd=class extends bi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",p=new yd,A={},v=e.getContextAttributes(),w=null,y=null,T=[],_=[],g=new at,S=null,C=null,E=new Mn;E.viewport=new Re;let D=new Mn;D.viewport=new Re;let U=[E,D],B=new fc,G=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let k=T[q];return k===void 0&&(k=new Vr,T[q]=k),k.getTargetRaySpace()},this.getControllerGrip=function(q){let k=T[q];return k===void 0&&(k=new Vr,T[q]=k),k.getGripSpace()},this.getHand=function(q){let k=T[q];return k===void 0&&(k=new Vr,T[q]=k),k.getHandSpace()};function O(q){let k=_.indexOf(q.inputSource);if(k===-1)return;let tt=T[k];tt!==void 0&&(tt.update(q.inputSource,q.frame,c||a),tt.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",V);for(let q=0;q<T.length;q++){let k=_[q];k!==null&&(_[q]=null,T[q].disconnect(k))}G=null,W=null,p.reset();for(let q in A)delete A[q];if(t.setRenderTarget(w),f=null,d=null,u=null,s=null,y=null,et.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),C!==null){let q=C.camera;q.fov=C.fov,q.zoom=C.zoom,q.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",F),s.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,j=null,z=null;v.depth&&(z=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=v.stencil?Si:yi,j=v.stencil?ir:ci);let ut={colorFormat:e.RGBA8,depthFormat:z,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ut),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Fn(d.textureWidth,d.textureHeight,{format:ui,type:Cn,depthTexture:new zi(d.textureWidth,d.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let tt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Fn(f.framebufferWidth,f.framebufferHeight,{format:ui,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),et.setContext(s),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function V(q){for(let k=0;k<q.removed.length;k++){let tt=q.removed[k],j=_.indexOf(tt);j>=0&&(_[j]=null,T[j].disconnect(tt))}for(let k=0;k<q.added.length;k++){let tt=q.added[k],j=_.indexOf(tt);if(j===-1){for(let ut=0;ut<T.length;ut++)if(ut>=_.length){_.push(tt),j=ut;break}else if(_[ut]===null){_[ut]=tt,j=ut;break}if(j===-1)break}let z=T[j];z&&z.connect(tt)}}function H(q,k){k===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(k.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let k=q.near,tt=q.far;p.texture!==null&&(p.depthNear>0&&(k=p.depthNear),p.depthFar>0&&(tt=p.depthFar)),B.near=D.near=E.near=k,B.far=D.far=E.far=tt,(G!==B.near||W!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),G=B.near,W=B.far),B.layers.mask=q.layers.mask|6,E.layers.mask=B.layers.mask&-5,D.layers.mask=B.layers.mask&-3;let j=q.parent,z=B.cameras;H(B,j);for(let ut=0;ut<z.length;ut++)H(z[ut],j);B.projectionMatrix.copy(E.projectionMatrix),B.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&q.isPerspectiveCamera&&(C={camera:q,fov:q.fov,zoom:q.zoom}),Q(q,B,j)};function Q(q,k,tt){tt===null?q.matrix.copy(k.matrixWorld):(q.matrix.copy(tt.matrixWorld),q.matrix.invert(),q.matrix.multiply(k.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(k.projectionMatrix),q.projectionMatrixInverse.copy(k.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Gl*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(q){return A[q]};let st=null;function pt(q,k){if(h=k.getViewerPose(c||a),m=k,h!==null){let tt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let j=!1;tt.length!==B.cameras.length&&(B.cameras.length=0,j=!0);for(let wt=0;wt<tt.length;wt++){let Ft=tt[wt],$t=null;if(f!==null)$t=f.getViewport(Ft);else{let ft=u.getViewSubImage(d,Ft);$t=ft.viewport,wt===0&&(t.setRenderTargetTextures(y,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(y))}let K=U[wt];K===void 0&&(K=new Mn,K.layers.enable(wt),K.viewport=new Re,U[wt]=K),K.matrix.fromArray(Ft.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Ft.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set($t.x,$t.y,$t.width,$t.height),wt===0&&(B.matrix.copy(K.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),j===!0&&B.cameras.push(K)}let z=s.enabledFeatures;if(z&&z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let wt=u.getDepthInformation(tt[0]);wt&&wt.isValid&&wt.texture&&p.init(wt,s.renderState)}if(z&&z.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let wt=0;wt<tt.length;wt++){let Ft=tt[wt].camera;if(Ft){let $t=A[Ft];$t||($t=new $a,A[Ft]=$t);let K=u.getCameraImage(Ft);$t.sourceTexture=K}}}}for(let tt=0;tt<T.length;tt++){let j=_[tt],z=T[tt];j!==null&&z!==void 0&&z.update(j,k,c||a)}st&&st(q,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),m=null}let et=new H0;et.setAnimationLoop(pt),this.setAnimationLoop=function(q){st=q},this.dispose=function(){}}},CM=new oe,Q0=new Kt;Q0.set(-1,0,0,0,1,0,0,0,1);function PM(n,t){function e(p,A){p.matrixAutoUpdate===!0&&p.updateMatrix(),A.value.copy(p.matrix)}function i(p,A){A.color.getRGB(p.fogColor.value,nd(n)),A.isFog?(p.fogNear.value=A.near,p.fogFar.value=A.far):A.isFogExp2&&(p.fogDensity.value=A.density)}function s(p,A,v,w,y){A.isNodeMaterial?A.uniformsNeedUpdate=!1:A.isMeshBasicMaterial?r(p,A):A.isMeshLambertMaterial?(r(p,A),A.envMap&&(p.envMapIntensity.value=A.envMapIntensity)):A.isMeshToonMaterial?(r(p,A),u(p,A)):A.isMeshPhongMaterial?(r(p,A),h(p,A),A.envMap&&(p.envMapIntensity.value=A.envMapIntensity)):A.isMeshStandardMaterial?(r(p,A),d(p,A),A.isMeshPhysicalMaterial&&f(p,A,y)):A.isMeshMatcapMaterial?(r(p,A),m(p,A)):A.isMeshDepthMaterial?r(p,A):A.isMeshDistanceMaterial?(r(p,A),x(p,A)):A.isMeshNormalMaterial?r(p,A):A.isLineBasicMaterial?(a(p,A),A.isLineDashedMaterial&&o(p,A)):A.isPointsMaterial?l(p,A,v,w):A.isSpriteMaterial?c(p,A):A.isShadowMaterial?(p.color.value.copy(A.color),p.opacity.value=A.opacity):A.isShaderMaterial&&(A.uniformsNeedUpdate=!1)}function r(p,A){p.opacity.value=A.opacity,A.color&&p.diffuse.value.copy(A.color),A.emissive&&p.emissive.value.copy(A.emissive).multiplyScalar(A.emissiveIntensity),A.map&&(p.map.value=A.map,e(A.map,p.mapTransform)),A.alphaMap&&(p.alphaMap.value=A.alphaMap,e(A.alphaMap,p.alphaMapTransform)),A.bumpMap&&(p.bumpMap.value=A.bumpMap,e(A.bumpMap,p.bumpMapTransform),p.bumpScale.value=A.bumpScale,A.side===Ve&&(p.bumpScale.value*=-1)),A.normalMap&&(p.normalMap.value=A.normalMap,e(A.normalMap,p.normalMapTransform),p.normalScale.value.copy(A.normalScale),A.side===Ve&&p.normalScale.value.negate()),A.displacementMap&&(p.displacementMap.value=A.displacementMap,e(A.displacementMap,p.displacementMapTransform),p.displacementScale.value=A.displacementScale,p.displacementBias.value=A.displacementBias),A.emissiveMap&&(p.emissiveMap.value=A.emissiveMap,e(A.emissiveMap,p.emissiveMapTransform)),A.specularMap&&(p.specularMap.value=A.specularMap,e(A.specularMap,p.specularMapTransform)),A.alphaTest>0&&(p.alphaTest.value=A.alphaTest);let v=t.get(A),w=v.envMap,y=v.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(CM.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Q0),p.reflectivity.value=A.reflectivity,p.ior.value=A.ior,p.refractionRatio.value=A.refractionRatio),A.lightMap&&(p.lightMap.value=A.lightMap,p.lightMapIntensity.value=A.lightMapIntensity,e(A.lightMap,p.lightMapTransform)),A.aoMap&&(p.aoMap.value=A.aoMap,p.aoMapIntensity.value=A.aoMapIntensity,e(A.aoMap,p.aoMapTransform))}function a(p,A){p.diffuse.value.copy(A.color),p.opacity.value=A.opacity,A.map&&(p.map.value=A.map,e(A.map,p.mapTransform))}function o(p,A){p.dashSize.value=A.dashSize,p.totalSize.value=A.dashSize+A.gapSize,p.scale.value=A.scale}function l(p,A,v,w){p.diffuse.value.copy(A.color),p.opacity.value=A.opacity,p.size.value=A.size*v,p.scale.value=w*.5,A.map&&(p.map.value=A.map,e(A.map,p.uvTransform)),A.alphaMap&&(p.alphaMap.value=A.alphaMap,e(A.alphaMap,p.alphaMapTransform)),A.alphaTest>0&&(p.alphaTest.value=A.alphaTest)}function c(p,A){p.diffuse.value.copy(A.color),p.opacity.value=A.opacity,p.rotation.value=A.rotation,A.map&&(p.map.value=A.map,e(A.map,p.mapTransform)),A.alphaMap&&(p.alphaMap.value=A.alphaMap,e(A.alphaMap,p.alphaMapTransform)),A.alphaTest>0&&(p.alphaTest.value=A.alphaTest)}function h(p,A){p.specular.value.copy(A.specular),p.shininess.value=Math.max(A.shininess,1e-4)}function u(p,A){A.gradientMap&&(p.gradientMap.value=A.gradientMap)}function d(p,A){p.metalness.value=A.metalness,A.metalnessMap&&(p.metalnessMap.value=A.metalnessMap,e(A.metalnessMap,p.metalnessMapTransform)),p.roughness.value=A.roughness,A.roughnessMap&&(p.roughnessMap.value=A.roughnessMap,e(A.roughnessMap,p.roughnessMapTransform)),A.envMap&&(p.envMapIntensity.value=A.envMapIntensity)}function f(p,A,v){p.ior.value=A.ior,A.diffuseRoughness>0&&(p.diffuseRoughness.value=A.diffuseRoughness,A.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=A.diffuseRoughnessMap,e(A.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),A.sheen>0&&(p.sheenColor.value.copy(A.sheenColor).multiplyScalar(A.sheen),p.sheenRoughness.value=A.sheenRoughness,A.sheenColorMap&&(p.sheenColorMap.value=A.sheenColorMap,e(A.sheenColorMap,p.sheenColorMapTransform)),A.sheenRoughnessMap&&(p.sheenRoughnessMap.value=A.sheenRoughnessMap,e(A.sheenRoughnessMap,p.sheenRoughnessMapTransform))),A.clearcoat>0&&(p.clearcoat.value=A.clearcoat,p.clearcoatRoughness.value=A.clearcoatRoughness,A.clearcoatMap&&(p.clearcoatMap.value=A.clearcoatMap,e(A.clearcoatMap,p.clearcoatMapTransform)),A.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=A.clearcoatRoughnessMap,e(A.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),A.clearcoatNormalMap&&(p.clearcoatNormalMap.value=A.clearcoatNormalMap,e(A.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(A.clearcoatNormalScale),A.side===Ve&&p.clearcoatNormalScale.value.negate())),A.dispersion>0&&(p.dispersion.value=A.dispersion),A.retroreflectivity>0&&(p.retroreflectivity.value=A.retroreflectivity),A.iridescence>0&&(p.iridescence.value=A.iridescence,p.iridescenceIOR.value=A.iridescenceIOR,p.iridescenceThicknessMinimum.value=A.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=A.iridescenceThicknessMaximum,A.iridescenceMap&&(p.iridescenceMap.value=A.iridescenceMap,e(A.iridescenceMap,p.iridescenceMapTransform)),A.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=A.iridescenceThicknessMap,e(A.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),A.transmission>0&&(p.transmission.value=A.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),A.transmissionMap&&(p.transmissionMap.value=A.transmissionMap,e(A.transmissionMap,p.transmissionMapTransform)),p.thickness.value=A.thickness,A.thicknessMap&&(p.thicknessMap.value=A.thicknessMap,e(A.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=A.attenuationDistance,p.attenuationColor.value.copy(A.attenuationColor)),A.anisotropy>0&&(p.anisotropyVector.value.set(A.anisotropy*Math.cos(A.anisotropyRotation),A.anisotropy*Math.sin(A.anisotropyRotation)),A.anisotropyMap&&(p.anisotropyMap.value=A.anisotropyMap,e(A.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=A.specularIntensity,p.specularColor.value.copy(A.specularColor),A.specularColorMap&&(p.specularColorMap.value=A.specularColorMap,e(A.specularColorMap,p.specularColorMapTransform)),A.specularIntensityMap&&(p.specularIntensityMap.value=A.specularIntensityMap,e(A.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,A){A.matcap&&(p.matcap.value=A.matcap)}function x(p,A){let v=t.get(A).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function IM(n,t,e,i){let s={},r={};function a(v,w){let y=w.program;i.uniformBlockBinding(v,y,s[v.id])}function o(v,w){let y=s[v.id];y===void 0&&(m(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",p));let T=w.program;i.updateUBOMapping(v,T);let _=t.render.frame;r[v.id]!==_&&(c(v),r[v.id]=_)}function l(v){let w=n.createBuffer(),y=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,y,T),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],y=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let _=0,g=y.length;_<g;_++){let S=y[_];if(Array.isArray(S))for(let C=0,E=S.length;C<E;C++)h(S[C],_,C,T);else h(S,_,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,w,y,T){if(d(v,w,y,T)===!0){let _=v.__offset,g=v.value;if(Array.isArray(g)){let S=0;for(let C=0;C<g.length;C++){let E=g[C],D=x(E,!0);u(E,v.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,v.__data)}}function u(v,w,y){typeof v=="number"||typeof v=="boolean"?w[y]=v:v.isMatrix3?(w[y]=v.elements[0],w[y+1]=v.elements[1],w[y+2]=v.elements[2],w[y+3]=0,w[y+4]=v.elements[3],w[y+5]=v.elements[4],w[y+6]=v.elements[5],w[y+7]=0,w[y+8]=v.elements[6],w[y+9]=v.elements[7],w[y+10]=v.elements[8],w[y+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-y),y):v.toArray(w,y)}function d(v,w,y,T){let _=v.value,g=w+"_"+y;if(Array.isArray(_)){T[g]===void 0&&(T[g]=[]);let S=T[g],C=!1;for(let E=0;E<_.length;E++)f(_[E],S,E)===!0&&(C=!0);return C}return f(_,T,g)}function f(v,w,y){if(w[y]===void 0)return typeof v=="number"||typeof v=="boolean"?w[y]=v:ArrayBuffer.isView(v)?w[y]=v.slice():w[y]=v.clone(),!0;{let T=w[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return w[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function m(v){let w=v.uniforms,y=0,T=16;for(let g=0,S=w.length;g<S;g++){let C=Array.isArray(w[g])?w[g]:[w[g]];for(let E=0,D=C.length;E<D;E++){let U=C[E],B=Array.isArray(U.value)?U.value:[U.value],G=Array.isArray(w[g])||Array.isArray(U.value),W=y;for(let F=0,V=B.length;F<V;F++){let H=B[F],Q=x(H,G),st=y%T,pt=st%Q.boundary,et=st+pt;y+=pt,et!==0&&T-et<Q.storage&&(y+=T-et),F===0&&(W=y),y+=Q.storage}let O=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new O((y-W)/Float32Array.BYTES_PER_ELEMENT),U.__offset=W}}let _=y%T;return _>0&&(y+=T-_),v.__size=y,v.__cache={},this}function x(v,w){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let w=v.target;w.removeEventListener("dispose",p),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function A(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:A}}var LM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function DM(){return wi===null&&(wi=new Hi(LM,16,16,xs,hi),wi.name="DFG_LUT",wi.minFilter=on,wi.magFilter=on,wi.wrapS=Zn,wi.wrapT=Zn,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var ia=class{constructor(t={}){let{canvas:e=s0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Cn}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=f,p=new Set([bc,yc,vc]),A=new Set([Cn,ci,ea,ir,gc,xc]),v=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,_=null,g=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,D=!1,U=null,B=null,G=null,W=null;this._outputColorSpace=Ue;let O=0,F=0,V=null,H=-1,Q=null,st=new Re,pt=new Re,et=null,q=new Nt(0),k=0,tt=e.width,j=e.height,z=1,ut=null,Ht=null,wt=new Re(0,0,tt,j),Ft=new Re(0,0,tt,j),$t=!1,K=new cs,ft=new Yl,dt=!1,_t=!1,mt=new oe,Vt=new I,It=new Re,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function Wt(){return V===null?z:1}let L=i;function Se(M,N){return e.getContext(M,N)}let ee,ge,gt,Ne,zt,jt,R,b,X,lt,rt,xt,yt,nt,it,vt,Lt,P,$,ct,At,Et,Tt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),L===null){let N="webgl2";if(L=Se(N,M),L===null)throw Se(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(M){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Xt("WebGLRenderer: "+M.message),M}function qt(){ee=new Wy(L),ee.init(),At=new EM(L,ee),ge=new Dy(L,ee,t,At),gt=new wM(L,ee),ge.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),B=L.createFramebuffer(),G=L.createFramebuffer(),W=L.createFramebuffer(),Ne=new Zy(L),zt=new hM,jt=new _M(L,ee,gt,zt,ge,At,Ne),R=new Vy(E),b=new Yg(L),Et=new Iy(L,b),X=new Xy(L,b,Ne,Et),lt=new Jy(L,X,b,Et,Ne),P=new qy(L,ge,jt),it=new By(zt),rt=new cM(E,R,ee,ge,Et,it),xt=new PM(E,zt),yt=new dM,nt=new xM(ee),Lt=new Py(E,R,gt,lt,m,l),vt=new SM(E,lt,ge),Tt=new IM(L,Ne,ge,gt),$=new Ly(L,ee,Ne),ct=new Yy(L,ee,Ne),Ne.programs=rt.programs,E.capabilities=ge,E.extensions=ee,E.properties=zt,E.renderLists=yt,E.shadowMap=vt,E.state=gt,E.info=Ne}x!==Cn&&(C=new jy(x,e.width,e.height,o,s,r));let ht=new bd(E,L);this.xr=ht,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let M=ee.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ee.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(M){M===void 0||M===z||(z=M,this.setSize(tt,j,!1))},this.getSize=function(M){return M.set(tt,j)},this.setSize=function(M,N,J=!0){if(ht.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=M,j=N,e.width=Math.floor(M*z),e.height=Math.floor(N*z),J===!0&&(e.style.width=M+"px",e.style.height=N+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(tt*z,j*z).floor()},this.setDrawingBufferSize=function(M,N,J){tt=M,j=N,z=J,e.width=Math.floor(M*J),e.height=Math.floor(N*J),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(x===Cn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(st)},this.getViewport=function(M){return M.copy(wt)},this.setViewport=function(M,N,J,Y){M.isVector4?wt.set(M.x,M.y,M.z,M.w):wt.set(M,N,J,Y),gt.viewport(st.copy(wt).multiplyScalar(Wt()).round())},this.getScissor=function(M){return M.copy(Ft)},this.setScissor=function(M,N,J,Y){M.isVector4?Ft.set(M.x,M.y,M.z,M.w):Ft.set(M,N,J,Y),gt.scissor(pt.copy(Ft).multiplyScalar(Wt()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(M){gt.setScissorTest($t=M)},this.setOpaqueSort=function(M){ut=M},this.setTransparentSort=function(M){Ht=M},this.getClearColor=function(M){return M.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,J=!0){let Y=0;if(M){let Z=!1;if(V!==null){let bt=V.texture.format;Z=p.has(bt)}if(Z){let bt=V.texture.type,Dt=A.has(bt),Mt=Lt.getClearColor(),Pt=Lt.getClearAlpha(),Gt=Mt.r,Qt=Mt.g,pe=Mt.b;Dt?(v[0]=Gt,v[1]=Qt,v[2]=pe,v[3]=Pt,L.clearBufferuiv(L.COLOR,0,v)):(w[0]=Gt,w[1]=Qt,w[2]=pe,w[3]=Pt,L.clearBufferiv(L.COLOR,0,w))}else Y|=L.COLOR_BUFFER_BIT}N&&(Y|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),U=M},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),C!==null&&C.dispose(),Lt.dispose(),yt.dispose(),nt.dispose(),jt.dispose(),zt.dispose(),R.dispose(),lt.dispose(),X.dispose(),Et.dispose(),Tt.dispose(),rt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",If),ht.removeEventListener("sessionend",Lf),Fs.stop()};function ae(M){M.preventDefault(),Wa("WebGLRenderer: Context Lost."),D=!0}function kt(){Wa("WebGLRenderer: Context Restored."),D=!1;let M=Ne.autoReset,N=vt.enabled,J=vt.autoUpdate,Y=vt.needsUpdate,Z=vt.type;qt(),Ne.autoReset=M,vt.enabled=N,vt.autoUpdate=J,vt.needsUpdate=Y,vt.type=Z}function Rt(M){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ce(M){let N=M.target;N.removeEventListener("dispose",ce),Xe(N)}function Xe(M){ei(M),zt.remove(M)}function ei(M){let N=zt.get(M).programs;N!==void 0&&(N.forEach(function(J){rt.releaseProgram(J)}),(M.isShaderMaterial||M.isNodeMaterial)&&rt.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,J,Y,Z,bt){N===null&&(N=ne);let Dt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Mt=_A(M,N,J,Y,Z);gt.setMaterial(Y,Dt);let Pt=J.index,Gt=1;if(Y.wireframe===!0){if(Pt=X.getWireframeAttribute(J),Pt===void 0)return;Gt=2}let Qt=J.drawRange,pe=J.attributes.position,Ut=Qt.start*Gt,de=(Qt.start+Qt.count)*Gt;bt!==null&&(Ut=Math.max(Ut,bt.start*Gt),de=Math.min(de,(bt.start+bt.count)*Gt)),Pt!==null?(Ut=Math.max(Ut,0),de=Math.min(de,Pt.count)):pe!=null&&(Ut=Math.max(Ut,0),de=Math.min(de,pe.count));let ze=de-Ut;if(ze<0||ze===1/0)return;Et.setup(Z,Y,Mt,J,Pt);let Pe,Ee=$;if(Pt!==null&&(Pe=b.get(Pt),Ee=ct,Ee.setIndex(Pe)),Z.isMesh)Y.wireframe===!0?(gt.setLineWidth(Y.wireframeLinewidth*Wt()),Ee.setMode(L.LINES)):Ee.setMode(L.TRIANGLES);else if(Z.isLine){let dn=Y.linewidth;dn===void 0&&(dn=1),gt.setLineWidth(dn*Wt()),Z.isLineSegments?Ee.setMode(L.LINES):Z.isLineLoop?Ee.setMode(L.LINE_LOOP):Ee.setMode(L.LINE_STRIP)}else Z.isPoints?Ee.setMode(L.POINTS):Z.isSprite&&Ee.setMode(L.TRIANGLES);if(Z.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))Ee.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let dn=Z._multiDrawStarts,Bt=Z._multiDrawCounts,yn=Z._multiDrawCount,be=Pt?b.get(Pt).bytesPerElement:1,Us=zt.get(Y).currentProgram.getUniforms();for(let fn=0;fn<yn;fn++)Us.setValue(L,"_gl_DrawID",fn),Ee.render(dn[fn]/be,Bt[fn])}else if(Z.isInstancedMesh)Ee.renderInstances(Ut,ze,Z.count);else if(J.isInstancedBufferGeometry){let dn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Bt=Math.min(J.instanceCount,dn);Ee.renderInstances(Ut,ze,Bt)}else Ee.render(Ut,ze)};function Pf(M,N,J,Y){U!==null&&M.isNodeMaterial&&U.setObject(Y,M),dt===!0&&it.setState(M,J,!1),M.transparent===!0&&M.side===nn&&M.forceSinglePass===!1?(M.side=Ve,M.needsUpdate=!0,Ta(M,N,Y),M.side=ms,M.needsUpdate=!0,Ta(M,N,Y),M.side=nn):Ta(M,N,Y)}this.compile=function(M,N,J=null){J===null&&(J=M),U!==null&&U.renderStart(M,N,J),_=nt.get(J),_.init(N),S.push(_),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(N.layers)&&(_.pushLight(Z),Z.castShadow&&_.pushShadow(Z))}),M!==J&&M.traverseVisible(function(Z){Z.isLight&&Z.layers.test(N.layers)&&(_.pushLight(Z),Z.castShadow&&_.pushShadow(Z))}),_.setupLights(),U!==null&&U.updateLights(_.state.lightsArray),_t=this.localClippingEnabled,dt=it.init(this.clippingPlanes,_t),dt===!0&&it.setGlobalState(this.clippingPlanes,N),U!==null&&vt.render(_.state.shadowsArray,J,N);let Y=new Set;return M.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let bt=Z.material;if(bt)if(Array.isArray(bt))for(let Dt=0;Dt<bt.length;Dt++){let Mt=bt[Dt];Pf(Mt,J,N,Z),Y.add(Mt)}else Pf(bt,J,N,Z),Y.add(bt)}),_=S.pop(),U!==null&&U.renderEnd(),Y},this.compileAsync=function(M,N,J=null){let Y=this.compile(M,N,J);return new Promise(Z=>{function bt(){if(Y.forEach(function(Dt){let Pt=zt.get(Dt).currentProgram;(Pt===void 0||Pt.isReady())&&Y.delete(Dt)}),Y.size===0){Z(M);return}setTimeout(bt,10)}ee.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let zh=null;function SA(M){zh&&zh(M)}function If(){Fs.stop()}function Lf(){Fs.start()}let Fs=new H0;Fs.setAnimationLoop(SA),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(M){zh=M,ht.setAnimationLoop(M),M===null?Fs.stop():Fs.start()},ht.addEventListener("sessionstart",If),ht.addEventListener("sessionend",Lf),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(M,N);let J=ht.enabled===!0&&ht.isPresenting===!0,Y=C!==null&&(V===null||J)&&C.begin(E,V);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(N),N=ht.getCamera()),M.isScene===!0&&M.onBeforeRender(E,M,N,V),_=nt.get(M,S.length),_.init(N),_.state.textureUnits=jt.getTextureUnits(),S.push(_),mt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ft.setFromArrayCamera(N):K.setFromProjectionMatrix(mt,qn,N.reversedDepth),_t=this.localClippingEnabled,dt=it.init(this.clippingPlanes,_t),T=yt.get(M,g.length),T.init(),g.push(T),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Dt=E.xr.getDepthSensingMesh();Dt!==null&&Gh(Dt,N,-1/0,E.sortObjects)}Gh(M,N,0,E.sortObjects),T.finish(),U!==null&&U.updateLights(_.state.lightsArray),E.sortObjects===!0&&T.sort(ut,Ht),ie=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,ie&&Lt.addToRenderList(T,M),this.info.autoReset===!0&&this.info.reset(),dt===!0&&it.beginShadows();let Z=_.state.shadowsArray;if(vt.render(Z,M,N),dt===!0&&it.endShadows(),(Y&&C.hasRenderPass())===!1){let Dt=T.opaque,Mt=T.transmissive;if(_.setupLights(),N.isArrayCamera){let Pt=N.cameras;if(Mt.length>0)for(let Gt=0,Qt=Pt.length;Gt<Qt;Gt++){let pe=Pt[Gt];Bf(Dt,Mt,M,pe)}ie&&Lt.render(M);for(let Gt=0,Qt=Pt.length;Gt<Qt;Gt++){let pe=Pt[Gt];Df(T,M,pe,pe.viewport)}}else Mt.length>0&&Bf(Dt,Mt,M,N),ie&&Lt.render(M),Df(T,M,N)}V!==null&&F===0&&(jt.updateMultisampleRenderTarget(V),jt.updateRenderTargetMipmap(V)),Y&&C.end(E),M.isScene===!0&&M.onAfterRender(E,M,N),Et.resetDefaultState(),H=-1,Q=null,S.pop(),S.length>0?(_=S[S.length-1],jt.setTextureUnits(_.state.textureUnits),dt===!0&&it.setGlobalState(E.clippingPlanes,_.state.camera)):_=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,U!==null&&U.renderEnd()};function Gh(M,N,J,Y){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)J=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)_.pushLight(M),M.castShadow&&_.pushShadow(M);else if(M.isSprite){let Dt=N.isArrayCamera?ft:K;if(!M.frustumCulled||M.intersectsFrustum(Dt)){Y&&It.setFromMatrixPosition(M.matrixWorld).applyMatrix4(mt);let Mt=lt.update(M),Pt=M.material;Pt.visible&&T.push(M,Mt,Pt,J,It.z,null,N)}}else if(M.isMesh||M.isLine||M.isPoints){let Dt=N.isArrayCamera?ft:K;if(!M.frustumCulled||M.intersectsFrustum(Dt)){let Mt=lt.update(M),Pt=M.material;if(Y&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),It.copy(M.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),It.copy(Mt.boundingSphere.center)),It.applyMatrix4(M.matrixWorld).applyMatrix4(mt)),Array.isArray(Pt)){let Gt=Mt.groups;for(let Qt=0,pe=Gt.length;Qt<pe;Qt++){let Ut=Gt[Qt],de=Pt[Ut.materialIndex];de&&de.visible&&T.push(M,Mt,de,J,It.z,Ut,N)}}else Pt.visible&&T.push(M,Mt,Pt,J,It.z,null,N)}}}let bt=M.children;for(let Dt=0,Mt=bt.length;Dt<Mt;Dt++)Gh(bt[Dt],N,J,Y)}function Df(M,N,J,Y){let{opaque:Z,transmissive:bt,transparent:Dt}=M;_.setupLightsView(J),dt===!0&&it.setGlobalState(E.clippingPlanes,J),Y&&gt.viewport(st.copy(Y)),Z.length>0&&Ko(Z,N,J),bt.length>0&&Ko(bt,N,J),Dt.length>0&&Ko(Dt,N,J),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Bf(M,N,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[Y.id]===void 0){let Ut=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[Y.id]=new Fn(1,1,{generateMipmaps:!0,type:Ut?hi:Cn,minFilter:nr,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let bt=_.state.transmissionRenderTarget[Y.id],Dt=Y.viewport||st;bt.setSize(Dt.z*E.transmissionResolutionScale,Dt.w*E.transmissionResolutionScale);let Mt=E.getRenderTarget(),Pt=E.getActiveCubeFace(),Gt=E.getActiveMipmapLevel();E.setRenderTarget(bt),E.getClearColor(q),k=E.getClearAlpha(),k<1&&E.setClearColor(16777215,.5),E.clear(),ie&&Lt.render(J);let Qt=E.toneMapping;E.toneMapping=Mi;let pe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),_.setupLightsView(Y),dt===!0&&it.setGlobalState(E.clippingPlanes,Y),Ko(M,J,Y),jt.updateMultisampleRenderTarget(bt),jt.updateRenderTargetMipmap(bt),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let de=0,ze=N.length;de<ze;de++){let Pe=N[de],{object:Ee,geometry:dn,material:Bt,group:yn}=Pe;if(Bt.side===nn&&Ee.layers.test(Y.layers)){let be=Bt.side;Bt.side=Ve,Bt.needsUpdate=!0,Nf(Ee,J,Y,dn,Bt,yn),Bt.side=be,Bt.needsUpdate=!0,Ut=!0}}Ut===!0&&(jt.updateMultisampleRenderTarget(bt),jt.updateRenderTargetMipmap(bt))}E.setRenderTarget(Mt,Pt,Gt),E.setClearColor(q,k),pe!==void 0&&(Y.viewport=pe),E.toneMapping=Qt}function Ko(M,N,J){let Y=N.isScene===!0?N.overrideMaterial:null;for(let Z=0,bt=M.length;Z<bt;Z++){let Dt=M[Z],{object:Mt,geometry:Pt,group:Gt}=Dt,Qt=Dt.material;Qt.allowOverride===!0&&Y!==null&&(Qt=Y),Mt.layers.test(J.layers)&&Nf(Mt,N,J,Pt,Qt,Gt)}}function Nf(M,N,J,Y,Z,bt){U!==null&&Z.isNodeMaterial&&U.setObject(M,Z),M.onBeforeRender(E,N,J,Y,Z,bt),M.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),Z.onBeforeRender(E,N,J,Y,M,bt),Z.transparent===!0&&Z.side===nn&&Z.forceSinglePass===!1?(Z.side=Ve,Z.needsUpdate=!0,E.renderBufferDirect(J,N,Y,Z,M,bt),Z.side=ms,Z.needsUpdate=!0,E.renderBufferDirect(J,N,Y,Z,M,bt),Z.side=nn):E.renderBufferDirect(J,N,Y,Z,M,bt),M.onAfterRender(E,N,J,Y,Z,bt)}function Ff(M){let N=0;for(let J of M)J.texture!==null&&N++;return N}function Ta(M,N,J){N.isScene!==!0&&(N=ne);let Y=zt.get(M),Z=_.state.lights,bt=_.state.shadowsArray,Dt=Z.state.version,Mt=rt.getParameters(M,Z.state,bt,N,J,_.state.lightProbeGridArray),Pt=rt.getProgramCacheKey(Mt),Gt=Y.programs;Y.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,Y.fog=N.fog;let Qt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;Y.envMap=R.get(M.envMap||Y.environment,Qt),Y.envMapRotation=Y.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Gt===void 0&&(M.addEventListener("dispose",ce),Gt=new Map,Y.programs=Gt,Y.programVariants=new Map);let pe=Gt.get(Pt);if(pe!==void 0){if(Y.currentProgram===pe&&Y.lightsStateVersion===Dt)return Of(M,Mt),pe}else Mt.uniforms=rt.getUniforms(M),U!==null&&M.isNodeMaterial&&U.build(M,J,Mt),M.onBeforeCompile(Mt,E),pe=rt.acquireProgram(Mt,Pt),Gt.set(Pt,pe),Y.uniforms=Mt.uniforms;let Ut=Y.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ut.clippingPlanes=it.uniform),Of(M,Mt),Y.needsLights=TA(M),Y.lightsStateVersion=Dt,Y.needsLights&&(Ut.ambientLightColor.value=Z.state.ambient,Ut.sunLights.value=Z.state.sun,Ut.sunLightShadows.value=Z.state.sunShadow,Ut.directionalLights.value=Z.state.directional,Ut.directionalLightShadows.value=Z.state.directionalShadow,Ut.spotLights.value=Z.state.spot,Ut.spotLightShadows.value=Z.state.spotShadow,Ut.rectAreaLights.value=Z.state.rectArea,Ut.ltc_1.value=Z.state.rectAreaLTC1,Ut.ltc_2.value=Z.state.rectAreaLTC2,Ut.pointLights.value=Z.state.point,Ut.pointLightShadows.value=Z.state.pointShadow,Ut.hemisphereLights.value=Z.state.hemi,Ut.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ut.sunShadowCascade.value=Z.state.sunShadowCascade,Ut.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ut.spotLightMatrix.value=Z.state.spotLightMatrix,Ut.spotLightMap.value=Z.state.spotLightMap,Ut.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=Ff(_.state.lightProbeGridArray),Y.currentProgram=pe,Y.uniformsList=null,pe}function wA(M,N,J,Y,Z){let bt=zt.get(M),Dt=bt.currentProgram.id+","+Y+","+Z,Mt=bt.programVariants.get(Dt);return Mt===void 0?(Mt=Ta(M,N,J),bt.programVariants.set(Dt,Mt)):(bt.currentProgram=Mt,bt.uniformsList=null,bt.outputColorSpace=Y,bt.toneMapping=Z),Mt}function Uf(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=na.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function Of(M,N){let J=zt.get(M);J.outputColorSpace=N.outputColorSpace,J.batching=N.batching,J.batchingColor=N.batchingColor,J.instancing=N.instancing,J.instancingColor=N.instancingColor,J.instancingMorph=N.instancingMorph,J.skinning=N.skinning,J.morphTargets=N.morphTargets,J.morphNormals=N.morphNormals,J.morphColors=N.morphColors,J.morphTargetsCount=N.morphTargetsCount,J.numClippingPlanes=N.numClippingPlanes,J.numIntersection=N.numClipIntersection,J.vertexAlphas=N.vertexAlphas,J.vertexTangents=N.vertexTangents,J.toneMapping=N.toneMapping}function _A(M,N,J,Y,Z){N.isScene!==!0&&(N=ne),jt.resetTextureUnits();let bt=N.fog,Dt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?N.environment:null,Mt=V===null?E.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:me.workingColorSpace,Pt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Gt=R.get(Y.envMap||Dt,Pt),Qt=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pe=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ut=!!J.morphAttributes.position,de=!!J.morphAttributes.normal,ze=!!J.morphAttributes.color,Pe=Mi;Y.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Pe=E.toneMapping);let Ee=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,dn=Ee!==void 0?Ee.length:0,Bt=zt.get(Y),yn=_.state.lights;if(dt===!0&&(_t===!0||M!==Q)){let Le=M===Q&&Y.id===H;it.setState(Y,M,Le)}let be=!1,Us=!1;Y.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==yn.state.version||Z.isBatchedMesh&&Bt.batching===!1||!Z.isBatchedMesh&&Bt.batching===!0||Z.isBatchedMesh&&Bt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Bt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Bt.instancing===!1||!Z.isInstancedMesh&&Bt.instancing===!0||Z.isSkinnedMesh&&Bt.skinning===!1||!Z.isSkinnedMesh&&Bt.skinning===!0||Z.isInstancedMesh&&Bt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Bt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Bt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Bt.instancingMorph===!1&&Z.morphTexture!==null||Bt.envMap!==Gt||Y.fog===!0&&Bt.fog!==bt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==it.numPlanes||Bt.numIntersection!==it.numIntersection)||Bt.vertexAlphas!==Qt||Bt.vertexTangents!==pe||Bt.morphTargets!==Ut||Bt.morphNormals!==de||Bt.morphColors!==ze||Bt.morphTargetsCount!==dn||Bt.numLightProbeGrids!==Ff(_.state.lightProbeGridArray)?be=!0:(Bt.outputColorSpace!==Mt||Bt.toneMapping!==Pe)&&(Us=!0):(be=!0,Bt.__version=Y.version);let fn=Bt.currentProgram;(be===!0||Us===!0)&&(fn=Us===!0?wA(Y,N,Z,Mt,Pe):Ta(Y,N,Z),U&&Y.isNodeMaterial&&U.onUpdateProgram(Y,fn,Bt));let $o=!1,ns=!1,Os=!1,xe=fn.getUniforms(),en=Bt.uniforms;if(gt.useProgram(fn.program)&&($o=!0,ns=!0,Os=!0),Y.id!==H&&(H=Y.id,ns=!0),$o||Q!==M){gt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),xe.setValue(L,"projectionMatrix",M.projectionMatrix),xe.setValue(L,"viewMatrix",M.matrixWorldInverse);let Ke=xe.map.cameraPosition;Ke!==void 0&&Ke.setValue(L,Vt.setFromMatrixPosition(M.matrixWorld)),ge.logarithmicDepthBuffer&&xe.setValue(L,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&xe.setValue(L,"isOrthographic",M.isOrthographicCamera===!0),Q!==M&&(Q=M,ns=!0,Os=!0)}if(Bt.needsLights&&(yn.state.sunShadowMap.length>0&&xe.setValue(L,"sunShadowMap",yn.state.sunShadowMap,jt),yn.state.directionalShadowMap.length>0&&xe.setValue(L,"directionalShadowMap",yn.state.directionalShadowMap,jt),yn.state.spotShadowMap.length>0&&xe.setValue(L,"spotShadowMap",yn.state.spotShadowMap,jt),yn.state.pointShadowMap.length>0&&xe.setValue(L,"pointShadowMap",yn.state.pointShadowMap,jt)),Z.isSkinnedMesh){xe.setOptional(L,Z,"bindMatrix"),xe.setOptional(L,Z,"bindMatrixInverse");let Le=Z.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),xe.setValue(L,"boneTexture",Le.boneTexture,jt))}Z.isBatchedMesh&&(xe.setOptional(L,Z,"batchingTexture"),xe.setValue(L,"batchingTexture",Z._matricesTexture,jt),xe.setOptional(L,Z,"batchingIdTexture"),xe.setValue(L,"batchingIdTexture",Z._indirectTexture,jt),xe.setOptional(L,Z,"batchingColorTexture"),Z._colorsTexture!==null&&xe.setValue(L,"batchingColorTexture",Z._colorsTexture,jt));let ni=J.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&P.update(Z,J,fn),(ns||Bt.receiveShadow!==Z.receiveShadow)&&(Bt.receiveShadow=Z.receiveShadow,xe.setValue(L,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&N.environment!==null&&(en.envMapIntensity.value=N.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=DM()),ns){if(xe.setValue(L,"toneMappingExposure",E.toneMappingExposure),Bt.needsLights&&EA(en,Os),bt&&Y.fog===!0&&xt.refreshFogUniforms(en,bt),xt.refreshMaterialUniforms(en,Y,z,j,_.state.transmissionRenderTarget[M.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Le=y,Ke=0;for(let mi of _.state.lightProbeGridArray)mi.texture!==null&&(Le.textures[Ke]=mi.texture,Le.min[Ke]=mi.boundingBox.min,Le.max[Ke]=mi.boundingBox.max,Le.resolution[Ke]=mi.resolution,Le.intensity[Ke]=mi.intensity,Ke++);for(let mi in Le)Le[mi].length=Ke;en.probesSH.value=Le.textures,en.probesMin.value=Le.min,en.probesMax.value=Le.max,en.probesResolution.value=Le.resolution,en.probesIntensity.value=Le.intensity}na.upload(L,Uf(Bt),en,jt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(na.upload(L,Uf(Bt),en,jt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&xe.setValue(L,"center",Z.center),xe.setValue(L,"modelViewMatrix",Z.modelViewMatrix),xe.setValue(L,"normalMatrix",Z.normalMatrix),xe.setValue(L,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Le=Y.uniformsGroups;for(let Ke=0,mi=Le.length;Ke<mi;Ke++){let Hf=Le[Ke];Tt.update(Hf,fn),Tt.bind(Hf,fn)}}return fn}function EA(M,N){M.ambientLightColor.needsUpdate=N,M.sunLights.needsUpdate=N,M.sunLightShadows.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function TA(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(M,N,J){let Y=zt.get(M);Y.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),zt.get(M.texture).__webglTexture=N,zt.get(M.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let J=zt.get(M);J.__webglFramebuffer=N,J.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,J=0){V=M,O=N,F=J;let Y=null,Z=!1,bt=!1;if(M){let Mt=zt.get(M);if(Mt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(L.FRAMEBUFFER,Mt.__webglFramebuffer),st.copy(M.viewport),pt.copy(M.scissor),et=M.scissorTest,gt.viewport(st),gt.scissor(pt),gt.setScissorTest(et),H=-1;return}else if(Mt.__webglFramebuffer===void 0)jt.setupRenderTarget(M);else if(Mt.__hasExternalTextures)jt.rebindTextures(M,zt.get(M.texture).__webglTexture,zt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Qt=M.depthTexture;if(Mt.__boundDepthTexture!==Qt){if(Qt!==null&&zt.has(Qt)&&(M.width!==Qt.image.width||M.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(M)}}let Pt=M.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(bt=!0);let Gt=zt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Gt[N])?Y=Gt[N][J]:Y=Gt[N],Z=!0):M.samples>0&&jt.useMultisampledRTT(M)===!1?Y=zt.get(M).__webglMultisampledFramebuffer:Array.isArray(Gt)?Y=Gt[J]:Y=Gt,st.copy(M.viewport),pt.copy(M.scissor),et=M.scissorTest}else st.copy(wt).multiplyScalar(z).round(),pt.copy(Ft).multiplyScalar(z).round(),et=$t;if(J!==0&&(Y=B),gt.bindFramebuffer(L.FRAMEBUFFER,Y)&&gt.drawBuffers(M,Y),gt.viewport(st),gt.scissor(pt),gt.setScissorTest(et),Z){let Mt=zt.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,Mt.__webglTexture,J)}else if(bt){let Mt=N;for(let Pt=0;Pt<M.textures.length;Pt++){let Gt=zt.get(M.textures[Pt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Pt,Gt.__webglTexture,J,Mt)}}else if(M!==null&&J!==0){let Mt=zt.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Mt.__webglTexture,J)}H=-1};function kf(M){let N=zt.get(M);return(N.__readFormat!==M.format||N.__readType!==M.type)&&(N.__readFormat=M.format,N.__readType=M.type,N.__formatReadable=ge.textureFormatReadable(M.format),N.__typeReadable=ge.textureTypeReadable(M.type)),N}this.readRenderTargetPixels=function(M,N,J,Y,Z,bt,Dt,Mt=0){if(!(M&&M.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=zt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Dt!==void 0&&(Pt=Pt[Dt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let Gt=gt.getBoundFramebuffer(L.READ_FRAMEBUFFER);gt.bindFramebuffer(L.READ_FRAMEBUFFER,Pt);try{let Qt=M.textures[Mt],pe=Qt.format,Ut=Qt.type;M.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Mt);let de=kf(Qt);if(de.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-Y&&J>=0&&J<=M.height-Z&&L.readPixels(N,J,Y,Z,At.convert(pe),At.convert(Ut),bt)}finally{gt.bindFramebuffer(L.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(M,N,J,Y,Z,bt,Dt,Mt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=zt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Dt!==void 0&&(Pt=Pt[Dt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(N>=0&&N<=M.width-Y&&J>=0&&J<=M.height-Z){let Gt=gt.getBoundFramebuffer(L.READ_FRAMEBUFFER);gt.bindFramebuffer(L.READ_FRAMEBUFFER,Pt);let Qt=M.textures[Mt],pe=Qt.format,Ut=Qt.type;M.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Mt);let de=kf(Qt);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ze),L.bufferData(L.PIXEL_PACK_BUFFER,bt.byteLength,L.STREAM_READ),L.readPixels(N,J,Y,Z,At.convert(pe),At.convert(Ut),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(L.READ_FRAMEBUFFER,Gt);let Pe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await a0(L,Pe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ze),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,bt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(ze),L.deleteSync(Pe),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,J=0){let Y=Math.pow(2,-J),Z=Math.floor(M.image.width*Y),bt=Math.floor(M.image.height*Y),Dt=N!==null?N.x:0,Mt=N!==null?N.y:0;jt.setTexture2D(M,0),gt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,J,0,0,Dt,Mt,Z,bt),gt.unbindTexture()},this.copyTextureToTexture=function(M,N,J=null,Y=null,Z=0,bt=0){let Dt,Mt,Pt,Gt,Qt,pe,Ut,de,ze,Pe=M.isCompressedTexture?M.mipmaps[bt]:M.image;if(J!==null)Dt=J.max.x-J.min.x,Mt=J.max.y-J.min.y,Pt=J.isBox3?J.max.z-J.min.z:1,Gt=J.min.x,Qt=J.min.y,pe=J.isBox3?J.min.z:0;else{let xe=Math.pow(2,-Z);Dt=Math.floor(M.width*xe),Mt=Math.floor(M.height*xe),M.isDataArrayTexture?Pt=Pe.depth:M.isData3DTexture?Pt=Math.floor(Pe.depth*xe):Pt=1,Gt=0,Qt=0,pe=0}Y!==null?(Ut=Y.x,de=Y.y,ze=Y.z):(Ut=0,de=0,ze=0);let Ee=At.convert(N.format),dn=At.convert(N.type),Bt;N.isData3DTexture?(jt.setTexture3D(N,0),Bt=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(jt.setTexture2DArray(N,0),Bt=L.TEXTURE_2D_ARRAY):(jt.setTexture2D(N,0),Bt=L.TEXTURE_2D),gt.activeTexture(L.TEXTURE0),gt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),gt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),gt.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);let yn=gt.getParameter(L.UNPACK_ROW_LENGTH),be=gt.getParameter(L.UNPACK_IMAGE_HEIGHT),Us=gt.getParameter(L.UNPACK_SKIP_PIXELS),fn=gt.getParameter(L.UNPACK_SKIP_ROWS),$o=gt.getParameter(L.UNPACK_SKIP_IMAGES);gt.pixelStorei(L.UNPACK_ROW_LENGTH,Pe.width),gt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Pe.height),gt.pixelStorei(L.UNPACK_SKIP_PIXELS,Gt),gt.pixelStorei(L.UNPACK_SKIP_ROWS,Qt),gt.pixelStorei(L.UNPACK_SKIP_IMAGES,pe);let ns=M.isDataArrayTexture||M.isData3DTexture,Os=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let xe=zt.get(M),en=zt.get(N),ni=zt.get(xe.__renderTarget),Le=zt.get(en.__renderTarget);gt.bindFramebuffer(L.READ_FRAMEBUFFER,ni.__webglFramebuffer),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ke=0;Ke<Pt;Ke++)ns&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,zt.get(M).__webglTexture,Z,pe+Ke),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,zt.get(N).__webglTexture,bt,ze+Ke)),L.blitFramebuffer(Gt,Qt,Gt+Dt,Qt+Mt,Ut,de,Ut+Dt,de+Mt,L.DEPTH_BUFFER_BIT,L.NEAREST);gt.bindFramebuffer(L.READ_FRAMEBUFFER,null),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Z!==0||M.isRenderTargetTexture||zt.has(M)){let xe=zt.get(M),en=zt.get(N);gt.bindFramebuffer(L.READ_FRAMEBUFFER,G),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,W);for(let ni=0;ni<Pt;ni++)ns?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xe.__webglTexture,Z,pe+ni):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xe.__webglTexture,Z),Os?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,en.__webglTexture,bt,ze+ni):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,en.__webglTexture,bt),Z!==0?L.blitFramebuffer(Gt,Qt,Gt+Dt,Qt+Mt,Ut,de,Ut+Dt,de+Mt,L.COLOR_BUFFER_BIT,L.NEAREST):Os?L.copyTexSubImage3D(Bt,bt,Ut,de,ze+ni,Gt,Qt,Dt,Mt):L.copyTexSubImage2D(Bt,bt,Ut,de,Gt,Qt,Dt,Mt);gt.bindFramebuffer(L.READ_FRAMEBUFFER,null),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Os?M.isDataTexture||M.isData3DTexture?L.texSubImage3D(Bt,bt,Ut,de,ze,Dt,Mt,Pt,Ee,dn,Pe.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(Bt,bt,Ut,de,ze,Pe.width,Pe.height,Pt,Ee,Pe.data):L.texSubImage3D(Bt,bt,Ut,de,ze,Dt,Mt,Pt,Ee,dn,Pe):M.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,bt,Ut,de,Dt,Mt,Ee,dn,Pe.data):M.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,bt,Ut,de,Pe.width,Pe.height,Ee,Pe.data):L.texSubImage2D(L.TEXTURE_2D,bt,Ut,de,Dt,Mt,Ee,dn,Pe);gt.pixelStorei(L.UNPACK_ROW_LENGTH,yn),gt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,be),gt.pixelStorei(L.UNPACK_SKIP_PIXELS,Us),gt.pixelStorei(L.UNPACK_SKIP_ROWS,fn),gt.pixelStorei(L.UNPACK_SKIP_IMAGES,$o),bt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&L.generateMipmap(Bt),gt.unbindTexture()},this.initRenderTarget=function(M){zt.get(M).__webglFramebuffer===void 0&&jt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?jt.setTextureCube(M,0):M.isData3DTexture?jt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?jt.setTexture2DArray(M,0):jt.setTexture2D(M,0),gt.unbindTexture()},this.resetState=function(){O=0,F=0,V=null,gt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};function Qn(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Be;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=j0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let m=j0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function j0(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?wn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ze(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){let x=h.getComponent(d,m);o.setComponent(d+u,m,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var BM=new Float64Array(1),rE=new Int32Array(BM.buffer);var ar={outline:3810323,skin:14063978,skinDark:11563338,hair:3351580,hairLight:4863787,bark:12156991,barkDark:9395498,barkLight:13869148,leaf:6265402,leafDark:4158e3,leafLight:10274387,bamboo:13673818,bambooDark:10648120,bambooLight:15321990,rope:11108683,stone:10197648,stoneDark:7697774,stoneLight:12434350,soil:10119746,soilDark:8016434,sand:14269830,grass:8827466,grassDark:6262840,white:16775920,cream:16180930,black:2760988,red:14241852,orange:15501876,yellow:16107068,green:5941064,blue:4163781,sky:9425126,purple:9069237,pink:15769768,metal:11844802,metalDark:8358546},rr=new Hi(new Uint8Array([150,205,255,255]),4,1,gs);rr.minFilter=rr.magFilter=Te;rr.needsUpdate=!0;var _d=rr,To=new hn({vertexColors:!0,gradientMap:rr}),Ed=new hn({vertexColors:!0,gradientMap:rr,side:nn}),Ro=(n,t={})=>new hn({color:n,gradientMap:rr,...t}),tm=!1,Md=new Map;function em(n=.02,t=ar.outline,e=!1){let i=n+"_"+t+e;if(!Md.has(i)){let s=new Qe({color:t,side:Ve,vertexColors:e});s.onBeforeCompile=r=>{r.uniforms.uW={value:n},r.vertexShader=`uniform float uW;
attribute vec3 hullN;
`+r.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + hullN * uW;")},s.customProgramCacheKey=()=>"hull",Md.set(i,s)}return Md.get(i)}function nm(n){let t=n.attributes.position,e=n.attributes.normal,i=new Map,s=a=>`${Math.round(t.getX(a)*500)},${Math.round(t.getY(a)*500)},${Math.round(t.getZ(a)*500)}`;for(let a=0;a<t.count;a++){let o=s(a),l=i.get(o)||[0,0,0];l[0]+=e.getX(a),l[1]+=e.getY(a),l[2]+=e.getZ(a),i.set(o,l)}let r=new Float32Array(t.count*3);for(let a=0;a<t.count;a++){let o=i.get(s(a)),l=Math.hypot(...o)||1;r[a*3]=o[0]/l,r[a*3+1]=o[1]/l,r[a*3+2]=o[2]/l}n.setAttribute("hullN",new Ze(r,3))}var Sd=new oe,FM=new qe,UM=new Rn,OM=new I,K0=new I,wd=new Nt,$0=new Nt,ke=class{constructor(){this.parts=[]}add(t,e=16777215,{p:i=[0,0,0],r:s=[0,0,0],s:r=1,top:a=null,m:o=null,flat:l=!1}={}){let c=t.index?t.toNonIndexed():t.clone();for(let d of Object.keys(c.attributes))d!=="position"&&d!=="normal"&&c.deleteAttribute(d);K0.set(...typeof r=="number"?[r,r,r]:r),Sd.compose(OM.set(...i),FM.setFromEuler(UM.set(...s)),K0),o&&Sd.premultiply(o),c.applyMatrix4(Sd),l&&c.computeVertexNormals();let h=c.attributes.position.count,u=new Float32Array(h*3);wd.set(e),a!=null&&($0.set(a),c.computeBoundingBox());for(let d=0;d<h;d++){let f=wd;if(a!=null){let{min:m,max:x}=c.boundingBox;f=wd.clone().lerp($0,(c.attributes.position.getY(d)-m.y)/(x.y-m.y||1))}u[d*3]=f.r,u[d*3+1]=f.g,u[d*3+2]=f.b}return c.setAttribute("color",new Ze(u,3)),this.parts.push(c),this}geometry(){let t=Qn(this.parts);return this.parts.forEach(e=>e.dispose()),t}build({outline:t=.02,shadow:e=!0,material:i=To,outlineColor:s}={}){let r=this.geometry(),a=new se(r,i);if(a.castShadow=e,a.receiveShadow=e,t&&(a.userData.hull=t,nm(r),tm||s)){let o=new se(r,em(t,s));o.raycast=()=>{},a.add(o)}return a}},kM=9071966;function im(n,t=1){let e=[];tm||n.traverse(i=>{i.isMesh&&i.userData.hull&&!i.userData.edge&&e.push(i)});for(let i of e){i.userData.edge=!0,i.geometry.attributes.hullN||nm(i.geometry);let s=new se(i.geometry,em(+(i.userData.hull*t).toFixed(4),kM,!0));s.raycast=()=>{},i.add(s)}return n}var Yt={box:(n,t,e)=>new Un(n,t,e),rbox:(n,t,e,i=.08)=>{let s=new kn,r=-n/2+i,a=-t/2+i,o=n-2*i,l=t-2*i;s.moveTo(r,a),s.lineTo(r+o,a),s.lineTo(r+o,a+l),s.lineTo(r,a+l),s.closePath();let c=new Gi(s,{depth:Math.max(.001,e-2*i),bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelSegments:3});return c.translate(0,0,-(e-2*i)/2),c},ball:(n=1,t=16)=>new Sn(n,t,Math.max(4,t*.7|0)),rock:(n=1,t=1,e=1)=>{let i=new Qs(n,e),s=i.attributes.position;for(let r=0;r<s.count;r++){let a=.82+.3*HM(s.getX(r)+t,s.getY(r),s.getZ(r));s.setXYZ(r,s.getX(r)*a,s.getY(r)*a,s.getZ(r)*a)}return i.computeVertexNormals(),i},cyl:(n,t,e,i=16)=>new hs(n,t,e,i),cone:(n,t,e=16)=>new qs(n,t,e),torus:(n,t,e=24,i=Math.PI*2)=>new Vi(n,t,8,e,i),capsule:(n,t,e=12)=>new Zs(n,t,6,e),lathe:(n,t=20)=>new us(n.map(e=>new at(e[0],e[1])),t),tube:(n,t=.05,e=24,i=!1,s=8)=>new Wi(new li(n.map(r=>new I(...r)),i),e,t,s,i),slab:(n,t=.1,e=0)=>{let i=new Gi(new kn(n.map(s=>new at(s[0],s[1]))),{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:2});return i.translate(0,0,-t/2),i}};function Pn(n){let t=n>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function HM(n,t,e){let i=Math.sin(Math.round(n*97)*12.9898+Math.round(t*97)*78.233+Math.round(e*97)*37.719)*43758.5453;return i-Math.floor(i)}var In=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Ei=(n,t,e)=>n+(t-n)*e;function Ti(n,t,e,{repeat:i=null,srgb:s=!0}={}){let r=document.createElement("canvas");r.width=n,r.height=t,e(r.getContext("2d"),n,t);let a=new Ys(r);return s&&(a.colorSpace=Ue),a.anisotropy=4,i&&(a.wrapS=a.wrapT=os,a.repeat.set(...i)),a}var Co={English:14241852,"Engrok Semai":5941064,"Bahasa Melayu":14715452,Maths:4163781},qi=[{id:"traceinthesand",dir:"01-trace-in-the-sand",web:"traceinthesand",name:"Trace in the Sand",subjects:["English"],paint:14922300},{id:"bubuphonemes",dir:"02-bubu-phonemes",web:"bubuphonemes",name:"Bubu Phonemes",subjects:["English"],paint:4168360},{id:"kampungwordexplorer",dir:"03-kampung-word-explorer",web:"kampungwordexplorer",name:"Kampung Word Explorer",subjects:["English"],paint:14715452},{id:"writeme",dir:"04-write-me",web:"writeme",name:"Write Me",subjects:["English"],paint:13195082},{id:"myitd",dir:"05-my-it-dictionary",web:"myitd",name:"My IT Dictionary",subjects:["Engrok Semai","Bahasa Melayu","English"],paint:7316804},{id:"numberflicker",dir:"06-number-flicker",web:"numberflicker",name:"Number Flicker",subjects:["Maths"],paint:13205562}];var or='stroke="#3a2413" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"',Ji=n=>`<svg viewBox="0 0 100 100" aria-hidden="true">${n}</svg>`,gn={install:Ji(`<path d="M12 62 V84 H88 V62" fill="none" stroke="#3a2413" stroke-width="21" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 62 V84 H88 V62" fill="none" stroke="#fffaf0" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M38 10 H62 V36 H80 L50 68 L20 36 H38 Z" fill="#6fae3a" ${or}/>`),play:Ji('<g stroke-linejoin="round" stroke-linecap="round"><path d="M30 25 L72 50 L30 75 Z" fill="#3a2413" stroke="#3a2413" stroke-width="26"/><path d="M30 25 L72 50 L30 75 Z" fill="#fffaf0" stroke="#fffaf0" stroke-width="10"/></g>'),next:Ji('<g stroke-linejoin="round" stroke-linecap="round"><path d="M16 41 H51 V24 L83 50 L51 76 V59 H16 Z" fill="#3a2413" stroke="#3a2413" stroke-width="20"/><path d="M16 41 H51 V24 L83 50 L51 76 V59 H16 Z" fill="#fffaf0" stroke="#fffaf0" stroke-width="5"/></g>'),music:Ji(`<path d="M36 72 V22 L80 13 V62" fill="none" stroke="#3a2413" stroke-width="19" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="25" cy="73" rx="15" ry="12" fill="#fffaf0" ${or}/><ellipse cx="69" cy="63" rx="15" ry="12" fill="#fffaf0" ${or}/><path d="M36 72 V22 L80 13 V62" fill="none" stroke="#fffaf0" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>`),nomusic:Ji('<g opacity=".55"><path d="M36 72 V22 L80 13 V62" fill="none" stroke="#3a2413" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="25" cy="73" rx="15" ry="12" fill="#3a2413"/><ellipse cx="69" cy="63" rx="15" ry="12" fill="#3a2413"/></g><path d="M14 14 L86 86" stroke="#3a2413" stroke-width="19" stroke-linecap="round"/><path d="M14 14 L86 86" stroke="#e4574a" stroke-width="10" stroke-linecap="round"/>'),ok:Ji('<path d="M18 54 L40 76 L82 26" fill="none" stroke="#3a2413" stroke-width="25" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 54 L40 76 L82 26" fill="none" stroke="#fffaf0" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>'),list:Ji(`<rect x="10" y="12" width="80" height="76" rx="13" fill="#c08a52" ${or}/><rect x="21" y="23" width="24" height="22" rx="5" fill="#fffaf0" ${or}/><rect x="21" y="55" width="24" height="22" rx="5" fill="#fffaf0" ${or}/><path d="M56 34 H78 M56 66 H78" stroke="#fffaf0" stroke-width="9" stroke-linecap="round"/><path d="M26 33 L32 40 L45 22" fill="none" stroke="#5a9a35" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`),leave:Ji('<path d="M52 14 H18 V86 H52" fill="none" stroke="#3a2413" stroke-width="21" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 50 H84 M68 32 L86 50 L68 68" fill="none" stroke="#3a2413" stroke-width="21" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 14 H18 V86 H52" fill="none" stroke="#fffaf0" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 50 H84 M68 32 L86 50 L68 68" fill="none" stroke="#fffaf0" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'),hand:Ji(`<path d="M36 92 C28 78 16 68 12 58 C10 51 18 48 23 53 L33 63 V18 C33 8 47 8 47 18 V44 C49 38 59 39 60 46 C62 41 72 42 73 50 C76 46 85 48 85 56 C86 72 82 82 78 92 Z" fill="#d6996a" ${or}/>`)};var sm=location.protocol.startsWith("http"),zM=/\/\d\d-[^/]*\/[^/]*$/.test(location.pathname),rm={},GM=n=>new Promise(t=>{let e=setTimeout(()=>t(null),5e3),i=r=>{clearTimeout(e),t(r)};if(sm)return fetch(n+"manifest.json",{cache:"no-cache"}).then(r=>i(r.ok),()=>i(null));let s=new Image;s.onload=()=>i(!0),s.onerror=()=>i(!1),s.src=n+"icon-192.png"}),Td=n=>rm[n.id];async function Po(n){let t=`../${n.dir}/`,e=`../${n.web}/`,i=sm?zM?[t,e]:[e,t]:[t],s=!1;for(let r of i){let a=await GM(r);if(a)return rm[n.id]=r;a===null&&(s=!0)}return s?i[0]:null}var am=navigator.userAgent.includes("EduSemaiHubApp"),om=matchMedia("(pointer: coarse)").matches,Qi=0,Do=!1,Rd=0,Io=null,Lo=()=>!1,Bo=!1,lh=!1,Cd=()=>history.state&&history.state.back||0;function Pd(){if(!(!Io||am||Do))if(Lo())Qi&&(Do=!0,history.go(-Qi),clearTimeout(Rd),Rd=setTimeout(()=>{Do=!1,Qi=Cd()},700));else for(;Qi<8;)history.pushState({back:++Qi},"")}function Id(){lh&&!document.fullscreenElement&&(lh=!1,document.documentElement.requestFullscreen({navigationUI:"hide"}).catch(()=>{})),setTimeout(Pd,30)}function lm(){Bo=!0,setTimeout(()=>{Bo=!1},1500),document.exitFullscreen().catch(()=>{})}var ch=om;function cm(n){if(Io=n.back,Lo=n.first||Lo,Qi=Cd(),am){window.hubBack=()=>(Io(),!0);return}addEventListener("popstate",()=>{let t=Qi;if(Qi=Cd(),Do){Do=!1,clearTimeout(Rd);return}Qi<t&&(Io(),Lo()&&Pd())});for(let t of["pointerup","click","keydown"])addEventListener(t,e=>{e.isTrusted&&(e.target.closest&&e.target.closest("[data-leave]")&&(lh=!1),Id())},!0);document.addEventListener("fullscreenchange",()=>{if(document.fullscreenElement){Bo=!1;return}if(Bo||!om){Bo=!1;return}setTimeout(()=>{document.hidden||document.fullscreenElement||(lh=!0,Io(),Lo()&&Pd())},150)})}var hm='fill="none" stroke-linecap="round" stroke-linejoin="round"',VM=n=>`<path d="${n}" ${hm} stroke="#3a2413" stroke-width="19"/><path d="${n}" ${hm} stroke="#fffaf0" stroke-width="9"/>`,um=n=>`<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="5" y="9" width="90" height="82" rx="15" fill="#4fa3c7" stroke="#3a2413" stroke-width="6"/>${VM(n)}</svg>`,WM=um("M46 54 L24 75 M24 57 V75 H43 M54 46 L76 25 M57 25 H76 V43"),XM=um("M22 77 L43 57 M25 57 H43 V75 M78 23 L57 43 M57 25 V43 H75"),dm="all-games-full",YM=()=>{try{return localStorage.getItem(dm)==="1"}catch{return!1}},Ld=n=>{try{localStorage.setItem(dm,n?"1":"0")}catch{}},bs=()=>!!document.fullscreenElement,fm=navigator.userAgent.includes("EduSemaiHubApp")||matchMedia("(display-mode: fullscreen)").matches&&!bs(),hh=!!document.fullscreenEnabled&&!fm,pm=[],mm=n=>pm.push(n),Am=()=>({full:bs()||fm,can:hh}),gm=()=>document.documentElement.requestFullscreen({navigationUI:"hide"}).catch(()=>{});function Dd(){hh&&(bs()?(Ld(!1),lm()):(Ld(!0),gm()))}function xm(n){let t=()=>{n.hidden=!hh,n.querySelector("i").innerHTML=bs()?XM:WM,n.setAttribute("aria-label",bs()?"Small screen":"Full screen")};if(document.addEventListener("fullscreenchange",()=>{t(),pm.forEach(i=>i());let e=bs();setTimeout(()=>{bs()===e&&(e||!ch)&&Ld(e)},600)}),t(),n.addEventListener("click",Dd),hh&&YM()){let e=i=>{removeEventListener("pointerup",e,!0),!bs()&&!(i.target.closest&&i.target.closest(".screen"))&&gm()};addEventListener("pointerup",e,!0)}}var Ge=null,uh=null,Bd=()=>!!Ge,Nd=()=>{Ge&&Ge.contentWindow&&Ge.contentWindow.postMessage({allGames:"state",...Am()},"*")};mm(Nd);function vm(n,t,{shown:e,home:i}){if(Ge)return;uh=i;let s=!1,r=()=>{s||!Ge||(s=!0,clearTimeout(a),Nd(),e(),Ge.focus())};Ge=document.createElement("iframe"),Ge.id="game",Ge.name="all-games",Ge.title=n.name,Ge.allow="fullscreen *; autoplay *; microphone *; camera *",Ge.src=t+"index.html";let a=setTimeout(r,12e3);Ge.addEventListener("load",()=>setTimeout(r,350)),document.body.append(Ge)}function ym(){clearTimeout(dh),Ge&&Ge.remove(),Ge=null,uh=null}function bm(){let n=uh;uh=null,n&&n()}var dh=0;function Mm(){Ge&&(Ge.contentWindow.postMessage({allGames:"back"},"*"),clearTimeout(dh),dh=setTimeout(bm,700))}addEventListener("message",n=>{!Ge||n.source!==Ge.contentWindow||!n.data||(n.data.allGames==="hello"?Nd():n.data.allGames==="screen"?Dd():n.data.allGames==="heard"?clearTimeout(dh):n.data.allGames==="touch"?Id():n.data.allGames==="home"&&bm())});var wm=location.protocol.startsWith("http")&&!navigator.userAgent.includes("EduSemaiHubApp"),Sm=matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches&&!document.fullscreenElement||navigator.standalone===!0,ZM=/iPad|iPhone|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,aa=null,Fd=()=>document.querySelector(".install"),fh=n=>{let t=Fd();t&&(t.hidden=!n)};async function _m(){if(!(!wm||!("serviceWorker"in navigator)))for(let n of qi){let t=await Po(n);t&&await navigator.serviceWorker.register(t+"sw.js",{scope:t}).catch(()=>{})}}addEventListener("beforeinstallprompt",n=>{n.preventDefault(),aa=n,Fd()&&fh(!0)});addEventListener("appinstalled",()=>{aa=null,fh(!1),_m()});function qM(){let n=document.createElement("div");n.className="board",n.innerHTML=`<div class="plank"><h2>Install</h2><p>1. Tap the Share button.<br>2. Tap "Add to Home Screen".</p><button class="go ok"><i>${gn.ok}</i>OK</button></div>`,n.addEventListener("click",t=>{(t.target===n||t.target.closest(".ok"))&&n.remove()}),document.querySelector("#ui").append(n)}addEventListener("load",()=>{let n=Fd();n&&(n.addEventListener("click",async()=>{if(!aa)return qM();let t=aa;aa=null,fh(!1),t.prompt(),await t.userChoice.catch(()=>{})}),(aa||wm&&ZM&&!Sm)&&fh(!0),Sm&&_m())});var ph={value:0},Em=()=>0;function Tm(n,t=.05,e=!0){return n.onBeforeCompile=i=>{i.uniforms.uT=ph,i.vertexShader=`uniform float uT;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      { ${e?"vec3 ip=instanceMatrix[3].xyz;":"vec3 ip=modelMatrix[3].xyz;"} float k=max(0.,position.y)*${t.toFixed(3)};
        transformed.x+=k*sin(uT*1.5+ip.x*.7+ip.z+position.x*1.3); transformed.z+=k*.6*sin(uT*1.1+ip.z*.9+position.z*1.7); }`),i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",`vec3 normal = normalize( vNormal );
vec3 nonPerturbedNormal = normal;`)},n.customProgramCacheKey=()=>"windy"+t+e,n}function lr(n,t,e,i,s,{seg:r=5,notch:a=0,yaw:o=0,pitch:l=.6,y:c=0,twist:h=0}={}){let u=[],d=[],f=[],m=new Nt(i),x=new Nt(s),p=new Nt;for(let w=0;w<=r;w++){let y=w/r,T=l-e*y*y,_=n*y,g=_*Math.cos(T*.85),S=c+_*Math.sin(T)*.9,C=t*Math.pow(Math.sin(Math.PI*Math.min(1,.12+y*.88)),.75)*(w===r?.05:1);a&&w%2&&(C*=1-a),p.copy(m).lerp(x,y*.9);for(let E of[-1,0,1]){u.push(g,S-Math.abs(E)*C*.25,E*C);let D=E?1:1.18;d.push(Math.min(1,p.r*D),Math.min(1,p.g*D),Math.min(1,p.b*D))}if(w){let E=(w-1)*3;f.push(E,E+3,E+1,E+1,E+3,E+4,E+1,E+4,E+2,E+2,E+4,E+5)}}let A=new Be;A.setAttribute("position",new Zt(u,3)),A.setAttribute("color",new Zt(d,3)),A.setIndex(f),h&&A.rotateX(h),A.rotateY(o),A.computeVertexNormals();let v=A.attributes.normal;for(let w=0;w<v.count;w++){let y=v.getY(w)<0?-1:1;v.setXYZ(w,v.getX(w)*y*.6,Math.abs(v.getY(w))+.5,v.getZ(w)*y*.6+.2)}return A=A.toNonIndexed(),A}var No=n=>n.geometry(),oa={fern(){let n=Pn(2),t=[];for(let e=0;e<11;e++)t.push(lr(1+n()*.35,.17,1.5+n()*.5,4028972,9224266,{seg:9,notch:.55,yaw:e*.571+n()*.3,pitch:1+n()*.25}));return Qn(t)},grass(){let n=Pn(3),t=[];for(let e=0;e<8;e++)t.push(lr(.4+n()*.3,.035,.7,5212720,11063130,{seg:3,yaw:n()*6.28,pitch:1.2+n()*.25}));return Qn(t)},broad(){let n=Pn(5),t=[];for(let e=0;e<9;e++)t.push(lr(.75+n()*.3,.26,1.2,3107636,7319108,{seg:5,yaw:e*.72,pitch:.85+n()*.4}));return Qn(t)},crop(){let n=Pn(15),t=[];for(let e=0;e<6;e++)t.push(lr(.7+n()*.3,.26,1.2,4160820,8830796,{seg:2,yaw:e*1.05,pitch:.95+n()*.3}));return Qn(t)},banana(){let n=Pn(6),t=[],e=new ke;e.add(Yt.cyl(.11,.18,1.7,9),9083466,{p:[0,.85,0],top:10138962}),e.add(Yt.cyl(.185,.2,.5,9),8018484,{p:[0,.25,0]}),t.push(No(e));for(let i=0;i<9;i++)t.push(lr(1.5+n()*.5,.3,1.5+n()*.6,4887093,10473554,{seg:8,notch:.12,yaw:i*.7+n()*.3,pitch:.95+n()*.5,y:1.62}));return t.forEach(i=>{delete i.attributes.uv}),Qn(t)},palm(){let n=Pn(7),t=[],e=new ke;for(let i=0;i<9;i++)e.add(Yt.cyl(.115-i*.004,.14-i*.004,.5,8),i%2?9729098:11044698,{p:[Math.sin(i*.16)*.35,.25+i*.47,0]});t.push(No(e));for(let i=0;i<13;i++){let s=lr(1.9+n()*.4,.27,2+n()*.6,4162610,9619276,{seg:11,notch:.6,yaw:i*.483,pitch:.9+n()*.45,y:0});s.translate(.35,4.3,0),t.push(s)}return Qn(t)},bamboo(){let n=Pn(8),t=[],e=new ke;for(let i=0;i<7;i++){let s=n()*6.28,r=.1+n()*.42,a=Math.cos(s)*r,o=Math.sin(s)*r,l=[a*.16,o*.16],c=9+n()*3|0,h=[8824894,10139722,7903800][i%3];for(let u=0;u<c;u++){let d=u*.55;if(e.add(Yt.cyl(.062,.066,.53,6),h,{p:[a+l[0]*d,d+.27,o+l[1]*d]}),e.add(Yt.cyl(.076,.076,.045,5),12832638,{p:[a+l[0]*d,d+.54,o+l[1]*d]}),u>4)for(let f=0;f<3;f++){let m=lr(.7+n()*.35,.065,1.2,5936687,11129176,{seg:3,yaw:n()*6.28,pitch:.5+n()*.4});m.translate(a+l[0]*d,d+.5,o+l[1]*d),t.push(m)}}}return t.push(No(e)),Qn(t)}};function Rm(n,t,e){let i=Pn(n),s=[],r=[],a=[],o=[],l=new Nt(3107381),c=new Nt(10932308),h=new Nt,u=new qe,d=new I,f=new I,m=new I(0,0,1),x=9,p=-9;t.forEach(v=>{x=Math.min(x,v[1]-v[3]),p=Math.max(p,v[1]+v[3])}),t.forEach(([v,w,y,T])=>{for(let _=0;_<e;_++){let g=1-2*(_+.5)/e,S=Math.sqrt(1-g*g),C=_*2.39996+n;f.set(Math.cos(C)*S,g,Math.sin(C)*S),u.setFromUnitVectors(m,d.copy(f).add(new I(i()-.5,i()-.5,i()-.5).multiplyScalar(.9)).normalize());let E=T*(.62+i()*.25),D=i()*6.28,U=Math.cos(D)*E,B=Math.sin(D)*E,G=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];for(let[W,O]of G){d.set(W*U-O*B,W*B+O*U,0).applyQuaternion(u).addScaledVector(f,T*.72);let F=w+d.y;s.push(v+d.x,F,y+d.z),r.push(f.x,f.y*.9+.35,f.z),a.push((W+1)/2,(O+1)/2),h.copy(l).lerp(c,Math.pow(In((F-x)/(p-x)),1.2)),o.push(h.r,h.g,h.b)}}});let A=new Be;return A.setAttribute("position",new Zt(s,3)),A.setAttribute("normal",new Zt(r,3)),A.setAttribute("uv",new Zt(a,2)),A.setAttribute("color",new Zt(o,3)),A}var Cm=()=>{let n=Pn(21);return Ti(128,128,t=>{t.clearRect(0,0,128,128);for(let e=0;e<46;e++){let i=n()*6.28,s=Math.sqrt(n())*46,r=190+n()*65|0;t.fillStyle=`rgb(${r},${r},${r})`,t.save(),t.translate(64+Math.cos(i)*s,64+Math.sin(i)*s),t.rotate(i+n()*1.4),t.beginPath(),t.moveTo(-14,0),t.quadraticCurveTo(0,-9,15,0),t.quadraticCurveTo(0,9,-14,0),t.fill(),t.restore()}})};function Ms(n,t,e,{shadow:i=!1,tint:s=.15}={}){let r=new Ja(n,t,e.length),a=new ln,o=new Nt,l=Pn(e.length+7);return e.forEach(([c,h,u=1,d=l()*6.28,f=null,m=1],x)=>{a.position.set(c,f??Em(c,h)-.04,h),a.rotation.set(0,d,0),a.scale.set(u,u*m,u),a.updateMatrix(),r.setMatrixAt(x,a.matrix);let p=1-s+l()*s*2;o.setRGB(p*(.96+l()*.1),p,p*(.9+l()*.12)),r.setColorAt(x,o)}),r.castShadow=i,r.receiveShadow=!1,r.frustumCulled=!1,r.raycast=()=>{},r}function Pm(n=.3,t=.34,e=!0){let i=new ke,s=7;for(let r=0;r<s;r++){let a=r/(s-1),o=n*(.72+.28*Math.sin(a*1.9)),l=16;for(let c=0;c<l;c++){let h=(c+r%2*.5)/l*6.283;i.add(Yt.rbox(o*.43,t/s*1.05,.04,.012),(c+r)%2?13211472:14727279,{p:[Math.cos(h)*o,t*(a*.92+.05),Math.sin(h)*o],r:[0,-h+Math.PI/2,0]})}}return i.add(Yt.torus(n*.99,.035,24),11895875,{p:[0,t,0],r:[Math.PI/2,0,0]}),i.add(Yt.torus(n*.73,.03,20),11041340,{p:[0,.02,0],r:[Math.PI/2,0,0]}),i.add(Yt.cyl(n*.8,n*.72,.03,16),e?9069104:13673818,{p:[0,e?.05:t,0]}),i.build({outline:.012})}function Im(){let n=new Ie,t=Pn(17),e=Ti(256,128,i=>{i.clearRect(0,0,256,128);for(let s=0;s<26;s++){let r=40+t()*176,a=1-Math.abs(r-128)/128,o=12+a*30*t()+8,l=i.createRadialGradient(r,92-a*40*t(),0,r,92-a*40*t(),o);l.addColorStop(0,"rgba(255,255,255,.95)"),l.addColorStop(.7,"rgba(255,255,255,.75)"),l.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=l,i.beginPath(),i.arc(r,90-a*34*t(),o,0,7),i.fill()}});for(let i=0;i<9;i++){let s=new Za(new qr({map:e,transparent:!0,depthWrite:!1,fog:!1,opacity:.92}));s.position.set(-70+i*17,27+t()*20,-88-t()*6);let r=20+t()*18;s.scale.set(r,r*.5,1),s.raycast=()=>{},n.add(s)}return n.userData.tick=(i,s)=>n.children.forEach(r=>{r.position.x+=s*.25,r.position.x>90&&(r.position.x=-90)}),n}var We=7,Ae={w:4,h:3.7,y:2.45},la=4.62,ji=.9,Ud=4.5,Lm=1,JM=n=>new Promise(t=>{let e=new Image;e.onload=()=>{let i=new Je(e);i.colorSpace=Ue,i.anisotropy=8,i.needsUpdate=!0,t(i)},e.onerror=()=>t(null),e.src=n});function kd(n,t=0){let e=new Ie,i=n.image.height/n.image.width,s=t||Math.min(4.1,2.35/i),r=s*i,a=new cn(s,r),o=18,l=t>2?.42:t?.16:.34;for(let h=0;h<o;h++){let u=new Nt(5911062).lerp(new Nt(12154938),h/o),d=new Hn({uniforms:{t:{value:n},c:{value:u}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D t; uniform vec3 c; varying vec2 u; void main(){ if(texture2D(t,u).a<.5) discard; gl_FragColor=vec4(c,1.); 
#include <colorspace_fragment>
 }`}),f=new se(a,d);f.position.set(0,r/2,-l+l*h/o),e.add(f)}let c=new se(a,new Qe({map:n,transparent:!0,alphaTest:.02}));return c.position.set(0,r/2,.004),c.renderOrder=2,e.add(c),e}var QM=(n,t)=>new hn({gradientMap:_d,map:Ti(128,128,e=>{e.fillStyle=t,e.fillRect(0,0,128,128),e.fillStyle="#fff3d6",e.beginPath(),e.roundRect(13,13,102,102,16),e.fill(),e.fillStyle="#3a2413",e.font="700 92px Readable",e.textAlign="center",e.fillText(n,64,92)})}),jM=(n,t,e)=>{let i=new se(new Un(e,e,e),QM(n,t));return i.castShadow=!0,i},Dm={bubuphonemes:n=>{let t=new ke;for(let i=0;i<14;i++){let s=i/14*6.283;t.add(Yt.tube([[-.75,Math.sin(s)*.3,Math.cos(s)*.3],[0,Math.sin(s)*.38,Math.cos(s)*.38],[.7,Math.sin(s)*.12,Math.cos(s)*.12]],.024,10),i%2?ar.bamboo:ar.bambooLight)}for(let[i,s]of[[-.74,.31],[-.4,.37],[0,.39],[.4,.28],[.68,.13]])t.add(Yt.torus(s,.035),ar.bambooDark,{p:[i,0,0],r:[0,Math.PI/2,0]});let e=t.build({outline:.01});e.position.y=.4,e.rotation.y=.35,n.add(e)},kampungwordexplorer:n=>{let t=Pm(.36,.42);n.add(t);let e=new ke;for(let[i,s,r,a]of[[-.12,.45,.05,9063034],[.13,.46,.08,10508938],[0,.5,-.12,8011628]])e.add(Yt.ball(.17),a,{p:[i,s,r],s:[1.2,.8,.9],r:[0,i*5,.3]});n.add(e.build({outline:.008}))},traceinthesand:n=>{let t=new ke;t.add(Yt.ball(1,20),ar.sand,{p:[0,-.1,0],s:[.85,.26,.5],top:15785134});for(let e=-3;e<=3;e++)t.add(Yt.capsule(.055,.26),e%2?16234912:16768196,{p:[-.2+e*.075,.38-Math.abs(e)*.025,.12],r:[-.3,0,-e*.26]});t.add(Yt.ball(.09),15771018,{p:[-.2,.2,.17]}),t.add(Yt.ball(1),14833212,{p:[.36,.3,.2],s:[.2,.13,.14]});for(let e of[-1,1]){t.add(Yt.ball(.045),16777215,{p:[.36+e*.07,.45,.26]}),t.add(Yt.ball(.025),2758672,{p:[.36+e*.07,.455,.3]}),t.add(Yt.ball(.075),14833212,{p:[.36+e*.27,.35,.27],s:[1,.8,.7]});for(let i=0;i<3;i++)t.add(Yt.capsule(.02,.13),13190703,{p:[.36+e*.22,.22,.12+i*.07],r:[0,0,e*.8]})}n.add(t.build({outline:.008}))},writeme:n=>{[["a","#d9503c",-.42,.24,.2],["b","#3f88c5",.1,.24,-.15],["c","#5aa748",-.14,.7,.1]].forEach(([t,e,i,s,r])=>{let a=jM(t,e,.46);a.position.set(i,s,0),a.rotation.y=r,n.add(a)})},myitd:n=>{let t=new ke;[[5941064,0,.05],[14723132,.2,-.15],[13195082,.4,.12]].forEach(([e,i,s])=>{let r={r:[0,s,0]};t.add(Yt.rbox(.95,.19,.66,.03),e,{...r,p:[0,i+.1,0]}),t.add(Yt.box(.9,.12,.66),16774102,{...r,p:[.04,i+.1,.02]})}),n.add(t.build({outline:.01}))},numberflicker:n=>{[[4168282,-.4,.2],[14241852,.36,-.2],[15316543,0,0]].forEach(([t,e,i],s)=>{let r=new ke,a=[];for(let c=0;c<84;c++){let h=c/84*6.283,u=.36+.025*Math.cos(h*21);a.push([Math.cos(h)*u,Math.sin(h)*u])}r.add(Yt.slab(a,.12,.03),t),r.add(Yt.cyl(.27,.27,.03,28),16774102,{p:[0,0,.1],r:[Math.PI/2,0,0]});let o=r.build({outline:.008}),l=new se(new cn(.46,.46),new Qe({transparent:!0,map:Ti(96,96,c=>{c.fillStyle="#3a2413",c.font="700 78px Readable",c.textAlign="center",c.fillText("123"[s===2?1:s*2],48,76)})}));l.position.z=.125,o.add(l),o.position.set(e,.38,s===2?.28:0),o.rotation.set(-.22,i,0),n.add(o)})}},Od={},Bm=new Set,mh=(n,t)=>{var e;return Od[e=n+t]??(Od[e]=JM(window.PICTURES[n][t]).then(i=>(Bm.add(i),i)))};function KM(n){let t=new Ie,e=new ke,i=n.length>1,s=i?.37:.56,r=i?1.86:1.62,a=i?.32:.6,o=a+(n.length-1)*(s+.03);for(let l of[-1,1])e.add(Yt.cyl(.05,.06,o+.15,8),9199672,{p:[l*.55,(o+.15)/2,-.04]});return n.forEach((l,c)=>e.add(Yt.rbox(r,s,.12,.05),Co[l]||7316804,{p:[0,o-c*(s+.03),0]})),t.add(e.build({outline:.012})),n.forEach((l,c)=>{let h=r-.12,u=s-(i?.08:.11),d=Math.round(h*320),f=Math.round(u*320),m=new se(new cn(h,u),new Qe({transparent:!0,map:Ti(d,f,x=>{x.fillStyle="#fff3d6",x.beginPath(),x.roundRect(4,4,d-8,f-8,f*.18),x.fill(),x.fillStyle="#"+new Nt(Co[l]||7316804).getHexString();let p=f*(i?.76:.68);x.font=`700 ${p}px Readable`,p*=Math.min(1,(d-40)/x.measureText(l).width),x.font=`700 ${p}px Readable`,x.textAlign="center",x.fillText(l,d/2,f/2+p*.345)})}));m.position.set(0,o-c*(s+.03),.066),t.add(m)}),t.position.set(.05,0,1.45),t.rotation.x=-.08,t}var Nm=()=>mh("menu","logo").then(n=>n&&kd(n,5));async function Hd(n,t){let e=new Ie,i=[],s=t.length,r=-We*.62,a=We*(s-1+.62),o=a-r,l=(r+a)/2,c=Pn(12);n.fog=new Ws(16310198,24,95);let h=new se(new Sn(200,24,16),new Hn({side:Ve,depthWrite:!1,fog:!1,vertexShader:"varying float h; void main(){ h=normalize(position).y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float h; void main(){ vec3 c=mix(vec3(1.,.9,.72),vec3(.99,.84,.66),smoothstep(-.02,.1,h)); c=mix(c,vec3(.52,.79,.9),smoothstep(.06,.36,h)); gl_FragColor=vec4(c,1.); }"}));e.add(h),e.add(new js(16773340,11569744,1.8));let u=new $s(16768168,2.5);u.castShadow=!0,u.shadow.mapSize.set(1536,1536),Object.assign(u.shadow.camera,{left:-12,right:12,top:10,bottom:-8,near:1,far:50}),u.shadow.bias=-6e-4,u.shadow.normalBias=.05,e.add(u,u.target);let d=Ti(256,256,k=>{k.fillStyle="#93b04a",k.fillRect(0,0,256,256);for(let tt=0;tt<420;tt++)k.fillStyle=["rgba(120,152,58,.5)","rgba(166,190,88,.5)","rgba(140,172,70,.5)"][tt%3],k.beginPath(),k.ellipse(c()*256,c()*256,4+tt%9,2+tt%4,tt,0,7),k.fill()},{repeat:[40,30]}),f=new se(new cn(240,170).rotateX(-Math.PI/2),Ro(16777215,{map:d}));f.position.set(l,0,-30),f.receiveShadow=!0,e.add(f);let m=[];for(let k=0;k<=80;k++)m.push([r-30+k*(o+60)/80,-1.05+.16*Math.sin(k*1.3)]);for(let k=80;k>=0;k--)m.push([r-30+k*(o+60)/80,1.05+.18*Math.sin(k*.9)]);let x=new se(new ho(new kn(m.map(k=>new at(...k)))).rotateX(-Math.PI/2),Ro(15123594));x.position.set(0,.012,2.9),x.receiveShadow=!0,e.add(x);let p=new ke,A=Ae.w/2,v=Ae.y-Ae.h/2,w=Ae.y+Ae.h/2,y=[12618322,12157513,13210972,11828293,12881752],T=.5,_=0,g=(k,tt,j,z)=>{z-j>.02&&tt>.02&&p.add(Yt.box(tt-.025,z-j,.14),y[(_*7+(j>1?2:0))%5],{p:[k+tt/2,(j+z)/2,0]})};for(let k=r;k<a-.01;){let tt=t.some((z,ut)=>k>ut*We-A-.01&&k<ut*We+A-.01),j=Math.min(k+T,a);for(let z=0;z<s;z++)for(let ut of[z*We-A,z*We+A])ut>k+.01&&ut<j&&(j=ut);tt?(g(k,j-k,.1,v),g(k,j-k,w,la)):g(k,j-k,.1,la),k=j,_++}p.add(Yt.box(o+.3,.3,.34),9396792,{p:[l,.15,.02]});for(let k=0;k<=s;k++){let tt=In(-We/2+k*We,r+.12,a-.12);p.add(Yt.cyl(.15,.17,la+.1,10),9199672,{p:[tt,la/2,.2],top:11040840})}let S=p.build({outline:0,material:To});e.add(S);let C=Ti(512,128,k=>{k.clearRect(0,0,512,128);for(let j=0;j<1500;j++){let z=j/1500*512,ut=104+c()*22;k.strokeStyle=["#c79a58","#b5864a","#d6ad6c","#a67840","#caa062"][c()*5|0],k.lineWidth=1.6,k.beginPath(),k.moveTo(z,0),k.lineTo(z+c()*6-3,ut),k.stroke()}let tt=k.createLinearGradient(0,0,0,128);tt.addColorStop(0,"rgba(70,40,15,.55)"),tt.addColorStop(.5,"rgba(70,40,15,0)"),k.globalCompositeOperation="source-atop",k.fillStyle=tt,k.fillRect(0,0,512,128)},{repeat:[o/4,1]});C.wrapT=Zn;let E=6,D=.86;for(let k=0;k<E;k++){let tt=new se(new cn(o+1.1,.92).translate(0,-.46,0),Ro(16777215,{map:C,alphaTest:.4,side:nn})),j=(E-k)*.62;tt.position.set(l+k%2*.03,la-.05+j*Math.sin(D),.62-j*Math.cos(D)+.02*(E-k)),tt.rotation.x=-(Math.PI/2-D),tt.castShadow=k===0,tt.receiveShadow=!0,e.add(tt)}let U=new ke;U.add(Yt.cyl(.17,.17,o+1.2,10),11041860,{p:[l,la+E*.62*Math.sin(D),.62-E*.62*Math.cos(D)],r:[0,0,Math.PI/2]}),e.add(U.build({outline:0}));let B=await Promise.all(t.map(async(k,tt)=>{let[j,z]=await Promise.all([mh(k.id,"logo"),mh(k.id,"inside")]),ut=new Ie;ut.position.x=tt*We,e.add(ut);let Ht=new ke,wt=k.paint,Ft=new Nt(wt).lerp(new Nt(16777215),.28).getHex(),$t=new Nt(wt).multiplyScalar(.72).getHex();for(let Wt of[-1,1])Ht.add(Yt.rbox(.3,Ae.h+.5,.42,.05),wt,{p:[Wt*(A+.1),Ae.y,.12]}),Ht.add(Yt.box(.05,Ae.h,ji),10120256,{p:[Wt*(A+.02),Ae.y,-ji/2]});Ht.add(Yt.rbox(Ae.w+.7,.32,.5,.05),wt,{p:[0,w+.12,.14]}),Ht.add(Yt.rbox(Ae.w+.95,.24,.86,.06),Ft,{p:[0,v-.1,.28]}),Ht.add(Yt.box(Ae.w,.05,ji),13211228,{p:[0,v-.02,-ji/2]}),Ht.add(Yt.box(Ae.w,.05,ji),8016432,{p:[0,w+.02,-ji/2]}),Ht.add(Yt.rbox(4.3,.16,.62,.05),10119740,{p:[0,Ud-.1,Lm-.16]});for(let Wt of[-1,1])Ht.add(Yt.box(.13,.13,1),8738863,{p:[Wt*1.7,Ud-.24,.55]});for(let Wt of[-1,1]){let L=new oe().makeRotationY(-Wt*.62).setPosition(Wt*(A+.27),Ae.y,.3),Se=1.02;Ht.add(Yt.rbox(Se,Ae.h-.1,.1,.03),wt,{p:[Wt*Se/2,0,0],m:L});for(let ee of[-1,1]){Ht.add(Yt.rbox(Se-.3,Ae.h/2-.35,.05,.02),$t,{p:[Wt*Se/2,ee*(Ae.h/4-.02),.045],m:L});for(let ge=0;ge<5;ge++)Ht.add(Yt.rbox(Se-.36,.13,.05,.02),Ft,{p:[Wt*Se/2,ee*(Ae.h/4-.02)+(ge-2)*.26,.075],r:[.35,0,0],m:L})}}let K=Ht.build({outline:.012});ut.add(K);let ft=Ae.w*1.09,dt=new se(new cn(ft,ft*z.image.height/z.image.width),new Qe({map:z,fog:!1}));dt.position.set(0,Ae.y,-ji),ut.add(dt);let _t=new se(dt.geometry,new Qe({transparent:!0,opacity:0,depthWrite:!1,fog:!1}));_t.position.z=.01,_t.visible=!1,dt.add(_t);let mt=new se(new cn(Ae.w,Ae.h),new Qe({transparent:!0,depthWrite:!1,map:Ti(128,128,Wt=>{let L=(Se,ee,ge,gt,Ne)=>{let zt=Wt.createLinearGradient(Se,ee,ge,gt);zt.addColorStop(0,`rgba(50,26,8,${Ne})`),zt.addColorStop(1,"rgba(50,26,8,0)"),Wt.fillStyle=zt,Wt.fillRect(0,0,128,128)};L(0,0,0,26,.5),L(0,0,14,0,.32),L(128,0,114,0,.32)})}));mt.position.set(0,Ae.y,-ji+.03),mt.renderOrder=3,ut.add(mt);let Vt=new ke;for(let Wt of[-1,1])Vt.add(Yt.box(.07,Ae.h,.03),16777215,{p:[Wt*(A-.035),Ae.y,.2]}),Vt.add(Yt.box(Ae.w,.07,.03),16777215,{p:[0,Ae.y+Wt*(Ae.h/2-.035),.2]});let It=new se(Vt.geometry(),new Qe({color:16773754,transparent:!0,opacity:0,depthWrite:!1}));ut.add(It);let ne=kd(j);ne.position.set(0,Ud-.03,Lm),ut.add(ne);let ie=new Ie;if(Dm[k.id])Dm[k.id](ie);else{let Wt=await mh(k.id,"icon");if(Wt){let L=kd(Wt,1.05);L.rotation.y=.25,ie.add(L)}}return ie.position.set(-1.5,0,1.3),ie.scale.setScalar(.82),ut.add(ie),ut.add(KM(k.subjects)),{id:k.id,root:ut,pic:dt,mov:_t,logo:ne,glow:It,pw:ft,ph:dt.geometry.parameters.height}})),G=(k,tt)=>Tm(new hn({vertexColors:!0,gradientMap:_d,side:nn,...k}),tt),W=G({},.05),O=G({},.012),F=G({map:Cm(),alphaTest:.45},.012),V=Rm(1,[[0,0,0,1.6],[1.4,-.5,.3,1.1],[-1.3,-.4,-.3,1.2],[.2,.2,1.2,1],[.1,.9,-.3,1]],22),H=new ke;H.add(Yt.cyl(.14,.28,5,8),10125408,{p:[0,2.5,0],top:12625016});let Q=[];for(let k=0;k<64;k++)Q.push([r-22+c()*(o+44),-7-c()*20,1.25+c()*.8]);for(let[k,tt,j]of[[r-5,-5,1.2],[a+5,-5,1.2]])Q.push([k,tt,j]);e.add(Ms(No(H),To,Q.map(([k,tt,j],z)=>[k,tt,j,z])),Ms(V,F,Q.map(([k,tt,j],z)=>[k,tt,j*1.15,z*1.7,5*j,.9]),{tint:.18}));let st=[],pt=[],et=[];for(let k=0;k<=s;k++){let tt=-We/2+k*We;k>0&&k<s&&(k%2?st:pt).push([tt,.95,.85])}for(let k=0;k<170;k++){let tt=r-14+c()*(o+28),j=k%3?4.3+c()*3.4:.7+c()*.9;j<2&&t.some((z,ut)=>Math.abs(tt-ut*We+1.5)<1.1)||et.push([tt,j,.6+c()*.6])}e.add(Ms(oa.fern(),W,[...st,[r-1.2,.4,1.1],[a+1.2,.4,1.1]],{shadow:!0}),Ms(oa.broad(),W,pt,{shadow:!0}),Ms(oa.grass(),W,et,{tint:.14})),e.add(Ms(oa.banana(),W,[[r-2.6,-.8,1.35],[a+2.6,-.8,1.35]],{shadow:!0}),Ms(oa.palm(),O,[[r-4.4,-2.4,1.5],[a+4.4,-2.4,1.5]],{shadow:!0}));let q=Im();return q.position.set(l,-6,10),e.add(q),i.push(q.userData.tick),n.add(e),{wins:B,sun:u,gone(){n.remove(e),u.shadow.dispose(),e.traverse(k=>{k.geometry&&k.geometry.dispose();let tt=k.material;if(!tt||tt===To||tt===Ed)return;let j=tt.map||tt.uniforms&&tt.uniforms.t&&tt.uniforms.t.value;j&&!Bm.has(j)&&!j.isVideoTexture&&j.dispose(),tt.dispose()})},tick(k,tt,j){ph.value=k,i.forEach(z=>z(k,tt)),h.position.copy(j.position),u.target.position.set(j.position.x,2,0),u.position.set(j.position.x-7,13,13),B.forEach((z,ut)=>{let Ht=j.position.z,wt=ji/Math.max(.2,Ht),Ft=z.root.position.x-j.position.x,$t=Ae.y-j.position.y,K=Math.max(0,(z.pw-Ae.w*(1+wt))/2-.02),ft=Math.max(0,(z.ph-Ae.h*(1+wt))/2-.02),dt=Ft*wt,_t=$t*wt;z.pic.position.x=dt-In(dt*.4,-K,K),z.pic.position.y=Ae.y+_t-In(_t*.4,-ft,ft)})}}}function Fm(){let n=new Ie,t=new Ie;n.add(t);let e=12745276,i=9392936,s=16773334,r=2758672,a=new ke,o=(f,m,x,p)=>a.add(Yt.ball(1,30),f,{p:m,s:x,r:p});o(e,[0,.6,-.08],[.25,.25,.4]),o(s,[0,.47,-.04],[.19,.17,.33]),o(s,[0,.72,-.48],[.06,.1,.06]),o(i,[0,.77,-.46],[.06,.09,.05]),a.add(Yt.capsule(.12,.2),e,{p:[0,.82,.27],r:[.5,0,0]}),o(s,[0,.74,.37],[.085,.16,.05],[.45,0,0]),t.add(a.build({outline:.012}));let l=new Ie;l.position.set(0,1.02,.36);let c=new ke,h=(f,m,x,p)=>c.add(Yt.ball(1,18),f,{p:m,s:x,r:p});h(e,[0,.1,0],[.23,.21,.23]),h(s,[0,.03,.2],[.13,.1,.16]),h(r,[0,.075,.35],[.055,.04,.03]);for(let f of[-1,1])h(e,[f*.2,.31,-.06],[.085,.17,.05],[0,0,-f*.5]),h(15771018,[f*.202,.3,-.025],[.05,.12,.035],[0,0,-f*.5]),h(r,[f*.135,.13,.155],[.062,.078,.05]),h(16777215,[f*.125,.163,.202],[.02,.024,.012]),h(15768186,[f*.165,.03,.14],[.04,.025,.03]);let u=c.build({outline:.007});u.receiveShadow=!1,l.add(u),t.add(l);let d=[[-.086,.17],[.086,.17],[-.086,-.26],[.086,-.26]].map(([f,m])=>{let x=new ke;x.add(Yt.cyl(.05,.034,.42,8),e,{p:[0,-.2,0]}),x.add(Yt.cyl(.04,.05,.08,8),r,{p:[0,-.42,.01]});let p=new Ie;return p.add(x.build({outline:.009})),p.position.set(f,.46,m),t.add(p),p});return n.scale.setScalar(1.25),n.userData={run:!1,hop:0,tick(f,m){let x=n.userData,p=Math.min(1,m*14),A=Math.sin(f*16);d.forEach((v,w)=>{let y=x.run?A*(w%3?-.8:.8):0;v.rotation.x+=(y-v.rotation.x)*p}),x.hop=Math.max(0,x.hop-m),t.position.y=x.run?Math.abs(Math.cos(f*16))*.09:x.hop?Math.abs(Math.sin(f*8))*.35:0,l.rotation.x=Math.sin(f*1.7)*.06,l.rotation.z=Math.sin(f*.9)*.1}},n.traverse(f=>{f.userData.hull&&(f.castShadow=!0)}),im(n,1.3)}var cr={cat:"data:image/webp;base64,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",frog:"data:image/webp;base64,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",cub:"data:image/webp;base64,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",duck:"data:image/webp;base64,UklGRqAQAABXRUJQVlA4WAoAAAAwAAAAvwAAvwAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZBTFBIpAEAAAEnIBBI4WYXEZGBxDaSHEmqnkkDVhmg2oATbUDvTPpv1aqqyuu7l4jo/wTY/zputG1WkqyqNisfrIo6nyxyOp8uYo58oZYjX6pkw9c2IXx1k8HXQ8SbA0UsHpCwoauE7gMF9K0CuhOnfPRGuu7GdPRHsk0AJusjMOVaI7RcjKmvJepBCHnMs4ZBGsbVhyQ9EPVBHlnlkZzlka2oI5s8cpbHJo9VHiGP+qo8zvIwBkd5Nn59+I6J5iCWaFIHi9qzwMTB4h4ztGKh4x0seg+HcFd5a7TJwtPdNh+PNEvoBru7KZbUzfJ7Id/Ry/J3J8gzdVAHEwcTBxPXTF2Vd/CbssEPo1P9WpDr6+jHIP0bU9xaOrhVeYcgb4kQZONQRZgDfz4mr7AeELHI61/YQR5FbOSZvEXcQlcFC8XRO92RAo5t99Dpg3cvxexIAQtvFrPNyqcbBXTerUwaKK1Xsau4ZhRH5CteAvXZT0eThx+PWZ79dDR5GL5Zno0ehm+Sh+Hj709F3iQPv33M8oo8+92jycPwzfJs9DB8szwbvYM8yDN1TR5CAFZQOCAGDQAAMD0AnQEqwADAAD49HoxEoiGhEbiNhCADxLK3fjOngFQaPDy3nhXT/Y/hb8bun7Ov2t8qvwk9WHmFfq50s/3G9Qn7KfsP7y3o7/0PqAdJr6AHl0+yV+6P7W+1xmyn9Y7Zf7X0vnkBJD9s/vHzM+0t8oHsfwAvVP9s/MPiqQAfkf9H/z/5dear/Kej3cWf6jyo/Ap8V9gD+Rf1D/mfdH8gf91913tZ/O/8R/0v8f8BH8l/oP+v/vH71/475wPXb+1/sQ/rMUMKAcy0DY4UAqT/oVvG/X+71+gdmBcmmYltoQ0NO1ORbT41O/nl/DIpyQHONaiSC0tKQPfRvNiv//1uOEsalan/qZ4RxECTxzkWlvjQvVTDVEXeoRBIXQXckjyGbK+Ic6V2CvApAAVyQ+wlOONtgjCnghQFWg/v5U9xbTdgv982EQ6R5+dYpNZT5++067ase6TI+NYlTpEpyC9Wd29wmPwpYA3o3wgl2JeJ59EUfb5jlHqSL9IKqd1iGjFdoAfVbbQ9mopLx3lDoWSLT8q97wtXRZCqII+Ckt4bDe4Vg11MfgNx+bWxnTGhKJomCH3inotztIu8qpfNjICtyiIbHP8igiLYLtRmX/61qDWAqPs0aM+gK5QTYLsHYdGgseSR2qAaWZRkiP32YCxohkkAAP7+fJQAADJ+Wj1AKf6Tyy6vnfUeiLEWtAkcXdHphwtEcim/uN5O5Du+TD361XNargwL8Zxq4fq89/zBXOWM2l97k8UN+K5GHDPz6dkAIceVutVQDiV5YHO3dJ2qLbDjqFGSWyPiwynVqmOHbEvfJnrbtGXwCJaCB9vE714ZpbVLb7n/rqNsNeJrtzzT4fMr0/vK2q4Hl60ro2soxP92AcPwuGymgEZTaYr5WXseGeCBn83xamhd+Qic8GRA4mSvo28vpU/Efm+XJmVjcvp8UxxQN96axWcKv9JOdAzc+98rUsHIGtImX+t35HAvkwpTt/XR8EADKhvwx78ENrGbXL+N2C0n9DM271fUTnA4MWSi//lUw4f4NKX3dacEqiiu3Ovk8aJ6u+L+DnzkPNoitef+/MUODUJ8aNoADOgDzgrtn82q8p+5//mgE72Te+0xGnYuP+8Vo7wJIgX4OLTX+BTUOpkSU/+VYchGc82Eii+HAcu3ETCwVt8niCAHhVDzcAR2tK9puCjG2RqYxUCB2Fu7JyP6clAWTKUn/akoyYhHQf5otmEAnYG+b4AdabVgRg8jo+L9h8rtq+TeB2Fk3QxtSSm72xGMATOJ+5lSALqMbhpxvwRsYvdMy6474MzsYLL5IvgaGkW2kCIjKSkg0T8wkFnBisBS1jSNuu75npH6CkfRJAdU3SzePr4Jc6zQ6TtRBMesK92yc6noKdxjH54jx2ISyI+mB0GTPXPuUd9+dBoNUEZkPjOz1us+S/3ykd0r1aRN2Wl05KQ575ofDcc9cDhNfbn2x+/P9N50XbM0OLjGfJaQ8EabuRHqvHwD1+0kOraWEAVC4zFXOuGcPLtiRri73b+w+IYQCMx785MhBlnkqX4H5O1HfN+DPfqJW5NyHah5GBXJ+ZajLz5Ilvve6P/ExqILYcEErfl6wJPY6hkO747AvyvLtvPLC0uku3fgSfzuTQERb9lY8eOJ9af4bEVhNfH3jCP7f+PsV+wfdKMzVcprmdqZd1gl9H/HUZfBvFVq/LpiQ10P6LzXAyiKY+sCuLsnMW3utO3zaf2RH6S10k7GUcqe8knii8HMWWT9OxZnWyQF2W9EycIpJ3AM4i7bXqD9LM++0VGzngED9EmJba0/nPimB15jJBCaVL08ZryBf/6qjCxn4ALK2pfcVxTdKikuuNNsU3Qq7jQ2cBxAswpGuZt4hAeWZvSEydwj6cQLXizn1HAc5fYBbkL0xkrapuDAshF7sNSGs0eIzb8Gx5d642dtuUgi+57nVGZT05jxgw1js3y1rBsF/j9GTEjJv/SAB+uczm8CELOweZxv+00KsKB/8cJ+IHgd7uF+dSgg9PxCVm34Ck8cPmxH3oyRDuPuUQrDjOnj/PA8AiNJOpokq+1Dik8KK2aqbUj2tpZkyYwOufvUdvGYFpWOsip/m7JGParW8YBAvNpZp3MhVyzy6jPTIeTr0/JZ+6UzkpZeywOCdJ1euY1z09aTBP+VE6IpjRACBfd9Fn4SD6nZv6c/HiXxNbEzR6dqVZ7vZ0fsLOaPK0sff1nNsXc1B91au9yINnb8k6Dn4wTT7qp6C37Q2DkY1wJ6jXy1S7VrDttOLioFSDI4WRqXBvIz5qlknFmG5h+kyQoKlrgdOn/4iuq4RPuFsfvISmhQmS+riSFTs3JJu7IdRY+8CwQ3ydC+odj5H+jmu71eS2fp1S64kaEDbsbP+z8Y68AZPeyGoMsr+p93+DcARRuUoXwia7k18CEUZacorQbW2xdezPjiNE0D2bEDoC6nFPZYNp8lN//vGQ5LLkQeYR/UIbHBAhtjV4QIAz3TPNtkPrBlfx+zPkO0uYeqpNvUZFyDWnByf7oOgEkH4KDYkrN5/Bwf4AExQzeTZD/tgE47+KQlMeMCrcwS83jzK4ahNpxR7xeR91eOwrj3cKmDK7E+gKZ02Bu4LgFG+SmLvUUDIk3YArh74H30onl5sC4LUXUuX4+RWCbi/o6/2hqrgEwLerdp31cLoTfIfdxpa5J+luA6Y6/vByK7sx+oSLW5Yg71N85sfDRrcz/ObH0pHnSaCLuk/3ESlKEhXDfOVcgN3qMN1T2qGoThqvgc0HwFfAD7gSbfmva3E98z+6euZdvkAcrfv9aWzArDMjXUqz/80TkIYST+MP//8ZVrTpryRH+RxxRyCq+iAgnc/iPHmpSHm8XCxMRyqETlG9kOvQ6bA+Uv+/UQYDgEiz01p3ZihD/U4Mz/XEDfLgKs3BHw8S+SXsGkAUL6E0YHM3FTjM7xj2/7sJSlaA3WmPfqOYakaquNx9ZLQDJhudk8wYE+wHT8tXx4l0Pb+xFXp6oksfeSKbdbmnLI9UATcETaAr2sLDToJ0RAhYAAKqEftbAunMnd1IzYyLRewxaQR9Y6vZ1v3NWyjQ+fYBJ9Q2eNj3DTJGUHiK0Glbrc7ru+YN0zFFIg7lLqnj5Eu3g3Zy5CdjmqvFGtC0EYL8o8GFVo+ovHnJiY3mL/43J2sNIr8B1fbYrqcsiBhiFoYuVa/pbdQ3B9Xiy2Cs9WBb3RPJJ76CpdAEpJb1QDKcF0m53WZh7AlQsUfNo9RRMV5mIgc0ENIHWmRVcP2WzoqpMVT3Z014mJ8GecqIsCBJE5LYxTOSHwOFnIAjIEB5g5jBDegH2Jdcv/GF/6daR7FabToCYYpKZpamrB7vZtT6AiQEgDFtpQZffK4K3HvpJwLZprFVZWyGUQMhVWJewlLTs0N8u81NU6kG8hbz4WH/QQzqMnoW9CBBBLw51vlzBKTp/hraWxMTF889AYZ4RbhCVxTiuT88/72Sr7n3y4sGVYB6xjhueVL5esjtD2PVrro1Dbp174L59gzh6hR9+f+czfsH9mv1G9n22Lm49j6KMO7/jjs/8wRHRsTkcCYzSY0pTcHJNJjvhuNO3O04k0dDzqbIhB813DDvucvndLNe4yRe1A6PowHrQ1DohEno2wtJ+BKPH2TONeJSMIrkyiBvF/GDMqx6cnl0HzMlbkeDVREwqsM/WdArdwBp++XUxNm/w0nFYutmeV6dDw81tBVUXD/nSfV6WdrC4GCI7TSm5El/OH6pnOEB8JrlVZvvEALcETQUeIvyxsGpZCQdcj0eR217iEIPlE/bFB9oUBmxkJXABsFueXFcxi9Ptb1C5P56AMDrxW1DIOTcqtYdcxDTf1/XGiNF26OcxDCiZZWpABsbvRRrC9fWhcq2rqnqQo0R0Bq3983vPsT22cdhGL4BQh4f12O1Mx/8SD4qDeRhLK1UqH8OfL+XlDCrOFRQ56fEsnNIPZccxK+rRIhVY2nSn9BUdGesUKAYuCGRfZWTLb6FQ0RpjMegvezygN1ge05A6xt7YeHvW05HL9cRwT4vXJ1Sy6VzWde+nPvyqorqKEtv2glkp/tMD7R1OmFFF9I7WjL+pKsfAoGnBlNdajXFgR5hEkTVdcuMhzrNG/SujGEg2CFqTUH3z95ltnzVgv14ewh/1Jw1X/ibxq89uanT3ZQZJEfbX5zu1MsdDF+W77V2qoK3G///pApghqq++XDpdg3dIVvDR4FAKF1gcJFgLDpiMHpDJTWCPwfj72+1l4YFJJvih/78i0lD3LXEvWlRkBlEp7N6djom4rZZKilB6KhIY2oJHZUgNFRael3BWDj+dSkqtRo1KCOlLspgNho7Z7Ev/bMt0i5R3wx8juYJ/S+V+9p9x08o85fHyleJlA3iBRYawKzikQ23Jss6SnPCwiqF2fk5CbaHVBp41ADAO/rjkYFf/l7Wq74aAAAA==",chick:"data:image/webp;base64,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",goat:"data:image/webp;base64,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",fish:"data:image/webp;base64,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",crab:"data:image/webp;base64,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",bee:"data:image/webp;base64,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",bug:"data:image/webp;base64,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",bat:"data:image/webp;base64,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",moth:"data:image/webp;base64,UklGRpAfAABXRUJQVlA4WAoAAAAwAAAAvwAAvwAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZBTFBIuQIAAAEnIBBI4WYXEZEBxdp2rADVHUgBLKUAdFEASykgA7f/pmCS+cS/vhfR/wnA/3tcEsC5xUZgSSNlCkkgVSOpXAfayP1B1iETyUymYVhUUmooKSwOoj3JEDRmUo7Tc81KriVygMNykUKKTUkld8vcX7aQPMnTdtO99qcOkmJTn4x219hHOxwXKfdZuk8lT8fUnzpIruT0tpEX3dJf9mVS3pRcfXt/6lOb+KS/xUdbRYxYI71tNTCkVkCxgowB36mcgYNSAaO6hBRASXVh2Ox5Aqy4jgPPVdo9GNlBUgClG0Ora64hY+H2AIBnx+iO9aEODK82qSDjYTfh1ZQR4dViR4jqWiwSA2CQhxoQ5lXaH7l0xqElPliWOF5fJmB5QcDXo3xGpDaJaLNNEcGGkO/olGaJKNv2iOj8Djs8czzqke+k5cvH1Gr5/DWN8onWVInWj/3Re9a46U1dXRxy7efgsHMfC4dOHWwcfGq2cfip0cYAU5ONIaYGG4NM1TaGmWox0EoaiVTZGOpcg8FW0GhW18FwZw8DdlwRrSZlyGK5YzoNG4OeSjmqtcSwCxqXvDHwF41MHndkBLAx9AnIsa0Ag/8GLOFpdPL9l6Pb+dP/ju68ots1Ovn5sUU3ITpAY5NvAWIDgCuy86GRyQN3XDvec1QryhqTwHpENMH56Y7l/IDKOYIVTe8I9jYM8Zu2xJBaaAzyK++IYf6WbTFM37IlhtQCja6SNELTq4moQZvsbbTN3Ym02ZrAgiZzG7QQm7bAMLBhHK0nHq0nwwBQE4ZBNfFpNTTXWgCwlfCsJe1QSR5waCV0qHXwer2tL6gjPaDK9La8pbejCrrUCoJifgiKuYL0gdsH4wPGCuj0cM0WLAnWwzX1gsOxomF2CPpVk6BpNgl6VoOgsRoEfWtB0FwLgt71ZUKHx4vgn50AVlA4IOAaAADwWwCdASrAAMAAPj0ai0OiIaEUqY3gIAPEsbdwYAAzEylzN/e+b5cP8DuhlgeWE+//xvU9+mfYK/Wbpj+YX9u/Wu9GP+39JnqSfQA/YD1ovVp/wHSAf//YSf7v6KPCj9j4d+Nv1Z7e+vFjf6qc0f3O/f/4b0f71+AL+XfzP/Zf2r1B/pe2L2P/K/sP7AXtD9a/3n+F/df/K+oBqZeBPYA/l/9b/3vq3/xPAw++/7j2AP5Z/af+b/c/yq+mb+u/8/+t/zf7Pezv8//zn/p/zvwC/y3+q/73/D/vn8Xvr5/dD//+5n+sf/Q/P8/opIGwRSQNgikgbBFJA2CG1eeRMftVaOWL7aPXmG4OZImq0s2Lxr3aWQJ1X1tDxcaaz/DTlqDd43RJeebvPX0FYOGv7DZvtmPnWsGuwSVgNL73r/Nn8bb3bLJoGXyARM/TBHCFS069xGsgZzxAx0DO+EX82S4XDp9dQquA3TvT2nob6x5rsOD+ua/C3rhJcVjzijCJ8mMhXfmqCgnDC339o0ESt33zwVP3zJdyioGx/GbgmYIDGoiwOr0hpJEWvm4fE6J5tTrE90XmCnmvUFRHDMUx9RaAtZLtCBjzJ9tzY21JMhcIVCje333K+JIN21e56OHK0xOK9hnvQeQi9yu76cPWwmET6LQC/uyfCa1dWo8ZYU9Xpl+HPGX+7eSI/4J0NselWfjMUAFlrNnUkdSR9vcNg+Ymz1la1/4GwwuuBNyzFxpcUk/ufiwLbsPrA9gM2fT849YA1paXSFyj/TlUnJfV0o8tuXR1U/xzG9q+lPruqQP+v9c/eOcs3KNvP0z67UtQzekJn3ZYhoSh+xQq6VbYeuVLfqlR6GWl2uOvjA2earx7xFkkXaVyHOqYbid1EHsuj6wIWmzm0tLP2ukFgLAsrJz5K/V70R/2Hy6cC4h7eBCndFCFmx8/QclN0u5DPzUpVx118ZQdkOD05SXdVq1myLb5sm9wtoz1M+AA/uxBwAAABierYeMgWN2Qt+Xz2A2P64bfjvSqXVex9bWc0YRVmciCaoI30XwEOqkkvyVktRgBP7G+Sb7r0Kcs7xl61YPlSZHd6+pI/x2niBiymzyFvinVYsAwj6GvMc2Hr3l79BN+yPqx0bF8lPmzi7CNYHP0Z/xWiefbtiSmWVwEAhmanslHJsBDRi1ljsjgKgOV7jl91hF5NguhGf+uT1aFaBhyXjkmnj0IIWuqnn5Y8FV6/u4SEgEAJsGUvcwkGV+mFxlOiih4KNwXLNJdg21C+ha/gcSqTKv1L+zqkSV/DTGGFS0fThKB7uv+RSIyMFhjfJRs5rq7+lQSRM7egKGmQw6s7Z2zsjC3/PQlS1o6TZndUwJSsWYtr6AtDIpNGKyHj0vJgUeazEa72oi0fz1W4dNKx0d8q9zq9APsywMu2Azh7l5oY6CRstGUJjaiAjc56+GNMGHaoCGSUbNwNK8g6cPKJxxnIZcm6KGVeBMW1TtIslf1rIiQfB3kqt98p2SBToIpPNiZmNDpD6Ozk7k+nF6KLCKmW+DA7tCycun3VJOOvQMl/A3ys8gkBMQAgBPwZQlC8232J9pVBptrFgWGkEaHYiRI2+WuDYtbpcaqe5uZkX30/og845+YdJcOK1QrVswINHJs5oVNdGopHJl1YhgiYawaSS677mKz5iLApGgr+XF1NHvWFFTGsbZhtXtoAQWYkdYJk0gZjIAK6FHvLXX8ZrHT88lxZIiNnFOhZb9WY9gEr4z4+FlAKZVATcC5+EJXo1uB6MpAds3q/OwIMnmK4rCZNHmr+2tkc8paKJWq3/OlMf5J9nGHAwzLdU4/iXIUZ/Mp0KUJXUCcCzfrMpumIJd4gSixJ7W7enYeK82eo047vUsecPLrnzYKFwo0Ep7MWybDJC8Enx4uHQsRhVaUaQzMNXi5uOAD1l5FzeReu9IAAiIquh4+S8IC1l5AaCj2UYMW/hJ4WihFWrS4ZI50+Qz21U/PrzJTdb+zGXhTzzRocJE1tVGw92kbFd0RCmchREpcTFTXf0rWnWlfoOT7Hlxs1hBevIKuOMi0tz+6uJKoMpTFRBCAa9j2OIeBhWeMrAkhqyOCZ6QENFOI4Dgo8+afJXn3heXAC2PSOPIGWAh2ic+PexOz5GJNd/0vG2UnpliAV+Y7//5oji5YMkU5Byj6DKRZ4gHubxyyjGSH/pCtUotzPenEiFRzufoo9+fpmenj1iZ8fRYr7W8F5vWwl0BaL2IL81IASuuuwb/8p67wDhDsn5TwoBGyV4rZCwc5PtGIzvt2LXpslhY8Kzv8yiaC8FXkTKxTDa1g4LoyrBNs0adIWT//8FlTiNA1AwpI8HExLEboAjsWhW/DtvX9O9p0eoxXE1MW0UAIamvy2Ie2v+SjqriI2icYZ//19Yyy8PwitBKuQ69HYnD61ZJEKln+nK2vUPpct8k6ZW2ofCFyveTp2VW9LpAI/fV6UMu/NH/wfvyhx6PHvNBOE1eKb9Qy9IQQg9dBdWc14uT9Kt5uQIYv2qokK/E3oAMdrZfXaRanE9q4BjZL5piBLeX38NMz0fSQB+AEHe+1hNsj+zLjKN91O1Zg3SSxVQIUiWKL2oHK+l3SYOxY1IvHvMQMjPibEJmYnTDXgqOk6q8SL8YAjUNRtg5AP2y4vdG6As4oxb0grc7ncilzZ52mrXftrH+xj+T0wff8+fCHLlxAI7ZWpT4tMkkvVS+LSR0A9/TgdbmpIu3YJQGkTIeQFEhpfEvSTOWltn7+mpyPICJk/datrIq9FJIUm0hS8wdPNWq4qK69Y98H9TxX2A2t2AJT9y/X7GQFZ5mYD7p8b/8Pa4YCKAAfWW9+ttGGQ2iOEV1XdVogxDuHi0ssSxpf0Eh07rAPzEgARn3+duv8fUXvgHVGZXyl29zYCqWSHYSkDeGUUNjbKkhmPnnuBqfPnt3oPBE960vnR8ypr81napKllZZ7Z09CdjBfq4B5uOV64tcYbQAKCbfRhmH8W1MLzrdiXcfPailEnOOwloHDfug+/7uO5heyLyLNLbOwV6/emgVOXoNemctM9AQg1rsXq0P273J5DkmI4oFwtpuvUrK5UhuRjZ1x9fyjJNYcXT7e5UIMp9Wpzs4oEj3sF54R7PuroqfH6zSyuNApk4JXg0WbDDatE/kAHexO2a65/65XDSGaRmpPf9lX4aobPCAIVOm28bKU5j7qFE+Gy5OMnvsJ1HGejDsVtjzRO/UsSbeweEjyE/aUaVf7Zo6MsIDXTs5qx8d6eGNWr60WQ5v+ubDjDJ8y8QxOQD2Z7ePWHb4YQepgPwpi4QuoDKIOLIDpUmhuIO5kL7RhxHh7mnewAVyds7VJPu/0IvFUR1s2jNf/Q8XCnQSKjRrVoxsjsHZp4Hg4w7D25zv34GsUgTC1s1GS+BaFAEFqn5ZLwFgZYNKpZEtMBFGUdiNLs9BK6fZp+t8ABT+0egtLINuBzLiP9BfqMjk3g8iAowD6pbv16+k+jbSt639IgCRmI6kbvwhj5wpuifCd3mSagC3m9ZkkBg0FBaL3AvE7fhNE0B7jM18Aj0j+2L1mF3/hEGC1veavqVvSYkE/8/iA9IEJ+r1ESVsDiP2uMc/F0om4cy3Zt8mYbfZ1hrInCX2VydESQBY2+agi1GUQWOYivNj1eiqo+MpCZ8ZubK8kL0TTCWq6iXwBJJbwYczgkO6t/IzTIi9EoYrhbD0plntRfcBfMPyE4ImzgZOnRcN8s0dAt5NwRR4d31AWiENYpCJ6Pg8OGi+qjedBEC92OMakh1Ah+zNIUKRBoXRgyJw8hXl9/k0IsslCDeHMceirYZ8S7h5IVmCC++ZoM0qOrs9jo6+xIl7kmwD4jARpy+BR10XyDrfaHunYo0/96butj17oCR5pl0dtpjTQhUJPWPQWlgpuno7CpMNLOCJPio9ENpx3iZRKqzuD8+bEJhirSXBbQ9d037PynLP3ZhDBiD5SBHJouL0uP1aH5znofERxcjgWBVB+F4jDprtmk+ebA1b+Px9q7q4qrlnVE7rMkYeWc21cLCkrq7xPxcc9q+OLmAjFLfCS0+7hfoC570ZAYgERl4yoLgXdsZKWEeEebljFSgGd2Mlw8Tlf87AelGuAGjL+9Tfi4Fc4TtfX8CFngNrNCxypkNnMtQWJpKaWBlmxGvtjepgIKMlBjWYmVCe8KXjNpW0RKET+rypLdQyqd6r1F+CDPwX0cRX67uZ319sT+vmasNzZHRMtkfBOsQ17MMv3O6DxG6reMUQEjyBRbhrTN7Pqu1dmuEWlNIlopL7/j1GrUkAX/vHjgHbfO7v6UTNO+5agMA4Ao0Jki5DN8WmhMermBH+fdd60Jr1bauudqqZJEMgpNeT7kjAYXoSlT8zqga6Szf8Di7DHu9pUSPZawd5SJ/WOQkTJVVKDivUA3b2draIfn32iQEBba9PNEaCJqWABWkAonE3H+6YzE1O0lWwkaRNyOOzIK/NOG6zxp7PtjaWPyTgtydzgbierho9/3sd0l6+9/OKoMYPmMF4ljrHdPV+XMfAsASkuV3SlVEfKQcA4P6fdSdrq0IvZ140nqUR6mbbfNMEnCJs1mfI7g032Jdg6O/SficQdC6qgzldrqXVX5/zeCM1VLgllr6wrcHOVYHIqQUkrRaJT+uasRgStmgpbblNlrpeTsJTqbeinjPVcxO0xyoCxDRrASQ0Bl1wWZgiSFMaRTWm35OHMx62cH0aCNkh6tf8yaT+Fp6+qqk7vDhVE3etg+56D8ivwCItNN+VaQ5JRDV9CgL/ZLJTn6fFca4w/eA31F/PvdVfFDY99R/OL/xlz6J1eMd1zUcIycTpCC5wKOn6HxlvZCv7KgWgfb6/gnaU5SXa7wAFZPNtyqcQLKGKxhRIl8xxl9m9YSzfVfK+cmBn6c4Ho668y7qDFk1sDrSPS0t7es0IlSOiuBZYDF0bD3X2HjBV2l4rm7/6Yy0mMf5dzI9qlJ0cxWbTtltKCkTcPDR+FkaI7/Ox+SajcEGFKfPy25JXM6VgG0uOAtF1h1Oh7p/13DI5iv/JC9FB7FKgroQw5e1eaJxus5rlXbiRQrq5bCc/lW5oaK7fFdCqA5kfFMvqDyVH8PUYLIc4fgWk54u2nxaIY5NNdIoLxRgqMyEEJgsWuXJUF+2RNBy3mraKS7FQZ+l3lodvOIlFoL8Ck3owxE3cCukptM5smGIswkexspeKSlbZVCQPqdRpkufnmjJEGR5/md408xDRBpwC88EhKXLaAGXAPITEVFtTiDWsbkkfeLVJt77aUFyok0jdDFXEURcjFJt6PXZlD5Pn3Yc8mFOEys+8AR1CAkWxQj4de4EUZFWKabtzEQMvatRsTeTBdQeaeGbaeMruVrngariPFrKKvQuvlH8/PwGa6u14SW0gDZJC7/XuGM1X0XAphHLbjbtUJZ5r2lavOWXva50Txl+mAfWVLQd9JrC/jsz0jJGWEvT3zog1GK8ZUW7/6+lLK8yNExKOo2YshZMuw/LqZgDWpnMRCeYu0Eye9anPvSLyqVQoa9xGkAhKBPjSFu5ZNKFVyrWk8tF1uIth7eQmZm5RBzgGEi6J/3kt/f3qbEA8InAnmfh5rV6PXrA15QD96xFJYo4fHvLh29XajruWaC2YZqVMC5HNm7tNs/apk+tuedxKH6CryFborNdKmjTHq58yPcwBEsKe5bDS5RrsC4Pievd4mqOKBN0R55w3jOkAC6EnB2pm/fGkL/rGjVo8yDVnJ57TYo7zTQpoCmFwhfBxGXveoGxjLWOj/fcDnl4h4MGW5p3ubjuHRFRscMtSJ8aa2XMZwO/41QjgcVvOiZkeFwqwjxZiTlnL2G38ePaO92Allex3ZhMRw3vgK5GLkcZbXc+KyGrwgyGsFaPOD6LRYuEPW4vax/xhLl5txiq9te4YZyG5TXrcy6qzoGJg5AqU6OIVIEYyXLyAOFzXziaMdnnBrItBDtziGQmG0qvOW/04lhV/FV+HeSiKbdADXXwtM2SEle4woUmZDN2hk1jklfvgaJH3/Jiyb4shTR8hN4pF92UQy3uZqiacDCjkH9TH060t1VswKtoMjFT5Zek+cbXsHbZnBVLdrjWyPLLw6qep4/YFUaB/KrmrFk7Flwq1RIUOalctLYhCAtByQc2aefDpZT2OQeV+nrgl4RVZmSqB7T1k4fP48WAn1ctYllItiJJ3YRxvbGBZAe2FoiLQNwbeEwxDK/QIy4QFx4wETNB9sjIWh65f5luq3nBtQgcYnHLUnweW9WI6lZYX0jE1wpqI+eqlXoQ+Dv2B00f8J3NfG9bvpgW1KlolXK/Xl5w66MQBzORzBJTSb4cGTZfIB7H4p/tX2+wn+TqT2GGIsQMBDKu89vyGHsT8eclki23HK73NdpVMOcUTMq7Vr6tulMCOD/8x+lxshcLNkfLI1x8S2wjCTBgH2BuErj4LEg13gp2jHbweG0WzwkaiJVe8G+msVixwAaYwfF/eWxTKYtuRUcgV/gczf/pC3/YCHep2+jHQhJc1GcxDQATdqkjofYwuXQHK16E5mW3Y3g61lSjGagjqP9XJXBPa9rOPmvAAcP5uuzq3AGAw58I5AYi/M5PiWdQJOGRblT3CBkR8xf4phFreelHJFozGmvGL9cfTLb4oa2duT/XpZCcH9ehrBnrit3Sm+Ubjzgpzn7gg3wDac5x/lpCrzK1G4LVL6idpSqBl2fb2vc1yJV+bIyZftjWQLGx3mJW71YwHYyBvmWu1+HpcKUZCbwIKbv2lBm0c7ho7v33ZqgvyHiAdhCDahDUvVCCHMvaS4AfrRPFO7ABf/hZ6oMsoRFI/UZ6YL7CsfXFo7LsLBffK/5g/9WBORotnpoUgZKo+PDPclpVELrtApZ6SKe+fnJjX+zuU9cFuFLzS6Q+Sm0KTvWu+JKuEuOfqK1nd8U9HjyG0+34VPjl99oAFz6FA/nLT77FsnykH6sn1itA/TG6Idoj7jNcwcKgkgllonPDTLOCag2I5JsqrfysHHLG+TostwF6VTSIBWVBucS8AbkOeLv4RpAv/YK5F0aKKoI+Pdq19xiHhVerOxUd0BbDi2bx8Zy//eYOkARpVoRTwifJlpXSs1BRwwBpZjzzBOT/UMt0Notv+XdUi8HTmUIEJjTciUbOLuRhn/xpwHQ4XEjTq41iTqVDZ8+IqH6k7XGVQIcOSXv4dx8fm7JGFHLZVqFUPAiFT+n+AJbX2iWMy2ILQkHKuV5QUM+64oEa4MRomS61N6vp4BgOmFVmOgdDa0fcHliNIlyu93LRUXfhVM58jBZR1efkJCspoZQanqToCkcsSb70wmwf+20NUukqXcXaf8H7k2/u4NGt0ktF3RMfx+xSTG9VHvaousFY2D7Pb1dqsfQXdcP8aosVL+22RDz+lgIRfw+bsesbO2MGIBQgH7WF4w9JeZX3vqRw+7nRujxg4o+GdNPx7AZh25nQaND0ly4pZ31LKsbERN6C3LAxh9W647vcemNFNPKVs96cXKHbvpGDMo0fbcLgHwTmveZ6uMy0KKcVtgL5qy8hDJyvV1uG65PO0L54oYTu9jjFBUuPIbAk7Ev2X3WQKtMt3uxYWeR78oPPQOGWzakB49j3frmq0520svqf6GI++dmBZC+zjQqC81kWWMH/TSZ/3HUQPtvf2F42qhmwVPaS4fW6OSiEUnhQs/bWk0ecqtuHzQl/1ibYPPawV58Pyovw/ISvHX5dZUFiSLEhAhYhSvAJ7hi2aXKdeV/gnk5dCmIeRWyNXVZcUdwAfI7EcYL26LmO9bQzNMgrrF0EZvoQ/w0JvrRuh4eWH5a4lBuvA4QBwI7Wb7ek+TndaZWon1toyoVfYCE1DQgeMCedaRwFJEQSpGEUAfUUWeJ25DULuO2KnBp+JpxZsW5FG7q6/l1BFVeJQGC4knlc1ru36M8H9yV3xw3P0m6DzxKxPJhrGfR6G9vm3tkGJjydsuitugiopYyraHlcfN59I32MkNFWtDKZq5i/Porx/j3ek95ocUn2cbYg9Xpm/Rjm/6EtXG9IY6MOBrTlqwNGl8oxaV8Q9mmFG03194aUONlp3+P3CHQn8/OYISYpCQ3DDeh5krZJsWDF4Lk8hesfruXz89sMJ3XnH/uwZYeKLrS+YqYaxXZudDELP4b106DVswd1u1PipMVBD5JnYJE6MguHU9tg192lRno5gx7gGtXucjbDIgazXKZOc8NSnEcmhhlAtqvROYISmdhIyBh9zHRt2LmccfaukxRxjZZ47yqFvpMVlrSr9UIfmWdTTLHFFw+iIHZiuetvfjIaOVIdRzMHHQlxNJ5oCZR/CXrSoneseiS6GSMDjpUlLPcwgjdbYSSIG0wLTwWc7+j2QsurL8JYlPMS9r9VCDQj/anrhg7bV3osstlE8+182eLAnnj62NdblDyIO5zcJozWy4a2tTqIALpnOoQ3dEt01bqmZdf7UB+IyPrP9IaJ8rqByEi/vCON9EHyEUm+7U75Yc+D6XvcquSjvJEYjnurIXsqwg2qM19Uxvkp9zr78hY+y+3PuOhsR/+635oXEtoTwAH9l8Yxj2krpjH73HlW4ffEkgKj4M4zyuNu7StbSozNhVAk2p3JIAFzR2NgNcs4Y3M2hAR00S+IqPGou5ZnvklzgcGaYxW5kKsNYbKjaUKp3JsdAYdKjI8tnJ3eqir7bbTFFhWk3z1Waj6Rr3aV4BB4aQ4vaBr0rCuFRVMKfnt1YCBCsP+LIF8x+KaypkKRw6Ryd5xXi6xyeuLwApa/jfFoi/vWww2ZleGJ/Ny1e6KoJd0YKKgFS/kkDx5QoJ6G8sYsS4GN6y0hGeCccpeUzuBa3Ff/5AeBPEyVO4KGDrfsqT7uJkf4XnxnVUQlJTCfnd9OilBvHGbN9kaIgbiqFRXWAgZnB1EK7AQSNHhPCrpDqluFeQWGZpIwdkyb54KWLCB57xlSJiu2Jb7++92lOwo/xAhujidbBhVpjGL5L+ldkL+bkb4pyYyyFPTIr77VbO6d+ikUCLUz8sZDG2Km0lcGh1qTE6kutkOj1hFnQOMc1F3M3o6y1AyNWAfZzalZ4BWdTIC5MNwXZ/2wFHCs/ZIFSib77ZxJUa96bIm3AbALBHvWdg+vOrLCWfBnzadkH//kaf/IL//6dB2K6M+6nUTMAAAAAAAAAAAAAA",rabbit:"data:image/webp;base64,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",monkey:"data:image/webp;base64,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",cow:"data:image/webp;base64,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"};var Gn={outline:3810323,skin:14063978,skinDark:11563338,hair:3351580,hairLight:4863787,bark:12156991,barkDark:9395498,barkLight:13869148,leaf:6265402,leafDark:4158e3,leafLight:10274387,bamboo:13673818,bambooDark:10648120,bambooLight:15321990,rope:11108683,stone:10197648,stoneDark:7697774,stoneLight:12434350,soil:10119746,soilDark:8016434,sand:14269830,grass:8827466,grassDark:6262840,white:16775920,cream:16180930,black:2760988,red:14241852,orange:15501876,yellow:16107068,green:5941064,blue:4163781,sky:9425126,purple:9069237,pink:15769768,metal:11844802,metalDark:8358546},ca=new Hi(new Uint8Array([150,205,255,255]),4,1,gs);ca.minFilter=ca.magFilter=Te;ca.needsUpdate=!0;var Ah=new hn({vertexColors:!0,gradientMap:ca}),UE=new hn({vertexColors:!0,gradientMap:ca,side:nn}),Om=(n,t={})=>new hn({color:n,gradientMap:ca,...t}),km=!1,zd=new Map;function Hm(n=.02,t=Gn.outline,e=!1){let i=n+"_"+t+e;if(!zd.has(i)){let s=new Qe({color:t,side:Ve,vertexColors:e});s.onBeforeCompile=r=>{r.uniforms.uW={value:n},r.vertexShader=`uniform float uW;
attribute vec3 hullN;
`+r.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + hullN * uW;")},s.customProgramCacheKey=()=>"hull",zd.set(i,s)}return zd.get(i)}function zm(n){let t=n.attributes.position,e=n.attributes.normal,i=new Map,s=a=>`${Math.round(t.getX(a)*500)},${Math.round(t.getY(a)*500)},${Math.round(t.getZ(a)*500)}`;for(let a=0;a<t.count;a++){let o=s(a),l=i.get(o)||[0,0,0];l[0]+=e.getX(a),l[1]+=e.getY(a),l[2]+=e.getZ(a),i.set(o,l)}let r=new Float32Array(t.count*3);for(let a=0;a<t.count;a++){let o=i.get(s(a)),l=Math.hypot(...o)||1;r[a*3]=o[0]/l,r[a*3+1]=o[1]/l,r[a*3+2]=o[2]/l}n.setAttribute("hullN",new Ze(r,3))}var Gd=new oe,$M=new qe,t1=new Rn,e1=new I,Um=new I,Vd=new Nt,Wd=new Nt,ve=class{constructor(){this.parts=[]}add(t,e=16777215,{p:i=[0,0,0],r:s=[0,0,0],s:r=1,top:a=null,m:o=null,flat:l=!1,paint:c=null}={}){let h=t.index?t.toNonIndexed():t.clone();for(let f of Object.keys(h.attributes))f!=="position"&&f!=="normal"&&h.deleteAttribute(f);Um.set(...typeof r=="number"?[r,r,r]:r),Gd.compose(e1.set(...i),$M.setFromEuler(t1.set(...s)),Um),o&&Gd.premultiply(o),h.applyMatrix4(Gd),l&&h.computeVertexNormals();let u=h.attributes.position.count,d=new Float32Array(u*3);Vd.set(e),a!=null&&(Wd.set(a),h.computeBoundingBox());for(let f=0;f<u;f++){let m=Vd;if(a!=null){let{min:x,max:p}=h.boundingBox;m=Vd.clone().lerp(Wd,(h.attributes.position.getY(f)-x.y)/(p.y-x.y||1))}c&&(m=Wd.set(c(h.attributes.position.getX(f),h.attributes.position.getY(f),h.attributes.position.getZ(f)))),d[f*3]=m.r,d[f*3+1]=m.g,d[f*3+2]=m.b}return h.setAttribute("color",new Ze(d,3)),this.parts.push(h),this}geometry(){let t=Qn(this.parts);return this.parts.forEach(e=>e.dispose()),t}build({outline:t=.02,shadow:e=!0,material:i=Ah,outlineColor:s}={}){let r=this.geometry(),a=new se(r,i);if(a.castShadow=e,a.receiveShadow=e,t&&(a.userData.hull=t,km||s)){zm(r);let o=new se(r,Hm(t,s));o.raycast=()=>{},a.add(o)}return a}},n1=9071966;function gh(n,t=1){let e=[];km||n.traverse(i=>{i.isMesh&&i.userData.hull&&!i.userData.edge&&e.push(i)});for(let i of e){i.userData.edge=!0,i.geometry.attributes.hullN||zm(i.geometry);let s=new se(i.geometry,Hm(+(i.userData.hull*t).toFixed(4),n1,!0));s.raycast=()=>{},i.add(s)}return n}var St={box:(n,t,e)=>new Un(n,t,e),rbox:(n,t,e,i=.08)=>{let s=new kn,r=-n/2+i,a=-t/2+i,o=n-2*i,l=t-2*i;s.moveTo(r,a),s.lineTo(r+o,a),s.lineTo(r+o,a+l),s.lineTo(r,a+l),s.closePath();let c=new Gi(s,{depth:Math.max(.001,e-2*i),bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelSegments:3});return c.translate(0,0,-(e-2*i)/2),c},ball:(n=1,t=16)=>new Sn(n,t,Math.max(4,t*.7|0)),rock:(n=1,t=1,e=1)=>{let i=new Qs(n,e),s=i.attributes.position;for(let r=0;r<s.count;r++){let a=.82+.3*i1(s.getX(r)+t,s.getY(r),s.getZ(r));s.setXYZ(r,s.getX(r)*a,s.getY(r)*a,s.getZ(r)*a)}return i.computeVertexNormals(),i},cyl:(n,t,e,i=16)=>new hs(n,t,e,i),cone:(n,t,e=16)=>new qs(n,t,e),torus:(n,t,e=24,i=Math.PI*2)=>new Vi(n,t,8,e,i),capsule:(n,t,e=12)=>new Zs(n,t,6,e),lathe:(n,t=20)=>new us(n.map(e=>new at(e[0],e[1])),t),tube:(n,t=.05,e=24,i=!1,s=8)=>new Wi(new li(n.map(r=>new I(...r)),i),e,t,s,i),slab:(n,t=.1,e=0)=>{let i=new Gi(new kn(n.map(s=>new at(s[0],s[1]))),{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:2});return i.translate(0,0,-t/2),i}};function ha(n){let t=n>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function i1(n,t,e){let i=Math.sin(Math.round(n*97)*12.9898+Math.round(t*97)*78.233+Math.round(e*97)*37.719)*43758.5453;return i-Math.floor(i)}function Xd(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r),l=(c,h)=>{let u=Math.sin(c*127.1+h*311.7)*43758.5453;return u-Math.floor(u)};return(l(e,i)*(1-a)+l(e+1,i)*a)*(1-o)+(l(e,i+1)*(1-a)+l(e+1,i+1)*a)*o}var xh=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),ua=(n,t,e)=>n+(t-n)*e;function Fo(n,t,e,{repeat:i=null,srgb:s=!0}={}){let r=document.createElement("canvas");r.width=n,r.height=t,e(r.getContext("2d"),n,t);let a=new Ys(r);return s&&(a.colorSpace=Ue),a.anisotropy=4,i&&(a.wrapS=a.wrapT=os,a.repeat.set(...i)),a}var ye=Math.PI,Ss=n=>new I(...n),Gm=new I(0,1,0),_n=1905938;function En(n,t=0,e=0){let i=n.geometry();i.rotateY(t),i.rotateX(e),i.computeBoundingBox();let s=i.boundingBox.getSize(new I),r=1/Math.max(s.x,s.y,s.z);i.scale(r,r,r);let a=new ve;return a.parts=[i],a.build({outline:.018})}var Ri=(n,t=n)=>{let e=t<.07?8:t<.15?11:t<.3?14:18;return new Sn(n,e,Math.round(e*.65))},ot=(n,t,e,i,s)=>n.add(Ri(1,Math.max(...i)),t,{p:e,s:i,r:s});function Vn(n,t,e,i,s,r=i,a=i<.03?5:8){let o=Ss(e).sub(Ss(t)),l=o.length(),c=new qe().setFromUnitVectors(Gm,o.normalize()),h=new oe().compose(Ss(t).add(Ss(e)).multiplyScalar(.5),c,new I(1,1,1));n.add(St.cyl(r,i,l,a),s,{m:h})}function je(n,t,e,i,s,r=i){Vn(n,t,e,i,s,r,i<.06?7:12),n.add(Ri(i),s,{p:t}),n.add(Ri(r),s,{p:e})}function Ln(n,t,e,i,s=.09,r=0){let a=new oe().makeRotationY(r).setPosition(t,e,i);n.add(new Sn(s,12,8),_n,{s:[.92,1.1,.6],m:a}),n.add(new Sn(s*.36,6,4),16777215,{p:[s*.3,s*.42,s*.58],m:a})}function ur(n,t,e,i){let s=new ve;i(s);let r=new oe().compose(Ss(t),new qe().setFromEuler(new Rn(...e)),new I(1,1,1));for(let a of s.parts)a.applyMatrix4(r),n.parts.push(a)}function da(n,t,e,i,s,r=i){Vn(n,t,e,i,s,r,7),n.add(Ri(r),s,{p:e})}var Uo=(n,t=28,e=1)=>new li(n.map(i=>new I(i[0]*e,i[1],0)),!0).getPoints(t).slice(0,-1).map(i=>[i.x,i.y]);var hr=(n,t,e,i,s=0)=>[e,i,n[2]+s+t[2]*Math.sqrt(Math.max(0,1-((e-n[0])/t[0])**2-((i-n[1])/t[1])**2))],fa=(n,t,e=24,i=ye*2)=>new Vi(n,t,t<.04?5:8,e,i),vh=(n,t,e=.1)=>St.slab([[-n/2,0],[n/2,0],[0,t]],e,.035);function s1(){let n=new ve,t=6467644,e=4164140,i=15134637,s=[0,.7,.12],r=[.5,.3,.38];ot(n,t,[0,.42,-.08],[.43,.38,.42]),ot(n,i,[0,.36,.13],[.33,.3,.27]),ot(n,t,s,r),n.add(St.tube([-1,-.75,-.4,0,.4,.75,1].map(a=>hr(s,r,a*.36,.585+.1*a*a,.004)),.017,20,!1,5),2906656);for(let a of[-1,1]){ot(n,t,[a*.26,.96,.14],[.17,.17,.16]),ot(n,16774864,[a*.265,.975,.215],[.125,.125,.1]),Ln(n,a*.265,.975,.295,.078,a*.1),ot(n,e,hr(s,r,a*.06,.8),[.02,.018,.014]),ot(n,t,[a*.47,.29,-.08],[.21,.28,.36],[.25,0,a*.25]);for(let[o,l]of[[.42,.14],[.28,.24]])ot(n,e,[a*.57,o,l-.03],[.06,.05,.04],[0,a*.6,0]);for(let o of[-.35,.2,.75])da(n,[a*.52,.055,.15],[a*(.52+Math.sin(o)*.3),.045,.15+Math.cos(o)*.3],.05,e,.06);je(n,[a*.29,.45,.2],[a*.25,.09,.4],.09,t,.07);for(let o of[-.7,0,.7])da(n,[a*.25,.05,.4],[a*.25+Math.sin(o)*.15,.04,.42+Math.cos(o)*.14],.036,e,.045)}return En(n,-.2,.08)}function r1(){let n=new ve,t=15226415,e=12139038,i=16767400,s=[0,.5,0],r=[.6,.36,.42];ot(n,t,s,r),ot(n,i,[0,.38,.06],[.48,.24,.37]),n.add(St.tube([-1,-.5,0,.5,1].map(o=>hr(s,r,o*.13,.53+.05*o*o,.01)),.017,12,!1,5),7020048);for(let[o,l]of[[-.3,.72],[.3,.72],[0,.79]])ot(n,16091740,hr(s,r,o,l,-.005),[.05,.035,.03],[-.6,0,0]);let a=Uo([[-.06,-.2],[.1,-.19],[.23,-.02],[.24,.2],[.13,.42],[.08,.27],[.01,.17],[-.06,.26],[-.12,.36],[-.2,.16],[-.18,-.06]],34);for(let o of[-1,1])Vn(n,[o*.17,.75,.2],[o*.19,1.02,.26],.035,t),ot(n,16777215,[o*.19,1.07,.27],[.115,.12,.1]),Ln(n,o*.185,1.07,.345,.07,0),je(n,[o*.45,.6,.2],[o*.82,.68,.3],.075,e),je(n,[o*.82,.68,.3],[o*.86,.88,.32],.075,e,.065),ur(n,[o*.86,1.08,.33],[0,0,o*.12],l=>l.add(St.slab(a.map(c=>[c[0]*o*-1.15,c[1]*1.15]),.18,.012),t)),[[.24,.62,.3,.5,.6,.02,.62],[.1,.8,.4,.3,.86,.02,.4],[-.05,.9,.52,.02,1.07,.06,.06],[-.18,.92,.66,-.25,1.2,.24,-.3]].forEach(([l,c,h,u,d,f,m])=>{da(n,[o*.4,.4,l],[o*c,h,u],.058,t,.055),da(n,[o*c,h,u],[o*d,f,m],.055,e,.018)});return En(n,0,.12)}function a1(){let n=new ve,t=16775920,e=14278626,i=16093986;ot(n,t,[-.05,.52,0],[.56,.34,.36],[0,0,.06]),ot(n,t,[.26,.62,0],[.27,.3,.27]),n.add(St.tube([[.28,.6,0],[.42,.88,0],[.38,1.1,0],[.42,1.3,0]],.145,14,!1,12),t),ot(n,t,[.45,1.36,0],[.24,.22,.21]),ot(n,i,[.74,1.33,0],[.24,.05,.145],[0,0,-.06]),ot(n,i,[.64,1.37,0],[.13,.085,.115],[0,0,-.3]),ot(n,14251029,[.7,1.285,0],[.18,.035,.11],[0,0,-.1]),ot(n,t,[-.55,.68,0],[.28,.14,.19],[0,0,-.55]),n.add(St.tube([[-.5,.74,0],[-.72,.94,0],[-.66,1.1,0],[-.5,1.07,0],[-.5,.95,0]],.04,18,!1,6),e),n.add(Ri(.04),e,{p:[-.5,.95,0]});for(let s of[-1,1]){ot(n,e,[-.1,.6,s*.3],[.36,.2,.1],[0,0,-.16]);for(let[r,a,o]of[[-.36,.7,.2],[-.34,.6,.19],[-.29,.51,.16]])ot(n,e,[r,a,s*.3],[o,.055,.07],[0,0,-.35]);Ln(n,.54,1.42,s*.175,.062,s>0?.35:ye-.35),Vn(n,[.02,.28,s*.15],[.04,.05,s*.15],.042,i),n.add(St.slab([[-.08,-.05],[.24,-.14],[.21,-.05],[.27,0],[.21,.05],[.24,.14],[-.08,.05]],.03,.015),i,{p:[.04,.03,s*.15],r:[-ye/2,0,0]})}return En(n,-.4)}function o1(){let n=new ve,t=16766010,e=15905820,i=15762470;ot(n,t,[0,.52,-.04],[.42,.36,.4]),ot(n,16770688,[0,.47,.16],[.28,.25,.23]),ot(n,t,[0,.98,.05],[.36,.34,.34]),n.add(St.cone(.085,.19,10),i,{p:[0,.94,.45],r:[ye/2+.12,0,0]});for(let[s,r]of[[-.05,.45],[0,0],[.05,-.45]])ot(n,e,[s*1.5,1.36,.04],[.03,.1,.03],[0,0,r]);n.add(St.cone(.12,.26,10),e,{p:[0,.66,-.44],r:[-.9,0,0]});for(let s of[-1,1]){Ln(n,s*.17,1.03,.345,.065,s*.35),ot(n,16756821,hr([0,.98,.05],[.36,.34,.34],s*.235,.91,-.01),[.055,.04,.02],[0,s*.7,0]),ot(n,e,[s*.42,.54,0],[.085,.22,.2],[.35,0,s*.42]),Vn(n,[s*.15,.24,0],[s*.15,.04,.03],.03,i);for(let r of[-.6,0,.6])je(n,[s*.15,.03,.03],[s*.15+Math.sin(r)*.17,.028,.03+Math.cos(r)*.18],.028,i,.022)}return En(n,-.24,.05)}function l1(){let n=new ve,t=11569758,e=7294515,i=14863264,s=13480074,r=[[.06,.4],[.42,.52],[.86,.42],[1.2,.12],[1.16,-.1],[.8,-.16],[.4,-.14],[.06,.02]],a=[[.06,.1],[.45,0],[.82,-.18],[.84,-.46],[.56,-.66],[.26,-.5],[.08,-.2]],o=(l,c,h,u)=>l.map(d=>[h+(d[0]-h)*c,u+(d[1]-u)*c]);for(let l of[-1,1]){n.add(St.slab(Uo(a,20,l),.05,.015),e,{p:[0,0,-.08]}),n.add(St.slab(Uo(o(a,.84,.35,-.25),20,l),.05,.012),i,{p:[0,0,-.06]}),n.add(St.slab(Uo(r,22,l),.05,.015),e),n.add(St.slab(Uo(o(r,.87,.5,.15),22,l),.05,.012),t,{p:[0,0,.02]});let c=(d,f,m,x)=>n.add(St.tube(d.map(p=>[p[0]*l,p[1],x]),f,7,!1,5),m);c([[.87,.3],[.94,.12],[.86,-.06]],.036,i,.048),c([[.36,.4],[.43,.18],[.36,-.04]],.036,e,.048),c([[.3,-.4],[.54,-.46],[.71,-.3]],.036,t,-.033);for(let[d,f,m]of[[.11,e,.05],[.075,i,.065],[.04,_n,.08]])n.add(St.cyl(d,d,.03,11),f,{p:[l*.64,.17,m],r:[ye/2,0,0]});let h=[[.07,.66,.1],[.2,.88,.12],[.4,1.02,.12],[.6,1.04,.12]],u=new li(h.map(d=>Ss([d[0]*l,d[1],d[2]])));n.add(new Wi(u,12,.02,5),e);for(let d=1;d<=8;d++){let f=.1+d*.105,m=u.getPoint(f),x=u.getTangent(f),p=.13*Math.sin(ye*Math.min(1,.2+f*.78));for(let A of[-1,1])Vn(n,[m.x,m.y,m.z],[m.x+(x.x*.5-x.y*A)*p,m.y+(x.y*.5+x.x*A)*p,m.z],.013,e,.009,3)}Ln(n,l*.1,.59,.21,.058,l*.4)}for(let l=0;l<5;l++)ot(n,l%2?10122316:s,[0,.02-l*.125,.06],[.165-l*.02,.1,.15-l*.018]);ot(n,s,[0,.26,.08],[.21,.24,.18]),ot(n,15324852,[0,.56,.1],[.16,.14,.14]);for(let l=0;l<9;l++){let c=ye*(l/8);ot(n,15785920,[Math.cos(c)*.17,.44-Math.sin(c)*.07,.1+Math.sin(c)*.12],[.04,.09,.045],[.3*Math.sin(c),0,Math.cos(c)*.5])}return En(n,0,-.12)}function c1(){let n=new ve,t=16763176,e=3351836,i=13888759,s=6;for(let r=0;r<s;r++)n.add(new Sn(1,20,3,0,ye*2,ye*r/s,ye/s),r%2?t:e,{p:[-.32,.5,0],s:[.33,.56,.33],r:[0,0,ye/2+.12]});n.add(St.cone(.045,.16,8),e,{p:[-.92,.43,0],r:[0,0,ye/2+.12]}),ot(n,15773726,[.24,.6,0],[.29,.29,.29]),ot(n,t,[.6,.62,0],[.27,.28,.28]);for(let r of[-1,1])Ln(n,.74,.68,r*.2,.085,r>0?.75:ye-.75),n.add(St.tube([[.68,.85,r*.09],[.76,1.05,r*.13],[.92,1.12,r*.16]],.022,10,!1,5),e),ot(n,e,[.92,1.12,r*.16],[.045,.045,.045]),[[.4,.5],[.24,.24],[.08,-.08]].forEach(([a,o])=>{je(n,[a,.4,r*.15],[(a+o)/2+.03,.22,r*.27],.03,e),je(n,[(a+o)/2+.03,.22,r*.27],[o,.07,r*.25],.03,e,.024)}),ur(n,[.22,.84,r*.1],[r*.5,0,0],a=>{a.add(Ri(1,.3),i,{p:[-.16,.36,0],s:[.21,.42,.025],r:[0,0,.42]}),a.add(Ri(1,.3),12180718,{p:[-.38,.17,-r*.03],s:[.14,.31,.022],r:[0,0,1.05]})});return En(n,-.5)}function h1(){let n=new ve,t=11102266,e=16774370,i=4864044,s=9141096;ot(n,t,[-.05,.86,0],[.55,.32,.28]),ot(n,e,[-.12,.8,0],[.24,.335,.295]),ot(n,t,[.32,.92,0],[.24,.29,.25]),je(n,[.36,.98,0],[.62,1.32,0],.18,t,.13);for(let r of[-1,1]){for(let a of[-.42,.32])je(n,[a,.72,r*.16],[a+(a<0?-.03:.01),.36,r*.16],.115,t,.07),Vn(n,[a+(a<0?-.03:.01),.38,r*.16],[a+.01,.08,r*.16],.066,e,.058),n.add(St.cyl(.062,.08,.12,10),i,{p:[a+.02,.06,r*.16]});n.add(St.tube([[.64,1.5,r*.07],[.6,1.72,r*.1],[.46,1.86,r*.15],[.3,1.87,r*.19]],.05,14,!1,8),s),je(n,[.3,1.87,r*.19],[.2,1.82,r*.21],.05,s,.038),da(n,[.2,1.82,r*.21],[.12,1.74,r*.225],.038,s,.018),ur(n,[.6,1.43,r*.13],[r*.35,0,0],a=>{ot(a,t,[-.04,0,r*.15],[.085,.055,.18]),ot(a,15776160,[-.015,.012,r*.16],[.07,.035,.13])}),Ln(n,.82,1.47,r*.125,.058,r>0?.5:ye-.5),ot(n,i,[1.045,1.31,r*.055],[.022,.018,.02])}return ot(n,t,[.76,1.43,0],[.25,.165,.155],[0,0,-.38]),ot(n,e,[.94,1.31,0],[.13,.11,.115],[0,0,-.38]),da(n,[.89,1.24,0],[.86,1.02,0],.08,e,.028),ot(n,t,[-.62,1.1,0],[.07,.17,.075],[0,0,.5]),ot(n,e,[-.68,1.2,0],[.05,.09,.055],[0,0,.5]),En(n,-.5)}function u1(){let n=new ve,t=6267832,e=16049080,i=15698492,s=4029072;n.add(Ri(1,1),e,{p:[0,.5,0],s:[.72,.4,.2],top:t}),n.add(St.slab([[0,-.05],[-.34,-.36],[-.27,0],[-.34,.36],[0,.05]],.06,.025),i,{p:[-.62,.5,0]}),n.add(St.slab([[-.3,0],[.26,0],[.02,.2],[-.32,.22]],.045,.02),i,{p:[0,.85,0]}),n.add(St.slab([[-.14,0],[.12,0],[-.12,-.17]],.045,.02),i,{p:[-.12,.13,0]});for(let r of[-1,1]){ot(n,16777215,[.46,.58,r*.145],[.085,.085,.045]),ot(n,_n,[.475,.58,r*.185],[.05,.055,.02]),ot(n,16777215,[.492,.602,r*.2],[.018,.018,.01]),n.add(St.slab([[0,.06],[-.24,.12],[-.2,-.1]],.03,.015),i,{p:[.17,.44,r*.205],r:[0,r*.3,0]});for(let[a,o]of[[.12,.62],[-.06,.66],[-.24,.62],[.02,.5],[-.17,.5],[-.36,.52]])n.add(fa(.062,.011,10,ye),s,{p:[a,o,r*.2*Math.sqrt(Math.max(.1,1-(a/.72)**2-((o-.5)/.4)**2))+r*.004],r:[0,r>0?0:ye,ye/2*(r>0,1)]});n.add(St.tube([[.3,.72,r*.155],[.255,.55,r*.188],[.3,.36,r*.165]],.012,10,!1,5),s)}return n.add(fa(.06,.014,10,ye*.8),_n,{p:[.655,.46,.06],r:[0,.9,ye*1.05]}),En(n,-.18)}function d1(){let n=new ve,t=3812392,e=14263401,i=16103498;ot(n,t,[0,.45,-.04],[.42,.46,.38]),n.add(fa(.17,.05,18,ye),i,{p:[0,.64,.33],r:[-.25,0,ye]});for(let s of[-1,1])je(n,[s*.28,.18,.12],[s*.36,.1,.42],.14,t,.13),ot(n,e,[s*.37,.12,.54],[.09,.1,.03]),je(n,[s*.36,.66,.06],[s*.46,.36,.28],.115,t,.1);ot(n,t,[0,1.1,.04],[.42,.37,.36]),ot(n,e,[0,1,.33],[.23,.17,.17]),ot(n,_n,[0,1.07,.49],[.085,.06,.05]),n.add(St.tube([[-.08,.94,.47],[0,.91,.49],[.08,.94,.47]],.014,8,!1,5),_n);for(let s of[-1,1])ot(n,t,[s*.33,1.38,0],[.13,.13,.07]),ot(n,e,[s*.33,1.38,.05],[.075,.075,.04]),ot(n,Gn.white,[s*.17,1.16,.335],[.085,.095,.05]),Ln(n,s*.165,1.16,.375,.062,s*.25),ot(n,15239794,[s*.29,1.01,.27],[.05,.032,.03]);return En(n)}function f1(){let n=new ve,t=15903035,e=12084765,i=Gn.white;ot(n,t,[0,.42,-.05],[.36,.45,.34]),ot(n,i,[0,.4,.2],[.2,.3,.12]);for(let r of[-1,1]){je(n,[r*.13,.4,.24],[r*.14,.07,.34],.085,t),ot(n,i,[r*.14,.06,.38],[.11,.07,.12]),ot(n,t,[r*.3,.2,0],[.17,.2,.25]),ur(n,[r*.27,1.27,.02],[0,0,-r*.3],a=>{a.add(vh(.32,.34),t),a.add(vh(.17,.2,.04),Gn.pink,{p:[0,.04,.085]})}),Ln(n,r*.18,1.04,.43,.105,r*.25);for(let a of[-1,1])Vn(n,[r*.2,.89+a*.025,.49],[r*.53,.9+a*.075,.45],.008,9067058);ot(n,i,[r*.085,.86,.43],[.12,.095,.09])}ot(n,t,[0,1.02,.08],[.48,.4,.4]),ot(n,Gn.pink,[0,.915,.525],[.055,.04,.035]);for(let r of[-.14,0,.14])ot(n,e,[r*.9,1.33,.355],[.028,.1,.045],[-.7,0,0]);let s=[[.1,.15,-.35],[.55,.18,-.3],[.68,.55,-.2],[.58,.86,-.15],[.72,1.02,-.12]];n.add(St.tube(s,.095,24),t),ot(n,e,s[4],[.11,.11,.11]);for(let r of[.45,.62])n.add(fa(.335,.028,24,ye*.5),e,{p:[0,r,-.05],r:[ye/2,0,-ye*.25-ye/2]});return En(n,-.22)}function p1(){let n=new ve,t=7031438,e=4862312,i=9069237;for(let s of[-1,1]){let r=[[.18,.2],[.5,.55],[1.08,.5],[.96,.2],[.93,-.15],[.76,.02],[.62,-.28],[.46,-.04],[.24,-.22]];n.add(St.slab(r.map(a=>[a[0]*s,a[1]]),.07,.015),e,{p:[0,.75,-.05]}),Vn(n,[s*.2,.95,0],[s*.52,1.3,0],.04,i),Vn(n,[s*.52,1.3,0],[s*1.07,1.25,0],.04,i,.022),Vn(n,[s*.52,1.3,.01],[s*.62,.49,.01],.022,i),Vn(n,[s*.52,1.3,.01],[s*.93,.62,.01],.022,i),ur(n,[s*.24,1.12,.05],[0,0,-s*.38],a=>{a.add(vh(.28,.45),t),a.add(vh(.14,.27,.04),Gn.pink,{p:[0,.05,.085]})}),Ln(n,s*.14,1,.33,.1,s*.2),n.add(St.cone(.035,.09,8),Gn.white,{p:[s*.065,.79,.355],r:[ye,0,0]}),je(n,[s*.13,.45,.02],[s*.14,.28,.06],.055,e)}return ot(n,t,[0,.66,0],[.27,.32,.24]),ot(n,11900627,[0,.62,.18],[.16,.2,.09]),ot(n,t,[0,.98,.05],[.38,.32,.31]),ot(n,Gn.pink,[0,.89,.36],[.06,.045,.04]),n.add(fa(.085,.018,12,ye),_n,{p:[0,.855,.34],r:[0,0,ye]}),En(n)}function m1(){let n=new ve;n.add(new Sn(.6,26,10,0,ye*2,0,ye/2),14826286,{p:[0,.25,-.1],s:[1,.85,1.1]}),ot(n,_n,[0,.26,-.1],[.56,.09,.62]);let e=(s,r)=>.25+.51*Math.sqrt(Math.max(0,1-(s/.6)**2-((r+.1)/.66)**2)),i=[];for(let s=0;s<=10;s++){let r=-.76+s*.13;i.push([0,e(0,r)+.005,r])}n.add(St.tube(i,.022,18,!1,6),_n);for(let s of[-1,1])for(let[r,a,o]of[[.26,.2,.11],[.4,-.18,.12],[.2,-.46,.11]]){let l=new I(r/.36,(e(r,a)-.25)/.2601,(a+.1)/.4356).normalize();l.x*=s;let c=new qe().setFromUnitVectors(Gm,l),h=new oe().compose(Ss([s*r,e(r,a),a]),c,Ss([1,1,1]));n.add(Ri(o),_n,{s:[1,.22,1],m:h})}ot(n,_n,[0,.42,.55],[.34,.28,.24]);for(let s of[-1,1]){ot(n,Gn.white,[s*.14,.49,.755],[.11,.125,.05],[0,s*.3,0]),Ln(n,s*.135,.48,.8,.075,s*.3),n.add(St.tube([[s*.12,.65,.57],[s*.2,.92,.62],[s*.36,1,.68]],.025,14),_n),n.add(Ri(.06),_n,{p:[s*.36,1,.68]});for(let[r,a]of[[.25,.25],[-.1,0],[-.45,-.22]])je(n,[s*.45,.25,r],[s*.73,.2,r+a*.6],.045,_n),je(n,[s*.73,.2,r+a*.6],[s*.84,.035,r+a],.04,_n)}return n.add(fa(.09,.018,12,ye),Gn.white,{p:[0,.35,.79],r:[0,0,ye]}),En(n,-.3,.3)}function A1(){let n=new ve,t=16774890,e=15325638,i=15968686;ot(n,t,[0,.4,-.06],[.37,.42,.35]),ot(n,16777215,[0,.38,.17],[.23,.29,.14]),ot(n,16777215,[.05,.22,-.43],[.16,.16,.15]);for(let s of[-1,1])ur(n,[s*.18,1.3,0],[-.1,0,-s*.16],r=>{ot(r,t,[0,.33,0],[.13,.42,.085]),ot(r,i,[0,.33,.055],[.07,.32,.045])}),je(n,[s*.15,.46,.24],[s*.12,.2,.4],.08,t,.075),ot(n,t,[s*.28,.2,.04],[.17,.2,.25]),ot(n,e,[s*.24,.07,.33],[.13,.075,.2]),Ln(n,s*.18,1.04,.41,.1,s*.28),ot(n,i,[s*.31,.9,.345],[.075,.05,.03],[0,s*.75,0]),ot(n,16777215,[s*.08,.88,.43],[.11,.09,.08]);return ot(n,t,[0,1,.07],[.43,.38,.38]),ot(n,14710140,[0,.95,.515],[.055,.04,.035]),n.add(St.rbox(.11,.12,.04,.015),16777215,{p:[0,.8,.47]}),Vn(n,[0,.855,.495],[0,.745,.495],.008,12166284),En(n,-.18)}function g1(){let n=new ve,t=10117948,e=8014378,i=15978400;ot(n,t,[0,.42,-.05],[.33,.42,.31]),ot(n,i,[0,.4,.16],[.21,.29,.13]);for(let s of[-1,1])ot(n,t,[s*.46,1.04,.02],[.15,.17,.08]),ot(n,i,[s*.47,1.04,.065],[.09,.11,.05]),je(n,[s*.28,.62,.02],[s*.5,.4,.14],.085,t,.075),je(n,[s*.5,.4,.14],[s*.36,.24,.36],.075,t,.06),ot(n,i,[s*.34,.22,.39],[.08,.075,.08]),je(n,[s*.18,.2,.05],[s*.38,.2,.3],.11,t,.09),ot(n,i,[s*.38,.08,.4],[.11,.075,.17]),ot(n,i,[s*.13,1.09,.3],[.2,.2,.15]),Ln(n,s*.145,1.09,.425,.088,s*.2),ot(n,e,[s*.15,1.24,.395],[.08,.02,.03],[0,0,-s*.12]),ot(n,e,[s*.035,.955,.52],[.018,.013,.012]);ot(n,t,[0,1.05,.04],[.42,.39,.37]),ot(n,i,[0,.88,.32],[.24,.16,.18]),n.add(St.tube([-1,-.5,0,.5,1].map(s=>hr([0,.88,.32],[.24,.16,.18],s*.13,.835+.045*s*s,.004)),.014,14,!1,5),7024412);for(let[s,r]of[[-.06,.4],[0,0],[.06,-.4]])ot(n,e,[s,1.44,.06],[.03,.09,.04],[0,0,r]);return n.add(St.tube([[.1,.14,-.3],[.5,.12,-.34],[.74,.42,-.26],[.66,.74,-.2],[.48,.72,-.18],[.5,.56,-.18]],.05,30),t),En(n,-.2)}function x1(){let n=new ve,t=16775920,e=4536883,i=15904415,s=5981750,r=15654062;ot(n,t,[0,.5,-.12],[.42,.42,.42]),ot(n,e,[.27,.6,-.1],[.19,.23,.29]),ot(n,e,[-.28,.42,-.2],[.17,.17,.24]);for(let l of[-1,1])je(n,[l*.2,.42,.18],[l*.21,.13,.3],.115,t,.095),n.add(St.cyl(.1,.115,.12,12),s,{p:[l*.21,.06,.31]}),ot(n,l>0?t:e,[l*.36,.2,.05],[.16,.19,.25]),n.add(St.cyl(.1,.12,.12,12),s,{p:[l*.4,.06,.24]}),n.add(St.tube([[l*.2,1.33,0],[l*.31,1.44,0],[l*.32,1.6,.03]],.055,10,!1,8),r),ot(n,r,[l*.32,1.61,.03],[.04,.06,.04]),ur(n,[l*.4,1.17,0],[0,0,-l*.22],c=>{ot(c,l>0?e:t,[l*.14,0,0],[.2,.1,.07]),ot(c,i,[l*.14,0,.045],[.13,.055,.035])}),Ln(n,l*.18,1.13,.395,.09,l*.25),ot(n,12150878,[l*.1,.87,.605],[.034,.042,.02]);return ot(n,t,[0,1.08,.05],[.39,.38,.36]),ot(n,e,[.2,1.2,.12],[.2,.25,.27],[0,0,-.2]),ot(n,i,[0,.85,.33],[.3,.2,.28]),n.add(St.tube([-1,-.5,0,.5,1].map(l=>hr([0,.85,.33],[.3,.2,.28],l*.13,.765+.03*l*l,.004)),.014,12,!1,5),10243140),ot(n,Gn.red,[0,.72,.06],[.3,.06,.28]),n.add(St.cyl(.05,.095,.15,12),Gn.yellow,{p:[0,.6,.35]}),ot(n,9067040,[0,.52,.35],[.035,.035,.035]),n.add(St.tube([[.1,.45,-.52],[.42,.36,-.52],[.6,.6,-.42]],.035,16,!1,6),t),ot(n,e,[.62,.66,-.4],[.07,.12,.07]),En(n,-.2)}var v1={cat:f1,frog:s1,cub:d1,duck:a1,chick:o1,goat:h1,fish:u1,crab:r1,bee:c1,bug:m1,bat:p1,moth:l1,rabbit:A1,monkey:g1,cow:x1},Yd={};function Vm(n){if(!Yd[n]){let t=gh(v1[n]()),e=new Jn().setFromObject(t,!0),i=e.getCenter(new I);t.position.set(-i.x,-e.min.y,-i.z);let s=new Ie;s.add(t),Yd[n]=s}return Yd[n].clone()}var Xm=.15,y1=5.6,yh=120,Ki=Math.sin(Xm),Oo=Math.cos(Xm),Ci=Math.PI,b1={bee:.14,bat:.24,moth:.2,fish:.16},Zd={},sn=(n,t)=>Zd[n]||(Zd[n]=t()),jn=(n,t=0)=>{let e=n.build({outline:t||.02});return t?gh(e):e},M1=()=>sn("stump",()=>{let n=new ve;n.add(St.lathe([[.94,0],[.8,.1],[.76,.34],[.74,.38],[0,.38]],26),9067060,{top:11039811}),n.add(St.cyl(.7,.7,.03,28),15518348,{p:[0,.385,0]});for(let t of[.56,.4,.24])n.add(St.torus(t,.014,28),13212252,{p:[0,.4,0],r:[Ci/2,0,0]});for(let t of[.5,2.3,4.2])n.add(St.ball(.17,8),8146732,{p:[Math.cos(t)*.86,.05,Math.sin(t)*.86],s:[1.5,.6,.8],r:[0,-t,0]});return n.add(St.ball(.12,8),8367685,{p:[-.72,.16,.36],s:[1,.7,1]}),jn(n,.02)}),S1=n=>sn("tree"+n,()=>{let t=new ve,e=ha(n*7+3),i=[6068796,7317572,5213242][n%3];t.add(St.lathe([[.34,0],[.2,.35],[.16,1.5],[.12,1.9]],10),9067060);for(let s=0;s<6;s++){let r=s*1.05+e(),a=s?.62:0;t.add(St.rock(.72+e()*.24,s+n,2),i,{p:[Math.cos(r)*a,2.05+(s?e()*.5:.75),Math.sin(r)*a],s:[1,.86,1],top:10997852})}return jn(t)}),w1=()=>sn("palm",()=>{let n=new ve;n.add(St.tube([[0,0,0],[.12,.9,0],[.02,1.8,0],[.2,2.6,0]],.13,14),11108683);for(let t=0;t<9;t++){let e=t/9*2*Ci,i=Math.cos(e),s=Math.sin(e);for(let r=0;r<5;r++){let a=r/5;n.add(St.ball(1,8),r%2?6989119:8239178,{p:[.2+i*(.25+a*1.15),2.62+.3*Math.sin(a*2.6)-a*a*.75,s*(.25+a*1.15)],s:[.26,.05,.17*(1-a*.6)],r:[0,-e,-.7*a+.25]})}}for(let t of[0,2,4])n.add(St.ball(.14,10),9067818,{p:[.2+Math.cos(t)*.2,2.45,Math.sin(t)*.2]});return jn(n)}),pa=n=>sn("bush"+n,()=>{let t=new ve,e=ha(n+20);for(let i=0;i<5;i++)t.add(St.rock(.3+e()*.14,i+n,2),5935929,{p:[(i-2)*.24,.2+i%2*.14,e()*.24-.1],top:10275928});for(let i=0;i<5;i++){let s=(e()-.5)*1.1,r=.4+e()*.15;for(let a=0;a<5;a++)t.add(St.ball(.055,6),n?16767456:14829372,{p:[s+Math.cos(a*1.257)*.06,r+Math.sin(a*1.257)*.06,.32]});t.add(St.ball(.04,6),16765500,{p:[s,r,.37]})}return jn(t)}),ko=()=>sn("fern",()=>{let n=new ve;for(let t=0;t<8;t++){let e=t/8*2*Ci+.2;for(let i=0;i<4;i++){let s=(i+.6)/4;n.add(St.ball(1,6),5214272,{p:[Math.cos(e)*s*.62,.1+Math.sin(s*2.7)*.36,Math.sin(e)*s*.62],s:[.13,.03,.12*(1.2-s)],r:[0,-e,.5-s*1.2],top:9225298})}}return jn(n)}),qd=()=>sn("rock",()=>{let n=new ve;return n.add(St.rock(.34,4,2),9276032,{p:[0,.16,0],s:[1.2,.8,1],top:12894644}),n.add(St.rock(.2,9,2),9276032,{p:[.36,.08,.14],top:12434093}),n.add(St.ball(.16,8),8367685,{p:[-.1,.36,0],s:[1.2,.4,1]}),jn(n)}),_1=()=>sn("shroom",()=>{let n=new ve;for(let[t,e,i]of[[0,0,1],[.2,.1,.65]]){n.add(St.cyl(.045*i,.06*i,.2*i,10),16774108,{p:[t,.1*i,e]}),n.add(St.lathe([[.17,0],[.16,.05],[.1,.13],[0,.16]],16),14701119,{p:[t,.18*i,e],s:i});for(let s of[.4,1.7,2.9])n.add(St.ball(.026*i,6),16775920,{p:[t+Math.cos(s)*.1*i,.29*i,e+Math.sin(s)*.1*i]})}return jn(n)}),bh=n=>sn("flower"+n,()=>{let t=new ve,e=[16777215,16765500,15895464][n];for(let[i,s]of[[0,0],[.2,.1],[-.13,.17]]){t.add(St.cyl(.012,.012,.16,5),5213242,{p:[i,.08,s]});for(let r=0;r<5;r++)t.add(St.ball(.045,6),e,{p:[i+Math.cos(r*1.257)*.052,.18,s+Math.sin(r*1.257)*.052],s:[1,.5,1]});t.add(St.ball(.032,6),n===1?12150301:16760878,{p:[i,.2,s]})}return jn(t)}),Mh=()=>sn("tuft",()=>{let n=new ve;for(let t=0;t<5;t++)n.add(St.cone(.035,.24,4),t%2?7316799:8566858,{p:[(t-2)*.05,.1,t%2*.05],r:[0,0,(2-t)*.24]});return jn(n)}),E1=()=>sn("hut",()=>{let n=new ve;for(let t of[-.95,.95])for(let e of[-.6,.6])n.add(St.cyl(.07,.08,.8,8),9067060,{p:[t,.4,e]});n.add(St.box(2.4,.1,1.7),12618320,{p:[0,.78,0]}),n.add(St.box(1.95,1,1.2),14463082,{p:[0,1.3,-.1]});for(let t=0;t<9;t++)n.add(St.cyl(.045,.045,1,6),t%2?15320711:13212245,{p:[-.88+t*.22,1.3,.52]});n.add(St.box(.5,.72,.05),7029795,{p:[-.3,1.18,.57]}),n.add(St.box(.46,.4,.05),8307672,{p:[.5,1.36,.57]});for(let t of[-1,1])for(let e=0;e<4;e++)n.add(St.box(2.7,.09,.42),e%2?12159563:13475932,{p:[0,2.32-e*.2,t*(.16+e*.29)-.1],r:[t*.62,0,0]});n.add(St.cyl(.08,.08,2.8,8),10121016,{p:[0,2.42,-.1],r:[0,0,Ci/2]});for(let t=0;t<4;t++)n.add(St.box(.55,.06,.16),11039811,{p:[-.3,.16+t*.19,1.2-t*.12]});for(let t of[-.56,-.04])n.add(St.cyl(.035,.035,.98,6),8146732,{p:[t,.42,1.04],r:[-.56,0,0]});return jn(n)}),T1=()=>sn("plus",()=>{let n=new ve;return n.add(St.rbox(.95,.3,.3,.09),9424978),n.add(St.rbox(.3,.95,.3,.09),9424978),jn(n,.028)}),R1=()=>sn("frame",()=>{let n=new ve;return n.add(St.cyl(.74,.74,.1,40),9067060,{r:[Ci/2,0,0]}),n.add(St.torus(.68,.085,44),14263388,{p:[0,0,.06]}),jn(n,.02)}),C1=()=>sn("soft",()=>Fo(64,64,n=>{let t=n.createRadialGradient(32,32,4,32,32,31);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.6,"rgba(255,255,255,.75)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,64,64)})),P1=()=>sn("grass",()=>Fo(512,512,t=>{let e=t.createImageData(512,512),i=[146,190,82],s=[168,208,96];for(let r=0;r<512;r++)for(let a=0;a<512;a++){let o=a/512,l=r/512,c=(m,x)=>Xd(m*6,x*6)*.6+Xd(m*17+9,x*17)*.4,h=m=>m*m*(3-2*m),u=ua(ua(c(o,l),c(o-1,l),h(o)),ua(c(o,l-1),c(o-1,l-1),h(o)),h(l)),d=xh(Math.floor(u*7)/5-.1),f=(r*512+a)*4;for(let m=0;m<3;m++)e.data[f+m]=ua(i[m],s[m],d);e.data[f+3]=255}t.putImageData(e,0,0)},{repeat:[1,1]})),I1=()=>sn("bank",()=>Fo(512,256,n=>{let t=n.createLinearGradient(0,0,0,256);t.addColorStop(0,"#6d9b45"),t.addColorStop(1,"#8fb95a"),n.fillStyle=t,n.fillRect(0,0,512,256);let e=ha(5);for(let i=0;i<60;i++)n.fillStyle=i%2?"rgba(84,130,56,.35)":"rgba(178,214,110,.3)",n.beginPath(),n.ellipse(20+e()*472,50+e()*190,7+e()*12,4+e()*5,0,0,7),n.fill();n.fillStyle="#a6cf5f",n.beginPath(),n.moveTo(0,0);for(let i=0;i<=32;i++)n.quadraticCurveTo(i*16-8,46+i*37%5*5,i*16,14);n.lineTo(512,0),n.fill()},{repeat:[1,1]})),Wm=(n,t,e)=>{let i=new se(sn("disc",()=>new cn(2,2).rotateX(-Ci/2)),new Qe({map:C1(),color:t,opacity:e,transparent:!0,depthWrite:!1}));return i.scale.setScalar(n),i};function Ym(n){let t=matchMedia("(pointer: coarse)").matches,e=new ia({canvas:n,antialias:!0,powerPreference:"low-power"}),i=Math.min(devicePixelRatio||1,t?1.5:2);e.setPixelRatio(i),e.shadowMap.enabled=!0,e.shadowMap.type=Xi;let s=new Xs;s.fog=new Ws(13625028,yh+1.5,yh+15);let r=new Ks(-1,1,1,-1,.1,400);s.add(new js(16775402,11843712,2.1));let a=new $s(16772552,2.1);a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.bias=-.002,a.shadow.normalBias=.03,s.add(a,a.target);let o=new hn({map:P1().clone(),gradientMap:Ah.gradientMap}),l=new hn({map:I1().clone(),gradientMap:Ah.gradientMap}),c=new cn(1,1),h=[],u=(O,F,V,H)=>(O.position.set((F-m/2)/p,(H*Ki-V/p)/Oo,H),O),d=!0,f=null,m=1,x=1,p=80,A=[],v=new Ie,w=0,y=0,T=0,_=0;s.add(v);function g(O){let F=new Ie,V=new Ie,H={s:O,g:F,a:V,seed:Math.random()*9,born:0,jump:0,spin:0};F.add(Wm(1.25,5074992,.35));let Q=0;if(O.on){let st=H.glow=Wm(1.75,16773258,.95);st.position.y=.02,F.add(st)}if(O.stump!==!1&&(F.add(M1().clone()),Q=.4,O.colour)){let st=new se(sn("mat",()=>St.cyl(.62,.62,.03,30)),Om(O.colour));st.position.y=.405,st.receiveShadow=!0,F.add(st),Q=.42}if(O.add){let st=T1().clone();st.position.y=.62,V.add(st),H.add=!0}else if(O.face){let st=Vm(O.face),pt=O.photo?.9:1.48;st.scale.setScalar(pt),H.air=(b1[O.face]||0)*pt,O.photo&&st.position.set(.5,0,.36),V.add(st)}if(O.photo){let st=R1().clone(),pt=new Image,et=new Je(pt);et.colorSpace=Ue,pt.onload=()=>{et.needsUpdate=!0},pt.src=O.photo;let q=new se(sn("round",()=>new to(.64,40)),new Qe({map:et}));q.position.z=.075,st.add(q),st.position.set(-.1,Q+.78,-.15),st.rotation.x=-.1,F.add(st),H.tex=et}return V.position.y=H.top=Q,F.add(V),s.add(F),H}let S=O=>{s.remove(O.g),O.tex&&O.tex.dispose()};function C(O,F,V){let H=m/p+2,Q=F?Math.max(6,(V-O.y)/(p*Ki)+6):O.deep,st=new se(c,o.clone());if(st.material.map=o.map.clone(),st.material.map.repeat.set(H/7,Q/7),st.scale.set(H,Q,1),st.rotation.x=-Ci/2,st.position.set(0,O.at,O.z-O.deep/2+Q/2),st.receiveShadow=!0,v.add(st),!F){let pt=O.drop+.6,et=new se(c,l.clone());et.material.map=l.map.clone(),et.material.map.repeat.set(H/4.4,1),et.scale.set(H,pt,1),et.position.set(0,O.at-pt/2,O.z+O.deep/2),et.receiveShadow=!0,v.add(et)}}function E(O){let F=Fo(256,256,V=>{let H=V.createLinearGradient(0,0,0,256);H.addColorStop(0,"#8fd0ea"),H.addColorStop(.55,"#d3eee6"),H.addColorStop(1,"#e8f3cf"),V.fillStyle=H,V.fillRect(0,0,256,256);let Q=ha(3),st=xh(O/x,.2,1)*256;[["#bfe0bd",78],["#a5d09c",52]].forEach(([pt,et])=>{V.fillStyle=pt;for(let q=0;q<26;q++)V.beginPath(),V.ellipse(q*10.6,st-et+Q()*16,9+Q()*7,24,0,0,7),V.fill();V.fillRect(0,st-et+10,256,256)})});s.background&&s.background.dispose&&s.background.dispose(),s.background=F}function D(O,F){for(let z of v.children)z.geometry===c&&(z.material.map.dispose(),z.material.dispose());v.clear();let V=ha(11),H=h[0],Q=m/p;E(H.y);let st=(z,ut,Ht,wt)=>!O.some(Ft=>z+Ht*p>Ft[0]&&z-Ht*p<Ft[2]&&ut+4>Ft[1]&&ut-wt*p<Ft[3]),pt=(z,ut,Ht,wt,Ft=1,$t=0)=>{z=z.clone(),z.scale.setScalar(Ft),z.rotation.y=$t,u(z,ut,Ht,wt),v.add(z)};h.forEach((z,ut)=>C(z,ut===h.length-1,F));let et=H.z-H.deep/2,q=z=>H.y+(z-H.z)*Ki*p;{let z=new se(c,o.clone());z.material.map=o.map.clone(),z.material.map.repeat.set((Q+2)/7,2),z.scale.set(Q+2,14,1),z.rotation.x=-Ci/2,z.position.set(0,H.at,et-6.95),z.receiveShadow=!0,v.add(z)}let k=Q>9?2.3*p:-999;k>0&&pt(E1(),k,q(et-1.6),et-1.6,1.05,.4),[[.9,2.6,1.25],[3.2,1.7,1.7],[6,1.35,2.1]].forEach(([z,ut,Ht],wt)=>{for(let Ft=0,$t=Math.ceil(Q/ut);Ft<=$t;Ft++){let K=(Ft/$t*Q+(V()-.5)*.7+wt%2*.5)*p;!wt&&(Math.abs(K-k)<2.6*p||K>m*.3&&K<m*.7)||pt(V()<.22?w1():S1((Ft+wt)%3),K,q(et-z),et-z,Ht*(.85+V()*.3),V()*6)}});for(let z=.3*p,ut=0;z<m;z+=p*(1+V()*.8),ut++)Math.abs(z-k)>1.7*p&&pt([pa(0),ko(),pa(1),qd(),ko()][ut%5],z,q(et-.25),et-.25,.9+V()*.35,V()-.5);let tt=[ko(),bh(0),Mh(),bh(1),qd(),bh(2),Mh(),_1(),Mh(),pa(0),bh(1),Mh()],j=[];h.forEach((z,ut)=>{let Ht=ut===h.length-1,wt=z.z-z.deep*.4,Ft=Ht?z.z+(F-z.y)/(p*Ki)+1:z.z+z.deep*.44,$t=Math.min(120,Q*(Ht?1.2+(F-z.y)/p*.9:1.7));for(let K=0;K<$t;K++){let ft=V()*m,dt=ua(wt,Ft,Ht?V():V()<.5?.1*V():1-.12*V()),_t=z.y+(dt-z.z)*Ki*p,mt=tt[(K+ut*5)%tt.length],Vt=mt===ko()||mt===qd()||mt===pa(0)?.55:.24;!st(ft,_t,Vt,Vt)||j.some(It=>Math.abs(It[0]-ft)<(It[2]+Vt)*p&&Math.abs(It[1]-_t)<.35*p)||(j.push([ft,_t,Vt]),pt(mt,ft,_t,dt,.95+V()*.4,V()*6))}for(let K of[0,1]){let ft=K?m-p*.5:p*.5;ut&&st(ft,z.y,.9,1)&&pt([pa(1),ko(),pa(0)][(ut+K)%3],ft,z.y,z.z,1.2,V())}})}let U="";function B(){if(!d||!f||!f.isConnected)return;let O=f.clientWidth,F=n.parentNode.clientHeight;if(!O||!F)return;(O!==m||F!==x)&&(m=O,x=F,e.setPixelRatio(i),e.setSize(m,x,!1));let V=parseFloat(getComputedStyle(f).getPropertyValue("--one"))||14;p=V*6.4;let H=f.getBoundingClientRect(),Q=f.scrollTop,st=j=>{let z=j.getBoundingClientRect();return[z.left-H.left,z.top-H.top+Q,z.right-H.left,z.bottom-H.top+Q]},pt=A.map(j=>{let[z,ut,Ht,wt]=st(j.s.el),Ft=j.k=(j.s.el.offsetWidth||Ht-z)/(V*12);return j.y=[ut,wt],{u:j,x:(z+Ht)/2,y:wt-(j.s.stump===!1?.45:1.05)*Ki*p*Ft-(j.s.stump===!1?.12:0)*p,k:Ft}}).sort((j,z)=>j.y-z.y);h=[];for(let j of pt){let z=h[h.length-1];(!z||j.y-z.y>20)&&h.push(z={y:j.y,k:j.k,in:[]}),z.in.push(j)}h.length||h.push({y:x*.6,k:1,in:[]});let et=0;h.forEach((j,z)=>{j.deep=y1*Math.max(.8,j.k),et+=j.deep/2,j.z=et,et+=j.deep/2,j.at=(j.z*Ki-j.y/p)/Oo;for(let ut of j.in)u(ut.u.g,ut.x,j.y,j.z)}),h.forEach((j,z)=>{j.drop=z<h.length-1?j.at-h[z+1].at:0});let q=[...f.querySelectorAll(".w-tile, .w-btn, .w-slot, .w-note, .w-panel, input, video, .w-name1")].map(st),k=m+"|"+x+"|"+q.flat().map(Math.round).join();k!==U&&(U=k,D(q,Math.max(x,f.scrollHeight))),r.left=-m/2/p,r.right=m/2/p,r.top=x/2/p,r.bottom=-r.top,r.updateProjectionMatrix();let tt=Math.max(m,x)/p*.62+2;Object.assign(a.shadow.camera,{left:-tt,right:tt,top:tt,bottom:-tt,near:1,far:90}),a.shadow.camera.updateProjectionMatrix()}function G(O){if(!d)return;requestAnimationFrame(G);let F=(O-w)/1e3||0,V=Math.min(F,.05);w=O,_+=V;let H=f?f.scrollTop:0,Q=H+x/2,st=-Q/p/Oo;r.position.set(0,st+yh*Ki,yh*Oo),r.lookAt(0,st,0);let pt=h.length?h.reduce((et,q)=>Math.abs(q.y-Q)<Math.abs(et.y-Q)?q:et):{at:0,z:0};a.target.position.set(0,pt.at,pt.z),a.position.set(-11,pt.at+24,pt.z+19);for(let et of v.children)if(et.geometry!==c){let q=(et.position.z*Ki-et.position.y*Oo)*p;et.visible=q>H-p&&q<H+x+p*5}A.forEach((et,q)=>{et.g.visible=et.y&&et.y[1]>H-60&&et.y[0]<H+x+60,et.born=Math.min(1,et.born+V/.45);let k=Math.min(q,12)*.05,tt=xh((et.born*1.7-k)/.7),j=tt>=1?1:1+2.7*(tt-1)**3+1.7*(tt-1)**2;if(et.g.scale.setScalar(Math.max(.001,et.k*j)),!et.g.visible)return;let z=_+et.seed;et.jump>0?(et.jump=Math.max(0,et.jump-V/(et.high?.75:.5)),et.spin&&(et.a.rotation.y=(1-et.jump)*2*Ci*et.spin),et.jump||(et.a.rotation.y=0,et.spin=0,et.high=!1)):!et.add&&Math.random()<V*.07&&(et.jump=1);let ut=Math.sin(et.jump*Ci)*(et.high?1.05:.34),Ht=Math.sin(z*2.4)*.018,wt=et.jump>0?0:Ht;et.a.position.y=et.top+ut+(et.air?et.air+Math.sin(z*2.6)*.07:0)+(et.add?.08+Math.sin(z*2.2)*.07:0),et.a.scale.set(1-wt*.6,1+wt,1-wt*.6),et.spin||(et.a.rotation.y=et.add?Math.sin(z*1.2)*.5:et.s.turn?Math.sin(_*.9)*.45:0),et.glow&&(et.glow.material.opacity=.75+.2*Math.sin(_*3.4))}),e.render(s,r),F<.5&&++T>40&&(F>.034&&y++,T>110&&(y>40&&(i>.9?(i=Math.max(.8,i-.4),e.setPixelRatio(i),e.setSize(m,x,!1)):e.shadowMap.enabled&&(e.shadowMap.enabled=!1,a.castShadow=!1,s.traverse(et=>{et.material&&(et.material.needsUpdate=!0)}))),T=40,y=0))}let W=new ResizeObserver(()=>B());return requestAnimationFrame(G),{show(O,F){A.forEach(S),W.disconnect(),f=O,U="",A=F.map(g),W.observe(O);for(let V of O.children)W.observe(V);B()},hop(O,F){let V=A.find(H=>H.s.el===O||O.contains(H.s.el));V&&(F?(V.jump=1,V.high=!0,V.spin=1):V.jump||(V.jump=1))},stop(){d=!1,W.disconnect(),A.forEach(S),A=[],v.clear(),s.background&&s.background.dispose&&s.background.dispose(),a.shadow.map&&a.shadow.map.dispose(),e.dispose(),e.forceContextLoss()},info:()=>({calls:e.info.render.calls,tris:e.info.render.triangles,dpr:i})}}var Aa=location.search.startsWith("?test"),Jd="edusemai-who",_s=["#9ad873","#86cdf2","#ffd058","#ff9f8c","#c6a6f0","#f7f0dc"],qm={en:{who:"Who is playing?",new:"New",pick:"Pick your animal",name:"My name",photo:"Photo",noPhoto:"No photo",snap:"Take photo",ok:"OK",back:"Back",teacher:"Teacher",groups:"Groups",add:"Add",group:"Group",others:"Others",all:"All",remove:"Remove",sure:"Remove this player?",gone:"All prizes in every game will be gone.",no:"No",yes:"Yes",hi:"Hi",cam:"The camera did not open.",tapOne:"Tap a player to change",change:"Change player",none:"None",full:"There is no more space on this device.",prizes:"My prizes",noPrize:"Not played yet",groupNew:"1A"},ms:{who:"Siapa main?",new:"Baru",pick:"Pilih haiwan",name:"Nama saya",photo:"Gambar",noPhoto:"Tanpa gambar",snap:"Ambil gambar",ok:"Siap",back:"Kembali",teacher:"Guru",groups:"Kumpulan",add:"Tambah",group:"Kumpulan",others:"Lain-lain",all:"Semua",remove:"Buang",sure:"Buang pemain ini?",gone:"Semua hadiah dalam setiap permainan akan hilang.",no:"Tidak",yes:"Ya",hi:"Hai",cam:"Kamera tidak dapat dibuka.",tapOne:"Tekan pemain untuk ubah",change:"Tukar pemain",none:"Tiada",full:"Peranti ini sudah penuh.",prizes:"Hadiah saya",noPrize:"Belum main",groupNew:"1A"}},ga={en:{cat:"Cat",frog:"Frog",cub:"Cub",duck:"Duck",chick:"Chick",goat:"Goat",fish:"Fish",crab:"Crab",bee:"Bee",bug:"Bug",bat:"Bat",moth:"Moth",rabbit:"Rabbit",monkey:"Monkey",cow:"Cow"},ms:{cat:"Kucing",frog:"Katak",cub:"Anak beruang",duck:"Itik",chick:"Anak ayam",goat:"Kambing",fish:"Ikan",crab:"Ketam",bee:"Lebah",bug:"Kumbang",bat:"Kelawar",moth:"Kupu-kupu",rabbit:"Arnab",monkey:"Monyet",cow:"Lembu"}},fe=qm.en,Wo="en",we=()=>{},Qd=()=>{},Th=null,Sh=[],Rh=n=>{if(Aa)return null;try{return JSON.parse(localStorage.getItem(n))}catch{return null}},jd=(n,t)=>{if(Aa)return!0;try{return localStorage.setItem(n,JSON.stringify(t)),!0}catch{return!1}};var zo=["1","2","3","4","5","6"],Ot=null,Ch="",Es=(n,t)=>String(n??"").replace(/[\u0000-\u001f<>&"]/g,"").trim().slice(0,t),Jm=()=>Date.now().toString(36)+(Math.random()*1296|0).toString(36);function Kd(){let n=Rh(Jd)||{};Ot={groups:(Array.isArray(n.groups)?n.groups:[]).map(t=>Es(t,10)).filter(Boolean),last:n.last||null,took:n.took||{},list:(Array.isArray(n.list)?n.list:[]).filter(t=>t&&t.id&&cr[t.face]).map(t=>({id:String(t.id),name:Es(t.name,12)||ga.en[t.face],face:t.face,colour:(t.colour|0)%_s.length,photo:/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(t.photo||"")?t.photo:"",group:Es(t.group,10)}))},Aa?(Ot.list=[{id:"t",name:"Test",face:"cat",colour:0,photo:"",group:""}],Ot.last="t"):L1(),!Aa&&!Ot.took.six&&Ot.groups.length&&Ot.groups.every(t=>zo.includes(t))&&(Ot.groups=[...zo],Ot.took.six=1,jd(Jd,Ot)),Ch=JSON.stringify([Ot.last,di()])}var fr=()=>jd(Jd,Ot);function L1(){let n=!1,t=(a,o,l,c)=>{n=!0,Ot.list.some(h=>h.id===a)||Ot.list.push({id:a,name:o,face:l,colour:c,photo:"",group:""})},e=Rh("writeme3d-players");Array.isArray(e)&&!Ot.took.writeme&&(e.forEach((a,o)=>{if(!a||!cr[a.face])return;let l="w"+o+Jm();jd("writeme3d-player@"+l,a)&&t(l,ga.en[a.face],a.face,(a.colour|0)%_s.length)}),Ot.took.writeme=1,n=!0);let i=Rh("jentik-players"),s={kucing:"cat",arnab:"rabbit",ayam:"chick",katak:"frog",monyet:"monkey",lembu:"cow",itik:"duck",ikan:"fish"},r=new Set(Ot.took.jentik||[]);if(Array.isArray(i))for(let a of i)a&&a.id&&s[a.pic]&&!r.has(a.id)&&(r.add(a.id),t("j"+a.id,Es(a.name,12)||ga.ms[s[a.pic]],s[a.pic],Qm(s[a.pic])));n&&(Ot.took.jentik=[...r],fr())}function Qm(n){let t=_s.map((s,r)=>Ot.list.filter(a=>a.face===n&&a.colour===r).length),e=Object.keys(cr).indexOf(n),i=Math.min(...t);return _s.map((s,r)=>(e*2+r)%_s.length).find(s=>t[s]===i)}var di=()=>Ot.list.find(n=>n.id===Ot.last)||null;function D1(n){Ot.last=n.id,fr(),$d()}function $d(){let n=JSON.stringify([Ot.last,di()]);n!==Ch&&(Ch=n,Yo(),Qd())}function jm(){Kd(),Yo()}var Ho=(n,t=9)=>`<path d="${n}" fill="none" stroke="#3a2413" stroke-width="${t+10}" stroke-linecap="round" stroke-linejoin="round"/><path d="${n}" fill="none" stroke="#fffaf0" stroke-width="${t}" stroke-linecap="round" stroke-linejoin="round"/>`,$i=n=>`<svg viewBox="0 0 100 100" aria-hidden="true">${n}</svg>`,ws='stroke="#3a2413" stroke-width="6" stroke-linejoin="round"',tf={back:$i(Ho("M86 50 H18 M42 24 L16 50 L42 76")),plus:$i(Ho("M50 18 V82 M18 50 H82",11)),ok:$i(Ho("M18 54 L40 76 L82 26",12)),no:$i(Ho("M24 24 L76 76 M76 24 L24 76",11)),cam:$i(`<path d="M8 32 H30 L38 18 H62 L70 32 H92 V82 H8 Z" fill="#6fb7d8" ${ws}/><circle cx="50" cy="56" r="18" fill="#fffaf0" ${ws}/><circle cx="50" cy="56" r="8" fill="#3a2413"/>`),bin:$i(`<path d="M22 32 H78 L72 90 H28 Z" fill="#fffaf0" ${ws}/><path d="M14 30 H86 M38 28 V16 H62 V28 M42 46 V76 M58 46 V76" fill="none" ${ws} stroke-linecap="round"/>`),teacher:$i(`<rect x="8" y="12" width="84" height="56" rx="7" fill="#5d9c59" ${ws}/><path d="M24 34 H56 M24 48 H44" stroke="#fffaf0" stroke-width="7" stroke-linecap="round"/><circle cx="70" cy="58" r="13" fill="#d6996a" ${ws}/><path d="M46 95 C48 74 92 74 94 95 Z" fill="#ef7d3c" ${ws}/>`),swap:$i(Ho("M20 34 H78 M62 16 L80 34 L62 52 M80 68 H22 M38 50 L20 68 L38 86",10)),star:$i(`<path d="M50 8 L62 37 L93 39 L69 59 L77 90 L50 73 L23 90 L31 59 L7 39 L38 37 Z" fill="#ffd23c" ${ws}/>`)},Xo=(n,t="")=>n.photo?`<i class="w-face ${t}"><img class="w-photo" src="${n.photo}" alt="" draggable="false"><em style="background:${_s[n.colour]}"><img src="${cr[n.face]}" alt="" draggable="false"></em></i>`:`<i class="w-face ${t}" style="background:${_s[n.colour]}"><img src="${cr[n.face]}" alt="" draggable="false"></i>`;function Yo(){Sh=Sh.filter(n=>n.b.isConnected||n.fresh);for(let n of Sh){let t=di();n.b.innerHTML=(t?Xo(t):'<i class="w-face w-empty">?</i>')+`<u>${tf.swap}</u>`,n.b.setAttribute("aria-label",t?t.name+". "+fe.change:fe.who)}}function Km(n){if(Aa)return null;rA();let t=document.createElement("button"),e={b:t,fresh:!0};return t.className="w-chip",t.type="button",t.addEventListener("click",()=>{Dn||(we("tap"),Lh())}),n.append(t),Sh.push(e),Yo(),setTimeout(()=>{e.fresh=!1},1e3),t}var $m=n=>{if(Aa||di())return n();Lh(n)},Dn=null,dr=null,Kn=null,Go=[],Ts=!1,ef=null,Tn=null,wh=null,_h=0,nf=()=>!!Dn&&!Ts,te=(n,t,e,i)=>{let s=document.createElement(n);return t&&(s.className=t),e&&(s.innerHTML=e),i&&i.append(s),s};function un(n,t,e,i,s){let r=te("button","w-btn "+n,(t?`<i>${tf[t]}</i>`:"")+(e?`<span>${e}</span>`:""),i);return r.type="button",r.addEventListener("click",()=>{!r.isConnected||r.disabled||Ts||s(r)}),r}function sf(){_h++,wh&&(wh.getTracks().forEach(n=>n.stop()),wh=null)}function ts(n,t,e){if(rA(),sf(),!Dn){Dn=te("div","who-is","",document.body);for(let c of["keydown","pointerdown","pointermove","pointerup","wheel"])Dn.addEventListener(c,h=>h.stopPropagation());let l=te("canvas","","",Dn);dr=te("div","w-page","",Dn);try{Kn=Ym(l)}catch{Kn=null,l.remove()}}dr.innerHTML="",Go=[];let i=te("div","w-body "+n,"",dr),s=te("div","w-top","",dr),r=un("w-small","back","",s,()=>{we("tap"),e()});r.setAttribute("aria-label",fe.back),r.dataset.back="",te("h2","",t,s);let a=te("div","w-right","",s),o=Go;return Promise.resolve().then(()=>{Kn&&Go===o&&Kn.show(i,o)}),{body:i,right:a}}function Ih(n,t,e={}){let i=te("div","w-slot"+(e.big?" w-big":""),Kn?"":e.add?`<i class="w-face w-plus">${tf.plus}</i>`:Xo(t),n);return Go.push({el:i,...t?{face:t.face,photo:t.photo,colour:e.plain?null:_s[t.colour]}:{},...e}),i}function Zo(){sf(),Kn&&Kn.stop(),Kn=null,Ts=!1,Dn&&Dn.remove(),Dn=dr=null,Go=[],ef=null}function tA(n,t){if(Ts)return;let e=ef,i=Dn;we("yes"),sf(),Kn&&Kn.hop(t,!0),dr.classList.add("w-chosen");let s=t.closest(".w-tile")||t;s.classList.add("w-me"),te("b","w-hi",`${fe.hi}, ${n.name}!`,s.querySelector(".w-slot")||s);{let a=i.querySelector(".w-hi"),o=a.parentNode.getBoundingClientRect(),l=o.left+o.width/2,c=a.offsetWidth/2+8,h=Math.max(c-l,0)||Math.min(innerWidth-c-l,0);a.style.marginLeft=h+"px",a.style.setProperty("--tip",-h+"px")}Ts=!0;let r=Ot.last!==n.id||JSON.stringify([n.id,n])!==Ch;setTimeout(()=>{if(Dn!==i)return;r&&D1(n);let a=(s.querySelector(".w-slot")||s).getBoundingClientRect(),o=[...document.querySelectorAll(".w-chip, .me .w-face")].find(w=>w.getClientRects().length&&getComputedStyle(w).visibility==="visible"&&!w.closest(".intro .w-chip, .off")),l=Math.min(a.width,a.height)*.86,c=o&&o.getBoundingClientRect(),h=c?c.width:l,u=o&&(o.closest(".me")||o),d=te("div","w-fly",Xo(n),document.body),f=a.x+a.width/2,m=a.y+a.height/2,x=c?c.x+h/2:f,p=c?c.y+c.height/2:m,A=l/h,v=(w,y,T)=>`translate(${w-h/2}px,${y-h/2}px) scale(${T})`;Object.assign(d.style,{left:0,top:0,width:h+"px",height:h+"px"}),u&&(u.style.visibility="hidden"),i.classList.add("w-out"),d.animate([{transform:v(f,m,A*.5),opacity:0,easing:"ease-out"},{transform:v(f,m,A),opacity:1,offset:.28,easing:"cubic-bezier(.45,0,.2,1)"},{transform:v(x,p,1),opacity:c?1:0}],{duration:760,fill:"forwards"}),setTimeout(()=>{if(u){u.style.visibility="";for(let w of u.getAnimations({subtree:!0}))w.cancel(),w.play();u.animate([{scale:1},{scale:1.12},{scale:1}],{duration:260})}d.remove(),Dn===i&&(Zo(),e&&e())},790)},950)}function Lh(n=null){Dn||(ef=n,Tn=null,Kd(),Ot.list.length?xa():rf(Zo))}var Vo="*",B1=()=>Ot.list.some(n=>!Ot.groups.includes(n.group));function eA(n,t){if(!Ot.groups.length){Tn=null;return}let e=[Vo,...Ot.groups,...B1()?[""]:[]];if(Tn===null||!e.includes(Tn)){let s=di();Tn=s&&Ot.groups.includes(s.group)?s.group:Vo}let i=te("div","w-tabs w-bar","",n);for(let s of e)un("w-tab"+(s===Tn?" on":""),"",s===Vo?fe.all:s||fe.others,i,()=>{we("tap"),Tn=s,t()})}var nA=()=>{let n=i=>(Ot.groups.indexOf(i.group)+99)%99,t=Tn===null?Ot.list:Tn===Vo?[...Ot.list].sort((i,s)=>n(i)-n(s)):Ot.list.filter(i=>Tn?i.group===Tn:!Ot.groups.includes(i.group)),e=di();return e&&t.includes(e)?[e,...t.filter(i=>i!==e)]:t};function Ph(n,t,e,i,s,r={}){let a=te("button","w-tile"+(i?" on":""),"",n);return a.type="button",Ih(a,t,{on:i,...r}),te("span",Math.max(...e.split(" ").map(o=>o.length))>7?"w-long":"",e,a),a.addEventListener("pointerenter",()=>{Kn&&!Ts&&Kn.hop(a)}),a.addEventListener("click",()=>{a.isConnected&&!Ts&&s(a)}),a}function xa(){let{body:n,right:t}=ts("w-list",fe.who,Zo);un("w-small","teacher","",t,()=>{we("tap"),iA(pr)}).setAttribute("aria-label",fe.teacher),eA(n,xa);let e=te("div","w-grid","",n);for(let i of nA())Ph(e,i,i.name,i===di(),s=>tA(i,s));Ph(e,null,fe.new,!1,()=>{we("tap"),rf(xa)},{add:!0}),Th&&di()&&un("w-prizebtn","star",fe.prizes,dr,()=>{we("tap"),U1()})}function rf(n){let{body:t}=ts("w-animals",fe.pick,n),e=te("div","w-grid w-many","",t);for(let i in cr)Ph(e,{face:i},ga[Wo][i],!1,()=>{we("tap"),ma({id:Jm(),name:"",face:i,colour:Qm(i),photo:"",group:Tn&&Tn!==Vo?Tn:""},!0,()=>rf(n))},{stump:!1,plain:!0})}function ma(n,t,e){let{body:i,right:s}=ts("w-card",t?fe.name:n.name,e),r=Ih(te("div","w-pic","",i),n,{big:!0,turn:!0}),a=te("div","w-side w-panel","",i),o=te("input","","",a);Object.assign(o,{type:"text",maxLength:12,value:n.name,placeholder:ga[Wo][n.face],autocomplete:"off",spellcheck:!1,enterKeyHint:"done"}),o.setAttribute("aria-label",fe.name),o.setAttribute("autocapitalize","words"),o.addEventListener("input",()=>{n.name=Es(o.value,12)});let l=te("div","w-row","",a);if(un("","cam",fe.photo,l,()=>{we("tap"),N1(n,()=>ma(n,t,e))}),n.photo&&un("","no",fe.noPhoto,l,()=>{we("tap"),n.photo="",ma(n,t,e)}),Ot.groups.length){let u=te("div","w-tabs","",a);for(let d of[...Ot.groups,""])un("w-tab"+((Ot.groups.includes(n.group)?n.group:"")===d?" on":""),"",d||fe.none,u,()=>{we("tap"),n.group=d,ma(n,t,e)})}let c=!1,h=()=>{if(c||Ts)return;c=!0,o.blur(),n.name=Es(o.value,12)||ga[Wo][n.face];let u=Ot.list.findIndex(f=>f.id===n.id),d=Ot.list[u];if(u<0?Ot.list.push(n):Ot.list[u]=n,!fr()){u<0?Ot.list.pop():Ot.list[u]=d,c=!1;let f=a.querySelector(".w-note")||te("p","w-note","",a);return f.textContent=fe.full,we("no")}if(t)return tA(n,r);we("yes"),$d(),Yo(),pr()};o.addEventListener("keydown",u=>{u.key==="Enter"&&h()}),un("w-go","ok",fe.ok,a,h),t||un("w-small","bin","",s,()=>{we("tap"),F1(n,e)}).setAttribute("aria-label",fe.remove)}function N1(n,t){let{body:e}=ts("w-camera",fe.photo,t),i=te("div","w-side","",e),s=te("video","","",i),r=++_h;s.muted=s.playsInline=!0,s.setAttribute("playsinline","");let a=un("w-go","cam",fe.snap,i,()=>{let l=Math.min(s.videoWidth,s.videoHeight);if(!l)return;let c=document.createElement("canvas");c.width=c.height=160;let h=c.getContext("2d");h.translate(160,0),h.scale(-1,1),h.drawImage(s,(s.videoWidth-l)/2,(s.videoHeight-l)/2,l,l,0,0,160,160),n.photo=c.toDataURL("image/jpeg",.82),we("yes"),t()});a.disabled=!0;let o=()=>{r===_h&&(s.remove(),a.remove(),te("p","w-note",fe.cam,i),we("no"))};if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return o();navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480}},audio:!1}).then(l=>{if(r!==_h)return l.getTracks().forEach(c=>c.stop());wh=l,s.srcObject=l,s.play().catch(()=>{}),s.addEventListener("playing",()=>{a.disabled=!1},{once:!0})},o)}function iA(n){let t=6+(Math.random()*4|0),e=6+(Math.random()*4|0),i=te("div","w-side w-panel","",ts("w-gate",fe.teacher,xa).body),s="",r=te("div","w-sum","",i),a=()=>{r.innerHTML=`${t} \xD7 ${e} = <b>${s||"?"}</b>`};a();let o=te("div","w-pad","",i);for(let l of[1,2,3,4,5,6,7,8,9,0])un("w-num","",String(l),o,()=>{if(s+=l,a(),we("tap"),!(s.length<String(t*e).length)){if(+s===t*e)return n();we("no"),o.querySelectorAll("button").forEach(c=>{c.disabled=!0}),setTimeout(()=>{r.isConnected&&iA(n)},700)}})}function pr(){let{body:n,right:t}=ts("w-list",fe.teacher,()=>Ot.list.length?xa():Zo());un("","",fe.groups,t,()=>{we("tap"),Eh()}),eA(n,pr),te("p","w-note",fe.tapOne,n);let e=te("div","w-grid","",n);for(let i of nA())Ph(e,i,i.name,!1,()=>{we("tap"),ma({...i},!1,pr)})}function Eh(){let n=te("div","w-side w-panel","",ts("w-groups",fe.groups,pr).body),t=te("div","w-row","",n),e=te("input","","",t);Object.assign(e,{type:"text",maxLength:10,placeholder:fe.groupNew,autocomplete:"off",spellcheck:!1}),e.setAttribute("aria-label",fe.groupNew);let i=()=>{let r=Es(e.value,10);if(!r||Ot.groups.includes(r))return we("no");Ot.groups.push(r),fr(),we("yes"),Eh()};e.addEventListener("keydown",r=>{r.key==="Enter"&&i()}),un("w-go","plus",fe.add,t,i),zo.some(r=>!Ot.groups.includes(r))&&un("","plus","1 - 6",t,()=>{Ot.groups=[...zo,...Ot.groups.filter(r=>!zo.includes(r))],Ot.took.six=1,fr(),we("yes"),Eh()});let s=te("div","w-names","",n);for(let r of Ot.groups){let a=te("div","w-name",`<b>${r}</b><small>${Ot.list.filter(o=>o.group===r).length}</small>`,s);un("w-small","bin","",a,()=>{Ot.groups=Ot.groups.filter(o=>o!==r),Ot.list.forEach(o=>{o.group===r&&(o.group="")}),Tn=null,fr(),we("tap"),Eh()}).setAttribute("aria-label",fe.remove+" "+r)}}function F1(n,t){let{body:e}=ts("w-sure",fe.sure,()=>ma(n,!1,t));Ih(te("div","w-pic","",e),n,{big:!0});let i=te("div","w-side w-panel",`<b>${n.name}</b>`,e);te("p","w-note",fe.gone,i);let s=te("div","w-row","",i);un("","back",fe.no,s,()=>{we("tap"),pr()}),un("w-red","bin",fe.yes,s,()=>{Ot.list=Ot.list.filter(r=>r.id!==n.id),Ot.last===n.id&&(Ot.last=null),fr();try{for(let r of Object.keys(localStorage))r.endsWith("@"+n.id)&&localStorage.removeItem(r)}catch{}we("tap"),$d(),Ot.list.length?pr():Zo()})}function U1(){let n=di(),{body:t}=ts("w-prizes",fe.prizes,xa),e=te("div","w-pic","",t);Ih(e,n,{big:!0,turn:!0}),te("span","w-name1",n.name,e);let i=te("div","w-shelf","",t);for(let s of Th){let r=Rh("edusemai-prize-"+s.web+"@"+n.id),a=r?r.n|0:0,o=r?r.of|0:0;te("div","w-prize"+(a?"":" w-zero"),`<img src="${s.icon}" alt=""><div><b>${s.name}</b>${r?`<span>${a}${o?" / "+o:""} ${Es(r.what,14)}</span>${o?`<s><i style="width:${Math.min(100,a/o*100)}%"></i></s>`:""}`:`<small>${fe.noPrize}</small>`}</div>`,i)}}function sA(n){Wo=n.lang==="ms"?"ms":"en",fe=qm[Wo],we=n.sound||we,Qd=n.changed||Qd,Th=n.prizes||Th,Yo()}Kd();var Zm=!1;function rA(){if(Zm)return;Zm=!0;let n=e=>`calc(var(--u) * ${e})`,t="max(46px, var(--u) * 4.6)";te("style","",`
.w-face { position: relative; display: block; flex: none; width: ${n(8)}; height: ${n(8)}; border-radius: 50%; border: ${n(.3)} solid var(--ink); font-style: normal; box-sizing: border-box; } .w-face > img { position: absolute; inset: 0; width: 100%; height: 100%; border-radius: 50%; object-fit: cover; pointer-events: none; }
.w-face em { position: absolute; right: -10%; bottom: -8%; width: 42%; height: 42%; border-radius: 50%; border: ${n(.22)} solid var(--ink); overflow: hidden; box-sizing: border-box; } .w-face em img { width: 100%; height: 100%; display: block; object-fit: cover; }
.w-plus { background: #fffaf0; padding: 20%; } .w-empty { background: #fffaf0; display: grid; place-items: center; font: 700 ${n(2.8)}/1 Readable, sans-serif; color: var(--ink); }
/* the picture: the same place in every game, right beside the Home button */
.w-chip, #ui .w-chip { pointer-events: auto; position: absolute; z-index: 6; box-sizing: border-box; left: calc(var(--u) * 2.4 + ${t} + env(safe-area-inset-left)); top: calc(var(--u) * 1.2 + env(safe-area-inset-top)); width: ${t}; height: ${t}; padding: 0; margin: 0; border: 0; border-radius: 50%; background: none; box-shadow: 0 ${n(.45)} 0 #7a4d22; cursor: pointer; touch-action: manipulation; } .layer:not(:has(.corner.l button)) .w-chip { left: calc(var(--u) * 1.4 + env(safe-area-inset-left)); }
.w-chip .w-face { width: 100%; height: 100%; } .w-chip em { display: none; } .w-chip u { position: absolute; right: -14%; bottom: -14%; width: 46%; height: 46%; padding: 7%; box-sizing: border-box; border-radius: 50%; background: #4fa3c7; border: ${n(.2)} solid var(--ink); text-decoration: none; } .w-chip u svg { display: block; width: 100%; height: 100%; }
.who-is { position: fixed; inset: 0; z-index: 60; background: #92be52; color: var(--ink); font: 700 ${n(2.2)}/1.2 Readable, sans-serif; animation: w-in .2s; transition: opacity .5s .12s; } .who-is * { box-sizing: border-box; } .who-is canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; } .w-out { opacity: 0; pointer-events: none; } .w-page { transition: opacity .16s; } .w-out .w-page { opacity: 0; } @keyframes w-in { from { opacity: 0; } } .w-page { position: absolute; inset: 0; --head: calc(max(48px, var(--u) * 5) + var(--u) * 2.6 + env(safe-area-inset-top)); }
.w-top { position: absolute; left: 0; right: 0; top: 0; display: flex; align-items: center; gap: ${n(1)}; padding: calc(${n(1.2)} + env(safe-area-inset-top)) calc(${n(1.4)} + env(safe-area-inset-right)) 0 calc(${n(1.4)} + env(safe-area-inset-left)); pointer-events: none; } .w-top h2 { margin: 0 auto; padding: ${n(.7)} ${n(2.2)} ${n(.8)}; text-align: center; font: 700 ${n(2.9)}/1.1 Readable, sans-serif; color: var(--ink); -webkit-text-stroke: 0; background: linear-gradient(#f0cd8d, #d9a45c); border: ${n(.32)} solid var(--ink); border-radius: ${n(1.4)}; box-shadow: 0 ${n(.5)} 0 #7a4d22; } .w-right { min-width: max(46px, ${n(4.8)}); display: flex; justify-content: flex-end; }
.w-body { position: absolute; inset: 0; --one: var(--u); padding: var(--head) calc(${n(1.4)} + env(safe-area-inset-right)) calc(${n(2)} + env(safe-area-inset-bottom)) calc(${n(1.4)} + env(safe-area-inset-left)); overflow: hidden auto; touch-action: pan-y; scrollbar-width: none; display: flex; flex-direction: column; align-items: center; gap: ${n(1.4)}; } .w-body::-webkit-scrollbar { display: none; } .w-body > :first-child { margin-top: auto; } .w-body > :last-child { margin-bottom: auto; } .w-list { padding-bottom: calc(${n(9)} + env(safe-area-inset-bottom)); }
.w-btn { pointer-events: auto; display: inline-flex; align-items: center; justify-content: center; gap: ${n(.6)}; min-height: max(46px, ${n(5)}); padding: 0 ${n(1.5)}; margin: 0; border: ${n(.3)} solid var(--ink); border-radius: ${n(2)}; background: linear-gradient(#f3d79a, #dcae62); box-shadow: 0 ${n(.5)} 0 #7a4d22; color: var(--ink); font: 700 ${n(2.2)}/1 Readable, sans-serif; cursor: pointer; touch-action: manipulation; white-space: nowrap; } .w-btn:active { transform: translateY(${n(.3)}); } .w-btn:disabled { opacity: .5; }
.w-btn i { width: ${n(3.2)}; height: ${n(3.2)}; flex: none; } .w-btn svg { display: block; width: 100%; height: 100%; } .w-small { width: max(46px, ${n(4.6)}); height: max(46px, ${n(4.6)}); min-height: 0; padding: 0; flex: none; border-radius: 34%; }
.w-go { background: linear-gradient(#a7dc62, #6fae3a); box-shadow: 0 ${n(.5)} 0 #35601f; color: #fffaf0; font-size: ${n(2.9)}; min-height: max(50px, ${n(6.2)}); padding: 0 ${n(2.6)}; text-shadow: 0 .07em 0 var(--ink); -webkit-text-stroke: .19em var(--ink); paint-order: stroke fill; letter-spacing: .035em; } .w-red { background: linear-gradient(#f39a86, #d8543f); box-shadow: 0 ${n(.5)} 0 #7c2418; }
.w-prizebtn { position: absolute; left: 50%; translate: -50% 0; bottom: calc(${n(1.8)} + env(safe-area-inset-bottom)); }
.w-grid { display: flex; flex-wrap: wrap; justify-content: center; gap: ${n(4.4)} ${n(2.4)}; max-width: ${n(68)}; }
.w-tile { pointer-events: auto; display: flex; flex-direction: column; align-items: center; width: ${n(12)}; padding: 0; margin: 0; border: 0; border-radius: 0; box-shadow: none; background: none; color: var(--ink); cursor: pointer; touch-action: manipulation; transition: opacity .3s; } .w-tile span, .w-name1 { position: relative; max-width: 112%; margin-top: ${n(-1.5)}; padding: ${n(.35)} ${n(1.1)} ${n(.45)}; background: #fffaf0; border: ${n(.28)} solid var(--ink); border-radius: 99px; box-shadow: 0 ${n(.35)} 0 #7a4d22; overflow-wrap: anywhere; text-align: center; font: 700 ${n(1.8)}/1.1 Readable, sans-serif; } .w-tile .w-long { font-size: ${n(1.5)}; } .w-tile.on span { background: #ffe06a; } .w-tile:active span { transform: translateY(${n(.2)}); }
.w-slot { position: relative; width: ${n(12)}; height: ${n(11.2)}; display: grid; place-items: center; } .w-big { width: ${n(20)}; height: ${n(21)}; } .w-big .w-face { width: 80%; height: 76%; } .w-many .w-slot { width: ${n(8.6)}; height: ${n(8.6)}; } .w-many .w-tile { width: ${n(9.6)}; } .w-many { gap: ${n(2.2)} ${n(1.8)}; max-width: ${n(60)}; } .w-many .w-tile span { margin-top: ${n(-.9)}; }
.w-chosen .w-tile:not(.w-me), .w-chosen .w-top, .w-chosen .w-tabs, .w-chosen .w-prizebtn { opacity: .25; } .w-chosen .w-top, .w-chosen .w-tabs, .w-chosen .w-prizebtn { transition: opacity .3s; } .w-hi { position: absolute; left: 50%; bottom: 88%; translate: -50% 0; z-index: 3; width: max-content; padding: ${n(.7)} ${n(1.4)}; background: #fffaf0; border: ${n(.3)} solid var(--ink); border-radius: ${n(1.7)}; font: 700 ${n(2.5)}/1.1 Readable, sans-serif; white-space: nowrap; animation: w-hi .35s .12s backwards cubic-bezier(.2, 1.6, .4, 1); } .w-hi::before, .w-hi::after { content: ""; position: absolute; left: calc(50% + var(--tip, 0px)); top: 100%; translate: -50% 0; border: solid transparent; border-top-color: var(--ink); border-width: ${n(1.1)} ${n(.8)} 0; } .w-hi::after { border-top-color: #fffaf0; border-width: ${n(.7)} ${n(.5)} 0; margin-top: -1px; } @keyframes w-hi { from { transform: scale(0); } }
.w-fly { position: fixed; z-index: 70; pointer-events: none; } .w-fly .w-face { width: 100%; height: 100%; }
.w-tabs, .w-row { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: ${n(.9)}; } .w-tab { min-height: max(44px, ${n(4.2)}); font-size: ${n(2)}; background: #fffaf0; } .w-tab.on { background: #ffe06a; }
.w-bar { position: sticky; top: ${n(-.7)}; z-index: 2; gap: ${n(.7)}; padding: ${n(.7)} ${n(1)} ${n(1.1)}; background: linear-gradient(#f0cd8d, #d9a45c); border: ${n(.32)} solid var(--ink); border-radius: ${n(1.8)}; box-shadow: 0 ${n(.45)} 0 #7a4d22; } .w-body > .w-bar { margin: 0; } .w-bar + * { margin-top: auto; } .w-bar + .w-grid { padding-top: ${n(1)}; } .w-bar .w-tab { min-width: max(44px, ${n(4.6)}); padding: 0 ${n(1.1)}; border-radius: ${n(1.3)}; box-shadow: none; } @media (orientation: portrait) { .w-bar { gap: ${n(.5)}; padding-inline: ${n(.6)}; } .w-bar .w-tab { min-width: 0; padding: 0 ${n(.95)}; } }
.who-is input { -webkit-user-select: text; user-select: text; touch-action: auto; pointer-events: auto; width: min(${n(26)}, 76vw); height: max(48px, ${n(6)}); text-align: center; font: 700 max(17px, ${n(2.8)}) Readable, sans-serif; color: var(--ink); background: #fff; border: ${n(.3)} solid var(--ink); border-radius: ${n(1.8)}; outline-offset: 3px; padding: 0 ${n(1)}; } .who-is input::placeholder { color: #8d7a60; opacity: 1; }
.w-pic { display: flex; flex-direction: column; align-items: center; } .w-name1 { font-size: ${n(2.4)}; } .w-side { display: flex; flex-direction: column; align-items: center; gap: ${n(1.5)}; } .w-panel { padding: ${n(1.8)} ${n(2.2)} ${n(2.2)}; background: linear-gradient(#fbecc8, #efd19a); border: ${n(.35)} solid var(--ink); border-radius: ${n(2.6)}; box-shadow: 0 ${n(.6)} 0 #7a4d22; max-width: 94vw; } .w-panel > b { font-size: ${n(2.8)}; } .w-note { margin: 0; text-align: center; max-width: ${n(40)}; } .w-body > .w-note { padding: ${n(.4)} ${n(1.4)}; background: #fffaf0; border: ${n(.28)} solid var(--ink); border-radius: 99px; }
.w-camera video { width: min(62vw, 52vh); height: min(62vw, 52vh); object-fit: cover; border-radius: 50%; border: ${n(.5)} solid var(--ink); outline: ${n(1)} solid #b9803f; transform: scaleX(-1); background: #3a2413; } .w-camera .w-side { gap: ${n(2.4)}; }
.w-sum { font-size: ${n(4.4)}; } .w-sum b { color: #c2351f; } .w-pad { display: grid; grid-template-columns: repeat(5, auto); gap: ${n(1)}; } .w-num { width: max(50px, ${n(7)}); min-height: max(50px, ${n(6.4)}); padding: 0; font-size: ${n(3.2)}; }
.w-names { display: flex; flex-wrap: wrap; justify-content: center; gap: ${n(1)}; } .w-name { display: flex; align-items: center; gap: ${n(1)}; padding: ${n(.7)} ${n(.8)} ${n(.9)} ${n(1.6)}; background: #fffaf0; border: ${n(.3)} solid var(--ink); border-radius: ${n(2)}; } .w-name small { font-size: ${n(1.8)}; }
.w-shelf { display: grid; grid-template-columns: 1fr 1fr; gap: ${n(1.1)}; width: min(100%, ${n(58)}); } .w-prize { display: flex; align-items: center; gap: ${n(1)}; padding: ${n(.8)} ${n(1.2)}; background: #fffaf0; border: ${n(.3)} solid var(--ink); border-radius: ${n(2)}; box-shadow: 0 ${n(.4)} 0 #7a4d22; } .w-prize img { width: ${n(6.4)}; height: ${n(6.4)}; object-fit: contain; flex: none; } .w-prize div { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: ${n(.3)}; font-size: ${n(2)}; line-height: 1.1; } .w-prize span { color: #c2351f; font-size: ${n(2.2)}; } .w-prize small { font: 400 ${n(1.8)}/1.2 Readable, sans-serif; } .w-prize s { display: block; height: ${n(1.1)}; border: ${n(.2)} solid var(--ink); border-radius: 99px; background: #e8d9b8; overflow: hidden; } .w-prize s i { display: block; height: 100%; background: #ffc933; } .w-zero img { opacity: .55; }
@media (orientation: portrait) { .w-shelf { grid-template-columns: 1fr; } .w-grid { gap: ${n(4)} ${n(.9)}; } .w-many { gap: ${n(2.6)} ${n(.9)}; } .w-tile, .w-slot { width: ${n(10.4)}; } .w-slot { height: ${n(11)}; } .w-tile span { font-size: ${n(1.65)}; padding-inline: ${n(.7)}; max-width: 100%; } .w-tile .w-long { font-size: ${n(1.35)}; padding-inline: ${n(.5)}; } .w-big { width: ${n(22)}; height: ${n(23)}; } .w-prizes .w-big { width: ${n(15)}; height: ${n(16)}; } .w-pad { gap: ${n(.6)}; } .w-num { width: ${n(5.4)}; } .w-top .w-btn:not(.w-small) { font-size: ${n(1.7)}; padding: 0 ${n(.9)}; } .w-top h2 { font-size: ${n(2.3)}; padding-inline: ${n(1.3)}; } }
@media (orientation: landscape) { .w-prizebtn { left: auto; translate: none; bottom: auto; top: calc(${n(1.2)} + env(safe-area-inset-top)); right: calc(${n(2.4)} + max(46px, ${n(4.6)}) + env(safe-area-inset-right)); min-height: max(46px, ${n(4.6)}); } .w-list { padding-bottom: calc(${n(2)} + env(safe-area-inset-bottom)); } .w-card, .w-sure, .w-prizes { flex-direction: row; justify-content: center; gap: ${n(4)}; } .w-body:is(.w-card, .w-sure, .w-prizes) > * { margin-block: auto; } .w-card .w-big { width: ${n(24)}; height: ${n(25)}; } }`,document.head)}var Af={};CA(Af,{blend:()=>G1,debug:()=>Y1,fx:()=>rn,hush:()=>Nh,isMuted:()=>W1,mute:()=>V1,nap:()=>Fh,setMusic:()=>Ps,sound:()=>H1,start:()=>Cs,word:()=>z1});var le,va,Rs,oA,uf,df=!1,ff=null,af=null,Pi={ph:{},w:{}},cf=[],k1=n=>{let t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e.buffer},of=n=>new Promise((t,e)=>le.decodeAudioData(k1(n),t,e));function aA(n,t){let e=n.getChannelData(0),i=n.sampleRate,s=Math.max(1,i*.005|0),r=0;for(let f=0;f<e.length;f++)r=Math.max(r,Math.abs(e[f]));let a=f=>{let m=0;for(let x=f;x<f+s&&x<e.length;x++)m=Math.max(m,Math.abs(e[x]));return m>r*(t?.03:.012)},o=0,l=e.length-s;for(;o<l&&!a(o);)o+=s;for(;l>o&&!a(l);)l-=s;o=Math.max(0,o-i*.01|0),l=Math.min(e.length,l+i*.03|0);let c=le.createBuffer(1,Math.max(1,l-o),i),h=c.getChannelData(0),u=r?Math.min(.85/r,t?5:1.5):1,d=i*.006;for(let f=0;f<h.length;f++)h[f]=e[o+f]*u*Math.min(1,f/d,(h.length-1-f)/(d*3));return c}function Cs(n){if(af)return le.state!=="running"&&!hf&&le.resume(),af;le=new(window.AudioContext||window.webkitAudioContext),le.resume();let t=(s,r)=>{let a=le.createGain();return a.gain.value=s,a.connect(r),a};va=t(df?0:1,le.destination),Rs=t(1e-4,va),oA=t(.88,va),uf=t(.5,va);let e=window.FT_SOUNDS,i=[];for(let s in e.ph)i.push(of(e.ph[s]).then(r=>{Pi.ph[s]=aA(r,e.own.ph.includes(s))}));for(let s in e.w)i.push(of(e.w[s]).then(r=>{Pi.w[s]=e.own.w.includes(s)?aA(r,!0):r}));return n||of(e.music.d).then(s=>{Pi.music=s;let r=ff=le.createBufferSource();r.buffer=s,r.loop=!0,r.loopStart=e.music.start,r.loopEnd=e.music.start+e.music.len,r.connect(Rs),r.start(0,r.loopStart),Rs.gain.setTargetAtTime(lA?Bh:0,le.currentTime,.8)}).catch(()=>{}),document.addEventListener("visibilitychange",()=>{document.hidden||hf?le.suspend():le.resume()}),af=Promise.all(i)}var Bh=.34,lA=!0;function Ps(n,t=.15){lA=n,ff&&(Rs.gain.cancelScheduledValues(le.currentTime),Rs.gain.setTargetAtTime(n?Bh:0,le.currentTime,t))}function pf(n){if(!ff)return;let t=le.currentTime,e=Rs.gain;e.cancelScheduledValues(t),e.setTargetAtTime(Bh*.16,t,.05),e.setTargetAtTime(Bh,t+n+.35,.5)}function Nh(){if(!le)return;let n=le.currentTime;cf.forEach(({s:t,g:e})=>{try{e.gain.setTargetAtTime(0,n,.006),t.stop(n+.04)}catch{}}),cf=[]}function mf(n,t=0){if(!n)return 0;let e=le.createBufferSource(),i=le.createGain();return e.buffer=n,e.connect(i),i.connect(oA),e.start(le.currentTime+t),cf.push({s:e,g:i}),n.duration}function H1(n){if(!le)return 0;Nh();let t=mf(Pi.ph[n]);return pf(t),t}function z1(n){if(!le)return 0;Nh();let t=mf(Pi.w[n],.05);return pf(t),t}function G1(n){if(!le)return{steps:[],total:0};Nh();let t=[],e=.05;for(let i of[.28,.02]){for(let[s,r]of[...n].entries()){let a=mf(Pi.ph[r],e);t.push({i:s,at:e,len:a}),e+=a+i}e+=.35}return pf(e),{steps:t,total:e}}function V1(n){df=n,va&&va.gain.setTargetAtTime(n?0:1,le.currentTime,.03)}var W1=()=>df;function fi(n,t,e,i,{type:s="sine",to:r=n,mod:a=0}={}){let o=le.currentTime+t,l=le.createOscillator(),c=le.createGain();l.type=s,l.frequency.setValueAtTime(n,o),l.frequency.exponentialRampToValueAtTime(r,o+e),c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(i,o+.008),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c),c.connect(uf),l.start(o),l.stop(o+e+.02),a&&fi(n*2.76,t,e*.35,i*.3)}var Dh;function lf(n,t,e,i,s){if(!Dh){Dh=le.createBuffer(1,le.sampleRate,le.sampleRate);let c=Dh.getChannelData(0);for(let h=0;h<c.length;h++)c[h]=Math.random()*2-1}let r=le.currentTime+n,a=le.createBufferSource(),o=le.createBiquadFilter(),l=le.createGain();a.buffer=Dh,a.loop=!0,o.type="bandpass",o.Q.value=.8,o.frequency.setValueAtTime(i,r),o.frequency.exponentialRampToValueAtTime(s,r+t),l.gain.setValueAtTime(e,r),l.gain.exponentialRampToValueAtTime(1e-4,r+t),a.connect(o),o.connect(l),l.connect(uf),a.start(r),a.stop(r+t)}var X1={tap:()=>fi(392,0,.14,.4,{mod:1}),splash:()=>{lf(0,.35,.45,1800,500),fi(420,.02,.12,.2,{to:900}),fi(520,.13,.1,.14,{to:1150})},small:()=>{lf(0,.16,.2,1500,800),fi(600,0,.08,.14,{to:1100})},in:()=>{lf(0,.25,.3,900,400),[294,370].forEach((n,t)=>fi(n,.1+t*.08,.25,.4,{mod:1}))},yes:()=>[587,740,880,1175].forEach((n,t)=>fi(n,t*.09,.4,.34,{mod:1})),no:()=>{fi(294,0,.2,.3,{mod:1}),fi(247,.15,.28,.3,{mod:1})},star:()=>[880,1175,1480].forEach((n,t)=>fi(n,t*.06,.4,.26,{mod:1})),win:()=>[[294,0],[370,.14],[440,.28],[587,.42],[440,.62],[587,.76],[740,.76],[880,.76]].forEach(([n,t])=>fi(n,t,.6,.32,{mod:1}))};function rn(n){le&&le.state==="running"&&X1[n]()}var Y1=()=>({state:le&&le.state,ph:Object.fromEntries(Object.entries(Pi.ph).map(([n,t])=>[n,+t.duration.toFixed(2)])),w:Object.keys(Pi.w).length,music:Pi.music&&Pi.music.duration,musicGain:Rs&&Rs.gain.value}),hf=!1;function Fh(n){hf=n,le&&(n?le.suspend():le.resume())}var Fe=n=>document.querySelector(n),fA=location.search.includes("test"),Bs=Fe("#view"),Ii=new ia({canvas:Bs,antialias:!0,powerPreference:"high-performance"});Ii.shadowMap.enabled=!0;Ii.shadowMap.type=Xi;var Is=new Xs,an=new Mn(32,1,.1,400),qo=Math.tan(16*Math.PI/180),Uh=Math.min(window.devicePixelRatio||1,1.75),es=0,_e=0,Wn=0,ba=0,Qo=14,yf=3,Ce=null,He=0,mr,Oh=0,gf=0,xf=0,pA=(n,t)=>{try{return JSON.parse(localStorage.getItem("all-games-"+n))??t}catch{return t}},mA=(n,t)=>{try{localStorage.setItem("all-games-"+n,JSON.stringify(t))}catch{}},Jo=[...new Set(qi.flatMap(n=>n.subjects))],Ls=pA("hidden",[]).filter?.(n=>Jo.includes(n))||[];Ls.length>=Jo.length&&(Ls=[]);var vn=qi.filter(n=>n.subjects.some(t=>!Ls.includes(t))),Ds=pA("music",!0)!==!1,re=null,Ma=()=>vn.length-1;_e=Wn=0;Ps(Ds);var Li=Fe("#ui");Li.classList.add("intro");Li.innerHTML=`<div class="hand bye">${gn.hand}</div>
<div class="corner l"><button class="small subj" aria-label="Subjects"><i>${gn.list}</i><span>Subjects</span></button></div><div class="corner r"><button class="small install" hidden aria-label="Install"><i>${gn.install}</i><span>Install</span></button><button class="small screen"><i></i></button><button class="small tune" aria-label="Music"><i></i></button></div>
<button class="top" aria-label="First screen"></button>
<div class="hello"><button class="me" aria-label="Who is playing?"></button><div class="row"><button class="go start"><i>${gn.play}</i>Start</button><button class="notme">Not me</button></div></div>
<div class="foot"><div class="dots"></div><div class="row"><button class="arrow left" aria-label="Back one"><i>${gn.next}</i></button><button class="go"><i>${gn.play}</i>Play</button><button class="arrow right" aria-label="Next one"><i>${gn.next}</i></button></div></div>`;var Sa=0,Z1=8,AA=Fe(".hand"),gr=()=>{Sa=0,AA.classList.add("bye")},gA=()=>{Fe(".tune i").innerHTML=gn[Ds?"music":"nomusic"]};function _f(){Fe(".dots").innerHTML=vn.length>1?vn.map((n,t)=>`<b class="${t===_e?"on":""}"></b>`).join(""):"",Fe(".left").classList.toggle("none",_e===0),Fe(".right").classList.toggle("none",_e===Ma()),Fe(".foot .go").setAttribute("aria-label","Play "+vn[_e].name),vn.length<2&&gr()}function Ns(n){He||re||Xn||(n=In(n,0,Ma()),n!==_e&&(_e=n,rn("small"),gr()),_f())}var ya="",xn=1,pi=0,bf=.7,$n=null,xA=1.55,Ef=Fe(".start"),kh=Fe(".hello");function vA(){let n=di();kh.classList.toggle("known",!!n),Fe(".me").innerHTML=n?`${Xo(n)}<p>Hi, ${n.name}!</p>`:"",Tf()}function Tf(){let n=Fe(".me p");bf=In((kh.getBoundingClientRect().top+Math.min(0,n?n.offsetTop:0))/innerHeight,.2,.9)}sA({sound:n=>{Cs(),rn(n==="yes"?"yes":n==="no"?"small":"tap")},changed:vA,prizes:qi.map(n=>({name:n.name,web:n.web,icon:window.PICTURES[n.id].icon}))});vA();Km(Li);function Rf(){pi||!xn||(Cs(),$m(q1))}function q1(){pi||!xn||(pi=1,rn("yes"),kh.classList.add("gone"),Ef.disabled=!0,ti.userData.hop=0)}function J1(){pi=0,Sa=0,xn?(kh.classList.remove("gone"),Ef.disabled=!1):(Xn=!1,Li.classList.remove("intro"))}function Q1(){pi||xn||He||re||Xn||Ce||(Cs(),rn("tap"),gr(),Xn=!0,pi=-1,Li.classList.add("intro"),Tf())}async function Hh(){if(!(He||re||Xn)){if(ya=Td(vn[_e]),!ya&&(Xn=!0,ya=await Po(vn[_e]),Xn=!1,!ya))return j1();He=.001,gr(),rn("in"),Ps(!1,.3),Li.classList.add("off"),ti.userData.hop=.8}}function j1(){rn("small"),re=document.createElement("div"),re.className="board",re.innerHTML=`<div class="plank" role="alertdialog" aria-label="This game is not here yet"><h2>${vn[_e].name}</h2><p>This game is not here yet.</p><button class="go ok"><i>${gn.ok}</i>OK</button></div>`,Li.append(re);let n=()=>{re&&(rn("tap"),re.remove(),re=null)};re.querySelector(".ok").addEventListener("click",n),re.addEventListener("click",t=>{t.target===re&&n()})}var xr=(n,t)=>Fe(n).addEventListener("click",()=>{Cs(),t()});xr(".left",()=>Ns(_e-1));xr(".right",()=>Ns(_e+1));xr(".top",Q1);for(let n of[".notme",".me"])xr(n,()=>{pi||!xn||(rn("tap"),Lh())});xr(".foot .go",Hh);Ef.addEventListener("click",Rf);xr(".tune",()=>{Ds=!Ds,mA("music",Ds),Ps(Ds),gA()});xr(".subj",()=>{!He&&!Xn&&yA()});gA();xm(Fe(".screen"));function yA(){if(re)return;rn("tap"),gr();let n=new Set(Jo.filter(i=>!Ls.includes(i)));re=document.createElement("div"),re.className="board",re.innerHTML=`<div class="plank" role="dialog" aria-label="Subjects"><h2>Subjects</h2><div class="cards">${Jo.map(i=>`<button class="card" data-n="${i}" style="--c:#${new Nt(Co[i]??7316804).getHexString()}"><i class="tick">${gn.ok}</i><b>${i}</b><small>${(s=>s+(s>1?" games":" game"))(qi.filter(s=>s.subjects.includes(i)).length)}</small></button>`).join("")}</div><button class="go ok"><i>${gn.ok}</i>OK</button></div>`,Li.append(re);let t=()=>re.querySelectorAll(".card").forEach(i=>{i.classList.toggle("on",n.has(i.dataset.n)),i.setAttribute("aria-pressed",n.has(i.dataset.n))});t(),re.querySelectorAll(".card").forEach(i=>i.addEventListener("click",()=>{let s=i.dataset.n;if(n.has(s)&&n.size===1)return i.classList.remove("shake"),i.offsetWidth,i.classList.add("shake"),rn("small");n.has(s)?n.delete(s):n.add(s),rn("tap"),t()}));let e=()=>{if(!re)return;re.remove(),re=null;let i=Jo.filter(s=>!n.has(s));i.join()!==Ls.join()?(Ls=i,mA("hidden",Ls),rn("yes"),tS()):rn("tap")};re.querySelector(".ok").addEventListener("click",e),re.addEventListener("click",i=>{i.target===re&&e()})}var cA=()=>!!re&&re.classList.contains("bye-bye");function K1(){rn("small"),gr(),re=document.createElement("div"),re.className="board bye-bye";let n=re;n.innerHTML=`<div class="plank" role="alertdialog" aria-label="Stop playing?"><h2>Stop playing?</h2><p hidden></p><div class="row"><button class="out" data-leave><i>${gn.leave}</i>Leave</button><button class="go stay"><i>${gn.play}</i>Play</button></div></div>`,Li.append(n);let t=()=>{re===n&&(rn("tap"),n.remove(),re=null)};n.querySelector(".stay").addEventListener("click",t),n.addEventListener("click",e=>{e.target===n&&t()}),n.querySelector(".out").addEventListener("click",()=>{rn("tap"),bA(n)})}function bA(n){if(window.hubBack){location.href="leave";return}Ps(!1,.3),window.close(),history.back(),setTimeout(()=>{if(re!==n)return;let t=n.querySelector("p");t.textContent=ch?"Press Back one more time.":"You can close this page now.",t.hidden=!1,n.querySelector(".out").hidden=!0,n.querySelector(".stay").addEventListener("click",()=>Ps(Ds))},600)}cm({first:cA,back(){let n=document.querySelector(".who-is [data-back]");if(n)return n.click();if(Bd())return jo&&!Ar?Mm():void 0;if(cA())return window.hubBack&&bA(re);if(re)return re.querySelector(".ok").click();!He&&!pi&&K1()}});var Xn=!0,$1=n=>new Promise(t=>setTimeout(t,n));async function tS(){Xn=!0,Ce=null,Fe("#fade").classList.add("on"),await $1(fA?0:320);let n=vn[_e].id;Ea.stop(),vn=qi.filter(i=>i.subjects.some(s=>!Ls.includes(s)));let t=mr,e=await Hd(Is,vn);t.gone(),mr=e,_e=Wn=Math.max(0,vn.findIndex(i=>i.id===n)),ba=0,ti.position.x=_e*We+1.68,_f(),_a(),Xn=!1,Fe("#fade").classList.remove("on")}var Ea=(()=>{let n=document.createElement("video");n.muted=n.loop=n.playsInline=!0,n.setAttribute("playsinline",""),n.setAttribute("muted",""),n.disablePictureInPicture=!0;let t={},e=null,i=null,s=null,r=0,a=!1,o=0,l=h=>t[h]??(t[h]=URL.createObjectURL(new Blob([Uint8Array.from(atob(window.FILMS[h]),u=>u.charCodeAt(0))],{type:"video/webm"})));n.addEventListener("timeupdate",()=>{n.currentTime>0&&(a=!0)});let c=()=>{s&&(s.mov.visible=!1),s=null,i=null,r=0,a=!1,n.pause()};return{v:n,stop:c,get id(){return i},get showing(){return r},tick(h){let u=window.FILMS&&mr.wins[_e],d=s&&s===u&&Math.abs(_e-Wn)<.6;if(s&&(r=In(r+(d&&a?h:-h)/.3),s.mov.material.opacity=r,s.mov.visible=r>0,s!==u&&r===0&&c()),!s&&u&&!Ce&&Math.abs(_e-Wn)<.08&&!He&&!xn&&window.FILMS[u.id]){s=u,i=u.id,a=!1;let f=++o;n.src=l(i),e&&e.dispose(),e=new Qa(n),e.colorSpace=Ue,s.mov.material.map=e,s.mov.material.needsUpdate=!0,n.play().catch(()=>{f===o&&(a=!1)})}}}})();document.addEventListener("visibilitychange",()=>{!document.hidden&&Ar&&Ea.id&&Ea.v.play().catch(()=>{})});addEventListener("keydown",n=>{n.repeat||nf()||(n.key==="ArrowLeft"?Ns(_e-1):n.key==="ArrowRight"?Ns(_e+1):n.key==="Escape"&&re?re.querySelector(".ok, .stay").click():n.key==="Enter"&&!re&&n.target.tagName!=="BUTTON"&&(xn?Rf():Hh()))});for(let n of["pointerdown","pointermove","keydown","wheel"])addEventListener(n,gr,{capture:!0,passive:!0});var hA=0;addEventListener("wheel",n=>{let t=Math.abs(n.deltaX)>Math.abs(n.deltaY)?n.deltaX:n.deltaY;Math.abs(t)<8||performance.now()-hA<420||(hA=performance.now(),Ns(_e+Math.sign(t)))},{passive:!0});var eS=()=>2*Qo*qo*an.aspect/innerWidth/We;Bs.addEventListener("pointerdown",n=>{if(!(Ce||He||re||Xn)){Cs(),Ce={id:n.pointerId,x:n.clientX,y:n.clientY,from:Wn,t:performance.now(),far:0,v:0,px:n.clientX,pt:performance.now()};try{Bs.setPointerCapture(n.pointerId)}catch{}Bs.classList.add("drag")}});Bs.addEventListener("pointermove",n=>{if(!Ce||n.pointerId!==Ce.id)return;let t=performance.now(),e=n.clientX-Ce.x;if(Ce.far=Math.max(Ce.far,Math.hypot(e,n.clientY-Ce.y)),t>Ce.pt&&(Ce.v=Ei(Ce.v,(n.clientX-Ce.px)/(t-Ce.pt),.5),Ce.px=n.clientX,Ce.pt=t),Ce.far>8){let i=Ce.from-e*eS();i<0&&(i*=.3),i>Ma()&&(i=Ma()+(i-Ma())*.3),Wn=i,ba=0}});var MA=n=>{if(!Ce||n.pointerId!==Ce.id)return;let t=Ce;if(Ce=null,Bs.classList.remove("drag"),He)return;if(t.far>8){let c=n.clientX-t.x,h=performance.now()-t.pt<90&&Math.abs(t.v)>.25,u=Math.round(t.from),d=Math.round(Wn);return d===u&&(h||Math.abs(c)>innerWidth*.14)&&(d=u-Math.sign(h?t.v:c)),Ns(d)}if(n.type==="pointercancel")return;let e=new mo;e.setFromCamera(new at(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),an);let i=e.ray.origin,s=e.ray.direction,r=(.2-i.z)/s.z,a=i.x+s.x*r,o=i.y+s.y*r,l=Math.round(a/We);l<0||l>Ma()||Math.abs(a-l*We)>Ae.w/2+.3||o<.4||o>7||(l===_e?Hh():Ns(l))};Bs.addEventListener("pointerup",MA);Bs.addEventListener("pointercancel",MA);var Mf=8,wa=0,uA={up:7,tilt:.2},dA="",Sf=1;function nS(n){if(!$n)return;let t=$n.userData.k,e=9,i=2*e*qo,s=i*an.aspect,r=an.aspect<1?wa:.03,a=Math.min(s*(an.aspect<1?.92:.7),i*.6/t,i*(bf-r-.03)/t),o=Math.min(i*xA/Mf/t,s*.6),l=Ei(o,a,n),c=He*i*.5;if($n.scale.setScalar(l/5*Sf),!xn&&!He){let h=innerHeight/i,u=`${l*h|0}px,${l*t*h|0}px,${wa*innerHeight|0}px`;if(u!==dA){dA=u;let[d,f,m]=u.split(",");Object.assign(Fe(".top").style,{width:d,height:f,top:m})}}$n.position.set(0,Ei(i*(.5-wa)-l*t,i*(.5-(r+bf)/2)-l*t/2,n)+c+Math.sin(es*1.1)*.05*n,-e).applyMatrix4(an.matrixWorld),$n.quaternion.copy(an.quaternion),$n.rotateY(Math.sin(es*.9)*.14),$n.rotateX(Math.sin(es*.7)*.03),$n.visible=He<.7}function _a(){if(!Ar&&Bd())return;let n=innerWidth,t=innerHeight;Ii.setPixelRatio(Uh),Ii.setSize(n,t,!1),an.aspect=n/t,an.updateProjectionMatrix();let e=Fe(".foot").getBoundingClientRect(),i=In(e.top/t,.5,1);Tf(),wa=an.aspect<1?Fe(".corner.r").getBoundingClientRect().bottom/t+.008:.012;let s=7+xA,r=s/(i-wa)/(2*qo),a=4.95/(2*qo*an.aspect);Qo=Math.max(r,a)+.6,Mf=2*(Qo-.6)*qo,yf=s/2-Mf*(.5-(wa+i)/2)}var ti=Fm();ti.scale.multiplyScalar(.62);Is.add(ti);var vf={v:.3};function wf(n){if(es+=n,Sa=re||Xn||He||Ce||vn.length<2?0:Sa+n,Sa>Z1&&AA.classList.remove("bye"),!Ce)for(let u=0;u<2;u++)ba+=((_e-Wn)*70-ba*14.5)*n/2,Wn+=ba*n/2;let t=Wn*We,e=Qo,i=yf,s=t;Sf=Ei(Sf,!xn&&Fe(".top").matches(":hover, :active, :focus-visible")?1.08:1,Math.min(1,n*12)),pi&&(xn=In(xn-pi*n/1.8),xn===(pi>0?0:1)&&J1());let r=xn*xn*(3-2*xn);if(He){He=Math.min(1,He+n/.85);let c=He*He*(3-2*He);e=Ei(Qo,.55,c),i=Ei(yf,Ae.y,Math.min(1,c*1.25)),s=Ei(t,_e*We,Math.min(1,c*2)),He>.6&&Fe("#fade").classList.add("on"),He===1&&!jo&&iS()}an.position.set(s,i+r*uA.up,e),an.rotation.set(r*uA.tilt,0,0),an.updateMatrixWorld(),nS(r);let a=_e*We+1.68,o=a-ti.position.x,l=Math.abs(o)>.08;l&&(ti.position.x+=Math.sign(o)*Math.min(Math.abs(o),n*(5+Math.abs(o)*2.2))),ti.userData.run=l,vf.v=Ei(vf.v,l?Math.sign(o)*1.45:-.35,Math.min(1,n*12)),ti.rotation.y=vf.v,ti.position.z=2.1,ti.userData.tick(es,n),mr.wins.forEach((c,h)=>{let u=h-Wn;c.logo.rotation.y=In(u*.42,-.5,.5)+Math.sin(es*.9+h)*.13,c.logo.rotation.x=-.04+Math.sin(es*.7+h)*.02,c.glow.material.opacity=In(1-Math.abs(u)*2)*(.55+.35*Math.sin(es*3))}),mr.tick(es,n,an),Ea.tick(n)}var jo=!1,Ar=!0;async function iS(){jo=!0,await vm(vn[_e],ya,{shown(){Ar=!1,Ea.stop(),Ii.setSize(1,1,!1),Fh(!0),Fe("#fade").classList.remove("on")},home(){Fe("#fade").classList.add("on"),setTimeout(sS,300)}})}function sS(){ym(),He=0,jo=!1,Ce=null,ba=0,Sa=0,Li.classList.remove("off"),jm(),Fh(!1),Ps(Ds),_a(),Ar||(Ar=!0,Oh=performance.now(),requestAnimationFrame(Cf)),setTimeout(()=>Fe("#fade").classList.remove("on"),120)}function Cf(n){if(!Ar)return;if(requestAnimationFrame(Cf),nf()){Oh=n;return}let t=(n-Oh)/1e3||0;Oh=n,wf(Math.min(t,.05)),Ii.render(Is,an),t<.5&&++xf>60&&(gf+=t>.03?1:0,xf>150&&(gf>45&&(Uh>.8?(Uh=Math.max(.75,Uh-.35),_a()):mr.sun.castShadow=!1),xf=60,gf=0))}document.fonts.load("700 40px Readable").catch(()=>{}).then(()=>Hd(Is,vn)).then(async n=>{mr=n,$n=await Nm(),$n&&($n.userData.k=window.PICTURES.menu.k,Is.add($n)),Cs(),qi.forEach(Po),_f(),_a(),ti.position.x=_e*We+1.68,addEventListener("resize",_a),wf(.016),Ii.render(Is,an),requestAnimationFrame(Cf),fA&&(window.__ft={begin:Rf,get intro(){return xn},address:Td,get target(){return ya},film:Ea,A:Af,subjects:yA,get list(){return vn.map(t=>t.id).join()},get busy(){return Xn},get scene(){return Is},mem:()=>Ii.info.memory,go:Ns,open:Hh,resize:_a,step:t=>{for(let e=0;e<t;e+=.03)wf(.03);Ii.render(Is,an)},info:()=>Ii.info.render,get at(){return _e},get pos(){return Wn},set pos(t){Wn=t},get opening(){return He},get leaving(){return jo}})});"serviceWorker"in navigator&&location.protocol.startsWith("http")&&navigator.serviceWorker.register("sw.js").catch(()=>{});})();
