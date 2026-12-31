var Bg=0,mu=1,zg=2;var qs=1,Hg=2,Nn=3,Lr=0,vi=1,gt=2,Cr=0,zn=1,gu=2,vu=3,xu=4,th=5;var Xr=100,kg=101,Gg=102,Vg=103,Wg=104,Xg=200,ih=201,jg=202,qg=203,Cd=204,co=205,Yg=206,Zg=207,$g=208,Kg=209,Jg=210,Qg=211,e0=212,t0=213,i0=214,cc=0,hc=1,uc=2,Vn=3,dc=4,pc=5,fc=6,mc=7,Pd=0,r0=1,a0=2,dr=0,Ld=1,Id=2,Dd=3,ho=4,Fd=5,Od=6,Nd=7;var Ud=300,fa=301,Ja=302,Hn=303,Tl=304,uo=306,Ii=1e3,Li=1001,Wn=1002,li=1003,n0=1004;var vs=1005;var Lt=1006,Al=1007;var Qt=1008;var Xi=1009,Bd=1010,zd=1011,Xn=1012,rh=1013,pr=1014,Ji=1015,Bt=1016,ah=1017,nh=1018,jn=1020,Hd=35902,po=35899,kd=1021,fo=1022,ci=1023,Ir=1026,da=1027,jr=1028,sh=1029,ji=1030,oh=1031;var lh=1033,Ys=33776,Zs=33777,$s=33778,Ks=33779,gc=35840,vc=35841,xc=35842,_c=35843,yc=36196,Sc=37492,Mc=37496,bc=37488,wc=37489,io=37490,Ec=37491,Tc=37808,Ac=37809,Rc=37810,Cc=37811,Pc=37812,Lc=37813,Ic=37814,Dc=37815,Fc=37816,Oc=37817,Nc=37818,Uc=37819,Bc=37820,zc=37821,Hc=36492,kc=36494,Gc=36495,Vc=36283,Wc=36284,ro=36285,Xc=36286;var ao=2300,jc=2301,Rl=2302,_u=2303,yu=2400,Su=2401,Mu=2402;var s0=3200;var qc=0,o0=1,ai="",jt="srgb",Qa="srgb-linear",no="linear",Et="srgb";var Cl=7680;var l0=519,c0=512,h0=513,u0=514,ch=515,d0=516,p0=517,hh=518,f0=519,m0=35044;var bu="300 es",Qi=2e3,so=2001;function g0(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function v0(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function qn(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function x0(){let t=qn("canvas");return t.style.display="block",t}var wu={},en=null;function Eu(...t){let e="THREE."+t.shift();en&&en("log",e,...t)}function Gd(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let i=t[1];i&&i.isStackTrace?t[0]+=" "+i.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function rt(...t){t=Gd(t);let e="THREE."+t.shift();if(en)en("warn",e,...t);else{let i=t[0];i&&i.isStackTrace}}function at(...t){t=Gd(t);let e="THREE."+t.shift();if(en)en("error",e,...t);else{let i=t[0];i&&i.isStackTrace}}function $a(...t){let e=t.join(" ");e in wu||(wu[e]=!0,rt(...t))}function _0(t,e,i){return new Promise(function(r,a){function n(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var y0={[cc]:hc,[uc]:fc,[dc]:mc,[Vn]:pc,[hc]:cc,[fc]:uc,[mc]:dc,[pc]:Vn},ga=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let a=r.indexOf(e);a!==-1&&r.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,t);t.target=null}}},mi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Js=Math.PI/180,Yc=180/Math.PI;function an(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(mi[t&255]+mi[t>>8&255]+mi[t>>16&255]+mi[t>>24&255]+"-"+mi[e&255]+mi[e>>8&255]+"-"+mi[e>>16&15|64]+mi[e>>24&255]+"-"+mi[i&63|128]+mi[i>>8&255]+"-"+mi[i>>16&255]+mi[i>>24&255]+mi[r&255]+mi[r>>8&255]+mi[r>>16&255]+mi[r>>24&255]).toLowerCase()}function mt(t,e,i){return Math.max(e,Math.min(i,t))}function S0(t,e){return(t%e+e)%e}function Pl(t,e,i){return(1-i)*t+i*e}function An(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:case Uint8ClampedArray:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Pi(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Vd=class{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let i=this.x,r=this.y,a=e.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=mt(this.x,e.x,i.x),this.y=mt(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=mt(this.x,e,i),this.y=mt(this.y,e,i),this}clampLength(e,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(mt(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(e)/i;return Math.acos(mt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-e.x,s=this.y-e.y;return this.x=n*r-s*a+e.x,this.y=n*a+s*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vd.prototype.isVector2=!0;var be=Vd,$t=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,a,n,s){let o=i[r+0],l=i[r+1],c=i[r+2],h=i[r+3],d=a[n+0],u=a[n+1],p=a[n+2],g=a[n+3];if(h!==g||o!==d||l!==u||c!==p){let v=o*d+l*u+c*p+h*g;v<0&&(d=-d,u=-u,p=-p,g=-g,v=-v);let f=1-s;if(v<.9995){let m=Math.acos(v),y=Math.sin(m);f=Math.sin(f*m)/y,s=Math.sin(s*m)/y,o=o*f+d*s,l=l*f+u*s,c=c*f+p*s,h=h*f+g*s}else{o=o*f+d*s,l=l*f+u*s,c=c*f+p*s,h=h*f+g*s;let m=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=m,l*=m,c*=m,h*=m}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],c=i[r+3],h=a[n],d=a[n+1],u=a[n+2],p=a[n+3];return t[e]=s*p+c*h+o*u-l*d,t[e+1]=o*p+c*d+l*h-s*u,t[e+2]=l*p+c*u+s*d-o*h,t[e+3]=c*p-s*h-o*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,a=t._z,n=t._order,s=Math.cos,o=Math.sin,l=s(i/2),c=s(r/2),h=s(a/2),d=o(i/2),u=o(r/2),p=o(a/2);switch(n){case"XYZ":this._x=d*c*h+l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h-d*u*p;break;case"YXZ":this._x=d*c*h+l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h+d*u*p;break;case"ZXY":this._x=d*c*h-l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h-d*u*p;break;case"ZYX":this._x=d*c*h-l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h+d*u*p;break;case"YZX":this._x=d*c*h+l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h-d*u*p;break;case"XZY":this._x=d*c*h-l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h+d*u*p;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],a=e[8],n=e[1],s=e[5],o=e[9],l=e[2],c=e[6],h=e[10],d=i+s+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(c-o)*u,this._y=(a-l)*u,this._z=(n-r)*u}else if(i>s&&i>h){let u=2*Math.sqrt(1+i-s-h);this._w=(c-o)/u,this._x=.25*u,this._y=(r+n)/u,this._z=(a+l)/u}else if(s>h){let u=2*Math.sqrt(1+s-i-h);this._w=(a-l)/u,this._x=(r+n)/u,this._y=.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-i-s);this._w=(n-r)/u,this._x=(a+l)/u,this._y=(o+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(mt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,a=t._z,n=t._w,s=e._x,o=e._y,l=e._z,c=e._w;return this._x=i*c+n*s+r*l-a*o,this._y=r*c+n*o+a*s-i*l,this._z=a*c+n*l+i*o-r*s,this._w=n*c-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,a=t._z,n=t._w,s=this.dot(t);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let o=1-e;if(s<.9995){let l=Math.acos(s),c=Math.sin(l);o=Math.sin(o*l)/c,e=Math.sin(e*l)/c,this._x=this._x*o+i*e,this._y=this._y*o+r*e,this._z=this._z*o+a*e,this._w=this._w*o+n*e,this._onChangeCallback()}else this._x=this._x*o+i*e,this._y=this._y*o+r*e,this._z=this._z*o+a*e,this._w=this._w*o+n*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wd=class{constructor(e=0,i=0,r=0){this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Tu.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Tu.setFromAxisAngle(e,i))}applyMatrix3(e){let i=this.x,r=this.y,a=this.z,n=e.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let i=this.x,r=this.y,a=this.z,n=e.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(e){let i=this.x,r=this.y,a=this.z,n=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*a-o*r),h=2*(o*i-n*a),d=2*(n*r-s*i);return this.x=i+l*c+s*d-o*h,this.y=r+l*h+o*c-n*d,this.z=a+l*d+n*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let i=this.x,r=this.y,a=this.z,n=e.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=mt(this.x,e.x,i.x),this.y=mt(this.y,e.y,i.y),this.z=mt(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=mt(this.x,e,i),this.y=mt(this.y,e,i),this.z=mt(this.z,e,i),this}clampLength(e,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(mt(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){let r=e.x,a=e.y,n=e.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(e){let i=e.lengthSq();if(i===0)return this.set(0,0,0);let r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Ll.copy(this).projectOnVector(e),this.sub(Ll)}reflect(e){return this.sub(Ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(e)/i;return Math.acos(mt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let i=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return i*i+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){let a=Math.sin(i)*e;return this.x=a*Math.sin(r),this.y=Math.cos(i)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){let i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){let i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wd.prototype.isVector3=!0;var F=Wd,Ll=new F,Tu=new $t,Xd=class{constructor(e,i,r,a,n,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,a,n,s,o,l,c)}set(e,i,r,a,n,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=a,h[2]=o,h[3]=i,h[4]=n,h[5]=l,h[6]=r,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){let r=e.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],c=r[1],h=r[4],d=r[7],u=r[2],p=r[5],g=r[8],v=a[0],f=a[3],m=a[6],y=a[1],M=a[4],_=a[7],b=a[2],w=a[5],C=a[8];return n[0]=s*v+o*y+l*b,n[3]=s*f+o*M+l*w,n[6]=s*m+o*_+l*C,n[1]=c*v+h*y+d*b,n[4]=c*f+h*M+d*w,n[7]=c*m+h*_+d*C,n[2]=u*v+p*y+g*b,n[5]=u*f+p*M+g*w,n[8]=u*m+p*_+g*C,this}multiplyScalar(e){let i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){let e=this.elements,i=e[0],r=e[1],a=e[2],n=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return i*s*h-i*o*c-r*n*h+r*o*l+a*n*c-a*s*l}invert(){let e=this.elements,i=e[0],r=e[1],a=e[2],n=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*s-o*c,u=o*l-h*n,p=c*n-s*l,g=i*d+r*u+a*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(a*c-h*r)*v,e[2]=(o*r-a*s)*v,e[3]=u*v,e[4]=(h*i-a*l)*v,e[5]=(a*n-o*i)*v,e[6]=p*v,e[7]=(r*l-c*i)*v,e[8]=(s*i-r*n)*v,this}transpose(){let e,i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,a,n,s,o){let l=Math.cos(n),c=Math.sin(n);return this.set(r*l,r*c,-r*(l*s+c*o)+s+e,-a*c,a*l,-a*(-c*s+l*o)+o+i,0,0,1),this}scale(e,i){return $a("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Il.makeScale(e,i)),this}rotate(e){return $a("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Il.makeRotation(-e)),this}translate(e,i){return $a("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Il.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){let i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){let i=this.elements,r=e.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){let r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Xd.prototype.isMatrix3=!0;var ut=Xd,Il=new ut,Au=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function M0(){let t={enabled:!0,workingColorSpace:Qa,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===Et&&(a.r=Pr(a.r),a.g=Pr(a.g),a.b=Pr(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Et&&(a.r=Ka(a.r),a.g=Ka(a.g),a.b=Ka(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ai?no:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[n].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,n){return $a("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(a,n)},toWorkingColorSpace:function(a,n){return $a("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(a,n)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return t.define({[Qa]:{primaries:e,whitePoint:r,transfer:no,toXYZ:Au,fromXYZ:Ru,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:r,transfer:Et,toXYZ:Au,fromXYZ:Ru,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),t}var yt=M0();function Pr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Ka(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Pa,b0=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Pa===void 0&&(Pa=qn("canvas")),Pa.width=t.width,Pa.height=t.height;let r=Pa.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Pa}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qn("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=Pr(a[n]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Pr(e[i]/255)*255):e[i]=Pr(e[i]);return{data:e,width:t.width,height:t.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},w0=0,uh=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=an(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(Dl(r[n].image)):a.push(Dl(r[n]))}else a=Dl(r);i.url=a}return e||(t.images[this.uuid]=i),i}};function Dl(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?b0.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var E0=0,Fl=new F,xi=class Qs extends ga{constructor(e=Qs.DEFAULT_IMAGE,i=Qs.DEFAULT_MAPPING,r=Li,a=Li,n=Lt,s=Qt,o=ci,l=Xi,c=Qs.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=an(),this.name="",this.source=new uh(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Fl).x}get height(){return this.source.getSize(Fl).y}get depth(){return this.source.getSize(Fl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let i in e){let r=e[i];if(r===void 0){rt(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){rt(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(e){let i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ud)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ii:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case Wn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ii:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case Wn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xi.DEFAULT_IMAGE=null;xi.DEFAULT_MAPPING=Ud;xi.DEFAULT_ANISOTROPY=1;var jd=class{constructor(e=0,i=0,r=0,a=1){this.x=e,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,a){return this.x=e,this.y=i,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let i=this.x,r=this.y,a=this.z,n=this.w,s=e.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,a,n,s=e.elements,o=s[0],l=s[4],c=s[8],h=s[1],d=s[5],u=s[9],p=s[2],g=s[6],v=s[10];if(Math.abs(l-h)<.01&&Math.abs(c-p)<.01&&Math.abs(u-g)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+p)<.1&&Math.abs(u+g)<.1&&Math.abs(o+d+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let m=(o+1)/2,y=(d+1)/2,M=(v+1)/2,_=(l+h)/4,b=(c+p)/4,w=(u+g)/4;return m>y&&m>M?m<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(m),a=_/r,n=b/r):y>M?y<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(y),r=_/a,n=w/a):M<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(M),r=b/n,a=w/n),this.set(r,a,n,i),this}let f=Math.sqrt((g-u)*(g-u)+(c-p)*(c-p)+(h-l)*(h-l));return Math.abs(f)<.001&&(f=1),this.x=(g-u)/f,this.y=(c-p)/f,this.z=(h-l)/f,this.w=Math.acos((o+d+v-1)/2),this}setFromMatrixPosition(e){let i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=mt(this.x,e.x,i.x),this.y=mt(this.y,e.y,i.y),this.z=mt(this.z,e.z,i.z),this.w=mt(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=mt(this.x,e,i),this.y=mt(this.y,e,i),this.z=mt(this.z,e,i),this.w=mt(this.w,e,i),this}clampLength(e,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(mt(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jd.prototype.isVector4=!0;var xt=jd,T0=class extends ga{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Lt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new xt(0,0,t,e),this.scissorTest=!1,this.viewport=new xt(0,0,t,e),this.textures=[];let r={width:t,height:e,depth:i.depth},a=new xi(r),n=i.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Lt,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new uh(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bt=class extends T0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},qd=class extends xi{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=li,this.minFilter=li,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jn=class extends xi{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=li,this.minFilter=li,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Yd=class Zd{constructor(e,i,r,a,n,s,o,l,c,h,d,u,p,g,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,a,n,s,o,l,c,h,d,u,p,g,v,f)}set(e,i,r,a,n,s,o,l,c,h,d,u,p,g,v,f){let m=this.elements;return m[0]=e,m[4]=i,m[8]=r,m[12]=a,m[1]=n,m[5]=s,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=g,m[11]=v,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zd().fromArray(this.elements)}copy(e){let i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){let i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){let i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let i=this.elements,r=e.elements,a=1/La.setFromMatrixColumn(e,0).length(),n=1/La.setFromMatrixColumn(e,1).length(),s=1/La.setFromMatrixColumn(e,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){let i=this.elements,r=e.x,a=e.y,n=e.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),c=Math.sin(a),h=Math.cos(n),d=Math.sin(n);if(e.order==="XYZ"){let u=s*h,p=s*d,g=o*h,v=o*d;i[0]=l*h,i[4]=-l*d,i[8]=c,i[1]=p+g*c,i[5]=u-v*c,i[9]=-o*l,i[2]=v-u*c,i[6]=g+p*c,i[10]=s*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,g=c*h,v=c*d;i[0]=u+v*o,i[4]=g*o-p,i[8]=s*c,i[1]=s*d,i[5]=s*h,i[9]=-o,i[2]=p*o-g,i[6]=v+u*o,i[10]=s*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,g=c*h,v=c*d;i[0]=u-v*o,i[4]=-s*d,i[8]=g+p*o,i[1]=p+g*o,i[5]=s*h,i[9]=v-u*o,i[2]=-s*c,i[6]=o,i[10]=s*l}else if(e.order==="ZYX"){let u=s*h,p=s*d,g=o*h,v=o*d;i[0]=l*h,i[4]=g*c-p,i[8]=u*c+v,i[1]=l*d,i[5]=v*c+u,i[9]=p*c-g,i[2]=-c,i[6]=o*l,i[10]=s*l}else if(e.order==="YZX"){let u=s*l,p=s*c,g=o*l,v=o*c;i[0]=l*h,i[4]=v-u*d,i[8]=g*d+p,i[1]=d,i[5]=s*h,i[9]=-o*h,i[2]=-c*h,i[6]=p*d+g,i[10]=u-v*d}else if(e.order==="XZY"){let u=s*l,p=s*c,g=o*l,v=o*c;i[0]=l*h,i[4]=-d,i[8]=c*h,i[1]=u*d+v,i[5]=s*h,i[9]=p*d-g,i[2]=g*d-p,i[6]=o*h,i[10]=v*d+u}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(A0,e,R0)}lookAt(e,i,r){let a=this.elements;return Ni.subVectors(e,i),Ni.lengthSq()===0&&(Ni.z=1),Ni.normalize(),Hr.crossVectors(r,Ni),Hr.lengthSq()===0&&(Math.abs(r.z)===1?Ni.x+=1e-4:Ni.z+=1e-4,Ni.normalize(),Hr.crossVectors(r,Ni)),Hr.normalize(),xs.crossVectors(Ni,Hr),a[0]=Hr.x,a[4]=xs.x,a[8]=Ni.x,a[1]=Hr.y,a[5]=xs.y,a[9]=Ni.y,a[2]=Hr.z,a[6]=xs.z,a[10]=Ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){let r=e.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],c=r[12],h=r[1],d=r[5],u=r[9],p=r[13],g=r[2],v=r[6],f=r[10],m=r[14],y=r[3],M=r[7],_=r[11],b=r[15],w=a[0],C=a[4],x=a[8],S=a[12],I=a[1],L=a[5],D=a[9],z=a[13],N=a[2],U=a[6],V=a[10],j=a[14],q=a[3],k=a[7],H=a[11],W=a[15];return n[0]=s*w+o*I+l*N+c*q,n[4]=s*C+o*L+l*U+c*k,n[8]=s*x+o*D+l*V+c*H,n[12]=s*S+o*z+l*j+c*W,n[1]=h*w+d*I+u*N+p*q,n[5]=h*C+d*L+u*U+p*k,n[9]=h*x+d*D+u*V+p*H,n[13]=h*S+d*z+u*j+p*W,n[2]=g*w+v*I+f*N+m*q,n[6]=g*C+v*L+f*U+m*k,n[10]=g*x+v*D+f*V+m*H,n[14]=g*S+v*z+f*j+m*W,n[3]=y*w+M*I+_*N+b*q,n[7]=y*C+M*L+_*U+b*k,n[11]=y*x+M*D+_*V+b*H,n[15]=y*S+M*z+_*j+b*W,this}multiplyScalar(e){let i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){let e=this.elements,i=e[0],r=e[4],a=e[8],n=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],v=e[7],f=e[11],m=e[15],y=l*p-c*u,M=o*p-c*d,_=o*u-l*d,b=s*p-c*h,w=s*u-l*h,C=s*d-o*h;return i*(v*y-f*M+m*_)-r*(g*y-f*b+m*w)+a*(g*M-v*b+m*C)-n*(g*_-v*w+f*C)}determinantAffine(){let e=this.elements,i=e[0],r=e[4],a=e[8],n=e[1],s=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return i*(s*h-o*c)-r*(n*h-o*l)+a*(n*c-s*l)}transpose(){let e=this.elements,i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=i,a[14]=r),this}invert(){let e=this.elements,i=e[0],r=e[1],a=e[2],n=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],v=e[13],f=e[14],m=e[15],y=i*o-r*s,M=i*l-a*s,_=i*c-n*s,b=r*l-a*o,w=r*c-n*o,C=a*c-n*l,x=h*v-d*g,S=h*f-u*g,I=h*m-p*g,L=d*f-u*v,D=d*m-p*v,z=u*m-p*f,N=y*z-M*D+_*L+b*I-w*S+C*x;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/N;return e[0]=(o*z-l*D+c*L)*U,e[1]=(a*D-r*z-n*L)*U,e[2]=(v*C-f*w+m*b)*U,e[3]=(u*w-d*C-p*b)*U,e[4]=(l*I-s*z-c*S)*U,e[5]=(i*z-a*I+n*S)*U,e[6]=(f*_-g*C-m*M)*U,e[7]=(h*C-u*_+p*M)*U,e[8]=(s*D-o*I+c*x)*U,e[9]=(r*I-i*D-n*x)*U,e[10]=(g*w-v*_+m*y)*U,e[11]=(d*_-h*w-p*y)*U,e[12]=(o*S-s*L-l*x)*U,e[13]=(i*L-r*S+a*x)*U,e[14]=(v*M-g*b-f*y)*U,e[15]=(h*b-d*M+u*y)*U,this}scale(e){let i=this.elements,r=e.x,a=e.y,n=e.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){let i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){let i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){let i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=e.x,o=e.y,l=e.z,c=n*s,h=n*o;return this.set(c*s+r,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+r,h*l-a*s,0,c*l-a*o,h*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,a,n,s){return this.set(1,r,n,0,e,1,s,0,i,a,1,0,0,0,0,1),this}compose(e,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,c=n+n,h=s+s,d=o+o,u=n*c,p=n*h,g=n*d,v=s*h,f=s*d,m=o*d,y=l*c,M=l*h,_=l*d,b=r.x,w=r.y,C=r.z;return a[0]=(1-(v+m))*b,a[1]=(p+_)*b,a[2]=(g-M)*b,a[3]=0,a[4]=(p-_)*w,a[5]=(1-(u+m))*w,a[6]=(f+y)*w,a[7]=0,a[8]=(g+M)*C,a[9]=(f-y)*C,a[10]=(1-(u+v))*C,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,i,r){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=La.set(a[0],a[1],a[2]).length(),o=La.set(a[4],a[5],a[6]).length(),l=La.set(a[8],a[9],a[10]).length();n<0&&(s=-s),Zi.copy(this);let c=1/s,h=1/o,d=1/l;return Zi.elements[0]*=c,Zi.elements[1]*=c,Zi.elements[2]*=c,Zi.elements[4]*=h,Zi.elements[5]*=h,Zi.elements[6]*=h,Zi.elements[8]*=d,Zi.elements[9]*=d,Zi.elements[10]*=d,i.setFromRotationMatrix(Zi),r.x=s,r.y=o,r.z=l,this}makePerspective(e,i,r,a,n,s,o=Qi,l=!1){let c=this.elements,h=2*n/(i-e),d=2*n/(r-a),u=(i+e)/(i-e),p=(r+a)/(r-a),g,v;if(l)g=n/(s-n),v=s*n/(s-n);else if(o===Qi)g=-(s+n)/(s-n),v=-2*s*n/(s-n);else if(o===so)g=-s/(s-n),v=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,i,r,a,n,s,o=Qi,l=!1){let c=this.elements,h=2/(i-e),d=2/(r-a),u=-(i+e)/(i-e),p=-(r+a)/(r-a),g,v;if(l)g=1/(s-n),v=s/(s-n);else if(o===Qi)g=-2/(s-n),v=-(s+n)/(s-n);else if(o===so)g=-1/(s-n),v=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let i=this.elements,r=e.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){let r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}};Yd.prototype.isMatrix4=!0;var Je=Yd,La=new F,Zi=new Je,A0=new F(0,0,0),R0=new F(1,1,1),Hr=new F,xs=new F,Ni=new F,Cu=new Je,Pu=new $t,Ei=class $d{constructor(e=0,i=0,r=0,a=$d.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,a=this._order){return this._x=e,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){let a=e.elements,n=a[0],s=a[4],o=a[8],l=a[1],c=a[5],h=a[9],d=a[2],u=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-mt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-h,p),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return Cu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cu,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";var dh=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},C0=0,Lu=new F,Ia=new $t,br=new Je,_s=new F,Rn=new F,P0=new F,L0=new $t,Iu=new F(1,0,0),Du=new F(0,1,0),Fu=new F(0,0,1),Ou={type:"added"},I0={type:"removed"},Da={type:"childadded",child:null},Ol={type:"childremoved",child:null},Ti=class eo extends ga{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=an(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=eo.DEFAULT_UP.clone();let e=new F,i=new Ei,r=new $t,a=new F(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Je},normalMatrix:{value:new ut}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=eo.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=eo.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Ia.setFromAxisAngle(e,i),this.quaternion.multiply(Ia),this}rotateOnWorldAxis(e,i){return Ia.setFromAxisAngle(e,i),this.quaternion.premultiply(Ia),this}rotateX(e){return this.rotateOnAxis(Iu,e)}rotateY(e){return this.rotateOnAxis(Du,e)}rotateZ(e){return this.rotateOnAxis(Fu,e)}translateOnAxis(e,i){return Lu.copy(e).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Iu,e)}translateY(e){return this.translateOnAxis(Du,e)}translateZ(e){return this.translateOnAxis(Fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(br.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?_s.copy(e):_s.set(e,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Rn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?br.lookAt(Rn,_s,this.up):br.lookAt(_s,Rn,this.up),this.quaternion.setFromRotationMatrix(br),a&&(br.extractRotation(a.matrixWorld),Ia.setFromRotationMatrix(br),this.quaternion.premultiply(Ia.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ou),Da.child=e,this.dispatchEvent(Da),Da.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(I0),Ol.child=e,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),br.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),br.multiply(e.parent.matrixWorld)),e.applyMatrix4(br),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ou),Da.child=e,this.dispatchEvent(Da),Da.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(e,i);if(n!==void 0)return n}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rn,e,P0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rn,L0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(e)}traverseAncestors(e){let i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let i=e.x,r=e.y,a=e.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i,r=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,r)}}toJSON(e){let i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];n(e.shapes,d)}else n(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(n(e.materials,this.material[l]));a.material=o}else a.material=n(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(e.animations,l))}}if(i){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),d=s(e.shapes),u=s(e.skeletons),p=s(e.animations),g=s(e.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),h.length>0&&(r.images=h),d.length>0&&(r.shapes=d),u.length>0&&(r.skeletons=u),p.length>0&&(r.animations=p),g.length>0&&(r.nodes=g)}return r.object=a,r;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){let a=e.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ti.DEFAULT_UP=new F(0,1,0);Ti.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ti.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nt=class extends Ti{constructor(){super(),this.isGroup=!0,this.type="Group"}},D0={type:"move"},Nl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){n=!0;for(let g of t.hand.values()){let v=e.getJointPose(g,i),f=this._getHandJoint(l,g);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=.02,p=.005;l.inputState.pinching&&d>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));s!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(D0)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Nt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kr={h:0,s:0,l:0},ys={h:0,s:0,l:0};function Ul(t,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?t+(e-t)*6*i:i<1/2?e:i<2/3?t+(e-t)*6*(2/3-i):t}var tt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=jt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,yt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=yt.workingColorSpace){return this.r=t,this.g=e,this.b=i,yt.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=yt.workingColorSpace){if(t=S0(t,1),e=mt(e,0,1),i=mt(i,0,1),e===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+e):i+e-i*e,n=2*i-a;this.r=Ul(n,a,t+1/3),this.g=Ul(n,a,t),this.b=Ul(n,a,t-1/3)}return yt.colorSpaceToWorking(this,r),this}setStyle(t,e=jt){function i(a){a!==void 0&&parseFloat(a)<1&&rt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:rt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(n===6)return this.setHex(parseInt(a,16),e);rt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=jt){let i=Kd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):rt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}copyLinearToSRGB(t){return this.r=Ka(t.r),this.g=Ka(t.g),this.b=Ka(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=jt){return yt.workingToColorSpace(gi.copy(this),t),Math.round(mt(gi.r*255,0,255))*65536+Math.round(mt(gi.g*255,0,255))*256+Math.round(mt(gi.b*255,0,255))}getHexString(t=jt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=yt.workingColorSpace){yt.workingToColorSpace(gi.copy(this),e);let i=gi.r,r=gi.g,a=gi.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,c=(s+n)/2;if(s===n)o=0,l=0;else{let h=n-s;switch(l=c<=.5?h/(n+s):h/(2-n-s),n){case i:o=(r-a)/h+(r<a?6:0);break;case r:o=(a-i)/h+2;break;case a:o=(i-r)/h+4;break}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=yt.workingColorSpace){return yt.workingToColorSpace(gi.copy(this),e),t.r=gi.r,t.g=gi.g,t.b=gi.b,t}getStyle(t=jt){yt.workingToColorSpace(gi.copy(this),t);let e=gi.r,i=gi.g,r=gi.b;return t!==jt?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(kr),this.setHSL(kr.h+t,kr.s+e,kr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(kr),t.getHSL(ys);let i=Pl(kr.h,ys.h,e),r=Pl(kr.s,ys.s,e),a=Pl(kr.l,ys.l,e);return this.setHSL(i,r,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*r,this.g=a[1]*e+a[4]*i+a[7]*r,this.b=a[2]*e+a[5]*i+a[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gi=new tt;tt.NAMES=Kd;var qr=class extends Ti{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$i=new F,wr=new F,Bl=new F,Er=new F,Fa=new F,Oa=new F,Nu=new F,zl=new F,Hl=new F,kl=new F,Gl=new xt,Vl=new xt,Wl=new xt,ja=class qa{constructor(e=new F,i=new F,r=new F){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,a){a.subVectors(r,i),$i.subVectors(e,i),a.cross($i);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(e,i,r,a,n){$i.subVectors(a,i),wr.subVectors(r,i),Bl.subVectors(e,i);let s=$i.dot($i),o=$i.dot(wr),l=$i.dot(Bl),c=wr.dot(wr),h=wr.dot(Bl),d=s*c-o*o;if(d===0)return n.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,g=(s*h-o*l)*u;return n.set(1-p-g,g,p)}static containsPoint(e,i,r,a){return this.getBarycoord(e,i,r,a,Er)===null?!1:Er.x>=0&&Er.y>=0&&Er.x+Er.y<=1}static getInterpolation(e,i,r,a,n,s,o,l){return this.getBarycoord(e,i,r,a,Er)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Er.x),l.addScaledVector(s,Er.y),l.addScaledVector(o,Er.z),l)}static getInterpolatedAttribute(e,i,r,a,n,s){return Gl.setScalar(0),Vl.setScalar(0),Wl.setScalar(0),Gl.fromBufferAttribute(e,i),Vl.fromBufferAttribute(e,r),Wl.fromBufferAttribute(e,a),s.setScalar(0),s.addScaledVector(Gl,n.x),s.addScaledVector(Vl,n.y),s.addScaledVector(Wl,n.z),s}static isFrontFacing(e,i,r,a){return $i.subVectors(r,i),wr.subVectors(e,i),$i.cross(wr).dot(a)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,a){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,i,r,a){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $i.subVectors(this.c,this.b),wr.subVectors(this.a,this.b),$i.cross(wr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qa.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return qa.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,a,n){return qa.getInterpolation(e,this.a,this.b,this.c,i,r,a,n)}containsPoint(e){return qa.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qa.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){let r=this.a,a=this.b,n=this.c,s,o;Fa.subVectors(a,r),Oa.subVectors(n,r),zl.subVectors(e,r);let l=Fa.dot(zl),c=Oa.dot(zl);if(l<=0&&c<=0)return i.copy(r);Hl.subVectors(e,a);let h=Fa.dot(Hl),d=Oa.dot(Hl);if(h>=0&&d<=h)return i.copy(a);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return s=l/(l-h),i.copy(r).addScaledVector(Fa,s);kl.subVectors(e,n);let p=Fa.dot(kl),g=Oa.dot(kl);if(g>=0&&p<=g)return i.copy(n);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),i.copy(r).addScaledVector(Oa,o);let f=h*g-p*d;if(f<=0&&d-h>=0&&p-g>=0)return Nu.subVectors(n,a),o=(d-h)/(d-h+(p-g)),i.copy(a).addScaledVector(Nu,o);let m=1/(f+v+u);return s=v*m,o=u*m,i.copy(r).addScaledVector(Fa,s).addScaledVector(Oa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_i=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)t.isMesh===!0?t.getVertexPosition(n,Ki):Ki.fromBufferAttribute(a,n),Ki.applyMatrix4(t.matrixWorld),this.expandByPoint(Ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ss.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ss.copy(i.boundingBox)),Ss.applyMatrix4(t.matrixWorld),this.union(Ss)}let r=t.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ki),Ki.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cn),Ms.subVectors(this.max,Cn),Na.subVectors(t.a,Cn),Ua.subVectors(t.b,Cn),Ba.subVectors(t.c,Cn),Gr.subVectors(Ua,Na),Vr.subVectors(Ba,Ua),oa.subVectors(Na,Ba);let e=[0,-Gr.z,Gr.y,0,-Vr.z,Vr.y,0,-oa.z,oa.y,Gr.z,0,-Gr.x,Vr.z,0,-Vr.x,oa.z,0,-oa.x,-Gr.y,Gr.x,0,-Vr.y,Vr.x,0,-oa.y,oa.x,0];return!Xl(e,Na,Ua,Ba,Ms)||(e=[1,0,0,0,1,0,0,0,1],!Xl(e,Na,Ua,Ba,Ms))?!1:(bs.crossVectors(Gr,Vr),e=[bs.x,bs.y,bs.z],Xl(e,Na,Ua,Ba,Ms))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Tr=[new F,new F,new F,new F,new F,new F,new F,new F],Ki=new F,Ss=new _i,Na=new F,Ua=new F,Ba=new F,Gr=new F,Vr=new F,oa=new F,Cn=new F,Ms=new F,bs=new F,la=new F;function Xl(t,e,i,r,a){for(let n=0,s=t.length-3;n<=s;n+=3){la.fromArray(t,n);let o=a.x*Math.abs(la.x)+a.y*Math.abs(la.y)+a.z*Math.abs(la.z),l=e.dot(la),c=i.dot(la),h=r.dot(la);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Rr=F0();function F0(){let t=new ArrayBuffer(4),e=new Float32Array(t),i=new Uint32Array(t),r=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(r[l]=0,r[l|256]=32768,a[l]=24,a[l|256]=24):c<-14?(r[l]=1024>>-c-14,r[l|256]=1024>>-c-14|32768,a[l]=-c-1,a[l|256]=-c-1):c<=15?(r[l]=c+15<<10,r[l|256]=c+15<<10|32768,a[l]=13,a[l|256]=13):c<128?(r[l]=31744,r[l|256]=64512,a[l]=24,a[l|256]=24):(r[l]=31744,r[l|256]=64512,a[l]=13,a[l|256]=13)}let n=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,n[l]=c|h}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:i,baseTable:r,shiftTable:a,mantissaTable:n,exponentTable:s,offsetTable:o}}function O0(t){Math.abs(t)>65504&&rt("DataUtils.toHalfFloat(): Value out of range."),t=mt(t,-65504,65504),Rr.floatView[0]=t;let e=Rr.uint32View[0],i=e>>23&511;return Rr.baseTable[i]+((e&8388607)>>Rr.shiftTable[i])}function N0(t){let e=t>>10;return Rr.uint32View[0]=Rr.mantissaTable[Rr.offsetTable[e]+(t&1023)]+Rr.exponentTable[e],Rr.floatView[0]}var Jd=class{static toHalfFloat(t){return O0(t)}static fromHalfFloat(t){return N0(t)}},Zt=new F,ws=new be,U0=0,_t=class extends ga{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=m0,this.updateRanges=[],this.gpuType=Ji,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ws.fromBufferAttribute(this,e),ws.applyMatrix3(t),this.setXY(e,ws.x,ws.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Zt.fromBufferAttribute(this,e),Zt.applyMatrix3(t),this.setXYZ(e,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Zt.fromBufferAttribute(this,e),Zt.applyMatrix4(t),this.setXYZ(e,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Zt.fromBufferAttribute(this,e),Zt.applyNormalMatrix(t),this.setXYZ(e,Zt.x,Zt.y,Zt.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Zt.fromBufferAttribute(this,e),Zt.transformDirection(t),this.setXYZ(e,Zt.x,Zt.y,Zt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=An(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Pi(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=An(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=An(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=An(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=An(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Pi(e,this.array),i=Pi(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=Pi(e,this.array),i=Pi(i,this.array),r=Pi(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,a){return t*=this.itemSize,this.normalized&&(e=Pi(e,this.array),i=Pi(i,this.array),r=Pi(r,this.array),a=Pi(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Qd=class extends _t{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ep=class extends _t{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ke=class extends _t{constructor(t,e,i){super(new Float32Array(t),e,i)}},B0=new _i,Pn=new F,jl=new F,Di=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):B0.setFromPoints(t).getCenter(i);let r=0;for(let a=0,n=t.length;a<n;a++)r=Math.max(r,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pn.subVectors(t,this.center);let e=Pn.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Pn,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pn.copy(t.center).add(jl)),this.expandByPoint(Pn.copy(t.center).sub(jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},z0=0,Wi=new Je,ql=new Ti,za=new F,Ui=new _i,Ln=new _i,ri=new F,ct=class tp extends ga{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=an(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(g0(e)?ep:Qd)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new ut().getNormalMatrix(e);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wi.makeRotationFromQuaternion(e),this.applyMatrix4(Wi),this}rotateX(e){return Wi.makeRotationX(e),this.applyMatrix4(Wi),this}rotateY(e){return Wi.makeRotationY(e),this.applyMatrix4(Wi),this}rotateZ(e){return Wi.makeRotationZ(e),this.applyMatrix4(Wi),this}translate(e,i,r){return Wi.makeTranslation(e,i,r),this.applyMatrix4(Wi),this}scale(e,i,r){return Wi.makeScale(e,i,r),this.applyMatrix4(Wi),this}lookAt(e){return ql.lookAt(e),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(za).negate(),this.translate(za.x,za.y,za.z),this}setFromPoints(e){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=e.length;a<n;a++){let s=e[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ke(r,3))}else{let r=Math.min(e.length,i.count);for(let a=0;a<r;a++){let n=e[a];i.setXYZ(a,n.x,n.y,n.z||0)}e.length>i.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];Ui.setFromBufferAttribute(n),this.morphTargetsRelative?(ri.addVectors(this.boundingBox.min,Ui.min),this.boundingBox.expandByPoint(ri),ri.addVectors(this.boundingBox.max,Ui.max),this.boundingBox.expandByPoint(ri)):(this.boundingBox.expandByPoint(Ui.min),this.boundingBox.expandByPoint(Ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let r=this.boundingSphere.center;if(Ui.setFromBufferAttribute(e),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Ln.setFromBufferAttribute(o),this.morphTargetsRelative?(ri.addVectors(Ui.min,Ln.min),Ui.expandByPoint(ri),ri.addVectors(Ui.max,Ln.max),Ui.expandByPoint(ri)):(Ui.expandByPoint(Ln.min),Ui.expandByPoint(Ln.max))}Ui.getCenter(r);let a=0;for(let n=0,s=e.count;n<s;n++)ri.fromBufferAttribute(e,n),a=Math.max(a,r.distanceToSquared(ri));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ri.fromBufferAttribute(o,c),l&&(za.fromBufferAttribute(e,c),ri.add(za)),a=Math.max(a,r.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new _t(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[];for(let x=0;x<r.count;x++)o[x]=new F,l[x]=new F;let c=new F,h=new F,d=new F,u=new be,p=new be,g=new be,v=new F,f=new F;function m(x,S,I){c.fromBufferAttribute(r,x),h.fromBufferAttribute(r,S),d.fromBufferAttribute(r,I),u.fromBufferAttribute(n,x),p.fromBufferAttribute(n,S),g.fromBufferAttribute(n,I),h.sub(c),d.sub(c),p.sub(u),g.sub(u);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(L),f.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),o[x].add(v),o[S].add(v),o[I].add(v),l[x].add(f),l[S].add(f),l[I].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let x=0,S=y.length;x<S;++x){let I=y[x],L=I.start,D=I.count;for(let z=L,N=L+D;z<N;z+=3)m(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let M=new F,_=new F,b=new F,w=new F;function C(x){b.fromBufferAttribute(a,x),w.copy(b);let S=o[x];M.copy(S),M.sub(b.multiplyScalar(b.dot(S))).normalize(),_.crossVectors(w,S);let I=_.dot(l[x])<0?-1:1;s.setXYZW(x,M.x,M.y,M.z,I)}for(let x=0,S=y.length;x<S;++x){let I=y[x],L=I.start,D=I.count;for(let z=L,N=L+D;z<N;z+=3)C(e.getX(z+0)),C(e.getX(z+1)),C(e.getX(z+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new _t(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let u=0,p=r.count;u<p;u++)r.setXYZ(u,0,0,0);let a=new F,n=new F,s=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),v=e.getX(u+1),f=e.getX(u+2);a.fromBufferAttribute(i,g),n.fromBufferAttribute(i,v),s.fromBufferAttribute(i,f),h.subVectors(s,n),d.subVectors(a,n),h.cross(d),o.fromBufferAttribute(r,g),l.fromBufferAttribute(r,v),c.fromBufferAttribute(r,f),o.add(h),l.add(h),c.add(h),r.setXYZ(g,o.x,o.y,o.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=i.count;u<p;u+=3)a.fromBufferAttribute(i,u+0),n.fromBufferAttribute(i,u+1),s.fromBufferAttribute(i,u+2),h.subVectors(s,n),d.subVectors(a,n),h.cross(d),r.setXYZ(u+0,h.x,h.y,h.z),r.setXYZ(u+1,h.x,h.y,h.z),r.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)ri.fromBufferAttribute(e,i),ri.normalize(),e.setXYZ(i,ri.x,ri.y,ri.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let v=0,f=l.length;v<f;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let m=0;m<h;m++)u[g++]=c[p++]}return new _t(u,h,d)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new tp,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=e(l,r);i.setAttribute(o,c)}let n=this.morphAttributes;for(let o in n){let l=[],c=n[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,r);l.push(p)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];i.addGroup(c.start,c.count,c.materialIndex)}return i}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let c=r[l];e.data.attributes[l]=c.toJSON(e.data)}let a={},n=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(a[l]=h,n=!0)}n&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=e.name;let r=e.index;r!==null&&this.setIndex(r.clone());let a=e.attributes;for(let c in a){let h=a[c];this.setAttribute(c,h.clone(i))}let n=e.morphAttributes;for(let c in n){let h=[],d=n[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(i));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var bw=new F;var Yl=new F,H0=new F,k0=new ut,hr=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Yl.subVectors(i,e).cross(H0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(Yl),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let n=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:e.copy(t.start).addScaledVector(r,n)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||k0.getNormalMatrix(t),r=this.coplanarPoint(Yl).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},G0=0,Yr=class extends ga{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=an(),this.name="",this.type="Material",this.blending=zn,this.side=Lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cd,this.blendDst=co,this.blendEquation=Xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Vn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=l0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cl,this.stencilZFail=Cl,this.stencilZPass=Cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){rt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){rt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(e){let a=r(t.textures),n=r(t.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new hr().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new be().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ww=new F,Ew=new F,Tw=new F,Aw=new be,Rw=new be,Cw=new Je,Pw=new F,Lw=new F,Iw=new F,Dw=new be,Fw=new be,Ow=new be;var Nw=new F,Uw=new F;var Ar=new F,Zl=new F,Es=new F,Ts=new F,fr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ar)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ar.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ar.copy(this.origin).addScaledVector(this.direction,e),Ar.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Zl.copy(t).add(e).multiplyScalar(.5),Es.copy(e).sub(t).normalize(),Ts.copy(this.origin).sub(Zl);let a=t.distanceTo(e)*.5,n=-this.direction.dot(Es),s=Ts.dot(this.direction),o=-Ts.dot(Es),l=Ts.lengthSq(),c=Math.abs(1-n*n),h,d,u,p;if(c>0)if(h=n*o-s,d=n*s-o,p=a*c,h>=0)if(d>=-p)if(d<=p){let g=1/c;h*=g,d*=g,u=h*(h+n*d+2*s)+d*(n*h+d+2*o)+l}else d=a,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+l;else d=-a,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+l;else d<=-p?(h=Math.max(0,-(-n*a+s)),d=h>0?-a:Math.min(Math.max(-a,-o),a),u=-h*h+d*(d+2*o)+l):d<=p?(h=0,d=Math.min(Math.max(-a,-o),a),u=d*(d+2*o)+l):(h=Math.max(0,-(n*a+s)),d=h>0?a:Math.min(Math.max(-a,-o),a),u=-h*h+d*(d+2*o)+l);else d=n>0?-a:a,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Zl).addScaledVector(Es,d),u}intersectSphere(t,e){if(t.radius<0)return null;Ar.subVectors(t.center,this.origin);let i=Ar.dot(this.direction),r=Ar.dot(Ar)-i*i,a=t.radius*t.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,e):this.at(s,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,a,n,s,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,r=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,r=(t.min.x-d.x)*l),c>=0?(a=(t.min.y-d.y)*c,n=(t.max.y-d.y)*c):(a=(t.max.y-d.y)*c,n=(t.min.y-d.y)*c),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),h>=0?(s=(t.min.z-d.z)*h,o=(t.max.z-d.z)*h):(s=(t.max.z-d.z)*h,o=(t.min.z-d.z)*h),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Ar)!==null}intersectTriangle(t,e,i,r,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,c=s.z,h=t.x-n.x,d=t.y-n.y,u=t.z-n.z,p=e.x-n.x,g=e.y-n.y,v=e.z-n.z,f=i.x-n.x,m=i.y-n.y,y=i.z-n.z,M=Math.abs(o),_=Math.abs(l),b=Math.abs(c),w,C,x,S,I,L,D,z,N,U,V,j;if(M>=_&&M>=b?(x=o,L=h,N=p,j=f,o>=0?(w=l,C=c,S=d,I=u,D=g,z=v,U=m,V=y):(w=c,C=l,S=u,I=d,D=v,z=g,U=y,V=m)):_>=b?(x=l,L=d,N=g,j=m,l>=0?(w=c,C=o,S=u,I=h,D=v,z=p,U=y,V=f):(w=o,C=c,S=h,I=u,D=p,z=v,U=f,V=y)):(x=c,L=u,N=v,j=y,c>=0?(w=o,C=l,S=h,I=d,D=p,z=g,U=f,V=m):(w=l,C=o,S=d,I=h,D=g,z=p,U=m,V=f)),x===0)return null;let q=w/x,k=C/x,H=1/x,W=S-q*L,Z=I-k*L,ee=D-q*N,te=z-k*N,re=U-q*j,G=V-k*j,ae=re*te-G*ee,se=W*G-Z*re,_e=ee*Z-te*W;if(r){if(ae<0||se<0||_e<0)return null}else if((ae<0||se<0||_e<0)&&(ae>0||se>0||_e>0))return null;let Ae=ae+se+_e;if(Ae===0)return null;let de=H*(ae*L+se*N+_e*j);return(Ae>0?de<0:de>0)?null:this.at(de/Ae,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yi=class extends Yr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=Pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Uu=new Je,ca=new fr,As=new Di,Bu=new F,Rs=new F,Cs=new F,Ps=new F,$l=new F,Ls=new F,zu=new F,Is=new F,$e=class extends Ti{constructor(t=new ct,e=new yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let s=this.morphTargetInfluences;if(a&&s){Ls.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let c=s[o],h=a[o];c!==0&&($l.fromBufferAttribute(h,t),n?Ls.addScaledVector($l,c):Ls.addScaledVector($l.sub(e),c))}e.add(Ls)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),As.copy(i.boundingSphere),As.applyMatrix4(a),ca.copy(t.ray).recast(t.near),!(As.containsPoint(ca.origin)===!1&&(ca.intersectSphere(As,Bu)===null||ca.origin.distanceToSquared(Bu)>(t.far-t.near)**2))&&(Uu.copy(a).invert(),ca.copy(t.ray).applyMatrix4(Uu),!(i.boundingBox!==null&&ca.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ca)))}_computeIntersections(t,e,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,c=a.attributes.uv1,h=a.attributes.normal,d=a.groups,u=a.drawRange;if(s!==null)if(Array.isArray(n))for(let p=0,g=d.length;p<g;p++){let v=d[p],f=n[v.materialIndex],m=Math.max(v.start,u.start),y=Math.min(s.count,Math.min(v.start+v.count,u.start+u.count));for(let M=m,_=y;M<_;M+=3){let b=s.getX(M),w=s.getX(M+1),C=s.getX(M+2);r=Ds(this,f,t,i,l,c,h,b,w,C),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),g=Math.min(s.count,u.start+u.count);for(let v=p,f=g;v<f;v+=3){let m=s.getX(v),y=s.getX(v+1),M=s.getX(v+2);r=Ds(this,n,t,i,l,c,h,m,y,M),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let p=0,g=d.length;p<g;p++){let v=d[p],f=n[v.materialIndex],m=Math.max(v.start,u.start),y=Math.min(o.count,Math.min(v.start+v.count,u.start+u.count));for(let M=m,_=y;M<_;M+=3){let b=M,w=M+1,C=M+2;r=Ds(this,f,t,i,l,c,h,b,w,C),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let v=p,f=g;v<f;v+=3){let m=v,y=v+1,M=v+2;r=Ds(this,n,t,i,l,c,h,m,y,M),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}}};function V0(t,e,i,r,a,n,s,o){let l;if(e.side===vi?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,e.side===Lr,o),l===null)return null;Is.copy(o),Is.applyMatrix4(t.matrixWorld);let c=i.ray.origin.distanceTo(Is);return c<i.near||c>i.far?null:{distance:c,point:Is.clone(),object:t}}function Ds(t,e,i,r,a,n,s,o,l,c){t.getVertexPosition(o,Rs),t.getVertexPosition(l,Cs),t.getVertexPosition(c,Ps);let h=V0(t,e,i,r,Rs,Cs,Ps,zu);if(h){let d=new F;ja.getBarycoord(zu,Rs,Cs,Ps,d),a&&(h.uv=ja.getInterpolatedAttribute(a,o,l,c,d,new be)),n&&(h.uv1=ja.getInterpolatedAttribute(n,o,l,c,d,new be)),s&&(h.normal=ja.getInterpolatedAttribute(s,o,l,c,d,new F),h.normal.dot(r.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};ja.getNormal(Rs,Cs,Ps,u.normal),h.face=u,h.barycoord=d}return h}var Bw=new xt,zw=new xt,Hw=new xt,kw=new xt,Gw=new Je,Vw=new F,Ww=new Di,Xw=new Je,jw=new fr;var Si=class extends xi{constructor(t=null,e=1,i=1,r,a,n,s,o,l=li,c=li,h,d){super(null,n,s,o,l,c,r,a,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},qw=new Je,Yw=new Je;var Dr=class extends _t{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ha=new Je,Hu=new Je,Fs=[],ku=new _i,W0=new Je,In=new $e,Dn=new Di,Qn=class extends $e{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,W0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ha),ku.copy(t.boundingBox).applyMatrix4(Ha),this.boundingBox.union(ku)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ha),Dn.copy(t.boundingSphere).applyMatrix4(Ha),this.boundingSphere.union(Dn)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=t*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(In.geometry=this.geometry,In.material=this.material,In.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dn.copy(this.boundingSphere),Dn.applyMatrix4(i),t.ray.intersectsSphere(Dn)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Ha),Hu.multiplyMatrices(i,Ha),In.matrixWorld=Hu,In.raycast(t,Fs);for(let n=0,s=Fs.length;n<s;n++){let o=Fs[n];o.instanceId=a,o.object=this,e.push(o)}Fs.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Si(new Float32Array(r*this.count),r,this.count,jr,Ji));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*t;return a[o]=s,a.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ha=new Di,X0=new be(.5,.5),Os=new F,er=class{constructor(t=new hr,e=new hr,i=new hr,r=new hr,a=new hr,n=new hr){this.planes=[t,e,i,r,a,n]}set(t,e,i,r,a,n){let s=this.planes;return s[0].copy(t),s[1].copy(e),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Qi,i=!1){let r=this.planes,a=t.elements,n=a[0],s=a[1],o=a[2],l=a[3],c=a[4],h=a[5],d=a[6],u=a[7],p=a[8],g=a[9],v=a[10],f=a[11],m=a[12],y=a[13],M=a[14],_=a[15];if(r[0].setComponents(l-n,u-c,f-p,_-m).normalize(),r[1].setComponents(l+n,u+c,f+p,_+m).normalize(),r[2].setComponents(l+s,u+h,f+g,_+y).normalize(),r[3].setComponents(l-s,u-h,f-g,_-y).normalize(),i)r[4].setComponents(o,d,v,M).normalize(),r[5].setComponents(l-o,u-d,f-v,_-M).normalize();else if(r[4].setComponents(l-o,u-d,f-v,_-M).normalize(),e===Qi)r[5].setComponents(l+o,u+d,f+v,_+M).normalize();else if(e===so)r[5].setComponents(o,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ha.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ha.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ha)}intersectsSprite(t){ha.center.set(0,0,0);let e=X0.distanceTo(t.center);return ha.radius=.7071067811865476+e,ha.applyMatrix4(t.matrixWorld),this.intersectsSphere(ha)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Os.x=r.normal.x>0?t.max.x:t.min.x,Os.y=r.normal.y>0?t.max.y:t.min.y,Os.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Os)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gu=new Je,j0=class ip{constructor(){this.coordinateSystem=Qi,this._frustums=[],this._count=0}setFromArrayCamera(e){let i=e.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];Gu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new er),r[a].setFromProjectionMatrix(Gu,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}intersectsObject(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(e))return!0;return!1}containsPoint(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let i=this._frustums,r=e._frustums;for(let a=0;a<e._count;a++)i[a]===void 0&&(i[a]=new er),i[a].copy(r[a]);return this._count=e._count,this}clone(){return new ip().copy(this)}};var q0=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,i,r){let a=this.pool,n=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let s=a[this.index];n.push(s),this.index++,s.start=t,s.count=e,s.z=i,s.index=r}reset(){this.list.length=0,this.index=0}},Zw=new Je,$w=new tt(1,1,1),Kw=new er,Jw=new j0,Qw=new _i,eE=new Di,tE=new F,iE=new F,rE=new F,aE=new q0,nE=new $e;var sE=new F,oE=new F,lE=new Je,cE=new fr,hE=new Di,uE=new F,dE=new F;var pE=new F,fE=new F;var Y0=class extends Yr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vu=new Je,Zc=new fr,Ns=new Di,Us=new F,rp=class extends Ti{constructor(t=new ct,e=new Y0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,a=t.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ns.copy(i.boundingSphere),Ns.applyMatrix4(r),Ns.radius+=a,t.ray.intersectsSphere(Ns)===!1)return;Vu.copy(r).invert(),Zc.copy(t.ray).applyMatrix4(Vu);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=i.index,c=i.attributes.position;if(l!==null){let h=Math.max(0,n.start),d=Math.min(l.count,n.start+n.count);for(let u=h,p=d;u<p;u++){let g=l.getX(u);Us.fromBufferAttribute(c,g),Wu(Us,g,o,r,t,e,this)}}else{let h=Math.max(0,n.start),d=Math.min(c.count,n.start+n.count);for(let u=h,p=d;u<p;u++)Us.fromBufferAttribute(c,u),Wu(Us,u,o,r,t,e,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function Wu(t,e,i,r,a,n,s){let o=Zc.distanceSqToPoint(t);if(o<i){let l=new F;Zc.closestPointToPoint(t,l),l.applyMatrix4(r);let c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;n.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var nn=class extends xi{constructor(t=[],e=fa,i,r,a,n,s,o,l,c){super(t,e,i,r,a,n,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Yn=class extends xi{constructor(t,e,i=pr,r,a,n,s=li,o=li,l,c=Ir,h=1){if(c!==Ir&&c!==da)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,r,a,n,s,o,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new uh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Z0=class extends Yn{constructor(t,e=pr,i=fa,r,a,n=li,s=li,o,l=Ir){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,i,r,a,n,s,o,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ap=class extends xi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mi=class np extends ct{constructor(e=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,r,i,e,s,n,0),g("z","y","x",1,-1,r,i,-e,s,n,1),g("x","z","y",1,1,e,r,i,a,s,2),g("x","z","y",1,-1,e,r,-i,a,s,3),g("x","y","z",1,-1,e,i,r,a,n,4),g("x","y","z",-1,-1,e,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(d,2));function g(v,f,m,y,M,_,b,w,C,x,S){let I=_/C,L=b/x,D=_/2,z=b/2,N=w/2,U=C+1,V=x+1,j=0,q=0,k=new F;for(let H=0;H<V;H++){let W=H*L-z;for(let Z=0;Z<U;Z++){let ee=Z*I-D;k[v]=ee*y,k[f]=W*M,k[m]=N,c.push(k.x,k.y,k.z),k[v]=0,k[f]=0,k[m]=w>0?1:-1,h.push(k.x,k.y,k.z),d.push(Z/C),d.push(1-H/x),j+=1}}for(let H=0;H<x;H++)for(let W=0;W<C;W++){let Z=u+W+U*H,ee=u+W+U*(H+1),te=u+(W+1)+U*(H+1),re=u+(W+1)+U*H;l.push(Z,ee,re),l.push(ee,te,re),q+=6}o.addGroup(p,q,S),p+=q,u+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new np(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},$0=class sp extends ct{constructor(e=1,i=1,r=4,a=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:i,capSegments:r,radialSegments:a,heightSegments:n},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),n=Math.max(1,Math.floor(n));let s=[],o=[],l=[],c=[],h=i/2,d=Math.PI/2*e,u=i,p=2*d+u,g=r*2+n,v=a+1,f=new F,m=new F;for(let y=0;y<=g;y++){let M=0,_=0,b=0,w=0;if(y<=r){let S=y/r,I=S*Math.PI/2;_=-h-e*Math.cos(I),b=e*Math.sin(I),w=-e*Math.cos(I),M=S*d}else if(y<=r+n){let S=(y-r)/n;_=-h+S*i,b=e,w=0,M=d+S*u}else{let S=(y-r-n)/r,I=S*Math.PI/2;_=h+e*Math.sin(I),b=e*Math.cos(I),w=e*Math.sin(I),M=d+u+S*d}let C=Math.max(0,Math.min(1,M/p)),x=0;y===0?x=.5/a:y===g&&(x=-.5/a);for(let S=0;S<=a;S++){let I=S/a,L=I*Math.PI*2,D=Math.sin(L),z=Math.cos(L);m.x=-b*z,m.y=_,m.z=b*D,o.push(m.x,m.y,m.z),f.set(-b*z,w,b*D),f.normalize(),l.push(f.x,f.y,f.z),c.push(I+x,C)}if(y>0){let S=(y-1)*v;for(let I=0;I<a;I++){let L=S+I,D=S+I+1,z=y*v+I,N=y*v+I+1;s.push(L,D,z),s.push(D,N,z)}}}this.setIndex(s),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sp(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},K0=class op extends ct{constructor(e=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],c=new F,h=new be;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=i;d++,u+=3){let p=r+d/i*a;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[u]/e+1)/2,h.y=(s[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=i;d++)n.push(d,d+1,0);this.setIndex(n),this.setAttribute("position",new ke(s,3)),this.setAttribute("normal",new ke(o,3)),this.setAttribute("uv",new ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new op(e.radius,e.segments,e.thetaStart,e.thetaLength)}},mo=class lp extends ct{constructor(e=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let c=this;a=Math.floor(a),n=Math.floor(n);let h=[],d=[],u=[],p=[],g=0,v=[],f=r/2,m=0;y(),s===!1&&(e>0&&M(!0),i>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ke(d,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(p,2));function y(){let _=new F,b=new F,w=0,C=(i-e)/r;for(let x=0;x<=n;x++){let S=[],I=x/n,L=I*(i-e)+e;for(let D=0;D<=a;D++){let z=D/a,N=z*l+o,U=Math.sin(N),V=Math.cos(N);b.x=L*U,b.y=-I*r+f,b.z=L*V,d.push(b.x,b.y,b.z),_.set(U,C,V).normalize(),u.push(_.x,_.y,_.z),p.push(z,1-I),S.push(g++)}v.push(S)}for(let x=0;x<a;x++)for(let S=0;S<n;S++){let I=v[S][x],L=v[S+1][x],D=v[S+1][x+1],z=v[S][x+1];(e>0||S!==0)&&(h.push(I,L,z),w+=3),(i>0||S!==n-1)&&(h.push(L,D,z),w+=3)}c.addGroup(m,w,0),m+=w}function M(_){let b=g,w=new be,C=new F,x=0,S=_===!0?e:i,I=_===!0?1:-1;for(let D=1;D<=a;D++)d.push(0,f*I,0),u.push(0,I,0),p.push(.5,.5),g++;let L=g;for(let D=0;D<=a;D++){let z=D/a*l+o,N=Math.cos(z),U=Math.sin(z);C.x=S*U,C.y=f*I,C.z=S*N,d.push(C.x,C.y,C.z),u.push(0,I,0),w.x=N*.5+.5,w.y=U*.5*I+.5,p.push(w.x,w.y),g++}for(let D=0;D<a;D++){let z=b+D,N=L+D;_===!0?h.push(N,N+1,z):h.push(N+1,N,z),x+=3}c.addGroup(m,x,_===!0?1:2),m+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lp(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},J0=class cp extends mo{constructor(e=1,i=1,r=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,e,i,r,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(e){return new cp(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},es=class hp extends ct{constructor(e=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:r,detail:a};let n=[],s=[];o(a),c(r),h(),this.setAttribute("position",new ke(n,3)),this.setAttribute("normal",new ke(n.slice(),3)),this.setAttribute("uv",new ke(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new F,_=new F,b=new F;for(let w=0;w<i.length;w+=3)p(i[w+0],M),p(i[w+1],_),p(i[w+2],b),l(M,_,b,y)}function l(y,M,_,b){let w=b+1,C=[];for(let x=0;x<=w;x++){C[x]=[];let S=y.clone().lerp(_,x/w),I=M.clone().lerp(_,x/w),L=w-x;for(let D=0;D<=L;D++)D===0&&x===w?C[x][D]=S:C[x][D]=S.clone().lerp(I,D/L)}for(let x=0;x<w;x++)for(let S=0;S<2*(w-x)-1;S++){let I=Math.floor(S/2);S%2===0?(u(C[x][I+1]),u(C[x+1][I]),u(C[x][I])):(u(C[x][I+1]),u(C[x+1][I+1]),u(C[x+1][I]))}}function c(y){let M=new F;for(let _=0;_<n.length;_+=3)M.x=n[_+0],M.y=n[_+1],M.z=n[_+2],M.normalize().multiplyScalar(y),n[_+0]=M.x,n[_+1]=M.y,n[_+2]=M.z}function h(){let y=new F;for(let M=0;M<n.length;M+=3){y.x=n[M+0],y.y=n[M+1],y.z=n[M+2];let _=f(y)/2/Math.PI+.5,b=m(y)/Math.PI+.5;s.push(_,1-b)}g(),d()}function d(){for(let y=0;y<s.length;y+=6){let M=s[y+0],_=s[y+2],b=s[y+4],w=Math.max(M,_,b),C=Math.min(M,_,b);w>.9&&C<.1&&(M<.2&&(s[y+0]+=1),_<.2&&(s[y+2]+=1),b<.2&&(s[y+4]+=1))}}function u(y){n.push(y.x,y.y,y.z)}function p(y,M){let _=y*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function g(){let y=new F,M=new F,_=new F,b=new F,w=new be,C=new be,x=new be;for(let S=0,I=0;S<n.length;S+=9,I+=6){y.set(n[S+0],n[S+1],n[S+2]),M.set(n[S+3],n[S+4],n[S+5]),_.set(n[S+6],n[S+7],n[S+8]),w.set(s[I+0],s[I+1]),C.set(s[I+2],s[I+3]),x.set(s[I+4],s[I+5]),b.copy(y).add(M).add(_).divideScalar(3);let L=f(b);v(w,I+0,y,L),v(C,I+2,M,L),v(x,I+4,_,L)}}function v(y,M,_,b){b<0&&y.x===1&&(s[M]=y.x-1),_.x===0&&_.z===0&&(s[M]=b/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hp(e.vertices,e.indices,e.radius,e.detail)}},Q0=class up extends es{constructor(e=1,i=0){let r=(1+Math.sqrt(5))/2,a=1/r,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,s,e,i),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new up(e.radius,e.detail)}},Bs=new F,zs=new F,Kl=new F,Hs=new ja,ev=class extends ct{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(Js*e),a=t.getIndex(),n=t.getAttribute("position"),s=a?a.count:n.count,o=[0,0,0],l=["a","b","c"],c=new Array(3),h={},d=[];for(let u=0;u<s;u+=3){a?(o[0]=a.getX(u),o[1]=a.getX(u+1),o[2]=a.getX(u+2)):(o[0]=u,o[1]=u+1,o[2]=u+2);let{a:p,b:g,c:v}=Hs;if(p.fromBufferAttribute(n,o[0]),g.fromBufferAttribute(n,o[1]),v.fromBufferAttribute(n,o[2]),Hs.getNormal(Kl),c[0]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,c[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,c[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,!(c[0]===c[1]||c[1]===c[2]||c[2]===c[0]))for(let f=0;f<3;f++){let m=(f+1)%3,y=c[f],M=c[m],_=Hs[l[f]],b=Hs[l[m]],w=`${y}_${M}`,C=`${M}_${y}`;C in h&&h[C]?(Kl.dot(h[C].normal)<=r&&(d.push(_.x,_.y,_.z),d.push(b.x,b.y,b.z)),h[C]=null):w in h||(h[w]={index0:o[f],index1:o[m],normal:Kl.clone()})}}for(let u in h)if(h[u]){let{index0:p,index1:g}=h[u];Bs.fromBufferAttribute(n,p),zs.fromBufferAttribute(n,g),d.push(Bs.x,Bs.y,Bs.z),d.push(zs.x,zs.y,zs.z)}this.setAttribute("position",new ke(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},mr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),a=0;e.push(0);for(let n=1;n<=t;n++)i=this.getPoint(n/t),a+=i.distanceTo(r),e.push(a),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,a=i.length,n;e?n=e:n=t*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let c=i[r],h=i[r+1]-c,d=(n-c)/h;return(r+d)/(a-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=e||(a.isVector2?new be:new F);return s.copy(n).sub(a).normalize(),s}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new F,r=[],a=[],n=[],s=new F,o=new Je;for(let u=0;u<=t;u++){let p=u/t;r[u]=this.getTangentAt(p,new F)}a[0]=new F,n[0]=new F;let l=Number.MAX_VALUE,c=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);c<=l&&(l=c,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let u=1;u<=t;u++){if(a[u]=a[u-1].clone(),n[u]=n[u-1].clone(),s.crossVectors(r[u-1],r[u]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(mt(r[u-1].dot(r[u]),-1,1));a[u].applyMatrix4(o.makeRotationAxis(s,p))}n[u].crossVectors(r[u],a[u])}if(e===!0){let u=Math.acos(mt(a[0].dot(a[t]),-1,1));u/=t,r[0].dot(s.crossVectors(a[0],a[t]))>0&&(u=-u);for(let p=1;p<=t;p++)a[p].applyMatrix4(o.makeRotationAxis(r[p],u*p)),n[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ph=class extends mr{constructor(t=0,e=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(t,e=new be){let i=e,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+t*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,u=l-this.aY;o=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return i.set(o,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},tv=class extends ph{constructor(t,e,i,r,a,n){super(t,e,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function fh(){let t=0,e=0,i=0,r=0;function a(n,s,o,l){t=n,e=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,c){a(s,o,c*(o-n),c*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,c,h,d){let u=(s-n)/c-(o-n)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+d)+(l-o)/d;u*=h,p*=h,a(s,o,u,p)},calc:function(n){let s=n*n,o=s*n;return t+e*n+i*s+r*o}}}var Xu=new F,ju=new F,Jl=new fh,Ql=new fh,ec=new fh,iv=class extends mr{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new F){let i=e,r=this.points,a=r.length,n=(a-(this.closed?0:1))*t,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,c;this.closed||s>0?l=r[(s-1)%a]:(ju.subVectors(r[0],r[1]).add(r[0]),l=ju);let h=r[s%a],d=r[(s+1)%a];if(this.closed||s+2<a?c=r[(s+2)%a]:(Xu.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=Xu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),u),g=Math.pow(h.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(c),u);g<1e-4&&(g=1),p<1e-4&&(p=g),v<1e-4&&(v=g),Jl.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,p,g,v),Ql.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,p,g,v),ec.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,p,g,v)}else this.curveType==="catmullrom"&&(Jl.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),Ql.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),ec.initCatmullRom(l.z,h.z,d.z,c.z,this.tension));return i.set(Jl.calc(o),Ql.calc(o),ec.calc(o)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new F().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function qu(t,e,i,r,a){let n=(r-e)*.5,s=(a-i)*.5,o=t*t,l=t*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*t+i}function rv(t,e){let i=1-t;return i*i*e}function av(t,e){return 2*(1-t)*t*e}function nv(t,e){return t*t*e}function kn(t,e,i,r){return rv(t,e)+av(t,i)+nv(t,r)}function sv(t,e){let i=1-t;return i*i*i*e}function ov(t,e){let i=1-t;return 3*i*i*t*e}function lv(t,e){return 3*(1-t)*t*t*e}function cv(t,e){return t*t*t*e}function Gn(t,e,i,r,a){return sv(t,e)+ov(t,i)+lv(t,r)+cv(t,a)}var dp=class extends mr{constructor(t=new be,e=new be,i=new be,r=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new be){let i=e,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(Gn(t,r.x,a.x,n.x,s.x),Gn(t,r.y,a.y,n.y,s.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hv=class extends mr{constructor(t=new F,e=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new F){let i=e,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(Gn(t,r.x,a.x,n.x,s.x),Gn(t,r.y,a.y,n.y,s.y),Gn(t,r.z,a.z,n.z,s.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pp=class extends mr{constructor(t=new be,e=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new be){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new be){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uv=class extends mr{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fp=class extends mr{constructor(t=new be,e=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new be){let i=e,r=this.v0,a=this.v1,n=this.v2;return i.set(kn(t,r.x,a.x,n.x),kn(t,r.y,a.y,n.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mp=class extends mr{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,r=this.v0,a=this.v1,n=this.v2;return i.set(kn(t,r.x,a.x,n.x),kn(t,r.y,a.y,n.y),kn(t,r.z,a.z,n.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gp=class extends mr{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new be){let i=e,r=this.points,a=(r.length-1)*t,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],c=r[n>r.length-2?r.length-1:n+1],h=r[n>r.length-3?r.length-1:n+2];return i.set(qu(s,o.x,l.x,c.x,h.x),qu(s,o.y,l.y,c.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new be().fromArray(r))}return this}},oo=Object.freeze({__proto__:null,ArcCurve:tv,CatmullRomCurve3:iv,CubicBezierCurve:dp,CubicBezierCurve3:hv,EllipseCurve:ph,LineCurve:pp,LineCurve3:uv,QuadraticBezierCurve:fp,QuadraticBezierCurve3:mp,SplineCurve:gp}),dv=class extends mr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oo[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,e)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?t*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?t*n.points.length:t,o=n.getPoints(s);for(let l=0;l<o.length;l++){let c=o[l];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new oo[r.type]().fromJSON(r))}return this}},Yu=class extends dv{constructor(t){super(),this.type="Path",this.currentPoint=new be,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new pp(this.currentPoint.clone(),new be(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let a=new fp(this.currentPoint.clone(),new be(t,e),new be(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,a,n){let s=new dp(this.currentPoint.clone(),new be(t,e),new be(i,r),new be(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new gp(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+s,e+o,i,r,a,n),this}absarc(t,e,i,r,a,n){return this.absellipse(t,e,i,i,r,a,n),this}ellipse(t,e,i,r,a,n,s,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,i,r,a,n,s,o),this}absellipse(t,e,i,r,a,n,s,o){let l=new ph(t,e,i,r,a,n,s,o);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vp=class extends Yu{constructor(t){super(t),this.uuid=an(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new Yu().fromJSON(r))}return this}};function pv(t,e,i=2){let r=e&&e.length,a=r?e[0]*i:t.length,n=xp(t,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,c;if(r&&(n=xv(t,e,n,i)),t.length>80*i){o=t[0],l=t[1];let h=o,d=l;for(let u=i;u<a;u+=i){let p=t[u],g=t[u+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Zn(n,s,i,o,l,c,0),s}function xp(t,e,i,r,a){let n;if(a===Cv(t,e,i,r)>0)for(let s=e;s<i;s+=r)n=Zu(s/r|0,t[s],t[s+1],n);else for(let s=i-r;s>=e;s-=r)n=Zu(s/r|0,t[s],t[s+1],n);return n&&tn(n,n.next)&&(Kn(n),n=n.next),n}function ma(t,e){if(!t)return t;e||(e=t);let i=t,r;do if(r=!1,!i.steiner&&(tn(i,i.next)||Ut(i.prev,i,i.next)===0)){if(Kn(i),i=e=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==e);return e}function Zn(t,e,i,r,a,n,s){if(!t)return;!s&&n&&bv(t,r,a,n);let o=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(n?mv(t,r,a,n):fv(t)){e.push(l.i,t.i,c.i),Kn(t),t=c.next,o=c.next;continue}if(t=c,t===o){s?s===1?(t=gv(ma(t),e),Zn(t,e,i,r,a,n,2)):s===2&&vv(t,e,i,r,a,n):Zn(ma(t),e,i,r,a,n,1);break}}}function fv(t){let e=t.prev,i=t,r=t.next;if(Ut(e,i,r)>=0)return!1;let a=e.x,n=i.x,s=r.x,o=e.y,l=i.y,c=r.y,h=Math.min(a,n,s),d=Math.min(o,l,c),u=Math.max(a,n,s),p=Math.max(o,l,c),g=r.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&Un(a,o,n,l,s,c,g.x,g.y)&&Ut(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function mv(t,e,i,r){let a=t.prev,n=t,s=t.next;if(Ut(a,n,s)>=0)return!1;let o=a.x,l=n.x,c=s.x,h=a.y,d=n.y,u=s.y,p=Math.min(o,l,c),g=Math.min(h,d,u),v=Math.max(o,l,c),f=Math.max(h,d,u),m=$c(p,g,e,i,r),y=$c(v,f,e,i,r),M=t.prevZ,_=t.nextZ;for(;M&&M.z>=m&&_&&_.z<=y;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=f&&M!==a&&M!==s&&Un(o,h,l,d,c,u,M.x,M.y)&&Ut(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=p&&_.x<=v&&_.y>=g&&_.y<=f&&_!==a&&_!==s&&Un(o,h,l,d,c,u,_.x,_.y)&&Ut(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=f&&M!==a&&M!==s&&Un(o,h,l,d,c,u,M.x,M.y)&&Ut(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=f&&_!==a&&_!==s&&Un(o,h,l,d,c,u,_.x,_.y)&&Ut(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function gv(t,e){let i=t;do{let r=i.prev,a=i.next.next;!tn(r,a)&&yp(r,i,i.next,a)&&$n(r,a)&&$n(a,r)&&(e.push(r.i,i.i,a.i),Kn(i),Kn(i.next),i=t=a),i=i.next}while(i!==t);return ma(i)}function vv(t,e,i,r,a,n){let s=t;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Tv(s,o)){let l=Sp(s,o);s=ma(s,s.next),l=ma(l,l.next),Zn(s,e,i,r,a,n,0),Zn(l,e,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==t)}function xv(t,e,i,r){let a=[];for(let n=0,s=e.length;n<s;n++){let o=e[n]*r,l=n<s-1?e[n+1]*r:t.length,c=xp(t,o,l,r,!1);c===c.next&&(c.steiner=!0),a.push(Ev(c))}a.sort(_v);for(let n=0;n<a.length;n++)i=yv(a[n],i);return i}function _v(t,e){let i=t.x-e.x;if(i===0&&(i=t.y-e.y,i===0)){let r=(t.next.y-t.y)/(t.next.x-t.x),a=(e.next.y-e.y)/(e.next.x-e.x);i=r-a}return i}function yv(t,e){let i=Sv(t,e);if(!i)return e;let r=Sp(i,t);return ma(r,r.next),ma(i,i.next)}function Sv(t,e){let i=e,r=t.x,a=t.y,n=-1/0,s;if(tn(t,i))return i;do{if(tn(t,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let d=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=r&&d>n&&(n=d,s=i.x<i.next.x?i:i.next,d===r))return s}i=i.next}while(i!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0;i=s;do{if(r>=i.x&&i.x>=l&&r!==i.x&&_p(a<c?r:n,a,l,c,a<c?n:r,a,i.x,i.y)){let d=Math.abs(a-i.y)/(r-i.x);$n(i,t)&&(d<h||d===h&&(i.x>s.x||i.x===s.x&&Mv(s,i)))&&(s=i,h=d)}i=i.next}while(i!==o);return s}function Mv(t,e){return Ut(t.prev,t,e.prev)<0&&Ut(e.next,t,t.next)<0}function bv(t,e,i,r){let a=t;do a.z===0&&(a.z=$c(a.x,a.y,e,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==t);a.prevZ.nextZ=null,a.prevZ=null,wv(a)}function wv(t){let e,i=1;do{let r=t,a;t=null;let n=null;for(e=0;r;){e++;let s=r,o=0;for(let c=0;c<i&&(o++,s=s.nextZ,!!s);c++);let l=i;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(a=r,r=r.nextZ,o--):(a=s,s=s.nextZ,l--),n?n.nextZ=a:t=a,a.prevZ=n,n=a;r=s}n.nextZ=null,i*=2}while(e>1);return t}function $c(t,e,i,r,a){return t=(t-i)*a|0,e=(e-r)*a|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Ev(t){let e=t,i=t;do(e.x<i.x||e.x===i.x&&e.y<i.y)&&(i=e),e=e.next;while(e!==t);return i}function _p(t,e,i,r,a,n,s,o){return(a-s)*(e-o)>=(t-s)*(n-o)&&(t-s)*(r-o)>=(i-s)*(e-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function Un(t,e,i,r,a,n,s,o){return!(t===s&&e===o)&&_p(t,e,i,r,a,n,s,o)}function Tv(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Av(t,e)&&($n(t,e)&&$n(e,t)&&Rv(t,e)&&(Ut(t.prev,t,e.prev)||Ut(t,e.prev,e))||tn(t,e)&&Ut(t.prev,t,t.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(t,e,i){return(e.y-t.y)*(i.x-e.x)-(e.x-t.x)*(i.y-e.y)}function tn(t,e){return t.x===e.x&&t.y===e.y}function yp(t,e,i,r){let a=Gs(Ut(t,e,i)),n=Gs(Ut(t,e,r)),s=Gs(Ut(i,r,t)),o=Gs(Ut(i,r,e));return!!(a!==n&&s!==o||a===0&&ks(t,i,e)||n===0&&ks(t,r,e)||s===0&&ks(i,t,r)||o===0&&ks(i,e,r))}function ks(t,e,i){return e.x<=Math.max(t.x,i.x)&&e.x>=Math.min(t.x,i.x)&&e.y<=Math.max(t.y,i.y)&&e.y>=Math.min(t.y,i.y)}function Gs(t){return t>0?1:t<0?-1:0}function Av(t,e){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==e.i&&i.next.i!==e.i&&yp(i,i.next,t,e))return!0;i=i.next}while(i!==t);return!1}function $n(t,e){return Ut(t.prev,t,t.next)<0?Ut(t,e,t.next)>=0&&Ut(t,t.prev,e)>=0:Ut(t,e,t.prev)<0||Ut(t,t.next,e)<0}function Rv(t,e){let i=t,r=!1,a=(t.x+e.x)/2,n=(t.y+e.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==t);return r}function Sp(t,e){let i=Kc(t.i,t.x,t.y),r=Kc(e.i,e.x,e.y),a=t.next,n=e.prev;return t.next=e,e.prev=t,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function Zu(t,e,i,r){let a=Kc(t,e,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function Kn(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Kc(t,e,i){return{i:t,x:e,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cv(t,e,i,r){let a=0;for(let n=e,s=i-r;n<i;n+=r)a+=(t[s]-t[n])*(t[n+1]+t[s+1]),s=n;return a}var Pv=class{static triangulate(t,e,i=2){return pv(t,e,i)}},pa=class Mp{static area(e){let i=e.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=e[a].x*e[n].y-e[n].x*e[a].y;return r*.5}static isClockWise(e){return Mp.area(e)<0}static triangulateShape(e,i){let r=[],a=[],n=[];$u(e),Ku(r,e);let s=e.length;i.forEach($u);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,Ku(r,i[l]);let o=Pv.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function $u(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function Ku(t,e){for(let i=0;i<e.length;i++)t.push(e[i].x),t.push(e[i].y)}var Lv=class bp extends ct{constructor(e=new vp([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:i},e=Array.isArray(e)?e:[e];let r=this,a=[],n=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];s(c)}this.setAttribute("position",new ke(a,3)),this.setAttribute("uv",new ke(n,2)),this.computeVertexNormals();function s(o){let l=[],c=i.curveSegments!==void 0?i.curveSegments:12,h=i.steps!==void 0?i.steps:1,d=i.depth!==void 0?i.depth:1,u=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:.2,g=i.bevelSize!==void 0?i.bevelSize:p-.1,v=i.bevelOffset!==void 0?i.bevelOffset:0,f=i.bevelSegments!==void 0?i.bevelSegments:3,m=i.extrudePath,y=i.UVGenerator!==void 0?i.UVGenerator:Iv,M,_=!1,b,w,C,x;if(m){M=m.getSpacedPoints(h),_=!0,u=!1;let ue=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(h,ue),w=new F,C=new F,x=new F}u||(f=0,p=0,g=0,v=0);let S=o.extractPoints(c),I=S.shape,L=S.holes;if(!pa.isClockWise(I)){I=I.reverse();for(let ue=0,he=L.length;ue<he;ue++){let Me=L[ue];pa.isClockWise(Me)&&(L[ue]=Me.reverse())}}function D(ue){let he=10000000000000001e-36,Me=ue[0];for(let Ie=1;Ie<=ue.length;Ie++){let Fe=Ie%ue.length,Le=ue[Fe],A=Le.x-Me.x,O=Le.y-Me.y,$=A*A+O*O,R=Math.max(Math.abs(Le.x),Math.abs(Le.y),Math.abs(Me.x),Math.abs(Me.y)),ce=he*R*R;if($<=ce){ue.splice(Fe,1),Ie--;continue}Me=Le}}D(I),L.forEach(D);let z=L.length,N=I;for(let ue=0;ue<z;ue++){let he=L[ue];I=I.concat(he)}function U(ue,he,Me){return he||at("ExtrudeGeometry: vec does not exist"),ue.clone().addScaledVector(he,Me)}let V=I.length;function j(ue,he,Me){let Ie,Fe,Le,A=ue.x-he.x,O=ue.y-he.y,$=Me.x-ue.x,R=Me.y-ue.y,ce=A*A+O*O,xe=A*R-O*$;if(Math.abs(xe)>Number.EPSILON){let we=Math.sqrt(ce),T=Math.sqrt($*$+R*R),E=he.x-O/we,B=he.y+A/we,J=Me.x-R/T,oe=Me.y+$/T,fe=((J-E)*R-(oe-B)*$)/(A*R-O*$);Ie=E+A*fe-ue.x,Fe=B+O*fe-ue.y;let Se=Ie*Ie+Fe*Fe;if(Se<=2)return new be(Ie,Fe);Le=Math.sqrt(Se/2)}else{let we=!1;A>Number.EPSILON?$>Number.EPSILON&&(we=!0):A<-Number.EPSILON?$<-Number.EPSILON&&(we=!0):Math.sign(O)===Math.sign(R)&&(we=!0),we?(Ie=-O,Fe=A,Le=Math.sqrt(ce)):(Ie=A,Fe=O,Le=Math.sqrt(ce/2))}return new be(Ie/Le,Fe/Le)}let q=[];for(let ue=0,he=N.length,Me=he-1,Ie=ue+1;ue<he;ue++,Me++,Ie++)Me===he&&(Me=0),Ie===he&&(Ie=0),q[ue]=j(N[ue],N[Me],N[Ie]);let k=[],H,W=q.concat();for(let ue=0,he=z;ue<he;ue++){let Me=L[ue];H=[];for(let Ie=0,Fe=Me.length,Le=Fe-1,A=Ie+1;Ie<Fe;Ie++,Le++,A++)Le===Fe&&(Le=0),A===Fe&&(A=0),H[Ie]=j(Me[Ie],Me[Le],Me[A]);k.push(H),W=W.concat(H)}let Z;if(f===0)Z=pa.triangulateShape(N,L);else{let ue=[],he=[];for(let Me=0;Me<f;Me++){let Ie=Me/f,Fe=p*Math.cos(Ie*Math.PI/2),Le=g*Math.sin(Ie*Math.PI/2)+v;for(let A=0,O=N.length;A<O;A++){let $=U(N[A],q[A],Le);se($.x,$.y,-Fe),Ie===0&&ue.push($)}for(let A=0,O=z;A<O;A++){let $=L[A];H=k[A];let R=[];for(let ce=0,xe=$.length;ce<xe;ce++){let we=U($[ce],H[ce],Le);se(we.x,we.y,-Fe),Ie===0&&R.push(we)}Ie===0&&he.push(R)}}Z=pa.triangulateShape(ue,he)}let ee=Z.length,te=g+v;for(let ue=0;ue<V;ue++){let he=u?U(I[ue],W[ue],te):I[ue];_?(C.copy(b.normals[0]).multiplyScalar(he.x),w.copy(b.binormals[0]).multiplyScalar(he.y),x.copy(M[0]).add(C).add(w),se(x.x,x.y,x.z)):se(he.x,he.y,0)}for(let ue=1;ue<=h;ue++)for(let he=0;he<V;he++){let Me=u?U(I[he],W[he],te):I[he];_?(C.copy(b.normals[ue]).multiplyScalar(Me.x),w.copy(b.binormals[ue]).multiplyScalar(Me.y),x.copy(M[ue]).add(C).add(w),se(x.x,x.y,x.z)):se(Me.x,Me.y,d/h*ue)}for(let ue=f-1;ue>=0;ue--){let he=ue/f,Me=p*Math.cos(he*Math.PI/2),Ie=g*Math.sin(he*Math.PI/2)+v;for(let Fe=0,Le=N.length;Fe<Le;Fe++){let A=U(N[Fe],q[Fe],Ie);se(A.x,A.y,d+Me)}for(let Fe=0,Le=L.length;Fe<Le;Fe++){let A=L[Fe];H=k[Fe];for(let O=0,$=A.length;O<$;O++){let R=U(A[O],H[O],Ie);_?se(R.x,R.y+M[h-1].y,M[h-1].x+Me):se(R.x,R.y,d+Me)}}}re(),G();function re(){let ue=a.length/3;if(u){let he=0,Me=V*he;for(let Ie=0;Ie<ee;Ie++){let Fe=Z[Ie];_e(Fe[2]+Me,Fe[1]+Me,Fe[0]+Me)}he=h+f*2,Me=V*he;for(let Ie=0;Ie<ee;Ie++){let Fe=Z[Ie];_e(Fe[0]+Me,Fe[1]+Me,Fe[2]+Me)}}else{for(let he=0;he<ee;he++){let Me=Z[he];_e(Me[2],Me[1],Me[0])}for(let he=0;he<ee;he++){let Me=Z[he];_e(Me[0]+V*h,Me[1]+V*h,Me[2]+V*h)}}r.addGroup(ue,a.length/3-ue,0)}function G(){let ue=a.length/3,he=0;ae(N,he),he+=N.length;for(let Me=0,Ie=L.length;Me<Ie;Me++){let Fe=L[Me];ae(Fe,he),he+=Fe.length}r.addGroup(ue,a.length/3-ue,1)}function ae(ue,he){let Me=ue.length;for(;--Me>=0;){let Ie=Me,Fe=Me-1;Fe<0&&(Fe=ue.length-1);for(let Le=0,A=h+f*2;Le<A;Le++){let O=V*Le,$=V*(Le+1),R=he+Ie+O,ce=he+Fe+O,xe=he+Fe+$,we=he+Ie+$;Ae(R,ce,xe,we)}}}function se(ue,he,Me){l.push(ue),l.push(he),l.push(Me)}function _e(ue,he,Me){de(ue),de(he),de(Me);let Ie=a.length/3,Fe=y.generateTopUV(r,a,Ie-3,Ie-2,Ie-1);Ne(Fe[0]),Ne(Fe[1]),Ne(Fe[2])}function Ae(ue,he,Me,Ie){de(ue),de(he),de(Ie),de(he),de(Me),de(Ie);let Fe=a.length/3,Le=y.generateSideWallUV(r,a,Fe-6,Fe-3,Fe-2,Fe-1);Ne(Le[0]),Ne(Le[1]),Ne(Le[3]),Ne(Le[1]),Ne(Le[2]),Ne(Le[3])}function de(ue){a.push(l[ue*3+0]),a.push(l[ue*3+1]),a.push(l[ue*3+2])}function Ne(ue){n.push(ue.x),n.push(ue.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return Dv(i,r,e)}static fromJSON(e,i){let r=[];for(let n=0,s=e.shapes.length;n<s;n++){let o=i[e.shapes[n]];r.push(o)}let a=e.options.extrudePath;return a!==void 0&&(e.options.extrudePath=new oo[a.type]().fromJSON(a)),new bp(r,e.options)}},Iv={generateTopUV:function(t,e,i,r,a){let n=e[i*3],s=e[i*3+1],o=e[r*3],l=e[r*3+1],c=e[a*3],h=e[a*3+1];return[new be(n,s),new be(o,l),new be(c,h)]},generateSideWallUV:function(t,e,i,r,a,n){let s=e[i*3],o=e[i*3+1],l=e[i*3+2],c=e[r*3],h=e[r*3+1],d=e[r*3+2],u=e[a*3],p=e[a*3+1],g=e[a*3+2],v=e[n*3],f=e[n*3+1],m=e[n*3+2];return Math.abs(o-h)<Math.abs(s-c)?[new be(s,1-l),new be(c,1-d),new be(u,1-g),new be(v,1-m)]:[new be(o,1-l),new be(h,1-d),new be(p,1-g),new be(f,1-m)]}};function Dv(t,e,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let n=t[r];i.shapes.push(n.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},e),e.extrudePath!==void 0&&(i.options.extrudePath=e.extrudePath.toJSON()),i}var mh=class wp extends es{constructor(e=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,e,i),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new wp(e.radius,e.detail)}},Fv=class Ep extends ct{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=mt(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],c=[],h=1/i,d=new F,u=new be,p=new F,g=new F,v=new F,f=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:f=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=m*1,p.y=-f,p.z=m*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:f=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=m*1,p.y=-f,p.z=m*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let y=0;y<=i;y++){let M=r+y*h*a,_=Math.sin(M),b=Math.cos(M);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*_,d.y=e[w].y,d.z=e[w].x*b,s.push(d.x,d.y,d.z),u.x=y/i,u.y=w/(e.length-1),o.push(u.x,u.y);let C=l[3*w+0]*_,x=l[3*w+1],S=l[3*w+0]*b;c.push(C,x,S)}}for(let y=0;y<i;y++)for(let M=0;M<e.length-1;M++){let _=M+y*e.length,b=_,w=_+e.length,C=_+e.length+1,x=_+1;n.push(b,w,x),n.push(C,x,w)}this.setIndex(n),this.setAttribute("position",new ke(s,3)),this.setAttribute("uv",new ke(o,2)),this.setAttribute("normal",new ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ep(e.points,e.segments,e.phiStart,e.phiLength)}},Ov=class Tp extends es{constructor(e=1,i=0){let r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,e,i),this.type="OctahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new Tp(e.radius,e.detail)}},Bi=class Ap extends ct{constructor(e=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:a};let n=e/2,s=i/2,o=Math.floor(r),l=Math.floor(a),c=o+1,h=l+1,d=e/o,u=i/l,p=[],g=[],v=[],f=[];for(let m=0;m<h;m++){let y=m*u-s;for(let M=0;M<c;M++){let _=M*d-n;g.push(_,-y,0),v.push(0,0,1),f.push(M/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let M=y+c*m,_=y+c*(m+1),b=y+1+c*(m+1),w=y+1+c*m;p.push(M,_,w),p.push(_,b,w)}this.setIndex(p),this.setAttribute("position",new ke(g,3)),this.setAttribute("normal",new ke(v,3)),this.setAttribute("uv",new ke(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ap(e.width,e.height,e.widthSegments,e.heightSegments)}},gh=class Rp extends ct{constructor(e=.5,i=1,r=32,a=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:n,thetaLength:s},r=Math.max(3,r),a=Math.max(1,a);let o=[],l=[],c=[],h=[],d=e,u=(i-e)/a,p=new F,g=new be;for(let v=0;v<=a;v++){for(let f=0;f<=r;f++){let m=n+f/r*s;p.x=d*Math.cos(m),p.y=d*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/i+1)/2,g.y=(p.y/i+1)/2,h.push(g.x,g.y)}d+=u}for(let v=0;v<a;v++){let f=v*(r+1);for(let m=0;m<r;m++){let y=m+f,M=y,_=y+r+1,b=y+r+2,w=y+1;o.push(M,_,w),o.push(_,b,w)}}this.setIndex(o),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rp(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Nv=class Cp extends ct{constructor(e=new vp([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:i};let r=[],a=[],n=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(n,3)),this.setAttribute("uv",new ke(s,2));function c(h){let d=a.length/3,u=h.extractPoints(i),p=u.shape,g=u.holes;pa.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,m=g.length;f<m;f++){let y=g[f];pa.isClockWise(y)===!0&&(g[f]=y.reverse())}let v=pa.triangulateShape(p,g);for(let f=0,m=g.length;f<m;f++){let y=g[f];p=p.concat(y)}for(let f=0,m=p.length;f<m;f++){let y=p[f];a.push(y.x,y.y,0),n.push(0,0,1),s.push(y.x,y.y)}for(let f=0,m=v.length;f<m;f++){let y=v[f],M=y[0]+d,_=y[1]+d,b=y[2]+d;r.push(M,_,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),i=this.parameters.shapes;return Uv(i,e)}static fromJSON(e,i){let r=[];for(let a=0,n=e.shapes.length;a<n;a++){let s=i[e.shapes[a]];r.push(s)}return new Cp(r,e.curveSegments)}};function Uv(t,e){if(e.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let a=t[i];e.shapes.push(a.uuid)}else e.shapes.push(t.uuid);return e}var vh=class Pp extends ct{constructor(e=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),c=0,h=[],d=new F,u=new F,p=[],g=[],v=[],f=[];for(let m=0;m<=r;m++){let y=[],M=m/r,_=s+M*o,b=e*Math.cos(_),w=Math.sqrt(e*e-b*b),C=0;m===0&&s===0?C=.5/i:m===r&&l===Math.PI&&(C=-.5/i);for(let x=0;x<=i;x++){let S=x/i,I=a+S*n;d.x=-w*Math.cos(I),d.y=b,d.z=w*Math.sin(I),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),f.push(S+C,1-M),y.push(c++)}h.push(y)}for(let m=0;m<r;m++)for(let y=0;y<i;y++){let M=h[m][y+1],_=h[m][y],b=h[m+1][y],w=h[m+1][y+1];(m!==0||s>0)&&p.push(M,_,w),(m!==r-1||l<Math.PI)&&p.push(_,b,w)}this.setIndex(p),this.setAttribute("position",new ke(g,3)),this.setAttribute("normal",new ke(v,3)),this.setAttribute("uv",new ke(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pp(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Bv=class Lp extends es{constructor(e=1,i=0){let r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];super(r,a,e,i),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new Lp(e.radius,e.detail)}},zv=class Ip extends ct{constructor(e=1,i=.4,r=12,a=48,n=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:r,tubularSegments:a,arc:n,thetaStart:s,thetaLength:o},r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=new F,p=new F,g=new F;for(let v=0;v<=r;v++){let f=s+v/r*o;for(let m=0;m<=a;m++){let y=m/a*n;p.x=(e+i*Math.cos(f))*Math.cos(y),p.y=(e+i*Math.cos(f))*Math.sin(y),p.z=i*Math.sin(f),c.push(p.x,p.y,p.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),g.subVectors(p,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/a),d.push(v/r)}}for(let v=1;v<=r;v++)for(let f=1;f<=a;f++){let m=(a+1)*v+f-1,y=(a+1)*(v-1)+f-1,M=(a+1)*(v-1)+f,_=(a+1)*v+f;l.push(m,y,_),l.push(y,M,_)}this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ip(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Hv=class Dp extends ct{constructor(e=1,i=.4,r=64,a=8,n=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:i,tubularSegments:r,radialSegments:a,p:n,q:s},r=Math.floor(r),a=Math.floor(a);let o=[],l=[],c=[],h=[],d=new F,u=new F,p=new F,g=new F,v=new F,f=new F,m=new F;for(let M=0;M<=r;++M){let _=M/r*n*Math.PI*2;y(_,n,s,e,p),y(_+.01,n,s,e,g),f.subVectors(g,p),m.addVectors(g,p),v.crossVectors(f,m),m.crossVectors(v,f),v.normalize(),m.normalize();for(let b=0;b<=a;++b){let w=b/a*Math.PI*2,C=-i*Math.cos(w),x=i*Math.sin(w);d.x=p.x+(C*m.x+x*v.x),d.y=p.y+(C*m.y+x*v.y),d.z=p.z+(C*m.z+x*v.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(M/r),h.push(b/a)}}for(let M=1;M<=r;M++)for(let _=1;_<=a;_++){let b=(a+1)*(M-1)+(_-1),w=(a+1)*M+(_-1),C=(a+1)*M+_,x=(a+1)*(M-1)+_;o.push(b,w,x),o.push(w,C,x)}this.setIndex(o),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(h,2));function y(M,_,b,w,C){let x=Math.cos(M),S=Math.sin(M),I=b/_*M,L=Math.cos(I);C.x=w*(2+L)*.5*x,C.y=w*(2+L)*S*.5,C.z=w*Math.sin(I)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dp(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},kv=class Fp extends ct{constructor(e=new mp(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:i,radius:r,radialSegments:a,closed:n};let s=e.computeFrenetFrames(i,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new F,l=new F,c=new be,h=new F,d=[],u=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new ke(d,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(p,2));function v(){for(let M=0;M<i;M++)f(M);f(n===!1?i:0),y(),m()}function f(M){h=e.getPointAt(M/i,h);let _=s.normals[M],b=s.binormals[M];for(let w=0;w<=a;w++){let C=w/a*Math.PI*2,x=Math.sin(C),S=-Math.cos(C);l.x=S*_.x+x*b.x,l.y=S*_.y+x*b.y,l.z=S*_.z+x*b.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+r*l.x,o.y=h.y+r*l.y,o.z=h.z+r*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=i;M++)for(let _=1;_<=a;_++){let b=(a+1)*(M-1)+(_-1),w=(a+1)*M+(_-1),C=(a+1)*M+_,x=(a+1)*(M-1)+_;g.push(b,w,x),g.push(w,C,x)}}function y(){for(let M=0;M<=i;M++)for(let _=0;_<=a;_++)c.x=M/i,c.y=_/a,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Fp(new oo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Gv=class extends ct{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],i=new Set,r=new F,a=new F;if(t.index!==null){let n=t.attributes.position,s=t.index,o=t.groups;o.length===0&&(o=[{start:0,count:s.count,materialIndex:0}]);for(let l=0,c=o.length;l<c;++l){let h=o[l],d=h.start,u=h.count;for(let p=d,g=d+u;p<g;p+=3)for(let v=0;v<3;v++){let f=s.getX(p+v),m=s.getX(p+(v+1)%3);r.fromBufferAttribute(n,f),a.fromBufferAttribute(n,m),Ju(r,a,i)===!0&&(e.push(r.x,r.y,r.z),e.push(a.x,a.y,a.z))}}}else{let n=t.attributes.position;for(let s=0,o=n.count/3;s<o;s++)for(let l=0;l<3;l++){let c=3*s+l,h=3*s+(l+1)%3;r.fromBufferAttribute(n,c),a.fromBufferAttribute(n,h),Ju(r,a,i)===!0&&(e.push(r.x,r.y,r.z),e.push(a.x,a.y,a.z))}}this.setAttribute("position",new ke(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Ju(t,e,i){let r=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`,a=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`;return i.has(r)===!0||i.has(a)===!0?!1:(i.add(r),i.add(a),!0)}var mE=Object.freeze({__proto__:null,BoxGeometry:Mi,CapsuleGeometry:$0,CircleGeometry:K0,ConeGeometry:J0,CylinderGeometry:mo,DodecahedronGeometry:Q0,EdgesGeometry:ev,ExtrudeGeometry:Lv,IcosahedronGeometry:mh,LatheGeometry:Fv,OctahedronGeometry:Ov,PlaneGeometry:Bi,PolyhedronGeometry:es,RingGeometry:gh,ShapeGeometry:Nv,SphereGeometry:vh,TetrahedronGeometry:Bv,TorusGeometry:zv,TorusKnotGeometry:Hv,TubeGeometry:kv,WireframeGeometry:Gv});function rn(t){let e={};for(let i in t){e[i]={};for(let r in t[i]){let a=t[i][r];if(Qu(a))a.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=a.clone();else if(Array.isArray(a))if(Qu(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();e[i][r]=n}else e[i][r]=a.slice();else e[i][r]=a}}return e}function wi(t){let e={};for(let i=0;i<t.length;i++){let r=rn(t[i]);for(let a in r)e[a]=r[a]}return e}function Qu(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Vv(t){let e=[];for(let i=0;i<t.length;i++)e.push(t[i].clone());return e}function Op(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var Wv={clone:rn,merge:wi},Xv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nt=class extends Yr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xv,this.fragmentShader=jv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rn(t.uniforms),this.uniformsGroups=Vv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new tt().setHex(r.value);break;case"v2":this.uniforms[i].value=new be().fromArray(r.value);break;case"v3":this.uniforms[i].value=new F().fromArray(r.value);break;case"v4":this.uniforms[i].value=new xt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ut().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Je().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qv=class extends nt{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gr=class extends Yr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Yv=class extends Yr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=s0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zv=class extends Yr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ka(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function tc(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}var ts=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],a=e[i-1];i:{e:{let n;t:{r:if(!(t<r)){for(let s=i+2;;){if(r===void 0){if(t<a)break r;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=e[++i],t<r)break e}n=e.length;break t}if(!(t>=a)){let s=e[1];t<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=e[--i-1],t>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;t<e[s]?n=s:i=s+1}if(r=e[i],a=e[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=t*r;for(let n=0;n!==r;++n)e[n]=i[a+n];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$v=class extends ts{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yu,endingEnd:yu}}intervalChanged_(t,e,i){let r=this.parameterPositions,a=t-2,n=t+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case Su:a=t,s=2*e-i;break;case Mu:a=r.length-2,s=e+r[a]-r[a+1];break;default:a=t,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Su:n=t,o=2*i-e;break;case Mu:n=1,o=i+r[1]-r[0];break;default:n=t-1,o=e}let l=(i-e)*.5,c=this.valueSize;this._weightPrev=l/(e-s),this._weightNext=l/(o-i),this._offsetPrev=a*c,this._offsetNext=n*c}interpolate_(t,e,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s,l=o-s,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-e)/(r-e),g=p*p,v=g*p,f=-d*v+2*d*g-d*p,m=(1+d)*v+(-1.5-2*d)*g+(-.5+d)*p+1,y=(-1-u)*v+(1.5+u)*g+.5*p,M=u*v-u*g;for(let _=0;_!==s;++_)a[_]=f*n[c+_]+m*n[l+_]+y*n[o+_]+M*n[h+_];return a}},Kv=class extends ts{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s,l=o-s,c=(i-e)/(r-e),h=1-c;for(let d=0;d!==s;++d)a[d]=n[l+d]*h+n[o+d]*c;return a}},Jv=class extends ts{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Qv=class extends ts{interpolate_(t,e,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s,l=o-s,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(i-e)/(r-e),g=1-p;for(let v=0;v!==s;++v)a[v]=n[l+v]*g+n[o+v]*p;return a}let d=s*2,u=t-1;for(let p=0;p!==s;++p){let g=n[l+p],v=n[o+p],f=u*d+p*2,m=h[f],y=h[f+1],M=t*d+p*2,_=c[M],b=c[M+1],w=t1(i,e,m,_,r);a[p]=Np(w,g,y,b,v)}return a}};function Np(t,e,i,r,a){let n=1-t;return n*n*n*e+3*n*n*t*i+3*n*t*t*r+t*t*t*a}function e1(t,e,i,r,a){let n=1-t;return 3*n*n*(i-e)+6*n*t*(r-i)+3*t*t*(a-r)}function t1(t,e,i,r,a){let n=(t-e)/(a-e);for(let s=0;s<8;s++){let o=Np(n,e,i,r,a)-t;if(Math.abs(o)<1e-10)break;let l=e1(n,e,i,r,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}var vr=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ka(e,this.TimeBufferType),this.values=ka(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ka(t.times,Array),values:ka(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),tc(t.settings)&&(i.settings={inTangents:ka(t.settings.inTangents,Array),outTangents:ka(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Jv(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Kv(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $v(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qv(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ao:e=this.InterpolantFactoryMethodDiscrete;break;case jc:e=this.InterpolantFactoryMethodLinear;break;case Rl:e=this.InterpolantFactoryMethodSmooth;break;case _u:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return rt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ao;case this.InterpolantFactoryMethodLinear:return jc;case this.InterpolantFactoryMethodSmooth:return Rl;case this.InterpolantFactoryMethodBezier:return _u}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;tc(this.settings)&&(ed(this.settings.inTangents,t),ed(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<t;)++a;for(;n!==-1&&i[n]>e;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,a=i.length;a===0&&(at("KeyframeTrack: Track is empty.",this),t=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){at("KeyframeTrack: Time is not a valid number.",this,s,o),t=!1;break}if(n!==null&&n>o){at("KeyframeTrack: Out of order keys.",this,s,o,n),t=!1;break}n=o}if(r!==void 0&&v0(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){at("KeyframeTrack: Value is not a valid number.",this,s,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Rl,a=t.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=t[s],c=t[s+1];if(l!==c&&(s!==1||l!==t[0]))if(r)o=!0;else{let h=s*i,d=h-i,u=h+i;for(let p=0;p!==i;++p){let g=e[h+p];if(g!==e[d+p]||g!==e[u+p]){o=!0;break}}}if(o){if(s!==n){t[n]=t[s];let h=s*i,d=n*i;for(let u=0;u!==i;++u)e[d+u]=e[h+u]}++n}}if(a>0){t[n]=t[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)e[o+l]=e[s+l];++n}return n!==t.length?(this.times=t.slice(0,n),this.values=e.slice(0,n*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,tc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function ed(t,e){for(let i=0,r=t.length;i!==r;i+=2)t[i]*=e}vr.prototype.ValueTypeName="";vr.prototype.TimeBufferType=Float32Array;vr.prototype.ValueBufferType=Float32Array;vr.prototype.DefaultInterpolation=jc;var is=class extends vr{constructor(t,e,i){super(t,e,i)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=ao;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var i1=class extends vr{constructor(t,e,i,r){super(t,e,i,r)}};i1.prototype.ValueTypeName="color";var r1=class extends vr{constructor(t,e,i,r){super(t,e,i,r)}};r1.prototype.ValueTypeName="number";var a1=class extends ts{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-e)/(r-e),l=t*s;for(let c=l+s;l!==c;l+=4)$t.slerpFlat(a,0,n,l-s,n,l,o);return a}},Up=class extends vr{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new a1(this.times,this.values,this.getValueSize(),t)}};Up.prototype.ValueTypeName="quaternion";Up.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends vr{constructor(t,e,i){super(t,e,i)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=ao;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var n1=class extends vr{constructor(t,e,i,r){super(t,e,i,r)}};n1.prototype.ValueTypeName="vector";var ic={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(td(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!td(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function td(t){try{let e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var s1=class{constructor(t,e,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){s++,a===!1&&r.onStart!==void 0&&r.onStart(c,n,s),a=!0},this.itemEnd=function(c){n++,r.onProgress!==void 0&&r.onProgress(c,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],p=l[h+1];if(u.global&&(u.lastIndex=0),u.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},o1=new s1,xh=class{constructor(t){this.manager=t!==void 0?t:o1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,a){i.load(t,r,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};xh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ga=new WeakMap,l1=class extends xh{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let a=this,n=ic.get(`image:${t}`);if(n!==void 0){if(n.complete===!0)a.manager.itemStart(t),setTimeout(function(){e&&e(n),a.manager.itemEnd(t)},0);else{let h=Ga.get(n);h===void 0&&(h=[],Ga.set(n,h)),h.push({onLoad:e,onError:r})}return n}let s=qn("img");function o(){c(),e&&e(this);let h=Ga.get(this)||[];for(let d=0;d<h.length;d++){let u=h[d];u.onLoad&&u.onLoad(this)}Ga.delete(this),a.manager.itemEnd(t)}function l(h){c(),r&&r(h),ic.remove(`image:${t}`);let d=Ga.get(this)||[];for(let u=0;u<d.length;u++){let p=d[u];p.onError&&p.onError(h)}Ga.delete(this),a.manager.itemError(t),a.manager.itemEnd(t)}function c(){s.removeEventListener("load",o,!1),s.removeEventListener("error",l,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),ic.add(`image:${t}`,s),a.manager.itemStart(t),s.src=t,s}};var Bp=class extends xh{constructor(t){super(t)}load(t,e,i,r){let a=new xi,n=new l1(this.manager);return n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(t,function(s){a.image=s,a.needsUpdate=!0,e!==void 0&&e(a)},i,r),a}};var gE=new Je,vE=new F,xE=new F;var Vs=new F,Ws=new $t,lr=new F,va=class extends Ti{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Vs,Ws,lr),lr.x===1&&lr.y===1&&lr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vs,Ws,lr.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Vs,Ws,lr),lr.x===1&&lr.y===1&&lr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vs,Ws,lr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Wr=new F,id=new be,rd=new be,Jt=class extends va{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yc*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wr.x,Wr.y).multiplyScalar(-t/Wr.z),Wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wr.x,Wr.y).multiplyScalar(-t/Wr.z)}getViewSize(t,e){return this.getViewBounds(t,id,rd),e.subVectors(rd,id)}setViewOffset(t,e,i,r,a,n){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Js*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,e-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=t*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var zp=class extends va{constructor(t=-1,e=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-t,n=i+t,s=r+e,o=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var go=class extends ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var _E=new Je,yE=new Je,SE=new Je;var Va=-90,Wa=1,_h=class extends Ti{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Jt(Va,Wa,t,e);r.layers=this.layers,this.add(r);let a=new Jt(Va,Wa,t,e);a.layers=this.layers,this.add(a);let n=new Jt(Va,Wa,t,e);n.layers=this.layers,this.add(n);let s=new Jt(Va,Wa,t,e);s.layers=this.layers,this.add(s);let o=new Jt(Va,Wa,t,e);o.layers=this.layers,this.add(o);let l=new Jt(Va,Wa,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,a,n,s,o]=e;for(let l of e)this.remove(l);if(t===Qi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===so)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,c]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,1,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,n),t.setRenderTarget(i,2,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,3,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,4,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(h,d,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},c1=class extends Jt{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ME=new F,bE=new $t,wE=new F,EE=new F,TE=new F;var AE=new F,RE=new $t,CE=new F,PE=new F;var yh="\\[\\]\\.:\\/",h1=new RegExp("["+yh+"]","g"),Sh="[^"+yh+"]",u1="[^"+yh.replace("\\.","")+"]",d1=/((?:WC+[\/:])*)/.source.replace("WC",Sh),p1=/(WCOD+)?/.source.replace("WCOD",u1),f1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),m1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),g1=new RegExp("^"+d1+p1+f1+m1+"$"),v1=["material","materials","bones","map"],x1=class{constructor(t,e,i){let r=i||kt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},kt=class Ya{constructor(e,i,r){this.path=i,this.parsedPath=r||Ya.parseTrackName(i),this.node=Ya.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,i,r){return e&&e.isAnimationObjectGroup?new Ya.Composite(e,i,r):new Ya(e,i,r)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(h1,"")}static parseTrackName(e){let i=g1.exec(e);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);v1.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return r}static findNode(e,i){if(i===void 0||i===""||i==="."||i===-1||i===e.name||i===e.uuid)return e;if(e.skeleton){let r=e.skeleton.getBoneByName(i);if(r!==void 0)return r}if(e.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,i){e[i]=this.targetObject[this.propertyName]}_getValue_array(e,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)e[i++]=r[a]}_getValue_arrayElement(e,i){e[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,i){this.resolvedProperty.toArray(e,i)}_setValue_direct(e,i){this.targetObject[this.propertyName]=e[i]}_setValue_direct_setNeedsUpdate(e,i){this.targetObject[this.propertyName]=e[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,i){this.targetObject[this.propertyName]=e[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=e[i++]}_setValue_array_setNeedsUpdate(e,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=e[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=e[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,i){this.resolvedProperty[this.propertyIndex]=e[i]}_setValue_arrayElement_setNeedsUpdate(e,i){this.resolvedProperty[this.propertyIndex]=e[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,i){this.resolvedProperty[this.propertyIndex]=e[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,i){this.resolvedProperty.fromArray(e,i)}_setValue_fromArray_setNeedsUpdate(e,i){this.resolvedProperty.fromArray(e,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,i){this.resolvedProperty.fromArray(e,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,i){this.bind(),this.getValue(e,i)}_setValue_unbound(e,i){this.bind(),this.setValue(e,i)}bind(){let e=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(e||(e=Ya.findNode(this.rootNode,i.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let c=i.objectIndex;switch(r){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[r]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[r]}if(c!==void 0){if(e[c]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let s=e[a];if(s===void 0){let c=i.nodeName;at("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[n]!==void 0&&(n=e.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=x1;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var LE=new Float32Array(1);var ad=new Je,Hp=class{constructor(t,e,i=0,r=1/0){this.ray=new fr(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new dh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):at("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ad.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ad),this}intersectObject(t,e=!0,i=[]){return Jc(t,this,i,e),i.sort(nd),i}intersectObjects(t,e=!0,i=[]){for(let r=0,a=t.length;r<a;r++)Jc(t[r],this,i,e);return i.sort(nd),i}};function nd(t,e){return t.distance-e.distance}function Jc(t,e,i,r){let a=!0;if(t.layers.test(e.layers)&&t.raycast(e,i)===!1&&(a=!1),a===!0&&r===!0){let n=t.children;for(let s=0,o=n.length;s<o;s++)Jc(n[s],e,i,!0)}}var _1=class{constructor(e,i,r,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,i=0){for(let r=0;r<4;r++)this.elements[r]=e[r+i];return this}set(e,i,r,a){let n=this.elements;return n[0]=e,n[2]=i,n[1]=r,n[3]=a,this}};_1.prototype.isMatrix2=!0;var sd=new be,kp=class{constructor(t=new be(1/0,1/0),e=new be(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=sd.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sd).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},DE=new F,FE=new F,OE=new F,NE=new F,UE=new F,BE=new F,zE=new F;var HE=new F;var kE=new F,GE=new Je,VE=new Je;var WE=new F,XE=new tt,jE=new tt;var qE=new F,YE=new F,ZE=new F;var $E=new F,KE=new va;var JE=new _i;var QE=new F;function od(t,e,i,r){let a=y1(r);switch(i){case kd:return t*e;case jr:return t*e/a.components*a.byteLength;case sh:return t*e/a.components*a.byteLength;case ji:return t*e*2/a.components*a.byteLength;case oh:return t*e*2/a.components*a.byteLength;case fo:return t*e*3/a.components*a.byteLength;case ci:return t*e*4/a.components*a.byteLength;case lh:return t*e*4/a.components*a.byteLength;case Ys:case Zs:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case $s:case Ks:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case vc:case _c:return Math.max(t,16)*Math.max(e,8)/4;case gc:case xc:return Math.max(t,8)*Math.max(e,8)/2;case yc:case Sc:case bc:case wc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Mc:case io:case Ec:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Fc:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case zc:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Hc:case kc:case Gc:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Vc:case Wc:return Math.ceil(t/4)*Math.ceil(e/4)*8;case ro:case Xc:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function y1(t){switch(t){case Xi:case Bd:return{byteLength:1,components:1};case Xn:case zd:case Bt:return{byteLength:2,components:1};case ah:case nh:return{byteLength:2,components:4};case pr:case rh:case Ji:return{byteLength:4,components:1};case Hd:case po:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Gp(){let t=null,e=!1,i=null,r=null;function a(n,s){r=t.requestAnimationFrame(a),i(n,s)}return{start:function(){e!==!0&&i!==null&&t!==null&&(r=t.requestAnimationFrame(a),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(n){i=n},setContext:function(n){t=n}}}function S1(t){let e=new WeakMap;function i(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function r(o,l,c){let h=l.array,d=l.updateRanges;if(t.bindBuffer(c,o),d.length===0)t.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let v=d[p];t.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,i(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,o,l),c.version=o.version}}return{get:a,remove:n,update:s}}var M1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b1=`#ifdef USE_ALPHAHASH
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
#endif`,w1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R1=`#ifdef USE_AOMAP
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
#endif`,C1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P1=`#ifdef USE_BATCHING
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
#endif`,L1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O1=`#ifdef USE_IRIDESCENCE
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
#endif`,N1=`#ifdef USE_BUMPMAP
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
#endif`,U1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,V1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,W1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,X1=`#define PI 3.141592653589793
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
} // validated`,j1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,q1=`vec3 transformedNormal = objectNormal;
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
#endif`,Y1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J1="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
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
#endif`,nx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cx=`#ifdef USE_GRADIENTMAP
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
}`,hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,px=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_x=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,yx=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,Sx=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Mx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wx=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,Ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Px=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ix=`#if defined( USE_POINTS_UV )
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
#endif`,Dx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bx=`#ifdef USE_MORPHTARGETS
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
#endif`,zx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xx=`#ifdef USE_NORMALMAP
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
#endif`,jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,n_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o_=`float getShadowMask() {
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
}`,l_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c_=`#ifdef USE_SKINNING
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
#endif`,h_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u_=`#ifdef USE_SKINNING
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
#endif`,d_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g_=`#ifdef USE_TRANSMISSION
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
#endif`,v_=`#ifdef USE_TRANSMISSION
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
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,__=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b_=`uniform sampler2D t2D;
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
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`#include <common>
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
}`,C_=`#if DEPTH_PACKING == 3200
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
}`,P_=`#define DISTANCE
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
}`,L_=`#define DISTANCE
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`uniform float scale;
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
}`,O_=`uniform vec3 diffuse;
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
}`,N_=`#include <common>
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
}`,U_=`uniform vec3 diffuse;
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
}`,B_=`#define LAMBERT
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
}`,z_=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,H_=`#define MATCAP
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
}`,k_=`#define MATCAP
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
}`,G_=`#define NORMAL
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
}`,V_=`#define NORMAL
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
}`,W_=`#define PHONG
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
}`,X_=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,j_=`#define STANDARD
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
}`,q_=`#define STANDARD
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
}`,Y_=`#define TOON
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
}`,Z_=`#define TOON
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
}`,$_=`uniform float size;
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
}`,K_=`uniform vec3 diffuse;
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
}`,J_=`#include <common>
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
}`,Q_=`uniform vec3 color;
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
}`,ey=`uniform float rotation;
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
}`,ty=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:M1,alphahash_pars_fragment:b1,alphamap_fragment:w1,alphamap_pars_fragment:E1,alphatest_fragment:T1,alphatest_pars_fragment:A1,aomap_fragment:R1,aomap_pars_fragment:C1,batching_pars_vertex:P1,batching_vertex:L1,begin_vertex:I1,beginnormal_vertex:D1,bsdfs:F1,iridescence_fragment:O1,bumpmap_pars_fragment:N1,clipping_planes_fragment:U1,clipping_planes_pars_fragment:B1,clipping_planes_pars_vertex:z1,clipping_planes_vertex:H1,color_fragment:k1,color_pars_fragment:G1,color_pars_vertex:V1,color_vertex:W1,common:X1,cube_uv_reflection_fragment:j1,defaultnormal_vertex:q1,displacementmap_pars_vertex:Y1,displacementmap_vertex:Z1,emissivemap_fragment:$1,emissivemap_pars_fragment:K1,colorspace_fragment:J1,colorspace_pars_fragment:Q1,envmap_fragment:ex,envmap_common_pars_fragment:tx,envmap_pars_fragment:ix,envmap_pars_vertex:rx,envmap_physical_pars_fragment:fx,envmap_vertex:ax,fog_vertex:nx,fog_pars_vertex:sx,fog_fragment:ox,fog_pars_fragment:lx,gradientmap_pars_fragment:cx,lightmap_pars_fragment:hx,lights_lambert_fragment:ux,lights_lambert_pars_fragment:dx,lights_pars_begin:px,lights_toon_fragment:mx,lights_toon_pars_fragment:gx,lights_phong_fragment:vx,lights_phong_pars_fragment:xx,lights_physical_fragment:_x,lights_physical_pars_fragment:yx,lights_fragment_begin:Sx,lights_fragment_maps:Mx,lights_fragment_end:bx,lightprobes_pars_fragment:wx,logdepthbuf_fragment:Ex,logdepthbuf_pars_fragment:Tx,logdepthbuf_pars_vertex:Ax,logdepthbuf_vertex:Rx,map_fragment:Cx,map_pars_fragment:Px,map_particle_fragment:Lx,map_particle_pars_fragment:Ix,metalnessmap_fragment:Dx,metalnessmap_pars_fragment:Fx,morphinstance_vertex:Ox,morphcolor_vertex:Nx,morphnormal_vertex:Ux,morphtarget_pars_vertex:Bx,morphtarget_vertex:zx,normal_fragment_begin:Hx,normal_fragment_maps:kx,normal_pars_fragment:Gx,normal_pars_vertex:Vx,normal_vertex:Wx,normalmap_pars_fragment:Xx,clearcoat_normal_fragment_begin:jx,clearcoat_normal_fragment_maps:qx,clearcoat_pars_fragment:Yx,iridescence_pars_fragment:Zx,opaque_fragment:$x,packing:Kx,premultiplied_alpha_fragment:Jx,project_vertex:Qx,dithering_fragment:e_,dithering_pars_fragment:t_,roughnessmap_fragment:i_,roughnessmap_pars_fragment:r_,shadowmap_pars_fragment:a_,shadowmap_pars_vertex:n_,shadowmap_vertex:s_,shadowmask_pars_fragment:o_,skinbase_vertex:l_,skinning_pars_vertex:c_,skinning_vertex:h_,skinnormal_vertex:u_,specularmap_fragment:d_,specularmap_pars_fragment:p_,tonemapping_fragment:f_,tonemapping_pars_fragment:m_,transmission_fragment:g_,transmission_pars_fragment:v_,uv_pars_fragment:x_,uv_pars_vertex:__,uv_vertex:y_,worldpos_vertex:S_,background_vert:M_,background_frag:b_,backgroundCube_vert:w_,backgroundCube_frag:E_,cube_vert:T_,cube_frag:A_,depth_vert:R_,depth_frag:C_,distance_vert:P_,distance_frag:L_,equirect_vert:I_,equirect_frag:D_,linedashed_vert:F_,linedashed_frag:O_,meshbasic_vert:N_,meshbasic_frag:U_,meshlambert_vert:B_,meshlambert_frag:z_,meshmatcap_vert:H_,meshmatcap_frag:k_,meshnormal_vert:G_,meshnormal_frag:V_,meshphong_vert:W_,meshphong_frag:X_,meshphysical_vert:j_,meshphysical_frag:q_,meshtoon_vert:Y_,meshtoon_frag:Z_,points_vert:$_,points_frag:K_,shadow_vert:J_,shadow_frag:Q_,sprite_vert:ey,sprite_frag:ty},Be={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},ur={basic:{uniforms:wi([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:wi([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:wi([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:wi([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:wi([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new tt(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:wi([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:wi([Be.points,Be.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:wi([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:wi([Be.common,Be.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:wi([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:wi([Be.sprite,Be.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:wi([Be.common,Be.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:wi([Be.lights,Be.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ur.physical={uniforms:wi([ur.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Xs={r:0,b:0,g:0},iy=new Je,Vp=new ut;Vp.set(-1,0,0,0,1,0,0,0,1);function ry(t,e,i,r,a,n){let s=new tt(0),o=a===!0?0:1,l,c,h=null,d=0,u=null;function p(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let _=y.backgroundBlurriness>0;M=e.get(M,_)}return M}function g(y){let M=!1,_=p(y);_===null?f(s,o):_&&_.isColor&&(f(_,1),M=!0);let b=t.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,n):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(t.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function v(y,M){let _=p(M);_&&(_.isCubeTexture||_.mapping===uo)?(c===void 0&&(c=new $e(new Mi(1,1,1),new nt({name:"BackgroundCubeMaterial",uniforms:rn(ur.backgroundCube.uniforms),vertexShader:ur.backgroundCube.vertexShader,fragmentShader:ur.backgroundCube.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(iy.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vp),c.material.toneMapped=yt.getTransfer(_.colorSpace)!==Et,(h!==_||d!==_.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=t.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new $e(new Bi(2,2),new nt({name:"BackgroundMaterial",uniforms:rn(ur.background.uniforms),vertexShader:ur.background.vertexShader,fragmentShader:ur.background.fragmentShader,side:Lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=yt.getTransfer(_.colorSpace)!==Et,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==t.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=t.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,M){y.getRGB(Xs,Op(t)),i.buffers.color.setClear(Xs.r,Xs.g,Xs.b,M,n)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(y,M=1){s.set(y),o=M,f(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,f(s,o)},render:g,addToRenderList:v,dispose:m}}function ay(t,e){let i=t.getParameter(t.MAX_VERTEX_ATTRIBS),r={},a=u(null),n=a,s=!1;function o(L,D,z,N,U){let V=!1,j=d(L,N,z,D);n!==j&&(n=j,c(n.object)),V=p(L,N,z,U),V&&g(L,N,z,U),U!==null&&e.update(U,t.ELEMENT_ARRAY_BUFFER),(V||s)&&(s=!1,_(L,D,z,N),U!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return t.createVertexArray()}function c(L){return t.bindVertexArray(L)}function h(L){return t.deleteVertexArray(L)}function d(L,D,z,N){let U=N.wireframe===!0,V=r[D.id];V===void 0&&(V={},r[D.id]=V);let j=L.isInstancedMesh===!0?L.id:0,q=V[j];q===void 0&&(q={},V[j]=q);let k=q[z.id];k===void 0&&(k={},q[z.id]=k);let H=k[U];return H===void 0&&(H=u(l()),k[U]=H),H}function u(L){let D=[],z=[],N=[];for(let U=0;U<i;U++)D[U]=0,z[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:N,object:L,attributes:{},index:null}}function p(L,D,z,N){let U=n.attributes,V=D.attributes,j=0,q=z.getAttributes();for(let k in q)if(q[k].location>=0){let H=U[k],W=V[k];if(W===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(W=L.instanceColor)),H===void 0||H.attribute!==W||W&&H.data!==W.data)return!0;j++}return n.attributesNum!==j||n.index!==N}function g(L,D,z,N){let U={},V=D.attributes,j=0,q=z.getAttributes();for(let k in q)if(q[k].location>=0){let H=V[k];H===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(H=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(H=L.instanceColor));let W={};W.attribute=H,H&&H.data&&(W.data=H.data),U[k]=W,j++}n.attributes=U,n.attributesNum=j,n.index=N}function v(){let L=n.newAttributes;for(let D=0,z=L.length;D<z;D++)L[D]=0}function f(L){m(L,0)}function m(L,D){let z=n.newAttributes,N=n.enabledAttributes,U=n.attributeDivisors;z[L]=1,N[L]===0&&(t.enableVertexAttribArray(L),N[L]=1),U[L]!==D&&(t.vertexAttribDivisor(L,D),U[L]=D)}function y(){let L=n.newAttributes,D=n.enabledAttributes;for(let z=0,N=D.length;z<N;z++)D[z]!==L[z]&&(t.disableVertexAttribArray(z),D[z]=0)}function M(L,D,z,N,U,V,j){j===!0?t.vertexAttribIPointer(L,D,z,U,V):t.vertexAttribPointer(L,D,z,N,U,V)}function _(L,D,z,N){v();let U=N.attributes,V=z.getAttributes(),j=D.defaultAttributeValues;for(let q in V){let k=V[q];if(k.location>=0){let H=U[q];if(H===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(H=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(H=L.instanceColor)),H!==void 0){let W=H.normalized,Z=H.itemSize,ee=e.get(H);if(ee===void 0)continue;let te=ee.buffer,re=ee.type,G=ee.bytesPerElement,ae=re===t.INT||re===t.UNSIGNED_INT||H.gpuType===rh;if(H.isInterleavedBufferAttribute){let se=H.data,_e=se.stride,Ae=H.offset;if(se.isInstancedInterleavedBuffer){for(let de=0;de<k.locationSize;de++)m(k.location+de,se.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let de=0;de<k.locationSize;de++)f(k.location+de);t.bindBuffer(t.ARRAY_BUFFER,te);for(let de=0;de<k.locationSize;de++)M(k.location+de,Z/k.locationSize,re,W,_e*G,(Ae+Z/k.locationSize*de)*G,ae)}else{if(H.isInstancedBufferAttribute){for(let se=0;se<k.locationSize;se++)m(k.location+se,H.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let se=0;se<k.locationSize;se++)f(k.location+se);t.bindBuffer(t.ARRAY_BUFFER,te);for(let se=0;se<k.locationSize;se++)M(k.location+se,Z/k.locationSize,re,W,Z*G,Z/k.locationSize*se*G,ae)}}else if(j!==void 0){let W=j[q];if(W!==void 0)switch(W.length){case 2:t.vertexAttrib2fv(k.location,W);break;case 3:t.vertexAttrib3fv(k.location,W);break;case 4:t.vertexAttrib4fv(k.location,W);break;default:t.vertexAttrib1fv(k.location,W)}}}}y()}function b(){S();for(let L in r){let D=r[L];for(let z in D){let N=D[z];for(let U in N){let V=N[U];for(let j in V)h(V[j].object),delete V[j];delete N[U]}}delete r[L]}}function w(L){if(r[L.id]===void 0)return;let D=r[L.id];for(let z in D){let N=D[z];for(let U in N){let V=N[U];for(let j in V)h(V[j].object),delete V[j];delete N[U]}}delete r[L.id]}function C(L){for(let D in r){let z=r[D];for(let N in z){let U=z[N];if(U[L.id]===void 0)continue;let V=U[L.id];for(let j in V)h(V[j].object),delete V[j];delete U[L.id]}}}function x(L){for(let D in r){let z=r[D],N=L.isInstancedMesh===!0?L.id:0,U=z[N];if(U!==void 0){for(let V in U){let j=U[V];for(let q in j)h(j[q].object),delete j[q];delete U[V]}delete z[N],Object.keys(z).length===0&&delete r[D]}}}function S(){I(),s=!0,n!==a&&(n=a,c(n.object))}function I(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:S,resetDefaultState:I,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:x,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:f,disableUnusedAttributes:y}}function ny(t,e,i){let r;function a(l){r=l}function n(l,c){t.drawArrays(r,l,c),i.update(c,r,1)}function s(l,c,h){h!==0&&(t.drawArraysInstanced(r,l,c,h),i.update(c,r,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];i.update(d,r,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function sy(t,e,i,r){let a;function n(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");a=t.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(C){return!(C!==ci&&r.convert(C)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let x=C===Bt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Xi&&C!==Ji&&!x&&r.convert(C)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(C){if(C==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=i.precision!==void 0?i.precision:"highp",h=l(c);h!==c&&(rt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=i.logarithmicDepthBuffer===!0,u=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control");i.reversedDepthBuffer===!0&&u===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),f=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),y=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),b=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:b,samples:w}}function oy(t){let e=this,i=null,r=0,a=!1,n=!1,s=new hr,o=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||r!==0||a;return a=u,r=d.length,p},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,u){i=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,v=d.clipIntersection,f=d.clipShadows,m=t.get(d);if(!a||g===null||g.length===0||n&&!f)n?h(null):c();else{let y=n?0:r,M=y*4,_=m.clippingState||null;l.value=_,_=h(g,u,M,p);for(let b=0;b!==M;++b)_[b]=i[b];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function h(d,u,p,g){let v=d!==null?d.length:0,f=null;if(v!==0){if(f=l.value,g!==!0||f===null){let m=p+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<m)&&(f=new Float32Array(m));for(let M=0,_=p;M!==v;++M,_+=4)s.copy(d[M]).applyMatrix4(y,o),s.normal.toArray(f,_),f[_+3]=s.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,f}}var Za=4,ly=6,cy=20,hy=256,Fn=new zp,ld=new tt,rc=null,ac=0,nc=0,sc=!1,uy=new F,ua=new F,lo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,r=100,a={}){let{size:n=256,position:s=uy}=a;rc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(n);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,i,r,o,s),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ud(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(rc,ac,nc),this._renderer.xr.enabled=sc,t.scissorTest=!1,Xa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fa||t.mapping===Ja?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Lt,minFilter:Lt,generateMipmaps:!1,type:Bt,format:ci,colorSpace:Qa,depthBuffer:!1},r=cd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cd(t,e,i);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=dy(a)),this._blurMaterial=fy(a,t,e),this._ggxMaterial=py(a,t,e)}return r}_compileMaterial(t){let e=new $e(new ct,t);this._renderer.compile(e,Fn)}_sceneToCubeUV(t,e,i,r,a){let n=new Jt(90,1,e,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(ld),l.toneMapping=dr,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new $e(new Mi,new yi({name:"PMREM.Background",side:vi,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,u=d.material,p=!1,g=t.background;g?g.isColor&&(u.color.copy(g),t.background=null,p=!0):(u.color.copy(ld),p=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(n.up.set(0,s[v],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x+o[v],a.y,a.z)):f===1?(n.up.set(0,0,s[v]),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y+o[v],a.z)):(n.up.set(0,s[v],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y,a.z+o[v]));let m=this._cubeSize;Xa(r,f*m,v>2?m:0,m,m),l.setRenderTarget(r),p&&l.render(d,n),l.render(t,n)}l.toneMapping=h,l.autoClear=c,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===fa||t.mapping===Ja;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ud()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hd());let a=r?this._cubemapMaterial:this._equirectMaterial,n=this._lodMeshes[0];n.material=a;let s=a.uniforms;s.envMap.value=t;let o=this._cubeSize;Xa(e,0,0,3*o,2*o),i.setRenderTarget(e),i.render(n,Fn)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodMeshes.length;for(let a=1;a<r;a++)this._applyGGXFilter(t,a-1,a);e.autoClear=i}_applyGGXFilter(t,e,i){let r=this._renderer,a=this._pingPongRenderTarget,n=this._ggxMaterial,s=this._lodMeshes[i];s.material=n;let o=n.uniforms,l=i/(this._lodMeshes.length-1),c=e/(this._lodMeshes.length-1),h=Math.sqrt(l*l-c*c),d=l*1.25,u=h*d,{_lodMax:p}=this,g=this._sizeLods[i],v=3*g*(i>p-Za?i-p+Za:0),f=4*(this._cubeSize-g);o.envMap.value=t.texture,o.roughness.value=u,o.mipInt.value=p-e,Xa(a,v,f,3*g,2*g),r.setRenderTarget(a),r.render(s,Fn),o.envMap.value=a.texture,o.roughness.value=0,o.mipInt.value=p-i,Xa(t,v,f,3*g,2*g),r.setRenderTarget(t),r.render(s,Fn)}_blur(t,e,i,r){let a=this._pingPongRenderTarget,n=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(t,a,e,i,n),this._blurPass(a,t,i,i,n)}_blurPass(t,e,i,r,a){let n=this._renderer,s=this._blurMaterial,o=this._lodMeshes[r];o.material=s;let l=s.uniforms;l.envMap.value=t.texture,l.sigma.value=a,l.mipInt.value=this._lodMax-i;let c=this._sizeLods[r],h=3*c*(r>this._lodMax-Za?r-this._lodMax+Za:0),d=4*(this._cubeSize-c);Xa(e,h,d,3*c,2*c),n.setRenderTarget(e),n.render(o,Fn)}};function dy(t){let e=[],i=[],r=t,a=t-Za+1+ly;for(let n=0;n<a;n++){let s=Math.pow(2,r);e.push(s);let o=1/(s-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,p=3,g=new Float32Array(p*u*d),v=new Float32Array(p*u*d);for(let m=0;m<d;m++){let y=m%3*2/3-1,M=m>2?0:-1,_=[y,M,0,y+2/3,M,0,y+2/3,M+1,0,y,M,0,y+2/3,M+1,0,y,M+1,0];g.set(_,p*u*m);for(let b=0;b<u;b++){let w=h[b*2]*2-1,C=h[b*2+1]*2-1;m===0?ua.set(1,C,w):m===1?ua.set(-w,1,-C):m===2?ua.set(-w,C,1):m===3?ua.set(-1,C,-w):m===4?ua.set(-w,-1,C):ua.set(w,C,-1),ua.toArray(v,(m*u+b)*p)}}let f=new ct;f.setAttribute("position",new _t(g,p)),f.setAttribute("outputDirection",new _t(v,p)),i.push(new $e(f,null)),r>Za&&r--}return{lodMeshes:i,sizeLods:e}}function cd(t,e,i){let r=new bt(t,e,i);return r.texture.mapping=uo,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Xa(t,e,i,r,a){t.viewport.set(e,i,r,a),t.scissor.set(e,i,r,a)}function py(t,e,i){return new nt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:hy,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:vo(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function fy(t,e,i){return new nt({name:"SphericalGaussianBlur",defines:{SAMPLES:cy,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:vo(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function hd(){return new nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vo(),fragmentShader:`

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
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function ud(){return new nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function vo(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var sn=class extends bt{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new nn(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Mi(5,5,5),a=new nt({name:"CubemapFromEquirect",uniforms:rn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vi,blending:Cr});a.uniforms.tEquirect.value=e;let n=new $e(r,a),s=e.minFilter;return e.minFilter===Qt&&(e.minFilter=Lt),new _h(1,10,this).update(t,n),e.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let a=t.getRenderTarget();for(let n=0;n<6;n++)t.setRenderTarget(this,n),t.clear(e,i,r);t.setRenderTarget(a)}};function my(t){let e=new WeakMap,i=new WeakMap,r=null;function a(u,p=!1){return u==null?null:p?s(u):n(u)}function n(u){if(u&&u.isTexture){let p=u.mapping;if(p===Hn||p===Tl)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new sn(g.height);return v.fromEquirectangularTexture(t,u),e.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture){let p=u.mapping,g=p===Hn||p===Tl,v=p===fa||p===Ja;if(g||v){let f=i.get(u),m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return r===null&&(r=new lo(t)),f=g?r.fromEquirectangular(u,f):r.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,i.set(u,f),f.texture;if(f!==void 0)return f.texture;{let y=u.image;return g&&y&&y.height>0||v&&y&&l(y)?(r===null&&(r=new lo(t)),f=g?r.fromEquirectangular(u):r.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,i.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,p){return p===Hn?u.mapping=fa:p===Tl&&(u.mapping=Ja),u}function l(u){let p=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=i.get(p);g!==void 0&&(i.delete(p),g.dispose())}function d(){e=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:d}}function gy(t){let e={};function i(r){if(e[r]!==void 0)return e[r];let a=t.getExtension(r);return e[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&$a("WebGLRenderer: "+r+" extension not supported."),a}}}function vy(t,e,i,r){let a={},n=new WeakMap;function s(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",s),delete a[u.id];let p=n.get(u);p&&(e.remove(p),n.delete(u)),r.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,i.memory.geometries--}function o(d,u){return a[u.id]===!0||(u.addEventListener("dispose",s),a[u.id]=!0,i.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)e.update(u[p],t.ARRAY_BUFFER)}function c(d){let u=[],p=d.index,g=d.attributes.position,v=0;if(g===void 0)return;if(p!==null){let y=p.array;v=p.version;for(let M=0,_=y.length;M<_;M+=3){let b=y[M+0],w=y[M+1],C=y[M+2];u.push(b,w,w,C,C,b)}}else{let y=g.array;v=g.version;for(let M=0,_=y.length/3-1;M<_;M+=3){let b=M+0,w=M+1,C=M+2;u.push(b,w,w,C,C,b)}}let f=new(g.count>=65535?ep:Qd)(u,1);f.version=v;let m=n.get(d);m&&e.remove(m),n.set(d,f)}function h(d){let u=n.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return n.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function xy(t,e,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,u){t.drawElements(r,u,n,d*s),i.update(u,r,1)}function c(d,u,p){p!==0&&(t.drawElementsInstanced(r,u,n,d*s,p),i.update(u,r,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,u,0,n,d,0,p);let g=0;for(let v=0;v<p;v++)g+=u[v];i.update(g,r,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _y(t){let e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case t.TRIANGLES:i.triangles+=o*(n/3);break;case t.LINES:i.lines+=o*(n/2);break;case t.LINE_STRIP:i.lines+=o*(n-1);break;case t.LINE_LOOP:i.lines+=o*n;break;case t.POINTS:i.points+=o*n;break;default:at("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:a,update:r}}function yy(t,e,i){let r=new WeakMap,a=new xt;function n(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=r.get(o);if(u===void 0||u.count!==d){let p=function(){x.dispose(),r.delete(o),o.removeEventListener("dispose",p)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],_=0;g===!0&&(_=1),v===!0&&(_=2),f===!0&&(_=3);let b=o.attributes.position.count*_,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let C=new Float32Array(b*w*4*d),x=new qd(C,b,w,d);x.type=Ji,x.needsUpdate=!0;let S=_*4;for(let I=0;I<d;I++){let L=m[I],D=y[I],z=M[I],N=b*w*4*I;for(let U=0;U<L.count;U++){let V=U*S;g===!0&&(a.fromBufferAttribute(L,U),C[N+V+0]=a.x,C[N+V+1]=a.y,C[N+V+2]=a.z,C[N+V+3]=0),v===!0&&(a.fromBufferAttribute(D,U),C[N+V+4]=a.x,C[N+V+5]=a.y,C[N+V+6]=a.z,C[N+V+7]=0),f===!0&&(a.fromBufferAttribute(z,U),C[N+V+8]=a.x,C[N+V+9]=a.y,C[N+V+10]=a.z,C[N+V+11]=z.itemSize===4?a.w:1)}}u={count:d,texture:x,size:new be(b,w)},r.set(o,u),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",s.morphTexture,i);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,i),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:n}}function Sy(t,e,i,r,a){let n=new WeakMap;function s(c){let h=a.render.frame,d=c.geometry,u=e.get(c,d);if(n.get(u)!==h&&(e.update(u),n.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),n.get(c)!==h&&(i.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&i.update(c.instanceColor,t.ARRAY_BUFFER),n.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;n.get(p)!==h&&(p.update(),n.set(p,h))}return u}function o(){n=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),r.releaseStatesOfObject(h),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:s,dispose:o}}var My={[Ld]:"LINEAR_TONE_MAPPING",[Id]:"REINHARD_TONE_MAPPING",[Dd]:"CINEON_TONE_MAPPING",[ho]:"ACES_FILMIC_TONE_MAPPING",[Od]:"AGX_TONE_MAPPING",[Nd]:"NEUTRAL_TONE_MAPPING",[Fd]:"CUSTOM_TONE_MAPPING"};function by(t,e,i,r,a,n){let s=new bt(e,i,{type:t,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new ct;c.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ke([0,2,0,0,2,0],2));let h=new qv({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new $e(c,h),u=new zp(-1,1,1,-1,0,1),p=null,g=null,v=!1,f,m=null,y=[],M=!1;this.setSize=function(_,b){s.setSize(_,b),o!==null&&o.setSize(_,b),l!==null&&l.setSize(_,b);for(let w=0;w<y.length;w++){let C=y[w];C.setSize&&C.setSize(_,b)}},this.setEffects=function(_){y=_,M=y.length>0&&y[0].isRenderPass===!0;let b=s.width,w=s.height;y.length>0&&o===null&&(o=new bt(b,w,{type:Bt,depthBuffer:!1,stencilBuffer:!1}),l=new bt(b,w,{type:Bt,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<y.length;C++){let x=y[C];x.setSize&&x.setSize(b,w)}},this.begin=function(_,b){if(v||_.toneMapping===dr&&y.length===0)return!1;if(m=b,b!==null){let w=b.width,C=b.height;(s.width!==w||s.height!==C)&&this.setSize(w,C)}return M===!1&&_.setRenderTarget(s),f=_.toneMapping,_.toneMapping=dr,!0},this.hasRenderPass=function(){return M},this.end=function(_,b){_.toneMapping=f,v=!0;let w=s,C=o;for(let x=0;x<y.length;x++){let S=y[x];S.enabled!==!1&&(S.render(_,C,w,b),S.needsSwap!==!1&&(w=C,C=C===o?l:o))}if(p!==_.outputColorSpace||g!==_.toneMapping){p=_.outputColorSpace,g=_.toneMapping,h.defines={},yt.getTransfer(p)===Et&&(h.defines.SRGB_TRANSFER="");let x=My[g];x&&(h.defines[x]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,_.setRenderTarget(m),_.render(d,u),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Wp=new xi,Qc=new Yn(1,1),Xp=new qd,jp=new Jn,qp=new nn,dd=[],pd=[],fd=new Float32Array(16),md=new Float32Array(9),gd=new Float32Array(4);function on(t,e,i){let r=t[0];if(r<=0||r>0)return t;let a=e*i,n=dd[a];if(n===void 0&&(n=new Float32Array(a),dd[a]=n),e!==0){r.toArray(n,0);for(let s=1,o=0;s!==e;++s)o+=i,t[s].toArray(n,o)}return n}function ei(t,e){if(t.length!==e.length)return!1;for(let i=0,r=t.length;i<r;i++)if(t[i]!==e[i])return!1;return!0}function ti(t,e){for(let i=0,r=e.length;i<r;i++)t[i]=e[i]}function xo(t,e){let i=pd[e];i===void 0&&(i=new Int32Array(e),pd[e]=i);for(let r=0;r!==e;++r)i[r]=t.allocateTextureUnit();return i}function wy(t,e){let i=this.cache;i[0]!==e&&(t.uniform1f(this.addr,e),i[0]=e)}function Ey(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(ei(i,e))return;t.uniform2fv(this.addr,e),ti(i,e)}}function Ty(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(ei(i,e))return;t.uniform3fv(this.addr,e),ti(i,e)}}function Ay(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(ei(i,e))return;t.uniform4fv(this.addr,e),ti(i,e)}}function Ry(t,e){let i=this.cache,r=e.elements;if(r===void 0){if(ei(i,e))return;t.uniformMatrix2fv(this.addr,!1,e),ti(i,e)}else{if(ei(i,r))return;gd.set(r),t.uniformMatrix2fv(this.addr,!1,gd),ti(i,r)}}function Cy(t,e){let i=this.cache,r=e.elements;if(r===void 0){if(ei(i,e))return;t.uniformMatrix3fv(this.addr,!1,e),ti(i,e)}else{if(ei(i,r))return;md.set(r),t.uniformMatrix3fv(this.addr,!1,md),ti(i,r)}}function Py(t,e){let i=this.cache,r=e.elements;if(r===void 0){if(ei(i,e))return;t.uniformMatrix4fv(this.addr,!1,e),ti(i,e)}else{if(ei(i,r))return;fd.set(r),t.uniformMatrix4fv(this.addr,!1,fd),ti(i,r)}}function Ly(t,e){let i=this.cache;i[0]!==e&&(t.uniform1i(this.addr,e),i[0]=e)}function Iy(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(ei(i,e))return;t.uniform2iv(this.addr,e),ti(i,e)}}function Dy(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(ei(i,e))return;t.uniform3iv(this.addr,e),ti(i,e)}}function Fy(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(ei(i,e))return;t.uniform4iv(this.addr,e),ti(i,e)}}function Oy(t,e){let i=this.cache;i[0]!==e&&(t.uniform1ui(this.addr,e),i[0]=e)}function Ny(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(ei(i,e))return;t.uniform2uiv(this.addr,e),ti(i,e)}}function Uy(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(ei(i,e))return;t.uniform3uiv(this.addr,e),ti(i,e)}}function By(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(ei(i,e))return;t.uniform4uiv(this.addr,e),ti(i,e)}}function zy(t,e,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(t.uniform1i(this.addr,a),r[0]=a);let n;this.type===t.SAMPLER_2D_SHADOW?(Qc.compareFunction=i.isReversedDepthBuffer()?hh:ch,n=Qc):n=Wp,i.setTexture2D(e||n,a)}function Hy(t,e,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(t.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(e||jp,a)}function ky(t,e,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(t.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(e||qp,a)}function Gy(t,e,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(t.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(e||Xp,a)}function Vy(t){switch(t){case 5126:return wy;case 35664:return Ey;case 35665:return Ty;case 35666:return Ay;case 35674:return Ry;case 35675:return Cy;case 35676:return Py;case 5124:case 35670:return Ly;case 35667:case 35671:return Iy;case 35668:case 35672:return Dy;case 35669:case 35673:return Fy;case 5125:return Oy;case 36294:return Ny;case 36295:return Uy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return ky;case 36289:case 36303:case 36311:case 36292:return Gy}}function Wy(t,e){t.uniform1fv(this.addr,e)}function Xy(t,e){let i=on(e,this.size,2);t.uniform2fv(this.addr,i)}function jy(t,e){let i=on(e,this.size,3);t.uniform3fv(this.addr,i)}function qy(t,e){let i=on(e,this.size,4);t.uniform4fv(this.addr,i)}function Yy(t,e){let i=on(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,i)}function Zy(t,e){let i=on(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,i)}function $y(t,e){let i=on(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,i)}function Ky(t,e){t.uniform1iv(this.addr,e)}function Jy(t,e){t.uniform2iv(this.addr,e)}function Qy(t,e){t.uniform3iv(this.addr,e)}function eS(t,e){t.uniform4iv(this.addr,e)}function tS(t,e){t.uniform1uiv(this.addr,e)}function iS(t,e){t.uniform2uiv(this.addr,e)}function rS(t,e){t.uniform3uiv(this.addr,e)}function aS(t,e){t.uniform4uiv(this.addr,e)}function nS(t,e,i){let r=this.cache,a=e.length,n=xo(i,a);ei(r,n)||(t.uniform1iv(this.addr,n),ti(r,n));let s;this.type===t.SAMPLER_2D_SHADOW?s=Qc:s=Wp;for(let o=0;o!==a;++o)i.setTexture2D(e[o]||s,n[o])}function sS(t,e,i){let r=this.cache,a=e.length,n=xo(i,a);ei(r,n)||(t.uniform1iv(this.addr,n),ti(r,n));for(let s=0;s!==a;++s)i.setTexture3D(e[s]||jp,n[s])}function oS(t,e,i){let r=this.cache,a=e.length,n=xo(i,a);ei(r,n)||(t.uniform1iv(this.addr,n),ti(r,n));for(let s=0;s!==a;++s)i.setTextureCube(e[s]||qp,n[s])}function lS(t,e,i){let r=this.cache,a=e.length,n=xo(i,a);ei(r,n)||(t.uniform1iv(this.addr,n),ti(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(e[s]||Xp,n[s])}function cS(t){switch(t){case 5126:return Wy;case 35664:return Xy;case 35665:return jy;case 35666:return qy;case 35674:return Yy;case 35675:return Zy;case 35676:return $y;case 5124:case 35670:return Ky;case 35667:case 35671:return Jy;case 35668:case 35672:return Qy;case 35669:case 35673:return eS;case 5125:return tS;case 36294:return iS;case 36295:return rS;case 36296:return aS;case 35678:case 36198:case 36298:case 36306:case 35682:return nS;case 35679:case 36299:case 36307:return sS;case 35680:case 36300:case 36308:case 36293:return oS;case 36289:case 36303:case 36311:case 36292:return lS}}var hS=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Vy(e.type)}},uS=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cS(e.type)}},dS=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(t,e[s.id],i)}}},oc=/(\w+)(\])?(\[|\.)?/g;function vd(t,e){t.seq.push(e),t.map[e.id]=e}function pS(t,e,i){let r=t.name,a=r.length;for(oc.lastIndex=0;;){let n=oc.exec(r),s=oc.lastIndex,o=n[1],l=n[2]==="]",c=n[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===a){vd(i,c===void 0?new hS(o,t,e):new uS(o,t,e));break}else{let h=i.map[o];h===void 0&&(h=new dS(o),vd(i,h)),i=h}}}var to=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=t.getActiveUniform(e,n),o=t.getUniformLocation(e,s.name);pS(s,o,this)}let r=[],a=[];for(let n of this.seq)n.type===t.SAMPLER_2D_SHADOW||n.type===t.SAMPLER_CUBE_SHADOW||n.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(t,e,i,r){let a=this.map[e];a!==void 0&&a.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let a=0,n=e.length;a!==n;++a){let s=e[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(t,o.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,a=t.length;r!==a;++r){let n=t[r];n.id in e&&i.push(n)}return i}};function xd(t,e,i){let r=t.createShader(e);return t.shaderSource(r,i),t.compileShader(r),r}var fS=37297,mS=0;function gS(t,e){let i=t.split(`
`),r=[],a=Math.max(e-6,0),n=Math.min(e+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===e?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var _d=new ut;function vS(t){yt._getMatrix(_d,yt.workingColorSpace,t);let e=`mat3( ${_d.elements.map(i=>i.toFixed(4))} )`;switch(yt.getTransfer(t)){case no:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function yd(t,e,i){let r=t.getShaderParameter(e,t.COMPILE_STATUS),a=(t.getShaderInfoLog(e)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+gS(t.getShaderSource(e),s)}else return a}function xS(t,e){let i=vS(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}var _S={[Ld]:"Linear",[Id]:"Reinhard",[Dd]:"Cineon",[ho]:"ACESFilmic",[Od]:"AgX",[Nd]:"Neutral",[Fd]:"Custom"};function yS(t,e){let i=_S[e];return i===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var js=new F;function SS(){yt.getLuminanceCoefficients(js);let t=js.x.toFixed(4),e=js.y.toFixed(4),i=js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function MS(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bn).join(`
`)}function bS(t){let e=[];for(let i in t){let r=t[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function wS(t,e){let i={},r=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=t.getActiveAttrib(e,a),s=n.name,o=1;n.type===t.FLOAT_MAT2&&(o=2),n.type===t.FLOAT_MAT3&&(o=3),n.type===t.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:t.getAttribLocation(e,s),locationSize:o}}return i}function Bn(t){return t!==""}function Sd(t,e){let i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Md(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ES=/^[ \t]*#include +<([\w\d./]+)>/gm;function eh(t){return t.replace(ES,AS)}var TS=new Map;function AS(t,e){let i=lt[e];if(i===void 0){let r=TS.get(e);if(r!==void 0)i=lt[r],rt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return eh(i)}var RS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bd(t){return t.replace(RS,CS)}function CS(t,e,i,r){let a="";for(let n=parseInt(e);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function wd(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}var PS={[qs]:"SHADOWMAP_TYPE_PCF",[Nn]:"SHADOWMAP_TYPE_VSM"};function LS(t){return PS[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var IS={[fa]:"ENVMAP_TYPE_CUBE",[Ja]:"ENVMAP_TYPE_CUBE",[uo]:"ENVMAP_TYPE_CUBE_UV"};function DS(t){return t.envMap===!1?"ENVMAP_TYPE_CUBE":IS[t.envMapMode]||"ENVMAP_TYPE_CUBE"}var FS={[Ja]:"ENVMAP_MODE_REFRACTION"};function OS(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":FS[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var NS={[Pd]:"ENVMAP_BLENDING_MULTIPLY",[r0]:"ENVMAP_BLENDING_MIX",[a0]:"ENVMAP_BLENDING_ADD"};function US(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":NS[t.combine]||"ENVMAP_BLENDING_NONE"}function BS(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function zS(t,e,i,r){let a=t.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=LS(i),c=DS(i),h=OS(i),d=US(i),u=BS(i),p=MS(i),g=bS(n),v=a.createProgram(),f,m,y=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(Bn).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(Bn).join(`
`),m.length>0&&(m+=`
`)):(f=[wd(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bn).join(`
`),m=[wd(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+h:"",i.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==dr?"#define TONE_MAPPING":"",i.toneMapping!==dr?lt.tonemapping_pars_fragment:"",i.toneMapping!==dr?yS("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,xS("linearToOutputTexel",i.outputColorSpace),SS(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Bn).join(`
`)),s=eh(s),s=Sd(s,i),s=Md(s,i),o=eh(o),o=Sd(o,i),o=Md(o,i),s=bd(s),o=bd(o),i.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",i.glslVersion===bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=y+f+s,_=y+m+o,b=xd(a,a.VERTEX_SHADER,M),w=xd(a,a.FRAGMENT_SHADER,_);a.attachShader(v,b),a.attachShader(v,w),i.index0AttributeName!==void 0?a.bindAttribLocation(v,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function C(L){if(t.debug.checkShaderErrors){let D=a.getProgramInfoLog(v)||"",z=a.getShaderInfoLog(b)||"",N=a.getShaderInfoLog(w)||"",U=D.trim(),V=z.trim(),j=N.trim(),q=!0,k=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(q=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(a,v,b,w);else{let H=yd(a,b,"vertex"),W=yd(a,w,"fragment");at("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+U+`
`+H+`
`+W)}else U!==""?rt("WebGLProgram: Program Info Log:",U):(V===""||j==="")&&(k=!1);k&&(L.diagnostics={runnable:q,programLog:U,vertexShader:{log:V,prefix:f},fragmentShader:{log:j,prefix:m}})}a.deleteShader(b),a.deleteShader(w),x=new to(a,v),S=wS(a,v)}let x;this.getUniforms=function(){return x===void 0&&C(this),x};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let I=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=a.getProgramParameter(v,fS)),I},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=mS++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=w,this}var HS=0,kS=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new GS(t),e.set(t,i)),i}},GS=class{constructor(t){this.id=HS++,this.code=t,this.usedTimes=0}};function VS(t){return t===ji||t===io||t===ro}function WS(t,e,i,r,a,n){let s=new dh,o=new kS,l=new Set,c=[],h=new Map,d=r.logarithmicDepthBuffer,u=r.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,S,I,L,D,z){let N=L.fog,U=D.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,q=e.get(x.envMap||V,j),k=q&&q.mapping===uo?q.image.height:null,H=p[x.type];x.precision!==null&&(u=r.getMaxPrecision(x.precision),u!==x.precision&&rt("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let W=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Z=W!==void 0?W.length:0,ee=0;U.morphAttributes.position!==void 0&&(ee=1),U.morphAttributes.normal!==void 0&&(ee=2),U.morphAttributes.color!==void 0&&(ee=3);let te,re,G,ae;if(H){let me=ur[H];te=me.vertexShader,re=me.fragmentShader}else{te=x.vertexShader,re=x.fragmentShader;let me=o.getVertexShaderStage(x),ge=o.getFragmentShaderStage(x);o.update(x,me,ge),G=me.id,ae=ge.id}let se=t.getRenderTarget(),_e=t.state.buffers.depth.getReversed(),Ae=D.isInstancedMesh===!0,de=D.isBatchedMesh===!0,Ne=!!x.map,ue=!!x.matcap,he=!!q,Me=!!x.aoMap,Ie=!!x.lightMap,Fe=!!x.bumpMap&&x.wireframe===!1,Le=!!x.normalMap,A=!!x.displacementMap,O=!!x.emissiveMap,$=!!x.metalnessMap,R=!!x.roughnessMap,ce=x.anisotropy>0,xe=x.clearcoat>0,we=x.dispersion>0,T=x.retroreflectivity>0,E=x.iridescence>0,B=x.sheen>0,J=x.transmission>0,oe=ce&&!!x.anisotropyMap,fe=xe&&!!x.clearcoatMap,Se=xe&&!!x.clearcoatNormalMap,X=xe&&!!x.clearcoatRoughnessMap,Re=E&&!!x.iridescenceMap,Ce=E&&!!x.iridescenceThicknessMap,Pe=B&&!!x.sheenColorMap,pe=B&&!!x.sheenRoughnessMap,Ve=!!x.specularMap,je=!!x.specularColorMap,et=!!x.specularIntensityMap,pt=J&&!!x.transmissionMap,Y=J&&!!x.thicknessMap,ve=!!x.gradientMap,Ee=!!x.alphaMap,Ge=x.alphaTest>0,We=!!x.alphaHash,Te=!!x.extensions,ze=dr;x.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(ze=t.toneMapping);let Q={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:te,fragmentShader:re,defines:x.defines,customVertexShaderID:G,customFragmentShaderID:ae,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:de,batchingColor:de&&D._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&D.instanceColor!==null,instancingMorph:Ae&&D.morphTexture!==null,outputColorSpace:se===null?t.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ne,matcap:ue,envMap:he,envMapMode:he&&q.mapping,envMapCubeUVHeight:k,aoMap:Me,lightMap:Ie,bumpMap:Fe,normalMap:Le,displacementMap:A,emissiveMap:O,normalMapObjectSpace:Le&&x.normalMapType===o0,normalMapTangentSpace:Le&&x.normalMapType===qc,packedNormalMap:Le&&x.normalMapType===qc&&VS(x.normalMap.format),metalnessMap:$,roughnessMap:R,anisotropy:ce,anisotropyMap:oe,clearcoat:xe,clearcoatMap:fe,clearcoatNormalMap:Se,clearcoatRoughnessMap:X,dispersion:we,retroreflection:T,iridescence:E,iridescenceMap:Re,iridescenceThicknessMap:Ce,sheen:B,sheenColorMap:Pe,sheenRoughnessMap:pe,specularMap:Ve,specularColorMap:je,specularIntensityMap:et,transmission:J,transmissionMap:pt,thicknessMap:Y,gradientMap:ve,opaque:x.transparent===!1&&x.blending===zn&&x.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Ge,alphaHash:We,combine:x.combine,mapUv:Ne&&g(x.map.channel),aoMapUv:Me&&g(x.aoMap.channel),lightMapUv:Ie&&g(x.lightMap.channel),bumpMapUv:Fe&&g(x.bumpMap.channel),normalMapUv:Le&&g(x.normalMap.channel),displacementMapUv:A&&g(x.displacementMap.channel),emissiveMapUv:O&&g(x.emissiveMap.channel),metalnessMapUv:$&&g(x.metalnessMap.channel),roughnessMapUv:R&&g(x.roughnessMap.channel),anisotropyMapUv:oe&&g(x.anisotropyMap.channel),clearcoatMapUv:fe&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:Se&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:pe&&g(x.sheenRoughnessMap.channel),specularMapUv:Ve&&g(x.specularMap.channel),specularColorMapUv:je&&g(x.specularColorMap.channel),specularIntensityMapUv:et&&g(x.specularIntensityMap.channel),transmissionMapUv:pt&&g(x.transmissionMap.channel),thicknessMapUv:Y&&g(x.thicknessMap.channel),alphaMapUv:Ee&&g(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Le||ce),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(Ne||Ee),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&Le===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_e,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ee,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:z.length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:x.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:ze,decodeVideoTexture:Ne&&x.map.isVideoTexture===!0&&yt.getTransfer(x.map.colorSpace)===Et,decodeVideoTextureEmissive:O&&x.emissiveMap.isVideoTexture===!0&&yt.getTransfer(x.emissiveMap.colorSpace)===Et,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===gt,flipSided:x.side===vi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Te&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&x.extensions.multiDraw===!0||de)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Q.vertexUv1s=l.has(1),Q.vertexUv2s=l.has(2),Q.vertexUv3s=l.has(3),l.clear(),Q}function f(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)S.push(I),S.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(S,x),y(S,x),S.push(t.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function y(x,S){s.disableAll(),S.instancing&&s.enable(0),S.instancingColor&&s.enable(1),S.instancingMorph&&s.enable(2),S.matcap&&s.enable(3),S.envMap&&s.enable(4),S.normalMapObjectSpace&&s.enable(5),S.normalMapTangentSpace&&s.enable(6),S.clearcoat&&s.enable(7),S.iridescence&&s.enable(8),S.alphaTest&&s.enable(9),S.vertexColors&&s.enable(10),S.vertexAlphas&&s.enable(11),S.vertexUv1s&&s.enable(12),S.vertexUv2s&&s.enable(13),S.vertexUv3s&&s.enable(14),S.vertexTangents&&s.enable(15),S.anisotropy&&s.enable(16),S.alphaHash&&s.enable(17),S.batching&&s.enable(18),S.dispersion&&s.enable(19),S.retroreflection&&s.enable(24),S.batchingColor&&s.enable(20),S.gradientMap&&s.enable(21),S.packedNormalMap&&s.enable(22),S.vertexNormals&&s.enable(23),x.push(s.mask),s.disableAll(),S.fog&&s.enable(0),S.useFog&&s.enable(1),S.flatShading&&s.enable(2),S.logarithmicDepthBuffer&&s.enable(3),S.reversedDepthBuffer&&s.enable(4),S.skinning&&s.enable(5),S.morphTargets&&s.enable(6),S.morphNormals&&s.enable(7),S.morphColors&&s.enable(8),S.premultipliedAlpha&&s.enable(9),S.shadowMapEnabled&&s.enable(10),S.doubleSided&&s.enable(11),S.flipSided&&s.enable(12),S.useDepthPacking&&s.enable(13),S.dithering&&s.enable(14),S.transmission&&s.enable(15),S.sheen&&s.enable(16),S.opaque&&s.enable(17),S.pointsUvs&&s.enable(18),S.decodeVideoTexture&&s.enable(19),S.decodeVideoTextureEmissive&&s.enable(20),S.alphaToCoverage&&s.enable(21),S.numLightProbeGrids>0&&s.enable(22),S.hasPositionAttribute&&s.enable(23),x.push(s.mask)}function M(x){let S=p[x.type],I;if(S){let L=ur[S];I=Wv.clone(L.uniforms)}else I=x.uniforms;return I}function _(x,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new zS(t,S,x,a),c.push(I),h.set(S,I)),I}function b(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function C(){o.dispose()}return{getParameters:v,getProgramCacheKey:f,getUniforms:M,acquireProgram:_,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:C}}function XS(){let t=new WeakMap;function e(s){return t.has(s)}function i(s){let o=t.get(s);return o===void 0&&(o={},t.set(s,o)),o}function r(s){t.delete(s)}function a(s,o,l){t.get(s)[o]=l}function n(){t=new WeakMap}return{has:e,get:i,remove:r,update:a,dispose:n}}function jS(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Ed(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Td(){let t=[],e=0,i=[],r=[],a=[];function n(){e=0,i.length=0,r.length=0,a.length=0}function s(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,v,f,m){let y=t[e];return y===void 0?(y={id:u.id,object:u,geometry:p,material:g,materialVariant:s(u),groupOrder:v,renderOrder:u.renderOrder,z:f,group:m},t[e]=y):(y.id=u.id,y.object=u,y.geometry=p,y.material=g,y.materialVariant=s(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=f,y.group=m),e++,y}function l(u,p,g,v,f,m,y){y.reversedDepth===!0&&(f=-f);let M=o(u,p,g,v,f,m);g.transmission>0?r.push(M):g.transparent===!0?a.push(M):i.push(M)}function c(u,p,g,v,f,m){let y=o(u,p,g,v,f,m);g.transmission>0?r.unshift(y):g.transparent===!0?a.unshift(y):i.unshift(y)}function h(u,p){i.length>1&&i.sort(u||jS),r.length>1&&r.sort(p||Ed),a.length>1&&a.sort(p||Ed)}function d(){for(let u=e,p=t.length;u<p;u++){let g=t[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:l,unshift:c,finish:d,sort:h}}function qS(){let t=new WeakMap;function e(r,a){let n=t.get(r),s;return n===void 0?(s=new Td,t.set(r,[s])):a>=n.length?(s=new Td,n.push(s)):s=n[a],s}function i(){t=new WeakMap}return{get:e,dispose:i}}function YS(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new F,color:new tt};break;case"SpotLight":i={position:new F,direction:new F,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new F,color:new tt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new F,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":i={color:new tt,position:new F,halfWidth:new F,halfHeight:new F};break}return t[e.id]=i,i}}}function ZS(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=i,i}}}var $S=0;function KS(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function JS(t){let e=new YS,i=ZS(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new F);let a=new F,n=new Je,s=new Je;function o(c){let h=0,d=0,u=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let p=0,g=0,v=0,f=0,m=0,y=0,M=0,_=0,b=0,w=0,C=0,x=0,S=0,I=0;c.sort(KS);for(let D=0,z=c.length;D<z;D++){let N=c[D],U=N.color,V=N.intensity,j=N.distance,q=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ji?q=N.shadow.map.texture:q=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=U.r*V,d+=U.g*V,u+=U.b*V;else if(N.isLightProbe){for(let k=0;k<9;k++)r.probe[k].addScaledVector(N.sh.coefficients[k],V);I++}else if(N.isSunLight){let k=e.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let H=N.shadow,W=i.get(N);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),r.sunShadow[g]=W,r.sunShadowMap[g]=q;let Z=H.getViewportCount();for(let ee=0;ee<Z;ee++)r.sunShadowMatrix[v+ee]=H.getMatrix(ee),r.sunShadowCascade[v+ee]=H._cascadeData[ee];v+=Z,g++}r.sun[p]=k,p++}else if(N.isDirectionalLight){let k=e.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let H=N.shadow,W=i.get(N);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,r.directionalShadow[f]=W,r.directionalShadowMap[f]=q,r.directionalShadowMatrix[f]=N.shadow.matrix,b++}r.directional[f]=k,f++}else if(N.isSpotLight){let k=e.get(N);k.position.setFromMatrixPosition(N.matrixWorld),k.color.copy(U).multiplyScalar(V),k.distance=j,k.coneCos=Math.cos(N.angle),k.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),k.decay=N.decay,r.spot[y]=k;let H=N.shadow;if(N.map&&(r.spotLightMap[x]=N.map,x++,H.updateMatrices(N),N.castShadow&&S++),r.spotLightMatrix[y]=H.matrix,N.castShadow){let W=i.get(N);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,r.spotShadow[y]=W,r.spotShadowMap[y]=q,C++}y++}else if(N.isRectAreaLight){let k=e.get(N);k.color.copy(U).multiplyScalar(V),k.halfWidth.set(N.width*.5,0,0),k.halfHeight.set(0,N.height*.5,0),r.rectArea[M]=k,M++}else if(N.isPointLight){let k=e.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),k.distance=N.distance,k.decay=N.decay,N.castShadow){let H=N.shadow,W=i.get(N);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,W.shadowCameraNear=H.camera.near,W.shadowCameraFar=H.camera.far,r.pointShadow[m]=W,r.pointShadowMap[m]=q,r.pointShadowMatrix[m]=N.shadow.matrix,w++}r.point[m]=k,m++}else if(N.isHemisphereLight){let k=e.get(N);k.skyColor.copy(N.color).multiplyScalar(V),k.groundColor.copy(N.groundColor).multiplyScalar(V),r.hemi[_]=k,_++}}M>0&&(t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Be.LTC_FLOAT_1,r.rectAreaLTC2=Be.LTC_FLOAT_2):(r.rectAreaLTC1=Be.LTC_HALF_1,r.rectAreaLTC2=Be.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=d,r.ambient[2]=u;let L=r.hash;(L.sunLength!==p||L.directionalLength!==f||L.pointLength!==m||L.spotLength!==y||L.rectAreaLength!==M||L.hemiLength!==_||L.numSunShadows!==g||L.numDirectionalShadows!==b||L.numPointShadows!==w||L.numSpotShadows!==C||L.numSpotMaps!==x||L.numLightProbes!==I)&&(r.sun.length=p,r.directional.length=f,r.spot.length=y,r.rectArea.length=M,r.point.length=m,r.hemi.length=_,r.sunShadow.length=g,r.sunShadowMap.length=g,r.sunShadowMatrix.length=v,r.sunShadowCascade.length=v,r.directionalShadow.length=b,r.directionalShadowMap.length=b,r.directionalShadowMatrix.length=b,r.pointShadow.length=w,r.pointShadowMap.length=w,r.pointShadowMatrix.length=w,r.spotShadow.length=C,r.spotShadowMap.length=C,r.spotLightMatrix.length=C+x-S,r.spotLightMap.length=x,r.numSpotLightShadowsWithMaps=S,r.numLightProbes=I,L.sunLength=p,L.directionalLength=f,L.pointLength=m,L.spotLength=y,L.rectAreaLength=M,L.hemiLength=_,L.numSunShadows=g,L.numDirectionalShadows=b,L.numPointShadows=w,L.numSpotShadows=C,L.numSpotMaps=x,L.numLightProbes=I,r.version=$S++)}function l(c,h){let d=0,u=0,p=0,g=0,v=0,f=0,m=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let _=c[y];if(_.isSunLight){let b=r.sun[d];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),d++}else if(_.isDirectionalLight){let b=r.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(m),u++}else if(_.isSpotLight){let b=r.spot[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let b=r.rectArea[v];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),s.identity(),n.copy(_.matrixWorld),n.premultiply(m),s.extractRotation(n),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),v++}else if(_.isPointLight){let b=r.point[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let b=r.hemi[f];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:r}}function Ad(t){let e=new JS(t),i=[],r=[],a=[];function n(u){d.camera=u,i.length=0,r.length=0,a.length=0}function s(u){i.push(u)}function o(u){r.push(u)}function l(u){a.push(u)}function c(){e.setup(i)}function h(u){e.setupView(i,u)}let d={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:d,setupLights:c,setupLightsView:h,pushLight:s,pushShadow:o,pushLightProbeGrid:l}}function QS(t){let e=new WeakMap;function i(a,n=0){let s=e.get(a),o;return s===void 0?(o=new Ad(t),e.set(a,[o])):n>=s.length?(o=new Ad(t),s.push(o)):o=s[n],o}function r(){e=new WeakMap}return{get:i,dispose:r}}var eM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tM=`uniform sampler2D shadow_pass;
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
}`,iM=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],rM=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Rd=new Je,On=new F,lc=new F;function aM(t,e,i){let r=new er,a=new be,n=new be,s=new xt,o=new Yv,l=new Zv,c={},h=i.maxTextureSize,d={[Lr]:vi,[vi]:Lr,[gt]:gt},u=new nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:eM,fragmentShader:tM}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new ct;g.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new $e(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qs;let m=this.type;this.render=function(w,C,x){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===Hg&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qs);let S=t.getRenderTarget(),I=t.getActiveCubeFace(),L=t.getActiveMipmapLevel(),D=t.state;D.setBlending(Cr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let z=m!==this.type;z&&C.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(U=>U.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,U=w.length;N<U;N++){let V=w[N],j=V.shadow;if(j===void 0){rt("WebGLShadowMap:",V,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;a.copy(j.mapSize);let q=j.getFrameExtents();a.multiply(q),n.copy(j.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(n.x=Math.floor(h/q.x),a.x=n.x*q.x,j.mapSize.x=n.x),a.y>h&&(n.y=Math.floor(h/q.y),a.y=n.y*q.y,j.mapSize.y=n.y));let k=t.state.buffers.depth.getReversed();if(j.camera._reversedDepth=k,j.map===null||z===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Nn){if(V.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new bt(a.x,a.y,{format:ji,type:Bt,minFilter:Lt,magFilter:Lt,generateMipmaps:!1}),j.map.texture.name=V.name+".shadowMap",j.map.depthTexture=new Yn(a.x,a.y,Ji),j.map.depthTexture.name=V.name+".shadowMapDepth",j.map.depthTexture.format=Ir,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=li,j.map.depthTexture.magFilter=li}else V.isPointLight?(j.map=new sn(a.x),j.map.depthTexture=new Z0(a.x,pr)):(j.map=new bt(a.x,a.y),j.map.depthTexture=new Yn(a.x,a.y,pr)),j.map.depthTexture.name=V.name+".shadowMap",j.map.depthTexture.format=Ir,this.type===qs?(j.map.depthTexture.compareFunction=k?hh:ch,j.map.depthTexture.minFilter=Lt,j.map.depthTexture.magFilter=Lt):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=li,j.map.depthTexture.magFilter=li);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==a.x||j.map.height!==a.y)&&j.map.setSize(a.x,a.y);let H=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();V.isPointLight!==!0&&j.updateMatrices(V,x);for(let W=0;W<H;W++){let Z=j.getCamera(W);if(V.isPointLight){let ee=j.camera,te=j.matrix,re=V.distance||ee.far;re!==ee.far&&(ee.far=re,ee.updateProjectionMatrix()),On.setFromMatrixPosition(V.matrixWorld),ee.position.copy(On),lc.copy(ee.position),lc.add(iM[W]),ee.up.copy(rM[W]),ee.lookAt(lc),ee.updateMatrixWorld(),te.makeTranslation(-On.x,-On.y,-On.z),Rd.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Rd,ee.coordinateSystem,ee.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)t.setRenderTarget(j.map,W),t.clear();else{W===0&&(t.setRenderTarget(j.map),t.clear());let ee=j.getViewport(W);s.set(n.x*ee.x,n.y*ee.y,n.x*ee.z,n.y*ee.w),D.viewport(s)}r=j.getFrustum(W),_(C,x,Z,V,this.type)}j.isPointLightShadow!==!0&&this.type===Nn&&y(j,x),j.needsUpdate=!1}m=this.type,f.needsUpdate=!1,t.setRenderTarget(S,I,L)};function y(w,C){let x=e.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new bt(a.x,a.y,{format:ji,type:Bt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(C,null,x,u,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(C,null,x,p,v,null)}function M(w,C,x,S){let I=null,L=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)I=L;else if(I=x.isPointLight===!0?l:o,t.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let D=I.uuid,z=C.uuid,N=c[D];N===void 0&&(N={},c[D]=N);let U=N[z];U===void 0&&(U=I.clone(),N[z]=U,C.addEventListener("dispose",b)),I=U}if(I.visible=C.visible,I.wireframe=C.wireframe,S===Nn?I.side=C.shadowSide!==null?C.shadowSide:C.side:I.side=C.shadowSide!==null?C.shadowSide:d[C.side],I.alphaMap=C.alphaMap,I.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,I.map=C.map,I.clipShadows=C.clipShadows,I.clippingPlanes=C.clippingPlanes,I.clipIntersection=C.clipIntersection,I.displacementMap=C.displacementMap,I.displacementScale=C.displacementScale,I.displacementBias=C.displacementBias,I.wireframeLinewidth=C.wireframeLinewidth,I.linewidth=C.linewidth,x.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let D=t.properties.get(I);D.light=x}return I}function _(w,C,x,S,I){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Nn)&&(!w.frustumCulled||w.intersectsFrustum(r))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);let D=e.update(w),z=w.material;if(Array.isArray(z)){let N=D.groups;for(let U=0,V=N.length;U<V;U++){let j=N[U],q=z[j.materialIndex];if(q&&q.visible){let k=M(w,q,S,I);w.onBeforeShadow(t,w,C,x,D,k,j),t.renderBufferDirect(x,null,D,k,w,j),w.onAfterShadow(t,w,C,x,D,k,j)}}}else if(z.visible){let N=M(w,z,S,I);w.onBeforeShadow(t,w,C,x,D,N,null),t.renderBufferDirect(x,null,D,N,w,null),w.onAfterShadow(t,w,C,x,D,N,null)}}let L=w.children;for(let D=0,z=L.length;D<z;D++)_(L[D],C,x,S,I)}function b(w){w.target.removeEventListener("dispose",b);for(let C in c){let x=c[C],S=w.target.uuid;S in x&&(x[S].dispose(),delete x[S])}}}function nM(t,e){function i(){let Y=!1,ve=new xt,Ee=null,Ge=new xt(0,0,0,0);return{setMask:function(We){Ee!==We&&!Y&&(t.colorMask(We,We,We,We),Ee=We)},setLocked:function(We){Y=We},setClear:function(We,Te,ze,Q,me){me===!0&&(We*=Q,Te*=Q,ze*=Q),ve.set(We,Te,ze,Q),Ge.equals(ve)===!1&&(t.clearColor(We,Te,ze,Q),Ge.copy(ve))},reset:function(){Y=!1,Ee=null,Ge.set(-1,0,0,0)}}}function r(){let Y=!1,ve=!1,Ee=null,Ge=null,We=null;return{setReversed:function(Te){if(ve!==Te){let ze=e.get("EXT_clip_control");Te?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),ve=Te;let Q=We;We=null,this.setClear(Q)}},getReversed:function(){return ve},setTest:function(Te){Te?se(t.DEPTH_TEST):_e(t.DEPTH_TEST)},setMask:function(Te){Ee!==Te&&!Y&&(t.depthMask(Te),Ee=Te)},setFunc:function(Te){if(ve&&(Te=y0[Te]),Ge!==Te){switch(Te){case cc:t.depthFunc(t.NEVER);break;case hc:t.depthFunc(t.ALWAYS);break;case uc:t.depthFunc(t.LESS);break;case Vn:t.depthFunc(t.LEQUAL);break;case dc:t.depthFunc(t.EQUAL);break;case pc:t.depthFunc(t.GEQUAL);break;case fc:t.depthFunc(t.GREATER);break;case mc:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Ge=Te}},setLocked:function(Te){Y=Te},setClear:function(Te){We!==Te&&(We=Te,ve&&(Te=1-Te),t.clearDepth(Te))},reset:function(){Y=!1,Ee=null,Ge=null,We=null,ve=!1}}}function a(){let Y=!1,ve=null,Ee=null,Ge=null,We=null,Te=null,ze=null,Q=null,me=null;return{setTest:function(ge){Y||(ge?se(t.STENCIL_TEST):_e(t.STENCIL_TEST))},setMask:function(ge){ve!==ge&&!Y&&(t.stencilMask(ge),ve=ge)},setFunc:function(ge,Ue,Ye){(Ee!==ge||Ge!==Ue||We!==Ye)&&(t.stencilFunc(ge,Ue,Ye),Ee=ge,Ge=Ue,We=Ye)},setOp:function(ge,Ue,Ye){(Te!==ge||ze!==Ue||Q!==Ye)&&(t.stencilOp(ge,Ue,Ye),Te=ge,ze=Ue,Q=Ye)},setLocked:function(ge){Y=ge},setClear:function(ge){me!==ge&&(t.clearStencil(ge),me=ge)},reset:function(){Y=!1,ve=null,Ee=null,Ge=null,We=null,Te=null,ze=null,Q=null,me=null}}}let n=new i,s=new r,o=new a,l=new WeakMap,c=new WeakMap,h={},d={},u={},p=new WeakMap,g=[],v=null,f=!1,m=null,y=null,M=null,_=null,b=null,w=null,C=null,x=new tt(0,0,0),S=0,I=!1,L=null,D=null,z=null,N=null,U=null,V=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,q=0,k=t.getParameter(t.VERSION);k.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(k)[1]),j=q>=1):k.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),j=q>=2);let H=null,W={},Z=t.getParameter(t.SCISSOR_BOX),ee=t.getParameter(t.VIEWPORT),te=new xt().fromArray(Z),re=new xt().fromArray(ee);function G(Y,ve,Ee,Ge){let We=new Uint8Array(4),Te=t.createTexture();t.bindTexture(Y,Te),t.texParameteri(Y,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(Y,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ze=0;ze<Ee;ze++)Y===t.TEXTURE_3D||Y===t.TEXTURE_2D_ARRAY?t.texImage3D(ve,0,t.RGBA,1,1,Ge,0,t.RGBA,t.UNSIGNED_BYTE,We):t.texImage2D(ve+ze,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,We);return Te}let ae={};ae[t.TEXTURE_2D]=G(t.TEXTURE_2D,t.TEXTURE_2D,1),ae[t.TEXTURE_CUBE_MAP]=G(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[t.TEXTURE_2D_ARRAY]=G(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ae[t.TEXTURE_3D]=G(t.TEXTURE_3D,t.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),se(t.DEPTH_TEST),s.setFunc(Vn),Fe(!1),Le(mu),se(t.CULL_FACE),Me(Cr);function se(Y){h[Y]!==!0&&(t.enable(Y),h[Y]=!0)}function _e(Y){h[Y]!==!1&&(t.disable(Y),h[Y]=!1)}function Ae(Y,ve){return u[Y]!==ve?(t.bindFramebuffer(Y,ve),u[Y]=ve,Y===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=ve),Y===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=ve),!0):!1}function de(Y,ve){let Ee=g,Ge=!1;if(Y){Ee=p.get(ve),Ee===void 0&&(Ee=[],p.set(ve,Ee));let We=Y.textures;if(Ee.length!==We.length||Ee[0]!==t.COLOR_ATTACHMENT0){for(let Te=0,ze=We.length;Te<ze;Te++)Ee[Te]=t.COLOR_ATTACHMENT0+Te;Ee.length=We.length,Ge=!0}}else Ee[0]!==t.BACK&&(Ee[0]=t.BACK,Ge=!0);Ge&&t.drawBuffers(Ee)}function Ne(Y){return v!==Y?(t.useProgram(Y),v=Y,!0):!1}let ue={[Xr]:t.FUNC_ADD,[kg]:t.FUNC_SUBTRACT,[Gg]:t.FUNC_REVERSE_SUBTRACT};ue[Vg]=t.MIN,ue[Wg]=t.MAX;let he={[Xg]:t.ZERO,[ih]:t.ONE,[jg]:t.SRC_COLOR,[Cd]:t.SRC_ALPHA,[Jg]:t.SRC_ALPHA_SATURATE,[$g]:t.DST_COLOR,[Yg]:t.DST_ALPHA,[qg]:t.ONE_MINUS_SRC_COLOR,[co]:t.ONE_MINUS_SRC_ALPHA,[Kg]:t.ONE_MINUS_DST_COLOR,[Zg]:t.ONE_MINUS_DST_ALPHA,[Qg]:t.CONSTANT_COLOR,[e0]:t.ONE_MINUS_CONSTANT_COLOR,[t0]:t.CONSTANT_ALPHA,[i0]:t.ONE_MINUS_CONSTANT_ALPHA};function Me(Y,ve,Ee,Ge,We,Te,ze,Q,me,ge){if(Y===Cr){f===!0&&(_e(t.BLEND),f=!1);return}if(f===!1&&(se(t.BLEND),f=!0),Y!==th){if(Y!==m||ge!==I){if((y!==Xr||b!==Xr)&&(t.blendEquation(t.FUNC_ADD),y=Xr,b=Xr),ge)switch(Y){case zn:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case gu:t.blendFunc(t.ONE,t.ONE);break;case vu:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case xu:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:at("WebGLState: Invalid blending: ",Y);break}else switch(Y){case zn:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case gu:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case vu:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xu:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",Y);break}M=null,_=null,w=null,C=null,x.set(0,0,0),S=0,m=Y,I=ge}return}We=We||ve,Te=Te||Ee,ze=ze||Ge,(ve!==y||We!==b)&&(t.blendEquationSeparate(ue[ve],ue[We]),y=ve,b=We),(Ee!==M||Ge!==_||Te!==w||ze!==C)&&(t.blendFuncSeparate(he[Ee],he[Ge],he[Te],he[ze]),M=Ee,_=Ge,w=Te,C=ze),(Q.equals(x)===!1||me!==S)&&(t.blendColor(Q.r,Q.g,Q.b,me),x.copy(Q),S=me),m=Y,I=!1}function Ie(Y,ve){Y.side===gt?_e(t.CULL_FACE):se(t.CULL_FACE);let Ee=Y.side===vi;ve&&(Ee=!Ee),Fe(Ee),Y.blending===zn&&Y.transparent===!1?Me(Cr):Me(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),s.setFunc(Y.depthFunc),s.setTest(Y.depthTest),s.setMask(Y.depthWrite),n.setMask(Y.colorWrite);let Ge=Y.stencilWrite;o.setTest(Ge),Ge&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),O(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?se(t.SAMPLE_ALPHA_TO_COVERAGE):_e(t.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(Y){L!==Y&&(Y?t.frontFace(t.CW):t.frontFace(t.CCW),L=Y)}function Le(Y){Y!==Bg?(se(t.CULL_FACE),Y!==D&&(Y===mu?t.cullFace(t.BACK):Y===zg?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):_e(t.CULL_FACE),D=Y}function A(Y){Y!==z&&(j&&t.lineWidth(Y),z=Y)}function O(Y,ve,Ee){Y?(se(t.POLYGON_OFFSET_FILL),(N!==ve||U!==Ee)&&(N=ve,U=Ee,s.getReversed()&&(ve=-ve),t.polygonOffset(ve,Ee))):_e(t.POLYGON_OFFSET_FILL)}function $(Y){Y?se(t.SCISSOR_TEST):_e(t.SCISSOR_TEST)}function R(Y){Y===void 0&&(Y=t.TEXTURE0+V-1),H!==Y&&(t.activeTexture(Y),H=Y)}function ce(Y,ve,Ee){Ee===void 0&&(H===null?Ee=t.TEXTURE0+V-1:Ee=H);let Ge=W[Ee];Ge===void 0&&(Ge={type:void 0,texture:void 0},W[Ee]=Ge),(Ge.type!==Y||Ge.texture!==ve)&&(H!==Ee&&(t.activeTexture(Ee),H=Ee),t.bindTexture(Y,ve||ae[Y]),Ge.type=Y,Ge.texture=ve)}function xe(){let Y=W[H];Y!==void 0&&Y.type!==void 0&&(t.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function we(){try{t.compressedTexImage2D(...arguments)}catch(Y){at("WebGLState:",Y)}}function T(){try{t.compressedTexImage3D(...arguments)}catch(Y){at("WebGLState:",Y)}}function E(){try{t.texSubImage2D(...arguments)}catch(Y){at("WebGLState:",Y)}}function B(){try{t.texSubImage3D(...arguments)}catch(Y){at("WebGLState:",Y)}}function J(){try{t.compressedTexSubImage2D(...arguments)}catch(Y){at("WebGLState:",Y)}}function oe(){try{t.compressedTexSubImage3D(...arguments)}catch(Y){at("WebGLState:",Y)}}function fe(){try{t.texStorage2D(...arguments)}catch(Y){at("WebGLState:",Y)}}function Se(){try{t.texStorage3D(...arguments)}catch(Y){at("WebGLState:",Y)}}function X(){try{t.texImage2D(...arguments)}catch(Y){at("WebGLState:",Y)}}function Re(){try{t.texImage3D(...arguments)}catch(Y){at("WebGLState:",Y)}}function Ce(Y){return d[Y]!==void 0?d[Y]:t.getParameter(Y)}function Pe(Y,ve){d[Y]!==ve&&(t.pixelStorei(Y,ve),d[Y]=ve)}function pe(Y){te.equals(Y)===!1&&(t.scissor(Y.x,Y.y,Y.z,Y.w),te.copy(Y))}function Ve(Y){re.equals(Y)===!1&&(t.viewport(Y.x,Y.y,Y.z,Y.w),re.copy(Y))}function je(Y,ve){let Ee=c.get(ve);Ee===void 0&&(Ee=new WeakMap,c.set(ve,Ee));let Ge=Ee.get(Y);Ge===void 0&&(Ge=t.getUniformBlockIndex(ve,Y.name),Ee.set(Y,Ge))}function et(Y,ve){let Ee=c.get(ve).get(Y);l.get(ve)!==Ee&&(t.uniformBlockBinding(ve,Ee,Y.__bindingPointIndex),l.set(ve,Ee))}function pt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),s.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},d={},H=null,W={},u={},p=new WeakMap,g=[],v=null,f=!1,m=null,y=null,M=null,_=null,b=null,w=null,C=null,x=new tt(0,0,0),S=0,I=!1,L=null,D=null,z=null,N=null,U=null,te.set(0,0,t.canvas.width,t.canvas.height),re.set(0,0,t.canvas.width,t.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:se,disable:_e,bindFramebuffer:Ae,drawBuffers:de,useProgram:Ne,setBlending:Me,setMaterial:Ie,setFlipSided:Fe,setCullFace:Le,setLineWidth:A,setPolygonOffset:O,setScissorTest:$,activeTexture:R,bindTexture:ce,unbindTexture:xe,compressedTexImage2D:we,compressedTexImage3D:T,texImage2D:X,texImage3D:Re,pixelStorei:Pe,getParameter:Ce,updateUBOMapping:je,uniformBlockBinding:et,texStorage2D:fe,texStorage3D:Se,texSubImage2D:E,texSubImage3D:B,compressedTexSubImage2D:J,compressedTexSubImage3D:oe,scissor:pe,viewport:Ve,reset:pt}}function sM(t,e,i,r,a,n,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,h=new WeakMap,d=new Set,u,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(T,E){return g?new OffscreenCanvas(T,E):qn("canvas")}function f(T,E,B){let J=1,oe=we(T);if((oe.width>B||oe.height>B)&&(J=B/Math.max(oe.width,oe.height)),J<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let fe=Math.floor(J*oe.width),Se=Math.floor(J*oe.height);u===void 0&&(u=v(fe,Se));let X=E?v(fe,Se):u;return X.width=fe,X.height=Se,X.getContext("2d").drawImage(T,0,0,fe,Se),rt("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+fe+"x"+Se+")."),X}else return"data"in T&&rt("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),T;return T}function m(T){return T.generateMipmaps}function y(T){t.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?t.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function _(T,E,B,J,oe,fe=!1){if(T!==null){if(t[T]!==void 0)return t[T];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Se;J&&(Se=e.get("EXT_texture_norm16"),Se||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=E;if(E===t.RED&&(B===t.FLOAT&&(X=t.R32F),B===t.HALF_FLOAT&&(X=t.R16F),B===t.UNSIGNED_BYTE&&(X=t.R8),B===t.UNSIGNED_SHORT&&Se&&(X=Se.R16_EXT),B===t.SHORT&&Se&&(X=Se.R16_SNORM_EXT)),E===t.RED_INTEGER&&(B===t.UNSIGNED_BYTE&&(X=t.R8UI),B===t.UNSIGNED_SHORT&&(X=t.R16UI),B===t.UNSIGNED_INT&&(X=t.R32UI),B===t.BYTE&&(X=t.R8I),B===t.SHORT&&(X=t.R16I),B===t.INT&&(X=t.R32I)),E===t.RG&&(B===t.FLOAT&&(X=t.RG32F),B===t.HALF_FLOAT&&(X=t.RG16F),B===t.UNSIGNED_BYTE&&(X=t.RG8),B===t.UNSIGNED_SHORT&&Se&&(X=Se.RG16_EXT),B===t.SHORT&&Se&&(X=Se.RG16_SNORM_EXT)),E===t.RG_INTEGER&&(B===t.UNSIGNED_BYTE&&(X=t.RG8UI),B===t.UNSIGNED_SHORT&&(X=t.RG16UI),B===t.UNSIGNED_INT&&(X=t.RG32UI),B===t.BYTE&&(X=t.RG8I),B===t.SHORT&&(X=t.RG16I),B===t.INT&&(X=t.RG32I)),E===t.RGB_INTEGER&&(B===t.UNSIGNED_BYTE&&(X=t.RGB8UI),B===t.UNSIGNED_SHORT&&(X=t.RGB16UI),B===t.UNSIGNED_INT&&(X=t.RGB32UI),B===t.BYTE&&(X=t.RGB8I),B===t.SHORT&&(X=t.RGB16I),B===t.INT&&(X=t.RGB32I)),E===t.RGBA_INTEGER&&(B===t.UNSIGNED_BYTE&&(X=t.RGBA8UI),B===t.UNSIGNED_SHORT&&(X=t.RGBA16UI),B===t.UNSIGNED_INT&&(X=t.RGBA32UI),B===t.BYTE&&(X=t.RGBA8I),B===t.SHORT&&(X=t.RGBA16I),B===t.INT&&(X=t.RGBA32I)),E===t.RGB&&(B===t.UNSIGNED_SHORT&&Se&&(X=Se.RGB16_EXT),B===t.SHORT&&Se&&(X=Se.RGB16_SNORM_EXT),B===t.UNSIGNED_INT_5_9_9_9_REV&&(X=t.RGB9_E5),B===t.UNSIGNED_INT_10F_11F_11F_REV&&(X=t.R11F_G11F_B10F)),E===t.RGBA){let Re=fe?no:yt.getTransfer(oe);B===t.FLOAT&&(X=t.RGBA32F),B===t.HALF_FLOAT&&(X=t.RGBA16F),B===t.UNSIGNED_BYTE&&(X=Re===Et?t.SRGB8_ALPHA8:t.RGBA8),B===t.UNSIGNED_SHORT&&Se&&(X=Se.RGBA16_EXT),B===t.SHORT&&Se&&(X=Se.RGBA16_SNORM_EXT),B===t.UNSIGNED_SHORT_4_4_4_4&&(X=t.RGBA4),B===t.UNSIGNED_SHORT_5_5_5_1&&(X=t.RGB5_A1)}return(X===t.R16F||X===t.R32F||X===t.RG16F||X===t.RG32F||X===t.RGBA16F||X===t.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function b(T,E){let B;return T?E===null||E===pr||E===jn?B=t.DEPTH24_STENCIL8:E===Ji?B=t.DEPTH32F_STENCIL8:E===Xn&&(B=t.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===pr||E===jn?B=t.DEPTH_COMPONENT24:E===Ji?B=t.DEPTH_COMPONENT32F:E===Xn&&(B=t.DEPTH_COMPONENT16),B}function w(T,E){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==li&&T.minFilter!==Lt?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function C(T){let E=T.target;E.removeEventListener("dispose",C),S(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function x(T){let E=T.target;E.removeEventListener("dispose",x),L(E)}function S(T){let E=r.get(T);if(E.__webglInit===void 0)return;let B=T.source,J=p.get(B);if(J){let oe=J[E.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&I(T),Object.keys(J).length===0&&p.delete(B)}r.remove(T)}function I(T){let E=r.get(T);t.deleteTexture(E.__webglTexture);let B=T.source,J=p.get(B);delete J[E.__cacheKey],s.memory.textures--}function L(T){let E=r.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),r.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let oe=0;oe<E.__webglFramebuffer[J].length;oe++)t.deleteFramebuffer(E.__webglFramebuffer[J][oe]);else t.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)t.deleteFramebuffer(E.__webglFramebuffer[J]);else t.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&t.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&t.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&t.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let B=T.textures;for(let J=0,oe=B.length;J<oe;J++){let fe=r.get(B[J]);fe.__webglTexture&&(t.deleteTexture(fe.__webglTexture),s.memory.textures--),r.remove(B[J])}r.remove(T)}let D=0;function z(){D=0}function N(){return D}function U(T){D=T}function V(){let T=D;return T>=a.maxTextures&&rt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+a.maxTextures),D+=1,T}function j(T){let E=[];return E.push(T.wrapS),E.push(T.wrapT),E.push(T.wrapR||0),E.push(T.magFilter),E.push(T.minFilter),E.push(T.anisotropy),E.push(T.internalFormat),E.push(T.format),E.push(T.type),E.push(T.generateMipmaps),E.push(T.premultiplyAlpha),E.push(T.flipY),E.push(T.unpackAlignment),E.push(T.colorSpace),E.join()}function q(T,E){let B=r.get(T);if(T.isVideoTexture&&ce(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&B.__version!==T.version){let J=T.image;if(J===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(B,T,E);return}}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);i.bindTexture(t.TEXTURE_2D,B.__webglTexture,t.TEXTURE0+E)}function k(T,E){let B=r.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){_e(B,T,E);return}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);i.bindTexture(t.TEXTURE_2D_ARRAY,B.__webglTexture,t.TEXTURE0+E)}function H(T,E){let B=r.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){_e(B,T,E);return}i.bindTexture(t.TEXTURE_3D,B.__webglTexture,t.TEXTURE0+E)}function W(T,E){let B=r.get(T);if(T.isCubeDepthTexture!==!0&&T.version>0&&B.__version!==T.version){Ae(B,T,E);return}i.bindTexture(t.TEXTURE_CUBE_MAP,B.__webglTexture,t.TEXTURE0+E)}let Z={[Ii]:t.REPEAT,[Li]:t.CLAMP_TO_EDGE,[Wn]:t.MIRRORED_REPEAT},ee={[li]:t.NEAREST,[n0]:t.NEAREST_MIPMAP_NEAREST,[vs]:t.NEAREST_MIPMAP_LINEAR,[Lt]:t.LINEAR,[Al]:t.LINEAR_MIPMAP_NEAREST,[Qt]:t.LINEAR_MIPMAP_LINEAR},te={[c0]:t.NEVER,[f0]:t.ALWAYS,[h0]:t.LESS,[ch]:t.LEQUAL,[u0]:t.EQUAL,[hh]:t.GEQUAL,[d0]:t.GREATER,[p0]:t.NOTEQUAL};function re(T,E){if(E.type===Ji&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Lt||E.magFilter===Al||E.magFilter===vs||E.magFilter===Qt||E.minFilter===Lt||E.minFilter===Al||E.minFilter===vs||E.minFilter===Qt)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(T,t.TEXTURE_WRAP_S,Z[E.wrapS]),t.texParameteri(T,t.TEXTURE_WRAP_T,Z[E.wrapT]),(T===t.TEXTURE_3D||T===t.TEXTURE_2D_ARRAY)&&t.texParameteri(T,t.TEXTURE_WRAP_R,Z[E.wrapR]),t.texParameteri(T,t.TEXTURE_MAG_FILTER,ee[E.magFilter]),t.texParameteri(T,t.TEXTURE_MIN_FILTER,ee[E.minFilter]),E.compareFunction&&(t.texParameteri(T,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(T,t.TEXTURE_COMPARE_FUNC,te[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===li||E.minFilter!==vs&&E.minFilter!==Qt||E.type===Ji&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");t.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,a.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function G(T,E){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",C));let J=E.source,oe=p.get(J);oe===void 0&&(oe={},p.set(J,oe));let fe=j(E);if(fe!==T.__cacheKey){oe[fe]===void 0&&(oe[fe]={texture:t.createTexture(),usedTimes:0},s.memory.textures++,B=!0),oe[fe].usedTimes++;let Se=oe[T.__cacheKey];Se!==void 0&&(oe[T.__cacheKey].usedTimes--,Se.usedTimes===0&&I(E)),T.__cacheKey=fe,T.__webglTexture=oe[fe].texture}return B}function ae(T,E,B){return Math.floor(Math.floor(T/B)/E)}function se(T,E,B,J){let oe=T.updateRanges;if(oe.length===0)i.texSubImage2D(t.TEXTURE_2D,0,0,0,E.width,E.height,B,J,E.data);else{oe.sort((Ce,Pe)=>Ce.start-Pe.start);let fe=0;for(let Ce=1;Ce<oe.length;Ce++){let Pe=oe[fe],pe=oe[Ce],Ve=Pe.start+Pe.count,je=ae(pe.start,E.width,4),et=ae(Pe.start,E.width,4);pe.start<=Ve+1&&je===et&&ae(pe.start+pe.count-1,E.width,4)===je?Pe.count=Math.max(Pe.count,pe.start+pe.count-Pe.start):(++fe,oe[fe]=pe)}oe.length=fe+1;let Se=i.getParameter(t.UNPACK_ROW_LENGTH),X=i.getParameter(t.UNPACK_SKIP_PIXELS),Re=i.getParameter(t.UNPACK_SKIP_ROWS);i.pixelStorei(t.UNPACK_ROW_LENGTH,E.width);for(let Ce=0,Pe=oe.length;Ce<Pe;Ce++){let pe=oe[Ce],Ve=Math.floor(pe.start/4),je=Math.ceil(pe.count/4),et=Ve%E.width,pt=Math.floor(Ve/E.width),Y=je;i.pixelStorei(t.UNPACK_SKIP_PIXELS,et),i.pixelStorei(t.UNPACK_SKIP_ROWS,pt),i.texSubImage2D(t.TEXTURE_2D,0,et,pt,Y,1,B,J,E.data)}T.clearUpdateRanges(),i.pixelStorei(t.UNPACK_ROW_LENGTH,Se),i.pixelStorei(t.UNPACK_SKIP_PIXELS,X),i.pixelStorei(t.UNPACK_SKIP_ROWS,Re)}}function _e(T,E,B){let J=t.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=t.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=t.TEXTURE_3D);let oe=G(T,E),fe=E.source;i.bindTexture(J,T.__webglTexture,t.TEXTURE0+B);let Se=r.get(fe);if(fe.version!==Se.__version||oe===!0){if(i.activeTexture(t.TEXTURE0+B),!(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)){let ve=yt.getPrimaries(yt.workingColorSpace),Ee=E.colorSpace===ai?null:yt.getPrimaries(E.colorSpace),Ge=E.colorSpace===ai||ve===Ee?t.NONE:t.BROWSER_DEFAULT_WEBGL;i.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}i.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment);let X=f(E.image,!1,a.maxTextureSize);X=xe(E,X);let Re=n.convert(E.format,E.colorSpace),Ce=n.convert(E.type),Pe=_(E.internalFormat,Re,Ce,E.normalized,E.colorSpace,E.isVideoTexture);re(J,E);let pe,Ve=E.mipmaps,je=E.isVideoTexture!==!0,et=Se.__version===void 0||oe===!0,pt=fe.dataReady,Y=w(E,X);if(E.isDepthTexture)Pe=b(E.format===da,E.type),et&&(je?i.texStorage2D(t.TEXTURE_2D,1,Pe,X.width,X.height):i.texImage2D(t.TEXTURE_2D,0,Pe,X.width,X.height,0,Re,Ce,null));else if(E.isDataTexture)if(Ve.length>0){je&&et&&i.texStorage2D(t.TEXTURE_2D,Y,Pe,Ve[0].width,Ve[0].height);for(let ve=0,Ee=Ve.length;ve<Ee;ve++)pe=Ve[ve],je?pt&&i.texSubImage2D(t.TEXTURE_2D,ve,0,0,pe.width,pe.height,Re,Ce,pe.data):i.texImage2D(t.TEXTURE_2D,ve,Pe,pe.width,pe.height,0,Re,Ce,pe.data);E.generateMipmaps=!1}else je?(et&&i.texStorage2D(t.TEXTURE_2D,Y,Pe,X.width,X.height),pt&&se(E,X,Re,Ce)):i.texImage2D(t.TEXTURE_2D,0,Pe,X.width,X.height,0,Re,Ce,X.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){je&&et&&i.texStorage3D(t.TEXTURE_2D_ARRAY,Y,Pe,Ve[0].width,Ve[0].height,X.depth);for(let ve=0,Ee=Ve.length;ve<Ee;ve++)if(pe=Ve[ve],E.format!==ci)if(Re!==null)if(je){if(pt)if(E.layerUpdates.size>0){let Ge=od(pe.width,pe.height,E.format,E.type);for(let We of E.layerUpdates){let Te=pe.data.subarray(We*Ge/pe.data.BYTES_PER_ELEMENT,(We+1)*Ge/pe.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ve,0,0,We,pe.width,pe.height,1,Re,Te)}}else i.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ve,0,0,0,pe.width,pe.height,X.depth,Re,pe.data)}else i.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ve,Pe,pe.width,pe.height,X.depth,0,pe.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?pt&&i.texSubImage3D(t.TEXTURE_2D_ARRAY,ve,0,0,0,pe.width,pe.height,X.depth,Re,Ce,pe.data):i.texImage3D(t.TEXTURE_2D_ARRAY,ve,Pe,pe.width,pe.height,X.depth,0,Re,Ce,pe.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{je&&et&&i.texStorage2D(t.TEXTURE_2D,Y,Pe,Ve[0].width,Ve[0].height);for(let ve=0,Ee=Ve.length;ve<Ee;ve++)pe=Ve[ve],E.format!==ci?Re!==null?je?pt&&i.compressedTexSubImage2D(t.TEXTURE_2D,ve,0,0,pe.width,pe.height,Re,pe.data):i.compressedTexImage2D(t.TEXTURE_2D,ve,Pe,pe.width,pe.height,0,pe.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?pt&&i.texSubImage2D(t.TEXTURE_2D,ve,0,0,pe.width,pe.height,Re,Ce,pe.data):i.texImage2D(t.TEXTURE_2D,ve,Pe,pe.width,pe.height,0,Re,Ce,pe.data)}else if(E.isDataArrayTexture)if(je){if(et&&i.texStorage3D(t.TEXTURE_2D_ARRAY,Y,Pe,X.width,X.height,X.depth),pt)if(E.layerUpdates.size>0){let ve=od(X.width,X.height,E.format,E.type);for(let Ee of E.layerUpdates){let Ge=X.data.subarray(Ee*ve/X.data.BYTES_PER_ELEMENT,(Ee+1)*ve/X.data.BYTES_PER_ELEMENT);i.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ee,X.width,X.height,1,Re,Ce,Ge)}E.clearLayerUpdates()}else i.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,Re,Ce,X.data)}else i.texImage3D(t.TEXTURE_2D_ARRAY,0,Pe,X.width,X.height,X.depth,0,Re,Ce,X.data);else if(E.isData3DTexture)je?(et&&i.texStorage3D(t.TEXTURE_3D,Y,Pe,X.width,X.height,X.depth),pt&&i.texSubImage3D(t.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,Re,Ce,X.data)):i.texImage3D(t.TEXTURE_3D,0,Pe,X.width,X.height,X.depth,0,Re,Ce,X.data);else if(E.isFramebufferTexture){if(et)if(je)i.texStorage2D(t.TEXTURE_2D,Y,Pe,X.width,X.height);else{let ve=X.width,Ee=X.height;for(let Ge=0;Ge<Y;Ge++)i.texImage2D(t.TEXTURE_2D,Ge,Pe,ve,Ee,0,Re,Ce,null),ve>>=1,Ee>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in t){let ve=t.canvas;if(ve.hasAttribute("layoutsubtree")||ve.setAttribute("layoutsubtree","true"),X.parentNode!==ve){ve.appendChild(X),d.add(E),ve.onpaint=Ee=>{let Ge=Ee.changedElements;for(let We of d)Ge.includes(We.image)&&(We.needsUpdate=!0)},ve.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,X);else{let Ee=t.RGBA,Ge=t.RGBA,We=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Ee,Ge,We,X)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Ve.length>0){if(je&&et){let ve=we(Ve[0]);i.texStorage2D(t.TEXTURE_2D,Y,Pe,ve.width,ve.height)}for(let ve=0,Ee=Ve.length;ve<Ee;ve++)pe=Ve[ve],je?pt&&i.texSubImage2D(t.TEXTURE_2D,ve,0,0,Re,Ce,pe):i.texImage2D(t.TEXTURE_2D,ve,Pe,Re,Ce,pe);E.generateMipmaps=!1}else if(je){if(et){let ve=we(X);i.texStorage2D(t.TEXTURE_2D,Y,Pe,ve.width,ve.height)}pt&&i.texSubImage2D(t.TEXTURE_2D,0,0,0,Re,Ce,X)}else i.texImage2D(t.TEXTURE_2D,0,Pe,Re,Ce,X);m(E)&&y(J),Se.__version=fe.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function Ae(T,E,B){if(E.image.length!==6)return;let J=G(T,E),oe=E.source;i.bindTexture(t.TEXTURE_CUBE_MAP,T.__webglTexture,t.TEXTURE0+B);let fe=r.get(oe);if(oe.version!==fe.__version||J===!0){i.activeTexture(t.TEXTURE0+B);let Se=yt.getPrimaries(yt.workingColorSpace),X=E.colorSpace===ai?null:yt.getPrimaries(E.colorSpace),Re=E.colorSpace===ai||Se===X?t.NONE:t.BROWSER_DEFAULT_WEBGL;i.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Ce=E.isCompressedTexture||E.image[0].isCompressedTexture,Pe=E.image[0]&&E.image[0].isDataTexture,pe=[];for(let Te=0;Te<6;Te++)!Ce&&!Pe?pe[Te]=f(E.image[Te],!0,a.maxCubemapSize):pe[Te]=Pe?E.image[Te].image:E.image[Te],pe[Te]=xe(E,pe[Te]);let Ve=pe[0],je=n.convert(E.format,E.colorSpace),et=n.convert(E.type),pt=_(E.internalFormat,je,et,E.normalized,E.colorSpace),Y=E.isVideoTexture!==!0,ve=fe.__version===void 0||J===!0,Ee=oe.dataReady,Ge=w(E,Ve);re(t.TEXTURE_CUBE_MAP,E);let We;if(Ce){Y&&ve&&i.texStorage2D(t.TEXTURE_CUBE_MAP,Ge,pt,Ve.width,Ve.height);for(let Te=0;Te<6;Te++){We=pe[Te].mipmaps;for(let ze=0;ze<We.length;ze++){let Q=We[ze];E.format!==ci?je!==null?Y?Ee&&i.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ze,0,0,Q.width,Q.height,je,Q.data):i.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ze,pt,Q.width,Q.height,0,Q.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?Ee&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ze,0,0,Q.width,Q.height,je,et,Q.data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ze,pt,Q.width,Q.height,0,je,et,Q.data)}}}else{if(We=E.mipmaps,Y&&ve){We.length>0&&Ge++;let Te=we(pe[0]);i.texStorage2D(t.TEXTURE_CUBE_MAP,Ge,pt,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Pe){Y?Ee&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,pe[Te].width,pe[Te].height,je,et,pe[Te].data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,pt,pe[Te].width,pe[Te].height,0,je,et,pe[Te].data);for(let ze=0;ze<We.length;ze++){let Q=We[ze].image[Te].image;Y?Ee&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ze+1,0,0,Q.width,Q.height,je,et,Q.data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ze+1,pt,Q.width,Q.height,0,je,et,Q.data)}}else{Y?Ee&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,je,et,pe[Te]):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,pt,je,et,pe[Te]);for(let ze=0;ze<We.length;ze++){let Q=We[ze];Y?Ee&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ze+1,0,0,je,et,Q.image[Te]):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ze+1,pt,je,et,Q.image[Te])}}}m(E)&&y(t.TEXTURE_CUBE_MAP),fe.__version=oe.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function de(T,E,B,J,oe,fe){let Se=n.convert(B.format,B.colorSpace),X=n.convert(B.type),Re=_(B.internalFormat,Se,X,B.normalized,B.colorSpace),Ce=r.get(E),Pe=r.get(B);if(Pe.__renderTarget=E,!Ce.__hasExternalTextures){let pe=Math.max(1,E.width>>fe),Ve=Math.max(1,E.height>>fe);oe===t.TEXTURE_3D||oe===t.TEXTURE_2D_ARRAY?i.texImage3D(oe,fe,Re,pe,Ve,E.depth,0,Se,X,null):i.texImage2D(oe,fe,Re,pe,Ve,0,Se,X,null)}i.bindFramebuffer(t.FRAMEBUFFER,T),R(E)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,J,oe,Pe.__webglTexture,0,$(E)):(oe===t.TEXTURE_2D||oe>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,J,oe,Pe.__webglTexture,fe),i.bindFramebuffer(t.FRAMEBUFFER,null)}function Ne(T,E,B){if(t.bindRenderbuffer(t.RENDERBUFFER,T),E.depthBuffer){let J=E.depthTexture,oe=J&&J.isDepthTexture?J.type:null,fe=b(E.stencilBuffer,oe),Se=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;R(E)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,$(E),fe,E.width,E.height):B?t.renderbufferStorageMultisample(t.RENDERBUFFER,$(E),fe,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,fe,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Se,t.RENDERBUFFER,T)}else{let J=E.textures;for(let oe=0;oe<J.length;oe++){let fe=J[oe],Se=n.convert(fe.format,fe.colorSpace),X=n.convert(fe.type),Re=_(fe.internalFormat,Se,X,fe.normalized,fe.colorSpace);R(E)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,$(E),Re,E.width,E.height):B?t.renderbufferStorageMultisample(t.RENDERBUFFER,$(E),Re,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,Re,E.width,E.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ue(T,E,B){let J=E.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(t.FRAMEBUFFER,T),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=r.get(E.depthTexture);if(oe.__renderTarget=E,(!oe.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),J){if(oe.__webglInit===void 0&&(oe.__webglInit=!0,E.depthTexture.addEventListener("dispose",C)),oe.__webglTexture===void 0){oe.__webglTexture=t.createTexture(),i.bindTexture(t.TEXTURE_CUBE_MAP,oe.__webglTexture),re(t.TEXTURE_CUBE_MAP,E.depthTexture);let Ce=n.convert(E.depthTexture.format),Pe=n.convert(E.depthTexture.type),pe;E.depthTexture.format===Ir?pe=t.DEPTH_COMPONENT24:E.depthTexture.format===da&&(pe=t.DEPTH24_STENCIL8);for(let Ve=0;Ve<6;Ve++)t.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,pe,E.width,E.height,0,Ce,Pe,null)}}else q(E.depthTexture,0);let fe=oe.__webglTexture,Se=$(E),X=J?t.TEXTURE_CUBE_MAP_POSITIVE_X+B:t.TEXTURE_2D,Re=E.depthTexture.format===da?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ir)R(E)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Re,X,fe,0,Se):t.framebufferTexture2D(t.FRAMEBUFFER,Re,X,fe,0);else if(E.depthTexture.format===da)R(E)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Re,X,fe,0,Se):t.framebufferTexture2D(t.FRAMEBUFFER,Re,X,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(T){let E=r.get(T),B=T.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==T.depthTexture){let J=T.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){let oe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",oe)};J.addEventListener("dispose",oe),E.__depthDisposeCallback=oe}E.__boundDepthTexture=J}if(T.depthTexture&&!E.__autoAllocateDepthBuffer)if(B)for(let J=0;J<6;J++)ue(E.__webglFramebuffer[J],T,J);else{let J=T.texture.mipmaps;J&&J.length>0?ue(E.__webglFramebuffer[0],T,0):ue(E.__webglFramebuffer,T,0)}else if(B){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(i.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=t.createRenderbuffer(),Ne(E.__webglDepthbuffer[J],T,!1);else{let oe=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=E.__webglDepthbuffer[J];t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,oe,t.RENDERBUFFER,fe)}}else{let J=T.texture.mipmaps;if(J&&J.length>0?i.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=t.createRenderbuffer(),Ne(E.__webglDepthbuffer,T,!1);else{let oe=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=E.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,oe,t.RENDERBUFFER,fe)}}i.bindFramebuffer(t.FRAMEBUFFER,null)}function Me(T,E,B){let J=r.get(T);E!==void 0&&de(J.__webglFramebuffer,T,T.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),B!==void 0&&he(T)}function Ie(T){let E=T.texture,B=r.get(T),J=r.get(E);T.addEventListener("dispose",x);let oe=T.textures,fe=T.isWebGLCubeRenderTarget===!0,Se=oe.length>1;if(Se||(J.__webglTexture===void 0&&(J.__webglTexture=t.createTexture()),J.__version=E.version,s.memory.textures++),fe){B.__webglFramebuffer=[];for(let X=0;X<6;X++)if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer[X]=[];for(let Re=0;Re<E.mipmaps.length;Re++)B.__webglFramebuffer[X][Re]=t.createFramebuffer()}else B.__webglFramebuffer[X]=t.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer=[];for(let X=0;X<E.mipmaps.length;X++)B.__webglFramebuffer[X]=t.createFramebuffer()}else B.__webglFramebuffer=t.createFramebuffer();if(Se)for(let X=0,Re=oe.length;X<Re;X++){let Ce=r.get(oe[X]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=t.createTexture(),s.memory.textures++)}if(T.samples>0&&R(T)===!1){B.__webglMultisampledFramebuffer=t.createFramebuffer(),B.__webglColorRenderbuffer=[],i.bindFramebuffer(t.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let X=0;X<oe.length;X++){let Re=oe[X];B.__webglColorRenderbuffer[X]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,B.__webglColorRenderbuffer[X]);let Ce=n.convert(Re.format,Re.colorSpace),Pe=n.convert(Re.type),pe=_(Re.internalFormat,Ce,Pe,Re.normalized,Re.colorSpace,T.isXRRenderTarget===!0),Ve=$(T);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ve,pe,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+X,t.RENDERBUFFER,B.__webglColorRenderbuffer[X])}t.bindRenderbuffer(t.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=t.createRenderbuffer(),Ne(B.__webglDepthRenderbuffer,T,!0)),i.bindFramebuffer(t.FRAMEBUFFER,null)}}if(fe){i.bindTexture(t.TEXTURE_CUBE_MAP,J.__webglTexture),re(t.TEXTURE_CUBE_MAP,E);for(let X=0;X<6;X++)if(E.mipmaps&&E.mipmaps.length>0)for(let Re=0;Re<E.mipmaps.length;Re++)de(B.__webglFramebuffer[X][Re],T,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+X,Re);else de(B.__webglFramebuffer[X],T,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);m(E)&&y(t.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Se){for(let X=0,Re=oe.length;X<Re;X++){let Ce=oe[X],Pe=r.get(Ce),pe=t.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(pe=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),i.bindTexture(pe,Pe.__webglTexture),re(pe,Ce),de(B.__webglFramebuffer,T,Ce,t.COLOR_ATTACHMENT0+X,pe,0),m(Ce)&&y(pe)}i.unbindTexture()}else{let X=t.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(X=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),i.bindTexture(X,J.__webglTexture),re(X,E),E.mipmaps&&E.mipmaps.length>0)for(let Re=0;Re<E.mipmaps.length;Re++)de(B.__webglFramebuffer[Re],T,E,t.COLOR_ATTACHMENT0,X,Re);else de(B.__webglFramebuffer,T,E,t.COLOR_ATTACHMENT0,X,0);m(E)&&y(X),i.unbindTexture()}T.depthBuffer&&he(T)}function Fe(T){let E=T.textures;for(let B=0,J=E.length;B<J;B++){let oe=E[B];if(m(oe)){let fe=M(T),Se=r.get(oe).__webglTexture;i.bindTexture(fe,Se),y(fe),i.unbindTexture()}}}let Le=[],A=[];function O(T){if(T.samples>0){if(R(T)===!1){let E=T.textures,B=T.width,J=T.height,oe=t.COLOR_BUFFER_BIT,fe=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Se=r.get(T),X=E.length>1;if(X)for(let Ce=0;Ce<E.length;Ce++)i.bindFramebuffer(t.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ce,t.RENDERBUFFER,null),i.bindFramebuffer(t.FRAMEBUFFER,Se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ce,t.TEXTURE_2D,null,0);i.bindFramebuffer(t.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let Re=T.texture.mipmaps;Re&&Re.length>0?i.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):i.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ce=0;Ce<E.length;Ce++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(oe|=t.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(oe|=t.STENCIL_BUFFER_BIT)),X){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Se.__webglColorRenderbuffer[Ce]);let Pe=r.get(E[Ce]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Pe,0)}t.blitFramebuffer(0,0,B,J,0,0,B,J,oe,t.NEAREST),l===!0&&(Le.length=0,A.length=0,Le.push(t.COLOR_ATTACHMENT0+Ce),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&(Le.push(fe),A.push(fe),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,A)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Le))}if(i.bindFramebuffer(t.READ_FRAMEBUFFER,null),i.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),X)for(let Ce=0;Ce<E.length;Ce++){i.bindFramebuffer(t.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ce,t.RENDERBUFFER,Se.__webglColorRenderbuffer[Ce]);let Pe=r.get(E[Ce]).__webglTexture;i.bindFramebuffer(t.FRAMEBUFFER,Se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ce,t.TEXTURE_2D,Pe,0)}i.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let E=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[E])}}}function $(T){return Math.min(a.maxSamples,T.samples)}function R(T){let E=r.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ce(T){let E=s.render.frame;h.get(T)!==E&&(h.set(T,E),T.update())}function xe(T,E){let B=T.colorSpace,J=T.format,oe=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==Qa&&B!==ai&&(yt.getTransfer(B)===Et?(J!==ci||oe!==Xi)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",B)),E}function we(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=z,this.getTextureUnits=N,this.setTextureUnits=U,this.setTexture2D=q,this.setTexture2DArray=k,this.setTexture3D=H,this.setTextureCube=W,this.rebindTextures=Me,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=O,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=de,this.useMultisampledRTT=R,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function oM(t,e){function i(r,a=ai){let n,s=yt.getTransfer(a);if(r===Xi)return t.UNSIGNED_BYTE;if(r===ah)return t.UNSIGNED_SHORT_4_4_4_4;if(r===nh)return t.UNSIGNED_SHORT_5_5_5_1;if(r===Hd)return t.UNSIGNED_INT_5_9_9_9_REV;if(r===po)return t.UNSIGNED_INT_10F_11F_11F_REV;if(r===Bd)return t.BYTE;if(r===zd)return t.SHORT;if(r===Xn)return t.UNSIGNED_SHORT;if(r===rh)return t.INT;if(r===pr)return t.UNSIGNED_INT;if(r===Ji)return t.FLOAT;if(r===Bt)return t.HALF_FLOAT;if(r===kd)return t.ALPHA;if(r===fo)return t.RGB;if(r===ci)return t.RGBA;if(r===Ir)return t.DEPTH_COMPONENT;if(r===da)return t.DEPTH_STENCIL;if(r===jr)return t.RED;if(r===sh)return t.RED_INTEGER;if(r===ji)return t.RG;if(r===oh)return t.RG_INTEGER;if(r===lh)return t.RGBA_INTEGER;if(r===Ys||r===Zs||r===$s||r===Ks)if(s===Et)if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===Ys)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Zs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===$s)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ks)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=e.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===Ys)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Zs)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===$s)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ks)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===gc||r===vc||r===xc||r===_c)if(n=e.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===gc)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===vc)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===xc)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===_c)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===yc||r===Sc||r===Mc||r===bc||r===wc||r===io||r===Ec)if(n=e.get("WEBGL_compressed_texture_etc"),n!==null){if(r===yc||r===Sc)return s===Et?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Mc)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===bc)return n.COMPRESSED_R11_EAC;if(r===wc)return n.COMPRESSED_SIGNED_R11_EAC;if(r===io)return n.COMPRESSED_RG11_EAC;if(r===Ec)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Tc||r===Ac||r===Rc||r===Cc||r===Pc||r===Lc||r===Ic||r===Dc||r===Fc||r===Oc||r===Nc||r===Uc||r===Bc||r===zc)if(n=e.get("WEBGL_compressed_texture_astc"),n!==null){if(r===Tc)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ac)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Rc)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Cc)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Pc)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Lc)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ic)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Dc)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Fc)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Oc)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Nc)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Uc)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Bc)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===zc)return s===Et?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Hc||r===kc||r===Gc)if(n=e.get("EXT_texture_compression_bptc"),n!==null){if(r===Hc)return s===Et?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===kc)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Gc)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Vc||r===Wc||r===ro||r===Xc)if(n=e.get("EXT_texture_compression_rgtc"),n!==null){if(r===Vc)return n.COMPRESSED_RED_RGTC1_EXT;if(r===Wc)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ro)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Xc)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===jn?t.UNSIGNED_INT_24_8:t[r]!==void 0?t[r]:null}return{convert:i}}var lM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cM=`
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

}`,hM=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ap(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new nt({vertexShader:lM,fragmentShader:cM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $e(new Bi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uM=class extends ga{constructor(t,e){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,p=null,g=typeof XRWebGLBinding<"u",v=new hM,f={},m=e.getContextAttributes(),y=null,M=null,_=[],b=[],w=new be,C=null,x=null,S=new Jt;S.viewport=new xt;let I=new Jt;I.viewport=new xt;let L=[S,I],D=new c1,z=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ae=_[G];return ae===void 0&&(ae=new Nl,_[G]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(G){let ae=_[G];return ae===void 0&&(ae=new Nl,_[G]=ae),ae.getGripSpace()},this.getHand=function(G){let ae=_[G];return ae===void 0&&(ae=new Nl,_[G]=ae),ae.getHandSpace()};function U(G){let ae=b.indexOf(G.inputSource);if(ae===-1)return;let se=_[ae];se!==void 0&&(se.update(G.inputSource,G.frame,l||n),se.dispatchEvent({type:G.type,data:G.inputSource}))}function V(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",j);for(let G=0;G<_.length;G++){let ae=b[G];ae!==null&&(b[G]=null,_[G].disconnect(ae))}z=null,N=null,v.reset();for(let G in f)delete f[G];if(t.setRenderTarget(y),u=null,d=null,h=null,r=null,M=null,re.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(w.width,w.height,!1),x!==null){let G=x.camera;G.fov=x.fov,G.zoom=x.zoom,G.updateProjectionMatrix(),x=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){a=G,i.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){s=G,i.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",V),r.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(w),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,se=null,_e=null;m.depth&&(_e=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ae=m.stencil?da:Ir,se=m.stencil?jn:pr);let Ae={colorFormat:e.RGBA8,depthFormat:_e,scaleFactor:a};h=this.getBinding(),d=h.createProjectionLayer(Ae),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new bt(d.textureWidth,d.textureHeight,{format:ci,type:Xi,depthTexture:new Yn(d.textureWidth,d.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ae={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(r,e,ae),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new bt(u.framebufferWidth,u.framebufferHeight,{format:ci,type:Xi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),re.setContext(r),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function j(G){for(let ae=0;ae<G.removed.length;ae++){let se=G.removed[ae],_e=b.indexOf(se);_e>=0&&(b[_e]=null,_[_e].disconnect(se))}for(let ae=0;ae<G.added.length;ae++){let se=G.added[ae],_e=b.indexOf(se);if(_e===-1){for(let de=0;de<_.length;de++)if(de>=b.length){b.push(se),_e=de;break}else if(b[de]===null){b[de]=se,_e=de;break}if(_e===-1)break}let Ae=_[_e];Ae&&Ae.connect(se)}}let q=new F,k=new F;function H(G,ae,se){q.setFromMatrixPosition(ae.matrixWorld),k.setFromMatrixPosition(se.matrixWorld);let _e=q.distanceTo(k),Ae=ae.projectionMatrix.elements,de=se.projectionMatrix.elements,Ne=Ae[14]/(Ae[10]-1),ue=Ae[14]/(Ae[10]+1),he=(Ae[9]+1)/Ae[5],Me=(Ae[9]-1)/Ae[5],Ie=(Ae[8]-1)/Ae[0],Fe=(de[8]+1)/de[0],Le=Ne*Ie,A=Ne*Fe,O=_e/(-Ie+Fe),$=O*-Ie;if(ae.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX($),G.translateZ(O),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Ae[10]===-1)G.projectionMatrix.copy(ae.projectionMatrix),G.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let R=Ne+O,ce=ue+O,xe=Le-$,we=A+(_e-$),T=he*ue/ce*R,E=Me*ue/ce*R;G.projectionMatrix.makePerspective(xe,we,T,E,R,ce),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function W(G,ae){ae===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ae.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let ae=G.near,se=G.far;v.texture!==null&&(v.depthNear>0&&(ae=v.depthNear),v.depthFar>0&&(se=v.depthFar)),D.near=I.near=S.near=ae,D.far=I.far=S.far=se,(z!==D.near||N!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,N=D.far),D.layers.mask=G.layers.mask|6,S.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let _e=G.parent,Ae=D.cameras;W(D,_e);for(let de=0;de<Ae.length;de++)W(Ae[de],_e);Ae.length===2?H(D,S,I):D.projectionMatrix.copy(S.projectionMatrix),x===null&&G.isPerspectiveCamera&&(x={camera:G,fov:G.fov,zoom:G.zoom}),Z(G,D,_e)};function Z(G,ae,se){se===null?G.matrix.copy(ae.matrixWorld):(G.matrix.copy(se.matrixWorld),G.matrix.invert(),G.matrix.multiply(ae.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ae.projectionMatrix),G.projectionMatrixInverse.copy(ae.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Yc*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&u===null))return o},this.setFoveation=function(G){o=G,d!==null&&(d.fixedFoveation=G),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=G)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(D)},this.getCameraTexture=function(G){return f[G]};let ee=null;function te(G,ae){if(c=ae.getViewerPose(l||n),p=ae,c!==null){let se=c.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let _e=!1;se.length!==D.cameras.length&&(D.cameras.length=0,_e=!0);for(let de=0;de<se.length;de++){let Ne=se[de],ue=null;if(u!==null)ue=u.getViewport(Ne);else{let Me=h.getViewSubImage(d,Ne);ue=Me.viewport,de===0&&(t.setRenderTargetTextures(M,Me.colorTexture,Me.depthStencilTexture),t.setRenderTarget(M))}let he=L[de];he===void 0&&(he=new Jt,he.layers.enable(de),he.viewport=new xt,L[de]=he),he.matrix.fromArray(Ne.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(Ne.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(ue.x,ue.y,ue.width,ue.height),de===0&&(D.matrix.copy(he.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),_e===!0&&D.cameras.push(he)}let Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){h=i.getBinding();let de=h.getDepthInformation(se[0]);de&&de.isValid&&de.texture&&v.init(de,r.renderState)}if(Ae&&Ae.includes("camera-access")&&g){t.state.unbindTexture(),h=i.getBinding();for(let de=0;de<se.length;de++){let Ne=se[de].camera;if(Ne){let ue=f[Ne];ue||(ue=new ap,f[Ne]=ue);let he=h.getCameraImage(Ne);ue.sourceTexture=he}}}}for(let se=0;se<_.length;se++){let _e=b[se],Ae=_[se];_e!==null&&Ae!==void 0&&Ae.update(_e,ae,l||n)}ee&&ee(G,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),p=null}let re=new Gp;re.setAnimationLoop(te),this.setAnimationLoop=function(G){ee=G},this.dispose=function(){}}},dM=new Je,Yp=new ut;Yp.set(-1,0,0,0,1,0,0,0,1);function pM(t,e){function i(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function r(f,m){m.color.getRGB(f.fogColor.value,Op(t)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function a(f,m,y,M,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?n(f,m):m.isMeshLambertMaterial?(n(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(n(f,m),d(f,m)):m.isMeshPhongMaterial?(n(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(n(f,m),u(f,m),m.isMeshPhysicalMaterial&&p(f,m,_)):m.isMeshMatcapMaterial?(n(f,m),g(f,m)):m.isMeshDepthMaterial?n(f,m):m.isMeshDistanceMaterial?(n(f,m),v(f,m)):m.isMeshNormalMaterial?n(f,m):m.isLineBasicMaterial?(s(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,y,M):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function n(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,i(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,i(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,i(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===vi&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,i(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===vi&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,i(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,i(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,i(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let y=e.get(m),M=y.envMap,_=y.envMapRotation;M&&(f.envMap.value=M,f.envMapRotation.value.setFromMatrix4(dM.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Yp),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,i(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,i(m.aoMap,f.aoMapTransform))}function s(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,i(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,y,M){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*y,f.scale.value=M*.5,m.map&&(f.map.value=m.map,i(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,i(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,i(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,i(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,i(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,i(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,y){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,i(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,i(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,i(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,i(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,i(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===vi&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,i(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,i(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,i(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,i(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,i(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,i(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,i(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function v(f,m){let y=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function fM(t,e,i,r){let a={},n={},s=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){let w=b.program;r.uniformBlockBinding(_,w)}function c(_,b){let w=a[_.id];w===void 0&&(f(_),w=h(_),a[_.id]=w,_.addEventListener("dispose",y));let C=b.program;r.updateUBOMapping(_,C);let x=e.render.frame;n[_.id]!==x&&(u(_),n[_.id]=x)}function h(_){let b=d();_.__bindingPointIndex=b;let w=t.createBuffer(),C=_.__size,x=_.usage;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,C,x),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,b,w),w}function d(){for(let _=0;_<o;_++)if(s.indexOf(_)===-1)return s.push(_),_;return at("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let b=a[_.id],w=_.uniforms,C=_.__cache;t.bindBuffer(t.UNIFORM_BUFFER,b);for(let x=0,S=w.length;x<S;x++){let I=w[x];if(Array.isArray(I))for(let L=0,D=I.length;L<D;L++)p(I[L],x,L,C);else p(I,x,0,C)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(_,b,w,C){if(v(_,b,w,C)===!0){let x=_.__offset,S=_.value;if(Array.isArray(S)){let I=0;for(let L=0;L<S.length;L++){let D=S[L],z=m(D);g(D,_.__data,I),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(I+=z.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(S,_.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,x,_.__data)}}function g(_,b,w){typeof _=="number"||typeof _=="boolean"?b[0]=_:_.isMatrix3?(b[0]=_.elements[0],b[1]=_.elements[1],b[2]=_.elements[2],b[3]=0,b[4]=_.elements[3],b[5]=_.elements[4],b[6]=_.elements[5],b[7]=0,b[8]=_.elements[6],b[9]=_.elements[7],b[10]=_.elements[8],b[11]=0):ArrayBuffer.isView(_)?b.set(new _.constructor(_.buffer,_.byteOffset,b.length)):_.toArray(b,w)}function v(_,b,w,C){let x=_.value,S=b+"_"+w;if(C[S]===void 0)return typeof x=="number"||typeof x=="boolean"?C[S]=x:ArrayBuffer.isView(x)?C[S]=x.slice():C[S]=x.clone(),!0;{let I=C[S];if(typeof x=="number"||typeof x=="boolean"){if(I!==x)return C[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(I.equals(x)===!1)return I.copy(x),!0}}return!1}function f(_){let b=_.uniforms,w=0,C=16;for(let S=0,I=b.length;S<I;S++){let L=Array.isArray(b[S])?b[S]:[b[S]];for(let D=0,z=L.length;D<z;D++){let N=L[D],U=Array.isArray(N.value)?N.value:[N.value];for(let V=0,j=U.length;V<j;V++){let q=U[V],k=m(q),H=w%C,W=H%k.boundary,Z=H+W;w+=W,Z!==0&&C-Z<k.storage&&(w+=C-Z),N.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=w,w+=k.storage}}}let x=w%C;return x>0&&(w+=C-x),_.__size=w,_.__cache={},this}function m(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",_),b}function y(_){let b=_.target;b.removeEventListener("dispose",y);let w=s.indexOf(b.__bindingPointIndex);s.splice(w,1),t.deleteBuffer(a[b.id]),delete a[b.id],delete n[b.id]}function M(){for(let _ in a)t.deleteBuffer(a[_]);s=[],a={},n={}}return{bind:l,update:c,dispose:M}}var mM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cr=null;function gM(){return cr===null&&(cr=new Si(mM,16,16,ji,Bt),cr.name="DFG_LUT",cr.minFilter=Lt,cr.magFilter=Lt,cr.wrapS=Li,cr.wrapT=Li,cr.generateMipmaps=!1,cr.needsUpdate=!0),cr}var Zp=class{constructor(t={}){let{canvas:e=x0(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Xi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=n;let g=u,v=new Set([lh,oh,sh]),f=new Set([Xi,pr,Xn,jn,ah,nh]),m=new Uint32Array(4),y=new Int32Array(4),M=new F,_=null,b=null,w=[],C=[],x=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=dr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,I=!1,L=null,D=null,z=null,N=null;this._outputColorSpace=jt;let U=0,V=0,j=null,q=-1,k=null,H=new xt,W=new xt,Z=null,ee=new tt(0),te=0,re=e.width,G=e.height,ae=1,se=null,_e=null,Ae=new xt(0,0,re,G),de=new xt(0,0,re,G),Ne=!1,ue=new er,he=!1,Me=!1,Ie=new Je,Fe=new F,Le=new xt,A={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},O=!1;function $(){return j===null?ae:1}let R=i;function ce(P,K){return e.getContext(P,K)}let xe,we,T,E,B,J,oe,fe,Se,X,Re,Ce,Pe,pe,Ve,je,et,pt,Y,ve,Ee,Ge,We;try{let P={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r186"),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",me,!1),e.addEventListener("webglcontextcreationerror",ge,!1),R===null){let K="webgl2";if(R=ce(K,P),R===null)throw ce(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Te()}catch(P){throw e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",ge,!1),at("WebGLRenderer: "+P.message),P}function Te(){xe=new gy(R),xe.init(),Ee=new oM(R,xe),we=new sy(R,xe,t,Ee),T=new nM(R,xe),we.reversedDepthBuffer&&d&&T.buffers.depth.setReversed(!0),D=R.createFramebuffer(),z=R.createFramebuffer(),N=R.createFramebuffer(),E=new _y(R),B=new XS,J=new sM(R,xe,T,B,we,Ee,E),oe=new my(S),fe=new S1(R),Ge=new ay(R,fe),Se=new vy(R,fe,E,Ge),X=new Sy(R,Se,fe,Ge,E),pt=new yy(R,we,J),Ve=new oy(B),Re=new WS(S,oe,xe,we,Ge,Ve),Ce=new pM(S,B),Pe=new qS,pe=new QS(xe),et=new ry(S,oe,T,X,p,o),je=new aM(S,X,we),We=new fM(R,E,we,T),Y=new ny(R,xe,E),ve=new xy(R,xe,E),E.programs=Re.programs,S.capabilities=we,S.extensions=xe,S.properties=B,S.renderLists=Pe,S.shadowMap=je,S.state=T,S.info=E}g!==Xi&&(x=new by(g,e.width,e.height,s,r,a));let ze=new uM(S,R);this.xr=ze,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let P=xe.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=xe.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(P){P!==void 0&&(ae=P,this.setSize(re,G,!1))},this.getSize=function(P){return P.set(re,G)},this.setSize=function(P,K,le=!0){if(ze.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}re=P,G=K,e.width=Math.floor(P*ae),e.height=Math.floor(K*ae),le===!0&&(e.style.width=P+"px",e.style.height=K+"px"),x!==null&&x.setSize(e.width,e.height),this.setViewport(0,0,P,K)},this.getDrawingBufferSize=function(P){return P.set(re*ae,G*ae).floor()},this.setDrawingBufferSize=function(P,K,le){re=P,G=K,ae=le,e.width=Math.floor(P*le),e.height=Math.floor(K*le),this.setViewport(0,0,P,K)},this.setEffects=function(P){if(g===Xi){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let K=0;K<P.length;K++)if(P[K].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(H)},this.getViewport=function(P){return P.copy(Ae)},this.setViewport=function(P,K,le,ne){P.isVector4?Ae.set(P.x,P.y,P.z,P.w):Ae.set(P,K,le,ne),T.viewport(H.copy(Ae).multiplyScalar(ae).round())},this.getScissor=function(P){return P.copy(de)},this.setScissor=function(P,K,le,ne){P.isVector4?de.set(P.x,P.y,P.z,P.w):de.set(P,K,le,ne),T.scissor(W.copy(de).multiplyScalar(ae).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(P){T.setScissorTest(Ne=P)},this.setOpaqueSort=function(P){se=P},this.setTransparentSort=function(P){_e=P},this.getClearColor=function(P){return P.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(P=!0,K=!0,le=!0){let ne=0;if(P){let ie=!1;if(j!==null){let De=j.texture.format;ie=v.has(De)}if(ie){let De=j.texture.type,He=f.has(De),Xe=et.getClearColor(),qe=et.getClearAlpha(),it=Xe.r,vt=Xe.g,St=Xe.b;He?(m[0]=it,m[1]=vt,m[2]=St,m[3]=qe,R.clearBufferuiv(R.COLOR,0,m)):(y[0]=it,y[1]=vt,y[2]=St,y[3]=qe,R.clearBufferiv(R.COLOR,0,y))}else ne|=R.COLOR_BUFFER_BIT}K&&(ne|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(ne|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&R.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),L=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",ge,!1),et.dispose(),Pe.dispose(),pe.dispose(),B.dispose(),oe.dispose(),X.dispose(),Ge.dispose(),We.dispose(),Re.dispose(),ze.dispose(),ze.removeEventListener("sessionstart",si),ze.removeEventListener("sessionend",Oi),Yi.stop()};function Q(P){P.preventDefault(),Eu("WebGLRenderer: Context Lost."),I=!0}function me(){Eu("WebGLRenderer: Context Restored."),I=!1;let P=E.autoReset,K=je.enabled,le=je.autoUpdate,ne=je.needsUpdate,ie=je.type;Te(),E.autoReset=P,je.enabled=K,je.autoUpdate=le,je.needsUpdate=ne,je.type=ie}function ge(P){at("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ue(P){let K=P.target;K.removeEventListener("dispose",Ue),Ye(K)}function Ye(P){ft(P),B.remove(P)}function ft(P){let K=B.get(P).programs;K!==void 0&&(K.forEach(function(le){Re.releaseProgram(le)}),P.isShaderMaterial&&Re.releaseShaderCache(P))}this.renderBufferDirect=function(P,K,le,ne,ie,De){K===null&&(K=A);let He=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Xe=El(P,K,le,ne,ie);T.setMaterial(ne,He);let qe=le.index,it=1;if(ne.wireframe===!0){if(qe=Se.getWireframeAttribute(le),qe===void 0)return;it=2}let vt=le.drawRange,St=le.attributes.position,Ke=vt.start*it,Tt=(vt.start+vt.count)*it;De!==null&&(Ke=Math.max(Ke,De.start*it),Tt=Math.min(Tt,(De.start+De.count)*it)),qe!==null?(Ke=Math.max(Ke,0),Tt=Math.min(Tt,qe.count)):St!=null&&(Ke=Math.max(Ke,0),Tt=Math.min(Tt,St.count));let Yt=Tt-Ke;if(Yt<0||Yt===1/0)return;Ge.setup(ie,ne,Xe,le,qe);let It,Dt=Y;if(qe!==null&&(It=fe.get(qe),Dt=ve,Dt.setIndex(It)),ie.isMesh)ne.wireframe===!0?(T.setLineWidth(ne.wireframeLinewidth*$()),Dt.setMode(R.LINES)):Dt.setMode(R.TRIANGLES);else if(ie.isLine){let Ht=ne.linewidth;Ht===void 0&&(Ht=1),T.setLineWidth(Ht*$()),ie.isLineSegments?Dt.setMode(R.LINES):ie.isLineLoop?Dt.setMode(R.LINE_LOOP):Dt.setMode(R.LINE_STRIP)}else ie.isPoints?Dt.setMode(R.POINTS):ie.isSprite&&Dt.setMode(R.TRIANGLES);if(ie.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))Dt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Ht=ie._multiDrawStarts,Ze=ie._multiDrawCounts,bi=ie._multiDrawCount,sa=qe?fe.get(qe).bytesPerElement:1,Vi=B.get(ne).currentProgram.getUniforms();for(let or=0;or<bi;or++)Vi.setValue(R,"_gl_DrawID",or),Dt.render(Ht[or]/sa,Ze[or])}else if(ie.isInstancedMesh)Dt.renderInstances(Ke,Yt,ie.count);else if(le.isInstancedBufferGeometry){let Ht=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Ze=Math.min(le.instanceCount,Ht);Dt.renderInstances(Ke,Yt,Ze)}else Dt.render(Ke,Yt)};function ot(P,K,le,ne){L!==null&&P.isNodeMaterial&&L.setObject(ne,P),he===!0&&Ve.setState(P,le,!1),P.transparent===!0&&P.side===gt&&P.forceSinglePass===!1?(P.side=vi,P.needsUpdate=!0,na(P,K,ne),P.side=Lr,P.needsUpdate=!0,na(P,K,ne),P.side=gt):na(P,K,ne)}this.compile=function(P,K,le=null){le===null&&(le=P),L!==null&&L.renderStart(P,K,le),b=pe.get(le),b.init(K),C.push(b),le.traverseVisible(function(ie){ie.isLight&&ie.layers.test(K.layers)&&(b.pushLight(ie),ie.castShadow&&b.pushShadow(ie))}),P!==le&&P.traverseVisible(function(ie){ie.isLight&&ie.layers.test(K.layers)&&(b.pushLight(ie),ie.castShadow&&b.pushShadow(ie))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),Me=this.localClippingEnabled,he=Ve.init(this.clippingPlanes,Me),he===!0&&Ve.setGlobalState(this.clippingPlanes,K),L!==null&&je.render(b.state.shadowsArray,le,K);let ne=new Set;return P.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let De=ie.material;if(De)if(Array.isArray(De))for(let He=0;He<De.length;He++){let Xe=De[He];ot(Xe,le,K,ie),ne.add(Xe)}else ot(De,le,K,ie),ne.add(De)}),b=C.pop(),L!==null&&L.renderEnd(),ne},this.compileAsync=function(P,K,le=null){let ne=this.compile(P,K,le);return new Promise(ie=>{function De(){if(ne.forEach(function(He){let Xe=B.get(He).currentProgram;(Xe===void 0||Xe.isReady())&&ne.delete(He)}),ne.size===0){ie(P);return}setTimeout(De,10)}xe.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let Wt=null;function Kt(P){Wt&&Wt(P)}function si(){Yi.stop()}function Oi(){Yi.start()}let Yi=new Gp;Yi.setAnimationLoop(Kt),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(P){Wt=P,ze.setAnimationLoop(P),P===null?Yi.stop():Yi.start()},ze.addEventListener("sessionstart",si),ze.addEventListener("sessionend",Oi),this.render=function(P,K){if(K!==void 0&&K.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(P,K);let le=ze.enabled===!0&&ze.isPresenting===!0,ne=x!==null&&(j===null||le)&&x.begin(S,j);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ze.enabled===!0&&ze.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(ze.cameraAutoUpdate===!0&&ze.updateCamera(K),K=ze.getCamera()),P.isScene===!0&&P.onBeforeRender(S,P,K,j),b=pe.get(P,C.length),b.init(K),b.state.textureUnits=J.getTextureUnits(),C.push(b),Ie.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),ue.setFromProjectionMatrix(Ie,Qi,K.reversedDepth),Me=this.localClippingEnabled,he=Ve.init(this.clippingPlanes,Me),_=Pe.get(P,w.length),_.init(),w.push(_),ze.enabled===!0&&ze.isPresenting===!0){let De=S.xr.getDepthSensingMesh();De!==null&&oi(De,K,-1/0,S.sortObjects)}oi(P,K,0,S.sortObjects),_.finish(),L!==null&&L.updateLights(b.state.lightsArray),S.sortObjects===!0&&_.sort(se,_e),O=ze.enabled===!1||ze.isPresenting===!1||ze.hasDepthSensing()===!1,O&&et.addToRenderList(_,P),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),he===!0&&Ve.beginShadows();let ie=b.state.shadowsArray;if(je.render(ie,P,K),he===!0&&Ve.endShadows(),(ne&&x.hasRenderPass())===!1){let De=_.opaque,He=_.transmissive;if(b.setupLights(),K.isArrayCamera){let Xe=K.cameras;if(He.length>0)for(let qe=0,it=Xe.length;qe<it;qe++){let vt=Xe[qe];Nr(De,He,P,vt)}O&&et.render(P);for(let qe=0,it=Xe.length;qe<it;qe++){let vt=Xe[qe];sr(_,P,vt,vt.viewport)}}else He.length>0&&Nr(De,He,P,K),O&&et.render(P),sr(_,P,K)}j!==null&&V===0&&(J.updateMultisampleRenderTarget(j),J.updateRenderTargetMipmap(j)),ne&&x.end(S),P.isScene===!0&&P.onAfterRender(S,P,K),Ge.resetDefaultState(),q=-1,k=null,C.pop(),C.length>0?(b=C[C.length-1],J.setTextureUnits(b.state.textureUnits),he===!0&&Ve.setGlobalState(S.clippingPlanes,b.state.camera)):b=null,w.pop(),w.length>0?_=w[w.length-1]:_=null,L!==null&&L.renderEnd()};function oi(P,K,le,ne){if(P.visible===!1)return;if(P.layers.test(K.layers)){if(P.isGroup)le=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(K);else if(P.isLightProbeGrid)b.pushLightProbeGrid(P);else if(P.isLight)b.pushLight(P),P.castShadow&&b.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||P.intersectsFrustum(ue)){ne&&Le.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Ie);let De=X.update(P),He=P.material;He.visible&&_.push(P,De,He,le,Le.z,null,K)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||P.intersectsFrustum(ue))){let De=X.update(P),He=P.material;if(ne&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Le.copy(P.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Le.copy(De.boundingSphere.center)),Le.applyMatrix4(P.matrixWorld).applyMatrix4(Ie)),Array.isArray(He)){let Xe=De.groups;for(let qe=0,it=Xe.length;qe<it;qe++){let vt=Xe[qe],St=He[vt.materialIndex];St&&St.visible&&_.push(P,De,St,le,Le.z,vt,K)}}else He.visible&&_.push(P,De,He,le,Le.z,null,K)}}let ie=P.children;for(let De=0,He=ie.length;De<He;De++)oi(ie[De],K,le,ne)}function sr(P,K,le,ne){let{opaque:ie,transmissive:De,transparent:He}=P;b.setupLightsView(le),he===!0&&Ve.setGlobalState(S.clippingPlanes,le),ne&&T.viewport(H.copy(ne)),ie.length>0&&Ci(ie,K,le),De.length>0&&Ci(De,K,le),He.length>0&&Ci(He,K,le),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function Nr(P,K,le,ne){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ne.id]===void 0){let St=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ne.id]=new bt(1,1,{generateMipmaps:!0,type:St?Bt:Xi,minFilter:Qt,samples:Math.max(4,we.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let ie=b.state.transmissionRenderTarget[ne.id],De=ne.viewport||H;ie.setSize(De.z*S.transmissionResolutionScale,De.w*S.transmissionResolutionScale);let He=S.getRenderTarget(),Xe=S.getActiveCubeFace(),qe=S.getActiveMipmapLevel();S.setRenderTarget(ie),S.getClearColor(ee),te=S.getClearAlpha(),te<1&&S.setClearColor(16777215,.5),S.clear(),O&&et.render(le);let it=S.toneMapping;S.toneMapping=dr;let vt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),b.setupLightsView(ne),he===!0&&Ve.setGlobalState(S.clippingPlanes,ne),Ci(P,le,ne),J.updateMultisampleRenderTarget(ie),J.updateRenderTargetMipmap(ie),xe.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Ke=0,Tt=K.length;Ke<Tt;Ke++){let Yt=K[Ke],{object:It,geometry:Dt,material:Ht,group:Ze}=Yt;if(Ht.side===gt&&It.layers.test(ne.layers)){let bi=Ht.side;Ht.side=vi,Ht.needsUpdate=!0,wn(It,le,ne,Dt,Ht,Ze),Ht.side=bi,Ht.needsUpdate=!0,St=!0}}St===!0&&(J.updateMultisampleRenderTarget(ie),J.updateRenderTargetMipmap(ie))}S.setRenderTarget(He,Xe,qe),S.setClearColor(ee,te),vt!==void 0&&(ne.viewport=vt),S.toneMapping=it}function Ci(P,K,le){let ne=K.isScene===!0?K.overrideMaterial:null;for(let ie=0,De=P.length;ie<De;ie++){let He=P[ie],{object:Xe,geometry:qe,group:it}=He,vt=He.material;vt.allowOverride===!0&&ne!==null&&(vt=ne),Xe.layers.test(le.layers)&&wn(Xe,K,le,qe,vt,it)}}function wn(P,K,le,ne,ie,De){L!==null&&ie.isNodeMaterial&&L.setObject(P,ie),P.onBeforeRender(S,K,le,ne,ie,De),P.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ie.onBeforeRender(S,K,le,ne,P,De),ie.transparent===!0&&ie.side===gt&&ie.forceSinglePass===!1?(ie.side=vi,ie.needsUpdate=!0,S.renderBufferDirect(le,K,ne,ie,P,De),ie.side=Lr,ie.needsUpdate=!0,S.renderBufferDirect(le,K,ne,ie,P,De),ie.side=gt):S.renderBufferDirect(le,K,ne,ie,P,De),P.onAfterRender(S,K,le,ne,ie,De)}function na(P,K,le){K.isScene!==!0&&(K=A);let ne=B.get(P),ie=b.state.lights,De=b.state.shadowsArray,He=ie.state.version,Xe=Re.getParameters(P,ie.state,De,K,le,b.state.lightProbeGridArray),qe=Re.getProgramCacheKey(Xe),it=ne.programs;ne.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?K.environment:null,ne.fog=K.fog;let vt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;ne.envMap=oe.get(P.envMap||ne.environment,vt),ne.envMapRotation=ne.environment!==null&&P.envMap===null?K.environmentRotation:P.envMapRotation,it===void 0&&(P.addEventListener("dispose",Ue),it=new Map,ne.programs=it);let St=it.get(qe);if(St!==void 0){if(ne.currentProgram===St&&ne.lightsStateVersion===He)return En(P,Xe),St}else Xe.uniforms=Re.getUniforms(P),L!==null&&P.isNodeMaterial&&L.build(P,le,Xe),P.onBeforeCompile(Xe,S),St=Re.acquireProgram(Xe,qe),it.set(qe,St),ne.uniforms=Xe.uniforms;let Ke=ne.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ke.clippingPlanes=Ve.uniform),En(P,Xe),ne.needsLights=Ug(P),ne.lightsStateVersion=He,ne.needsLights&&(Ke.ambientLightColor.value=ie.state.ambient,Ke.lightProbe.value=ie.state.probe,Ke.sunLights.value=ie.state.sun,Ke.sunLightShadows.value=ie.state.sunShadow,Ke.directionalLights.value=ie.state.directional,Ke.directionalLightShadows.value=ie.state.directionalShadow,Ke.spotLights.value=ie.state.spot,Ke.spotLightShadows.value=ie.state.spotShadow,Ke.rectAreaLights.value=ie.state.rectArea,Ke.ltc_1.value=ie.state.rectAreaLTC1,Ke.ltc_2.value=ie.state.rectAreaLTC2,Ke.pointLights.value=ie.state.point,Ke.pointLightShadows.value=ie.state.pointShadow,Ke.hemisphereLights.value=ie.state.hemi,Ke.sunShadowMatrix.value=ie.state.sunShadowMatrix,Ke.sunShadowCascade.value=ie.state.sunShadowCascade,Ke.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Ke.spotLightMatrix.value=ie.state.spotLightMatrix,Ke.spotLightMap.value=ie.state.spotLightMap,Ke.pointShadowMatrix.value=ie.state.pointShadowMatrix),ne.lightProbeGrid=b.state.lightProbeGridArray.length>0,ne.currentProgram=St,ne.uniformsList=null,St}function Aa(P){if(P.uniformsList===null){let K=P.currentProgram.getUniforms();P.uniformsList=to.seqWithValue(K.seq,P.uniforms)}return P.uniformsList}function En(P,K){let le=B.get(P);le.outputColorSpace=K.outputColorSpace,le.batching=K.batching,le.batchingColor=K.batchingColor,le.instancing=K.instancing,le.instancingColor=K.instancingColor,le.instancingMorph=K.instancingMorph,le.skinning=K.skinning,le.morphTargets=K.morphTargets,le.morphNormals=K.morphNormals,le.morphColors=K.morphColors,le.morphTargetsCount=K.morphTargetsCount,le.numClippingPlanes=K.numClippingPlanes,le.numIntersection=K.numClipIntersection,le.vertexAlphas=K.vertexAlphas,le.vertexTangents=K.vertexTangents,le.toneMapping=K.toneMapping}function wl(P,K){if(P.length===0)return null;if(P.length===1)return P[0].texture!==null?P[0]:null;M.setFromMatrixPosition(K.matrixWorld);for(let le=0,ne=P.length;le<ne;le++){let ie=P[le];if(ie.texture!==null&&ie.boundingBox.containsPoint(M))return ie}return null}function El(P,K,le,ne,ie){K.isScene!==!0&&(K=A),J.resetTextureUnits();let De=K.fog,He=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?K.environment:null,Xe=j===null?S.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:yt.workingColorSpace,qe=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,it=oe.get(ne.envMap||He,qe),vt=ne.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,St=!!le.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ke=!!le.morphAttributes.position,Tt=!!le.morphAttributes.normal,Yt=!!le.morphAttributes.color,It=dr;ne.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(It=S.toneMapping);let Dt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Ht=Dt!==void 0?Dt.length:0,Ze=B.get(ne),bi=b.state.lights;if(he===!0&&(Me===!0||P!==k)){let Rt=P===k&&ne.id===q;Ve.setState(ne,P,Rt)}let sa=!1;ne.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==bi.state.version||Ze.outputColorSpace!==Xe||ie.isBatchedMesh&&Ze.batching===!1||!ie.isBatchedMesh&&Ze.batching===!0||ie.isBatchedMesh&&Ze.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&Ze.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&Ze.instancing===!1||!ie.isInstancedMesh&&Ze.instancing===!0||ie.isSkinnedMesh&&Ze.skinning===!1||!ie.isSkinnedMesh&&Ze.skinning===!0||ie.isInstancedMesh&&Ze.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Ze.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Ze.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Ze.instancingMorph===!1&&ie.morphTexture!==null||Ze.envMap!==it||ne.fog===!0&&Ze.fog!==De||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==Ve.numPlanes||Ze.numIntersection!==Ve.numIntersection)||Ze.vertexAlphas!==vt||Ze.vertexTangents!==St||Ze.morphTargets!==Ke||Ze.morphNormals!==Tt||Ze.morphColors!==Yt||Ze.toneMapping!==It||Ze.morphTargetsCount!==Ht||!!Ze.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(sa=!0):(sa=!0,Ze.__version=ne.version);let Vi=Ze.currentProgram;sa===!0&&(Vi=na(ne,K,ie),L&&ne.isNodeMaterial&&L.onUpdateProgram(ne,Vi,Ze));let or=!1,Br=!1,Ra=!1,At=Vi.getUniforms(),Xt=Ze.uniforms;if(T.useProgram(Vi.program)&&(or=!0,Br=!0,Ra=!0),ne.id!==q&&(q=ne.id,Br=!0),Ze.needsLights){let Rt=wl(b.state.lightProbeGridArray,ie);Ze.lightProbeGrid!==Rt&&(Ze.lightProbeGrid=Rt,Br=!0)}if(or||k!==P){T.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),At.setValue(R,"projectionMatrix",P.projectionMatrix),At.setValue(R,"viewMatrix",P.matrixWorldInverse);let Rt=At.map.cameraPosition;Rt!==void 0&&Rt.setValue(R,Fe.setFromMatrixPosition(P.matrixWorld)),we.logarithmicDepthBuffer&&At.setValue(R,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&At.setValue(R,"isOrthographic",P.isOrthographicCamera===!0),k!==P&&(k=P,Br=!0,Ra=!0)}if(Ze.needsLights&&(bi.state.sunShadowMap.length>0&&At.setValue(R,"sunShadowMap",bi.state.sunShadowMap,J),bi.state.directionalShadowMap.length>0&&At.setValue(R,"directionalShadowMap",bi.state.directionalShadowMap,J),bi.state.spotShadowMap.length>0&&At.setValue(R,"spotShadowMap",bi.state.spotShadowMap,J),bi.state.pointShadowMap.length>0&&At.setValue(R,"pointShadowMap",bi.state.pointShadowMap,J)),ie.isSkinnedMesh){At.setOptional(R,ie,"bindMatrix"),At.setOptional(R,ie,"bindMatrixInverse");let Rt=ie.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),At.setValue(R,"boneTexture",Rt.boneTexture,J))}ie.isBatchedMesh&&(At.setOptional(R,ie,"batchingTexture"),At.setValue(R,"batchingTexture",ie._matricesTexture,J),At.setOptional(R,ie,"batchingIdTexture"),At.setValue(R,"batchingIdTexture",ie._indirectTexture,J),At.setOptional(R,ie,"batchingColorTexture"),ie._colorsTexture!==null&&At.setValue(R,"batchingColorTexture",ie._colorsTexture,J));let zr=le.morphAttributes;if((zr.position!==void 0||zr.normal!==void 0||zr.color!==void 0)&&pt.update(ie,le,Vi),(Br||Ze.receiveShadow!==ie.receiveShadow)&&(Ze.receiveShadow=ie.receiveShadow,At.setValue(R,"receiveShadow",ie.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&K.environment!==null&&(Xt.envMapIntensity.value=K.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=gM()),Br){if(At.setValue(R,"toneMappingExposure",S.toneMappingExposure),Ze.needsLights&&Ur(Xt,Ra),De&&ne.fog===!0&&Ce.refreshFogUniforms(Xt,De),Ce.refreshMaterialUniforms(Xt,ne,ae,G,b.state.transmissionRenderTarget[P.id]),Ze.needsLights&&Ze.lightProbeGrid){let Rt=Ze.lightProbeGrid;Xt.probesSH.value=Rt.texture,Xt.probesMin.value.copy(Rt.boundingBox.min),Xt.probesMax.value.copy(Rt.boundingBox.max),Xt.probesResolution.value.copy(Rt.resolution)}to.upload(R,Aa(Ze),Xt,J)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(to.upload(R,Aa(Ze),Xt,J),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&At.setValue(R,"center",ie.center),At.setValue(R,"modelViewMatrix",ie.modelViewMatrix),At.setValue(R,"normalMatrix",ie.normalMatrix),At.setValue(R,"modelMatrix",ie.matrixWorld),ne.uniformsGroups!==void 0){let Rt=ne.uniformsGroups;for(let Tn=0,Ca=Rt.length;Tn<Ca;Tn++){let fu=Rt[Tn];We.update(fu,Vi),We.bind(fu,Vi)}}return Vi}function Ur(P,K){P.ambientLightColor.needsUpdate=K,P.lightProbe.needsUpdate=K,P.sunLights.needsUpdate=K,P.sunLightShadows.needsUpdate=K,P.directionalLights.needsUpdate=K,P.directionalLightShadows.needsUpdate=K,P.pointLights.needsUpdate=K,P.pointLightShadows.needsUpdate=K,P.spotLights.needsUpdate=K,P.spotLightShadows.needsUpdate=K,P.rectAreaLights.needsUpdate=K,P.hemisphereLights.needsUpdate=K}function Ug(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(P,K,le){let ne=B.get(P);ne.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),B.get(P.texture).__webglTexture=K,B.get(P.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:le,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,K){let le=B.get(P);le.__webglFramebuffer=K,le.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(P,K=0,le=0){j=P,U=K,V=le;let ne=null,ie=!1,De=!1;if(P){let He=B.get(P);if(He.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(R.FRAMEBUFFER,He.__webglFramebuffer),H.copy(P.viewport),W.copy(P.scissor),Z=P.scissorTest,T.viewport(H),T.scissor(W),T.setScissorTest(Z),q=-1;return}else if(He.__webglFramebuffer===void 0)J.setupRenderTarget(P);else if(He.__hasExternalTextures)J.rebindTextures(P,B.get(P.texture).__webglTexture,B.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let it=P.depthTexture;if(He.__boundDepthTexture!==it){if(it!==null&&B.has(it)&&(P.width!==it.image.width||P.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(P)}}let Xe=P.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(De=!0);let qe=B.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(qe[K])?ne=qe[K][le]:ne=qe[K],ie=!0):P.samples>0&&J.useMultisampledRTT(P)===!1?ne=B.get(P).__webglMultisampledFramebuffer:Array.isArray(qe)?ne=qe[le]:ne=qe,H.copy(P.viewport),W.copy(P.scissor),Z=P.scissorTest}else H.copy(Ae).multiplyScalar(ae).floor(),W.copy(de).multiplyScalar(ae).floor(),Z=Ne;if(le!==0&&(ne=D),T.bindFramebuffer(R.FRAMEBUFFER,ne)&&T.drawBuffers(P,ne),T.viewport(H),T.scissor(W),T.setScissorTest(Z),ie){let He=B.get(P.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+K,He.__webglTexture,le)}else if(De){let He=K;for(let Xe=0;Xe<P.textures.length;Xe++){let qe=B.get(P.textures[Xe]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Xe,qe.__webglTexture,le,He)}}else if(P!==null&&le!==0){let He=B.get(P.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,He.__webglTexture,le)}q=-1};function pu(P){let K=B.get(P);return(K.__readFormat!==P.format||K.__readType!==P.type)&&(K.__readFormat=P.format,K.__readType=P.type,K.__formatReadable=we.textureFormatReadable(P.format),K.__typeReadable=we.textureTypeReadable(P.type)),K}this.readRenderTargetPixels=function(P,K,le,ne,ie,De,He,Xe=0){if(!(P&&P.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=B.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&He!==void 0&&(qe=qe[He]),qe){T.bindFramebuffer(R.FRAMEBUFFER,qe);try{let it=P.textures[Xe],vt=it.format,St=it.type;P.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Xe);let Ke=pu(it);if(Ke.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=P.width-ne&&le>=0&&le<=P.height-ie&&R.readPixels(K,le,ne,ie,Ee.convert(vt),Ee.convert(St),De)}finally{let it=j!==null?B.get(j).__webglFramebuffer:null;T.bindFramebuffer(R.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(P,K,le,ne,ie,De,He,Xe=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=B.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&He!==void 0&&(qe=qe[He]),qe)if(K>=0&&K<=P.width-ne&&le>=0&&le<=P.height-ie){T.bindFramebuffer(R.FRAMEBUFFER,qe);let it=P.textures[Xe],vt=it.format,St=it.type;P.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Xe);let Ke=pu(it);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Tt),R.bufferData(R.PIXEL_PACK_BUFFER,De.byteLength,R.STREAM_READ),R.readPixels(K,le,ne,ie,Ee.convert(vt),Ee.convert(St),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let Yt=j!==null?B.get(j).__webglFramebuffer:null;T.bindFramebuffer(R.FRAMEBUFFER,Yt);let It=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await _0(R,It,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Tt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,De),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(Tt),R.deleteSync(It),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,K=null,le=0){let ne=Math.pow(2,-le),ie=Math.floor(P.image.width*ne),De=Math.floor(P.image.height*ne),He=K!==null?K.x:0,Xe=K!==null?K.y:0;J.setTexture2D(P,0),R.copyTexSubImage2D(R.TEXTURE_2D,le,0,0,He,Xe,ie,De),T.unbindTexture()},this.copyTextureToTexture=function(P,K,le=null,ne=null,ie=0,De=0){let He,Xe,qe,it,vt,St,Ke,Tt,Yt,It=P.isCompressedTexture?P.mipmaps[De]:P.image;if(le!==null)He=le.max.x-le.min.x,Xe=le.max.y-le.min.y,qe=le.isBox3?le.max.z-le.min.z:1,it=le.min.x,vt=le.min.y,St=le.isBox3?le.min.z:0;else{let Xt=Math.pow(2,-ie);He=Math.floor(It.width*Xt),Xe=Math.floor(It.height*Xt),P.isDataArrayTexture?qe=It.depth:P.isData3DTexture?qe=Math.floor(It.depth*Xt):qe=1,it=0,vt=0,St=0}ne!==null?(Ke=ne.x,Tt=ne.y,Yt=ne.z):(Ke=0,Tt=0,Yt=0);let Dt=Ee.convert(K.format),Ht=Ee.convert(K.type),Ze;K.isData3DTexture?(J.setTexture3D(K,0),Ze=R.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(J.setTexture2DArray(K,0),Ze=R.TEXTURE_2D_ARRAY):(J.setTexture2D(K,0),Ze=R.TEXTURE_2D),T.activeTexture(R.TEXTURE0),T.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,K.flipY),T.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),T.pixelStorei(R.UNPACK_ALIGNMENT,K.unpackAlignment);let bi=T.getParameter(R.UNPACK_ROW_LENGTH),sa=T.getParameter(R.UNPACK_IMAGE_HEIGHT),Vi=T.getParameter(R.UNPACK_SKIP_PIXELS),or=T.getParameter(R.UNPACK_SKIP_ROWS),Br=T.getParameter(R.UNPACK_SKIP_IMAGES);T.pixelStorei(R.UNPACK_ROW_LENGTH,It.width),T.pixelStorei(R.UNPACK_IMAGE_HEIGHT,It.height),T.pixelStorei(R.UNPACK_SKIP_PIXELS,it),T.pixelStorei(R.UNPACK_SKIP_ROWS,vt),T.pixelStorei(R.UNPACK_SKIP_IMAGES,St);let Ra=P.isDataArrayTexture||P.isData3DTexture,At=K.isDataArrayTexture||K.isData3DTexture;if(P.isDepthTexture){let Xt=B.get(P),zr=B.get(K),Rt=B.get(Xt.__renderTarget),Tn=B.get(zr.__renderTarget);T.bindFramebuffer(R.READ_FRAMEBUFFER,Rt.__webglFramebuffer),T.bindFramebuffer(R.DRAW_FRAMEBUFFER,Tn.__webglFramebuffer);for(let Ca=0;Ca<qe;Ca++)Ra&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(P).__webglTexture,ie,St+Ca),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(K).__webglTexture,De,Yt+Ca)),R.blitFramebuffer(it,vt,He,Xe,Ke,Tt,He,Xe,R.DEPTH_BUFFER_BIT,R.NEAREST);T.bindFramebuffer(R.READ_FRAMEBUFFER,null),T.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(ie!==0||P.isRenderTargetTexture||B.has(P)){let Xt=B.get(P),zr=B.get(K);T.bindFramebuffer(R.READ_FRAMEBUFFER,z),T.bindFramebuffer(R.DRAW_FRAMEBUFFER,N);for(let Rt=0;Rt<qe;Rt++)Ra?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Xt.__webglTexture,ie,St+Rt):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Xt.__webglTexture,ie),At?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,zr.__webglTexture,De,Yt+Rt):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,zr.__webglTexture,De),ie!==0?R.blitFramebuffer(it,vt,He,Xe,Ke,Tt,He,Xe,R.COLOR_BUFFER_BIT,R.NEAREST):At?R.copyTexSubImage3D(Ze,De,Ke,Tt,Yt+Rt,it,vt,He,Xe):R.copyTexSubImage2D(Ze,De,Ke,Tt,it,vt,He,Xe);T.bindFramebuffer(R.READ_FRAMEBUFFER,null),T.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else At?P.isDataTexture||P.isData3DTexture?R.texSubImage3D(Ze,De,Ke,Tt,Yt,He,Xe,qe,Dt,Ht,It.data):K.isCompressedArrayTexture?R.compressedTexSubImage3D(Ze,De,Ke,Tt,Yt,He,Xe,qe,Dt,It.data):R.texSubImage3D(Ze,De,Ke,Tt,Yt,He,Xe,qe,Dt,Ht,It):P.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,De,Ke,Tt,He,Xe,Dt,Ht,It.data):P.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,De,Ke,Tt,It.width,It.height,Dt,It.data):R.texSubImage2D(R.TEXTURE_2D,De,Ke,Tt,He,Xe,Dt,Ht,It);T.pixelStorei(R.UNPACK_ROW_LENGTH,bi),T.pixelStorei(R.UNPACK_IMAGE_HEIGHT,sa),T.pixelStorei(R.UNPACK_SKIP_PIXELS,Vi),T.pixelStorei(R.UNPACK_SKIP_ROWS,or),T.pixelStorei(R.UNPACK_SKIP_IMAGES,Br),De===0&&K.generateMipmaps&&R.generateMipmap(Ze),T.unbindTexture()},this.initRenderTarget=function(P){B.get(P).__webglFramebuffer===void 0&&J.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?J.setTextureCube(P,0):P.isData3DTexture?J.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?J.setTexture2DArray(P,0):J.setTexture2D(P,0),T.unbindTexture()},this.resetState=function(){U=0,V=0,j=null,T.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=yt._getUnpackColorSpace()}};var Ot={library:{name:"С библиотекой",summary:"1 спальня и кабинет",area:150},family:{name:"Семейная",summary:"3 спальни, из них две детские",area:150},city:{name:"Городской свет",summary:"Студия с видом на город",area:85},vinyl:{name:"С винилом",summary:"Торцевая студия с полукруглым окном",area:85},penthouse:{name:"Пентхаус",summary:"4 спальни, два уровня",area:418,priceMillions:190,floors:[35,36],entrances:["living","dining","guest"]}},xa=t=>Ot[t].entrances??[t],Mh=2,bh=36,Zr=24,wh={base:226,perFloor:3.4},$p=["city","vinyl"];var ln=matchMedia("(pointer:coarse)").matches,wt=matchMedia("(prefers-reduced-motion:reduce)").matches,ht=ln||innerWidth<761,Fr=ht||startupGuard.isReduced||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4,cn=()=>navigator.connection&&(navigator.connection.saveData||/2g|3g/.test(navigator.connection.effectiveType)),Eh=matchMedia("(max-width:760px) and (orientation:portrait),(max-width:760px) and (min-height:501px)"),Th=matchMedia("(max-height:500px) and (orientation:landscape)");var hn=(t,e)=>Promise.race([t,new Promise(i=>setTimeout(i,e,null))]),_a=t=>new Promise(e=>setTimeout(e,t)),$r=()=>Promise.race([new Promise(requestAnimationFrame),_a(120)]);function Kp(t){let e=[],i=0;return async r=>{i<t?i++:await new Promise(a=>e.push(a));try{return await r()}finally{e.length?e.shift()():i--}}}var un=(t,e)=>async i=>{await t(i),e.throwIfAborted()};async function zi(t,{signal:e,...i}={}){let r=new AbortController,a,n=()=>{clearTimeout(a),a=setTimeout(()=>r.abort(new Error("Файл не загружается: "+t)),2e4)},s=()=>r.abort(e.reason),o=()=>{clearTimeout(a),e?.removeEventListener("abort",s)};e?.aborted?s():e?.addEventListener("abort",s,{once:!0}),r.signal.addEventListener("abort",o,{once:!0}),n();try{let l=await fetch(t,{...i,signal:r.signal});if(!l.ok||!l.body)return o(),l;n();let c=l.body.getReader(),h=new ReadableStream({async pull(d){try{let{value:u,done:p}=await c.read();if(p){o(),d.close();return}n(),d.enqueue(u)}catch(u){o(),d.error(u)}},cancel(d){return o(),c.cancel(d)}});return new Response(h,{status:l.status,headers:l.headers})}catch(l){throw o(),l}}var as={cache:"no-cache"},Jp=async(t,e,i=as)=>{let r=await zi(t,i);if(!r.ok)throw new Error(r.status+" "+t);return r[e]()};var vM=Kp(2),Ah=(t,e)=>vM(()=>createImageBitmap(t,{premultiplyAlpha:"none",colorSpaceConversion:"none",...e})),xM=(async()=>{try{let t=document.createElement("canvas");t.width=1,t.height=2;let e=t.getContext("2d",{willReadFrequently:!0});e.fillStyle="#fff",e.fillRect(0,0,1,1);let i=await createImageBitmap(await new Promise(r=>t.toBlob(r)),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"});return e.clearRect(0,0,1,2),e.drawImage(i,0,0),e.getImageData(0,1,1,1).data[3]>200}catch{return!1}})(),_M=new Bp,yM=`
let queue = Promise.resolve();
onmessage = ({data: {id, blob, channels}}) => {
  queue = queue
    .then(async () => {
      const bitmap = await createImageBitmap(blob, {
        premultiplyAlpha: 'none',
        colorSpaceConversion: 'none',
      });
      const {width, height} = bitmap;
      const sliceHeight = Math.max(32, Math.floor(5e5 / width / 32) * 32);
      const canvas = new OffscreenCanvas(width, Math.min(sliceHeight, height));
      const context = canvas.getContext('2d', {willReadFrequently: true});
      const slices = [];
      context.imageSmoothingEnabled = false;
      context.globalCompositeOperation = 'copy';
      for (let y = 0; y < height; y += sliceHeight) {
        const n = Math.min(sliceHeight, height - y);
        context.setTransform(1, 0, 0, -1, 0, height - y);
        context.drawImage(bitmap, 0, 0);
        let d = context.getImageData(0, 0, width, n).data;
        if (channels < 4) {
          const packed = new Uint8Array(width * n * channels);
          for (let i = 0, j = 0; i < d.length; i += 4) {
            packed[j++] = d[i];
            if (channels === 2) packed[j++] = d[i + 1];
          }
          d = packed;
        }
        slices.push({y, n, d});
      }
      bitmap.close();
      postMessage({id, width, height, slices}, slices.map(slice => slice.d.buffer));
    })
    .catch(error => postMessage({id, err: String(error)}));
};
`,SM=(()=>{let t=null,e=0,i=new Map;return async(r,a)=>{if(t===!1||typeof OffscreenCanvas!="function")return null;if(!t)try{let n=URL.createObjectURL(new Blob([yM],{type:"text/javascript"}));t=new Worker(n),t.onmessage=s=>{let o=i.get(s.data.id);i.delete(s.data.id),o&&o(s.data.err?null:s.data)},t.onerror=()=>{t=!1;for(let s of i.values())s(null);i.clear()}}catch{return t=!1,null}return new Promise(n=>{i.set(++e,n),t.postMessage({id:e,blob:r,channels:a})})}})(),ef=async(t,e,i=!1)=>dn(t,e,i?1:4),dn=async(t,e,i=0)=>{let r=await zi(t,e);if(!r.ok)throw new Error(r.status+" "+t);let a=await r.blob();if(!i)return Qp(a);let n=await SM(a,i),s=i===1?jr:i===2?ji:ci;if(!n){let l=await Qp(a);return l.format=s,l}let o=new Si(null,n.width,n.height,s);return o.magFilter=Lt,o.minFilter=Qt,o.needsUpdate=!0,o.userData.slices=n.slices,o};async function Qp(t){if(!await xM){let i=URL.createObjectURL(t);try{return await _M.loadAsync(i)}finally{URL.revokeObjectURL(i)}}let e=new xi(await Ah(t,{imageOrientation:"flipY"}));return e.flipY=!1,e.needsUpdate=!0,e}var tf=async(t,e,i,r)=>{let a=await dn(t);return a.colorSpace=e?jt:ai,i&&(a.wrapS=a.wrapT=Ii,a.anisotropy=r),a};var MM=6,rf=54,af=typeof DecompressionStream=="function",Rh=t=>`${t}geometry.pk${af?"z":""}`;async function ns(t,e,i){let r=await zi(Rh(t),i);if(!r.ok)throw new Error(`${r.status} ${t}`);let a=af?await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():await r.arrayBuffer();if(a.byteLength!==e)throw new Error(`геометрия повреждена: ${t}`);return new Uint8Array(a)}async function*_o(t,e,i){let r=0,a=performance.now();for(let n of e){performance.now()-a>MM&&(await new Promise(v=>setTimeout(v)),i?.throwIfAborted?.(),a=performance.now());let s=n.vertexCount,o=new Int16Array(s*4),l=new Int8Array(s*4),c=new Int16Array(s*2),h=new Uint16Array(s*2),d=new(s>65535?Uint32Array:Uint16Array)(n.indexCount),u=(v,f,m)=>{let y=0;for(let M=0,_=r+s;M<s;M++){let b=t[r+M]|t[_+M]<<8;y=y+(b>>>1^-(b&1))|0,v[M*f+m]=y}r+=2*s},p=(v,f,m)=>{let y=0;for(let M=0;M<s;M++)v[M*f+m]=y=y+t[r+M]|0;r+=s};u(o,4,0),u(o,4,1),u(o,4,2),u(c,2,0),u(c,2,1),u(h,2,0),u(h,2,1),p(l,4,0),p(l,4,1),p(l,4,2);for(let v=0,f=0;v<n.indexCount;v++){let m=t[r++],y=m&127,M=7;for(;m&128;)m=t[r++],y|=(m&127)<<M,M+=7;d[v]=f-y,y||f++}let g=new ct;g.setAttribute("position",new _t(o,4)),g.setAttribute("normal",new _t(l,4,!0)),g.setAttribute("uv",new _t(c,2)),g.setAttribute("uv1",new _t(h,2,!0)),g.setIndex(new _t(d,1)),yield{part:n,geometry:g,lightUvs:h}}}var Kr=128,Ch=Uint16Array.from({length:256},(t,e)=>Jd.toHalfFloat((2**(e*10/255)-1)/8));async function nf(t,e){let i=await zi(t,e);if(!i.ok)throw Error("Не загружено отражение "+t);return bM(await i.blob())}async function bM(t){let e=await createImageBitmap(t,{colorSpaceConversion:"none"}),i=document.createElement("canvas");i.width=Kr*6,i.height=Kr;let r=i.getContext("2d",{willReadFrequently:!0});try{if(e.width!==i.width||e.height!==Kr)throw Error("Размер отражения");r.drawImage(e,0,0)}finally{e.close()}let a=[];for(let s=0;s<6;s++){let o=r.getImageData(s*Kr,0,Kr,Kr).data,l=new Uint16Array(o.length);for(let c=0;c<o.length;c+=4)l[c]=Ch[o[c]],l[c+1]=Ch[o[c+1]],l[c+2]=Ch[o[c+2]],l[c+3]=15360;a.push(new Si(l,Kr,Kr,ci,Bt))}i.width=0;let n=new nn(a);return n.type=Bt,n.minFilter=Lt,n.generateMipmaps=!1,n.needsUpdate=!0,n}async function Ph(t,e,i){let r=await zi(t,i);if(!r.ok)throw new Error(r.status+" "+t);return r[e]()}var Lh=new Map;function wM(t,e,i){let r=t+":"+i,a=Lh.get(r);return a||(a=tf(t,e,1,i),Lh.set(r,a),a.catch(()=>Lh.delete(r))),a}var Fh={loadPackedGeometry:ns,loadLightmap:ef,loadPicture:dn,loadSharedTexture:wM,readReflection:nf,loadBytes:async(t,e,i)=>new Uint8Array(await Ph(t,"arrayBuffer",i)),loadCubeFace:async(t,e)=>Ah(await Ph(t,"blob",e)),loadRoom:(t,e)=>Ph(t+"room.json","json",e)},Ih=async()=>{let t=new Si(new Uint8Array([255,255,255,255]),1,1);return t.needsUpdate=!0,t};function EM(t){let e=new Map;for(let i of t){let r=[i.level,i.group,i.material].join();e.has(r)||e.set(r,{...i,vertexCount:3,indexCount:3})}return[...e.values()]}var Dh=t=>{let e=EM(t.parts);return{...t,parts:e,geometryBytes:e.length*rf}};function sf(){let t=new Set,e=i=>async(r,...a)=>(t.add(r),i(...a));return{urls:t,async loadPackedGeometry(i,r){return t.add(Rh(i)),new Uint8Array(r)},loadLightmap:e(Ih),loadPicture:e(Ih),loadSharedTexture:e(Ih),readReflection:e(()=>null),loadBytes:e(i=>new Uint8Array(i)),loadCubeFace:e(()=>new ImageData(1,1)),loadRoom:async(i,r)=>Dh(await Fh.loadRoom(i,r))}}function of(t){let{interior:e}=t,i={...t,interior:{...Dh(e),lightRange:{...e.lightRange}}};if(!t.parts)return i;let{parts:r,geometryBytes:a}=Dh(t);return{...i,parts:r,geometryBytes:a,upperGeometryBytes:a}}var tr=t=>t.extensions.has("EXT_color_buffer_float")?{type:po,format:fo}:{type:Bt},Ai={value:0};lt.common+=`
uniform float uCompress;
`;lt.tonemapping_fragment+=`
if(uCompress>.5)gl_FragColor.rgb/=1.+max(max(gl_FragColor.r,gl_FragColor.g),gl_FragColor.b);
`;Yr.prototype.onBeforeCompile=function(t){t.uniforms.uCompress=Ai};var TM="vec3 expand(vec3 c){return c/max(1.-max(max(c.r,c.g),c.b),.024);}",AM="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",ya=6;function lf(t){let e=tr(t),i=new bt(4,4,{...e,samples:4}),r=[],a=[];for(let f=0;f<ya;f++)r.push(new bt(4,4,{...e,depthBuffer:!1})),f<ya-1&&a.push(new bt(4,4,{...e,depthBuffer:!1}));let n=(f,m,y={})=>new nt({uniforms:f,vertexShader:AM,fragmentShader:"varying vec2 vUv;uniform sampler2D uSource,uBloom;uniform vec2 uTexelSize;uniform float uStrength,uCompress;"+TM+m,depthTest:!1,depthWrite:!1,toneMapped:!1,...y}),s=()=>({uSource:{value:null},uBloom:{value:null},uTexelSize:{value:new be},uStrength:{value:1}}),o=n(s(),"void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec3 s=min(expand(texture2D(uSource,vUv+uTexelSize*vec2(i<2?-.5:.5,mod(float(i),2.)<.5?-.5:.5)).rgb),vec3(24.));c+=s*smoothstep(1.15,1.16,dot(s,vec3(.2126,.7152,.0722)));}gl_FragColor=vec4(c*.25,1.);}"),l=n(s(),`
      vec3 sampleAt(float x,float y){
        return texture2D(uSource,vUv+uTexelSize*vec2(x,y)).rgb;
      }
      void main(){
        vec3 c=sampleAt(0.,0.)*.125+(sampleAt(-1.,-1.)+sampleAt(1.,-1.)+sampleAt(-1.,1.)+sampleAt(1.,1.))*.125+(sampleAt(-2.,0.)+sampleAt(2.,0.)+sampleAt(0.,-2.)+sampleAt(0.,2.))*.0625+(sampleAt(-2.,-2.)+sampleAt(2.,-2.)+sampleAt(-2.,2.)+sampleAt(2.,2.))*.03125;
        gl_FragColor=vec4(c,1.);
      }
    `),c=n(s(),`
      vec3 sampleAt(float x,float y){
        return texture2D(uBloom,vUv+uTexelSize*vec2(x,y)).rgb;
      }
      void main(){
        vec3 c=sampleAt(0.,0.)*.25+(sampleAt(-1.,0.)+sampleAt(1.,0.)+sampleAt(0.,-1.)+sampleAt(0.,1.))*.125+(sampleAt(-1.,-1.)+sampleAt(1.,-1.)+sampleAt(-1.,1.)+sampleAt(1.,1.))*.0625;
        gl_FragColor=vec4(texture2D(uSource,vUv).rgb*uStrength+c,1.);
      }
    `),h=n(s(),`
      void main(){
        gl_FragColor=vec4(expand(texture2D(uSource,vUv).rgb)+texture2D(uBloom,vUv).rgb*uStrength,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
        gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
      }
    `,{toneMapped:!0}),d=new ct;d.setAttribute("position",new ke([-1,-1,0,3,-1,0,-1,3,0],3)),d.setAttribute("uv",new ke([0,0,2,0,0,2],2));let u=new $e(d,h),p=new qr,g=new va;u.frustumCulled=!1,p.add(u);let v=(f,m)=>{u.material=f,t.setRenderTarget(m),t.render(p,g)};return{target:i,strength:.34,size(f,m){i.setSize(f,m);for(let y=0;y<ya;y++){let M=Math.max(2,f>>y+1),_=Math.max(2,m>>y+1);r[y].setSize(M,_),a[y]&&a[y].setSize(M,_)}},async warm(){for(let[f,m]of[[o,r[0]],[l,r[0]],[c,r[0]],[h,null]])u.material=f,t.setRenderTarget(m),t.compile(p,g);t.setRenderTarget(null)},render(f,m){let y=t.autoClear;t.setRenderTarget(i),Ai.value=1,t.render(f,m),Ai.value=0,t.autoClear=!1;let M=(_,b)=>_.uniforms.uTexelSize.value.set(1/b.width,1/b.height);o.uniforms.uSource.value=i.texture,M(o,r[0]),v(o,r[0]);for(let _=1;_<ya;_++)l.uniforms.uSource.value=r[_-1].texture,M(l,r[_-1]),v(l,r[_]);for(let _=ya-2;_>=0;_--)c.uniforms.uSource.value=r[_].texture,c.uniforms.uBloom.value=_===ya-2?r[ya-1].texture:a[_+1].texture,M(c,r[_+1]),c.uniforms.uStrength.value=.7,v(c,a[_]);h.uniforms.uSource.value=i.texture,h.uniforms.uBloom.value=a[0].texture,h.uniforms.uStrength.value=this.strength*1.9,v(h,null),t.autoClear=y}}}var cf=new Set;function hi(t,e){let i=[...t.properties.get(e).programs?.keys()??[]];if(i.every(r=>cf.has(r))){e.dispose();return}for(let r of i)cf.add(r);t.properties.remove(e),e.uniforms&&(e.uniforms={}),e.userData={}}var uf=t=>{let[e,i,r,a,n,s,o,l,c]=t,h=e*(n*c-s*l)-i*(a*c-s*o)+r*(a*l-n*o);return[n*c-s*l,r*l-i*c,i*s-r*n,s*o-a*c,e*c-r*o,r*a-e*s,a*l-n*o,i*o-e*l,e*n-i*a].map(d=>d/h)},hf=t=>`mat3(${[t[0],t[3],t[6],t[1],t[4],t[7],t[2],t[5],t[8]].map(e=>e.toFixed(6)).join()})`,RM=uf([.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777]),CM=uf([1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602]),df=`
  uniform highp sampler3D uToneMap;
  uniform float uRawColor;
  vec3 toDisplayTone(vec3 c){
    if(uRawColor>.5)return min(c,vec3(12.));
    vec3 q=clamp((log2(max(c,vec3(1e-5)))+9.)/14.,0.,1.),s=texture(uToneMap,q*(31./32.)+.5/32.).rgb;
    s=mix(s/12.92,pow((s+.055)/1.055,vec3(2.4)),step(.04045,s));
    vec3 y=clamp(${hf(CM)}*min(s,vec3(.985)),0.,1.005),A=1.-.983729*y,B=.0245786-.432951*y,C=-.000090537-.238081*y;
    return max(${hf(RM)}*((-B+sqrt(B*B-4.*A*C))/(2.*A)),0.)*${(.6/.86).toFixed(5)};
  }
`,pn=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,pf=`
  attribute vec2 uv1;
  varying vec3 vLocalPosition,vNormal;
  varying vec2 vUv,vLightUv;
  varying vec4 vFloorPoint,vTablePoint;
  uniform mat4 uFloorMatrix,uTableMatrix;
  void main(){
    vLocalPosition=position/1500.;
    vNormal=normal;
    vUv=uv/1000.;
    vLightUv=uv1;
    vec4 w=modelMatrix*vec4(position,1.);
    vFloorPoint=uFloorMatrix*w;
    vTablePoint=uTableMatrix*w;
    gl_Position=projectionMatrix*viewMatrix*w;
  }
`,yo=`
  uniform samplerCube uProbe;
  const vec3 PROBE_CENTER=vec3(-.1,1.15,-4.55);
  vec3 sampleProbe(vec3 p,vec3 r,float l){
    bool d=p.x<-4.25;
    vec3 hi=d?vec3(-4.2,3.24,0.):vec3(5.35,6.84,0.),lo=d?vec3(-13.,0.,-6.7):vec3(-4.2,0.,-9.2);
    vec3 q=max((hi-p)/r,(lo-p)/r);
    float t=max(min(q.x,min(q.y,q.z)),0.);
    vec3 e=textureLod(uProbe,p+r*t-PROBE_CENTER,l).rgb;
    return e*e*e*16.;
  }
`,ff=`
  varying vec3 vLocalPosition,vNormal;
  varying vec2 vUv,vLightUv;
  varying vec4 vFloorPoint,vTablePoint;
  uniform sampler2D uColorMap,uNormalMap,uLightmap,uLightTint,uRoughnessMap,uFloorMap,uTableMap;
  uniform vec3 uTint,uSheen,uGlow,uCameraPoint;
  uniform vec4 uFlicker;
  uniform float uTileSize,uRoughness,uMetalness,uLightRange,uNormalStrength,uWrap,uCompress,uFloorStrength,uTableStrength;
  vec3 perturbNormal(vec3 N,vec2 uv,vec3 t){
    vec3 a=dFdx(vLocalPosition),b=dFdy(vLocalPosition);
    vec2 c=dFdx(uv),d=dFdy(uv);
    vec3 q=cross(b,N),r=cross(N,a),X=q*c.x+r*d.x,Y=q*c.y+r*d.y;
    float m=max(dot(X,X),dot(Y,Y));
    if(m<1e-12)return N;
    float i=inversesqrt(m);
    return normalize(X*i*t.x+Y*i*t.y+N*t.z);
  }

  vec3 unpackSlope(vec2 s){
    s=s*2.-1.;
    return vec3(s,sqrt(max(.05,1.-dot(s,s))));
  }
  float hash21(vec2 p){
    vec3 q=fract(vec3(p.xyx)*.1031);
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  void main(){
    vec3 N=normalize(vNormal),v=normalize(vLocalPosition-uCameraPoint);
  #ifdef IS_TWO_SIDED
    if(dot(N,v)>0.)N=-N;
  #endif
    vec3 Ng=N;
    vec2 uv=vUv/uTileSize;
    float ro=uRoughness,me=uMetalness;
    vec3 al=uTint;
  #ifdef IS_PARQUET
    vec2 g=vec2(vLocalPosition.x/.9,-vLocalPosition.z/1.8),id=floor(g),f=fract(g);
    vec3 w=vec3(hash21(id),hash21(id+7.3),hash21(id+3.1));
    uv=(vec2(-vLocalPosition.z,vLocalPosition.x)+w.xy*vec2(7.,5.))/uTileSize;
    vec2 dx=dFdx(vLocalPosition.xz)/uTileSize,dy=dFdy(vLocalPosition.xz)/uTileSize;
    al*=textureGrad(uColorMap,uv,dx.yx,dy.yx).rgb*(.88+.16*w.z);
    vec2 e=min(f,1.-f)*vec2(.9,1.8);
    float fw=fwidth(vLocalPosition.x)+fwidth(vLocalPosition.z),j=1.-smoothstep(.0011,.0011+fw*.7,min(e.x,e.y));
    al*=mix(1.,.62,j*clamp(.0022/fw,.0,1.));
    ro+=.12*j;
  #elif defined(PLANK_ROWS)

    vec2 g=vUv*vec2(1.,PLANK_ROWS)/uTileSize;
    g.x+=hash21(vec2(floor(g.y),1.7));
    vec2 id=floor(g),f=fract(g);
    float side=hash21(id+7.3)<.5?-1.:1.;
    if(side<0.)f=1.-f;
    uv=vec2(f.x,(floor(hash21(id+3.1)*PLANK_ROWS)+f.y)/PLANK_ROWS);
    vec2 dx=dFdx(vUv)*side/uTileSize,dy=dFdy(vUv)*side/uTileSize;
    al*=textureGrad(uColorMap,uv,dx,dy).rgb*(.93+.14*hash21(id+11.9));
  #elif defined(HAS_COLOR_MAP)
    vec4 mt=texture2D(uColorMap,uv);
  #ifdef HAS_CUTOUT
    if(mt.a<.45)discard;
  #endif
    al*=mt.rgb;
  #endif
  #ifdef HAS_ROUGHNESS_MAP
  #ifdef PLANK_ROWS
    ro=textureGrad(uRoughnessMap,uv,dx,dy).r;
  #elif defined(IS_LIBRARY)
    ro=texture2D(uRoughnessMap,uv).r;
  #else
    vec2 rm=texture2D(uRoughnessMap,uv).gb;
    ro=rm.x;
    me=rm.y;
  #endif
  #endif
  #ifdef HAS_NORMAL_MAP
  #ifdef PLANK_ROWS
    vec3 t=unpackSlope(textureGrad(uNormalMap,uv,dx,dy).xy);
    t.xy*=uNormalStrength*side;
    N=perturbNormal(N,vUv,normalize(t));
  #else
  #ifdef IS_LIBRARY
    vec3 t=unpackSlope(texture2D(uNormalMap,uv).xy);
  #else
    vec3 t=texture2D(uNormalMap,uv).xyz*2.-1.;
  #endif
    t.xy*=uNormalStrength;
    N=perturbNormal(N,uv,normalize(t));
  #endif
  #endif
  #ifdef IS_VELVET
    al=mix(uTint,uSheen,clamp(pow(1.-abs(dot(N,v)),2.2)*.95+.04,0.,1.));
  #endif
    vec3 lm=texture2D(uLightmap,vLightUv).rgb*uLightRange;
  #ifdef HAS_LIGHT_TINT
    lm=pow(lm.r/uLightRange,2.2)*uLightRange*texture2D(uLightTint,vLightUv).rgb;
  #endif
    const vec3 Ld=vec3(-.46,.60,.65);

    lm*=clamp(1.+uWrap*3.2*(dot(N,Ld)-dot(Ng,Ld)),.35,1.8);

    {
      vec3 q=vLocalPosition-vec3(clamp(vLocalPosition.x,-1.52,.62),.58,-6.7);
      float d=dot(q,q);
      lm*=1.+(uFlicker.x-1.)*.55*exp(-d*.42)*step(vLocalPosition.z,-1.);
    }
    float valueNoise=clamp(-dot(N,v),.001,1.);
    vec3 F0=mix(vec3(.04),al,me);
    vec4 c0=vec4(-1.,-.0275,-.572,.022),c1=vec4(1.,.0425,1.04,-.04),rr=ro*c0+c1;
    float a4=min(rr.x*rr.x,exp2(-9.28*valueNoise))*rr.x+rr.y;
    vec2 AB=vec2(-1.04,1.04)*a4+rr.zw;
    vec3 r=reflect(v,N);
    r=normalize(mix(r,N,ro*ro*.6));
    vec3 en=sampleProbe(vLocalPosition,r,min(log2(1.+430.*ro*ro),7.));
    float L=dot(lm,vec3(.333));
    en*=clamp(L*mix(3.2,4.5,me),mix(.12,.6,me),1.);

    en=mix(en,lm*.72,me*clamp(ro*1.7,0.,.45));
  #ifdef IS_PARQUET
    if(uFloorStrength>.5&&N.y>.5){
      vec2 ru=vFloorPoint.xy/vFloorPoint.w;
      vec3 s=vec3(0.);
      float W=0.;
      for(int i=-2;i<=2;i++)for(int k=-1;k<=1;k++){
        float g=(3.-abs(float(i)))*(2.-abs(float(k)));
        s+=g*min(textureLod(uFloorMap,ru+vec2(float(k)*.0045,float(i)*.0085),2.6).rgb,vec3(4.));
        W+=g;
      }
      en=mix(en,s/W,.85);
    }
  #endif
  #ifdef IS_TABLE
    if(uTableStrength>.5&&N.y>.9&&abs(vLocalPosition.y-.36)<.006){
      vec4 s=texture2D(uTableMap,vTablePoint.xy/vTablePoint.w);
      s+=texture2D(uTableMap,vTablePoint.xy/vTablePoint.w+vec2(.002,.004))+texture2D(uTableMap,vTablePoint.xy/vTablePoint.w-vec2(.002,.004));
      s/=3.;
      en=mix(en,s.rgb/max(s.a,.05),s.a);
    }
  #endif
    vec3 c=al*lm*(1.-me)+en*(F0*AB.x+AB.y);
  #ifdef IS_CURTAIN
    if(vLocalPosition.y>3.6&&vLocalPosition.x<-4.3)c=c*vec3(.34,.18,.11)+uGlow*(.55+.25*dot(N,vec3(0.,.2,1.)));
  #endif
    gl_FragColor=vec4(toDisplayTone(c),1.);
    ${pn}
  }
`,mf=`
    uniform samplerCube uProbe;
    uniform vec2 uTile;
    uniform vec3 uProbeCenter,uProbeMin,uProbeMax;
    vec3 sampleProbe(vec3 p,vec3 r,float l){
      vec3 d=max((uProbeMax-p)/r,(uProbeMin-p)/r);
      float t=max(0.,min(d.x,min(d.y,d.z)));
      vec3 v=p+t*r-uProbeCenter;
      vec3 a=abs(v);
      bool x=a.x>max(a.y,a.z),y=!x&&a.y>a.z;
      float face=x?v.x:y?v.y:v.z;
      float s=sign(face);
      vec2 uv=(x?vec2(-s*v.z,-v.y):y?vec2(v.x,s*v.z):vec2(s*v.x,-v.y))/max(.001,abs(face));
      float lod=clamp(l-1.,0.,4.);
      float edge=1.-exp2(ceil(lod))/96.;
      uv=(clamp(uv,-edge,edge)+uTile*2.-3.)*.25;
      vec3 dir=x?vec3(s,-uv.y,-s*uv.x):y?vec3(uv.x,s,s*uv.y):vec3(s*uv.x,-uv.y,s);
      return exp2(textureLod(uProbe,dir,lod).rgb*5.)-1.;
    }
  `;var PM={leather:[.44,.52,.62],cedar:[.75,.78,.82],boucle:[.36,.35,.35],walnut:[.42,.44,.47],"walnut-panel":[.42,.44,.47],"lounge-chair":[.34,.33,.34],wool:[.62,.78,1.05],velvet:[.42,1.9,2.6],"linen-terracotta":[.22,.42,.75],satin:[.42,.44,.5],"linen-gray":[.62,.6,.62],linen:[.62,.61,.62],rug:[.62,.62,.64],curtain:[.66,.66,.68],"leather-dark":[.22,.26,.3],log:[1,1,1]},LM={leather:[1.28,1.63,1.98],cedar:[1.24,1.36,1.48],boucle:[1.06,1.07,1.1],walnut:[3.5,3.9,4.1],"walnut-panel":[3.5,3.9,4.1],"lounge-chair":[1.25,1.35,1.5],wool:[1.5,2,2.5],velvet:[1.9,8.5,3.6],"linen-terracotta":[.62,1.35,1.75],satin:[.95,1.05,1.35],"linen-gray":[1.1,1.1,1.1],rug:[1.12,1.14,1.18],curtain:[1.05,1.08,1.12],"leather-dark":[1.2,1.5,1.9]},gf=[{},PM,LM];function vf(t,e,i,r,a){let n=e.interior.groups.indexOf(i),s=e.rooms[i],[o,l]=s.position,[c,h,d,u]=s.reflectionBounds??s.bounds.find(([v,f,m,y])=>o>=v&&o<=f&&l>=m&&l<=y),p=s.reflectionCenter||[o,1.46,11-l];Object.assign(t.uniforms,{uTile:{value:new be(n%4,Math.floor(n/4))},uProbeCenter:{value:new F(...p)},uProbeMin:{value:new F(c,0,11-u)},uProbeMax:{value:new F(h,3.12,11-d)}});let g=t.fragmentShader;if(r==="rim"){let v=!!s.mirror,f=s.mirror?[...s.mirror]:[-5.32,1.45,-2.45,-1];v||(f[3]=0),t.uniforms.mirrorView={value:new xt(...f)},v&&(t.polygonOffset=!0,t.polygonOffsetFactor=-1,t.polygonOffsetUnits=-2),g=`uniform vec4 mirrorView;
`+g.replace("vec3 v=p+t*r-uProbeCenter;",`
              vec3 v=p+t*r-uProbeCenter;
              if(mirrorView.w!=0.){
                vec3 offset=p-mirrorView.xyz;
                bool bath=mirrorView.w>0.;
                vec2 plane=bath?offset.xy:offset.zy;
                vec2 slope=(bath?r.xy:r.zy)/max(.4,abs(bath?r.z:r.x));
                vec2 image=bath ? plane*.78+slope*.48 : plane*1.05+slope*.26+vec2(.28,0.);
                if(bath)image-=vec2(.18,.12);
                v=vec3(-1.,image.y,image.x);
                l=1.22;
              }
            `).replace("en*=clamp",`
          en*=1.08;
          en*=clamp`).replace("en=mix(en,lm*.72",`
              en=mix(en,vec3(.026)+1.2*en,abs(mirrorView.w));
              en=mix(en,lm*.72
            `)}if((r==="lamp"||r==="led")&&(g=g.replace("gl_FragColor=vec4(toDisplayTone(c)",`
          c=uGlow*(.94+.16*valueNoise)+.12*c;
          gl_FragColor=vec4(toDisplayTone(c)
        `)),r==="white"&&(t.uniforms.uPanel={value:s.ceilingSeam||0},g=`uniform float uPanel;
`+g,g=g.replace("vec3 lm=texture2D(uLightmap,vLightUv).rgb*uLightRange;",`
          vec2 dx=dFdx(vLightUv),dy=dFdy(vLightUv),uvLight=vLightUv;
          mat2 basis=mat2(dFdx(vLocalPosition.xz),dFdy(vLocalPosition.xz));
          bool ceiling=vLocalPosition.y>3.105&&Ng.y<-.9;
          if(ceiling&&abs(determinant(basis))>1.e-10){
            vec2 shift=vec2(0.);
            if(uPanel==1.)shift.x=min(0.,-7.8-vLocalPosition.x);
            if(uPanel==2.)shift.x=max(0.,-7.7-vLocalPosition.x);
            if(uPanel==3.)shift.x=min(0.,6.45-vLocalPosition.x);
            if(uPanel==4.)shift=vec2(min(0.,8.59-vLocalPosition.x),max(0.,6.-vLocalPosition.z));
            if(uPanel==5.){
              shift.x=max(0.,(vLocalPosition.z>5.95?8.69:6.55)-vLocalPosition.x);
              if(vLocalPosition.x<8.64)shift.y=min(0.,5.9-vLocalPosition.z);
            }
            uvLight+=mat2(dx,dy)*inverse(basis)*clamp(shift,vec2(-.05),vec2(.05));
          }
          vec3 lm=textureGrad(uLightmap,uvLight,dx,dy).rgb*uLightRange;
          if(ceiling)lm*=.85;
        `)),(r==="oak"||r==="birch")&&!a.library){let v=s.hasPlainTrim&&r==="oak";v&&(t.uniforms.uNormalStrength.value=.08),t.uniforms.uGrain={value:e.facesCity?1:v?.17:.48},g=`uniform float uGrain;
`+g.replace("al*=mt.rgb;",`
        al*=mix(vec3(.38,.287,.195),mt.rgb,uGrain);`)}t.fragmentShader=g}var IM={"walls:stucco":-1,"master:brass":1,"walls:walnut":2};function xf(t,e,i){let r=IM[`${e}:${i}`]??0;t.polygonOffset=r!==0,t.polygonOffsetFactor=r,t.polygonOffsetUnits=4*r}var _f=[500,1500];function DM(t,e){return new Promise(i=>{let r=setTimeout(a,t);function a(){clearTimeout(r),e?.removeEventListener("abort",a),i()}e?.addEventListener("abort",a,{once:!0})})}function yf(t){t?.then(e=>e.dispose(),()=>{})}function Sf(t){let e=t.load();return e.then(()=>e.isReady=!0,()=>{}),e}async function So(t,{upload:e,nextFrame:i,isNeeded:r,signal:a,prefetch:n}){let s=()=>!a?.aborted&&r();for(let o=0;t.length&&s();o++){o&&await DM(_f[o-1],a);let l=[],c;for(let[h,d]of t.entries()){if(!s()){yf(c);return}let u=c??Sf(d);c=null;let p=!u.isReady,g;try{g=await u}catch{if(!s())return;o<_f.length&&l.push(d);continue}n&&t[h+1]&&s()&&(c=Sf(t[h+1]));try{p&&s()&&await i(),s()&&await e(g,i),s()?d.use(g):g.dispose()}catch(v){throw g.dispose(),yf(c),v}}t=l}}var Jr=class{constructor(){this.camera=new Jt,this.position=new F,this.direction=new F,this.up=new F,this.point=new F,this.plane=new hr,this.clip=new xt,this.corner=new xt}aim(e,i,r){let{camera:a,position:n,direction:s,up:o}=this;n.setFromMatrixPosition(e.matrixWorld),s.set(0,0,-1).transformDirection(e.matrixWorld),o.set(0,1,0).transformDirection(e.matrixWorld),a.position.set(n.x,2*i-n.y,n.z),a.up.set(o.x,-o.y,o.z),a.lookAt(n.x+s.x,2*i-n.y-s.y,n.z+s.z),a.updateMatrixWorld(),a.projectionMatrix.copy(e.projectionMatrix),a.matrixWorldInverse.copy(a.matrixWorld).invert(),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(a.projectionMatrix).multiply(a.matrixWorldInverse),this.clipBelow(i+.003)}clipBelow(e){let{camera:i,plane:r,clip:a,corner:n}=this;r.setFromNormalAndCoplanarPoint(this.up.set(0,1,0),this.point.set(0,e,0)).applyMatrix4(i.matrixWorldInverse),a.set(r.normal.x,r.normal.y,r.normal.z,r.constant);let{elements:s}=i.projectionMatrix;n.set((Math.sign(a.x)+s[8])/s[0],(Math.sign(a.y)+s[9])/s[5],-1,(1+s[10])/s[14]),a.multiplyScalar(2/a.dot(n)),s[2]=a.x,s[6]=a.y,s[10]=a.z+1,s[14]=a.w,i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}};var ss=5;function Mf(t,e){let i=new F,r=new Je,a=new bt(4,4,{type:Bt,generateMipmaps:!0,minFilter:Qt}),n=new Jr,s=.36,o=new er,l=new _i(new F(-1.5,.3,-4.4),new F(-.1,.4,-2.9)),c=new F;n.camera.layers.set(ss);function h(u,p){a.setSize(u>>2,p>>2),t.initRenderTarget(a)}function d(u,p,g,v,f){e.uTableStrength.value=0,p.updateMatrixWorld(),c.setFromMatrixPosition(p.matrixWorld);let m=g.position.y+s,y=c.x-g.position.x+.8,M=c.z-g.position.z+3.65;if(c.y<m+.05||y*y+M*M>30||(o.setFromProjectionMatrix(r.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse)),!o.intersectsBox(l.clone().translate(g.position))))return;h(v,f),n.aim(p,m,e.uTableMatrix.value);let _=t.getRenderTarget(),b=t.getClearColor(new tt),w=t.getClearAlpha();e.uRawColor.value=1,i.copy(e.uCameraPoint.value),e.uCameraPoint.value.set(n.camera.position.x-g.position.x,n.camera.position.y-g.position.y,n.camera.position.z-g.position.z),t.setRenderTarget(a),t.setClearColor(0,0),t.clear(),t.render(u,n.camera),t.setRenderTarget(_),t.setClearColor(b,w),e.uRawColor.value=0,e.uCameraPoint.value.copy(i),e.uTableMap.value=a.texture,e.uTableStrength.value=1}return{render:d,resize:h,dispose:()=>a.dispose()}}var Mo=32,FM=Mo**3*4,bf={led:[4,2.88,1.76],"led-soft":[5,3.7,2.3],spot:[20,16,11.6],"fire-glow":[14,8.4,3.36]};async function wf({renderer:t,folder:e,details:i,isPhone:r,options:a,files:n}){let s=i.interior,o=e+"interior/",l={},c={},h=r?4:8,d=(A,O)=>A[O]&&(A.library?`materials/${A[O]}`:A[O]),u=(A,O)=>O?`${e}../../${A}`:`${o}textures/${A}`,p=async(A,{isColor:O,isClamped:$,isShared:R,format:ce},xe="-half",we=a)=>{let T=await n.loadPicture(u(A,R)+xe+".webp",we,r&&!xe?ce===ji?2:ce===jr?1:4:0);return T.colorSpace=O?jt:ai,T.wrapS=T.wrapT=i.grid&&A!=="planks"&&!$&&!R?Wn:$?Li:Ii,T.anisotropy=h,ce&&(T.format=ce),T},g=async(A,O,$)=>{let R=m.includes(`${A}-tint`),ce=`${o}light-${A}${O}.webp`,xe=await n.loadLightmap(ce,$,R);return xe.colorSpace=R?ai:jt,xe.wrapS=xe.wrapT=Li,xe.anisotropy=4,xe.generateMipmaps=!0,xe},v=s.materials,f={};for(let[A,O]of Object.entries(s.roomMaterials||{}))f[A]={...v,...O};let m=s.lights||s.groups,y=new Map;for(let A of[v,...Object.values(f)].flatMap(Object.values))for(let[O,$,R]of[["map",1],["normalMap",0,ji],["roughnessMap",0,jr]])A[O]&&!(r&&O==="normalMap"&&A.mel)&&y.set(d(A,O),{isColor:$,isClamped:A.clamp,isShared:!!A.library,format:A.library&&R});let M=new Set;if(r)for(let{group:A,material:O}of s.parts){let $=(f[A]||v)[O];if($)for(let R of["map","normalMap","roughnessMap"])$[R]&&M.add(d($,R))}let _=(async()=>{let A=await n.loadBytes(o+"tone-map.bin",FM,a),O=new Jn(A,Mo,Mo,Mo);return O.minFilter=O.magFilter=Lt,O.unpackAlignment=1,O.needsUpdate=!0,O})(),b=(async()=>{let A=await Promise.all(["px","nx","py","ny","pz","nz"].map($=>n.loadCubeFace(`${o}probe-${$}.webp`,a))),O=new nn(A);return O.flipY=!1,O.colorSpace=ai,O.generateMipmaps=!0,O.minFilter=Qt,O.needsUpdate=!0,O})(),w=n.loadPackedGeometry(o,s.geometryBytes,a),[C,x,S]=await Promise.all([w,_,b,...[...y].map(async([A,O])=>{(!r||M.has(A))&&(c[A]=await p(A,O))}),...m.map(async A=>{l[A]=await g(A,"-half",a)})]),I=new Si(new Uint8Array([255,255,255,255]),1,1);I.needsUpdate=!0;let L={uCompress:Ai,uToneMap:{value:x},uRawColor:{value:0},uProbe:{value:S},uCameraPoint:{value:new F},uFlicker:{value:new xt(1,0,0,0)},uFloorMap:{value:I},uFloorMatrix:{value:new Je},uFloorStrength:{value:0},uTableMap:{value:I},uTableMatrix:{value:new Je},uTableStrength:{value:0},uWaterTime:{value:0}},D=new Nt,z={},N=[],U=[];D.scale.setScalar(1/1500);let V=(A,O,$={})=>new nt({uniforms:{...L,...A},vertexShader:pf,fragmentShader:df+O,...$}),j=(A,O)=>V({},yo+`
          varying vec3 vLocalPosition;
          uniform vec3 uCameraPoint;
          uniform float uCompress;
          void main(){
            vec3 v=normalize(vLocalPosition-uCameraPoint),n=normalize(cross(dFdx(vLocalPosition),dFdy(vLocalPosition)));
            if(dot(n,v)>0.)n=-n;
            float f=${O}+.5*pow(clamp(1.+dot(n,v),0.,1.),5.);
            gl_FragColor=vec4(toDisplayTone(mix(vec3(.02),sampleProbe(vLocalPosition,reflect(v,n),1.),f/(f+${A}))),f+${A});
            ${pn}gl_FragColor.a=f+${A};
          }
        `,{transparent:!0,depthWrite:!1,side:gt}),q=(A,O="")=>V({c:{value:new F(...A)}},`
        uniform vec3 c;
        uniform float uCompress;
        void main(){
          gl_FragColor=vec4(toDisplayTone(c${O}),1.);
          ${pn}
        }
      `),k={lamp:V({},`
        varying vec3 vLocalPosition,vNormal;
        uniform vec3 uCameraPoint;
        uniform float uCompress;
        void main(){
          float k=max(dot(normalize(vNormal),normalize(uCameraPoint-vLocalPosition)),0.);
          gl_FragColor=vec4(toDisplayTone(vec3(1.55,1.12,.70)*(.30+.62*k*k+.35*smoothstep(.55,1.,k))),1.);
          ${pn}
        }
      `),"window-glass":j(".03",".006"),"smoked-glass":j(".05",".006"),cake:q([.045,.13,.1])};for(let A in bf)k[A]=q(bf[A]);let H=V({},yo+`
        varying vec3 vLocalPosition;
        uniform vec3 uCameraPoint;
        uniform float uCompress,uWaterTime;
        float hash21(vec2 p){
          p=fract(p*vec2(123.34,456.21));
          p+=dot(p,p+45.32);
          return fract(p.x*p.y);
        }
        float valueNoise(vec2 p){
          vec2 i=floor(p),f=fract(p);
          f=f*f*(3.-2.*f);
          return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),mix(hash21(i+vec2(0,1)),hash21(i+vec2(1,1)),f.x),f.y);
        }
        void main(){
          vec3 v=normalize(vLocalPosition-uCameraPoint);
          vec2 p=vLocalPosition.xz;
          float t=uWaterTime;
          vec2 s=vec2(valueNoise(p*2.3+t*.5)-valueNoise(p*2.3+7.-t*.4),valueNoise(p*2.6+3.+t*.45)-valueNoise(p*2.6+11.-t*.5))*.16;
          vec3 n=normalize(vec3(s.x,1.,s.y));
          float f=.03+.97*pow(1.-clamp(-dot(v,n),0.,1.),4.5);
          vec2 q=p+s*1.4;
          float k=1.-abs(valueNoise(q*3.2+t*.25)*2.-1.),k2=1.-abs(valueNoise(q*3.2-t*.21+5.)*2.-1.);
          float ca=pow(k*k2,3.);
          vec3 dno=mix(vec3(.035,.27,.31),vec3(.10,.50,.52),valueNoise(q*.7+2.)*.6+.3)+vec3(.35,.62,.55)*ca*.5;
          vec3 r=reflect(v,n);
          vec3 ne=mix(vec3(.95,.46,.22),vec3(.16,.20,.36),smoothstep(0.,.5,r.y));
          gl_FragColor=vec4(mix(dno,ne,f*.8),1.);
          ${pn}
        }
      `),W=i.grid?mf:yo;k.water=H;let Z=(A,O,$=A)=>{let R=A+O+$;if(z[R])return z[R];let ce=(f[A]||v)[O]||{size:1,tint:[.5,.5,.5],roughness:.6},xe=ce.alpha||/^(curtain|leaf)$/.test(O),we={};ce.map&&ce.mode!=="floor"&&(we.HAS_COLOR_MAP=""),c[d(ce,"normalMap")]&&(we.HAS_NORMAL_MAP=""),ce.roughnessMap&&(we.HAS_ROUGHNESS_MAP=""),ce.library&&(we.IS_LIBRARY=""),l[`${$}-tint`]&&(we.HAS_LIGHT_TINT=""),ce.planks&&(we.PLANK_ROWS=ce.planks.toFixed(1)),ce.mode==="floor"&&(we.IS_PARQUET=""),ce.mode==="velvet"&&(we.IS_VELVET=""),ce.alpha&&(we.HAS_CUTOUT=""),xe&&(we.IS_TWO_SIDED=""),O==="curtain"&&(we.IS_CURTAIN=""),A==="corner"&&O==="black-marble"&&(we.IS_TABLE="");let T=V({uColorMap:{value:c[d(ce,"map")]||I},uNormalMap:{value:c[d(ce,"normalMap")]||I},uRoughnessMap:{value:c[d(ce,"roughnessMap")]||I},uLightmap:{value:l[$]},uLightTint:{value:l[`${$}-tint`]||I},uLightRange:{value:s.lightRange[$]},uTint:{value:new F(...ce.tint)},uSheen:{value:new F(...ce.sheen||[0,0,0])},uGlow:{value:new F(...ce.glow||[0,0,0])},uTileSize:{value:ce.size||1},uRoughness:{value:ce.roughness},uMetalness:{value:ce.metalness||0},uNormalStrength:{value:ce.normalStrength??1},uWrap:{value:ce.wrap??.25}},W+ff,{defines:we,side:xe?gt:Lr});return i.grid?vf(T,i,A,O,ce):xf(T,A,O),T.userData={group:A,light:$,materialName:O,baseTint:new F(...ce.tint),baseSheen:new F(...ce.sheen||[0,0,0]),nextTint:new F(...ce.tint),nextSheen:new F(...ce.sheen||[0,0,0])},z[R]=T},ee=async(A,O,$)=>{for await(let{part:R,geometry:ce}of _o(A,O,a.signal)){if(R.group==="unlit"&&(R.material==="bowl-flame"||R.material==="embers")){ce.dispose();continue}let xe=R.group==="unlit"?k[R.material]:Z(R.group,R.material,R.light);if(!xe)continue;let we=new $e(ce,xe);we.userData.part="interior:"+R.group+":"+R.material,xe.transparent&&(we.renderOrder=4),$===D&&(R.material==="floor"||R.material==="rug")&&N.push(we),(R.group==="corner"&&R.material!=="black-marble"||R.material==="fire-glow")&&$===D&&U.push(we),$.add(we)}};await ee(C,s.parts,D);for(let A of U)A.layers.enable(ss);let te=0,re=0,G=()=>{for(let A of Object.values(z)){let O=gf[te]?.[A.userData.materialName]||[1,1,1];A.userData.nextTint.copy(A.userData.baseTint).multiply(new F(...O)),A.userData.nextSheen.copy(A.userData.baseSheen).multiply(new F(...O))}},ae=()=>{for(let A of Object.values(z))A.uniforms.uTint.value.copy(A.userData.nextTint),A.uniforms.uSheen.value.copy(A.userData.nextSheen)},se=r||i.grid?null:Mf(t,L),_e=new F,Ae={},de={},Ne=new Set,ue=(A,O)=>{for(let $ of Object.values(z))for(let R of["uColorMap","uNormalMap","uRoughnessMap"])$.uniforms[R].value===A&&($.uniforms[R].value=O)},he=(A,O)=>{for(let{userData:$,uniforms:R}of Object.values(z))$.light===A&&(R.uLightmap.value=O),`${$.light}-tint`===A&&(R.uLightTint.value=O)},Me=(A,O)=>{A.updateMatrixWorld(),_e.setFromMatrixPosition(A.matrixWorld),i.grid?L.uCameraPoint.value.setFromMatrixPosition(O.matrixWorld).negate().add(_e):L.uCameraPoint.value.subVectors(_e,O.position)},Ie=null,Fe=(A,O,$)=>{Ie&&Me($,Ie)};for(let A of D.children)A.onBeforeRender=Fe;async function Le(A,O,$,R,ce){f[A]&&he(A,$),f[A]=O.materials,l[A]=$,s.lightRange[A]=O.lightRange,await ee(R,O.parts,ce);for(let xe of ce.children)xe.onBeforeRender=(we,T,E)=>{Fe(we,T,E),xe.material===H&&(L.uWaterTime.value=performance.now()/1e3%600)};G(),re||ae()}return{addRoom:Le,loadRoomMaterial(A){if(y.has(A))return p(A,y.get(A))},discardRoomLight(A,O){l[A]===O&&(delete l[A],he(A,null))},textures:c,group:D,floorMeshes:N,sharedUniforms:L,materials:z,water:H,updateCamera(A){Fe(0,0,A)},setWaterTime(A){L.uWaterTime.value=A},set holder(A){Ie=A},setFireFlicker(A){L.uFlicker.value=A},setRawColor(A){L.uRawColor.value=A},setFloorReflection(A){L.uFloorMap.value=A.uFloorMap.value||I,L.uFloorMatrix.value.copy(A.uFloorMatrix.value),L.uFloorStrength.value=A.uFloorMap.value?A.uFloorStrength.value:0},resizeTableReflection(A,O){se?.resize(A,O)},renderTableReflection(...A){se?se.render(...A):L.uTableStrength.value=0},async warm(A,O){await O(),t.initTexture(x),(i.grid||r)&&await O(),t.initTexture(S);let[$]=S.image;await O(S.image.length*$.width*$.height);for(let R of[...Object.values(l),...Object.values(c)])await A(R)},async sharpen(A,O,$,R,ce){if(r&&i.grid)return;let xe=s.groups.includes(R)?R:null,we=new Set,T=new Set;if(xe)for(let B of s.parts){if(B.group!==xe)continue;let J=B.light||B.group;T.add(J).add(`${J}-tint`);let oe=(f[xe]||v)[B.material];if(oe)for(let fe of["map","normalMap","roughnessMap"])oe[fe]&&we.add(d(oe,fe))}let E=[];for(let B of xe?[!0,!1]:[!1]){for(let J of r?[]:m)T.has(J)!==B||Ae[J]||E.push({load:()=>g(J,"",{cache:"no-cache",signal:a.signal}),use(oe){Ae[J]=oe,he(J,oe)}});for(let[J,oe]of y)we.has(J)!==B||!c[J]||de[J]||Ne.has(J)||E.push({load:()=>p(J,oe,"",{cache:"no-cache",signal:a.signal}),use(fe){let Se=c[J];ue(Se,fe),r?(Ne.add(J),c[J]=fe,Se.dispose(),Se.image?.close?.(),ce?.()):de[J]=fe}})}await So(E,{upload:A,nextFrame:O,isNeeded:$,signal:a.signal,prefetch:!r})},soften(){if(!r){for(let A in Ae)he(A,l[A]),Ae[A].dispose(),delete Ae[A];for(let A in de)ue(de[A],c[A]),de[A].dispose(),delete de[A]}},finish(A,O){te=A,G(),O?(ae(),re=0):re=1},tick(A){if(re<=0)return!1;re-=A*.7;let O=1-Math.exp(-A*6);for(let $ of Object.values(z))$.uniforms.uTint.value.lerp($.userData.nextTint,O),$.uniforms.uSheen.value.lerp($.userData.nextSheen,O);return re<=0&&ae(),!0},get sharedMaps(){return r?[]:[...y].filter(([,A])=>A.isShared).map(([A])=>u(A,!0)+".webp")},get full(){return Object.keys(Ae).length},dispose(){for(let A of[...Object.values(z),...Object.values(k)])hi(t,A);for(let A of[x,S,I,...Object.values(l),...Object.values(Ae),...Object.values(de),...Object.values(c)])A.dispose();se?.dispose()}}}var fn=class extends Nt{updateMatrixWorld(e){this.visible&&super.updateMatrixWorld(e)}refreshPlacement(){super.updateMatrixWorld(!0)}};var Qe=72+2*Math.PI*3,Ct=t=>t<2?0:6.6+(t-2)*3.6,Ef=Ct(36)+3.6;function ir(t){t=(t%Qe+Qe)%Qe;let e=Math.PI*3/2,i=[[20,0],[e,1],[16,0],[e,1],[20,0],[e,1],[16,0],[e,1]],r=0,a=-10,n=11;for(let[s,o]of i){let l=[Math.sin(r),Math.cos(r)],c=[Math.cos(r),-Math.sin(r)];if(t<=s){if(!o)return[a+c[0]*t,n+c[1]*t,l[0],l[1]];let h=r+t/3,d=a-l[0]*3,u=n-l[1]*3;return[d+Math.sin(h)*3,u+Math.cos(h)*3,Math.sin(h),Math.cos(h)]}if(t-=s,!o)a+=c[0]*s,n+=c[1]*s;else{let h=a-l[0]*3,d=n-l[1]*3;r+=Math.PI/2,a=h+Math.sin(r)*3,n=d+Math.cos(r)*3}}return[-10,11,0,1]}var Ft=(t,e)=>{let i=t/Qe*2*Math.PI;return 2.5+2.9*(.5+.5*Math.sin(2*i+e*.235+.4))**1.25+1.1*(.5+.5*Math.sin(3*i-e*.16+1.2))};function xr(t,e,i){let r=l=>{let[c,h,d,u]=ir(l),p=Ft(l,e)-i;return[c+d*p,h+u*p]},[a,n]=r(t),s=r(t-.3),o=r(t+.3);return[a,n,Math.atan2(-(o[1]-s[1]),o[0]-s[0])]}var Pf=Qe/2,Tf=3-17.65-1.5*Math.PI,Af=20+1.5*Math.PI+13.6812-3,Rf=10-3.27882,Cf=Pf+10-2.55,Sa=(t,e,i,r,{facing:a=1,room:n,welcome:s,landing:o,portraitLanding:l=o}={})=>({x:t,y:e,facing:a,span:[i,r],angle:Math.atan2(t,11-e),station:(a===1?0:Pf)+10+a*t,room:n,welcome:s,landing:o,portraitLanding:l}),ni={library:Sa(-10.32,0,Tf,Rf,{welcome:{position:[-9.4,6.2],lookAt:[-11.6,2.5,1.2],lens:18,eyeHeight:1.4}}),family:Sa(10.4,0,Rf,Af,{welcome:"living"}),city:Sa(-9.62,22,Cf,Qe+Tf,{facing:-1}),vinyl:Sa(10.23,22,Af,Cf,{facing:-1,welcome:{position:[11.2,18.2],lookAt:[11.65,22.4,1.1],lookAtPortrait:[10.3,21.5,1.1],lens:17,eyeHeight:1.47}}),living:Sa(1.5,0,-12,32,{room:"living",welcome:{position:[1.25,2.9],lookAt:[-4.9,-1.5,2.25],lookAtPortrait:[-5.2,-2.6,1.9]}}),dining:Sa(-6.425,0,-12,32,{room:"dining",landing:{position:[-6.425,.76],lookAt:[-7.37,3.81,1.21]}}),guest:Sa(9.46,0,-12,32,{room:"guest",landing:{position:[9.46,.76],lookAt:[11.45,3.25,1.48]},portraitLanding:{position:[9.46,.76],lookAt:[12.8,3.8,.88],lens:13}})},bo=(t,e)=>Math.abs(Math.atan2(Math.sin(t-e),Math.cos(t-e)));function wo(t,e){return e.reduce((i,r)=>bo(t,ni[r].angle)<bo(t,ni[i].angle)?r:i)}function Lf(t){let e=Object.keys(Ot).filter(n=>ni[n]),i=wo(t,e),r=null,a=0;return{get value(){return i},update(n,s,o){let l=wo(n,e),c=bo(n,ni[i].angle)-bo(n,ni[l].angle);return o||l===i||c<Math.PI/15?(r=null,!1):r!==l?(r=l,a=s,!1):s-a<250?!1:(i=l,r=null,!0)}}}var qi={floor:Ot.penthouse.floors[0],cutout:[5.72,15.48,.95],doubleHeight:[5.8,15.4],openDepths:[9.45,12.1]},Oh={35:[17.9,21.5,24.6,30.5,36,41,46,51,56,61,66,71,75.5,79.5,83.2],36:[1.6,4.2,17.3,19.6,23,27,31,35,39,43,47,51,55,59,63,67,71,75,78.5,81.5,85,88.4]};var _r=`
  float hash21(vec2 p){
    vec3 q=fract(vec3(p.xyx)*.1031);
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float valueNoise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),mix(hash21(i+vec2(0,1)),hash21(i+vec2(1,1)),f.x),f.y);
  }
  float fractalNoise(vec2 p){
    float a=.5,s=0.;
    for(int i=0;i<7;i++){
      s+=a*valueNoise(p);
      p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;
      a*=.5;
    }
    return s;
  }
`,If=[-.6,.075,.8],Df=_r+`
    const vec3 SUN_DIRECTION=normalize(vec3(-.60,.075,.80));
    vec3 sky(vec3 d){
      float y=max(d.y,0.),s=dot(d,SUN_DIRECTION),az=clamp(.5+.5*dot(normalize(d.xz+1e-5),normalize(SUN_DIRECTION.xz)),0.,1.);
      vec3 hor=mix(vec3(.34,.21,.24),vec3(1.30,.48,.17),pow(az,2.2));
      vec3 mid=mix(vec3(.095,.130,.255),vec3(.36,.24,.30),az),zen=vec3(.016,.038,.105);
      vec3 c=mix(hor,mid,smoothstep(0.,.17,y));
      c=mix(c,zen,smoothstep(.10,.62,y));
      c+=vec3(1.5,.50,.14)*pow(max(s,0.),14.)*.6+vec3(3.,1.7,.8)*pow(max(s,0.),420.);
      vec2 p=d.xz/(y+.16);
      float w=fractalNoise(p*.55+4.),f=fractalNoise(p*vec2(.95,1.5)+w*1.7+vec2(7.3,2.1)),f2=fractalNoise(p*vec2(.95,1.5)+w*1.7+vec2(7.3,2.1)+normalize(SUN_DIRECTION.xz)*.16);
      float dn=smoothstep(.51,.80,f)*smoothstep(0.,.09,y),lit=clamp((f-f2)*5.+.42,0.,1.);
      vec3 cl=mix(vec3(.075,.080,.150),mix(vec3(.50,.235,.22),vec3(1.7,.62,.25),pow(az,1.5)),lit);
      cl=mix(cl,hor,.45*(1.-smoothstep(.0,.25,y)));
      float th=smoothstep(.52,.80,fractalNoise(p*vec2(.35,2.6)+11.))*smoothstep(.05,.2,y);
      c=mix(c,mix(c,vec3(.70,.32,.28),.6),th*.45);
      return mix(c,cl,dn*.86);
    }
  `,qt=`
  uniform sampler2D uSkyMap;
  vec3 sampleSky(vec3 d,float l){
    return textureLod(uSkyMap,vec2(atan(d.z,d.x)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.1415927+.5),l).rgb;
  }
  vec3 applyHaze(vec3 c,vec3 v,float k){
    float D=length(v);
    vec3 d=v/D;
    d.y=max(d.y,0.)*.5+.015;
    return mix(c,sampleSky(normalize(d),4.)*.74,1.-exp(-D/k));
  }
`;var os=new F(...If).normalize();function Qr(t,e,i,r){let a=new ct;a.setAttribute("position",new ke(t,3)),e&&a.setAttribute("color",new ke(e,3));for(let n in r)a.setAttribute(n,new ke(r[n][0],r[n][1]));return a.setIndex(i),a}function Eo(t,e,i){let r=Math.max(0,t*os.x+e*os.y+i*os.z),a=.5+.5*(t*os.x+i*os.z),n=.5+.5*e;return[.045+.05*a+.02*n+.62*r,.048+.025*a+.035*n+.27*r,.085+.015*a+.06*n+.15*r]}function To(t){return()=>(t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296)}function ea(t){if(Oh[t])return Oh[t];let e=To(t*7919+13),i=[];for(let r of[2.4,5.7,8.3,15.7,18.1])e()<.62&&i.push(r);for(let r=22;r<Qe-1.5;r+=3.1)e()<.5&&i.push(r+e());return[ni.city.station,ni.vinyl.station].reduce((r,a)=>r.map(n=>Math.abs(n-a)<2.05?a+Math.sign(n-a)*2.05:n),i)}var Ff=t=>1.5*Math.PI+t-3,NM=.4,Ao=3.26,ls=.042;function mn(t){let e=t.innerDepth,i=Ff(e);return[-1,1].map(r=>{let a=r<0?Qe-i:20+i,n=13+Ft(a,t.floor)-.12;return{start:r*13,end:r*n,y:e}})}function Ro(t){let e=Ff(t.innerDepth)-1;return ea(t.floor).filter(i=>i<20+e||i>Qe-e)}var Ma=(t,e,i)=>Math.abs(e)>13&&i>=t.innerDepth-NM;function Of(){let t=[],e=[],i=[],r=(o,l,c,h,d,u=0,p=0)=>{o.rotateX(p).rotateY(u).translate(c,h,d);let{position:g,normal:v}=o.attributes;for(let f of o.index.array)t.push(g.getX(f),g.getY(f),g.getZ(f)),e.push(v.getX(f),v.getY(f),v.getZ(f)),i.push(...l);o.dispose()};return{shape:r,box:(o,l,c,h,d,u,p,g,v)=>r(new Mi(d,u,p),o,l,c,h,g,v),drum:(o,l,c,h,d,u,p=1)=>r(new mo(d,d*p,u,32),o,l,c,h),mesh:()=>{let o=new ct;for(let[l,c]of Object.entries({position:t,normal:e,color:i}))o.setAttribute(l,new ke(c,3));return o}}}var rr=[.205,.108,.058],gn=[.084,.042,.024],Co=[.79,.596,.377],Nh=(t,e)=>t.map(i=>i*(.94+.1*Math.sin(e*53)));function Nf(t=!1){let e=Of();t&&e.box(gn,0,1.05,0,1,2.1,.02);for(let i of[.12,1.98])e.box(gn,0,i,0,1,.053,.05);for(let i=0;i<42;i++)e.box(Nh(rr,i),(i+.5)/42-.5,1.05,0,.018,2.1,ls*2);return e.mesh()}function UM(t){let e=Of(),i=t?[.58,.202,.084]:[.105,.206,.158];if(t){for(let r=-4;r<=4;r++)e.box(Nh(rr,r),0,.746,r*.092,1.84,.05,.087);for(let r of[-.68,.68]){for(let a of[-.31,.31,.52,.78])e.box(gn,r,a>.4?.22:.36,a,.052,a>.4?.44:.72,.052);e.box(gn,r,.68,0,.064,.08,.75),e.box(rr,r,.69,.83,.05,.56,.05,0,.12)}e.box(rr,0,.42,.65,1.86,.062,.46);for(let r=-1;r<=1;r++)e.box(Co,r*.601,.49,.65,.59,.08,.44);for(let r=0;r<3;r++)e.box(Nh(rr,r),0,.685+r*.105,.81+r*.013,1.86,.094,.035,0,.12);e.drum(i,.36,.867,0,.094,.19,.68);for(let r of[-.49,-.26])e.drum(Co,r,.83,.06,.045,.112,.87)}else{for(let r of[-1,1]){let a=-r*.88,n=(s,o,l,c,h,d,u,p=0)=>{e.box(s,r*.97+o*Math.cos(a)+c*Math.sin(a),l,c*Math.cos(a)-o*Math.sin(a)+r*.22,h,d,u,a,p)};for(let s of[-.345,.345]){for(let o of[-.275,.275])n(rr,s,.29,o,.047,.58,.047);n(rr,s,.606,0,.079,.041,.72),n(rr,s,.326,0,.038,.071,.68)}n(rr,0,.327,0,.66,.048,.68);for(let s=-4;s<=4;s++)n(rr,s*.073,.63,-.33,.06,.57,.03,-.21);n(Co,0,.404,.013,.64,.122,.62),n(i,0,.667,-.23,.633,.449,.14,-.21)}e.drum(gn,0,.046,-.22,.195,.041),e.drum(gn,0,.25,-.22,.044,.41,1.85),e.drum(rr,0,.475,-.22,.342,.049),e.drum(Co,.08,.56,-.19,.042,.121,.81),e.drum(i,-.11,.567,-.24,.064,.14,.68)}return e.mesh()}function Uf(t=new be){return new nt({vertexColors:!0,side:gt,uniforms:{seat:{value:t}},vertexShader:`
      varying vec3 tint,n,p;
      void main(){
        tint=color;
        n=normalize(mat3(modelMatrix)*normal);
        p=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,fragmentShader:`
      uniform float uCompress;
      uniform vec2 seat;
      varying vec3 tint,n,p;
      void main(){
        float light=.49+.46*dot(normalize(n),normalize(vec3(.48,.75,.44)));
        vec3 c=tint*(.24+max(.0,light))*vec3(.82,.70,.65);
        if(tint.b<.0){
          vec2 uv=abs(p.x)>13.?p.zx:p.xz;
          float row=floor(uv.y/.143);
          float seed=fract(sin(row*45.)*73.);
          float along=uv.x+seed*3.;
          float end=abs(fract(along/2.36)-.5)*2.36;
          float edge=abs(fract(uv.y/.143)-.5)*.143;
          float fw=max(fwidth(uv.x),fwidth(uv.y));
          float line=1.-(1.-smoothstep(.0008,.0016+fw*.55,min(edge,end)))*min(1.,.004/fw);
          float grain=sin(uv.y*550.+sin(along*4.+row)*1.6+sin(uv.y*93.));
          vec2 q=(p.xz-vec2(0.,11.)-seat)*vec2(.82,1.58);
          float shadow=1.-.73*exp(-dot(q,q));
          vec2 foot=vec2(abs(q.x)-.78,q.y-sign(q.x)*.34);
          shadow*=1.-.58*exp(-dot(foot,foot)*3.2);
          c=vec3(.158,.088,.056)*(.78+.18*seed+.046*grain)*mix(.47,1.,line)*shadow;
        }
        gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }
    `})}function Bf(t,e){let i=Uf();for(let r of e)for(let{start:a,end:n,y:s}of mn(r)){let o=new $e(Nf(!0),i);o.name="terrace-divider",o.position.set((a+n)/2,r.height-.01,-s),o.scale.set(Math.abs(n-a),(Ao+.01)/2.1,1),t.add(o)}return i}function zf(t,e,i,r,a){let n=!!a.facesCity,s=a.entry.position[0]>0,o=!!a.hasOwnTerraceFurniture,l=o?8.15:n?-4.5:s?5.82:-6.62,c=new be(l,0),h=Uf(c),d=y=>{let M=new $e(y,h);return e.add(M),M},u=o?null:d(UM(s)),p=i.map(()=>d(Nf())),g=160,v=new Bi(1,1,g,1);v.rotateX(-Math.PI/2);let f=v.attributes.position;v.setAttribute("color",new ke(new Array(f.count*3).fill(-1),3)),d(v);function m(y){for(let _=0;_<=g;_++){let b=i[0]+(i[1]-i[0])*_/g;for(let w=0;w<2;w++){let[C,x]=r(b,w?Ft(b,y)-.16:.02);f.setXYZ(_+w*(g+1),C,-.011,-x)}}f.needsUpdate=!0,v.computeBoundingSphere(),i.forEach((_,b)=>{let[w,C]=r(_,0),[x,S]=r(_,Ft(_,y)-.15);p[b].position.set((w+x)/2,0,-(C+S)/2),p[b].rotation.y=Math.atan2(S-C,x-w),p[b].scale.x=Math.hypot(x-w,S-C)});let M=Math.min(...[-1.28,0,1.28].map(_=>Ft((n?46+3*Math.PI-l:10+l)+_,y)));if(c.y=Math.min(2.42,M-(s?1.55:1.28)),o){c.y=-22.85;return}n&&(u.rotation.y=Math.PI,c.y=-22-c.y),u.position.set(l,-.011,c.y)}return{place:m,dispose:()=>hi(t,h)}}var Po={},Lo=(t,e)=>(Po[e]||(Po[e]=new lo(t),Po[e].compileCubemapShader()),Po[e]),Uh={},Bh=(t,e)=>{if(!Uh[e]){let i=new sn(e,{type:Bt});t.initRenderTarget(i),Uh[e]=Lo(t,e).fromCubemap(i.texture),i.dispose()}return Uh[e].texture},Hf=t=>Bh(t,128);function vn(t,e){function i(s){let{source:o,generateMipmaps:l}=s,{dataReady:c}=o;s.isFramebufferTexture=!0,s.generateMipmaps=!1,o.dataReady=!1;try{t.initTexture(s)}finally{delete s.isFramebufferTexture,s.generateMipmaps=l,o.dataReady=c}}async function r(s,o){let l=s.userData.slices;if(l){s.userData.slices=null;let y=new be,M=s.image.width;i(s),await o();for(let _ of l){let b=new Uint8Array(_.d.buffer),w=new Si(b,M,_.n,s.format);w.colorSpace=s.colorSpace,y.set(0,_.y),s.generateMipmaps=_===l.at(-1),t.copyTextureToTexture(w,s,null,y),await o(M*_.n)}return}let c=s.image,h=c.width,d=c.height;if(!(typeof ImageBitmap=="function"&&c instanceof ImageBitmap&&h*d>12e5)||t.properties.get(s).__webglInit){let y=t.info.memory.textures;return t.initTexture(s),o(t.info.memory.textures>y?h*d:0)}let p=s.onUpdate,g=new xi(c),v=new kp,f=new be,m=Math.max(64,Math.floor(1e6/h/64)*64);g.flipY=!1,s.onUpdate=null,i(s),await o();for(let y=0;y<d;y+=m){let M=Math.min(d,y+m);v.min.set(0,y),v.max.set(h,M),f.set(0,y),s.generateMipmaps=M===d,t.copyTextureToTexture(g,s,v,f),await o(h*(M-y))}p&&p(s)}let a=(s,o=2e5)=>{if(e)return s;let l=performance.now(),c=0;return async(h=0)=>{c+=h,(performance.now()-l>2||c>o)&&(await s(),l=performance.now(),c=0)}};return{upload:r,pace:a,uploadGently:(s,o)=>r(s,a(o))}}function Io(t,e){let i=kf(t,e);return i.renderOrder=5,i}function kf(t,e){let i=[],r=[],a=[];t.forEach(([s,o,l,c,h,d],u)=>{let p=Math.hypot(l-s,c-o),g=(c-o)/p,v=(l-s)/p;for(let[f,m,y]of[[s,o,h],[l,c,h],[l,c,d],[s,o,d]])i.push(f,y,-m),r.push(g,0,v);u*=4,a.push(u,u+1,u+2,u,u+2,u+3)});let n=new ct;return n.setAttribute("position",new ke(i,3)),n.setAttribute("normal",new ke(r,3)),n.setIndex(a),new $e(n,e)}function Gf(t,e){let i=new Nt;for(let[r,a,n,s,o,l]of t||[]){let c=new $e(new Mi(a-r,l-o,s-n),e);c.position.set((r+a)/2,(o+l)/2,-(n+s)/2),i.add(c)}return i}function Vf(t,e,i){let r=e.material==="bronze";if(!t.lockedDoorways||!r&&e.material!=="walnut")return;let{position:a,normal:n,uv:s}=i.attributes,o=t.scale;for(let[l,c,h,d,u,p,g]of t.lockedDoorways){if(u!==e.level)continue;let v=c-l<d-h,[f,m,y,M]=v?[l,c,h,d]:[h,d,l,c],_=[],b=1/0,w=-1/0;for(let S=0;S<a.count;S++){let I=a.getX(S)/o,L=-a.getZ(S)/o,D=a.getY(S)/o;if(I<l||I>c||L<h||L>d||D<p||D>g)continue;let z=v?L:I;b=Math.min(b,z),w=Math.max(w,z),_.push(S)}let C=.05-.003,x=(b+w)/2;for(let S of _){let I=a.getX(S)/o,L=-a.getZ(S)/o,D=a.getY(S)/o,z=v?L:I,U=(v?I:L)<(f+m)/2,V=r?U?f-.03:m+.03:U?f:m,j=r?z-x+(x<(y+M)/2?y+.16:M-.16):z<x?y+C:M-C;if(I=v?V:j,L=v?j:V,!r){D=D<(g+p)/2?p-.003:g-C;let q=n.getY(S);s.setXY(S,Math.round(1e3*(q?j:D-p)),Math.round(1e3*(q?V:n.getX(S)?L:I)))}a.setXYZ(S,Math.round(I*o),Math.round(D*o),-Math.round(L*o))}}}function Do(t){if(!t.rooms)return null;let e=[];function i([n,s,o,l,,c,h],d,u){if(s-n<l-o){let v=d<(n+s)/2?s+.037:n-.037;e.push([v,o-.04,v,l+.04,c-.04,h+.04])}else{let v=u<(o+l)/2?l+.037:o-.037;e.push([n-.04,v,s+.04,v,c-.04,h+.04])}}if(t.levels){let{gallery:n,hall:s}=t.rooms;for(let d of t.lockedDoorways??[])i(d,...(d[4]===n.level?n:s).position);let[[o,l,,c]]=n.bounds,{height:h}=t.levels[n.level-1];e.push([o,c+.093,l,c+.093,h-.01,h+3.61])}else{let n=t.rooms.hallway;for(let s of t.walls){let[o,l,c,h]=s;if(Math.abs(Math.min(l-o,h-c)-.1)>1e-5)continue;let d=(o+l)/2,u=(c+h)/2;n.bounds.some(([p,g,v,f])=>Math.abs(Math.min(d-p,g-d,u-v,f-u))<1e-5)&&i(s,...n.position)}}let r=new yi({color:1051915,side:gt}),a=kf(e,r);return a.name="door-backs",a.visible=!1,a}var yr=[{id:"oak",name:"Дуб и глина",swatches:["#b07a4c","#a14a2c","#e6d9c6"],colors:{"oak-floor":"#ba9068",oak:"#bd9364",walnut:"#744a2c",plaster:"#f0ebe2",boucle:"#ece5d8",olive:"#676a55",terracotta:"#94603f",linen:"#ebe4d7",curtain:"#e6ddcf",stone:"#e2d6c3",marble:"#f4f1ec",rug:"#e0d6c5",tile:"#a3b0a3",clay:"#94664d",pot:"#c0ad94",deck:"#a88f74"}},{id:"milk",name:"Молоко и лён",swatches:["#dcc6a4","#8fa0a6","#f3eee4"],colors:{"oak-floor":"#dcc3a0",oak:"#dcc09a",walnut:"#cdb18b",plaster:"#f0ebe2",boucle:"#eee8dc",olive:"#93a3a8",terracotta:"#8aa0a8",linen:"#efe9df",curtain:"#ebe4d8",stone:"#ece6db",marble:"#f7f5f1",rug:"#e4dccd",tile:"#d9dcd6",clay:"#c9b8a4",pot:"#e0d6c7",deck:"#c0ad93"}},{id:"night",name:"Орех и графит",swatches:["#5a3a28","#2f3b3f","#a79a8a"],colors:{"oak-floor":"#75543f",oak:"#6f4e3a",walnut:"#3b302b",plaster:"#a9a094",boucle:"#a79c8c",olive:"#33454a",terracotta:"#93683a",linen:"#c3b8a7",curtain:"#8f8779",stone:"#a39c94",marble:"#6f6a68",rug:"#7f7a72",tile:"#57666a",clay:"#6b4a3b",pot:"#7f766b",deck:"#6d5a4a"}}];var BM={penthouse:[{materials:/^(shell|ceiling|living)/,position:[-.45,6.85],sill:.45,isTurned:0,halfWidth:1.2,height:.66,halfDepth:.3,flameHalfLength:1.07,flameHalfDepth:.036,flameHeight:.38,lightPower:3.4},{materials:/^terrace-upper/,position:[15.67,7.798],sill:3.976,isTurned:0,halfWidth:0,height:0,halfDepth:0,flameHalfLength:0,flameHalfDepth:.15,flameHeight:.46,lightPower:1.1,zone:"fire-terrace"}]},ar=null,Wf=()=>{if(ar)return ar;let t=32,e=new Uint8Array(t*t*t*4),i=20261226;for(let r=0;r<e.length;r++){i=i+1831565813|0;let a=Math.imul(i^i>>>15,1|i);a=a+Math.imul(a^a>>>7,61|a)^a,e[r]=(a^a>>>14)>>>24}return ar=new Jn(e,t,t,t),ar.format=ci,ar.minFilter=ar.magFilter=Lt,ar.wrapS=ar.wrapT=ar.wrapR=Ii,ar.needsUpdate=!0,ar},zM=`
  uniform vec3 uHomePosition,uFireCenter,uFireColor;
  uniform vec4 uFireSize,uFlicker;
  uniform float uFireTurned;
  vec3 fireLight(vec3 wp,vec3 wn){
    vec3 q=wp-uHomePosition-uFireCenter;
    if(uFireTurned>.5){
      q=vec3(-q.z,q.y,q.x);
      wn=vec3(-wn.z,wn.y,wn.x);
    }
    float x=clamp(q.x-uFlicker.y,-uFireSize.w,uFireSize.w);
    vec3 d=vec3(x+uFlicker.y,.135,0.)-q;
    float r=dot(d,d);
    float vis=uFireSize.z>0.?mix(.13,smoothstep(.01,.17,q.y+.135*(abs(q.z)/uFireSize.z-1.)),step(uFireSize.z+.002,abs(q.z))):1.;
    float att=vis*(1.-smoothstep(2.,11.,r))/(.074+r);
    return uFireColor*uFlicker.x*att*max(.015,dot(d,wn)+.035);
  }
`,zh=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,HM=`
  uniform sampler2D uFlowMap;
  uniform float uTime,uAmplitude,uCompress;
  uniform vec4 uFlameSize;
  varying vec3 vLocalPosition;
  flat varying vec3 vCameraPoint;
  vec4 smoothNoise(vec2 p){
    vec2 f=fract(p);
    return texture2D(uFlowMap,(floor(p)+f*f*(3.-2.*f)+.5)/128.);
  }
  void main(){
    vec3 d=normalize(vLocalPosition-vCameraPoint);
    vec2 axis=vec2(0.,1.);
  #ifdef IS_BOWL
    axis=normalize(vCameraPoint.xz+vec2(.0001));
  #endif
    float slope=dot(d.xz,axis);
    float inv=1./(slope<0.?min(slope,-.001):max(slope,.001));
    vec3 c=vec3(0.);
    for(int i=0;i<SLICES;i++){
      float f=(float(i)+.5)/float(SLICES)-.5;
      float t=(f*uFlameSize.y*1.65-dot(vCameraPoint.xz,axis))*inv;
      vec3 p=vCameraPoint+d*t;
      float h=p.y,y=h/uFlameSize.z;
      if(h<0.||h>FLAME_BOX.y||t<0.||abs(p.x)>FLAME_BOX.x)continue;
      float x=dot(p.xz,vec2(axis.y,-axis.x));
      float rise=sqrt(h+.004)*4.3-uTime*2.7;
      vec4 wind=smoothNoise(vec2(x*6.2+uTime*.16,rise*.82+f*1.25))-.5;
      vec4 curl=smoothNoise(vec2(x*40.+wind.x*1.3,rise*2.8+f*5.))-.5;
      h+=.024*curl.w;
      float q=x+(.165*wind.x+.044*curl.x)*min(1.,y*1.95);
      vec4 m=smoothNoise(vec2(q*15.3+f*.76+uTime*.064,41.+uTime*.68-h*1.7));
      float edge=1.-smoothstep(uFlameSize.x+uFlameSize.y*.05,uFlameSize.x+uFlameSize.y*1.15,abs(q));
  #ifdef IS_BOWL
      edge=1.-smoothstep(.028,.17,length(p.xz)+.035*y);
  #endif
      float jet=.64*m.x+.36*(1.-abs(m.y*2.-1.));
      float top=(.045+1.18*jet*jet)*uAmplitude;
      float ratio=y/max(.03,top);
      float k=1.-ratio+(.56*wind.y+.91*curl.z)*min(1.,ratio);
      float film=smoothstep(-.20,.26,k)*(1.-.84*smoothstep(.14,.60,k));
      float gain=edge*(1.-smoothstep(FLAME_BOX.y*.74,FLAME_BOX.y,h))*(.11+smoothstep(.28,.81,jet+curl.w*.36));
      vec3 flame=mix(vec3(1.,.077,.004),vec3(1.,.305,.047),smoothstep(.02,.61,k+curl.y*.43));
      c+=gain*(flame*film*smoothstep(.003,.073,h+.033*curl.x)*FLAME_GAIN+        vec3(.043,.17,.48)*smoothstep(.39,.8,m.w+.54*curl.w)*smoothstep(.0,.012,h)*(1.-smoothstep(.0,.054,h+.04*curl.x)));
    }
    c*=3./float(SLICES);
    gl_FragColor=vec4(c,1.);
    ${zh}
    gl_FragColor.a=max(gl_FragColor.r,max(gl_FragColor.g,gl_FragColor.b));
  }
`,ta;function kM(){return ta||(ta=new Si(Wf().image.data.subarray(0,16384*4),128,128),ta.minFilter=ta.magFilter=Lt,ta.wrapS=ta.wrapT=Ii,ta.needsUpdate=!0),ta}var GM=`
  varying vec3 vLocalPosition;
  flat varying vec3 vCameraPoint;
  void main(){
    vLocalPosition=position;
    vCameraPoint=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,VM=`
  precision highp sampler3D;
  uniform sampler3D uNoiseMap;
  uniform float uCompress,uTime;
  uniform vec4 uFlameSize,uFlicker;
  varying vec3 vLocalPosition;
  varying vec3 vShade;
  flat varying vec3 vCameraPoint;
  void main(){
    vec3 n=normalize(cross(dFdx(vLocalPosition),dFdy(vLocalPosition))),v=normalize(vCameraPoint-vLocalPosition);
    if(dot(n,v)<0.)n=-n;
    vec4 bb=textureLod(uNoiseMap,vLocalPosition*1.3+n*.21+vShade.x,0.);
    n=normalize(n+(bb.xyz-.5)*.36);
    float x=clamp(vLocalPosition.x,-uFlameSize.x,uFlameSize.x);
    vec3 l=vec3(x,.07,0.)-vLocalPosition;
    float l2=dot(l,l)+.011,near=exp(-dot(vec2(vLocalPosition.x-x,vLocalPosition.z),vec2(vLocalPosition.x-x,vLocalPosition.z))/(uFlameSize.w*uFlameSize.w));
    vec3 r=reflect(-v,n);
    vec3 hit=cross(vec3(x,.09,0.)-vLocalPosition,r);
    float sp=exp(-dot(hit,hit)*9./l2)*step(0.,dot(r,l));
    float wav=.75+.25*sin(vLocalPosition.x*9.+uTime*1.7+sin(vLocalPosition.x*23.-uTime*2.3));
    vec3 alb=mix(vec3(.018,.016,.015),vec3(.22,.20,.18),vShade.x*vShade.x*vShade.x);
    alb*=.55+.9*bb.w;
    float nl=dot(n,l)/sqrt(l2),thin=max(-nl,0.)*.55*bb.y+.05;
    vec3 c=(alb*vec3(1.,.47,.15)*max(nl,0.)+vec3(.19,.055,.012)*thin)*.055/l2*uFlicker.x*(1.-.8*exp(-dot(vec2(vLocalPosition.x-x,vLocalPosition.z),vec2(vLocalPosition.x-x,vLocalPosition.z))*(uFlameSize.x>0.?510.:95.)));
    c+=vec3(1.,.50,.17)*sp*(.055+.945*pow(1.-clamp(dot(n,v),0.,1.),4.))*1.65*uFlicker.x/(1.+l2*9.);
    c+=vec3(1.,.23,.035)*near*(1.-smoothstep(-.1,.7,vShade.y))*wav*(vShade.z>.5?.45:.31)*uFlicker.x;
    gl_FragColor=vec4(c,1.);
    ${zh}
  }
`,WM=`
  attribute vec3 aShade;
  varying vec3 vLocalPosition,vShade;
  flat varying vec3 vCameraPoint;
  void main(){
    vLocalPosition=position;
    vShade=aShade;
    vCameraPoint=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,XM=`
  attribute vec2 aSeed;
  uniform float uTime,uPointScale;
  uniform vec4 uFlameSize;
  varying float vAlpha;
  float h(float p){
    return fract(sin(p*127.1+aSeed.y*311.7)*43758.5453);
  }
  void main(){
    float P=5.+6.*aSeed.x,g=uTime/P+aSeed.y,i=floor(g),a=fract(g)*P/(.55+.5*h(i+.3));
    vec3 p=vec3(0.);
    vAlpha=0.;
    gl_PointSize=1.;
    if(a<1.){
      float y=a*(1.5-.5*a);
      p=vec3((h(i)*2.-1.)*(uFlameSize.x+uFlameSize.y)+.05*sin(a*7.+h(i)*9.)*a+(h(i+.7)-.5)*.10*a,.05+y*(uFlameSize.z*(.9+.5*h(i+.5))),(h(i+.9)-.5)*uFlameSize.y+.02*sin(a*9.+aSeed.y*40.)*a);
      vAlpha=(1.-a)*(1.-a)*smoothstep(0.,.12,a);
    }
    vec4 e=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*e;
    float s=.0042*uPointScale/max(-e.z,.2);
    gl_PointSize=max(s,1.6);
    vAlpha*=min(1.,s*s/2.56);
    if(vAlpha<=0.)gl_Position=vec4(2.,2.,2.,1.);
  }
`,jM=`
  uniform float uCompress;
  varying float vAlpha;
  void main(){
    vec2 q=gl_PointCoord*2.-1.;
    float r=1.-dot(q,q);
    if(r<0.)discard;
    gl_FragColor=vec4(vec3(9.,3.4,.7)*vAlpha*r,1.);
    ${zh} gl_FragColor.a=max(gl_FragColor.r,max(gl_FragColor.g,gl_FragColor.b));
  }
`;function qM(t,e,i){let r=[],a=[],n=[],s=new mh(1,0),o=s.getAttribute("position"),l=[],c=[];for(let f=0;f<o.count;f++){let m=[o.getX(f),o.getY(f),o.getZ(f)],y=l.findIndex(M=>Math.abs(M[0]-m[0])+Math.abs(M[1]-m[1])+Math.abs(M[2]-m[2])<1e-4);y<0&&(y=l.length,l.push(m)),c.push(y)}s.dispose();let h=new Ei,d=new F,u=(f,m,y)=>{let M=r.length/3,_=e();h.set(e()*6,e()*6,e()*6);let b=t.halfWidth?.02*Math.exp(-m*m/.0055):.045*Math.exp(-(f*f+m*m)/.03),w=.75+e()*.6,C=.55+e()*.35;for(let x of l){let S=y*(.78+e()*.44);d.set(x[0]*w,x[1],x[2]).multiplyScalar(S).applyEuler(h),d.y*=C;let I=b+y*.28+d.y;r.push(f+d.x,Math.max(I,.001),m+d.z),a.push(_,d.y/y*.5+.5,0)}for(let x of c)n.push(M+x)},p=i?.052:.04,g=t.halfWidth?0:.35;if(t.halfWidth)for(let f=-t.halfWidth+.02;f<t.halfWidth-.015;f+=p)for(let m=-t.halfDepth+.03;m<t.halfDepth-.022;m+=p)u(f+(e()-.5)*p*.9,m+(e()-.5)*p*.9,p*(.55+e()*e()*.55));else for(let f=-g;f<g;f+=p)for(let m=-g;m<g;m+=p){let y=f+(e()-.5)*p*.9,M=m+(e()-.5)*p*.9;y*y+M*M<g*g&&u(y,M,p*(.55+e()*e()*.6))}if(t.halfWidth){let f=r.length/3,m=t.halfWidth-.086,y=.085,M=.0145;for(let[_,b]of[[-m,-y],[m,-y],[m,y],[-m,y]])r.push(_,M,b),a.push(0,0,1);for(let[_,b]of[[-m,-y],[m,-y],[m,y],[-m,y]])r.push(_,0,b),a.push(0,0,1);n.push(f,f+2,f+1,f,f+3,f+2);for(let _=0;_<4;_++){let b=(_+1)%4;n.push(f+_,f+b,f+4+b,f+_,f+4+b,f+4+_)}}let v=new ct;return v.setAttribute("position",new ke(r,3)),v.setAttribute("aShade",new ke(a,3)),v.setIndex(n),v}function Xf({renderer:t,layoutId:e,root:i,holder:r,materials:a,isPhone:n}){let s=BM[e];if(!s?.length)return null;let o=matchMedia("(prefers-reduced-motion:reduce)").matches;i.children.forEach(y=>{y.userData.part==="raw:fire"&&(y.visible=!1)});let l=0,c={value:900},h=[],d=[],u=new er,p=new Je,g=new _i,v={transparent:!0,depthWrite:!1,blending:th,blendSrc:ih,blendDst:co,blendEquation:Xr};s.forEach((y,M)=>{let _=M*77+5,b=()=>(_=_*16807%2147483647,_/2147483647),w=!y.halfWidth,C={value:37+M*4.7},x={value:new xt(y.flameHalfLength,y.flameHalfDepth,y.flameHeight,w?.17:.085)},S={value:new xt(1,0,0,0)},I={value:1},L={uCompress:Ai,uTime:C,uFlameSize:x,uFlicker:S},D=new Nt;D.position.set(y.position[0],y.sill,-y.position[1]),y.isTurned&&(D.rotation.y=Math.PI/2),r.add(D);let z=[w?.24:y.halfWidth-.024,w?.5:Math.min(y.height-.03,y.flameHeight*1.38),w?.24:.075],N=new Mi(z[0]*2,z[1],z[2]*2);N.translate(0,z[1]/2,0);let U={SLICES:n?2:3,FLAME_BOX:`vec3(${z.map(te=>te.toFixed(3))})`,FLAME_GAIN:w?"(1.65)":"(2.1)",...w?{IS_BOWL:1}:{}},V=new $e(N,new nt({uniforms:{...L,uFlowMap:{value:kM()},uAmplitude:I},vertexShader:GM,fragmentShader:HM,defines:U,...v}));V.position.y=w?.045:.023,V.renderOrder=2;let j=new $e(qM(y,b,n),new nt({uniforms:{...L,uNoiseMap:{value:Wf()}},vertexShader:WM,fragmentShader:VM})),q=n?3:6,k=new ct,H=new Float32Array(q*2);for(let te=0;te<q*2;te++)H[te]=b();k.setAttribute("position",new ke(new Float32Array(q*3),3)),k.setAttribute("aSeed",new _t(H,2));let W=new rp(k,new nt({uniforms:{...L,uPointScale:c},vertexShader:XM,fragmentShader:jM,...v}));W.frustumCulled=!1,W.renderOrder=3;for(let te of[j,V,W])te.userData.part="fire",D.add(te),te.geometry.addEventListener("dispose",()=>hi(t,te.material));let Z={uHomePosition:{value:r.position},uFireCenter:{value:new F(y.position[0],y.sill,-y.position[1])},uFireSize:{value:new xt(y.halfWidth,y.height,y.halfDepth,w?.06:y.flameHalfLength)},uFlicker:S,uFireColor:{value:new tt(1,.4,.115).multiplyScalar(y.lightPower*(w?3:1))},uFireTurned:{value:y.isTurned}};for(let te in a){let re=a[te];if(!y.materials.test(te)||!/oak-floor|marble|rug|boucle|terracotta|linen|olive|walnut|deck|dark|stone/.test(te))continue;let G=re.onBeforeCompile,ae=re.customProgramCacheKey;re.customProgramCacheKey=()=>ae()+",fire",re.onBeforeCompile=se=>{G(se),Object.assign(se.uniforms,Z),se.fragmentShader=zM+se.fragmentShader.replace("irradiance += lightMapIrradiance;","irradiance += lightMapIrradiance+fireLight(cameraPosition-vViewPosition*mat3(viewMatrix),inverseTransformDirection(normal,viewMatrix));")}}y.zone&&(D.visible=!1),h.push({place:y,flicker:S.value,amplitude:I,time:C,group:D,flame:V});let ee=y.isTurned?[z[2],z[0]]:[z[0],z[2]];d.push(new _i(new F(y.position[0]-ee[0],y.sill,-y.position[1]-ee[1]),new F(y.position[0]+ee[0],y.sill+z[1],-y.position[1]+ee[1])))});function f(y,M){y.time.value=M;let _=.45*Math.sin(M*1.31)+.3*Math.sin(M*2.17+1.3)+.25*Math.sin(M*3.73+.6*Math.sin(M*.71));y.flicker.x=1+.13*_,y.flicker.y=y.place.flameHalfLength*(.045*Math.sin(M*.83)+.03*Math.sin(M*1.9+2)),y.amplitude.value=1+.1*_}for(let y of h)f(y,y.time.value);function m(y,M){y.updateMatrixWorld(),u.setFromProjectionMatrix(p.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse));let _=y.position.x-r.position.x,b=r.position.z-y.position.z,w=!1;for(let[C,x]of h.entries()){if(x.place.zone&&!x.enabled){x.active=!1;continue}let{position:S,isTurned:I,halfWidth:L,halfDepth:D}=x.place,z=I?Math.sign(_-S[0])*(D+.02):0,N=I?0:Math.sign(b-S[1])*(D+.02),U=V=>{if(!M)return!0;let j=S[0]+z+(I?0:V),q=S[1]+N+(I?V:0);if(e==="penthouse")return M([_,b,y.position.y-r.position.y],[j,q,x.place.sill+.23]);if(b<-.12&&q<-.12)return!0;if(b*q<0){let k=_+(j-_)*b/(b-q);return b>0?M([_,b],[k,.05]):M([k,.05],[j,q])}return M([_,b],[j,q])};x.active=u.intersectsBox(g.copy(d[C]).translate(r.position))&&(U(0)||U(-L*.88)||U(L*.88)),w||=x.active}return w}return{places:s,fires:h,get inView(){return h.some(y=>y.active)},step(y,M,_){if(!(!r.visible||!m(M,_)))for(let b of h)b.active&&f(b,b.time.value+Math.min(y,.1)*(o?.018:1))},prepareDraw(y,M,_){if(r.visible){m(M,_),c.value=y.domElement.height;for(let b of h)b.group.visible=b.active}},needsDraw(y,M,_){return y-l<(o?250:32)?!1:(l=y,m(M,_))},get time(){return h[0].time.value},set time(y){h.forEach((M,_)=>f(M,y+_*4.7))}}}var qf={"oak-floor":["floor",2,.27,.5],oak:["wood",.95,.42,.35],walnut:["walnut",.95,.34,.3],plaster:["plaster",1.8,.88,.35],ceiling:["plaster",1.8,.95,.2],clay:["plaster",.7,.72,.6],pot:["plaster",.7,.8,.6],boucle:["boucle",.34,1,.9],olive:["boucle",.3,1,.9],terracotta:["linen",.26,.9,.7],linen:["linen",.26,.92,.6],curtain:["linen",.34,.95,.4],stone:["stone",1.2,.24,.2],marble:["marble",1.9,.12,0],rug:["rug",.62,1,.9],tile:["tile",1,.12,.7],deck:["floor",2,.6,.6],art:["art",1,.9,0]},YM={dark:["#191817",.36,.35],bronze:["#d3b88e",.3,1],white:["#efece6",.1,0],bark:["#4a3626",.9,0],soil:["#241c15",1,0],book1:["#d2c8b6",.7,0],book2:["#7d4a38",.7,0],book3:["#4b5a57",.7,0],onyx:["#171414",.14,0],water:["#1c5560",.06,0],screen:["#20222c",.2,0]},jf=lt.envmap_physical_pars_fragment.replace("vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );",`{vec3 wp=cameraPosition-vViewPosition*mat3(viewMatrix),q=max((uRoomMax-wp)/reflectVec,(uRoomMin-wp)/reflectVec);reflectVec=normalize(wp+reflectVec*max(min(q.x,min(q.y,q.z)),0.)-uRoomCenter);}
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );`),Fi={uFloorMap:{value:null},uFloorMatrix:{value:new Je},uFloorStrength:{value:0}};async function Yf(t,e,i,r){let a={},n=e?4:8,s=new Set(i.parts.map(l=>qf[l.material]?.[0]).filter(Boolean));async function o(l,c){let h=t+(e&&i.zones?"apartments/penthouse/phone-textures/":"textures/")+l+".webp";a[l]=await r.loadSharedTexture(h,c,n)}return await Promise.all([...s].flatMap(l=>[o(l,!0),l==="art"||l==="marble"||e&&/rug|linen|boucle/.test(l)?null:o(l+"-normal",!1)])),a}function Zf({details:t,textures:e,lightmaps:i,roomBounds:r,deckUniforms:a,isPhone:n}){let s=t.scale,o=v=>t.reflectionRoomOf[v],l={},c={};function h(v,f){let m=v+f;if(l[m])return l[m];let y=i[v],M=qf[f],_=YM[f],b;if(M){let S=I=>{if(!I)return null;let L=I.clone();return L.repeat.setScalar(1/(1e3*M[1])),L.needsUpdate=!0,L};b=new gr({color:"#fff",roughness:M[2],map:S(e[M[0]]),normalMap:M[3]?S(e[M[0]+"-normal"]):null}),M[3]&&b.normalScale.setScalar(M[3])}else _&&(b=new gr({color:_[0],roughness:_[1],metalness:_[2]}));(f==="curtain"||f==="art")&&(b.side=gt),b.lightMap=y,b.lightMapIntensity=t.lightRange[v]*Math.PI;let w=_&&_[2]>=1,C=f==="oak-floor"&&!n,x=f==="deck"&&!t.levels;return b.customProgramCacheKey=()=>[C,x,w,!!b.normalMap].join(),b.onBeforeCompile=S=>{S.uniforms.uCompress=Ai,x&&(Object.assign(S.uniforms,a),S.vertexShader=`varying vec2 vDeckPoint;
`+S.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vDeckPoint=position.xz/`+s+".;")),Object.assign(S.uniforms,r[o(v,f)]),C&&(Object.assign(S.uniforms,Fi),S.vertexShader=`varying vec4 vFloorPoint;uniform mat4 uFloorMatrix;
`+S.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vFloorPoint=uFloorMatrix*modelMatrix*vec4(transformed,1.);`)),S.fragmentShader=`uniform vec3 uRoomCenter,uRoomMin,uRoomMax;
`+(x?`varying vec2 vDeckPoint;uniform float uDeckFloor;
`:"")+(C?`varying vec4 vFloorPoint;uniform sampler2D uFloorMap;uniform float uFloorStrength;
`:"")+S.fragmentShader.replace("#include <envmap_physical_pars_fragment>",jf).replace("#include <map_fragment>",x?`
                #include <map_fragment>
                {
                  float t=(vDeckPoint.x+10.)/90.84956*6.2831853,wd=2.5+2.9*pow(.5+.5*sin(2.*t+uDeckFloor*.235+.4),1.25)+1.1*(.5+.5*sin(3.*t-uDeckFloor*.16+1.2));
                  if(vDeckPoint.y>wd-.09)discard;
                  diffuseColor.rgb*=mix(1.,.45,smoothstep(wd-.21,wd-.19,vDeckPoint.y));
                }
              `:"#include <map_fragment>").replace("#include <lights_fragment_maps>",lt.lights_fragment_maps.replace(/iblIrradiance \+= getIBLIrradiance\([^;]*;/,"").replace("irradiance += lightMapIrradiance;",`
                  ${b.normalMap?"lightMapIrradiance*=clamp(1.+.55*(mapN.x+mapN.y),.4,1.6);":""}lightMapIrradiance*=vec3(.99,1.,1.05);
                  irradiance += lightMapIrradiance;
                `)+`
                #ifdef USE_LIGHTMAP
                ${w?"":"radiance*=clamp(dot(lightMapTexel.rgb,vec3(3.2)),.25,1.);"}
                ${C?"if(uFloorStrength>0.){vec2 ru=vFloorPoint.xy/vFloorPoint.w+(mapN.xy)*vec2(.012,.03);vec3 rc=vec3(0.);for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){float wg=(3.-abs(float(i)))*(3.-abs(float(j)));rc+=wg*min(textureLod(uFloorMap,ru+vec2(float(i)*.0030,float(j)*.0062),2.2).rgb,vec3(3.));}radiance=mix(radiance,rc/81.*1.25,uFloorStrength);}":""}
                #endif
              `)},b.userData.name=f,b.userData.group=v,b.userData.room=o(v,f),(c[f]=c[f]||[]).push(b),l[m]=b}let d={lamp:new yi({color:new tt(1.75,1.42,1.05)}),led:new yi({color:new tt(3.4,2.4,1.5)}),spot:new yi({color:new tt(7,5.2,3.4)}),fire:new yi({color:new tt(3.4,1.15,.22)})},u=new gr({color:"#e8ebea",metalness:1,roughness:0});u.customProgramCacheKey=()=>"mirror",u.onBeforeCompile=v=>{v.uniforms.uCompress=Ai,Object.assign(v.uniforms,r.bathroom),v.fragmentShader=`uniform vec3 uRoomCenter,uRoomMin,uRoomMax;
`+v.fragmentShader.replace("#include <envmap_physical_pars_fragment>",jf)};let p=new gr({color:"#9fb0b0",roughness:.03,transparent:!0,opacity:.16,depthWrite:!1}),g=new yi({vertexColors:!0,side:gt});return g.customProgramCacheKey=()=>"leaf",g.onBeforeCompile=v=>{v.uniforms.uCompress=Ai,v.vertexShader=`varying float vViewDepth;
`+v.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vViewDepth=-mvPosition.z;`),v.fragmentShader=`varying float vViewDepth;
`+v.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
if(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>smoothstep(.35,.95,vViewDepth))discard;`)},{materials:l,materialsByName:c,getMaterial:h,lampMaterials:d,mirror:u,glass:p,leafMaterial:g}}var $f={living:["dining","study","terrace"],hall:["dining","study","toilet"],dining:["dining","back-kitchen","terrace"],kitchen:["dining","back-kitchen"],terrace:["terrace","dining"],"back-kitchen":["back-kitchen","dining"],"coat-room":["back-kitchen","dining"],study:["study","guest","toilet"],guest:["guest","guest-bathroom","toilet"],"guest-bathroom":["guest-bathroom","guest"],toilet:["toilet","study","guest"],"guest-lobby":["guest","guest-bathroom","toilet"],lobby:["study","guest","toilet"],gallery:["master","bedroom-2","cinema"],"master-lobby":["master","dressing"],master:["master","dressing","master-bathroom","fire-terrace"],dressing:["dressing","master","master-bathroom","gym"],"master-bathroom":["master-bathroom","master","dressing"],gym:["gym","sauna","dressing"],"gym-lobby":["gym","sauna","dressing"],sauna:["sauna","gym"],"gym-shower":["gym","sauna"],"bedroom-2":["bedroom-2","bedroom-3","fire-terrace"],"bedroom-3":["bedroom-3","bedroom-2","fire-terrace"],"bathroom-2":["bedroom-2"],"bathroom-3":["bedroom-3"],"lobby-2":["bedroom-2","cinema"],"lobby-3":["bedroom-3","cinema"],"upper-corridor":["bedroom-2","bedroom-3","cinema","fire-terrace"],cinema:["cinema","fire-terrace"],laundry:["cinema","fire-terrace"],"fire-terrace":["fire-terrace","cinema","bedroom-3"],"master-terrace":["fire-terrace","master"]},ZM=new Set(["living","hall","dining","kitchen","terrace","study","lobby","gallery"]);function Kf({details:t,folder:e,isPhone:i,options:r,files:a,interior:n,stage:s,upload:o}){let l=new Set,c=t.zones,h=r.signal,d=n.textures,u=new Map,p=new Map,g=new Map,v=new Map;function f(q,k){for(let H of Object.values(n.materials))H.userData.group===q&&(H.uniforms.uLightmap.value=k)}function m(q,k){for(let H of Object.values(n.materials))H.uniforms.uColorMap.value===q&&(H.uniforms.uColorMap.value=k)}function y(q){for(let[k,H]of p)q.has(k)||(f(k,u.get(k)),H.dispose(),p.delete(k));for(let[k,H]of v)q.has(k)||(m(H,d[g.get(k).name]),H.dispose(),v.delete(k))}async function M(q,k,H,W=!1){let Z=await(W?a.loadLightmap:a.loadPicture)(q,r);return Z.colorSpace=k?jt:ai,Z.wrapS=Z.wrapT=H?Li:Ii,Z.anisotropy=W||i?4:8,Z.generateMipmaps=!0,Z}let _=i,b="living",w=null,C=!1,x=!1,S=0,I=()=>!x&&!h?.aborted,L=q=>e+"rooms/"+q+"/";async function D(q,k,H){let W=un(k,h),Z=L(q),ee=await a.loadRoom(Z,r),te=new Map;for(let _e of Object.values(ee.materials))for(let[Ae,de]of[["map",1],["normalMap",0],["roughnessMap",0]]){let Ne=_e[Ae];if(Ne&&!d[Ne]&&!te.has(Ne)){let ue=n.loadRoomMaterial?.(Ne);if(ue){te.set(Ne,ue);continue}if(Ae!=="map")throw Error("Нет общей текстуры "+Ne);g.set(q,{name:Ne,clamp:_e.clamp}),te.set(Ne,M(Z+Ne+"-half.webp",de,_e.clamp))}}let[re,G,...ae]=await Promise.all([a.loadPackedGeometry(Z,ee.geometryBytes,r),M(Z+"light-"+q+"-quarter.webp",!0,!0,!0),...te.values()]),se=new Nt;try{await W();let _e=0;for(let Ae of te.keys()){let de=ae[_e++];await o(de,W),d[Ae]=de}await o(G,W),await n.addRoom(q,ee,G,re,se),await W(),await s(se,W,H),await W()}catch(_e){se.traverse(de=>de.geometry?.dispose()),n.discardRoomLight(q,G),G.dispose();let Ae=0;for(let de of te.keys()){let Ne=ae[Ae++];d[de]!==Ne&&Ne.dispose()}throw _e}u.set(q,G),n.group.add(se),se.updateWorldMatrix(!0,!0),l.add(q),j.redraw?.(),await W()}async function z(q,k,H){let W=Object.keys(c).filter(Z=>t.rooms[c[Z]].level===q&&!l.has(Z));for(;W.length&&I();){let Z=$f[b]||[],ee=W.findIndex(G=>c[G]===b),te=W.findIndex(G=>Z.includes(G)),[re]=W.splice(ee>=0?ee:te>=0?te:0,1);await V(c[re],k,H)}}function N(){if(!C||w||!I())return w;let q=S;return w=(async()=>{let k=new Set(($f[b]||[]).filter(ee=>l.has(ee))),H=ZM.has(b),W=()=>C&&q===S&&I()&&C.isNeeded();y(k),H||n.soften();let Z=[];for(let ee of k){p.has(ee)||Z.push({load:()=>M(L(ee)+"light-"+ee+(_?"-half":"")+".webp",!0,!0,!0),use(re){p.set(ee,re),f(ee,re),j.redraw?.()}});let te=g.get(ee);te&&!_&&!v.has(ee)&&Z.push({load:()=>M(L(ee)+te.name+".webp",!0,te.clamp),use(re){v.set(ee,re),m(d[te.name],re)}})}Z.length&&W()&&await So(Z,{upload:o,nextFrame:C.nextFrame,isNeeded:W,signal:h}),(i||H&&!_)&&W()&&await n.sharpen(o,C.nextFrame,W,void 0,j.redraw)})().catch(k=>{I()}).finally(()=>{w=null,q!==S&&N()}),w}let U=new Map;function V(q,k,H){let W=Object.keys(c).find(Z=>c[Z]===q);if(!W||l.has(W))return Promise.resolve();if(!U.has(W)){let Z=D(W,k,H).finally(()=>U.delete(W));U.set(W,Z)}return U.get(W)}let j={loadLevel:z,readyGroups:l,loadEntrance:V,limitSharpness(q){_=i||q},setFocus(q){return b!==q&&(b=q,S++,N()),w},get isBusy(){return!!w},async sharpen(q,k){for(C={nextFrame:q,isNeeded:k},await N();w&&I()&&C;)await w},get sharpCount(){return p.size},soften(){C=!1,S++,y(new Set),n.soften()},dispose(){return x=!0,this.soften(),Promise.allSettled([...U.values(),w])}};return j}var $M=/^interior:(master|bedroom-2|bedroom-3|dressing|master-bathroom|fire-terrace|gym|sauna|cinema|guest|guest-bathroom|toilet|study|back-kitchen):/;async function Jf({renderer:t,baseUrl:e,folder:i,layoutId:r,isPhone:a,details:n,options:s,files:o,interiorPromise:l,nextStep:c,drawBeforeShow:h}){let d=n.scale,u=Q=>n.levels[(Q[7]||1)-1].height,p=n.groups.filter(Q=>n.levelOf[Q]!==2),g={},v=async(Q,me,ge)=>{let Ue=await o.loadLightmap(`${i}light-${Q}${me}.webp`,ge);return Ue.colorSpace=jt,Ue.channel=1,Ue.anisotropy=4,Ue.generateMipmaps=!0,Ue.onUpdate=()=>{Ue.onUpdate=null,Ue.image.close&&Ue.image.close()},Ue},f=Q=>o.readReflection(i+"reflections/"+Q+".webp",s),m=a?f("living"):null;m?.catch(()=>{});let[y,M]=await Promise.all([o.loadPackedGeometry(i,n.geometryBytes,s),Yf(e,a,n,o),...p.map(async Q=>{g[Q]=await v(Q,"-half",s)})]),_={};for(let Q in n.reflectionRooms)_[Q]={uRoomCenter:{value:new F},uRoomMin:{value:new F},uRoomMax:{value:new F}};let b={uDeckFloor:{value:24}},w=new Nt,C=new Nt,{materials:x,materialsByName:S,getMaterial:I,lampMaterials:L,mirror:D,glass:z,leafMaterial:N}=Zf({details:n,textures:M,lightmaps:g,roomBounds:_,deckUniforms:b,isPhone:a}),U=async(Q,me,ge)=>{for await(let{part:Ue,geometry:Ye,lightUvs:ft}of _o(Q,me,s.signal)){Vf(n,Ue,Ye);let ot;if(Ue.group.startsWith("unlit"))ot=L[Ue.material]||(Ue.material==="mirror"?D:z);else if(Ue.group.endsWith("-leaf")){let Kt=new Float32Array(Ue.vertexCount*3);for(let si=0;si<Ue.vertexCount;si++){let Oi=Math.min(1.6,ft[si*2]/65535*4)*1.9+.05;Kt[si*3]=.105*Oi,Kt[si*3+1]=.15*Oi,Kt[si*3+2]=.055*Oi}Ye.setAttribute("color",new _t(Kt,3)),ot=N}else ot=I(Ue.group,Ue.material);let Wt=new $e(Ye,ot);Wt.userData.part=Ue.group+":"+Ue.material,(Ue.group.startsWith("planter")?C:ge).add(Wt)}};await U(y,n.parts.filter(Q=>Q.level===1),w),w.scale.setScalar(1/d);let V=new fn;V.add(w);let j=Bf(V,n.levels),q=await l;q&&(q.holder=V,V.add(q.group),w.children.forEach(Q=>{Q.userData.part.endsWith(":water")&&(Q.material=q.water,Q.onBeforeRender=(me,ge,Ue)=>{q.setWaterTime(performance.now()/1e3%600),q.updateCamera(Ue)})}));let k=new gr({color:"#0c1013",roughness:.02,metalness:0,transparent:!0,opacity:.1,depthWrite:!1,side:gt});V.add(Io(n.glass,k));let H=new gr({color:"#191817",roughness:.4}),W=Gf(n.closedDoorways,H);V.add(W);let Z=Do(n);Z&&V.add(Z);let ee=n.levels.flatMap(Q=>Ro(Q).map(me=>[me,Q.floor,Q.height])),te=Array.from({length:ee.length},()=>{let Q=new Nt,me=new Nt;return me.scale.setScalar(1/d),me.position.z=-6.2,C.children.forEach(ge=>{let Ue=new $e(ge.geometry,ge.material);Ue.userData.part=ge.userData.part,me.add(Ue)}),Q.add(me),V.add(Q),Q}),re=Object.keys(n.reflectionRooms).filter(Q=>(n.reflectionRooms[Q][7]||1)===1),G=0,ae=Q=>{Q!==G&&ce?.stale(),G=Q;let me=Ct(Q),ge=11;V.position.set(0,me,ge),b.uDeckFloor.value=Q;for(let Ue in _){let Ye=n.reflectionRooms[Ue],ft=_[Ue],ot=me+u(Ye);ft.uRoomCenter.value.set(Ye[0],ot+1.35,ge-Ye[1]),ft.uRoomMin.value.set(Ye[2],ot,ge-Ye[5]),ft.uRoomMax.value.set(Ye[3],ot+Ye[6],ge-Ye[4]+.05)}te.forEach((Ue,Ye)=>{let[ft,ot,Wt]=ee[Ye],[Kt,si,Oi]=xr(ft,ot,.36);Ue.position.set(Kt,Wt,si-ge),Ue.rotation.y=Oi}),V.refreshPlacement()},se={};for(let Q in yr[0].colors)se[Q]=new tt(yr[0].colors[Q]);let _e=()=>{for(let Q in se)(S[Q]||[]).forEach(me=>me.color.copy(se[Q]))};_e();let Ae=0,de=-1,Ne=(Q,me)=>{if(!(de===Q&&me&&Ae<=0)){de=Q,q&&q.finish(Q,me);for(let ge in yr[Q].colors)se[ge].set(yr[Q].colors[ge]);if(q){for(let ge in se)se[ge].set(yr[[0,2,1][Q]].colors[ge]);se.walnut.setRGB(...n.interior.materials.walnut.tint).multiply(new tt(...[[1,1,1],[.42,.44,.47],[3.5,3.9,4.1]][Q]))}me?(_e(),Ae=0,ce?.stale()):Ae=1}},ue=Q=>{let me=q?q.tick(Q):!1;if(Ae<=0)return me;Ae-=Q*.7;let ge=1-Math.exp(-Q*6);for(let Ue in se)(S[Ue]||[]).forEach(Ye=>Ye.color.lerp(se[Ue],ge));return Ae<=0&&(_e(),ce?.stale()),!0},he={},Me={},Ie=Q=>a?128:Q==="bathroom"?512:256,Fe=Q=>{he[Q]=Bh(t,Ie(Q))},Le=[...Object.values(S).flat(),D],A=(Q,me)=>{Q.envMap||(Q.needsUpdate=!0),Q.envMap=me},O=new Set,$=()=>{for(let Q in x){let me=x[Q].userData.room;A(x[Q],he[O.has(me)||me==="bathroom"?me:"living"])}A(D,he.bathroom||he.living),A(z,he.bathroom||he.living),A(k,he.living)};await c(),re.forEach(Q=>Fe(Q)),$();function R(){let Q=new Set(re),me=()=>re.forEach(Ye=>Q.add(Ye)),ge=null;return{renew:Ye=>{if(ge&&ge.floor!==G&&(ge.target.dispose(),ge=null,me()),!ge){let oi=Q.has("living")?"living":Q.values().next().value;if(!oi)return!1;let sr=n.reflectionRooms[oi],Nr=new sn(Ie(oi),tr(t)),Ci=new _h(.1,6e3,Nr);return Q.delete(oi),Ci.position.set(sr[0],V.position.y+u(sr)+1.35,V.position.z-sr[1]),Ci.coordinateSystem=t.coordinateSystem,Ci.updateCoordinateSystem(),Ci.updateMatrixWorld(!0),ge={room:oi,target:Nr,cubeCamera:Ci,face:0,floor:G},t.initRenderTarget(Nr),!0}let{room:ft,target:ot,cubeCamera:Wt}=ge;if(ge.face>5)return Me[ft]=Lo(t,Ie(ft)).fromCubemap(ot.texture,Me[ft]||null),he[ft]=Me[ft].texture,O.add(ft),ot.dispose(),ge=null,$(),!0;let Kt=V.visible,si=Fi.uFloorStrength.value,Oi=Le.map(oi=>oi.envMapIntensity),Yi=t.getRenderTarget();return V.visible=!0,Fi.uFloorStrength.value=0,Le.forEach(oi=>oi.envMapIntensity=.4),t.setRenderTarget(ot,ge.face),t.render(Ye,Wt.children[ge.face++]),t.setRenderTarget(Yi),Le.forEach((oi,sr)=>oi.envMapIntensity=Oi[sr]),V.visible=Kt,Fi.uFloorStrength.value=si,!0},stale:me,dispose(){ge?.target.dispose()},get pending(){return Q.size+(ge?1:0)},get living(){return Q.has("living")||ge?.room==="living"}}}let ce=a?null:R(),xe=!1;async function we(Q,me,ge){if(xe||O.has(Q))return;let Ue=await(ge??f(Q));if(Ue)try{if(await me(),xe)return;Me[Q]=Lo(t,128).fromCubemap(Ue),he[Q]=Me[Q].texture,O.add(Q),$()}finally{Ue.dispose()}}let{upload:T,pace:E,uploadGently:B}=vn(t,a),J=async Q=>{let me=E(Q),ge=new Set,Ue=[...Object.values(g),...Object.values(x).flatMap(Ye=>[Ye.map,Ye.normalMap])];for(let Ye of Ue)Ye&&!ge.has(Ye.source)&&(ge.add(Ye.source),await T(Ye,me));if(q){let Ye=E(Q,5e5);await q.warm(ft=>T(ft,ft.userData.slices?me:Ye),Q)}},oe=async Q=>{await Q(),await J(Q),a&&await we("living",Q,m)},fe=!1;async function Se(Q,me,ge){await ge(Q),await me(),await h([Q],()=>xe)}q&&n.zones&&(q.stream=Kf({details:n,folder:i,isPhone:a,options:s,files:o,interior:q,stage:Se,upload:(Q,me)=>T(Q,()=>me())}));let X=async(Q,me)=>{if(!(fe||!ve)){fe=!0;try{await q.stream.sharpen(Q,me)}finally{fe=!1}}},Re=()=>{q.stream.soften()},Ce=a?null:new bt(4,4,{...tr(t),generateMipmaps:!0,minFilter:Qt}),Pe=new Jr,pe=[];w.children.forEach(Q=>{/oak-floor|rug|:deck/.test(Q.userData.part)&&pe.push(Q)}),q&&pe.push(...q.floorMeshes);function Ve(Q,me){Ce&&(Ce.setSize(Q>>1,me>>1),t.initRenderTarget(Ce),q?.resizeTableReflection(Q,me))}function je(Q,me,ge,Ue,Ye){if(!Ce)return;let ft=V.position.y+et;if(me.updateMatrixWorld(),me.matrixWorld.elements[13]<ft+.05){Fi.uFloorStrength.value=0;return}Ce.setSize(Ue>>1,Ye>>1),Pe.aim(me,ft,Fi.uFloorMatrix.value),Fi.uFloorStrength.value=0,Fi.uFloorMap.value=null,pe.forEach(Wt=>Wt.visible=!1),ge.visible=!1;let ot=t.getRenderTarget();t.setRenderTarget(Ce),t.clear(),t.render(Q,Pe.camera),t.setRenderTarget(ot),pe.forEach(Wt=>Wt.visible=!0),ge.visible=!0,Fi.uFloorMap.value=Ce.texture,Fi.uFloorStrength.value=1}let et=0,pt=null,Y=null,ve=!1,Ee=!1,Ge=n.levels?(Q,me)=>pt??=(async()=>{let ge=un(Q,s.signal);if(q?.stream&&await q.stream.loadLevel(1,ge,me),!Ee){let[Ue]=await Promise.all([o.loadPackedGeometry(i+"upper-level/",n.upperGeometryBytes,s),...n.groups.filter(ot=>n.levelOf[ot]===2).map(async ot=>{g[ot]??=await v(ot,"-half",s)})]),Ye=new Nt;Y=Ye,Ye.scale.setScalar(1/d),Ye.visible=!1,await U(Ue,n.parts.filter(ot=>ot.level===2),Ye),V.add(Ye),_e();for(let ot of Object.values(S).flat())Le.includes(ot)||Le.push(ot);await ge(),Object.keys(n.reflectionRooms).filter(ot=>n.reflectionRooms[ot][7]===2).forEach(ot=>{re.includes(ot)||(re.push(ot),Fe(ot))}),$(),await ge();for(let ot of n.groups.filter(Wt=>n.levelOf[Wt]===2))await B(g[ot],ge);await Se(Ye,ge,me),Ye.updateMatrixWorld(!0),Ye.children.forEach(ot=>{/oak-floor|rug|:deck/.test(ot.userData.part)&&pe.push(ot)}),Ye.visible=!0,Y=null,Ee=!0}if(q?.stream&&await q.stream.loadLevel(2,ge,me),W.visible=!1,ve=!0,ce?.stale(),a)for(let Ue of re){if(xe)return;try{await we(Ue,ge)}catch{}}})().catch(ge=>{throw Y&&(Y.removeFromParent(),Y.traverse(Ue=>Ue.geometry?.dispose()),Y=null),pt=null,ge}):null,We=async()=>{xe=!0,V.removeFromParent(),await Promise.allSettled([q?.stream?.dispose(),pt]),q&&q.dispose(),ce?.dispose(),V.traverse(Q=>Q.geometry&&Q.geometry.dispose()),hi(t,j),hi(t,k),Z&&hi(t,Z.material),hi(t,H),Object.values(x).forEach(Q=>{Q.map&&Q.map.dispose(),Q.normalMap&&Q.normalMap.dispose(),hi(t,Q)}),Object.values(g).forEach(Q=>Q.dispose()),Object.values(Me).forEach(Q=>Q.dispose()),Ce&&Ce.dispose()};q&&await new Promise(Q=>setTimeout(Q));let Te=Xf({renderer:t,layoutId:r,root:w,holder:V,materials:x,isPhone:a});if(q&&Te){q.setFireFlicker(Te.fires[0].flicker);for(let Q of Te.fires)Q.place.zone&&Object.defineProperty(Q,"enabled",{get:()=>!!q.stream?.readyGroups.has(Q.place.zone)})}let ze=q?(Q,me,ge,Ue,Ye)=>{Fi.uFloorMap.value=null,q.setFloorReflection(Fi),q.setRawColor(1),je(Q,me,ge,Ue,Ye),q.setRawColor(0),q.setFloorReflection(Fi),q.renderTableReflection(Q,me,V,Ue,Ye)}:je;return{stream:q?.stream,async prepareEntrance(Q,me,ge){q.stream.setFocus(Q),await q.stream.loadEntrance(Q,me,ge)},get isComplete(){return ve&&!q.stream.isBusy},isHiddenInFlight:(Q,me)=>$M.test(Q)&&!Q.startsWith(`interior:${me}:`),cacheLimit:2,fire:Te,root:V,doorBacks:Z,loadUpperLevel:Ge,get upperLevelReady(){return ve},set reflectionHeight(Q){et=Q},layoutId:r,details:n,finish:Ne,tick:ue,reflections:ce,warm:oe,sharpen:X,soften:Re,reflect:ze,resizeReflections:Ve,place:ae,dispose:We,get full(){return q.full+q.stream.sharpCount},get finishIndex(){return de},get floor(){return G}}}var KM=(t,e,[i,r,a,n])=>{let[s,o]=[0,1];for(let[l,c,h,d]of[[t[0],e[0],i,r],[t[1],e[1],a,n]]){if(Math.abs(c-l)<1e-9){if(l<=h||l>=d)return!1;continue}let u=(h-l)/(c-l),p=(d-l)/(c-l);s=Math.max(s,Math.min(u,p)),o=Math.min(o,Math.max(u,p))}return s<o},Fo=(t,e,i)=>Math.sign((e[0]-t[0])*(i[1]-t[1])-(e[1]-t[1])*(i[0]-t[0])),JM=(t,e,[i,r,a,n])=>{let[s,o]=[[i,r],[a,n]];return Fo(s,o,t)*Fo(s,o,e)<0&&Fo(t,e,s)*Fo(t,e,o)<0},Oo=(t,e)=>{let i=(r,a,n)=>r<n+.5&&a>n+.5;return(r,a,n)=>t.some(s=>i(s[5]??0,s[6]??3,n)&&KM(r,a,s))||e.some(s=>i(s[4],s[5],n)&&JM(r,a,s))};var QM=(t,e,[i,r,a,n])=>{let[s,o]=[a-i,n-r],l=((t-i)*s+(e-r)*o)/(s*s+o*o||1),c=Math.max(0,Math.min(1,l));return Math.hypot(t-i-c*s,e-r-c*o)},No=(t,e)=>(i,r,a)=>t.some(([n,s,o,l,,c=0,h=3])=>Math.abs(Math.max(n-i,i-s,o-r,r-l,c-a,a-h))<.015)||e.some(n=>a>n[4]-.08&&a<n[5]+.08&&QM(i,r,n)<.08);var Uo=t=>Math.max(1.1,t+.15),Bo=t=>t*1.6+1.5;function zo(t,e,i,r,a,n,s,o,l,c){i=Math.max(0,Math.min(a-1,i)),r=Math.max(0,Math.min(n-1,r));let h=1/0,d=1/0,u;for(let p=0;p<Math.max(a,n);p++){let g=i-p,v=i+p;for(let f=Math.max(0,r-p);f<=Math.min(n-1,r+p);f++){let m=Math.abs(f-r)===p?1:2*p;for(let y=g;y<=v;y+=m){if(y<0||y>=a)continue;let M=f*a+y;if(!l(M))continue;let _=o(M),b=(_[0]-t)**2+(_[1]-e)**2;b>h||(c?.(_)&&(b+=1e6),(b<h||b===h&&M<d)&&(h=b,d=M,u=_))}}if(h<(p*s)**2)break}return u}var Hh=class{costs=[];values=[];get size(){return this.costs.length}put(e,i){let{costs:r,values:a}=this,n=r.length;for(;n;){let s=n-1>>1;if(r[s]<=e)break;r[n]=r[s],a[n]=a[s],n=s}r[n]=e,a[n]=i}take(){let{costs:e,values:i}=this,[r]=i,a=e.pop(),n=i.pop(),s=e.length;if(s){let o=0;for(;;){let l=2*o+1;if(l>=s||(l+1<s&&e[l+1]<e[l]&&l++,e[l]>=a))break;e[o]=e[l],i[o]=i[l],o=l}e[o]=a,i[o]=n}return r}},eb=1.6,Qf=.07,tb=5,ib=.5;function Ho(t){let e=new Float32Array(t.size),i=new Int32Array(t.size),r=new Uint8Array(t.size),a=(h,d)=>{let u=Math.hypot(d[0]-h[0],d[1]-h[1])||1,p=-(d[1]-h[1])/u*Qf,g=(d[0]-h[0])/u*Qf,v=(f,m)=>[f[0]+m*p,f[1]+m*g,f[2]];return[0,1,-1].every(f=>t.clearStep(v(h,f),v(d,f),h[2]))},n=(h,d,u)=>{let p=d+1,g=h.length;for(let v=2;p===d+v/2&&d+v<h.length;v*=2)u(h[d],h[d+v])?p=d+v:g=d+v;if(g===h.length&&u(h[d],h.at(-1)))return h.length-1;for(;g-p>1;){let v=p+g>>1;u(h[d],h[v])?p=v:g=v}return p},s=h=>{let d=[h[0]],u=(p,g)=>p[2]===g[2]&&t.clearStep(p,g,p[2]);for(let p=0;p<h.length-1;){let g=n(h,p,(v,f)=>v[2]===f[2]&&a(v,f));g===p+1&&(g=n(h,p,u)),d.push(h[g]),p=g}return d},o=(h,d,u)=>{r.fill(0);let p=new Hh;for(r[h]=1,e[h]=0,p.put(d(h),h);p.size;){let g=p.take();if(u(g))return g;r[g]!==2&&(r[g]=2,t.neighbors(g,(v,f)=>{let m=e[g]+f*(t.isCrowded(v)?eb:1);r[v]&&m>=e[v]-1e-5||(r[v]||=1,e[v]=m,i[v]=g,p.put(m+d(v),v))}))}return-1};return{findPath:(h,d,u,p,g)=>{if(u===p)return[h,d];if(o(u,g,f=>f===p)<0)return null;let v=[d];for(let f=i[p];f>=0&&f!==u;f=i[f])v.push(t.pointOf(f));return v.push(h),s(v.reverse())},findPlace:(h,d,{isSuitable:u,isSeen:p,limit:g,remoteness:v})=>{if(u(h))return h;let f=[],m=w=>f.every(([C,x])=>Math.hypot(C-w[0],x-w[1])>ib),y=w=>(f.push(w),p(w)),M=d,_=v(h),b;if(o(d,()=>0,w=>{if(e[w]>g)return!0;let C=t.pointOf(w);if(u(C))return _>0&&(M=w),_=0,m(C)&&y(C)&&(b=C),!!b||f.length===tb;if(_===0)return!1;let x=v(C);return x<_&&(M=w,_=x),!1}),b)return b;f.length=0;for(let w=M;w>=0&&w!==d;w=i[w]){let C=t.pointOf(w);if(m(C)&&y(C))return C}return M===d?h:t.pointOf(M)}}}function ko(t,e,i){return(r,a,n)=>{let[s,o]=t(r[0],r[1]),[l,c]=t(a[0],a[1]),h=a[2]??n,d=l-s,u=c-o;if(!Number.isFinite(d)||!Number.isFinite(u))return!1;let p=Math.sign(d),g=Math.sign(u),v=Math.floor(s),f=Math.floor(o);if(!e(v,f,n))return!1;for(;v!==Math.floor(l)||f!==Math.floor(c);){let m=v===Math.floor(l)?1/0:(v+(p>0?1:0)-s)/d,y=f===Math.floor(c)?1/0:(f+(g>0?1:0)-o)/u;if(Math.abs(m-y)<1e-9&&(!e(v+p,f,n)||!e(v,f+g,n))||(m<=y&&(v+=p),y<=m&&(f+=g),i&&n!==h&&(n=i(v,f,n)),!e(v,f,n)))return!1}return n===h}}var em=([t,e,i,r],a,n)=>a>=t&&a<=e&&n>=i&&n<=r,kh=(t,e)=>Math.hypot(t[0]-e[0],t[1]-e[1]),Gh=(t,e)=>{let[i,r,a,n]=ir(t);return[i+a*e,11-r-n*e]};function Wh(t){if(t.facesCity)return ni[t.layoutId].span;let e=[...t.glass,t.portal].flatMap(([a,n,s,o])=>[[a,n],[s,o]]),i=Math.max(...e.map(a=>a[1]));if(t.entry.position[0]>0)return[Math.min(...e.map(n=>n[0]))+10,20+1.5*Math.PI+i-3];let r=Math.max(...e.map(a=>a[0]));return[3-i-1.5*Math.PI,r+10]}function tm(t,e){let[i,r]=Wh(t),a=[],n=[];for(let s=0;s<=150;s++){let o=i+(r-i)*s/150;a.push(Gh(o,Ft(o,e)-.13)),n.unshift(Gh(o,0))}return a.concat(n)}function im(t,e){let i=tm(t,e),r=0,a=i.at(-1);for(let[n,s]of i)r+=a[0]*s-a[1]*n,a=[n,s];return Math.round(Math.abs(r)/2)}var ia=new Map;function rm(t,e){let i=t.entry.position.join()+":"+e;if(!ia.has(i)){let r=sm(t,e),a=r.next();for(;!a.done;)a=r.next();am(i,a.value)}return ia.get(i)}function am(t,e){ia.size>3&&ia.delete(ia.keys().next().value),ia.set(t,e)}var Go=new Map;function nm(t,e,i){let r=t.entry.position.join()+":"+e;if(ia.has(r))return Promise.resolve();if(!Go.has(r)){let a=rb(r,t,e,i);Go.set(r,a.finally(()=>Go.delete(r)))}return Go.get(r)}async function rb(t,e,i,r){let a=sm(e,i),n=performance.now(),s=a.next();for(;!s.done;)performance.now()-n>4&&(await r(),n=performance.now()),s=a.next();ia.has(t)||am(t,s.value)}function*sm(t,e){let{step:i,width:r,left:a,top:n,runs:s}=t.grid,o=Math.ceil((n+7)/i),l=r+280,c=new Uint8Array(o*l),h=(Z,ee)=>Math.floor((n-ee)/i)*l+Math.floor((Z-a)/i)+140,d=Z=>[a+(Z%l-139.5)*i,n-(Math.floor(Z/l)+.5)*i];for(let Z=0;Z<s.length;Z+=2)for(let ee=s[Z];ee<s[Z+1];ee++)c[Math.floor(ee/r)*l+ee%r+140]=1;let[u,p]=Wh(t),g=ea(e).map(Z=>!t.facesCity&&Z>Qe/2?Z-Qe:Z).filter(Z=>Z>=u-1&&Z<=p+1).map(Z=>{let[ee,te,re]=xr(Z,e,.36),G=.86*Math.abs(Math.cos(re))+.21*Math.abs(Math.sin(re)),ae=.86*Math.abs(Math.sin(re))+.21*Math.abs(Math.cos(re));return[ee-G,ee+G,11-te-ae,11-te+ae]}),v=t.facesCity?t.obstacles.filter(Z=>Z[2]>22):[],[f,m,y,M]=t.portal,_=[Math.min(f,y)+.14,Math.max(f,y)-.14,Math.min(m,M)-.43,Math.max(m,M)+.43];for(let Z=0;Z<o;Z++){Z%16===0&&(yield);for(let ee=0;ee<l;ee++){let te=Z*l+ee,re=a+(ee-139.5)*i,G=n-(Z+.5)*i;if(em(_,re,G)){c[te]=1;continue}let ae=t.facesCity?22-G:G;if(Math.abs(re)<10&&ae>0||Math.abs(re)<13&&ae>3)continue;let se=Math.abs(re)<=10?-ae:ae>=3?Math.abs(re)-13:Math.hypot(Math.abs(re)-10,3-ae)-3;if(se<.24||se>7)continue;let _e=re>10,Ae=_e?20+(G>=3?G-3+1.5*Math.PI:3*Math.atan2(re-10,3-G)):re>=-10?re+10:G>=3?3-G-1.5*Math.PI:3*Math.atan2(re+10,3-G),de=()=>_e?Qe/2-(ae>=3?1.5*Math.PI+ae-3:3*Math.atan2(re-10,3-ae)):Qe/2+20-(re>=-10?re+10:ae>=3?3-ae-1.5*Math.PI:3*Math.atan2(re+10,3-ae)),Ne=t.facesCity?de():Ae;Ne<u+.25||Ne>p-.25||se>Ft(Ne,e)-.4||[...g,...v].some(([ue,he,Me,Ie])=>re>ue-.2&&re<he+.2&&G>Me-.2&&G<Ie+.2)||(c[te]=2)}}let b=new Int32Array(c.length),w=h(...t.entry.position);b[0]=w,c[w]|=4;for(let Z=0,ee=1;Z<ee;Z++){Z%2e4===0&&(yield);let te=b[Z];for(let re of[te-1,te+1,te-l,te+l])!c[re]||c[re]&4||(c[re]|=4,b[ee++]=re)}for(let Z=0;Z<c.length;Z++)c[Z]=c[Z]&4?c[Z]&3:0;let C=(Z,ee)=>Z>=-20&&Z<20&&ee<=n&&ee>=-7&&!!c[h(Z,ee)],x=(Z,ee,te)=>{if(C(Z,ee))return[Z,ee];let re=Math.floor((Z-a)/i)+140,G=Math.floor((n-ee)/i);return zo(Z,ee,re,G,l,o,i,d,ae=>c[ae],te)},S=(Z,ee)=>{let te=Math.ceil(kh(Z,ee)/.005);for(let re=1;re<=te;re++)if(!C(Z[0]+(ee[0]-Z[0])*re/te,Z[1]+(ee[1]-Z[1])*re/te))return!1;return!0},I=ko((Z,ee)=>[(Z-a)/i,(n-ee)/i],(Z,ee)=>c[ee*l+Z+140]),L,D=()=>{let Z=Math.max(1,Math.round(.12/i)),ee=new Uint8Array(c.length);for(let te=Z*l;te<c.length-Z*l;te++)ee[te]=c[te]&&!(c[te-Z]&&c[te+Z]&&c[te-Z*l]&&c[te+Z*l]);return ee},z=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]],{findPath:N,findPlace:U}=Ho({size:c.length,clearStep:I,pointOf:d,isCrowded:Z=>L[Z],neighbors(Z,ee){for(let[te,re]of z){let G=Z+te+re*l;!c[G]||te&&re&&!(c[Z+te]&&c[Z+re*l])||ee(G,te&&re?Math.SQRT2:1)}}}),V=(Z,ee)=>{let te=x(...ee);L??=D();let re=h(...te),G=re%l,ae=Math.floor(re/l),se=_e=>Math.hypot(_e%l-G,Math.floor(_e/l)-ae);return N(Z,te,h(...Z),re,se)},j=Oo(t.walls,t.glass),q=(Z,ee,te)=>Math.abs(te)>.12?null:x(Z,ee,re=>j([Z,ee],re,0))??null,k=No(t.walls,[...t.glass,t.portal]),H=(Z,ee,te,re,G)=>{if(k(ee,te,re))return null;let ae=de=>j([ee,te],de,0),se=x(ee,te,ae),_e=Uo(kh(se,[ee,te]));L??=D();let Ae=de=>kh(de,[ee,te]);return U(Z,h(...x(...Z)),{isSuitable:de=>Ae(de)<=_e&&!ae(de),isSeen:G,limit:Bo(Ae(Z))/i,remoteness:de=>Math.max(1.1,Ae(de))})};function W(Z,ee){if(c[h(Z,ee)]===2||ee<0||t.facesCity&&ee>22)return"terrace";for(let[te,re]of Object.entries(t.rooms))if(re.bounds.some(G=>em(G,Z,ee)))return te;return"living"}return{findPath:V,roomAt:W,nearestFree:x,standAt:q,placeNear:H,isFree:C,isClear:S,clearStep:I,isVisible:S,planters:g,closedRooms:[],outline:tm(t,e)}}function om(t,e,i){let r=new fn;i.group.position.z=-11,r.add(i.group),i.holder=i.group;let a=new nt({transparent:!0,depthWrite:!1,side:gt,uniforms:{uSmoke:{value:+!!e.hasSmokedPartition}},vertexShader:`
      attribute float aRib;
      varying vec3 vRay;
      varying vec2 vFlute;
      void main(){
        vec4 w=modelMatrix*vec4(position,1.);
        vRay=w.xyz-cameraPosition;
        vFlute=vec2(w.z,aRib);
        gl_Position=projectionMatrix*viewMatrix*w;
      }
    `,fragmentShader:`
      uniform float uCompress;
      uniform float uSmoke;
      varying vec3 vRay;
      varying vec2 vFlute;
      void main(){
        vec3 n=normalize(cross(dFdx(vRay),dFdy(vRay)));
        float edge=pow(1.-abs(dot(n,normalize(vRay))),4.);
        float ridge=.5+.5*cos(vFlute.x*225.);
        float frost=(1.-uSmoke)*vFlute.y*mix(ridge,.5,smoothstep(.008,.04,fwidth(vFlute.x)));
        vec3 tint=vec3(.051,.046,.048)+frost*vec3(.18,.24,.31);

        gl_FragColor=vec4(tint*(1.-.55*uSmoke*vFlute.y),.077+.15*edge+.32*frost+.36*uSmoke*vFlute.y);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }
    `}),n=e.facesCity?new yi({color:8942951}):new gr({color:2762016,roughness:.52}),s=Io(e.glass,a),o=s.geometry.attributes.position,l=new Float32Array(o.count);for(let u of e.facesCity?e.ribbedGlass:[])l.fill(1,4*u,4*u+4);s.geometry.setAttribute("aRib",new _t(l,1)),r.add(s);let c=(u,p,g,v,f)=>{let[m,y]=u,[M,_]=p,b=new $e(new Mi(Math.hypot(M-m,_-y)+.025,v,f),n);return b.position.set((m+M)/2,g,-(y+_)/2),b.rotation.y=Math.atan2(_-y,M-m),r.add(b),b};for(let[u,p,g,v,,f]of[...e.glass,e.portal])if(!(f<(e.facesCity?3.1:3))){if(e.facesCity){c([u,p],[g,v],3.195,.23,.21),c([u,p],[g,v],-.027,.088,.21);continue}c([u,p],[g,v],3.19,.18,.16),c([u,p],[g,v],-.018,.046,.16)}let h=zf(t,r,Wh(e),Gh,e);function d(u){r.position.set(0,Ct(u),11),h.place(u),r.refreshPlacement()}return{holder:r,place:d,dispose(){hi(t,a),hi(t,n),h.dispose()}}}function lm(t,e,i,r){t.replaceChildren(),t.setAttribute("viewBox",e.facesCity?e.entry.position[0]>0?"-4 -29.3 24 17.5":"-20 -29.3 24 15":e.entry.position[0]>0?"-4 -14.3 24 21.6":"-20 -18.4 18 25.6");let a=(l,c)=>{let h=document.createElementNS(t.namespaceURI,l);for(let[d,u]of Object.entries(c))h.setAttribute(d,u);return t.append(h),h},n=([l,c,h,d],u)=>a("rect",{x:l,y:-d,width:c-l,height:d-h,fill:"#fff4ea",opacity:u}),s=i.outline.map(([l,c])=>[l,-c].join(",")).join(" ");a("polygon",{points:s,fill:"#ffc9b8",opacity:.21});for(let l of Object.values(e.rooms)){for(let h of l.bounds)n(h,.11);let c=a("title",{});c.textContent=l.name+" · "+l.description,t.lastChild.previousSibling.append(c)}for(let l of[...e.obstacles,...i.planters])n(l,.34);for(let l of e.walls)n(l,1);for(let[l,c,h,d]of e.glass)a("line",{x1:l,y1:-c,x2:h,y2:-d,stroke:"#ffc9b8","stroke-width":.12});t.onclick=l=>{let c=new DOMPoint(l.clientX,l.clientY).matrixTransform(t.getScreenCTM().inverse());r(i.nearestFree(c.x,-c.y))};let o=a("g",{});return o.innerHTML='<path d="M0 0L-1-2Q0-2.5 1-2Z" fill="#ffc9b8"/><circle r=".42" fill="#fff"/>',o}async function cm({renderer:t,layoutId:e,isPhone:i,details:r,interiorPromise:a}){let{upload:n}=vn(t,i),s=await a,o=om(t,r,s),l,c=Do(r);c&&o.holder.add(c);let h=!1,d=p=>s.warm(g=>n(g,p),p),u=async(p,g,v)=>{if(!(i||h)){h=!0;try{await s.sharpen(f=>n(f,p),p,g,v)}finally{h=!1}}};return{layoutId:e,details:r,root:o.holder,doorBacks:c,warm:d,sharpen:u,soften:s.soften,tick:s.tick,place(p){p!==l&&(l=p,o.place(p))},get floor(){return l},sharedMaps:s.sharedMaps,get full(){return s.full},prepareEntrance:async()=>{},resizeReflections(){},isComplete:!0,upperLevelReady:!1,isHiddenInFlight:()=>!1,finishIndex:0,finish(){},reflect(){},dispose(){o.holder.removeFromParent(),o.holder.traverse(p=>p.geometry?.dispose()),c&&hi(t,c.material),o.dispose(),s.dispose()}}}var hm=1.5*Math.PI,Gt=.2,ui=.2,di=2,ab=.6,um=.15,dm=.35;function Xh(t,e){if(Math.abs(t)<=10&&e<3)return[(t+10+Qe)%Qe,-e];if(e>=3)return t<0?[Qe-hm-(e-3),-t-13]:[20+hm+(e-3),t-13];let i=Math.abs(t)-10,r=Math.atan2(i,3-e);return[t>0?20+3*r:Qe-3*r,Math.hypot(i,3-e)-3]}var nb=(t,e,i,r,a,n)=>{let s=a-i,o=n-r,l=Math.max(0,Math.min(1,((t-i)*s+(e-r)*o)/(s*s+o*o||1)));return Math.hypot(t-i-l*s,e-r-l*o)},Wo=new WeakMap,pm=new WeakMap,fm=t=>{let e=pm.get(t);e||pm.set(t,e=sb(t));let i=e.next();return i.done&&Wo.set(t,i.value),i.done};function mm(t){for(;!Wo.has(t);)fm(t);let e=Wo.get(t);return e.currentZone=0,e}async function jh(t,e){let i=performance.now();for(;!Wo.has(t)&&!fm(t);)performance.now()-i>3&&(await e(),i=performance.now())}function*sb(t){let e=t.levels,i=t.stair,r=Math.floor(Math.min(...e.map(A=>A.x[0]))/Gt)*Gt,a=Math.floor(Math.min(...e.map(A=>A.y[0]))/Gt)*Gt,n=Math.ceil((Math.max(...e.map(A=>A.x[1]))-r)/Gt),s=Math.ceil((Math.max(...e.map(A=>A.y[1]))-a)/Gt),o=n*s,l=new Uint8Array(o*3).fill(1),c=(A,O)=>[Math.floor((A-r)/Gt+1e-6),Math.floor((O-a)/Gt+1e-6)],h=(A,O)=>[r+(A+.5)*Gt,a+(O+.5)*Gt],d=i.x,u=[Math.round((i.y[0]-a)/Gt)*Gt+a,Math.ceil((i.y[1]-a)/Gt-1e-6)*Gt+a],p=(d[0]+d[1])/2,g=(d[1]-d[0])/2-.22,v=A=>O=>(O[4]||1)===A,f=(A,O)=>A>d[0]&&A<d[1]&&O>u[0]&&O<u[1],m=[],y=t.lockedDoorways??[],M=e.flatMap((A,O)=>mn(A).map(({start:$,end:R,y:ce})=>[Math.min($,R),Math.max($,R),ce-ls,ce+ls,O+1,A.height,A.height+Ao])),_=t.walls.concat(y,M),b=t.walkGrid?.columns===n&&t.walkGrid.rows===s&&JSON.stringify(t.walkGrid.doors??[])===JSON.stringify(y)?atob(t.walkGrid.cells):null;if(b)for(let A=0;A<o*3;A++)l[A]=b.charCodeAt(A>>3)>>(A&7)&1;for(let[A,O]of e.entries()){let $=A+1,R=_.filter(v($)),ce=t.obstacles.filter(v($)),xe=(t.windowObstacles||[]).filter(v($)),we=t.glass.filter(oe=>oe[6]===$&&oe[4]<=O.height+1),T=Ro(O).map(oe=>xr(oe,O.floor,.36)).map(([oe,fe,Se])=>[oe,11-fe,Se]);m.push(T);let E=O.void,B=O.cutout,J=b?Math.max(0,c(0,O.innerDepth-2)[1]):0;for(let oe=J;oe<s;oe++){yield;for(let fe=0;fe<n;fe++){let[Se,X]=h(fe,oe);if(b&&Math.abs(Se)<=13)continue;let[Re,Ce]=Xh(Se,X),Pe=!1;if(Ce>0){let pe=Ft(Re,O.floor);if(Pe=Ce>pe-.55||Ma(O,Se,X),B){let Ve=Re>Qe/2?Re-Qe:Re;Pe=Pe||Ve>B[0]-ui&&Ve<B[1]+ui}for(let[Ve,je,et]of T)if(!Pe){let pt=(Se-Ve)*Math.cos(et)+(X-je)*Math.sin(et),Y=(X-je)*Math.cos(et)-(Se-Ve)*Math.sin(et);Pe=Math.abs(pt)<.95&&Math.abs(Y)<.4}}else Pe=X>O.innerDepth-.1,E&&(Pe=Pe||Se>E[0]-ui*.9&&Se<E[1]+(X>E[3]-.01?0:ui)&&X<E[3]+ui*.9);if(!Pe){for(let pe of R)if(Se>pe[0]-ui&&Se<pe[1]+ui&&X>pe[2]-ui&&X<pe[3]+ui){Pe=!0;break}}if(!Pe)for(let pe of xe)Se>pe[0]-ui&&Se<pe[1]+ui&&X>pe[2]-ui&&X<pe[3]+ui&&(Pe=!0);if(!Pe){for(let pe of ce)if(Se>pe[0]-.095&&Se<pe[1]+.095&&X>pe[2]-.095&&X<pe[3]+.095){Pe=!0;break}}if(!Pe){for(let pe of we)if(nb(Se,X,pe[0],pe[1],pe[2],pe[3])<ui){Pe=!0;break}}!Pe&&A===0&&(Pe=Se>d[0]-ui*.6&&Se<d[1]+ui&&X>u[0]&&X<i.clearanceEnd),l[A*o+oe*n+fe]=Pe?1:0}}}if(!b)for(let A=0;A<s;A++)for(let O=0;O<n;O++){let[$,R]=h(O,A);R>u[0]&&R<u[1]&&Math.abs($-p)<g&&(l[di*o+A*n+O]=0)}let w=(A,O,$,R)=>{let ce=h(O,$)[1];return A===0&&R===1&&Math.abs(ce+Gt/2-u[0])<.01||A===1&&R===-1&&Math.abs(ce-Gt/2-u[1])<.01?di:A===di&&R===-1&&Math.abs(ce-Gt/2-u[0])<.01?0:A===di&&R===1&&Math.abs(ce+Gt/2-u[1])<.01?1:-1},C=(A,O)=>{let $=A/o|0,R=A%o,ce=R%n,xe=R/n|0,we=$*o;for(let T=-1;T<2;T++)for(let E=-1;E<2;E++){if(!E&&!T)continue;let B=ce+E,J=xe+T;if(B<0||J<0||B>=n||J>=s||E&&T&&(l[we+xe*n+B]||l[we+J*n+ce]))continue;let oe=we+J*n+B,fe=E?-1:w($,ce,xe,T);fe>=0&&(oe=fe*o+J*n+B),l[oe]||O(oe,Math.hypot(E,T))}},x=A=>{let[O,$]=c(A[0],A[1]);return O<0||$<0||O>=n||$>=s?-1:A[2]*o+$*n+O},S=(A,O,$)=>$===di?O<=u[0]?0:O>=u[1]?1:di:f(A,O)&&($!==0||O<i.clearanceEnd)?di:$,I=(A,O,$)=>{let R=x([A,O,$]);return R>=0&&!l[R]};if(!b){let A=x([...t.rooms.living.position,0]),O=new Uint8Array(o*3),$=[A];for(O[A]=1;$.length;)C($.pop(),R=>{O[R]||(O[R]=1,$.push(R))});for(let R=0;R<o*3;R++)O[R]||(l[R]=1)}let L=A=>{let O=R=>Math.max(0,Math.min(1.8,R*.6206896551724138)),$=0;for(let R=-4;R<=4;R++)$+=O(A+R*.085-.86)+O(A+R*.085-4.57);return $/9},D=(A,O,$)=>$===di?L(O):U(A,O,$)+N(A,O,$);function z(A,O,$){return A>d[0]-.1&&A<d[1]+.1&&O>.42&&O<7.98&&($!==0||O<i.clearanceEnd)?L(O):D(A,O,$)}function N(A,O,$){if($===1&&A>5.33&&A<7.6&&O>8.85){let R=Math.max(0,Math.min(1,(O-8.91)/.77))*Math.max(0,Math.min(1,(7.58-A)/.49));return .32*R*R*(3-2*R)}return 0}function U(A,O,$){let R=e[$].height;if($===1?O<u[1]-.85:O>u[0]+.85)return R;let ce=Math.max(0,Math.min(1,(.96-Math.abs(A-p))/.65));return R+(L(O)-R)*ce*ce*(3-2*ce)}let V=(A,O,$)=>{let R=Math.hypot(O[0]-A[0],O[1]-A[1]),ce=Math.max(1,Math.ceil(R/.025)),xe=-(O[1]-A[1])/(R||1)*.03,we=(O[0]-A[0])/(R||1)*.03;for(let T=0;T<=ce;T++){let E=A[0]+(O[0]-A[0])*T/ce,B=A[1]+(O[1]-A[1])*T/ce;if(!I(E,B,$)||T>0&&T<ce&&(!I(E+xe,B+we,$)||!I(E-xe,B-we,$)))return!1}return!0},j=(A,O,$=Le.currentZone,R)=>{if(I(A,O,$))return[A,O,$];let[ce,xe]=c(A,O),we=zo(A,O,ce,xe,n,s,Gt,T=>h(T%n,Math.floor(T/n)),T=>!l[$*o+T],R);return we?[...we,$]:null},q=new Map;for(let[A,O,$,R,ce]of y){let xe=(A+O)/2,we=($+R)/2;for(let[T,E]of Object.entries(t.rooms)){if(E.level!==ce||I(...E.position,ce-1))continue;E.bounds?.some(([J,oe,fe,Se])=>Math.max(J-xe,xe-oe,fe-we,we-Se)<ui)&&q.set(T,j(xe,we,ce-1))}}function k(A,O,$){for(let[R,ce]of q){let xe=t.rooms[R];if(xe.level===$+1&&xe.bounds.some(([we,T,E,B])=>A>=we&&A<=T&&O>=E&&O<=B))return ce}return null}let H=A=>l[A-1]||l[A+1]||l[A-n]||l[A+n],W=ko((A,O)=>[(A-r)/Gt+1e-6,(O-a)/Gt+1e-6],(A,O,$)=>l[$*o+O*n+A]===0,(A,O,$)=>S(...h(A,O),$)),{findPath:Z,findPlace:ee}=Ho({size:o*3,neighbors:C,isCrowded:H,clearStep:W,pointOf:A=>{let O=A%o;return[...h(O%n,O/n|0),A/o|0]}});function te(A,O){let $=A[2]??(A.level?A.level-1:Le.currentZone),R=O[2]??(O.level?O.level-1:Le.currentZone);if(e[R]&&Ma(e[R],O[0],O[1])||k(A[0],A[1],$)||k(O[0],O[1],R)||(A=j(A[0],A[1],$),O=j(O[0],O[1],R),!A||!O))return null;let ce=x(A),xe=x(O),[we,T]=c(O[0],O[1]),E=xe/o|0,[B,J]=c(p,u[0]),oe=c(p,u[1])[1];return Z(A,O,ce,xe,Se=>{let X=Se/o|0,Re=Se%o,Ce=Re%n,Pe=Re/n|0,pe=(Ve,je)=>Math.hypot(Ce-Ve,Pe-je);return X===E||X===di||E===di?X===E?pe(we,T):0:Math.max(0,pe(B,X===0?J:oe)-6)+(oe-J)})}let re=Oo(_,t.glass),G=(A,O,$)=>{if(!(A>d[0]-um&&A<d[1]+um&&O>u[0]&&O<u[1]&&Math.abs($-L(O))<ab))return null;let ce=Math.max(u[0]+dm,Math.min(u[1]-dm,O)),xe=j(A,ce,di);return xe&&[...xe,D(...xe)]},ae=(A,O,$)=>{let R=[0,1,di].find(xe=>(xe!==di||A>d[0]&&A<d[1]&&O>u[0]&&O<u[1])&&(xe===di?Math.abs($-D(A,O,xe))<.35:[D(A,O,xe),e[xe].height].some(we=>Math.abs($-we)<.12)));if(R===void 0||e[R]&&Ma(e[R],A,O)||k(A,O,R))return null;let ce=j(A,O,R,xe=>R!==di&&re([A,O],xe,e[R].height));return ce&&[...ce,D(...ce)]},se=No(_,t.glass),_e=([A,O,$])=>$===0&&f(A,O),Ae=(A,O,$,R,ce)=>{if(se(O,$,R))return null;let xe=R>e[1].height-.12?1:0;if(Ma(e[xe],O,$))return null;let we=fe=>re([O,$],fe,e[xe].height),T=j(O,$,xe,we),E=Uo(Math.hypot(T[0]-O,T[1]-$)),B=fe=>Math.hypot(fe[0]-O,fe[1]-$),J=fe=>{if(_e(fe))return 1/0;let Se=D(...fe),X=.9*(Se+1.55-R);return Math.max(1.1,X,B(fe))+Math.abs(Se-e[xe].height)},oe=ee(A,x(j(...A)),{isSuitable:fe=>fe[2]===xe&&B(fe)<=E&&!we(fe)&&!_e(fe),isSeen:fe=>!_e(fe)&&ce([...fe,D(...fe)]),limit:Bo(B(A))/Gt,remoteness:J});return[...oe,D(...oe)]},de=(A,O,$)=>{let R=0,ce=1e9;for(let[xe,we,T,E]of[[A[0],O[0],$[0],$[1]],[A[1],O[1],$[2],$[3]],[A[2],O[2],$[5]??0,$[6]??9]])if(we!==void 0)if(Math.abs(we)<1e-7){if(xe<T||xe>E)return 1e9}else{let B=(T-xe)/we,J=(E-xe)/we;if(B>J&&([B,J]=[J,B]),R=Math.max(R,B),ce=Math.min(ce,J),R>ce)return 1e9}return R},Ne=(A,O,$)=>{let R=e[$];if(A<R.x[0]||A>R.x[1]||O<R.y[0]||O>R.y[1])return!1;let[ce,xe]=Xh(A,O);if(xe>0){if(O>=R.innerDepth||xe>Ft(ce,R.floor)-.2)return!1;let we=ce>Qe/2?ce-Qe:ce;return!(R.cutout&&we>R.cutout[0]&&we<R.cutout[1])}return O<R.innerDepth&&!(R.void&&A>R.void[0]&&A<R.void[1]&&O<R.void[3])},ue=Object.entries(t.rooms).filter(([A,O])=>O.bounds&&!q.has(A));function he(A,O,$){if($===di)return O<(u[0]+u[1])/2?"living":"gallery";if(Xh(A,O)[1]>.02)return $===0?"terrace":A<0?"master-terrace":"fire-terrace";let R=null,ce=1e9;for(let[xe,we]of ue)if(we.level===$+1)for(let T of we.bounds){let E=Math.hypot(Math.max(T[0]-A,0,A-T[1]),Math.max(T[2]-O,0,O-T[3]));E<ce-1e-6&&(ce=E,R=xe)}return R}let Me=(A,O,$,R)=>$!==0&&!Le.isUpperOpen&&(t.closedDoorways||[]).some(ce=>A>ce[0]-R&&A<ce[1]+R&&O>ce[2]-R&&O<ce[3]+R);function Ie(A,O){let $=[O[0]-A[0],O[1]-A[1],O[2]-A[2]];if(Math.abs($[2])>1e-6){let R=(e[1].height-A[2])/$[2];if(R>0&&R<1&&Ne(A[0]+R*$[0],A[1]+R*$[1],1))return!1}return!_.some(R=>de(A,$,R)<.999)}let Fe=(A,O)=>{if(Le.isUpperOpen||A[2]!==1&&O[2]!==1)return 1/0;let $=[O[0]-A[0],O[1]-A[1]],R=1/0;for(let ce of t.closedDoorways??[])R=Math.min(R,de(A,$,ce));return R},Le={crossesClosedDoor:(A,O)=>Fe(A,O)<=1,isTwoLevel:!0,isVisible:Ie,currentZone:0,isUpperOpen:!1,COLUMNS:n,ROWS:s,CELLS:o,grid:l,details:t,planters:m,cellCenter:h,zoneOf:S,nearestFree:j,stairSpot:G,standAt:ae,placeNear:Ae,lockedRooms:q,doorAt:k,findPath:te,levelRoomAt:he,floorHeightAt:D,cameraFloorHeightAt:z,stairHeightAt:L,hasFloor:Ne,clearStep:W,isClear:(A,O,$=Le.currentZone)=>V(A,O,$),isFree:(A,O,$)=>{let R=$??S(A,O,Le.currentZone);return I(A,O,R)&&!($===void 0&&Me(A,O,R,.3))},updateZone:(A,O)=>Le.currentZone=S(A,O,Le.currentZone)};return Le}var gm=t=>`apartments/${t}`,vm=async(t,e)=>({layoutId:e,...await Jp(`${t}${gm(e)}/apartment.json`,"json")});async function Xo({renderer:t,baseUrl:e,layoutId:i,isPhone:r,details:a,files:n=Fh,signal:s,nextStep:o,drawBeforeShow:l}){let c=`${e}${gm(i)}/`,h={...as,signal:s},d=wf({renderer:t,folder:c,details:a,isPhone:r,options:h,files:n});d.catch(()=>{});let u={renderer:t,baseUrl:e,folder:c,layoutId:i,isPhone:r,details:a,options:h,files:n,interiorPromise:d,nextStep:o,drawBeforeShow:l};return a.grid?cm(u):Jf(u)}var qh=(t,e,i)=>t.grid?nm(t,e,i):jh(t,i),xm=async(t,e)=>{t.grid||await jh(t,e)},_m=(t,e)=>t.grid?rm(t,e):mm(t);var jo=(t,e)=>!!t&&!!e&&t.layoutId===e.layoutId&&t.entrance===e.entrance&&t.floor===e.floor,qo=class{constructor(e){this.app=e,this.nearCity=Promise.resolve(),this.details={},this.pendingDetails=new Map,this.state={layoutId:null,hasFailed:!1},this.cacheLimit=ht?1:Fr?2:3,this.cache=new Map,this.releasing=new Set,this.waiterCounts=new Map,this.job=0,this.readyVisit=null,this.currentLoad=null,this.preloadTimer=null}loadDetails(e){return this.details[e]?Promise.resolve(this.details[e]):(this.pendingDetails.has(e)||this.pendingDetails.set(e,this.nearCity.then(()=>vm("assets/b4603d3e19/",e)).then(i=>this.details[e]=i).catch(()=>null).finally(()=>this.pendingDetails.delete(e))),this.pendingDetails.get(e))}loadAllDetails(){return Promise.all(Object.keys(Ot).map(e=>this.loadDetails(e)))}isReady(e){let{apartment:i}=this.app;return i?.layoutId===e.layoutId&&i.floor===e.floor&&jo(this.readyVisit,e)}request(e){let{currentLoad:i}=this;if(i?.job===this.job&&jo(i.visit,e))return i.promise;let r=this.currentLoad={visit:e,job:this.job+1};return r.promise=this.prepare(e).finally(()=>{this.currentLoad===r&&(this.currentLoad=null)}),r.promise}cancel(){this.job++,this.state={layoutId:null,hasFailed:!1}}trimCache(){let{app:e}=this;for(let[i,r]of this.cache)this.cache.size>Math.min(this.cacheLimit,e.apartment?.cacheLimit??this.cacheLimit)&&i!==e.apartment?.layoutId&&!this.waiterCounts.get(i)&&this.release(i,r)}getModel(e){let i=this.cache.get(e);return i?(this.cache.delete(e),this.cache.set(e,i),i):(i={controller:new AbortController,isDownloading:!0},this.cache.set(e,i),i.model=this.loadModel(e,i),i.model.catch(()=>{this.cache.get(e)===i&&this.cache.delete(e)}),i)}async loadModel(e,i){let{app:r}=this,{stage:a}=r,n=this.details[e],{signal:s}=i.controller,o=un(a.nextStep,s),l=()=>ht&&r.flights.isHolding?a.nextStep():$r(),c=qh(n,r.selectedFloor,l),h=await Xo({renderer:a.renderer,baseUrl:"assets/b4603d3e19/",layoutId:e,isPhone:ht,details:n,signal:s,nextStep:o,drawBeforeShow:(u,p)=>a.drawBeforeShow(u,p)});i.isDownloading=!1,this.placeModel(h);let d=a.compileShaders(h.root);try{return ht?(await d,await o(),await h.warm(o)):await Promise.all([d,h.warm(o)]),await c,h}catch(u){throw await d.catch(()=>{}),await h.dispose(),u}}placeModel(e){let{app:i}=this;e.place(i.selectedFloor),e.finish(i.selection.selectedFinish(e.layoutId,i.selectedFloor),1)}async makeRoom(e){let{app:i}=this,r=this.cacheLimit===1;for(let[a,n]of this.cache)a===e||!(r||n.isDownloading)||(i.apartment?.layoutId===a&&(i.apartment=this.readyVisit=null),this.release(a,n));r&&await Promise.all(this.releasing)}release(e,i){let r=!i.isDownloading;this.cache.delete(e),i.controller.abort();let a=i.model.then(async n=>{await this.app.stage.nextStep(),await n.dispose()},()=>{}).finally(()=>this.releasing.delete(a));r&&this.releasing.add(a)}giveUp({layoutId:e,floor:i}){this.cancel();let r=this.cache.get(e);r&&this.app.apartment?.layoutId!==e&&this.release(e,r),this.state={layoutId:e,floor:i,hasFailed:!0}}async prepare(e){let{app:i}=this,{stage:r}=i,{layoutId:a,floor:n}=e,s=++this.job,o=()=>s!==this.job||i.mode!=="tower"||!jo(e,i.selection.visit);if(o())return!1;if(this.isReady(e))return!0;this.waiterCounts.set(a,(this.waiterCounts.get(a)||0)+1),this.state={layoutId:a,floor:n,hasFailed:!1};try{if(!await this.loadDetails(a))throw new Error("нет описания");if(o()||(await this.makeRoom(a),o()))return!1;let l=await this.getModel(a).model;if(o()||(l.root.parent||(r.scene.add(l.root),l.root.visible=!1),i.apartment&&i.apartment!==l&&(i.apartment.root.visible=!1),i.apartment===l&&(this.readyVisit=null),this.placeModel(l),await l.prepareEntrance(i.viewpoints.currentEntrance().room,r.nextStep,c=>r.compileShaders(c)),o())||(await r.drawBeforeShow([l.root,i.flights.veil],o),o())||(await qh(l.details,n,$r),o()))return!1;for(;l.reflections?.living;)if(this.captureReflections(l),await r.nextStep(),o())return!1;return this.readyVisit=null,i.useApartment(l),r.prepareReflections(l),await r.finishGpuWork(o),o()?!1:(this.readyVisit=e,this.state={layoutId:a,floor:n,hasFailed:!1},i.card.updateEnterButton(),!0)}catch(l){return l.name,s===this.job&&(this.state={layoutId:a,floor:n,hasFailed:!0},i.card.updateEnterButton()),!1}finally{this.waiterCounts.set(a,this.waiterCounts.get(a)-1),this.trimCache()}}captureReflections(e){let{app:i}=this,r=i.building.uniforms.uOpenFloor.value;i.building.uniforms.uOpenFloor.value=e.floor;try{return e.reflections.renew(i.stage.scene)}finally{i.building.uniforms.uOpenFloor.value=r}}schedulePreload(){let{app:e}=this;clearTimeout(this.preloadTimer);let{visit:i}=e.selection;!window.READY||cn()||(this.preloadTimer=setTimeout(()=>{if(!(e.mode!=="tower"||!jo(i,e.selection.visit)||document.hidden)){if(e.input.drag||e.selection.heldPointers.size){this.schedulePreload();return}this.isReady(i)||this.request(i)}},600))}refreshReflections(){for(let{model:e}of this.cache.values())e.then(({reflections:i})=>i?.stale(),()=>{})}};var Yo=class{constructor(e){this.app=e,this.isFinished=!1,this.downloading=Promise.resolve(),this.sharedMaps=new Set}async start(){let{loader:e}=this.app;for(let i of Object.keys(Ot))if(!e.cache.has(i))try{await this.rehearse(i)}catch{}await this.downloading,await this.download(this.sharedMaps),this.isFinished=!0}async rehearse(e){let{stage:i,loader:r,selectedFloor:a}=this.app,n=i.nextQuietStep,s=(d,u)=>i.drawBeforeShow(d,u,{isQuiet:!0}),o=d=>i.compileShaders(d,{isQuiet:!0}),l=sf(),c=await r.loadDetails(e);await n();let h=await Xo({renderer:i.renderer,baseUrl:"assets/b4603d3e19/",layoutId:e,isPhone:ht,details:of(c),files:l,signal:new AbortController().signal,nextStep:n,drawBeforeShow:s});try{h.place(a),h.finish(0,!0),await o(h.root),await s([h.root]);for(let u of xa(e))await h.prepareEntrance(ni[u].room,n,o);let d=[...l.urls];for(let u of h.sharedMaps||[])this.sharedMaps.add(u);this.downloading=this.downloading.then(()=>this.download(d)),await xm(c,n),await h.loadUpperLevel?.(n,o)}finally{await h.dispose()}}async download(e){if(!cn())for(let i of e){await this.app.stage.untilQuiet();try{await(await zi(i,as)).arrayBuffer()}catch{}}}};var Zo=Object.keys(Ot).filter(t=>!Ot[t].floors),ob=t=>wh.base+t*wh.perFloor,lb=t=>{let e=Math.sin(t*91.7+4.1)*4375.5;return e-Math.floor(e)},cs=Ot.penthouse.floors,Sr=t=>cs.includes(t),ra=t=>Sr(t)?cs[0]:t,$o=t=>Sr(t)?"penthouse":t%2?"family":"library",ym=()=>0,Or={};for(let t=Mh;t<=bh;t++){let e=$o(t),i=Ot[e];if(Sr(t)){Or[t]={layoutId:e,freeCount:1,total:1,isAvailable:!0,area:i.area,priceMillions:i.priceMillions};continue}let r=Math.floor(lb(t)*5)%5;Or[t]={layoutId:e,freeCount:r>3?1:r,total:Zo.length,isAvailable:r>0,area:i.area,priceMillions:Math.round(ob(t)*i.area/100)/10}}Object.assign(Or[Zr],{freeCount:2,isAvailable:!0});var hs={};for(let t=Mh;t<=bh;t++){let e=Or[t];if(Sr(t)){hs[t]={penthouse:e};continue}let i=Zo.filter(a=>a!==e.layoutId),r=[e.layoutId,...i.slice(t%3),...i.slice(0,t%3)].slice(0,e.freeCount);hs[t]=Object.fromEntries(Zo.map(a=>[a,{layoutId:a,area:Ot[a].area,priceMillions:$p.includes(a)?null:e.priceMillions,isAvailable:r.includes(a)}]))}var ba=t=>Sr(t)?`${cs[0]}-й и ${cs[1]}-й этажи`:`${t}-й этаж`,Ko=t=>Sr(t)?cs.join("–"):t,Sm=t=>{let e=Or[t];return e.freeCount?e.total===Zo.length?`${e.freeCount} из ${e.total} `+(e.freeCount===1?"свободна":"свободны"):`${Ot[e.layoutId].name} свободен`:"Всё продано"},Jo=(t,e,i=$o(t))=>{let r=hs[t][i];return Sr(t)?`${r.area} м² и три террасы`:`${r.area} м² и терраса ${e} м²`};for(let[t,e]of Object.entries(Ot)){["name","summary","area"].filter(r=>!e[r]).length;for(let r of xa(t))ni[r]}var ye=t=>document.querySelector(t);var Mm=(t,e,i,r)=>{let a=t%10,n=t%100;return a===1&&n!==11?e:a>1&&a<5&&(n<12||n>14)?i:r},bm=t=>t.toFixed(1).replace(".",",")+" млн ₽";var Qo=class{constructor(e){this.app=e,this.chosenFinishes={},this.sides=Lf(e.orbit.azimuth),this.nearestDoor=null,this.actionUntil=0,this.heldPointers=new Set;for(let i of[ye("#apartment-card"),ye("#floor-slider")])i.addEventListener("pointerdown",r=>this.heldPointers.add(r.pointerId));for(let i of["pointerup","pointercancel"])addEventListener(i,r=>this.heldPointers.delete(r.pointerId));for(let i of["pointerdown","wheel","keydown"])addEventListener(i,()=>{this.actionUntil=performance.now()+1400},{passive:!0,capture:!0});addEventListener("blur",()=>this.heldPointers.clear())}layoutOf(e){return Sr(e)?"penthouse":this.sides.value}get entrance(){let e=xa(this.layoutOf(this.app.selectedFloor));return e.includes(this.nearestDoor)?this.nearestDoor:e[0]}get visit(){let e=this.app.selectedFloor;return{layoutId:this.layoutOf(e),entrance:this.entrance,floor:e}}updateDoor(){let{app:e}=this,i=this.entrance;return this.nearestDoor=wo(e.orbit.azimuth,xa(this.layoutOf(e.selectedFloor))),this.entrance!==i}paletteOf(e){return e==="penthouse"?"penthouse":"regular"}selectedFinish(e,i){let{app:r}=this;return r.loader.details[e]?.grid?0:this.chosenFinishes[this.paletteOf(e)]??ym(i)}unitOn(e){return hs[e][this.layoutOf(e)]}priceOn(e){return this.unitOn(e).priceMillions===null?"Цена по запросу":bm(this.unitOn(e).priceMillions)}terraceAreaOn(e){let{app:i}=this,r=i.loader.details[this.layoutOf(e)];return r?.grid?im(r,e):0}updateNearestApartment(e){let{app:i}=this;if(!window.READY||i.flights.isWaiting&&!i.input.drag&&!i.orbit.isTurning)return;let r=this.sides.update(i.orbit.azimuth,e,this.heldPointers.size>0);!this.heldPointers.size&&this.updateDoor()&&(i.flights.cancelWaiting(),e<this.actionUntil&&i.loader.schedulePreload()),!(!r||Sr(i.selectedFloor))&&(i.flights.cancelWaiting(),i.loader.cancel(),i.card.show(i.card.shownFloor||i.selectedFloor),i.framesToDraw=2,clearTimeout(i.loader.preloadTimer),(e<this.actionUntil||i.input.drag)&&(ye("#choice-status").textContent=ye("#card-summary").textContent,i.loader.schedulePreload()))}nearestAvailableFloor(){let{app:e}=this;for(let i=1;i<36;i++)for(let r of[e.selectedFloor+i,e.selectedFloor-i])if(Or[r]&&this.layoutOf(r)===this.layoutOf(e.selectedFloor)&&this.unitOn(r).isAvailable)return r;return 0}};var ii=(t,e,i)=>new F(t,e,i),cb=new Je,us=ii(0,1,0),ds=(t,e)=>new $t().setFromRotationMatrix(cb.lookAt(t,e,us));var el=class{constructor(e){this.app=e,this.defaultLanding={position:[1.5,.75],lookAt:[2.7,6.6,1.18]}}currentEntrance(){let{app:e}=this;return ni[e.selection.entrance]}landingView(){let{app:e}=this,i=e.loader.details[e.selection.layoutOf(e.selectedFloor)]?.entry;if(i)return i;let{landing:r,portraitLanding:a}=this.currentEntrance();return(e.stage.width/e.stage.height<.8?a:r)||e.roomViews.living||this.defaultLanding}welcomeView(){let{app:e}=this,{welcome:i,room:r}=this.currentEntrance(),a=i??r??this.roomAt(...this.landingView().position);if(typeof a=="string")return e.roomViews[a];let n=e.stage.width/e.stage.height<.8;return{...a,lookAt:n&&a.lookAtPortrait?a.lookAtPortrait:a.lookAt}}windowPoint(e=1.55){return this.toWorld(this.currentEntrance().x,this.currentEntrance().y,e)}lensToFov(e){let{app:i}=this;return i.stage.width/i.stage.height<.8?Math.max(78,2*Math.atan(18/e)*180/Math.PI):2*Math.atan(18*i.stage.height/(i.stage.width*e))*180/Math.PI}updateRoomViews(){let{app:e}=this,i=e.loader.details[e.selection.layoutOf(e.selectedFloor)];if(i.levels){e.roomViews=e.twoLevel.getRoomViews(i,e.stage.width/e.stage.height<.8);return}let r=e.stage.width/e.stage.height<.8,a={};for(let[h,d]of Object.entries(i.rooms))a[h]={...d,lookAt:r?d.lookAtPortrait:d.lookAt};let[n]=i.entry.position,s=Math.sign(n),o=i.facesCity?1:-1,l=i.facesCity?22:0,c=e.selection.terraceAreaOn(e.selectedFloor);a.terrace={name:"Терраса",description:`${c} м², ${i.facesCity?"вид на город":e.building.place.waterView}`,position:[n-s*6.6,l+o*.8],lookAt:[n-s*2.1,l+o*4,.8],lens:17},e.roomViews=a}toWorld(e,i,r){let{app:a}=this;return ii(e,Ct(a.selectedFloor)+r,11-i)}roomAt(e,i){let{app:r}=this;return r.navigation.roomAt?r.navigation.roomAt(e,i):r.navigation.levelRoomAt(e,i,r.navigation.updateZone(e,i))}};var tl=class{constructor(){this.mode="loading",this.selectedFloor=Zr,this.apartment=null,this.navigation=null,this.roomViews={},this.currentRoom="living",this.flight=null,this.isLeaving=!1,this.framesToDraw=2}setMode(e){e!==this.mode&&this.input?.cancelGesture(),this.mode=e,this.apartment?.doorBacks&&(this.apartment.doorBacks.visible=e==="apartment"),document.body.dataset.mode=e,this.framesToDraw=2,this.twoLevel.onModeChange(e)}useApartment(e){if(e.layoutId!==this.selection.layoutOf(this.selectedFloor))return;this.apartment&&this.apartment!==e&&this.apartment.soften(),this.apartment=e,ye("#finish-buttons").style.display=e.details.grid?"none":"",document.body.classList.toggle("single-level",!!e.details.grid),e.place(this.selectedFloor),this.navigation=_m(e.details,this.selectedFloor),this.viewpoints.updateRoomViews(),this.panel.renderRoomButtons(),this.panel.drawPlan();let i=this.selection.selectedFinish(e.layoutId,this.selectedFloor);e.finishIndex!==i&&e.finish(i,1),this.panel.finishIndex=i,this.panel.labelFinishes(),this.panel.markFinish(),this.framesToDraw=2}};var wm="assets/b4603d3e19/places/presnya/";function Em(t,e){return Promise.allSettled([t,e])}function Tm(t,e,i){let r={buildings:{value:1},streets:{value:1},trees:{value:1},plants:{value:1}};Object.assign(t,{uCity:r.buildings,uStreets:r.streets,uTrees:r.trees,uPlants:r.plants});let a=new Map,n=!1,s=!1,o;function l(u){u==="buildings"&&(n=!0),s&&!i&&(r[u].value=0,a.set(r[u],performance.now())),e()}function c(){if(!a.size)return;let u=performance.now();for(let[p,g]of a){let v=Math.min(1,(u-g)/650);p.value=v*v*(3-2*v),v===1&&a.delete(p)}a.size&&e()}function h(u){if(s)return;function p(){clearTimeout(o),s=!0,u()}n?p():o===void 0&&(o=setTimeout(p,1500))}function d(){clearTimeout(o),s=!0,a.clear()}return{show:l,beforeDraw:c,afterDraw:h,stop:d}}var xn=`
  void revealLayer(float share){
    if(share<1.){
      float threshold=fract(52.982 * fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.005837))));
      if(threshold>=share) discard;
    }
  }
`;var hb={i8:Int8Array,u8:Uint8Array,i16:Int16Array,u16:Uint16Array,u32:Uint32Array},ub=4;async function Am(t,e,i){let r={},a=0,n=performance.now();for(let{name:s,type:o,stride:l,count:c}of e){let h=new hb[o](c*l),d=h.BYTES_PER_ELEMENT;for(let u=0;u<l;u++){performance.now()-n>ub&&(await i(),n=performance.now());let p=0;for(let g=0;g<c;g++){let v=0;for(let f=0;f<d;f++)v|=t[a+f*c+g]<<8*f;p+=v>>>1^-(v&1),h[g*l+u]=p}a+=d*c}r[s]=h}return r}async function Rm(t,e){let i=await zi(`${t}place.json`);if(!i.ok)throw new Error(`${i.status} ${t}`);let r=await i.json();e.done("place");let[a,n]=ht?["phone","-phone/"]:["desktop","/"],s=r.buildings[a],o=await ns(`${t}ground/`,r.ground.size);e.done("ground");let l=[],c=(d,{size:u,sections:p})=>{let g=ns(t+d,u).catch(v=>{});return l.push(g),async v=>{let f=await g;return f?(await v(),Am(f,p,v)):null}},h=c(`buildings${n}`,s);return{...r,ground:await Am(o,r.ground.sections,()=>_a(0)),readStreets:c(`streets${n}`,r.streets[a]),cityFiles:Promise.all(l).then(()=>{}),async readBuildings(d){let u=await h(d);return u&&{parts:s.parts,...u}}}}function Yh(t,e,i=!1){let r=t.length,a=new Bi(1,1);a.translate(0,.5,0);let n=new Qn(a,new nt({uniforms:e,side:gt,alphaToCoverage:!0,vertexShader:`
          attribute vec3 aTree;
          uniform float uOpenFloor;
          varying vec2 vUv;
          varying vec3 vWorldPosition;
          varying float vTone;
          void main(){
            vec3 o=instanceMatrix[3].xyz;
            float w=length(instanceMatrix[0].xyz),h=length(instanceMatrix[1].xyz);
            vec2 e=cameraPosition.xz-o.xz,d=normalize(e);

            if(aTree.z>.5&&abs(aTree.z-uOpenFloor)<.5)w=h=0.;
            vec3 rt=vec3(d.y,0.,-d.x);
            vWorldPosition=o+rt*position.x*w*sign(aTree.y-.5)+vec3(0.,position.y*h,0.);
            vUv=vec2((aTree.x+uv.x*.98+.01)/5.,uv.y);
            vTone=fract(aTree.y*7.3);
            gl_Position=projectionMatrix*viewMatrix*vec4(vWorldPosition,1.);
          }
        `,fragmentShader:`
          varying vec2 vUv;
          varying vec3 vWorldPosition;
          varying float vTone;
          uniform sampler2D uPlantAtlas;
          uniform float uTrees,uPlants;
          ${xn}
          ${qt}
          void main(){
            vec4 t=texture2D(uPlantAtlas,vUv);
            float a=clamp((t.a-.5)/max(fwidth(t.a),.0001)+.5,0.,1.);
            if(a<.05)discard;
            revealLayer(${i?"uTrees":"uPlants"});
            vec3 c=pow(t.rgb,vec3(2.2));
            c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,.70)*vec3(1.08,.98,.92)*(.34+.26*vTone)*mix(.45,1.15,vUv.y);
            gl_FragColor=vec4(applyHaze(c,vWorldPosition-cameraPosition,4200.),a);
          }
        `}),r),s=new Ti,o=new Float32Array(r*3);t.forEach((v,f)=>{s.position.set(v[0],v[1],v[2]),s.scale.set(v[3],v[4],1),s.updateMatrix(),n.setMatrixAt(f,s.matrix),o.set([v[5],v[6],v[7]],f*3)});let l=new Dr(o,3),c=n.instanceMatrix.array.slice(),h=o.slice(),d=Array.from({length:r},(v,f)=>f),u=new Float32Array(r);a.setAttribute("aTree",l),n.frustumCulled=!1;let p=null,g=v=>{let f=Math.round(Math.atan2(v.x,v.z)*12/Math.PI)+(Math.hypot(v.x,v.z)<60?100:0);if(f===p)return;p=f;for(let y=0;y<r;y++)u[y]=(c[y*16+12]-v.x)**2+(c[y*16+14]-v.z)**2;d.sort((y,M)=>u[y]-u[M]);let m=n.instanceMatrix.array;for(let y=0;y<r;y++){let M=d[y];m.set(c.subarray(M*16,M*16+16),y*16),o[y*3]=h[M*3],o[y*3+1]=h[M*3+1],o[y*3+2]=h[M*3+2]}n.instanceMatrix.needsUpdate=l.needsUpdate=!0};return n.visible=!1,{mesh:n,sort:g}}function Cm(t,e,i){let r=To(77),a=[],n=[];for(let u=2;u<=36;u++)for(let p of ea(u)){if(i&&p>20&&r()<.4)continue;let[g,v,f]=xr(p,u,.36);n.push([g,Ct(u)+.2,v,f,u]);for(let m of[-.52,0,.52]){let y=.55+r()*.42;a.push([g+Math.cos(f)*m,Ct(u)+.36,v-Math.sin(f)*m,y*1.2,y,r()<.45?3:4,r(),u])}}let{mesh:s,sort:o}=Yh(a,e);t.add(s),t.userData.plants=s,t.userData.sortPlants=o;let l=new Mi(1.7,.48,.38),c=new Qn(l,new nt({uniforms:e,vertexShader:`
          attribute float aFloor;
          uniform float uOpenFloor;
          varying vec3 vWorldPosition,vNormal;
          void main(){
            vec4 w=instanceMatrix*vec4(position*(abs(aFloor-uOpenFloor)<.5?0.:1.),1.);
            vNormal=normalize(mat3(instanceMatrix)*normal);
            vWorldPosition=w.xyz;
            gl_Position=projectionMatrix*viewMatrix*w;
          }
        `,fragmentShader:`
          varying vec3 vWorldPosition,vNormal;
          ${qt}
          void main(){
            vec3 N=normalize(vNormal);
            vec3 c=vec3(.36,.30,.24)*(vec3(.075,.07,.095)+.05*N.y+vec3(.62,.27,.15)*max(dot(N,normalize(vec3(-.6,.075,.8))),0.)+vec3(.30,.18,.09));
            gl_FragColor=vec4(applyHaze(c,vWorldPosition-cameraPosition,5200.),1.);
          }
        `}),n.length),h=new Ti,d=new Float32Array(n.length);n.forEach((u,p)=>{h.position.set(u[0],u[1],u[2]),h.rotation.set(0,u[3],0),h.scale.set(1,1,1),h.updateMatrix(),c.setMatrixAt(p,h.matrix),d[p]=u[4]}),l.setAttribute("aFloor",new Dr(d,1)),c.frustumCulled=!1,t.add(c)}var db={ground:12,streets:13,site:14};function il(t,e,i){let r=new ct;r.setAttribute("aPoint",new _t(e[`${t}Points`],2)),r.setAttribute("aMarks",new _t(e[`${t}Marks`],4)),r.setIndex(new _t(e[`${t}Index`],1));let a=new $e(r,i);return a.frustumCulled=!1,a.renderOrder=db[t],a}var Zh=(t,e=!1)=>new nt({uniforms:t,side:gt,depthWrite:!1,vertexShader:`
        attribute vec2 aPoint;
        attribute vec4 aMarks;
        uniform float uGrid;
        varying vec3 vWorldPosition;
        varying vec4 vMarks;
        void main(){
          vWorldPosition=vec3(aPoint.x*uGrid,0.,aPoint.y*uGrid);
          vMarks=vec4(aMarks.x,aMarks.y*.01-1.,aMarks.z*.1,aMarks.w*.25);
          gl_Position=projectionMatrix*viewMatrix*vec4(vWorldPosition,1.);
        }
      `,fragmentShader:`
        varying vec3 vWorldPosition;
        varying vec4 vMarks;
        uniform float uHaze,uEdge,uTime;
        ${e?xn+"uniform float uStreets;":""}
        ${_r}
        ${qt}
        float grid(vec2 p,float n){
          vec2 q=abs(fract(p/n)-.5)*n,w=fwidth(p)+.001,l=1.-smoothstep(vec2(.03),vec2(.03)+w,n*.5-q);
          return max(l.x,l.y)*clamp(.10/max(w.x,w.y),0.,1.);
        }

        vec4 traffic(vec2 p,vec3 V,float across,float halfWidth,float along,float isOneWay,float px){
          vec2 a=dFdx(p),b=dFdy(p);
          float da=dFdx(along),db=dFdy(along),area=a.x*b.y-a.y*b.x;
          vec2 forward=normalize(vec2(da*b.y-db*a.y,db*a.x-da*b.x)*sign(area)+1e-6);

          float side=across*halfWidth,direction=mix(sign(side+.001),1.,isOneWay),place=mix(abs(side),side+halfWidth,isOneWay),lane=floor(place/3.5);
          float s=along*direction-uTime*(10.+lane*1.7),id=floor(s/27.),h=hash21(vec2(id,lane+halfWidth*7.+direction*31.)),kind=fract(h*41.);
          float x=(fract(s/27.)-.5)*27.-(h-.5)*16.,y=place-(lane+.5)*3.5;
          float has=step(h,.40)*step(abs(side),halfWidth-1.2),towards=step(dot(forward*direction,V.xz),0.),size=max(.30,px*.6);
          float end=x-mix(-2.1,2.1,towards),spread=abs(y)-.62;
          float lamp=exp(-(end*end+spread*spread)/(size*size))*min(1.,.5/size);
          float beam=towards*exp(-max(end,0.)*.16-y*y*.35)*step(0.,end)*.10;

          float body=has*(1.-smoothstep(2.15,2.15+px,abs(x)))*(1.-smoothstep(.88,.88+px,abs(y)))*(1.-smoothstep(1.,2.6,px));
          float cabin=(1.-smoothstep(1.05,1.25,abs(x+.25)))*step(abs(y),.72);
          vec3 paint=mix(mix(vec3(.018),vec3(.16,.155,.15),step(.45,kind)),vec3(.10,.016,.012),step(.9,kind));
          vec3 car=mix(paint,vec3(.012,.014,.02),cabin)*body;
          return vec4(car+has*(mix(vec3(1.5,.09,.05),vec3(2.2,1.85,1.4),towards)*lamp+vec3(1.,.82,.6)*beam*(1.-body)),body);
        }
        void main(){
          vec3 V=vWorldPosition-cameraPosition;
          vec2 p=vWorldPosition.xz;
          float layer=floor(vMarks.x+.5),r=length(p),px=fwidth(p.x)+fwidth(p.y);
          float near=clamp(1.-px*.25,0.,1.),fine=mix(.5,valueNoise(p*1.9),near),big=valueNoise(p*.021),mid=valueNoise(p*.09);
          vec3 c;
          if(layer<.5){

            c=mix(vec3(.046,.043,.043),vec3(.022,.031,.015),smoothstep(.34,.54,mid*.6+big*.4));
            c*=.8+.4*fine;
          }
          else if(layer<1.5)c=vec3(.021,.031,.014)*(.65+.5*fine+.45*mid);
          else if(layer<2.5||layer>6.5){
            float half_=vMarks.z,o=abs(vMarks.y)*half_,aa=fwidth(vMarks.y*half_)+.02;
            c=vec3(.040,.038,.041)*(.86+.24*fine);

            float wide=step(4.4,half_),k=clamp(.16/aa,0.,1.);
            c+=vec3(.17,.16,.145)*k*wide*((1.-smoothstep(.07,.07+aa,abs(o-half_+.5)))*.7+(1.-smoothstep(.07,.07+aa,abs(mod(o,3.5)-1.75+1.75*step(half_,5.)))) *step(.5,fract(vMarks.w/8.))*step(o,half_-1.));

            float s=(fract(vMarks.w/32.)-.5)*32.,pool=mix(3.2*exp(-(s*s*.012+o*o*.02)),1.25,clamp(px/9.,0.,1.));
            c+=c*vec3(1.,.60,.30)*pool*mix(.55,1.4,wide);
            if(wide>.5){
              vec4 car=traffic(p,V,vMarks.y,half_,vMarks.w,step(6.5,layer),px);
              c=c*(1.-car.a)+car.rgb;
            }
          }
          else if(layer<3.5){
            c=vec3(.112,.097,.083)*(.82+.24*fine);
            c*=1.-.34*grid(p,1.2);
            c*=1.+.9*exp(-r*.012);
          }
          else if(layer<4.5){
            vec3 v=normalize(V);
            c=vec3(.006,.010,.014)+sampleSky(normalize(vec3(v.x,abs(v.y)+.03,v.z)),3.)*(.04+.7*pow(1.-clamp(-v.y,0.,1.),4.));
          }
          else if(layer<5.5){
            c=vec3(.150,.126,.106)*(.86+.22*fine+.10*mid);
            c*=1.-.38*grid(p,2.4);
          }
          else c=vec3(.050,.043,.040)*(.8+.4*fine);

          float hall=max(length(max(abs(p)-vec2(13.,11.),0.)),0.);
          c+=c*vec3(1.,.62,.34)*5.5*exp(-hall*.15);
          float D=length(V);
          c=applyHaze(c,V,uHaze);
          vec3 d=normalize(vec3(V.x,.015*D,V.z));
          c=mix(c,sampleSky(d,4.)*.74,smoothstep(uEdge*.62,uEdge*.96,r));
          ${e?"revealLayer(uStreets);":""}
          gl_FragColor=vec4(c,1.);
        }
      `});function Pm(t,e){let i=new go;i.setAttribute("position",new ke([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),i.setAttribute("aLamp",new Dr(t,4)),i.instanceCount=t.length/4;let r=new $e(i,new nt({uniforms:e,side:gt,transparent:!0,depthWrite:!1,vertexShader:`
        attribute vec4 aLamp;
        uniform float uPixelSize,uGrid;
        varying vec2 vLampPoint;
        varying float vHeight,vPixelSize;
        varying vec3 vWorldPosition;
        void main(){
          vec3 foot=vec3(aLamp.x*uGrid,0.,aLamp.y*uGrid);
          vec2 e=cameraPosition.xz-foot.xz,d=normalize(e);
          float h=aLamp.z*.1;
          vPixelSize=length(cameraPosition-foot)*uPixelSize;
          float w=max(1.5,vPixelSize*2.6);
          vHeight=h;
          vLampPoint=vec2(position.x*w,position.y*(h+w));
          vWorldPosition=foot+vec3(d.y,0.,-d.x)*vLampPoint.x+vec3(0.,vLampPoint.y,0.);
          gl_Position=projectionMatrix*viewMatrix*vec4(vWorldPosition,1.);
        }
      `,fragmentShader:`
        varying vec2 vLampPoint;
        varying float vHeight,vPixelSize;
        varying vec3 vWorldPosition;
        uniform float uHaze,uStreets;
        ${qt}
        void main(){
          float r=length(vLampPoint-vec2(0.,vHeight)),s=max(.16,vPixelSize*.8);
          float core=1.-smoothstep(s*.6,s*1.3,r),glow=exp(-r*r*2.2)*.16;
          float pole=(1.-smoothstep(.05,.05+vPixelSize,abs(vLampPoint.x)))*step(vLampPoint.y,vHeight)*clamp(.10/vPixelSize,0.,1.);
          glow*=1.-.85*pole;
          float a=clamp(core*clamp(.16/s,.30,1.)+glow+pole*.9,0.,1.);
          gl_FragColor=vec4(mix(vec3(.05,.045,.045),vec3(3.2,1.95,.95),clamp((core+glow)/max(a,.001),0.,1.)),a*uStreets*exp(-length(vWorldPosition-cameraPosition)/uHaze));
        }
      `}));return r.frustumCulled=!1,r}var pb=0,fb=3,Lm=`
  uniform float uHaze,uCity;
  ${xn}
  const vec3 SUN=normalize(vec3(-.60,.075,.80));
  vec3 lightOutdoors(vec3 color,vec3 n,float y){
    float facing=.5+.5*dot(n.xz,SUN.xz),lit=max(dot(n,SUN),0.)*smoothstep(4.,34.,y);
    vec3 ambient=vec3(.112,.107,.136)+vec3(.085,.052,.030)*facing+vec3(.150,.140,.158)*max(n.y,0.);
    return color*(ambient*mix(.55,1.,smoothstep(0.,14.,y))+vec3(.74,.39,.22)*lit);
  }
`,mb=`
  attribute vec4 aEnds,aHeights,aPaint,aMarks;
  uniform float uGrid;
  varying vec2 vUv;
  varying vec3 vWorldPosition;
  varying vec3 vNormal,vColor;
  varying vec4 vHouse;
  void main(){
    vec2 a=aEnds.xy*uGrid,b=aEnds.zw*uGrid,d=b-a;
    float l=length(d),base=aHeights.x*.1-10.,top=mix(aHeights.y,aHeights.z,position.x)*.1-10.;
    vWorldPosition=vec3(mix(a.x,b.x,position.x),mix(base,top,position.y),mix(a.y,b.y,position.x));
    vNormal=vec3(d.y,0.,-d.x)/max(l,.01);
    vUv=vec2(aHeights.w*.1+position.x*l,vWorldPosition.y);
    vColor=aPaint.rgb*aPaint.rgb;
    vHouse=vec4(aPaint.a*255.,aMarks.x,max(aHeights.y,aHeights.z)*.1-10.,base);
    gl_Position=projectionMatrix*viewMatrix*vec4(vWorldPosition,1.);
  }
`,gb=`
  varying vec2 vUv;
  varying vec3 vWorldPosition;
  varying vec3 vNormal,vColor;
  varying vec4 vHouse;
  ${_r}
  ${qt}
  ${Lm}

  float band(float x,float a,float b,float w){
    return clamp((min(x+w*.5,b)-max(x-w*.5,a))/w,0.,1.);
  }
  void main(){
    vec3 V=vWorldPosition-cameraPosition,v=normalize(V),n=normalize(vNormal);
    float kind=floor(vHouse.x+.5),seed=floor(vHouse.y+.5),top=vHouse.z,y=vUv.y;
    vec2 w=max(fwidth(vUv),vec2(.01));

    vec2 size=kind<.5?vec2(3.,3.7):kind<1.5?vec2(3.2,3.):kind<2.5?vec2(2.9,3.25):kind<3.5?vec2(2.7,3.5):vec2(5.6,4.4);
    vec4 hole=kind<.5?vec4(.02,.98,.17,1.):kind<1.5?vec4(.22,.78,.30,.82):kind<2.5?vec4(.27,.73,.27,.80):kind<3.5?vec4(.28,.72,.24,.80):vec4(.2,.8,.46,.74);

    float r1=fract(seed*.137),r2=fract(seed*.271),r3=fract(seed*.419);
    if(kind<.5){
      size=vec2(mix(1.5,4.2,r1),mix(3.5,4.1,r2));
      hole=vec4(.02,.98,mix(.06,.34,r3),1.);
    }
    vec2 p=vUv/size,id=floor(p),q=fract(p),pw=w/size;
    float far=smoothstep(.45,1.5,max(pw.x,pw.y));
    float window=band(q.x,hole.x,hole.y,pw.x)*band(q.y,hole.z,hole.w,pw.y);
    window=mix(window,(hole.y-hole.x)*(hole.w-hole.z),far);

    window*=1.-smoothstep(top-1.2,top-.7,y);
    float isStone=step(4.5,kind);
    window*=1.-isStone;
    if(kind>3.5)window*=step(.45,hash21(vec2(seed,3.7)));

    float facing=clamp(-dot(v,n),0.,1.);
    float reveal=0.;
    if(kind>.5){
      float open=smoothstep(.02,.34,facing);
      reveal=window*(1.-open);
      window*=open;
    }
    float h=hash21(id+seed*vec2(1.37,2.11)),h2=hash21(id.yx*1.7+seed),share=kind<.5?.16:kind>3.5?.08:.24;

    if(kind<.5)h=mix(h,hash21(vec2(floor(p.x/5.),id.y)+seed),.65);
    float lit=mix(step(h,share),share,far);

    vec3 lamp=mix(vec3(.80,.36,.12),kind<.5?vec3(.60,.50,.36):vec3(.82,.52,.27),h2)*(.22+.78*h2*h2);
    float curtain=step(.55,fract(h2*7.3))*step(fract(h2*3.1),q.x);
    lamp*=mix(1.,(.55+.6*q.y)*mix(1.,.55,curtain),1.-far);
    lamp=mix(lamp,vec3(.70,.37,.16)*.55,far);

    vec3 wall=vColor*(.86+.2*valueNoise(vUv*vec2(.13,.21)+seed));

    float seam=band(q.y,.0,.055,pw.y);
    if(kind<4.5)wall*=1.-.22*mix(seam,.055,far);
    if(kind>4.5)wall*=1.-.25*band(fract(y/.8),.0,.06,w.y/.8)-.2*band(fract(vUv.x/1.6),.0,.03,w.x/1.6);
    wall*=mix(1.,.72,step(y,4.2)*step(1.5,kind)*(1.-isStone));
    vec3 c=lightOutdoors(wall,n,y);
    c*=1.-.35*band(y,top-.9,top-.45,w.y)*(1.-isStone);

    float F=.05+.70*pow(1.-facing,5.);
    vec3 r=reflect(v,n);
    r.y=abs(r.y)+.02;
    vec3 sky=sampleSky(normalize(r),kind<.5?2.:4.);
    float glassy=kind<.5?mix(.30,.62,r2)+.45*F:.18+.45*F;
    vec3 pane=vColor*.05+vec3(.008,.010,.014)+sky*glassy*(kind<.5?mix(vec3(1.),vColor*2.6,.62):vec3(.8));
    pane*=mix(.45,1.,smoothstep(0.,40.,y));
    pane+=lamp*lit*(kind<.5?.7:1.);
    if(kind<.5){
      float mullion=band(fract(p.x*2.),.0,.07,pw.x*2.);
      pane*=1.-.45*mix(mullion,.07,far);

      float fin=step(.55,r1)*band(fract(vUv.x/mix(6.,14.,r3)),.0,.10,w.x/mix(6.,14.,r3)),belt=step(r1,.35)*band(fract(y/mix(38.,62.,r2)),.0,.07,w.y/50.);
      pane=mix(pane,lightOutdoors(mix(vColor*1.3,vec3(.42),.4),n,y)+sky*.10,max(fin*.85,belt*.75));
      c=lightOutdoors(vColor*.35,n,y)+sky*.06;
    }
    c=mix(c*(1.-.72*reveal),pane,window);

    if(kind<3.5&&vHouse.w<1.){
      float shop=band(y,.7,3.3,w.y)*band(fract(vUv.x/5.4),.10,.90,w.x/5.4),open=step(hash21(vec2(floor(vUv.x/5.4),seed)),.42);
      c=mix(c,mix(vec3(.02,.022,.03),vec3(.95,.55,.26),open*.62),shop*.8);
    }
    revealLayer(uCity);
    gl_FragColor=vec4(applyHaze(c,V,mix(18.,uHaze,uCity)),1.);
  }
`,vb=`
  attribute vec4 aPoint,aPaint;
  attribute vec3 aNormal;
  uniform float uGrid;
  varying vec3 vWorldPosition;
  varying vec3 vNormal;
  varying vec4 vPaint;
  void main(){
    vWorldPosition=vec3(aPoint.x*uGrid,aPoint.y*.1-10.,aPoint.z*uGrid);
    vNormal=aNormal;
    vPaint=vec4(aPaint.rgb*aPaint.rgb,aPaint.a*255.);
    gl_Position=projectionMatrix*viewMatrix*vec4(vWorldPosition,1.);
  }
`,xb=`
  varying vec3 vWorldPosition;
  varying vec3 vNormal;
  varying vec4 vPaint;
  ${_r}
  ${qt}
  ${Lm}
  void main(){
    vec3 V=vWorldPosition-cameraPosition,n=normalize(vNormal);
    float kind=floor(vPaint.a+.5),px=fwidth(vWorldPosition.x)+fwidth(vWorldPosition.z);
    vec2 p=vWorldPosition.xz;
    vec3 c=mix(vPaint.rgb,vec3(dot(vPaint.rgb,vec3(.33))),.55*step(kind,4.5)*step(.95,n.y))*(.82+.3*valueNoise(p*.35));

    float isRoof=step(.95,n.y)*step(kind,4.5),k=clamp(1.-px*.35,0.,1.);

    vec2 a=abs(fract(p/vec2(1.1,9.))-.5)*vec2(1.1,9.),w=fwidth(p)+.01;
    float sheet=max(1.-smoothstep(.02,.02+w.x,.55-a.x),1.-smoothstep(.03,.03+w.y,4.5-a.y))*clamp(.12/max(w.x,w.y),0.,1.);
    vec2 cell=fract(p/vec2(13.,9.)),id=floor(p/vec2(13.,9.));
    float has=step(.62,hash21(id)),inBox=has*step(.30,cell.x)*step(cell.x,.62)*step(.32,cell.y)*step(cell.y,.68),shade=has*step(.62,cell.x)*step(cell.x,.70)*step(.32,cell.y)*step(cell.y,.68);
    c*=1.+isRoof*k*(.16*inBox*(hash21(id+3.)-.4)-.5*shade-.18*sheet-.22*step(.62,valueNoise(p*.13)));
    c+=isRoof*k*vec3(.55,.36,.18)*inBox*step(.90,hash21(id+7.))*.35;
    c=lightOutdoors(c,n,vWorldPosition.y);
    if(kind>5.5)c+=sampleSky(reflect(normalize(V),n),3.)*vec3(1.,.74,.36)*.55;
    revealLayer(uCity);
    gl_FragColor=vec4(applyHaze(c,V,mix(18.,uHaze,uCity)),1.);
  }
`,rl=(t,e,i)=>new Dr(t,e,i);function _b({wallEnds:t,wallHeights:e,wallPaint:i,wallMarks:r},a,n){let s=new go,o=l=>l.subarray(a*4,(a+n)*4);return s.setAttribute("position",new ke([0,0,0,1,0,0,1,1,0,0,1,0],3)),s.setIndex([1,0,3,1,3,2]),s.setAttribute("aEnds",rl(o(t),4)),s.setAttribute("aHeights",rl(o(e),4)),s.setAttribute("aPaint",rl(o(i),4,!0)),s.setAttribute("aMarks",rl(o(r),4)),s.instanceCount=n,s}function yb(t,e,i,r,a){let n=new ct,s=o=>o.subarray(e*4,(e+i)*4);return n.setAttribute("aPoint",new _t(s(t.solidPoints),4)),n.setAttribute("aPaint",new _t(s(t.solidPaint),4,!0)),n.setAttribute("aNormal",new _t(s(t.solidNormals),4,!0)),n.setIndex(new _t(t.solidIndex.subarray(r,r+a),1)),n}function Sb(t,...e){let i=new _i,r=new F;for(let[a,n,s,o]of e)for(let l=0;l<a.length;l+=4)i.expandByPoint(r.set(a[l+n]*t,s===null?0:a[l+s]*.1-10,a[l+o]*t));return i.isEmpty()?new Di:(i.max.y=Math.max(i.max.y,400),i.getBoundingSphere(new Di))}async function Im(t,e,i,r){let a=[[mb,gb],[vb,xb]].map(([h,d])=>new nt({uniforms:i,vertexShader:h,fragmentShader:d})),n=[],s=[],[o,l,c]=[0,0,0];for(let[h,d]of e.parts.entries()){await r();let u=_b(e,o,d.walls),p=yb(e,l,d.solidPoints,c,d.solidIndex),g=u.attributes.aEnds.array,v=Sb(t.grid,[g,0,null,1],[p.attributes.aPoint.array,0,1,2]);[u,p].forEach((f,m)=>{f.boundingSphere=v;let y=new $e(f,a[m]);y.renderOrder=fb,n.push(y),h===pb&&s.push(y)}),o+=d.walls,l+=d.solidPoints,c+=d.solidIndex}return{meshes:n,reflected:s}}function Dm({wallEnds:t,wallHeights:e},i){let r=new Map;for(let a=0;a<t.length;a+=4){let n=e[a+2]>e[a+1]?1:0,s=t[a+2*n]*i,o=t[a+2*n+1]*i,l=e[a+1+n]/10-10,c=Math.floor(s/80)*65536+Math.floor(o/80),h=r.get(c);(!h||h.h<l)&&r.set(c,{point:[s,o,0,0],h:l})}return[...r.values()]}function Fm(t,e,i,r,a,n){let[s,o]=e,c=t([-s*400,-o*400,0,0],0)[1]*a-n;if(!i)return c;for(let{point:h,h:d}of i){let u=-(h[0]*s+h[1]*o);if(u<0)continue;let p=h[0]*o-h[1]*s;if(p<-900||p>u*.55+2600)continue;let[g,v]=t(h,d),f=Math.max(0,Math.abs(g*a-r)-14);c=Math.min(c,v*a-n+f*f/(a*100))}return c}function Om({ground:{waterPoints:t,waterIndex:e},grid:i,waterLevel:r}){let a=new er,n=new Float64Array(t.length/2),s=new Float64Array(n.length);for(let u=0;u<n.length;u++)n[u]=t[u*2]*i,s[u]=t[u*2+1]*i;let o=new Float64Array(18),l=new Float64Array(18),c=new Uint8Array(n.length),h=.01,d=new Uint8Array(n.length);for(let u of e)d[u]=1;return u=>{let{planes:p}=a.setFromProjectionMatrix(u),g=63;for(let v=0;v<n.length;v++){let f=0;for(let m=0;m<6;m++){let{normal:y,constant:M}=p[m];y.x*n[v]+y.y*r+y.z*s[v]+M<-h&&(f|=1<<m)}if(!f&&d[v])return!0;c[v]=f,g&=f}if(g)return!1;for(let v=0;v<e.length;v+=3){let f=e[v],m=e[v+1],y=e[v+2];if(c[f]&c[m]&c[y])continue;o[0]=n[f],o[1]=s[f],o[2]=n[m],o[3]=s[m],o[4]=n[y],o[5]=s[y];let M=6;for(let{normal:_,constant:b}of p){let w=_.y*r+b+h,C=0,x=o[M-2],S=o[M-1],I=_.x*x+_.z*S+w;for(let D=0;D<M;D+=2){let z=o[D],N=o[D+1],U=_.x*z+_.z*N+w;if(I<0!=U<0){let V=I/(I-U);l[C++]=x+(z-x)*V,l[C++]=S+(N-S)*V}U>=0&&(l[C++]=z,l[C++]=N),x=z,S=N,I=U}if(!C){M=0;break}M=C;let L=o;o=l,l=L}if(M)return!0}return!1}}var Mb=ht?[512,256]:[1024,512];function Nm(t,e){let{waterPoints:i,waterIndex:r}=t.ground,a=new ct;a.setAttribute("aPoint",new _t(i,2)),a.setIndex(new _t(r,1));let n=new bt(...Mb,{samples:4,type:Bt,generateMipmaps:!0,minFilter:Qt}),s=new Je;Object.assign(e,{uMirror:{value:n.texture},uMirrorMatrix:{value:s}});let o=new $e(a,new nt({uniforms:e,side:gt,depthWrite:!1,vertexShader:`
        attribute vec2 aPoint;
        uniform float uGrid,uWaterLevel;
        varying vec3 vWorldPosition;
        void main(){
          vWorldPosition=vec3(aPoint.x*uGrid,uWaterLevel,aPoint.y*uGrid);
          gl_Position=projectionMatrix*viewMatrix*vec4(vWorldPosition,1.);
        }
      `,fragmentShader:`
        varying vec3 vWorldPosition;
        uniform float uTime,uHaze;
        uniform sampler2D uMirror;
        uniform mat4 uMirrorMatrix;
        ${_r}
        ${qt}
        void main(){
          vec3 V=vWorldPosition-cameraPosition,v=normalize(V);
          float px=fwidth(vWorldPosition.x)+fwidth(vWorldPosition.z);

          float t=uTime*.5,k=1./(1.+px*.55),kb=1./(1.+px*.09);
          vec2 p=vWorldPosition.xz*.40;
          float gust=.55+.9*smoothstep(.30,.72,valueNoise(vWorldPosition.xz*vec2(.011,.017)+t*.03));
          mat2 m1=mat2(.80,.60,-.60,.80),m2=mat2(.28,-.96,.96,.28);
          vec2 p1=(m1*p)*vec2(.62,1.9)+t*vec2(.5,.9),p2=(m2*p)*vec2(1.5,3.9)-t*vec2(.7,1.3),p3=(m1*m2*p)*vec2(4.6,8.5)+t*1.9;
          vec2 s=(vec2(valueNoise(p1)-.5,valueNoise(p1+17.3)-.5)*vec2(.040,.064)+vec2(valueNoise(p2)-.5,valueNoise(p2+9.1)-.5)*vec2(.044,.068)+vec2(valueNoise(p3)-.5,valueNoise(p3+5.7)-.5)*.060/(1.+px*1.6))*k*gust+vec2(valueNoise(m2*vWorldPosition.xz*.045+t*.16)-.5,valueNoise(m1*vWorldPosition.xz*.05+9.-t*.13)-.5)*.018*kb;
          vec3 n=normalize(vec3(s.x,1.,s.y)),r=reflect(v,n);
          r.y=max(abs(r.y),.004);
          r=normalize(r);
          float F=.03+.97*pow(clamp(1.+dot(v,n),0.,1.),4.2),rough=1.-k;
          vec3 rf=sampleSky(normalize(vec3(r.x,r.y+.05*rough,r.z)),4.9-.4*rough)*.96;

          float az=dot(normalize(r.xz),normalize(vec2(-.60,.80)));
          rf+=vec3(2.1,.86,.30)*pow(max(az,0.),260.)*exp(-pow(abs(r.y-.075)*6.,1.5))*.55;

          vec4 m=uMirrorMatrix*vec4(vWorldPosition+r*mix(45.,160.,rough),1.);
          vec2 uv=m.xy/m.w;
          vec4 a=vec4(0.);
          for(int i=0;i<3;i++)a+=textureLod(uMirror,uv+vec2(0.,(float(i)-1.)*(.004+.012*rough)),1.+1.6*rough);
          a/=3.;
          rf=mix(rf,a.rgb/max(a.a,.001),clamp(a.a,0.,1.)*.94);

          vec3 ir=1./r,b1v=(vec3(-15.5,0.,-13.5)-vWorldPosition)*ir,b2v=(vec3(15.5,138.,13.5)-vWorldPosition)*ir;
          vec3 mn=min(b1v,b2v),mx=max(b1v,b2v);
          float tn=max(mn.x,max(mn.y,mn.z)),tf2=min(mx.x,min(mx.y,mx.z));
          if(tn<tf2&&tn>0.){
            vec3 hp=vWorldPosition+r*tn;
            float fy=(hp.y-6.6)/3.6,al=(abs(hp.z)>13.4?hp.x:hp.z)/5.;
            float rl=mix(step(hash21(vec2(floor(al),floor(fy))),.66),.66,clamp(px*.6,0.,1.)),fw=clamp(px*.5,0.,1.);
            float bd=mix(smoothstep(.0,.16,fract(fy))*(1.-smoothstep(.9,1.,fract(fy))),.8,fw);
            vec3 tw=mix(vec3(.10,.07,.07),vec3(.80,.42,.18)*mix(.10,1.,rl),bd)+vec3(.9,.45,.2)*.4*(1.-bd);
            rf=mix(rf,tw,.80*smoothstep(0.,15.,tf2-tn)*(.22+.78*exp(-max(hp.y,0.)/42.)));
          }
          vec3 wc=vec3(.012,.018,.022)+rf*(F*.92+.03);
          gl_FragColor=vec4(applyHaze(wc,V,uHaze),1.);
        }
      `}));return o.frustumCulled=!1,o.renderOrder=11,{mesh:o,updateMirror:bb(t,n,s,e.uPixelSize)}}function bb(t,e,i,r){let{waterLevel:a}=t,n=Om(t),s=new qr,o=new Jr,l=new Je,c=new Je,h=!1,d=0,u=new tt;return{add(...p){for(let{geometry:g,material:v}of p){let f=new $e(g,v);f.frustumCulled=!1,s.add(f)}h=!1},render(p,g){if(g.updateMatrixWorld(),l.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),h&&l.equals(c)&&r.value===d||!n(l))return;let v=r.value;o.aim(g,a,i);let f=p.getRenderTarget(),m=p.getClearAlpha();p.getClearColor(u);let{autoClear:y}=p;h=!1;try{p.setClearColor(0,0),p.setRenderTarget(e),p.autoClear=!0,r.value=2*Math.tan(g.fov*Math.PI/360)/e.height,p.render(s,o.camera),c.copy(l),d=v,h=!0}finally{r.value=v,p.autoClear=y,p.setRenderTarget(f),p.setClearColor(u,m)}}}}function wb({grid:t},{trees:e},i){let r=[];for(let n=0;n<e.length;n+=4){let[s,o,l,c]=e.subarray(n,n+4),h=l/10,d=Math.abs(s*31+o*17)%97/97;r.push([s*t,-.1,o*t,h*.95,h,c,d,0])}let{mesh:a}=Yh(r,i,!0);return a.renderOrder=4,a}function Um(t,e){Object.assign(e,{uGrid:{value:t.grid},uHaze:{value:t.haze},uEdge:{value:t.edge},uWaterLevel:{value:t.waterLevel}});let i=new Nt,r=Nm(t,e),a=Zh(e);return i.add(il("ground",t.ground,a),il("site",t.ground,a),r.mesh),{group:i,async createStreets(n){let s=await t.readStreets(n);return s?(await n(),{roads:il("streets",s,Zh(e,!0)),lamps:Pm(s.lamps,e),trees:wb(t,s,e)}):null},reflect:(...n)=>r.updateMirror.add(...n),async createBuildings(n){let s=await t.readBuildings(n);return s&&(t.roofs=Dm(s,t.grid)),s&&Im(t,s,e,n)},beforeDraw:(n,s)=>r.updateMirror.render(n,s)}}function Bm(t,e,i){let r=new bt(e,e/2,{...tr(t),generateMipmaps:!0,minFilter:Qt,magFilter:Lt,wrapS:Ii,depthBuffer:!1}),a=new $e(new Bi(2,2),new nt({vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",uniforms:{uPhotoSunset:{value:i&&i[0]},uPhotoEast:{value:i&&i[1]}},fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D uPhotoSunset,uPhotoEast;
        ${Df}
        vec3 lin(vec3 c){
          c=pow(c,vec3(2.2));
          float l=dot(c,vec3(.25,.6,.15));
          return mix(vec3(l),c,.88)*vec3(1.05,1.,.95);
        }

        vec3 photo(vec3 d){
          float ph=atan(d.z,d.x)-atan(SUN_DIRECTION.z,SUN_DIRECTION.x);
          ph=mod(ph+3.14159265,6.2831853)-3.14159265;
          float el=asin(clamp(d.y,0.,1.)),v=clamp(el/1.13,0.,1.),y=.004+.99*pow(v,.92);
          float ua=ph/3.62+.5,pb=mod(ph+6.2831853,6.2831853)-3.14159265,ub=pb/4.20+.5;
          vec3 A=lin(texture2D(uPhotoSunset,vec2(clamp(ua,.002,.998),y)).rgb),B=lin(texture2D(uPhotoEast,vec2(clamp(ub,.002,.998),y)).rgb);
          float k=smoothstep(1.06,1.76,abs(ph)+.16*(fractalNoise(vec2(ph*3.,el*5.))-.5));
          vec3 c=mix(A,B,k);
          float s=max(dot(d,SUN_DIRECTION),0.);
          c*=1.+1.4*pow(s,6.)*smoothstep(.25,.8,dot(c,vec3(.33)));
          vec3 z=mix(lin(textureLod(uPhotoSunset,vec2(.5,.97),7.).rgb),lin(textureLod(uPhotoEast,vec2(.5,.97),7.).rgb),.5+.5*sin(ph*.5)*sin(ph*.5));
          return mix(c,z,smoothstep(.70,1.,v))*.80;
        }
        void main(){
          float a=(vUv.x-.5)*6.2831853,b=(vUv.y-.5)*3.1415927;
          vec3 d=vec3(cos(b)*cos(a),sin(b),cos(b)*sin(a));
          gl_FragColor=vec4(${i?"photo(d)":"sky(d)"},1.);
        }
      `,depthTest:!1,toneMapped:!1}));a.frustumCulled=!1;let n=new qr;n.add(a);let s=t.getRenderTarget();return t.setRenderTarget(r),t.render(n,new va),t.setRenderTarget(s),r.texture.colorSpace=Qa,r.texture.mapping=Hn,r.texture}function zm(t){let e=new $e(new vh(1,48,16,0,2*Math.PI,0,1.63),new nt({uniforms:{uSkyMap:{value:t}},side:vi,depthWrite:!1,vertexShader:`
        varying vec3 vDirection;
        void main(){
          vDirection=position;
          vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);
          gl_Position=p.xyww;
        }
      `,fragmentShader:`
        varying vec3 vDirection;
        ${qt}
        void main(){
          vec3 d=normalize(vDirection);
          d.y=max(d.y,.004);
          gl_FragColor=vec4(sampleSky(d,0.),1.);
        }
      `}));return e.frustumCulled=!1,e.renderOrder=10,e}function Hm(t,e,i){let r=i?120:176,a=new Mi(.15,1,.46),n=new Qn(a,new nt({uniforms:e,vertexShader:`
          varying vec3 vWorldPosition,vNormal;
          varying float vHalfHeight;
          void main(){
            vHalfHeight=position.y+.5;
            vec4 w=instanceMatrix*vec4(position,1.);
            vNormal=normalize(mat3(instanceMatrix)*(normal/vec3(1.)));
            vWorldPosition=w.xyz;
            gl_Position=projectionMatrix*viewMatrix*w;
          }
        `,fragmentShader:`
          varying vec3 vWorldPosition,vNormal;
          varying float vHalfHeight;
          ${qt}
          void main(){
            vec3 N=normalize(vNormal);
            float s=max(dot(N,normalize(vec3(-.6,.075,.8))),0.);
            vec3 c=vec3(.045,.045,.075)+vec3(.55,.24,.13)*s+vec3(1.,.52,.22)*1.5*exp(-vHalfHeight*3.2);
            gl_FragColor=vec4(applyHaze(c,vWorldPosition-cameraPosition,5200.),1.);
          }
        `}),r),s=new Ti;for(let o=0;o<r;o++){let l=o/r*Qe,[c,h,d,u]=ir(l),p=l/Qe*2*Math.PI,g=6.2+3*Math.sin(2*p+9)+1.1*Math.sin(3*p-4.6),v=Ft(l,37)*.55;s.position.set(c+d*v,Ef-.05+g/2,h+u*v),s.rotation.y=Math.atan2(d,u),s.scale.set(1,g,1),s.updateMatrix(),n.setMatrixAt(o,s.matrix)}t.add(n)}function km(t,e,i){let r=[],a=[],n=[],s=[],o=[],l=i?72:104;for(let h=1;h<=36;h++){let d=Ct(h)-.04,u=h===1?6.3:3.28,p=null,g=[];for(let v=0;v<=l;v++)g.push(v/l*Qe);g.push(20),g.sort((v,f)=>v-f);for(let v of g){let[f,m,y,M]=ir(Math.min(v,Qe-1e-4)),_=r.length/3;r.push(f,d,m,f,d+u,m),a.push(y,0,M,y,0,M),n.push(v,0,v,u),s.push(h,h),p!==null&&o.push(p,_,p+1,_,_+1,p+1),p=_}}let c=Qr(r,null,o,{aFloor:[s,1],aGlassCoords:[n,2]});c.setAttribute("normal",new ke(a,3)),t.add(new $e(c,new nt({uniforms:e,vertexShader:`
            attribute float aFloor;
            attribute vec2 aGlassCoords;
            varying float vFloor;
            varying vec2 vUv;
            varying vec3 vWorldPosition,vNormal;
            void main(){
              vFloor=aFloor;
              vUv=aGlassCoords;
              vNormal=normal;
              vWorldPosition=(modelMatrix*vec4(position,1.)).xyz;
              gl_Position=projectionMatrix*viewMatrix*vec4(vWorldPosition,1.);
            }
          `,fragmentShader:`
            varying float vFloor;
            varying vec2 vUv;
            varying vec3 vWorldPosition,vNormal;
            uniform float uOpenFloor,uHotFloor;
            ${_r}
            ${qt}
            void main(){
              float fl=floor(vFloor+.5);
              if(abs(fl-uOpenFloor)<.5&&vUv.x>.0&&vUv.x<20.)discard;
              vec3 N=normalize(vNormal),v=normalize(vWorldPosition-cameraPosition),TT=vec3(N.z,0.,-N.x);
              float W=${(Qe/18).toFixed(4)},H=fl<1.5?6.3:3.28,D=5.4;
              float ce=floor(vUv.x/W);
              vec2 id=vec2(ce,fl);
              float h1=hash21(id*1.7+3.),h2=hash21(id*2.3+9.),h3=hash21(id*3.1+1.);
              vec3 r=vec3(dot(v,TT),v.y,max(-dot(v,N),1e-3));
              vec3 o=vec3(vUv.x-ce*W,vUv.y,0.);
              float tx=(r.x>0.?W-o.x:-o.x)/(abs(r.x)<1e-4?1e-4:r.x),ty=(r.y>0.?H-o.y:-o.y)/(abs(r.y)<1e-4?1e-4:r.y),tz=D/r.z,t=min(tx,min(ty,tz));
              vec3 p=o+r*t;
              float lit=fl<1.5?1.:step(h1,.66);
              vec3 warm=mix(vec3(1.,.60,.30),vec3(1.,.80,.58),h2);
              float lamp=1./(1.+.22*dot(p-vec3(W*.5,H-.6,D*.55),p-vec3(W*.5,H-.6,D*.55)));
              vec3 wall=mix(vec3(.80,.72,.62),mix(vec3(.52,.37,.27),vec3(.40,.41,.33),step(.5,h3)),step(.72,h2)),c;
              if(t==ty)c=r.y>0.?vec3(.85)*(.55+.45*lamp):vec3(.42,.27,.16);
              else c=wall*(t==tz?1.:.78);
              if(t==tz){
                float a=step(abs(p.x-W*(.3+.4*h1)),.7)*step(abs(p.y-1.65),.5);
                c=mix(c,vec3(.25,.13,.09)+h3*.4,a);
              }
              float tf=(D*.55)/r.z;
              vec3 q=o+r*tf;
              if(tf<t){
                float sx=W*(.25+.5*h3);
                float so=step(abs(q.x-sx),1.15)*step(q.y,.75+.12*step(.75,abs(q.x-sx)));
                c=mix(c,vec3(.30,.24,.19)*(.6+h1),so);
                float ld=length((q.xy-vec2(W*(1.-h3)*.8+.4,1.45))*vec2(1.,1.2));
                c+=vec3(3.,1.9,1.)*(1.-smoothstep(.12,.20,ld))*step(.45,h2);
              }
              c*=warm*lamp*(1.35+1.9*h3);
              float cu=step(o.x,W*.17*step(.35,h2)*2.*h3)+step(W-o.x,W*.17*step(.3,h1)*2.*h2);
              vec3 cc=warm*vec3(.72,.62,.50)*(.62+.22*sin(o.x*34.))*(.6+.4*h3);
              c=mix(c,cc,clamp(cu,0.,1.)*.92);
              c*=mix(.045,1.,lit);
              if(lit<.5)c+=vec3(.012,.016,.03);
              if(fl<1.5)c*=1.35;
              float hot=1.-step(.5,abs(fl-uHotFloor));
              if(uHotFloor>1.5)c*=.74;
              c=mix(c,max(c*.75,vec3(1.48,.65,.19))+warm*.32,hot);
              vec3 n2=normalize(N+.012*(vec3(hash21(id),hash21(id+5.),hash21(id+8.))-.5));
              float F=.045+.955*pow(clamp(1.+dot(v,n2),0.,1.),5.);
              vec3 rf=sampleSky(reflect(v,n2),1.);
              float m=W/3.,fx=abs(fract(vUv.x/m+.5)-.5)*m,fw=max(fwidth(vUv.x),.001);
              float mu=1.-smoothstep(.035,.035+fw*1.2,fx);
              mu=max(mu,1.-smoothstep(.06,.06+fwidth(vUv.y),min(vUv.y,H-vUv.y)));
              c=c*(1.-F)+rf*(F+.05);
              c=mix(c,vec3(.035,.032,.035)+rf*.03,mu*clamp(.12/fw,.25,1.));
              gl_FragColor=vec4(applyHaze(c,vWorldPosition-cameraPosition,5200.),1.);
            }
          `})))}function Gm(t,e,i){let r=i?120:208,a=[1,.6,.3],n=[],s=[],o=[],l=[],c=(g,v,f,m,y)=>(n.push(g,v,f),s.push(...m),o.push(y),n.length/3-1),h={positions:[],floors:[],indices:[],sides:[]},d={positions:[],floors:[],indices:[],sides:[],stations:[]};for(let g=2;g<=37;g++){let v=Ct(g)-.04,f=v-.3,m=g===37,y=null,M=null,_=null;for(let b=0;b<=r;b++){let w=b/r*Qe,[C,x,S,I]=ir(w),L=Ft(w,g)*(m?1.12:1),D=W=>C+S*W,z=W=>x+I*W,N=[.8,.76,.72],U=Eo(S,0,I).map((W,Z)=>W*N[Z]),V=W=>a.map(Z=>Z*.62*Math.exp(-W/2.1)),j=W=>Eo(0,1,0).map((Z,ee)=>(Z*.8+V(W)[ee]*.4)*N[ee]*.75),q=W=>Eo(S*.3,-1,I*.3).map((Z,ee)=>(Z*.3+V(W)[ee]*.55)*N[ee]),k=[c(D(m?-12:-.4),v,z(m?-12:-.4),j(0),g),c(D(L*.45),v,z(L*.45),j(L*.45),g),c(D(L-.07),v,z(L-.07),j(L),g),c(D(L),v-.07,z(L),U,g),c(D(L),f+.09,z(L),U,g),c(D(L-.1),f,z(L-.1),q(L),g),c(D(L*.5),f,z(L*.5),q(L*.5),g),c(D(-.4),f,z(-.4),q(0),g)];if(y)for(let W=0;W<7;W++)l.push(y[W],y[W+1],k[W],k[W],y[W+1],k[W+1]);y=k;let H=h.positions.length/3;if(h.positions.push(D(L+.012),f+.08,z(L+.012),D(L+.012),f+.08,z(L+.012)),h.floors.push(g,g),h.sides.push(1,-1),M!==null&&h.indices.push(M,M+1,H,H,M+1,H+1),M=H,!m){let W=d.positions.length/3;d.positions.push(D(L-.12),v,z(L-.12),D(L-.12),v+1.05,z(L-.12)),d.floors.push(g,g),d.sides.push(0,1),d.stations.push(w,w),_!==null&&d.indices.push(_,W,_+1,W,W+1,_+1),_=W}}}let u=`
      varying vec3 vColor;
      varying float vFloor;
      varying vec3 vWorldPosition;
      uniform float uHotFloor,uSelected;
      ${qt}
      void main(){
        vec3 c=vColor;
        float h=max(1.-step(.5,abs(vFloor-uHotFloor)),1.-step(.5,abs(vFloor-uHotFloor-1.)));
        c+=h*vec3(.10,.06,.05);
        gl_FragColor=vec4(applyHaze(c,vWorldPosition-cameraPosition,5200.),1.);
      }
    `,p=`
      attribute float aFloor;
      varying vec3 vColor;
      varying float vFloor;
      varying vec3 vWorldPosition;
      void main(){
        vColor=color;
        vFloor=aFloor;
        vWorldPosition=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(vWorldPosition,1.);
      }
    `;t.add(new $e(Qr(n,s,l,{aFloor:[o,1]}),new nt({uniforms:e,vertexColors:!0,vertexShader:p,fragmentShader:u,side:gt}))),t.add(new $e(Qr(h.positions,null,h.indices,{aFloor:[h.floors,1],aSide:[h.sides,1]}),new nt({uniforms:e,side:gt,transparent:!0,depthWrite:!1,vertexShader:`
            attribute float aFloor,aSide;
            uniform float uPixelSize;
            varying float vFloor,vSide,vHalfHeight,vPixelWidth;
            void main(){
              vFloor=aFloor;
              vec4 m=modelViewMatrix*vec4(position,1.);
              float px=-m.z*uPixelSize;
              vHalfHeight=max(.035,px*.75);
              vPixelWidth=px;
              float o=vHalfHeight+px;
              vSide=aSide*o;
              m=modelViewMatrix*vec4(position+vec3(0.,aSide*o,0.),1.);
              gl_Position=projectionMatrix*m;
            }
          `,fragmentShader:`
            varying float vFloor,vSide,vHalfHeight,vPixelWidth;
            uniform float uHotFloor,uSelected,uGlowPower;
            void main(){
              float h=max(1.-step(.5,abs(vFloor-uHotFloor)),1.-step(.5,abs(vFloor-uHotFloor-1.))),a=1.-smoothstep(vHalfHeight-vPixelWidth*.6,vHalfHeight+vPixelWidth*.9,abs(vSide));
              gl_FragColor=vec4(mix(vec3(2.3,1.45,.80)*uGlowPower,vec3(3.4,1.75,1.5),h),a*mix(.35,1.,clamp(.035/vHalfHeight,0.,1.)));
            }
          `}))),t.add(new $e(Qr(d.positions,null,d.indices,{aFloor:[d.floors,1],aSide:[d.sides,1],aStation:[d.stations,1]}),new nt({uniforms:e,side:gt,transparent:!0,depthWrite:!1,vertexShader:`
            attribute float aFloor,aSide,aStation;
            varying float vSide,vStation;
            varying vec3 vWorldPosition;
            void main(){
              vSide=aSide;
              vStation=aStation;
              vWorldPosition=(modelMatrix*vec4(position,1.)).xyz;
              gl_Position=projectionMatrix*viewMatrix*vec4(vWorldPosition,1.);
            }
          `,fragmentShader:`
            varying float vSide,vStation;
            varying vec3 vWorldPosition;
            ${qt}
            void main(){
              vec3 v=normalize(vWorldPosition-cameraPosition),n=normalize(cross(dFdx(vWorldPosition),dFdy(vWorldPosition)));
              if(dot(n,v)>0.)n=-n;
              float f=pow(clamp(1.-abs(dot(n,v)),0.,1.),4.);
              float w=fwidth(vSide),ws=fwidth(vStation),e=smoothstep(1.-.045-w,1.-.045,vSide)*clamp(.045/w,.3,1.);
              float q=abs(fract(vStation/2.+.5)-.5)*2.;
              e=max(e,(1.-smoothstep(.022,.022+ws,q))*clamp(.045/ws,.0,1.));
              e=max(e,(1.-smoothstep(.05,.05+w,vSide))*clamp(.05/w,0.,1.));
              gl_FragColor=vec4(mix(sampleSky(reflect(v,n),2.),vec3(.20,.155,.125),e),mix(.10+.5*f,.96,e));
            }
          `})))}var Vt=t=>Number(t).toFixed(4);function Vm(t,e){let i=qi.floor,[r,a,n]=qi.cutout,[s,o]=qi.doubleHeight,l=1.5*Math.PI,c=Ct(i+1),h=qi.openDepths.map(k=>l+k-3);e.uPenthouseFloor={value:i},e.uUpperOpen={value:0};let d=`uniform float uPenthouseFloor,uUpperOpen;float ownFloor(float f,float u){return max(1.-step(.5,abs(f-u)),(1.-step(.5,abs(u-uPenthouseFloor)))*(1.-step(.5,abs(f-u-1.))));}
`;e.uOpenSpan={value:new be},e.uChosenSpan={value:new be(0,Qe)};let u=`uniform vec2 uChosenSpan;
    float selected(float s){
      if(s>uChosenSpan.y&&uChosenSpan.x<0.)s-=${Vt(Qe)};
      return step(uChosenSpan.x,s)*step(s,uChosenSpan.y);
    }
`,p=[],g=(k,H,W,Z)=>{if(!k[H].includes(W)){p.push(W.slice(0,60));return}k[H]=k[H].split(W).join(Z)},v=(k,H)=>{k[H]=d+k[H]},f=null,m=null,y={};t.traverse(k=>{let H=k.material;if(!H||!H.isShaderMaterial)return;let W=k.geometry.attributes;if(W.aFloor&&W.color&&!k.isInstancedMesh)f=H,y.slabs=1,v(H,"fragmentShader"),g(H,"fragmentShader","max(1.-step(.5,abs(vFloor-uHotFloor)),1.-step(.5,abs(vFloor-uHotFloor-1.)))","max(ownFloor(vFloor,uHotFloor),ownFloor(vFloor-1.,uHotFloor))"),g(H,"fragmentShader","void main(){",`
          void main(){
            if(abs(vFloor-uPenthouseFloor-1.)<.5&&vWorldPosition.x>${Vt(r-10)}&&vWorldPosition.x<${Vt(a-10)}&&vWorldPosition.z>${Vt(11-.5)}){
              float t=(vWorldPosition.x+10.)/${Vt(Qe)}*6.2831853,wd=2.5+2.9*pow(.5+.5*sin(2.*t+${Vt(i+1)}*.235+.4),1.25)+1.1*(.5+.5*sin(3.*t-${Vt(i+1)}*.16+1.2));
              if(vWorldPosition.z<${Vt(11-n)}+wd)discard;
            }
        `);else if(W.aSide&&W.aStation)m=H,y.railing=1,g(H,"fragmentShader","void main(){",`
          void main(){
            if(vWorldPosition.y>${Vt(c-.2)}&&vWorldPosition.y<${Vt(c+1.2)}&&vStation>${Vt(r)}&&vStation<${Vt(a)})discard;
        `);else if(W.aSide&&W.aFloor)y.lightLine=1,v(H,"fragmentShader"),g(H,"fragmentShader","max(1.-step(.5,abs(vFloor-uHotFloor)),1.-step(.5,abs(vFloor-uHotFloor-1.)))","max(ownFloor(vFloor,uHotFloor),ownFloor(vFloor-1.,uHotFloor))");else if(W.aGlassCoords){y.glass=1,v(H,"fragmentShader"),g(H,"fragmentShader","if(abs(fl-uOpenFloor)<.5&&vUv.x>.0&&vUv.x<20.)discard;",`if(abs(fl-uOpenFloor)<.5&&vUv.x>.0&&vUv.x<20.)discard;if(abs(uOpenFloor-uPenthouseFloor)<.5){float sv=vUv.x>${Vt(Qe/2)}?vUv.x-${Vt(Qe)}:vUv.x;if(abs(fl-uPenthouseFloor)<.5&&sv>${Vt(-h[0])}&&sv<${Vt(20+h[0])})discard;if(abs(fl-uPenthouseFloor-1.)<.5&&(sv>${Vt(s)}&&sv<${Vt(o)}||uUpperOpen>.5&&sv>${Vt(-h[1])}&&sv<${Vt(20+h[1])}))discard;}`),H.fragmentShader=`uniform vec2 uOpenSpan;
`+H.fragmentShader;let Z="if(abs(fl-uOpenFloor)<.5&&vUv.x>.0&&vUv.x<20.)discard;",ee=`if(abs(fl-uOpenFloor)<.5){
        float s=uOpenSpan.x<0.&&vUv.x>${Vt(Qe/2)}?vUv.x-${Vt(Qe)}:vUv.x;
        if(abs(uOpenFloor-uPenthouseFloor)<.5){if(vUv.x>.0&&vUv.x<20.)discard;}
        else if(s>uOpenSpan.x&&s<uOpenSpan.y)discard;
      }`;g(H,"fragmentShader",Z,ee),g(H,"fragmentShader","float hot=1.-step(.5,abs(fl-uHotFloor));","float hot=ownFloor(fl,uHotFloor)*selected(vUv.x);")}else W.aTree?(y.shrubs=1,v(H,"vertexShader"),g(H,"vertexShader","abs(aTree.z-uOpenFloor)<.5","ownFloor(aTree.z,uOpenFloor)>.5&&abs(uOpenFloor-uPenthouseFloor)<.5")):W.aFloor&&k.isInstancedMesh&&(y.planters=1,v(H,"vertexShader"),g(H,"vertexShader","abs(aFloor-uOpenFloor)<.5?0.:1.","ownFloor(aFloor,uOpenFloor)>.5&&abs(uOpenFloor-uPenthouseFloor)<.5?0.:1."))}),t.traverse(k=>{let H=k.material;if(!H?.isShaderMaterial)return;let W=k.geometry.attributes;if(W.aGlassCoords&&(H.fragmentShader=u+H.fragmentShader),H!==f&&(!W.aSide||!W.aFloor||W.aStation))return;let Z=W.position.count,ee=H===f?8:2,te=Z/(ee*36),re=Float32Array.from({length:Z},(ae,se)=>Math.floor(se/ee)%te*Qe/(te-1));k.geometry.setAttribute("station",new _t(re,1)),H.vertexShader=`attribute float station;varying float vStation;
`+H.vertexShader,g(H,"vertexShader","void main(){","void main(){vStation=station;"),H.fragmentShader=u+`varying float vStation;
`+H.fragmentShader;let G="max(ownFloor(vFloor,uHotFloor),ownFloor(vFloor-1.,uHotFloor))";g(H,"fragmentShader",G,G+"*selected(vStation)")});for(let k of["slabs","railing","lightLine","glass","shrubs","planters"])y[k]||p.push("нет слоя "+k);p.length;let M=[],_=[],b=[],w=[],C=c-.34,x=c-.04,S=[.3,.215,.165],I=[.36,.27,.215],L=(k,H)=>{k.forEach(([W,Z],ee)=>{let te=M.length/3;M.push(W,C,Z,W,x,Z),_.push(...H.map(re=>re*.8),...H),b.push(i+1,i+1),ee&&w.push(te-2,te,te-1,te,te+1,te-1)})},D=k=>Ft(k,i+1),z=r-10,N=a-10,U=[];for(let k=0;k<=48;k++){let H=r+(a-r)*k/48;U.push([H-10,11+D(H)-n])}L([[z,11-.4],[z,11+D(r)-n]],S),L(U,I),L([[N,11+D(a)-n],[N,11-.4]],S);let V=(k,H,W)=>{let Z=new ct;Z.setAttribute("position",new ke(k,3));for(let ee in H)Z.setAttribute(ee,new ke(H[ee][0],H[ee][1]));return Z.setIndex(W),Z},j=k=>{let H=Object.create(k);H.uniforms={};let W=new nt().copy(H);return W.uniforms=e,W};if(f&&t.add(new $e(V(M,{color:[_,3],aFloor:[b.map(()=>-9),1]},w),j(f))),m){let k=[],H=[],W=[],Z=[],ee=[];for(let[te,re]of[[z,r],[N,a]]){let G=D(re)-.12,ae=k.length/3;for(let[se,_e]of[[11,0],[11+G,G]])k.push(te,x,se,te,x+1.05,se),H.push(i+1,i+1),W.push(0,1),Z.push(200+_e,200+_e);ee.push(ae,ae+2,ae+1,ae+2,ae+3,ae+1)}t.add(new $e(V(k,{aFloor:[H,1],aSide:[W,1],aStation:[Z,1]},ee),j(m)))}let q=new $e(new Bi(N-z,.4),new nt({uniforms:e,vertexShader:"uniform float uOpenFloor,uPenthouseFloor;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position*(abs(uOpenFloor-uPenthouseFloor)<.5?0.:1.),1.);}",fragmentShader:"void main(){gl_FragColor=vec4(.030,.027,.030,1.);}"}));q.position.set((z+N)/2,c-.19,11+.012),t.add(q)}var ps=56;function Eb(){let t=[],e=[];for(let i=2;i<=36;i++){let r=Ct(i)-.34,a=t.length/3;for(let n=0;n<=ps;n++){let[s,o,l,c]=ir(n/ps*Qe-1e-4*(n===ps)),h=Ft(n/ps*Qe,i);if(t.push(s,r,o,s+l*h,r,o+c*h,s+l*h,r+1.45,o+c*h,s,r+1.45,o,s,r+3.6,o),n)for(let d=0;d<4;d++){let u=a+(n-1)*5+d,p=u+5;e.push(u,p,u+1,p,p+1,u+1)}}}return new $e(Qr(t,null,e,{}),new yi({side:gt}))}function Wm(t,e){let i=new Nt,r={uSkyMap:{value:t},uOpenFloor:{value:-1},uHotFloor:{value:-1},uSelected:{value:-1},uTime:{value:0},uGlowPower:{value:1},uPixelSize:{value:.001},uPlantAtlas:{value:null}};return Gm(i,r,e),km(i,r,e),Hm(i,r,e),Cm(i,r,e),i.children.forEach(a=>{!a.renderOrder&&!a.material.transparent&&(a.renderOrder=a===i.userData.plants?2:1)}),Vm(i,r),{root:i,uniforms:r,pickMesh:Eb(),floorOfFace:a=>2+Math.floor(a/(ps*8))}}var Xm=7e3,Kh=t=>dn(`assets/b4603d3e19/environment/${t}.webp`).then(e=>(e.colorSpace=ai,e.anisotropy=8,e),()=>null);function Jh(...t){let e=new Set;for(let i of t)i.traverse(({material:r})=>r?.isShaderMaterial&&e.add(r));for(let i of e){i.uniforms.uCompress=Ai;let r=i.fragmentShader.replace(/\}\s*$/,"");i.fragmentShader=`uniform float uCompress;
${r}
if(any(isnan(gl_FragColor))||any(isinf(gl_FragColor)))gl_FragColor=vec4(0.,0.,0.,1.);
gl_FragColor.rgb=clamp(gl_FragColor.rgb,0.,40.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}}function Tb(t){t.frustumCulled&&(t.frustumCulled=!1,t.onAfterRender=()=>{t.frustumCulled=!0,t.onAfterRender=()=>{}})}async function jm(t,e,i,r){let{renderer:a,scene:n}=t,[s,o,l]=await Promise.all([r.track("sunset",hn(Kh("sky-sunset"),Xm)),r.track("east",hn(Kh("sky-east"),Xm)),r.track("sections",Rm(wm,r))]),c=Bm(a,ht?2048:4096,s&&o&&[s,o]);r.done("sky"),await t.nextStep();let h=Wm(c,ht);r.done("tower"),await t.nextStep();let d=Tm(h.uniforms,i,wt),u=Um(l,h.uniforms);h.root.add(u.group),r.done("surroundings"),h.place=l,h.metersAboveWater=w=>Math.max(0,Math.round(w-l.waterLevel)),h.beforeDraw=w=>{d.beforeDraw(),h.root.userData.sortPlants(w.position),u.beforeDraw(a,w)},s?.dispose(),o?.dispose();let p=async(w,C)=>{e()?await t.drawBeforeShow(w):w.forEach(Tb);for(let x of w)x.visible=!0;C?d.show(C):i()},g=()=>e()?t.nextStep():_a(0),v=async(w,C)=>{for(let x of w)x.visible=!1;u.group.add(...w),await p(w,C)},f=async()=>{let w=await u.createStreets(g);if(!w)return null;let{roads:C,lamps:x,trees:S}=w;return Jh(C,x,S),await v([C,x],"streets"),u.reflect(x),r.done("streets"),S},m=async w=>{await l.cityFiles;let C=await Kh("plants");if(!C)return;e()&&(await t.nextStep(),await vn(a,ht).upload(C,t.nextStep)),h.uniforms.uPlantAtlas.value=C,await p([h.root.userData.plants],"plants");let x=await w;x&&(await v([x],"trees"),r.done("trees"))},y=async()=>{let w=await u.createBuildings(g);w&&(Jh(...w.meshes),await v(w.meshes,"buildings"),u.reflect(...w.reflected),r.done("buildings"))};n.add(zm(c),h.root),n.environment=null,Jh(n),r.done("scene");let M=f(),_=Em(y(),M),b=Promise.allSettled([_,m(M)]);return{building:h,lateImages:b,nearCity:_,city:d}}var st=(t,e,i)=>Math.min(i,Math.max(e,t)),Mt=(t,e,i)=>t+(e-t)*i,Mr=t=>t*t*t*(t*(t*6-15)+10),al=(t,e)=>(t<e?t*t/(2*e):t-e/2)/(1-e/2),Hi=t=>(t=st(t,0,1),t*t*t*t*(35+t*(-84+t*(70-20*t)))),pi=(t,e)=>{let i=(e-t)%(2*Math.PI);return i>Math.PI&&(i-=2*Math.PI),i<-Math.PI&&(i+=2*Math.PI),i},Ri=(t,e,i,r,a,n,s)=>{let o=2/a,l=Math.exp(-o*s),c=st(t[e]-r,-n*a,n*a),h=t[e]-c,d=(t[i]+o*c)*s;t[i]=(t[i]-o*d)*l,t[e]=h+(c+d)*l},Qh=(t,e,i,r)=>{let a=st(r/i,0,1);return t*Mr(a)+e*i*a*(1-a*a*(6-a*(8-3*a)))};var qm,ki=(t,e=5200)=>{let i=ye("#hint");i.textContent=t,i.classList.add("active"),clearTimeout(qm),qm=setTimeout(Gi,e)},Gi=()=>ye("#hint").classList.remove("active");function Ym(t,e,i,r,a=!1){let s=[ii(0,0,0)],o=Math.acos(st(e.dot(i),-1,1)),l=e.clone().cross(i).normalize(),c=u=>u<.06?u*u/.12:u-.03;for(let u=0;u<96;u++){let p=u/95,g=a?p<.5?c(p)/.94:1-c(1-p)/.94:p*p*(3-2*p);s.push(s[u].clone().add(e.clone().applyAxisAngle(l,o*g)))}let h=e.clone().add(i).length()*r/s[96].length(),d=t.clone().addScaledVector(e,-r);for(let u of s)u.multiplyScalar(h).add(d);return s.unshift(d.clone().addScaledVector(e,-h)),s.push(s[97].clone().addScaledVector(i,h)),{len:96*h,at:u=>{let p=st(u/h,0,96),g=Math.min(95,Math.floor(p)),v=p-g,f=1-v;return s[g].clone().multiplyScalar(f*f*f/6).addScaledVector(s[g+1],(4-6*v*v+3*v*v*v)/6).addScaledVector(s[g+2],(4-6*f*f+3*f*f*f)/6).addScaledVector(s[g+3],v*v*v/6)}}}function nl(t,e){let i=t.viewpoints.currentEntrance(),r=i.facing,a=r<0?Math.PI:0,n=me=>ii(r*me.x,me.y,r*me.z),s=me=>{let ge=t.orbit.getView({...me,azimuth:me.azimuth+a});return{...ge,position:n(ge.position),target:n(ge.target)}},o=e?Math.abs(t.orbit.azimuthSpeed):0,l=pi(a,t.orbit.azimuth),c=e&&(o||t.orbit.elevationSpeed||t.orbit.zoomSpeed)?Math.min(.45,1.15/o):0,h=Math.min(c,.01/Math.abs(t.orbit.zoomSpeed)),d=pi(0,l+c*t.orbit.azimuthSpeed),u=st(t.orbit.elevation+h*t.orbit.elevationSpeed,t.orbit.lowestElevation,.34),p=st(t.orbit.zoom+h*t.orbit.zoomSpeed,.42,1),g=s({...t.orbit,azimuth:l}),v=c?s({...t.orbit,azimuth:d,elevation:u,zoom:p}):g,f=t.viewpoints.landingView(),m=n(t.viewpoints.toWorld(...f.position,f.eyeHeight??1.55)),y=ds(m,n(t.viewpoints.toWorld(...f.lookAt))),M=ii(m.x,m.y,11+Ft(i.station,t.selectedFloor)-.12),_=v.position.clone().sub(M),b=_.y;_.y=0;let w=Math.atan2(_.x,_.z),C=Mr(st((Math.abs(d)-.9)/.67,0,1)),x=Mr(st((Math.abs(d)-1.57)/1.57,0,1)),S=Math.sign(w),I=Mr(st((1-p)/.55,0,1)),L=1.35*x*I;M.z+=L,_.z-=L;let D=Math.min(Math.abs(w),.94);for(let me of ea(t.selectedFloor)){let ge=me-(r<0?Qe/2:0);if(ge<0||ge>20)continue;let[Ue,Ye,ft]=xr(me,t.selectedFloor,.36),ot=Ue*r,Wt=Ye*r,Kt=S*(ot-M.x),si=Wt-M.z;if(!(Kt<0))for(;D>0&&Kt*Math.cos(D)-si*Math.sin(D)-1.1*Math.abs(Math.cos(ft-S*D))-.6*Math.abs(Math.sin(ft-S*D))<1.34;)D-=.01}let z=S*Math.max(D,.7*x),N=ii(Math.sin(z),0,Math.cos(z)),U=43-21*x,V=_.clone().addScaledVector(N,-U),j=ii(0,0,0),q=Math.min(40,V.length()*.45),k=Math.max(x,C*I),H=q;if(k)for(let me=0;me<12;me++){j.copy(V).addScaledVector(N,-H).normalize();let ge=Math.acos(st(N.dot(j),-1,1));H=Mt(q,25*(Math.tan(ge/2)+ge*.038),k)}let W=U+H,Z=M.clone().addScaledVector(N,W);V.addScaledVector(N,-H),j.copy(V).normalize();let ee=Ym(Z,N,j,H,!0),te=U+ee.len+V.length()-H,re=b/te,G=Math.hypot(1,re),ae=N.clone().setY(re).normalize(),se=ii(0,0,1),_e=2.25,Ae=Ym(M,se,ae,_e),de=M.z-m.z-_e,Ne=de+Ae.len+te*G-_e,ue=7+C*9,he=Math.log1p(Ne/ue),Me=e?3:(e?3.1:2.7)+C*(e?.8:.65)+x*(e?.9:.8),Ie=me=>{if(me<de)return m.clone().addScaledVector(se,me);if(me-=de,me<Ae.len)return Ae.at(me);let ge=(me-Ae.len+_e)/G,Ue=ge-W+H;return(Ue<0?M.clone().addScaledVector(N,ge):Ue<ee.len?ee.at(Ue):Z.clone().addScaledVector(j,H+Ue-ee.len)).setY(M.y+re*ge)},Fe=(me,ge)=>me<=0?0:me>=ge?me-ge/2:ge*(me/ge)**3*(1-me/ge/2),Le=(me,ge)=>(Fe(me,ge)-Fe(me-1+ge,ge))/(1-ge),A=new Ei().setFromQuaternion(ds(g.position,g.target),"YXZ"),O=new Ei().setFromQuaternion(y,"YXZ"),$=Mt(z,S*.94,x),R=d+pi(d,$),ce=pi(d,A.y),xe=1e-6,we=c?s({...t.orbit,azimuth:d,elevation:t.orbit.elevation+xe*t.orbit.elevationSpeed,zoom:t.orbit.zoom+xe*t.orbit.zoomSpeed}):g,T=g.position.clone().applyAxisAngle(us,-ce).sub(v.position),E=we.position.clone().sub(v.position).sub(T).multiplyScalar(h/xe).add(T),B=c?(new Ei().setFromQuaternion(ds(we.position,we.target),"YXZ").x-A.x)/xe:0,J=.36+.07*Math.log(_.length()/280),oe=ii(m.x,m.y,6),fe=n(t.viewpoints.windowPoint()),Se=ii(0,0,0),X=new $t,Re=f.lens?t.viewpoints.lensToFov(f.lens):t.walker.interiorFov(),Ce=(me,ge,Ue)=>(Se.subVectors(fe,me).applyQuaternion(X.copy(ge).invert()),Se.multiplyScalar(-t.stage.height/(2*Se.z*Math.tan(Ue*Math.PI/360)))),Pe=Ce(g.position,ds(g.position,g.target),g.fov).y+g.offsetY,pe=-Math.atan(re),Ve=new Ei(0,0,0,"YXZ"),je=.58-.12*C-.03*x+.025*(1-C)*Mr(st((Math.abs(z)-.55)/.3,0,1)),et=st(1.5-o,0,1),pt=2+Mr(st((o-1.5)/1.8,0,1)),Y=pt*c,ve=me=>me>=1?0:(1-me)**3*(1+(3-pt)*me+2*me*me*et),Ee=.32-.08*C,Ge=.52+(.06+.06*(1-p))*x,We=me=>{let ge=me*Me,Ue=Le(me,Ee),Ye=ue*Math.expm1(he*(1-Ue)),ft=Ie(Ye),ot=ge<Y?ve(ge/Y):0,Wt=ce*ot;if(ot){let Ur=h===c?ot:ve(ge/(pt*h));ft.addScaledVector(T,Ur).addScaledVector(E,Ur*(1-Ur)).applyAxisAngle(us,Wt)}if(o&&ge<.9){let Ur=1-.02*(ce*(1-ot))**2*(1-Mr(ge/.9));ft.x*=Ur,ft.z*=Ur}let Kt=Le(st(me/.4,0,1),.38),si=Le(st((me-J)/Ge+.5,0,1),.29-.025*x),Oi=Le(st(1-(1-me)/je,0,1),.35-.04*x),Yi=Math.atan2(oe.y-ft.y,Math.hypot(oe.x-ft.x,oe.z-ft.z)),oi=Mt(d,R,Mt(Kt,si,C))+(O.y-$)*Oi+Wt,sr=B?A.x+B*(me*Me-Fe(me*Me,.32)):A.x,Nr=Mt(Mt(sr,Mt(Yi,pe,.33*x),Kt),O.x,Oi),Ci=new $t().setFromEuler(Ve.set(Nr,oi,0)),wn=Hi((Ue-.12*(1-x))/(.8-.33*x)),na=Mt(g.fov,Re,wn),Aa=Hi((Ye-4)/11),En=Aa?Ce(ft,Ci,na):Se.set(0,0,0),wl=g.offsetX*(1-Kt)+(.25+.36*x)*C*Kt*Aa*En.x,El=(Pe*(1-Kt)-En.y)*Aa;return r<0&&(ft.x=-ft.x,ft.z=-ft.z,Ci.premultiply(new $t().setFromAxisAngle(us,a))),{position:ft,rotation:Ci,interiorWeight:wn,view:{fov:na,offsetX:wl,offsetY:El}}},Te=t.stage.camera.position.clone(),ze=t.stage.camera.quaternion.clone(),Q=We(e?0:1);return{release:Y,pose:We,finalAzimuth:d+a,finalElevation:u,finalZoom:p,progress:0,duration:wt?.01:Me,isInward:e,positionOffset:Te.sub(Q.position),rotationOffset:ze.multiply(Q.rotation.clone().invert()),startAzimuth:t.orbit.azimuth}}var Ab=.7,Zm=1.2,sl=class{constructor(e){this.stage=e,this.picture=document.createElement("canvas"),this.picture.id="last-frame"}capture(){let{picture:e,stage:i}=this,{camera:r,canvas:a}=i;if(this.fading?.cancel(),e.width=a.width,e.height=a.height,!wt){let{elements:n}=r.projectionMatrix;for(let s of[0,1,4,5,8,9,12,13])n[s]/=Zm;r.projectionMatrixInverse.copy(r.projectionMatrix).invert()}i.drawFrame(),e.getContext("2d",{alpha:!1}).drawImage(a,0,0),r.updateProjectionMatrix(),this.show(0),document.body.append(e),wt&&(this.fading=e.animate([{opacity:1},{opacity:0}],{duration:500,fill:"both"}),this.fading.onfinish=()=>this.remove())}show(e){if(!this.picture.width)return;let i=e/Ab;if(i>=1){this.remove();return}let r=i*i*(3-2*i);this.picture.style.opacity=1-(i+r)/2,wt||(this.picture.style.transform=`scale(${Zm**(1-al(i,.4))})`)}remove(){this.picture.remove(),this.picture.width=this.picture.height=0}};function $m(t){let e=null,i=new $t,r=new $t,a=()=>{let n=t.view;return n&&n.enabled?[n.offsetX/n.fullWidth,n.offsetY/n.fullHeight]:[0,0]};return{reset(){e=null},keep(){let[n,s]=a();e={position:t.position.clone(),rotation:t.quaternion.clone(),fov:t.fov,x:n,y:s,elapsed:0,duration:0}},apply(n,s,o,l){if(!e)return;let[c,h]=a();e.duration||(e.position.sub(t.position),e.rotation.multiply(t.quaternion.clone().invert()),e.fov-=t.fov,e.x-=c,e.y-=h,e.duration=Math.max(.05,Math.min(.7,s))),e.elapsed+=n;let d=1-Mr(Math.min(1,e.elapsed/e.duration));if(d<=0){e=null;return}t.position.addScaledVector(e.position,d),t.quaternion.premultiply(r.copy(i).slerp(e.rotation,d)),t.fov+=e.fov*d,t.setViewOffset(o,l,(c+e.x*d)*o,(h+e.y*d)*l,o,l),t.updateProjectionMatrix()}}}var Rb=6,Cb=2.8,Pb=.3,ol=class{constructor(e){this.app=e,this.waiting=null,this.lastFrame=new sl(e.stage),this.veil=new $e(new Bi(20,3.24),new nt({uniforms:{uCompress:Ai,uOpacity:{value:0}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=vec2(uv.x*20.,uv.y*3.24);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      uniform float uCompress,uOpacity;
      varying vec2 vUv;
      void main(){
        float x=abs(fract(vUv.x/1.6825+.5)-.5)*1.6825,w=fwidth(vUv.x),m=1.-smoothstep(.035,.035+w*1.2,x);
        m=max(m,1.-smoothstep(.06,.06+fwidth(vUv.y),min(vUv.y,3.24-vUv.y)));
        float r=vUv.x/5.,g=.72+.28*sin(floor(r)*2.4+1.),f=1.+.07*sin(vUv.x*21.)*(1.-smoothstep(.1,.4,w));
        vec3 c=vec3(1.25,.80,.46)*g*f*mix(.55,1.1,smoothstep(0.,3.,vUv.y));
        c=mix(c,vec3(.05,.04,.035),m*clamp(.09/w,.25,1.));
        gl_FragColor=vec4(c,uOpacity);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }
    `})),this.veil.renderOrder=6,this.veil.visible=!1,e.stage.scene.add(this.veil),this.scratchRotation=new $t,this.facing=new Je,this.levelAngles=new Ei(0,0,0,"YXZ"),this.rotationSmoother=$m(e.stage.camera),addEventListener("resize",()=>{if(e.mode!=="flight"||!e.flight)return;e.orbit.measureLayout(),e.viewpoints.updateRoomViews(),this.rotationSmoother.keep();let{pose:i,release:r,finalAzimuth:a,finalElevation:n,finalZoom:s}=nl(e,e.flight.isInward);Object.assign(e.flight,{pose:i,release:r,finalAzimuth:a,finalElevation:n,finalZoom:s})})}get isHolding(){return this.isWaiting&&Math.abs(this.app.orbit.azimuthSpeed)<.004}async enter(){let{app:e}=this,{loader:i,card:r}=e;if(e.mode!=="tower"||this.isWaiting||r.shownFloor!==e.selectedFloor)return;let{visit:a}=e.selection;if(clearTimeout(i.preloadTimer),!i.isReady(a)){let n=this.waiting={elapsed:0};e.orbit.isTurning=!1,i.state={...a,hasFailed:!1},r.updateEnterButton(),e.pageControls.syncHistory();let s=await i.request(a);if(this.waiting!==n)return;if(!s||e.mode!=="tower"||!i.isReady(a)){this.cancelWaiting();return}this.waiting=null}this.takeOff()}get isWaiting(){return!!this.waiting}cancelWaiting(){this.waiting&&(this.waiting=null,this.app.card.updateEnterButton(),this.app.pageControls.syncHistory())}stepWaiting(e){let{loader:i,selection:r,card:a}=this.app,{visit:n}=r;!this.waiting||i.cache.get(n.layoutId)?.isDownloading||(this.waiting.elapsed+=e,!(this.waiting.elapsed<15)&&(i.giveUp(n),this.cancelWaiting(),a.updateEnterButton()))}takeOff(){let{app:e}=this;e.floors.hover(-1),e.building.uniforms.uHotFloor.value=-1,e.viewpoints.updateRoomViews(),e.walker.path=null,e.walker.isSettling=!1,e.walker.onArrival=null,e.isLeaving=!1,e.orbit.apply(),e.orbit.isTurning=!1,e.flight=nl(e,!0),Object.assign(e.flight,{elapsed:0,glow:0,pace:1}),e.setMode("flight"),ye("#apartment-card").classList.remove("active")}setVeilGlow(e){let{app:i}=this,r=i.viewpoints.currentEntrance(),[a,n]=r.span,s=Math.max(0,a-(r.facing<0?Qe/2:0)),o=Math.min(20,n-(r.facing<0?Qe/2:0));this.veil.scale.x=(o-s)/20,this.veil.rotation.y=r.facing<0?Math.PI:0,this.veil.visible=e>.003,this.veil.material.uniforms.uOpacity.value=e,this.veil.position.copy(i.viewpoints.toWorld(r.facing*((s+o)/2-10),r.y-.28*r.facing,1.6))}reveal(){let{app:e}=this;e.building.uniforms.uOpenSpan.value.set(...e.viewpoints.currentEntrance().span),e.building.uniforms.uOpenFloor.value=e.selectedFloor,e.apartment.root.visible=!0}turnBack(){if(this.isWaiting)return this.cancelWaiting(),!0;let{flight:e}=this.app;return e?.isInward?(e.isReturning=!0,e.pace=Math.min(0,e.pace),!0):!1}advanceEntry(e,i){if(e.elapsed+=i,e.isReturning){let r=-Math.min(1,(e.progress+.004)/.09),a=e.progress<.12?.12:.45;e.pace+=(r-e.pace)*(1-Math.exp(-i/a))}return this.advanceVeil(e,i),i/e.duration*e.pace}advanceVeil(e,i){e.isReturning?e.glow*=Math.exp(-i/.25):e.isRevealed?e.glow=Math.max(0,e.glow-i/.8):(e.glow=wt?0:Math.min(1,e.glow+i/.32),(wt||e.glow===1)&&(e.isRevealed=!0,this.reveal())),this.setVeilGlow(e.isRevealed?e.glow*e.glow*(3-2*e.glow):e.glow)}leave(e){let{app:i}=this,{walker:r,navigation:a,orbit:n}=i;if(i.mode!=="apartment"||i.isLeaving)return;r.stopWalk(),i.input.pressedKeys.clear(),i.input.cancelGesture(),Gi(),r.apply(),this.lastFrame.capture(),a.isTwoLevel&&(a.currentZone=0),r.land(i.viewpoints.landingView()),r.cancelWelcome(),r.apply(),n.targetZoom=n.zoom,n.targetAzimuth=n.azimuth,n.targetElevation=n.elevation,n.azimuthSpeed=n.elevationSpeed=n.zoomSpeed=0;let s=i.flight=nl(i,!1),o=i.viewpoints.windowPoint();for(;s.progress<.6&&s.pose(1-s.progress).position.distanceTo(o)<Rb;)s.progress+=.005;s.positionOffset.set(0,0,0),Object.assign(s,{start:s.progress,elapsed:0,onFinish:typeof e=="function"?e:null}),i.setMode("flight")}departure(e,i){if(wt)return 1;e.elapsed+=i,this.lastFrame.show(e.elapsed);let r=Math.min(1,e.elapsed/Cb);return Mt(e.start,1,al(r,Pb))}step(e){let{app:i}=this,r=i.flight;r.progress=r.isInward?st(r.progress+this.advanceEntry(r,e),0,1):this.departure(r,e);let a=r.pose(r.isInward?r.progress:1-r.progress),n=r.isInward?1-Hi(r.progress/.4):1-Hi((r.progress-r.start)/.2);if(i.stage.camera.position.copy(a.position).addScaledVector(r.positionOffset,n),i.stage.camera.quaternion.copy(a.rotation),r.isInward)n&&Math.abs(r.rotationOffset.w)<1-1e-12&&(this.levelAngles.setFromQuaternion(i.stage.camera.quaternion.premultiply(this.scratchRotation.identity().slerp(r.rotationOffset,n))),this.levelAngles.z=0,i.stage.camera.quaternion.setFromEuler(this.levelAngles));else{let{position:l,up:c,quaternion:h}=i.stage.camera;this.facing.lookAt(l,i.viewpoints.windowPoint(),c),h.slerp(this.scratchRotation.setFromRotationMatrix(this.facing),n)}let s=st(i.stage.camera.position.distanceTo(i.viewpoints.windowPoint(1.5))*.06,.06,4);i.stage.camera.near=s;let o=a.interiorWeight;if(i.stage.camera.fov=a.view.fov,i.stage.camera.setViewOffset(i.stage.width,i.stage.height,a.view.offsetX,a.view.offsetY,i.stage.width,i.stage.height),i.stage.camera.updateProjectionMatrix(),i.stage.setInteriorExposure(o),r.isNearWindow=i.stage.camera.position.distanceTo(i.viewpoints.windowPoint(1.5))<34,ye("#altitude b").textContent=i.building.metersAboveWater(i.stage.camera.position.y-1.55*o),i.framesToDraw=2,r.isReturning&&r.progress<.0025){i.flight=null,this.setVeilGlow(0),i.orbit.azimuthSpeed=i.orbit.elevationSpeed=i.orbit.zoomSpeed=0,i.orbit.targetAzimuth=i.orbit.azimuth,i.orbit.targetElevation=i.orbit.elevation,i.orbit.targetZoom=i.orbit.zoom,i.orbit.idleTime=0,i.stage.setInteriorExposure(0),i.setMode("tower"),i.building.uniforms.uHotFloor.value=i.selectedFloor,i.card.show(i.selectedFloor);return}if(r.progress>=1)if(i.flight=null,this.setVeilGlow(0),r.isInward){i.orbit.azimuth=i.orbit.targetAzimuth=r.finalAzimuth,i.orbit.elevation=r.finalElevation,i.orbit.zoom=r.finalZoom,i.orbit.azimuthSpeed=i.orbit.elevationSpeed=i.orbit.zoomSpeed=0,i.orbit.targetElevation=i.orbit.elevation,i.orbit.targetZoom=i.orbit.zoom,i.stage.camera.clearViewOffset();let l=i.viewpoints.landingView();if(i.walker.land(l),i.setMode("apartment"),i.panel.showRoom(i.viewpoints.currentEntrance().room??i.navigation.roomAt(i.walker.x,i.walker.y)),!Fr&&!cn()){let c=i.apartment,h=i.navigation.roomAt?.(...i.viewpoints.welcomeView().position);setTimeout(()=>c.sharpen(i.stage.nextStep,()=>i.apartment===c&&i.mode==="apartment",h),700)}this.isWalkExplained||ki(ln?"Ведите пальцем, чтобы осмотреться. Нажмите на пол, чтобы подойти":"Тяните мышью, чтобы осмотреться. Нажмите на пол, чтобы подойти"),this.isWalkExplained=!0}else i.building.uniforms.uOpenFloor.value=-1,i.apartment.root.visible=!1,i.orbit.azimuth=i.orbit.targetAzimuth,i.setMode("tower"),i.floors.select(i.selectedFloor),r.onFinish&&r.onFinish()}};function eu(t,e){let i=t/e;return i<.8?.54075:i<1.25?.42:.63}function Km({position:t,target:e,fov:i}){let r=t.x-e.x,a=t.z-e.z,n=t.y-e.y,s=Math.hypot(r,a),o=Math.hypot(s,n),l=1600/Math.tan(i*Math.PI/360);return([c,h,d,u],p,g=0)=>{let v=c+d*g-e.x,f=h+u*g-e.z,m=(v*r+f*a)/s,y=l/(o-(m*s+(p-e.y)*n)/o);return[Math.round(y*(v*a-f*r)/s),Math.round(1600-y*((p-e.y)*s-m*n)/o)]}}var ll=class{constructor(e){this.app=e;let i=eu(e.stage.width,e.stage.height),r=e.building.place.orbitElevation;if(this.lowestElevation=r-.03,Object.assign(this,{azimuth:i,elevation:r,targetAzimuth:i,targetElevation:r,zoom:1,targetZoom:1,idleTime:1,azimuthSpeed:0,elevationSpeed:0,zoomSpeed:0,direction:1,isTurning:!1}),this.upVector=ii(0,0,0),this.forwardVector=ii(0,0,0),this.scratchPoint=ii(0,0,0),this.cardTop=1e9,this.titleBottom=0,this.floorSpeed=0,window.ResizeObserver){let a=new ResizeObserver(()=>this.measureLayout());a.observe(ye("#apartment-card")),a.observe(ye("#intro"))}addEventListener("resize",()=>this.measureLayout()),this.measureLayout(),this.SPIN_SPEED=.105}orbitPoint(e,i,r,a){return ii(Math.sin(e)*Math.cos(i)*r,Math.max(4,a+Math.sin(i)*r),Math.cos(e)*Math.cos(i)*r)}projectTowerEnds(e,i,r,a,n=[0,142]){return this.forwardVector.copy(i).sub(e).normalize(),this.upVector.set(0,1,0).addScaledVector(this.forwardVector,-this.forwardVector.y).normalize(),n.map(s=>(this.scratchPoint.set(Math.sin(a)*12,s,Math.cos(a)*12).sub(e),this.scratchPoint.dot(this.upVector)/this.scratchPoint.dot(this.forwardVector)/r))}measureLayout(){let{app:e}=this,i=ye("#intro");this.cardTop=ye("#apartment-card").offsetTop-26,this.titleBottom=i.offsetTop+i.offsetHeight+12,e.framesToDraw=2}getView(e=this){let{app:i}=this,r=i.stage.width/i.stage.height<.8,a=Eh.matches,n=Math.tan((r?36:35)*Math.PI/360),s=r?.54:i.stage.width/i.stage.height<1.25?.74:.85,o=st((1-e.zoom)*1.5,0,1),l=Mt(13,Ct(i.selectedFloor)+2,o),c=142/(2*n*s),h=ii(0,13,0),d=()=>{let[_,b]=this.projectTowerEnds(this.orbitPoint(e.azimuth,e.elevation,c,13),h,n,e.azimuth);return(b-_)/2/s};for(let _=0;_<3;_++)c*=d();let{orbitRadius:u=1/0}=i.building.place;if(c>u){c=u;for(let _=0;_<3;_++)n*=d()}let p=this.orbitPoint(e.azimuth,e.elevation,c*e.zoom,l),g=ii(0,l,0),[v,f]=this.projectTowerEnds(p,g,n,e.azimuth),m=-(v+f)/2*(1-o)*i.stage.height/2,y=this.projectTowerEnds(p,g,n,e.azimuth,[Ct(2)+(e.floor-2)*3.6])[0],M=a?Math.max(m+i.stage.height*.005,(1-y)*i.stage.height/2-this.cardTop):m-i.stage.height*.012*(1-o);return{position:p,target:g,fov:Math.atan(n)*360/Math.PI,offsetX:a?0:Th.matches?i.stage.width*.065:-i.stage.width*.05,offsetY:M,crownY:(1-f)*i.stage.height/2-M}}apply(){let{app:e}=this;e.opening&&(this.azimuth=this.targetAzimuth=eu(e.stage.width,e.stage.height),this.floor=e.selectedFloor);let i=this.getView();(e.mode==="tower"||e.opening)&&e.floors?.scale.update(i,e.stage.width,e.stage.height),e.opening&&startupGuard.loader?.setView(i,e.stage.width,e.stage.height),document.body.classList.toggle("close-up",Eh.matches?i.crownY<this.titleBottom:Th.matches&&this.zoom<.85),e.stage.camera.position.copy(i.position),e.stage.camera.fov=i.fov,e.stage.camera.near=4,e.stage.camera.setViewOffset(e.stage.width,e.stage.height,i.offsetX,i.offsetY,e.stage.width,e.stage.height),e.stage.camera.lookAt(i.target),e.stage.camera.updateProjectionMatrix()}turn(e){let{app:i}=this;this.targetAzimuth=(this.isTurning?this.targetAzimuth:this.azimuth)+e*Math.PI/4,this.isTurning=!0,this.idleTime=0,this.direction=e,i.framesToDraw=2}step(e){let{app:i}=this;if(this.idleTime+=e,this.isHeld)Ri(this,"azimuth","azimuthSpeed",this.targetAzimuth,.07,14,e);else if(this.isTurning)Ri(this,"azimuth","azimuthSpeed",this.targetAzimuth,.45,9,e),Math.abs(this.targetAzimuth-this.azimuth)<.002&&Math.abs(this.azimuthSpeed)<.004&&(this.isTurning=!1);else{let a=ht?1-Hi((this.idleTime-120)/4):1,n=wt||i.input.drag||i.flights.isWaiting?0:this.direction*this.SPIN_SPEED*Hi((this.idleTime+.25)/1.1)*a,s=i.flights.isWaiting?.12:.8,o=Math.exp(-e/s);this.azimuth+=n*e+(this.azimuthSpeed-n)*s*(1-o),this.azimuthSpeed=n+(this.azimuthSpeed-n)*o,ht&&i.flights.isHolding&&!i.input.drag&&(this.azimuthSpeed=0),this.targetAzimuth=this.azimuth}let r=this.isHeld?.07:.3;return Ri(this,"elevation","elevationSpeed",this.targetElevation,r,9,e),Ri(this,"zoom","zoomSpeed",this.targetZoom,.28,9,e),wt?this.floor=i.selectedFloor:Ri(this,"floor","floorSpeed",i.selectedFloor,.2,99,e),Math.abs(this.azimuthSpeed)+Math.abs(this.elevationSpeed)+Math.abs(this.zoomSpeed)+Math.abs(this.floorSpeed)>4e-4}start(){this.floor=this.app.selectedFloor,this.idleTime=2,this.azimuthSpeed=0}};var yn=Math.PI/3,Ea=59*Math.PI/180,fs=10*Math.PI/180,rg=.8,tu=[1.45,1.6],Lb=7.6,Ib=290*Math.PI/180,iu=.48,Jm=.05,_n=1/120,Db=1,Qm=.7,Fb=.37,fi=120,wa=2*Math.PI/fi,eg=20,aa={turn:.3,hurry:.03,slow:.1,side:.1,stand:1.5,stair:1.6,back:1},ag=t=>Hi((t-tu[0])/(tu[1]-tu[0])),cl=(t,e,i)=>{let r=1;for(;r<t.length-1&&e[r]<i;)r++;let a=st((i-e[r-1])/Math.max(1e-9,e[r]-e[r-1]),0,1);return[Mt(t[r-1][0],t[r][0],a),Mt(t[r-1][1],t[r][1],a),r]};function Ob(t,e,i){let r=[0];for(let l=1;l<t.length;l++){let[c,h]=[t[l-1],t[l]];r.push(r[l-1]+Math.hypot(h[0]-c[0],h[1]-c[1]))}let a=r.at(-1),n=Math.max(1,Math.ceil((a-i)/Fb)),s=(a-i)/n,o=[];for(let l=0;l<n;l++){let c=i+l*s,h=cl(t,r,c-.2),d=cl(t,r,c+s+.2),u=cl(t,r,c+s),p=e[u[2]];for(let g=cl(t,r,c)[2];g<u[2];g++)p=Math.min(p,e[g]);o.push({length:s,speed:p,end:c+s,point:u,isStair:t[u[2]][2]===2,heading:Math.atan2(d[0]-h[0],d[1]-h[1])})}return{sections:o,total:a}}function Nb(t,e,i){let r=t.length,a=new Int8Array((r+1)*fi),n=(aa.turn+(1+aa.stand)/Ea)*wa,s=new Float64Array(fi).fill(1/0);s[0]=0;let o=new Float64Array(fi),l=new Float64Array(fi*2),c=new Float64Array(fi*2);t.forEach(({length:p,speed:g,heading:v,isStair:f},m)=>{o.fill(1/0);let y=pi(e,v)/wa;for(let _=0;_<fi*2;_++){let b=Math.abs(pi(0,(_/2-y)*wa)),w=ag(b);l[_]=p/Mt(g,Math.min(g,rg),w),c[_]=(f?aa.stair:aa.side)*b*b,c[_]=c[_]*l[_]+aa.back*p*w}for(let _=-eg;_<=eg;_++){let b=Math.abs(_)*wa,w=b/Ea,C=aa.turn*b,x=aa.hurry*b*b/(Ea*Ea);for(let S=0;S<fi;S++){let I=(2*S-_+2*fi)%(2*fi),L=Math.max(l[I],w),D=s[(S-_+fi)%fi]+L+C+x/L+aa.slow*L*L/p+c[I];D<o[S]&&(o[S]=D,a[(m+1)*fi+S]=_)}}let M=s;s=o,o=M});let h=0,d=1/0;for(let p=0;p<fi;p++){let g=i===void 0?0:Math.abs(pi(e+p*wa,i))/wa;s[p]+g*n<d&&(d=s[p]+g*n,h=p)}let u=[];for(let p=r;p>0;p--){let g=a[p*fi+h];u.unshift(g*wa),h=(h-g+fi)%fi}return u}function Ub(t,e,i){let r=e;return t.map(({length:a,speed:n,heading:s},o)=>{let l=Math.abs(pi(r+i[o]/2,s));r+=i[o];let c=Mt(n,Math.min(n,rg),ag(l));return Math.max(a/c,Math.abs(i[o])/Ea)})}function Bb(t,e,i){let r=[i,...t.map((n,s)=>e[s].length/n)],a=[0,...t];for(let n=2;n<r.length;n++){let s=r[n-1],o=a[n-1];for(let l=n-2;l>=0&&o<Db;l--)s<Qm*Math.min(r[l],r[n])&&(r[n]=s/Qm,a[n]=e[n-1].length/r[n]),s=Math.min(s,r[l]),o+=a[l]}return a.slice(1)}function zb(t,e,i,r){let a=[e];for(let n=1;n<t.length;n++){let s=fs*(t[n].time-t[n-1].time);a.push(st(i[n],a[n-1]-s,a[n-1]+s))}a[a.length-1]=r;for(let n=t.length-2;n>0;n--){let s=fs*(t[n+1].time-t[n].time);a[n]=st(a[n],a[n+1]-s,a[n+1]+s)}return a}function tg(t,e){let i=Math.round(e/_n/2),r=[0];for(let n of t)r.push(r.at(-1)+n);let a=t.length-1;return t.map((n,s)=>{let o=s-i,l=s+i,c=r[Math.min(a,l)+1]-r[Math.max(0,o)];for(let h=o;h<0;h++)c+=t[0]+(t[1]-t[0])*h;return l>a&&(c+=t[a]*(l-a)),c/(2*i+1)})}function ng(t){let e=ig(t,iu);return e.window<.9*iu?ig(t,e.window):e}function ig({points:t,limits:e,pitches:i,start:r,end:a,aims:n},s){let o=(s+Jm)/2,l=t.reduce((x,S,I)=>I?x+Math.hypot(S[0]-t[I-1][0],S[1]-t[I-1][1]):0,0),c=Math.min(r.speed*o,l*.98),{sections:h,total:d}=Ob(t,e,c),u=r.yaw+r.yawSpeed*o,p=r.pitch+st(r.pitchSpeed,-fs,fs)*o,g=[{time:0,s:0,yaw:r.yaw},{time:o,s:c,yaw:u}],v=[r.pitch,p],f=(x,S,I,L)=>{g.push({time:g.at(-1).time+x,s:S,yaw:I}),v.push(L)};if(n){let x=n(t[0]);for(let{length:S,speed:I,end:L,point:D}of h){let z=n(D),N=Math.hypot(pi(x[0],z[0]),z[1]-x[1]);f(Math.max(S/I,N/Ea),L,u,p),x=z}}else{let x=Nb(h,u,a?.[0]),S=Ub(h,u,x);Bb(S,h,r.speed).forEach((U,V)=>{let{end:j,point:q}=h[V];f(U,j,g.at(-1).yaw+x[V],i[q[2]])});let{yaw:I,s:L}=g.at(-1),D=a?pi(I,a[0]):0,z=a?.[1]??v.at(-1),N=Math.abs(z-p)/fs-(g.at(-1).time-o);f(Math.max(Math.abs(D)/Ea,N,_n),L,I+D,z)}let m=zb(g,r.pitch,v,v.at(-1)),y=g.at(-1).time+o,M={s:[],yaw:[],pitch:[]};for(let x=0,S=1;x*_n<y+_n;x++){let I=x*_n;for(;S<g.length-1&&g[S].time<I;)S++;let[L,D]=[g[S-1],g[S]],z=st((I-L.time)/Math.max(1e-9,D.time-L.time),0,1);M.s.push(Mt(L.s,D.s,z)),M.yaw.push(Mt(L.yaw,D.yaw,z)),M.pitch.push(Mt(m[S-1],m[S],z))}for(let x of Object.keys(M))M[x]=tg(tg(M[x],s),Jm);let[_,b,w]=[r.speed,0,0];for(let x=1;x<g.length;x++){let S=Math.max(1e-9,g[x].time-g[x-1].time);_=Math.max(_,(g[x].s-g[x-1].s)/S),b=Math.min(b,(g[x].yaw-g[x-1].yaw)/S),w=Math.max(w,(g[x].yaw-g[x-1].yaw)/S)}let C=Math.max(_/Lb,(w-b)/Ib);return{window:Math.min(iu,C),duration:y,length:d,yaw:g.at(-1).yaw,pitch:m.at(-1),at(x,S){let I=M[S],L=st(x/_n,0,I.length-1),D=Math.min(I.length-2,Math.floor(L));return Mt(I[D],I[D+1],L-D)}}}var sg=(t,e,i)=>{for(let r=e-1;r<=e&&r+1<t.length;r++)if(!i(t[r],t[r+1],t[r][2]))return!1;for(let r=2;r<=3;r++)for(let a=Math.max(0,e-r);a<=e&&a+r<t.length;a++){let[n,s]=[t[a],t[a+r]];if(n[2]===s[2]&&!i(n,s,n[2]))return!1}return!0};function og(t,e){if(t.length<2)return t.slice();let i=[t[0].slice()];for(let a=1;a<t.length;a++){let n=t[a-1],s=t[a],o=Math.ceil(Math.hypot(s[0]-n[0],s[1]-n[1])/.06);if(n[2]===s[2])for(let l=1;l<o;l++){let c=n.slice();c[0]+=(s[0]-n[0])*l/o,c[1]+=(s[1]-n[1])*l/o,i.push(c)}i.push(s.slice())}let r=new Uint8Array(i.length);for(let a=1;a<=36;a++){let n=!1;for(let s=1;s<i.length-1;s++){if(r[s-1]<a-1&&r[s+1]<a-1)continue;let o=i[s-1],l=i[s],c=i[s+1];if(o[2]!==l[2])continue;let h=c[2]!==l[2]?i[s+1]:null,d=h?i[s+2]??c:c,u=(o[0]+d[0])/2,p=h?l[1]:(o[1]+c[1])/2;Math.abs(u-l[0])+Math.abs(p-l[1])<1e-4||(i[s]=[u,p,...l.slice(2)],h&&(i[s+1]=[u,h[1],h[2]]),sg(i,s,e)&&(!h||sg(i,s+1,e))?(r[s]=a,h&&(r[s+1]=a),n=!0):(i[s]=l,h&&(i[s+1]=h)))}if(!n)break}return i}function ms(t,e,i){let r=0;for(let a of i)r+=Math.hypot(a[0]-t,a[1]-e),[t,e]=a;return r}var ru=3.6-1e-10,Hb=1.9,kb=2.1,lg=.32,Gb=5,cg=.4,hg=1.1,Vb=3.2,Wb=2.45,au=.12,Sn=.3,Xb=Math.PI/2,jb=.12,qb=.65,Yb=.35,hl=class{constructor(e){this.app=e,Object.assign(this,{x:1.5,y:.7,uprightness:0,uprightTarget:0,uprightSpeed:0,lensWeight:1,eyeOffset:0,eyeLift:0,yaw:0,pitch:0,targetYaw:0,targetPitch:0,path:null,lookTarget:null,yawSpeed:0,pitchSpeed:0,isSettling:!1,cameraX:1.5,cameraY:.7,cameraSpeedX:0,cameraSpeedY:0,speedUpX:0,speedUpY:0,wheelSpeed:0,turnSpeed:0,turnChange:0,nudge:0,coast:null,followTime:Sn,carriedYaw:0,carriedPitch:0});for(let i of["pointerdown","mousedown","wheel","keydown","touchstart"])addEventListener(i,()=>this.cancelWelcome(),{capture:!0,passive:!0})}land(e){this.moveTo(...e.position),this.eyeOffset=this.eyeLift=0,this[this.heightKey]=(e.eyeHeight??1.55)-1.55,this.lens=e.lens,this.lensWeight=this.lens?1:0,this.uprightTarget=this.uprightness=this.uprightSpeed=0,[this.yaw,this.pitch]=this.lookAngles(e.position,e.lookAt,e.eyeHeight),this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.welcoming=!wt,this.welcomeDelay=.8}refreshWelcome(){if(!(!this.welcoming||this.welcomeDelay>0)&&(this.view=this.app.viewpoints.welcomeView(),this.lookTarget=this.view.lookAt,!this.path)){let[e,i]=this.lookAngles([this.x,this.y],this.lookTarget,this.view.eyeHeight);this.targetYaw=this.yaw+pi(this.yaw,e),this.targetPitch=i}}cancelWelcome(){this.welcoming&&(this.welcoming=!1,!(this.welcomeDelay>0)&&this.stopWalk())}coastLook(e=0){let[i,r]=e?[this.targetYaw-this.yaw,this.targetPitch-this.pitch]:[0,0],a=Sn/2-e;this.targetYaw=this.yaw+i+this.yawSpeed*a,this.targetPitch=st(this.pitch+r+this.pitchSpeed*a,-.9,.8),this.coast={elapsed:0,yaw:[this.targetYaw-this.yaw,this.yawSpeed],pitch:[this.targetPitch-this.pitch,this.pitchSpeed]}}stepCoast(e){let{coast:i}=this,{elapsed:r}=i;i.elapsed+=e;for(let[a,n]of[["yaw","yawSpeed"],["pitch","pitchSpeed"]]){let s=Qh(...i[a],Sn,i.elapsed)-Qh(...i[a],Sn,r);this[a]+=s,this[n]=s/e}i.elapsed<Sn||(this.yawSpeed=this.pitchSpeed=0,this.coast=null)}stopWalk(){this.welcoming=!1,this.path=this.plan=this.onArrival=this.view=this.lookTarget=null,this.isSettling=!1,this.uprightTarget=this.uprightness,this.uprightSpeed=0,this.isLookingFreely||this.coastLook(),this.app.framesToDraw=2}freeLook(){this.isLookingFreely||this.coastLook(),this.isLookingFreely=!0,this.isSettling=!1,this.uprightTarget=0}drag(e,i,r){this.followTime=r,this.isDragging||(this.freeLook(),this.carriedYaw=this.yawSpeed,this.carriedPitch=this.pitchSpeed,this.yawSpeed=this.pitchSpeed=0,this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.coast=null,this.isDragging=!0),this.targetYaw+=e,this.targetPitch=st(this.targetPitch+i,-.9,.8)}release(){this.isDragging=!1,this.isLookingFreely&&this.coastLook(this.followTime)}fadeCarried(e){if(!this.carriedYaw&&!this.carriedPitch)return;let i=Math.exp(-e/au),r=this.carriedYaw*au*(1-i),a=this.carriedPitch*au*(1-i);this.yaw+=r,this.targetYaw+=r,this.pitch+=a,this.targetPitch+=a,this.carriedYaw=Math.abs(this.carriedYaw)>.002?this.carriedYaw*i:0,this.carriedPitch=Math.abs(this.carriedPitch)>.002?this.carriedPitch*i:0}pressTurn(e){this.freeLook(),this.nudge=e*jb}lookAngles(e,i,r=1.55){return[Math.atan2(i[0]-e[0],i[1]-e[1]),Math.atan2(i[2]-r,Math.hypot(i[0]-e[0],i[1]-e[1]))]}interiorFov(){let{app:e}=this;return e.stage.width/e.stage.height<.8?74:e.stage.width/e.stage.height<1.3?66:58}apply(){let{app:e}=this,{camera:i,width:r,height:a}=e.stage;i.position.copy(e.viewpoints.toWorld(this.cameraX,this.cameraY,1.55+this.eyeOffset+this.eyeLift)),i.fov=this.lens?Mt(this.interiorFov(),e.viewpoints.lensToFov(this.lens),this.lensWeight):this.interiorFov(),i.near=.06;let n=st(this.pitch,-.25,.25)*this.uprightness,s=this.pitch-n,o=Math.cos(s);if(i.lookAt(i.position.x+Math.sin(this.yaw)*o,i.position.y+Math.sin(s),i.position.z-Math.cos(this.yaw)*o),n){let l=a/2*Math.tan(n)/Math.tan(i.fov*Math.PI/360);i.setViewOffset(r,a,0,-l,r,a)}else i.clearViewOffset()}moveTo(e,i){this.placeAt(e,i),this.path=this.plan=this.coast=this.onArrival=this.view=this.lookTarget=null,this.isSettling=this.isLookingFreely=this.isDragging=this.welcoming=!1,this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.uprightTarget=this.uprightness,this.yawSpeed=this.pitchSpeed=this.uprightSpeed=this.nudge=0}placeAt(e,i){this.waitingForDoor=!1,this.x=this.cameraX=e,this.y=this.cameraY=i,this.cameraZone=this.app.navigation.currentZone,this.cameraSpeedX=this.cameraSpeedY=0,this.speedUpX=this.speedUpY=this.wheelSpeed=this.turnSpeed=this.turnChange=0,this.carriedYaw=this.carriedPitch=0}canReach(e,i){let r=this.app.navigation;return r.crossesClosedDoor?.(e,i)?!1:(r.clearStep??r.isClear)(e,i,e[2])}drift(e){let i=this.app.navigation,r=this.app.input.pressedKeys,a=Number(r.has("d"))-Number(r.has("a")),n=Number(r.has("w"))-Number(r.has("s")),s=(this.cameraZone===2?Wb:Vb)/Math.max(1,Math.hypot(a,n));this.wheelSpeed*=Math.exp(-e/lg);let o=n*s+this.wheelSpeed,[l,c]=[Math.sin(this.yaw),Math.cos(this.yaw)],h=[l*o+c*a*s,c*o-l*a*s],d=[this.x,this.y,this.cameraZone];for(let[u,p,g]of[[0,"cameraSpeedX","speedUpX"],[1,"cameraSpeedY","speedUpY"]]){Ri(this,p,g,h[u],lg,1/0,e),this[p]+=st(h[u]-this[p],-cg*e,cg*e);let v=this.roomAhead(d,u,Math.sign(this[p]));Math.abs(this[p])>v&&(this[p]=Math.sign(this[p])*v,this[g]=0);let f=[this.x,this.y];f[u]+=this[p]*e;let m=[...f,i.zoneOf?.(...f,this.cameraZone)];i.isFree(...f)&&this.canReach([this.x,this.y,this.cameraZone],m)&&this.canReach(d,m)?([this.x,this.y]=f,this.cameraZone=i.updateZone?.(...f)):this[p]=this[g]=0}return this.cameraX=this.x,this.cameraY=this.y,Math.hypot(this.cameraSpeedX,this.cameraSpeedY)>.002||!!a||!!n}roomAhead(e,i,r){if(!r)return 1/0;let a=this.app.navigation,n=l=>{let c=[e[0],e[1]];return c[i]+=r*l,this.canReach(e,[...c,a.zoneOf?.(...c,e[2])])};if(n(hg))return 1/0;let[s,o]=[0,hg];for(let l=0;l<6;l++){let c=(s+o)/2;n(c)?s=c:o=c}return Math.min(Math.sqrt(2*Gb*s),s/.14)}walkTo(e,i,r,a){let{app:n}=this;a||this.cancelWelcome(),this.cameraZone??=n.navigation.currentZone;let s=n.navigation.findPath([this.cameraX,this.cameraY,this.cameraZone],e);if(!s){this.stopWalk();return}if(n.navigation.isTwoLevel&&(n.navigation.currentZone=this.cameraZone),this.isSettling=!1,this.view=a??(r&&Object.values(n.roomViews).find(o=>o.lookAt===r)),r&&(this.uprightTarget=1),this.view&&(this.lens??=this.view.lens,this.lensSpeed=this.weightSpeed=this.heightSpeed=0,this.viewTime=st(.35+ms(this.x,this.y,s)/10,.35,1.2)),this.onArrival=i,this.lookTarget=r||null,this.isLookingFreely=!1,this.coast=null,n.framesToDraw=2,wt&&(!n.navigation.isTwoLevel||n.navigation.isUpperOpen)){if(n.navigation.isTwoLevel&&s.length){let[o,l,c]=s.at(-1);n.navigation.currentZone=c,this.eyeOffset=n.navigation.floorHeightAt(o,l,c),this.eyeOffsetSpeed=0}this.placeAt(...s.at(-1)||[this.x,this.y]),this.path=[]}else this.path=og(s,n.navigation.clearStep??n.navigation.isClear),this.path.shift(),this.joinRoad(),this.planRoad()}get heightKey(){return this.app.navigation.isTwoLevel?"eyeLift":"eyeOffset"}frameView(e){wt&&(this.uprightness=this.uprightTarget),Ri(this,"uprightness","uprightSpeed",this.uprightTarget,.6,3,e);let i=Math.abs(this.uprightness-this.uprightTarget)>1e-4;if(i||(this.uprightness=this.uprightTarget,this.uprightSpeed=0),!this.view)return i;let r=(a,n,s)=>{wt||Ri(this,a,n,s,this.viewTime,1/0,e),wt||Math.abs(this[a]-s)<1e-4?(this[a]=s,this[n]=0):i=!0};return this.view.lens&&r("lens","lensSpeed",this.view.lens),r("lensWeight","weightSpeed",this.view.lens?1:0),!this.lensWeight&&!this.view.lens&&(this.lens=void 0),r(this.heightKey,"heightSpeed",(this.view.eyeHeight??1.55)-1.55),i}joinRoad(){let e=Math.hypot(this.cameraSpeedX,this.cameraSpeedY);if(e<.05||this.path.length<2)return;let i=[this.x,this.y,this.cameraZone],r=Math.min(1.3,e*.4,ms(this.x,this.y,this.path));for(let a=r;a>.12;a*=.5){let n=[],s=0,o=i,l=i;for(let c of this.path){if(s+=Math.hypot(c[0]-o[0],c[1]-o[1]),c[2]!==i[2])break;let h=c.slice(),d=Hi(s/a);if(h[0]=Mt(this.x+s*this.cameraSpeedX/e,c[0],d),h[1]=Mt(this.y+s*this.cameraSpeedY/e,c[1],d),!this.canReach(l,h))break;if(d===1){this.path.splice(0,n.length,...n);return}n.push(h),l=h,o=c}}}planRoad(){let e=this.app.navigation,i=[[this.x,this.y,this.cameraZone]];this.stop=0;for(let l of this.path){if(!e.isUpperOpen&&e.crossesClosedDoor?.(i.at(-1),l)){let[c,h]=i.at(-1);this.stop=ms(c,h,this.path.slice(i.length-1));break}i.push(l)}for(let l=Yb;this.stop&&i.length>1&&l>0;){let c=i.pop(),h=Math.hypot(c[0]-i.at(-1)[0],c[1]-i.at(-1)[1]);this.stop+=h,l-=h}if(this.plan=null,i.length<2)return;let r=new Uint8Array(i.length);for(let l=1;l<i.length-1;l++){let c=i[l-1],h=i[l+1];c[2]===h[2]&&!this.canReach(c,h)&&r.fill(1,Math.max(0,l-3),l+4)}let a=i.map((l,c)=>{let[h,d]=[i[c-1],i[c+1]],u=this.welcoming?Hb:l[2]===2?kb:ru;if(!h||!d)return u;let p=pi(Math.atan2(l[0]-h[0],l[1]-h[1]),Math.atan2(d[0]-l[0],d[1]-l[1])),g=Math.abs(p)/Math.max(.01,Math.hypot(d[0]-l[0],d[1]-l[1]));return(r[c]?qb:1)*(u/(1+.022*Math.min(g,9)))}),n=new Array(i.length),s;for(let l=i.length-1;l>=0;l--){let c=i[l];c[2]!==2&&(s=c),n[l]=this.app.twoLevel.stairPitch(c,s,i.at(-1))}let o=l=>this.lookAngles(l,this.lookTarget,this.view?.eyeHeight);this.plan=ng({points:i,limits:a,pitches:n,start:{speed:Math.min(ru,Math.hypot(this.cameraSpeedX,this.cameraSpeedY)),yaw:this.yaw,yawSpeed:st(this.yawSpeed,-yn,yn),pitch:this.pitch,pitchSpeed:this.pitchSpeed},end:this.lookTarget&&!this.stop?o(i.at(-1)):void 0,aims:this.welcoming?o:void 0}),this.planTime=0}advanceRoad(e,i){let r=[this.x,this.y,this.cameraZone],a=this.app.navigation,n=s=>this.canReach(r,s);for(;e>0&&this.path.length;){let[s]=this.path,{x:o,y:l}=this,c=Math.hypot(s[0]-o,s[1]-l),h=y=>{let[M,_]=[Mt(o,s[0],y),Mt(l,s[1],y)];return[M,_,a.zoneOf?.(M,_,this.cameraZone)]},[d,u]=[o-r[0],l-r[1]],p=((s[0]-o)*d+(s[1]-l)*u)/Math.max(c,1e-9),g=Math.sqrt(Math.max(0,e**2-d**2-u**2+p**2))-p,v=c>g?Math.max(0,g)/c:1,f=v===1?s:h(v),m=(r[0]!==o||r[1]!==l)&&!n(f);if(m){let y=0;for(let M=v,_=0;_<6;_++){let b=(y+M)/2;n(h(b))?y=b:M=b}f=h(y)}if([this.x,this.y]=f,m||v<1)break;this.path.shift()}this.cameraZone=a.updateZone?.(this.x,this.y),this.cameraSpeedX=(this.x-r[0])/i,this.cameraSpeedY=(this.y-r[1])/i,this.cameraX=this.x,this.cameraY=this.y}stepRoad(e){let i=this.app.navigation;if(!this.path.length||e<=0)return;this.stop&&i.isUpperOpen&&this.planRoad();let{plan:r}=this,a=!r||this.planTime+e>=r.duration;if(this.waitingForDoor=a&&!!this.stop,this.waitingForDoor){this.cameraSpeedX=this.cameraSpeedY=0,this.app.twoLevel.warnClosedDoor();return}if(a&&!r){this.path.length=0;return}let n=ms(this.x,this.y,this.path)-this.stop,s=r.at(this.planTime,"s"),o=r.at(this.planTime+e,"s")-s,l=r.length-n-s,c=o-l*(1-Math.exp(-e/.1));if(this.advanceRoad(a?n:st(c,0,ru*e),e),a&&n<.001&&(this.path.length=0),this.welcoming){let h=[this.x,this.y],[d,u]=this.lookAngles(h,this.lookTarget,this.view?.eyeHeight);this.targetYaw=this.yaw+pi(this.yaw,d),this.targetPitch=u}}lookAlongPlan(e){let i=this.plan.at(this.planTime,"yaw"),r=this.plan.at(this.planTime,"pitch");this.yawSpeed=(i-this.yaw)/e,this.pitchSpeed=(r-this.pitch)/e,this.yaw=i,this.pitch=r,this.targetYaw=this.plan.yaw,this.targetPitch=this.plan.pitch}turnByKeys(e){let i=this.app.input.pressedKeys,a=Number(i.has("right"))-Number(i.has("left"))||Math.sign(this.nudge);return this.nudge=Math.sign(this.nudge)*Math.max(0,Math.abs(this.nudge)-e),!a&&Math.abs(this.turnSpeed)<.001?(this.turnSpeed=this.turnChange=0,!1):(Ri(this,"turnSpeed","turnChange",a*Xb,.3,1/0,e),this.yaw+=this.turnSpeed*e,this.targetYaw+=this.turnSpeed*e,!0)}step(e){if(!Number.isFinite(e)||e<.001)return!1;let{app:i}=this;if(this.welcoming&&globalThis.document?.hidden)return!1;if(this.welcoming&&this.welcomeDelay>0){if(this.welcomeDelay-=e,this.welcomeDelay>0)return!0;let d=i.viewpoints.welcomeView();this.walkTo(d.position,()=>{this.welcoming=!1},d.lookAt,d)}let r=i.input.pressedKeys;["w","a","s","d"].some(d=>r.has(d))&&(this.path||this.isSettling)&&this.stopWalk();let n=this.frameView(e);if(this.cameraZone??=i.navigation.currentZone,this.path){if(this.stepRoad(e),!this.path)return!0;if(this.waitingForDoor||(n=!0),!this.path.length&&(this.cameraSpeedX=this.cameraSpeedY=0,this.path=null,this.isSettling=!this.isLookingFreely,this.lookTarget&&!this.isLookingFreely&&(this.welcoming||!this.plan))){let[d,u]=this.lookAngles([this.x,this.y],this.lookTarget,this.view?.eyeHeight);this.targetYaw=this.yaw+pi(this.yaw,d),this.targetPitch=u}}if(this.isSettling&&!this.path){let d=Math.abs(this.targetYaw-this.yaw)+Math.abs(this.targetPitch-this.pitch);if(this.welcoming?d<25e-5:d<.03&&Math.hypot(this.yawSpeed,this.pitchSpeed)<.045){this.isSettling=!1;let u=this.onArrival;if(this.onArrival=null,u)return u(),!0}}if(!this.path&&e>0&&this.drift(e)&&(n=!0),n&&i.mode==="apartment"){let d=i.navigation.isTwoLevel?i.navigation.levelRoomAt(this.cameraX,this.cameraY,this.cameraZone):i.navigation.roomAt(this.cameraX,this.cameraY);d!==i.currentRoom&&i.panel.showRoom(d)}i.navigation.isTwoLevel&&i.twoLevel.updateEyeHeight(e)&&(n=!0);let s=this.yaw,o=this.pitch,l=!this.isLookingFreely,c=l&&(this.path||this.isSettling)?.34:this.isDragging?this.followTime:Sn,h=l?yn:14;if(this.fadeCarried(e),this.turnByKeys(e)&&(n=!0),this.plan&&l&&!this.welcoming&&e>0?(this.planTime=Math.min(this.planTime+e,this.plan.duration),this.lookAlongPlan(e),!this.path&&this.planTime>=this.plan.duration&&(this.plan=null)):(this.plan&&(this.planTime+=e),this.path||(this.plan=null),this.coast&&e>0?this.stepCoast(e):(Ri(this,"yaw","yawSpeed",this.targetYaw,c,h,e),Ri(this,"pitch","pitchSpeed",this.targetPitch,c,h,e))),l&&e>0){let d=Math.hypot(this.yaw-s,this.pitch-o);if(d>yn*e){let u=yn*e/d;this.yaw=Mt(s,this.yaw,u),this.pitch=Mt(o,this.pitch,u),this.yawSpeed*=u,this.pitchSpeed*=u}}return Math.abs(this.yaw-s)+Math.abs(this.pitch-o)>5e-5&&(n=!0),n}};var Zb=.0012,ug=.05;function dg(){let t=.016666666666666666,e=0;return i=>{let r=st(i,.001,ug),a=Math.max(1,Math.round(r/t)),n=r-a*t;return Math.abs(n)<Zb?(e=0,t+=.05*n/a,Math.min(ug,a*t)):(++e>8&&r<.03&&(t=r),r)}}function pg(){let t=0,e=1,i=0,r=0,a=()=>{let n=r/i;i>30&&n>.0185&&!(n>.031&&n<.036)&&(e=Math.max(.65,e*.85)),i=r=0};return(n,s,o,l)=>n==="flight"?(t=0,l<.05&&(i++,r+=l),1.15*e):(i&&a(),t=s?0:t+o,t>.6?9:n==="apartment"?1.3*e:1.4)}function fg(){let t=null;return(e,i,r)=>{if(!i||!e){for(let[a,n]of t??[])a.layers.mask=n;t=null;return}t||(t=[],e.root.traverse(a=>{let n=a.userData.part||"";!a.isMesh||!e.isHiddenInFlight(n,r)||(t.push([a,a.layers.mask]),a.layers.set(31))}))}}var mg={time:6,pixels:1e6,steps:5};function nu({waitFrame:t,isPaused:e,isCovered:i,getInterval:r,getPortion:a}){let n=[],s=0,o=performance.now(),l=0,c=0,h=0;function d(){if(o=performance.now(),c=0,h=0,e()){t().then(d);return}++s>=r()&&(s=0,l=3,n.shift()()),n.length&&t().then(d)}let u=()=>{let{time:m,pixels:y,steps:M=1/0}=a();return performance.now()-o<m&&c<y&&h<M},p=(m=0,y=!1)=>(h++,c+=m,!y&&i()&&!e()&&u()?Promise.resolve():new Promise(M=>{n.push(M),n.length===1&&t().then(d)}));return{nextStep:p,nextPortion:()=>p(0,!0),isBusy:()=>n.length>0||performance.now()-o<250,extraTime:()=>i()?a().time:0,isAfterStep:()=>l>0&&l-- >0}}function gg(){let a={},n=null,s=0,o=0,l=0,c=[],h=()=>{s=o=l=0,c=[]},d=g=>g>=.02,u=g=>{let v=c.map(f=>!d(f)||f<=g.mean*.92);return v.every(f=>f===v[0])?v[0]:null};return{judge:(g,v,f)=>{let m=a[f]??={ratio:v,trial:null,isSettled:!1};if(m!==n)return n=m,h(),m.ratio;if(m.ratio=v,l+=g,m.isSettled||l<.5||(s++,o+=g,o<2)||(c=[...c,o/s].slice(-2),s=o=0,c.length<2))return v;if(m.trial){let y=u(m.trial);if(y===null)return v;if(!y)return m.isSettled=!0,m.ratio=m.trial.ratio;m.trial=null}return!c.every(d)||v<=.85?v:(m.trial={mean:c.reduce((y,M)=>y+M)/c.length,ratio:v},h(),m.ratio=Math.max(.8,v*.82))},restart:h}}var vg=60,ul=class{constructor(e){this.app=e,this.walkIdleTime=0;for(let i of["pointerdown","pointermove","wheel","keydown","resize","visibilitychange"])addEventListener(i,()=>this.wake(),{passive:!0});this.isOddFrame=!1,this.smoothedDelta=1/60,this.lastFrameTime=performance.now(),this.ratioGuard=gg(),this.frameClock=dg()}wake(){this.walkIdleTime=0}step(e){let{app:i}=this,r=(e-this.lastFrameTime)/1e3;this.lastFrameTime=e,this.smoothedDelta=r>.06?Math.min(r,.05):this.smoothedDelta*.8+r*.2;let a=this.smoothedDelta;if(startupGuard.isStopped)return;if(ye("#request-dialog").open){this.keepFrame();return}i.stage.needsResize&&(i.stage.needsResize=!1,i.stage.resize()),i.stage.isBusyFrame=i.mode==="flight";let{hasMoved:n,needsCamera:s}=this.move(e,a,r);if(i.stage.isBusyFrame||=i.mode==="flight",ht&&this.limitPhoneLoad(n,a,r),ht&&i.mode==="tower"&&i.flights.isHolding&&!n&&i.stage.hasFrame&&i.stage.findFrameWork(!1)<0){this.ratioGuard.restart(),i.stage.doFrameWork(!0);return}let o=this.updateApartment(s,a),l=this.checkCalm(r);this.updateIdleTime(o,a);let c=this.isSleeping();if(!this.shouldDraw(e,o,c))return;let h=!c&&(o||i.mode==="tower");i.building.uniforms.uTime.value+=Math.min(.05,h?a:a*2),i.stage.drawFrame(),i.onHouseFrame&&i.mode==="tower"&&i.onHouseFrame(),i.framesToDraw=Math.max(0,i.framesToDraw-1),o&&l&&this.adjustSharpness(r)}keepFrame(){let{app:e}=this;e.stage.hasFrame||(e.mode==="apartment"?e.walker.apply():e.mode==="tower"&&e.orbit.apply(),e.stage.drawFrame())}move(e,i,r){let{app:a}=this;if(a.mode==="flight"){a.flights.step(i);let{flight:o,flights:l,stage:c}=a;if(o){let h=(o.isReturning?o.progress:1-o.progress)*o.duration;l.rotationSmoother.apply(i,h,c.width,c.height)}else l.rotationSmoother.reset();return{hasMoved:!1,needsCamera:!0}}if(a.mode==="tower"){if(a.opening)return(a.framesToDraw||!a.stage.hasFrame)&&a.orbit.apply(),{hasMoved:!1,needsCamera:!a.stage.hasFrame};a.selection.updateNearestApartment(e),a.flights.stepWaiting(i);let o=a.orbit.step(i);return!o&&!a.framesToDraw?{hasMoved:!1,needsCamera:!1}:(a.orbit.apply(),{hasMoved:o,needsCamera:!0})}if(a.mode!=="apartment")return{hasMoved:!1,needsCamera:!1};let n=this.frameClock(r),s=a.walker.step(n);return a.input.updateMarker(s),!s&&!a.framesToDraw?{hasMoved:s,needsCamera:!1}:(a.walker.apply(),a.panel.moveMarker(a.walker),{hasMoved:s,needsCamera:!0})}limitPhoneLoad(e,i,r){let{app:a}=this,{stage:n,flight:s,apartment:o}=a,l=n.getRatioCap(a.mode,e,i,r);l!==n.ratioCap&&(n.ratioCap=l,n.needsResize=!0);let c=a.mode==="flight",h=c&&(s.isInward&&!s.isReturning||!s.isNearWindow);n.cullFlight(o,h,a.viewpoints.currentEntrance().room),c&&(a.building.uniforms.uUpperOpen.value=h||!o.upperLevelReady?0:1)}updateApartment(e,i){let{app:r}=this,{apartment:a}=r,n=r.mode==="apartment";if(a?.fire?.step(i,r.stage.camera,n?r.navigation.isVisible:null),a&&a.tick(i))return!0;if(a?.reflections?.pending&&a.isComplete){let s=r.mode==="tower"&&!r.input.drag&&a.floor===r.selectedFloor;(n?!e:s)&&r.loader.captureReflections(a)&&(r.framesToDraw=2,this.ratioGuard.restart())}return e}updateIdleTime(e,i){let{app:r}=this,a=r.mode==="apartment"&&!e&&!r.framesToDraw&&!r.input.pressedKeys.size&&(!r.walker.path||r.walker.waitingForDoor);this.isOddFrame=!this.isOddFrame,this.walkIdleTime=a?this.walkIdleTime+i:0}isApartmentIdle(){return this.walkIdleTime>=vg&&!this.app.apartment?.fire?.inView}isSleeping(){let{app:e}=this;return e.mode==="tower"&&!ht&&e.orbit.idleTime>vg||this.isApartmentIdle()}shouldDraw(e,i,r){let{app:a}=this;return!a.stage.hasFrame||a.stage.hasFrameWork?!0:r&&this.isOddFrame?!1:i||a.framesToDraw>0?!0:a.onHouseFrame?!1:!ht&&!wt&&(a.mode==="tower"||this.isApartmentIdle()||this.isOddFrame)?!0:(ht||wt)&&a.mode==="apartment"&&a.apartment.fire&&a.apartment.fire.needsDraw(e,a.stage.camera,a.navigation.isVisible)}checkCalm(e){let{app:i}=this,r=e<.2&&i.mode!=="flight"&&!i.loader.currentLoad&&!i.stage.isPreparing();return r||this.ratioGuard.restart(),!i.stage.isAfterQuietStep()&&r}adjustSharpness(e){let{app:i}=this,r=this.ratioGuard.judge(e,i.stage.pixelRatio,i.mode);r!==i.stage.pixelRatio&&(i.stage.pixelRatio=r,i.stage.needsResize=!0)}start(){let e=i=>{requestAnimationFrame(e),this.step(i)};requestAnimationFrame(e)}};var su=null,xg=new Set,$b=new Jt,ou={},_g=t=>{if(!ou[t]){let e=ou[t]=new Si(new Uint8Array([255,255,255,255]),1,1);e.channel=t,e.needsUpdate=!0}return ou[t]},dl=async(t,e,i=20,r=()=>!1)=>{let a=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0),n=0;t.flush();do await e();while(++n<i&&!r()&&t.clientWaitSync(a,0,0)===t.TIMEOUT_EXPIRED);return t.deleteSync(a),n};async function yg(t,e,i){su??=[new bt(4,4,{...tr(t),samples:4}),new bt(4,4,tr(t)),new bt(4,4,{type:Bt})];let r=t.getContext();await dl(r,i);let a=performance.now(),n=0,s=1;for(let o of e){let l=o.material,c=o.geometry;if(!l||Array.isArray(l))continue;let h=t.properties.get(l).currentProgram;if(!h)continue;let d=[h.id,l.side,l.transparent,l.depthWrite,l.depthTest,l.blending,...Object.entries(c.attributes).map(([u,p])=>u+p.itemSize+p.array.constructor.name+p.normalized)].join();if(!xg.has(d)){xg.add(d);for(let u of o.layers.isEnabled(ss)?su:su.slice(0,2)){let p=t.getRenderTarget(),g=o.frustumCulled,v=o.visible,f=[];for(let m of["map","normalMap","lightMap"])l[m]&&(f.push([l,m,l[m]]),l[m]=_g(l[m].channel));if(l.uniforms)for(let m of["uColorMap","uNormalMap","uRoughnessMap","uLightmap"])l.uniforms[m]&&(f.push([l.uniforms[m],"value",l.uniforms[m].value]),l.uniforms[m].value=_g(0));o.frustumCulled=!1,o.visible=!0,t.setRenderTarget(u),t.render(o,$b),t.setRenderTarget(p),o.frustumCulled=g,o.visible=v;for(let[m,y,M]of f)m[y]=M;if(++n>=s){let m=await dl(r,i),y=performance.now();s=m<2&&y-a<24?Math.min(4,s+1):1,a=y,n=0}}}}}var Kb=new xt,Mg=new Set,bg=new WeakMap,Jb=t=>{let e=[];return t.traverse(i=>{(i.isMesh||i.isPoints)&&e.push(i)}),e},wg=({geometry:t})=>[t.index,...Object.values(t.attributes)].reduce((e,i)=>`${e},${i?.version??i?.data?.version??""}`,t.id);function Qb(t,e,i){let r=t.getRenderTarget(),{autoClear:a}=t,{frustumCulled:n,visible:s}=e,o=t.getScissorTest(),l=t.getScissor(Kb);try{e.frustumCulled=!1,e.visible=!0,t.autoClear=!1,t.setRenderTarget(null),t.setScissorTest(!0),t.setScissor(0,0,1,1),t.render(e,i)}finally{t.setScissor(l),t.setScissorTest(o),t.setRenderTarget(r),t.autoClear=a,e.frustumCulled=n,e.visible=s}}var pl=null;function ew(t){if(!pl){let e=t.getContext();pl=new bt(1,1,{samples:e.getParameter(e.SAMPLES),internalFormat:"RGBA8",colorSpace:t.outputColorSpace}),pl.isXRRenderTarget=!0}return pl}function Sg(t,e,i,r){let a=t.getRenderTarget(),{frustumCulled:n,visible:s}=e;e.frustumCulled=!1,e.visible=!0,t.setRenderTarget(r),t.render(e,i),t.setRenderTarget(a),e.frustumCulled=n,e.visible=s}function tw(t,e){let i=new Map;for(let r of e)for(let a of[].concat(r.material)){let{programs:n}=t.properties.get(a);if(!n)continue;let s=[...n.values()].map(o=>o.id).sort().join();!Mg.has(s)&&!i.has(s)&&i.set(s,r)}return i}var iw=t=>t.filter(e=>bg.get(e)!==wg(e));async function lu(t,e,{countLimit:i,timeLimit:r,nextStep:a,runPortion:n,isStale:s,opening:o,cold:l}){let c=0;for(;c<t.length;){if(await a(),s())return;await n(h=>{o&&(h=0);let d=performance.now(),u=0;for(;c<t.length&&!s();){let p=l?.has(t[c]);if(p&&u||(e(t[c++]),p||o&&u>=5))return;let g=performance.now()-d;if(g>Math.max(r,h)||++u>=i&&g>=h)return}})}}async function Eg({renderer:t,roots:e,camera:i,isPhone:r,opening:a,nextStep:n,inFrame:s,afterFrame:o,isStale:l=()=>!1}){let c=e.flatMap(Jb),h={nextStep:n,isStale:l,opening:a},d=()=>{let v=iw(c);if(a){let f=new Map;for(let m of v)for(let y of[].concat(m.material))!f.has(y)&&!t.properties.get(y).programs?.size&&f.set(y,m);h.cold=new Set(f.values())}return v},u=new Jt,p=v=>f=>{v(f),bg.set(f,wg(f))};if(r){if(await lu([...tw(t,c)],([v,f])=>{Sg(t,f,i,ew(t)),Mg.add(v)},{...h,runPortion:o,countLimit:1,timeLimit:0}),l())return;await lu(d(),p(v=>Qb(t,v,u)),{...h,runPortion:s,countLimit:28,timeLimit:6});return}if(await yg(t,c,n),l())return;let g=new bt(4,4,tr(t));await lu(d(),p(v=>Sg(t,v,u,g)),{...h,runPortion:v=>v(0),countLimit:28,timeLimit:6}),g.dispose()}var rw=600,aw={time:ht?8:12,pixels:12e5},nw={time:ht?30:12,pixels:1/0},sw=6,fl=class{constructor(e){this.app=e,this.canvas=ye("#scene");try{this.renderer=new Zp({canvas:this.canvas,antialias:ht,powerPreference:"high-performance"})}catch(n){throw document.body.dataset.mode="no-webgl",startupGuard.stop(),n}this.renderer.toneMapping=ho,this.renderer.toneMappingExposure=1.12,this.renderer.debug.checkShaderErrors=!1,this.canvas.addEventListener("webglcontextlost",n=>{n.preventDefault();let s;try{e.mode!=="loading"&&(s=e.selectedFloor)}catch{}startupGuard.handleContextLoss(s)}),this.scene=new qr,this.camera=new Jt(30,1,1,9e3),this.postProcessing=ht?null:lf(this.renderer),this.width=0,this.height=0,this.pixelRatio=Math.min(devicePixelRatio||1,ht?1.5:Fr?1.25:1.5),startupGuard.isReduced&&(this.pixelRatio=Math.min(this.pixelRatio,1)),this.ratioCap=9,this.getRatioCap=pg(),this.cullFlight=fg(),addEventListener("resize",()=>this.resize()),this.frameWork=[],this.isBusyFrame=!1,this.hasFrame=!1,this.resize();let i=()=>e.mode==="flight"||this.isBusyFrame,r=nu({waitFrame:ht?()=>new Promise(requestAnimationFrame):$r,isPaused:i,isCovered:()=>e.opening||ht&&!window.READY||e.flights?.isHolding,getInterval:()=>ht&&window.READY&&e.mode==="tower"&&!e.flights.isHolding?4:1,getPortion:()=>e.opening?mg:window.READY?aw:nw});this.isOccupied=()=>document.hidden||startupGuard.isStopped||i()||e.mode!=="tower"||!!e.loader.currentLoad||!!e.input.drag||r.isBusy(),this.untilQuiet=async()=>{for(;this.isOccupied();)await $r()};let a=nu({waitFrame:ht?()=>new Promise(requestAnimationFrame):$r,isPaused:this.isOccupied,isCovered:()=>!1,getInterval:()=>sw});this.nextQuietStep=a.nextStep,this.isAfterQuietStep=a.isAfterStep,this.nextStep=r.nextStep,this.nextPortion=r.nextPortion,this.isPreparing=r.isBusy,this.extraTime=r.extraTime,this.needsResize=!1}currentRatio(){return Math.min(this.pixelRatio,this.ratioCap)}resize(){let{app:e}=this;this.renderer.setPixelRatio(this.currentRatio()),(this.width!==innerWidth||this.height!==innerHeight)&&(this.width=innerWidth,this.height=innerHeight,this.renderer.setSize(this.width,this.height,!1)),this.hasFrame=!1,this.postProcessing&&this.postProcessing.size(Math.floor(this.width*this.pixelRatio),Math.floor(this.height*this.pixelRatio)),e.apartment&&this.prepareReflections(e.apartment),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),e.framesToDraw=2}async compileForScreen(e,i){let r=new Map;e.traverse(n=>{n.material&&r.set(n.material,n)}),await i();let a=performance.now();for(let n of r.values()){let s=this.renderer.info.programs.length;this.renderer.compile(n,this.camera,this.scene),(this.renderer.info.programs.length!==s||performance.now()-a>3)&&(await i(),a=performance.now())}await hn(this.renderer.compileAsync(e,this.camera,this.scene),15e3)}async compileShaders(e=this.scene,{isQuiet:i=!1}={}){let r=i?this.nextQuietStep:this.nextStep;if(ht&&e!==this.scene&&window.READY)return this.compileForScreen(e,r);let a=this.postProcessing?this.postProcessing.target:null;if(e!==this.scene&&window.READY){let s=new Map;e.traverse(c=>{c.material&&s.set(c.material,c)}),await r();let o=this.renderer.info.programs.length,l=performance.now();for(let c of s.values())this.renderer.setRenderTarget(a),this.renderer.compile(c,this.camera,this.scene),this.renderer.setRenderTarget(null),(this.renderer.info.programs.length>o||performance.now()-l>3)&&(await r(),o=this.renderer.info.programs.length,l=performance.now())}this.renderer.setRenderTarget(a);let n=this.renderer.compileAsync(e,this.camera,this.scene);this.renderer.setRenderTarget(null),await hn(n,15e3)}drawBeforeShow(e,i,{isQuiet:r=!1}={}){return Eg({renderer:this.renderer,roots:e,camera:this.camera,isPhone:ht,opening:this.app.opening,nextStep:r?this.nextQuietStep:this.app.opening&&!ht?this.nextPortion:this.nextStep,inFrame:a=>this.inFrame(a,r),afterFrame:a=>this.afterFrame(a,r),isStale:i})}finishGpuWork(e){return dl(this.renderer.getContext(),$r,rw,e)}prepareReflections(e){e.resizeReflections(this.width*this.pixelRatio,this.height*this.pixelRatio)}setInteriorExposure(e){this.renderer.toneMappingExposure=Mt(1.12,.86,e),this.postProcessing&&(this.postProcessing.strength=Mt(.34,.13,e))}inFrame(e,i=!1){return this.addFrameWork({work:e,isQuiet:i,isLate:!1})}afterFrame(e,i=!1){return this.addFrameWork({work:e,isQuiet:i,isLate:!0})}addFrameWork(e){return this.app.framesToDraw=Math.max(this.app.framesToDraw,1),new Promise((i,r)=>{this.frameWork.push({...e,resolve:i,reject:r})})}findFrameWork(...e){return this.frameWork.findIndex(({isQuiet:i,isLate:r})=>e.includes(r)&&(!i||!this.isOccupied()))}get hasFrameWork(){return!this.isBusyFrame&&this.findFrameWork(!1,!0)>=0}doFrameWork(e){if(!this.frameWork.length||this.isBusyFrame||this.app.mode==="flight")return!1;let i=this.findFrameWork(e);if(i<0)return!1;let[{work:r,resolve:a,reject:n}]=this.frameWork.splice(i,1);try{a(r(this.extraTime()))}catch(s){n(s)}return this.frameWork.length&&(this.app.framesToDraw=Math.max(this.app.framesToDraw,2)),!0}drawFrame(){let{app:e}=this,i=this.doFrameWork(!1);e.apartment&&e.apartment.fire&&e.apartment.root.visible&&e.apartment.fire.prepareDraw(this.renderer,this.camera,e.mode==="apartment"?e.navigation.isVisible:null),e.building.uniforms.uPixelSize.value=2*Math.tan(this.camera.fov*Math.PI/360)/(this.height*this.currentRatio()),e.building.beforeDraw(this.camera),!ht&&e.apartment&&e.apartment.root.visible&&(e.mode==="apartment"||e.mode==="flight"&&e.flight&&e.flight.isNearWindow)&&e.apartment.reflect(this.scene,this.camera,e.building.root,this.width*this.pixelRatio,this.height*this.pixelRatio),this.postProcessing?this.postProcessing.render(this.scene,this.camera):this.renderer.render(this.scene,this.camera),this.hasFrame=!0,!i&&this.findFrameWork(!0)>=0&&_a(0).then(()=>this.doFrameWork(!0))}};function Tg(t){let e=document.querySelector("#apartment-card"),i=e.querySelector("#card-summary"),[r,a]=i.querySelectorAll("b,span"),n=document.createElement("span");r.append(n,i.querySelector("svg"));let s=h=>{e.classList.toggle("open",h),i.setAttribute("aria-expanded",h)};i.addEventListener("click",()=>s(!e.classList.contains("open"))),t.addEventListener("pointerdown",()=>s(!1)),addEventListener("keydown",h=>{h.key==="Escape"&&s(!1)}),new MutationObserver(()=>{document.body.dataset.mode!=="tower"&&s(!1)}).observe(document.body,{attributes:!0,attributeFilter:["data-mode"]}),e.setAttribute("aria-live","off");let o=document.createElement("span");o.id="choice-status",o.setAttribute("role","status"),document.body.append(o);let l=document.createElement("span");l.className="availability";let c=document.createElement("strong");return i.append(l,c),(h,d,u,p,g)=>{n.textContent="«"+d.name+"»",a.textContent=d.area+" м² · "+u,l.textContent=h===35?"":g,i.setAttribute("aria-label",[h===35?"35–36":h,d.name,a.textContent,l.textContent,p].filter(Boolean).join(", ")),c.textContent=p}}var ml=class{constructor(e){this.app=e,this.shownFloor=0,this.updatePhoneCard=Tg(e.stage.canvas)}show(e){let{app:i}=this;this.shownFloor=e;let r=i.selection.layoutOf(e),a=Ot[r],n=i.selection.unitOn(e),s=i.building.metersAboveWater(Ct(e)),o=n.isAvailable?r==="penthouse"?"Свободен":"Свободна":r==="penthouse"?"Продан":"Продана",l=i.loader.details[r]?Jo(e,i.selection.terraceAreaOn(e),r):n.area+" м²",c=Sm(e);ye("#card-floor").textContent=ba(e)+", "+s+" "+Mm(s,"метр","метра","метров")+" над водой",ye("#card-availability").textContent=c,ye("#card-layout").textContent="«"+a.name+"», "+a.summary.replace(/^./,d=>d.toLocaleLowerCase("ru"));let h=n.isAvailable?i.selection.priceOn(e):"";ye("#card-price").textContent=l+`
`+[o,h].filter(Boolean).join(" · "),this.updatePhoneCard(e,a,o,h,c),i.building.uniforms.uChosenSpan.value.set(...r==="penthouse"?[0,Qe]:ni[r].span),ye("#apartment-card").classList.add("active"),this.updateEnterButton()}updateEnterButton(){let{app:e}=this,i=ye("#enter-button"),r=e.selection.layoutOf(e.selectedFloor),a=e.flights.isWaiting;i.disabled=this.shownFloor!==e.selectedFloor,i.setAttribute("aria-busy",a&&!i.disabled),i.textContent=i.disabled?"Выбрать этаж":a?"Готовим квартиру":e.loader.state.hasFailed&&e.loader.state.floor===e.selectedFloor&&e.loader.state.layoutId===r?"Повторить":"Зайти в квартиру"}};var gl=class{constructor(e){this.app=e,this.finishIndex=0,this.connectRoomScroll(),new ResizeObserver(([i])=>{let r=i.contentRect.height;document.body.style.setProperty("--caption-height",Math.ceil(r)+"px")}).observe(ye("#room-caption")),new ResizeObserver(([i])=>{let r=i.borderBoxSize?.[0]?.blockSize||i.target.offsetHeight;document.body.style.setProperty("--map-height",Math.ceil(r)+"px")}).observe(ye("#floor-plan")),this.roomTextTimer=null,yr.forEach((i,r)=>{let a=document.createElement("button");a.innerHTML=`<i style="background:conic-gradient(${i.swatches[0]} 0 33%,${i.swatches[1]} 0 66%,${i.swatches[2]} 0)"></i><span>${i.name}</span>`,a.setAttribute("aria-label","Отделка: "+i.name),a.title=i.name,a.onclick=()=>{e.mode!=="apartment"||e.isLeaving||e.apartment.details.grid||(this.finishIndex=e.selection.chosenFinishes[e.selection.paletteOf(e.apartment.layoutId)]=r,e.apartment.finish(r),this.markFinish(),getComputedStyle(a.lastChild).display==="none"&&ki(`Отделка «${this.finishName(r)}»`,2e3),e.framesToDraw=2)},ye("#finish-buttons").append(a)}),this.planMarker=null}connectRoomScroll(){let e=ye("#room-buttons"),i=ye("#room-bar"),r=ye("#rooms-previous"),a=ye("#rooms-next"),n=()=>{let s=e.scrollWidth-e.clientWidth;r.disabled=e.scrollLeft<1,a.disabled=e.scrollLeft>=s-1,i.classList.toggle("scrolling",s>1)};for(let[s,o]of[[r,-1],[a,1]])s.onclick=()=>e.scrollBy({left:o*e.clientWidth*.8,behavior:wt?"instant":"smooth"});e.addEventListener("scroll",n,{passive:!0}),new ResizeObserver(n).observe(e),new MutationObserver(n).observe(e,{childList:!0}),document.fonts.ready.then(n)}showRoom(e){let{app:i}=this;i.currentRoom=e,i.apartment?.stream?.setFocus(e);let r=i.roomViews[e],a=()=>{ye("#room-address").textContent=`${ba(i.selectedFloor)}, «${Ot[i.apartment.layoutId].name}», ${i.selection.unitOn(i.selectedFloor).area} м²`,ye("#room-address").dataset.floor=i.selectedFloor,ye("#room-name").textContent=r.name,ye("#room-description").textContent=r.description,ye("#room-caption").classList.remove("switching")};clearTimeout(this.roomTextTimer),!wt&&i.mode==="apartment"&&ye("#room-address").dataset.floor===String(i.selectedFloor)&&ye("#room-name").textContent&&ye("#room-name").textContent!==r.name?(ye("#room-caption").classList.add("switching"),this.roomTextTimer=setTimeout(a,240)):a(),document.querySelectorAll("#room-buttons button").forEach(n=>{let s=n.dataset.room===e;n.classList.toggle("active",s),n.setAttribute("aria-pressed",s),s&&ye("#room-buttons").scrollWidth>ye("#room-buttons").clientWidth&&ye("#room-buttons").scrollTo({left:n.offsetLeft-(ye("#room-buttons").clientWidth-n.offsetWidth)/2,behavior:wt?"instant":"smooth"})}),this.updateOffer()}roomPriority(e){let{app:i}=this;if(e==="terrace")return 3;let r=i.roomViews[e].name;return r==="Гостиная"?0:r.startsWith("Кухня")?1:2}renderRoomButtons(){let{app:e}=this;if(e.apartment.details.levels)return e.twoLevel.openRoomButtons();e.twoLevel.clear();let i=ye("#room-buttons");i.innerHTML="";let r=Object.keys(e.roomViews).filter(a=>!/коридор|холл|прихожая|гардероб/i.test(e.roomViews[a].name)).sort((a,n)=>this.roomPriority(a)-this.roomPriority(n));for(let a of r){if(!e.roomViews[a])continue;let n=document.createElement("button");n.textContent=e.roomViews[a].name,n.dataset.room=a,n.onclick=()=>{e.isLeaving||(e.walker.walkTo(e.roomViews[a].position,null,e.roomViews[a].lookAt),Gi())},i.append(n)}}labelFinishes(){let{app:e}=this;return[...ye("#finish-buttons").children].forEach((i,r)=>{let a=e.apartment.details.interior?.finishes?.[r]||yr[r];i.lastChild.textContent=a.name,i.title=a.name,i.setAttribute("aria-label","Отделка: "+a.name),i.firstChild.style.background=`conic-gradient(${a.swatches[0]} 0 33%,${a.swatches[1]} 0 66%,${a.swatches[2]} 0)`})}finishName(e){let{app:i}=this;return(i.apartment.details.interior?.finishes?.[e]||yr[e]).name}markFinish(){return[...ye("#finish-buttons").children].forEach((e,i)=>{e.classList.toggle("active",this.finishIndex===i),e.setAttribute("aria-pressed",this.finishIndex===i)})}updateOffer(){let{app:e}=this,i=!e.selection.unitOn(e.selectedFloor).isAvailable,r=i?e.selection.nearestAvailableFloor():0,a=ye("#request-button");e.pageControls.priceLine.textContent=i?"Продана":e.selection.priceOn(e.selectedFloor),a.disabled=i&&!r,r?a.innerHTML=`<b>Посмотреть на ${r}-м этаже</b> <small>${e.selection.priceOn(r)}</small>`:a.textContent=i?"Нет свободных квартир":"Хочу эту квартиру"}moveToFloor(e){let{app:i}=this;!e||i.mode!=="apartment"||i.isLeaving||(i.isLeaving=!0,i.input.pressedKeys.clear(),i.input.cancelGesture(),Gi(),i.pageControls.fadeThrough(()=>{i.isLeaving=!1,i.mode==="apartment"&&(i.floors.buttons[i.selectedFloor].classList.remove("active"),i.selectedFloor=i.orbit.floor=e,i.floors.buttons[e].classList.add("active"),ye("#floor-slider").value=e,ye("#floor-slider").setAttribute("aria-valuetext",ba(e)),ye("#floor-display").textContent=e,i.selection.chosenFinishes[i.selection.paletteOf(i.apartment.layoutId)]??=this.finishIndex,i.useApartment(i.apartment),i.building.uniforms.uOpenFloor.value=e,i.walker.moveTo(...i.navigation.nearestFree(i.walker.x,i.walker.y)),this.showRoom(i.viewpoints.roomAt(i.walker.x,i.walker.y)),i.framesToDraw=3,ki(`Вы на ${e}-м этаже`,2600))}))}drawPlan(){let{app:e}=this;if(e.apartment.details.levels){this.planMarker=e.twoLevel.openPlan();return}this.planMarker=lm(ye("#floor-plan svg"),e.apartment.details,e.navigation,i=>{e.isLeaving||(e.walker.walkTo(i),Gi())})}moveMarker({cameraX:e,cameraY:i,yaw:r}){let a=(r*180/Math.PI).toFixed(1);this.planMarker?.setAttribute("transform",`translate(${e.toFixed(2)} ${(-i).toFixed(2)}) rotate(${a})`)}};var vl=class{constructor(e){this.mask=document.createElement("div"),this.mask.id="city-mask",this.mask.setAttribute("aria-hidden","true"),this.layer=document.createElement("div"),this.layer.id="city-marks",this.marks={};for(let i of e.children){let r=document.createElement("span");r.textContent=i.textContent,r.className=i.className,this.marks[i.textContent]=r,this.layer.append(r)}this.mask.append(this.layer),e.after(this.mask),new MutationObserver(i=>{for(let{target:r}of i)this.marks[r.textContent].className=r.className}).observe(e,{subtree:!0,attributes:!0,attributeFilter:["class"]})}move(e,i){let r=Math.round(i)-12;r===this.edge&&e===this.left||(this.mask.style.transform="translate("+e+"px,"+r+"px)",this.layer.style.transform="translateY("+-r+"px)",this.edge=r,this.left=e)}};var xl=class{constructor(e,i,r,a,n){this.ink=a,this.place=n,this.column=e,this.buttons=i,this.slider=r,this.rows=[]}update(e,i,r){let{position:a,target:n,fov:s,offsetX:o,offsetY:l}=e,c=[i,r,a.x,a.y,a.z,n.x,n.y,n.z,s,o,l,this.place?.roofs];if(this.key&&c.every((_,b)=>_===this.key[b]))return;this.key=c;let h=Km(e),d=Math.hypot(a.x-n.x,a.z-n.z),u=[12*(a.x-n.x)/d,12*(a.z-n.z)/d,0,0],p=i/r,g=Math.round(Math.min(i-(i<=760?106:102),i/2-o+r*(p<.8?.1:p<1.25?.14:.16)));g!==this.left&&(this.column.style.transform="translateX("+g+"px)"),this.left=g;let v=r/3200,f=[r,s,l,a.y,n.y,n.x,n.z],m=this.profile&&f.every((_,b)=>_===this.profile[b])&&n.x===0&&n.z===0&&Math.abs(d-this.radius)<1e-9;if(this.ink){let _=g-i/2+o+18,b=this.place.roofs;(!m||this.roofs!==b||_!==this.columnX||Math.hypot(u[0]-this.front[0],u[1]-this.front[1])>.04)&&(this.roofs=b,this.columnX=_,this.front=u,this.edge=Fm(h,u,b,_,v,l)),this.ink.move(g,this.edge)}if(!m){this.radius=d,this.profile=f;for(let _=2;_<=36;_++){let b=h(u,Ct(_))[1]*v-l;if(this.rows[_]===b)continue;this.rows[_]=b;let w="translateY("+b+"px) translateY(-50%)";this.buttons[_].style.transform=w,this.ink&&(this.ink.marks[_].style.transform=w)}}let y=this.rows[36]-12,M="translate("+(g-10)+"px,"+y+"px) scaleY("+(this.rows[2]+12-y)/r+")";this.range!==M&&(this.slider.style.transform=M),this.range=M}nearest(e){let i=2;for(let r=3;r<=36;r++)Math.abs(e-this.rows[r])<Math.abs(e-this.rows[i])&&(i=r);return i}};var _l=class{constructor(e){this.app=e,this.hoveredFloor=-1;let i=matchMedia("(max-width:760px),(max-height:500px),(pointer:coarse)");this.buttons={};{let s=ye("#floor-buttons");for(let o=36;o>=2;o--){let l=document.createElement("button");l.textContent=o,l.setAttribute("aria-label",$o(o)==="penthouse"?`Этаж ${o}, единый пентхаус на ${Ko(o)} этажах`:`Этаж ${o}`),Or[o].freeCount||(l.className="sold"),l.onpointermove=()=>{!i.matches&&!this.gridOpen&&this.hover(o)},l.onmouseleave=()=>this.hover(-1),l.onclick=()=>{this.select(o),this.gridOpen&&this.setGrid(!1,!0)},s.append(l),this.buttons[o]=l}}let r=ye("#floor-slider"),a=ye("#floor-buttons");this.scale=new xl(a,this.buttons,r,new vl(a),e.building.place);let n=ye("#floor-toggle");i.addEventListener("change",()=>{this.gridOpen&&this.setGrid(!1)}),this.setGrid=(s,o=!1)=>{this.gridOpen=s,ye("#floor-panel").classList.toggle("open",s),n.setAttribute("aria-expanded",s),o&&(s?this.buttons[e.selectedFloor]:n).focus({preventScroll:!0})},n.onclick=()=>this.setGrid(!this.gridOpen,!0),addEventListener("keydown",s=>{s.key==="Escape"&&this.gridOpen&&(s.stopImmediatePropagation(),this.setGrid(!1,!0))},!0),addEventListener("pointerdown",s=>{this.gridOpen&&!ye("#floor-panel").contains(s.target)&&this.setGrid(!1)},!0),new MutationObserver(()=>{this.gridOpen&&e.mode!=="tower"&&this.setGrid(!1)}).observe(document.body,{attributes:!0,attributeFilter:["data-mode"]}),r.max=ra(36),r.oninput=s=>this.select(+s.target.value),ye("#floor-up").onclick=()=>this.select(e.selectedFloor+1),ye("#floor-down").onclick=()=>this.select(e.selectedFloor-1)}hover(e){let{app:i}=this;e=e>0?ra(e):e,e!==this.hoveredFloor&&(this.buttons[this.hoveredFloor]&&this.buttons[this.hoveredFloor].classList.remove("hovered"),this.hoveredFloor=e,this.buttons[e]&&this.buttons[e].classList.add("hovered"),i.building.uniforms.uHotFloor.value=e>0?e:i.selectedFloor,ye("#floor-display").textContent=i.twoLevel.floorText(e>0?e:i.selectedFloor),i.twoLevel.highlightButtons(this.buttons,i.selectedFloor),ht||i.card.show(e>0?e:i.selectedFloor),i.framesToDraw=2)}select(e){let{app:i}=this;if(i.mode==="flight"||i.mode==="apartment"){ye("#floor-slider").value=i.selectedFloor;return}e=ra(st(e,2,36)),i.twoLevel.highlightButtons(this.buttons,e),this.buttons[i.selectedFloor]&&this.buttons[i.selectedFloor].classList.remove("active"),e!==i.selectedFloor&&i.flights.cancelWaiting(),i.selectedFloor=e,i.selection.updateDoor(),this.buttons[e].classList.add("active"),ye("#floor-slider").value=e,ye("#floor-slider").setAttribute("aria-valuetext",ba(e)),ye("#floor-display").textContent=i.twoLevel.floorText(e),i.building.uniforms.uHotFloor.value=e,i.card.show(e),i.orbit.idleTime=Math.max(i.orbit.idleTime,0),i.orbit.isTurning=!1,i.loader.schedulePreload(),i.framesToDraw=2}};var Ta=t=>{let e=/^#\d+$/.test(location.hash)?+location.hash.slice(1):0;return e>=2&&e<=t?e:0},Ag=(t,e)=>Ta(t)||e;function Rg({floorButtons:t,topFloor:e,reducedMotion:i,getFloor:r,getMode:a,getFlight:n,isLeaving:s,isWaiting:o,leaveApartment:l,enterApartment:c,turnBack:h,selectFloor:d,closeFacade:u}){let p=ye("#request-dialog"),g=()=>!!history.state?.isApartment,v=()=>document.body.classList.toggle("leaving",a()==="apartment"&&s()),f=()=>{l(),v()},m=()=>{if(Ta(e)!==r())try{history.replaceState(history.state,"","#"+r())}catch{}},y=()=>{m();try{history.pushState({isApartment:1},"","#"+r())}catch{}},M=Ta(e),_=g(),b=!1,w=!1,C=()=>o()||a()==="apartment"||a()==="flight"&&n()?.isInward&&!n().isReturning;_&&history.back();let x=()=>{w||_||(C()?g()||y():g()&&(w=!0,history.back()))};addEventListener("popstate",()=>{if(_){if(_=!1,M)try{history.replaceState(null,"","#"+M)}catch{}return}if(w){w=!1,C()&&!g()?y():a()==="tower"&&m();return}let U=a();if(p.open){p.close(),!g()&&U==="apartment"&&y();return}if(g())U==="tower"&&(Ta(e)&&d(Ta(e)),c());else if(U==="apartment")s()?b=!0:f();else{h();let V=Ta(e);U==="tower"&&V&&V!==r()&&d(V)}});let S=U=>ye(U).focus({preventScroll:!0});new MutationObserver(U=>{let V=a(),j=U[0].oldValue;v(),!(V==="loading"||V==="no-webgl"||V===j)&&(x(),V==="tower"&&(u(),b=!1,j==="flight"&&(m(),requestAnimationFrame(()=>{a()==="tower"&&S("#enter-button")}))),V==="apartment"&&S("#room-name"))}).observe(document.body,{attributes:!0,attributeFilter:["data-mode"],attributeOldValue:!0});let I=ye("#floor-buttons");for(let U in t)t[U].classList.contains("sold")&&t[U].setAttribute("aria-label",`Этаж ${U}, продано`);let L,D=()=>{for(let U in t){let V=t[U].classList.contains("active");t[U].getAttribute("aria-pressed")!==String(V)&&t[U].setAttribute("aria-pressed",V),t[U].tabIndex=V&&+U===r()?0:-1}clearTimeout(L),a()==="apartment"?m():L=setTimeout(()=>{a()==="tower"&&(Ta(e)||r()!==Zr)&&m()},400)};new MutationObserver(D).observe(I,{subtree:!0,attributes:!0,attributeFilter:["class"]}),D(),I.addEventListener("keydown",U=>{let V=I.parentElement.classList.contains("open")?7:1,j={ArrowUp:V,ArrowDown:-V,ArrowLeft:1,ArrowRight:-1}[U.key];if(!j||a()!=="tower")return;U.preventDefault(),U.stopPropagation();let q=Math.min(e,Math.max(2,Number(U.target.textContent)+j));d(q),t[q].focus()}),addEventListener("keydown",U=>{U.key!=="Escape"||p.open||(h(),v())}),ye("#exit-button").addEventListener("click",v),ye(".logo").addEventListener("click",U=>{if(!(U.metaKey||U.ctrlKey||U.shiftKey)){if(a()==="apartment")f();else if(!h())return;U.preventDefault()}}),ye("#room-name").tabIndex=ye("#request-dialog .success-message").tabIndex=-1;let z=document.createElement("p");z.id="room-price",ye("#room-address").after(z);let N=document.createElement("div");return N.id="shade",document.body.append(N),{priceLine:z,syncHistory:x,fadeThrough(U){let V=()=>{U(),b?(b=!1,f()):a()==="apartment"&&S("#room-name")};if(i){V();return}N.classList.add("active"),setTimeout(()=>{V(),setTimeout(()=>N.classList.remove("active"),90)},260)}}}var yl=class{constructor(e){this.app=e;let i=ye("#phone-input"),r=a=>{i.setCustomValidity(a),i.ariaInvalid=String(!!a),ye("#phone-error").textContent=a};ye("#request-button").onclick=()=>{if(!(e.mode!=="apartment"||e.isLeaving)){if(!e.selection.unitOn(e.selectedFloor).isAvailable){e.panel.moveToFloor(e.selection.nearestAvailableFloor());return}ye("#request-summary").innerHTML="";for(let[a,n]of[[Ot[e.apartment.layoutId].floors?"Этажи":"Этаж",Ko(e.selectedFloor)],["Планировка",`${Ot[e.apartment.layoutId].name}, ${Ot[e.apartment.layoutId].summary}`],["Площадь",Jo(e.selectedFloor,e.selection.terraceAreaOn(e.selectedFloor),e.apartment.layoutId)],...e.apartment.details.interior?.finishes?.length>1?[["Отделка",e.panel.finishName(e.panel.finishIndex)]]:[],["Цена",e.selection.priceOn(e.selectedFloor)]]){let s=document.createElement("dt"),o=document.createElement("dd");s.textContent=a,o.textContent=n,ye("#request-summary").append(s,o)}ye("#request-dialog form").reset(),r(""),e.input.pressedKeys.clear(),ye("#request-dialog").classList.remove("sent"),ye("#request-dialog").showModal()}},ye("#request-dialog").addEventListener("close",()=>{ye("#phone-input").value="",e.framesToDraw=2}),ye("#request-dialog .close-button").onclick=()=>ye("#request-dialog").close(),i.oninput=()=>r(""),ye("#request-dialog form").onsubmit=a=>{a.preventDefault();let n=i.value.replace(/\D/g,"");if(n.length<10||n.length>15||!/^\s*\+?[\d\s()–-]+$/.test(i.value)){r("Введите номер полностью, от 10 до 15 цифр"),i.focus();return}i.value="",ye("#request-dialog").classList.add("sent"),ye("#request-dialog .success-message").focus()}}};var Sl=96,cu=new WeakMap,hu=new Je,Mn=new fr,Cg=new Di;function ow({attributes:{position:t},index:e}){let{array:i,itemSize:r}=t,a=e?e.array:Uint32Array.from({length:t.count},(s,o)=>o),n=new Float32Array(Math.ceil(a.length/(3*Sl))*6);for(let s=0;s<n.length;s+=6)n.fill(1/0,s,s+3),n.fill(-1/0,s+3,s+6);for(let s=0;s<a.length;s++){let o=Math.floor(s/(3*Sl))*6,l=a[s]*r;for(let c=0;c<3;c++){let h=i[l+c];h<n[o+c]&&(n[o+c]=h),h>n[o+3+c]&&(n[o+3+c]=h)}}return{indices:a,packs:n}}function lw(t,e,i){let{array:r,itemSize:a}=e.attributes.position;cu.has(e)||cu.set(e,ow(e));let{indices:n,packs:s}=cu.get(e),{x:o,y:l,z:c}=Mn.origin,{x:h,y:d,z:u}=Mn.direction,[p,g,v]=[1/h,1/d,1/u],f=t.material.side===gt,m=null;for(let y=0,M=0;y<s.length;y+=6,M+=3*Sl){let _=(s[y]-o)*p,b=(s[y+3]-o)*p,w=(s[y+1]-l)*g,C=(s[y+4]-l)*g,x=(s[y+2]-c)*v,S=(s[y+5]-c)*v,I=Math.max(Math.min(_,b),Math.min(w,C),Math.min(x,S),0),L=Math.min(Math.max(_,b),Math.max(w,C),Math.max(x,S),i);if(I>L)continue;let D=Math.min(M+3*Sl,n.length);for(let z=M;z<D;z+=3){let N=n[z]*a,U=n[z+1]*a,V=n[z+2]*a,[j,q,k]=[r[N],r[N+1],r[N+2]],H=r[U]-j,W=r[U+1]-q,Z=r[U+2]-k,ee=r[V]-j,te=r[V+1]-q,re=r[V+2]-k,G=W*re-Z*te,ae=Z*ee-H*re,se=H*te-W*ee,_e=-(h*G+d*ae+u*se);if(f?_e===0:_e<=0)continue;let Ae=o-j,de=l-q,Ne=c-k,ue=(Ae*G+de*ae+Ne*se)/_e;if(ue<0||ue>=i)continue;let he=de*u-Ne*d,Me=Ne*h-Ae*u,Ie=Ae*d-de*h,Fe=(ee*he+te*Me+re*Ie)/_e,Le=-(H*he+W*Me+Z*Ie)/_e;Fe<0||Le<0||Fe+Le>1||(i=ue,m={distance:ue,normal:[G,ae,se]})}}return m}function gs(t,e){let i=null,r=a=>{if(!a.visible)return;let{geometry:n,material:s}=a;if(a.isMesh&&!s.transparent&&(n.boundingSphere||n.computeBoundingSphere(),Cg.copy(n.boundingSphere).applyMatrix4(a.matrixWorld),t.intersectsSphere(Cg))){hu.copy(a.matrixWorld).invert(),Mn.origin.copy(t.origin).applyMatrix4(hu),Mn.direction.copy(t.origin).add(t.direction).applyMatrix4(hu),Mn.direction.sub(Mn.origin);let o=lw(a,n,i?.distance??1/0);o&&(i={...o,object:a})}for(let o of a.children)r(o)};return r(e),i?{object:i.object,distance:i.distance,point:t.at(i.distance,new F),normal:new F(...i.normal).transformDirection(i.object.matrixWorld)}:null}var cw={turn:1.25,follow:.072},hw={turn:1.5,follow:.03},uw=new F(0,-1,0),Ml=6,Pg=10,uu=8,dw=.75,Lg=1.55,pw=.3,bl=class{constructor(e){this.app=e,this.pressedKeys=new Set,this.WALK_KEYS={KeyW:"w",ArrowUp:"w",KeyS:"s",ArrowDown:"s",KeyA:"a",KeyD:"d"},this.TURN_KEYS={ArrowLeft:"left",ArrowRight:"right"},addEventListener("keydown",a=>{if(e.opening||ye("#request-dialog").open||a.metaKey||a.ctrlKey)return;let n=a.target===ye("#floor-slider");if(e.mode==="apartment"){if(e.isLeaving)return;this.WALK_KEYS[a.code]&&(this.pressedKeys.add(this.WALK_KEYS[a.code]),a.preventDefault());let s=this.TURN_KEYS[a.code];s&&!a.repeat&&(this.pressedKeys.add(s),e.walker.pressTurn(s==="left"?-1:1)),a.code==="Escape"&&e.flights.leave(),e.framesToDraw=2}else e.mode==="tower"&&!n&&(a.code==="ArrowUp"&&e.floors.select(e.selectedFloor+1),a.code==="ArrowDown"&&e.floors.select(e.selectedFloor-1),a.code==="ArrowLeft"&&e.orbit.turn(-1),a.code==="ArrowRight"&&e.orbit.turn(1),a.code==="Enter"&&a.target===document.body&&(e.floors.hoveredFloor>0&&e.floors.hoveredFloor!==e.selectedFloor&&e.floors.select(e.floors.hoveredFloor),e.flights.enter()))}),addEventListener("keyup",a=>this.pressedKeys.delete(this.WALK_KEYS[a.code]??this.TURN_KEYS[a.code])),addEventListener("blur",()=>this.pressedKeys.clear()),this.raycaster=new Hp,this.pointerPosition=new be,this.floorMarker=new $e(new gh(.13,.165,48),new yi({color:new tt(2,1.6,1.4),transparent:!0,opacity:.85,depthWrite:!1})),this.floorMarker.rotation.x=-Math.PI/2,this.floorMarker.visible=!1,this.floorMarker.renderOrder=6,e.stage.scene.add(this.floorMarker),e.building.pickMesh.updateMatrixWorld(),this.drag=null,this.pointers=new Map,this.pinchDistance=0,this.hover=null,this.isMarkerStale=!1;let{canvas:i}=e.stage,r=ye("#floor-slider");r.addEventListener("touchstart",a=>a.preventDefault(),{passive:!1});for(let a of[i,r]){a.addEventListener("pointerdown",n=>{n.button||(a===r&&n.preventDefault(),a.setPointerCapture(n.pointerId),this.beginDrag(n,a===r))}),a.addEventListener("pointermove",n=>{this.pointers.has(n.pointerId)&&this.drag?this.moveGesture(n):a===i&&!ln&&!this.drag&&this.moveHover(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(n,s=>this.endDrag(s))}i.addEventListener("pointerleave",()=>{e.mode==="tower"&&!this.drag&&e.floors.hover(-1),this.hover=null,this.showMarker(null)}),e.stage.canvas.addEventListener("wheel",a=>{a.preventDefault(),e.mode==="tower"?(e.orbit.targetZoom=st(e.orbit.targetZoom*(1+a.deltaY*.0011),.42,1),e.orbit.idleTime=0):e.mode==="apartment"&&!e.isLeaving&&((e.walker.path||e.walker.isSettling)&&e.walker.stopWalk(),e.walker.wheelSpeed=st(e.walker.wheelSpeed-a.deltaY*.012,-2.1,2.1)),e.framesToDraw=2},{passive:!1})}beginDrag(e,i=!1){this.drag?.axis!=="floor"&&(this.pointers.set(e.pointerId,e),this.app.stage.canvas.classList.add("dragging"),this.app.mode==="apartment"&&Gi(),this.drag??={owner:e.pointerId,movement:0,axis:i?"pending":"scene"},this.pointers.size!==1&&(this.drag.axis="scene",this.drag.movement=Math.max(this.drag.movement,Ml),this.pinchDistance=this.spread()))}scrub(e){let{app:i}=this;if(i.mode!=="tower")return;let r=ra(i.floors.scale.nearest(e));r!==i.selectedFloor&&i.floors.select(r)}spread(){let[e,i]=[...this.pointers.values()];return Math.hypot(e.clientX-i.clientX,e.clientY-i.clientY)}moveGesture(e){let{app:i,drag:r}=this,a=this.pointers.get(e.pointerId),n=e.clientX-a.clientX,s=e.clientY-a.clientY;if(r.axis==="pending"){if(Math.hypot(n,s)<Ml)return;r.axis=Math.abs(n)>=Math.abs(s)?"scene":"floor"}if(this.pointers.set(e.pointerId,e),r.axis==="floor"){this.scrub(e.clientY);return}if(this.pointers.size>1&&i.mode==="tower"){let o=this.spread();o>0&&this.pinchDistance>0&&(i.orbit.targetZoom=st(i.orbit.targetZoom*this.pinchDistance/o,.42,1)),this.pinchDistance=o,i.framesToDraw=2;return}if(e.pointerId===r.owner&&(r.movement+=Math.abs(n)+Math.abs(s),!(r.movement<Ml))){if(i.mode==="tower"){let{orbit:o}=i;o.targetAzimuth=st(o.targetAzimuth-n*Math.max(.0046,4.6/i.stage.width),o.azimuth-1.1,o.azimuth+1.1),o.targetElevation=st(o.targetElevation+s*.0022,o.lowestElevation,.34),o.idleTime=0,o.isHeld=!0,o.isTurning=!1}else if(i.mode==="apartment"&&!i.isLeaving){let{turn:o,follow:l}=e.pointerType==="touch"?hw:cw,c=i.stage.camera.fov/i.stage.height*Math.PI*o/180;i.walker.drag(-n*c,s*c,l)}i.framesToDraw=2}}moveHover(e){let{app:i}=this;if(i.mode==="tower"){let r=this.floorUnderPointer(e);i.floors.hover(r),i.stage.canvas.classList.toggle("clickable",r>0)}else i.mode==="apartment"&&(this.hover=e,this.isMarkerStale||this.showMarker(this.spotUnderPointer(e)))}showMarker(e){let{app:i,floorMarker:r}=this;if(e)this.placeMarker(e);else if(!r.visible)return;r.visible=!!e,i.stage.canvas.classList.toggle("clickable",!!e),i.framesToDraw=2}updateMarker(e){e?(this.isMarkerStale=!0,this.showMarker(null)):this.isMarkerStale&&(this.isMarkerStale=!1,this.hover&&!this.drag&&this.showMarker(this.spotUnderPointer(this.hover)))}castRay(e){let{app:i}=this;this.pointerPosition.set(e.clientX/i.stage.width*2-1,1-e.clientY/i.stage.height*2),i.stage.camera.updateMatrixWorld(),this.raycaster.setFromCamera(this.pointerPosition,i.stage.camera)}floorUnderPointer(e){let{app:i}=this;this.castRay(e);let r=this.raycaster.intersectObject(i.building.pickMesh)[0];return r?ra(i.building.floorOfFace(r.faceIndex)):-1}spotUnderPointer(e){let{app:i}=this;this.castRay(e);let r=gs(this.raycaster.ray,i.apartment.root);if(!r)return null;let{navigation:a}=i,{x:n,y:s,z:o}=r.point,l=[n,11-o,s-Ct(i.selectedFloor)];return(r.normal.y<.7?null:a.standAt(...l))??a.stairSpot?.(...l)??null}canSee([e,i,,r=0],a){let{app:n}=this,s=n.viewpoints.toWorld(e,i,r+Lg),o=s.distanceTo(a),l=new fr(s,a.clone().sub(s).normalize()),c=gs(l,n.apartment.root);return!c||c.distance>o-pw}approach(e){let{app:i}=this,{walker:r}=i;this.castRay(e);let a=gs(this.raycaster.ray,i.apartment.root);if(!a||a.normal.y<-.7&&a.point.y>i.stage.camera.position.y)return;let n=a.point.x,s=11-a.point.z,o=a.point.y-Ct(i.selectedFloor),l=[r.cameraX,r.cameraY,r.cameraZone],c=i.navigation.placeNear(l,n,s,o,u=>this.canSee(u,a.point));if(!c)return;let[,,,h=0]=c,d=Lg-dw*Math.hypot(c[0]-n,c[1]-s);r.walkTo(c.slice(0,3),null,[n,s,Math.max(o-h,d)])}spotUnderFinger(e){let i=this.spotUnderPointer(e);if(i)return i;let{cameraX:r,cameraY:a}=this.app.walker,n=[];for(let o=0;o<uu;o++){let l=o/uu*Math.PI*2,c=this.spotUnderPointer({clientX:e.clientX+Pg*Math.cos(l),clientY:e.clientY+Pg*Math.sin(l)});c&&n.push(c)}if(n.length<=uu/2)return null;let s=([o,l])=>Math.hypot(o-r,l-a);return n.sort((o,l)=>s(o)-s(l))[n.length>>1]}placeMarker([e,i,,r=0]){let{app:a}=this,n=a.viewpoints.toWorld(e,i,r+.4),s=gs(new fr(n,uw),a.apartment.root),o=s?.4-s.distance:0;this.floorMarker.position.copy(n),this.floorMarker.position.y+=(Math.abs(o)<.2?o:0)-.37}cancelGesture(){let{app:e}=this;this.pointers.clear(),this.finishDrag(),e.walker.isDragging=!1,this.hover=null,this.showMarker(null),e.stage.canvas.classList.remove("clickable")}finishDrag(){let{orbit:e,stage:i}=this.app;this.drag=null,i.canvas.classList.remove("dragging"),e.isHeld&&(e.isHeld=!1,e.idleTime=0,Math.abs(e.azimuthSpeed)>.15&&(e.direction=Math.sign(e.azimuthSpeed)))}endDrag(e){let{app:i,drag:r}=this;if(!(!this.pointers.delete(e.pointerId)||!r)){if(!ln&&i.mode==="apartment"&&(this.hover=e),this.pointers.size){e.pointerId===r.owner&&([r.owner]=this.pointers.keys()),this.pointers.size>1&&(this.pinchDistance=this.spread());return}if(this.finishDrag(),r.axis==="floor"||r.axis==="pending"){e.type==="pointerup"&&this.scrub(e.clientY);return}if(r.movement>=Ml){i.mode==="apartment"&&i.walker.release();return}e.type==="pointerup"&&this.tap(e)}}tap(e){let{app:i}=this;if(i.mode==="tower"){let r=this.floorUnderPointer(e);r>0&&(ra(r)===i.selectedFloor?i.flights.enter():i.floors.select(r))}else if(i.mode==="apartment"&&!i.isLeaving){let a=e.pointerType==="touch"?this.spotUnderFinger(e):this.spotUnderPointer(e);a?i.walker.walkTo(a.slice(0,3)):this.approach(e),Gi()}}};var fw="http://www.w3.org/2000/svg",bn=1.5*Math.PI;function Ig(t){let e=t.walker,i=()=>t.stage.nextStep(),r=x=>t.stage.compileShaders(x),a=0,n=0,s=null,o=null;e.eyeOffset=e.eyeOffsetSpeed=0;let l=()=>t.navigation,c=()=>l()&&l().isTwoLevel,h=()=>{let x=document.createElement("div");return x.className="level-switch",x.setAttribute("role","group"),x.setAttribute("aria-label","Этаж квартиры"),t.apartment.details.levels.forEach((S,I)=>{let L=document.createElement("button");if(L.type="button",!Number.isSafeInteger(S.floor))throw new TypeError("Неверный номер этажа");let D=document.createElement("b");D.textContent=String(S.floor);let z=document.createElement("span");z.textContent=" этаж",L.append(D,z),L.setAttribute("aria-label",S.name),L.dataset.level=I,L.onclick=N=>{N.stopPropagation(),d(I)},x.append(L)}),x};function d(x){a=x,p(),v(),t.framesToDraw=2}let u=()=>document.querySelectorAll(".level-switch button").forEach(x=>{let S=+x.dataset.level===a;x.classList.toggle("active",S),x.setAttribute("aria-pressed",S),x.classList.toggle("current",+x.dataset.level===n)});function p(){let x=ye("#room-buttons");x.innerHTML="";for(let[S,I]of Object.entries(t.roomViews)){if(!I.shortName||I.level-1!==a)continue;let L=document.createElement("button");L.textContent=I.shortName,L.dataset.room=S;let D=S===t.currentRoom;L.classList.toggle("active",D),L.setAttribute("aria-pressed",D),L.onclick=()=>{if(!t.isLeaving){if(y===t.apartment&&I.level===2){ki(_);return}e.walkTo(t.roomViews[S].position,null,t.roomViews[S].lookAt),Gi()}},x.append(L)}x.scrollLeft=0,u()}function g(){ye("#room-bar .level-switch")||ye("#room-bar").prepend(h()),a=n=l().currentZone===1?1:0,p()}function v(){let x=ye("#floor-plan svg"),S=t.apartment.details,I=S.levels[a],L=I.floor,D=te=>te.toFixed(2);x.innerHTML="",x.setAttribute("viewBox","-20 -12.4 40 19.2");let z=(te,re)=>{let G=document.createElementNS(fw,te);for(let ae in re)G.setAttribute(ae,re[ae]);return x.append(G),G},N=(te,re,G,ae,se,_e=1,Ae=0)=>z("rect",{x:te,y:-ae,width:re-te,height:ae-G,fill:se,opacity:_e,rx:Ae}),U=(te,re)=>{let G="",ae=-bn-(re-3),se=20+bn+(re-3);for(let _e=0;_e<=120;_e++){let Ae=ae+(se-ae)*_e/120,[de,Ne]=mw(Ae,typeof te=="function"?te(Ae):te);G+=(_e?"L":"M")+D(de)+" "+D(-Ne)}return G+"Z"};if(z("path",{d:U(te=>Ft((te+Qe)%Qe,L)-.1,I.innerDepth),fill:"#ffc9b8",opacity:.17}),z("path",{d:U(0,I.innerDepth),fill:"#fff4ea",opacity:.1}),I.void){let[te,re,G,ae]=I.void,[se,_e,Ae]=I.cutout,de=`M${se-10} 0`;for(let Ne=0;Ne<=16;Ne++){let ue=se+(_e-se)*Ne/16;de+=`L${D(ue-10)} ${D(Ft(ue,L)-Ae)}`}z("path",{d:de+`L${_e-10} 0Z`,fill:"#1d1720",opacity:.75}),N(te,re,G,ae,"#1d1720",.75),z("path",{d:`M${te} ${-ae}L${re} ${-G}M${re} ${-ae}L${te} ${-G}`,stroke:"#fff4ea","stroke-width":.07,opacity:.35})}for(let te of S.obstacles)(te[4]||1)===a+1&&N(te[0],te[1],te[2],te[3],"#fff4ea",.26,.12);for(let[te,re,G]of l().planters[a])z("rect",{x:-.85,y:-.3,width:1.7,height:.6,rx:.12,fill:"#fff4ea",opacity:.3,transform:`translate(${D(te)} ${D(-re)}) rotate(${D(-G*180/Math.PI)})`});let V=S.stair,[j,q]=V.x,[k,H]=V.y;N(j,q,k,H,"#ffc9b8",.22);let W="";for(let te=1;te<V.profile.length;te++){let[re,G]=V.profile[te-1],[ae,se]=V.profile[te];if(se>G)for(let _e=0;_e<=9;_e+=1.5)W+=`M${j} ${D(-(re+(ae-re)*_e/9))}H${q}`}z("path",{d:W,stroke:"#fff4ea","stroke-width":.07,opacity:.6});let Z=(j+q)/2;z("path",{d:`M${Z} ${-k-.4}V${-H+.5}m-.4 .55l.4 -.55l.4 .55`,fill:"none",stroke:"#ffc9b8","stroke-width":.16});for(let te of S.walls.concat(S.lockedDoorways??[]))(te[4]||1)===a+1&&N(te[0],te[1],te[2],te[3],"#fff4ea",.95);for(let{start:te,end:re,y:G}of mn(I))N(Math.min(te,re),Math.max(te,re),G-.1,G+.1,"#fff4ea");let ee="";for(let te of S.glass)te[6]===a+1&&te[4]<=I.height+1&&(ee+=`M${D(te[0])} ${D(-te[1])}L${D(te[2])} ${D(-te[3])}`);z("path",{d:ee,stroke:"#ffc9b8","stroke-width":.16,"stroke-linecap":"round"}),s=z("g",{}),s.innerHTML='<path d="M0 0L-2.1-3.8A4.3 4.3 0 0 1 2.1-3.8Z" fill="#ffc9b8" opacity=".55"/><circle r=".62" fill="#ffc9b8"/>',s.style.display=a===n?"":"none",x.onclick=te=>{if(t.isLeaving)return;let re=x.getScreenCTM().inverse(),G=new DOMPoint(te.clientX,te.clientY).matrixTransform(re);if(y===t.apartment&&a===1){ki(_);return}if(I.void){let[_e,Ae,de,Ne]=I.void;if(G.x>_e&&G.x<Ae&&-G.y>de&&-G.y<Ne){ki("Здесь второй свет над гостиной",2600);return}}if(Ma(I,G.x,-G.y))return;if(l().doorAt(G.x,-G.y,a)){ki("Помещение закрыто для осмотра",2600);return}let se=l().nearestFree(G.x,-G.y,a);if(!se||Math.hypot(G.x-se[0],-G.y-se[1])>1.4){ki("Нажмите на свободное место внутри плана",2600);return}e.walkTo(se),Gi()},u()}function f(){return o===null&&(o=ye("#floor-plan svg").getAttribute("viewBox")),ye("#floor-plan .level-switch")||ye("#floor-plan").append(h()),v(),{setAttribute:(x,S)=>s&&s.setAttribute(x,S)}}function m(){document.querySelectorAll(".level-switch").forEach(x=>x.remove()),o!==null&&ye("#floor-plan svg").setAttribute("viewBox",o)}let y=null,M=0,_="Верхний этаж не загрузился. Выйдите к дому и зайдите снова.",b=x=>{if(t.building.uniforms.uUpperOpen.value=x.upperLevelReady?1:0,c()){let S=l(),I=S.isUpperOpen&&!x.upperLevelReady;S.isUpperOpen=!!x.upperLevelReady,I&&S.currentZone!==0&&t.mode==="apartment"&&(S.currentZone=0,e.moveTo(...t.viewpoints.landingView().position),e.eyeOffset=e.eyeOffsetSpeed=0)}t.framesToDraw=2};async function w(){let x=t.apartment;if(!x||!x.loadUpperLevel)return;x.stream&&(x.stream.limitSharpness(Fr),x.stream.redraw=()=>{t.apartment===x&&(t.framesToDraw=2)});let S=M,I=()=>M===S&&t.apartment===x&&t.mode==="apartment";for(let L=0;L<3&&!x.upperLevelReady;L++){try{await x.loadUpperLevel(i,r)}catch{if(!I())return;L<2&&await new Promise(z=>setTimeout(z,1500*(L+1)))}if(!I())return}if(I()){if(b(x),!x.upperLevelReady){y=x,!t.isLeaving&&e.path&&e.path.some(L=>L[2]===1)&&e.stopWalk(),ki(_);return}(x.stream||!Fr)&&await x.sharpen(i,I).catch(L=>{})}}let C;return{openRoomButtons:g,openPlan:f,clear:m,showLevel:d,loadRest:w,get shownLevel(){return a},getRoomViews(x,S){let I={};for(let[L,D]of Object.entries(x.rooms))l()?.lockedRooms?.has(L)||(I[L]={...D,position:Object.assign([...D.position],{level:D.level}),lookAt:S?D.lookAtPortrait:D.lookAt});return I},highlightButtons(x,S){let I=x[qi.floor+1];I&&I.classList.toggle("active",S===qi.floor)},floorText(x){return ye("#floor-display").classList.toggle("wide",x===qi.floor),x===qi.floor?`${qi.floor}–${qi.floor+1}`:x},onModeChange(x){if(++M,y=null,clearTimeout(C),x==="tower"){t.apartment?.stream&&t.apartment.soften(),e.eyeOffset=e.eyeOffsetSpeed=0,t.apartment&&(t.apartment.reflectionHeight=0);return}!t.apartment||!t.apartment.details.levels||(b(t.apartment),x==="apartment"&&(e.cameraZone=l().currentZone=0,e.eyeOffset=e.eyeOffsetSpeed=0,n=a=0,p(),v(),C=setTimeout(w,0)))},warnClosedDoor(){ki(y===t.apartment?_:"Открываем верхний этаж…")},stairPitch(x,S,I){return x[2]!==2?-.05:(S?S[2]===1:I[1]>x[1])?.1:-.34},updateEyeHeight(x){let S=l(),I=e.eyeOffset;Ri(e,"eyeOffset","eyeOffsetSpeed",S.cameraFloorHeightAt(e.cameraX,e.cameraY,e.cameraZone??S.currentZone),.092,6,x);let L=S.currentZone===2?e.eyeOffset>1.8?1:0:S.currentZone;return L!==n&&(n=a=L,p(),v()),t.apartment.reflectionHeight=S.currentZone===1?S.details.levels[1].height:0,Math.abs(e.eyeOffset-I)>5e-5}}}var mw=(t,e)=>{if(t<0){if(t<=-bn)return[-13-e,3+(-bn-t)];let a=-t/3;return[-10-Math.sin(a)*(3+e),3-Math.cos(a)*(3+e)]}if(t<=20)return[t-10,-e];if(t>=20+bn)return[13+e,3+t-20-bn];let r=(t-20)/3;return[10+Math.sin(r)*(3+e),3-Math.cos(r)*(3+e)]};if(!startupGuard.loader)throw new Error("Не удалось запустить показ дома");var{progress:nr}=startupGuard;nr.done("modules");var Oe=new tl;Oe.opening=!0;Oe.stage=new fl(Oe);nr.done("renderer");Oe.loader=new qo(Oe);var du=()=>{Oe.framesToDraw=2},{building:Fg,lateImages:gw,nearCity:Og,city:Ng}=await jm(Oe.stage,()=>Oe.mode!=="loading",du,nr);Oe.building=Fg;Oe.loader.nearCity=Og;startupGuard.cancel=()=>{Ng.stop(),nr.stop()};Oe.orbit=new ll(Oe);Oe.selection=new Qo(Oe);Oe.viewpoints=new el(Oe);Oe.walker=new hl(Oe);Oe.twoLevel=Ig(Oe);Oe.floors=new _l(Oe);Oe.card=new ml(Oe);Oe.panel=new gl(Oe);Oe.flights=new ol(Oe);Oe.input=new bl(Oe);Oe.form=new yl(Oe);Oe.pageControls=Rg({floorButtons:Oe.floors.buttons,topFloor:36,reducedMotion:wt,getFloor:()=>Oe.selectedFloor,getMode:()=>Oe.mode,getFlight:()=>Oe.flight,isLeaving:()=>Oe.isLeaving,isWaiting:()=>Oe.flights.isWaiting,leaveApartment:()=>Oe.flights.leave(),enterApartment:()=>Oe.flights.enter(),turnBack:()=>Oe.flights.turnBack(),selectFloor:t=>Oe.floors.select(t),closeFacade(){Fg.uniforms.uOpenFloor.value=-1,Oe.apartment&&(Oe.apartment.root.visible=!1)}});ye("#turn-left").onclick=()=>Oe.orbit.turn(-1);ye("#turn-right").onclick=()=>Oe.orbit.turn(1);ye("#enter-button").onclick=()=>Oe.flights.enter();ye("#exit-button").onclick=()=>Oe.flights.leave();Oe.rehearsal=new Yo(Oe);Oe.loop=new ul(Oe);nr.done("controls");ht?(Hf(Oe.stage.renderer),nr.done("reflections")):await nr.track("post",Oe.stage.postProcessing.warm());await nr.track("shaders",Oe.stage.compileShaders());Oe.floors.select(Ag(36,Zr));Oe.setMode("tower");Oe.orbit.apply();nr.done("camera");var Dg=!0;Oe.onHouseFrame=()=>{startupGuard.isStopped||(Dg&&(Dg=!1,nr.done("frame"),Og.then(()=>{startupGuard.isStopped||(xw(),Oe.loader.loadAllDetails())})),Ng.afterDraw(vw))};function vw(){if(Oe.onHouseFrame=null,startupGuard.isStopped)return;let t=nr.finish();startupGuard.present(),t.then(()=>{startupGuard.isStopped||(Oe.opening=!1,Oe.orbit.start(),startupGuard.release(),du())})}Oe.loop.start();ht||gw.then(()=>Oe.loader.refreshReflections());async function xw(){let{visit:t}=Oe.selection,e=Oe.loader.isReady(t)||await Oe.loader.request(t);Oe.card.show(Oe.card.shownFloor||Oe.selectedFloor),du(),window.READY=e?1:2,Oe.rehearsal.start();let{state:i}=Oe.loader,r=i.hasFailed&&i.floor===Oe.selectedFloor;!Oe.loader.isReady(Oe.selection.visit)&&!r&&Oe.loader.schedulePreload()}addEventListener("resize",()=>{Oe.loader.details[Oe.selection.layoutOf(Oe.selectedFloor)]&&(Oe.viewpoints.updateRoomViews(),Oe.walker.refreshWelcome())});
